import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader";

const manrope = Manrope({
    subsets: ["latin"],
    variable: "--font-manrope",
});

export const metadata: Metadata = {
    title: "FoilCo",
    description: "High-Quality Foils",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
        {/* ADDED: overflow-x-hidden to body */}
        <body
            className={`${manrope.variable} font-sans antialiased flex flex-col min-h-screen text-slate-600 overflow-x-hidden`}
        >
        <Preloader />
        <Header />
        <main className="flex-grow">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    );
}