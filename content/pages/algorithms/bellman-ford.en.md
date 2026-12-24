---
{
  "title": "Bellman-Ford algorithm",
  "summary": "Relax every edge V−1 times over to get shortest distances even with negative edges, and catch negative cycles."
}
---
## Why bother?

Some graphs have edges with negative costs, roads that pay you to take them. Can you still find shortest distances there? Dijkstra's algorithm rests on "once a dot is taken out, its distance is final", and negative edges can break that, giving wrong answers. Bellman-Ford never finalizes anything; it **relaxes every edge again and again**. It's slower, but it handles negative edges and also tells you whether there's a loop whose cost keeps shrinking as you go around.

## Names first

- **Bellman-Ford algorithm**: relax the whole edge list a fixed number of times to get shortest distances from one start to every dot. With V dots and E edges, the time is O(V·E).
- **Relaxation**: for an edge u→v with cost w, if "distance of u + w" is less than v's distance, lower v's distance to it.
- **Round**: one pass over the whole edge list.
- **Negative cycle**: a loop whose costs add up to less than zero. Going around it forever lowers distances forever, so there's no shortest distance.

Think of news spreading. In each round, everyone tells their neighbors the shortest route they know, once. Round after round, good news reaches farther.

## Step by step

4 dots, 4 edges, listed on purpose in a "learn it late" order: ① 2→4 (2), ② 3→2 (−3), ③ 1→2 (4), ④ 1→3 (5). At first only the start, 1, has distance 0; the rest are ∞ (unknown). The rule: **run V − 1 = 3 rounds, each relaxing edges ① to ④ in order. If one more round still lowers something, there's a negative cycle.**

::: sketch
```json
{"caption": "Bellman-Ford from 1: relaxing the whole edge list, round after round", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start", "add": [{"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0}, {"id": "e1", "type": "arrow", "x": 250.0, "y": 244.0, "x2": 250.0, "y2": 99.0}, {"id": "e2", "type": "arrow", "x": 102.4, "y": 156.8, "x2": 225.0, "y2": 84.7}, {"id": "e3", "type": "arrow", "x": 102.4, "y": 183.2, "x2": 225.0, "y2": 255.3}, {"id": "n1", "type": "circle", "x": 80, "y": 170, "r": 26, "label": "1"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "mute", "label": "① 2"}, {"id": "c1", "type": "text", "x": 262, "y": 170, "size": 19, "tone": "mute", "label": "② −3"}, {"id": "c2", "type": "text", "x": 124, "y": 100, "size": 19, "tone": "mute", "label": "③ 4"}, {"id": "c3", "type": "text", "x": 124, "y": 238, "size": 19, "tone": "mute", "label": "④ 5"}, {"id": "d1", "type": "text", "x": 34, "y": 222, "size": 19, "tone": "blue", "label": "dist 0"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "dist ∞"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "blue", "label": "dist ∞"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "blue", "label": "dist ∞"}, {"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2"}, {"id": "l1", "type": "text", "x": 486, "y": 176, "size": 19, "label": "② 3→2  −3"}, {"id": "l2", "type": "text", "x": 486, "y": 212, "size": 19, "label": "③ 1→2  4"}, {"id": "l3", "type": "text", "x": 486, "y": 248, "size": 19, "label": "④ 1→3  5"}, {"id": "lh", "type": "text", "x": 486, "y": 100, "size": 19, "tone": "mute", "label": "edge order"}, {"id": "n1", "type": "circle", "x": 80, "y": 170, "r": 26, "label": "1", "tone": "blue"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "start at 1: distance 0, the rest unknown (∞)"}], "note": "Only the start, 1, has distance 0; the rest are ∞ (unknown). Each round relaxes the edge list on the right in order, ① to ④. With 4 dots, 3 rounds are enough; round 4 is the check.", "guess": {"ask": "Round 1 looks at ① (2→4) first. What happens?", "choices": ["dist of 4 = 2", "skipped (2 is ∞)"], "answer": ["skipped (2 is ∞)"]}}, {"title": "round 1", "add": [{"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l2", "type": "text", "x": 486, "y": 212, "size": 19, "label": "③ 1→2  4", "tone": "red"}, {"id": "e2", "type": "arrow", "x": 102.4, "y": 156.8, "x2": 225.0, "y2": 84.7, "tone": "red"}, {"id": "c2", "type": "text", "x": 124, "y": 100, "size": 19, "tone": "red", "label": "③ 4"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "red", "label": "dist 4"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2", "tone": "red"}, {"id": "l3", "type": "text", "x": 486, "y": 248, "size": 19, "label": "④ 1→3  5", "tone": "red"}, {"id": "e3", "type": "arrow", "x": 102.4, "y": 183.2, "x2": 225.0, "y2": 255.3, "tone": "red"}, {"id": "c3", "type": "text", "x": 124, "y": 238, "size": 19, "tone": "red", "label": "④ 5"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "red", "label": "dist 5"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "1→2: 0 + 4 = 4 / 1→3: 0 + 5 = 5", "tone": "red"}], "note": "Round 1. ①, ② are skipped: their start is still ∞. ③ 1→2: 0 + 4 = 4 < ∞, so the distance of 2 becomes **4** / ④ 1→3: 0 + 5 = 5 < ∞, so the distance of 3 becomes **5**.", "guess": {"ask": "Which dot's distance changes in round 2?", "choices": ["2", "3", "4", "none"], "answer": ["4"]}}, {"title": "round 2 ①", "add": [{"id": "l2", "type": "text", "x": 486, "y": 212, "size": 19, "label": "③ 1→2  4"}, {"id": "l3", "type": "text", "x": 486, "y": 248, "size": 19, "label": "④ 1→3  5"}, {"id": "e2", "type": "arrow", "x": 102.4, "y": 156.8, "x2": 225.0, "y2": 84.7}, {"id": "e3", "type": "arrow", "x": 102.4, "y": 183.2, "x2": 225.0, "y2": 255.3}, {"id": "c2", "type": "text", "x": 124, "y": 100, "size": 19, "tone": "mute", "label": "③ 4"}, {"id": "c3", "type": "text", "x": 124, "y": 238, "size": 19, "tone": "mute", "label": "④ 5"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "dist 4"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "blue", "label": "dist 5"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2", "tone": "red"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0, "tone": "red"}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "red", "label": "① 2"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "red", "label": "dist 6"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "2→4: 4 + 2 = 6", "tone": "red"}], "note": "Round 2. ① 2→4: 4 + 2 = 6 < ∞, so the distance of 4 becomes **6**.", "guess": {"ask": "Next, ② (3→2, −3). What does the distance of 2 become?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "round 2 ②", "add": [{"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "mute", "label": "① 2"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "blue", "label": "dist 6"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l1", "type": "text", "x": 486, "y": 176, "size": 19, "label": "② 3→2  −3", "tone": "red"}, {"id": "e1", "type": "arrow", "x": 250.0, "y": 244.0, "x2": 250.0, "y2": 99.0, "tone": "red"}, {"id": "c1", "type": "text", "x": 262, "y": 170, "size": 19, "tone": "red", "label": "② −3"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "red", "label": "dist 2"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "3→2: 5 − 3 = 2", "tone": "red"}], "note": "Round 2. ② 3→2: 5 + (−3) = 2 < 4, so the distance of 2 becomes **2**.", "guess": {"ask": "Which dot's distance changes in round 3?", "choices": ["2", "3", "4", "none"], "answer": ["4"]}}, {"title": "round 3 ①", "add": [{"id": "l1", "type": "text", "x": 486, "y": 176, "size": 19, "label": "② 3→2  −3"}, {"id": "e1", "type": "arrow", "x": 250.0, "y": 244.0, "x2": 250.0, "y2": 99.0}, {"id": "c1", "type": "text", "x": 262, "y": 170, "size": 19, "tone": "mute", "label": "② −3"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "dist 2"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4"}, {"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2", "tone": "red"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0, "tone": "red"}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "red", "label": "① 2"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "red", "label": "dist 4"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4", "tone": "red"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "2→4: 2 + 2 = 4", "tone": "red"}], "note": "Round 3. ① 2→4: 2 + 2 = 4 < 6, so the distance of 4 becomes **4**. 1 → 3 → 2 → 4 uses 3 edges, so with this edge order the right value only appears in round 3.", "guess": {"ask": "In round 4 (the check), does anything still shrink?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "round 4: check", "add": [{"id": "l0", "type": "text", "x": 486, "y": 140, "size": 19, "label": "① 2→4  2"}, {"id": "e0", "type": "arrow", "x": 276.0, "y": 70.0, "x2": 391.0, "y2": 70.0}, {"id": "c0", "type": "text", "x": 318, "y": 50, "size": 19, "tone": "mute", "label": "① 2"}, {"id": "n1", "type": "circle", "x": 80, "y": 170, "r": 26, "label": "1", "tone": "blue"}, {"id": "n2", "type": "circle", "x": 250, "y": 70, "r": 26, "label": "2", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 250, "y": 270, "r": 26, "label": "3", "tone": "blue"}, {"id": "n4", "type": "circle", "x": 420, "y": 70, "r": 26, "label": "4", "tone": "blue"}, {"id": "d1", "type": "text", "x": 34, "y": 222, "size": 19, "tone": "blue", "label": "dist 0"}, {"id": "d2", "type": "text", "x": 222, "y": 26, "size": 19, "tone": "blue", "label": "dist 2"}, {"id": "d3", "type": "text", "x": 222, "y": 316, "size": 19, "tone": "blue", "label": "dist 5"}, {"id": "d4", "type": "text", "x": 392, "y": 26, "size": 19, "tone": "blue", "label": "dist 4"}, {"id": "calc", "type": "text", "x": 24, "y": 356, "size": 20, "label": "shortest  1: 0   2: 2   3: 5   4: 4", "tone": "blue"}], "note": "In round 4 no edge from ① to ④ shortens anything. So there's no negative cycle, and the distances 0, 2, 5, 4 are the shortest. A round with no change means you can stop right there."}]}
```
:::

Red edges and numbers mark where a distance just went down. The edge list is on the right, and the blue text beside each dot is its best known distance.

```python
def bellman_ford(n, edges, start):
    INF = float("inf")
    dist = {v: INF for v in range(1, n + 1)}
    dist[start] = 0
    for rnd in range(1, n + 1):          # n-1 rounds suffice; round n is the check
        changed = False
        for u, v, w in edges:
            if dist[u] != INF and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w     # relax
                changed = True
        print(f"round {rnd}:", dist)
        if not changed:
            return dist, False
    return dist, True                      # still shrinking in round n: negative cycle

edges = [(2, 4, 2), (3, 2, -3), (1, 2, 4), (1, 3, 5)]
dist, neg = bellman_ford(4, edges, 1)
print("negative cycle:", neg)
print()
dist, neg = bellman_ford(4, edges + [(4, 3, -2)], 1)
print("negative cycle:", neg)
```

Output

```text
round 1: {1: 0, 2: 4, 3: 5, 4: inf}
round 2: {1: 0, 2: 2, 3: 5, 4: 6}
round 3: {1: 0, 2: 2, 3: 5, 4: 4}
round 4: {1: 0, 2: 2, 3: 5, 4: 4}
negative cycle: False

round 1: {1: 0, 2: 4, 3: 5, 4: inf}
round 2: {1: 0, 2: 2, 3: 4, 4: 6}
round 3: {1: 0, 2: 1, 3: 2, 4: 4}
round 4: {1: 0, 2: -1, 3: 1, 4: 3}
negative cycle: True
```

The second run adds the edge 4→3 (cost −2), so the loop 3 → 2 → 4 → 3 sums to −3 + 2 − 2 = −3. Distances keep shrinking in round 4.

## Why it works

1. With no negative cycle, a shortest path never visits a dot twice: cutting out a loop can't make it costlier. So a shortest path has at most V − 1 edges.
2. Each round looks at every edge. So after round k, "the shortest distance using at most k edges" is in place.
3. So after V − 1 rounds every dot is right. If anything still shrinks after that, a path with V or more edges is shorter, which means it went around a negative loop.

## Where it breaks

- **Don't skip the ∞ check**: skip edges whose start is still ∞. If you use a big integer instead of ∞, "big number + negative" becomes smaller than the big number, and an unreachable dot can look reached.
- **Negative cycles you can't reach from the start**: they don't touch the distance table, so the check misses them. To ask "is there a negative cycle anywhere?", start every dot at distance 0.
- **It's slow**: 500 dots and 6,000 edges is about 3 million relaxations in the worst case (499 × 6,000), fine; hundreds of thousands of dots and edges will time out. Without negative edges, use Dijkstra.
- **You may stop early**: if a round changes nothing, no later round will. Stop right there (the `changed` variable above).

## Compared with

:::: compare
::: col
**Dijkstra**

Takes the closest dot and finalizes it. Fast (O(E log V) with a heap), but not trustworthy with negative edges.
:::
::: col
**Bellman-Ford**

Finalizes nothing and rechecks every edge V − 1 times. Slow (O(V·E)), but handles negative edges and finds negative cycles.
:::
::::

::: fold
**If you know JavaScript**

- Write ∞ as `Infinity`. Since `Infinity + (-3)` is still `Infinity`, distances wouldn't break even without the ∞ check, but keeping the check makes the intent clear.
- Keep the edges as `[[2, 4, 2], [3, 2, -3], …]` and walk them with `for (const [u, v, w] of edges)`.
:::

## Check yourself

::: check
Why are V − 1 rounds enough? Explain it using "the number of edges in a shortest path".

With no negative cycle, a shortest path repeats no dot, so it has at most V − 1 edges. Each round fixes at least one more edge of that path, so V − 1 rounds get it all the way.
:::

::: check
If you reorder the edge list as ④ ③ ② ①, after how many rounds are the distances final? Work it out by hand first.

In round 1, ④ sets 3 = 5, ③ sets 2 = 4, ② sets 2 = 2, and ① sets 4 = 4, all at once. Round 2 changes nothing, so it stops there. When the edge order follows the path order, it finishes fast.
:::

::: check
Rebuild it without looking: write Bellman-Ford with the negative-cycle check. Where does the check go?

After all V − 1 rounds, scan the edges once more; if anything still shrinks, report a negative cycle.
:::
