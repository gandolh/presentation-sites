# ImbatranimOS page: the claims and where each was checked

Every fact the page may state, with what shows it. The page's copy lives in
[page.ts](../../sites/imbatranimos/src/content/page.ts); "Where the page uses them", below, says which claims each part
rests on. The sketches' copy, in [content.mjs](content.mjs), names its claims entry by entry (`C01` and on).

- **Commit:** ImbatranimOS `2e39f040` (2026-12-22, version 1.676.0). The claims were first checked at `d0ef96a3` on
  2026-12-18, for the sketches, and checked again at this commit for the site. The README, `docs/`,
  `infrastructure/README.md` and the app icons changed in between; `marketplace/`, `LICENSE`, `docs/backup.md`,
  `corpus/wiki/overview.md` and the compose file did not.
- **Sources:** ImbatranimOS's `README.md`, `docs/` (`getting-started.md`, `backup.md`, `images/shots.md`),
  `infrastructure/README.md`, `infrastructure/docker-compose.yml`, `marketplace/README.md` with the catalog files, and
  `corpus/wiki/overview.md`, all read at that commit.
- **The run:** 2026-12-22, on a 16-core laptop with Docker, from a `git archive` export of that commit and an image
  built from it (its label says 1.676.0). Started with the compose file's `prod` profile, `--no-build` and a project
  name of its own, on the volumes the 2026-12-18 run left (see "How the run differs from the README"). Opened at
  `http://localhost:8080` in Chromium (Playwright), at 1280 x 800 and at 390 x 844 with touch. The machine was set up
  on 2026-12-18 with an invented owner name and a throwaway password, kept outside the repository.
- **Kinds:** **run** means seen or measured in a run; **source** means read in the repository at the commit and not
  exercised. A row the second run didn't repeat gives the date it was seen.

## The claims

| # | Claim | Kind | Where it was checked |
|---|---|---|---|
| C01 | The name is ImbatranimOS, and its line is "A small Linux computer whose screen is a browser tab." | source | `README.md`, first line |
| C02 | It is one Docker container running Alpine Linux. | run | One `imbatranimos` service in the compose file; in Terminal, `head -1 /etc/os-release` printed `NAME="Alpine Linux"` |
| C03 | You use it through a Windows-style desktop in a browser tab, in two themes: Apricot (the default) and Classic. | run | The desktop after sign-in (capture `desktop.webp`) is Apricot; Settings, Appearance listed Apricot and Classic on 2026-12-18 |
| C04 | Terminal is a real shell on the machine, as the unprivileged user `imbatranim`. | run | `whoami` printed `imbatranim`; `ps -o pid,user,comm` listed only `imbatranim` processes, PID 1 `tini` (capture `terminal.webp`) |
| C05 | There is no sudo. | run | `command -v sudo` printed nothing and `/usr/bin/sudo` doesn't exist |
| C06 | Files opens the machine's real home folder, kept in a Docker volume, so it survives rebuilds. | run | Files written into `/home/imbatranim` from outside the tab appeared in File Manager (capture `files.webp`); the compose file mounts the `imbatranim-home` volume there. Surviving a rebuild: the files, the owner and the installed Firefox of 2026-12-18 were all there in a new container from the new image |
| C07 | Settings, Backup downloads the home folder as one archive. | source | `README.md`, `docs/backup.md`; the Backup section is in Settings, the download wasn't tried |
| C08 | System Monitor shows live CPU, memory, disk and processes from the machine. | run | The Overview tab updated every second; its process list is the container's. Its CPU, memory and disk totals are the computer's as the container sees them (16 cores, the whole memory and disk), because the compose file sets no cap |
| C09 | It comes with 16 apps besides Settings. | run | Start's A to Z list holds 17 entries with Settings; the desktop showed 16 icons before a Linux app was installed |
| C10 | The Marketplace installs more from a reviewed catalog: Office (Docs, Sheets, Slides, PDF, CAD), Games (Minesweeper, Solitaire), Accessories (Todo, Bookmarks), Developer (Git, REST Client) and Hollow. | run | Settings, Marketplace listed exactly these (Office marked "With server"); the backend logged `Marketplace catalog: accessories, developer, games, hollow, imbatranim-office` (capture `marketplace.webp`). An install wasn't tried |
| C11 | A Marketplace app builds on the machine from the commit the catalog names, which can take minutes. | source | The Marketplace section's own text in the run; `marketplace/README.md` |
| C12 | Any GitHub repository can install an app too, once the app is verified or you trust it. | source | The "Install from a URL" field and its text in the run; `marketplace/README.md`. Not tried |
| C13 | Linux programs such as Firefox install from Settings, Linux apps, with Nix and without sudo, and open in ordinary windows. | run | Firefox 162.0 from the `nixos-26.11` package set installed in 149 s from the Install button to its row under Installed, the first install on a fresh volume, on this connection; it then opened from Start in a window on the desktop (2026-12-18). On 2026-12-22 the same install opened again, on a text file from the home folder (capture `firefox.webp`) |
| C14 | It fits a phone: the taskbar is 56 px tall with 48 px touch targets, windows open maximized and Start becomes a full-screen sheet. | run | At 390 x 844: the taskbar measured 56 px, the Start button 48 x 48 px, Terminal opened at 390 x 788 (the screen above the taskbar), Start opened as a sheet (capture `phone.webp`). The 600 px threshold: `README.md` |
| C15 | Four workspaces switch with Ctrl+1 to 4. | run | The taskbar's four workspace buttons are titled "Workspace 1 (Ctrl+1)" to "(Ctrl+4)"; the keys weren't pressed |
| C16 | The first visit sets up the machine: a name and a password of at least 10 characters. There is no default password. | run, 2026-12-18 | The first screen read "Set up this machine", "Your name", "Password", "Confirm password", "Use at least 10 characters." (2026-12-18, capture `captures/setup.webp`; the machine was already set up in the second run). `README.md` says the same at `2e39f040` |
| C17 | It has one owner and no other accounts, and no two-factor sign-in. | run, part source | The setup screen says "There is one owner per machine."; no second factor was asked at setup (2026-12-18). `infrastructure/README.md`, "Identity" |
| C18 | Running it needs Docker with Compose, and everything is built from the repository: there is no published image. | source | `README.md`, "Run it locally"; `docs/getting-started.md` |
| C19 | The install is three commands, then `http://localhost:8080`. | source, run | `README.md` (verbatim, below); the run reached the desktop at `http://localhost:8080` |
| C20 | The first build took 194 s. | run, 2026-12-18 | `build --no-cache` of the compose file's image on 2026-12-18, a 16-core laptop. The base images (Alpine, Node, Rust) were already on the machine, so their downloads are not in the number. Not timed again: the image of 2026-12-22 was built with some layers cached |
| C21 | The image is 338 MB. | run | `docker image inspect`: 337,603,487 bytes |
| C22 | At rest, signed in with the desktop open, it uses up to 110 MB of memory and under 40 MB of disk in new volumes. | run | `docker stats`, four readings on 2026-12-22: 103.8, 74.4, 67.6 and 68.2 MiB (71 to 109 MB); 91.25 MiB on 2026-12-18. Volumes on 2026-12-18, new: home 0.5 MB, Nix 36 MB |
| C23 | With one Linux app open (Firefox, one window) it uses up to 1.2 GB of memory, and the app adds about 2 GB of disk. | run | `docker stats`, five readings on 2026-12-22: 1.056 and 1.091 GiB, then 607, 686 and 677 MiB after a restart of the container (0.64 to 1.17 GB); 1.00 GiB on 2026-12-18. The Nix volume holds 1.94 GB and the home volume 0.15 GB (`docker system df`; Firefox's profile and cache) |
| C24 | Out of the box it opens only on the computer that runs it. | run | The compose file publishes `127.0.0.1:8080` and `127.0.0.1:8081`; `docker port` and the listening sockets showed `127.0.0.1` only; a request to the computer's own network address was refused |
| C25 | To open it from a phone or another computer, change that binding on purpose or put a reverse proxy with HTTPS in front; Caddy does it in about four lines. | source | The compose file's comment on the binding; `infrastructure/README.md`, "HTTPS decision" and "Caddy recipe"; `docs/getting-started.md`, "Where it runs" and "Put it on the internet" |
| C26 | Off `localhost`, the Browser app needs HTTPS: over plain HTTP on a network address it says so and stops. | source | `infrastructure/README.md`, "The Browser's second port" |
| C27 | The Browser app fetches pages through the machine, not through the browser you sit at. | source | `README.md`; not tried in the run |
| C28 | It isn't a remote desktop of your own computer: the shell, the files and the processes are the container's. | run | `whoami`, `ps` and the home folder in the run (C04, C06); `README.md`'s comparison with daedalOS |
| C29 | Web desktops such as daedalOS run entirely in the tab and keep their files in browser storage; here the tab only draws the screen. | source | `README.md`, "What it does" |
| C30 | There is no public demo: the machine has one owner and a real shell, so a stranger sees only its sign-in screen. | source | `README.md`, "Status" |
| C31 | The name is a joke: *îmbătrânim* is Romanian for "we're getting old". | source | `README.md` |
| C32 | v1, declared on 2026-10-07; a personal project in daily use, still changing. | source | `README.md`, "Status" |
| C33 | AGPL-3.0-only. | source | `LICENSE`, `README.md` |
| C34 | The documentation lives at `/imbatranim-os/docs/`, built from the project's corpus and code. | source | `README.md`, "Docs" (`apps/docs`); the address is the deploy's, from this brief |

## The install, verbatim

The three commands as `README.md` prints them at `2e39f040`, character for character:

```bash
git clone https://github.com/gandolh/ImbatranimOS.git
cd ImbatranimOS
docker compose -f infrastructure/docker-compose.yml up imbatranimos
```

Then `http://localhost:8080`. The clone line names the project's real address since `2e39f040`; at `d0ef96a3` it held a
placeholder. The owner asked for the real address on the page (2026-12-22), an exception to the rule that no
account name goes into these files.

## How the run differs from the README

- **Built by the controller, not by the README's command.** Builders here can't build images, so the controller built
  `imbatranimos:1.0` with the compose file: on 2026-12-18 with `--no-cache`, timed (C20), and on 2026-12-22 from
  `2e39f040`. The README's third command builds on first run and then starts in the foreground; the result is the same
  image.
- **Started with `-p imbatranimos-site --profile prod up -d --no-build`.** The project name keeps this run's volumes
  (`imbatranimos-site_imbatranim-home`, `imbatranimos-site_imbatranim-nix`) apart from a development container on the
  same machine. A stranger following the README gets `infrastructure_imbatranim-home` and `infrastructure_imbatranim-nix`
  (`docs/getting-started.md`).
- **Linux apps live in Settings, Linux apps**, not in the Marketplace: the Marketplace holds the catalog of desktop
  apps (C10), Linux apps come from Nix (C13).

## What the README and docs got wrong

The errors this section listed at `d0ef96a3` were fixed in ImbatranimOS by `2e39f040` (2026-12-22). The three-column
phone grid stays in its README: it describes that picture, which is shorter than the 390 x 844 screen of these runs.

## Measured, for the page's requirements

| What | Number | How |
|---|---|---|
| First build | 194 s | No cache, base images already downloaded, 16-core laptop, 2026-12-18 |
| Start to a healthy desktop | about 2 s | `up -d` from the built image to `/health` answering |
| Image | 338 MB | `docker image inspect`, 2026-12-22 |
| Memory at rest | 68 to 104 MiB (`docker stats`) | Signed in, desktop open, 20 s idle or more, four readings on 2026-12-22 |
| Memory, one Linux app open | 607 MiB to 1.09 GiB (`docker stats`) | Firefox, one window on a text file or a new tab, five readings on 2026-12-22 |
| Disk at rest | home 0.5 MB, Nix 36 MB | `docker system df -v` after setup, 2026-12-18 |
| Disk with Firefox | Nix 1.94 GB, home 0.15 GB | `docker system df -v`, 2026-12-22 |
| A Linux app install | 149 s | Firefox 162.0, the first on the volume, this connection, 2026-12-18 |

## Where the page uses them

| Part of `page.ts` | Claims |
|---|---|
| The title, the description, the name and the line | C01, C02, C03, C04, C06 |
| `hero` | C03, C04, C08 |
| `real` | C02, C04, C05, C06, C07, C28, C29 |
| `tour` | C06, C10, C11, C13, C14 |
| `run` | C16, C18, C19, C20, C21, C22, C23 |
| `devices` | C24, C25, C26 |
| `isnt` | C05, C17, C28, C30 |
| `footer` | C31, C32, C33, C34 |

C09, C12, C15 and C27 are true and stay off the page.
