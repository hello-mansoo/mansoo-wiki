---
{
  "title": "Dynamic programming (DP)",
  "summary": "Write the answers to small problems in a table once, then build bigger answers by reading the table."
}
---
## Why bother?

You want to make 6 out of coins worth 1, 3 and 4, using as few coins as possible. Taking the biggest coin first gives 4 + 1 + 1: three coins. But the right answer is 3 + 3: two coins. "Biggest-looking first" gets this one wrong.

Trying every combination with plain recursion works, but it recomputes the same amount (say, "fewest coins for 2") over and over. Count it below: for 30 alone, that's 2.55 million recursive calls.

Dynamic programming **writes the answer for each small amount in a table, once, and computes bigger amounts by reading that table**. For 30, filling a 31-cell table is all it takes.

## Names first

- **Dynamic programming (DP)**: write the answers to small problems in a table, and compute the answer to a big problem by reading them back.
- **Subproblem**: a problem with the same shape as the original, only smaller. Here: "the fewest coins that make some amount x".
- **Overlapping subproblems**: the same subproblem is needed many times. Only then is writing it down worth it.
- **Optimal substructure**: the best answer to a big problem contains the best answers to smaller ones.
- **State**: what one cell of the table means. Here, "cell x = the fewest coins that make exactly x". In code this cell is written `dp[x]`.
- **Recurrence relation**: the rule that computes a cell from smaller cells.
- **Base case**: a cell you know without looking at any other. Amount 0 takes 0 coins.
- **Infinity (∞)**: a marker for "not known yet" or "can't be made". In Python it is the value `float("inf")`.
- **Greedy**: always take the one choice that looks best right now, and never go back.

Write "1 + 1 + 1 + 1 + 1" on paper and ask for the sum: you count and say 5. Now add one more "+ 1". You don't recount; you say 6 right away, because you remember the earlier answer. That's exactly what dynamic programming does.

## Where we start

The coins are 1, 3 and 4, and the target is 6. The table has 7 cells, for amounts 0 to 6.

| Amount | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Fewest coins | 0 | ∞ | ∞ | ∞ | ∞ | ∞ | ∞ |

Here's how to think of the recurrence. **If the last coin paid toward x is c, then everything before it made x − c with as few coins as possible.** So

cell x = for each coin c, take "cell (x − c) + 1", and keep the smallest

We fill amounts 1, 2, …, 6 in order, because each cell reads only smaller cells.

## Step by step

::: sketch
```json
{"caption": "Making 6 from coins 1, 3 and 4: fill the table one cell at a time from 0", "kind": "frames", "width": 520, "height": 360, "frames": [{"title": "start", "add": [{"id": "head", "type": "text", "x": 20, "y": 24, "label": "Make 6 from coins 1, 3 and 4", "size": 20}, {"id": "r0", "type": "text", "x": 16, "y": 66, "label": "make", "size": 18}, {"id": "r1", "type": "text", "x": 16, "y": 110, "label": "coins", "size": 18}, {"id": "h0", "type": "box", "x": 80, "y": 48, "w": 60, "h": 36, "label": "0", "size": 20, "tone": "gray"}, {"id": "h1", "type": "box", "x": 140, "y": 48, "w": 60, "h": 36, "label": "1", "size": 20, "tone": "gray"}, {"id": "h2", "type": "box", "x": 200, "y": 48, "w": 60, "h": 36, "label": "2", "size": 20, "tone": "gray"}, {"id": "h3", "type": "box", "x": 260, "y": 48, "w": 60, "h": 36, "label": "3", "size": 20, "tone": "gray"}, {"id": "h4", "type": "box", "x": 320, "y": 48, "w": 60, "h": 36, "label": "4", "size": 20, "tone": "gray"}, {"id": "h5", "type": "box", "x": 380, "y": 48, "w": 60, "h": 36, "label": "5", "size": 20, "tone": "gray"}, {"id": "h6", "type": "box", "x": 440, "y": 48, "w": 60, "h": 36, "label": "6", "size": 20, "tone": "gray"}, {"id": "d0", "type": "box", "x": 80, "y": 84, "w": 60, "h": 52, "label": "0"}, {"id": "d1", "type": "box", "x": 140, "y": 84, "w": 60, "h": 52, "label": "∞"}, {"id": "d2", "type": "box", "x": 200, "y": 84, "w": 60, "h": 52, "label": "∞"}, {"id": "d3", "type": "box", "x": 260, "y": 84, "w": 60, "h": 52, "label": "∞"}, {"id": "d4", "type": "box", "x": 320, "y": 84, "w": 60, "h": 52, "label": "∞"}, {"id": "d5", "type": "box", "x": 380, "y": 84, "w": 60, "h": 52, "label": "∞"}, {"id": "d6", "type": "box", "x": 440, "y": 84, "w": 60, "h": 52, "label": "∞"}], "note": "Amount 0 takes no coins, so ==0==. The other cells are unknown for now, so they hold ∞ (infinity).", "guess": {"ask": "What goes in the next cell (1), the fewest coins?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "cell 1", "add": [{"id": "d1", "type": "box", "x": 140, "y": 84, "w": 60, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "a10", "type": "arrow", "x": 170, "y": 176, "x2": 118, "y2": 176, "label": "1", "tone": "blue"}, {"id": "t10", "type": "text", "x": 20, "y": 270, "label": "last coin 1: cell 0 (0) + 1 = 1", "tone": "red"}, {"id": "t11", "type": "text", "x": 20, "y": 300, "label": "last coin 3: more than 1, can't", "tone": "gray"}, {"id": "t12", "type": "text", "x": 20, "y": 330, "label": "last coin 4: more than 1, can't", "tone": "gray"}], "note": "**Cell 1**: for each possible last coin, add 1 to the cell for what is left. Write the smallest, ==1==. The code also notes the last coin used (1).", "guess": {"ask": "What goes in the next cell (2), the fewest coins?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "cell 2", "add": [{"id": "d1", "type": "box", "x": 140, "y": 84, "w": 60, "h": 52, "label": "1"}, {"id": "d2", "type": "box", "x": 200, "y": 84, "w": 60, "h": 52, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "a20", "type": "arrow", "x": 230, "y": 176, "x2": 178, "y2": 176, "label": "1", "tone": "blue"}, {"id": "t20", "type": "text", "x": 20, "y": 270, "label": "last coin 1: cell 1 (1) + 1 = 2", "tone": "red"}, {"id": "t21", "type": "text", "x": 20, "y": 300, "label": "last coin 3: more than 2, can't", "tone": "gray"}, {"id": "t22", "type": "text", "x": 20, "y": 330, "label": "last coin 4: more than 2, can't", "tone": "gray"}], "note": "**Cell 2**: for each possible last coin, add 1 to the cell for what is left. Write the smallest, ==2==. The code also notes the last coin used (1).", "remove": ["a10", "t10", "t11", "t12"], "guess": {"ask": "What goes in the next cell (3), the fewest coins?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "cell 3", "add": [{"id": "d2", "type": "box", "x": 200, "y": 84, "w": 60, "h": 52, "label": "2"}, {"id": "d3", "type": "box", "x": 260, "y": 84, "w": 60, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "a30", "type": "arrow", "x": 290, "y": 176, "x2": 238, "y2": 176, "label": "1", "tone": "blue"}, {"id": "t30", "type": "text", "x": 20, "y": 270, "label": "last coin 1: cell 2 (2) + 1 = 3"}, {"id": "a31", "type": "arrow", "x": 290, "y": 206, "x2": 118, "y2": 206, "label": "3", "tone": "blue"}, {"id": "t31", "type": "text", "x": 20, "y": 300, "label": "last coin 3: cell 0 (0) + 1 = 1", "tone": "red"}, {"id": "t32", "type": "text", "x": 20, "y": 330, "label": "last coin 4: more than 3, can't", "tone": "gray"}], "note": "**Cell 3**: for each possible last coin, add 1 to the cell for what is left. Write the smallest, ==1==. The code also notes the last coin used (3).", "remove": ["a20", "t20", "t21", "t22"], "guess": {"ask": "What goes in the next cell (4), the fewest coins?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "cell 4", "add": [{"id": "d3", "type": "box", "x": 260, "y": 84, "w": 60, "h": 52, "label": "1"}, {"id": "d4", "type": "box", "x": 320, "y": 84, "w": 60, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "a40", "type": "arrow", "x": 350, "y": 176, "x2": 298, "y2": 176, "label": "1", "tone": "blue"}, {"id": "t40", "type": "text", "x": 20, "y": 270, "label": "last coin 1: cell 3 (1) + 1 = 2"}, {"id": "a41", "type": "arrow", "x": 350, "y": 206, "x2": 178, "y2": 206, "label": "3", "tone": "blue"}, {"id": "t41", "type": "text", "x": 20, "y": 300, "label": "last coin 3: cell 1 (1) + 1 = 2"}, {"id": "a42", "type": "arrow", "x": 350, "y": 236, "x2": 118, "y2": 236, "label": "4", "tone": "blue"}, {"id": "t42", "type": "text", "x": 20, "y": 330, "label": "last coin 4: cell 0 (0) + 1 = 1", "tone": "red"}], "note": "**Cell 4**: for each possible last coin, add 1 to the cell for what is left. Write the smallest, ==1==. The code also notes the last coin used (4).", "remove": ["a30", "t30", "a31", "t31", "t32"], "guess": {"ask": "What goes in the next cell (5), the fewest coins?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "cell 5", "add": [{"id": "d4", "type": "box", "x": 320, "y": 84, "w": 60, "h": 52, "label": "1"}, {"id": "d5", "type": "box", "x": 380, "y": 84, "w": 60, "h": 52, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "a50", "type": "arrow", "x": 410, "y": 176, "x2": 358, "y2": 176, "label": "1", "tone": "blue"}, {"id": "t50", "type": "text", "x": 20, "y": 270, "label": "last coin 1: cell 4 (1) + 1 = 2", "tone": "red"}, {"id": "a51", "type": "arrow", "x": 410, "y": 206, "x2": 238, "y2": 206, "label": "3", "tone": "blue"}, {"id": "t51", "type": "text", "x": 20, "y": 300, "label": "last coin 3: cell 2 (2) + 1 = 3"}, {"id": "a52", "type": "arrow", "x": 410, "y": 236, "x2": 178, "y2": 236, "label": "4", "tone": "blue"}, {"id": "t52", "type": "text", "x": 20, "y": 330, "label": "last coin 4: cell 1 (1) + 1 = 2"}], "note": "**Cell 5**: for each possible last coin, add 1 to the cell for what is left. Write the smallest, ==2==. The code also notes the last coin used (1). On a tie, keep the first coin looked at, 1.", "remove": ["a40", "t40", "a41", "t41", "a42", "t42"], "guess": {"ask": "What goes in the next cell (6), the fewest coins?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "cell 6", "add": [{"id": "d5", "type": "box", "x": 380, "y": 84, "w": 60, "h": 52, "label": "2"}, {"id": "d6", "type": "box", "x": 440, "y": 84, "w": 60, "h": 52, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "a60", "type": "arrow", "x": 470, "y": 176, "x2": 418, "y2": 176, "label": "1", "tone": "blue"}, {"id": "t60", "type": "text", "x": 20, "y": 270, "label": "last coin 1: cell 5 (2) + 1 = 3"}, {"id": "a61", "type": "arrow", "x": 470, "y": 206, "x2": 298, "y2": 206, "label": "3", "tone": "blue"}, {"id": "t61", "type": "text", "x": 20, "y": 300, "label": "last coin 3: cell 3 (1) + 1 = 2", "tone": "red"}, {"id": "a62", "type": "arrow", "x": 470, "y": 236, "x2": 238, "y2": 236, "label": "4", "tone": "blue"}, {"id": "t62", "type": "text", "x": 20, "y": 330, "label": "last coin 4: cell 2 (2) + 1 = 3"}], "note": "**Cell 6**: for each possible last coin, add 1 to the cell for what is left. Write the smallest, ==2==. The code also notes the last coin used (3).", "remove": ["a50", "t50", "a51", "t51", "a52", "t52"], "guess": {"ask": "Walking back from 6, which coins were used?", "choices": ["3 + 3", "4 + 1 + 1", "1 + 1 + 1 …"], "answer": ["3 + 3"]}}, {"title": "walk back", "remove": ["a60", "t60", "a61", "t61", "a62", "t62"], "add": [{"id": "d6", "type": "box", "x": 440, "y": 84, "w": 60, "h": 52, "label": "2", "tone": "blue"}, {"id": "d3", "type": "box", "x": 260, "y": 84, "w": 60, "h": 52, "label": "1", "tone": "blue"}, {"id": "d0", "type": "box", "x": 80, "y": 84, "w": 60, "h": 52, "label": "0", "tone": "blue"}, {"id": "b0", "type": "arrow", "x": 470, "y": 176, "x2": 298, "y2": 176, "label": "3", "tone": "blue"}, {"id": "b1", "type": "arrow", "x": 290, "y": 176, "x2": 118, "y2": 176, "label": "3", "tone": "blue"}, {"id": "sum", "type": "text", "x": 20, "y": 300, "label": "6 = 3 + 3, 2 coins", "tone": "red"}], "note": "From cell 6, follow each cell's last coin backwards: 3 → 3. That's ==2 coins==."}]}
```
:::

The red cell is the one being filled. Each blue arrow goes left by the last coin, to the cell whose answer it reads, and the lines of text below are the candidates, one per coin. The red line is the smallest candidate, the one chosen.

Here is the same process in code. It notes the last coin for each cell in the `how` list, then walks it backwards from the end to find the actual coins.

```python
coins = [1, 3, 4]
amount = 6
INF = float("inf")

dp = [0] + [INF] * amount      # dp[x] = fewest coins that make exactly x
how = [0] * (amount + 1)       # how[x] = the last coin used for it

for x in range(1, amount + 1):
    for c in coins:
        if c <= x and dp[x - c] + 1 < dp[x]:
            dp[x] = dp[x - c] + 1
            how[x] = c
    print(f"x={x}: dp={dp}")

used, x = [], amount
while x > 0:                   # walk the table backwards to recover the coins
    used.append(how[x])
    x -= how[x]
print("fewest coins:", dp[amount], "coins:", used)
```

Output

```text
x=1: dp=[0, 1, inf, inf, inf, inf, inf]
x=2: dp=[0, 1, 2, inf, inf, inf, inf]
x=3: dp=[0, 1, 2, 1, inf, inf, inf]
x=4: dp=[0, 1, 2, 1, 1, inf, inf]
x=5: dp=[0, 1, 2, 1, 1, 2, inf]
x=6: dp=[0, 1, 2, 1, 1, 2, 2]
fewest coins: 2 coins: [3, 3]
```

## Why it works

1. Any way of making x has **a last coin**, and it is 1, 3 or 4.
2. If the last coin is c, the rest is a way of making x − c. If that rest weren't the fewest possible, you could swap in a smaller way and shrink the total. So the rest of a best answer is itself a best answer (optimal substructure).
3. So taking "cell (x − c) + 1" for every coin and keeping the smallest checks every possible last choice. Unlike greedy, it doesn't bet on just one.
4. The calculation only reads smaller cells. Fill from the smallest amount up, and every cell you read already holds its answer.
5. Without the table, the same cells are solved again and again. Let's count the calls when solving with plain recursion.

```python
coins = [1, 3, 4]
calls = 0

def f(x):                      # plain recursion, no table
    global calls
    calls += 1
    if x == 0:
        return 0
    return min(f(x - c) + 1 for c in coins if c <= x)

for amount in [6, 20, 30]:
    calls = 0
    answer = f(amount)
    print(f"amount {amount}: answer {answer}, {calls:,} recursive calls, table has {amount + 1} cells")
```

Output

```text
amount 6: answer 2, 24 recursive calls, table has 7 cells
amount 20: answer 5, 20,736 recursive calls, table has 21 cells
amount 30: answer 8, 2,550,408 recursive calls, table has 31 cells
```

::: why
Dynamic programming is fast for exactly one reason: it solves each overlapping subproblem once. The work is (number of cells) × (work per cell) = (amount + 1) × (number of coin types).
:::

## Where it breaks

- **Amounts that can't be made**: with only 3 and 4 coins, 1, 2 and 5 can't be made by any combination. Filling the table from 0 to 8 gives 0, ∞, ∞, 1, 1, ∞, 2, 2, 2. If the last cell is still ∞, print whatever the problem asks for, such as −1.
- **A badly chosen state** makes the recurrence impossible to write. First write in one sentence whether a cell means "something up to x" or "exactly x".
- **Fill order**: if a cell you read is still empty, you use a wrong value. Look at which cells each cell reads, and order the filling to match.
- **Tables that are too big**: an amount of a billion means a billion cells, and memory runs out first. Count the cells up front, the way you'd count time complexity.
- **No overlap, no gain**: when subproblems are all different, as in merge sort, nothing written down is ever read again. That's divide and conquer.

## Compared with

:::: compare
::: col
**Greedy**

Looks at one candidate per cell and moves on. Fast, but wrong when a counterexample exists, like coins 1, 3, 4 (3 coins for 6).
:::
::: col
**Dynamic programming (DP)**

Looks at every candidate per cell and keeps the best in the table. Slower, but no counterexample trips it (2 coins for 6).
:::
::::

Against plain recursion without a table, the answers match and only the work differs: 2.55 million calls versus 31 cells at 30.

::: fold
**If you know JavaScript**

JavaScript's `Infinity` and Python's `float("inf")` play the same role. ∞ + 1 is still ∞, so "can't be made" carries through the arithmetic untouched.

```javascript
const coins = [1, 3, 4];
const amount = 6;
const dp = new Array(amount + 1).fill(Infinity);
dp[0] = 0;
for (let x = 1; x <= amount; x++) {
  for (const c of coins) {
    if (c <= x) dp[x] = Math.min(dp[x], dp[x - c] + 1);
  }
}
console.log("dp =", dp.join(", "));
console.log(Infinity + 1, Math.min(Infinity, 3));
```

Output

```text
dp = 0, 1, 2, 1, 1, 2, 2
Infinity 3
```
:::

## Check yourself

::: check
Say in one sentence what one cell of the table (`dp[x]`) means, and explain why only cell 0 starts at 0.

Cell x is "the fewest coins that make exactly x". Amount 0 needs no coins at all, so we know it's 0 without looking at any other cell (the base case). The rest aren't known yet, so they start at ∞.
:::

::: check
With coins 1, 5 and 6, fill the table yourself and find the fewest coins for 10. How many does greedy (biggest coin first) use?

Cell 10 is cell 5 + 1 = 2 coins (5 + 5). Greedy pays 6 + 1 + 1 + 1 + 1: five coins.
:::

::: check
Plain recursion makes 2.55 million calls for 30, but the table has 31 cells. Explain the gap using the words "overlapping subproblems".

Solving 30 calls 29, 27 and 26, and both 29 and 26 call 25. The same cells get called again from many branches, and the same thing repeats further down. The table computes each cell once and only reads it after that, so the work grows with the number of cells.
:::

::: check
Without looking, write the coin code again. The outer loop runs over amounts, the inner over coins. Why is that order fine?

When filling cell x, every cell (x − c) it reads is smaller than x. Fill the amounts smallest first, and each one already holds its answer when you read it.
:::
