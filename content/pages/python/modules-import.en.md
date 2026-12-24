---
{
  "title": "Modules and import",
  "summary": "import finds a module once, runs it once, keeps it in a cache, and attaches your name to that module object."
}
---
## Why bother?

Once your code is split across files, questions pop up. How do you use a function from another file? If you import twice, does the file run twice? Why doesn't a value brought in with `from m import x` change? Why did saving a practice file as `random.py` break the standard module?

All of these answers come from **one fixed sequence** that import follows. This page walks through it step by step.

## Names first

- **Module**: the object you get by running one `.py` file. The file's top-level names become the module's attributes.
- **Package**: a folder that holds modules. You step into it with a dot, as in `import a.b`.
- **Namespace**: a table of "name → object". Every module has one.
- **The `sys.modules` cache**: a dict of modules already loaded. Module name → module object.
- **The `sys.path` list**: the folders searched for module files. The first one is the folder of the file you ran.
- **The `__name__` variable**: the module's name. In the file you ran directly it is the string `"__main__"`; in an imported file it is the module's name.

As an analogy, think of borrowing from a library. First you check your own desk (the cache) for a book you already borrowed; if it isn't there, you scan the shelf list (`sys.path`) from the front and take the first copy you find. Ask for the same book again and you just use the one on your desk.

## Step by step

We create a `counter.py` file in a temporary folder and import it three times. At first the cache has no counter, and my namespace has no name counter either.

```python
import os, sys, tempfile
d = tempfile.mkdtemp()
with open(os.path.join(d, "counter.py"), "w") as f:
    f.write('print("  counter.py ran, __name__ =", __name__)\n'
            'count = 0\n'
            'def bump():\n'
            '    global count\n'
            '    count += 1\n')
sys.path.append(d)                       # search this folder too (end of the list)
print("at first:", "counter" in sys.modules)
import counter
import counter as again                  # second time: it does not run
from counter import count, bump
print(counter is again, "counter" in sys.modules)
bump(); bump()
print(counter.count, count)
```

Output

```text
at first: False
  counter.py ran, __name__ = counter
True True
2 0
```

::: sketch
```json
{"caption": "import counter: check the cache, search sys.path in order, run once, attach a name", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "start", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "just before import counter", "tone": "mute", "size": 20}, {"id": "hns", "type": "text", "x": 24, "y": 66, "label": "my namespace", "tone": "mute", "size": 18}, {"id": "hsm", "type": "text", "x": 344, "y": 66, "label": "sys.modules (cache)", "tone": "mute", "size": 18}, {"id": "hsp", "type": "text", "x": 344, "y": 166, "label": "sys.path (searched in order)", "tone": "mute", "size": 18}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "no counter", "tone": "ink", "size": 18}, {"id": "p0", "type": "text", "x": 344, "y": 196, "label": "① the running file's folder", "tone": "ink", "size": 18}, {"id": "p1", "type": "text", "x": 344, "y": 226, "label": "② python39.zip", "tone": "ink", "size": 18}, {"id": "p2", "type": "text", "x": 344, "y": 256, "label": "③ lib/python3.9 (stdlib)", "tone": "ink", "size": 18}, {"id": "p3", "type": "text", "x": 344, "y": 286, "label": "④ lib-dynload", "tone": "ink", "size": 18}, {"id": "p4", "type": "text", "x": 344, "y": 316, "label": "⑤ site-packages", "tone": "ink", "size": 18}, {"id": "p5", "type": "text", "x": 344, "y": 346, "label": "⑥ temp folder d", "tone": "ink", "size": 18}], "note": "Nothing imported yet. The cache (`sys.modules`) has no counter, and my namespace has no name counter. Bottom right is this Mac's real `sys.path` list.", "guess": {"ask": "Where does import counter look first?", "choices": ["the sys.path list", "the sys.modules cache"], "answer": ["the sys.modules cache"]}}, {"title": "check cache", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "import counter", "tone": "red", "size": 20}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "no counter", "tone": "red", "size": 18}], "note": "import looks at the **cache** first. counter is ==not== in the `sys.modules` dict, so the file has to be found."}, {"title": "search sys.path", "add": [{"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "no counter", "tone": "ink", "size": 18}, {"id": "p0", "type": "text", "x": 344, "y": 196, "label": "① the running file's folder  ✗", "tone": "gray", "size": 18}, {"id": "p1", "type": "text", "x": 344, "y": 226, "label": "② python39.zip  ✗", "tone": "gray", "size": 18}, {"id": "p2", "type": "text", "x": 344, "y": 256, "label": "③ lib/python3.9 (stdlib)  ✗", "tone": "gray", "size": 18}, {"id": "p3", "type": "text", "x": 344, "y": 286, "label": "④ lib-dynload  ✗", "tone": "gray", "size": 18}, {"id": "p4", "type": "text", "x": 344, "y": 316, "label": "⑤ site-packages  ✗", "tone": "gray", "size": 18}, {"id": "p5", "type": "text", "x": 344, "y": 346, "label": "⑥ temp folder d  ✓ counter.py", "tone": "red", "size": 18}], "note": "It walks `sys.path` **from the front**, one entry at a time. ①–⑤ have no counter.py; ⑥, appended at the end, has it. ==The first hit wins==."}, {"title": "register and run", "add": [{"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → module", "tone": "red", "size": 18}, {"id": "p5", "type": "text", "x": 344, "y": 346, "label": "⑥ temp folder d  ✓ counter.py", "tone": "ink", "size": 18}, {"id": "mod", "type": "box", "x": 174, "y": 92, "w": 158, "h": 118, "tone": "red"}, {"id": "modt", "type": "text", "x": 186, "y": 114, "label": "module counter", "size": 18, "tone": "red"}, {"id": "modc", "type": "text", "x": 186, "y": 150, "label": "count → 0", "size": 18, "tone": "ink"}, {"id": "modb", "type": "text", "x": 186, "y": 184, "label": "bump → function", "size": 18}, {"id": "out", "type": "text", "x": 24, "y": 404, "label": "printed: counter.py run (once)", "tone": "red", "size": 18}], "note": "A new **module object** is made and registered in the cache first, then counter.py runs ==once, top to bottom==. The file's top-level names (count, bump) become the module's attributes."}, {"title": "attach a name", "add": [{"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → module", "tone": "ink", "size": 18}, {"id": "mod", "type": "box", "x": 174, "y": 92, "w": 158, "h": 118, "tone": "ink"}, {"id": "modt", "type": "text", "x": 186, "y": 114, "label": "module counter", "size": 18, "tone": "ink"}, {"id": "out", "type": "text", "x": 24, "y": 404, "label": "printed: counter.py run (once)", "tone": "ink", "size": 18}, {"id": "tc", "type": "box", "x": 24, "y": 96, "w": 92, "h": 38, "label": "counter", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "ac", "type": "arrow", "x": 118, "y": 115, "x2": 170, "y2": 128, "tone": "red"}], "note": "Last, the name **counter** is attached in my namespace, pointing at that module. An import is an assignment in the end.", "guess": {"ask": "Does import counter as again run counter.py again?", "choices": ["yes, again", "no"], "answer": ["no"]}}, {"title": "second import", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "import counter as again", "tone": "red", "size": 20}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → module", "tone": "blue", "size": 18}, {"id": "ac", "type": "arrow", "x": 118, "y": 115, "x2": 170, "y2": 128, "tone": "ink"}, {"id": "ta", "type": "box", "x": 24, "y": 158, "w": 92, "h": 38, "label": "again", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "aa", "type": "arrow", "x": 118, "y": 177, "x2": 170, "y2": 172, "tone": "red"}], "note": "This time the cache ==has it==. No search, no run: one more name, again, is attached to **the same module**."}, {"title": "from import", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "from counter import count, bump", "tone": "red", "size": 20}, {"id": "sm", "type": "box", "x": 344, "y": 84, "w": 272, "h": 46, "label": "counter → module", "tone": "ink", "size": 18}, {"id": "aa", "type": "arrow", "x": 118, "y": 177, "x2": 170, "y2": 172, "tone": "ink"}, {"id": "tn", "type": "box", "x": 24, "y": 262, "w": 92, "h": 38, "label": "count", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "zero", "type": "circle", "x": 226, "y": 281, "r": 24, "label": "0", "tone": "red", "size": 20}, {"id": "an", "type": "arrow", "x": 118, "y": 281, "x2": 198, "y2": 281, "tone": "red"}, {"id": "tb", "type": "box", "x": 24, "y": 322, "w": 92, "h": 38, "label": "bump", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bt", "type": "text", "x": 128, "y": 341, "label": "→ the module's function", "tone": "red", "size": 18}], "note": "from import attaches my name to the object the module's name points at **right now**. My count points at the int 0; bump points at the same function.", "guess": {"ask": "After bump() twice, what does my count point at?", "choices": ["0", "2"], "answer": ["0"]}}, {"title": "bump() twice", "add": [{"id": "code", "type": "text", "x": 24, "y": 28, "label": "bump(); bump()", "tone": "red", "size": 20}, {"id": "modc", "type": "text", "x": 186, "y": 150, "label": "count → 2", "size": 18, "tone": "red"}, {"id": "zero", "type": "circle", "x": 226, "y": 281, "r": 24, "label": "0", "tone": "ink", "size": 20}, {"id": "an", "type": "arrow", "x": 118, "y": 281, "x2": 198, "y2": 281, "tone": "ink"}, {"id": "bt", "type": "text", "x": 128, "y": 341, "label": "→ the module's function", "tone": "ink", "size": 18}], "note": "bump() moves **the module's** count to 1, then 2. Ints are immutable, so only that name moves to a new object. My count ==still points at 0==."}]}
```
:::

Red marks what changed in this step; a gray ✗ is a folder that was searched but had no file. Blue boxes are my names.

The "ran" line appeared only once. And the module attribute (`counter.count`) is 2 while my name count is 0.

## Why it works

1. **Why a cache**: running the module again on every import would be slow, and the module's state (count) would be created anew each time, so different files would see different values. So the first import stores it in the cache, and later imports get the same object.
2. **Why it is registered before running**: a module's code may, in a roundabout way, import itself again. The official docs explain that registering it first prevents endless recursion and loading it twice.
3. **Why from import sees the old value**: `from counter import count` means "attach my name count to the object counter.count points at right now (0)". Later, `count += 1` inside the module moves **only the module's name** to a new object, because ints are immutable.
4. **Why write `if __name__ == "__main__":`**: code that should run only when you run the file directly (tests, reading input) gets skipped when the file is imported.

## Where it breaks

- **A file named like a standard module**: the first entry of `sys.path` is the folder of the file you ran, so a `random.py` in that folder is found before the standard random module. Below, the `random.randint` function is gone. Don't save practice files as heapq.py, bisect.py and the like.

```python
import os, subprocess, sys, tempfile
d = tempfile.mkdtemp()
with open(os.path.join(d, "random.py"), "w") as f:
    f.write("print('my own random.py was loaded')\n")
with open(os.path.join(d, "main.py"), "w") as f:
    f.write("import random\nprint(hasattr(random, 'randint'))\nprint(__name__)\n")
r = subprocess.run([sys.executable, "main.py"], cwd=d, capture_output=True, text=True)
print(r.stdout + r.stderr)
```

Output

```text
my own random.py was loaded
False
__main__
```

- **If you need the latest value**, bring the module in with `import counter` instead of from import, and read through the module each time as `counter.count`.
- **Circular import**: if two modules (a.py, b.py) import each other, one of them receives a module that hasn't finished running. Reading a name that doesn't exist yet raises ImportError or AttributeError.
- **Editing a file and importing again changes nothing.** That's the cache. In an interactive session, use the `importlib.reload` function.

## Compared with

:::: compare
::: col
**`import counter`**

Attaches one name of mine (counter) to the module object. Each time you read `counter.count`, you see the module's current value.
:::
::: col
**`from counter import count`**

Attaches my name (count) to whatever the module's name pointed at in that moment. If the module's name moves later, my name doesn't follow.
:::
::::

::: fold
**If you know JavaScript**

- Same: Node also runs a module once and caches it. Importing twice gives the same module object.
- Different: ESM's `import { count }` is a **live binding** tied to the exported variable. The same counter written as ESM and run on Node 26 showed `count` as 2 after two bumps. Python's from import gave 0.
- CommonJS's `const { count } = require(...)` copies the value at that moment, so it stayed at 0, like Python.
- Where to look: Node walks up the folders looking in `node_modules`; Python goes through `sys.path` from the front.
:::

## Check yourself

::: check
If two files each run `import counter`, how many times does the print inside counter.py run?

Once. The first import registers the module in the `sys.modules` cache, and every later import gets that registered object.
:::

::: check
After `from counter import count`, calling `counter.bump()` leaves my name count unchanged. Explain why with a name-tag picture.

My name count was attached to the int object 0 at import time. bump only moves the name count in the module's namespace to a new int object; it never touches the name in my namespace.
:::

::: check
Rebuild it without looking: write the last two lines of a file that calls `solve()` only when run directly, not when imported.

Put `if __name__ == "__main__":` and, indented under it, the call `solve()`. Run directly, `__name__` is the string `"__main__"`; imported, it's the module's name, so the call is skipped.
:::
