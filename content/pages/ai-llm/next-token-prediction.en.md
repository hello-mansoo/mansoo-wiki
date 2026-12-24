---
{
  "title": "Next-token prediction (language modeling)",
  "summary": "Guess the probability of the next token from the tokens before it. The answers are already in the text, so no labels are needed."
}
---
## Why bother?

Text on the internet comes with no answer key. So what does a model learn to get right?

Supervised learning needs answers (labels) that people attach. Next-token prediction uses **the text itself as the answer**. In "I ran ___", the answer is simply the next token of the original, "home". So any text produces dozens or hundreds of questions per sentence, for free.

A model trained on this one goal is called a language model. Use it to add tokens one at a time and you get text.

## Names first

- **Next-token prediction**: a training goal: look at the tokens so far and guess the very next one.
- **Language model**: a model that gives the probability of a sequence of tokens. In practice it computes "the probability of the next token, given the tokens before it".
- **Conditional probability**: the chance of the next token given what came before, written P(next | before).
- **Chain rule of probability**: a sentence's probability is the product of the conditional probabilities at every position.
- **Bigram model**: the simplest language model, which looks only at the one token right before. Looking at the previous n−1 tokens makes an n-gram.
- **Cross-entropy**: the average of −log p, where p is the probability given to the right token. It is the loss training lowers.
- **Perplexity**: exp(cross-entropy). Read it as "as confused as picking among this many candidates on average". 1 means certain; bigger means more confused.
- **`<s>` and `</s>`**: special tokens marking the start and end of a sentence.

Think of a fill-in-the-blank workbook, except nobody writes it: it falls out of any text automatically.

## Step by step

The corpus is three sentences. The count table starts empty.

- I ran home / I walked home / you ran home

Add `<s>` at the front and `</s>` at the end of each sentence, then **slide by one token** to make (input, answer) pairs. "I ran home" alone gives 4 pairs.

| Input (previous token) | `<s>` | I | ran | home |
|---|---|---|---|---|
| Answer (next token) | I | ran | home | `</s>` |

One rule: **count each pair, and set probability = that pair's count ÷ the total count for the same previous token.**

::: sketch
```json
{"caption": "Fill a bigram count table sentence by sentence, turn it into probabilities, and score two sentences", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "start", "add": [{"id": "tk0", "type": "box", "x": 24, "y": 24, "w": 59, "h": 40, "label": "<s>", "size": 20}, {"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 58, "h": 40, "label": "I", "size": 20}, {"id": "ar1", "type": "arrow", "x": 86, "y": 44, "x2": 114, "y2": 44}, {"id": "tk2", "type": "box", "x": 209, "y": 24, "w": 59, "h": 40, "label": "ran", "size": 20}, {"id": "ar2", "type": "arrow", "x": 178, "y": 44, "x2": 206, "y2": 44}, {"id": "tk3", "type": "box", "x": 302, "y": 24, "w": 72, "h": 40, "label": "home", "size": 20}, {"id": "ar3", "type": "arrow", "x": 271, "y": 44, "x2": 299, "y2": 44}, {"id": "tk4", "type": "box", "x": 408, "y": 24, "w": 72, "h": 40, "label": "</s>", "size": 20}, {"id": "ar4", "type": "arrow", "x": 377, "y": 44, "x2": 405, "y2": 44}, {"id": "pv0", "type": "box", "x": 24, "y": 120, "w": 96, "h": 34, "label": "<s>", "size": 20}, {"id": "to0", "type": "text", "x": 130, "y": 137.0, "label": "→", "size": 20}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "—", "size": 20}, {"id": "pv1", "type": "box", "x": 24, "y": 162, "w": 96, "h": 34, "label": "I", "size": 20}, {"id": "to1", "type": "text", "x": 130, "y": 179.0, "label": "→", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "—", "size": 20}, {"id": "pv2", "type": "box", "x": 24, "y": 204, "w": 96, "h": 34, "label": "you", "size": 20}, {"id": "to2", "type": "text", "x": 130, "y": 221.0, "label": "→", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "—", "size": 20}, {"id": "pv3", "type": "box", "x": 24, "y": 246, "w": 96, "h": 34, "label": "ran", "size": 20}, {"id": "to3", "type": "text", "x": 130, "y": 263.0, "label": "→", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "—", "size": 20}, {"id": "pv4", "type": "box", "x": 24, "y": 288, "w": 96, "h": 34, "label": "walked", "size": 20}, {"id": "to4", "type": "text", "x": 130, "y": 305.0, "label": "→", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "—", "size": 20}, {"id": "pv5", "type": "box", "x": 24, "y": 330, "w": 96, "h": 34, "label": "home", "size": 20}, {"id": "to5", "type": "text", "x": 130, "y": 347.0, "label": "→", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "—", "size": 20}, {"id": "ch", "type": "text", "x": 480, "y": 128, "label": "corpus", "size": 20}, {"id": "cl0", "type": "text", "x": 480, "y": 168, "label": "① I ran home", "tone": "gray", "size": 20}, {"id": "cl1", "type": "text", "x": 480, "y": 206, "label": "② I walked home", "tone": "gray", "size": 20}, {"id": "cl2", "type": "text", "x": 480, "y": 244, "label": "③ you ran home", "tone": "gray", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "add <s> in front, </s> at the end", "size": 20}], "note": "Three sentences in the corpus, an empty count table. Each sentence gets `<s>` in front and `</s>` at the end, and ==each pair of neighbouring tokens becomes a (previous, next) pair==.", "guess": {"ask": "How many (previous, next) pairs come from one 3-token sentence?", "choices": ["3", "4", "5"], "answer": ["4"]}}, {"title": "count sentence ①", "add": [{"id": "ar1", "type": "arrow", "x": 86, "y": 44, "x2": 114, "y2": 44, "tone": "red"}, {"id": "ar2", "type": "arrow", "x": 178, "y": 44, "x2": 206, "y2": 44, "tone": "red"}, {"id": "ar3", "type": "arrow", "x": 271, "y": 44, "x2": 299, "y2": 44, "tone": "red"}, {"id": "ar4", "type": "arrow", "x": 377, "y": 44, "x2": 405, "y2": 44, "tone": "red"}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "I 1", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "ran 1", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "home 1", "tone": "red", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 1", "tone": "red", "size": 20}, {"id": "cl0", "type": "text", "x": 480, "y": 168, "label": "① I ran home", "tone": "blue", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "4 pairs added · 4 so far", "size": 20}], "note": "Sentence ① gives 4 pairs. Each previous token's row counted its next token once (red). The text itself has become ==a quiz with 4 answers==."}, {"title": "count sentence ②", "add": [{"id": "tk2", "type": "box", "x": 209, "y": 24, "w": 92, "h": 40, "label": "walked", "size": 20}, {"id": "tk3", "type": "box", "x": 335, "y": 24, "w": 72, "h": 40, "label": "home", "size": 20}, {"id": "ar3", "type": "arrow", "x": 304, "y": 44, "x2": 332, "y2": 44, "tone": "red"}, {"id": "tk4", "type": "box", "x": 441, "y": 24, "w": 72, "h": 40, "label": "</s>", "size": 20}, {"id": "ar4", "type": "arrow", "x": 410, "y": 44, "x2": 438, "y2": 44, "tone": "red"}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "I 2", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "ran 1 · walked 1", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "home 1", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "home 1", "tone": "red", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 2", "tone": "red", "size": 20}, {"id": "cl0", "type": "text", "x": 480, "y": 168, "label": "① I ran home", "size": 20}, {"id": "cl1", "type": "text", "x": 480, "y": 206, "label": "② I walked home", "tone": "blue", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "4 pairs added · 8 so far", "size": 20}], "note": "Sentence ②. 'I' after `<s>` is now at **2**, and 'walked' appears after 'I' for the first time."}, {"title": "count sentence ③", "add": [{"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 59, "h": 40, "label": "you", "size": 20}, {"id": "tk2", "type": "box", "x": 210, "y": 24, "w": 59, "h": 40, "label": "ran", "size": 20}, {"id": "ar2", "type": "arrow", "x": 179, "y": 44, "x2": 207, "y2": 44, "tone": "red"}, {"id": "tk3", "type": "box", "x": 303, "y": 24, "w": 72, "h": 40, "label": "home", "size": 20}, {"id": "ar3", "type": "arrow", "x": 272, "y": 44, "x2": 300, "y2": 44, "tone": "red"}, {"id": "tk4", "type": "box", "x": 409, "y": 24, "w": 72, "h": 40, "label": "</s>", "size": 20}, {"id": "ar4", "type": "arrow", "x": 378, "y": 44, "x2": 406, "y2": 44, "tone": "red"}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "I 2 · you 1", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "ran 1 · walked 1", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "ran 1", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "home 2", "tone": "red", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "home 1", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 3", "tone": "red", "size": 20}, {"id": "cl1", "type": "text", "x": 480, "y": 206, "label": "② I walked home", "size": 20}, {"id": "cl2", "type": "text", "x": 480, "y": 244, "label": "③ you ran home", "tone": "blue", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "4 pairs added · 12 so far", "size": 20}], "note": "Counting through sentence ③ gives **12 pairs** in all. 'home' was followed by `</s>` all three times.", "guess": {"ask": "What is the probability of 'I' after <s>?", "choices": ["0.333", "0.5", "0.667"], "answer": ["0.667"]}}, {"title": "turn into probabilities", "add": [{"id": "ar1", "type": "arrow", "x": 86, "y": 44, "x2": 114, "y2": 44}, {"id": "ar2", "type": "arrow", "x": 179, "y": 44, "x2": 207, "y2": 44}, {"id": "ar3", "type": "arrow", "x": 272, "y": 44, "x2": 300, "y2": 44}, {"id": "ar4", "type": "arrow", "x": 378, "y": 44, "x2": 406, "y2": 44}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "I 0.667 · you 0.333", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "ran 0.5 · walked 0.5", "tone": "red", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "ran 1.0", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "home 1.0", "tone": "red", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "home 1.0", "tone": "red", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 1.0", "tone": "red", "size": 20}, {"id": "cl2", "type": "text", "x": 480, "y": 244, "label": "③ you ran home", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "probability = pair count ÷ that row's total", "size": 20}], "note": "Divide each row's counts by that row's total to get probabilities. After `<s>`: 'I' 2/3, 'you' 1/3. After 'I': 'ran' and 'walked', half each.", "guess": {"ask": "What is the probability of \"I ran home\"?", "choices": ["0.333", "0.5", "0.667"], "answer": ["0.333"]}}, {"title": "score a seen sentence", "add": [{"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 58, "h": 40, "label": "I", "size": 20}, {"id": "tk2", "type": "box", "x": 209, "y": 24, "w": 59, "h": 40, "label": "ran", "size": 20}, {"id": "ar2", "type": "arrow", "x": 178, "y": 44, "x2": 206, "y2": 44}, {"id": "tk3", "type": "box", "x": 302, "y": 24, "w": 72, "h": 40, "label": "home", "size": 20}, {"id": "ar3", "type": "arrow", "x": 271, "y": 44, "x2": 299, "y2": 44}, {"id": "tk4", "type": "box", "x": 408, "y": 24, "w": 72, "h": 40, "label": "</s>", "size": 20}, {"id": "ar4", "type": "arrow", "x": 377, "y": 44, "x2": 405, "y2": 44}, {"id": "pp0", "type": "text", "x": 71.2, "y": 90, "label": "0.667", "tone": "blue", "size": 20}, {"id": "pp1", "type": "text", "x": 176.0, "y": 90, "label": "0.5", "tone": "blue", "size": 20}, {"id": "pp2", "type": "text", "x": 269.0, "y": 90, "label": "1.0", "tone": "blue", "size": 20}, {"id": "pp3", "type": "text", "x": 375.0, "y": 90, "label": "1.0", "tone": "blue", "size": 20}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "I 0.667 · you 0.333", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "ran 0.5 · walked 0.5", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "ran 1.0", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "home 1.0", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "home 1.0", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 1.0", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "P = 0.667 × 0.5 × 1.0 × 1.0 = 0.333", "tone": "blue", "size": 20}], "note": "Score \"I ran home\". Multiplying the conditional probability at each step gives ==0.667 × 0.5 × 1.0 × 1.0 = 0.333==. Perplexity is **1.316**.", "guess": {"ask": "What is the probability of \"you walked home\"?", "choices": ["0", "0.167", "0.333"], "answer": ["0"]}}, {"title": "an unseen pair", "add": [{"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 59, "h": 40, "label": "you", "size": 20}, {"id": "tk2", "type": "box", "x": 210, "y": 24, "w": 92, "h": 40, "label": "walked", "size": 20}, {"id": "ar2", "type": "arrow", "x": 179, "y": 44, "x2": 207, "y2": 44}, {"id": "tk3", "type": "box", "x": 336, "y": 24, "w": 72, "h": 40, "label": "home", "size": 20}, {"id": "ar3", "type": "arrow", "x": 305, "y": 44, "x2": 333, "y2": 44}, {"id": "tk4", "type": "box", "x": 442, "y": 24, "w": 72, "h": 40, "label": "</s>", "size": 20}, {"id": "ar4", "type": "arrow", "x": 411, "y": 44, "x2": 439, "y2": 44}, {"id": "pp0", "type": "text", "x": 71.2, "y": 90, "label": "0.333", "tone": "blue", "size": 20}, {"id": "pp1", "type": "text", "x": 177.0, "y": 90, "label": "0.0", "tone": "red", "size": 20}, {"id": "pp2", "type": "text", "x": 303.0, "y": 90, "label": "1.0", "tone": "blue", "size": 20}, {"id": "pp3", "type": "text", "x": 409.0, "y": 90, "label": "1.0", "tone": "blue", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "P = 0.333 × 0.0 × 1.0 × 1.0 = 0.0", "tone": "red", "size": 20}], "note": "\"you walked home\" is a natural sentence, yet its **probability is 0**. 'walked' never followed 'you', so ==one step is 0== and the whole product is 0."}]}
```
:::

The top row is the sentence being read; the table on the left lists, for each previous token, how often each next token followed. Red marks what just changed. The last two frames score two sentences.

```python
import math
from collections import Counter, defaultdict

corpus = ["I ran home", "I walked home", "you ran home"]
counts = defaultdict(Counter)                    # previous token → next-token counts
for line in corpus:
    toks = ["<s>"] + line.split() + ["</s>"]
    for prev, nxt in zip(toks, toks[1:]):        # slide by one: (input, answer) pairs
        counts[prev][nxt] += 1

def prob(prev, nxt):
    total = sum(counts[prev].values())
    return counts[prev][nxt] / total if total else 0.0

print("after <s>:", {w: round(prob("<s>", w), 3) for w in counts["<s>"]})
print("after I:", {w: round(prob("I", w), 3) for w in counts["I"]})

def score(sentence):
    toks = ["<s>"] + sentence.split() + ["</s>"]
    ps = [prob(a, b) for a, b in zip(toks, toks[1:])]
    p = math.prod(ps)
    if p == 0:
        return ps, p, float("inf"), float("inf")
    nll = -sum(math.log(x) for x in ps) / len(ps)  # average -log p per token (cross-entropy)
    return ps, p, nll, math.exp(nll)              # the last one is perplexity

for s in ["I ran home", "you walked home"]:
    ps, p, nll, ppl = score(s)
    print(s, "| steps", [round(x, 3) for x in ps], "| product", round(p, 3),
          "| mean loss", round(nll, 3), "| perplexity", round(ppl, 3))
```

Output

```text
after <s>: {'I': 0.667, 'you': 0.333}
after I: {'ran': 0.5, 'walked': 0.5}
I ran home | steps [0.667, 0.5, 1.0, 1.0] | product 0.333 | mean loss 0.275 | perplexity 1.316
you walked home | steps [0.333, 0.0, 1.0, 1.0] | product 0.0 | mean loss inf | perplexity inf
```

"I ran home" has probability 2/3 × 1/2 × 1 × 1 = 1/3. "you walked home", a perfectly natural sentence, gets 0, because "walked" never followed "you".

## Why it works

1. **Chain rule**: a sentence's probability splits exactly into a product of next-token probabilities. Get the next token right and you can handle whole sentences.
2. **Why logs**: multiply hundreds of probabilities and the result gets too close to 0 for floating point. Adding −log values carries the same information safely. Their average is the cross-entropy.
3. **Why neural networks**: a count table gives 0 to any combination it has never seen. Bengio et al. (2003) learned a vector for each word (a distributed representation), so an unseen sentence made of similar words still gets a high probability. If "you" has a vector close to "I", then "you walked" gets some probability too.
4. **The shape in a Transformer**: the last layer's output becomes one score per vocabulary entry, and softmax turns them into next-token probabilities (paper §3.4). The decoder's input is shifted by one, so the prediction at position i depends only on tokens before i (§3.1).

## Where it breaks

- **The zero problem**: a single zero step makes the loss infinite. N-gram models spread a little probability around (smoothing); neural networks never give exactly 0, because softmax's exp is always positive.
- **How far back it looks**: a bigram sees only the one token before. In "the bread I bought yesterday was ___" it misses the distant clue. A Transformer sees every earlier token in its context.
- **Plausible ≠ true**: the goal is "a token likely to come next in the corpus". Truth isn't part of it, so a plausible but false sentence can score high.
- **Peeking at the answer**: if position i could see i+1 and beyond during training, it would copy instead of solving. That is why a causal mask is needed.

::: fold
**If you know JavaScript**

Picture search-box autocomplete. A `Map` keyed by the previous word, holding counts of the words that came next, is a bigram model. A large language model (LLM) shares the idea "look at what came before and score the next candidates". The differences: the key is the whole prefix, and instead of a count table a neural network computes the scores, so it can answer for prefixes it has never seen.
:::

## Check yourself

::: check
Using the count table, compute the probability of "you ran home".

P(you | `<s>`) = 1/3, P(ran | you) = 1, P(home | ran) = 1, P(`</s>` | home) = 1, so 1/3.
:::

::: check
A text has 100 tokens. How many next-token questions does it give? Assume there is no end marker.

99: the first token has nothing before it to guess from. Put a start token in front and the first token becomes a question too, making 100.
:::

::: check
Put perplexity 1.316 into words.

On this sentence the model was, on average, only as unsure as picking among about 1.3 candidates. It was certain at two of the four steps (probability 1) and hesitated at the other two (2/3 and 1/2).
:::
