'use client';
import { useEffect, useState } from 'react';
import { AlpacaLost } from '@/alpaca/Alpaca';
import { useHydrated } from '@/lib/localStore';
import { findPage } from '../reader/tree';
import { WikiArticle } from './WikiArticle';
import { WikiHome } from './WikiHome';
import { WikiMissing } from './WikiMissing';
import { offlinePage, offlineTopic } from '../reader/wikiOffline';
import { WikiSearchPage } from './WikiSearchPage';
import { Column } from '../parts/Column';
import { routeOf, useAddress } from '../reader/address';
import { WikiTopic } from './WikiTopic';
import type { WikiPageView, WikiTopicView } from '../model/wikiTypes';
import { useWikiWords } from '../reader/wikiWords';

/** Any address, answered from the copy in this browser. The service worker serves this screen when the site is unreachable. */
export function WikiOfflineView() {
  const w = useWikiWords();
  const address = useAddress();
  const hydrated = useHydrated();
  const { topic, slug } = routeOf(address);
  const id = topic && slug ? `${topic}/${slug}` : topic;
  const [found, setFound] = useState<{ id: string; view?: WikiPageView | WikiTopicView } | null>(null);
  useEffect(() => {
    if (!id) return;
    let alive = true;
    const load: Promise<WikiPageView | WikiTopicView | undefined> = id.includes('/') ? offlinePage(id) : offlineTopic(id);
    load.then(
      (view) => alive && setFound({ id, view }),
      () => alive && setFound({ id }),
    );
    return () => {
      alive = false;
    };
  }, [id]);

  if (!hydrated) return <Column><p className="wiki-muted">{w.loading}</p></Column>;
  if (!id) return address === '/' ? <WikiHome /> : address === '/search' ? <WikiSearchPage /> : <WikiMissing />;
  if (slug && !findPage(id)) return <WikiMissing />;
  if (found?.id !== id) return <Column><p className="wiki-muted">{w.loading}</p></Column>;
  if (!found.view)
    return (
      <Column>
        <section className="not-found-page__card wiki-missing">
          <AlpacaLost />
          <h1>{w.copyMissing.title}</h1>
          <p className="not-found-page__body">{w.copyMissing.body}</p>
          <button type="button" className="wiki-primary not-found-page__home" onClick={() => window.location.reload()}>
            {w.copyMissing.retry}
          </button>
        </section>
      </Column>
    );
  return 'page' in found.view ? <WikiArticle key={id} view={found.view} /> : <WikiTopic key={id} data={found.view} />;
}
