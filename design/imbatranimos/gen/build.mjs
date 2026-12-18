// Builds the two sketches from the one fixture: `node gen/build.mjs` from design/imbatranimos.
// Writes sketch-a/index.html (Apricot, the OS's own look) and sketch-b/index.html (Wayfind, a dealt theme).
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { page as c, shots } from "../content.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const img = (key, { cls = "", loading = "lazy", priority = false } = {}) => {
  const s = shots[key];
  return `<img${cls ? ` class="${cls}"` : ""} src="../${s.src}" width="${s.w / 2}" height="${s.h / 2}" alt="${esc(s.alt)}" ${priority ? 'fetchpriority="high"' : `loading="${loading}"`} decoding="async">`;
};

// A link the brief can't give yet: a blank to fill, never an invented address.
const fill = (label, needs, cls = "fill") => `<span class="${cls}" data-fill="${esc(needs)}">${esc(label)}</span>`;

const commandsText = c.run.commands.join("\n");
const copyScript = `<script>
  document.documentElement.classList.add("js");
  addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const text = document.getElementById(b.dataset.copy).textContent;
    try { await navigator.clipboard.writeText(text); b.dataset.state = "done"; b.querySelector("span").textContent = "Copied"; }
    catch { b.dataset.state = "failed"; b.querySelector("span").textContent = "Select and copy"; }
  });
</script>`;

const head = (dir) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="sketch" content="${dir}, built from content.mjs">
<link rel="stylesheet" href="page.css">
${copyScript}
</head>`;

const navList = () => c.nav.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join("");

// Direction A: the OS's own Apricot look.
function sketchA() {
  const needs = c.run.needs
    .map((n) => `<div class="need"><dt>${esc(n.term)}</dt><dd><strong class="num">${esc(n.figure)}</strong> ${esc(n.note)}</dd></div>`)
    .join("");
  const facts = c.real.facts.map((f) => `<div class="fact"><dt>${esc(f.title)}</dt><dd>${esc(f.text)}</dd></div>`).join("");
  const tiles = c.tour.items
    .map(
      (t, i) => `<figure class="tile tile--${i + 1}">
        <div class="tile__media">${img(t.shot)}</div>
        <figcaption><strong>${esc(t.title)}</strong> ${esc(t.text)}</figcaption>
      </figure>`,
    )
    .join("");
  const ways = c.devices.ways
    .map((w) => `<li class="way"><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p><p class="way__doc"><code>${esc(w.doc)}</code></p></li>`)
    .join("");
  const isnt = c.isnt.rows.map((r) => `<div class="isnt"><dt>${esc(r.title)}</dt><dd>${esc(r.text)}</dd></div>`).join("");
  return `${head("Direction A, Apricot")}
<body>
<a class="skip" href="#main">Skip to the content</a>
<header class="nav">
  <div class="container nav__row">
    <a class="wordmark" href="#top" aria-label="ImbatranimOS, back to the top">Imbatranim<span aria-hidden="true">OS</span></a>
    <nav aria-label="On this page"><ul>${navList()}</ul></nav>
  </div>
</header>
<main id="main">
  <section class="hero" id="top">
    <div class="container hero__grid">
      <div class="hero__text">
        <h1>${esc(c.name)}</h1>
        <p class="lead">${esc(c.line)}</p>
        <div class="actions">
          <a class="btn btn--primary" href="${c.actions.run.href}">${esc(c.actions.run.label)}</a>
          ${fill(c.actions.repo.label, c.actions.repo.needs, "btn btn--fill")}
        </div>
      </div>
      <figure class="hero__shot">
        ${img(c.hero.shot, { priority: true })}
        <figcaption>${esc(c.hero.caption)}</figcaption>
      </figure>
    </div>
  </section>

  <section class="real" aria-labelledby="real-h">
    <div class="container real__grid">
      <div class="real__text">
        <h2 id="real-h">${esc(c.real.head)}</h2>
        <p class="lead">${esc(c.real.intro)}</p>
        <dl class="facts">${facts}</dl>
      </div>
      <figure class="real__shot">${img(c.real.shot)}</figure>
    </div>
  </section>

  <section class="tour" id="tour" aria-labelledby="tour-h">
    <div class="container">
      <h2 id="tour-h">${esc(c.tour.head)}</h2>
      <div class="bento">${tiles}</div>
    </div>
  </section>

  <section class="run" id="run" aria-labelledby="run-h">
    <div class="container run__grid">
      <div class="run__main">
        <h2 id="run-h">${esc(c.run.head)}</h2>
        <div class="code">
          <pre id="install"><code>${esc(commandsText)}</code></pre>
          <button class="copy" type="button" data-copy="install"><span>Copy the three lines</span></button>
        </div>
        <p class="then">Then open <a href="${c.run.address}">${esc(c.run.address)}</a>. ${esc(c.run.firstVisit)}</p>
      </div>
      <dl class="needs">${needs}</dl>
    </div>
  </section>

  <section class="devices" id="devices" aria-labelledby="devices-h">
    <div class="container devices__grid">
      <div>
        <h2 id="devices-h">${esc(c.devices.head)}</h2>
        <p class="lead">${esc(c.devices.intro)}</p>
      </div>
      <ul class="ways">${ways}</ul>
    </div>
  </section>

  <section class="not" aria-labelledby="not-h">
    <div class="container not__grid">
      <h2 id="not-h">${esc(c.isnt.head)}</h2>
      <dl class="isnts">${isnt}</dl>
    </div>
  </section>
</main>
<footer class="foot">
  <div class="container">
    <p class="foot__joke" lang="en"><span lang="ro">${esc(c.footer.joke.split(" ")[0])}</span> ${esc(c.footer.joke.split(" ").slice(1).join(" "))}</p>
    <div class="foot__row">
      <p>${esc(c.footer.status)} ${esc(c.footer.license)}.</p>
      <ul class="foot__links">
        <li>${fill(c.footer.links[0].label, c.footer.links[0].needs)}</li>
        <li><a href="${c.footer.links[1].href}">${esc(c.footer.links[1].label)}</a></li>
      </ul>
    </div>
    <p class="foot__checked">${esc(c.footer.checked)}</p>
  </div>
</footer>
</body>
</html>
`;
}

// Direction B: Wayfind, the install and the measured facts set as signage.
function sketchB() {
  const steps =
    c.run.commands.map((cmd) => `<li><code>${esc(cmd)}</code></li>`).join("") +
    `<li class="plate__open"><span>Open <a href="${c.run.address}">${esc(c.run.address)}</a></span></li>`;
  const board = c.run.needs
    .map((n) => `<tr><th scope="row">${esc(n.term)}</th><td class="fig num">${esc(n.figure)}</td><td>${esc(n.note)}</td></tr>`)
    .join("");
  const facts = c.real.facts.map((f) => `<li class="plate-row"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></li>`).join("");
  const tiles = c.tour.items
    .map(
      (t) => `<figure class="frame">
        <div class="frame__media">${img(t.shot)}</div>
        <figcaption><strong>${esc(t.title)}</strong> ${esc(t.text)}</figcaption>
      </figure>`,
    )
    .join("");
  const ways = c.devices.ways
    .map((w) => `<tr><th scope="row">${esc(w.title)}</th><td>${esc(w.text)}</td><td><code>${esc(w.doc)}</code></td></tr>`)
    .join("");
  const isnt = c.isnt.rows.map((r) => `<tr><th scope="row">${esc(r.title)}</th><td>${esc(r.text)}</td></tr>`).join("");
  return `${head("Direction B, Wayfind")}
<body>
<a class="skip" href="#main">Skip to the content</a>
<header class="bar">
  <div class="container bar__row">
    <a class="wordmark" href="#top" aria-label="ImbatranimOS, back to the top">ImbatranimOS</a>
    <nav aria-label="On this page"><ul>${navList()}</ul></nav>
  </div>
</header>
<main id="main">
  <section class="hero" id="top">
    <div class="container hero__grid">
      <div class="hero__text" id="run">
        <h1>${esc(c.name)}</h1>
        <p class="lead">${esc(c.line)}</p>
        <div class="plate">
          <ol class="plate__steps" id="install-list">${steps}</ol>
          <pre id="install" hidden>${esc(commandsText)}</pre>
          <div class="plate__foot">
            <button class="copy" type="button" data-copy="install"><span>Copy the three lines</span></button>
          </div>
        </div>
        <p class="hero__repo">${fill(c.actions.repo.label, c.actions.repo.needs)}</p>
      </div>
      <figure class="hero__shot">
        ${img(c.hero.shot, { priority: true })}
        <figcaption>${esc(c.hero.caption)}</figcaption>
      </figure>
    </div>
  </section>

  <section class="board" aria-labelledby="board-h">
    <div class="container">
      <h2 id="board-h">What it takes, measured</h2>
      <table class="board__table">
        <thead><tr><th scope="col">What</th><th scope="col">Measured</th><th scope="col">On what</th></tr></thead>
        <tbody>${board}</tbody>
      </table>
      <p class="board__first">${esc(c.run.firstVisit)}</p>
    </div>
  </section>

  <section class="real" aria-labelledby="real-h">
    <div class="container real__grid">
      <figure class="frame real__shot"><div class="frame__media">${img(c.real.shot)}</div></figure>
      <div class="real__text">
        <h2 id="real-h">${esc(c.real.head)}</h2>
        <p>${esc(c.real.intro)}</p>
        <ul class="plates">${facts}</ul>
      </div>
    </div>
  </section>

  <section class="tour" id="tour" aria-labelledby="tour-h">
    <div class="container">
      <h2 id="tour-h">${esc(c.tour.head)}</h2>
      <div class="frames">${tiles}</div>
    </div>
  </section>

  <section class="devices" id="devices" aria-labelledby="devices-h">
    <div class="container">
      <h2 id="devices-h">${esc(c.devices.head)}</h2>
      <p class="lead">${esc(c.devices.intro)}</p>
      <table class="rows">
        <thead><tr><th scope="col">Way</th><th scope="col">What it means</th><th scope="col">Written up in</th></tr></thead>
        <tbody>${ways}</tbody>
      </table>
    </div>
  </section>

  <section class="not" aria-labelledby="not-h">
    <div class="container not__grid">
      <h2 id="not-h">${esc(c.isnt.head)}</h2>
      <table class="rows rows--not"><tbody>${isnt}</tbody></table>
    </div>
  </section>
</main>
<footer class="foot">
  <div class="container foot__grid">
    <p class="foot__joke"><span lang="ro">${esc(c.footer.joke.split(" ")[0])}</span> ${esc(c.footer.joke.split(" ").slice(1).join(" "))}</p>
    <p>${esc(c.footer.status)} ${esc(c.footer.license)}.</p>
    <ul class="foot__links">
      <li>${fill(c.footer.links[0].label, c.footer.links[0].needs)}</li>
      <li><a href="${c.footer.links[1].href}">${esc(c.footer.links[1].label)}</a></li>
    </ul>
    <p class="foot__checked">${esc(c.footer.checked)}</p>
  </div>
</footer>
</body>
</html>
`;
}

writeFileSync(join(root, "sketch-a", "index.html"), sketchA());
writeFileSync(join(root, "sketch-b", "index.html"), sketchB());
console.log("wrote sketch-a/index.html and sketch-b/index.html");
