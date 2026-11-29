import type { ReactNode } from 'react';

import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import '../globals.css';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { REVEAL_SCRIPT } from '@/components/Reveal';
import { company, phoneE164, siteUrl } from '@/config/company';
import { filmSegments, mainSiteUrl, ogImage, variant } from '@/config/site';
import { routing } from '@/i18n/routing';

const manrope = Manrope({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-manrope',
    display: 'swap',
});

interface LayoutProps {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
    themeColor: '#F5F7FA',
};

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) return {};
    const t = await getTranslations({ locale, namespace: 'Meta' });

    return {
        metadataBase: new URL(siteUrl),
        title: t('title'),
        description: t('description'),
        alternates: {
            canonical: `/${locale}/`,
            languages: { cs: '/cs/', en: '/en/', 'x-default': '/cs/' },
        },
        openGraph: {
            type: 'website',
            url: `/${locale}/`,
            siteName: company.name,
            title: t('title'),
            description: t('description'),
            locale: locale === 'cs' ? 'cs_CZ' : 'en_US',
            alternateLocale: locale === 'cs' ? 'en_US' : 'cs_CZ',
            images: [{ url: ogImage, width: 1200, height: 630, alt: t('ogAlt') }],
        },
        twitter: { card: 'summary_large_image', images: [ogImage] },
    };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'Header' });
    const meta = await getTranslations({ locale, namespace: 'Meta' });
    const films = await getTranslations({ locale, namespace: 'Films' });
    // Firma je jedna – oba weby odkazují na stejnou organizaci na hlavním webu.
    const organizationId = `${mainSiteUrl}/#organization`;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': organizationId,
                name: company.name,
                legalName: company.name,
                alternateName: company.brand,
                url: `${mainSiteUrl}/cs/`,
                logo: `${mainSiteUrl}/brand/badesa-mark.png`,
                ...(variant === 'main' && { description: meta('description') }),
                foundingDate: String(company.founded),
                vatID: company.dic,
                taxID: company.dic,
                identifier: { '@type': 'PropertyValue', propertyID: 'IČO', value: company.ico },
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: company.street,
                    postalCode: company.zip,
                    addressLocality: company.city,
                    addressCountry: company.country,
                },
                knowsAbout: filmSegments.map((segment) => films(`${segment.key}Title`)),
                contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'sales',
                    telephone: phoneE164,
                    email: company.email,
                    availableLanguage: ['cs', 'en'],
                },
            },
            {
                '@type': 'WebSite',
                '@id': `${siteUrl}/#website`,
                url: `${siteUrl}/cs/`,
                name: variant === 'panels' ? meta('siteName') : company.name,
                inLanguage: locale,
                publisher: { '@id': organizationId },
            },
        ],
    };

    return (
        <html lang={locale} suppressHydrationWarning>
            <body className={`${manrope.variable} flex min-h-screen flex-col overflow-x-hidden font-sans`}>
                <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
                <a
                    href="#obsah"
                    className="sr-only rounded-full bg-ink px-5 py-3 text-sm font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60]"
                >
                    {t('skip')}
                </a>
                <Header />
                <main id="obsah" tabIndex={-1} className="flex-grow outline-none">
                    {children}
                </main>
                <Footer />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            </body>
        </html>
    );
}
