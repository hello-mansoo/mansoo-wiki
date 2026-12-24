---
{
  "title": "Function arguments: *args · **kwargs · default arguments",
  "summary": "The order in which passed arguments fill the parameter slots, and the rule that a default is made only once."
}
---
## Why bother?

Lines like `print(*ans)`, `sorted(a, key=len, reverse=True)` and `def solve(*args):` are confusing the first time: what do the stars and equals signs mean? Once you know the rule for which name inside the function each passed value lands in, they read at a glance.

There is also a trap. Write `def add(x, box=[])` and values put in by an earlier call stay around for the next one. "When is the default made?" explains why.

## Names first

- **Parameter**: a name written in the function definition. An **argument** is a value passed in the call.
- **Positional argument**: an argument that fills slots in order. A **keyword argument** fills a slot by name, like `key=len`.
- **Default value**: the value used when no argument arrives. It is computed **once**, at the moment the `def` statement runs.
- **The `*args` parameter**: a tuple that gathers leftover positional arguments. **The `**kwargs` parameter** is a dict that gathers leftover keyword arguments. The names args and kwargs are just convention; the stars are what matter.
- **Keyword-only**: a parameter written after `*`. It can only be passed by name.
- **Positional-only**: a parameter written before `/` (from Python 3.8). It can only be passed by position.

As a picture, parameters are **chairs with name tags** and arguments are **guests arriving**. Guests who come in order sit from the front chair on; guests who call out a name sit in the chair with that name.

## Step by step

We call one function, `def f(a, b=2, *args, c, d=4, **kw)`, in the form `f(1, 10, 20, 30, c=3, e=5)`. At first all six parameter slots are empty. We fill them one rule at a time, following the Calls section of the language reference.

::: sketch
```json
{"caption": "The order in which f(1, 10, 20, 30, c=3, e=5) fills the parameter slots", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "start", "add": [{"id": "def", "type": "text", "x": 24, "y": 32, "label": "def f(a, b=2, *args, c, d=4, **kw)", "size": 22}, {"id": "lc", "type": "text", "x": 24, "y": 112, "label": "args", "tone": "mute", "size": 18}, {"id": "ch0", "type": "box", "x": 110, "y": 92, "w": 56, "h": 40, "label": "1", "tone": "ink", "size": 20}, {"id": "ch1", "type": "box", "x": 178, "y": 92, "w": 56, "h": 40, "label": "10", "tone": "ink", "size": 20}, {"id": "ch2", "type": "box", "x": 246, "y": 92, "w": 56, "h": 40, "label": "20", "tone": "ink", "size": 20}, {"id": "ch3", "type": "box", "x": 314, "y": 92, "w": 56, "h": 40, "label": "30", "tone": "ink", "size": 20}, {"id": "ch4", "type": "box", "x": 382, "y": 92, "w": 76, "h": 40, "label": "c=3", "tone": "ink", "size": 20}, {"id": "ch5", "type": "box", "x": 470, "y": 92, "w": 76, "h": 40, "label": "e=5", "tone": "ink", "size": 20}, {"id": "na", "type": "text", "x": 48, "y": 220, "label": "a", "tone": "mute", "size": 18}, {"id": "sa", "type": "box", "x": 40, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nb", "type": "text", "x": 128, "y": 220, "label": "b", "tone": "mute", "size": 18}, {"id": "sb", "type": "box", "x": 120, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nargs", "type": "text", "x": 208, "y": 220, "label": "*args", "tone": "mute", "size": 18}, {"id": "sargs", "type": "box", "x": 200, "y": 236, "w": 118, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nc", "type": "text", "x": 336, "y": 220, "label": "c", "tone": "mute", "size": 18}, {"id": "sc", "type": "box", "x": 328, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nd", "type": "text", "x": 416, "y": 220, "label": "d", "tone": "mute", "size": 18}, {"id": "sd", "type": "box", "x": 408, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nkw", "type": "text", "x": 496, "y": 220, "label": "**kw", "tone": "mute", "size": 18}, {"id": "skw", "type": "box", "x": 488, "y": 236, "w": 118, "h": 52, "label": "·", "tone": "ink", "size": 20}], "note": "On top are the six arguments passed in the call; below are the six parameter slots the definition made. At first every slot is empty (·).", "guess": {"ask": "Which slots do 1 and 10 go to?", "choices": ["a, b", "*args", "a, c"], "answer": ["a, b"]}}, {"title": "positional", "add": [{"id": "ch0", "type": "box", "x": 110, "y": 92, "w": 56, "h": 40, "label": "1", "tone": "red", "size": 20}, {"id": "ch1", "type": "box", "x": 178, "y": 92, "w": 56, "h": 40, "label": "10", "tone": "red", "size": 20}, {"id": "sa", "type": "box", "x": 40, "y": 236, "w": 70, "h": 52, "label": "1", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "sb", "type": "box", "x": 120, "y": 236, "w": 70, "h": 52, "label": "10", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 138, "y": 138, "x2": 75, "y2": 200, "tone": "red"}, {"id": "ar1", "type": "arrow", "x": 206, "y": 138, "x2": 155, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "① positional args fill slots from the front", "tone": "blue", "size": 22}], "note": "The positional arguments **1** and **10** fill the front slots a and b in order. b has a default of 2, but a value arrived, so it is 10.", "guess": {"ask": "Where do the leftover 20, 30 go?", "choices": ["c, d", "*args", "**kw"], "answer": ["*args"]}}, {"title": "*args", "add": [{"id": "ch0", "type": "box", "x": 110, "y": 92, "w": 56, "h": 40, "label": "1", "tone": "mute", "size": 20}, {"id": "ch1", "type": "box", "x": 178, "y": 92, "w": 56, "h": 40, "label": "10", "tone": "mute", "size": 20}, {"id": "ch2", "type": "box", "x": 246, "y": 92, "w": 56, "h": 40, "label": "20", "tone": "red", "size": 20}, {"id": "ch3", "type": "box", "x": 314, "y": 92, "w": 56, "h": 40, "label": "30", "tone": "red", "size": 20}, {"id": "sa", "type": "box", "x": 40, "y": 236, "w": 70, "h": 52, "label": "1", "tone": "ink", "size": 20}, {"id": "sb", "type": "box", "x": 120, "y": 236, "w": 70, "h": 52, "label": "10", "tone": "ink", "size": 20}, {"id": "sargs", "type": "box", "x": 200, "y": 236, "w": 118, "h": 52, "label": "(20, 30)", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 274, "y": 138, "x2": 247, "y2": 200, "tone": "red"}, {"id": "ar1", "type": "arrow", "x": 342, "y": 138, "x2": 271, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "② leftover positional args → *args tuple", "tone": "blue", "size": 22}], "note": "Only a and b are named positional slots. The leftover positional arguments **20** and **30** gather ==in the *args slot as a tuple==.", "guess": {"ask": "Which slot does c=3 go to?", "choices": ["c", "**kw", "*args"], "answer": ["c"]}}, {"title": "keyword c=3", "remove": ["ar1"], "add": [{"id": "ch2", "type": "box", "x": 246, "y": 92, "w": 56, "h": 40, "label": "20", "tone": "mute", "size": 20}, {"id": "ch3", "type": "box", "x": 314, "y": 92, "w": 56, "h": 40, "label": "30", "tone": "mute", "size": 20}, {"id": "ch4", "type": "box", "x": 382, "y": 92, "w": 76, "h": 40, "label": "c=3", "tone": "red", "size": 20}, {"id": "sargs", "type": "box", "x": 200, "y": 236, "w": 118, "h": 52, "label": "(20, 30)", "tone": "ink", "size": 20}, {"id": "sc", "type": "box", "x": 328, "y": 236, "w": 70, "h": 52, "label": "3", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 420, "y": 138, "x2": 363, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "③ a keyword arg goes to the slot with its name", "tone": "blue", "size": 22}], "note": "The keyword argument **c=3** goes to the slot with the same name. c comes after *args, so it is a slot you can fill ==only by name==.", "guess": {"ask": "Where does e=5 go?", "choices": ["d", "**kw", "TypeError"], "answer": ["**kw"]}}, {"title": "**kw", "add": [{"id": "ch4", "type": "box", "x": 382, "y": 92, "w": 76, "h": 40, "label": "c=3", "tone": "mute", "size": 20}, {"id": "ch5", "type": "box", "x": 470, "y": 92, "w": 76, "h": 40, "label": "e=5", "tone": "red", "size": 20}, {"id": "sc", "type": "box", "x": 328, "y": 236, "w": 70, "h": 52, "label": "3", "tone": "ink", "size": 20}, {"id": "skw", "type": "box", "x": 488, "y": 236, "w": 118, "h": 52, "label": "{'e': 5}", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 508, "y": 138, "x2": 547, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "④ keyword args with no slot → **kw dict", "tone": "blue", "size": 22}], "note": "There is no slot named e for **e=5**, so it gathers ==in the **kw slot as a dict==.", "guess": {"ask": "What value does the empty slot d get?", "choices": ["None", "4", "TypeError"], "answer": ["4"]}}, {"title": "defaults", "remove": ["ar0"], "add": [{"id": "ch5", "type": "box", "x": 470, "y": 92, "w": 76, "h": 40, "label": "e=5", "tone": "mute", "size": 20}, {"id": "sd", "type": "box", "x": 408, "y": 236, "w": 70, "h": 52, "label": "4", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "skw", "type": "box", "x": 488, "y": 236, "w": 118, "h": 52, "label": "{'e': 5}", "tone": "ink", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "⑤ empty slots take their defaults", "tone": "blue", "size": 22}], "note": "Only d is still empty. d has the default **4**, so that is used. An empty slot with no default would be a TypeError."}, {"title": "all filled", "add": [{"id": "sd", "type": "box", "x": 408, "y": 236, "w": 70, "h": 52, "label": "4", "tone": "ink", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "no empty slot left: run the body", "tone": "blue", "size": 22}], "note": "Every slot is filled, so the function body runs with these values. Printed: a=1 b=10 args=(20, 30) c=3 d=4 kw={'e': 5}."}]}
```
:::

Red arrows show the arguments moved by this rule; faded boxes are arguments that already found their place. The blue text at the bottom is the rule in use.

If an empty slot with no default is left over, or a slot would get a value twice, you get a TypeError.

```python
def f(a, b=2, *args, c, d=4, **kw):
    print(f"a={a} b={b} args={args} c={c} d={d} kw={kw}")

f(1, 10, 20, 30, c=3, e=5)
f(1, c=3)
for call in (lambda: f(1), lambda: f(1, a=2, c=3)):
    try:
        call()
    except TypeError as e:
        print("TypeError:", e)
nums, opts = [4, 8, 6], {"c": 3, "e": 5}
f(*nums, **opts)            # in a call, * and ** work the other way: "spread"
print(*nums, sep=", ")
```

Output

```text
a=1 b=10 args=(20, 30) c=3 d=4 kw={'e': 5}
a=1 b=2 args=() c=3 d=4 kw={}
TypeError: f() missing 1 required keyword-only argument: 'c'
TypeError: f() got multiple values for argument 'a'
a=4 b=8 args=(6,) c=3 d=4 kw={'e': 5}
4, 8, 6
```

## Why it works

1. **Why a default is made only once**: the reference says "default parameter values are evaluated from left to right when the function definition is executed". The object hangs on the function object (the `f.__defaults__` attribute), and every call points at that same object.
2. An integer or string default cannot be changed, so it causes no trouble. Only list or dict defaults get changed and pile up traces.
3. **Why the star both gathers and spreads**: `*args` in a definition means "gather leftover positional arguments into a tuple"; `*nums` in a call means "spread this list out as positional arguments". Same symbol, opposite direction.
4. **Why keyword-only exists**: if options are taken only by name, you can reorder them later without breaking the code that calls the function.

## Where it breaks

- **Mutable defaults**: make the default `None` and build a new list on each call.
- **The `key` and `reverse` arguments of the `sorted` function are keyword-only**, so always name them.
- **Positional-only**: a and b in `def g(a, b, /)` can only be passed by position. Passing them by name is a TypeError.

```python
def add(x, box=[]):          # the default list is made once, when def runs
    box.append(x)
    return box
print(add(1), add(2), add.__defaults__)

def add2(x, box=None):       # use None and make a new list per call
    if box is None:
        box = []
    box.append(x)
    return box
print(add2(1), add2(2))

try:
    sorted([3, 1], lambda x: -x)     # key passed by position
except TypeError as e:
    print("TypeError:", e)

def g(a, b, /):              # before / means positional only (from 3.8)
    return a + b
try:
    g(a=1, b=2)
except TypeError as e:
    print("TypeError:", e)
```

Output

```text
[1, 2] [1, 2] ([1, 2],)
[1] [2]
TypeError: sorted expected 1 argument, got 2
TypeError: g() got some positional-only arguments passed as keyword arguments: 'a, b'
```

On the first line the `add(1)` call and the `add(2)` call return the same list, so both print as [1, 2]: print computes all three values before printing any of them.

::: fold
**If you know JavaScript**

- **Defaults**: JavaScript computes a default like `function add(x, box = [])` again on every call, so two calls give [1] and [2]. Python reuses the same list. This is the biggest difference.
- **Argument counts**: JavaScript fills missing arguments with `undefined` and quietly drops extras. Python stops with TypeError.
- **Rest arguments**: JavaScript's `...rest` parameter is an array; Python's `*args` parameter is a tuple.
- **Keyword arguments**: JavaScript has none, so you passed a `{ w, h }` object and destructured it. Python just names the arguments, as in `area(h=2, w=5)`.
:::

## Check yourself

::: check
Call one function, `def g(a, *rest, k=0)`, in the form `g(1, 2, 3, 4)`. What are a, rest and k?

a is 1, rest is (2, 3, 4) and k is 0. k comes after the star parameter, so it is keyword-only, and rest takes every leftover positional argument.
:::

::: check
Explain with "when is it made?" why the function `def add(x, box=[])` returns [1, 2] on its second call.

The empty list is made once, when the `def` statement runs, and stored on the function object. On every call the parameter box points at that same list, and append changes that object, so the 1 from the first call is still there.
:::

::: check
Rebuild it without looking: draw the six slots from the picture on paper and fill them again for the call `f(5, c=1, d=9, z=0)`.

a=5, b=2 (default), args=(), c=1, d=9, kw={'z': 0}. There is only one positional argument, so b keeps its default and args is an empty tuple.
:::
