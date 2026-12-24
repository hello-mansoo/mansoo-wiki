---
{
  "title": "Matrix multiplication and tensors",
  "summary": "Take the dot product of one row and one column, and repeat it for every cell. One neural network layer is one matrix multiplication."
}
---
## Why bother?

Thousands of tokens, thousands of numbers per token, each to be multiplied by weights and added up: how many nested loops is that?

One neural network layer is "multiply each input by a weight and add". With thousands of tokens in a sentence, thousands of numbers per token and thousands of output slots, that multiply-and-add runs in three nested loops.

Matrix multiplication is the name for that whole loop bundled into one operation. Bundled, a graphics processing unit (GPU) can compute thousands of cells at the same time. The Transformer paper picked dot-product attention for this reason: it "can be implemented using highly optimized matrix multiplication code", making it faster and more space-efficient (§3.2.1).

## Names first

- **Scalar**: a single number.
- **Vector**: numbers in one line. The bundle of numbers standing for one token is a vector.
- **Matrix**: numbers in a grid. Horizontal lines are rows; vertical lines are columns.
- **Tensor**: a bundle of numbers with any number of axes. With 3 axes it is a box shape such as (sentences, tokens, features).
- **Shape**: the length along each axis. A matrix with 3 rows and 4 columns has shape (3, 4).
- **Dot product**: multiply two equal-length vectors cell by cell and add everything up.
- **Matrix multiplication**: for A of shape (m, n) and B of shape (n, p), write the dot product of A's row i and B's column j into row i, column j of the result. The result has shape (m, p).
- **Transpose**: rows and columns swapped. The transpose of K is written Kᵀ.

In spreadsheet terms: lay one row of the left table beside one column of the right table, multiply cell by cell, add, and write the sum into one cell of a new table.

## Step by step

We take X (3×4), 3 tokens with 4 features each, and multiply by W (4×2) to cut the features down to 2.

| X | feature1 | feature2 | feature3 | feature4 |
|---|---|---|---|---|
| token1 | 1 | 0 | 2 | 1 |
| token2 | 0 | 1 | 1 | 0 |
| token3 | 2 | 1 | 0 | 1 |

W's first column is [1, 0, 1, 0] and its second is [0, 1, 1, 2]. One rule: **result row i, column j = the dot product of X's row i and W's column j.** It works only because X's column count equals W's row count (both 4).

::: sketch
```json
{"caption": "X(3×4) × W(4×2): result row i, column j is the dot product of X's row i and W's column j", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "start", "add": [{"id": "lx", "type": "text", "x": 112, "y": 70, "label": "X (3×4)", "size": 20}, {"id": "lw", "type": "text", "x": 360, "y": 50, "label": "W (4×2)", "size": 20}, {"id": "lr", "type": "text", "x": 552, "y": 70, "label": "XW (3×2)", "size": 20}, {"id": "times", "type": "text", "x": 330, "y": 156.0, "label": "×", "size": 28}, {"id": "eq", "type": "text", "x": 508, "y": 156.0, "label": "=", "size": 28}, {"id": "tk0", "type": "text", "x": 22, "y": 116.0, "label": "token1", "size": 18}, {"id": "x00", "type": "box", "x": 112, "y": 96, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x01", "type": "box", "x": 160, "y": 96, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "x02", "type": "box", "x": 208, "y": 96, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "x03", "type": "box", "x": 256, "y": 96, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "tk1", "type": "text", "x": 22, "y": 156.0, "label": "token2", "size": 18}, {"id": "x10", "type": "box", "x": 112, "y": 136, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "x11", "type": "box", "x": 160, "y": 136, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x12", "type": "box", "x": 208, "y": 136, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x13", "type": "box", "x": 256, "y": 136, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "tk2", "type": "text", "x": 22, "y": 196.0, "label": "token3", "size": 18}, {"id": "x20", "type": "box", "x": 112, "y": 176, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "x21", "type": "box", "x": 160, "y": 176, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x22", "type": "box", "x": 208, "y": 176, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "x23", "type": "box", "x": 256, "y": 176, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w00", "type": "box", "x": 360, "y": 76, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w01", "type": "box", "x": 408, "y": 76, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "w10", "type": "box", "x": 360, "y": 116, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "w11", "type": "box", "x": 408, "y": 116, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w20", "type": "box", "x": 360, "y": 156, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w21", "type": "box", "x": 408, "y": 156, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w30", "type": "box", "x": 360, "y": 196, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "w31", "type": "box", "x": 408, "y": 196, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "r00", "type": "box", "x": 552, "y": 96, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r01", "type": "box", "x": 600, "y": 96, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r10", "type": "box", "x": 552, "y": 136, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r11", "type": "box", "x": 600, "y": 136, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r20", "type": "box", "x": 552, "y": 176, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r21", "type": "box", "x": 600, "y": 176, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "shape: (3, 4) × (4, 2) → (3, 2)", "size": 20}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "the middle 4 and 4 match, so it works", "size": 20}], "note": "X is 3 tokens × 4 features, W is 4 × 2. ==X's column count and W's row count are both 4==, so they can be multiplied, and the result is 3 × 2. Every result cell is still a question mark.", "guess": {"ask": "Result row 1, column 1 is the dot product of which parts?", "choices": ["X row 1 · W col 1", "X col 1 · W row 1", "X row 1 · W row 1"], "answer": ["X row 1 · W col 1"]}}, {"title": "row 1, col 1", "add": [{"id": "r00", "type": "box", "x": 552, "y": 96, "w": 48, "h": 40, "label": "3", "tone": "red", "fill": "hachure", "size": 20}, {"id": "rowhl", "type": "box", "x": 108, "y": 92, "w": 200, "h": 48, "tone": "red"}, {"id": "colhl", "type": "box", "x": 356, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "1×1 + 0×0 + 2×1 + 1×0 = 3", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "row 1, col 1 · multiplications so far: 4", "size": 20}], "note": "Result row 1, column 1 is **X's row 1** times **W's column 1**, cell by cell, added up. 1×1 + 0×0 + 2×1 + 1×0 = 3.", "guess": {"ask": "What is result row 1, column 2?", "choices": ["2", "3", "4"], "answer": ["4"]}}, {"title": "row 1, col 2", "add": [{"id": "r00", "type": "box", "x": 552, "y": 96, "w": 48, "h": 40, "label": "3", "size": 20}, {"id": "r01", "type": "box", "x": 600, "y": 96, "w": 48, "h": 40, "label": "4", "tone": "red", "fill": "hachure", "size": 20}, {"id": "colhl", "type": "box", "x": 404, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "1×0 + 0×1 + 2×1 + 1×2 = 4", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "row 1, col 2 · multiplications so far: 8", "size": 20}], "note": "The same row 1, now paired with W's column 2. 1×0 + 0×1 + 2×1 + 1×2 = 4. Token 1's two new features are ==[3, 4]==."}, {"title": "row 2, col 1", "add": [{"id": "r01", "type": "box", "x": 600, "y": 96, "w": 48, "h": 40, "label": "4", "size": 20}, {"id": "r10", "type": "box", "x": 552, "y": 136, "w": 48, "h": 40, "label": "1", "tone": "red", "fill": "hachure", "size": 20}, {"id": "rowhl", "type": "box", "x": 108, "y": 132, "w": 200, "h": 48, "tone": "red"}, {"id": "colhl", "type": "box", "x": 356, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "0×1 + 1×0 + 1×1 + 0×0 = 1", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "row 2, col 1 · multiplications so far: 12", "size": 20}], "note": "Down to row 2. 0×1 + 1×0 + 1×1 + 0×0 = 1. Cells multiplied by 0 add nothing to the result."}, {"title": "row 2, col 2", "add": [{"id": "r10", "type": "box", "x": 552, "y": 136, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "r11", "type": "box", "x": 600, "y": 136, "w": 48, "h": 40, "label": "2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "colhl", "type": "box", "x": 404, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "0×0 + 1×1 + 1×1 + 0×2 = 2", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "row 2, col 2 · multiplications so far: 16", "size": 20}], "note": "0×0 + 1×1 + 1×1 + 0×2 = 2. Token 2 is ==[1, 2]==.", "guess": {"ask": "What is result row 3, column 1?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "row 3, col 1", "add": [{"id": "r11", "type": "box", "x": 600, "y": 136, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "r20", "type": "box", "x": 552, "y": 176, "w": 48, "h": 40, "label": "2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "rowhl", "type": "box", "x": 108, "y": 172, "w": 200, "h": 48, "tone": "red"}, {"id": "colhl", "type": "box", "x": 356, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "2×1 + 1×0 + 0×1 + 1×0 = 2", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "row 3, col 1 · multiplications so far: 20", "size": 20}], "note": "Row 3. 2×1 + 1×0 + 0×1 + 1×0 = 2."}, {"title": "row 3, col 2", "add": [{"id": "r20", "type": "box", "x": 552, "y": 176, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "r21", "type": "box", "x": 600, "y": 176, "w": 48, "h": 40, "label": "3", "tone": "red", "fill": "hachure", "size": 20}, {"id": "colhl", "type": "box", "x": 404, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "2×0 + 1×1 + 0×1 + 1×2 = 3", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "row 3, col 2 · multiplications so far: 24", "size": 20}], "note": "The last cell. 2×0 + 1×1 + 0×1 + 1×2 = 3. All six result cells are filled.", "guess": {"ask": "How many multiplications in total?", "choices": ["6", "12", "24"], "answer": ["24"]}}, {"title": "summary", "remove": ["rowhl", "colhl"], "add": [{"id": "r21", "type": "box", "x": 600, "y": 176, "w": 48, "h": 40, "label": "3", "size": 20}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "6 cells × length-4 dot product = 24 multiplications", "size": 20}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "the same W for every token: 4 features → 2", "tone": "blue", "size": 20}], "note": "Each of the 6 cells took a length-4 dot product, so there were **3 × 4 × 2 = 24 multiplications**. No cell waits for another, so a GPU computes ==all six at once==."}]}
```
:::

The red outline is the row of X in use, the blue outline is the column of W, and the red-filled cell is the result just written. The line below shows that cell's dot product.

```python
def matmul(A, B):
    n = len(B)                                   # A's column count must equal B's row count
    assert all(len(row) == n for row in A), "shapes don't match"
    cols = list(zip(*B))                         # B's columns
    return [[sum(a * b for a, b in zip(row, col)) for col in cols] for row in A]

X = [[1, 0, 2, 1],                               # 3 tokens × 4 features
     [0, 1, 1, 0],
     [2, 1, 0, 1]]
W = [[1, 0],                                     # 4 features → 2
     [0, 1],
     [1, 1],
     [0, 2]]
print("XW =", matmul(X, W), "multiplications:", 3 * 4 * 2)

A = [[1, 2], [3, 4]]
B = [[0, 1], [1, 0]]
print("AB =", matmul(A, B), "BA =", matmul(B, A))

batch = [X, [[1, 1, 1, 1], [0, 0, 0, 1], [1, 0, 0, 0]]]   # 2 sentences × 3 tokens × 4 features
out = [matmul(sentence, W) for sentence in batch]
print("shape", (len(batch), len(X), len(W)), "→", (len(out), len(out[0]), len(out[0][0])), out[1])

try:
    matmul(W, W)
except AssertionError as e:
    print("W × W:", e)
```

Output

```text
XW = [[3, 4], [1, 2], [2, 3]] multiplications: 24
AB = [[2, 1], [4, 3]] BA = [[3, 4], [1, 2]]
shape (2, 3, 4) → (2, 3, 2) [[2, 4], [0, 2], [1, 0]]
W × W: shapes don't match
```

- **XW**: (3, 4) × (4, 2) → (3, 2). Every token used the same W. That took 3 × 4 × 2 = 24 multiplications.
- **AB and BA**: B is a "swap the two" matrix. Multiplied on the right it swaps A's columns; on the left it swaps A's rows. Change the order and the result changes.
- **Tensor**: stacking 2 sentences into a (2, 3, 4) tensor and multiplying by W gives (2, 3, 2). Only the last axis changes, 4 to 2; the front axes (sentences, tokens) come along unchanged. PyTorch's `torch.matmul` function treats the front axes as a batch in the same way.
- **W × W**: (4, 2) × (4, 2) can't be multiplied, because the middle lengths 2 and 4 differ.

## Why it works

1. One result cell is a dot product of one input line and one weight line. So a neural network's weighted sum and matrix multiplication are the same calculation.
2. The middle lengths must match because the dot product pairs cells one to one. If they don't, some cells have no partner.
3. The m × p result cells never wait for each other, so they can be computed at the same time. That is why GPUs are fast here.
4. There are m × n × p multiplications because each of the m × p cells takes one dot product of length n.

## Where it breaks

- **Shape errors**: most real bugs are axes in the wrong order. Forget a transpose (Kᵀ) and the shapes won't match; with square matrices you get wrong values and no error.
- **Order**: AB and BA usually differ.
- **Length squared**: multiplying two length-n, width-d sentences as (n, d) × (d, n) gives an n × n result and n·d·n multiplications. That is why Table 1 of the paper lists one self-attention layer's cost as O(n²·d). O(…) is Big-O notation: how time grows as the input grows.
- **Floating point**: adding in a different order can change the last digits slightly. GPUs split the sums up and add them in a different order.

## Compared with

:::: compare
::: col
**Python by hand**

Like the `matmul` function above, it loops a dot product over every row and column. You can see the work, but the cells are filled one at a time.
:::
::: col
**PyTorch**

```python
Y = X @ W   # same calculation when X and W are tensors
            # shape rule: (3, 4) @ (4, 2) → (3, 2)
```

It bundles the same work and runs it all at once on a GPU.
:::
::::

::: fold
**If you know JavaScript**

The array methods `map` and `reduce` are enough to write the same thing. The difference is speed.

```javascript
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const matmul = (A, B) => A.map((row) => B[0].map((_, j) => dot(row, B.map((r) => r[j]))));
const X = [[1, 0, 2, 1], [0, 1, 1, 0], [2, 1, 0, 1]];
const W = [[1, 0], [0, 1], [1, 1], [0, 2]];
console.log(JSON.stringify(matmul(X, W)));
```

Output

```text
[[3,4],[1,2],[2,3]]
```
:::

## Check yourself

::: check
Multiply a (5, 3) matrix by a (3, 7) matrix. What is the result's shape, and how many multiplications?

The result is (5, 7). Each of its 35 cells takes a length-3 dot product, so 5 × 3 × 7 = 105 multiplications.
:::

::: check
Without looking, recompute token3's row [2, 1, 0, 1] times W, which gives [2, 3].

With the first column [1, 0, 1, 0]: 2 + 0 + 0 + 0 = 2. With the second column [0, 1, 1, 2]: 0 + 1 + 0 + 2 = 3.
:::

::: check
If the token count n doubles, how many times more multiplications does the n × n score table need?

Four times, since it is n·d·n: the width d stays put and n appears twice.
:::
