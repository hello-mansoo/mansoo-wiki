---
{
  "title": "Set operations (UNION, INTERSECT, EXCEPT)",
  "summary": "Stack two query results with the same shape, or pick the rows they share or the rows only one of them has."
}
---
## Why bother?

"Which articles were read on both phone and PC?", "Which only on PC?", "Show this year's table and last year's as one list." Sometimes you want to treat two results of the same shape **like sets**.

JOINs or subqueries can do it too. But a set operation reads like the question itself, which makes it much easier to follow.

## Names first

- **UNION**: stacks two results and **removes duplicate rows**.
- **UNION ALL**: stacks them and keeps duplicates. No duplicate check, so it's faster.
- **INTERSECT**: keeps only rows that are in both.
- **EXCEPT**: keeps rows that are only on the left. Oracle calls it `MINUS`, a name MySQL doesn't accept (MySQL manual).
- **Union compatible**: the two queries must have the same number of columns, and columns in the same position must have matching types. The result takes its column names from the left query.

Think of two attendance sheets. Clip them together as they are and you have UNION ALL; write each repeated name once and you have UNION. People on both sheets are INTERSECT; people only on the first sheet are EXCEPT.

## Step by step

Here is the view-log table `VIEW_LOGS`. The 4 phone views are for articles 1, 2, 3, 1, and the 5 PC views are for 1, 3, 3, 2, 4.

```sql
CREATE TABLE VIEW_LOGS (LOG_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER, DEVICE_TYPE TEXT, STAY_SECONDS INTEGER);
INSERT INTO VIEW_LOGS VALUES (1,1,'MOBILE',90),(2,1,'PC',30),(3,2,'MOBILE',70),(4,3,'PC',20),(5,3,'MOBILE',100),
  (6,3,'PC',50),(7,2,'PC',60),(8,1,'MOBILE',60),(9,4,'PC',60);
```

Let's apply the four operations to the same two lists, one after another.

::: sketch
```json
{"caption": "UNION ALL, UNION, INTERSECT and EXCEPT applied in turn to the same two lists", "kind": "frames", "width": 680, "height": 390, "frames": [{"title": "Start", "add": [{"id": "hm", "type": "text", "x": 20, "y": 24, "label": "MOBILE", "size": 18}, {"id": "hp", "type": "text", "x": 190, "y": 24, "label": "PC", "size": 18}, {"id": "m1", "type": "box", "x": 20, "y": 46, "w": 150, "h": 30, "label": "doc 1  (#1)", "size": 18}, {"id": "m3", "type": "box", "x": 20, "y": 82, "w": 150, "h": 30, "label": "doc 2  (#3)", "size": 18}, {"id": "m5", "type": "box", "x": 20, "y": 118, "w": 150, "h": 30, "label": "doc 3  (#5)", "size": 18}, {"id": "m8", "type": "box", "x": 20, "y": 154, "w": 150, "h": 30, "label": "doc 1  (#8)", "size": 18}, {"id": "p2", "type": "box", "x": 190, "y": 46, "w": 150, "h": 30, "label": "doc 1  (#2)", "size": 18}, {"id": "p4", "type": "box", "x": 190, "y": 82, "w": 150, "h": 30, "label": "doc 3  (#4)", "size": 18}, {"id": "p6", "type": "box", "x": 190, "y": 118, "w": 150, "h": 30, "label": "doc 3  (#6)", "size": 18}, {"id": "p7", "type": "box", "x": 190, "y": 154, "w": 150, "h": 30, "label": "doc 2  (#7)", "size": 18}, {"id": "p9", "type": "box", "x": 190, "y": 190, "w": 150, "h": 30, "label": "doc 4  (#9)", "size": 18}], "note": "The article numbers of the 4 phone views and the 5 PC views. Some articles repeat.", "guess": {"ask": "How many rows does UNION ALL give?", "choices": ["4", "5", "9"], "answer": ["9"]}}, {"title": "UNION ALL", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "UNION ALL", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "doc 1", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "doc 2", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "doc 3", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "doc 1", "tone": "blue", "size": 18}, {"id": "r4", "type": "box", "x": 400, "y": 190, "w": 240, "h": 30, "label": "doc 1", "tone": "blue", "size": 18}, {"id": "r5", "type": "box", "x": 400, "y": 226, "w": 240, "h": 30, "label": "doc 3", "tone": "blue", "size": 18}, {"id": "r6", "type": "box", "x": 400, "y": 262, "w": 240, "h": 30, "label": "doc 3", "tone": "blue", "size": 18}, {"id": "r7", "type": "box", "x": 400, "y": 298, "w": 240, "h": 30, "label": "doc 2", "tone": "blue", "size": 18}, {"id": "r8", "type": "box", "x": 400, "y": 334, "w": 240, "h": 30, "label": "doc 4", "tone": "blue", "size": 18}], "note": "UNION ALL **just appends** the right list under the left one: 4 + 5 = **9 rows**. No duplicate check, so it's fast.", "guess": {"ask": "How many repeated rows will UNION remove?", "choices": ["3", "4", "5"], "answer": ["5"]}}, {"title": "Find repeats", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "UNION", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "doc 1", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "doc 2", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "doc 3", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "doc 1", "tone": "gray", "size": 18}, {"id": "x3", "type": "text", "x": 650, "y": 169, "label": "✕", "tone": "red", "size": 18}, {"id": "r4", "type": "box", "x": 400, "y": 190, "w": 240, "h": 30, "label": "doc 1", "tone": "gray", "size": 18}, {"id": "x4", "type": "text", "x": 650, "y": 205, "label": "✕", "tone": "red", "size": 18}, {"id": "r5", "type": "box", "x": 400, "y": 226, "w": 240, "h": 30, "label": "doc 3", "tone": "gray", "size": 18}, {"id": "x5", "type": "text", "x": 650, "y": 241, "label": "✕", "tone": "red", "size": 18}, {"id": "r6", "type": "box", "x": 400, "y": 262, "w": 240, "h": 30, "label": "doc 3", "tone": "gray", "size": 18}, {"id": "x6", "type": "text", "x": 650, "y": 277, "label": "✕", "tone": "red", "size": 18}, {"id": "r7", "type": "box", "x": 400, "y": 298, "w": 240, "h": 30, "label": "doc 2", "tone": "gray", "size": 18}, {"id": "x7", "type": "text", "x": 650, "y": 313, "label": "✕", "tone": "red", "size": 18}, {"id": "r8", "type": "box", "x": 400, "y": 334, "w": 240, "h": 30, "label": "doc 4", "size": 18}], "note": "UNION stacks, then keeps one copy of rows that are **entirely equal**. The 5 rows already seen above are crossed out.", "guess": {"ask": "Remove the crossed-out rows. How many are left?", "choices": ["4", "5", "9"], "answer": ["4"]}}, {"title": "UNION", "remove": ["r4", "r5", "r6", "r7", "r8", "x3", "x4", "x5", "x6", "x7"], "add": [{"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "doc 1", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "doc 2", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "doc 3", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "doc 4", "tone": "blue", "size": 18}], "note": "**4 rows** are left (1, 2, 3, 4). Finding equal rows takes sorting or hashing, so it's more work than UNION ALL.", "guess": {"ask": "Which articles are in both lists (INTERSECT)?", "choices": ["1, 2, 3", "1, 3", "4"], "answer": ["1, 2, 3"]}}, {"title": "INTERSECT", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "INTERSECT", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "doc 1 · M yes · P yes", "tone": "blue", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "doc 2 · M yes · P yes", "tone": "blue", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "doc 3 · M yes · P yes", "tone": "blue", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "doc 4 · M no · P yes", "tone": "gray", "size": 18}], "note": "INTERSECT keeps rows that are **in both**. Doc 4 is only in PC, so it drops; the result is 1, 2, 3.", "guess": {"ask": "PC EXCEPT MOBILE (only in PC)?", "choices": ["1, 2, 3", "4", "none"], "answer": ["4"]}}, {"title": "EXCEPT", "add": [{"id": "hr", "type": "text", "x": 400, "y": 24, "label": "PC EXCEPT MOBILE", "size": 18}, {"id": "r0", "type": "box", "x": 400, "y": 46, "w": 240, "h": 30, "label": "doc 1 · P yes · M yes", "tone": "gray", "size": 18}, {"id": "r1", "type": "box", "x": 400, "y": 82, "w": 240, "h": 30, "label": "doc 2 · P yes · M yes", "tone": "gray", "size": 18}, {"id": "r2", "type": "box", "x": 400, "y": 118, "w": 240, "h": 30, "label": "doc 3 · P yes · M yes", "tone": "gray", "size": 18}, {"id": "r3", "type": "box", "x": 400, "y": 154, "w": 240, "h": 30, "label": "doc 4 · P yes · M no", "tone": "blue", "size": 18}], "note": "EXCEPT keeps rows that are **only on the left**. PC docs 1, 2, 3 are also in MOBILE, so only **4** is left. Swap the sides and the result is empty."}]}
```
:::

Blue rows stay in the result; gray rows and ✕ marks drop out. In the right column, M and P say whether the article is in the MOBILE list and the PC list.

Here are the queries we actually ran, with their results.

```sql
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE'
INTERSECT
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC'
ORDER BY 1;
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC'
EXCEPT
SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE';
SELECT COUNT(*) AS UNION_ROWS FROM (
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE'
  UNION
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC');
SELECT COUNT(*) AS UNION_ALL_ROWS FROM (
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'MOBILE'
  UNION ALL
  SELECT ARTICLE_ID FROM VIEW_LOGS WHERE DEVICE_TYPE = 'PC');
```

Output (sqlite3; PostgreSQL 17 gives the same values)

```text
ARTICLE_ID
----------
1
2
3
ARTICLE_ID
----------
4
UNION_ROWS
----------
4
UNION_ALL_ROWS
--------------
9
```

## Why it works

1. Set operations compare **whole rows**. That's why the column count and types have to match.
2. UNION, INTERSECT and EXCEPT have to find equal rows, which takes sorting or hashing. Only UNION ALL skips that work.
3. When comparing whole rows, two NULLs count as **equal**. That's a different rule from `=` in a condition. `SELECT NULL EXCEPT SELECT NULL` returned 0 rows on both sqlite3 and PostgreSQL 17. So for a difference of lists that may contain NULL, EXCEPT is safer than NOT IN.

## Where it breaks

**When you mix them, the grouping order differs between databases.** The PostgreSQL and MySQL manuals say INTERSECT binds tighter than UNION and EXCEPT. The SQLite manual says they all group left to right. The results really do differ.

```sql
SELECT 1 AS X UNION SELECT 2 INTERSECT SELECT 2 ORDER BY 1;
```

Output (sqlite3, then PostgreSQL 17)

```text
X
-
2
 x
---
 1
 2
(2 rows)
```

SQLite computed (1 ∪ 2) ∩ 2 = {2}; PostgreSQL computed 1 ∪ (2 ∩ 2) = {1, 2}. When you mix them, spell the order out with parentheses.

- **ORDER BY goes once, at the very end**, and applies to the whole combined result. The PostgreSQL manual says it can only use output column names or numbers there.
- **MySQL versions**: INTERSECT and EXCEPT exist from MySQL 8.0.31. Before that, people imitated them with JOIN or NOT EXISTS.
- If you don't need duplicates removed, use UNION ALL. Plain UNION always pays for removing them.

## Compared with

:::: compare
::: col
**SQL**

```sql
SELECT … INTERSECT SELECT …
SELECT … EXCEPT    SELECT …
SELECT … UNION     SELECT …
```
:::
::: col
**Python set**

```python
mobile & pc    # {1, 2, 3}
pc - mobile    # {4}
mobile | pc    # {1, 2, 3, 4}
```
:::
::::

Same rules as `&`, `-` and `|` on a Python `set`. The difference is that SQL also has UNION ALL, which keeps duplicates. That matches gluing two lists together (`a + b`), not a set operation.

::: fold
**If you know JavaScript**

Recent Node (22 and up) has the same operations as methods on `Set`. Spreading two arrays into one gives 9 elements, like UNION ALL.

```javascript
const mobile = new Set([1, 2, 3, 1]);
const pc = new Set([1, 3, 3, 2, 4]);
console.log(mobile.intersection(pc), pc.difference(mobile), mobile.union(pc));
console.log([...[1, 2, 3, 1], ...[1, 3, 3, 2, 4]].length);   // just glued together, like UNION ALL
```

Output

```text
Set(3) { 1, 2, 3 } Set(1) { 4 } Set(4) { 1, 2, 3, 4 }
9
```
:::

## Check yourself

::: check
What do `MOBILE EXCEPT PC` and `PC EXCEPT MOBILE` each return?

Every phone article {1, 2, 3} is also a PC article, so the first is empty and the second is {4}.
:::

::: check
In your own words: why does UNION give 4 rows and UNION ALL 9?

UNION ALL stacks the 4 and 5 rows as they are: 9. UNION reduces the equal rows (the 5 repeats of 1, 2, 3) to one each, leaving {1, 2, 3, 4}: 4 rows.
:::

::: check
Redraw it without looking: apply UNION by hand to the two lists (1, 2, 3, 1 and 1, 3, 3, 2, 4). How many ✕ marks do you get?

Five. In stacking order, the 4th value (1), the 5th (1), the 6th and 7th (3) and the 8th (2) have already appeared above.
:::
