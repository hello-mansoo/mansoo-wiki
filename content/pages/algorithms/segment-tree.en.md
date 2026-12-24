---
{
  "title": "Segment tree",
  "summary": "A tree that stores the sum of every half, then every quarter, and so on, so range sums and single updates both take O(log N)."
}
---
## Why bother?

Say a sequence of length N gets 100,000 requests of two kinds, mixed: "what is the sum from l to r?" and "set element i to x". Adding up each time makes every question O(N). A prefix sum makes questions O(1), but every update means rebuilding the totals, O(N). Either way the worst case is 100,000 × 100,000. Can we make both fast? A segment tree **stores the sum of every half-range**, so questions and updates both take O(log N).

## Names first

- **Segment tree**: a binary tree where each box holds one range of the sequence and that range's value (sum, minimum, …). The root covers everything; each child covers half of its parent's range.
- **Leaf**: a range of one element. It holds the original value.
- **Range query**: asking for the sum (or minimum) of [l, r]. [l, r] means both the l-th and the r-th are included.
- **Point update**: changing one element.
- **Associativity**: grouping doesn't change the result, as in (a + b) + c = a + (b + c). Sum, minimum, maximum and greatest common divisor have it, so they fit in a segment tree.

Think of a company org chart. Each team lead knows the team's total sales, each division head knows the sum of the leads' numbers. When the CEO asks for "teams 2 through 5", nobody calls every salesperson; a few leads and heads are enough.

## Step by step

We start with just `a = [5, 4, 3, 2, 1]`. Round the leaf count up to 8, a power of two, and fill the spare leaves with 0. Then fill upward, layer by layer, with "parent = sum of its two children". Once it's built, we ask for a[1]..a[3], set a[2] to 10, and ask again. Positions count from 0.

::: sketch
```json
{"caption": "A sum segment tree over [5, 4, 3, 2, 1]: build, range query, update", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Leaves", "add": [{"id": "lr", "type": "text", "x": 24, "y": 64.0, "size": 20, "tone": "mute", "label": "root"}, {"id": "ll", "type": "text", "x": 24, "y": 256.0, "size": 20, "tone": "mute", "label": "leaf"}, {"id": "li", "type": "text", "x": 24, "y": 300, "size": 18, "tone": "mute", "label": "index"}, {"id": "ix0", "type": "text", "x": 126.0, "y": 300, "size": 18, "tone": "mute", "label": "0"}, {"id": "ix1", "type": "text", "x": 188.0, "y": 300, "size": 18, "tone": "mute", "label": "1"}, {"id": "ix2", "type": "text", "x": 250.0, "y": 300, "size": 18, "tone": "mute", "label": "2"}, {"id": "ix3", "type": "text", "x": 312.0, "y": 300, "size": 18, "tone": "mute", "label": "3"}, {"id": "ix4", "type": "text", "x": 374.0, "y": 300, "size": 18, "tone": "mute", "label": "4"}, {"id": "ix5", "type": "text", "x": 436.0, "y": 300, "size": 18, "tone": "mute", "label": "5"}, {"id": "ix6", "type": "text", "x": 498.0, "y": 300, "size": 18, "tone": "mute", "label": "6"}, {"id": "ix7", "type": "text", "x": 560.0, "y": 300, "size": 18, "tone": "mute", "label": "7"}, {"id": "n8", "type": "box", "x": 103, "y": 232, "w": 56, "h": 48, "label": "5"}, {"id": "n9", "type": "box", "x": 165, "y": 232, "w": 56, "h": 48, "label": "4"}, {"id": "n10", "type": "box", "x": 227, "y": 232, "w": 56, "h": 48, "label": "3"}, {"id": "n11", "type": "box", "x": 289, "y": 232, "w": 56, "h": 48, "label": "2"}, {"id": "n12", "type": "box", "x": 351, "y": 232, "w": 56, "h": 48, "label": "1"}, {"id": "n13", "type": "box", "x": 413, "y": 232, "w": 56, "h": 48, "label": "0", "tone": "gray"}, {"id": "n14", "type": "box", "x": 475, "y": 232, "w": 56, "h": 48, "label": "0", "tone": "gray"}, {"id": "n15", "type": "box", "x": 537, "y": 232, "w": 56, "h": 48, "label": "0", "tone": "gray"}], "note": "Write a = [5, 4, 3, 2, 1] into the leaves. Round the leaf count up to a power of two (8) and fill the 3 spare leaves (gray) with 0, which changes no sum.", "guess": {"ask": "The first pair box (leaves 0~1): what goes in it?", "choices": ["5", "9", "20"], "answer": ["9"]}}, {"title": "Pairs", "add": [{"id": "n4", "type": "box", "x": 103, "y": 168, "w": 118, "h": 48, "label": "9", "tone": "blue"}, {"id": "n5", "type": "box", "x": 227, "y": 168, "w": 118, "h": 48, "label": "5", "tone": "blue"}, {"id": "n6", "type": "box", "x": 351, "y": 168, "w": 118, "h": 48, "label": "1", "tone": "blue"}, {"id": "n7", "type": "box", "x": 475, "y": 168, "w": 118, "h": 48, "label": "0", "tone": "blue"}], "note": "A parent holds the sum of its two children. Pair up the leaves: 0~1: 9, 2~3: 5, 4~5: 1, 6~7: 0.", "guess": {"ask": "The box over leaves 0~3: what goes in it?", "choices": ["9", "14", "15"], "answer": ["14"]}}, {"title": "Fours", "add": [{"id": "n2", "type": "box", "x": 103, "y": 104, "w": 242, "h": 48, "label": "14", "tone": "blue"}, {"id": "n3", "type": "box", "x": 351, "y": 104, "w": 242, "h": 48, "label": "1", "tone": "blue"}, {"id": "n4", "type": "box", "x": 103, "y": 168, "w": 118, "h": 48, "label": "9"}, {"id": "n5", "type": "box", "x": 227, "y": 168, "w": 118, "h": 48, "label": "5"}, {"id": "n6", "type": "box", "x": 351, "y": 168, "w": 118, "h": 48, "label": "1"}, {"id": "n7", "type": "box", "x": 475, "y": 168, "w": 118, "h": 48, "label": "0"}], "note": "Same rule one layer up: 0~3: 14, 4~7: 1. The wider the box, the longer the range it sums.", "guess": {"ask": "What goes in the root?", "choices": ["14", "15", "16"], "answer": ["15"]}}, {"title": "Root", "add": [{"id": "n1", "type": "box", "x": 103, "y": 40, "w": 490, "h": 48, "label": "15", "tone": "blue"}, {"id": "n2", "type": "box", "x": 103, "y": 104, "w": 242, "h": 48, "label": "14"}, {"id": "n3", "type": "box", "x": 351, "y": 104, "w": 242, "h": 48, "label": "1"}], "note": "The root is the sum of everything, 0~7: ==**15**==. Building takes one step per box, O(N).", "guess": {"ask": "To sum a[1]..a[3], how many boxes do we add?", "choices": ["2", "3", "4"], "answer": ["2"]}}, {"title": "query [1, 3]", "add": [{"id": "n1", "type": "box", "x": 103, "y": 40, "w": 490, "h": 48, "label": "15"}, {"id": "n9", "type": "box", "x": 165, "y": 232, "w": 56, "h": 48, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "n5", "type": "box", "x": 227, "y": 168, "w": 118, "h": 48, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "calc", "type": "text", "x": 40, "y": 340, "size": 21, "label": "sum of [1, 3] = 4 + 5 = 9", "tone": "blue"}], "note": "Don't add the three leaves (4, 3, 2) one by one. Pick the boxes that exactly cover the range, [1], [2~3]: just **2** of them, total 9.", "guess": {"ask": "Set a[2] = 10. How many boxes get rewritten?", "choices": ["1", "3", "4", "8"], "answer": ["4"]}}, {"title": "a[2] = 10", "remove": ["calc"], "add": [{"id": "n9", "type": "box", "x": 165, "y": 232, "w": 56, "h": 48, "label": "4"}, {"id": "n5", "type": "box", "x": 227, "y": 168, "w": 118, "h": 48, "label": "5"}, {"id": "n10", "type": "box", "x": 227, "y": 232, "w": 56, "h": 48, "label": "10", "tone": "red"}], "note": "Change leaf 2 from 3 to **10**. The boxes above it, which cover it, still hold the old sums.", "guess": {"ask": "The box right above (range 2~3): what does it become?", "choices": ["5", "10", "12"], "answer": ["12"]}}, {"title": "Fix the path up", "add": [{"id": "n5", "type": "box", "x": 227, "y": 168, "w": 118, "h": 48, "label": "12", "tone": "red"}, {"id": "n2", "type": "box", "x": 103, "y": 104, "w": 242, "h": 48, "label": "21", "tone": "red"}, {"id": "n1", "type": "box", "x": 103, "y": 40, "w": 490, "h": 48, "label": "22", "tone": "red"}, {"id": "n10", "type": "box", "x": 227, "y": 232, "w": 56, "h": 48, "label": "10", "tone": "red"}, {"id": "calc", "type": "text", "x": 40, "y": 340, "size": 21, "label": "rewritten: 10 → 12 → 21 → 22 (leaf + 3 above)", "tone": "red"}], "note": "Re-add only the one line from the leaf up to the root: 10 → 12 → 21 → 22. No other box covers this leaf, so nothing else changes. That is one box per layer, 4 in all.", "guess": {"ask": "Ask for the sum of [1, 3] again?", "choices": ["9", "16", "22"], "answer": ["16"]}}, {"title": "query again", "add": [{"id": "n10", "type": "box", "x": 227, "y": 232, "w": 56, "h": 48, "label": "10"}, {"id": "n5", "type": "box", "x": 227, "y": 168, "w": 118, "h": 48, "label": "12"}, {"id": "n2", "type": "box", "x": 103, "y": 104, "w": 242, "h": 48, "label": "21"}, {"id": "n1", "type": "box", "x": 103, "y": 40, "w": 490, "h": 48, "label": "22"}, {"id": "n9", "type": "box", "x": 165, "y": 232, "w": 56, "h": 48, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "n5", "type": "box", "x": 227, "y": 168, "w": 118, "h": 48, "label": "12", "tone": "blue", "fill": "hachure"}, {"id": "calc", "type": "text", "x": 40, "y": 340, "size": 21, "label": "sum of [1, 3] = 4 + 12 = 16", "tone": "blue"}], "note": "Add the same two boxes: 4 + 12 = ==**16**==. Both questions and updates touch only a few boxes per layer, about log₂N layers."}]}
```
:::

A box's width is the range it covers. The numbers along the bottom are positions in a. Yellow boxes are the ones a query adds; red boxes are the ones recomputed after an update.

In code the whole tree lives in one list. Index 1 is the root, and the children of index i are 2i and 2i+1. So the leaves sit at indexes 8 to 15.

```python
a = [5, 4, 3, 2, 1]
size = 1
while size < len(a):
    size *= 2                          # round the leaf count up to a power of two: 8
tree = [0] * (2 * size)                # index 1 is the root; the children of i are 2i and 2i+1
for i, x in enumerate(a):
    tree[size + i] = x                 # leaves: indexes 8..12
for i in range(size - 1, 0, -1):
    tree[i] = tree[2 * i] + tree[2 * i + 1]   # parent = sum of its two children
print("tree:", tree[1:])

def update(i, value):                  # set a[i] = value
    i += size
    tree[i] = value
    touched = [i]
    while i > 1:
        i //= 2                        # climb to the parent and re-add
        tree[i] = tree[2 * i] + tree[2 * i + 1]
        touched.append(i)
    return touched

def query(l, r):                       # sum of a[l..r] (both ends, from 0)
    l += size
    r += size + 1                      # make the right end exclusive
    total, used = 0, []
    while l < r:
        if l % 2 == 1:                 # l is a right child: add it alone, step right
            total += tree[l]; used.append(l); l += 1
        if r % 2 == 1:                 # r is a right child: add its left sibling
            r -= 1; total += tree[r]; used.append(r)
        l //= 2
        r //= 2
    return total, used

print("query(1, 3):", query(1, 3), "check:", sum(a[1:4]))
print("update(2, 10) rewrote:", update(2, 10))
a[2] = 10
print("query(1, 3):", query(1, 3), "check:", sum(a[1:4]))
print("query(0, 4):", query(0, 4), "check:", sum(a))
```

Output

```text
tree: [15, 14, 1, 9, 5, 1, 0, 5, 4, 3, 2, 1, 0, 0, 0]
query(1, 3): (9, [9, 5]) check: 9
update(2, 10) rewrote: [10, 5, 2, 1]
query(1, 3): (16, [9, 5]) check: 16
query(0, 4): (22, [12, 2]) check: 22
```

`query(1, 3)` added list indexes 9 (leaf a[1], value 4) and 5 (range 2~3, value 5): the two yellow boxes in the picture. The update recomputed only four boxes, from leaf 10 up to the root at 1.

## Why it works

1. Any range [l, r] can be covered, without overlap, by a few tree boxes, at most two per layer. So a query adds at most twice the number of layers, about 2 log₂N boxes.
2. One element sits inside only the boxes on its line from leaf to root. An update re-adds just that line, one box per layer.
3. Both work because a parent's value depends only on its two children's values: the operation is associative.

## Where it breaks

- **Leave room**: rounding the leaves up to a power of two keeps the list shorter than 4N. For N = 1,000,000 there are 2²⁰ leaves (1,048,576), so the list has 2²¹ = 2,097,152 cells.
- **No associativity, no tree**: an operation like "median of the range" can't be built from the two halves' answers, so it doesn't fit.
- **Fill spare leaves with the identity**: 0 for sums, infinity (`float("inf")`) for minimums. Fill a minimum tree with 0 and the root becomes 0, so reading the root as "the overall minimum" goes wrong.
- **Overkill without updates**: if values never change, a prefix sum is simpler and faster.
- **Adding to a whole range is a separate trick**: "add 3 to everything in l..r" needs an extension called lazy propagation.

## Compared with

:::: compare
::: col
**Prefix sum**

Query O(1), update O(N). Unbeatable when values never change.
:::
::: col
**Segment tree**

Query O(log N), update O(log N). Use it when questions and updates are mixed.
:::
::::

The same "range sum + point update" job can also be done with a Fenwick tree. Its code is shorter, but for operations you can't undo by subtraction, like minimum, a segment tree is easier.

::: fold
**If you know JavaScript**

- Build the same list with `new Array(2 * size).fill(0)`. The index math and loops carry over unchanged.
- If sums can pass 2⁵³, you need `BigInt`. Python integers just grow.
- Write `i // 2` as `i >> 1` or `Math.floor(i / 2)`.
:::

## Check yourself

::: check
In the tree from the picture (before the update), which boxes add up to a[0]..a[4]? Find them in the picture first.

The 0~3 box (14) and leaf a[4] (1), for 15. After the update the 0~3 box is 21, so 22, matching the `query(0, 4)` line in the output.
:::

::: check
If there are 100,000 questions and no updates, would you pick a segment tree or a prefix sum? Explain why in your own words.

A prefix sum. Each question is O(1), faster, and the code is shorter. A segment tree earns its keep only when updates are mixed in.
:::

::: check
Rebuild it without looking: draw the sum segment tree for `a = [2, 6, 1, 3]` on paper. What goes in the root and the middle layer?

The leaves are 2, 6, 1, 3. The middle layer holds 2 + 6 = 8 and 1 + 3 = 4, and the root holds 12.
:::
