---
{
  "title": "Backtracking",
  "summary": "Pick candidates one at a time and go deeper; when a branch can't lead to an answer, drop it and undo the last pick."
}
---
## Why bother?

Some problems are **a chain of choices**: "pick some numbers that add up to 7", "place N queens on a chessboard so none attack each other". Build every combination first and check later, and the candidates double or triple with each extra choice. So what if you noticed a dead end **while** picking? Backtracking stops building below a state the moment its condition breaks, and goes back.

## Names first

- **Backtracking**: a search that picks one thing at a time and goes deeper; when going on can't produce an answer, it undoes the last pick and tries another.
- **State-space tree**: the top is "nothing picked yet", and each level down has one more pick.
- **Pruning**: knowing that no answer can come from this state, and not looking below it.
- **Undo**: right after a recursive call returns, removing what was just picked from the state, so the next option starts clean.

Think of walking a maze with one hand on the wall and returning to the last fork at each dead end. Backtracking goes one better: if it can tell a path is blocked, it doesn't even walk in.

## Step by step

From the sorted numbers `[2, 3, 4, 5]`, find every combination of distinct numbers that sums to 7. We start with an empty pick list (path), sum 0, and no answers. The rule: **only pick numbers after the last one picked. If the sum is 7, record it. If adding a number pushes the sum past 7, skip that number and every one after it (the list is sorted, so they're bigger). When a call returns, remove the number just picked.**

::: sketch
```json
{"caption": "Combinations of [2, 3, 4, 5] summing to 7: pick, cut, undo", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "[ ]", "add": [{"id": "nr", "type": "box", "x": 288.0, "y": 24, "w": 64, "h": 40, "label": "[ ]", "size": 20, "tone": "red"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [ ], sum 0"}, {"id": "ans", "type": "text", "x": 24, "y": 394, "size": 21, "tone": "blue", "label": "answers: none yet"}], "note": "Start with nothing picked (sum 0). From the sorted [2, 3, 4, 5], pick numbers front to back and go deeper.", "guess": {"ask": "Which number is picked first?", "choices": ["2", "3", "5"], "answer": ["2"]}}, {"title": "[2]", "add": [{"id": "e2", "type": "line", "x": 320, "y": 64, "x2": 146, "y2": 110}, {"id": "nr", "type": "box", "x": 288.0, "y": 24, "w": 64, "h": 40, "label": "[ ]", "size": 20}, {"id": "n2", "type": "box", "x": 114.0, "y": 110, "w": 64, "h": 40, "label": "[2]", "size": 20, "tone": "red"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [2], sum 2"}], "note": "Pick 2 and go one level down. The sum is 2."}, {"title": "[2,3]", "add": [{"id": "e23", "type": "line", "x": 146, "y": 150, "x2": 56, "y2": 196}, {"id": "e234", "type": "line", "x": 56, "y": 236, "x2": 56, "y2": 282, "tone": "red"}, {"id": "n2", "type": "box", "x": 114.0, "y": 110, "w": 64, "h": 40, "label": "[2]", "size": 20}, {"id": "n23", "type": "box", "x": 24.0, "y": 196, "w": 64, "h": 40, "label": "[2,3]", "size": 20, "tone": "red"}, {"id": "x234", "type": "text", "x": 22, "y": 302.0, "size": 18, "tone": "red", "label": "+4=9 ✗"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [2, 3], sum 5"}], "note": "Pick 3 and go one level down. The sum is 5. Adding 4 to [2, 3] gives 9 > 7, so we **cut** there; later numbers are bigger, so we skip them too.", "guess": {"ask": "[2, 3] got cut. What's the next state?", "choices": ["[2, 3, 4]", "[2, 4]", "[3]"], "answer": ["[2, 4]"]}}, {"title": "[2,4]", "add": [{"id": "e23", "type": "line", "x": 146, "y": 150, "x2": 56, "y2": 196, "tone": "gray"}, {"id": "e24", "type": "line", "x": 146, "y": 150, "x2": 146, "y2": 196}, {"id": "e234", "type": "line", "x": 56, "y": 236, "x2": 56, "y2": 282, "tone": "gray"}, {"id": "e245", "type": "line", "x": 146, "y": 236, "x2": 146, "y2": 282, "tone": "red"}, {"id": "n23", "type": "box", "x": 24.0, "y": 196, "w": 64, "h": 40, "label": "[2,3]", "size": 20, "tone": "gray"}, {"id": "n24", "type": "box", "x": 114.0, "y": 196, "w": 64, "h": 40, "label": "[2,4]", "size": 20, "tone": "red"}, {"id": "x234", "type": "text", "x": 22, "y": 302.0, "size": 18, "tone": "mute", "label": "+4=9 ✗"}, {"id": "x245", "type": "text", "x": 112, "y": 302.0, "size": 18, "tone": "red", "label": "+5=11 ✗"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [2, 4], sum 6"}], "note": "Undo: back up from [2, 3] to [2], and this time pick 4. The sum is 6. Adding 5 to [2, 4] gives 11 > 7, so we **cut** there; later numbers are bigger, so we skip them too."}, {"title": "[2,5]", "add": [{"id": "e24", "type": "line", "x": 146, "y": 150, "x2": 146, "y2": 196, "tone": "gray"}, {"id": "e25", "type": "line", "x": 146, "y": 150, "x2": 236, "y2": 196}, {"id": "e245", "type": "line", "x": 146, "y": 236, "x2": 146, "y2": 282, "tone": "gray"}, {"id": "n24", "type": "box", "x": 114.0, "y": 196, "w": 64, "h": 40, "label": "[2,4]", "size": 20, "tone": "gray"}, {"id": "n25", "type": "box", "x": 204.0, "y": 196, "w": 64, "h": 40, "label": "[2,5]", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "x245", "type": "text", "x": 112, "y": 302.0, "size": 18, "tone": "mute", "label": "+5=11 ✗"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [2, 5], sum 7"}, {"id": "ans", "type": "text", "x": 24, "y": 394, "size": 21, "tone": "blue", "label": "answers: [2, 5]"}], "note": "[2, 5] sums to 7. ==Record it== and go back.", "guess": {"ask": "Answer recorded. Which state comes next?", "choices": ["[2, 6]", "[3]", "[2, 5, 4]"], "answer": ["[3]"]}}, {"title": "[3]", "add": [{"id": "e2", "type": "line", "x": 320, "y": 64, "x2": 146, "y2": 110, "tone": "gray"}, {"id": "e3", "type": "line", "x": 320, "y": 64, "x2": 371, "y2": 110}, {"id": "n2", "type": "box", "x": 114.0, "y": 110, "w": 64, "h": 40, "label": "[2]", "size": 20, "tone": "gray"}, {"id": "n3", "type": "box", "x": 339.0, "y": 110, "w": 64, "h": 40, "label": "[3]", "size": 20, "tone": "red"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [3], sum 3"}], "note": "Undo: back up from [2, 5] to the empty start, and this time pick 3. The sum is 3.", "guess": {"ask": "From [3], does adding 4 give an answer?", "choices": ["yes", "too big", "too small"], "answer": ["yes"]}}, {"title": "[3,4]", "add": [{"id": "e34", "type": "line", "x": 371, "y": 150, "x2": 326, "y2": 196}, {"id": "e35", "type": "line", "x": 371, "y": 150, "x2": 416, "y2": 196, "tone": "red"}, {"id": "n3", "type": "box", "x": 339.0, "y": 110, "w": 64, "h": 40, "label": "[3]", "size": 20}, {"id": "n34", "type": "box", "x": 294.0, "y": 196, "w": 64, "h": 40, "label": "[3,4]", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "x35", "type": "text", "x": 382, "y": 216.0, "size": 18, "tone": "red", "label": "+5=8 ✗"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [3, 4], sum 7"}, {"id": "ans", "type": "text", "x": 24, "y": 394, "size": 21, "tone": "blue", "label": "answers: [2, 5] [3, 4]"}], "note": "[3, 4] sums to 7. ==Record it== and go back. Back up and try the next number. Adding 5 to [3] gives 8 > 7, so we **cut** there; later numbers are bigger, so we skip them too."}, {"title": "[4]", "add": [{"id": "e3", "type": "line", "x": 320, "y": 64, "x2": 371, "y2": 110, "tone": "gray"}, {"id": "e4", "type": "line", "x": 320, "y": 64, "x2": 506, "y2": 110}, {"id": "e35", "type": "line", "x": 371, "y": 150, "x2": 416, "y2": 196, "tone": "gray"}, {"id": "e45", "type": "line", "x": 506, "y": 150, "x2": 506, "y2": 196, "tone": "red"}, {"id": "n3", "type": "box", "x": 339.0, "y": 110, "w": 64, "h": 40, "label": "[3]", "size": 20, "tone": "gray"}, {"id": "n4", "type": "box", "x": 474.0, "y": 110, "w": 64, "h": 40, "label": "[4]", "size": 20, "tone": "red"}, {"id": "x35", "type": "text", "x": 382, "y": 216.0, "size": 18, "tone": "mute", "label": "+5=8 ✗"}, {"id": "x45", "type": "text", "x": 472, "y": 216.0, "size": 18, "tone": "red", "label": "+5=9 ✗"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [4], sum 4"}], "note": "Undo: back up from [3, 4] to the empty start, and this time pick 4. The sum is 4. Adding 5 to [4] gives 9 > 7, so we **cut** there; later numbers are bigger, so we skip them too."}, {"title": "[5]", "add": [{"id": "e4", "type": "line", "x": 320, "y": 64, "x2": 506, "y2": 110, "tone": "gray"}, {"id": "e5", "type": "line", "x": 320, "y": 64, "x2": 591, "y2": 110}, {"id": "e45", "type": "line", "x": 506, "y": 150, "x2": 506, "y2": 196, "tone": "gray"}, {"id": "n4", "type": "box", "x": 474.0, "y": 110, "w": 64, "h": 40, "label": "[4]", "size": 20, "tone": "gray"}, {"id": "n5", "type": "box", "x": 559.0, "y": 110, "w": 64, "h": 40, "label": "[5]", "size": 20, "tone": "red"}, {"id": "x45", "type": "text", "x": 472, "y": 216.0, "size": 18, "tone": "mute", "label": "+5=9 ✗"}, {"id": "st", "type": "text", "x": 24, "y": 360, "size": 21, "label": "picked [5], sum 5"}], "note": "Undo: back up from [4] to the empty start, and this time pick 5. The sum is 5. Nothing left to pick, so it ends: 9 calls instead of building all 16 subsets, and 2 answers found."}]}
```
:::

The red box is the current state, gray boxes are states fully explored and left behind, and blue boxes are answers. A red ✗ is a branch cut as soon as adding the number passed 7.

```python
nums = [2, 3, 4, 5]          # already sorted
target = 7
results = []
path = []
calls = 0

def backtrack(start, total):
    global calls
    calls += 1
    print("  " * len(path) + f"path={path} sum={total}")
    if total == target:
        results.append(path[:])     # store a copy
        return
    for i in range(start, len(nums)):
        if total + nums[i] > target:
            break                    # later numbers are bigger: no need to look
        path.append(nums[i])         # pick
        backtrack(i + 1, total + nums[i])
        path.pop()                   # undo

backtrack(0, 0)
print("answers:", results)
print("calls:", calls, "/ all subsets:", 2 ** len(nums))
```

Output

```text
path=[] sum=0
  path=[2] sum=2
    path=[2, 3] sum=5
    path=[2, 4] sum=6
    path=[2, 5] sum=7
  path=[3] sum=3
    path=[3, 4] sum=7
  path=[4] sum=4
  path=[5] sum=5
answers: [[2, 5], [3, 4]]
calls: 9 / all subsets: 16
```

Indentation is depth. The printed order is the order in which the red box moves in the picture.

## Why it works

1. Every call shares one pick list. If you don't remove the pick on the way back, coming back from [2, 3] and picking 4 gives [2, 3, 4]. Undoing keeps "one pick = one call" true.
2. All the numbers are positive, so the sum only grows as you pick. Once past 7, no further picks can bring it back. That's what makes the pruning safe.
3. With the list sorted, "this number overflowed" also means "every later number overflows", so a single `break` that ends the loop is enough.

## Where it breaks

- **Storing without copying breaks it**: record an answer with just `results.append(path)` and every slot in the answer list points at the same single list. That list is empty by the end, so the example above returns `[[], []]` (I ran it to check). Store a copy, `path[:]`.
- **Negative numbers**: the sum can shrink again, so "cut when it passes" is wrong. Prune only when it's certain no answer can appear below.
- **The worst case is still exponential**: on inputs where pruning rarely fires, you see every candidate. If N goes past about 20, suspect another method such as DP first.
- **Recursion depth**: depth equals the number of picks, usually small. If it reaches the thousands, check the recursion limit.

## Compared with

Depth-first search (DFS) walks the cells of a graph that already exists; backtracking walks the state-space tree **while building it**. Instead of visited marks, three lines go together: pick → go in → undo. `itertools.combinations` gives every combination without fail, but it can't cut a branch midway.

::: fold
**If you know JavaScript**

- Same shape. Arrays' `push` / `pop` take the place of Python's `append` / `pop`.
- When storing an answer, you need a spread copy `[...path]`, for the same reason as in Python.
:::

## Check yourself

::: check
If you delete the `path.pop()` line, how does the example go wrong? Follow the order in the picture and explain it in your own words.

Coming back from [2, 3], the 3 stays, so the next try becomes [2, 3, 4], and the sum passed along no longer matches the list. The pick list and the sum describe different states, and the answers come out wrong.
:::

::: check
If you put `continue` in place of `break` on the pruning line, are the answers the same? What changes?

Same answers, and still 9 calls. But on sorted input, where every later number surely overflows, it tries adding each one anyway, so there are more comparisons. On unsorted input, only the skip (`continue`) is correct.
:::

::: check
Rebuild it without looking: write a backtracking function that prints every way to pick 2 distinct numbers from 1..4. Without pruning, how many calls does it make?

1 for the start + 4 with one number picked + 6 with two picked = 11. Once two are picked, record and don't go deeper.
:::
