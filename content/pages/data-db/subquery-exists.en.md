---
{
  "title": "Subqueries and EXISTS",
  "summary": "Put a query inside a query to use it as a value, a list or a table, and use EXISTS to ask only whether at least one match exists."
}
---
## Why bother?

To say "show me the views that lasted longer than average", you first need the average. If you compute it separately and type 60 into the query by hand, you have to edit the query every time the data changes.

"Which articles have never been viewed?" is similar. A JOIN multiplies rows by the number of logs, which makes "none" awkward to find. A subquery builds the value, list or table you need **right inside the query**, and EXISTS asks only a yes/no question: "is there at least one match?"

## Names first

- **Subquery**: another `SELECT` in parentheses. What it does depends on where it sits.
  - **Scalar subquery**: one row, one column, a single value. Example: `>= (SELECT AVG(…) FROM …)`.
  - **List subquery**: several values, as in `IN (SELECT …)`.
  - **Derived table**: it sits where a table goes, as in `FROM (SELECT …) AS T`.
- **Correlated subquery**: the inner query refers to a column of the outer query, so (in meaning) it is computed again for every outer row.
- **EXISTS / NOT EXISTS**: true / false if the subquery returns at least one row. What it selects doesn't matter, so people write `SELECT 1` by habit.
- **Semi-join / anti-join**: keep only the left rows that have a match / that have none. EXISTS and NOT EXISTS are exactly these.

Imagine asking each classroom, "is at least one student absent?" As soon as you find one, the answer is "yes". Nobody counts how many. That's EXISTS.

## Step by step

We start with a help-article table `ARTICLES` (articles 1 to 5) and a view-log table `VIEW_LOGS` (9 logs). Only article 5 has no logs.

```sql
CREATE TABLE ARTICLES (ARTICLE_ID INTEGER PRIMARY KEY, CATEGORY TEXT);
INSERT INTO ARTICLES VALUES (1,'account'),(2,'account'),(3,'billing'),(4,'notice'),(5,'notice');
CREATE TABLE VIEW_LOGS (LOG_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER, DEVICE_TYPE TEXT, STAY_SECONDS INTEGER);
INSERT INTO VIEW_LOGS VALUES (1,1,'MOBILE',90),(2,1,'PC',30),(3,2,'MOBILE',70),(4,3,'PC',20),(5,3,'MOBILE',100),
  (6,3,'PC',50),(7,2,'PC',60),(8,1,'MOBILE',60),(9,4,'PC',60);
```

Ask "articles with no logs" with NOT EXISTS, and for every outer article the inner query scans the logs from the top.

::: sketch
```json
{"caption": "NOT EXISTS scans the logs for each article and stops at the first match", "kind": "frames", "width": 680, "height": 380, "frames": [{"title": "Start", "add": [{"id": "ha", "type": "text", "x": 20, "y": 24, "label": "ARTICLES", "size": 18}, {"id": "hl", "type": "text", "x": 400, "y": 22, "label": "VIEW_LOGS", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 50, "w": 170, "h": 40, "label": "doc 1", "size": 20}, {"id": "a2", "type": "box", "x": 20, "y": 110, "w": 170, "h": 40, "label": "doc 2", "size": 20}, {"id": "a3", "type": "box", "x": 20, "y": 170, "w": 170, "h": 40, "label": "doc 3", "size": 20}, {"id": "a4", "type": "box", "x": 20, "y": 230, "w": 170, "h": 40, "label": "doc 4", "size": 20}, {"id": "a5", "type": "box", "x": 20, "y": 290, "w": 170, "h": 40, "label": "doc 5", "size": 20}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · doc 1", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · doc 1", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · doc 2", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · doc 3", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · doc 3", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · doc 3", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · doc 2", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · doc 1", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · doc 4", "size": 18}], "note": "For each article outside, the inner query asks one thing: **is there at least one log with this article number?**", "guess": {"ask": "How many logs must be read to find a match for doc 1?", "choices": ["1", "3", "9"], "answer": ["1"]}}, {"title": "doc 1", "add": [{"id": "cur", "type": "box", "x": 14, "y": 44, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · doc 1", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 70, "x2": 396, "y2": 59, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 59, "label": "stop", "tone": "blue", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 50, "w": 170, "h": 40, "label": "doc 1  drop", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "logs read: 1 · match #1", "size": 18}], "note": "The very first log, #1, belongs to doc 1. One is enough, so it **stops right there**. EXISTS is true, NOT EXISTS is false, and doc 1 is dropped."}, {"title": "doc 2", "add": [{"id": "cur", "type": "box", "x": 14, "y": 104, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · doc 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · doc 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · doc 2", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 130, "x2": 396, "y2": 131, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 131, "label": "stop", "tone": "blue", "size": 18}, {"id": "a2", "type": "box", "x": 20, "y": 110, "w": 170, "h": 40, "label": "doc 2  drop", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "logs read: 3 · match #3", "size": 18}], "note": "Doc 2: a match at #3. The 2 logs before it belong to other docs (gray). Dropped too.", "guess": {"ask": "At which log does doc 2 stop?", "choices": ["#2", "#3", "#7"], "answer": ["#3"]}}, {"title": "doc 3", "add": [{"id": "cur", "type": "box", "x": 14, "y": 164, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · doc 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · doc 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · doc 2", "tone": "gray", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · doc 3", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 190, "x2": 396, "y2": 167, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 167, "label": "stop", "tone": "blue", "size": 18}, {"id": "a3", "type": "box", "x": 20, "y": 170, "w": 170, "h": 40, "label": "doc 3  drop", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "logs read: 4 · match #4", "size": 18}], "note": "Doc 3: a match at #4. The 3 logs before it belong to other docs (gray). Dropped too.", "guess": {"ask": "How many logs does doc 4 have to read?", "choices": ["4", "6", "9"], "answer": ["9"]}}, {"title": "doc 4", "add": [{"id": "cur", "type": "box", "x": 14, "y": 224, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · doc 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · doc 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · doc 2", "tone": "gray", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · doc 3", "tone": "gray", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · doc 3", "tone": "gray", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · doc 3", "tone": "gray", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · doc 2", "tone": "gray", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · doc 1", "tone": "gray", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · doc 4", "tone": "blue", "size": 18}, {"id": "ar", "type": "arrow", "x": 194, "y": 250, "x2": 396, "y2": 347, "tone": "blue"}, {"id": "stop", "type": "text", "x": 590, "y": 347, "label": "stop", "tone": "blue", "size": 18}, {"id": "a4", "type": "box", "x": 20, "y": 230, "w": 170, "h": 40, "label": "doc 4  drop", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "logs read: 9 · match #9", "size": 18}], "note": "Doc 4's only log is the last one, #9, so it **read all 9**. It has a match, so it's dropped.", "guess": {"ask": "Will doc 5 be kept or dropped?", "choices": ["keep", "drop"], "answer": ["keep"]}}, {"title": "doc 5", "remove": ["ar", "stop"], "add": [{"id": "cur", "type": "box", "x": 14, "y": 284, "w": 182, "h": 52, "tone": "red"}, {"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · doc 1", "tone": "gray", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · doc 1", "tone": "gray", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · doc 2", "tone": "gray", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · doc 3", "tone": "gray", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · doc 3", "tone": "gray", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · doc 3", "tone": "gray", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · doc 2", "tone": "gray", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · doc 1", "tone": "gray", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · doc 4", "tone": "gray", "size": 18}, {"id": "a5", "type": "box", "x": 20, "y": 290, "w": 170, "h": 40, "label": "doc 5  keep", "tone": "blue", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "logs read: 9 · no match", "size": 18}], "note": "Doc 5 reads all 9 logs and finds no match. EXISTS is false, so **NOT EXISTS is true**: doc 5 is kept."}, {"title": "Result", "remove": ["cur"], "add": [{"id": "l1", "type": "box", "x": 400, "y": 44, "w": 180, "h": 30, "label": "#1 · doc 1", "size": 18}, {"id": "l2", "type": "box", "x": 400, "y": 80, "w": 180, "h": 30, "label": "#2 · doc 1", "size": 18}, {"id": "l3", "type": "box", "x": 400, "y": 116, "w": 180, "h": 30, "label": "#3 · doc 2", "size": 18}, {"id": "l4", "type": "box", "x": 400, "y": 152, "w": 180, "h": 30, "label": "#4 · doc 3", "size": 18}, {"id": "l5", "type": "box", "x": 400, "y": 188, "w": 180, "h": 30, "label": "#5 · doc 3", "size": 18}, {"id": "l6", "type": "box", "x": 400, "y": 224, "w": 180, "h": 30, "label": "#6 · doc 3", "size": 18}, {"id": "l7", "type": "box", "x": 400, "y": 260, "w": 180, "h": 30, "label": "#7 · doc 2", "size": 18}, {"id": "l8", "type": "box", "x": 400, "y": 296, "w": 180, "h": 30, "label": "#8 · doc 1", "size": 18}, {"id": "l9", "type": "box", "x": 400, "y": 332, "w": 180, "h": 30, "label": "#9 · doc 4", "size": 18}, {"id": "a1", "type": "box", "x": 20, "y": 50, "w": 170, "h": 40, "label": "doc 1  drop", "tone": "gray", "size": 20}, {"id": "a2", "type": "box", "x": 20, "y": 110, "w": 170, "h": 40, "label": "doc 2  drop", "tone": "gray", "size": 20}, {"id": "a3", "type": "box", "x": 20, "y": 170, "w": 170, "h": 40, "label": "doc 3  drop", "tone": "gray", "size": 20}, {"id": "a4", "type": "box", "x": 20, "y": 230, "w": 170, "h": 40, "label": "doc 4  drop", "tone": "gray", "size": 20}, {"id": "cnt", "type": "text", "x": 20, "y": 360, "label": "result: one row, doc 5", "tone": "blue", "size": 18}], "note": "The result is one row, doc 5. Doc 1 has 3 logs but was **never duplicated**: each doc got a single true/false."}]}
```
:::

The left side is the outer table; the right side is what the inner query scans. Gray logs were read but didn't match; blue is the match it found. It stops the moment it finds one.

Now run it for real. A scalar subquery is in there too. The average is (90+30+70+20+100+50+60+60+60) ÷ 9 = 60 seconds.

```sql
SELECT LOG_ID, STAY_SECONDS FROM VIEW_LOGS
WHERE STAY_SECONDS >= (SELECT AVG(STAY_SECONDS) FROM VIEW_LOGS)
ORDER BY LOG_ID;
SELECT A.ARTICLE_ID FROM ARTICLES A
WHERE NOT EXISTS (SELECT 1 FROM VIEW_LOGS V WHERE V.ARTICLE_ID = A.ARTICLE_ID);
```

Output (sqlite3; PostgreSQL 17 gives the same rows)

```text
LOG_ID  STAY_SECONDS
------  ------------
1       90
3       70
5       100
7       60
8       60
9       60
ARTICLE_ID
----------
5
```

- The scalar subquery doesn't depend on the outer query, so it's computed once (60). Because of `>=`, logs 7, 8 and 9, at exactly 60 seconds, are in.
- The correlated subquery asks again for each outer article, with that article's number in place of `A.ARTICLE_ID`. The picture shows exactly that.

## Why it works

1. EXISTS only asks "is there at least one?". So **one match settles the answer**, and there's no need to look further.
2. Each outer row gets a single true/false, so article 1, with three logs, still appears once. Rows don't multiply the way they do in a JOIN.
3. "Run it again for every outer row" is a model of the meaning. sqlite3's `EXPLAIN QUERY PLAN` showed it really does scan the logs per article (`CORRELATED SCALAR SUBQUERY`). PostgreSQL 17 turned the same query into a single `Hash Right Anti Join`, with the same result.

## Where it breaks

**NOT IN and NULL.** One log with a missing article number is enough to make NOT IN return nothing. `5 NOT IN (1, 2, 3, 4, NULL)` means "5 ≠ 1 and … and 5 ≠ NULL", and the last part is "unknown", so the whole thing is unknown.

```sql
INSERT INTO VIEW_LOGS VALUES (10, NULL, 'PC', 40);   -- a log missing its article number
.print '-- NOT IN'
SELECT A.ARTICLE_ID FROM ARTICLES A
WHERE A.ARTICLE_ID NOT IN (SELECT ARTICLE_ID FROM VIEW_LOGS);
.print '-- NOT EXISTS'
SELECT A.ARTICLE_ID FROM ARTICLES A
WHERE NOT EXISTS (SELECT 1 FROM VIEW_LOGS V WHERE V.ARTICLE_ID = A.ARTICLE_ID);
```

Output (sqlite3; `.print` is a sqlite3 command that prints a divider line)

```text
-- NOT IN
-- NOT EXISTS
ARTICLE_ID
----------
5
```

PostgreSQL 17 also gave `(0 rows)` for NOT IN and 5 for NOT EXISTS.

- **Several rows where one value goes**: `(SELECT LOG_ID FROM VIEW_LOGS WHERE ARTICLE_ID = 1)` returns 3 rows. PostgreSQL 17 raised `more than one row returned by a subquery used as an expression`; sqlite3 **silently used the first row (1)**. That can be quietly wrong, so guarantee one row with an aggregate or `ORDER BY … LIMIT 1`.
- **Derived-table aliases**: the MySQL manual says the alias after `FROM (SELECT …)` is mandatory. PostgreSQL 17 and sqlite3 ran without one, but always adding it is safe everywhere.

## Compared with

:::: compare
::: col
**JOIN**

Makes one row per match. Article 1 has 3 logs, so it shows up 3 times. Use it when you need the match's columns (like the stay time).
:::
::: col
**EXISTS**

Only checks whether a match exists. Article 1 shows up once. Use it when all you want to know is "any or none?".
:::
::::

::: fold
**If you know JavaScript**

`some` stops and returns `true` as soon as an element matches: the same "one is enough" rule as EXISTS. `includes`, the NOT IN counterpart, treats `null` as an ordinary value, so JavaScript has no such trap.

```javascript
const articles = [1, 2, 3, 4, 5];
const logs = [1, 1, 2, 3, 3, 3, 2, 1, 4, null];   // each log's article number
console.log(articles.filter(a => !logs.some(v => v === a)));
console.log(articles.filter(a => !logs.includes(a)));
```

Output

```text
[ 5 ]
[ 5 ]
```
:::

## Check yourself

::: check
Use three-valued logic to explain why `NOT IN (SELECT …)` returned 0 rows, and name two fixes.

With a NULL in the list, "≠ NULL" is unknown, so the whole AND chain is unknown, and WHERE keeps only rows that are true. Switch to `NOT EXISTS`, or add `WHERE ARTICLE_ID IS NOT NULL` inside the subquery.
:::

::: check
In the picture, article 4 read all 9 logs. If log #9 had been at the top, how many would it read?

Just 1. It stops the moment it finds a match. The result is the same; only the amount of work changes.
:::

::: check
Rebuild it without looking: write "articles that have at least one log" with EXISTS, and say how many times article 1 appears.

`SELECT A.ARTICLE_ID FROM ARTICLES A WHERE EXISTS (SELECT 1 FROM VIEW_LOGS V WHERE V.ARTICLE_ID = A.ARTICLE_ID);` The result is 1, 2, 3, 4, and article 1 appears once.
:::
