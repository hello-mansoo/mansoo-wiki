import { AlpacaMark } from '@/alpaca/Alpaca';
import { putOffVersion, useNewerVersion } from '../reader/newVersion';
import { useWikiWords } from '../reader/wikiWords';

/** Says at the foot of the screen that a newer version is out. The page is loaded again only when the reader asks for it. */
export function WikiNewVersion() {
  const w = useWikiWords().newVersion;
  return (
    <div className="wiki-news" role="status">
      {useNewerVersion() ? (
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
      ) : null}
    </div>
  );
}
