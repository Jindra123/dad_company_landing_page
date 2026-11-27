"use client";

import { useEffect, useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import Logo from '@/components/Logo';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export default function Header() {
    const t = useTranslations('Header');
    const locale = useLocale();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = [
        { label: t('films'), href: '#folie' },
        { label: t('how'), href: '#postup' },
        { label: t('about'), href: '#o-nas' },
        { label: t('contact'), href: '#kontakt' },
    ];

    const languages = (
        <div className="flex items-center rounded-full border border-slate-200 bg-white/80 p-0.5" aria-label={t('language')}>
            {routing.locales.map((code) => (
                <Link
                    key={code}
                    href="/"
                    locale={code}
                    aria-current={code === locale ? 'true' : undefined}
                    className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase transition-colors ${
                        code === locale ? 'bg-ink text-white' : 'text-slate-500 hover:text-ink'
                    }`}
                >
                    {code}
                </Link>
            ))}
        </div>
    );

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                scrolled || open
                    ? 'border-b border-slate-200/70 bg-paper/85 backdrop-blur-lg'
                    : 'border-b border-transparent'
            }`}
        >
            <div className="container-page flex h-[4.5rem] items-center justify-between">
                <a href="#top" aria-label="Badesa">
                    <Logo />
                </a>

                <nav className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="group relative text-sm font-semibold text-slate-600 transition-colors hover:text-ink"
                        >
                            {link.label}
                            <span className="absolute -bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-film-500 transition-transform duration-300 group-hover:scale-x-100" />
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <div className="hidden sm:block">{languages}</div>
                    <a href="#kontakt" className="btn-primary hidden !px-5 !py-2.5 md:inline-flex">
                        {t('cta')}
                        <ArrowUpRight size={16} strokeWidth={2.5} />
                    </a>
                    <button
                        type="button"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-ink md:hidden"
                        aria-label={t('menu')}
                        aria-expanded={open}
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden md:hidden"
                    >
                        <nav className="container-page flex flex-col gap-1 pb-6 pt-2">
                            {links.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="rounded-xl px-3 py-3 text-lg font-bold text-ink hover:bg-white"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="mt-3 flex items-center justify-between gap-3 px-3">
                                {languages}
                                <a href="#kontakt" onClick={() => setOpen(false)} className="btn-primary !py-2.5">
                                    {t('cta')}
                                </a>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
