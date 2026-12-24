---
{
  "title": "Window functions (OVER, PARTITION BY, frame)",
  "summary": "Keep every row and attach a value computed from the other rows in its group: a rank, a running total, yesterday's value."
}
---
## Why bother?

You want each day's views next to "the total so far". How do you get that? Related questions come up too.

- For each category, show the whole row of **its busiest day**.
- Show how much a day grew **compared with the day before**.

GROUP BY folds each group into one line, so the per-day rows vanish. Joining the table with itself works, but the query gets long and slow. A window function **leaves the rows alone**: for each row it looks at "the other rows in the same bundle", as if through a window, and writes the result in a column beside it.

## Names first

- **Window function**: a function of the shape `function() OVER (…)`. With `OVER`, rows are not folded. MySQL supports them from 8.0.
- **Partition**: a bundle made with `PARTITION BY column`. Computation stays inside one partition and starts over when the partition changes. Leave it out and the whole table is one partition.
- **Order inside the partition**: set with `OVER (… ORDER BY column)`. It defines "the previous row" and "so far". It is separate from the `ORDER BY` at the end of the query, which sorts the result.
- **Frame**: the range of rows fed into the calculation for the current row. For example, `ROWS BETWEEN 1 PRECEDING AND CURRENT ROW` is the row just before plus the current row.
- **Running total**: the sum from the first row up to the current row.
- **Ranking functions**: `ROW_NUMBER` gives ties different numbers (1, 2, 3). `RANK` gives ties the same rank and then skips (1, 1, 3). `DENSE_RANK` doesn't skip (1, 1, 2).
- **LAG / LEAD**: the value from the row just before / just after, in partition order. `LAG` on the first row is NULL, since there is no row before it.

Picture a library reading room. The rooms divided by walls are partitions, and how wide your window is from your seat is the frame. You never leave your seat (no folding); you just look through the window and calculate.

## Where we start

Seven rows of daily views per category. This SQL creates them.

```sql
CREATE TABLE DAILY (CATEGORY TEXT, DAY INTEGER, VIEWS INTEGER);
INSERT INTO DAILY VALUES ('account', 1, 3), ('account', 2, 5), ('account', 3, 5), ('account', 4, 2),
                         ('billing', 1, 4), ('billing', 2, 1), ('billing', 3, 6);
```

| CATEGORY | DAY | VIEWS |
|---|---|---|
| account | 1 | 3 |
| account | 2 | 5 |
| account | 3 | 5 |
| account | 4 | 2 |
| billing | 1 | 4 |
| billing | 2 | 1 |
| billing | 3 | 6 |

## Step by step

The rule: **inside the same partition, look only at the rows in the frame, compute, and write the result next to the current row. No row is ever removed.** Let's follow one running total first: `SUM(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY)`.

::: sketch
```json
{"caption": "SUM(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY): the frame grows row by row and restarts per partition", "kind": "frames", "width": 640, "height": 384, "frames": [{"title": "Start", "add": [{"id": "h1", "type": "text", "x": 34, "y": 26, "label": "CATEGORY", "size": 18}, {"id": "h2", "type": "text", "x": 162, "y": 26, "label": "DAY", "size": 18}, {"id": "h3", "type": "text", "x": 240, "y": 26, "label": "VIEWS", "size": 18}, {"id": "h4", "type": "text", "x": 328, "y": 26, "label": "RUNNING", "size": 18}, {"id": "caccount", "type": "box", "x": 34, "y": 52, "w": 120, "h": 152, "label": "account", "size": 20}, {"id": "cbilling", "type": "box", "x": 34, "y": 234, "w": 120, "h": 112, "label": "billing", "size": 20}, {"id": "d0", "type": "box", "x": 162, "y": 52, "w": 70, "h": 32, "label": "1", "size": 20}, {"id": "v0", "type": "box", "x": 240, "y": 52, "w": 80, "h": 32, "label": "3", "size": 20}, {"id": "d1", "type": "box", "x": 162, "y": 92, "w": 70, "h": 32, "label": "2", "size": 20}, {"id": "v1", "type": "box", "x": 240, "y": 92, "w": 80, "h": 32, "label": "5", "size": 20}, {"id": "d2", "type": "box", "x": 162, "y": 132, "w": 70, "h": 32, "label": "3", "size": 20}, {"id": "v2", "type": "box", "x": 240, "y": 132, "w": 80, "h": 32, "label": "5", "size": 20}, {"id": "d3", "type": "box", "x": 162, "y": 172, "w": 70, "h": 32, "label": "4", "size": 20}, {"id": "v3", "type": "box", "x": 240, "y": 172, "w": 80, "h": 32, "label": "2", "size": 20}, {"id": "d4", "type": "box", "x": 162, "y": 234, "w": 70, "h": 32, "label": "1", "size": 20}, {"id": "v4", "type": "box", "x": 240, "y": 234, "w": 80, "h": 32, "label": "4", "size": 20}, {"id": "d5", "type": "box", "x": 162, "y": 274, "w": 70, "h": 32, "label": "2", "size": 20}, {"id": "v5", "type": "box", "x": 240, "y": 274, "w": 80, "h": 32, "label": "1", "size": 20}, {"id": "d6", "type": "box", "x": 162, "y": 314, "w": 70, "h": 32, "label": "3", "size": 20}, {"id": "v6", "type": "box", "x": 240, "y": 314, "w": 80, "h": 32, "label": "6", "size": 20}], "note": "Seven rows split into **two partitions** by category. No row disappears. Now we walk down in DAY order and write a running total.", "guess": {"ask": "RUNNING for account, DAY 1?", "choices": ["3", "5", "8"], "answer": ["3"]}}, {"title": "account DAY 1", "add": [{"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 42, "tone": "blue"}, {"id": "s0", "type": "box", "x": 328, "y": 52, "w": 104, "h": 32, "label": "3", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 68, "label": "3 = 3", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 38, "label": "frame: DAY 1", "tone": "blue", "size": 18}], "note": "First row of partition account. The default frame is 'from the partition's start to this row', so it holds this row only: **3**."}, {"title": "account DAY 2", "add": [{"id": "s0", "type": "box", "x": 328, "y": 52, "w": 104, "h": 32, "label": "3", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 82, "tone": "blue"}, {"id": "s1", "type": "box", "x": 328, "y": 92, "w": 104, "h": 32, "label": "8", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 108, "label": "3 + 5 = 8", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 78, "label": "frame: DAY 1–2", "tone": "blue", "size": 18}], "note": "The current row moves down to DAY 2 and the frame grows by one row: 3 + 5, so **8**.", "guess": {"ask": "RUNNING for DAY 3?", "choices": ["10", "13", "15"], "answer": ["13"]}}, {"title": "account DAY 3", "add": [{"id": "s1", "type": "box", "x": 328, "y": 92, "w": 104, "h": 32, "label": "8", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 122, "tone": "blue"}, {"id": "s2", "type": "box", "x": 328, "y": 132, "w": 104, "h": 32, "label": "13", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 148, "label": "3 + 5 + 5 = 13", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 118, "label": "frame: DAY 1–3", "tone": "blue", "size": 18}], "note": "The current row moves down to DAY 3 and the frame grows by one row: 3 + 5 + 5, so **13**."}, {"title": "account DAY 4", "add": [{"id": "s2", "type": "box", "x": 328, "y": 132, "w": 104, "h": 32, "label": "13", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 47, "w": 282, "h": 162, "tone": "blue"}, {"id": "s3", "type": "box", "x": 328, "y": 172, "w": 104, "h": 32, "label": "15", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 188, "label": "3 + 5 + 5 + 2 = 15", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 158, "label": "frame: DAY 1–4", "tone": "blue", "size": 18}], "note": "The current row moves down to DAY 4 and the frame grows by one row: 3 + 5 + 5 + 2, so **15**.", "guess": {"ask": "RUNNING for billing, DAY 1?", "choices": ["4", "15", "19"], "answer": ["4"]}}, {"title": "billing DAY 1", "add": [{"id": "s3", "type": "box", "x": 328, "y": 172, "w": 104, "h": 32, "label": "15", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 229, "w": 282, "h": 42, "tone": "blue"}, {"id": "s4", "type": "box", "x": 328, "y": 234, "w": 104, "h": 32, "label": "4", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 250, "label": "4 = 4", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 220, "label": "frame: DAY 1", "tone": "blue", "size": 18}], "note": "The partition changed to billing. The frame **starts over**, so account's 15 is not carried. The running total is 4."}, {"title": "billing DAY 2", "add": [{"id": "s4", "type": "box", "x": 328, "y": 234, "w": 104, "h": 32, "label": "4", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 229, "w": 282, "h": 82, "tone": "blue"}, {"id": "s5", "type": "box", "x": 328, "y": 274, "w": 104, "h": 32, "label": "5", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 290, "label": "4 + 1 = 5", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 260, "label": "frame: DAY 1–2", "tone": "blue", "size": 18}], "note": "The current row moves down to DAY 2 and the frame grows by one row: 4 + 1, so **5**.", "guess": {"ask": "RUNNING for billing, DAY 3?", "choices": ["6", "11", "26"], "answer": ["11"]}}, {"title": "billing DAY 3", "add": [{"id": "s5", "type": "box", "x": 328, "y": 274, "w": 104, "h": 32, "label": "5", "size": 20}, {"id": "fr", "type": "box", "x": 156, "y": 229, "w": 282, "h": 122, "tone": "blue"}, {"id": "s6", "type": "box", "x": 328, "y": 314, "w": 104, "h": 32, "label": "11", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 452, "y": 330, "label": "4 + 1 + 6 = 11", "tone": "red", "size": 20}, {"id": "fd", "type": "text", "x": 452, "y": 300, "label": "frame: DAY 1–3", "tone": "blue", "size": 18}], "note": "The current row moves down to DAY 3 and the frame grows by one row: 4 + 1 + 6, so **11**."}, {"title": "Done", "remove": ["fr", "fx", "fd"], "add": [{"id": "s6", "type": "box", "x": 328, "y": 314, "w": 104, "h": 32, "label": "11", "size": 20}], "note": "Still **all 7 rows**, just one computed column more. GROUP BY would have folded each category into one line, leaving 2."}]}
```
:::

The blue frame is the current row's frame, and the red cell is the running value just written. The formula on the right adds up the values inside the frame. Watch the moment the frame shrinks as we move into billing.

The same way, here are day-over-day change (`LAG`) and three kinds of rank in one query.

```sql
SELECT CATEGORY, DAY, VIEWS,
       SUM(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY)          AS RUNNING,
       VIEWS - LAG(VIEWS) OVER (PARTITION BY CATEGORY ORDER BY DAY)  AS DIFF,
       ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) AS RN,
       RANK()       OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) AS RNK,
       DENSE_RANK() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) AS DRNK
FROM DAILY
ORDER BY CATEGORY, DAY;
```

Output (`sqlite3 -nullvalue NULL`; PostgreSQL 17 gives the same values)

```text
CATEGORY  DAY  VIEWS  RUNNING  DIFF  RN  RNK  DRNK
--------  ---  -----  -------  ----  --  ---  ----
account   1    3      3        NULL  3   3    2
account   2    5      8        2     1   1    1
account   3    5      13       0     2   1    1
account   4    2      15       -3    4   4    3
billing   1    4      4        NULL  2   2    2
billing   2    1      5        -3    3   3    3
billing   3    6      11       5     1   1    1
```

- **DIFF** is today's value minus the previous row's. The first row of each partition has no previous row, so it is NULL.
- **Ranks** order account by VIEWS, largest first (5, 5, 3, 2). The tie on DAY 2 and DAY 3 is where the three functions differ. DAY 1, with 3 views, has two first places ahead of it: third by `RANK`, second by `DENSE_RANK`, which doesn't skip.

## Why it works

1. Window functions are computed in the `SELECT` step. By then every row exists, so each row can see the other rows of its partition.
2. The result is one value attached to one row, so the row count never drops. That's how "the row's own data" and "its bundle's data" sit on one line.
3. The partition cuts the range, the order inside it defines "before" and "so far", and the frame picks how many of those rows to use. The three move independently, and their combinations give ranks, running totals, moving averages and day-over-day change.

::: why
If GROUP BY is "many rows → one line", a window function is "many rows → many rows, each looking at its own bundle".
:::

## Where it breaks

**Not allowed in WHERE.** WHERE runs before SELECT. To get "each category's top day", wrap the query once and filter outside. `DAY` is the second sort key, so ties resolve to one row. This runs right after creating the table above.

```sql
SELECT CATEGORY, DAY, VIEWS FROM DAILY
WHERE ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC) = 1;
SELECT CATEGORY, DAY, VIEWS
FROM (SELECT D.*, ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC, DAY) AS RN
      FROM DAILY D) T
WHERE RN = 1;
```

Output (sqlite3)

```text
Parse error near line 4: misuse of window function ROW_NUMBER()
  SELECT CATEGORY, DAY, VIEWS FROM DAILY WHERE ROW_NUMBER() OVER (PARTITION BY C
                                 error here ---^
CATEGORY  DAY  VIEWS
--------  ---  -----
account   2    5
billing   3    6
```

In PostgreSQL 17 the first statement failed with `window functions are not allowed in WHERE`.

**Watch ties and the default frame (RANGE).** With only an `ORDER BY` inside `OVER`, the default frame is `RANGE … CURRENT ROW`. Rows with the same sort value (peers) go into the frame **all at once**. To add one row at a time, write `ROWS` explicitly.

```sql
SELECT DAY, VIEWS,
       SUM(VIEWS) OVER (ORDER BY VIEWS)                                                  AS RANGE_SUM,
       SUM(VIEWS) OVER (ORDER BY VIEWS ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ROWS_SUM
FROM DAILY WHERE CATEGORY = 'account'
ORDER BY VIEWS, DAY;
```

Output (sqlite3; PostgreSQL 17 gives the same values)

```text
DAY  VIEWS  RANGE_SUM  ROWS_SUM
---  -----  ---------  --------
4    2      2          2
1    3      5          5
2    5      15         10
3    5      15         15
```

- **ROW_NUMBER promises nothing about ties.** DAY 2 getting number 1 above is luck of this run. To "pick one", always add a second sort key. For "all the ties", filter on `RANK() = 1`.
- **Together with GROUP BY**, a window function sees the lines after grouping. That's how `RANK() OVER (ORDER BY COUNT(*) DESC)` ranks aggregated results.

## Compared with

:::: compare
::: col
**GROUP BY + SUM**

Folds each category into one line. Seven rows become two (account 15, billing 11). The per-day rows are gone.
:::
::: col
**SUM() OVER (PARTITION BY …)**

Keeps all seven rows and attaches its category's total to each one. Add an `ORDER BY` and it becomes a running total.
:::
::::

Think of a bank statement. Each transaction is one line, and the "balance" column on the right is the running total up to that transaction. No line goes away; the running value just sits beside it. With several accounts, each keeps its own balance. That's a partition.

::: fold
**If you know JavaScript**

Keep a running value per category in an object and add one row at a time. Carrying a separate running state per partition is the core idea. The difference: SQL lets you declare the order with `OVER (ORDER BY …)`, while here the input must already be in day order.

```javascript
const rows = [["account", 1, 3], ["account", 2, 5], ["account", 3, 5], ["account", 4, 2],
  ["billing", 1, 4], ["billing", 2, 1], ["billing", 3, 6]].map(([category, day, views]) => ({ category, day, views }));

const run = {};                                   // one running total per partition
for (const r of rows) {                           // rows are already in DAY order
  run[r.category] = (run[r.category] ?? 0) + r.views;
  r.running = run[r.category];
}
console.log(rows.map(r => `${r.category} ${r.day} ${r.views} ${r.running}`).join("\n"));
```

Output

```text
account 1 3 3
account 2 5 8
account 3 5 13
account 4 2 15
billing 1 4 4
billing 2 1 5
billing 3 6 11
```
:::

## Check yourself

::: check
Drop the `ORDER BY` inside the window, as in `SUM(VIEWS) OVER (PARTITION BY CATEGORY)`. What happens to the RUNNING column? Picture how the frame in the figure would change first.

The frame is always the whole partition, so every row of a category gets that category's total: 15 on all four account rows, 11 on all three billing rows.
:::

::: check
Rank a partition whose VIEWS are 5, 5, 5, 1 by hand with `ROW_NUMBER`, `RANK` and `DENSE_RANK`.

`ROW_NUMBER`: 1, 2, 3, 4. `RANK`: 1, 1, 1, 4. `DENSE_RANK`: 1, 1, 1, 2.
:::

::: check
Without looking, write "each category's single busiest day". Then explain in your own words why it can't go straight into WHERE.

Inside a subquery, attach `ROW_NUMBER() OVER (PARTITION BY CATEGORY ORDER BY VIEWS DESC, DAY) AS RN`, then filter outside with `WHERE RN = 1`. Window functions are computed in the SELECT step, and WHERE runs before that.
:::
