---
{
  "title": "Why comparison sorting can't beat N log N",
  "summary": "One yes/no comparison at best halves the possible orders, so about N log N comparisons are unavoidable."
}
---
## Why bother?

Merge sort runs in O(N log N). Could a cleverer comparison sort get down to O(N)? The answer is "not while it only compares". Knowing this, instead of trying to write a faster sort you start thinking about avoiding sorting (hashing) or dropping comparisons (counting sort).

## Names first

- **Comparison sort**: a sort that learns about order only through yes/no comparisons like "is a ≤ b?".
- **Decision tree**: a tree where each comparison is a box and yes/no are its two branches. Each leaf at the bottom is one final order.
- **N! (N factorial)**: the product of 1 through N. It's the number of ways to line up N distinct items.
- **Lower bound**: a limit no method can beat in the worst case. Written like Ω(N log N) (Ω, omega, means "at least this much").

It's twenty questions. If there are 6 possible answers, 2 yes/no questions (4 outcomes) aren't enough; you need 3.

## Step by step

Sort three items a, b and c. At the start all 3! = 6 possible orders are candidates. Follow the questions insertion sort actually asks and watch the candidates split.

::: sketch
```json
{"caption": "Decision tree of insertion sort on 3 items: each question splits the candidates", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start: 6 orders", "add": [{"id": "lg", "type": "text", "x": 24, "y": 30, "size": 18, "tone": "mute", "label": "left = yes, right = no"}, {"id": "nR", "type": "box", "x": 278, "y": 40, "w": 84, "h": 40, "label": "a ≤ b ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kR", "type": "text", "x": 368, "y": 60, "size": 18, "tone": "mute", "label": "6 left"}], "note": "Three items a, b, c can be lined up in 3! = 6 orders. Sorting means finding the one true order. A comparison sort can only ask yes/no questions. Insertion sort first asks whether a ≤ b.", "guess": {"ask": "After one answer, how many orders are left on the 'yes' side?", "choices": ["2", "3", "6"], "answer": ["3"]}}, {"title": "question 1", "remove": ["kR"], "add": [{"id": "eY", "type": "line", "x": 320, "y": 80, "x2": 160, "y2": 125}, {"id": "nY", "type": "box", "x": 118, "y": 125, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kY", "type": "text", "x": 208, "y": 145, "size": 18, "tone": "mute", "label": "3 left"}, {"id": "eN", "type": "line", "x": 320, "y": 80, "x2": 470, "y2": 125}, {"id": "nN", "type": "box", "x": 428, "y": 125, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kN", "type": "text", "x": 518, "y": 145, "size": 18, "tone": "mute", "label": "3 left"}, {"id": "nR", "type": "box", "x": 278, "y": 40, "w": 84, "h": 40, "label": "a ≤ b ?", "size": 20}], "note": "If a ≤ b (yes), the 3 orders with a before b remain; otherwise the other 3. One question cuts the candidates at best in half. Yellow boxes still have two or more candidates and need more questions.", "guess": {"ask": "After the second question, how many places are finished (1 candidate)?", "choices": ["0", "1", "2", "4"], "answer": ["2"]}}, {"title": "question 2", "remove": ["kY", "kN"], "add": [{"id": "eYY", "type": "line", "x": 160, "y": 165, "x2": 60, "y2": 210}, {"id": "nYY", "type": "box", "x": 18, "y": 210, "w": 84, "h": 40, "label": "a b c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eYN", "type": "line", "x": 160, "y": 165, "x2": 220, "y2": 210}, {"id": "nYN", "type": "box", "x": 178, "y": 210, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kYN", "type": "text", "x": 268, "y": 230, "size": 18, "tone": "mute", "label": "2 left"}, {"id": "eNY", "type": "line", "x": 470, "y": 165, "x2": 390, "y2": 210}, {"id": "nNY", "type": "box", "x": 348, "y": 210, "w": 84, "h": 40, "label": "b a c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eNN", "type": "line", "x": 470, "y": 165, "x2": 530, "y2": 210}, {"id": "nNN", "type": "box", "x": 488, "y": 210, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "kNN", "type": "text", "x": 578, "y": 230, "size": 18, "tone": "mute", "label": "2 left"}, {"id": "nY", "type": "box", "x": 118, "y": 125, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20}, {"id": "nN", "type": "box", "x": 428, "y": 125, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20}], "note": "With the second question, two lucky branches finish (a b c, b a c, blue boxes). A leaf 'a b c' means the order is a, b, c from smallest. The other two still hold 2 orders each and need a third question.", "guess": {"ask": "How many questions does the unluckiest input need?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "question 3", "remove": ["kYN", "kNN"], "add": [{"id": "eYNY", "type": "line", "x": 220, "y": 250, "x2": 160, "y2": 300}, {"id": "nYNY", "type": "box", "x": 118, "y": 300, "w": 84, "h": 40, "label": "a c b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eYNN", "type": "line", "x": 220, "y": 250, "x2": 280, "y2": 300}, {"id": "nYNN", "type": "box", "x": 238, "y": 300, "w": 84, "h": 40, "label": "c a b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eNNY", "type": "line", "x": 530, "y": 250, "x2": 470, "y2": 300}, {"id": "nNNY", "type": "box", "x": 428, "y": 300, "w": 84, "h": 40, "label": "b c a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eNNN", "type": "line", "x": 530, "y": 250, "x2": 580, "y2": 300}, {"id": "nNNN", "type": "box", "x": 538, "y": 300, "w": 84, "h": 40, "label": "c b a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nYN", "type": "box", "x": 178, "y": 210, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20}, {"id": "nNN", "type": "box", "x": 488, "y": 210, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20}], "note": "The third question splits each remaining pair. Now there are 6 leaves (blue boxes), one per possible order.", "guess": {"ask": "At most how many orders can 2 questions tell apart?", "choices": ["2", "4", "6"], "answer": ["4"]}}, {"title": "Worst path: 3 questions", "add": [{"id": "nYY", "type": "box", "x": 18, "y": 210, "w": 84, "h": 40, "label": "a b c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nYNY", "type": "box", "x": 118, "y": 300, "w": 84, "h": 40, "label": "a c b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nNY", "type": "box", "x": 348, "y": 210, "w": 84, "h": 40, "label": "b a c", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nYNN", "type": "box", "x": 238, "y": 300, "w": 84, "h": 40, "label": "c a b", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nNNY", "type": "box", "x": 428, "y": 300, "w": 84, "h": 40, "label": "b c a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "nNNN", "type": "box", "x": 538, "y": 300, "w": 84, "h": 40, "label": "c b a", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "eY", "type": "line", "x": 320, "y": 80, "x2": 160, "y2": 125, "tone": "red"}, {"id": "eYN", "type": "line", "x": 160, "y": 165, "x2": 220, "y2": 210, "tone": "red"}, {"id": "eYNY", "type": "line", "x": 220, "y": 250, "x2": 160, "y2": 300, "tone": "red"}, {"id": "nR", "type": "box", "x": 278, "y": 40, "w": 84, "h": 40, "label": "a ≤ b ?", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "nY", "type": "box", "x": 118, "y": 125, "w": 84, "h": 40, "label": "b ≤ c ?", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "nYN", "type": "box", "x": 178, "y": 210, "w": 84, "h": 40, "label": "a ≤ c ?", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "sum", "type": "text", "x": 24, "y": 376, "size": 20, "tone": "red", "label": "2 questions → at most 4 leaves < 6;  3 → at most 8 ≥ 6"}], "note": "The red path is the longest. k questions can split into at most 2 multiplied k times (2^k) leaves, so holding 6 leaves needs 2^k ≥ 6, that is k ≥ 3. With N items the same reasoning gives k ≥ log₂(N!)."}]}
```
:::

Yellow boxes are questions with two or more candidates left; blue boxes are leaves where the order is settled.

k questions can tell apart at most 2^k cases. So the number of questions must satisfy 2^k ≥ N!, that is k ≥ log₂(N!). Let's compute it for several N.

```python
import math

for n in [3, 4, 10, 500, 100_000]:
    orders = math.factorial(n)                  # number of possible orders, N!
    need = (orders - 1).bit_length()            # smallest k with 2^k >= N!
    print(f"N = {n:>7,}: at least {need:>9,} questions | N·log2(N) ≈ {n * math.log2(n):>9,.0f}")
```

Output

```text
N =       3: at least         3 questions | N·log2(N) ≈         5
N =       4: at least         5 questions | N·log2(N) ≈         8
N =      10: at least        22 questions | N·log2(N) ≈        33
N =     500: at least     3,768 questions | N·log2(N) ≈     4,483
N = 100,000: at least 1,516,705 questions | N·log2(N) ≈ 1,660,964
```

## Why it works

1. With fewer than N! leaves, two different inputs reach the same leaf, and one of them gets sorted wrong.
2. A binary tree of depth k has at most 2^k leaves, so the worst-case number of comparisons is at least log₂(N!).
3. Just the larger half of N! has N/2 factors that are each at least N/2, so N! ≥ (N/2)^(N/2). Taking logs, log₂(N!) grows the same way as N·log₂N.
4. So the lower bound is Ω(N log N), and merge sort already has that shape, leaving no room to do better.

## Where it breaks

- **It's about the worst case.** Some inputs, like already sorted ones, finish faster: insertion sort handles 500 sorted items with 499 comparisons. The bound says the worst input can't be escaped.
- **Not comparing is the exception.** Counting sort and radix sort use values directly as cell numbers or digits and run in O(N + K) (K is the range of values). They use extra information: the range of the values.

## Check yourself

::: check
Explain why no comparison sort can always finish 4 items in 4 comparisons.

It must tell apart 4! = 24 orders, but 4 yes/no questions tell apart only 2⁴ = 16 cases. At least 5 are needed (2⁵ = 32 ≥ 24).
:::

::: check
Explain binary search's log₂N and sorting's log₂(N!) in one sentence.

Both come from "one yes/no question at best halves the candidates": N candidates need log₂N questions, and N! possible orders need log₂(N!).
:::

::: check
Rebuild it without looking: draw the decision tree for 3 items on paper. How many leaves are there, and under which question is the deepest leaf?

6 leaves, and the deepest ones sit under the third question. Two leaves (a b c, b a c) finish at the second question.
:::
