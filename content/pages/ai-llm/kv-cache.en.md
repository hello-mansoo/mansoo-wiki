---
{
  "title": "KV cache",
  "summary": "Keep the keys and values of tokens already read, and compute only the new token's share each step."
}
---
## Why bother?

To write a 1000-token answer after a 1000-token question, how many times would you repeat the same work?

Autoregressive generation runs one forward pass for every token it makes. Done naively, each pass redoes the work for every earlier token from scratch, even though none of those tokens changed. Counting it in the code below, the case above computes one token's key and value about 1.5 million times (1,499,500). Store them and reuse them, and 1,999 is enough.

Kwon et al. (2023), §2.2, calls "storing the key and value vectors of existing tokens and using them when generating later tokens" the **KV cache**. Thanks to it, each step only computes the share of one new token. The price is memory, and that memory becomes the biggest constraint in serving LLMs (§3 of the same paper).

## Names first

- **Query, key, value**: the three vectors self-attention makes for each token, written Q, K and V for short. The new token's query is compared with every token's key to get weights, and those weights mix the values.
- **KV cache**: a store, per layer and per head, of the keys and values of all tokens so far, in order.
- **Layer, head, head dimension**: how many layers the model has, how many attention heads each layer has, and the length of the vector one head works with.
- **Bytes per value**: how much space one number takes. In 16-bit floating point (FP16), 2 bytes.
- **KV size per token**: 2 × layers × heads × head dimension × bytes per value. The leading 2 is for the two copies, keys and values.

Think of it as a **binder of meeting notes**. Each time someone new joins the meeting, instead of calling back everyone who spoke and interviewing them again, you keep the note cards you already wrote (keys and values) in a binder and add just one card for the newcomer. A card already in the binder never changes, whoever joins later.

## Where we start

So we can follow it by hand, we use a toy model with 1 layer, 1 head and 2 dimensions. The five token vectors and the three weight matrices (for queries, keys and values) are written out in the code below.

- Prompt: 3 tokens (x1, x2, x3)
- Tokens to process after that: 2 (x4, x5)
- KV cache: empty (an empty list of keys and an empty list of values)
- Key/value computations: 0 on the cache side, 0 on the no-cache side

## Step by step

The rule is two lines. **Each step, compute keys and values only for tokens not yet in the cache, and add them to the end. Then attend over the whole cache with the most recent token's query.**

::: sketch
```json
{"caption": "Without a cache, keys and values are recomputed every step; with one, only the new token's share", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "start", "add": [{"id": "hn", "type": "text", "x": 24, "y": 26, "label": "no cache", "size": 22}, {"id": "hc", "type": "text", "x": 340, "y": 26, "label": "with cache", "size": 22}, {"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "this step 0 · total 0", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "this step 0 · total 0", "size": 18}], "note": "The left side does the work without a cache, the right side with a KV cache. No token has been read yet, so there are no key (k) or value (v) rows.", "guess": {"ask": "When the 3 prompt tokens first go in, how many K/V computations on the cache side?", "choices": ["0", "1", "3"], "answer": ["3"]}}, {"title": "prompt x1..x3", "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "this step 3 · total 3", "tone": "red", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "this step 3 · total 3", "tone": "red", "size": 18}, {"id": "xn0", "type": "text", "x": 24, "y": 110, "label": "x1", "size": 20}, {"id": "kn0", "type": "box", "x": 66, "y": 92, "w": 64, "h": 36, "label": "k1", "tone": "red", "size": 20}, {"id": "vn0", "type": "box", "x": 138, "y": 92, "w": 64, "h": 36, "label": "v1", "tone": "red", "size": 20}, {"id": "xn1", "type": "text", "x": 24, "y": 154, "label": "x2", "size": 20}, {"id": "kn1", "type": "box", "x": 66, "y": 136, "w": 64, "h": 36, "label": "k2", "tone": "red", "size": 20}, {"id": "vn1", "type": "box", "x": 138, "y": 136, "w": 64, "h": 36, "label": "v2", "tone": "red", "size": 20}, {"id": "xn2", "type": "text", "x": 24, "y": 198, "label": "x3", "size": 20}, {"id": "kn2", "type": "box", "x": 66, "y": 180, "w": 64, "h": 36, "label": "k3", "tone": "red", "size": 20}, {"id": "vn2", "type": "box", "x": 138, "y": 180, "w": 64, "h": 36, "label": "v3", "tone": "red", "size": 20}, {"id": "qn", "type": "box", "x": 220, "y": 180, "w": 64, "h": 36, "label": "q3", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "xc0", "type": "text", "x": 340, "y": 110, "label": "x1", "size": 20}, {"id": "kc0", "type": "box", "x": 382, "y": 92, "w": 64, "h": 36, "label": "k1", "tone": "red", "size": 20}, {"id": "vc0", "type": "box", "x": 454, "y": 92, "w": 64, "h": 36, "label": "v1", "tone": "red", "size": 20}, {"id": "xc1", "type": "text", "x": 340, "y": 154, "label": "x2", "size": 20}, {"id": "kc1", "type": "box", "x": 382, "y": 136, "w": 64, "h": 36, "label": "k2", "tone": "red", "size": 20}, {"id": "vc1", "type": "box", "x": 454, "y": 136, "w": 64, "h": 36, "label": "v2", "tone": "red", "size": 20}, {"id": "xc2", "type": "text", "x": 340, "y": 198, "label": "x3", "size": 20}, {"id": "kc2", "type": "box", "x": 382, "y": 180, "w": 64, "h": 36, "label": "k3", "tone": "red", "size": 20}, {"id": "vc2", "type": "box", "x": 454, "y": 180, "w": 64, "h": 36, "label": "v3", "tone": "red", "size": 20}, {"id": "qc", "type": "box", "x": 536, "y": 180, "w": 64, "h": 36, "label": "q3", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "on", "type": "text", "x": 24, "y": 344, "label": "output [0.8118, 2.3554]", "size": 18}, {"id": "oc", "type": "text", "x": 340, "y": 344, "label": "output [0.8118, 2.3554]", "size": 18}, {"id": "same", "type": "text", "x": 24, "y": 388, "label": "both sides give the same output", "tone": "blue", "size": 20}], "note": "The 3 prompt tokens go in for the first time. Nothing is stored yet, so **both sides compute 3**. Then the last token's query (**q3**, the blue box) is compared with the 3 keys to mix the values.", "guess": {"ask": "When x4 arrives, how many computations this step on the no-cache side?", "choices": ["1", "3", "4"], "answer": ["4"]}}, {"title": "new token x4", "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "this step 4 · total 7", "tone": "red", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "this step 1 · total 4", "tone": "red", "size": 18}, {"id": "xn3", "type": "text", "x": 24, "y": 242, "label": "x4", "size": 20}, {"id": "kn3", "type": "box", "x": 66, "y": 224, "w": 64, "h": 36, "label": "k4", "tone": "red", "size": 20}, {"id": "vn3", "type": "box", "x": 138, "y": 224, "w": 64, "h": 36, "label": "v4", "tone": "red", "size": 20}, {"id": "qn", "type": "box", "x": 220, "y": 224, "w": 64, "h": 36, "label": "q4", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "kc0", "type": "box", "x": 382, "y": 92, "w": 64, "h": 36, "label": "k1", "tone": "gray", "size": 20}, {"id": "vc0", "type": "box", "x": 454, "y": 92, "w": 64, "h": 36, "label": "v1", "tone": "gray", "size": 20}, {"id": "kc1", "type": "box", "x": 382, "y": 136, "w": 64, "h": 36, "label": "k2", "tone": "gray", "size": 20}, {"id": "vc1", "type": "box", "x": 454, "y": 136, "w": 64, "h": 36, "label": "v2", "tone": "gray", "size": 20}, {"id": "kc2", "type": "box", "x": 382, "y": 180, "w": 64, "h": 36, "label": "k3", "tone": "gray", "size": 20}, {"id": "vc2", "type": "box", "x": 454, "y": 180, "w": 64, "h": 36, "label": "v3", "tone": "gray", "size": 20}, {"id": "xc3", "type": "text", "x": 340, "y": 242, "label": "x4", "size": 20}, {"id": "kc3", "type": "box", "x": 382, "y": 224, "w": 64, "h": 36, "label": "k4", "tone": "red", "size": 20}, {"id": "vc3", "type": "box", "x": 454, "y": 224, "w": 64, "h": 36, "label": "v4", "tone": "red", "size": 20}, {"id": "qc", "type": "box", "x": 536, "y": 224, "w": 64, "h": 36, "label": "q4", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "on", "type": "text", "x": 24, "y": 344, "label": "output [0.5003, 1.5092]", "size": 18}, {"id": "oc", "type": "text", "x": 340, "y": 344, "label": "output [0.5003, 1.5092]", "size": 18}], "note": "x4 arrives. The left side recomputes the keys and values of x1..x4 **all over again** (4 red rows). The right side reuses the 3 gray rows and computes **only k4 and v4**. Both outputs are [0.5003, 1.5092].", "guess": {"ask": "Totals after x5 (no cache / cache)?", "choices": ["9 / 5", "12 / 5", "12 / 6"], "answer": ["12 / 5"]}}, {"title": "new token x5", "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "this step 5 · total 12", "tone": "red", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "this step 1 · total 5", "tone": "red", "size": 18}, {"id": "xn4", "type": "text", "x": 24, "y": 286, "label": "x5", "size": 20}, {"id": "kn4", "type": "box", "x": 66, "y": 268, "w": 64, "h": 36, "label": "k5", "tone": "red", "size": 20}, {"id": "vn4", "type": "box", "x": 138, "y": 268, "w": 64, "h": 36, "label": "v5", "tone": "red", "size": 20}, {"id": "qn", "type": "box", "x": 220, "y": 268, "w": 64, "h": 36, "label": "q5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "kc3", "type": "box", "x": 382, "y": 224, "w": 64, "h": 36, "label": "k4", "tone": "gray", "size": 20}, {"id": "vc3", "type": "box", "x": 454, "y": 224, "w": 64, "h": 36, "label": "v4", "tone": "gray", "size": 20}, {"id": "xc4", "type": "text", "x": 340, "y": 286, "label": "x5", "size": 20}, {"id": "kc4", "type": "box", "x": 382, "y": 268, "w": 64, "h": 36, "label": "k5", "tone": "red", "size": 20}, {"id": "vc4", "type": "box", "x": 454, "y": 268, "w": 64, "h": 36, "label": "v5", "tone": "red", "size": 20}, {"id": "qc", "type": "box", "x": 536, "y": 268, "w": 64, "h": 36, "label": "q5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "on", "type": "text", "x": 24, "y": 344, "label": "output [1.3479, 3.3596]", "size": 18}, {"id": "oc", "type": "text", "x": 340, "y": 344, "label": "output [1.3479, 3.3596]", "size": 18}], "note": "Same again for x5. This step the left computes **5**, the right **1**. The totals are ==12 vs 5==, and the outputs are still identical."}, {"title": "summary", "remove": ["xn0", "kn0", "vn0", "xn1", "kn1", "vn1", "xn2", "kn2", "vn2", "xn3", "kn3", "vn3", "xn4", "kn4", "vn4", "qn", "qc", "on", "oc", "same"], "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "total 12", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "total 5", "size": 18}, {"id": "kc4", "type": "box", "x": 382, "y": 268, "w": 64, "h": 36, "label": "k5", "tone": "gray", "size": 20}, {"id": "vc4", "type": "box", "x": 454, "y": 268, "w": 64, "h": 36, "label": "v5", "tone": "gray", "size": 20}, {"id": "keep0", "type": "text", "x": 24, "y": 150, "label": "nothing kept", "size": 19}, {"id": "keep1", "type": "text", "x": 24, "y": 186, "label": "(start over next time)", "size": 19}, {"id": "l1", "type": "text", "x": 24, "y": 344, "label": "1000-token prompt, then 1000 passes:", "size": 19}, {"id": "l2", "type": "text", "x": 24, "y": 388, "label": "no cache 1,499,500 · cache 1,999", "tone": "blue", "size": 20}], "note": "The gap widens as tokens pile up. After a 1000-token prompt, 1000 forward passes cost **1,499,500** computations without a cache and **1,999** with one. The price: the rows kept on the right occupy memory until the request ends."}]}
```
:::

The left side does the work without a cache, the right side with one. Red rows are keys and values computed this step, gray rows are stored ones reused as they are, and the blue box is the query used this step. The numbers at the top count this step's computations and the running total.

Let's check the same computation in code. It prints whether the two ways give the same output and how many computations each did.

```python
import math

X = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0], [0.5, -1.0], [2.0, 0.5]]   # vectors of tokens x1..x5
Wq = [[1.0, 0.0], [0.0, 1.0]]                                      # query weights
Wk = [[0.5, 1.0], [1.0, 0.0]]                                      # key weights
Wv = [[1.0, 2.0], [0.0, 1.0]]                                      # value weights

def mat(x, W):
    return [sum(x[i] * W[i][j] for i in range(2)) for j in range(2)]

def attend(q, Ks, Vs):
    s = [sum(a * b for a, b in zip(q, k)) / math.sqrt(2) for k in Ks]
    m = max(s); e = [math.exp(v - m) for v in s]; z = sum(e)
    return [sum(e[i] / z * Vs[i][j] for i in range(len(Vs))) for j in range(2)]

prompt_len, steps = 3, 2
proj_nocache = proj_cache = 0
Kc, Vc = [], []                                   # the KV cache
for t in range(prompt_len, prompt_len + steps + 1):
    Ks = [mat(x, Wk) for x in X[:t]]; Vs = [mat(x, Wv) for x in X[:t]]   # no cache: redo all
    proj_nocache += t
    out_full = attend(mat(X[t - 1], Wq), Ks, Vs)
    for x in X[len(Kc):t]:                        # cache: only tokens not stored yet
        Kc.append(mat(x, Wk)); Vc.append(mat(x, Wv)); proj_cache += 1
    out_cache = attend(mat(X[t - 1], Wq), Kc, Vc)
    same = all(abs(a - b) < 1e-12 for a, b in zip(out_full, out_cache))
    print(f"{t} tokens: output {[round(v, 4) for v in out_cache]} same={same} cache length={len(Kc)}")
print("K/V computations - no cache:", proj_nocache, "/ cache:", proj_cache)

n, m = 1000, 1000                                 # 1000 forward passes after a 1000-token prompt
print("long example - no cache:", sum(n + i for i in range(m)), "/ cache:", n + m - 1)
```

Output

```text
3 tokens: output [0.8118, 2.3554] same=True cache length=3
4 tokens: output [0.5003, 1.5092] same=True cache length=4
5 tokens: output [1.3479, 3.3596] same=True cache length=5
K/V computations - no cache: 12 / cache: 5
long example - no cache: 1499500 / cache: 1999
```

Every step printed "same=True". The cache doesn't change the result; it only cuts the work.

## Why it works

1. To produce the new token's output you need its one query and **the keys and values of every token so far**.
2. Because of the causal mask, token j's representation is built only from tokens up to j. Adding tokens later leaves that representation alone, and so the key and value vectors made from it stay the same too.
3. Recomputing values that never change is waste, so we store them. The "same=True" lines above confirm this reasoning.
4. Past tokens' queries are never needed again: choosing the next token only needs the output at the latest position. That's why it's a "KV cache" and not a "QKV cache".
5. The price is memory. The cache grows with the number of tokens, and it is multiplied by the number of requests served at once.

::: why
Two facts together give the answer: "earlier tokens' keys and values don't change when tokens are added" (the causal mask) and "the next token needs only the latest query". So storing and reusing keys and values is enough.
:::

## Where it breaks

- **The memory wall**: the cache is the KV size per token × the number of tokens. Plugging in real model sizes in the code below, OPT-13B needs up to about 1.6 GB per request. Kwon et al., §3, says that even giving all GPU memory to the KV cache holds only a few tens of requests. Cutting this waste is where vLLM starts.
- **Same token, different cache**: as Kwon et al., §2.2, points out, a token's keys and values depend on all the tokens before it. The same word with different context or position has different keys and values. Change even one character early on, and the cache after it must be recomputed.
- **Bidirectional encoders**: in an encoder with no mask, where every position sees every other, adding a token changes the earlier tokens' representations too. There, the cache can't be reused this way.
- **Ways to shrink it**: the GQA paper (Ainslie et al., 2023) covers using fewer key/value heads than query heads. One key/value head is MQA (multi-query attention); something in between is GQA (grouped-query attention). Then "heads" in the formula becomes the number of key/value heads, and the cache shrinks. You can also cut the bytes per value: vLLM lets you pick a storage format such as fp8 with the `--kv-cache-dtype` option (per its docs on 2026-12-21).

Let's compute the KV size per token from the formula.

```python
def kv_bytes_per_token(layers, kv_heads, head_dim, bytes_per_value):
    return 2 * layers * kv_heads * head_dim * bytes_per_value   # 2 = K and V

tiny = kv_bytes_per_token(2, 2, 4, 2)
opt13b = kv_bytes_per_token(40, 40, 128, 2)
gpt3 = kv_bytes_per_token(96, 96, 128, 2)
print("toy:", tiny, "bytes/token")
print(f"OPT-13B: {opt13b:,} bytes/token = {opt13b/1024:.0f} KiB, 2048 tokens {opt13b*2048/2**30:.2f} GiB (= {opt13b*2048/1e9:.2f} x 10^9 bytes)")
print(f"GPT-3 175B: {gpt3:,} bytes/token = {gpt3/2**20:.1f} MiB, 2048 tokens {gpt3*2048/2**30:.1f} GiB")
```

Output

```text
toy: 64 bytes/token
OPT-13B: 819,200 bytes/token = 800 KiB, 2048 tokens 1.56 GiB (= 1.68 x 10^9 bytes)
GPT-3 175B: 4,718,592 bytes/token = 4.5 MiB, 2048 tokens 9.0 GiB
```

Units: KiB = 1024 bytes, MiB = 1024 KiB, GiB = 1024 MiB. OPT-13B's 40 layers, 40 heads and hidden size 5120 come from Table 1 of the OPT paper; the head dimension 128 is 5120 ÷ 40. Kwon et al., §3, works out the same model as "2 × 5120 × 40 × 2 = 800 KB" and says a request of up to 2048 tokens can take up to 1.6 GB (here, 800 KiB × 2048 = 1,600 MiB). GPT-3 175B's 96 layers, 96 heads and head dimension 128 come from Table 2.1 of the GPT-3 paper, assuming FP16 and standard multi-head attention.

## Compared with

:::: compare
::: col
**Memoization**

```python
memo = {}
def fib(n):
    if n in memo:
        return memo[n]
    memo[n] = n if n < 2 else fib(n-1) + fib(n-2)
    return memo[n]
```

A dictionary: look up any result by its input.
:::
::: col
**KV cache**

```python
K, V = [], []
def step(x):
    K.append(Wk(x)); V.append(Wv(x))  # only the new token's share
    return attend(Wq(x), K, V)
```

A list that only grows at the end, in position order.
:::
::::

What's the same: both store a computed result so it's never computed again. Three things differ.

- Memoization can reuse a result whenever the same input comes back. A KV cache can be reused only when "everything before is identical".
- A memo table is usually small. A KV cache takes gigabytes of GPU memory.
- Memoization pulls out any single entry. A KV cache is read from start to end, in full, every step.

## Check yourself

::: check
In your own words: why isn't the query (Q) stored in the KV cache?

Choosing the next token needs only the latest token's output, and that output is computed from the latest token's one query and every token's keys and values. Past tokens' queries are never used again.
:::

::: check
Use the formula: what is the KV size per token for a model with 32 layers, 8 key/value heads, head dimension 128, in FP16?

2 × 32 × 8 × 128 × 2 = 131,072 bytes, which is 128 KiB.
:::

::: check
Without looking, recount the computations in the picture. Why does the no-cache total go 3, 7, 12?

Each step recomputes as many tokens as there are so far (3, 4, 5). Added up: 3, 3 + 4, 3 + 4 + 5. With the cache it's 3, 3 + 1, 3 + 1 + 1, so it stops at 5.
:::
