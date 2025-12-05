"use client"; // Needed for state
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Industries', href: '#industries' },
        { name: 'Products', href: '#products' },
        { name: 'Process', href: '#process' },
    ];

    return (
        <>
            {/* 1. FLOATING WRAPPER */}
            <div className="fixed top-6 left-0 right-0 z-[100] flex justify-center px-4 md:px-8">

                <header className="relative w-full max-w-7xl">

                    {/* 2. THE MAIN BAR */}
                    <div className="bg-white/90 backdrop-blur-md rounded-full shadow-lg border border-white/50 px-5 py-3 flex items-center justify-between transition-all duration-300 relative z-20">

                        {/* === LEFT: BRANDING === */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-9 h-9 bg-blue-900 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm group-hover:bg-blue-800 transition-colors">
                                F
                            </div>
                            <div className="flex flex-col">
                  <span className="text-xl font-extrabold text-slate-900 tracking-tight leading-none group-hover:text-blue-900 transition-colors">
                    FoilCo.
                  </span>
                            </div>
                        </Link>

                        {/* === CENTER: DESKTOP NAVIGATION === */}
                        <nav className="hidden md:flex items-center gap-8">
                            {navLinks.map((link, index) => (
                                <div key={link.name} className="flex items-center gap-8">
                                    <Link
                                        href={link.href}
                                        className="text-sm font-semibold text-slate-600 hover:text-blue-900 transition-colors tracking-wide"
                                    >
                                        {link.name}
                                    </Link>
                                    {index !== navLinks.length - 1 && (
                                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* === RIGHT: ACTIONS === */}
                        <div className="flex items-center gap-2">
                            <Link
                                href="#contact"
                                className="group flex items-center gap-3 bg-blue-900 text-white pl-5 pr-1.5 py-1.5 rounded-full hover:bg-blue-800 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ease-out"
                            >
                                <span className="text-sm font-bold tracking-wide pl-2 hidden sm:inline">Get a Quote</span>
                                <span className="text-sm font-bold tracking-wide pl-2 sm:hidden">Quote</span>

                                <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-blue-900 group-hover:rotate-45 transition-transform duration-300 shadow-sm">
                                    <ArrowUpRight size={18} strokeWidth={2.5} />
                                </div>
                            </Link>

                            {/* MOBILE MENU TOGGLE
                            <button
                                className="md:hidden w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-sm border border-slate-100 hover:bg-slate-50 transition-colors"
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            >
                                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>*/}
                        </div>
                    </div>

                    {/* 3. MOBILE MENU DROPDOWN */}
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                className="absolute top-full left-0 right-0 mt-2 z-10"
                            >
                                <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 p-4 flex flex-col gap-2 overflow-hidden">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
                                        >
                      <span className="text-lg font-bold text-slate-700 group-hover:text-blue-900">
                        {link.name}
                      </span>
                                            <ArrowUpRight className="text-slate-300 group-hover:text-blue-900 transition-colors" size={20} />
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </header>
            </div>
        </>
    );
}