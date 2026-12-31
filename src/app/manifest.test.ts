import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { APP_START, LOOK } from '@/lib/appLook';
import manifest from './manifest';

it('the installed app keeps being the same app, and says how it looks', () => {
  const { id, start_url, theme_color } = manifest();
  // The address it opens may change with every look; by this one a phone knows the app it has. No bar of one colour for light and dark
  expect([id, start_url, theme_color]).toEqual(['/', APP_START, undefined]);
});

it('a new icon, name or first colour comes with a new number', () => {
  const { name, short_name, display, background_color, icons } = manifest();
  const look = createHash('sha256').update(JSON.stringify([name, short_name, display, background_color]));
  for (const file of ['src/app/apple-icon.png', ...icons!.map(({ src }) => `public${src.replace(/\?.*/, '')}`)]) look.update(readFileSync(file));
  // Raise LOOK in src/lib/appLook.ts together with this line, or whoever has the wiki as an app is not told
  expect([LOOK, look.digest('hex').slice(0, 12)]).toEqual([1, 'bbcabd07b80e']);
});
