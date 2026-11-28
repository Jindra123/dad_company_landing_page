/**
 * Ze stejného kódu se sestavují dva weby:
 *  - main   – hlavní web www.badesa.cz (všechny obory),
 *  - panels – web panely.badesa.cz jen o fóliích na sendvičové panely.
 *
 * Variantu určuje proměnná NEXT_PUBLIC_SITE_VARIANT při sestavení (viz render.yaml).
 * Texty varianty panels jsou v messages/panels/*.json a přepisují jen to, co se liší.
 */
export type SiteVariant = 'main' | 'panels';

export const variant: SiteVariant = process.env.NEXT_PUBLIC_SITE_VARIANT === 'panels' ? 'panels' : 'main';

export const mainSiteUrl = 'https://www.badesa.cz';
export const panelsSiteUrl = 'https://panely.badesa.cz';

/** Odkazy v hlavičce a patičce: klíč textu v sekci Header a kotva na stránce. */
export const navigation: Record<SiteVariant, { key: string; anchor: string }[]> = {
    main: [
        { key: 'films', anchor: 'folie' },
        { key: 'lifecycle', anchor: 'ochrana' },
        { key: 'about', anchor: 'o-nas' },
        { key: 'contact', anchor: 'poptavka' },
    ],
    panels: [
        { key: 'films', anchor: 'folie' },
        { key: 'choice', anchor: 'vyber' },
        { key: 'lifecycle', anchor: 'ochrana' },
        { key: 'faq', anchor: 'otazky' },
        { key: 'contact', anchor: 'poptavka' },
    ],
};

/** Karty v sekci Fólie: klíč textu v sekci Films a kreslený povrch z globals.css. */
export const filmSegments: Record<SiteVariant, { key: string; surface: string }[]> = {
    main: [
        { key: 'panels', surface: 'surface-sandwich' },
        { key: 'roof', surface: 'surface-roof' },
        { key: 'build', surface: 'surface-build' },
    ],
    panels: [
        { key: 'roof', surface: 'surface-roof' },
        { key: 'wall', surface: 'surface-panel' },
        { key: 'cut', surface: 'surface-sandwich' },
    ],
};

export const ogImage = variant === 'panels' ? '/og-panely.png' : '/og-image.png';
