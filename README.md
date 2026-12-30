# Second Shot Media

Website voor [Second Shot Media](https://www.secondshotmedia.nl) — fotograaf en videograaf uit Utrecht voor zakelijke events, bedrijfsfeesten, festivals, pretparken en andere leisure.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

## Ontwikkeling

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Beschrijving |
|--------|--------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server lokaal |
| `npm test` | Controleert de gebouwde site (eerst `npm run build`). Live controleren: `TEST_URL=https://www.secondshotmedia.nl npm test` |
| `npm run gallery:optimize` | Optimaliseer foto's uit `gallery-incoming/` naar `public/gallery/` |
| `npm run reels:optimize` | Optimaliseer reels uit `reels-incoming/` |

## Deploy op Vercel

De site is bedoeld voor **Vercel** (Git-integratie, automatische builds).

1. Import deze repo in Vercel.
2. Koppel domein `secondshotmedia.nl`.

Zie [DEPLOYMENT.md](./DEPLOYMENT.md) voor DNS, CLI en checklist.

## Structuur

- `src/app/` — pagina's en routes
- `src/lib/branches.ts` — content per dienst/branche
- `src/lib/cities.ts` + `steden.txt` — SEO stadspagina's
- `public/gallery/` — geoptimaliseerde portfolio-afbeeldingen
- `gallery-incoming/` — staging voor nieuwe foto's (niet op Vercel)

## Leesbaar voor AI-assistenten

Vraagt een AI-assistent met de header `Accept: text/markdown` om een pagina, dan krijgt hij die als Markdown. Bezoekers en zoekmachines krijgen gewoon de normale pagina.

- `scripts/build-markdown.mjs` maakt na elke build van iedere pagina een Markdown-versie in `public/_md/` (staat niet in Git).
- `src/proxy.ts` geeft die versie terug, of een 404 in Markdown als de pagina niet bestaat. Het draait alleen bij verzoeken om Markdown.
- `public/llms.txt` vertelt assistenten wanneer ze Second Shot Media kunnen aanraden en hoe je een voorstel aanvraagt. Werk dit bestand bij als de diensten veranderen.
- `src/components/pages/PrivacyPage.tsx` is de privacyverklaring. Werk die bij als er een nieuw formulier, een nieuwe dienst of een cookie bijkomt.

## Twee talen

Nederlands staat op de hoofdadressen, Engels onder `/en/` met eigen Engelse adressen. Elke pagina heeft beide versies.

- `src/lib/i18n.ts` koppelt elk Nederlands adres aan het Engelse. In de code gebruik je altijd het Nederlandse adres; `localizePath()` maakt er het juiste van.
- Langere teksten: Nederlands in `src/lib/*.ts`, Engels in `src/lib/en/*.ts`.
- Teksten van losse pagina's: in `src/components/pages/*.tsx`, beide talen onder elkaar.
- Titels van video's en beschrijvingen van foto's: `content/portfolio.json` en `content/portfolio.en.json`. Ontbreekt een Engelse titel, dan verschijnt de Nederlandse.
- Pas je een Nederlandse tekst aan, pas dan ook de Engelse aan. Een nieuwe pagina zonder Engels adres of Engelse tekst laat de build stoppen.
