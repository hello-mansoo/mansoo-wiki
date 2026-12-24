---
{
  "title": "The relational model",
  "summary": "Keep data as tables of rows and columns, and ask questions only with operations that take tables and return tables."
}
---
## Why bother?

What if you had to rewrite your program every time the storage layout changed? That was life with 1960s data systems. Programs had to know the storage structure directly, as in "follow this record's next pointer".

In 1970 Edgar F. Codd proposed that users should **not need to know how data is laid out inside the machine**. Data would appear only as tables, and questions would be asked only through operations like "from this table, the rows meeting this condition". That is the relational model, and SQL is a language built on top of it.

## Names first

- **Relation**: a set of rows of the same shape. SQL calls it a table.
- **Tuple**: one element of a relation, i.e. a row in SQL.
- **Attribute**: a named slot, i.e. a column in SQL.
- **Domain**: the range of values an attribute may take, such as integers or dates.
- **Relational algebra**: operations that take relations and return relations. Textbooks write them with Greek letters.
  - **Selection**: keeps only the rows meeting a condition. Its symbol is sigma (σ); in SQL it's `WHERE`.
  - **Projection**: keeps only the columns you want. Its symbol is pi (π); in SQL it's the `SELECT` column list.
  - **Join**: glues together rows of two relations that meet a condition. Its symbol looks like a bow tie (⋈); in SQL it's `JOIN`.
- **Closure**: the result of an operation is again a relation, so you can apply another operation to it.

Think of selection as scissors that cut out horizontal strips and projection as scissors that cut out vertical strips. Whatever you cut out is still a table, so you can cut it again.

## Step by step

We start from one table, `ARTICLES`: 5 rows, 3 columns.

| ARTICLE_ID | CATEGORY | WRITER_NAME |
|---|---|---|
| 1 | account | Aira |
| 2 | account | Dexa |
| 3 | billing | Jun |
| 4 | notice | Mina |
| 5 | notice | Dexa |

We apply four queries in turn. Each operation leaves the original table alone and returns **a new table**.

::: sketch
```json
{"caption": "Selection cuts rows, projection cuts columns, and every result is a table again", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "Start", "add": [{"id": "h0", "type": "box", "x": 20, "y": 18, "w": 126, "h": 34, "label": "ARTICLE_ID", "tone": "mute", "size": 18}, {"id": "h1", "type": "box", "x": 160, "y": 18, "w": 156, "h": 34, "label": "CATEGORY", "tone": "mute", "size": 18}, {"id": "h2", "type": "box", "x": 330, "y": 18, "w": 156, "h": 34, "label": "WRITER_NAME", "tone": "mute", "size": 18}, {"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "size": 20}], "note": "A table with 5 rows and 3 columns. This table itself never changes; each operation returns a new one.", "guess": {"ask": "How many rows survive selecting CATEGORY = 'notice'?", "choices": ["1", "2", "3", "5"], "answer": ["2"]}}, {"title": "Selection", "add": [{"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "tone": "blue", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "tone": "blue", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "tone": "blue", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "tone": "blue", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}], "note": "Selection cuts **horizontally**. Only the 2 true rows stay; all 3 columns remain. It's SQL's WHERE.", "guess": {"ask": "Project the original table on WRITER_NAME. How many rows?", "choices": ["2", "4", "5"], "answer": ["5"]}}, {"title": "Projection", "add": [{"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "tone": "blue", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "tone": "blue", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}], "note": "Projection cuts **vertically**. Keeping only WRITER_NAME from the original table leaves all 5 rows, so Dexa appears twice.", "guess": {"ask": "With DISTINCT, how many rows?", "choices": ["3", "4", "5"], "answer": ["4"]}}, {"title": "DISTINCT", "add": [{"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "done", "fill": "solid", "size": 20}, {"id": "dup", "type": "text", "x": 504, "y": 265, "label": "duplicate ✕", "tone": "red", "size": 18}], "note": "Equal values are kept once. The second Dexa drops, leaving **4 rows**. SQL tables allow duplicates, so DISTINCT is needed to get a set.", "guess": {"ask": "Project the selection result (2 notice rows) on WRITER_NAME?", "choices": ["Mina, Dexa", "Aira, Dexa", "error"], "answer": ["Mina, Dexa"]}}, {"title": "Closure", "remove": ["dup"], "add": [{"id": "c1_0", "type": "box", "x": 20, "y": 62, "w": 126, "h": 38, "label": "1", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_1", "type": "box", "x": 160, "y": 62, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c1_2", "type": "box", "x": 330, "y": 62, "w": 156, "h": 38, "label": "Aira", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_0", "type": "box", "x": 20, "y": 108, "w": 126, "h": 38, "label": "2", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_1", "type": "box", "x": 160, "y": 108, "w": 156, "h": 38, "label": "account", "tone": "done", "fill": "solid", "size": 20}, {"id": "c2_2", "type": "box", "x": 330, "y": 108, "w": 156, "h": 38, "label": "Dexa", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_0", "type": "box", "x": 20, "y": 154, "w": 126, "h": 38, "label": "3", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_1", "type": "box", "x": 160, "y": 154, "w": 156, "h": 38, "label": "billing", "tone": "done", "fill": "solid", "size": 20}, {"id": "c3_2", "type": "box", "x": 330, "y": 154, "w": 156, "h": 38, "label": "Jun", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_0", "type": "box", "x": 20, "y": 200, "w": 126, "h": 38, "label": "4", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_1", "type": "box", "x": 160, "y": 200, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c4_2", "type": "box", "x": 330, "y": 200, "w": 156, "h": 38, "label": "Mina", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 20, "y": 246, "w": 126, "h": 38, "label": "5", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_1", "type": "box", "x": 160, "y": 246, "w": 156, "h": 38, "label": "notice", "tone": "done", "fill": "solid", "size": 20}, {"id": "c5_2", "type": "box", "x": 330, "y": 246, "w": 156, "h": 38, "label": "Dexa", "tone": "blue", "size": 20}, {"id": "res", "type": "text", "x": 20, "y": 314, "label": "Result: Mina, Dexa", "tone": "blue", "size": 20}], "note": "The selection's result is a table too, so projection can run on it. What's left is **Mina, Dexa**. This closure is why subqueries work."}]}
```
:::

Pale filled cells are what an operation throws away; blue outlines are what it keeps. The original table never changes.

```sql
SELECT * FROM ARTICLES WHERE CATEGORY = 'notice';      -- selection: filter rows
SELECT WRITER_NAME FROM ARTICLES;                       -- projection: pick columns
SELECT DISTINCT WRITER_NAME FROM ARTICLES;              -- remove duplicates
SELECT WRITER_NAME FROM (SELECT * FROM ARTICLES WHERE CATEGORY = 'notice');  -- a result is a table, so operate again
```

Output (sqlite3)

```text
ARTICLE_ID  CATEGORY  WRITER_NAME
----------  --------  -----------
4           notice    Mina
5           notice    Dexa
WRITER_NAME
-----------
Aira
Dexa
Jun
Mina
Dexa
WRITER_NAME
-----------
Aira
Dexa
Jun
Mina
WRITER_NAME
-----------
Mina
Dexa
```

## Why it works

1. Every operation takes tables in and gives a table out. So small operations stack like Lego bricks into long queries.
2. A query says only "what", never "how".
3. So the DBMS may run an equivalent, faster order instead (filter first, join later, and so on). That is the practical payoff of what Codd's paper called data independence.

## Where it breaks

- **An SQL table is not a set but a multiset (a bag) that allows duplicates.** Project alone, as in the second query, and the same value appears more than once. To use it like a set, add `DISTINCT` or give the table a primary key.
- **Rows have no order.** The results above came out in ID order only because sqlite3 read them in storage order. The same `DISTINCT` query on PostgreSQL 17 came out as Dexa, Jun, Aira, Mina. If you need an order, use `ORDER BY`.
- **NULL** was added by SQL; the pure relational model didn't have it. That's why "unknown" sneaks in beside true and false.

## Compared with

:::: compare
::: col
**Selection (WHERE)**

Cuts horizontally. Fewer rows; the columns stay.
:::
::: col
**Projection (SELECT column list)**

Cuts vertically. Fewer columns; the row count stays. `DISTINCT` removes duplicates.
:::
::::

::: fold
**If you know JavaScript**

`filter` is selection, `map` is projection and a `Set` removes duplicates. The difference is how it runs. JavaScript walks the array in the order you wrote, while the DBMS may use an index or reorder the work.

```javascript
const articles = [[1, "account", "Aira"], [2, "account", "Dexa"], [3, "billing", "Jun"], [4, "notice", "Mina"], [5, "notice", "Dexa"]]
  .map(([id, category, writer]) => ({ id, category, writer }));
const notice = articles.filter(a => a.category === "notice").map(a => a.writer);   // selection -> projection
const unique = [...new Set(articles.map(a => a.writer))];                          // projection -> remove duplicates
console.log(notice, unique);
```

Output

```text
[ 'Mina', 'Dexa' ] [ 'Aira', 'Dexa', 'Jun', 'Mina' ]
```
:::

## Check yourself

::: check
Why didn't projection alone reduce the number of rows? What do you add to reduce it?

An SQL table is a bag that allows duplicates, so picking a column keeps every row. Add `DISTINCT` to collapse equal values into one.
:::

::: check
Without the property "a result is again a table", which SQL features would become impossible?

Subqueries like `FROM (SELECT …)`, named intermediate results with `WITH`, set operations: everything that feeds a result back in as input.
:::

::: check
Rebuild it without looking: select `CATEGORY = 'account'`, then project `WRITER_NAME`. What is left?

Rows 1 and 2 remain, and projecting gives two values, Aira and Dexa. No names repeat this time, so adding `DISTINCT` gives the same.
:::
