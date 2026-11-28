import type { CSSProperties } from 'react';

import { ArrowUpRight, Flame, Layers, Palette, Ruler } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';

/** Web o panelech: podle čeho vybíráme panel (tloušťka, jádro, barva, délka). */
export default function Choice() {
    const t = useTranslations('Choice');

    const items = [
        { icon: Layers, title: t('item1Title'), text: t('item1Text') },
        { icon: Flame, title: t('item2Title'), text: t('item2Text') },
        { icon: Palette, title: t('item3Title'), text: t('item3Text') },
        { icon: Ruler, title: t('item4Title'), text: t('item4Text') },
    ];

    return (
        <section id="vyber" className="pb-24 md:pb-32">
            <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                    <p className="eyebrow mb-4">{t('eyebrow')}</p>
                    <h2 className="text-4xl md:text-5xl">{t('title')}</h2>
                    <p className="mt-5 text-lg leading-relaxed">{t('description')}</p>
                    <a href="#poptavka" className="btn-primary mt-8">
                        {t('cta')}
                        <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
                    </a>
                </Reveal>

                <ul className="grid gap-5 sm:grid-cols-2">
                    {items.map((item, index) => (
                        <li
                            key={item.title}
                            className="reveal flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 hover:border-film-200 hover:shadow-xl hover:shadow-film-900/10"
                            style={{ '--d': `${index * 0.08}s` } as CSSProperties}
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-film-50 text-film-700 ring-1 ring-film-100">
                                <item.icon size={22} strokeWidth={2} aria-hidden="true" />
                            </span>
                            <h3 className="mt-6 text-xl">{item.title}</h3>
                            <p className="mt-2 leading-relaxed">{item.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
