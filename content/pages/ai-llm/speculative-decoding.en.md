---
{
  "title": "Speculative decoding (draft-then-verify)",
  "summary": "A small model guesses a few tokens, the big model checks them all in one run, and you get speed without changing the distribution."
}
---
## Why bother?

To make 100 tokens with a big model, you run it 100 times in a row; the first sentence of the Leviathan et al. (2023) abstract makes the same point. Yet each decoding step spends its time reading weights while compute sits idle. And easy tokens (particles, words that obviously follow) are guessed well even by a small model. Can that idle power be put to use?

**Speculative decoding** has a small model guess a few tokens first, and the big model verifies all of them **in a single run**. Thanks to a special acceptance rule, the result has **the same distribution** as sampling from the big model alone. The paper reports a 2–3× speedup on Google's large language model T5-XXL with identical outputs.

## Names first

- **Target model (M_p)**: the big model responsible for quality. It gives the next-token distribution p.
- **Draft model (M_q)**: the small model that guesses quickly. It gives the distribution q.
- **γ (gamma)**: how many tokens are guessed at once.
- **Acceptance rule**: a guessed token x is accepted with probability min(1, p(x)/q(x)). If rejected, a token is redrawn from norm(max(0, p − q)), where norm means dividing so the total is 1 (§2.3).
- **α (alpha)**: the average chance that one guess is accepted. The closer q is to p, the bigger it is.

Think of a junior who drafts several lines and a senior who reads them in one pass, approving lines from the top until the first wrong one. The senior rewrites that line, and the rest of the draft is thrown away.

## Step by step

One step of Algorithm 1: ① the draft model guesses γ tokens, one after another. ② The target model computes the distributions for the γ + 1 positions after the prefix plus guesses, **all at once**. ③ The acceptance rule is applied from the front; it stops at the first rejection, and that position is redrawn from the fixed-up distribution. ④ If every guess was accepted, one more token is drawn from the target's last distribution. So each step yields between 1 and γ + 1 tokens.

We start with a toy that has only the tokens a, b and c, and two different distributions p and q. Let's run two steps with γ = 3.

::: sketch
```json
{"caption": "Two steps in which the target model checks the draft model's 3 guesses in one run and accepts or rejects them", "kind": "frames", "width": 820, "height": 470, "frames": [{"title": "setup", "add": [{"id": "dh", "type": "text", "x": 24, "y": 40, "label": "token", "size": 18}, {"id": "dn0", "type": "text", "x": 24, "y": 72, "label": "p target", "size": 18}, {"id": "dv00", "type": "text", "x": 170, "y": 72, "label": "0.6", "size": 18}, {"id": "dv01", "type": "text", "x": 240, "y": 72, "label": "0.3", "size": 18}, {"id": "dv02", "type": "text", "x": 310, "y": 72, "label": "0.1", "size": 18}, {"id": "dn1", "type": "text", "x": 24, "y": 102, "label": "q draft", "size": 18}, {"id": "dv10", "type": "text", "x": 170, "y": 102, "label": "0.3", "size": 18}, {"id": "dv11", "type": "text", "x": 240, "y": 102, "label": "0.6", "size": 18}, {"id": "dv12", "type": "text", "x": 310, "y": 102, "label": "0.1", "size": 18}, {"id": "dn2", "type": "text", "x": 24, "y": 132, "label": "accept", "size": 18}, {"id": "dv20", "type": "text", "x": 170, "y": 132, "label": "1", "size": 18}, {"id": "dv21", "type": "text", "x": 240, "y": 132, "label": "0.5", "size": 18}, {"id": "dv22", "type": "text", "x": 310, "y": 132, "label": "1", "size": 18}, {"id": "dt0", "type": "text", "x": 170, "y": 40, "label": "a", "size": 18}, {"id": "dt1", "type": "text", "x": 240, "y": 40, "label": "b", "size": 18}, {"id": "dt2", "type": "text", "x": 310, "y": 40, "label": "c", "size": 18}, {"id": "hint", "type": "text", "x": 420, "y": 72, "label": "accept = min(1, p ÷ q)", "size": 18}, {"id": "hint2", "type": "text", "x": 420, "y": 102, "label": "b: q too high → half accepted", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "the draft guesses 3 tokens at a time (γ = 3)", "size": 19}], "note": "A toy with only the tokens a, b, c. The big target model's distribution p differs from the small draft model's q. A draft token x is accepted with probability ==min(1, p(x) ÷ q(x))==: 1 for a, **0.5** for b, 1 for c."}, {"title": "3 draft tokens", "remove": ["hint", "hint2"], "add": [{"id": "drl", "type": "text", "x": 24, "y": 206, "label": "draft", "size": 19}, {"id": "dr0", "type": "box", "x": 140, "y": 186, "w": 72, "h": 40, "label": "a", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "dr1", "type": "box", "x": 242, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "dr2", "type": "box", "x": 344, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "step 1: draft guesses a, b, b → target checks all in one run", "size": 19}], "note": "The draft model draws three tokens from q, one after another, guessing **a, b, b**. The target model computes all three positions ==in a single run==.", "guess": {"ask": "a is accepted with probability 1. With u = 0.479?", "choices": ["accepted", "rejected"], "answer": ["accepted"]}}, {"title": "check 1: a", "add": [{"id": "dn2", "type": "text", "x": 24, "y": 132, "label": "accept", "tone": "red", "size": 18}, {"id": "dv20", "type": "text", "x": 170, "y": 132, "label": "1", "tone": "red", "size": 18}, {"id": "dr0", "type": "box", "x": 140, "y": 186, "w": 72, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ul", "type": "text", "x": 140, "y": 246, "label": "u = 0.479", "tone": "red", "size": 18}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "a: 1.00 > u 0.479 → accepted", "tone": "blue", "size": 19}, {"id": "orl", "type": "text", "x": 24, "y": 352, "label": "output", "size": 19}, {"id": "o0", "type": "box", "x": 140, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "target runs: 1 · tokens: 1", "size": 19}], "note": "The first token, a, has acceptance probability 1, so whatever the random number (u = 0.479) it is **accepted**. a goes into the output."}, {"title": "check 2: b", "add": [{"id": "dv20", "type": "text", "x": 170, "y": 132, "label": "1", "size": 18}, {"id": "dv21", "type": "text", "x": 240, "y": 132, "label": "0.5", "tone": "red", "size": 18}, {"id": "dr1", "type": "box", "x": 242, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ul", "type": "text", "x": 242, "y": 246, "label": "u = 0.216", "tone": "red", "size": 18}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "b: 0.50 > u 0.216 → accepted", "tone": "blue", "size": 19}, {"id": "o0", "type": "box", "x": 140, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o1", "type": "box", "x": 206, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "target runs: 1 · tokens: 2", "size": 19}], "note": "The second token, b, is accepted with probability 0.5. u = **0.216** is below 0.5, so it is accepted.", "guess": {"ask": "b is accepted with probability 0.5. With u = 0.793?", "choices": ["accepted", "rejected"], "answer": ["rejected"]}}, {"title": "check 3: b", "add": [{"id": "dr2", "type": "box", "x": 344, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ul", "type": "text", "x": 344, "y": 246, "label": "u = 0.793", "tone": "red", "size": 18}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "b: 0.50 ≤ u 0.793 → rejected", "tone": "red", "size": 19}, {"id": "rs", "type": "text", "x": 420, "y": 302, "label": "max(0, p − q) = a 0.3 · b 0 · c 0 → a", "tone": "red", "size": 18}, {"id": "o1", "type": "box", "x": 206, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o2", "type": "box", "x": 272, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "target runs: 1 · tokens: 3", "tone": "red", "size": 19}], "note": "For the third b, u = **0.793** is 0.5 or more, so it is ==rejected==. The rest of the draft is dropped and a token is redrawn from the fixed-up distribution max(0, p − q). Only a keeps 0.3, so **a** comes out. Step 1 produced 3 tokens.", "guess": {"ask": "If all 3 draft tokens are accepted, how many tokens?", "choices": ["3", "4"], "answer": ["4"]}}, {"title": "step 2", "remove": ["ul"], "add": [{"id": "dn2", "type": "text", "x": 24, "y": 132, "label": "accept", "size": 18}, {"id": "dv21", "type": "text", "x": 240, "y": 132, "label": "0.5", "size": 18}, {"id": "dr0", "type": "box", "x": 140, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "dr2", "type": "box", "x": 344, "y": 186, "w": 72, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "u = 0.003, 0.371, 0.585: all accepted", "tone": "blue", "size": 18}, {"id": "rs", "type": "text", "x": 420, "y": 302, "label": "bonus: one more from p → a", "tone": "red", "size": 18}, {"id": "o2", "type": "box", "x": 272, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o3", "type": "box", "x": 338, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o4", "type": "box", "x": 404, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o6", "type": "box", "x": 536, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "target runs: 2 · tokens: 7", "tone": "red", "size": 19}], "note": "Step 2's draft is b, b, a. All three are accepted, so ==one bonus token== is drawn from p for the next position, which the target already computed. This time we got **4**."}, {"title": "summary", "remove": ["drl", "dr0", "dr1", "dr2", "vd", "rs"], "add": [{"id": "o3", "type": "box", "x": 338, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o4", "type": "box", "x": 404, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o6", "type": "box", "x": 536, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 206, "label": "α = Σ min(p, q) = 0.3 + 0.3 + 0.1 = 0.7", "size": 19}, {"id": "s2", "type": "text", "x": 24, "y": 246, "label": "γ = 3: on average (1 − α⁴) ÷ (1 − α) = 2.53 per run", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "plain decoding would need 7 target runs for 7 tokens", "size": 19}], "note": "Two runs of the target model made **7 tokens**. The chance a draft token is accepted is α = 0.7, and the paper's Eq. (1) gives, for γ = 3, **2.53** tokens per run on average."}]}
```
:::

Yellow is a draft token not yet checked, blue an accepted token, and red a token being checked now, rejected, or newly drawn.

```python
import random

p = {"a": 0.6, "b": 0.3, "c": 0.1}      # big (target) model's distribution
q = {"a": 0.3, "b": 0.6, "c": 0.1}      # small (draft) model's distribution
tokens = list(p)

def pick(rng, dist):
    return rng.choices(tokens, weights=[dist[t] for t in tokens])[0]

def one_step(rng, gamma=3):
    draft = [pick(rng, q) for _ in range(gamma)]          # 1. the draft guesses gamma tokens
    print("draft", draft)
    out = []
    for x in draft:                                       # 3. check them from the front
        keep = min(1, p[x] / q[x])
        u = rng.random()
        if u < keep:
            print(f"  {x}: accept prob {keep:.2f}, u={u:.3f} -> accepted")
            out.append(x)
            continue
        residual = {t: max(0, p[t] - q[t]) for t in tokens}
        fix = pick(rng, residual)                         # rejected: redraw from the fixed-up distribution, stop
        print(f"  {x}: accept prob {keep:.2f}, u={u:.3f} -> rejected, redrawn as {fix}")
        return out + [fix]
    bonus = pick(rng, p)                                  # 4. all accepted: one more from the target
    print(f"  all accepted, bonus {bonus}")
    return out + [bonus]

rng = random.Random(21)
made = []
for step in (1, 2):                                       # 2. the target model runs once per step
    made += one_step(rng)
    print(f"tokens after step {step}: {made}")
```

Output

```text
draft ['a', 'b', 'b']
  a: accept prob 1.00, u=0.479 -> accepted
  b: accept prob 0.50, u=0.216 -> accepted
  b: accept prob 0.50, u=0.793 -> rejected, redrawn as a
tokens after step 1: ['a', 'b', 'a']
draft ['b', 'b', 'a']
  b: accept prob 0.50, u=0.003 -> accepted
  b: accept prob 0.50, u=0.371 -> accepted
  a: accept prob 1.00, u=0.585 -> accepted
  all accepted, bonus a
tokens after step 2: ['a', 'b', 'a', 'b', 'b', 'a', 'a']
```

In this toy, p and q stay the same whatever came before. In a real model the distributions change at every position, but the rule is the same.

## Why it works

Let's check exactly, with the same p and q, that the rule leaves the distribution unchanged. Using fractions (Fraction) avoids rounding error.

```python
from fractions import Fraction as F

p = {"a": F(6, 10), "b": F(3, 10), "c": F(1, 10)}   # big (target) model
q = {"a": F(3, 10), "b": F(6, 10), "c": F(1, 10)}   # small (draft) model

accept = {x: min(F(1), p[x] / q[x]) for x in p}
reject_total = sum(q[x] * (1 - accept[x]) for x in p)
residual = {x: max(F(0), p[x] - q[x]) for x in p}
z = sum(residual.values())
final = {x: q[x] * accept[x] + reject_total * residual[x] / z for x in p}
print("accept prob   :", {x: str(v) for x, v in accept.items()})
print("final dist    :", {x: str(v) for x, v in final.items()}, "== p ?", final == p)
alpha = sum(q[x] * accept[x] for x in p)
print("chance a draft token is accepted, alpha =", alpha)

for a in (0.6, 0.8):
    print(a, [round((1 - a ** (g + 1)) / (1 - a), 2) for g in (1, 3, 5)])
```

Output

```text
accept prob   : {'a': '1', 'b': '1/2', 'c': '1'}
final dist    : {'a': '3/5', 'b': '3/10', 'c': '1/10'} == p ? True
chance a draft token is accepted, alpha = 7/10
0.6 [1.6, 2.18, 2.38]
0.8 [1.8, 2.95, 3.69]
```

1. The draft proposes b too often (q = 0.6 > p = 0.3), so b is accepted only half the time.
2. The rejected probability, 0.3, is handed to a, where p is bigger than q. max(0, p − q) is exactly "the missing share".
3. The final distribution comes out exactly equal to p, indistinguishable from sampling the big model directly.
4. The last two lines are the paper's Eq. (1): the expected tokens per target run, (1 − α^(γ+1)) / (1 − α). With α = 0.8 and γ = 5, each run yields 3.69 tokens on average. The formula rests on a simplifying assumption that acceptance is independent and equally likely at every position (§3.1).

## Where it breaks

- **When it speeds up**: the draft model must be cheap enough and α high enough. With a low α, most guesses are thrown away and only the draft work grows.
- **Total compute goes up**: discarded guesses are computed too, so total operations increase. It pays off only when memory is the bottleneck and compute is left over. The vLLM docs likewise describe it for reducing inter-token latency in memory-bound workloads at medium to low request rates (QPS).
- **How far the distribution is preserved**: the vLLM docs say that with the standard rejection sampler, speculative decoding is theoretically lossless up to the hardware's numerical precision, and floating-point error can shift the output distribution very slightly. They note separately that a method that deliberately loosens verification (FLy) does not preserve the distribution.
- **There are many methods (docs as of 2026-12-21)**: besides a separate draft model, vLLM supports model-based methods such as EAGLE, MTP (multi-token prediction), n-gram guessing that looks up earlier word sequences, suffix decoding and more. Chen et al. (2023) call the same idea "speculative sampling" and report 2–2.5× speedups on Chinchilla 70B.

## Check yourself

::: check
Show by calculation why α, the chance a draft token is accepted, is 7/10 in the example.

Σ q(x) · min(1, p(x)/q(x)) = Σ min(q(x), p(x)) = 0.3 + 0.3 + 0.1 = 0.7.
:::

::: check
Why does the big model take about as long to verify 5 guesses at once as to make 1 token?

Decoding time is mostly spent reading weights, and computing 6 token positions still reads the weights only once. The spare compute goes into verification.
:::

::: check
Redo it without looking: what if the third draft b in step 1 had drawn u = 0.3?

0.3 is below the acceptance probability 0.5, so that b is accepted too. With all three accepted, one bonus token is drawn from p, and step 1 yields 4 tokens.
:::
