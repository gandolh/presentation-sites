import type { ShotName } from "./images.ts";

const repository = "https://github.com/gandolh/ImbatranimOS";
const doc = (path: string) => `${repository}/blob/main/${path}`;

interface Picture {
  shot: ShotName;
  alt: string;
}

export const page = {
  title: "ImbatranimOS, a small Linux computer in a browser tab",
  description:
    "One Docker container runs Alpine Linux with a real shell and real files; you use it through a desktop in a browser tab.",
  name: "ImbatranimOS",
  line: "A small Linux computer whose screen is a browser tab.",
  skip: "Skip to the content",
  nav: [
    { label: "Tour", href: "#tour", phone: false },
    { label: "Run it", href: "#run", phone: true },
    { label: "Other devices", href: "#devices", phone: false },
  ],
  repository: { label: "The repository", href: repository },
  hero: {
    action: { label: "Run it", href: "#run" },
    picture: {
      shot: "desktop",
      alt: "The ImbatranimOS desktop: app icons on the left, a Terminal showing whoami, the Alpine release and ls, with File Manager on the home folder and System Monitor behind it",
    } satisfies Picture,
    film: "/images/desktop.mp4",
    pause: "Pause",
    pauseName: "Pause the recording",
    caption: "Terminal, File Manager and System Monitor on the default desktop. whoami prints imbatranim.",
  },
  real: {
    head: "The tab only draws the screen",
    intro:
      "Web desktops such as daedalOS run in the tab and keep files in browser storage. Here the files, the shell and the processes belong to a Linux machine.",
    picture: {
      shot: "terminal",
      alt: "Terminal: whoami prints imbatranim, the os-release says Alpine Linux, ls lists the home folder and ps shows only the machine’s own processes",
    } satisfies Picture,
    facts: [
      { title: "A real shell", text: "Terminal runs on the machine as the user imbatranim. There is no sudo." },
      {
        title: "Real files",
        text: "Your home folder lives in a Docker volume, survives rebuilds, and downloads from Settings as one archive.",
      },
      { title: "One container", text: "Alpine Linux, a server and the desktop, on a computer you choose." },
    ],
  },
  tour: {
    head: "What the machine shows",
    items: [
      {
        shot: "files",
        alt: "File Manager on the home folder: Desktop, notes, Projects, Sample folder and notes.txt, selected, with its text in the preview pane",
        title: "Files",
        text: "The home folder, with a preview pane.",
      },
      {
        shot: "marketplace",
        alt: "Settings, Marketplace: a field to install from a GitHub address, then Accessories, Developer and Games with two apps each, and Hollow, each with an Install button",
        title: "Marketplace",
        text: "A reviewed catalog that builds on the machine: Office, Games, Accessories, Developer and Hollow.",
      },
      {
        shot: "firefox",
        alt: "Firefox in a window on the ImbatranimOS desktop, showing a plain text file from the home folder, with the taskbar below",
        title: "A Linux app",
        text: "Firefox from Nix, installed from Settings without sudo.",
      },
      {
        shot: "phone",
        alt: "Start on a phone: a full-screen sheet with search, six pinned apps, the A to Z list, Cover screen and Log off",
        title: "On a phone",
        text: "Below 600 px Start becomes a sheet and windows open full screen.",
      },
    ] satisfies (Picture & { title: string; text: string })[],
  },
  run: {
    head: "Run it on your computer",
    commands: [
      "git clone https://github.com/gandolh/ImbatranimOS.git",
      "cd ImbatranimOS",
      "docker compose -f infrastructure/docker-compose.yml up imbatranimos",
    ],
    copy: "Copy the three lines",
    copied: "Copied",
    copyFailed: "Select and copy",
    open: "Then open",
    address: "http://localhost:8080",
    firstVisit: "The first visit asks you for a name and a password. There is no default one.",
    needs: [
      { term: "Runs on", figure: "Docker", note: "with Compose" },
      { term: "Image", figure: "338 MB", note: "built from source, none published" },
      { term: "At rest", figure: "Up to 110 MB", note: "of memory, idle" },
      { term: "One Linux app", figure: "Up to 1.2 GB", note: "of memory with Firefox open, plus 2 GB of disk" },
      { term: "First build", figure: "194 s", note: "on a 16-core laptop, base images already pulled" },
    ],
  },
  devices: {
    head: "It opens on its own computer first",
    intro: "The compose file publishes it on 127.0.0.1 only.",
    ways: [
      {
        title: "Open it to your network",
        text: "Drop the 127.0.0.1: prefixes in the compose file, and your network reaches it over plain HTTP.",
        doc: { label: "docs/getting-started.md", href: doc("docs/getting-started.md#where-it-runs") },
      },
      {
        title: "Put a proxy in front",
        text: "Caddy adds HTTPS in about four lines.",
        doc: { label: "infrastructure/README.md", href: doc("infrastructure/README.md#caddy-recipe") },
      },
      {
        title: "Mind the Browser app",
        text: "Off localhost it needs HTTPS. Over plain HTTP it says so and stops.",
        doc: { label: "infrastructure/README.md", href: doc("infrastructure/README.md#the-browsers-second-port") },
      },
    ],
  },
  isnt: {
    head: "What it isn’t",
    rows: [
      { title: "Shared", text: "One owner, no other accounts." },
      { title: "Root", text: "There is no sudo." },
      { title: "Two-factor", text: "The sign-in is a password." },
      { title: "Your PC, remotely", text: "The shell and the files are the container’s." },
      { title: "A demo", text: "There is none. A public one would hand strangers a shell." },
    ],
  },
  footer: {
    word: "îmbătrânim",
    joke: "is Romanian for “we’re getting old”.",
    status: "v1, a personal project, still changing. AGPL-3.0.",
    repository: "Repository",
    docs: { label: "Docs", path: "/docs/" },
    checked: "Checked against commit 2e39f040 on 2026-12-22.",
  },
};
