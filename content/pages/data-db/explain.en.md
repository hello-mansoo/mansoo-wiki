---
{
  "title": "EXPLAIN and query plans",
  "summary": "A tree-shaped plan showing the order and methods (scans, indexes, hash joins) a database will use to run a query."
}
---
## Why bother?

A query that took 0.1 seconds yesterday takes 10 seconds today. Where do you start? An SQL statement only says *what* you want; *how* to get it is decided by the database's planner (also called the optimizer). So the statement alone can't tell you why it's slow.

Was the index you built never used? Is a JOIN finding its matches with a double loop? Did the planner badly misjudge a row count? You only find out by **pulling out the plan**. The `EXPLAIN` command shows it.

## Names first

- **Query plan**: a tree of the steps that process a query. Each node takes the rows its child nodes produce, works on them, and passes them up.
- **EXPLAIN**: shows the plan only. The query does not run.
- **EXPLAIN ANALYZE**: **actually runs** the query and shows, for every node, the estimated and the actual row counts. In SQLite, `EXPLAIN QUERY PLAN` gives the human-readable plan.
- **Sequential scan (Seq Scan, SQLite's SCAN)**: reads the whole table from the start.
- **Index scan (Index Scan, SQLite's SEARCH)**: uses an index to go straight to the rows it needs.
- **Join methods**: nested loop, hash join (build a hash table from one side, then scan the other side and look each row up), and merge join (sort both sides and read them side by side).
- **Estimated rows**: the row count the planner guessed from statistics. It's the basis for choosing a plan.

It's like the route preview in a navigation app. Before you leave it shows which roads it will take (EXPLAIN); after the drive it shows the predicted and the actual time side by side (EXPLAIN ANALYZE).

## Step by step

We made 1,000 articles (5 categories) and 20,000 view logs in PostgreSQL 17. The values come from `generate_series` (a function that makes a sequence of numbers) with fixed rules, so rerunning it builds the same tables.

```sql
CREATE TABLE ARTICLES (ARTICLE_ID INT PRIMARY KEY, CATEGORY TEXT);
INSERT INTO ARTICLES SELECT i, (ARRAY['account','billing','notice','guide','event'])[1 + i % 5]
FROM generate_series(1, 1000) AS i;
CREATE TABLE LOGS (LOG_ID INT PRIMARY KEY, ARTICLE_ID INT, STAY INT);
INSERT INTO LOGS SELECT i, 1 + (i * 7919) % 1000, (i * 37) % 301
FROM generate_series(1, 20000) AS i;
VACUUM ANALYZE ARTICLES, LOGS;
```

Let's pull out the plan for "count the logs with a stay of 290 seconds or more, per category".

```sql
EXPLAIN (ANALYZE, TIMING OFF, SUMMARY OFF)
SELECT A.CATEGORY, COUNT(*)
FROM LOGS L JOIN ARTICLES A ON A.ARTICLE_ID = L.ARTICLE_ID
WHERE L.STAY >= 290
GROUP BY A.CATEGORY;
```

Output (PostgreSQL 17)

```text
                                                 QUERY PLAN
------------------------------------------------------------------------------------------------------------
 HashAggregate  (cost=393.43..393.48 rows=5 width=15) (actual rows=5 loops=1)
   Group Key: a.category
   Batches: 1  Memory Usage: 24kB
   ->  Hash Join  (cost=28.50..389.55 rows=776 width=7) (actual rows=732 loops=1)
         Hash Cond: (l.article_id = a.article_id)
         ->  Seq Scan on logs l  (cost=0.00..359.00 rows=776 width=4) (actual rows=732 loops=1)
               Filter: (stay >= 290)
               Rows Removed by Filter: 19268
         ->  Hash  (cost=16.00..16.00 rows=1000 width=11) (actual rows=1000 loops=1)
               Buckets: 1024  Batches: 1  Memory Usage: 51kB
               ->  Seq Scan on articles a  (cost=0.00..16.00 rows=1000 width=11) (actual rows=1000 loops=1)
(11 rows)
```

The lines marked `->` are nodes. Read **from the most deeply indented node** upward, because rows flow from the bottom to the top.

::: sketch
```json
{"caption": "Reading a PostgreSQL 17 plan from the deepest node up (row counts are real EXPLAIN ANALYZE values)", "kind": "frames", "width": 680, "height": 400, "frames": [{"title": "Plan tree", "add": [{"id": "nHashAggregate", "type": "box", "x": 225, "y": 24, "w": 230, "h": 44, "label": "HashAggregate", "size": 20}, {"id": "nHashJoin", "type": "box", "x": 225, "y": 118, "w": 230, "h": 44, "label": "Hash Join", "size": 20}, {"id": "nSeqScanonlogs", "type": "box", "x": 30, "y": 226, "w": 240, "h": 44, "label": "Seq Scan on logs", "size": 20}, {"id": "nHash", "type": "box", "x": 420, "y": 226, "w": 200, "h": 44, "label": "Hash", "size": 20}, {"id": "nSeqScanonarticles", "type": "box", "x": 400, "y": 330, "w": 250, "h": 44, "label": "Seq Scan on articles", "size": 20}, {"id": "e1", "type": "arrow", "x": 525, "y": 328, "x2": 520, "y2": 272}, {"id": "e2", "type": "arrow", "x": 520, "y": 224, "x2": 380, "y2": 164}, {"id": "e3", "type": "arrow", "x": 150, "y": 224, "x2": 300, "y2": 164}, {"id": "e4", "type": "arrow", "x": 340, "y": 116, "x2": 340, "y2": 70}], "note": "The plan EXPLAIN printed, drawn as a tree. The deeper a line is indented, the lower its node, and **rows flow upward**.", "guess": {"ask": "Which line do you read first?", "choices": ["the top line", "the most indented line"], "answer": ["the most indented line"]}}, {"title": "Read articles", "add": [{"id": "nSeqScanonarticles", "type": "box", "x": 400, "y": 330, "w": 250, "h": 44, "label": "Seq Scan on articles", "tone": "red", "size": 20}, {"id": "e1", "type": "arrow", "x": 525, "y": 328, "x2": 520, "y2": 272, "tone": "red"}, {"id": "cA", "type": "text", "x": 296, "y": 352, "label": "1,000 rows", "tone": "red", "size": 18}], "note": "Start at the deepest node. `Seq Scan on articles` reads the whole article table and passes up **1,000 rows**.", "guess": {"ask": "What does the Hash node do with these rows?", "choices": ["builds a hash table", "sorts them", "drops them"], "answer": ["builds a hash table"]}}, {"title": "Hash", "add": [{"id": "nSeqScanonarticles", "type": "box", "x": 400, "y": 330, "w": 250, "h": 44, "label": "Seq Scan on articles", "tone": "blue", "size": 20}, {"id": "e1", "type": "arrow", "x": 525, "y": 328, "x2": 520, "y2": 272, "tone": "blue"}, {"id": "cA", "type": "text", "x": 296, "y": 352, "label": "1,000 rows", "tone": "blue", "size": 18}, {"id": "nHash", "type": "box", "x": 420, "y": 226, "w": 200, "h": 44, "label": "Hash · table 51kB", "tone": "red", "size": 20}], "note": "`Hash` builds an **article id → category** hash table from the 1,000 rows. It fit in 51kB of memory.", "guess": {"ask": "Of the 20,000 logs, how many pass STAY >= 290?", "choices": ["732", "7,320", "20,000"], "answer": ["732"]}}, {"title": "Read logs", "add": [{"id": "nHash", "type": "box", "x": 420, "y": 226, "w": 200, "h": 44, "label": "Hash · table 51kB", "tone": "blue", "size": 20}, {"id": "nSeqScanonlogs", "type": "box", "x": 30, "y": 226, "w": 240, "h": 44, "label": "Seq Scan on logs", "tone": "red", "size": 20}, {"id": "e3", "type": "arrow", "x": 150, "y": 224, "x2": 300, "y2": 164, "tone": "red"}, {"id": "cL", "type": "text", "x": 30, "y": 296, "label": "actual 732 · est. 776", "tone": "red", "size": 18}, {"id": "rL", "type": "text", "x": 30, "y": 326, "label": "dropped 19,268", "tone": "gray", "size": 18}], "note": "`Seq Scan on logs` scans all 20,000 logs and tests the condition. It **drops 19,268 and passes up 732**. The planner had estimated 776."}, {"title": "Hash Join", "add": [{"id": "nSeqScanonlogs", "type": "box", "x": 30, "y": 226, "w": 240, "h": 44, "label": "Seq Scan on logs", "tone": "blue", "size": 20}, {"id": "e3", "type": "arrow", "x": 150, "y": 224, "x2": 300, "y2": 164, "tone": "blue"}, {"id": "cL", "type": "text", "x": 30, "y": 296, "label": "actual 732 · est. 776", "tone": "blue", "size": 18}, {"id": "e2", "type": "arrow", "x": 520, "y": 224, "x2": 380, "y2": 164, "tone": "blue"}, {"id": "nHashJoin", "type": "box", "x": 225, "y": 118, "w": 230, "h": 44, "label": "Hash Join", "tone": "red", "size": 20}, {"id": "e4", "type": "arrow", "x": 340, "y": 116, "x2": 340, "y2": 70, "tone": "red"}, {"id": "cJ", "type": "text", "x": 468, "y": 140, "label": "732 rows", "tone": "red", "size": 18}], "note": "`Hash Join` looks up each incoming log in the hash table and attaches its category. Every log has a match, so **732 rows** come out.", "guess": {"ask": "How many rows does HashAggregate return?", "choices": ["5", "732", "1,000"], "answer": ["5"]}}, {"title": "HashAggregate", "add": [{"id": "nHashJoin", "type": "box", "x": 225, "y": 118, "w": 230, "h": 44, "label": "Hash Join", "tone": "blue", "size": 20}, {"id": "e4", "type": "arrow", "x": 340, "y": 116, "x2": 340, "y2": 70, "tone": "blue"}, {"id": "cJ", "type": "text", "x": 468, "y": 140, "label": "732 rows", "tone": "blue", "size": 18}, {"id": "nHashAggregate", "type": "box", "x": 225, "y": 24, "w": 230, "h": 44, "label": "HashAggregate", "tone": "red", "size": 20}, {"id": "cG", "type": "text", "x": 468, "y": 46, "label": "5 rows", "tone": "red", "size": 18}], "note": "At the top, `HashAggregate` groups by category and counts. There are 5 categories, so the result is **5 rows**."}]}
```
:::

Red is the node being read; blue is a node already read. In each node, `rows=776` is the estimate and `actual rows=732` is what really happened. This time they're close, so the plan was sensible. `cost` is the planner's relative cost unit, not milliseconds.

Here is a similar query in SQLite, on a small 9-row table.

```sql
EXPLAIN QUERY PLAN
SELECT A.CATEGORY, COUNT(*)
FROM VIEW_LOGS V JOIN ARTICLES A ON A.ARTICLE_ID = V.ARTICLE_ID
WHERE V.STAY_SECONDS >= 60
GROUP BY A.CATEGORY;
```

Output (sqlite3; the tables are the ones from [Subqueries and EXISTS](/wiki/data-db/subquery-exists))

```text
QUERY PLAN
|--SCAN V
|--SEARCH A USING INTEGER PRIMARY KEY (rowid=?)
`--USE TEMP B-TREE FOR GROUP BY
```

It scans the log table (SCAN), looks up each log's article by primary key (SEARCH: a nested loop plus an index), and groups with a temporary B-tree.

## Where it breaks

- **ANALYZE really runs the statement.** The PostgreSQL manual says to wrap `UPDATE` or `DELETE` in `BEGIN; EXPLAIN ANALYZE …; ROLLBACK;`. MySQL 8.4's EXPLAIN ANALYZE also runs the statement, and its output is always in TREE format (MySQL manual).
- **An index can exist and still go unused.** We added an index on `STAY` to the tables above and looked again. The `>= 290` condition, which keeps 3.7% of 20,000 rows, switched to a `Bitmap Index Scan`. The `>= 100` condition, which keeps about two thirds, stayed a `Seq Scan`. The more rows you keep, the more expensive the detour through the index.
- **A badly wrong estimate means a bad plan.** When statistics are stale, say right after a bulk load, the planner may expect a handful of rows, pick a nested loop, and end up looping over millions. If estimate and actual differ more than tenfold, refresh the statistics (the `ANALYZE` command) first.
- **Scanning small tables is normal.** "Seq Scan = bad" is not a rule.
- **Plans in development and production can differ**, because the data volume and statistics differ.

## Compared with

:::: compare
::: col
**Logical query order**

FROM → WHERE → GROUP BY → SELECT… A promise that fixes the **meaning** of the result. It never changes.
:::
::: col
**Query plan**

The **actual method** that keeps that meaning. The planner may pick a different one each time, depending on data volume and statistics.
:::
::::

::: fold
**If you know JavaScript**

Do the same job in JavaScript and **you** choose the plan. Build a `Map` (a hash) from the articles array, `filter` the logs array (a scan plus a filter), attach categories with `Map.get` (a hash join), and count into an object (hash aggregation). That's exactly the plan PostgreSQL picked. The difference: when the data changes, the planner can switch methods on its own.
:::

## Check yourself

::: check
In the plan above, which table was the hash table built from, and why is that side better?

The article table (1,000 rows). Building the hash table from the smaller side keeps it in memory (51kB), and the larger side (the logs) only needs one scan with lookups.
:::

::: check
What happens if you run `EXPLAIN ANALYZE DELETE FROM LOGS WHERE STAY > 100;` on a production database as is?

ANALYZE really executes the statement, so the rows really are deleted. Wrap it in a transaction and ROLLBACK.
:::

::: check
Redo it without looking: write the plan's five nodes in reading order, with the number of rows each passes up.

Seq Scan on articles 1,000 → Hash 1,000 → Seq Scan on logs 732 → Hash Join 732 → HashAggregate 5.
:::
