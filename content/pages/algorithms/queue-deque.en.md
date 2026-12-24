---
{
  "title": "Queue (FIFO) and deque",
  "summary": "A queue takes out first what went in first; a deque adds and removes at both ends in O(1)."
}
---
## Why bother?

A bank's number tickets, a printer queue and the "places to visit" list of breadth-first search (BFS) have one thing in common: **whoever came first is served first**.

With a Python list, it looks easy: add with `append` and take with `pop(0)`. But `pop(0)` pulls every remaining slot forward each time, so it is O(N). In a BFS over 100,000 cells, that alone can blow the time limit. You need a structure that can also take from the front in O(1).

## Names first

- **Queue**: a structure that takes out first what went in first. First-in, first-out, or FIFO. Add at the back (rear), take from the front.
- **Deque (double-ended queue)**: a queue you can add to and take from at both ends. In Python it is `collections.deque`.
- **enqueue / dequeue**: put into a queue / take out of it. With a deque these are `append(x)` and `popleft()`.
- **Circular queue**: a queue in a fixed-size array that only moves its front and back positions around in a circle. Used in languages without a deque.

Think of a line at an amusement park. Newcomers join the end, and the ride takes people from the front. A deque is a special line where people can join or leave at either end.

## Step by step

Feed events to a deque one by one and watch the state. It starts holding [1, 2, 3]. Then take one item from the front of a list and of a deque, and compare what moves.

::: sketch
```json
{"caption": "Adding and removing at both ends of a deque, compared with a list's pop(0)", "kind": "frames", "width": 720, "height": 300, "frames": [{"title": "Start", "add": [{"id": "ld", "type": "text", "x": 24, "y": 125.0, "size": 20, "label": "deque"}, {"id": "d1", "type": "box", "x": 226, "y": 100, "w": 62, "h": 50, "label": "1"}, {"id": "d2", "type": "box", "x": 302, "y": 100, "w": 62, "h": 50, "label": "2"}, {"id": "d3", "type": "box", "x": 378, "y": 100, "w": 62, "h": 50, "label": "3"}, {"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "front"}, {"id": "back", "type": "text", "x": 386, "y": 78, "size": 19, "tone": "blue", "label": "back"}], "note": "The deque holds [1, 2, 3]. The left end is the front and the right end is the back.", "guess": {"ask": "Which end does append(4) add to?", "choices": ["front", "back"], "answer": ["back"]}}, {"title": "append(4)", "add": [{"id": "d4", "type": "box", "x": 454, "y": 100, "w": 62, "h": 50, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "front"}, {"id": "back", "type": "text", "x": 462, "y": 78, "size": 19, "tone": "blue", "label": "back"}], "note": "Add 4 at the back. No other cell moves. Now: [1, 2, 3, 4].", "guess": {"ask": "After appendleft(0), what is at the front?", "choices": ["0", "1", "4"], "answer": ["0"]}}, {"title": "appendleft(0)", "add": [{"id": "d4", "type": "box", "x": 454, "y": 100, "w": 62, "h": 50, "label": "4"}, {"id": "d0", "type": "box", "x": 150, "y": 100, "w": 62, "h": 50, "label": "0", "tone": "red", "fill": "hachure"}, {"id": "front", "type": "text", "x": 158, "y": 78, "size": 19, "tone": "blue", "label": "front"}, {"id": "back", "type": "text", "x": 462, "y": 78, "size": 19, "tone": "blue", "label": "back"}], "note": "Add 0 at the front. Again, 1, 2, 3 and 4 do not move at all. Now: [0, 1, 2, 3, 4].", "guess": {"ask": "What does popleft() return?", "choices": ["0", "1", "4"], "answer": ["0"]}}, {"title": "popleft()", "remove": ["d0"], "add": [{"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "front"}, {"id": "back", "type": "text", "x": 462, "y": 78, "size": 19, "tone": "blue", "label": "back"}, {"id": "out", "type": "text", "x": 150, "y": 180, "size": 20, "tone": "red", "label": "took out: 0"}], "note": "Take 0 from the front. The other cells stay; only the 'front' mark moves. Now: [1, 2, 3, 4].", "guess": {"ask": "What does pop() return?", "choices": ["1", "3", "4"], "answer": ["4"]}}, {"title": "pop()", "remove": ["d4"], "add": [{"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "front"}, {"id": "back", "type": "text", "x": 386, "y": 78, "size": 19, "tone": "blue", "label": "back"}, {"id": "out", "type": "text", "x": 454, "y": 180, "size": 20, "tone": "red", "label": "took out: 4"}], "note": "Take 4 from the back. Adding or removing at either end ==moves no other cell==, so it is O(1). Now: [1, 2, 3].", "guess": {"ask": "On the list [1, 2, 3], how many cells move on pop(0)?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "Compare with a list", "remove": ["out", "front", "back"], "add": [{"id": "ll", "type": "text", "x": 24, "y": 245.0, "size": 20, "label": "list"}, {"id": "l1", "type": "box", "x": 226, "y": 220, "w": 62, "h": 50, "label": "1"}, {"id": "l2", "type": "box", "x": 302, "y": 220, "w": 62, "h": 50, "label": "2"}, {"id": "l3", "type": "box", "x": 378, "y": 220, "w": 62, "h": 50, "label": "3"}], "note": "Below is a list holding the same values, [1, 2, 3]. Take one item from the front of each (popleft() for the deque, pop(0) for the list).", "guess": {"ask": "How many cells move on the deque's popleft()?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "After one front pop", "remove": ["d1", "l1"], "add": [{"id": "l2", "type": "box", "x": 226, "y": 220, "w": 62, "h": 50, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "l3", "type": "box", "x": 302, "y": 220, "w": 62, "h": 50, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "mv_d", "type": "text", "x": 464, "y": 125.0, "size": 20, "tone": "blue", "label": "0 cells moved"}, {"id": "mv_l", "type": "text", "x": 464, "y": 245.0, "size": 20, "tone": "red", "label": "← 2 cells pulled"}], "note": "The deque's [2, 3] stay where they were. In the list, the remaining 2 cells were each pulled forward one slot. With N cells that is ==N−1 moves==, O(N)."}]}
```
:::

Red cells were just added, and red text shows a value taken out. In the deque, the other cells stay put whatever you add or remove. Only the bottom row (the list) in the last two pictures has cells pulled forward.

Now run the same events as code.

```python
from collections import deque

q = deque([1, 2, 3])
q.append(4);      print("append(4)     ", list(q))
q.appendleft(0);  print("appendleft(0) ", list(q))
x = q.popleft();  print("popleft() →", x, list(q))
y = q.pop();      print("pop()     →", y, list(q))

last3 = deque(maxlen=3)        # keep only the last 3
for t in range(6):
    last3.append(t)
print("maxlen=3:", list(last3))
```

Output

```text
append(4)      [1, 2, 3, 4]
appendleft(0)  [0, 1, 2, 3, 4]
popleft() → 0 [1, 2, 3, 4]
pop()     → 4 [1, 2, 3]
maxlen=3: [3, 4, 5]
```

To use it only as a queue, you need just two methods: `append` (add at the back) and `popleft` (take from the front). With the `maxlen` option, adding to a full deque drops the item at the other end by itself, which is handy for "remember only the last k".

Now take 20,000 items from the front of a list and of a deque.

```python
import time
from collections import deque

N = 20_000
a = list(range(N))
t = time.perf_counter()
while a:
    a.pop(0)                 # every front pop pulls the rest forward
slow = time.perf_counter() - t

q = deque(range(N))
t = time.perf_counter()
while q:
    q.popleft()              # a front pop moves no other slot
fast = time.perf_counter() - t

print("pop(0) more than 10x slower than popleft():", slow > 10 * fast)
print("slots moved by pop(0):", sum(range(N)))
```

Output

```text
pop(0) more than 10x slower than popleft(): True
slots moved by pop(0): 199990000
```

Taking the front when k slots remain pulls k−1 slots forward. So the total is 0 + 1 + … + (N−1) = N(N−1)/2 slots, about 200 million. Timed separately with N = 50,000, `pop(0)` took 0.4–0.5 s and `popleft` under 0.003 s. It varies with the machine's load.

## Why it works

1. A queue adds at one end and takes from the other. An array can change only its back end cheaply, so each front pop must pull the rest forward.
2. CPython's deque does not keep slots in one row. It links fixed-size blocks with arrows in both directions, so adding or removing at either end moves no other slot.
3. The price is access in the middle. No single multiplication gives the address; it has to walk the blocks, so the middle gets slower.

## Where it breaks

- **The middle of a deque is slow.** The documentation says indexed access is O(1) at both ends but slows to O(n) toward the middle. If you read by index a lot, use a list.
- **Taking from an empty queue**: `popleft()` stops with IndexError. Check with `while q:` first.
- **Work queues shared between threads** use `queue.Queue`, which can wait for items. For coding tests a deque is enough.
- **With priorities, it is not a queue.** If you must take "the smallest" rather than "the first to arrive", use a heap (a priority queue).

## Compared with

:::: compare
::: col
**Queue (FIFO)**

Takes out whatever waited longest. Used for breadth-first search and job queues.
:::
::: col
**Stack (LIFO)**

Takes out whatever went in last. Used for bracket matching and depth-first search. One deque can be either.
:::
::::

::: fold
**If you know JavaScript**

JavaScript's `shift()` also pulls the remaining elements forward, like Python's `pop(0)`. There is no built-in deque, so coding-test code keeps the array and only moves a read position (`head`). The memory stays until the end, but each take is O(1).

```javascript
const q = [1, 2, 3];
let head = 0;
q.push(4);
const first = q[head++];      // read the front without deleting; just move the position
console.log(first, q.slice(head));
```

Output

```text
1 [ 2, 3, 4 ]
```
:::

## Check yourself

::: check
In BFS code, swap the deque for a list and `popleft()` for `pop(0)`. Does the answer change, or the time?

The answer stays the same and the time changes. The order (FIFO) is identical, but each take costs O(N), so the whole thing can slow to O(V²).
:::

::: check
Can one deque also be a stack? Which two methods would you use?

Yes. Add with `append` and take from the same (right) end with `pop`: that is a LIFO stack. `appendleft` and `popleft` on the left end work too.
:::

::: check
Redraw it without looking: on an empty deque, do `append(1)`, `append(2)`, `appendleft(0)`, `popleft()`, `append(3)` in order. What is the final state?

[1] → [1, 2] → [0, 1, 2] → [1, 2] (0 taken out) → [1, 2, 3].
:::
