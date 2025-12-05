"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useInView } from 'framer-motion';
import Image from 'next/image';

const Process = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start center', 'end center'],
    });

    // Updated steps for PLASTIC MANUFACTURING
    const steps = [
        {
            title: "Polymer Selection",
            description: "We source high-grade PVC, PE, and UV-stabilized granules to ensure durability against harsh weather.",
            image: "https://via.placeholder.com/128x128/334155/FFFFFF?text=Granules",
            imageAlt: "Plastic granules",
        },
        {
            title: "Extrusion & Melting",
            description: "Granules are melted and homogenized at precise temperatures before being pushed through a specialized die.",
            image: "https://via.placeholder.com/128x128/334155/FFFFFF?text=Extrusion",
            imageAlt: "Extrusion process",
        },
        {
            title: "Calendering & Forming",
            description: "The molten plastic is passed through rollers to achieve the exact thickness and flexibility required for gutters.",
            image: "https://via.placeholder.com/128x128/334155/FFFFFF?text=Rollers",
            imageAlt: "Calendering rollers",
        },
        {
            title: "UV Stabilization & Treatment",
            description: "Protective coatings are applied to prevent brittleness and ensuring 20+ years of outdoor performance.",
            image: "https://via.placeholder.com/128x128/334155/FFFFFF?text=Coating",
            imageAlt: "UV protection",
        },
        {
            title: "Precision Slitting",
            description: "Master rolls are slit into specific widths (e.g., 330mm for gutters) and packaged for installation.",
            image: "https://via.placeholder.com/128x128/334155/FFFFFF?text=Slitting",
            imageAlt: "Slitting machine",
        },
    ];

    return (
        <section id="process" className="bg-slate-950 py-32 text-white overflow-hidden">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-20">
                    The Manufacturing Process
                </h2>

                <div ref={ref} className="relative mx-auto w-full max-w-5xl">
                    {/* Central Line */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-slate-800 top-0 bottom-0 z-0" />
                    <motion.div
                        className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-blue-500 top-0 bottom-0 z-0 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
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

interface ProcessNodeProps {
    step: { title: string; description: string; image: string; imageAlt: string; };
    index: number;
}

const ProcessNode: React.FC<ProcessNodeProps> = ({ step, index }) => {
    const nodeRef = useRef(null);
    const isInView = useInView(nodeRef, { margin: "-20% 0px -20% 0px" });

    const isEven = index % 2 === 0;

    return (
        <motion.div
            ref={nodeRef}
            className={`flex items-center w-full my-20 relative ${isEven ? 'justify-start md:justify-end' : 'justify-start'}`}
        >
            <div className={`absolute top-1/2 -translate-y-1/2 text-slate-800 text-[10rem] font-bold opacity-20 select-none z-0 ${isEven ? 'left-[-50px]' : 'right-[-50px]'}`}>
                {`0${index + 1}`}
            </div>

            <div className={`flex w-full items-center ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} justify-between z-10`}>
                <motion.div
                    className={`w-full md:w-5/12 p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl ${isEven ? 'md:mr-16' : 'md:ml-16'}`}
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }}
                    transition={{ duration: 0.5 }}
                >
                    <h3 className="text-2xl font-bold text-blue-400 mb-3">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{step.description}</p>
                </motion.div>

                <motion.div
                    className={`hidden md:block w-32 h-32 flex-shrink-0 rounded-full overflow-hidden border-2 border-slate-700 bg-slate-800 ${isEven ? 'ml-6 md:ml-0 md:mr-16' : 'mr-6 md:mr-0 md:ml-16'}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Image src={step.image} alt={step.imageAlt} width={128} height={128} className="object-cover w-full h-full opacity-80" />
                </motion.div>
            </div>

            <motion.div
                className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-4 border-slate-950 z-20"
                animate={{
                    backgroundColor: isInView ? "#3b82f6" : "#1e293b",
                    scale: isInView ? 1.5 : 1
                }}
                transition={{ duration: 0.3 }}
            />
        </motion.div>
    );
};

export default Process;