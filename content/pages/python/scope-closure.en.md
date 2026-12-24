---
{
  "title": "Scope and closures: LEGB · nonlocal · closure",
  "summary": "The rule that looks names up local → enclosing function → global → built-in, and functions that remember outer variables."
}
---
## Why bother?

You put `count = 0` outside a function and run one line, `count += 1`, inside it. Why does the program stop? This `UnboundLocalError` error is one of the most common ones people meet when they start with Python. You run into it every time you count things in a recursive search or make a function remember some state.

Two things are enough to avoid it: **where** a name is looked up, and **when** a name becomes local.

## Names first

- **Scope**: the stretch of code where a name is visible. In Python only **modules, functions and classes** create a new scope. `if` and `for` blocks do not.
- **The LEGB rule**: the order in which names are looked up: Local (the current function) → Enclosing (the surrounding outer function) → Global (the module) → Built-in (names like `len` and `print`).
- **The `global` declaration**: says "in this function, use this name as the module's name".
- **The `nonlocal` declaration**: says "use this name from the nearest enclosing function" (PEP 3104, from Python 3).
- **Closure**: an inner function that comes back still remembering local names of its outer function. The remembered names live in small slots called **cells**.

As a picture, LEGB is the **layers of an onion**. The search starts at the innermost layer and moves out one layer at a time. It stops as soon as it finds the name, so the same name further out stays hidden.

## Step by step

We follow the moment the function `inner` reads x and len in the code below. The module has x = "G", and the outer function `outer` has x = "E". Nothing is assigned inside `inner` at all.

::: sketch
```json
{"caption": "inner() finding names in the order L → E → G → B", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "four namespaces", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "inside inner(): print(x, len)", "tone": "ink", "size": 20}, {"id": "bxB", "type": "box", "x": 14, "y": 56, "w": 612, "h": 330, "tone": "ink"}, {"id": "lbB", "type": "text", "x": 28, "y": 76, "label": "B built-in: len, print …", "tone": "ink", "size": 18}, {"id": "bxG", "type": "box", "x": 34, "y": 96, "w": 572, "h": 280, "tone": "ink"}, {"id": "lbG", "type": "text", "x": 48, "y": 116, "label": "G module: x = 'G', outer", "tone": "ink", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "ink"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E outer(): x = 'E', inner", "tone": "ink", "size": 18}, {"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "ink"}, {"id": "lbL", "type": "text", "x": 88, "y": 196, "label": "L inner(): no local names", "tone": "ink", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "names to find: x, len", "tone": "red", "size": 24}], "note": "This is the moment inner() runs. From the outside in there are four layers of names: **B** (built-in), **G** (module), **E** (the enclosing function outer) and **L** (the current function inner). Names are looked up ==from the inside out==.", "guess": {"ask": "Where is x looked for first?", "choices": ["L", "E", "G", "B"], "answer": ["L"]}}, {"title": "x: check L", "add": [{"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "red"}, {"id": "mkL", "type": "text", "x": 420, "y": 196, "label": "x? none", "tone": "mute", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "looking for: x", "tone": "red", "size": 24}], "note": "x is looked for first in L (inner's local names). inner never assigns to x, so it is **not there**.", "guess": {"ask": "If L has no x, where next?", "choices": ["E", "G", "B"], "answer": ["E"]}}, {"title": "x: found in E", "add": [{"id": "mkG", "type": "text", "x": 420, "y": 116, "label": "not checked", "tone": "mute", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "blue"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E outer(): x = 'E', inner", "tone": "blue", "size": 18}, {"id": "mkE", "type": "text", "x": 420, "y": 156, "label": "x = 'E' ✓", "tone": "blue", "size": 18}, {"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "ink"}, {"id": "res", "type": "text", "x": 100, "y": 306, "label": "→ 'E' (stops at E)", "tone": "blue", "size": 22}], "note": "The next layer, E (outer), has x = 'E'. The search ==stops right there==, so G's x = 'G' is never even looked at.", "guess": {"ask": "Is len in L or E?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "len: L, E", "remove": ["mkG", "res"], "add": [{"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "red"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E outer(): x = 'E', inner", "tone": "ink", "size": 18}, {"id": "mkE", "type": "text", "x": 420, "y": 156, "label": "len? none", "tone": "mute", "size": 18}, {"id": "mkL", "type": "text", "x": 420, "y": 196, "label": "len? none", "tone": "mute", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "looking for: len", "tone": "red", "size": 24}], "note": "len is in neither L nor E. The search moves outward one layer at a time, in the same order."}, {"title": "len: G", "add": [{"id": "bxG", "type": "box", "x": 34, "y": 96, "w": 572, "h": 280, "tone": "red"}, {"id": "mkG", "type": "text", "x": 420, "y": 116, "label": "len? none", "tone": "mute", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "ink"}], "note": "G (the module) has no len either. Its only names are x and outer.", "guess": {"ask": "If G has no len either, where is it found?", "choices": ["B", "NameError"], "answer": ["B"]}}, {"title": "len: found in B", "add": [{"id": "bxB", "type": "box", "x": 14, "y": 56, "w": 612, "h": 330, "tone": "blue"}, {"id": "lbB", "type": "text", "x": 28, "y": 76, "label": "B built-in: len, print …", "tone": "blue", "size": 18}, {"id": "mkB", "type": "text", "x": 420, "y": 76, "label": "len ✓", "tone": "blue", "size": 18}, {"id": "bxG", "type": "box", "x": 34, "y": 96, "w": 572, "h": 280, "tone": "ink"}, {"id": "res", "type": "text", "x": 100, "y": 306, "label": "→ <built-in function len>", "tone": "blue", "size": 22}], "note": "The last layer, B (built-in), has the len function. If a name is in none of the four layers, you get NameError.", "guess": {"ask": "In a function that does count += 1, which layer does count belong to?", "choices": ["L (local)", "G (module)"], "answer": ["L (local)"]}}, {"title": "count += 1", "remove": ["mkB", "mkE"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "inside visit_bad(): count += 1", "tone": "red", "size": 20}, {"id": "bxB", "type": "box", "x": 14, "y": 56, "w": 612, "h": 330, "tone": "ink"}, {"id": "lbB", "type": "text", "x": 28, "y": 76, "label": "B built-in: len, print …", "tone": "ink", "size": 18}, {"id": "lbG", "type": "text", "x": 48, "y": 116, "label": "G module: count = 0", "tone": "ink", "size": 18}, {"id": "mkG", "type": "text", "x": 420, "y": 116, "label": "not checked", "tone": "mute", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "mute"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E (no enclosing function)", "tone": "mute", "size": 18}, {"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "red"}, {"id": "lbL", "type": "text", "x": 88, "y": 196, "label": "L visit_bad(): count ← local", "tone": "ink", "size": 18}, {"id": "mkL", "type": "text", "x": 420, "y": 196, "label": "no value yet", "tone": "red", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "looking for: count", "tone": "red", "size": 24}, {"id": "res", "type": "text", "x": 100, "y": 306, "label": "→ UnboundLocalError", "tone": "red", "size": 22}], "note": "Now a different function. If **count is assigned** anywhere in a function, Python decides before running that count is ==a local name for the whole function==. So it ignores G's count = 0, tries to read a local count that has no value yet, and raises UnboundLocalError."}]}
```
:::

A red border is the layer being checked; blue is the layer where the name was found. The small text on the right is what each layer gave. The last scene is a different function with the one line `count += 1`.

```python
x = "G"
def outer():
    x = "E"
    def inner():
        print("x found by inner:", x, "/ len:", len)
    inner()
outer()

count = 0
def visit_bad():
    count += 1          # there is an assignment, so count is local
try:
    visit_bad()
except UnboundLocalError as e:
    print("UnboundLocalError:", e)
```

Output

```text
x found by inner: E / len: <built-in function len>
UnboundLocalError: local variable 'count' referenced before assignment
```

That message is from Python 3.9. Python 3.12 reports the same error as "cannot access local variable 'count' where it is not associated with a value".

Now **a closure remembering state**. The `step` function returned by the `make_counter` function keeps the outer count in a cell.

| Event | c's cell count | d's cell count | Returned |
|---|---|---|---|
| `c = make_counter()` | **0** | | |
| `c()` | **1** | | 1 |
| `c()` | **2** | | 2 |
| `d = make_counter()` | 2 | **0 (new cell)** | |
| `d()` | 2 | **1** | 1 |
| `c()` | **3** | 1 | 3 |

```python
def make_counter():
    count = 0
    def step():
        nonlocal count      # assign to the outer function's count
        count += 1
        return count
    return step

c = make_counter()
print(c(), c())
d = make_counter()          # new call = new cell
print(d(), c())
print(c.__code__.co_freevars, c.__closure__[0].cell_contents)
```

Output

```text
1 2
1 3
('count',) 3
```

## Why it works

1. Python has no separate keyword for declaring a local variable. So it decides "is this a local name?" by **whether the function assigns to it**.
2. If that decision changed line by line, the same line would sometimes mean the outer name and sometimes the inner one, which nobody could predict. So it is made once for the whole function, before it runs (at compile time).
3. As a result, assigning to an outer name requires saying so. That is what the `global` and `nonlocal` declarations do. Just reading a name, or changing an object as in `lst.append(1)`, is not assignment, so no declaration is needed.
4. Every call to a function creates a new local namespace. So calling the `make_counter` function twice gives two cells, and c and d count separately.

## Where it breaks

- **There is no block scope**: a name made inside an `if` or `for` stays after the block ends. A loop variable keeps its last value too.
- **Late binding**: a closure reads the cell's **current value**. lambda functions made in a loop all see the value left after the loop ends.
- **Change an object instead of assigning**: put a list `[0]` in the name count and grow it with `count[0] += 1`; the name itself is never assigned, so no nonlocal is needed. Still, the better way is to send the value back with a `return` statement and pick it up outside.

::: fold
**If you know JavaScript**

- **Same**: closures remember outer variables the same way. If a `let x` declaration sits lower in a function, reading x above it throws ReferenceError (the Temporal Dead Zone). That is the same idea as Python's UnboundLocalError.
- **Different**: JavaScript declares local names with the `let` keyword, so assigning without a declaration changes the outer variable. In Python the assignment itself is the local declaration, so you need a `nonlocal` or `global` declaration.
- **Block scope**: JavaScript's `let` creates a scope per block; Python scopes are per function.
:::

## Check yourself

::: check
The module has the line `total = 0`, and you call one function, `def add_all(nums): for x in nums: total += x`. What happens, and how do you fix it?

The assignment `total += x` makes total a local name of add_all, so the first pass raises UnboundLocalError. Putting a `global total` declaration on the function's first line works. Better still, return the sum with a `return` statement and take it outside as `total = add_all(...)`.
:::

::: check
Explain in your own words why c and d, made by calling `make_counter()` twice, do not affect each other's counts.

Each call creates a new local namespace for make_counter, and a new count cell with it. c and d each remember a different cell.
:::

::: check
Rebuild it without looking: write the `make_counter` function with nonlocal again, then say which error appears, and why, if you delete the nonlocal line.

Without nonlocal, the assignment `count += 1` makes count a local name of step. It tries to read count before any value was put in, so UnboundLocalError is raised.
:::
