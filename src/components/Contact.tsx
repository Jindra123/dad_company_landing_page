import { ArrowUpRight, Check, Mail, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';
import { company, phoneHref } from '@/config/company';

export default function Contact() {
    const t = useTranslations('Contact');

    const mailHref = company.email
        ? `mailto:${company.email}?subject=${encodeURIComponent(t('mailSubject'))}&body=${encodeURIComponent(t('mailBody'))}`
        : '';

    const channels = [
        company.phone && { icon: Phone, label: t('phone'), value: company.phone, href: phoneHref, action: t('phoneAction') },
        company.email && { icon: Mail, label: t('email'), value: company.email, href: mailHref, action: t('emailAction') },
    ].filter((channel) => !!channel);

    return (
        <section id="poptavka" className="pb-24 md:pb-32">
            <div className="container-page">
                <Reveal>
                    <div className="on-dark relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-film-900 via-film-800 to-film-700 px-6 py-12 text-white shadow-2xl shadow-film-900/25 sm:px-12 md:py-16">
                        <div
                            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-film-400/25 blur-3xl"
                            aria-hidden="true"
                        />
                        <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                            <div>
                                <p className="eyebrow mb-4 !text-film-200">{t('eyebrow')}</p>
                                <h2 className="text-3xl !text-white sm:text-4xl md:text-[2.75rem] md:leading-tight">{t('title')}</h2>
                                <p className="mt-5 max-w-md text-lg leading-relaxed text-white">{t('description')}</p>
                                <ul className="mt-5 space-y-2.5">
                                    {t('checklist').split('|').map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-white">
                                            <Check size={18} strokeWidth={3} className="mt-0.5 shrink-0 text-film-300" aria-hidden="true" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <ul className="flex flex-col gap-4">
                                {channels.map((channel) => (
                                    <li key={channel.label}>
                                        <a
                                            href={channel.href}
                                            className="group flex items-center gap-5 rounded-3xl bg-white/10 p-5 ring-1 ring-white/25 transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:bg-white hover:ring-white sm:p-6"
                                        >
                                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-film-700 shadow-md transition-colors duration-300 group-hover:bg-film-600 group-hover:text-white">
                                                <channel.icon size={22} aria-hidden="true" />
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block text-sm text-white transition-colors group-hover:text-slate-600">
                                                    {channel.label}
                                                </span>
                                                <span className="block truncate text-lg font-bold text-white transition-colors group-hover:text-ink sm:text-xl">
                                                    {channel.value}
                                                </span>
                                            </span>
                                            <span className="hidden items-center gap-1 text-sm font-bold text-white transition-colors group-hover:text-film-700 sm:flex">
                                                {channel.action}
                                                <ArrowUpRight
                                                    size={16}
                                                    strokeWidth={2.5}
                                                    aria-hidden="true"
                                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                />
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
