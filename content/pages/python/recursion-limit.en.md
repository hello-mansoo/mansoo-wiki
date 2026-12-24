---
{
  "title": "The recursion limit and RecursionError",
  "summary": "Python stops when the call stack grows deeper than a limit. Here is what that limit counts, and what happens when you raise it."
}
---
## Why bother?

Why would a depth-first search (DFS) written with recursion suddenly stop on an input of 1,000 points? DFS is a search that follows one path to its end before backing up.

Recursive code is short and easy to read. But Python stops with a `RecursionError` exception once recursion gets close to 1,000 levels deep. On Python 3.9, the example function on this page first fails at **depth(998)**, not at 1000. We'll count the slots below to see why it's 998. A graph of 1,000 points joined in a single line is already enough to reach that depth.

So you raise the limit with one line, `sys.setrecursionlimit(10**6)`, and now the program can die outright with no error message at all (we'll reproduce this below). You need to know **what the limit counts** and **why it exists** to decide when to raise it and when to switch to a loop.

## Names first

- **Recursion**: a function calling itself again. It's used to solve a big problem by shrinking it into smaller problems of the same shape.
- **Base case**: the case that returns an answer right away without calling again. Without it, recursion never ends.
- **Call stack**: where the running function calls are piled up. The top one is the call running right now.
- **Stack frame**: the record of one call. It holds the local variables and "where to go back to when done". On this page we just call it a "slot".
- **Recursion limit**: the maximum depth of the Python interpreter stack. Read it with the `sys.getrecursionlimit()` function and change it with the `sys.setrecursionlimit(n)` function. The default is 1000.
- **Exception, and `RecursionError`**: an exception is a signal that "the normal flow can't go on", and you can catch and handle it with a `try`/`except` statement. RecursionError is the exception raised when the depth goes over the limit; it is a kind of RuntimeError.
- **C stack and segmentation fault**: CPython, the most widely used implementation of Python, is written in the C language. C function calls also use the stack space the operating system hands out, and going past that space makes the operating system kill the program. That is a segmentation fault.

The picture to keep: the call stack is a **stack of plates**. The plate put on last comes off first. The recursion limit is the shelf height, and RecursionError is Python shouting "stop!" before the plates come crashing down.

## Where we start

To follow every step by eye, we lowered the limit to **8**. The function `depth(n)` calls itself n times and returns n.

```python
import sys
sys.setrecursionlimit(8)          # small on purpose
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
```

The line `0 if n == 0 else 1 + depth(n - 1)` means "0 if n is 0, otherwise 1 + depth(n − 1)". The case n = 0 is the base case.

At the start there is only the module slot (`<module>`), which runs the whole file.

| Call stack (bottom → top) | Depth | Limit |
|---|---|---|
| `<module>` | 1 | 8 |

## Step by step

The rule: **calling a function stacks one slot and adds 1 to the depth. Returning removes one. The moment the depth goes over the limit, RecursionError is raised.** And in Python 3.9 a comparison such as `n == 0` briefly uses one slot inside the C code too.

::: sketch
```json
{"caption": "The call stack piling up and overflowing when depth(6) is called under limit 8", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "start", "add": [{"id": "lim", "type": "line", "x": 150, "y": 99, "x2": 420, "y2": 99, "tone": "red"}, {"id": "f1", "type": "box", "x": 170, "y": 382, "w": 230, "h": 34, "label": "<module>", "tone": "ink", "size": 20}, {"id": "limt", "type": "text", "x": 430, "y": 99, "label": "limit = 8", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "depth 1 · limit 8", "size": 20}], "note": "We lowered the limit to **8** on purpose. Right now there is only the module slot (<module>), which runs the whole file, so the depth is 1.", "guess": {"ask": "When depth(6) has called down to depth(1), what is the depth?", "choices": ["6", "7", "8"], "answer": ["7"]}}, {"title": "depth(6)…depth(1)", "add": [{"id": "f2", "type": "box", "x": 170, "y": 342, "w": 230, "h": 34, "label": "depth(6) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f3", "type": "box", "x": 170, "y": 302, "w": 230, "h": 34, "label": "depth(5) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f4", "type": "box", "x": 170, "y": 262, "w": 230, "h": 34, "label": "depth(4) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f5", "type": "box", "x": 170, "y": 222, "w": 230, "h": 34, "label": "depth(3) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f6", "type": "box", "x": 170, "y": 182, "w": 230, "h": 34, "label": "depth(2) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f7", "type": "box", "x": 170, "y": 142, "w": 230, "h": 34, "label": "depth(1) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "depth(6) → … → depth(1): depth 7", "size": 20}], "note": "Each call stacks one more slot (stack frame) on top. Every yellow slot has stopped halfway through '1 + the result below' and is **waiting**. The depth is 7.", "guess": {"ask": "Does calling depth(0) go over the limit of 8?", "choices": ["yes", "not yet"], "answer": ["not yet"]}}, {"title": "depth(0)", "add": [{"id": "f8", "type": "box", "x": 170, "y": 102, "w": 230, "h": 34, "label": "depth(0)", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "depth(0): depth 8 = limit", "size": 20}], "note": "depth(0) lands on top, so the depth is **8**, equal to the limit. The limit stops you only when you go over it, so this is still fine.", "guess": {"ask": "What happens when depth(0) checks n == 0?", "choices": ["it returns 0", "RecursionError"], "answer": ["RecursionError"]}}, {"title": "n == 0 check", "add": [{"id": "f8", "type": "box", "x": 170, "y": 102, "w": 230, "h": 34, "label": "depth(0)", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f9", "type": "box", "x": 170, "y": 62, "w": 230, "h": 34, "label": "n == 0 check", "tone": "red", "size": 20}, {"id": "err", "type": "text", "x": 430, "y": 66, "label": "RecursionError", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "n == 0 check: depth 9 > limit 8", "size": 20}], "note": "The moment depth(0) checks n == 0, Python 3.9 uses one more slot for the comparison. Depth **9 > 8**, so **RecursionError** is raised."}, {"title": "the error travels", "remove": ["f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "err"], "add": [{"id": "msg1", "type": "text", "x": 40, "y": 190, "label": "RecursionError: maximum recursion depth exceeded", "tone": "red", "size": 18}, {"id": "msg2", "type": "text", "x": 40, "y": 218, "label": "in comparison", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "caught by except: depth 1", "size": 20}], "note": "The error leaves the slots one by one, travels down, and is caught by the except clause in the module slot. The ending **in comparison** says the last slot was a comparison.", "guess": {"ask": "Calling depth(5), at what depth is the comparison?", "choices": ["7", "8", "9"], "answer": ["8"]}}, {"title": "what about depth(5)?", "remove": ["msg1", "msg2"], "add": [{"id": "f2", "type": "box", "x": 170, "y": 342, "w": 230, "h": 34, "label": "depth(5) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f3", "type": "box", "x": 170, "y": 302, "w": 230, "h": 34, "label": "depth(4) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f4", "type": "box", "x": 170, "y": 262, "w": 230, "h": 34, "label": "depth(3) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f5", "type": "box", "x": 170, "y": 222, "w": 230, "h": 34, "label": "depth(2) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f6", "type": "box", "x": 170, "y": 182, "w": 230, "h": 34, "label": "depth(1) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f7", "type": "box", "x": 170, "y": 142, "w": 230, "h": 34, "label": "depth(0)", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f8", "type": "box", "x": 170, "y": 102, "w": 230, "h": 34, "label": "n == 0 check", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "depth(5): the check is at depth 8 ≤ limit 8", "size": 20}], "note": "Now we call depth(5). One slot fewer, so the comparison sits at depth **8**, equal to the limit. Not over.", "guess": {"ask": "Does depth(5) pass?", "choices": ["it passes", "RecursionError"], "answer": ["it passes"]}}, {"title": "returning", "remove": ["f2", "f3", "f4", "f5", "f6", "f7", "f8"], "add": [{"id": "res", "type": "text", "x": 40, "y": 200, "label": "depth(5) = 5", "tone": "red", "size": 24}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "everyone returned: depth 1", "size": 20}], "note": "depth(0) returns 0, and as the slots come off they return 1, 2, … In the end we get ==depth(5) = 5== and are back at depth 1."}]}
```
:::

Yellow slots are calls waiting for the result below, and the red slot is what's running right now. A slot above the red horizontal line means the limit was crossed.

Let's run it for real.

```python
import sys
sys.setrecursionlimit(8)
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
print(depth(3), depth(5))
try:
    depth(6)
except RecursionError as e:
    print("RecursionError:", e)
sys.setrecursionlimit(1000)            # back to the default
print(depth(997))
try:
    depth(998)
except RecursionError as e:
    print("RecursionError:", e)
```

Output

```text
3 5
RecursionError: maximum recursion depth exceeded in comparison
997
RecursionError: maximum recursion depth exceeded in comparison
```

The count works the same under the default limit of 1000. depth(997) needs 1 module slot + 998 slots for depth(997) down to depth(0) = 999 slots, plus one for the comparison makes 1000, so it passes. depth(998) needs 1000 slots plus the comparison, **1001 > 1000**, so it stops.

## Why it works

1. Every time CPython 3.9 calls a Python function, it also calls an execution function written in C. So as Python recursion goes deeper, the **C stack** gets deeper too.
2. If the C stack overflows, the operating system ends the program before Python even gets a chance to raise an exception.
3. So Python has a safety catch that stops by counting slots **before** the C stack can overflow. The official docs say the limit "prevents infinite recursion from causing an overflow of the C stack and crashing Python", and that "a too-high limit can lead to a crash".
4. 1000 is a small value that is safe on most platforms. How high is still safe depends on the platform's stack size, which Python can't know in advance.

::: why
The limit isn't a rule that says "recursion is bad". It says "stop with an error you can catch, before the C stack overflows". Raising the limit is like switching that safety catch off.
:::

## Where it breaks

**Raising the limit doesn't make the C stack any bigger.** Below, the limit is raised to 10**6 (one million) and depths of 30,000 and 40,000 are each run in a separate process.

```python
import subprocess, sys
code = """
import sys
sys.setrecursionlimit(10**6)
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
print(depth(N))
"""
for n in (30_000, 40_000):
    r = subprocess.run([sys.executable, "-c", code.replace("N", str(n))],
                       capture_output=True, text=True)
    how = "finished normally" if r.returncode == 0 else "killed by the OS" if r.returncode < 0 else "ended with an error"
    print(f"depth {n}: {how}, output {r.stdout.strip() or '(none)'}, "
          f"Python error message {'yes' if 'Traceback' in r.stderr else 'none'}")
```

Output

```text
depth 30000: finished normally, output 30000, Python error message none
depth 40000: killed by the OS, output (none), Python error message none
```

A negative exit code means the operating system ended the process with a signal. On this Mac (Apple chip, Python 3.9, default stack about 8 MB) it was −11: signal 11 (SIGSEGV, a segmentation fault). On the same Mac, a Python started through the x86 translation layer (Rosetta) ended with signal 6 (SIGABRT) instead. Either way, Python printed no error message at all. The depth at which it dies also differs by machine and version. On this Mac 30,000 levels passed and it died from 35,000 levels on.

**Three ways to fix it**

- **Rewrite it as a loop with a list as the stack**: the safest. Use a list as the stack instead of the call stack, and you can go as deep as memory allows.
- **Give a thread a bigger stack**: set a large stack for new threads (a thread is a separate flow of execution inside one program) with the `threading.stack_size` function, and run the recursion in such a thread. Below, 512 MB let a depth of 200,000 pass. Check separately whether your judge allows this.
- **Memoized recursion hits the limit sooner**: on 3.9, the same function with `@lru_cache` on top stopped at 499. That marker is called a decorator; it wraps the function in one more layer so it remembers answers it already computed. The wrapper seems to cost extra slots per call. If it gets deep, switch to tabulation, which fills a table from the smallest problem up.

```python
import sys, threading
from functools import lru_cache
N = 200_000
adj = [[i + 1] for i in range(N)] + [[]]     # 0 → 1 → … → N, a single-line graph
seen = [False] * (N + 1)
stack, count = [0], 0                         # 1) loop DFS: a list is the stack
seen[0] = True
while stack:
    u = stack.pop(); count += 1
    for v in adj[u]:
        if not seen[v]:
            seen[v] = True; stack.append(v)
print("loop DFS visited", count)

sys.setrecursionlimit(10**6)                  # 2) recursion in a thread with a big stack
threading.stack_size(512 * 1024 * 1024)
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
out = []
t = threading.Thread(target=lambda: out.append(depth(N)))
t.start(); t.join()
print("thread recursion", out)

sys.setrecursionlimit(1000)                   # 3) lru_cache stops at about half the limit
@lru_cache(maxsize=None)
def chain(n):
    return 0 if n == 0 else 1 + chain(n - 1)
for n in (498, 499):
    chain.cache_clear()
    try:
        print("lru_cache", n, chain(n))
    except RecursionError as e:
        print("lru_cache", n, "RecursionError:", e)
```

Output

```text
loop DFS visited 200001
thread recursion [200000]
lru_cache 498 498
lru_cache 499 RecursionError: maximum recursion depth exceeded
```

**It depends on the version.** According to the official "What's New" documents, from 3.11 most calls from a Python function to a Python function no longer use the C stack. From 3.12 the recursion limit applies only to Python code, and built-in functions are protected by a different mechanism. In fact, on this Mac's 3.12.0 (run through the x86 translation layer), raising the limit to one million let even 100,000 levels pass. Under a limit of 1000 it got through depth(998) and stopped at depth(999), and the message had no "in comparison". Every other number on this page was measured on 3.9. Always check which Python version your judge runs.

## Compared with

:::: compare
::: col
**DFS written with recursion**

- Short and easy to read
- Uses the call stack, so its depth is tied to the limit (1000 by default)
- Raising the limit a lot can overflow the C stack and die with no message (on 3.9)
:::
::: col
**DFS written as a loop with a list stack**

- A few lines longer
- A list grows as far as memory allows, so the recursion limit doesn't matter
- Because of the order neighbors go in and come out, the visiting order can differ from the recursive one
:::
::::

In everyday terms, recursion is "ask the next person whatever you don't know, and wait until the answer comes back". The people waiting form a line, so the length of the line (the limit) becomes the problem. A loop is "write the to-do list on one sheet of paper and cross items off yourself", so nobody is left waiting.

::: fold
**If you know JavaScript**

Node.js also caps recursion, but it counts in a different unit. It limits the stack in **bytes**, not in slots, so the depth depends on how big the function's frames are.

```js
function depth(n) { return n === 0 ? 0 : 1 + depth(n - 1); }
console.log(depth(5000));             // a depth where Python's default limit would have stopped
try { depth(1e6); } catch (e) { console.log(e.name + ":", e.message); }
```

Output

```text
5000
RangeError: Maximum call stack size exceeded
```

- **The limit**: Python uses 1000 slots (changeable from code). Node uses a stack size. V8's default is 984 KB, and measuring this function six times on this Mac (Node 26) gave 9,031 to 9,275 levels.
- **Going over**: Python raises a `RecursionError` exception, Node a `RangeError` exception. Both stop first with an error you can catch.
- **Changing it**: Python changes it with one line while running. Node has no function to change it while running; you set it with the `--stack-size` option when starting node.

So a recursive DFS that ran nearly 10,000 levels deep in JavaScript stops near 1,000 levels when moved to Python as is.
:::

## Check yourself

::: check
Using slot counts, explain why depth(998) fails under the default limit of 1000.

1 module slot + 999 slots for depth(998) down to depth(0) = 1000 slots. At the top, the `n == 0` comparison needs a 1001st slot, which goes over the limit. That's why the message ends with "in comparison".
:::

::: check
You added just the line `sys.setrecursionlimit(10**6)`, and on submission you get a runtime error with no message. Why? How do you fix it?

The limit only lifts the slot count; the C stack size the operating system gives you stays the same. Once the depth reaches tens of thousands, the C stack overflows and the program is killed. Rewriting the recursion as a loop with a list stack is the surest fix.
:::

::: check
Rebuild it without looking: with the limit at 8, draw the call stack and the depth at each step of calling depth(4), and decide whether it passes.

`<module>`(1) → depth(4)(2) → depth(3)(3) → depth(2)(4) → depth(1)(5) → depth(0)(6), and 7 during the comparison. That doesn't go over the limit of 8, so it passes and returns 4.
:::
