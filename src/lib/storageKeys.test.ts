import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { KEYS, LANG_COOKIE } from './storageKeys';

// Readers already have data under these names. A changed name here means that their notes and settings are gone.
it('keeps every name a reader has data under', () => {
  expect({ ...KEYS, cookie: LANG_COOKIE, database: /DB_NAME = '([^']+)'/.exec(readFileSync('src/offline/offlineDb.ts', 'utf8'))?.[1] }).toEqual({
    view: 'mansoo-wiki.view',
    scale: 'mansoo-wiki.scale',
    recent: 'mansoo-wiki.recent',
    journal: 'mansoo-wiki.journal',
    look: 'mansoo-wiki.look',
    search: 'mansoo-wiki.search',
    cookie: 'wiki-lang',
    database: 'mansoo-wiki',
  });
});
