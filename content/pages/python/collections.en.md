---
{
  "title": "The collections module: deque, defaultdict and Counter",
  "summary": "A line that is fast at both ends, a dictionary that creates missing keys for you, and a dictionary made for counting."
}
---
## Why bother?

You wrote breadth-first search (BFS) with a list as the line (the queue) and hit a time limit. Why? Coding tests often run into three weak spots of lists and dictionaries:

- Removing from the front of a list is slow (the BFS line).
- Every new key needs a line like `if k not in d: d[k] = []` (building a graph).
- Every count needs `d.get(k, 0) + 1`.

The standard library's `collections` module patches each one. Nothing to install, so it works on every judge site.

## Names first

- **Big-O**: notation for how work grows as the number of items N grows. O(1) stays about the same whatever N is; O(N) grows in step with N.
- **Deque (double-ended queue)**: a line where adding and removing at either end are both O(1). Adding is `append` and `appendleft`; removing is `pop` and `popleft`. Give it `maxlen` and it drops items from the far end when it overflows.
- **`defaultdict(default function)`**: a dictionary that, **the moment you read** a missing key, calls the default function, makes a value and inserts the key. `defaultdict(list)` makes an empty list; `defaultdict(int)` makes 0.
- **`Counter`**: a dictionary that counts each item. Reading a missing key gives 0 but does not insert the key. `most_common(k)` gives the k most common items.

Picture a deque as a bus with doors at both the front and the back. A defaultdict is a chest of drawers that slips in an empty box whenever you open a drawer that isn't there.

## Step by step

We start with three edges, (1, 2), (1, 3) and (2, 3), and one empty `defaultdict(list)`. We add the edges one by one to build a graph, then add and remove at both ends of `deque([1, 2, 3])`.

::: sketch
```json
{"caption": "Building a graph with defaultdict, then adding and removing at both ends of a deque", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "start", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph = defaultdict(list)", "tone": "mute", "size": 20}, {"id": "el", "type": "text", "x": 24, "y": 76, "label": "edges", "tone": "mute", "size": 18}, {"id": "e0", "type": "box", "x": 100, "y": 58, "w": 80, "h": 36, "label": "(1, 2)", "tone": "ink", "size": 19}, {"id": "e1", "type": "box", "x": 192, "y": 58, "w": 80, "h": 36, "label": "(1, 3)", "tone": "ink", "size": 19}, {"id": "e2", "type": "box", "x": 284, "y": 58, "w": 80, "h": 36, "label": "(2, 3)", "tone": "ink", "size": 19}, {"id": "empty", "type": "box", "x": 60, "y": 120, "w": 120, "h": 40, "label": "{}", "size": 20}], "note": "We build a graph from three edges. `graph` is still an empty defaultdict. Its default function is `list`, so reading a missing key creates an empty list.", "guess": {"ask": "After edge (1, 2), how many keys does graph have?", "choices": ["0", "1", "2"], "answer": ["2"]}}, {"title": "edge (1, 2)", "remove": ["empty"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[1].append(2); graph[2].append(1)", "tone": "red", "size": 20}, {"id": "e0", "type": "box", "x": 100, "y": 58, "w": 80, "h": 36, "label": "(1, 2)", "tone": "red", "size": 19}, {"id": "k1", "type": "box", "x": 60, "y": 120, "w": 56, "h": 40, "label": "1", "tone": "red", "size": 20}, {"id": "a1", "type": "arrow", "x": 122, "y": 140, "x2": 150, "y2": 140, "tone": "mute"}, {"id": "l1", "type": "box", "x": 156, "y": 120, "w": 200, "h": 40, "label": "[2]", "tone": "red", "size": 20}, {"id": "n1", "type": "text", "x": 370, "y": 140, "label": "new key: starts at [ ]", "tone": "red", "size": 18}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "red", "size": 20}, {"id": "a2", "type": "arrow", "x": 122, "y": 192, "x2": 150, "y2": 192, "tone": "mute"}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1]", "tone": "red", "size": 20}, {"id": "n2", "type": "text", "x": 370, "y": 192, "label": "new key: starts at [ ]", "tone": "red", "size": 18}], "note": "Keys 1 and 2 are new, so the moment they are read an ==empty list== appears and the neighbor is added to it. No `if` check needed."}, {"title": "edge (1, 3)", "remove": ["n1", "n2"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[1].append(3); graph[3].append(1)", "tone": "red", "size": 20}, {"id": "e0", "type": "box", "x": 100, "y": 58, "w": 80, "h": 36, "label": "(1, 2)", "tone": "mute", "size": 19}, {"id": "e1", "type": "box", "x": 192, "y": 58, "w": 80, "h": 36, "label": "(1, 3)", "tone": "red", "size": 19}, {"id": "l1", "type": "box", "x": 156, "y": 120, "w": 200, "h": 40, "label": "[2, 3]", "tone": "red", "size": 20}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "ink", "size": 20}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1]", "tone": "ink", "size": 20}, {"id": "k3", "type": "box", "x": 60, "y": 224, "w": 56, "h": 40, "label": "3", "tone": "red", "size": 20}, {"id": "a3", "type": "arrow", "x": 122, "y": 244, "x2": 150, "y2": 244, "tone": "mute"}, {"id": "l3", "type": "box", "x": 156, "y": 224, "w": 200, "h": 40, "label": "[1]", "tone": "red", "size": 20}, {"id": "n3", "type": "text", "x": 370, "y": 244, "label": "new key: starts at [ ]", "tone": "red", "size": 18}], "note": "Key 1 already exists, so 3 just goes on the end of its list. Key 3 is new.", "guess": {"ask": "Which key is new after edge (2, 3)?", "choices": ["none", "2", "3"], "answer": ["none"]}}, {"title": "edge (2, 3)", "remove": ["n3"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[2].append(3); graph[3].append(2)", "tone": "red", "size": 20}, {"id": "e1", "type": "box", "x": 192, "y": 58, "w": 80, "h": 36, "label": "(1, 3)", "tone": "mute", "size": 19}, {"id": "e2", "type": "box", "x": 284, "y": 58, "w": 80, "h": 36, "label": "(2, 3)", "tone": "red", "size": 19}, {"id": "k1", "type": "box", "x": 60, "y": 120, "w": 56, "h": 40, "label": "1", "tone": "ink", "size": 20}, {"id": "l1", "type": "box", "x": 156, "y": 120, "w": 200, "h": 40, "label": "[2, 3]", "tone": "ink", "size": 20}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "red", "size": 20}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1, 3]", "tone": "red", "size": 20}, {"id": "l3", "type": "box", "x": 156, "y": 224, "w": 200, "h": 40, "label": "[1, 2]", "tone": "red", "size": 20}], "note": "Both keys exist, so only the lists grow. Every vertex now has its full neighbor list.", "guess": {"ask": "What happens if you only read graph[9]?", "choices": ["KeyError", "9 → [ ] appears", "nothing"], "answer": ["9 → [ ] appears"]}}, {"title": "reading a missing key", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[9]", "tone": "red", "size": 20}, {"id": "e2", "type": "box", "x": 284, "y": 58, "w": 80, "h": 36, "label": "(2, 3)", "tone": "mute", "size": 19}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "ink", "size": 20}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1, 3]", "tone": "ink", "size": 20}, {"id": "k3", "type": "box", "x": 60, "y": 224, "w": 56, "h": 40, "label": "3", "tone": "ink", "size": 20}, {"id": "l3", "type": "box", "x": 156, "y": 224, "w": 200, "h": 40, "label": "[1, 2]", "tone": "ink", "size": 20}, {"id": "k9", "type": "box", "x": 60, "y": 276, "w": 56, "h": 40, "label": "9", "tone": "red", "size": 20}, {"id": "a9", "type": "arrow", "x": 122, "y": 296, "x2": 150, "y2": 296, "tone": "mute"}, {"id": "l9", "type": "box", "x": 156, "y": 276, "w": 200, "h": 40, "label": "[]", "tone": "red", "size": 20}, {"id": "n9", "type": "text", "x": 370, "y": 296, "label": "created by a read", "tone": "red", "size": 18}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "label": "Counter('abc')['z'] → 0,  'z' in cnt → False", "tone": "blue", "size": 20}], "note": "Just reading created **key 9**. A defaultdict inserts the default ==the moment you read==. Counter is different: a missing key gives 0, but no key is created."}, {"title": "make a deque", "remove": ["el", "e0", "e1", "e2", "k1", "a1", "l1", "k2", "a2", "l2", "k3", "a3", "l3", "k9", "a9", "l9", "n9", "cnt"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q = deque([1, 2, 3])", "tone": "mute", "size": 22}, {"id": "q1", "type": "box", "x": 188, "y": 118, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "q2", "type": "box", "x": 264, "y": 118, "w": 64, "h": 56, "label": "2", "tone": "ink", "size": 24}, {"id": "q3", "type": "box", "x": 340, "y": 118, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "lend", "type": "text", "x": 186, "y": 200, "label": "◀ left end", "tone": "mute", "size": 18}, {"id": "rend", "type": "text", "x": 312, "y": 200, "label": "right end ▶", "tone": "mute", "size": 18}], "note": "Now a deque: a line you can add to and remove from at either end.", "guess": {"ask": "After q.append(4), what is at the right end?", "choices": ["3", "4"], "answer": ["4"]}}, {"title": "append(4)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.append(4)", "tone": "red", "size": 22}, {"id": "q4", "type": "box", "x": 416, "y": 118, "w": 64, "h": 56, "label": "4", "tone": "red", "size": 24}, {"id": "rend", "type": "text", "x": 388, "y": 200, "label": "right end ▶", "tone": "mute", "size": 18}], "note": "The `append` method adds at the ==right end==."}, {"title": "appendleft(0)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.appendleft(0)", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 112, "y": 118, "w": 64, "h": 56, "label": "0", "tone": "red", "size": 24}, {"id": "q4", "type": "box", "x": 416, "y": 118, "w": 64, "h": 56, "label": "4", "tone": "ink", "size": 24}, {"id": "lend", "type": "text", "x": 110, "y": 200, "label": "◀ left end", "tone": "mute", "size": 18}], "note": "The `appendleft` method adds at the ==left end==. The other cells don't move.", "guess": {"ask": "What does q.popleft() return?", "choices": ["0", "1", "4"], "answer": ["0"]}}, {"title": "popleft()", "remove": ["q0"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.popleft()", "tone": "red", "size": 22}, {"id": "lend", "type": "text", "x": 186, "y": 200, "label": "◀ left end", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 24, "y": 246, "label": "returned → 0", "tone": "red", "size": 22}, {"id": "lt", "type": "text", "x": 24, "y": 306, "label": "as a list:", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 150, "y": 286, "w": 50, "h": 40, "label": "1", "tone": "mute", "size": 19}, {"id": "mv0", "type": "arrow", "x": 190, "y": 340, "x2": 160, "y2": 340, "tone": "mute"}, {"id": "m1", "type": "box", "x": 212, "y": 286, "w": 50, "h": 40, "label": "2", "tone": "mute", "size": 19}, {"id": "mv1", "type": "arrow", "x": 252, "y": 340, "x2": 222, "y2": 340, "tone": "mute"}, {"id": "m2", "type": "box", "x": 274, "y": 286, "w": 50, "h": 40, "label": "3", "tone": "mute", "size": 19}, {"id": "mv2", "type": "arrow", "x": 314, "y": 340, "x2": 284, "y2": 340, "tone": "mute"}, {"id": "m3", "type": "box", "x": 336, "y": 286, "w": 50, "h": 40, "label": "4", "tone": "mute", "size": 19}, {"id": "mv3", "type": "arrow", "x": 376, "y": 340, "x2": 346, "y2": 340, "tone": "mute"}, {"id": "mt", "type": "text", "x": 404, "y": 306, "label": "all shift left", "tone": "mute", "size": 18}], "note": "`popleft` takes the left value (**0**). The rest stay where they are. With a list, `pop(0)` would make the remaining four ==all shift one place left==.", "guess": {"ask": "What does q.pop() return?", "choices": ["1", "4"], "answer": ["4"]}}, {"title": "pop()", "remove": ["q4", "lt", "m0", "mv0", "m1", "mv1", "m2", "mv2", "m3", "mv3", "mt"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.pop()", "tone": "red", "size": 22}, {"id": "rend", "type": "text", "x": 312, "y": 200, "label": "right end ▶", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 24, "y": 246, "label": "returned → 4", "tone": "red", "size": 22}], "note": "`pop` takes the right value (**4**). A deque adds and removes at both ends in O(1)."}]}
```
:::

Red marks what the latest operation changed. Watch the deque cells stay put while things only join or leave at the ends.

```python
from collections import deque, defaultdict, Counter
graph = defaultdict(list)
for u, v in [(1, 2), (1, 3), (2, 3)]:
    graph[u].append(v)          # a new u starts as an empty list
    graph[v].append(u)
print(dict(graph))
q = deque([1, 2, 3])
q.append(4)
q.appendleft(0)
print(q.popleft(), q.pop(), q)
last3 = deque(maxlen=3)         # overflow drops from the other end
for x in range(5):
    last3.append(x)
print(last3)
cnt = Counter("mississippi")
print(cnt, cnt.most_common(2))
```

Output

```text
{1: [2, 3], 2: [1, 3], 3: [1, 2]}
0 4 deque([1, 2, 3])
deque([2, 3, 4], maxlen=3)
Counter({'i': 4, 's': 4, 'p': 2, 'm': 1}) [('i', 4), ('s', 4)]
```

## Why it works

1. A list keeps its cells side by side in memory. Removing the front means shifting every remaining cell one place left: O(N) for N items.
2. In CPython, the standard Python implementation, a deque is a chain of 64-slot blocks linked in both directions. Removing at an end moves no other cell, so it is O(1). The price: a middle cell such as `q[i]` has to walk the blocks, so it is slow. The docs say the same: O(1) at the ends, O(n) in the middle.
3. When a dictionary meets a missing key it calls the special method `__missing__`. A defaultdict uses it to call the default function and **insert** the value; a Counter only **returns** 0. That is why the two behave differently.

## Where it breaks

- **A defaultdict creates keys on a mere read.** Even `if d["kiwi"] == 0:` inserts the key and changes `len(d)`. To ask whether a key exists, use `k in d`.
- **Reading a missing key while looping over the dictionary** changes its size and raises RuntimeError.
- **It can't help when the default depends on the key.** In union-find, `parent[x] = x` needs the key itself, and the default function never sees the key. Use a plain dictionary with `if x not in parent`.
- **Reading middle cells of a deque often is slow.** If you index a lot, a list is better.

```python
from collections import defaultdict, Counter
graph = defaultdict(list)
print(graph[9], 9 in graph, len(graph))   # a read alone created key 9
cnt = Counter("abc")
print(cnt["z"], "z" in cnt, len(cnt))      # Counter only returns 0
g = defaultdict(list, {"a": ["b"]})
try:
    for k in g:
        g["c"]                             # reading a missing key mid-loop
except RuntimeError as e:
    print("RuntimeError:", e)
```

Output

```text
[] True 1
0 False 3
RuntimeError: dictionary changed size during iteration
```

::: fold
**If you know JavaScript**

- JavaScript has no deque. An array's `shift()` shifts the rest, so people fake a line by moving a read position (a `head` index) instead. Taken cells stay in the array and keep using memory.
- What a defaultdict does is the same as writing `if (!m.has(k)) m.set(k, [])` before using a `Map`.
- What a Counter does is the same as `cnt[ch] = (cnt[ch] ?? 0) + 1`.
:::

## Check yourself

::: check
If the BFS line is a list and you take items with `pop(0)`, roughly how many cell moves does taking alone cost for N vertices?

Each take shifts every remaining cell, so (N-1) + (N-2) + … + 1, about N²/2. For N = 100,000 that is about 5 billion moves: a time limit. With a deque's `popleft`, no cell moves.
:::

::: check
After `d = defaultdict(int)`, what does `print(d["a"], len(d))` show? What changes with `d = Counter()`? Explain it in your own words.

The defaultdict prints `0 1`: reading inserted key "a" with 0. The Counter prints `0 0`: it returns 0 but inserts nothing.
:::

::: check
Rebuild it without looking: build a `defaultdict(list)` graph from an edge list, then run BFS from vertex 1 with a deque and print the visiting order.

Start with `q = deque([1])` and `seen = {1}`. Until the line is empty, take `u = q.popleft()`, and for each neighbor not yet seen, add it to `seen` and line it up with `q.append(v)`. For the graph above the order is 1, 2, 3.
:::
