'use client';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Check, ChevronDown, ChevronRight, CloudOff, Languages, ListTree, Search, Settings2, X } from 'lucide-react';
import { AlpacaMark } from '@/alpaca/Alpaca';
import { bootScript, FONT_EVENT } from '@/lib/bootScript';
import { useHydrated } from '@/lib/localStore';
import { SITE } from '@/lib/site';
import { FloatingToolbar, FloatingToolbarButton } from '@/ui/FloatingToolbar';
import { UiScaleControl } from '@/ui/UiScaleControl';
import { startUiScale } from '@/ui/uiScale';
import { categoryOf, findTopic, topics, tree } from '../reader/tree';
import { useWikiJournal } from '../reader/wikiJournal';
import { OfflineContext, WikiLink } from '../parts/WikiLink';
import { WikiOfflinePanel } from './WikiOfflinePanel';
import { autoUpdateOffline } from '../reader/wikiOffline';
import { WikiSearchDialog } from './WikiSearchView';
import type { WikiTreeTopic } from '../model/wikiTypes';
import { WikiSettingsSheet } from './WikiViewMenu';
import { ServedLang, setWikiView, useWikiView, type WikiLang } from '../reader/wikiView';
import { useWikiWords } from '../reader/wikiWords';

/** In English mode a name shows its English form when it has one. */
export function useWikiLabel() {
  const { pageLang } = useWikiView();
  return (ko: string, en?: string | null) => (pageLang === 'en' && en ? en : ko);
}

export type WikiRoute = { topic: string | null; slug: string | null };
/** Which topic and page an address names. `/search` and unknown addresses name none. */
export function routeOf(pathname: string): WikiRoute {
  const [topic, slug, ...rest] = pathname.split('/').filter(Boolean).map((part) => part.toLowerCase());
  if (rest.length || !findTopic(topic ?? null)) return { topic: null, slug: null };
  return { topic, slug: slug ?? null };
}

/** One built page answers many addresses (the 404 and the offline screen), so it cannot know its own until React has started. */
const StandInContext = createContext(false);

export function useAddress() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  // An English page is built under /en and shown at the page's one address (next.config.ts).
  return useContext(StandInContext) && !hydrated ? '/' : pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}

const ShellContext = createContext<{ openContents: () => void }>({ openContents: () => undefined });
export const useShell = () => useContext(ShellContext);

/** What stays on screen from page to page: the top bar, the floating tools, the contents, and the sheets they open. */
export function WikiShell({ children, lang = 'ko', standIn }: { children: ReactNode; lang?: WikiLang; standIn?: 'missing' | 'offline' }) {
  const offline = standIn === 'offline';
  return (
    <ServedLang.Provider value={lang}>
      <script dangerouslySetInnerHTML={{ __html: bootScript(lang) }} />
      <OfflineContext.Provider value={offline}>
        <StandInContext.Provider value={Boolean(standIn)}>
          <Frame offline={offline}>{children}</Frame>
        </StandInContext.Provider>
      </OfflineContext.Provider>
    </ServedLang.Provider>
  );
}

function Frame({ children, offline }: { children: ReactNode; offline: boolean }) {
  const pathname = useAddress();
  const route = useMemo(() => routeOf(pathname), [pathname]);
  const view = useWikiView();
  const w = useWikiWords();
  const english = view.pageLang === 'en';
  const [drawerAt, setDrawerAt] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [offlinePanel, setOfflinePanel] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [offlineNews, setOfflineNews] = useState(false);
  // The contents drawer belongs to the page it was opened on, so going anywhere closes it.
  const drawer = drawerAt === pathname;
  const closeDrawer = () => setDrawerAt(null);

  useEffect(() => {
    startUiScale();
    // What the page could not know before React started was left blank (src/lib/bootScript.ts).
    for (const what of ['lang', 'figure', 'mine']) document.documentElement.removeAttribute(`data-wait-${what}`);
    // A saved copy updates itself quietly when small; a big update waits for the reader in the panel.
    if (!offline) void autoUpdateOffline().then((pending) => setOfflineNews(pending), () => undefined);
  }, [offline]);
  // The first page's font is already settled (bootScript.ts); this is for a new page or a new choice.
  const hydrated = useHydrated();
  const settled = useRef(pathname);
  useLayoutEffect(() => {
    const { dataset } = document.documentElement;
    if (!hydrated || (settled.current === pathname && (dataset.wikiFont ?? 'sans') === view.font)) return;
    settled.current = pathname;
    dataset.wikiFont = view.font;
    window.dispatchEvent(new Event(FONT_EVENT));
  }, [hydrated, pathname, view.font]);
  useEffect(() => {
    document.documentElement.lang = view.pageLang;
  }, [view.pageLang]);
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
      if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey)) {
        event.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const shell = useMemo(() => ({ openContents: () => setDrawerAt(pathname) }), [pathname]);

  return (
    <ShellContext.Provider value={shell}>
      <header className="site-bar">
        <WikiLink className="site-bar__home" href="/">
          <AlpacaMark size={30} />
          <span>{SITE.name}</span>
        </WikiLink>
        <UiScaleControl words={w} />
      </header>
      <main className="wiki" aria-label={SITE.name} lang={view.pageLang}>
        <FloatingToolbar label={w.tools} className="wiki-fab">
          <FloatingToolbarButton className="wiki-fab__toc" icon={<ListTree size={18} aria-hidden="true" />} label={w.contents} onClick={shell.openContents} aria-haspopup="dialog" aria-expanded={drawer} />
          {offline ? (
            <FloatingToolbarButton className="wiki-fab__offline" icon={<CloudOff size={18} aria-hidden="true" />} label={w.offlineReading} onClick={() => setOfflinePanel(true)}>
              <span>{w.offline}</span>
            </FloatingToolbarButton>
          ) : null}
          <FloatingToolbarButton icon={<Search size={18} aria-hidden="true" />} label={w.search} title={w.searchTitle} text={w.search} kbd="⌘K" onClick={() => setSearching(true)} />
          <FloatingToolbarButton
            className="wiki-fab__lang"
            icon={<Languages size={18} aria-hidden="true" />}
            label={w.langSwitch(english)}
            title={w.langSwitchTitle(english)}
            onClick={() => setWikiView({ lang: english ? 'ko' : 'en' })}
          >
            <span>{english ? 'EN' : '한'}</span>
          </FloatingToolbarButton>
          <FloatingToolbarButton icon={<Settings2 size={18} aria-hidden="true" />} label={offlineNews ? w.settingsNews : w.settings} title={w.settings} dot={offlineNews} onClick={() => setSettingsOpen(true)} aria-haspopup="dialog" />
        </FloatingToolbar>
        <div className="wiki-grid">
          <nav className={`wiki-tree${drawer ? ' wiki-tree--open' : ''}`} aria-label={w.wikiContents}>
            <div className="wiki-tree__top">
              <strong>{w.contents}</strong>
              <button type="button" className="wiki-tree__close" onClick={closeDrawer} aria-label={w.closeContents}>
                <X size={18} />
              </button>
            </div>
            <TreeNav key={route.topic ?? ''} route={route} />
          </nav>
          {drawer ? <button type="button" className="wiki-tree-backdrop" aria-label={w.closeContents} onClick={closeDrawer} /> : null}
          {children}
        </div>
      </main>
      <WikiSettingsSheet
        view={view}
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        offlineNews={offlineNews}
        onOffline={() => {
          setSettingsOpen(false);
          setOfflinePanel(true);
        }}
      />
      {searching ? <WikiSearchDialog onClose={() => setSearching(false)} /> : null}
      {offlinePanel ? (
        <WikiOfflinePanel
          onClose={() => {
            setOfflinePanel(false);
            setOfflineNews(false);
          }}
        />
      ) : null}
    </ShellContext.Provider>
  );
}

/** Understood pages of a set, as a thin bar and "3/10". */
export function Progress({ done, total }: { done: number; total: number }) {
  const w = useWikiWords();
  return (
    <span className="wiki-progress" role="img" aria-label={w.progress(done, total)} title={w.progress(done, total)}>
      <span className="wiki-progress__bar" aria-hidden="true">
        <span style={{ width: `${total ? Math.round((done / total) * 100) : 0}%` }} />
      </span>
      <span className="wiki-progress__text" aria-hidden="true" style={{ minWidth: `${2 * String(total).length + 0.6}ch` }}>
        {done}/{total}
      </span>
    </span>
  );
}

/** Pages marked "이해했어요" at least once. */
export function useUnderstood() {
  const journal = useWikiJournal();
  return useMemo(() => new Set(Object.entries(journal.pages).filter(([, entry]) => entry.marks.length).map(([id]) => id)), [journal]);
}
export const understoodIn = (topic: WikiTreeTopic, read: Set<string>) => topic.sections.reduce((n, s) => n + s.pages.filter((p) => read.has(p.id)).length, 0);

function TopicLink({ topic, active = false, onPick }: { topic: WikiTreeTopic; active?: boolean; onPick?: () => void }) {
  const w = useWikiWords();
  const L = useWikiLabel();
  return (
    <WikiLink href={`/${topic.slug}`} aria-current={active ? 'true' : undefined} className={active ? 'active' : undefined} onClick={onPick}>
      <span>{L(topic.title, topic.titleEn)}</span>
      <span className="wiki-count" aria-label={w.pages(topic.pageCount)}>
        {topic.pageCount}
      </span>
    </WikiLink>
  );
}

function TreeNav({ route }: { route: WikiRoute }) {
  const w = useWikiWords();
  const L = useWikiLabel();
  const read = useUnderstood();
  const [picking, setPicking] = useState(false);
  const current = findTopic(route.topic);
  const category = current ? categoryOf(current) : null;
  const closeOnEscape = (event: React.KeyboardEvent) => event.key === 'Escape' && setPicking(false);
  return (
    <>
      {/* The topic picker: the current topic as a title that opens the list of every topic, in place. */}
      <button type="button" className="wiki-tree__switch" aria-expanded={picking} aria-controls="wiki-topic-list" onClick={() => setPicking(!picking)} onKeyDown={closeOnEscape}>
        <span className="wiki-tree__switchlabel">
          <small>{category ? L(category.title, category.titleEn) : w.topic}</small>
          <strong>{current ? L(current.title, current.titleEn) : w.pickTopic}</strong>
        </span>
        <ChevronDown size={16} aria-hidden="true" className={picking ? 'wiki-tree__chev--open' : undefined} />
      </button>
      {picking ? (
        <div id="wiki-topic-list" className="wiki-topic-list" onKeyDown={closeOnEscape}>
          {tree.categories.map((c) => (
            <section key={c.slug} aria-label={L(c.title, c.titleEn)}>
              <h4>{L(c.title, c.titleEn)}</h4>
              {c.topics.map((t) => (
                <TopicLink key={t.slug} topic={t} active={t === current} onPick={() => setPicking(false)} />
              ))}
            </section>
          ))}
        </div>
      ) : current ? (
        <>
          <Progress done={understoodIn(current, read)} total={current.pageCount} />
          <div className="wiki-tree__sections">
            <WikiLink href={`/${current.slug}`} className={`wiki-tree__overview${route.slug ? '' : ' active'}`}>
              {w.overviewAndMap(L(current.title, current.titleEn))}
            </WikiLink>
            {current.sections.map((section) => (
              <section key={section.slug}>
                <h3>
                  <span>{L(section.title, section.titleEn)}</span>
                  <Progress done={section.pages.filter((p) => read.has(p.id)).length} total={section.pages.length} />
                </h3>
                <ul>
                  {section.pages.map((page) => (
                    <li key={page.slug}>
                      <WikiLink href={`/${page.id}`} aria-current={page.slug === route.slug ? 'page' : undefined} className={page.slug === route.slug ? 'active' : undefined}>
                        <span>{L(page.title, page.hasEn ? page.titleEn : null)}</span>
                        {/* The check has its place before it is there, so a title never breaks differently because of it. */}
                        {read.has(page.id) ? (
                          <span className="wiki-tree__read" aria-label={w.understood} title={w.understood}>
                            <Check size={13} aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="wiki-tree__unread" />
                        )}
                      </WikiLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      ) : (
        <div className="wiki-tree__sections">
          {tree.categories.map((c) => (
            <section key={c.slug}>
              <h3>{L(c.title, c.titleEn)}</h3>
              <ul>
                {c.topics.map((t) => (
                  <li key={t.slug}>
                    <TopicLink topic={t} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}

function Crumbs() {
  const w = useWikiWords();
  const L = useWikiLabel();
  const topic = findTopic(routeOf(useAddress()).topic);
  if (!topic) return null;
  const category = categoryOf(topic);
  return (
    <nav className="wiki-crumbs" aria-label={w.path}>
      <span>
        <WikiLink href="/">Wiki</WikiLink>
      </span>
      {category ? (
        <span>
          <ChevronRight size={14} aria-hidden="true" />
          <span>{L(category.title, category.titleEn)}</span>
        </span>
      ) : null}
      <span>
        <ChevronRight size={14} aria-hidden="true" />
        <WikiLink href={`/${topic.slug}`}>{L(topic.title, topic.titleEn)}</WikiLink>
      </span>
    </nav>
  );
}

/** The page column, with the path on top; "wide" pages (home, topic) use the whole width, and only a page has the rail. */
export function Column({ children, rail, wide }: { children: ReactNode; rail?: ReactNode; wide?: boolean }) {
  return (
    <>
      <article className={`wiki-main${wide ? ' wiki-main--wide' : ''}`}>
        <div className="wiki-main__inner">
          <Crumbs />
          {children}
        </div>
      </article>
      {rail ? <aside className="wiki-rail">{rail}</aside> : null}
    </>
  );
}

const titles = new Map(topics.map((t) => [t.slug, t]));
export function useTopicTitle() {
  const L = useWikiLabel();
  return (slug: string) => {
    const topic = titles.get(slug);
    return topic ? L(topic.title, topic.titleEn) : slug;
  };
}
