import type { NextConfig } from 'next';

const dev = process.env.NODE_ENV === 'development';
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://d-collect.jennifersoft.com${dev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' blob: data: https://d-collector.jennifersoft.com https://www.googletagmanager.com https://*.google-analytics.com",
  "connect-src 'self' https://d-collector.jennifersoft.com https://d-api.jennifersoft.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "worker-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');

const config: NextConfig = {
  // The browser tests keep their own build (playwright.config.ts)
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  // Names this build for the service worker (public/sw.js)
  env: { NEXT_PUBLIC_BUILD: process.env.VERCEL_DEPLOYMENT_ID ?? String(Date.now()) },
  poweredByHeader: false,
  // The PDF browser is a binary next to its package, so it stays outside the bundle
  serverExternalPackages: ['@sparticuz/chromium', 'puppeteer-core'],
  outputFileTracingIncludes: {
    // A glob, so the route's own [brackets] would be read as sets of letters
    '/api/pdf/**': ['node_modules/@sparticuz/chromium/bin/**'],
    '/api/search': ['src/generated/search.json'],
  },
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    },
    { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
    { source: '/fonts/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ...['/print/:path*', '/offline', '/data/:path*'].map((source) => ({ source, headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] })),
  ],
  // Addresses copied from the wiki this site came from still open
  redirects: async () => [
    { source: '/wiki', destination: '/', permanent: true },
    { source: '/wiki/:path*', destination: '/:path*', permanent: true },
  ],
};
export default config;
