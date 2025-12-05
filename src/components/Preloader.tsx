"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (typeof window !== "undefined") window.scrollTo(0, 0);

        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    key="preloader"
                    // === THE PHYSICAL ROLL-UP ===
                    // We move the entire blue layer to the left.
                    // Because the Cylinder is anchored to the RIGHT edge of this layer,
                    // it looks like the Cylinder is rolling across the screen, eating the blue.
                    exit={{ x: "-100%" }}
                    transition={{
                        duration: 1.5,
                        ease: [0.45, 0, 0.55, 1] // "Quad" easing for natural rolling momentum
                    }}
                    className="fixed inset-0 z-[99999] bg-blue-900 text-white flex items-center justify-center overflow-visible"
                >

                    {/* =========================================================
              THE 3D CARDBOARD MASTER ROLL
              Anchored to the RIGHT edge. It moves WITH the background.
             ========================================================= */}
                    <div className="absolute top-[-5vh] right-0 h-[110vh] w-[140px] md:w-[200px] translate-x-1/2 z-50 pointer-events-none">

                        {/* 1. SHADOW (The drop shadow on the website beneath) */}
                        <div className="absolute left-[-20px] top-0 h-full w-[60px] bg-black/50 blur-xl z-0" />

                        {/* 2. THE CARDBOARD CORE (Top) */}
                        {/* This sticks out slightly above the plastic */}
                        <div className="absolute top-0 left-[10%] w-[80%] h-[30px] z-10">
                            {/* The cardboard texture (Spiral wound paper) */}
                            <div className="absolute inset-0 bg-[#d4a373] rounded-[50%] border border-[#a87b51]"
                                 style={{
                                     background: "repeating-linear-gradient(45deg, #d4a373, #d4a373 5px, #cca074 5px, #cca074 10px)"
                                 }}
                            >
                                {/* The Hollow Inner Tube */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#1a1a1a] rounded-[50%] shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)]" />
                            </div>
                        </div>

                        {/* 3. THE ROLLED PLASTIC (The Body) */}
                        {/* This sits slightly below the top cardboard cap and above the bottom one */}
                        <div className="absolute top-[15px] bottom-[15px] left-0 w-full bg-blue-900 z-20 border-l border-white/10 overflow-hidden">

                            {/* A. THE WRAPPING ANIMATION */}
                            {/* This texture matches the background blue but has "layer lines" */}
                            <motion.div
                                className="absolute inset-0"
                                style={{
                                    // Gradient creates the "layers" of blue foil wound up
                                    backgroundImage: `repeating-linear-gradient(
                    90deg,
                    #1e3a8a 0px,    /* Blue 900 */
                    #172554 4px,    /* Darker Blue */
                    #1e3a8a 8px
                  )`
                                }}
                                // SPINNING EFFECT:
                                // As the roll moves left, this texture moves LEFT rapidly.
                                // This makes it look like the roll is rotating counter-clockwise,
                                // winding the background onto itself.
                                exit={{ x: -800 }}
                                transition={{ duration: 1.5, ease: [0.45, 0, 0.55, 1] }}
                            />

                            {/* B. GLOSS OVERLAY (Makes it look like Plastic, not paper) */}
                            <div className="absolute top-0 left-[20%] h-full w-[15%] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-sm" />
                            <div className="absolute top-0 left-[25%] h-full w-[2px] bg-white/50" />

                            {/* C. 3D SHADING (Roundness) */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
                        </div>

                        {/* 4. THE CARDBOARD CORE (Bottom) */}
                        <div className="absolute bottom-0 left-[10%] w-[80%] h-[30px] z-10">
                            <div className="absolute inset-0 bg-[#cca074] rounded-[50%] border-b-4 border-[#8c6b4a]" />
                        </div>

                    </div>

                    {/* =========================================================
              TEXT CONTENT
             ========================================================= */}
                    <div className="relative z-40 text-center pr-[100px]">
                        <div className="overflow-hidden mb-4">
                            <motion.h1
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                // Text fades out slightly before the roll hits it
                                exit={{ x: -200, opacity: 0, transition: { duration: 0.5 } }}
                                transition={{ duration: 0.8 }}
                                className="text-6xl md:text-9xl font-bold tracking-tighter text-white"
                            >
                                FoilCo.
                            </motion.h1>
                        </div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ x: -200, opacity: 0, transition: { duration: 0.5 } }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-sm md:text-base uppercase tracking-[0.3em] text-blue-200 font-medium"
                        >
                            Manufacturing Excellence
                        </motion.p>
                    </div>

                </motion.div>
            )}
        </AnimatePresence>
    );
}