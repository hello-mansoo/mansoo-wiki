---
{
  "title": "Two pointers",
  "summary": "Move two positions in one direction only, and work that looks at every pair, O(N²), shrinks to O(N)."
}
---
## Why bother?

"Find every pair of numbers in this sorted list that adds up to 9." Checking every pair is N(N−1)/2 checks, about 5 billion for N = 100,000. But in a sorted list one comparison can rule out many pairs at once. If the smallest number plus the largest is already too big, the largest is too big with anyone, right? Drop it and move on. When **two positions only ever move one way**, the whole job is O(N).

## Names first

- **Pointer**: here, an integer variable holding a cell number of the array. Not a memory address.
- **Two pointers**: keep two such variables and, depending on a condition, move just one of them forward (or toward the other).
- **Meeting from both ends**: the left position (lo) starts at the far left, the right position (hi) at the far right, and they move toward the middle. Used for pair sums and in-place partitioning.
- **Moving the same way**: both positions go left to right. Used to merge two sorted lists and for sliding windows.
- **In-place partition**: gathering the elements that meet a condition on one side of a list by swapping cells inside it, without a new list.

Picture two people at the ends of a tug-of-war rope walking toward the middle. Neither ever steps back.

## Step by step

In the sorted `b = [1, 2, 4, 5, 7, 11]`, find pairs adding up to 9. lo starts at cell 0 (value 1), hi at cell 5 (value 11). Three rules: **if the sum hits the target, record it and move both inward; if it's too small, move lo right; if it's too big, move hi left.**

::: sketch
```json
{"caption": "Finding two numbers that add up to 9 in the sorted [1, 2, 4, 5, 7, 11]", "kind": "array", "algorithm": "two-pointers", "values": [1, 2, 4, 5, 7, 11], "target": 9}
```
:::

L is lo and R is hi. Gray cells are values already ruled out. The picture stops at the first pair; the code below runs to the end and finds them all. Try other values and targets.

```python
b = [1, 2, 4, 5, 7, 11]              # already sorted
target = 9
lo, hi = 0, len(b) - 1
pairs = []
while lo < hi:
    s = b[lo] + b[hi]
    print(f"lo={lo}({b[lo]}) hi={hi}({b[hi]}) sum {s}")
    if s == target:
        pairs.append((b[lo], b[hi]))
        lo += 1
        hi -= 1
    elif s < target:
        lo += 1                       # to grow the sum, move the small side right
    else:
        hi -= 1                       # to shrink it, move the big side left
print(pairs)
```

Output

```text
lo=0(1) hi=5(11) sum 12
lo=0(1) hi=4(7) sum 8
lo=1(2) hi=4(7) sum 9
lo=2(4) hi=3(5) sum 9
[(2, 7), (4, 5)]
```

Four comparisons settled all 15 pairs (6 × 5 ÷ 2). The first (1 + 11 = 12) ruled out all 5 pairs containing 11, and the second (1 + 7 = 8) every pair containing 1.

### Partitioning from both ends: 1s in front, 0s behind

The same meeting-from-both-ends idea splits a list in two, in place. Take `[0, 1, 1, 0, 1, 0, 0, 1]` and send every 1 to the front and every 0 to the back. The rule: **if lo holds a 1, move only lo right; if hi holds a 0, move only hi left; if both are on the wrong side (0 at lo, 1 at hi), swap them and move both inward.**

::: sketch
```json
{"caption": "Walking in from both ends to put 1s before 0s, in place", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "Start", "add": [{"id": "a0", "type": "box", "x": 60, "y": 92, "w": 56, "h": 52, "label": "0"}, {"id": "a1", "type": "box", "x": 126, "y": 92, "w": 56, "h": 52, "label": "1"}, {"id": "a2", "type": "box", "x": 192, "y": 92, "w": 56, "h": 52, "label": "1"}, {"id": "a3", "type": "box", "x": 258, "y": 92, "w": 56, "h": 52, "label": "0"}, {"id": "a4", "type": "box", "x": 324, "y": 92, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 92, "w": 56, "h": 52, "label": "0"}, {"id": "a6", "type": "box", "x": 456, "y": 92, "w": 56, "h": 52, "label": "0"}, {"id": "a7", "type": "box", "x": 522, "y": 92, "w": 56, "h": 52, "label": "1"}, {"id": "plo", "type": "arrow", "x": 88.0, "y": 190, "x2": 88.0, "y2": 152, "tone": "blue"}, {"id": "tlo", "type": "text", "x": 78.0, "y": 206, "size": 20, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "arrow", "x": 550.0, "y": 190, "x2": 550.0, "y2": 152, "tone": "red"}, {"id": "thi", "type": "text", "x": 540.0, "y": 206, "size": 20, "tone": "red", "label": "hi"}, {"id": "ix0", "type": "text", "x": 83.0, "y": 72, "size": 18, "tone": "mute", "label": "0"}, {"id": "ix1", "type": "text", "x": 149.0, "y": 72, "size": 18, "tone": "mute", "label": "1"}, {"id": "ix2", "type": "text", "x": 215.0, "y": 72, "size": 18, "tone": "mute", "label": "2"}, {"id": "ix3", "type": "text", "x": 281.0, "y": 72, "size": 18, "tone": "mute", "label": "3"}, {"id": "ix4", "type": "text", "x": 347.0, "y": 72, "size": 18, "tone": "mute", "label": "4"}, {"id": "ix5", "type": "text", "x": 413.0, "y": 72, "size": 18, "tone": "mute", "label": "5"}, {"id": "ix6", "type": "text", "x": 479.0, "y": 72, "size": 18, "tone": "mute", "label": "6"}, {"id": "ix7", "type": "text", "x": 545.0, "y": 72, "size": 18, "tone": "mute", "label": "7"}, {"id": "msg", "type": "text", "x": 60, "y": 300, "size": 21, "tone": "ink", "label": "goal: every 1 in front, every 0 behind"}], "note": "8 cells of mixed 0s and 1s. Without making a new list, gather the 1s at the front of this one. lo starts at cell 0, hi at cell 7.", "guess": {"ask": "lo holds 0, hi holds 1. What happens next?", "choices": ["swap", "lo moves right", "hi moves left"], "answer": ["swap"]}}, {"title": "swap", "add": [{"id": "a0", "type": "box", "x": 60, "y": 92, "w": 56, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "a7", "type": "box", "x": 522, "y": 92, "w": 56, "h": 52, "label": "0", "tone": "red", "fill": "hachure"}, {"id": "plo", "type": "arrow", "x": 154.0, "y": 190, "x2": 154.0, "y2": 152, "tone": "blue"}, {"id": "tlo", "type": "text", "x": 144.0, "y": 206, "size": 20, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "arrow", "x": 484.0, "y": 190, "x2": 484.0, "y2": 152, "tone": "red"}, {"id": "thi", "type": "text", "x": 474.0, "y": 206, "size": 20, "tone": "red", "label": "hi"}, {"id": "msg", "type": "text", "x": 60, "y": 300, "size": 21, "tone": "red", "label": "a[0] = 0, a[7] = 1 → swap"}], "note": "lo holds a 0 that belongs at the back, hi holds a 1 that belongs at the front. Both are on the wrong side, so ==swap== them and move both one cell inward."}, {"title": "move lo", "add": [{"id": "a0", "type": "box", "x": 60, "y": 92, "w": 56, "h": 52, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "a1", "type": "box", "x": 126, "y": 92, "w": 56, "h": 52, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "a7", "type": "box", "x": 522, "y": 92, "w": 56, "h": 52, "label": "0", "tone": "gray"}, {"id": "plo", "type": "arrow", "x": 220.0, "y": 190, "x2": 220.0, "y2": 152, "tone": "blue"}, {"id": "tlo", "type": "text", "x": 210.0, "y": 206, "size": 20, "tone": "blue", "label": "lo"}, {"id": "msg", "type": "text", "x": 60, "y": 300, "size": 21, "tone": "ink", "label": "a[1] = 1 → already in place, move lo right"}], "note": "lo holds a 1, already on the right side. Leave it and move lo one cell right. Blue cells are the settled front of 1s.", "guess": {"ask": "lo holds 1, hi holds 0. What happens next?", "choices": ["swap", "lo moves right", "hi moves left"], "answer": ["lo moves right"]}}, {"title": "move lo", "add": [{"id": "a2", "type": "box", "x": 192, "y": 92, "w": 56, "h": 52, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "plo", "type": "arrow", "x": 286.0, "y": 190, "x2": 286.0, "y2": 152, "tone": "blue"}, {"id": "tlo", "type": "text", "x": 276.0, "y": 206, "size": 20, "tone": "blue", "label": "lo"}, {"id": "msg", "type": "text", "x": 60, "y": 300, "size": 21, "tone": "ink", "label": "a[2] = 1 → already in place, move lo right"}], "note": "lo holds a 1, already on the right side. Leave it and move lo one cell right. Blue cells are the settled front of 1s.", "guess": {"ask": "lo holds 0, hi holds 0. What happens next?", "choices": ["swap", "lo moves right", "hi moves left"], "answer": ["hi moves left"]}}, {"title": "move hi", "add": [{"id": "a6", "type": "box", "x": 456, "y": 92, "w": 56, "h": 52, "label": "0", "tone": "gray"}, {"id": "phi", "type": "arrow", "x": 418.0, "y": 190, "x2": 418.0, "y2": 152, "tone": "red"}, {"id": "thi", "type": "text", "x": 408.0, "y": 206, "size": 20, "tone": "red", "label": "hi"}, {"id": "msg", "type": "text", "x": 60, "y": 300, "size": 21, "tone": "ink", "label": "a[6] = 0 → already in place, move hi left"}], "note": "lo holds a 0 and needs a partner to swap with, but hi holds a 0 too, already at the back where it belongs. Move hi one cell left. Gray cells are the settled back of 0s.", "guess": {"ask": "lo holds 0, hi holds 0. What happens next?", "choices": ["swap", "lo moves right", "hi moves left"], "answer": ["hi moves left"]}}, {"title": "move hi", "add": [{"id": "a5", "type": "box", "x": 390, "y": 92, "w": 56, "h": 52, "label": "0", "tone": "gray"}, {"id": "phi", "type": "arrow", "x": 352.0, "y": 190, "x2": 352.0, "y2": 152, "tone": "red"}, {"id": "thi", "type": "text", "x": 342.0, "y": 206, "size": 20, "tone": "red", "label": "hi"}, {"id": "msg", "type": "text", "x": 60, "y": 300, "size": 21, "tone": "ink", "label": "a[5] = 0 → already in place, move hi left"}], "note": "lo holds a 0 and needs a partner to swap with, but hi holds a 0 too, already at the back where it belongs. Move hi one cell left. Gray cells are the settled back of 0s."}, {"title": "swap", "add": [{"id": "a3", "type": "box", "x": 258, "y": 92, "w": 56, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 324, "y": 92, "w": 56, "h": 52, "label": "0", "tone": "red", "fill": "hachure"}, {"id": "plo", "type": "arrow", "x": 352.0, "y": 190, "x2": 352.0, "y2": 152, "tone": "blue"}, {"id": "tlo", "type": "text", "x": 342.0, "y": 206, "size": 20, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "arrow", "x": 286.0, "y": 190, "x2": 286.0, "y2": 152, "tone": "red"}, {"id": "thi", "type": "text", "x": 276.0, "y": 206, "size": 20, "tone": "red", "label": "hi"}, {"id": "msg", "type": "text", "x": 60, "y": 300, "size": 21, "tone": "red", "label": "done: [1, 1, 1, 1, 0, 0, 0, 0]  (2 swaps)"}], "note": "lo holds a 0 that belongs at the back, hi holds a 1 that belongs at the front. Both are on the wrong side, so ==swap== them and move both one cell inward. Now lo (4) has passed hi (3), so it stops: 4 ones in front, 4 zeros behind."}]}
```
:::

Blue cells are the settled front of 1s, gray cells the settled back of 0s. Red marks the two cells just swapped.

```python
a = [0, 1, 1, 0, 1, 0, 0, 1]
lo, hi = 0, len(a) - 1
swaps = 0
while lo < hi:
    if a[lo] == 1:
        lo += 1                       # a 1 already at the front
    elif a[hi] == 0:
        hi -= 1                       # a 0 already at the back
    else:                             # a[lo] == 0, a[hi] == 1: both on the wrong side
        a[lo], a[hi] = a[hi], a[lo]
        swaps += 1
        lo += 1
        hi -= 1
print(a, "swaps:", swaps)
```

Output

```text
[1, 1, 1, 1, 0, 0, 0, 0] swaps: 2
```

No new list, so the extra memory is O(1); the two positions move about N cells in total, so the time is O(N). Change the condition, say "evens in front, odds behind", and it works as is. Quicksort's step that splits values smaller and larger than the pivot can be written in this same shape.

## Why it works

1. The list is sorted, so b[lo] is the smallest value left and b[hi] the largest.
2. If the sum is too big, b[hi] is too big even with the smallest value, so no pair with it can work. If it's too small, the same goes for b[lo]. Each comparison drops one whole value.
3. In the partition, "everything left of lo is 1, everything right of hi is 0" always holds, and each step grows these settled zones by at least one cell.
4. So lo only moves right, hi only moves left, and it's over in at most N−1 steps.

## Where it breaks

- **Unsorted input**: the pair search loses its reason and misses answers. Sort first (O(N log N) overall). If you need the original positions, sort (value, position) tuples.
- **Repeated values**: with `[2, 2, 2, 7, 7]`, "move both by one on a hit" undercounts pairs. Multiply the sizes of the equal-value groups instead.
- **Partitioning doesn't keep order**: swaps can shuffle the original order within each side. If order matters, split into two new lists.
- **A set works too**: if you only need pair sums, skip sorting and ask a set "have I seen 9 − x?", O(N) on average.

## Compared with

Binary-searching a partner for every element costs O(N log N). Two pointers use the fact that the partner's position only moves one way, and the log disappears. The classic same-direction case is merging two sorted lists.

```python
x, y = [1, 4, 7], [2, 3, 8, 9]        # merge two sorted lists
i = j = 0
out = []
while i < len(x) and j < len(y):
    if x[i] <= y[j]:
        out.append(x[i]); i += 1
    else:
        out.append(y[j]); j += 1
print(out + x[i:] + y[j:])
```

Output

```text
[1, 2, 3, 4, 7, 8, 9]
```

::: fold
**If you know JavaScript**

- Start the same way, with `let lo = 0, hi = b.length - 1;`. Swap with destructuring: `[a[lo], a[hi]] = [a[hi], a[lo]];`.
- Sorting a number array with plain `b.sort()` sorts as strings and breaks two pointers. Use `b.sort((p, q) => p - q)`.
:::

## Check yourself

::: check
With `b = [1, 3, 4, 6, 8, 10]` and target 11, in what order do the two positions move? You can also enter these values and the target in the picture above.

1 + 10 = 11, record (both inward) → 3 + 8 = 11, record → 4 + 6 = 10 < 11, move lo → lo = hi, done. The pairs are (1, 10) and (3, 8).
:::

::: check
For `[2, 2, 2, 7, 7]` and target 9, how many pairs are there really, and how many does the code above count? Explain the difference in your own words.

Really 3 twos × 2 sevens = 6 pairs, but the code moves each side by one per hit and counts only 2. Every member of one equal-value group pairs with every member of the other, so on a hit count both groups and multiply.
:::

::: check
Rebuild it without looking: partition `[1, 0, 0, 1, 1]` in place, 1s in front and 0s behind. How many swaps?

Cell 0 (1) is fine, so lo moves to 1. lo at 1 holds 0 and hi at 4 holds 1: swap to [1, 1, 0, 1, 0], lo 2, hi 3. lo at 2 holds 0 and hi at 3 holds 1: swap again to [1, 1, 1, 0, 0]. Two swaps.
:::
