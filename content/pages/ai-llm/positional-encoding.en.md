---
{
  "title": "Positional encoding and rotary position embedding (RoPE)",
  "summary": "Tell order-blind attention which position each token is in. The original paper added sine waves; today rotation is common."
}
---
## Why bother?

"The cat ate the fish" and "the fish ate the cat": can attention tell them apart?

Self-attention compares every pair of tokens, but nothing in the calculation says who sits where. Feed it the two orders of the same three tokens and the outputs are **the same vectors with their rows swapped**. The output for "ate" is exactly the same (the code below checks this). The paper says it too (§3.5): with no recurrence and no convolution, position information has to be put in for the model to use order.

## Names first

- **Positional encoding**: a vector that stands for a token's position. The original paper makes it the same size as the embedding (d_model) and **adds** it to the embedding.
- **Sinusoidal positional encoding**: the paper's method. For position pos and dimension-pair number i, even dimensions get sin(pos ÷ 10000^(2i/d_model)) and odd dimensions get the cos of the same value. It is fixed, not learned.
- **Learned positional embedding**: a table with one trainable vector per position.
- **Absolute · relative position**: "5th" versus "3 apart".
- **Rotary position embedding (RoPE)**: **turning** the query and key vectors by an angle proportional to their position (Su et al., 2021). It multiplies instead of adding.
- **θ (theta)**: the angle turned per position step. The RoPE paper uses θ_i = 10000^(−2(i−1)/d) for each dimension pair.

Think of a clock. Each pair of sinusoidal dimensions is one hand. The fast hand (second hand) tells nearby positions apart; the slow hand (hour hand) tells distant ones apart.

## Step by step

Take a tiny d_model = 4. Dimensions 0 and 1 are the fast pair sin(pos), cos(pos); dimensions 2 and 3 are the slow pair sin(pos ÷ 100), cos(pos ÷ 100). The rule: **each step in position turns the fast hand by 1 radian and the slow hand by 0.01 radian.** The (across, up) coordinates of a hand's tip are that pair's (sin, cos). RoPE turns a 2-dimensional query q and key k by their own position × θ, then takes their dot product.

::: sketch
```json
{"caption": "Sinusoidal encoding as a fast and a slow clock hand; RoPE turns query and key by their positions", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "position 0", "add": [{"id": "clf", "type": "circle", "x": 160, "y": 200, "r": 96}, {"id": "tickf", "type": "line", "x": 160, "y": 104, "x2": 160, "y2": 116, "tone": "gray"}, {"id": "h1f", "type": "text", "x": 64, "y": 44, "label": "fast pair (dims 0, 1)", "size": 20}, {"id": "h2f", "type": "text", "x": 64, "y": 76, "label": "1 radian per step", "size": 18}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 160.0, "y2": 112.0, "tone": "red"}, {"id": "cls", "type": "circle", "x": 440, "y": 200, "r": 96}, {"id": "ticks", "type": "line", "x": 440, "y": 104, "x2": 440, "y2": 116, "tone": "gray"}, {"id": "h1s", "type": "text", "x": 344, "y": 44, "label": "slow pair (dims 2, 3)", "size": 20}, {"id": "h2s", "type": "text", "x": 344, "y": 76, "label": "0.01 radian per step", "size": 18}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 440.0, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 0", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 0 = [0.0, 1.0, 0.0, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "fast [0.0, 1.0] · slow [0.0, 1.0]", "size": 20}], "note": "At position 0 both hands point to 12 o'clock. The tip's (across, up) is (sin, cos), so PE 0 = **[0.0, 1.0, 0.0, 1.0]**.", "guess": {"ask": "How far does the fast hand turn at position 1?", "choices": ["0.01", "1", "2"], "answer": ["1"]}}, {"title": "position 1", "add": [{"id": "oldf0", "type": "line", "x": 160, "y": 200, "x2": 160.0, "y2": 112.0, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 234.0, "y2": 152.5, "tone": "red"}, {"id": "olds0", "type": "line", "x": 440, "y": 200, "x2": 440.0, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 440.9, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 1", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 1 = [0.841, 0.54, 0.01, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "fast [0.841, 0.54] · slow [0.01, 1.0]", "size": 20}], "note": "One step on, the fast hand turns **1 radian** (about 57°) and the slow hand 0.01 radian. PE 1 = ==[0.841, 0.54, 0.01, 1.0]==."}, {"title": "position 2", "add": [{"id": "oldf1", "type": "line", "x": 160, "y": 200, "x2": 234.0, "y2": 152.5, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 240.0, "y2": 236.6, "tone": "red"}, {"id": "olds1", "type": "line", "x": 440, "y": 200, "x2": 440.9, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 441.8, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 2", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 2 = [0.909, −0.416, 0.02, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "fast [0.909, −0.416] · slow [0.02, 1.0]", "size": 20}], "note": "Position 2. The fast hand is at 2 radians, already past 3 o'clock, so its cos slot is negative (−0.416). The slow hand has barely moved. PE 2 = ==[0.909, −0.416, 0.02, 1.0]==.", "guess": {"ask": "At position 3, what is the first slot (fast sin)?", "choices": ["0.141", "0.909", "−0.99"], "answer": ["0.141"]}}, {"title": "position 3", "add": [{"id": "oldf2", "type": "line", "x": 160, "y": 200, "x2": 240.0, "y2": 236.6, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 172.4, "y2": 287.1, "tone": "red"}, {"id": "olds2", "type": "line", "x": 440, "y": 200, "x2": 441.8, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 442.6, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 3", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 3 = [0.141, −0.99, 0.03, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "fast [0.141, −0.99] · slow [0.03, 1.0]", "size": 20}], "note": "Position 3. PE 3 = ==[0.141, −0.99, 0.03, 1.0]==. The fast pair changes a lot from step to step, so it ==tells nearby positions apart==."}, {"title": "position 6", "add": [{"id": "oldf3", "type": "line", "x": 160, "y": 200, "x2": 172.4, "y2": 287.1, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 135.4, "y2": 115.5, "tone": "red"}, {"id": "olds3", "type": "line", "x": 440, "y": 200, "x2": 442.6, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 445.3, "y2": 112.2, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 6", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 6 = [−0.279, 0.96, 0.06, 0.998]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "fast [−0.279, 0.96] · slow [0.06, 0.998]", "size": 20}], "note": "At position 6 the fast hand is at 6 radians, nearly a full turn (about 6.28), **back near 12 o'clock**. The fast pair [−0.279, 0.96] alone could be mistaken for position 0. The slow pair [0.06, 0.998] ==tells distant positions apart, slowly==.", "guess": {"ask": "In RoPE, what decides the score of q and k?", "choices": ["sum of positions", "difference", "q's position only"], "answer": ["difference"]}}, {"title": "RoPE: positions 2 and 5", "remove": ["clf", "tickf", "h1f", "h2f", "oldf0", "oldf1", "oldf2", "oldf3", "handf", "cls", "ticks", "h1s", "h2s", "olds0", "olds1", "olds2", "olds3", "hands", "pos", "pe", "pe2"], "add": [{"id": "axx", "type": "line", "x": 80, "y": 214, "x2": 420, "y2": 214, "tone": "gray"}, {"id": "axy", "type": "line", "x": 250, "y": 44, "x2": 250, "y2": 384, "tone": "gray"}, {"id": "vq", "type": "arrow", "x": 250, "y": 214, "x2": 231.2, "y2": 76.7, "tone": "blue"}, {"id": "lq", "type": "text", "x": 134.8, "y": 60.8, "label": "q (pos 2)", "tone": "blue", "size": 20}, {"id": "vk", "type": "arrow", "x": 250, "y": 214, "x2": 314.0, "y2": 187.5, "tone": "red"}, {"id": "lk", "type": "text", "x": 325.1, "y": 181.4, "label": "k (pos 5)", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 520, "y": 120, "label": "θ = 0.3", "size": 22}, {"id": "r2", "type": "text", "x": 520, "y": 166, "label": "turn q by 2θ", "tone": "blue", "size": 20}, {"id": "r3", "type": "text", "x": 520, "y": 206, "label": "turn k by 5θ", "tone": "red", "size": 20}, {"id": "r4", "type": "text", "x": 520, "y": 256, "label": "angle 75.3°", "size": 20}, {"id": "r5", "type": "text", "x": 520, "y": 300, "label": "score 0.6342", "size": 22}], "note": "Now RoPE. Turn the query q = [1, 2] by its position 2 (2θ) and the key k = [0.5, −1] by its position 5 (5θ). The angle between them is **75.3°** and the dot-product score is ==0.6342==.", "guess": {"ask": "Move to positions (10, 13). The score?", "choices": ["0.6342", "1.3205", "0"], "answer": ["0.6342"]}}, {"title": "RoPE: positions 10 and 13", "add": [{"id": "vq", "type": "arrow", "x": 250, "y": 214, "x2": 171.1, "y2": 328.0, "tone": "blue"}, {"id": "lq", "type": "text", "x": 54.8, "y": 341.2, "label": "q (pos 10)", "tone": "blue", "size": 20}, {"id": "vk", "type": "arrow", "x": 250, "y": 214, "x2": 184.9, "y2": 190.3, "tone": "red"}, {"id": "lk", "type": "text", "x": 64.1, "y": 184.8, "label": "k (pos 13)", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 520, "y": 166, "label": "turn q by 10θ", "tone": "blue", "size": 20}, {"id": "r3", "type": "text", "x": 520, "y": 206, "label": "turn k by 13θ", "tone": "red", "size": 20}], "note": "Move both 8 places, to positions 10 and 13. The two arrows turn together, so ==the angle stays 75.3°== and the score stays **0.6342**. Same distance (3), same score.", "guess": {"ask": "Make the distance 4. The score?", "choices": ["unchanged", "changes"], "answer": ["changes"]}}, {"title": "RoPE: positions 2 and 6", "add": [{"id": "vq", "type": "arrow", "x": 250, "y": 214, "x2": 231.2, "y2": 76.7, "tone": "blue"}, {"id": "lq", "type": "text", "x": 134.8, "y": 60.8, "label": "q (pos 2)", "tone": "blue", "size": 20}, {"id": "vk", "type": "arrow", "x": 250, "y": 214, "x2": 303.3, "y2": 169.7, "tone": "red"}, {"id": "lk", "type": "text", "x": 312.5, "y": 159.5, "label": "k (pos 6)", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 520, "y": 166, "label": "turn q by 2θ", "tone": "blue", "size": 20}, {"id": "r3", "type": "text", "x": 520, "y": 206, "label": "turn k by 6θ", "tone": "red", "size": 20}, {"id": "r4", "type": "text", "x": 520, "y": 256, "label": "angle 58.1°", "size": 20}, {"id": "r5", "type": "text", "x": 520, "y": 300, "label": "score 1.3205", "size": 22}], "note": "Move the key to position 6, making the distance 4. The angle becomes **58.1°** and the score ==1.3205==. Only ==the difference in positions== is left in the score."}]}
```
:::

The red hand is the current position; gray hands are positions already passed. The last three frames are RoPE: blue is the query, red is the key.

```python
import math

def matmul(A, B):
    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]

def self_attention(X, W_Q, W_K, W_V):         # same calculation as the self-attention page
    Q, K, V = matmul(X, W_Q), matmul(X, W_K), matmul(X, W_V)
    out = []
    for q in Q:
        s = [sum(a * b for a, b in zip(q, k)) / 2 for k in K]
        e = [math.exp(v - max(s)) for v in s]
        out.append([round(sum(w / sum(e) * v[j] for w, v in zip(e, V)), 3) for j in range(len(V[0]))])
    return out

W_Q = [[0, 0, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1], [0, 1, 0, 1]]
W_K = [[1, 0, 0, 1], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 1, 0]]
W_V = [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]]
cat, fish, ate = [1, 0, 1, 0], [0, 1, 0, 1], [1, 1, 0, 0]
print("cat fish ate:", self_attention([cat, fish, ate], W_Q, W_K, W_V))
print("fish cat ate:", self_attention([fish, cat, ate], W_Q, W_K, W_V))

def sinusoid(pos, d_model):                    # paper §3.5
    return [round(math.sin(pos / 10000 ** (i / d_model)) if i % 2 == 0
                  else math.cos(pos / 10000 ** ((i - 1) / d_model)), 3) for i in range(d_model)]
for pos in range(4):
    print("PE", pos, sinusoid(pos, 4))

def rotate(v, angle):                          # turn a 2D vector by angle (radians)
    c, s = math.cos(angle), math.sin(angle)
    return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]

q, k, theta = [1.0, 2.0], [0.5, -1.0], 0.3
for m, n in [(2, 5), (10, 13), (2, 6)]:
    score = sum(a * b for a, b in zip(rotate(q, m * theta), rotate(k, n * theta)))
    print(f"RoPE query position {m}, key position {n} (distance {n - m}): score {score:.4f}")
```

Output

```text
cat fish ate: [[0.726, 0.274, 0.726, 0.274], [0.726, 0.452, 0.548, 0.274], [0.371, 0.14, 0.86, 0.629]]
fish cat ate: [[0.726, 0.452, 0.548, 0.274], [0.726, 0.274, 0.726, 0.274], [0.371, 0.14, 0.86, 0.629]]
PE 0 [0.0, 1.0, 0.0, 1.0]
PE 1 [0.841, 0.54, 0.01, 1.0]
PE 2 [0.909, -0.416, 0.02, 1.0]
PE 3 [0.141, -0.99, 0.03, 1.0]
RoPE query position 2, key position 5 (distance 3): score 0.6342
RoPE query position 10, key position 13 (distance 3): score 0.6342
RoPE query position 2, key position 6 (distance 4): score 1.3205
```

- **Without position**: the two outputs differ only in row order, and "ate" (the third row) matches to three decimal places.
- **Sinusoid**: every position gets a different vector, which is added to the embedding.
- **RoPE**: (2, 5) and (10, 13) have different absolute positions but the same distance, 3, so the score is the same 0.6342. At distance 4 the score changes.

## Why it works

1. **Why sine waves (§3.5)**: the authors hypothesized that, because PE(pos + k) is a linear function of PE(pos) for any fixed offset k, the model could easily learn to attend by relative position. Moving a sin–cos pair one step is the same as turning that pair by a fixed angle.
2. **Why the wavelengths grow geometrically**: they run from 2π up to 10000 × 2π. With only short wavelengths, values repeat after a few steps and distant positions can't be told apart.
3. **Against learned embeddings**: learned positional embeddings gave nearly the same result (Table 3 (E): the translation-quality score BLEU on the development set was 25.7 versus 25.8 for the base model). The paper kept sine waves because they may let the model extrapolate to sentences longer than those seen in training. "May" is a possibility, not a guarantee.
4. **How RoPE works (Su et al. §3.2)**: turn the query by m·θ and the key by n·θ, and their dot product depends only on the difference of the angles, (n − m)·θ. Absolute positions go in as rotations, yet relative position is what shows up in the score. Rotation never changes a vector's length.
5. **In practice**: LLaMA states that it removed absolute positional embeddings and applies RoPE at every layer (LLaMA paper §2.2).

## Where it breaks

- **Side effect of adding**: adding a sine wave to the embedding mixes position and meaning in one vector. RoPE multiplies only the query and key, and leaves the value (V) alone.
- **Long lengths**: at positions far beyond what training saw, neither sine waves nor RoPE are guaranteed to work. That is why methods for stretching context length are a research topic of their own.
- **Distance and score**: the RoPE paper shows that the dot product tends to shrink as distance grows (long-term decay, §3.3). With very few dimensions, as in the 2D example above, it need not shrink evenly: distance 4 scored higher than distance 3.

::: fold
**If you know JavaScript**

In an array `["cat", "fish", "ate"]`, the index itself is the order. To attention, though, it looks like an unordered collection, like `new Set(...)`. Positional encoding carves each element's index into its value. Sine waves do it as "value + position vector"; RoPE does it as "turn query and key by their position".
:::

## Check yourself

::: check
Without position information, why is the output for "ate" identical in both orders?

Attention builds Q, K and V from token contents alone, and the weighted average is a sum, which ignores order. When the other tokens swap places, "ate" still gets the same weight–value pairs.
:::

::: check
In the d_model = 4 sinusoid, why is position 2's first slot 0.909?

Dimension 0 is even, so it is sin(pos ÷ 10000⁰) = sin(2) ≈ 0.909.
:::

::: check
With RoPE, query at position 7 and key at position 10: what is the example's score?

The distance is 3, the same as (2, 5) and (10, 13), so 0.6342.
:::
