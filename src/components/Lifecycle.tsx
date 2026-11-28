import { Calculator, ClipboardList, Factory, Hammer, Truck, Warehouse } from 'lucide-react';
import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';
import { anchors, variant } from '@/config/site';

/** Fólie: cesta povrchu od výroby po montáž. Panely: jak probíhá dodávka. */
const icons = {
    main: [Factory, Warehouse, Truck, Hammer],
    panels: [ClipboardList, Calculator, Factory, Truck],
}[variant];

export default function Lifecycle() {
    const t = useTranslations('Lifecycle');

    const steps = icons.map((icon, index) => ({
        icon,
        title: t(`step${index + 1}Title`),
        text: t(`step${index + 1}Text`),
    }));

    return (
        <section id={anchors.lifecycle} className="on-dark relative overflow-hidden bg-ink py-24 text-slate-300 md:py-32">
            <div
                className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-film-600/25 blur-[120px]"
                aria-hidden="true"
            />
            <div className="container-page relative">
                <Reveal className="max-w-2xl">
                    <p className="eyebrow mb-4 !text-film-300">{t('eyebrow')}</p>
                    <h2 className="text-4xl !text-white md:text-5xl">{t('title')}</h2>
                    <p className="mt-5 text-lg leading-relaxed text-slate-300">{t('description')}</p>
                </Reveal>

                <Reveal className="relative mt-16">
                    <div
                        className="draw-line absolute left-0 top-6 hidden h-0.5 w-full origin-left bg-gradient-to-r from-film-400 via-film-500/70 to-film-500/0 lg:block"
                        aria-hidden="true"
                    />
                    <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                        {steps.map((step, index) => (
                            <li key={step.title}>
                                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-film-600 text-white shadow-lg shadow-film-600/40">
                                    <step.icon size={22} strokeWidth={2} aria-hidden="true" />
                                </div>
                                <p className="mt-7 text-sm font-bold tracking-[0.2em] text-film-300">0{index + 1}</p>
                                <h3 className="mt-2 text-2xl !text-white">{step.title}</h3>
                                <p className="mt-3 leading-relaxed text-slate-300">{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </Reveal>
            </div>
        </section>
    );
}
