---
{
  "title": "Causal mask (look-ahead mask)",
  "summary": "Cover every later cell of the attention score table with −∞, so each token sees only the tokens before it."
}
---
## Why bother?

When you train next-token prediction on one sentence, do you have to solve each position's problem separately?

Every position poses a problem: "I → ate", "I ate → rice", and so on. Running them one by one repeats the work as many times as the sentence is long. So the Transformer computes **every position at once**. But self-attention normally sees every token. Left as is, position 2 would look at position 3, the very answer it has to predict, and copy it.

The causal mask hides the cells "after me" in the score table, so everything is computed at once while each position still sees only what came before. The paper describes this as preventing "leftward information flow in the decoder to preserve the auto-regressive property", and implements it inside scaled dot-product attention by setting the illegal cells of the softmax input to −∞ (§3.2.3).

## Names first

- **Causal mask**: a marking that hides, in the attention score table, the cells of positions after each token. Because it stops the model from looking ahead, it is also called a look-ahead mask.
- **Mask**: a marking that removes certain cells of the score table from the computation.
- **Causal**: cause comes before effect. The output at position i may depend only on positions up to i.
- **−∞ (negative infinity)**: the value put in before softmax. exp(−∞) = 0, so that cell's weight becomes exactly 0.
- **Lower triangular matrix**: a matrix where only the diagonal and below remain and everything above is 0. The weight table after a causal mask has this shape.
- **Padding mask**: a mask that hides the empty tokens added to make lengths equal. It serves a different purpose.

Think of an exam: while you answer question 1, the pages for question 2 onward stay folded. Everyone works on every question at the same desk at the same time, but each can unfold only up to their own question.

## Step by step

We start with four 2-dimensional tokens. To keep it simple, Q = K = V = X (no weight matrices).

| Position | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Vector | [1, 0] | [0, 1] | [1, 1] | [2, 0] |

The rule: divide the scores by √2, set **every cell whose column number is bigger than its row number to −∞**, then softmax each row. Next, change only token 4 to [−1, 3] and compute again, and run the same experiment without the mask.

::: sketch
```json
{"caption": "Cover the later cells of the score table with −∞ before softmax, and each position sees only earlier tokens", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "start", "add": [{"id": "tok0", "type": "box", "x": 24, "y": 52, "w": 168, "h": 40, "label": "x1 = [1, 0]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "tok1", "type": "box", "x": 204, "y": 52, "w": 168, "h": 40, "label": "x2 = [0, 1]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "tok2", "type": "box", "x": 384, "y": 52, "w": 168, "h": 40, "label": "x3 = [1, 1]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "tok3", "type": "box", "x": 564, "y": 52, "w": 168, "h": 40, "label": "x4 = [2, 0]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "4 tokens, 2 dims, Q = K = V = X", "size": 19}], "note": "Four tokens. To keep it simple, the queries, keys and values are the token vectors themselves (Q = K = V = X). Position 1 is first, 4 is last."}, {"title": "score table", "add": [{"id": "ch0", "type": "text", "x": 136, "y": 128, "label": "1", "size": 18}, {"id": "ch1", "type": "text", "x": 234, "y": 128, "label": "2", "size": 18}, {"id": "ch2", "type": "text", "x": 332, "y": 128, "label": "3", "size": 18}, {"id": "ch3", "type": "text", "x": 430, "y": 128, "label": "4", "size": 18}, {"id": "rh0", "type": "text", "x": 52, "y": 172, "label": "1", "size": 18}, {"id": "c0_0", "type": "box", "x": 96, "y": 150, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "rh1", "type": "text", "x": 52, "y": 222, "label": "2", "size": 18}, {"id": "c1_0", "type": "box", "x": 96, "y": 200, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "c1_1", "type": "box", "x": 194, "y": 200, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "rh2", "type": "text", "x": 52, "y": 272, "label": "3", "size": 18}, {"id": "c2_0", "type": "box", "x": 96, "y": 250, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c2_1", "type": "box", "x": 194, "y": 250, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c2_2", "type": "box", "x": 292, "y": 250, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "rh3", "type": "text", "x": 52, "y": 322, "label": "4", "size": 18}, {"id": "c3_0", "type": "box", "x": 96, "y": 300, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "c3_1", "type": "box", "x": 194, "y": 300, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "c3_2", "type": "box", "x": 292, "y": 300, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "c3_3", "type": "box", "x": 390, "y": 300, "w": 92, "h": 44, "label": "2.828", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "score = (xi · xj) ÷ √2   row = query, column = key", "size": 19}], "note": "A score is the dot product of two tokens divided by √2. Row 1, column 4: [1, 0]·[2, 0] = 2, and 2 ÷ √2 ≈ **1.414**. For now ==every cell== is filled.", "guess": {"ask": "How many cells get covered with −∞?", "choices": ["4", "6", "10"], "answer": ["6"]}}, {"title": "mask", "add": [{"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "cells with column > row become −∞", "size": 19}], "note": "Cover the cells that come after each position, ==where the column number is bigger than the row number==, with **−∞**. That is 6 of the 16 cells. Covering them **before** softmax is the key.", "guess": {"ask": "After softmax, the weight in row 1, column 1 is?", "choices": ["0.25", "0.707", "1.0"], "answer": ["1.0"]}}, {"title": "softmax", "add": [{"id": "c0_0", "type": "box", "x": 96, "y": 150, "w": 92, "h": 44, "label": "1.0", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c1_0", "type": "box", "x": 96, "y": 200, "w": 92, "h": 44, "label": "0.33", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c1_1", "type": "box", "x": 194, "y": 200, "w": 92, "h": 44, "label": "0.67", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c2_0", "type": "box", "x": 96, "y": 250, "w": 92, "h": 44, "label": "0.248", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c2_1", "type": "box", "x": 194, "y": 250, "w": 92, "h": 44, "label": "0.248", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c2_2", "type": "box", "x": 292, "y": 250, "w": 92, "h": 44, "label": "0.503", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c3_0", "type": "box", "x": 96, "y": 300, "w": 92, "h": 44, "label": "0.157", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c3_1", "type": "box", "x": 194, "y": 300, "w": 92, "h": 44, "label": "0.038", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c3_2", "type": "box", "x": 292, "y": 300, "w": 92, "h": 44, "label": "0.157", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c3_3", "type": "box", "x": 390, "y": 300, "w": 92, "h": 44, "label": "0.647", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "softmax per row → exp(−∞) = 0", "size": 19}], "note": "Softmax each row. exp(−∞) = 0, so covered cells become exactly **0.0** and the rest share a total of 1. Row 2 is [0.33, 0.67]. The table is now a ==lower triangle==."}, {"title": "outputs", "add": [{"id": "zh", "type": "text", "x": 512, "y": 128, "label": "output z", "size": 18}, {"id": "z0", "type": "text", "x": 512, "y": 172, "label": "[1.0, 0.0]", "tone": "red", "size": 19}, {"id": "z1", "type": "text", "x": 512, "y": 222, "label": "[0.33, 0.67]", "tone": "red", "size": 19}, {"id": "z2", "type": "text", "x": 512, "y": 272, "label": "[0.752, 0.752]", "tone": "red", "size": 19}, {"id": "z3", "type": "text", "x": 512, "y": 322, "label": "[1.609, 0.196]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "z = values (V) mixed by the weights", "size": 19}], "note": "The outputs mix the value vectors by the weights. Token 1 sees only itself, [1.0, 0.0]; only token 4 sees all four, **[1.609, 0.196]**. All four positions were computed ==at once==.", "guess": {"ask": "Change only token 4. Which outputs change?", "choices": ["only 4", "3 and 4", "all of them"], "answer": ["only 4"]}}, {"title": "change token 4", "add": [{"id": "tok3", "type": "box", "x": 564, "y": 52, "w": 168, "h": 40, "label": "x4 = [−1, 3]", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_0", "type": "box", "x": 96, "y": 300, "w": 92, "h": 44, "label": "0.0", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_1", "type": "box", "x": 194, "y": 300, "w": 92, "h": 44, "label": "0.007", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_2", "type": "box", "x": 292, "y": 300, "w": 92, "h": 44, "label": "0.003", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_3", "type": "box", "x": 390, "y": 300, "w": 92, "h": 44, "label": "0.989", "tone": "red", "fill": "hachure", "size": 19}, {"id": "z0", "type": "text", "x": 512, "y": 172, "label": "[1.0, 0.0]", "tone": "blue", "size": 19}, {"id": "z1", "type": "text", "x": 512, "y": 222, "label": "[0.33, 0.67]", "tone": "blue", "size": 19}, {"id": "z2", "type": "text", "x": 512, "y": 272, "label": "[0.752, 0.752]", "tone": "blue", "size": 19}, {"id": "z3", "type": "text", "x": 512, "y": 322, "label": "[−0.985, 2.978]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "with the mask: outputs 1–3 unchanged", "size": 19}], "note": "Change only token 4 to [−1, 3] and compute again. Outputs 1–3 ==do not change at all==; only output 4 does. Earlier positions cannot see the later token.", "guess": {"ask": "Same experiment without the mask: how many outputs change?", "choices": ["1", "2", "4"], "answer": ["4"]}}, {"title": "without the mask", "add": [{"id": "c0_0", "type": "box", "x": 96, "y": 150, "w": 92, "h": 44, "label": "0.365", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "0.18", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "0.365", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "0.089", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_0", "type": "box", "x": 96, "y": 200, "w": 92, "h": 44, "label": "0.075", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_1", "type": "box", "x": 194, "y": 200, "w": 92, "h": 44, "label": "0.151", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "0.151", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "0.623", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_0", "type": "box", "x": 96, "y": 250, "w": 92, "h": 44, "label": "0.165", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_1", "type": "box", "x": 194, "y": 250, "w": 92, "h": 44, "label": "0.165", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_2", "type": "box", "x": 292, "y": 250, "w": 92, "h": 44, "label": "0.335", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "0.335", "tone": "red", "fill": "hachure", "size": 19}, {"id": "z0", "type": "text", "x": 512, "y": 172, "label": "[0.642, 0.812]", "tone": "red", "size": 19}, {"id": "z1", "type": "text", "x": 512, "y": 222, "label": "[−0.397, 2.171]", "tone": "red", "size": 19}, {"id": "z2", "type": "text", "x": 512, "y": 272, "label": "[0.165, 1.505]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "no mask: all four outputs change", "size": 19}], "note": "Run the same experiment without the mask: changing token 4 alone changes **all four outputs**. That is proof the earlier positions ==were looking at the later token==."}]}
```
:::

Rows are query positions and columns are key positions. Red marks the cells that just changed; gray cells are covered and became 0.

```python
import math

def softmax(s):
    m = max(s)
    e = [math.exp(v - m) for v in s]          # exp(-∞) = 0
    return [v / sum(e) for v in e]

def attend(X, causal):                       # self-attention with Q = K = V = X, for illustration
    n, d = len(X), len(X[0])
    A, Z = [], []
    for i in range(n):
        s = [sum(a * b for a, b in zip(X[i], X[j])) / math.sqrt(d) for j in range(n)]
        if causal:
            s = [v if j <= i else -math.inf for j, v in enumerate(s)]   # future cells = -∞
        w = softmax(s)
        A.append([round(v, 3) for v in w])
        Z.append([round(sum(w[j] * X[j][k] for j in range(n)), 3) for k in range(d)])
    return A, Z

X = [[1, 0], [0, 1], [1, 1], [2, 0]]
A, Z = attend(X, causal=True)
for row in A:
    print("weights", row)
print("outputs Z:", Z)

X2 = X[:3] + [[-1, 3]]                       # change only the last token
for causal in (True, False):
    Z1, Z2 = attend(X, causal)[1], attend(X2, causal)[1]
    print("mask" if causal else "no mask", "→ output unchanged per position:", [a == b for a, b in zip(Z1, Z2)])

print("row with every cell covered:", softmax([-math.inf] * 3))
```

Output

```text
weights [1.0, 0.0, 0.0, 0.0]
weights [0.33, 0.67, 0.0, 0.0]
weights [0.248, 0.248, 0.503, 0.0]
weights [0.157, 0.038, 0.157, 0.647]
outputs Z: [[1.0, 0.0], [0.33, 0.67], [0.752, 0.752], [1.609, 0.196]]
mask → output unchanged per position: [True, True, True, False]
no mask → output unchanged per position: [False, False, False, False]
row with every cell covered: [nan, nan, nan]
```

The weight table is a lower triangle, with zeros everywhere above the diagonal. With the mask, changing token 4 leaves outputs 1–3 untouched; without it, all four outputs change. One computation gave us all four "looked only backward" outputs, so the next-token loss can be measured at all four positions at once.

## Why it works

1. **Why −∞**: softmax goes through exp, so exp(−∞) = 0 and the remaining cells share a total of 1 among themselves. If you set a covered cell's score to 0 instead, exp(0) = 1 and that cell still gets weight.
2. **Why cover before softmax**: multiplying by 0 after softmax leaves the row summing to less than 1, so you'd have to divide again. Putting −∞ in before softmax does it in one go.
3. **Why match training to generation**: during generation the later tokens don't exist yet. Training must use the same condition so that what was learned still holds when generating. The paper combines this mask with "the output embeddings are offset by one position", so the prediction at position i depends only on outputs before i (§3.1).
4. **Why earlier outputs stay fixed**: as the experiment shows, an earlier position's output stays the same whatever is appended later. So during generation the results computed for earlier tokens (K, V) can be stored and reused. That is the KV cache.

## Where it breaks

- **A row with every cell covered**: in a softmax that subtracts the maximum, −∞ − (−∞) is nan (not a number), so the whole row becomes nan. With a causal mask alone the diagonal (the token itself) is always open, so it can't happen; combined with a padding mask, it can.
- **A tiny number instead of −∞**: some implementations use a large negative number such as −10⁹. exp of it is practically 0, so the result is the same.
- **Not in the encoder**: the source is fully given, so encoder self-attention and cross-attention use no causal mask (§3.2.3).
- **True means different things in different libraries**: in the boolean `attn_mask` argument of PyTorch's `scaled_dot_product_attention` function, True means "takes part"; in the `key_padding_mask` argument of the `nn.MultiheadAttention` module, True means "hidden". The official docs warn you to invert the mask when moving between them. The `is_causal=True` option builds the lower-triangular mask for you.

## Compared with

:::: compare
::: col
**Self-attention without a mask**

Every token sees everything. All 16 cells of the score table are alive. The encoder works this way.
:::
::: col
**Self-attention with a causal mask**

Only the upper triangle of the score table is erased. The formula itself doesn't change at all. The decoder works this way.
:::
::::

::: fold
**If you know JavaScript**

A row with every cell covered becomes NaN in JavaScript too. Both languages treat −∞ − (−∞) as not a number.

```javascript
const s = [-Infinity, -Infinity, -Infinity];   // a row with every cell covered
const m = Math.max(...s);
const e = s.map((v) => Math.exp(v - m));       // -Infinity - (-Infinity) = NaN
const t = e.reduce((a, b) => a + b, 0);
console.log(e.map((v) => v / t));
```

Output

```text
[ NaN, NaN, NaN ]
```
:::

## Check yourself

::: check
With 5 tokens, how many cells does the mask cover?

The cells above the diagonal: 4 + 3 + 2 + 1 = 10. Only 15 of the 25 cells stay in the computation.
:::

::: check
In a masked model, if you change token 3, which positions' outputs can change?

Position 3 and the ones after it. Positions 1 and 2 never look at token 3, so they stay the same.
:::

::: check
Why can't you cover a cell by setting its score to 0? Explain it in your own words.

exp(0) = 1, so that cell gets weight just like the others. For exp to give 0 you must put in −∞ (or a very large negative number).
:::
