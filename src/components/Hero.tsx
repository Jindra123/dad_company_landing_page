import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

import PanelPhoto from '@/components/PanelPhoto';
import PeelSheet from '@/components/PeelSheet';
import { anchors, variant } from '@/config/site';

const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as React.CSSProperties;

export default function Hero() {
    const t = useTranslations('Hero');
    const facts = [t('fact1'), t('fact2'), t('fact3')];

    return (
        <section id="top" className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
            <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
                className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-film-300/30 blur-[110px]"
                aria-hidden="true"
            />

            <div className="container-page relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                    <p className="eyebrow anim-rise mb-6 flex items-center gap-3">
                        <span className="h-px w-8 bg-film-600" aria-hidden="true" />
                        {t('eyebrow')}
                    </p>

                    <h1 className="anim-lift text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl" style={delay(0.05)}>
                        {t('title1')}{' '}
                        <span className="bg-gradient-to-r from-film-700 to-film-500 bg-clip-text text-transparent">
                            {t('title2')}
                        </span>
                    </h1>

                    <p className="anim-rise mt-7 max-w-xl text-lg leading-relaxed text-slate-600" style={delay(0.15)}>
                        {t('description')}
                    </p>

                    <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(0.25)}>
                        <a href="#poptavka" className="btn-primary">
                            {t('primary')}
                            <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
                        </a>
                        <a href={`#${anchors.films}`} className="btn-ghost">
                            {t('secondary')}
                            <ArrowDown size={16} strokeWidth={2.5} aria-hidden="true" />
                        </a>
                    </div>

                    <ul
                        className="anim-rise mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-6 text-sm font-semibold text-slate-600"
                        style={delay(0.35)}
                    >
                        {facts.map((fact) => (
                            <li key={fact} className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-film-600" aria-hidden="true" />
                                {fact}
                            </li>
                        ))}
                    </ul>
                </div>

                {variant === 'panels' ? (
                    <PanelPhoto
                        alt={t('visualLabel')}
                        badge={t('surfaceLabel')}
                        stackTitle={t('stackTitle')}
                        layers={[t('layer1'), t('layer2'), t('layer3')]}
                    />
                ) : (
                    <PeelSheet label={t('visualLabel')} filmLabel={t('filmLabel')} surfaceLabel={t('surfaceLabel')} />
                )}
            </div>
        </section>
    );
}
