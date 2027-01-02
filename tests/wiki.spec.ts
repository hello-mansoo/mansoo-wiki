import { expect, test as base, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { READING_FONTS } from '../src/lib/readingFonts.ts';
import { widthOf } from '../src/wiki/sketch/helpers.ts';

/** Every test fails on a page error or a console error, and nothing outside the site is really asked. */
const test = base.extend<{ outside: string[] }>({
  outside: [
    async ({ page }, run) => {
      const outside: string[] = [];
      const errors: string[] = [];
      await page.route(/^https:\/\//, (route) => {
        outside.push(route.request().url());
        return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
      });
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && !/404 \(Not Found\)|ERR_INTERNET_DISCONNECTED|Failed to fetch/.test(m.text()) && errors.push(m.text()));
      await run(outside);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

const stored = (page: Page, name: string) => page.evaluate((key) => JSON.parse(localStorage.getItem(`mansoo-wiki.${key}`) ?? 'null'), name);
const topicCount = JSON.parse(readFileSync('content/catalog.json', 'utf8')).categories.flatMap((c: { topics: unknown[] }) => c.topics).length;
/** Opens the search dialog with the / key and returns its text box. */
async function openSearch(page: Page) {
  const words = page.locator('dialog input, [role=dialog] input').first();
  // The key means nothing until React has started, which a busy computer can put off.
  await expect(async () => {
    await page.keyboard.press('/');
    await expect(words).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 10_000 });
  return words;
}
/** Presses the download tool and returns the small window it opens. */
async function openDownloads(page: Page) {
  await page.locator('.wiki-fab').getByRole('button', { name: '내려받기', exact: true }).click();
  const downloads = page.locator('.wiki-downloads');
  await expect(downloads).toBeVisible();
  return downloads;
}
/** Presses the language tool and returns the small window it opens. */
async function openLanguages(page: Page) {
  await page.locator('.wiki-fab__lang').click();
  const languages = page.locator('.wiki-langs');
  await expect(languages).toBeVisible();
  return languages;
}
const noSideScroll = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

// A figure is laid out before anyone knows the reader's font, by the widest letters of them all (LETTERS in sketch/helpers.ts).
for (const font of Object.keys(READING_FONTS))
  for (const figure of ['lecture', 'hand'])
    test(`no letter of the ${font} font is wider in a ${figure} figure than the layout expects`, async ({ page }) => {
      await page.addInitScript((view) => localStorage.setItem('mansoo-wiki.view', JSON.stringify(view)), { lang: 'ko', font, figure });
      await page.goto('/algorithms/bfs');
      const letters = Array.from({ length: 94 }, (_, i) => String.fromCharCode(33 + i));
      const widths = await page.locator('.wiki-sketch__wide').first().evaluate(async (svg, all) => {
        const text = svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'text'));
        text.style.fontSize = 'calc(var(--sk-words) * 100px)';
        text.textContent = all.join('');
        await document.fonts.load(`100px ${getComputedStyle(text).fontFamily}`, all.join(''));
        await document.fonts.ready;
        return all.map((letter) => ((text.textContent = letter), text.getComputedTextLength()));
      }, letters);
      expect(letters.flatMap((letter, i) => (widths[i] > widthOf(letter) * 100 + 1 ? [`${letter} ${Math.round(widths[i])} > ${widthOf(letter) * 100}`] : []))).toEqual([]);
      // From this site, not from a font that happens to be on this computer.
      const loaded = await page.evaluate(() => [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family.replaceAll('"', '')));
      for (const chosen of [READING_FONTS[font as keyof typeof READING_FONTS], figure === 'hand' ? READING_FONTS.hand : null]) if (chosen) expect(loaded).toContain(chosen.family);
    });

test('home shows the cover and every topic, and a topic opens a page @phone @safari', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Mansoo Wiki' })).toBeVisible();
  await expect(page.locator('.wiki-topic-card')).toHaveCount(topicCount);
  await noSideScroll(page);
  await page.locator('.wiki-topic-card', { hasText: '알고리즘' }).first().click();
  await expect(page).toHaveURL('/algorithms');
  await page.locator('.wiki-main').getByRole('link', { name: /너비 우선 탐색/ }).first().click();
  await expect(page).toHaveURL('/algorithms/bfs');
  await expect(page.getByRole('heading', { level: 1, name: '너비 우선 탐색' })).toBeVisible();
  await noSideScroll(page);
});

test('a link in the text and in the sources is the words as they are, with a line and a sign @phone @safari', async ({ page }) => {
  await page.goto('/infra/load-balancer');
  for (const [place, words] of [['.wiki-body', 'li'], ['.wiki-sources', 'li']]) {
    const link = page.locator(`${place} a`).first();
    await expect(link.locator('svg')).toHaveCount(1);
    const [own, around] = await link.evaluate((a, near) => [getComputedStyle(a).color, getComputedStyle(a.closest(near)!).color], words);
    expect(own).toBe(around);
  }
  // A link nobody gave a look to is the blue of the browser.
  for (const path of ['/infra', '/infra/load-balancer', '/infra/infra-map']) {
    await page.goto(path);
    expect(await page.locator('a').evaluateAll((all) => all.filter((a) => getComputedStyle(a).color === 'rgb(0, 0, 238)').map((a) => a.textContent))).toEqual([]);
  }
  await noSideScroll(page);
});

test('the way back leads to where the reader was, else to the list the page is in @phone @safari', async ({ page }) => {
  const back = page.getByRole('link', { name: '뒤로 가기' }), name = page.locator('.site-bar__home > span:last-child');
  await page.goto('/');
  await expect(back).toHaveCount(0);
  const { x } = (await name.boundingBox())!;
  await page.locator('.wiki-topic-card', { hasText: '알고리즘' }).first().click();
  await expect(page).toHaveURL('/algorithms');
  const link = page.locator('.wiki-main').getByRole('link', { name: /너비 우선 탐색/ }).last();
  await link.scrollIntoViewIfNeeded();
  const place = await page.evaluate(() => window.scrollY);
  await link.click();
  await expect(page).toHaveURL('/algorithms/bfs');
  // The alpaca made room for it, and nothing else moved
  expect(Math.abs((await name.boundingBox())!.x - x)).toBeLessThanOrEqual(1);
  // Headings looked up on the way are no pages
  for (const id of await page.locator('.wiki-body h2[id]').evaluateAll((all) => all.slice(0, 2).map((it) => it.id))) await page.evaluate((to) => void (window.location.hash = to), id);
  const tells = await page.evaluate(() => 'navigation' in window);
  await back.click();
  await expect(page).toHaveURL('/algorithms');
  if (tells) await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(place - 60);
  await back.click();
  await expect(page).toHaveURL('/');
  // Straight from a search engine or a shared link
  const fresh = await page.context().newPage();
  await fresh.goto('/algorithms/bfs');
  await fresh.getByRole('link', { name: '뒤로 가기' }).click();
  await expect(fresh).toHaveURL('/algorithms');
});

test('the bar of the installed app keeps its colour from page to page @phone @safari', async ({ page }) => {
  await page.goto('/');
  // Every colour a browser could find on the way, also for less than a frame
  await page.evaluate(() => {
    const seen: string[] = [];
    const look = () => {
      const now = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content ?? 'none';
      if (seen.at(-1) !== now) seen.push(now);
    };
    for (const name of ['appendChild', 'insertBefore', 'removeChild', 'replaceChild'] as const) {
      const real = Node.prototype[name] as (...all: unknown[]) => unknown;
      Object.assign(Node.prototype, { [name](this: Node, ...all: unknown[]) { const result = real.apply(this, all); look(); return result; } });
    }
    look();
    Object.assign(window, { seen });
  });
  await page.locator('.wiki-topic-card', { hasText: '알고리즘' }).first().click();
  await expect(page).toHaveURL('/algorithms');
  await page.locator('.wiki-main').getByRole('link', { name: /너비 우선 탐색/ }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: '너비 우선 탐색' })).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { seen: string[] }).seen)).toEqual(['#ffffff']);
});

test('the back gesture of Android closes the open sheet, not the page @phone', async ({ page }) => {
  // The browser asks whoever watches; here the test asks in its place
  await page.addInitScript(() => {
    const Real = (window as unknown as { CloseWatcher: new () => { requestClose: () => void } }).CloseWatcher;
    Object.assign(window, { CloseWatcher: class extends Real { constructor() { super(); Object.assign(window, { asked: this }); } } });
  });
  await page.goto('/algorithms/bfs');
  await page.getByRole('button', { name: '메모', exact: true }).click();
  await expect(page.getByRole('dialog', { name: '메모' })).toBeVisible();
  await page.evaluate(() => (window as unknown as { asked: { requestClose: () => void } }).asked.requestClose());
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page).toHaveURL('/algorithms/bfs');
});

test('a page that moved to another topic opens at its new address and keeps the mark', async ({ page }) => {
  const [from, to] = Object.entries(JSON.parse(readFileSync('content/moved.json', 'utf8')) as Record<string, string>)[0];
  await page.goto('/');
  await page.evaluate((id) => localStorage.setItem('mansoo-wiki.journal', JSON.stringify({ pages: { [id]: { marks: [{ id: '1', at: '2026-12-25T00:00:00.000Z', hash: '', comment: '' }], note: null } } })), from);
  await page.goto(`/${from}`);
  await expect(page).toHaveURL(`/${to}`);
  await expect(page.locator('.wiki-bar__read')).toHaveClass(/has/);
});

test('"이해했어요", its comment and the note stay in this browser only @phone @safari', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (r) => r.method() !== 'GET' && sent.push(r.url()));
  await page.goto('/algorithms/bfs');
  await page.getByRole('button', { name: '이해했어요' }).click();
  await page.locator('.wiki-journey textarea').fill('겹겹이 퍼진다');
  await page.locator('.wiki-journey__compose .primary').click();
  await expect(page.locator('.wiki-bar__read')).toHaveClass(/has/);
  await page.locator('.wiki-bar').getByRole('button', { name: '메모' }).click();
  await page.locator('.wiki-sheet-form textarea').fill('큐는 먼저 온 순서');
  await page.locator('.wiki-sheet-form .primary').click();

  await page.reload();
  await page.locator('.wiki-bar__read').click();
  await expect(page.locator('.wiki-journey__comment')).toHaveText('겹겹이 퍼진다');
  await page.keyboard.press('Escape');
  const journal = await stored(page, 'journal');
  expect(journal.pages['algorithms/bfs']).toMatchObject({ marks: [{ comment: '겹겹이 퍼진다' }], note: { body: '큐는 먼저 온 순서' } });
  expect(sent).toEqual([]);

  await page.goto('/');
  await expect(page.locator('.wiki-stat').nth(1)).toContainText('1');
  await expect(page.locator('.wiki-stat').nth(2)).toContainText('1');
  await page.goto('/algorithms/bfs');
  await page.locator('.wiki-bar__status button').click();
  await expect(page.locator('.wiki-bar__read')).not.toHaveClass(/has/);
});

test('what is typed in a note survives a search over it and a closed sheet @phone', async ({ page }) => {
  await page.goto('/algorithms/bfs');
  const open = page.locator('.wiki-bar').getByRole('button', { name: '메모' });
  const note = page.getByRole('dialog', { name: '메모' }).getByRole('textbox');
  await open.click();
  await note.fill('아직 저장하지 않은 글');
  await page.keyboard.press('Control+k');
  const words = page.locator('dialog.wiki-search input');
  await words.fill('큐');
  await expect(page.locator('.wiki-results a').first()).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(page.locator('.wiki-results a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(words).toHaveCount(0);
  await expect(note).toHaveValue('아직 저장하지 않은 글');
  await page.keyboard.press('Escape');
  await expect(note).toHaveCount(0);
  await open.click();
  await expect(note).toHaveValue('아직 저장하지 않은 글');
});

test('the contents drawer of a phone has the keyboard until it closes @phone', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'a wide page shows the contents beside the text');
  await page.goto('/algorithms/bfs');
  const open = page.locator('.wiki-bar__toc');
  await open.click();
  const contents = page.getByRole('dialog', { name: 'Wiki 목차' });
  await expect(contents.locator('.wiki-tree__close')).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  expect(await contents.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  // The list of topics inside it closes first, alone.
  await contents.locator('.wiki-tree__switch').click();
  await expect(contents.locator('.wiki-topic-list')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(contents.locator('.wiki-topic-list')).toHaveCount(0);
  await expect(contents).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(contents).toHaveCount(0);
  await expect(open).toBeFocused();
});

test('a mark made in one tab shows in another', async ({ context, page }) => {
  await page.goto('/algorithms/bfs');
  const other = await context.newPage();
  await other.route(/^https:\/\//, (route) => route.fulfill({ status: 200, body: '' }));
  await other.goto('/algorithms/bfs');
  await page.getByRole('button', { name: '이해했어요' }).click();
  await page.locator('.wiki-journey__compose .primary').click();
  await expect(other.locator('.wiki-bar__read')).toHaveClass(/has/);
});

test('a newer version is told to whoever comes back to a page, clear of the bar, and waits for unsaved words @phone @safari', async ({ page }) => {
  let version = JSON.parse(readFileSync('package.json', 'utf8')).version as string;
  const live = await (await page.request.get('/api/version')).json();
  expect(live).toEqual({ version });
  let asked = 0;
  await page.route('**/api/version', (route) => {
    asked += 1;
    return route.fulfill({ json: { version } });
  });
  await page.clock.install();
  await page.goto('/algorithms/bfs');
  const card = page.locator('.wiki-news__card');
  const comeBack = async (after: string) => {
    await page.clock.fastForward(after);
    await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  };
  // Opening the sheet proves that React has started, and what is typed there is not saved yet
  await page.locator('.wiki-bar').getByRole('button', { name: '메모' }).click();
  await page.locator('.wiki-sheet-form textarea').fill('큐는 먼저 온 순서');
  await page.keyboard.press('Escape');
  await comeBack('05:00');
  expect(asked).toBe(0);
  await comeBack('05:01');
  await expect.poll(() => asked).toBe(1);
  await expect(card).toHaveCount(0);

  version = '99.0.0';
  await comeBack('10:01');
  await expect.poll(() => asked).toBe(2);
  await expect(card).toHaveCount(0);
  await page.locator('.wiki-bar').getByRole('button', { name: '메모' }).click();
  await page.locator('.wiki-sheet-form .primary').click();
  await expect(card).toContainText('새 버전이 나왔어요');

  // Above the bar and above what the bar says, inside the screen
  await page.locator('.wiki-bar__read').click();
  await page.locator('.wiki-journey__compose .primary').click();
  await expect(page.locator('.wiki-bar__status')).toBeVisible();
  const [news, status] = [(await card.boundingBox())!, (await page.locator('.wiki-bar__status').boundingBox())!];
  expect(news.y + news.height).toBeLessThanOrEqual(status.y);
  await noSideScroll(page);

  // Put off: quiet for this version, also on the next page. The version after it is told again
  await card.getByRole('button', { name: '나중에' }).click();
  await comeBack('10:01');
  await expect.poll(() => asked).toBe(3);
  await expect(card).toHaveCount(0);
  version = '99.0.1';
  await comeBack('10:01');
  await expect(card).toBeVisible();
  await Promise.all([page.waitForEvent('load'), card.getByRole('button', { name: '새로고침' }).click()]);
  await expect(card).toHaveCount(0);
  await expect(page).toHaveURL(/\/algorithms\/bfs$/);
});

test('the installed wiki keeps the number of its look to itself, and an app with an old icon is told once @phone @safari', async ({ page, request }) => {
  const safari = test.info().project.name === 'safari';
  const { id, start_url } = await (await request.get('/manifest.webmanifest')).json();
  expect([id, start_url]).toEqual(['/', expect.stringMatching(/^\/\?app=\d+$/)]);
  // As if the wiki had been put on the home screen of this phone
  await page.addInitScript((safari) => {
    const real = window.matchMedia.bind(window);
    window.matchMedia = (query) => (query === '(display-mode: standalone)' ? ({ matches: true } as MediaQueryList) : real(query));
    if (safari) Object.defineProperty(navigator, 'standalone', { value: true });
  }, safari);
  const card = page.locator('.wiki-news__card');
  await page.goto(start_url);
  await openSearch(page);
  await page.keyboard.press('Escape');
  expect(new URL(page.url()).search).toBe('');
  expect(`/?app=${await stored(page, 'look')}`).toBe(start_url);
  await expect(card).toHaveCount(0);
  if (test.info().project.name === 'desktop') return; // a computer tells its reader itself

  await page.evaluate(() => localStorage.setItem('mansoo-wiki.look', '0'));
  await page.goto('/algorithms/bfs');
  await expect(card).toContainText(safari ? '메모와 내려받은 문서도 지워져요' : '저절로 바뀌어요');
  await expect(card.locator('p span')).toBeVisible();
  const [news, bar] = [(await card.boundingBox())!, (await page.locator('.wiki-bar').boundingBox())!];
  expect(news.y + news.height).toBeLessThanOrEqual(bar.y);
  await noSideScroll(page);
  await card.getByRole('button', { name: '알겠어요' }).click();
  await expect(card).toHaveCount(0);
  await page.reload();
  await openSearch(page);
  await expect(card).toHaveCount(0);
});

test('the tools carry their names from a tablet on, clear of the path, and the download window is whole @safari', async ({ page }) => {
  await page.goto('/tax');
  const tools = page.locator('.wiki-fab'), path = page.locator('.wiki-crumbs > span').last();
  const names = { ko: ['목차', '내려받기', '검색', '설정'], en: ['Contents', 'Download', 'Search', 'Settings'] };
  for (const lang of ['ko', 'en'] as const) {
    await page.evaluate((chosen) => localStorage.setItem('mansoo-wiki.view', JSON.stringify({ lang: chosen })), lang);
    await page.reload();
    for (const width of [320, 412, 600, 683, 744, 820, 1024, 1194]) {
      await page.setViewportSize({ width, height: 700 });
      const at = `${lang} ${width}`;
      for (const name of names[lang]) {
        const text = tools.getByText(name, { exact: true });
        // From 1024 on the contents stand beside the page, without a tool.
        if (width < 600 || (width >= 1024 && name === names[lang][0])) await expect(text, at).toBeHidden();
        else await expect(text, at).toBeVisible();
      }
      await noSideScroll(page);
      const bar = (await tools.getByRole('toolbar').boundingBox())!, last = (await path.boundingBox())!;
      expect(bar.x, at).toBeGreaterThanOrEqual(last.x + last.width);
      await tools.getByRole('button', { name: names[lang][1], exact: true }).click();
      const box = (await page.locator('.wiki-downloads').boundingBox())!;
      expect(box.x, at).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, at).toBeLessThanOrEqual(width);
      expect(box.y, at).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height, at).toBeLessThanOrEqual(700.5);
      await page.keyboard.press('Escape');
    }
  }
});

test('language: the choice turns the whole wiki, and is remembered', async ({ page }) => {
  await page.goto('/algorithms/bfs');
  await (await openLanguages(page)).getByRole('button', { name: 'English' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Breadth-First Search/i);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Breadth-First Search/i);
  await expect(page.locator('html')).not.toHaveAttribute('data-wait-lang');
});

test('the language tool also shows the page as Markdown, in its place @phone @safari', async ({ page, context, request }) => {
  const shown = page.locator('.wiki-plain pre'), own = page.locator('.wiki-main__inner > :not(.wiki-plain, .wiki-crumbs)').first();
  const top = () => page.evaluate(() => window.scrollY);
  for (const [path, plain] of [['/algorithms/bfs', '/algorithms/bfs.md'], ['/algorithms', '/algorithms.md'], ['/', '/llms.txt']]) {
    await page.goto(path);
    const languages = await openLanguages(page), rows = languages.locator('.ui-popover__row');
    await expect(rows).toHaveText(['한국어', 'English', 'AI (Markdown)']);
    await expect(languages.locator('[aria-current]')).toHaveText('한국어');
    // One column: a button puts what is in it in the middle unless told otherwise, a link does not.
    expect(new Set(await rows.locator('svg').evaluateAll((all) => all.map((it) => Math.round(it.getBoundingClientRect().left)))).size).toBe(1);
    await page.keyboard.press('Escape');
    await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
    await page.waitForTimeout(200);
    const at = await top(), text = await (await request.get(plain)).text();
    await (await openLanguages(page)).getByRole('link', { name: 'Markdown' }).click();
    await expect(shown).toBeVisible();
    await expect(languages).toHaveCount(0);
    expect(await shown.textContent()).toBe(text);
    await expect(own).toBeHidden();
    await expect(page).toHaveURL(path);
    expect(context.pages()).toHaveLength(1);
    expect(await top()).toBe(0);
    await noSideScroll(page);
    // The browser's back leads to the page again, to the place where one was.
    await page.goBack();
    await expect(shown).toHaveCount(0);
    await expect(own).toBeVisible();
    await expect.poll(async () => Math.abs((await top()) - at)).toBeLessThan(3);
    // So does the language it is in. A reload keeps the Markdown.
    await (await openLanguages(page)).getByRole('link', { name: 'Markdown' }).click();
    await expect(shown).toBeVisible();
    await page.reload();
    await expect(shown).toBeVisible();
    await expect((await openLanguages(page)).locator('[aria-current]')).toHaveText('AI (Markdown)');
    await languages.getByRole('button', { name: '한국어' }).click();
    await expect(shown).toHaveCount(0);
    await expect(own).toBeVisible();
    await expect(page).toHaveURL(path);
  }
  // The other language is chosen from there, too.
  await (await openLanguages(page)).getByRole('link', { name: 'Markdown' }).click();
  await expect(shown).toBeVisible();
  await (await openLanguages(page)).getByRole('button', { name: 'English' }).click();
  await expect(shown).toHaveCount(0);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await (await openLanguages(page)).getByRole('button', { name: '한국어' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko');
  // The form follows the language, and a screen that is no page of the wiki has only the languages.
  await page.goto('/cs/process-thread');
  await (await openLanguages(page)).getByRole('button', { name: 'English' }).click();
  await expect((await openLanguages(page)).getByRole('link', { name: 'Markdown' })).toHaveAttribute('href', '/cs/process-thread.en.md');
  await page.goto('/search');
  await expect((await openLanguages(page)).locator('.ui-popover__row')).toHaveText(['한국어', 'English']);
});

test.describe('an English browser', () => {
  test.use({ locale: 'en-US' });
  test('starts in English and never shows Korean first', async ({ page }) => {
    await page.addInitScript(() => {
      const seen: string[] = ((window as unknown as { seen: string[] }).seen = []);
      const look = () => {
        const h1 = document.querySelector('.wiki-hero h1');
        if (h1 && getComputedStyle(h1).visibility === 'visible') seen.push(h1.textContent ?? '');
        requestAnimationFrame(look);
      };
      requestAnimationFrame(look);
    });
    await page.goto('/algorithms/bfs');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Breadth-First Search/i);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => (window as unknown as { seen: string[] }).seen.filter((t) => /[가-힣]/.test(t)))).toEqual([]);
  });
});

test('the text size panel fits its content, and the page behind it keeps scrolling', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('.ui-scale-trigger');
  const panel = page.locator('.ui-scale-popover');
  await expect(async () => {
    await button.click();
    await expect(panel).toBeVisible({ timeout: 500 });
  }).toPass({ timeout: 10_000 });
  for (const step of ['글자 크게', '100%로 되돌리기']) {
    await panel.getByRole('button', { name: step }).click();
    await expect(panel.locator('output')).toHaveText(step === '글자 크게' ? '110%' : '100%');
    const { outside, over, left, right } = await panel.evaluate((dialog) => {
      const box = dialog.getBoundingClientRect();
      const inner = Array.from(dialog.querySelectorAll('.ui-stepper, .ui-scale-panel__steps, .ui-scale-panel__foot > *'), (e) => e.getBoundingClientRect());
      return { outside: Math.max(0, box.right - document.documentElement.clientWidth), over: dialog.scrollWidth - dialog.clientWidth, left: Math.min(...inner.map((r) => r.left)) - box.left, right: box.right - Math.max(...inner.map((r) => r.right)) };
    });
    expect(outside).toBe(0);
    expect(over).toBe(0);
    expect(left).toBeGreaterThanOrEqual(12);
    expect(right).toBeGreaterThanOrEqual(12);
  }
  expect(await page.evaluate(() => getComputedStyle(document.body).overflowY)).not.toBe('hidden');
  await page.mouse.move(400, 600);
  await page.mouse.wheel(0, 500);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(300);
  const gap = async () => (await panel.boundingBox())!.y - ((await button.boundingBox())!.y + (await button.boundingBox())!.height);
  await expect.poll(gap).toBeGreaterThanOrEqual(0);
  expect(await gap()).toBeLessThan(12);
});

test('search finds a page by title and body, and its page survives reload and back @phone @safari', async ({ page }) => {
  await page.goto('/');
  let words = await openSearch(page);
  await words.fill('다익스트라');
  await expect(page.locator('dialog, [role=dialog]').getByText('다익스트라').first()).toBeVisible();
  await words.fill('호수');
  await words.press('Enter');
  const summary = page.locator('.wiki-main .wiki-summary');
  const lake = page.locator('.wiki-main').getByRole('link', { name: /너비 우선 탐색/ }).first();
  await expect(summary).toHaveText('“호수”');
  await expect(lake).toBeVisible();
  await page.reload();
  await expect(summary).toHaveText('“호수”');
  await expect(lake).toBeVisible();
  words = await openSearch(page);
  await words.fill('없는말없는말');
  await words.press('Enter');
  await expect(page.locator('.wiki-main .alpaca')).toBeVisible();
  await page.goBack();
  await expect(summary).toHaveText('“호수”');
  await expect(lake).toBeVisible();
});

test('search words never appear in an address, which is what monitoring records @safari', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => asked.push(r.url()));
  await page.goto('/');
  const words = await openSearch(page);
  await words.fill('zebra');
  await expect.poll(() => asked.filter((u) => u.includes('/api/search')).length).toBeGreaterThan(0);
  await words.press('Enter');
  await expect(page.locator('.wiki-main .wiki-summary')).toHaveText('“zebra”');
  await page.reload();
  await expect(page.locator('.wiki-main .wiki-summary')).toHaveText('“zebra”');
  await page.goto('/algorithms/bfs');
  // What a script on the page can read: its address, where it came from, and the address of every request it made
  const seen = await page.evaluate(() => [location.href, document.referrer, ...performance.getEntries().map((e) => e.name)]);
  expect([...asked, ...seen].filter((u) => u.includes('zebra'))).toEqual([]);
});

test('a figure steps forward by hand and reaches the last step @phone', async ({ page }) => {
  await page.goto('/algorithms/bfs');
  const figure = page.locator('.wiki-sketch').first();
  await figure.scrollIntoViewIfNeeded();
  const before = await figure.innerHTML();
  await figure.locator('.wiki-sketch__ctrl .primary').click();
  await expect.poll(() => figure.innerHTML()).not.toBe(before);
});

test('text size changes at once, survives a reload and causes no jump @phone', async ({ page }) => {
  await page.goto('/algorithms/bfs');
  await page.locator('.ui-scale-trigger').click();
  await page.locator('.ui-scale-panel .ui-stepper button').last().click();
  const scale = Number(await page.evaluate(() => localStorage.getItem('mansoo-wiki.scale')));
  expect(scale).toBeGreaterThan(1);
  await page.reload({ waitUntil: 'commit' });
  await page.waitForFunction(() => document.querySelector('.wiki-hero h1'));
  const applied = () => page.evaluate(() => document.documentElement.style.zoom || document.querySelector<HTMLMetaElement>('meta[name=viewport]')!.content);
  const first = await applied();
  await page.waitForLoadState('networkidle');
  expect(await applied()).toBe(first);
  await noSideScroll(page);
});

/** Where every part of the page is, except what the reader's own marks fill in. */
const places = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll('.site-bar *, .wiki *'))
      .filter((el) => (el.tagName === 'svg' || !el.closest('svg')) && !el.closest('.wiki-progress, .wiki-home-stats, .wiki-shelf__row, .wiki-tree__read, .wiki-tree__unread, .wiki-bar__read, .wiki-bar__status'))
      .map((el) => [el, el.getBoundingClientRect()] as const)
      .filter(([, box]) => box.width && box.height)
      .map(([el, box]) => `${el.tagName} ${[box.x, box.y, box.width, box.height].map(Math.round).join(' ')}`),
  );
/** Opens a page in its reading font. On a slow computer the font may come late, and then that page keeps the usual one (tested below). */
const openInItsFont = (page: Page, url: string) =>
  expect(async () => {
    await page.goto(url);
    await expect(page.locator('html')).not.toHaveAttribute('data-wait-font');
    expect(await page.locator('html').getAttribute('data-font-late')).toBeNull();
  }).toPass();
const JOURNAL = { pages: { 'algorithms/bfs': { marks: [{ id: '1', at: '2026-01-01T00:00:00Z', hash: 'x', comment: '' }], note: { body: 'n', updatedAt: '2026-01-01T00:00:00Z' } } } };
const READERS = {
  'a first visit': { locale: 'ko-KR', keep: {} },
  'an English browser': { locale: 'en-US', keep: {} },
  'marks, a serif font and hand-drawn figures': { locale: 'ko-KR', keep: { view: { lang: 'ko', font: 'serif', figure: 'hand' }, journal: JOURNAL, recent: ['algorithms/bfs'] } },
};
for (const [who, { locale, keep }] of Object.entries(READERS))
  test(`a page opens finished and nothing moves afterwards: ${who} @phone`, async ({ browser, contextOptions, baseURL }) => {
    test.slow();
    const context = await browser.newContext({ ...contextOptions, locale, extraHTTPHeaders: undefined });
    await context.route(/^https:\/\//, (route) => route.abort());
    await context.addInitScript((kept) => {
      for (const [key, value] of Object.entries(kept)) localStorage.setItem(`mansoo-wiki.${key}`, JSON.stringify(value));
      const moved: string[] = [];
      Object.assign(window, { moved });
      new PerformanceObserver((list) => list.getEntries().forEach((e) => moved.push(JSON.stringify(e)))).observe({ type: 'layout-shift', buffered: true });
    }, keep);
    const [first, whole] = [await context.newPage(), await context.newPage()];
    await first.route(/\/_next\/static\/.*\.js/, (route) => route.abort()); // the page before React has done anything
    for (const path of ['/', '/algorithms', '/algorithms/bfs', '/cs/process-thread']) {
      for (const page of [first, whole]) await openInItsFont(page, baseURL + path);
      await expect(whole.locator('html')).not.toHaveAttribute('data-wait-mine');
      expect(await places(first), path).toEqual(await places(whole));
      expect(await whole.evaluate(() => (window as unknown as { moved: string[] }).moved), path).toEqual([]);
    }
    await context.close();
  });

// A page is painted while it is still coming in. Cut between the picture and the word of a button, one would push the other.
test('a page that comes in two pieces is shown when it is whole @phone', async ({ page, baseURL }) => {
  const slow = createServer(async (request, response) => {
    const answer = await fetch(baseURL + request.url!, { headers: { 'accept-language': 'ko-KR' } });
    const body = Buffer.from(await answer.arrayBuffer());
    response.writeHead(answer.status, { 'content-type': answer.headers.get('content-type') ?? '' });
    const cut = body.indexOf('<span>메모</span>');
    if (request.url === '/cs/process-thread') {
      response.write(body.subarray(0, cut));
      await new Promise((done) => setTimeout(done, 600));
      response.end(body.subarray(cut));
    } else response.end(body);
  });
  await new Promise<void>((done) => slow.listen(0, done));
  await page.addInitScript(() => {
    const moved: string[] = [];
    Object.assign(window, { moved });
    new PerformanceObserver((list) => list.getEntries().forEach((e) => moved.push(JSON.stringify(e)))).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto(`http://localhost:${(slow.address() as AddressInfo).port}/cs/process-thread`);
  await expect(page.locator('.wiki-bar').getByText('메모')).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { moved: string[] }).moved)).toEqual([]);
  slow.closeAllConnections();
  slow.close();
});

test('a page comes in the language of the cookie, else of the browser, and an English file has no address of its own', async ({ request }) => {
  const title = async (path: string, headers: Record<string, string>) => (await (await request.get(path, { headers })).text()).match(/<title>([^<]*)/)?.[1];
  const [ko, en] = ['프로세스와 스레드 · Mansoo Wiki', 'Processes and threads · Mansoo Wiki'];
  expect(await title('/cs/process-thread', { 'accept-language': 'ko-KR,ko;q=0.9,en;q=0.8' })).toBe(ko);
  expect(await title('/cs/process-thread', { 'accept-language': 'en-US,en;q=0.9' })).toBe(en);
  expect(await title('/cs/process-thread', { 'accept-language': 'en-US', cookie: 'wiki-lang=ko' })).toBe(ko);
  expect(await title('/cs/process-thread', { 'accept-language': 'ko', cookie: 'wiki-lang=en' })).toBe(en);
  const direct = await request.get('/en/cs/process-thread', { maxRedirects: 0 });
  expect([direct.status(), direct.headers().location]).toEqual([308, '/cs/process-thread']);
});

test('who asks for Markdown gets the page as Markdown at the same address, and a browser never does', async ({ page, request }) => {
  const get = async (path: string, headers: Record<string, string> = {}) => {
    const answer = await request.get(path, { headers, maxRedirects: 0 });
    return { status: answer.status(), type: answer.headers()['content-type'].split(';')[0], hidden: answer.headers()['x-robots-tag'], text: await answer.text() };
  };
  const [KO, EN] = [/^# 너비 우선 탐색/m, /^# Breadth-first search/m];
  const plain = { accept: 'text/markdown, text/html, */*' };
  for (const [path, headers, title] of [
    ['/algorithms/bfs.md', {}, KO], ['/algorithms/bfs.md', { 'accept-language': 'en' }, KO], ['/algorithms/bfs.en.md', {}, EN],
    ['/algorithms/bfs', plain, KO], ['/algorithms/bfs', { ...plain, 'accept-language': 'en-US,en;q=0.9' }, EN], ['/algorithms/bfs', { ...plain, cookie: 'wiki-lang=en' }, EN],
    ['/algorithms.en.md', {}, /^# Algorithms/m], ['/algorithms', plain, /^# 알고리즘/m],
  ] as const) {
    const answer = await get(path, { 'accept-language': 'ko', ...headers });
    expect(answer, `${path} ${JSON.stringify(headers)}`).toMatchObject({ status: 200, type: 'text/markdown' });
    expect(answer.text).toMatch(title);
    // Search engines are to show the page, not this
    if (path.endsWith('.md')) expect(answer.hidden).toBe('noindex');
  }
  for (const [path, headers] of [['/llms.txt', {}], ['/', plain]] as const) expect((await get(path, headers)).text).toMatch(/^# Mansoo Wiki\n/);
  // Who names HTML first gets the page, and what is not there is not there in this form either
  expect((await get('/algorithms/bfs', { accept: 'text/html,*/*;q=0.8,text/markdown;q=0.5' })).type).toBe('text/html');
  for (const path of ['/algorithms/nope', '/algorithms/nope.md', '/nope.md']) expect((await get(path, plain)).status, path).toBe(404);
  await page.goto('/algorithms/bfs');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('link[rel=alternate][type="text/markdown"]')).toHaveAttribute('href', /\/algorithms\/bfs\.md$/);
});

test('a reading font that comes late is used from the next page on, so no line breaks anew', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('mansoo-wiki.view', JSON.stringify({ lang: 'ko', font: 'serif', figure: 'lecture' })));
  const font = () => page.locator('.wiki-main').evaluate((el) => getComputedStyle(el).fontFamily);
  let hold = true;
  await page.route('**/fonts/nanum-myeongjo-*/font.css', async (route) => {
    while (hold) await new Promise((done) => setTimeout(done, 50));
    await route.continue();
  });
  await page.goto('/algorithms/bfs', { waitUntil: 'commit' });
  await expect(page.locator('html')).toHaveAttribute('data-font-late', '');
  expect(await font()).not.toContain('Myeongjo');
  hold = false;
  await page.waitForLoadState('load');
  expect(await font()).not.toContain('Myeongjo');
  await page.getByRole('link', { name: 'Wiki', exact: true }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-font-late');
  expect(await font()).toContain('Myeongjo');
});

test('a wrong address gets the alpaca and a way home', async ({ page }) => {
  const response = await page.goto('/algorithms/none');
  expect(response?.status()).toBe(404);
  await expect(page.locator('.wiki-missing .alpaca')).toBeVisible();
  await page.locator('.wiki-missing .not-found-page__home').click();
  await expect(page).toHaveURL('/');
});

test('GA4 and JENNIFER Front load, and a page view carries the path only', async ({ page, outside }) => {
  await page.goto('/search?s=비밀');
  await page.locator('.site-bar__home').click();
  await expect(page).toHaveURL('/');
  await expect.poll(() => outside.length).toBeGreaterThanOrEqual(2);
  expect(outside).toContain('https://www.googletagmanager.com/gtag/js?id=G-TEST000000');
  expect(outside).toContain('https://d-collect.jennifersoft.com/0123abcd/demian.js');
  const data = await page.evaluate(() => {
    const w = window as unknown as { dataLayer: IArguments[]; dmnaid: string };
    return { id: w.dmnaid, calls: w.dataLayer.map((a) => Array.from(a)).filter((a) => a[0] !== 'js') };
  });
  expect(data.id).toBe('0123abcd');
  const origin = new URL(page.url()).origin;
  expect(data.calls.filter((a) => a[0] === 'event')).toEqual([
    ['event', 'page_view', { page_location: `${origin}/search` }],
    ['event', 'page_view', { page_location: `${origin}/` }],
  ]);
  expect(decodeURIComponent(JSON.stringify(data.calls))).not.toContain('비밀');
});

/** What has been counted so far, besides page views: nothing, until the page's scripts have started. */
const counted = (page: Page) =>
  page.evaluate(() =>
    ((window as unknown as { dataLayer?: IArguments[] }).dataLayer ?? [])
      .map((call) => Array.from(call) as [string, unknown])
      .filter(([command, name]) => command === 'event' && name !== 'page_view')
      .map((call) => call.slice(1)),
  );

test('reading to the end and finishing a figure count once for each page, and a mark counts without its comment', async ({ page }) => {
  await page.goto('/algorithms/bfs');
  for (const slug of ['bfs', 'dfs']) {
    await expect(page).toHaveURL(`/algorithms/${slug}`);
    const before = (await counted(page)).length;
    const next = page.locator('.wiki-sketch').first().locator('.wiki-sketch__ctrl .primary');
    for (let round = 0; round < 2; round++) {
      while (await next.isEnabled()) await next.click();
      await page.locator('.wiki-sketch').first().getByRole('button', { name: '처음부터' }).click();
    }
    expect((await counted(page)).slice(before)).toEqual([['figure_finished']]);
    await page.locator('.wiki-pager').scrollIntoViewIfNeeded();
    await page.locator('.wiki-body > :last-child').scrollIntoViewIfNeeded();
    await expect.poll(async () => (await counted(page)).slice(before)).toEqual([['figure_finished'], ['read_to_end']]);
    await page.locator('.wiki-bar__read').click();
    await page.getByRole('textbox').fill('비밀');
    await page.locator('.wiki-journey__compose .primary').click();
    await expect(page.locator('.wiki-bar__status')).toBeVisible();
    expect((await counted(page)).slice(before + 2)).toEqual([['understood']]);
    if (slug === 'bfs') await page.locator('.wiki-pager__next').click();
  }
  expect(await page.evaluate(() => JSON.stringify((window as unknown as { dataLayer: IArguments[] }).dataLayer.map((call) => Array.from(call))))).not.toContain('비밀');
});

test('PDF downloads under the page title', async ({ page }) => {
  await page.goto('/algorithms/bfs');
  const downloads = await openDownloads(page);
  const download = page.waitForEvent('download');
  await downloads.getByRole('button', { name: 'PDF 받기', exact: true }).click();
  expect((await download).suggestedFilename()).toBe('너비 우선 탐색.pdf');
  expect(await counted(page)).toContainEqual(['pdf_downloaded']);
});

test('a PDF has one address: any other spelling is refused before a browser starts', async ({ request }) => {
  for (const address of ['%63s/ip-port-cidr/ko-lecture', 'cs/ip-port-cid%72/ko-lecture', 'cs/ip-port-cidr/ko-lectur%65', 'cs/ip-port-cidr/ko-lecture?x=1', 'cs/nope/ko-lecture', 'cs/ip-port-cidr/fr-lecture'])
    expect((await request.get(`/api/pdf/${address}`)).status(), address).toBe(404);
});

test('the PDF layout draws every letter with a font from this site', async ({ page }) => {
  // The computer that makes the PDF has almost no fonts, so one borrowed from this one would vanish there.
  const cdp = await page.context().newCDPSession(page);
  for (const at of ['algorithms/bfs/ko-lecture', 'cs/oauth-oidc/ko-lecture', 'physics/quantities-units-vectors/ko-hand', 'algorithms/bfs/en-hand']) {
    await page.goto('about:blank');
    await page.goto(`/print#${at}`);
    await page.locator('html[data-print=ready]').waitFor({ state: 'attached' });
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
    const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '.wiki-print, .wiki-print *' });
    const borrowed = new Set<string>();
    for (const nodeId of nodeIds) for (const font of (await cdp.send('CSS.getPlatformFontsForNode', { nodeId })).fonts) if (!font.isCustomFont) borrowed.add(font.familyName);
    expect([...borrowed], at).toEqual([]);
  }
});

test('a range such as 0~1023 is not struck out', async ({ page }) => {
  await page.goto('/cs/ip-port-cidr');
  await expect(page.locator('.wiki-body')).toContainText('0~1023');
  await expect(page.locator('.wiki-body del')).toHaveCount(0);
});

test.describe('without a network', () => {
  test.use({ serviceWorkers: 'allow' });
  test('saved topics open, unsaved ones say so', async ({ page, context }) => {
    await page.goto('/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await (await openDownloads(page)).getByRole('button', { name: /^골라 받기/ }).click();
    const panel = page.locator('.wiki-offline');
    await expect(panel.getByText('아직 받아 둔 문서가 없어요')).toBeVisible();
    // One topic, and one page of another, asked for while the topic is still on its way
    await context.route('**/data/{bundles,topics}/fx.json', async (route) => {
      await expect(panel.getByRole('button', { name: '깊이 우선 탐색 지우기', exact: true })).toBeVisible();
      await route.continue();
    }, { times: 1 });
    await panel.getByRole('button', { name: '환율 받기', exact: true }).click();
    await expect(panel.getByRole('button', { name: '환율 받기', exact: true })).toHaveAttribute('aria-disabled', 'true');
    await panel.getByRole('button', { name: /^알고리즘 \d/ }).click();
    await panel.getByRole('button', { name: '깊이 우선 탐색 받기', exact: true }).click();
    await expect(panel.getByRole('button', { name: '깊이 우선 탐색 지우기', exact: true })).toBeVisible();
    await expect(panel.getByText('받아 둔 문서는 최신이에요')).toBeVisible();

    await context.setOffline(true);
    await page.goto('/fx');
    await expect(page.getByRole('heading', { level: 1, name: '환율' })).toBeVisible();
    await expect(page.locator('.wiki-fab__offline')).toBeVisible();
    await page.locator('.wiki-main ol a, .wiki-main li a').first().click();
    await expect(page.locator('.wiki-hero h1')).toBeVisible();
    await expect(page).toHaveURL(/\/fx\/.+/);
    const words = await openSearch(page);
    await words.fill('환율');
    await words.press('Enter');
    await expect(page.locator('.wiki-main .wiki-summary')).toHaveText('“환율”');
    await expect(page.locator('.wiki-main .wiki-results a').first()).toBeVisible();
    await page.goto('/algorithms/dfs');
    await expect(page.getByRole('heading', { level: 1, name: '깊이 우선 탐색' })).toBeVisible();
    await page.goto('/algorithms/bfs');
    await expect(page.locator('.wiki-missing')).toBeVisible();
    await context.setOffline(false);
    await page.goto('/algorithms/bfs');
    await expect(page.getByRole('heading', { level: 1, name: '너비 우선 탐색' })).toBeVisible();
  });

  test('a page and a topic saved from the download button open, and are told apart from the rest', async ({ page, context }) => {
    await page.goto('/algorithms/bfs');
    await page.evaluate(() => navigator.serviceWorker.ready);
    let downloads = await openDownloads(page);
    const saved = (name: string) => downloads.getByRole('button', { name: `${name} 저장됨`, exact: true });
    await downloads.getByRole('button', { name: '너비 우선 탐색 받기', exact: true }).click();
    await expect(saved('너비 우선 탐색')).toBeVisible();
    // One page of a topic is not the topic
    await expect(downloads.getByText(/^알고리즘 · \d+개 중 1개 저장됨/)).toBeVisible();
    await expect(downloads.getByRole('button', { name: '알고리즘 받기', exact: true })).toBeEnabled();
    await page.keyboard.press('Escape');
    await expect(downloads).toHaveCount(0);

    await page.goto('/fx');
    downloads = await openDownloads(page);
    await expect(downloads.getByText('이 문서', { exact: true })).toHaveCount(0);
    await downloads.getByRole('button', { name: '환율 받기', exact: true }).click();
    await expect(saved('환율')).toBeVisible();

    await context.setOffline(true);
    await page.goto('/fx');
    await expect(page.getByRole('heading', { level: 1, name: '환율' })).toBeVisible();
    await page.locator('.wiki-main ol a, .wiki-main li a').first().click();
    await expect(page).toHaveURL(/\/fx\/.+/);
    await expect(page.locator('.wiki-hero h1')).toBeVisible();
    await page.goto('/algorithms/bfs');
    await expect(page.getByRole('heading', { level: 1, name: '너비 우선 탐색' })).toBeVisible();
    await page.goto('/algorithms/dfs');
    await expect(page.locator('.wiki-missing')).toBeVisible();

    await context.setOffline(false);
    await page.goto('/algorithms/bfs');
    downloads = await openDownloads(page);
    await expect(saved('너비 우선 탐색')).toBeVisible();
    await downloads.getByRole('button', { name: '너비 우선 탐색 지우기', exact: true }).click();
    await expect(downloads.getByRole('button', { name: '너비 우선 탐색 받기', exact: true })).toBeVisible();
    // The settings lead to the same pages
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Wiki 설정', exact: true }).click();
    await page.getByRole('button', { name: /^내려받은 문서/ }).click();
    await expect(page.locator('.wiki-offline').getByRole('button', { name: '환율 지우기', exact: true })).toBeEnabled();
  });
});
