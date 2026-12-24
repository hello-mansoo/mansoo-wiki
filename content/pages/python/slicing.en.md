---
{
  "title": "Slicing",
  "summary": "a[start:stop:step] cuts a stretch out of an ordered container and makes a new object from it."
}
---
## Why bother?

"Just the first three", "the last two", "reversed", "from i up to before j" turn up in problem after problem. Building a new list with a loop takes about five lines, and it is easy to be off by one at the edges. Slicing does the job in one expression. On top of that, going past the end is not an error; you simply get what exists.

## Names first

- **Index**: a position number. Counting from the front starts at 0.
- **Negative index**: a number counted from the back. The cell `a[-1]` is the last one, and the cell `a[-k]` is the same as the cell `a[len(a) - k]`.
- **Slice**: a range written `a[start:stop:step]`. It picks items from the start cell **up to just before the stop cell**, skipping by the step, and builds a **new object** from them.
- **Half-open interval**: a range that includes the start and leaves out the stop. The `range(start, stop)` function follows the same rule.
- **Shallow copy**: a copy that makes only the outer container new and shares the objects inside with the original. The form `a[:]` is exactly a shallow copy.

As a picture, a slice is a **window frame** laid on a tape measure. Put its left edge at the start mark and widen it up to just before the stop mark.

## Step by step

We take one list, `a = [10, 20, 30, 40, 50]`, and try five slices. Positions run 0 to 4 from the front and -5 to -1 from the back.

Before cutting, Python **cleans up** the start, stop and step. Empty parts get defaults (with a positive step: start 0, stop at the length), negative numbers get the length added, and values out of range are clipped into 0 to the length. A `slice(...).indices(5)` call shows the cleaned-up result.

::: sketch
```json
{"caption": "The positions a slice window picks over the list a", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "start", "add": [{"id": "c0", "type": "box", "x": 108, "y": 114, "w": 72, "h": 56, "label": "10"}, {"id": "p0", "type": "text", "x": 138, "y": 96, "label": "0", "tone": "mute", "size": 18}, {"id": "n0", "type": "text", "x": 133, "y": 194, "label": "-5", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20"}, {"id": "p1", "type": "text", "x": 222, "y": 96, "label": "1", "tone": "mute", "size": 18}, {"id": "n1", "type": "text", "x": 217, "y": 194, "label": "-4", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30"}, {"id": "p2", "type": "text", "x": 306, "y": 96, "label": "2", "tone": "mute", "size": 18}, {"id": "n2", "type": "text", "x": 301, "y": 194, "label": "-3", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40"}, {"id": "p3", "type": "text", "x": 390, "y": 96, "label": "3", "tone": "mute", "size": 18}, {"id": "n3", "type": "text", "x": 385, "y": 194, "label": "-2", "tone": "mute", "size": 18}, {"id": "c4", "type": "box", "x": 444, "y": 114, "w": 72, "h": 56, "label": "50"}, {"id": "p4", "type": "text", "x": 474, "y": 96, "label": "4", "tone": "mute", "size": 18}, {"id": "n4", "type": "text", "x": 469, "y": 194, "label": "-1", "tone": "mute", "size": 18}, {"id": "lp", "type": "text", "x": 24, "y": 96, "label": "fwd", "tone": "mute", "size": 18}, {"id": "ln", "type": "text", "x": 24, "y": 194, "label": "back", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a = [10, 20, 30, 40, 50]", "tone": "red", "size": 24}], "note": "Numbers above the cells count from the front (from 0); numbers below count from the back (from -1). A slice uses these numbers for its ==start, stop and step==.", "guess": {"ask": "How many cells does a[1:4] pick?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "a[1:4]", "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[1:4]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "cleaned → (1, 4, 1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 238, "y": 232, "x2": 302, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 322, "y": 232, "x2": 386, "y2": 232, "tone": "blue"}, {"id": "ps", "type": "text", "x": 197, "y": 270, "label": "▲start", "tone": "red", "size": 18}, {"id": "pe", "type": "text", "x": 454, "y": 270, "label": "▲stop", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [20, 30, 40]", "tone": "blue", "size": 24}], "note": "It picks from the start (**1**) up to just before the stop (**4**): cells 1, 2, 3. The stop cell ==is left out==. That is 4 - 1 = 3 cells.", "guess": {"ask": "After cleaning up a[-2:], what is the start?", "choices": ["-2", "2", "3"], "answer": ["3"]}}, {"title": "a[-2:]", "remove": ["h1"], "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20"}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30"}, {"id": "c4", "type": "box", "x": 444, "y": 114, "w": 72, "h": 56, "label": "50", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[-2:]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "cleaned → (3, 5, 1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 406, "y": 232, "x2": 470, "y2": 232, "tone": "blue"}, {"id": "ghost", "type": "box", "x": 528, "y": 114, "w": 72, "h": 56, "tone": "mute"}, {"id": "ps", "type": "text", "x": 365, "y": 270, "label": "▲start", "tone": "red", "size": 18}, {"id": "pe", "type": "text", "x": 538, "y": 270, "label": "▲stop", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [40, 50]", "tone": "blue", "size": 24}], "note": "A negative number is cleaned up first by adding the length: -2 + 5 = **3**. An empty stop becomes the length (**5**), so we get the last two cells.", "guess": {"ask": "What does a[:100] give?", "choices": ["IndexError", "all five cells"], "answer": ["all five cells"]}}, {"title": "a[:100]", "add": [{"id": "c0", "type": "box", "x": 108, "y": 114, "w": 72, "h": 56, "label": "10", "tone": "blue", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[:100]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "cleaned → (0, 5, 1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 154, "y": 232, "x2": 218, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 238, "y": 232, "x2": 302, "y2": 232, "tone": "blue"}, {"id": "h2", "type": "arrow", "x": 322, "y": 232, "x2": 386, "y2": 232, "tone": "blue"}, {"id": "h3", "type": "arrow", "x": 406, "y": 232, "x2": 470, "y2": 232, "tone": "blue"}, {"id": "ps", "type": "text", "x": 113, "y": 270, "label": "▲start", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [10, 20, 30, 40, 50]", "tone": "blue", "size": 24}], "note": "A stop (**100**) larger than the length is cut down to the length (**5**). So there is no error; you get what exists.", "guess": {"ask": "What is a[::2]?", "choices": ["[10, 30, 50]", "[20, 40]"], "answer": ["[10, 30, 50]"]}}, {"title": "a[::2]", "remove": ["h2", "h3"], "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[::2]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "cleaned → (0, 5, 2)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 154, "y": 232, "x2": 302, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 322, "y": 232, "x2": 470, "y2": 232, "tone": "blue"}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [10, 30, 50]", "tone": "blue", "size": 24}], "note": "With step **2** it starts at 0 and skips one cell each time: cells 0, 2, 4.", "guess": {"ask": "Which cell does a[::-1] pick first?", "choices": ["cell 0", "cell 4"], "answer": ["cell 4"]}}, {"title": "a[::-1]", "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[::-1]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "cleaned → (4, -1, -1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 470, "y": 232, "x2": 406, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 386, "y": 232, "x2": 322, "y2": 232, "tone": "blue"}, {"id": "h2", "type": "arrow", "x": 302, "y": 232, "x2": 238, "y2": 232, "tone": "blue"}, {"id": "h3", "type": "arrow", "x": 218, "y": 232, "x2": 154, "y2": 232, "tone": "blue"}, {"id": "ghost", "type": "box", "x": 24, "y": 114, "w": 72, "h": 56, "tone": "mute"}, {"id": "ps", "type": "text", "x": 449, "y": 270, "label": "▲start", "tone": "red", "size": 18}, {"id": "pe", "type": "text", "x": 14, "y": 270, "label": "▲before 0", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [50, 40, 30, 20, 10]", "tone": "blue", "size": 24}], "note": "With step **-1** the start is the last cell (4) and the stop is 'before cell 0'. The -1 in the cleaned result does not mean 'last cell'; it marks ==before 0==.", "guess": {"ask": "What is a[:2] + a[2:]?", "choices": ["same as a", "30 appears twice", "30 goes missing"], "answer": ["same as a"]}}, {"title": "a[:2] + a[2:]", "remove": ["norm", "h0", "h1", "h2", "h3", "ghost", "ps", "pe"], "add": [{"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30", "tone": "yellow", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40", "tone": "yellow", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 444, "y": 114, "w": 72, "h": 56, "label": "50", "tone": "yellow", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[:2] + a[2:]", "tone": "red", "size": 26}, {"id": "split", "type": "line", "x": 270, "y": 108, "x2": 270, "y2": 176, "tone": "red"}, {"id": "pk", "type": "text", "x": 281, "y": 270, "label": "▲k = 2", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "[10, 20] + [30, 40, 50] == a → True", "tone": "blue", "size": 22}], "note": "Split at the same number k: the front piece stops just before k and the back piece starts at k. Nothing overlaps and nothing is lost, so ==gluing them back gives a==."}]}
```
:::

Blue cells are the ones picked, and the blue arrows underneath show the order. The red ▲ marks are the start and stop after clean-up. The gray empty slot is a place outside the list, used only to mark the stop.

```python
a = [10, 20, 30, 40, 50]
print(a[1:4], a[-2:], a[:100], a[::2], a[::-1])
print(slice(1, 4).indices(5), slice(-2, None).indices(5),
      slice(None, 100).indices(5), slice(None, None, -1).indices(5))
print(a[:2] + a[2:] == a)
```

Output

```text
[20, 30, 40] [40, 50] [10, 20, 30, 40, 50] [10, 30, 50] [50, 40, 30, 20, 10]
(1, 4, 1) (3, 5, 1) (0, 5, 1) (4, -1, -1)
True
```

## Why it works

1. Leaving out the stop makes the **count `stop - start`**. The slice `a[1:4]` has 4 - 1 = 3 items.
2. Split at the same cell k, and `a[:k] + a[k:]` equals a. Cell k goes only into the back piece, so nothing overlaps and nothing is lost.
3. So "the first m" is `a[:m]` and "the rest" is `a[m:]`, with no +1 or -1 fix-ups. This is the same reason E. W. Dijkstra recommended counting from 0 and leaving out the end (EWD831).
4. A slice makes a **new object**, so changing the piece you cut out leaves the original alone.

## Where it breaks

- **A single index out of range is an error; a slice is fine**: reading `a[5]` raises IndexError, while the slice `a[3:100]` gives what exists.
- **A backwards negative range gives an empty list**: the slice `a[-1:-3]` has step +1, so it heads right and stops at once. To go backwards, make the step negative too, as in `a[-1:-3:-1]`.
- **A step of 0 is a ValueError**.
- **Copying costs time**: a slice copies as many cells as it cuts. Repeating an `a[1:]` slice or a `sum(a[i:j])` call inside a loop can become O(N²). O(N²) means twice the data takes four times the work.
- **Slice assignment**: the assignment `a[1:3] = [7, 7, 7]` replaces two cells with three, so the length changes. Assigning to a slice with a step needs exactly the right number of values.

```python
a = [10, 20, 30, 40, 50]
try:
    a[5]
except IndexError as e:
    print("IndexError:", e)
print(a[3:100], a[-1:-3], a[-1:-3:-1])
b = a[:]                    # only the outer list is new
b[0] = 99
print(a[0], b[0])
a[1:3] = [7, 7, 7]          # three cells where two were
print(a)
try:
    a[::2] = [1]
except ValueError as e:
    print("ValueError:", e)
```

Output

```text
IndexError: list index out of range
[40, 50] [] [50, 40]
10 99
[10, 7, 7, 7, 40, 50]
ValueError: attempt to assign sequence of size 1 to extended slice of size 3
```

The last line is the error from giving one value to a step-2 slice that covers three cells.

::: fold
**If you know JavaScript**

The `slice(start, end)` method follows the same leave-out-the-end rule and treats negatives and overshoot the same way. The differences:

- There are no negative bracket indexes. Reading `a[-1]` gives `undefined`; read the last cell with an `a.at(-1)` call.
- There is no step. Instead of `a[::-1]` you write the two steps `a.slice().reverse()`. Using only the `reverse()` method flips the original.
- There is no slice assignment syntax. The `splice` method changes the original.
- Strings work the same: Python's `"hello"[1:3]` and JavaScript's `"hello".slice(1, 3)` both give the string `"el"`.
:::

## Check yourself

::: check
For the list `a = [1, 2, 3, 4, 5, 6]`, what are the slices `a[1:5:2]`, `a[-3:]` and `a[4:1:-1]`?

`[2, 4]` (cells 1 and 3), `[4, 5, 6]` (the last three) and `[5, 4, 3]` (backwards from cell 4, stopping before cell 1).
:::

::: check
You sort scores from high to low into a list (`top`) and take the first m with the slice `top[:m]`. Why is there no error when there are fewer than m scores? Explain it in your own words.

A slice cleans up its stop by clipping it to the length. A stop bigger than the length becomes the length, so you get only the items that exist.
:::

::: check
Rebuild it without looking: draw five cells and the two rows of numbers, then draw the order and the stop mark for the slice `a[::-1]`.

The start is cell 4, the step is -1, and the stop is "before cell 0". It picks cells 4, 3, 2, 1, 0, so the result is the list `[50, 40, 30, 20, 10]`. The middle -1 in the cleaned-up `(4, -1, -1)` does not mean the last cell; it means "before cell 0".
:::
