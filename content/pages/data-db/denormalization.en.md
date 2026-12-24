---
{
  "title": "Denormalization",
  "summary": "Deliberately keep a copy of a fact, or a precomputed value, in one more place so reads get faster."
}
---
## Why bother?

Say the article list shows a view count for each article. Should every page load count millions of view logs per article? If the list opens hundreds of times a second, the same calculation repeats endlessly.

So the article table gets a `VIEW_COUNT` column, bumped by 1 whenever a log comes in. **Keeping a duplicate on purpose, for reads,** is denormalization. There's one price: the same fact now lives in two places, and the two can disagree.

## Names first

- **Source of truth**: where a fact is first recorded. Here it's the view log table `VIEW_LOGS`.
- **Derived value**: a value you can compute from the source, such as a view count, a total or a balance.
- **Summary table**: a table of derived values gathered in advance, such as daily view counts.
- **Materialized view**: a view whose query result is actually stored. PostgreSQL recomputes it only when you run `REFRESH MATERIALIZED VIEW`.
- **Reconciliation**: comparing a copy with a value recomputed from the source to find disagreements.

Think of a household account book. The list of transactions is the source, and the "balance" line at the bottom is a copy. Writing the balance saves re-adding everything each time, but log one purchase and forget to update the balance, and you'll read a wrong balance.

## Step by step

At first article 1 has 2 logs and article 2 has 1. The copy, `VIEW_COUNT`, agrees: 2 and 1. Then two events arrive.

::: sketch
```json
{"caption": "A copy column drifts from its source, then reconciliation and recounting bring it back", "kind": "frames", "width": 720, "height": 350, "frames": [{"title": "Start", "add": [{"id": "ta", "type": "text", "x": 20, "y": 22, "label": "ARTICLES · the copy", "tone": "mute", "size": 18}, {"id": "tl", "type": "text", "x": 462, "y": 22, "label": "VIEW_LOGS · the source", "tone": "mute", "size": 18}, {"id": "ah0", "type": "box", "x": 20, "y": 46, "w": 130, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "ah1", "type": "box", "x": 156, "y": 46, "w": 138, "h": 34, "label": "VIEW_COUNT", "tone": "mute", "size": 18}, {"id": "lh0", "type": "box", "x": 462, "y": 46, "w": 104, "h": 34, "label": "LOG_ID", "tone": "mute", "size": 18}, {"id": "lh1", "type": "box", "x": 572, "y": 46, "w": 132, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "a1_0", "type": "box", "x": 20, "y": 90, "w": 130, "h": 32, "label": "1", "size": 18}, {"id": "a1_1", "type": "box", "x": 156, "y": 90, "w": 138, "h": 32, "label": "2", "size": 18}, {"id": "a2_0", "type": "box", "x": 20, "y": 130, "w": 130, "h": 32, "label": "2", "size": 18}, {"id": "a2_1", "type": "box", "x": 156, "y": 130, "w": 138, "h": 32, "label": "1", "size": 18}, {"id": "l1_0", "type": "box", "x": 462, "y": 90, "w": 104, "h": 32, "label": "1", "size": 18}, {"id": "l1_1", "type": "box", "x": 572, "y": 90, "w": 132, "h": 32, "label": "1", "size": 18}, {"id": "l2_0", "type": "box", "x": 462, "y": 130, "w": 104, "h": 32, "label": "2", "size": 18}, {"id": "l2_1", "type": "box", "x": 572, "y": 130, "w": 132, "h": 32, "label": "1", "size": 18}, {"id": "l3_0", "type": "box", "x": 462, "y": 170, "w": 104, "h": 32, "label": "3", "size": 18}, {"id": "l3_1", "type": "box", "x": 572, "y": 170, "w": 132, "h": 32, "label": "2", "size": 18}], "note": "Article 1 has 2 logs and article 2 has 1. The copy, VIEW_COUNT, agrees with the source: 2 and 1.", "guess": {"ask": "After event 1, article 2's VIEW_COUNT?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "Event 1", "add": [{"id": "l4_0", "type": "box", "x": 462, "y": 210, "w": 104, "h": 32, "label": "4", "tone": "blue", "size": 18}, {"id": "l4_1", "type": "box", "x": 572, "y": 210, "w": 132, "h": 32, "label": "2", "tone": "blue", "size": 18}, {"id": "a2_1", "type": "box", "x": 156, "y": 130, "w": 138, "h": 32, "label": "2", "tone": "blue", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "BEGIN · insert log 4 + add 1 to article 2 · COMMIT", "tone": "blue", "size": 18}], "note": "Log 4 (article 2) goes in, and the copy gets +1 in the same transaction. Article 2: 2 logs, copy **2**. They agree.", "guess": {"ask": "After event 2 (only log 5 goes in), article 1's VIEW_COUNT?", "choices": ["2", "3"], "answer": ["2"]}}, {"title": "Event 2", "add": [{"id": "l4_0", "type": "box", "x": 462, "y": 210, "w": 104, "h": 32, "label": "4", "size": 18}, {"id": "l4_1", "type": "box", "x": 572, "y": 210, "w": 132, "h": 32, "label": "2", "size": 18}, {"id": "l5_0", "type": "box", "x": 462, "y": 250, "w": 104, "h": 32, "label": "5", "tone": "red", "size": 18}, {"id": "l5_1", "type": "box", "x": 572, "y": 250, "w": 132, "h": 32, "label": "1", "tone": "red", "size": 18}, {"id": "a2_1", "type": "box", "x": 156, "y": 130, "w": 138, "h": 32, "label": "2", "size": 18}, {"id": "a1_1", "type": "box", "x": 156, "y": 90, "w": 138, "h": 32, "label": "2", "tone": "red", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "insert log 5 only (copy update missed)", "tone": "red", "size": 18}], "note": "Log 5 (article 1) went in, but the copy update was missed. Article 1 has 3 logs, yet the copy **stays at 2**. The screen shows a wrong number.", "guess": {"ask": "Recount article 1 from the source?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "Reconcile", "add": [{"id": "ah2", "type": "box", "x": 300, "y": 46, "w": 138, "h": 34, "label": "RECOUNTED", "tone": "mute", "size": 18}, {"id": "a1_2", "type": "box", "x": 300, "y": 90, "w": 138, "h": 32, "label": "3", "tone": "red", "size": 18}, {"id": "a2_2", "type": "box", "x": 300, "y": 130, "w": 138, "h": 32, "label": "2", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "reconcile: article 1  2 ≠ 3", "tone": "red", "size": 18}], "note": "Put a fresh count from the source beside the copy. Article 1: copy 2, recount **3**. They disagree; article 2 agrees.", "guess": {"ask": "After the repair, article 1's VIEW_COUNT?", "choices": ["2", "3", "5"], "answer": ["3"]}}, {"title": "Repair", "add": [{"id": "l5_0", "type": "box", "x": 462, "y": 250, "w": 104, "h": 32, "label": "5", "size": 18}, {"id": "l5_1", "type": "box", "x": 572, "y": 250, "w": 132, "h": 32, "label": "1", "size": 18}, {"id": "a1_1", "type": "box", "x": 156, "y": 90, "w": 138, "h": 32, "label": "3", "tone": "blue", "size": 18}, {"id": "a1_2", "type": "box", "x": 300, "y": 90, "w": 138, "h": 32, "label": "3", "tone": "blue", "size": 18}, {"id": "ev", "type": "text", "x": 20, "y": 322, "label": "repair: recount from the source, overwrite", "tone": "blue", "size": 18}], "note": "Recount from the source and overwrite. Article 1 is **3** and article 2 is 2; they agree again. The source made the repair possible."}]}
```
:::

The left side is the article table holding the copy; the right side is the log table, the source. Red marks where the copy disagrees with the source; blue marks what was just set right.

Let's run the same thing on sqlite3.

```sql
CREATE TABLE ARTICLES  (ARTICLE_ID INTEGER PRIMARY KEY, VIEW_COUNT INTEGER NOT NULL);
CREATE TABLE VIEW_LOGS (LOG_ID INTEGER PRIMARY KEY, ARTICLE_ID INTEGER);
INSERT INTO ARTICLES  VALUES (1, 2), (2, 1);           -- the copy: view counts
INSERT INTO VIEW_LOGS VALUES (1, 1), (2, 1), (3, 2);   -- the source: view logs

-- Event 1: change the log and the copy together in one transaction
BEGIN;
INSERT INTO VIEW_LOGS VALUES (4, 2);
UPDATE ARTICLES SET VIEW_COUNT = VIEW_COUNT + 1 WHERE ARTICLE_ID = 2;
COMMIT;

-- Event 2: only the log goes in; the copy update is missed (bulk load, missing code, ...)
INSERT INTO VIEW_LOGS VALUES (5, 1);

-- Reconcile: compare the copy with a fresh count from the source
SELECT A.ARTICLE_ID, A.VIEW_COUNT AS STORED, COUNT(V.LOG_ID) AS RECOUNTED
FROM ARTICLES A LEFT JOIN VIEW_LOGS V ON V.ARTICLE_ID = A.ARTICLE_ID
GROUP BY A.ARTICLE_ID
ORDER BY A.ARTICLE_ID;

-- Repair: recount from the source and overwrite
UPDATE ARTICLES SET VIEW_COUNT =
  (SELECT COUNT(*) FROM VIEW_LOGS V WHERE V.ARTICLE_ID = ARTICLES.ARTICLE_ID);
SELECT * FROM ARTICLES;
```

Output (sqlite3)

```text
ARTICLE_ID  STORED  RECOUNTED
----------  ------  ---------
1           2       3
2           2       2
ARTICLE_ID  VIEW_COUNT
----------  ----------
1           3
2           2
```

The reconciliation query found article 1's gap (2 vs 3), and the repair recounted from the source and overwrote it. Repair was possible only because the source was still there.

## Why it works

1. When reads far outnumber writes, doing a little extra work on each write and saving the count on each read means less work overall.
2. But if even one path that changes the source forgets the copy (event 2), they drift apart.
3. So **never delete the source**, and keep the copy rebuildable from it at any time. Fixing a copy is safe only when the fix is "recompute".

## Where it breaks

- **Updating through a trigger inside the DB** stops missing app code, but every write does more work. When writes pile onto one row, like the counter of one popular article, that row becomes a bottleneck.
- **A materialized view is stale until refreshed.** On PostgreSQL 17, a per-article view-count view built while article 1 had 2 logs still showed 2 after one more log went in, and showed 3 only after `REFRESH MATERIALIZED VIEW`. Decide first "how stale is acceptable".
- **Keep only the copy and drop the source** (delete logs, keep totals), and there's no way to fix a wrong number.

## Compared with

:::: compare
::: col
**Normalization**

Each fact lives in one place. Safe to edit, but reads must count or JOIN.
:::
::: col
**Denormalization**

A copy lives in one more place. Fast reads, but you must also build reconciliation and a way to recompute.
:::
::::

::: fold
**If you know JavaScript**

UI state hits the same issue. Keep a cart total separately and you'll eventually add an item and forget to update the total. That's why the rule "don't store derived values, compute them" exists. Denormalization breaks that rule **on purpose**.

```javascript
const cart = { items: [5000, 3000], total: 8000 };   // total is a copy you could compute from items
cart.items.push(2000);                               // forgot to update total
console.log(cart.total, cart.items.reduce((a, b) => a + b, 0));
```

Output

```text
8000 10000
```
:::

## Check yourself

::: check
After event 2 the screen shows a wrong view count. Without the source table, what couldn't you do?

Neither reconcile to find the gap nor recompute to restore the right value. Both the yardstick and the material to recount live in the source.
:::

::: check
Name two questions to ask yourself before adding a `VIEW_COUNT` column.

Is counting from the source every time really too slow? And how long may the copy be wrong, and how will you detect and recompute it when it is?
:::

::: check
Rebuild it without looking: if event 2 had been "insert log 5 and add 1 to article 1's `VIEW_COUNT` in the same transaction", what would reconciliation show?

Article 1 would be 3 stored and 3 recounted. Article 2 is 2 and 2. Nothing disagrees.
:::
