---
{
  "title": "Counting sort",
  "summary": "When values come from a small range, skip comparing: count each value and sort in O(N + K)."
}
---
## Why bother?

Say you're sorting a million test scores from 0 to 100. A comparison sort makes about 1,000,000 × 20 comparisons (log₂ of a million ≈ 19.9). But with only 101 possible scores, isn't it enough to count "how many 0s, how many 1s, …"? A million counts plus reading 101 cells and you're done. When the range of values is small, **counting beats comparing** by a wide margin.

## Names first

- **Counting sort**: count how often each value appears, then write the values out from smallest, each as many times as counted.
- **K**: how many different values are possible (the range). Values 0..9 means K = 10.
- **Count array**: a list of length K whose cell number is a value and whose content is how often that value appeared.
- **Stable sort**: a sort that keeps items with equal keys in their original order. It matters when other data, like a name, rides along with the key.

Think of counting ballots. Nobody lines the ballots up by comparing them; each candidate gets a basket, ballots go in, and you read off how many are in each basket.

## Step by step

We start with `a = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]`, values in 0..9, and a count array of 10 zeros. One event is "read one element", and the rule is "add 1 to that value's cell".

::: sketch
```json
{"caption": "Counting a = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3], then writing values out from smallest", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "Start", "add": [{"id": "la", "type": "text", "x": 24, "y": 74.0, "size": 20, "tone": "mute", "label": "a"}, {"id": "lc", "type": "text", "x": 24, "y": 172.0, "size": 20, "tone": "mute", "label": "count"}, {"id": "lv", "type": "text", "x": 24, "y": 216, "size": 18, "tone": "mute", "label": "value"}, {"id": "v0", "type": "text", "x": 113.0, "y": 216, "size": 18, "tone": "mute", "label": "0"}, {"id": "v1", "type": "text", "x": 165.0, "y": 216, "size": 18, "tone": "mute", "label": "1"}, {"id": "v2", "type": "text", "x": 217.0, "y": 216, "size": 18, "tone": "mute", "label": "2"}, {"id": "v3", "type": "text", "x": 269.0, "y": 216, "size": 18, "tone": "mute", "label": "3"}, {"id": "v4", "type": "text", "x": 321.0, "y": 216, "size": 18, "tone": "mute", "label": "4"}, {"id": "v5", "type": "text", "x": 373.0, "y": 216, "size": 18, "tone": "mute", "label": "5"}, {"id": "v6", "type": "text", "x": 425.0, "y": 216, "size": 18, "tone": "mute", "label": "6"}, {"id": "v7", "type": "text", "x": 477.0, "y": 216, "size": 18, "tone": "mute", "label": "7"}, {"id": "v8", "type": "text", "x": 529.0, "y": 216, "size": 18, "tone": "mute", "label": "8"}, {"id": "v9", "type": "text", "x": 581.0, "y": 216, "size": 18, "tone": "mute", "label": "9"}, {"id": "a0", "type": "box", "x": 96, "y": 52, "w": 44, "h": 44, "label": "3"}, {"id": "a1", "type": "box", "x": 148, "y": 52, "w": 44, "h": 44, "label": "1"}, {"id": "a2", "type": "box", "x": 200, "y": 52, "w": 44, "h": 44, "label": "4"}, {"id": "a3", "type": "box", "x": 252, "y": 52, "w": 44, "h": 44, "label": "1"}, {"id": "a4", "type": "box", "x": 304, "y": 52, "w": 44, "h": 44, "label": "5"}, {"id": "a5", "type": "box", "x": 356, "y": 52, "w": 44, "h": 44, "label": "9"}, {"id": "a6", "type": "box", "x": 408, "y": 52, "w": 44, "h": 44, "label": "2"}, {"id": "a7", "type": "box", "x": 460, "y": 52, "w": 44, "h": 44, "label": "6"}, {"id": "a8", "type": "box", "x": 512, "y": 52, "w": 44, "h": 44, "label": "5"}, {"id": "a9", "type": "box", "x": 564, "y": 52, "w": 44, "h": 44, "label": "3"}, {"id": "c0", "type": "box", "x": 96, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c2", "type": "box", "x": 200, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c5", "type": "box", "x": 356, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c6", "type": "box", "x": 408, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c7", "type": "box", "x": 460, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c8", "type": "box", "x": 512, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c9", "type": "box", "x": 564, "y": 150, "w": 44, "h": 44, "label": "0"}], "note": "Values run from 0 to 9, so we make 10 count cells. A cell's number is the value itself. Nothing is read yet, so all are 0.", "guess": {"ask": "Reading the first value (3), which cell becomes 1?", "choices": ["0", "1", "3"], "answer": ["3"]}}, {"title": "read 3", "add": [{"id": "a0", "type": "box", "x": 96, "y": 52, "w": 44, "h": 44, "label": "3", "tone": "red"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read 3. No comparing: just add 1 to cell 3. Cell 3 is now **1**.", "guess": {"ask": "Next value 1: which cell changes?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "read 1", "add": [{"id": "a0", "type": "box", "x": 96, "y": 52, "w": 44, "h": 44, "label": "3", "tone": "gray"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "1"}, {"id": "a1", "type": "box", "x": 148, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "red"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read 1. No comparing: just add 1 to cell 1. Cell 1 is now **1**."}, {"title": "read 4", "add": [{"id": "a1", "type": "box", "x": 148, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "gray"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "1"}, {"id": "a2", "type": "box", "x": 200, "y": 52, "w": 44, "h": 44, "label": "4", "tone": "red"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "Read 4. No comparing: just add 1 to cell 4. Cell 4 is now **1**.", "guess": {"ask": "Next value 1: what does cell 1 become?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "read 1", "add": [{"id": "a2", "type": "box", "x": 200, "y": 52, "w": 44, "h": 44, "label": "4", "tone": "gray"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "1"}, {"id": "a3", "type": "box", "x": 252, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "red"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "red", "fill": "hachure"}], "note": "Read 1 again. Cell 1 goes up once more, to **2**. How often each value appeared is kept as is."}, {"title": "read the rest", "add": [{"id": "a3", "type": "box", "x": 252, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "gray"}, {"id": "a4", "type": "box", "x": 304, "y": 52, "w": 44, "h": 44, "label": "5", "tone": "gray"}, {"id": "a5", "type": "box", "x": 356, "y": 52, "w": 44, "h": 44, "label": "9", "tone": "gray"}, {"id": "a6", "type": "box", "x": 408, "y": 52, "w": 44, "h": 44, "label": "2", "tone": "gray"}, {"id": "a7", "type": "box", "x": 460, "y": 52, "w": 44, "h": 44, "label": "6", "tone": "gray"}, {"id": "a8", "type": "box", "x": 512, "y": 52, "w": 44, "h": 44, "label": "5", "tone": "gray"}, {"id": "a9", "type": "box", "x": 564, "y": 52, "w": 44, "h": 44, "label": "3", "tone": "gray"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "2"}, {"id": "c2", "type": "box", "x": 200, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 356, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 408, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 564, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "The rest, 5, 9, 2, 6, 5, 3, follow the same rule. Red cells went up in this step. Each of the 10 values is read once: O(N).", "guess": {"ask": "What are the first three values of the output?", "choices": ["1, 1, 2", "1, 2, 3", "0, 1, 1"], "answer": ["1, 1, 2"]}}, {"title": "write out", "add": [{"id": "c0", "type": "box", "x": 96, "y": 150, "w": 44, "h": 44, "label": "0", "tone": "gray"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "blue"}, {"id": "c2", "type": "box", "x": 200, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "blue"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "c5", "type": "box", "x": 356, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "blue"}, {"id": "c6", "type": "box", "x": 408, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "c7", "type": "box", "x": 460, "y": 150, "w": 44, "h": 44, "label": "0", "tone": "gray"}, {"id": "c8", "type": "box", "x": 512, "y": 150, "w": 44, "h": 44, "label": "0", "tone": "gray"}, {"id": "c9", "type": "box", "x": 564, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "lo", "type": "text", "x": 24, "y": 312.0, "size": 20, "tone": "mute", "label": "out"}, {"id": "o0", "type": "box", "x": 96, "y": 290, "w": 44, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 148, "y": 290, "w": 44, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 200, "y": 290, "w": 44, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "o3", "type": "box", "x": 252, "y": 290, "w": 44, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "o4", "type": "box", "x": 304, "y": 290, "w": 44, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "o5", "type": "box", "x": 356, "y": 290, "w": 44, "h": 44, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "o6", "type": "box", "x": 408, "y": 290, "w": 44, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "o7", "type": "box", "x": 460, "y": 290, "w": 44, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "o8", "type": "box", "x": 512, "y": 290, "w": 44, "h": 44, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "o9", "type": "box", "x": 564, "y": 290, "w": 44, "h": 44, "label": "9", "tone": "blue", "fill": "hachure"}], "note": "From cell 0 up, write each value as many times as its count: 1 twice, 2 once, 3 twice… Scanning the 10 cells is O(K), so ==O(N + K)== in all. Not a single comparison."}]}
```
:::

Red marks the element just read and the count cell that went up. Gray elements are already read. The numbers under the count cells are the values they stand for.

```python
a = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]
K = 10                                   # value range: 0..9

count = [0] * K
for x in a:
    count[x] += 1                        # how often each value appears
print("count:", count)

out = []
for v in range(K):
    out.extend([v] * count[v])           # smallest first, count times each
print("sorted:", out)
```

Output

```text
count: [0, 2, 1, 2, 1, 2, 1, 0, 0, 1]
sorted: [1, 1, 2, 3, 3, 4, 5, 5, 6, 9]
```

If you're sorting bare values, writing each one out count times is all there is. But when other data rides along, like a name, the items themselves have to move. Then add the counts up from the front to get "the first slot for score v". One person scored 0, so score 1 starts at slot 1; two scored 1, so score 2 starts at slot 3.

```python
people = [(2, "kim"), (1, "lee"), (2, "park"), (0, "choi"), (1, "jung")]
cnt = [0] * 3
for score, _ in people:
    cnt[score] += 1
pos = [0] * 3                            # first slot for score v = how many have a smaller score
for v in range(1, 3):
    pos[v] = pos[v - 1] + cnt[v - 1]
print("start slots:", pos)
res = [None] * len(people)
for score, name in people:               # placing front to back keeps equal scores in order
    res[pos[score]] = (score, name)
    pos[score] += 1
print(res)
```

Output

```text
start slots: [0, 1, 3]
[(0, 'choi'), (1, 'lee'), (1, 'jung'), (2, 'kim'), (2, 'park')]
```

Each item is read front to back, dropped into its slot, and the slot moves on by one. So lee stays before jung and kim before park, just as they came in.

## Why it works

1. With only K kinds of values, the sorted result is fully decided by "how many of each value". Equal values need no telling apart.
2. Counting bumps one cell per element, O(N) in all, and writing the result scans K cells, O(K). Together, O(N + K).
3. With extra data attached, the running total of counts becomes "the first slot for that value", and placing items front to back keeps equal values in their original order.

## Where it breaks

- **Big K hurts**: values from 0 to a billion need a billion count cells, and memory runs out first. When K is much bigger than N, a comparison sort wins.
- **Shift negatives**: cell numbers start at 0, so subtract the minimum first (`count[x - min_value]`).
- **Floats and strings don't fit as is**: use it only when values convert to integers, say multiply two-decimal values by 100.
- **Scattered large values: use a Counter**: count with `Counter(a)` and sort only the keys. With D distinct values that's O(N + D log D).

## Compared with

A comparison sort learns the order only through yes/no questions like "is a smaller than b?", which is why it has an N log N lower bound. Counting sort uses each value directly as a cell number, so that bound doesn't apply. The price is extra knowledge: the values must come from a small range. No free lunch.

::: fold
**If you know JavaScript**

- Make the count array with `new Array(K).fill(0)`, same idea.
- For small ranges a typed array like `Uint32Array` is lighter, and it starts filled with zeros.
- Instead of a Counter, count with a `Map`, then sort its keys with a numeric compare function.
:::

## Check yourself

::: check
Counting-sort the list `[2, 0, 2, 1]`. What are the count array and the result?

The count array is [1, 1, 2] (one 0, one 1, two 2s) and the result is [0, 1, 2, 2].
:::

::: check
For a million integers ranging from 0 to a billion, why not use counting sort, and what instead? Say it in your own words.

The count array would need a billion cells, so time and memory follow K rather than N. Use a comparison sort (`sorted`, O(N log N)), or, if there are few distinct values, count with a Counter and sort only the keys.
:::

::: check
Redo it without looking: cover the picture and write cells 0..4 of the count array after reading `[3, 1, 4, 1]`.

0, 2, 0, 1, 1. The 1 appeared twice, and 3 and 4 once each.
:::
