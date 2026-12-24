---
{
  "title": "Trie (prefix tree)",
  "summary": "Store words letter by letter as paths in a tree, so a prefix search costs only as many steps as the prefix has letters."
}
---
## Why bother?

Type "ca" into a search box and words starting with "ca" pop up at once. With hundreds of thousands of words, how is that so fast?

Scanning the word list from the start every time costs (number of words) × (prefix length). A set (hashing) answers "is car there?" in O(1), but knows nothing about "what starts with ca". The hash value wipes out the letter structure. A trie **stores words with the same prefix along the same path**, and keeps the answer ready at the spot you reach by following the prefix.

## Names first

- **Trie (prefix tree)**: a tree where every edge going down from the root carries one letter. Join the letters from the root to a node and you get the prefix that node stands for.
- **Prefix**: the front part of a word. The prefixes of car are c, ca and car.
- **End marker**: a mark that says "a word ends here". Without it, after inserting car you would mistake ca for a word.
- **Count (cnt)**: how many words passed through the node. It equals the number of words starting with that prefix.

Think of looking up a word in a dictionary. You narrow the range by the first letter, then narrow it again by the second. A trie builds that narrowing path ahead of time, one branch per letter.

## Step by step

At the start there is only an empty root. Insert car, cat, cart and dog in order, then ask about "ca". Each node is a dict: letter keys are children, the `"cnt"` key is the count, and the `"$"` key is the end marker.

::: sketch
```json
{"caption": "A trie: insert car, cat, cart, dog, then ask about \"ca\"", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "Start", "add": [{"id": "n_root", "type": "circle", "x": 330, "y": 52, "r": 26, "label": "root", "size": 18}], "note": "Just an empty root. The root is the spot where no letter has been chosen yet.", "guess": {"ask": "Inserting car: how many new nodes appear?", "choices": ["1", "2", "3"], "answer": ["3"]}}, {"title": "insert car", "add": [{"id": "e_c", "type": "line", "x": 309.0, "y": 67.3, "x2": 241.0, "y2": 116.7}, {"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_ca", "type": "line", "x": 220.0, "y": 158.0, "x2": 220.0, "y2": 186.0}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_car", "type": "line", "x": 202.9, "y": 231.6, "x2": 167.1, "y2": 272.4}, {"id": "n_car", "type": "circle", "x": 150, "y": 292, "r": 26, "label": "r", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_car", "type": "text", "x": 102, "y": 292, "size": 22, "tone": "blue", "label": "$"}], "note": "Insert car. Every letter is new, so c, a, r are all created, each with cnt 1. The last letter gets a `$` mark.", "guess": {"ask": "Inserting cat: how many new nodes appear?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "insert cat", "add": [{"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 2"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 2"}, {"id": "n_car", "type": "circle", "x": 150, "y": 292, "r": 26, "label": "r", "size": 22}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 1"}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 2", "tone": "red"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 2", "tone": "red"}, {"id": "e_cat", "type": "line", "x": 238.4, "y": 230.4, "x2": 281.6, "y2": 273.6}, {"id": "n_cat", "type": "circle", "x": 300, "y": 292, "r": 26, "label": "t", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_cat", "type": "text", "x": 334, "y": 292, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_cat", "type": "text", "x": 252, "y": 292, "size": 22, "tone": "blue", "label": "$"}], "note": "Insert cat. The c, a nodes already exist and are shared; only t is new. Every node on the way gets cnt + 1. The last letter gets a `$` mark.", "guess": {"ask": "After inserting cart, what is the a node's cnt?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "insert cart", "add": [{"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 3"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3"}, {"id": "n_cat", "type": "circle", "x": 300, "y": 292, "r": 26, "label": "t", "size": 22}, {"id": "c_cat", "type": "text", "x": 334, "y": 292, "size": 18, "label": "cnt 1"}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 3", "tone": "red"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3", "tone": "red"}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 2", "tone": "red"}, {"id": "e_cart", "type": "line", "x": 150.0, "y": 318.0, "x2": 150.0, "y2": 346.0}, {"id": "n_cart", "type": "circle", "x": 150, "y": 372, "r": 26, "label": "t", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_cart", "type": "text", "x": 184, "y": 372, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_cart", "type": "text", "x": 102, "y": 372, "size": 22, "tone": "blue", "label": "$"}], "note": "Insert cart. The c, a, r nodes already exist and are shared; only t is new. Every node on the way gets cnt + 1. The last letter gets a `$` mark.", "guess": {"ask": "Inserting dog: how many new nodes appear?", "choices": ["1", "2", "3"], "answer": ["3"]}}, {"title": "insert dog", "add": [{"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22}, {"id": "c_c", "type": "text", "x": 254, "y": 132, "size": 18, "label": "cnt 3"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3"}, {"id": "n_car", "type": "circle", "x": 150, "y": 292, "r": 26, "label": "r", "size": 22}, {"id": "c_car", "type": "text", "x": 184, "y": 292, "size": 18, "label": "cnt 2"}, {"id": "n_cart", "type": "circle", "x": 150, "y": 372, "r": 26, "label": "t", "size": 22}, {"id": "c_cart", "type": "text", "x": 184, "y": 372, "size": 18, "label": "cnt 1"}, {"id": "e_d", "type": "line", "x": 351.6, "y": 66.4, "x2": 428.4, "y2": 117.6}, {"id": "n_d", "type": "circle", "x": 450, "y": 132, "r": 26, "label": "d", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_d", "type": "text", "x": 484, "y": 132, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_do", "type": "line", "x": 450.0, "y": 158.0, "x2": 450.0, "y2": 186.0}, {"id": "n_do", "type": "circle", "x": 450, "y": 212, "r": 26, "label": "o", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_do", "type": "text", "x": 484, "y": 212, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "e_dog", "type": "line", "x": 450.0, "y": 238.0, "x2": 450.0, "y2": 266.0}, {"id": "n_dog", "type": "circle", "x": 450, "y": 292, "r": 26, "label": "g", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "c_dog", "type": "text", "x": 484, "y": 292, "size": 18, "label": "cnt 1", "tone": "red"}, {"id": "d_dog", "type": "text", "x": 402, "y": 292, "size": 22, "tone": "blue", "label": "$"}], "note": "Insert dog. Every letter is new, so d, o, g are all created, each with cnt 1. The last letter gets a `$` mark.", "guess": {"ask": "How many words start with \"ca\"?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "words starting with \"ca\"", "add": [{"id": "n_d", "type": "circle", "x": 450, "y": 132, "r": 26, "label": "d", "size": 22}, {"id": "c_d", "type": "text", "x": 484, "y": 132, "size": 18, "label": "cnt 1"}, {"id": "n_do", "type": "circle", "x": 450, "y": 212, "r": 26, "label": "o", "size": 22}, {"id": "c_do", "type": "text", "x": 484, "y": 212, "size": 18, "label": "cnt 1"}, {"id": "n_dog", "type": "circle", "x": 450, "y": 292, "r": 26, "label": "g", "size": 22}, {"id": "c_dog", "type": "text", "x": 484, "y": 292, "size": 18, "label": "cnt 1"}, {"id": "n_c", "type": "circle", "x": 220, "y": 132, "r": 26, "label": "c", "size": 22, "tone": "yellow", "fill": "hachure"}, {"id": "n_ca", "type": "circle", "x": 220, "y": 212, "r": 26, "label": "a", "size": 22, "tone": "yellow", "fill": "hachure"}, {"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3", "tone": "red"}], "note": "From the root, walk down just two steps: c, then a. The a node's **cnt 3** is the answer. However many words are stored, you walk only as far as the prefix is long.", "guess": {"ask": "Is \"ca\" itself stored as a word?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "is \"ca\" a word?", "add": [{"id": "c_ca", "type": "text", "x": 254, "y": 212, "size": 18, "label": "cnt 3"}, {"id": "ans", "type": "text", "x": 24, "y": 212, "size": 20, "tone": "red", "label": "no $ on a →"}], "note": "Walk the same path and look for a `$` mark on the a node. There is none, so \"ca\" is **not a word** (False). Only paths ending at a node with `$`, like car and cat, are words."}]}
```
:::

Red circles are nodes just created and red numbers are counts that just went up by 1. A blue `$` is an end marker; yellow shading is the path a question walked down.

Now do the same in code.

```python
END = "$"                                   # marks "a word ends here"

def insert(root, word):
    node = root
    created = 0
    for ch in word:
        if ch not in node:
            node[ch] = {"cnt": 0}           # new letter: make a child node
            created += 1
        node = node[ch]
        node["cnt"] += 1                    # words starting with this prefix
    node[END] = True
    return created

def count_prefix(root, prefix):
    node = root
    for ch in prefix:
        if ch not in node:
            return 0
        node = node[ch]
    return node["cnt"]

def has_word(root, word):
    node = root
    for ch in word:
        if ch not in node:
            return False
        node = node[ch]
    return END in node

root = {}
for w in ["car", "cat", "cart", "dog"]:
    print(w, "→ new nodes", insert(root, w))
print("start with ca:", count_prefix(root, "ca"), "| start with car:", count_prefix(root, "car"))
print("word car:", has_word(root, "car"), "| word ca:", has_word(root, "ca"))
```

Output

```text
car → new nodes 3
cat → new nodes 1
cart → new nodes 1
dog → new nodes 3
start with ca: 3 | start with car: 2
word car: True | word ca: False
```

cat shares the c and a nodes with car and creates only its last letter, t. That is why the a node's count, 3, is exactly "the number of words starting with ca". The a node has no end marker, so ca is not a word.

## Why it works

1. Words with the same prefix pass through the same nodes, so each prefix matches exactly one node.
2. If every node on the way gets its count raised by 1 when a word is inserted, each node already holds "how many words start with this prefix".
3. A question just walks down as many letters as the prefix has. However many words are stored, it is O(prefix length).

## Where it breaks

- **Time grows with the word length L.** Inserting and finding are O(L), regardless of how many words are stored.
- **It uses a lot of memory.** It makes a node (here, a whole dict) per letter. Python dicts are heavy, so hundreds of thousands of words with millions of letters in total can hit the memory limit. If the alphabet is fixed at 26 letters, consider array nodes like `[0] * 26`, or the sort + bisect approach below, first.
- **Don't forget the end marker.** If `has_word` ignores it, it will say "ca" is there.
- **Deleting**: lower the count of every node on the way by 1, detach nodes that reach 0, and remove the end marker too.
- **Sort + bisect instead**: once the words are sorted, all words starting with a prefix p sit next to each other. The difference between `bisect_left(words, p)` and `bisect_left(words, p + "￿")` is the count. The single character `"￿"` sorts after ordinary letters. If the word list never changes, this is lighter.

## Compared with

:::: compare
::: col
**Hash set**

Turns the whole word into one number. "Is this word here?" is O(1), but prefix information is gone.
:::
::: col
**Trie**

Stores words split into letters. It answers prefix questions in O(prefix length), but uses more memory.
:::
::::

::: fold
**If you know JavaScript**

Make nodes with `Map` or plain `{}` objects and the code is the same. Python's `ch not in node` becomes `!node.has(ch)` for a Map, or `!(ch in node)` for a plain object.
:::

## Check yourself

::: check
Insert "card" into the trie above. How many new nodes appear, and how many words then start with "car"? Follow it on the final shape in the picture.

The c, a and r nodes already exist, so only d is new. The r node's count becomes 3, so 3 words start with "car" (car, cart, card).
:::

::: check
Explain with an example why a trie needs an end marker.

Inserting only car still creates the path c → a → r. Without an end marker, looking up "ca" finds a path and wrongly calls it a word. The end marker tells you "a word really ends on this path".
:::

::: check
Redraw it without looking: insert "to", "tea" and "ten" into an empty trie. How many nodes are there besides the root, and what is the t node's count?

Five: t, o, e, a and n (tea and ten share te). All three words pass through t, so its count is 3.
:::
