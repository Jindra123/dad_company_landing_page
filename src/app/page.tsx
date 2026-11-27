import { siteUrl } from '@/config/company';
import { routing } from '@/i18n/routing';

/**
 * Kořen webu přesměruje na výchozí jazyk. Na serveru to řeší 301 ve scripts/serve.mjs,
 * tahle stránka je záloha pro statický hosting bez pravidla přesměrování.
 */
export default function RootPage() {
    const target = `/${routing.defaultLocale}/`;

    return (
        <html lang={routing.defaultLocale}>
            <head>
                <meta httpEquiv="refresh" content={`0; url=${target}`} />
                <link rel="canonical" href={`${siteUrl}${target}`} />
                <meta name="robots" content="noindex, follow" />
                <title>BADESA s.r.o.</title>
            </head>
            <body>
                <a href={target}>BADESA s.r.o.</a>
            </body>
        </html>
    );
}
