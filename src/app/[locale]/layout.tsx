import type { ReactNode } from 'react';

import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import '../globals.css';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { company, siteUrl } from '@/config/company';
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
            canonical: `/${locale}`,
            languages: { cs: '/cs', en: '/en' },
        },
        openGraph: {
            type: 'website',
            url: `/${locale}`,
            siteName: company.name,
            title: t('title'),
            description: t('description'),
            locale: locale === 'cs' ? 'cs_CZ' : 'en_US',
        },
    };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: company.name,
        url: siteUrl,
        foundingDate: String(company.founded),
        taxID: company.dic,
        identifier: company.ico,
        address: {
            '@type': 'PostalAddress',
            streetAddress: company.street,
            postalCode: company.zip,
            addressLocality: company.city,
            addressCountry: company.country,
        },
        ...(company.email ? { email: company.email } : {}),
        ...(company.phone ? { telephone: company.phone } : {}),
    };

    return (
        <html lang={locale}>
            <body className={`${manrope.variable} flex min-h-screen flex-col overflow-x-hidden font-sans`}>
                <NextIntlClientProvider>
                    <Header />
                    <main className="flex-grow">{children}</main>
                    <Footer />
                </NextIntlClientProvider>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </body>
        </html>
    );
}
