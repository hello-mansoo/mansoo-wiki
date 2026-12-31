# Contributing

Thank you for helping. Small, focused changes are the easiest to accept. For anything large, open an issue first so we can agree on the direction.

## Ground rules

1. **What a reader writes stays in the browser.** No account, and no request that carries their journal, comments or notes. The site counts only what `src/lib/readerEvents.ts` lists. Search words go in a request body, never in an address, because monitoring records addresses.
2. **Korean and English move together.** Every visible string and every document has both.
3. **Do not break saved records.** Readers have notes under the current storage keys. See [what the browser keeps](docs/ARCHITECTURE.md#what-the-browser-keeps).
4. **Nothing secret in git.** No keys, no `.env.local`, no `content.private.mjs`, no personal details in examples or screenshots.
5. **Use what is there.** Look in `src/ui/` and `src/styles/tokens.css` before adding a component, colour or size.
6. **Dependencies point one way**, from `app` down to `lib`, never back. Lint and a test check it.
7. **New dependencies need a reason.** Say in the pull request what it saves and what it costs the reader to download.

## Workflow

```mermaid
flowchart LR
  branch["Branch<br/>from main"] --> change["Change<br/>+ test"] --> verify["npm run<br/>verify"] --> pr["Pull<br/>request"] --> review["Review<br/>and merge"]
```

- `main` takes pull requests only. GitHub runs `verify` on each one, also from a fork, and the browser tests on each one that changes more than documents (`content/`, `docs/`, the `.md` files beside this one).
- **Changed a screen?** Run `npm run test:e2e` as well.
- **One pull request, one purpose.** Say what changes for the reader and how you checked it. Add before and after pictures for visual changes.
- **Commit messages** say what is different now, in plain words: `Keep the outline open on tablets`.
- **Fixing a bug?** Add a test that fails without the fix.
- **Licence.** Code you contribute is under the [MIT License](LICENSE); the documents and the alpaca [are not](LICENSE-CONTENT.md). Text you contribute to a document may be edited and published as part of this wiki.

## Changing a document

[Writing a page](docs/WRITING.md) explains the files, the blocks and the figures.

Documents here are copied from a private wiki now and then. An accepted change is kept when that happens, and a maintainer carries it back to the source.

## Changing the code

Read [layers](docs/ARCHITECTURE.md#layers) and [how it grows](docs/ARCHITECTURE.md#how-it-grows) first. A new block, algorithm or kind of figure is one new file and one line in a registry, and the types and tests tell you what is still missing.

**Tidying up without changing behaviour?** Then the output must stay the same:

- `npm test` passes without updating a snapshot. The snapshots hold the steps and the drawing of every built-in figure.
- `npm run content:build` before and after writes the same `public/data/` and `src/generated/`.
- Keep it in its own pull request, apart from any change a reader can see.

## For maintainers

**Pull the documents**

```bash
npm run content:pull
```

This reads the private wiki without changing it. It needs two files that git ignores, both filled in:

| File | Holds | Start from |
|---|---|---|
| `.env.local` | `WIKI_DB_COMMAND`, a command that runs `psql` on standard input, and `PRIVATE_WORDS` | `.env.example` |
| `content.private.mjs` | Pages to hold back and sentences to reword | `content.private.example.mjs` |

The pull refuses to run without either file, and writes nothing if a private word is left. Read `git diff content/` before you commit.

`content/.pulled.json` remembers what the last pull brought, so a pull knows who changed what. Commit it with the documents.

| A file changed | The pull |
|---|---|
| only at the source | Updates it |
| only here | Keeps it, and lists it so you can carry it to the source |
| in both places, on different lines | Joins the two, and lists it |
| in both places, on the same lines | Writes nothing and says which file. Carry the change to the source, then name the file: `npm run content:pull -- pages/<topic>/<page>.md` |

**Review with extra care**

- What stays with readers: `public/sw.js`, `src/lib/storageKeys.ts`, `src/lib/bootScript.ts`.
- What protects them: the headers in `next.config.ts`, and anything that adds an outside request.
- What checks everything else: `package.json`, `vercel.json`, `.github/`, `eslint.config.mjs`, deleted or loosened tests, changed snapshots, new packages.
- From a fork: read the change before you allow its Vercel preview, because the build runs its code.

**Make a release**

The site goes live with each merge; a release only marks a point worth naming.

Readers who have a page open are told of a new version when they come back to it (`src/wiki/reader/newVersion.ts`). It goes by `version` in `package.json`, so raise it whenever readers should load the page again.

**Documents never raise the version.** Adding or changing pages, figures in pages or whole topics goes live with its merge, and that is all: no version, no release. Only code has versions: *major*, readers' saved data or the way to write a page changes; *minor*, something new to use; *patch*, fixes.

1. On a branch: `npm version <major|minor|patch> --no-git-tag-version`. Merge it.
2. On `main`, once it is live: `gh release create v<version> --target main --title "v<version>" --notes-file <file>`. Say what is new for a reader first, then for a contributor.

**Undo a bad deployment:** in Vercel, promote the last good deployment. Then revert the merge in a pull request, or the next merge brings the fault back.
