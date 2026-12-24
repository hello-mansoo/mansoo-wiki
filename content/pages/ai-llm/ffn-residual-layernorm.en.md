---
{
  "title": "Position-wise feed-forward, residual connection, layer normalization",
  "summary": "After attention, each token is widened and narrowed on its own, gets its original input added back, and is rescaled."
}
---
## Why bother?

Attention has gathered information from the other tokens. What should happen next?

The output of attention is a weighted average of value (V) vectors. It only **moves and mixes** information; there is little computation that bends what was gathered into new features. And when you stack many such layers, two problems appear. The deeper the stack, the harder it is for gradients to reach the bottom layers, and each layer can make the vectors grow or shrink, which makes training wobble.

The Transformer solves this by attaching three parts after attention (paper §3.1, §3.3).

## Names first

- **Position-wise feed-forward network (FFN)**: a two-layer neural network applied to every token **separately and identically**. The formula is FFN(x) = max(0, x·W1 + b1)·W2 + b2 (§3.3). x is the token vector, W1 and W2 are weight matrices, and b1 and b2 are added values (biases).
- **ReLU**: the max(0, ·) in the middle. It turns negatives into 0 and keeps positives.
- **d_model and d_ff**: the length of a token vector and the length of the FFN's middle layer. The paper uses d_model = 512 and d_ff = 2048 (§3.3).
- **Residual connection**: adding a part's input, unchanged, to that part's output. It is written x + Sublayer(x), where Sublayer is a part such as attention or the FFN. He et al. (2016) proposed it for deep image networks.
- **Layer normalization (LayerNorm)**: inside one token vector, subtract the mean of its values and divide by their standard deviation, then apply a learned scale (γ) and shift (β) (Ba et al., 2016).
- **Post-LN and Pre-LN**: normalizing **after** the add, as in the original paper, LayerNorm(x + Sublayer(x)), versus normalizing **before** the part, x + Sublayer(LayerNorm(x)).

As an analogy, the FFN is the time when each person takes the gathered ingredients to their own desk and works on them. The residual connection says "don't throw away the original, just add your changes"; layer norm says "resize it before you pass it on".

## Step by step

We start with a single token that came out of attention, x = [1.0, −2.0, 0.5] (d_model = 3). The FFN's middle layer has d_ff = 6. Instead of the paper's 4× (512 → 2048) we use 2× so it is easy to follow by hand, and the weights are made-up values for the explanation. Layer norm's γ is 1 and β is 0.

There are five steps. **Widen → ReLU → shrink → add the original x → normalize.**

::: sketch
```json
{"caption": "One token goes through the feed-forward network (3 → 6 → 3), the residual add and layer norm", "kind": "frames", "width": 720, "height": 520, "frames": [{"title": "start", "add": [{"id": "lx", "type": "text", "x": 24, "y": 57, "label": "x", "size": 19}, {"id": "x0", "type": "box", "x": 210, "y": 34, "w": 112, "h": 46, "label": "1.0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x1", "type": "box", "x": 334, "y": 34, "w": 112, "h": 46, "label": "−2.0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x2", "type": "box", "x": 458, "y": 34, "w": 112, "h": 46, "label": "0.5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "one token, d_model = 3", "size": 19}], "note": "One token that came out of attention: x = **[1.0, −2.0, 0.5]**. The feed-forward network looks at ==this token only==, never at its neighbors."}, {"title": "widen", "add": [{"id": "lz", "type": "text", "x": 24, "y": 137, "label": "x·W1 + b1", "size": 19}, {"id": "z0", "type": "box", "x": 210, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z1", "type": "box", "x": 286, "y": 114, "w": 70, "h": 46, "label": "−1.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z2", "type": "box", "x": 362, "y": 114, "w": 70, "h": 46, "label": "−1.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z3", "type": "box", "x": 438, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z4", "type": "box", "x": 514, "y": 114, "w": 70, "h": 46, "label": "−2.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z5", "type": "box", "x": 590, "y": 114, "w": 70, "h": 46, "label": "0.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "widen 3 cells → 6 cells", "size": 19}], "note": "x·W1 + b1 ==widens 3 cells to 6==: **[1.5, −1.0, −1.0, 1.5, −2.5, 0.5]**. Each cell mixes the three values of x in its own proportions.", "guess": {"ask": "How many cells become 0.0 after ReLU?", "choices": ["1", "2", "3", "6"], "answer": ["3"]}}, {"title": "ReLU", "add": [{"id": "lz", "type": "text", "x": 24, "y": 137, "label": "ReLU", "size": 19}, {"id": "z0", "type": "box", "x": 210, "y": 114, "w": 70, "h": 46, "label": "1.5", "size": 20}, {"id": "z1", "type": "box", "x": 286, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z2", "type": "box", "x": 362, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z3", "type": "box", "x": 438, "y": 114, "w": 70, "h": 46, "label": "1.5", "size": 20}, {"id": "z4", "type": "box", "x": 514, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z5", "type": "box", "x": 590, "y": 114, "w": 70, "h": 46, "label": "0.5", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "the 3 negative cells become 0.0", "size": 19}], "note": "ReLU turns negatives into 0 and keeps positives. The second, third and fifth cells are now **0.0**. This bend is what lets the FFN learn shapes that are not straight lines."}, {"title": "shrink", "add": [{"id": "z0", "type": "box", "x": 210, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z1", "type": "box", "x": 286, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z2", "type": "box", "x": 362, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z3", "type": "box", "x": 438, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z4", "type": "box", "x": 514, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z5", "type": "box", "x": 590, "y": 114, "w": 70, "h": 46, "label": "0.5", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "lf", "type": "text", "x": 24, "y": 217, "label": "FFN(x)", "size": 19}, {"id": "f0", "type": "box", "x": 210, "y": 194, "w": 112, "h": 46, "label": "1.6", "tone": "red", "fill": "hachure", "size": 20}, {"id": "f1", "type": "box", "x": 334, "y": 194, "w": 112, "h": 46, "label": "0.2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "f2", "type": "box", "x": 458, "y": 194, "w": 112, "h": 46, "label": "−0.15", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "shrink 6 cells → 3 cells (·W2 + b2)", "size": 19}], "note": "·W2 + b2 ==shrinks back to 3 cells==. FFN(x) = **[1.6, 0.2, −0.15]**. Wide in the middle, but the length is 3 again.", "guess": {"ask": "What is the first cell of x + FFN(x)?", "choices": ["1.6", "2.6", "0.6"], "answer": ["2.6"]}}, {"title": "add the residual", "add": [{"id": "f0", "type": "box", "x": 210, "y": 194, "w": 112, "h": 46, "label": "1.6", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "f1", "type": "box", "x": 334, "y": 194, "w": 112, "h": 46, "label": "0.2", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "f2", "type": "box", "x": 458, "y": 194, "w": 112, "h": 46, "label": "−0.15", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "rs1", "type": "line", "x": 574, "y": 57, "x2": 680, "y2": 57, "tone": "blue"}, {"id": "rs2", "type": "line", "x": 680, "y": 57, "x2": 680, "y2": 297, "tone": "blue"}, {"id": "rs3", "type": "arrow", "x": 680, "y": 297, "x2": 576, "y2": 297, "tone": "blue"}, {"id": "lr", "type": "text", "x": 24, "y": 297, "label": "x + FFN(x)", "size": 19}, {"id": "r0", "type": "box", "x": 210, "y": 274, "w": 112, "h": 46, "label": "2.6", "tone": "red", "fill": "hachure", "size": 20}, {"id": "r1", "type": "box", "x": 334, "y": 274, "w": 112, "h": 46, "label": "−1.8", "tone": "red", "fill": "hachure", "size": 20}, {"id": "r2", "type": "box", "x": 458, "y": 274, "w": 112, "h": 46, "label": "0.35", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "add the original x back (residual)", "size": 19}], "note": "The residual connection ==adds the original x back==: [1.0 + 1.6, −2.0 + 0.2, 0.5 − 0.15] = **[2.6, −1.8, 0.35]**. The blue arrow on the right is the shortcut that carries x straight down."}, {"title": "subtract the mean", "add": [{"id": "r0", "type": "box", "x": 210, "y": 274, "w": 112, "h": 46, "label": "2.6", "size": 20}, {"id": "r1", "type": "box", "x": 334, "y": 274, "w": 112, "h": 46, "label": "−1.8", "size": 20}, {"id": "r2", "type": "box", "x": 458, "y": 274, "w": 112, "h": 46, "label": "0.35", "size": 20}, {"id": "ly", "type": "text", "x": 24, "y": 377, "label": "− mean", "size": 19}, {"id": "y0", "type": "box", "x": 210, "y": 354, "w": 112, "h": 46, "label": "2.217", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y1", "type": "box", "x": 334, "y": 354, "w": 112, "h": 46, "label": "−2.183", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y2", "type": "box", "x": 458, "y": 354, "w": 112, "h": 46, "label": "−0.033", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "mean = (2.6 − 1.8 + 0.35) ÷ 3 = 0.383", "size": 19}], "note": "Layer norm first subtracts the mean of the three cells, **0.383**. That gives [2.217, −2.183, −0.033], which ==adds up to 0==.", "guess": {"ask": "After dividing by the std, the first cell is?", "choices": ["positive", "zero", "negative"], "answer": ["positive"]}}, {"title": "divide by the std", "add": [{"id": "ly", "type": "text", "x": 24, "y": 377, "label": "LayerNorm", "size": 19}, {"id": "y0", "type": "box", "x": 210, "y": 354, "w": 112, "h": 46, "label": "1.234", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y1", "type": "box", "x": 334, "y": 354, "w": 112, "h": 46, "label": "−1.215", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y2", "type": "box", "x": 458, "y": 354, "w": 112, "h": 46, "label": "−0.019", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "divide by the standard deviation 1.796", "size": 19}, {"id": "ft2", "type": "text", "x": 24, "y": 486, "label": "→ mean 0, variance 1", "size": 19}], "note": "Then it divides by the standard deviation, **1.796**. **[1.234, −1.215, −0.019]** has mean 0 and variance 1. This goes on to the next layer."}]}
```
:::

From the top: x, the six widened cells, the FFN output, the sum, and the normalized result. Red marks the cells that just changed; the blue arrow on the right is the shortcut that carries x straight down (the residual connection).

```python
import math

def matvec(v, W):                       # row vector v × matrix W
    return [sum(a * b for a, b in zip(v, col)) for col in zip(*W)]

def layer_norm(v, eps=1e-5):            # mean 0, variance 1 inside one token
    mean = sum(v) / len(v)
    var = sum((a - mean) ** 2 for a in v) / len(v)
    return [(a - mean) / math.sqrt(var + eps) for a in v]

x = [1.0, -2.0, 0.5]                    # one token (d_model = 3)
W1 = [[1, 0, -1, 0.5, 0, 1], [0, 1, 0, -0.5, 1, 0], [1, 1, 0, 0, -1, 0]]   # 3 → 6
b1 = [0, 0.5, 0, 0, 0, -0.5]
W2 = [[0.5, 0, 0], [0, 0.5, 0], [0, 0, 0.5], [0.5, 0, -0.5], [0, -0.5, 0], [0, 0, 1]]   # 6 → 3
b2 = [0.1, 0.2, 0.1]

z = [a + b for a, b in zip(matvec(x, W1), b1)]   # widen
h = [max(0.0, a) for a in z]                      # ReLU
f = [a + b for a, b in zip(matvec(h, W2), b2)]   # shrink = FFN(x)
r = [a + b for a, b in zip(x, f)]                 # residual connection
y = layer_norm(r)
for name, v in [("widen", z), ("ReLU", h), ("FFN(x)", f), ("x + FFN(x)", r), ("LayerNorm", y)]:
    print(name, [round(a, 3) for a in v])
print("mean", round(sum(y) / 3, 3), "variance", round(sum(a * a for a in y) / 3, 3))
print("20 layers, slope 0.1 per layer: no residual", f"{0.1 ** 20:.0e}", "/ with residual", round(1.1 ** 20, 2))
print("weights in one layer of the paper: FFN", 2 * 512 * 2048, "/ attention", 4 * 512 * 512)
```

Output

```text
widen [1.5, -1.0, -1.0, 1.5, -2.5, 0.5]
ReLU [1.5, 0.0, 0.0, 1.5, 0.0, 0.5]
FFN(x) [1.6, 0.2, -0.15]
x + FFN(x) [2.6, -1.8, 0.35]
LayerNorm [1.234, -1.215, -0.019]
mean 0.0 variance 1.0
20 layers, slope 0.1 per layer: no residual 1e-20 / with residual 6.73
weights in one layer of the paper: FFN 2097152 / attention 1048576
```

The token leaves as [1.234, −1.215, −0.019] and goes on to the next layer. In the original paper this "part → add → normalize" bundle appears once after attention and once after the FFN.

## Why it works

1. **Why the FFN works on each token separately**: attention has already exchanged information between tokens. The FFN bends what was gathered (ReLU) into new features inside each token. Because the same W1 and W2 are used at every position, the paper also calls it "two convolutions with kernel size 1" (§3.3).
2. **Why widen and then shrink**: the wider the middle layer, the more directions there are to bend in. In one layer of the base model the FFN has 2,097,152 weights, twice the 1,048,576 projection weights of attention (biases left out; last line of the code).
3. **Why the residual connection keeps gradients alive**: the derivative of x + F(x) with respect to x is 1 + F'(x). Without the residual, only F' is multiplied in at each layer; at 0.1 per layer that is 10⁻²⁰ after 20 layers. With the residual, the "1" is always there as a shortcut, so the signal reaches the bottom layers. The 6.73 above is a simplified example of this.
4. **For the add to work**: every part and the embeddings must output the same length, d_model = 512. That is why the paper fixes one length everywhere (§3.1).
5. **Layer normalization**: adding residuals over and over can make values grow. Rescaling each token to mean 0 and variance 1 means the next layer always gets inputs of a similar size. Because it works inside one token only, it behaves the same whatever the batch size or sentence length.

## Where it breaks

- **Where to normalize**: Xiong et al. (2020) showed that with Post-LN the gradients near the output layer are large early in training, so a large learning rate without warmup is unstable. Pre-LN has stable early gradients, so the warmup could be dropped. LLaMA also normalizes each part's input, using RMSNorm (LLaMA §2.2).
- **Instead of ReLU**: LLaMA states that it replaced the FFN's ReLU with SwiGLU and used a middle size of (2/3)·4d instead of 4d (§2.2). The original design is not always used as is.
- **Dropout**: the paper applies dropout (P_drop = 0.1) to each part's output before adding and normalizing (§5.4).
- **With only 2 dimensions**: two different values rescaled to mean 0 and variance 1 always become [−1, 1] or [1, −1]. Nothing but the sign is left. That is why the example uses 3 dimensions.

## Compared with

:::: compare
::: col
**Post-LN (the original paper)**

x → part → add x → LayerNorm. The sum is normalized. Warmup matters early in training.
:::
::: col
**Pre-LN**

x → LayerNorm → part → add x. Only the part's input is normalized; the x on the shortcut is left untouched.
:::
::::

The XOR network on the neural-network page was also "widen → ReLU → shrink". The FFN applies that same shape to each token.

::: fold
**If you know JavaScript**

The residual connection is the pattern of keeping the original array and adding only the change.

```javascript
const x = [1.0, -2.0, 0.5];
const ffn = [1.6, 0.2, -0.15];               // FFN(x) from above
const out = x.map((v, i) => v + ffn[i]);     // original + the change
console.log(out);
```

Output

```text
[ 2.6, -1.8, 0.35 ]
```
:::

## Check yourself

::: check
Can the FFN see the other tokens in the sentence directly? If not, where does their information come from?

No. It works on each token separately. Information from other tokens is what the attention before it has already mixed in.
:::

::: check
Without residual connections, if each layer multiplies the gradient by 0.5, how big is the gradient after 10 layers?

0.5¹⁰ ≈ 0.001 times. With residuals each layer multiplies by 1 + F'(x), so a shortcut near 1 remains.
:::

::: check
Redo it without looking: when layer-normalizing [2.6, −1.8, 0.35], what is the mean, and why does the first cell come out positive?

The mean is (2.6 − 1.8 + 0.35) ÷ 3 ≈ 0.383. The first cell, 2.6, is above the mean, so subtracting gives a positive number. Dividing by the standard deviation (about 1.796) gives 1.234.
:::
