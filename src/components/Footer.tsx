import { ArrowUp } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Logo from '@/components/Logo';
import { company } from '@/config/company';

export default function Footer() {
    const t = useTranslations('Footer');
    const nav = useTranslations('Header');
    const year = new Date().getFullYear();

    const links = [
        { label: nav('films'), href: '#folie' },
        { label: nav('how'), href: '#postup' },
        { label: nav('about'), href: '#o-nas' },
        { label: nav('contact'), href: '#kontakt' },
    ];

    return (
        <footer className="bg-ink text-slate-400">
            <div className="container-page py-14">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <Logo light />
                        <p className="mt-3 text-sm">{t('tagline')}</p>
                    </div>
                    <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
                        {links.map((link) => (
                            <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <p className="mt-10 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-400">
                    {t('legal', {
                        name: company.name,
                        address: `${company.street}, ${company.zip} ${company.city}`,
                        ico: company.ico,
                        dic: company.dic,
                        section: company.registrySection,
                        insert: company.registryInsert,
                    })}
                </p>

                <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                    <p>
                        &copy; {year} {company.name} {t('rights')}
                    </p>
                    <a href="#top" className="group inline-flex items-center gap-1.5 font-semibold hover:text-white">
                        {t('top')}
                        <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
