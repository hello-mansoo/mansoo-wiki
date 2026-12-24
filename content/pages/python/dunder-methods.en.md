---
{
  "title": "Classes and special (dunder) methods",
  "summary": "How syntax such as +, ==, <, len and for turns into calls to an object's __name__ methods."
}
---
## Why bother?

How do you add, sort and put into a set the Point objects you made yourself? In Python, `x + y`, `x == y`, `x < y`, `len(x)`, `for v in x` and `print(x)` all turn into **calls to methods with fixed names**.

Know that rule and your own objects can be sorted, pushed onto heaps, put in sets and printed nicely. Don't, and you meet things like "TypeError when I put my object in a set" or "printing shows `<__main__.Point object at 0x…>`".

## Names first

- **Class**: a mold for making objects. An **instance** is one object made from that mold.
- **`self`**: the first parameter a method receives. The instance the method was called on arrives here.
- **Special method**: a method whose name has two underscores before and after. From "double underscore" people also call them **dunder methods**.
- **`__init__` method**: fills in a new instance's attributes. **`__repr__` method**: returns the display string a developer sees.
- **Operator overloading**: deciding what operators like `+` and `<` mean for your class.
- **Hashable**: able to give a hash value that never changes. Hashable objects can be dictionary keys and set members.

Think of special methods as **a plug standard**. Fit your appliance with the right plug (a name such as `__lt__`) and it goes straight into wall sockets like sorting or sets.

## Step by step

We start with one class, Point, that defines five special methods. From there we make a point, add, compare, sort, print, and put one into a set. Each piece of syntax is one event.

::: sketch
```json
{"caption": "Each piece of syntax becomes one special-method call: Point(1, 2), +, ==, sorted, print, a set", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "class Point", "add": [{"id": "l1", "type": "text", "x": 24, "y": 24, "label": "what I write", "tone": "mute", "size": 18}, {"id": "l2", "type": "text", "x": 24, "y": 100, "label": "what Python calls", "tone": "mute", "size": 18}, {"id": "l3", "type": "text", "x": 24, "y": 176, "label": "result", "tone": "mute", "size": 18}, {"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "—", "tone": "mute", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "—", "tone": "mute", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "—", "tone": "mute", "size": 19}, {"id": "lt", "type": "text", "x": 24, "y": 254, "label": "special methods of class Point", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 24, "y": 280, "w": 186, "h": 38, "label": "__init__", "tone": "ink", "size": 18}, {"id": "m1", "type": "box", "x": 222, "y": 280, "w": 186, "h": 38, "label": "__repr__", "tone": "ink", "size": 18}, {"id": "m2", "type": "box", "x": 420, "y": 280, "w": 186, "h": 38, "label": "__eq__", "tone": "ink", "size": 18}, {"id": "m3", "type": "box", "x": 24, "y": 326, "w": 186, "h": 38, "label": "__add__", "tone": "ink", "size": 18}, {"id": "m4", "type": "box", "x": 222, "y": 326, "w": 186, "h": 38, "label": "__lt__", "tone": "ink", "size": 18}, {"id": "m5", "type": "box", "x": 420, "y": 326, "w": 186, "h": 38, "label": "__hash__ = None", "tone": "mute", "size": 18}], "note": "Class Point defines five special methods. Because it defines `__eq__`, ==hashing is switched off== (`__hash__ = None`, the faded box).", "guess": {"ask": "Writing Point(1, 2), which method does Python call?", "choices": ["__init__", "__repr__", "__add__"], "answer": ["__init__"]}}, {"title": "Point(1, 2)", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "p = Point(1, 2)", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "Point.__init__(p, 1, 2)", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "p.__dict__ → {'x': 1, 'y': 2}", "tone": "blue", "size": 19}, {"id": "m0", "type": "box", "x": 24, "y": 280, "w": 186, "h": 38, "label": "__init__", "tone": "red", "size": 18}], "note": "Calling the class makes a new object, then calls `__init__`. Its first argument (self) is that new object, p. The attribute table `p.__dict__` gets filled.", "guess": {"ask": "Which method does p + q become?", "choices": ["__add__", "__eq__", "__lt__"], "answer": ["__add__"]}}, {"title": "p + q", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "p + q", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "type(p).__add__(p, q)", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "Point(4, 6)", "tone": "blue", "size": 19}, {"id": "m0", "type": "box", "x": 24, "y": 280, "w": 186, "h": 38, "label": "__init__", "tone": "ink", "size": 18}, {"id": "m3", "type": "box", "x": 24, "y": 326, "w": 186, "h": 38, "label": "__add__", "tone": "red", "size": 18}], "note": "The `+` operator looks up `__add__` ==on the type== of the left object and calls it. The result is a brand-new Point."}, {"title": "==", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "p == Point(1, 2)", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "p.__eq__(Point(1, 2))", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "True", "tone": "blue", "size": 19}, {"id": "m2", "type": "box", "x": 420, "y": 280, "w": 186, "h": 38, "label": "__eq__", "tone": "red", "size": 18}, {"id": "m3", "type": "box", "x": 24, "y": 326, "w": 186, "h": 38, "label": "__add__", "tone": "ink", "size": 18}], "note": "The `==` operator calls `__eq__`. The contents (x, y) match, so it is **True**. The `is` operator, which asks 'same object?', still says False.", "guess": {"ask": "Which method does sorted([q, p]) call to compare items?", "choices": ["__eq__", "__lt__", "__add__"], "answer": ["__lt__"]}}, {"title": "sorted", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "sorted([q, p])", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "p.__lt__(q) → True", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "[Point(1, 2), Point(3, 4)]", "tone": "blue", "size": 19}, {"id": "m2", "type": "box", "x": 420, "y": 280, "w": 186, "h": 38, "label": "__eq__", "tone": "ink", "size": 18}, {"id": "m4", "type": "box", "x": 222, "y": 326, "w": 186, "h": 38, "label": "__lt__", "tone": "red", "size": 18}], "note": "sorted compares items only with `<`, so `__lt__` is called. Sorting these two, CPython asked 'is the later item (p) < the earlier one (q)?'."}, {"title": "print(p)", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "print(p)", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "no __str__ → p.__repr__()", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "Point(1, 2)", "tone": "blue", "size": 19}, {"id": "m1", "type": "box", "x": 222, "y": 280, "w": 186, "h": 38, "label": "__repr__", "tone": "red", "size": 18}, {"id": "m4", "type": "box", "x": 222, "y": 326, "w": 186, "h": 38, "label": "__lt__", "tone": "ink", "size": 18}], "note": "print needs a string, so it looks for `__str__`; when there is none it uses `__repr__` ==instead==. That is why Point(1, 2) is printed.", "guess": {"ask": "What happens if you put p in a set, {p}?", "choices": ["it goes in", "TypeError"], "answer": ["TypeError"]}}, {"title": "{p}", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "{p}", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "hash(p): __hash__ = None", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "TypeError: unhashable type: 'Point'", "tone": "blue", "size": 19}, {"id": "m1", "type": "box", "x": 222, "y": 280, "w": 186, "h": 38, "label": "__repr__", "tone": "ink", "size": 18}, {"id": "m5", "type": "box", "x": 420, "y": 326, "w": 186, "h": 38, "label": "__hash__ = None", "tone": "red", "size": 18}], "note": "A set needs a hash. Defining `__eq__` set the hash to None, so this raises **TypeError**."}]}
```
:::

Red boxes are the expression I wrote and the method call it turned into. In the bottom rows, the matching red box is the method that really ran.

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __repr__(self):
        return f"Point({self.x}, {self.y})"
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)
    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)
    def __lt__(self, other):
        return (self.x, self.y) < (other.x, other.y)

p, q = Point(1, 2), Point(3, 4)
print(p.__dict__)
print(p + q, p == Point(1, 2), p is Point(1, 2), p < q)
print(sorted([q, p]), Point.__add__(p, q))
```

Output

```text
{'x': 1, 'y': 2}
Point(4, 6) True False True
[Point(1, 2), Point(3, 4)] Point(4, 6)
```

The pairs you will meet most often:

| What I write | What Python calls | If not defined |
|---|---|---|
| `p + q` | `__add__` | TypeError |
| `p == r` | `__eq__` | compares identity (`is`) |
| `p < q`, `sorted`, `heappush` | `__lt__` | TypeError |
| `print(p)`, `str(p)` | `__str__`, else `__repr__` | `<… object at 0x…>` |
| `len(b)`, `b[0]`, `for x in b` | `__len__`, `__getitem__`, `__iter__` | TypeError |
| `{p}`, `d[p]` | `__hash__` | hashes by identity |

## Why it works

1. `+` adds integers and joins strings because each type has its own `__add__`. Opening the same rule to your classes lets tools such as sorted, heapq, sets and for treat your objects just like built-in types.
2. A method is an ordinary function attached to the class, and `p.f()` is short for `Point.f(p)`. That is why you write `self` yourself. The `Point.__add__(p, q)` call in the output proves it.
3. The docs promise that "objects which compare equal have the same hash value". If equality is by content but the hash stays by address, that promise breaks, so defining `__eq__` makes Python switch hashing off.

## Where it breaks

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)
print(Point.__hash__)                  # defining only __eq__ makes it None
try:
    {Point(1, 2)}
except TypeError as e:
    print("TypeError:", e)

class Plain:
    def __init__(self, v):
        self.v = v
a = Plain(1)
print(a == Plain(1), a == a, repr(a).startswith("<__main__.Plain object at 0x"))

from dataclasses import dataclass
@dataclass(frozen=True, order=True)    # writes __init__, __repr__, __eq__, __lt__, __hash__ for you
class P2:
    x: int
    y: int
print(P2(1, 2), {P2(1, 2), P2(1, 2)}, sorted([P2(3, 0), P2(1, 9)]))
try:
    P2(1, 2).x = 5
except Exception as e:
    print(type(e).__name__, e)
```

Output

```text
None
TypeError: unhashable type: 'Point'
False True True
P2(x=1, y=2) {P2(x=1, y=2)} [P2(x=1, y=9), P2(x=3, y=0)]
FrozenInstanceError cannot assign to field 'x'
```

- **A class that defines only `__eq__` can't go into sets or be a dictionary key.** Also define `__hash__` from fields that never change, or use `@dataclass(frozen=True)`.
- **Without `__eq__`**, two objects with the same content are not equal unless they are the same object. That is the first value on the third line.
- **Without `__repr__`**, printing shows a memory address. Define it first when debugging.
- **In coding tests** a tuple `(x, y)` is shorter and already supports equality, ordering and hashing.

::: fold
**If you know JavaScript**

- JavaScript has no operator overloading. Adding two objects that have a `toString()` method with `p + q` turns them into strings: "Point(1, 2)Point(3, 4)".
- `===` only checks for the same object; content comparison needs your own function. Python's `==` can compare contents through `__eq__`.
- A `Set` counts objects with equal contents separately if they are different objects (size 2). A Python set decides equality with `__eq__` and `__hash__`.
- `this` arrives automatically, while Python writes `self` explicitly as the first parameter.
:::

## Check yourself

::: check
What is the least you must define so that `sorted(points)` sorts a list of Points without a TypeError?

Just `__lt__`, because sorting compares items only with `<`. If you'd rather not touch the class, pass `key=lambda p: (p.x, p.y)`.
:::

::: check
You defined `__eq__`, and now `visited.add(point)` raises TypeError. Explain why, and the fix, in your own words.

To keep the promise that equal objects have equal hashes, Python switched hashing off (`__hash__ = None`). Define a `__hash__` that hashes x and y and never change them, or use `@dataclass(frozen=True)`.
:::

::: check
Rebuild it without looking: write a class `Bag` with `__init__`, `__len__` and `__iter__` so that `len(b)` and `list(b)` work.

In `__init__`, set `self.items = list(items)`; `__len__` returns `len(self.items)`; `__iter__` returns `iter(self.items)`.
:::
