"use client";

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

import PeelSheet from '@/components/PeelSheet';

export default function Hero() {
    const t = useTranslations('Hero');
    const reduce = useReducedMotion();

    const container: Variants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
    };
    const item: Variants = {
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
    };

    const facts = [t('fact1'), t('fact2'), t('fact3')];

    return (
        <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
            <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
                className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-film-300/30 blur-[110px]"
                aria-hidden="true"
            />

            <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
                <motion.div variants={container} initial={reduce ? false : 'hidden'} animate="visible">
                    <motion.p variants={item} className="eyebrow mb-6 flex items-center gap-3">
                        <span className="h-px w-8 bg-film-500" />
                        {t('eyebrow')}
                    </motion.p>

                    <motion.h1 variants={item} className="text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl">
                        {t('title1')}{' '}
                        <span className="bg-gradient-to-r from-film-700 to-film-400 bg-clip-text text-transparent">
                            {t('title2')}
                        </span>
                    </motion.h1>

                    <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600">
                        {t('description')}
                    </motion.p>

                    <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <a href="#folie" className="btn-primary">
                            {t('primary')}
                            <ArrowDown size={16} strokeWidth={2.5} />
                        </a>
                        <a href="#kontakt" className="btn-ghost">
                            {t('secondary')}
                            <ArrowUpRight size={16} strokeWidth={2.5} />
                        </a>
                    </motion.div>

                    <motion.ul
                        variants={item}
                        className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-6 text-sm font-semibold text-slate-500"
                    >
                        {facts.map((fact) => (
                            <li key={fact} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-film-500" />
                                {fact}
                            </li>
                        ))}
                    </motion.ul>
                </motion.div>

                <PeelSheet filmLabel={t('filmLabel')} surfaceLabel={t('surfaceLabel')} />
            </div>
        </section>
    );
}
