# ImbatranimOS page: the claims and where each was checked

Every fact the page may state, with what shows it. The page's copy comes from
[content.mjs](content.mjs), and each of its entries names the claim it rests on (`C01` and on).

- **Commit:** ImbatranimOS `d0ef96a3` (2026-12-16, "Corpus: todo, the Update and Upgrade rows read from the installed
  versions"), the commit before the app icons of its brief 131, which wait for the owner's approval. The brief allows
  `1a54e91` or later; `1a54e91` is an ancestor of `d0ef96a3`.
- **Sources:** ImbatranimOS's `README.md`, `docs/` (`getting-started.md`, `backup.md`, `images/shots.md`),
  `infrastructure/README.md`, `infrastructure/docker-compose.yml`, `marketplace/README.md` with the catalog files, and
  `corpus/wiki/overview.md`, all read at that commit.
- **The run:** 2026-12-18, on a 16-core laptop with Docker, from a `git archive` export of that commit. The image was
  built from the export with the compose file (`docker compose ... build --no-cache imbatranimos`), then started with
  the compose file's `prod` profile, `--no-build` and a project name of its own (see "How the run differs from the
  README"). Opened at `http://localhost:8080` in Chromium (Playwright), at 1280 x 800 and at 390 x 844 with touch.
  The machine was set up with an invented owner name and a throwaway password, kept outside the repository.
- **Kinds:** **run** means seen or measured in that run; **source** means read in the repository at the commit and not
  exercised in the run.

## The claims

| # | Claim | Kind | Where it was checked |
|---|---|---|---|
| C01 | The name is ImbatranimOS, and its line is "A small Linux computer whose screen is a browser tab." | source | `README.md`, first line |
| C02 | It is one Docker container running Alpine Linux. | run | One `imbatranimos` service in the compose file; in Terminal, `head -1 /etc/os-release` printed `NAME="Alpine Linux"` |
| C03 | You use it through a Windows-style desktop in a browser tab, in two themes: Apricot (the default) and Classic. | run | The desktop after setup (capture `desktop.webp`); Settings, Appearance lists Apricot and Classic |
| C04 | Terminal is a real shell on the machine, as the unprivileged user `imbatranim`. | run | `whoami` printed `imbatranim`; `ps -o pid,user,comm` listed only `imbatranim` processes, PID 1 `tini` (capture `terminal.webp`) |
| C05 | There is no sudo. | run | `command -v sudo` printed nothing and `/usr/bin/sudo` doesn't exist |
| C06 | Files opens the machine's real home folder, kept in a Docker volume, so it survives rebuilds. | run, part source | Files written into `/home/imbatranim` from outside the tab appeared in File Manager (capture `files.webp`); the compose file mounts the `imbatranim-home` volume there. Surviving a rebuild: `README.md`, not exercised |
| C07 | Settings, Backup downloads the home folder as one archive. | source | `README.md`, `docs/backup.md`; the Backup section is in Settings, the download wasn't tried |
| C08 | System Monitor shows live CPU, memory, disk and processes from the machine. | run | The Overview tab updated every second; its process list is the container's. Its CPU, memory and disk totals are the computer's as the container sees them (16 cores, the whole memory and disk), because the compose file sets no cap |
| C09 | It comes with 16 apps besides Settings. | run | Start's A to Z list holds 17 entries with Settings; the desktop showed 16 icons before a Linux app was installed |
| C10 | The Marketplace installs more from a reviewed catalog: Office (Docs, Sheets, Slides, PDF, CAD), Games (Minesweeper, Solitaire), Accessories (Todo, Bookmarks), Developer (Git, REST Client) and Hollow. | run | Settings, Marketplace listed exactly these (Office marked "With server"); the backend logged `Marketplace catalog: accessories, developer, games, hollow, imbatranim-office` (capture `marketplace.webp`). An install wasn't tried |
| C11 | A Marketplace app builds on the machine from the commit the catalog names, which can take minutes. | source | The Marketplace section's own text in the run; `marketplace/README.md` |
| C12 | Any GitHub repository can install an app too, once the app is verified or you trust it. | source | The "Install from a URL" field and its text in the run; `marketplace/README.md`. Not tried |
| C13 | Linux programs such as Firefox install from Settings, Linux apps, with Nix and without sudo, and open in ordinary windows. | run | Firefox 162.0 from the `nixos-26.11` package set installed in 149 s from the Install button to its row under Installed, the first install on a fresh volume, on this connection; it then opened from Start in a window on the desktop (capture `firefox-desktop.webp`) |
| C14 | It fits a phone: the taskbar is 56 px tall with 48 px touch targets, windows open maximized and Start becomes a full-screen sheet. | run | At 390 x 844: the taskbar measured 56 px, the Start button 48 x 48 px, Terminal opened at 390 x 788 (the screen above the taskbar), Start opened as a sheet (captures `phone-*.webp`). The 600 px threshold: `README.md` |
| C15 | Four workspaces switch with Ctrl+1 to 4. | run | The taskbar's four workspace buttons are titled "Workspace 1 (Ctrl+1)" to "(Ctrl+4)"; the keys weren't pressed |
| C16 | The first visit sets up the machine: a name and a password of at least 10 characters. There is no default password. | run | The first screen read "Set up this machine", "Your name", "Password", "Confirm password", "Use at least 10 characters." (capture `setup.webp`) |
| C17 | It has one owner and no other accounts, and no two-factor sign-in. | run, part source | The setup screen says "There is one owner per machine."; no second factor was asked at setup. `infrastructure/README.md`, "Identity" |
| C18 | Running it needs Docker with Compose, and everything is built from the repository: there is no published image. | source | `README.md`, "Run it locally"; `docs/getting-started.md` |
| C19 | The install is three commands, then `http://localhost:8080`. | source, run | `README.md` (verbatim, below); the run reached the desktop at `http://localhost:8080` |
| C20 | The first build took 194 s. | run | `build --no-cache` of the compose file's image on 2026-12-18, a 16-core laptop. The base images (Alpine, Node, Rust) were already on the machine, so their downloads are not in the number |
| C21 | The image is about 340 MB. | run | `docker image inspect`: 337,584,106 bytes; `du` inside the image: 340 MB |
| C22 | At rest, signed in with the desktop open, it uses about 96 MB (91 MiB) of memory and under 40 MB of disk in its volumes. | run | `docker stats`: 91.25 MiB (cgroup `memory.current` 121 MiB, of which 30 MiB file cache); volumes: home 0.5 MB, Nix 36 MB |
| C23 | With one Linux app open (Firefox, one window) it uses about 1.1 GB (1.0 GiB) of memory, and the app adds about 1.9 GB of disk. | run | `docker stats`: 1.00 GiB (cgroup `memory.current` 2.58 GiB, of which 1.72 GiB file cache the kernel can give back); the Nix volume grew to 1.94 GB (`docker system df`), the home volume to about 0.1 GB (Firefox's profile, cache and Downloads) |
| C24 | Out of the box it opens only on the computer that runs it. | run | The compose file publishes `127.0.0.1:8080` and `127.0.0.1:8081`; `docker port` and the listening sockets showed `127.0.0.1` only; a request to the computer's own network address was refused |
| C25 | To open it from a phone or another computer, change that binding on purpose or put a reverse proxy with HTTPS in front; Caddy does it in about four lines. | source | The compose file's comment on the binding; `infrastructure/README.md`, "HTTPS decision" and "Caddy recipe"; `docs/getting-started.md`, "Put it on the internet" |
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

The three commands as `README.md` prints them at `d0ef96a3`, character for character:

```bash
git clone https://github.com/<owner>/ImbatranimOS.git
cd ImbatranimOS
docker compose -f infrastructure/docker-compose.yml up imbatranimos
```

Then `http://localhost:8080`. The clone line carries a placeholder, `<owner>`: as printed it doesn't run. The page can
only copy it as it is until the README names the real address (a question for the owner at the stop; repo text here
never names the owner's account).

## How the run differs from the README

- **Built by the controller, not by the README's command.** Builders here can't build images, so the controller built
  `imbatranimos:1.0` from the export with the compose file and `--no-cache`, and timed it (C20). The README's third
  command builds on first run and then starts in the foreground; the result is the same image.
- **Started with `-p imbatranimos-site --profile prod up -d --no-build`.** The project name keeps this run's volumes
  (`imbatranimos-site_imbatranim-home`, `imbatranimos-site_imbatranim-nix`) apart from a development container on the
  same machine. A stranger following the README gets `infrastructure_imbatranim-home` and `infrastructure_imbatranim-nix`
  (`docs/getting-started.md`).
- **Linux apps live in Settings, Linux apps**, not in the Marketplace: the Marketplace holds the catalog of desktop
  apps (C10), Linux apps come from Nix (C13).

## What the README and docs get wrong at this commit

For the owner to fix in the ImbatranimOS repository; the page states what the run showed.

1. **The LAN line.** `infrastructure/README.md` says "LAN / localhost use needs no TLS at all — you just open
   `http://<host>:8080`" and "plain-HTTP-safe settings so LAN use works with zero config". The compose file publishes on
   `127.0.0.1`, and the run refused a request to the computer's network address (C24).
2. **"From anywhere".** `README.md` opens with "in any browser, on a computer or a phone ... a personal machine they can
   open from anywhere", and `docs/getting-started.md`, "Where it runs", says "on another device or on the same machine".
   Both are true only after the owner changes the binding or puts a proxy in front (C25).
3. **The image size.** `infrastructure/README.md`, "What it costs", gives 488 MB for the prod image (measured
   2026-11-03); today's is 338 MB (C21). Its memory table (388 MiB at rest, 2026-11-05) also predates today's image,
   which measured 121 MiB the same way (C22).
4. **The clone URL** is the placeholder `<owner>` in `README.md` and `docs/getting-started.md`, so the first command
   doesn't run as printed.
5. **The prompt.** `docs/images/shots.md` says the Alpine container's prompt is `~ $`; the run's Terminal shows bash's
   `imbatranim@<container id>:~$`.
6. **Three columns on a phone.** The README's phone caption says "app icons in a three-column grid". At 390 x 844 the
   16 icons fill two columns, eight to a column; the README's shot was 390 x 664 tall.
7. **Hollow** is its own catalog entry but missing from `README.md`'s list of what the Marketplace installs.

## Measured, for the page's requirements

| What | Number | How |
|---|---|---|
| First build | 194 s | No cache, base images already downloaded, 16-core laptop, 2026-12-18 |
| Start to a healthy desktop | about 2 s | `up -d` from the built image to `/health` answering |
| Image | 338 MB | `docker image inspect` |
| Memory at rest | 91 MiB (`docker stats`); 121 MiB cgroup | Signed in, desktop open, 20 s idle |
| Memory, one Linux app open | 1.00 GiB (`docker stats`); 2.58 GiB cgroup, 1.72 GiB of it file cache | Firefox 162.0, one window on its welcome page |
| Disk at rest | home 0.5 MB, Nix 36 MB | `docker system df -v` after setup |
| Disk with Firefox | Nix 1.94 GB, home 0.1 GB | `docker system df -v` after the install and one launch |
| A Linux app install | 149 s | Firefox 162.0, the first on the volume, this connection |
