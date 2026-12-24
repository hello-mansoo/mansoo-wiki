---
{
  "title": "Topological sort",
  "summary": "Line up the dots of a directed graph so that every \"A before B\" rule is kept."
}
---
## Why bother?

"You must take Data Structures before Algorithms." "This file must compile before that one." When there are many such **before/after rules**, how do you find one order that keeps them all? Slotting them in by hand, one rule at a time, keeps forcing you to move what you already placed. Topological sort takes out "a job with nothing blocking it" one at a time and solves it in one pass.

## Names first

- **Topological sort**: lining up the dots of a directed graph so that for every edge A→B, A comes before B.
- **Directed graph**: a graph whose edges have a direction. Edge A→B means "A before B".
- **Directed acyclic graph (DAG)**: a directed graph with no loop (cycle) that brings you back where you started. Topological sort only works on a DAG.
- **In-degree**: the number of edges coming into a dot. Read it as "how many earlier jobs are not done yet".
- **Kahn's algorithm**: put the in-degree-0 dots in a queue and take them out one by one. Published by A. B. Kahn in 1962.

Think of getting dressed. Socks before shoes, shirt before tie. Put on whatever has nothing blocking it, one piece at a time.

## Step by step

There are 6 jobs and 6 rules (1→2, 1→3, 6→3, 2→4, 3→4, 4→5). The starting in-degrees:

| Dot | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| In-degree | 0 | 1 | 2 | 2 | 1 | 0 |

One rule: **take the dot at the front of the queue and append it to the order; lower the in-degree of each dot after it by 1, and send any that reach 0 to the back of the queue.** At the start, the in-degree-0 dots 1 and 6 wait in the queue in number order.

::: sketch
```json
{"caption": "Topological sort of 6 dots: taking in-degree-0 dots through a queue (Kahn)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start", "add": [{"id": "e12", "type": "arrow", "x": 106.0, "y": 70.0, "x2": 201.0, "y2": 70.0}, {"id": "e13", "type": "arrow", "x": 100.3, "y": 86.2, "x2": 207.4, "y2": 171.9}, {"id": "e63", "type": "arrow", "x": 106.0, "y": 190.0, "x2": 201.0, "y2": 190.0}, {"id": "e24", "type": "arrow", "x": 254.1, "y": 79.7, "x2": 353.1, "y2": 119.2}, {"id": "e34", "type": "arrow", "x": 254.1, "y": 180.3, "x2": 353.1, "y2": 140.8}, {"id": "e45", "type": "arrow", "x": 406.0, "y": 130.0, "x2": 501.0, "y2": 130.0}, {"id": "n1", "type": "circle", "x": 80, "y": 70, "r": 26, "label": "1", "tone": "yellow", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4"}, {"id": "n5", "type": "circle", "x": 530, "y": 130, "r": 26, "label": "5"}, {"id": "n6", "type": "circle", "x": 80, "y": 190, "r": 26, "label": "6", "tone": "yellow", "fill": "hachure"}, {"id": "d1", "type": "text", "x": 54, "y": 114, "size": 18, "tone": "mute", "label": "in 0"}, {"id": "d2", "type": "text", "x": 204, "y": 114, "size": 18, "tone": "mute", "label": "in 1"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "mute", "label": "in 2"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "mute", "label": "in 2"}, {"id": "d5", "type": "text", "x": 504, "y": 174, "size": 18, "tone": "mute", "label": "in 1"}, {"id": "d6", "type": "text", "x": 54, "y": 234, "size": 18, "tone": "mute", "label": "in 0"}, {"id": "lq", "type": "text", "x": 24, "y": 296, "size": 20, "tone": "mute", "label": "queue"}, {"id": "lo", "type": "text", "x": 24, "y": 354, "size": 20, "tone": "mute", "label": "order"}, {"id": "q1", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "1", "tone": "yellow", "fill": "hachure"}, {"id": "q6", "type": "box", "x": 152, "y": 276, "w": 44, "h": 40, "label": "6", "tone": "yellow", "fill": "hachure"}], "note": "An arrow A → B means 'A before B'. The 'in' number under each dot counts the earlier jobs it still waits for. Only dots waiting for nothing (1, 6) go into the queue to start.", "guess": {"ask": "Which dot comes out first?", "choices": ["1", "6"], "answer": ["1"]}}, {"title": "take 1", "add": [{"id": "e12", "type": "arrow", "x": 106.0, "y": 70.0, "x2": 201.0, "y2": 70.0, "tone": "red"}, {"id": "e13", "type": "arrow", "x": 100.3, "y": 86.2, "x2": 207.4, "y2": 171.9, "tone": "red"}, {"id": "n1", "type": "circle", "x": 80, "y": 70, "r": 26, "label": "1", "tone": "red"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "d2", "type": "text", "x": 204, "y": 114, "size": 18, "tone": "red", "label": "in 0"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "red", "label": "in 1"}, {"id": "q6", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "6", "tone": "yellow", "fill": "hachure"}, {"id": "q2", "type": "box", "x": 152, "y": 276, "w": 44, "h": 40, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 100, "y": 334, "w": 44, "h": 40, "label": "1", "tone": "blue"}], "note": "Take 1 from the front of the queue and append it to the order. With 1 done, each dot after it waits for one less (2: 1→0, 3: 2→1). 2 hits 0 and ==joins the back of the queue==.", "remove": ["q1"], "guess": {"ask": "Next we take 6. Does 3 join the queue?", "choices": ["joins", "not yet"], "answer": ["joins"]}}, {"title": "take 6", "add": [{"id": "e12", "type": "arrow", "x": 106.0, "y": 70.0, "x2": 201.0, "y2": 70.0, "tone": "gray"}, {"id": "e13", "type": "arrow", "x": 100.3, "y": 86.2, "x2": 207.4, "y2": 171.9, "tone": "gray"}, {"id": "e63", "type": "arrow", "x": 106.0, "y": 190.0, "x2": 201.0, "y2": 190.0, "tone": "red"}, {"id": "n1", "type": "circle", "x": 80, "y": 70, "r": 26, "label": "1", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "n6", "type": "circle", "x": 80, "y": 190, "r": 26, "label": "6", "tone": "red"}, {"id": "d2", "type": "text", "x": 204, "y": 114, "size": 18, "tone": "mute", "label": "in 0"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "red", "label": "in 0"}, {"id": "q2", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "q3", "type": "box", "x": 152, "y": 276, "w": 44, "h": 40, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "o6", "type": "box", "x": 152, "y": 334, "w": 44, "h": 40, "label": "6", "tone": "blue"}], "note": "Take 6 from the front of the queue and append it to the order. With 6 done, each dot after it waits for one less (3: 1→0). 3 hits 0 and ==joins the back of the queue==.", "remove": ["q6"], "guess": {"ask": "Next we take 2. Does 4 join the queue?", "choices": ["joins", "not yet"], "answer": ["not yet"]}}, {"title": "take 2", "add": [{"id": "e63", "type": "arrow", "x": 106.0, "y": 190.0, "x2": 201.0, "y2": 190.0, "tone": "gray"}, {"id": "e24", "type": "arrow", "x": 254.1, "y": 79.7, "x2": 353.1, "y2": 119.2, "tone": "red"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2", "tone": "red"}, {"id": "n6", "type": "circle", "x": 80, "y": 190, "r": 26, "label": "6", "tone": "blue"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "mute", "label": "in 0"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "red", "label": "in 1"}, {"id": "q3", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 204, "y": 334, "w": 44, "h": 40, "label": "2", "tone": "blue"}], "note": "Take 2 from the front of the queue and append it to the order. With 2 done, each dot after it waits for one less (4: 2→1). 4 still waits for **1**, so it can't join yet.", "remove": ["q2"], "guess": {"ask": "Next we take 3. Does 4 join the queue?", "choices": ["joins", "not yet"], "answer": ["joins"]}}, {"title": "take 3", "add": [{"id": "e24", "type": "arrow", "x": 254.1, "y": 79.7, "x2": 353.1, "y2": 119.2, "tone": "gray"}, {"id": "e34", "type": "arrow", "x": 254.1, "y": 180.3, "x2": 353.1, "y2": 140.8, "tone": "red"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3", "tone": "red"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "red", "label": "in 0"}, {"id": "q4", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "o3", "type": "box", "x": 256, "y": 334, "w": 44, "h": 40, "label": "3", "tone": "blue"}], "note": "Take 3 from the front of the queue and append it to the order. With 3 done, each dot after it waits for one less (4: 1→0). 4 hits 0 and ==joins the back of the queue==.", "remove": ["q3"]}, {"title": "take 4", "add": [{"id": "e34", "type": "arrow", "x": 254.1, "y": 180.3, "x2": 353.1, "y2": 140.8, "tone": "gray"}, {"id": "e45", "type": "arrow", "x": 406.0, "y": 130.0, "x2": 501.0, "y2": 130.0, "tone": "red"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3", "tone": "blue"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4", "tone": "red"}, {"id": "n5", "type": "circle", "x": 530, "y": 130, "r": 26, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "mute", "label": "in 0"}, {"id": "d5", "type": "text", "x": 504, "y": 174, "size": 18, "tone": "red", "label": "in 0"}, {"id": "q5", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "o4", "type": "box", "x": 308, "y": 334, "w": 44, "h": 40, "label": "4", "tone": "blue"}], "note": "Take 4 from the front of the queue and append it to the order. With 4 done, each dot after it waits for one less (5: 1→0). 5 hits 0 and ==joins the back of the queue==.", "remove": ["q4"]}, {"title": "take 5", "add": [{"id": "e45", "type": "arrow", "x": 406.0, "y": 130.0, "x2": 501.0, "y2": 130.0, "tone": "gray"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4", "tone": "blue"}, {"id": "n5", "type": "circle", "x": 530, "y": 130, "r": 26, "label": "5", "tone": "red"}, {"id": "d5", "type": "text", "x": 504, "y": 174, "size": 18, "tone": "mute", "label": "in 0"}, {"id": "o5", "type": "box", "x": 360, "y": 334, "w": 44, "h": 40, "label": "5", "tone": "blue"}, {"id": "qe", "type": "text", "x": 100, "y": 296, "size": 20, "tone": "mute", "label": "(empty)"}], "note": "Take 5 and append it. Nothing comes after it and the queue is empty, so we're done. The order 1, 6, 2, 3, 4, 5 respects every arrow.", "remove": ["q5"]}]}
```
:::

Yellow dots wait in the queue, red is the dot just taken, and blue dots are already in the order. The number under each dot is its remaining in-degree. Dot 4 reaches 0, and joins the queue, only after **both** 2 and 3 are done.

```python
from collections import deque

def kahn(n, edges):
    graph = {v: [] for v in range(1, n + 1)}
    indeg = {v: 0 for v in range(1, n + 1)}
    for a, b in edges:
        graph[a].append(b)
        indeg[b] += 1                # how many earlier jobs b waits for
    q = deque(v for v in range(1, n + 1) if indeg[v] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indeg[v] -= 1
            if indeg[v] == 0:        # nothing left to wait for: join the back
                q.append(v)
    return order

edges = [(1, 2), (1, 3), (6, 3), (2, 4), (3, 4), (4, 5)]
print("order:", kahn(6, edges))
print("with a cycle:", kahn(6, edges + [(5, 2)]))
```

Output

```text
order: [1, 6, 2, 3, 4, 5]
with a cycle: [1, 6, 3]
```

## Why it works

1. A dot joins the queue when its in-degree hits 0, that is, only after **every dot before it is already in the order**.
2. So no dot ever comes out before a dot that must precede it. For every edge A→B, A is ahead of B.
3. Each dot is taken once and each edge lowers a count once, so the time is O(V + E), where V is the number of dots and E the number of edges.

## Where it breaks

- **A cycle stalls it**: add the edge 5→2 and 2, 4 and 5 wait on each other, so their in-degrees never reach 0. The order stops at three dots, `[1, 6, 3]`. **If the order is shorter than the number of dots, there's a cycle**: use that as your test.
- **The answer isn't unique**: 1 and 6 have no rule between them, so taking 6 first is also right. If a problem says "smallest number first", use a heap (priority queue) instead of a plain queue.
- **Depth-first search (DFS) works too**: reverse the order in which DFS finishes the dots and you also get a topological order. It gives a different line than Kahn's on this graph, but it still keeps every edge's direction.

```python
edges = [(1, 2), (1, 3), (6, 3), (2, 4), (3, 4), (4, 5)]
graph = {v: [] for v in range(1, 7)}
for a, b in edges:
    graph[a].append(b)
seen, finished = set(), []

def dfs(u):
    seen.add(u)
    for v in graph[u]:
        if v not in seen:
            dfs(v)
    finished.append(u)               # finishes only after everything after it has finished

for v in range(1, 7):
    if v not in seen:
        dfs(v)
print("finish order:", finished)
print("reversed:", finished[::-1])
```

Output

```text
finish order: [5, 4, 2, 3, 1, 6]
reversed: [6, 1, 3, 2, 4, 5]
```

## Compared with

The code looks almost exactly like breadth-first search (BFS). The difference is what earns a place in the queue: BFS adds "a dot seen for the first time"; topological sort adds "a dot that has nothing left to wait for".

::: fold
**If you know JavaScript**

- ES modules run the modules you import first, which is the same ordering problem over module dependencies.
- Build the queue from an array plus a "front" index. `shift()` moves every remaining element each time, so it gets slow.
:::

## Check yourself

::: check
Why do only in-degree-0 dots go into the queue? Explain in your own words what breaks if a dot with in-degree 1 goes in.

In-degree 1 means one earlier dot isn't finished. Putting this dot in the order first breaks that edge's direction (the earlier one must come first).
:::

::: check
How can Kahn's algorithm alone tell you whether there's a cycle?

Count the dots in the order. If there are fewer than the number of dots, the rest are inside a cycle that waits on itself, or behind one.
:::

::: check
Redo it without looking: rebuild the in-degree table, then find the order you get if 6 comes out before 1.

Taking 6 makes 3 drop to 1; taking 1 makes 2 and 3 drop to 0, so the queue is 2, 3. Then 2, 3, 4, 5, so the order is 6, 1, 2, 3, 4, 5.
:::
