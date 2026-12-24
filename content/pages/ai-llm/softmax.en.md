---
{
  "title": "Softmax and probability",
  "summary": "Turn a list of scores of any size into probabilities that add up to 1, keeping their order."
}
---
## Why bother?

A model scores the next token as A 2.0, B 1.0, C 0.1. So what is the chance it's A?

A neural network's last layer gives each candidate a score. Scores can be negative or huge, and they add up to anything. What we want is a **probability**: everything at least 0 and the total exactly 1. Only then can we say "66% chance of A", draw a token with those odds, and measure how wrong we were.

Softmax turns scores into probabilities that meet those conditions while keeping their order. Attention uses the same function to make its weights, "how much to look at each token".

## Names first

- **Logit**: a score before softmax. It has no fixed range.
- **Exponential function exp**: raising the constant e (about 2.718) to a power. Like exp(2) = e × e ≈ 7.389, whatever goes in, a positive number comes out.
- **Softmax**: replace each score z with exp(z), then divide each by the sum of them all.
- **Probability distribution**: a list of numbers, each at least 0, adding up to 1.
- **Temperature**: a number the scores are divided by before softmax. Below 1 the distribution gets sharper; above 1 it gets flatter.
- **Cross-entropy loss**: −log p, where p is the probability given to the right answer. The more probability on the answer, the closer to 0.
- **argmax**: the position of the largest value. Softmax is a "soft" version of it, hence the name.

Think of an election: logits are each candidate's popularity score, and softmax is the rule that turns them into vote shares. The shares always add up to 100%, and the popularity order stays the same.

## Step by step

All we have at first are the logits z = [2.0, 1.0, 0.1] for tokens A, B, C. They add up to 3.1, so they aren't probabilities. The rule has two steps: **take exp of each, then divide by their sum.**

::: sketch
```json
{"caption": "Logits [2.0, 1.0, 0.1] become probabilities through exp and a division, then temperature and loss", "kind": "frames", "width": 720, "height": 400, "frames": [{"title": "logits", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "① logits z (scores)", "size": 22}, {"id": "nm0", "type": "text", "x": 30, "y": 118, "label": "A", "size": 22}, {"id": "nm1", "type": "text", "x": 30, "y": 178, "label": "B", "size": 22}, {"id": "nm2", "type": "text", "x": 30, "y": 238, "label": "C", "size": 22}, {"id": "base", "type": "line", "x": 80, "y": 88, "x2": 80, "y2": 268, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 300.0, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 390.0, "y": 118, "label": "2.0", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 150.0, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 240.0, "y": 178, "label": "1.0", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 15.0, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 105.0, "y": 238, "label": "0.1", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "sum = 3.1 → not probabilities", "size": 20}], "note": "The model's scores (logits) are **[2.0, 1.0, 0.1]**. They add up to 3.1 and could just as well be negative, so ==they are not probabilities yet==.", "guess": {"ask": "After exp, what happens to the order of A, B, C?", "choices": ["unchanged", "reversed", "shuffled"], "answer": ["unchanged"]}}, {"title": "exp", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "② exp(z)", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 399.0, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 489.0, "y": 118, "label": "7.389", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 146.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 236.8, "y": 178, "label": "2.718", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 59.7, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 149.7, "y": 238, "label": "1.105", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "sum = 11.213", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "all positive, same order", "size": 20}], "note": "Take exp of each: exp(2.0) ≈ **7.389**, exp(1.0) ≈ 2.718, exp(0.1) ≈ 1.105. All positive, same order, and bigger scores pull further ahead.", "guess": {"ask": "After dividing by the sum, A's probability is?", "choices": ["0.5", "0.659", "0.739"], "answer": ["0.659"]}}, {"title": "divide by the sum", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "③ exp(z) ÷ sum = probabilities", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 276.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 366.8, "y": 118, "label": "0.659", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 101.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 191.8, "y": 178, "label": "0.242", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 41.4, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 131.4, "y": 238, "label": "0.099", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "sum = 1", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "A 66% · B 24% · C 10%", "size": 20}], "note": "Divide by the sum 11.213 and you get **[0.659, 0.242, 0.099]**. All at least 0 and ==adding up to 1==: probabilities. A's bar is still the longest, as with the logits.", "guess": {"ask": "Add 100 to every logit. The probabilities?", "choices": ["unchanged", "A grows", "flatter"], "answer": ["unchanged"]}}, {"title": "all +100", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "④ add 100 to every logit", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 276.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 366.8, "y": 118, "label": "0.659", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 101.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 191.8, "y": 178, "label": "0.242", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 41.4, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 131.4, "y": 238, "label": "0.099", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "z = [102.0, 101.0, 100.1]", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "probabilities unchanged", "size": 20}], "note": "Add 100 to every logit, [102.0, 101.0, 100.1], and the probabilities are **exactly the same**. Softmax looks ==only at the gaps== between scores."}, {"title": "temperature 0.5", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑤ temperature 0.5: z ÷ 0.5", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 362.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 452.8, "y": 118, "label": "0.864", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 49.1, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 139.1, "y": 178, "label": "0.117", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 8.1, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 98.1, "y": 238, "label": "0.019", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "z ÷ 0.5 = [4.0, 2.0, 0.2]", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "gaps doubled → leans to A", "size": 20}], "note": "Divide by temperature 0.5 and the gaps double. A jumps to **0.864** and C shrinks to 0.019: a ==sharper distribution==.", "guess": {"ask": "At temperature 2.0, A's probability is?", "choices": ["0.502", "0.659", "0.864"], "answer": ["0.502"]}}, {"title": "temperature 2.0", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑥ temperature 2.0: z ÷ 2", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 210.7, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 300.7, "y": 118, "label": "0.502", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 127.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 217.8, "y": 178, "label": "0.304", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 81.5, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 171.5, "y": 238, "label": "0.194", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "z ÷ 2 = [1.0, 0.5, 0.05]", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "gaps halved → flatter", "size": 20}], "note": "Divide by temperature 2.0 and the gaps halve. A is **0.502**, C is 0.194: ==flatter==. That is why raising the temperature in sampling gives less obvious tokens."}, {"title": "loss", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑦ loss −log p (temperature 1)", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 276.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 366.8, "y": 118, "label": "0.659", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 101.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 191.8, "y": 178, "label": "0.242", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 41.4, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 131.4, "y": 238, "label": "0.099", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "answer A: −log 0.659 = 0.417", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "answer C: −log 0.099 = 2.317", "size": 20}], "note": "If the answer is A, the loss is −log 0.659 = **0.417**; if it is C, −log 0.099 = **2.317**. The smaller the probability given to the answer, ==the bigger the loss==.", "guess": {"ask": "With answer A, the sign of A's slope is?", "choices": ["−", "0", "+"], "answer": ["−"]}}, {"title": "slope", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑧ slope of the loss = p − answer(A)", "size": 22}, {"id": "base", "type": "line", "x": 320, "y": 88, "x2": 320, "y2": 268, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 176.8, "y": 99.0, "w": 143.2, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 77.5, "y": 118, "label": "−0.341", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 320, "y": 159.0, "w": 101.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 431.8, "y": 178, "label": "0.242", "size": 20}, {"id": "bar2", "type": "box", "x": 320, "y": 219.0, "w": 41.4, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 371.4, "y": 238, "label": "0.099", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "A: push up · B, C: push down", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "the three add up to 0", "size": 20}], "note": "With answer A, the slope of the loss with respect to the logits is ==probability − answer==: [−0.341, 0.242, 0.099]. A is negative, so push its score up; B and C go down by their own probabilities."}]}
```
:::

Each bar's length is that slot's value. The scale changes from stage to stage, so the title at the top says what the bars show. Red bars just changed.

```python
import math

def softmax(z):
    m = max(z)                                  # subtracting the max doesn't change the result
    e = [math.exp(v - m) for v in z]
    s = sum(e)
    return [v / s for v in e]

z = [2.0, 1.0, 0.1]                             # logits: scores for tokens A, B, C
e = [math.exp(v) for v in z]
print("exp:", [round(v, 3) for v in e], "sum:", round(sum(e), 3))
print("softmax:", [round(p, 3) for p in softmax(z)])
print("all +100:", [round(p, 3) for p in softmax([v + 100 for v in z])])
for T in [0.5, 2.0]:
    print(f"temperature {T}:", [round(p, 3) for p in softmax([v / T for v in z])])
print("loss -log p if the answer is A:", round(-math.log(softmax(z)[0]), 3))
print("loss -log p if the answer is C:", round(-math.log(softmax(z)[2]), 3))
print("slope of the loss, p - answer(A):", [round(p - y, 3) for p, y in zip(softmax(z), [1, 0, 0])])
try:
    math.exp(1000)
except OverflowError as err:
    print("math.exp(1000):", err)
print("max subtracted [1000, 999]:", [round(p, 3) for p in softmax([1000.0, 999.0])])
```

Output

```text
exp: [7.389, 2.718, 1.105] sum: 11.213
softmax: [0.659, 0.242, 0.099]
all +100: [0.659, 0.242, 0.099]
temperature 0.5: [0.864, 0.117, 0.019]
temperature 2.0: [0.502, 0.304, 0.194]
loss -log p if the answer is A: 0.417
loss -log p if the answer is C: 2.317
slope of the loss, p - answer(A): [-0.341, 0.242, 0.099]
math.exp(1000): math range error
max subtracted [1000, 999]: [0.731, 0.269]
```

The probabilities are [0.659, 0.242, 0.099]. If the answer is A the loss is 0.417; if it is C, a much larger 2.317.

## Why it works

1. **Why exp**: it makes any real number positive, and keeps the order, bigger scores giving bigger values.
2. **Why divide by the sum**: it scales the total to 1, which makes them probabilities.
3. **Only the gaps matter**: adding 100 to every score changed nothing. exp(z + c) = exp(z) × exp(c), so exp(c) cancels top and bottom. That is why subtracting the max is allowed.
4. **Temperature**: dividing by 0.5 doubles the gaps and leans harder on A (0.864); dividing by 2 halves them and flattens things (0.502).
5. **Why it pairs with cross-entropy**: the slope of −log(softmax) with respect to the logits is simply "probability − answer (1 only in the answer's slot)". That is the [−0.341, 0.242, 0.099] above: raise the answer's score, lower the others by their own probabilities. A numerical check gives the same values.

## Where it breaks

- **Overflow**: in Python, `math.exp(1000)` raises an error. The largest floating-point number is about 1.8 × 10³⁰⁸, so exp of anything above about 709.78 can't be stored. Subtract the max first and the biggest slot becomes exp(0) = 1, so nothing overflows.
- **Saturation**: when the scores are far apart, the result is close to [1, 0, 0]. Then nudging a score barely changes the output, so the slope is near 0. That is why the Transformer paper divides attention scores by √d_k, the square root of the key length d_k (§3.2.1).
- **−∞**: exp(−∞) = 0, so that slot's probability is exactly 0. If every slot is −∞, you get 0 ÷ 0 and no value at all.
- **Reading it as probability**: the numbers add up to 1, nothing more. An answer the model gives 0.9 is not guaranteed to be right 90% of the time.

## Compared with

:::: compare
::: col
**Sigmoid**

Squeezes one score into the range 0 to 1. Used for a single yes/no decision.
:::
::: col
**Softmax**

Several scores share a total probability of 1. With just two candidates, the first one's probability is 1 ÷ (1 + exp(z2 − z1)): the sigmoid of the gap between the two scores.
:::
::::

::: fold
**If you know JavaScript**

Make the same mistake and Python errors at once, while JavaScript quietly returns `Infinity` and then turns the division into `NaN` (not a number).

```javascript
const e = Math.exp(1000);
console.log(e, e / (e + Math.exp(999)));
```

Output

```text
Infinity NaN
```

No error means you find it later. So in JavaScript too, subtract the max first.
:::

## Check yourself

::: check
What is the softmax of the logits [3, 3, 3]? Does [103, 103, 103] change it?

Both give 1/3 each. Adding the same number to every slot leaves the gaps alone, so the result is the same.
:::

::: check
In one sentence, why doesn't the max-subtracted version overflow?

After subtracting, the largest input is 0, so every exp is at most 1 and the sum is at most the number of slots.
:::

::: check
With answer A, the slope of the loss in B's slot is +0.242. What does that mean?

Raising B's score would raise the loss. Gradient descent moves against the slope, so it lowers B's score in proportion to 0.242.
:::
