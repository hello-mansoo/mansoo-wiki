# Architecture

Everything a visitor reads is built ahead of time from files in this repository. Everything a visitor writes stays in their browser. Most of the design follows from those two rules.

| Decision | Why |
|---|---|
| Documents are files, not database rows | Visitors cannot edit pages, so a database would only add cost and a way to fail |
| Every page is static HTML, once in Korean and once in English | Fast everywhere, easy to index, nothing to keep running |
| A page opens finished: nothing on it moves afterwards | It should feel like opening a document, not like starting an app |
| Reader records live in `localStorage` | No accounts, and no personal data to look after |
| Only two server functions | Search and PDF cannot be prebuilt cheaply; the CDN keeps their answers |

## From a document to a page

The documents are written in a private wiki. A pull copies them here and leaves out what is private; the build then turns them into what the site reads.

```mermaid
flowchart TB
  source[("Private wiki")] --> pull["<b>npm run content:pull</b><br/>maintainer only, read-only"]
  pull --> content["<b>content/</b><br/>in git"]
  pull -.->|a private word is left| stop1["Stops, writes nothing"]
  content --> build["<b>npm run content:build</b><br/>before every dev and build"]
  build -.->|a page, figure or link is broken| stop2["Stops, lists every problem"]
  build --> tree["<b>src/generated/</b><br/>page tree, search index"]
  build --> data["<b>public/data/</b><br/>JSON per page and topic"]
  build --> md["<b>public/md/ · llms.txt</b><br/>plain Markdown, for assistants"]
  tree --> html["<b>next build</b><br/>static HTML for every page"]
  data --> html
```

`src/generated/`, `public/data/`, `public/md/` and `public/llms.txt` are build output. They are not in git; never edit them by hand.

## What happens on a request

```mermaid
sequenceDiagram
  autonumber
  participant B as Browser
  participant C as Vercel CDN
  participant F as Function
  B->>C: Open a page, with the language cookie if there is one
  C-->>B: The prebuilt Korean or English HTML
  B->>F: POST /api/search, with the words in the body
  F-->>B: Results
  B->>C: /api/pdf/…
  C->>F: Only the first time after a deployment
  F->>C: Headless Chromium opens /print
  F-->>B: A4 PDF, kept by the CDN
```

An address that is not in the page tree is a 404. The PDF function also refuses any unknown page, language, style, query string or respelled address (`%63s` for `cs`) before it starts a browser. So nobody can make it open another site, and each PDF is made once per deployment and region. A firewall rule in Vercel (`Limit the two functions`) also stops an address that calls the PDF and search functions more than 200 times in ten minutes, so one visitor cannot use up the free allowance.

## For assistants

An assistant that opens a page for someone would have to dig the text out of the HTML, and would miss the figures: their steps are worked out in the browser. So the build also writes every topic and page as plain Markdown, where each block is what it says and a figure is a numbered list of its steps (`model/wikiMarkdown.ts`).

| Ask for | Get |
|---|---|
| `/algorithms/bfs.md` · `/algorithms/bfs.en.md` | The page in Korean · in English. A topic the same way: `/algorithms.md` |
| `/algorithms/bfs` with `Accept: text/markdown` | The same file, in the language asked for (cookie, then `Accept-Language`), else in Korean. Browsers name HTML first and get the page |
| `/llms.txt`, or `/` with that header | What this wiki is, and its topics |

- It is a lookup in `next.config.ts`; no function runs.
- The language button fetches the same file and shows it in the place of the page (`reader/plainly.ts`, `parts/Column.tsx`). The address stays that of the page, and a language or the browser's back leads to where the reader was.
- Search engines are told to show the page and not this form of it (`noindex`), and every page names its Markdown in its head. None of this makes a page rank higher. It is for who is already here.
- A new block needs its form in `wikiMarkdown.ts`. Without one it does not compile.

## A page opens finished

What the first paint shows is what stays. A browser test opens pages with React's files blocked, opens them again without, and fails if one element is in another place.

| What could move | How it does not |
|---|---|
| A page that arrives in pieces | It is shown once all of its HTML is here, or after four seconds. Otherwise the article is drawn alone, and jumps when the column beside it arrives |
| Language | Each screen is built twice, in `(ko)/` and `en/`, at one address. `rewrites` in `next.config.ts` picks the file from the cookie, or else from the browser's language. No function runs |
| Figures | The picture is worked out before it is drawn, words and all. The page holds it laid out for a wide and for a narrow column, and the style sheet shows the one that fits |
| Text size, reading font | `src/lib/bootScript.ts` settles them before the first paint. A font that takes too long is used from the next page on |
| The reader's own marks | Only their browser knows them. Their place is kept, blank, until they are there |

So do not measure something in an effect and then change the layout. Work it out beforehand, let CSS do it, or keep its place.

## Layers

```mermaid
flowchart TB
  app["<b>app</b><br/>addresses: which screen, in which language"]
  screens["<b>wiki/screens</b><br/>home · topic · article · search · offline · print"]
  shell["<b>wiki/shell</b><br/>what stays on screen: tools, contents, sheets"]
  parts["<b>wiki/parts</b><br/>pieces that screens share: page text, map, links"]
  blocks["<b>wiki/blocks</b><br/>one file per ::: block"]
  figure["<b>wiki/figure</b><br/>puts a figure on screen"]
  reader["<b>wiki/reader</b><br/>this reader: language, marks, offline copy"]
  model["<b>wiki/model</b><br/>the rules of a page, pure"]
  sketch["<b>wiki/sketch</b><br/>works a figure out, pure"]
  base["<b>ui · alpaca · analytics · offline · lib</b><br/>know nothing about the wiki"]
  app --> screens --> shell --> parts --> blocks --> figure --> sketch
  blocks --> reader --> model --> sketch
  parts --> reader
  parts --> base
  reader --> base
```

**An import may only go down.** So whatever you open, you can understand it by reading downwards, and a new thing is put on top without touching what is below. The exact list is `MAY_USE` in `eslint.config.mjs`: `lib` for everyone, and otherwise only what is used. `npm run lint` says so while you type, also for a folder that is not in the list. `src/imports.test.ts` follows every import to its file, so an unusual spelling does not get past it, and it fails on files that import each other in a circle.

Styles follow the same layers: `src/styles/wiki/` has one file for each of `parts`, `blocks`, `figure`, `shell` and `screens`, `src/styles/ui.css` is for `src/ui`, and colours and sizes come from `src/styles/tokens.css`.

If something lower needs something higher, hand it over as an argument or a prop. `src/ui` gets its words and data that way, so its parts work on any screen.

Two files in `lib` know the wiki by name, where no import can show it. Change them together with what they name:

- `src/lib/bootScript.ts` runs before anything else is loaded. It reads what the wiki keeps in the browser and marks the page for it. `src/lib/bootScript.test.ts` runs it and compares it with what React does later.
- `src/lib/printPdf.ts` opens `/print#…` in a browser and waits for `data-print` from `wiki/screens/WikiPrintView.tsx`.

Two smaller rules live there too:

- **`wiki/sketch` and `wiki/model` are pure.** No packages, no React and no Node APIs, because the content build, the server and the browser all run them.
- **A block does not know the other blocks.** It gets a `render` function for whatever is written inside it.

## How it grows

What changes often has a registry: one list, one file per entry, one type each entry must match. Code that used to ask "which one is it?" in many places asks the registry instead.

```mermaid
flowchart LR
  text["Page text"] --> rules["<b>model/blockRules.ts</b><br/>which blocks exist, and where"]
  rules --> views["<b>blocks/views.tsx</b><br/>what each one looks like"]
  views -->|sketch| kinds["<b>sketch/registry.ts</b><br/>graph · array · frames"]
  kinds --> graphs["<b>sketch/graph/index.ts</b><br/>bfs · dfs · dijkstra"]
  kinds --> arrays["<b>sketch/array/index.ts</b><br/>binary-search · insertion-sort · two-pointers"]
```

Paths are inside `src/wiki/` unless they start with another folder.

| To add | Do this | What catches a mistake |
|---|---|---|
| **A page or topic** | Files in `content/` and a line in `catalog.json`. No code. [Guide](WRITING.md) | The content build |
| **A figure on any subject** | `"kind": "frames"` in the page. No code | The content build |
| **A graph or array algorithm** | One file in `sketch/graph/` or `sketch/array/` that matches `GraphAlgorithm` or `ArrayAlgorithm`, one line in the `index.ts` beside it, one example in `sketch/registry.test.ts`, its name in [Writing](WRITING.md#4-draw-figures). Commit the snapshot file that `npm test` adds to. A graph algorithm is always given a start node | Types, then tests: both languages, wide and narrow, guesses, ids, nothing outside the picture |
| **A kind of figure** | A `SketchKind` (`check` and `build`) in `sketch/`, its spec type and one line in `sketch/registry.ts`, examples in `sketch/registry.test.ts`, a section in [Writing](WRITING.md#4-draw-figures) | The same |
| **A block** | Its rule in `model/blockRules.ts`, its view in one file in `blocks/`, one line in `blocks/views.tsx`, its plain form in `model/wikiMarkdown.ts`, its look in `src/styles/wiki/blocks.css`, one example in `blocks/views.test.tsx`, one row in [Writing](WRITING.md#3-use-blocks) | Types, then tests: screen, paper, both languages |
| **A screen** | A component in `screens/`, a factory in `src/app/screens.tsx`, a thin `page.tsx` in `src/app/(ko)/<name>/` and in `src/app/en/<name>/`, `<name>` in `scripts/reserved.mjs`, one line in `screens/fixedScreens.ts` for the offline screen and the site map | Tests: a missing twin, an address a topic could take, a screen that does not open offline |
| **A reading font** | Its `@fontsource` package, one line in `src/lib/readingFonts.ts`, a rule beside the others in `src/styles/wiki/parts.css`, its name in `reader/wikiWords.ts` | Types and tests. A browser test (`npm run test:e2e`) measures its letters; if one is wider than figures allow for, raise that number in `LETTERS` in `sketch/helpers.ts` |
| **A shared part** | A component in `src/ui/` that takes its words as props, its look in `src/styles/ui.css` | Lint |

An algorithm file holds only the algorithm, its words and its guesses. The board draws, so a new one looks and behaves like the rest without extra work:

```ts
export const bfs: GraphAlgorithm = {
  weighted: false,
  run({ lang, ids, start, neighbours, draw }) {
    // return one frame per step: { els: draw(…), title, note, state, guess }
  },
};
```

**When is a registry or an interface worth it?** When a second case is already there. One implementation behind an interface is only more to read. That is why these have none, and what it would take:

| Fixed on purpose | If you need it |
|---|---|
| Marks, notes and settings in `localStorage` (`src/lib/localStore.ts`, `src/wiki/reader/wikiJournal.ts`) | Every screen reads them through hooks, so an account version starts there. It also changes the privacy promise |
| Two languages, Korean and English | Words sit beside what uses them, as `{ ko, en }`. A third language adds a key to each, and a file and a field per page |
| Documents from files | Only `scripts/build-content.mjs` reads `content/`. Another source can write the same files |

## What the browser keeps

| Where | Key | What |
|---|---|---|
| `localStorage` | `mansoo-wiki.journal` | "I get it" marks, their comments, one note per page |
| | `mansoo-wiki.view` | Language, reading font, figure style |
| | `mansoo-wiki.scale` | Text size |
| | `mansoo-wiki.recent` | The last eight pages |
| | `mansoo-wiki.look` | The newest look of the installed app this reader has, or has been told of |
| Cookie | `wiki-lang` | `ko` or `en`: the language this reader reads in, once the page knows it. The only thing of ours that a page request carries; statistics scripts may add their own |
| `sessionStorage` | `mansoo-wiki.search.…` | The words of each search, until the tab closes |
| IndexedDB | `mansoo-wiki` | Pages saved for offline reading, and which ones the reader keeps |
| Cache Storage | `shell-…`, `files-v2` | The offline screen and the files it needs |

- All keys are declared in `src/lib/storageKeys.ts`. Readers already have data under them, so **renaming a key or changing its shape loses someone's notes** unless the parser still reads the old form.
- `src/lib/storageKeys.test.ts` and `wikiJournal.test.ts` hold these names and the first shape of the journal.
- Each page has a content `hash`. A mark remembers it, which is how the site can say that a page has changed since.
- Storage belongs to one address. Marks made on one domain do not appear on another.

## Offline reading

```mermaid
flowchart LR
  pick["Reader keeps everything,<br/>a topic or a page"] --> compare["Compare manifest.json<br/>with the saved copy"]
  compare --> fetch["Download only<br/>what changed"]
  fetch --> idb[("IndexedDB")]
  open["Page opened<br/>without a network"] --> sw["Service worker<br/>answers with /offline"]
  sw --> idb
  idb --> show["The same article view"]
```

What a reader keeps is a list of topics plus the pages that differ from their topic (`OfflineChoice` in `model/offlinePlan.ts`). A topic kept as a whole gets its new pages with the next update; a page removed from it stays away until the reader asks for it again. `offlinePlan` turns that choice and the manifest into what to fetch and what to drop, for the whole copy or for one topic or page, and `offlinePart` counts how much of either is here.

The download tool opens `shell/WikiDownloads.tsx`: this page, this topic, the whole wiki, and the page as a PDF. **Pick pages** there, or **Downloaded pages** in the settings, opens `shell/WikiOfflinePanel.tsx` with every topic and page. Both show the same copy, `shell/useOfflineCopy.ts`, which lives in the frame around the page, so a download goes on when the window that began it closes. On an iPhone or iPad the app on the home screen keeps its own storage, apart from Safari, and the download window says so.

## Privacy and security

- Visit statistics (GA4) and performance monitoring (JENNIFER Front) load only when their IDs are set. Both are on for the live site; the settings panel and the README say what is counted, so change those words when that changes. GA4 page views carry the page path only.
- What else is counted is the list in `src/lib/readerEvents.ts`: a page read to the end, a figure stepped to its last step, a press of "Understood", a PDF. A component calls `tell(…)` and `src/analytics/` passes on the name alone, for the page that is open. The comment beside a mark, notes and search words never go along.
- In GA4, *Enhanced measurement* must have **page changes based on browser history events** off, or every page after the first counts twice. **Site search** is off too: it would record the number in `/search?s=<number>`.
- **What a reader types never goes into an address.** JENNIFER Front records the full address of the page and of every request. So search sends its words in a request body, and the search page is `/search?s=<number>`, with the words kept in the tab.
- The Content Security Policy in `next.config.ts` lists every outside host. A new outside request fails until it is added there and in `src/app/headers.test.ts`, on purpose.
- `content.private.mjs` and `.env.local` say what is private. Git ignores both. `scripts/publish.mjs` leaves out what they name, stops when any of it is left, and `scripts/publish.test.mjs` checks that it does.

## Settings and deployment

The site runs on Vercel, in Seoul (`icn1`). A merge to `main` goes live by itself; every other branch of this repository gets a private preview. Both run `npm run verify` first (`vercel.json`), so a broken page, a wrong import or a failing test stops the deployment and the site stays as it was. The browser tests are not part of a deployment. GitHub runs `verify` on every pull request and the browser tests on every one that changes more than documents (`.github/workflows/verify.yml`), also one from a fork, which gets no preview until a maintainer allows it. All variables are optional; a missing one only turns its feature off. A change takes effect with the next deployment.

When a deployment of `main` ends or fails, `.github/workflows/deployed.yml` tells the maintainer on Telegram. It needs the repository secrets `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`; a fork without them sends nothing. `gh workflow run deployed.yml` sends a trial.

| Variable | Meaning |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The address used in the sitemap and share links. Default: Vercel's production domain |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID, `G-…` |
| `NEXT_PUBLIC_JENNIFER_FRONT_ID` | JENNIFER Front app ID, 8 characters |
| `CHROME_PATH` | Local only: where Chrome is, for the PDF. Default: Chrome on macOS |

## Easy to break

| If you touch | Remember |
|---|---|
| Print layout or fonts | The PDF server has almost no fonts of its own. Every character must come from `public/fonts/`; a browser test checks this |
| Domains | The PDF function opens the production domain. Deploy only after a new domain's DNS works, or PDFs fail |
| Topic addresses | The names in `scripts/reserved.mjs` are taken by the site |
| `src/lib/bootScript.ts` | It runs before the first paint. It is plain text to the compiler. `bootScript.test.ts` and the browser tests check it |
| `/api/version` | Pages opened before a release ask it, also those of older versions. Keep the address and the `version` in its answer |
| `public/sw.js` | It stays in visitors' browsers between visits. Test an update from the previous version, not only a first visit |
| A file in `public/fonts/` | Browsers keep it for good. Change it, change its folder's name: `version` in `src/lib/readingFonts.ts` |
