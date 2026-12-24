---
{
  "title": "Binary search and lower bound",
  "summary": "Look at the middle of a sorted list, throw away the half that can't hold the answer, and repeat."
}
---
## Why bother?

A friend is thinking of a number from 1 to 16. How many questions do you need? Asking "Is it 1? Is it 2?" takes up to 16. Asking about the middle, "Is it bigger than 8?", cuts the candidates in half whatever the answer. 16 → 8 → 4 → 2 → 1: four questions and only one number is left.

Sorted lists raise the same kind of question all the time. Where is this value? Where is the first cell holding at least some value? How many copies of this value are there? Scanning a million cells from the front can take a million looks; halving takes 20. With 100,000 such questions, that is the difference between 100 billion looks and 2 million.

## Names first

- **Binary search**: look at the middle value of a sorted range, throw away the half where the answer can't be, and repeat.
- **Sorted**: values placed from smallest to largest. Binary search does not work without it.
- **lo, hi**: the left end (low) and right end (high) of the range of cells that could still hold the answer.
- **Middle (mid)**: the cell halfway between lo and hi: add the two cell numbers and divide by 2, dropping the remainder.
- **Invariant**: a promise that stays true on every round. It is what keeps the answer from slipping away.
- **Lower bound**: the first cell holding a value at least as big as the one you want. In Python, the `bisect_left` function gives it.
- **Upper bound**: the first cell holding a value strictly bigger. In Python, that is the `bisect_right` function.
- **Logarithm (log₂N)**: how many times you halve N to get down to 1. For 16 it is 4; for a million, about 20.
- **Big-O notation**: written O(…), it says how the running time grows as the input grows. O(log N) means doubling N adds just one more step.

Think of looking up a word in a paper dictionary. You open it in the middle, see the word must come later, and never look at the first half again. Binary search is exactly that.

## Where we start

One sorted list. Cell numbers start at 0.

| Cell | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Value | 1 | 3 | 3 | 3 | 7 | 9 | 12 | 15 |

Two questions:

1. Which cell holds the value 7?
2. Which is the first cell holding 3 or more? There are several 3s, so we want the leftmost one, not just any 3.

Nothing has been looked at yet, so every cell is a candidate.

## Step by step

The first question first. The rule: **look at the middle cell. If it holds the value you want, you're done. If the middle value is smaller, move the left end to just right of the middle; if it is bigger, move the right end to just left of the middle.** The middle cell has been checked, so it drops out.

::: sketch
```json
{"caption": "Finding 7 in eight sorted cells", "kind": "array", "algorithm": "binary-search", "values": [1, 3, 3, 3, 7, 9, 12, 15], "target": 7}
```
:::

The red mid is the middle cell being looked at; the blue lo and hi are the two ends of the candidate range. Pale gray cells are thrown away. Try other values or another target.

Now the second question. Set the target in Figure 1 to 3 and it stops right away at the first middle, cell 3, saying "found it". But cells 1 and 2 hold 3s as well. To find the leftmost one, the rule changes a little:

- The right end (hi) starts at 8, the slot just after the end. If nothing is 3 or more, we return "just past the end".
- **If the middle value is less than 3, move the left end to mid + 1; otherwise move the right end to mid.** A middle cell holding 3 or more might be the answer, so it stays.
- Stop when the two ends meet. That cell is the answer.

::: sketch
```json
{"caption": "With repeats: find the first cell holding 3 or more (lower bound)", "kind": "frames", "width": 480, "height": 230, "frames": [{"title": "start", "add": [{"id": "head", "type": "text", "x": 20, "y": 28, "label": "First cell holding 3 or more", "size": 20}, {"id": "c0", "type": "box", "x": 17, "y": 84, "w": 46, "h": 52, "label": "1", "size": 24}, {"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "c2", "type": "box", "x": 117, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "c3", "type": "box", "x": 167, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "c4", "type": "box", "x": 217, "y": 84, "w": 46, "h": 52, "label": "7", "size": 24}, {"id": "c5", "type": "box", "x": 267, "y": 84, "w": 46, "h": 52, "label": "9", "size": 24}, {"id": "c6", "type": "box", "x": 317, "y": 84, "w": 46, "h": 52, "label": "12", "size": 24}, {"id": "c7", "type": "box", "x": 367, "y": 84, "w": 46, "h": 52, "label": "15", "size": 24}, {"id": "c8", "type": "box", "x": 417, "y": 84, "w": 46, "h": 52, "label": "end", "size": 18}, {"id": "ix0", "type": "text", "x": 35, "y": 154, "label": "0", "size": 18, "tone": "mute"}, {"id": "ix1", "type": "text", "x": 85, "y": 154, "label": "1", "size": 18, "tone": "mute"}, {"id": "ix2", "type": "text", "x": 135, "y": 154, "label": "2", "size": 18, "tone": "mute"}, {"id": "ix3", "type": "text", "x": 185, "y": 154, "label": "3", "size": 18, "tone": "mute"}, {"id": "ix4", "type": "text", "x": 235, "y": 154, "label": "4", "size": 18, "tone": "mute"}, {"id": "ix5", "type": "text", "x": 285, "y": 154, "label": "5", "size": 18, "tone": "mute"}, {"id": "ix6", "type": "text", "x": 335, "y": 154, "label": "6", "size": 18, "tone": "mute"}, {"id": "ix7", "type": "text", "x": 385, "y": 154, "label": "7", "size": 18, "tone": "mute"}, {"id": "ix8", "type": "text", "x": 435, "y": 154, "label": "8", "size": 18, "tone": "mute"}, {"id": "plo0", "type": "text", "x": 30, "y": 190, "label": "lo", "size": 20, "tone": "blue"}, {"id": "phi8", "type": "text", "x": 430, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "Find the ==first cell== holding 3 or more. There might be none, so the slot after the end (**cell 8**) is a candidate too.", "guess": {"ask": "The next middle is cell 4 (7). What happens?", "choices": ["lo → 5", "hi → 4", "hi → 3"], "answer": ["hi → 4"]}}, {"title": "mid = 4", "add": [{"id": "c4", "type": "box", "x": 217, "y": 84, "w": 46, "h": 52, "label": "7", "size": 24, "tone": "red"}, {"id": "c5", "type": "box", "x": 267, "y": 84, "w": 46, "h": 52, "label": "9", "size": 24, "tone": "done"}, {"id": "c6", "type": "box", "x": 317, "y": 84, "w": 46, "h": 52, "label": "12", "size": 24, "tone": "done"}, {"id": "c7", "type": "box", "x": 367, "y": 84, "w": 46, "h": 52, "label": "15", "size": 24, "tone": "done"}, {"id": "c8", "type": "box", "x": 417, "y": 84, "w": 46, "h": 52, "label": "end", "size": 18, "tone": "done"}, {"id": "m4", "type": "text", "x": 222, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "phi4", "type": "text", "x": 230, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "The middle, **cell 4 (7)**, is 3 or more. It might be the answer, so keep it: ==hi moves to 4== and only the right side goes.", "remove": ["phi8"], "guess": {"ask": "The next middle is cell 2 (3). What happens?", "choices": ["lo → 3", "hi → 2", "hi → 1", "stop here"], "answer": ["hi → 2"]}}, {"title": "mid = 2", "add": [{"id": "c2", "type": "box", "x": 117, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "red"}, {"id": "c3", "type": "box", "x": 167, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "done"}, {"id": "c4", "type": "box", "x": 217, "y": 84, "w": 46, "h": 52, "label": "7", "size": 24, "tone": "done"}, {"id": "m2", "type": "text", "x": 122, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "phi2", "type": "text", "x": 130, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "The middle, **cell 2 (3)**, is 3 or more. Found one, but don't stop: there may be more to the left. It might be the answer, so keep it: ==hi moves to 2== and only the right side goes.", "remove": ["phi4", "m4"], "guess": {"ask": "The next middle is cell 1 (3). What happens?", "choices": ["lo → 2", "hi → 1", "hi → 0", "stop here"], "answer": ["hi → 1"]}}, {"title": "mid = 1", "add": [{"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "red"}, {"id": "c2", "type": "box", "x": 117, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "done"}, {"id": "m1", "type": "text", "x": 72, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "phi1", "type": "text", "x": 80, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "The middle, **cell 1 (3)**, is 3 or more. It might be the answer, so keep it: ==hi moves to 1== and only the right side goes.", "remove": ["phi2", "m2"], "guess": {"ask": "The next middle is cell 0 (1). What happens?", "choices": ["lo → 1", "hi → 0"], "answer": ["lo → 1"]}}, {"title": "mid = 0", "add": [{"id": "c0", "type": "box", "x": 17, "y": 84, "w": 46, "h": 52, "label": "1", "size": 24, "tone": "red"}, {"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "m0", "type": "text", "x": 22, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "pboth1", "type": "text", "x": 60, "y": 190, "label": "lo = hi", "size": 20, "tone": "blue"}], "note": "The middle, **cell 0 (1)**, is less than 3. It and everything left of it can go, so ==lo moves to 1==.", "remove": ["plo0", "phi1", "m1"], "guess": {"ask": "lo and hi are equal now. Which cell is the answer?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "they meet", "remove": ["m0"], "add": [{"id": "c0", "type": "box", "x": 17, "y": 84, "w": 46, "h": 52, "label": "1", "size": 24, "tone": "done"}, {"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "lo and hi meet at ==**cell 1**==. The first cell holding 3 or more is cell 1. 4 comparisons narrowed 9 slots to one."}]}
```
:::

This time meeting a 3 doesn't stop the search; we keep narrowing until one cell is left. The red cell is the middle being looked at, and the blue cell is the final answer.

Here is the same process in code, checked against Python's `bisect` module.

```python
from bisect import bisect_left, bisect_right

def lower_bound(a, x):              # first cell holding x or more
    lo, hi = 0, len(a)              # the answer is always somewhere from lo to hi
    while lo < hi:
        mid = (lo + hi) // 2
        print(f"  lo={lo} hi={hi} mid={mid} a[mid]={a[mid]}", end=" → ")
        if a[mid] < x:
            lo = mid + 1            # mid and everything left of it are not the answer
            print("move lo")
        else:
            hi = mid                # mid might be the answer; drop only the right side
            print("move hi")
    return lo

a = [1, 3, 3, 3, 7, 9, 12, 15]
print("lower_bound(3) =", lower_bound(a, 3))
print("bisect_left:", bisect_left(a, 3), "bisect_right:", bisect_right(a, 3))
print("how many 3s:", bisect_right(a, 3) - bisect_left(a, 3))
print("how many from 4 up to (not incl.) 10:", bisect_left(a, 10) - bisect_left(a, 4))
print("where a missing 8 would go:", bisect_left(a, 8), "| 20, bigger than all:", bisect_left(a, 20))
```

Output

```text
  lo=0 hi=8 mid=4 a[mid]=7 → move hi
  lo=0 hi=4 mid=2 a[mid]=3 → move hi
  lo=0 hi=2 mid=1 a[mid]=3 → move hi
  lo=0 hi=1 mid=0 a[mid]=1 → move lo
lower_bound(3) = 1
bisect_left: 1 bisect_right: 4
how many 3s: 3
how many from 4 up to (not incl.) 10: 2
where a missing 8 would go: 5 | 20, bigger than all: 8
```

## Why it works

1. **Sorting is the premise.** If the middle value is smaller than the one you want, everything to its left is smaller too, because the list is sorted. So one comparison throws away a whole half.
2. **The promise (invariant) guards the answer.** For the lower bound, on every round "everything left of the left end is smaller than the target, and the right end and everything right of it are at least the target" stays true. When the two ends meet, that spot is the boundary: the first cell holding the target or more.
3. **The two ends move differently on purpose.** If the middle value is at least the target, that cell may itself be the answer, so it stays (hi = mid). If it is smaller, it is surely not the answer, so it goes (lo = mid + 1). Swap them and you either lose the answer or loop forever.
4. **The count is a logarithm.** The candidates at least halve every round, so N cells take at most ⌈log₂(N+1)⌉ rounds, where ⌈ ⌉ means round up. Figure 2 takes 4 for 8 cells (9 slots counting the one past the end); a million cells take 20, a billion take 30.

::: why
Binary search is less "a way to find a value" than "a way to find the boundary where true/false flips exactly once". Here, "does this cell hold 3 or more?" goes false, false … true, true along the cell numbers, flipping just once.
:::

## Where it breaks

- **An unsorted list**: you get a wrong answer with no error. Sort first; sorting costs O(N log N) once.
- **The value isn't there**: the lower bound returns "where it would go". Check whether it is really there with the condition `i < len(a) and a[i] == x`. If the target is bigger than everything, you get `len(a)`, and reading that cell without the check raises IndexError.
- **Repeated values**: the `bisect_left` function gives the leftmost copy; the `bisect_right` function gives the slot just after the rightmost copy. The count is their difference.
- **Endless loops**: when looking for "the largest value that passes", writing `lo = mid` can stall. When the ends are 1 apart, the middle keeps landing on the left end. Round the middle up instead, as in `(lo + hi + 1) // 2`.
- **Inserting is slow**: the `insort` function finds the spot in O(log N), but slotting the value in shifts every later cell, so it is O(N).

## Compared with

:::: compare
::: col
**One at a time from the front (linear search)**

No sorting needed, but N cells can take N looks. For one or two lookups, this is simpler.
:::
::: col
**From the middle (binary search)**

Needs a sorted list, but log₂N looks are enough. The more often you search the same list, the more it pays.
:::
::::

If all you want to know is "is it there?", a hash table such as a set is faster, O(1) on average. But a hash table scatters values with no order, so it can't answer "what is the smallest value bigger than 8?". Binary search shines on questions about order: where something goes, or how many there are.

::: fold
**If you know JavaScript**

JavaScript has nothing like `bisect` built in, so you write the lower bound yourself. You'll often see the middle written as `(lo + hi) >> 1`. The `>>` operator converts to a 32-bit integer first, so it breaks once the sum reaches 2³¹.

```javascript
const lo = 2 ** 31 - 10;
const hi = 2 ** 31 + 10;
console.log((lo + hi) >> 1);
console.log(Math.floor((lo + hi) / 2));
```

Output

```text
0
2147483648
```

Array indexes rarely get that big, but searching over an answer range in the billions (parametric search) really hits it. Python integers have no size limit, so `(lo + hi) // 2` is safe.
:::

## Check yourself

::: check
Set the target in Figure 1 to 8. What happens? Guess first, then check with the picture. Which cell does the left end (lo) stop at?

The candidates run out and it ends with "not there". The left end sits at cell 5, which is where 8 would go. Calling `bisect_left(a, 8)` returns 5 too.
:::

::: check
On the same list, what does `bisect_left(a, 10)` return, and which middle cells does it look at, in order?

Cell 4 (7 < 10, left end → 5), cell 6 (12 ≥ 10, right end → 6), cell 5 (9 < 10, left end → 6). The answer is 6: the 12 in cell 6 is the first value of 10 or more.
:::

::: check
What breaks if you write `hi = mid - 1` instead of `hi = mid`? Think about searching the list above for 3.

When the middle value is 3 or more, that cell might be the answer, but it gets thrown away. After cell 4 (7) the right end becomes 3; after cell 1 (3) it becomes 0. The answer comes out as 0 instead of 1.
:::

::: check
Without looking, write `lower_bound` again and state its promise (invariant) in one sentence.

Start with `lo, hi = 0, len(a)` and look at the middle while `lo < hi`. If the middle value is smaller, `lo = mid + 1`; otherwise `hi = mid`. The promise: everything left of the left end is smaller than the target, and the right end and everything right of it are at least the target.
:::
