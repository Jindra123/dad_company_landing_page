"use client";
import React, { useRef } from 'react';
// 1. Add 'Variants' to the import
import { motion, useInView, Variants } from 'framer-motion';
import { Leaf, Award, TrendingUp } from 'lucide-react';

const useCountUp = (end: number, duration = 2000) => {
    const [count, setCount] = React.useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    React.useEffect(() => {
        if (!isInView) return;
        let start: number | null = null;
        const animate = (currentTime: number) => {
            if (!start) start = currentTime;
            const progress = Math.min((currentTime - start) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        requestAnimationFrame(animate);
    }, [end, duration, isInView]);

    return { count, ref };
};

const Sustainability = () => {
    const percentage = 98;
    const { count: animatedPercentage, ref: countUpRef } = useCountUp(percentage, 1500);

    // 2. Explicitly type as 'Variants'
    const containerVariants: Variants = {
        hidden: {},
        visible: {
            transition: { staggerChildren: 0.2 }
        },
    };

    // 2. Explicitly type as 'Variants'
    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        },
    };

    return (
        <section id="sustainability" className="bg-white py-32">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-16">
                    Sustainability by the Numbers
                </h2>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 max-w-6xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {/* Card 1: The Big Stat (Deep Blue) */}
                    <motion.div
                        className="md:col-span-2 md:row-span-2 bg-blue-900 text-white rounded-[2.5rem] p-10 flex flex-col items-center justify-center relative overflow-hidden"
                        variants={itemVariants}
                    >
                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <Leaf size={300} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20 rotate-12" />
                        </div>
                        <div className="relative z-10" ref={countUpRef}>
                            <p className="text-[8rem] md:text-[10rem] font-bold leading-none tracking-tighter">{animatedPercentage}%</p>
                            <p className="text-2xl text-blue-200 mt-4 font-medium">Recyclable Materials Used.</p>
                        </div>
                    </motion.div>

                    {/* Card 2: The Graph (Ice Blue) */}
                    <motion.div
                        className="bg-blue-50 rounded-[2.5rem] p-8 flex flex-col items-center justify-center relative overflow-hidden"
                        variants={itemVariants}
                    >
                        <div className="absolute inset-0 opacity-5">
                            <TrendingUp size={120} className="text-blue-900 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                        <div className="relative z-10 w-full">
                            <p className="text-xl font-bold text-slate-900 mb-6">Efficiency Increase YoY</p>
                            <svg width="100%" height="80" viewBox="0 0 200 80" className="overflow-visible">
                                <path d="M0,70 Q50,60 100,40 T200,10" fill="none" stroke="#1e3a8a" strokeWidth="4" strokeLinecap="round" />
                                <circle cx="200" cy="10" r="6" fill="#1e3a8a" />
                            </svg>
                        </div>
                    </motion.div>

                    {/* Card 3: The Badge (White/Gray) */}
                    <motion.div
                        className="bg-slate-100 rounded-[2.5rem] p-8 flex flex-col items-center justify-center transition-transform duration-300 ease-in-out border border-slate-200"
                        variants={itemVariants}
                        whileHover={{ rotate: 5, scale: 1.02 }}
                    >
                        <div className="w-24 h-24 bg-blue-900 rounded-full flex items-center justify-center mb-6 shadow-xl">
                            <Award size={48} className="text-white" strokeWidth={2} />
                        </div>
                        <p className="text-xl font-bold text-slate-900">ISO 9001 Certified</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Sustainability;