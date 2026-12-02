/**
 * Ze stejného kódu se sestavují dva weby:
 *  - main   – www.badesa.cz: ochranné samolepicí fólie (všechny obory),
 *  - panels – www.panely.badesa.cz: divize, která prodává sendvičové panely.
 *
 * Variantu určuje proměnná NEXT_PUBLIC_SITE_VARIANT při sestavení (viz render.yaml).
 * Texty varianty panels jsou v messages/panels/*.json a přepisují jen to, co se liší.
 */
export type SiteVariant = 'main' | 'panels';

export const variant: SiteVariant = process.env.NEXT_PUBLIC_SITE_VARIANT === 'panels' ? 'panels' : 'main';

export const mainSiteUrl = 'https://www.badesa.cz';
// Hlavní adresa s www – Render pak panely.badesa.cz přesměruje sám a obě se počítají jako jedna doména.
export const panelsSiteUrl = 'https://www.panely.badesa.cz';

/** Kotvy sekcí (id v HTML), aby adresy odpovídaly obsahu webu. */
export const anchors = {
    main: { films: 'folie', lifecycle: 'ochrana' },
    panels: { films: 'sortiment', lifecycle: 'dodavka' },
}[variant];

/** Odkazy v hlavičce a patičce: klíč textu v sekci Header a kotva na stránce. */
export const navigation: { key: string; anchor: string }[] = {
    main: [
        { key: 'films', anchor: anchors.films },
        { key: 'lifecycle', anchor: anchors.lifecycle },
        { key: 'about', anchor: 'o-nas' },
        { key: 'contact', anchor: 'poptavka' },
    ],
    panels: [
        { key: 'films', anchor: anchors.films },
        { key: 'choice', anchor: 'vyber' },
        { key: 'lifecycle', anchor: anchors.lifecycle },
        { key: 'faq', anchor: 'otazky' },
        { key: 'contact', anchor: 'poptavka' },
    ],
}[variant];

/**
 * Karty v sekci Films: klíč textu a fotka (zdroj fotek viz README).
 * Web o fóliích: přes fotku se při zobrazení odlepí ochranná fólie (peel).
 * Web o panelech: jen fotka.
 */
export const filmSegments: { key: string; photo: string; peel?: boolean; link?: string }[] = {
    main: [
        { key: 'panels', photo: '/panely/stena.jpg', peel: true, link: `${panelsSiteUrl}/` },
        { key: 'roof', photo: '/panely/strecha.jpg', peel: true },
        { key: 'build', photo: '/folie/stavba.jpg', peel: true },
    ],
    panels: [
        { key: 'roof', photo: '/panely/strecha.jpg' },
        { key: 'wall', photo: '/panely/stena.jpg' },
        { key: 'facade', photo: '/panely/fasada.jpg' },
    ],
}[variant];

/** Odkaz v patičce na druhý web firmy. */
export const otherSiteUrl = variant === 'panels' ? mainSiteUrl : panelsSiteUrl;

export const ogImage = variant === 'panels' ? '/og-panely.png' : '/og-image.png';
