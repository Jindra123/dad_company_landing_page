import { setRequestLocale } from 'next-intl/server';

import About from '@/components/About';
import Contact from '@/components/Contact';
import Films from '@/components/Films';
import Hero from '@/components/Hero';
import How from '@/components/How';
import Surfaces from '@/components/Surfaces';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <>
            <Hero />
            <Surfaces />
            <Films />
            <How />
            <About />
            <Contact />
        </>
    );
}
