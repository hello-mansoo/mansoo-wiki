import { expect, it } from 'vitest';
import { pageBefore } from './goBack';

const visit = (...paths: string[]) => paths.map((path, i) => ({ url: `https://example.com${path}`, key: String(i) }));

it('goes back over the headings of the present page to the page before', () => {
  expect(pageBefore(visit('/', '/python', '/python/list', '/python/list#why', '/python/list#more'), 4)).toBe('1');
  expect(pageBefore(visit('/python/list', '/python', '/python/list'), 2)).toBe('1');
  // What lies ahead, after going back, does not count
  expect(pageBefore(visit('/', '/python', '/python/list'), 0)).toBeNull();
});

it('knows no page before for whoever came straight here', () => {
  expect(pageBefore(visit('/python/list', '/python/list#why'), 1)).toBeNull();
  expect(pageBefore([], -1)).toBeNull();
  expect(pageBefore(visit('/posts/a', '/en/posts/a'), 1, (path) => path.replace(/^\/en(?=\/)/, ''))).toBeNull();
});
