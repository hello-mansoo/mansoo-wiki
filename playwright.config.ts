import { defineConfig, devices } from '@playwright/test';

/** Runs against a production build made with test analytics IDs; no request leaves this computer (tests/wiki.spec.ts). */
export default defineConfig({
  testDir: 'tests',
  workers: 2,
  timeout: 30_000,
  reporter: 'line',
  use: { baseURL: 'http://localhost:4320', locale: 'ko-KR', timezoneId: 'Asia/Seoul', serviceWorkers: 'block' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1470, height: 900 } } },
    { name: 'phone', use: { ...devices['Galaxy S24'], locale: 'ko-KR' }, grep: /@phone/ },
    { name: 'safari', use: { ...devices['iPhone 15'], locale: 'ko-KR' }, grep: /@safari/ },
  ],
  webServer: {
    command: 'npm run build && npx next start -p 4320',
    env: { NEXT_PUBLIC_GA_ID: 'G-TEST000000', NEXT_PUBLIC_JENNIFER_FRONT_ID: '0123abcd', NEXT_DIST_DIR: '.next-e2e', PORT: '4320' },
    url: 'http://localhost:4320',
    timeout: 120_000,
    reuseExistingServer: !process.env.CI,
  },
});
