---
{
  "title": "Sliding window",
  "summary": "Carry a stretch of the array as a window: add what enters on one side, drop what leaves on the other, and never recount from scratch."
}
---
## Why bother?

"The length-3 run with the largest sum", "the shortest run summing to at least 12", "the longest substring without a repeated letter". All three ask about **contiguous runs**. Trying every start and end gives about N²/2 runs, and re-adding each one costs even more. But isn't the next run almost the same as this one? One element enters on one side, one leaves on the other. **Apply only that difference** and you never recount a run from scratch.

## Names first

- **Sliding window**: move a contiguous stretch (the window) along the array one cell at a time, updating its value (sum, count) using only the element that came in and the one that left.
- **Fixed-size window**: a window of set length k. Put one in on the right, take one out on the left.
- **Variable-size window**: a window whose length changes with a condition. Widen the right end one step at a time, and shrink the left end while the condition holds (or is broken).
- **Window state**: what you carry along with the window, like its sum or where each letter was last seen.

Think of the view from a train window. When the train moves one car length, one new tree appears ahead and one disappears behind. The rest of the view stays put.

## Step by step

We start with `[1, 3, 2, 5, 1, 1, 2, 3]` and a window of length 3. Add up only the first window `[1, 3, 2]` in full (sum 6); after that there is one rule. **When the window slides one cell, add the value coming in and subtract the value going out.**

::: sketch
```json
{"caption": "Sliding a window of length 3 over [1, 3, 2, 5, 1, 1, 2, 3]", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "first window", "add": [{"id": "ix0", "type": "text", "x": 83.0, "y": 82, "size": 18, "tone": "mute", "label": "0"}, {"id": "ix1", "type": "text", "x": 149.0, "y": 82, "size": 18, "tone": "mute", "label": "1"}, {"id": "ix2", "type": "text", "x": 215.0, "y": 82, "size": 18, "tone": "mute", "label": "2"}, {"id": "ix3", "type": "text", "x": 281.0, "y": 82, "size": 18, "tone": "mute", "label": "3"}, {"id": "ix4", "type": "text", "x": 347.0, "y": 82, "size": 18, "tone": "mute", "label": "4"}, {"id": "ix5", "type": "text", "x": 413.0, "y": 82, "size": 18, "tone": "mute", "label": "5"}, {"id": "ix6", "type": "text", "x": 479.0, "y": 82, "size": 18, "tone": "mute", "label": "6"}, {"id": "ix7", "type": "text", "x": 545.0, "y": 82, "size": 18, "tone": "mute", "label": "7"}, {"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a7", "type": "box", "x": 522, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "win", "type": "box", "x": 53, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "ink", "label": "window sum: 1 + 3 + 2 = 6"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "best so far: 6"}], "note": "The first window of length 3 is the only one we add up in full: 1 + 3 + 2 = 6. The best so far is 6 too.", "guess": {"ask": "Slide once more: what's the sum? (5 in, 1 out)", "choices": ["9", "10", "11"], "answer": ["10"]}}, {"title": "window 1~3", "add": [{"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "gray"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 119, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "window sum: 6 + 5 − 1 = 10"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "best so far: 10"}, {"id": "inl", "type": "text", "x": 272.0, "y": 188, "size": 19, "tone": "red", "label": "+5"}, {"id": "outl", "type": "text", "x": 74.0, "y": 188, "size": 19, "tone": "mute", "label": "−1"}], "note": "Slide one cell. Add the 5 coming in, subtract the 1 going out: 6 + 5 − 1 = 10. The best becomes ==**10**==.", "guess": {"ask": "Slide once more: what's the sum? (1 in, 3 out)", "choices": ["7", "8", "11"], "answer": ["8"]}}, {"title": "window 2~4", "add": [{"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "gray"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "gray"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 185, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "window sum: 10 + 1 − 3 = 8"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "best so far: 10"}, {"id": "inl", "type": "text", "x": 338.0, "y": 188, "size": 19, "tone": "red", "label": "+1"}, {"id": "outl", "type": "text", "x": 140.0, "y": 188, "size": 19, "tone": "mute", "label": "−3"}], "note": "Add the 1 coming in, subtract the 3 going out: 10 + 1 − 3 = 8. The middle cells are never re-added. The best stays 10."}, {"title": "window 3~5", "add": [{"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "gray"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "gray"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 251, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "window sum: 8 + 1 − 2 = 7"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "best so far: 10"}, {"id": "inl", "type": "text", "x": 404.0, "y": 188, "size": 19, "tone": "red", "label": "+1"}, {"id": "outl", "type": "text", "x": 206.0, "y": 188, "size": 19, "tone": "mute", "label": "−2"}], "note": "Add the 1 coming in, subtract the 2 going out: 8 + 1 − 2 = 7. The middle cells are never re-added. The best stays 10.", "guess": {"ask": "Slide once more: what's the sum? (2 in, 5 out)", "choices": ["3", "4", "9"], "answer": ["4"]}}, {"title": "window 4~6", "add": [{"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "gray"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "gray"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 317, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "window sum: 7 + 2 − 5 = 4"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "best so far: 10"}, {"id": "inl", "type": "text", "x": 470.0, "y": 188, "size": 19, "tone": "red", "label": "+2"}, {"id": "outl", "type": "text", "x": 272.0, "y": 188, "size": 19, "tone": "mute", "label": "−5"}], "note": "Add the 2 coming in, subtract the 5 going out: 7 + 2 − 5 = 4. The middle cells are never re-added. The best stays 10.", "guess": {"ask": "After the last window, what's the best sum?", "choices": ["6", "10", "11"], "answer": ["10"]}}, {"title": "window 5~7", "add": [{"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "gray"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "gray"}, {"id": "a7", "type": "box", "x": 522, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 383, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "window sum: 4 + 3 − 1 = 6"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "best so far: 10"}, {"id": "inl", "type": "text", "x": 536.0, "y": 188, "size": 19, "tone": "red", "label": "+3"}, {"id": "outl", "type": "text", "x": 338.0, "y": 188, "size": 19, "tone": "mute", "label": "−1"}], "note": "Add the 3 coming in, subtract the 1 going out: 4 + 3 − 1 = 6. The middle cells are never re-added. The best stays 10."}, {"title": "result", "remove": ["inl", "outl"], "add": [{"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a7", "type": "box", "x": 522, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "win", "type": "box", "x": 119, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "label": "6 windows, one add and one subtract each"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "best: 3 + 2 + 5 = 10"}], "note": "The best window is cells 1~3, sum ==**10**==. Re-adding each window costs 3 additions; fixing it as it slides costs 2 per window, O(N) overall."}]}
```
:::

The blue outline is the current window. Red is the value that just came in, gray the one that left. In the last picture, the blue cells are the window with the largest sum.

```python
a, k = [1, 3, 2, 5, 1, 1, 2, 3], 3
s = sum(a[:k])                        # first window [1, 3, 2]
best = s
for i in range(k, len(a)):
    s += a[i] - a[i - k]              # add one on the right, drop one on the left
    best = max(best, s)
print("best sum of a length-3 window:", best)
```

Output

```text
best sum of a length-3 window: 10
```

A **variable window** widens the right end one cell at a time; once the condition (sum at least 12) holds, it records the length and drops cells from the left for as long as it still holds. A **letter window** keeps, in a dict, where each letter was last seen; when a letter repeats inside the window, the left end jumps just past it.

```python
b, S = [2, 3, 1, 2, 4, 3, 7, 1], 12   # shortest run with sum >= S
best, total, left = len(b) + 1, 0, 0
for right in range(len(b)):
    total += b[right]                 # widen the window to the right
    while total >= S:                 # while it holds, try shrinking from the left
        best = min(best, right - left + 1)
        print(f"  window {b[left:right + 1]} sum {total} length {right - left + 1}")
        total -= b[left]
        left += 1
print("shortest length:", best if best <= len(b) else 0)

text = "abcabcbb"                     # longest substring without a repeated letter
last, left, longest = {}, 0, 0
for right, ch in enumerate(text):
    if ch in last and last[ch] >= left:
        left = last[ch] + 1           # pull the left end just past the repeat
    last[ch] = right
    longest = max(longest, right - left + 1)
print("longest without repeats:", longest)
```

Output

```text
  window [2, 3, 1, 2, 4] sum 12 length 5
  window [3, 1, 2, 4, 3] sum 13 length 5
  window [1, 2, 4, 3, 7] sum 17 length 5
  window [2, 4, 3, 7] sum 16 length 4
  window [4, 3, 7] sum 14 length 3
shortest length: 3
longest without repeats: 3
```

The five windows printed are the moments the condition held; the shortest is [4, 3, 7].

## Why it works

1. Two neighboring windows differ only by one element at each end. So the sum updates by adding what came in and subtracting what left.
2. A variable window never needs to move its left end back. With all-positive values, once a left end has found its nearest right end that satisfies the condition, pairing it with a farther right end only makes the window longer.
3. The right end moves N times and the left end, never moving back, at most N times. Even with the inner while loop that's at most 2N moves, so O(N).

## Where it breaks

- **Negatives break the variable window**: dropping from the left no longer guarantees a smaller sum (dropping a negative makes it bigger). Switch to prefix sums with a dict.
- **A window's max or min can't be fixed by subtraction**: a sum can be undone, but you can't tell whether the value that left was the maximum. You need a monotonic deque that keeps candidates in order.
- **When there's no answer**: decide what to return if no window ever satisfies the condition (0 above). That's why "nothing yet" starts as N+1.
- **Don't drop the `last[ch] >= left` check**: counting a letter seen outside the window (to its left) as a repeat moves the left end backward, which is wrong.

## Compared with

Two pointers that meet from both ends look for a pair; a sliding window, with both pointers moving the same way, carries **the whole stretch between them** as its state. Against prefix sums: a fixed window's sum is also `pre[i + k] - pre[i]`, but the window needs no table, just one variable.

::: fold
**If you know JavaScript**

- The code is the same: move the right end one cell at a time with a `for` loop.
- Swap the letter window's dict for a `Map`; `last.has(ch) && last.get(ch) >= left` does the same job.
- A substring is `text.slice(left, right + 1)`.
:::

## Check yourself

::: check
On `[4, 2, 7, 1, 8]`, list the sums of the length-2 windows in order and pick the largest. What do you add and subtract at each slide?

[4, 2] 6 → add 7, drop 4: [2, 7] 9 → add 1, drop 2: [7, 1] 8 → add 8, drop 7: [1, 8] 9. The largest is 9.
:::

::: check
For the longest run without repeats in "abba", why is the `last[ch] >= left` check needed? Explain it in your own words.

At the last a (position 3), a was last seen at 0, but the left end has already moved to 2 because of the b. Without the check, left = 0 + 1 pulls the left end backward and miscounts the length as 3. The answer is 2.
:::

::: check
Redo it without looking: cover the picture. When the window is [5, 1, 1] on the same sequence, what is its sum, and what do you add and subtract to reach the next window?

[5, 1, 1] sums to 7. Sliding on adds 2 and drops 5, giving 4.
:::
