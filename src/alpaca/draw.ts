// The site's character, an alpaca with a blue scarf, drawn once here as SVG text. The screens (Alpaca.tsx) and the icon
// and cover files (scripts/draw-images.mjs) all come from these shapes. No React, no DOM.

const INK = '#54433b';
const WOOL = '#fffaf1';
const WOOL_SHADE = '#f3e6d3';
const FACE = '#f6dcc0';
const SNOUT = '#fdeedd';
const BLUSH = '#f7a99b';
const BLUE = '#3182f6';
const BLUE_DEEP = '#1f63c9';

const f = (n: number) => Math.round(n * 100) / 100;

/** A woolly outline: `n` bumps around an ellipse, each a round arc between two points of it. */
function wool(cx: number, cy: number, rx: number, ry: number, n: number, turn = 0) {
  const points = Array.from({ length: n }, (_, i) => {
    const a = turn + (i / n) * Math.PI * 2;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
  const arcs = points.map(([x, y], i) => {
    const [nx, ny] = points[(i + 1) % n];
    const r = f(Math.hypot(nx - x, ny - y) * 0.56);
    return `A${r} ${r} 0 0 1 ${f(nx)} ${f(ny)}`;
  });
  return `M${f(points[0][0])} ${f(points[0][1])}${arcs.join('')}Z`;
}

export type Mood = 'smile' | 'reading' | 'puzzled';

/** The head in a 100×100 box, chin near y=82. */
function head(mood: Mood) {
  const line = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
  const thin = line.replace('2.6', '2.2');
  const ear = (side: 1 | -1, droop = 0) =>
    `<g transform="translate(${50 + side * 21} 33) rotate(${side * (16 + droop)}) scale(${side} 1)">` +
    `<path d="M-6 4C-9 -8 -5 -21 3 -25C10 -17 11 -5 7 5Z" fill="${WOOL}" ${line}/>` +
    `<path d="M-1.5 0C-3 -7 -0.5 -14 3 -17.500C6 -12 6 -5 4 0Z" fill="${BLUSH}" opacity=".75"/></g>`;
  const eye = (x: number) =>
    mood === 'reading'
      ? `<circle cx="${x}" cy="55" r="7.6" fill="#fff" fill-opacity=".6" ${thin}/><path d="M${x - 3.4} 55q3.4 3.4 6.8 0" fill="none" ${thin}/>`
      : `<ellipse cx="${x}" cy="55" rx="3.3" ry="4" fill="${INK}"/><circle cx="${x + 1.2}" cy="53.4" r="1.25" fill="#fff"/>`;
  const mouth =
    mood === 'puzzled'
      ? `<path d="M46.5 72q1.7 -1.8 3.5 0t3.5 0" fill="none" ${thin}/>`
      : `<path d="M50 67.500v2.300M44.8 70q2.6 3.4 5.2 0q2.6 3.4 5.2 0" fill="none" ${thin}/>`;
  return [
    ear(-1),
    ear(1, mood === 'puzzled' ? 42 : 0),
    `<path d="${wool(50, 53, 28, 26, 13, 0.12)}" fill="${WOOL}" ${line}/>`,
    `<ellipse cx="50" cy="58" rx="19.5" ry="19" fill="${FACE}"/>`,
    `<path d="${wool(50, 33, 17.5, 9.5, 8, 0.2)}" fill="${WOOL}" ${line}/>`,
    // Hides the lower half of the fringe's outline, so it reads as one tuft of wool over the forehead.
    `<ellipse cx="50" cy="29.5" rx="15" ry="7" fill="${WOOL}"/>`,
    eye(40.5),
    eye(59.5),
    mood === 'reading' ? `<path d="M48.1 54.2q1.9 -1.4 3.8 0" fill="none" ${thin}/>` : '',
    `<ellipse cx="33.8" cy="63" rx="3.8" ry="2.5" fill="${BLUSH}" opacity=".8"/><ellipse cx="66.2" cy="63" rx="3.8" ry="2.5" fill="${BLUSH}" opacity=".8"/>`,
    `<ellipse cx="50" cy="67.5" rx="10.5" ry="8.3" fill="${SNOUT}"/>`,
    `<path d="M46.4 62.800q3.6 -1.7 7.2 0q-.8 3.9 -3.6 4.700q-2.8 -.8 -3.6 -4.700Z" fill="${INK}"/>`,
    mouth,
  ].join('');
}

const scarf = (cx: number, y: number, w: number) =>
  `<path d="M${cx - w} ${y}q${w} 13 ${w * 2} 0l1.5 11q${-w - 1.5} 14 ${-w * 2 - 3} 0Z" fill="${BLUE}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;

/** Head and shoulders in a square: the logo and the app icons. `scale` leaves room for rounded and masked icons. */
export function alpacaIcon({ size = 512, background = '#dbe9ff', radius = 22.5, scale = 1 } = {}) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">` +
    `<defs><clipPath id="c"><rect width="100" height="100" rx="${radius}"/></clipPath></defs>` +
    `<g clip-path="url(#c)"><rect width="100" height="100" fill="${background}"/>` +
    `<g transform="translate(50 56) scale(${scale}) translate(-50 -50)">` +
    `<path d="${wool(50, 106, 31, 26, 14)}" fill="${WOOL}" stroke="${INK}" stroke-width="2.6"/>${scarf(50, 78, 17)}${head('smile')}</g></g></svg>`
  );
}

const svg = (w: number, h: number, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`;
const line = `stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
const hoof = (x: number, y: number, side: 1 | -1) =>
  `<g transform="translate(${x} ${y}) scale(${side} 1)"><path d="M-15 -14C-6 -17 7 -13 9 -4C10 3 4 8 -4 7C-11 6 -17 1 -18 -5Z" fill="${WOOL}" ${line}/><path d="M9 -4C10 3 4 8 -4 7C-3 1 2 -3 9 -4Z" fill="${INK}"/></g>`;

/** The body behind whatever it is holding, 240 wide, with the head on top. */
function sitting(mood: Mood, tilt = 0) {
  return (
    `<ellipse cx="120" cy="215" rx="92" ry="9" fill="#0f172a" opacity=".07"/>` +
    `<path d="${wool(120, 168, 66, 42, 17, 0.1)}" fill="${WOOL}" ${line}/>` +
    `<path d="${wool(120, 186, 48, 20, 13, 0.1)}" fill="${WOOL_SHADE}" opacity=".55"/>` +
    `<path d="M97 138C96 120 97 100 99 82H141C143 100 144 120 143 138Z" fill="${WOOL}"/>` +
    `<path d="M97 128C96 114 97 98 99 82M143 128C144 114 143 98 141 82" fill="none" ${line}/>` +
    `<path d="M132 126l15 6l-1 25l-12 -3Z" fill="${BLUE_DEEP}" ${line}/>` +
    `<path d="M94 116q26 17 52 0l2 14q-28 19 -56 0Z" fill="${BLUE}" ${line}/>` +
    `<g transform="rotate(${tilt} 120 100) translate(120 60) scale(1.18) translate(-50 -53)">${head(mood)}</g>`
  );
}

/** Sitting with an open book: the cover of the home page and of shared links. */
export function alpacaReading() {
  const rule = (x: number, y: number, w: number, dy: number) => `<path d="M${x} ${y}l${w} ${dy}" stroke="#b8c6d8" stroke-width="2.4" stroke-linecap="round"/>`;
  const book =
    `<path d="M120 212C102 203 78 200 54 203V163C78 160 102 163 120 172C138 163 162 160 186 163V203C162 200 138 203 120 212Z" fill="${BLUE_DEEP}" ${line}/>` +
    `<path d="M120 204C104 196 82 193 61 195V159C82 157 104 160 120 169Z" fill="#fff" ${line}/>` +
    `<path d="M120 204C136 196 158 193 179 195V159C158 157 136 160 120 169Z" fill="#fff" ${line}/>` +
    rule(71, 168, 36, 4) + rule(71, 176, 36, 4) + rule(71, 184, 24, 2.6) +
    // The right page holds a small picture: two nodes and an edge, like the wiki's own figures.
    `<path d="M141 184L160 172" stroke="${INK}" stroke-width="2.4"/><circle cx="140" cy="185" r="5" fill="#ffc53d" stroke="${INK}" stroke-width="2.2"/><circle cx="162" cy="171" r="5" fill="#cfe1ff" stroke="${INK}" stroke-width="2.2"/>`;
  const bulb =
    `<g transform="translate(203 46)"><path d="M0 -17a14 14 0 0 1 8 25.500v5h-16v-5a14 14 0 0 1 8 -25.500Z" fill="#ffd966" ${line}/><path d="M-6 19.500h12" ${line}/>` +
    `<path d="M0 -27v-6M20 -20l4.5 -4.500M-20 -20l-4.5 -4.500M26 -2h6M-26 -2h-6" ${line.replace(INK, '#f2a600')}/></g>`;
  return svg(240, 226, sitting('reading') + book + hoof(56, 188, 1) + hoof(184, 188, -1) + bulb);
}

/** Holding a map upside down, one ear dropped: a wrong address, nothing found, a page not saved. */
export function alpacaLost() {
  const map =
    `<g transform="rotate(-4 120 186)"><path d="M62 164l39 8l38 -8l39 8v40l-39 -8l-38 8l-39 -8Z" fill="#fff" ${line}/><path d="M101 172v40M139 164v40" stroke="${INK}" stroke-width="2.2"/>` +
    `<path d="M73 196q14 -16 26 -6t22 -3t20 -2" fill="none" stroke="${BLUE}" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/><path d="M152 181l10 10m0 -10l-10 10" stroke="#e5484d" stroke-width="3.4" stroke-linecap="round"/></g>`;
  const question = `<g fill="none" stroke="${BLUE}" stroke-linecap="round"><path d="M193 36q2 -13 14 -12q12 2 11 13q-1 8 -11 12v7" stroke-width="6"/><path d="M207 68v.5" stroke-width="7.5"/></g>`;
  return svg(240, 226, sitting('puzzled', 6) + map + hoof(63, 192, 1) + hoof(177, 190, -1) + question);
}
