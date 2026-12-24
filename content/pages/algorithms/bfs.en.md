---
{
  "title": "Breadth-first search (BFS)",
  "summary": "Look at the nearest places first, one ring at a time."
}
---
## Why bother?

Sometimes you want the fewest moves out of a maze, or how many hops separate you from a friend of a friend of a friend. Trying every path and picking the shortest blows up fast. BFS looks at near places before far ones, so **the first time it reaches a place, that distance is already the shortest**. That holds only when every move costs the same; more on that below.

## Names first

- **Breadth-first search (BFS)**: visiting places nearest-first, widening one ring at a time.
- **Graph**: dots (vertices) joined by lines (edges). Picture a subway map.
- **Queue**: a line where whoever joined first leaves first. First-in, first-out, or FIFO.
- **Distance table (dist)**: how many steps each place is from the start. Anything written here counts as "already seen".

Drop a stone in a pond and the ripples spread one ring at a time. BFS visits places in exactly that order.

## Where we start

A graph with 7 dots and 7 lines. We start at 1.

| Dot | Neighbors |
|---|---|
| 1 | 2, 3 |
| 2 | 1, 4, 5 |
| 3 | 1, 5, 6 |
| 4 | 2 |
| 5 | 2, 3, 7 |
| 6 | 3 |
| 7 | 5 |

Only 1 is in line, and the distance table says just "1: 0 steps".

## Step by step

One rule. **Take whoever is at the front of the line; for each neighbor you haven't seen, write "distance + 1" and send it to the back.** Repeat until the line is empty.

::: sketch
```json
{"caption": "Breadth-first search starting from 1", "kind": "graph", "algorithm": "bfs", "nodes": ["1", "2", "3", "4", "5", "6", "7"], "edges": [["1", "2"], ["1", "3"], ["2", "4"], ["2", "5"], ["3", "5"], ["3", "6"], ["5", "7"]], "start": "1"}
```
:::

Yellow means waiting in line, pale gray means taken out and done, and the red ring is the one just taken. Blue numbers are steps from the start; thick blue lines are how each dot was first reached. Try another start.

## Why it works

1. The line is always sorted by distance: the 0-step dot, then the 1-step ones, then the 2-step ones.
2. When we take out a d-step dot, everything it adds is d+1 steps away and goes to the back, so the order never tangles.
3. So a dot is first met from its nearest neighbor. If a shorter way existed, the dot before it on that way would have come out first.

::: why
Two things together make the first distance the shortest: we write the distance when a dot joins the line, and the line lets dots out in the order they joined.
:::

## Where it breaks

- If moves cost different amounts (1 minute here, 5 there), BFS gives wrong answers. Use Dijkstra's algorithm instead.
- If you write the distance when you *take a dot out*, the same dot can join the line twice. Write it **when it joins the line**.
- Dots you can't reach never show up in the table. That's how you know they're unreachable.
- With V dots and E lines, each is looked at once, so the time is O(V+E). O(…) is Big-O notation: how the running time grows as the input grows.

Here it is in code.

```python
from collections import deque

graph = {1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 7], 6: [3], 7: [5]}

def bfs(start):
    dist = {start: 0}           # distance table = dots already seen
    line = deque([start])       # the line (queue)
    while line:
        here = line.popleft()   # take from the front
        for nxt in graph[here]:
            if nxt not in dist:              # only dots we haven't seen
                dist[nxt] = dist[here] + 1
                line.append(nxt)             # send to the back
    return dist

print(bfs(1))
```

Output

```text
{1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2, 7: 3}
```

## Compared with

:::: compare
::: col
**BFS (a queue)**

Takes whoever joined first, so it sees near dots ring by ring. Use it for shortest distances when every move costs the same.
:::
::: col
**DFS (a stack)**

Takes whatever was stacked last, so it dives down one path before backing up. Use it to visit every case or find connected groups.
:::
::::

Dijkstra's algorithm takes "the closest dot so far" instead of the front of the line. Use it instead of BFS when moves cost different amounts.

::: fold
**If you know JavaScript**

JavaScript has no deque. Taking the front with `shift()` moves every other element each time, so long lines get slow. Move a "front" index instead.

```javascript
const graph = { 1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 7], 6: [3], 7: [5] };

function bfs(start) {
  const dist = new Map([[start, 0]]);
  const line = [start];
  for (let head = 0; head < line.length; head++) {
    const here = line[head];
    for (const next of graph[here]) {
      if (!dist.has(next)) {
        dist.set(next, dist.get(here) + 1);
        line.push(next);
      }
    }
  }
  return dist;
}

console.log(Object.fromEntries(bfs(1)));
```

Output

```text
{ '1': 0, '2': 1, '3': 1, '4': 2, '5': 2, '6': 2, '7': 3 }
```
:::

## Check yourself

::: check
Start at 4 instead. How many steps to 7? Guess first, then set the start to 4 in the picture and check.

Three steps: 4 → 2 → 5 → 7.
:::

::: check
Why would writing the distance "on the way out" let a dot join the line twice? Say it in your own words.

Dot 5 is a neighbor of both 2 and 3. If its distance isn't written until it comes out, it looks "new" both when 2 comes out and when 3 comes out, so it joins the line twice.
:::

::: check
Rebuild it without looking: draw just the line and the distance table on paper and run BFS from 1 to the end.

The line goes [1] → [2, 3] → [3, 4, 5] → [4, 5, 6] → [5, 6] → [6, 7] → [7] → [].
:::
