import { Check } from 'lucide-react';

interface PeelSheetProps {
    label: string;
    filmLabel: string;
    surfaceLabel: string;
}

/** Lakovaný panel s ochrannou fólií, která se odlepuje od rohu (čisté CSS). */
export default function PeelSheet({ label, filmLabel, surfaceLabel }: PeelSheetProps) {
    return (
        <div
            role="img"
            aria-label={label}
            className="peel peel-sheet peel-trigger anim-rise relative mx-auto aspect-[5/6] w-full max-w-[25rem] -rotate-3"
            style={{ '--d': '0.2s' } as React.CSSProperties}
        >
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-film-400/25 blur-3xl" />

            <div className="surface-panel absolute inset-0 overflow-hidden rounded-[1.75rem] shadow-2xl shadow-slate-900/25 ring-1 ring-white/60">
                <div className="anim-sheen absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>

            <div className="peel-film film absolute inset-0 rounded-[1.75rem]">
                <span className="absolute bottom-5 left-5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-bold text-white">
                    {filmLabel}
                </span>
            </div>

            <div className="peel-corner absolute right-0 top-0 drop-shadow-[-10px_12px_14px_rgba(10,18,34,0.35)]">
                <div className="film-back h-full w-full rounded-bl-2xl [clip-path:polygon(0_0,100%_100%,0_100%)]" />
            </div>

            <div className="absolute -right-3 -top-4 z-20 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-ink shadow-lg shadow-slate-900/15 ring-1 ring-slate-200 sm:-right-6">
                <Check size={14} className="text-film-600" strokeWidth={3} />
                {surfaceLabel}
            </div>
        </div>
    );
}
