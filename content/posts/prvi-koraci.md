---
title: "Prvi koraci: kako da dodam novi post"
date: "2026-05-28"
description: "Kratak vodič kroz to kako se dodaje novi tekst na blog — samo jedan Markdown fajl."
cover: "/images/prvi-koraci.png"
---

Dodavanje novog posta je namerno jednostavno: napraviš jedan Markdown fajl i to
je sve. Nema baze, nema administratorskog panela.

## Koraci

1. Napravi novi fajl u folderu `content/posts/`, na primer `moja-tema.md`.
2. Na vrh fajla stavi **frontmatter** sa osnovnim podacima.
3. Ispod frontmatter-a piši tekst u Markdownu.

Ime fajla postaje adresa posta. `moja-tema.md` će biti dostupan na
`/blog/moja-tema`.

## Šablon frontmatter-a

```markdown
---
title: "Naslov posta"
date: "2026-05-30"
description: "Kratak opis koji se vidi u listi postova."
cover: "/images/moja-slika.png"
---

Ovde počinje tekst...
```

## Šta Markdown podržava

- **Podebljano** i *iskošeno* pismo
- Liste (kao ova)
- [Linkovi](https://example.com)
- Naslovi, citati i blokovi koda

| Stvar      | Podržano |
| ---------- | -------- |
| Tabele     | Da       |
| Slike      | Da       |
| Emodži     | 🎉       |

To je sve što ti treba za početak. Srećno pisanje!
