/**
 * Údaje o společnosti na jednom místě.
 *
 * Právní údaje pocházejí z ARES a obchodního rejstříku (ověřeno 27. 11. 2026).
 * E-mail a telefon nejsou nikde veřejně uvedené – doplňte je sem.
 * Dokud zůstanou prázdné, web je nezobrazuje.
 */
export const company = {
    name: 'BADESA s.r.o.',
    brand: 'Badesa',
    ico: '26239302',
    dic: 'CZ26239302',
    street: 'M. Knesla 4014',
    zip: '760 01',
    city: 'Zlín',
    country: 'CZ',
    founded: 2001,
    registryCourt: 'Krajský soud v Brně',
    registrySection: 'C',
    registryInsert: '39173',
    dataBox: '837qeup',

    // TODO: doplnit skutečné kontakty, např. 'info@badesa.cz' a '+420 600 000 000'
    email: '' as string,
    phone: '' as string,
} as const;

export const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://dad-company-landing-page.onrender.com';

/** Telefon bez mezer pro odkaz tel: */
export const phoneHref = company.phone ? `tel:${company.phone.replace(/\s+/g, '')}` : '';
export const emailHref = company.email ? `mailto:${company.email}` : '';
