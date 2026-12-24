---
{
  "title": "Autoregressive decoding",
  "summary": "Pick one next token, add it to the end of the input, feed it back in, and repeat until the sentence is done."
}
---
## Why bother?

Why does a chatbot's answer trickle out a word at a time instead of appearing all at once? And why do long answers take longer?

One computation of a language model produces exactly one thing: a probability table saying which token is likely to come next after the tokens so far. But what we want is a sentence, a whole answer. **Autoregressive decoding** closes that gap. Pick one token, add it to the end of the input, feed the input back into the model, pick another, and repeat until done.

Kwon et al. (2023), §2.2, says the same: the model can produce only one new token at a time, and each token depends on all the tokens before it. Understand this one loop and several things follow: why answers stream out token by token, why long answers are slow, and why a KV cache is needed.

## Names first

- **Token**: the unit a model reads and writes, roughly a word or a piece of a word.
- **Prompt**: the tokens the user hands over at the start.
- **Prefix**: the whole token list built up so far. The model always takes all of it.
- **Forward pass**: putting the input through the model once to compute its output (the probability table for the next token).
- **Autoregressive**: using the output you just produced as your next input. Vaswani et al. (2017), §3, puts it this way: at each step the model is auto-regressive, "consuming the previously generated symbols as additional input when generating the next."
- **Chain rule**: splitting the probability of a whole sentence into "probability of the first token × probability of the second token given the first × …" (Kwon et al., Eq. 1). Writing probability as P, the tokens in order as x1, x2, …, and "given what came before" as a vertical bar (|), that is P(x1) · P(x2 | x1) · … · P(xn | x1 … x(n−1)).
- **Greedy decoding**: at every step, pick the single token with the biggest probability.
- **End-of-sequence token**: a special token meaning "stop here". This page writes it as `<eos>`.

Think of it as **relay writing**. Each writer reads everything written so far and adds exactly one word. Nobody can erase a word, and the next writer rereads the whole text, new word included, from the top.

## Where we start

So we can follow it by hand, here is a toy model written as a table. Give it a prefix and it returns probabilities for the next token. A real model computes this with a neural network instead of a table, but what goes in and what comes out have the same shape.

| Prefix | Next-token probabilities |
|---|---|
| I | ate 0.6, slept 0.3, `<eos>` 0.1 |
| I ate | rice 0.7, `<eos>` 0.2, slept 0.1 |
| I ate rice | `<eos>` 0.8, ate 0.2 |

At the start:

- Token list: just "I" (the prompt)
- Product of the probabilities picked so far (the sentence probability): nothing multiplied yet, so 1.0
- Total tokens read by forward passes: 0

## Step by step

The rule is three lines. **Feed the whole list to the model → pick the token with the biggest probability → if it's the end token, stop; otherwise add it to the end of the list.**

::: sketch
```json
{"caption": "Autoregressive decoding: tokens added one at a time, each pass rereading everything before it", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "start", "add": [{"id": "t0", "type": "box", "x": 24, "y": 36, "w": 72, "h": 46, "label": "I"}, {"id": "model", "type": "box", "x": 24, "y": 160, "w": 272, "h": 56, "label": "model (forward pass)"}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "sentence probability: 1.0", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "tokens read so far: 0", "size": 20}], "note": "The token list holds just the prompt '**I**'. Nothing has been multiplied yet, so the sentence probability is 1.0, and 0 tokens have been read.", "guess": {"ask": "Which token will the first pass pick?", "choices": ["ate", "slept", "<eos>"], "answer": ["ate"]}}, {"title": "pass 1", "add": [{"id": "t1", "type": "box", "x": 106, "y": 36, "w": 72, "h": 46, "label": "ate", "tone": "red"}, {"id": "rd", "type": "line", "x": 24, "y": 94, "x2": 96, "y2": 94, "tone": "blue"}, {"id": "ra", "type": "arrow", "x": 60, "y": 96, "x2": 60, "y2": 154, "tone": "blue"}, {"id": "rl", "type": "text", "x": 72, "y": 128, "label": "reads 1 token", "tone": "blue", "size": 18}, {"id": "ma", "type": "arrow", "x": 300, "y": 188, "x2": 328, "y2": 188}, {"id": "dh", "type": "text", "x": 336, "y": 132, "label": "next-token probability", "size": 18}, {"id": "dl0", "type": "text", "x": 336, "y": 168, "label": "ate", "tone": "red", "size": 19}, {"id": "db0", "type": "box", "x": 414, "y": 154, "w": 124, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "dv0", "type": "text", "x": 546, "y": 168, "label": "0.6", "tone": "red", "size": 19}, {"id": "dl1", "type": "text", "x": 336, "y": 212, "label": "slept", "size": 19}, {"id": "db1", "type": "box", "x": 414, "y": 198, "w": 62, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "dv1", "type": "text", "x": 484, "y": 212, "label": "0.3", "size": 19}, {"id": "dl2", "type": "text", "x": 336, "y": 256, "label": "<eos>", "size": 19}, {"id": "db2", "type": "box", "x": 414, "y": 242, "w": 21, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "dv2", "type": "text", "x": 443, "y": 256, "label": "0.1", "size": 19}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "sentence probability: 1.0 × 0.6 = 0.6", "tone": "red", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "tokens read so far: 0 + 1 = 1", "tone": "red", "size": 20}], "note": "The whole list (**1 token**) goes into the model. The biggest entry is 'ate' (0.6), so it is picked and added to the end (red box).", "guess": {"ask": "How many tokens does the second pass read?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "pass 2", "add": [{"id": "t1", "type": "box", "x": 106, "y": 36, "w": 72, "h": 46, "label": "ate"}, {"id": "t2", "type": "box", "x": 188, "y": 36, "w": 72, "h": 46, "label": "rice", "tone": "red"}, {"id": "rd", "type": "line", "x": 24, "y": 94, "x2": 178, "y2": 94, "tone": "blue"}, {"id": "ra", "type": "arrow", "x": 101, "y": 96, "x2": 101, "y2": 154, "tone": "blue"}, {"id": "rl", "type": "text", "x": 113, "y": 128, "label": "reads 2 tokens", "tone": "blue", "size": 18}, {"id": "dl0", "type": "text", "x": 336, "y": 168, "label": "rice", "tone": "red", "size": 19}, {"id": "db0", "type": "box", "x": 414, "y": 154, "w": 145, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "dv0", "type": "text", "x": 567, "y": 168, "label": "0.7", "tone": "red", "size": 19}, {"id": "dl1", "type": "text", "x": 336, "y": 212, "label": "<eos>", "size": 19}, {"id": "db1", "type": "box", "x": 414, "y": 198, "w": 42, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "dv1", "type": "text", "x": 464, "y": 212, "label": "0.2", "size": 19}, {"id": "dl2", "type": "text", "x": 336, "y": 256, "label": "slept", "size": 19}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "sentence probability: 0.6 × 0.7 = 0.42", "tone": "red", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "tokens read so far: 1 + 2 = 3", "tone": "red", "size": 20}], "note": "Now the input is **2 tokens**: the 'ate' we just picked is part of it. 'rice' (0.7) is picked and added, and the sentence probability becomes ==0.6 × 0.7 = 0.42==.", "guess": {"ask": "After the third pass, how many tokens read in total?", "choices": ["4", "5", "6"], "answer": ["6"]}}, {"title": "pass 3: stop", "remove": ["dl2", "db2", "dv2"], "add": [{"id": "t2", "type": "box", "x": 188, "y": 36, "w": 72, "h": 46, "label": "rice"}, {"id": "rd", "type": "line", "x": 24, "y": 94, "x2": 260, "y2": 94, "tone": "blue"}, {"id": "ra", "type": "arrow", "x": 142, "y": 96, "x2": 142, "y2": 154, "tone": "blue"}, {"id": "rl", "type": "text", "x": 154, "y": 128, "label": "reads 3 tokens", "tone": "blue", "size": 18}, {"id": "dl0", "type": "text", "x": 336, "y": 168, "label": "<eos>", "tone": "red", "size": 19}, {"id": "db0", "type": "box", "x": 414, "y": 154, "w": 166, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "dv0", "type": "text", "x": 588, "y": 168, "label": "0.8", "tone": "red", "size": 19}, {"id": "dl1", "type": "text", "x": 336, "y": 212, "label": "ate", "size": 19}, {"id": "stop", "type": "text", "x": 276, "y": 59, "label": "<eos> → stop", "tone": "red", "size": 20}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "sentence probability: 0.42 × 0.8 = 0.336", "tone": "red", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "tokens read so far: 3 + 3 = 6", "tone": "red", "size": 20}], "note": "With **3 tokens** in, the end token is the biggest (0.8). It is not added to the list; generation stops here."}, {"title": "summary", "remove": ["rd", "ra", "rl", "ma", "dh", "dl0", "db0", "dv0", "dl1", "db1", "dv1", "stop"], "add": [{"id": "s1", "type": "text", "x": 336, "y": 168, "label": "3 forward passes", "tone": "blue", "size": 20}, {"id": "s2", "type": "text", "x": 336, "y": 208, "label": "= 2 new tokens + 1 stop", "size": 19}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "sentence probability: 0.336", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "tokens read so far: 1 + 2 + 3 = 6", "size": 20}], "note": "The sentence is 'I ate rice' with probability ==0.336==. Three passes made two new tokens; the last pass was spent choosing 'stop'. Tokens read: **1 + 2 + 3 = 6**."}]}
```
:::

The blue line marks what this forward pass reads, and the red box is the token just added. The bars on the right are the probabilities the model returned; the red bar is the one picked. The two lines at the bottom are the sentence probability and the tokens read so far.

Let's run the same loop in code.

```python
MODEL = {
    ("I",): {"ate": 0.6, "slept": 0.3, "<eos>": 0.1},
    ("I", "ate"): {"rice": 0.7, "<eos>": 0.2, "slept": 0.1},
    ("I", "ate", "rice"): {"<eos>": 0.8, "ate": 0.2},
}

def generate(prompt, max_new=5):
    tokens, prob, fed = list(prompt), 1.0, 0
    for step in range(1, max_new + 1):        # stop rule 1: a length limit
        dist = MODEL[tuple(tokens)]           # one forward pass: feed the whole prefix
        fed += len(tokens)                    # tokens reread this pass (no cache)
        nxt = max(dist, key=dist.get)         # greedy: the biggest probability
        prob *= dist[nxt]
        print(f"pass {step}: {len(tokens)} token(s) in -> '{nxt}' (p={dist[nxt]})")
        if nxt == "<eos>":                    # stop rule 2: the end token
            break
        tokens.append(nxt)
    return tokens, prob, fed

tokens, prob, fed = generate(["I"])
print("result:", " ".join(tokens), "/ sentence probability:", round(prob, 3), "/ tokens read:", fed)
```

Output

```text
pass 1: 1 token(s) in -> 'ate' (p=0.6)
pass 2: 2 token(s) in -> 'rice' (p=0.7)
pass 3: 3 token(s) in -> '<eos>' (p=0.8)
result: I ate rice / sentence probability: 0.336 / tokens read: 6
```

Three forward passes ran. Each pass's input isn't known until the previous pass finishes, so the three can only run one after another.

## Why it works

1. During training the model learned only "earlier tokens → next token", because the causal mask hid everything later.
2. So at generation time, the only question we can ask it is "what comes after this prefix?"
3. By the chain rule, the probability of the whole sentence is the product of those next-token probabilities. Each factor is the output of one forward pass. Here, 0.6 × 0.7 × 0.8 = 0.336.
4. The next step's input must contain the token picked in this step. That creates a wait (a data dependency) between steps, so the steps can't run at the same time (Kwon et al., §2.2).
5. There are two stop rules (end token, length limit) for a reason: the model might never pick the end token, so a separate cap is needed.

::: why
One line is the heart of it: "next input = the token just picked". Because of that line, answers come out one token at a time, steps can't run in parallel, and earlier tokens get reread every time.
:::

## Where it breaks

- **Greedy isn't always best.** Taking the biggest probability now doesn't guarantee the biggest probability for the whole sentence. See the code below.
- **There's no undo.** A picked token becomes the next input and keeps its influence to the end. If an early token is wrong, everything after builds on that mistake.
- **Most probable isn't best written.** Holtzman et al. (2019) report that decoding to maximize probability produces bland, strangely repetitive text. That's why chat-style generation often samples instead.
- **Rereading gets expensive fast.** Without a cache, n forward passes each reread every token so far, so they read 1 + 2 + … + n = n(n+1)/2 tokens in total. That grows with the square of n. The total of 6 above (= 1 + 2 + 3) is the start of it. A KV cache fixes this.

A small example where greedy loses. There are two candidate first tokens (path A and path B), and the best second-token probability differs by path.

```python
paths = {"A": (0.5, 0.4), "B": (0.4, 0.9)}   # path: (first-token probability, best probability after it)
for first, (p1, p2) in paths.items():
    print(f"start with {first}: {p1} x {p2} = {p1 * p2:.2f}")
greedy = max(paths, key=lambda k: paths[k][0])                 # look at the first step only
best = max(paths, key=lambda k: paths[k][0] * paths[k][1])     # look at the whole sentence
print("greedy pick:", greedy, "/ best for the whole sentence:", best)
```

Output

```text
start with A: 0.5 x 0.4 = 0.20
start with B: 0.4 x 0.9 = 0.36
greedy pick: A / best for the whole sentence: B
```

Picking the 0.5 path A first gives a sentence probability of 0.20, while starting with the 0.4 path B would have given 0.36. Beam search, which keeps several candidates alive and extends them together, reduces this problem. Vaswani et al. (2017) used a beam size of 4 for translation (§6.1).

## Compared with

:::: compare
::: col
**A function that builds it all, then returns**

```python
def answer(prompt):
    tokens = list(prompt)
    while True:
        nxt = pick(model(tokens))
        if nxt == "<eos>":
            return tokens
        tokens.append(nxt)
```

It hands back the result only after the very last token. The user stares at a blank screen until then.
:::
::: col
**A generator that hands out one at a time (yield)**

```python
def stream(prompt):
    tokens = list(prompt)
    while True:
        nxt = pick(model(tokens))
        if nxt == "<eos>":
            return
        tokens.append(nxt)
        yield nxt
```

It hands out each token as soon as it's made, pauses, and carries on when asked for the next value.
:::
::::

Streaming, where an answer flows onto the screen one token at a time, has the shape on the right. What's the same: both need the earlier token list to make the next token. What differs: when the results are handed over. The code above is for explanation; a real server runs many requests' loops together in one forward pass (continuous batching).

It also resembles a greedy algorithm: both take whatever looks best right now. But greedy algorithms are used only on problems where there's a proof that choosing this way loses nothing. Greedy decoding has no such proof.

::: fold
**If you know JavaScript**

A JavaScript generator function (`function*`) has the same shape. It pauses at `yield` and continues when you call `next()`.

```js
function* stream(prompt) {
  const tokens = [...prompt];
  while (true) {
    const nxt = pick(model(tokens));
    if (nxt === "<eos>") return;
    tokens.push(nxt);
    yield nxt;
  }
}
```
:::

## Check yourself

::: check
The example ran three forward passes but added only two new tokens to the sentence. Why?

The last pass picked the end token. Choosing "stop" also takes a forward pass, so the number of passes is the number of new tokens + 1.
:::

::: check
Make up your own small example where greedy decoding misses the most probable sentence.

Say the first step offers A at 0.5 and B at 0.4, the best follow-up after A is 0.4, and after B it's 0.9. Greedy takes path A (0.5 × 0.4 = 0.20), but path B gives 0.4 × 0.9 = 0.36.
:::

::: check
Rewrite the `generate` function without looking. Where do the two stop rules go?

The length limit (the `max_new` argument) goes in the range of the for loop; the end-token check goes in the if statement right after the token is picked.
:::
