---
{
  "title": "Logical query processing order",
  "summary": "SQL does not run in the order you write it: it reshapes the table from FROM through ORDER BY in a fixed order."
}
---
## Why bother?

Write `SELECT STAY_SECONDS AS SEC … WHERE SEC >= 90` and PostgreSQL answers that column `sec` does not exist. You named it right there, so why is it missing? There are more puzzles like this one.

- Why can't `COUNT(*) >= 2` go in `WHERE`, only in `HAVING`?
- Why can't you filter directly on the result of a ranking window function?

The database does not work in the order you write. It follows a **fixed processing order**. Learn that one order and all three questions have the same answer: "at that stage, the value doesn't exist yet." You can also build a long query one clause at a time, checking the intermediate table as you go.

## Names first

- **Query**: one question sent to the database.
- **Clause**: one piece of a query, such as `SELECT`, `FROM` or `WHERE`.
- **Logical query processing order**: the order the result must look as if it followed. Each clause takes the **intermediate result** (a temporary table) the previous clause made and produces a new one.
- **Query plan**: how the database actually does the work. As long as the result is the same, the **optimizer** (the part that chooses how to run the query) may reorder steps or use an index.
- **Alias**: a name given with `AS`, as in `COUNT(*) AS VIEWS`.
- **Aggregate function**: a function that folds many rows into one value: `COUNT` (how many), `SUM` (total), `AVG` (average).

Think of an assembly line. Each station receives only what the station before it handed over, does its one job and passes the result on. Here is the SQL order (shortened from the processing steps in the PostgreSQL `SELECT` documentation).

1. `FROM`·`JOIN`: fetch the tables and join them.
2. `WHERE`: filter rows one at a time.
3. `GROUP BY`: bundle rows into groups.
4. `HAVING`: filter groups.
5. `SELECT`: compute the values to show. Aliases and window-function values are born here.
6. `DISTINCT`: keep one copy of identical lines.
7. `ORDER BY`: sort the lines.
8. `LIMIT`: cut from the top.

## Where we start

A help-article table `ARTICLES` and a view-log table `VIEW_LOGS`. Article 5 has no views at all.

| ARTICLE_ID | CATEGORY |
|---|---|
| 1 | account |
| 2 | account |
| 3 | billing |
| 4 | notice |
| 5 | notice |

| LOG_ID | ARTICLE_ID | DEVICE_TYPE | STAY_SECONDS |
|---|---|---|---|
| 1 | 1 | MOBILE | 90 |
| 2 | 1 | PC | 30 |
| 3 | 2 | MOBILE | 70 |
| 4 | 3 | PC | 20 |
| 5 | 3 | MOBILE | 100 |
| 6 | 3 | PC | 50 |
| 7 | 2 | PC | 60 |
| 8 | 1 | MOBILE | 60 |
| 9 | 4 | PC | 60 |

The question: "Keep only views that lasted 30 seconds or more, count views and mobile views per category, keep categories with at least 2 views, and list them with the most views first."

```sql
SELECT A.CATEGORY, COUNT(*) AS VIEWS,
       SUM(CASE WHEN V.DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END) AS MOBILE
FROM ARTICLES A
JOIN VIEW_LOGS V ON A.ARTICLE_ID = V.ARTICLE_ID
WHERE V.STAY_SECONDS >= 30
GROUP BY A.CATEGORY
HAVING COUNT(*) >= 2
ORDER BY VIEWS DESC, A.CATEGORY;
```

`SELECT` is written at the top, but the work starts at `FROM`.

## Step by step

One rule. **Each clause receives only the table the previous clause handed over, does its one job, and passes the result on.**

::: sketch
```json
{"caption": "One query passing from FROM to ORDER BY: rows drop, group and fold", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "FROM · JOIN", "add": [{"id": "st0", "type": "box", "x": 16, "y": 20, "w": 128, "h": 40, "label": "FROM · JOIN", "size": 18}, {"id": "st1", "type": "box", "x": 16, "y": 74, "w": 128, "h": 40, "label": "WHERE", "size": 18}, {"id": "st2", "type": "box", "x": 16, "y": 128, "w": 128, "h": 40, "label": "GROUP BY", "size": 18}, {"id": "st3", "type": "box", "x": 16, "y": 182, "w": 128, "h": 40, "label": "HAVING", "size": 18}, {"id": "st4", "type": "box", "x": 16, "y": 236, "w": 128, "h": 40, "label": "SELECT", "size": 18}, {"id": "st5", "type": "box", "x": 16, "y": 290, "w": 128, "h": 40, "label": "ORDER BY", "size": 18}, {"id": "cur", "type": "box", "x": 11, "y": 15, "w": 138, "h": 50, "tone": "red"}, {"id": "r1", "type": "box", "x": 168, "y": 20, "w": 300, "h": 30, "label": "#1  account  MOBILE  90s", "size": 18}, {"id": "r2", "type": "box", "x": 168, "y": 56, "w": 300, "h": 30, "label": "#2  account  PC  30s", "size": 18}, {"id": "r3", "type": "box", "x": 168, "y": 92, "w": 300, "h": 30, "label": "#3  account  MOBILE  70s", "size": 18}, {"id": "r4", "type": "box", "x": 168, "y": 128, "w": 300, "h": 30, "label": "#4  billing  PC  20s", "size": 18}, {"id": "r5", "type": "box", "x": 168, "y": 164, "w": 300, "h": 30, "label": "#5  billing  MOBILE  100s", "size": 18}, {"id": "r6", "type": "box", "x": 168, "y": 200, "w": 300, "h": 30, "label": "#6  billing  PC  50s", "size": 18}, {"id": "r7", "type": "box", "x": 168, "y": 236, "w": 300, "h": 30, "label": "#7  account  PC  60s", "size": 18}, {"id": "r8", "type": "box", "x": 168, "y": 272, "w": 300, "h": 30, "label": "#8  account  MOBILE  60s", "size": 18}, {"id": "r9", "type": "box", "x": 168, "y": 308, "w": 300, "h": 30, "label": "#9  notice  PC  60s", "size": 18}, {"id": "al", "type": "text", "x": 16, "y": 378, "label": "Alias VIEWS: not yet", "tone": "gray", "size": 18}], "note": "Each log row found its article and took its category. 9 logs give **9 rows**. Article 5 (notice) has no logs, so it has no partner and drops out.", "guess": {"ask": "Which row fails STAY ≥ 30?", "choices": ["#2 (30s)", "#4 (20s)", "both", "none"], "answer": ["#4 (20s)"]}}, {"title": "WHERE", "add": [{"id": "cur", "type": "box", "x": 11, "y": 69, "w": 138, "h": 50, "tone": "red"}, {"id": "r4", "type": "box", "x": 168, "y": 128, "w": 300, "h": 30, "label": "#4  billing  PC  20s", "tone": "gray", "size": 18}, {"id": "x", "type": "text", "x": 488, "y": 143, "label": "20 < 30 ✕", "tone": "red", "size": 18}], "note": "Each row is tested **on its own**. Only #4 (20s) is false, so **8 rows** stay. #2 (30s) stays because the test is 'at least 30'. There are no groups yet, so COUNT(*) can't be used here.", "guess": {"ask": "How many groups after grouping?", "choices": ["2", "3", "8"], "answer": ["3"]}}, {"title": "GROUP BY", "remove": ["r4", "x"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 123, "w": 138, "h": 50, "tone": "red"}, {"id": "gaccount", "type": "box", "x": 162, "y": 16, "w": 312, "h": 182, "tone": "blue"}, {"id": "r7", "type": "box", "x": 168, "y": 128, "w": 300, "h": 30, "label": "#7  account  PC  60s", "size": 18}, {"id": "r8", "type": "box", "x": 168, "y": 164, "w": 300, "h": 30, "label": "#8  account  MOBILE  60s", "size": 18}, {"id": "naccount", "type": "text", "x": 488, "y": 35, "label": "5 rows", "tone": "blue", "size": 18}, {"id": "gbilling", "type": "box", "x": 162, "y": 210, "w": 312, "h": 74, "tone": "blue"}, {"id": "r5", "type": "box", "x": 168, "y": 214, "w": 300, "h": 30, "label": "#5  billing  MOBILE  100s", "size": 18}, {"id": "r6", "type": "box", "x": 168, "y": 250, "w": 300, "h": 30, "label": "#6  billing  PC  50s", "size": 18}, {"id": "nbilling", "type": "text", "x": 488, "y": 229, "label": "2 rows", "tone": "blue", "size": 18}, {"id": "gnotice", "type": "box", "x": 162, "y": 296, "w": 312, "h": 38, "tone": "blue"}, {"id": "r9", "type": "box", "x": 168, "y": 300, "w": 300, "h": 30, "label": "#9  notice  PC  60s", "size": 18}, {"id": "nnotice", "type": "text", "x": 488, "y": 315, "label": "1 row", "tone": "blue", "size": 18}], "note": "Rows with the same category form one bundle. From now on a line is **a group**, not a row: account 5, billing 2, notice 1.", "guess": {"ask": "Which group fails COUNT(*) ≥ 2?", "choices": ["account", "billing", "notice", "none"], "answer": ["notice"]}}, {"title": "HAVING", "add": [{"id": "cur", "type": "box", "x": 11, "y": 177, "w": 138, "h": 50, "tone": "red"}, {"id": "gnotice", "type": "box", "x": 162, "y": 296, "w": 312, "h": 38, "tone": "gray"}, {"id": "r9", "type": "box", "x": 168, "y": 300, "w": 300, "h": 30, "label": "#9  notice  PC  60s", "tone": "gray", "size": 18}, {"id": "nnotice", "type": "text", "x": 488, "y": 315, "label": "1 < 2 ✕", "tone": "red", "size": 18}], "note": "Now **groups** are tested one by one. notice has only 1 row, so COUNT(*) ≥ 2 is false. Groups exist now, so an aggregate condition works here.", "guess": {"ask": "What is MOBILE for account?", "choices": ["1", "2", "3", "5"], "answer": ["3"]}}, {"title": "SELECT", "remove": ["gaccount", "naccount", "r1", "r2", "r3", "r7", "r8", "gbilling", "nbilling", "r5", "r6", "gnotice", "nnotice", "r9"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 231, "w": 138, "h": 50, "tone": "red"}, {"id": "oaccount", "type": "box", "x": 168, "y": 20, "w": 300, "h": 40, "label": "account · VIEWS 5 · MOBILE 3", "tone": "blue", "size": 19}, {"id": "obilling", "type": "box", "x": 168, "y": 214, "w": 300, "h": 40, "label": "billing · VIEWS 2 · MOBILE 1", "tone": "blue", "size": 19}, {"id": "al", "type": "text", "x": 16, "y": 378, "label": "Alias VIEWS: born here", "tone": "blue", "size": 18}], "note": "Each group computes the values to show. The aliases VIEWS and MOBILE are **born right here**. account's mobile views are #1, #3 and #8, so 3.", "guess": {"ask": "Can ORDER BY use the alias VIEWS?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "ORDER BY", "add": [{"id": "cur", "type": "box", "x": 11, "y": 285, "w": 138, "h": 50, "tone": "red"}, {"id": "oaccount", "type": "box", "x": 168, "y": 20, "w": 300, "h": 40, "label": "account · VIEWS 5 · MOBILE 3", "tone": "blue", "size": 19}, {"id": "k0", "type": "text", "x": 488, "y": 40, "label": "1st", "tone": "blue", "size": 20}, {"id": "obilling", "type": "box", "x": 168, "y": 72, "w": 300, "h": 40, "label": "billing · VIEWS 2 · MOBILE 1", "tone": "blue", "size": 19}, {"id": "k1", "type": "text", "x": 488, "y": 92, "label": "2nd", "tone": "blue", "size": 20}, {"id": "al", "type": "text", "x": 16, "y": 378, "label": "Alias VIEWS: already there", "tone": "blue", "size": 18}], "note": "Lines are sorted by VIEWS, largest first: **2 rows**. The alias already exists, so ORDER BY VIEWS works. This is the only step that promises an order."}]}
```
:::

The left column is the processing order; the red ring marks the clause at work. Gray lines are rows being filtered out, blue frames are groups. The bottom line tells you whether the alias `VIEWS` exists at that stage.

The last frame matches the result of running the query above in sqlite3.

Output (sqlite3)

```text
CATEGORY  VIEWS  MOBILE
--------  -----  ------
account   5      3
billing   2      1
```

## Why it works

1. Each clause sees **only the table the previous clause produced**. Values made later are not visible yet.
2. Aliases are born in step 5, `SELECT`. So they don't exist yet in step 2 (`WHERE`) or step 4 (`HAVING`), but they do in step 7 (`ORDER BY`).
3. An aggregate needs groups, and groups appear in step 3. So a condition on an aggregate goes in `HAVING`, not `WHERE`.
4. Window functions are computed in the `SELECT` step too (PostgreSQL docs, 7.2.5). To filter on a rank, wrap the query once and filter in the outer `WHERE`.
5. `WHERE` comes before `GROUP BY`, so the more row conditions you put in `WHERE`, the fewer rows need grouping.

::: why
"When this clause runs, does the value exist yet?" That single question decides what each clause can and cannot use.
:::

## Where it breaks

**How far aliases reach differs between databases.** The PostgreSQL documentation says an output column's name "can be used to refer to the column's value in `ORDER BY` and `GROUP BY` clauses, but not in the `WHERE` or `HAVING` clauses; there you must write out the expression instead." `GROUP BY` is the exception that accepts it even though it comes earlier. In `ORDER BY` the alias must stand alone; it cannot sit inside an expression such as `VIEWS + 0` (docs, 7.5).

| Alias used in | MySQL 8.4 | PostgreSQL 17 | SQLite 3.51 |
|---|---|---|---|
| WHERE | no (docs) | no | **yes** (SQLite extension) |
| GROUP BY | yes (docs) | yes | yes |
| HAVING | yes (docs) | **no** | yes |
| ORDER BY | yes (docs) | **only standing alone** | yes |

PostgreSQL 17 and SQLite 3.51 were run directly; MySQL was checked against its official manual. These are the real errors from PostgreSQL 17.

```sql
SELECT LOG_ID, STAY_SECONDS AS SEC FROM VIEW_LOGS WHERE SEC >= 90;
SELECT A.CATEGORY AS CAT, COUNT(*) AS VIEWS
FROM ARTICLES A JOIN VIEW_LOGS V ON A.ARTICLE_ID = V.ARTICLE_ID
GROUP BY A.CATEGORY HAVING VIEWS >= 2;
```

Output (PostgreSQL 17)

```text
ERROR:  column "sec" does not exist
LINE 1: ... LOG_ID, STAY_SECONDS AS SEC FROM VIEW_LOGS WHERE SEC >= 90;
                                                             ^
ERROR:  column "views" does not exist
LINE 3: GROUP BY A.CATEGORY HAVING VIEWS >= 2;
                                   ^
```

Feed the same two statements to sqlite3 and the first returns rows 1 and 5, the second returns account and billing. A query that works on a SQLite practice pad can break on a real server. To be safe everywhere, write the expression again: `HAVING COUNT(*) >= 2`.

- **Clashing names are read differently.** If an alias has the same name as a column of the source table, PostgreSQL's `GROUP BY` reads the table column while `ORDER BY` reads the alias (docs). Give aliases names that differ from the source columns.
- **The logical order is not the physical order.** The optimizer may apply a `WHERE` condition before the `JOIN`, or jump straight to rows with an index. The only promise is that the result equals what this order would give.
- **No `ORDER BY`, no order.** account comes first in the result above only because of `ORDER BY`. That is also why `LIMIT` without `ORDER BY` does not promise which lines get cut.

## Compared with

:::: compare
::: col
**Written order**

```sql
SELECT … FROM … WHERE …
GROUP BY … HAVING …
ORDER BY … LIMIT …
```
:::
::: col
**Processing order**

```text
FROM → WHERE → GROUP BY → HAVING
→ SELECT → DISTINCT → ORDER BY → LIMIT
```
:::
::::

In a spreadsheet you would do the same job like this: join two sheets with VLOOKUP (`FROM`·`JOIN`), hide stays under 30 seconds with a filter (`WHERE`), count per category with a pivot table (`GROUP BY`, `SELECT`), put a value filter on the pivot (`HAVING`) and sort (`ORDER BY`). By hand, this order feels natural. The difference is that SQL keeps the order inside one statement for you, and is free to pick a faster route underneath.

::: fold
**If you know JavaScript**

As a chain of array methods, each clause lines up with one method. JavaScript runs in the order you write, so this is the SQL processing order copied down as-is. `Object.groupBy` exists from Node 21.

```javascript
const articles = [[1, "account"], [2, "account"], [3, "billing"], [4, "notice"], [5, "notice"]]
  .map(([id, category]) => ({ id, category }));
const logs = [[1, 1, "MOBILE", 90], [2, 1, "PC", 30], [3, 2, "MOBILE", 70], [4, 3, "PC", 20], [5, 3, "MOBILE", 100],
  [6, 3, "PC", 50], [7, 2, "PC", 60], [8, 1, "MOBILE", 60], [9, 4, "PC", 60]]
  .map(([id, articleId, device, stay]) => ({ id, articleId, device, stay }));

const joined = logs.flatMap(v => articles
  .filter(a => a.id === v.articleId)
  .map(a => ({ ...v, category: a.category })));                            // FROM · JOIN
const filtered = joined.filter(r => r.stay >= 30);                          // WHERE
const groups = Object.groupBy(filtered, r => r.category);                   // GROUP BY
const kept = Object.entries(groups).filter(([, rows]) => rows.length >= 2); // HAVING
const selected = kept.map(([category, rows]) => ({                          // SELECT
  category,
  views: rows.length,
  mobile: rows.filter(r => r.device === "MOBILE").length,
}));
selected.sort((a, b) => b.views - a.views || a.category.localeCompare(b.category)); // ORDER BY
console.log(selected);
```

Output

```text
[
  { category: 'account', views: 5, mobile: 3 },
  { category: 'billing', views: 2, mobile: 1 }
]
```
:::

## Check yourself

::: check
Without looking, write the eight clauses in processing order and mark the stage where aliases are born.

`FROM`·`JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` (aliases and window functions are born here) → `DISTINCT` → `ORDER BY` → `LIMIT`.
:::

::: check
Change `WHERE` to `STAY_SECONDS >= 70`. How many rows are left after `WHERE`, and what is the final result? Follow it through using the picture.

Rows 1 (90), 3 (70) and 5 (100): three rows. account has 2 (rows 1 and 3) and billing has 1 (row 5), so only account survives `HAVING`. The result is one line: account, VIEWS 2, MOBILE 2.
:::

::: check
You want "only the one category with the highest mobile share". At which stage is the share computed, and at which stage is everything but the top line cut? Explain it in your own words.

The share is computed in the `SELECT` step, after the groups exist. Then `ORDER BY` share `DESC` sorts the lines, and `LIMIT 1` cuts at the very end.
:::
