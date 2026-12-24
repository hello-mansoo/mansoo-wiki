---
{
  "title": "String and date functions (MySQL vs PostgreSQL vs SQLite)",
  "summary": "Functions that cut a category out of a path and turn timestamps into months or hours. Their names and format codes differ from database to database."
}
---
## Why bother?

"Count the views per category." But what if the table has no category column, only paths like `/account/reset-password`? You have to cut `account` out of the path before you can group by it. A timestamp like `2026-11-03 14:05:09` can't be grouped as is either; you need `2026-11` (the month) or `14` (the hour).

The functions that do this **have different names and format codes in each database.** Coding tests mostly use MySQL, while work may be PostgreSQL or SQLite, so knowing the differences saves a lot of confusion.

## Names first

- **SUBSTRING(s, start, length)**: cuts part of a string s. The start position counts **from 1**. Leave out the length to cut to the end. SQLite calls it `substr`.
- **SUBSTRING_INDEX(s, delimiter, n)** (MySQL only): with a positive n, everything **before** the n-th delimiter from the left; with a negative n, everything **after** the n-th delimiter from the right. Manual examples: `SUBSTRING_INDEX('www.mysql.com', '.', 2)` → `'www.mysql'`, and with `-2`, `'mysql.com'`.
- **split_part(s, delimiter, n)** (PostgreSQL): the n-th piece after splitting at the delimiter (counting from 1). A negative n counts from the end.
- **CHAR_LENGTH / LENGTH**: in MySQL, `CHAR_LENGTH` counts characters and `LENGTH` counts **bytes**. The Korean word for "account" is 2 characters but 6 bytes in UTF-8 (checked with `char_length` and `octet_length` on PostgreSQL 17).
- **Format specifier**: the codes used to turn a date into text. MySQL `DATE_FORMAT`, PostgreSQL `to_char` and SQLite `strftime` each use different codes.

Think of cutting a paper strip with scissors. You can cut "seven squares starting at square two", by position and length, or "up to the first fold line", by a marker. The first is SUBSTRING; the second is SUBSTRING_INDEX and split_part.

## Step by step

Let's pull the category `account` out of the path `/account/reset-password`. The number above each character is the position SQL counts.

::: sketch
```json
{"caption": "Two ways to cut the category out of a path: by position and length, or by splitting at a delimiter", "kind": "frames", "width": 680, "height": 340, "frames": [{"title": "Start", "add": [{"id": "n1", "type": "text", "x": 28, "y": 34, "label": "1", "tone": "mute", "size": 18}, {"id": "n2", "type": "text", "x": 55, "y": 34, "label": "2", "tone": "mute", "size": 18}, {"id": "n3", "type": "text", "x": 82, "y": 34, "label": "3", "tone": "mute", "size": 18}, {"id": "n4", "type": "text", "x": 109, "y": 34, "label": "4", "tone": "mute", "size": 18}, {"id": "n5", "type": "text", "x": 136, "y": 34, "label": "5", "tone": "mute", "size": 18}, {"id": "n6", "type": "text", "x": 163, "y": 34, "label": "6", "tone": "mute", "size": 18}, {"id": "n7", "type": "text", "x": 190, "y": 34, "label": "7", "tone": "mute", "size": 18}, {"id": "n8", "type": "text", "x": 217, "y": 34, "label": "8", "tone": "mute", "size": 18}, {"id": "n9", "type": "text", "x": 244, "y": 34, "label": "9", "tone": "mute", "size": 18}, {"id": "n10", "type": "text", "x": 266, "y": 34, "label": "10", "tone": "mute", "size": 18}, {"id": "n11", "type": "text", "x": 293, "y": 34, "label": "11", "tone": "mute", "size": 18}, {"id": "n12", "type": "text", "x": 320, "y": 34, "label": "12", "tone": "mute", "size": 18}, {"id": "n13", "type": "text", "x": 347, "y": 34, "label": "13", "tone": "mute", "size": 18}, {"id": "n14", "type": "text", "x": 374, "y": 34, "label": "14", "tone": "mute", "size": 18}, {"id": "n15", "type": "text", "x": 401, "y": 34, "label": "15", "tone": "mute", "size": 18}, {"id": "n16", "type": "text", "x": 428, "y": 34, "label": "16", "tone": "mute", "size": 18}, {"id": "n17", "type": "text", "x": 455, "y": 34, "label": "17", "tone": "mute", "size": 18}, {"id": "n18", "type": "text", "x": 482, "y": 34, "label": "18", "tone": "mute", "size": 18}, {"id": "n19", "type": "text", "x": 509, "y": 34, "label": "19", "tone": "mute", "size": 18}, {"id": "n20", "type": "text", "x": 536, "y": 34, "label": "20", "tone": "mute", "size": 18}, {"id": "n21", "type": "text", "x": 563, "y": 34, "label": "21", "tone": "mute", "size": 18}, {"id": "n22", "type": "text", "x": 590, "y": 34, "label": "22", "tone": "mute", "size": 18}, {"id": "n23", "type": "text", "x": 617, "y": 34, "label": "23", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 20, "y": 50, "w": 27, "h": 40, "label": "/", "size": 20}, {"id": "c2", "type": "box", "x": 47, "y": 50, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "c3", "type": "box", "x": 74, "y": 50, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "c4", "type": "box", "x": 101, "y": 50, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "c5", "type": "box", "x": 128, "y": 50, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "c6", "type": "box", "x": 155, "y": 50, "w": 27, "h": 40, "label": "u", "size": 20}, {"id": "c7", "type": "box", "x": 182, "y": 50, "w": 27, "h": 40, "label": "n", "size": 20}, {"id": "c8", "type": "box", "x": 209, "y": 50, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "c9", "type": "box", "x": 236, "y": 50, "w": 27, "h": 40, "label": "/", "size": 20}, {"id": "c10", "type": "box", "x": 263, "y": 50, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "c11", "type": "box", "x": 290, "y": 50, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "c12", "type": "box", "x": 317, "y": 50, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "c13", "type": "box", "x": 344, "y": 50, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "c14", "type": "box", "x": 371, "y": 50, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "c15", "type": "box", "x": 398, "y": 50, "w": 27, "h": 40, "label": "-", "size": 20}, {"id": "c16", "type": "box", "x": 425, "y": 50, "w": 27, "h": 40, "label": "p", "size": 20}, {"id": "c17", "type": "box", "x": 452, "y": 50, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "c18", "type": "box", "x": 479, "y": 50, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "c19", "type": "box", "x": 506, "y": 50, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "c20", "type": "box", "x": 533, "y": 50, "w": 27, "h": 40, "label": "w", "size": 20}, {"id": "c21", "type": "box", "x": 560, "y": 50, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "c22", "type": "box", "x": 587, "y": 50, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "c23", "type": "box", "x": 614, "y": 50, "w": 27, "h": 40, "label": "d", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "path = '/account/reset-password'", "size": 20}], "note": "SQL counts character positions **from 1**. The leading `/` is position 1, `a` is position 2.", "guess": {"ask": "What is the first character of SUBSTRING(path, 2)?", "choices": ["/", "a", "c"], "answer": ["a"]}}, {"title": "From 2", "add": [{"id": "c1", "type": "box", "x": 20, "y": 50, "w": 27, "h": 40, "label": "/", "tone": "gray", "size": 20}, {"id": "m1", "type": "text", "x": 55, "y": 134, "label": "1", "tone": "mute", "size": 18}, {"id": "m2", "type": "text", "x": 82, "y": 134, "label": "2", "tone": "mute", "size": 18}, {"id": "m3", "type": "text", "x": 109, "y": 134, "label": "3", "tone": "mute", "size": 18}, {"id": "m4", "type": "text", "x": 136, "y": 134, "label": "4", "tone": "mute", "size": 18}, {"id": "m5", "type": "text", "x": 163, "y": 134, "label": "5", "tone": "mute", "size": 18}, {"id": "m6", "type": "text", "x": 190, "y": 134, "label": "6", "tone": "mute", "size": 18}, {"id": "m7", "type": "text", "x": 217, "y": 134, "label": "7", "tone": "mute", "size": 18}, {"id": "m8", "type": "text", "x": 244, "y": 134, "label": "8", "tone": "mute", "size": 18}, {"id": "m9", "type": "text", "x": 271, "y": 134, "label": "9", "tone": "mute", "size": 18}, {"id": "m10", "type": "text", "x": 293, "y": 134, "label": "10", "tone": "mute", "size": 18}, {"id": "m11", "type": "text", "x": 320, "y": 134, "label": "11", "tone": "mute", "size": 18}, {"id": "m12", "type": "text", "x": 347, "y": 134, "label": "12", "tone": "mute", "size": 18}, {"id": "m13", "type": "text", "x": 374, "y": 134, "label": "13", "tone": "mute", "size": 18}, {"id": "m14", "type": "text", "x": 401, "y": 134, "label": "14", "tone": "mute", "size": 18}, {"id": "m15", "type": "text", "x": 428, "y": 134, "label": "15", "tone": "mute", "size": 18}, {"id": "m16", "type": "text", "x": 455, "y": 134, "label": "16", "tone": "mute", "size": 18}, {"id": "m17", "type": "text", "x": 482, "y": 134, "label": "17", "tone": "mute", "size": 18}, {"id": "m18", "type": "text", "x": 509, "y": 134, "label": "18", "tone": "mute", "size": 18}, {"id": "m19", "type": "text", "x": 536, "y": 134, "label": "19", "tone": "mute", "size": 18}, {"id": "m20", "type": "text", "x": 563, "y": 134, "label": "20", "tone": "mute", "size": 18}, {"id": "m21", "type": "text", "x": 590, "y": 134, "label": "21", "tone": "mute", "size": 18}, {"id": "m22", "type": "text", "x": 617, "y": 134, "label": "22", "tone": "mute", "size": 18}, {"id": "d1", "type": "box", "x": 47, "y": 150, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "d2", "type": "box", "x": 74, "y": 150, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "d3", "type": "box", "x": 101, "y": 150, "w": 27, "h": 40, "label": "c", "size": 20}, {"id": "d4", "type": "box", "x": 128, "y": 150, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "d5", "type": "box", "x": 155, "y": 150, "w": 27, "h": 40, "label": "u", "size": 20}, {"id": "d6", "type": "box", "x": 182, "y": 150, "w": 27, "h": 40, "label": "n", "size": 20}, {"id": "d7", "type": "box", "x": 209, "y": 150, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "d8", "type": "box", "x": 236, "y": 150, "w": 27, "h": 40, "label": "/", "size": 20}, {"id": "d9", "type": "box", "x": 263, "y": 150, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "d10", "type": "box", "x": 290, "y": 150, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "d11", "type": "box", "x": 317, "y": 150, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "d12", "type": "box", "x": 344, "y": 150, "w": 27, "h": 40, "label": "e", "size": 20}, {"id": "d13", "type": "box", "x": 371, "y": 150, "w": 27, "h": 40, "label": "t", "size": 20}, {"id": "d14", "type": "box", "x": 398, "y": 150, "w": 27, "h": 40, "label": "-", "size": 20}, {"id": "d15", "type": "box", "x": 425, "y": 150, "w": 27, "h": 40, "label": "p", "size": 20}, {"id": "d16", "type": "box", "x": 452, "y": 150, "w": 27, "h": 40, "label": "a", "size": 20}, {"id": "d17", "type": "box", "x": 479, "y": 150, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "d18", "type": "box", "x": 506, "y": 150, "w": 27, "h": 40, "label": "s", "size": 20}, {"id": "d19", "type": "box", "x": 533, "y": 150, "w": 27, "h": 40, "label": "w", "size": 20}, {"id": "d20", "type": "box", "x": 560, "y": 150, "w": 27, "h": 40, "label": "o", "size": 20}, {"id": "d21", "type": "box", "x": 587, "y": 150, "w": 27, "h": 40, "label": "r", "size": 20}, {"id": "d22", "type": "box", "x": 614, "y": 150, "w": 27, "h": 40, "label": "d", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "SUBSTRING(path, 2)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'account/reset-password'", "tone": "blue", "size": 22}], "note": "Cut from position 2 to the end, dropping the leading `/`. The new string **counts from 1 again**.", "guess": {"ask": "Where is the first / in the new string?", "choices": ["7", "8", "9"], "answer": ["8"]}}, {"title": "Find /", "add": [{"id": "d8", "type": "box", "x": 236, "y": 150, "w": 27, "h": 40, "label": "/", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "INSTR(new, '/')", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 8", "tone": "red", "size": 22}], "note": "`INSTR` finds the first `/`: **position 8**.", "guess": {"ask": "To cut everything before it, what length do you pass?", "choices": ["7", "8"], "answer": ["7"]}}, {"title": "Cut before it", "add": [{"id": "d1", "type": "box", "x": 47, "y": 150, "w": 27, "h": 40, "label": "a", "tone": "blue", "size": 20}, {"id": "d2", "type": "box", "x": 74, "y": 150, "w": 27, "h": 40, "label": "c", "tone": "blue", "size": 20}, {"id": "d3", "type": "box", "x": 101, "y": 150, "w": 27, "h": 40, "label": "c", "tone": "blue", "size": 20}, {"id": "d4", "type": "box", "x": 128, "y": 150, "w": 27, "h": 40, "label": "o", "tone": "blue", "size": 20}, {"id": "d5", "type": "box", "x": 155, "y": 150, "w": 27, "h": 40, "label": "u", "tone": "blue", "size": 20}, {"id": "d6", "type": "box", "x": 182, "y": 150, "w": 27, "h": 40, "label": "n", "tone": "blue", "size": 20}, {"id": "d7", "type": "box", "x": 209, "y": 150, "w": 27, "h": 40, "label": "t", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "SUBSTR(new, 1, 8 − 1)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'account'", "tone": "blue", "size": 22}], "note": "Take **7 characters** from position 1 and you get `account`. MySQL's `SUBSTRING_INDEX(…, '/', 1)` does these two steps in one.", "guess": {"ask": "What does PostgreSQL's split_part(path, '/', 2) give?", "choices": ["''", "account", "reset-password"], "answer": ["account"]}}, {"title": "split_part", "remove": ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "m12", "m13", "m14", "m15", "m16", "m17", "m18", "m19", "m20", "m21", "m22", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "d10", "d11", "d12", "d13", "d14", "d15", "d16", "d17", "d18", "d19", "d20", "d21", "d22"], "add": [{"id": "c1", "type": "box", "x": 20, "y": 50, "w": 27, "h": 40, "label": "/", "tone": "red", "size": 20}, {"id": "c9", "type": "box", "x": 236, "y": 50, "w": 27, "h": 40, "label": "/", "tone": "red", "size": 20}, {"id": "pt0", "type": "text", "x": 24, "y": 134, "label": "1", "tone": "mute", "size": 18}, {"id": "p0", "type": "box", "x": 20, "y": 150, "w": 23, "h": 40, "label": "''", "size": 20}, {"id": "pt1", "type": "text", "x": 55, "y": 134, "label": "2", "tone": "mute", "size": 18}, {"id": "p1", "type": "box", "x": 51, "y": 150, "w": 185, "h": 40, "label": "account", "tone": "blue", "size": 20}, {"id": "pt2", "type": "text", "x": 267, "y": 134, "label": "3 (−1)", "tone": "mute", "size": 18}, {"id": "p2", "type": "box", "x": 263, "y": 150, "w": 378, "h": 40, "label": "reset-password", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "split_part(path, '/', 2)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'account'", "tone": "blue", "size": 22}], "note": "PostgreSQL cuts at every `/`, making three pieces. The **empty string** before the leading `/` is piece 1, so the category is piece **2**.", "guess": {"ask": "And split_part(path, '/', -1)?", "choices": ["''", "account", "reset-password"], "answer": ["reset-password"]}}, {"title": "Last piece", "add": [{"id": "p1", "type": "box", "x": 51, "y": 150, "w": 185, "h": 40, "label": "account", "size": 20}, {"id": "p2", "type": "box", "x": 263, "y": 150, "w": 378, "h": 40, "label": "reset-password", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 20, "y": 236, "label": "split_part(path, '/', -1)", "size": 20}, {"id": "rs", "type": "text", "x": 20, "y": 282, "label": "→ 'reset-password'", "tone": "blue", "size": 22}], "note": "A negative number counts **from the end**: −1 is the last piece, the document name. In MySQL, `SUBSTRING_INDEX(path, '/', -1)` gives the same value."}]}
```
:::

Red is the marker just found; blue is what got cut out. The values in the picture come from running the same functions in sqlite3.

In sqlite3 you cut twice, with `substr` and `instr` (find the first position). Dates go through `strftime`.

```sql
SELECT substr('/account/reset-password', 2)                     AS STEP1,
       instr(substr('/account/reset-password', 2), '/')         AS SLASH_AT,
       substr('/account/reset-password', 2, instr(substr('/account/reset-password', 2), '/') - 1) AS CATEGORY;
SELECT strftime('%Y-%m', '2026-11-03 14:05:09')             AS YM,
       strftime('%H:%M', '2026-11-03 14:05:09')             AS HM,
       strftime('%w', '2026-11-03 14:05:09')                AS DOW,
       julianday('2026-11-10') - julianday('2026-11-03')    AS DAYS;
```

Output (sqlite3)

```text
STEP1                   SLASH_AT  CATEGORY
----------------------  --------  --------
account/reset-password  8         account
YM       HM     DOW  DAYS
-------  -----  ---  ----
2026-11  14:05  2    7.0
```

In PostgreSQL, one `split_part` does it.

```sql
SELECT split_part('/account/reset-password', '/', 2)          AS category,
       split_part('/account/reset-password', '/', -1)         AS doc_name,
       to_char(TIMESTAMP '2026-11-03 14:05:09', 'YYYY-MM')    AS ym,
       to_char(TIMESTAMP '2026-11-03 14:05:09', 'HH24:MI')    AS hm,
       EXTRACT(DOW FROM TIMESTAMP '2026-11-03 14:05:09')      AS dow,
       DATE '2026-11-10' - DATE '2026-11-03'                   AS days;
```

Output (PostgreSQL 17)

```text
 category |    doc_name    |   ym    |  hm   | dow | days
----------+----------------+---------+-------+-----+------
 account  | reset-password | 2026-11 | 14:05 |   2 |    7
(1 row)
```

In MySQL it's `SUBSTRING_INDEX(SUBSTRING(path, 2), '/', 1)`. There's no MySQL in this environment, so the MySQL expressions follow the official manual's definitions.

**Format codes side by side.** The classic mistake is swapping "minute" and "month".

| Meaning | MySQL `DATE_FORMAT` | PostgreSQL `to_char` | SQLite `strftime` |
|---|---|---|---|
| month (01–12) | `%m` | `MM` | `%m` |
| minute (00–59) | `%i` | `MI` | **`%M`** |
| month name | `%M` | `Month` | none |
| weekday number | `DAYOFWEEK`: Sunday=1 | `EXTRACT(DOW)`: Sunday=0 | `%w`: Sunday=0 |
| days between | `DATEDIFF(a, b)` | `a::date - b::date` | `julianday(a) - julianday(b)` |

The same `%M` is the month name in MySQL and the minute in SQLite. 2026-11-03 is a Tuesday, so MySQL's `DAYOFWEEK` gives 3 by its documented rule, while the other two give 2.

## Where it breaks

**Ending a range with BETWEEN drops most of the last day.** `'2026-11-30'` means midnight at the start of that day, so the afternoon of the 30th falls out.

```sql
CREATE TABLE L (VIEWED_AT TEXT);
INSERT INTO L VALUES ('2026-10-31 23:59:59'), ('2026-11-01 00:00:00'), ('2026-11-15 12:00:00'), ('2026-11-30 14:22:05');
SELECT (SELECT COUNT(*) FROM L WHERE VIEWED_AT BETWEEN '2026-11-01' AND '2026-11-30')        AS WITH_BETWEEN,
       (SELECT COUNT(*) FROM L WHERE VIEWED_AT >= '2026-11-01' AND VIEWED_AT < '2026-12-01') AS WITH_NEXT_DAY;
```

Output (sqlite3; PostgreSQL 17 with a TIMESTAMP column also gives 2 and 3)

```text
WITH_BETWEEN  WITH_NEXT_DAY
------------  -------------
2             3
```

- Write ranges as `>= start AND < next day`.
- **SQLite has no date type.** Text is compared character by character, so it matches time order only in the `'YYYY-MM-DD HH:MM:SS'` shape.
- **Grouping by month alone** puts November 2025 and November 2026 in one group. Across years, group by `'%Y-%m'`.

## Compared with

:::: compare
::: col
**SQL (from 1, a length)**

```sql
SUBSTRING('abcdef', 2, 3)  -- 'bcd'
```
:::
::: col
**Python (from 0, an end position)**

```python
"abcdef"[1:4]              # 'bcd'
"/account/x".split("/")[1] # 'account'
```
:::
::::

Same `'bcd'`, different numbers. SQL counts from 1 and takes a **length** (checked as `bcd` on PostgreSQL 17); Python counts from 0 and takes an **end position**. `split("/")[1]` is the same piece as `split_part(…, '/', 2)`.

::: fold
**If you know JavaScript**

JavaScript counts from 0, like Python. Piece 0 of `split` being an empty string matches `split_part`, too. `getDay()` counts Sunday as 0.

```javascript
const path = "/account/reset-password";
console.log(path.split("/"));            // piece 0 is an empty string
console.log(path.split("/")[1], path.slice(1, 8), path.substring(1, 8));
console.log(new Date("2026-11-03T14:05:09").getDay());   // Sunday = 0
```

Output

```text
[ '', 'account', 'reset-password' ]
account account account
2
```
:::

## Check yourself

::: check
Pull the category and the document name out of `/billing/refund-policy` with MySQL functions.

The category is `SUBSTRING_INDEX(SUBSTRING(path, 2), '/', 1)` → `'billing'`, and the document name is `SUBSTRING_INDEX(path, '/', -1)` → `'refund-policy'`.
:::

::: check
In MySQL, grouping by `DATE_FORMAT(VIEWED_AT, '%Y-%i')` for a monthly report gave dozens of groups. Why?

`%i` is minutes. The rows were grouped by year and minute (00–59), which has nothing to do with months. Month is `%m`.
:::

::: check
Write it without looking: a condition that picks only the November rows and is right in every database.

`VIEWED_AT >= '2026-11-01' AND VIEWED_AT < '2026-12-01'`. Ending just before the first day of the next month keeps the afternoon of the 30th.
:::
