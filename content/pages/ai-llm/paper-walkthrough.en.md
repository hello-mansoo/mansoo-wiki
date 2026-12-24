---
{
  "title": "Reading \"Attention Is All You Need\" section by section",
  "summary": "Follow the paper in order and watch where each of the abstract's four claims gets its evidence."
}
---
## Why bother?

You open "Attention Is All You Need" for the first time. Where do you start? Read it straight through in one go and it's easy to drown in numbers and symbols.

A good paper **stakes its claims first and fills in the evidence, one by one, in later sections**. Once you see that structure, all you have to track is "which claim is this section evidence for?" This page walks through the paper (Vaswani et al., 2017) in its real order, from the abstract to section 7, and looks at what each section says and why it sits where it does. Every number is copied from the paper (arXiv version 7) with its section or table.

## Names first

- **Abstract**: a one-paragraph summary of the paper's claims and key numbers.
- **Recurrent neural network (RNN)**: a model that reads a sentence one token at a time, passing a state along. The existing approach this paper sets out to replace.
- **BLEU**: a 0–100 score of how much a machine translation's word groups (n-grams) overlap with human translations. Higher is better.
- **WMT 2014 English-German (EN-DE) and English-French (EN-FR)**: the translation data the paper uses. Table 2 reports scores on the test set newstest2014; Table 3 on the development set newstest2013.
- **Base and big models**: the paper's two setups. Base has 6 layers, vector size 512 and 8 heads (section 3). Big has size 1024 and 16 heads (last row of Table 3).
- **Ensemble**: several models' predictions combined. Usually stronger than a single model.
- **Constituency parsing and F1**: the task of splitting a sentence into a tree of phrases. F1 scores how well it's done, 0–100.
- **Q, K, V and d_k**: attention's query, key and value matrices, and the length of a key vector. Kᵀ is K with rows and columns swapped (its transpose). The scaled dot-product attention page explains them.
- **FLOPs**: floating-point operations, a unit for measuring training cost.
- **Parts of Figure 1** (with their short labels in the picture): self-attention (self-attn); masked self-attention, where the decoder can't see later positions (masked attn); cross-attention, where the decoder's queries look at the encoder's output (cross-attn); the feed-forward layer, a small network each token passes through on its own (feed-fwd); and positional encoding, vectors carrying word order that are added to the embeddings (+ positions).
- **Claims ledger**: the tool this page uses. A table that records, for each claim in the abstract, where its evidence is and whether it has been confirmed.

Think of a trial. The abstract is the prosecutor's opening statement; the later sections submit the evidence. The ledger is a juror's notes on which evidence backs which claim.

## Where we start

No section has been read yet. The reader holds one question and an empty ledger.

- **Question**: can a translation model be built with attention alone, without recurrence or convolution?
- **Ledger**: empty. Reading the abstract creates four lines.

| Claim | What the abstract says |
|---|---|
| 1 design | Attention only, no recurrence or convolution |
| 2 quality | 28.4 BLEU on EN-DE, more than 2 BLEU above the best earlier results, ensembles included. 41.8 on EN-FR as a single model |
| 3 cost | More parallelizable and much faster to train. EN-FR in 3.5 days on 8 GPUs |
| 4 parsing | It generalizes: works well for English constituency parsing too |

## Step by step

One rule. **After each section, write down in the ledger which claim it supplies evidence for.**

::: sketch
```json
{"caption": "Read the paper section by section: which part of Figure 1, and which claim of the abstract, each one fills in", "kind": "frames", "width": 800, "height": 470, "frames": [{"title": "abstract", "add": [{"id": "e_emb", "type": "box", "x": 24, "y": 410, "w": 156, "h": 34, "size": 18, "label": "input embed"}, {"id": "e_pe", "type": "box", "x": 24, "y": 362, "w": 156, "h": 34, "size": 18, "label": "+ positions"}, {"id": "e_frame", "type": "box", "x": 16, "y": 196, "w": 176, "h": 144, "size": 18}, {"id": "e_att", "type": "box", "x": 26, "y": 274, "w": 124, "h": 44, "size": 18, "label": "self-attn"}, {"id": "e_ffn", "type": "box", "x": 26, "y": 212, "w": 124, "h": 44, "size": 18, "label": "feed-fwd"}, {"id": "d_emb", "type": "box", "x": 224, "y": 410, "w": 170, "h": 34, "size": 18, "label": "output embed"}, {"id": "d_pe", "type": "box", "x": 224, "y": 362, "w": 170, "h": 34, "size": 18, "label": "+ positions"}, {"id": "d_frame", "type": "box", "x": 216, "y": 92, "w": 190, "h": 248, "size": 18}, {"id": "d_mask", "type": "box", "x": 226, "y": 274, "w": 146, "h": 44, "size": 18, "label": "masked attn"}, {"id": "d_cross", "type": "box", "x": 226, "y": 196, "w": 146, "h": 44, "size": 18, "label": "cross-attn"}, {"id": "d_ffn", "type": "box", "x": 226, "y": 110, "w": 146, "h": 44, "size": 18, "label": "feed-fwd"}, {"id": "d_out", "type": "box", "x": 222, "y": 24, "w": 184, "h": 40, "size": 18, "label": "linear+softmax"}, {"id": "x6e", "type": "text", "x": 156, "y": 248, "label": "×6", "size": 18}, {"id": "x6d", "type": "text", "x": 378, "y": 216, "label": "×6", "size": 18}, {"id": "lenc", "type": "text", "x": 24, "y": 176, "label": "encoder", "size": 18, "tone": "mute"}, {"id": "ldec", "type": "text", "x": 304, "y": 76, "label": "decoder", "size": 18, "tone": "mute"}, {"id": "a1", "type": "arrow", "x": 102, "y": 410, "x2": 102, "y2": 398, "tone": "mute"}, {"id": "a2", "type": "arrow", "x": 102, "y": 362, "x2": 102, "y2": 342, "tone": "mute"}, {"id": "a3", "type": "arrow", "x": 88, "y": 274, "x2": 88, "y2": 258, "tone": "mute"}, {"id": "a4", "type": "arrow", "x": 309, "y": 410, "x2": 309, "y2": 398, "tone": "mute"}, {"id": "a5", "type": "arrow", "x": 309, "y": 362, "x2": 309, "y2": 342, "tone": "mute"}, {"id": "a6", "type": "arrow", "x": 299, "y": 274, "x2": 299, "y2": 242, "tone": "mute"}, {"id": "a7", "type": "arrow", "x": 299, "y": 196, "x2": 299, "y2": 156, "tone": "mute"}, {"id": "a8", "type": "arrow", "x": 260, "y": 92, "x2": 260, "y2": 66, "tone": "mute"}, {"id": "a9", "type": "arrow", "x": 194, "y": 220, "x2": 224, "y2": 220, "tone": "mute"}, {"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: abstract", "size": 20, "tone": "red"}, {"id": "lt", "type": "text", "x": 428, "y": 66, "label": "claims ledger", "size": 18, "tone": "mute"}, {"id": "c0", "type": "box", "x": 428, "y": 81, "w": 112, "h": 34, "size": 18, "label": "1 design"}, {"id": "s0", "type": "text", "x": 550, "y": 98, "label": "waiting", "size": 18, "tone": "mute"}, {"id": "c1", "type": "box", "x": 428, "y": 125, "w": 112, "h": 34, "size": 18, "label": "2 quality"}, {"id": "s1", "type": "text", "x": 550, "y": 142, "label": "waiting", "size": 18, "tone": "mute"}, {"id": "c2", "type": "box", "x": 428, "y": 169, "w": 112, "h": 34, "size": 18, "label": "3 cost"}, {"id": "s2", "type": "text", "x": 550, "y": 186, "label": "waiting", "size": 18, "tone": "mute"}, {"id": "c3", "type": "box", "x": 428, "y": 213, "w": 112, "h": 34, "size": 18, "label": "4 parsing"}, {"id": "s3", "type": "text", "x": 550, "y": 230, "label": "waiting", "size": 18, "tone": "mute"}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "EN-DE 28.4 BLEU", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "EN-FR 41.8 (single model)", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "3.5 days on 8 GPUs", "size": 18}], "note": "The abstract stakes four claims: a design with attention only, quality of 28.4 BLEU on EN-DE, much less training time, and generalizing to parsing. All four ledger lines are ==still waiting==.", "guess": {"ask": "Which claim does the introduction add a number to?", "choices": ["1 design", "2 quality", "3 cost", "4 parsing"], "answer": ["3 cost"]}}, {"title": "1 introduction", "remove": ["k2"], "add": [{"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 1 intro", "size": 20, "tone": "red"}, {"id": "s2", "type": "text", "x": 550, "y": 186, "label": "adds 12 hours", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "RNN: position t waits for t−1", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "8 P100s, 12 hours: new best", "size": 18}], "note": "The introduction sets the problem. An RNN makes each position wait for the previous one, which **prevents parallel work within one example**. It also adds a number to claim 3: just ==12 hours== on 8 P100 GPUs reaches a new state of the art.", "guess": {"ask": "What weakness does the background admit?", "choices": ["lower resolution", "slow training", "large vocabulary"], "answer": ["lower resolution"]}}, {"title": "2 background", "add": [{"id": "e_att", "type": "box", "x": 26, "y": 274, "w": 124, "h": 44, "size": 18, "label": "self-attn", "tone": "red"}, {"id": "d_mask", "type": "box", "x": 226, "y": 274, "w": 146, "h": 44, "size": 18, "label": "masked attn", "tone": "red"}, {"id": "d_cross", "type": "box", "x": 226, "y": 196, "w": 146, "h": 44, "size": 18, "label": "cross-attn", "tone": "red"}, {"id": "a9", "type": "arrow", "x": 194, "y": 220, "x2": 224, "y2": 220, "tone": "red"}, {"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 2 background", "size": 20, "tone": "red"}, {"id": "s0", "type": "text", "x": 550, "y": 98, "label": "novelty set (§2)", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 550, "y": 186, "label": "adds 12 hours", "size": 18}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "ops linking two far positions", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "ConvS2S: linear in distance", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "ByteNet: logarithmic", "size": 18}, {"id": "k3", "type": "text", "x": 428, "y": 388, "label": "Transformer: constant", "size": 18}, {"id": "k4", "type": "text", "x": 428, "y": 420, "label": "cost: lower resolution → §3.2", "size": 18}], "note": "The background compares earlier attempts. The operations needed to link two distant positions grow linearly with distance for ConvS2S and logarithmically for ByteNet; for the Transformer they're **constant**. It admits a cost, lower resolution, and promises to ==pay it back with multi-head attention (§3.2)==.", "guess": {"ask": "With d_model 512 and 8 heads, what is d_k per head?", "choices": ["32", "64", "512"], "answer": ["64"]}}, {"title": "3.1–3.2 stacks, attention", "remove": ["k4"], "add": [{"id": "e_frame", "type": "box", "x": 16, "y": 196, "w": 176, "h": 144, "size": 18, "tone": "red"}, {"id": "d_frame", "type": "box", "x": 216, "y": 92, "w": 190, "h": 248, "size": 18, "tone": "red"}, {"id": "x6e", "type": "text", "x": 156, "y": 248, "label": "×6", "size": 18, "tone": "red"}, {"id": "x6d", "type": "text", "x": 378, "y": 216, "label": "×6", "size": 18, "tone": "red"}, {"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 3.1–3.2", "size": 20, "tone": "red"}, {"id": "s0", "type": "text", "x": 550, "y": 98, "label": "design given (§3)", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "N = 6, d_model = 512", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "h = 8, d_k = d_v = 64", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "softmax(QKᵀ/√d_k)V", "size": 18}, {"id": "k3", "type": "text", "x": 428, "y": 388, "label": "decoder masks the future", "size": 18}], "note": "Now Figure 1. The encoder and decoder each stack **6 identical layers** (red frames), and the three attention blocks (red boxes) compute softmax(QKᵀ/√d_k)V. 8 heads, ==512 ÷ 8 = 64== dimensions each.", "guess": {"ask": "What is the feed-forward inner size d_ff?", "choices": ["512", "1024", "2048"], "answer": ["2048"]}}, {"title": "3.3–3.5 other parts", "add": [{"id": "e_emb", "type": "box", "x": 24, "y": 410, "w": 156, "h": 34, "size": 18, "label": "input embed", "tone": "red"}, {"id": "e_pe", "type": "box", "x": 24, "y": 362, "w": 156, "h": 34, "size": 18, "label": "+ positions", "tone": "red"}, {"id": "e_frame", "type": "box", "x": 16, "y": 196, "w": 176, "h": 144, "size": 18}, {"id": "e_att", "type": "box", "x": 26, "y": 274, "w": 124, "h": 44, "size": 18, "label": "self-attn"}, {"id": "e_ffn", "type": "box", "x": 26, "y": 212, "w": 124, "h": 44, "size": 18, "label": "feed-fwd", "tone": "red"}, {"id": "d_emb", "type": "box", "x": 224, "y": 410, "w": 170, "h": 34, "size": 18, "label": "output embed", "tone": "red"}, {"id": "d_pe", "type": "box", "x": 224, "y": 362, "w": 170, "h": 34, "size": 18, "label": "+ positions", "tone": "red"}, {"id": "d_frame", "type": "box", "x": 216, "y": 92, "w": 190, "h": 248, "size": 18}, {"id": "d_mask", "type": "box", "x": 226, "y": 274, "w": 146, "h": 44, "size": 18, "label": "masked attn"}, {"id": "d_cross", "type": "box", "x": 226, "y": 196, "w": 146, "h": 44, "size": 18, "label": "cross-attn"}, {"id": "d_ffn", "type": "box", "x": 226, "y": 110, "w": 146, "h": 44, "size": 18, "label": "feed-fwd", "tone": "red"}, {"id": "d_out", "type": "box", "x": 222, "y": 24, "w": 184, "h": 40, "size": 18, "label": "linear+softmax", "tone": "red"}, {"id": "x6e", "type": "text", "x": 156, "y": 248, "label": "×6", "size": 18}, {"id": "x6d", "type": "text", "x": 378, "y": 216, "label": "×6", "size": 18}, {"id": "a9", "type": "arrow", "x": 194, "y": 220, "x2": 224, "y2": 220, "tone": "mute"}, {"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 3.3–3.5", "size": 20, "tone": "red"}, {"id": "s0", "type": "text", "x": 550, "y": 98, "label": "design given (§3)", "size": 18}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "d_ff = 2048", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "embeddings × √d_model", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "embeddings share weights", "size": 18}, {"id": "k3", "type": "text", "x": 428, "y": 388, "label": "sine/cosine positions", "size": 18}], "note": "The remaining parts. The feed-forward inner size is **2048**, the two embeddings share weights with the linear layer before softmax, and positions are added as sines and cosines. ==The design is now complete==.", "guess": {"ask": "In self-attention, how long is the path between two far positions?", "choices": ["O(1)", "O(log n)", "O(n)"], "answer": ["O(1)"]}}, {"title": "4 why self-attention", "remove": ["k3"], "add": [{"id": "e_emb", "type": "box", "x": 24, "y": 410, "w": 156, "h": 34, "size": 18, "label": "input embed"}, {"id": "e_pe", "type": "box", "x": 24, "y": 362, "w": 156, "h": 34, "size": 18, "label": "+ positions"}, {"id": "e_att", "type": "box", "x": 26, "y": 274, "w": 124, "h": 44, "size": 18, "label": "self-attn", "tone": "red"}, {"id": "e_ffn", "type": "box", "x": 26, "y": 212, "w": 124, "h": 44, "size": 18, "label": "feed-fwd"}, {"id": "d_emb", "type": "box", "x": 224, "y": 410, "w": 170, "h": 34, "size": 18, "label": "output embed"}, {"id": "d_pe", "type": "box", "x": 224, "y": 362, "w": 170, "h": 34, "size": 18, "label": "+ positions"}, {"id": "d_mask", "type": "box", "x": 226, "y": 274, "w": 146, "h": 44, "size": 18, "label": "masked attn", "tone": "red"}, {"id": "d_cross", "type": "box", "x": 226, "y": 196, "w": 146, "h": 44, "size": 18, "label": "cross-attn", "tone": "red"}, {"id": "d_ffn", "type": "box", "x": 226, "y": 110, "w": 146, "h": 44, "size": 18, "label": "feed-fwd"}, {"id": "d_out", "type": "box", "x": 222, "y": 24, "w": 184, "h": 40, "size": 18, "label": "linear+softmax"}, {"id": "a9", "type": "arrow", "x": 194, "y": 220, "x2": 224, "y2": 220, "tone": "red"}, {"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 4 why self-attn", "size": 20, "tone": "red"}, {"id": "s2", "type": "text", "x": 550, "y": 186, "label": "theory: Table 1", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "self-attn: steps O(1), path O(1)", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "recurrent: steps O(n), path O(n)", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "if n < d, cheaper too", "size": 18}], "note": "Why self-attention: three yardsticks (computation per layer, sequential operations, longest path). Self-attention blocks (red) need **O(1)** sequential operations and path length; recurrent layers need O(n) for both. Claim 3 now has ==a theoretical basis (Table 1)==.", "guess": {"ask": "How long did the base model train?", "choices": ["12 hours", "3.5 days", "1 week"], "answer": ["12 hours"]}}, {"title": "5 training", "add": [{"id": "e_att", "type": "box", "x": 26, "y": 274, "w": 124, "h": 44, "size": 18, "label": "self-attn"}, {"id": "d_mask", "type": "box", "x": 226, "y": 274, "w": 146, "h": 44, "size": 18, "label": "masked attn"}, {"id": "d_cross", "type": "box", "x": 226, "y": 196, "w": 146, "h": 44, "size": 18, "label": "cross-attn"}, {"id": "a9", "type": "arrow", "x": 194, "y": 220, "x2": 224, "y2": 220, "tone": "mute"}, {"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 5 training", "size": 20, "tone": "red"}, {"id": "s2", "type": "text", "x": 550, "y": 186, "label": "setup: §5.2", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "8 P100s", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "base: 100k steps, 12 hours", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "big: 300k steps, 3.5 days", "size": 18}, {"id": "k3", "type": "text", "x": 428, "y": 388, "label": "Adam, warmup 4000 steps", "size": 18}], "note": "The training setup. 8 P100s; the base model ran 100k steps at about 0.4 s each (==12 hours==), the big one 300k steps at 1.0 s (3.5 days). You need this to compare the results.", "guess": {"ask": "What EN-DE BLEU does the big model reach?", "choices": ["26.36", "27.3", "28.4"], "answer": ["28.4"]}}, {"title": "6 results", "add": [{"id": "e_emb", "type": "box", "x": 24, "y": 410, "w": 156, "h": 34, "size": 18, "label": "input embed", "tone": "blue"}, {"id": "e_pe", "type": "box", "x": 24, "y": 362, "w": 156, "h": 34, "size": 18, "label": "+ positions", "tone": "blue"}, {"id": "e_frame", "type": "box", "x": 16, "y": 196, "w": 176, "h": 144, "size": 18, "tone": "blue"}, {"id": "e_att", "type": "box", "x": 26, "y": 274, "w": 124, "h": 44, "size": 18, "label": "self-attn", "tone": "blue"}, {"id": "e_ffn", "type": "box", "x": 26, "y": 212, "w": 124, "h": 44, "size": 18, "label": "feed-fwd", "tone": "blue"}, {"id": "d_emb", "type": "box", "x": 224, "y": 410, "w": 170, "h": 34, "size": 18, "label": "output embed", "tone": "blue"}, {"id": "d_pe", "type": "box", "x": 224, "y": 362, "w": 170, "h": 34, "size": 18, "label": "+ positions", "tone": "blue"}, {"id": "d_frame", "type": "box", "x": 216, "y": 92, "w": 190, "h": 248, "size": 18, "tone": "blue"}, {"id": "d_mask", "type": "box", "x": 226, "y": 274, "w": 146, "h": 44, "size": 18, "label": "masked attn", "tone": "blue"}, {"id": "d_cross", "type": "box", "x": 226, "y": 196, "w": 146, "h": 44, "size": 18, "label": "cross-attn", "tone": "blue"}, {"id": "d_ffn", "type": "box", "x": 226, "y": 110, "w": 146, "h": 44, "size": 18, "label": "feed-fwd", "tone": "blue"}, {"id": "d_out", "type": "box", "x": 222, "y": 24, "w": 184, "h": 40, "size": 18, "label": "linear+softmax", "tone": "blue"}, {"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 6 results", "size": 20, "tone": "red"}, {"id": "s0", "type": "text", "x": 550, "y": 98, "label": "confirmed", "size": 18, "tone": "blue"}, {"id": "s1", "type": "text", "x": 550, "y": 142, "label": "yes: Table 2", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 550, "y": 186, "label": "yes: §5.2, T2", "size": 18, "tone": "red"}, {"id": "s3", "type": "text", "x": 550, "y": 230, "label": "yes: Table 4", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "EN-DE 28.4 (best ensemble 26.36)", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "EN-FR 41.8 (Table 2)", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "parsing F1 91.3 · 92.7", "size": 18}, {"id": "k3", "type": "text", "x": 428, "y": 388, "label": "Table 3: 1 head is 0.9 lower", "size": 18}], "note": "Numbers fill the ledger. The big model scores **28.4** on EN-DE, more than 2.0 above the best earlier result, ensembles included (26.36); training cost is in Table 2. Parsing F1 is 91.3, 92.7 semi-supervised. ==All four claims are confirmed==.", "guess": {"ask": "Does the conclusion add new evidence?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "7 conclusion", "add": [{"id": "now", "type": "text", "x": 428, "y": 30, "label": "now: 7 conclusion", "size": 20, "tone": "red"}, {"id": "s0", "type": "text", "x": 550, "y": 98, "label": "yes: §2, §3", "size": 18, "tone": "blue"}, {"id": "s1", "type": "text", "x": 550, "y": 142, "label": "yes: Table 2", "size": 18, "tone": "blue"}, {"id": "s2", "type": "text", "x": 550, "y": 186, "label": "yes: T1, T2, §5.2", "size": 18, "tone": "blue"}, {"id": "s3", "type": "text", "x": 550, "y": 230, "label": "yes: Table 4", "size": 18, "tone": "blue"}, {"id": "k0", "type": "text", "x": 428, "y": 292, "label": "next: images, audio, video", "size": 18}, {"id": "k1", "type": "text", "x": 428, "y": 324, "label": "next: local attention", "size": 18}, {"id": "k2", "type": "text", "x": 428, "y": 356, "label": "next: less sequential output", "size": 18}, {"id": "k3", "type": "text", "x": 428, "y": 388, "label": "code: tensor2tensor", "size": 18}], "note": "The conclusion adds no new evidence. It sums up and lists next steps (other kinds of input, local attention, less sequential generation). Look again at ==where each claim's evidence lives== in the ledger."}]}
```
:::

On the left is a simplified Figure 1 from the paper (the encoder–decoder). Red marks the parts the current section talks about. On the right are the claims ledger and the section's key numbers. In the ledger, red text is a line that changed in this section; blue text is a confirmed line.

Here is what each section says, including what didn't fit in the picture.

| Section | What it says | Why it sits there |
|---|---|---|
| 1 Introduction | An RNN's state at position t depends on t−1, which "precludes parallelization within training examples". Attention was used, but almost always together with an RNN | A solution's value shows only once the problem is clear |
| 2 Background | The operations linking two distant positions grow linearly for ConvS2S, logarithmically for ByteNet, and are constant for the Transformer. The price, lower resolution, is repaid with multi-head attention. "The first transduction model relying entirely on self-attention" | Pins down what's new against earlier work |
| 3 Model | 3.1 N = 6 identical layers, d_model = 512, the decoder masks later positions. 3.2 softmax(QKᵀ/√d_k)V, h = 8 heads, d_k = d_v = 64. 3.3 d_ff = 2048. 3.4 the two embeddings and the linear layer before softmax share weights; embeddings are multiplied by √d_model. 3.5 sine/cosine positional encoding (learned positions gave nearly identical results, Table 3 (E)) | "What" was built |
| 4 Why self-attention | Compares layer types on computation per layer, sequential operations and longest path (Table 1). Self-attention: sequential O(1), path O(1); recurrent: O(n) for both. When sentence length n is smaller than the size d, it's also cheaper | The theory for "why this is better" |
| 5 Training | 5.1 EN-DE about 4.5 million sentence pairs, shared BPE vocabulary of about 37,000. EN-FR 36 million sentences, 32,000 word pieces. Batches of about 25,000 source and 25,000 target tokens. 5.2 8 P100s; base about 0.4 s per step for 100k steps (12 hours), big 1.0 s per step for 300k steps (3.5 days). 5.3 Adam (β1 = 0.9, β2 = 0.98, ε = 10⁻⁹), 4,000 warmup steps. 5.4 residual dropout 0.1 (base), label smoothing 0.1 | The conditions needed to reproduce and compare |
| 6 Results | 6.1, Table 2: big model EN-DE 28.4 (best earlier ensemble 26.36); even the base model, at 27.3, beats every earlier model. EN-FR big 41.8. Training cost base 3.3 × 10¹⁸, big 2.3 × 10¹⁹ FLOPs. 6.2, Table 3: one head is 0.9 BLEU below the best setting, shrinking d_k hurts, bigger is better and dropout prevents overfitting. 6.3, Table 4: parsing F1 91.3 (WSJ only), 92.7 (semi-supervised) | Measurements fill the ledger |
| 7 Conclusion | The first transduction model built on attention alone, a new best on both translation tasks. Next: inputs beyond text (images, audio, video), local attention for large inputs, less sequential generation. Code in tensor2tensor | Summary and what's next |

Let's check that the ledger's evidence agrees with itself. Combine the times in section 5.2 with the GPU speed assumed in the footnote of section 6.1 (P100: 9.5 TFLOPS), and Table 2's training costs come out. That matches section 6.1's explanation that the FLOPs in Table 2 are estimates: "training time × number of GPUs × GPU speed".

```python
P100 = 9.5e12          # footnote in §6.1: assumed sustained P100 speed (FLOP/s)
GPUS = 8               # §5.2: 8 P100s

base_sec = 100_000 * 0.4        # §5.2: base model, 100k steps x 0.4 s
big_sec = 300_000 * 1.0         # §5.2: big model, 300k steps x 1.0 s
print(f"base: {base_sec/3600:.1f} hours (paper: 12 hours)")
print(f"big : {big_sec/86400:.2f} days (paper: 3.5 days)")

print(f"base FLOPs = 12 h x 8 x 9.5T = {12*3600*GPUS*P100:.2e} (Table 2: 3.3e18)")
print(f"big  FLOPs = 3.5 d x 8 x 9.5T = {3.5*86400*GPUS*P100:.2e} (Table 2: 2.3e19)")
```

Output

```text
base: 11.1 hours (paper: 12 hours)
big : 3.47 days (paper: 3.5 days)
base FLOPs = 12 h x 8 x 9.5T = 3.28e+18 (Table 2: 3.3e18)
big  FLOPs = 3.5 d x 8 x 9.5T = 2.30e+19 (Table 2: 2.3e19)
```

0.4 s × 100k steps is 11.1 hours, a little off the paper's "12 hours". That's because section 5.2 says "about 0.4 seconds", a rounded figure.

## Why it works

1. **The abstract comes first**: readers may read only the abstract and leave, so the claims and headline numbers go up front.
2. **The problem before the design**: a solution is worth as much as the problem it solves, so the introduction and background come before the design.
3. **Theory after design**: section 3 is "what"; section 4 is "why it's better". The theory has to come before the measurements, or there's no frame for reading them.
4. **Conditions before results**: results (section 6) can only be reproduced and compared once you know the conditions (section 5).
5. **Variations back up the design**: the variations in section 6.2 show which parts produce the performance, which justifies the design choices in section 3 (number of heads, key size).

::: why
Claims → problem → design → theory → conditions → measurements → summary. Each section gives you the frame for reading the next. So if you carry the ledger and read in order, you won't get lost.
:::

## Where it breaks

- **Text and table disagree**: the abstract and Table 2 give the big EN-FR model 41.8, but the text of section 6.1 says 41.0. It's an inconsistency inside the paper. When quoting, go by Table 2 and the abstract, and mention the difference.
- **Development vs test set**: Table 3 uses newstest2013 (development), Table 2 uses newstest2014 (test). Don't compare the base model's 25.8 in Table 3 with its 27.3 in Table 2.
- **Translation-centric**: claims 2 and 3 rest on two translation tasks, and generalization on one parsing task. Today's large language models (decoder-only) are outside what this paper tested.
- **2017 hardware**: 12 hours and 3.5 days are on 8 P100s. Cost comparisons only make sense between models in the same table.
- **Rounded figures**: as the check above shows, "about 0.4 s" and "12 hours" don't match exactly. When cross-checking the paper's numbers, first ask which one is rounded.

## Compared with

:::: compare
::: col
**Reading a paper**

Abstract (claims) → introduction and background (problem) → section 3 (design) → section 4 (theory) → section 5 (conditions) → section 6 (results) → section 7 (summary, next steps)
:::
::: col
**Reading a code PR**

PR title (what changed) → issue (why) → the diff (how) → design notes (why this way) → test setup → benchmark results → follow-ups
:::
::::

Both are "claim → evidence". The difference is how you verify. You can rerun a PR's tests yourself, but with a paper you can only reason from the stated conditions (section 5) and the numbers in the tables. That's why checking the paper's numbers against each other, as the code above does, is a good sanity check.

## Check yourself

::: check
Name three places that back the abstract's claim 3 (training cost).

Section 4, Table 1 (comparing sequential operations; theory), section 5.2 (8 P100s, 12 hours and 3.5 days), and section 6.1, Table 2 (training FLOPs).
:::

::: check
What weakness does section 2 admit, and where and how is it addressed?

Averaging over all positions lowers the effective resolution. Section 3.2's multi-head attention addresses it by letting different heads look at different representation subspaces.
:::

::: check
Rebuild the ledger without looking. Can you write the four claims and the sections where their evidence lives?

Design (sections 2, 3), quality (6.1, Table 2), cost (section 4 Table 1, 5.2, Table 2), parsing as proof of generalizing (6.3, Table 4).
:::
