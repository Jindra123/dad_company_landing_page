"use client";

import { useEffect, useRef, useState } from 'react';

import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';

import Logo from '@/components/Logo';

interface HeaderBarProps {
    locale: string;
    home: string;
    links: { label: string; href: string }[];
    cta: { label: string; href: string };
    phone?: { label: string; href: string; action: string };
    navLabel: string;
    menuLabel: string;
    languageLabel: string;
}

const languages = [
    { code: 'cs', name: 'Čeština' },
    { code: 'en', name: 'English' },
];

export default function HeaderBar({ locale, home, links, cta, phone, navLabel, menuLabel, languageLabel }: HeaderBarProps) {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        const onPointer = (event: PointerEvent) => {
            if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
        };
        window.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            window.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open]);

    const close = () => setOpen(false);
    // S pěti a více odkazy v menu (web o panelech) je v hlavičce méně místa: menší logo, telefon až na širokém displeji.
    const roomy = links.length <= 4;

    const switcher = (
        <div role="group" aria-label={languageLabel} className="flex items-center rounded-full border border-slate-200 bg-white/80 p-0.5">
            {languages.map((language) => (
                <a
                    key={language.code}
                    href={`/${language.code}/`}
                    lang={language.code}
                    hrefLang={language.code}
                    aria-label={language.name}
                    aria-current={language.code === locale ? 'page' : undefined}
                    className={`flex min-h-[2.25rem] min-w-[2.5rem] items-center justify-center rounded-full px-3 text-xs font-bold uppercase transition-colors ${
                        language.code === locale ? 'bg-ink text-white' : 'text-slate-600 hover:text-ink'
                    }`}
                >
                    {language.code}
                </a>
            ))}
        </div>
    );

    return (
        <header
            ref={headerRef}
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                scrolled || open
                    ? 'border-b border-slate-200/70 bg-paper/90 shadow-sm backdrop-blur-lg'
                    : 'border-b border-transparent'
            }`}
        >
            <div className="container-page flex h-[4.5rem] items-center justify-between">
                <a href={home} onClick={close} className="shrink-0">
                    <Logo className={`h-[18px] w-auto sm:h-5 ${roomy ? 'xl:h-6' : ''}`} />
                </a>

                <nav aria-label={navLabel} className="hidden items-center gap-6 whitespace-nowrap lg:flex xl:gap-8">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="group relative text-sm font-semibold text-slate-600 transition-colors hover:text-ink"
                        >
                            {link.label}
                            <span className="absolute -bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-film-600 transition-transform duration-300 group-hover:scale-x-100" />
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <div className="hidden sm:block">{switcher}</div>
                    {phone && (
                        <a
                            href={phone.href}
                            aria-label={`${phone.action} ${phone.label}`}
                            className={`hidden items-center gap-2 whitespace-nowrap text-sm font-bold text-ink transition-colors hover:text-film-700 ${
                                roomy ? 'xl:flex' : '2xl:flex'
                            }`}
                        >
                            <Phone size={16} aria-hidden="true" className="text-film-600" />
                            {phone.label}
                        </a>
                    )}
                    <a href={cta.href} className="btn-primary hidden whitespace-nowrap !min-h-0 !px-5 !py-2.5 md:inline-flex">
                        {cta.label}
                        <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
                    </a>
                    <button
                        ref={buttonRef}
                        type="button"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-ink lg:hidden"
                        aria-label={menuLabel}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                    </button>
                </div>
            </div>

            <div
                id="mobile-menu"
                className={`grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                inert={!open}
            >
                <div className="overflow-hidden">
                    <nav aria-label={navLabel} className="container-page flex flex-col gap-1 pb-6 pt-2">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={close}
                                className="rounded-xl px-3 py-3 text-lg font-bold text-ink hover:bg-white"
                            >
                                {link.label}
                            </a>
                        ))}
                        {phone && (
                            <a
                                href={phone.href}
                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-lg font-bold text-film-700 hover:bg-white"
                            >
                                <Phone size={18} aria-hidden="true" />
                                {phone.label}
                            </a>
                        )}
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-3">
                            {switcher}
                            <a href={cta.href} onClick={close} className="btn-primary">
                                {cta.label}
                            </a>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}
