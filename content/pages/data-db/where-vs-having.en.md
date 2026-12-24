---
{
  "title": "WHERE vs HAVING",
  "summary": "WHERE filters rows one at a time before grouping; HAVING filters groups one at a time after grouping."
}
---
## Why bother?

"Which articles were opened on a phone at least twice?" This question hides two filters.

- "Was it a phone?" can be answered by **looking at one row**.
- "At least twice?" can only be answered after **grouping by article and counting**.

SQL gives these two jobs to different clauses: the first to `WHERE`, the second to `HAVING`. Mix them up and write `WHERE COUNT(*) >= 2`, and you get an error.

## Names first

- **WHERE clause**: tests a condition on **each row** of the table and passes only the true rows on. Nothing is grouped yet, so aggregate functions can't be used here.
- **GROUP BY clause**: bundles rows that share the same value in the chosen column into one **group**.
- **Aggregate function**: folds the many rows of a group into one value. `COUNT(*)` counts the rows.
- **HAVING clause**: tests a condition on **each group** that GROUP BY made and keeps only the true groups. Its condition uses aggregate functions or the grouping column.

Picture a parcel sorting center. Checking boxes one by one on the conveyor and pulling out wet ones is `WHERE`. Bundling by neighborhood and then "send a truck only to neighborhoods with two or more boxes" is `HAVING`.

## Step by step

We start from the 9 rows of the view log table `VIEW_LOGS`. `ARTICLE_ID` says which article was read, and `DEVICE_TYPE` says on what device.

| LOG_ID | ARTICLE_ID | DEVICE_TYPE |
|---|---|---|
| 1 | 1 | MOBILE |
| 2 | 1 | PC |
| 3 | 2 | MOBILE |
| 4 | 3 | PC |
| 5 | 3 | MOBILE |
| 6 | 3 | PC |
| 7 | 2 | PC |
| 8 | 1 | MOBILE |
| 9 | 4 | PC |

Here is the query. It filters in two places.

```sql
SELECT ARTICLE_ID, COUNT(*) AS MOBILE_VIEWS
FROM VIEW_LOGS
WHERE DEVICE_TYPE = 'MOBILE'   -- (1) filter rows
GROUP BY ARTICLE_ID            -- (2) bundle by article
HAVING COUNT(*) >= 2           -- (3) filter groups
ORDER BY ARTICLE_ID;
```

::: sketch
```json
{"caption": "WHERE filters rows, GROUP BY bundles them, HAVING filters the groups", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "FROM", "add": [{"id": "st0", "type": "box", "x": 16, "y": 30, "w": 128, "h": 40, "label": "FROM", "size": 18}, {"id": "st1", "type": "box", "x": 16, "y": 92, "w": 128, "h": 40, "label": "WHERE", "size": 18}, {"id": "st2", "type": "box", "x": 16, "y": 154, "w": 128, "h": 40, "label": "GROUP BY", "size": 18}, {"id": "st3", "type": "box", "x": 16, "y": 216, "w": 128, "h": 40, "label": "HAVING", "size": 18}, {"id": "st4", "type": "box", "x": 16, "y": 278, "w": 128, "h": 40, "label": "SELECT", "size": 18}, {"id": "cur", "type": "box", "x": 11, "y": 25, "w": 138, "h": 50, "tone": "red"}, {"id": "r1", "type": "box", "x": 176, "y": 20, "w": 270, "h": 30, "label": "#1   doc 1   MOBILE", "size": 18}, {"id": "r2", "type": "box", "x": 176, "y": 56, "w": 270, "h": 30, "label": "#2   doc 1   PC", "size": 18}, {"id": "r3", "type": "box", "x": 176, "y": 92, "w": 270, "h": 30, "label": "#3   doc 2   MOBILE", "size": 18}, {"id": "r4", "type": "box", "x": 176, "y": 128, "w": 270, "h": 30, "label": "#4   doc 3   PC", "size": 18}, {"id": "r5", "type": "box", "x": 176, "y": 164, "w": 270, "h": 30, "label": "#5   doc 3   MOBILE", "size": 18}, {"id": "r6", "type": "box", "x": 176, "y": 200, "w": 270, "h": 30, "label": "#6   doc 3   PC", "size": 18}, {"id": "r7", "type": "box", "x": 176, "y": 236, "w": 270, "h": 30, "label": "#7   doc 2   PC", "size": 18}, {"id": "r8", "type": "box", "x": 176, "y": 272, "w": 270, "h": 30, "label": "#8   doc 1   MOBILE", "size": 18}, {"id": "r9", "type": "box", "x": 176, "y": 308, "w": 270, "h": 30, "label": "#9   doc 4   PC", "size": 18}], "note": "The table's **9 rows** come in as they are. The phone rows are #1, #3, #5, #8.", "guess": {"ask": "How many rows survive WHERE DEVICE_TYPE = 'MOBILE'?", "choices": ["3", "4", "5", "9"], "answer": ["4"]}}, {"title": "WHERE", "add": [{"id": "cur", "type": "box", "x": 11, "y": 87, "w": 138, "h": 50, "tone": "red"}, {"id": "r2", "type": "box", "x": 176, "y": 56, "w": 270, "h": 30, "label": "#2   doc 1   PC", "tone": "gray", "size": 18}, {"id": "x2", "type": "text", "x": 474, "y": 71, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r4", "type": "box", "x": 176, "y": 128, "w": 270, "h": 30, "label": "#4   doc 3   PC", "tone": "gray", "size": 18}, {"id": "x4", "type": "text", "x": 474, "y": 143, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r6", "type": "box", "x": 176, "y": 200, "w": 270, "h": 30, "label": "#6   doc 3   PC", "tone": "gray", "size": 18}, {"id": "x6", "type": "text", "x": 474, "y": 215, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r7", "type": "box", "x": 176, "y": 236, "w": 270, "h": 30, "label": "#7   doc 2   PC", "tone": "gray", "size": 18}, {"id": "x7", "type": "text", "x": 474, "y": 251, "label": "PC ✕", "tone": "red", "size": 18}, {"id": "r9", "type": "box", "x": 176, "y": 308, "w": 270, "h": 30, "label": "#9   doc 4   PC", "tone": "gray", "size": 18}, {"id": "x9", "type": "text", "x": 474, "y": 323, "label": "PC ✕", "tone": "red", "size": 18}], "note": "Each row is tested **on its own**. The 5 PC rows are false and drop; 4 rows stay. There are no groups yet, so COUNT(*) can't be used here.", "guess": {"ask": "How many groups after grouping by article?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "GROUP BY", "remove": ["r2", "r4", "r6", "r7", "r9", "x2", "x4", "x6", "x7", "x9"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 149, "w": 138, "h": 50, "tone": "red"}, {"id": "g1", "type": "box", "x": 170, "y": 16, "w": 282, "h": 74, "tone": "blue"}, {"id": "r1", "type": "box", "x": 176, "y": 20, "w": 270, "h": 30, "label": "#1   doc 1   MOBILE", "size": 18}, {"id": "r8", "type": "box", "x": 176, "y": 56, "w": 270, "h": 30, "label": "#8   doc 1   MOBILE", "size": 18}, {"id": "n1", "type": "text", "x": 474, "y": 35, "label": "2 rows", "tone": "blue", "size": 18}, {"id": "g2", "type": "box", "x": 170, "y": 104, "w": 282, "h": 38, "tone": "blue"}, {"id": "r3", "type": "box", "x": 176, "y": 108, "w": 270, "h": 30, "label": "#3   doc 2   MOBILE", "size": 18}, {"id": "n2", "type": "text", "x": 474, "y": 123, "label": "1 row", "tone": "blue", "size": 18}, {"id": "g3", "type": "box", "x": 170, "y": 156, "w": 282, "h": 38, "tone": "blue"}, {"id": "r5", "type": "box", "x": 176, "y": 160, "w": 270, "h": 30, "label": "#5   doc 3   MOBILE", "size": 18}, {"id": "n3", "type": "text", "x": 474, "y": 175, "label": "1 row", "tone": "blue", "size": 18}], "note": "Rows of the same article are bundled. Each bundle is now **one group**: doc 1 has 2, doc 2 has 1, doc 3 has 1.", "guess": {"ask": "Which group survives HAVING COUNT(*) >= 2?", "choices": ["doc 1", "doc 2", "doc 3", "none"], "answer": ["doc 1"]}}, {"title": "HAVING", "add": [{"id": "cur", "type": "box", "x": 11, "y": 211, "w": 138, "h": 50, "tone": "red"}, {"id": "g2", "type": "box", "x": 170, "y": 104, "w": 282, "h": 38, "tone": "gray"}, {"id": "r3", "type": "box", "x": 176, "y": 108, "w": 270, "h": 30, "label": "#3   doc 2   MOBILE", "tone": "gray", "size": 18}, {"id": "n2", "type": "text", "x": 474, "y": 123, "label": "1 < 2 ✕", "tone": "red", "size": 18}, {"id": "g3", "type": "box", "x": 170, "y": 156, "w": 282, "h": 38, "tone": "gray"}, {"id": "r5", "type": "box", "x": 176, "y": 160, "w": 270, "h": 30, "label": "#5   doc 3   MOBILE", "tone": "gray", "size": 18}, {"id": "n3", "type": "text", "x": 474, "y": 175, "label": "1 < 2 ✕", "tone": "red", "size": 18}], "note": "Now **each group** is tested. Docs 2 and 3 have only 1 row, so COUNT(*) >= 2 is false. Groups exist now, so an aggregate condition works.", "guess": {"ask": "What is MOBILE_VIEWS in the result?", "choices": ["1", "2", "3", "4"], "answer": ["2"]}}, {"title": "SELECT", "remove": ["g1", "n1", "r1", "r8", "g2", "n2", "r3", "g3", "n3", "r5"], "add": [{"id": "cur", "type": "box", "x": 11, "y": 273, "w": 138, "h": 50, "tone": "red"}, {"id": "o1", "type": "box", "x": 176, "y": 20, "w": 270, "h": 40, "label": "doc 1  ·  MOBILE_VIEWS 2", "tone": "blue", "size": 19}], "note": "Each surviving group becomes one line. The result is a single line: **doc 1, MOBILE_VIEWS 2**."}]}
```
:::

The left column is the processing order, and the red outline marks the clause at work. Gray means filtered out; a blue outline is a group. The last picture matches the real result.

Output (sqlite3; PostgreSQL 17 gives the same)

```text
ARTICLE_ID  MOBILE_VIEWS
----------  ------------
1           2
```

## Why it works

1. When `WHERE` runs there are no groups yet. You can't ask "how many rows are in this row's group?", so aggregate functions aren't allowed.
2. When `HAVING` runs, one line is one group. `DEVICE_TYPE` inside a group can hold several values, so a single row's column only makes sense wrapped in an aggregate.
3. A condition on the grouping column (`ARTICLE_ID <> 1`) gives the same result in either clause. Put it in `WHERE` anyway: fewer rows reach the grouping step, so there is less work.

## Where it breaks

- **An aggregate in WHERE is an error.** `WHERE COUNT(*) >= 2` failed with `aggregate functions are not allowed in WHERE` on PostgreSQL 17 and `misuse of aggregate: COUNT()` on sqlite3.
- **An alias in HAVING depends on the database.** `HAVING MOBILE_VIEWS >= 2` works on SQLite and MySQL but failed on PostgreSQL 17 with `column "mobile_views" does not exist`. PostgreSQL accepts aliases only in `GROUP BY` and `ORDER BY`. To work everywhere, repeat the expression: `HAVING COUNT(*) >= 2`.
- **An ungrouped column in HAVING has no meaning.** In the query below, article 1's group mixes MOBILE, PC and MOBILE. PostgreSQL refuses it, but SQLite tests the value from some row of the group and **quietly returns a result**. And `N` doesn't even count only phones.

```sql
SELECT ARTICLE_ID, COUNT(*) AS N FROM VIEW_LOGS
GROUP BY ARTICLE_ID HAVING DEVICE_TYPE = 'MOBILE';
```

Output (sqlite3, then PostgreSQL 17)

```text
ARTICLE_ID  N
----------  -
1           3
2           2
ERROR:  column "view_logs.device_type" must appear in the GROUP BY clause or be used in an aggregate function
LINE 2: GROUP BY ARTICLE_ID HAVING DEVICE_TYPE = 'MOBILE';
                                   ^
```

- **HAVING without GROUP BY** treats the whole table as one group. `SELECT COUNT(*) FROM VIEW_LOGS HAVING COUNT(*) > 100` returns 0 rows because there are only 9 (checked on PostgreSQL 17 and sqlite3).

## Compared with

:::: compare
::: col
**WHERE**

Runs before `GROUP BY`. Takes one row and decides true or false. Can't use aggregates.
:::
::: col
**HAVING**

Runs after `GROUP BY`. Takes one group and decides true or false. Uses aggregates like `COUNT(*)`.
:::
::::

::: fold
**If you know JavaScript**

Both are a `filter`, but they receive different things. The first `filter` gets a row object; the second gets a group (an array of rows). That's why only the second can ask about "the bundle", such as `rows.length`. `Object.groupBy` exists since Node 21.

```javascript
const logs = [[1, 1, "MOBILE"], [2, 1, "PC"], [3, 2, "MOBILE"], [4, 3, "PC"], [5, 3, "MOBILE"],
  [6, 3, "PC"], [7, 2, "PC"], [8, 1, "MOBILE"], [9, 4, "PC"]]
  .map(([id, articleId, device]) => ({ id, articleId, device }));

const mobile = logs.filter(r => r.device === "MOBILE");        // WHERE: gets one row
const groups = Object.groupBy(mobile, r => r.articleId);        // GROUP BY
const kept = Object.entries(groups)
  .filter(([, rows]) => rows.length >= 2)                       // HAVING: gets a group (array of rows)
  .map(([articleId, rows]) => ({ articleId, mobileViews: rows.length }));
console.log(kept);
```

Output

```text
[ { articleId: '1', mobileViews: 2 } ]
```
:::

## Check yourself

::: check
Delete the `WHERE` line from the query and keep only `HAVING`. How does the result change?

Every device is counted now. Article 1 has 3, article 2 has 2 and article 3 has 3, so all three stay; article 4 has 1 and drops. The row condition "phones only" is gone.
:::

::: check
Where should `ARTICLE_ID <> 1` go, `WHERE` or `HAVING`? Say why.

`WHERE`. The result is the same, but rows are removed before grouping, so `GROUP BY` and `COUNT` have less to do.
:::

::: check
Rebuild it without looking: start from the 9 rows and write down what is left after `WHERE`, after `GROUP BY` and after `HAVING`.

After `WHERE`, the 4 phone rows (#1, #3, #5, #8). After `GROUP BY`, three groups: article 1 (#1, #8), article 2 (#3), article 3 (#5). After `HAVING`, only article 1.
:::
