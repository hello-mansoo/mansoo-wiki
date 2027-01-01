<p align="center">
  <img src="public/og.png" alt="Mansoo Wiki: an alpaca in a blue scarf reading a book" width="640">
</p>

<h1 align="center">Mansoo Wiki</h1>

<p align="center">
  A public wiki that explains one idea at a time, step by step.<br>
  <a href="https://wiki.teddy-kim.com">Open the site</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/WRITING.md">Writing a page</a> ·
  <a href="docs/DESIGN.md">Design</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

---

## Why this exists

Most notes tell you *what* the answer is. These pages show *how it gets there*: a starting state, one event at a time, the rule that changes it, and the point where the rule breaks.

- **For readers.** 300+ pages on computer science, economics, finance and more, each in Korean and English. No account.
- **Yours stays yours.** What you mark as understood, your comments and your notes are saved in your own browser only. The live site counts visits, pages read to the end, finished figures, presses of "Understood" and PDF downloads (Google Analytics), and measures page speed ([JENNIFER Front](https://jennifersoft.com)). What you write or search for is never sent to either.
- **Small on purpose.** No database and no login. The documents are Markdown files in this repository.

## Make your own

The documents live next to the code. So you can fork this, ask an AI coding assistant for a page, and publish it by pushing. There is nothing else to set up.

```mermaid
flowchart LR
  ask["<b>Ask</b><br/>Write a page about…"] --> files["<b>Files</b><br/>content/…/*.md"]
  files --> check["<b>Check</b><br/>npm run content:build"]
  check -->|a figure, link or block is broken| files
  check --> push["<b>Push</b><br/>your host builds the site"]
```

1. **Fork and run it.** `npm install`, then `npm run dev`. You need Node 24 or newer.
2. **Ask for a page.** Claude Code, Codex and Cursor find the house rules in [AGENTS.md](AGENTS.md), so a short request works:
   > Write a page about how NAT lets a whole home share one address, in the Networks section of Computer Science, in Korean and English, with a step figure. Then run the content build and fix what it reports.
3. **Read it yourself.** The build finds broken pages, not wrong facts.
4. **Push.** On [Vercel](https://vercel.com/new), importing the fork is enough. No settings are required. Publish your own documents, not the ones here: they are [not under the MIT licence](LICENSE-CONTENT.md).

**Starting from an empty wiki?** Replace what is in `content/` with your own `catalog.json`, one topic and one page: [Writing a page](docs/WRITING.md) shows the files. Then change the name in `src/lib/site.ts` and the character in `src/alpaca/draw.ts`, and run `npm run images`. The browser tests in `tests/` open pages of this wiki, so point them at yours.

**Want to improve this one instead?** Pull requests are welcome, for a typo as much as for a feature. See [Contributing](#contributing).

## What you can do on it

| | |
|---|---|
| **Step through figures** | Move forward and back by hand, guess the next state, change the input and run it again |
| **Mark "I get it"** | Leave a line each time; the page tells you if it changed since |
| **Search** | Titles and full text, in both languages |
| **Read your way** | Three fonts, two figure styles, text size, Korean or English |
| **Send your assistant** | Every page is also plain Markdown, with the steps of its figures in words, at its address with `.md` behind it. The language button shows it in the place of the page. [`/llms.txt`](https://wiki.teddy-kim.com/llms.txt) lists the topics |
| **Take it with you** | One **Download** button on every page: keep this page, its topic or the whole wiki to read without a network, pick pages one by one, or get the page as an A4 PDF |

## How it works

```mermaid
flowchart LR
  content["<b>content/</b><br/>Markdown pages"] --> build["<b>Content build</b><br/>checks every page"]
  build --> html["Static HTML"]
  build --> data["JSON files"]
  html --> cdn(["Vercel CDN"])
  data --> cdn
  api["Two functions<br/>search · PDF"] --> cdn
  cdn --> browser["<b>Reader's browser</b><br/>marks, notes, settings,<br/>offline copy"]
```

Every page is built ahead of time. Only search and PDF run on a server, and the CDN keeps their answers. The full picture is in [Architecture](docs/ARCHITECTURE.md).

**Stack:** Next.js (App Router) · React · TypeScript · plain CSS · Vitest · Playwright · Vercel

## Built to grow

Think of a tower of toy bricks. Each floor (blue) stands on the floors below it and does not know what is above. So a new brick (yellow) snaps on, and nothing underneath has to change.

```mermaid
flowchart TB
  b1(["+ a screen"]) -.-> f1
  f1["<b>Screens</b><br/>home · topic · page · search"] --> f2
  f2["<b>Frame and pieces</b><br/>toolbar · contents · map · page text"] --> f3
  b2(["+ a ::: block"]) -.-> f3
  f3["<b>Blocks</b><br/>question · compare · fold · figure"] --> f4
  b3(["+ an algorithm or a kind of figure"]) -.-> f4
  b4(["+ a page or topic, no code"]) -.-> f4
  f4["<b>Figures and page rules</b><br/>work out every step · check every page"] --> f5
  b5(["+ a button or a reading font"]) -.-> f5
  f5["<b>Base</b><br/>buttons · sheets · colours · storage"]
  classDef floor fill:#e7f0fe,stroke:#1b64da,color:#0f172a
  classDef brick fill:#fff3c4,stroke:#d69e2e,color:#0f172a
  class f1,f2,f3,f4,f5 floor
  class b1,b2,b3,b4,b5 brick
```

| To add | You write |
|---|---|
| A page, a topic, or a step figure on any subject | Files in `content/`. No code |
| An algorithm that computes its own figure | One file and one line in a registry |
| A new kind of block or figure | One rule or check, one view, one line in a registry |
| A screen | One component, and a line in each of the lists that must know it |

The types, a test or the content build name a step you forgot, and an import that points up the tower is refused. [Layers](docs/ARCHITECTURE.md#layers) shows the same tower with the real folder names, and [How it grows](docs/ARCHITECTURE.md#how-it-grows) says what to write for each brick and what is fixed on purpose.

## Run it

You need Node 24 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run content:build` | Checks every page and lists all problems. Runs by itself before `dev` and `build` |
| `npm run verify` | Content check, lint, types, unit tests and a production build. Run it before every pull request |
| `npm run test:e2e` | Real browsers: desktop, an Android phone and Safari's engine. First time: `npx playwright install chromium webkit` |
| `npm run images` | Redraws the favicon, app icons and share image from the alpaca |

No environment variables are needed to run it. The optional ones are listed in [Architecture](docs/ARCHITECTURE.md#settings-and-deployment).

## Where things are

```text
content/          The documents: catalog.json, topics/, pages/<topic>/<page>.md and .en.md
scripts/          Content build, content pull, image drawing
src/app/          Routes
src/wiki/         The wiki itself, from the top layer down:
  screens/        One file per screen
  shell/          What stays on screen: tools, contents, sheets
  parts/          Pieces the screens share
  blocks/         The ::: blocks a page can use, one file each
  figure/         Puts a figure on screen
  reader/         This reader's language, marks and offline copy
  model/          The rules of a page
  sketch/         Works the figures out, one file per kind and algorithm
src/ui/           Shared parts: sheet, dialog, popover, segmented control, settings rows
src/styles/       Design tokens and CSS
src/alpaca/       The character, drawn once as SVG
tests/            Browser tests (unit tests sit next to the code)
```

## Contributing

Found a mistake, or want to improve something? Start with [CONTRIBUTING.md](CONTRIBUTING.md). AI assistants read [AGENTS.md](AGENTS.md). Three things matter most:

1. **Korean and English change together**, in documents and on screen.
2. **What a reader writes never leaves the browser.**
3. **`npm run verify` passes** before you open a pull request.

## Licence and credits

| Part | Licence |
|---|---|
| Code | [MIT](LICENSE) |
| Documents in `content/` | [All rights reserved](LICENSE-CONTENT.md). Read, link and quote them; please ask before republishing |
| The alpaca and the images made from it (`src/alpaca/`, icons, share image) | [All rights reserved](LICENSE-CONTENT.md). Please use your own character in a fork |
| Pretendard, Nanum Myeongjo, Nanum Pen Script | SIL Open Font License |
| DejaVu | [Its own licence](public/fonts/dejavu/LICENSE.txt) |
