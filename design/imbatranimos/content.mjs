// The one content fixture both sketches draw. Every entry names the claims in claims.md it rests on.
// Links the brief can’t give yet carry `href: null` and a `needs` note: the repository’s address is an owner question.

export const commit = "d0ef96a3";

export const page = {
  title: "ImbatranimOS, a small Linux computer in a browser tab",
  description:
    "One Docker container runs Alpine Linux with a real shell and real files; you use it through a desktop in a browser tab.",
  name: "ImbatranimOS",
  line: "A small Linux computer whose screen is a browser tab.", // C01
  nav: [
    { label: "Tour", href: "#tour" },
    { label: "Run it", href: "#run" },
    { label: "Other devices", href: "#devices" },
  ],
  actions: {
    run: { label: "Run it", href: "#run" },
    repo: { label: "The repository", href: null, needs: "the repository’s public address (owner question 3)" },
  },
  hero: {
    shot: "desktop",
    caption: "Terminal, File Manager and System Monitor on the default desktop. whoami prints imbatranim.", // C03, C04
  },
  real: {
    head: "The tab only draws the screen",
    // C29
    intro:
      "Web desktops such as daedalOS run in the tab and keep files in browser storage. Here the files, the shell and the processes belong to a Linux machine.",
    shot: "terminal",
    facts: [
      { title: "A real shell", text: "Terminal runs on the machine as the user imbatranim. There is no sudo.", claims: ["C04", "C05"] },
      {
        title: "Real files",
        text: "Your home folder lives in a Docker volume, survives rebuilds, and downloads from Settings as one archive.",
        claims: ["C06", "C07"],
      },
      {
        title: "One container",
        text: "Alpine Linux, a server and the desktop, on a computer you choose.",
        claims: ["C02", "C28"],
      },
    ],
  },
  tour: {
    head: "What the machine shows",
    items: [
      { shot: "files", title: "Files", text: "The home folder, with a preview pane.", claims: ["C06"] },
      {
        shot: "marketplace",
        title: "Marketplace",
        text: "A reviewed catalog that builds on the machine: Office, Games, Accessories, Developer and Hollow.",
        claims: ["C10", "C11"],
      },
      {
        shot: "firefox",
        title: "A Linux app",
        text: "Firefox from Nix, installed from Settings without sudo.",
        claims: ["C13"],
      },
      {
        shot: "phone",
        title: "On a phone",
        text: "Below 600 px Start becomes a sheet and windows open full screen.",
        claims: ["C14"],
      },
    ],
  },
  run: {
    head: "Run it on your computer",
    needs: [
      { term: "Runs on", figure: "Docker", note: "with Compose", claims: ["C18"] },
      { term: "Image", figure: "338 MB", note: "built from source, none published", claims: ["C18", "C21"] },
      { term: "At rest", figure: "96 MB", note: "of memory, idle", claims: ["C22"] },
      { term: "One Linux app", figure: "1.1 GB", note: "of memory with Firefox open, plus 1.9 GB of disk", claims: ["C23"] },
      { term: "First build", figure: "194 s", note: "16-core laptop, base images pulled", claims: ["C20"] },
    ],
    // C19: verbatim from ImbatranimOS’s README.md at d0ef96a3, character for character.
    commands: [
      "git clone https://github.com/<owner>/ImbatranimOS.git",
      "cd ImbatranimOS",
      "docker compose -f infrastructure/docker-compose.yml up imbatranimos",
    ],
    address: "http://localhost:8080",
    firstVisit:
      "The first visit sets up the machine; there is no default password.", // C16
    shot: "setup",
  },
  devices: {
    head: "It opens on its own computer first",
    intro:
      "The compose file publishes it on 127.0.0.1 only.", // C24
    ways: [
      {
        title: "Open it to your network",
        text: "Drop that prefix: your network reaches it over plain HTTP.",
        doc: "docs/getting-started.md",
        claims: ["C25"],
      },
      {
        title: "Put a proxy in front",
        text: "Caddy adds HTTPS in about four lines.",
        doc: "infrastructure/README.md",
        claims: ["C25"],
      },
      {
        title: "Mind the Browser app",
        text: "Off localhost it needs HTTPS; over plain HTTP it says so and stops.",
        doc: "infrastructure/README.md",
        claims: ["C26"],
      },
    ],
  },
  isnt: {
    head: "What it isn’t",
    rows: [
      { title: "Shared", text: "One owner, no other accounts.", claims: ["C17"] },
      { title: "Root", text: "There is no sudo.", claims: ["C05"] },
      { title: "Two-factor", text: "The sign-in is a password.", claims: ["C17"] },
      { title: "Your PC, remotely", text: "The shell and the files are the container’s.", claims: ["C28"] },
      { title: "A demo", text: "None: a public one would hand strangers a shell.", claims: ["C30"] },
    ],
  },
  footer: {
    joke: "îmbătrânim is Romanian for “we’re getting old”.", // C31
    status: "v1, a personal project, still changing.", // C32
    license: "AGPL-3.0", // C33
    links: [
      { label: "Repository", href: null, needs: "the repository’s public address" },
      { label: "Docs", href: "/imbatranim-os/docs/" }, // C34
    ],
    checked: "Checked against commit d0ef96a3 on 2026-12-18.",
  },
};

// The captures, from the run in claims.md, at 2x.
export const shots = {
  desktop: {
    src: "captures/desktop.webp",
    w: 2560,
    h: 1600,
    alt: "The ImbatranimOS desktop at 1280 by 800: app icons on the left, a Terminal showing whoami, the Alpine release and ls, File Manager on the home folder and System Monitor behind it",
  },
  terminal: {
    src: "captures/terminal.webp",
    w: 1400,
    h: 880,
    alt: "Terminal: whoami prints imbatranim, the os-release says Alpine Linux, ls lists the home folder and ps shows only the machine’s own processes",
  },
  files: {
    src: "captures/files.webp",
    w: 1632,
    h: 720,
    alt: "File Manager on the home folder: Desktop, notes, Projects, Sample folder and notes.txt, selected, with its text in the preview pane",
  },
  marketplace: {
    src: "captures/marketplace.webp",
    w: 1442,
    h: 1440,
    alt: "Settings, Marketplace: a field to install from a GitHub address, then Accessories, Developer and Games with two apps each, and Hollow, each with an Install button",
  },
  firefox: {
    src: "captures/firefox-desktop.webp",
    w: 2560,
    h: 1600,
    alt: "Firefox 162 in a window on the ImbatranimOS desktop, on its welcome page, with the taskbar below",
  },
  phone: {
    src: "captures/phone-start.webp",
    w: 780,
    h: 1688,
    alt: "Start on a phone: a full-screen sheet with search, six pinned apps, the A to Z list, Cover screen and Log off",
  },
  phoneTerminal: {
    src: "captures/phone-terminal.webp",
    w: 780,
    h: 1688,
    alt: "Terminal open full screen on a phone, with a row of Esc, Tab, Ctrl, Alt and arrow keys above the taskbar",
  },
  setup: {
    src: "captures/setup.webp",
    w: 1280,
    h: 800,
    alt: "The first visit: Set up this machine, with fields for your name, a password and its confirmation, and Use at least 10 characters",
  },
};
