---
{
  "title": "Graph representation: adjacency list and adjacency matrix",
  "summary": "Whether to store vertices and edges as neighbor lists, a 2-D table or a list of edges, and what each costs."
}
---
## Why bother?

"Cities and roads", "who is friends with whom", "cells of a maze": all of them are dots and lines. But the input arrives as lines like `1 2` and `1 3`. How should you store them so that "who are the neighbors of vertex u?" gets a fast answer?

The shape you choose can change memory use by tens of thousands of times, and make the same algorithm fast or slow.

## Names first

- **Graph**: a set of vertices (nodes) and the edges that join them. We write V for the number of vertices and E for the number of edges.
- **Undirected and directed graphs**: edges without a direction are undirected (friendship); edges with one are directed (one-way streets, course prerequisites).
- **Weight**: a cost attached to each edge (distance, time).
- **Adjacency list**: for each vertex, a list of its neighbors. Space O(V + E).
- **Adjacency matrix**: a V × V table whose (u, v) cell says whether u and v are joined, or holds the weight. Space O(V²).
- **Edge list**: a list of `(u, v)` or `(cost, u, v)` tuples.

Think of contact books. An adjacency list is "a notebook per person with only their friends' numbers". An adjacency matrix is "a huge table with every student on both sides and a 1 where two are friends". The table shows at a glance whether any two people are friends, but it uses paper for every empty cell too.

## Step by step

Seven edge lines come in (vertices 1–7, undirected). At the start the adjacency list has seven empty rows and the 7 × 7 matrix is all zeros. Read one line at a time and write it into both shapes.

::: sketch
```json
{"caption": "Reading 7 edge lines into an adjacency list and an adjacency matrix", "kind": "frames", "width": 760, "height": 380, "frames": [{"title": "Start", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: none"}, {"id": "hc1", "type": "text", "x": 433.0, "y": 64, "size": 18, "tone": "mute", "label": "1"}, {"id": "hc2", "type": "text", "x": 473.0, "y": 64, "size": 18, "tone": "mute", "label": "2"}, {"id": "hc3", "type": "text", "x": 513.0, "y": 64, "size": 18, "tone": "mute", "label": "3"}, {"id": "hc4", "type": "text", "x": 553.0, "y": 64, "size": 18, "tone": "mute", "label": "4"}, {"id": "hc5", "type": "text", "x": 593.0, "y": 64, "size": 18, "tone": "mute", "label": "5"}, {"id": "hc6", "type": "text", "x": 633.0, "y": 64, "size": 18, "tone": "mute", "label": "6"}, {"id": "hc7", "type": "text", "x": 673.0, "y": 64, "size": 18, "tone": "mute", "label": "7"}, {"id": "hr1", "type": "text", "x": 396, "y": 98.0, "size": 18, "tone": "mute", "label": "1"}, {"id": "hr2", "type": "text", "x": 396, "y": 138.0, "size": 18, "tone": "mute", "label": "2"}, {"id": "hr3", "type": "text", "x": 396, "y": 178.0, "size": 18, "tone": "mute", "label": "3"}, {"id": "hr4", "type": "text", "x": 396, "y": 218.0, "size": 18, "tone": "mute", "label": "4"}, {"id": "hr5", "type": "text", "x": 396, "y": 258.0, "size": 18, "tone": "mute", "label": "5"}, {"id": "hr6", "type": "text", "x": 396, "y": 298.0, "size": 18, "tone": "mute", "label": "6"}, {"id": "hr7", "type": "text", "x": 396, "y": 338.0, "size": 18, "tone": "mute", "label": "7"}, {"id": "tl", "type": "text", "x": 24, "y": 64, "size": 18, "tone": "mute", "label": "adjacency list"}, {"id": "tm", "type": "text", "x": 290, "y": 64, "size": 18, "tone": "mute", "label": "matrix"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: []"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: []"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: []"}, {"id": "L4", "type": "text", "x": 24, "y": 218.0, "size": 20, "label": "4: []"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: []"}, {"id": "L6", "type": "text", "x": 24, "y": 298.0, "size": 20, "label": "6: []"}, {"id": "L7", "type": "text", "x": 24, "y": 338.0, "size": 20, "label": "7: []"}, {"id": "m1_1", "type": "box", "x": 420, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_2", "type": "box", "x": 460, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_3", "type": "box", "x": 500, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_4", "type": "box", "x": 540, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_5", "type": "box", "x": 580, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_6", "type": "box", "x": 620, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_7", "type": "box", "x": 660, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_2", "type": "box", "x": 460, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_3", "type": "box", "x": 500, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_6", "type": "box", "x": 620, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_7", "type": "box", "x": 660, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_1", "type": "box", "x": 420, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_2", "type": "box", "x": 460, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_3", "type": "box", "x": 500, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_4", "type": "box", "x": 540, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_5", "type": "box", "x": 580, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_6", "type": "box", "x": 620, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_7", "type": "box", "x": 660, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_1", "type": "box", "x": 420, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_2", "type": "box", "x": 460, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_3", "type": "box", "x": 500, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_4", "type": "box", "x": 540, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_5", "type": "box", "x": 580, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_6", "type": "box", "x": 620, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_7", "type": "box", "x": 660, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_1", "type": "box", "x": 420, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_2", "type": "box", "x": 460, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_3", "type": "box", "x": 500, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_4", "type": "box", "x": 540, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_5", "type": "box", "x": 580, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_6", "type": "box", "x": 620, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_7", "type": "box", "x": 660, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_1", "type": "box", "x": 420, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_2", "type": "box", "x": 460, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_3", "type": "box", "x": 500, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_4", "type": "box", "x": 540, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_5", "type": "box", "x": 580, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_6", "type": "box", "x": 620, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_7", "type": "box", "x": 660, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_1", "type": "box", "x": 420, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_2", "type": "box", "x": 460, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_3", "type": "box", "x": 500, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_4", "type": "box", "x": 540, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_5", "type": "box", "x": 580, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_6", "type": "box", "x": 620, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_7", "type": "box", "x": 660, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}], "note": "Left: the adjacency list (a neighbor list per vertex). Right: the 7 × 7 adjacency matrix. Nothing has been read yet.", "guess": {"ask": "Reading the line (1, 2): how many matrix cells become 1?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "line 1: (1, 2)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: (1, 2)"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2]", "tone": "red"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1]", "tone": "red"}, {"id": "m1_2", "type": "box", "x": 460, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read (1, 2). The list appends 2 to row 1 and 1 to row 2. The matrix writes 1 in two cells, (1, 2) and (2, 1).", "guess": {"ask": "Next line (1, 3): how many list rows change?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "line 2: (1, 3)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: (1, 3)"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2, 3]"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1]"}, {"id": "m1_2", "type": "box", "x": 460, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2, 3]", "tone": "red"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1]", "tone": "red"}, {"id": "m1_3", "type": "box", "x": 500, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m3_1", "type": "box", "x": 420, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read (1, 3). The list appends 3 to row 1 and 1 to row 3. The matrix writes 1 in two cells, (1, 3) and (3, 1)."}, {"title": "line 3: (2, 4)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: (2, 4)"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2, 3]"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1]"}, {"id": "m1_3", "type": "box", "x": 500, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m3_1", "type": "box", "x": 420, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4]", "tone": "red"}, {"id": "L4", "type": "text", "x": 24, "y": 218.0, "size": 20, "label": "4: [2]", "tone": "red"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m4_2", "type": "box", "x": 460, "y": 200, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read (2, 4). The list appends 4 to row 2 and 2 to row 4. The matrix writes 1 in two cells, (2, 4) and (4, 2).", "guess": {"ask": "After (2, 5), what is row 2?", "choices": ["2: [1, 4, 5]", "2: [5]", "2: [1, 5]"], "answer": ["2: [1, 4, 5]"]}}, {"title": "line 4: (2, 5)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: (2, 5)"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]"}, {"id": "L4", "type": "text", "x": 24, "y": 218.0, "size": 20, "label": "4: [2]"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m4_2", "type": "box", "x": 460, "y": 200, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]", "tone": "red"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2]", "tone": "red"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m5_2", "type": "box", "x": 460, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read (2, 5). The list appends 5 to row 2 and 2 to row 5. The matrix writes 1 in two cells, (2, 5) and (5, 2)."}, {"title": "line 5: (3, 5)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: (3, 5)"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3]"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m5_2", "type": "box", "x": 460, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5]", "tone": "red"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3]", "tone": "red"}, {"id": "m3_5", "type": "box", "x": 580, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m5_3", "type": "box", "x": 500, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read (3, 5). The list appends 5 to row 3 and 3 to row 5. The matrix writes 1 in two cells, (3, 5) and (5, 3)."}, {"title": "line 6: (3, 6)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: (3, 6)"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5, 6]"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3]"}, {"id": "m3_5", "type": "box", "x": 580, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m5_3", "type": "box", "x": 500, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5, 6]", "tone": "red"}, {"id": "L6", "type": "text", "x": 24, "y": 298.0, "size": 20, "label": "6: [3]", "tone": "red"}, {"id": "m3_6", "type": "box", "x": 620, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m6_3", "type": "box", "x": 500, "y": 280, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read (3, 6). The list appends 6 to row 3 and 3 to row 6. The matrix writes 1 in two cells, (3, 6) and (6, 3).", "guess": {"ask": "When all is read, list entries vs matrix cells?", "choices": ["14 / 49", "7 / 49", "14 / 14"], "answer": ["14 / 49"]}}, {"title": "line 7: (5, 7)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "line read: (5, 7)"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5, 6]"}, {"id": "L6", "type": "text", "x": 24, "y": 298.0, "size": 20, "label": "6: [3]"}, {"id": "m3_6", "type": "box", "x": 620, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m6_3", "type": "box", "x": 500, "y": 280, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3, 7]", "tone": "red"}, {"id": "L7", "type": "text", "x": 24, "y": 338.0, "size": 20, "label": "7: [5]", "tone": "red"}, {"id": "m5_7", "type": "box", "x": 660, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m7_5", "type": "box", "x": 580, "y": 320, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read (5, 7). The list appends 7 to row 5 and 5 to row 7. The matrix writes 1 in two cells, (5, 7) and (7, 5). All read. The list holds **14 entries**; the matrix holds **49 cells**, ones and zeros alike."}, {"title": "Two questions", "add": [{"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3, 7]"}, {"id": "L7", "type": "text", "x": 24, "y": 338.0, "size": 20, "label": "7: [5]"}, {"id": "m5_7", "type": "box", "x": 660, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m7_5", "type": "box", "x": 580, "y": 320, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]", "tone": "blue"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "m2_2", "type": "box", "x": 460, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m2_3", "type": "box", "x": 500, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m2_6", "type": "box", "x": 620, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m2_7", "type": "box", "x": 660, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "neighbors of 2? · are 2 and 5 joined?"}], "note": "To list 2's neighbors, the list reads just its 3 entries; the matrix scans all 7 cells of row 2, zeros included. But 'are 2 and 5 joined?' the matrix answers at once from one red cell, (2, 5)."}]}
```
:::

Red text and cells changed because of the line just read. An empty matrix cell is 0; a 1 means "these two vertices are joined". Because the graph is undirected, each line writes in two places.

Now store the same graph in three shapes in code, and treat a grid as a graph too.

```python
edges = [(1, 2), (1, 3), (2, 4), (2, 5), (3, 5), (3, 6), (5, 7)]   # edge list
V = 7

adj = [[] for _ in range(V + 1)]          # adjacency list (slot 0 unused)
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)                      # undirected, so add both ways
print("adjacency list:", {i: adj[i] for i in range(1, V + 1)})

mat = [[0] * (V + 1) for _ in range(V + 1)]   # adjacency matrix
for u, v in edges:
    mat[u][v] = mat[v][u] = 1
print("matrix row 2:", mat[2][1:])
print("2 and 5 joined:", mat[2][5] == 1, "| via list:", 5 in adj[2])

cells_list = sum(len(a) for a in adj)
cells_mat = V * V
print("cells stored → list", cells_list, "/ matrix", cells_mat)
V2, E2 = 100_000, 200_000
print(f"V=100k, E=200k → list {2 * E2:,} / matrix {V2 * V2:,}")

grid = ["..#",
        "...",
        "#.."]
r, c = 1, 1                               # in a grid, cells are vertices and up/down/left/right are edges
nbrs = [(r + dr, c + dc) for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1))
        if 0 <= r + dr < 3 and 0 <= c + dc < 3 and grid[r + dr][c + dc] == "."]
print("neighbors of (1,1):", nbrs)
```

Output

```text
adjacency list: {1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 7], 6: [3], 7: [5]}
matrix row 2: [1, 0, 0, 1, 1, 0, 0]
2 and 5 joined: True | via list: True
cells stored → list 14 / matrix 49
V=100k, E=200k → list 400,000 / matrix 10,000,000,000
neighbors of (1,1): [(0, 1), (2, 1), (1, 0), (1, 2)]
```

A grid is not stored separately: treat each cell as a vertex and compute its up, down, left and right neighbors when you need them.

## Why it works

1. Each algorithm asks the graph a different question. BFS and DFS ask "all neighbors of u", Floyd–Warshall asks "the direct cost from i to j", and Kruskal asks "the next cheapest edge".
2. You pick the representation that makes that one question fast. A neighbor list answers the first in time proportional to the number of neighbors, a matrix answers the second in O(1), and a sorted edge list answers the third in order.
3. Most coding-test graphs have far fewer than V² edges (sparse graphs), so neighbor lists also use less memory.

## Where it breaks

| What you want | Adjacency list | Adjacency matrix |
|---|---|---|
| see all neighbors of u | number of neighbors | V cells (scans the zeros too) |
| are u and v joined? | number of neighbors | O(1) (one cell) |
| memory | V + E | V² (reserves room for missing edges) |

- **With large V, a matrix is out.** At V = 100,000 that is 10 billion cells, and memory fails first. Use an adjacency list by default; use a matrix when V is a few hundred or less (Floyd–Warshall).
- **Adding only one direction**: for an undirected graph, writing only `adj[u].append(v)` means you cannot go from v back to u. For a directed graph, on the other hand, add only one direction.
- **Duplicate edges and self-loops**: if the same line comes twice, or a line like `x x` appears, it goes into the list as is. Filter them if the problem counts edges.
- **When vertices are words**: build "vertex → neighbor list" with `defaultdict(list)`. A vertex that never appears in any edge has no key, so handle it separately.

::: fold
**If you know JavaScript**

Build the same adjacency list with `Array.from({ length: V + 1 }, () => [])`, and use a `Map` of arrays when vertices are strings. The trap is the same too: `new Array(V + 1).fill([])` makes every slot point to one shared array.

```javascript
const V = 3;
const bad = new Array(V + 1).fill([]);                     // every slot is the same array
const good = Array.from({ length: V + 1 }, () => []);      // a new array per slot
bad[1].push(2);
good[1].push(2);
console.log(bad[3], good[3]);
```

Output

```text
[ 2 ] []
```

The neighbor added to vertex 1 shows up at vertex 3 as well, exactly like Python's `[[]] * (V + 1)` trap.
:::

## Check yourself

::: check
A directed graph has 50,000 vertices and 100,000 edges. How many cells do an adjacency list and an adjacency matrix take?

The list takes 50,000 vertex lists plus 100,000 entries (directed, so one direction only). The matrix takes 50,000 × 50,000 = 2.5 billion cells.
:::

::: check
V is 100,000 and the only question, asked 100,000 times, is "are these two vertices directly joined?". How do you store the graph?

A matrix would be 10 billion cells, so no. Put each edge as a `(u, v)` tuple into a set (for an undirected graph, the reverse tuple too); each question is then O(1) on average.
:::

::: check
Rebuild it without looking: read the undirected edges (1, 2), (2, 3), (3, 1) and write the adjacency list and matrix on paper. How many matrix cells hold a 1?

The list is 1: [2, 3], 2: [1, 3], 3: [2, 1]. The matrix gets two cells per edge, so 6 cells hold a 1.
:::
