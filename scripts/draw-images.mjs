#!/usr/bin/env node
// npm run images
// Draws the icon and cover files from the alpaca (src/alpaca/draw.ts). Run it after changing the drawing; the results are committed.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { alpacaIcon, alpacaReading } from '../src/alpaca/draw.ts';
import { SITE } from '../src/lib/site.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (name) => path.join(root, name);
const png = (options, size) => sharp(Buffer.from(alpacaIcon({ ...options, size: 512 })), { density: 144 }).resize(size, size).png({ compressionLevel: 9, palette: true, quality: 95 }).toBuffer();

// Browser tabs get a closer face; app icons a full square, since each system cuts its own corners.
const tab = { scale: 1.16 };
const app = { radius: 0, scale: 0.98 };
writeFileSync(at('src/app/icon.svg'), alpacaIcon({ ...tab, size: 64 }));
writeFileSync(at('src/app/apple-icon.png'), await png(app, 180));
writeFileSync(at('public/icons/icon-192.png'), await png({ scale: 1.04 }, 192));
writeFileSync(at('public/icons/icon-512.png'), await png({ scale: 1.04 }, 512));
writeFileSync(at('public/icons/maskable-512.png'), await png({ radius: 0, scale: 0.78 }, 512));

// favicon.ico for whatever still asks for it: one 48px picture in the ICO wrapper.
const small = await png(tab, 48);
const ico = Buffer.alloc(22);
ico.writeUInt16LE(1, 2);
ico.writeUInt16LE(1, 4);
ico.writeUInt8(48, 6);
ico.writeUInt8(48, 7);
ico.writeUInt16LE(1, 10);
ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(small.length, 14);
ico.writeUInt32LE(22, 18);
writeFileSync(at('src/app/favicon.ico'), Buffer.concat([ico, small]));

const font = (weight, file) => `@font-face{font-family:Pretendard;font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(at(`public/fonts/pretendard/${file}`)).toString('base64')})}`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>${font(400, 'Pretendard-Regular.woff2')}${font(700, 'Pretendard-Bold.woff2')}
body{margin:0;width:1200px;height:630px;display:flex;align-items:center;justify-content:space-between;box-sizing:border-box;padding:0 70px 0 90px;font-family:Pretendard;color:#111827;word-break:keep-all;background:#f6f8fb radial-gradient(#d9e3f0 1.6px,transparent 1.9px) 0 0/30px 30px}
h1{margin:0 0 20px;font-size:92px;letter-spacing:-.02em}p{margin:0;max-width:520px;color:#5f6b7a;font-size:36px;line-height:1.5}svg{width:500px;height:auto}</style>
<div><h1>${SITE.name}</h1><p>한 칸씩 따라가며<br>이해하는 위키</p></div>${alpacaReading()}`);
await page.evaluate(() => document.fonts.ready);
writeFileSync(at('public/og.png'), await sharp(await page.screenshot()).png({ palette: true, quality: 95 }).toBuffer());
await browser.close();
console.log('아이콘과 표지 그림을 만들었어요.');
