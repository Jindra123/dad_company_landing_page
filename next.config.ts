import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

/**
 * Web se generuje jako statické HTML do složky `out/`.
 * Lze ho hostovat jako Render Static Site (neusíná) nebo přes `pnpm start`.
 */
const nextConfig: NextConfig = {
    output: 'export',
    trailingSlash: true,
    reactCompiler: true,
    poweredByHeader: false,
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
export default withNextIntl(nextConfig);
