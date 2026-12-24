## What you will learn

You get a coding-test problem. Where do you start? Look at how big the input is, decide what to store, and decide what changes in one step; then the solution starts to show. This topic follows how each data structure holds its values, and in what order searching, sorting, graph and design techniques change those values, one step at a time from the starting state.

## Suggested order

1. **Basics**: settle "how fast does it need to be?" first with [time complexity](/wiki/algorithms/time-complexity). [Recursion and the call stack](/wiki/algorithms/recursion-call-stack) comes back later, when you read depth-first search and dynamic programming.
2. **Data structures**: after arrays, stacks and queues, see what a [hash table](/wiki/algorithms/hash-table), a [heap and priority queue](/wiki/algorithms/heap) and [union-find](/wiki/algorithms/union-find) each make fast.
3. **Searching and sorting**: [binary search](/wiki/algorithms/binary-search) → parametric search → comparing sorts, then [prefix sums](/wiki/algorithms/prefix-sum) and [two pointers](/wiki/algorithms/two-pointers).
4. **Graphs**: read [breadth-first search (BFS)](/wiki/algorithms/bfs) → [depth-first search (DFS)](/wiki/algorithms/dfs) → topological sort → [Dijkstra's algorithm](/wiki/algorithms/dijkstra). The minimum spanning tree is easier once you have seen union-find.
5. **Design techniques**: start from brute force, then move on to [greedy and the exchange argument](/wiki/algorithms/greedy) and [dynamic programming](/wiki/algorithms/dynamic-programming).
6. **Short notes**: check with numbers why comparison sorting can't get any faster, and why hash collisions show up sooner than you'd expect.
7. **Problems**: try what you learned on real problems. [Baekjoon 1260: DFS and BFS](/wiki/algorithms/boj-1260) is a good first one.

## Questions to carry

- For this input size, how much complexity can you afford?
- At each step, what is stored and what changes?
- Why does this rule guarantee the answer? Try saying it with an exchange argument (swapping in the other choice never makes things worse) or an invariant (a property that stays true at every step).

The table of contents is in the suggested order. The map below and "Links to other topics" show why the pages connect, with a reason for each link.
