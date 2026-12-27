import { expect, it } from 'vitest';
import config from '../../next.config';

// What stands between a page and a script that should not be there. The browser tests fail when something needed is
// blocked; this fails when something is opened that was closed.
it('every answer carries the rules that keep other sites out', async () => {
  const rules = (await config.headers!()).find((rule) => rule.source === '/:path*')!.headers;
  const value = (key: string) => rules.find((header) => header.key === key)?.value;
  const policy = Object.fromEntries(value('Content-Security-Policy')!.split('; ').map((line) => [line.split(' ')[0], line.split(' ').slice(1)]));
  expect(policy).toMatchObject({ 'default-src': ["'self'"], 'object-src': ["'none'"], 'base-uri': ["'self'"], 'form-action': ["'self'"], 'frame-ancestors': ["'none'"] });
  const outside = [...new Set(Object.values(policy).flat().filter((from) => from.startsWith('http')))].map((from) => from.replace(/^https:\/\/(\*\.)?/, '')).sort();
  expect(outside).toEqual(['analytics.google.com', 'd-api.jennifersoft.com', 'd-collect.jennifersoft.com', 'd-collector.jennifersoft.com', 'google-analytics.com', 'www.googletagmanager.com']);
  expect(value('X-Content-Type-Options')).toBe('nosniff');
  expect(value('Permissions-Policy')).toBe('camera=(), microphone=(), geolocation=()');
  expect(config.poweredByHeader).toBe(false);
});
