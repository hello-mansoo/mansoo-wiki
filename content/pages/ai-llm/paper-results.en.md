---
{
  "title": "Results and what they mean",
  "summary": "Reading Table 2's BLEU and training cost, Table 3's ablations and Table 4's parsing results again, with the numbers."
}
---
## Why bother?

When you see "28.4 BLEU", how good is that?

The abstract's claim, "better and cheaper", can only be checked against the tables in §6. If you can't read them, you can't tell how big a jump 28.4 is, where the training-cost numbers come from, or which parts make the model work. This page reads Tables 2, 3 and 4 in turn and checks a few numbers by hand.

## Names first

- **BLEU**: a score for machine translation that measures how many of the output's n-grams (runs of n words) appear in a reference translation, as the geometric mean of 1- to 4-gram precisions, multiplied by a brevity penalty if the output is too short (Papineni et al., 2002). It is written on a 0–100 scale.
- **Beam search**: generating while keeping only a few of the most probable candidate sentences (the beam size) at each step.
- **Ensemble**: combining the predictions of several models. In Table 2, too, an ensemble scores higher and costs more than one copy of the same model.
- **Checkpoint averaging**: averaging the weights saved at several points near the end of training and using that as one model.
- **FLOPs**: the number of floating-point operations. The unit of training cost in Table 2.
- **F1**: the harmonic mean of precision and recall. The parsing score in Table 4.

BLEU is like grading a dictation. It counts how many words and word pairs from the model answer you wrote correctly, and takes points off if you try to game it by writing too little.

## Step by step

We start with the paper's three tables. First, Table 2 as printed.

**Table 2 · translation quality and cost (newstest2014).**

| Model | EN-DE | EN-FR | Training FLOPs |
|---|---|---|---|
| ConvS2S Ensemble (previous EN-DE best) | 26.36 | 41.29 | EN-DE 7.7·10¹⁹, EN-FR 1.2·10²¹ |
| Transformer base | 27.3 | 38.1 | 3.3·10¹⁸ |
| Transformer big | 28.4 | 41.8 | 2.3·10¹⁹ |

The two Transformer rows have only one cost each in Table 2, copied as is. Now let's place the EN-DE scores on one scale, one at a time.

::: sketch
```json
{"caption": "Table 2's EN-DE scores on one scale, a check of the training cost, and the head-count rows of Table 3 (A)", "kind": "frames", "width": 760, "height": 480, "frames": [{"title": "start", "add": [{"id": "tt", "type": "text", "x": 24, "y": 40, "label": "Table 2 · EN-DE BLEU (newstest2014)", "size": 22}, {"id": "sax", "type": "line", "x": 330, "y": 430, "x2": 700, "y2": 430, "tone": "gray"}, {"id": "st230", "type": "line", "x": 330.0, "y": 424, "x2": 330.0, "y2": 436, "tone": "gray"}, {"id": "sl230", "type": "text", "x": 318, "y": 456, "label": "23", "size": 18}, {"id": "st240", "type": "line", "x": 391.7, "y": 424, "x2": 391.7, "y2": 436, "tone": "gray"}, {"id": "sl240", "type": "text", "x": 380, "y": 456, "label": "24", "size": 18}, {"id": "st250", "type": "line", "x": 453.3, "y": 424, "x2": 453.3, "y2": 436, "tone": "gray"}, {"id": "sl250", "type": "text", "x": 442, "y": 456, "label": "25", "size": 18}, {"id": "st260", "type": "line", "x": 515.0, "y": 424, "x2": 515.0, "y2": 436, "tone": "gray"}, {"id": "sl260", "type": "text", "x": 503, "y": 456, "label": "26", "size": 18}, {"id": "st270", "type": "line", "x": 576.7, "y": 424, "x2": 576.7, "y2": 436, "tone": "gray"}, {"id": "sl270", "type": "text", "x": 565, "y": 456, "label": "27", "size": 18}, {"id": "st280", "type": "line", "x": 638.3, "y": 424, "x2": 638.3, "y2": 436, "tone": "gray"}, {"id": "sl280", "type": "text", "x": 627, "y": 456, "label": "28", "size": 18}, {"id": "st290", "type": "line", "x": 700.0, "y": 424, "x2": 700.0, "y2": 436, "tone": "gray"}, {"id": "sl290", "type": "text", "x": 688, "y": 456, "label": "29", "size": 18}], "note": "Let's put Table 2's English→German (EN-DE) BLEU scores on one scale. The axis shows ==only 23 to 29==: the gaps are a few points, so starting at 0 would hide them."}, {"title": "previous single models", "add": [{"id": "n0", "type": "text", "x": 24, "y": 92, "label": "ByteNet", "size": 18}, {"id": "g0", "type": "line", "x": 330, "y": 92, "x2": 367.2, "y2": 92, "tone": "gray"}, {"id": "d0", "type": "box", "x": 368.2, "y": 84, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v0", "type": "text", "x": 262, "y": 92, "label": "23.75", "tone": "blue", "size": 18}, {"id": "n1", "type": "text", "x": 24, "y": 134, "label": "GNMT + RL", "size": 18}, {"id": "g1", "type": "line", "x": 330, "y": 134, "x2": 419.7, "y2": 134, "tone": "gray"}, {"id": "d1", "type": "box", "x": 420.7, "y": 126, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v1", "type": "text", "x": 262, "y": 134, "label": "24.6", "tone": "blue", "size": 18}, {"id": "n2", "type": "text", "x": 24, "y": 176, "label": "ConvS2S", "size": 18}, {"id": "g2", "type": "line", "x": 330, "y": 176, "x2": 454.2, "y2": 176, "tone": "gray"}, {"id": "d2", "type": "box", "x": 455.2, "y": 168, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v2", "type": "text", "x": 262, "y": 176, "label": "25.16", "tone": "blue", "size": 18}, {"id": "n3", "type": "text", "x": 24, "y": 218, "label": "MoE", "size": 18}, {"id": "g3", "type": "line", "x": 330, "y": 218, "x2": 507.9, "y2": 218, "tone": "gray"}, {"id": "d3", "type": "box", "x": 508.9, "y": 210, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 262, "y": 218, "label": "26.03", "tone": "blue", "size": 18}], "note": "The four previous single models, from ByteNet at 23.75 up to MoE at **26.03**.", "guess": {"ask": "Which of the two ensembles scores higher?", "choices": ["26.30", "26.36"], "answer": ["26.36"]}}, {"title": "previous ensembles", "add": [{"id": "n4", "type": "text", "x": 24, "y": 260, "label": "GNMT + RL Ensemble", "size": 18}, {"id": "g4", "type": "line", "x": 330, "y": 260, "x2": 524.5, "y2": 260, "tone": "gray"}, {"id": "d4", "type": "box", "x": 525.5, "y": 252, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v4", "type": "text", "x": 262, "y": 260, "label": "26.30", "tone": "blue", "size": 18}, {"id": "n5", "type": "text", "x": 24, "y": 302, "label": "ConvS2S Ensemble", "size": 18}, {"id": "g5", "type": "line", "x": 330, "y": 302, "x2": 528.2, "y2": 302, "tone": "gray"}, {"id": "d5", "type": "box", "x": 529.2, "y": 294, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v5", "type": "text", "x": 262, "y": 302, "label": "26.36", "tone": "blue", "size": 18}, {"id": "best", "type": "line", "x": 537.2, "y": 70, "x2": 537.2, "y2": 416, "tone": "red"}, {"id": "bestl", "type": "text", "x": 321, "y": 70, "label": "previous best 26.36", "tone": "red", "size": 18}], "note": "Add the two ensembles, which combine several models. ConvS2S Ensemble at **26.36** is ==the previous best==: the red vertical line.", "guess": {"ask": "How far above the previous best is Transformer base?", "choices": ["−0.5", "+0.94", "+2.04"], "answer": ["+0.94"]}}, {"title": "Transformer base", "add": [{"id": "n6", "type": "text", "x": 24, "y": 344, "label": "Transformer base", "tone": "red", "size": 18}, {"id": "g6", "type": "line", "x": 330, "y": 344, "x2": 586.2, "y2": 344, "tone": "gray"}, {"id": "d6", "type": "box", "x": 587.2, "y": 336, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "v6", "type": "text", "x": 262, "y": 344, "label": "27.3", "tone": "red", "size": 18}], "note": "The Transformer base model scores **27.3**, 0.94 above the previous best. As §6.1 says, even the base model beats every earlier model, ==ensembles included==."}, {"title": "Transformer big", "add": [{"id": "n6", "type": "text", "x": 24, "y": 344, "label": "Transformer base", "size": 18}, {"id": "d6", "type": "box", "x": 587.2, "y": 336, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v6", "type": "text", "x": 262, "y": 344, "label": "27.3", "tone": "blue", "size": 18}, {"id": "n7", "type": "text", "x": 24, "y": 386, "label": "Transformer big", "tone": "red", "size": 18}, {"id": "g7", "type": "line", "x": 330, "y": 386, "x2": 654.0, "y2": 386, "tone": "gray"}, {"id": "d7", "type": "box", "x": 655.0, "y": 378, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "v7", "type": "text", "x": 262, "y": 386, "label": "28.4", "tone": "red", "size": 18}], "note": "The big model scores **28.4**, **2.04** above the previous best. That is the =='more than 2.0 BLEU'== of the abstract and §6.1.", "guess": {"ask": "12 hours × 8 GPUs × 9.5 TFLOPS is?", "choices": ["3.3e+18", "2.3e+19", "7.7e+19"], "answer": ["3.3e+18"]}}, {"title": "checking the cost", "remove": ["tt", "sax", "st230", "sl230", "st240", "sl240", "st250", "sl250", "st260", "sl260", "st270", "sl270", "st280", "sl280", "st290", "sl290", "n0", "g0", "d0", "v0", "n1", "g1", "d1", "v1", "n2", "g2", "d2", "v2", "n3", "g3", "d3", "v3", "n4", "g4", "d4", "v4", "n5", "g5", "d5", "v5", "best", "bestl", "n6", "g6", "d6", "v6", "n7", "g7", "d7", "v7"], "add": [{"id": "ct", "type": "text", "x": 24, "y": 40, "label": "training cost = time × 8 GPUs × 9.5 TFLOPS", "size": 22}, {"id": "ch1", "type": "text", "x": 300, "y": 100, "label": "computed", "size": 18}, {"id": "ch2", "type": "text", "x": 520, "y": 100, "label": "Table 2", "size": 18}, {"id": "ca0", "type": "text", "x": 24, "y": 150, "label": "base: 12 hours", "size": 20}, {"id": "cb0", "type": "text", "x": 300, "y": 150, "label": "3.28e+18", "tone": "red", "size": 20}, {"id": "cc0", "type": "text", "x": 520, "y": 150, "label": "3.3e+18", "size": 20}, {"id": "ca1", "type": "text", "x": 24, "y": 202, "label": "big: 3.5 days", "size": 20}, {"id": "cb1", "type": "text", "x": 300, "y": 202, "label": "2.30e+19", "tone": "red", "size": 20}, {"id": "cc1", "type": "text", "x": 520, "y": 202, "label": "2.3e+19", "size": 20}, {"id": "ce", "type": "text", "x": 24, "y": 290, "label": "ConvS2S Ensemble: 7.7e+19", "size": 20}, {"id": "cr1", "type": "text", "x": 24, "y": 340, "label": "base: about 1/23 of that", "tone": "blue", "size": 20}, {"id": "cr2", "type": "text", "x": 24, "y": 384, "label": "big: about 1/3.3 of that", "tone": "blue", "size": 20}], "note": "Training cost is time × number of GPUs × an estimate of one GPU's speed (§6.1, footnote 5). 12 hours × 8 × 9.5 TFLOPS = **3.28e+18**, matching Table 2's 3.3e+18. That is ==about 1/23== of the ConvS2S Ensemble.", "guess": {"ask": "How many BLEU below the best setting is one head?", "choices": ["0.4", "0.9", "1.5"], "answer": ["0.9"]}}, {"title": "Table 3 (A) heads", "remove": ["ct", "ch1", "ch2", "ca0", "cb0", "cc0", "ca1", "cb1", "cc1", "ce", "cr1", "cr2"], "add": [{"id": "tt", "type": "text", "x": 24, "y": 40, "label": "Table 3 (A) · heads (dev set newstest2013)", "size": 22}, {"id": "hax", "type": "line", "x": 330, "y": 430, "x2": 700, "y2": 430, "tone": "gray"}, {"id": "ht245", "type": "line", "x": 330.0, "y": 424, "x2": 330.0, "y2": 436, "tone": "gray"}, {"id": "hl245", "type": "text", "x": 310, "y": 456, "label": "24.5", "size": 18}, {"id": "ht250", "type": "line", "x": 453.3, "y": 424, "x2": 453.3, "y2": 436, "tone": "gray"}, {"id": "hl250", "type": "text", "x": 442, "y": 456, "label": "25", "size": 18}, {"id": "ht255", "type": "line", "x": 576.7, "y": 424, "x2": 576.7, "y2": 436, "tone": "gray"}, {"id": "hl255", "type": "text", "x": 557, "y": 456, "label": "25.5", "size": 18}, {"id": "ht260", "type": "line", "x": 700.0, "y": 424, "x2": 700.0, "y2": 436, "tone": "gray"}, {"id": "hl260", "type": "text", "x": 688, "y": 456, "label": "26", "size": 18}, {"id": "n10", "type": "text", "x": 24, "y": 110, "label": "1 head", "tone": "red", "size": 18}, {"id": "g10", "type": "line", "x": 330, "y": 110, "x2": 419.7, "y2": 110, "tone": "gray"}, {"id": "d10", "type": "box", "x": 420.7, "y": 102, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "v10", "type": "text", "x": 262, "y": 110, "label": "24.9", "tone": "red", "size": 18}, {"id": "n11", "type": "text", "x": 24, "y": 166, "label": "4 heads", "size": 18}, {"id": "g11", "type": "line", "x": 330, "y": 166, "x2": 567.7, "y2": 166, "tone": "gray"}, {"id": "d11", "type": "box", "x": 568.7, "y": 158, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v11", "type": "text", "x": 262, "y": 166, "label": "25.5", "tone": "blue", "size": 18}, {"id": "n12", "type": "text", "x": 24, "y": 222, "label": "8 heads (base)", "size": 18}, {"id": "g12", "type": "line", "x": 330, "y": 222, "x2": 641.7, "y2": 222, "tone": "gray"}, {"id": "d12", "type": "box", "x": 642.7, "y": 214, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v12", "type": "text", "x": 262, "y": 222, "label": "25.8", "tone": "blue", "size": 18}, {"id": "n13", "type": "text", "x": 24, "y": 278, "label": "16 heads", "size": 18}, {"id": "g13", "type": "line", "x": 330, "y": 278, "x2": 641.7, "y2": 278, "tone": "gray"}, {"id": "d13", "type": "box", "x": 642.7, "y": 270, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v13", "type": "text", "x": 262, "y": 278, "label": "25.8", "tone": "blue", "size": 18}, {"id": "n14", "type": "text", "x": 24, "y": 334, "label": "32 heads", "size": 18}, {"id": "g14", "type": "line", "x": 330, "y": 334, "x2": 543.0, "y2": 334, "tone": "gray"}, {"id": "d14", "type": "box", "x": 544.0, "y": 326, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v14", "type": "text", "x": 262, "y": 334, "label": "25.4", "tone": "blue", "size": 18}], "note": "Table 3 (A) keeps the computation fixed and changes only the number of heads. One head gets 24.9, **0.9** below the best 25.8, and 32 heads drop to 25.4. These are ==dev-set scores==, so don't mix them with Table 2."}]}
```
:::

Each dot is one model. Blue dots were already placed; red ones were placed in this frame. Remember that the horizontal axis starts at 23.

§6.1 says the big model beats the best previously reported models (including ensembles) on EN-DE by more than 2.0 BLEU, and that even the base model surpasses every earlier model. Decoding used a beam size of 4, a length penalty α = 0.6, and a maximum output length of input length + 50. The base model averaged its last 5 checkpoints (10 minutes apart), the big model its last 20. Training cost is "training time × number of GPUs × an estimate of one GPU's sustained performance", with the P100 set at 9.5 TFLOPS (9.5 trillion operations per second; footnote 5).

**Table 3 · ablations (newstest2013 dev set, base model at 25.8).** (A) Keeping the computation fixed and changing the number of heads: one head is 0.9 BLEU below the best setting, and too many heads also hurt. (B) Shrinking the key dimension d_k hurts. (C) Bigger models are better. (D) Dropout helps a lot against overfitting. (E) Learned positional embeddings instead of sinusoids give nearly the same result.

**Table 4 · English constituency parsing (WSJ section 23).** A 4-layer model with d_model = 1024 trained on only about 40K WSJ sentences reaches F1 91.3, and 92.7 in the semi-supervised setting with about 17M more sentences. §6.3 says that without task-specific tuning it beat every earlier model except the Recurrent Neural Network Grammar.

The code below checks "more than 2.0 BLEU" and the training cost, and shows the shape of the BLEU computation using 1- and 2-grams only.

```python
import math
from collections import Counter

prev_best_de = max(23.75, 24.6, 25.16, 26.03, 26.30, 26.36)   # earlier models in Table 2
print("previous best EN-DE:", prev_best_de, "/ big gap:", round(28.4 - prev_best_de, 2),
      "/ base gap:", round(27.3 - prev_best_de, 2))
p100 = 9.5e12                                                  # footnote 5: P100 9.5 TFLOPS
print("estimated training cost base:", f"{12 * 3600 * 8 * p100:.2e}", "/ big:", f"{3.5 * 24 * 3600 * 8 * p100:.2e}")

def ngrams(words, n):
    return Counter(tuple(words[i:i + n]) for i in range(len(words) - n + 1))

def bleu2(cand, ref):
    c, r = cand.split(), ref.split()
    precs = []
    for n in (1, 2):
        cn, rn = ngrams(c, n), ngrams(r, n)
        match = sum(min(k, rn[g]) for g, k in cn.items())   # count only as many as the reference has (clip)
        precs.append(match / sum(cn.values()))
    bp = 1.0 if len(c) > len(r) else math.exp(1 - len(r) / len(c))  # penalty if too short
    return precs, bp, bp * math.exp(sum(math.log(p) for p in precs) / 2)

precs, bp, score = bleu2("the cat on the mat", "the cat is on the mat")
print("precision (1,2-gram):", [round(p, 3) for p in precs], "brevity penalty:", round(bp, 4), "BLEU-2:", round(score * 100, 1))
```

Output

```text
previous best EN-DE: 26.36 / big gap: 2.04 / base gap: 0.94
estimated training cost base: 3.28e+18 / big: 2.30e+19
precision (1,2-gram): [1.0, 0.75] brevity penalty: 0.8187 BLEU-2: 70.9
```

The computed costs (3.28e+18, 2.30e+19) match Table 2. Every word of the candidate is in the reference, so its 1-gram precision is 1.0, but it drops "is", so the 2-gram "cat on" is wrong, and it is shorter, so it gets a penalty.

**What it meant.** §7 sums up that the first transduction model built entirely on attention set new records on both translation tasks, and lists inputs and outputs other than text (images, audio, video) and less sequential generation as next goals. Later large language models were built on this architecture; the introduction of the Chinchilla paper (2022), for example, calls large language models "large autoregressive transformers (Vaswani et al., 2017)".

## Where it breaks

- **An inconsistency inside the paper**: the abstract and Table 2 give the EN-FR big model 41.8, while the text of §6.1 says 41.0. The paper alone can't tell you which is right.
- **Don't mix the sets**: Table 3's 25.8 (dev set) and Table 2's 27.3 (test set) are scores on different data. Table 3 also used no checkpoint averaging (§6.2).
- **A cut-off axis**: the picture's horizontal axis starts at 23. However far apart the dots look, the real gaps are a few BLEU.
- **The limits of BLEU**: it only counts word overlap. A translation with the same meaning in other words scores low. Real BLEU goes up to 4-grams, so the BLEU-2 number above only shows the shape of the computation.
- **The cost is an estimate**: Table 2's FLOPs come from time and an assumed GPU speed, not from counting operations.

## Check yourself

::: check
Check with Table 2's numbers that "the big model beats the previous best, ensembles included, by more than 2 BLEU".

The previous EN-DE best is the ConvS2S Ensemble at 26.36. 28.4 − 26.36 = 2.04, which is more than 2.0.
:::

::: check
How can Table 3 (A) "change only the number of heads and keep the computation fixed"?

As the number of heads grows, the dimension per head (d_k = d_v = 512/h) shrinks, so the total computation stays about the same (§3.2.2).
:::

::: check
Check it without looking: the big model trained for 3.5 days on 8 P100s. Say in what order you compute Table 2's training cost of 2.3·10¹⁹.

3.5 days × 24 hours × 3600 seconds = 302,400 seconds. Multiply by 8 GPUs and 9.5 TFLOPS (9.5 × 10¹²) and you get about 2.30 × 10¹⁹, the value in Table 2.
:::
