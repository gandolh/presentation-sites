---
summary: Research (2026-12-14) for a product page for ImbatranimOS, the owner's web desktop (a Linux container used through a browser tab), filed as brief 47. Verdict - one English page in this repo, sites/imbatranimos, about what ImbatranimOS does on its main branch today, because the owner expects its direction to change. Ten comparable projects read (Omarchy, Bazzite, Zorin OS, umbrelOS, CasaOS, Home Assistant, Puter, daedalOS, Coolify, Immich), mostly from their GitHub READMEs since their own sites didn't load here, and the seven patterns the page takes from them. Two facts the page must get right - there is no public demo (one owner, a real shell), and the compose file publishes on 127.0.0.1, so it opens only on its own computer until the owner changes that. The owner's two direction ideas (install it like a program; stream an installed game to the browser on the local network) are ImbatranimOS's own work, the first against its locked "No registry image" call, and stay off the page.
updated: 2026-12-22
---

# A product page for ImbatranimOS

The owner asked on 2026-12-14 to research "a marketing page for imbatranimOS? Probably under presentation-sites", and
added: "maybe we can make it like a server app itself, not coming with an OS by default. Like some kind of program you
install and you will be able to use it on your computer and in your network (if you configure it correctly)", inspired
by "omarchy, bassite [Bazzite], zorinOS, etc." Later the same day: "imbatranimOS might be cool if you want to install a
game -> play it in browser with imbatranimOS. Low latency cause you're on local network", and "In the presentation
sites we should present what it is for now. It might suffer some changes of direction in the future."

This page holds the research. [Brief 47](../briefs/done/47-imbatranimos-a-page-for-what-it-is-today.md) held the
work; the page was built on 2026-12-22 ([decisions-imbatranimos.md](decisions-imbatranimos.md)).

## Verdict

- **One English page in this repo**, `sites/imbatranimos`, about what ImbatranimOS does on its `main` today. Every
  claim on it is checked against a run of the OS, and the copy sits in one content file so a change of direction is a
  content edit.
- **ImbatranimOS is already the "server app" the owner describes**: a program (a Docker container) that runs on a
  computer you own and that you open from a browser. It doesn't replace the computer's OS. What it lacks for the
  owner's pitch is an install as short as the projects below, and network access that works without editing the
  compose file. Both are ImbatranimOS's own work (see "The owner's direction ideas"), so the page shows today's install
  and says plainly how far it reaches.
- **Game streaming stays off the page.** The OS's games run in the tab today; a streamed Linux game is a research
  question for ImbatranimOS, not a claim.

## What ImbatranimOS is today

Read 2026-12-14 in the ImbatranimOS repository at `1a54e91`: its `README.md`, `ImbatranimOS/infrastructure/README.md`,
`ImbatranimOS/infrastructure/docker-compose.yml`, `marketplace/` and its corpus. Brief 47 re-checks each fact against a run.

- One Docker container: Alpine Linux, a NestJS server and a React desktop in the Windows 7 layout, in two themes
  (Apricot by default, Classic). The browser is the screen. AGPL-3.0.
- A real shell in Terminal (a PTY as the unprivileged `imbatranim` user, no sudo), the real home folder in Files (a
  Docker volume, with a backup download), real numbers in System Monitor.
- 16 apps besides Settings. A reviewed catalog in the Marketplace (Office: Docs, Sheets, Slides, PDF, CAD; Games:
  Minesweeper, Solitaire; Accessories; Developer; Hollow), and installs from a GitHub URL once verified or trusted.
- Linux desktop programs such as Firefox, installed with Nix from Settings without sudo, in ordinary windows: a Wayland
  host in Rust draws them and the tab shows the pixels.
- A phone layout below 600 px.
- One owner. The first visit sets a name and a password; there is no default password, no other accounts and no
  two-factor sign-in.
- **The install is build-from-source**: `git clone`, `cd`, `docker compose up imbatranimos` with the compose file in
  its infrastructure folder, then `http://localhost:8080`. "There is no published image." ImbatranimOS's
  `decisions-estate-era.md` (2026-10-06) locks this: "No registry image. Build-from-source is the final distribution
  answer."
- **It opens only on its own computer out of the box.** The compose file publishes `127.0.0.1:8080:8080` ("Bound to
  LOOPBACK, not 0.0.0.0 ... drop the prefix only to expose it deliberately"). `ImbatranimOS/infrastructure/README.md` still says
  "LAN use works with zero config ... you just open `http://<host>:8080`", which predates that binding. HTTPS comes
  from a reverse proxy (a four-line Caddy recipe). The Browser app needs HTTPS or `localhost`: "Over plain HTTP on a LAN
  address it reports that and stops."
- **No public demo.** The owner's machine shows strangers only its sign-in screen, and the README says so.

## What the comparable projects do

Their own sites (omarchy.org, bazzite.gg, zorin.com, umbrel.com, casaos.zimaspace.com, home-assistant.io, puter.com,
jellyfin.org, immich.app, coolify.io, docs.linuxserver.io) didn't resolve from this session. Their GitHub READMEs did,
and web search filled in the rest. Figures are as shown on 2026-12-14.

| Project | What it says it is | How it installs | On top of an OS, or in place of it | How it shows itself |
|---|---|---|---|---|
| Omarchy | "Beautiful, Modern & Opinionated Linux"; "a beautiful, fun & agentic Linux distribution by DHH" | An ISO (recommended), or `curl -fsSL https://omarchy.org/install \| bash` on an existing Arch | In place | The manual; 48.6k stars, MIT |
| Bazzite | A Fedora Atomic image for "gaming and everyday use" on PCs, handhelds and HTPCs | An ISO chosen with an image picker (hardware, desktop, Game Mode), or `rpm-ostree rebase` | In place | Six screenshots; 9.5k stars, Apache-2.0 |
| Zorin OS | An alternative to Windows and macOS, desktop layouts that look like either | An ISO; Core free, Pro paid (about €48), Education, Lite | In place, or beside Windows | Release posts (search only) |
| umbrelOS | "A beautiful home server OS for self-hosting", 300+ apps | An ISO or image; dual core, 4 GB RAM, 32 GB disk | In place: it "can't be installed on top of an existing Linux distribution" | A keynote video; also sold as hardware; PolyForm Noncommercial |
| CasaOS | "Your Personal Cloud" | `curl -fsSL https://get.casaos.io \| sudo bash` on Debian 12, Ubuntu or Raspberry Pi OS | On top | A public demo; 37.9k stars, Apache-2.0 |
| Home Assistant | Home automation | Two install types: **Home Assistant OS** (recommended; a whole OS on a device or VM, with add-ons and updates handled) and **Home Assistant Container** (on your own Linux with Docker; no add-ons, you update it) | Both, side by side | The docs name what each type gives up |
| Puter | "The Internet Computer! Free, Open-Source, and Self-Hostable" | `curl -fsSL https://puter.com/selfhost \| sh`, a PowerShell line for Windows; Docker Compose underneath with Caddy and MariaDB; a domain with wildcard DNS | On top | A live demo at puter.com; 44.4k stars, AGPL-3.0 |
| daedalOS | "Desktop environment in the browser" | `yarn` or `docker run`; a static site with no backend | On top (it's a web page) | The author's site is the demo; 13.1k stars, MIT |
| Coolify | "An open-source, self-hostable PaaS alternative to Vercel, Heroku & Netlify" | `curl -fsSL https://cdn.coollabs.io/coolify/install.sh \| bash` on any Linux server | On top | Eight screenshots, light and dark; 68.3k stars |
| Immich | Self-hosted photos and videos | Docs, Docker Compose | On top | A demo with public credentials; a 3-2-1 backup warning in the README |

Puter is the nearest product: a web desktop you host yourself. daedalOS is the one ImbatranimOS's README already
contrasts itself with ("run entirely in the tab and keep their files in browser storage"). Home Assistant is the
nearest shape to the owner's idea: one product offered both as an OS and as a program on your OS, with what each gives
up written next to it.

## What the page takes from them

1. **One line that says what it is**, in the project's own voice. Omarchy's "by DHH" and opinionated tone fit a
   personal project with a joke for a name better than a SaaS pitch does. The README's opening, "A small Linux
   computer whose screen is a browser tab", is the default line.
2. **Show the real thing.** The projects with a live demo either run in the tab (daedalOS) or hand out a throwaway
   account on a multi-user server (CasaOS, Immich, Puter). ImbatranimOS can do neither: one owner, a real shell. The
   page says so and shows real captures from a local run, which turns the missing demo into the point.
3. **The install block is the centre of the page.** Every project above puts its command where a visitor can copy it.
   Ours is three commands and an address, then the first-visit setup.
4. **Say whether it replaces your OS.** umbrelOS and Home Assistant are explicit. ImbatranimOS runs on top of the
   computer's OS and needs Docker with Compose.
5. **Say how to reach it from your other devices.** None of the READMEs read spells this out, so a clear section is a
   gap the page can fill, honestly: out of the box it opens on its own computer only.
6. **Trust from facts, not counts.** AGPL-3.0, the source on GitHub, no default password, no accounts but yours. Star
   counts help the big projects; this one is small, so the page shows none.
7. **Requirements before the command** (umbrelOS lists CPU, RAM and disk; CasaOS lists systems). The brief measures
   ours from a run rather than guessing.

## The owner's direction ideas

Both belong to ImbatranimOS's corpus, as todos the owner can grill. Neither is on the page.

### Installed like a program, used across the network

- **The install.** The patterns seen: a published image with a compose file (Home Assistant Container), a one-line
  script that installs and starts it (CasaOS, Coolify, Puter), an OS image (umbrelOS, Home Assistant OS). The first
  two reverse "No registry image" (ImbatranimOS, 2026-10-06). The third is ImbatranimOS's deferred server ISO
  (2026-10-04: an installer to disk, HTTPS from Caddy's internal CA, found by its IP on the console).
- **The network.** Today it binds to `127.0.0.1`. "Use it in your network" needs a documented switch: bind to the LAN,
  or front it with Caddy. Off `localhost` the Browser app needs HTTPS, so Caddy's internal CA (the ISO's plan) fits
  better than plain HTTP on the LAN.
- **A doc fix either way.** `ImbatranimOS/infrastructure/README.md`'s line on zero-config LAN use contradicts its
  compose file.

### A game installed on it, played in the browser

- **Today** the OS's games (Minesweeper, Solitaire, Hollow) are web apps: the tab runs them, nothing is streamed.
- **A Linux game installed with Nix** would run in the container and reach the tab through the Wayland host as images
  (a playing video goes as VP8). Measured on 2026-11-06 for xterm, Firefox and LibreOffice Writer: 20 to 42 ms from
  key to frame on the same machine (ImbatranimOS, `research-native-apps-via-wayland-measured.md`). The container has
  no `/dev/dri` (ImbatranimOS, `research-omarchy-base.md`), so a game would render and encode on the CPU.
- **Prior art** streams games to a browser over WebRTC with GPU encoding: Selkies (a web-native remote desktop
  protocol, which LinuxServer's Webtop now uses) and Games on Whales (Docker game containers, Moonlight-compatible).
  Whether ImbatranimOS could do the same on a LAN is a research question about GPU access, encoding and input, and it
  touches the "no privileged container" rule.

## Sources

Read 2026-12-14: github.com/basecamp/omarchy (omacom/omarchy), github.com/ublue-os/bazzite, github.com/getumbrel/umbrel,
github.com/IceWhaleTech/CasaOS, github.com/HeyPuter/puter with its `doc/self-hosting.md`,
github.com/DustinBrett/daedalOS, github.com/coollabsio/coolify, github.com/immich-app/immich. From web search results,
not pages read in full: Omarchy's install line (itsfoss.com/news/omarchy), Zorin OS 18's editions and price
(blog.zorin.com, omgubuntu.co.uk, theregister.com), Bazzite's image picker (docs.bazzite.gg FAQ), Home Assistant's two
install types (home-assistant.io/installation), Selkies and Games on Whales (github.com/selkies-project,
games-on-whales.github.io, linuxserver.io's Webtop 4.1 post).
