import type {Metadata} from "next";
import {Manrope} from "next/font/google";

import "../globals.css";
import {NextIntlClientProvider} from 'next-intl';

import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Preloader from "../../components/Preloader";

const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
});

export const metadata: Metadata = {
    title: "Badesa Precision Manufacturing | Foils",
    description: "High-Quality Foils",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html className="scroll-smooth">
            <body
                className={`${manrope.variable} font-sans antialiased flex flex-col min-h-screen text-slate-600 overflow-x-hidden`}
            >
            <NextIntlClientProvider>
                <Preloader/>
                <Header/>
                <main className="flex-grow">
                    {children}
                </main>
                <Footer/>
            </NextIntlClientProvider>
            </body>
        </html>
    );
}