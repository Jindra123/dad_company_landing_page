import { useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';

export default function About() {
    const t = useTranslations('About');

    const stats = [
        { value: t('stat1Value'), label: t('stat1Label') },
        { value: t('stat2Value'), label: t('stat2Label') },
        { value: t('stat3Value'), label: t('stat3Label') },
    ];

    return (
        <section id="o-nas" className="py-24 md:py-32">
            <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
                <Reveal>
                    <p className="eyebrow mb-4">{t('eyebrow')}</p>
                    <h2 className="text-4xl md:text-5xl">{t('title')}</h2>
                </Reveal>

                <div>
                    <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed">
                        <p>{t('p1')}</p>
                        <p>{t('p2')}</p>
                    </Reveal>

                    <Reveal delay={0.2}>
                        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-3 sm:gap-4">
                            {stats.map((stat) => (
                                <div key={stat.label} className="flex flex-col-reverse justify-end">
                                    <dt className="mt-1 text-sm leading-snug text-slate-600">{stat.label}</dt>
                                    <dd className="text-4xl font-extrabold tracking-tight text-ink">{stat.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
