"use client";

import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

export default function Hero() {
    const t = useTranslations('Hero');

    return (
        <section
            id="hero"
            className="relative bg-white min-h-screen flex items-center justify-center text-center pt-32 pb-20 overflow-hidden"
        >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, 20, 0],
                        y: [0, 15, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400 rounded-full mix-blend-multiply filter blur-[96px] opacity-20 md:opacity-30"
                />

                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, -30, 0],
                        y: [0, -20, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                    }}
                    className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-900 rounded-full mix-blend-multiply filter blur-[112px] opacity-10 md:opacity-20"
                />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-xs font-bold tracking-widest uppercase mb-8">
                        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                        {t('Since') || "Est. 1995"}
                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-8xl font-bold leading-[1.1] text-slate-900 max-w-5xl mx-auto tracking-tight mb-8">
                        {t('TitlePart1')} <span className="text-blue-700">{t('TitlePart2')}</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed mb-10">
                        {t('Description')}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            href="#products"
                            className="group flex items-center justify-center gap-2 bg-blue-900 text-white hover:bg-slate-900 font-semibold py-4 px-8 rounded-full transition-all duration-300 ease-in-out shadow-lg hover:shadow-blue-900/20 hover:-translate-y-1 min-w-[180px]"
                        >
                            {t('ExploreProducts')}
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                            href="#contact"
                            className="group flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:text-blue-900 font-semibold py-4 px-8 rounded-full transition-all duration-300 ease-in-out min-w-[180px]"
                        >
                            {t('GetAQuote')}
                            <ChevronRight size={18} className="text-slate-400 group-hover:text-blue-600" />
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-[-12vh] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">Scroll</span>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-slate-300 to-transparent" />
                </motion.div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none" />
        </section>
    );
}