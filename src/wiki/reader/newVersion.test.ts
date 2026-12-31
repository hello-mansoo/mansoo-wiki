import { beforeEach, expect, it, vi } from 'vitest';

const page = { hidden: false };
let site: typeof import('./newVersion');
const fetch = vi.fn();
const answers = (version: unknown) => fetch.mockResolvedValue({ json: async () => ({ version }) });
const later = (ms: number) => vi.setSystemTime(Date.now() + ms);

beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  vi.stubEnv('NEXT_PUBLIC_VERSION', '1.2.0');
  vi.stubGlobal('document', page);
  vi.stubGlobal('navigator', { onLine: true });
  vi.stubGlobal('fetch', fetch.mockReset());
  page.hidden = false;
  site = await import('./newVersion');
});

it('a short visit asks nothing, and a return after a while asks once', async () => {
  answers('1.2.0');
  await site.askVersion();
  later(site.REST);
  page.hidden = true;
  await site.askVersion();
  expect(fetch).not.toHaveBeenCalled();
  page.hidden = false;
  await Promise.all([site.askVersion(), site.askVersion()]);
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(site.isNewer()).toBe(false);
});

it('a new version is told until it is put off, and the one after it is told again', async () => {
  answers('1.3.0');
  later(site.REST);
  await site.askVersion();
  expect(site.isNewer()).toBe(true);
  site.putOffVersion();
  expect(site.isNewer()).toBe(false);
  later(site.REST);
  await site.askVersion();
  expect(site.isNewer()).toBe(false);
  answers('1.3.1');
  later(site.REST);
  await site.askVersion();
  expect(site.isNewer()).toBe(true);
});

it('no network and a strange answer are no news, and the next return asks again', async () => {
  later(site.REST);
  fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));
  await site.askVersion();
  answers(undefined);
  await site.askVersion();
  expect(fetch).toHaveBeenCalledTimes(2);
  expect(site.isNewer()).toBe(false);
});

it('waits while something typed is not saved', async () => {
  answers('1.3.0');
  later(site.REST);
  site.holdVersion(true);
  await site.askVersion();
  expect(site.isNewer()).toBe(false);
  site.holdVersion(false);
  expect(site.isNewer()).toBe(true);
});
