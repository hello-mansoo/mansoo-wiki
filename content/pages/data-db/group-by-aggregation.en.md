---
{
  "title": "GROUP BY and aggregate functions",
  "summary": "Bundle rows that share a value, then fold each bundle into one number such as a count, a sum or an average."
}
---
## Why bother?

Even with a million view logs, what people want is a few lines of summary, like "how many views per device, and how many seconds on average?" Pulling a million rows into the app just to count them wastes network and memory. GROUP BY bundles and counts inside the database and sends back **only the summary**.

## Names first

- **GROUP BY clause**: bundles rows whose chosen column (or expression) has the same value into one group. The result has one line per group.
- **Grouping key**: the value rows are bundled by. Here it is the device type, `DEVICE_TYPE`.
- **Aggregate function**: folds the many rows of a group into one value.
  - `COUNT(*)` counts rows, `COUNT(column)` counts rows where that column is not NULL (no value), and `COUNT(DISTINCT column)` counts different values.
  - `SUM`, `AVG`, `MIN` and `MAX` give the total, average, smallest and largest. They all skip NULL.
- **Accumulator**: the running value each group carries while aggregating. For an average it is two numbers: (row count, total).

Picture dropping exam papers into one box per class, and on each box updating a sticky note: "how many papers, total score". When all papers are in, total ÷ papers is the class average. That is hash aggregation.

## Step by step

We bundle the 9 view logs by device and get the average stay. Doing what the database does in Python shows that **each incoming row changes only its own group's state**.

```python
logs = [(1, "MOBILE", 90), (2, "PC", 30), (3, "MOBILE", 70), (4, "PC", 20), (5, "MOBILE", 100),
        (6, "PC", 50), (7, "PC", 60), (8, "MOBILE", 60), (9, "PC", 60)]
acc = {}                                   # grouping key -> [row count, total]
for log_id, device, stay in logs:
    state = acc.setdefault(device, [0, 0])  # a key seen for the first time starts a new group at [0, 0]
    state[0] += 1
    state[1] += stay
    print(log_id, acc)
for device, (n, total) in sorted(acc.items()):
    print(device, "COUNT", n, "AVG", total / n)
```

Output

```text
1 {'MOBILE': [1, 90]}
2 {'MOBILE': [1, 90], 'PC': [1, 30]}
3 {'MOBILE': [2, 160], 'PC': [1, 30]}
4 {'MOBILE': [2, 160], 'PC': [2, 50]}
5 {'MOBILE': [3, 260], 'PC': [2, 50]}
6 {'MOBILE': [3, 260], 'PC': [3, 100]}
7 {'MOBILE': [3, 260], 'PC': [4, 160]}
8 {'MOBILE': [4, 320], 'PC': [4, 160]}
9 {'MOBILE': [4, 320], 'PC': [5, 220]}
MOBILE COUNT 4 AVG 80.0
PC COUNT 5 AVG 44.0
```

::: sketch
```json
{"caption": "Hash aggregation: each incoming row changes only its own group's (rows, total)", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "Start", "add": [{"id": "head", "type": "text", "x": 290, "y": 36, "label": "Group state (rows, total)", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 20, "y": 20, "w": 190, "h": 30, "label": "#1  MOBILE  90s", "size": 18}, {"id": "r2", "type": "box", "x": 20, "y": 56, "w": 190, "h": 30, "label": "#2  PC  30s", "size": 18}, {"id": "r3", "type": "box", "x": 20, "y": 92, "w": 190, "h": 30, "label": "#3  MOBILE  70s", "size": 18}, {"id": "r4", "type": "box", "x": 20, "y": 128, "w": 190, "h": 30, "label": "#4  PC  20s", "size": 18}, {"id": "r5", "type": "box", "x": 20, "y": 164, "w": 190, "h": 30, "label": "#5  MOBILE  100s", "size": 18}, {"id": "r6", "type": "box", "x": 20, "y": 200, "w": 190, "h": 30, "label": "#6  PC  50s", "size": 18}, {"id": "r7", "type": "box", "x": 20, "y": 236, "w": 190, "h": 30, "label": "#7  PC  60s", "size": 18}, {"id": "r8", "type": "box", "x": 20, "y": 272, "w": 190, "h": 30, "label": "#8  MOBILE  60s", "size": 18}, {"id": "r9", "type": "box", "x": 20, "y": 308, "w": 190, "h": 30, "label": "#9  PC  60s", "size": 18}], "note": "Nine rows are waiting and the group state is still empty. Rows come in one at a time, top first.", "guess": {"ask": "Row 1 (MOBILE 90s) comes in. MOBILE's state?", "choices": ["1 row · total 90", "0 rows · total 0", "1 row · total 0"], "answer": ["1 row · total 90"]}}, {"title": "Row 1", "add": [{"id": "r1", "type": "box", "x": 20, "y": 20, "w": 190, "h": 30, "label": "#1  MOBILE  90s", "tone": "red", "size": 18}, {"id": "kMOBILE", "type": "box", "x": 290, "y": 74, "w": 120, "h": 44, "label": "MOBILE", "size": 20}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "1 row · total 90", "tone": "red", "size": 19}, {"id": "a1", "type": "arrow", "x": 214, "y": 35, "x2": 286, "y2": 96, "tone": "red"}], "note": "MOBILE is a new key, so a new group starts at [0, 0]; then rows +1 and total +90.", "guess": {"ask": "Where does row 2 (PC 30s) go?", "choices": ["add to MOBILE", "new PC group", "dropped"], "answer": ["new PC group"]}}, {"title": "Row 2", "remove": ["a1"], "add": [{"id": "r1", "type": "box", "x": 20, "y": 20, "w": 190, "h": 30, "label": "#1  MOBILE  90s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r2", "type": "box", "x": 20, "y": 56, "w": 190, "h": 30, "label": "#2  PC  30s", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "1 row · total 90", "size": 19}, {"id": "kPC", "type": "box", "x": 290, "y": 150, "w": 120, "h": 44, "label": "PC", "size": 20}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "1 row · total 30", "tone": "red", "size": 19}, {"id": "a2", "type": "arrow", "x": 214, "y": 71, "x2": 286, "y2": 172, "tone": "red"}], "note": "PC is new too, so a second group appears. MOBILE's state **does not change**."}, {"title": "Row 3", "remove": ["a2"], "add": [{"id": "r2", "type": "box", "x": 20, "y": 56, "w": 190, "h": 30, "label": "#2  PC  30s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r3", "type": "box", "x": 20, "y": 92, "w": 190, "h": 30, "label": "#3  MOBILE  70s", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "2 rows · total 160", "tone": "red", "size": 19}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "1 row · total 30", "size": 19}, {"id": "a3", "type": "arrow", "x": 214, "y": 107, "x2": 286, "y2": 96, "tone": "red"}], "note": "Add 70s to MOBILE: 2 rows, total 160. Only this one group changed.", "guess": {"ask": "After rows 4-6, what is PC's state?", "choices": ["2 rows · total 50", "3 rows · total 100", "4 rows · total 160"], "answer": ["3 rows · total 100"]}}, {"title": "Rows 4-6", "remove": ["a3"], "add": [{"id": "r3", "type": "box", "x": 20, "y": 92, "w": 190, "h": 30, "label": "#3  MOBILE  70s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r4", "type": "box", "x": 20, "y": 128, "w": 190, "h": 30, "label": "#4  PC  20s", "tone": "red", "size": 18}, {"id": "r5", "type": "box", "x": 20, "y": 164, "w": 190, "h": 30, "label": "#5  MOBILE  100s", "tone": "red", "size": 18}, {"id": "r6", "type": "box", "x": 20, "y": 200, "w": 190, "h": 30, "label": "#6  PC  50s", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "3 rows · total 260", "tone": "red", "size": 19}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "3 rows · total 100", "tone": "red", "size": 19}, {"id": "a4", "type": "arrow", "x": 214, "y": 143, "x2": 286, "y2": 172, "tone": "red"}, {"id": "a5", "type": "arrow", "x": 214, "y": 179, "x2": 286, "y2": 96, "tone": "red"}, {"id": "a6", "type": "arrow", "x": 214, "y": 215, "x2": 286, "y2": 172, "tone": "red"}], "note": "PC 20s, MOBILE 100s and PC 50s arrive in turn. PC is now **3 rows · total 100**, MOBILE 3 rows · total 260."}, {"title": "Rows 7-9", "remove": ["a4", "a5", "a6"], "add": [{"id": "r4", "type": "box", "x": 20, "y": 128, "w": 190, "h": 30, "label": "#4  PC  20s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r5", "type": "box", "x": 20, "y": 164, "w": 190, "h": 30, "label": "#5  MOBILE  100s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r6", "type": "box", "x": 20, "y": 200, "w": 190, "h": 30, "label": "#6  PC  50s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r7", "type": "box", "x": 20, "y": 236, "w": 190, "h": 30, "label": "#7  PC  60s", "tone": "red", "size": 18}, {"id": "r8", "type": "box", "x": 20, "y": 272, "w": 190, "h": 30, "label": "#8  MOBILE  60s", "tone": "red", "size": 18}, {"id": "r9", "type": "box", "x": 20, "y": 308, "w": 190, "h": 30, "label": "#9  PC  60s", "tone": "red", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "4 rows · total 320", "tone": "red", "size": 19}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "5 rows · total 220", "tone": "red", "size": 19}, {"id": "a7", "type": "arrow", "x": 214, "y": 251, "x2": 286, "y2": 172, "tone": "red"}, {"id": "a8", "type": "arrow", "x": 214, "y": 287, "x2": 286, "y2": 96, "tone": "red"}, {"id": "a9", "type": "arrow", "x": 214, "y": 323, "x2": 286, "y2": 172, "tone": "red"}], "note": "After the last three rows: MOBILE 4 rows · total 320, PC 5 rows · total 220. Nine rows, but only two lines of state.", "guess": {"ask": "What is PC's average?", "choices": ["40", "44", "48", "55"], "answer": ["44"]}}, {"title": "Divide", "remove": ["a7", "a8", "a9"], "add": [{"id": "r7", "type": "box", "x": 20, "y": 236, "w": 190, "h": 30, "label": "#7  PC  60s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r8", "type": "box", "x": 20, "y": 272, "w": 190, "h": 30, "label": "#8  MOBILE  60s", "tone": "done", "fill": "solid", "size": 18}, {"id": "r9", "type": "box", "x": 20, "y": 308, "w": 190, "h": 30, "label": "#9  PC  60s", "tone": "done", "fill": "solid", "size": 18}, {"id": "sMOBILE", "type": "box", "x": 426, "y": 74, "w": 196, "h": 44, "label": "4 rows · total 320", "size": 19}, {"id": "vMOBILE", "type": "text", "x": 290, "y": 236, "label": "MOBILE AVG = 320 ÷ 4 = 80.0", "tone": "blue", "size": 20}, {"id": "sPC", "type": "box", "x": 426, "y": 150, "w": 196, "h": 44, "label": "5 rows · total 220", "size": 19}, {"id": "vPC", "type": "text", "x": 290, "y": 282, "label": "PC AVG = 220 ÷ 5 = 44.0", "tone": "blue", "size": 20}], "note": "Once every row is in, each group divides **just once**: MOBILE 320 ÷ 4 = 80.0, PC 220 ÷ 5 = 44.0."}]}
```
:::

The left side shows incoming rows; the right side shows each group's (row count, total). Red marks the row that just came in and the state it changed. The average is divided only once, at the end: total ÷ row count.

In SQL the same work is one statement.

```sql
SELECT DEVICE_TYPE,
       COUNT(*)                   AS N,
       COUNT(DISTINCT ARTICLE_ID) AS ARTICLES,
       AVG(STAY_SECONDS)          AS AVG_STAY,
       MIN(STAY_SECONDS)          AS MIN_STAY,
       MAX(STAY_SECONDS)          AS MAX_STAY
FROM VIEW_LOGS
GROUP BY DEVICE_TYPE;
```

Output (sqlite3)

```text
DEVICE_TYPE  N  ARTICLES  AVG_STAY  MIN_STAY  MAX_STAY
-----------  -  --------  --------  --------  --------
MOBILE       4  3         80.0      60        100
PC           5  4         44.0      20        60
```

The 4 phone views were of articles 1, 2, 3 and 1, so there are 3 different articles.

## Where it breaks

- **SELECT may hold only grouping keys and aggregates.** The phone group has four `LOG_ID` values (1, 3, 5, 8), but one line can show only one. Databases disagree on the query below.

```sql
SELECT DEVICE_TYPE, LOG_ID, MAX(STAY_SECONDS) AS MAX_STAY FROM VIEW_LOGS GROUP BY DEVICE_TYPE;
```

Output (sqlite3, then PostgreSQL 17)

```text
DEVICE_TYPE  LOG_ID  MAX_STAY
-----------  ------  --------
MOBILE       5       100
PC           7       60
ERROR:  column "view_logs.log_id" must appear in the GROUP BY clause or be used in an aggregate function
LINE 1: SELECT DEVICE_TYPE, LOG_ID, MAX(STAY_SECONDS) AS MAX_STAY FR...
                            ^
```

SQLite accepts such a "bare column" as its own extension, and with a single `MAX` it takes the value from the row holding the maximum. PC has two 60-second rows, 7 and 9, and it picked 7. With ties, which row you get is not guaranteed. MySQL 8.4 turns on `ONLY_FULL_GROUP_BY` by default and refuses it like PostgreSQL.

- **Averages look different.** The same `AVG` gave `80.0` on sqlite3 and `80.0000000000000000` on PostgreSQL 17. Use `ROUND` to fix the digits.
- **NULLs form one group.** After adding 2 rows with a NULL device, both sqlite3 and PostgreSQL 17 returned one NULL group line (2 rows).
- **Empty input**: with 0 rows, a query with `GROUP BY` returns 0 lines; without it, one line with `COUNT(*)` = 0.

## Compared with

The database picks how to bundle. In the plan for the same query, PostgreSQL 17 used `HashAggregate` (bundling with a hash, like the Python above), and SQLite used `USE TEMP B-TREE FOR GROUP BY` (bundling with a sorted temporary tree). Same result, different route.

::: fold
**If you know JavaScript**

In JavaScript you build the accumulator object yourself and update it row by row. In SQL the database holds that state for you.

```javascript
const logs = [["MOBILE", 90], ["PC", 30], ["MOBILE", 70], ["PC", 20], ["MOBILE", 100],
  ["PC", 50], ["PC", 60], ["MOBILE", 60], ["PC", 60]];
const acc = {};
for (const [device, stay] of logs) {
  acc[device] ??= { n: 0, total: 0 };
  acc[device].n += 1;
  acc[device].total += stay;
}
console.log(acc);
```

Output

```text
{ MOBILE: { n: 4, total: 320 }, PC: { n: 5, total: 220 } }
```
:::

## Check yourself

::: check
In the Python walk-through, what changes when row 6 comes in, and what stays the same?

Only the PC group changes, from [2, 50] to [3, 100]. Row 6 is a PC view, so the MOBILE group stays [3, 260].
:::

::: check
Make up an example where `COUNT(*)`, `COUNT(DEVICE_TYPE)` and `COUNT(DISTINCT ARTICLE_ID)` all differ.

Mix in a log with a NULL device and read the same article more than once. With three logs (article 1, NULL), (article 1, PC), (article 1, MOBILE), they are 3, 2 and 1.
:::

::: check
Rebuild it without looking: why carry (row count, total) instead of updating the average on every row?

Averages can't simply be added together. (row count, total) only needs additions as rows arrive, and one division at the end gives the exact average.
:::
