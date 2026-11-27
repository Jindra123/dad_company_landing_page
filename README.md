# BADESA s.r.o. – web

Web společnosti BADESA s.r.o. – ochranné samolepicí fólie v rolích pro sendvičové panely,
střešní plechy a stavební povrchy (B2B).

Next.js 16 (App Router, statický export), Tailwind CSS, next-intl (čeština a angličtina).
Animace jsou v čistém CSS; obsah je vidět i bez JavaScriptu.

## Spuštění

```bash
pnpm install
pnpm dev      # vývoj na http://localhost:3000
pnpm build    # statický web do složky out/
pnpm start    # náhled složky out/ (port z proměnné PORT, výchozí 3000)
```

## Kde co upravit

| Co | Kde |
| --- | --- |
| Údaje o firmě, e-mail, telefon | `src/config/company.ts` |
| Texty česky / anglicky | `messages/cs.json`, `messages/en.json` |
| Sekce stránky | `src/components/` |
| Ochrana osobních údajů | `src/app/[locale]/ochrana-osobnich-udaju/` a sekce `Privacy` v textech |
| Barvy | `tailwind.config.js` |
| Animace a kreslené povrchy | `src/app/globals.css` |
| Náhled pro sdílení (1200×630) | `public/og-image.png` |

## Nasazení na Render

**Doporučeno – Static Site (neusíná, CDN zdarma):**

- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Publish directory: `out`
- Redirects/Rewrites: `/` → `/cs/`, typ *Redirect (301)*
- Headers (`/*`): `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `X-Frame-Options: DENY`

**Web Service (současné nastavení):** build stejný, start command `pnpm start`.
Server `scripts/serve.mjs` obslouží složku `out/`, přesměruje `/` na `/cs/` a přidá bezpečnostní hlavičky.
Na free tarifu po 15 minutách nečinnosti usíná.

Po pořízení vlastní domény nastavte proměnnou `NEXT_PUBLIC_SITE_URL` (např. `https://www.badesa.cz`)
a web znovu sestavte – použije se v kanonických adresách, sitemapě a strukturovaných datech.
