---
{
  "title": "Iterators and generators",
  "summary": "An object that hands out one value each time you ask, and a function that pauses at yield and picks up where it left off."
}
---
## Why bother?

Use the result of the `map` function twice, and why is the second time empty?

There's more that looks odd. The line `sum(x * x for x in a)` adds up the squares without ever building a list of them. A `for` statement loops over lists, strings, dictionaries, files and `range` objects with exactly the same syntax. One thing explains all three: the **iterator protocol**.

And a function that makes values one at a time when needed, instead of all in advance, is the easiest way to follow that protocol: a **generator**. A list of a million numbers takes more than 8 MB for its slots alone, while a generator handing out the same numbers is just over 100 bytes (we'll measure it below).

## Names first

- **Iterable**: something that gives back an iterator when you pass it to the `iter()` function. Lists, strings, dictionaries, `range` and files are iterables.
- **Iterator**: an object that gives the next value each time you call the `next()` function on it. It remembers by itself how far it has got.
- **Exception, and `StopIteration`**: an exception is a signal that "the normal flow can't go on". When an iterator runs out of values, it raises a StopIteration exception instead of giving a value, to say "I'm done".
- **Iterator protocol**: the agreement made of two methods (functions attached to an object), `__iter__` and `__next__`. The `for` statement, `sum`, `list(…)` and unpacking all take values out through this agreement.
- **Generator function**: a function with the `yield` keyword in its body. Calling it doesn't run the body; it returns a **generator object**. A generator object is one kind of iterator.
- **`yield` expression**: hands out one value and **pauses execution** right there. When the next `next()` call comes, it carries on from the line after.
- **Lazy evaluation**: making values one at a time when asked, instead of all in advance.

The picture to keep: a generator is **a book you read with a bookmark**. You read out one passage (yield), slip in the bookmark and close the book. Open it again and you carry on from the bookmark. A book read to the end doesn't flip back to page one by itself. To read it again you open a new copy.

## Where we start

Here is a generator function that counts down from 2 to 1. To see what runs when, it prints at the start and at the end.

```python
def countdown(n):
    print("(start)")
    while n > 0:
        yield n
        n -= 1
    print("(end)")

g = countdown(2)
```

This is right after the line `g = countdown(2)` runs. **Not one line of the body has run.** "(start)" hasn't been printed yet.

| Generator state | Paused at | Local variables |
|---|---|---|
| GEN_CREATED (just created) | the very start of the body | n = 2 |

## Step by step

The rule: **when a `next(g)` call comes, run from the paused spot to the next `yield` line, hand out that value, and pause again. If it reaches the end of the function without meeting a `yield` line, StopIteration comes out instead of a value.** The state names are exactly what the `inspect.getgeneratorstate` function reports.

::: sketch
```json
{"caption": "The countdown(2) generator pausing at yield and resuming on each next()", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "just created", "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "g = countdown(2)", "size": 22, "tone": "ink"}, {"id": "l0", "type": "text", "x": 52, "y": 80, "label": "def countdown(n):", "size": 20, "tone": "red"}, {"id": "l1", "type": "text", "x": 80, "y": 120, "label": "print(\"(start)\")", "size": 20, "tone": "ink"}, {"id": "l2", "type": "text", "x": 80, "y": 160, "label": "while n > 0:", "size": 20, "tone": "ink"}, {"id": "l3", "type": "text", "x": 108, "y": 200, "label": "yield n", "size": 20, "tone": "ink"}, {"id": "l4", "type": "text", "x": 108, "y": 240, "label": "n -= 1", "size": 20, "tone": "ink"}, {"id": "l5", "type": "text", "x": 80, "y": 280, "label": "print(\"(end)\")", "size": 20, "tone": "ink"}, {"id": "ptr", "type": "arrow", "x": 16, "y": 80, "x2": 44, "y2": 80, "tone": "red"}, {"id": "state", "type": "box", "x": 392, "y": 58, "w": 228, "h": 44, "label": "GEN_CREATED", "size": 20, "tone": "ink"}, {"id": "n", "type": "text", "x": 392, "y": 132, "label": "n = 2", "size": 22}, {"id": "hg", "type": "text", "x": 392, "y": 182, "label": "handed out", "size": 18, "tone": "mute"}, {"id": "hp", "type": "text", "x": 392, "y": 280, "label": "printed", "size": 18, "tone": "mute"}], "note": "We called the function, but **not one line** of its body ran. Only a generator object was made, waiting at the very start. '(start)' hasn't been printed yet.", "guess": {"ask": "What does the first next(g) return?", "choices": ["2", "1", "None"], "answer": ["2"]}}, {"title": "first next(g)", "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "next(g) → 2", "size": 22, "tone": "ink"}, {"id": "l0", "type": "text", "x": 52, "y": 80, "label": "def countdown(n):", "size": 20, "tone": "ink"}, {"id": "l3", "type": "text", "x": 108, "y": 200, "label": "yield n", "size": 20, "tone": "red"}, {"id": "ptr", "type": "arrow", "x": 16, "y": 200, "x2": 100, "y2": 200, "tone": "red"}, {"id": "state", "type": "box", "x": 392, "y": 58, "w": 228, "h": 44, "label": "GEN_SUSPENDED", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "v0", "type": "box", "x": 392, "y": 202, "w": 46, "h": 40, "label": "2", "size": 22, "tone": "red"}, {"id": "p0", "type": "text", "x": 392, "y": 312, "label": "(start)", "size": 20, "tone": "red"}], "note": "next(g) arrives, so it runs from the start. It prints '(start)', checks n > 0, hands out 2 at **yield n**, and stops right there. n = 2 is kept.", "guess": {"ask": "What does the second next(g) return?", "choices": ["2", "1", "StopIteration"], "answer": ["1"]}}, {"title": "second next(g)", "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "next(g) → 1", "size": 22, "tone": "ink"}, {"id": "n", "type": "text", "x": 392, "y": 132, "label": "n = 1", "size": 22}, {"id": "v0", "type": "box", "x": 392, "y": 202, "w": 46, "h": 40, "label": "2", "size": 22, "tone": "ink"}, {"id": "v1", "type": "box", "x": 450, "y": 202, "w": 46, "h": 40, "label": "1", "size": 22, "tone": "red"}, {"id": "p0", "type": "text", "x": 392, "y": 312, "label": "(start)", "size": 20, "tone": "ink"}], "note": "It picks up on the line right after where it stopped (n -= 1). n becomes 1, the loop comes round, and it hands out 1 at **yield n** and stops again.", "guess": {"ask": "What does the third next(g) return?", "choices": ["0", "StopIteration"], "answer": ["StopIteration"]}}, {"title": "third next(g)", "remove": ["ptr"], "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "next(g) → StopIteration", "size": 22, "tone": "red"}, {"id": "l3", "type": "text", "x": 108, "y": 200, "label": "yield n", "size": 20, "tone": "ink"}, {"id": "state", "type": "box", "x": 392, "y": 58, "w": 228, "h": 44, "label": "GEN_CLOSED", "size": 20, "tone": "gray"}, {"id": "n", "type": "text", "x": 392, "y": 132, "label": "n: gone", "size": 20, "tone": "gray"}, {"id": "v1", "type": "box", "x": 450, "y": 202, "w": 46, "h": 40, "label": "1", "size": 22, "tone": "ink"}, {"id": "p1", "type": "text", "x": 392, "y": 344, "label": "(end)", "size": 20, "tone": "red"}], "note": "n -= 1 makes n 0, so the loop ends. It prints '(end)' and reaches the end of the function, so instead of a value comes the ==StopIteration== signal. The paused spot and the local variables are gone.", "guess": {"ask": "What happens on the fourth next(g)?", "choices": ["2 again from the top", "StopIteration"], "answer": ["StopIteration"]}}, {"title": "fourth next(g)", "add": [{"id": "p1", "type": "text", "x": 392, "y": 344, "label": "(end)", "size": 20, "tone": "ink"}], "note": "A finished generator doesn't start over. It prints nothing and raises **StopIteration** at once. To run it again, call countdown(2) anew."}]}
```
:::

The red arrow is the paused spot, and the box at the top right is the generator's state. Yellow means "paused and waiting"; gray means "finished". Below it pile up the values handed out so far and the text printed on screen.

Let's run it for real. The attribute `g.gi_frame.f_locals` shows the local variables of a paused generator.

```python
import inspect
def countdown(n):
    print("(start)")
    while n > 0:
        yield n
        n -= 1
    print("(end)")

g = countdown(2)
print(inspect.getgeneratorstate(g))
print(next(g), inspect.getgeneratorstate(g), g.gi_frame.f_locals)
print(next(g), inspect.getgeneratorstate(g), g.gi_frame.f_locals)
try:
    next(g)
except StopIteration:
    print("StopIteration", inspect.getgeneratorstate(g))
try:
    next(g)
except StopIteration:
    print("StopIteration again")
for x in countdown(2):
    print("for got", x)
```

Output

```text
GEN_CREATED
(start)
2 GEN_SUSPENDED {'n': 2}
1 GEN_SUSPENDED {'n': 1}
(end)
StopIteration GEN_CLOSED
StopIteration again
(start)
for got 2
for got 1
(end)
```

The last four lines are what a `for` statement does. The line `for x in countdown(2):` performs the picture's steps for you. It gets an iterator with the `iter()` function, keeps calling the `next()` function, and quietly ends the loop when StopIteration comes. That's why you never see StopIteration when you use a `for` statement.

## Why it works

1. **To be able to pause, the state has to live somewhere.** An ordinary function loses its local variables when it returns. A generator object holds on to its own frame: the paused spot and the local variables. The variable tables `{'n': 2}` and `{'n': 1}` in the output above are exactly that.
2. **So there's no need to make values in advance.** With the current value and the paused spot, it can make the next value. That keeps memory almost constant however many items there are.
3. **For the same reason, endless sequences work.** Even if it keeps handing out values forever inside a `while True:` loop, it ends as soon as you stop taking them.
4. **Why `for` works the same on every container**: a `for` statement doesn't care what kind of container it has; it only uses the protocol (`iter`, `next`, StopIteration).

```python
import sys
from itertools import islice
print(sys.getsizeof([x for x in range(10**6)]), sys.getsizeof(x for x in range(10**6)))
def naturals():
    n = 1
    while True:            # a sequence with no end
        yield n
        n += 1
print(list(islice(naturals(), 5)))
nums = [10, 20]
it = iter(nums)
print(next(it), next(it))
print(iter(nums) is iter(nums), iter(it) is it)
```

Output

```text
8448728 112
[1, 2, 3, 4, 5]
10 20
False True
```

The left number on the first line (8,448,728 bytes) counts only the list's slots (not the integer objects). The 112 bytes on the right is the size of the generator object. The `islice` function takes just the first few items from an iterator. The last line means that calling the `iter()` function on a list gives a **new** iterator each time, while calling it on an iterator gives back **the iterator itself**.

::: why
The heart of a generator is "keep the paused spot inside the object". That one idea brings lazy evaluation, endless sequences and small memory all at once.
:::

## Where it breaks

- **It runs only once.** An iterator (`map`, `zip`, a generator, `iter(a_list)`) is empty once you've taken everything. A list makes a new iterator for each `for` statement, so you can loop over it as often as you like.
- **No length and no taking by position.** A generator supports neither the `len()` function nor taking by position like `g[0]`. If you need those, build a list with a `list(g)` call.
- **Raising StopIteration yourself inside a generator** turns into RuntimeError from 3.7 on (PEP 479). To finish, use a `return` statement. A value returned with `return value` ends up in the `value` attribute of the StopIteration.

```python
m = map(int, ["1", "2"])
print(list(m), list(m))
def bad():
    yield 1
    raise StopIteration
try:
    list(bad())
except RuntimeError as e:
    print("RuntimeError:", e)
def gen_ret():
    yield 1
    return "final value"
g2 = gen_ret()
next(g2)
try:
    next(g2)
except StopIteration as e:
    print("StopIteration value:", e.value)
```

Output

```text
[1, 2] []
RuntimeError: generator raised StopIteration
StopIteration value: final value
```

The first line answers the opening question. The first `list(m)` call took every value out, so nothing was left for the second.

## Compared with

:::: compare
::: col
**List**

- Makes every value in advance and keeps them in memory
- Can be looped over again and again
- Supports `len()`, `L[0]` and slicing
- Uses more memory the more items it has
:::
::: col
**Generator**

- Makes one value at a time, when asked
- Done once it has been run through
- Knows neither its length nor positions, only the next value
- The object stays small however many items there are
:::
::::

In everyday terms, a list is **a stack of lunch boxes packed in advance**, and a generator is **a kitchen that cooks one each time an order comes in**. You can count the lunch boxes as often as you like, but they take up room. The kitchen takes up almost no room, but it can't show you a dish it has already sent out.

::: fold
**If you know JavaScript**

JavaScript's `function*` syntax and `yield` keyword are the same idea. The difference is how they say "I'm done".

```js
function* countdown(n) {
  console.log("(start)");
  while (n > 0) { yield n; n -= 1; }
  console.log("(end)");
}
const g = countdown(2);
console.log(g.next());
console.log(g.next());
console.log(g.next());
console.log(g.next());
const it = [10, 20][Symbol.iterator]();
console.log(it.next(), it.next(), it.next());
```

Output

```text
(start)
{ value: 2, done: false }
{ value: 1, done: false }
(end)
{ value: undefined, done: true }
{ value: undefined, done: true }
{ value: 10, done: false } { value: 20, done: false } { value: undefined, done: true }
```

- **Same**: calling it doesn't run the body, each `next` call runs to the next `yield` and pauses, and a finished generator doesn't run again.
- **Signalling the end**: JavaScript uses the `done: true` field of a `{ value, done }` object; Python uses the StopIteration exception. So when you call the `next(g)` function directly in Python, wrap it in a `try`/`except StopIteration` statement or use the form `next(g, None)`, which gives a default.
- **Protocol methods**: JavaScript has the two methods `[Symbol.iterator]()` and `next()`; Python has the two methods `__iter__` and `__next__`. The loops `for (const x of g)` and `for x in g:` correspond to each other.
:::

## Check yourself

::: check
After `m = map(int, "4 8 15".split())`, what does the line `print(sum(m), list(m))` print? Why?

It prints `27 []`. A map object is an iterator, so the `sum` function took every value, and nothing was left for the `list(m)` call. If you need it twice, take a list with a `list(...)` call up front.
:::

::: check
In your own words, explain why the print on the first line of the body doesn't run the moment you call a generator function.

A function with the `yield` keyword, when called, only builds and returns a generator object, which waits at the very start in the GEN_CREATED state. The body runs from the top to the first `yield` only when the first `next()` call comes.
:::

::: check
Rebuild it without looking: rewrite the loop `for x in [1, 2]:` using only `iter`, `next`, `try`/`except StopIteration` and `while True`.

After `it = iter([1, 2])`, inside `while True:` write the two lines `try: x = next(it)` and `except StopIteration: break`, then run the original loop body below them.
:::
