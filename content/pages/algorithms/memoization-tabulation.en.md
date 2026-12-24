---
{
  "title": "Memoization (top-down) and tabulation (bottom-up)",
  "summary": "Compute the same recurrence either by recording answers on the way down from the top, or by filling a table from the bottom up."
}
---
## Why bother?

Once you have a recurrence, you still have to decide **in what order to compute it**. Copy the recurrence straight into a recursive function and it computes the same cells again and again: the Fibonacci number fib(5) alone calls the function 15 times. There are two fixes. Keep the recursion and write answers down, or fill a table starting from the small cells. The answers are the same, but the recording order, the recursion depth and the convenience differ.

## Names first

- **Memoization (top-down)**: go down recursively from the big problem, record each answer the first time it's computed, and read it back when it's needed again.
- **Tabulation (bottom-up)**: start from the base cases and fill a table in order of small cells, with a loop.
- **Base case**: the smallest case, whose answer is known without splitting further. For Fibonacci, fib(0) = 0 and fib(1) = 1.
- **Cache hit**: reading an already recorded answer and skipping the computation. The opposite is a cache miss.
- **`functools.lru_cache`**: a Python decorator (a tool that wraps a function to add a feature) that records a function's arguments and results automatically. With `maxsize=None` it records without limit. Since Python 3.9 there's also `functools.cache`, which does the same.

Memoization is "look things up when you need them and jot them in a notebook"; tabulation is "work through the textbook from chapter 1 in order".

## Step by step

We compute the Fibonacci number fib(5), with the recurrence fib(n) = fib(n−1) + fib(n−2). At first the memo dict is empty, and the table has only the base cases, cells 0 and 1, filled.

::: sketch
```json
{"caption": "fib(5): memoization records on the way back up, tabulation fills the small cells first", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start", "add": [{"id": "sh", "type": "text", "x": 24, "y": 34, "size": 19, "tone": "mute", "label": "call stack"}, {"id": "mh", "type": "text", "x": 236, "y": 34, "size": 19, "tone": "mute", "label": "memo: recorded on the way down"}, {"id": "th", "type": "text", "x": 236, "y": 200, "size": 19, "tone": "mute", "label": "table: filled from the bottom up"}, {"id": "mb", "type": "text", "x": 236, "y": 139, "size": 18, "tone": "mute", "label": "0, 1 returned"}, {"id": "tx0", "type": "text", "x": 259, "y": 228, "size": 18, "tone": "mute", "label": "0"}, {"id": "tx1", "type": "text", "x": 323, "y": 228, "size": 18, "tone": "mute", "label": "1"}, {"id": "mx2", "type": "text", "x": 387, "y": 98, "size": 18, "tone": "mute", "label": "2"}, {"id": "tx2", "type": "text", "x": 387, "y": 228, "size": 18, "tone": "mute", "label": "2"}, {"id": "mx3", "type": "text", "x": 451, "y": 98, "size": 18, "tone": "mute", "label": "3"}, {"id": "tx3", "type": "text", "x": 451, "y": 228, "size": 18, "tone": "mute", "label": "3"}, {"id": "mx4", "type": "text", "x": 515, "y": 98, "size": 18, "tone": "mute", "label": "4"}, {"id": "tx4", "type": "text", "x": 515, "y": 228, "size": 18, "tone": "mute", "label": "4"}, {"id": "mx5", "type": "text", "x": 579, "y": 98, "size": 18, "tone": "mute", "label": "5"}, {"id": "tx5", "type": "text", "x": 579, "y": 228, "size": 18, "tone": "mute", "label": "5"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "t0", "type": "box", "x": 236, "y": 246, "w": 58, "h": 46, "size": 22, "label": "0"}, {"id": "t1", "type": "box", "x": 300, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t2", "type": "box", "x": 364, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t3", "type": "box", "x": 428, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t4", "type": "box", "x": 492, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t5", "type": "box", "x": 556, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "calls 0 · stack depth 0"}], "note": "We compute the same recurrence, fib(n) = fib(n−1) + fib(n−2), two ways. On top is the memo dict, below is the table. Only the base cases 0 and 1 are filled in the table.", "guess": {"ask": "Calling fib(5): which cell of the memo gets written first?", "choices": ["2", "5"], "answer": ["2"]}}, {"title": "All the way down", "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20}, {"id": "s2", "type": "box", "x": 24, "y": 220, "w": 150, "h": 34, "label": "fib(3)", "size": 20}, {"id": "s3", "type": "box", "x": 24, "y": 180, "w": 150, "h": 34, "label": "fib(2)", "size": 20}, {"id": "s4", "type": "box", "x": 24, "y": 140, "w": 150, "h": 34, "label": "fib(1)", "size": 20, "tone": "red"}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "calls 5 · stack depth 5"}], "note": "fib(5) calls fib(4), fib(4) calls fib(3)… all the way down. The stack is 5 deep and the memo is still empty. The top call, fib(1), is a base case and returns 1 at once.", "guess": {"ask": "When fib(2) finishes, what goes into the memo?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "record memo[2]", "remove": ["s4"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20}, {"id": "s2", "type": "box", "x": 24, "y": 220, "w": 150, "h": 34, "label": "fib(3)", "size": 20}, {"id": "s3", "type": "box", "x": 24, "y": 180, "w": 150, "h": 34, "label": "fib(2)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1", "tone": "red"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "calls 6 · stack depth 4"}], "note": "fib(2) = fib(1) + fib(0) = 1. It's computed for the first time, so we record memo[2] and step down one level of the stack.", "guess": {"ask": "Computing fib(3): how is fib(1) obtained?", "choices": ["recomputed", "read from memo"], "answer": ["recomputed"]}}, {"title": "record memo[3]", "remove": ["s3"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20}, {"id": "s2", "type": "box", "x": 24, "y": 220, "w": 150, "h": 34, "label": "fib(3)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2", "tone": "red"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "calls 7 · stack depth 3"}], "note": "fib(3) = fib(2) + fib(1) = 2. It's computed for the first time, so we record memo[3] and step down one level of the stack.", "guess": {"ask": "Computing fib(4): how is fib(2) obtained?", "choices": ["recomputed", "read from memo"], "answer": ["read from memo"]}}, {"title": "record memo[4]", "remove": ["s2"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22, "label": "3", "tone": "red"}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "calls 8 · stack depth 2"}], "note": "fib(4) = fib(3) + fib(2). fib(2) is already in the memo, so it's read, not recomputed (blue cell, a cache hit). We record memo[4] = 3 and leave the stack.", "guess": {"ask": "Computing fib(5): how is fib(3) obtained?", "choices": ["recomputed", "read from memo"], "answer": ["read from memo"]}}, {"title": "record memo[5]", "remove": ["s1"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22, "label": "3"}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22, "label": "5", "tone": "red"}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "calls 9 · stack depth 1"}], "note": "fib(5) = fib(4) + fib(3). fib(3) is already in the memo, so it's read, not recomputed (blue cell, a cache hit). We record memo[5] = 5 and leave the stack. 9 calls in all (15 without the memo).", "guess": {"ask": "Filling the table instead: which cell is written first?", "choices": ["2", "5"], "answer": ["2"]}}, {"title": "table cells 2-3", "remove": ["s0"], "add": [{"id": "t0", "type": "box", "x": 236, "y": 246, "w": 58, "h": 46, "size": 22, "label": "0"}, {"id": "t1", "type": "box", "x": 300, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t2", "type": "box", "x": 364, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1", "tone": "red"}, {"id": "t3", "type": "box", "x": 428, "y": 246, "w": 58, "h": 46, "size": 22, "label": "2", "tone": "red"}, {"id": "t4", "type": "box", "x": 492, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t5", "type": "box", "x": 556, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22, "label": "3"}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22, "label": "5"}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "a loop · stack depth 0"}], "note": "Now a loop fills the small cells first. table[2] = 1 + 0 = 1, table[3] = 1 + 1 = 2. No function is called, so the stack stays empty.", "guess": {"ask": "What is table[5]?", "choices": ["3", "5", "8"], "answer": ["5"]}}, {"title": "table cells 4-5", "add": [{"id": "t0", "type": "box", "x": 236, "y": 246, "w": 58, "h": 46, "size": 22, "label": "0"}, {"id": "t1", "type": "box", "x": 300, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t2", "type": "box", "x": 364, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t3", "type": "box", "x": 428, "y": 246, "w": 58, "h": 46, "size": 22, "label": "2"}, {"id": "t4", "type": "box", "x": 492, "y": 246, "w": 58, "h": 46, "size": 22, "label": "3", "tone": "red"}, {"id": "t5", "type": "box", "x": 556, "y": 246, "w": 58, "h": 46, "size": 22, "label": "5", "tone": "red"}], "note": "table[4] = 2 + 1 = 3, table[5] = 3 + 2 = 5. Both methods filled the same cells with the same values. The memo found what it needed by going down; the table filled everything in order from the start."}]}
```
:::

On the left is memoization's call stack; the red box is the call running now. Red cells were just written; blue cells were read back instead of recomputed (cache hits).

Memoization writes on the way back from the deepest point; tabulation writes small cells first, from the start. In the end the same cells get the same values. Here are three versions side by side in code.

```python
import sys
from functools import lru_cache

calls = {"plain": 0, "memo": 0}

def fib_plain(n):                       # no record
    calls["plain"] += 1
    if n < 2:
        return n
    return fib_plain(n - 1) + fib_plain(n - 2)

memo = {}
def fib_memo(n):                        # record on the way down from the top
    calls["memo"] += 1
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
        print("  recorded:", n, "→", memo[n])
    return memo[n]

def fib_table(n):                       # fill from the bottom up
    table = [0, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        table[i] = table[i - 1] + table[i - 2]
    return table

print("no record:", fib_plain(5), "calls", calls["plain"])
print("memoization:")
print("  answer", fib_memo(5), "calls", calls["memo"])
print("tabulation:", fib_table(5))

@lru_cache(maxsize=None)
def fib_cached(n):
    return n if n < 2 else fib_cached(n - 1) + fib_cached(n - 2)

print("lru_cache:", fib_cached(5), fib_cached.cache_info())
print("recursion limit:", sys.getrecursionlimit())
try:
    fib_cached(1500)
except RecursionError:
    print("fib_cached(1500): RecursionError")
print("digits of fib(1500) from the table:", len(str(fib_table(1500)[1500])))
```

Output

```text
no record: 5 calls 15
memoization:
  recorded: 2 → 1
  recorded: 3 → 2
  recorded: 4 → 3
  recorded: 5 → 5
  answer 5 calls 9
tabulation: [0, 1, 1, 2, 3, 5]
lru_cache: 5 CacheInfo(hits=3, misses=6, maxsize=None, currsize=6)
recursion limit: 1000
fib_cached(1500): RecursionError
digits of fib(1500) from the table: 314
```

The `lru_cache` decorator records the base cases 0 and 1 as well, so it has 6 misses (0 to 5) and 3 hits. The hand-made memo dict stores only 2 and up, so its numbers differ a little.

## Why it works

1. Memoization computes **only the cells it needs**. It starts from the big problem and records only the cells actually called, which pays off when the needed states are sparse.
2. In exchange, the first descent has to go n levels deep. So a large n hits the recursion limit (fib(1500) above).
3. Tabulation is a loop, so depth is no concern and there's no function-call cost. In exchange you must decide yourself **which order guarantees the cells you read are already filled**.

## Where it breaks

- **Recursion limit**: you can raise it with `sys.setrecursionlimit`, but going too deep can crash the Python process for lack of stack. At depths in the tens of thousands, switching to tabulation is safer.
- **Memo keys**: when a state has several values, the key must include them all, as a tuple like `(i, w)`. Leave one out and you read another state's answer.
- **Functions that take a list**: the `lru_cache` decorator uses arguments as dict keys, so passing an unhashable value like a list raises `TypeError`.
- **Several test cases**: reusing a global memo dict for the next input can mix in the previous input's answers. Clear the record when the input changes.

## Compared with

:::: compare
::: col
**Memoization**

Add two lines of recording to the recursive code. Computes only the cells it needs. Deep recursion hits the limit.
:::
::: col
**Tabulation**

You choose the filling order yourself. Computes every cell. A loop, so no depth limit, and usually faster.
:::
::::

::: fold
**If you know JavaScript**

JavaScript has no standard decorator like `lru_cache`, so you keep the record yourself. Put a `Map` in an outer function and let the inner function hold on to it (a closure); the record survives after each call ends.

```javascript
function makeFib() {
  const memo = new Map();          // the record the closure holds on to
  return function fib(n) {
    if (n < 2) return n;
    if (!memo.has(n)) memo.set(n, fib(n - 1) + fib(n - 2));
    return memo.get(n);
  };
}
const fib = makeFib();
console.log(fib(5), fib(50));
```

Output

```text
5 12586269025
```
:::

## Check yourself

::: check
For fib(5), no memo means 15 calls; memoization means 9. Which of the 9 calls skipped the computation?

The fib(2) called inside fib(4), and the fib(3) called inside fib(5). Both were already in the memo and were read at once. The rest are first-time computations and the base-case calls fib(1) and fib(0).
:::

::: check
You need to compute a recurrence for n = 100,000. Memoization or tabulation, and why?

Tabulation. Memoization first needs recursion 100,000 levels deep, past the default limit of 1000, and even with a raised limit the stack is at risk.
:::

::: check
Rebuild it without looking: write the `fib_table` function again. What is the table's starting state, and what range does the loop cover?

It starts as `[0, 1]` followed by zeros, a list of length n + 1. Then i goes from 2 to n, and cell i is the sum of the two cells before it.
:::
