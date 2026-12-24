---
{
  "title": "Sampling: temperature, top-k, top-p (nucleus)",
  "summary": "Sharpen or flatten the next-token distribution with temperature, cut its tail with top-k or top-p, then draw one token at random."
}
---
## Why bother?

Ask a chatbot the same question twice and you may get two different answers. Why?

In autoregressive generation, if you always pick the most probable token, the same input always gives the same answer. As Holtzman et al. (2019) report, the text also tends to turn bland and repeat itself. If instead you draw from the whole distribution, very unlikely, off-the-wall tokens get picked now and then and the sentence falls apart.

Sampling rules steer between the two. **Temperature** sharpens or flattens the distribution, **top-k** or **top-p** cuts off the implausible tail, and then one token is drawn at random from what's left.

## Names first

- **Sampling**: drawing one token at random from the next-token probability distribution the model gives.
- **Logit**: the score before softmax. The bigger it is, the more plausible that token.
- **Greedy decoding**: no randomness; always pick the most probable token.
- **Temperature (T)**: divide the logits by T, then apply softmax. T below 1 makes the distribution sharper; above 1, flatter.
- **Top-k sampling**: keep only the k most probable tokens, set the rest to 0, and rescale so what's left adds up to 1. The rescaling is called renormalization.
- **Top-p sampling (nucleus sampling)**: add probabilities from the biggest down and keep **the smallest set** whose total reaches p (Holtzman et al. §3.1). How many tokens survive depends on the shape of the distribution each time.
- **Seed**: the starting value of a random number generator. The same seed gives the same "random" sequence.

Think of a lottery drum: temperature is the knob that decides how many extra tickets the popular candidates get. Top-k and top-p are rules for taking hopeless candidates' tickets out before the draw.

## Step by step

We start with just the logits of four tokens (A, B, C, D): [2.0, 1.0, 0.5, −1.0]. We apply three temperatures, top-k = 2 and top-p = 0.9 in turn, and at the end fix a seed and actually draw.

::: sketch
```json
{"caption": "From logits [2.0, 1.0, 0.5, −1.0] through temperature, top-k and top-p to a draw with seed 0", "kind": "frames", "width": 760, "height": 460, "frames": [{"title": "logits", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "① logits (scores)", "size": 22}, {"id": "nm0", "type": "text", "x": 30, "y": 96, "label": "A", "size": 22}, {"id": "nm1", "type": "text", "x": 30, "y": 150, "label": "B", "size": 22}, {"id": "nm2", "type": "text", "x": 30, "y": 204, "label": "C", "size": 22}, {"id": "nm3", "type": "text", "x": 30, "y": 258, "label": "D", "size": 22}, {"id": "base", "type": "line", "x": 200, "y": 70, "x2": 200, "y2": 284, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 200, "y": 78.0, "w": 200.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 410.0, "y": 96, "label": "2.0", "size": 20}, {"id": "bar1", "type": "box", "x": 200, "y": 132.0, "w": 100.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 310.0, "y": 150, "label": "1.0", "size": 20}, {"id": "bar2", "type": "box", "x": 200, "y": 186.0, "w": 50.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 260.0, "y": 204, "label": "0.5", "size": 20}, {"id": "bar3", "type": "box", "x": 100.0, "y": 240.0, "w": 100.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 210, "y": 258, "label": "−1.0", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "some are negative, and they don't add up to 1", "size": 19}], "note": "The logits of tokens A, B, C, D are **[2.0, 1.0, 0.5, −1.0]**. D is negative, so its bar points left. These are not probabilities yet."}, {"title": "temperature 1", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "② temperature 1: softmax", "size": 22}, {"id": "base", "type": "line", "x": 100, "y": 70, "x2": 100, "y2": 284, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 268.2, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 378.2, "y": 96, "label": "0.609", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 98.7, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 208.7, "y": 150, "label": "0.224", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 59.8, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 169.8, "y": 204, "label": "0.136", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 13.4, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 123.4, "y": 258, "label": "0.030", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "greedy always picks A", "size": 19}], "note": "Softmax turns them into **[0.609, 0.224, 0.136, 0.030]**. ==Greedy selection==, which always takes the biggest, gives A every time.", "guess": {"ask": "At temperature 0.5, A's probability is?", "choices": ["0.434", "0.609", "0.842"], "answer": ["0.842"]}}, {"title": "temperature 0.5", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "③ temperature 0.5: logits ÷ 0.5", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 370.5, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 480.5, "y": 96, "label": "0.842", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 50.1, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 160.1, "y": 150, "label": "0.114", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 18.4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 128.4, "y": 204, "label": "0.042", "tone": "red", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 114, "y": 258, "label": "0.002", "tone": "red", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "gaps doubled → leans to A", "size": 19}], "note": "Divide the logits by 0.5 and the gaps double. A grows to **0.842** and D shrinks to 0.002. The distribution is ==sharper==."}, {"title": "temperature 2.0", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "④ temperature 2.0: logits ÷ 2", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 191.1, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 301.1, "y": 96, "label": "0.434", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 115.9, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 225.9, "y": 150, "label": "0.263", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 90.3, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 200.3, "y": 204, "label": "0.205", "tone": "red", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 42.6, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 152.6, "y": 258, "label": "0.097", "tone": "red", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "gaps halved → flatter", "size": 19}], "note": "Divide by 2 and the gaps halve. A is **0.434** and D is 0.097: ==flatter==. Less obvious tokens come up more often.", "guess": {"ask": "Which tokens does top-k = 2 keep?", "choices": ["A only", "A, B", "A, B, C"], "answer": ["A, B"]}}, {"title": "top-k", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑤ top-k = 2 (from temperature 1)", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 321.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 431.7, "y": 96, "label": "0.731", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 118.3, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 228.3, "y": 150, "label": "0.269", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 4, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 114, "y": 204, "label": "0.000", "tone": "gray", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 4, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 114, "y": 258, "label": "0.000", "tone": "gray", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "keep the top 2 and rescale", "size": 19}], "note": "top-k = 2 keeps the two biggest (A, B) and sets C and D to 0. Rescaling the two in their 0.609 : 0.224 ratio gives **[0.731, 0.269]**.", "guess": {"ask": "Which tokens does top-p = 0.9 keep?", "choices": ["A, B", "A, B, C", "all"], "answer": ["A, B, C"]}}, {"title": "top-p", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑥ top-p = 0.9 (from temperature 1)", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 276.6, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 386.6, "y": 96, "label": "0.629", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 101.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 211.7, "y": 150, "label": "0.231", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 61.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 171.7, "y": 204, "label": "0.140", "tone": "red", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "keep tokens until the total reaches 0.9", "size": 19}, {"id": "run0", "type": "text", "x": 560, "y": 96, "label": "total 0.609", "size": 19}, {"id": "run1", "type": "text", "x": 560, "y": 150, "label": "total 0.834", "size": 19}, {"id": "run2", "type": "text", "x": 560, "y": 204, "label": "total 0.970", "tone": "red", "size": 19}], "note": "top-p = 0.9 adds from the biggest down. Up to A is 0.609, up to B 0.834, ==still below 0.9==; with C it reaches **0.970** and stops. Drop only D and rescale: [0.629, 0.231, 0.140].", "guess": {"ask": "If u = 0.844, which token is drawn?", "choices": ["A", "B", "C"], "answer": ["B"]}}, {"title": "one draw", "remove": ["run0", "run1", "run2"], "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑦ one draw with seed 0", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 276.6, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 386.6, "y": 96, "label": "0.629", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 61.7, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 171.7, "y": 204, "label": "0.140", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "u lands in B's stretch", "size": 19}, {"id": "st0", "type": "box", "x": 100.0, "y": 336, "w": 377.1, "h": 34, "label": "A", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "st1", "type": "box", "x": 477.1, "y": 336, "w": 138.7, "h": 34, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "st2", "type": "box", "x": 615.9, "y": 336, "w": 84.1, "h": 34, "label": "C", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s0", "type": "text", "x": 94, "y": 388, "label": "0", "size": 18}, {"id": "s1", "type": "text", "x": 694, "y": 388, "label": "1", "size": 18}, {"id": "ua", "type": "arrow", "x": 606.7, "y": 306, "x2": 606.7, "y2": 334, "tone": "red"}, {"id": "ul", "type": "text", "x": 456.7, "y": 296, "label": "u = 0.844", "tone": "red", "size": 19}], "note": "Now we really draw. Split a 0–1 strip by the probabilities and pick the stretch where seed 0's random number u = **0.844** lands. u is between 0.629 and 0.860, so **B** is drawn. A token doesn't have to be first to be picked."}, {"title": "1000 draws", "remove": ["st0", "st1", "st2", "s0", "s1", "ua", "ul"], "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑧ 1000 more draws, same generator", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 275.4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 385.4, "y": 96, "label": "626 (expected 629)", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 102.1, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 212.1, "y": 150, "label": "232 (expected 231)", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 62.5, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 172.5, "y": 204, "label": "142 (expected 140)", "tone": "red", "size": 20}, {"id": "val3", "type": "text", "x": 114, "y": 258, "label": "0 (expected 0)", "tone": "gray", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "many draws come close to the probabilities", "size": 19}], "note": "With the same generator, 1000 more draws give A 626, B 232, C 142, D 0. That is ==close to== the expected 629, 231, 140. With the same seed you get exactly these numbers every time."}]}
```
:::

Bar length is probability. Red marks cells that changed or survived in this step; gray marks cells cut away. The strip at the bottom splits 0–1 by the probabilities, and the red arrow is where the random number landed.

```python
import math, random
from collections import Counter

tokens = ["A", "B", "C", "D"]
logits = [2.0, 1.0, 0.5, -1.0]

def softmax(xs, T=1.0):
    exps = [math.exp(x / T) for x in xs]
    s = sum(exps)
    return [e / s for e in exps]

def show(name, probs):
    print(f"{name:10s}", " ".join(f"{t}:{p:.3f}" for t, p in zip(tokens, probs)))

for T in (0.5, 1.0, 2.0):
    show(f"T={T}", softmax(logits, T))

p = softmax(logits)
order = sorted(range(len(p)), key=lambda i: -p[i])        # biggest first
print("greedy:", tokens[order[0]])

keep = order[:2]                                          # top-k = 2
s = sum(p[i] for i in keep)
show("top-k=2", [p[i] / s if i in keep else 0.0 for i in range(len(p))])

acc, keep = 0.0, []                                       # top-p = 0.9
for i in order:
    keep.append(i)
    acc += p[i]
    if acc >= 0.9:
        break
s = sum(p[i] for i in keep)
top_p = [p[i] / s if i in keep else 0.0 for i in range(len(p))]
print("running total:", round(acc, 3), "kept:", [tokens[i] for i in keep])
show("top-p=0.9", top_p)

rng = random.Random(0)                                    # a fixed seed gives the same result every time
print("one draw:", rng.choices(tokens, weights=top_p)[0])
print("1000 draws:", sorted(Counter(rng.choices(tokens, weights=top_p, k=1000)).items()))
```

Output

```text
T=0.5      A:0.842 B:0.114 C:0.042 D:0.002
T=1.0      A:0.609 B:0.224 C:0.136 D:0.030
T=2.0      A:0.434 B:0.263 C:0.205 D:0.097
greedy: A
top-k=2    A:0.731 B:0.269 C:0.000 D:0.000
running total: 0.97 kept: ['A', 'B', 'C']
top-p=0.9  A:0.629 B:0.231 C:0.140 D:0.000
one draw: B
1000 draws: [('A', 626), ('B', 232), ('C', 142)]
```

At T = 0.5, A's share grew from 0.609 to 0.842. Top-k = 2 dropped C and D and rescaled A and B in their 0.609 : 0.224 ratio. For top-p = 0.9, the total through A and B, about 0.834, was still short of 0.9, so C went in too (total 0.97) and only D was dropped. One draw with seed 0 gave B, not the favorite A, and the counts over 1000 draws came close to the probabilities.

## Why it works

1. Softmax is proportional to exp(logit), so the ratio of two tokens' probabilities is exp(logit difference).
2. Dividing the logits by T turns that ratio into exp(logit difference ÷ T). Small T widens the gaps and the top token takes almost everything; large T narrows them and things even out. As T approaches 0 it becomes greedy selection.
3. Top-k fixes the count. So it keeps k tokens even when the distribution is piled on one token, and it can cut good candidates when the distribution is spread out.
4. Top-p cuts by "probability mass". It keeps few tokens when the distribution is sharp and many when it's flat. That's why Holtzman et al. proposed this "dynamic nucleus" instead of a fixed k.

## Where it breaks

- **T = 0**: you can't divide by 0, so implementations usually treat this case as greedy selection.
- **Top-k = 1 or a very small top-p**: only the top token survives, which is the same as greedy.
- **Order of application**: with temperature, top-k and top-p together, the result can depend on which is applied first. Check the order in your library's documentation.
- **Randomness**: even with the same settings, every draw can differ. To reproduce a result, fix the random seed as the code does.
- **Not a quality guarantee**: cutting the tail only reduces off-the-wall tokens; it doesn't make the content true.

## Check yourself

::: check
In the example above, which tokens survive if top-p is 0.8?

A alone (0.609) falls short of 0.8; adding B gives about 0.834, which reaches 0.8. Only A and B survive.
:::

::: check
Raising the temperature to 2.0 lifts D's probability from 0.030 to 0.097. Explain why using the logit gap.

The gap between A and D, 3.0, shrinks to 1.5 at T = 2, so the probability ratio exp(gap) drops from about 20 to about 4.5.
:::

::: check
Redo it without looking: in the top-p distribution [0.629, 0.231, 0.140], which token is drawn if the random number u is 0.844? Draw the 0–1 strip to answer.

The stretches are A from 0 to 0.629, B from 0.629 to 0.860 and C from 0.860 to 1. 0.844 is in B's stretch, so B is drawn.
:::
