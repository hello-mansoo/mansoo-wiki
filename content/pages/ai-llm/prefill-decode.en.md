---
{
  "title": "The cost structure of inference: prefill and decode",
  "summary": "Prefill handles the whole prompt at once and is limited by computation; decode makes one token at a time and is limited by memory reads."
}
---
## Why bother?

Paste a long document into a chatbot and ask a question: the first word takes a while to appear, and after that the text flows out at a steady pace. Why are those two stretches so different?

They cost different things. Kwon et al. (2023), §2.2, splits the work of serving an LLM into two phases: the **prompt phase**, which handles the whole prompt at once, and the **autoregressive generation phase**, which makes the remaining tokens one by one. People usually call the first **prefill** and the second **decode**.

Knowing what holds each phase back answers three questions: why long prompts are slow, why batching requests speeds things up, and what the server settings actually change.

## Names first

- **Prefill**: processing every prompt token in one forward pass, filling the KV cache and producing the first output token.
- **Decode**: each forward pass takes one token in and produces the next one token.
- **Time to first token (TTFT)**: from sending the request until the first token appears. Mostly set by prefill.
- **Inter-token latency (ITL)**: the time between one token and the next. Mostly the time of one decode pass.
- **Matrix-matrix vs matrix-vector multiplication**: whether many tokens at once (a matrix) or a single token (a vector) are multiplied by a weight matrix.
- **Arithmetic intensity**: the number of operations done per byte read from memory. When it is low, the compute units sit idle waiting for data.
- **Compute-bound vs memory-bound**: speed limited by how fast you can calculate, versus by how fast data arrives from memory.

Think of a **thick dictionary kept in a storeroom**. Say fetching it takes a good while. If you already know all 512 words you need to look up, one trip covers them all, and the trip is well spent (prefill). But if the next word to look up depends on the meaning you just found, you fetch the dictionary again for every single word (decode), and most of your time goes into fetching.

## Where we start

- One request: a 4-token prompt; it makes 3 output tokens and finishes.
- KV cache: empty.
- Weights: in GPU memory. For example, a 13B model's FP16 weights alone are 26 GB (Kwon et al., Table 1).
- For the intensity calculation: one 4096 × 4096 weight matrix in FP16 (2 bytes per value).

## Step by step

The rule: **every forward pass reads all the weights from memory. Prefill computes every prompt token in that one pass; decode computes just one token.**

::: sketch
```json
{"caption": "Prefill handles the whole prompt in one pass; decode then makes one token per pass", "kind": "frames", "width": 700, "height": 456, "frames": [{"title": "start", "add": [{"id": "rw", "type": "text", "x": 24, "y": 76, "label": "read", "size": 19}, {"id": "ri", "type": "text", "x": 24, "y": 127, "label": "in", "size": 19}, {"id": "ro", "type": "text", "x": 24, "y": 281, "label": "out", "size": 19}, {"id": "rk", "type": "text", "x": 24, "y": 388, "label": "KV", "size": 19}, {"id": "in0_0", "type": "box", "x": 132, "y": 112, "w": 160, "h": 30, "label": "prompt 1", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "in0_1", "type": "box", "x": 132, "y": 148, "w": 160, "h": 30, "label": "prompt 2", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "in0_2", "type": "box", "x": 132, "y": 184, "w": 160, "h": 30, "label": "prompt 3", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "in0_3", "type": "box", "x": 132, "y": 220, "w": 160, "h": 30, "label": "prompt 4", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "kv0txt", "type": "text", "x": 132, "y": 388, "label": "(empty)", "size": 19}, {"id": "cnt", "type": "text", "x": 24, "y": 426, "label": "weight reads 0 · outputs 0", "size": 19}], "note": "The 4 prompt tokens are waiting (yellow). The whole prompt is known from the start, so it can all go in at once. The KV cache is empty.", "guess": {"ask": "How many tokens does prefill compute in its one forward pass?", "choices": ["1", "4"], "answer": ["4"]}}, {"title": "prefill", "remove": ["kv0txt"], "add": [{"id": "ct0", "type": "text", "x": 132, "y": 34, "label": "prefill", "tone": "red", "size": 19}, {"id": "cw0", "type": "box", "x": 132, "y": 58, "w": 160, "h": 36, "label": "all weights", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "in0_0", "type": "box", "x": 132, "y": 112, "w": 160, "h": 30, "label": "prompt 1", "size": 18}, {"id": "in0_1", "type": "box", "x": 132, "y": 148, "w": 160, "h": 30, "label": "prompt 2", "size": 18}, {"id": "in0_2", "type": "box", "x": 132, "y": 184, "w": 160, "h": 30, "label": "prompt 3", "size": 18}, {"id": "in0_3", "type": "box", "x": 132, "y": 220, "w": 160, "h": 30, "label": "prompt 4", "size": 18}, {"id": "ca0", "type": "arrow", "x": 212, "y": 254, "x2": 212, "y2": 262, "tone": "red"}, {"id": "co0", "type": "box", "x": 132, "y": 266, "w": 160, "h": 30, "label": "out 1", "tone": "red", "size": 18}, {"id": "ttft", "type": "line", "x": 132, "y": 346, "x2": 292, "y2": 346, "tone": "blue", "label": "TTFT", "size": 18}, {"id": "kv0", "type": "box", "x": 132, "y": 376, "w": 24, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "kv1", "type": "box", "x": 160, "y": 376, "w": 24, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "kv2", "type": "box", "x": 188, "y": 376, "w": 24, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "kv3", "type": "box", "x": 216, "y": 376, "w": 24, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "cnt", "type": "text", "x": 24, "y": 426, "label": "weight reads 1 · outputs 1 · intensity now 4", "tone": "red", "size": 19}], "note": "**One forward pass** computes all 4 prompt tokens. The weights are read once and used for 4 tokens, so the intensity is ==4==. The KV cache fills 4 slots and the first output appears. This is the **time to first token (TTFT)**.", "guess": {"ask": "How many tokens go into decode 1?", "choices": ["1", "2", "5"], "answer": ["1"]}}, {"title": "decode 1", "add": [{"id": "ct0", "type": "text", "x": 132, "y": 34, "label": "prefill", "size": 19}, {"id": "cw0", "type": "box", "x": 132, "y": 58, "w": 160, "h": 36, "label": "all weights", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "ca0", "type": "arrow", "x": 212, "y": 254, "x2": 212, "y2": 262}, {"id": "co0", "type": "box", "x": 132, "y": 266, "w": 160, "h": 30, "label": "out 1", "size": 18}, {"id": "ct1", "type": "text", "x": 314, "y": 34, "label": "decode 1", "tone": "red", "size": 19}, {"id": "cw1", "type": "box", "x": 314, "y": 58, "w": 160, "h": 36, "label": "all weights", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "in1", "type": "box", "x": 314, "y": 112, "w": 160, "h": 30, "label": "out 1", "size": 18}, {"id": "ca1", "type": "arrow", "x": 394, "y": 146, "x2": 394, "y2": 262, "tone": "red"}, {"id": "co1", "type": "box", "x": 314, "y": 266, "w": 160, "h": 30, "label": "out 2", "tone": "red", "size": 18}, {"id": "itl", "type": "line", "x": 314, "y": 346, "x2": 474, "y2": 346, "tone": "blue", "label": "ITL", "size": 18}, {"id": "kv0", "type": "box", "x": 132, "y": 376, "w": 24, "h": 24}, {"id": "kv1", "type": "box", "x": 160, "y": 376, "w": 24, "h": 24}, {"id": "kv2", "type": "box", "x": 188, "y": 376, "w": 24, "h": 24}, {"id": "kv3", "type": "box", "x": 216, "y": 376, "w": 24, "h": 24}, {"id": "kv4", "type": "box", "x": 244, "y": 376, "w": 24, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "cnt", "type": "text", "x": 24, "y": 426, "label": "weight reads 2 · outputs 2 · intensity now 1", "tone": "red", "size": 19}], "note": "Now the input is **just out 1**, the token just made. Yet all the weights are read again. Read for one token, so the intensity is ==1==. The KV cache grows by one, to 5.", "guess": {"ask": "How many weight reads until all 3 outputs are made?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "decode 2: done", "add": [{"id": "ct1", "type": "text", "x": 314, "y": 34, "label": "decode 1", "size": 19}, {"id": "cw1", "type": "box", "x": 314, "y": 58, "w": 160, "h": 36, "label": "all weights", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "ca1", "type": "arrow", "x": 394, "y": 146, "x2": 394, "y2": 262}, {"id": "co1", "type": "box", "x": 314, "y": 266, "w": 160, "h": 30, "label": "out 2", "size": 18}, {"id": "ct2", "type": "text", "x": 496, "y": 34, "label": "decode 2", "tone": "red", "size": 19}, {"id": "cw2", "type": "box", "x": 496, "y": 58, "w": 160, "h": 36, "label": "all weights", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "in2", "type": "box", "x": 496, "y": 112, "w": 160, "h": 30, "label": "out 2", "size": 18}, {"id": "ca2", "type": "arrow", "x": 576, "y": 146, "x2": 576, "y2": 262, "tone": "red"}, {"id": "co2", "type": "box", "x": 496, "y": 266, "w": 160, "h": 30, "label": "out 3", "tone": "red", "size": 18}, {"id": "kv4", "type": "box", "x": 244, "y": 376, "w": 24, "h": 24}, {"id": "kv5", "type": "box", "x": 272, "y": 376, "w": 24, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "cnt", "type": "text", "x": 24, "y": 426, "label": "weight reads 3 · outputs 3 · intensity now 1", "tone": "red", "size": 19}], "note": "Decode 2 is the same: 1 token in, one full read of the weights, 1 output. With 3 outputs made, the request is done. The KV cache holds **6**."}, {"title": "summary", "add": [{"id": "ct2", "type": "text", "x": 496, "y": 34, "label": "decode 2", "size": 19}, {"id": "cw2", "type": "box", "x": 496, "y": 58, "w": 160, "h": 36, "label": "all weights", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "ca2", "type": "arrow", "x": 576, "y": 146, "x2": 576, "y2": 262}, {"id": "co2", "type": "box", "x": 496, "y": 266, "w": 160, "h": 30, "label": "out 3", "size": 18}, {"id": "kv5", "type": "box", "x": 272, "y": 376, "w": 24, "h": 24}, {"id": "cnt", "type": "text", "x": 24, "y": 426, "label": "3 weight reads computed 4 + 1 + 1 = 6 tokens", "tone": "blue", "size": 19}], "note": "The weights were read **3 times** to compute 6 tokens. The first read served 4 tokens, but the other two ==read all the weights for a single token==. That's why decode is held up by memory reads."}]}
```
:::

Forward passes go by from left to right. A column's width means one forward pass, not how long it took. Blue is the weights read in this pass, red is the output made in this pass. The small squares are KV cache slots, and the bottom line counts so far plus this pass's intensity.

Let's compute the same numbers in code. We also look at intensity for a 512-token prompt and for 32 requests batched together.

```python
def intensity(b, d=4096, bytes_per_value=2):
    flops = 2 * b * d * d                     # b tokens x a (d x d) weight: multiply and add
    weight_bytes = bytes_per_value * d * d    # bytes to read the weight once
    return flops / weight_bytes

for name, b in [("prefill (512-token prompt)", 512), ("decode (1 request)", 1), ("decode (32 requests batched)", 32)]:
    print(f"{name}: operations per weight byte = {intensity(b):.0f}")

prompt, out = 4, 3
kv = 0
kv += prompt
print(f"prefill: {prompt} tokens in at once -> first output, KV {kv}")
for i in range(2, out + 1):
    kv += 1
    print(f"decode {i - 1}: 1 token in -> output #{i}, KV {kv}")

def kv_bytes(tokens, layers, heads, head_dim, bpv=2):
    return 2 * layers * heads * head_dim * bpv * tokens

print("toy (2 layers, 2 heads, dim 4) KV:", kv_bytes(kv, 2, 2, 4), "bytes")
print(f"OPT-13B, 1000-token prompt KV: {kv_bytes(1000, 40, 40, 128) / 2**20:.0f} MiB")
```

Output

```text
prefill (512-token prompt): operations per weight byte = 512
decode (1 request): operations per weight byte = 1
decode (32 requests batched): operations per weight byte = 32
prefill: 4 tokens in at once -> first output, KV 4
decode 1: 1 token in -> output #2, KV 5
decode 2: 1 token in -> output #3, KV 6
toy (2 layers, 2 heads, dim 4) KV: 384 bytes
OPT-13B, 1000-token prompt KV: 781 MiB
```

Multiplying b tokens by a d × d weight takes 2·b·d² operations, and reading the weight takes 2·d² bytes (2 bytes per value). Divide, and the intensity is simply **b**, the number of tokens computed at once. On the last line, OPT-13B takes 800 KiB per token, so 1000 tokens is about 781 MiB (1 MiB = 1024 KiB).

::: assume
The intensity table is a simplification that looks at one linear layer only. It leaves out the KV cache reads in attention, intermediate results (activations) and kernel efficiency. So don't use it to predict times ("N times faster"); use it only to see why the two phases have different bottlenecks.
:::

## Why it works

1. Prompt tokens are all known from the start, so they can go in together. That's why Kwon et al., §2.2, says the prompt phase is parallelized as matrix-matrix multiplication and uses the GPU well.
2. Decode's input is the previous step's output, so it can't be known ahead. Each iteration has only one token. The same section says this phase uses less efficient matrix-vector multiplication, is memory-bound, and accounts for most of a request's latency.
3. Every forward pass has to read all the weights (26 GB for a 13B model), yet decode uses that read for just one token. With an intensity of 1, the compute units mostly wait for data.
4. Different requests use the same weights. Decode them together, and one read of the weights is shared across all of them (Kwon et al., §2.3). Above, batching 32 gives an intensity of 32.

::: why
Two facts together put decode behind memory reads: "the weights are read in full every forward pass" and "decode handles one token at a time". Prefill spreads that same read over many tokens, so with a long prompt, computation is what runs out first.
:::

## Where it breaks

- **Long prompts**: a long prompt means a big prefill, so the time to first token grows. If other requests' decodes on the same GPU are held up meanwhile, their inter-token latency suffers too.
- **KV reads can't be shared**: requests share the weights, but each has its own KV cache. Every decode reads its whole KV cache, so as contexts get longer, reads that batching can't shrink pile up.
- **Memory caps the batch**: to batch many decodes, every request must keep its KV cache around. So in the end KV memory decides the batch size (Kwon et al., §3).
- **vLLM's chunked prefill (per its docs on 2026-12-21)**: a big prefill is split into small chunks and put in the same batch as decode requests. In V1 it is on by default where possible; pending decodes are batched first, and prefills go in if the `max_num_batched_tokens` budget has room left. The docs explain that a smaller value (e.g. 2048) improves inter-token latency, and a larger one improves time to first token.

## Compared with

:::: compare
::: col
**Prefill: all inputs known → all at once**

```python
# nothing has to wait for anything else
kvs = [compute_kv(t) for t in prompt]
```

No token waits for another's result, so with enough hardware they can all be computed at the same time.
:::
::: col
**Decode: next input = the result just made → only in order**

```python
tok = first
for _ in range(n):
    tok = next_token(tok)   # can't start without the last result
```

Each result is the next input, so no amount of hardware lets it go faster than one step at a time.
:::
::::

What's the same: both call the same function (a forward pass of the model). What differs: whether inputs wait on each other. In a real prefill, tokens do look at each other through attention, but thanks to the causal mask, it all happens inside one matrix multiplication.

In everyday terms, prefill is one trip to the store with a full shopping list; decode is cooking and running to the store each time you find out the next ingredient. The trip (reading the weights) takes the same time either way; what changes is how much you bring back per trip.

::: fold
**If you know JavaScript**

Prefill looks like starting many jobs at once with `Promise.all`; decode looks like a chain of `await`s.

```js
// prefill: all inputs known → all at once
const kvs = await Promise.all(prompt.map((t) => computeKV(t)));

// decode: next input = the result just made → only in order
let tok = first;
for (let i = 0; i < n; i++) {
  tok = await nextToken(tok);
}
```
:::

## Check yourself

::: check
Decoding a single request on a 13B model, the GPU's compute units sit idle most of the time. Explain why, with numbers.

Each forward pass reads 26 GB of weights but computes only one token. For the linear layers that's an intensity of 1 (one operation per byte), so most of the time is spent waiting for memory reads to finish.
:::

::: check
If you batch 32 requests' decodes together, what becomes 32 times bigger, and what stays the same?

Operations per byte of weights (the intensity) becomes 32 times bigger. The amount of weights read stays the same, and the KV cache reads, different for every request, grow with the number of requests.
:::

::: check
Redraw the picture without looking. How many times are the weights read while making the 3 outputs?

Three times: once for prefill (the first output) and twice for decode (the second and third outputs).
:::
