"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';

export default function How() {
    const t = useTranslations('How');
    const reduce = useReducedMotion();

    const steps = [
        { icon: Layers, title: t('step1Title'), text: t('step1Text') },
        { icon: ShieldCheck, title: t('step2Title'), text: t('step2Text') },
        { icon: Sparkles, title: t('step3Title'), text: t('step3Text') },
    ];

    return (
        <section id="postup" className="relative overflow-hidden bg-ink py-24 text-slate-300 md:py-32">
            <div
                className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-film-600/25 blur-[120px]"
                aria-hidden="true"
            />
            <div className="container-page relative">
                <Reveal>
                    <p className="eyebrow mb-4 !text-film-300">{t('eyebrow')}</p>
                    <h2 className="text-4xl !text-white md:text-6xl">{t('title')}</h2>
                </Reveal>

                <div className="relative mt-16">
                    <motion.div
                        className="absolute left-0 top-6 hidden h-0.5 w-full origin-left bg-gradient-to-r from-film-400 via-film-500/70 to-film-500/0 md:block"
                        initial={reduce ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                        aria-hidden="true"
                    />

                    <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
                        {steps.map((step, index) => (
                            <li key={step.title}>
                                <Reveal delay={index * 0.15}>
                                    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-film-600 text-white shadow-lg shadow-film-600/40">
                                        <step.icon size={22} strokeWidth={2} />
                                    </div>
                                    <p className="mt-7 text-sm font-bold tracking-[0.2em] text-film-300">
                                        0{index + 1}
                                    </p>
                                    <h3 className="mt-2 text-2xl !text-white">{step.title}</h3>
                                    <p className="mt-3 leading-relaxed text-slate-400">{step.text}</p>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
