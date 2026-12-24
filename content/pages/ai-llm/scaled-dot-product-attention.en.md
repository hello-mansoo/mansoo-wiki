---
{
  "title": "Scaled dot-product attention",
  "summary": "softmax(QKᵀ/√d_k)V. Dividing the scores by √d_k keeps softmax from collapsing onto one key as the vectors get longer."
}
---
## Why bother?

On the self-attention page we divided the scores by 2 and moved on. What goes wrong if you skip that division?

The longer the query and key vectors (the bigger d_k), the wider the spread of the dot-product scores. With a wide spread, softmax piles almost 1 onto the biggest score and almost 0 onto the rest. In that state, nudging a score barely changes the output, so **the slope is nearly 0** and learning stalls.

The paper, citing earlier work (reference [3]), puts it this way (§3.2.1): for small d_k, additive attention and dot-product attention perform similarly, but for large d_k, dot-product attention without scaling does worse than additive attention. The authors suspect that "for large values of d_k, the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients", and to counter it they multiply by 1/√d_k. This page follows that suspicion with numbers.

## Names first

- **Scaled dot-product attention**: Attention(Q, K, V) = softmax(QKᵀ / √d_k) V, equation (1) in the paper. Q, K and V are the query, key and value matrices; Kᵀ is K with rows and columns swapped (its transpose; see the self-attention page).
- **Dot-product attention**: the same formula without dividing by √d_k.
- **Additive attention**: scoring a query against a key with a small neural network that has one hidden layer. According to the paper, its theoretical complexity is similar, but dot-product attention is much faster and uses less memory in practice because it runs as matrix multiplication.
- **d_k and d_v**: the length of the query and key vectors, and the length of the value vectors. Both are 64 in the paper's base model (§3.2.2).
- **Normal distribution**: the bell-shaped distribution where values crowd around the mean and get rarer further away.
- **Variance and standard deviation**: variance measures how far values spread from their mean. Its square root is the standard deviation; read it as "values are usually about this far off".
- **Saturation**: softmax outputs stuck at 0 and 1, so changing the input barely changes them.
- **Max slope**: the yardstick used on this page. Of all the rates at which one probability changes when one score is nudged, the largest. With softmax output p, it's p_i × (1 − p_i) for the same entry and p_i × p_j for different entries; we take the biggest. Near 0 means no learning signal.

Think of a volume knob. Add more microphones (dimensions) and the sound (scores) gets louder until the speaker (softmax) only distorts. Dividing by √d_k turns the volume down in advance to match the number of microphones.

## Where we start

One query q and four keys. Their entries are drawn from a normal distribution with mean 0 and variance 1, then rounded to one decimal place. First, d_k = 4.

| Vector | Entries |
|---|---|
| q | [0.0, 0.5, −0.5, 0.4] |
| key 1 | [0.9, 0.4, 1.6, −0.9] |
| key 2 | [0.1, −0.7, −0.8, −0.2] |
| key 3 | [0.2, 0.4, 0.5, 2.2] |
| key 4 | [0.9, −1.6, 0.2, −0.6] |

We draw queries and keys with d_k = 64 and 512 the same way, to watch what happens to the scores and the softmax as the dimension grows.

## Step by step

At every size we do the same thing. **Take the scores (q · key), then compare softmax applied as is with softmax applied after dividing by √d_k.** At the end we draw 2,000 times and average.

::: sketch
```json
{"caption": "As d_k grows, scores grow and softmax collapses onto one key. Dividing by √d_k brings it back", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "start (d_k = 4)", "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "d_k = 4: one query q, four keys", "size": 22}, {"id": "src", "type": "text", "x": 20, "y": 64, "label": "entries drawn with mean 0, variance 1, rounded", "size": 18, "tone": "mute"}, {"id": "vq", "type": "text", "x": 20, "y": 98, "label": "q = [0.0, 0.5, −0.5, 0.4]", "size": 18, "tone": "blue"}, {"id": "vk0", "type": "text", "x": 20, "y": 134, "label": "key 1 = [0.9, 0.4, 1.6, −0.9]", "size": 18}, {"id": "vk1", "type": "text", "x": 370, "y": 134, "label": "key 2 = [0.1, −0.7, −0.8, −0.2]", "size": 18}, {"id": "vk2", "type": "text", "x": 20, "y": 168, "label": "key 3 = [0.2, 0.4, 0.5, 2.2]", "size": 18}, {"id": "vk3", "type": "text", "x": 370, "y": 168, "label": "key 4 = [0.9, −1.6, 0.2, −0.6]", "size": 18}], "note": "One query q and four keys. Their entries are drawn from a normal distribution with mean 0 and variance 1, rounded to one decimal place. Start with **d_k = 4**: four entries per vector.", "guess": {"ask": "Which key has the largest score?", "choices": ["key 1", "key 2", "key 3", "key 4"], "answer": ["key 3"]}}, {"title": "score = q · key", "add": [{"id": "kh0", "type": "box", "x": 140, "y": 214, "w": 96, "h": 30, "size": 18, "label": "key 1", "tone": "mute"}, {"id": "kh1", "type": "box", "x": 240, "y": 214, "w": 96, "h": 30, "size": 18, "label": "key 2", "tone": "mute"}, {"id": "kh2", "type": "box", "x": 340, "y": 214, "w": 96, "h": 30, "size": 18, "label": "key 3", "tone": "mute"}, {"id": "kh3", "type": "box", "x": 440, "y": 214, "w": 96, "h": 30, "size": 18, "label": "key 4", "tone": "mute"}, {"id": "rl0", "type": "text", "x": 20, "y": 274, "label": "score", "size": 18}, {"id": "s0", "type": "box", "x": 140, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−0.96"}, {"id": "s1", "type": "box", "x": 240, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−0.03"}, {"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "0.83", "tone": "red"}, {"id": "s3", "type": "box", "x": 440, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−1.14"}], "note": "A score is the dot product of q and a key. With key 1, for example: 0 + 0.2 − 0.8 − 0.36 = **−0.96**. Key 3 is the largest at ==0.83==.", "guess": {"ask": "With softmax as is, what share does key 3 get?", "choices": ["about 0.25", "about 0.58", "about 1.0"], "answer": ["about 0.58"]}}, {"title": "d_k = 4: compare", "add": [{"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "0.83"}, {"id": "gh", "type": "text", "x": 560, "y": 229, "label": "max slope", "size": 18, "tone": "mute"}, {"id": "rl1", "type": "text", "x": 20, "y": 327, "label": "as is", "size": 18}, {"id": "p10", "type": "box", "x": 140, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.097"}, {"id": "b10", "type": "box", "x": 148, "y": 341, "w": 7.7, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p11", "type": "box", "x": 240, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.245"}, {"id": "b11", "type": "box", "x": 248, "y": 341, "w": 19.6, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p12", "type": "box", "x": 340, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.578"}, {"id": "b12", "type": "box", "x": 348, "y": 341, "w": 46.3, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p13", "type": "box", "x": 440, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.081"}, {"id": "b13", "type": "box", "x": 448, "y": 341, "w": 6.5, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g1", "type": "text", "x": 560, "y": 327, "label": "0.24", "size": 20, "tone": "blue"}, {"id": "rl2", "type": "text", "x": 20, "y": 385, "label": "÷√d_k", "size": 18}, {"id": "p20", "type": "box", "x": 140, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.168"}, {"id": "b20", "type": "box", "x": 148, "y": 399, "w": 13.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p21", "type": "box", "x": 240, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.267"}, {"id": "b21", "type": "box", "x": 248, "y": 399, "w": 21.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p22", "type": "box", "x": 340, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.411"}, {"id": "b22", "type": "box", "x": 348, "y": 399, "w": 32.9, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p23", "type": "box", "x": 440, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.154"}, {"id": "b23", "type": "box", "x": 448, "y": 399, "w": 12.3, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g2", "type": "text", "x": 560, "y": 385, "label": "0.24", "size": 20, "tone": "blue"}], "note": "Compare two rows. Softmax as is (key 3 gets 0.578) and softmax after dividing by 2 (key 3 gets 0.411) are both nicely spread. The max slope is **0.24** for both, alive and well. ==With few dimensions the difference is small.==", "guess": {"ask": "At d_k = 64, without dividing, what does softmax do?", "choices": ["spreads out", "one key gets ~1", "all equal"], "answer": ["one key gets ~1"]}}, {"title": "d_k = 64", "remove": ["vq", "vk0", "vk1", "vk2", "vk3", "b11", "b12", "b13"], "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "d_k = 64: one query q, four keys", "size": 22}, {"id": "src", "type": "text", "x": 20, "y": 64, "label": "q and 4 keys with 64 entries each (drawn the same way)", "size": 18, "tone": "mute"}, {"id": "spread", "type": "text", "x": 20, "y": 120, "label": "scores run from −4.64 to 18.06, a spread of about 23", "size": 18, "tone": "red"}, {"id": "s0", "type": "box", "x": 140, "y": 254, "w": 96, "h": 40, "size": 20, "label": "18.06"}, {"id": "s1", "type": "box", "x": 240, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−4.64"}, {"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "3.32"}, {"id": "s3", "type": "box", "x": 440, "y": 254, "w": 96, "h": 40, "size": 20, "label": "7.33"}, {"id": "p10", "type": "box", "x": 140, "y": 302, "w": 96, "h": 50, "size": 20, "label": "1.0", "tone": "red"}, {"id": "b10", "type": "box", "x": 148, "y": 341, "w": 80.0, "h": 6, "size": 18, "tone": "red", "fill": "solid"}, {"id": "p11", "type": "box", "x": 240, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.0"}, {"id": "p12", "type": "box", "x": 340, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.0"}, {"id": "p13", "type": "box", "x": 440, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.0"}, {"id": "g1", "type": "text", "x": 560, "y": 327, "label": "2.2e−05", "size": 20, "tone": "red"}, {"id": "p20", "type": "box", "x": 140, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.676"}, {"id": "b20", "type": "box", "x": 148, "y": 399, "w": 54.1, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p21", "type": "box", "x": 240, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.04"}, {"id": "b21", "type": "box", "x": 248, "y": 399, "w": 4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p22", "type": "box", "x": 340, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.107"}, {"id": "b22", "type": "box", "x": 348, "y": 399, "w": 8.6, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p23", "type": "box", "x": 440, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.177"}, {"id": "b23", "type": "box", "x": 448, "y": 399, "w": 14.2, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g2", "type": "text", "x": 560, "y": 385, "label": "0.22", "size": 20, "tone": "blue"}], "note": "Now **d_k = 64**. The scores now span about 23, so softmax without the division gives key 1 practically everything (1.0). The max slope is ==2.2e−05==. Divide by √64 = 8 and key 1 is back to 0.676.", "guess": {"ask": "At d_k = 512, without dividing, what happens to the max slope?", "choices": ["bigger", "about the same", "smaller"], "answer": ["smaller"]}}, {"title": "d_k = 512", "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "d_k = 512: one query q, four keys", "size": 22}, {"id": "src", "type": "text", "x": 20, "y": 64, "label": "q and 4 keys with 512 entries each (drawn the same way)", "size": 18, "tone": "mute"}, {"id": "spread", "type": "text", "x": 20, "y": 120, "label": "scores run from −31.34 to 20.32, a spread of about 52", "size": 18, "tone": "red"}, {"id": "s0", "type": "box", "x": 140, "y": 254, "w": 96, "h": 40, "size": 20, "label": "20.32"}, {"id": "s1", "type": "box", "x": 240, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−15.42"}, {"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−17.21"}, {"id": "s3", "type": "box", "x": 440, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−31.34"}, {"id": "g1", "type": "text", "x": 560, "y": 327, "label": "3e−16", "size": 20, "tone": "red"}, {"id": "p20", "type": "box", "x": 140, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.667"}, {"id": "b20", "type": "box", "x": 148, "y": 399, "w": 53.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p21", "type": "box", "x": 240, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.138"}, {"id": "b21", "type": "box", "x": 248, "y": 399, "w": 11.0, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p22", "type": "box", "x": 340, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.127"}, {"id": "b22", "type": "box", "x": 348, "y": 399, "w": 10.2, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p23", "type": "box", "x": 440, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.068"}, {"id": "b23", "type": "box", "x": 448, "y": 399, "w": 5.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}], "note": "Now **d_k = 512**. Without the division the max slope is ==3e−16==, the size of floating-point rounding error. Divide by √512 ≈ 22.63 and the shape is back to what d_k = 4 looked like (max slope 0.22).", "guess": {"ask": "At d_k = 64, roughly what is the variance of the dot product?", "choices": ["about 8", "about 64", "about 4096"], "answer": ["about 64"]}}, {"title": "measure the variance", "remove": ["src", "spread", "kh0", "kh1", "kh2", "kh3", "rl0", "s0", "s1", "s2", "s3", "gh", "rl1", "p10", "b10", "p11", "p12", "p13", "g1", "rl2", "p20", "b20", "p21", "b21", "p22", "b22", "p23", "b23", "g2"], "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "averages over 2,000 draws", "size": 22}, {"id": "vh0", "type": "text", "x": 20, "y": 80, "label": "d_k", "size": 18, "tone": "mute"}, {"id": "vh1", "type": "text", "x": 110, "y": 80, "label": "dot variance", "size": 18, "tone": "mute"}, {"id": "vh2", "type": "text", "x": 290, "y": 80, "label": "after ÷√d_k", "size": 18, "tone": "mute"}, {"id": "vh3", "type": "text", "x": 470, "y": 80, "label": "mean top weight", "size": 18, "tone": "mute"}, {"id": "vsub", "type": "text", "x": 470, "y": 106, "label": "(as is → divided)", "size": 18, "tone": "mute"}, {"id": "v00", "type": "text", "x": 20, "y": 150, "label": "4", "size": 18}, {"id": "v01", "type": "text", "x": 110, "y": 150, "label": "4.1", "size": 18, "tone": "red"}, {"id": "v02", "type": "text", "x": 290, "y": 150, "label": "1.03", "size": 18, "tone": "blue"}, {"id": "v03", "type": "text", "x": 470, "y": 150, "label": "0.648 → 0.492", "size": 18}, {"id": "v10", "type": "text", "x": 20, "y": 194, "label": "64", "size": 18}, {"id": "v11", "type": "text", "x": 110, "y": 194, "label": "65.0", "size": 18, "tone": "red"}, {"id": "v12", "type": "text", "x": 290, "y": 194, "label": "1.02", "size": 18, "tone": "blue"}, {"id": "v13", "type": "text", "x": 470, "y": 194, "label": "0.910 → 0.517", "size": 18}, {"id": "v20", "type": "text", "x": 20, "y": 238, "label": "512", "size": 18}, {"id": "v21", "type": "text", "x": 110, "y": 238, "label": "519.0", "size": 18, "tone": "red"}, {"id": "v22", "type": "text", "x": 290, "y": 238, "label": "1.01", "size": 18, "tone": "blue"}, {"id": "v23", "type": "text", "x": 470, "y": 238, "label": "0.968 → 0.521", "size": 18}], "note": "Draw 2,000 times and average. The variance of the dot product is ==almost exactly d_k== (4.1, 65.0, 519.0). Dividing by √d_k brings the variance back to about 1, and the average top weight settles near 0.5.", "guess": {"ask": "Where in the formula does the √d_k division go?", "choices": ["before softmax", "after softmax", "after × V"], "answer": ["before softmax"]}}, {"title": "one matrix line", "remove": ["vh0", "vh1", "vh2", "vh3", "vsub", "v00", "v01", "v02", "v03", "v10", "v11", "v12", "v13", "v20", "v21", "v22", "v23"], "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "Attention(Q, K, V) = softmax(QKᵀ / √d_k) V", "size": 22}, {"id": "pp0", "type": "box", "x": 24, "y": 200, "w": 112, "h": 52, "size": 18, "label": "Q·Kᵀ"}, {"id": "ps0", "type": "text", "x": 34, "y": 278, "label": "n × n", "size": 18, "tone": "mute"}, {"id": "pp1", "type": "box", "x": 162, "y": 200, "w": 112, "h": 52, "size": 18, "label": "÷ √d_k", "tone": "red"}, {"id": "ps1", "type": "text", "x": 172, "y": 278, "label": "n × n", "size": 18, "tone": "mute"}, {"id": "pa1", "type": "arrow", "x": 139, "y": 226, "x2": 159, "y2": 226}, {"id": "pp2", "type": "box", "x": 300, "y": 200, "w": 112, "h": 52, "size": 18, "label": "mask", "tone": "mute"}, {"id": "ps2", "type": "text", "x": 310, "y": 278, "label": "n × n (opt.)", "size": 18, "tone": "mute"}, {"id": "pa2", "type": "arrow", "x": 277, "y": 226, "x2": 297, "y2": 226}, {"id": "pp3", "type": "box", "x": 438, "y": 200, "w": 112, "h": 52, "size": 18, "label": "softmax"}, {"id": "ps3", "type": "text", "x": 448, "y": 278, "label": "n × n", "size": 18, "tone": "mute"}, {"id": "pa3", "type": "arrow", "x": 415, "y": 226, "x2": 435, "y2": 226}, {"id": "pp4", "type": "box", "x": 576, "y": 200, "w": 112, "h": 52, "size": 18, "label": "× V"}, {"id": "ps4", "type": "text", "x": 586, "y": 278, "label": "n × d_v", "size": 18, "tone": "mute"}, {"id": "pa4", "type": "arrow", "x": 553, "y": 226, "x2": 573, "y2": 226}, {"id": "inQK", "type": "text", "x": 24, "y": 134, "label": "Q, K: n × d_k", "size": 18, "tone": "blue"}, {"id": "aQK", "type": "arrow", "x": 64, "y": 150, "x2": 64, "y2": 196, "tone": "blue"}, {"id": "inV", "type": "text", "x": 576, "y": 134, "label": "V: n × d_v", "size": 18, "tone": "blue"}, {"id": "aV", "type": "arrow", "x": 616, "y": 150, "x2": 616, "y2": 196, "tone": "blue"}], "note": "Stack the queries, keys and values into matrices and it's one line. The score table is n × n; the output is n × d_v. The division (red box) goes ==right before the softmax==, and the mask goes between them too (§3.2.3)."}]}
```
:::

The top row of the grid holds the scores; the two rows below hold the softmax results. Bar length is the share each key gets, and the number on the right is the max slope. Red marks saturation.

Here's the same experiment in code.

```python
import math, random

def softmax(z):
    m = max(z)
    e = [math.exp(v - m) for v in z]
    return [v / sum(e) for v in e]

def max_grad(p):                          # largest entry of the softmax slope table
    return max(abs(p[i] * ((i == j) - p[j])) for i in range(len(p)) for j in range(len(p)))

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

rng = random.Random(4)
def vec(d):                               # entries: mean 0, variance 1 (rounded to 1 place)
    return [round(rng.gauss(0, 1), 1) for _ in range(d)]

for d_k in [4, 64, 512]:
    q = vec(d_k)
    keys = [vec(d_k) for _ in range(4)]
    if d_k == 4:
        print("q =", q, "keys =", keys)
    s = [dot(q, k) for k in keys]
    raw, scaled = softmax(s), softmax([v / math.sqrt(d_k) for v in s])
    print(f"d_k={d_k} scores {[round(v, 2) for v in s]}")
    print(f"  as is   {[round(v, 3) for v in raw]} max slope {max_grad(raw):.2g}")
    print(f"  ÷√d_k   {[round(v, 3) for v in scaled]} max slope {max_grad(scaled):.2g}")

rng = random.Random(1)
for d_k in [4, 64, 512]:                  # draw 2,000 times and average
    dots, top_raw, top_scaled = [], 0.0, 0.0
    for _ in range(2000):
        q = vec(d_k)
        s = [dot(q, vec(d_k)) for _ in range(4)]
        dots.append(s[0])
        top_raw += max(softmax(s)) / 2000
        top_scaled += max(softmax([v / math.sqrt(d_k) for v in s])) / 2000
    var = sum(x * x for x in dots) / len(dots) - (sum(dots) / len(dots)) ** 2
    print(f"d_k={d_k}: dot variance {var:.1f} (after ÷√d_k {var / d_k:.2f}), "
          f"mean top weight {top_raw:.3f} → {top_scaled:.3f}")
```

Output

```text
q = [0.0, 0.5, -0.5, 0.4] keys = [[0.9, 0.4, 1.6, -0.9], [0.1, -0.7, -0.8, -0.2], [0.2, 0.4, 0.5, 2.2], [0.9, -1.6, 0.2, -0.6]]
d_k=4 scores [-0.96, -0.03, 0.83, -1.14]
  as is   [0.097, 0.245, 0.578, 0.081] max slope 0.24
  ÷√d_k   [0.168, 0.267, 0.411, 0.154] max slope 0.24
d_k=64 scores [18.06, -4.64, 3.32, 7.33]
  as is   [1.0, 0.0, 0.0, 0.0] max slope 2.2e-05
  ÷√d_k   [0.676, 0.04, 0.107, 0.177] max slope 0.22
d_k=512 scores [20.32, -15.42, -17.21, -31.34]
  as is   [1.0, 0.0, 0.0, 0.0] max slope 3e-16
  ÷√d_k   [0.667, 0.138, 0.127, 0.068] max slope 0.22
d_k=4: dot variance 4.1 (after ÷√d_k 1.03), mean top weight 0.648 → 0.492
d_k=64: dot variance 65.0 (after ÷√d_k 1.02), mean top weight 0.910 → 0.517
d_k=512: dot variance 519.0 (after ÷√d_k 1.01), mean top weight 0.968 → 0.521
```

In the last three lines, the variance of the dot product is almost exactly d_k. That matches the calculation in the footnote of §3.2.1.

## Why it works

1. **The footnote's assumption**: the entries of q and k are independent, with mean 0 and variance 1.
2. Then one product q_i × k_i has mean 0 and variance 1.
3. A dot product is the sum of d_k such terms. Adding independent values adds their variances, so the dot product has variance **d_k** (4.1, 65.0 and 519.0 above).
4. Its standard deviation is √d_k. With d_k = 64, scores typically spread about ±8; with 512, about ±23.
5. Softmax only looks at **differences** between scores. A difference of 20 means a factor of exp(20) ≈ 490 million, so one entry takes everything (saturation).
6. The slope of a saturated softmax has the form p × (1 − p), which is 0 when p sticks to 0 or 1. So almost no learning signal reaches W_Q and W_K, the matrices that make Q and K.
7. Divide the scores by √d_k and the variance is back to d_k ÷ d_k = 1. The spread of the softmax input no longer depends on the dimension.

::: why
Why √d_k and not d_k: the spread (standard deviation) grows by a factor of √d_k. Divide by d_k and, the bigger the dimension, the more the scores get squashed toward 0, until every entry gets about the same weight.
:::

## Where it breaks

- **The assumption is only a starting point**: once training starts, the entries of Q and K are neither independent nor of variance 1. √d_k sets a sensible size at the start; after that, training decides the spread.
- **Small d_k**: with few dimensions, as with d_k = 4, the difference is small. The paper also reports the two approaches performing similarly for small d_k.
- **Shrinking d_k too far**: in row (B) of Table 3, reducing the key size d_k hurt quality. The authors write that this "suggests that determining compatibility is not easy" (§6.2), compatibility being the score between a query and a key.
- **No division for V**: only the scores are divided. The output is a weighted average of V, so it already stays within V's range.
- **The constant in libraries**: PyTorch's `scaled_dot_product_attention` uses 1/√(length of the query's last dimension) when you don't pass `scale`. Its documentation says the function picks one of several optimized implementations, such as FlashAttention-2, based on the inputs.
- **The subtraction in softmax**: the `softmax` above subtracts the largest value before taking exponents. Softmax only looks at differences, so the result is the same, and it keeps big scores from overflowing.

```python
import math

z = [1000.0, 999.0]                      # two scores (they differ by 1)
try:
    e = [math.exp(v) for v in z]         # exponents taken as is
except OverflowError as err:
    print("OverflowError:", err)
m = max(z)
e = [math.exp(v - m) for v in z]         # subtract the largest first
print([round(v / sum(e), 3) for v in e])
```

Output

```text
OverflowError: math range error
[0.731, 0.269]
```

## Compared with

:::: compare
::: col
**Dot product, unscaled**

- Score variance = d_k
- Softmax saturates for large d_k
- Slope ≈ 0 (example above: 3 × 10⁻¹⁶)
:::
::: col
**Scaled dot product**

- Score variance ≈ 1
- Evenly spread whatever d_k is
- Slope stays alive (example above: 0.22)
:::
::::

It's the same device as the temperature on the softmax page. Dividing scores by a temperature flattens the distribution; here the temperature is fixed at √d_k, so it stays the same whatever the dimension. Dividing by 2 on the self-attention page was exactly this step (d_k = 4).

::: fold
**If you know JavaScript**

JavaScript's `Math.exp` doesn't throw on overflow; it returns `Infinity`. The division that follows gives Infinity ÷ Infinity = NaN, and things break silently. So subtract the largest value first here too.

```js
const z = [1000, 999];
const naive = z.map(Math.exp);
console.log(naive, naive.map((v) => v / (naive[0] + naive[1])));
const m = Math.max(...z);
const e = z.map((v) => Math.exp(v - m));
console.log(e.map((v) => Math.round((v / (e[0] + e[1])) * 1000) / 1000));
```

Output

```text
[ Infinity, Infinity ] [ NaN, NaN ]
[ 0.731, 0.269 ]
```
:::

## Check yourself

::: check
In the d_k = 4 example, recompute the score 0.83 for key 3 by hand.

[0.0, 0.5, −0.5, 0.4] · [0.2, 0.4, 0.5, 2.2] = 0 + 0.2 − 0.25 + 0.88 = 0.83.
:::

::: check
Two vectors of length 100 have entries with mean 0 and variance 1. Roughly what range does their dot product move in? What should you divide by?

Variance 100, standard deviation 10, so roughly ±10 (sometimes ±20). Divide by √100 = 10 to get a standard deviation of 1.
:::

::: check
Without the division at d_k = 512, why is the slope close to 0? Explain using the word "saturation".

The scores differ by tens, so one entry's probability sticks to 1 and the rest to 0 (saturation). Nudging a score then barely changes any probability, so the slope p × (1 − p) is close to 0.
:::
