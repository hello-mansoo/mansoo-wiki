---
{
  "title": "itertools: permutations, combinations and product",
  "summary": "Tools that make permutations, combinations, products and running totals one at a time. Count how many before you run them."
}
---
## Why bother?

Pick three of four cards so that the sum is as large as possible without going over 20. How? When the number of items N is small (around 10), "try every case" is the surest answer. But building permutations and combinations by hand with recursion makes long code and invites index mistakes.

The `itertools` module builds permutations, combinations and products in one line. The number of cases explodes fast, though, so pair it with **a habit of counting how many you will make, first**.

## Names first

- **Iterator**: an object that makes one value each time you ask. `next()` gets one; when there are no more, it raises StopIteration. Every itertools function returns an iterator.
- **Permutation**: choosing r of n items where **order matters**. `permutations(a, r)` makes them; there are n!/(n-r)! of them. The exclamation mark means multiplying 1 through n (the factorial).
- **Combination**: choosing r items, ignoring order. `combinations(a, r)` makes them; there are n!/(r!(n-r)!) of them.
- **Cartesian product**: every arrangement where each position takes any item. `product(a, repeat=r)` makes them; there are n to the power r.
- **Combinations with replacement**: combinations where the same item may be picked more than once.
- **Accumulate**: running values built up from the front. The default is a running sum.

Think of an iterator as a kitchen that cooks one plate per order. It never cooks everything in advance and stacks it up.

## Step by step

Let's see what `combinations("ABCD", 2)` remembers inside and how it makes the next pair. It remembers **only two indices**. The rule follows the "roughly equivalent" code in the official docs: **looking from the right, bump the first slot that can still go up by 1, then refill every slot to its right with the very next numbers.** The 2nd slot can go up to 3 and the 1st up to 2.

::: sketch
```json
{"caption": "combinations(\"ABCD\", 2) handing out one pair per next() call", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "just created", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "c = combinations(\"ABCD\", 2)", "tone": "mute", "size": 22}, {"id": "c0", "type": "box", "x": 100, "y": 84, "w": 64, "h": 56, "label": "A", "tone": "ink", "size": 26}, {"id": "ci0", "type": "text", "x": 127, "y": 66, "label": "0", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "ink", "size": 26}, {"id": "ci1", "type": "text", "x": 211, "y": 66, "label": "1", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "ci2", "type": "text", "x": 295, "y": 66, "label": "2", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "ink", "size": 26}, {"id": "ci3", "type": "text", "x": 379, "y": 66, "label": "3", "tone": "mute", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "no pair made yet", "tone": "mute", "size": 20}, {"id": "ol", "type": "text", "x": 24, "y": 288, "label": "taken", "tone": "mute", "size": 18}], "note": "We only created the combinations iterator. ==No pair exists yet.== It makes one only when asked (a `next` call).", "guess": {"ask": "What does the first next(c) return?", "choices": ["('A', 'B')", "('A', 'C')", "all 6 pairs"], "answer": ["('A', 'B')"]}}, {"title": "AB", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "next(c)", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 100, "y": 84, "w": 64, "h": 56, "label": "A", "tone": "red", "size": 26}, {"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "red", "size": 26}, {"id": "p0", "type": "text", "x": 104, "y": 164, "label": "▲ 1st", "tone": "red", "size": 18}, {"id": "p1", "type": "text", "x": 188, "y": 164, "label": "▲ 2nd", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "remembered: indices (0, 1)", "tone": "red", "size": 20}, {"id": "o0", "type": "box", "x": 120, "y": 268, "w": 58, "h": 40, "label": "AB", "tone": "red", "size": 20}], "note": "It hands out the first pair, **AB**. All the iterator remembers is two indices, (0, 1)."}, {"title": "AC", "add": [{"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "ink", "size": 26}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "red", "size": 26}, {"id": "p1", "type": "text", "x": 272, "y": 164, "label": "▲ 2nd", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "remembered: indices (0, 2)", "tone": "red", "size": 20}, {"id": "o0", "type": "box", "x": 120, "y": 268, "w": 58, "h": 40, "label": "AB", "tone": "ink", "size": 20}, {"id": "o1", "type": "box", "x": 190, "y": 268, "w": 58, "h": 40, "label": "AC", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "2nd slot 1 → 2", "tone": "mute", "size": 19}], "note": "Looking from the right, bump the first slot that can still go up. The 2nd slot goes 1 → 2, giving **AC**."}, {"title": "AD", "add": [{"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "red", "size": 26}, {"id": "p1", "type": "text", "x": 356, "y": 164, "label": "▲ 2nd", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "remembered: indices (0, 3)", "tone": "red", "size": 20}, {"id": "o1", "type": "box", "x": 190, "y": 268, "w": 58, "h": 40, "label": "AC", "tone": "ink", "size": 20}, {"id": "o2", "type": "box", "x": 260, "y": 268, "w": 58, "h": 40, "label": "AD", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "2nd slot 2 → 3", "tone": "mute", "size": 19}], "note": "The 2nd slot goes up again, to 3: **AD**. 3 is the highest the 2nd slot can hold.", "guess": {"ask": "What comes after AD?", "choices": ["BC", "BD", "AA"], "answer": ["BC"]}}, {"title": "BC", "add": [{"id": "c0", "type": "box", "x": 100, "y": 84, "w": 64, "h": 56, "label": "A", "tone": "ink", "size": 26}, {"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "red", "size": 26}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "red", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "ink", "size": 26}, {"id": "p0", "type": "text", "x": 188, "y": 164, "label": "▲ 1st", "tone": "red", "size": 18}, {"id": "p1", "type": "text", "x": 272, "y": 164, "label": "▲ 2nd", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "remembered: indices (1, 2)", "tone": "red", "size": 20}, {"id": "o2", "type": "box", "x": 260, "y": 268, "w": 58, "h": 40, "label": "AD", "tone": "ink", "size": 20}, {"id": "o3", "type": "box", "x": 330, "y": 268, "w": 58, "h": 40, "label": "BC", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "2nd slot at max (3) → 1st slot 0 → 1, 2nd right after: 2", "tone": "mute", "size": 19}], "note": "The 2nd slot is at its max, so the ==1st slot== goes 0 → 1 and the 2nd is refilled right after it, with 2: **BC**."}, {"title": "BD", "add": [{"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "red", "size": 26}, {"id": "p1", "type": "text", "x": 356, "y": 164, "label": "▲ 2nd", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "remembered: indices (1, 3)", "tone": "red", "size": 20}, {"id": "o3", "type": "box", "x": 330, "y": 268, "w": 58, "h": 40, "label": "BC", "tone": "ink", "size": 20}, {"id": "o4", "type": "box", "x": 400, "y": 268, "w": 58, "h": 40, "label": "BD", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "2nd slot 2 → 3", "tone": "mute", "size": 19}], "note": "Only the 2nd slot goes up again: **BD**."}, {"title": "CD", "add": [{"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "ink", "size": 26}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "red", "size": 26}, {"id": "p0", "type": "text", "x": 272, "y": 164, "label": "▲ 1st", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "remembered: indices (2, 3)", "tone": "red", "size": 20}, {"id": "o4", "type": "box", "x": 400, "y": 268, "w": 58, "h": 40, "label": "BD", "tone": "ink", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 268, "w": 58, "h": 40, "label": "CD", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "2nd slot at max (3) → 1st slot 1 → 2, 2nd right after: 3", "tone": "mute", "size": 19}], "note": "The 2nd slot is at its max, so the 1st goes to 2 and the 2nd to 3: **CD**. That makes six pairs so far.", "guess": {"ask": "What if you call next(c) again now?", "choices": ["('D', 'D')", "StopIteration", "('A', 'B') again"], "answer": ["StopIteration"]}}, {"title": "done", "remove": ["p0", "p1", "rule"], "add": [{"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "ink", "size": 26}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "every slot at its max (2, 3) → done", "tone": "red", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 268, "w": 58, "h": 40, "label": "CD", "tone": "ink", "size": 20}, {"id": "stop", "type": "text", "x": 24, "y": 340, "label": "→ StopIteration (all used up)", "tone": "red", "size": 22}], "note": "Both slots are at their max (2, 3), so nothing can go up. The `next` call raises StopIteration. From now on `list(c)` is an empty list."}]}
```
:::

Red letters are the two cells picked right now. The "taken" row grows by one per `next` call. Notice that the six pairs are never made in advance.

```python
from itertools import combinations, permutations, product, accumulate
import math
c = combinations("ABCD", 2)          # nothing has been made yet
print(next(c), next(c))              # one at a time, when asked
print(list(c))                       # everything that is left
print(list(c))                       # empty once used up
print(list(permutations([1, 2, 3], 2)))
print(list(product([0, 1], repeat=3)))
print(list(accumulate([3, 1, 4, 1])), list(accumulate([3, 1, 4, 1], initial=0)))
print(math.perm(3, 2), math.comb(4, 2), 2 ** 3)
print(max(sum(t) for t in combinations([5, 8, 2, 9], 3) if sum(t) <= 20))
```

Output

```text
('A', 'B') ('A', 'C')
[('A', 'D'), ('B', 'C'), ('B', 'D'), ('C', 'D')]
[]
[(1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2)]
[(0, 0, 0), (0, 0, 1), (0, 1, 0), (0, 1, 1), (1, 0, 0), (1, 0, 1), (1, 1, 0), (1, 1, 1)]
[3, 4, 8, 9] [0, 3, 4, 8, 9]
6 6 8
19
```

The last line answers the opening question. Of the three-card sums from 5, 8, 2 and 9, the largest one at most 20 is 19 (8 + 2 + 9).

## Why it works

1. Building every case into a list first costs that much memory. Permutations of just 10 items number over 3.6 million. Making them one at a time means remembering only the current indices.
2. The rule works on **indices** only, so equal values in different cells count as different items. That is why permutations of `[1, 1, 2]` show each tuple twice.
3. The indices always move upward, so results come out in dictionary order of the input positions.

## Where it breaks

- **Case explosion**: 10! is about 3.6 million, 11! about 40 million, and 12! about 480 million. On the Mac this page was written on (Python 3.9), **just taking** all 10! permutations took 0.3–0.5 seconds (it varies per run). With real work per case, 10! is roughly the limit.
- **Repeated input**: equal values give repeated results. Filter with `set(...)` if needed.
- **One use only**: a used-up iterator is empty. To use it twice, make it again or keep a `list(...)` of it.
- **No giving up halfway**: there is nowhere to put pruning such as "stop picking once the sum is over". For that, write backtracking yourself.

```python
import math
from itertools import permutations, combinations_with_replacement
print(sum(1 for _ in permutations(range(10))), math.factorial(11), math.factorial(12))
print(list(permutations([1, 1, 2])), len(set(permutations([1, 1, 2]))))
print(list(combinations_with_replacement("AB", 2)))
```

Output

```text
3628800 39916800 479001600
[(1, 1, 2), (1, 2, 1), (1, 1, 2), (1, 2, 1), (2, 1, 1), (2, 1, 1)] 3
[('A', 'A'), ('A', 'B'), ('B', 'B')]
```

::: fold
**If you know JavaScript**

JavaScript has no itertools, so you write a recursive generator with `function*` and `yield`. Those are the same idea as Python generators. In your own recursion you can prune with one line such as `if (sum is over) return`. When no pruning is needed, Python's one itertools line is shorter, and it is written in C inside, so it is faster.
:::

## Check yourself

::: check
From 8 items, how many ways are there to pick 3 in order, and how many to pick 3 ignoring order?

Permutations: 8 × 7 × 6 = 336. Combinations: 336 ÷ 3! = 56. Check with `math.perm(8, 3)` and `math.comb(8, 3)`.
:::

::: check
Using `product([0, 1], repeat=n)` to make every "take it / leave it" choice for n items, how many cases are there for n = 20 and n = 30? Decide in your own words whether it is safe to run.

2 to the 20th is 1,048,576 (about a million), which is fine. 2 to the 30th is 1,073,741,824 (about a billion), a time limit in Python. Then think about DP or splitting the items into two halves.
:::

::: check
Rebuild it without looking: using the index rule, write the first four and the last result of `combinations(range(5), 3)`.

(0, 1, 2), (0, 1, 3), (0, 1, 4), (0, 2, 3), …, and the last is (2, 3, 4). When the right slot reaches its max (4), bump the slot to its left and refill the right with the very next numbers.
:::
