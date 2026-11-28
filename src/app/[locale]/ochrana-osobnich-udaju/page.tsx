import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { address, company } from '@/config/company';
import { ogImage } from '@/config/site';

interface PageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: 'Privacy' });
    const path = '/ochrana-osobnich-udaju/';

    return {
        title: t('metaTitle'),
        description: t('description'),
        alternates: {
            canonical: `/${locale}${path}`,
            languages: { cs: `/cs${path}`, en: `/en${path}`, 'x-default': `/cs${path}` },
        },
        openGraph: {
            type: 'website',
            url: `/${locale}${path}`,
            siteName: company.name,
            title: t('metaTitle'),
            description: t('description'),
            locale: locale === 'cs' ? 'cs_CZ' : 'en_US',
            images: [{ url: ogImage, width: 1200, height: 630 }],
        },
    };
}

export default async function PrivacyPage({ params }: PageProps) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'Privacy' });

    const sections = [1, 2, 3, 4, 5, 6].map((n) => ({
        title: t(`s${n}Title`),
        text: t(`s${n}Text`, { name: company.name, address, ico: company.ico, email: company.email, phone: company.phone }),
    }));

    return (
        <article className="container-page max-w-3xl pb-24 pt-32 md:pt-40">
            <a
                href={`/${locale}/`}
                className="inline-flex items-center gap-2 text-sm font-bold text-film-700 hover:text-film-600"
            >
                <ArrowLeft size={16} aria-hidden="true" />
                {t('back')}
            </a>
            <h1 className="mt-8 text-4xl md:text-5xl">{t('title')}</h1>
            <p className="mt-3 text-sm text-slate-600">{t('updated')}</p>

            <div className="mt-12 space-y-10">
                {sections.map((section) => (
                    <section key={section.title}>
                        <h2 className="text-xl">{section.title}</h2>
                        <p className="mt-3 leading-relaxed">{section.text}</p>
                    </section>
                ))}
            </div>
        </article>
    );
}
