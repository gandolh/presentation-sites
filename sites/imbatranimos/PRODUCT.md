# PRODUCT.md: the ImbatranimOS page

## Register

**A product page for a personal project.** ImbatranimOS is one person's web desktop, open source and in daily use. The
page explains it to someone who has never heard of it. It sells nothing and asks for no sign-up.

## Who it is for

People who already have Docker and want a small computer of their own in a browser tab. They know what a shell and a
volume are. They don't know what this is, or how it differs from the web desktops they have seen.

## The one thing

**See what it is, then run it.** The first screen shows the desktop working and links to the three commands. Everything
between the two is there to answer "is it real?" and "what does it need?".

## Principles

1. **True today.** Every claim holds on ImbatranimOS's `main` at the commit in the footer, and
   [`claims.md`](../../design/imbatranimos/claims.md) says where each was checked. Plans stay off the page.
2. **Real captures.** The pictures and the recording come from a running machine with made-up data. Nothing on the page
   imitates the desktop in HTML, because the OS's own first rule is that it is real.
3. **The install first.** The commands are the README's, character for character, with what they need beside them.
4. **It says what it isn't.** One owner, no sudo, no two-factor sign-in, not a remote desktop, no public demo.
5. **One look with the product.** The page wears Apricot, the desktop's default theme.
6. **English.** Like tavi, and unlike the repo's other sites.

## Anti-references

- A SaaS landing page: a centred hero, feature cards, testimonials, a call to action in every section.
- A fake desktop in the page, with windows you can drag that open nothing.
- A page of badges and star counts.

## Off the page

Two ideas the owner raised for ImbatranimOS itself: installing it as a program, and streaming an installed game to the
browser. Neither exists, so the page doesn't mention them.
[research-imbatranimos-site.md](../../corpus/wiki/research-imbatranimos-site.md) has what each would take.

## Accessibility

English (`lang="en"`), with the footer's Romanian word marked `lang="ro"`. Light only. Text is at least 4.5:1 (the
lowest is 4.87:1), and the 2px focus ring at least 3:1. Buttons and the header's links are at least 44px tall. The
recording has a Pause, and with reduced motion it is never fetched: the still picture stays. Without scripting the page
reads in full, with no copy button and no recording.

## Stack

Astro 7.5.1 (static) and Tailwind 4 with one stylesheet. Two small scripts, for the recording and the copy button, and
no framework at runtime. Figtree and Solway are self-hosted through Fontsource, and the page makes no third-party
request. Served under `/imbatranim-os` (`PUBLIC_BASE`), on the origin from `PUBLIC_SITE`.
