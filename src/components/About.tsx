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

                    <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-slate-200 pt-8">
                        {stats.map((stat, index) => (
                            <Reveal key={stat.label} delay={0.15 + index * 0.1}>
                                <div className="flex flex-col-reverse">
                                    <dt className="mt-2 text-sm leading-snug text-slate-500">{stat.label}</dt>
                                    <dd className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                                        {stat.value}
                                    </dd>
                                </div>
                            </Reveal>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
