---
{
  "title": "Embedding",
  "summary": "A table that turns token ids into trainable vectors of real numbers; tokens used in similar ways end up close together."
}
---
## Why bother?

After tokenization, a sentence is a list of integers like "1, 3". Can you compute with those numbers?

An id is only a name tag. Ids 1 and 2 being close says nothing about meaning, and adding or multiplying ids means nothing. To compute, a neural network needs, for each token, **a vector of real numbers that can carry meaning**.

An embedding is the table that turns token ids into such vectors. Its numbers start out random and, during training, shift so that "tokens used in similar ways get nearby vectors".

## Names first

- **Embedding**: turning one token into one vector of real numbers, or that vector itself.
- **Embedding matrix**: a table of vocabulary size × dimension. Token id i's vector is row i. Also called a lookup table.
- **Dimension**: the length of one vector. In the Transformer paper, d_model = 512 (§3.1, §3.4).
- **One-hot vector**: a vector with 1 in the slot for that id and 0 everywhere else.
- **Cosine similarity**: how much two vectors point the same way. It is the dot product divided by the product of their lengths: 1 means the same direction, 0 means at right angles.
- **Weight tying**: the input embedding and the linear map just before the output share one matrix. The paper does this (§3.4).

Think of a dictionary: the token id is the page number and the embedding matrix is the dictionary's text. You turn straight to the page and read its entry (the vector). The difference is that this dictionary's entries keep getting rewritten during training.

## Step by step

We start with an embedding matrix for a vocabulary of 4 and dimension 3. The numbers are **made up for the explanation**, not taken from a trained model.

| Id | Token | Vector |
|---|---|---|
| 0 | cat | [0.9, 0.8, 0.1] |
| 1 | dog | [0.8, 0.9, 0.2] |
| 2 | car | [0.1, 0.2, 0.9] |
| 3 | ran | [0.5, 0.4, 0.6] |

The sentence "dog ran" comes in. One rule: **fetch the row for each token id and stack the rows in order.**

::: sketch
```json
{"caption": "Token ids fetch rows of the embedding matrix to build the sentence matrix; then rows are compared by direction", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "start", "add": [{"id": "s0", "type": "box", "x": 24, "y": 20, "w": 104, "h": 40, "label": "dog", "size": 20}, {"id": "s1", "type": "box", "x": 198, "y": 20, "w": 104, "h": 40, "label": "ran", "size": 20}, {"id": "th", "type": "text", "x": 24, "y": 102, "label": "E (vocab 4 × dim 3)", "size": 20}, {"id": "no0", "type": "text", "x": 24, "y": 169.0, "label": "0", "size": 20}, {"id": "nm0", "type": "text", "x": 56, "y": 169.0, "label": "cat", "size": 20}, {"id": "e00", "type": "box", "x": 150, "y": 150, "w": 62, "h": 38, "label": "0.9", "size": 20}, {"id": "e01", "type": "box", "x": 212, "y": 150, "w": 62, "h": 38, "label": "0.8", "size": 20}, {"id": "e02", "type": "box", "x": 274, "y": 150, "w": 62, "h": 38, "label": "0.1", "size": 20}, {"id": "no1", "type": "text", "x": 24, "y": 213.0, "label": "1", "size": 20}, {"id": "nm1", "type": "text", "x": 56, "y": 213.0, "label": "dog", "size": 20}, {"id": "e10", "type": "box", "x": 150, "y": 194, "w": 62, "h": 38, "label": "0.8", "size": 20}, {"id": "e11", "type": "box", "x": 212, "y": 194, "w": 62, "h": 38, "label": "0.9", "size": 20}, {"id": "e12", "type": "box", "x": 274, "y": 194, "w": 62, "h": 38, "label": "0.2", "size": 20}, {"id": "no2", "type": "text", "x": 24, "y": 257.0, "label": "2", "size": 20}, {"id": "nm2", "type": "text", "x": 56, "y": 257.0, "label": "car", "size": 20}, {"id": "e20", "type": "box", "x": 150, "y": 238, "w": 62, "h": 38, "label": "0.1", "size": 20}, {"id": "e21", "type": "box", "x": 212, "y": 238, "w": 62, "h": 38, "label": "0.2", "size": 20}, {"id": "e22", "type": "box", "x": 274, "y": 238, "w": 62, "h": 38, "label": "0.9", "size": 20}, {"id": "no3", "type": "text", "x": 24, "y": 301.0, "label": "3", "size": 20}, {"id": "nm3", "type": "text", "x": 56, "y": 301.0, "label": "ran", "size": 20}, {"id": "e30", "type": "box", "x": 150, "y": 282, "w": 62, "h": 38, "label": "0.5", "size": 20}, {"id": "e31", "type": "box", "x": 212, "y": 282, "w": 62, "h": 38, "label": "0.4", "size": 20}, {"id": "e32", "type": "box", "x": 274, "y": 282, "w": 62, "h": 38, "label": "0.6", "size": 20}], "note": "Here is an embedding matrix E with a vocabulary of 4 and dimension 3. The numbers are ==made up for the explanation==. The sentence \"dog ran\" comes in.", "guess": {"ask": "What is dog's token id?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "token ids", "add": [{"id": "sid0", "type": "text", "x": 136, "y": 40, "label": "→ 1", "tone": "blue", "size": 20}, {"id": "sid1", "type": "text", "x": 310, "y": 40, "label": "→ 3", "tone": "blue", "size": 20}], "note": "Tokenization gave each token an id: dog is **1**, ran is **3**. An id is just a name tag, so it can't be computed with as it is."}, {"title": "fetch row 1", "add": [{"id": "hl0", "type": "box", "x": 145, "y": 190, "w": 196, "h": 46, "tone": "red"}, {"id": "oh", "type": "text", "x": 520, "y": 102, "label": "sentence (1 × 3)", "size": 20}, {"id": "o00", "type": "box", "x": 520, "y": 150, "w": 62, "h": 38, "label": "0.8", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o01", "type": "box", "x": 582, "y": 150, "w": 62, "h": 38, "label": "0.9", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o02", "type": "box", "x": 644, "y": 150, "w": 62, "h": 38, "label": "0.2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "cp", "type": "arrow", "x": 348, "y": 213.0, "x2": 508, "y2": 169.0, "tone": "red"}], "note": "Id 1 ==fetches row 1 of E directly==. dog's vector is **[0.8, 0.9, 0.2]**, which becomes the first line of the sentence matrix.", "guess": {"ask": "Which row does ran fetch?", "choices": ["[0.1, 0.2, 0.9]", "[0.5, 0.4, 0.6]", "[0.9, 0.8, 0.1]"], "answer": ["[0.5, 0.4, 0.6]"]}}, {"title": "fetch row 3", "add": [{"id": "hl0", "type": "box", "x": 145, "y": 278, "w": 196, "h": 46, "tone": "red"}, {"id": "oh", "type": "text", "x": 520, "y": 102, "label": "sentence (2 × 3)", "size": 20}, {"id": "o00", "type": "box", "x": 520, "y": 150, "w": 62, "h": 38, "label": "0.8", "size": 20}, {"id": "o01", "type": "box", "x": 582, "y": 150, "w": 62, "h": 38, "label": "0.9", "size": 20}, {"id": "o02", "type": "box", "x": 644, "y": 150, "w": 62, "h": 38, "label": "0.2", "size": 20}, {"id": "o10", "type": "box", "x": 520, "y": 194, "w": 62, "h": 38, "label": "0.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o11", "type": "box", "x": 582, "y": 194, "w": 62, "h": 38, "label": "0.4", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o12", "type": "box", "x": 644, "y": 194, "w": 62, "h": 38, "label": "0.6", "tone": "red", "fill": "hachure", "size": 20}, {"id": "cp", "type": "arrow", "x": 348, "y": 301.0, "x2": 508, "y2": 213.0, "tone": "red"}], "note": "Id 3 fetches row 3, **[0.5, 0.4, 0.6]**, stacked as the second line. The sentence is now a ==2 × 3 matrix==, the input to the Transformer's first layer."}, {"title": "one-hot × E", "remove": ["cp"], "add": [{"id": "hl0", "type": "box", "x": 145, "y": 190, "w": 196, "h": 46, "tone": "red"}, {"id": "o10", "type": "box", "x": 520, "y": 194, "w": 62, "h": 38, "label": "0.5", "size": 20}, {"id": "o11", "type": "box", "x": 582, "y": 194, "w": 62, "h": 38, "label": "0.4", "size": 20}, {"id": "o12", "type": "box", "x": 644, "y": 194, "w": 62, "h": 38, "label": "0.6", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 352, "label": "one-hot [0, 1, 0, 0] × E", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 390, "label": "= only slot 1 is 1, so only row 1 is left: [0.8, 0.9, 0.2]", "tone": "red", "size": 20}], "note": "The same lookup works as a multiplication. One-hot **[0, 1, 0, 0]** times E leaves only the row where the 1 is: [0.8, 0.9, 0.2]. So a lookup can be seen as a ==trainable linear layer==.", "guess": {"ask": "Is the cat–dog cosine similarity close to 1?", "choices": ["close to 1", "close to 0"], "answer": ["close to 1"]}}, {"title": "cat · dog", "add": [{"id": "hl0", "type": "box", "x": 145, "y": 146, "w": 196, "h": 46, "tone": "blue"}, {"id": "hl1", "type": "box", "x": 145, "y": 190, "w": 196, "h": 46, "tone": "red"}, {"id": "f1", "type": "text", "x": 24, "y": 352, "label": "dot = 0.9×0.8 + 0.8×0.9 + 0.1×0.2 = 1.46", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 390, "label": "cosine = 1.46 ÷ (1.208 × 1.221) = 0.99", "tone": "red", "size": 20}], "note": "The dot product of the cat and dog rows is **1.46**; divided by both lengths, the cosine similarity is ==0.99==. They point almost the same way.", "guess": {"ask": "What is the cat–car cosine similarity?", "choices": ["0.303", "0.66", "0.99"], "answer": ["0.303"]}}, {"title": "cat · car", "add": [{"id": "hl1", "type": "box", "x": 145, "y": 234, "w": 196, "h": 46, "tone": "red"}, {"id": "f1", "type": "text", "x": 24, "y": 352, "label": "dot = 0.9×0.1 + 0.8×0.2 + 0.1×0.9 = 0.34", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 390, "label": "cosine = 0.34 ÷ (1.208 × 0.927) = 0.303", "tone": "red", "size": 20}], "note": "cat and car: dot product **0.34**, cosine similarity ==0.303==. Quite different directions. In trained embeddings, tokens used in similar ways end up close like this."}]}
```
:::

On the left is the embedding matrix, on the right the matrix the sentence becomes. The red outline marks the row being fetched. The last two frames measure how much two rows point the same way.

```python
import math

vocab = {"cat": 0, "dog": 1, "car": 2, "ran": 3}
E = [[0.9, 0.8, 0.1],      # 0 cat   (values made up for the explanation)
     [0.8, 0.9, 0.2],      # 1 dog
     [0.1, 0.2, 0.9],      # 2 car
     [0.5, 0.4, 0.6]]      # 3 ran

ids = [vocab[w] for w in ["dog", "ran"]]
print("token ids:", ids, "→ vectors:", [E[i] for i in ids])

one_hot = [0, 1, 0, 0]     # only slot 1 is 1
row = [sum(one_hot[i] * E[i][j] for i in range(4)) for j in range(3)]
print("one-hot × E:", row)

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))

print("cat·dog:", round(cosine(E[0], E[1]), 3))
print("cat·car:", round(cosine(E[0], E[2]), 3))
print("paper size 37000 × 512 =", 37000 * 512, "/ √512 =", round(math.sqrt(512), 2))
```

Output

```text
token ids: [1, 3] → vectors: [[0.8, 0.9, 0.2], [0.5, 0.4, 0.6]]
one-hot × E: [0.8, 0.9, 0.2]
cat·dog: 0.99
cat·car: 0.303
paper size 37000 × 512 = 18944000 / √512 = 22.63
```

The sentence is now a **2 × 3 matrix**, [[0.8, 0.9, 0.2], [0.5, 0.4, 0.6]]. That is the input to the Transformer's first layer (with no position information yet).

During training, the slope of the loss flows into this matrix too. Only rows 1 and 3, the ones this sentence used, get a slope and move a little. Tokens that keep moving the same way in similar contexts ("___ ran") end up close to each other.

## Why it works

1. **One-hot × matrix = picking a row**: a one-hot vector has a single 1, so multiplying leaves only that row. A lookup is therefore the same as a trainable linear layer, and gradient descent can adjust the matrix. Real code skips the multiplication and just fetches the row, which is faster.
2. **Why closeness appears**: the model is trained to guess the next token. cat and dog have similar tokens before and after them, so both get pushed in directions that help the same guesses.
3. **Arithmetic on vectors**: Mikolov et al. (2013, §1.1) report that in word vectors, vector("King") − vector("Man") + vector("Woman") is closest to vector("Queen"). It is an example of a difference in meaning being learned as a difference in direction.
4. **Two choices in the paper (§3.4)**: the input embedding and the matrix just before the output softmax share the same weights, and the embedding values are multiplied by √d_model (about 22.63 for 512).

## Where it breaks

- **Size**: the paper's English–German setup has a vocabulary of about 37,000 (§5.1). At 512 dimensions, one embedding matrix is about 18.94 million parameters (a rough figure from 37000 × 512). A bigger vocabulary grows this table and the output layer together.
- **Rare tokens**: tokens that hardly appear get almost no slope and stay close to their random start.
- **No context**: "bank" fetches the same row whether it means a river bank or a money bank. Telling them apart is the job of the self-attention layers that follow.
- **No order**: "dog ran" and "ran dog" are the same two vectors. That is why positional encoding is needed.
- **The limits of made-up numbers**: in real trained embeddings, dimensions rarely split as neatly into meanings (animal-ness, vehicle-ness) as in the table above.

## Compared with

:::: compare
::: col
**Plain list lookup**

```python
vec = E[token_id]   # the numbers are fixed
```
:::
::: col
**PyTorch embedding layer**

```python
emb = torch.nn.Embedding(4, 3)   # vocabulary 4, dimension 3
vec = emb(torch.tensor([1, 3]))  # fetch two rows
```
:::
::::

The lookup itself is plain list indexing. The difference is that in PyTorch's `nn.Embedding` layer, the table's numbers are **trainable parameters**: backpropagation sends slopes back into the rows that were fetched.

::: fold
**If you know JavaScript**

It is exactly `const vec = E[tokenId];`, fetching a row of a 2D array by index. The only difference is that an embedding layer keeps rewriting that array's numbers during training.
:::

## Check yourself

::: check
Why not feed the token ids (1, 2, 3…) in as numbers directly?

Ids are name tags, so their sizes and gaps mean nothing. You'd create nonsense like "id 2 is twice id 1", and there would be no way to place similar tokens close together.
:::

::: check
What do you get by multiplying the one-hot vector [0, 0, 0, 1] by the matrix above?

Row 3, [0.5, 0.4, 0.6]: the vector for "ran".
:::

::: check
If the vocabulary doubles, how many times more parameters does the embedding matrix have? What if the dimension doubles?

Twice as many either way, because its size is vocabulary × dimension.
:::
