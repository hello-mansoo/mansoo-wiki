---
{
  "title": "Encoder, decoder and decoder-only",
  "summary": "The encoder reads the whole input at once, the decoder writes one token at a time; only the range attention may see differs."
}
---
## Why bother?

What does it take to turn "I like cats" into "Ich mag Katzen"?

Two jobs are mixed together. The source may be read **from start to finish**. The translation, though, has to be written **one token at a time**, and the part not yet written can't be seen. The Transformer paper splits these two jobs: an encoder reads the source and a decoder writes the translation (§3). Later models often keep only one of the two.

## Names first

- **Encoder**: the part that turns the input tokens (x1, …, xn) into a sequence of vectors of the same length, z = (z1, …, zn) (§3).
- **Decoder**: the part that consults z and produces the output one token at a time, feeding the tokens it already made back in as input. This is called auto-regressive (§3).
- **Self-attention**: attention among the tokens of one sentence. The query (Q), key (K) and value (V) all come from the same sentence.
- **Cross-attention**: attention whose queries come from the decoder and whose keys and values come from the encoder output. The paper calls it encoder-decoder attention (§3.2.3).
- **Encoder-only**: a model that stacks only the encoder. BERT is "a multi-layer bidirectional Transformer encoder" (BERT §3).
- **Decoder-only**: a model that stacks only self-attention layers that look backward, with no cross-attention. It takes the prompt and the tokens made so far as one line of input. The BERT paper describes OpenAI GPT as "a left-to-right architecture, where every token can only attend to previous tokens" (BERT §1).

Think of an interpreter. The encoder is the eyes that read the whole speech first; the decoder is the mouth that says one phrase at a time. The mouth remembers only what it has said, and whenever it needs to, it glances back at the speech. That glance is cross-attention.

## Step by step

We start with 3 source tokens and 3 translation tokens. In training, the decoder input is the correct translation **shifted by one**, with a start token `<s>` in front. This is what §3.1 calls "the output embeddings are offset by one position".

One rule. The paper's three attentions (§3.2.3) compute the same way; only **the range each one may see** differs.

::: sketch
```json
{"caption": "Who can see whom: encoder, decoder and cross-attention, then a decoder-only model", "kind": "frames", "width": 720, "height": 480, "frames": [{"title": "start", "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "the three rows used in training", "size": 20}, {"id": "rl0", "type": "text", "x": 24, "y": 110, "label": "source", "size": 18}, {"id": "tk0_0", "type": "box", "x": 190, "y": 88, "w": 116, "h": 44, "label": "I", "size": 18}, {"id": "tk0_1", "type": "box", "x": 318, "y": 88, "w": 116, "h": 44, "label": "like", "size": 18}, {"id": "tk0_2", "type": "box", "x": 446, "y": 88, "w": 116, "h": 44, "label": "cats", "size": 18}, {"id": "rl1", "type": "text", "x": 24, "y": 240, "label": "decoder input", "size": 18}, {"id": "tk1_0", "type": "box", "x": 190, "y": 218, "w": 116, "h": 44, "label": "<s>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tk1_1", "type": "box", "x": 318, "y": 218, "w": 116, "h": 44, "label": "Ich", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tk1_2", "type": "box", "x": 446, "y": 218, "w": 116, "h": 44, "label": "mag", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tk1_3", "type": "box", "x": 574, "y": 218, "w": 116, "h": 44, "label": "Katzen", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rl2", "type": "text", "x": 24, "y": 350, "label": "answer", "size": 18}, {"id": "tk2_0", "type": "box", "x": 190, "y": 328, "w": 116, "h": 44, "label": "Ich", "size": 18}, {"id": "tk2_1", "type": "box", "x": 318, "y": 328, "w": 116, "h": 44, "label": "mag", "size": 18}, {"id": "tk2_2", "type": "box", "x": 446, "y": 328, "w": 116, "h": 44, "label": "Katzen", "size": 18}, {"id": "tk2_3", "type": "box", "x": 574, "y": 328, "w": 116, "h": 44, "label": "</s>", "size": 18}, {"id": "sh0", "type": "arrow", "x": 248, "y": 264, "x2": 248, "y2": 326, "tone": "red"}, {"id": "sh1", "type": "arrow", "x": 376, "y": 264, "x2": 376, "y2": 326, "tone": "red"}, {"id": "sh2", "type": "arrow", "x": 504, "y": 264, "x2": 504, "y2": 326, "tone": "red"}, {"id": "sh3", "type": "arrow", "x": 632, "y": 264, "x2": 632, "y2": 326, "tone": "red"}], "note": "The source is I like cats. The decoder input is the correct translation ==shifted by one==, with a start token `<s>` in front. As the red arrows show, each position's answer is **the very next token** (§3.1)."}, {"title": "encoder self-attention", "remove": ["rl0", "tk0_0", "tk0_1", "tk0_2", "rl1", "tk1_0", "tk1_1", "tk1_2", "tk1_3", "rl2", "tk2_0", "tk2_1", "tk2_2", "tk2_3", "sh0", "sh1", "sh2", "sh3"], "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "① encoder self-attention: source to source", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "9 of 9 cells visible", "size": 19}, {"id": "hc0", "type": "text", "x": 166, "y": 90, "label": "I", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "like", "size": 18}, {"id": "hc2", "type": "text", "x": 332, "y": 90, "label": "cats", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 132, "label": "I", "size": 18}, {"id": "g0_0", "type": "box", "x": 130, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "hr1", "type": "text", "x": 24, "y": 178, "label": "like", "size": 18}, {"id": "g1_0", "type": "box", "x": 130, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g1_1", "type": "box", "x": 220, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "hr2", "type": "text", "x": 24, "y": 224, "label": "cats", "size": 18}, {"id": "g2_0", "type": "box", "x": 130, "y": 204, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g2_1", "type": "box", "x": 220, "y": 204, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g2_2", "type": "box", "x": 310, "y": 204, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "In the encoder, every source token sees the whole source. All 9 cells are ==blue==. The source is fully given, so looking ahead is not cheating.", "guess": {"ask": "How many of the 4 × 4 decoder self-attention cells are visible?", "choices": ["4", "10", "16"], "answer": ["10"]}}, {"title": "decoder self-attention", "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "② decoder self-attention: earlier only", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "10 of 16 cells visible", "size": 19}, {"id": "hc0", "type": "text", "x": 157, "y": 90, "label": "<s>", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "Ich", "size": 18}, {"id": "hc2", "type": "text", "x": 337, "y": 90, "label": "mag", "size": 18}, {"id": "hc3", "type": "text", "x": 411, "y": 90, "label": "Katzen", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 132, "label": "<s>", "size": 18}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_3", "type": "box", "x": 400, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr1", "type": "text", "x": 24, "y": 178, "label": "Ich", "size": 18}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_3", "type": "box", "x": 400, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr2", "type": "text", "x": 24, "y": 224, "label": "mag", "size": 18}, {"id": "g2_3", "type": "box", "x": 400, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr3", "type": "text", "x": 24, "y": 270, "label": "Katzen", "size": 18}, {"id": "g3_0", "type": "box", "x": 130, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g3_1", "type": "box", "x": 220, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g3_2", "type": "box", "x": 310, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g3_3", "type": "box", "x": 400, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "Decoder self-attention sees ==itself and what comes before==. The 6 cells above the diagonal are hidden, so only **10 of 16** are visible. The thing that hides them is the causal mask.", "guess": {"ask": "What shape (rows × columns) is the cross-attention table?", "choices": ["4 × 4", "4 × 3", "3 × 4"], "answer": ["4 × 3"]}}, {"title": "cross-attention", "remove": ["hc3", "g0_3", "g1_3", "g2_3", "g3_3"], "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "③ cross-attention: rows decoder, columns source", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "12 of 12 cells visible", "size": 19}, {"id": "hc0", "type": "text", "x": 166, "y": 90, "label": "I", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "like", "size": 18}, {"id": "hc2", "type": "text", "x": 332, "y": 90, "label": "cats", "size": 18}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "Cross-attention takes its queries (rows) from the decoder and its keys and values (columns) from the encoder output. It is **4 × 3**, and ==all 12 cells== are visible (§3.2.3)."}, {"title": "an answer per position", "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "② again, with each row's next token", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "four positions are trained at once", "size": 19}, {"id": "hc0", "type": "text", "x": 157, "y": 90, "label": "<s>", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "Ich", "size": 18}, {"id": "hc2", "type": "text", "x": 337, "y": 90, "label": "mag", "size": 18}, {"id": "hc3", "type": "text", "x": 411, "y": 90, "label": "Katzen", "size": 18}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_3", "type": "box", "x": 400, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_3", "type": "box", "x": 400, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g2_3", "type": "box", "x": 400, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g3_3", "type": "box", "x": 400, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "pd0", "type": "text", "x": 504, "y": 132, "label": "→ Ich", "tone": "red", "size": 18}, {"id": "pd1", "type": "text", "x": 504, "y": 178, "label": "→ mag", "tone": "red", "size": 18}, {"id": "pd2", "type": "text", "x": 504, "y": 224, "label": "→ Katzen", "tone": "red", "size": 18}, {"id": "pd3", "type": "text", "x": 504, "y": 270, "label": "→ </s>", "tone": "red", "size": 18}], "note": "Each row predicts the red token on its right: the `<s>` row predicts Ich, the Ich row predicts mag, and so on. No row can see ahead, so ==none can copy==, and all four positions can be trained at once.", "guess": {"ask": "Put source and translation in one line. How many cells does the Ich row see?", "choices": ["1", "4", "6"], "answer": ["4"]}}, {"title": "decoder-only", "remove": ["pd0", "pd1", "pd2", "pd3"], "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "decoder-only: source and translation in one line", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "21 of 36 cells visible", "size": 19}, {"id": "hc0", "type": "text", "x": 166, "y": 90, "label": "I", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "like", "size": 18}, {"id": "hc2", "type": "text", "x": 332, "y": 90, "label": "cats", "size": 18}, {"id": "hc3", "type": "text", "x": 426, "y": 90, "label": "Ich", "size": 18}, {"id": "hc4", "type": "text", "x": 517, "y": 90, "label": "mag", "size": 18}, {"id": "hc5", "type": "text", "x": 591, "y": 90, "label": "Katzen", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 132, "label": "I", "size": 18}, {"id": "g0_4", "type": "box", "x": 490, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_5", "type": "box", "x": 580, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr1", "type": "text", "x": 24, "y": 178, "label": "like", "size": 18}, {"id": "g1_4", "type": "box", "x": 490, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_5", "type": "box", "x": 580, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr2", "type": "text", "x": 24, "y": 224, "label": "cats", "size": 18}, {"id": "g2_4", "type": "box", "x": 490, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g2_5", "type": "box", "x": 580, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr3", "type": "text", "x": 24, "y": 270, "label": "Ich", "tone": "red", "size": 18}, {"id": "g3_0", "type": "box", "x": 130, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_1", "type": "box", "x": 220, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_2", "type": "box", "x": 310, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_3", "type": "box", "x": 400, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_4", "type": "box", "x": 490, "y": 250, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g3_5", "type": "box", "x": 580, "y": 250, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr4", "type": "text", "x": 24, "y": 316, "label": "mag", "size": 18}, {"id": "g4_0", "type": "box", "x": 130, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_1", "type": "box", "x": 220, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_2", "type": "box", "x": 310, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_3", "type": "box", "x": 400, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_4", "type": "box", "x": 490, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_5", "type": "box", "x": 580, "y": 296, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr5", "type": "text", "x": 24, "y": 362, "label": "Katzen", "size": 18}, {"id": "g5_0", "type": "box", "x": 130, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_1", "type": "box", "x": 220, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_2", "type": "box", "x": 310, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_3", "type": "box", "x": 400, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_4", "type": "box", "x": 490, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_5", "type": "box", "x": 580, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "A decoder-only model reads the source followed by the translation as one line. The red Ich row sees ==the 3 source tokens and itself==, 4 cells: it can see the source without cross-attention. **21 of 36** cells are visible."}]}
```
:::

Rows are queries and columns are keys. A blue cell means the row's token can see the column's token; a gray × cell is hidden.

```python
src = ["I", "like", "cats"]                        # encoder input (source)
tgt_in = ["<s>", "Ich", "mag", "Katzen"]           # decoder input (translation shifted by one)
tgt_out = ["Ich", "mag", "Katzen", "</s>"]         # what the decoder must predict

def show(title, rows, cols, can_see):
    print(title)
    for i, r in enumerate(rows):
        print(" ", r, "→", [c for j, c in enumerate(cols) if can_see(i, j)])

show("1. encoder self-attention (Q, K, V all from the source)", src, src, lambda i, j: True)
show("2. decoder self-attention (earlier positions only)", tgt_in, tgt_in, lambda i, j: j <= i)
show("3. cross-attention (Q from the decoder, K and V from the encoder output)", tgt_in, src, lambda i, j: True)
print("answer per position:", list(zip(tgt_in, tgt_out)))
```

Output

```text
1. encoder self-attention (Q, K, V all from the source)
  I → ['I', 'like', 'cats']
  like → ['I', 'like', 'cats']
  cats → ['I', 'like', 'cats']
2. decoder self-attention (earlier positions only)
  <s> → ['<s>']
  Ich → ['<s>', 'Ich']
  mag → ['<s>', 'Ich', 'mag']
  Katzen → ['<s>', 'Ich', 'mag', 'Katzen']
3. cross-attention (Q from the decoder, K and V from the encoder output)
  <s> → ['I', 'like', 'cats']
  Ich → ['I', 'like', 'cats']
  mag → ['I', 'like', 'cats']
  Katzen → ['I', 'like', 'cats']
answer per position: [('<s>', 'Ich'), ('Ich', 'mag'), ('mag', 'Katzen'), ('Katzen', '</s>')]
```

Decoder position i sees "the translation up to token i, plus the whole source" and predicts token i+1. In training all four positions are computed at once; when actually translating, the decoder starts from `<s>` and adds one token at a time.

The encoder and the decoder each stack the same layer N = 6 times, with a residual connection and layer normalization after every block (§3.1). The output of the encoder's last layer goes into the cross-attention of **every** decoder layer as K and V.

## Why it works

1. **Why the encoder sees everything**: the source is fully given. Looking at "cats" to settle what "like" means is not cheating.
2. **Why the decoder sees only earlier tokens**: when really translating, later tokens don't exist yet. If training let it look ahead, it would only learn to copy the answer. So training and use are kept under the same conditions (§3.1).
3. **Why cross-attention exists**: when the decoder is about to write "Katzen", it has to look up "cats" in the source. The decoder, which knows what it is about to write, supplies the query; the encoder, which knows the source, supplies the keys and values.
4. **Why keep only one half**: when the output is short, as in sentence classification, the encoder alone is enough (BERT). When the job is to continue text, you can put input and output in one line and use only the decoder. The source then becomes "earlier tokens", so self-attention sees it instead of cross-attention.

## Where it breaks

- **The price of decoder-only**: the prompt, too, is processed with backward-only attention, so early prompt tokens can't see later ones. An encoder sees both ways.
- **The limit of encoder-only**: BERT is trained to fill in hidden tokens from context on both sides (masked language model, BERT §1). It is not trained to continue text token by token, so it doesn't suit long generation.
- **Generation runs in order**: in training the answer is known, so every position is computed at once; in generation the model must run once per token. The KV cache is what cuts this cost.
- **Cost of cross-attention**: every layer builds a table of m decoder tokens × n encoder tokens.

## Compared with

:::: compare
::: col
**Encoder**

- What it may see: everything (both directions)
- Processes the input at once
- Example: BERT
:::
::: col
**Decoder (decoder-only)**

- What it may see: earlier tokens only
- Produces output one token at a time
- Example: the GPT family
:::
::::

::: fold
**If you know JavaScript**

The encoder is like a function that takes a whole array and transforms it at once with the `map` method. The decoder is like a function that, inside a `for` loop, feeds the result array built so far back in as input and appends the next element one at a time.
:::

## Check yourself

::: check
When training translation, why must the decoder input be the correct translation "shifted by one"?

Position i must predict answer token i+1, so input position i may hold only the answers up to token i. Without the shift, the token to predict would already be in the input.
:::

::: check
In cross-attention, where do Q, K and V each come from?

Q comes from the previous decoder layer's output; K and V come from the encoder's output (§3.2.3).
:::

::: check
How would you feed the source to a decoder-only model to translate? Explain it without looking at the last scene of the picture.

Use one line: the source followed by the translation. The translation tokens can see the source, which comes earlier, through self-attention, so it takes over the role of cross-attention.
:::
