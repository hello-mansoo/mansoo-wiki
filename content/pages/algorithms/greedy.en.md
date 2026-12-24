---
{
  "title": "Greedy algorithms and the exchange argument",
  "summary": "Take whatever looks best right now, then prove with an exchange argument that the choice loses nothing."
}
---
## Why bother?

You want to fit as many meetings as possible into one room. Which meetings do you take? Trying every combination means 2^N cases for N meetings, which never ends. A greedy algorithm **sweeps once by a fixed rule, takes whatever looks best at each moment, and never takes it back.** It's very fast, but you may use it only **after proving** the choice loses nothing. A greedy rule without proof gives answers that look right and aren't.

## Names first

- **Greedy algorithm**: at each step, take the one thing that's best by some rule, and never change it afterwards.
- **Greedy-choice property**: there is always some optimal answer that contains the greedy algorithm's first pick.
- **Optimal substructure**: after one pick, adding the best answer of the remaining problem gives the best answer overall.
- **Exchange argument**: take any optimal answer and show you can swap its pieces, one at a time, for the greedy picks without losing any score.
- **Counterexample**: a single input on which a rule gives the wrong answer.

At a buffet with only one plate, piling on whatever looks tastiest first is greedy. Whether that's really best is something you have to check.

## Step by step

Five meetings (start, end). A meeting may start exactly when the previous one ends.

`(2, 5) (1, 3) (6, 8) (4, 7) (8, 10)`

At first nothing is chosen, and the last chosen meeting "ends" at 0. The rule: **look at meetings in order of earliest end; take a meeting if it starts no earlier than the last end.**

::: sketch
```json
{"caption": "Meeting room: take meetings by earliest end, keep each one that doesn't overlap", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start: sorted by end", "add": [{"id": "ax", "type": "line", "x": 60, "y": 300, "x2": 580, "y2": 300, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 55, "y": 322, "size": 18, "tone": "mute", "label": "0"}, {"id": "tk1", "type": "text", "x": 107, "y": 322, "size": 18, "tone": "mute", "label": "1"}, {"id": "tk2", "type": "text", "x": 159, "y": 322, "size": 18, "tone": "mute", "label": "2"}, {"id": "tk3", "type": "text", "x": 211, "y": 322, "size": 18, "tone": "mute", "label": "3"}, {"id": "tk4", "type": "text", "x": 263, "y": 322, "size": 18, "tone": "mute", "label": "4"}, {"id": "tk5", "type": "text", "x": 315, "y": 322, "size": 18, "tone": "mute", "label": "5"}, {"id": "tk6", "type": "text", "x": 367, "y": 322, "size": 18, "tone": "mute", "label": "6"}, {"id": "tk7", "type": "text", "x": 419, "y": 322, "size": 18, "tone": "mute", "label": "7"}, {"id": "tk8", "type": "text", "x": 471, "y": 322, "size": 18, "tone": "mute", "label": "8"}, {"id": "tk9", "type": "text", "x": 523, "y": 322, "size": 18, "tone": "mute", "label": "9"}, {"id": "tk10", "type": "text", "x": 570, "y": 322, "size": 18, "tone": "mute", "label": "10"}, {"id": "b0", "type": "box", "x": 112, "y": 40, "w": 104, "h": 34, "label": "1–3"}, {"id": "b1", "type": "box", "x": 164, "y": 90, "w": 156, "h": 34, "label": "2–5"}, {"id": "b2", "type": "box", "x": 268, "y": 140, "w": 156, "h": 34, "label": "4–7"}, {"id": "b3", "type": "box", "x": 372, "y": 190, "w": 104, "h": 34, "label": "6–8"}, {"id": "b4", "type": "box", "x": 476, "y": 240, "w": 104, "h": 34, "label": "8–10"}, {"id": "le0", "type": "line", "x": 60, "y": 28, "x2": 60, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 60, "y": 76, "x2": 60, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 60, "y": 126, "x2": 60, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 60, "y": 176, "x2": 60, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 60, "y": 226, "x2": 60, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 60, "y": 276, "x2": 60, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 200, "y": 340, "size": 19, "tone": "blue", "label": "last end = 0"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "chosen: 0"}], "note": "The five meetings are lined up top to bottom by end time. The blue vertical line is when the last chosen meeting ends; nothing is chosen yet, so it's at 0.", "guess": {"ask": "Is the first meeting chosen?", "choices": ["chosen", "skipped"], "answer": ["chosen"]}}, {"title": "1–3 chosen", "add": [{"id": "b0", "type": "box", "x": 112, "y": 40, "w": 104, "h": 34, "label": "1–3", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 216, "y": 28, "x2": 216, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 216, "y": 76, "x2": 216, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 216, "y": 126, "x2": 216, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 216, "y": 176, "x2": 216, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 216, "y": 226, "x2": 216, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 216, "y": 276, "x2": 216, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 224, "y": 340, "size": 19, "tone": "blue", "label": "last end = 3"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "chosen: 1"}], "note": "Meeting 1–3 starts at 1, not before the last end (0), so no overlap. Choose it; the last end moves to **3**.", "guess": {"ask": "Next meeting (2–5): chosen?", "choices": ["chosen", "skipped"], "answer": ["skipped"]}}, {"title": "2–5 skipped", "add": [{"id": "b0", "type": "box", "x": 112, "y": 40, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 164, "y": 90, "w": 156, "h": 34, "label": "2–5", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 216, "y": 28, "x2": 216, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 216, "y": 76, "x2": 216, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 216, "y": 126, "x2": 216, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 216, "y": 176, "x2": 216, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 216, "y": 226, "x2": 216, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 216, "y": 276, "x2": 216, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 224, "y": 340, "size": 19, "tone": "blue", "label": "last end = 3"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "chosen: 1"}], "note": "Meeting 2–5 starts at 2, before the last end (3), so it overlaps a chosen meeting. Skip it.", "guess": {"ask": "Next meeting (4–7): chosen?", "choices": ["chosen", "skipped"], "answer": ["chosen"]}}, {"title": "4–7 chosen", "add": [{"id": "b1", "type": "box", "x": 164, "y": 90, "w": 156, "h": 34, "label": "2–5", "tone": "gray"}, {"id": "b2", "type": "box", "x": 268, "y": 140, "w": 156, "h": 34, "label": "4–7", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 424, "y": 28, "x2": 424, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 424, "y": 76, "x2": 424, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 424, "y": 126, "x2": 424, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 424, "y": 176, "x2": 424, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 424, "y": 226, "x2": 424, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 424, "y": 276, "x2": 424, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 432, "y": 340, "size": 19, "tone": "blue", "label": "last end = 7"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "chosen: 2"}], "note": "Meeting 4–7 starts at 4, not before the last end (3), so no overlap. Choose it; the last end moves to **7**.", "guess": {"ask": "Next meeting (6–8): chosen?", "choices": ["chosen", "skipped"], "answer": ["skipped"]}}, {"title": "6–8 skipped", "add": [{"id": "b2", "type": "box", "x": 268, "y": 140, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "b3", "type": "box", "x": 372, "y": 190, "w": 104, "h": 34, "label": "6–8", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 424, "y": 28, "x2": 424, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 424, "y": 76, "x2": 424, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 424, "y": 126, "x2": 424, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 424, "y": 176, "x2": 424, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 424, "y": 226, "x2": 424, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 424, "y": 276, "x2": 424, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 432, "y": 340, "size": 19, "tone": "blue", "label": "last end = 7"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "chosen: 2"}], "note": "Meeting 6–8 starts at 6, before the last end (7), so it overlaps a chosen meeting. Skip it.", "guess": {"ask": "Next meeting (8–10): chosen?", "choices": ["chosen", "skipped"], "answer": ["chosen"]}}, {"title": "8–10 chosen", "add": [{"id": "b3", "type": "box", "x": 372, "y": 190, "w": 104, "h": 34, "label": "6–8", "tone": "gray"}, {"id": "b4", "type": "box", "x": 476, "y": 240, "w": 104, "h": 34, "label": "8–10", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 580, "y": 28, "x2": 580, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 580, "y": 76, "x2": 580, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 580, "y": 126, "x2": 580, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 580, "y": 176, "x2": 580, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 580, "y": 226, "x2": 580, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 580, "y": 276, "x2": 580, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 470, "y": 340, "size": 19, "tone": "blue", "label": "last end = 10"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "chosen: 3"}], "note": "Meeting 8–10 starts at 8, not before the last end (7), so no overlap. Choose it; the last end moves to **10**. One sweep chose 3 meetings (1–3, 4–7, 8–10). Trying all 32 subsets confirms 3 is the most possible."}]}
```
:::

The red bar is the meeting being looked at, blue bars are chosen, gray bars are skipped. The blue vertical line is when the last chosen meeting ends.

Is that really the most? Let's check with the exchange argument. Start from a **different** optimal answer with 3 meetings, and swap its meetings for the greedy picks from the front.

::: sketch
```json
{"caption": "Exchange argument: swap another optimum's meetings for the greedy choices one by one", "kind": "frames", "width": 640, "height": 300, "frames": [{"title": "Start from another optimum", "add": [{"id": "ax", "type": "line", "x": 60, "y": 240, "x2": 580, "y2": 240, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 55, "y": 262, "size": 18, "tone": "mute", "label": "0"}, {"id": "tk1", "type": "text", "x": 107, "y": 262, "size": 18, "tone": "mute", "label": "1"}, {"id": "tk2", "type": "text", "x": 159, "y": 262, "size": 18, "tone": "mute", "label": "2"}, {"id": "tk3", "type": "text", "x": 211, "y": 262, "size": 18, "tone": "mute", "label": "3"}, {"id": "tk4", "type": "text", "x": 263, "y": 262, "size": 18, "tone": "mute", "label": "4"}, {"id": "tk5", "type": "text", "x": 315, "y": 262, "size": 18, "tone": "mute", "label": "5"}, {"id": "tk6", "type": "text", "x": 367, "y": 262, "size": 18, "tone": "mute", "label": "6"}, {"id": "tk7", "type": "text", "x": 419, "y": 262, "size": 18, "tone": "mute", "label": "7"}, {"id": "tk8", "type": "text", "x": 471, "y": 262, "size": 18, "tone": "mute", "label": "8"}, {"id": "tk9", "type": "text", "x": 523, "y": 262, "size": 18, "tone": "mute", "label": "9"}, {"id": "tk10", "type": "text", "x": 570, "y": 262, "size": 18, "tone": "mute", "label": "10"}, {"id": "lo", "type": "text", "x": 24, "y": 48, "size": 19, "label": "some optimal answer (3)"}, {"id": "lg", "type": "text", "x": 24, "y": 148, "size": 19, "tone": "mute", "label": "the greedy answer (3)"}, {"id": "o0", "type": "box", "x": 164, "y": 70, "w": 156, "h": 34, "label": "2–5", "tone": "red", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 372, "y": 70, "w": 104, "h": 34, "label": "6–8"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "gray"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "gray"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "gray"}], "note": "There's another optimal answer with 3 meetings besides the greedy one. Comparing from the front, they differ at the first meeting (red 2–5 versus 1–3).", "guess": {"ask": "Swap 2–5 for 1–3: still no overlap?", "choices": ["no overlap", "overlap"], "answer": ["no overlap"]}}, {"title": "swap 1", "add": [{"id": "o0", "type": "box", "x": 112, "y": 70, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 372, "y": 70, "w": 104, "h": 34, "label": "6–8", "tone": "red", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "gray"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "gray"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "gray"}], "note": "Swapped 2–5 for 1–3. 1–3 ends earliest of all meetings, so it ends no later than the one it replaces (end 5). So nothing new overlaps, and the count stays 3.", "guess": {"ask": "Next, swap 6–8 for 4–7. Still fine?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "swap 2", "add": [{"id": "o0", "type": "box", "x": 112, "y": 70, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 268, "y": 70, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "gray"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "gray"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "gray"}], "note": "Swapped 6–8 for 4–7. 4–7 ends earliest among meetings starting at 3 or later, so it ends no later than the one it replaces (end 8). So nothing new overlaps, and the count stays 3.", "guess": {"ask": "Is the top row now the greedy answer?", "choices": ["same", "different"], "answer": ["same"]}}, {"title": "It became the greedy answer", "add": [{"id": "o0", "type": "box", "x": 112, "y": 70, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 268, "y": 70, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "lg", "type": "text", "x": 24, "y": 148, "size": 19, "label": "the greedy answer (3)"}], "note": "Without losing a single point (meeting), the optimal answer turned into the greedy one. So the greedy answer is optimal too. That's the exchange argument."}]}
```
:::

The top row is the optimal answer being swapped; the bottom row is the greedy answer. Blue cells already match the greedy answer.

In code, here's meeting selection, plus a coin problem where greedy goes wrong.

```python
meetings = [(2, 5), (1, 3), (6, 8), (4, 7), (8, 10)]   # (start, end)

def pick_meetings(ms):
    chosen = []
    last_end = 0
    for s, e in sorted(ms, key=lambda m: m[1]):     # by end time
        if s >= last_end:                           # starts after the last one ends
            chosen.append((s, e))
            last_end = e
    return chosen

print("meetings:", pick_meetings(meetings))

def greedy_coins(coins, amount):
    used = []
    for c in sorted(coins, reverse=True):           # biggest coin first
        while amount >= c:
            amount -= c
            used.append(c)
    return used

def best_coins(coins, amount):                      # true minimum (dynamic programming)
    INF = float("inf")
    dp = [0] + [INF] * amount
    for x in range(1, amount + 1):
        dp[x] = min((dp[x - c] + 1 for c in coins if c <= x), default=INF)
    return dp[amount]

print("coins 1,3,4 / amount 6, greedy:", greedy_coins([1, 3, 4], 6))
print("coins 1,3,4 / amount 6, fewest coins:", best_coins([1, 3, 4], 6))

won = [10, 50, 100, 500]
bad = [a for a in range(10, 5001, 10)
       if len(greedy_coins(won, a)) != best_coins(won, a)]
print("coins 10,50,100,500, amounts 10-5000, greedy wrong for:", len(bad))
```

Output

```text
meetings: [(1, 3), (4, 7), (8, 10)]
coins 1,3,4 / amount 6, greedy: [4, 1, 1]
coins 1,3,4 / amount 6, fewest coins: 2
coins 10,50,100,500, amounts 10-5000, greedy wrong for: 0
```

## Why it works

1. The greedy algorithm's first pick (1–3) ends earliest of all meetings, so it ends no later than the first meeting of any optimal answer.
2. So swapping it in for that first meeting creates no new overlap with the second meeting, and the count stays the same.
3. Once the first meeting is fixed, what's left is "meetings that start after it ends". The same reasoning repeats (optimal substructure).
4. In the end the optimal answer becomes the greedy answer without losing a single point. So the greedy answer is optimal too.

## Where it breaks

::: edge
**Making 6 with coins of 1, 3 and 4.** Taking the biggest coin first uses 4 + 1 + 1, three coins, but 3 + 3 needs only two. Once the 4 is taken, the remaining 2 can't use a 3, so "swap the first pick into an optimal answer" fails.
:::

- For Korean coins of 10, 50, 100 and 500 won, the code above checked every amount from 10 to 5,000 and greedy always matched the fewest coins. Amounts outside that range need their own proof.
- A wrong sort key gives wrong answers. Take meetings by **earliest start** and (0, 10) alone blocks both (1, 2) and (3, 4).
- When greedy fails, fill a table with the answer for every smaller amount using dynamic programming.

## Compared with

:::: compare
::: col
**Greedy**

Never takes a pick back, so one sweep is enough. Fast, but you need a proof that it loses nothing.
:::
::: col
**Dynamic programming**

Keeps the answer to every smaller problem in a table and compares choices later. Slower, but it solves problems where greedy fails.
:::
::::

::: fold
**If you know JavaScript**

In JavaScript, sorting by end time means passing a function that compares two meetings (`ms.sort((a, b) => a[1] - b[1])`). Python instead takes only "what to sort by" (`key=lambda m: m[1]`).
:::

## Check yourself

::: check
Build three meetings where "take the shortest meeting first" goes wrong.

For example (0, 5), (6, 10), (4, 7). Taking the shortest, (4, 7), first overlaps both others and gives 1, but (0, 5) and (6, 10) give 2.
:::

::: check
In the exchange argument, why does the count stay the same after each swap? Say it in your own words.

One meeting was replaced by one meeting, so the count is the same. The new meeting ends no later than the old one, so it doesn't newly overlap the meetings after it.
:::

::: check
Rebuild it without looking: to confirm by code that 6 is the smallest amount where greedy fails with coins 1, 3 and 4, what do you compare with what?

For each amount, compare the number of coins the greedy function (`greedy_coins`) uses with the result of the minimum function (`best_coins`), and find the first amount where they differ.
:::
