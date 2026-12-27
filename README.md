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
- **Yours stays yours.** What you mark as understood, your comments and your notes are saved in your own browser and never sent to a server.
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
4. **Push.** On [Vercel](https://vercel.com/new), importing the fork is enough. No settings are required.

**Starting from an empty wiki?** Replace what is in `content/` with your own `catalog.json`, one topic and one page: [Writing a page](docs/WRITING.md) shows the files. Then change the name in `src/lib/site.ts` and the character in `src/alpaca/draw.ts`, and run `npm run images`. The browser tests in `tests/` open pages of this wiki, so point them at yours. The documents and the alpaca here are not covered by the MIT licence ([details](#licence-and-credits)).

**Want to improve this one instead?** Pull requests are welcome, for a typo as much as for a feature. See [Contributing](#contributing).

## What you can do on it

| | |
|---|---|
| **Step through figures** | Move forward and back by hand, guess the next state, change the input and run it again |
| **Mark "I get it"** | Leave a line each time; the page tells you if it changed since |
| **Search** | Titles and full text, in both languages |
| **Read your way** | Three fonts, two figure styles, text size, Korean or English |
| **Take it with you** | Save topics for offline reading, or download any page as an A4 PDF |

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

What changes often has one place to add to. Everything else about it follows, and the types, a test or the content build name a forgotten step.

| To add | You write |
|---|---|
| A page, a topic, or a step figure on any subject | Files in `content/`. No code |
| An algorithm that computes its own figure | One file and one line in a registry |
| A new kind of block or figure | One rule, one view, one line in a registry |

Folders depend on each other in one direction, from `app` at the top down to `lib`, and lint keeps it that way. [How it grows](docs/ARCHITECTURE.md#how-it-grows) has the details, and what is fixed on purpose.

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
src/ui/           Shared parts: sheet, popover, segmented control, settings rows
src/styles/       Design tokens and CSS
src/alpaca/       The character, drawn once as SVG
tests/            Browser tests (unit tests sit next to the code)
```

## Contributing

Found a mistake, or want to improve something? Start with [CONTRIBUTING.md](CONTRIBUTING.md). AI assistants read [AGENTS.md](AGENTS.md). Three things matter most:

1. **Korean and English change together**, in documents and on screen.
2. **Reader data never leaves the browser.**
3. **`npm run verify` passes** before you open a pull request.

## Licence and credits

| Part | Licence |
|---|---|
| Code | [MIT](LICENSE) |
| Documents in `content/` | All rights reserved. Read, link and quote them; please ask before republishing |
| The alpaca and the images made from it (`src/alpaca/`, icons, share image) | All rights reserved. Please use your own character in a fork |
| Pretendard, Nanum Myeongjo, Nanum Pen Script | SIL Open Font License |
| DejaVu | [Its own licence](public/fonts/dejavu/LICENSE.txt) |
