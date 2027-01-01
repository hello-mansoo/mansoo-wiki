import type { NextConfig } from 'next';
import { LANG_COOKIE } from './src/lib/storageKeys';
import { ONE_FORM } from './scripts/reserved.mjs';
import { version } from './package.json';
import moved from './src/generated/moved.json';
import tree from './src/generated/tree.json';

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

/** The address of a topic, and of a page in one. Nothing else has a plain Markdown form (public/md/). */
const TOPIC = `:topic(${tree.categories.flatMap((c) => c.topics.map((t) => t.slug)).join('|')})`;
const TEXTS = [`/${TOPIC}`, `/${TOPIC}/:slug([a-z0-9-]+)`];

const config: NextConfig = {
  // The browser tests keep their own build (playwright.config.ts)
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  // Names this build for the service worker (public/sw.js), and the version for readers who still have an older one open (src/wiki/reader/newVersion.ts)
  env: { NEXT_PUBLIC_BUILD: process.env.VERCEL_DEPLOYMENT_ID ?? String(Date.now()), NEXT_PUBLIC_VERSION: version },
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
    // The plain form of a page is for who asks for it. Search engines show the page itself
    ...['/print/:path*', '/offline', '/data/:path*', '/md/:path*', ...TEXTS.flatMap((text) => [`${text}\\.md`, `${text}\\.en\\.md`])].map((source) => ({ source, headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] })),
  ],
  // Each screen is built in Korean and in English (src/app/screens.tsx). A reader who chose English, or whose browser asks
  // for it and who has not chosen, gets the English file at the same address. This is a lookup, no function runs.
  rewrites: async () => {
    const chosen = [{ type: 'cookie' as const, key: LANG_COOKIE, value: 'en' }];
    const asked = [{ type: 'header' as const, key: 'accept-language', value: '(?![kK][oO]\\b).+' }];
    const notChosen = [{ type: 'cookie' as const, key: LANG_COOKIE }];
    const readers = [{ has: chosen }, { has: asked, missing: notChosen }];
    // An assistant that asks for Markdown gets it at the address of the page, in the language it asks for, else in Korean.
    // Who names HTML first, as every browser does, gets the page
    const plain = { type: 'header' as const, key: 'accept', value: '(?!.*text/html.*text/markdown).*text/markdown.*' };
    const file = (text: string) => `/md${text.replace(/\(.*?\)/g, '')}`;
    const screen = `/:path((?!(?:${ONE_FORM.join('|')})(?:/|$)|_|.*\\.).+)`;
    return {
      beforeFiles: [
        { source: '/', destination: '/llms.txt', has: [plain] },
        ...TEXTS.flatMap((text) => [
          ...['.md', '.en.md'].map((form) => ({ source: text + form.replace(/\./g, '\\.'), destination: file(text) + form })),
          ...readers.map((reader) => ({ source: text, destination: `${file(text)}.en.md`, ...reader, has: [plain, ...reader.has] })),
          { source: text, destination: `${file(text)}.md`, has: [plain] },
        ]),
        ...readers.flatMap((reader) => [
          { source: '/', destination: '/en', ...reader },
          { source: screen, destination: '/en/:path', ...reader },
        ]),
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // An English file has no address of its own; addresses copied from the wiki this site came from still open
  redirects: async () => [
    { source: '/en', destination: '/', permanent: true },
    { source: '/en/:path*', destination: '/:path*', permanent: true },
    { source: '/wiki', destination: '/', permanent: true },
    { source: '/wiki/:path*', destination: '/:path*', permanent: true },
    ...Object.entries(moved).flatMap(([from, to]) => ['', '.md', '.en.md'].map((form) => ({ source: `/${from}${form.replace(/\./g, '\\.')}`, destination: `/${to}${form}`, permanent: true }))),
  ],
};
export default config;
