import { readFileSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { allowedUiScaleSteps, fitUiScale, viewportContentFor } from '../ui/uiScale';
import { bootScript } from './bootScript';
import { KEYS } from './storageKeys';
import { TEXT_SIZES } from './textSizes';

/** Runs the script as a browser would before the first paint, and gives back what it did to <html> and the viewport. */
function boot(storage: Record<string, string> | null, device: { width?: number; phone?: boolean } = {}) {
  const attributes = new Map<string, string>();
  const viewport = { content: 'as sent' };
  const root = {
    lang: '', style: {} as { zoom?: number }, dataset: {},
    setAttribute: (name: string, value: string) => attributes.set(name, value), getAttribute: (name: string) => attributes.get(name) ?? null, removeAttribute: (name: string) => attributes.delete(name),
  };
  const window = {
    document: { documentElement: root, cookie: '', addEventListener() {}, querySelector: () => viewport, querySelectorAll: () => [], createElement: () => ({}), head: { appendChild() {} }, fonts: { load: async () => [], ready: Promise.resolve() } },
    navigator: { language: 'ko-KR', userAgent: device.phone ? 'iPhone' : 'Mac', maxTouchPoints: 0 },
    innerWidth: device.width ?? 1400, addEventListener() {}, setTimeout() {}, matchMedia: () => ({ matches: false }),
    get localStorage() {
      if (!storage) throw new Error('storage is blocked');
      return { getItem: (key: string) => storage[key] ?? null };
    },
  };
  runInNewContext(bootScript('en'), window);
  return { root, attributes, viewport };
}

it('is valid JavaScript, and so is the service worker', () => {
  for (const text of [bootScript('ko'), bootScript('en'), readFileSync('public/sw.js', 'utf8')]) expect(() => new Script(text)).not.toThrow();
});

it('still settles the language when storage is blocked', () => {
  const { root, attributes } = boot(null);
  expect(root.lang).toBe('ko');
  expect(attributes.has('data-wait-lang')).toBe(true);
});

// The script runs before any other code is there, so it works the size out itself. It must come to what React comes to.
describe('opens a page at the text size it will keep', () => {
  const chosen = TEXT_SIZES.steps.map(String);
  it.each(chosen)('%s on a computer', (size) => {
    const fits = fitUiScale(Number(size), allowedUiScaleSteps('zoom', 1400));
    expect(boot({ [KEYS.scale]: size }).root.style.zoom ?? 1).toBe(fits);
  });
  it.each(chosen.flatMap((size) => [320, 360, 412, 915].map((width) => [size, width] as const)))('%s on a phone %i wide', (size, width) => {
    const fits = fitUiScale(Number(size), allowedUiScaleSteps('viewport', width));
    const { viewport } = boot({ [KEYS.scale]: size }, { width, phone: true });
    expect(viewport.content).toBe(fits === 1 ? 'as sent' : viewportContentFor(width, fits));
  });
});
