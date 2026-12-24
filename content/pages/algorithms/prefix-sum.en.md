---
{
  "title": "Prefix sum",
  "summary": "Stack up the running totals once, and the sum of any stretch is a single subtraction."
}
---
## Why bother?

Say a sequence of 100,000 numbers gets 100,000 questions like "what do elements l through r add up to?" Adding each stretch from scratch costs up to 100,000 × 100,000 = 10 billion additions. But the sequence never changes; only the questions do. So why not **stack up the sums in advance** and just look them up? With a prefix sum, any stretch is one subtraction away.

## Names first

- **Prefix sum**: a table whose i-th cell holds the sum of the first i elements. On this page the table is called `pre`. Its first cell is 0, "the sum of nothing".
- **Range sum**: the sum of elements l through r, both ends included. Counting from 1, it is `pre[r] - pre[l - 1]`.
- **2D prefix sum**: each cell holds the sum of the rectangle from the top-left corner down to that cell.
- **Inclusion-exclusion**: add two areas, then subtract the part you counted twice. The 2D version uses it.

Think of a car's odometer. If it reads 120 km in Seoul and 280 km in Daejeon, the drive between them was 280 − 120 = 160 km. No need to drive it again.

## Step by step

We start with `a = [5, 4, 3, 2, 1]` and a table holding just a zero, `pre = [0]`. Each time we read an element, one rule: **add it to the last total and append the result.** Once the table is built, we ask for the sum of elements 2 through 4.

::: sketch
```json
{"caption": "Building the prefix table for a = [5, 4, 3, 2, 1], then the sum of elements 2..4", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "Start", "add": [{"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5"}, {"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4"}, {"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3"}, {"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2"}, {"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1"}, {"id": "la", "type": "text", "x": 30, "y": 88.0, "label": "a"}, {"id": "lp", "type": "text", "x": 24, "y": 204.0, "label": "pre"}, {"id": "ai0", "type": "text", "x": 147.0, "y": 40, "size": 18, "tone": "mute", "label": "1"}, {"id": "ai1", "type": "text", "x": 223.0, "y": 40, "size": 18, "tone": "mute", "label": "2"}, {"id": "ai2", "type": "text", "x": 299.0, "y": 40, "size": 18, "tone": "mute", "label": "3"}, {"id": "ai3", "type": "text", "x": 375.0, "y": 40, "size": 18, "tone": "mute", "label": "4"}, {"id": "ai4", "type": "text", "x": 451.0, "y": 40, "size": 18, "tone": "mute", "label": "5"}, {"id": "pi0", "type": "text", "x": 109.0, "y": 248, "size": 18, "tone": "mute", "label": "0"}, {"id": "pi1", "type": "text", "x": 185.0, "y": 248, "size": 18, "tone": "mute", "label": "1"}, {"id": "pi2", "type": "text", "x": 261.0, "y": 248, "size": 18, "tone": "mute", "label": "2"}, {"id": "pi3", "type": "text", "x": 337.0, "y": 248, "size": 18, "tone": "mute", "label": "3"}, {"id": "pi4", "type": "text", "x": 413.0, "y": 248, "size": 18, "tone": "mute", "label": "4"}, {"id": "pi5", "type": "text", "x": 489.0, "y": 248, "size": 18, "tone": "mute", "label": "5"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0", "tone": "blue"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[0] = 0 (the sum of nothing)"}], "note": "The sequence a is 5, 4, 3, 2, 1. The prefix table (pre) holds just ==0== at the front: the sum of the first zero elements.", "guess": {"ask": "Reading the first element (5), what is pre[1]?", "choices": ["4", "5", "10"], "answer": ["5"]}}, {"title": "read 5", "add": [{"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5", "tone": "red"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0", "tone": "blue"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "ar1", "type": "arrow", "x": 152.0, "y": 116, "x2": 190.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[1] = pre[0] + 5 = 0 + 5 = 5", "tone": "red"}], "note": "Read element 1 (**5**), add it to the previous total 0, and write pre[1] = ==**5**==: the sum of the first 1.", "guess": {"ask": "Next element 4: what is pre[2]?", "choices": ["4", "9", "10"], "answer": ["9"]}}, {"title": "read 4", "add": [{"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0"}, {"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4", "tone": "red"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5", "tone": "blue"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9", "tone": "red", "fill": "hachure"}, {"id": "ar2", "type": "arrow", "x": 228.0, "y": 116, "x2": 266.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[2] = pre[1] + 4 = 5 + 4 = 9", "tone": "red"}], "note": "Read element 2 (**4**), add it to the previous total 5, and write pre[2] = ==**9**==: the sum of the first 2.", "remove": ["ar1"]}, {"title": "read 3", "add": [{"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5"}, {"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3", "tone": "red"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9", "tone": "blue"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12", "tone": "red", "fill": "hachure"}, {"id": "ar3", "type": "arrow", "x": 304.0, "y": 116, "x2": 342.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[3] = pre[2] + 3 = 9 + 3 = 12", "tone": "red"}], "note": "Read element 3 (**3**), add it to the previous total 9, and write pre[3] = ==**12**==: the sum of the first 3.", "remove": ["ar2"], "guess": {"ask": "Next element 2: what is pre[4]?", "choices": ["2", "14", "15"], "answer": ["14"]}}, {"title": "read 2", "add": [{"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9"}, {"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2", "tone": "red"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12", "tone": "blue"}, {"id": "p4", "type": "box", "x": 390, "y": 180, "w": 56, "h": 48, "label": "14", "tone": "red", "fill": "hachure"}, {"id": "ar4", "type": "arrow", "x": 380.0, "y": 116, "x2": 418.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[4] = pre[3] + 2 = 12 + 2 = 14", "tone": "red"}], "note": "Read element 4 (**2**), add it to the previous total 12, and write pre[4] = ==**14**==: the sum of the first 4.", "remove": ["ar3"]}, {"title": "read 1", "add": [{"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12"}, {"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1", "tone": "red"}, {"id": "p4", "type": "box", "x": 390, "y": 180, "w": 56, "h": 48, "label": "14", "tone": "blue"}, {"id": "p5", "type": "box", "x": 466, "y": 180, "w": 56, "h": 48, "label": "15", "tone": "red", "fill": "hachure"}, {"id": "ar5", "type": "arrow", "x": 456.0, "y": 116, "x2": 494.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[5] = pre[4] + 1 = 14 + 1 = 15", "tone": "red"}], "note": "Read element 5 (**1**), add it to the previous total 14, and write pre[5] = ==**15**==: the sum of the first 5.", "remove": ["ar4"], "guess": {"ask": "Which subtraction gives the sum of elements 2..4?", "choices": ["pre[4] − pre[1]", "pre[4] − pre[2]", "pre[3] − pre[1]"], "answer": ["pre[4] − pre[1]"]}}, {"title": "sum of 2..4", "remove": ["ar5"], "add": [{"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1"}, {"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5", "tone": "gray"}, {"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1", "tone": "gray"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0", "tone": "gray"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5", "tone": "red"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9", "tone": "gray"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12", "tone": "gray"}, {"id": "p4", "type": "box", "x": 390, "y": 180, "w": 56, "h": 48, "label": "14", "tone": "blue"}, {"id": "p5", "type": "box", "x": 466, "y": 180, "w": 56, "h": 48, "label": "15", "tone": "gray"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[4] = first 4 = 14,  pre[1] = first 1 = 5"}, {"id": "c1", "type": "text", "x": 40, "y": 326, "size": 21, "label": "elements 2..4 = 14 − 5 = 9", "tone": "blue"}], "note": "We want the yellow cells 4+3+2. Take the sum of the first 4 (14) minus the first 1 (5); the shared front part cancels and ==**9**== is left. One subtraction."}]}
```
:::

Red cells are the element just read and the new total; the blue cell is the previous total we added to. In the last picture, the yellow cells are the stretch we asked about. Numbers above `a` are positions (from 1); numbers under `pre` are table indexes (from 0).

In code it looks like this. Since Python 3.8, `itertools.accumulate` with `initial=0` builds the same table in one line.

```python
from itertools import accumulate

a = [5, 4, 3, 2, 1]
pre = [0]
for x in a:
    pre.append(pre[-1] + x)          # pre[i] = sum of the first i
print(pre)
l, r = 2, 4                          # elements 2..4 (counting from 1)
print(pre[r] - pre[l - 1])           # 4 + 3 + 2
print(list(accumulate(a, initial=0)))   # the same table in one line (Python 3.8+)
```

Output

```text
[0, 5, 9, 12, 14, 15]
9
[0, 5, 9, 12, 14, 15]
```

## Why it works

1. The sum of the first 4 (14) includes the 1st element (5). So does the sum of the first 1 (5).
2. Subtract the smaller from the larger and the shared front part cancels, leaving elements 2 through 4.
3. Building the table is one pass of "previous cell + this element", so O(N).
4. After that, each question is one subtraction, so Q questions cost O(N + Q) in total. In the opening example, 10 billion steps shrink to about 200,000.

## Where it breaks

- **Keep cell 0**: make the table N+1 long with a 0 in front, and a stretch starting at element 1 follows the same rule, `pre[r] - pre[0]`. Without it, l = 1 needs special handling.
- **Don't mix positions counted from 1 with indexes counted from 0**: the most common bug. Check whether the problem's l and r start at 1.
- **A changed value means rebuilding**: change one element and every total after it changes, O(N). If updates are mixed in, use a segment tree.
- **In 2D, subtract and add back**: removing the top strip and the left strip from the big rectangle removes the top-left corner twice, so add it back once.
- **Negatives are fine**: to count runs that sum to K, count how often "current prefix − K" appeared earlier. It works with negative numbers too.

```python
g = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]  # 2D: S[i][j] = sum of the rectangle (0,0)..(i-1,j-1)
S = [[0] * 4 for _ in range(4)]
for i in range(3):
    for j in range(3):
        S[i + 1][j + 1] = g[i][j] + S[i][j + 1] + S[i + 1][j] - S[i][j]
r1, c1, r2, c2 = 1, 1, 2, 2          # (1,1)..(2,2), counting from 0
print(S[r2 + 1][c2 + 1] - S[r1][c2 + 1] - S[r2 + 1][c1] + S[r1][c1])   # 5+6+8+9

from collections import Counter
b, K = [1, 2, -1, 3, -2, 2], 3       # how many runs sum to K (negatives allowed)
seen = Counter({0: 1})               # how often each prefix sum has appeared
cur = count = 0
for x in b:
    cur += x
    count += seen[cur - K]           # each earlier prefix equal to cur - K is one run
    seen[cur] += 1
print(count)
brute = [b[i:j] for i in range(len(b)) for j in range(i + 1, len(b) + 1) if sum(b[i:j]) == K]
print(brute)
```

Output

```text
28
4
[[1, 2], [1, 2, -1, 3, -2], [3], [3, -2, 2]]
```

The last line checks by adding up every stretch directly. It finds the same 4 runs.

## Compared with

:::: compare
::: col
**Prefix sum**

Build once in O(N), answer each question in O(1). The simplest choice when values never change.
:::
::: col
**Segment tree**

Both questions and updates in O(log N). Use it when values change often.
:::
::::

If you only need sums of a fixed length, one after another, a sliding window does it without a table: slide, add one, drop one. In SQL, the window function `SUM(value) OVER (ORDER BY position)` attaches the same running total to every row.

::: fold
**If you know JavaScript**

- Build the table the same way: `const pre = [0]; for (const x of a) pre.push(pre.at(-1) + x);`.
- There is no built-in like `accumulate`. You can mimic it with `reduce`, but a loop reads more easily.
- Once a total passes 2⁵³, the Number type loses precision. Python integers never overflow.
:::

## Check yourself

::: check
Using the prefix table, find the sum of elements 3 through 5 of `a = [5, 4, 3, 2, 1]`.

`pre[5] - pre[2]`, that is 15 − 9 = 6. Same as 3 + 2 + 1 = 6.
:::

::: check
To count runs summing to K in a sequence with negatives, why use prefix sums with a Counter instead of two pointers? Say it in your own words.

With negatives, widening a stretch doesn't guarantee a bigger sum, so the two-pointer rule "only ever move forward" breaks. The prefix method just counts how often cur − K appeared before, whatever the order, so it is exact in O(N).
:::

::: check
Rebuild it without looking: write `a = [2, 7, 1, 8]` on paper, build the prefix table one cell at a time, then get the sum of elements 2 through 3 with one subtraction.

The table is [0, 2, 9, 10, 18]. Elements 2..3 give `pre[3] - pre[1]` = 10 − 2 = 8, the same as 7 + 1 = 8.
:::
