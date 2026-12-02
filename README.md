# BADESA s.r.o. – web

Web společnosti BADESA s.r.o. – ochranné samolepicí fólie v rolích pro sendvičové panely,
střešní plechy a stavební povrchy (B2B).

Next.js 16 (App Router, statický export), Tailwind CSS, next-intl (čeština a angličtina).
Animace jsou v čistém CSS; obsah je vidět i bez JavaScriptu.

Ze stejného kódu vznikají dva weby:

| Web | Varianta | Texty |
| --- | --- | --- |
| www.badesa.cz – všechny obory | `main` (výchozí) | `messages/cs.json`, `messages/en.json` |
| www.panely.badesa.cz – prodej sendvičových panelů | `panels` | navíc `messages/panels/*.json` (přepisují jen odlišné texty) |

Variantu určuje proměnná `NEXT_PUBLIC_SITE_VARIANT` při sestavení. Sekce, odkazy v menu a karty
jednotlivých variant jsou v `src/config/site.ts`.

Fotky webu o panelech (`public/panely/`) jsou zatím ilustrační z [Pexels](https://www.pexels.com/license/)
(licence dovoluje komerční použití bez uvedení autora): hala 20170984, střecha 18275847,
stěna 35414718, fasáda 34583793. Web o fóliích používá na kartách fotky stěny a střechy z `public/panely/`
a interiér `public/folie/stavba.jpg` (Pexels 7031616); náhled pro sdílení `public/og-image.png` je složený
z fotky střechy (Pexels 18275847). Nahraďte je vlastními fotkami se stejným názvem souboru.

## Spuštění

```bash
pnpm install
pnpm dev      # vývoj na http://localhost:3000
pnpm build    # statický web do složky out/
pnpm start    # náhled složky out/ (port z proměnné PORT, výchozí 3000)

# web o panelech (PowerShell: $env:NEXT_PUBLIC_SITE_VARIANT='panels'; pnpm build)
NEXT_PUBLIC_SITE_VARIANT=panels pnpm build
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

**Doporučeno – Static Site (zdarma, neusíná, CDN):** vše je popsané v `render.yaml`.
V Render Dashboardu zvolte *New → Blueprint* a vyberte tento repozitář. Render podle souboru
vytvoří službu `badesa-web` včetně buildu, přesměrování `/` → `/cs/`, hlaviček a domény `www.badesa.cz`.

DNS u registrátora domény:

| Záznam | Název | Hodnota |
| --- | --- | --- |
| CNAME | `www` | `badesa-web.onrender.com` (přesnou adresu ukáže Render u služby) |
| A | `@` (badesa.cz) | `216.24.57.1` |
| CNAME | `panely` | `badesa-panely.onrender.com` (web o panelech, služba `badesa-panely`) |
| CNAME | `www.panely` | `badesa-panely.onrender.com` (hlavní adresa webu o panelech) |

Případné záznamy AAAA pro `@` a `www` smažte. HTTPS certifikát vystaví Render automaticky a
`badesa.cz` přesměruje na `www.badesa.cz`. Záznamy MX pro e-mail nechte beze změny.

**Web Service (původní nastavení):** build stejný, start command `pnpm start`.
Server `scripts/serve.mjs` obslouží složku `out/`, přesměruje `/` na `/cs/` a přidá bezpečnostní hlavičky.
Na free tarifu po 15 minutách nečinnosti usíná.

Po pořízení vlastní domény nastavte proměnnou `NEXT_PUBLIC_SITE_URL` (např. `https://www.badesa.cz`)
a web znovu sestavte – použije se v kanonických adresách, sitemapě a strukturovaných datech.
