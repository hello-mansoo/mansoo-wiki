---
{
  "title": "Choosing an algorithm by input size",
  "summary": "Plug the N limit into each complexity formula and pick, backwards, the slowest solution shape that still finishes in time."
}
---
## Why bother?

That line at the bottom of the problem, `1 ≤ N ≤ 100,000`: do you skip it? It is a hint from the problem setter. It tells you **how slow a method can be and still finish in time**.

Do this arithmetic before you think of a solution and you can cross out the methods that cannot work. The space you have to search shrinks a lot.

## Names first

- **Input constraint**: the largest value of N, M and so on stated in the problem. Assume the hidden tests include that maximum.
- **Time limit**: how long one test may run. Usually 1–2 seconds.
- **Time complexity**: the amount of work for input size N, written in Big-O. O(N²) means "10 times the N, 100 times the work". This page calls it the "shape".
- **Operation budget**: how many simple steps fit in the time limit. This page uses **about 20 million a second** for CPython as a rough figure.

It is like shopping with a budget: you hold 20 million steps and compare price tags (each shape with N plugged in), then pick something within budget.

## Step by step

One rule. **Plug the largest N into each shape, slowest first, and pick the first shape that fits in 20 million steps.** Only think about solutions of that shape or faster.

Take a problem with N ≤ 100,000 and a 1-second limit. At the start no price tag has been worked out yet.

::: sketch
```json
{"caption": "N = 100,000: comparing each shape with a 20-million-step budget, slowest first", "kind": "frames", "width": 720, "height": 360, "frames": [{"title": "Start", "add": [{"id": "l0", "type": "text", "x": 24, "y": 76.0, "label": "N!"}, {"id": "l1", "type": "text", "x": 24, "y": 126.0, "label": "2ᴺ"}, {"id": "l2", "type": "text", "x": 24, "y": 176.0, "label": "N³"}, {"id": "l3", "type": "text", "x": 24, "y": 226.0, "label": "N²"}, {"id": "l4", "type": "text", "x": 24, "y": 276.0, "label": "N log N"}, {"id": "l5", "type": "text", "x": 24, "y": 326.0, "label": "N"}, {"id": "d0", "type": "line", "x": 369, "y": 48, "x2": 369, "y2": 59}, {"id": "d1", "type": "line", "x": 369, "y": 93, "x2": 369, "y2": 109}, {"id": "d2", "type": "line", "x": 369, "y": 143, "x2": 369, "y2": 159}, {"id": "d3", "type": "line", "x": 369, "y": 193, "x2": 369, "y2": 209}, {"id": "d4", "type": "line", "x": 369, "y": 243, "x2": 369, "y2": 259}, {"id": "d5", "type": "line", "x": 369, "y": 293, "x2": 369, "y2": 309}, {"id": "d6", "type": "line", "x": 369, "y": 343, "x2": 369, "y2": 359}, {"id": "bud", "type": "text", "x": 289, "y": 30, "size": 19, "label": "budget: 20 million"}, {"id": "nn", "type": "text", "x": 24, "y": 30, "size": 19, "label": "N = 100,000"}], "note": "N = 100,000 and the time limit is 1 second, so the budget is about 20 million steps. Plug N into each shape, slowest first.", "guess": {"ask": "Does N! fit in the budget?", "choices": ["fits", "too big"], "answer": ["too big"]}}, {"title": "try N!", "add": [{"id": "b0", "type": "box", "x": 150, "y": 62, "w": 520, "h": 28, "label": "456,574 digits", "size": 18, "tone": "red", "fill": "hachure"}], "note": "N! has **456,574 digits** on its own. The bar runs far off the picture.", "guess": {"ask": "Does 2ᴺ fit in the budget?", "choices": ["fits", "too big"], "answer": ["too big"]}}, {"title": "try 2ᴺ", "add": [{"id": "b1", "type": "box", "x": 150, "y": 112, "w": 520, "h": 28, "label": "30,103 digits", "size": 18, "tone": "red", "fill": "hachure"}], "note": "2ᴺ has **30,103 digits** on its own. The bar runs far off the picture.", "guess": {"ask": "How many steps is N³? (N = 100,000)", "choices": ["10¹⁰", "10¹⁵", "10²⁰"], "answer": ["10¹⁵"]}}, {"title": "try N³", "add": [{"id": "b2", "type": "box", "x": 150, "y": 162, "w": 450, "h": 28, "label": "1,000,000,000,000,000", "size": 18, "tone": "red", "fill": "hachure"}], "note": "N³ = **1,000,000,000,000,000** steps, 50,000,000 times the budget. No good.", "guess": {"ask": "Does N² fit in the budget?", "choices": ["fits", "too big"], "answer": ["too big"]}}, {"title": "try N²", "add": [{"id": "b3", "type": "box", "x": 150, "y": 212, "w": 300, "h": 28, "label": "10,000,000,000", "size": 18, "tone": "red", "fill": "hachure"}], "note": "N² = **10,000,000,000** steps, 500 times the budget. No good.", "guess": {"ask": "Does N log N fit in the budget?", "choices": ["fits", "too big"], "answer": ["fits"]}}, {"title": "try N log N", "add": [{"id": "b4", "type": "box", "x": 150, "y": 262, "w": 187, "h": 28, "label": "1,660,964", "size": 18, "tone": "blue", "fill": "hachure"}], "note": "N log N = **1,660,964** steps. ==The first shape within budget.== This is the slowest shape you may use.", "guess": {"ask": "So what should you think of first?", "choices": ["compare every pair", "sorting", "every subset"], "answer": ["sorting"]}}, {"title": "Summary", "add": [{"id": "b5", "type": "box", "x": 150, "y": 312, "w": 150, "h": 28, "label": "100,000", "size": 18, "tone": "gray", "fill": "hachure"}, {"id": "pick", "type": "text", "x": 395, "y": 276.0, "size": 19, "tone": "blue", "label": "← sort · binary search · heap"}], "note": "The faster N fits too, of course. But what you choose by is ==the slowest shape allowed==. Start from its typical solutions: sorting, binary search, heaps."}]}
```
:::

Bar length measures the work by its number of digits (one tick = 10 times more). The dashed line is the budget, red bars are shapes over budget, and the blue bar is the first shape that fits.

Now run the same procedure for other values of N.

```python
import math

BUDGET = 20_000_000          # simple steps Python does in 1 s (rough)
shapes = [                   # slowest first
    ("N!",      lambda n: math.factorial(n) if n <= 20 else math.inf),
    ("2^N",     lambda n: 2 ** n if n <= 60 else math.inf),
    ("N^3",     lambda n: n ** 3),
    ("N^2",     lambda n: n ** 2),
    ("N log N", lambda n: n * math.log2(n)),
    ("N",       lambda n: n),
]

def slowest_ok(n):
    for name, f in shapes:
        if f(n) <= BUDGET:
            return name, round(f(n))
    return "log N", round(math.log2(n))

for n in [10, 18, 20, 200, 2_000, 4_000, 100_000, 500_000, 1_000_000, 10**9]:
    name, ops = slowest_ok(n)
    print(f"N = {n:>13,}: {name:<8} {ops:>12,} steps")
```

Output

```text
N =            10: N!          3,628,800 steps
N =            18: 2^N           262,144 steps
N =            20: 2^N         1,048,576 steps
N =           200: N^3         8,000,000 steps
N =         2,000: N^2         4,000,000 steps
N =         4,000: N^2        16,000,000 steps
N =       100,000: N log N     1,660,964 steps
N =       500,000: N log N     9,465,784 steps
N =     1,000,000: N log N    19,931,569 steps
N = 1,000,000,000: log N              30 steps
```

Pair each result with the solutions to think of. The right column says why that shape appears.

| N limit | Slowest shape | Solutions to think of | Why that shape |
|---|---|---|---|
| up to 10 | O(N!) | every ordering, backtracking | ordering everything: N × (N−1) × … |
| up to 20 | O(2ᴺ) | every subset, bitmasks | each item: take it or not |
| around 200 | O(N³) | Floyd–Warshall, interval DP | three nested loops |
| thousands | O(N²) | every pair, 2-D DP | two nested loops |
| 100k–1M | O(N log N) | sorting, binary search, heaps | one sort, or N steps of log N each |
| millions | O(N) | one pass, two pointers, prefix sums | a constant amount per item |
| 1 billion+ | O(log N), O(1) | binary search, a formula | you cannot even look at each item |

Say a problem asks you to pick the ranges with the largest sums from a sequence of length N ≤ 100,000. The table allows up to O(N log N), so you drop the nested loop over every pair of ranges and look for a solution that scans once for range sums and then sorts.

## Why it works

1. The hidden tests include the largest input. So the worst-case work is the formula with the largest N plugged in.
2. Far over budget cannot be fixed by polishing code. At N = 100,000, N² (10 billion) and N log N (about 1.66 million) differ by about 6,000 times.
3. Setters choose limits with the same arithmetic. So the limit tells you, backwards, the shape of the intended solution.

## Where it breaks

- **It is only a rough figure.** 20 million easily moves by 2–3 times depending on the machine and the work inside the loop. Near the edge (O(N²) at N = 5,000 is 25 million steps), check whether the loop body is light and whether some work can be skipped.
- **The C++ table is different.** The contest textbook (Competitive Programmer's Handbook §2.3) assumes "hundreds of millions of operations a second", so it allows O(n³) for n ≤ 500 and O(n²) for n ≤ 5000. In Python, pick one step more conservatively.
- **With several inputs, plug them all in.** For a graph use vertices and edges, plus the number of queries Q if there are any. With N ≤ 100k items and M ≤ 200k relations, scanning a group for every relation is N × M = 20 billion steps.
- **Input and output take time too.** With millions of lines, even O(N) is tight just from reading.
- **Small N does not mean an easy problem.** N ≤ 15 says "trying all 2¹⁵ = 32,768 cases is fine". Think of brute force first.

::: fold
**If you know JavaScript**

The JavaScript engine (V8) turns hot loops into machine code (JIT compilation). On this machine, a loop of 20 million additions took over a second in Python and under 0.3 s on Node v26. So for the same problem, JavaScript sits closer to the C++ table and Python uses this page's table. The procedure for choosing a shape does not depend on the language.
:::

## Check yourself

::: check
What is the slowest shape you can use for (a) N ≤ 2,000, (b) N ≤ 500,000, (c) N ≤ 18? Plug them in slowest first, as in the picture.

(a) O(N²): 2,000² = 4 million. (b) O(N log N): about 9.46 million; O(N²) would be 250 billion. (c) O(2ᴺ): 2¹⁸ = 262,144 cases, and even checking 18 items per case is 4,718,592 steps.
:::

::: check
N ≤ 10⁹ and the problem asks for "the largest x that satisfies a condition". What should come to mind?

Even O(N), looking at each value once, is a billion steps, so no. What is left is O(log N). If you can check "does x work?", parametric search finds it in about 30 tries.
:::

::: check
Rebuild it without looking: write the six shapes on paper, slowest first, plug in N = 4,000 and find the first one within 20 million.

N! and 2ᴺ are too big to count, N³ is 64 billion, and N² is 16 million. So O(N²) is allowed.
:::
