---
{
  "title": "Recursion · Call stack",
  "summary": "When a function calls itself, unfinished calls pile up on a stack and then unwind in reverse order."
}
---
## Why bother?

When a function calls itself partway through, where does the computer keep track of the work that isn't finished yet?

Lots of solutions hand "the same question, on something smaller" to themselves: tree walks, depth-first search, divide and conquer, finding a group's representative in union-find. Written as a function that calls itself, they're short and easy to read.

But in Python, once those calls nest about 1,000 deep, it stops with a `RecursionError`. For example, the representative lookup in union-find stops with this error on a bad input where 2,000 words are chained in a line. Knowing **what gets stacked where** tells you when recursion is safe and when to switch to a loop.

## Names first

- **Recursion**: a function calling itself while it runs.
- **Base case**: the condition where the function answers right away without calling itself. Without one, the calls never end.
- **Recursive case**: the part that calls itself on a smaller input and builds its own answer from the one that comes back.
- **Stack**: a data structure where the last thing in is the first thing out. Last-in, first-out, or LIFO.
- **Call stack**: the record of every function call that hasn't finished. The latest call finishes first, so it has the shape of a stack.
- **Stack frame**: the record of one call. It holds that call's local variables and "where to go back to when done".
- **Recursion limit**: the deepest the call stack may get in Python. You can see it with `sys.getrecursionlimit()`, and the default is 1000.

Picture a cinema queue where you want to know how many people are ahead of you. You ask the person in front, who asks the person in front of them, and so on. The person at the very front answers "zero" right away (the base case). The answer travels back one person at a time, each adding one. All those people waiting for an answer, lined up, are the call stack.

## Where we start

Let's write the factorial (the product of 1 through n) recursively. The factorial of 3 is 3 × 2 × 1 = 6.

```python
def fact(n):
    if n <= 1:                 # base case
        return 1
    return n * fact(n - 1)     # recursive case: multiply by the smaller answer
```

Just before calling `fact(3)`, the call stack has no frames for this function. It's empty, and nothing has been returned yet.

## Step by step

There are two kinds of event. **A call puts a frame on top; a return removes the top frame.**

::: sketch
```json
{"caption": "The call stack growing and shrinking for fact(3)", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "Start", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "size": 20, "label": "Call stack (bottom → top)"}, {"id": "floor", "type": "line", "x": 130, "y": 322, "x2": 490, "y2": 322}, {"id": "empty", "type": "text", "x": 240, "y": 280.0, "tone": "mute", "label": "(empty)"}], "note": "Just before calling fact(3). The call stack is empty.", "guess": {"ask": "Can fact(3) return its answer right away?", "choices": ["yes, right away", "no, it must wait"], "answer": ["no, it must wait"]}}, {"title": "call fact(3)", "add": [{"id": "f3", "type": "box", "x": 150, "y": 250, "w": 320, "h": 60, "label": "fact(3): 3 × ?", "tone": "yellow", "fill": "hachure"}], "note": "fact(3) goes on the stack. n = 3 is not the base case, so it needs **3 × fact(2)**. The multiplication waits until fact(2) answers.", "remove": ["empty"], "guess": {"ask": "Which call goes on the stack next?", "choices": ["fact(3)", "fact(2)", "fact(1)", "none"], "answer": ["fact(2)"]}}, {"title": "call fact(2)", "add": [{"id": "f2", "type": "box", "x": 150, "y": 182, "w": 320, "h": 60, "label": "fact(2): 2 × ?", "tone": "yellow", "fill": "hachure"}], "note": "fact(2) goes on the stack. n = 2 is not the base case, so it needs **2 × fact(1)**. The multiplication waits until fact(1) answers.", "guess": {"ask": "Which call goes on the stack next?", "choices": ["fact(3)", "fact(2)", "fact(1)", "none"], "answer": ["fact(1)"]}}, {"title": "call fact(1)", "add": [{"id": "f1", "type": "box", "x": 150, "y": 114, "w": 320, "h": 60, "label": "fact(1): base case → 1", "tone": "red"}, {"id": "depth", "type": "text", "x": 490, "y": 144.0, "tone": "red", "label": "depth 3"}], "note": "fact(1) has n ≤ 1, so it's the **base case**: no more calls, it can return 1 right away. Height 3 is the deepest this gets.", "guess": {"ask": "Which call leaves the stack next?", "choices": ["fact(3)", "fact(2)", "fact(1)"], "answer": ["fact(1)"]}}, {"title": "fact(1) returns 1", "remove": ["depth"], "add": [{"id": "f1", "type": "box", "x": 150, "y": 114, "w": 320, "h": 60, "label": "fact(1) done", "tone": "done"}, {"id": "ret", "type": "arrow", "x": 494, "y": 144.0, "x2": 494, "y2": 206.0, "tone": "blue"}, {"id": "rettext", "type": "text", "x": 506, "y": 178.0, "tone": "blue", "label": "returns 1"}, {"id": "f2", "type": "box", "x": 150, "y": 182, "w": 320, "h": 60, "label": "fact(2): 2 × 1 = 2", "tone": "blue"}], "note": "fact(1) returns **1** and leaves the stack (the pale box). The waiting fact(2) finishes its multiplication: 2 × 1 = 2.", "guess": {"ask": "Which call leaves the stack next?", "choices": ["fact(3)", "fact(2)", "fact(1)"], "answer": ["fact(2)"]}}, {"title": "fact(2) returns 2", "remove": ["f1"], "add": [{"id": "f2", "type": "box", "x": 150, "y": 182, "w": 320, "h": 60, "label": "fact(2) done", "tone": "done"}, {"id": "ret", "type": "arrow", "x": 494, "y": 212.0, "x2": 494, "y2": 274.0, "tone": "blue"}, {"id": "rettext", "type": "text", "x": 506, "y": 246.0, "tone": "blue", "label": "returns 2"}, {"id": "f3", "type": "box", "x": 150, "y": 250, "w": 320, "h": 60, "label": "fact(3): 3 × 2 = 6", "tone": "blue"}], "note": "fact(2) returns **2** and leaves the stack (the pale box). The waiting fact(3) finishes its multiplication: 3 × 2 = 6.", "guess": {"ask": "After that, how many calls are left on the stack?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "fact(3) returns 6", "remove": ["f2", "ret", "rettext", "f3"], "add": [{"id": "empty", "type": "text", "x": 240, "y": 280.0, "tone": "mute", "label": "(empty)"}, {"id": "answer", "type": "text", "x": 220, "y": 144.0, "size": 30, "tone": "blue", "label": "answer: 6"}], "note": "fact(3), the first to start, is the last to finish. It returns **6** and the stack is empty again. The answer is 6."}]}
```
:::

The bottom is the earliest call. Yellow frames wait for an inner call's answer, red is the base case, and blue boxes and arrows are values handed back. The stack grows upward and unwinds from the top.

Let's confirm the same flow with printed output. Each level of indentation is one level of the stack.

```python
def fact(n, depth=0):
    pad = "  " * depth
    print(f"{pad}fact({n}) starts")
    if n <= 1:                      # base case: no more calls
        print(f"{pad}fact({n}) returns 1")
        return 1
    result = n * fact(n - 1, depth + 1)
    print(f"{pad}fact({n}) returns {result}")
    return result

print("answer:", fact(3))
```

Output

```text
fact(3) starts
  fact(2) starts
    fact(1) starts
    fact(1) returns 1
  fact(2) returns 2
fact(3) returns 6
answer: 6
```

## Why it works

1. The expression `n * fact(n - 1)` can't multiply until the inner call answers. So the outer call can't finish; it waits, remembering its own n and where to go back to.
2. A waiting call finishes only after every call inside it has finished. The last to start is the first to end, so the record has the shape of a stack.
3. That's why in recursion **depth = frames alive at once = memory used**. The factorial of n goes n deep, so its memory grows with n.
4. Frames live in limited memory (the C stack). Before that memory overflows and the whole program crashes, Python raises `RecursionError` at the limit.

::: why
Recursion is the thought "take the smaller problem's answer and build mine from it", written straight into code. The price is one frame for every call that's waiting.
:::

## Where it breaks

Depth 900 is fine, but 2,000 hits the limit. The same calculation as a loop stacks nothing up.

```python
import sys

def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print("recursion limit:", sys.getrecursionlimit())
print(len(str(fact(900))), "digits")      # 900 levels are fine
try:
    fact(2000)
except RecursionError as e:
    print("RecursionError:", e)

def fact_loop(n):                       # a loop: no frames pile up
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
print(len(str(fact_loop(2000))), "digits")
```

Output

```text
recursion limit: 1000
2270 digits
RecursionError: maximum recursion depth exceeded in comparison
5736 digits
```

- **No base case, or one you never reach.** If the base case were only `n == 1`, then `fact(-1)` would keep going down until it hit the limit. Write the base case so every input reaches it eventually.
- **Depth that grows with the input.** Following a linked list or a graph shaped like one long line recursively goes N deep. If N can pass 1,000, switch to a loop with a stack you manage yourself.
- **You can raise the limit with `sys.setrecursionlimit`.** But the official docs warn that a limit set too high can crash the program. Use it only as a stopgap.
- **The same call, over and over.** Recursion like `fib(n - 1) + fib(n - 2)` makes exponentially many calls with the same arguments. Apart from depth, the time explodes; fix it with memoization (writing down answers you've already computed).

## Compared with

:::: compare
::: col
**Recursion**

```python
def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)
```

Written the way you think about it, so it's easy to read. One frame per level, and in Python about 1,000 levels is the ceiling.
:::
::: col
**A loop**

```python
def fact_loop(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
```

Carries the partial result in one variable. Only one frame, so depth is never a worry.
:::
::::

Recursion stacks up waiting work like a pile of plates; a loop keeps rewriting the one value it's holding. Recursion is natural for problems that branch like a tree; a loop is safer for problems that run in one long line.

::: fold
**If you know JavaScript**

The call stack works the same way. The difference is how the limit is set. Python stops at a depth count (1000 by default); JavaScript engines stop when the stack memory runs out, with a `RangeError`.

```javascript
let depth = 0;
function dive() { depth++; dive(); }
try { dive(); } catch (e) { console.log(`${e.constructor.name}: ${e.message}, depth ≈ ${Math.round(depth / 1000) * 1000}`); }
```

Output

```text
RangeError: Maximum call stack size exceeded, depth ≈ 10000
```

On this machine, Node v26 got about 10,000 levels deep. Bigger frames (more local variables) make it shallower. So a recursive DFS that works in Node may not work as-is in Python.
:::

## Check yourself

::: check
Call `fact(4)`. At its tallest, how many frames are on the call stack? Which call finishes first?

Four: fact(4), fact(3), fact(2) and fact(1). The last to start, fact(1), finishes first.
:::

::: check
A recursive DFS stopped on a graph of 100,000 vertices chained in a line. Explain why, and two ways to fix it, in your own words.

It goes about 100,000 deep, past the default limit of 1000. (1) Rewrite it with a loop and a list used as a stack (recommended). (2) Raise the limit with `sys.setrecursionlimit` (a stopgap; it can crash).
:::

::: check
Write it without looking: a recursive `total(a, i)` that sums a list. What are its base case and recursive case?

```python
def total(a, i=0):
    if i == len(a):          # base case: nothing left to add
        return 0
    return a[i] + total(a, i + 1)

print(total([4, 7, 1]))
```

Output

```text
12
```

The base case returns 0 when `i == len(a)`; the recursive case returns `a[i] + total(a, i + 1)`. It goes as deep as the list is long, so around 1,000 elements it hits the limit.
:::
