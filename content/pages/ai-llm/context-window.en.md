---
{
  "title": "Context window",
  "summary": "The most tokens a model can look at in one go. Past that, the oldest part is cut off."
}
---
## Why bother?

Talk to a chatbot long enough and it can seem to forget the name you told it at the start. Why does that happen?

A model can look at only so many tokens at once. That limit is the **context window**. For example, every GPT-3 model sees up to 2048 tokens (Brown et al. §2.1). The limit applies to what you send (the prompt) and the answer the model writes **together**. Go over it and you either get an error or, often, the oldest part is cut off. To the model, the cut text never existed.

## Names first

- **Token**: the unit a model reads text in. It may be a whole word or a piece of one.
- **Context window**: the most tokens a model can see in one computation (one forward pass).
- **Truncation**: throwing away whatever goes over the limit. Usually the oldest part at the front goes.
- **Attention score table**: a (tokens × tokens) table saying how much each token looks at every other one. It is computed once per layer and per head.
- **KV cache**: memory holding the earlier tokens' results (keys K and values V) while the answer is written. It grows in direct proportion to the number of tokens.

Think of the context window as a whiteboard with a fixed number of lines. To write something new, you have to wipe the oldest line first.

## Step by step

Picture a tiny model with an 8-token window. It starts empty. Each time a turn of the conversation arrives, one rule applies: **add the new tokens at the right end, and if there are more than 8, remove the oldest first.**

::: sketch
```json
{"caption": "A conversation filling an 8-token context window; each overflow pushes out the oldest tokens", "kind": "frames", "width": 800, "height": 384, "frames": [{"title": "empty window", "add": [{"id": "ttl", "type": "text", "x": 28, "y": 36, "label": "context window = 8 tokens", "size": 22}, {"id": "cnt", "type": "text", "x": 28, "y": 312, "label": "tokens in 0 · in the window 0 · dropped 0", "size": 20}, {"id": "dlab", "type": "text", "x": 28, "y": 225, "label": "dropped", "tone": "gray", "size": 18}, {"id": "lg1", "type": "text", "x": 28, "y": 352, "label": "black: user", "size": 18}, {"id": "lg2", "type": "text", "x": 200, "y": 352, "label": "blue: model", "tone": "blue", "size": 18}, {"id": "lg3", "type": "text", "x": 380, "y": 352, "label": "gray slot: empty", "tone": "gray", "size": 18}, {"id": "s0", "type": "box", "x": 28, "y": 100, "w": 90, "h": 56, "tone": "gray"}, {"id": "s1", "type": "box", "x": 121, "y": 100, "w": 90, "h": 56, "tone": "gray"}, {"id": "s2", "type": "box", "x": 214, "y": 100, "w": 90, "h": 56, "tone": "gray"}, {"id": "s3", "type": "box", "x": 307, "y": 100, "w": 90, "h": 56, "tone": "gray"}, {"id": "s4", "type": "box", "x": 400, "y": 100, "w": 90, "h": 56, "tone": "gray"}, {"id": "s5", "type": "box", "x": 493, "y": 100, "w": 90, "h": 56, "tone": "gray"}, {"id": "s6", "type": "box", "x": 586, "y": 100, "w": 90, "h": 56, "tone": "gray"}, {"id": "s7", "type": "box", "x": 679, "y": 100, "w": 90, "h": 56, "tone": "gray"}], "note": "The window has room for **8 tokens**, all empty for now. New tokens join at the right end; when it overflows, tokens leave from ==the far left (the oldest)==.", "guess": {"ask": "After the user sends 3 tokens, how many slots are free?", "choices": ["3", "5", "8"], "answer": ["5"]}}, {"title": "user, 3 tokens", "add": [{"id": "cnt", "type": "text", "x": 28, "y": 312, "label": "tokens in 3 · in the window 3 · dropped 0", "size": 20}, {"id": "s0", "type": "box", "x": 28, "y": 100, "w": 90, "h": 56, "label": "my", "size": 18}, {"id": "s1", "type": "box", "x": 121, "y": 100, "w": 90, "h": 56, "label": "name's", "size": 18}, {"id": "s2", "type": "box", "x": 214, "y": 100, "w": 90, "h": 56, "label": "Minsu", "size": 18}, {"id": "new", "type": "line", "x": 34, "y": 86, "x2": 298, "y2": 86, "label": "+3 user", "size": 18}], "note": "The user sends \"my name's Minsu\". Three tokens fill slots from the left. **5 slots** are left."}, {"title": "model, 1 token", "add": [{"id": "cnt", "type": "text", "x": 28, "y": 312, "label": "tokens in 4 · in the window 4 · dropped 0", "size": 20}, {"id": "s3", "type": "box", "x": 307, "y": 100, "w": 90, "h": 56, "label": "hi", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "new", "type": "line", "x": 313, "y": 86, "x2": 391, "y2": 86, "tone": "blue", "label": "+1 model", "size": 18}], "note": "The model answers \"hi\". The model's own tokens go into ==the same window==. Four slots are full now."}, {"title": "user, 3 tokens", "add": [{"id": "cnt", "type": "text", "x": 28, "y": 312, "label": "tokens in 7 · in the window 7 · dropped 0", "size": 20}, {"id": "s4", "type": "box", "x": 400, "y": 100, "w": 90, "h": 56, "label": "how's", "size": 18}, {"id": "s5", "type": "box", "x": 493, "y": 100, "w": 90, "h": 56, "label": "the", "size": 18}, {"id": "s6", "type": "box", "x": 586, "y": 100, "w": 90, "h": 56, "label": "weather", "size": 18}, {"id": "new", "type": "line", "x": 406, "y": 86, "x2": 670, "y2": 86, "label": "+3 user", "size": 18}], "note": "The user asks \"how's the weather\". Seven are full; only **1 slot** is free.", "guess": {"ask": "When the model writes 2 tokens, what falls out?", "choices": ["nothing", "my", "my, name's"], "answer": ["my"]}}, {"title": "model, 2 tokens", "add": [{"id": "cnt", "type": "text", "x": 28, "y": 312, "label": "tokens in 9 · in the window 8 · dropped 1", "size": 20}, {"id": "s0", "type": "box", "x": 28, "y": 100, "w": 90, "h": 56, "label": "name's", "size": 18}, {"id": "s1", "type": "box", "x": 121, "y": 100, "w": 90, "h": 56, "label": "Minsu", "size": 18}, {"id": "s2", "type": "box", "x": 214, "y": 100, "w": 90, "h": 56, "label": "hi", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s3", "type": "box", "x": 307, "y": 100, "w": 90, "h": 56, "label": "how's", "size": 18}, {"id": "s4", "type": "box", "x": 400, "y": 100, "w": 90, "h": 56, "label": "the", "size": 18}, {"id": "s5", "type": "box", "x": 493, "y": 100, "w": 90, "h": 56, "label": "weather", "size": 18}, {"id": "s6", "type": "box", "x": 586, "y": 100, "w": 90, "h": 56, "label": "sunny", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s7", "type": "box", "x": 679, "y": 100, "w": 90, "h": 56, "label": "today", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "new", "type": "line", "x": 592, "y": 86, "x2": 763, "y2": 86, "tone": "blue", "label": "+2 model", "size": 18}, {"id": "d0", "type": "box", "x": 180, "y": 200, "w": 90, "h": 50, "label": "my", "tone": "red", "fill": "hachure", "size": 18}, {"id": "out", "type": "arrow", "x": 73.0, "y": 162, "x2": 190, "y2": 204, "tone": "red"}], "note": "The model writes 2 tokens, \"sunny today\". That makes 9, one too many. The oldest token, **my**, is pushed out of the window.", "guess": {"ask": "After 3 more question tokens, where is 'Minsu'?", "choices": ["still inside", "pushed out"], "answer": ["pushed out"]}}, {"title": "user, 3 tokens", "add": [{"id": "cnt", "type": "text", "x": 28, "y": 312, "label": "tokens in 12 · in the window 8 · dropped 4", "size": 20}, {"id": "s0", "type": "box", "x": 28, "y": 100, "w": 90, "h": 56, "label": "how's", "size": 18}, {"id": "s1", "type": "box", "x": 121, "y": 100, "w": 90, "h": 56, "label": "the", "size": 18}, {"id": "s2", "type": "box", "x": 214, "y": 100, "w": 90, "h": 56, "label": "weather", "size": 18}, {"id": "s3", "type": "box", "x": 307, "y": 100, "w": 90, "h": 56, "label": "sunny", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s4", "type": "box", "x": 400, "y": 100, "w": 90, "h": 56, "label": "today", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s5", "type": "box", "x": 493, "y": 100, "w": 90, "h": 56, "label": "what's", "size": 18}, {"id": "s6", "type": "box", "x": 586, "y": 100, "w": 90, "h": 56, "label": "my", "size": 18}, {"id": "s7", "type": "box", "x": 679, "y": 100, "w": 90, "h": 56, "label": "name", "size": 18}, {"id": "new", "type": "line", "x": 499, "y": 86, "x2": 763, "y2": 86, "label": "+3 user", "size": 18}, {"id": "d0", "type": "box", "x": 180, "y": 200, "w": 90, "h": 50, "label": "my", "tone": "gray", "size": 18}, {"id": "d1", "type": "box", "x": 273, "y": 200, "w": 90, "h": 50, "label": "name's", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d2", "type": "box", "x": 366, "y": 200, "w": 90, "h": 50, "label": "Minsu", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d3", "type": "box", "x": 459, "y": 200, "w": 90, "h": 50, "label": "hi", "tone": "red", "fill": "hachure", "size": 18}], "note": "The user asks \"what's my name\". Three more overflow, so **name's, Minsu, hi** are pushed out together."}, {"title": "the name is gone", "remove": ["out"], "add": [{"id": "d1", "type": "box", "x": 273, "y": 200, "w": 90, "h": 50, "label": "name's", "tone": "gray", "size": 18}, {"id": "d3", "type": "box", "x": 459, "y": 200, "w": 90, "h": 50, "label": "hi", "tone": "gray", "size": 18}, {"id": "why", "type": "text", "x": 326, "y": 272, "label": "the name is outside", "tone": "red", "size": 18}], "note": "12 tokens came in, but only 8 are in the window. The name (**Minsu**) is outside, so the model ==has no way to see it==. It didn't forget; it simply can't see it."}]}
```
:::

Black tokens are the user's and blue ones are the model's. The row below holds tokens pushed out of the window; red marks the ones pushed out just now.

Here it is in code. Python's `deque(maxlen=8)` drops its front item by itself when something new is added while it is full.

```python
from collections import deque

WINDOW = 8
window = deque(maxlen=WINDOW)          # when full, the oldest token falls out by itself
turns = [("user", ["my", "name's", "Minsu"]),
         ("model", ["hi"]),
         ("user", ["how's", "the", "weather"]),
         ("model", ["sunny", "today"]),
         ("user", ["what's", "my", "name"])]

for who, tokens in turns:
    joined = list(window) + tokens
    dropped = joined[: max(0, len(joined) - WINDOW)]
    window.extend(tokens)
    print(f"{who} +{len(tokens)}: window {list(window)} dropped {dropped}")
print("Is 'Minsu' still in the window?", "Minsu" in window)
```

Output

```text
user +3: window ['my', "name's", 'Minsu'] dropped []
model +1: window ['my', "name's", 'Minsu', 'hi'] dropped []
user +3: window ['my', "name's", 'Minsu', 'hi', "how's", 'the', 'weather'] dropped []
model +2: window ["name's", 'Minsu', 'hi', "how's", 'the', 'weather', 'sunny', 'today'] dropped ['my']
user +3: window ["how's", 'the', 'weather', 'sunny', 'today', "what's", 'my', 'name'] dropped ["name's", 'Minsu', 'hi']
Is 'Minsu' still in the window? False
```

When the last question arrives, the name is not in the window, so the model has nothing to answer from. Real services do the same. In the chatbot experiment of Kwon et al. §6.5, the prompt was cut to its last 1024 tokens because of OPT-13B's context limit.

## Why it works

The limit comes from three places.

1. **The positions it learned**: the model knows token order only through positional encoding. Vaswani et al. §3.5 hoped the sinusoidal version "may allow" the model to extrapolate to longer lengths than in training; they did not promise it. At positions never seen in training, behavior is uncertain.
2. **Compute**: self-attention compares every pair of tokens, so the work per layer grows with the square of the token count (Vaswani et al. Table 1).
3. **Memory**: while writing the answer, the model must keep K and V for every token, so memory grows with the token count, and again with the number of requests served at once.

Take an OPT-13B-sized model (40 layers, 40 heads, head size 128, FP16 at 2 bytes per value) and keep doubling the length.

```python
KV_PER_TOKEN = 2 * 40 * 40 * 128 * 2     # K and V × 40 layers × 40 heads × head size 128 × 2 bytes

print(f"{'length n':>8} | {'KV cache (GiB)':>14} | {'scores per layer and head n^2':>29}")
for n in [1024, 2048, 4096, 8192]:
    print(f"{n:>8} | {n * KV_PER_TOKEN / 2**30:>14.2f} | {n * n:>29,}")

budget = 12 * 2**30
print("tokens that fit in 12 GiB:", budget // KV_PER_TOKEN)
```

Output

```text
length n | KV cache (GiB) | scores per layer and head n^2
    1024 |           0.78 |                     1,048,576
    2048 |           1.56 |                     4,194,304
    4096 |           3.12 |                    16,777,216
    8192 |           6.25 |                    67,108,864
tokens that fit in 12 GiB: 15728
```

A GiB is 2³⁰ bytes. Each time the length doubles, the KV cache doubles and the attention score table grows four times. The last line checks Kwon et al. Table 1, which says a 13B model on one A100 40GB leaves 12 GB for the KV cache, room for about 15.7K tokens. 12 GiB divided by 800 KiB per token gives 15,728 tokens, the same figure. With 2048-token requests, only 7 fit.

## Where it breaks

- **Fitting it in doesn't mean reading it evenly**: Liu et al. (2023) report that models do best when the relevant information is at the start or end of the input, and often much worse when it sits in the middle of a long input.
- **Leave room for the answer**: the limit covers prompt and answer together. Fill the window with the prompt and the answer has that many fewer tokens to use.
- **Costs multiply per request**: one long request means fewer requests fit on the same GPU at once.
- **The cut front may matter most**: an instruction or a name at the start of a chat, for instance. So people summarize old turns or use retrieval-augmented generation (RAG) to put in only the pieces needed. Each approach throws away something different: truncation drops old text, a summary drops details, and retrieval drops whatever it fails to find.

## Check yourself

::: check
If the last question had been 4 tokens ("what", "is", "my", "name"), what would be pushed out? Draw the window to answer.

Just before it, the window is [name's, Minsu, hi, how's, the, weather, sunny, today]. Four more tokens push out the first four: name's, Minsu, hi, how's.
:::

::: check
Going from a 4096 to an 8192 context, how many times bigger do the KV cache and the attention score table get? Say why.

The KV cache grows with the token count, so 2×. The score table grows with its square, so 4×.
:::

::: check
You put a whole document inside the limit, yet the answer missed something from the middle. Which study explains this?

Liu et al. (2023), "Lost in the Middle": when the relevant information sits in the middle of a long input, performance is often much worse than when it is at the start or end.
:::
