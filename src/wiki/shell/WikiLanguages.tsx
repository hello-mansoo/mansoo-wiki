import type { RefObject } from 'react';
import { Check, FileText } from 'lucide-react';
import { Popover } from '@/ui/Popover';
import { wikiMarkdownPath } from '../model/wikiMarkdown';
import type { WikiRoute } from '../reader/address';
import { findPage, findTopic } from '../reader/tree';
import { setWikiView, useWikiView, type WikiLang } from '../reader/wikiView';
import { useWikiWords } from '../reader/wikiWords';

/** Each language is named in itself, for who cannot read the other one. */
const LANGUAGES: Array<[WikiLang, string]> = [['ko', '한국어'], ['en', 'English']];

/** Where this page, this topic or the list of topics stands as plain Markdown. */
function plainOf({ topic, slug }: WikiRoute, home: boolean, lang: WikiLang) {
  if (home) return '/llms.txt';
  const id = slug ? `${topic}/${slug}` : topic;
  return id && (slug ? findPage(id) : findTopic(id)) ? wikiMarkdownPath(id, lang) : null;
}

type Props = { route: WikiRoute; home: boolean; offline: boolean; open: boolean; onClose: () => void; anchorRef: RefObject<HTMLElement | null> };

/** What the language button opens: the two languages, and below a line the same page for an assistant. */
export function WikiLanguages({ route, home, offline, open, onClose, anchorRef }: Props) {
  const w = useWikiWords().languages;
  const { pageLang } = useWikiView();
  const plain = offline ? null : plainOf(route, home, pageLang);
  const turn = (lang: WikiLang) => {
    onClose();
    if (lang !== pageLang) setWikiView({ lang });
  };
  return (
    <Popover open={open} onClose={onClose} anchorRef={anchorRef} title={w.title} closeLabel={w.close} className="wiki-langs">
      {LANGUAGES.map(([lang, name]) => (
        <button key={lang} type="button" className="ui-popover__row" lang={lang} aria-current={lang === pageLang || undefined} onClick={() => turn(lang)}>
          <Check size={18} aria-hidden="true" />
          {name}
        </button>
      ))}
      {plain ? (
        <>
          <hr />
          <a className="ui-popover__row" href={plain} target="_blank" onClick={onClose}>
            <FileText size={18} aria-hidden="true" />
            {w.forAI}
          </a>
        </>
      ) : null}
    </Popover>
  );
}
