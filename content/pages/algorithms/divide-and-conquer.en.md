---
{
  "title": "Divide and conquer",
  "summary": "Split a problem into smaller ones of the same shape, solve each, and combine the answers."
}
---
## Why bother?

How would you sort 8 shuffled cards quickly? Comparing every card with every other card is O(N²). With 100,000 cards that is about 5 billion comparisons.

But **merging two piles that are already sorted** is easy. Keep putting down the smaller of the two top cards, and the work is just the number of cards. So: "split in half, sort each half, merge", over and over. When a big problem is hard to attack head-on, splitting it into smaller problems of the same shape often cracks it.

## Names first

- **Divide and conquer**: a way to design a solution in three steps.
  - **Divide**: split the problem into smaller problems of the same shape.
  - **Conquer**: solve the small problems recursively. When one is small enough (the **base case**), answer it directly.
  - **Combine**: merge the small answers into the answer to the original problem.
- **Merge sort**: a sort that splits in half and merges the two sorted halves.
- **Recurrence**: a formula that writes the time for size N in terms of the time for smaller sizes. For merge sort it is T(N) = 2T(N/2) + N. T(N) is the time for size N, 2T(N/2) is the time for the two halves, and the last N is the time to merge.

Say you have to sort thirty test papers by score. Hand half to each of two friends, and when the two sorted piles come back, merge them by comparing the top sheets. Each friend does the same: splits again and hands the halves on.

## Step by step

We start with the shuffled cards [5, 2, 7, 1, 8, 3, 6, 4]. Halve them three times (8 → 4 → 2 → 1 card) and every pile has one card, and one card is already sorted. Then we merge, and the piles grow.

::: sketch
```json
{"caption": "Merge sort: halve, then merge sorted piles", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "Start", "add": [{"id": "r0c0_0", "type": "box", "x": 210, "y": 22, "w": 44, "h": 38, "label": "5"}, {"id": "r0c0_1", "type": "box", "x": 258, "y": 22, "w": 44, "h": 38, "label": "2"}, {"id": "r0c0_2", "type": "box", "x": 306, "y": 22, "w": 44, "h": 38, "label": "7"}, {"id": "r0c0_3", "type": "box", "x": 354, "y": 22, "w": 44, "h": 38, "label": "1"}, {"id": "r0c0_4", "type": "box", "x": 402, "y": 22, "w": 44, "h": 38, "label": "8"}, {"id": "r0c0_5", "type": "box", "x": 450, "y": 22, "w": 44, "h": 38, "label": "3"}, {"id": "r0c0_6", "type": "box", "x": 498, "y": 22, "w": 44, "h": 38, "label": "6"}, {"id": "r0c0_7", "type": "box", "x": 546, "y": 22, "w": 44, "h": 38, "label": "4"}, {"id": "lab0", "type": "text", "x": 24, "y": 41.0, "size": 18, "label": "start"}], "note": "8 shuffled cards. Let's cut them in half in the middle.", "guess": {"ask": "How many halvings until every pile has one card?", "choices": ["2", "3", "4", "8"], "answer": ["3"]}}, {"title": "Split 1", "add": [{"id": "r0c0_0", "type": "box", "x": 210, "y": 22, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r0c0_1", "type": "box", "x": 258, "y": 22, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r0c0_2", "type": "box", "x": 306, "y": 22, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r0c0_3", "type": "box", "x": 354, "y": 22, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r0c0_4", "type": "box", "x": 402, "y": 22, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r0c0_5", "type": "box", "x": 450, "y": 22, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r0c0_6", "type": "box", "x": 498, "y": 22, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r0c0_7", "type": "box", "x": 546, "y": 22, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r1c0_0", "type": "box", "x": 199, "y": 78, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r1c0_1", "type": "box", "x": 247, "y": 78, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r1c0_2", "type": "box", "x": 295, "y": 78, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r1c0_3", "type": "box", "x": 343, "y": 78, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r1c1_0", "type": "box", "x": 413, "y": 78, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r1c1_1", "type": "box", "x": 461, "y": 78, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r1c1_2", "type": "box", "x": 509, "y": 78, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r1c1_3", "type": "box", "x": 557, "y": 78, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "lab1", "type": "text", "x": 24, "y": 97.0, "size": 18, "label": "split 1"}], "note": "Cut every pile in the middle: [5, 2, 7, 1] [8, 3, 6, 4]. Nothing is sorted yet."}, {"title": "Split 2", "add": [{"id": "r1c0_0", "type": "box", "x": 199, "y": 78, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r1c0_1", "type": "box", "x": 247, "y": 78, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r1c0_2", "type": "box", "x": 295, "y": 78, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r1c0_3", "type": "box", "x": 343, "y": 78, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r1c1_0", "type": "box", "x": 413, "y": 78, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r1c1_1", "type": "box", "x": 461, "y": 78, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r1c1_2", "type": "box", "x": 509, "y": 78, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r1c1_3", "type": "box", "x": 557, "y": 78, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r2c0_0", "type": "box", "x": 177, "y": 134, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r2c0_1", "type": "box", "x": 225, "y": 134, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r2c1_0", "type": "box", "x": 295, "y": 134, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r2c1_1", "type": "box", "x": 343, "y": 134, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r2c2_0", "type": "box", "x": 413, "y": 134, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r2c2_1", "type": "box", "x": 461, "y": 134, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r2c3_0", "type": "box", "x": 531, "y": 134, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r2c3_1", "type": "box", "x": 579, "y": 134, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "lab2", "type": "text", "x": 24, "y": 153.0, "size": 18, "label": "split 2"}], "note": "Cut every pile in the middle: [5, 2] [7, 1] [8, 3] [6, 4]. Nothing is sorted yet."}, {"title": "Split 3: one card each", "add": [{"id": "r2c0_0", "type": "box", "x": 177, "y": 134, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r2c0_1", "type": "box", "x": 225, "y": 134, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r2c1_0", "type": "box", "x": 295, "y": 134, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r2c1_1", "type": "box", "x": 343, "y": 134, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r2c2_0", "type": "box", "x": 413, "y": 134, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r2c2_1", "type": "box", "x": 461, "y": 134, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r2c3_0", "type": "box", "x": 531, "y": 134, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r2c3_1", "type": "box", "x": 579, "y": 134, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r3c0_0", "type": "box", "x": 133, "y": 190, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r3c1_0", "type": "box", "x": 203, "y": 190, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r3c2_0", "type": "box", "x": 273, "y": 190, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r3c3_0", "type": "box", "x": 343, "y": 190, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r3c4_0", "type": "box", "x": 413, "y": 190, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r3c5_0", "type": "box", "x": 483, "y": 190, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r3c6_0", "type": "box", "x": 553, "y": 190, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r3c7_0", "type": "box", "x": 623, "y": 190, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "lab3", "type": "text", "x": 24, "y": 209.0, "size": 18, "label": "split 3"}], "note": "Every pile has one card now. One card is ==sorted already== (the base case). Time to merge.", "guess": {"ask": "Merging [5] and [2] gives?", "choices": ["[5, 2]", "[2, 5]"], "answer": ["[2, 5]"]}}, {"title": "Merge 1", "add": [{"id": "r3c0_0", "type": "box", "x": 133, "y": 190, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r3c1_0", "type": "box", "x": 203, "y": 190, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r3c2_0", "type": "box", "x": 273, "y": 190, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r3c3_0", "type": "box", "x": 343, "y": 190, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r3c4_0", "type": "box", "x": 413, "y": 190, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r3c5_0", "type": "box", "x": 483, "y": 190, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r3c6_0", "type": "box", "x": 553, "y": 190, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r3c7_0", "type": "box", "x": 623, "y": 190, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r4c0_0", "type": "box", "x": 177, "y": 246, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r4c0_1", "type": "box", "x": 225, "y": 246, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r4c1_0", "type": "box", "x": 295, "y": 246, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r4c1_1", "type": "box", "x": 343, "y": 246, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r4c2_0", "type": "box", "x": 413, "y": 246, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r4c2_1", "type": "box", "x": 461, "y": 246, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r4c3_0", "type": "box", "x": 531, "y": 246, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "r4c3_1", "type": "box", "x": 579, "y": 246, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "lab4", "type": "text", "x": 24, "y": 265.0, "size": 18, "label": "merge 1"}, {"id": "cnt4", "type": "text", "x": 637, "y": 265.0, "size": 18, "tone": "blue", "label": "8 cards"}], "note": "Compare the fronts of two neighbouring piles and put down the smaller first: [2, 5] [1, 7] [3, 8] [4, 6]. **8 cards** this step, 8 so far.", "guess": {"ask": "Merging [2, 5] and [1, 7]: which card goes down first?", "choices": ["1", "2", "5", "7"], "answer": ["1"]}}, {"title": "Merge 2", "add": [{"id": "r4c0_0", "type": "box", "x": 177, "y": 246, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r4c0_1", "type": "box", "x": 225, "y": 246, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r4c1_0", "type": "box", "x": 295, "y": 246, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r4c1_1", "type": "box", "x": 343, "y": 246, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r4c2_0", "type": "box", "x": 413, "y": 246, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r4c2_1", "type": "box", "x": 461, "y": 246, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r4c3_0", "type": "box", "x": 531, "y": 246, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r4c3_1", "type": "box", "x": 579, "y": 246, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r5c0_0", "type": "box", "x": 199, "y": 302, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r5c0_1", "type": "box", "x": 247, "y": 302, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r5c0_2", "type": "box", "x": 295, "y": 302, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r5c0_3", "type": "box", "x": 343, "y": 302, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r5c1_0", "type": "box", "x": 413, "y": 302, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r5c1_1", "type": "box", "x": 461, "y": 302, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "r5c1_2", "type": "box", "x": 509, "y": 302, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r5c1_3", "type": "box", "x": 557, "y": 302, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "lab5", "type": "text", "x": 24, "y": 321.0, "size": 18, "label": "merge 2"}, {"id": "cnt5", "type": "text", "x": 615, "y": 321.0, "size": 18, "tone": "blue", "label": "8 cards"}], "note": "Compare the fronts of two neighbouring piles and put down the smaller first: [1, 2, 5, 7] [3, 4, 6, 8]. **8 cards** this step, 16 so far.", "guess": {"ask": "When all merging is done, how many cards were put down in total?", "choices": ["16", "24", "64"], "answer": ["24"]}}, {"title": "Merge 3", "add": [{"id": "r5c0_0", "type": "box", "x": 199, "y": 302, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r5c0_1", "type": "box", "x": 247, "y": 302, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r5c0_2", "type": "box", "x": 295, "y": 302, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r5c0_3", "type": "box", "x": 343, "y": 302, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r5c1_0", "type": "box", "x": 413, "y": 302, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r5c1_1", "type": "box", "x": 461, "y": 302, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r5c1_2", "type": "box", "x": 509, "y": 302, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r5c1_3", "type": "box", "x": 557, "y": 302, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r6c0_0", "type": "box", "x": 210, "y": 358, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r6c0_1", "type": "box", "x": 258, "y": 358, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r6c0_2", "type": "box", "x": 306, "y": 358, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r6c0_3", "type": "box", "x": 354, "y": 358, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "r6c0_4", "type": "box", "x": 402, "y": 358, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r6c0_5", "type": "box", "x": 450, "y": 358, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r6c0_6", "type": "box", "x": 498, "y": 358, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r6c0_7", "type": "box", "x": 546, "y": 358, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "lab6", "type": "text", "x": 24, "y": 377.0, "size": 18, "label": "merge 3"}, {"id": "cnt6", "type": "text", "x": 604, "y": 377.0, "size": 18, "tone": "blue", "label": "8 cards"}], "note": "Compare the fronts of two neighbouring piles and put down the smaller first: [1, 2, 3, 4, 5, 6, 7, 8]. **8 cards** this step, 24 so far. 3 levels × 8 cards = 24."}]}
```
:::

The top four rows split and the bottom three rows merge. The red row holds the piles made in this step; gray rows are earlier steps. The number on the right is how many cards were put down in that step. The picture collects all merges at the same depth into one row.

The code merges depth-first, left pile first, so only the order differs. The indentation in the output is the recursion depth.

```python
placed = 0                         # cards placed while merging

def merge_sort(a, depth=0):
    global placed
    if len(a) <= 1:                # base case: one card is already sorted
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid], depth + 1)     # divide + conquer
    right = merge_sort(a[mid:], depth + 1)
    merged, i, j = [], 0, 0        # combine: smaller of the two fronts first
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    merged += left[i:] + right[j:]
    placed += len(merged)
    print("  " * depth + f"merge {left} + {right} → {merged}")
    return merged

print(merge_sort([5, 2, 7, 1, 8, 3, 6, 4]))
print("cards placed:", placed)
```

Output

```text
    merge [5] + [2] → [2, 5]
    merge [7] + [1] → [1, 7]
  merge [2, 5] + [1, 7] → [1, 2, 5, 7]
    merge [8] + [3] → [3, 8]
    merge [6] + [4] → [4, 6]
  merge [3, 8] + [4, 6] → [3, 4, 6, 8]
merge [1, 2, 5, 7] + [3, 4, 6, 8] → [1, 2, 3, 4, 5, 6, 7, 8]
[1, 2, 3, 4, 5, 6, 7, 8]
cards placed: 24
```

## Why it works

1. One merge costs as many steps as there are cards in the two piles. Comparing only the two top cards is enough because both piles are **already sorted**: the smallest remaining card is always on top of one of them.
2. Merging all piles at one depth puts down every card (all N) once.
3. The number of depths is "how many halvings until one card", which is log₂N. For 8 cards, 3 levels.
4. So the total is N × log₂N = 8 × 3 = 24. For N = 100,000 that is about 1.66 million, nowhere near the 5 billion of comparing every pair.

## Where it breaks

- **Overlapping subproblems waste work.** The Fibonacci recursion `fib(n − 1) + fib(n − 2)` also splits the problem, but it solves the same small problems again and again. When they overlap, switch to dynamic programming (DP), which writes answers down.
- **Lopsided splits are slow.** If quicksort always picks the smallest card as its pivot, it splits into N−1 and 0 cards, the depth becomes N and the total O(N²). You get depth log N only when the halves are even.
- **An expensive combine gains nothing.** If merging costs O(N²), the whole thing is at least O(N²). The combine cost decides how fast divide and conquer is.
- **Sometimes there is only one small problem.** Binary search and fast exponentiation solve just one halved problem, so they are O(log N). Halving an exponent b takes as many steps as b has binary digits, so even b = 10¹⁸ needs only 60. Python's `pow(a, b, m)` uses the same idea of splitting the exponent into binary.

## Compared with

:::: compare
::: col
**Divide and conquer (merge sort)**

The small problems do not overlap. Solve them separately, merge on the way up, done.
:::
::: col
**Dynamic programming (Fibonacci)**

The same small problem comes up many times. Write each answer in a table once and reuse it.
:::
::::

Like depth-first search (DFS), it is written with recursion. But DFS goes looking for places to visit, while divide and conquer carries answers back up and combines them.

::: fold
**If you know JavaScript**

In V8, `Array.prototype.sort` uses TimSort, a refined merge sort (V8 blog, "Getting things sorted in V8"). Python's `sorted` is TimSort-based too. So in either language you rarely write merge sort yourself. Divide and conquer is a thinking tool: it explains why "one sort = N log N" and helps you split a problem you have never seen.
:::

## Check yourself

::: check
Merge-sorting 16 cards: how many merge levels are there, and how many times do you put a card down in total?

log₂16 = 4 levels, with 16 cards per level, so 16 × 4 = 64.
:::

::: check
Name a situation where "compare only the fronts of the two piles" stops working.

When either pile is not sorted. Then the smallest remaining card could be somewhere other than the top. That is why only sorted piles, starting from the one-card base case, are passed upward.
:::

::: check
Redraw it without looking: write [4, 1, 3, 2] on paper and split and merge all the way. In which step do the actual comparisons happen?

Split: [4, 1] [3, 2] → [4] [1] [3] [2]. Merge: [1, 4] [2, 3] → [1, 2, 3, 4]. Comparisons happen only while merging.
:::
