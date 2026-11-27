import { setRequestLocale } from 'next-intl/server';

import About from '@/components/About';
import Contact from '@/components/Contact';
import Films from '@/components/Films';
import Hero from '@/components/Hero';
import Lifecycle from '@/components/Lifecycle';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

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
