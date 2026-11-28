import type { CSSProperties } from 'react';

import { Check } from 'lucide-react';

interface PanelPhotoProps {
    alt: string;
    badge: string;
    stackTitle: string;
    /** Vrstvy panelu shora dolů: plech, jádro, vnitřní plech. */
    layers: [string, string, string];
}

const bars = ['pv-bar-skin', 'pv-bar-core', 'pv-bar-liner'];

/**
 * Úvodní fotka webu o panelech s kartičkou „skladba panelu“.
 * Fotka se při zobrazení jemně přiblíží, kartička vyjede a vrstvy se vykreslí postupně.
 */
export default function PanelPhoto({ alt, badge, stackTitle, layers }: PanelPhotoProps) {
    return (
        <figure className="pv in-view relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-film-400/25 blur-3xl" aria-hidden="true" />

            <div className="aspect-[5/6] overflow-hidden rounded-[1.75rem] bg-slate-200 shadow-2xl shadow-slate-900/25 ring-1 ring-white/60">
                {/* eslint-disable-next-line @next/next/no-img-element -- statický export, velikosti řeší srcSet */}
                <img
                    src="/panely/hala-900.jpg"
                    srcSet="/panely/hala-900.jpg 900w, /panely/hala-1600.jpg 1600w"
                    sizes="(min-width: 1024px) 34vw, 92vw"
                    width={1600}
                    height={1067}
                    alt={alt}
                    fetchPriority="high"
                    className="pv-photo h-full w-full object-cover object-[62%_50%]"
                />
            </div>

            <div className="pv-pop absolute -top-4 right-4 z-20 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-ink shadow-lg shadow-slate-900/15 ring-1 ring-slate-200 sm:-right-5">
                <Check size={14} className="text-film-600" strokeWidth={3} aria-hidden="true" />
                {badge}
            </div>

            <figcaption className="pv-card relative mx-4 -mt-14 rounded-2xl bg-white/95 p-5 shadow-xl shadow-slate-900/15 ring-1 ring-slate-200 backdrop-blur sm:absolute sm:-bottom-8 sm:-left-8 sm:mx-0 sm:mt-0 sm:w-[18rem]">
                <p className="eyebrow mb-3">{stackTitle}</p>
                <ul className="space-y-2.5">
                    {layers.map((layer, index) => (
                        <li key={layer} className="flex items-center gap-3 text-sm font-semibold leading-snug text-ink">
                            <span
                                className={`pv-bar ${bars[index]} h-3 w-10 shrink-0 rounded-sm`}
                                style={{ '--i': index } as CSSProperties}
                                aria-hidden="true"
                            />
                            {layer}
                        </li>
                    ))}
                </ul>
            </figcaption>
        </figure>
    );
}
