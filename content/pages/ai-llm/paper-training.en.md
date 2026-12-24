---
{
  "title": "Training setup",
  "summary": "Section 5 of the paper: batching the data, 8 P100 GPUs, a learning rate that warms up for 4000 steps, dropout and label smoothing of 0.1."
}
---
## Why bother?

Two models built from the same blueprint: one learns well and the other falls apart. What was different?

Even with the same architecture, results change a lot with what data you train on, how you batch it, how many steps you take and how big each step is. Section 5 of the paper states these conditions so the results in §6 can be reproduced and compared. In particular, the **warmup** learning-rate formula in §5.3 has a shape you'll see in a lot of later Transformer training, so it is worth working through with numbers once.

## Names first

- **Step**: one update of the weights using one batch.
- **Learning rate**: the factor that sets how far the weights move in one step.
- **Adam**: an optimizer that adjusts the step size for each parameter using a moving average of the gradients (β1) and a moving average of their squares (β2). The ε value is a small number that prevents division by zero.
- **Warmup**: raising the learning rate gradually from near 0 during the first steps.
- **Dropout**: setting some values to 0 at random during training to reduce overfitting. The P_drop value is the fraction set to 0.
- **Label smoothing**: instead of a target of "1 for the answer, 0 for the rest", give the answer a little less and spread a little over the rest. The ε_ls value is the amount spread.

Warmup is like driving: you don't floor the accelerator the moment you start; you build up speed, then ease off as you get close to where you're going.

## Step by step

**5.1 Data and batching.** EN-DE has about 4.5 million sentence pairs, with a shared BPE vocabulary of about 37000 tokens. EN-FR has 36M sentences and a 32000 word-piece vocabulary. Sentences of similar length are batched together, so each batch holds about 25000 source tokens and about 25000 target tokens.

**5.2 Hardware and schedule.** One machine with 8 P100 GPUs. The base model took about 0.4 seconds per step and trained for 100,000 steps (12 hours); the big model took 1.0 second per step and trained for 300,000 steps (3.5 days).

**5.3 Optimizer.** Adam (β1 = 0.9, β2 = 0.98, ε = 10⁻⁹), with the learning rate following equation (3).

`lrate = d_model^-0.5 · min(step^-0.5, step · warmup^-1.5)`

The d_model value is the model's vector dimension (512 in the base model), the warmup value is the number of warmup steps (4000), and the step value is the number of steps taken so far. At the start the step value is 1. Let's follow how the learning rate changes as the steps go by.

::: sketch
```json
{"caption": "The learning rate of equation (3) rising until step 4000 and falling after, then a label-smoothed target", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "start", "add": [{"id": "ax", "type": "arrow", "x": 110, "y": 340, "x2": 724, "y2": 340, "tone": "gray"}, {"id": "ay", "type": "arrow", "x": 110, "y": 340, "x2": 110, "y2": 70, "tone": "gray"}, {"id": "xt0", "type": "text", "x": 104, "y": 362, "label": "0", "size": 18}, {"id": "xt4000", "type": "text", "x": 202, "y": 362, "label": "4,000", "size": 18}, {"id": "xt8000", "type": "text", "x": 320, "y": 362, "label": "8,000", "size": 18}, {"id": "xt12000", "type": "text", "x": 432, "y": 362, "label": "12,000", "size": 18}, {"id": "xt16000", "type": "text", "x": 550, "y": 362, "label": "16,000", "size": 18}, {"id": "xt20000", "type": "text", "x": 668, "y": 362, "label": "20,000", "size": 18}, {"id": "yt0", "type": "text", "x": 24, "y": 280.0, "label": "2e-4", "size": 18}, {"id": "yt1", "type": "text", "x": 24, "y": 220.0, "label": "4e-4", "size": 18}, {"id": "yt2", "type": "text", "x": 24, "y": 160.0, "label": "6e-4", "size": 18}, {"id": "xl", "type": "text", "x": 654, "y": 392, "label": "step", "size": 18}, {"id": "f1", "type": "text", "x": 24, "y": 30, "label": "lrate = 512^−0.5 · min(step^−0.5, step · 4000^−1.5)", "size": 18}, {"id": "f2", "type": "text", "x": 24, "y": 404, "label": "d_model = 512, warmup = 4000", "tone": "red", "size": 19}], "note": "The learning rate follows equation (3) in §5.3, with d_model = 512 and warmup = 4000. Of the two terms inside min, ==the smaller one== sets the learning rate."}, {"title": "step 1000", "add": [{"id": "c0", "type": "line", "x": 110.0, "y": 340.0, "x2": 139.5, "y2": 287.6, "tone": "blue"}, {"id": "p1000", "type": "box", "x": 133.5, "y": 281.6, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl1000", "type": "text", "x": 154, "y": 304, "label": "1.75e-04", "tone": "red", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 404, "label": "step 1000: rising in a straight line", "tone": "red", "size": 19}], "note": "At step 1000 the second term (step · 4000^−1.5) is smaller, so the learning rate is **1.75e-04**. It climbs ==in a straight line==, in proportion to the step."}, {"title": "step 2000", "add": [{"id": "c0", "type": "line", "x": 110.0, "y": 340.0, "x2": 169.0, "y2": 235.2, "tone": "blue"}, {"id": "p1000", "type": "box", "x": 133.5, "y": 281.6, "w": 12, "h": 12, "tone": "gray", "fill": "solid"}, {"id": "pl1000", "type": "text", "x": 154, "y": 304, "label": "1.75e-04", "tone": "gray", "size": 19}, {"id": "p2000", "type": "box", "x": 163.0, "y": 229.2, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl2000", "type": "text", "x": 183, "y": 251, "label": "3.49e-04", "tone": "red", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 404, "label": "step 2000: twice as high", "tone": "red", "size": 19}], "note": "At step 2000 it is **3.49e-04**, twice the value at 1000. Still warming up.", "guess": {"ask": "The learning rate at step 4000 is how many times the one at 2000?", "choices": ["1×", "2×", "4×"], "answer": ["2×"]}}, {"title": "step 4000", "add": [{"id": "c0", "type": "line", "x": 110.0, "y": 340.0, "x2": 228.0, "y2": 130.4, "tone": "blue"}, {"id": "p2000", "type": "box", "x": 163.0, "y": 229.2, "w": 12, "h": 12, "tone": "gray", "fill": "solid"}, {"id": "pl2000", "type": "text", "x": 183, "y": 251, "label": "3.49e-04", "tone": "gray", "size": 19}, {"id": "p4000", "type": "box", "x": 222.0, "y": 124.4, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl4000", "type": "text", "x": 240, "y": 108, "label": "6.99e-04", "tone": "red", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 404, "label": "step 4000: the peak, where both terms meet", "tone": "red", "size": 19}], "note": "At step 4000 the two terms ==become equal==, and the learning rate peaks at **6.99e-04**. That is why the peak sits exactly at warmup = 4000."}, {"title": "step 8000", "add": [{"id": "c4000", "type": "line", "x": 228.0, "y": 130.4, "x2": 257.5, "y2": 152.5, "tone": "blue"}, {"id": "c5000", "type": "line", "x": 257.5, "y": 152.5, "x2": 287.0, "y2": 168.8, "tone": "blue"}, {"id": "c6000", "type": "line", "x": 287.0, "y": 168.8, "x2": 316.5, "y2": 181.5, "tone": "blue"}, {"id": "c7000", "type": "line", "x": 316.5, "y": 181.5, "x2": 346.0, "y2": 191.8, "tone": "blue"}, {"id": "p4000", "type": "box", "x": 222.0, "y": 124.4, "w": 12, "h": 12, "tone": "gray", "fill": "solid"}, {"id": "pl4000", "type": "text", "x": 240, "y": 108, "label": "6.99e-04", "tone": "gray", "size": 19}, {"id": "p8000", "type": "box", "x": 340.0, "y": 185.8, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl8000", "type": "text", "x": 356, "y": 168, "label": "4.94e-04", "tone": "red", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 404, "label": "step 8000: falling as 1 ÷ √step", "tone": "red", "size": 19}], "note": "After that the first term (step^−0.5) is smaller. Step 8000 gives **4.94e-04**: it now falls ==as one over the square root== of the step.", "guess": {"ask": "Step 16000 has the same learning rate as which step?", "choices": ["1000", "2000", "4000"], "answer": ["2000"]}}, {"title": "step 16000", "add": [{"id": "c8000", "type": "line", "x": 346.0, "y": 191.8, "x2": 375.5, "y2": 200.2, "tone": "blue"}, {"id": "c9000", "type": "line", "x": 375.5, "y": 200.2, "x2": 405.0, "y2": 207.4, "tone": "blue"}, {"id": "c10000", "type": "line", "x": 405.0, "y": 207.4, "x2": 434.5, "y2": 213.6, "tone": "blue"}, {"id": "c11000", "type": "line", "x": 434.5, "y": 213.6, "x2": 464.0, "y2": 219.0, "tone": "blue"}, {"id": "c12000", "type": "line", "x": 464.0, "y": 219.0, "x2": 493.5, "y2": 223.7, "tone": "blue"}, {"id": "c13000", "type": "line", "x": 493.5, "y": 223.7, "x2": 523.0, "y2": 227.9, "tone": "blue"}, {"id": "c14000", "type": "line", "x": 523.0, "y": 227.9, "x2": 552.5, "y2": 231.7, "tone": "blue"}, {"id": "c15000", "type": "line", "x": 552.5, "y": 231.7, "x2": 582.0, "y2": 235.2, "tone": "blue"}, {"id": "p2000", "type": "box", "x": 163.0, "y": 229.2, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl2000", "type": "text", "x": 183, "y": 251, "label": "3.49e-04", "tone": "red", "size": 19}, {"id": "p8000", "type": "box", "x": 340.0, "y": 185.8, "w": 12, "h": 12, "tone": "gray", "fill": "solid"}, {"id": "pl8000", "type": "text", "x": 356, "y": 168, "label": "4.94e-04", "tone": "gray", "size": 19}, {"id": "p16000", "type": "box", "x": 576.0, "y": 229.2, "w": 12, "h": 12, "tone": "red", "fill": "solid"}, {"id": "pl16000", "type": "text", "x": 592, "y": 211, "label": "3.49e-04", "tone": "red", "size": 19}, {"id": "same", "type": "line", "x": 169.0, "y": 235.2, "x2": 582.0, "y2": 235.2, "tone": "red"}, {"id": "f2", "type": "text", "x": 24, "y": 404, "label": "step 16000 = the same value as step 2000", "tone": "red", "size": 19}], "note": "Step 16000 gives **3.49e-04**, the same as step 2000. Rising goes with the step and falling with one over its square root, so ==half of 4000 and four times 4000== give the same value."}, {"title": "step 100000", "remove": ["same"], "add": [{"id": "c16000", "type": "line", "x": 582.0, "y": 235.2, "x2": 611.5, "y2": 238.3, "tone": "blue"}, {"id": "c17000", "type": "line", "x": 611.5, "y": 238.3, "x2": 641.0, "y2": 241.2, "tone": "blue"}, {"id": "c18000", "type": "line", "x": 641.0, "y": 241.2, "x2": 670.5, "y2": 243.8, "tone": "blue"}, {"id": "c19000", "type": "line", "x": 670.5, "y": 243.8, "x2": 700.0, "y2": 246.2, "tone": "blue"}, {"id": "p2000", "type": "box", "x": 163.0, "y": 229.2, "w": 12, "h": 12, "tone": "gray", "fill": "solid"}, {"id": "pl2000", "type": "text", "x": 183, "y": 251, "label": "3.49e-04", "tone": "gray", "size": 19}, {"id": "p16000", "type": "box", "x": 576.0, "y": 229.2, "w": 12, "h": 12, "tone": "gray", "fill": "solid"}, {"id": "pl16000", "type": "text", "x": 592, "y": 211, "label": "3.49e-04", "tone": "gray", "size": 19}, {"id": "far", "type": "arrow", "x": 690, "y": 276.2, "x2": 734, "y2": 276.2, "tone": "red"}, {"id": "farl", "type": "text", "x": 330, "y": 308.2, "label": "step 100,000 (end of base): 1.40e-04", "tone": "red", "size": 19}, {"id": "f2", "type": "text", "x": 24, "y": 404, "label": "it keeps shrinking slowly after that", "tone": "red", "size": 19}], "note": "The base model trained for 100,000 steps (12 hours, §5.2). At the end the learning rate is **1.40e-04**, about ==a fifth== of the peak.", "guess": {"ask": "With ε = 0.1 and 4 words, the answer cell's target is?", "choices": ["0.9", "0.925", "1.0"], "answer": ["0.925"]}}, {"title": "label smoothing", "remove": ["ax", "ay", "xt0", "xt4000", "xt8000", "xt12000", "xt16000", "xt20000", "yt0", "yt1", "yt2", "xl", "c0", "c4000", "c5000", "c6000", "c7000", "c8000", "c9000", "c10000", "c11000", "c12000", "c13000", "c14000", "c15000", "c16000", "c17000", "c18000", "c19000", "p1000", "pl1000", "p2000", "pl2000", "p4000", "pl4000", "p8000", "pl8000", "p16000", "pl16000", "far", "farl", "f1", "f2"], "add": [{"id": "lt", "type": "text", "x": 24, "y": 40, "label": "label smoothing: ε = 0.1, 4 words", "size": 22}, {"id": "lh1", "type": "text", "x": 160, "y": 92, "label": "gray: the plain target (1, 0, 0, 0)", "tone": "gray", "size": 18}, {"id": "lh2", "type": "text", "x": 160, "y": 120, "label": "red: the smoothed target", "tone": "red", "size": 18}, {"id": "ln0", "type": "text", "x": 24, "y": 176, "label": "answer", "size": 19}, {"id": "lo0", "type": "box", "x": 160, "y": 156, "w": 420.0, "h": 18, "tone": "gray", "fill": "solid"}, {"id": "ls0", "type": "box", "x": 160, "y": 176, "w": 388.5, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "lv0", "type": "text", "x": 592.0, "y": 178, "label": "1 → 0.925", "tone": "red", "size": 19}, {"id": "ln1", "type": "text", "x": 24, "y": 238, "label": "word 2", "size": 19}, {"id": "lo1", "type": "box", "x": 160, "y": 218, "w": 4, "h": 18, "tone": "gray", "fill": "solid"}, {"id": "ls1", "type": "box", "x": 160, "y": 238, "w": 10.5, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "lv1", "type": "text", "x": 182.5, "y": 240, "label": "0 → 0.025", "tone": "red", "size": 19}, {"id": "ln2", "type": "text", "x": 24, "y": 300, "label": "word 3", "size": 19}, {"id": "lo2", "type": "box", "x": 160, "y": 280, "w": 4, "h": 18, "tone": "gray", "fill": "solid"}, {"id": "ls2", "type": "box", "x": 160, "y": 300, "w": 10.5, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "lv2", "type": "text", "x": 182.5, "y": 302, "label": "0 → 0.025", "tone": "red", "size": 19}, {"id": "ln3", "type": "text", "x": 24, "y": 362, "label": "word 4", "size": 19}, {"id": "lo3", "type": "box", "x": 160, "y": 342, "w": 4, "h": 18, "tone": "gray", "fill": "solid"}, {"id": "ls3", "type": "box", "x": 160, "y": 362, "w": 10.5, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "lv3", "type": "text", "x": 182.5, "y": 364, "label": "0 → 0.025", "tone": "red", "size": 19}], "note": "Label smoothing in §5.4 (ε = 0.1) spreads the target a little. The answer's cell drops from 1 to **0.925**, and each of the other three gets 0.025 instead of 0. The total is ==still 1==."}]}
```
:::

The horizontal axis is the step and the vertical axis is the learning rate (in units of 10⁻⁴). The blue line is the learning rate drawn so far and the red dot is the current step. The last scene is the label smoothing of §5.4.

**5.4 Regularization.** Dropout is applied to each sub-layer's output before it is added to the input and normalized. Dropout is also applied to the sum of the embeddings and the positional encodings. The base model uses P_drop = 0.1, and label smoothing uses ε_ls = 0.1. The paper notes that label smoothing hurts perplexity but improves accuracy and BLEU.

```python
d_model, warmup = 512, 4000

def lrate(step):                              # equation (3) in §5.3
    return d_model ** -0.5 * min(step ** -0.5, step * warmup ** -1.5)

for step in [1, 1000, 2000, 4000, 8000, 16000, 100000]:
    print(f"step {step:>6}: {lrate(step):.2e}")

eps, K = 0.1, 4                               # label smoothing ε = 0.1, 4 words
target = [(1 - eps) * (1 if k == 0 else 0) + eps / K for k in range(K)]
print("answer = word 0, 4 words:", [round(p, 3) for p in target], "sum", round(sum(target), 3))
```

Output

```text
step      1: 1.75e-07
step   1000: 1.75e-04
step   2000: 3.49e-04
step   4000: 6.99e-04
step   8000: 4.94e-04
step  16000: 3.49e-04
step 100000: 1.40e-04
answer = word 0, 4 words: [0.925, 0.025, 0.025, 0.025] sum 1.0
```

::: assume
The paper does not give a formula for the smoothed distribution. The code above assumes the method of Szegedy et al. (2015), which the paper cites: multiply the target distribution by (1 − ε) and add ε/K evenly to every word. Some implementations spread ε only over the K−1 words that are not the answer.
:::

## Why it works

1. min picks the smaller of two terms. The first, step^-0.5, shrinks as the steps grow; the second, step · 4000^-1.5, grows in proportion to the step.
2. The two terms meet at step = 4000. Before that the second term is smaller, so the rate climbs in a straight line; after that the first term is smaller, so it falls as one over the square root. §5.3 says the same: "increasing the learning rate linearly for the first warmup_steps training steps, and decreasing it thereafter proportionally to the inverse square root of the step number".
3. That's why steps 2000 and 16000 give the same value. Half of 4000 on the way up and four times 4000 on the way down both land at exactly half the peak.
4. Section 5.3 doesn't say why training should start small. This page won't guess either.

## Where it breaks

- **Changing only warmup**: changing just the warmup value in the formula also changes the peak learning rate. The peak is d_model^-0.5 × warmup^-0.5, so one knob moves two things.
- **Model size**: the big model has d_model = 1024, so with the same formula the whole learning-rate curve would be 1/√2 times as high.
- **Dropout differs by task**: §6.1 notes separately that the EN-FR big model used 0.1 instead of 0.3.
- **The price of label smoothing**: the model learns on purpose to be less sure, so perplexity gets worse (§5.4). Keep this in mind wherever the probability values themselves are used.

## Check yourself

::: check
Explain, with the two terms inside min, why the highest learning rate in equation (3) comes exactly at step 4000.

step^-0.5 and step · 4000^-1.5 are equal at step = 4000. Before that the second term is smaller and the rate rises in a straight line; after that the first term is smaller and it falls as one over the square root.
:::

::: check
With 4 words and ε = 0.1, show by calculation why the answer's cell is 0.925.

0.9 × 1 + 0.1 ÷ 4 = 0.9 + 0.025 = 0.925. Each of the other three cells is 0 + 0.025.
:::

::: check
Work it out again without looking: how many times the step-2000 learning rate is the one at step 4000, and what fraction of the peak is left at step 100,000?

Step 2000 is on the straight part, so it is half of step 4000: the peak is 2 times higher. At step 100,000 it is √(4000 ÷ 100000) = 0.2 of the peak, a fifth.
:::
