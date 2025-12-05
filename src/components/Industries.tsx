"use client";
import React, { useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ArrowLeft, ArrowRight, Cpu, Zap, Factory, Package, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Industries = () => {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [Autoplay({ delay: 3500, stopOnInteraction: false })]);

    useEffect(() => {
        if (!emblaApi) return;
    }, [emblaApi]);

    const slides = [
        {
            id: 1,
            title: "Electronics",
            description: "Precision foils for PCBs and conductive applications.",
            image: "https://via.placeholder.com/400x533/1e3a8a/e0f2fe?text=Electronics", // Blue-900 / Blue-50
            icon: <Cpu size={48} strokeWidth={1.5} />,
        },
        {
            id: 2,
            title: "Automotive",
            description: "Lightweight and durable foils for vehicle components.",
            image: "https://via.placeholder.com/400x533/1e40af/eff6ff?text=Automotive", // Blue-800
            icon: <Zap size={48} strokeWidth={1.5} />,
        },
        {
            id: 3,
            title: "Construction",
            description: "Protective and insulating foils for modern architecture.",
            image: "https://via.placeholder.com/400x533/1d4ed8/f0f9ff?text=Construction", // Blue-700
            icon: <Factory size={48} strokeWidth={1.5} />,
        },
        {
            id: 4,
            title: "Packaging",
            description: "Food-safe and high-barrier foils for consumer goods.",
            image: "https://via.placeholder.com/400x533/2563eb/eff6ff?text=Packaging", // Blue-600
            icon: <Package size={48} strokeWidth={1.5} />,
        },
        {
            id: 5,
            title: "Aerospace",
            description: "Advanced foils for high-performance aerospace applications.",
            image: "https://via.placeholder.com/400x533/3b82f6/eff6ff?text=Aerospace", // Blue-500
            icon: <Globe size={48} strokeWidth={1.5} />,
        },
    ];

    return (
        <section id="industries" className="bg-white py-32 overflow-hidden">
            <div className="container mx-auto px-4">
                {/* Typography */}
                <div className="text-center mb-16">
                    <p className="text-sm tracking-[0.2em] uppercase font-bold text-blue-700 mb-4">
                        VERSATILITY
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight max-w-3xl mx-auto mb-6">
                        Powering Innovation Across Sectors.
                    </h2>
                    <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                        Our advanced foil solutions are engineered to meet the demanding requirements of diverse industries.
                    </p>
                </div>

                {/* Embla Carousel */}
                <div className="relative max-w-[1400px] mx-auto">
                    <div className="embla overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                        <div className="embla__container flex">
                            {slides.map((slide) => (
                                <div key={slide.id} className="embla__slide flex-none w-[320px] md:w-[400px] pl-6">
                                    <motion.div
                                        className="group bg-slate-50 rounded-2xl overflow-hidden shadow-sm h-[500px] relative border border-slate-100"
                                        whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                                        transition={{ duration: 0.3, ease: "easeOut" }}
                                    >
                                        {/* Image Section */}
                                        <div className="h-[60%] overflow-hidden">
                                            <motion.img
                                                src={slide.image}
                                                alt={slide.title}
                                                className="w-full h-full object-cover object-center"
                                                whileHover={{ scale: 1.1 }}
                                                transition={{ duration: 0.5, ease: "easeOut" }}
                                            />
                                        </div>

                                        {/* Content Section */}
                                        <div className="p-8 h-[40%] flex flex-col justify-between bg-white relative z-10">
                                            <div>
                                                <h3 className="text-2xl font-bold text-slate-900 mb-2">{slide.title}</h3>
                                                <p className="text-slate-500 text-sm leading-relaxed">{slide.description}</p>
                                            </div>
                                            <motion.div
                                                className="absolute bottom-6 right-6 text-blue-200"
                                                whileHover={{ color: "#1e3a8a", scale: 1.1 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                {slide.icon}
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Carousel Navigation - FIXED CLASSNAME FORMATTING */}
                    <div className="flex justify-center gap-4 mt-12">
                        <button
                            className="w-14 h-14 rounded-full border border-slate-200 bg-white flex items-center justify-center transition-all duration-300 hover:bg-slate-900 hover:border-slate-900 group"
                            onClick={() => emblaApi?.scrollPrev()}
                        >
                            <ArrowLeft className="text-slate-900 group-hover:text-white" size={20} />
                        </button>
                        <button
                            className="w-14 h-14 rounded-full border border-slate-200 bg-white flex items-center justify-center transition-all duration-300 hover:bg-slate-900 hover:border-slate-900 group"
                            onClick={() => emblaApi?.scrollNext()}
                        >
                            <ArrowRight className="text-slate-900 group-hover:text-white" size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Industries;