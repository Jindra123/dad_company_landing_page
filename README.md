# BADESA s.r.o. – web

Jednostránkový web společnosti BADESA s.r.o. (ochranné samolepicí fólie).
Next.js 16 (App Router), Tailwind CSS, Framer Motion, next-intl (čeština a angličtina).

## Spuštění

```bash
pnpm install
pnpm dev      # vývoj na http://localhost:3000
pnpm build    # produkční build
pnpm start    # spuštění produkčního buildu
```

## Kde co upravit

| Co | Kde |
| --- | --- |
| Údaje o firmě, e-mail, telefon | `src/config/company.ts` |
| Texty česky / anglicky | `messages/cs.json`, `messages/en.json` |
| Sekce stránky | `src/components/` |
| Barvy a animace | `tailwind.config.js`, `src/app/globals.css` |

E-mail a telefon jsou v `src/config/company.ts` zatím prázdné. Jakmile je doplníte,
objeví se v sekci Kontakt automaticky jako tlačítka.

## Nasazení (Render)

Build command `pnpm install --frozen-lockfile && pnpm build`, start command `pnpm start`.
Volitelná proměnná `NEXT_PUBLIC_SITE_URL` nastaví adresu webu pro metadata
(výchozí je adresa na onrender.com).
