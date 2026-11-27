import type { MetadataRoute } from 'next';

import { siteUrl } from '@/config/company';
import { routing } from '@/i18n/routing';

export const dynamic = 'force-static';

const pages = [
    { path: '/', priority: 1 },
    { path: '/ochrana-osobnich-udaju/', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
    return pages.flatMap((page) =>
        routing.locales.map((locale) => ({
            url: `${siteUrl}/${locale}${page.path}`,
            lastModified: new Date(),
            priority: Math.round((locale === routing.defaultLocale ? page.priority : page.priority * 0.8) * 10) / 10,
            alternates: {
                languages: {
                    ...Object.fromEntries(routing.locales.map((alt) => [alt, `${siteUrl}/${alt}${page.path}`])),
                    'x-default': `${siteUrl}/${routing.defaultLocale}${page.path}`,
                },
            },
        })),
    );
}
