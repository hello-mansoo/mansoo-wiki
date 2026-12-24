---
{
  "title": "Space complexity",
  "summary": "How the memory you must hold at the same time grows as the input grows."
}
---
## Why bother?

Your answer is right, but the judge says "Memory Limit Exceeded". What do you fix? Coding-test problems print a **memory limit** (say 256 MB) next to the time limit. Go over it and the answer counts as wrong, even if it is correct.

On top of that, a single Python value is heavier than you might think. A table that fits easily in another language can overflow in Python. So before picking a solution, ask: "Do I need to keep this whole table, or only a few cells?"

## Names first

- **Space complexity**: how the memory you need grows as the input size N grows. It uses the same Big-O notation as time complexity. O(N) means "grows in proportion to N"; O(1) means "stays the same however big N gets".
- **Auxiliary space**: the space a solution uses **on top of** the space that holds the input. This is what people usually measure.
- **Reference**: what one slot of a Python list holds. Not the value itself, but an address that points to where the value lives. On a 64-bit machine one slot takes 8 bytes.
- **Memory Limit Exceeded**: the verdict you get when a program uses more memory than allowed.

Think of a desk. Space complexity is "how many sheets you have spread out on the desk at the same time". Clear away the sheets you are done with and the desk has room again.

## Step by step

Fibonacci numbers make each new number by adding the two before it: 0, 1, 1, 2, 3, 5, and so on. Let's get the fifth one in two ways.

- **Table**: write every value into a table `dp` of length 6. It starts as [0, 1, 0, 0, 0, 0].
- **Two variables**: use only `prev` and `cur`. They start as (0, 1).

Each event is "compute the next value". After each one, look at what each way is holding.

::: sketch
```json
{"caption": "Fifth Fibonacci number: what the table and the two variables hold", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "Start", "add": [{"id": "l1", "type": "text", "x": 24, "y": 84.0, "label": "table dp"}, {"id": "l2", "type": "text", "x": 24, "y": 238.0, "label": "2 vars"}, {"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 0"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 1"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "table: 6 values · 0 never read again"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "two variables: 2 values"}, {"id": "i0", "type": "text", "x": 157.0, "y": 126, "size": 18, "tone": "mute", "label": "0"}, {"id": "i1", "type": "text", "x": 235.0, "y": 126, "size": 18, "tone": "mute", "label": "1"}, {"id": "i2", "type": "text", "x": 313.0, "y": 126, "size": 18, "tone": "mute", "label": "2"}, {"id": "i3", "type": "text", "x": 391.0, "y": 126, "size": 18, "tone": "mute", "label": "3"}, {"id": "i4", "type": "text", "x": 469.0, "y": 126, "size": 18, "tone": "mute", "label": "4"}, {"id": "i5", "type": "text", "x": 547.0, "y": 126, "size": 18, "tone": "mute", "label": "5"}], "note": "The table takes all 6 cells from the start. The two variables start at (prev, cur) = (0, 1).", "guess": {"ask": "What goes into dp[2]?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "i = 2: compute dp[2]", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 1", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 1", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "table: 6 values · 0 never read again"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "two variables: 2 values"}], "note": "dp[2] = dp[1] + dp[0] = 1 + 0 = **1**. The variables are overwritten to (prev, cur) = (1, 1).", "guess": {"ask": "What will (prev, cur) be next?", "choices": ["(2, 1)", "(1, 2)", "(1, 1)"], "answer": ["(1, 2)"]}}, {"title": "i = 3: compute dp[3]", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 1", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 2", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "table: 6 values · 1 never read again"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "two variables: 2 values"}], "note": "dp[3] = dp[2] + dp[1] = 1 + 1 = **2**. The variables are overwritten to (prev, cur) = (1, 2). The 1 pale cell will never be read again, but ==still sit in the table==.", "guess": {"ask": "After i = 4, how many cells are never read again?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "i = 4: compute dp[4]", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 2", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 3", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "table: 6 values · 2 never read again"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "two variables: 2 values"}], "note": "dp[4] = dp[3] + dp[2] = 2 + 1 = **3**. The variables are overwritten to (prev, cur) = (2, 3). The 2 pale cells will never be read again, but ==still sit in the table==.", "guess": {"ask": "What is dp[5]?", "choices": ["4", "5", "6"], "answer": ["5"]}}, {"title": "i = 5: compute dp[5]", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 3", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 5", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "table: 6 values · 3 never read again"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "two variables: 2 values"}], "note": "dp[5] = dp[4] + dp[3] = 3 + 2 = **5**. The variables are overwritten to (prev, cur) = (3, 5). The 3 pale cells will never be read again, but ==still sit in the table==."}, {"title": "When n grows", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "done"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "3", "tone": "done"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 3"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 5", "tone": "blue", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "n = 1,000,000: the table holds 1,000,001 cells", "tone": "red"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "n = 1,000,000: the variables still hold 2", "tone": "red"}], "note": "The answer is 5. The table grows to n + 1 cells, so it is **O(N)** space; the two variables stay at 2 whatever n is, so **O(1)**."}]}
```
:::

The top row is the table and the two boxes below are the two variables. Red is the value just written, blue is what was just read, and pale cells will never be read again but still take up room.

Run it as code and the answers match; only the number of values held differs.

```python
def fib_table(n):
    dp = [0] * (n + 1)           # holds all n + 1 values: O(N) space
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n], len(dp)

def fib_two(n):
    prev, cur = 0, 1             # holds only 2 values: O(1) space
    for _ in range(n - 1):
        prev, cur = cur, prev + cur
    return cur, 2

print(fib_table(5), fib_two(5))
print(fib_table(10), fib_two(10))
print(fib_table(90)[0] == fib_two(90)[0])
```

Output

```text
(5, 6) (5, 2)
(55, 11) (55, 2)
True
```

In each pair, the first number is the answer and the second is how many values were held. As n grows the table holds n + 1 values; the two variables stay at 2.

## Why it works

1. Memory is taken only by values that are alive right now. Overwrite or drop a value you are done with and its room is reused.
2. So space complexity counts the most values you hold **at the same time**. The table holds n + 1; the two variables always hold 2.
3. What you may throw away depends on what the next step reads. Fibonacci reads only the two previous values, so the rest can go. If a problem may reread any earlier value, you have to keep the table.

## Where it breaks

- **Recursion uses space too.** A recursion that goes N calls deep holds the records (frames) of N unfinished calls at once. That is O(N) even with no variables at all.
- **Python values are heavy.** One int object is 28 bytes and one list slot is 8 bytes. The same million slots can differ by more than 4x depending on what they hold.

```python
import sys, tracemalloc

print(sys.getsizeof(7), sys.getsizeof(10**20))   # bytes in one int object
print(sys.getsizeof([0] * 1_000_000))            # the list itself, 1M slots

def measure(make):
    tracemalloc.start()
    data = make()
    size, peak = tracemalloc.get_traced_memory()
    tracemalloc.stop()
    return round(peak / 1_000_000, 1)

n = 1_000_000
print("[0] * N         :", measure(lambda: [0] * n), "MB")
print("list(range(N))  :", measure(lambda: list(range(n))), "MB")
print("1000 x 1000 grid:", measure(lambda: [[0] * 1000 for _ in range(1000)]), "MB")
```

Output

```text
28 36
8000056
[0] * N         : 8.0 MB
list(range(N))  : 36.0 MB
1000 x 1000 grid: 8.1 MB
```

In `[0] * N`, all million slots point to the same int object 0, so you pay only for the slots (8 bytes × 1M). `list(range(N))` creates a million different int objects (28 bytes each), so it costs 36 MB. A 1000 × 1000 grid is also a million slots, so a little over 8 MB. Measured with Python 3.9 on 64-bit macOS.

- **The 2-D table trap**: `[[0] * m] * n` points to one row n times. Change one cell and every row changes. Build a new row each time with `[[0] * m for _ in range(n)]`.
- **Trading with time**: memoization and prefix sums spend space to save time. When memory is tight, you sometimes go the other way and recompute.

## Compared with

:::: compare
::: col
**Keep the whole table (O(N) space)**

You can look back at any earlier value at any time, so "what was the third value?" has an instant answer.
:::
::: col
**Roll two cells (O(1) space)**

Light, but earlier values are gone. Use it when you need only the final answer.
:::
::::

::: fold
**If you know JavaScript**

Same Big-O, different constant. The V8 engine stores an array of small integers packed, without separate objects. So a million of them weigh far less than Python's `list(range(N))` (36 MB).

```javascript
// node --expose-gc
globalThis.gc();
const before = process.memoryUsage().heapUsed;
const a = Array.from({ length: 1_000_000 }, (_, i) => i);   // small integers, 1M of them
const after = process.memoryUsage().heapUsed;
console.log(a.length, "slots,", Math.round((after - before) / 1e6), "MB");
```

Output

```text
1000000 slots, 8 MB
```

Measured on Node v26 with `node --expose-gc`. Recursive calls pile up frames the same way in both languages.
:::

## Check yourself

::: check
Why are two values enough for `fib_two` even when n is a million? Say it in your own words.

Each new value reads only the two values right before it. Anything older is never read again, so it can be overwritten.
:::

::: check
What is the auxiliary space of a recursive DFS that goes N calls deep? Leave out the visited marks.

O(N). Every unfinished call leaves a frame (local variables, where to return) on the stack, so up to N pile up at once.
:::

::: check
In an N × M DP table, row i reads only row i − 1. How small can you make the space?

O(M). Keep just two rows (the previous one and the current one) and alternate between them.
:::
