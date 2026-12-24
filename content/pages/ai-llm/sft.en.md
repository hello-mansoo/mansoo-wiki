---
{
  "title": "Supervised fine-tuning (SFT)",
  "summary": "Train a bit more on human-written 'instruction → good answer' examples so the model learns to answer in form."
}
---
## Why bother?

Ask a model that has only been pretrained "What is the capital of Korea?" and what happens? It may carry on with a string of similar questions instead of answering. It learned to continue text plausibly, never the promise to "answer the question".

The InstructGPT paper (Ouyang et al., 2022) starts from the same point: making models bigger does not by itself make them follow a user's intent, and they can give untruthful, harmful or unhelpful answers. **Supervised fine-tuning (SFT)** trains a pretrained model a little more on "instruction → good answer" examples written by people. Afterwards, given an instruction, the model replies in the form of an answer.

## Names first

- **Demonstration data**: a model answer written by a person for each prompt. InstructGPT's SFT data has about 13 thousand training prompts (§3.2).
- **Prompt-completion format**: storing each example in two parts, the "prompt" and the "completion" (the answer).
- **Loss mask**: a marker choosing which positions count toward the loss. It is used to skip prompt positions and count only answer positions.
- **Negative log-likelihood (NLL)**: if the model gave the right token probability p, it is −log p. The same as cross-entropy.

Think of pretraining as having read lots of books, and SFT as practicing with an answer key until "when a question comes, answer like this" becomes habit.

## Step by step

SFT is step 1 of InstructGPT's three. Labelers write model answers to prompts, and GPT-3 is trained on them with supervised learning to make the SFT model (§3.1, Figure 2). The training rule is the same as in pretraining: at each position, lower −log p of the next true token. What differs is **which positions count**.

We start with one example pair and the probability the model gave each target token (values chosen for illustration).

::: sketch
```json
{"caption": "One SFT pair joined into a line; masking the prompt positions moves the mean loss from 1.291 to 0.415", "kind": "frames", "width": 800, "height": 440, "frames": [{"title": "one pair", "add": [{"id": "lp", "type": "text", "x": 24, "y": 70, "label": "one training example", "size": 20}, {"id": "bp", "type": "box", "x": 24, "y": 100, "w": 360, "h": 64, "label": "prompt: Q: capital? A:", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "br", "type": "box", "x": 410, "y": 100, "w": 360, "h": 64, "label": "completion: Seoul .", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "n1", "type": "text", "x": 24, "y": 220, "label": "the answer a person (labeler) wrote", "size": 19}, {"id": "n2", "type": "text", "x": 24, "y": 260, "label": "SFT joins the two into one line to train", "size": 19}], "note": "An SFT training example is ==a prompt paired with a model answer==. After \"Q: capital? A:\" comes the answer a person wrote, \"Seoul.\""}, {"title": "shift by one", "remove": ["lp", "bp", "br"], "add": [{"id": "li", "type": "text", "x": 24, "y": 118.0, "label": "input", "size": 19}, {"id": "lt", "type": "text", "x": 24, "y": 198.0, "label": "target", "size": 19}, {"id": "i0", "type": "box", "x": 120, "y": 96, "w": 100, "h": 44, "label": "<s>", "size": 18}, {"id": "t0", "type": "box", "x": 120, "y": 176, "w": 100, "h": 44, "label": "Q:", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "a0", "type": "arrow", "x": 170.0, "y": 144, "x2": 170.0, "y2": 172, "tone": "gray"}, {"id": "i1", "type": "box", "x": 228, "y": 96, "w": 100, "h": 44, "label": "Q:", "size": 18}, {"id": "t1", "type": "box", "x": 228, "y": 176, "w": 100, "h": 44, "label": "capital?", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "a1", "type": "arrow", "x": 278.0, "y": 144, "x2": 278.0, "y2": 172, "tone": "gray"}, {"id": "i2", "type": "box", "x": 336, "y": 96, "w": 100, "h": 44, "label": "capital?", "size": 18}, {"id": "t2", "type": "box", "x": 336, "y": 176, "w": 100, "h": 44, "label": "A:", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "a2", "type": "arrow", "x": 386.0, "y": 144, "x2": 386.0, "y2": 172, "tone": "gray"}, {"id": "i3", "type": "box", "x": 444, "y": 96, "w": 100, "h": 44, "label": "A:", "size": 18}, {"id": "t3", "type": "box", "x": 444, "y": 176, "w": 100, "h": 44, "label": "Seoul", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a3", "type": "arrow", "x": 494.0, "y": 144, "x2": 494.0, "y2": 172, "tone": "gray"}, {"id": "i4", "type": "box", "x": 552, "y": 96, "w": 100, "h": 44, "label": "Seoul", "size": 18}, {"id": "t4", "type": "box", "x": 552, "y": 176, "w": 100, "h": 44, "label": ".", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a4", "type": "arrow", "x": 602.0, "y": 144, "x2": 602.0, "y2": 172, "tone": "gray"}, {"id": "i5", "type": "box", "x": 660, "y": 96, "w": 100, "h": 44, "label": ".", "size": 18}, {"id": "t5", "type": "box", "x": 660, "y": 176, "w": 100, "h": 44, "label": "<eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a5", "type": "arrow", "x": 710.0, "y": 144, "x2": 710.0, "y2": 172, "tone": "gray"}, {"id": "n1", "type": "text", "x": 24, "y": 270, "label": "at each position, the next token is the target", "size": 19}, {"id": "n2", "type": "text", "x": 24, "y": 310, "label": "gray: prompt part · blue: answer part", "size": 19}], "note": "Join the two into one line and shift by one: at each position the very next token is the target. ==The same shape as pretraining==. The difference is that the first half of the targets belongs to the prompt."}, {"title": "probabilities", "remove": ["n1", "n2"], "add": [{"id": "v0", "type": "box", "x": 150, "y": 334.5, "w": 40, "h": 5.5, "tone": "gray", "fill": "hachure"}, {"id": "vl0", "type": "text", "x": 138, "y": 362, "label": "0.05", "size": 18}, {"id": "v1", "type": "box", "x": 258, "y": 329.0, "w": 40, "h": 11.0, "tone": "gray", "fill": "hachure"}, {"id": "vl1", "type": "text", "x": 246, "y": 362, "label": "0.10", "size": 18}, {"id": "v2", "type": "box", "x": 366, "y": 307.0, "w": 40, "h": 33.0, "tone": "gray", "fill": "hachure"}, {"id": "vl2", "type": "text", "x": 354, "y": 362, "label": "0.30", "size": 18}, {"id": "v3", "type": "box", "x": 474, "y": 296.0, "w": 40, "h": 44.0, "tone": "blue", "fill": "hachure"}, {"id": "vl3", "type": "text", "x": 462, "y": 362, "label": "0.40", "size": 18}, {"id": "v4", "type": "box", "x": 582, "y": 252.0, "w": 40, "h": 88.0, "tone": "blue", "fill": "hachure"}, {"id": "vl4", "type": "text", "x": 570, "y": 362, "label": "0.80", "size": 18}, {"id": "v5", "type": "box", "x": 690, "y": 241.0, "w": 40, "h": 99.0, "tone": "blue", "fill": "hachure"}, {"id": "vl5", "type": "text", "x": 678, "y": 362, "label": "0.90", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 300, "label": "p", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "the probability p the model gave each target", "size": 19}], "note": "These are the probabilities the model gave each target token. Question tokens (**0.05**, 0.10) are hard to guess; answer tokens get 0.40 to 0.90.", "guess": {"ask": "Which target token has the biggest loss?", "choices": ["Q:", "A:", "Seoul"], "answer": ["Q:"]}}, {"title": "loss per token", "add": [{"id": "v0", "type": "box", "x": 150, "y": 244.1365672462723, "w": 40, "h": 95.9, "tone": "red", "fill": "hachure"}, {"id": "vl0", "type": "text", "x": 138, "y": 362, "label": "2.996", "tone": "red", "size": 18}, {"id": "v1", "type": "box", "x": 258, "y": 266.31727702419056, "w": 40, "h": 73.7, "tone": "red", "fill": "hachure"}, {"id": "vl1", "type": "text", "x": 246, "y": 362, "label": "2.303", "tone": "red", "size": 18}, {"id": "v2", "type": "box", "x": 366, "y": 301.47287026157005, "w": 40, "h": 38.5, "tone": "gray", "fill": "hachure"}, {"id": "vl2", "type": "text", "x": 354, "y": 362, "label": "1.204", "size": 18}, {"id": "v3", "type": "box", "x": 474, "y": 310.67869658002707, "w": 40, "h": 29.3, "tone": "blue", "fill": "hachure"}, {"id": "vl3", "type": "text", "x": 462, "y": 362, "label": "0.916", "size": 18}, {"id": "v4", "type": "box", "x": 582, "y": 332.8594063579453, "w": 40, "h": 7.1, "tone": "blue", "fill": "hachure"}, {"id": "vl4", "type": "text", "x": 570, "y": 362, "label": "0.223", "size": 18}, {"id": "v5", "type": "box", "x": 690, "y": 336, "w": 40, "h": 4, "tone": "blue", "fill": "hachure"}, {"id": "vl5", "type": "text", "x": 678, "y": 362, "label": "0.105", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 300, "label": "−log p", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "loss = −log p: the smaller p, the bigger", "size": 19}], "note": "The loss is −log p. \"Q:\", at probability 0.05, costs the most: **2.996**. What a user will ask is ==hard to predict in the first place==.", "guess": {"ask": "Counting all 6, the mean loss is?", "choices": ["0.415", "1.291", "2.996"], "answer": ["1.291"]}}, {"title": "count them all", "add": [{"id": "ft", "type": "text", "x": 24, "y": 410, "label": "all 6: mean 1.291 · 84% of it from the prompt", "tone": "red", "size": 19}], "note": "Counting all 6, the mean loss is **1.291**, and **84%** of it comes from prompt tokens. Training would spend its effort ==predicting questions==.", "guess": {"ask": "Counting only the 3 answer tokens, the mean is?", "choices": ["0.415", "1.291"], "answer": ["0.415"]}}, {"title": "answer only", "remove": ["v0", "v1", "v2"], "add": [{"id": "t0", "type": "box", "x": 120, "y": 176, "w": 100, "h": 44, "label": "(masked)", "tone": "gray", "size": 18}, {"id": "t1", "type": "box", "x": 228, "y": 176, "w": 100, "h": 44, "label": "(masked)", "tone": "gray", "size": 18}, {"id": "t2", "type": "box", "x": 336, "y": 176, "w": 100, "h": 44, "label": "(masked)", "tone": "gray", "size": 18}, {"id": "vl0", "type": "text", "x": 138, "y": 362, "label": "skip", "tone": "gray", "size": 18}, {"id": "vl1", "type": "text", "x": 246, "y": 362, "label": "skip", "tone": "gray", "size": 18}, {"id": "vl2", "type": "text", "x": 354, "y": 362, "label": "skip", "tone": "gray", "size": 18}, {"id": "v3", "type": "box", "x": 474, "y": 310.7, "w": 40, "h": 29.3, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "box", "x": 582, "y": 332.9, "w": 40, "h": 7.1, "tone": "blue", "fill": "hachure"}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "answer tokens only: mean 0.415", "tone": "blue", "size": 19}], "note": "Leave the prompt positions out of the loss (a loss mask) and only the 3 answer tokens remain, with mean **0.415**. Now the gradient moves the weights ==only toward writing good answers==."}]}
```
:::

The top row is what goes into the model, the bottom row the target at each position. Gray is the prompt's part, blue the answer's, and red marks positions with a particularly large loss.

```python
import math

tokens = [("Q:", 0.05, "prompt"), ("capital?", 0.10, "prompt"), ("A:", 0.30, "prompt"),
          ("Seoul", 0.40, "response"), (".", 0.80, "response"), ("<eos>", 0.90, "response")]

def total_nll(rows):                 # add up -log p for each token
    return sum(-math.log(p) for _, p, _ in rows)

resp = [r for r in tokens if r[2] == "response"]
print(f"mean loss over all tokens     : {total_nll(tokens) / len(tokens):.3f}  ({len(tokens)} tokens)")
print(f"mean loss over response tokens: {total_nll(resp) / len(resp):.3f}  ({len(resp)} tokens)")
print(f"prompt's share when counting all: {1 - total_nll(resp) / total_nll(tokens):.0%}")
```

Output

```text
mean loss over all tokens     : 1.291  (6 tokens)
mean loss over response tokens: 0.415  (3 tokens)
prompt's share when counting all: 84%
```

Counting everything, 84% of the loss comes from question tokens, so training would spend its effort on "predicting the user's question". Counting only the answer puts the whole loss on "writing a good answer".

Libraries do this too. Hugging Face's TRL library (v1.20.0 docs) by default computes the loss only on completion tokens for prompt-completion data, and counts the whole sequence if you set `completion_only_loss=False`. For conversational data, setting `assistant_only_loss=True` puts the loss on the assistant's replies only.

## Where it breaks

- **Imitation has limits**: SFT learns to copy the example answers. It doesn't use comparisons such as which of two answers is better. That is why InstructGPT adds steps 2 and 3 (a reward model and reinforcement learning).
- **Data quality is the ceiling**: a little over ten thousand examples set the tone and format. If the examples are wrong, the model learns the wrong format.
- **It can forget**: training long on narrow data can erode general skills from pretraining. InstructGPT mixes pretraining data back in at a later step to handle performance drops on public natural language processing (NLP) datasets (PPO-ptx, §3.5).
- **Library defaults change**: the loss-mask defaults above are from the TRL v1.20.0 docs read on 2026-12-21.

## Check yourself

::: check
SFT uses the same loss formula as pretraining. Why does the model's behavior change anyway?

The data changes to "instruction → model answer" pairs, and usually only answer tokens count toward the loss. The same formula makes the model imitate text from a different distribution.
:::

::: check
What happens in the example above if prompt tokens count toward the loss too?

The mean loss rises from 0.415 to 1.291, and 84% of it comes from failing to predict the question. Training splits its effort between predicting questions and writing answers.
:::

::: check
Redraw it without looking: split one example into an input row and a target row, and circle only the cells that count toward the loss.

The input runs from <s> to just before the last answer token; the target row is the same line shifted by one. Circle only the 3 answer tokens in the target row (Seoul, ., <eos>).
:::
