import { test } from "node:test";
import assert from "node:assert/strict";

import { parseMetaInbound } from "./webhook-http.ts";

test("parses a WhatsApp inbound text message", () => {
  const payload = {
    object: "whatsapp_business_account",
    entry: [
      {
        changes: [
          {
            value: {
              messages: [{ from: "40755123456", type: "text", text: { body: "Programare" }, timestamp: "1700000000" }],
            },
          },
        ],
      },
    ],
  };
  const msgs = parseMetaInbound(payload);
  assert.equal(msgs.length, 1);
  assert.equal(msgs[0]?.platform, "whatsapp");
  assert.equal(msgs[0]?.fromId, "40755123456");
  assert.equal(msgs[0]?.text, "Programare");
  assert.equal(msgs[0]?.withinServiceWindow, true);
});

test("skips non-text WhatsApp messages (e.g. status/media without text)", () => {
  const payload = {
    object: "whatsapp_business_account",
    entry: [{ changes: [{ value: { messages: [{ from: "40755123456", type: "image" }] } }] }],
  };
  assert.equal(parseMetaInbound(payload).length, 0);
});

test("parses an Instagram messaging event", () => {
  const payload = {
    object: "instagram",
    entry: [
      {
        messaging: [{ sender: { id: "ig_123" }, message: { text: "Bună" }, timestamp: 1700000000000 }],
      },
    ],
  };
  const msgs = parseMetaInbound(payload);
  assert.equal(msgs.length, 1);
  assert.equal(msgs[0]?.platform, "instagram");
  assert.equal(msgs[0]?.fromId, "ig_123");
});

test("ignores echo messages (our own outbound) on Messenger", () => {
  const payload = {
    object: "page",
    entry: [
      {
        messaging: [{ sender: { id: "page" }, message: { text: "auto-reply", is_echo: true }, timestamp: 1 }],
      },
    ],
  };
  assert.equal(parseMetaInbound(payload).length, 0);
});

test("returns empty for malformed / comment / unrelated payloads", () => {
  assert.deepEqual(parseMetaInbound(null), []);
  assert.deepEqual(parseMetaInbound({}), []);
  assert.deepEqual(parseMetaInbound({ object: "page", entry: [{}] }), []);
  assert.deepEqual(
    parseMetaInbound({ object: "instagram", entry: [{ changes: [{ value: { comments: [{}] } }] }] }),
    [],
  );
});

import { createHmac } from "node:crypto";
import { request } from "node:http";
import { connect, type AddressInfo, type Socket } from "node:net";

import { loadConfig } from "./config.ts";
import { createLogger, type Logger } from "./logger.ts";
import { startWebhookServer } from "./webhook-http.ts";
import type { InboundMessage } from "./types.ts";

const SECRET = "test-app-secret";

async function withServer(
  run: (port: number, dispatched: InboundMessage[], accepted: Socket[]) => Promise<void>,
  options?: Parameters<typeof startWebhookServer>[3],
) {
  const config = loadConfig({ PORT: "0", BASE_PATH: "/bots", META_APP_SECRET: SECRET, META_VERIFY_TOKEN: "t" });
  const dispatched: InboundMessage[] = [];
  const server = startWebhookServer(
    config,
    { dispatch: async (m) => void dispatched.push(m) },
    createLogger("error"),
    options,
  );
  const accepted: Socket[] = [];
  server.on("connection", (socket) => accepted.push(socket));
  await new Promise<void>((resolve) => (server.listening ? resolve() : server.once("listening", () => resolve())));
  try {
    await run((server.address() as AddressInfo).port, dispatched, accepted);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

function post(port: number, body: string | Buffer[], headers: Record<string, string> = {}): Promise<number> {
  return new Promise((resolve, reject) => {
    const req = request({ port, method: "POST", path: "/bots/webhook", headers }, (res) => {
      res.resume();
      resolve(res.statusCode ?? 0);
    });
    req.on("error", (err) => (req.writableEnded ? undefined : reject(err)));
    if (typeof body === "string") {
      req.end(body);
      return;
    }
    let i = 0;
    const pump = () => {
      while (i < body.length) {
        if (req.destroyed) return;
        if (!req.write(body[i++])) return void req.once("drain", pump);
      }
      req.end();
    };
    pump();
  });
}

// A raw socket, because Node's own client hangs up by itself once it has read a "connection: close" answer. It sends
// more than the limit in one chunk and leaves the request open. The watchdog only runs out when a test is failing.
function openOversized(port: number) {
  const size = 1024 * 1024 + 64 * 1024;
  const socket = connect({ port, allowHalfOpen: true });
  let answer = "";
  const answered = new Promise<void>((resolve, reject) => {
    socket.on("data", (data) => {
      answer += data.toString("latin1");
      if (answer.includes("\r\n\r\n")) resolve();
    });
    socket.on("error", reject);
  });
  const closed = new Promise<void>((resolve, reject) => {
    socket.on("end", () => resolve());
    socket.on("close", () => resolve());
    socket.setTimeout(5000, () => reject(new Error("the server left the connection open")));
  });
  const head = "POST /bots/webhook HTTP/1.1\r\nHost: localhost\r\nTransfer-Encoding: chunked\r\n\r\n";
  socket.write(`${head}${size.toString(16)}\r\n${"x".repeat(size)}\r\n`);
  return { socket, answered, closed, status: () => answer.split("\r\n")[0] };
}

const sign = (body: string) => `sha256=${createHmac("sha256", SECRET).update(body).digest("hex")}`;

const signedMessage = JSON.stringify({
  object: "whatsapp_business_account",
  entry: [
    { changes: [{ value: { messages: [{ from: "40755123456", type: "text", text: { body: "Programare" } }] } }] },
  ],
});

test("server: a correctly signed small body gets 200 and is dispatched", async () => {
  await withServer(async (port, dispatched) => {
    const status = await post(port, signedMessage, { "x-hub-signature-256": sign(signedMessage) });
    assert.equal(status, 200);
    await new Promise((r) => setTimeout(r, 50));
    assert.equal(dispatched.length, 1);
    assert.equal(dispatched[0]?.text, "Programare");
  });
});

test("server: a bad signature still gets 401 and is not dispatched", async () => {
  await withServer(async (port, dispatched) => {
    const status = await post(port, signedMessage, { "x-hub-signature-256": sign("something else") });
    assert.equal(status, 401);
    assert.equal(dispatched.length, 0);
  });
});

test("server: a declared oversized body gets 413 before any of it is read", async () => {
  await withServer(async (port, dispatched) => {
    const big = "x".repeat(2 * 1024 * 1024);
    const status = await post(port, big, { "x-hub-signature-256": sign(big) });
    assert.equal(status, 413);
    assert.equal(dispatched.length, 0);
  });
});

test("server: a streamed oversized body (no content-length) gets 413 and is not dispatched", async () => {
  await withServer(async (port, dispatched) => {
    const chunk = Buffer.alloc(64 * 1024, "x");
    const status = await post(
      port,
      Array.from({ length: 64 }, () => chunk),
      {
        "transfer-encoding": "chunked",
        "x-hub-signature-256": "sha256=00",
      },
    );
    assert.equal(status, 413);
    assert.equal(dispatched.length, 0);
  });
});

test("server: a sender that never finishes gets the 413 and is cut off after the wait", async () => {
  await withServer(
    async (port, dispatched) => {
      const sender = openOversized(port);
      try {
        await Promise.all([sender.answered, sender.closed]);
        assert.equal(sender.status(), "HTTP/1.1 413 Payload Too Large");
        assert.equal(dispatched.length, 0);
      } finally {
        sender.socket.destroy();
      }
    },
    { lingerMs: 20 },
  );
});

test("server: after the 413 the rest of the body is read before the connection is closed", async () => {
  await withServer(
    async (port, _dispatched, accepted) => {
      const sender = openOversized(port);
      try {
        await sender.answered;
        const rest = "y".repeat(512 * 1024);
        sender.socket.end(`${rest.length.toString(16)}\r\n${rest}\r\n0\r\n\r\n`);
        const server = accepted[0]!;
        await new Promise<void>((resolve) => (server.closed ? resolve() : server.once("close", () => resolve())));
        assert.equal(server.bytesRead, sender.socket.bytesWritten);
      } finally {
        sender.socket.destroy();
      }
    },
    { lingerMs: 60_000 },
  );
});

test("server: a message that fails does not stop the others, and the log names neither number nor text", async () => {
  const config = loadConfig({ PORT: "0", BASE_PATH: "/bots", META_APP_SECRET: SECRET, META_VERIFY_TOKEN: "t" });
  const body = JSON.stringify({
    object: "whatsapp_business_account",
    entry: [
      {
        changes: [
          {
            value: {
              messages: ["unu", "doi", "trei"].map((text, i) => ({
                from: `4070000000${i + 1}`,
                type: "text",
                text: { body: text },
              })),
            },
          },
        ],
      },
    ],
  });
  const handled: string[] = [];
  const lines: unknown[] = [];
  const record = (msg: string, meta?: Record<string, unknown>) => void lines.push({ msg, ...meta });
  const logger: Logger = { debug: record, info: record, warn: record, error: record, child: () => logger };
  const server = startWebhookServer(
    config,
    {
      dispatch: async (m) => {
        if (m.text === "unu") throw new Error(`graph 400: {"to":"${m.fromId}","body":"${m.text}"}`);
        handled.push(m.text);
      },
    },
    logger,
  );
  await new Promise<void>((resolve) => (server.listening ? resolve() : server.once("listening", () => resolve())));
  try {
    const status = await post((server.address() as AddressInfo).port, body, { "x-hub-signature-256": sign(body) });
    assert.equal(status, 200);
    await new Promise((r) => setTimeout(r, 50));
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }

  assert.deepEqual(handled, ["doi", "trei"]);
  const failures = lines.filter((l) => (l as { msg: string }).msg === "inbound message failed");
  assert.deepEqual(failures, [{ msg: "inbound message failed", platform: "whatsapp", error: "graph 400" }]);
});
