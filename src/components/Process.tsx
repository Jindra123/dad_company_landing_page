"use client";
import React, { useRef } from 'react';

import { motion, useScroll, useInView, Variants } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

interface StepData {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
}

const Process = () => {
    const t = useTranslations('Process');
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start center', 'end center'],
    });

    const steps: StepData[] = [
        {
            title: t('PolymerSelectionTitle'),
            description: t('PolymerSelectionDescription'),
            image: "https://picsum.photos/seed/plastic/128/128",
            imageAlt: t('PolymerSelectionImageAlt'),
        },
        {
            title: t('ExtrusionMeltingTitle'),
            description: t('ExtrusionMeltingDescription'),
            // Seed: 'heat'
            image: "https://picsum.photos/seed/heat/128/128",
            imageAlt: t('ExtrusionMeltingImageAlt'),
        },
        {
            title: t('CalenderingFormingTitle'),
            description: t('CalenderingFormingDescription'),
            image: "https://picsum.photos/seed/rollers/128/128",
            imageAlt: t('CalenderingFormingImageAlt'),
        },
        {
            title: t('UVStabilizationTreatmentTitle'),
            description: t('UVStabilizationTreatmentDescription'),
            // Seed: 'sun' or 'coating'
            image: "https://picsum.photos/seed/coating/128/128",
            imageAlt: t('UVStabilizationTreatmentImageAlt'),
        },
        {
            title: t('PrecisionSlittingTitle'),
            description: t('PrecisionSlittingDescription'),
            // Seed: 'cut'
            image: "https://picsum.photos/seed/cut/128/128",
            imageAlt: t('PrecisionSlittingImageAlt'),
        },
    ];

    return (
        <section id="process" className="bg-slate-950 py-24 md:py-32 text-white overflow-hidden">
            <div className="container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <p className="text-sm tracking-[0.2em] uppercase font-bold text-blue-500 mb-4">
                        {t('ProcessWorkflow')}
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white">
                        {t('MainTitle')}
                    </h2>
                </motion.div>
                <div ref={ref} className="relative mx-auto w-full max-w-5xl">
                    <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-0.5 bg-slate-800 top-0 bottom-0 z-0" />
                    <motion.div
                        className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-0.5 bg-blue-500 top-0 bottom-0 z-0 shadow-[0_0_15px_rgba(59,130,246,0.6)]"
                        style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
                    />

                    {steps.map((step, index) => (
                        <ProcessNode key={index} step={step} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};
const ProcessNode: React.FC<{ step: StepData; index: number }> = ({ step, index }) => {
    const nodeRef = useRef(null);
    const isInView = useInView(nodeRef, { margin: "-20% 0px -20% 0px" });
    const isEven = index % 2 === 0;
    const layoutConfig = {
        container: isEven ? 'md:flex-row-reverse' : 'md:flex-row',
        textPadding: isEven ? 'md:mr-16' : 'md:ml-16',
        imageMargin: isEven ? 'ml-6 md:ml-0 md:mr-16' : 'mr-6 md:mr-0 md:ml-16',
        numberPosition: isEven ? 'md:left-[-50px]' : 'md:right-[-50px]',
        initialX: isEven ? 50 : -50,
    };
    const cardVariants: Variants = {
        hidden: { opacity: 0, x: layoutConfig.initialX },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
    };

    return (
        <div ref={nodeRef} className={`relative flex items-center w-full my-12 md:my-20 ${isEven ? 'justify-start md:justify-end' : 'justify-start'}`}>
            <div className={`absolute top-0 md:top-1/2 md:-translate-y-1/2 text-slate-800 font-bold opacity-30 select-none z-0 
                text-[4rem] left-8 
                md:text-[10rem] md:left-auto ${layoutConfig.numberPosition}`}
            >
                {`0${index + 1}`}
            </div>
            <div className={`flex flex-col md:flex-row w-full items-center justify-between z-10 pl-12 md:pl-0 ${layoutConfig.container}`}>
                <motion.div
                    className={`w-full md:w-5/12 p-6 md:p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl relative backdrop-blur-sm ${layoutConfig.textPadding}`}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={cardVariants}
                >
                    <h3 className="text-xl md:text-2xl font-bold text-blue-400 mb-3 text-left">
                        {step.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed text-sm md:text-base text-left">
                        {step.description}
                    </p>
                </motion.div>
                <motion.div
                    className={`hidden md:block w-32 h-32 flex-shrink-0 rounded-full overflow-hidden border-2 border-slate-700 bg-slate-800 ${layoutConfig.imageMargin}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Image
                        src={step.image}
                        alt={step.imageAlt}
                        width={128}
                        height={128}
                        className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity"
                    />
                </motion.div>
            </div>
            <motion.div
                className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 md:w-6 md:h-6 rounded-full border-4 border-slate-950 z-20"
                animate={{
                    backgroundColor: isInView ? "#3b82f6" : "#1e293b",
                    scale: isInView ? 1.5 : 1,
                    boxShadow: isInView ? "0 0 15px rgba(59, 130, 246, 0.5)" : "none"
                }}
                transition={{ duration: 0.3 }}
            />
        </div>
    );
};

export default Process;