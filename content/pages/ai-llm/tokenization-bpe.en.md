---
{
  "title": "Tokenization and byte-pair encoding (BPE)",
  "summary": "Cut text into the pieces a model works with (tokens). BPE builds its vocabulary by merging the pairs that appear together most often, first."
}
---
## Why bother?

How does a model read the text "lowest"? It doesn't, really. A model only handles numbers. So text must first be cut into fixed pieces, and each piece gets a number. The question is how big the pieces should be.

- **Cut into words**: "low", "lower" and "lowest" each get their own number. The vocabulary swells to hundreds of thousands, and a word never seen in training ("lowish") has no number at all. Such a word is called out-of-vocabulary (OOV).
- **Cut into letters**: the vocabulary is tiny, but sentences get very long. The model has more positions to process, and a single letter carries almost no meaning.

BPE picks a middle ground. Frequent chunks ("est", "low") stay as one piece, and rare words are split into pieces the model knows. So the vocabulary stays at the size you chose, yet an unseen word can still be written as a combination of known pieces (Sennrich et al., 2016). The English–German experiments in the Transformer paper also used BPE, with a vocabulary of about 37,000 tokens shared by the source and target languages (§5.1).

## Names first

- **Token**: a piece of text the model treats as one position. Each token has an integer number (a token id).
- **Tokenization**: cutting text into a list of tokens. The program that does it is a tokenizer.
- **Vocabulary**: every token the tokenizer knows. How many there are is the vocabulary size.
- **Byte-pair encoding (BPE)**: building a vocabulary by repeatedly merging the pair that appears together most often. It began as a data compression technique (Gage, 1994).
- **Symbol**: the unit BPE merges. At the start, each symbol is one letter.
- **Merge**: a rule that glues two neighboring symbols into one new symbol. What BPE learns is an ordered list of merges.
- **End-of-word symbol**: a special mark for "the word ends here". Like the paper's code, we write it as `</w>`. It lets "est" at the end of a word differ from "est" in the middle.
- **Byte-level BPE**: BPE that starts from the 256 possible UTF-8 bytes instead of letters. GPT-2 works this way (Hugging Face course, 6.5).

Think of a stenographer who abbreviates common phrases. After writing "as soon as possible" a hundred times, you want one mark for it. BPE decides the list of abbreviations by "most frequent first".

## Where we start

This is the example from Algorithm 1 in Sennrich et al. We've counted the words in a corpus and how often each appears.

| Word | Split into symbols | Count |
|---|---|---|
| low | `l o w </w>` | 5 |
| lower | `l o w e r </w>` | 2 |
| newest | `n e w e s t </w>` | 6 |
| widest | `w i d e s t </w>` | 3 |

- **Symbol set**: 10 letters (l, o, w, e, r, n, s, t, i, d) plus `</w>`, so **11**.
- **Merge list**: empty.
- **Counting pairs**: newest contains the pair (e, s) once and appears 6 times, so it contributes 6 to (e, s). widest adds 3 more, for 9.

## Step by step

One rule. **Count every pair of neighboring symbols, weighted by the word counts, and merge the most frequent pair into one.** Repeat a fixed number of times (10 here).

::: sketch
```json
{"caption": "Learning BPE: merge the pair that appears together most often, one at a time (Sennrich et al. 2016, Algorithm 1)", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "start", "add": [{"id": "lhead", "type": "text", "x": 20, "y": 28, "label": "symbols per word (× count)", "size": 18, "tone": "mute"}, {"id": "f0", "type": "text", "x": 20, "y": 70, "label": "×5", "size": 18}, {"id": "f1", "type": "text", "x": 20, "y": 122, "label": "×2", "size": 18}, {"id": "f2", "type": "text", "x": 20, "y": 174, "label": "×6", "size": 18}, {"id": "f3", "type": "text", "x": 20, "y": 226, "label": "×3", "size": 18}, {"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 30, "h": 40, "label": "l", "size": 20}, {"id": "r0s1", "type": "box", "x": 100, "y": 50, "w": 30, "h": 40, "label": "o", "size": 20}, {"id": "r0s2", "type": "box", "x": 134, "y": 50, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r0s3", "type": "box", "x": 168, "y": 50, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r1s0", "type": "box", "x": 66, "y": 102, "w": 30, "h": 40, "label": "l", "size": 20}, {"id": "r1s1", "type": "box", "x": 100, "y": 102, "w": 30, "h": 40, "label": "o", "size": 20}, {"id": "r1s2", "type": "box", "x": 134, "y": 102, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r1s3", "type": "box", "x": 168, "y": 102, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r1s4", "type": "box", "x": 202, "y": 102, "w": 30, "h": 40, "label": "r", "size": 20}, {"id": "r1s5", "type": "box", "x": 236, "y": 102, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r2s0", "type": "box", "x": 66, "y": 154, "w": 30, "h": 40, "label": "n", "size": 20}, {"id": "r2s1", "type": "box", "x": 100, "y": 154, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r2s2", "type": "box", "x": 134, "y": 154, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r2s4", "type": "box", "x": 202, "y": 154, "w": 30, "h": 40, "label": "s", "size": 20}, {"id": "r2s5", "type": "box", "x": 236, "y": 154, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r2s6", "type": "box", "x": 270, "y": 154, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r3s0", "type": "box", "x": 66, "y": 206, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "r3s1", "type": "box", "x": 100, "y": 206, "w": 30, "h": 40, "label": "i", "size": 20}, {"id": "r3s2", "type": "box", "x": 134, "y": 206, "w": 30, "h": 40, "label": "d", "size": 20}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r3s4", "type": "box", "x": 202, "y": 206, "w": 30, "h": 40, "label": "s", "size": 20}, {"id": "r3s5", "type": "box", "x": 236, "y": 206, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r3s6", "type": "box", "x": 270, "y": 206, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "merge list (0)", "size": 18, "tone": "mute"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "most frequent pairs: (e, s) 9 · (s, t) 9 · (t, </w>) 9", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "symbols: 11 at first + 0 from merges = 11", "size": 18, "tone": "mute"}], "note": "Split each word into single letters plus an end-of-word mark (</w>), then count neighboring pairs, weighted by how often each word appears. (e, s), (s, t) and (t, </w>) tie for most, ==9 times==. The symbol set has ==11== entries.", "guess": {"ask": "Which pair is merged first? (on a tie, the pair counted first)", "choices": ["e s", "s t", "w e", "l o"], "answer": ["e s"]}}, {"title": "merge 1", "remove": ["r2s4", "r3s4"], "add": [{"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 44, "h": 40, "label": "es", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r2s5", "type": "box", "x": 216, "y": 154, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r2s6", "type": "box", "x": 250, "y": 154, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 44, "h": 40, "label": "es", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r3s5", "type": "box", "x": 216, "y": 206, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "r3s6", "type": "box", "x": 250, "y": 206, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "merge list (1)", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 404, "y": 62, "label": "1. e + s  (9)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "most frequent pairs: (es, t) 9 · (t, </w>) 9 · (l, o) 7", "size": 18}, {"id": "drop", "type": "text", "x": 20, "y": 352, "label": "(w, e) drops 8 → 2: e is now inside es", "size": 18, "tone": "red"}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "symbols: 11 at first + 1 from merges = 12", "size": 18, "tone": "mute"}], "note": "**e and s** are merged into es. Recount, and (w, e) drops from 8 to ==2==: inside newest, the e is now part of es, so it no longer sits next to w as an e. One merge changes the counts of other pairs.", "guess": {"ask": "What are the next two merges?", "choices": ["es t, est </w>", "l o, lo w", "n e, ne w"], "answer": ["es t, est </w>"]}}, {"title": "merges 2–3", "remove": ["r2s5", "r2s6", "r3s5", "r3s6", "drop"], "add": [{"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "merge list (3)", "size": 18, "tone": "mute"}, {"id": "m0", "type": "text", "x": 404, "y": 62, "label": "1. e + s  (9)", "size": 18}, {"id": "m1", "type": "text", "x": 404, "y": 86, "label": "2. es + t  (9)", "size": 18, "tone": "red"}, {"id": "m2", "type": "text", "x": 404, "y": 110, "label": "3. est + </w>  (9)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "most frequent pairs: (l, o) 7 · (o, w) 7 · (n, e) 6", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "symbols: 11 at first + 3 from merges = 14", "size": 18, "tone": "mute"}], "note": "es + t, then est + </w>, give **est</w>**. newest and widest now share their last piece. Among the remaining pairs, (l, o) and (o, w) lead with ==7==.", "guess": {"ask": "And the merge after that?", "choices": ["l o", "o w", "n e"], "answer": ["l o"]}}, {"title": "merges 4–5", "remove": ["r0s1", "r0s2", "r1s1", "r1s2"], "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r0s3", "type": "box", "x": 127, "y": 50, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r1s0", "type": "box", "x": 66, "y": 102, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r1s3", "type": "box", "x": 127, "y": 102, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "r1s4", "type": "box", "x": 161, "y": 102, "w": 30, "h": 40, "label": "r", "size": 20}, {"id": "r1s5", "type": "box", "x": 195, "y": 102, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "r2s3", "type": "box", "x": 168, "y": 154, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r3s3", "type": "box", "x": 168, "y": 206, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "merge list (5)", "size": 18, "tone": "mute"}, {"id": "m1", "type": "text", "x": 404, "y": 86, "label": "2. es + t  (9)", "size": 18}, {"id": "m2", "type": "text", "x": 404, "y": 110, "label": "3. est + </w>  (9)", "size": 18}, {"id": "m3", "type": "text", "x": 404, "y": 134, "label": "4. l + o  (7)", "size": 18, "tone": "red"}, {"id": "m4", "type": "text", "x": 404, "y": 158, "label": "5. lo + w  (7)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "most frequent pairs: (n, e) 6 · (e, w) 6 · (w, est</w>) 6", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "symbols: 11 at first + 5 from merges = 16", "size": 18, "tone": "mute"}], "note": "l + o, then lo + w, give **low**. low and lower now ==share the piece low==.", "guess": {"ask": "After three more merges, how many pieces is newest?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "merges 6–8", "remove": ["r2s1", "r2s2", "r2s3"], "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r1s0", "type": "box", "x": 66, "y": 102, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r2s0", "type": "box", "x": 66, "y": 154, "w": 148, "h": 40, "label": "newest</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "merge list (8)", "size": 18, "tone": "mute"}, {"id": "m3", "type": "text", "x": 404, "y": 134, "label": "4. l + o  (7)", "size": 18}, {"id": "m4", "type": "text", "x": 404, "y": 158, "label": "5. lo + w  (7)", "size": 18}, {"id": "m5", "type": "text", "x": 404, "y": 182, "label": "6. n + e  (6)", "size": 18, "tone": "red"}, {"id": "m6", "type": "text", "x": 404, "y": 206, "label": "7. ne + w  (6)", "size": 18, "tone": "red"}, {"id": "m7", "type": "text", "x": 404, "y": 230, "label": "8. new + est</w>  (6)", "size": 18, "tone": "red"}, {"id": "top", "type": "text", "x": 20, "y": 318, "label": "most frequent pairs: (low, </w>) 5 · (w, i) 3 · (i, d) 3", "size": 18}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "symbols: 11 at first + 8 from merges = 19", "size": 18, "tone": "mute"}], "note": "n e → ne, ne w → new, new est</w> → **newest</w>**. newest, seen six times, ==became one whole symbol==.", "guess": {"ask": "What are the last two merges?", "choices": ["low </w>, w i", "low e, e r", "w i, wi d"], "answer": ["low </w>, w i"]}}, {"title": "merges 9–10", "remove": ["r0s3", "r3s1", "top"], "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 106, "h": 40, "label": "low</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r2s0", "type": "box", "x": 66, "y": 154, "w": 148, "h": 40, "label": "newest</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r3s0", "type": "box", "x": 66, "y": 206, "w": 44, "h": 40, "label": "wi", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "r3s2", "type": "box", "x": 114, "y": 206, "w": 30, "h": 40, "label": "d", "size": 20}, {"id": "r3s3", "type": "box", "x": 148, "y": 206, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "rhead", "type": "text", "x": 404, "y": 28, "label": "merge list (10)", "size": 18, "tone": "mute"}, {"id": "m5", "type": "text", "x": 404, "y": 182, "label": "6. n + e  (6)", "size": 18}, {"id": "m6", "type": "text", "x": 404, "y": 206, "label": "7. ne + w  (6)", "size": 18}, {"id": "m7", "type": "text", "x": 404, "y": 230, "label": "8. new + est</w>  (6)", "size": 18}, {"id": "m8", "type": "text", "x": 404, "y": 254, "label": "9. low + </w>  (5)", "size": 18, "tone": "red"}, {"id": "m9", "type": "text", "x": 404, "y": 278, "label": "10. w + i  (3)", "size": 18, "tone": "red"}, {"id": "vocab", "type": "text", "x": 20, "y": 386, "label": "symbols: 11 at first + 10 from merges = 21", "size": 18, "tone": "mute"}], "note": "low </w> → **low</w>** and w i → **wi**. That's all 10 merges. lower, seen only twice, stays as low e r </w>. The symbol set is now 11 + 10 = ==21==.", "guess": {"ask": "How does the unseen word lowest start out?", "choices": ["letters + </w>", "one whole symbol"], "answer": ["letters + </w>"]}}, {"title": "new word lowest", "add": [{"id": "r0s0", "type": "box", "x": 66, "y": 50, "w": 106, "h": 40, "label": "low</w>", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "r3s0", "type": "box", "x": 66, "y": 206, "w": 44, "h": 40, "label": "wi", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "m8", "type": "text", "x": 404, "y": 254, "label": "9. low + </w>  (5)", "size": 18}, {"id": "m9", "type": "text", "x": 404, "y": 278, "label": "10. w + i  (3)", "size": 18}, {"id": "newhead", "type": "text", "x": 20, "y": 290, "label": "new word lowest (not in the corpus)", "size": 18, "tone": "mute"}, {"id": "ns0", "type": "box", "x": 66, "y": 314, "w": 30, "h": 40, "label": "l", "size": 20}, {"id": "ns1", "type": "box", "x": 100, "y": 314, "w": 30, "h": 40, "label": "o", "size": 20}, {"id": "ns2", "type": "box", "x": 134, "y": 314, "w": 30, "h": 40, "label": "w", "size": 20}, {"id": "ns3", "type": "box", "x": 168, "y": 314, "w": 30, "h": 40, "label": "e", "size": 20}, {"id": "ns4", "type": "box", "x": 202, "y": 314, "w": 30, "h": 40, "label": "s", "size": 20}, {"id": "ns5", "type": "box", "x": 236, "y": 314, "w": 30, "h": 40, "label": "t", "size": 20}, {"id": "ns6", "type": "box", "x": 270, "y": 314, "w": 65, "h": 40, "label": "</w>", "size": 20}, {"id": "vocab", "type": "text", "x": 20, "y": 410, "label": "symbols: 11 at first + 10 from merges = 21", "size": 18, "tone": "mute"}], "note": "Here's **lowest**, which never appeared in the corpus. It starts like every word: ==single letters plus </w>==. It is not thrown away as out-of-vocabulary.", "guess": {"ask": "Replay the learned merges in order. What do you get?", "choices": ["low + est</w>", "lowest</w>", "l o w + est</w>"], "answer": ["low + est</w>"]}}, {"title": "replay the merges in order", "remove": ["ns1", "ns2", "ns4", "ns5", "ns6"], "add": [{"id": "m0", "type": "text", "x": 404, "y": 62, "label": "1. e + s  (9)", "size": 18, "tone": "red"}, {"id": "m1", "type": "text", "x": 404, "y": 86, "label": "2. es + t  (9)", "size": 18, "tone": "red"}, {"id": "m2", "type": "text", "x": 404, "y": 110, "label": "3. est + </w>  (9)", "size": 18, "tone": "red"}, {"id": "m3", "type": "text", "x": 404, "y": 134, "label": "4. l + o  (7)", "size": 18, "tone": "red"}, {"id": "m4", "type": "text", "x": 404, "y": 158, "label": "5. lo + w  (7)", "size": 18, "tone": "red"}, {"id": "ns0", "type": "box", "x": 66, "y": 314, "w": 57, "h": 40, "label": "low", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "ns3", "type": "box", "x": 127, "y": 314, "w": 106, "h": 40, "label": "est</w>", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "applied", "type": "text", "x": 20, "y": 380, "label": "merges that fired: 1, 2, 3, 4, 5", "size": 18, "tone": "red"}], "note": "Replay the 10 learned merges **in the order they were learned**. Merges 1, 2, 3, 4, 5 fire, giving ==low + est</w>==. An unseen word is written with two known pieces."}]}
```
:::

On the left is how each word is split right now; on the right, the merges learned so far. Red boxes and red lines are what was merged just now; blue boxes were merged earlier. The lines at the bottom show the next candidates and the size of the symbol set.

Here's the same process in code. `get_stats` and `merge_vocab` are copied from the paper's Algorithm 1; `encode` is added to apply the learned merges to a new word.

```python
import re, collections

def get_stats(vocab):                       # how often each neighboring pair appears
    pairs = collections.defaultdict(int)
    for word, freq in vocab.items():
        symbols = word.split()
        for i in range(len(symbols) - 1):
            pairs[symbols[i], symbols[i + 1]] += freq
    return pairs

def merge_vocab(pair, v_in):                # glue that pair into one new symbol
    v_out = {}
    bigram = re.escape(' '.join(pair))
    p = re.compile(r'(?<!\S)' + bigram + r'(?!\S)')
    for word in v_in:
        v_out[p.sub(''.join(pair), word)] = v_in[word]
    return v_out

vocab = {'l o w </w>': 5, 'l o w e r </w>': 2,
         'n e w e s t </w>': 6, 'w i d e s t </w>': 3}
top = sorted(get_stats(vocab).items(), key=lambda kv: -kv[1])[:6]
print("top pairs at start:", top)
merges = []
for i in range(10):
    pairs = get_stats(vocab)
    best = max(pairs, key=pairs.get)        # on a tie, the pair counted first
    merges.append(best)
    vocab = merge_vocab(best, vocab)
    print(i + 1, best, pairs[best], "→", list(vocab))

def encode(word):                           # replay the merges in the order learned
    symbols = list(word) + ['</w>']
    for a, b in merges:
        i = 0
        while i < len(symbols) - 1:
            if symbols[i] == a and symbols[i + 1] == b:
                symbols[i:i + 2] = [a + b]
            else:
                i += 1
    return symbols

for w in ['lowest', 'lower', 'wider', 'low']:
    print(w, '→', encode(w))
```

Output

```text
top pairs at start: [(('e', 's'), 9), (('s', 't'), 9), (('t', '</w>'), 9), (('w', 'e'), 8), (('l', 'o'), 7), (('o', 'w'), 7)]
1 ('e', 's') 9 → ['l o w </w>', 'l o w e r </w>', 'n e w es t </w>', 'w i d es t </w>']
2 ('es', 't') 9 → ['l o w </w>', 'l o w e r </w>', 'n e w est </w>', 'w i d est </w>']
3 ('est', '</w>') 9 → ['l o w </w>', 'l o w e r </w>', 'n e w est</w>', 'w i d est</w>']
4 ('l', 'o') 7 → ['lo w </w>', 'lo w e r </w>', 'n e w est</w>', 'w i d est</w>']
5 ('lo', 'w') 7 → ['low </w>', 'low e r </w>', 'n e w est</w>', 'w i d est</w>']
6 ('n', 'e') 6 → ['low </w>', 'low e r </w>', 'ne w est</w>', 'w i d est</w>']
7 ('ne', 'w') 6 → ['low </w>', 'low e r </w>', 'new est</w>', 'w i d est</w>']
8 ('new', 'est</w>') 6 → ['low </w>', 'low e r </w>', 'newest</w>', 'w i d est</w>']
9 ('low', '</w>') 5 → ['low</w>', 'low e r </w>', 'newest</w>', 'w i d est</w>']
10 ('w', 'i') 3 → ['low</w>', 'low e r </w>', 'newest</w>', 'wi d est</w>']
lowest → ['low', 'est</w>']
lower → ['low', 'e', 'r', '</w>']
wider → ['wi', 'd', 'e', 'r', '</w>']
low → ['low</w>']
```

Look at the last four lines. lowest and wider were never in the corpus, yet both split into known pieces. Among the three pairs tied at 9, (e, s) wins because Python's `max` returns the first one counted when values are equal. Tie-breaking is an implementation choice, not part of what BPE is.

## Why it works

1. **It comes from compression**: BPE started as a data compression technique. Replacing the most frequent pair with one symbol shrinks the text the most.
2. **So common chunks become tokens first**: common words end up short (one token) and rare words split into several pieces. Above, newest (seen 6 times) is one piece; lower (seen twice) is four.
3. **Almost nothing is out of vocabulary**: the starting symbols are all the letters, so any word can at worst be spelled letter by letter. The only exception is a letter never seen in training.
4. **One knob**: final vocabulary size = number of starting symbols + number of merges. The paper notes the number of merges is the algorithm's only hyperparameter (§3.2). That lets you choose the trade-off between vocabulary size (the number of output slots in the model) and sentence length directly.
5. **Replay in the order learned**: a later merge (new + est`</w>`) only works if an earlier merge already produced est`</w>`. Change the order and the pair never appears.

::: why
The compression rule, "turn the most frequent thing into one piece first", automatically produces a vocabulary where common text is short and rare text is long.
:::

## Where it breaks

- **Letters never seen**: starting from letters, a character missing from training (an emoji, say) becomes an unknown token. Byte-level BPE starts from all 256 bytes, so that can't happen (Hugging Face course, 6.5). LLaMA splits numbers into single digits and falls back to bytes for unknown UTF-8 characters (LLaMA paper, §2.1).
- **Korean and token counts**: in UTF-8, one Hangul syllable takes 3 bytes (the three-syllable word for "Korean" is 9 bytes). If the vocabulary learned few Korean merges, one syllable can become several tokens. Text that needs more tokens for the same meaning fills the context sooner and costs more. The real ratio differs by tokenizer, so count it yourself.
- **Word boundaries**: for efficiency, the paper doesn't count pairs that cross a word boundary (§3.2). So each tokenizer's "split into words first" rule (pre-tokenization) changes the result a lot.
- **Ties and order**: the same corpus with different tie-breaking or merge order gives a different tokenizer. A model can only be used with the tokenizer it was trained with.
- **Models don't see letters**: if "newest" is one token, the model receives a single number and never sees the spelling n, e, w… directly. Spelling questions only work if the model has separately learned what's inside its tokens.
- **Notation**: the paper's prose draws the end-of-word mark as a middle dot (·), while the code in Algorithm 1 writes `</w>`. Same meaning.

## Compared with

:::: compare
::: col
**Words**

- Vocabulary: hundreds of thousands
- Sentence length: short
- Unseen word: no number
:::
::: col
**Letters**

- Vocabulary: tens to hundreds
- Sentence length: very long
- Unseen word: spelled out in letters
:::
::: col
**BPE**

- Vocabulary: as many as you choose (about 37,000, say)
- Sentence length: in between
- Unseen word: split into known pieces
:::
::::

There are also three ways to measure "length": letters, bytes and tokens all differ.

```python
text = "\uD55C\uAD6D\uC5B4"         # the word "Korean" in Hangul (3 syllables)
print(len(text))                   # number of characters
print(len(text.encode("utf-8")))   # number of bytes
print(list(text.encode("utf-8")))  # the byte values
```

Output

```text
3
9
[237, 149, 156, 234, 181, 173, 236, 150, 180]
```

Byte-level BPE starts from the 9 bytes on the last line and builds merges on top of them.

::: fold
**If you know JavaScript**

A string's `length` property counts UTF-16 code units, not characters. Each Hangul syllable is one unit, so you get 3, but a character like an emoji gives 2. Bytes have to be measured separately.

```js
const text = "\uD55C\uAD6D\uC5B4";     // the word "Korean" in Hangul (3 syllables)
console.log(text.length);                       // UTF-16 code units
console.log(Buffer.byteLength(text, "utf8"));   // bytes
```

Output

```text
3
9
```

Pair counting in JavaScript would be a `Map` keyed by strings like `"e s"`, updated with `map.set(k, (map.get(k) ?? 0) + freq)` over and over.
:::

## Check yourself

::: check
After the first merge, why did the count for (w, e) drop from 8 to 2?

Inside newest, the e and s of `w e s` were merged into es, so what follows w is es, not e. The only (w, e) left is in lower, counted 2 times.
:::

::: check
If we had stopped after 3 merges, how would "lowest" be split?

The merge list would only have `e s`, `es t` and `est </w>`, so it becomes `l o w est</w>`: 4 tokens. The more merges, the fewer tokens the same word needs.
:::

::: check
Without looking, write the three steps of one round of BPE training.

Count pairs (`get_stats`) → pick the most frequent pair (`max`) → merge it in every word and add it to the merge list (`merge_vocab`). Repeat a fixed number of times.
:::
