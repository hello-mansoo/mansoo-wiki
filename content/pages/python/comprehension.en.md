---
{
  "title": "Comprehension",
  "summary": "One line that loops, filters and transforms to build a list, a dict or a set."
}
---
## Why bother?

"Make an empty list, loop over the items, check a condition, append the changed value." Those four lines show up in code everywhere. Could they be one line? A comprehension is exactly that line.

You never have to use it. But it appears in almost every solution you will read, and two places are worth writing yourself: turning one input line into a list of numbers with `[int(x) for x in input().split()]`, and making a 2D table whose rows are not shared with `[[0] * m for _ in range(n)]`.

## Names first

- **List comprehension**: an expression of the form `[value for name in iterable if condition]` that builds a new list. The name comes from set-builder notation in mathematics, which writes "what to collect" first, as in {2x | x ∈ A, x > 0}.
- **Dict and set comprehensions**: the brace forms `{k: v for …}` and `{x for …}`.
- **Generator expression**: the parenthesised form `(value for …)`. It builds no list and hands out values one at a time.
- **Conditional expression**: an expression of the form `A if condition else B`. It is A when the condition is true and B otherwise.

As a picture, a comprehension is a **funnel with a sieve**. Items drop in one at a time from the top; only those that pass the sieve (the if) get reshaped (the value) and fall into the bowl below.

## Step by step

From `a = [3, -1, 4, 0, 5]` we keep the positive numbers and double them. Read the comprehension `[x * 2 for x in a if x > 0]` as "collect this value, for each x in a, only when x > 0". The result starts as an empty list.

::: sketch
```json
{"caption": "A comprehension filling a new list as it looks at one item at a time", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "start", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "[x * 2 for x in a if x > 0]", "size": 22}, {"id": "la", "type": "text", "x": 24, "y": 100, "label": "a", "tone": "mute", "size": 20}, {"id": "lr", "type": "text", "x": 24, "y": 342, "label": "out", "tone": "mute", "size": 20}, {"id": "s0", "type": "box", "x": 100, "y": 76, "w": 64, "h": 48, "label": "3", "tone": "ink"}, {"id": "s1", "type": "box", "x": 184, "y": 76, "w": 64, "h": 48, "label": "-1", "tone": "ink"}, {"id": "s2", "type": "box", "x": 268, "y": 76, "w": 64, "h": 48, "label": "4", "tone": "ink"}, {"id": "s3", "type": "box", "x": 352, "y": 76, "w": 64, "h": 48, "label": "0", "tone": "ink"}, {"id": "s4", "type": "box", "x": 436, "y": 76, "w": 64, "h": 48, "label": "5", "tone": "ink"}, {"id": "empty", "type": "text", "x": 108, "y": 342, "label": "[ ]", "tone": "mute", "size": 22}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if x > 0 ?"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "x * 2"}], "note": "The five items of a come out one at a time from the left. For each, the ==filter (if)== is checked first; if it passes, the ==value (x * 2)== is computed and added to the end of the result. The result starts as an empty list.", "guess": {"ask": "When x = 3, what is added to the result?", "choices": ["3", "6", "nothing"], "answer": ["6"]}}, {"title": "x = 3", "remove": ["empty"], "add": [{"id": "s0", "type": "box", "x": 100, "y": 76, "w": 64, "h": 48, "label": "3", "tone": "red"}, {"id": "r0", "type": "box", "x": 100, "y": 318, "w": 64, "h": 48, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "down", "type": "arrow", "x": 132, "y": 130, "x2": 132, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 3 > 0 → True", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "3 * 2 = 6", "tone": "blue"}, {"id": "right", "type": "arrow", "x": 348, "y": 221, "x2": 392, "y2": 221, "tone": "blue"}, {"id": "drop", "type": "arrow", "x": 440, "y": 252, "x2": 138, "y2": 310, "tone": "blue"}], "note": "x = **3**. 3 > 0 is True, so it passes and 3 * 2 = 6 is added.", "guess": {"ask": "When x = -1, what happens to the result?", "choices": ["[6, -2]", "stays [6]"], "answer": ["stays [6]"]}}, {"title": "x = -1", "remove": ["right", "drop"], "add": [{"id": "s0", "type": "box", "x": 100, "y": 76, "w": 64, "h": 48, "label": "3", "tone": "mute"}, {"id": "s1", "type": "box", "x": 184, "y": 76, "w": 64, "h": 48, "label": "-1", "tone": "red"}, {"id": "r0", "type": "box", "x": 100, "y": 318, "w": 64, "h": 48, "label": "6", "tone": "ink"}, {"id": "down", "type": "arrow", "x": 216, "y": 130, "x2": 216, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if -1 > 0 → False", "tone": "red"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "skipped", "tone": "mute"}], "note": "x = **-1**. -1 > 0 is False, so it is skipped ==without even computing the value==. The result does not change."}, {"title": "x = 4", "add": [{"id": "s1", "type": "box", "x": 184, "y": 76, "w": 64, "h": 48, "label": "-1", "tone": "mute"}, {"id": "s2", "type": "box", "x": 268, "y": 76, "w": 64, "h": 48, "label": "4", "tone": "red"}, {"id": "r1", "type": "box", "x": 184, "y": 318, "w": 64, "h": 48, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "down", "type": "arrow", "x": 300, "y": 130, "x2": 300, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 4 > 0 → True", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "4 * 2 = 8", "tone": "blue"}, {"id": "right", "type": "arrow", "x": 348, "y": 221, "x2": 392, "y2": 221, "tone": "blue"}, {"id": "drop", "type": "arrow", "x": 440, "y": 252, "x2": 222, "y2": 310, "tone": "blue"}], "note": "x = **4**. It passes, so 8 is added.", "guess": {"ask": "Does x = 0 pass?", "choices": ["it passes", "it is skipped"], "answer": ["it is skipped"]}}, {"title": "x = 0", "remove": ["right", "drop"], "add": [{"id": "s2", "type": "box", "x": 268, "y": 76, "w": 64, "h": 48, "label": "4", "tone": "mute"}, {"id": "s3", "type": "box", "x": 352, "y": 76, "w": 64, "h": 48, "label": "0", "tone": "red"}, {"id": "r1", "type": "box", "x": 184, "y": 318, "w": 64, "h": 48, "label": "8", "tone": "ink"}, {"id": "down", "type": "arrow", "x": 384, "y": 130, "x2": 310, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 0 > 0 → False", "tone": "red"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "skipped", "tone": "mute"}], "note": "x = **0**. 0 > 0 is False, so it is skipped: 0 is not positive."}, {"title": "x = 5", "add": [{"id": "s3", "type": "box", "x": 352, "y": 76, "w": 64, "h": 48, "label": "0", "tone": "mute"}, {"id": "s4", "type": "box", "x": 436, "y": 76, "w": 64, "h": 48, "label": "5", "tone": "red"}, {"id": "r2", "type": "box", "x": 268, "y": 318, "w": 64, "h": 48, "label": "10", "tone": "blue", "fill": "hachure"}, {"id": "down", "type": "arrow", "x": 468, "y": 130, "x2": 310, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 5 > 0 → True", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "5 * 2 = 10", "tone": "blue"}, {"id": "right", "type": "arrow", "x": 348, "y": 221, "x2": 392, "y2": 221, "tone": "blue"}, {"id": "drop", "type": "arrow", "x": 440, "y": 252, "x2": 306, "y2": 310, "tone": "blue"}], "note": "x = **5**. It passes, so 10 is added. No items are left.", "guess": {"ask": "How many items end up in the result?", "choices": ["2", "3", "5"], "answer": ["3"]}}, {"title": "end", "remove": ["down", "right", "drop"], "add": [{"id": "s4", "type": "box", "x": 436, "y": 76, "w": 64, "h": 48, "label": "5", "tone": "mute"}, {"id": "r0", "type": "box", "x": 100, "y": 318, "w": 64, "h": 48, "label": "6", "tone": "blue"}, {"id": "r1", "type": "box", "x": 184, "y": 318, "w": 64, "h": 48, "label": "8", "tone": "blue"}, {"id": "r2", "type": "box", "x": 268, "y": 318, "w": 64, "h": 48, "label": "10", "tone": "blue"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "3 of 5 passed", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "[6, 8, 10]", "tone": "blue"}], "note": "Three of the five remain. An if at the end is ==a filter that shrinks the count==. Written as a four-line for loop, the result is the same [6, 8, 10]."}]}
```
:::

The red cell is the item just taken; faded cells were seen already. The left middle box is the filter, the right one is the value, and a blue cell is a value just added to the result.

The same job as a for loop is these four lines. The results match.

```python
a = [3, -1, 4, 0, 5]
result = []
for x in a:
    if x > 0:
        result.append(x * 2)
print(result)
print([x * 2 for x in a if x > 0])
```

Output

```text
[6, 8, 10]
[6, 8, 10]
```

Here are several shapes at once. With two `for` clauses, write **the outer loop first**, on the left.

```python
a = [3, -1, 4, 0, 5]
print([x if x > 0 else 0 for x in a])            # transform: if-else goes before for
print({x: x * x for x in range(4)})                # dict
print(sorted({c for c in "banana"}))               # set (no order -> sorted)
grid = [[1, 2], [3, 4]]
print([v for row in grid for v in row])            # outer for comes first
print([[r * 10 + c for c in range(3)] for r in range(2)])
```

Output

```text
[3, 0, 4, 0, 5]
{0: 0, 1: 1, 2: 4, 3: 9}
['a', 'b', 'n']
[1, 2, 3, 4]
[[0, 1, 2], [10, 11, 12]]
```

## Why it works

1. **Why the value comes first**: set-builder notation writes "what you collect" first, so the reader sees the shape of the result before anything else.
2. **A filtering if goes last; a transforming if-else goes first**: the trailing `if` clause decides whether an item goes in, so the count can shrink. A conditional expression in front only decides which value goes in, so the count stays the same.
3. **Its own scope**: since Python 3 a comprehension gets its own namespace, like a function, so its loop variable never overwrites an outside name. A plain `for` statement, by contrast, leaves its loop variable behind. From Python 3.12 the comprehension is inlined for speed instead of becoming a separate function (PEP 709), but the rule that the loop variable does not leak stays the same.

## Where it breaks

- **Too long? Use a for loop**: three or more fors and ifs piled together are hard to read. The same work as a for loop is just as correct.
- **A generator expression runs once**: after you take everything out, it is empty.
- **lambda and late binding**: a lambda made inside a comprehension reads the loop variable **when it is called**, not when it is made. By then the variable holds its last value, so every one returns 2. A default `i=i` captures the value at that moment.

```python
x = "outer"
squares = [x * x for x in range(3)]
print(x, squares)          # the comprehension's x is a different name
for y in range(3):
    pass
print(y)                   # a for statement leaves its variable behind
g = (x * x for x in range(4))
print(sum(g), sum(g))      # the second one is already empty
fs = [lambda: i for i in range(3)]
print([f() for f in fs])
fs2 = [lambda i=i: i for i in range(3)]
print([f() for f in fs2])
```

Output

```text
outer [0, 1, 4]
2
14 0
[2, 2, 2]
[0, 1, 2]
```

::: fold
**If you know JavaScript**

JavaScript has no comprehensions, so you chain methods: `a.filter(x => x > 0).map(x => x * 2)`. The result is the same, but the `filter` method builds an intermediate array and the `map` method walks it again.

- Flattening 2D data is the `flatMap` method in JavaScript and two fors in Python.
- A JavaScript `for (let i …)` loop makes a fresh i on every pass, so closures see 0, 1, 2 each. A Python comprehension has one loop variable, so they all see the last value, 2. This is where JavaScript habits go wrong.
:::

## Check yourself

::: check
What do the two expressions `[x * x for x in range(6) if x % 2 == 0]` and `[x if x % 2 else -x for x in range(4)]` give?

The first is `[0, 4, 16]` (keep the even 0, 2, 4 and square them). The second is `[0, 1, -2, 3]` (nothing is filtered; only even numbers flip sign, and -0 is 0).
:::

::: check
When building a table, why write `[[0] * 3 for _ in range(3)]` instead of `[[0] * 3] * 3`? Explain it with "what gets made fresh on each pass".

The comprehension re-evaluates the `[0] * 3` part on every pass, so each row is a new list. The outer `* 3` only builds a list that points at one existing row three times, so changing one row changes all three.
:::

::: check
Rebuild it without looking: unroll `[v for row in grid for v in row]` into two for lines. Which for is the outer one?

Put a `for v in row:` line inside `for row in grid:` and call `result.append(v)`. The for written first, on the left of the comprehension, is the outer loop.
:::
