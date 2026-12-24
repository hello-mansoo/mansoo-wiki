---
{
  "title": "Floyd-Warshall algorithm",
  "summary": "Allow one more middle stop at a time and fix the table, and you get the shortest distance between every pair at once."
}
---
## Why bother?

There are four cities. What if you want one table that gives the cheapest cost from any city to any other? With a single starting point, Dijkstra's algorithm is enough. But when the question is **every start to every destination**, Floyd-Warshall fills the whole table with a few lines of triple loop. Roads with negative costs are fine too, as long as no loop gets cheaper every time you go around it.

## Names first

- **Floyd-Warshall algorithm**: find the shortest distance for every pair of dots by fixing a distance table while allowing one more middle stop at a time.
- **Distance matrix**: a table whose rows are starts and columns are destinations. Each cell holds "the cheapest cost known so far". At first it holds the one-arrow cost, 0 for a dot to itself, and infinity (∞, no known way yet) when there is no direct arrow.
- **Intermediate vertex** (middle stop): a dot you pass through in the middle of a path. The start and the end don't count.
- **Negative cycle**: a loop whose total cost is below 0. Going around makes things cheaper forever, so no shortest distance exists.

Think of allowing transfers one by one. First only direct flights, then "you may change planes in city 1", then "in city 1 or 2"… Each new permission can reveal a cheaper route.

## Step by step

A graph with 4 dots and 7 one-way arrows. Here is the starting table.

| From\To | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 0 | 3 | ∞ | 7 |
| 2 | 8 | 0 | 2 | ∞ |
| 3 | 5 | ∞ | 0 | 1 |
| 4 | 2 | ∞ | ∞ | 0 |

One rule. **Raise the middle-stop number 1, 2, 3, 4 in turn; for every cell, if "start → middle stop → end" is cheaper than the current value, fix it.** As a formula it's the single line `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`. Here i is the start, j the end, k the newly allowed middle stop, and the `min` function picks the smaller of two values.

::: sketch
```json
{"caption": "Floyd-Warshall: fixing the distance table as each middle stop is allowed", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start: direct edges only", "add": [{"id": "e12", "type": "arrow", "x": 94.0, "y": 82.0, "x2": 194.0, "y2": 82.0}, {"id": "e14", "type": "arrow", "x": 62.0, "y": 114.0, "x2": 62.0, "y2": 224.0}, {"id": "e21", "type": "arrow", "x": 196.0, "y": 98.0, "x2": 96.0, "y2": 98.0}, {"id": "e23", "type": "arrow", "x": 220.0, "y": 114.0, "x2": 220.0, "y2": 224.0}, {"id": "e31", "type": "arrow", "x": 203.6, "y": 232.5, "x2": 87.8, "y2": 109.0}, {"id": "e34", "type": "arrow", "x": 196.0, "y": 250.0, "x2": 96.0, "y2": 250.0}, {"id": "e41", "type": "arrow", "x": 78.0, "y": 226.0, "x2": 78.0, "y2": 116.0}, {"id": "w12", "type": "text", "x": 137, "y": 62, "size": 18, "tone": "mute", "label": "3"}, {"id": "w14", "type": "text", "x": 28, "y": 170, "size": 18, "tone": "mute", "label": "7"}, {"id": "w21", "type": "text", "x": 137, "y": 118, "size": 18, "tone": "mute", "label": "8"}, {"id": "w23", "type": "text", "x": 232, "y": 170, "size": 18, "tone": "mute", "label": "2"}, {"id": "w31", "type": "text", "x": 158, "y": 150, "size": 18, "tone": "mute", "label": "5"}, {"id": "w34", "type": "text", "x": 137, "y": 272, "size": 18, "tone": "mute", "label": "1"}, {"id": "w41", "type": "text", "x": 90, "y": 170, "size": 18, "tone": "mute", "label": "2"}, {"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "hcap", "type": "text", "x": 300, "y": 22, "size": 18, "tone": "mute", "label": "row = from, column = to"}, {"id": "hc1", "type": "text", "x": 371, "y": 70, "size": 20, "tone": "mute", "label": "1"}, {"id": "hc2", "type": "text", "x": 437, "y": 70, "size": 20, "tone": "mute", "label": "2"}, {"id": "hc3", "type": "text", "x": 503, "y": 70, "size": 20, "tone": "mute", "label": "3"}, {"id": "hc4", "type": "text", "x": 569, "y": 70, "size": 20, "tone": "mute", "label": "4"}, {"id": "hr1", "type": "text", "x": 316, "y": 114, "size": 20, "tone": "mute", "label": "1"}, {"id": "hr2", "type": "text", "x": 316, "y": 158, "size": 20, "tone": "mute", "label": "2"}, {"id": "hr3", "type": "text", "x": 316, "y": 202, "size": 20, "tone": "mute", "label": "3"}, {"id": "hr4", "type": "text", "x": 316, "y": 246, "size": 20, "tone": "mute", "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "∞"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "7"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "8"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "∞"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "∞"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "∞"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "∞"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "mute", "label": "allowed middle stops: none yet"}], "note": "The table holds only one-arrow costs. A dot to itself is 0; with no direct arrow it's ∞ (no known way yet). Now we allow middle stops one dot at a time, starting with 1.", "guess": {"ask": "If we may pass through 1, what does cell 2→4 become?", "choices": ["∞", "15", "10"], "answer": ["15"]}}, {"title": "Via 1 allowed", "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "∞", "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "15", "tone": "red"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "8", "tone": "red"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5", "tone": "red"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "∞"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "2→4: 8 + 7 = 15 < ∞"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "3→2: 5 + 3 = 8 < ∞"}, {"id": "t2", "type": "text", "x": 24, "y": 358, "size": 19, "tone": "red", "label": "4→2: 2 + 3 = 5 < ∞"}], "note": "Now dot 1 may be a middle stop. Reading only the blue cells (row 1 and column 1), we ask for every cell whether 'from → 1 → to' beats the current value. Changed: 2→4: ∞ → **15**, 3→2: ∞ → **8**, 4→2: ∞ → **5**.", "guess": {"ask": "With 2 allowed too, what does cell 1→3 become?", "choices": ["5", "7", "∞"], "answer": ["5"]}}, {"title": "Via 2 allowed", "remove": ["t2"], "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5", "tone": "red"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "7"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "15", "tone": "blue", "fill": "hachure"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7", "tone": "red"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "1→3: 3 + 2 = 5 < ∞"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "4→3: 5 + 2 = 7 < ∞"}], "note": "Now dot 2 may be a middle stop. Reading only the blue cells (row 2 and column 2), we ask for every cell whether 'from → 2 → to' beats the current value. Changed: 1→3: ∞ → **5**, 4→3: ∞ → **7**.", "guess": {"ask": "With 3 allowed too, what does cell 1→4 become?", "choices": ["6", "7", "8"], "answer": ["6"]}}, {"title": "Via 3 allowed", "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "6", "tone": "red"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "7", "tone": "red"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "3", "tone": "red"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "1→4: 5 + 1 = 6 < 7"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "2→1: 2 + 5 = 7 < 8"}, {"id": "t2", "type": "text", "x": 24, "y": 358, "size": 19, "tone": "red", "label": "2→4: 2 + 1 = 3 < 15"}], "note": "Now dot 3 may be a middle stop. Reading only the blue cells (row 3 and column 3), we ask for every cell whether 'from → 3 → to' beats the current value. Changed: 1→4: 7 → **6**, 2→1: 8 → **7**, 2→4: 15 → **3**.", "guess": {"ask": "With 4 allowed too, what does cell 2→1 become?", "choices": ["5", "7", "8"], "answer": ["5"]}}, {"title": "Via 4 allowed", "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "5", "tone": "red"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "3", "tone": "red"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "6", "tone": "red"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "2→1: 3 + 2 = 5 < 7"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "3→1: 1 + 2 = 3 < 5"}, {"id": "t2", "type": "text", "x": 24, "y": 358, "size": 19, "tone": "red", "label": "3→2: 1 + 5 = 6 < 8"}], "note": "Now dot 4 may be a middle stop. Reading only the blue cells (row 4 and column 4), we ask for every cell whether 'from → 4 → to' beats the current value. Changed: 2→1: 7 → **5**, 3→1: 5 → **3**, 3→2: 8 → **6**.", "guess": {"ask": "Which dots does the 2→1 path of cost 5 pass through?", "choices": ["2→1", "2→3→1", "2→3→4→1"], "answer": ["2→3→4→1"]}}, {"title": "Final: every pair's shortest distance", "remove": ["t1", "t2"], "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "e12", "type": "arrow", "x": 94.0, "y": 82.0, "x2": 194.0, "y2": 82.0}, {"id": "e14", "type": "arrow", "x": 62.0, "y": 114.0, "x2": 62.0, "y2": 224.0}, {"id": "e21", "type": "arrow", "x": 196.0, "y": 98.0, "x2": 96.0, "y2": 98.0}, {"id": "e23", "type": "arrow", "x": 220.0, "y": 114.0, "x2": 220.0, "y2": 224.0, "tone": "blue"}, {"id": "e31", "type": "arrow", "x": 203.6, "y": 232.5, "x2": 87.8, "y2": 109.0}, {"id": "e34", "type": "arrow", "x": 196.0, "y": 250.0, "x2": 96.0, "y2": 250.0, "tone": "blue"}, {"id": "e41", "type": "arrow", "x": 78.0, "y": 226.0, "x2": 78.0, "y2": 116.0, "tone": "blue"}, {"id": "w12", "type": "text", "x": 137, "y": 62, "size": 18, "tone": "mute", "label": "3"}, {"id": "w14", "type": "text", "x": 28, "y": 170, "size": 18, "tone": "mute", "label": "7"}, {"id": "w21", "type": "text", "x": 137, "y": 118, "size": 18, "tone": "mute", "label": "8"}, {"id": "w23", "type": "text", "x": 232, "y": 170, "size": 18, "tone": "blue", "label": "2"}, {"id": "w31", "type": "text", "x": 158, "y": 150, "size": 18, "tone": "mute", "label": "5"}, {"id": "w34", "type": "text", "x": 137, "y": 272, "size": 18, "tone": "blue", "label": "1"}, {"id": "w41", "type": "text", "x": 90, "y": 170, "size": 18, "tone": "blue", "label": "2"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "6"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "3"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "3"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "6"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "blue", "label": "2→3→4→1: 2 + 1 + 2 = 5"}], "note": "With all four dots allowed the table is done. For example 2→1 = **5** is 2 → 3 → 4 → 1 (2 + 1 + 2). It has two middle stops (3 and 4), so it only appeared once 4 was allowed. Trying every path by hand gives the same table."}]}
```
:::

Blue cells are the row and column of this step's middle stop; they're the only cells this step reads. Red cells got smaller, and the red lines at the bottom left show the arithmetic.

In code, the table changes like this after each step.

```python
INF = float("inf")
n = 4
edges = [(1, 2, 3), (1, 4, 7), (2, 1, 8), (2, 3, 2), (3, 1, 5), (3, 4, 1), (4, 1, 2)]

d = [[INF] * (n + 1) for _ in range(n + 1)]   # row and column 0 stay unused; dots are 1-4
for i in range(1, n + 1):
    d[i][i] = 0
for a, b, w in edges:
    d[a][b] = w

def show(title):
    print(title)
    for i in range(1, n + 1):
        print("  ", " ".join(f"{d[i][j]:>3}" if d[i][j] != INF else "  ∞" for j in range(1, n + 1)))

show("start")
for k in range(1, n + 1):          # allow middle stop k
    for i in range(1, n + 1):      # from
        for j in range(1, n + 1):  # to
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j]
    show(f"after k = {k}")
```

Output

```text
start
     0   3   ∞   7
     8   0   2   ∞
     5   ∞   0   1
     2   ∞   ∞   0
after k = 1
     0   3   ∞   7
     8   0   2  15
     5   8   0   1
     2   5   ∞   0
after k = 2
     0   3   5   7
     8   0   2  15
     5   8   0   1
     2   5   7   0
after k = 3
     0   3   5   6
     7   0   2   3
     5   8   0   1
     2   5   7   0
after k = 4
     0   3   5   6
     5   0   2   3
     3   6   0   1
     2   5   7   0
```

## Why it works

1. When only dots 1 through k may be middle stops, the cheapest path from start to end does one of two things: it skips dot k, or it passes through k once.
2. If it skips k, the answer is the previous step's value (stops 1 through k−1). If it passes through k, the path splits into "start → k" and "k → end", and each piece uses only stops 1 through k−1.
3. So this step's table needs nothing but the previous step's table. That is the recurrence of dynamic programming.
4. At step k, row k and column k don't change: going through k to reach k only adds 0. That's why overwriting a single table is safe.

::: why
Keeping the middle-stop loop outermost is what guarantees "the previous step's table is already complete in every cell".
:::

## Where it breaks

- **Keep the middle-stop loop outermost.** Put it innermost and, on the same graph, 2→1 stays 7 instead of 5 (I ran it to check). When 2→1 is computed, the pieces of 2 → 3 → 4 → 1, a path with two middle stops, aren't in the table yet.
- **Finding a negative cycle**: after the run, if any diagonal cell (a dot to itself) is below 0, there's a negative cycle through that dot.
- **Size**: with V dots, three nested loops make the time O(V³). O(…) is Big-O notation: how the running time grows as the input grows. 400 dots means 64 million steps; 500 means 125 million. Double the dots and the work goes up eightfold. The table needs V² cells.
- **Adding infinities**: languages that use a big integer for infinity (C++, Java) can overflow when two of them are added. Python's infinity value (`float("inf")`) stays infinite when you add to it, so it's safe.

## Compared with

Say there are E edges (arrows).

:::: compare
::: col
**Floyd-Warshall**

Every pair in one go. Time O(V³). Handles negative edges (as long as there's no negative cycle). The code is tiny.
:::
::: col
**Dijkstra from every start**

One start costs O((V+E) log V) with a heap, so running it V times costs V times that. With few edges and many dots this is faster. It can't handle negative edges.
:::
::::

## Check yourself

::: check
Why must the middle-stop loop be the outermost one? Explain it with "what does the table after step k mean?"

After step k the table means "shortest distances when only dots 1 through k may be middle stops". With the middle-stop loop outside, the step k−1 table is complete in every cell by the time step k is computed.
:::

::: check
When 3 was allowed, 2→4 dropped from 15 to 3. Which path is that? Find it by hand on the graph in the picture.

2 → 3 (cost 2) → 4 (cost 1), total 3. The earlier 15 was 2 → 1 → 4 (8 + 7), the path available when only 1 was allowed.
:::

::: check
Rebuild it without looking: write the starting table and the triple loop on paper. Why is the diagonal of the starting table 0?

Going from a dot to itself uses no arrow, so the cost is 0. That 0 keeps "go through the middle stop" from spoiling a value when the start or end is the middle stop itself.
:::
