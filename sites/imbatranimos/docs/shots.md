# How the captures were taken

Every picture on the page, and the recording, comes from one running ImbatranimOS: commit `2e39f040`, version 1.676.0,
on 2026-12-22. They live in [`public/images/`](../public/images/) and the page finds them by name through
[`src/content/images.ts`](../src/content/images.ts).

## The machine

- The image was built from a clean export of that commit with ImbatranimOS's own compose file, then started with the
  `prod` profile, `--no-build` and a compose project name of its own, so it shares no volume with another ImbatranimOS
  on the same computer.
- The owner's name and the password are invented. The home folder holds a few sample folders and a
  four-line `notes.txt`, all made up. Firefox was installed from Settings, Linux apps.
- Playwright's Chromium opened `http://localhost:8080` at a device pixel ratio of 2, signed in, and closed every window
  and notification before each capture.

Nothing in them names a real person, host, address or path. The host in the Terminal's prompt is the container's id.
System Monitor shows the totals of the computer that ran it (16 cores, its memory and its disk).

## The stills

WebP at quality 84, at twice the size given here.

| File | Size | What was done |
| --- | --- | --- |
| `desktop.webp` | 1280 x 800 | Viewport 1280 x 800. File Manager, System Monitor and Terminal opened and placed; `whoami`, `head -1 /etc/os-release` and `ls` typed; 20 s of rest so System Monitor's graphs fill |
| `terminal.webp` | 700 x 440 | The Terminal window alone, with the same three commands and `ps -o pid,user,comm` |
| `files.webp` | 860 x 440 | The File Manager window alone, `notes.txt` selected, the preview pane on |
| `marketplace.webp` | 721 x 720 | The Settings window alone, scrolled to Marketplace |
| `firefox.webp` | 1280 x 800 | Firefox from Nix on `file:///home/imbatranim/notes.txt`, a text file, so no website and no welcome page shows |
| `phone.webp` | 390 x 844 | Viewport 390 x 844 with touch, Start open |

`og-image.jpg` (1200 x 630) is the top of `desktop.webp`'s capture, scaled down. Social previews don't all read WebP.

## The recording

`desktop.mp4`: 7.8 s, 1920 x 1200, 30 frames a second, H.264, no sound, 279 KB.

It starts from the exact state of `desktop.webp`, taken a moment before in the same session. The script clears the
Terminal, types the three commands again, opens Start, closes it and puts the focus back in the Terminal, so the last
frame matches the still and the loop doesn't jump.

Playwright's `page.screencast` wrote the frames and ffmpeg joined them with their own timestamps. Two settings matter
when you take it again:

- Start Chromium with `--force-device-scale-factor=2` as well as the context's `deviceScaleFactor: 2`. Without the flag
  the frames come out at 1280 x 800.
- Convert the colours from the JPEG frames' full-range BT.601 to BT.709 in ffmpeg, and tag the file so. Otherwise the
  recording is a visibly different cream from the still under it.

File Manager remembers its preview pane between windows. `files.webp` turns it on; the desktop's captures turn it off.
