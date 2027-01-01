import type { MouseEvent, RefObject } from 'react';
import { Check } from 'lucide-react';
import { Popover } from '@/ui/Popover';
import { closePlain, showPlain } from '../reader/plainly';
import { setWikiView, useWikiView, type WikiLang } from '../reader/wikiView';
import { useWikiWords } from '../reader/wikiWords';

/** Each language is named in itself, for who cannot read the other one. */
const LANGUAGES: Array<[WikiLang, string]> = [['ko', '한국어'], ['en', 'English']];

/** `plain`: where the page stands as plain Markdown, if it does. `plainly`: it is shown that way now. */
type Props = { plain: string | null; plainly: boolean; open: boolean; onClose: () => void; anchorRef: RefObject<HTMLElement | null> };

/** What the language button opens: the two languages, and below a line the same page as an assistant gets it. */
export function WikiLanguages({ plain, plainly, open, onClose, anchorRef }: Props) {
  const w = useWikiWords().languages;
  const { pageLang } = useWikiView();
  const turn = (lang: WikiLang) => {
    onClose();
    closePlain();
    if (lang !== pageLang) setWikiView({ lang });
  };
  const turnPlain = (event: MouseEvent) => {
    onClose();
    // A new tab gets the file itself.
    if (!plain || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!plainly) showPlain(plain).catch(() => window.location.assign(plain));
  };
  return (
    <Popover open={open} onClose={onClose} anchorRef={anchorRef} title={w.title} closeLabel={w.close} className="wiki-langs">
      {LANGUAGES.map(([lang, name]) => (
        <button key={lang} type="button" className="ui-popover__row" lang={lang} aria-current={(lang === pageLang && !plainly) || undefined} onClick={() => turn(lang)}>
          <Check size={18} aria-hidden="true" />
          {name}
        </button>
      ))}
      {plain ? (
        <>
          <hr />
          <a className="ui-popover__row" href={plain} aria-current={plainly || undefined} onClick={turnPlain}>
            <Check size={18} aria-hidden="true" />
            {w.markdown}
          </a>
        </>
      ) : null}
    </Popover>
  );
}
