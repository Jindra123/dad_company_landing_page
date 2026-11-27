"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';

const COVERED = 'polygon(0% 0%, 100% 0%, 100% 0%, 100% 100%, 0% 100%)';
const PEELED = 'polygon(0% 0%, 40% 0%, 72% 100%, 72% 100%, 0% 100%)';

export default function Films() {
    const t = useTranslations('Films');
    const reduce = useReducedMotion();

    const films = [
        { key: 'metal', surface: 'surface-metal' },
        { key: 'coated', surface: 'surface-coated' },
        { key: 'plastic', surface: 'surface-plastic' },
        { key: 'glass', surface: 'surface-glass' },
        { key: 'furniture', surface: 'surface-wood' },
        { key: 'floor', surface: 'surface-carpet' },
    ] as const;

    return (
        <section id="folie" className="py-24 md:py-32">
            <div className="container-page">
                <Reveal className="max-w-2xl">
                    <p className="eyebrow mb-4">{t('eyebrow')}</p>
                    <h2 className="text-4xl md:text-5xl">{t('title')}</h2>
                    <p className="mt-5 text-lg leading-relaxed">{t('description')}</p>
                </Reveal>

                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {films.map((film, index) => (
                        <Reveal key={film.key} delay={(index % 3) * 0.08}>
                            <article className="group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-film-200 hover:shadow-xl hover:shadow-film-900/10">
                                <div className={`relative h-40 overflow-hidden ${film.surface}`}>
                                    <motion.div
                                        className="film absolute inset-0"
                                        initial={{ clipPath: reduce ? PEELED : COVERED }}
                                        whileInView={{ clipPath: PEELED }}
                                        viewport={{ once: true, margin: '-80px' }}
                                        transition={{
                                            duration: 1.1,
                                            delay: 0.25 + (index % 3) * 0.1,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    />
                                </div>
                                <div className="p-7">
                                    <h3 className="text-xl">{t(`${film.key}Title`)}</h3>
                                    <p className="mt-2.5 leading-relaxed text-slate-600">{t(`${film.key}Text`)}</p>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
                    <span>{t('note')}</span>
                    <a
                        href="#kontakt"
                        className="group inline-flex items-center gap-1 font-bold text-film-700 hover:text-film-600"
                    >
                        {t('noteLink')}
                        <ArrowUpRight
                            size={16}
                            strokeWidth={2.5}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
