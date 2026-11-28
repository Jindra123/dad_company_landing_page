import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';

const QUESTIONS = [1, 2, 3, 4] as const;

/** Panely: časté otázky. Nativní <details>, funguje bez JavaScriptu. */
export default function Faq() {
    const t = useTranslations('Faq');

    return (
        <section id="otazky" className="pb-24 md:pb-32">
            <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <Reveal>
                    <p className="eyebrow mb-4">{t('eyebrow')}</p>
                    <h2 className="text-4xl md:text-5xl">{t('title')}</h2>
                </Reveal>

                <Reveal delay={0.1} className="divide-y divide-slate-200 border-y border-slate-200">
                    {QUESTIONS.map((n) => (
                        <details key={n} className="group py-2">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-xl py-4 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                                {t(`q${n}`)}
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-film-700 transition-transform duration-300 group-open:rotate-45">
                                    <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
                                </span>
                            </summary>
                            <p className="pb-5 pr-14 leading-relaxed">{t(`a${n}`)}</p>
                        </details>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
