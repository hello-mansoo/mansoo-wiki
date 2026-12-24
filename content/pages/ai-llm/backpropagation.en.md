---
{
  "title": "Backpropagation",
  "summary": "Pass the output's error backwards through the layers and get every weight's slope in one sweep."
}
---
## Why bother?

With billions of weights, how can you tell, all at once, how much each one is to blame for the error?

Gradient descent needs a slope for every parameter: "the derivative of the loss with respect to this parameter". With one parameter you can work it out by hand. In a layered network, though, a first-layer weight passes through many layers before it reaches the output.

The simplest approach is to nudge each weight a little and measure the loss again. With P parameters that means about 2P forward passes. With billions, you can't.

Backpropagation gets **every** slope from one forward pass and one backward pass (Rumelhart, Hinton, Williams, 1986). It costs about as much as the forward pass (Deep Learning §6.5).

## Names first

- **Backpropagation**: passing the output's error backwards, from the output side to the input side, to get the slope of every weight.
- **Computational graph**: a calculation seen as a chain of small operations such as multiply, ReLU and square.
- **Slope notation dL/dw1**: "how fast the loss L grows when w1 grows a tiny bit".
- **Local gradient**: how one operation's output changes with its input. For the product y = w2 × a, the local gradient with respect to a is w2.
- **Chain rule**: the slope of chained functions is the product of each step's slope. If L goes through y and y goes through a, then dL/da = dL/dy × dy/da.
- **Upstream gradient**: the slope of the loss with respect to this value, already computed on the output side and handed down.
- **Numerical differentiation**: a cross-check that nudges a value slightly and measures the change in the loss directly.

It is like a relay of blame. Responsibility for the result comes down one step at a time from the output, and each step multiplies what it received by its own share before passing it on.

## Step by step

A tiny network with one input and two weights.

- Input x = 1.5, answer t = 1
- Weights w1 = 2.0, w2 = −0.5
- Order of computation: h = w1 × x → a = ReLU(h) → y = w2 × a → L = (y − t)²

Two rules. **The forward pass computes values left to right and keeps the in-between values. The backward pass hands "upstream slope × local slope" right to left, one step at a time.**

::: sketch
```json
{"caption": "A tiny network's forward pass (left to right), backward pass (right to left), and one step", "kind": "frames", "width": 840, "height": 440, "frames": [{"title": "start", "add": [{"id": "nx", "type": "box", "x": 30, "y": 56, "w": 80, "h": 46, "label": "x"}, {"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h"}, {"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L"}, {"id": "op0", "type": "arrow", "x": 114, "y": 79, "x2": 196, "y2": 79, "label": "× w1", "size": 18}, {"id": "op1", "type": "arrow", "x": 284, "y": 79, "x2": 366, "y2": 79, "label": "ReLU", "size": 18}, {"id": "op2", "type": "arrow", "x": 454, "y": 79, "x2": 536, "y2": 79, "label": "× w2", "size": 18}, {"id": "op3", "type": "arrow", "x": 624, "y": 79, "x2": 706, "y2": 79, "label": "(y−t)²", "size": 18}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "size": 20}, {"id": "lw1", "type": "line", "x": 155.0, "y": 150, "x2": 155.0, "y2": 83, "tone": "gray"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "size": 20}, {"id": "lw2", "type": "line", "x": 495.0, "y": 150, "x2": 495.0, "y2": 83, "tone": "gray"}, {"id": "bt", "type": "box", "x": 617, "y": 150, "w": 96, "h": 42, "label": "t = 1", "size": 20}, {"id": "lt", "type": "line", "x": 665.0, "y": 150, "x2": 665.0, "y2": 83, "tone": "gray"}, {"id": "rv", "type": "text", "x": 24, "y": 304, "label": "value", "size": 20}, {"id": "rg", "type": "text", "x": 24, "y": 356, "label": "slope", "size": 20}, {"id": "rule", "type": "line", "x": 24, "y": 274, "x2": 816, "y2": 274, "tone": "gray"}, {"id": "cx", "type": "text", "x": 154.4, "y": 252, "label": "x", "size": 20}, {"id": "vx", "type": "text", "x": 144.0, "y": 304, "label": "1.5", "size": 20}, {"id": "gx", "type": "text", "x": 154.4, "y": 356, "label": "·", "size": 20}, {"id": "cw1", "type": "text", "x": 248.0, "y": 252, "label": "w1", "size": 20}, {"id": "vw1", "type": "text", "x": 244.0, "y": 304, "label": "2.0", "size": 20}, {"id": "gw1", "type": "text", "x": 254.4, "y": 356, "label": "?", "size": 20}, {"id": "ch", "type": "text", "x": 354.4, "y": 252, "label": "h", "size": 20}, {"id": "vh", "type": "text", "x": 354.4, "y": 304, "label": "?", "size": 20}, {"id": "gh", "type": "text", "x": 354.4, "y": 356, "label": "?", "size": 20}, {"id": "ca", "type": "text", "x": 454.4, "y": 252, "label": "a", "size": 20}, {"id": "va", "type": "text", "x": 454.4, "y": 304, "label": "?", "size": 20}, {"id": "ga", "type": "text", "x": 454.4, "y": 356, "label": "?", "size": 20}, {"id": "cw2", "type": "text", "x": 548.0, "y": 252, "label": "w2", "size": 20}, {"id": "vw2", "type": "text", "x": 534.0, "y": 304, "label": "−0.5", "size": 20}, {"id": "gw2", "type": "text", "x": 554.4, "y": 356, "label": "?", "size": 20}, {"id": "cy", "type": "text", "x": 654.4, "y": 252, "label": "y", "size": 20}, {"id": "vy", "type": "text", "x": 654.4, "y": 304, "label": "?", "size": 20}, {"id": "gy", "type": "text", "x": 654.4, "y": 356, "label": "?", "size": 20}, {"id": "cL", "type": "text", "x": 753.6, "y": 252, "label": "L", "size": 20}, {"id": "vL", "type": "text", "x": 754.4, "y": 304, "label": "?", "size": 20}, {"id": "gL", "type": "text", "x": 754.4, "y": 356, "label": "?", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "known: x, w1, w2, answer t", "size": 20}], "note": "All we know is the input **x = 1.5**, the weights w1 = 2.0, w2 = −0.5, and the answer t = 1. We fill the table's question marks from the left (forward), then fill the slope row ==from the right== (backward)."}, {"title": "forward: h", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h", "tone": "blue", "fill": "hachure"}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vh", "type": "text", "x": 344.0, "y": 304, "label": "3.0", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "h = w1 × x = 2.0 × 1.5 = 3.0", "tone": "blue", "size": 20}], "note": "The first box is a multiplication: h = w1 × x = **3.0**. Backward needs this value again, so it is ==kept==.", "guess": {"ask": "Next box: what is y = w2 × a?", "choices": ["1.5", "−1.5", "−6.0"], "answer": ["−1.5"]}}, {"title": "forward: a, y", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h"}, {"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a", "tone": "blue", "fill": "hachure"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y", "tone": "blue", "fill": "hachure"}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "size": 20}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vh", "type": "text", "x": 344.0, "y": 304, "label": "3.0", "size": 20}, {"id": "va", "type": "text", "x": 444.0, "y": 304, "label": "3.0", "tone": "blue", "size": 20}, {"id": "vy", "type": "text", "x": 634.0, "y": 304, "label": "−1.5", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "a = ReLU(3.0) = 3.0,  y = w2 × a = −1.5", "tone": "blue", "size": 20}], "note": "ReLU only cuts negatives to 0, so a = **3.0** unchanged. Then y = w2 × a = **−1.5**, far from the answer 1."}, {"title": "forward: L", "add": [{"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L", "tone": "blue", "fill": "hachure"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "size": 20}, {"id": "bt", "type": "box", "x": 617, "y": 150, "w": 96, "h": 42, "label": "t = 1", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "va", "type": "text", "x": 444.0, "y": 304, "label": "3.0", "size": 20}, {"id": "vy", "type": "text", "x": 634.0, "y": 304, "label": "−1.5", "size": 20}, {"id": "vL", "type": "text", "x": 737.6, "y": 304, "label": "6.25", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "L = (y − t)² = (−1.5 − 1)² = 6.25", "tone": "blue", "size": 20}], "note": "The loss L = (y − t)² = **6.25**. Forward is done; the value row is full.", "guess": {"ask": "What is the first backward slope, dL/dy?", "choices": ["−5.0", "−2.5", "6.25"], "answer": ["−5.0"]}}, {"title": "backward: dL/dy", "add": [{"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y", "tone": "red", "fill": "hachure"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L", "tone": "red", "fill": "hachure"}, {"id": "bt", "type": "box", "x": 617, "y": 150, "w": 96, "h": 42, "label": "t = 1", "size": 20}, {"id": "gy", "type": "text", "x": 634.0, "y": 356, "label": "−5.0", "tone": "red", "size": 20}, {"id": "vL", "type": "text", "x": 737.6, "y": 304, "label": "6.25", "size": 20}, {"id": "gL", "type": "text", "x": 753.6, "y": 356, "label": "1", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dy = 2 × (y − t) = 2 × (−1.5 − 1) = −5.0", "tone": "red", "size": 20}], "note": "Now go backwards. L with respect to itself is 1, and the derivative of a square is 2 × (y − t), so dL/dy = **−5.0**. It is negative, so raising y would lower the loss."}, {"title": "backward: w2 and a", "add": [{"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a", "tone": "red", "fill": "hachure"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ga", "type": "text", "x": 444.0, "y": 356, "label": "2.5", "tone": "red", "size": 20}, {"id": "gw2", "type": "text", "x": 527.6, "y": 356, "label": "−15.0", "tone": "red", "size": 20}, {"id": "gy", "type": "text", "x": 634.0, "y": 356, "label": "−5.0", "size": 20}, {"id": "gL", "type": "text", "x": 753.6, "y": 356, "label": "1", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dw2 = −5.0 × a(3.0) = −15.0,  dL/da = −5.0 × w2 = 2.5", "tone": "red", "size": 20}], "note": "For a product y = w2 × a, the local slope is the other factor. So dL/dw2 = −5.0 × a = **−15.0** and dL/da = −5.0 × w2 = **2.5**. Both lines ==reuse the same −5.0==.", "guess": {"ask": "Going back through ReLU, what is dL/dh?", "choices": ["0", "2.5", "7.5"], "answer": ["2.5"]}}, {"title": "backward: h", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h", "tone": "red", "fill": "hachure"}, {"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "size": 20}, {"id": "gh", "type": "text", "x": 344.0, "y": 356, "label": "2.5", "tone": "red", "size": 20}, {"id": "ga", "type": "text", "x": 444.0, "y": 356, "label": "2.5", "size": 20}, {"id": "gw2", "type": "text", "x": 527.6, "y": 356, "label": "−15.0", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dh = 2.5 × (h > 0 → 1) = 2.5", "tone": "red", "size": 20}], "note": "ReLU's slope is 1 when h is above 0. Since h = 3.0, the 2.5 from above passes straight through: dL/dh = **2.5**."}, {"title": "backward: w1", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h"}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "gw1", "type": "text", "x": 237.6, "y": 356, "label": "3.75", "tone": "red", "size": 20}, {"id": "gh", "type": "text", "x": 344.0, "y": 356, "label": "2.5", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dw1 = 2.5 × x(1.5) = 3.75", "tone": "red", "size": 20}], "note": "At the last product, h = w1 × x, dL/dw1 = 2.5 × x = **3.75**. Both weights' slopes came out of ==one forward pass and one backward pass==.", "guess": {"ask": "After one step, what happens to the loss?", "choices": ["it drops", "no change", "it rises"], "answer": ["it drops"]}}, {"title": "take one step", "add": [{"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 1.9625", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.35", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vw1", "type": "text", "x": 224.8, "y": 304, "label": "1.9625", "tone": "blue", "size": 20}, {"id": "gw1", "type": "text", "x": 237.6, "y": 356, "label": "3.75", "size": 20}, {"id": "vh", "type": "text", "x": 337.6, "y": 304, "label": "2.94", "size": 20}, {"id": "va", "type": "text", "x": 437.6, "y": 304, "label": "2.94", "size": 20}, {"id": "vw2", "type": "text", "x": 527.6, "y": 304, "label": "−0.35", "tone": "blue", "size": 20}, {"id": "vy", "type": "text", "x": 627.6, "y": 304, "label": "−1.03", "size": 20}, {"id": "vL", "type": "text", "x": 724.8, "y": 304, "label": "4.1222", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "w ← w − 0.01 × slope → loss 6.25 → 4.1222", "tone": "blue", "size": 20}], "note": "One gradient-descent step (learning rate 0.01) gives w1 = **1.9625** and w2 = **−0.35**. Run forward again and the loss drops from 6.25 to ==4.1222==."}]}
```
:::

On top is the computational graph; the table below holds each value and its slope. Blue is a value the forward pass just computed; red is a slope the backward pass just computed.

Here are the five backward lines as a table.

| Order | We want | Upstream × local slope | Result |
|---|---|---|---|
| 1 | dL/dy | derivative of the square, 2 × (y − t) | −5.0 |
| 2 | dL/dw2 | −5.0 × a(3.0) | **−15.0** |
| 3 | dL/da | −5.0 × w2(−0.5) | 2.5 |
| 4 | dL/dh | 2.5 × (1, since h > 0) | 2.5 |
| 5 | dL/dw1 | 2.5 × x(1.5) | **3.75** |

Lines 2 and 3 reuse the same −5.0. Not repeating work is the whole trick.

```python
def forward(w1, w2, x=1.5, t=1.0):
    h = w1 * x               # layer 1 weighted sum
    a = max(0.0, h)          # ReLU
    y = w2 * a               # layer 2 output
    L = (y - t) ** 2         # squared error
    return h, a, y, L

w1, w2, x, t = 2.0, -0.5, 1.5, 1.0
h, a, y, L = forward(w1, w2)
print("forward:", "h =", h, "a =", a, "y =", y, "L =", L)

dL_dy = 2 * (y - t)          # backward starts at the output
dL_dw2 = dL_dy * a
dL_da = dL_dy * w2
dL_dh = dL_da * (1.0 if h > 0 else 0.0)
dL_dw1 = dL_dh * x           # upstream slope × local slope
print("backward:", "dL/dy =", dL_dy, "dL/dw2 =", dL_dw2, "dL/da =", dL_da, "dL/dw1 =", dL_dw1)

eps = 1e-6                   # check: nudge w a tiny bit and measure the loss
num_w1 = (forward(w1 + eps, w2)[3] - forward(w1 - eps, w2)[3]) / (2 * eps)
num_w2 = (forward(w1, w2 + eps)[3] - forward(w1, w2 - eps)[3]) / (2 * eps)
print("numerical:", "dL/dw1 ≈", round(num_w1, 4), "dL/dw2 ≈", round(num_w2, 4))

lr = 0.01                    # loss after one gradient-descent step
print("loss after one step:", round(forward(w1 - lr * dL_dw1, w2 - lr * dL_dw2)[3], 4))
```

Output

```text
forward: h = 3.0 a = 3.0 y = -1.5 L = 6.25
backward: dL/dy = -5.0 dL/dw2 = -15.0 dL/da = 2.5 dL/dw1 = 3.75
numerical: dL/dw1 ≈ 3.75 dL/dw2 ≈ -15.0
loss after one step: 4.1222
```

Both slopes match the numerical check, and one step along them lowers the loss from 6.25 to 4.1222. dL/dw1 is **positive** because w2 is negative: making w1 bigger makes y more negative, further from the answer 1.

## Why it works

1. The loss is a chain of functions, so the chain rule splits its slope into a product of per-step slopes.
2. The front of that product (the output side) is shared by all the lower weights. Starting at the output, you compute that shared part once and hand it down.
3. Local slopes need forward values: a product's slope is the other factor, and ReLU's slope depends on the sign of h. That is why the forward pass keeps them.
4. Each operation costs only a few multiplications on the way back, so the total cost is about that of the forward pass.

## Where it breaks

- **Vanishing gradient**: the sigmoid function's slope is at most 0.25. After 10 layers the activation slopes alone multiply to at most 0.25¹⁰ ≈ 0.00000095, so the lower layers barely learn. If values above 1 keep multiplying instead, you get an exploding gradient.
- **Where ReLU is 0**: if h is negative, the local slope is 0, and no slope at all flows below it.
- **Memory**: every in-between value must be kept, so training uses far more memory than running the same model to get answers (inference).
- **Numerical differentiation is only a check**: a nudge (eps) too large makes the estimate wrong; too small and floating-point error grows.

## Compared with

The forward pass stacks up computations in order; the backward pass unwinds them in reverse, passing the "upstream slope" down. It looks like recursion: calls stack up, then return values come back in reverse order. In the PyTorch library, the forward pass records the graph automatically, and the single line `loss.backward()` does the table's five lines for every parameter.

::: fold
**If you know JavaScript**

Think of a recursive function `f(n)` that calls `f(n - 1)`, stacking calls, and then gets its `return` values back starting from the innermost. The forward pass is the stacking side; the backward pass is the side that hands values back with `return`. The only difference is that what comes back is a slope, not a result.
:::

## Check yourself

::: check
Why don't we recompute dL/dy when finding dL/dw1?

dL/dy is the shared output-side part. It was computed once, handed to dL/da, and multiplied down through dL/da and dL/dh as it was.
:::

::: check
If w1 = −2.0 at the start, what is dL/dw1? Say why.

h = −3.0, so ReLU outputs 0 and its local slope is 0. Then dL/dh = 0 and dL/dw1 = 0. Nudging w1 keeps the output at 0, so the loss does not change.
:::

::: check
Without looking, rewrite the network's five backward lines. Which kept forward value does each line use?

dL/dy uses y, dL/dw2 uses a, dL/da uses w2, dL/dh uses the sign of h, and dL/dw1 uses x.
:::
