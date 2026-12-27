import type { WikiLang } from '../reader/wikiView';
import { useBlockPage, type BlockProps, type BlockView } from './block';

/** A boxed remark with a label. Its colours are `.wiki-callout--<block name>` in the stylesheet. */
export function callout(label: Record<WikiLang, string>): BlockView {
  return function Callout({ node, render }: BlockProps) {
    return (
      <aside className={`wiki-callout wiki-callout--${node.name}`}>
        <span className="wiki-callout__label">{label[useBlockPage().lang]}</span>
        {render(node.children)}
      </aside>
    );
  };
}
