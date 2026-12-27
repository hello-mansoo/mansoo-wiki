import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { expect, it } from 'vitest';
import { bootScript } from './bootScript';

// Both are plain text to the compiler. Whether they do the right thing is what the browser tests check.
it('the two scripts nobody compiles are valid JavaScript', () => {
  for (const text of [bootScript('ko'), bootScript('en'), readFileSync('public/sw.js', 'utf8')]) expect(() => new Script(text)).not.toThrow();
});
