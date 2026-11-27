import { Mail, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';
import { company, emailHref, phoneHref } from '@/config/company';

export default function Contact() {
    const t = useTranslations('Contact');

    const details = [
        { label: t('office'), value: `${company.street}, ${company.zip} ${company.city}` },
        { label: t('ico'), value: company.ico },
        { label: t('dic'), value: company.dic },
        { label: t('dataBox'), value: company.dataBox },
        {
            label: t('registry'),
            value: t('registryValue', {
                court: company.registryCourt,
                section: company.registrySection,
                insert: company.registryInsert,
            }),
        },
    ];

    return (
        <section id="kontakt" className="pb-24 md:pb-32">
            <div className="container-page">
                <Reveal>
                    <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-film-700 via-film-600 to-film-500 px-6 py-12 text-white shadow-2xl shadow-film-900/25 sm:px-12 md:py-16">
                        <div
                            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/15 blur-3xl"
                            aria-hidden="true"
                        />
                        <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
                            <div>
                                <p className="eyebrow mb-4 !text-film-100">{t('eyebrow')}</p>
                                <h2 className="text-3xl !text-white sm:text-4xl md:text-5xl">{t('title')}</h2>
                                <p className="mt-5 max-w-md text-lg leading-relaxed text-film-50/90">
                                    {t('description')}
                                </p>

                                {(company.email || company.phone) && (
                                    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                        {company.email && (
                                            <a
                                                href={emailHref}
                                                className="btn bg-white text-film-700 shadow-lg hover:-translate-y-0.5 hover:shadow-xl"
                                            >
                                                <Mail size={18} />
                                                {company.email}
                                            </a>
                                        )}
                                        {company.phone && (
                                            <a
                                                href={phoneHref}
                                                className="btn border border-white/40 text-white hover:-translate-y-0.5 hover:bg-white/10"
                                            >
                                                <Phone size={18} />
                                                {company.phone}
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="rounded-3xl bg-white/10 p-7 ring-1 ring-white/20 backdrop-blur sm:p-9">
                                <h3 className="text-xl !text-white">{company.name}</h3>
                                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-film-100/80">
                                    {t('detailsTitle')}
                                </p>
                                <dl className="mt-6 divide-y divide-white/15">
                                    {details.map((detail) => (
                                        <div key={detail.label} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:gap-6">
                                            <dt className="shrink-0 text-sm text-film-100/80 sm:w-36">{detail.label}</dt>
                                            <dd className="font-semibold text-white">{detail.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
