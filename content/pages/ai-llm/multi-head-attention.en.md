---
{
  "title": "Multi-head attention",
  "summary": "Run several small attentions side by side with different weights and concatenate their outputs, so one token can follow several relationships at once."
}
---
## Why bother?

"ate" needs to know **both** who ate and what was eaten. Can one row of weights look at two places?

One set of self-attention weights (one W_Q, W_K, W_V) gives each token one row of weights and **averages** the values in those proportions. The weights always sum to 1, so looking at two places means splitting roughly half and half, and the two pieces of information get blended into one average.

The paper's §3.2.2 puts it this way: multi-head attention lets the model jointly attend to information from different representation subspaces at different positions; with a single head, averaging inhibits this. So instead of one attention of size d_model, it runs **h small attentions**, each with its own weights, and concatenates the results. The paper uses h = 8, d_model = 512, and d_k = d_v = 512 ÷ 8 = 64 per head.

## Names first

- **Multi-head attention**: a layer that runs several scaled dot-product attentions side by side, concatenates their outputs and mixes them with one matrix.
- **Head**: one attention with its own W_Q, W_K, W_V. In the paper's notation, head_i = Attention(Q·W_i^Q, K·W_i^K, V·W_i^V); the subscript i means the i-th head.
- **Number of heads (h)**: how many heads run side by side.
- **d_model**: the length of the vector that represents one token inside the model. 512 in the paper's base model.
- **Projection**: moving a d_model-long vector to a shorter d_k-long one with a matrix product. W_i^Q has shape d_model × d_k.
- **Subspace**: the handful of directions a projection picks out. Each head looks at a different side of the input.
- **Concatenation (Concat)**: placing the heads' outputs (d_v numbers each) side by side to make h × d_v numbers.
- **Output projection W_O**: a learned matrix that mixes the concatenated result (h·d_v numbers) back into d_model numbers. As a formula, MultiHead = Concat(head_1, …, head_h)·W_O.

Think of several editors reading one sentence. One tracks the subject, another the object; they write their notes in separate columns of one sheet, and the chief editor (W_O) tidies the sheet up. Real heads are not guaranteed to split their roles this neatly, though (more below).

## Where we start

The same input X as on the self-attention page: 3 tokens × d_model = 4 numbers, in the Korean word order cat, fish, ate. With 2 heads, d_k = d_v = 4 ÷ 2 = **2**, and scores are divided by √2 ≈ 1.414. The weights are 0s and 1s chosen so you can follow by hand (they aren't learned).

| X | Vector |
|---|---|
| cat | [1, 0, 1, 0] |
| fish | [0, 1, 0, 1] |
| ate | [1, 1, 0, 0] |

| Matrix (4×2, row by row) | Head 1 | Head 2 |
|---|---|---|
| W_Q | `[0,1] [1,1] [1,0] [0,0]` | `[1,1] [0,0] [0,0] [1,0]` |
| W_K | `[0,1] [1,0] [0,0] [0,0]` | `[0,0] [1,0] [0,1] [1,0]` |
| W_V | `[1,0] [0,0] [1,1] [0,1]` | `[0,0] [0,1] [1,0] [1,0]` |

The output projection W_O (4×4, row by row) is `[1,0,0,0] [0,1,1,0] [0,0,1,0] [1,0,0,1]`.

Projecting X in each head gives Q, K and V of shape 3 × 2.

| Token | Head 1: Q / K / V | Head 2: Q / K / V |
|---|---|---|
| cat | [1, 1] / [0, 1] / [2, 1] | [1, 1] / [0, 1] / [1, 0] |
| fish | [1, 1] / [1, 0] / [0, 1] | [1, 0] / [2, 0] / [1, 1] |
| ate | [1, 2] / [1, 1] / [1, 0] | [1, 1] / [1, 0] / [0, 1] |

## Step by step

Four steps. **Project in each head → run attention in each head separately → concatenate the outputs → multiply by W_O.**

::: sketch
```json
{"caption": "Two heads look at different places; their outputs are concatenated and mixed by W_O", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "input X", "add": [{"id": "st0", "type": "box", "x": 20, "y": 62, "w": 104, "h": 44, "size": 18, "label": "X  3 × 4", "tone": "red"}, {"id": "st1", "type": "box", "x": 166, "y": 22, "w": 184, "h": 40, "size": 18, "label": "head 1 (d_k = 2)"}, {"id": "st2", "type": "box", "x": 166, "y": 100, "w": 184, "h": 40, "size": 18, "label": "head 2 (d_k = 2)"}, {"id": "st3", "type": "box", "x": 396, "y": 62, "w": 150, "h": 44, "size": 18, "label": "concatenate"}, {"id": "st4", "type": "box", "x": 590, "y": 62, "w": 110, "h": 44, "size": 18, "label": "× W_O"}, {"id": "sa01", "type": "arrow", "x": 126, "y": 84, "x2": 163, "y2": 42, "tone": "mute"}, {"id": "sa02", "type": "arrow", "x": 126, "y": 84, "x2": 163, "y2": 120, "tone": "mute"}, {"id": "sa13", "type": "arrow", "x": 352, "y": 42, "x2": 393, "y2": 84, "tone": "mute"}, {"id": "sa23", "type": "arrow", "x": 352, "y": 120, "x2": 393, "y2": 84, "tone": "mute"}, {"id": "sa34", "type": "arrow", "x": 548, "y": 84, "x2": 587, "y2": 84, "tone": "mute"}, {"id": "bh", "type": "text", "x": 20, "y": 182, "label": "input X (3 tokens × d_model of 4)", "size": 18, "tone": "mute"}, {"id": "rl0", "type": "text", "x": 20, "y": 238, "label": "cat", "size": 18}, {"id": "c00", "type": "box", "x": 110, "y": 216, "w": 96, "h": 44, "size": 20, "label": "1"}, {"id": "c01", "type": "box", "x": 210, "y": 216, "w": 96, "h": 44, "size": 20, "label": "0"}, {"id": "c02", "type": "box", "x": 310, "y": 216, "w": 96, "h": 44, "size": 20, "label": "1"}, {"id": "c03", "type": "box", "x": 410, "y": 216, "w": 96, "h": 44, "size": 20, "label": "0"}, {"id": "rl1", "type": "text", "x": 20, "y": 292, "label": "fish", "size": 18}, {"id": "c10", "type": "box", "x": 110, "y": 270, "w": 96, "h": 44, "size": 20, "label": "0"}, {"id": "c11", "type": "box", "x": 210, "y": 270, "w": 96, "h": 44, "size": 20, "label": "1"}, {"id": "c12", "type": "box", "x": 310, "y": 270, "w": 96, "h": 44, "size": 20, "label": "0"}, {"id": "c13", "type": "box", "x": 410, "y": 270, "w": 96, "h": 44, "size": 20, "label": "1"}, {"id": "rl2", "type": "text", "x": 20, "y": 346, "label": "ate", "size": 18}, {"id": "c20", "type": "box", "x": 110, "y": 324, "w": 96, "h": 44, "size": 20, "label": "1"}, {"id": "c21", "type": "box", "x": 210, "y": 324, "w": 96, "h": 44, "size": 20, "label": "1"}, {"id": "c22", "type": "box", "x": 310, "y": 324, "w": 96, "h": 44, "size": 20, "label": "0"}, {"id": "c23", "type": "box", "x": 410, "y": 324, "w": 96, "h": 44, "size": 20, "label": "0"}], "note": "The input X is 3 tokens × 4 numbers. Both heads receive **the same X**, but each uses its own weights to make 2-number Q, K and V. So each head's d_k is ==4 ÷ 2 = 2==.", "guess": {"ask": "What d_k does each head use?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "head 1", "remove": ["bh", "c00", "c01", "c02", "c03", "c10", "c11", "c12", "c13", "c20", "c21", "c22", "c23"], "add": [{"id": "st0", "type": "box", "x": 20, "y": 62, "w": 104, "h": 44, "size": 18, "label": "X  3 × 4"}, {"id": "st1", "type": "box", "x": 166, "y": 22, "w": 184, "h": 40, "size": 18, "label": "head 1 (d_k = 2)", "tone": "red"}, {"id": "rl0", "type": "text", "x": 20, "y": 253, "label": "cat", "size": 18}, {"id": "rl1", "type": "text", "x": 20, "y": 305, "label": "fish", "size": 18}, {"id": "rl2", "type": "text", "x": 20, "y": 357, "label": "ate", "size": 18}, {"id": "gt0", "type": "text", "x": 110, "y": 176, "label": "head 1 weights", "size": 18, "tone": "mute"}, {"id": "gh00", "type": "box", "x": 110, "y": 196, "w": 90, "h": 30, "size": 18, "label": "cat", "tone": "mute"}, {"id": "gh01", "type": "box", "x": 200, "y": 196, "w": 90, "h": 30, "size": 18, "label": "fish", "tone": "mute"}, {"id": "gh02", "type": "box", "x": 290, "y": 196, "w": 90, "h": 30, "size": 18, "label": "ate", "tone": "mute"}, {"id": "g000", "type": "box", "x": 110, "y": 230, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b000", "type": "box", "x": 118, "y": 265, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g001", "type": "box", "x": 200, "y": 230, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b001", "type": "box", "x": 208, "y": 265, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g002", "type": "box", "x": 290, "y": 230, "w": 90, "h": 46, "size": 20, "label": "0.503"}, {"id": "b002", "type": "box", "x": 298, "y": 265, "w": 37.3, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g010", "type": "box", "x": 110, "y": 282, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b010", "type": "box", "x": 118, "y": 317, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g011", "type": "box", "x": 200, "y": 282, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b011", "type": "box", "x": 208, "y": 317, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g012", "type": "box", "x": 290, "y": 282, "w": 90, "h": 46, "size": 20, "label": "0.503"}, {"id": "b012", "type": "box", "x": 298, "y": 317, "w": 37.3, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g020", "type": "box", "x": 110, "y": 334, "w": 90, "h": 46, "size": 20, "label": "0.284"}, {"id": "b020", "type": "box", "x": 118, "y": 369, "w": 21.0, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g021", "type": "box", "x": 200, "y": 334, "w": 90, "h": 46, "size": 20, "label": "0.14"}, {"id": "b021", "type": "box", "x": 208, "y": 369, "w": 10.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g022", "type": "box", "x": 290, "y": 334, "w": 90, "h": 46, "size": 20, "label": "0.576"}, {"id": "b022", "type": "box", "x": 298, "y": 369, "w": 42.6, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "z0", "type": "text", "x": 110, "y": 404, "label": "Z(ate) = [1.144, 0.424]", "size": 18}], "note": "Head 1 divides its scores (S = [[1, 1, 2], [1, 1, 2], [2, 1, 3]]) by √2 and softmaxes each row. All three tokens look most at **ate**. The row ate gives itself the biggest share (==0.576==).", "guess": {"ask": "In head 2, where does ate look most?", "choices": ["cat", "fish", "ate"], "answer": ["fish"]}}, {"title": "head 2", "add": [{"id": "st1", "type": "box", "x": 166, "y": 22, "w": 184, "h": 40, "size": 18, "label": "head 1 (d_k = 2)", "tone": "blue"}, {"id": "st2", "type": "box", "x": 166, "y": 100, "w": 184, "h": 40, "size": 18, "label": "head 2 (d_k = 2)", "tone": "red"}, {"id": "g022", "type": "box", "x": 290, "y": 334, "w": 90, "h": 46, "size": 20, "label": "0.576", "tone": "red"}, {"id": "b022", "type": "box", "x": 298, "y": 369, "w": 42.6, "h": 6, "size": 18, "tone": "red", "fill": "solid"}, {"id": "z0", "type": "text", "x": 110, "y": 404, "label": "Z(ate) = [1.144, 0.424]", "size": 18, "tone": "red"}, {"id": "gt1", "type": "text", "x": 420, "y": 176, "label": "head 2 weights", "size": 18, "tone": "mute"}, {"id": "gh10", "type": "box", "x": 420, "y": 196, "w": 90, "h": 30, "size": 18, "label": "cat", "tone": "mute"}, {"id": "gh11", "type": "box", "x": 510, "y": 196, "w": 90, "h": 30, "size": 18, "label": "fish", "tone": "mute"}, {"id": "gh12", "type": "box", "x": 600, "y": 196, "w": 90, "h": 30, "size": 18, "label": "ate", "tone": "mute"}, {"id": "g100", "type": "box", "x": 420, "y": 230, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b100", "type": "box", "x": 428, "y": 265, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g101", "type": "box", "x": 510, "y": 230, "w": 90, "h": 46, "size": 20, "label": "0.503"}, {"id": "b101", "type": "box", "x": 518, "y": 265, "w": 37.3, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g102", "type": "box", "x": 600, "y": 230, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b102", "type": "box", "x": 608, "y": 265, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g110", "type": "box", "x": 420, "y": 282, "w": 90, "h": 46, "size": 20, "label": "0.14"}, {"id": "b110", "type": "box", "x": 428, "y": 317, "w": 10.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g111", "type": "box", "x": 510, "y": 282, "w": 90, "h": 46, "size": 20, "label": "0.576"}, {"id": "b111", "type": "box", "x": 518, "y": 317, "w": 42.6, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g112", "type": "box", "x": 600, "y": 282, "w": 90, "h": 46, "size": 20, "label": "0.284"}, {"id": "b112", "type": "box", "x": 608, "y": 317, "w": 21.0, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g120", "type": "box", "x": 420, "y": 334, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b120", "type": "box", "x": 428, "y": 369, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g121", "type": "box", "x": 510, "y": 334, "w": 90, "h": 46, "size": 20, "label": "0.503", "tone": "red"}, {"id": "b121", "type": "box", "x": 518, "y": 369, "w": 37.3, "h": 6, "size": 18, "tone": "red", "fill": "solid"}, {"id": "g122", "type": "box", "x": 600, "y": 334, "w": 90, "h": 46, "size": 20, "label": "0.248"}, {"id": "b122", "type": "box", "x": 608, "y": 369, "w": 18.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "z1", "type": "text", "x": 420, "y": 404, "label": "Z(ate) = [0.752, 0.752]", "size": 18, "tone": "red"}], "note": "Head 2 has different weights, so it looks elsewhere. The row ate gives **fish** the biggest share (==0.503==). The same token looks most at ate in head 1 and at fish in head 2.", "guess": {"ask": "Concatenate both heads' outputs. How many numbers per row?", "choices": ["2", "4", "8"], "answer": ["4"]}}, {"title": "concatenate", "remove": ["gt0", "gh00", "gh01", "gh02", "g000", "b000", "g001", "b001", "g002", "b002", "g010", "b010", "g011", "b011", "g012", "b012", "g020", "b020", "g021", "b021", "g022", "b022", "z0", "gt1", "gh10", "gh11", "gh12", "g100", "b100", "g101", "b101", "g102", "b102", "g110", "b110", "g111", "b111", "g112", "b112", "g120", "b120", "g121", "b121", "g122", "b122", "z1"], "add": [{"id": "st0", "type": "box", "x": 20, "y": 62, "w": 104, "h": 44, "size": 18, "label": "X  3 × 4", "tone": "blue"}, {"id": "st2", "type": "box", "x": 166, "y": 100, "w": 184, "h": 40, "size": 18, "label": "head 2 (d_k = 2)", "tone": "blue"}, {"id": "st3", "type": "box", "x": 396, "y": 62, "w": 150, "h": 44, "size": 18, "label": "concatenate", "tone": "red"}, {"id": "bh", "type": "text", "x": 20, "y": 182, "label": "concatenated: [head 1 | head 2], two numbers each", "size": 18, "tone": "mute"}, {"id": "rl0", "type": "text", "x": 20, "y": 238, "label": "cat", "size": 18}, {"id": "c00", "type": "box", "x": 110, "y": 216, "w": 96, "h": 44, "size": 20, "label": "1.0", "tone": "blue", "fill": "hachure"}, {"id": "c01", "type": "box", "x": 210, "y": 216, "w": 96, "h": 44, "size": 20, "label": "0.497", "tone": "blue", "fill": "hachure"}, {"id": "c02", "type": "box", "x": 310, "y": 216, "w": 96, "h": 44, "size": 20, "label": "0.752", "tone": "red", "fill": "hachure"}, {"id": "c03", "type": "box", "x": 410, "y": 216, "w": 96, "h": 44, "size": 20, "label": "0.752", "tone": "red", "fill": "hachure"}, {"id": "rl1", "type": "text", "x": 20, "y": 292, "label": "fish", "size": 18}, {"id": "c10", "type": "box", "x": 110, "y": 270, "w": 96, "h": 44, "size": 20, "label": "1.0", "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 210, "y": 270, "w": 96, "h": 44, "size": 20, "label": "0.497", "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 310, "y": 270, "w": 96, "h": 44, "size": 20, "label": "0.716", "tone": "red", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 410, "y": 270, "w": 96, "h": 44, "size": 20, "label": "0.86", "tone": "red", "fill": "hachure"}, {"id": "rl2", "type": "text", "x": 20, "y": 346, "label": "ate", "size": 18}, {"id": "c20", "type": "box", "x": 110, "y": 324, "w": 96, "h": 44, "size": 20, "label": "1.144", "tone": "blue", "fill": "hachure"}, {"id": "c21", "type": "box", "x": 210, "y": 324, "w": 96, "h": 44, "size": 20, "label": "0.424", "tone": "blue", "fill": "hachure"}, {"id": "c22", "type": "box", "x": 310, "y": 324, "w": 96, "h": 44, "size": 20, "label": "0.752", "tone": "red", "fill": "hachure"}, {"id": "c23", "type": "box", "x": 410, "y": 324, "w": 96, "h": 44, "size": 20, "label": "0.752", "tone": "red", "fill": "hachure"}], "note": "Put the two heads' outputs (2 numbers each) side by side, row by row. The first two (blue) come from head 1, the last two (red) from head 2. ==No averaging: each head keeps its own slots.==", "guess": {"ask": "What shape is the output after × W_O?", "choices": ["3 × 2", "3 × 4", "3 × 8"], "answer": ["3 × 4"]}}, {"title": "× W_O", "add": [{"id": "st3", "type": "box", "x": 396, "y": 62, "w": 150, "h": 44, "size": 18, "label": "concatenate", "tone": "blue"}, {"id": "st4", "type": "box", "x": 590, "y": 62, "w": 110, "h": 44, "size": 18, "label": "× W_O", "tone": "red"}, {"id": "bh", "type": "text", "x": 20, "y": 182, "label": "output = concatenated × W_O (3 × 4)", "size": 18, "tone": "mute"}, {"id": "c00", "type": "box", "x": 110, "y": 216, "w": 96, "h": 44, "size": 20, "label": "1.752"}, {"id": "c01", "type": "box", "x": 210, "y": 216, "w": 96, "h": 44, "size": 20, "label": "0.497"}, {"id": "c02", "type": "box", "x": 310, "y": 216, "w": 96, "h": 44, "size": 20, "label": "1.248"}, {"id": "c03", "type": "box", "x": 410, "y": 216, "w": 96, "h": 44, "size": 20, "label": "0.752"}, {"id": "c10", "type": "box", "x": 110, "y": 270, "w": 96, "h": 44, "size": 20, "label": "1.86"}, {"id": "c11", "type": "box", "x": 210, "y": 270, "w": 96, "h": 44, "size": 20, "label": "0.497"}, {"id": "c12", "type": "box", "x": 310, "y": 270, "w": 96, "h": 44, "size": 20, "label": "1.213"}, {"id": "c13", "type": "box", "x": 410, "y": 270, "w": 96, "h": 44, "size": 20, "label": "0.86"}, {"id": "c20", "type": "box", "x": 110, "y": 324, "w": 96, "h": 44, "size": 20, "label": "1.896", "tone": "red"}, {"id": "c21", "type": "box", "x": 210, "y": 324, "w": 96, "h": 44, "size": 20, "label": "0.424", "tone": "red"}, {"id": "c22", "type": "box", "x": 310, "y": 324, "w": 96, "h": 44, "size": 20, "label": "1.176", "tone": "red"}, {"id": "c23", "type": "box", "x": 410, "y": 324, "w": 96, "h": 44, "size": 20, "label": "0.752", "tone": "red"}], "note": "Finally multiply by W_O, which mixes the heads' slots and brings each row back to d_model = 4. The row ate is **[1.896, 0.424, 1.176, 0.752]**. Same shape as X (==3 × 4==), so the residual connection can add it to X.", "guess": {"ask": "Projection parameters, compared with one 4 × 4 head?", "choices": ["the same", "twice", "half"], "answer": ["the same"]}}, {"title": "compare the cost", "remove": ["rl0", "c00", "c01", "c02", "c03", "rl1", "c10", "c11", "c12", "c13", "rl2", "c20", "c21", "c22", "c23"], "add": [{"id": "st4", "type": "box", "x": 590, "y": 62, "w": 110, "h": 44, "size": 18, "label": "× W_O", "tone": "blue"}, {"id": "bh", "type": "text", "x": 20, "y": 182, "label": "projection parameters (W_Q, W_K, W_V; no biases)", "size": 18, "tone": "mute"}, {"id": "k0", "type": "text", "x": 20, "y": 230, "label": "2 heads: 2 × 3 × (4 × 2) = 48", "size": 20, "tone": "red"}, {"id": "k1", "type": "text", "x": 20, "y": 278, "label": "1 head (d_k = 4): 3 × (4 × 4) = 48", "size": 20, "tone": "red"}, {"id": "k2", "type": "text", "x": 20, "y": 326, "label": "paper base, with W_O: 4 × 512 × 512 = 1,048,576", "size": 20}], "note": "Splitting into heads costs almost nothing extra, because each head works in fewer dimensions. Projection parameters: ==48== for two heads and for one. In the paper's base setup, too, W_Q, W_K, W_V and W_O total 1,048,576 whatever the number of heads (biases aside)."}]}
```
:::

The strip at the top shows which step we're on (red is now, blue is done). The grids below hold each head's weights for "the row token looking at the column token", with bars for their size. Z is that head's output.

Here's the same computation in code. The last part checks that multiplying once by a single 4×4 matrix, the two heads' W_Q placed side by side, gives the same Q1 and Q2.

```python
import math

def matmul(A, B):
    return [[sum(a * b for a, b in zip(row, col)) for col in zip(*B)] for row in A]

def transpose(A):
    return [list(col) for col in zip(*A)]

def softmax(z):
    m = max(z)
    e = [math.exp(v - m) for v in z]
    return [v / sum(e) for v in e]

def attention(Q, K, V):
    d_k = len(Q[0])
    S = matmul(Q, transpose(K))
    A = [softmax([v / math.sqrt(d_k) for v in row]) for row in S]
    return S, A, matmul(A, V)

def r3(M):
    return [[round(v, 3) for v in row] for row in M]

X = [[1, 0, 1, 0], [0, 1, 0, 1], [1, 1, 0, 0]]   # cat, fish, ate (d_model = 4)
heads = [  # per head (W_Q, W_K, W_V), each 4×2 → d_k = d_v = 4 / 2 = 2
    ([[0, 1], [1, 1], [1, 0], [0, 0]], [[0, 1], [1, 0], [0, 0], [0, 0]], [[1, 0], [0, 0], [1, 1], [0, 1]]),
    ([[1, 1], [0, 0], [0, 0], [1, 0]], [[0, 0], [1, 0], [0, 1], [1, 0]], [[0, 0], [0, 1], [1, 0], [1, 0]]),
]
W_O = [[1, 0, 0, 0], [0, 1, 1, 0], [0, 0, 1, 0], [1, 0, 0, 1]]

outs = []
for h, (W_Q, W_K, W_V) in enumerate(heads, 1):
    Q, K, V = matmul(X, W_Q), matmul(X, W_K), matmul(X, W_V)
    S, A, Z = attention(Q, K, V)
    print(f"head{h} Q={Q} K={K} V={V}")
    print(f"      S={S} A={r3(A)} Z={r3(Z)}")
    outs.append(Z)

concat = [z1 + z2 for z1, z2 in zip(*outs)]       # per row [head1 | head2]
print("concatenated:", r3(concat))
print("× W_O       :", r3(matmul(concat, W_O)))

big_W_Q = [heads[0][0][i] + heads[1][0][i] for i in range(4)]   # 4×4 = [W_Q1 | W_Q2]
big_Q = matmul(X, big_W_Q)
print("one big matrix:", big_Q, "→ left 2 columns =", [row[:2] for row in big_Q], "right 2 columns =", [row[2:] for row in big_Q])
print("projection parameters: 2 heads", 2 * 3 * 4 * 2, "/ 1 head (d_k=4)", 3 * 4 * 4)
print("paper base (d_model=512, W_Q·W_K·W_V·W_O):", 4 * 512 * 512)
```

Output

```text
head1 Q=[[1, 1], [1, 1], [1, 2]] K=[[0, 1], [1, 0], [1, 1]] V=[[2, 1], [0, 1], [1, 0]]
      S=[[1, 1, 2], [1, 1, 2], [2, 1, 3]] A=[[0.248, 0.248, 0.503], [0.248, 0.248, 0.503], [0.284, 0.14, 0.576]] Z=[[1.0, 0.497], [1.0, 0.497], [1.144, 0.424]]
head2 Q=[[1, 1], [1, 0], [1, 1]] K=[[0, 1], [2, 0], [1, 0]] V=[[1, 0], [1, 1], [0, 1]]
      S=[[1, 2, 1], [0, 2, 1], [1, 2, 1]] A=[[0.248, 0.503, 0.248], [0.14, 0.576, 0.284], [0.248, 0.503, 0.248]] Z=[[0.752, 0.752], [0.716, 0.86], [0.752, 0.752]]
concatenated: [[1.0, 0.497, 0.752, 0.752], [1.0, 0.497, 0.716, 0.86], [1.144, 0.424, 0.752, 0.752]]
× W_O       : [[1.752, 0.497, 1.248, 0.752], [1.86, 0.497, 1.213, 0.86], [1.896, 0.424, 1.176, 0.752]]
one big matrix: [[1, 1, 1, 1], [1, 1, 1, 0], [1, 2, 1, 1]] → left 2 columns = [[1, 1], [1, 1], [1, 2]] right 2 columns = [[1, 1], [1, 0], [1, 1]]
projection parameters: 2 heads 48 / 1 head (d_k=4) 48
paper base (d_model=512, W_Q·W_K·W_V·W_O): 1048576
```

Compare the row "ate". In head 1's A the ate column (0.576) is biggest; in head 2's A the fish column (0.503) is. The same token looks at different places in different heads.

## Why it works

1. **The limit of averaging**: one row of weights sums to 1, so looking hard at two places means giving each about 0.5. Split into heads, and each head can give more than 0.5 to its own one place (the row "ate" above).
2. **Slots that don't blend**: after concatenation, head 1's information and head 2's sit in different slots. Nothing is averaged away, so W_O and the feed-forward layer that follows can tell them apart.
3. **Why split the dimensions**: with d_k = d_model ÷ h, the parameters and computation stay about the same as a single head. Even in the paper's base setup, one attention block's W_Q, W_K, W_V and W_O hold 4 × 512 × 512 = 1,048,576 weights whatever the number of heads (biases aside). The price is fewer dimensions per head.
4. **Why W_O**: the concatenation just lines the slots up head by head. W_O mixes the heads' information into a d_model representation the next layer can use.
5. **Implementation**: multiply once by one big matrix (the heads' W_Q side by side) and split the columns; you get the same result (the last check in the code). PyTorch's `nn.MultiheadAttention` module likewise divides the embedding size (the `embed_dim` argument) by the number of heads (the `num_heads` argument), giving each head `embed_dim // num_heads` dimensions.

::: why
Splitting into heads turns "one row of weights trying to look at several places and ending up with an average" into "several rows of weights, each looking at one place", for the same cost.
:::

## Where it breaks

**What the number of heads did in experiments.** Row (A) of the paper's Table 3 changes only the number of heads while keeping the computation constant. The scores are BLEU on the English–German development set (newstest2013). BLEU measures how much a machine translation overlaps with human translations; higher is better.

| h | d_k = d_v | BLEU (dev set) |
|---|---|---|
| 1 | 512 | 24.9 |
| 4 | 128 | 25.5 |
| 8 (base) | 64 | 25.8 |
| 16 | 32 | 25.8 |
| 32 | 16 | 25.4 |

In the paper's words, "single-head attention is 0.9 BLEU worse than the best setting, quality also drops off with too many heads" (§6.2). More heads means a smaller d_k per head, and in row (B) of the same table, shrinking d_k hurt quality. So more is not always better; there's a sensible number.

- **Heads don't always have "roles"**: the example above uses numbers chosen by hand so the heads split cleanly. The paper shows examples in its appendix where real heads seem to do different jobs (§4), but that doesn't mean every head has a role you can interpret.
- **Memory**: each head has its own n × n score table, so h heads means h such tables. The K and V stored during generation are per head too.
- **The heads must divide evenly**: the scheme sets d_k = d_model ÷ h, so if it doesn't divide evenly, the heads can't all get the same size. With d_model = 512, h = 8 or 16 works, but h = 3 doesn't, because 512 ÷ 3 isn't a whole number.

## Compared with

:::: compare
::: col
**Single head (d_k = d_model)**

- One row of weights per token
- Compares in one wide space
- Looking at several places blends them into an average
:::
::: col
**Multi-head (d_k = d_model ÷ h)**

- h rows of weights per token
- Compares separately in h narrow spaces
- Keeps each head's result in its own slots
:::
::::

In everyday terms, it's like photography. Instead of one large photo from the front, you use the same amount of film for several small photos from different angles and mount them side by side on one board.

::: fold
**If you know JavaScript**

In shape, it resembles running h different functions on the same input with `Promise.all`, joining the result arrays with the `concat` method, and post-processing once at the end. The likeness is only in shape: heads aren't asynchronous jobs; they're computed together in one matrix multiplication.
:::

## Check yourself

::: check
With d_model = 512 and h = 8, what is each head's d_k? And with h = 16?

512 ÷ 8 = 64 and 512 ÷ 16 = 32. More heads means fewer dimensions per head.
:::

::: check
We split into 2 heads, yet the projection parameters are still 48. Explain why.

Each head's matrix halves from 4×4 (16 entries) to 4×2 (8 entries), and there are 2 heads, which doubles it back. 3 kinds (Q, K, V) × 16 = 48 either way.
:::

::: check
What would you lose by averaging the two heads' outputs instead of concatenating them?

The information about "who" (head 1) and "what" (head 2) would blend in the same slots and couldn't be separated again. With concatenation they sit in different slots, so W_O can treat them separately.
:::

::: check
Without looking, say the steps of multi-head attention in order.

In each head, project X with W_Q, W_K, W_V → scaled dot-product attention in each head → concatenate the heads' outputs → multiply by W_O.
:::
