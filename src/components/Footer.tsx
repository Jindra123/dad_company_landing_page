import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import Logo from '@/components/Logo';
import { address, company } from '@/config/company';
import { mainSiteUrl, navigation, variant } from '@/config/site';

export default function Footer() {
    const t = useTranslations('Footer');
    const nav = useTranslations('Header');
    const locale = useLocale();
    const home = `/${locale}/`;
    const year = new Date().getFullYear();

    const links = navigation[variant].map((item) => ({ label: nav(item.key), href: `${home}#${item.anchor}` }));

    return (
        <footer className="on-dark bg-ink text-slate-300">
            <div className="container-page py-14">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <Logo light />
                        <p className="mt-3 text-sm">{t('tagline')}</p>
                        {variant === 'panels' && (
                            <a
                                href={`${mainSiteUrl}/${locale}/`}
                                className="group mt-3 inline-flex items-center gap-1 py-2 text-sm font-bold text-film-300 hover:text-white"
                            >
                                {t('otherSite')}
                                <ArrowUpRight
                                    size={14}
                                    strokeWidth={2.5}
                                    aria-hidden="true"
                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </a>
                        )}
                    </div>
                    <nav aria-label={t('nav')} className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold">
                        {links.map((link) => (
                            <a key={link.href} href={link.href} className="py-2 transition-colors hover:text-white">
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <p className="mt-10 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-400">
                    {t('legal', {
                        name: company.name,
                        address,
                        ico: company.ico,
                        dic: company.dic,
                        section: company.registrySection,
                        insert: company.registryInsert,
                    })}
                </p>

                <div className="mt-6 flex flex-col gap-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        &copy; {company.founded}–{year} {company.name} {t('rights')}
                    </p>
                    <div className="flex items-center gap-6">
                        <a
                            href={`/${locale}/ochrana-osobnich-udaju/`}
                            className="py-2 font-semibold underline-offset-4 hover:text-white hover:underline"
                        >
                            {t('privacy')}
                        </a>
                        <a href={`${home}#top`} className="group inline-flex items-center gap-1.5 py-2 font-semibold hover:text-white">
                            {t('top')}
                            <ArrowUp size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
