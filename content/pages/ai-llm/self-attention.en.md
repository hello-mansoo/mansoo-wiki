---
{
  "title": "Self-attention: query, key, value",
  "summary": "Every token in a sentence scores how much to look at every other token, then builds its new vector by mixing their information in those proportions."
}
---
## Why bother?

In "the cat ate the fish", how does a model know **what** was eaten?

To pin down "ate", you need to look at **who** (the cat) and **what** (the fish). But an embedding is a fixed vector per token, so the vector for "ate" alone knows nothing about this sentence. A token has to look at the other tokens and fetch what it needs.

Before the Transformer, recurrent neural networks (RNNs) read tokens one at a time and passed information along. Information from a distant token had to travel through many steps, and each step had to wait for the previous one, so the work was hard to run in parallel (paper §1). Self-attention compares **every pair of tokens at once**. Within one layer, any two positions are one step apart, and the computation is a few matrix multiplications that run all at once (§4, Table 1).

## Names first

First, the math words.

- **Vector and matrix**: a vector is a row of numbers; a matrix is a table of stacked vectors. The matrix product X·W multiplies each row of X with W to make a new row.
- **Dot product**: multiply two vectors position by position and add everything up. The more two vectors point the same way, the bigger it is.
- **Transpose**: swap a matrix's rows and columns. The transpose of a matrix K is written Kᵀ.
- **Softmax**: a function that turns a list of numbers into proportions that are all positive and sum to 1. Bigger numbers get bigger shares.

Now the attention words. The paper's definition (§3.2): attention is **a function that takes one query and a set of key-value pairs and produces an output**. The output is a weighted sum of the values, and each value's weight comes from how well the query matches that value's key.

- **Query (Q)**: a vector saying "here's the information I'm looking for". One per token.
- **Key (K)**: a label vector saying "here's the information I have". Dotted with a query, it gives a score.
- **Value (V)**: the content actually handed over. Values are mixed in proportion to the scores.
- **Weight matrices W_Q, W_K, W_V**: matrices that turn the input X into Q, K and V. Training sets them. Q = X·W_Q, and so on.
- **Self**: Q, K and V all come from **the same sentence** (the same X) (§3.2.3). When a translation decoder's queries look at the encoder's sentence, that's called cross-attention.
- **d_k**: the length (number of entries) of the query and key vectors. Scores are divided by √d_k; why is the next page.
- **Attention weights (A)**: the score table after softmax. Row i is "how much token i looks at each token".

Think of a library. You walk in with a question (query), scan the titles on the spines (keys), read the more relevant books more (weights), and mix what you read (values) into your notes. The difference: you read a little of every book.

## Where we start

Three tokens, each an input vector X of 4 numbers. We keep the Korean word order of the example sentence (subject, object, verb): cat, fish, ate. These numbers aren't learned; they're 0s and 1s chosen so you can follow by hand.

| X | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| cat | 1 | 0 | 1 | 0 |
| fish | 0 | 1 | 0 | 1 |
| ate | 1 | 1 | 0 | 0 |

The three weight matrices (4×4 each), written row by row:

- W_Q: `[0,0,1,0] [0,1,1,0] [1,0,0,1] [0,1,0,1]`
- W_K: `[1,0,0,1] [0,0,1,0] [0,1,0,0] [0,0,1,0]`
- W_V: `[1,0,0,0] [0,0,1,0] [0,1,0,0] [0,0,0,1]`

d_k is 4, so √d_k is 2. Because X's rows are only 0s and 1s, X·W is "the sum of the rows of W where X has a 1". For example, cat is [1, 0, 1, 0], so its row is W's row 1 plus row 3.

## Step by step

Five steps. **Make Q, K and V → take the dot product of every pair → divide by √d_k → softmax each row → mix V in those proportions.**

::: sketch
```json
{"caption": "Self-attention on 3 tokens: scores → ÷√d_k → softmax → weighted sum of values", "kind": "frames", "width": 720, "height": 420, "frames": [{"title": "input X", "add": [{"id": "t0", "type": "text", "x": 20, "y": 66, "label": "cat", "size": 18}, {"id": "t1", "type": "text", "x": 20, "y": 100, "label": "fish", "size": 18}, {"id": "t2", "type": "text", "x": 20, "y": 134, "label": "ate", "size": 18}, {"id": "hX", "type": "text", "x": 110, "y": 30, "label": "input X", "size": 18, "tone": "mute"}, {"id": "x0", "type": "text", "x": 110, "y": 66, "label": "[1, 0, 1, 0]", "size": 18}, {"id": "x1", "type": "text", "x": 110, "y": 100, "label": "[0, 1, 0, 1]", "size": 18}, {"id": "x2", "type": "text", "x": 110, "y": 134, "label": "[1, 1, 0, 0]", "size": 18}, {"id": "gt", "type": "text", "x": 20, "y": 176, "label": "d_k = 4, √d_k = 2", "size": 18, "tone": "mute"}], "note": "Three tokens arrive, each as a 4-number vector (**X**). No token has looked at any other yet. The numbers are ==0s and 1s chosen by hand== so you can follow along.", "guess": {"ask": "Q, K and V all come from the same X. Are they equal?", "choices": ["equal", "different"], "answer": ["different"]}}, {"title": "make Q, K, V", "add": [{"id": "hQ", "type": "text", "x": 250, "y": 30, "label": "Q = X·W_Q", "size": 18, "tone": "mute"}, {"id": "q0", "type": "text", "x": 250, "y": 66, "label": "[1, 0, 1, 1]", "size": 18, "tone": "red"}, {"id": "q1", "type": "text", "x": 250, "y": 100, "label": "[0, 2, 1, 1]", "size": 18, "tone": "red"}, {"id": "q2", "type": "text", "x": 250, "y": 134, "label": "[0, 1, 2, 0]", "size": 18, "tone": "red"}, {"id": "hK", "type": "text", "x": 390, "y": 30, "label": "K = X·W_K", "size": 18, "tone": "mute"}, {"id": "k0", "type": "text", "x": 390, "y": 66, "label": "[1, 1, 0, 1]", "size": 18, "tone": "red"}, {"id": "k1", "type": "text", "x": 390, "y": 100, "label": "[0, 0, 2, 0]", "size": 18, "tone": "red"}, {"id": "k2", "type": "text", "x": 390, "y": 134, "label": "[1, 0, 1, 1]", "size": 18, "tone": "red"}, {"id": "hV", "type": "text", "x": 530, "y": 30, "label": "V = X·W_V", "size": 18, "tone": "mute"}, {"id": "v0", "type": "text", "x": 530, "y": 66, "label": "[1, 1, 0, 0]", "size": 18, "tone": "red"}, {"id": "v1", "type": "text", "x": 530, "y": 100, "label": "[0, 0, 1, 1]", "size": 18, "tone": "red"}, {"id": "v2", "type": "text", "x": 530, "y": 134, "label": "[1, 0, 1, 0]", "size": 18, "tone": "red"}], "note": "Multiply the same X by three different matrices to get **queries Q**, **keys K** and **values V**. With only 0s and 1s, each row is just the sum of the W rows where X has a 1. Same X, yet ==all three differ==.", "guess": {"ask": "What is ate's query dotted with fish's key?", "choices": ["2", "3", "4"], "answer": ["4"]}}, {"title": "scores S = Q·Kᵀ", "add": [{"id": "q0", "type": "text", "x": 250, "y": 66, "label": "[1, 0, 1, 1]", "size": 18}, {"id": "q1", "type": "text", "x": 250, "y": 100, "label": "[0, 2, 1, 1]", "size": 18}, {"id": "q2", "type": "text", "x": 250, "y": 134, "label": "[0, 1, 2, 0]", "size": 18}, {"id": "k0", "type": "text", "x": 390, "y": 66, "label": "[1, 1, 0, 1]", "size": 18}, {"id": "k1", "type": "text", "x": 390, "y": 100, "label": "[0, 0, 2, 0]", "size": 18}, {"id": "k2", "type": "text", "x": 390, "y": 134, "label": "[1, 0, 1, 1]", "size": 18}, {"id": "v0", "type": "text", "x": 530, "y": 66, "label": "[1, 1, 0, 0]", "size": 18}, {"id": "v1", "type": "text", "x": 530, "y": 100, "label": "[0, 0, 1, 1]", "size": 18}, {"id": "v2", "type": "text", "x": 530, "y": 134, "label": "[1, 0, 1, 0]", "size": 18}, {"id": "gt", "type": "text", "x": 20, "y": 176, "label": "scores S = Q·Kᵀ (row: query, column: key)", "size": 18, "tone": "mute"}, {"id": "gh0", "type": "box", "x": 110, "y": 200, "w": 90, "h": 32, "label": "cat", "size": 18, "tone": "mute"}, {"id": "gh1", "type": "box", "x": 200, "y": 200, "w": 90, "h": 32, "label": "fish", "size": 18, "tone": "mute"}, {"id": "gh2", "type": "box", "x": 290, "y": 200, "w": 90, "h": 32, "label": "ate", "size": 18, "tone": "mute"}, {"id": "gr0", "type": "text", "x": 20, "y": 264, "label": "cat", "size": 18}, {"id": "gr1", "type": "text", "x": 20, "y": 318, "label": "fish", "size": 18}, {"id": "gr2", "type": "text", "x": 20, "y": 372, "label": "ate", "size": 18}, {"id": "g00", "type": "box", "x": 110, "y": 240, "w": 90, "h": 48, "label": "2", "size": 20}, {"id": "g01", "type": "box", "x": 200, "y": 240, "w": 90, "h": 48, "label": "2", "size": 20}, {"id": "g02", "type": "box", "x": 290, "y": 240, "w": 90, "h": 48, "label": "3", "size": 20}, {"id": "g10", "type": "box", "x": 110, "y": 294, "w": 90, "h": 48, "label": "3", "size": 20}, {"id": "g11", "type": "box", "x": 200, "y": 294, "w": 90, "h": 48, "label": "2", "size": 20}, {"id": "g12", "type": "box", "x": 290, "y": 294, "w": 90, "h": 48, "label": "2", "size": 20}, {"id": "g20", "type": "box", "x": 110, "y": 348, "w": 90, "h": 48, "label": "1", "size": 20}, {"id": "g21", "type": "box", "x": 200, "y": 348, "w": 90, "h": 48, "label": "4", "size": 20, "tone": "red"}, {"id": "g22", "type": "box", "x": 290, "y": 348, "w": 90, "h": 48, "label": "2", "size": 20}, {"id": "r0", "type": "text", "x": 404, "y": 252, "label": "query(ate) = [0, 1, 2, 0]", "size": 18}, {"id": "r1", "type": "text", "x": 404, "y": 286, "label": "key(fish) = [0, 0, 2, 0]", "size": 18}, {"id": "r2", "type": "text", "x": 404, "y": 320, "label": "dot = 0 + 0 + 4 + 0 = 4", "size": 18}, {"id": "r3", "type": "text", "x": 404, "y": 354, "label": "cat→ate 3", "size": 18, "tone": "mute"}, {"id": "r4", "type": "text", "x": 404, "y": 388, "label": "ate→cat 1", "size": 18, "tone": "mute"}], "note": "Write the dot product of every (query, key) pair in one table. Row i, column j is token i's query dotted with token j's key. In the row **ate**, the fish column is biggest at ==4==. The table is not symmetric (cat→ate 3, ate→cat 1).", "guess": {"ask": "Divide by √d_k = 2. What is the row ate?", "choices": ["[0.5, 2.0, 1.0]", "[1, 4, 2]", "[2, 8, 4]"], "answer": ["[0.5, 2.0, 1.0]"]}}, {"title": "divide by √d_k", "remove": ["r2", "r3", "r4"], "add": [{"id": "gt", "type": "text", "x": 20, "y": 176, "label": "S ÷ √d_k (d_k = 4, √d_k = 2)", "size": 18, "tone": "mute"}, {"id": "g00", "type": "box", "x": 110, "y": 240, "w": 90, "h": 48, "label": "1.0", "size": 20}, {"id": "g01", "type": "box", "x": 200, "y": 240, "w": 90, "h": 48, "label": "1.0", "size": 20}, {"id": "g02", "type": "box", "x": 290, "y": 240, "w": 90, "h": 48, "label": "1.5", "size": 20}, {"id": "g10", "type": "box", "x": 110, "y": 294, "w": 90, "h": 48, "label": "1.5", "size": 20}, {"id": "g11", "type": "box", "x": 200, "y": 294, "w": 90, "h": 48, "label": "1.0", "size": 20}, {"id": "g12", "type": "box", "x": 290, "y": 294, "w": 90, "h": 48, "label": "1.0", "size": 20}, {"id": "g20", "type": "box", "x": 110, "y": 348, "w": 90, "h": 48, "label": "0.5", "size": 20, "tone": "red"}, {"id": "g21", "type": "box", "x": 200, "y": 348, "w": 90, "h": 48, "label": "2.0", "size": 20, "tone": "red"}, {"id": "g22", "type": "box", "x": 290, "y": 348, "w": 90, "h": 48, "label": "1.0", "size": 20, "tone": "red"}, {"id": "r0", "type": "text", "x": 404, "y": 252, "label": "same order,", "size": 18}, {"id": "r1", "type": "text", "x": 404, "y": 286, "label": "half the size", "size": 18}], "note": "Divide every cell by √d_k = √4 = **2**. Only the size shrinks; ==the order stays==. Why we divide is the topic of the next page (scaled dot-product attention).", "guess": {"ask": "In the row ate, which column gets the biggest weight?", "choices": ["cat", "fish", "ate"], "answer": ["fish"]}}, {"title": "softmax per row", "add": [{"id": "gt", "type": "text", "x": 20, "y": 176, "label": "weights A = softmax of each row", "size": 18, "tone": "mute"}, {"id": "g00", "type": "box", "x": 110, "y": 240, "w": 90, "h": 48, "label": "0.274", "size": 20}, {"id": "b00", "type": "box", "x": 118, "y": 278, "w": 20.3, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g01", "type": "box", "x": 200, "y": 240, "w": 90, "h": 48, "label": "0.274", "size": 20}, {"id": "b01", "type": "box", "x": 208, "y": 278, "w": 20.3, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g02", "type": "box", "x": 290, "y": 240, "w": 90, "h": 48, "label": "0.452", "size": 20, "tone": "blue"}, {"id": "b02", "type": "box", "x": 298, "y": 278, "w": 33.4, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g10", "type": "box", "x": 110, "y": 294, "w": 90, "h": 48, "label": "0.452", "size": 20, "tone": "blue"}, {"id": "b10", "type": "box", "x": 118, "y": 332, "w": 33.4, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g11", "type": "box", "x": 200, "y": 294, "w": 90, "h": 48, "label": "0.274", "size": 20}, {"id": "b11", "type": "box", "x": 208, "y": 332, "w": 20.3, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g12", "type": "box", "x": 290, "y": 294, "w": 90, "h": 48, "label": "0.274", "size": 20}, {"id": "b12", "type": "box", "x": 298, "y": 332, "w": 20.3, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g20", "type": "box", "x": 110, "y": 348, "w": 90, "h": 48, "label": "0.14", "size": 20}, {"id": "b20", "type": "box", "x": 118, "y": 386, "w": 10.4, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g21", "type": "box", "x": 200, "y": 348, "w": 90, "h": 48, "label": "0.629", "size": 20, "tone": "blue"}, {"id": "b21", "type": "box", "x": 208, "y": 386, "w": 46.5, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g22", "type": "box", "x": 290, "y": 348, "w": 90, "h": 48, "label": "0.231", "size": 20}, {"id": "b22", "type": "box", "x": 298, "y": 386, "w": 17.1, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "r0", "type": "text", "x": 404, "y": 252, "label": "each row sums to 1", "size": 18}, {"id": "r1", "type": "text", "x": 404, "y": 286, "label": "ate → fish 0.629", "size": 18, "tone": "blue"}], "note": "Apply softmax to each row to get **weights A**. All are positive and ==each row sums to 1==. Bar length is the weight. ate gives fish the biggest share (**0.629**).", "guess": {"ask": "How does ate's output mix the rows of V?", "choices": ["mostly fish's V", "all three equally", "only its own V"], "answer": ["mostly fish's V"]}}, {"title": "mix the values V", "add": [{"id": "v0", "type": "text", "x": 530, "y": 66, "label": "[1, 1, 0, 0]", "size": 18, "tone": "blue"}, {"id": "v1", "type": "text", "x": 530, "y": 100, "label": "[0, 0, 1, 1]", "size": 18, "tone": "blue"}, {"id": "v2", "type": "text", "x": 530, "y": 134, "label": "[1, 0, 1, 0]", "size": 18, "tone": "blue"}, {"id": "g02", "type": "box", "x": 290, "y": 240, "w": 90, "h": 48, "label": "0.452", "size": 20}, {"id": "g10", "type": "box", "x": 110, "y": 294, "w": 90, "h": 48, "label": "0.452", "size": 20}, {"id": "g20", "type": "box", "x": 110, "y": 348, "w": 90, "h": 48, "label": "0.14", "size": 20, "tone": "red"}, {"id": "b20", "type": "box", "x": 118, "y": 386, "w": 10.4, "h": 6, "tone": "red", "fill": "solid"}, {"id": "g21", "type": "box", "x": 200, "y": 348, "w": 90, "h": 48, "label": "0.629", "size": 20, "tone": "red"}, {"id": "b21", "type": "box", "x": 208, "y": 386, "w": 46.5, "h": 6, "tone": "red", "fill": "solid"}, {"id": "g22", "type": "box", "x": 290, "y": 348, "w": 90, "h": 48, "label": "0.231", "size": 20, "tone": "red"}, {"id": "b22", "type": "box", "x": 298, "y": 386, "w": 17.1, "h": 6, "tone": "red", "fill": "solid"}, {"id": "r0", "type": "text", "x": 404, "y": 252, "label": "output for the row ate =", "size": 18, "tone": "mute"}, {"id": "r1", "type": "text", "x": 404, "y": 286, "label": "0.14 × [1, 1, 0, 0]", "size": 18}, {"id": "r2", "type": "text", "x": 404, "y": 320, "label": "+ 0.629 × [0, 0, 1, 1]", "size": 18}, {"id": "r3", "type": "text", "x": 404, "y": 354, "label": "+ 0.231 × [1, 0, 1, 0]", "size": 18}, {"id": "r4", "type": "text", "x": 404, "y": 388, "label": "= [0.371, 0.14, 0.86, 0.629]", "size": 18, "tone": "red"}], "note": "The output mixes the rows of V by those weights (a weighted sum). Row ate = 0.14 × V of cat + 0.629 × V of fish + 0.231 × V of ate = **[0.371, 0.14, 0.86, 0.629]**.", "guess": {"ask": "How many numbers in one row of the output Z?", "choices": ["3", "4", "12"], "answer": ["4"]}}, {"title": "output Z", "remove": ["hQ", "q0", "q1", "q2", "hK", "k0", "k1", "k2", "hV", "v0", "v1", "v2", "r1", "r2", "r3", "r4"], "add": [{"id": "hZ", "type": "text", "x": 250, "y": 30, "label": "output Z = A·V", "size": 18, "tone": "mute"}, {"id": "z0", "type": "text", "x": 250, "y": 66, "label": "[0.726, 0.274, 0.726, 0.274]", "size": 18, "tone": "red"}, {"id": "z1", "type": "text", "x": 250, "y": 100, "label": "[0.726, 0.452, 0.548, 0.274]", "size": 18, "tone": "red"}, {"id": "z2", "type": "text", "x": 250, "y": 134, "label": "[0.371, 0.14, 0.86, 0.629]", "size": 18, "tone": "red"}, {"id": "g20", "type": "box", "x": 110, "y": 348, "w": 90, "h": 48, "label": "0.14", "size": 20}, {"id": "b20", "type": "box", "x": 118, "y": 386, "w": 10.4, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g21", "type": "box", "x": 200, "y": 348, "w": 90, "h": 48, "label": "0.629", "size": 20}, {"id": "b21", "type": "box", "x": 208, "y": 386, "w": 46.5, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "g22", "type": "box", "x": 290, "y": 348, "w": 90, "h": 48, "label": "0.231", "size": 20}, {"id": "b22", "type": "box", "x": 298, "y": 386, "w": 17.1, "h": 6, "tone": "blue", "fill": "solid"}, {"id": "r0", "type": "text", "x": 404, "y": 252, "label": "same shape as X: 3 × 4", "size": 18, "tone": "red"}], "note": "Here is **Z** with all three rows. Same 3 × 4 shape as X, but now ==every token carries information from the other tokens== in the sentence."}]}
```
:::

The top table holds each token's vectors; the grid below holds the scores and weights for "the row token looking at the column token". Red marks what's new or changed in this step; blue bars show the size of each weight.

Here's the same computation in code, rounded to 3 decimal places.

```python
import math

def matmul(A, B):
    return [[sum(a * b for a, b in zip(row, col)) for col in zip(*B)] for row in A]

def transpose(A):
    return [list(col) for col in zip(*A)]

def softmax(z):
    m = max(z)
    e = [math.exp(v - m) for v in z]
    return [v / sum(e) for v in e]

def show(name, M):
    print(name, [[round(v, 3) for v in row] for row in M])

X = [[1, 0, 1, 0],          # cat
     [0, 1, 0, 1],          # fish
     [1, 1, 0, 0]]          # ate
W_Q = [[0, 0, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1], [0, 1, 0, 1]]
W_K = [[1, 0, 0, 1], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 1, 0]]
W_V = [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]]

Q, K, V = matmul(X, W_Q), matmul(X, W_K), matmul(X, W_V)
show("Q =", Q); show("K =", K); show("V =", V)
S = matmul(Q, transpose(K))                 # dot product of every (query, key) pair
show("S = QKᵀ =", S)
d_k = 4
S_scaled = [[v / math.sqrt(d_k) for v in row] for row in S]
show("S / √d_k =", S_scaled)
A = [softmax(row) for row in S_scaled]      # softmax of each row
show("A =", A)
print("row sums:", [round(sum(row), 3) for row in A])
Z = matmul(A, V)                            # mix V by the weights
show("Z = AV =", Z)
```

Output

```text
Q = [[1, 0, 1, 1], [0, 2, 1, 1], [0, 1, 2, 0]]
K = [[1, 1, 0, 1], [0, 0, 2, 0], [1, 0, 1, 1]]
V = [[1, 1, 0, 0], [0, 0, 1, 1], [1, 0, 1, 0]]
S = QKᵀ = [[2, 2, 3], [3, 2, 2], [1, 4, 2]]
S / √d_k = [[1.0, 1.0, 1.5], [1.5, 1.0, 1.0], [0.5, 2.0, 1.0]]
A = [[0.274, 0.274, 0.452], [0.452, 0.274, 0.274], [0.14, 0.629, 0.231]]
row sums: [1.0, 1.0, 1.0]
Z = AV = [[0.726, 0.274, 0.726, 0.274], [0.726, 0.452, 0.548, 0.274], [0.371, 0.14, 0.86, 0.629]]
```

Notice the shapes. Q is 3 × 4 and Kᵀ is 4 × 3, so their product is a 3 × 3 table: every pair's dot product from a single matrix multiplication. In one Transformer layer, this output Z goes on to the next part (the feed-forward layer), and stacking layers mixes the context deeper and deeper.

## Why it works

1. **Why separate Q, K and V**: "what am I looking for" (Q), "what can I be found by" (K) and "what do I hand over when found" (V) are different jobs. If one vector did all three, the score for i looking at j would always equal j looking at i. The score table above is not symmetric (cat→ate 3, ate→cat 1).
2. **Why dot products for scores**: vectors pointing the same way have bigger dot products. And all the pairwise dot products are one matrix product (Q·Kᵀ), which highly optimized matrix code computes fast (§3.2.1).
3. **Why softmax**: with positive weights that sum to 1, the output is a weighted **average** of V's rows. It stays within the range of the values, and "how much to look" becomes a proportion.
4. **Why learn W**: nobody knows in advance which token should look at which. The slope of the next-token prediction loss adjusts W_Q, W_K and W_V so that relationships that help prediction get high scores.
5. **One step apart**: token 1 and token 1000 are linked by a single cell of the score table. So the path between any two positions has length O(1) (Table 1). O(1) means the number of steps stays the same no matter how long the sentence gets.

::: why
"Match what I'm looking for (Q) against each label (K) with a dot product, and take that much of the content (V)." That one sentence is all of self-attention. The rest (√d_k, softmax) turns the proportions into well-behaved numbers.
:::

## Where it breaks

- **Cost grows with the square of the length**: the score table is n × n, so one layer costs O(n²·d) (Table 1), where n is the number of tokens and d the vector length. Twice the length means four times the table. Memory and time climb fast for long contexts.
- **No sense of order**: positions never enter the computation. "cat fish ate" and "fish cat ate" give the same vectors, just with rows swapped. That's why positional encoding is needed.
- **It can't look at nothing**: the weights always sum to 1, so every row mixes in something.
- **It must not see the future**: in a decoder predicting the next token, looking at later tokens would be copying the answer. A causal mask hides them (§3.2.3).
- **Weights are not explanations**: the paper notes that attention distributions show behavior related to sentence structure (§4), but a big weight doesn't guarantee that token "caused" the result.

## Compared with

:::: compare
::: col
**Hash table lookup (a Python dictionary)**

```python
table = {"cat": "v1", "fish": "v2"}
table["cat"]   # the one value whose key matches exactly
```

- A different key gets you nothing
- The result is a single value
:::
::: col
**Attention (a soft lookup)**

```python
A = softmax(Q @ K.T / d_k ** 0.5)  # with Q, K, V as tensors
Z = A @ V      # mix all values by how similar they are
```

- Even a little similarity fetches a little
- The result is a weighted average of values
:::
::::

You can see a hash table as attention whose weights are "1 for an exact match, 0 otherwise". Attention swaps that 0/1 for the smooth proportions of softmax, so slopes can flow through it and it can be learned. The `@` operator in the right column is matrix multiplication for NumPy or PyTorch tensors.

Compared with an RNN: an RNN passes a note forward one position at a time, while in self-attention every token looks at the whole sentence at once.

::: fold
**If you know JavaScript**

Looking something up in a JavaScript object or a `Map` is a hash table lookup too. The expression `table["cat"]` returns a value only when the key matches exactly; otherwise you get `undefined`. Attention would also give a similar key ("kitten") a similar share, and return every value mixed in those proportions.
:::

## Check yourself

::: check
Dot cat's query [1, 0, 1, 1] with the three keys yourself and rebuild the first row of the score table.

With [1, 1, 0, 1]: 1 + 0 + 0 + 1 = 2. With [0, 0, 2, 0]: 0 + 0 + 2 + 0 = 2. With [1, 0, 1, 1]: 1 + 0 + 1 + 1 = 3. So [2, 2, 3].
:::

::: check
If W_Q and W_K were the same matrix, what property would the score table have? Why is that a problem?

Q and K would be equal, so the table would be symmetric (score i→j = score j→i). You couldn't set "how much ate looks at fish" separately from "how much fish looks at ate".
:::

::: check
If the tokens grow from 3 to 300, how many times more cells does the score table have?

From 3 × 3 = 9 cells to 300 × 300 = 90,000 cells: 10,000 times. A length 100 times longer means its square, 10,000 times, in cells.
:::

::: check
Without looking, write the five steps of self-attention in order.

Q = X·W_Q, K = X·W_K, V = X·W_V → S = Q·Kᵀ → divide S by √d_k → softmax each row (A) → Z = A·V.
:::
