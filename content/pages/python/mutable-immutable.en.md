---
{
  "title": "Mutable and immutable",
  "summary": "Some objects can be changed after they are made and some can't. The same += behaves differently on each."
}
---
## Why bother?

To remember which cells of a grid maze you've visited, you put them in a set with `visited.add([r, c])`, and it raised an error. Why?

Two more odd things happen for the same reason.

- A 3×3 table built with `[[0] * 3] * 3` changes all three rows when you change one cell.
- With numbers, after the three lines `a = 5`, `b = a`, `a += 1`, b is still 5. Do the same with a list and b changes too.

All three share one cause. Python values split into **objects whose contents can be changed after they're made (mutable)** and **objects that can't be changed (immutable)**. The same `+=` symbol changes the object when it is mutable, and when it is immutable it moves the name to a different object holding the result.

## Names first

- **Mutable**: an object whose contents can be changed after it is made. Lists (list), dictionaries (dict) and sets (set).
- **Immutable**: an object whose contents can't be changed once made. Integers (int), floating-point numbers (float), true/false (bool), strings (str), tuples (tuple), frozen sets (frozenset) and None.
- **Container**: an object that holds other objects. Lists, tuples, dictionaries and sets are containers.
- **Hash**: an integer computed from an object's contents. Dictionaries and sets use it to pick the slot where a value is stored.
- **Hashable**: an object whose hash never changes while it lives. It can be a dictionary key or a set element. Most immutable built-in objects are hashable; mutable containers are not. A tuple is hashable only if everything inside it is hashable.
- **Augmented assignment**: statements such as `+=` and `-=`. The official reference says the operation is done "in-place" when possible. In-place means changing the object directly instead of making a new one, and only a mutable object can do that.

The picture to keep: an immutable object is a **printed book**. To change one letter you have to print a new copy. A mutable object is a **whiteboard**. You erase and rewrite it right there. If several people are looking at the same whiteboard, everyone sees what one person changed.

## Where we start

We'll use `+=` once on each of two pairs of names. One pair holds an int, the other a list.

```python
n = 5; m = n
n += 1
L = [1]; M = L
L += [2]
L = L + [3]
```

A semicolon (;) puts two statements on one line. Before anything runs there are no names at all. The second name of each pair (m, M) is a watcher: it stays on the original object and will show the change if that object gets changed.

## Step by step

The rules:

1. **On a mutable object, `+=` changes the object itself.** The tags stay put.
2. **On an immutable object, `+=` moves only the tag on the left to a different object holding the result.** The original object stays as it was.
3. **Adding two lists with `+` always builds a new list, even though lists are mutable.**

::: sketch
```json
{"caption": "+= on an int moves the tag; += on a list changes the object", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "n = 5; m = n", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "n = 5; m = n", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "n is m → True", "tone": "blue", "size": 20}, {"id": "h1", "type": "text", "x": 24, "y": 76, "label": "int: can't be changed (immutable)", "tone": "mute", "size": 18}, {"id": "div", "type": "line", "x": 24, "y": 222, "x2": 616, "y2": 222, "tone": "mute"}, {"id": "h2", "type": "text", "x": 24, "y": 246, "label": "list: can be changed (mutable)", "tone": "mute", "size": 18}, {"id": "oint0", "type": "box", "x": 330, "y": 152, "w": 120, "h": 46, "label": "5", "tone": "red"}, {"id": "tn", "type": "box", "x": 40, "y": 99, "w": 70, "h": 42, "label": "n", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "tm", "type": "box", "x": 40, "y": 159, "w": 70, "h": 42, "label": "m", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "an", "type": "arrow", "x": 114, "y": 120, "x2": 324, "y2": 167, "tone": "red"}, {"id": "am", "type": "arrow", "x": 114, "y": 180, "x2": 324, "y2": 181, "tone": "red"}], "note": "One int object, **5**, carries two tags, n and m. There is one box, so ==n is m is True==.", "guess": {"ask": "After n += 1, what does m point at?", "choices": ["5", "6"], "answer": ["5"]}}, {"title": "n += 1", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "n += 1", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "n is m → False", "tone": "blue", "size": 20}, {"id": "oint0", "type": "box", "x": 330, "y": 152, "w": 120, "h": 46, "label": "5", "tone": "ink"}, {"id": "oint1", "type": "box", "x": 330, "y": 92, "w": 120, "h": 46, "label": "6", "tone": "red"}, {"id": "an", "type": "arrow", "x": 114, "y": 120, "x2": 324, "y2": 107, "tone": "red"}, {"id": "am", "type": "arrow", "x": 114, "y": 180, "x2": 324, "y2": 181, "tone": "ink"}], "note": "Ints **can't be changed (immutable)**. So n += 1 doesn't turn 5 into 6; it moves only the tag n to the result, a **different object, 6**. m still points at 5."}, {"title": "L = [1]; M = L", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "L = [1]; M = L", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "L is M → True", "tone": "blue", "size": 20}, {"id": "oint1", "type": "box", "x": 330, "y": 92, "w": 120, "h": 46, "label": "6", "tone": "ink"}, {"id": "olist0", "type": "box", "x": 330, "y": 322, "w": 200, "h": 46, "label": "① [1]", "tone": "red"}, {"id": "tL", "type": "box", "x": 40, "y": 264, "w": 70, "h": 42, "label": "L", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "tM", "type": "box", "x": 40, "y": 329, "w": 70, "h": 42, "label": "M", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "an", "type": "arrow", "x": 114, "y": 120, "x2": 324, "y2": 107, "tone": "ink"}, {"id": "aL", "type": "arrow", "x": 114, "y": 285, "x2": 324, "y2": 337, "tone": "red"}, {"id": "aM", "type": "arrow", "x": 114, "y": 350, "x2": 324, "y2": 351, "tone": "red"}], "note": "The list object **①** carries two tags, L and M. Same shape as the ints above.", "guess": {"ask": "After L += [2], which list do you see through M?", "choices": ["[1]", "[1, 2]"], "answer": ["[1, 2]"]}}, {"title": "L += [2]", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "L += [2]", "tone": "red", "size": 22}, {"id": "olist0", "type": "box", "x": 330, "y": 322, "w": 200, "h": 46, "label": "① [1, 2]", "tone": "red"}, {"id": "aL", "type": "arrow", "x": 114, "y": 285, "x2": 324, "y2": 337, "tone": "ink"}, {"id": "aM", "type": "arrow", "x": 114, "y": 350, "x2": 324, "y2": 351, "tone": "ink"}], "note": "Lists **can be changed (mutable)**. So L += [2] makes no new box; it grows ① **itself**. Through M you also see [1, 2], and ==L is M is still True==.", "guess": {"ask": "After L = L + [3], which list do you see through M?", "choices": ["[1, 2]", "[1, 2, 3]"], "answer": ["[1, 2]"]}}, {"title": "L = L + [3]", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "L = L + [3]", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "L is M → False", "tone": "blue", "size": 20}, {"id": "olist0", "type": "box", "x": 330, "y": 322, "w": 200, "h": 46, "label": "① [1, 2]", "tone": "ink"}, {"id": "olist1", "type": "box", "x": 330, "y": 257, "w": 200, "h": 46, "label": "② [1, 2, 3]", "tone": "red"}, {"id": "aL", "type": "arrow", "x": 114, "y": 285, "x2": 324, "y2": 272, "tone": "red"}], "note": "Adding two lists with + always builds a **new list**. New list ② appears and only the tag L moves. M stays on ① and still shows [1, 2]."}]}
```
:::

Blue cells are name tags and the boxes on the right are objects. Red marks what this line changed, and the blue text at the top is Python's own answer at that moment. Notice that the top half (ints) gets a new box, while in the bottom half (lists) the second step grows the same box.

Now let's check with the `id()` function. If the id stays the same, the same object was changed; if it differs, the tag moved to another object. A string (immutable) is included too.

```python
n = 5; m = n; before = id(n)
n += 1
print(n, m, id(n) == before)

s = "ab"; t = s; before = id(s)
s += "c"
print(s, t, id(s) == before)

L = [1]; M = L; before = id(L)
L += [2]
print(L, M, id(L) == before)
L = L + [3]
print(L, M, L is M)
```

Output

```text
6 5 False
abc ab False
[1, 2] [1, 2] True
[1, 2, 3] [1, 2] False
```

For the int and the string, the id changed after `+=` (a different object); for the list it stayed the same (the same object was changed). The addition on the last line built a new object even for a list.

## Why it works

Dictionaries and sets show why immutable objects need to exist.

1. A dictionary computes a hash from a key's **contents** to pick the slot for its value.
2. To look a key up, it does the same computation and goes straight to that slot. That's why lookup takes about one step on average, however many keys there are.
3. If a key's contents changed after it went in, its hash would change too, and the lookup would go to the wrong slot. The stored value would be lost for good.
4. So Python refuses lists as keys and accepts tuples, which can't change. A tuple `(0, 0)` built later has the same contents, so it has the same hash and is found.

```python
visited = set()
try:
    visited.add([0, 0])
except TypeError as e:
    print("TypeError:", e)
visited.add((0, 0))
print((0, 0) in visited, hash((0, 0)) == hash((0, 0)))
```

Output

```text
TypeError: unhashable type: 'list'
True True
```

The word unhashable in the error message means "its hash can't be computed". Immutable objects have another advantage: they're safe to share. The three slots of `[0] * 3` all point at the same object 0, but 0 can't be changed. So putting a new value into one slot only makes that slot point at another object.

::: why
Dictionaries and sets are fast because of one promise: "same contents, same slot". That promise only holds if the contents never change. That promise is exactly why immutability is needed.
:::

## Where it breaks

- **A 2D list that shares its rows**: the expression `[[0] * 3] * 3` points at one row list three times. The row is mutable, so changing one cell shows up in all three rows. Use the expression `[[0] * 3 for _ in range(3)]`, which builds a fresh row each time.
- **A tuple holding a mutable object**: a tuple only fixes *which* objects it holds. A list inside it can still be changed, and so such a tuple is not hashable.
- **The `t[0] += [9]` trap**: the inner list grows in place **first**, and only then does putting it back into the tuple slot raise TypeError. You get an error, yet the value changed. This case is in the official FAQ.

```python
bad = [[0] * 3] * 3
bad[0][0] = 1
good = [[0] * 3 for _ in range(3)]
good[0][0] = 1
print(bad)
print(good)

t = ([1, 2], 3)
try:
    t[0] += [9]
except TypeError as e:
    print("TypeError:", e)
print(t)
```

Output

```text
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
TypeError: 'tuple' object does not support item assignment
([1, 2, 9], 3)
```

- **String `+=` inside a loop**: strings are immutable, so in principle every step makes a new string. CPython sometimes grows it in place when only one name points at it, but the language doesn't promise that. Collect the pieces in a list and join them once with `"".join(pieces)`.

## Compared with

:::: compare
::: col
**List (mutable)**

- Change after making: yes (`append`, `+=`, `L[0] = 9`)
- Dictionary key or set element: no
- Several names on it: a change made through one is seen by all
- Good for: lists that keep changing, stacks, queues
:::
::: col
**Tuple (immutable)**

- Change after making: no (TypeError)
- Dictionary key or set element: yes (if everything inside is hashable)
- Several names on it: safe, since it can't change
- Good for: coordinates `(r, c)`, several values returned by a function
:::
::::

Strings and ints are on the tuple side. Sets are on the list side, and their immutable version is the frozen set (frozenset).

::: fold
**If you know JavaScript**

Do the same things in JavaScript and the results split in two places.

```js
let a = [1];
a += [2];                 // += on arrays turns both into strings and joins them
console.log(a, typeof a);

const m = new Map();
m.set([0, 0], 1);
console.log(m.get([0, 0]));   // a new array is a different object, so it isn't found
m.set("0,0", 1);
console.log(m.get("0,0"));    // that's why JavaScript code builds string keys

const c = [1];
c.push(2);                // const still lets the object change
console.log(c);
```

Output

```text
12 string
undefined
1
[ 1, 2 ]
```

- **The `+=` symbol**: on a Python list it grows the list in place, like the `extend` method. On JavaScript arrays it turns both into strings and joins them into the single string `"12"`.
- **Key comparison**: a JavaScript Map compares array keys by "same object?", so coordinates had to become `"r,c"` strings. Python tuple keys are compared by contents, so there's no need.
- **const and immutability**: a JavaScript const declaration only stops the name from moving; the object can still change. Python has no const, and immutability comes from the **type**, as with tuples and strings. The closest thing in JavaScript is the `Object.freeze` function.
- **Same in both**: strings and numbers are immutable in both languages, and an array or list changed inside a function shows the change outside.
:::

## Check yourself

::: check
Run the three lines `a = (1, 2)`, `b = a`, `a += (3,)`. What is b, and why?

Still `(1, 2)`. Tuples are immutable, so the `+=` symbol builds a new tuple `(1, 2, 3)` and moves only the tag a. b keeps pointing at the original tuple.
:::

::: check
When you record visited cells of a grid in a set, why must each coordinate be a tuple rather than a list? Explain it with hashes.

A set picks the slot from a hash of the element's contents. A list's contents can change later, so its hash isn't fixed, and Python refuses it (unhashable). A tuple's contents are fixed, so its hash is fixed too, and a freshly built tuple with the same coordinates finds it.
:::

::: check
Rebuild it without looking: draw the name-tag picture for the five lines by hand, and for each line write "moved to another object" or "changed the original object".

The lines that move to another object are `n += 1` (int) and `L = L + [3]` (addition). Only one line changes the original object: `L += [2]` (list). The other two lines just put the first tags on.
:::
