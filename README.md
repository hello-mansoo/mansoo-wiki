<p align="center">
  <img src="public/og.png" alt="Mansoo Wiki: an alpaca in a blue scarf reading a book" width="640">
</p>

<h1 align="center">Mansoo Wiki</h1>

<p align="center">
  A public wiki that explains one idea at a time, step by step.<br>
  <a href="https://mansoo-wiki.vercel.app">Open the site</a> ·
  <a href="docs/ARCHITECTURE.md">Architecture</a> ·
  <a href="docs/DESIGN.md">Design</a> ·
  <a href="CONTRIBUTING.md">Contributing</a>
</p>

---

## Why this exists

Most notes tell you *what* the answer is. These pages show *how it gets there*: a starting state, one event at a time, the rule that changes it, and the point where the rule breaks.

- **For readers.** 300+ pages on computer science, economics, finance and more, each in Korean and English. No account.
- **Yours stays yours.** What you mark as understood, your comments and your notes are saved in your own browser and never sent to a server.
- **Small on purpose.** No database and no login. The documents are files in this repository.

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

## Run it

You need Node 24 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run verify` | Content check, lint, types, unit tests and a production build. Run it before every pull request |
| `npm run test:e2e` | Real browsers: desktop, an Android phone and Safari's engine. First time: `npx playwright install chromium webkit` |
| `npm run images` | Redraws the favicon, app icons and share image from the alpaca |

No environment variables are needed to run it. The optional ones are listed in [Architecture](docs/ARCHITECTURE.md#settings-and-deployment).

## Where things are

```text
content/          The documents: catalog.json, topics/, pages/<topic>/<page>.md and .en.md
scripts/          Content build, content pull, image drawing
src/app/          Routes
src/wiki/         The wiki itself: article, figures, search, journal, offline, PDF
src/ui/           Shared parts: sheet, popover, segmented control, settings rows
src/styles/       Design tokens and CSS
src/alpaca/       The character, drawn once as SVG
tests/            Browser tests (unit tests sit next to the code)
```

## Contributing

Found a mistake, or want to improve something? Start with [CONTRIBUTING.md](CONTRIBUTING.md). Three things matter most:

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
