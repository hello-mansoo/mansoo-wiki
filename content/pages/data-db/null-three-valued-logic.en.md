---
{
  "title": "NULL and three-valued logic",
  "summary": "NULL is not a value but \"unknown\", so comparisons get a third answer besides true and false: unknown."
}
---
## Why bother?

You ask for "every view that was not on a PC", and one log quietly goes missing. It was a view whose device wasn't recorded.

Real data has blanks. Filling a blank with 0 or an empty string records a **false fact**, like "stayed 0 seconds". So SQL keeps a separate NULL that means "we don't know". But compare with something unknown and the answer is unknown too. If you don't know this rule, you won't notice when `WHERE` drops rows.

## Names first

- **NULL**: a marker for a missing or unknown value. It is neither 0 nor an empty string.
- **Three-valued logic**: logic with **UNKNOWN** added to TRUE and FALSE. Comparing with NULL gives UNKNOWN.
- **IS NULL / IS NOT NULL**: operators that ask whether something is NULL. The answer is always true or false.
- **IS DISTINCT FROM**: a comparison that treats two NULLs as the same and NULL vs a value as different. In MySQL, `<=>` (NULL-safe equal) means the same as `IS NOT DISTINCT FROM`.
- **COALESCE(a, b, …)**: returns the first argument, from the left, that isn't NULL.

Picture an exam score sealed in an envelope. Ask "is the score in this envelope equal to 80?" and the answer is "open it and see". Ask "are these two sealed envelopes equal?" and it's the same answer.

## Step by step

Table `T` has 3 rows. Row 3's device is unknown, so it is NULL. What happens when we apply `WHERE DEVICE <> 'PC'`?

::: sketch
```json
{"caption": "A comparison with NULL turns UNKNOWN, and WHERE keeps only TRUE", "kind": "frames", "width": 680, "height": 330, "frames": [{"title": "Start", "add": [{"id": "q", "type": "text", "x": 20, "y": 30, "label": "SELECT ID FROM T WHERE DEVICE <> 'PC'", "size": 20}, {"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "size": 20}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "yellow", "fill": "hachure", "size": 20}], "note": "Three rows. #3's device is unknown, so it is NULL. WHERE will test the condition on each row.", "guess": {"ask": "#1: 'PC' <> 'PC' is?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["FALSE"]}}, {"title": "#1", "add": [{"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "tone": "red", "size": 20}, {"id": "e1", "type": "box", "x": 186, "y": 70, "w": 320, "h": 44, "label": "'PC' <> 'PC'", "size": 20}, {"id": "v1", "type": "box", "x": 522, "y": 70, "w": 138, "h": 44, "label": "FALSE", "tone": "gray", "size": 20}], "note": "'PC' equals 'PC', so 'different' is **FALSE**.", "guess": {"ask": "#2: 'MOBILE' <> 'PC' is?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["TRUE"]}}, {"title": "#2", "add": [{"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "size": 20}, {"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "tone": "red", "size": 20}, {"id": "e2", "type": "box", "x": 186, "y": 128, "w": 320, "h": 44, "label": "'MOBILE' <> 'PC'", "size": 20}, {"id": "v2", "type": "box", "x": 522, "y": 128, "w": 138, "h": 44, "label": "TRUE", "tone": "blue", "size": 20}], "note": "'MOBILE' differs from 'PC', so it's **TRUE**.", "guess": {"ask": "#3: NULL <> 'PC' is?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["UNKNOWN"]}}, {"title": "#3", "add": [{"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "size": 20}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "red", "size": 20}, {"id": "e3", "type": "box", "x": 186, "y": 186, "w": 320, "h": 44, "label": "NULL <> 'PC'", "size": 20}, {"id": "v3", "type": "box", "x": 522, "y": 186, "w": 138, "h": 44, "label": "UNKNOWN", "tone": "yellow", "fill": "hachure", "size": 20}], "note": "NULL could be anything: maybe 'PC', maybe not. So the answer is **UNKNOWN** too.", "guess": {"ask": "Which rows pass WHERE?", "choices": ["#2 only", "#2, #3", "#1, #2, #3"], "answer": ["#2 only"]}}, {"title": "WHERE", "add": [{"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "tone": "done", "fill": "solid", "size": 20}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "done", "fill": "solid", "size": 20}, {"id": "out", "type": "text", "x": 20, "y": 280, "label": "Result: #2", "tone": "blue", "size": 22}], "note": "WHERE keeps **only TRUE rows**. FALSE #1 and UNKNOWN #3 are both dropped, so #3, which isn't a PC row, silently disappears.", "guess": {"ask": "With IS DISTINCT FROM 'PC', #3 is?", "choices": ["TRUE", "FALSE", "UNKNOWN"], "answer": ["TRUE"]}}, {"title": "IS DISTINCT FROM", "add": [{"id": "q", "type": "text", "x": 20, "y": 30, "label": "SELECT ID FROM T WHERE DEVICE IS DISTINCT FROM 'PC'", "size": 20}, {"id": "r1", "type": "box", "x": 20, "y": 70, "w": 150, "h": 44, "label": "#1  ·  PC", "size": 20}, {"id": "e1", "type": "box", "x": 186, "y": 70, "w": 320, "h": 44, "label": "'PC' IS DISTINCT FROM 'PC'", "size": 18}, {"id": "r2", "type": "box", "x": 20, "y": 128, "w": 150, "h": 44, "label": "#2  ·  MOBILE", "size": 20}, {"id": "e2", "type": "box", "x": 186, "y": 128, "w": 320, "h": 44, "label": "'MOBILE' IS DISTINCT FROM 'PC'", "size": 18}, {"id": "r3", "type": "box", "x": 20, "y": 186, "w": 150, "h": 44, "label": "#3  ·  NULL", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "e3", "type": "box", "x": 186, "y": 186, "w": 320, "h": 44, "label": "NULL IS DISTINCT FROM 'PC'", "size": 18}, {"id": "v3", "type": "box", "x": 522, "y": 186, "w": 138, "h": 44, "label": "TRUE", "tone": "blue", "size": 20}, {"id": "out", "type": "text", "x": 20, "y": 280, "label": "Result: #2, #3", "tone": "blue", "size": 22}], "note": "IS DISTINCT FROM compares NULL like a value, so it **never returns UNKNOWN**. NULL differs from 'PC', so #3 is TRUE and the result is #2, #3."}]}
```
:::

The middle column is the comparison tested for each row; the right column is its result. Blue is true, gray is false, yellow is unknown. `WHERE` keeps **only the true rows**; the rows it drops are shaded pale.

Let's check with sqlite3. It was run as `sqlite3 -nullvalue NULL` so NULL is visible, and sqlite3 shows true as 1 and false as 0.

```sql
CREATE TABLE T (ID INTEGER, DEVICE TEXT);
INSERT INTO T VALUES (1, 'PC'), (2, 'MOBILE'), (3, NULL);
SELECT ID, DEVICE <> 'PC' AS TEST FROM T;           -- the comparison for each row
SELECT ID FROM T WHERE DEVICE <> 'PC';              -- only true rows stay
SELECT ID FROM T WHERE DEVICE IS DISTINCT FROM 'PC';
SELECT COUNT(*) AS ALL_ROWS, COUNT(DEVICE) AS NON_NULL FROM T;
```

Output (sqlite3)

```text
ID  TEST
--  ----
1   0
2   1
3   NULL
ID
--
2
ID
--
2
3
ALL_ROWS  NON_NULL
--------  --------
3         2
```

`COUNT(*)` counts rows; `COUNT(column)` counts only values that aren't NULL. `SUM` and `AVG` skip NULL too, so the divisor of `AVG` shrinks.

## Why it works

"Unknown" means "could be true, could be false". Try both cases: if the result is the same either way, the result is settled; if not, the result is unknown too.

| Expression | Result | Why |
|---|---|---|
| `NULL = NULL` | unknown | both values are unknown, so equality is too |
| `NULL AND false` | false | false whatever the unknown is |
| `NULL OR true` | true | true whatever the unknown is |
| `NULL AND true` | unknown | true if the unknown is true, false if it's false |
| `2 NOT IN (1, NULL)` | unknown | `2 <> 1` true AND `2 <> NULL` unknown |

```sql
SELECT NULL = NULL        AS EQ,
       NULL IS NULL       AS IS_NULL,
       NULL AND 0         AS AND_FALSE,
       NULL OR 1          AS OR_TRUE,
       2 NOT IN (1, NULL) AS NOT_IN,
       COALESCE(NULL, 0)  AS FILLED;
```

Output (sqlite3)

```text
EQ    IS_NULL  AND_FALSE  OR_TRUE  NOT_IN  FILLED
----  -------  ---------  -------  ------  ------
NULL  1        0          1        NULL    0
```

## Where it breaks

- **PostgreSQL is strict about booleans.** The query above fails on PostgreSQL 17 with `argument of AND must be type boolean, not type integer`. With `FALSE` and `TRUE` instead of `0` and `1`, it gives the same results (unknown, true, false, true, unknown, 0).
- **NOT IN with a subquery**: on table `T`, `ID NOT IN (SELECT ID FROM BLOCKED)` with 1 and NULL in `BLOCKED` returned **0 rows** on both sqlite3 and PostgreSQL 17. The equivalent `NOT EXISTS` returned 2 rows (2 and 3).
- **Sort position differs.** With `ORDER BY DEVICE`, sqlite3 put NULL first (3, 2, 1) and PostgreSQL 17 put it last (2, 1, 3). Where supported, write `NULLS FIRST` or `NULLS LAST`.
- **UNIQUE columns**: NULLs aren't equal to each other, so several NULLs fit. sqlite3 and PostgreSQL 17 both accepted two NULLs and rejected two identical emails.

## Compared with

:::: compare
::: col
**0 or an empty string**

A real value. `0 = 0` is true, and it counts in sums and averages.
:::
::: col
**NULL**

A marker for "no value". Even `NULL = NULL` is unknown, and `SUM` and `AVG` skip it.
:::
::::

::: fold
**If you know JavaScript**

JavaScript's `null` is just a value, so it equals itself. What resembles SQL NULL is `NaN`: it doesn't even equal itself, so it needs its own check. `??` plays the role of `COALESCE`.

```javascript
console.log(null === null, NaN === NaN, Number.isNaN(NaN), null ?? 0);
```

Output

```text
true false true 0
```
:::

## Check yourself

::: check
Explain with three-valued logic why `WHERE DEVICE <> 'PC'` drops the NULL row, and give two ways to fix it.

Comparing with NULL gives unknown, and `WHERE` keeps only true. Add `OR DEVICE IS NULL`, or write `IS DISTINCT FROM 'PC'` (in MySQL, `NOT (DEVICE <=> 'PC')`).
:::

::: check
Why is `NULL OR 1` true while `NULL AND 1` is unknown?

OR is true as soon as one side is true, whatever the other side is. AND depends on whether the other side (unknown) is true or false, so it can't be decided.
:::

::: check
Rebuild it without looking: how many rows of `T` survive `WHERE DEVICE = 'PC' OR DEVICE <> 'PC'`?

Only #1 and #2, two rows. Row 3 is unknown OR unknown, which is unknown, so it doesn't pass `WHERE`. "Either true or false" doesn't always hold.
:::
