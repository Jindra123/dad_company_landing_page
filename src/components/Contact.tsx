"use client";

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function Contact() {
    const t = useTranslations('Contact');

    const contactMethods = [
        {
            icon: <Mail size={24} />,
            title: t('EmailUs'),
            value: "info@badesa.com", // Replace with real email
            link: "mailto:info@badesa.com",
            action: t('EmailAction') || "Send an email"
        },
        {
            icon: <Phone size={24} />,
            title: t('CallUs'),
            value: "+420 123 456 789", // Replace with real phone
            link: "tel:+420123456789",
            action: t('CallAction') || "Call now"
        },
        {
            icon: <MapPin size={24} />,
            title: t('VisitUs'),
            value: "Zlín, Czechia", // Replace with real address
            link: "https://maps.google.com/?q=Zlin,Czechia",
            action: t('MapAction') || "Get directions"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <section id="contact" className="bg-slate-50 py-24 md:py-32 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm tracking-[0.2em] uppercase font-bold text-blue-600 mb-4"
                    >
                        {t('Eyebrow') || "Get in Touch"}
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
                    >
                        {t('Title')}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 font-light leading-relaxed"
                    >
                        {t('Description')}
                    </motion.p>
                </div>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
                >
                    {contactMethods.map((method, i) => (
                        <Link
                            key={i}
                            href={method.link}
                            target={i === 2 ? "_blank" : undefined} // Open maps in new tab
                            className="group"
                        >
                            <motion.div
                                variants={itemVariants}
                                className="bg-white h-full p-8 md:p-10 rounded-[2rem] border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col items-start"
                            >
                                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                                    {method.icon}
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 mb-2">
                                    {method.title}
                                </h3>
                                <p className="text-slate-500 font-medium text-lg mb-8 flex-grow">
                                    {method.value}
                                </p>

                                <div className="flex items-center gap-2 text-blue-700 font-bold group-hover:gap-3 transition-all duration-300">
                                    <span className="text-sm uppercase tracking-wide">{method.action}</span>
                                    <ArrowUpRight size={18} />
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}