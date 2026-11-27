import type { ReactNode } from 'react';

import type { Metadata } from 'next';

import { siteUrl } from '@/config/company';

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
};

/**
 * Kořenový layout jen předává obsah dál. Značky <html> a <body>
 * vykresluje layout jazykové verze v [locale]/layout.tsx.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
    return children;
}
