---
title: Unslop the business sites' text and look
created: 2026-12-01
status: promoted (briefs 25, 27 and 40)
tags: [unslop, owner]
---

# Unslop the business sites' text and look

Waits for the owner's go on [wiki/ai-tells.md](../wiki/ai-tells.md), which holds the owner calls and the Keep list.
Brief 23 (research only) wrote both. Nothing below is built. A row marks what a pass would change.

Promoted in part on 2026-12-02, on the owner's "unslop it" for the saloon site and auto-service: the "saloon
site" rows go to brief 25 (with owner call 2) and the "auto-service" rows to brief 27 (with owner call 1). The
bots, subcort, tractari, tavi and the look row went to
[brief 40](../briefs/done/40-unslop-the-bots-subcort-tractari-and-tavi.md) on 2026-12-05, with owner calls 3 to 8.

Rules for the pass: proposed text keeps every fact, number and name that today's text has; ș and ț are written with the
comma below; `„…”` quotes stay; business names, phone numbers, prices, hours and addresses stay as they are. A string
the approved design draws word for word appears here only when its tell is mechanical (a dash, a hyphen for a dash,
quotes, typed capitals). Any rewording of drawn copy is an owner call on the wiki page, not a row here. Tests that move
with a string are on the wiki page under "What the pass would do". The cell for `file:line` is the line where the quoted
text starts; a code form like `${site.name}` is shown as the source writes it.

## The words

37 rows, grouped by site and feature. "Pattern" is the number in the unslop skill.

### auto-service: meta descriptions and the home link's label

Done 2026-12-04 in brief 27, together with owner call 1's four lines and the ledes cut to facts.

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/auto-service/src/content/site.ts:26` | `Atelier independent specializat BMW în Târgu-Jiu — afacere de familie.` | Atelier independent specializat BMW în Târgu-Jiu, afacere de familie. | 13 |
| `sites/auto-service/src/pages/contact.astro:15` | `Sună sau scrie pe WhatsApp — atelier independent BMW în Târgu-Jiu, jud. Gorj.` | Sună sau scrie pe WhatsApp. Atelier independent BMW în Târgu-Jiu, jud. Gorj. | 13 |
| `sites/auto-service/src/pages/servicii.astro:18` | `climatizare și pre-ITP — atelier independent BMW în Târgu-Jiu.` | climatizare și pre-ITP, la un atelier independent BMW în Târgu-Jiu. | 13 |
| `sites/auto-service/src/components/Nav.astro:22` | `${site.name} — acasă` | ${site.name}, acasă | 13 (the board drew the dash; mechanical) |
| `sites/auto-service/src/components/Footer.astro:38` | `${site.name} — acasă` | ${site.name}, acasă | 13 (the board drew the dash; mechanical) |
| `sites/auto-service/src/layouts/LegalLayout.astro:24` | `${site.name} — acasă` | ${site.name}, acasă | 13 |

### saloon site

Done 2026-12-04 in brief 25, together with owner call 2's six lines.

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/saloon/src/content/site.ts:11` | `Luni - Vineri` | Luni‒Vineri (figure dash U+2012, as auto-service and subcort write ranges) | 13 (hyphen as dash; the board drew it) |
| `sites/saloon/src/content/site.ts:85` | `${h.opens} - ${h.closes}` | ${h.opens}‒${h.closes} | 13 (same) |
| `sites/saloon/src/content/faq.ts:13` | `În medie 2-3 săptămâni` | În medie 2‒3 săptămâni | 13 (same) |
| `sites/saloon/src/components/Testimonials.astro:23` | `“{t.quote}”` | „{t.quote}” | 19 (English quotes in Romanian text; the section renders only when testimonials.ts has entries) |

### saloon bots: dashes in WhatsApp replies (whatsapp/messages.ts)

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:58` | `• Manichiură (clasică & semipermanentă) — îngrijită, rezistentă până la 3 săptămâni.` | • Manichiură (clasică & semipermanentă): îngrijită, rezistentă până la 3 săptămâni. | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:59` | `• Unghii cu gel — construcție pe tipsuri sau șablon, aspect impecabil.` | • Unghii cu gel: construcție pe tipsuri sau șablon, aspect impecabil. | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:60` | `• Nail Art — French, babyboomer, ombre, pictură manuală, adaptate stilului tău.` | • Nail Art: French, babyboomer, ombre, pictură manuală, adaptate stilului tău. | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:70` | `• Manichiură — de la 80 lei` | • Manichiură: de la 80 lei | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:71` | `• Unghii cu gel — de la 150 lei` | • Unghii cu gel: de la 150 lei | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:72` | `• Nail Art — de la 20 lei / unghie` | • Nail Art: de la 20 lei / unghie | 13 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:95` | `• Luni – Vineri: 09:00 – 19:00` | • Luni‒Vineri: 09:00‒19:00 | 13 (en dash in a range; the estate writes ranges with U+2012) |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:96` | `• Sâmbătă: 10:00 – 16:00` | • Sâmbătă: 10:00‒16:00 | 13 (same) |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:107` | `Program: Luni–Vineri 09:00–19:00, Sâmbătă 10:00–16:00.` | Program: Luni‒Vineri 09:00‒19:00, Sâmbătă 10:00‒16:00. | 13 (same) |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:121` | `Sau, dacă preferi, Ana îți răspunde personal — spune-ne doar cu ce te putem ajuta.` | Sau, dacă preferi, Ana îți răspunde personal. Spune-ne doar cu ce te putem ajuta. | 13 |

### saloon bots: dashes in Instagram and Messenger replies (responses/replies.ts)

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:123` | `și nail art — totul îngrijit, cu produse de calitate.` | și nail art, totul îngrijit, cu produse de calitate. | 13 |
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:127` | `ofertă potrivită pentru tine — spune-mi ce îți dorești.` | ofertă potrivită pentru tine. Spune-mi ce îți dorești. | 13 |
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:131` | `${WHATSAPP_BOOKING_URL} — îți confirm slotul acolo.` | ${WHATSAPP_BOOKING_URL}. Îți confirm slotul acolo. | 13 |
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:149` | `Am notat — nu îți mai trimitem mesaje automate.` | Am notat. Nu îți mai trimitem mesaje automate. | 13 |
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:136` | `Program: Luni–Vineri 09:00–19:00, Sâmbătă 10:00–16:00, Duminică închis.` | Program: Luni‒Vineri 09:00‒19:00, Sâmbătă 10:00‒16:00, Duminică închis. | 13 (en dash in a range; the estate writes ranges with U+2012) |
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:145` | `(Luni–Vineri 09:00–19:00, Sâmbătă 10:00–16:00)` | (Luni‒Vineri 09:00‒19:00, Sâmbătă 10:00‒16:00) | 13 (same) |

### saloon bots: chatbot openers and padding

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:118` | `Hmm, nu sunt sigură că am înțeles.` | Nu am înțeles mesajul. | 20, 24 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:80` | `Ce frumos, abia așteptăm să te răsfățăm!` | Bine, hai să stabilim programarea. | 20, 27 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:82` | `Spune-ne, te rugăm:` | Spune-ne: | 23 |
| `sites/saloon/marketing/bots/src/bots/whatsapp/messages.ts:56` | `Iată ce îți pregătim cu drag la Ana Saloon:` | Serviciile de la Ana Saloon: | 20, 27 |
| `sites/saloon/marketing/bots/src/bots/responses/replies.ts:130` | `Ce bine, abia aștept să te văd! ✨ Programările le facem rapid pe WhatsApp,` | Programările le facem rapid pe WhatsApp, | 20, 27 |

### subcort

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/subcort/src/pages/zona.astro:66` | `Lista de mai sus e orientativă — ne deplasăm și în afara ei, în toată {site.region}.` | Lista de mai sus e orientativă. Ne deplasăm și în afara ei, în toată {site.region}. | 13 (the page is not on the board) |
| `sites/subcort/src/components/Nav.astro:22` | `${site.name} — acasă` | ${site.name}, acasă | 13 (the board drew the dash; mechanical) |
| `sites/subcort/src/pages/index.astro:45` | `Subcort — corturi pentru evenimente` | Subcort, corturi pentru evenimente | 13 (same) |

### tractari

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/tractari/src/layouts/Base.astro:15` | `Tractări auto NON-STOP în ${site.region}` | Tractări auto non-stop în ${site.region} | typed capitals for emphasis (a UI form) |
| `sites/tractari/src/content/site.ts:10` | `Sunați 24/7.` | Sună 24/7. (the page speaks to one person: "Ai rămas pe drum", "Sună acum") | 11 (one message in two forms of address) |

### tavi

| File and line | Today | Proposed | Pattern |
|---|---|---|---|
| `sites/tavi/src/pages/index.astro:98` | `each mesh's ratio beside it` | each mesh’s ratio beside it | 19, following owner call 6 (every other apostrophe on the site is curly) |

## The look

1 row. Every other look finding is a Keep or an owner call on the wiki page.

| File and line | Today | Fix | Rule |
|---|---|---|---|
| `sites/subcort/src/layouts/LegalLayout.astro:114` | `font-size: 0.94rem` | font-size: 0.9375rem, the 15 px step every other screen uses | design-system-font-size (detector hit; the legal pages are not on the board) |
