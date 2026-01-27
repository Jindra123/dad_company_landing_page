"use client";
import { useEffect, useState } from "react";

import { motion, AnimatePresence, Variants } from "framer-motion";

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Lock scroll while loading
        if (typeof window !== "undefined") {
            document.body.style.overflow = "hidden";
            window.scrollTo(0, 0);
        }

        const timer = setTimeout(() => {
            setIsLoading(false);
            document.body.style.overflow = "auto";
        }, 2200);

        return () => {
            clearTimeout(timer);
            if (typeof window !== "undefined") document.body.style.overflow = "auto";
        };
    }, []);

    // Text variants for the staggered letter effect
    const sentence = "BADESA";

    // ✅ TYPE CORRECTION: Added 'Variants' type and 'as const' to the ease array
    const letterAnim: Variants = {
        hidden: { y: 100, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                // 👇 'as const' fixes the "Type number[] is not assignable" error
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <>
                    {/* === SLIDE OUT CURTAIN === */}
                    <motion.div
                        key="preloader"
                        initial={{ y: 0 }}
                        exit={{
                            y: "-100%",
                            transition: {
                                duration: 0.8,
                                ease: [0.76, 0, 0.24, 1] as const, // Added 'as const' here too for safety
                                delay: 0.2
                            }
                        }}
                        className="fixed inset-0 z-[99999] bg-slate-950 flex items-center justify-center"
                    >
                        {/* === CONTENT CONTAINER === */}
                        <div className="relative overflow-hidden">

                            {/* Staggered Text Animation */}
                            <motion.h1
                                className="text-6xl md:text-9xl font-bold tracking-tighter text-white flex overflow-hidden"
                                initial="hidden"
                                animate="visible"
                                exit={{
                                    opacity: 0,
                                    y: -100,
                                    transition: { duration: 0.5, ease: "easeInOut" }
                                }}
                                variants={{
                                    visible: { transition: { staggerChildren: 0.1 } },
                                }}
                            >
                                {sentence.split("").map((char, index) => (
                                    <motion.span key={index} variants={letterAnim} className="inline-block">
                                        {char}
                                    </motion.span>
                                ))}
                            </motion.h1>

                            {/* The "Precision Line" */}
                            <motion.div
                                className="h-[2px] bg-blue-500 mt-4"
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                exit={{ width: 0, opacity: 0 }}
                                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                            />

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ delay: 1, duration: 0.5 }}
                                className="text-right text-xs md:text-sm text-slate-400 mt-2 tracking-[0.3em] uppercase"
                            >
                                Manufacturing Excellence
                            </motion.p>
                        </div>
                    </motion.div>

                    {/* === SECONDARY LAYER === */}
                    <motion.div
                        initial={{ y: 0 }}
                        exit={{
                            y: "-100%",
                            transition: {
                                duration: 0.8,
                                ease: [0.76, 0, 0.24, 1] as const, // Added 'as const' here too
                                delay: 0.3
                            }
                        }}
                        className="fixed inset-0 z-[99998] bg-blue-900"
                    />
                </>
            )}
        </AnimatePresence>
    );
}