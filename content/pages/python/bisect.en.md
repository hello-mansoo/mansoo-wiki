---
{
  "title": "bisect",
  "summary": "Find where x belongs in a sorted list by halving the range, in O(log N)."
}
---
## Why bother?

A sorted list of scores gets 100,000 questions like "how many scored under 70?" or "how many times does this score appear?". What do you do? With N scores, counting from the start for each question costs N steps each, N × 100,000 in total.

If the list is sorted, one look at the middle lets you **throw away a whole half**. Then even with a million scores, each question takes about 20 looks. The `bisect` module does this binary search in one line, with the boundaries already right.

## Names first

- **Binary search**: a way of finding things that keeps looking at the middle of a sorted range and dropping half.
- **Big-O**: notation for how work grows as the number of items N grows. O(N) grows in step with N; O(log N) grows with how many times you halve N to reach 1 (about 20 for a million).
- **`bisect_left(a, x)` function**: the **leftmost** spot where x can go into the sorted list a and keep it sorted. That number equals "how many items are smaller than x".
- **`bisect_right(a, x)` function**: the **rightmost** such spot, equal to "how many items are at most x". `bisect` is another name for it.
- **`insort(a, x)` function**: actually inserts x at that spot.
- **Invariant**: a condition that stays true on every round of a loop. Here: "everything left of lo is smaller than x, and everything from hi on is x or more".

It is like looking up a word in a paper dictionary: open the middle and fold away the half you don't need. If the dictionary weren't in alphabetical order, that wouldn't work.

## Step by step

We look for the leftmost spot to put 3 in the list `a = [1, 3, 3, 5, 8]`. At first we know nothing, so lo = 0 and hi = 5. One rule: **if the middle value is smaller than x, drop the left half (lo = mid + 1); otherwise drop the right half (hi = mid).** Stop when lo and hi meet.

::: sketch
```json
{"caption": "bisect_left narrowing down where 3 goes in a sorted list", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "start", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "bisect_left(a, 3)", "tone": "mute", "size": 22}, {"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "i0", "type": "text", "x": 107, "y": 102, "label": "0", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "i1", "type": "text", "x": 187, "y": 102, "label": "1", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "i2", "type": "text", "x": 267, "y": 102, "label": "2", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "ink", "size": 24}, {"id": "i3", "type": "text", "x": 347, "y": 102, "label": "3", "tone": "mute", "size": 18}, {"id": "c4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "ink", "size": 24}, {"id": "i4", "type": "text", "x": 427, "y": 102, "label": "4", "tone": "mute", "size": 18}, {"id": "ghost", "type": "box", "x": 480, "y": 120, "w": 64, "h": 56, "tone": "mute"}, {"id": "i5", "type": "text", "x": 507, "y": 102, "label": "5", "tone": "mute", "size": 18}, {"id": "plo", "type": "text", "x": 88, "y": 206, "label": "▲ lo", "tone": "red", "size": 20}, {"id": "phi", "type": "text", "x": 488, "y": 206, "label": "▲ hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "possible insert spots: 0 to 5", "tone": "mute", "size": 20}], "note": "We look for the ==leftmost spot== to put 3 in the sorted list `a`. The spot after the end (5) counts too. At first lo = 0 and hi = 5, so spots 0 to 5 are all candidates.", "guess": {"ask": "Which slot is the first middle, mid?", "choices": ["slot 1", "slot 2", "slot 3"], "answer": ["slot 2"]}}, {"title": "mid = 2", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "bisect_left(a, 3)", "tone": "red", "size": 22}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "red", "size": 24}, {"id": "c3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "mute", "size": 24}, {"id": "c4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "mute", "size": 24}, {"id": "phi", "type": "text", "x": 248, "y": 206, "label": "▲ hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "mid = (0 + 5) // 2 = 2", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "a[2] = 3 ≥ 3  →  hi = mid", "tone": "red", "size": 20}], "note": "The middle cell (**slot 2**) holds 3. That is not 'smaller than 3', so the answer is slot 2 or further left. Drop the right half: ==hi = 2==.", "guess": {"ask": "Which slot is the next mid?", "choices": ["slot 0", "slot 1"], "answer": ["slot 1"]}}, {"title": "mid = 1", "add": [{"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "red", "size": 24}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "mute", "size": 24}, {"id": "phi", "type": "text", "x": 168, "y": 206, "label": "▲ hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "mid = (0 + 2) // 2 = 1", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "a[1] = 3 ≥ 3  →  hi = mid", "tone": "red", "size": 20}], "note": "The middle cell (**slot 1**) also holds 3, so drop the right again: ==hi = 1==. Faded cells are known to be '3 or more'."}, {"title": "mid = 0", "remove": ["phi"], "add": [{"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "red", "size": 24}, {"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "mute", "size": 24}, {"id": "plo", "type": "text", "x": 156, "y": 206, "label": "▲ lo = hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "mid = (0 + 1) // 2 = 0", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "a[0] = 1 < 3  →  lo = mid + 1", "tone": "red", "size": 20}], "note": "The middle cell (**slot 0**) holds 1, which is smaller than 3. Everything up to slot 0 is smaller than 3, so drop the left: ==lo = 1==.", "guess": {"ask": "What does bisect_left(a, 3) return?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "answer: 1", "remove": ["go"], "add": [{"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "blue", "size": 24, "fill": "hachure"}, {"id": "bar", "type": "line", "x": 152, "y": 114, "x2": 152, "y2": 182, "tone": "red"}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "answer 1: 1 item smaller than 3", "tone": "red", "size": 22}], "note": "lo and hi have met. The answer is **1**. Blue cells are all smaller than 3 and faded cells all 3 or more; the ==boundary== between them is the answer. The unknown cells (hi - lo) went 5 → 2 → 1 → 0.", "guess": {"ask": "What does bisect_right(a, 3) return?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "bisect_right", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "bisect_left(a, 3) = 1,  bisect_right(a, 3) = 3", "tone": "red", "size": 20}, {"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "yellow", "size": 24, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "yellow", "size": 24, "fill": "hachure"}, {"id": "c3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "ink", "size": 24}, {"id": "c4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "ink", "size": 24}, {"id": "bar2", "type": "line", "x": 312, "y": 114, "x2": 312, "y2": 182, "tone": "red"}, {"id": "plo", "type": "text", "x": 140, "y": 206, "label": "▲ left", "tone": "red", "size": 20}, {"id": "phi", "type": "text", "x": 300, "y": 206, "label": "▲ right", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "number of 3s = 3 - 1 = 2", "tone": "red", "size": 22}], "note": "bisect_right gives the boundary at the ==right end== of the equal values (**3**). Between the two boundaries sit exactly the 3s, so the difference is the number of 3s (**2**).", "guess": {"ask": "After insort(a, 4), which slot holds 4?", "choices": ["slot 2", "slot 3", "slot 4"], "answer": ["slot 3"]}}, {"title": "insort(a, 4)", "remove": ["c0", "c1", "c2", "c3", "c4", "ghost", "bar", "bar2", "plo", "phi"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "insort(a, 4)", "tone": "red", "size": 22}, {"id": "n0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "n1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "n2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "n3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "4", "tone": "red", "size": 24}, {"id": "n4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "mute", "size": 24}, {"id": "sh4", "type": "arrow", "x": 358, "y": 198, "x2": 426, "y2": 198, "tone": "mute"}, {"id": "n5", "type": "box", "x": 480, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "mute", "size": 24}, {"id": "sh5", "type": "arrow", "x": 438, "y": 198, "x2": 506, "y2": 198, "tone": "mute"}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "find the spot: bisect_right(a, 4) = 3", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "insert: shift the tail one place (O(N))", "tone": "red", "size": 20}], "note": "insort finds the spot and really inserts. 4 lands in slot 3, and 5 and 8 behind it each shift one place. Finding is fast, but ==shifting is O(N)==."}]}
```
:::

The red cell is the middle we just looked at. Blue cells are known to be "smaller than x" and faded cells "x or more". The red vertical line is where x goes.

```python
from bisect import bisect_left, bisect_right, insort

def trace_left(a, x):                    # the same loop as bisect_left
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid
        print(f"mid={mid} a[mid]={a[mid]} → lo={lo} hi={hi}")
    return lo

a = [1, 3, 3, 5, 8]
print("answer", trace_left(a, 3), bisect_left(a, 3), bisect_right(a, 3))
print("number of 3s", bisect_right(a, 3) - bisect_left(a, 3))
print("from 2 to 5", bisect_right(a, 5) - bisect_left(a, 2))
print(bisect_left(a, 0), bisect_left(a, 9))
insort(a, 4)
print(a)
```

Output

```text
mid=2 a[mid]=3 → lo=0 hi=2
mid=1 a[mid]=3 → lo=0 hi=1
mid=0 a[mid]=1 → lo=1 hi=1
answer 1 1 3
number of 3s 2
from 2 to 5 3
0 5
[1, 3, 3, 4, 5, 8]
```

## Why it works

1. Every round keeps the invariant. If the middle value is smaller than x, then, because the list is sorted, everything up to mid is smaller than x, so lo can move to mid + 1. Otherwise everything from mid on is x or more, so hi moves to mid.
2. The candidate range at least halves each round, so lo and hi meet after about log₂N rounds. Where they meet is the boundary. A million items take about 20 rounds.
3. Knowing "how many are smaller than x" (left) and "how many are at most x" (right), their difference is the number of x's. In the same way, `bisect_right(a, hi) - bisect_left(a, lo)` counts the items in the range [lo, hi].

## Where it breaks

- **An unsorted list quietly gives a wrong answer.** No error at all.
- **insort is O(N).** Finding the spot is fast, but inserting has to shift the tail. The docs say so too.
- **The `key=` argument arrived in Python 3.10.** On 3.9 it raises TypeError, so build a separate list of sort values and search that. On 3.10 and later the key applies only to the list's items, not to the x you search for (per the docs). The same call returned 1 when I ran it on 3.12.
- **A descending list** won't work as is. Search a sign-flipped copy.

```python
from bisect import bisect_left
print(bisect_left([5, 1, 4], 4))       # unsorted list: a quiet wrong answer
people = [("lee", 25), ("kim", 30), ("park", 41)]
ages = [p[1] for p in people]          # 3.9: build a separate list of sort values
print(bisect_left(ages, 30))
try:
    bisect_left(people, 30, key=lambda p: p[1])
except TypeError as e:
    print("TypeError:", e)             # the key argument is 3.10+
tails = []                             # smallest ending value for each length
for x in [3, 1, 4, 1, 5, 9, 2, 6]:
    i = bisect_left(tails, x)
    if i == len(tails):
        tails.append(x)
    else:
        tails[i] = x
print("LIS length", len(tails), tails)
```

Output

```text
2
1
TypeError: 'key' is an invalid keyword argument for bisect_left()
LIS length 4 [1, 2, 5, 6]
```

The 2 on the first line is wrong: only one value, 1, is smaller than 4. The last part finds the length of the longest increasing subsequence (LIS). The list `tails` is always sorted, which is why bisect works on it. But when the loop ends, the list has **only the right length**; it may not be a real subsequence. The 2 in the result came after the 5 in the input.

::: fold
**If you know JavaScript**

JavaScript has no bisect, so you write the `trace_left` loop above yourself. `indexOf` and `findIndex` scan from the front in O(N). Computing the middle as `(lo + hi) >> 1` turns the value into a 32-bit integer, so it goes negative once the sum reaches 2³¹ (about 2.1 billion). Python's `//` has no size limit on integers.
:::

## Check yourself

::: check
Write an expression that checks in O(log N) whether x is in the sorted list a.

After `i = bisect_left(a, x)`, check `i < len(a) and a[i] == x`. bisect_left points at the first cell that is x or more, so if that cell is x, it's there. Checking the end first avoids an IndexError.
:::

::: check
In `a = [1, 3, 3, 5, 8]`, why does `bisect_right(a, 3)` return 3? Explain it with "how many items are at most x".

Three items are at most 3: 1, 3 and 3. So the rightmost spot where 3 can go and keep the list sorted is slot 3, just before the 5.
:::

::: check
Rebuild it without looking: write a table of how lo and hi change for `bisect_left([2, 4, 4, 4, 7], 4)`.

Start with lo=0, hi=5. mid=2 (value 4) gives hi=2; mid=1 (value 4) gives hi=1; mid=0 (value 2) gives lo=1. lo and hi meet, so the answer is 1.
:::
