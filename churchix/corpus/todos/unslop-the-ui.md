---
title: Unslop Churchix's UI text and look
created: 2026-12-01
status: promoted
---

Promoted to [brief 07](../briefs/done/07-unslop-the-ui-text-and-look.md) on 2026-12-11.

The findings are on [the AI-tells page](../wiki/ai-tells.md). This todo waits for the owner's go on that page. It holds
every Change finding: 30 for the words, 3 for the look. The Keeps and the six Owner calls stay on the page. Paths are
relative to `churchix/`. Proposed text keeps every fact, number and name, and the Romanian `„…”` quotes stay.

## The words

### Footer (every page)

| file:line | today | proposed | pattern |
|---|---|---|---|
| `packages/ui/src/components/Footer.astro:19` | `IBAN Donații` | `IBAN donații` | 17 |
| `packages/ui/src/components/Footer.astro:20` | `Contact Preot` | `Contact preot` | 17 |
| `packages/ui/src/components/Footer.astro:21` | `Termeni și Condiții` | `Termeni și condiții` | 17 |
| `packages/ui/src/components/Footer.astro:22` | `Politică de Confidențialitate` | `Politică de confidențialitate` | 17 |

### Giving page (`GivingChannels`, `CampaignCard`)

| file:line | today | proposed | pattern |
|---|---|---|---|
| `packages/ui/src/components/GivingChannels.astro:62` | `Donare rapidă și securizată, găzduită de procesatorul de plăți. Datele cardului nu trec prin acest site.` | `Plata se face pe pagina procesatorului de plăți. Datele cardului nu trec prin acest site.` | 27 |
| `packages/ui/src/components/GivingChannels.astro:99` | `Donează Online` | `Donează online` | 17 |
| `packages/ui/src/components/GivingChannels.astro:180` | `*Suma este facturată lunar de operatorul dumneavoastră de telefonie.` | `Operatorul dumneavoastră de telefonie facturează suma lunar.` (the asterisk marks nothing above it, so it goes) | 29 |
| `packages/ui/src/components/GivingChannels.astro:196` | `completând Formularul 230 —` | `completând Formularul 230,` (the rest of the sentence stays) | 13 |
| `packages/ui/src/components/GivingChannels.astro:202` | `Descarcă Formularul` | `Descarcă formularul` | 17 |
| `packages/ui/src/components/CampaignCard.astro:39` | `Susține Proiectul` | `Susține proiectul` | 17 |
| `packages/ui/src/components/CampaignCard.astro:40` | `Proiect Special` | `Proiect special` | 17 |
| `packages/ui/src/components/CampaignCard.astro:122` | `Obiectiv atins — mulțumim!` | `Obiectiv atins, mulțumim!` | 13 |

### Pomelnice form

| file:line | today | proposed | pattern |
|---|---|---|---|
| `packages/ui/src/islands/PomelnicForm.tsx:129` | `Pomelnic de Vii` | `Pomelnic de vii` | 17 |
| `packages/ui/src/islands/PomelnicForm.tsx:140` | `Pentru Adormiți` | `Pentru adormiți` | 17 |
| `packages/ui/src/islands/PomelnicForm.tsx:249` | `Trimite Pomelnicul` | `Trimite pomelnicul` | 17 |

### Announcements and the 404 page

| file:line | today | proposed | pattern |
|---|---|---|---|
| `packages/ui/src/components/AnnouncementList.astro:27` | `Citește mai mult` | `Citește` (the Home card says `Citește` for the same link) | 11 |
| `packages/ui/src/layouts/ErrorLayout.astro:25` | `Pagina pe care o căutați nu există sau a fost mutată. Vă rugăm să reveniți la pagina principală a parohiei.` | `Pagina pe care o căutați nu există sau a fost mutată.` (the button below already says `Înapoi la pagina principală`) | 23 |

### Contact page

| file:line | today | proposed | pattern |
|---|---|---|---|
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:17` | `Vă așteptăm la biserică și vă stăm la dispoziție pentru orice întrebare.` | `Adresa parohiei, harta și un formular pentru cereri de rugăciune și mesaje.` | 27 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:53` | `Email` | `Adresă de email` (the Pomelnice form says `Adresă de email`) | 11 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:73` | `Hartă — ${site.name}` | `Hartă: ${site.name}` | 13 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:92` | `Apăsând „Trimite mesajul" se va deschide aplicația dvs. de email cu mesajul completat, gata de trimis.` | `„Trimite mesajul” deschide aplicația dvs. de email, cu mesajul completat.` (closing quote was a straight `"`) | 19 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:102` | `label="Nume"` | `label="Nume și prenume"` (the Pomelnice form says `Nume și prenume`) | 11 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:103` | `label="Email"` | `label="Adresă de email"` | 11 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:111` | `Vă rugăm să nu includeți date sensibile (CNP, date bancare).` | `Nu includeți date sensibile (CNP, date bancare).` | 23 |
| `apps/parohia-harlesti-bacau/src/pages/contact.astro:126` | `Verificați și apăsați „Trimite" în email pentru a` | whole text (lines 126 to 127): `Aplicația dvs. de email s-a deschis cu mesajul completat. Verificați mesajul și apăsați „Trimite” în email ca să-l trimiteți.` (drops `Mulțumim!` and the straight closing quote) | 19 |

### Despre and Program pages

| file:line | today | proposed | pattern |
|---|---|---|---|
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:14` | `title="Despre parohie"` | `title="Despre parohia noastră"` (the page's `h1`) | 11 |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:17` | `Biserica „Sfinții Trei Ierarhi” din Hârlești — o scurtă istorie a comunității.` | `Istoria bisericii „Sfinții Trei Ierarhi” din Hârlești și a comunității.` | 13 |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:30` | `Ioan Gură de Aur — prăznuiți pe 30 ianuarie.` | `Ioan Gură de Aur, prăznuiți pe 30 ianuarie.` | 13 |
| `apps/parohia-harlesti-bacau/src/pages/despre.astro:36` | `Slujitorii parohiei` | cut the line: it restates the heading `Conducerea parohiei` above it | 27 |
| `apps/parohia-harlesti-bacau/src/pages/program.astro:15` | `title="Program slujbe"` | `title="Programul slujbelor"` (the page's `h1`) | 11 |

## The look

| file:line | today | fix | rule |
|---|---|---|---|
| `packages/ui/src/components/Alert.astro:23` | `icon: "diversity_1" as IconName,` (the success alert wears the people glyph) | use the check stroke the board drew for the sent alert (`PomelnicForm.tsx:385`); `icons.ts` is generated, so the glyph is added through its generator | slop test: a glyph with no link to the message; drift from the drawn alerts |
| `packages/ui/src/components/Alert.astro:27` | `icon: "campaign" as IconName,` (the error alert wears a megaphone) | use the triangle stroke the board drew for the error alert (`PomelnicForm.tsx:384`) | same |
| `packages/ui/src/components/Footer.astro:100` | `<Icon name="diversity_1" size={16} />` (the Facebook link wears the people glyph) | drop the icon; the link text `Facebook` names it | slop test: decoration that names nothing |
