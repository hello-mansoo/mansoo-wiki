---
{
  "title": "Normalization (1NF, 2NF, 3NF, BCNF)",
  "summary": "Split tables so each fact is written in exactly one place, and edits can no longer leave copies disagreeing."
}
---
## Why bother?

A customer changed their phone number. How many rows do you have to fix? If every order also stored the customer's phone, you must fix **all** of that customer's order rows. Miss one, and the same customer seems to have two numbers.

Normalization is the set of rules for splitting tables so that "each fact lives in one place". Its goal is to remove, at design time, the disagreements that edits can cause.

## Names first

- **Functional dependency**: when equal X values always come with equal Y values, we say "X determines Y" and write the arrow X → Y. For example, customer → phone.
- **Anomaly**: a problem caused by duplication.
  - **Update anomaly**: an edit reaches only some copies, so they disagree.
  - **Insertion anomaly**: you can't add one fact without another.
  - **Deletion anomaly**: deleting one fact wipes out another.
- **First normal form (1NF)**: one value per cell. No lists like "keyboard,mouse" in a single cell.
- **Second normal form (2NF)**: in 1NF, and when the key has several columns, no column is determined by just **part** of the key.
- **Third normal form (3NF)**: in 2NF, and no non-key column is determined **by way of another non-key column**. Going through another column like that is called a transitive dependency.
- **Boyce-Codd normal form (BCNF)**: every set of columns that determines something is a candidate key. A little stricter than 3NF.

If you write a friend's phone number on every appointment note, the day it changes you have to hunt down every note. Keep it in the address book only, write just the name on notes, and there's one place to fix. Normalization is that habit.

## Step by step

We start from a wide table, `ORDERS_RAW`, with one row per order. The primary key is `ORDER_ID`.

| ORDER_ID | CUSTOMER | PHONE | PRODUCT | PRICE |
|---|---|---|---|---|
| 1 | Aira | 010-1111 | keyboard | 50000 |
| 2 | Aira | 010-1111 | mouse | 20000 |
| 3 | Jun | 010-2222 | keyboard | 50000 |

The dependencies are ORDER_ID → CUSTOMER → PHONE and ORDER_ID → PRODUCT → PRICE. Phone and price are determined by way of non-key columns, so this is not 3NF.

::: sketch
```json
{"caption": "A wide table hits an update anomaly, then splits into three along its dependencies", "kind": "frames", "width": 680, "height": 372, "frames": [{"title": "Start", "add": [{"id": "t0", "type": "text", "x": 20, "y": 30, "label": "ORDERS_RAW", "size": 20}, {"id": "wh0", "type": "box", "x": 20, "y": 104, "w": 122, "h": 32, "label": "ORDER_ID", "tone": "mute", "size": 18}, {"id": "wh1", "type": "box", "x": 150, "y": 104, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "wh2", "type": "box", "x": 280, "y": 104, "w": 136, "h": 32, "label": "PHONE", "tone": "mute", "size": 18}, {"id": "wh3", "type": "box", "x": 424, "y": 104, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "wh4", "type": "box", "x": 552, "y": 104, "w": 104, "h": 32, "label": "PRICE", "tone": "mute", "size": 18}, {"id": "w0_0", "type": "box", "x": 20, "y": 148, "w": 122, "h": 32, "label": "1", "size": 18}, {"id": "w0_1", "type": "box", "x": 150, "y": 148, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "w0_2", "type": "box", "x": 280, "y": 148, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "w0_3", "type": "box", "x": 424, "y": 148, "w": 120, "h": 32, "label": "keyboard", "size": 18}, {"id": "w0_4", "type": "box", "x": 552, "y": 148, "w": 104, "h": 32, "label": "50000", "size": 18}, {"id": "w1_0", "type": "box", "x": 20, "y": 188, "w": 122, "h": 32, "label": "2", "size": 18}, {"id": "w1_1", "type": "box", "x": 150, "y": 188, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "w1_2", "type": "box", "x": 280, "y": 188, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "w1_3", "type": "box", "x": 424, "y": 188, "w": 120, "h": 32, "label": "mouse", "size": 18}, {"id": "w1_4", "type": "box", "x": 552, "y": 188, "w": 104, "h": 32, "label": "20000", "size": 18}, {"id": "w2_0", "type": "box", "x": 20, "y": 228, "w": 122, "h": 32, "label": "3", "size": 18}, {"id": "w2_1", "type": "box", "x": 150, "y": 228, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "w2_2", "type": "box", "x": 280, "y": 228, "w": 136, "h": 32, "label": "010-2222", "size": 18}, {"id": "w2_3", "type": "box", "x": 424, "y": 228, "w": 120, "h": 32, "label": "keyboard", "size": 18}, {"id": "w2_4", "type": "box", "x": 552, "y": 228, "w": 104, "h": 32, "label": "50000", "size": 18}], "note": "Each order row also carries the customer's phone and the product's price. Aira's number (010-1111) sits in **two rows**, and the keyboard price in two.", "guess": {"ask": "Fix PHONE only in order 1's row. How many numbers does Aira have?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "Update anomaly", "add": [{"id": "w0_2", "type": "box", "x": 280, "y": 148, "w": 136, "h": 32, "label": "010-9999", "tone": "red", "size": 18}, {"id": "w1_2", "type": "box", "x": 280, "y": 188, "w": 136, "h": 32, "label": "010-1111", "tone": "red", "size": 18}, {"id": "msg", "type": "text", "x": 20, "y": 286, "label": "Aira's number: 010-9999? 010-1111?", "tone": "red", "size": 20}], "note": "Fixing only row 1 gave Aira **two numbers**. The same fact lived in two places: an update anomaly."}, {"title": "Find dependencies", "add": [{"id": "w0_2", "type": "box", "x": 280, "y": 148, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "w1_2", "type": "box", "x": 280, "y": 188, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "d1", "type": "arrow", "x": 211, "y": 92, "x2": 348, "y2": 92, "label": "determines", "tone": "blue", "size": 18}, {"id": "d2", "type": "arrow", "x": 484, "y": 92, "x2": 604, "y2": 92, "label": "determines", "tone": "blue", "size": 18}, {"id": "msg", "type": "text", "x": 20, "y": 286, "label": "CUSTOMER → PHONE,  PRODUCT → PRICE", "tone": "blue", "size": 20}], "note": "Undo the edit and look at **what determines what**. The customer fixes the phone; the product fixes the price. Non-key columns determine other columns, so this isn't 3NF.", "guess": {"ask": "How many tables should this become?", "choices": ["2", "3", "5"], "answer": ["3"]}}, {"title": "Split", "remove": ["t0", "msg", "d1", "d2", "wh0", "wh1", "wh2", "wh3", "wh4", "w0_0", "w0_1", "w0_2", "w0_3", "w0_4", "w1_0", "w1_1", "w1_2", "w1_3", "w1_4", "w2_0", "w2_1", "w2_2", "w2_3", "w2_4"], "add": [{"id": "tc", "type": "text", "x": 20, "y": 24, "label": "CUSTOMERS", "size": 20}, {"id": "tp", "type": "text", "x": 360, "y": 24, "label": "PRODUCTS", "size": 20}, {"id": "to", "type": "text", "x": 20, "y": 186, "label": "ORDERS", "size": 20}, {"id": "ch0", "type": "box", "x": 20, "y": 44, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "ch1", "type": "box", "x": 150, "y": 44, "w": 136, "h": 32, "label": "PHONE", "tone": "mute", "size": 18}, {"id": "c0_0", "type": "box", "x": 20, "y": 84, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "c0_1", "type": "box", "x": 150, "y": 84, "w": 136, "h": 32, "label": "010-1111", "size": 18}, {"id": "c1_0", "type": "box", "x": 20, "y": 124, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "c1_1", "type": "box", "x": 150, "y": 124, "w": 136, "h": 32, "label": "010-2222", "size": 18}, {"id": "ph0", "type": "box", "x": 360, "y": 44, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "ph1", "type": "box", "x": 488, "y": 44, "w": 104, "h": 32, "label": "PRICE", "tone": "mute", "size": 18}, {"id": "p0_0", "type": "box", "x": 360, "y": 84, "w": 120, "h": 32, "label": "keyboard", "size": 18}, {"id": "p0_1", "type": "box", "x": 488, "y": 84, "w": 104, "h": 32, "label": "50000", "size": 18}, {"id": "p1_0", "type": "box", "x": 360, "y": 124, "w": 120, "h": 32, "label": "mouse", "size": 18}, {"id": "p1_1", "type": "box", "x": 488, "y": 124, "w": 104, "h": 32, "label": "20000", "size": 18}, {"id": "oh0", "type": "box", "x": 20, "y": 206, "w": 122, "h": 32, "label": "ORDER_ID", "tone": "mute", "size": 18}, {"id": "oh1", "type": "box", "x": 150, "y": 206, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "oh2", "type": "box", "x": 280, "y": 206, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "o0_0", "type": "box", "x": 20, "y": 246, "w": 122, "h": 32, "label": "1", "size": 18}, {"id": "o0_1", "type": "box", "x": 150, "y": 246, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "o0_2", "type": "box", "x": 280, "y": 246, "w": 120, "h": 32, "label": "keyboard", "size": 18}, {"id": "o1_0", "type": "box", "x": 20, "y": 286, "w": 122, "h": 32, "label": "2", "size": 18}, {"id": "o1_1", "type": "box", "x": 150, "y": 286, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "o1_2", "type": "box", "x": 280, "y": 286, "w": 120, "h": 32, "label": "mouse", "size": 18}, {"id": "o2_0", "type": "box", "x": 20, "y": 326, "w": 122, "h": 32, "label": "3", "size": 18}, {"id": "o2_1", "type": "box", "x": 150, "y": 326, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "o2_2", "type": "box", "x": 280, "y": 326, "w": 120, "h": 32, "label": "keyboard", "size": 18}], "note": "One table per determining column. Phones live in CUSTOMERS, **one row** per customer; prices in PRODUCTS, one row per product. ORDERS keeps only the names.", "guess": {"ask": "How many rows to fix Aira's number now?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "Fix one place", "add": [{"id": "c0_1", "type": "box", "x": 150, "y": 84, "w": 136, "h": 32, "label": "010-9999", "tone": "blue", "size": 18}], "note": "Fix **just one** row: Aira's in CUSTOMERS. The number lives only here, so nothing can disagree.", "guess": {"ask": "After the JOINs, order 2's PHONE is?", "choices": ["010-1111", "010-9999", "NULL"], "answer": ["010-9999"]}}, {"title": "Rebuild with JOIN", "remove": ["to", "oh0", "oh1", "oh2", "o0_0", "o0_1", "o0_2", "o1_0", "o1_1", "o1_2", "o2_0", "o2_1", "o2_2"], "add": [{"id": "tj", "type": "text", "x": 20, "y": 186, "label": "ORDERS ⋈ CUSTOMERS ⋈ PRODUCTS", "size": 20}, {"id": "jh0", "type": "box", "x": 20, "y": 206, "w": 122, "h": 32, "label": "ORDER_ID", "tone": "mute", "size": 18}, {"id": "jh1", "type": "box", "x": 150, "y": 206, "w": 122, "h": 32, "label": "CUSTOMER", "tone": "mute", "size": 18}, {"id": "jh2", "type": "box", "x": 280, "y": 206, "w": 136, "h": 32, "label": "PHONE", "tone": "mute", "size": 18}, {"id": "jh3", "type": "box", "x": 424, "y": 206, "w": 120, "h": 32, "label": "PRODUCT", "tone": "mute", "size": 18}, {"id": "jh4", "type": "box", "x": 552, "y": 206, "w": 104, "h": 32, "label": "PRICE", "tone": "mute", "size": 18}, {"id": "j0_0", "type": "box", "x": 20, "y": 246, "w": 122, "h": 32, "label": "1", "size": 18}, {"id": "j0_1", "type": "box", "x": 150, "y": 246, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "j0_2", "type": "box", "x": 280, "y": 246, "w": 136, "h": 32, "label": "010-9999", "tone": "blue", "size": 18}, {"id": "j0_3", "type": "box", "x": 424, "y": 246, "w": 120, "h": 32, "label": "keyboard", "size": 18}, {"id": "j0_4", "type": "box", "x": 552, "y": 246, "w": 104, "h": 32, "label": "50000", "size": 18}, {"id": "j1_0", "type": "box", "x": 20, "y": 286, "w": 122, "h": 32, "label": "2", "size": 18}, {"id": "j1_1", "type": "box", "x": 150, "y": 286, "w": 122, "h": 32, "label": "Aira", "size": 18}, {"id": "j1_2", "type": "box", "x": 280, "y": 286, "w": 136, "h": 32, "label": "010-9999", "tone": "blue", "size": 18}, {"id": "j1_3", "type": "box", "x": 424, "y": 286, "w": 120, "h": 32, "label": "mouse", "size": 18}, {"id": "j1_4", "type": "box", "x": 552, "y": 286, "w": 104, "h": 32, "label": "20000", "size": 18}, {"id": "j2_0", "type": "box", "x": 20, "y": 326, "w": 122, "h": 32, "label": "3", "size": 18}, {"id": "j2_1", "type": "box", "x": 150, "y": 326, "w": 122, "h": 32, "label": "Jun", "size": 18}, {"id": "j2_2", "type": "box", "x": 280, "y": 326, "w": 136, "h": 32, "label": "010-2222", "size": 18}, {"id": "j2_3", "type": "box", "x": 424, "y": 326, "w": 120, "h": 32, "label": "keyboard", "size": 18}, {"id": "j2_4", "type": "box", "x": 552, "y": 326, "w": 104, "h": 32, "label": "50000", "size": 18}], "note": "Two JOINs rebuild the original wide shape. Both of Aira's orders show **010-9999**. The cost of normalizing is this JOIN at read time."}]}
```
:::

Red cells are facts that disagree; a blue cell is the one place just fixed. Following "what determines what", the wide table splits into three.

**Event 1: Aira changes her number,** but only order 1's row gets fixed.

```sql
UPDATE ORDERS_RAW SET PHONE = '010-9999' WHERE ORDER_ID = 1;   -- only order 1's row was fixed
SELECT DISTINCT CUSTOMER, PHONE FROM ORDERS_RAW ORDER BY CUSTOMER, PHONE;
```

Output (sqlite3)

```text
CUSTOMER  PHONE
--------  --------
Aira      010-1111
Aira      010-9999
Jun       010-2222
```

Aira now has two numbers (update anomaly). A customer with no orders can't be added (insertion anomaly), and deleting Jun's only order deletes Jun's number too (deletion anomaly).

**Event 2: split one table per dependency.** Each determining column gets its own table.

```sql
CREATE TABLE CUSTOMERS (CUSTOMER TEXT PRIMARY KEY, PHONE TEXT);
CREATE TABLE PRODUCTS  (PRODUCT TEXT PRIMARY KEY, PRICE INTEGER);
CREATE TABLE ORDERS    (ORDER_ID INTEGER PRIMARY KEY,
                        CUSTOMER TEXT REFERENCES CUSTOMERS, PRODUCT TEXT REFERENCES PRODUCTS);
INSERT INTO CUSTOMERS VALUES ('Aira','010-1111'),('Jun','010-2222');
INSERT INTO PRODUCTS  VALUES ('keyboard',50000),('mouse',20000);
INSERT INTO ORDERS    VALUES (1,'Aira','keyboard'),(2,'Aira','mouse'),(3,'Jun','keyboard');
UPDATE CUSTOMERS SET PHONE = '010-9999' WHERE CUSTOMER = 'Aira';  -- one place to fix, and done
SELECT O.ORDER_ID, O.CUSTOMER, C.PHONE, O.PRODUCT, P.PRICE
FROM ORDERS O
JOIN CUSTOMERS C ON C.CUSTOMER = O.CUSTOMER
JOIN PRODUCTS  P ON P.PRODUCT  = O.PRODUCT
ORDER BY O.ORDER_ID;
```

Output (sqlite3)

```text
ORDER_ID  CUSTOMER  PHONE     PRODUCT   PRICE
--------  --------  --------  --------  -----
1         Aira      010-9999  keyboard  50000
2         Aira      010-9999  mouse     20000
3         Jun       010-2222  keyboard  50000
```

The number lives in one row of `CUSTOMERS`, so it can't disagree with itself. The cost is that seeing the original shape now takes two JOINs.

## Why it works

1. If a fact sits in n places, an edit must fix all n correctly.
2. People and code alike can miss one of the n.
3. Keep the fact in one place and there's nothing to miss. Normal forms define "one fact" precisely through functional dependencies, so where to split can be decided mechanically.

## Where it breaks

- **What looks repeated may be a different fact.** The price at the time of the order is a different fact from the product's current price. If old order amounts must survive a price rise, store the order price in `ORDERS` as its own column.
- **Split too finely** and every read needs more JOINs, so queries get slower and longer. In practice people usually split to 3NF and then denormalize only the slow spots.
- Using names as keys, as above, is only for explanation. Names repeat and change, so real tables use a surrogate key such as `CUSTOMER_ID`.

## Compared with

:::: compare
::: col
**Before splitting (wide table)**

One table answers every read. The same fact sits in several rows, so edits can leave copies disagreeing.
:::
::: col
**After splitting (3NF)**

There's always exactly one place to fix. Seeing the original shape takes JOINs.
:::
::::

## Check yourself

::: check
Write the two dependencies in the starting table that break 3NF, as arrows.

ORDER_ID → CUSTOMER → PHONE and ORDER_ID → PRODUCT → PRICE. Other columns are determined by way of the non-key columns CUSTOMER and PRODUCT: transitive dependencies.
:::

::: check
Describe a situation where, even after normalizing, the order table should store "order amount".

When past order amounts must stay put even after a product's price changes. Then the order amount isn't a copy of the product price; it's a separate fact: "the money paid in that order".
:::

::: check
Rebuild it without looking: after the split, can you add a new customer Mina (010-3333) who has no orders? What about the starting table?

After the split, you add one row to `CUSTOMERS`. In the starting table each row is an order, so adding just a customer means inventing a fake order row with no product. That's the insertion anomaly.
:::
