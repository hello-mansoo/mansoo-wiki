---
{
  "title": "Pretraining (self-supervised next-token prediction)",
  "summary": "Practice predicting the next token on lots of unlabeled text, and the model gets its foundation."
}
---
## Why bother?

Could people label tens of thousands of examples for every language task? Far too expensive. But text already contains its own answers: the answer to "I ate ___" is simply the next word in the original.

**Pretraining** uses exactly that. It has the model practice predicting the next token on huge amounts of text such as web pages and books. In this stage the model packs grammar, facts and the flow of writing into its weights. Everything after it, fine-tuning and prompting alike, builds on this foundation.

## Names first

- **Self-supervised learning**: learning where the answers come from the data itself instead of from people. Here the answer is "the next token".
- **Corpus**: the collection of text used for training.
- **Cross-entropy loss**: if the model gave the right token probability p, the loss is log(1/p), the same as −log p. The more probability on the right answer, the smaller it gets.
- **Perplexity**: exp of the average loss. Read it as "on average, how many candidates is the model torn between?"
- **Epoch**: one full pass over the data.

Think of a fill-in-the-blank workbook whose questions and answer key are made automatically from a single book.

## Step by step

We start with a three-sentence corpus and a model that knows nothing. Shift the text by one to make (previous token → answer) pairs, then charge a loss at each position based on the probability the model gave the answer. Training moves the weights so that this average loss goes down.

::: sketch
```json
{"caption": "Next-token loss on a three-sentence corpus: before training, one token back, two tokens back", "kind": "frames", "width": 800, "height": 450, "frames": [{"title": "corpus", "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "the", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "cat", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "sat", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "t1_0", "type": "box", "x": 24, "y": 84.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t1_1", "type": "box", "x": 114, "y": 84.0, "w": 84, "h": 36, "label": "the", "size": 18}, {"id": "t1_2", "type": "box", "x": 204, "y": 84.0, "w": 84, "h": 36, "label": "dog", "size": 18}, {"id": "t1_3", "type": "box", "x": 294, "y": 84.0, "w": 84, "h": 36, "label": "sat", "size": 18}, {"id": "t1_4", "type": "box", "x": 384, "y": 84.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "t2_0", "type": "box", "x": 24, "y": 128.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t2_1", "type": "box", "x": 114, "y": 128.0, "w": 84, "h": 36, "label": "a", "size": 18}, {"id": "t2_2", "type": "box", "x": 204, "y": 128.0, "w": 84, "h": 36, "label": "cat", "size": 18}, {"id": "t2_3", "type": "box", "x": 294, "y": 128.0, "w": 84, "h": 36, "label": "ran", "size": 18}, {"id": "t2_4", "type": "box", "x": 384, "y": 128.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "h0", "type": "text", "x": 500, "y": 58, "label": "a corpus of 3 sentences", "size": 20}, {"id": "h1", "type": "text", "x": 500, "y": 96, "label": "<s> = start", "tone": "gray", "size": 18}, {"id": "h2", "type": "text", "x": 500, "y": 128, "label": "<eos> = end", "tone": "gray", "size": 18}, {"id": "q", "type": "text", "x": 24, "y": 236, "label": "no labels: the text itself is the answer", "size": 20}], "note": "A tiny corpus: three sentences with a start mark `<s>` and an end mark `<eos>`. There are ==no human labels at all==."}, {"title": "shift by one", "remove": ["q"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "the", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "cat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "sat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr0", "type": "box", "x": 24, "y": 214, "w": 178, "h": 44, "label": "<s> → the", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr1", "type": "box", "x": 210, "y": 214, "w": 178, "h": 44, "label": "the → cat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr2", "type": "box", "x": 396, "y": 214, "w": 178, "h": 44, "label": "cat → sat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr3", "type": "box", "x": 582, "y": 214, "w": 178, "h": 44, "label": "sat → <eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pt", "type": "text", "x": 24, "y": 188, "label": "shift by one: (previous → answer) pairs", "size": 19}, {"id": "cnt", "type": "text", "x": 24, "y": 300, "label": "3 sentences × 4 pairs = 12 training pairs", "size": 20}], "note": "Shift the text by one and (previous token → answer) pairs appear by themselves: 4 from sentence 1, **12** in all. That is pretraining's exam.", "guess": {"ask": "1/7 for each of 7 candidates: the loss at one position?", "choices": ["0", "1.946", "7"], "answer": ["1.946"]}}, {"title": "before training", "remove": ["pr0", "pr1", "pr2", "pr3", "pt", "cnt"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "the", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "cat", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "sat", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "u0", "type": "box", "x": 24, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul0", "type": "text", "x": 24, "y": 322, "label": "the", "size": 18}, {"id": "u1", "type": "box", "x": 132, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul1", "type": "text", "x": 132, "y": 322, "label": "cat", "size": 18}, {"id": "u2", "type": "box", "x": 240, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul2", "type": "text", "x": 240, "y": 322, "label": "sat", "size": 18}, {"id": "u3", "type": "box", "x": 348, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul3", "type": "text", "x": 348, "y": 322, "label": "<eos>", "size": 18}, {"id": "u4", "type": "box", "x": 456, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul4", "type": "text", "x": 456, "y": 322, "label": "dog", "size": 18}, {"id": "u5", "type": "box", "x": 564, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul5", "type": "text", "x": 564, "y": 322, "label": "a", "size": 18}, {"id": "u6", "type": "box", "x": 672, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul6", "type": "text", "x": 672, "y": 322, "label": "ran", "size": 18}, {"id": "ut", "type": "text", "x": 24, "y": 200, "label": "before training: 1/7 for each of 7", "size": 20}, {"id": "ul", "type": "text", "x": 24, "y": 372, "label": "loss at every position = log 7 = 1.946", "tone": "red", "size": 20}, {"id": "up", "type": "text", "x": 24, "y": 410, "label": "perplexity = 7.00 (as lost as among 7)", "size": 19}], "note": "Say the untrained model knows nothing and gives each of the 7 candidates 1/7. Then the loss at every position is log 7 = **1.946**, and the perplexity is ==7.00==."}, {"title": "count table", "remove": ["u0", "ul0", "u1", "ul1", "u2", "ul2", "u3", "ul3", "u4", "ul4", "u5", "ul5", "u6", "ul6", "ut", "ul", "up"], "add": [{"id": "tt", "type": "text", "x": 24, "y": 196, "label": "counted table, one token back", "size": 20}, {"id": "r0", "type": "text", "x": 24, "y": 238, "label": "<s> → the 2/3 · a 1/3", "size": 19}, {"id": "r1", "type": "text", "x": 24, "y": 278, "label": "the → cat 1/2 · dog 1/2", "size": 19}, {"id": "r2", "type": "text", "x": 24, "y": 318, "label": "cat → sat 1/2 · ran 1/2", "tone": "red", "size": 19}, {"id": "r3", "type": "text", "x": 24, "y": 358, "label": "sat → <eos> 1", "size": 19}, {"id": "r4", "type": "text", "x": 424, "y": 238, "label": "dog → sat 1", "size": 19}, {"id": "r5", "type": "text", "x": 424, "y": 278, "label": "a → cat 1", "size": 19}, {"id": "r6", "type": "text", "x": 424, "y": 318, "label": "ran → <eos> 1", "size": 19}], "note": "The best table a model can have when it sees one token back is ==the counted ratios==: it makes the average loss over the 12 pairs as small as possible. After **cat**, two tokens each appear once, so it is 50/50.", "guess": {"ask": "The loss at 'cat → sat' is?", "choices": ["0", "0.693", "1.946"], "answer": ["0.693"]}}, {"title": "sentence 1", "remove": ["tt", "r0", "r1", "r2", "r3", "r4", "r5", "r6"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "the", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "cat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "sat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr0", "type": "box", "x": 24, "y": 214, "w": 178, "h": 44, "label": "<s> → the", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr1", "type": "box", "x": 210, "y": 214, "w": 178, "h": 44, "label": "the → cat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr2", "type": "box", "x": 396, "y": 214, "w": 178, "h": 44, "label": "cat → sat", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr3", "type": "box", "x": 582, "y": 214, "w": 178, "h": 44, "label": "sat → <eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pp0", "type": "text", "x": 30, "y": 284, "label": "p = 0.667", "size": 18}, {"id": "pl0", "type": "text", "x": 30, "y": 316, "label": "loss 0.405", "size": 18}, {"id": "pp1", "type": "text", "x": 216, "y": 284, "label": "p = 0.500", "size": 18}, {"id": "pl1", "type": "text", "x": 216, "y": 316, "label": "loss 0.693", "tone": "red", "size": 18}, {"id": "pp2", "type": "text", "x": 402, "y": 284, "label": "p = 0.500", "size": 18}, {"id": "pl2", "type": "text", "x": 402, "y": 316, "label": "loss 0.693", "tone": "red", "size": 18}, {"id": "pp3", "type": "text", "x": 588, "y": 284, "label": "p = 1.000", "size": 18}, {"id": "pl3", "type": "text", "x": 588, "y": 316, "label": "loss 0.000", "size": 18}, {"id": "pt", "type": "text", "x": 24, "y": 188, "label": "sentence 1, loss per position = log(1/p)", "size": 19}, {"id": "sum", "type": "text", "x": 24, "y": 372, "label": "sum 1.792: the unsure spots cost the most", "size": 19}], "note": "Score sentence 1 with this table. The loss is log(1/p), so p = 1 costs 0 and p = 0.5 costs **0.693**. The unsure spots (the → ?, cat → ?) cost the most."}, {"title": "average loss", "remove": ["pr0", "pr1", "pr2", "pr3", "pp0", "pl0", "pp1", "pl1", "pp2", "pl2", "pp3", "pl3", "pt", "sum"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "the", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "cat", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "sat", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "at", "type": "text", "x": 24, "y": 196, "label": "average loss over the 12 pairs", "size": 20}, {"id": "an0", "type": "text", "x": 24, "y": 248, "label": "before", "size": 19}, {"id": "ab0", "type": "box", "x": 190, "y": 230, "w": 300.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "av0", "type": "text", "x": 502.0, "y": 248, "label": "1.946 (perplexity 7.00)", "tone": "gray", "size": 19}, {"id": "an1", "type": "text", "x": 24, "y": 302, "label": "1 token back", "size": 19}, {"id": "ab1", "type": "box", "x": 190, "y": 284, "w": 60.2, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "av1", "type": "text", "x": 262.2, "y": 302, "label": "0.390 (perplexity 1.48)", "size": 19}, {"id": "an", "type": "text", "x": 24, "y": 410, "label": "after 'cat' it is still 50/50", "tone": "red", "size": 19}], "note": "Scoring all 12 pairs, the average loss falls from 1.946 to **0.390**, and the perplexity from 7.00 to 1.48. It can't reach 0, because one token back ==can't tell what follows cat==.", "guess": {"ask": "Looking two tokens back, the average loss?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes down"]}}, {"title": "2 tokens back", "add": [{"id": "an2", "type": "text", "x": 24, "y": 356, "label": "2 tokens back", "size": 19}, {"id": "ab2", "type": "box", "x": 190, "y": 338, "w": 42.3, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "av2", "type": "text", "x": 244.3, "y": 356, "label": "0.275 (perplexity 1.32)", "tone": "red", "size": 19}, {"id": "an", "type": "text", "x": 24, "y": 410, "label": "the cat → sat · a cat → ran (probability 1)", "tone": "red", "size": 19}], "note": "Look two tokens back and 'the cat' is followed by sat while 'a cat' is followed by ran. The average loss drops to **0.275**. ==The more context it sees==, the better it predicts."}]}
```
:::

Blue cells are the sentence or pairs being scored; red marks where the loss is large. Bar length is the average loss.

The numbers come from the code below. For a model that sees only the previous k tokens, the best possible table is the ratios counted in the corpus, because that table makes this corpus's average loss as small as it can be. Real models don't count; they shrink the same loss with gradient descent while looking at far longer context.

```python
import math
from collections import Counter, defaultdict

corpus = ["the cat sat", "the dog sat", "a cat ran"]
sents = [["<s>"] + s.split() + ["<eos>"] for s in corpus]

def examples(k):                     # (previous k tokens, the true next token) pairs
    return [(tuple(w[max(0, i - k):i]), w[i]) for w in sents for i in range(1, len(w))]

def train(k):                        # the best table a model seeing only k tokens back can have
    counts = defaultdict(Counter)
    for ctx, nxt in examples(k):
        counts[ctx][nxt] += 1
    return lambda ctx, nxt: counts[ctx][nxt] / sum(counts[ctx].values())

def avg_loss(k, prob):               # average of log(1/p) over positions
    pairs = examples(k)
    return sum(math.log(1 / prob(ctx, nxt)) for ctx, nxt in pairs) / len(pairs)

vocab = {nxt for _, nxt in examples(1)}
print("training pairs:", len(examples(1)), "| next-token candidates:", len(vocab))
for name, k, prob in [("before training (all 1/7)", 1, lambda c, n: 1 / len(vocab)),
                      ("1 token back", 1, train(1)), ("2 tokens back", 2, train(2))]:
    loss = avg_loss(k, prob)
    print(f"{name}: average loss {loss:.3f}, perplexity {math.exp(loss):.2f}")

p1 = train(1)
for ctx, nxt in examples(1)[:4]:
    print(f"  {ctx[0]} -> {nxt}: p={p1(ctx, nxt):.3f}, loss {math.log(1 / p1(ctx, nxt)):.3f}")
```

Output

```text
training pairs: 12 | next-token candidates: 7
before training (all 1/7): average loss 1.946, perplexity 7.00
1 token back: average loss 0.390, perplexity 1.48
2 tokens back: average loss 0.275, perplexity 1.32
  <s> -> the: p=0.667, loss 0.405
  the -> cat: p=0.500, loss 0.693
  cat -> sat: p=0.500, loss 0.693
  sat -> <eos>: p=1.000, loss 0.000
```

At real scale: the GPT-3 paper trained 8 models from 125 million to 175 billion parameters, **all on 300 billion tokens**, using sequences that fill the full 2048-token context (Table 2.1, Appendix B). Each part of the data was sampled at its own rate, so over those 300 billion tokens some data was seen up to 3.4 times and some was never seen in full (§2.2). Chinchilla trained 70B parameters on 1.4 trillion tokens (Hoffmann et al. Table 1).

## Why it works

1. The loss is log(1/p), so giving the answer nearly all the probability costs almost 0, while giving it little is punished hard.
2. To lower the average loss, then, probability must go to the continuations that come up often. The counted ratios are exactly that.
3. If the corpus itself forks (after "cat" comes sat or ran), the loss can't reach 0. Seeing more context removes forks, so the loss drops further.
4. Each position is scored on its own, so with a causal mask every position of a sentence can be trained in one forward pass.

## Where it breaks

- **It doesn't learn to follow instructions**: a pretrained model writes "plausible next text". Asked a question, it may continue with a similar question instead of an answer. SFT and preference learning fix that.
- **The data's limits are the model's limits**: it knows no facts newer than its corpus, and it learns the corpus's biases and mistakes too.
- **Evaluation contamination**: if web-scraped data contains test questions, scores can be inflated. The GPT-3 abstract itself flags datasets with methodological issues tied to training on large web corpora.
- **A low loss can still be wrong**: the loss measures only how closely the model continues the original text.

## Check yourself

::: check
If the right token's probability rises from 0.2 to 0.4, how much does that position's loss shrink?

From log(1/0.2) ≈ 1.609 to log(1/0.4) ≈ 0.916, about 0.693 (= log 2). Doubling the probability always cuts the loss by log 2.
:::

::: check
Nobody labeled anything, yet it counts as "supervised". Explain why in your own words.

The next token of the original text is the answer. Shift the text by one and input-answer pairs appear by themselves.
:::

::: check
Rebuild it without looking: score sentence 3 of the corpus (a cat ran) with the one-token-back table. What is the total loss?

The '<s> → a' spot has probability 1/3, so 1.099; 'a → cat' has 1, so 0; 'cat → ran' has 1/2, so 0.693; 'ran → <eos>' has 1, so 0. The total is about 1.792.
:::
