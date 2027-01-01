# Writing a page

A page is a Markdown file in `content/`. There is no database and no editor: write the file, or ask an AI assistant to write it, and the build turns it into a page. The build also checks it. It stops on a missing English file, on a heading, block or figure step that only one language has, on a page without a source, on a dead link, an unknown block or a figure that cannot be drawn.

## 1. Add the files

```text
content/
  catalog.json                          Which pages exist, and in what order
  topics/<topic>.md      <topic>.en.md  The introduction of a topic
  pages/<topic>/<page>.md               The page in Korean, with all its details
  pages/<topic>/<page>.en.md            The same page in English
  moved.json                            Pages that changed their address, old to new
```

1. Write the two page files. File and folder names are lowercase words joined by `-`. They become the address: `/<topic>/<page>`.
2. Add `<page>` to a section in `content/catalog.json`. A new topic also needs its two `topics/` files and an entry in one of the categories:

   ```json
   {
     "slug": "cooking",
     "title": "요리", "titleEn": "Cooking",
     "summary": "왜 그렇게 익는지 한 단계씩 봐요.", "summaryEn": "Why food cooks the way it does, one step at a time.",
     "sections": [{"slug": "heat", "title": "불", "titleEn": "Heat", "pages": ["boiling"]}]
   }
   ```
3. Run `npm run content:build`. It lists every problem at once, with the file name. The messages are in Korean for now.

**The Korean file** starts with JSON between two `---` lines:

```markdown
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
```

| Field | Allowed values |
|---|---|
| `title` `titleEn` `summary` | Required. Up to 120, 160 and 160 characters |
| `kind` | `concept` `problem` `case` `note` |
| `difficulty` | `1` `2` `3`, or leave it out |
| `tags` | Up to 8 lowercase words |
| `links` | `to`: a page that exists. `kind`: `builds_on` `then` `applies` `contrasts` `related`. `reason`: 5 to 600 characters |
| `sources` | `kind`: `book` `official` `paper` `data` `article` `course`. `url`: `https` only |
| `asOf` `reviewAfter` | `YYYY-MM-DD`, for facts that age |

**The English file** needs only `title` and `summary` at the top, then the whole text. Its figures are translated too.

Link to other pages as `[text](/wiki/<topic>/<page>)`.

**Which topic?** Look for the term first (`grep -rl "<term>" content/pages`). If a page explains it already, improve that page or link to it. `cs` is about how things work (IP, DNS lookups, TLS, HTTP caching). `infra` is about running them (where servers go, who gets in, DNS records, releases).

**Moving a page** to another topic or renaming it changes its address. Add a line `"<old topic>/<old page>": "<new topic>/<new page>"` to `content/moved.json` and leave it there. The old address then leads to the new one, and readers keep their marks and notes.

## 2. Follow the page order

Why → names → start → steps → reason → limits → comparison → check. [What each part answers](DESIGN.md#how-a-page-teaches).

- Give the official term before an analogy.
- Run every example and paste the real result.
- Cite a source for each fact that could be wrong, with the date you checked it.
- Write in your own words. Do not paste text, problem statements or figures from books and paid courses.

## 3. Use blocks

The text is GitHub-flavoured Markdown. A block opens with `::: name` and closes with `:::`.

| Block | For |
|---|---|
| `sketch` | A step-by-step figure, written as JSON |
| `check` | A question with its answer. The first paragraph is the question |
| `compare` with `col` inside | Two things side by side |
| `why` · `edge` · `assume` | The reason · where it breaks · what is taken for granted |
| `fold` | Extra detail, folded. The first bold line is its label |
| `steps` with `step` inside | A worked procedure in text. `predict` inside a step asks before it tells |

````markdown
::: check
Why does BFS find the shortest path first?

It looks at every place one step away before any place two steps away.
:::
````

A ```` ```mermaid ```` code block with a `flowchart` is drawn as a diagram the reader can zoom and drag.

## 4. Draw figures

A figure is a list of states. Readers step through it by hand, can guess the next state, and can see all the steps at once. Every kind may have a `caption` of up to 120 characters.

In notes, `**bold**` is written in red and `==marked==` is highlighted. [What the colours mean](DESIGN.md#figures).

### Any subject: `frames`

Most figures are this kind. Each frame adds things by `id` or removes them, and everything else stays. Adding an `id` again replaces it.

````markdown
::: sketch
```json
{
  "kind": "frames",
  "caption": "A cache answers the second request",
  "width": 640,
  "height": 220,
  "frames": [
    {
      "title": "first request",
      "note": "The cache is **empty**, so the request goes on to the server.",
      "add": [
        {"id": "cache", "type": "box", "x": 220, "y": 70, "w": 140, "h": 60, "label": "cache"},
        {"id": "server", "type": "box", "x": 460, "y": 70, "w": 140, "h": 60, "label": "server"},
        {"id": "ask", "type": "arrow", "x": 40, "y": 100, "x2": 210, "y2": 100, "tone": "red"},
        {"id": "miss", "type": "arrow", "x": 365, "y": 100, "x2": 455, "y2": 100, "tone": "red"}
      ],
      "guess": {"ask": "Where will the second request stop?", "choices": ["cache", "server"], "answer": ["cache"]}
    },
    {
      "title": "second request",
      "note": "The cache ==has the answer==, so the server is not asked.",
      "remove": ["miss"],
      "add": [{"id": "cache", "type": "box", "x": 220, "y": 70, "w": 140, "h": 60, "label": "cache", "tone": "blue"}]
    }
  ]
}
```
:::
````

| Part | Rule |
|---|---|
| `width` `height` | 200 to 960 and 120 to 720. Left out: 640 × 360 |
| `frames` | 2 to 16. Each needs a `note` of up to 400 characters; `title` is up to 40 |
| `add` | `box` (`x` `y` `w` `h`), `circle` (`x` `y` `r`), `line` and `arrow` (`x` `y` `x2` `y2`), `text` (`x` `y` `label`) |
| Look | `tone`: `ink` `blue` `red` `yellow` `gray` `done` `mute`. `fill`: `hachure` `solid`. `label` up to 60 characters, `size` 10 to 48 |
| `guess` | `ask`, 2 to 8 `choices`, and an `answer` list taken from them. Not on the last frame |

You place the things; the wiki looks after the words. A label too long for its box or circle gets smaller, a line that passes behind a word is broken around it, and on a phone words grow where there is room. A short line drawn across a word stays whole, as a strike. What nobody does for you is keep two words apart: leave room between them, and look at the figure once at phone width.

### Graph algorithms: `graph`

Give the input only. The steps are computed, so they cannot be wrong, and readers can change the start.

````markdown
::: sketch
```json
{"kind": "graph", "algorithm": "bfs", "nodes": ["1", "2", "3", "4"], "edges": [["1", "2"], ["1", "3"], ["3", "4"]], "start": "1"}
```
:::
````

| Part | Rule |
|---|---|
| `algorithm` | `bfs` `dfs` `dijkstra` |
| `nodes` | 2 to 12 names, or `{"id", "x", "y"}` to place them yourself |
| `edges` | 1 to 24 pairs. A third number is the cost, and `dijkstra` needs it |
| `directed` | `true` draws arrows and follows them one way |

### Array algorithms: `array`

````markdown
::: sketch
```json
{"kind": "array", "algorithm": "binary-search", "values": [2, 5, 8, 12, 16], "target": 12}
```
:::
````

| Part | Rule |
|---|---|
| `algorithm` | `binary-search` `insertion-sort` `two-pointers` |
| `values` | 2 to 10 whole numbers. Going up for `binary-search` and `two-pointers` |
| `target` | A whole number, needed by the same two |

Need an algorithm or a block that is not here? See [how the code grows](ARCHITECTURE.md#how-it-grows).

## Asking an AI assistant

`AGENTS.md` sends an assistant to this guide, so a short request is enough:

> Write a page about how NAT lets a whole home share one address, in the Networks section of Computer Science, in Korean and English, with a step figure. Then run the content build and fix what it reports.

Then read it as a reader would: open it with `npm run dev`, step through every figure, and check each fact against its source. The build finds broken pages, not wrong ones.

## What an assistant gets

The build also writes each page as plain Markdown, with the steps of its figures in words: `public/md/<topic>/<page>.md`, and `.en.md` for English. Read it once before you open a pull request. If a step says only "now the blue one", an assistant cannot tell which one that is, and neither can someone who does not see the colours. Name it.
