---
{
  "title": "The Transformer architecture on one page (Figure 1)",
  "summary": "Read Figure 1's 6 encoder and 6 decoder layers in the order a short sentence's shape changes as it passes through them."
}
---
## Why bother?

The first time you see Figure 1 of the paper, it's a crowd of boxes and arrows. So where does the data actually go, and in what shape?

Figure 1 of "Attention Is All You Need" puts the whole Transformer on one page. But block names alone don't tell you what turns into what. This page feeds one short translation example into Figure 1 and follows **how the shape of the data (rows × columns) changes as it passes each block**.

Following the shapes makes two things obvious: which block uses which block's result, and why every block sticks to 512 dimensions. The numbers are the base model's settings, all from §3 and Table 3 of the paper.

## Names first

- **Encoder**: the side that reads the source tokens and turns them into continuous vector representations. The paper calls the result z (§3).
- **Decoder**: the side that looks at z and the output so far, and makes the next token, one at a time.
- **Sub-layer**: one block inside a layer. An encoder layer has two (self-attention, feed-forward); a decoder layer has three (masked self-attention, encoder-decoder attention, feed-forward) (§3.1).
- **Query, key, value**: the three vectors attention makes for every position, written Q, K and V for short. Queries are compared with keys to get a weight table, and those weights mix the values.
- **Residual connection and layer normalization**: the "Add & Norm" boxes in Figure 1. A sub-layer's output is added to that sub-layer's input (the residual connection), then layer normalization is applied. Writing the input as x and the sub-layer as Sublayer, it's LayerNorm(x + Sublayer(x)).
- **Model dimension (d_model)**: the length of the vectors every sub-layer and the embedding produce. 512 in the base model.
- **Head**: one separately computed attention inside multi-head attention. The base model has h = 8 heads, and each head's key and value dimension (d_k, d_v) is 64 (§3.2.2).
- **Feed-forward inner dimension (d_ff)**: how wide the feed-forward network gets in the middle: 2048 (§3.3).
- **Encoder-decoder attention**: attention whose queries come from the decoder and whose keys and values come from the encoder output (§3.2.3).
- **Logit**: a score before it is turned into a probability, one per word in the vocabulary.

Think of an **assembly line that uses standard trays**. Every workstation takes a "512-slot-wide tray" and sends out a tray of the same standard size. Inside a station the tray may be widened or split for a moment, but it always leaves in the same size. That's why you can line up 6 stations, or as many as you like.

## Where we start

- Source: 3 tokens, for example the token numbers of "I", "love", "you".
- Output so far: 2 tokens, the start symbol (`<s>`) and one first translated token (for example "Ich"). The decoder input is the output **shifted right by one** like this (§3.1).
- Vocabulary: the shared BPE vocabulary of about 37000 from the English-German (EN-DE) experiments (§5.1).
- Learned weights: one embedding table, 6 encoder layers and 6 decoder layers.

## Step by step

One rule. **Every sub-layer takes a (tokens, 512) shape and returns the same shape. Only inside attention is it split into 64 dimensions per head, then joined back together.**

::: sketch
```json
{"caption": "Figure 1 of the paper built block by block from the bottom, with the data shape after each block", "kind": "frames", "width": 720, "height": 720, "frames": [{"title": "start", "add": [{"id": "te0", "type": "box", "x": 24, "y": 662, "w": 90, "h": 38, "label": "I", "size": 20}, {"id": "te1", "type": "box", "x": 124, "y": 662, "w": 90, "h": 38, "label": "love", "size": 20}, {"id": "te2", "type": "box", "x": 224, "y": 662, "w": 90, "h": 38, "label": "you", "size": 20}, {"id": "td0", "type": "box", "x": 376, "y": 662, "w": 90, "h": 38, "label": "<s>", "size": 20}, {"id": "td1", "type": "box", "x": 476, "y": 662, "w": 90, "h": 38, "label": "Ich", "size": 20}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "The 3 source tokens go to the encoder,", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "the 2 decoder inputs to the decoder", "size": 19}], "note": "Like Figure 1 in the paper, we stack from the bottom up: encoder on the left, decoder on the right. The decoder input is the start symbol plus the first translated token, i.e. **the output shifted right by one**.", "guess": {"ask": "After the embedding, what shape is the source representation?", "choices": ["(3, 64)", "(3, 512)", "(3, 2048)"], "answer": ["(3, 512)"]}}, {"title": "embedding", "add": [{"id": "benc_emb", "type": "box", "x": 24, "y": 588, "w": 320, "h": 56, "tone": "red"}, {"id": "nenc_emb", "type": "text", "x": 36, "y": 606, "label": "embedding + position", "tone": "red", "size": 18}, {"id": "senc_emb", "type": "text", "x": 36, "y": 628, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "bdec_emb", "type": "box", "x": 376, "y": 588, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_emb", "type": "text", "x": 388, "y": 606, "label": "embedding + position", "tone": "red", "size": 18}, {"id": "sdec_emb", "type": "text", "x": 388, "y": 628, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "aenc_emb", "type": "arrow", "x": 184, "y": 658, "x2": 184, "y2": 646, "tone": "red"}, {"id": "adec_emb", "type": "arrow", "x": 536, "y": 658, "x2": 536, "y2": 646, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "each token → a 512-dim vector × √512", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "+ a 512-dim positional encoding", "size": 19}], "note": "Each token's 512-dim vector is taken from the embedding table, multiplied by √512, and a positional encoding is added. The shapes become **(3, 512)** for the source and **(2, 512)** for the decoder.", "guess": {"ask": "In self-attention, what shape is one head's Q, K, V?", "choices": ["(3, 64)", "(3, 512)", "(8, 64)"], "answer": ["(3, 64)"]}}, {"title": "encoder self-attention", "remove": ["d2"], "add": [{"id": "benc_emb", "type": "box", "x": 24, "y": 588, "w": 320, "h": 56}, {"id": "nenc_emb", "type": "text", "x": 36, "y": 606, "label": "embedding + position", "size": 18}, {"id": "bdec_emb", "type": "box", "x": 376, "y": 588, "w": 320, "h": 56}, {"id": "ndec_emb", "type": "text", "x": 388, "y": 606, "label": "embedding + position", "size": 18}, {"id": "benc_attn", "type": "box", "x": 24, "y": 516, "w": 320, "h": 56, "tone": "red"}, {"id": "nenc_attn", "type": "text", "x": 36, "y": 534, "label": "self-attention", "tone": "red", "size": 18}, {"id": "senc_attn", "type": "text", "x": 36, "y": 556, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "aenc_emb", "type": "arrow", "x": 184, "y": 658, "x2": 184, "y2": 646}, {"id": "aenc_attn", "type": "arrow", "x": 184, "y": 586, "x2": 184, "y2": 574, "tone": "red"}, {"id": "adec_emb", "type": "arrow", "x": 536, "y": 658, "x2": 536, "y2": 646}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "8 heads, each with Q, K, V (3, 64)", "size": 19}, {"id": "gt", "type": "text", "x": 24, "y": 96, "label": "one head's weight table (3, 3)", "size": 18}, {"id": "gc0", "type": "text", "x": 127, "y": 130, "label": "I", "size": 18}, {"id": "gc1", "type": "text", "x": 179, "y": 130, "label": "love", "size": 18}, {"id": "gc2", "type": "text", "x": 246, "y": 130, "label": "you", "size": 18}, {"id": "gr0", "type": "text", "x": 24, "y": 167, "label": "I", "size": 18}, {"id": "g0_0", "type": "box", "x": 104, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_1", "type": "box", "x": 168, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_2", "type": "box", "x": 232, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "gr1", "type": "text", "x": 24, "y": 207, "label": "love", "size": 18}, {"id": "g1_0", "type": "box", "x": 104, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "g1_1", "type": "box", "x": 168, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "g1_2", "type": "box", "x": 232, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "gr2", "type": "text", "x": 24, "y": 247, "label": "you", "size": 18}, {"id": "g2_0", "type": "box", "x": 104, "y": 230, "w": 58, "h": 34, "size": 18}, {"id": "g2_1", "type": "box", "x": 168, "y": 230, "w": 58, "h": 34, "size": 18}, {"id": "g2_2", "type": "box", "x": 232, "y": 230, "w": 58, "h": 34, "size": 18}], "note": "Each of the 8 heads makes its Q, K, V at (3, 64) and computes a token-to-token weight table of ==(3, 3)==. Joining the 8 heads' results gives (3, 512) again."}, {"title": "encoder feed-forward", "remove": ["gt", "gc0", "gc1", "gc2", "gr0", "g0_0", "g0_1", "g0_2", "gr1", "g1_0", "g1_1", "g1_2", "gr2", "g2_0", "g2_1", "g2_2"], "add": [{"id": "benc_attn", "type": "box", "x": 24, "y": 516, "w": 320, "h": 56}, {"id": "nenc_attn", "type": "text", "x": 36, "y": 534, "label": "self-attention", "size": 18}, {"id": "benc_ffn", "type": "box", "x": 24, "y": 444, "w": 320, "h": 56, "tone": "red"}, {"id": "nenc_ffn", "type": "text", "x": 36, "y": 462, "label": "feed-forward", "tone": "red", "size": 18}, {"id": "senc_ffn", "type": "text", "x": 36, "y": 484, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "aenc_attn", "type": "arrow", "x": 184, "y": 586, "x2": 184, "y2": 574}, {"id": "aenc_ffn", "type": "arrow", "x": 184, "y": 514, "x2": 184, "y2": 502, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "each position: 512 → 2048 → 512", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "the middle shape is (3, 2048)", "size": 19}], "note": "The feed-forward network widens and narrows each position separately: 512 → 2048 → 512. Only inside is it (3, 2048); it comes out as **(3, 512)** again."}, {"title": "6 encoder layers → z", "add": [{"id": "benc_ffn", "type": "box", "x": 24, "y": 444, "w": 320, "h": 56}, {"id": "nenc_ffn", "type": "text", "x": 36, "y": 462, "label": "feed-forward", "size": 18}, {"id": "bz", "type": "box", "x": 24, "y": 346, "w": 320, "h": 56, "tone": "red"}, {"id": "nz", "type": "text", "x": 36, "y": 364, "label": "encoder output z", "tone": "red", "size": 18}, {"id": "sz", "type": "text", "x": 36, "y": 386, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "aenc_ffn", "type": "arrow", "x": 184, "y": 514, "x2": 184, "y2": 502}, {"id": "az", "type": "arrow", "x": 184, "y": 442, "x2": 184, "y2": 404, "tone": "red"}, {"id": "fe", "type": "box", "x": 16, "y": 436, "w": 336, "h": 144}, {"id": "le", "type": "text", "x": 200, "y": 422, "label": "6 layers", "tone": "red", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "6 layers repeat both sub-layers", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "encoder output z is (3, 512)", "size": 19}], "note": "6 layers repeat these two sub-layers in turn, giving the encoder output **z (3, 512)**. Since the shape never changes, any number of layers can be stacked.", "guess": {"ask": "What shape is the decoder's masked self-attention weight table?", "choices": ["(2, 2)", "(2, 3)", "(3, 3)"], "answer": ["(2, 2)"]}}, {"title": "decoder masked attention", "remove": ["d2"], "add": [{"id": "bz", "type": "box", "x": 24, "y": 346, "w": 320, "h": 56}, {"id": "nz", "type": "text", "x": 36, "y": 364, "label": "encoder output z", "size": 18}, {"id": "bdec_mask", "type": "box", "x": 376, "y": 516, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_mask", "type": "text", "x": 388, "y": 534, "label": "masked self-attention", "tone": "red", "size": 18}, {"id": "sdec_mask", "type": "text", "x": 388, "y": 556, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "az", "type": "arrow", "x": 184, "y": 442, "x2": 184, "y2": 404}, {"id": "adec_mask", "type": "arrow", "x": 536, "y": 586, "x2": 536, "y2": 574, "tone": "red"}, {"id": "le", "type": "text", "x": 200, "y": 422, "label": "6 layers", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "later positions are hidden", "size": 19}, {"id": "gt", "type": "text", "x": 24, "y": 96, "label": "weight table (2, 2), top right is 0", "size": 18}, {"id": "gc0", "type": "text", "x": 118, "y": 130, "label": "<s>", "size": 18}, {"id": "gc1", "type": "text", "x": 181, "y": 130, "label": "Ich", "size": 18}, {"id": "gr0", "type": "text", "x": 24, "y": 167, "label": "<s>", "size": 18}, {"id": "g0_0", "type": "box", "x": 104, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_1", "type": "box", "x": 168, "y": 150, "w": 58, "h": 34, "label": "0", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "gr1", "type": "text", "x": 24, "y": 207, "label": "Ich", "size": 18}, {"id": "g1_0", "type": "box", "x": 104, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "g1_1", "type": "box", "x": 168, "y": 190, "w": 58, "h": 34, "size": 18}], "note": "The decoder's first sub-layer. The weight table is (2, 2), but **positions after a token are hidden** and become 0. So the first row (the start symbol) looks only at itself.", "guess": {"ask": "What shape is the encoder-decoder attention weight table?", "choices": ["(2, 2)", "(2, 3)", "(3, 2)"], "answer": ["(2, 3)"]}}, {"title": "encoder-decoder attention", "add": [{"id": "bdec_mask", "type": "box", "x": 376, "y": 516, "w": 320, "h": 56}, {"id": "ndec_mask", "type": "text", "x": 388, "y": 534, "label": "masked self-attention", "size": 18}, {"id": "bdec_cross", "type": "box", "x": 376, "y": 444, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_cross", "type": "text", "x": 388, "y": 462, "label": "encoder-decoder attention", "tone": "red", "size": 18}, {"id": "sdec_cross", "type": "text", "x": 388, "y": 484, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "adec_mask", "type": "arrow", "x": 536, "y": 586, "x2": 536, "y2": 574}, {"id": "adec_cross", "type": "arrow", "x": 536, "y": 514, "x2": 536, "y2": 502, "tone": "red"}, {"id": "zx", "type": "arrow", "x": 346, "y": 374, "x2": 372, "y2": 472, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "Q from the decoder (2), K and V from z (3)", "size": 19}, {"id": "gt", "type": "text", "x": 24, "y": 96, "label": "weight table (2, 3)", "size": 18}, {"id": "gc0", "type": "text", "x": 127, "y": 130, "label": "I", "size": 18}, {"id": "gc1", "type": "text", "x": 179, "y": 130, "label": "love", "size": 18}, {"id": "gc2", "type": "text", "x": 246, "y": 130, "label": "you", "size": 18}, {"id": "g0_1", "type": "box", "x": 168, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_2", "type": "box", "x": 232, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g1_2", "type": "box", "x": 232, "y": 190, "w": 58, "h": 34, "size": 18}], "note": "Queries (Q) come from the 2 decoder positions; keys (K) and values (V) from the 3 positions of the encoder output z. So the weight table is ==(2, 3)==, and every decoder position looks at the whole source."}, {"title": "decoder feed-forward", "remove": ["gt", "gc0", "gc1", "gc2", "gr0", "g0_0", "g0_1", "g0_2", "gr1", "g1_0", "g1_1", "g1_2"], "add": [{"id": "bdec_cross", "type": "box", "x": 376, "y": 444, "w": 320, "h": 56}, {"id": "ndec_cross", "type": "text", "x": 388, "y": 462, "label": "encoder-decoder attention", "size": 18}, {"id": "bdec_ffn", "type": "box", "x": 376, "y": 372, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_ffn", "type": "text", "x": 388, "y": 390, "label": "feed-forward", "tone": "red", "size": 18}, {"id": "sdec_ffn", "type": "text", "x": 388, "y": 412, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "adec_cross", "type": "arrow", "x": 536, "y": 514, "x2": 536, "y2": 502}, {"id": "adec_ffn", "type": "arrow", "x": 536, "y": 442, "x2": 536, "y2": 430, "tone": "red"}, {"id": "zx", "type": "arrow", "x": 346, "y": 374, "x2": 372, "y2": 472}, {"id": "fd", "type": "box", "x": 368, "y": 364, "w": 336, "h": 216}, {"id": "ld", "type": "text", "x": 552, "y": 350, "label": "6 layers", "tone": "red", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "after 6 decoder layers: still (2, 512)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "every sub-layer keeps the shape", "size": 19}], "note": "After the feed-forward, one decoder layer is done. 6 layers repeat these three sub-layers, and the shape stays **(2, 512)**.", "guess": {"ask": "What shape comes out of Linear?", "choices": ["(2, 512)", "(2, 37000)", "(37000, 512)"], "answer": ["(2, 37000)"]}}, {"title": "Linear", "add": [{"id": "bdec_ffn", "type": "box", "x": 376, "y": 372, "w": 320, "h": 56}, {"id": "ndec_ffn", "type": "text", "x": 388, "y": 390, "label": "feed-forward", "size": 18}, {"id": "blinear", "type": "box", "x": 376, "y": 270, "w": 320, "h": 56, "tone": "red"}, {"id": "nlinear", "type": "text", "x": 388, "y": 288, "label": "Linear (logits)", "tone": "red", "size": 18}, {"id": "slinear", "type": "text", "x": 388, "y": 310, "label": "(2, 37000)", "tone": "blue", "size": 18}, {"id": "adec_ffn", "type": "arrow", "x": 536, "y": 442, "x2": 536, "y2": 430}, {"id": "alinear", "type": "arrow", "x": 536, "y": 370, "x2": 536, "y2": 328, "tone": "red"}, {"id": "ld", "type": "text", "x": 552, "y": 350, "label": "6 layers", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "one score per word, about 37000", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "shares weights with the embedding", "size": 19}], "note": "Linear gives every position a score (logit) for each of the roughly 37000 words in the vocabulary. The shape widens to **(2, 37000)**."}, {"title": "Softmax", "add": [{"id": "blinear", "type": "box", "x": 376, "y": 270, "w": 320, "h": 56}, {"id": "nlinear", "type": "text", "x": 388, "y": 288, "label": "Linear (logits)", "size": 18}, {"id": "bsoftmax", "type": "box", "x": 376, "y": 194, "w": 320, "h": 56, "tone": "red"}, {"id": "nsoftmax", "type": "text", "x": 388, "y": 212, "label": "Softmax (probabilities)", "tone": "red", "size": 18}, {"id": "ssoftmax", "type": "text", "x": 388, "y": 234, "label": "(2, 37000)", "tone": "blue", "size": 18}, {"id": "alinear", "type": "arrow", "x": 536, "y": 370, "x2": 536, "y2": 328}, {"id": "asoftmax", "type": "arrow", "x": 536, "y": 268, "x2": 536, "y2": 252, "tone": "red"}, {"id": "out", "type": "text", "x": 388, "y": 166, "label": "last row → next token", "tone": "red", "size": 19}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "Softmax per row → probabilities summing to 1", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "last row = next-token distribution", "size": 19}], "note": "Softmax turns each row into probabilities. **The last row is the probability distribution of the next (third) output token.** When generating, the token picked here is added to the decoder input and only the decoder side runs again."}]}
```
:::

Like the figure in the paper, it stacks from the bottom up. In each box, the first line is the block's name and the blue second line is the shape of the data after that block. Each sub-layer box includes the Add & Norm that follows it. Red is the block just added, and the top left says what happens inside that block. Gray "0" cells are positions the mask hides.

Let's compute the same shape changes, plus a rough parameter count, in code. It includes biases and layer-normalization parameters, and counts one embedding table shared by three places (encoder input, decoder input and the final Linear) (§3.4).

```python
N, d_model, h, d_ff = 6, 512, 8, 2048
d_k = d_model // h            # §3.2.2: d_k = d_v = d_model / h
V = 37000                     # §5.1: shared BPE vocabulary of "about 37000"

src_len, tgt_len = 3, 2
print("one head's dimension d_k =", d_k)
print("encoder input:", (src_len, d_model))
print("one head's Q, K, V:", (src_len, d_k), "/ weight table:", (src_len, src_len))
print("inside the FFN:", (src_len, d_ff), "-> out:", (src_len, d_model))
print("decoder masked self-attention weights:", (tgt_len, tgt_len))
print("encoder-decoder attention weights:", (tgt_len, src_len))
print("final Linear output (logits):", (tgt_len, V))

mha = 4 * (d_model * d_model + d_model)            # W_Q, W_K, W_V, W_O
ffn = d_model * d_ff + d_ff + d_ff * d_model + d_model
ln = 2 * d_model
enc_layer = mha + ffn + 2 * ln
dec_layer = 2 * mha + ffn + 3 * ln
emb = V * d_model
total = N * enc_layer + N * dec_layer + emb
print(f"encoder layer {enc_layer:,} x6 = {N*enc_layer:,}")
print(f"decoder layer {dec_layer:,} x6 = {N*dec_layer:,}")
print(f"embedding {emb:,}")
print(f"total about {total/1e6:.1f}M (Table 3: 65M)")
```

Output

```text
one head's dimension d_k = 64
encoder input: (3, 512)
one head's Q, K, V: (3, 64) / weight table: (3, 3)
inside the FFN: (3, 2048) -> out: (3, 512)
decoder masked self-attention weights: (2, 2)
encoder-decoder attention weights: (2, 3)
final Linear output (logits): (2, 37000)
encoder layer 3,152,384 x6 = 18,914,304
decoder layer 4,204,032 x6 = 25,224,192
embedding 18,944,000
total about 63.1M (Table 3: 65M)
```

The estimate, 63.1M, is about 2M below Table 3's 65M. The paper gives the vocabulary only as "about 37000" and doesn't spell out every implementation detail, so the cause of the gap can't be confirmed. Still, you can see where the parameters gather: in each layer the feed-forward part is about twice the attention, and the one embedding table is about 30% of the total.

## Why it works

1. A residual connection adds the input x to the sub-layer's output. Adding needs equal shapes, so §3.1 says every sub-layer and the embedding produce outputs of dimension 512 (d_model).
2. Attention is split into 8 heads, but each head is cut down to 64 dimensions. So, as §3.2.2 says, the total computation is similar to a single head with 512 dimensions.
3. The decoder must not see "tokens not made yet". Shift the input right by one and hide the later positions, and the prediction at position i uses only outputs before i (§3.1). That's why training can compute every position at once without cheating.
4. Since encoder-decoder attention takes its keys and values from the encoder, the source is computed once in the encoder and reused by all 6 decoder layers.
5. The paper doesn't say why the embedding is multiplied by √512 (√d_model). This page doesn't guess either.

::: why
One fact, "a residual connection is an addition", forces every sub-layer to keep the same shape, and keeping the same shape is what lets layers stack freely. The "× N" in Figure 1 is the result.
:::

## Where it breaks

- **Where normalization sits**: this paper normalizes after the sub-layer, as LayerNorm(x + Sublayer(x)). The GPT-3 paper (§2.1) says it follows GPT-2 in using "pre-normalization". Models that share the Transformer name can differ in this placement.
- **Decoder-only models**: like OPT, many of today's language models are "decoder-only" (OPT abstract). They have no encoder and no encoder-decoder attention, and stack only masked self-attention and feed-forward.
- **What the figure leaves out**: where dropout goes (§5.4), the vocabulary size and the training settings are not in Figure 1.
- **Long inputs**: the weight table is (tokens × tokens), so doubling the length makes the table four times bigger.

## Compared with

:::: compare
::: col
**Encoder layer (2 sub-layers)**

1. Self-attention: source with source, nothing hidden
2. Feed-forward
:::
::: col
**Decoder layer (3 sub-layers)**

1. Masked self-attention: output with output, later positions hidden
2. Encoder-decoder attention: queries from the decoder, keys and values from the encoder
3. Feed-forward
:::
::::

Seen as functions chained together, one encoder layer looks like this. It takes a shape and returns the same shape, so a loop can call it as many times as you like.

```python
def encoder_layer(x):                 # x: (tokens, 512)
    y = add_norm(x, self_attn(x))     # LayerNorm(x + SelfAttn(x))
    return add_norm(y, ffn(y))        # LayerNorm(y + FFN(y)), still (tokens, 512)

for layer in range(6):
    x = encoder_layer(x)
```

In everyday terms it's like a **standard power plug**. Every power strip takes the same standard plug and offers the same standard sockets, so you can chain as many as you like.

::: fold
**If you know JavaScript**

In JavaScript it's a function that returns the same shape it takes, chained with `reduce`.

```js
const encoderLayer = (x) => {
  const y = addNorm(x, selfAttn(x));
  return addNorm(y, ffn(y));
};
const z = Array.from({ length: 6 }).reduce((x) => encoderLayer(x), input);
```
:::

## Check yourself

::: check
Explain why the encoder-decoder attention weight table is (2, 3), using where the queries and keys come from.

Queries come from the 2 decoder positions; keys come from the 3 source positions in the encoder output. A weight table is (number of queries, number of keys).
:::

::: check
If the feed-forward inner dimension changes from 2048 to 4096, what happens to the layer's output shape?

It stays (tokens, 512). It only gets wider inside, then shrinks back to 512. The d_ff 4096 experiment in Table 3, row (C), is exactly this case.
:::

::: check
Redraw Figure 1 without looking. Can you name the decoder layer's three sub-layers in order?

Masked multi-head self-attention → encoder-decoder attention → feed-forward, each followed by Add & Norm.
:::
