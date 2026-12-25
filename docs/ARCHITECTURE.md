# Architecture

Everything a visitor reads is built ahead of time from files in this repository. Everything a visitor writes stays in their browser. Most of the design follows from those two rules.

| Decision | Why |
|---|---|
| Documents are files, not database rows | Visitors cannot edit pages, so a database would only add cost and a way to fail |
| Every page is static HTML | Fast everywhere, easy to index, nothing to keep running |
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
  tree --> html["<b>next build</b><br/>static HTML for every page"]
  data --> html
```

`src/generated/` and `public/data/` are build output. They are not in git; never edit them by hand.

## What happens on a request

```mermaid
sequenceDiagram
  autonumber
  participant B as Browser
  participant C as Vercel CDN
  participant F as Function
  B->>C: Open a page
  C-->>B: Prebuilt HTML
  B->>F: POST /api/search, with the words in the body
  F-->>B: Results
  B->>C: /api/pdf/…
  C->>F: Only the first time after a deployment
  F->>C: Headless Chromium opens /print
  F-->>B: A4 PDF, kept by the CDN
```

An address that is not in the page tree is a 404. The PDF function also refuses any unknown page, language, style, query string or respelled address (`%63s` for `cs`) before it starts a browser. So nobody can make it open another site, and each PDF is made once per deployment and region. A firewall rule in Vercel (`Limit the two functions`) also stops an address that calls the PDF and search functions more than 200 times in ten minutes, so one visitor cannot use up the free allowance.

## What the browser keeps

| Where | Key | What |
|---|---|---|
| `localStorage` | `mansoo-wiki.journal` | "I get it" marks, their comments, one note per page |
| | `mansoo-wiki.view` | Language, reading font, figure style |
| | `mansoo-wiki.scale` | Text size |
| | `mansoo-wiki.recent` | The last eight pages |
| `sessionStorage` | `mansoo-wiki.search.…` | The words of each search, until the tab closes |
| IndexedDB | `mansoo-wiki` | Topics saved for offline reading |
| Cache Storage | `shell-…`, `files-v1` | The offline screen and the files it needs |

- All keys are declared in `src/lib/storageKeys.ts`. Readers already have data under them, so **renaming a key or changing its shape loses someone's notes** unless the parser still reads the old form.
- Each page has a content `hash`. A mark remembers it, which is how the site can say that a page has changed since.
- Storage belongs to one address. Marks made on one domain do not appear on another.

## Offline reading

```mermaid
flowchart LR
  pick["Reader picks topics"] --> compare["Compare manifest.json<br/>with the saved copy"]
  compare --> fetch["Download only<br/>what changed"]
  fetch --> idb[("IndexedDB")]
  open["Page opened<br/>without a network"] --> sw["Service worker<br/>answers with /offline"]
  sw --> idb
  idb --> show["The same article view"]
```

## Privacy and security

- Visit statistics (GA4) and performance monitoring (JENNIFER Front) load only when their IDs are set. GA4 page views carry the page path only.
- **What a reader types never goes into an address.** JENNIFER Front records the full address of the page and of every request. So search sends its words in a request body, and the search page is `/search?s=<number>`, with the words kept in the tab.
- The Content Security Policy in `next.config.ts` lists every outside host. A new outside request fails until it is added there, on purpose.
- `content.private.mjs` and `.env.local` say what is private. Git ignores both.

## Settings and deployment

The site runs on Vercel, in Seoul (`icn1`). A merge to `main` goes live by itself; every other branch gets a private preview. All variables are optional; a missing one only turns its feature off. A change takes effect with the next deployment.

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
| Topic addresses | `api`, `data`, `fonts`, `icons`, `alpaca`, `offline`, `print`, `search` and `wiki` are taken by the site |
| `src/lib/bootScript.ts` | It runs before the first paint, to avoid a jump in text size or a flash of the wrong language |
| `public/sw.js` | It stays in visitors' browsers between visits. Test an update from the previous version, not only a first visit |
