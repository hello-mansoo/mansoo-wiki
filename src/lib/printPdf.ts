import 'server-only';
import puppeteer, { type Browser } from 'puppeteer-core';

/** This deployment's own address. Never taken from the request, so nobody can point the browser elsewhere. */
function ownOrigin() {
  const host = process.env.VERCEL_ENV === 'production' ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_URL;
  return host ? `https://${host}` : `http://localhost:${process.env.PORT ?? 3000}`;
}

async function launch(): Promise<Browser> {
  if (!process.env.VERCEL) return puppeteer.launch({ headless: true, executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
  const { default: chromium } = await import('@sparticuz/chromium');
  return puppeteer.launch({ headless: 'shell', args: chromium.args, executablePath: await chromium.executablePath() });
}

/** Opens /print for one page and prints it once the page says it is ready. */
export async function printPdf(page: string) {
  const browser = await launch();
  try {
    const tab = await browser.newPage();
    const origin = ownOrigin();
    await tab.setRequestInterception(true);
    tab.on('request', (request) => {
      const own = request.url().startsWith(`${origin}/`);
      if (!own && !request.url().startsWith('data:')) return void request.abort();
      const secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
      void request.continue(own && secret ? { headers: { ...request.headers(), 'x-vercel-protection-bypass': secret } } : undefined);
    });
    await tab.goto(`${origin}/print#${page}`, { waitUntil: 'domcontentloaded', timeout: 20_000 });
    await tab.waitForSelector('html[data-print]', { timeout: 25_000 });
    if ((await tab.evaluate(() => document.documentElement.dataset.print)) !== 'ready') throw new Error('the print page could not load its content');
    await tab.emulateMediaType('screen');
    return await tab.pdf({ preferCSSPageSize: true, printBackground: true, timeout: 25_000 });
  } finally {
    await browser.close().catch(() => undefined);
  }
}
