"use client";
import React, { useRef } from 'react';

import { motion, useInView, Variants } from 'framer-motion';
import { Leaf, Award, TrendingUp, Recycle, Droplets } from 'lucide-react';
import { useTranslations } from 'next-intl';

const useCountUp = (end: number, duration = 2000) => {
    const [count, setCount] = React.useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    React.useEffect(() => {
        if (!isInView) return;
        let start: number | null = null;
        const animate = (currentTime: number) => {
            if (!start) start = currentTime;
            const progress = Math.min((currentTime - start) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(easeProgress * end));
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [end, duration, isInView]);

    return { count, ref };
};

const Sustainability = () => {
    const t = useTranslations('Sustainability');
    const percentage = 98;
    const { count: animatedPercentage, ref: countUpRef } = useCountUp(percentage, 2000);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        },
    };

    return (
        <section id="sustainability" className="bg-white py-24 md:py-32 overflow-hidden">
            <div className="container mx-auto px-4">

                {/* === HEADER === */}
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        // BRAND COLOR: Blue-600 instead of Green
                        className="text-sm tracking-[0.2em] uppercase font-bold text-blue-600 mb-4"
                    >
                        {t('Eyebrow') || "Eco-Conscious Manufacturing"}
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        {t('MainTitle')}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-lg text-slate-600 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        {t('Description') || "We are committed to reducing our carbon footprint through innovation and rigorous recycling standards."}
                    </motion.p>
                </div>

                {/* === BENTO GRID === */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 max-w-6xl mx-auto h-auto md:h-[600px]"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.div
                        className="md:col-span-2 md:row-span-2 bg-slate-900 text-white rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden group shadow-2xl"
                        variants={itemVariants}
                    >
                        <div className="absolute top-[-20%] right-[-20%] w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[80px] pointer-events-none group-hover:bg-blue-600/30 transition-colors duration-500" />

                        <div className="relative z-10 flex items-start justify-between">
                            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                                <Leaf className="text-blue-200" size={32} />
                            </div>
                            <span className="text-slate-400 font-medium tracking-wide text-sm uppercase">{t('RecyclingRate') || "Recycling Rate"}</span>
                        </div>

                        <div className="relative z-10" ref={countUpRef}>
                            <div className="flex items-baseline">
                                <span className="text-[6rem] md:text-[8rem] font-bold leading-none tracking-tighter text-white">
                                    {animatedPercentage}
                                </span>
                                <span className="text-4xl md:text-6xl font-bold text-blue-500 mb-4 md:mb-8">%</span>
                            </div>
                            <p className="text-xl md:text-2xl text-slate-300 font-light mt-2 max-w-sm">
                                {t('RecyclableMaterials')}
                            </p>
                        </div>
                        <div className="absolute bottom-0 right-0 p-10 opacity-5 text-slate-100">
                            <Recycle size={200} />
                        </div>
                    </motion.div>
                    <motion.div
                        className="md:col-span-2 bg-blue-50/50 rounded-[2.5rem] p-8 relative overflow-hidden shadow-sm border border-blue-100 flex flex-col justify-between"
                        variants={itemVariants}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">{t('EfficiencyIncrease')}</h3>
                                <p className="text-sm text-slate-500 mt-1">+24% vs last year</p>
                            </div>
                            <div className="bg-white p-3 rounded-2xl shadow-sm">
                                <TrendingUp className="text-blue-700" size={24} />
                            </div>
                        </div>
                        <div className="relative h-32 w-full mt-4">
                            <svg width="100%" height="100%" viewBox="0 0 400 120" preserveAspectRatio="none" className="overflow-visible">
                                <defs>
                                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#1e40af" stopOpacity="0.1" /> {/* Blue-800 low opacity */}
                                        <stop offset="100%" stopColor="#1e40af" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <motion.path
                                    d="M0,100 C50,90 100,80 150,60 C200,40 250,50 300,30 C350,10 380,5 400,0"
                                    fill="none"
                                    stroke="#1e40af" // Blue-800
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0 }}
                                    whileInView={{ pathLength: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                />
                                <motion.path
                                    d="M0,100 C50,90 100,80 150,60 C200,40 250,50 300,30 C350,10 380,5 400,0 L400,120 L0,120 Z"
                                    fill="url(#chartGradient)"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                            </svg>
                        </div>
                    </motion.div>
                    <motion.div
                        className="bg-blue-900 text-white rounded-[2.5rem] p-8 flex flex-col justify-center items-center text-center shadow-xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
                        variants={itemVariants}
                    >
                        <div className="absolute inset-0 bg-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        <div className="relative z-10">
                            <Droplets className="w-10 h-10 mb-4 mx-auto text-blue-200" strokeWidth={1.5} />
                            <h4 className="text-3xl text-white font-bold mb-1">-40%</h4>
                            <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">{t('WaterUsage') || "Water Usage"}</p>
                        </div>
                    </motion.div>
                    <motion.div
                        className="bg-white rounded-[2.5rem] p-8 flex flex-col justify-center items-center text-center shadow-lg border border-slate-100 relative group hover:border-blue-200 transition-colors"
                        variants={itemVariants}
                    >
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-50 transition-colors duration-300">
                            <Award className="text-slate-900 group-hover:text-blue-700 transition-colors" size={32} strokeWidth={1.5} />
                        </div>
                        <p className="font-bold text-slate-900 text-lg">{t('ISOCertified')}</p>
                        <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">ISO 14001:2015</p>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
};

export default Sustainability;