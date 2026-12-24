---
{
  "title": "Hash table",
  "summary": "Compute a slot number from the key and go straight to that slot to store or find it: O(1) on average."
}
---
## Why bother?

Among 100,000 words, how can you tell at once whether "this word" has come up before?

"Have I seen this?", "How many times?", "What's the value for this name?" are the most common jobs in coding tests. Searching a list means scanning from the start, which costs up to N steps each time (N is the number of elements), and doing that N times costs N × N. **If you could compute a slot number from the key alone**, you wouldn't need to scan at all. That's what a hash table does, and Python's `dict` (dictionary) and `set` are hash tables.

## Names first

- **Hash table**: a data structure that turns a key into a slot number and stores it in that slot of an array.
- **Big-O notation**: the shape of how work grows as the input grows. O(1) means constant whatever the input size; O(N) means proportional to the number of elements.
- **Hash function**: a function that turns a key into an integer. The same key must always give the same value. In Python it's `hash(key)`.
- **Bucket**: one slot of the array. The slot number is usually "the hash value modulo the number of slots".
- **Collision**: two different keys getting the same slot number. It can't be avoided, so there must be a rule for it.
- **Separate chaining**: each slot keeps a list, and a colliding key is added to the end of that list.
- **Open addressing**: if a slot is taken, a fixed rule finds another empty slot instead.
- **Load factor**: number of keys ÷ number of slots. As it rises, collisions increase, so the table grows.
- **Rehashing**: after the table grows, recomputing every key's slot for the new size and moving it there.

Think of school lockers. If you know a student's number, you open their locker directly, however many lockers there are. A hash function is the rule that turns a name into a locker number.

## Where we start

We'll use a simple toy model.

- Keys are integers.
- The hash function is "key % number of slots". % gives the remainder of a division (7 % 4 = 3).
- Collisions are handled by chaining.
- When the load factor goes past 0.75, the number of slots doubles.

Four slots (0–3) are all empty, and we'll put in 7, 3, 12 and 15, in that order. We start with 0 keys and load factor 0.

## Step by step

One rule. **Put the key in the slot given by the remainder; if the slot already has keys, add it to the end of that slot's list.** If the load factor goes past 0.75 after a put, double the slots and place everything again.

::: sketch
```json
{"caption": "Putting 7, 3, 12, 15 into a 4-slot hash table (chaining)", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "Start", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "4 slots · 0 keys · load factor 0.0"}, {"id": "h0", "type": "box", "x": 30, "y": 58, "w": 62, "h": 34, "label": "0", "size": 20, "tone": "gray"}, {"id": "h1", "type": "box", "x": 104, "y": 58, "w": 62, "h": 34, "label": "1", "size": 20, "tone": "gray"}, {"id": "h2", "type": "box", "x": 178, "y": 58, "w": 62, "h": 34, "label": "2", "size": 20, "tone": "gray"}, {"id": "h3", "type": "box", "x": 252, "y": 58, "w": 62, "h": 34, "label": "3", "size": 20, "tone": "gray"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "slot = key % number of slots (remainder)"}], "note": "We start with 4 empty slots. A key's slot is the **remainder** when you divide it by the number of slots (4).", "guess": {"ask": "Which slot does 7 go to?", "choices": ["0", "1", "2", "3"], "answer": ["3"]}}, {"title": "put 7", "add": [{"id": "k7", "type": "box", "x": 252, "y": 104, "w": 62, "h": 40, "label": "7", "tone": "red"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "4 slots · 1 key · load factor 0.25"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "7 % 4 = 3 → slot 3", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "empty slot: just put it in"}], "note": "Key 7: 7 % 4 = 3, so it goes to slot 3. 1 key ÷ 4 slots = load factor **0.25**.", "guess": {"ask": "Which slot does 3 go to?", "choices": ["0", "1", "2", "3"], "answer": ["3"]}}, {"title": "put 3", "add": [{"id": "k3", "type": "box", "x": 252, "y": 150, "w": 62, "h": 40, "label": "3", "tone": "red"}, {"id": "k7", "type": "box", "x": 252, "y": 104, "w": 62, "h": 40, "label": "7"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "4 slots · 2 keys · load factor 0.5"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "3 % 4 = 3 → slot 3, collision!", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "slot 3 already has [7] → add to the end of that list"}], "note": "Key 3: 3 % 4 = 3, so it goes to slot 3. Slot 3 already holds 7. A **collision**, so it joins the end of that slot's list. 2 keys ÷ 4 slots = load factor **0.5**.", "guess": {"ask": "Which slot does 12 go to?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "put 12", "add": [{"id": "k12", "type": "box", "x": 30, "y": 104, "w": 62, "h": 40, "label": "12", "tone": "red"}, {"id": "k3", "type": "box", "x": 252, "y": 150, "w": 62, "h": 40, "label": "3"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "4 slots · 3 keys · load factor 0.75"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "12 % 4 = 0 → slot 0", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "empty slot: just put it in"}], "note": "Key 12: 12 % 4 = 0, so it goes to slot 0. 3 keys ÷ 4 slots = load factor **0.75**. Not past 0.75 yet.", "guess": {"ask": "After putting 15, is the load factor past 0.75?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "put 15", "add": [{"id": "k15", "type": "box", "x": 252, "y": 196, "w": 62, "h": 40, "label": "15", "tone": "red"}, {"id": "k12", "type": "box", "x": 30, "y": 104, "w": 62, "h": 40, "label": "12"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "4 slots · 4 keys · load factor 1.0", "tone": "red"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "15 % 4 = 3 → slot 3, collision!", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "load factor 1.0 > 0.75 → grow to 8 slots", "tone": "red"}], "note": "Key 15: 15 % 4 = 3, so it goes to slot 3. Slot 3 already holds 7, 3. A **collision**, so it joins the end of that slot's list. 4 keys ÷ 4 slots = load factor **1.0**. That's past 0.75, so the table grows.", "guess": {"ask": "With 8 slots, which slot does 15 go to?", "choices": ["3", "5", "7"], "answer": ["7"]}}, {"title": "Rehash into 8 slots", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "8 slots · 4 keys · load factor 0.5"}, {"id": "h4", "type": "box", "x": 326, "y": 58, "w": 62, "h": 34, "label": "4", "size": 20, "tone": "blue"}, {"id": "h5", "type": "box", "x": 400, "y": 58, "w": 62, "h": 34, "label": "5", "size": 20, "tone": "blue"}, {"id": "h6", "type": "box", "x": 474, "y": 58, "w": 62, "h": 34, "label": "6", "size": 20, "tone": "blue"}, {"id": "h7", "type": "box", "x": 548, "y": 58, "w": 62, "h": 34, "label": "7", "size": 20, "tone": "blue"}, {"id": "k3", "type": "box", "x": 252, "y": 104, "w": 62, "h": 40, "label": "3"}, {"id": "k12", "type": "box", "x": 326, "y": 104, "w": 62, "h": 40, "label": "12"}, {"id": "k7", "type": "box", "x": 548, "y": 104, "w": 62, "h": 40, "label": "7"}, {"id": "k15", "type": "box", "x": 548, "y": 150, "w": 62, "h": 40, "label": "15"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "recompute: 7%8=7 · 3%8=3 · 12%8=4 · 15%8=7"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "longest list: 3 → 2", "tone": "blue"}], "note": "The table grows to 8 slots and **every key's slot is computed again** (rehashing). Load factor 0.5; the longest list went from 3 to 2.", "guess": {"ask": "How many keys does find(15) look at in its slot?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "find(15)", "add": [{"id": "h7", "type": "box", "x": 548, "y": 58, "w": 62, "h": 34, "label": "7", "size": 20, "tone": "red"}, {"id": "k7", "type": "box", "x": 548, "y": 104, "w": 62, "h": 40, "label": "7", "tone": "blue"}, {"id": "k15", "type": "box", "x": 548, "y": 150, "w": 62, "h": 40, "label": "15", "tone": "blue"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "find(15): 15 % 8 = 7 → slot 7", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "looked at 2 keys, found it", "tone": "blue"}], "note": "15 % 8 = 7. Only slot 7's list matters: **2 keys** looked at and found. No scan of the whole table.", "guess": {"ask": "How many keys does find(5) look at?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "find(5)", "add": [{"id": "h5", "type": "box", "x": 400, "y": 58, "w": 62, "h": 34, "label": "5", "size": 20, "tone": "red"}, {"id": "h7", "type": "box", "x": 548, "y": 58, "w": 62, "h": 34, "label": "7", "size": 20, "tone": "blue"}, {"id": "k7", "type": "box", "x": 548, "y": 104, "w": 62, "h": 40, "label": "7"}, {"id": "k15", "type": "box", "x": 548, "y": 150, "w": 62, "h": 40, "label": "15"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "find(5): 5 % 8 = 5 → slot 5", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "empty slot → 0 looked at, 'not here'", "tone": "blue"}], "note": "5 % 8 = 5. Slot 5 is empty, so after looking at **0 keys** the answer is 'not here'."}]}
```
:::

The top row is the slot numbers, and the boxes stacked under each one are that slot's list. Red is the key just put in; blue slot numbers are the slots added when the table grew. A search only looks at one slot's list.

Let's confirm the same process in code.

```python
class ChainHash:
    def __init__(self, size):
        self.slots = [[] for _ in range(size)]
        self.count = 0

    def put(self, key):
        i = key % len(self.slots)          # hash function: compute the slot
        if key not in self.slots[i]:
            self.slots[i].append(key)      # same slot: add to the end of its list
            self.count += 1
        if self.count / len(self.slots) > 0.75:   # load factor past 0.75
            self.resize(len(self.slots) * 2)
        return i

    def resize(self, size):
        old = [k for slot in self.slots for k in slot]
        self.slots = [[] for _ in range(size)]
        self.count = 0
        for k in old:                      # the slot count changed: recompute all
            self.slots[k % size].append(k)
            self.count += 1

    def find(self, key):
        slot = self.slots[key % len(self.slots)]
        return key in slot, len(slot)      # found?, how many keys looked at

t = ChainHash(4)
for k in [7, 3, 12, 15]:
    i = t.put(k)
    print(f"put({k:>2}) → slot {i}, table {t.slots}")
print("find(15):", t.find(15), "| find(5):", t.find(5))
```

Output

```text
put( 7) → slot 3, table [[], [], [], [7]]
put( 3) → slot 3, table [[], [], [], [7, 3]]
put(12) → slot 0, table [[12], [], [], [7, 3]]
put(15) → slot 3, table [[], [], [], [3], [12], [], [], [7, 15]]
find(15): (True, 2) | find(5): (False, 0)
```

## Why it works

1. The hash function computes a slot from the key alone. Reaching slot i of an array is immediate, so without collisions putting, finding and deleting each take one step (O(1)).
2. Collisions can't be avoided: there are far more possible keys (every string) than slots.
3. So the cost is "how many keys pile into one slot". If hash values spread evenly, the average number per slot equals the load factor.
4. Keep the load factor below a fixed value (grow the table by a ratio) and the average per slot stays fixed too, so O(1) on average holds.
5. Rehashing moves every key, which is O(N), but doubling makes it very rare. So one put still costs O(1) on average over many puts (amortized).

::: why
The "average" in "O(1) on average" comes from assuming hash values spread evenly. If that breaks and every key lands in one slot, a search has to scan that slot's whole list: O(N).
:::

CPython's dict is, in the words of the official FAQ, built from "resizable hash tables". A comment in its source (Objects/dictobject.c) says it uses open addressing because chaining's linked entries cost more. The flow is the same: compute the slot, handle collisions, grow when full.

## Where it breaks

```python
print(hash(15), hash(15) % 8)          # a small int hashes to itself
d = {1: "int key"}
print(1 in d, "1" in d)                # different types are different keys
print(d.get("kiwi", 0))                # default when missing
try:
    {[1, 2]: "list key"}
except TypeError as e:
    print("TypeError:", e)
print({(1, 2): "tuple key"}[(1, 2)])   # a tuple never changes, so it can be a key
```

Output

```text
15 7
True False
0
TypeError: unhashable type: 'list'
tuple key
```

- **Values that can change can't be keys.** Using a list as a key raises `TypeError: unhashable type`. If its contents changed, its slot would change and you'd never find it again. Use a tuple like `(r, c)` for coordinates.
- **The worst case is O(N).** Pick only keys that land in the same slot and one list gets long. The Python docs explain that string hashes are salted with a random value that changes every run to block such attacks. Indeed, `hash("apple")` gave different values in two runs on this machine.
- **No questions about order.** "The smallest key above x" or "keys in a range" can't be answered by hashing. Use a sorted list with binary search, or a balanced tree.
- **Don't change it while looping over it.** Adding or deleting keys while a for loop walks a dict raises a `RuntimeError`. Loop over a copy of the keys, like `for k in list(d)`.
- **If keys are just integers 0 to N**, a list `[0] * (N + 1)` is faster and simpler. No hashing needed.

## Compared with

:::: compare
::: col
**Finding in a list**

Compare one by one from the start. Up to N steps for N elements. In exchange, the order is kept.
:::
::: col
**Finding in a hash table**

Compute the slot and look only there. One step on average. In exchange, you give up order and range questions.
:::
::::

Counting words is a classic use of a hash table. You can count in a dict yourself, or use the `Counter` class.

```python
from collections import Counter
words = "the cat and the dog and the bird".split()
count = {}
for w in words:
    count[w] = count.get(w, 0) + 1
print(count)
print(Counter(words).most_common(2))
```

Output

```text
{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}
[('the', 3), ('and', 2)]
```

::: fold
**If you know JavaScript**

A JavaScript object turns its keys into strings, so `obj[1]` and `obj["1"]` point to the same slot. A `Map` keeps types apart, like a Python dict.

```javascript
const obj = {};
obj[1] = "a";
console.log(obj["1"], Object.keys(obj));   // key 1 became the string "1"
const m = new Map([[1, "a"]]);
console.log(m.get("1"), m.get(1));         // a Map tells the types apart
```

Output

```text
a [ '1' ]
undefined a
```

So if you read "1" from the input and use it as a Python dict key without converting it to an int, you get the "I definitely put it in, why can't I find it?" bug. Reading a missing key gives `undefined` in JavaScript, but Python stops with a `KeyError`.
:::

## Check yourself

::: check
Put 23 into the last table in the picture (8 slots). Which slot does it go to, and what does that slot's list become?

23 % 8 = 7, so it goes to slot 7, which becomes [7, 15, 23]. 5 keys ÷ 8 slots = 0.625, so the table doesn't grow yet.
:::

::: check
Explain in your own words why a dict lookup is O(1) "on average", and when it becomes O(N).

Because if hash values spread evenly and the load factor stays below a fixed value, the average number of keys per slot is fixed. If many keys pile into one slot, you have to scan that slot's whole list, which is O(N).
:::

::: check
Without looking, write word counting three ways (an if check, get, Counter). Do all three give the same result?

Check `if w in count` to see if it's new; assign `count[w] = count.get(w, 0) + 1`; call `Counter(words)`. The counts are the same, and reading a missing key from a Counter gives 0 instead of a `KeyError`.
:::
