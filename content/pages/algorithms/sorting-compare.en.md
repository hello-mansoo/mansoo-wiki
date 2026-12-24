---
{
  "title": "Insertion sort, merge sort, quick sort",
  "summary": "How many comparisons insertion, merge and quick sort make on the same input, and which inputs slow each one down."
}
---
## Why bother?

In coding tests you call `sorted` instead of writing a sort. Still, comparing the three classic sorts pays off. Where does "one sort = N log N" come from? Why does the same sort collapse to N² on some inputs? Why do you need a stable sort to sort by several keys? The answers are all here, and interviewers love them.

## Names first

- **Insertion sort**: keep the front part sorted and slide each next element left until it finds its place. The way you tidy a hand of cards.
- **Merge sort**: split in half, sort each half, then merge them by repeatedly comparing the two fronts.
- **Quick sort**: pick a pivot, split into smaller and bigger sides, then sort each side.
- **Stable sort**: a sort that keeps items with equal keys in their original order.
- **In-place sort**: a sort that uses almost no memory beyond the original array.

## Step by step

Feed the same input to all three and count **comparisons**. First a picture with 8 values to see the shape of the work, then code that measures 500. Quick sort uses the first element as its pivot, textbook style.

::: sketch
```json
{"caption": "The shape of the work for 8 values: how many rows, how many comparisons", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Same input", "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "ink", "label": "input: 8 values, already sorted"}], "note": "Feed the same 8 already-sorted values to all three sorts and count how many times two values are compared. That count is the sort's amount of work.", "guess": {"ask": "How many comparisons does insertion sort make?", "choices": ["7", "12", "28"], "answer": ["7"]}}, {"title": "Insertion sort", "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "kin", "type": "text", "x": 400, "y": 71.0, "size": 19, "tone": "blue", "label": "7 comparisons"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "blue", "label": "insertion: 7 (N − 1)"}], "note": "Each new value is compared with its left neighbor, which is already smaller, so it stops at once. 7 values, one comparison each: **7**. That's why insertion sort shines on nearly sorted input.", "guess": {"ask": "How many halving levels does merge sort make?", "choices": ["2", "3", "7"], "answer": ["3"]}}, {"title": "Merge: split", "remove": ["kin"], "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19}, {"id": "hd", "type": "text", "x": 400, "y": 24, "size": 18, "tone": "mute", "label": "comparisons on that row"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "ink", "label": "merge sort: halving"}, {"id": "m1_0", "type": "box", "x": 40, "y": 94, "w": 162, "h": 30, "label": "1 2 3 4", "size": 19, "tone": "blue"}, {"id": "m1_1", "type": "box", "x": 208, "y": 94, "w": 162, "h": 30, "label": "5 6 7 8", "size": 19, "tone": "blue"}, {"id": "m2_0", "type": "box", "x": 40, "y": 132, "w": 78, "h": 30, "label": "1 2", "size": 19, "tone": "blue"}, {"id": "m2_1", "type": "box", "x": 124, "y": 132, "w": 78, "h": 30, "label": "3 4", "size": 19, "tone": "blue"}, {"id": "m2_2", "type": "box", "x": 208, "y": 132, "w": 78, "h": 30, "label": "5 6", "size": 19, "tone": "blue"}, {"id": "m2_3", "type": "box", "x": 292, "y": 132, "w": 78, "h": 30, "label": "7 8", "size": 19, "tone": "blue"}, {"id": "m3_0", "type": "box", "x": 40, "y": 170, "w": 36, "h": 30, "label": "1", "size": 19, "tone": "blue"}, {"id": "m3_1", "type": "box", "x": 82, "y": 170, "w": 36, "h": 30, "label": "2", "size": 19, "tone": "blue"}, {"id": "m3_2", "type": "box", "x": 124, "y": 170, "w": 36, "h": 30, "label": "3", "size": 19, "tone": "blue"}, {"id": "m3_3", "type": "box", "x": 166, "y": 170, "w": 36, "h": 30, "label": "4", "size": 19, "tone": "blue"}, {"id": "m3_4", "type": "box", "x": 208, "y": 170, "w": 36, "h": 30, "label": "5", "size": 19, "tone": "blue"}, {"id": "m3_5", "type": "box", "x": 250, "y": 170, "w": 36, "h": 30, "label": "6", "size": 19, "tone": "blue"}, {"id": "m3_6", "type": "box", "x": 292, "y": 170, "w": 36, "h": 30, "label": "7", "size": 19, "tone": "blue"}, {"id": "m3_7", "type": "box", "x": 334, "y": 170, "w": 36, "h": 30, "label": "8", "size": 19, "tone": "blue"}], "note": "Merge sort always splits in half, whatever the input: 8 → fours → pairs → singles, **3 levels** (log₂8). Splitting costs no comparisons.", "guess": {"ask": "How many comparisons do the merges make in all?", "choices": ["12", "24", "28"], "answer": ["12"]}}, {"title": "Merge: merge", "add": [{"id": "mk2", "type": "text", "x": 400, "y": 147.0, "size": 19, "tone": "blue", "label": "merging: 4"}, {"id": "mk1", "type": "text", "x": 400, "y": 109.0, "size": 19, "tone": "blue", "label": "merging: 4"}, {"id": "mk0", "type": "text", "x": 400, "y": 71.0, "size": 19, "tone": "blue", "label": "merging: 4"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "blue", "label": "merge sort: 4 + 4 + 4 = 12"}], "note": "Merge back up, two at a time. Each level costs at most about 8 comparisons, and there are 3 levels: **12** in all. Levels × N, hence N log N.", "guess": {"ask": "Quick sort with the first element as pivot: how many comparisons?", "choices": ["12", "20", "28"], "answer": ["28"]}}, {"title": "Quick: sorted input", "remove": ["m1_0", "m1_1", "m2_0", "m2_1", "m2_2", "m2_3", "m3_0", "m3_1", "m3_2", "m3_3", "m3_4", "m3_5", "m3_6", "m3_7", "mk2", "mk1", "mk0", "hd"], "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19}, {"id": "q1p0", "type": "box", "x": 40, "y": 94, "w": 36, "h": 30, "label": "1", "size": 19, "tone": "red"}, {"id": "q1b0", "type": "box", "x": 82, "y": 94, "w": 288, "h": 30, "label": "2 3 4 5 6 7 8", "size": 19}, {"id": "q2p1", "type": "box", "x": 82, "y": 132, "w": 36, "h": 30, "label": "2", "size": 19, "tone": "red"}, {"id": "q2b1", "type": "box", "x": 124, "y": 132, "w": 246, "h": 30, "label": "3 4 5 6 7 8", "size": 19}, {"id": "q3p2", "type": "box", "x": 124, "y": 170, "w": 36, "h": 30, "label": "3", "size": 19, "tone": "red"}, {"id": "q3b2", "type": "box", "x": 166, "y": 170, "w": 204, "h": 30, "label": "4 5 6 7 8", "size": 19}, {"id": "q4p3", "type": "box", "x": 166, "y": 208, "w": 36, "h": 30, "label": "4", "size": 19, "tone": "red"}, {"id": "q4b3", "type": "box", "x": 208, "y": 208, "w": 162, "h": 30, "label": "5 6 7 8", "size": 19}, {"id": "q5p4", "type": "box", "x": 208, "y": 246, "w": 36, "h": 30, "label": "5", "size": 19, "tone": "red"}, {"id": "q5b4", "type": "box", "x": 250, "y": 246, "w": 120, "h": 30, "label": "6 7 8", "size": 19}, {"id": "q6p5", "type": "box", "x": 250, "y": 284, "w": 36, "h": 30, "label": "6", "size": 19, "tone": "red"}, {"id": "q6b5", "type": "box", "x": 292, "y": 284, "w": 78, "h": 30, "label": "7 8", "size": 19}, {"id": "q7p6", "type": "box", "x": 292, "y": 322, "w": 36, "h": 30, "label": "7", "size": 19, "tone": "red"}, {"id": "q7b6", "type": "box", "x": 334, "y": 322, "w": 36, "h": 30, "label": "8", "size": 19}, {"id": "qk1", "type": "text", "x": 400, "y": 109.0, "size": 19, "tone": "mute", "label": "7 comparisons"}, {"id": "qk2", "type": "text", "x": 400, "y": 147.0, "size": 19, "tone": "mute", "label": "6 comparisons"}, {"id": "qk3", "type": "text", "x": 400, "y": 185.0, "size": 19, "tone": "mute", "label": "5 comparisons"}, {"id": "qk4", "type": "text", "x": 400, "y": 223.0, "size": 19, "tone": "mute", "label": "4 comparisons"}, {"id": "qk5", "type": "text", "x": 400, "y": 261.0, "size": 19, "tone": "mute", "label": "3 comparisons"}, {"id": "qk6", "type": "text", "x": 400, "y": 299.0, "size": 19, "tone": "mute", "label": "2 comparisons"}, {"id": "qk7", "type": "text", "x": 400, "y": 337.0, "size": 19, "tone": "mute", "label": "1 comparison"}, {"id": "hd", "type": "text", "x": 400, "y": 24, "size": 18, "tone": "mute", "label": "comparisons on that row"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "red", "label": "quick sort: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28"}], "note": "Red is the pivot. On sorted input the first element is always the smallest, so everything else lands on one side. Each row shrinks by one, giving 7 rows and **28** comparisons (8×7÷2).", "guess": {"ask": "For the shuffled input [5, 2, 7, 1, 8, 3, 6, 4], how many comparisons?", "choices": ["7", "13", "28"], "answer": ["13"]}}, {"title": "Quick: shuffled", "remove": ["q1p0", "q1b0", "q2p1", "q2b1", "q3p2", "q3b2", "q4p3", "q4b3", "q5p4", "q5b4", "q6p5", "q6b5", "q7p6", "q7b6", "qk1", "qk2", "qk3", "qk4", "qk5", "qk6", "qk7"], "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "5 2 7 1 8 3 6 4", "size": 19}, {"id": "z1s0", "type": "box", "x": 40, "y": 94, "w": 162, "h": 30, "label": "2 1 3 4", "size": 19}, {"id": "z1p0", "type": "box", "x": 208, "y": 94, "w": 36, "h": 30, "label": "5", "size": 19, "tone": "red"}, {"id": "z1b0", "type": "box", "x": 250, "y": 94, "w": 120, "h": 30, "label": "7 8 6", "size": 19}, {"id": "z2s0", "type": "box", "x": 40, "y": 132, "w": 36, "h": 30, "label": "1", "size": 19}, {"id": "z2p0", "type": "box", "x": 82, "y": 132, "w": 36, "h": 30, "label": "2", "size": 19, "tone": "red"}, {"id": "z2b0", "type": "box", "x": 124, "y": 132, "w": 78, "h": 30, "label": "3 4", "size": 19}, {"id": "z2s5", "type": "box", "x": 250, "y": 132, "w": 36, "h": 30, "label": "6", "size": 19}, {"id": "z2p5", "type": "box", "x": 292, "y": 132, "w": 36, "h": 30, "label": "7", "size": 19, "tone": "red"}, {"id": "z2b5", "type": "box", "x": 334, "y": 132, "w": 36, "h": 30, "label": "8", "size": 19}, {"id": "z3p2", "type": "box", "x": 124, "y": 170, "w": 36, "h": 30, "label": "3", "size": 19, "tone": "red"}, {"id": "z3b2", "type": "box", "x": 166, "y": 170, "w": 36, "h": 30, "label": "4", "size": 19}, {"id": "zk1", "type": "text", "x": 400, "y": 109.0, "size": 19, "tone": "mute", "label": "7 comparisons"}, {"id": "zk2", "type": "text", "x": 400, "y": 147.0, "size": 19, "tone": "mute", "label": "5 comparisons"}, {"id": "zk3", "type": "text", "x": 400, "y": 185.0, "size": 19, "tone": "mute", "label": "1 comparison"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "blue", "label": "quick sort: 7 + 5 + 1 = 13"}], "note": "On shuffled input the pivot 5 lands near the middle, so the split is even. Only 3 rows and **13** comparisons. Quick sort's speed depends on whether the pivot splits evenly."}, {"title": "Summary", "remove": ["in", "z1s0", "z1p0", "z1b0", "z2s0", "z2p0", "z2b0", "z2s5", "z2p5", "z2b5", "z3p2", "z3b2", "zk1", "zk2", "zk3", "hd"], "add": [{"id": "s00", "type": "text", "x": 40, "y": 80, "size": 22, "label": "N = 8", "tone": "mute"}, {"id": "s01", "type": "text", "x": 250, "y": 80, "size": 22, "label": "insertion", "tone": "mute"}, {"id": "s02", "type": "text", "x": 370, "y": 80, "size": 22, "label": "merge", "tone": "mute"}, {"id": "s03", "type": "text", "x": 490, "y": 80, "size": 22, "label": "quick", "tone": "mute"}, {"id": "s10", "type": "text", "x": 40, "y": 134, "size": 22, "label": "sorted"}, {"id": "s11", "type": "text", "x": 250, "y": 134, "size": 22, "label": "7", "tone": "blue"}, {"id": "s12", "type": "text", "x": 370, "y": 134, "size": 22, "label": "12"}, {"id": "s13", "type": "text", "x": 490, "y": 134, "size": 22, "label": "28", "tone": "red"}, {"id": "s20", "type": "text", "x": 40, "y": 188, "size": 22, "label": "shuffled"}, {"id": "s21", "type": "text", "x": 250, "y": 188, "size": 22, "label": "18"}, {"id": "s22", "type": "text", "x": 370, "y": 188, "size": 22, "label": "17", "tone": "blue"}, {"id": "s23", "type": "text", "x": 490, "y": 188, "size": 22, "label": "13", "tone": "blue"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "ink", "label": "The same sort does different work on different inputs"}], "note": "Comparison counts for two 8-value inputs. Insertion is cheapest on sorted input, merge stays about the same, and quick is worst on sorted input at 28. The code below builds the same table for 500 values."}]}
```
:::

Each row is one level of recursion. A box is a chunk handled at that level, and the red cell is quick sort's pivot. In the quick sort rows, each value sits in the column it ends up in once sorted. The number on the right is how many comparisons that row made.

```python
import random

def insertion(a):
    a, cmp = a[:], 0
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0:
            cmp += 1
            if a[j] <= x:
                break
            a[j + 1] = a[j]          # shift the bigger value one cell right
            j -= 1
        a[j + 1] = x
    return a, cmp

def merge(a):
    if len(a) <= 1:
        return a, 0
    m = len(a) // 2
    (l, c1), (r, c2) = merge(a[:m]), merge(a[m:])
    out, i, j, cmp = [], 0, 0, c1 + c2
    while i < len(l) and j < len(r):
        cmp += 1
        if l[i] <= r[j]:
            out.append(l[i]); i += 1
        else:
            out.append(r[j]); j += 1
    return out + l[i:] + r[j:], cmp

def quick(a):                        # first element as pivot (textbook style)
    if len(a) <= 1:
        return a, 0
    p, rest = a[0], a[1:]
    small = [x for x in rest if x < p]
    big = [x for x in rest if x >= p]
    (s, c1), (b, c2) = quick(small), quick(big)
    return s + [p] + b, c1 + c2 + len(rest)

random.seed(7)
n = 500
cases = {"sorted": list(range(n)), "reverse": list(range(n, 0, -1)),
         "random": random.sample(range(n), n)}
print(f"{'N=500':<7} {'insert':>7} {'merge':>7} {'quick':>7}")
for name, a in cases.items():
    r = [f(a) for f in (insertion, merge, quick)]
    assert all(x[0] == sorted(a) for x in r)
    print(f"{name:<7} {r[0][1]:>7,} {r[1][1]:>7,} {r[2][1]:>7,}")
try:
    quick(list(range(1000)))
except RecursionError:
    print("quick sort on 1000 sorted values: RecursionError")
```

Output

```text
N=500    insert   merge   quick
sorted      499   2,216 124,750
reverse 124,750   2,272 124,750
random   60,021   3,863   4,548
quick sort on 1000 sorted values: RecursionError
```

For reference, 500 × 499 ÷ 2 = 124,750 and 500 × log₂500 ≈ 4,483.

## Why it works

| Sort | Good case | Bad case | Why |
|---|---|---|---|
| Insertion | sorted: 499 (N−1) | reverse: 124,750 (N²/2) | The cost is how many cells a new element passes before it finds its place. Sorted input stops at once; reversed input walks all the way to the front |
| Merge | always 2,000–4,000 | none | It halves regardless of input: log N levels × N |
| Quick | random: 4,548 | sorted or reverse: 124,750 | When the pivot is the minimum (or maximum), the split is N−1 and 0, so there are N levels |

## Where it breaks

- **Quick sort's depth**: on sorted input the recursion is N levels deep, so 1,000 values hit Python's recursion limit. Real implementations pick a random pivot or the median of three to avoid this.
- **Merge sort's memory**: merging needs new lists, O(N) extra memory. Quick sort can be written in place.
- **Where insertion sort wins**: on nearly sorted input or very small N it's the fastest. That's why real sorting libraries use insertion sort on small stretches.
- **Stability**: the insertion and merge code above put the left one first on ties (`<=`), so they're stable. Quick sort is generally not stable.

## Compared with

Python's `sorted` and `list.sort` belong to the Timsort family, a mix of merge sort and insertion sort, and the official HOWTO guarantees the sort is **stable**. So sorting people by age keeps people of the same age in their original order.

```python
people = [("kim", 30), ("lee", 25), ("park", 30), ("choi", 25)]
print(sorted(people, key=lambda p: p[1]))
print(sorted([10, 9, 1]))
```

Output

```text
[('lee', 25), ('choi', 25), ('kim', 30), ('park', 30)]
[1, 9, 10]
```

::: fold
**If you know JavaScript**

`Array.prototype.sort` also switched to Timsort in V8 v7.0 and is stable (V8 blog). The difference is the default comparison: called without a compare function, it turns elements into strings and compares those. Python compares numbers as numbers.

```javascript
const a = [10, 9, 1];
console.log([...a].sort());                  // no compare function: compared as strings
console.log([...a].sort((p, q) => p - q));   // compared as numbers
```

Output

```text
[ 1, 10, 9 ]
[ 1, 9, 10 ]
```
:::

## Check yourself

::: check
Why does insertion sort make only N−1 comparisons on sorted input? Explain in your own words.

Each new element is compared once with its left neighbor, which is already smaller, so it stops. N−1 elements, one comparison each.
:::

::: check
Follow quick sort making about N²/2 comparisons on sorted input, with N = 4.

In [1, 2, 3, 4], pivot 1 is compared with the other 3: no smaller side, bigger side [2, 3, 4]. Pivot 2 against 2 → [3, 4]. Pivot 3 against 1. 3 + 2 + 1 = 6 = 4 × 3 ÷ 2.
:::

::: check
Redo it without looking: to sort by "score descending, then name ascending" with two stable sorts, in which order do you sort?

Least important key first. Sort by name ascending, then by score descending; people with equal scores keep their name order.
:::
