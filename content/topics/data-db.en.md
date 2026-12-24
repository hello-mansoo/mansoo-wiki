## What you will learn

What do you need to know to keep data for a long time, change it safely and read it back fast? How tables are split up for storage, in what order one line of SQL reshapes a table, and what indexes and transactions do inside the engine. Last comes the basic statistics that keeps you from misreading numbers.

## Suggested order

1. **Data models**: the database and the program that manages it (DB and DBMS) → the relational model → [primary and foreign keys](/wiki/data-db/keys) → [normalization](/wiki/data-db/normalization) → denormalization → NULL and three-valued logic for missing values.
2. **SQL**: read [logical query processing](/wiki/data-db/logical-query-order) before anything else. Once you have watched the intermediate table change from the FROM clause through WHERE, GROUP BY, HAVING and SELECT to ORDER BY, [join types](/wiki/data-db/joins), aggregation, subqueries and [window functions](/wiki/data-db/window-functions) get much easier.
3. **Inside the engine**: [indexes and B+ trees](/wiki/data-db/index-btree) → query plans → [transactions and ACID](/wiki/data-db/transactions-acid) → [isolation levels and anomalies](/wiki/data-db/isolation-levels) → locks and MVCC → schema migration.
4. **The bigger picture**: the difference between processing transactions (OLTP) and analysing data (OLAP), the kinds of NoSQL stores, and [caches and consistency](/wiki/data-db/cache-consistency).
5. **Statistics basics**: [mean, median and outliers](/wiki/data-db/mean-median-outlier) → variance and standard deviation → [correlation and causation](/wiki/data-db/correlation-causation) → samples and bias.

## Questions to carry

- After each clause of this query, what does the intermediate table look like?
- Without an index, how many rows would you have to read?
- If two transactions change the same row at the same time, what does each one see?
- Can this one number really speak for the whole?

The table of contents is in the suggested order. The map below and "Links to other topics" show why the pages connect, with a reason for each link.
