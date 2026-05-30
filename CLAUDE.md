O projektu

Ovo je fajl o projektu gde ćemo kreirati sajt sa blogom.

## ⚠️ Next.js 16 — nije verzija koju možda poznaješ

Ovaj projekat koristi **Next.js 16.2.6** sa **React 19.2**. Ova major verzija ima breaking changes u odnosu na ranije verzije Next.js-a: API-ji, konvencije i struktura fajlova mogu se razlikovati od podataka iz treninga. Pre pisanja netrivijalnog Next.js koda, konsultuj priloženu dokumentaciju u `node_modules/next/dist/docs/` i obrati pažnju na obaveštenja o zastarelosti (deprecation). (Vidi i `AGENTS.md`.)

Važno za ovu verziju:
- Asinhroni request API-ji — `cookies()`, `headers()`, `params` i `searchParams` su Promise-ovi i moraju se await-ovati u Server Components / route handler-ima.
- Tipovi ruta se generišu pri build-u/dev-u (`✓ Types generated`) u `.next/types/`; `tsconfig.json` ih uključuje. Pokreni `npm run dev` ili `npm run build` da ih osvežiš nakon dodavanja ruta.

## Komande

```bash
npm run dev     # Pokreće dev server na http://localhost:3000
npm run build   # Produkcioni build (takođe regeneriše tipove ruta)
npm run start   # Servira produkcioni build (zahteva prethodni build)
npm run lint    # ESLint (flat config, eslint.config.mjs)
```

Test framework još nije konfigurisan.

## Arhitektura

- **App Router** u `src/app/` — `layout.tsx` je root layout (postavlja fontove + `<html>`/`<body>`), `page.tsx` je početna ruta. Nove rute su folderi unutar `src/app/` koji sadrže `page.tsx`.
- **Path alias**: `@/*` se mapira na `src/*` (vidi `tsconfig.json`).
- **Stilizacija**: Tailwind CSS v4 preko `@tailwindcss/postcss` (konfigurisano u `postcss.config.mjs`). Globalni stilovi i Tailwind slojevi su u `src/app/globals.css` — nema `tailwind.config.js`; v4 je CSS-first.
- **Fontovi**: Geist Sans / Geist Mono učitani preko `next/font/google` u root layout-u i izloženi kao CSS varijable (`--font-geist-sans`, `--font-geist-mono`).
- **TypeScript**: strict mode uključen.

## Namera projekta

Ovo je blog sajt ("sajt sa blogom"). Sloj za sadržaj/podatke bloga još nije izgrađen — pri dodavanju, potvrdi izabrani pristup (lokalni Markdown/MDX, CMS ili baza podataka) pre scaffold-ovanja.
