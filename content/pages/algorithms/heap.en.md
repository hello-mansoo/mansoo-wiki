---
{
  "title": "Heap · Priority queue",
  "summary": "Keep one rule, no parent bigger than its children, and you can add a value or take out the smallest in O(log N)."
}
---
## Why bother?

Jobs keep arriving, and each time you want just the most urgent one, fast. How?

Say you merge bundles of sizes 30, 10, 20 and 40 two at a time until one is left. Each merge costs the sum of the two sizes. A bundle merged early is paid for again in every later merge, so it's cheapest to **always merge the two smallest**. But each merged bundle goes back in, so sorting once isn't enough. When values keep coming in and going out and you only need **the smallest one right now**, you use a heap.

## Names first

- **Priority queue**: a queue that hands out the highest priority (the smallest value) first, not the oldest. It names *what* it does.
- **Binary heap**: the most common way to build a priority queue. It names *how* it's done.
- **Complete binary tree**: a tree filled from the top layer down, each layer left to right, with no gaps. That's why it fits in a list in layer order. The parent of index i is (i − 1) // 2, and its children are 2i + 1 and 2i + 2 (// is integer division).
- **Min-heap property**: every parent is less than or equal to its children. So the smallest value is always at index 0, the root. Siblings and different branches have no order between them.
- **Sift-up**: append a new value at the end, then swap it with its parent for as long as it's smaller.
- **Sift-down**: after taking the root, move the last value into the root, then swap it with its smaller child for as long as it's bigger.
- **O(log N)**: when the number of elements (N) doubles, the work grows by just one step (Big-O notation).

Think of an emergency room. Patients are seen by urgency, not by arrival time. A priority queue is that rule, and a heap is a way of keeping the waiting list so the most urgent patient is found quickly.

## Where we start

Push 5, 1 and 8 into an empty list (`h = []`) and you get `[1, 5, 8]`. When 1 went in it was smaller than its parent 5, so they swapped once.

| Index | 0 | 1 | 2 |
|---|---|---|---|
| Value | 1 | 5 | 8 |
| Parent index | none (root) | 0 | 0 |

The 1 at index 0 is the root, and 5 and 8 are its children. The picture starts here, pushes 3 and 2, then pops twice.

## Step by step

Two rules. **To push, append at the end and move up while smaller than the parent. To pop, take the root, move the last value to the root, and move it down while bigger than its smaller child.**

::: sketch
```json
{"caption": "Pushing 3 and 2 into a min-heap, then popping twice (tree and list)", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start", "note": "After pushing 5, 1 and 8. Read the list [1, 5, 8] top layer first, left to right, and you get the tree. Every parent is ≤ its children.", "add": [{"id": "e1", "type": "line", "x": 298.2, "y": 76.1, "x2": 211.8, "y2": 131.9}, {"id": "e2", "type": "line", "x": 341.8, "y": 76.1, "x2": 428.2, "y2": 131.9}, {"id": "e2", "type": "line", "x": 341.8, "y": 76.1, "x2": 428.2, "y2": 131.9}, {"id": "e1", "type": "line", "x": 298.2, "y": 76.1, "x2": 211.8, "y2": 131.9}, {"id": "n1", "type": "circle", "x": 320, "y": 62, "r": 26, "label": "1"}, {"id": "a0", "type": "box", "x": 180, "y": 284, "w": 52, "h": 42, "label": "1"}, {"id": "n5", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "5"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "5"}, {"id": "n8", "type": "circle", "x": 450, "y": 146, "r": 26, "label": "8"}, {"id": "a2", "type": "box", "x": 300, "y": 284, "w": 52, "h": 42, "label": "8"}, {"id": "ix0", "type": "text", "x": 201.0, "y": 346, "size": 18, "tone": "mute", "label": "0"}, {"id": "ix1", "type": "text", "x": 261.0, "y": 346, "size": 18, "tone": "mute", "label": "1"}, {"id": "ix2", "type": "text", "x": 321.0, "y": 346, "size": 18, "tone": "mute", "label": "2"}, {"id": "lbl", "type": "text", "x": 40, "y": 305.0, "size": 20, "label": "list"}], "guess": {"ask": "Pushing 3: which index does it go to first?", "choices": ["0", "1", "2", "3"], "answer": ["3"]}}, {"title": "push 3: append", "note": "Append 3 at the end, index 3. Its parent is index (3 − 1) // 2 = 1, holding 5. 5 > 3, so they **must swap**.", "add": [{"id": "e3", "type": "line", "x": 173.4, "y": 166.0, "x2": 136.6, "y2": 210.0}, {"id": "n5", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "5", "tone": "red"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "5", "tone": "red"}, {"id": "n3", "type": "circle", "x": 120, "y": 230, "r": 26, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 360, "y": 284, "w": 52, "h": 42, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "ix3", "type": "text", "x": 381.0, "y": 346, "size": 18, "tone": "mute", "label": "3"}], "guess": {"ask": "How many levels does 3 move up?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "sift 3 up", "note": "3 swaps with its parent and moves up to index 1. The list is [1, 3, 8, 5]. Its new parent 1 is smaller, so it stops.", "add": [{"id": "n3", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "3", "tone": "red"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "3", "tone": "red"}, {"id": "n5", "type": "circle", "x": 120, "y": 230, "r": 26, "label": "5", "tone": "red"}, {"id": "a3", "type": "box", "x": 360, "y": 284, "w": 52, "h": 42, "label": "5", "tone": "red"}], "guess": {"ask": "Pushing 2: which index does it go to first?", "choices": ["0", "1", "2", "3", "4"], "answer": ["4"]}}, {"title": "push 2: append", "note": "Append 2 at the end, index 4. Its parent is index (4 − 1) // 2 = 1, holding 3. 3 > 2, so they **must swap**.", "add": [{"id": "e4", "type": "line", "x": 206.6, "y": 166.0, "x2": 243.4, "y2": 210.0}, {"id": "n3", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "3", "tone": "red"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "3", "tone": "red"}, {"id": "n5", "type": "circle", "x": 120, "y": 230, "r": 26, "label": "5"}, {"id": "a3", "type": "box", "x": 360, "y": 284, "w": 52, "h": 42, "label": "5"}, {"id": "n2", "type": "circle", "x": 260, "y": 230, "r": 26, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 420, "y": 284, "w": 52, "h": 42, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "ix4", "type": "text", "x": 441.0, "y": 346, "size": 18, "tone": "mute", "label": "4"}], "guess": {"ask": "How many levels does 2 move up?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "sift 2 up", "note": "2 swaps with its parent and moves up to index 1. The list is [1, 2, 8, 5, 3]. Its new parent 1 is smaller, so it stops.", "add": [{"id": "n2", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "2", "tone": "red"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "2", "tone": "red"}, {"id": "n3", "type": "circle", "x": 260, "y": 230, "r": 26, "label": "3", "tone": "red"}, {"id": "a4", "type": "box", "x": 420, "y": 284, "w": 52, "h": 42, "label": "3", "tone": "red"}], "guess": {"ask": "What does pop return?", "choices": ["1", "2", "3", "5", "8"], "answer": ["1"]}}, {"title": "pop: take 1", "note": "Take 1 from the root (the smallest). Move the last value, 3, up into the empty root. The list is [3, 2, 8, 5].", "add": [{"id": "n3", "type": "circle", "x": 320, "y": 62, "r": 26, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "a0", "type": "box", "x": 180, "y": 284, "w": 52, "h": 42, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "2"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "2"}, {"id": "out", "type": "text", "x": 452, "y": 62, "tone": "red", "label": "popped: 1"}], "remove": ["a4", "ix4", "e4", "n1"], "guess": {"ask": "Which child does 3 swap with?", "choices": ["2", "8", "no swap"], "answer": ["2"]}}, {"title": "sift 3 down", "note": "3 swaps with the smaller of its children, 2, and moves down to index 1. The list is [2, 3, 8, 5]. Its child 5 is bigger, so it stops.", "add": [{"id": "n2", "type": "circle", "x": 320, "y": 62, "r": 26, "label": "2", "tone": "red"}, {"id": "a0", "type": "box", "x": 180, "y": 284, "w": 52, "h": 42, "label": "2", "tone": "red"}, {"id": "n3", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "3", "tone": "red"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "3", "tone": "red"}], "guess": {"ask": "What does pop return?", "choices": ["2", "3", "5", "8"], "answer": ["2"]}}, {"title": "pop: take 2", "note": "Take 2 from the root (the smallest). Move the last value, 5, up into the empty root. The list is [5, 3, 8].", "add": [{"id": "n5", "type": "circle", "x": 320, "y": 62, "r": 26, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "a0", "type": "box", "x": 180, "y": 284, "w": 52, "h": 42, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "3"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "3"}, {"id": "out", "type": "text", "x": 452, "y": 62, "tone": "red", "label": "popped: 2"}], "remove": ["a3", "ix3", "e3", "n2"], "guess": {"ask": "Which child does 5 swap with?", "choices": ["3", "8", "no swap"], "answer": ["3"]}}, {"title": "sift 5 down", "note": "5 swaps with the smaller of its children, 3, and moves down to index 1. The list is [3, 5, 8]. No children left, so it stops.", "add": [{"id": "n3", "type": "circle", "x": 320, "y": 62, "r": 26, "label": "3", "tone": "red"}, {"id": "a0", "type": "box", "x": 180, "y": 284, "w": 52, "h": 42, "label": "3", "tone": "red"}, {"id": "n5", "type": "circle", "x": 190, "y": 146, "r": 26, "label": "5", "tone": "red"}, {"id": "a1", "type": "box", "x": 240, "y": 284, "w": 52, "h": 42, "label": "5", "tone": "red"}]}]}
```
:::

The tree is on top; the list below holds the same values. Yellow is a value just appended or just moved to the root; a red outline marks values compared or swapped this step. The small numbers under the list are the indexes.

Running the same sequence with the `heapq` module changes the list exactly as in the picture.

```python
import heapq

h = []
for x in [5, 1, 8, 3, 2]:
    heapq.heappush(h, x)
    print(f"push {x} → {h}")
print("pop", heapq.heappop(h), "→", h)
print("pop", heapq.heappop(h), "→", h)
```

Output

```text
push 5 → [5]
push 1 → [1, 5]
push 8 → [1, 5, 8]
push 3 → [1, 3, 8, 5]
push 2 → [1, 2, 8, 5, 3]
pop 1 → [2, 3, 8, 5]
pop 2 → [3, 5, 8]
```

## Why it works

1. A heap gives up on "everything sorted" and keeps only **parent ≤ child**. That weak rule is still enough to guarantee the root is the minimum: from any value, going up only ever gets smaller.
2. A weak rule means little to repair. A push fixes one path as the new value rises; a pop fixes one path as a value sinks.
3. Because it's a complete binary tree, its height never exceeds log₂N. Five values make height 2; 100,000 make 16. So push and pop are O(log N).
4. Because it lives in a list, a child's position is computed with a multiplication. No pointers need to be stored.

::: why
Sorting builds "the whole order"; a heap builds only "the front one". When the front one is all you need, the one that does less work wins.
:::

Back to the bundle-merging problem from the start:

```python
import heapq

h = [30, 10, 20, 40]              # bundle sizes
heapq.heapify(h)                  # turn the list into a heap in place: O(N)
cost = 0
while len(h) > 1:
    a = heapq.heappop(h)          # the two smallest bundles
    b = heapq.heappop(h)
    cost += a + b
    heapq.heappush(h, a + b)      # put the merged bundle back
    print(f"{a} + {b} = {a + b}, heap {h}, total cost {cost}")
print("minimum cost:", cost)
```

Output

```text
10 + 20 = 30, heap [30, 40, 30], total cost 30
30 + 30 = 60, heap [40, 60], total cost 90
40 + 60 = 100, heap [100], total cost 190
minimum cost: 190
```

## Where it breaks

- **heapq is a min-heap only.** For the maximum, push values with the sign flipped (`-x`) and flip them back when you pop.
- **Only index 0 is in order.** In `[1, 2, 8, 5, 3]`, the second smallest value isn't guaranteed to sit at index 1. If you need sorted output, pop one at a time.
- **Finding or deleting an arbitrary element is O(N).** A heap knows where the minimum is and nothing else. That's why Dijkstra's algorithm doesn't delete; it skips stale entries when they come out.
- **Beware tuple priorities.** A `(priority, value)` tuple compares the values when priorities tie. If the values can't be compared (dicts, say), you get a `TypeError`. The official docs suggest `(priority, count, value)` with a counter in the middle.
- **Editing the list directly breaks it.** Mixing in `h.append(x)` or `h.sort()` can break the heap property or cost extra. Push and pop only with heapq functions.

```python
import heapq

mx = []
for x in [5, 1, 8]:
    heapq.heappush(mx, -x)        # max-heap: push with the sign flipped
print("max:", -heapq.heappop(mx))

tasks = []
heapq.heappush(tasks, (2, "laundry"))
heapq.heappush(tasks, (1, "dishes"))
heapq.heappush(tasks, (2, "cleaning"))
print([heapq.heappop(tasks) for _ in range(3)])   # equal priority: compared by the second value
```

Output

```text
max: 8
[(1, 'dishes'), (2, 'cleaning'), (2, 'laundry')]
```

## Compared with

:::: compare
::: col
**Sorting once**

If every value is given up front and nothing more arrives, one sort (O(N log N)) is simplest.
:::
::: col
**A heap**

If values keep arriving and you need the current minimum each time, use a heap. Push and pop are O(log N) each.
:::
::::

Compared with a queue (first come, first served), the rule for what comes out changes from "arrival order" to "size of the value".

::: fold
**If you know JavaScript**

JavaScript has no built-in heap, so in coding tests you write sift-up and sift-down on an array yourself. Translate the two rules from the picture directly. With small N people sometimes just sort every time, but that's O(N log N) per insertion. In Python the `heapq` module does the same job on a plain list.
:::

## Check yourself

::: check
Push 0 into the heap `[1, 2, 8, 5, 3]`. Which swaps happen, and what's the final list? Guess first.

0 is appended at index 5, swaps with its parent 8 at index 2, then with the parent 1 at index 0. The final list is `[0, 2, 1, 5, 3, 8]`. It rose twice, the height of the tree.
:::

::: check
"Keep a sorted list and insert with `bisect.insort`" and a heap both give the minimum right away. How do their insertion costs differ?

insort finds the position in O(log N), but inserting shifts everything after it, so it's O(N). A heap push is O(log N).
:::

::: check
Without looking, write the bundle-merging solution again. Why merge the two smallest first?

A merged bundle's size is paid again in every later merge. The smaller the values that get added many times, the smaller the total, so each time you heappop the two smallest, merge them, and heappush the result.
:::
