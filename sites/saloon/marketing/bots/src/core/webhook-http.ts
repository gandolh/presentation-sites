import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

import type { Logger } from "./logger.ts";
import type { Config } from "./config.ts";
import type { InboundMessage, Platform } from "./types.ts";
import { verifyMetaSignature, verifySubscription } from "./webhook.ts";

export interface Dispatcher {
  dispatch(msg: InboundMessage): Promise<void>;
}

const MAX_BODY_BYTES = 1024 * 1024;

// A refused send's message carries Meta's whole answer, which can name the recipient: log the status, never the rest.
export function errorKind(err: unknown): string {
  if (!(err instanceof Error)) return "unknown";
  return /^graph \d+/.exec(err.message)?.[0] ?? err.name;
}

function readBody(req: IncomingMessage, limit: number): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    const onData = (chunk: Buffer) => {
      size += chunk.length;
      if (size > limit) {
        req.off("data", onData);
        req.pause();
        resolve(null);
        return;
      }
      chunks.push(chunk);
    };
    req.on("data", onData);
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

// Closing while the sender is still writing resets the connection, and a reset can lose the 413 on its way. So the
// answer goes out first, the rest of the body is read and dropped, and the connection closes when the sender finishes
// or the wait runs out (nginx calls this a lingering close).
function tooLarge(req: IncomingMessage, res: ServerResponse, lingerMs: number): void {
  // "content-length: 0" makes the headers the whole answer: `res.end()` would close the connection at once.
  res.writeHead(413, { connection: "close", "content-length": "0" });
  res.flushHeaders();
  const deadline = setTimeout(() => req.destroy(), lingerMs);
  req.on("end", () => res.end());
  req.on("close", () => clearTimeout(deadline));
  req.resume();
}

export function parseMetaInbound(payload: unknown): InboundMessage[] {
  const out: InboundMessage[] = [];
  const root = payload as { object?: string; entry?: unknown[] };
  if (!root || !Array.isArray(root.entry)) return out;

  const isWhatsApp = root.object === "whatsapp_business_account";

  for (const entryRaw of root.entry) {
    const entry = entryRaw as {
      messaging?: unknown[];
      changes?: { value?: { messages?: unknown[]; metadata?: unknown } }[];
    };

    if (isWhatsApp && Array.isArray(entry.changes)) {
      for (const change of entry.changes) {
        const messages = change.value?.messages;
        if (!Array.isArray(messages)) continue;
        for (const mRaw of messages) {
          const m = mRaw as { from?: string; text?: { body?: string }; timestamp?: string; type?: string };
          if (m.type !== "text" || !m.from) continue;
          out.push({
            platform: "whatsapp",
            fromId: m.from,
            text: m.text?.body ?? "",
            timestampMs: m.timestamp ? Number(m.timestamp) * 1000 : Date.now(),
            withinServiceWindow: true,
            raw: mRaw,
          });
        }
      }
    }

    if (Array.isArray(entry.messaging)) {
      const platform: Platform = root.object === "instagram" ? "instagram" : "facebook";
      for (const evRaw of entry.messaging) {
        const ev = evRaw as {
          sender?: { id?: string };
          message?: { text?: string; is_echo?: boolean };
          timestamp?: number;
        };
        if (!ev.message || ev.message.is_echo || typeof ev.message.text !== "string") continue;
        if (!ev.sender?.id) continue;
        out.push({
          platform,
          fromId: ev.sender.id,
          text: ev.message.text,
          timestampMs: ev.timestamp ?? Date.now(),
          withinServiceWindow: true,
          raw: evRaw,
        });
      }
    }
  }
  return out;
}

export function startWebhookServer(
  config: Config,
  dispatcher: Dispatcher,
  log: Logger,
  { lingerMs = 2000 }: { lingerMs?: number } = {},
): ReturnType<typeof createServer> {
  const path = `${config.basePath}/webhook`;
  const appSecret = config.secrets.metaAppSecret ?? "";
  const verifyToken = config.secrets.metaVerifyToken ?? "";

  const server = createServer((req: IncomingMessage, res: ServerResponse) => {
    void handle(req, res).catch((err) => {
      log.error("webhook handler error", { err: String(err) });
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
  });

  async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const reqUrl = new URL(req.url ?? "/", "http://localhost");
    if (reqUrl.pathname !== path) {
      res.writeHead(404);
      res.end();
      return;
    }

    if (req.method === "GET") {
      const query: { mode?: string; token?: string; challenge?: string } = {};
      const mode = reqUrl.searchParams.get("hub.mode");
      const token = reqUrl.searchParams.get("hub.verify_token");
      const challengeParam = reqUrl.searchParams.get("hub.challenge");
      if (mode !== null) query.mode = mode;
      if (token !== null) query.token = token;
      if (challengeParam !== null) query.challenge = challengeParam;
      const challenge = verifySubscription(query, verifyToken);
      if (challenge === null) {
        res.writeHead(403);
        res.end();
        return;
      }
      res.writeHead(200, { "content-type": "text/plain" });
      res.end(challenge);
      return;
    }

    if (req.method === "POST") {
      const declared = Number(req.headers["content-length"]);
      if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
        log.warn("webhook body too large — rejected", { declared });
        tooLarge(req, res, lingerMs);
        return;
      }
      const body = await readBody(req, MAX_BODY_BYTES);
      if (body === null) {
        log.warn("webhook body too large — rejected");
        tooLarge(req, res, lingerMs);
        return;
      }
      const sig = req.headers["x-hub-signature-256"];
      if (!verifyMetaSignature(body, Array.isArray(sig) ? sig[0] : sig, appSecret)) {
        log.warn("webhook signature invalid — rejected");
        res.writeHead(401);
        res.end();
        return;
      }
      res.writeHead(200);
      res.end();

      let payload: unknown;
      try {
        payload = JSON.parse(body);
      } catch {
        log.warn("webhook body not JSON");
        return;
      }
      // Meta already has its 200 and will not send these again, so one that fails must not stop the others.
      for (const msg of parseMetaInbound(payload)) {
        try {
          await dispatcher.dispatch(msg);
        } catch (err) {
          log.error("inbound message failed", { platform: msg.platform, error: errorKind(err) });
        }
      }
      return;
    }

    res.writeHead(405);
    res.end();
  }

  server.headersTimeout = 10_000;
  server.requestTimeout = 15_000;

  server.listen(config.port, () => {
    log.info("webhook server listening", { port: config.port, path });
  });
  return server;
}
