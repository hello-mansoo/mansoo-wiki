---
{
  "title": "Time complexity · Big-O notation",
  "summary": "Read how the amount of work grows as the input grows, and estimate the running time before you run anything."
}
---
## Why bother?

Your code finished the sample input in 0.01 seconds. So why does the grader say "time limit exceeded"?

The hidden tests include **the largest input** the limits allow, and it usually has to finish in 1–2 seconds. Code that is instant on 5 words can take minutes on 100,000 words.

You can't build and run the largest input every time. You need a way to **just read the code** and judge "how much more work does it do when the input grows?" That tool is time complexity, and the short way to write the shape of the growth is Big-O notation.

## Names first

- **Time complexity**: how many basic steps (one comparison, one addition, reading one cell) a program takes, as a function of the input size.
- **Input size (N)**: a number for how big the problem is, such as the number of elements or words. We usually call it N.
- **Big-O notation**: writes down only the **shape** of how the step count grows with N. Exactly 3N + 5 steps is written O(N), read "oh of N". The formal definition: for large enough N, some constant times the function sits on top of the real count. That's why it's called an upper bound.
- **N² (N squared)**: N times N. If N is 4, it's 16.
- **log N (log of N)**: how many times you can halve N before you reach 1. For 16: 16 → 8 → 4 → 2 → 1, four times.
- **Worst case**: among inputs of the same size, the one that takes longest. Hidden tests include such inputs, so we usually count the worst case.
- **Average O(1)**: usually done in one step, but now and then it takes longer (hash collisions).

Picture a class of N students. Calling one name takes one step however many there are (O(1)). Taking attendance takes N steps (O(N)). If everyone shakes hands with everyone else, that's N × (N − 1) ÷ 2 handshakes (O(N²)). Double the class and attendance doubles, but handshakes roughly quadruple.

## Where we start

Let's count **pairs of numbers that add up to 5** in the list [3, 1, 4, 2]. The code tries every pair, and the variable `ops` counts the comparisons.

```python
def count_pairs(a, k):
    ops = 0                      # comparisons made
    cnt = 0                      # pairs found
    n = len(a)
    for i in range(n):
        for j in range(i + 1, n):
            ops += 1
            if a[i] + a[j] == k:
                cnt += 1
    return cnt, ops

print(count_pairs([3, 1, 4, 2], 5))   # (pairs found, comparisons)
```

Output

```text
(2, 6)
```

Before the call, both the comparison count and the pairs found are 0. Follow the picture below to see how they build up to (2, 6).

## Step by step

One rule. **The outer loop picks one cell at a time (i); the inner loop adds it to each cell after it.**

::: sketch
```json
{"caption": "Comparing every pair in [3, 1, 4, 2]", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "Start", "add": [{"id": "c0", "type": "box", "x": 120, "y": 56, "w": 74, "h": 60, "label": "3", "size": 28}, {"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28}, {"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28}, {"id": "c3", "type": "box", "x": 432, "y": 56, "w": 74, "h": 60, "label": "2", "size": 28}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "0 comparisons · 0 pairs found"}], "note": "We count pairs in [3, 1, 4, 2] that add up to 5. Nothing has been compared yet.", "guess": {"ask": "How many comparisons for the first cell (value 3)?", "choices": ["1", "2", "3", "4"], "answer": ["3"]}}, {"title": "i = 0", "add": [{"id": "c0", "type": "box", "x": 120, "y": 56, "w": 74, "h": 60, "label": "3", "size": 28, "tone": "red"}, {"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28, "tone": "blue"}, {"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28, "tone": "blue"}, {"id": "c3", "type": "box", "x": 432, "y": 56, "w": 74, "h": 60, "label": "2", "size": 28, "tone": "blue"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "red", "label": "3+1=4 · 3+4=7 · 3+2=5 ✓"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "3 comparisons · 1 pair found"}], "note": "i = 0 (value 3): 3 comparisons, one with each cell after it. Found **3+2 = 5**.", "guess": {"ask": "How many comparisons for the next cell (value 1)?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "i = 1", "add": [{"id": "c0", "type": "box", "x": 120, "y": 56, "w": 74, "h": 60, "label": "3", "size": 28, "tone": "gray"}, {"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28, "tone": "red"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "red", "label": "1+4=5 ✓ · 1+2=3"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "5 comparisons · 2 pairs found"}], "note": "i = 1 (value 1): 2 comparisons, one with each cell after it. Found **1+4 = 5**.", "guess": {"ask": "How many comparisons for the next cell (value 4)?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "i = 2", "add": [{"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28, "tone": "gray"}, {"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28, "tone": "red"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "red", "label": "4+2=6"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "6 comparisons · 2 pairs found"}], "note": "i = 2 (value 4): 1 comparison, one with each cell after it.", "guess": {"ask": "How many comparisons for the next cell (value 2)?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "i = 3", "add": [{"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28, "tone": "gray"}, {"id": "c3", "type": "box", "x": 432, "y": 56, "w": 74, "h": 60, "label": "2", "size": 28, "tone": "red"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "ink", "label": "nothing left after it: 0 comparisons"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "blue", "label": "6 comparisons = 3 + 2 + 1 + 0"}, {"id": "count2", "type": "text", "x": 40, "y": 296, "size": 22, "tone": "blue", "label": "2 pairs found"}], "note": "i = 3 (value 2): no cells left after it. Done. **6 comparisons** in all, the same as 4 × 3 ÷ 2."}]}
```
:::

Red is the cell just picked (i), blue cells are its partners this round, and gray cells are finished. One fewer cell is left after each pick, so there are 3 + 2 + 1 + 0 = 6 comparisons.

Now change only the list length (N). Counting the same way, the work grows like this.

::: sketch
```json
{"caption": "How four kinds of work grow as the input doubles", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "N = 4", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "ink", "label": "Input size N = 4"}, {"id": "o90", "type": "text", "x": 24, "y": 77, "size": 20, "label": "O(1)"}, {"id": "d90", "type": "text", "x": 24, "y": 104, "size": 18, "tone": "mute", "label": "read one cell"}, {"id": "o158", "type": "text", "x": 24, "y": 145, "size": 20, "label": "O(log N)"}, {"id": "d158", "type": "text", "x": 24, "y": 172, "size": 18, "tone": "mute", "label": "halve each time"}, {"id": "o226", "type": "text", "x": 24, "y": 213, "size": 20, "label": "O(N)"}, {"id": "d226", "type": "text", "x": 24, "y": 240, "size": 18, "tone": "mute", "label": "look at each"}, {"id": "o294", "type": "text", "x": 24, "y": 281, "size": 20, "label": "O(N²)"}, {"id": "d294", "type": "text", "x": 24, "y": 308, "size": 18, "tone": "mute", "label": "compare all pairs"}, {"id": "bar90", "type": "box", "x": 200, "y": 76, "w": 4, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n90", "type": "text", "x": 214, "y": 90, "label": "1"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 6, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 216, "y": 158, "label": "2"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 11, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 221, "y": 226, "label": "4"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 17, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 227, "y": 294, "label": "6"}], "note": "Work counts at N = 4: 1, 2, 4 and 6. Every picture uses the same scale.", "guess": {"ask": "If N doubles to 8, how many all-pairs comparisons?", "choices": ["12", "16", "28", "64"], "answer": ["28"]}}, {"title": "N = 8", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "Input size N = 8"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 8, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 218, "y": 158, "label": "3"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 22, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 232, "y": 226, "label": "8"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 78, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 288, "y": 294, "label": "28"}], "note": "N doubled, 4 → 8. Look-at-each 4 → 8 (2×), halving 2 → 3 (**one more**), all pairs 6 → 28 (**about 4.7×**).", "guess": {"ask": "At N = 16, how many halvings?", "choices": ["3", "4", "8", "16"], "answer": ["4"]}}, {"title": "N = 16", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "Input size N = 16"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 11, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 221, "y": 158, "label": "4"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 45, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 255, "y": 226, "label": "16"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 336, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 546, "y": 294, "label": "120"}], "note": "N doubled, 8 → 16. Look-at-each 8 → 16 (2×), halving 3 → 4 (**one more**), all pairs 28 → 120 (**about 4.3×**).", "guess": {"ask": "At N = 32, does the all-pairs bar still fit?", "choices": ["yes", "no, it runs off"], "answer": ["no, it runs off"]}}, {"title": "N = 32", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "Input size N = 32"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 14, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 224, "y": 158, "label": "5"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 90, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 300, "y": 226, "label": "32"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 340, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 550, "y": 294, "label": "496", "tone": "red"}], "note": "N doubled, 16 → 32. Look-at-each 16 → 32 (2×), halving 4 → 5 (**one more**), all pairs 120 → 496 (**about 4.1×**). The bigger N gets, the closer this is to 4×. The bar runs off the picture (1,389 px on this scale)."}, {"title": "Real size", "remove": ["bar90", "n90", "bar158", "n158", "bar226", "n226", "bar294", "n294"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "Input size N = 100,000"}, {"id": "big90", "type": "text", "x": 200, "y": 90, "size": 24, "tone": "blue", "label": "1"}, {"id": "big158", "type": "text", "x": 200, "y": 158, "size": 24, "tone": "blue", "label": "17"}, {"id": "big226", "type": "text", "x": 200, "y": 226, "size": 24, "tone": "blue", "label": "100,000"}, {"id": "big294", "type": "text", "x": 200, "y": 294, "size": 24, "tone": "red", "label": "4,999,950,000"}], "note": "At N = 100,000, all pairs means **4,999,950,000 comparisons**. At roughly 20 million simple steps a second that is 250 s, over 4 minutes."}]}
```
:::

Bar length is the amount of work, and every picture uses the same scale. Watch which bars grow, and by how much, each time the input doubles. A red bar has run off the picture.

As in the last picture, at N = 100,000 comparing all pairs takes about 5 billion steps. If Python does roughly 20 million simple steps a second (it depends on the machine), that's over 4 minutes. Asking a set once per element whether its partner (5 − x) has been seen takes 100,000 steps: done in a blink.

## Why it works

1. The exact count (like 3N + 5) depends on the language, the machine and how the code is written. But "when N doubles, how many times more work?" depends only on the code's structure.
2. As N grows, a difference in shape (N versus N², a factor of 100,000) dwarfs a constant factor (3×). So we drop constants and small terms and keep only the shape.
3. Four rules for counting from code:
   - **Steps in sequence add up**, and only the biggest term stays. O(N) followed by O(N log N) is O(N log N).
   - **Constant factors drop.** Scanning a list twice is 2N steps, still O(N).
   - **Nesting multiplies.** N steps inside a loop of N is O(N²). Even if the inner loop runs half as often, N²/2 is still O(N²).
   - **A function called inside a loop multiplies too.** A one-line `x in some_list` check scans the list, so it's O(N).
4. log N means "how many halvings until you reach 1". Anything that shrinks by a fixed ratio each step has a log shape, whether it halves or divides by 10.

```python
def halvings(n):
    count = 0
    while n > 1:
        n = (n + 1) // 2   # halve it (if odd, the bigger half is left: the bad case)
        count += 1
    return count

for n in [16, 1000, 100_000, 1_000_000, 10**9]:
    print(f"N = {n:>13,}: halved {halvings(n):>2} times")
```

Output

```text
N =            16: halved  4 times
N =         1,000: halved 10 times
N =       100,000: halved 17 times
N =     1,000,000: halved 20 times
N = 1,000,000,000: halved 30 times
```

Even a billion elements need only 30 halvings. That's why binary search is fast.

::: why
Big-O classes come down to one question: when N doubles, how many times longer does it take? Same time: O(1). One more step: O(log N). Twice: O(N). A bit more than twice: O(N log N). Four times: O(N²). And if the shape is 2 multiplied by itself N times (O(2ᴺ)), adding just one to N doubles the time.
:::

## Where it breaks

- **Same Big-O, different real time.** The built-in `sum(a)` is written in C, so it's faster than a Python for loop doing the same O(N) work. On this machine, with a million elements, it was about 5 times faster. For small N, an O(N²) insertion sort can even beat an O(N log N) sort.
- **Average and worst case can differ.** A hash lookup is O(1) on average, but O(N) if all the keys land in one slot. Quicksort is O(N log N) on average and O(N²) at worst.
- **Some one-liners are secretly O(N).** A list's `pop(0)` and `insert(0, x)`, slicing `a[i:]`, and building a string with `+=` all touch every element. Inside a loop they make the whole thing O(N²).
- **Input and output cost time too.** With hundreds of thousands of lines, even an O(N) solution pays a lot for calling `input()` once per line.
- **Two inputs, two letters.** Binary search once per query, for Q queries, is O(N log N + Q log N): keep N and Q separate.

## Compared with

:::: compare
::: col
**Checking with a list: O(N²)**

```python
seen = []
for x in a:
    if x not in seen:   # scans the list from the start
        seen.append(x)
```

The one line `x not in seen` scans the list every time. It sits inside a loop of N, so multiply: O(N²).
:::
::: col
**Checking with a set: O(N)**

```python
seen = set()
for x in a:
    if x not in seen:   # found in one step on average
        seen.add(x)
```

A set uses hashing to jump straight to the right slot, O(1) on average. N rounds of that is O(N).
:::
::::

The two snippets look almost the same, yet swapping one data structure turned N² into N. That's why you always ask "how much work does this one line really do?"

::: fold
**If you know JavaScript**

Big-O is a shape, not a language feature. JavaScript's `Set` is also O(1) on average, so the code below is O(N). Make `seen` an array and check it with `includes`, and it becomes O(N²).

```javascript
const seen = new Set();
for (const x of [3, 1, 3, 2, 1]) {
  if (!seen.has(x)) seen.add(x);   // O(1) on average
}
console.log([...seen]);
```

Output

```text
[ 3, 1, 2 ]
```

What differs is the constant. A JIT engine like V8 compiles hot loops to machine code and runs them much faster than CPython. So the same O(N²) solution sometimes passes in JavaScript and times out in Python.
:::

## Check yourself

::: check
If N doubles from 1,000 to 2,000, how many times more all-pairs comparisons are there? Guess first, then work it out with N × (N − 1) ÷ 2.

From 499,500 to 1,999,000, about 4 times. The shape is N², so doubling the input quadruples the work. Looking at each element once would have gone from 1,000 to 2,000, just double.
:::

::: check
Why is the loop `while n > 0: n //= 10` O(log N), even though it divides by 10 rather than 2? Explain it in your own words.

Because n shrinks by a fixed ratio each time. The ratio only changes the base of the logarithm, and logs with different bases differ by a constant factor, which Big-O ignores. Even for a billion it takes just 10 rounds.
:::

::: check
Without looking: you sort once, then call the binary search `bisect_left` once for each of Q queries. What's the total complexity?

O(N log N + Q log N). The O(N log N) sort happens once, so it adds; the O(log N) search sits inside a loop of Q, so it multiplies.
:::
