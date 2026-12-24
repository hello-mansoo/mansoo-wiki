---
{
  "title": "Primary keys and foreign keys",
  "summary": "A primary key is a name tag that points at exactly one row; a foreign key is an arrow pointing at another table's name tag."
}
---
## Why bother?

A view log has to record which article was read. What if it stored the article's title? Every time a title changed you'd fix thousands of log rows, and two articles with the same title couldn't be told apart.

So every article gets **a number that never repeats**, and logs store only that number. But if a log stores a number that doesn't exist (a deleted article), the log loses its owner. Keys are the rules that make the DBMS guarantee both "point at exactly one row" and "what you point at really exists".

## Names first

- **Candidate key**: the smallest set of columns whose values alone pick out exactly one row.
- **Primary key (PK)**: the candidate key chosen as the representative. Its values may not repeat and may not be NULL (no value).
- **Composite key**: a key made of two or more columns, such as (student number, course number).
- **Surrogate key**: a serial number with no meaning of its own. A key built from a meaningful value such as an email is a **natural key**.
- **Foreign key (FK)**: a column that points at another table's primary key (or a UNIQUE column).
- **Referential integrity**: the rule that a foreign key value must be NULL or a value that really exists in the table it points to.

Think of a library. Each book's unique call number is the primary key, and the call number written in a loan record is a foreign key. A loan record with a call number that isn't on any shelf means something went wrong.

## Step by step

`ARTICLE_ID` in the article table `ARTICLES` is the primary key; `ARTICLE_ID` in the log table `VIEW_LOGS` is a foreign key. At first only article 1 exists. SQLite **turns foreign key checks off by default**, so we can compare before and after switching them on.

::: sketch
```json
{"caption": "Before and after turning foreign key checks on: what gets in and what is refused", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "Start", "add": [{"id": "sw", "type": "text", "x": 20, "y": 26, "label": "FK checks: off", "tone": "gray", "size": 20}, {"id": "ha", "type": "text", "x": 20, "y": 62, "label": "ARTICLES · primary key", "tone": "mute", "size": 18}, {"id": "hl", "type": "text", "x": 380, "y": 62, "label": "VIEW_LOGS · foreign key", "tone": "mute", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 86, "w": 210, "h": 44, "label": "1 · account", "size": 20}], "note": "Only article 1 exists and there are no logs yet. SQLite has foreign key checks **off by default**.", "guess": {"ask": "With checks off, a log pointing at missing article 9 is…", "choices": ["accepted", "refused"], "answer": ["accepted"]}}, {"title": "Log 10", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO VIEW_LOGS VALUES (10, 1)", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "accepted", "tone": "blue", "size": 18}, {"id": "l10", "type": "box", "x": 380, "y": 86, "w": 240, "h": 44, "label": "10 → article 1", "tone": "blue", "size": 20}, {"id": "p10", "type": "arrow", "x": 374, "y": 108, "x2": 236, "y2": 108, "tone": "blue"}], "note": "Log 10 points at article 1, which exists. Referential integrity holds, so it goes in."}, {"title": "Log 11", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO VIEW_LOGS VALUES (11, 9)", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "accepted", "tone": "blue", "size": 18}, {"id": "l10", "type": "box", "x": 380, "y": 86, "w": 240, "h": 44, "label": "10 → article 1", "size": 20}, {"id": "ghost", "type": "box", "x": 20, "y": 206, "w": 210, "h": 44, "label": "9 · (missing)", "tone": "red", "size": 20}, {"id": "l11", "type": "box", "x": 380, "y": 146, "w": 240, "h": 44, "label": "11 → article 9", "tone": "red", "size": 20}, {"id": "p11", "type": "arrow", "x": 374, "y": 168, "x2": 236, "y2": 228, "tone": "red"}], "note": "Article 9 doesn't exist, yet log 11 **went in**, because checks were off. An **orphan row** was born.", "guess": {"ask": "After switching checks on, log 11…", "choices": ["is deleted", "stays"], "answer": ["stays"]}}, {"title": "Checks on", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "PRAGMA foreign_keys = ON", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "done", "tone": "blue", "size": 18}, {"id": "sw", "type": "text", "x": 20, "y": 26, "label": "FK checks: on", "tone": "blue", "size": 20}], "note": "Checks are on now. But log 11, already inside, **stays**. Checks only stop changes from now on.", "guess": {"ask": "Now insert log (12, 9)?", "choices": ["accepted", "refused"], "answer": ["refused"]}}, {"title": "Log 12", "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO VIEW_LOGS VALUES (12, 9)", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "refused: FOREIGN KEY constraint failed", "tone": "red", "size": 18}, {"id": "l12", "type": "box", "x": 380, "y": 206, "w": 240, "h": 44, "label": "12 → article 9  ✕", "tone": "red", "size": 20}, {"id": "p12", "type": "arrow", "x": 374, "y": 228, "x2": 236, "y2": 228, "tone": "red"}], "note": "The same kind of log is **refused** this time. A value pointing at a missing article can't get in.", "guess": {"ask": "Insert article (1, 'billing') again?", "choices": ["overwrites", "refused", "both kept"], "answer": ["refused"]}}, {"title": "Same primary key", "remove": ["l12", "p12"], "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "INSERT INTO ARTICLES VALUES (1, 'billing')", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "refused: UNIQUE constraint failed: ARTICLES.ARTICLE_ID", "tone": "red", "size": 18}, {"id": "dup", "type": "box", "x": 20, "y": 146, "w": 210, "h": 44, "label": "1 · billing  ✕", "tone": "red", "size": 20}], "note": "Primary key 1 already exists. Primary keys can't repeat, so it's **refused**. Nothing is overwritten either.", "guess": {"ask": "Delete article 1, which log 10 points at?", "choices": ["deleted", "refused"], "answer": ["refused"]}}, {"title": "Delete article", "remove": ["dup"], "add": [{"id": "sql", "type": "text", "x": 20, "y": 290, "label": "DELETE FROM ARTICLES WHERE ARTICLE_ID = 1", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 326, "label": "refused: FOREIGN KEY constraint failed", "tone": "red", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 86, "w": 210, "h": 44, "label": "1 · account  ✕", "tone": "red", "size": 20}, {"id": "p10", "type": "arrow", "x": 374, "y": 108, "x2": 236, "y2": 108, "tone": "red"}], "note": "Log 10 still points at article 1, so the delete is **refused**; deleting it would orphan log 10. Final state: 1 article, 2 logs."}]}
```
:::

The left side is the article table, the right side the log table. Blue arrows are foreign keys pointing correctly; red marks something refused or left without an owner. The bottom line shows the statement just run and its result.

Running the same statements in one go on sqlite3:

```sql
CREATE TABLE ARTICLES (ARTICLE_ID INTEGER PRIMARY KEY, CATEGORY TEXT);
CREATE TABLE VIEW_LOGS (
  LOG_ID     INTEGER PRIMARY KEY,
  ARTICLE_ID INTEGER REFERENCES ARTICLES(ARTICLE_ID)
);
INSERT INTO ARTICLES VALUES (1, 'account');
INSERT INTO VIEW_LOGS VALUES (10, 1);          -- article 1 exists
INSERT INTO VIEW_LOGS VALUES (11, 9);          -- article 9 does not
SELECT 'FK check off' AS STATE, COUNT(*) AS LOGS FROM VIEW_LOGS;
PRAGMA foreign_keys = ON;
INSERT INTO VIEW_LOGS VALUES (12, 9);          -- and now?
INSERT INTO ARTICLES VALUES (1, 'billing');    -- same primary key
DELETE FROM ARTICLES WHERE ARTICLE_ID = 1;     -- delete an article a log points to
SELECT 'FK check on' AS STATE, COUNT(*) AS LOGS FROM VIEW_LOGS;
```

Output (sqlite3)

```text
STATE         LOGS
------------  ----
FK check off  2
Runtime error near line 11: FOREIGN KEY constraint failed (19)
Runtime error near line 12: UNIQUE constraint failed: ARTICLES.ARTICLE_ID (19)
Runtime error near line 13: FOREIGN KEY constraint failed (19)
STATE        LOGS
-----------  ----
FK check on  2
```

Without the `PRAGMA` line, PostgreSQL 17 refused log 11 already, so the first count was 1. PostgreSQL and MySQL (InnoDB) check foreign keys by default.

## Why it works

1. Primary keys must not repeat, so "change one row" really changes exactly one row.
2. Without foreign key checks, orphan rows pile up quietly, and JOINs drop them or counts drift.
3. So the check stops them at the door. That's far cheaper than hunting them down later.

## Where it breaks

- **SQLite needs** `PRAGMA foreign_keys = ON` **on every connection.** The official docs explain it's off by default for backward compatibility.
- **Turning checks on doesn't remove orphans already inside.** That's why the log count stays 2 after switching them on.
- **You can choose what happens on delete.** The default refuses, as above. `ON DELETE CASCADE` deletes the logs along with the article, and `ON DELETE SET NULL` sets the logs' foreign key to NULL.
- **UNIQUE and NULL**: NULLs are never considered equal, so a UNIQUE column can hold several NULLs.
- **The natural key trap**: even values that "never change", like emails, get changed or mistyped. Then every foreign key pointing at them must be fixed too.

## Compared with

:::: compare
::: col
**Primary key**

Points at one row in its own table. Refuses duplicates and NULL.
:::
::: col
**Foreign key**

Points at another table's primary key. Refuses values that don't exist (when checks are on).
:::
::::

::: fold
**If you know JavaScript**

`Map` keys can't repeat either, but calling `set` with the same key **silently overwrites** the old value. A database primary key never overwrites; it refuses with an error. Also, an object pointing at another object holds a reference, so the target can't vanish; a foreign key holds only a value, so without checks its target can vanish.

```javascript
const articles = new Map([[1, "account"]]);
articles.set(1, "billing");            // same key: overwritten, no error
console.log(articles);
```

Output

```text
Map(1) { 1 => 'billing' }
```
:::

## Check yourself

::: check
Why does the log table still have 2 rows after foreign key checks are switched on?

The checks only stop changes made after they're on. Log 11 (the orphan) went in while they were off, and it stays.
:::

::: check
How do you declare the foreign key so that deleting an article deletes its logs too? What's the risk of that choice?

Declare it as `REFERENCES ARTICLES(ARTICLE_ID) ON DELETE CASCADE`. Delete one article by mistake, and all its view logs disappear with it.
:::

::: check
Rebuild it without looking: with checks on, you insert log (13, 1) and then try to delete article 1. What happens to each?

Log 13 points at article 1, which exists, so it goes in. Article 1 is still pointed at by logs 10 and 13, so the delete is refused.
:::
