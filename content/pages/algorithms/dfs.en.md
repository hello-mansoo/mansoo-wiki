---
{
  "title": "Depth-first search (DFS)",
  "summary": "Go down one path as far as you can; when you hit a dead end, step back to the spot you just came from."
}
---
## Why bother?

Say you're inside a maze. You pick a path and follow it to the end; at a dead end you go back to the last fork and take a path you haven't tried. Repeat that without skipping anything and you see the whole maze exactly once. That is depth-first search. It answers questions like these:

- **Which places can you reach** from the start? (connected groups, number of islands)
- Does the graph have a **loop (cycle)**?
- In what **order can tasks run** so that every task comes after the ones it depends on? (topological sort)
- How do you build **every possible case**, one path at a time? (backtracking)

If all you need is which places are reachable, breadth-first search (BFS) gives the same answer. What is special about DFS is that **the moment you enter** a place and **the moment you finish** it (after seeing all its neighbors) are clearly separate. Topological sort and cycle detection use that finish order.

## Names first

- **Depth-first search (DFS)**: a search that goes as deep as it can along one path, and on a dead end steps back to the previous place to try another path.
- **Graph**: dots (vertices) joined by lines (edges). Picture a subway map.
- **Visited set**: the dots already entered. It stops you from entering the same dot forever when there is a loop.
- **Stack**: a pile where the last thing put on is the first taken off. Last-in, first-out, or LIFO.
- **Call stack**: where a program piles up "where to return to" each time a function calls another. In a recursive DFS this pile is exactly "the path you are walking now".
- **Backtrack**: once a dot's neighbors are all seen, going back to the dot you came from.
- **Visit order (preorder)**: the order dots are first entered.
- **Finish order (postorder)**: the order dots are left after all their neighbors are seen.

In the Greek myth, Theseus unwound a ball of thread as he walked into the labyrinth. At a dead end he wound it back up to the last fork. That thread is the stack.

## Where we start

This is **the same graph** as on the breadth-first search page, so you can compare how the two walk it. We start at dot 1 and look at neighbors smallest number first.

| Dot | Neighbors |
|---|---|
| 1 | 2, 3 |
| 2 | 1, 4, 5 |
| 3 | 1, 5, 6 |
| 4 | 2 |
| 5 | 2, 3, 7 |
| 6 | 3 |
| 7 | 5 |

We haven't entered any dot yet. The visited set and the path are both empty.

## Step by step

One rule. **Look at the current dot's neighbors in order; the moment you meet one you haven't seen, go straight into it. When all neighbors are seen, go back to the dot before.**

::: sketch
```json
{"caption": "Depth-first search starting from 1", "kind": "graph", "algorithm": "dfs", "nodes": ["1", "2", "3", "4", "5", "6", "7"], "edges": [["1", "2"], ["1", "3"], ["2", "4"], ["2", "5"], ["3", "5"], ["3", "6"], ["5", "7"]], "start": "1"}
```
:::

The red ring is the current dot. Yellow means on the path you are walking now; pale gray means finished, all neighbors seen. Blue numbers say in which order each dot was entered, and thick blue lines show how each was first entered. The strip at the bottom is the path, which is the stack; its right end is the top. Try another start.

Run it to the end and the visit order is 1, 2, 4, 5, 3, 6, 7, and the finish order is 4, 6, 3, 7, 5, 2, 1. Breadth-first search saw dot 3 third; depth-first search reaches it only fifth, by way of 1 → 2 → 5.

Here is the same process written two ways: with recursion, and with a stack you manage yourself.

```python
graph = {1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 7], 6: [3], 7: [5]}

def dfs_recursive(start):
    visited = set()
    order = []      # order we first entered
    finish = []     # order we finished (all neighbors seen)
    def visit(u):
        visited.add(u)
        order.append(u)
        for v in graph[u]:
            if v not in visited:
                visit(v)
        finish.append(u)
    visit(start)
    return order, finish

def dfs_iterative(start):
    visited = set()
    order = []
    stack = [start]
    while stack:
        u = stack.pop()             # take the top (the last one pushed)
        if u in visited:
            continue
        visited.add(u)
        order.append(u)
        for v in reversed(graph[u]):   # push in reverse so the smallest ends up on top
            if v not in visited:
                stack.append(v)
    return order

order, finish = dfs_recursive(1)
print("recursive visit order:", order)
print("finish order:", finish)
print("stack visit order:", dfs_iterative(1))
```

Output

```text
recursive visit order: [1, 2, 4, 5, 3, 6, 7]
finish order: [4, 6, 3, 7, 5, 2, 1]
stack visit order: [1, 2, 4, 5, 3, 6, 7]
```

## Why it works

1. A recursive call leaves "how far through its neighbors the caller got" on the call stack.
2. So after diving deep and coming back, the caller **picks up right after the neighbor where it paused**. That's why dot 2 looks at 5 after returning from 4.
3. A stack hands back the last thing put on. So the search always goes deeper from "the most recently entered dot" first. That's where the name "depth-first" comes from.
4. A dot is marked visited the moment it is entered, so each dot is entered once. Even with a loop like 1-2-5-3-1, the search ends.
5. Each dot's neighbor list is scanned once. With V dots and E lines, the time is O(V + E). O(…) is Big-O notation: how the running time grows as the input grows.

::: why
The heart of DFS is "pile up where to go back to on a stack". Recursion is just a way of letting the language keep that pile for you.
:::

## Where it breaks

- **Forgetting the visited mark**: you follow a loop and enter the same dots forever.
- **In the stack version, when you mark changes the order**: mark dots **when pushing** and the same graph gives the visit order 1, 2, 4, 5, 7, 3, 6. Dot 3 is already marked while looking at dot 1, so dot 5 can't go into 3. The reachable dots are the same, but it is not the recursive DFS order. When the order is the answer (Baekjoon 1260), mark **when popping**.
- **A graph in separate pieces**: one start can't reach everything. Go through every dot and "start a DFS there if it isn't seen yet"; the number of starts is the number of pieces (connected components).
- **It is not the shortest path**: in the picture, dot 3 was reached by 1 → 2 → 5 → 3, but 1 → 3 is one step. Use breadth-first search for shortest distances.
- **Very deep graphs**: when dots form one long chain, recursion piles up that many calls. Python stops at its default limit of 1,000.

Here it is on a chain of 5,000 dots.

```python
import sys
n = 5000
chain = {i: [i + 1] for i in range(1, n)}
chain[n] = []
visited = set()
def visit(u):
    visited.add(u)
    for v in chain[u]:
        if v not in visited:
            visit(v)
try:
    visit(1)
    print("visited every node:", len(visited))
except RecursionError as e:
    print("RecursionError, nodes visited:", len(visited))
print("default recursion limit:", sys.getrecursionlimit())
```

Output

```text
RecursionError, nodes visited: 998
default recursion limit: 1000
```

There are two ways out: raise the limit with the `sys.setrecursionlimit` function, or manage the stack yourself like the `dfs_iterative` function above.

## Compared with

:::: compare
::: col
**DFS (a stack)**

Goes deeper from whatever was piled on last, so it follows one path to the end before coming back. On this graph the order is 1, 2, 4, 5, 3, 6, 7. Use it for finish order, every path, or finding loops.
:::
::: col
**BFS (a queue)**

Takes whoever joined the line first, so it sees near dots ring by ring. On this graph the order is 1, 2, 3, 4, 5, 6, 7. Use it for shortest distances when every move costs the same.
:::
::::

The only change is that the to-do list became a pile instead of a line, yet the walk looks completely different. Backtracking is DFS plus "undo what you changed on the way back".

::: fold
**If you know JavaScript**

The shape is the same as in Python. When it goes too deep, though, you get a `RangeError`. Here it is on a chain of 100,000 dots.

```javascript
const n = 100000;
const chain = {};
for (let i = 1; i < n; i++) chain[i] = [i + 1];
chain[n] = [];
const visited = new Set();
function visit(u) {
  visited.add(u);
  for (const v of chain[u]) {
    if (!visited.has(v)) visit(v);
  }
}
try {
  visit(1);
  console.log("reached every node:", visited.size);
} catch (e) {
  console.log(e.name + ":", e.message);
}
```

Output

```text
RangeError: Maximum call stack size exceeded
```

On this machine, Node v26 gave up after 5,190 dots. The limit depends on the engine, the function's size and the runtime settings, so it isn't a number to memorize. For deep graphs, JavaScript code also uses an array as a stack with `push` and `pop`.
:::

## Check yourself

::: check
After dot 4 finishes, why do we look at dot 2's next neighbor (5) and not dot 1's? Explain it in your own words.

Because dot 2 is the one that led into dot 4. The top of the path (the stack) is 2, and dot 2 had paused after neighbor 4. Coming back, it carries on from the next neighbor, 5.
:::

::: check
Start at dot 7 instead. What is the visit order? Work it out by hand, then set the start to 7 in the picture and check.

7, 5, 2, 1, 3, 6, 4. It goes 7 → 5 → 2 → 1 → 3 → 6 along one path, and only after backing up all the way to dot 2 does it enter 4.
:::

::: check
If neighbors were looked at largest number first, what would the visit order from 1 be?

1 → 3 → 6, back, then 3 → 5 → 7, back, then 5 → 2 → 4: so 1, 3, 6, 5, 7, 2, 4. Change the order you look at neighbors and the DFS order changes.
:::

::: check
Without looking, write the stack version of DFS again. What must you keep to get the same order as the recursive one?

Mark a dot when you pop it (skip it if it was already seen), and push neighbors in reverse so the smallest number ends up on top.
:::
