---
{
  "title": "vLLM and PagedAttention",
  "summary": "Split the KV cache into fixed-size blocks taken only when needed, find them through a block table, and share them by reference count."
}
---
## Why bother?

The GPU still seems to have memory left, so why can't an LLM server take on more requests?

An LLM server's throughput depends on how many requests it can batch together, and that number is set by the GPU memory available for KV caches. Kwon et al. (2023) point out that serving systems of the time stored each request's KV cache as **one contiguous chunk of memory**, and reserved it **up front at the maximum length (e.g. 2048 tokens)** (§1, §3.1). That wastes memory in three ways.

- **Reserved**: slots that will be used later are held for the whole life of the request.
- **Internal fragmentation**: slots never used because the actual length is shorter than the maximum.
- **External fragmentation**: gaps left between chunks because every request's chunk has a different size.

In the paper's measurements (Figure 2), existing systems used only **20.4%–38.2%** of KV cache memory for actual token states. And when several answers were drawn from one prompt, each had its own chunk, so the prompt part couldn't be shared.

**PagedAttention** solves this with an idea borrowed from virtual memory and paging in operating systems. **vLLM** is the serving engine built on top of it. The paper reports 2–4× higher throughput than FasterTransformer and Orca at the same level of latency (Abstract).

## Names first

- **KV block**: a group of slots holding the keys and values of a fixed number of tokens. The number of tokens per block is the **block size**.
- **Logical vs physical block**: block 0, 1, 2, … as a sequence sees them, versus the blocks that actually exist in GPU memory.
- **Block table**: per sequence, a table saying "logical block n is physical block m, and this many slots are filled" (§4.2).
- **PagedAttention**: an attention algorithm that reads keys and values block by block, even when the blocks are scattered (§4.1).
- **Reference count**: how many sequences point at a physical block.
- **Copy-on-write**: copying a shared block into a new one only at the moment someone has to write to it (§4.4). It's the same technique an operating system uses when a process is duplicated (fork).
- **Preemption**: when blocks run out, freeing some requests' blocks and bringing them back later. Either by moving them to CPU memory (**swapping**) or by computing them again (**recomputation**) (§4.5).

Think of a **parking lot**. Instead of keeping ten side-by-side spaces empty for a group of ten cars, you park each car in any free space as it arrives and write it down on a location sheet: "car 1 is in B3, car 2 is in A7". With the sheet, you can find the cars in order even though they're scattered.

## Where we start

Like the paper's Figure 6, we use a small pool with block size 4 and 9 physical blocks (0 to 8) on the GPU. Every block is empty and there are no sequences. We count one word as one token.

- Request A: the prompt "Four score and seven years ago our" (7 tokens), then it generates "fathers" and "brought" (Figure 6).
- Request B: the prompt "It was the best of times" (6 tokens) (Figure 7).
- Request C: draws 2 answers (C1, C2) from one 7-token prompt. This is parallel sampling (Figure 8).

Free blocks are taken in the order 7, 1, 3, 5, 2, 0, 4, 6, 8. That order was picked so the numbers match Figure 6 (7, 1, 3); in reality any free block will do.

## Step by step

Three rules.

1. **When writing a token's keys and values, if the last block is full, take a free block and write it in the block table.**
2. **If that block is shared (reference count above 1), copy it into a new block first and write there.**
3. **When a sequence finishes, lower each of its blocks' reference counts and return any block that reaches 0 to the free list.**

::: sketch
```json
{"caption": "Block tables tie logical blocks to scattered physical blocks; a shared block is split by copy-on-write", "kind": "frames", "width": 720, "height": 600, "frames": [{"title": "start", "add": [{"id": "th", "type": "text", "x": 24, "y": 70, "label": "block tables", "size": 20}, {"id": "ph", "type": "text", "x": 410, "y": 70, "label": "GPU physical blocks", "size": 20}, {"id": "lh0", "type": "text", "x": 70, "y": 100, "label": "logical 0", "size": 18}, {"id": "lh1", "type": "text", "x": 170, "y": 100, "label": "logical 1", "size": 18}, {"id": "lh2", "type": "text", "x": 270, "y": 100, "label": "logical 2", "size": 18}, {"id": "pn0", "type": "text", "x": 410, "y": 112, "label": "0", "size": 20}, {"id": "pn1", "type": "text", "x": 410, "y": 162, "label": "1", "size": 20}, {"id": "pn2", "type": "text", "x": 410, "y": 212, "label": "2", "size": 20}, {"id": "pn3", "type": "text", "x": 410, "y": 262, "label": "3", "size": 20}, {"id": "pn4", "type": "text", "x": 410, "y": 312, "label": "4", "size": 20}, {"id": "pn5", "type": "text", "x": 410, "y": 362, "label": "5", "size": 20}, {"id": "pn6", "type": "text", "x": 410, "y": 412, "label": "6", "size": 20}, {"id": "pn7", "type": "text", "x": 410, "y": 462, "label": "7", "size": 20}, {"id": "pn8", "type": "text", "x": 410, "y": 512, "label": "8", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 30, "label": "start: 9 empty physical blocks, 4 tokens per block", "tone": "red", "size": 20}, {"id": "c0_0", "type": "box", "x": 436, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c0_1", "type": "box", "x": 480, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c0_2", "type": "box", "x": 524, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c0_3", "type": "box", "x": 568, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c2_0", "type": "box", "x": 436, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c2_1", "type": "box", "x": 480, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c2_2", "type": "box", "x": 524, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c2_3", "type": "box", "x": 568, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c3_1", "type": "box", "x": 480, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c3_2", "type": "box", "x": 524, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c3_3", "type": "box", "x": 568, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c4_0", "type": "box", "x": 436, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c4_1", "type": "box", "x": 480, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c4_2", "type": "box", "x": 524, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c4_3", "type": "box", "x": 568, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c5_0", "type": "box", "x": 436, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c5_1", "type": "box", "x": 480, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c5_2", "type": "box", "x": 524, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c5_3", "type": "box", "x": 568, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c6_0", "type": "box", "x": 436, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c6_1", "type": "box", "x": 480, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c6_2", "type": "box", "x": 524, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c6_3", "type": "box", "x": 568, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c8_0", "type": "box", "x": 436, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "c8_1", "type": "box", "x": 480, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "c8_2", "type": "box", "x": 524, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "c8_3", "type": "box", "x": 568, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "free blocks: 7, 1, 3, 5, 2, 0, 4, 6, 8", "size": 19}], "note": "The GPU has 9 physical blocks (0 to 8), each holding keys and values for 4 tokens. There are no sequences yet, so the block tables are empty. Free blocks are taken in the order shown at the bottom.", "guess": {"ask": "How many blocks will A's 7-token prompt get?", "choices": ["1", "2", "7"], "answer": ["2"]}}, {"title": "A prefill", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A prefill: 7-token prompt", "tone": "red", "size": 20}, {"id": "slA", "type": "text", "x": 24, "y": 141, "label": "A", "size": 20}, {"id": "eA0", "type": "box", "x": 70, "y": 122, "w": 92, "h": 38, "label": "#7 · 4", "tone": "red", "size": 18}, {"id": "eA1", "type": "box", "x": 170, "y": 122, "w": 92, "h": 38, "label": "#1 · 3", "tone": "red", "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "free blocks: 3, 5, 2, 0, 4, 6, 8", "size": 19}], "note": "A's 7-token prompt needs 2 blocks. It takes **7 and 1** from the front of the free list and writes them in its block table. Logical 0 and 1 land in physical 7 and 1: ==being apart is fine==. Block 1 still has one empty slot.", "guess": {"ask": "Does writing the next token, 'fathers', need a new block?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "A decode 1", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A decode 1: 'fathers'", "tone": "red", "size": 20}, {"id": "eA0", "type": "box", "x": 70, "y": 122, "w": 92, "h": 38, "label": "#7 · 4", "size": 18}, {"id": "eA1", "type": "box", "x": 170, "y": 122, "w": 92, "h": 38, "label": "#1 · 4", "tone": "red", "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}], "note": "'fathers' goes into block 1's empty slot. **No new block is taken.** In the block table only the slot count changes, from 3 to 4.", "guess": {"ask": "Which physical block will 'brought' go into?", "choices": ["#1", "#3", "#5"], "answer": ["#3"]}}, {"title": "A decode 2", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A decode 2: 'brought'", "tone": "red", "size": 20}, {"id": "eA1", "type": "box", "x": 170, "y": 122, "w": 92, "h": 38, "label": "#1 · 4", "size": 18}, {"id": "eA2", "type": "box", "x": 270, "y": 122, "w": 92, "h": 38, "label": "#3 · 1", "tone": "red", "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "free blocks: 5, 2, 0, 4, 6, 8", "size": 19}], "note": "Block 1 is full, so 'brought' gets a new block: **#3**, the front of the free list. A is scattered across physical 7, 1 and 3, but the block table remembers the order."}, {"title": "B prefill", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "B prefill: 6 tokens", "tone": "red", "size": 20}, {"id": "eA2", "type": "box", "x": 270, "y": 122, "w": 92, "h": 38, "label": "#3 · 1", "size": 18}, {"id": "slB", "type": "text", "x": 24, "y": 191, "label": "B", "size": 20}, {"id": "eB0", "type": "box", "x": 70, "y": 172, "w": 92, "h": 38, "label": "#5 · 4", "tone": "red", "size": 18}, {"id": "eB1", "type": "box", "x": 170, "y": 172, "w": 92, "h": 38, "label": "#2 · 2", "tone": "red", "size": 18}, {"id": "c2_0", "type": "box", "x": 436, "y": 192, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c2_1", "type": "box", "x": 480, "y": 192, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c5_0", "type": "box", "x": 436, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c5_1", "type": "box", "x": 480, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c5_2", "type": "box", "x": 524, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c5_3", "type": "box", "x": 568, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "free blocks: 0, 4, 6, 8", "size": 19}], "note": "A new request B shares the same pool. It has 6 tokens, so it gets 2 blocks (#5 with 4 slots, #2 with 2). A's and B's blocks are mixed together, and that doesn't matter."}, {"title": "C shares", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "C prefill 7 tokens → 2 answers (C1, C2) share it", "tone": "red", "size": 20}, {"id": "eB0", "type": "box", "x": 70, "y": 172, "w": 92, "h": 38, "label": "#5 · 4", "size": 18}, {"id": "eB1", "type": "box", "x": 170, "y": 172, "w": 92, "h": 38, "label": "#2 · 2", "size": 18}, {"id": "slC1", "type": "text", "x": 24, "y": 241, "label": "C1", "size": 20}, {"id": "eC10", "type": "box", "x": 70, "y": 222, "w": 92, "h": 38, "label": "#0 · 4", "tone": "red", "size": 18}, {"id": "eC11", "type": "box", "x": 170, "y": 222, "w": 92, "h": 38, "label": "#4 · 3", "tone": "red", "size": 18}, {"id": "slC2", "type": "text", "x": 24, "y": 291, "label": "C2", "size": 20}, {"id": "eC20", "type": "box", "x": 70, "y": 272, "w": 92, "h": 38, "label": "#0 · 4", "tone": "red", "size": 18}, {"id": "eC21", "type": "box", "x": 170, "y": 272, "w": 92, "h": 38, "label": "#4 · 3", "tone": "red", "size": 18}, {"id": "c0_0", "type": "box", "x": 436, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c0_1", "type": "box", "x": 480, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c0_2", "type": "box", "x": 524, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c0_3", "type": "box", "x": 568, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rf0", "type": "text", "x": 620, "y": 112, "label": "×2", "tone": "blue", "size": 20}, {"id": "c2_0", "type": "box", "x": 436, "y": 192, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c2_1", "type": "box", "x": 480, "y": 192, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c4_0", "type": "box", "x": 436, "y": 292, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c4_1", "type": "box", "x": 480, "y": 292, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c4_2", "type": "box", "x": 524, "y": 292, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rf4", "type": "text", "x": 620, "y": 312, "label": "×2", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 436, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c5_1", "type": "box", "x": 480, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c5_2", "type": "box", "x": 524, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c5_3", "type": "box", "x": 568, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "free blocks: 6, 8", "size": 19}], "note": "C draws 2 answers from the same prompt. The prompt's keys and values are computed **once** and put in blocks 0 and 4, and C1's and C2's block tables point at the same physical blocks. The blue ==×2== is the reference count.", "guess": {"ask": "What happens when C1 tries to write into shared block 4?", "choices": ["it just writes", "copy, then write"], "answer": ["copy, then write"]}}, {"title": "copy-on-write", "remove": ["rf4"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "C1 and C2 each write a first token", "tone": "red", "size": 20}, {"id": "eC10", "type": "box", "x": 70, "y": 222, "w": 92, "h": 38, "label": "#0 · 4", "size": 18}, {"id": "eC11", "type": "box", "x": 170, "y": 222, "w": 92, "h": 38, "label": "#6 · 4", "tone": "red", "size": 18}, {"id": "eC20", "type": "box", "x": 70, "y": 272, "w": 92, "h": 38, "label": "#0 · 4", "size": 18}, {"id": "eC21", "type": "box", "x": 170, "y": 272, "w": 92, "h": 38, "label": "#4 · 4", "tone": "red", "size": 18}, {"id": "c0_0", "type": "box", "x": 436, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c0_1", "type": "box", "x": 480, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c0_2", "type": "box", "x": 524, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c0_3", "type": "box", "x": 568, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_0", "type": "box", "x": 436, "y": 292, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_1", "type": "box", "x": 480, "y": 292, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_2", "type": "box", "x": 524, "y": 292, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_3", "type": "box", "x": 568, "y": 292, "w": 40, "h": 40, "label": "C2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_0", "type": "box", "x": 436, "y": 392, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_1", "type": "box", "x": 480, "y": 392, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_2", "type": "box", "x": 524, "y": 392, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_3", "type": "box", "x": 568, "y": 392, "w": 40, "h": 40, "label": "C1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "cow", "type": "arrow", "x": 644, "y": 312, "x2": 644, "y2": 396, "tone": "red"}, {"id": "cowt", "type": "text", "x": 654, "y": 362, "label": "copy", "tone": "red", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "free blocks: 8", "size": 19}], "note": "When C1 tries to write into block 4 (count 2), **copy-on-write** kicks in: block 4's contents are copied into new block 6, and C1 writes there. Block 4's count drops to 1, so C2 writes straight in without copying. Block 0 is still shared.", "guess": {"ask": "After A finishes, how many free blocks?", "choices": ["1", "3", "4"], "answer": ["4"]}}, {"title": "A finishes", "remove": ["slA", "eA0", "eA1", "eA2", "cow", "cowt"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A finishes: blocks returned", "tone": "red", "size": 20}, {"id": "eC11", "type": "box", "x": 170, "y": 222, "w": 92, "h": 38, "label": "#6 · 4", "size": 18}, {"id": "eC21", "type": "box", "x": 170, "y": 272, "w": 92, "h": 38, "label": "#4 · 4", "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c4_3", "type": "box", "x": 568, "y": 292, "w": 40, "h": 40, "label": "C2", "size": 18}, {"id": "c6_0", "type": "box", "x": 436, "y": 392, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c6_1", "type": "box", "x": 480, "y": 392, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c6_2", "type": "box", "x": 524, "y": 392, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c6_3", "type": "box", "x": 568, "y": 392, "w": 40, "h": 40, "label": "C1", "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "free blocks: 8, 7, 1, 3", "size": 19}, {"id": "sum1", "type": "text", "x": 24, "y": 370, "label": "slots filled 18 / held 20", "tone": "blue", "size": 20}, {"id": "sum2", "type": "text", "x": 24, "y": 410, "label": "waste: only empty slots in last blocks", "size": 18}], "note": "A finishes, so blocks 7, 1 and 3 drop to a count of 0 and go back to the end of the free list. Now 5 physical blocks (20 slots) hold ==18 filled slots==. The only waste is the empty slots in last blocks."}]}
```
:::

In the block tables on the left, "#7 · 4" means "this logical block lives in physical block 7, with 4 slots filled". The letter in each slot on the right is the sequence that wrote keys and values there (C is the prompt that C1 and C2 share). Red marks what changed this step; the blue ×2 is a reference count.

Let's run the same process with a block manager in code.

```python
B = 4                                     # block size: 4 tokens per block
free = [7, 1, 3, 5, 2, 0, 4, 6, 8]        # 9 physical blocks, ordered so the numbers match Figure 6
ref = {}                                  # physical block -> reference count
tables = {}                               # sequence -> block table [[physical block, slots filled], ...]

def alloc():
    b = free.pop(0); ref[b] = 1; return b

def append(seq, n=1):
    """Write the K, V of n tokens at the end of a sequence."""
    t = tables.setdefault(seq, [])
    for _ in range(n):
        if not t or t[-1][1] == B:            # last block full: take a new block
            t.append([alloc(), 0])
        last = t[-1]
        if ref[last[0]] > 1:                  # writing to a shared block: copy-on-write
            ref[last[0]] -= 1
            new = alloc()
            print(f"  copy-on-write: copy block {last[0]} into new block {new}")
            last[0] = new
        last[1] += 1

def fork(src, dst):                        # don't copy blocks, just raise reference counts
    tables[dst] = [list(e) for e in tables[src]]
    for b, _ in tables[dst]:
        ref[b] += 1

def finish(seq):
    for b, _ in tables.pop(seq):
        ref[b] -= 1
        if ref[b] == 0:
            del ref[b]; free.append(b)

def show(title):
    print(title)
    for s, t in tables.items():
        print(f"  {s}: {t}")
    print(f"  ref counts {dict(sorted(ref.items()))} / free blocks {free}")

show("1. start")
append("A", 7); show("2. A prefill: 7-token prompt")
append("A", 1); show("3. A decode 1: 'fathers'")
append("A", 1); show("4. A decode 2: 'brought'")
append("B", 6); show("5. B prefill: 6 tokens")
append("C1", 7); fork("C1", "C2"); show("6. C prefill 7 tokens, 2 samples share it")
append("C1", 1); append("C2", 1); show("7. C1 and C2 each write their first token")
finish("A"); show("8. A finishes: blocks returned")

phys = {}
for t in tables.values():
    for b, c in t:
        phys[b] = max(phys.get(b, 0), c)
print(f"slots filled {sum(phys.values())} / slots held {len(phys) * B}")
MAX_LEN, POOL = 16, 9 * B
print(f"reserve up front: {len(tables)} sequences x {MAX_LEN} slots = {len(tables) * MAX_LEN} needed, pool has {POOL} -> only {POOL // MAX_LEN} fit")
```

Output

```text
1. start
  ref counts {} / free blocks [7, 1, 3, 5, 2, 0, 4, 6, 8]
2. A prefill: 7-token prompt
  A: [[7, 4], [1, 3]]
  ref counts {1: 1, 7: 1} / free blocks [3, 5, 2, 0, 4, 6, 8]
3. A decode 1: 'fathers'
  A: [[7, 4], [1, 4]]
  ref counts {1: 1, 7: 1} / free blocks [3, 5, 2, 0, 4, 6, 8]
4. A decode 2: 'brought'
  A: [[7, 4], [1, 4], [3, 1]]
  ref counts {1: 1, 3: 1, 7: 1} / free blocks [5, 2, 0, 4, 6, 8]
5. B prefill: 6 tokens
  A: [[7, 4], [1, 4], [3, 1]]
  B: [[5, 4], [2, 2]]
  ref counts {1: 1, 2: 1, 3: 1, 5: 1, 7: 1} / free blocks [0, 4, 6, 8]
6. C prefill 7 tokens, 2 samples share it
  A: [[7, 4], [1, 4], [3, 1]]
  B: [[5, 4], [2, 2]]
  C1: [[0, 4], [4, 3]]
  C2: [[0, 4], [4, 3]]
  ref counts {0: 2, 1: 1, 2: 1, 3: 1, 4: 2, 5: 1, 7: 1} / free blocks [6, 8]
  copy-on-write: copy block 4 into new block 6
7. C1 and C2 each write their first token
  A: [[7, 4], [1, 4], [3, 1]]
  B: [[5, 4], [2, 2]]
  C1: [[0, 4], [6, 4]]
  C2: [[0, 4], [4, 4]]
  ref counts {0: 2, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1} / free blocks [8]
8. A finishes: blocks returned
  B: [[5, 4], [2, 2]]
  C1: [[0, 4], [6, 4]]
  C2: [[0, 4], [4, 4]]
  ref counts {0: 2, 2: 1, 4: 1, 5: 1, 6: 1} / free blocks [8, 7, 1, 3]
slots filled 18 / slots held 20
reserve up front: 3 sequences x 16 slots = 48 needed, pool has 36 -> only 2 fit
```

The last line is the comparison. If every sequence reserved a contiguous 16 slots (its maximum length) up front, the same 36-slot pool would hold only 2 sequences, and C1 and C2 would each need their own copy of the prompt.

## Why it works

1. **When all blocks are the same size**, any free block fits any sequence. So there is no external fragmentation (§1).
2. **Taking one block at a time, when needed**, means nothing is reserved ahead. The only waste is the empty slots in each sequence's last block. §4.3 puts it as limiting a request's waste to within one block.
3. Blocks can be scattered because **the block table remembers the logical order**. Attention scores can be computed per block and combined (§4.1, Eq. 4), so the kernel just follows the block table and reads block by block.
4. Because the block table is **a layer of indirection**, two sequences can point at the same physical block, and reference counts plus copy-on-write make the sharing safe. §4.4 says the model and kernel only see each sequence's list of physical block numbers, so they don't need to know how sharing works.
5. The memory saved lets more requests fit into one batch, and that becomes throughput. In §6.2, serving OPT-13B with requests based on ShareGPT (a collection of ChatGPT conversations shared by users), vLLM handled 2.2× more requests at once than Orca (Oracle) and 4.3× more than Orca (Max). Both baselines are Orca variants the paper implemented itself: Oracle assumes it knows the real output lengths in advance (an upper bound), and Max always reserves up to the maximum length of 2048 (§6.1).

::: why
"Same-size blocks" deal with external fragmentation, "allocate when needed" with reservation and internal fragmentation, and "the block table" with scattering and sharing. Each device removes one kind of waste.
:::

## Where it breaks

- **The block-size tug-of-war (§7.2)**: too small and the GPU's parallelism isn't fully used; too large and internal fragmentation grows and sharing becomes less likely. On ShareGPT, 16 to 128 worked well; on Alpaca, a dataset of short instructions, 16 and 32 did. The paper set the default to 16.
- **The cost of indirection (§7.1)**: going through block tables and handling sequences of different lengths made the attention kernel's latency 20–26% higher than FasterTransformer (an NVIDIA inference engine tuned for latency). The paper considers this small overall, since it affects only the attention operation.
- **When blocks run out (§4.5)**: requests are served first-come-first-serve (FCFS), and the latest arrival is preempted first. A sequence's blocks are evicted all together or not at all (all-or-nothing). Sequences that share blocks, like beam-search candidates, are handled together as one group. To bring a request back, the blocks moved to the CPU are fetched back (swapping), or they are recomputed. In §7.3, swapping did worse with small blocks, because it meant many small transfers.
- **Not a fit for every GPU workload (§8)**: for training with fixed tensor shapes, or serving that is limited by computation, the indirection may only add overhead.
- **How much sharing saves (§6.3)**: on Alpaca, parallel sampling saved 6.1%–9.8% of memory and beam search 37.6%–55.2%.

**vLLM today (per its docs on 2026-12-21).** The Paged Attention design page in the docs is marked as a historical document based on the original paper that doesn't describe today's code. Today the attention backends handle paging using block tables built by the scheduler's KV cache manager. Automatic prefix caching hashes each block from "the parent block's hash + the tokens in the block + extra information (such as a LoRA ID)", and caches **only full blocks**. Blocks with a reference count of 0 sit in a free block queue (a doubly linked list), and the least recently used are evicted first. In V1 the default preemption mode is recomputation (RECOMPUTE), not swapping. Details change from version to version, so check the docs again.

## Compared with

:::: compare
::: col
**Operating system virtual memory**

- Page (fixed size)
- Byte
- Process
- Page table: virtual address → physical address
- Copy-on-write after a process is duplicated (fork)
- When short, swap to disk
:::
::: col
**PagedAttention**

- KV block (a few tokens)
- Token
- Request (sequence)
- Block table: logical block → physical block, plus slots filled
- Copy-on-write in parallel sampling and beam search
- When short, swap to CPU or recompute
:::
::::

What's the same: a fixed-size unit plus one table turns scattered memory into memory that looks contiguous (§4.2). Two things differ.

- An operating system can't recompute a page it dropped. vLLM can recompute keys and values from the prompt and the tokens already made.
- All of a sequence's blocks are read together every step. So instead of picking pages to evict one at a time like an operating system, vLLM evicts a whole sequence at once (§8).

## Check yourself

::: check
Of the three kinds of waste in reserving contiguous memory up front, which one do "same-size blocks" remove, and which do "allocate when needed" reduce?

Same-size blocks remove external fragmentation. Allocating when needed reduces reservation and internal fragmentation, limiting what's left to the empty slots in the last block.
:::

::: check
In the picture's "copy-on-write" step, C2 wrote straight into block 4 without copying. Why?

C1 did its copy-on-write first, which lowered block 4's reference count from 2 to 1. With a count of 1, the block belongs to C2 alone, so it can write directly.
:::

::: check
Without looking, rewrite the two if statements in the `append` function. What does each one check?

The first checks whether there's no last block or it's full (then allocate a new block); the second checks whether the last block's reference count is above 1 (then copy-on-write into a new block).
:::
