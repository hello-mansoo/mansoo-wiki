---
{
  "title": "CTEs and recursive CTEs (WITH, WITH RECURSIVE)",
  "summary": "WITH gives an intermediate result a name; a recursive CTE repeats a query until no new rows come out."
}
---
## Why bother?

"Show me everyone under Kim, including their reports' reports." You can't write that with a fixed number of JOINs. Depth 3 needs 3 JOINs, depth 10 needs 10, and you don't know the depth in advance.

There's also the pain of subqueries nested three or four deep, which you have to read inside-out. WITH names intermediate results so the query reads top to bottom, and WITH RECURSIVE writes "repeat until no new rows appear" as a single query.

## Names first

- **Common table expression (CTE)**: an intermediate result given a name with `WITH name AS (SELECT …)`. The query right after it uses it like a table.
- **Recursive CTE**: a CTE that refers to its own name inside its definition. It has two parts.
  - **Anchor (non-recursive term)**: the starting rows. It runs once.
  - **Recursive term**: takes the rows that were new in the previous step and makes the next ones.
- **Working table**: the rows that were new in the previous step. The PostgreSQL manual uses this name to explain the evaluation order.

Think of a company phone tree. The CEO calls the team leads, and each lead who got a call phones their own team. Only **the people who were just called** make calls in the next round, and it ends when there's no one left to call.

## Step by step

Here is the employee table. `MANAGER_ID` holds the boss's `ID`. There's a four-level chain Kim → Lee → Choi → Jung, and Park also reports to Kim.

```sql
CREATE TABLE EMP (ID INTEGER PRIMARY KEY, NAME TEXT, MANAGER_ID INTEGER);
INSERT INTO EMP VALUES (1,'Kim',NULL),(2,'Lee',1),(3,'Park',1),(4,'Choi',2),(5,'Jung',4);
```

The PostgreSQL manual's rule fits in two lines. ① Run the anchor; put its rows in the result and in the working table. ② Until the working table is empty, run the recursive term with **only the working table** in place of its own name, add the new rows to the result, and make them the new working table.

::: sketch
```json
{"caption": "A recursive CTE swaps its working table level by level and stacks up the result: Kim → Lee, Park → Choi → Jung → stop", "kind": "frames", "width": 680, "height": 360, "frames": [{"title": "Start", "add": [{"id": "he", "type": "text", "x": 20, "y": 30, "label": "EMP", "size": 18}, {"id": "hw", "type": "text", "x": 262, "y": 30, "label": "working table", "size": 18}, {"id": "hr", "type": "text", "x": 456, "y": 30, "label": "result R", "size": 18}, {"id": "e1", "type": "box", "x": 20, "y": 60, "w": 196, "h": 36, "label": "Kim · no boss", "size": 18}, {"id": "e2", "type": "box", "x": 20, "y": 104, "w": 196, "h": 36, "label": "Lee · boss Kim", "size": 18}, {"id": "e3", "type": "box", "x": 20, "y": 148, "w": 196, "h": 36, "label": "Park · boss Kim", "size": 18}, {"id": "e4", "type": "box", "x": 20, "y": 192, "w": 196, "h": 36, "label": "Choi · boss Lee", "size": 18}, {"id": "e5", "type": "box", "x": 20, "y": 236, "w": 196, "h": 36, "label": "Jung · boss Choi", "size": 18}], "note": "Only the employee table so far; the working table and the result are empty. First the **anchor** (`WHERE ID = 1`) runs once.", "guess": {"ask": "Which rows does the anchor add?", "choices": ["Kim", "Kim, Lee, Park", "all 5"], "answer": ["Kim"]}}, {"title": "Step 0", "add": [{"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Kim · 0", "tone": "blue", "size": 18}, {"id": "e1", "type": "box", "x": 20, "y": 60, "w": 196, "h": 36, "label": "Kim · no boss", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "tone": "blue", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "step 0: anchor", "size": 20}], "note": "Step 0: the anchor puts **Kim · 0** into the result and into the working table. The number is the DEPTH below Kim.", "guess": {"ask": "Who goes into the next working table?", "choices": ["Lee, Park", "Lee", "Choi"], "answer": ["Lee, Park"]}}, {"title": "Step 1", "add": [{"id": "e1", "type": "box", "x": 20, "y": 60, "w": 196, "h": 36, "label": "Kim · no boss", "tone": "gray", "size": 18}, {"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Lee · 1", "tone": "blue", "size": 18}, {"id": "w1", "type": "box", "x": 262, "y": 104, "w": 150, "h": 36, "label": "Park · 1", "tone": "blue", "size": 18}, {"id": "e2", "type": "box", "x": 20, "y": 104, "w": 196, "h": 36, "label": "Lee · boss Kim", "tone": "blue", "size": 18}, {"id": "e3", "type": "box", "x": 20, "y": 148, "w": 196, "h": 36, "label": "Park · boss Kim", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "step 1: recursive term", "size": 20}], "note": "Step 1: the recursive term looks **only** at the working table (Kim) and finds their reports. The new rows, **Lee, Park**, join the result and become the working table.", "guess": {"ask": "Working table at step 2?", "choices": ["Choi", "Choi, Jung", "empty"], "answer": ["Choi"]}}, {"title": "Step 2", "remove": ["w1"], "add": [{"id": "e2", "type": "box", "x": 20, "y": 104, "w": 196, "h": 36, "label": "Lee · boss Kim", "tone": "gray", "size": 18}, {"id": "e3", "type": "box", "x": 20, "y": 148, "w": 196, "h": 36, "label": "Park · boss Kim", "tone": "gray", "size": 18}, {"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Choi · 2", "tone": "blue", "size": 18}, {"id": "e4", "type": "box", "x": 20, "y": 192, "w": 196, "h": 36, "label": "Choi · boss Lee", "tone": "blue", "size": 18}, {"id": "r4", "type": "box", "x": 456, "y": 192, "w": 200, "h": 36, "label": "Choi · 2", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "step 2: recursive term", "size": 20}], "note": "Step 2: the recursive term looks **only** at the working table (Lee, Park) and finds their reports. The new row, **Choi**, joins the result and becomes the working table. Park has no reports.", "guess": {"ask": "Working table at step 3?", "choices": ["Jung", "Choi, Jung", "empty"], "answer": ["Jung"]}}, {"title": "Step 3", "add": [{"id": "e4", "type": "box", "x": 20, "y": 192, "w": 196, "h": 36, "label": "Choi · boss Lee", "tone": "gray", "size": 18}, {"id": "w0", "type": "box", "x": 262, "y": 60, "w": 150, "h": 36, "label": "Jung · 3", "tone": "blue", "size": 18}, {"id": "e5", "type": "box", "x": 20, "y": 236, "w": 196, "h": 36, "label": "Jung · boss Choi", "tone": "blue", "size": 18}, {"id": "r5", "type": "box", "x": 456, "y": 236, "w": 200, "h": 36, "label": "Jung · 3", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "size": 18}, {"id": "r4", "type": "box", "x": 456, "y": 192, "w": 200, "h": 36, "label": "Choi · 2", "size": 18}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "step 3: recursive term", "size": 20}], "note": "Step 3: the recursive term looks **only** at the working table (Choi) and finds their reports. The new row, **Jung**, joins the result and becomes the working table.", "guess": {"ask": "Look for Jung's reports. The working table becomes?", "choices": ["empty", "Kim", "Jung"], "answer": ["empty"]}}, {"title": "Step 4", "remove": ["w0"], "add": [{"id": "e5", "type": "box", "x": 20, "y": 236, "w": 196, "h": 36, "label": "Jung · boss Choi", "tone": "gray", "size": 18}, {"id": "r1", "type": "box", "x": 456, "y": 60, "w": 200, "h": 36, "label": "Kim · 0", "size": 18}, {"id": "r2", "type": "box", "x": 456, "y": 104, "w": 200, "h": 36, "label": "Lee · 1", "size": 18}, {"id": "r3", "type": "box", "x": 456, "y": 148, "w": 200, "h": 36, "label": "Park · 1", "size": 18}, {"id": "r4", "type": "box", "x": 456, "y": 192, "w": 200, "h": 36, "label": "Choi · 2", "size": 18}, {"id": "r5", "type": "box", "x": 456, "y": 236, "w": 200, "h": 36, "label": "Jung · 3", "size": 18}, {"id": "wempty", "type": "text", "x": 262, "y": 78, "label": "(empty)", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 20, "y": 320, "label": "step 4: 0 new rows → stop", "tone": "red", "size": 20}], "note": "Jung has no reports. Zero new rows, so **the working table is empty** and the loop stops. The result holds 5 rows."}]}
```
:::

The middle column is the working table and the right one is the growing result. Blue is who's new in this step; gray is who came out in an earlier step.

In SQL, the anchor and the recursive term are joined with `UNION ALL`.

```sql
WITH RECURSIVE R(ID, NAME, DEPTH) AS (
  SELECT ID, NAME, 0 FROM EMP WHERE ID = 1          -- anchor
  UNION ALL
  SELECT E.ID, E.NAME, R.DEPTH + 1                  -- recursive term
  FROM EMP E JOIN R ON E.MANAGER_ID = R.ID
)
SELECT * FROM R ORDER BY DEPTH, ID;
```

Output (sqlite3; PostgreSQL 17 gives the same 5 rows)

```text
ID  NAME  DEPTH
--  ----  -----
1   Kim   0
2   Lee   1
3   Park  1
4   Choi  2
5   Jung  3
```

Here are the picture's state changes printed by a few lines of Python.

```python
emp = {1: ("Kim", None), 2: ("Lee", 1), 3: ("Park", 1), 4: ("Choi", 2), 5: ("Jung", 4)}
working = [(1, "Kim", 0)]                 # what the anchor returns
result = list(working)
step = 0
while working:
    print("step", step, "working table:", [name for _, name, _ in working])
    nxt = [(eid, name, depth + 1)          # recursive term: find reports of the working table
           for mid, _, depth in working
           for eid, (name, boss) in emp.items() if boss == mid]
    result += nxt
    working = nxt
    step += 1
print("step", step, "working table: [] → stop")
print(result)
```

Output

```text
step 0 working table: ['Kim']
step 1 working table: ['Lee', 'Park']
step 2 working table: ['Choi']
step 3 working table: ['Jung']
step 4 working table: [] → stop
[(1, 'Kim', 0), (2, 'Lee', 1), (3, 'Park', 1), (4, 'Choi', 2), (5, 'Jung', 3)]
```

## Why it works

1. What fills the `R` slot in the recursive term is not "the whole result so far" but **the new rows from the previous step**. So it never finds the same person twice; it goes down one level at a time.
2. The stopping rule is "zero new rows". Looking for the reports of Jung, at the bottom, finds no one, so the working table empties and it stops.
3. That's why you don't need to know the depth in advance. The step number is how many levels below Kim a person is.

## Where it breaks

- **A cycle never ends.** If Kim's boss were wrongly set to Jung, the working table would never empty. The PostgreSQL manual suggests `UNION` (drop duplicates), an array of visited ids, or the `CYCLE` clause. On PostgreSQL 17, adding `CYCLE ID SET IS_CYCLE USING PATH` marked the row where Kim came back with `t` and stopped. MySQL cuts the query off past `cte_max_recursion_depth` (default 1000).
- **Forgot the stopping condition?** An outer `LIMIT` is a safety net. This query returned 1, 2, 3 and stopped on both sqlite3 and PostgreSQL 17.

```sql
WITH RECURSIVE N(X) AS (SELECT 1 UNION ALL SELECT X + 1 FROM N)   -- no stopping condition
SELECT X FROM N LIMIT 3;
```

- **Limits on the recursive term**: the MySQL manual says it can't contain aggregate functions, window functions, `GROUP BY`, `ORDER BY` or `DISTINCT`, and must reference the CTE only once, in its `FROM`.
- **The anchor decides the column types.** In the MySQL manual's example, a column that starts as `'abc'` and is lengthened with `CONCAT` gets truncated (non-strict mode) or raises an error. Make it wide enough in the anchor with `CAST`.
- **Order is not promised.** If you need an order, sort outside with `ORDER BY`.

## Compared with

:::: compare
::: col
**Recursive CTE**

Builds one whole level as a table, then moves to the next: Lee, Park, Choi, Jung (breadth-first). It only keeps the previous level's table, so there's no call stack.
:::
::: col
**Recursive function**

Goes all the way down one person before coming back: Lee, Choi, Jung, Park (depth-first). The call stack grows as deep as the tree.
:::
::::

Recursive in name only: a recursive CTE is really much closer to the `while working:` loop in the Python above.

::: fold
**If you know JavaScript**

A recursive function finds the same people in a different order. It's depth-first, so it finishes everything under Lee before it gets to Park.

```javascript
const emp = [
  { id: 1, name: "Kim", managerId: null }, { id: 2, name: "Lee", managerId: 1 },
  { id: 3, name: "Park", managerId: 1 }, { id: 4, name: "Choi", managerId: 2 },
  { id: 5, name: "Jung", managerId: 4 },
];

function reports(id, depth = 0) {          // all the way down one person first
  return emp.filter(e => e.managerId === id)
    .flatMap(e => [`${e.name}:${depth + 1}`, ...reports(e.id, depth + 1)]);
}

console.log(reports(1).join(" "));
```

Output

```text
Lee:1 Choi:2 Jung:3 Park:1
```
:::

## Check yourself

::: check
In the picture, why is the working table at step 2 just Choi? What happened to Park's reports?

Step 2 looks for the reports of step 1's working table (Lee, Park). Lee's report is Choi, and Park has none, so only Choi is left.
:::

::: check
What would happen if the recursive term got "the whole result so far" instead of the working table? Explain it in your own words.

Every step would start again from Kim, so Lee and Park would come out again, and the same people would be added over and over. The working table would never empty, so it would never stop.
:::

::: check
Write it without looking: a recursive CTE that makes the 24 numbers 0 to 23 (hours of a day). Where does the stopping condition go?

`WITH RECURSIVE H(X) AS (SELECT 0 UNION ALL SELECT X + 1 FROM H WHERE X < 23) SELECT X FROM H;` The `WHERE X < 23` in the recursive term blocks a new row at 23, which empties the working table.
:::
