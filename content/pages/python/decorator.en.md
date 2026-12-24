---
{
  "title": "Decorator",
  "summary": "A function that takes a function and returns a wrapped one. One line of @deco is the same as f = deco(f)."
}
---
## Why bother?

Say you want ten functions to count how many times they are called. Do you edit all ten bodies? Then the same code spreads everywhere, and it gets hard to see what each function was really for.

A decorator adds that job by **wrapping the function from the outside**, without touching it. "Remember results" and "time the call" work the same way. In coding tests you meet it most often as one `@lru_cache` line that adds memoization.

## Names first

- **First-class function**: functions are objects too, so you can bind them to names, pass them in and return them.
- **Closure**: an inner function that remembers variables of the function around it, and keeps using them after that outer function has finished.
- **Decorator**: a function that takes a function and returns another one (usually a wrapper). The official glossary says the same: "a function returning another function, usually applied as a function transformation using the `@wrapper` syntax".
- **`@deco` syntax**: written right above `def f`, it is the same as running `f = deco(f)` right after the function is made.
- **Wrapper**: the inner function that does extra work before and after calling the original.
- **`functools.wraps` function**: a decorator that copies the original's name (`__name__`) and description (`__doc__`) onto the wrapper.

Think of gift wrapping. The gift in the box (the original function) stays the same; a layer of wrapping (the wrapper) goes around it, and whoever receives it meets the wrapping first.

## Step by step

Here is a decorator, `count_calls`, that counts calls. At first we have only it and a function, `add`, that adds two numbers.

```python
def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper
```

Now let's follow the assignment that `@` stands for, `add = count_calls(add)`, and then two calls.

::: sketch
```json
{"caption": "add = count_calls(add): the name moves to the wrapper, and calls pass through it", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "def add", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "def add(a, b): return a + b", "tone": "red", "size": 21}, {"id": "nl", "type": "text", "x": 24, "y": 76, "label": "name", "tone": "mute", "size": 18}, {"id": "name", "type": "box", "x": 24, "y": 96, "w": 84, "h": 44, "label": "add", "size": 22}, {"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① original add", "tone": "red", "size": 20}, {"id": "nar", "type": "arrow", "x": 112, "y": 118, "x2": 414, "y2": 118, "tone": "blue"}], "note": "The function definition (`def`) makes function object ① and puts the name add on it. The blue arrow is 'what the name points at'.", "guess": {"ask": "What does count_calls(add) return?", "choices": ["① itself", "a new function ②", "None"], "answer": ["a new function ②"]}}, {"title": "count_calls(add)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "count_calls(add)", "tone": "red", "size": 21}, {"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① original add", "tone": "ink", "size": 20}, {"id": "wbox", "type": "box", "x": 200, "y": 200, "w": 200, "h": 110, "tone": "red"}, {"id": "wt", "type": "text", "x": 214, "y": 222, "label": "② wrapper", "tone": "red", "size": 20}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 0", "tone": "red", "size": 20}, {"id": "wf", "type": "text", "x": 214, "y": 286, "label": "func → ①", "tone": "red", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "red"}], "note": "The decorator runs and makes a ==new wrapper function ②==. ② remembers the function it got, ①, in a closure (func), and carries a call count (calls = 0).", "guess": {"ask": "After the assignment, what does the name add point at?", "choices": ["①", "②"], "answer": ["②"]}}, {"title": "assignment", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "add = count_calls(add)", "tone": "red", "size": 21}, {"id": "nar", "type": "arrow", "x": 76, "y": 144, "x2": 194, "y2": 220, "tone": "red"}, {"id": "wbox", "type": "box", "x": 200, "y": 200, "w": 200, "h": 110, "tone": "ink"}, {"id": "wt", "type": "text", "x": 214, "y": 222, "label": "② wrapper", "tone": "ink", "size": 20}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 0", "tone": "ink", "size": 20}, {"id": "wf", "type": "text", "x": 214, "y": 286, "label": "func → ①", "tone": "ink", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "mute"}], "note": "The assignment ==moves the name add to ②==. The original ① doesn't disappear: ②'s func still points at it. One line of `@count_calls` is exactly this assignment."}, {"title": "call add(1, 2)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "add(1, 2)", "tone": "red", "size": 21}, {"id": "nar", "type": "arrow", "x": 76, "y": 144, "x2": 194, "y2": 220, "tone": "blue"}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 1", "tone": "red", "size": 20}, {"id": "caller", "type": "text", "x": 24, "y": 340, "label": "add(1, 2)", "tone": "red", "size": 21}, {"id": "car", "type": "arrow", "x": 60, "y": 322, "x2": 194, "y2": 294, "tone": "red"}], "note": "Now calling add(1, 2) calls ②. ② first bumps the count **0 → 1**.", "guess": {"ask": "What does ② do next?", "choices": ["compute 3 itself", "call ①"], "answer": ["call ①"]}}, {"title": "hand to ①", "add": [{"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① original add", "tone": "red", "size": 20}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 1", "tone": "ink", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "red"}, {"id": "fl", "type": "text", "x": 472, "y": 250, "label": "func(1, 2)", "tone": "red", "size": 20}, {"id": "car", "type": "arrow", "x": 60, "y": 322, "x2": 194, "y2": 294, "tone": "mute"}], "note": "② spreads the arguments it got straight into func(1, 2), which is the original ①. Thanks to `*args, **kwargs`, it needn't know their shape."}, {"title": "return the result", "remove": ["fl"], "add": [{"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① original add", "tone": "ink", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "mute"}, {"id": "caller", "type": "text", "x": 24, "y": 340, "label": "add(1, 2)  → 3", "tone": "red", "size": 21}], "note": "② returns whatever ① returned (**3**) unchanged. The caller gets exactly what the original add would give.", "guess": {"ask": "After add(3, b=4), what is calls?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "add(3, b=4)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "add(3, b=4)", "tone": "red", "size": 21}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 2", "tone": "red", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "red"}, {"id": "fl", "type": "text", "x": 472, "y": 250, "label": "func(3, b=4)", "tone": "red", "size": 20}, {"id": "caller", "type": "text", "x": 24, "y": 340, "label": "add(3, b=4)  → 7", "tone": "red", "size": 21}, {"id": "car", "type": "arrow", "x": 60, "y": 322, "x2": 194, "y2": 294, "tone": "red"}], "note": "Keyword arguments go in through kwargs and straight on. The result is **7** and the count is ==2==."}]}
```
:::

The blue arrow is the object the name add points at; red is what changes or is passed through in this step.

```python
def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

def add(a, b):
    return a + b
original = add
add = count_calls(add)               # @count_calls written out as an assignment
print(add is original, add.__name__, add.__closure__[0].cell_contents is original)
print(add(1, 2), add(3, b=4), add.calls)

@count_calls                         # the same as the assignment above
def mul(a, b):
    "Multiply two numbers"
    return a * b
print(mul(2, 3), mul.calls, mul.__name__, mul.__doc__)
```

Output

```text
False wrapper True
3 7 2
6 1 wrapper None
```

In the last line, `mul` reports the name wrapper and the description None, because the name mul moved to the wrapper. `functools.wraps` fixes that.

## Why it works

1. Functions are objects, so a function can take a function and return a function.
2. For the wrapper to remember the original, it needs a closure. `func` is a local name inside the `count_calls` call, and the wrapper holds on to it.
3. The wrapper can't know the original's arguments, so it takes `*args, **kwargs` and spreads them straight back out. That is why it fits any function.
4. The `@` sign only lets you write this assignment right above the definition. PEP 318, the Python Enhancement Proposal that introduced it, describes it that way. With the decoration next to the definition, readers see it at once.

## Where it breaks

- **It runs at definition time.** A decorator's body runs the moment Python reaches the `def` statement (when the module is loaded), not when you call the function.
- **Stacked decorators wrap from the bottom up.** With `@tag("i")` under `@tag("b")`, as in the code below, it is `hello = tag("b")(tag("i")(hello))`. That is why "decorating: i" prints first.
- **A decorator that takes arguments has one more layer.** `@tag("b")` applies the decorator that `tag("b")` returns.
- **Arguments to an `@lru_cache` function must be hashable.** Passing a list raises TypeError; pass a tuple instead.

```python
import functools
def tag(name):                       # takes an argument, returns a decorator
    def deco(func):
        print("decorating:", name)
        @functools.wraps(func)
        def wrapper(*args):
            return f"<{name}>{func(*args)}</{name}>"
        return wrapper
    return deco

@tag("b")
@tag("i")                            # the one nearest the function wraps first
def hello(who):
    return "hi " + who
print(hello("kim"), hello.__name__)

@functools.lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(90), fib.cache_info())

@functools.lru_cache(maxsize=None)
def total(nums):
    return sum(nums)
try:
    total([1, 2])
except TypeError as e:
    print("TypeError:", e)
```

Output

```text
decorating: i
decorating: b
<b><i>hi kim</i></b> hello
2880067194370816120 CacheInfo(hits=88, misses=91, maxsize=None, currsize=91)
TypeError: unhashable type: 'list'
```

`fib(90)` really computed only the 91 different arguments 0 to 90 (misses=91); the other 88 calls returned remembered values (hits=88).

::: fold
**If you know JavaScript**

- You do the same with a higher-order function: assign the wrapped result to the name, no `@`. Functions as objects, a closure remembering the original, and passing arguments with `...args` are all the same.
- A wrapping arrow function's `name` also becomes "wrapper". Python has a standard fix, `functools.wraps`.
- Decorator syntax such as `@dec class A {}` was a SyntaxError in Node 26 when this page was checked. It is used through compilers such as TypeScript, and only on classes and class members. Python uses it on plain functions directly.
:::

## Check yourself

::: check
`@d1` above `@d2` above `def f`: which assignment is that?

`f = d1(d2(f))`. d2, nearest the function, wraps first, and d1 wraps the result.
:::

::: check
If the wrapper is written with one parameter, like `def wrapper(x):`, which functions break when you decorate them? Explain it in your own words.

Functions with two or more arguments, or with keyword arguments. Only a wrapper that takes `*args, **kwargs` and calls `func(*args, **kwargs)` passes every argument shape through unchanged.
:::

::: check
Rebuild it without looking: using `functools.wraps`, write a decorator `log` that prints "start" before and "end" after the call.

Inside `def log(func):`, put `def wrapper(*args, **kwargs):` with `@functools.wraps(func)` on top. In it: print "start", `result = func(*args, **kwargs)`, print "end", `return result`. Finish with `return wrapper`.
:::
