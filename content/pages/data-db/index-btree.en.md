---
{
  "title": "Indexes and the B+tree",
  "summary": "Sort the keys into a wide, shallow tree, so a lookup reads a few pages instead of scanning the whole table."
}
---
## Why bother?

To find the one row numbered 54321 among 100,000 view logs, how many pages must the database read? If rows are piled up in no particular order, it has to **read them all**. In the experiment below the table took 541 pages, so finding one row meant reading 541 pages. After creating an index, the same query finished in 3 pages.

## Names first

- **Page**: the fixed-size chunk a database moves between disk and memory in one go. In PostgreSQL it is usually 8 kB.
- **Index**: a side structure that keeps column values (keys) sorted next to where each row lives. It is stored apart from the table.
- **B+tree**: a balanced tree where one node is one page and holds many keys. The real keys and row locations live only in the bottom **leaves**. The **internal nodes** above hold only guide keys that say which way to go down. Leaves are linked sideways, so a range can be read in order.
- **Split**: when a node overflows, it is cut in two and a boundary key goes up to the parent.
- **Height**: the number of levels from root to leaf. It equals the number of index pages one lookup reads.
- **Composite index**: an index over several columns in a fixed order. `(CATEGORY, DAY)` sorts by category first, then by day within each category.
- **Clustered index**: the table's rows themselves are stored in index order. In InnoDB, MySQL's default storage engine, the primary key is the clustered index, and secondary indexes hold primary-key values instead of row locations. PostgreSQL keeps the table (the heap) and its indexes apart.

Think of a thick printed dictionary. The letters on the spines pick the volume, the running heads at the top of each page pick the page, and then you find the word on that page. Three choices and you're done. That is a B+tree of height 3.

## Where we start

To follow by hand, we use a tiny B+tree where **a node holds at most 3 keys**. A real database fits hundreds per page. We start with one empty leaf and insert 10, 20, 30, …, 100 in order.

There are three rules.

1. A key goes into the right leaf, keeping the leaf sorted.
2. When a leaf reaches 4 keys, split it in half and **copy** the right half's first key up to the parent.
3. When an internal node reaches 4 keys, **move** its middle key up to the parent. If the root splits, a new root appears.

## Step by step

To insert, **walk down to a leaf, add the key, and if it overflows, split and push a key up.** To search, **start at the root and compare with the guide keys, going down one branch only.**

::: sketch
```json
{"caption": "A B+tree with 3 keys per node: it splits and grows upward as 10 to 100 go in, then finds 70 reading three nodes", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "Insert 10, 20, 30", "add": [{"id": "n0", "type": "box", "x": 250, "y": 246, "w": 140, "h": 40, "label": "10 · 20 · 30", "size": 20}, {"id": "h", "type": "text", "x": 16, "y": 24, "label": "height 1", "tone": "blue", "size": 20}], "note": "Insert 10, 20 and 30 into one empty leaf. Keys stay sorted, and the leaf is now **full** (3 keys max).", "guess": {"ask": "What happens when 40 goes in?", "choices": ["it just fits", "the leaf splits in two"], "answer": ["the leaf splits in two"]}}, {"title": "+40", "add": [{"id": "n0", "type": "box", "x": 207, "y": 246, "w": 102, "h": 40, "label": "10 · 20", "size": 20}, {"id": "n1", "type": "box", "x": 331, "y": 246, "w": 102, "h": 40, "label": "30 · 40", "size": 20}, {"id": "n2", "type": "box", "x": 288, "y": 146, "w": 64, "h": 40, "label": "30", "tone": "blue", "size": 20}, {"id": "en2n0", "type": "line", "x": 304, "y": 186, "x2": 258, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 336, "y": 186, "x2": 382, "y2": 246, "tone": "gray"}, {"id": "h", "type": "text", "x": 16, "y": 24, "label": "height 2", "tone": "blue", "size": 20}], "note": "The leaf overflowed and split into [10 · 20] and [30 · 40]. The right half's first key, **30, is copied** up into a new root. The root's 30 is a signpost: below 30 go left, 30 or more go right."}, {"title": "+50 … +90", "add": [{"id": "n0", "type": "box", "x": 64, "y": 246, "w": 102, "h": 40, "label": "10 · 20", "size": 20}, {"id": "n1", "type": "box", "x": 188, "y": 246, "w": 102, "h": 40, "label": "30 · 40", "size": 20}, {"id": "n3", "type": "box", "x": 312, "y": 246, "w": 102, "h": 40, "label": "50 · 60", "size": 20}, {"id": "n4", "type": "box", "x": 436, "y": 246, "w": 140, "h": 40, "label": "70 · 80 · 90", "tone": "blue", "size": 20}, {"id": "n2", "type": "box", "x": 250, "y": 146, "w": 140, "h": 40, "label": "30 · 50 · 70", "tone": "blue", "size": 20}, {"id": "en2n0", "type": "line", "x": 268, "y": 186, "x2": 115, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 302, "y": 186, "x2": 239, "y2": 246, "tone": "gray"}, {"id": "en2n3", "type": "line", "x": 338, "y": 186, "x2": 363, "y2": 246, "tone": "gray"}, {"id": "en2n4", "type": "line", "x": 372, "y": 186, "x2": 506, "y2": 246, "tone": "gray"}], "note": "Leaves split again at 60 and 80, adding 50 and 70 to the root. Height stays 2. Now **the root and the last leaf are both full**.", "guess": {"ask": "After inserting 100, what is the height?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "+100", "add": [{"id": "n0", "type": "box", "x": 21, "y": 246, "w": 102, "h": 40, "label": "10 · 20", "size": 20}, {"id": "n1", "type": "box", "x": 145, "y": 246, "w": 102, "h": 40, "label": "30 · 40", "size": 20}, {"id": "n3", "type": "box", "x": 269, "y": 246, "w": 102, "h": 40, "label": "50 · 60", "size": 20}, {"id": "n4", "type": "box", "x": 393, "y": 246, "w": 102, "h": 40, "label": "70 · 80", "size": 20}, {"id": "n5", "type": "box", "x": 517, "y": 246, "w": 102, "h": 40, "label": "90 · 100", "size": 20}, {"id": "n2", "type": "box", "x": 231, "y": 146, "w": 178, "h": 40, "label": "30 · 50 · 70 · 90", "tone": "red", "size": 20}, {"id": "en2n0", "type": "line", "x": 249, "y": 186, "x2": 72, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 284, "y": 186, "x2": 196, "y2": 246, "tone": "gray"}, {"id": "en2n3", "type": "line", "x": 320, "y": 186, "x2": 320, "y2": 246, "tone": "gray"}, {"id": "en2n4", "type": "line", "x": 356, "y": 186, "x2": 444, "y2": 246, "tone": "gray"}, {"id": "en2n5", "type": "line", "x": 391, "y": 186, "x2": 568, "y2": 246, "tone": "gray"}], "note": "The last leaf splits into [70 · 80] and [90 · 100] and 90 goes up. Now **the root has 4 keys** and overflows too.", "guess": {"ask": "Which key moves up from the full root?", "choices": ["30", "50", "70", "90"], "answer": ["70"]}}, {"title": "Root split", "remove": ["en2n4", "en2n5"], "add": [{"id": "n2", "type": "box", "x": 145, "y": 146, "w": 102, "h": 40, "label": "30 · 50", "size": 20}, {"id": "n6", "type": "box", "x": 474, "y": 146, "w": 64, "h": 40, "label": "90", "size": 20}, {"id": "n7", "type": "box", "x": 310, "y": 46, "w": 64, "h": 40, "label": "70", "tone": "blue", "size": 20}, {"id": "en7n2", "type": "line", "x": 326, "y": 86, "x2": 196, "y2": 146, "tone": "gray"}, {"id": "en2n0", "type": "line", "x": 162, "y": 186, "x2": 72, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 196, "y": 186, "x2": 196, "y2": 246, "tone": "gray"}, {"id": "en2n3", "type": "line", "x": 230, "y": 186, "x2": 320, "y2": 246, "tone": "gray"}, {"id": "en7n6", "type": "line", "x": 358, "y": 86, "x2": 506, "y2": 146, "tone": "gray"}, {"id": "en6n4", "type": "line", "x": 490, "y": 186, "x2": 444, "y2": 246, "tone": "gray"}, {"id": "en6n5", "type": "line", "x": 522, "y": 186, "x2": 568, "y2": 246, "tone": "gray"}, {"id": "h", "type": "text", "x": 16, "y": 24, "label": "height 3", "tone": "blue", "size": 20}], "note": "The root's middle key, **70, moves up into a new root** (internal nodes move the key; they don't copy it). A new level appears only when the root splits, so every leaf is always at the same depth.", "guess": {"ask": "How many nodes are read to find 70?", "choices": ["1", "3", "6", "10"], "answer": ["3"]}}, {"title": "Find 70: 1/3", "add": [{"id": "n7", "type": "box", "x": 310, "y": 46, "w": 64, "h": 40, "label": "70", "tone": "red", "size": 20}, {"id": "m", "type": "text", "x": 16, "y": 318, "label": "70 ≥ 70 → go right", "tone": "red", "size": 20}], "note": "Look for 70. At the root [70], **70 ≥ 70**, so go down to the right child.", "guess": {"ask": "Which node is read next?", "choices": ["[30 · 50]", "[90]"], "answer": ["[90]"]}}, {"title": "Find 70: 2/3", "add": [{"id": "n6", "type": "box", "x": 474, "y": 146, "w": 64, "h": 40, "label": "90", "tone": "red", "size": 20}, {"id": "n7", "type": "box", "x": 310, "y": 46, "w": 64, "h": 40, "label": "70", "tone": "blue", "size": 20}, {"id": "en7n6", "type": "line", "x": 358, "y": 86, "x2": 506, "y2": 146, "tone": "blue"}, {"id": "m", "type": "text", "x": 16, "y": 318, "label": "70 < 90 → go left", "tone": "red", "size": 20}], "note": "At [90], **70 < 90**, so go to the left child. The other branches are never read.", "guess": {"ask": "Which leaf holds 70?", "choices": ["[50 · 60]", "[70 · 80]", "[90 · 100]"], "answer": ["[70 · 80]"]}}, {"title": "Find 70: 3/3", "add": [{"id": "n4", "type": "box", "x": 393, "y": 246, "w": 102, "h": 40, "label": "70 · 80", "tone": "red", "size": 20}, {"id": "n6", "type": "box", "x": 474, "y": 146, "w": 64, "h": 40, "label": "90", "tone": "blue", "size": 20}, {"id": "en6n4", "type": "line", "x": 490, "y": 186, "x2": 444, "y2": 246, "tone": "blue"}, {"id": "m", "type": "text", "x": 16, "y": 318, "label": "found 70 in leaf [70 · 80]", "tone": "red", "size": 20}], "note": "Found 70 in leaf [70 · 80] after reading just **3 nodes**. With 10 keys or a million, the nodes read equal the height."}]}
```
:::

A red node has just overflowed, or is being read right now. Blue nodes and blue lines are what just changed, or the path a search has taken. Leaves always stay on the bottom row; the tree grows upward.

Here are the picture's rules as code. The script that drew the picture uses the same function.

```python
MAX = 3  # how many keys fit in one node


class Node:
    def __init__(self, leaf):
        self.leaf, self.keys, self.kids = leaf, [], []


def insert(node, key):
    """Insert key; if this node overflows and splits, return (key to move up, new right node)."""
    if node.leaf:
        node.keys = sorted(node.keys + [key])
    else:
        i = sum(k <= key for k in node.keys)       # pick the child to go down to
        split = insert(node.kids[i], key)
        if split:
            node.keys.insert(i, split[0])
            node.kids.insert(i + 1, split[1])
    if len(node.keys) <= MAX:
        return None
    mid = len(node.keys) // 2
    right = Node(node.leaf)
    if node.leaf:                                  # leaf: COPY the right half's first key up
        right.keys, node.keys = node.keys[mid:], node.keys[:mid]
        return right.keys[0], right
    up = node.keys[mid]                            # guide: MOVE the middle key up
    right.keys, right.kids = node.keys[mid + 1:], node.kids[mid + 1:]
    node.keys, node.kids = node.keys[:mid], node.kids[:mid + 1]
    return up, right


root = Node(True)
for key in range(10, 101, 10):
    split = insert(root, key)
    if split:                                      # root split: new root, height + 1
        new = Node(False)
        new.keys, new.kids = [split[0]], [root, split[1]]
        root = new


def show(node, depth=0):
    print("  " * depth + ("leaf" if node.leaf else "guide"), node.keys)
    for kid in node.kids:
        show(kid, depth + 1)


show(root)
node, path = root, []
while True:                                        # find 70: walk down from root to leaf
    path.append(node.keys)
    if node.leaf:
        break
    node = node.kids[sum(k <= 70 for k in node.keys)]
print("find 70:", 70 in node.keys, "| nodes visited:", path)
```

Output

```text
guide [70]
  guide [30, 50]
    leaf [10, 20]
    leaf [30, 40]
    leaf [50, 60]
  guide [90]
    leaf [70, 80]
    leaf [90, 100]
find 70: True | nodes visited: [[70], [90], [70, 80]]
```

## Why it works

1. Reading one page costs far more than comparing the hundreds of keys inside it. So each node is made one page, packed with keys.
2. With hundreds of branches per node, height 3 already holds hundreds × hundreds × hundreds of keys. A lookup costs the height (pages read), so it grows very slowly as data grows.
3. A new level appears **only when the root splits**, and then every leaf moves one level down together. So all leaves are always at the same depth (balanced), and even the worst lookup costs just the height.
4. Keys sit sorted and linked in the leaves, so `BETWEEN` and `ORDER BY` only need to find the first leaf and then read sideways.

::: why
An index pays off by cutting "pages read", not "comparisons made".
:::

Does a real database behave this way? On PostgreSQL 17, a 100,000-row table was queried before and after creating an index, counting the pages read (Buffers).

```sql
CREATE TABLE LOGS (LOG_ID integer, ARTICLE_ID integer, STAY integer);
INSERT INTO LOGS SELECT g, g % 1000, g % 300 FROM generate_series(1, 100000) AS g;
VACUUM ANALYZE LOGS;
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF, TIMING OFF, SUMMARY OFF)
SELECT * FROM LOGS WHERE LOG_ID = 54321;
CREATE INDEX LOGS_LOG_ID ON LOGS (LOG_ID);
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF, TIMING OFF, SUMMARY OFF)
SELECT * FROM LOGS WHERE LOG_ID = 54321;
```

Output (PostgreSQL 17; header and Planning lines trimmed)

```text
 Seq Scan on logs (actual rows=1 loops=1)
   Filter: (log_id = 54321)
   Rows Removed by Filter: 99999
   Buffers: shared hit=541
 Index Scan using logs_log_id on logs (actual rows=1 loops=1)
   Index Cond: (log_id = 54321)
   Buffers: shared hit=1 read=2
```

541 pages without the index, 3 pages with it. `bt_metap` from the `pageinspect` extension reported this index's root at level 1: two levels (root and leaf), plus one table page, makes 3 pages.

## Where it breaks

**A composite index is used from its leftmost column.** The `(CATEGORY, DAY)` index is sorted by category first, so a day alone gives no starting point. Here are SQLite's query plans.

```sql
CREATE TABLE V (LOG_ID INTEGER PRIMARY KEY, CATEGORY TEXT, DAY INTEGER, STAY INTEGER);
CREATE INDEX V_CAT_DAY ON V (CATEGORY, DAY);
EXPLAIN QUERY PLAN SELECT STAY FROM V WHERE CATEGORY = 'account' AND DAY = 3;
EXPLAIN QUERY PLAN SELECT STAY FROM V WHERE DAY = 3;
EXPLAIN QUERY PLAN SELECT DAY FROM V WHERE CATEGORY = 'account';
EXPLAIN QUERY PLAN SELECT STAY FROM V WHERE substr(CATEGORY, 1, 3) = 'acc';
```

Output (sqlite3)

```text
QUERY PLAN
`--SEARCH V USING INDEX V_CAT_DAY (CATEGORY=? AND DAY=?)
QUERY PLAN
`--SCAN V
QUERY PLAN
`--SEARCH V USING COVERING INDEX V_CAT_DAY (CATEGORY=?)
QUERY PLAN
`--SCAN V
```

- `SCAN` means reading the whole table; `SEARCH` means jumping to a starting point through an index.
- The third plan is a **covering index**: every column it needs (DAY) is in the index, so the table is never read.
- Wrapping the column in a function, as in the fourth plan, hides the sort order, so the whole table is scanned.
- The PostgreSQL 18 documentation describes skip scan, which uses an index even without a condition on its first column; the 17 documentation does not.

**Writes get more expensive.** Every insert or key change must also update every index on the table, and splits happen. More indexes mean slower writes and more space. In the experiment above one index took 276 pages (the table, 541).

**Broad conditions may skip the index.** If a condition picks half the table, reading everything is faster than hopping between index and table row by row. A planner that ignores the index can be doing the right thing.

## Compared with

:::: compare
::: col
**Sorted array + binary search**

Lookups are fast. But inserting in the middle means shifting every later element one slot. With N elements, that slows down in proportion to N.
:::
::: col
**B+tree**

A lookup reads as many pages as the height. An insert fixes one leaf and splits only on overflow. A range starts at one leaf and reads sideways.
:::
::::

A B+tree keeps the order **split up leaf by leaf**, so an insert touches one leaf, and now and then a few nodes above it. A hash index is fast for "equals this value" but has no order, so it can't serve ranges or sorting.

::: fold
**If you know JavaScript**

Inserting into a sorted array with `splice` shifts every later element. That's the "sorted array" column above. `Map` and `Set` are hash-based: finding one value is fast, but they won't hand you a range like "at least 20 and under 50" in sorted order. That's the same limit a hash index has.
:::

## Check yourself

::: check
Insert 110 into the final tree in the picture. What does it look like? Does anything split?

110 goes into the bottom-right leaf [90, 100], making [90, 100, 110]. Three keys don't overflow, so nothing splits and the height stays 3. Add 110 after `range(10, 101, 10)` in the code above and run it to check.
:::

::: check
If one node held 300 keys, roughly how many keys would a B+tree of height 3 hold? How many pages does a lookup read?

About 300 branches each: 300 × 300 = 90,000 leaves, and 300 keys per leaf gives about 27 million. A lookup reads 3 pages (the height), plus one table page to fetch the row.
:::

::: check
Explain, using the sort order, why a `(CATEGORY, DAY)` index isn't used for `WHERE DAY = 3`.

The index is sorted by category first and by day only within each category. Rows with DAY 3 are scattered across categories, so there's no single place to start and read onward.
:::
