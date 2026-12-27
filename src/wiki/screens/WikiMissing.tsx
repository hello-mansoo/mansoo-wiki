'use client';
import { AlpacaLost } from '@/alpaca/Alpaca';
import { Column } from '../parts/Column';
import { useAddress } from '../reader/address';
import { WikiLink } from '../parts/WikiLink';
import { useWikiWords } from '../reader/wikiWords';
import { useHydrated } from '@/lib/localStore';

export function WikiMissing() {
  const w = useWikiWords();
  const address = useAddress();
  const hydrated = useHydrated();
  return (
    <Column>
      <section className="not-found-page__card wiki-missing">
        <AlpacaLost />
        <p className="not-found-page__code" aria-hidden="true">
          404
        </p>
        <h1>{w.missingTitle}</h1>
        <p className="not-found-page__body">{w.missingBody}</p>
        {/* The server writes one page for every wrong address, so the address itself appears after that. */}
        {hydrated ? <code className="not-found-page__path">{address}</code> : null}
        <WikiLink className="wiki-primary not-found-page__home" href="/">
          {w.home}
        </WikiLink>
      </section>
    </Column>
  );
}
