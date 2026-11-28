import { setRequestLocale } from 'next-intl/server';

import About from '@/components/About';
import Choice from '@/components/Choice';
import Contact from '@/components/Contact';
import Faq from '@/components/Faq';
import Films from '@/components/Films';
import Hero from '@/components/Hero';
import Lifecycle from '@/components/Lifecycle';
import { variant } from '@/config/site';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

    if (variant === 'panels') {
        return (
            <>
                <Hero />
                <Films />
                <Choice />
                <Lifecycle />
                <About />
                <Faq />
                <Contact />
            </>
        );
    }

    return (
        <>
            <Hero />
            <Films />
            <Lifecycle />
            <About />
            <Contact />
        </>
    );
}
