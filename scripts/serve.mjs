// Jednoduchý server pro statický web ze složky out/ (pro Render Web Service i lokální náhled).
// Na Render Static Site se nepoužívá – tam stačí nastavit Publish directory `out`.
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';

import handler from 'serve-handler';

const port = Number(process.env.PORT) || Number(process.argv[2]) || 3000;
const publicDir = fileURLToPath(new URL('../out', import.meta.url));

const securityHeaders = [
    { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const config = {
    public: publicDir,
    trailingSlash: true,
    redirects: [{ source: '/', destination: '/cs/', type: 301 }],
    headers: [
        { source: '**', headers: [...securityHeaders, { key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] },
        { source: '_next/static/**', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ],
};

createServer((request, response) => handler(request, response, config)).listen(port, '0.0.0.0', () => {
    console.log(`BADESA web běží na http://localhost:${port}`);
});
