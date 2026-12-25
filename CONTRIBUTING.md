# Contributing

Thank you for helping. Small, focused changes are the easiest to accept. For anything large, open an issue first so we can agree on the direction.

## Ground rules

1. **Reader data stays in the browser.** No account, tracking, or request that carries marks, comments or notes. Search words go in a request body, never in an address, because monitoring records addresses.
2. **Korean and English move together.** Every visible string and every document has both.
3. **Do not break saved records.** Readers have notes under the current storage keys. See [what the browser keeps](docs/ARCHITECTURE.md#what-the-browser-keeps).
4. **Nothing secret in git.** No keys, no `.env.local`, no `content.private.mjs`, no personal details in examples or screenshots.
5. **Use what is there.** Look in `src/ui/` and `src/styles/tokens.css` before adding a component, colour or size.
6. **New dependencies need a reason.** Say in the pull request what it saves and what it costs the reader to download.

## Workflow

```mermaid
flowchart LR
  branch["Branch<br/>from main"] --> change["Change<br/>+ test"] --> verify["npm run<br/>verify"] --> pr["Pull<br/>request"] --> review["Review<br/>and merge"]
```

- Do not push to `main` directly.
- **Changed a screen?** Run `npm run test:e2e` as well.
- **One pull request, one purpose.** Say what changes for the reader and how you checked it. Add before and after pictures for visual changes.
- **Commit messages** say what is different now, in plain words: `Keep the outline open on tablets`.
- **Fixing a bug?** Add a test that fails without the fix.
- **Licence.** Code you contribute is under the [MIT License](LICENSE). Text you contribute to a document may be edited and published as part of this wiki.

## Changing a document

Documents are written in a private wiki and copied here, and the next copy **replaces all of `content/`**. Your pull request is still welcome: a maintainer carries an accepted change back to the source so it is not lost.

A page is two files: `content/pages/<topic>/<page>.md` (Korean, with all the details) and `<page>.en.md` (English, title and summary only at the top).

````markdown
---
{
  "title": "너비 우선 탐색",
  "titleEn": "Breadth-First Search (BFS)",
  "summary": "가까운 곳부터 한 겹씩 둘러보는 방법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["graph", "queue"],
  "links": [
    {"to": "algorithms/queue-deque", "kind": "builds_on", "reason": "One sentence on why they are connected."}
  ],
  "sources": [
    {"title": "…", "url": "https://…", "publisher": "…", "kind": "official", "accessed": "2026-12-21"}
  ]
}
---
## 왜 필요해요?
…
````

| Field | Allowed values |
|---|---|
| `kind` | `concept` `problem` `case` `note` |
| `difficulty` | `1` `2` `3` |
| link `kind` | `builds_on` `then` `applies` `contrasts` `related` |
| source `kind` | `book` `official` `paper` `data` `article` `course` |

A new page also needs its address in `content/catalog.json`, in the section where it belongs. Link to other pages as `/wiki/<topic>/<page>`.

### Blocks

Blocks open with `::: name` and close with `:::`.

| Block | For |
|---|---|
| `sketch` | A step-by-step figure, written as JSON |
| `check` | A question with its answer |
| `compare` with `col` inside | Two things side by side |
| `why` · `edge` · `assume` | The reason · where it breaks · what is taken for granted |
| `fold` | Extra detail, folded; the first bold line is its label |
| `steps` with `step` inside | A worked procedure; `predict` inside a step asks before it tells |

The build stops at an unknown block, a broken figure or a link to a missing page, and lists every problem. Its messages are in Korean for now.

### Writing

- Follow the [page order](docs/DESIGN.md#how-a-page-teaches): why, names, start, steps, reason, limits, comparison, check.
- Give the official term before an analogy.
- Run every example and paste the real result.
- Cite a source for each fact that could be wrong, with the date you checked it.
- Write in your own words. Do not paste text, problem statements or figures from books and paid courses.

## For maintainers

**Pull the documents**

```bash
npm run content:pull
```

This reads the private wiki without changing it. It needs two files that git ignores:

| File | Holds | Start from |
|---|---|---|
| `.env.local` | `WIKI_DB_COMMAND`, a command that runs `psql` on standard input, and `PRIVATE_WORDS` | `.env.example` |
| `content.private.mjs` | Pages to hold back and sentences to reword | `content.private.example.mjs` |

The pull refuses to run without either file, and writes nothing if a private word is left. Read `git diff content/` before you commit.

**Review with extra care:** `public/sw.js`, `src/lib/storageKeys.ts`, `src/lib/bootScript.ts`, the headers in `next.config.ts`, and anything that adds an outside request.
