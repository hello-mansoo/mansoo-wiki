---
{
  "title": "Why this paper appeared: the limits of RNNs",
  "summary": "An RNN processes tokens one after another, which blocks parallel work and leaves long paths between distant words."
}
---
## Why bother?

If you double the GPUs, can you process one sentence twice as fast? For a translation model around 2017, the answer was "no".

At the time, the mainstream approach to sentence-to-sentence problems such as translation was the recurrent neural network, especially its LSTM and GRU variants. Section 1 of the paper names the basic constraint of this approach. To build the state at position t, the state at position t−1 must already exist. So **a single sentence cannot be computed in parallel**. The longer the sentence, the worse this gets, and memory limits also restrict how many sentences can be batched together.

The second problem is distance. For the first word's information to reach the end, it must pass through every state in between. Attention was already in use, but according to §1 it was used together with an RNN in all but a few cases. The paper starts from the question: "What if we drop the RNN and use attention alone?"

## Names first

- **Recurrent neural network (RNN)**: a network that reads tokens one at a time and rewrites a hidden state as it goes. As a formula, `h_t = f(h_{t-1}, x_t)`: the current state (h_t) is made from the previous state (h_{t-1}) and the current input (x_t).
- **Hidden state**: a vector that carries a summary of everything read so far.
- **Sequence transduction**: turning one sequence into another. Translation is the classic example.
- **Sequential operations**: the minimum number of steps that can only start after the previous step is done. The fewer, the easier it is to parallelize.
- **Maximum path length**: the largest number of steps a signal must pass through between any two positions.
- **Convolution-based models**: ConvS2S and ByteNet in §2. They compute every position in parallel, but need several layers to connect distant positions.

An RNN is like the whisper game played in a line. The next person can pass the message on only after the one before has finished, and the longer the line, the harder it is for the first words to make it to the end.

## Step by step

We start with five tokens (x1 to x5) and a hidden state h0 (usually a zero vector). The RNN builds one state per time step.

::: sketch
```json
{"caption": "An RNN takes five steps in turn; self-attention compares every pair in one step", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "start", "add": [{"id": "x0", "type": "box", "x": 130, "y": 340, "w": 84, "h": 44, "label": "x1", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x1", "type": "box", "x": 254, "y": 340, "w": 84, "h": 44, "label": "x2", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x2", "type": "box", "x": 378, "y": 340, "w": 84, "h": 44, "label": "x3", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x3", "type": "box", "x": 502, "y": 340, "w": 84, "h": 44, "label": "x4", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x4", "type": "box", "x": 626, "y": 340, "w": 84, "h": 44, "label": "x5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "h0", "type": "box", "x": 20, "y": 196, "w": 70, "h": 44, "label": "h0", "tone": "gray", "fill": "solid", "size": 20}, {"id": "cnt", "type": "text", "x": 24, "y": 44, "label": "sequential steps: 0", "tone": "red", "size": 22}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "RNN rule: h_t = f(h_{t−1}, x_t)", "size": 19}], "note": "Five tokens (x1 to x5). The RNN starts from a hidden state h0 (usually a zero vector). The rule is ==current state = f(previous state, current input)==.", "guess": {"ask": "What must be finished before h2 can be computed?", "choices": ["h1", "x5", "nothing"], "answer": ["h1"]}}, {"title": "time 1", "add": [{"id": "h1", "type": "box", "x": 130, "y": 196, "w": 84, "h": 44, "label": "h1", "tone": "red", "fill": "hachure", "size": 20}, {"id": "u0", "type": "arrow", "x": 172, "y": 338, "x2": 172, "y2": 242, "tone": "red"}, {"id": "r0", "type": "arrow", "x": 92, "y": 218, "x2": 128, "y2": 218, "tone": "red"}, {"id": "cnt", "type": "text", "x": 24, "y": 44, "label": "sequential steps: 1", "tone": "red", "size": 22}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "h1 = f(h0, x1)", "size": 19}], "note": "h1 = f(h0, x1). The first step can be computed right away. Sequential steps: **1**."}, {"title": "time 2", "add": [{"id": "h1", "type": "box", "x": 130, "y": 196, "w": 84, "h": 44, "label": "h1", "size": 20}, {"id": "u0", "type": "arrow", "x": 172, "y": 338, "x2": 172, "y2": 242}, {"id": "r0", "type": "arrow", "x": 92, "y": 218, "x2": 128, "y2": 218}, {"id": "h2", "type": "box", "x": 254, "y": 196, "w": 84, "h": 44, "label": "h2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "u1", "type": "arrow", "x": 296, "y": 338, "x2": 296, "y2": 242, "tone": "red"}, {"id": "r1", "type": "arrow", "x": 216, "y": 218, "x2": 252, "y2": 218, "tone": "red"}, {"id": "cnt", "type": "text", "x": 24, "y": 44, "label": "sequential steps: 2", "tone": "red", "size": 22}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "h2 = f(h1, x2)", "size": 19}], "note": "To make h2, ==h1 must be finished==. Even though x2 is already here, it has to wait. Sequential steps: **2**."}, {"title": "time 3", "add": [{"id": "h2", "type": "box", "x": 254, "y": 196, "w": 84, "h": 44, "label": "h2", "size": 20}, {"id": "u1", "type": "arrow", "x": 296, "y": 338, "x2": 296, "y2": 242}, {"id": "r1", "type": "arrow", "x": 216, "y": 218, "x2": 252, "y2": 218}, {"id": "h3", "type": "box", "x": 378, "y": 196, "w": 84, "h": 44, "label": "h3", "tone": "red", "fill": "hachure", "size": 20}, {"id": "u2", "type": "arrow", "x": 420, "y": 338, "x2": 420, "y2": 242, "tone": "red"}, {"id": "r2", "type": "arrow", "x": 340, "y": 218, "x2": 376, "y2": 218, "tone": "red"}, {"id": "cnt", "type": "text", "x": 24, "y": 44, "label": "sequential steps: 3", "tone": "red", "size": 22}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "h3 = f(h2, x3)", "size": 19}], "note": "h3 waits for h2 too. The steps form a ==chain==. Sequential steps: **3**."}, {"title": "time 4", "add": [{"id": "h3", "type": "box", "x": 378, "y": 196, "w": 84, "h": 44, "label": "h3", "size": 20}, {"id": "u2", "type": "arrow", "x": 420, "y": 338, "x2": 420, "y2": 242}, {"id": "r2", "type": "arrow", "x": 340, "y": 218, "x2": 376, "y2": 218}, {"id": "h4", "type": "box", "x": 502, "y": 196, "w": 84, "h": 44, "label": "h4", "tone": "red", "fill": "hachure", "size": 20}, {"id": "u3", "type": "arrow", "x": 544, "y": 338, "x2": 544, "y2": 242, "tone": "red"}, {"id": "r3", "type": "arrow", "x": 464, "y": 218, "x2": 500, "y2": 218, "tone": "red"}, {"id": "cnt", "type": "text", "x": 24, "y": 44, "label": "sequential steps: 4", "tone": "red", "size": 22}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "h4 = f(h3, x4)", "size": 19}], "note": "h4 waits for h3. No number of GPUs shortens this chain. Sequential steps: **4**."}, {"title": "time 5", "add": [{"id": "h4", "type": "box", "x": 502, "y": 196, "w": 84, "h": 44, "label": "h4", "size": 20}, {"id": "u3", "type": "arrow", "x": 544, "y": 338, "x2": 544, "y2": 242}, {"id": "r3", "type": "arrow", "x": 464, "y": 218, "x2": 500, "y2": 218}, {"id": "h5", "type": "box", "x": 626, "y": 196, "w": 84, "h": 44, "label": "h5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "u4", "type": "arrow", "x": 668, "y": 338, "x2": 668, "y2": 242, "tone": "red"}, {"id": "r4", "type": "arrow", "x": 588, "y": 218, "x2": 624, "y2": 218, "tone": "red"}, {"id": "cnt", "type": "text", "x": 24, "y": 44, "label": "sequential steps: 5", "tone": "red", "size": 22}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "h5 = f(h4, x5)", "size": 19}], "note": "Up to h5: **5** sequential steps, as many as the n tokens. This is the ==recurrent layer's O(n)== in the paper's Table 1 (§1, Table 1)."}, {"title": "the RNN path", "add": [{"id": "h1", "type": "box", "x": 130, "y": 196, "w": 84, "h": 44, "label": "h1", "tone": "red", "fill": "hachure", "size": 20}, {"id": "u0", "type": "arrow", "x": 172, "y": 338, "x2": 172, "y2": 242, "tone": "red"}, {"id": "h2", "type": "box", "x": 254, "y": 196, "w": 84, "h": 44, "label": "h2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "r1", "type": "arrow", "x": 216, "y": 218, "x2": 252, "y2": 218, "tone": "red"}, {"id": "h3", "type": "box", "x": 378, "y": 196, "w": 84, "h": 44, "label": "h3", "tone": "red", "fill": "hachure", "size": 20}, {"id": "r2", "type": "arrow", "x": 340, "y": 218, "x2": 376, "y2": 218, "tone": "red"}, {"id": "h4", "type": "box", "x": 502, "y": 196, "w": 84, "h": 44, "label": "h4", "tone": "red", "fill": "hachure", "size": 20}, {"id": "r3", "type": "arrow", "x": 464, "y": 218, "x2": 500, "y2": 218, "tone": "red"}, {"id": "u4", "type": "arrow", "x": 668, "y": 338, "x2": 668, "y2": 242}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "x1 → h5: through f 4 more times", "size": 19}], "note": "For x1's information to reach h5, it starts at h1 and must pass through f **4 more times**. §4 says the more steps in between, ==the harder it is to learn relations between distant words==.", "guess": {"ask": "How many sequential steps does self-attention take?", "choices": ["1", "5", "25"], "answer": ["1"]}}, {"title": "self-attention", "remove": ["h0", "h1", "u0", "r0", "h2", "u1", "r1", "h3", "u2", "r2", "h4", "u3", "r3", "h5", "u4", "r4"], "add": [{"id": "z0", "type": "box", "x": 130, "y": 196, "w": 84, "h": 44, "label": "z1", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z1", "type": "box", "x": 254, "y": 196, "w": 84, "h": 44, "label": "z2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z2", "type": "box", "x": 378, "y": 196, "w": 84, "h": 44, "label": "z3", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z3", "type": "box", "x": 502, "y": 196, "w": 84, "h": 44, "label": "z4", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z4", "type": "box", "x": 626, "y": 196, "w": 84, "h": 44, "label": "z5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "l0_0", "type": "line", "x": 172, "y": 338, "x2": 172, "y2": 242, "tone": "gray"}, {"id": "l0_1", "type": "line", "x": 172, "y": 338, "x2": 296, "y2": 242, "tone": "gray"}, {"id": "l0_2", "type": "line", "x": 172, "y": 338, "x2": 420, "y2": 242, "tone": "gray"}, {"id": "l0_3", "type": "line", "x": 172, "y": 338, "x2": 544, "y2": 242, "tone": "gray"}, {"id": "l0_4", "type": "line", "x": 172, "y": 338, "x2": 668, "y2": 242, "tone": "gray"}, {"id": "l1_0", "type": "line", "x": 296, "y": 338, "x2": 172, "y2": 242, "tone": "gray"}, {"id": "l1_1", "type": "line", "x": 296, "y": 338, "x2": 296, "y2": 242, "tone": "gray"}, {"id": "l1_2", "type": "line", "x": 296, "y": 338, "x2": 420, "y2": 242, "tone": "gray"}, {"id": "l1_3", "type": "line", "x": 296, "y": 338, "x2": 544, "y2": 242, "tone": "gray"}, {"id": "l1_4", "type": "line", "x": 296, "y": 338, "x2": 668, "y2": 242, "tone": "gray"}, {"id": "l2_0", "type": "line", "x": 420, "y": 338, "x2": 172, "y2": 242, "tone": "gray"}, {"id": "l2_1", "type": "line", "x": 420, "y": 338, "x2": 296, "y2": 242, "tone": "gray"}, {"id": "l2_2", "type": "line", "x": 420, "y": 338, "x2": 420, "y2": 242, "tone": "gray"}, {"id": "l2_3", "type": "line", "x": 420, "y": 338, "x2": 544, "y2": 242, "tone": "gray"}, {"id": "l2_4", "type": "line", "x": 420, "y": 338, "x2": 668, "y2": 242, "tone": "gray"}, {"id": "l3_0", "type": "line", "x": 544, "y": 338, "x2": 172, "y2": 242, "tone": "gray"}, {"id": "l3_1", "type": "line", "x": 544, "y": 338, "x2": 296, "y2": 242, "tone": "gray"}, {"id": "l3_2", "type": "line", "x": 544, "y": 338, "x2": 420, "y2": 242, "tone": "gray"}, {"id": "l3_3", "type": "line", "x": 544, "y": 338, "x2": 544, "y2": 242, "tone": "gray"}, {"id": "l3_4", "type": "line", "x": 544, "y": 338, "x2": 668, "y2": 242, "tone": "gray"}, {"id": "l4_0", "type": "line", "x": 668, "y": 338, "x2": 172, "y2": 242, "tone": "gray"}, {"id": "l4_1", "type": "line", "x": 668, "y": 338, "x2": 296, "y2": 242, "tone": "gray"}, {"id": "l4_2", "type": "line", "x": 668, "y": 338, "x2": 420, "y2": 242, "tone": "gray"}, {"id": "l4_3", "type": "line", "x": 668, "y": 338, "x2": 544, "y2": 242, "tone": "gray"}, {"id": "l4_4", "type": "line", "x": 668, "y": 338, "x2": 668, "y2": 242, "tone": "gray"}, {"id": "cnt", "type": "text", "x": 24, "y": 44, "label": "sequential steps: 1", "tone": "red", "size": 22}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "every position looks at every position at once", "size": 19}], "note": "Self-attention computes all five outputs (z1 to z5) ==in one step==. Each position looks at every position directly, so there is no state to wait for. Sequential steps: **1**, the O(1) of Table 1."}, {"title": "the self-attention path", "add": [{"id": "z0", "type": "box", "x": 130, "y": 196, "w": 84, "h": 44, "label": "z1", "size": 20}, {"id": "z1", "type": "box", "x": 254, "y": 196, "w": 84, "h": 44, "label": "z2", "size": 20}, {"id": "z2", "type": "box", "x": 378, "y": 196, "w": 84, "h": 44, "label": "z3", "size": 20}, {"id": "z3", "type": "box", "x": 502, "y": 196, "w": 84, "h": 44, "label": "z4", "size": 20}, {"id": "l0_4", "type": "line", "x": 172, "y": 338, "x2": 668, "y2": 242, "tone": "red"}, {"id": "ex", "type": "text", "x": 24, "y": 92, "label": "x1 → z5: straight there in 1 step", "size": 19}], "note": "From x1 to z5 is **1** comparison, straight there. The maximum path length is also ==O(1)== (Table 1).", "guess": {"ask": "With n = 4096 and d = 512, which does more work?", "choices": ["self-attention", "recurrent", "equal"], "answer": ["self-attention"]}}, {"title": "cost", "remove": ["x0", "x1", "x2", "x3", "x4", "z0", "z1", "z2", "z3", "z4", "l0_0", "l0_1", "l0_2", "l0_3", "l0_4", "l1_0", "l1_1", "l1_2", "l1_3", "l1_4", "l2_0", "l2_1", "l2_2", "l2_3", "l2_4", "l3_0", "l3_1", "l3_2", "l3_3", "l3_4", "l4_0", "l4_1", "l4_2", "l4_3", "l4_4", "cnt", "ex"], "add": [{"id": "ct", "type": "text", "x": 24, "y": 44, "label": "work per layer (d = 512, constants ignored)", "size": 22}, {"id": "th0", "type": "text", "x": 24, "y": 120, "label": "length n", "size": 19}, {"id": "th1", "type": "text", "x": 150, "y": 120, "label": "attention n²·d", "size": 19}, {"id": "th2", "type": "text", "x": 360, "y": 120, "label": "recurrent n·d²", "size": 19}, {"id": "th3", "type": "text", "x": 590, "y": 120, "label": "n ÷ d", "size": 19}, {"id": "td0_0", "type": "text", "x": 24, "y": 180, "label": "50", "size": 20}, {"id": "td0_1", "type": "text", "x": 150, "y": 180, "label": "1,280,000", "tone": "blue", "size": 20}, {"id": "td0_2", "type": "text", "x": 360, "y": 180, "label": "13,107,200", "size": 20}, {"id": "td0_3", "type": "text", "x": 590, "y": 180, "label": "0.0977", "size": 20}, {"id": "td1_0", "type": "text", "x": 24, "y": 242, "label": "512", "size": 20}, {"id": "td1_1", "type": "text", "x": 150, "y": 242, "label": "134,217,728", "size": 20}, {"id": "td1_2", "type": "text", "x": 360, "y": 242, "label": "134,217,728", "size": 20}, {"id": "td1_3", "type": "text", "x": 590, "y": 242, "label": "1", "size": 20}, {"id": "td2_0", "type": "text", "x": 24, "y": 304, "label": "4,096", "size": 20}, {"id": "td2_1", "type": "text", "x": 150, "y": 304, "label": "8,589,934,592", "tone": "red", "size": 20}, {"id": "td2_2", "type": "text", "x": 360, "y": 304, "label": "1,073,741,824", "size": 20}, {"id": "td2_3", "type": "text", "x": 590, "y": 304, "label": "8", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 390, "label": "when n is bigger than d, self-attention costs more", "tone": "red", "size": 19}], "note": "In exchange it compares every pair, so the work is n²·d. Its ratio to the recurrent n·d² is **n ÷ d**: shorter than 512 tokens, attention is cheaper; at 4096 it is ==8 times more expensive== (§4)."}]}
```
:::

The blue boxes at the bottom are the inputs and the boxes above are hidden states. Red marks what was computed at this time step, and the number at the top left counts the steps taken one after another so far. The later scenes run the same five tokens through self-attention.

The paper's Table 1 sums up the difference in orders of growth. The work per layer is O(n²·d) for self-attention and O(n·d²) for a recurrent layer (n is the sentence length, d the vector dimension). Sequential operations are O(1) and O(n), and the maximum path length is also O(1) and O(n). The code below drops the constants and compares only the orders.

```python
def per_layer_ops(n, d):
    attn = n * n * d   # self-attention: O(n^2 * d)
    rnn = n * d * d    # recurrent layer: O(n * d^2)
    return attn, rnn

for n, d in [(50, 512), (512, 512), (4096, 512)]:
    attn, rnn = per_layer_ops(n, d)
    word = "less" if attn < rnn else "equal" if attn == rnn else "more"
    print(f"n={n:5d} d={d}: attention {attn:>13,} / recurrent {rnn:>13,} -> attention is {word}")

n = 5
print("sequential steps (RNN):", n, "/ sequential steps (self-attention):", 1)
print("path from first to last token (RNN):", n - 1, "hops / self-attention:", 1, "hop")
```

Output

```text
n=   50 d=512: attention     1,280,000 / recurrent    13,107,200 -> attention is less
n=  512 d=512: attention   134,217,728 / recurrent   134,217,728 -> attention is equal
n= 4096 d=512: attention 8,589,934,592 / recurrent 1,073,741,824 -> attention is more
sequential steps (RNN): 5 / sequential steps (self-attention): 1
path from first to last token (RNN): 4 hops / self-attention: 1 hop
```

## Why it works

1. Under the RNN rule `h_t = f(h_{t-1}, x_t)`, the current state depends on the previous one.
2. Those dependencies form a chain, so n positions need at least n steps in turn. More GPUs don't shorten the chain.
3. The same chain means a distant position's information must pass through f many times. §4 holds that the shorter the paths, the easier it is to learn relations between distant words (long-range dependencies; citation [12]).
4. In self-attention every position looks at every other position directly. There is no chain, and the path is 1.
5. In exchange it compares every pair, paying a cost proportional to n². §4 says that with the word-piece representations used in translation at the time, the sentence length n is usually smaller than the dimension d, so this cost matters less.

## Where it breaks

- **Long inputs**: as the output shows, when n is bigger than d, self-attention does more work. §4 leaves restricted attention, which looks only at r nearby positions (path O(n/r)), for future work.
- **The price of averaging**: §2 admits that averaging over all positions reduces the "effective resolution", and says multi-head attention (§3.2) counteracts it.
- **Generation still runs in order**: the gain from parallelism comes mostly in training. When producing an answer, the decoder still writes one token at a time. §7 also lists "making generation less sequential" as a next goal.
- **The convolution alternative**: the number of operations needed to connect two positions grows linearly with distance in ConvS2S and logarithmically in ByteNet (§2).

## Compared with

:::: compare
::: col
**RNN**

Needs the previous result to compute the next. Runs only in order; the work grows with n·d².
:::
::: col
**Self-attention**

Each position looks at the whole sentence and is computed on its own. It can be split and run at the same time, but the work grows with n²·d.
:::
::::

::: fold
**If you know JavaScript**

An RNN is like the `reduce` method: it passes an accumulator along one element at a time, so it only runs in order. Self-attention is like the `map` method: the callbacks don't wait for each other, so they can be split and run at the same time. But the callback below looks at the whole array every time, so it multiplies 5 × 5 = 25 times. That is where O(n²) comes from.

```javascript
const xs = [1, 2, 3, 4, 5];
const f = (h, x) => h * 0.5 + x;              // next state from the previous state h and the input x
const h5 = xs.reduce((h, x) => f(h, x), 0);   // can only run in order
const zs = xs.map((x, i) => xs.reduce((s, y) => s + x * y, 0));   // each position looks at everything on its own
console.log(h5, zs);
```

Output

```text
8.0625 [ 15, 30, 45, 60, 75 ]
```
:::

## Check yourself

::: check
Explain with one formula why doubling the GPUs barely speeds up an RNN on a single sentence.

Because of `h_t = f(h_{t-1}, x_t)`, computing the current state can only start once the previous state is done. The n sequential steps don't shrink with more hardware.
:::

::: check
With a sentence of 4096 tokens and dimension 512, why is self-attention more expensive than a recurrent layer?

The work is n²·d versus n·d², and their ratio is n/d. n = 4096 is 8 times d = 512, so self-attention does 8 times as much.
:::

::: check
In your own words, why did the paper compare "path length" separately?

To learn relations between distant words, signals have to travel back and forth, and the more steps they must pass through, the harder learning gets (§4).
:::
