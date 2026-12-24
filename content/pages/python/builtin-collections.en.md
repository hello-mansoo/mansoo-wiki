---
{
  "title": "Built-in collections: list · tuple · dict · set",
  "summary": "The four basic containers that hold many values, and why each operation is fast or slow."
}
---
## Why bother?

Say you have to ask "have I seen this value before?" 100,000 times. If the values sit in a list, every question scans it from start to end. In the worst case that is 100,000 × 100,000, about 10 billion comparisons. Put the same values in a set and each question jumps straight to its answer, so the whole job takes a little over 100,000 steps.

Most coding-test work is "collect in order", "check whether seen", "look up a value by name" or "make a small bundle". Even a correct solution times out with the wrong container. So it pays to know **what each container remembers and how it finds things**.

## Names first

- **List**: an ordered collection you can change. Under the hood it is a **dynamic array**: references to objects, packed side by side.
- **Tuple**: an ordered bundle you cannot change. Use it for small values where each position has a fixed meaning, like a coordinate `(r, c)`.
- **Dictionary (dict)**: a key → value table. It is built as a **hash table**, and since Python 3.7 the language guarantees it remembers insertion order.
- **Set**: a hash table with keys and no values. It never holds the same value twice and promises no order.
- **Hash**: an integer computed from a value's contents. It decides which slot the value goes in.
- **Big-O**: notation for how the work grows as the number of items N grows. O(1) means one step whatever N is; O(N) means work in proportion to N.

As a picture: a list is a row of numbered lockers. If you know the number, you open it at once; to find "the locker with the apple" you open them one by one. A dictionary is a locker bank that computes the locker number from the item's name, so the name alone takes you there.

## Step by step

We split the sentence `"to be or not to be"` into words, keep them in a list (`words`), and read one word at a time while filling two containers. The set (`seen`) records words we have seen; the dictionary (`count`) records how often each word appeared. Both start empty.

::: sketch
```json
{"caption": "Reading six words into a list, a set and a dictionary", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "before reading", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "before reading", "tone": "mute", "size": 20}, {"id": "lw", "type": "text", "x": 24, "y": 68, "label": "words (list)", "tone": "mute", "size": 18}, {"id": "w0", "type": "box", "x": 24, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "ink"}, {"id": "i0", "type": "text", "x": 58, "y": 148, "label": "0", "tone": "mute", "size": 18}, {"id": "w1", "type": "box", "x": 120, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "ink"}, {"id": "i1", "type": "text", "x": 154, "y": 148, "label": "1", "tone": "mute", "size": 18}, {"id": "w2", "type": "box", "x": 216, "y": 86, "w": 80, "h": 44, "label": "or", "tone": "ink"}, {"id": "i2", "type": "text", "x": 250, "y": 148, "label": "2", "tone": "mute", "size": 18}, {"id": "w3", "type": "box", "x": 312, "y": 86, "w": 80, "h": 44, "label": "not", "tone": "ink"}, {"id": "i3", "type": "text", "x": 346, "y": 148, "label": "3", "tone": "mute", "size": 18}, {"id": "w4", "type": "box", "x": 408, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "ink"}, {"id": "i4", "type": "text", "x": 442, "y": 148, "label": "4", "tone": "mute", "size": 18}, {"id": "w5", "type": "box", "x": 504, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "ink"}, {"id": "i5", "type": "text", "x": 538, "y": 148, "label": "5", "tone": "mute", "size": 18}, {"id": "ls", "type": "text", "x": 24, "y": 186, "label": "seen (set)", "tone": "mute", "size": 18}, {"id": "ld", "type": "text", "x": 340, "y": 186, "label": "count (dict)", "tone": "mute", "size": 18}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "set()", "tone": "ink", "size": 20}, {"id": "d_empty", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "{}", "size": 20}], "note": "Six words sit in the **list** in order; the numbers under them are positions. The set `seen` and the dict `count` are still empty.", "guess": {"ask": "After reading the first word, to, what does count hold?", "choices": ["'to' → 0", "'to' → 1"], "answer": ["'to' → 1"]}}, {"title": "#0 'to'", "remove": ["d_empty"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'to'", "tone": "red", "size": 22}, {"id": "w0", "type": "box", "x": 24, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{to}", "tone": "red", "size": 20}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 1", "tone": "red", "size": 20}], "note": "We read the first word, **to**. It goes into the set, and the dict gets a new slot for to holding 1. `count.get(w, 0)` returned 'zero if missing'."}, {"title": "#1 'be'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'be'", "tone": "red", "size": 22}, {"id": "w0", "type": "box", "x": 24, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "gray"}, {"id": "w1", "type": "box", "x": 120, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, to}", "tone": "red", "size": 20}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 1", "tone": "ink", "size": 20}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 1", "tone": "red", "size": 20}], "note": "be is new too, so both the set and the dict grow by one. The picture shows the set sorted; a real set has no order."}, {"title": "#2 'or'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'or'", "tone": "red", "size": 22}, {"id": "w1", "type": "box", "x": 120, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "gray"}, {"id": "w2", "type": "box", "x": 216, "y": 86, "w": 80, "h": 44, "label": "or", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, or, to}", "tone": "red", "size": 20}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 1", "tone": "ink", "size": 20}, {"id": "dor", "type": "box", "x": 340, "y": 282, "w": 210, "h": 32, "label": "'or' → 1", "tone": "red", "size": 20}], "note": "or is new as well, and goes in by the same rule."}, {"title": "#3 'not'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'not'", "tone": "red", "size": 22}, {"id": "w2", "type": "box", "x": 216, "y": 86, "w": 80, "h": 44, "label": "or", "tone": "gray"}, {"id": "w3", "type": "box", "x": 312, "y": 86, "w": 80, "h": 44, "label": "not", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, not, or, to}", "tone": "red", "size": 20}, {"id": "dor", "type": "box", "x": 340, "y": 282, "w": 210, "h": 32, "label": "'or' → 1", "tone": "ink", "size": 20}, {"id": "dnot", "type": "box", "x": 340, "y": 320, "w": 210, "h": 32, "label": "'not' → 1", "tone": "red", "size": 20}], "note": "After not, we have seen all four different words.", "guess": {"ask": "When to is read a second time, what happens to the set seen?", "choices": ["no change", "a second to goes in"], "answer": ["no change"]}}, {"title": "#4 'to'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'to'", "tone": "red", "size": 22}, {"id": "w3", "type": "box", "x": 312, "y": 86, "w": 80, "h": 44, "label": "not", "tone": "gray"}, {"id": "w4", "type": "box", "x": 408, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, not, or, to}", "tone": "ink", "size": 20}, {"id": "same", "type": "text", "x": 154, "y": 186, "label": "no change", "tone": "red", "size": 18}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 2", "tone": "red", "size": 20}, {"id": "dnot", "type": "box", "x": 340, "y": 320, "w": 210, "h": 32, "label": "'not' → 1", "tone": "ink", "size": 20}], "note": "We read to ==a second time==. The set **does not change**: a set never holds the same value twice. The dict goes to the to slot and changes 1 **to 2**.", "guess": {"ask": "After the last be, what is count['be']?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "#5 'be'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'be'", "tone": "red", "size": 22}, {"id": "w4", "type": "box", "x": 408, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "gray"}, {"id": "w5", "type": "box", "x": 504, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "red"}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 2", "tone": "ink", "size": 20}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 2", "tone": "red", "size": 20}], "note": "be is already there too. The set stays, and only the be slot becomes 2. Finding a slot takes about the same time however many slots there are.", "guess": {"ask": "What is max(pairs)?", "choices": ["(2, 'to')", "(2, 'be')", "(1, 'not')"], "answer": ["(2, 'to')"]}}, {"title": "largest tuple", "remove": ["same"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "pairs = [(c, w) for w, c in count.items()]", "tone": "red", "size": 20}, {"id": "w5", "type": "box", "x": 504, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "gray"}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 2", "tone": "ink", "size": 20}, {"id": "max", "type": "text", "x": 24, "y": 296, "label": "max(pairs) → (2, 'to')", "tone": "blue", "size": 22}, {"id": "tie", "type": "text", "x": 24, "y": 336, "label": "tie at 2: 'to' > 'be'", "tone": "mute", "size": 18}], "note": "We build (count, word) **tuples** and take the largest. Tuples compare from the first item; both counts are 2, so the words decide. 'to' sorts after 'be', so ==(2, 'to')== wins."}]}
```
:::

Red marks what changed for this word; gray boxes are words already read. Watch the second to and be: the set stays the same and only the numbers in the dictionary change.

```python
words = "to be or not to be".split()      # list: six words in order
seen = set()                               # set: words seen
count = {}                                 # dict: word -> count
for w in words:
    seen.add(w)
    count[w] = count.get(w, 0) + 1         # start from 0 if missing
pairs = [(c, w) for w, c in count.items()] # tuples: (count, word)
print(words)
print(sorted(seen), len(seen))
print(count)
print(max(pairs))
```

Output

```text
['to', 'be', 'or', 'not', 'to', 'be']
['be', 'not', 'or', 'to'] 4
{'to': 2, 'be': 2, 'or': 1, 'not': 1}
(2, 'to')
```

## Why it works

1. A list's slots sit next to each other in memory, so the position of slot i is just "first slot + i" (O(1)). But there is no way to know where a value is, so finding one means scanning from the start (O(N)).
2. Removing the first item (the `pop(0)` method) shifts every later slot one step left, which is O(N). Adding or removing at the end is O(1).
3. A dict or set computes the slot number from the key's hash and goes straight there, so lookup, insert and delete are O(1) on average. "On average" because two keys occasionally get the same slot number, and then it checks a few more slots.
4. Because the hash picks the slot, a key whose contents changed later could never be found again. That is why keys must be values that cannot change, like tuples.

One question picks the container: **do you find things by position (list), by content (dict, set), or is it a small fixed bundle (tuple)?**

## Where it breaks

- **Reading a missing key raises KeyError**: if it might be missing, use a `d.get(k, 0)` call or a `k in d` check first.
- **An empty set is a `set()` call**: a pair of empty braces (`{}`) is an empty dict.
- **Sets promise no order**: string hashes are mixed differently on every run (PYTHONHASHSEED), so the printed order can change. Sort with `sorted(s)` when order matters.
- **Changing a dict's size while looping over it raises RuntimeError**: loop over a copy of the keys, as in `for k in list(d):`.
- **The integer 1 and the string "1" are different keys**: use text read from input as a key without an `int` conversion and you get "I put it in but can't find it" bugs.
- **If the keys are only integers 0 to N**, a list `[0] * (N + 1)` is faster and simpler than a dict.

```python
d = {1: "a"}
print(1 in d, "1" in d)          # integer 1 and string "1" are different keys
try:
    d["kiwi"]
except KeyError as e:
    print("KeyError:", e)
print(d.get("kiwi", 0))          # default when missing
print(type({}), type(set()))     # empty braces make a dict
print(len({(0, 0), (0, 0)}))     # tuples compare by contents
try:
    {(0, 0): 1, [0, 0]: 2}
except TypeError as e:
    print("TypeError:", e)       # a list cannot be a key
```

Output

```text
True False
KeyError: 'kiwi'
0
<class 'dict'> <class 'set'>
1
TypeError: unhashable type: 'list'
```

::: fold
**If you know JavaScript**

The pairs are Array ↔ list, object/Map ↔ dict, Set ↔ set. There is no tuple. The differences come from how keys are handled.

- A JavaScript object turns keys into strings, so the `obj[1]` slot and the `obj["1"]` slot are the same slot. A Python dict tells the types apart.
- A JavaScript `Set` compares two arrays `[0, 0]` by "same object?", so people turned coordinates into `"r,c"` strings. In Python you put the tuple `(0, 0)` in as it is and it compares by contents.
- Reading a missing key gives `undefined` in JavaScript; Python stops with KeyError.
:::

## Check yourself

::: check
Lists A and B each hold 100,000 values. Why is counting the overlap with `for x in B: if x in A` slow? How would you fix it?

The check (`x in A`) scans the list from the start, O(N), so the worst case is 100,000 × 100,000, about 10 billion steps. Build one set before the loop (`SA = set(A)`) and change the check to `x in SA`; each lookup is O(1) on average, so the whole job is a little over 100,000 steps.
:::

::: check
To pick one person by highest score, then by name, why is a `(-score, name)` tuple handy? Explain it in your own words.

Tuples compare from the first item and only look at the next item on a tie. Negating the score turns big scores into small values, so a single `min` call gives "highest score first, then name order".
:::

::: check
Rebuild it without looking: draw only the set and the dict on paper and feed in the six words yourself. Then replace the dict counting with one `Counter` line.

After `from collections import Counter`, the call `Counter(words)` gives `Counter({'to': 2, 'be': 2, 'or': 1, 'not': 1})`. The counts match the ones from the dict.
:::
