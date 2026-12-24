---
{
  "title": "Memory hierarchy, caches and locality",
  "summary": "A small, fast cache keeps copies of parts of a big memory, a whole line at a time. That's why code that reads in order is fast."
}
---
## Why bother?

You add up the same cells the same number of times, but in a different loop order, and it runs several times slower. Can that happen? Yes, it really can.

A CPU computes very fast, but fetching a value from main memory (RAM) takes much longer. As a rough order of magnitude, one trip to main memory costs a few hundred additions' worth of time (it varies by chip). Memory that's both big and fast is too expensive to build. So computers **stack small, fast stores in layers and copy data they'll probably need soon into the upper layers**. Knowing this structure explains why "just changing the order made it slower".

## Names first

- **Memory hierarchy**: from the top, registers → cache (L1, L2, L3) → main memory (DRAM) → storage (SSD, disk). The higher up, the smaller, faster and more expensive.
- **Cache line**: the smallest unit the cache fetches from below. Even if you need one value, the whole line holding it comes up. On the Apple M1 Mac this page was written on, `sysctl hw.cachelinesize` reported 128 bytes (sixteen 8-byte floats).
- **Hit and miss**: if the data is in the cache, it's a hit; if you have to go down a layer for it, it's a miss.
- **Eviction**: throwing out a line when the cache is full. Here we use LRU (least recently used): throw out the line unused for the longest.
- **Locality**: the habit of reusing data you just used (temporal locality) and of using addresses right next to the one you just used (spatial locality). It's why caches work.
- **Row-major**: storing a 2D table in memory one row after another. Row r, column c sits in cell r × 4 + c (with 4 columns).

Think of a library. Your desk (the cache) is small and the shelves (main memory) are far away. When you walk to the shelves, you don't bring back one book; you bring the whole bundle from that shelf. If the next book you need is in that bundle, you don't have to get up.

## Step by step

Imagine a tiny machine you can follow by hand. The 16 elements of a 4×4 matrix sit in main memory cells 0–15, row by row. A cache line holds 4 cells, so one matrix row is exactly one line. The cache holds two lines and starts empty. Let's read the 16 cells in two orders: row-major and column-major.

::: sketch
```json
{"caption": "Reading a 4×4 matrix row by row, then column by column: a 2-line cache, 4 cells per line", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "start (row-major)", "add": [{"id": "mode", "type": "text", "x": 500, "y": 46, "label": "row-major order", "tone": "blue", "size": 22}, {"id": "order", "type": "text", "x": 500, "y": 80, "label": "cells 0, 1, 2, 3, 4, …", "tone": "mute", "size": 18}, {"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read 16 cells in turn", "size": 20}, {"id": "lc", "type": "text", "x": 24, "y": 158, "label": "cache", "tone": "mute", "size": 20}, {"id": "lm", "type": "text", "x": 24, "y": 254, "label": "memory", "tone": "mute", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "empty", "tone": "gray", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "empty", "tone": "gray", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "line 0", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "line 1", "tone": "mute", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "size": 19}, {"id": "ml2", "type": "text", "x": 372, "y": 342, "label": "line 2", "tone": "mute", "size": 18}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "size": 19}, {"id": "ml3", "type": "text", "x": 372, "y": 386, "label": "line 3", "tone": "mute", "size": 18}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "size": 19}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 0 · hits 0", "size": 22}, {"id": "logl", "type": "text", "x": 500, "y": 242, "label": "log (M miss · H hit)", "tone": "mute", "size": 18}], "note": "A 16-cell matrix sits in main memory in row-major order. Four cells make a line, so each matrix row is exactly one cache line. The cache is empty and holds two lines.", "guess": {"ask": "We read cell 0. Is it in the cache?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "cell 0: miss", "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read cell 0", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 0 (0–3)", "tone": "red", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "line 0", "tone": "red", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "red", "size": 19}, {"id": "down0", "type": "arrow", "x": 190, "y": 230, "x2": 190, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 202, "y": 208, "label": "miss → copy line", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 1 · hits 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M", "size": 20}], "note": "We look for cell 0, but the cache is empty: a **miss**. We go down to main memory and copy up ==all of line 0 (cells 0–3)==, not just cell 0.", "guess": {"ask": "Next come cells 1, 2, 3. Hits or misses?", "choices": ["hits", "misses"], "answer": ["hits"]}}, {"title": "cells 1–3: hits", "remove": ["down0", "downt"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read cell 1, 2, 3", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 0 (0–3)", "tone": "blue", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "line 0", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "done", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "red", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "tone": "red", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "tone": "red", "size": 19}, {"id": "up", "type": "arrow", "x": 190, "y": 132, "x2": 190, "y2": 72, "tone": "blue"}, {"id": "upt", "type": "text", "x": 202, "y": 102, "label": "hit", "tone": "blue", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 1 · hits 3", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M H H H", "size": 20}], "note": "Cells 1, 2 and 3 are already in line 0, which we just fetched. No trip down needed: three **hits**."}, {"title": "cell 4: miss", "remove": ["up", "upt"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read cell 4", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 0 (0–3)", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "line 1 (4–7)", "tone": "red", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "done", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "tone": "done", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "tone": "done", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "line 1", "tone": "red", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "red", "size": 19}, {"id": "down0", "type": "arrow", "x": 360, "y": 230, "x2": 360, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 372, "y": 208, "label": "miss → copy line", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 2 · hits 3", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M H H H M", "size": 20}], "note": "Cell 4 is in line 1, so it's a **miss** again. Line 1 comes up whole and takes the free slot. The cache is full now.", "guess": {"ask": "After all 16 cells, how many misses?", "choices": ["4", "8", "16"], "answer": ["4"]}}, {"title": "row-major done", "remove": ["down0", "downt"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read all 16 cells", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 2 (8–11)", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "line 3 (12–15)", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "line 1", "tone": "mute", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "done", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "tone": "done", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "tone": "done", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "tone": "done", "size": 19}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "tone": "done", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "tone": "done", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "tone": "done", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "tone": "done", "size": 19}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "tone": "done", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "tone": "done", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "tone": "done", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "tone": "done", "size": 19}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 4 · hits 12", "tone": "blue", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M H H H M H H H", "size": 20}, {"id": "log2", "type": "text", "x": 500, "y": 304, "label": "M H H H M H H H", "size": 20}], "note": "Same pattern: each line misses once, on its first cell. Reading 16 cells takes **4** misses and **12** hits. Every fetched line ==got used to the end==."}, {"title": "column-major: cells 0, 4", "remove": ["log2"], "add": [{"id": "mode", "type": "text", "x": 500, "y": 46, "label": "column-major order", "tone": "blue", "size": 22}, {"id": "order", "type": "text", "x": 500, "y": 80, "label": "cells 0, 4, 8, 12, 1, …", "tone": "mute", "size": 18}, {"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read cell 0, 4", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 0 (0–3)", "tone": "red", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "line 1 (4–7)", "tone": "red", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "line 0", "tone": "red", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "red", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "line 1", "tone": "red", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "red", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "size": 19}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "size": 19}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "size": 19}, {"id": "down0", "type": "arrow", "x": 190, "y": 230, "x2": 190, "y2": 184, "tone": "red"}, {"id": "down1", "type": "arrow", "x": 360, "y": 230, "x2": 360, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 372, "y": 208, "label": "miss → copy line", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 2 · hits 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M", "size": 20}], "note": "Now empty the cache and read column by column. Cell 0 (line 0) misses, and so does the very next one, cell 4 (line 1). We use one cell per line and jump to the next line.", "guess": {"ask": "To bring in cell 8 (line 2), which line goes?", "choices": ["line 0", "line 1"], "answer": ["line 0"]}}, {"title": "cell 8: evict line 0", "remove": ["down1"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read cell 8", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 2 (8–11)", "tone": "red", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "line 1 (4–7)", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "line 0", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "done", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "line 1", "tone": "mute", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "done", "size": 19}, {"id": "ml2", "type": "text", "x": 372, "y": 342, "label": "line 2", "tone": "red", "size": 18}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "tone": "red", "size": 19}, {"id": "downt", "type": "text", "x": 202, "y": 208, "label": "miss → copy line", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 3 · hits 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M", "size": 20}, {"id": "evict", "type": "text", "x": 500, "y": 350, "label": "evicted: line 0", "tone": "gray", "size": 20}], "note": "Cell 8 is in line 2. The cache is full, so one line has to go. The least recently used, **line 0**, is evicted (LRU), and line 2 takes its place."}, {"title": "cell 12: evict line 1", "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read cell 12", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 2 (8–11)", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "line 3 (12–15)", "tone": "red", "size": 19}, {"id": "ml2", "type": "text", "x": 372, "y": 342, "label": "line 2", "tone": "mute", "size": 18}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "tone": "done", "size": 19}, {"id": "ml3", "type": "text", "x": 372, "y": 386, "label": "line 3", "tone": "red", "size": 18}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "tone": "red", "size": 19}, {"id": "down0", "type": "arrow", "x": 360, "y": 230, "x2": 360, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 372, "y": 208, "label": "miss → copy line", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 4 · hits 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M M", "size": 20}, {"id": "evict", "type": "text", "x": 500, "y": 350, "label": "evicted: line 1", "tone": "gray", "size": 20}], "note": "Cell 12 (line 3) misses too. This time **line 1** goes. The other cells of lines 0 and 1 were never used before being thrown out.", "guess": {"ask": "Next is cell 1. Will it hit?", "choices": ["hit", "miss"], "answer": ["miss"]}}, {"title": "cell 1: miss again", "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read cell 1", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 0 (0–3)", "tone": "red", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "line 3 (12–15)", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "line 0", "tone": "red", "size": 18}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "red", "size": 19}, {"id": "ml3", "type": "text", "x": 372, "y": 386, "label": "line 3", "tone": "mute", "size": 18}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "tone": "done", "size": 19}, {"id": "down0", "type": "arrow", "x": 190, "y": 230, "x2": 190, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 202, "y": 208, "label": "miss → copy line", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 5 · hits 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M M M", "size": 20}, {"id": "evict", "type": "text", "x": 500, "y": 350, "label": "evicted: line 2", "tone": "gray", "size": 20}], "note": "The first cell of the second column, **1**, lives in line 0, which we just evicted. So it's ==another trip down==.", "guess": {"ask": "Column-major over all 16 cells: how many hits?", "choices": ["0", "4", "12"], "answer": ["0"]}}, {"title": "column-major done", "remove": ["down0", "downt", "evict"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: read all 16 cells", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "line 2 (8–11)", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "line 0", "tone": "mute", "size": 18}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "done", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "tone": "done", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "tone": "done", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "tone": "done", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "tone": "done", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "tone": "done", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "tone": "done", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "tone": "done", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "tone": "done", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "tone": "done", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "tone": "done", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "tone": "done", "size": 19}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "misses 16 · hits 0", "tone": "red", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M M M M M M", "size": 20}, {"id": "log2", "type": "text", "x": 500, "y": 304, "label": "M M M M M M M M", "size": 20}], "note": "Column-major reads 16 cells with **16 misses**. Same cells, same number of additions as row-major, but four times as many trips down."}]}
```
:::

From top to bottom: CPU, cache, main memory. A red arrow is a miss copying a line up from below; a blue arrow is a hit served straight from the cache. Faded cells have already been read.

Let's count the same thing in code.

```python
from collections import OrderedDict

N = 4            # 4×4 matrix, cells 0..15 laid out row by row
LINE = 4         # one cache line = 4 cells
CAP = 2          # the cache holds 2 lines

def run(order):
    cache = OrderedDict()            # line numbers, least recently used first
    log = ""
    for r, c in order:
        line = (r * N + c) // LINE   # the line this cell is in
        if line in cache:
            cache.move_to_end(line)  # just used, so move it to the back
            log += "H"
        else:
            log += "M"
            cache[line] = True
            if len(cache) > CAP:
                cache.popitem(last=False)   # evict the least recently used line
    return log

row = [(r, c) for r in range(N) for c in range(N)]
col = [(r, c) for c in range(N) for r in range(N)]
for name, order in [("row-major", row), ("column-major", col)]:
    log = run(order)
    print(f"{name}: {log}  misses {log.count('M')} / hits {log.count('H')}")
```

Output

```text
row-major: MHHHMHHHMHHHMHHH  misses 4 / hits 12
column-major: MMMMMMMMMMMMMMMM  misses 16 / hits 0
```

M is a miss and H is a hit, just like the picture. Measured on a real machine with a big 128 MiB matrix, column-major was several times slower too (see the folded box below).

## Why it works

1. Most of the cost of fetching from below is the trip, not the single value. So each trip brings back a whole line.
2. When a whole line comes up, its neighbors come along for free. Row-major order uses all of those free neighbors (spatial locality); column-major throws them away.
3. The cache is small, so lines keep getting evicted. The sooner you reuse a line (temporal locality), the more likely it's still there.
4. So fast code isn't just code with fewer operations; it's code with **fewer trips down the hierarchy**.

## Where it breaks

- **If the data fits in the cache**, the order barely matters. In the picture, a cache that holds four lines gives column-major only 4 misses too.
- **A Python list** stores addresses pointing to objects, not the values themselves. The objects can be scattered, and interpreter overhead is large, so the difference hardly shows.
- **Random access** (hash tables, linked lists, big graphs) has almost no spatial locality, so it misses a lot.
- **Don't memorize nanosecond figures.** They differ from chip to chip. Measuring on the machine itself is the most accurate.

## Compared with

Time complexity (Big-O) counts only operations. So two O(N²) loops look identical in Big-O, and the cache decides the constant factor in front. Virtual memory uses the same rule one layer down: main memory holds disk pages the way a cache holds memory lines.

::: fold
**If you know JavaScript**

An ordinary array of objects is like a Python list holding addresses. A typed array like `Float64Array` packs the numbers side by side, a truly contiguous array, so the cache effect shows plainly.

```js
const N = 4096;                                   // 4096×4096 floats = 128 MiB, far bigger than the cache
const a = new Float64Array(N * N).fill(1);
const rowMajor = () => { let s = 0; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) s += a[r * N + c]; return s; };
const colMajor = () => { let s = 0; for (let c = 0; c < N; c++) for (let r = 0; r < N; r++) s += a[r * N + c]; return s; };
const best = { row: Infinity, col: Infinity };
for (let k = 0; k < 3; k++) {                     // alternate three times each, keep the fastest
  for (const [name, f] of [["row", rowMajor], ["col", colMajor]]) {
    const t = performance.now(); f(); best[name] = Math.min(best[name], performance.now() - t);
  }
}
console.log("sums:", rowMajor(), colMajor());
console.log("column-major slower?", best.col > best.row);
```

Output

```text
sums: 16777216 16777216
column-major slower? true
```

Times change from run to run, so they're left out of the output. Over three runs on this Mac (Node 26), the fastest times were 19–24 ms for row-major and 163–261 ms for column-major. Same elements, same number of additions.
:::

## Check yourself

::: check
Explain with cache lines why row-major order gets 4 misses and 12 hits.

Each line holds 4 cells, so each line misses once on its first cell, and the other 3 cells hit in the line just fetched. Four lines: 4 misses, 12 hits.
:::

::: check
If the cache could hold four lines, how many misses would column-major order have? Guess before changing `CAP` in the code.

Four. Reading the first column brings in lines 0–3, and nothing is evicted after that, so the other 12 reads all hit. With `CAP = 4`, the column-major log becomes `MMMMHHHHHHHHHHHH`.
:::

::: check
In code that walks a 2D grid `grid[r][c]`, which should the outer loop be, rows or columns, to be cache-friendly?

Rows. Elements in the same row sit next to each other in memory, so with rows outside and columns inside, every fetched line gets used to the end.
:::
