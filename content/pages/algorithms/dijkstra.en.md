---
{
  "title": "Dijkstra's algorithm",
  "summary": "When no cost is negative, settle the cheapest candidate one at a time to get the cheapest route from one start to every dot."
}
---
## Why bother?

How does a map app find the fastest way from home to work? When every road **takes a different amount of time (cost)**, the route through the fewest places is not necessarily the fastest. Breadth-first search (BFS) only counts "how many hops", so it gets these questions wrong. And building every possible route to compare them blows up fast.

Dijkstra's algorithm **settles, one at a time, the dot whose known cost is cheapest so far**, and ends with the cheapest cost from one start to every dot. There is one condition: **no road may have a negative cost**.

## Names first

- **Dijkstra's algorithm**: on a graph with no negative costs, settle the cheapest candidate one at a time to find the cheapest cost from one start to every dot. Edsger W. Dijkstra published it in a 1959 paper.
- **Graph**: dots (vertices) joined by lines (edges). Here the lines are roads.
- **Weighted graph**: a graph where every line (edge) carries a cost (weight), as in "the road from 2 to 4 costs 6".
- **Directed graph**: lines have arrows, so you can only go one way. Today's example is one.
- **Distance table (dist)**: for each dot, "the cheapest cost found so far". At first only the start has 0; everything else is infinity (∞, no route known yet).
- **Relaxation**: if going through some dot to the next one (cost to the dot you pass through + the road's cost) is cheaper than what the next dot has now, write down the cheaper cost.
- **Settle**: decide a dot's cost can't get any lower. A settled dot is never changed again.
- **Priority queue**: a structure that always hands out the smallest value first, no matter the order things went in. In Python it is built with the min-heap module `heapq`.
- **Stale entry**: an old candidate left in the heap after its dot's cost dropped further; it is now useless.
- **Big-O notation**: written O(…), it says how the running time grows as the input grows. With V dots and E roads, Dijkstra with a heap is O((V + E) log V).

Imagine every road is a fuse that takes as long to burn as the road is long. Light the start, and the fire reaches dots one by one, closest first. Dijkstra's algorithm follows that order by calculation.

## Where we start

Five dots and seven one-way roads. We start at dot 1.

| Road | Cost |
|---|---|
| 1 → 2 | 2 |
| 1 → 3 | 5 |
| 2 → 3 | 1 |
| 2 → 4 | 6 |
| 3 → 4 | 2 |
| 3 → 5 | 6 |
| 4 → 5 | 1 |

The distance table has 0 for dot 1 and ∞ everywhere else. The candidate list holds just "dot 1, cost 0".

| Dot | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Cost | 0 | ∞ | ∞ | ∞ | ∞ |

## Step by step

The rule has two lines. **Take the cheapest candidate and settle it. For each road leaving it, if going through it is cheaper than the cost written down, write the cheaper cost (relaxation).**

::: sketch
```json
{"caption": "Dijkstra from dot 1: a detour that turns out cheaper", "kind": "graph", "algorithm": "dijkstra", "directed": true, "nodes": ["1", "2", "3", "4", "5"], "edges": [["1", "2", 2], ["1", "3", 5], ["2", "3", 1], ["2", "4", 6], ["3", "4", 2], ["3", "5", 6], ["4", "5", 1]], "start": "1"}
```
:::

The red ring is the dot being settled. Yellow means a cost is written but not settled yet; pale gray means settled. Blue numbers are the cheapest cost found so far, and thick blue lines are the last road of that cheapest route. The gray number beside each line is that road's cost, and the candidate strip at the bottom shows "dot:cost", cheapest first. Try another start.

Watch for the moments a cost **gets rewritten**. Dot 3 starts at 5 by the direct road and drops to 3 through dot 2. Dot 4 drops from 8 to 5, and dot 5 from 9 to 6. The cheapest route to dot 5 is 1 → 2 → 3 → 4 → 5 (2 + 1 + 2 + 1 = 6). It passes through the most dots, yet it is the cheapest.

The candidate strip in the picture shows only the cheapest cost for each dot. The code builds its heap with Python's `heapq` module, which has no "lower the value of an entry already inside". So when a cost drops, the code pushes one more entry, and filters the old one out when it comes out: "bigger than the distance table, throw it away".

```python
import heapq

graph = {
    1: [(2, 2), (3, 5)],
    2: [(3, 1), (4, 6)],
    3: [(4, 2), (5, 6)],
    4: [(5, 1)],
    5: [],
}

def dijkstra(start):
    INF = float("inf")
    dist = {v: INF for v in graph}
    dist[start] = 0
    heap = [(0, start)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            print(f"pop ({d}, {u}) → stale, skip")
            continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
        print(f"pop ({d}, {u}) → heap {sorted(heap)}")
    return dist

print("shortest:", dijkstra(1))
```

Output

```text
pop (0, 1) → heap [(2, 2), (5, 3)]
pop (2, 2) → heap [(3, 3), (5, 3), (8, 4)]
pop (3, 3) → heap [(5, 3), (5, 4), (8, 4), (9, 5)]
pop (5, 3) → stale, skip
pop (5, 4) → heap [(6, 5), (8, 4), (9, 5)]
pop (6, 5) → heap [(8, 4), (9, 5)]
pop (8, 4) → stale, skip
pop (9, 5) → stale, skip
shortest: {1: 0, 2: 2, 3: 3, 4: 5, 5: 6}
```

The heap is printed sorted to make it easy to read. The heap list's real internal order can differ.

## Why it works

1. The cost that comes out (call it d) is the smallest of all remaining candidates.
2. Any other route here that passes through a dot not yet settled already costs at least d just to reach that dot.
3. With no negative costs, a route only gets more expensive as it goes on. So that route can't end up cheaper than d.
4. So **the first (non-stale) cost that comes out for a dot is its cheapest cost**, and it never changes again.
5. Each dot is settled once and each road is relaxed once. Pushing and popping the heap costs log V each, so the total is O((V + E) log V).

::: why
Breadth-first search's "first reached = shortest" holds because every cost is 1; Dijkstra's "first out = cheapest" holds because every cost is 0 or more. Both rest on the same fact: a route only ever gets longer as it goes.
:::

## Where it breaks

- **Negative costs**: reason 3 breaks. In the graph below, the real cheapest route is 1 → 3 → 2 → 4 = 1, but "settle the moment it comes out" leaves 2. It settles dot 2 at cost 1 before it ever sees the negative road 3 → 2 (cost −2).

```python
import heapq

graph = {1: [(2, 1), (3, 2)], 2: [(4, 1)], 3: [(2, -2)], 4: []}

def dijkstra_visited(start):
    dist = {v: float("inf") for v in graph}
    dist[start] = 0
    heap = [(0, start)]
    done = set()
    while heap:
        d, u = heapq.heappop(heap)
        if u in done:
            continue
        done.add(u)                      # settled the moment it comes out
        for v, w in graph[u]:
            if v not in done and d + w < dist[v]:   # settled nodes are never changed
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    return dist

print("dijkstra:", dijkstra_visited(1))
print("real cost 1→3→2:", 2 + (-2))
print("real cost 1→3→2→4:", 2 + (-2) + 1)
```

Output

```text
dijkstra: {1: 0, 2: 1, 3: 2, 4: 2}
real cost 1→3→2: 0
real cost 1→3→2→4: 1
```

The earlier "skip stale entries" version happens to get this small example right, reprocessing dot 2 and reaching dot 4 at 1 (we ran it to check). But then the same dot can be processed many times, and the time guarantee is gone. With negative costs, use Bellman-Ford.

- **All costs equal**: no heap needed. Breadth-first search is faster and simpler.
- **Leaving out the stale check**: the answer is still right, but a dot's roads get scanned again and again, so it slows down.
- **Unreachable dots**: their cost stays ∞ to the end. Match the output format (say, "INF") to the problem.
- **Finding the minimum without a heap**: scanning the whole distance table for the cheapest dot every time costs O(V²). That only wins when there are few dots and a great many roads.

## Compared with

:::: compare
::: col
**Breadth-first search (a queue)**

Takes whoever joined the line first and only lines up dots it hasn't seen. It guarantees the shortest route only when every road costs the same.
:::
::: col
**Dijkstra (a heap)**

Takes the cheapest candidate first and pushes a dot again when its cost drops. With costs of 0 or more, it guarantees the cheapest route even when roads differ.
:::
::::

Only two things changed from breadth-first search: the queue became a heap, and "line up only new dots" became "push whenever the cost drops". Compared with Bellman-Ford, Dijkstra settles each dot once and finishes fast, while Bellman-Ford settles nothing and repeats every road V − 1 times: slower, but it handles negative costs.

::: fold
**If you know JavaScript**

JavaScript's standard library has no heap. For coding tests you build a min-heap on an array yourself. Cell i's parent is (i − 1) ÷ 2 rounded down, and its children are cells 2i + 1 and 2i + 2.

```javascript
class MinHeap {
  constructor() { this.items = []; }
  get size() { return this.items.length; }
  push(x) {
    const a = this.items;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (a[p][0] <= a[i][0]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

const graph = { 1: [[2, 2], [3, 5]], 2: [[3, 1], [4, 6]], 3: [[4, 2], [5, 6]], 4: [[5, 1]], 5: [] };

function dijkstra(start) {
  const dist = {};
  for (const v in graph) dist[v] = Infinity;
  dist[start] = 0;
  const heap = new MinHeap();
  heap.push([0, start]);
  while (heap.size) {
    const [d, u] = heap.pop();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        heap.push([dist[v], v]);
      }
    }
  }
  return dist;
}

console.log(dijkstra(1));
```

Output

```text
{ '1': 0, '2': 2, '3': 3, '4': 5, '5': 6 }
```
:::

## Check yourself

::: check
In the code, after dot 2 comes out, the heap holds both (5, 3) and (3, 3). Why keep (5, 3) instead of deleting it? Is it harmless?

The `heapq` module can't find and change an entry in the middle of the heap, so pushing one more entry, (3, 3), is simpler. (3, 3) comes out first and handles dot 3; when (5, 3) comes out later, it is bigger than the 3 in the distance table and gets thrown away. So it is harmless.
:::

::: check
Set the start to dot 2 in the picture. What happens to dot 1? Guess the costs of dots 3, 4 and 5 first.

Dot 1 never gets a cost: every road points away from dot 1, so you can't get there from dot 2. Dot 3 costs 1, dot 4 costs 3 (2 → 3 → 4), and dot 5 costs 4 (2 → 3 → 4 → 5).
:::

::: check
Change the cost of road 1 → 3 from 5 to 2. What are the cheapest costs of dots 3, 4 and 5? Work it out by hand first.

Dot 3 is 2, since the direct road (2) beats 1 → 2 → 3 (3). Dot 4 is 2 + 2 = 4, and dot 5 is 4 + 1 = 5.
:::

::: check
Using the negative example above, explain in your own words why "settled the moment it comes out" breaks with negative costs.

After dot 2 is settled at cost 1, a cheaper way back appears: through dot 3 (cost 2), which hasn't come out yet, and the road of cost −2, for a total of 0. If routes can get cheaper as they go, "smallest right now" no longer means "final".
:::
