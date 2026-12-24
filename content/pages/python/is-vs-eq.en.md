---
{
  "title": "is and ==",
  "summary": "== asks whether the contents are equal; is asks whether it's the same object. Apart from checking for None, you almost always want ==."
}
---
## Why bother?

Are two lists with exactly the same contents "the same"? Python splits that question in two. The `==` operator asks whether the contents are equal; the `is` operator asks whether it's the same object. Mix them up and you get a bug that passes tests with small numbers and fails only with big ones.

## Names first

- **Equality, the `==` operator**: asks whether two objects have equal values. The object's `__eq__` method decides the answer.
- **Identity, the `is` operator**: asks whether two names point at the same object. Same as comparing `id(a) == id(b)`.
- **Small integer cache**: CPython (the most widely used Python implementation) makes the int objects from −5 to 256 in advance and reuses them. It is an implementation detail, not a language rule (C API docs).

As an analogy, `==` asks "do these two books say the same thing?", and `is` asks "is this that very book?". Two copies of the same edition have equal contents but are different books.

## Step by step

We start with three lines of lists, then compare the ints 256 and 257, made while running, with the same two questions.

::: sketch
```json
{"caption": "is and == seen as names pointing at objects, plus the small-int cache (a CPython detail)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "a = [1, 2]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "a = [1, 2]", "tone": "red", "size": 22}, {"id": "h1", "type": "text", "x": 40, "y": 76, "label": "names", "tone": "mute", "size": 18}, {"id": "h2", "type": "text", "x": 330, "y": 76, "label": "objects", "tone": "mute", "size": 18}, {"id": "o0", "type": "box", "x": 330, "y": 113, "w": 200, "h": 54, "label": "① [1, 2]", "tone": "red", "size": 22}, {"id": "ta", "type": "box", "x": 40, "y": 99, "w": 64, "h": 42, "label": "a", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "aa", "type": "arrow", "x": 108, "y": 120, "x2": 324, "y2": 132, "tone": "red"}], "note": "A list object ① is made, and the name a points at it."}, {"title": "b = a", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "b = a", "tone": "red", "size": 22}, {"id": "o0", "type": "box", "x": 330, "y": 113, "w": 200, "h": 54, "label": "① [1, 2]", "tone": "ink", "size": 22}, {"id": "aa", "type": "arrow", "x": 108, "y": 120, "x2": 324, "y2": 132, "tone": "ink"}, {"id": "tb", "type": "box", "x": 40, "y": 169, "w": 64, "h": 42, "label": "b", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ab", "type": "arrow", "x": 108, "y": 190, "x2": 324, "y2": 150, "tone": "red"}], "note": "No copy. The name b points at **the same object ①**.", "guess": {"ask": "After c = [1, 2], how many object boxes are there?", "choices": ["1", "2"], "answer": ["2"]}}, {"title": "c = [1, 2]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "c = [1, 2]", "tone": "red", "size": 22}, {"id": "ab", "type": "arrow", "x": 108, "y": 190, "x2": 324, "y2": 150, "tone": "ink"}, {"id": "o1", "type": "box", "x": 330, "y": 253, "w": 200, "h": 54, "label": "② [1, 2]", "tone": "red", "size": 22}, {"id": "tc", "type": "box", "x": 40, "y": 259, "w": 64, "h": 42, "label": "c", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ac", "type": "arrow", "x": 108, "y": 280, "x2": 324, "y2": 280, "tone": "red"}], "note": "A list with the same contents is ==made anew==. The name c points at a different object ②.", "guess": {"ask": "What are a == c and a is c?", "choices": ["True, True", "True, False", "False, False"], "answer": ["True, False"]}}, {"title": "compare", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "compare", "tone": "ink", "size": 22}, {"id": "o1", "type": "box", "x": 330, "y": 253, "w": 200, "h": 54, "label": "② [1, 2]", "tone": "ink", "size": 22}, {"id": "ac", "type": "arrow", "x": 108, "y": 280, "x2": 324, "y2": 280, "tone": "ink"}, {"id": "r0", "type": "text", "x": 24, "y": 356, "label": "a == c → True", "tone": "blue", "size": 20}, {"id": "r1", "type": "text", "x": 229, "y": 356, "label": "a is c → False", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 434, "y": 356, "label": "a is b → True", "tone": "blue", "size": 20}], "note": "`==` asks whether the **contents** are equal; `is` asks whether it's **the same object**. a and c have equal contents but are different objects, so the answers split.", "guess": {"ask": "Make int(\"256\") twice. How many objects?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "256 twice", "remove": ["o0", "ta", "aa", "tb", "ab", "o1", "tc", "ac", "r0", "r1", "r2"], "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x = int(\"256\"); y = int(\"256\")", "tone": "red", "size": 22}, {"id": "cache", "type": "text", "x": 330, "y": 194, "label": "256 made in advance by CPython", "tone": "mute", "size": 18}, {"id": "c256", "type": "box", "x": 330, "y": 118, "w": 120, "h": 54, "label": "256", "tone": "red", "size": 22}, {"id": "tx", "type": "box", "x": 40, "y": 89, "w": 64, "h": 42, "label": "x", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ax", "type": "arrow", "x": 108, "y": 110, "x2": 324, "y2": 137, "tone": "red"}, {"id": "ty", "type": "box", "x": 40, "y": 149, "w": 64, "h": 42, "label": "y", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ay", "type": "arrow", "x": 108, "y": 170, "x2": 324, "y2": 153, "tone": "red"}, {"id": "rx", "type": "text", "x": 480, "y": 145, "label": "x is y → True", "tone": "blue", "size": 20}], "note": "Made at run time, yet ==the same object==. CPython makes the ints from −5 to 256 in advance and reuses them. This is an **implementation detail**.", "guess": {"ask": "Make int(\"257\") twice. How many objects?", "choices": ["1", "2"], "answer": ["2"]}}, {"title": "257 twice", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "p = int(\"257\"); q = int(\"257\")", "tone": "red", "size": 22}, {"id": "c256", "type": "box", "x": 330, "y": 118, "w": 120, "h": 54, "label": "256", "tone": "ink", "size": 22}, {"id": "ax", "type": "arrow", "x": 108, "y": 110, "x2": 324, "y2": 137, "tone": "ink"}, {"id": "ay", "type": "arrow", "x": 108, "y": 170, "x2": 324, "y2": 153, "tone": "ink"}, {"id": "op", "type": "box", "x": 330, "y": 223, "w": 120, "h": 54, "label": "257", "tone": "red", "size": 22}, {"id": "tp", "type": "box", "x": 40, "y": 229, "w": 64, "h": 42, "label": "p", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ap", "type": "arrow", "x": 108, "y": 250, "x2": 324, "y2": 250, "tone": "red"}, {"id": "oq", "type": "box", "x": 330, "y": 293, "w": 120, "h": 54, "label": "257", "tone": "red", "size": 22}, {"id": "tq", "type": "box", "x": 40, "y": 299, "w": 64, "h": 42, "label": "q", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "aq", "type": "arrow", "x": 108, "y": 320, "x2": 324, "y2": 320, "tone": "red"}, {"id": "rp", "type": "text", "x": 470, "y": 270, "label": "p is q → False", "tone": "red", "size": 20}, {"id": "rq", "type": "text", "x": 470, "y": 302, "label": "p == q → True", "tone": "blue", "size": 20}], "note": "257 is outside the cache, so each one is a **new object**. Equal values, so `==` is True; different objects, so `is` is False."}]}
```
:::

Blue boxes are names and the boxes on the right are objects. Red marks what this line changed. Object numbers follow the order they were made.

```python
a = [1, 2]
b = a
c = [1, 2]
print(a == c, a is c, a is b)
print(int("256") is int("256"), int("257") is int("257"), int("257") == int("257"))
x = None
print(x is None)
nan = float("nan")
print(nan == nan, nan is nan, nan in [nan])
```

Output

```text
True False True
True False True
True
False True True
```

The second line is the trap. 256 comes from the cache as the same object, so `is` says True; each 257 is a new object, so it says False. The values are equal in both cases.

## Where it breaks

- **Don't compare values with `is`.** It only happens to work for small numbers. Since 3.8, using `is` with a literal, as in `x is 5`, raises a SyntaxWarning.
- **Check for None with `is`.** That's PEP 8's advice. None is a single object (a singleton), and a class can change what `==` means with its `__eq__` method.
- **Not a number (NaN)**: `nan == nan` is False, yet `nan in [nan]` is True. A list's membership test checks for the same object first (comparisons docs).

```python
import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    compile("x = 5\nprint(x is 5)", "<example>", "exec")
print(w[0].category.__name__, w[0].message)
```

Output

```text
SyntaxWarning "is" with a literal. Did you mean "=="?
```

::: fold
**If you know JavaScript**

- JavaScript's `===` acts like Python's `is` for arrays and objects, and like Python's `==` for numbers and strings. `[1, 2] === [1, 2]` is false. Python splits the two questions into two operators.
- In both languages NaN is not equal to itself, and the `Object.is` function is close to Python's `is`.
- Membership tests differ. `[NaN].includes(NaN)` is true and `[NaN].indexOf(NaN)` is −1. Python's `in` finds it when it's the same object.
:::

## Check yourself

::: check
After `a = [1]` and `b = [1]`, what are `a == b` and `a is b`? And after `b = a`?

At first True and False (equal contents, different objects). After `b = a` they are the same object, so both are True.
:::

::: check
Give two reasons to write `if x is None:` instead of `if x == None:`.

None is a single object, so asking about identity is exact; and a class that defines `__eq__` can change what `==` returns.
:::
