---
{
  "title": "CASE WHEN and conditional aggregation",
  "summary": "Put CASE WHEN inside an aggregate function to count several conditions side by side from one grouping."
}
---
## Why bother?

"Can I see, for each article, the total views and the phone views side by side on one line?" Filtering with `WHERE DEVICE_TYPE = 'MOBILE'` gives the phone count but loses the total. Running two queries and gluing them together is long and slow.

Conditional aggregation **doesn't delete rows.** It gives each row "1 if the condition holds, 0 if not" and adds those up. So from one grouping you can count as many conditions as you have columns.

## Names first

- **CASE expression**: SQL's "if". You write `CASE WHEN condition THEN value … ELSE value END`. It returns the value of the first true condition from the top; if none matches, the ELSE value. **With no ELSE, it returns NULL (no value).**
- **Conditional aggregation**: putting CASE inside an aggregate function so it counts or adds only the rows that meet a condition.
- **FILTER clause**: the standard syntax `COUNT(*) FILTER (WHERE condition)`, which does the same job. PostgreSQL and SQLite (from 3.30.0) support it; the MySQL 8.4 aggregate function docs don't list it.
- **Pivot**: a table where values spread over rows (PC, MOBILE) are spread out as columns.

Think of an attendance sheet. Next to each name you write "1 if present, 0 if not" and add down the column to get attendance. Add one more column, "1 if late", and the same sheet gives the late count too.

## Step by step

Article 1 has 3 view logs: #1 MOBILE, #2 PC and #8 MOBILE. CASE gives each row one value, and the aggregate function folds those values.

::: sketch
```json
{"caption": "CASE marks each row 1, 0 or NULL; SUM and COUNT fold the marks (article 1)", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "Start", "add": [{"id": "h0", "type": "text", "x": 20, "y": 34, "label": "Article 1 rows", "tone": "mute", "size": 18}, {"id": "h1", "type": "text", "x": 236, "y": 22, "label": "THEN 1 ELSE 0", "size": 18}, {"id": "h2", "type": "text", "x": 430, "y": 22, "label": "THEN 1 (no ELSE)", "size": 18}, {"id": "h1b", "type": "text", "x": 236, "y": 46, "label": "→ SUM", "tone": "mute", "size": 18}, {"id": "h2b", "type": "text", "x": 430, "y": 46, "label": "→ COUNT", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 20, "y": 74, "w": 190, "h": 40, "label": "#1  MOBILE", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 124, "w": 190, "h": 40, "label": "#2  PC", "size": 20}, {"id": "r8", "type": "box", "x": 20, "y": 174, "w": 190, "h": 40, "label": "#8  MOBILE", "size": 20}, {"id": "a1", "type": "box", "x": 236, "y": 74, "w": 170, "h": 40, "tone": "gray"}, {"id": "a2", "type": "box", "x": 236, "y": 124, "w": 170, "h": 40, "tone": "gray"}, {"id": "a8", "type": "box", "x": 236, "y": 174, "w": 170, "h": 40, "tone": "gray"}, {"id": "b1", "type": "box", "x": 430, "y": 74, "w": 190, "h": 40, "tone": "gray"}, {"id": "b2", "type": "box", "x": 430, "y": 124, "w": 190, "h": 40, "tone": "gray"}, {"id": "b8", "type": "box", "x": 430, "y": 174, "w": 190, "h": 40, "tone": "gray"}], "note": "Article 1 has three rows, and both CASE columns are still empty. Both test DEVICE_TYPE = 'MOBILE'; only the ELSE differs.", "guess": {"ask": "#1 (MOBILE): the two cells?", "choices": ["1 / 1", "1 / NULL", "0 / NULL"], "answer": ["1 / 1"]}}, {"title": "#1", "add": [{"id": "r1", "type": "box", "x": 20, "y": 74, "w": 190, "h": 40, "label": "#1  MOBILE", "tone": "red", "size": 20}, {"id": "a1", "type": "box", "x": 236, "y": 74, "w": 170, "h": 40, "label": "1", "tone": "blue", "size": 20}, {"id": "b1", "type": "box", "x": 430, "y": 74, "w": 190, "h": 40, "label": "1", "tone": "blue", "size": 20}], "note": "It's MOBILE, so the condition is true. Both CASEs return the THEN value **1**.", "guess": {"ask": "#2 (PC): the two cells?", "choices": ["0 / 0", "0 / NULL", "NULL / NULL"], "answer": ["0 / NULL"]}}, {"title": "#2", "add": [{"id": "r1", "type": "box", "x": 20, "y": 74, "w": 190, "h": 40, "label": "#1  MOBILE", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 124, "w": 190, "h": 40, "label": "#2  PC", "tone": "red", "size": 20}, {"id": "a2", "type": "box", "x": 236, "y": 124, "w": 170, "h": 40, "label": "0", "tone": "blue", "size": 20}, {"id": "b2", "type": "box", "x": 430, "y": 124, "w": 190, "h": 40, "label": "NULL", "tone": "yellow", "fill": "hachure", "size": 20}], "note": "It's PC, so the condition is false. The middle CASE returns its ELSE value **0**; the right one has no ELSE, so it returns **NULL**."}, {"title": "#8", "add": [{"id": "r2", "type": "box", "x": 20, "y": 124, "w": 190, "h": 40, "label": "#2  PC", "size": 20}, {"id": "r8", "type": "box", "x": 20, "y": 174, "w": 190, "h": 40, "label": "#8  MOBILE", "tone": "red", "size": 20}, {"id": "a8", "type": "box", "x": 236, "y": 174, "w": 170, "h": 40, "label": "1", "tone": "blue", "size": 20}, {"id": "b8", "type": "box", "x": 430, "y": 174, "w": 190, "h": 40, "label": "1", "tone": "blue", "size": 20}], "note": "#8 is MOBILE too, so both cells are 1. No row was deleted; each just got a mark.", "guess": {"ask": "SUM of the middle column?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "SUM and COUNT", "add": [{"id": "r8", "type": "box", "x": 20, "y": 174, "w": 190, "h": 40, "label": "#8  MOBILE", "size": 20}, {"id": "ag0", "type": "text", "x": 20, "y": 258, "label": "Fold", "tone": "mute", "size": 18}, {"id": "s1", "type": "box", "x": 236, "y": 238, "w": 170, "h": 40, "label": "SUM = 2", "tone": "blue", "size": 20}, {"id": "s2", "type": "box", "x": 430, "y": 238, "w": 190, "h": 40, "label": "COUNT = 2", "tone": "blue", "size": 20}], "note": "Middle: 1 + 0 + 1 = **2**. Right: COUNT skips the NULL, so **2**. Both are the correct phone count.", "guess": {"ask": "COUNT on the middle column?", "choices": ["0", "2", "3"], "answer": ["3"]}}, {"title": "The common mistake", "add": [{"id": "bg0", "type": "text", "x": 20, "y": 316, "label": "Mistake", "tone": "red", "size": 18}, {"id": "bug", "type": "box", "x": 236, "y": 296, "w": 170, "h": 40, "label": "COUNT = 3", "tone": "red", "size": 20}, {"id": "bug2", "type": "text", "x": 430, "y": 316, "label": "= all rows", "tone": "red", "size": 18}], "note": "COUNT counts every value that isn't NULL. 0 is a value, so it gives **3**: all the rows. Articles 2, 3, 4 give 2, 3, 1: their row counts too. So: ELSE 0 with SUM, no ELSE with COUNT."}]}
```
:::

The middle column is the CASE with `ELSE 0`; the right column is the CASE without ELSE. Yellow cells are NULL. The red number in the last picture is a common mistake.

Here is the same count for every article, written four ways. The last column, `M_BUG`, is that mistake.

```sql
SELECT ARTICLE_ID,
       COUNT(*)                                                  AS VIEWS,
       SUM(CASE WHEN DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END)   AS M_SUM,
       COUNT(CASE WHEN DEVICE_TYPE = 'MOBILE' THEN 1 END)        AS M_COUNT,
       COUNT(*) FILTER (WHERE DEVICE_TYPE = 'MOBILE')            AS M_FILTER,
       COUNT(CASE WHEN DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END) AS M_BUG
FROM VIEW_LOGS
GROUP BY ARTICLE_ID
ORDER BY ARTICLE_ID;
```

Output (sqlite3; PostgreSQL 17 gives the same numbers)

```text
ARTICLE_ID  VIEWS  M_SUM  M_COUNT  M_FILTER  M_BUG
----------  -----  -----  -------  --------  -----
1           3      2      2        2         3
2           2      1      1        1         2
3           3      1      1        1         3
4           1      0      0        0         1
```

`M_BUG` is identical to `VIEWS`. `COUNT` counts every value that isn't NULL, and 0 isn't NULL. So pair them up: **ELSE 0 with SUM, no ELSE with COUNT**.

One column per condition gives a pivot in one go. `FOCUS` below counts views that stayed at least the overall average (60 seconds). The overall average must not depend on the group, so a subquery computes it over the whole table before grouping.

```sql
SELECT A.CATEGORY,
       SUM(CASE WHEN V.DEVICE_TYPE = 'PC'     THEN 1 ELSE 0 END) AS PC,
       SUM(CASE WHEN V.DEVICE_TYPE = 'MOBILE' THEN 1 ELSE 0 END) AS MOBILE,
       SUM(CASE WHEN V.STAY_SECONDS >= (SELECT AVG(STAY_SECONDS) FROM VIEW_LOGS)
                THEN 1 ELSE 0 END)                               AS FOCUS
FROM ARTICLES A JOIN VIEW_LOGS V ON A.ARTICLE_ID = V.ARTICLE_ID
GROUP BY A.CATEGORY
ORDER BY A.CATEGORY;
```

Output (sqlite3)

```text
CATEGORY  PC  MOBILE  FOCUS
--------  --  ------  -----
account   2   3       4
billing   2   1       1
notice    1   0       1
```

## Why it works

1. An aggregate function only "folds every row of the group". What it folds is decided, row by row, by the expression in its parentheses.
2. So turn that expression into 1 or 0 (or 1 or NULL) depending on a condition, and you get the count of rows meeting it.
3. No rows are deleted, so one group can count several conditions independently. `WHERE` applies the same filter to every column, so it allows only one condition.

## Where it breaks

- **Adding true/false directly depends on the database.** `SUM(DEVICE_TYPE = 'MOBILE')` gave 2, 1, 1, 0 on sqlite3, but PostgreSQL 17 failed with `function sum(boolean) does not exist`. `SUM(CASE …)` works everywhere.
- **Ratios hit integer division.** `2 * 100 / 3` was 66 on both sqlite3 and PostgreSQL 17. Mix in a decimal like `* 100.0`, or, if you only compare, switch to multiplication: `MOBILE * 2 >= VIEWS`.
- **In CASE, the higher condition wins.** Write `WHEN STAY >= 60 THEN 'mid' WHEN STAY >= 120 THEN 'long'` and 130 seconds becomes 'mid', so 'long' never appears. Put the narrower condition first.

## Compared with

:::: compare
::: col
**Filtering with WHERE**

Deletes rows. You get the phone count but lose the total. Only one count is possible.
:::
::: col
**Counting with CASE**

Keeps rows and only marks 1 or 0. Total, phone and long-stay counts sit side by side on one line.
:::
::::

::: fold
**If you know JavaScript**

The ternary `? 1 : 0` is `CASE WHEN … THEN 1 ELSE 0 END`, and the running sum in `reduce` is `SUM`. In JavaScript `true + 0` is 1, but SQL differs by database, so spell it out with CASE.

```javascript
const devices = ["MOBILE", "PC", "MOBILE"];                  // article 1's three logs
const mobile = devices.reduce((n, d) => n + (d === "MOBILE" ? 1 : 0), 0);
console.log(mobile, true + 0);
```

Output

```text
2 1
```
:::

## Check yourself

::: check
Explain with NULL why `COUNT(CASE WHEN … THEN 1 ELSE 0 END)` returns the total row count.

`COUNT` counts values that aren't NULL. With `ELSE 0`, rows that fail the condition still carry the value 0, so every row is counted. With `COUNT`, drop the ELSE so failing rows become NULL.
:::

::: check
Write one query that gives, per category, "PC views, phone views, and phone views of 60 seconds or more". How do you write the third column's condition?

`SUM(CASE WHEN V.DEVICE_TYPE = 'MOBILE' AND V.STAY_SECONDS >= 60 THEN 1 ELSE 0 END)`. Join the two conditions with AND inside one CASE.
:::

::: check
Rebuild it without looking: fill both CASE columns for article 3's logs (#4 PC, #5 MOBILE, #6 PC) and compute `SUM` and `COUNT`.

The `ELSE 0` column is 0, 1, 0, so `SUM` is 1. The no-ELSE column is NULL, 1, NULL, so `COUNT` is also 1. Using `COUNT` on the first column would give 3.
:::
