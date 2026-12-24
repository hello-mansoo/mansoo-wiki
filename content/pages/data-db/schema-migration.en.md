---
{
  "title": "Schema migration",
  "summary": "Record every change to table structure as a numbered file, and apply each file once, in the same order, on every database."
}
---
## Why bother?

Git remembers every version of your app code. But who remembers the shape of your database tables? Add "one more column" by hand on your laptop, the test server and the production server, and soon nobody knows which server has what. Run it twice and you get an error; miss one and the new code crashes looking for a column that isn't there.

A schema migration keeps each structural change as a **numbered file** and writes what it did into a **history table** inside the database. Every server then applies the same files in the same order, exactly once each. A common setup applies numbered files such as `NNNN_name.sql` in file-name order, uses a Postgres advisory lock so two processes can't run it at once, and verifies checksums so an applied file can't quietly change.

## Names first

- **Schema**: the shape of the tables, columns and constraints. The blueprint of the container your data lives in.
- **DDL (Data Definition Language)**: SQL statements that change the schema, such as `CREATE`, `ALTER` and `DROP`.
- **Migration file**: an SQL file that moves the schema one step. The number in front of its name is its place in line.
- **Migration history table**: a table recording which files were applied, with what content. Below it is called `schema_migrations`.
- **Checksum**: a short fingerprint (hash) computed from the file's content. Change one character and it changes.
- **Expand/contract**: first add the new structure (expand), and remove the old one only once nothing uses it (contract). It lets you change structure without stopping the service.
- **Backfill**: filling a newly added column with values for the rows that already exist.

Think of moving house. You move your things to the new place (expand, backfill) and finish changing your address (use only the new column) before you empty the old place (contract). Do it the other way round and your mail gets lost.

## Step by step

The article table `ARTICLES` has a title column, `TITLE`, and holds two articles. The history holds only `0001`. We want to rename `TITLE` to `SUBJECT`, but during a deploy the old app and the new app may run side by side for a while. So instead of renaming in one go, we take five steps.

::: sketch
```json
{"caption": "Renaming TITLE to SUBJECT without downtime: expand, write both, backfill, new column only, contract", "kind": "frames", "width": 720, "height": 380, "frames": [{"title": "Start", "add": [{"id": "t_tab", "type": "text", "x": 20, "y": 22, "label": "ARTICLES", "tone": "mute", "size": 18}, {"id": "t_hist", "type": "text", "x": 450, "y": 22, "label": "schema_migrations", "tone": "mute", "size": 18}, {"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "app v1 · uses TITLE", "size": 18}], "note": "The article table has a title column, `TITLE`, and the history holds only `0001`. We want to call it `SUBJECT` instead, without stopping the service.", "guess": {"ask": "After adding SUBJECT, what do the two old rows hold there?", "choices": ["NULL", "a copy of TITLE", "an error"], "answer": ["NULL"]}}, {"title": "0002 expand", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "blue", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "tone": "blue", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "ALTER TABLE ARTICLES ADD COLUMN SUBJECT TEXT", "tone": "blue", "size": 18}], "note": "Expand only **adds**. The new column is empty (NULL) in the old rows. App v1 doesn't know `SUBJECT` exists, so it keeps working."}, {"title": "App v2: write both", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_TITLE", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "tone": "blue", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 290, "y": 170, "w": 130, "h": 32, "label": "Tips", "tone": "blue", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "app v2 · writes both", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "INSERT … VALUES (3, 'Tips', 'Tips')", "tone": "blue", "size": 18}], "note": "App v2 is deployed. New article 3 gets the same value in `TITLE` and `SUBJECT`. Old rows 1 and 2 still have an empty `SUBJECT`.", "guess": {"ask": "How many rows will the 0003 backfill fill in?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "0003 backfill", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "Hello", "tone": "blue", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "Intro", "tone": "blue", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_TITLE", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 290, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "m_0003_backfill", "type": "box", "x": 450, "y": 126, "w": 262, "h": 32, "label": "0003_backfill", "tone": "blue", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "app v2 · writes both", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "UPDATE … SET SUBJECT = TITLE WHERE SUBJECT IS NULL", "tone": "blue", "size": 18}], "note": "The backfill copies `TITLE` into every empty `SUBJECT`. It changed **2 rows**. Now both columns agree in every row."}, {"title": "App v3: new column only", "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_TITLE", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "TITLE", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 290, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_TITLE", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 290, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_TITLE", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 290, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_TITLE", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 290, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c4_ARTICLE_ID", "type": "box", "x": 20, "y": 210, "w": 124, "h": 32, "label": "4", "size": 18}, {"id": "c4_TITLE", "type": "box", "x": 152, "y": 210, "w": 130, "h": 32, "label": "NULL", "tone": "mute", "size": 18}, {"id": "c4_SUBJECT", "type": "box", "x": 290, "y": 210, "w": 130, "h": 32, "label": "FAQ", "tone": "blue", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "m_0003_backfill", "type": "box", "x": 450, "y": 126, "w": 262, "h": 32, "label": "0003_backfill", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "app v3 · uses SUBJECT", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "INSERT … (ARTICLE_ID, SUBJECT) VALUES (4, 'FAQ')", "tone": "blue", "size": 18}], "note": "App v3 reads and writes `SUBJECT` only. New article 4 has an empty `TITLE`. No code uses `TITLE` any more.", "guess": {"ask": "Which app breaks when 0004 drops TITLE?", "choices": ["v1", "v2", "none"], "answer": ["none"]}}, {"title": "0004 contract", "remove": ["c1_TITLE", "c2_TITLE", "c3_TITLE", "c4_TITLE", "h_TITLE"], "add": [{"id": "h_ARTICLE_ID", "type": "box", "x": 20, "y": 46, "w": 124, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h_SUBJECT", "type": "box", "x": 152, "y": 46, "w": 130, "h": 34, "label": "SUBJECT", "tone": "mute", "size": 18}, {"id": "c1_ARTICLE_ID", "type": "box", "x": 20, "y": 90, "w": 124, "h": 32, "label": "1", "size": 18}, {"id": "c1_SUBJECT", "type": "box", "x": 152, "y": 90, "w": 130, "h": 32, "label": "Hello", "size": 18}, {"id": "c2_ARTICLE_ID", "type": "box", "x": 20, "y": 130, "w": 124, "h": 32, "label": "2", "size": 18}, {"id": "c2_SUBJECT", "type": "box", "x": 152, "y": 130, "w": 130, "h": 32, "label": "Intro", "size": 18}, {"id": "c3_ARTICLE_ID", "type": "box", "x": 20, "y": 170, "w": 124, "h": 32, "label": "3", "size": 18}, {"id": "c3_SUBJECT", "type": "box", "x": 152, "y": 170, "w": 130, "h": 32, "label": "Tips", "size": 18}, {"id": "c4_ARTICLE_ID", "type": "box", "x": 20, "y": 210, "w": 124, "h": 32, "label": "4", "size": 18}, {"id": "c4_SUBJECT", "type": "box", "x": 152, "y": 210, "w": 130, "h": 32, "label": "FAQ", "size": 18}, {"id": "m_0001_create", "type": "box", "x": 450, "y": 46, "w": 262, "h": 32, "label": "0001_create", "size": 18}, {"id": "m_0002_add_subject", "type": "box", "x": 450, "y": 86, "w": 262, "h": 32, "label": "0002_add_subject", "size": 18}, {"id": "m_0003_backfill", "type": "box", "x": 450, "y": 126, "w": 262, "h": 32, "label": "0003_backfill", "size": 18}, {"id": "m_0004_drop_title", "type": "box", "x": 450, "y": 166, "w": 262, "h": 32, "label": "0004_drop_title", "tone": "blue", "size": 18}, {"id": "app", "type": "box", "x": 450, "y": 236, "w": 262, "h": 44, "label": "app v3 · uses SUBJECT", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 330, "label": "ALTER TABLE ARTICLES DROP COLUMN TITLE", "tone": "blue", "size": 18}], "note": "Contract removes the old column **last**. Only app v3 is running, so nothing breaks. The history now lists 0001 to 0004 in order."}]}
```
:::

On the left is the article table, top right is the history, bottom right is the app that is running. Blue is what just changed; a faded NULL is an empty cell.

Now let's build the runner that applies each file once, in order. Four rules: (1) go through files in name order; (2) skip a file that is already in the history, but stop if its content changed; (3) otherwise apply the file as one transaction and record it; (4) if it fails, undo that whole file and stop.

```python
import hashlib, sqlite3

def checksum(sql):
    return hashlib.sha256(sql.encode()).hexdigest()[:8]

def migrate(db, files):
    db.execute("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, checksum TEXT)")
    done = dict(db.execute("SELECT name, checksum FROM schema_migrations"))
    applied = 0
    for name in sorted(files):                       # file name order = apply order
        sql = files[name]
        if name in done:                             # already applied: skip it
            if done[name] != checksum(sql):          # but stop if its content changed
                print("  stop:", name, "- changed after it was applied")
                return
            continue
        try:
            db.execute("BEGIN")                      # one file = one transaction
            for stmt in sql.split(";"):
                db.execute(stmt)
            db.execute("INSERT INTO schema_migrations VALUES (?, ?)", (name, checksum(sql)))
            db.execute("COMMIT")
            print("  applied:", name)
            applied += 1
        except sqlite3.Error as e:
            db.execute("ROLLBACK")                   # undo the whole file
            print("  rolled back:", name, "-", e)
            return
    if applied == 0:
        print("  nothing to do")

db = sqlite3.connect(":memory:", isolation_level=None)   # we call BEGIN and COMMIT ourselves
files = {
    "0001_create.sql": "CREATE TABLE ARTICLES (ARTICLE_ID INTEGER PRIMARY KEY, TITLE TEXT)",
    "0002_add_subject.sql": "ALTER TABLE ARTICLES ADD COLUMN SUBJECT TEXT",
}
print("event 1 · first run"); migrate(db, files)
print("event 2 · run again"); migrate(db, files)
files["0003_bad.sql"] = "ALTER TABLE ARTICLES ADD COLUMN VIEWS INTEGER; ALTER TABLE ARTICLES ADD COLUMN TITLE TEXT"
print("event 3 · a file that fails"); migrate(db, files)
print("  ARTICLES columns:", [r[1] for r in db.execute("PRAGMA table_info(ARTICLES)")])
files["0001_create.sql"] += " -- edited"
print("event 4 · edit an applied file"); migrate(db, files)
```

Output (Python 3.9, SQLite 3.51.0)

```text
event 1 · first run
  applied: 0001_create.sql
  applied: 0002_add_subject.sql
event 2 · run again
  nothing to do
event 3 · a file that fails
  rolled back: 0003_bad.sql - duplicate column name: TITLE
  ARTICLES columns: ['ARTICLE_ID', 'TITLE', 'SUBJECT']
event 4 · edit an applied file
  stop: 0001_create.sql - changed after it was applied
```

In event 2 there is nothing to do. Getting the same result no matter how many times you run it is called being idempotent. In event 3 the first statement (adding `VIEWS`) worked, but the second one failed, so **`VIEWS` was undone too**. It isn't in the column list. In event 4, editing a file that was already applied makes the runner stop, because the edit would never reach servers that already ran the file. So **never edit an applied file; add a new numbered one.**

## Where it breaks

- **In MySQL, DDL ends the transaction.** The MySQL manual says DDL such as `ALTER TABLE` and `CREATE TABLE` implicitly commits any transaction open before it. So you can't undo a whole file the way event 3 did; the earlier statements may stay applied. SQLite and PostgreSQL can roll back DDL inside a transaction. Even PostgreSQL has statements, like `CREATE INDEX CONCURRENTLY`, that can't run inside a transaction at all.
- **Watch the lock time.** The PostgreSQL manual says `ALTER TABLE` takes an ACCESS EXCLUSIVE lock unless noted otherwise. A change that rewrites a big table blocks even reads while it runs.
- **Backfill too early and gaps remain.** If you backfill before deploying app v2 (writes both), articles that app v1 adds in between end up with an empty `SUBJECT`. Backfill **after** the app starts writing both columns.
- **Drop the old column last.** If even one server still runs app v1 or v2 when `TITLE` is dropped, that server crashes looking for it.
- **A down migration can't bring deleted data back.** Undoing a dropped column gives you an empty column. That's why many teams go forward-only and undo things with yet another new file.

## Check yourself

::: check
Why didn't the `VIEWS` column survive event 3? What might happen if you ran the same file on MySQL?

The whole file ran as one transaction; when the second statement failed, ROLLBACK undid the first one as well. On MySQL, the DDL causes an implicit commit, so adding `VIEWS` may already be final and stay.
:::

::: check
What could go wrong if you swapped "deploy app v2" and "0003 backfill" in the picture?

If app v1 adds an article after the backfill but before app v2 is deployed, that article's `SUBJECT` stays empty. Once app v3 reads only `SUBJECT`, the article seems to have lost its title.
:::

::: check
Rebuild it without looking: write, in order, the three migration files (0005 to 0007) and the two app deploys between them that rename `WRITER` to `AUTHOR`.

0005 `ADD COLUMN AUTHOR` → deploy the app writing both columns → 0006 `UPDATE … SET AUTHOR = WRITER WHERE AUTHOR IS NULL` → deploy the app using only `AUTHOR` → 0007 `DROP COLUMN WRITER`.
:::
