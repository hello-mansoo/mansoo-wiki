---
{
  "title": "Type hints",
  "summary": "Notes that say which type you expect. Python doesn't check them while running; a checker tool reads them."
}
---
## Why bother?

Looking only at `def solve(graph, start):`, can you tell whether graph is a dict or a list, or whether start is a string or an int? As code grows, mistakes like "did I pass the string `"1"` or the int 1 here?" only show up when you run it.

A type hint writes the expected type into the code. People, editors and checker tools read it and catch mistakes **before you run anything**. But there is one fact you must know: **Python itself does not check hints while running.** This page shows exactly that, in a picture.

## Names first

- **Type**: the kind of a value, such as an integer (`int`), a string (`str`), a list (`list`) or a dictionary (`dict`).
- **Type hint, annotation**: a type written next to a name, as in `x: int` or `def f(a: str) -> int:`. What follows the arrow (`->`) is the type of the value returned.
- **The `__annotations__` attribute**: the dict where a function or module stores its hints.
- **Static type checker**: a tool that only reads the code, never runs it, and finds places that disagree with the hints. mypy and pyright are two; you install them separately.
- **Generic**: a hint that also says what is inside, like `list[int]`. Putting brackets straight on the built-in `list` and `dict` works from 3.9 (PEP 585). Before that you wrote `typing.List[int]`.
- **Union**: a hint meaning "one of these". `Optional[int]` means int or None, and from 3.10 you can also write `int | None` (PEP 604).

A PEP is a Python Enhancement Proposal. As an analogy, a type hint is a "fragile" sticker on a parcel. It doesn't change what's inside the box; it only helps if someone (a checker) reads it.

## Step by step

We take an eight-line file (`hint.py`) and handle it twice: once we run it with Python, once we check it with mypy. Lines 6 and 7 deliberately use values that disagree with the hints.

```python
def shortest(dist: dict[str, int], start: str) -> int:
    return dist[start]

n: int = 0
print(shortest({"a": 3}, "a"))
print(shortest({7: 3}, 7))          # not the hinted types
n = "ten"                             # not the hinted type
print(n, shortest.__annotations__)
```

Output

```text
3
3
ten {'dist': dict[str, int], 'start': <class 'str'>, 'return': <class 'int'>}
```

::: sketch
```json
{"caption": "Python runs the file; the type checker (mypy) only reads it", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "setup", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "The same hint.py goes to two tools", "tone": "ink", "size": 20}, {"id": "hl", "type": "text", "x": 24, "y": 72, "label": "Run with Python", "size": 20}, {"id": "hr", "type": "text", "x": 336, "y": 72, "label": "Check with mypy (no run)", "size": 20}, {"id": "div", "type": "line", "x": 320, "y": 56, "x2": 320, "y2": 400, "tone": "gray"}], "note": "On the left, Python **runs** the file. On the right, mypy **only reads** the same file. Let's follow the same lines side by side.", "guess": {"ask": "On line 1 (def), what does Python do with the hints?", "choices": ["checks the types", "just stores them"], "answer": ["just stores them"]}}, {"title": "line 1, def", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "1: def shortest(dist: dict[str, int], start: str) -> int:", "tone": "red", "size": 18}, {"id": "ann", "type": "box", "x": 24, "y": 92, "w": 280, "h": 46, "label": "hints stored: dist, start, return", "tone": "red", "size": 18}, {"id": "sig1", "type": "text", "x": 336, "y": 104, "label": "dist: dict[str, int]", "tone": "red", "size": 18}, {"id": "sig2", "type": "text", "x": 336, "y": 130, "label": "start: str   → int", "tone": "red", "size": 18}], "note": "When the function is made, Python evaluates the hints and ==just stores them== in a dict called `__annotations__`. mypy reads them and remembers 'first argument: a dict with str keys, second: a str'."}, {"title": "line 4", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "4: n: int = 0", "tone": "red", "size": 18}, {"id": "ann", "type": "box", "x": 24, "y": 92, "w": 280, "h": 46, "label": "hints stored: dist, start, return", "tone": "ink", "size": 18}, {"id": "sig1", "type": "text", "x": 336, "y": 104, "label": "dist: dict[str, int]", "tone": "ink", "size": 18}, {"id": "sig2", "type": "text", "x": 336, "y": 130, "label": "start: str   → int", "tone": "ink", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → 0", "tone": "red", "size": 18}, {"id": "nt", "type": "box", "x": 336, "y": 152, "w": 280, "h": 46, "label": "n is an int", "tone": "red", "size": 18}], "note": "Python attaches the name n to 0. mypy remembers 'only ints may go in n'."}, {"title": "line 5", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "5: print(shortest({\"a\": 3}, \"a\"))", "tone": "red", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → 0", "tone": "ink", "size": 18}, {"id": "nt", "type": "box", "x": 336, "y": 152, "w": 280, "h": 46, "label": "n is an int", "tone": "ink", "size": 18}, {"id": "o5", "type": "text", "x": 32, "y": 228, "label": "prints: 3", "tone": "red", "size": 18}, {"id": "r5", "type": "text", "x": 344, "y": 228, "label": "line 5: OK", "tone": "blue", "size": 18}], "note": "Called as hinted. Python prints 3, and mypy says **OK**.", "guess": {"ask": "What does Python do with line 6, shortest({7: 3}, 7)?", "choices": ["stops with TypeError", "prints 3 anyway"], "answer": ["prints 3 anyway"]}}, {"title": "line 6", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "6: print(shortest({7: 3}, 7))", "tone": "red", "size": 18}, {"id": "o5", "type": "text", "x": 32, "y": 228, "label": "prints: 3", "tone": "ink", "size": 18}, {"id": "o6", "type": "text", "x": 32, "y": 264, "label": "prints: 3", "tone": "red", "size": 18}, {"id": "r6", "type": "text", "x": 344, "y": 264, "label": "line 6: 2 errors (dict key, argument)", "tone": "red", "size": 18}], "note": "The key and the argument are ints. Python never looks at hints, so it ==prints 3 anyway==. mypy flags **2 errors** without running anything.", "guess": {"ask": "How does mypy see line 7, n = \"ten\"?", "choices": ["OK", "error"], "answer": ["error"]}}, {"title": "line 7", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "7: n = \"ten\"", "tone": "red", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → 'ten'", "tone": "red", "size": 18}, {"id": "o6", "type": "text", "x": 32, "y": 264, "label": "prints: 3", "tone": "ink", "size": 18}, {"id": "r6", "type": "text", "x": 344, "y": 264, "label": "line 6: 2 errors (dict key, argument)", "tone": "ink", "size": 18}, {"id": "r7", "type": "text", "x": 344, "y": 300, "label": "line 7: 1 error (assignment)", "tone": "red", "size": 18}], "note": "A string goes into a name hinted as int. Python just moves the name; mypy flags an **assignment error**."}, {"title": "line 8, end", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "8: print(n, shortest.__annotations__)", "tone": "red", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → 'ten'", "tone": "ink", "size": 18}, {"id": "o8", "type": "text", "x": 32, "y": 300, "label": "prints: ten + hint dict", "tone": "red", "size": 18}, {"id": "r7", "type": "text", "x": 344, "y": 300, "label": "line 7: 1 error (assignment)", "tone": "ink", "size": 18}, {"id": "ls", "type": "box", "x": 24, "y": 340, "w": 280, "h": 50, "label": "ran to the end, 0 stops", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rs", "type": "box", "x": 336, "y": 340, "w": 280, "h": 50, "label": "0 runs, 3 errors", "tone": "red", "fill": "hachure", "size": 18}], "note": "Python ran to the end and ==never stopped== because of a hint. mypy ran nothing and found **3 errors**."}]}
```
:::

The left side runs, the right side checks. Red marks what this line changed.

Here is mypy checking the same file, using mypy 1.19.1 installed in a Python 3.9 virtual environment.

```text
$ python -m mypy hint.py
hint.py:6: error: Dict entry 0 has incompatible type "int": "int"; expected "str": "int"  [dict-item]
hint.py:6: error: Argument 2 to "shortest" has incompatible type "int"; expected "str"  [arg-type]
hint.py:7: error: Incompatible types in assignment (expression has type "str", variable has type "int")  [assignment]
Found 3 errors in 1 file (checked 1 source file)
```

Python ran to the end. mypy ran nothing and pointed at three places (two on line 6, one on line 7).

## Why it works

1. Python uses dynamic typing. Any object can be attached to a name, and the type lives with the object, not the name.
2. Checking hints while running would cost time on every call and break the huge amount of code written without hints. So PEP 484 made hints **optional and not enforced at run time**.
3. Instead, hints are kept as objects for tools to use. mypy reads the source and checks it; the `@dataclass` decorator reads the stored hints while running and builds fields from them.

## Where it breaks

- **Which syntax you can use depends on the version.** Writing a union with a vertical bar, `int | None`, works from 3.10. On 3.9, the `def` statement evaluates the hint the moment it runs, and you get a TypeError.

```python
try:
    exec("def f(x: int | None) -> int:\n    return 0 if x is None else x")
except TypeError as e:
    print("TypeError on 3.9:", e)
```

Output

```text
TypeError on 3.9: unsupported operand type(s) for |: 'type' and 'NoneType'
```

- Put `from __future__ import annotations` at the top of the file and the hints are stored as strings instead of being evaluated, so the code runs on 3.9 too.

```python
from __future__ import annotations
def f(x: int | None) -> int:
    return 0 if x is None else x
print(f(None), f.__annotations__)
```

Output

```text
0 {'x': 'int | None', 'return': 'int'}
```

- **From 3.14, hints are evaluated late.** According to the official What's New in 3.14, PEP 649 and PEP 749 evaluate hints only when they are needed. The examples on this page were run on 3.9 only.
- **On coding-test judges, hints neither help nor hurt much.** Speed and results are the same, and if the judge's Python is old, newer syntax can even cause errors. Programmers' `solution` function sometimes comes with hints already written; you can follow them or ignore them, and the code still runs.

## Compared with

:::: compare
::: col
**Running with Python**

Actually runs the file from the top. Hints are evaluated and stored, never enforced. If a value disagrees with a hint but the operation still works on it, Python just does it.
:::
::: col
**A type checker (mypy)**

Reads the file without running a single line. It checks that the hints agree with each other and reports the line numbers that don't. It can't know values that only exist at run time (input, file contents); it trusts the hints.
:::
::::

::: fold
**If you know JavaScript**

TypeScript also throws types away when it runs. Node 26 strips the types from a `.ts` file and runs it directly, so a TypeScript file with the same mistakes also printed 3, 3 and the string. Checking is done by a separate tool such as `tsc`.

- Same: neither checks types while running; a separate tool (mypy ↔ tsc) does the checking.
- Different 1: TypeScript types are erased before running and leave no trace. Python hints stay in the `__annotations__` attribute and can be read while running.
- Different 2: TypeScript is structural by default: if the shape (the properties) matches, it's the same type. Python checkers go by class name by default, and look at shape only when you write "any object with these methods will do" with a `typing.Protocol` class.
:::

## Check yourself

::: check
What does Python do with the call `f("ab")` on `def f(x: int) -> int: return x * 2`?

It doesn't check hints, so it just runs and returns the string `'abab'`. Passing a string where an int was hinted is caught only by a checker such as mypy.
:::

::: check
Why does `def f(x: list[int] | None):` fail on a Python 3.9 judge, and what are two ways to fix it?

The vertical-bar union starts in 3.10, so 3.9 raises a TypeError the moment it evaluates the hint. Write `Optional[list[int]]` (imported from `typing`), or put `from __future__ import annotations` at the top of the file.
:::

::: check
Rebuild it without looking: write the first line, with hints, of a breadth-first search function that takes a graph `dict[int, list[int]]` and a start vertex int and returns the visit order `list[int]`.

`def bfs(graph: dict[int, list[int]], start: int) -> list[int]:`. From 3.9 you can put brackets straight on the built-in `list` and `dict`.
:::
