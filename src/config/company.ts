import { mainSiteUrl, panelsSiteUrl, variant } from '@/config/site';

/**
 * Údaje o společnosti na jednom místě.
 *
 * Právní údaje pocházejí z ARES a obchodního rejstříku (ověřeno 27. 11. 2026)
 * a zobrazují se v patičce (§ 435 občanského zákoníku). E-mail a telefon se
 * zobrazují v sekci Poptávka; prázdná hodnota se na webu nezobrazí.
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
    registrySection: 'C',
    registryInsert: '39173',

    email: 'badesa@post.cz' as string,
    phone: '+420 607 262 323' as string,
} as const;

export const address = `${company.street}, ${company.zip} ${company.city}`;

/** Adresa webu bez koncového lomítka (lze přepsat proměnnou NEXT_PUBLIC_SITE_URL). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? (variant === 'panels' ? panelsSiteUrl : mainSiteUrl)).replace(/\/$/, '');

export const phoneE164 = company.phone.replace(/\s+/g, '');
export const phoneHref = company.phone ? `tel:${phoneE164}` : '';
