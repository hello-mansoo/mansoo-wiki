import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SketchNote, WikiSketch } from './WikiSketch';

const source = JSON.stringify({ kind: 'graph', algorithm: 'bfs', nodes: ['A', 'B', 'C'], edges: [['A', 'B'], ['B', 'C']], start: 'A' });

describe.each(['lecture', 'hand'] as const)('a %s figure as the server writes it', (figure) => {
  const html = renderToStaticMarkup(<WikiSketch source={source} figureNo={1} lang="ko" figure={figure} />);
  const pictures = html.match(/<svg[\s\S]*?<\/svg>/g)!;

  it('is finished: the picture for a wide and for a narrow page, words and all', () => {
    expect(pictures).toHaveLength(2);
    expect(pictures[0]).toContain('wiki-sketch__wide');
    expect(pictures[1]).toContain('wiki-sketch__narrow');
    for (const picture of pictures) for (const word of ['>A<', '>B<', '>출발<']) expect(picture).toContain(word);
  });

  it('does not draw itself in: nothing may move when a page opens', () => {
    expect(html).not.toContain('sk-pen');
  });

  it('is the same picture every time, or React would redraw it', () => {
    expect(renderToStaticMarkup(<WikiSketch source={source} figureNo={1} lang="ko" figure={figure} />)).toBe(html);
  });
});

describe('what a reader may change is what the kind offers', () => {
  const page = (spec: object) => renderToStaticMarkup(<WikiSketch source={JSON.stringify(spec)} figureNo={1} lang="ko" figure="lecture" />);

  it("numbers and a target, filled in with the page's own", () => {
    const html = page({ kind: 'array', algorithm: 'binary-search', values: [2, 5, 8], target: 5 });
    expect(html).toContain('value="2, 5, 8"');
    expect(html).toMatch(/목표<input[^>]* value="5"/);
  });

  it('numbers alone, when there is nothing to look for', () => {
    const html = page({ kind: 'array', algorithm: 'insertion-sort', values: [3, 1, 2] });
    expect(html).toContain('value="3, 1, 2"');
    expect(html).not.toContain('목표');
  });

  it('a start to pick, and no numbers', () => {
    const html = page(JSON.parse(source));
    expect(html).toContain('<select');
    expect(html).not.toContain('wiki-sketch__values');
  });
});

it("a note's text is never read as HTML", () => {
  expect(renderToStaticMarkup(<SketchNote note={'**<b>** ==x<y== "q"'} />)).toBe('<b>&lt;b&gt;</b> <mark>x&lt;y</mark> &quot;q&quot;');
});
