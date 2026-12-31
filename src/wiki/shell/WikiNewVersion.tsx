import { AlpacaMark } from '@/alpaca/Alpaca';
import { lookSeen, useOldLook } from '../reader/appLook';
import { putOffVersion, useNewerVersion } from '../reader/newVersion';
import { useWikiWords } from '../reader/wikiWords';

/** Says at the foot of the screen that a newer version is out, and to the installed wiki that it has a new icon. The page is loaded again only when the reader asks for it. */
export function WikiNewVersion() {
  const { newVersion: w, newLook } = useWikiWords();
  const newer = useNewerVersion();
  const phone = useOldLook();
  return (
    <div className="wiki-news" role="status">
      {newer ? (
        <div className="wiki-news__card">
          <AlpacaMark size={38} />
          <p>
            <strong>{w.title}</strong>
            <span>{w.text}</span>
          </p>
          <button type="button" onClick={putOffVersion}>
            {w.later}
          </button>
          <button type="button" className="primary" onClick={() => window.location.reload()}>
            {w.now}
          </button>
        </div>
      ) : phone ? (
        <div className="wiki-news__card wiki-news__card--look">
          <AlpacaMark size={38} />
          <p>
            <strong>{newLook.title}</strong>
            <span>{newLook[phone]}</span>
          </p>
          <button type="button" className="primary" onClick={lookSeen}>
            {newLook.ok}
          </button>
        </div>
      ) : null}
    </div>
  );
}
