---
{
  "title": "Brute force (complete search)",
  "summary": "Build every candidate that could be the answer, one by one, and check each against the condition."
}
---
## Why bother?

What do you do when no clever rule comes to mind? Build **every** case that could be the answer, keep the best one that satisfies the condition, and you can't miss the answer. Brute force is the surest starting point, and it doubles as a checker for the fast solution you write later. The catch: with too many candidates it never finishes. So **counting the candidates first** is half of the method.

## Names first

- **Brute force (complete search)**: build every possible candidate, skipping none, and check each one.
- **Candidate**: one case that could be the answer, such as one set of three cards.
- **Search space**: all the candidates together. Its size is the amount of work.
- **Combination**: a group picked without caring about order. 3 of 5 cards gives 10 of them, written C(5, 3).
- **Permutation**: a pick where order matters. Lining up 3 of 5 cards gives 60.
- **Subset**: a group made by keeping or dropping each element. N elements have 2 multiplied by itself N times (2^N) subsets.

It's like finding the right key on a key ring by trying them all. With a small ring, that's the fastest and surest way.

## Step by step

From the 5 cards `[5, 6, 7, 8, 9]`, pick 3 so that the sum is as large as possible without going over 21. At the start the best so far is 0 and no candidate has been seen.

The rule: **build the 3-card picks one at a time; if a sum is at most 21 and beats the best so far, it becomes the best.**

::: sketch
```json
{"caption": "Checking all 10 ways to pick 3 of 5 cards, one at a time", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start", "add": [{"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "no candidate yet"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "best: 0", "size": 24}, {"id": "lim", "type": "text", "x": 30, "y": 300, "size": 20, "tone": "mute", "label": "3 of 5 cards, sum at most 21"}, {"id": "cnt", "type": "text", "x": 30, "y": 340, "size": 20, "tone": "mute", "label": "candidates C(5, 3) = 10"}], "note": "There are 10 ways to pick 3 of 5 cards. We build them one by one, smallest cards first; if a sum is at most 21 and beats the best so far, it becomes the best. The best starts at 0.", "guess": {"ask": "What is the first candidate's sum?", "choices": ["18", "21", "24"], "answer": ["18"]}}, {"title": "5 6 7", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  fits", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 6 + 7 = 18", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "best: 18", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 6 + 7 = 18 fits and beats the best, so the best becomes **18**.", "guess": {"ask": "Next candidate: 5 + 6 + 8. What is the best after it?", "choices": ["18", "19", "20"], "answer": ["19"]}}, {"title": "5 6 8", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  fits"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  fits", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 6 + 8 = 19", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "best: 19", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 6 + 8 = 19 fits and beats the best, so the best becomes **19**.", "guess": {"ask": "Next candidate: 5 + 6 + 9. What is the best after it?", "choices": ["19", "20", "21"], "answer": ["20"]}}, {"title": "5 6 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  fits"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  fits"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  fits", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 6 + 9 = 20", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "best: 20", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 6 + 9 = 20 fits and beats the best, so the best becomes **20**.", "guess": {"ask": "After the next 2 candidates, what is the best?", "choices": ["20", "21"], "answer": ["21"]}}, {"title": "5 7 8 / 5 7 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  fits"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  fits"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  fits"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  fits", "tone": "red"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  fits", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 7 + 9 = 21", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "best: 21", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 7 + 8 = 20 fits but doesn't beat the best (20), so nothing changes. 5 + 7 + 9 = 21 fits and beats the best, so the best becomes **21**.", "guess": {"ask": "Next candidate: 5 + 8 + 9. What is the best after it?", "choices": ["21", "22", "23"], "answer": ["21"]}}, {"title": "5 8 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  fits"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  fits"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  fits"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  fits"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  fits"}, {"id": "r5", "type": "text", "x": 390, "y": 196, "size": 19, "label": "5 8 9  →  22  over", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 8 + 9 = 22", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "best: 21", "size": 24}], "note": "5 + 8 + 9 = 22 is over the limit (21), so it's thrown out.", "guess": {"ask": "Next candidate: 6 + 7 + 8. What is the best after it?", "choices": ["21", "23"], "answer": ["21"]}}, {"title": "6 7 8", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  fits"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  fits"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  fits"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  fits"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  fits"}, {"id": "r5", "type": "text", "x": 390, "y": 196, "size": 19, "label": "5 8 9  →  22  over", "tone": "gray"}, {"id": "r6", "type": "text", "x": 390, "y": 226, "size": 19, "label": "6 7 8  →  21  fits", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "6 + 7 + 8 = 21", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "best: 21", "size": 24}], "note": "6 + 7 + 8 = 21 fits but doesn't beat the best (21), so nothing changes.", "guess": {"ask": "After the next 3 candidates, what is the best?", "choices": ["21", "24"], "answer": ["21"]}}, {"title": "6 7 9 / 6 8 9 / 7 8 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  fits"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  fits"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  fits"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  fits"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  fits"}, {"id": "r5", "type": "text", "x": 390, "y": 196, "size": 19, "label": "5 8 9  →  22  over", "tone": "gray"}, {"id": "r6", "type": "text", "x": 390, "y": 226, "size": 19, "label": "6 7 8  →  21  fits"}, {"id": "r7", "type": "text", "x": 390, "y": 256, "size": 19, "label": "6 7 9  →  22  over", "tone": "red"}, {"id": "r8", "type": "text", "x": 390, "y": 286, "size": 19, "label": "6 8 9  →  23  over", "tone": "red"}, {"id": "r9", "type": "text", "x": 390, "y": 316, "size": 19, "label": "7 8 9  →  24  over", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "answer: 21", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "tone": "gray", "label": "7 + 8 + 9 = 24"}], "note": "6 + 7 + 9 = 22 is over the limit (21), so it's thrown out. 6 + 8 + 9 = 23 is over the limit (21), so it's thrown out. 7 + 8 + 9 = 24 is over the limit (21), so it's thrown out. All 10 candidates have been seen, so the answer is 21. Grabbing the biggest cards, 9 + 8 + 7, gives 24, which is over."}]}
```
:::

Red cards are the candidate being checked. In the list on the right, red lines were just checked and gray lines went over the limit. When the best box turns blue, the best just changed.

In code, the `combinations` function from the `itertools` module builds the candidates for you, smallest first.

```python
from itertools import combinations

cards = [5, 6, 7, 8, 9]
limit = 21

best = 0
for trio in combinations(cards, 3):      # makes each 3-card choice in turn
    s = sum(trio)
    ok = s <= limit
    if ok and s > best:
        best = s
    print(trio, s, "fits" if ok else "over", "-> best", best)
print("answer:", best)
```

Output

```text
(5, 6, 7) 18 fits -> best 18
(5, 6, 8) 19 fits -> best 19
(5, 6, 9) 20 fits -> best 20
(5, 7, 8) 20 fits -> best 20
(5, 7, 9) 21 fits -> best 21
(5, 8, 9) 22 over -> best 21
(6, 7, 8) 21 fits -> best 21
(6, 7, 9) 22 over -> best 21
(6, 8, 9) 23 over -> best 21
(7, 8, 9) 24 over -> best 21
answer: 21
```

## Why it works

1. The answer is always one of the candidates.
2. Every candidate was checked, none skipped, so the answer was checked too.
3. So the result can't be wrong. The only worry is **time**.
4. Time is "number of candidates × cost of checking one". That's why you count candidates before writing code.

## Where it breaks

The number of candidates explodes as the input grows even a little. These values were computed with Python's `math.comb` and `math.factorial` functions and powers of 2.

| Candidate shape | N | Candidates |
|---|---|---|
| 3-card combination | 100 | 161,700 |
| 3-card combination | 1,000 | 166,167,000 |
| Subset | 20 | 1,048,576 |
| Subset | 30 | 1,073,741,824 |
| Permutation | 10 | 3,628,800 |
| Permutation | 12 | 479,001,600 |

::: edge
**Looping over permutations when order doesn't matter** sees the same group many times. For 3 of 5 cards there are 10 combinations but 60 permutations, so you do the same work 6 times over (the number of ways to line up 3 cards).
:::

- Once candidates pass the hundreds of millions, look for another method (binary search, dynamic programming, greedy).
- There may be no candidate that satisfies the condition. Check whether the starting value 0 can be told apart from "no answer" in your problem.

## Compared with

:::: compare
::: col
**Brute force**

Builds each candidate completely, then checks it. Easy to write and never wrong, but it does work for every candidate.
:::
::: col
**Backtracking**

Builds candidates one piece at a time and stops building below a piece that already breaks the condition. Same results, less work.
:::
::::

::: fold
**If you know JavaScript**

JavaScript has no `combinations` function, so you write nested loops yourself, keeping the three indices in the order `i < j < k`. Each inner loop must start just after the outer index, or you'd see the same group twice.

```javascript
const cards = [5, 6, 7, 8, 9];
const limit = 21;
let best = 0, count = 0;
for (let i = 0; i < cards.length; i++)
  for (let j = i + 1; j < cards.length; j++)
    for (let k = j + 1; k < cards.length; k++) {
      count++;
      const s = cards[i] + cards[j] + cards[k];
      if (s <= limit && s > best) best = s;
    }
console.log("candidates:", count, "answer:", best);
```

Output

```text
candidates: 10 answer: 21
```

If the number of cards to pick changes with the input, you can't fix the number of loops in advance. Then switch to backtracking, which picks one card per recursive call.
:::

## Check yourself

::: check
Picking 3 of 20 cards versus looking at every subset of 20 cards: how many candidates does each have?

3-card combinations: 20 × 19 × 18 ÷ 6 = 1,140. Subsets: 2^20 = 1,048,576. Same 20 cards, yet the work differs about a thousandfold depending on the candidate shape.
:::

::: check
In the nested loops, what goes wrong if an inner index starts from the beginning (0) instead of just after the outer index? Say it in your own words.

You pick the same card twice, or count the same group several times in different orders. In a maximum problem, a sum that uses one card twice could come out as the answer.
:::

::: check
Rebuild it without looking: solve the problem above from scratch. Which number should you write down before any code?

The number of candidates. Compute C(N, 3), see whether it's manageable, and only then write the loops.
:::
