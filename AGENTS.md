# For AI assistants (and people in a hurry)

Mansoo Wiki is a static, bilingual wiki that explains one idea at a time, step by step. Documents are Markdown files in `content/`; there is no database and no login. What a reader writes stays in their browser.

Follow the patterns below so that everyone's work, human or not, fits together. Read the linked document before the work it covers.

| Work | Read first |
|---|---|
| Write or change a page | [docs/WRITING.md](docs/WRITING.md) |
| Add a block, a figure or an algorithm; move code | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Change a screen | [docs/DESIGN.md](docs/DESIGN.md) |
| Open a pull request | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Use a Next.js API | `node_modules/next/dist/docs/`, which matches the installed version |

## Commands

```bash
npm run dev            # http://localhost:3000
npm run content:build  # checks every page; lists all problems at once
npm test               # content build and unit tests, a few seconds
npm run verify         # what a deployment must pass, about a minute
npm run test:e2e       # real browsers; run it when a screen changes. A pull request with code must pass both
```

## Rules that must hold

1. **What a reader writes never leaves the browser.** No request carries their journal, comments or notes, and no address carries search words. What is counted, and that is all, is the list in `src/lib/readerEvents.ts`; a new entry also changes what the settings panel and the README tell the reader.
2. **Korean and English change together**, on screen and in documents.
3. **Do not rename a key in `src/lib/storageKeys.ts`** or change the shape of what it holds. Readers have notes there.
4. **Never commit** `.env.local`, `content.private.mjs`, keys or personal details.
5. **Do not edit build output**: `src/generated/`, `public/data/`, `public/md/`, `public/llms.txt`, `public/fonts/nanum-*`.
6. **Work on a branch, and leave `main` to the maintainer.** A merge there goes live by itself. Do not push to it, merge into it or make a release unless the maintainer asked for that. A change to documents alone (`content/`) never raises the version and never gets a release.
7. **Do not loosen a check to get past it.** No skipped or deleted test, no `-u` for a change you did not mean, no lint comment, no `MAY_USE` entry that points up, no shorter `verify`. If a check is wrong, say so and change it on its own.
8. **No new package without a reason** that you give in the pull request: what it saves, and what the reader has to download.

## Where things go

- Imports only go down: `app` → `wiki/screens` → `shell` → `parts` → `blocks` → `figure` → `sketch`, with `reader` → `model` → `sketch` beside them and `ui`, `offline`, `alpaca`, `lib` below ([picture](docs/ARCHITECTURE.md#layers)). Something lower needs something higher? Pass it in as an argument or a prop. Lint and `src/imports.test.ts` fail otherwise; fix the import.
- `src/wiki/sketch/` and `src/wiki/model/` are pure TypeScript that plain Node can run: relative imports **with `.ts`**, no packages, no `enum`, no constructor parameter properties.
- Nothing on a page moves after it has appeared. Work a layout out before drawing, let CSS choose, or keep the place ([how](docs/ARCHITECTURE.md#a-page-opens-finished)).
- Look in `src/ui/` and `src/styles/tokens.css` before making a part, a colour or a size. Anything that opens over the page is a `Drawer`, a `Dialog` or a `Popover`, because they hold the keyboard rules.
- One type, one word list and one helper for one thing. Look before you write a second: `WikiLang` and `WikiFigure` in `sketch/model.ts`, dates in `reader/dates.ts`.
- A file has the name of what it exports. Texts are in single quotes, JSX attributes in double; `npx eslint . --fix` does it. Styles sit in the file of their layer in `src/styles/wiki/`.
- Words on a page itself (`blocks`, `figure`, `sketch`, `model`, `WikiMarkdown`) sit beside their component as `{ ko, en }` and follow the language of the page. Words around it (`screens`, `shell`, the other `parts`) are all in `src/wiki/reader/wikiWords.ts` and follow the language of the reader.
- Tests sit next to the code they test.

## Adding something

Try them in this order. The first ones need no code.

1. **A page** → files in `content/` and a line in `catalog.json`.
2. **A figure on any subject** → `"kind": "frames"` in the page. Most figures here are this kind.
3. **An algorithm** → one file next to `sketch/graph/bfs.ts` or `sketch/array/binarySearch.ts`, one line in the `index.ts` there, one example in `sketch/registry.test.ts`, its name in `docs/WRITING.md`. `npm test` then writes the drawing's hash to a snapshot file: commit it.
4. **A block** → a rule in `model/blockRules.ts`, a view in its own file in `blocks/`, one line in `blocks/views.tsx`, its plain form in `model/wikiMarkdown.ts`, its look in `src/styles/wiki/blocks.css`, an example in `blocks/views.test.tsx`, a row in `docs/WRITING.md`.
5. **A kind of figure** → a `SketchKind` in `sketch/`, one line in `sketch/registry.ts`, examples in `sketch/registry.test.ts`, a section in `docs/WRITING.md`.
6. **A screen or a reading font** → the rows in [How it grows](docs/ARCHITECTURE.md#how-it-grows).

Forget one and the types or `npm test` say which. Two things only your eyes and `npm run test:e2e` see: a block without a style, and the width of a new font's letters.

Two people who each added a figure meet in the snapshot file. Keep either side, run `npm test`, and commit the result.

If you find yourself writing `if (name === "…")` for a block, a kind or an algorithm outside its own file, the registry entry is missing a field. Add the field.

Add an interface or a registry when a second case exists, not before. A single implementation stays a plain function.

## Changing code without changing behaviour

Prove it; do not assume it.

1. Before you start, keep the old output: `npm run content:build`, then copy `public/data/` and `src/generated/` somewhere outside the repository.
2. After the change, the new output is the same, byte for byte, and `npm test` passes **without** `-u`.
3. Run `npm run test:e2e`.
4. Anything a reader could notice goes in a separate pull request.

## Writing documents

- Follow the page order: why, names, start, steps, reason, limits, comparison, check.
- Do not invent facts, numbers, results or sources. Run the example. Open the source and note the date you checked it.
- Write in your own words, for someone meeting the idea for the first time.
- Finish with `npm run content:build`, then look at the page in a browser and step through its figures.

### The form an assistant reads

Every page and topic has a second form, plain Markdown at its address with `.md` behind it, and `/llms.txt` lists the topics. The content build writes all of it from the same files, so never write it by hand. Look at it every time all the same, because a page can be right on the screen and say nothing there:

- Read `public/md/<topic>/<page>.md` and the `.en.md` beside it after every change of a page. What only a colour, a place in the picture or a movement says is missing there: put it into the note of the step or into the text.
- `summary` is the line that says in the list of a topic what a page is about, and the description of a topic is its line in `/llms.txt`. Change them when the page changes its subject.
- A new block or kind of figure needs its plain form (`model/wikiMarkdown.ts`). A new kind of address needs its place in `scripts/build-content.mjs`, in `rewrites` of `next.config.ts` and in `/llms.txt`.
- `npm test` fails for a page that is missing there, a block left as it was, or a link that leads nowhere. It does not see a sentence that makes no sense without its picture. You do.

## Before you say it is done

- [ ] `npm run verify` passes
- [ ] A changed screen was looked at on a phone (412), a foldable or tablet (884) and a desktop (1470), in both languages
- [ ] A page, a block or an address changed? You read what an assistant gets (`public/md/…`, `/llms.txt`) and it says the same, in both languages
- [ ] The document that describes what you changed is up to date
- [ ] You say plainly what you checked and what you did not
