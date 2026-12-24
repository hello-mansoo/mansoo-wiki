---
{
  "title": "Quantization (INT8 · INT4 · FP8)",
  "summary": "Store weights or the KV cache in fewer bits, such as 8- or 4-bit integers instead of 16 bits, to save memory and reads."
}
---
## Why bother?

Can a 13B model fit on a 24 GB GPU? Its FP16 weights alone take 26 GB (Kwon et al. Table 1), so no. Even on one A100 40GB, only 12 GB is left for the KV cache. On top of that, decoding is slow because every forward pass reads all the weights.

**Quantization** stores each value in 8 or 4 bits instead of 16, easing both problems at once. The LLM.int8() paper (Dettmers et al., 2022) reports halving the memory needed for inference while keeping performance.

## Names first

- **Bit-width**: how many bits hold one value. FP16 uses 16, INT8 uses 8, INT4 uses 4.
- **Scale**: the factor that fits real numbers onto an integer grid. Divide by it when storing, multiply when using.
- **Absmax (absolute maximum) symmetric quantization**: choosing the scale so the largest absolute value in a group lands on the end of the integer range (127 for INT8).
- **Weight-only (e.g. W4A16)**: weights stored in 4 bits while the math runs in 16 bits. W is the bit count for weights, A for activations.
- **Post-training quantization (PTQ)**: quantizing a trained model without training it again. GPTQ and AWQ work this way.
- **Outlier**: a value far larger than the rest. The main troublemaker for quantization.

Think of swapping a finely marked ruler for one with only a few marks. It is lighter, but anything between marks gets rounded to the nearest one.

## Step by step

We start with five weights. The event is "store in fewer bits, then read back", and the rule is: scale = largest absolute value ÷ the integer end (127 for 8 bits, 7 for 4 bits); stored value = round(value ÷ scale); restored value = stored value × scale. Then we do the same to a group with one outlier.

::: sketch
```json
{"caption": "Five weights stored in 16 → 8 → 4 bits and read back, then one outlier ruining the grid", "kind": "frames", "width": 800, "height": 470, "frames": [{"title": "original", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "five weights (original values)", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "let's store them in fewer bits", "size": 20}, {"id": "zero", "type": "line", "x": 300, "y": 80, "x2": 300, "y2": 336, "tone": "gray"}, {"id": "nm0", "type": "text", "x": 24, "y": 104, "label": "w1", "size": 18}, {"id": "o0", "type": "box", "x": 300, "y": 88, "w": 17.4, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "0.123", "size": 18}, {"id": "nm1", "type": "text", "x": 24, "y": 156, "label": "w2", "size": 18}, {"id": "o1", "type": "box", "x": 227.4, "y": 140, "w": 72.6, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "−0.512", "size": 18}, {"id": "nm2", "type": "text", "x": 24, "y": 208, "label": "w3", "size": 18}, {"id": "o2", "type": "box", "x": 300, "y": 192, "w": 47.9, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "0.338", "size": 18}, {"id": "nm3", "type": "text", "x": 24, "y": 260, "label": "w4", "size": 18}, {"id": "o3", "type": "box", "x": 300, "y": 244, "w": 180.0, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "1.270", "size": 18}, {"id": "nm4", "type": "text", "x": 24, "y": 312, "label": "w5", "size": 18}, {"id": "o4", "type": "box", "x": 294.2, "y": 296, "w": 5.8, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "−0.041", "size": 18}, {"id": "lg", "type": "text", "x": 24, "y": 440, "label": "gray bar: original · blue bar: stored and read back", "size": 18}], "note": "Five weights. The largest absolute value is w4's **1.27**. We store them in 16, 8 and 4 bits, read them back, and see ==how much they change==."}, {"title": "16 bits", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "into 16 bits (FP16) and back", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "max error 0.00047: almost unchanged", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 17.4, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "0.123 → 0.12299", "size": 18}, {"id": "r1", "type": "box", "x": 227.4, "y": 158, "w": 72.6, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "−0.512 → −0.51221", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 47.9, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "0.338 → 0.33789", "size": 18}, {"id": "r3", "type": "box", "x": 300, "y": 262, "w": 179.9, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "1.270 → 1.26953", "size": 18}, {"id": "r4", "type": "box", "x": 294.2, "y": 314, "w": 5.8, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "−0.041 → −0.04099", "size": 18}], "note": "Stored in 16-bit floating point (FP16) and read back, the max error is **0.00047**. The bars ==nearly overlap==.", "guess": {"ask": "In 8 bits, which integer does 1.27 become?", "choices": ["12", "100", "127"], "answer": ["127"]}}, {"title": "8 bits", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "8 bits: scale = 1.27 ÷ 127 = 0.0100", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "integers −127..127 · max error 0.003", "tone": "blue", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 17.0, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 12 → 0.120", "size": 18}, {"id": "r1", "type": "box", "x": 227.7, "y": 158, "w": 72.3, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = −51 → −0.510", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 48.2, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 34 → 0.340", "size": 18}, {"id": "r3", "type": "box", "x": 300, "y": 262, "w": 180.0, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 127 → 1.270", "size": 18}, {"id": "r4", "type": "box", "x": 294.3, "y": 314, "w": 5.7, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "q = −4 → −0.040", "size": 18}], "note": "8 bits hold only the integers −127 to 127. Divide by scale = 1.27 ÷ 127 = **0.0100**, round, store; multiply back when used. The max error is **0.003**.", "guess": {"ask": "In 4 bits (integers −7..7), −0.041 becomes?", "choices": ["−0.041", "0", "−7"], "answer": ["0"]}}, {"title": "4 bits", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "4 bits: scale = 1.27 ÷ 7 = 0.1814", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "integers −7..7 · max error 0.058", "tone": "red", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 25.7, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 1 → 0.181", "tone": "red", "size": 18}, {"id": "r1", "type": "box", "x": 222.9, "y": 158, "w": 77.1, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = −3 → −0.544", "tone": "red", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 51.4, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 2 → 0.363", "size": 18}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 7 → 1.270", "size": 18}, {"id": "r4", "type": "box", "x": 300, "y": 314, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "q = 0 → 0.000", "tone": "red", "size": 18}], "note": "4 bits give only −7 to 7, so the scale grows to **0.1814**. The grid is coarse: w5 (−0.041) ==becomes 0==. The max error, at w1, is **0.058**."}, {"title": "memory", "remove": ["ft", "zero", "nm0", "o0", "r0", "tx0", "nm1", "o1", "r1", "tx1", "nm2", "o2", "r2", "tx2", "nm3", "o3", "r3", "tx3", "nm4", "o4", "r4", "tx4", "lg"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "weights of a 13B model", "size": 20}, {"id": "mb0", "type": "text", "x": 24, "y": 130, "label": "16 bits", "size": 20}, {"id": "mv0", "type": "box", "x": 140, "y": 110, "w": 480.0, "h": 40, "tone": "gray", "fill": "hachure"}, {"id": "ml0", "type": "text", "x": 632.0, "y": 130, "label": "26.0 GB", "size": 20}, {"id": "mb1", "type": "text", "x": 24, "y": 210, "label": "8 bits", "size": 20}, {"id": "mv1", "type": "box", "x": 140, "y": 190, "w": 240.0, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "ml1", "type": "text", "x": 392.0, "y": 210, "label": "13.0 GB", "size": 20}, {"id": "mb2", "type": "text", "x": 24, "y": 290, "label": "4 bits", "size": 20}, {"id": "mv2", "type": "box", "x": 140, "y": 270, "w": 120.0, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "ml2", "type": "text", "x": 272.0, "y": 290, "label": "6.5 GB", "size": 20}, {"id": "mn", "type": "text", "x": 24, "y": 378, "label": "half the bits per value, half the size (scales left out)", "size": 19}], "note": "Half the bits per value, half the size. A 13B model's weights take **26.0 GB** at 16 bits, 13.0 GB at 8, and **6.5 GB** at 4. The scale stored per group is left out.", "guess": {"ask": "With 12.7 in place of 1.27, the 8-bit scale is?", "choices": ["0.01", "0.1", "1"], "answer": ["0.1"]}}, {"title": "outlier + 8 bits", "remove": ["mb0", "mv0", "ml0", "mb1", "mv1", "ml1", "mb2", "mv2", "ml2", "mn"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "outlier 12.7: 8-bit scale = 0.1000", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "a grid 10× coarser · max error 0.041", "tone": "red", "size": 20}, {"id": "zero", "type": "line", "x": 300, "y": 80, "x2": 300, "y2": 336, "tone": "gray"}, {"id": "nm0", "type": "text", "x": 24, "y": 104, "label": "w1", "size": 18}, {"id": "o0", "type": "box", "x": 300, "y": 88, "w": 4, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 4, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 1 → 0.100", "size": 18}, {"id": "nm1", "type": "text", "x": 24, "y": 156, "label": "w2", "size": 18}, {"id": "o1", "type": "box", "x": 292.7, "y": 140, "w": 7.3, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r1", "type": "box", "x": 292.9, "y": 158, "w": 7.1, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = −5 → −0.500", "size": 18}, {"id": "nm2", "type": "text", "x": 24, "y": 208, "label": "w3", "size": 18}, {"id": "o2", "type": "box", "x": 300, "y": 192, "w": 4.8, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 4.3, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 3 → 0.300", "tone": "red", "size": 18}, {"id": "nm3", "type": "text", "x": 24, "y": 260, "label": "w4", "size": 18}, {"id": "o3", "type": "box", "x": 300, "y": 244, "w": 180.0, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r3", "type": "box", "x": 300, "y": 262, "w": 180.0, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 127 → 12.700", "size": 18}, {"id": "nm4", "type": "text", "x": 24, "y": 312, "label": "w5", "size": 18}, {"id": "o4", "type": "box", "x": 296, "y": 296, "w": 4, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r4", "type": "box", "x": 300, "y": 314, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "lg", "type": "text", "x": 24, "y": 440, "label": "gray bar: original · blue bar: stored and read back", "size": 18}], "note": "If w4 is an ==outlier== of 12.7, the 8-bit scale grows tenfold to **0.1000**. Small values crowd into a few integers and w5 becomes 0. The max error is 0.041.", "guess": {"ask": "With the outlier, in 4 bits 0.338 becomes?", "choices": ["0.3", "0", "1.8"], "answer": ["0"]}}, {"title": "outlier + 4 bits", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "outlier 12.7: 4-bit scale = 1.8143", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "all but the outlier become 0 · max error 0.512", "tone": "red", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "r1", "type": "box", "x": 300, "y": 158, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 7 → 12.700", "size": 18}], "note": "The same group in 4 bits has scale **1.8143**. Everything but the outlier ==becomes 0==. w2 (−0.512) is lost entirely, so the max error is **0.512**."}]}
```
:::

In each row, the gray bar is the original value and the blue bar below it is the value read back. Red marks values off by more than 0.03. The text on the right shows the stored integer (q) and the restored value.

```python
import struct

def fp16(x):                                   # store in 16-bit floating point and read back
    return struct.unpack("e", struct.pack("e", x))[0]

def absmax(xs, bits):
    qmax = 2 ** (bits - 1) - 1                 # 127 for 8 bits, 7 for 4 bits
    scale = max(abs(x) for x in xs) / qmax     # the largest absolute value maps to qmax
    q = [round(x / scale) for x in xs]         # round to integers and store
    back = [v * scale for v in q]              # multiply back when used
    return scale, q, back

for name, xs in [("normal", [0.123, -0.512, 0.338, 1.27, -0.041]),
                 ("outlier", [0.123, -0.512, 0.338, 12.7, -0.041])]:
    print(f"[{name}] 16-bit max error={max(abs(x - fp16(x)) for x in xs):.5f}")
    for bits in (8, 4):
        scale, q, back = absmax(xs, bits)
        err = max(abs(a - b) for a, b in zip(xs, back))
        print(f"  {bits}-bit: scale={scale:.4f} q={q} back={[round(v, 3) for v in back]} max error={err:.3f}")

N = 13e9
for bits in (16, 8, 4):
    print(f"13B model, {bits} bits: {N * bits / 8 / 1e9:.1f} GB")
```

Output

```text
[normal] 16-bit max error=0.00047
  8-bit: scale=0.0100 q=[12, -51, 34, 127, -4] back=[0.12, -0.51, 0.34, 1.27, -0.04] max error=0.003
  4-bit: scale=0.1814 q=[1, -3, 2, 7, 0] back=[0.181, -0.544, 0.363, 1.27, 0.0] max error=0.058
[outlier] 16-bit max error=0.00313
  8-bit: scale=0.1000 q=[1, -5, 3, 127, 0] back=[0.1, -0.5, 0.3, 12.7, 0.0] max error=0.041
  4-bit: scale=1.8143 q=[0, 0, 0, 7, 0] back=[0.0, 0.0, 0.0, 12.7, 0.0] max error=0.512
13B model, 16 bits: 26.0 GB
13B model, 8 bits: 13.0 GB
13B model, 4 bits: 6.5 GB
```

In 8 bits the normal group's error stays at 0.003 or less. In 4 bits the grid gets coarse and −0.041 becomes 0. With the outlier 12.7, the scale grows tenfold: even in 8 bits −0.041 vanishes, and in 4 bits everything but the outlier becomes 0. A 13B model's weights take 13 GB in 8 bits and 6.5 GB in 4 bits (not counting extras such as the scales).

## Why it works

1. The number of integer slots is set by the bit count: −127 to 127 for symmetric 8 bits, −7 to 7 for 4 bits.
2. Absmax spreads those slots out to reach the group's largest value, so the width of one slot is exactly the scale.
3. Rounding error is at most half a slot. Fewer bits or a bigger maximum means wider slots and bigger errors.
4. That is how a single outlier ruins the precision of a whole group, and why methods split values into small groups or handle outliers separately.

## Where it breaks

- **Outliers and the fixes**: LLM.int8() computes the systematic outlier features that appear in large models separately in 16 bits, and multiplies the rest (over 99.9% of values) in 8 bits. AWQ says "protecting only 1% of weights can greatly reduce error"; it picks the important channels from the activation distribution rather than the weights, and protects them by scaling those channels up.
- **Going lower**: GPTQ reports quantizing a 175B model to 3–4 bits in about 4 GPU hours with little accuracy loss, but at extremes such as 2-bit or ternary it only reaches "reasonable" accuracy.
- **Faster is not guaranteed**: memory shrinks, but speed only improves if there is a compute kernel for that format.
- **Scales use memory too**: a scale is stored per group, so the real size is a little above the numbers above.
- **The KV cache can be quantized too**: storing the KV cache in 8 bits or so fits more tokens in the same memory. vLLM's list of supported formats includes "Quantized KV Cache".
- **Formats vLLM supports (docs as of 2026-12-21)**: it lists AutoAWQ, BitsAndBytes, GPTQModel, LLM Compressor (FP8 W8A8, INT4 W4A16, INT8 W8A8 and more), NVIDIA Model Optimizer, AMD Quark and others. The list changes often.

## Check yourself

::: check
Explain with the scale why one outlier raises the quantization error of a whole group.

The scale is the largest absolute value ÷ the integer end, so an outlier inflates it and the small values crowd into a few integers or become 0.
:::

::: check
If a 13B model is quantized to 4 bits, roughly how much more room for the KV cache does an A100 40GB get?

The weights shrink from 26 GB to 6.5 GB, about 19.5 GB less, which can go to the KV cache and the like (a rough estimate, leaving out scale storage and other memory).
:::

::: check
Redo it without looking: store [0.5, −1.0, 0.25] with 4-bit absmax. What integers are stored, and what comes back?

The scale is 1.0 ÷ 7 ≈ 0.1429. 0.5 ÷ 0.1429 = 3.5, −1.0 ÷ 0.1429 = −7 and 0.25 ÷ 0.1429 = 1.75, which round to [4, −7, 2]; the restored values are about [0.571, −1.0, 0.286]. Python's round() sends an exact half (3.5) to the even neighbor (4).
:::
