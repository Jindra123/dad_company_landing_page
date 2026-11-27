import { Manrope } from 'next/font/google';
import Link from 'next/link';

import './globals.css';
import { routing } from '@/i18n/routing';

const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope', display: 'swap' });

export default function NotFound() {
    return (
        <html lang={routing.defaultLocale}>
            <body className={`${manrope.variable} font-sans`}>
                <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
                    <p className="eyebrow">404</p>
                    <h1 className="mt-4 text-4xl">Stránka nenalezena</h1>
                    <p className="mt-3 text-slate-600">Tahle stránka neexistuje. · This page does not exist.</p>
                    <div className="mt-8 flex gap-3">
                        <Link href="/cs/" className="btn-primary">
                            Na hlavní stránku
                        </Link>
                        <Link href="/en/" className="btn-ghost" lang="en">
                            English
                        </Link>
                    </div>
                </main>
            </body>
        </html>
    );
}
