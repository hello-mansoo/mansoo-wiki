---
{
  "title": "JOIN types: INNER, OUTER and SELF JOIN",
  "summary": "Put matching rows from two tables side by side, and choose whether rows without a partner are dropped or kept with NULLs."
}
---
## Why bother?

You want "views per category". But the view-log table only has an article number, and the category lives in the article table. How do you count?

When data is split into tables by topic, what one screen needs ends up scattered across several tables. So each log row needs its article's category **put next to it**. That is a JOIN. The real question is what to do with rows that have no partner. Should an article with zero views stay in the result? What about a log that points to a deleted article? The answer decides which JOIN you need, and a wrong choice makes the numbers quietly wrong, with no error at all.

## Names first

- **JOIN**: an operation that pairs rows of two tables by a condition and puts each pair side by side.
- **Join condition**: the expression that decides which rows pair up, for example `ON A.ARTICLE_ID = V.ARTICLE_ID`.
- **INNER JOIN**: keeps only the pairs that matched. Plain `JOIN` means the same.
- **LEFT OUTER JOIN**: the matched pairs, plus every **left-table row** without a partner, with the right side left empty. `RIGHT JOIN` is the mirror image.
- **FULL OUTER JOIN**: keeps the partnerless rows from both sides.
- **NULL**: a marker meaning "no value here". Outer joins fill the empty side with NULL.
- **CROSS JOIN**: every possible pair, no condition. 3 rows and 4 rows give 12.
- **Self join**: the same table called under two names and joined with itself.
- **Fan-out**: in a one-to-many join, the "one" row gets copied once per match.

Think of a group photo. Photograph only the couples and you have INNER. Let the person on the left stand alone with an empty spot beside them and you have LEFT. Let anyone without a partner stand alone, on either side, and you have FULL.

## Where we start

Article table `A` has 3 rows and view-log table `V` has 4. Article 3 (notice) has no logs. Log 13 points to article 9, which doesn't exist: an "orphan row" that got in because nothing checked the column that points at another table (the foreign key).

| A.ARTICLE_ID | CATEGORY |
|---|---|
| 1 | account |
| 2 | billing |
| 3 | notice |

| V.LOG_ID | ARTICLE_ID | DEVICE |
|---|---|---|
| 10 | 1 | MOBILE |
| 11 | 1 | PC |
| 12 | 2 | PC |
| 13 | 9 | MOBILE |

## Step by step

The mental model is a **nested loop**. **Take the left table's rows one at a time, search the whole right table for rows where the condition is true, and make a pair for each.** What happens when there is no partner is what tells the JOIN types apart. Real databases find partners faster with hashing or sorting, but the result is the same.

::: sketch
```json
{"caption": "JOIN as a nested loop: which pairs and which lonely rows each JOIN keeps", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "Start", "add": [{"id": "ha", "type": "text", "x": 24, "y": 22, "label": "Articles A", "size": 18}, {"id": "hv", "type": "text", "x": 380, "y": 22, "label": "Logs V", "size": 18}, {"id": "hr", "type": "text", "x": 24, "y": 228, "label": "Result", "size": 18}, {"id": "a1", "type": "box", "x": 24, "y": 50, "w": 170, "h": 36, "label": "1 · account", "size": 20}, {"id": "a2", "type": "box", "x": 24, "y": 96, "w": 170, "h": 36, "label": "2 · billing", "size": 20}, {"id": "a3", "type": "box", "x": 24, "y": 142, "w": 170, "h": 36, "label": "3 · notice", "size": 20}, {"id": "v10", "type": "box", "x": 380, "y": 44, "w": 236, "h": 34, "label": "10 · doc 1 · MOBILE", "size": 18}, {"id": "v11", "type": "box", "x": 380, "y": 86, "w": 236, "h": 34, "label": "11 · doc 1 · PC", "size": 18}, {"id": "v12", "type": "box", "x": 380, "y": 128, "w": 236, "h": 34, "label": "12 · doc 2 · PC", "size": 18}, {"id": "v13", "type": "box", "x": 380, "y": 170, "w": 236, "h": 34, "label": "13 · doc 9 · MOBILE", "size": 18}], "note": "Article 3 (notice) has no logs. Log 13 points to article 9, which doesn't exist. We take one left row at a time and search the whole right table for partners.", "guess": {"ask": "How many pairs will article 1 make?", "choices": ["0", "1", "2", "4"], "answer": ["2"]}}, {"title": "doc 1", "add": [{"id": "a1", "type": "box", "x": 24, "y": 50, "w": 170, "h": 36, "label": "1 · account", "tone": "red", "size": 20}, {"id": "p1_10", "type": "line", "x": 194, "y": 68, "x2": 380, "y2": 61, "tone": "blue"}, {"id": "r0", "type": "box", "x": 24, "y": 250, "w": 270, "h": 30, "label": "1 · account · 10", "tone": "blue", "size": 18}, {"id": "t0", "type": "text", "x": 308, "y": 265, "label": "all three", "tone": "blue", "size": 18}, {"id": "p1_11", "type": "line", "x": 194, "y": 68, "x2": 380, "y2": 103, "tone": "blue"}, {"id": "r1", "type": "box", "x": 24, "y": 284, "w": 270, "h": 30, "label": "1 · account · 11", "tone": "blue", "size": 18}, {"id": "t1", "type": "text", "x": 308, "y": 299, "label": "all three", "tone": "blue", "size": 18}], "note": "Take article 1 and check all 4 logs. Logs 10 and 11 match, so **2 pairs** appear. Article 1's row is copied twice.", "guess": {"ask": "How many pairs will article 2 make?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "doc 2", "add": [{"id": "a1", "type": "box", "x": 24, "y": 50, "w": 170, "h": 36, "label": "1 · account", "size": 20}, {"id": "a2", "type": "box", "x": 24, "y": 96, "w": 170, "h": 36, "label": "2 · billing", "tone": "red", "size": 20}, {"id": "p2_12", "type": "line", "x": 194, "y": 114, "x2": 380, "y2": 145, "tone": "blue"}, {"id": "r2", "type": "box", "x": 24, "y": 318, "w": 270, "h": 30, "label": "2 · billing · 12", "tone": "blue", "size": 18}, {"id": "t2", "type": "text", "x": 308, "y": 333, "label": "all three", "tone": "blue", "size": 18}], "note": "Article 2 matches log 12 only. These three pairs have partners, so they appear in **INNER, LEFT and FULL alike**.", "guess": {"ask": "How many rows does article 3 add to an INNER JOIN?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "doc 3", "add": [{"id": "a2", "type": "box", "x": 24, "y": 96, "w": 170, "h": 36, "label": "2 · billing", "size": 20}, {"id": "a3", "type": "box", "x": 24, "y": 142, "w": 170, "h": 36, "label": "3 · notice", "tone": "red", "size": 20}, {"id": "r3", "type": "box", "x": 24, "y": 352, "w": 270, "h": 30, "label": "3 · notice · NULL", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t3", "type": "text", "x": 308, "y": 367, "label": "LEFT · FULL", "size": 18}], "note": "Article 3 has no partner. **INNER keeps nothing**; LEFT and FULL keep one row with the right side filled with NULL (yellow).", "guess": {"ask": "Log 13 never found a partner. Where does it stay?", "choices": ["INNER", "LEFT", "FULL"], "answer": ["FULL"]}}, {"title": "Leftover log 13", "add": [{"id": "a3", "type": "box", "x": 24, "y": 142, "w": 170, "h": 36, "label": "3 · notice", "size": 20}, {"id": "v13", "type": "box", "x": 380, "y": 170, "w": 236, "h": 34, "label": "13 · doc 9 · MOBILE", "tone": "red", "size": 18}, {"id": "r4", "type": "box", "x": 24, "y": 386, "w": 270, "h": 30, "label": "NULL · NULL · 13", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t4", "type": "text", "x": 308, "y": 401, "label": "FULL only", "size": 18}], "note": "All left rows are done, and log 13 never paired up. **Only FULL JOIN** keeps it, with the left side filled with NULL. RIGHT JOIN would too."}, {"title": "Tally", "add": [{"id": "v13", "type": "box", "x": 380, "y": 170, "w": 236, "h": 34, "label": "13 · doc 9 · MOBILE", "size": 18}, {"id": "c0", "type": "text", "x": 470, "y": 280, "label": "INNER 3 rows", "size": 22}, {"id": "c1", "type": "text", "x": 470, "y": 326, "label": "LEFT 4 rows", "size": 22}, {"id": "c2", "type": "text", "x": 470, "y": 372, "label": "FULL 5 rows", "size": 22}], "note": "Pairs only: INNER, **3 rows**. Plus lonely left rows: LEFT, **4 rows**. Plus lonely rows from both sides: FULL, **5 rows**."}]}
```
:::

The red frame is the row just taken; blue lines are the partners it found. In the result area, blue lines are matched pairs and yellow lines are rows whose empty side was filled with NULL. The words beside each line say which JOINs keep it.

Here are the three JOINs run on the same tables in sqlite3.

```sql
SELECT A.ARTICLE_ID, A.CATEGORY, V.LOG_ID FROM A JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID;
SELECT A.ARTICLE_ID, A.CATEGORY, V.LOG_ID FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID;
SELECT A.ARTICLE_ID, A.CATEGORY, V.LOG_ID FROM A FULL JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID;
```

Output (`sqlite3 -nullvalue NULL`)

```text
ARTICLE_ID  CATEGORY  LOG_ID
----------  --------  ------
1           account   10
1           account   11
2           billing   12
ARTICLE_ID  CATEGORY  LOG_ID
----------  --------  ------
1           account   10
1           account   11
2           billing   12
3           notice    NULL
ARTICLE_ID  CATEGORY  LOG_ID
----------  --------  ------
1           account   10
1           account   11
2           billing   12
3           notice    NULL
NULL        NULL      13
```

## Why it works

1. One row of a JOIN result is "one left row paired with one right row".
2. So two partners mean two pairs. In a one-to-many join the "one" side is copied N times, and a later `COUNT(*)` per article counts the many-side rows, not articles.
3. Without a partner there is no pair to make. An outer join therefore makes a fake partner filled with NULL. That NULL means "there was no partner".
4. That's why "find what's missing" is `LEFT JOIN … WHERE V.LOG_ID IS NULL`: only the partnerless left rows have NULL in the right-side key.

::: why
A JOIN makes pairs. Several partners mean more lines; no partner leaves just one choice: fill the gap with NULL or drop the row.
:::

## Where it breaks

**Filter the right table in WHERE after a LEFT JOIN and you get an INNER JOIN.** You want mobile views per article, zeros included. Put the condition in WHERE and the partnerless rows have NULL in `V.DEVICE`, so the comparison becomes "unknown" and the row disappears. Put conditions on the right table in `ON`.

```sql
SELECT A.ARTICLE_ID, COUNT(V.LOG_ID) AS MOBILE          -- condition in WHERE
FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID
WHERE V.DEVICE = 'MOBILE'
GROUP BY A.ARTICLE_ID;
SELECT A.ARTICLE_ID, COUNT(V.LOG_ID) AS MOBILE          -- condition in ON
FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID AND V.DEVICE = 'MOBILE'
GROUP BY A.ARTICLE_ID;
```

Output

```text
ARTICLE_ID  MOBILE
----------  ------
1           1
ARTICLE_ID  MOBILE
----------  ------
1           1
2           0
3           0
```

**Join two one-to-many tables at once and the counts multiply (fan-out).** Article 1 has 2 logs and 2 comments (table `C`). Join all three in one go and you get 2 × 2 = 4 rows.

```sql
CREATE TABLE C (COMMENT_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER);
INSERT INTO C VALUES (100, 1), (101, 1);
SELECT A.ARTICLE_ID,
       COUNT(V.LOG_ID)              AS LOGS_WRONG,
       COUNT(C.COMMENT_ID)          AS COMMENTS_WRONG,
       COUNT(DISTINCT V.LOG_ID)     AS LOGS,
       COUNT(DISTINCT C.COMMENT_ID) AS COMMENTS
FROM A
LEFT JOIN V ON V.ARTICLE_ID = A.ARTICLE_ID
LEFT JOIN C ON C.ARTICLE_ID = A.ARTICLE_ID
GROUP BY A.ARTICLE_ID;
```

Output

```text
ARTICLE_ID  LOGS_WRONG  COMMENTS_WRONG  LOGS  COMMENTS
----------  ----------  --------------  ----  --------
1           4           4               2     2
2           1           0               1     0
3           0           0               0     0
```

`COUNT(DISTINCT …)` patches counts, but nothing like it patches `SUM`: the same amount gets added twice. The safe way is to aggregate each table per article first, then join the results.

**Joining a table with itself (self join) has the same partner problem.** To find "my manager's name" in an employee table, match the `MANAGER_ID` of the employee role `E` to the `ID` of the manager role `M`.

```sql
CREATE TABLE EMP (ID INTEGER PRIMARY KEY, NAME TEXT, MANAGER_ID INTEGER);
INSERT INTO EMP VALUES (1, 'Kim', NULL), (2, 'Lee', 1), (3, 'Park', 1), (4, 'Choi', 2);
SELECT E.NAME AS EMPLOYEE, M.NAME AS MANAGER
FROM EMP E LEFT JOIN EMP M ON E.MANAGER_ID = M.ID
ORDER BY E.ID;
```

Output

```text
EMPLOYEE  MANAGER
--------  -------
Kim       NULL
Lee       Kim
Park      Kim
Choi      Lee
```

Kim has no manager, so without a LEFT JOIN Kim vanishes from the result.

**Support differs by database.** MySQL 8.4's JOIN syntax has no FULL OUTER JOIN, so people stack a LEFT and a RIGHT result on top of each other with UNION. SQLite supports RIGHT and FULL JOIN from 3.39.0. PostgreSQL supports them all.

## Compared with

:::: compare
::: col
**JOIN: put the partner beside you**

One line per partner. Two partners, two lines. Use it when you need values from the right table (device, time spent).
:::
::: col
**EXISTS: just ask whether a partner exists**

The left row appears once, however many partners it has. Use it when only "is there any?" matters, like "articles viewed at least once".
:::
::::

A spreadsheet VLOOKUP that fetches each log's category is a similar job. The difference: VLOOKUP brings one value into one cell, so several partners never add lines, and when nothing matches it shows the `#N/A` error. A JOIN makes one line per partner, and for rows with no partner you choose: drop them (INNER) or keep them with NULLs (OUTER).

::: fold
**If you know JavaScript**

Here is a hand-written LEFT JOIN. Building a `Map` of the right table grouped by key first is the same idea as a hash join. When there is no partner, `[null]` keeps one line.

```javascript
const articles = [{ id: 1, category: "account" }, { id: 2, category: "billing" }, { id: 3, category: "notice" }];
const logs = [{ logId: 10, articleId: 1 }, { logId: 11, articleId: 1 }, { logId: 12, articleId: 2 }, { logId: 13, articleId: 9 }];

const byArticle = Map.groupBy(logs, r => r.articleId);
const leftJoin = articles.flatMap(a =>
  (byArticle.get(a.id) ?? [null])
    .map(r => [a.id, a.category, r?.logId ?? null]));
console.log(leftJoin);
```

Output

```text
[
  [ 1, 'account', 10 ],
  [ 1, 'account', 11 ],
  [ 2, 'billing', 12 ],
  [ 3, 'notice', null ]
]
```

In SQL the database chooses between a nested loop, a hash join and a merge join. The query plan shows which one it picked.
:::

## Check yourself

::: check
Why does article 1 appear twice in the INNER JOIN result, and what does a per-article `COUNT(*)` count after that? Say it in your own words.

Article 1 has two logs, so two pairs were made. A `COUNT(*)` grouped by article then counts that article's view logs, not articles.
:::

::: check
Without looking, write a query that finds "articles never viewed". Which line of the picture is the answer?

`SELECT A.ARTICLE_ID FROM A LEFT JOIN V ON A.ARTICLE_ID = V.ARTICLE_ID WHERE V.LOG_ID IS NULL;` The yellow line "3 · notice · NULL" is the answer.
:::

::: check
Why does a condition on the right table, placed in WHERE, turn a LEFT JOIN into something like an INNER JOIN?

Partnerless rows have NULL on the right side. Comparing NULL gives "unknown", and WHERE keeps only rows that are true, so the rows the outer join saved disappear again.
:::
