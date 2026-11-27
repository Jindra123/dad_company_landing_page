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
            priority: locale === routing.defaultLocale ? page.priority : page.priority * 0.8,
            alternates: {
                languages: Object.fromEntries(
                    routing.locales.map((alt) => [alt, `${siteUrl}/${alt}${page.path}`]),
                ),
            },
        })),
    );
}
