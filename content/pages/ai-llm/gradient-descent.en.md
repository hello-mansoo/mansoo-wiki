---
{
  "title": "Loss function and gradient descent",
  "summary": "Measure how wrong the model is as one number (the loss), then nudge the parameters a little in the direction that makes it smaller."
}
---
## Why bother?

A model with billions of parameters: how does it find values that are "less wrong"?

On the machine learning page we tried all four candidates and kept the least wrong one. That worked because there was only one number to tune. An LLM has billions of numbers to tune. Even with just 10 candidates per number, the combinations number 10 to the power of billions. You can't try them all.

What you need is a signal that says, right where you stand, **which way and how far** to move to be less wrong. That signal is the slope of the loss. Moving a little against the slope, again and again, is gradient descent. Nearly all neural network training is this loop or a variant of it.

## Names first

- **Parameter**: a number that training adjusts. On this page there is only one, written as the letter w.
- **Loss function**: give it the parameters and it returns one number for "how wrong". Smaller is better. We write it as the letter L, and the loss at a given w as L(w).
- **Mean squared error (MSE)**: the average of (prediction − answer)². This is the loss used on this page.
- **Derivative (slope)**: how fast the loss grows when w grows a tiny bit. If it is negative, making w bigger makes the loss smaller.
- **Gradient**: with many parameters, the slopes for all of them bundled together (a vector). It points the way the loss grows fastest.
- **Learning rate**: the number that sets the size of one step. It is often written with the Greek letter η (eta).
- **Update rule**: w ← w − learning rate × slope. The left arrow means "take the right-hand value as the new w"; the whole rule means "one step against the slope".
- **Stochastic gradient descent (SGD)**: estimating the slope from part of the data (a mini-batch) instead of all of it, and stepping on that estimate.
- **Convergence and divergence**: if the steps close in on one value, that's convergence; if they wander off, that's divergence.

Think of someone walking down a mountain in fog, feeling only the slope under their feet. The slope underfoot is the gradient, and the stride is the learning rate. They never get to see the map of the whole mountain.

## Where we start

- **Data**: two points, (x, y) = (1, 2) and (2, 4). x is the input and y the answer. The hidden rule is y = 2x, but the model doesn't know it.
- **Model**: prediction = w × x. w starts at **0**.
- **Learning rate**: 0.1.
- **Loss**: L(w) = ((w·1 − 2)² + (w·2 − 4)²) ÷ 2, the average squared error over the two points.
- **Slope**: for one point, the derivative of (w·x − y)² with respect to w is 2·x·(w·x − y). We compute it for both points and average.

Here are the two points filled in at w = 0.

| Point | Prediction | Error (prediction − answer) | 2·x·error |
|---|---|---|---|
| (1, 2) | 0 | −2 | −4 |
| (2, 4) | 0 | −4 | −16 |

The loss is (4 + 16) ÷ 2 = **10**, and the slope is (−4 − 16) ÷ 2 = **−10**.

Simplified, loss = 2.5 × (w − 2)² and slope = 5 × (w − 2). But the model never sees the simplified formula. It just recomputes from the data at every step.

## Step by step

One rule. **Measure the slope at the current w, then move: w ← w − 0.1 × slope.** Repeat.

::: sketch
```json
{"caption": "w steps down the loss curve (data (1, 2) and (2, 4), starting at w = 0)", "kind": "frames", "width": 720, "height": 400, "frames": [{"title": "start (w = 0)", "add": [{"id": "c0", "type": "line", "x": 61.1, "y": 97.0, "x2": 84.0, "y2": 150.1, "tone": "mute"}, {"id": "c1", "type": "line", "x": 84.0, "y": 150.1, "x2": 106.8, "y2": 197.0, "tone": "mute"}, {"id": "c2", "type": "line", "x": 106.8, "y": 197.0, "x2": 129.7, "y2": 237.6, "tone": "mute"}, {"id": "c3", "type": "line", "x": 129.7, "y": 237.6, "x2": 152.5, "y2": 271.9, "tone": "mute"}, {"id": "c4", "type": "line", "x": 152.5, "y": 271.9, "x2": 175.3, "y2": 300.0, "tone": "mute"}, {"id": "c5", "type": "line", "x": 175.3, "y": 300.0, "x2": 198.2, "y2": 321.9, "tone": "mute"}, {"id": "c6", "type": "line", "x": 198.2, "y": 321.9, "x2": 221.0, "y2": 337.5, "tone": "mute"}, {"id": "c7", "type": "line", "x": 221.0, "y": 337.5, "x2": 243.9, "y2": 346.9, "tone": "mute"}, {"id": "c8", "type": "line", "x": 243.9, "y": 346.9, "x2": 266.7, "y2": 350.0, "tone": "mute"}, {"id": "c9", "type": "line", "x": 266.7, "y": 350.0, "x2": 289.5, "y2": 346.9, "tone": "mute"}, {"id": "c10", "type": "line", "x": 289.5, "y": 346.9, "x2": 312.4, "y2": 337.5, "tone": "mute"}, {"id": "c11", "type": "line", "x": 312.4, "y": 337.5, "x2": 335.2, "y2": 321.9, "tone": "mute"}, {"id": "c12", "type": "line", "x": 335.2, "y": 321.9, "x2": 358.1, "y2": 300.0, "tone": "mute"}, {"id": "c13", "type": "line", "x": 358.1, "y": 300.0, "x2": 380.9, "y2": 271.9, "tone": "mute"}, {"id": "c14", "type": "line", "x": 380.9, "y": 271.9, "x2": 403.7, "y2": 237.6, "tone": "mute"}, {"id": "c15", "type": "line", "x": 403.7, "y": 237.6, "x2": 426.6, "y2": 197.0, "tone": "mute"}, {"id": "c16", "type": "line", "x": 426.6, "y": 197.0, "x2": 449.4, "y2": 150.1, "tone": "mute"}, {"id": "c17", "type": "line", "x": 449.4, "y": 150.1, "x2": 472.3, "y2": 97.0, "tone": "mute"}, {"id": "axis", "type": "line", "x": 46, "y": 350, "x2": 492, "y2": 350, "tone": "mute"}, {"id": "k0", "type": "text", "x": 65.7, "y": 372, "label": "0", "size": 18, "tone": "mute"}, {"id": "k1", "type": "text", "x": 163.7, "y": 372, "label": "1", "size": 18, "tone": "mute"}, {"id": "k2", "type": "text", "x": 261.7, "y": 372, "label": "2", "size": 18, "tone": "mute"}, {"id": "k3", "type": "text", "x": 359.7, "y": 372, "label": "3", "size": 18, "tone": "mute"}, {"id": "k4", "type": "text", "x": 457.7, "y": 372, "label": "4", "size": 18, "tone": "mute"}, {"id": "wlab", "type": "text", "x": 500, "y": 350, "label": "w", "size": 20, "tone": "mute"}, {"id": "p0", "type": "circle", "x": 70.7, "y": 120.0, "r": 7, "tone": "red", "fill": "solid"}, {"id": "thead", "type": "text", "x": 510, "y": 100, "label": "rate 0.1", "size": 18, "tone": "mute"}, {"id": "col0", "type": "text", "x": 510, "y": 130, "label": "step", "size": 18, "tone": "mute"}, {"id": "col1", "type": "text", "x": 564, "y": 130, "label": "w", "size": 18, "tone": "mute"}, {"id": "col2", "type": "text", "x": 644, "y": 130, "label": "loss", "size": 18, "tone": "mute"}, {"id": "r0a", "type": "text", "x": 510, "y": 160, "label": "0", "size": 18}, {"id": "r0b", "type": "text", "x": 564, "y": 160, "label": "0.0", "size": 18}, {"id": "r0c", "type": "text", "x": 644, "y": 160, "label": "10", "size": 18}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "w = 0.0 · loss = 10", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "slope not measured yet", "size": 20, "tone": "mute"}], "note": "w starts at **0**. Every prediction is 0, so the loss is ==10==. The red dot is where we are; the gray curve is the loss for each w. The model never sees the whole curve, only the ground under its feet.", "guess": {"ask": "Which way should w move to lower the loss?", "choices": ["right (bigger)", "left (smaller)"], "answer": ["right (bigger)"]}}, {"title": "measure the slope", "add": [{"id": "r0a", "type": "text", "x": 510, "y": 160, "label": "0", "size": 18, "tone": "red"}, {"id": "r0b", "type": "text", "x": 564, "y": 160, "label": "0.0", "size": 18, "tone": "red"}, {"id": "r0c", "type": "text", "x": 644, "y": 160, "label": "10", "size": 18, "tone": "red"}, {"id": "tan", "type": "line", "x": 54.2, "y": 81.4, "x2": 87.2, "y2": 158.6, "tone": "blue"}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "w = 0.0 · loss = 10 · slope = −10", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "one step = −0.1 × (−10) = +1.0", "size": 20, "tone": "red"}], "note": "At w = 0 the slope is **−10**. It is negative, so making w bigger lowers the loss. One step is −0.1 × (−10) = ==+1.0==.", "guess": {"ask": "What is w after one step?", "choices": ["0.1", "1.0", "10"], "answer": ["1.0"]}}, {"title": "step 1", "add": [{"id": "p0", "type": "circle", "x": 70.7, "y": 120.0, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "p1", "type": "circle", "x": 168.7, "y": 292.5, "r": 7, "tone": "red", "fill": "solid"}, {"id": "r0a", "type": "text", "x": 510, "y": 160, "label": "0", "size": 18}, {"id": "r0b", "type": "text", "x": 564, "y": 160, "label": "0.0", "size": 18}, {"id": "r0c", "type": "text", "x": 644, "y": 160, "label": "10", "size": 18}, {"id": "r1a", "type": "text", "x": 510, "y": 190, "label": "1", "size": 18, "tone": "red"}, {"id": "r1b", "type": "text", "x": 564, "y": 190, "label": "1.0", "size": 18, "tone": "red"}, {"id": "r1c", "type": "text", "x": 644, "y": 190, "label": "2.5", "size": 18, "tone": "red"}, {"id": "tan", "type": "line", "x": 141.5, "y": 260.5, "x2": 195.9, "y2": 324.5, "tone": "blue"}, {"id": "step", "type": "arrow", "x": 70.7, "y": 120.0, "x2": 168.7, "y2": 292.5, "tone": "blue"}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "w = 1.0 · loss = 2.5 · slope = −5", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "one step = −0.1 × (−5) = +0.5", "size": 20, "tone": "red"}], "note": "Now w = 1.0. The loss fell from 10 to ==2.5==, and the slope halved to **−5**. The next step is +0.5.", "guess": {"ask": "What is the next w?", "choices": ["1.25", "1.5", "2.0"], "answer": ["1.5"]}}, {"title": "step 2", "add": [{"id": "p1", "type": "circle", "x": 168.7, "y": 292.5, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 217.7, "y": 335.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "r1a", "type": "text", "x": 510, "y": 190, "label": "1", "size": 18}, {"id": "r1b", "type": "text", "x": 564, "y": 190, "label": "1.0", "size": 18}, {"id": "r1c", "type": "text", "x": 644, "y": 190, "label": "2.5", "size": 18}, {"id": "r2a", "type": "text", "x": 510, "y": 220, "label": "2", "size": 18, "tone": "red"}, {"id": "r2b", "type": "text", "x": 564, "y": 220, "label": "1.5", "size": 18, "tone": "red"}, {"id": "r2c", "type": "text", "x": 644, "y": 220, "label": "0.625", "size": 18, "tone": "red"}, {"id": "tan", "type": "line", "x": 181.5, "y": 314.3, "x2": 253.9, "y2": 356.9, "tone": "blue"}, {"id": "step", "type": "arrow", "x": 168.7, "y": 292.5, "x2": 217.7, "y2": 335.6, "tone": "blue"}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "w = 1.5 · loss = 0.625 · slope = −2.5", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "one step = −0.1 × (−2.5) = +0.25", "size": 20, "tone": "red"}], "note": "w = 1.5, loss ==0.625==, slope **−2.5**. The distance left to the answer 2 goes 2 → 1 → 0.5, halving each time.", "guess": {"ask": "What happens to the step size from here?", "choices": ["halves each time", "stays the same", "doubles each time"], "answer": ["halves each time"]}}, {"title": "steps 3 to 5", "remove": ["step"], "add": [{"id": "p2", "type": "circle", "x": 217.7, "y": 335.6, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 242.2, "y": 346.4, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "p4", "type": "circle", "x": 254.4, "y": 349.1, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "p5", "type": "circle", "x": 260.6, "y": 349.8, "r": 7, "tone": "red", "fill": "solid"}, {"id": "r2a", "type": "text", "x": 510, "y": 220, "label": "2", "size": 18}, {"id": "r2b", "type": "text", "x": 564, "y": 220, "label": "1.5", "size": 18}, {"id": "r2c", "type": "text", "x": 644, "y": 220, "label": "0.625", "size": 18}, {"id": "r3a", "type": "text", "x": 510, "y": 250, "label": "3", "size": 18}, {"id": "r3b", "type": "text", "x": 564, "y": 250, "label": "1.75", "size": 18}, {"id": "r3c", "type": "text", "x": 644, "y": 250, "label": "0.156", "size": 18}, {"id": "r4a", "type": "text", "x": 510, "y": 280, "label": "4", "size": 18}, {"id": "r4b", "type": "text", "x": 564, "y": 280, "label": "1.875", "size": 18}, {"id": "r4c", "type": "text", "x": 644, "y": 280, "label": "0.039", "size": 18}, {"id": "r5a", "type": "text", "x": 510, "y": 310, "label": "5", "size": 18, "tone": "red"}, {"id": "r5b", "type": "text", "x": 564, "y": 310, "label": "1.9375", "size": 18, "tone": "red"}, {"id": "r5c", "type": "text", "x": 644, "y": 310, "label": "0.010", "size": 18, "tone": "red"}, {"id": "tan", "type": "line", "x": 218.7, "y": 346.7, "x2": 302.5, "y2": 352.9, "tone": "blue"}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "w = 1.9375 · loss = 0.00977 · slope = −0.3125", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "step sizes 1 → 0.5 → 0.25 → 0.125 → 0.0625", "size": 20, "tone": "red"}], "note": "Three more steps reach w = **1.9375**. The learning rate never changed, yet the steps shrink: 0.25 → 0.125 → 0.0625. Near the bottom ==the slope itself gets small==.", "guess": {"ask": "Restart from w = 0 with learning rate 0.4. What happens?", "choices": ["it closes in on 2", "it flips between 0 and 4", "it runs away"], "answer": ["it flips between 0 and 4"]}}, {"title": "learning rate 0.4", "remove": ["p2", "p3", "p4", "p5", "r4a", "r4b", "r4c", "r5a", "r5b", "r5c", "tan"], "add": [{"id": "p1", "type": "circle", "x": 462.7, "y": 120.0, "r": 7, "tone": "red", "fill": "solid"}, {"id": "go", "type": "arrow", "x": 80.7, "y": 104.0, "x2": 452.7, "y2": 104.0, "tone": "blue"}, {"id": "back", "type": "arrow", "x": 452.7, "y": 138.0, "x2": 80.7, "y2": 138.0, "tone": "blue"}, {"id": "thead", "type": "text", "x": 510, "y": 100, "label": "rate 0.4", "size": 18, "tone": "mute"}, {"id": "r1b", "type": "text", "x": 564, "y": 190, "label": "4.0", "size": 18}, {"id": "r1c", "type": "text", "x": 644, "y": 190, "label": "10", "size": 18}, {"id": "r2b", "type": "text", "x": 564, "y": 220, "label": "0.0", "size": 18}, {"id": "r2c", "type": "text", "x": 644, "y": 220, "label": "10", "size": 18}, {"id": "r3b", "type": "text", "x": 564, "y": 250, "label": "4.0", "size": 18}, {"id": "r3c", "type": "text", "x": 644, "y": 250, "label": "10", "size": 18}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "rate 0.4: distance left × (−1)", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "w = 0 → 4 → 0 → 4 … stuck", "size": 20, "tone": "red"}], "note": "Now set the learning rate to **0.4** and start again from w = 0. One step jumps past 2 all the way to 4, the next comes back to 0. The distance left is ==multiplied by −1== every step, so it bounces forever.", "guess": {"ask": "And with learning rate 0.5?", "choices": ["converges", "bounces", "diverges"], "answer": ["diverges"]}}, {"title": "learning rate 0.5", "remove": ["p1", "back"], "add": [{"id": "go", "type": "arrow", "x": 80.7, "y": 116.0, "x2": 480, "y2": 96.0, "tone": "red", "label": "w = 5.0, loss 22.5"}, {"id": "thead", "type": "text", "x": 510, "y": 100, "label": "rate 0.5", "size": 18, "tone": "mute"}, {"id": "r0c", "type": "text", "x": 644, "y": 160, "label": "10.0", "size": 18}, {"id": "r1b", "type": "text", "x": 564, "y": 190, "label": "5.0", "size": 18}, {"id": "r1c", "type": "text", "x": 644, "y": 190, "label": "22.5", "size": 18}, {"id": "r2b", "type": "text", "x": 564, "y": 220, "label": "−2.5", "size": 18}, {"id": "r2c", "type": "text", "x": 644, "y": 220, "label": "50.6", "size": 18}, {"id": "r3b", "type": "text", "x": 564, "y": 250, "label": "8.75", "size": 18}, {"id": "r3c", "type": "text", "x": 644, "y": 250, "label": "113.9", "size": 18}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "rate 0.5: distance left × (−1.5)", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "w = 0.0 → 5.0 → −2.5 → 8.75 … runs away", "size": 20, "tone": "red"}], "note": "With **0.5** the distance left is multiplied by −1.5 each step. w goes 0.0 → 5.0 → −2.5 → 8.75, ==further and further away== (divergence).", "guess": {"ask": "With learning rate 0.05, what is w after 20 steps?", "choices": ["2.0", "1.994", "0.0"], "answer": ["1.994"]}}, {"title": "after 20 steps", "remove": ["go", "col0", "col1", "col2", "r0a", "r0b", "r0c", "r1a", "r1b", "r1c", "r2a", "r2b", "r2c", "r3a", "r3b", "r3c"], "add": [{"id": "p0", "type": "circle", "x": 266.7, "y": 350.0, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "thead", "type": "text", "x": 510, "y": 100, "label": "rate → w after 20", "size": 18, "tone": "mute"}, {"id": "z0a", "type": "text", "x": 510, "y": 130, "label": "0.05", "size": 18}, {"id": "z0b", "type": "text", "x": 575, "y": 130, "label": "1.994", "size": 18}, {"id": "z1a", "type": "text", "x": 510, "y": 160, "label": "0.1", "size": 18, "tone": "blue"}, {"id": "z1b", "type": "text", "x": 575, "y": 160, "label": "2.0", "size": 18, "tone": "blue"}, {"id": "z2a", "type": "text", "x": 510, "y": 190, "label": "0.2", "size": 18, "tone": "blue"}, {"id": "z2b", "type": "text", "x": 575, "y": 190, "label": "2.0", "size": 18, "tone": "blue"}, {"id": "z3a", "type": "text", "x": 510, "y": 220, "label": "0.4", "size": 18}, {"id": "z3b", "type": "text", "x": 575, "y": 220, "label": "0.0", "size": 18}, {"id": "z4a", "type": "text", "x": 510, "y": 250, "label": "0.5", "size": 18, "tone": "red"}, {"id": "z4b", "type": "text", "x": 575, "y": 250, "label": "−6648.513", "size": 18, "tone": "red"}, {"id": "info1", "type": "text", "x": 24, "y": 28, "label": "0.1, 0.2: reach 2 · 0.05: still slow", "size": 20}, {"id": "info2", "type": "text", "x": 24, "y": 60, "label": "0.4: bounces in place · 0.5: diverges", "size": 20, "tone": "red"}], "note": "Compare after 20 steps. 0.1 and 0.2 reach 2; 0.05 is still at 1.994. 0.4 is stuck at 0.0, and 0.5 has run off to −6648.513. ==The learning rate decides between converging and diverging.=="}]}
```
:::

The red dot is where we are, gray dots are where we've been, and the curve is the loss for each w. The short blue line is the slope at that spot; the blue arrow is the step just taken. The table on the right collects w and the loss at each step.

Here's the same process in code. Numbers are rounded to 5 decimal places (3 in the lower lines).

```python
xs, ys = [1, 2], [2, 4]          # two data points; the true rule is y = 2x

def loss(w):                     # mean squared error
    return sum((w * x - y) ** 2 for x, y in zip(xs, ys)) / len(xs)

def grad(w):                     # derivative of the loss with respect to w
    return sum(2 * x * (w * x - y) for x, y in zip(xs, ys)) / len(xs)

def descend(lr, steps, w=0.0):
    history = [w]
    for _ in range(steps):
        w = w - lr * grad(w)     # one step against the slope
        history.append(w)
    return history

for t, w in enumerate(descend(0.1, 5)):
    print(t, "w =", round(w, 5), "loss =", round(loss(w), 5), "slope =", round(grad(w), 5))

for lr in [0.05, 0.1, 0.2, 0.4, 0.5]:
    h = descend(lr, 20)
    print(f"rate {lr}: first four {[round(v, 3) for v in h[:4]]} → after 20 {round(h[-1], 3)}")
```

Output

```text
0 w = 0.0 loss = 10.0 slope = -10.0
1 w = 1.0 loss = 2.5 slope = -5.0
2 w = 1.5 loss = 0.625 slope = -2.5
3 w = 1.75 loss = 0.15625 slope = -1.25
4 w = 1.875 loss = 0.03906 slope = -0.625
5 w = 1.9375 loss = 0.00977 slope = -0.3125
rate 0.05: first four [0.0, 0.5, 0.875, 1.156] → after 20 1.994
rate 0.1: first four [0.0, 1.0, 1.5, 1.75] → after 20 2.0
rate 0.2: first four [0.0, 2.0, 2.0, 2.0] → after 20 2.0
rate 0.4: first four [0.0, 4.0, 0.0, 4.0] → after 20 0.0
rate 0.5: first four [0.0, 5.0, -2.5, 8.75] → after 20 -6648.513
```

A learning rate of 0.2 lands on 2 in a single step. It happens to be the perfect size for this particular loss; the reason is just below.

## Why it works

1. **What the slope means**: move w by a tiny amount h and the loss changes by about "slope × h".
2. **Why the minus sign**: choose h = "−learning rate × slope" and the change is about "−learning rate × slope²". A square is never negative, so with a small enough step the loss goes down.
3. **What happens in this example**: the slope is 5 × (w − 2), so after one step the distance left (2 − w) is multiplied by (1 − 5 × learning rate). With 0.1 that's 0.5; with 0.2 it's 0 (arrive at once); with 0.4 it's −1 (bounce); with 0.5 it's −1.5 (diverge). So for this loss, the learning rate must be above 0 and below 0.4 to converge.
4. **How curved the loss is**: the 5 here measures how sharply the loss curve bends (its second derivative). The sharper the bend, the faster the slope changes, and the easier it is to overshoot with the same learning rate.
5. **Steps shrink on their own**: the slope is large far away and small nearby. So even with a fixed learning rate, the steps get smaller near the answer (picture (e)).
6. **Why square the error**: + and − errors don't cancel, and the square is smooth everywhere. The absolute value has a kink at 0, where its slope isn't defined.

::: why
Keep just two things, "against the slope" and "small", and the loss goes down. How small is small enough depends on how sharply the curve bends, and that's what makes the learning rate hard to pick.
:::

## Where it breaks

- **A learning rate that's too big** bounces or diverges. Keep running with 0.5 and w becomes inf (infinity) at step 1,745, then NaN (not a number) at the next step. Python and Node.js both hit it at the same step.
- **One that's too small** takes forever. With 0.05, w is still 1.994 after 20 steps. Every step costs computation.
- **Losses with many valleys**: this example is a single bowl (a convex function). Neural network losses are not. Depending on where you start, the slope can hit 0 in another valley (a local minimum) or on a flat pass (a saddle point), and the walk stops there.
- **Parameters with different curvature**: one learning rate can make one direction diverge while another crawls. That's why the Transformer paper used Adam, an optimizer that sizes each parameter's step separately, plus a schedule that raises the learning rate slowly at first (§5.3).
- **Mini-batch noise**: a slope measured on part of the data differs a little from the full slope. Steps wobble, but each one is far cheaper.

## Compared with

:::: compare
::: col
**Binary search**

- Signal: "bigger / smaller than the answer" (yes or no)
- Rule: throw away half the range
- Needs: values that only grow in one direction (monotonic)
- Size: usually one number
:::
::: col
**Gradient descent**

- Signal: the sign and size of the slope
- Rule: w ← w − learning rate × slope
- Needs: a differentiable loss and a sensible learning rate
- Size: billions of numbers at once
:::
::::

In real neural network training nobody writes `grad` by hand. Backpropagation computes the slope for every parameter automatically. In the PyTorch library, the single line `loss.backward()` does that job.

::: fold
**If you know JavaScript**

Same shape. The loop is a single `for` line.

```js
const xs = [1, 2], ys = [2, 4];
const grad = (w) => xs.reduce((s, x, i) => s + 2 * x * (w * x - ys[i]), 0) / xs.length;

let w = 0;
for (let t = 0; t < 20; t++) w -= 0.1 * grad(w);   // 20 steps at learning rate 0.1
console.log(w, Math.round(w * 1000) / 1000);
```

Output

```text
1.9999980926513672 2
```

The value is exactly the same as in Python. Only the printing differs: Python prints the result of `round(w, 3)` as 2.0, while JavaScript prints a number with nothing after the decimal point as 2. JavaScript has no rounding function that takes a number of places, so the code multiplies by 1000 and divides back.
:::

## Check yourself

::: check
At learning rate 0.1, why is the distance left (2 − w) halved every step? Explain it with the slope formula.

The slope is 5 × (w − 2), so the new w − 2 = (w − 2) − 0.1 × 5 × (w − 2) = 0.5 × (w − 2). The distance left is multiplied by 0.5 every time.
:::

::: check
With learning rate 0.3, what are the first four values? Does it converge?

The distance left is multiplied by 1 − 5 × 0.3 = −0.5, so w goes 0 → 3 → 1.5 → 2.25. It overshoots back and forth, but the swing halves every time, so it converges.
:::

::: check
Rewrite `grad` without looking. Why is the derivative of (w·x − y)² with respect to w equal to 2·x·(w·x − y)?

Differentiate the outer square to get 2·(w·x − y), then multiply by the derivative of the inside, w·x − y, with respect to w, which is x (the chain rule). Do it for each point and average.
:::

::: check
Describe in words a place where the slope is 0 but the loss is not at its smallest.

A flat pass between ridges (a saddle point), or the floor of a shallow valley when a deeper valley exists elsewhere (a local minimum). A rule that only looks at the slope stops right there.
:::
