import { ArrowUpRight, Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import Reveal from '@/components/Reveal';
import { anchors, filmSegments } from '@/config/site';

/** Karty oborů (web o fóliích) nebo sortimentu panelů (web o panelech). */
export default function Films() {
    const t = useTranslations('Films');
    const locale = useLocale();

    return (
        <section id={anchors.films} className="py-24 md:py-32">
            <div className="container-page">
                <Reveal className="max-w-2xl">
                    <p className="eyebrow mb-4">{t('eyebrow')}</p>
                    <h2 className="text-4xl md:text-5xl">{t('title')}</h2>
                    <p className="mt-5 text-lg leading-relaxed">{t('description')}</p>
                </Reveal>

                <div className="mt-14 grid gap-6 md:grid-cols-3">
                    {filmSegments.map((segment, index) => (
                        <Reveal key={segment.key} delay={index * 0.1} className="h-full">
                            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 motion-safe:hover:-translate-y-1.5 hover:border-film-200 hover:shadow-xl hover:shadow-film-900/10">
                                <div className="relative h-48 overflow-hidden" aria-hidden="true">
                                    {segment.photo ? (
                                        <>
                                            {/* eslint-disable-next-line @next/next/no-img-element -- statický export */}
                                            <img
                                                src={segment.photo}
                                                alt=""
                                                width={900}
                                                height={600}
                                                loading="lazy"
                                                decoding="async"
                                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
                                        </>
                                    ) : (
                                        <div className={`peel peel-card absolute inset-0 ${segment.surface}`}>
                                            <div className="peel-film film absolute inset-0" />
                                            <div className="peel-corner absolute right-0 top-0 drop-shadow-[-8px_10px_10px_rgba(10,18,34,0.3)]">
                                                <div className="film-back h-full w-full rounded-bl-xl [clip-path:polygon(0_0,100%_100%,0_100%)]" />
                                            </div>
                                        </div>
                                    )}
                                    <span className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-extrabold text-ink shadow-md">
                                        0{index + 1}
                                    </span>
                                </div>
                                <div className="flex flex-1 flex-col p-7">
                                    <h3 className="text-2xl">{t(`${segment.key}Title`)}</h3>
                                    <p className="mt-3 leading-relaxed text-slate-600">{t(`${segment.key}Text`)}</p>
                                    <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm font-semibold text-ink">
                                        {t(`${segment.key}Points`).split('|').map((point) => (
                                            <li key={point} className="flex items-start gap-2.5">
                                                <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-film-600" aria-hidden="true" />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                    {segment.link && (
                                        <a
                                            href={`${segment.link}${locale}/`}
                                            className="group/link mt-6 inline-flex items-center gap-1 self-start py-1 text-sm font-bold text-film-700 hover:text-film-600"
                                        >
                                            {t(`${segment.key}Link`)}
                                            <ArrowUpRight
                                                size={16}
                                                strokeWidth={2.5}
                                                aria-hidden="true"
                                                className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                                            />
                                        </a>
                                    )}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
                    <span>{t('note')}</span>
                    <a
                        href="#poptavka"
                        className="group inline-flex items-center gap-1 font-bold text-film-700 hover:text-film-600"
                    >
                        {t('noteLink')}
                        <ArrowUpRight
                            size={16}
                            strokeWidth={2.5}
                            aria-hidden="true"
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
