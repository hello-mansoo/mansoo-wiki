---
{
  "title": "Prompting · in-context learning (zero-/one-/few-shot)",
  "summary": "Leave the weights alone and put a task description and examples in the prompt, so the model follows the pattern."
}
---
## Why bother?

Have you ever pasted two or three examples into a chatbot with "answer in this format"? Nobody retrained the model, yet the answer follows the examples. How?

Collecting data and fine-tuning for every new task costs time and money. The GPT-3 paper (Brown et al., 2020) showed that, much as people can pick up a new language task from a few examples or a simple instruction, a large enough language model can do a task from the description and examples in its prompt **without changing its weights at all**. This is called **in-context learning**.

## Names first

- **Prompt**: the whole text fed to the model, holding the task description, examples and the actual question.
- **Demonstration**: an example shaped like "input => output". Figure 2.1 of the GPT-3 paper shows English-to-French examples such as "sea otter => loutre de mer".
- **Zero-shot**: only the task description, no examples.
- **One-shot**: the task description and 1 example.
- **Few-shot**: several examples. The GPT-3 paper used as many as fit in the context (2048 tokens), typically 10 to 100 (§2).
- **No gradient updates**: the weights are not adjusted the way training would. GPT-3 was evaluated this way on every task (Abstract).

Think of the worked example printed at the top of an exam. The student's skill (the weights) doesn't change, but the example shows how this question is meant to be answered.

## Step by step

What happens inside a real model is far more complicated, so we use a toy model with just two rules to see the core idea. ① Its weights hold a frozen lean of "positive 0.6 : negative 0.4". ② Each example in the prompt that shares a word with the question pulls the score toward its own label by +1. Both rules stay fixed throughout; only the examples in the prompt change.

::: sketch
```json
{"caption": "Weights untouched, examples added to the prompt one at a time: the toy model's answer changes", "kind": "frames", "width": 800, "height": 430, "frames": [{"title": "0-shot", "add": [{"id": "ph", "type": "text", "x": 24, "y": 40, "label": "prompt", "size": 20}, {"id": "l0", "type": "text", "x": 24, "y": 84, "label": "Pick the review's sentiment.", "tone": "gray", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 124, "label": "bland taste =>", "tone": "red", "size": 20}, {"id": "bh", "type": "text", "x": 450, "y": 40, "label": "model's answer", "size": 20}, {"id": "bn0", "type": "text", "x": 450, "y": 102, "label": "positive", "size": 19}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 90.0, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 668.0, "y": 102, "label": "0.600", "tone": "red", "size": 19}, {"id": "bn1", "type": "text", "x": 450, "y": 162, "label": "negative", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 60.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 638.0, "y": 162, "label": "0.400", "size": 19}, {"id": "ans", "type": "text", "x": 450, "y": 236, "label": "→ positive (wrong)", "tone": "red", "size": 20}, {"id": "sep", "type": "line", "x": 24, "y": 300, "x2": 776, "y2": 300, "tone": "gray"}, {"id": "w1", "type": "text", "x": 24, "y": 330, "label": "weights (fixed): lean 0.6 : 0.4 · +1 per similar example", "tone": "gray", "size": 18}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "examples in this request: 0", "size": 19}], "note": "A toy model. Its weights hold a frozen lean of 'positive 0.6 : negative 0.4'. Asked \"bland taste\" with no examples, it says **positive, 0.600**: ==a wrong answer==.", "guess": {"ask": "Add 'great taste => positive'. Positive's probability?", "choices": ["goes up", "stays", "goes down"], "answer": ["goes up"]}}, {"title": "1-shot", "add": [{"id": "d0", "type": "text", "x": 24, "y": 124, "label": "great taste => positive", "tone": "blue", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 164, "label": "bland taste =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 120.5, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 698.5, "y": 102, "label": "0.803", "tone": "red", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 29.5, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 607.5, "y": 162, "label": "0.197", "size": 19}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "examples in this request: 1", "size": 19}], "note": "We add the example \"great taste => positive\". It shares \"taste\" with the query, so it pulls +1 toward positive. Positive rises to **0.803**: ==even more wrong==. Which examples you pick matters."}, {"title": "2-shot", "add": [{"id": "d1", "type": "text", "x": 24, "y": 164, "label": "bland service => negative", "tone": "blue", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 204, "label": "bland taste =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 90.0, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 668.0, "y": 102, "label": "0.600", "tone": "red", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 60.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 638.0, "y": 162, "label": "0.400", "size": 19}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "examples in this request: 2", "size": 19}], "note": "Add \"bland service => negative\". It shares \"bland\", so +1 toward negative. The two sides cancel and we are back to **0.600**.", "guess": {"ask": "Add 'bland price => negative' too. The answer?", "choices": ["positive", "negative"], "answer": ["negative"]}}, {"title": "3-shot", "add": [{"id": "d2", "type": "text", "x": 24, "y": 204, "label": "bland price => negative", "tone": "blue", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 244, "label": "bland taste =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 53.3, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 631.3, "y": 102, "label": "0.356", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 96.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 674.7, "y": 162, "label": "0.644", "tone": "red", "size": 19}, {"id": "ans", "type": "text", "x": 450, "y": 236, "label": "→ negative (right)", "tone": "red", "size": 20}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "examples in this request: 3", "size": 19}], "note": "Add \"bland price => negative\" too, and negative gets +2. At **0.644** for negative, ==the answer flips==. The weights never changed once.", "guess": {"ask": "Next request, all examples removed?", "choices": ["stays negative", "back to positive"], "answer": ["back to positive"]}}, {"title": "next request", "remove": ["d0", "d1", "d2"], "add": [{"id": "q", "type": "text", "x": 24, "y": 124, "label": "bland taste =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 90.0, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 668.0, "y": 102, "label": "0.600", "tone": "red", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 60.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 638.0, "y": 162, "label": "0.400", "size": 19}, {"id": "ans", "type": "text", "x": 450, "y": 236, "label": "→ positive (wrong)", "tone": "red", "size": 20}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "examples in this request: 0", "size": 19}], "note": "In the next request, without the examples, it is back to positive **0.600**. The examples lived only in that request's prompt, so ==nothing stays==."}]}
```
:::

The red line is the real question; blue lines are examples that share a word with it. The bars on the right are the probabilities the model gives the two labels.

```python
import math

PRIOR = {"positive": 0.6, "negative": 0.4}   # a lean frozen in by pretraining (weights, fixed)
PULL = 1.0                                   # how hard one similar example pulls (fixed)

def predict(demos, query):
    words = set(query.split())
    score = {lab: math.log(p) for lab, p in PRIOR.items()}
    for text, lab in demos:
        if words & set(text.split()):        # only examples sharing a word with the query
            score[lab] += PULL
    total = sum(math.exp(v) for v in score.values())
    return {lab: math.exp(v) / total for lab, v in score.items()}

def build_prompt(demos, query):
    lines = ["Pick the review's sentiment."] + [f"{t} => {l}" for t, l in demos] + [f"{query} =>"]
    return "\n".join(lines)

demos = [("great taste", "positive"), ("bland service", "negative"), ("bland price", "negative")]
query = "bland taste"
for k in range(4):                           # 0, 1, 2, 3 examples
    p = predict(demos[:k], query)
    print(f"{k}-shot: positive {p['positive']:.3f}, negative {p['negative']:.3f} -> {max(p, key=p.get)}")
print(build_prompt(demos, query))
```

Output

```text
0-shot: positive 0.600, negative 0.400 -> positive
1-shot: positive 0.803, negative 0.197 -> positive
2-shot: positive 0.600, negative 0.400 -> positive
3-shot: positive 0.356, negative 0.644 -> negative
Pick the review's sentiment.
great taste => positive
bland service => negative
bland price => negative
bland taste =>
```

`PRIOR` and `PULL` never changed, yet the answer went from positive to negative. Real models often do better with more examples too: GPT-3 175B reached 64.3% zero-shot, 68.0% one-shot and 71.2% few-shot accuracy on the trivia question-answering dataset TriviaQA (§1).

## Compared with

:::: compare
::: col
**In-context learning**

Examples go into the prompt. The weights stay the same, so the effect ends with the request. Quick to set up, but every request spends context space and processing cost on the examples.
:::
::: col
**Supervised fine-tuning (SFT)**

Examples adjust the weights, so the effect carries over to later requests. Collecting data and training cost something, but no examples are needed per request.
:::
::::

## Where it breaks

- **It is sensitive to the examples**: Zhao et al. (2021) report that changing just the prompt format, the chosen examples, or **their order** can swing GPT-3's few-shot accuracy from near chance to near state of the art. They point to a lean toward answers near the end of the prompt or answers common in pretraining data. In the toy above, too, the first example alone made the answer more wrong.
- **It uses up context**: longer examples leave less room for the real input and raise processing cost (prefill).
- **Nothing stays**: when the request ends, so does the examples' effect. They must be sent again every time.
- **It doesn't work for every task**: the GPT-3 paper notes datasets where few-shot learning still struggles (Abstract).

## Check yourself

::: check
A few-shot prompt improved the results. In the next request you leave the examples out. What happens, and why?

The effect is gone. The weights never changed; the examples were only in that request's prompt.
:::

::: check
Swapping just the order of two examples changed the answer. Which study looked at this, and what cause did it name?

Zhao et al. (2021), "Calibrate Before Use". They blame the model's lean toward answers near the end of the prompt or answers common in its pretraining data.
:::

::: check
Redo it without looking: give the toy model only the example "bland service => negative". What is the answer?

Only negative gets +1, so the scores are positive log 0.6 and negative log 0.4 + 1. With e, the base of the natural log (about 2.718), the probability of negative is 0.4 × e ÷ (0.6 + 0.4 × e) ≈ 0.644, so the answer is negative. With the same examples, which one comes first decides the one-shot answer.
:::
