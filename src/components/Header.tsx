"use client";

import { useState, useTransition } from 'react';

import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X, Globe } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';

import { Link, usePathname, useRouter } from '@/i18n/navigation';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isPending, startTransition] = useTransition(); // Handle pending state

    const t = useTranslations('Header');
    const locale = useLocale();

    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();

    const switchLanguage = (nextLocale: string) => {
        const currentLocale = locale;
        if (nextLocale === currentLocale) return;

        let cleanPath = pathname;
        if (cleanPath.startsWith(`/${currentLocale}`)) {
            cleanPath = cleanPath.replace(`/${currentLocale}`, '');
        }
        if (cleanPath.startsWith(`/${nextLocale}`)) {
            cleanPath = cleanPath.replace(`/${nextLocale}`, '');
        }
        if (cleanPath === '') cleanPath = '/';

        startTransition(() => {
            router.replace(
                // @ts-expect-error -- Standard next-intl pattern
                { pathname: cleanPath, params },
                { locale: nextLocale }
            );
        });
    };

    const navLinks = [
        { name: t('About'), href: '#about' },
        { name: t('Industries'), href: '#industries' },
        { name: t('Products'), href: '#products' },
        { name: t('Process'), href: '#process' },
    ];

    return (
        <>
            <div className="fixed top-6 left-0 right-0 z-[100] flex justify-center px-4 md:px-8">
                <header className="relative w-full max-w-7xl">
                    <div className="bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-white/50 px-5 py-3 flex items-center justify-between transition-all duration-300 relative z-20">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-9 h-9 bg-blue-900 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm group-hover:bg-blue-800 transition-colors">
                                B
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-extrabold text-slate-900 tracking-tight leading-none group-hover:text-blue-900 transition-colors">
                                    {t('Badesa')}
                                </span>
                            </div>
                        </Link>
                        <nav className="hidden md:flex items-center gap-8">
                            {navLinks.map((link, index) => (
                                <div key={link.name} className="flex items-center gap-8">
                                    <Link
                                        href={link.href}
                                        className="text-sm font-semibold text-slate-600 hover:text-blue-900 transition-colors tracking-wide"
                                    >
                                        {link.name}
                                    </Link>
                                    {index !== navLinks.length - 1 && (
                                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                                    )}
                                </div>
                            ))}
                        </nav>
                        <div className="flex items-center gap-3">
                            <div className={`hidden md:flex items-center bg-slate-100 rounded-full px-1 py-1 border border-slate-200 ${isPending ? 'opacity-50' : ''}`}>
                                <button
                                    onClick={() => switchLanguage('en')}
                                    disabled={isPending}
                                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                                        locale === 'en'
                                            ? 'bg-white text-blue-900 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    EN
                                </button>
                                <button
                                    onClick={() => switchLanguage('cs')}
                                    disabled={isPending}
                                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                                        locale === 'cs'
                                            ? 'bg-white text-blue-900 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                >
                                    CS
                                </button>
                            </div>

                            <Link
                                href="#contact"
                                className="group flex items-center gap-3 bg-blue-900 text-white pl-5 pr-1.5 py-1.5 rounded-full hover:bg-blue-800 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ease-out"
                            >
                                <span className="text-sm font-bold tracking-wide pl-2 hidden sm:inline">{t('GetAQuote')}</span>
                                <span className="text-sm font-bold tracking-wide pl-2 sm:hidden">{t('Quote')}</span>

                                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-blue-900 group-hover:rotate-45 transition-transform duration-300 shadow-sm">
                                    <ArrowUpRight size={18} strokeWidth={2.5} />
                                </div>
                            </Link>

                            <button
                                className="md:hidden w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="absolute top-full left-0 right-0 mt-2 z-10"
                            >
                                <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-4 flex flex-col gap-2 overflow-hidden">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
                                        >
                                            <span className="text-lg font-bold text-slate-700 group-hover:text-blue-900">
                                                {link.name}
                                            </span>
                                            <ArrowUpRight className="text-slate-300 group-hover:text-blue-900 transition-colors" size={20} />
                                        </Link>
                                    ))}
                                    <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 mt-2">
                                        <div className="flex items-center gap-3">
                                            <Globe size={20} className="text-blue-900" />
                                            <span className="text-sm font-bold text-slate-700">{t('Language') || "Language"}</span>
                                        </div>
                                        <div className="flex items-center bg-white rounded-lg p-1 border border-slate-200">
                                            <button
                                                onClick={() => switchLanguage('en')}
                                                disabled={isPending}
                                                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                                                    locale === 'en' ? 'bg-blue-100 text-blue-900' : 'text-slate-500'
                                                }`}
                                            >
                                                EN
                                            </button>
                                            <button
                                                onClick={() => switchLanguage('cs')}
                                                disabled={isPending}
                                                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                                                    locale === 'cs' ? 'bg-blue-100 text-blue-900' : 'text-slate-500'
                                                }`}
                                            >
                                                CS
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </header>
            </div>
        </>
    );
}