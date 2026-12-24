---
{
  "title": "Scaling laws (Kaplan 2020 · Chinchilla 2022)",
  "summary": "Empirical rules saying the loss falls as a power of model size, data and compute, and how to split a training budget."
}
---
## Why bother?

Training one large model takes thousands of GPUs for weeks, and usually you get one shot. So before you start you need to ask: "With this budget, how big should the model be, and how much data should it see?"

**Scaling laws** are empirical rules found by training a great many smaller models. They let you work out ahead of time how much the loss will fall as you scale up.

## Names first

- **Loss L**: the cross-entropy of next-token prediction. Smaller is better. Kaplan et al. measure it in nats, a natural-log unit.
- **Parameter count N**: how many weights the model has. Kaplan et al. leave out the embedding weights.
- **Data size D**: the number of tokens used in training.
- **Compute C**: the floating-point operations (FLOPs) spent on training. A common estimate is C ≈ 6·N·D (Hoffmann et al. use it, citing Kaplan et al.).
- **Power law**: a formula shaped like L = (N_c ÷ N)^α. Multiply N by some factor and the loss always shrinks by the same ratio. N_c and α are constants fitted to experiments.
- **Compute-optimal**: the mix of N and D that gives the lowest loss for a fixed compute C.

Think of practicing an instrument. If every doubling of practice time cuts your mistakes by the same ratio, then the fewer mistakes you make, the fewer you shave off each time. A power law has exactly that shape.

## Step by step

Start with Kaplan et al. (2020), Eq. (1.1). With enough data and training to convergence, L(N) = (N_c ÷ N)^0.076 with N_c ≈ 8.8 × 10¹³. The laws for data alone (exponent about 0.095) and compute alone (about 0.050) have the same shape. We start with a 100-million-parameter (10⁸) model, and each event grows it ten times.

::: sketch
```json
{"caption": "Growing N ten times at a time on the curve of Kaplan et al. (2020) Eq. (1.1), then Chinchilla's split of the budget", "kind": "frames", "width": 760, "height": 466, "frames": [{"title": "Eq. (1.1)", "add": [{"id": "ax", "type": "arrow", "x": 120, "y": 352, "x2": 730, "y2": 352, "tone": "gray"}, {"id": "ay", "type": "arrow", "x": 120, "y": 352, "x2": 120, "y2": 72, "tone": "gray"}, {"id": "xt6", "type": "text", "x": 104, "y": 374, "label": "10⁶", "size": 18}, {"id": "xt7", "type": "text", "x": 220, "y": 374, "label": "10⁷", "size": 18}, {"id": "xt8", "type": "text", "x": 336, "y": 374, "label": "10⁸", "size": 18}, {"id": "xt9", "type": "text", "x": 452, "y": 374, "label": "10⁹", "size": 18}, {"id": "xt10", "type": "text", "x": 568, "y": 374, "label": "10¹⁰", "size": 18}, {"id": "xt11", "type": "text", "x": 684, "y": 374, "label": "10¹¹", "size": 18}, {"id": "yt2", "type": "text", "x": 70, "y": 304.6, "label": "2.0", "size": 18}, {"id": "yt3", "type": "text", "x": 70, "y": 209.8, "label": "3.0", "size": 18}, {"id": "yt4", "type": "text", "x": 70, "y": 115.0, "label": "4.0", "size": 18}, {"id": "xl", "type": "text", "x": 300, "y": 406, "label": "parameters N (one notch = ×10)", "size": 18}, {"id": "yl", "type": "text", "x": 24, "y": 64, "label": "loss L (nats)", "size": 18}, {"id": "f1", "type": "text", "x": 260, "y": 30, "label": "L(N) = (8.8×10¹³ / N)^0.076", "size": 20}, {"id": "c6_00", "type": "line", "x": 120.0, "y": 113.5, "x2": 149.0, "y2": 129.8, "tone": "blue"}, {"id": "c6_25", "type": "line", "x": 149.0, "y": 129.8, "x2": 178.0, "y2": 145.4, "tone": "blue"}, {"id": "c6_50", "type": "line", "x": 178.0, "y": 145.4, "x2": 207.0, "y2": 160.3, "tone": "blue"}, {"id": "c6_75", "type": "line", "x": 207.0, "y": 160.3, "x2": 236.0, "y2": 174.6, "tone": "blue"}, {"id": "c7_00", "type": "line", "x": 236.0, "y": 174.6, "x2": 265.0, "y2": 188.3, "tone": "blue"}, {"id": "c7_25", "type": "line", "x": 265.0, "y": 188.3, "x2": 294.0, "y2": 201.4, "tone": "blue"}, {"id": "c7_50", "type": "line", "x": 294.0, "y": 201.4, "x2": 323.0, "y2": 213.9, "tone": "blue"}, {"id": "c7_75", "type": "line", "x": 323.0, "y": 213.9, "x2": 352.0, "y2": 225.9, "tone": "blue"}, {"id": "c8_00", "type": "line", "x": 352.0, "y": 225.9, "x2": 381.0, "y2": 237.4, "tone": "blue"}, {"id": "c8_25", "type": "line", "x": 381.0, "y": 237.4, "x2": 410.0, "y2": 248.4, "tone": "blue"}, {"id": "c8_50", "type": "line", "x": 410.0, "y": 248.4, "x2": 439.0, "y2": 258.9, "tone": "blue"}, {"id": "c8_75", "type": "line", "x": 439.0, "y": 258.9, "x2": 468.0, "y2": 269.0, "tone": "blue"}, {"id": "c9_00", "type": "line", "x": 468.0, "y": 269.0, "x2": 488.4, "y2": 275.8, "tone": "blue"}, {"id": "c9_18", "type": "line", "x": 488.4, "y": 275.8, "x2": 497.0, "y2": 278.6, "tone": "gray"}, {"id": "c9_25", "type": "line", "x": 497.0, "y": 278.6, "x2": 526.0, "y2": 287.8, "tone": "gray"}, {"id": "c9_50", "type": "line", "x": 526.0, "y": 287.8, "x2": 555.0, "y2": 296.7, "tone": "gray"}, {"id": "c9_75", "type": "line", "x": 555.0, "y": 296.7, "x2": 584.0, "y2": 305.1, "tone": "gray"}, {"id": "c10_00", "type": "line", "x": 584.0, "y": 305.1, "x2": 613.0, "y2": 313.2, "tone": "gray"}, {"id": "c10_25", "type": "line", "x": 613.0, "y": 313.2, "x2": 642.0, "y2": 321.0, "tone": "gray"}, {"id": "c10_50", "type": "line", "x": 642.0, "y": 321.0, "x2": 671.0, "y2": 328.4, "tone": "gray"}, {"id": "c10_75", "type": "line", "x": 671.0, "y": 328.4, "x2": 700.0, "y2": 335.5, "tone": "gray"}, {"id": "edge", "type": "line", "x": 488.4, "y": 118, "x2": 488.4, "y2": 267.8, "tone": "gray"}, {"id": "edgel", "type": "text", "x": 255, "y": 102, "label": "largest trained: 1.5×10⁹", "tone": "gray", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "blue: the range the paper trained · gray: extended", "size": 19}], "note": "This is Kaplan et al. (2020), Eq. (1.1). With enough data and training to convergence, the loss is **(8.8×10¹³ ÷ N)^0.076**. Each notch on the horizontal axis is ×10. The largest model the paper actually trained has ==1.5 billion (1.5×10⁹) parameters==, so the line to its right is an extension."}, {"title": "N = 10⁸", "add": [{"id": "p0", "type": "box", "x": 346.0, "y": 219.9, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl0", "type": "text", "x": 364, "y": 204, "label": "2.830", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "N = 10⁸ → loss 2.830", "tone": "red", "size": 19}], "note": "With 100 million (10⁸) parameters the loss is **2.830**. The loss is the cross-entropy of next-token prediction, so smaller is better.", "guess": {"ask": "Grow N ten times (to 10⁹). The loss is multiplied by?", "choices": ["0.5", "0.84", "0.95"], "answer": ["0.84"]}}, {"title": "N = 10⁹", "add": [{"id": "p0", "type": "box", "x": 346.0, "y": 219.9, "w": 12, "h": 12, "fill": "solid"}, {"id": "pl0", "type": "text", "x": 364, "y": 204, "label": "2.830", "size": 19}, {"id": "p1", "type": "box", "x": 462.0, "y": 263.0, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl1", "type": "text", "x": 406, "y": 293, "label": "2.376", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "×10 parameters → × ~0.84 → 2.376 (−0.45)", "tone": "red", "size": 19}], "note": "Grow it ten times to a billion (10⁹) and the loss is **2.376**: 2.830 times ==10^−0.076 (about 0.84)==. It dropped by 0.45.", "guess": {"ask": "The next ×10: how does the drop compare with 0.45?", "choices": ["bigger", "the same", "smaller"], "answer": ["smaller"]}}, {"title": "N = 10¹⁰", "add": [{"id": "p1", "type": "box", "x": 462.0, "y": 263.0, "w": 12, "h": 12, "fill": "solid"}, {"id": "pl1", "type": "text", "x": 406, "y": 293, "label": "2.376", "size": 19}, {"id": "p2", "type": "box", "x": 578.0, "y": 299.1, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl2", "type": "text", "x": 596, "y": 283, "label": "1.994", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "×10 again → 1.994 (−0.38, a smaller drop)", "tone": "red", "size": 19}], "note": "Ten times again (10¹⁰) gives **1.994**. Same ratio (about 0.84×), but the drop is 0.38, ==smaller than before==. From here on, the paper never trained a model this big."}, {"title": "N = 10¹¹", "add": [{"id": "p2", "type": "box", "x": 578.0, "y": 299.1, "w": 12, "h": 12, "fill": "solid"}, {"id": "pl2", "type": "text", "x": 596, "y": 283, "label": "1.994", "size": 19}, {"id": "p3", "type": "box", "x": 694.0, "y": 329.5, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl3", "type": "text", "x": 626, "y": 312, "label": "1.674", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "×10 again → 1.674 (−0.32)", "tone": "red", "size": 19}], "note": "At 10¹¹ the loss is **1.674**, a drop of 0.32. To cut the loss by the same amount, the model has to grow ==more and more==."}, {"title": "only ×2", "add": [{"id": "p3", "type": "box", "x": 694.0, "y": 329.5, "w": 12, "h": 12, "fill": "solid"}, {"id": "pl3", "type": "text", "x": 626, "y": 312, "label": "1.674", "size": 19}, {"id": "p2x", "type": "box", "x": 496.9, "y": 274.5, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl2x", "type": "text", "x": 515, "y": 258, "label": "2.254", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "only ×2 → × 0.949: 2.376 → 2.254", "tone": "red", "size": 19}], "note": "Doubling alone multiplies the loss by 2^−0.076 = **0.949**, the paper's own example (about 0.95×). For a billion-parameter model that is 2.376 → 2.254.", "guess": {"ask": "Chinchilla's training tokens ÷ parameters is about?", "choices": ["1", "4", "20"], "answer": ["20"]}}, {"title": "Chinchilla", "remove": ["ax", "ay", "xt6", "xt7", "xt8", "xt9", "xt10", "xt11", "yt2", "yt3", "yt4", "xl", "yl", "f1", "c6_00", "c6_25", "c6_50", "c6_75", "c7_00", "c7_25", "c7_50", "c7_75", "c8_00", "c8_25", "c8_50", "c8_75", "c9_00", "c9_18", "c9_25", "c9_50", "c9_75", "c10_00", "c10_25", "c10_50", "c10_75", "edge", "edgel", "p0", "pl0", "p1", "pl1", "p2", "pl2", "p3", "pl3", "p2x", "pl2x", "ft"], "add": [{"id": "ct", "type": "text", "x": 24, "y": 36, "label": "same compute, split differently (Hoffmann et al. 2022)", "size": 21}, {"id": "hn", "type": "text", "x": 24, "y": 84, "label": "parameters N", "size": 19}, {"id": "gn", "type": "text", "x": 24, "y": 120, "label": "Gopher", "size": 19}, {"id": "bgn", "type": "box", "x": 200, "y": 104, "w": 420.0, "h": 32, "label": "280B", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "cn", "type": "text", "x": 24, "y": 160, "label": "Chinchilla", "tone": "blue", "size": 19}, {"id": "bcn", "type": "box", "x": 200, "y": 144, "w": 105.0, "h": 32, "label": "70B", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "hd", "type": "text", "x": 24, "y": 210, "label": "training tokens D", "size": 19}, {"id": "gd", "type": "text", "x": 24, "y": 246, "label": "Gopher", "size": 19}, {"id": "bgd", "type": "box", "x": 200, "y": 230, "w": 90.0, "h": 32, "label": "300B", "tone": "gray", "fill": "hachure", "size": 19}, {"id": "cd", "type": "text", "x": 24, "y": 286, "label": "Chinchilla", "tone": "blue", "size": 19}, {"id": "bcd", "type": "box", "x": 200, "y": 270, "w": 420.0, "h": 32, "label": "1.4T", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "rt", "type": "text", "x": 24, "y": 340, "label": "tokens ÷ parameters: 1.1 vs 20.0", "tone": "red", "size": 20}, {"id": "ff", "type": "text", "x": 24, "y": 380, "label": "6ND: 5.04e23 vs 5.88e23 FLOPs", "size": 19}, {"id": "ft2", "type": "text", "x": 24, "y": 424, "label": "N is a quarter, D is 4.7×", "size": 19}], "note": "Hoffmann et al. (2022) found that for a fixed compute budget, model size and token count should grow ==in equal proportion==. With Gopher's budget (280B, 300 billion tokens) they trained the 70B Chinchilla on 1.4 trillion tokens, and it did better on many evaluations. The 6ND estimates of the two budgets are close too. Tokens per parameter: **1.1 vs 20.0**."}]}
```
:::

Each notch on the horizontal axis is ×10. The blue line is the range the paper actually trained (768 to 1.5 billion parameters, §3); the gray line extends it. The red dot is this step's model.

The last scene is Hoffmann et al. (2022), often called the Chinchilla paper. Training over 400 models from 70 million to 16 billion parameters on 5 to 500 billion tokens, they found that to be compute-optimal, **model size and token count should grow in equal proportion**: double the model, double the tokens. To test it, they trained the 70B Chinchilla on 1.4 trillion tokens with the same budget as Gopher (280B), and it beat Gopher, GPT-3 (175B) and others on many evaluations (Abstract, Table 1).

```python
aN, Nc = 0.076, 8.8e13                      # constants of Kaplan et al. (2020), Eq. (1.1)
for N in [1e8, 1e9, 1e10, 1e11]:
    print(f"N={N:.0e}: loss {(Nc / N) ** aN:.3f}")
print("loss factor when parameters double, 2^-aN =", round(2 ** -aN, 3))

for name, N, D in [("Gopher", 280e9, 300e9), ("GPT-3", 175e9, 300e9), ("Chinchilla", 70e9, 1.4e12),
                   ("Table3 1B", 1e9, 20.2e9), ("Table3 10B", 10e9, 205.1e9)]:
    print(f"{name:10s} tokens/parameter = {D / N:5.1f}, training FLOPs ~ 6ND = {6 * N * D:.2e}")
```

Output

```text
N=1e+08: loss 2.830
N=1e+09: loss 2.376
N=1e+10: loss 1.994
N=1e+11: loss 1.674
loss factor when parameters double, 2^-aN = 0.949
Gopher     tokens/parameter =   1.1, training FLOPs ~ 6ND = 5.04e+23
GPT-3      tokens/parameter =   1.7, training FLOPs ~ 6ND = 3.15e+23
Chinchilla tokens/parameter =  20.0, training FLOPs ~ 6ND = 5.88e+23
Table3 1B  tokens/parameter =  20.2, training FLOPs ~ 6ND = 1.21e+20
Table3 10B tokens/parameter =  20.5, training FLOPs ~ 6ND = 1.23e+22
```

By the 6ND estimate, Gopher and Chinchilla used similar compute, yet their tokens-per-parameter ratios are 1.1 and 20.0. Hoffmann et al.'s compute-optimal estimates in Table 3 (1B → 20.2 billion tokens, 10B → 205.1 billion) are also about 20×, and the FLOPs recomputed with 6ND (1.21e20, 1.23e22) match Table 3.

## Why it works

1. The formula has the shape (N_c ÷ N)^α, so multiplying N by k multiplies the loss by k^−α. N_c drops out of the ratio.
2. That is why the **ratio** is always the same: about 0.84× per ×10, about 0.95× per ×2.
3. With a fixed ratio, the **amount** the loss drops gets smaller as the loss gets smaller (about 0.45 → 0.38 → 0.32).
4. Plot both axes on a log scale and the curve becomes a straight line with slope −0.076, because log L = α·(log N_c − log N).

## Where it breaks

- **It is an empirical rule**: a curve fitted inside the range that was observed. Kaplan et al. note that constants like N_c depend on vocabulary size and tokenization and "do not have a fundamental meaning". Don't carry the numbers over to other data or tokenizers.
- **Outside the range is an extension**: 10¹⁰ and 10¹¹ in the picture are bigger than the largest model the paper trained (1.5 × 10⁹). Kaplan et al. §6.3 expect the laws to break down at or before roughly 10¹² parameters and a loss of about 1.7 nats, and say even these values could be off by an order of magnitude either way.
- **The two papers disagree**: Kaplan et al. said to spend most of extra compute on model size; Hoffmann et al. said to grow size and data in equal proportion. Hoffmann et al. give one reason for the gap: Kaplan et al. used the same number of training tokens and the same learning-rate schedule for every model, so the model could not capture their effect.
- **Loss is not usefulness**: the laws predict next-token loss. Nothing guarantees that a task score or factual accuracy follows the same curve.
- **Serving cost is left out**: compute-optimal is about the training budget. Hoffmann et al. also mention that, at equal quality, a smaller model like Chinchilla is cheaper to serve.

## Check yourself

::: check
In L(N) = (N_c ÷ N)^0.076, what happens to the loss when N doubles? Explain why the value of N_c doesn't matter.

(N_c ÷ 2N)^α = (N_c ÷ N)^α × 2^−α, so the loss becomes 2^−0.076 ≈ 0.95 of what it was. N_c sits on both sides and cancels out of the ratio.
:::

::: check
By the same formula, how many times bigger must the model be to halve the loss? Why is that answer hard to trust?

2^(1/0.076) ≈ 9,139×, roughly 10⁴×. Starting from 10⁸ that lands near 10¹², far beyond the range the paper trained (up to 1.5 × 10⁹) and near where §6.3 expects the laws may break.
:::

::: check
With the same compute, Chinchilla (70B, 1.4 trillion tokens) beat Gopher (280B, 300 billion tokens). What does that tell you?

That the big models of the time were trained on too little data for their size (undertrained). For the same compute, a smaller model trained on more tokens reached a lower loss.
:::
