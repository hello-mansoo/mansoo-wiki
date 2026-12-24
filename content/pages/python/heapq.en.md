---
{
  "title": "heapq",
  "summary": "Treat a plain list as a min-heap, so the smallest value goes in and comes out in O(log N)."
}
---
## Why bother?

Items keep arriving and leaving, and every time you need **the smallest one right now**. How? Picking Dijkstra's next vertex, picking the task with the earliest deadline, and merging the two smallest piles are all this job.

With N items, calling `min(a)` or sorting before every take costs N or more steps each time. Repeat that N times and you hit the time limit. A heap keeps only the smallest value at the front, and each add or take costs about 20 steps even for a million items. In Python, the `heapq` module treats an ordinary list as a heap.

## Names first

- **Priority queue**: a line that lets out the highest priority first (here, the smallest value), not whoever came first. A heap is the usual way to build one.
- **Min-heap**: a **binary tree (a tree shape where each item has at most two children)** in which every parent is smaller than or equal to its children. So the top slot, the **root**, holds the minimum.
- **Heap invariant**: the heapq docs define it as two facts that hold for every slot k: `heap[k] <= heap[2*k+1]` and `heap[k] <= heap[2*k+2]`. The children of slot k are slots 2k+1 and 2k+2; its parent is slot (k-1)//2. There is no separate tree, only list positions.
- **Logarithm (log₂N)**: how many times you halve N to reach 1. For a million it is about 20. In Big-O notation this is O(log N) time: the work grows only that much as the data grows.
- **`heappush(h, x)`, `heappop(h)` functions**: add, and take the smallest. Both are O(log N).
- **`heapify(a)` function**: turns a list into a heap in place, in O(N).

Think of an org chart with one rule: "every manager has a smaller number than their team". The smallest number is always at the very top, but the order within a level is not fixed.

## Step by step

Into the empty list `h` we push 5, 1, 8 and 3 in turn, then pop twice.

- **Push**: put the value at the end of the list, then swap it upward while it is smaller than its parent.
- **Pop**: take the root, move the last value to the root, then swap it downward with the smaller child.

::: sketch
```json
{"caption": "Pushing 5, 1, 8, 3 into an empty min-heap and popping twice: tree and list side by side", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "start", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "h = []", "tone": "mute", "size": 22}, {"id": "tl", "type": "text", "x": 24, "y": 68, "label": "as a tree", "tone": "mute", "size": 18}, {"id": "al", "type": "text", "x": 360, "y": 120, "label": "the list h", "tone": "mute", "size": 18}, {"id": "empty", "type": "box", "x": 360, "y": 150, "w": 80, "h": 50, "label": "[ ]", "size": 22}, {"id": "todo", "type": "text", "x": 24, "y": 200, "label": "to push: 5, 1, 8, 3", "tone": "mute", "size": 20}], "note": "We start from an empty list, `h`. The tree on the left and the list on the right are ==the same heap==. The children of slot k are slots 2k+1 and 2k+2."}, {"title": "push 5", "remove": ["empty", "todo"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 5)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "ti0", "type": "text", "x": 222, "y": 88, "label": "0", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "ci0", "type": "text", "x": 383, "y": 220, "label": "0", "tone": "mute", "size": 18}], "note": "5 goes into slot 0. Alone, it is the root (the top)."}, {"title": "append 1 at the end", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 1)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "1", "tone": "red", "size": 22}, {"id": "ti1", "type": "text", "x": 70, "y": 178, "label": "1", "tone": "mute", "size": 18}, {"id": "e1", "type": "line", "x": 173, "y": 132, "x2": 129, "y2": 182, "tone": "mute"}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "1", "tone": "red", "size": 22}, {"id": "ci1", "type": "text", "x": 445, "y": 220, "label": "1", "tone": "mute", "size": 18}, {"id": "rule", "type": "text", "x": 360, "y": 300, "label": "1 < parent 5", "tone": "red", "size": 20}], "note": "1 goes on the ==end of the list (slot 1)==. Its parent is slot (1-1)//2 = 0, holding 5. 1 is smaller than 5, so the rule (parent ≤ child) is broken.", "guess": {"ask": "What happens to 1 and its parent 5?", "choices": ["they swap", "nothing"], "answer": ["they swap"]}}, {"title": "1 moves up", "remove": ["rule"], "add": [{"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "1", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "1", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}], "note": "1 and its parent 5 ==swap places==. 1 is now in slot 0, so it can't go higher."}, {"title": "push 8", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 8)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "1", "tone": "ink", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "1", "tone": "ink", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "5", "tone": "ink", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "ink", "size": 22}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "red", "size": 22}, {"id": "ti2", "type": "text", "x": 300, "y": 178, "label": "2", "tone": "mute", "size": 18}, {"id": "e2", "type": "line", "x": 207, "y": 132, "x2": 251, "y2": 182, "tone": "mute"}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "red", "size": 22}, {"id": "ci2", "type": "text", "x": 507, "y": 220, "label": "2", "tone": "mute", "size": 18}], "note": "8 goes into slot 2. It is bigger than its parent 1, so it stays.", "guess": {"ask": "Push 3: which slot does 3 end up in?", "choices": ["slot 0", "slot 1", "slot 3"], "answer": ["slot 1"]}}, {"title": "push 3", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 3)", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "3", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "3", "tone": "red", "size": 22}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "ink", "size": 22}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "ink", "size": 22}, {"id": "n3", "type": "circle", "x": 70, "y": 292, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "ti3", "type": "text", "x": 28, "y": 268, "label": "3", "tone": "mute", "size": 18}, {"id": "e3", "type": "line", "x": 101, "y": 226, "x2": 81, "y2": 268, "tone": "mute"}, {"id": "c3", "type": "box", "x": 546, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "ci3", "type": "text", "x": 569, "y": 220, "label": "3", "tone": "mute", "size": 18}], "note": "3 goes into slot 3 and is smaller than its parent (slot 1), 5, so they swap. It is bigger than the next parent (slot 0), 1, so it stops. The list is a heap ==without being sorted==."}, {"title": "pop 1: last value to the top", "remove": ["n3", "ti3", "e3", "c3", "ci3"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappop(h)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "3", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "3", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "out", "type": "text", "x": 360, "y": 262, "label": "returned → 1", "tone": "red", "size": 22}, {"id": "rule", "type": "text", "x": 360, "y": 300, "label": "last value 5 → slot 0", "tone": "red", "size": 20}], "note": "We take the root, 1. The ==last value, 5,== moves into the empty root. Now 5 is compared with its two children, 3 and 8.", "guess": {"ask": "Which child does 5, now at the root, swap with?", "choices": ["3", "8", "no swap"], "answer": ["3"]}}, {"title": "5 moves down", "remove": ["rule"], "add": [{"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "3", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "3", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "ink", "size": 22}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "ink", "size": 22}], "note": "5 swaps with the ==smaller child, 3==. Where it lands there are no children, so it stops.", "guess": {"ask": "Pop once more: what comes out?", "choices": ["3", "5", "8"], "answer": ["3"]}}, {"title": "pop 3", "remove": ["n2", "ti2", "e2", "c2", "ci2"], "add": [{"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "8", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "red", "size": 22}, {"id": "out", "type": "text", "x": 360, "y": 262, "label": "returned → 3", "tone": "red", "size": 22}, {"id": "rule", "type": "text", "x": 360, "y": 300, "label": "8 → slot 0, swap with child 5", "tone": "red", "size": 20}], "note": "Popping again returns the root, 3. The last value 8 moves to the root, then swaps with its child 5, leaving [5, 8]."}]}
```
:::

Red marks the value that just arrived or swapped; yellow marks what it is compared with. The picture follows the textbook rules. heapq's real code moves cells in a slightly different order when popping, but as the output below shows, the list ends up the same as in the picture.

```python
import heapq
h = []
for x in [5, 1, 8, 3]:
    heapq.heappush(h, x)
    print("push", x, "→", h)
print("pop", heapq.heappop(h), "→", h)
print("pop", heapq.heappop(h), "→", h)
a = [9, 4, 7, 1, 8]
heapq.heapify(a)                    # turn the list into a heap in place
print(a, a[0])
```

Output

```text
push 5 → [5]
push 1 → [1, 5]
push 8 → [1, 5, 8]
push 3 → [1, 3, 8, 5]
pop 1 → [3, 5, 8]
pop 3 → [5, 8]
[1, 4, 7, 9, 8] 1
```

## Why it works

1. Each level holds twice as many slots as the one above, so a heap of N items is about log₂N levels tall.
2. Push and pop only walk **one path** between the root and the bottom, swapping as they go. Even a million items take about 20 swaps.
3. Nothing is fully sorted, which keeps it cheap. It tidies only as much as a "just the minimum" problem needs.
4. Tuples compare from the first slot, so `(distance, vertex)` tuples come out shortest distance first. That is exactly Dijkstra's shape.

```python
import heapq
graph = {1: [(2, 2), (3, 5)], 2: [(3, 1)], 3: []}   # vertex: [(neighbor, cost)]
dist = {1: 0}
pq = [(0, 1)]                                       # (distance, vertex)
while pq:
    d, u = heapq.heappop(pq)                        # the closest vertex right now
    if d > dist[u]:
        continue                                    # already handled by a shorter path
    for v, w in graph[u]:
        if d + w < dist.get(v, float("inf")):
            dist[v] = d + w
            heapq.heappush(pq, (d + w, v))
print(dist)
```

Output

```text
{1: 0, 2: 2, 3: 3}
```

## Where it breaks

- **For a max-heap, flip the sign.** In Python 3.9, heapq only offers min-heap functions publicly. Push the value with a minus sign and add the minus back when you take it out. According to the docs, **Python 3.14 added** max-heap functions such as `heappush_max`, `heappop_max` and `heapify_max`. The examples here ran on 3.9, so those functions were not run.
- **Values that can't be compared raise TypeError.** On equal priorities the tuple's next slot is compared, and if that slot is an object without `<`, it stops. Put an increasing counter in the middle.
- **Finding or deleting anything but the minimum is O(N)**, because a heap isn't sorted. Like Dijkstra, skip stale entries when they come out.
- **If you only need k items**, use `heapq.nsmallest(k, a)` or `heapq.nlargest(k, a)`.

```python
import heapq, itertools
mx = []
for x in [5, 1, 8, 3]:
    heapq.heappush(mx, -x)                 # push with the sign flipped
print(-heapq.heappop(mx), heapq.nlargest(2, [5, 1, 8, 3]))

class Task:
    def __init__(self, name):
        self.name = name
hq = []
try:
    heapq.heappush(hq, (1, Task("a")))
    heapq.heappush(hq, (1, Task("b")))     # equal 1s, so two Tasks get compared
except TypeError as e:
    print("TypeError:", e)
order = itertools.count()                  # a counter: 0, 1, 2, …
hq = []
heapq.heappush(hq, (1, next(order), Task("a")))
heapq.heappush(hq, (1, next(order), Task("b")))
print([t[2].name for t in hq])
```

Output

```text
8 [8, 5]
TypeError: '<' not supported between instances of 'Task' and 'Task'
['a', 'b']
```

::: fold
**If you know JavaScript**

JavaScript has no built-in heap. Sorting with `sort()` after every push and taking the front with `shift()` gives the same order, but each push costs O(N log N) and each take O(N). That is why people solving coding tests in JavaScript keep a hand-written heap class ready. In Python, the `heapq` module does that job.
:::

## Check yourself

::: check
`[1, 3, 8, 5]` isn't sorted. Why is it still a valid heap? Check it slot by slot.

Slot 0 (1) has children slot 1 (3) and slot 2 (8), both bigger than 1. Slot 1 (3) has child slot 3 (5), bigger than 3. Every parent is smaller than or equal to its children, so it is a heap. A heap never asks for full sorting.
:::

::: check
How do you get a max-heap in Python 3.9, and how do you turn the value back? Explain it in your own words.

Push the value with its sign flipped, `heappush(h, -x)`. The smallest `-x` belongs to the largest x, so flipping the sign of what comes out gives the maximum.
:::

::: check
Rebuild it without looking: push 4, 2, 6 and 1 into an empty heap, write the list by hand after each push, then write it after one pop.

Pushing gives [4] → [2, 4] → [2, 4, 6] → [1, 2, 6, 4]. Popping returns 1; the last value 4 moves to the root and swaps with the smaller child 2, giving [2, 4, 6].
:::
