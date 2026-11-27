"use client";

import { useEffect } from 'react';

import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';

interface PeelSheetProps {
    filmLabel: string;
    surfaceLabel: string;
}

const REST = 132;
const HOVER = 196;

/**
 * Kovový plech s ochrannou fólií, která se odlepuje od rohu.
 * Hodnota `peel` je délka odlepeného rohu v pixelech.
 */
export default function PeelSheet({ filmLabel, surfaceLabel }: PeelSheetProps) {
    const reduce = useReducedMotion();
    const peel = useMotionValue(0);
    const clipPath = useMotionTemplate`polygon(0 0, calc(100% - ${peel}px) 0, 100% ${peel}px, 100% 100%, 0 100%)`;

    useEffect(() => {
        if (reduce) {
            peel.set(REST);
            return;
        }
        const controls = animate(peel, REST, { duration: 1.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] });
        return () => controls.stop();
    }, [peel, reduce]);

    const peelTo = (value: number) => {
        if (reduce) return;
        animate(peel, value, { type: 'spring', stiffness: 120, damping: 18 });
    };

    return (
        <motion.div
            className="relative mx-auto aspect-[5/6] w-full max-w-[25rem]"
            initial={reduce ? false : { opacity: 0, y: 40, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            onHoverStart={() => peelTo(HOVER)}
            onHoverEnd={() => peelTo(REST)}
        >
            <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-film-400/25 blur-3xl" aria-hidden="true" />

            {/* Povrch */}
            <div className="surface-metal absolute inset-0 overflow-hidden rounded-[1.75rem] shadow-2xl shadow-slate-900/25 ring-1 ring-white/60">
                <div className="absolute inset-y-0 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/70 to-transparent" />
            </div>

            <motion.div
                className="absolute -right-3 -top-4 z-20 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-ink shadow-lg shadow-slate-900/15 ring-1 ring-slate-200 sm:-right-6"
                initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.7, duration: 0.4 }}
            >
                <Check size={14} className="text-film-600" strokeWidth={3} />
                {surfaceLabel}
            </motion.div>

            {/* Fólie */}
            <motion.div className="film absolute inset-0 rounded-[1.75rem]" style={{ clipPath }}>
                <span className="absolute bottom-5 left-5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                    {filmLabel}
                </span>
            </motion.div>

            {/* Odlepený roh */}
            <motion.div
                className="absolute right-0 top-0 drop-shadow-[-10px_12px_14px_rgba(10,18,34,0.35)]"
                style={{ width: peel, height: peel }}
                aria-hidden="true"
            >
                <div
                    className="film-back h-full w-full rounded-bl-2xl"
                    style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
                />
            </motion.div>
        </motion.div>
    );
}
