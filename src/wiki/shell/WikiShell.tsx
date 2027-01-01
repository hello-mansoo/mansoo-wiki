'use client';
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, CloudOff, Download, Languages, ListTree, LoaderCircle, Search, Settings2, X } from 'lucide-react';
import { AlpacaMark } from '@/alpaca/Alpaca';
import { bootScript, FONT_EVENT } from '@/lib/bootScript';
import { useHydrated } from '@/lib/localStore';
import { SITE } from '@/lib/site';
import { FloatingToolbar, FloatingToolbarButton } from '@/ui/FloatingToolbar';
import { UiScaleControl } from '@/ui/UiScaleControl';
import { startUiScale } from '@/ui/uiScale';
import { goBack } from '@/ui/goBack';
import { useModal } from '@/ui/useModal';
import { OfflineContext, WikiLink } from '../parts/WikiLink';
import { routeOf, StandInContext, useAddress } from '../reader/address';
import { usePlain, usePlainAddress } from '../reader/plainly';
import { WikiContents } from './WikiContents';
import { WikiDownloads } from './WikiDownloads';
import { WikiLanguages } from './WikiLanguages';
import { WikiNewVersion } from './WikiNewVersion';
import { WikiOfflinePanel } from './WikiOfflinePanel';
import { autoUpdateOffline } from '../reader/wikiOffline';
import { WikiSearchDialog } from './WikiSearchDialog';
import { WikiSettingsSheet } from './WikiSettingsSheet';
import { useOfflineCopy } from './useOfflineCopy';
import { ServedLang, useWikiView, type WikiLang } from '../reader/wikiView';
import { useWikiWords } from '../reader/wikiWords';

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
  const plainAddress = usePlainAddress();
  const plain = offline ? null : plainAddress;
  const plainly = Boolean(usePlain(plain));
  const [drawerAt, setDrawerAt] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [offlinePanel, setOfflinePanel] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [offlineNews, setOfflineNews] = useState(false);
  const [downloads, setDownloads] = useState(false);
  const downloadsRef = useRef<HTMLButtonElement>(null);
  const [languages, setLanguages] = useState(false);
  const languagesRef = useRef<HTMLButtonElement>(null);
  const copy = useOfflineCopy();
  const saving = copy.busy.length > 0;
  // The contents drawer belongs to the page it was opened on, so going anywhere closes it.
  const drawer = drawerAt === pathname;
  const closeDrawer = () => setDrawerAt(null);
  const contentsRef = useRef<HTMLElement>(null);
  const contentsCloseRef = useRef<HTMLButtonElement>(null);
  useModal(drawer, contentsRef, contentsCloseRef, closeDrawer);
  // An unfolded phone or a turned tablet may have room for the contents beside the page. Then nothing is open any more.
  useEffect(() => {
    if (!drawer) return;
    const check = () => contentsRef.current && getComputedStyle(contentsRef.current).position !== 'fixed' && setDrawerAt(null);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [drawer]);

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
    if (!hydrated || (settled.current === pathname && (dataset.wikiFont ?? 'sans') === view.font && (dataset.wikiFigure ?? 'lecture') === view.figure)) return;
    settled.current = pathname;
    dataset.wikiFont = view.font;
    dataset.wikiFigure = view.figure;
    window.dispatchEvent(new Event(FONT_EVENT));
  }, [hydrated, pathname, view.font, view.figure]);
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
        {/* Away from home the way back stands in the alpaca's place, so that nothing beside it moves */}
        {pathname === '/' ? null : (
          <WikiLink className="site-bar__back" href={route.slug ? `/${route.topic}` : '/'} onClick={goBack} aria-label={w.back} title={w.back}>
            <ChevronLeft size={20} strokeWidth={2.4} aria-hidden="true" />
          </WikiLink>
        )}
        <WikiLink className="site-bar__home" href="/">
          {pathname === '/' ? <AlpacaMark size={30} /> : null}
          <span>{SITE.name}</span>
        </WikiLink>
        <UiScaleControl words={w} />
      </header>
      <main className="wiki" aria-label={SITE.name} lang={view.pageLang}>
        <FloatingToolbar label={w.tools} className="wiki-fab">
          <FloatingToolbarButton className="wiki-fab__toc" icon={<ListTree size={18} aria-hidden="true" />} label={w.contents} text={w.contents} onClick={shell.openContents} aria-haspopup="dialog" aria-expanded={drawer} />
          {offline ? (
            <FloatingToolbarButton className="wiki-fab__offline" icon={<CloudOff size={18} aria-hidden="true" />} label={w.offlineReading} onClick={() => setOfflinePanel(true)}>
              <span>{w.offline}</span>
            </FloatingToolbarButton>
          ) : (
            <FloatingToolbarButton
              ref={downloadsRef}
              className="wiki-fab__get"
              icon={saving ? <LoaderCircle size={18} aria-hidden="true" className="wiki-spin" /> : <Download size={18} aria-hidden="true" />}
              label={saving ? w.downloads.busy : offlineNews ? w.downloads.titleNews : w.downloads.title}
              title={w.downloads.title}
              text={w.downloads.title}
              dot={offlineNews && !saving}
              onClick={() => setDownloads(true)}
              aria-haspopup="dialog"
              aria-expanded={downloads}
            />
          )}
          <FloatingToolbarButton icon={<Search size={18} aria-hidden="true" />} label={w.search} title={w.searchTitle} text={w.search} kbd="⌘K" onClick={() => setSearching(true)} />
          <FloatingToolbarButton
            ref={languagesRef}
            className="wiki-fab__lang"
            icon={<Languages size={18} aria-hidden="true" />}
            label={plainly ? w.plainSwitch : w.langSwitch(english)}
            title={w.languages.title}
            onClick={() => setLanguages(true)}
            aria-haspopup="dialog"
            aria-expanded={languages}
          >
            <span>{plainly ? 'MD' : english ? 'EN' : '한'}</span>
          </FloatingToolbarButton>
          <FloatingToolbarButton icon={<Settings2 size={18} aria-hidden="true" />} label={w.settings} text={w.sheet.short} onClick={() => setSettingsOpen(true)} aria-haspopup="dialog" />
        </FloatingToolbar>
        <div className="wiki-grid">
          <nav ref={contentsRef} className={`wiki-tree${drawer ? ' wiki-tree--open' : ''}`} aria-label={w.wikiContents} role={drawer ? 'dialog' : undefined} aria-modal={drawer || undefined} tabIndex={drawer ? -1 : undefined}>
            <div className="wiki-tree__top">
              <strong>{w.contents}</strong>
              <button ref={contentsCloseRef} type="button" className="wiki-tree__close" onClick={closeDrawer} aria-label={w.closeContents}>
                <X size={18} />
              </button>
            </div>
            <WikiContents key={route.topic ?? ''} route={route} />
          </nav>
          {drawer ? <button type="button" className="wiki-tree-backdrop" aria-label={w.closeContents} onClick={closeDrawer} /> : null}
          {children}
        </div>
      </main>
      <WikiNewVersion />
      <WikiSettingsSheet
        view={view}
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onOffline={() => {
          setSettingsOpen(false);
          setOfflinePanel(true);
        }}
      />
      {searching ? <WikiSearchDialog onClose={() => setSearching(false)} /> : null}
      <WikiLanguages plain={plain} plainly={plainly} open={languages} anchorRef={languagesRef} onClose={() => setLanguages(false)} />
      <WikiDownloads
        copy={copy}
        route={route}
        open={downloads}
        anchorRef={downloadsRef}
        onClose={() => {
          setDownloads(false);
          setOfflineNews(false);
        }}
        onPick={() => {
          setDownloads(false);
          setOfflineNews(false);
          setOfflinePanel(true);
        }}
      />
      {offlinePanel ? (
        <WikiOfflinePanel
          copy={copy}
          onClose={() => {
            setOfflinePanel(false);
            setOfflineNews(false);
          }}
        />
      ) : null}
    </ShellContext.Provider>
  );
}
