---
{
  "title": "Retrieval-augmented generation (RAG)",
  "summary": "First find document pieces similar to the question, put them in the prompt, and have the model answer from them."
}
---
## Why bother?

Can a chatbot answer a question about a company rule that changed yesterday? A model keeps what it learned from its training text in its weights. Anything after training, or private material like internal company documents, it simply doesn't know.

Lewis et al. (2020) point out that this "parametric memory" has limits in accessing knowledge precisely, and makes it hard to show where an answer came from or to update what the model knows about the world. **Retrieval-augmented generation (RAG)** looks up relevant pieces in an outside collection of documents before answering, and hands them to the model along with the question. The model answers from the material in front of it rather than from memory.

## Names first

- **Parametric / non-parametric memory**: knowledge held in the weights / knowledge held in a document index outside the weights.
- **Retriever**: the part that takes a question and picks relevant documents. Lewis et al. used DPR (Dense Passage Retriever).
- **Generator**: the language model that writes the answer from the question plus the retrieved documents. Lewis et al. used BART-large (400 million parameters, §2.3).
- **Chunk**: a piece of a document cut to the size used for search. Lewis et al. split Wikipedia articles into 100-word pieces, giving 21 million documents (§3).
- **Top-k**: the k items with the highest scores. During Lewis et al.'s training, k was 5 or 10 (§3).
- **Cosine similarity**: the cosine of the angle between two vectors: their dot product divided by the product of their lengths. The closer their directions, the nearer it is to 1.

Think of an open-book exam. Instead of memorizing everything, you read the question, find the relevant pages, and answer with the book open.

## Step by step

We start with three documents and a question. The rule: ① turn the question and each document into vectors, ② pick the k most similar, ③ assemble those documents with the question into a prompt. So it can be checked by hand, we use word-count vectors; real RAG uses learned embeddings.

::: sketch
```json
{"caption": "Picking 2 documents by cosine similarity of word-count vectors, then assembling the prompt", "kind": "frames", "width": 800, "height": 600, "frames": [{"title": "documents and query", "add": [{"id": "docd1", "type": "text", "x": 24, "y": 34, "label": "d1: vllm stores the kv cache in fixed size blocks", "size": 18}, {"id": "docd2", "type": "text", "x": 24, "y": 66, "label": "d2: bfs visits nodes in order of distance using a queue", "size": 18}, {"id": "docd3", "type": "text", "x": 24, "y": 98, "label": "d3: a block table maps logical blocks to physical blocks", "size": 18}, {"id": "qry", "type": "text", "x": 24, "y": 136, "label": "query: how does vllm map kv cache blocks", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "turn text into word-count vectors and compare", "size": 19}], "note": "Three documents and one query. Three steps: ① turn text into vectors, ② pick the k (here 2) with the highest cosine similarity, ③ ==assemble them into a prompt== with the question."}, {"title": "query vector", "add": [{"id": "hw", "type": "text", "x": 24, "y": 176, "label": "word", "size": 18}, {"id": "hq", "type": "text", "x": 250, "y": 176, "label": "query", "size": 18}, {"id": "w0", "type": "text", "x": 24, "y": 204, "label": "how", "size": 18}, {"id": "cq0", "type": "text", "x": 260, "y": 204, "label": "1", "size": 18}, {"id": "w1", "type": "text", "x": 24, "y": 236, "label": "does", "size": 18}, {"id": "cq1", "type": "text", "x": 260, "y": 236, "label": "1", "size": 18}, {"id": "w2", "type": "text", "x": 24, "y": 268, "label": "vllm", "size": 18}, {"id": "cq2", "type": "text", "x": 260, "y": 268, "label": "1", "size": 18}, {"id": "w3", "type": "text", "x": 24, "y": 300, "label": "map", "size": 18}, {"id": "cq3", "type": "text", "x": 260, "y": 300, "label": "1", "size": 18}, {"id": "w4", "type": "text", "x": 24, "y": 332, "label": "kv", "size": 18}, {"id": "cq4", "type": "text", "x": 260, "y": 332, "label": "1", "size": 18}, {"id": "w5", "type": "text", "x": 24, "y": 364, "label": "cache", "size": 18}, {"id": "cq5", "type": "text", "x": 260, "y": 364, "label": "1", "size": 18}, {"id": "w6", "type": "text", "x": 24, "y": 396, "label": "blocks", "size": 18}, {"id": "cq6", "type": "text", "x": 260, "y": 396, "label": "1", "size": 18}, {"id": "rule", "type": "line", "x": 24, "y": 438, "x2": 700, "y2": 438, "tone": "gray"}, {"id": "ln", "type": "text", "x": 24, "y": 464, "label": "length |v|", "size": 18}, {"id": "dt", "type": "text", "x": 24, "y": 498, "label": "dot with query", "size": 18}, {"id": "cs", "type": "text", "x": 24, "y": 532, "label": "cosine", "size": 18}, {"id": "nq", "type": "text", "x": 242, "y": 464, "label": "2.646", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "7 query words, once each: |q| = √7", "size": 19}], "note": "To follow by hand, we use ==word counts== as vectors instead of learned embeddings. The query's 7 words appear once each, so its length is **√7 ≈ 2.646**. The table shows only query words, since no other word enters the dot product."}, {"title": "d1", "add": [{"id": "docd1", "type": "text", "x": 24, "y": 34, "label": "d1: vllm stores the kv cache in fixed size blocks", "tone": "red", "size": 18}, {"id": "hd1", "type": "text", "x": 370, "y": 176, "label": "d1", "size": 18}, {"id": "cd10", "type": "text", "x": 380, "y": 204, "label": "0", "tone": "gray", "size": 18}, {"id": "cd11", "type": "text", "x": 380, "y": 236, "label": "0", "tone": "gray", "size": 18}, {"id": "cd12", "type": "text", "x": 380, "y": 268, "label": "1", "tone": "red", "size": 18}, {"id": "cd13", "type": "text", "x": 380, "y": 300, "label": "0", "tone": "gray", "size": 18}, {"id": "cd14", "type": "text", "x": 380, "y": 332, "label": "1", "tone": "red", "size": 18}, {"id": "cd15", "type": "text", "x": 380, "y": 364, "label": "1", "tone": "red", "size": 18}, {"id": "cd16", "type": "text", "x": 380, "y": 396, "label": "1", "tone": "red", "size": 18}, {"id": "nd1", "type": "text", "x": 362, "y": 464, "label": "3.000", "tone": "red", "size": 18}, {"id": "td1", "type": "text", "x": 380, "y": 498, "label": "4", "tone": "red", "size": 18}, {"id": "sd1", "type": "text", "x": 362, "y": 532, "label": "0.504", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "d1: 4 ÷ (2.646 × 3.000) = 0.504", "tone": "red", "size": 19}], "note": "d1 shares four words (vllm, kv, cache, blocks), so the dot product is **4**. d1 has 9 different words, so its length is 3. The cosine is 4 ÷ (2.646 × 3) = **0.504**.", "guess": {"ask": "d2 shares no words. Its cosine?", "choices": ["0", "0.228", "1"], "answer": ["0"]}}, {"title": "d2", "add": [{"id": "docd1", "type": "text", "x": 24, "y": 34, "label": "d1: vllm stores the kv cache in fixed size blocks", "size": 18}, {"id": "docd2", "type": "text", "x": 24, "y": 66, "label": "d2: bfs visits nodes in order of distance using a queue", "tone": "red", "size": 18}, {"id": "hd2", "type": "text", "x": 490, "y": 176, "label": "d2", "size": 18}, {"id": "cd20", "type": "text", "x": 500, "y": 204, "label": "0", "tone": "gray", "size": 18}, {"id": "cd21", "type": "text", "x": 500, "y": 236, "label": "0", "tone": "gray", "size": 18}, {"id": "cd12", "type": "text", "x": 380, "y": 268, "label": "1", "tone": "blue", "size": 18}, {"id": "cd22", "type": "text", "x": 500, "y": 268, "label": "0", "tone": "gray", "size": 18}, {"id": "cd23", "type": "text", "x": 500, "y": 300, "label": "0", "tone": "gray", "size": 18}, {"id": "cd14", "type": "text", "x": 380, "y": 332, "label": "1", "tone": "blue", "size": 18}, {"id": "cd24", "type": "text", "x": 500, "y": 332, "label": "0", "tone": "gray", "size": 18}, {"id": "cd15", "type": "text", "x": 380, "y": 364, "label": "1", "tone": "blue", "size": 18}, {"id": "cd25", "type": "text", "x": 500, "y": 364, "label": "0", "tone": "gray", "size": 18}, {"id": "cd16", "type": "text", "x": 380, "y": 396, "label": "1", "tone": "blue", "size": 18}, {"id": "cd26", "type": "text", "x": 500, "y": 396, "label": "0", "tone": "gray", "size": 18}, {"id": "nd1", "type": "text", "x": 362, "y": 464, "label": "3.000", "size": 18}, {"id": "td1", "type": "text", "x": 380, "y": 498, "label": "4", "size": 18}, {"id": "sd1", "type": "text", "x": 362, "y": 532, "label": "0.504", "size": 19}, {"id": "nd2", "type": "text", "x": 482, "y": 464, "label": "3.162", "tone": "red", "size": 18}, {"id": "td2", "type": "text", "x": 500, "y": 498, "label": "0", "tone": "red", "size": 18}, {"id": "sd2", "type": "text", "x": 482, "y": 532, "label": "0.000", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "d2: no shared words, so 0", "tone": "red", "size": 19}], "note": "d2 shares ==not a single word== with the query. The dot product is 0, so the cosine is **0**.", "guess": {"ask": "d3 has blocks twice. Its dot product with the query?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "d3", "add": [{"id": "docd2", "type": "text", "x": 24, "y": 66, "label": "d2: bfs visits nodes in order of distance using a queue", "size": 18}, {"id": "docd3", "type": "text", "x": 24, "y": 98, "label": "d3: a block table maps logical blocks to physical blocks", "tone": "red", "size": 18}, {"id": "hd3", "type": "text", "x": 610, "y": 176, "label": "d3", "size": 18}, {"id": "cd30", "type": "text", "x": 620, "y": 204, "label": "0", "tone": "gray", "size": 18}, {"id": "cd31", "type": "text", "x": 620, "y": 236, "label": "0", "tone": "gray", "size": 18}, {"id": "cd32", "type": "text", "x": 620, "y": 268, "label": "0", "tone": "gray", "size": 18}, {"id": "cd33", "type": "text", "x": 620, "y": 300, "label": "0", "tone": "gray", "size": 18}, {"id": "cd34", "type": "text", "x": 620, "y": 332, "label": "0", "tone": "gray", "size": 18}, {"id": "cd35", "type": "text", "x": 620, "y": 364, "label": "0", "tone": "gray", "size": 18}, {"id": "cd36", "type": "text", "x": 620, "y": 396, "label": "2", "tone": "red", "size": 18}, {"id": "nd2", "type": "text", "x": 482, "y": 464, "label": "3.162", "size": 18}, {"id": "td2", "type": "text", "x": 500, "y": 498, "label": "0", "size": 18}, {"id": "sd2", "type": "text", "x": 482, "y": 532, "label": "0.000", "size": 19}, {"id": "nd3", "type": "text", "x": 602, "y": 464, "label": "3.317", "tone": "red", "size": 18}, {"id": "td3", "type": "text", "x": 620, "y": 498, "label": "2", "tone": "red", "size": 18}, {"id": "sd3", "type": "text", "x": 602, "y": 532, "label": "0.228", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "d3: 2 ÷ (2.646 × 3.317) = 0.228 (maps ≠ map)", "tone": "red", "size": 19}], "note": "d3 has blocks twice, so the dot product is **2**. The query's map and d3's maps ==count as different words==. Its length is √11 ≈ 3.317, so the cosine is **0.228**."}, {"title": "ranking", "add": [{"id": "docd3", "type": "text", "x": 24, "y": 98, "label": "d3: a block table maps logical blocks to physical blocks", "size": 18}, {"id": "cd36", "type": "text", "x": 620, "y": 396, "label": "2", "tone": "blue", "size": 18}, {"id": "sd1", "type": "text", "x": 362, "y": 532, "label": "0.504", "tone": "red", "size": 19}, {"id": "sd2", "type": "text", "x": 482, "y": 532, "label": "0.000", "tone": "gray", "size": 19}, {"id": "nd3", "type": "text", "x": 602, "y": 464, "label": "3.317", "size": 18}, {"id": "td3", "type": "text", "x": 620, "y": 498, "label": "2", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "ranking: d1 > d3 > d2 → take the top 2 (d1, d3)", "tone": "red", "size": 19}], "note": "The order is d1 (0.504) > d3 (0.228) > d2 (0). Take the top ==2==: d1 and d3.", "guess": {"ask": "Which two documents go into the prompt?", "choices": ["d1, d2", "d1, d3", "d2, d3"], "answer": ["d1, d3"]}}, {"title": "prompt", "remove": ["hw", "hq", "hd1", "hd2", "hd3", "w0", "cq0", "cd10", "cd20", "cd30", "w1", "cq1", "cd11", "cd21", "cd31", "w2", "cq2", "cd12", "cd22", "cd32", "w3", "cq3", "cd13", "cd23", "cd33", "w4", "cq4", "cd14", "cd24", "cd34", "w5", "cq5", "cd15", "cd25", "cd35", "w6", "cq6", "cd16", "cd26", "cd36", "rule", "ln", "dt", "cs", "nq", "nd1", "td1", "sd1", "nd2", "td2", "sd2", "nd3", "td3", "sd3"], "add": [{"id": "ph", "type": "text", "x": 24, "y": 200, "label": "the prompt sent to the model", "size": 20}, {"id": "pbox", "type": "box", "x": 24, "y": 226, "w": 752, "h": 196, "tone": "blue", "fill": "hachure"}, {"id": "pl0", "type": "text", "x": 44, "y": 260, "label": "Answer using only the material below.", "size": 18}, {"id": "pl1", "type": "text", "x": 44, "y": 302, "label": "[d1] vllm stores the kv cache in fixed size blocks", "tone": "red", "size": 18}, {"id": "pl2", "type": "text", "x": 44, "y": 344, "label": "[d3] a block table maps logical blocks to physical blocks", "tone": "red", "size": 18}, {"id": "pl3", "type": "text", "x": 44, "y": 386, "label": "Question: how does vllm map kv cache blocks", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 572, "label": "the model answers from this material and can cite [d1]", "size": 19}], "note": "The two chosen documents go into a prompt together with the question. The model answers from ==the material in front of it== instead of what it memorized. Labels like [d1] let the answer show its sources."}]}
```
:::

Each cell is how many times a query word appears in that document. Blue marks words shared with the query, gray marks 0, and red is the document being computed now.

```python
import math
from collections import Counter

DOCS = {
    "d1": "vllm stores the kv cache in fixed size blocks",
    "d2": "bfs visits nodes in order of distance using a queue",
    "d3": "a block table maps logical blocks to physical blocks",
}

def vec(text):                         # a vector counting how often each word appears
    return Counter(text.split())

def cosine(a, b):
    dot = sum(a[w] * b[w] for w in a)
    return dot / (math.sqrt(sum(v * v for v in a.values())) * math.sqrt(sum(v * v for v in b.values())))

query = "how does vllm map kv cache blocks"
q = vec(query)
scores = sorted(((cosine(q, vec(t)), d) for d, t in DOCS.items()), reverse=True)
for s, d in scores:
    print(f"{d}: {s:.3f}")

top_k = [d for _, d in scores[:2]]
prompt = "Answer using only the material below.\n" + "\n".join(f"[{d}] {DOCS[d]}" for d in top_k) + f"\nQuestion: {query}"
print(prompt)
```

Output

```text
d1: 0.504
d3: 0.228
d2: 0.000
Answer using only the material below.
[d1] vllm stores the kv cache in fixed size blocks
[d3] a block table maps logical blocks to physical blocks
Question: how does vllm map kv cache blocks
```

The original RAG of Lewis et al. fine-tunes the retriever and generator together (the document encoder and index stay fixed), and compares two versions: RAG-Sequence, which uses the same documents for the whole answer, and RAG-Token, which can use different documents for each token (§2). They also show that simply swapping the index for Wikipedia from another date updates the model's world knowledge (§4.5).

## Where it breaks

- **Wrong retrieval, wrong answer**: above, d3's "maps" counted as a different word from the query's "map". Word counting misses word forms and synonyms, which is why learned embeddings are used. Even so, if the relevant document isn't found, the model answers from the wrong evidence.
- **Chunk size is a tug of war**: too small and the context is cut; too big and irrelevant text fills the context.
- **Included doesn't mean read**: information in the middle of a long context is easy to miss ("Lost in the Middle", on the context-window page).
- **No guarantee it sticks to the evidence**: even with "only the material below", the model may mix in knowledge from its weights. A step that checks answers against their sources is needed.

## Check yourself

::: check
Explain why RAG reflects new information more easily than fine-tuning.

The knowledge lives in an outside index, not in the weights. You only replace documents in the index, without retraining the model (Lewis et al. §4.5).
:::

::: check
If the query above becomes "how does vllm maps kv cache blocks", does d3's score go up or down?

Up (running it gives 0.228 → 0.342). "maps" is now a shared word, so the dot product grows from 2 to 3. It shows how sensitive word-count vectors are to spelling.
:::

::: check
Recompute it without looking: if the query is just "kv cache", what is d1's cosine?

The query vector's length is √2, d1's length is 3, and the dot product is 2. 2 ÷ (√2 × 3) ≈ 0.471.
:::
