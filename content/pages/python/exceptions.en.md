---
{
  "title": "Exceptions: try · except · else · finally",
  "summary": "When an error happens, Python jumps to the nearest matching except, and finally runs whichever way you leave."
}
---
## Why bother?

Three functions call one another, and the innermost `int("x")` call fails. Where does the program stop, and who deals with the error? Reading a missing key or reading past the end of the input also stops a program.

Without exception handling there is no way to say "skip this case", "read until the input ends" or "close the file however we finish". On the other hand, swallowing every error hides real bugs. So you need the rules for **what to catch, and where**.

## Names first

- **Exception**: an object that represents an error raised while running. Every exception descends from the `BaseException` class.
- **The `raise` statement**: raises an exception.
- **The four blocks of a `try` statement**: the `try` block (code to attempt), the `except Class as e` block (catches exceptions of that class or its subclasses), the `else` block (only when the try raised **nothing**) and the `finally` block (**always**, whichever way you leave).
- **Call stack**: the pile of functions currently running, stacked in the order they were called. The top is the one running now.
- **Exception hierarchy**: the parent–child relationships between exception classes. The `KeyError` and `IndexError` exceptions are both children of the `LookupError` class, so one `except LookupError` block catches both.
- **EAFP** (Easier to Ask for Forgiveness than Permission): just try it and catch the exception. **LBYL** (Look Before You Leap) checks first (`if k in d`). Both are in the official glossary.

As a picture, an exception is a **falling ball**. Dropped from the top floor, it falls one floor at a time until someone can catch it (a matching except). On each floor it passes, only finally, the "tidy up before leaving" step, gets to run.

## Step by step

The `main` function calls the `total` function, and the `total` function calls the `parse` function for each string. The second string, "x", causes an error.

```python
def parse(s):
    return int(s)                # for "x", ValueError happens here

def total(items):
    s = 0
    try:
        for it in items:
            s += parse(it)
    finally:
        print("total: finally")
    return s

def main():
    try:
        print(total(["4", "x", "5"]))
    except ValueError as e:
        print("caught in main:", type(e).__name__)
    print("main: goes on")

main()
```

Output

```text
total: finally
caught in main: ValueError
main: goes on
```

::: sketch
```json
{"caption": "A ValueError from parse climbing back up the call stack until main catches it", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "total called", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "main() → total([\"4\", \"x\", \"5\"])", "tone": "red", "size": 20}, {"id": "ls", "type": "text", "x": 40, "y": 70, "label": "call stack (top = now)", "tone": "mute", "size": 18}, {"id": "lo", "type": "text", "x": 316, "y": 70, "label": "output", "tone": "mute", "size": 18}, {"id": "st0", "type": "box", "x": 40, "y": 330, "w": 256, "h": 44, "label": "<module>", "tone": "ink", "size": 19}, {"id": "st1", "type": "box", "x": 40, "y": 276, "w": 256, "h": 44, "label": "main() · try/except", "tone": "ink", "size": 19}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=0 · try/finally", "tone": "red", "size": 19}, {"id": "o_none", "type": "text", "x": 316, "y": 104, "label": "(nothing yet)", "tone": "mute", "size": 18}], "note": "main called total inside a try. From the bottom, the call stack holds the module, **main** and **total**. The top is the function running now.", "guess": {"ask": "What does parse('4') return?", "choices": ["'4'", "4", "ValueError"], "answer": ["4"]}}, {"title": "parse('4')", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "parse('4') → 4,  s = 4", "tone": "red", "size": 20}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=4 · try/finally", "tone": "red", "size": 19}, {"id": "st3", "type": "box", "x": 40, "y": 168, "w": 256, "h": 44, "label": "parse('4') → 4", "tone": "mute", "size": 19}], "note": "total called parse('4'); 4 came back and s became 4. The finished parse('4') box is about to leave the stack.", "guess": {"ask": "In parse('x'), what does int('x') do?", "choices": ["returns 0", "ValueError"], "answer": ["ValueError"]}}, {"title": "error in parse('x')", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "int('x') → ValueError", "tone": "red", "size": 20}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=4 · try/finally", "tone": "ink", "size": 19}, {"id": "st3", "type": "box", "x": 40, "y": 168, "w": 256, "h": 44, "label": "parse('x')", "tone": "red", "size": 19}, {"id": "err", "type": "box", "x": 316, "y": 170, "w": 150, "h": 40, "label": "ValueError", "tone": "red", "fill": "hachure", "size": 20}], "note": "Next is parse('x'). int('x') raises ==ValueError==. Execution stops on that line, and the search for a place that catches it begins.", "guess": {"ask": "parse has no try. Where does the exception go?", "choices": ["to total", "the program ends at once"], "answer": ["to total"]}}, {"title": "parse cleared", "remove": ["st3"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "parse has no try → on to total", "tone": "red", "size": 20}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=4 · try/finally", "tone": "red", "size": 19}, {"id": "err", "type": "box", "x": 316, "y": 224, "w": 150, "h": 40, "label": "ValueError", "tone": "red", "fill": "hachure", "size": 20}, {"id": "drop", "type": "arrow", "x": 486, "y": 190, "x2": 486, "y2": 244, "tone": "red"}], "note": "parse has no try, so the parse box ==disappears entirely== and the exception passes to total, which called parse. The return statement never runs.", "guess": {"ask": "total has only a finally. What runs next?", "choices": ["finally's print", "return s"], "answer": ["finally's print"]}}, {"title": "total's finally", "remove": ["drop", "o_none"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "total's finally runs", "tone": "red", "size": 20}, {"id": "o0", "type": "text", "x": 316, "y": 104, "label": "total: finally", "tone": "red", "size": 18}], "note": "total has no except, but it has **finally**. finally runs even while an exception passes through, so 'total: finally' is printed. Then the total box disappears too.", "guess": {"ask": "Where does the exception go after finally?", "choices": ["it vanishes", "on to main"], "answer": ["on to main"]}}, {"title": "main catches", "remove": ["st2"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "main's except ValueError catches it", "tone": "red", "size": 20}, {"id": "st1", "type": "box", "x": 40, "y": 276, "w": 256, "h": 44, "label": "main() · try/except", "tone": "blue", "size": 19}, {"id": "err", "type": "box", "x": 316, "y": 278, "w": 150, "h": 40, "label": "ValueError ✓", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "drop", "type": "arrow", "x": 486, "y": 244, "x2": 486, "y2": 298, "tone": "red"}, {"id": "o0", "type": "text", "x": 316, "y": 104, "label": "total: finally", "tone": "ink", "size": 18}, {"id": "o1", "type": "text", "x": 316, "y": 134, "label": "caught in main: ValueError", "tone": "red", "size": 18}], "note": "main's except ValueError matches the kind of exception, so it is ==caught here==. The except block runs and the exception is over.", "guess": {"ask": "After catching it, what does main do?", "choices": ["goes on to its next line", "stops too"], "answer": ["goes on to its next line"]}}, {"title": "main goes on", "remove": ["err", "drop"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "main moves to its next line", "tone": "red", "size": 20}, {"id": "st1", "type": "box", "x": 40, "y": 276, "w": 256, "h": 44, "label": "main() · try/except", "tone": "red", "size": 19}, {"id": "o1", "type": "text", "x": 316, "y": 134, "label": "caught in main: ValueError", "tone": "ink", "size": 18}, {"id": "o2", "type": "text", "x": 316, "y": 164, "label": "main: goes on", "tone": "red", "size": 18}], "note": "After catching it, main carries on as usual from the line after the try statement. The program did not stop."}]}
```
:::

On the left is the call stack, with the running function on top. The red ValueError box shows which floor the exception is on now, and the right side lists what has been printed so far.

The rule: when an exception happens, execution stops on that line and goes to **the first except block in the current function, from the top, whose class matches**. If none matches, only finally runs, the function ends, and the caller repeats the same search. If nothing ever catches it, the program stops and prints the error.

Here is the order in which the four blocks run inside one function.

```python
def parse(s):
    try:
        print("  try start")
        n = int(s)
    except ValueError as e:
        print("  except ValueError:", e)
        return None
    else:
        print("  else: no error")
        return n
    finally:
        print("  finally")

for s in ["4", "x"]:
    print(repr(s), "→", parse(s))
```

Output

```text
  try start
  else: no error
  finally
'4' → 4
  try start
  except ValueError: invalid literal for int() with base 10: 'x'
  finally
'x' → None
```

Even when leaving through a `return` statement, finally runs first.

## Why it works

1. **Why match by class**: exceptions form a hierarchy, so you can pick exactly "this kind of error only". That is why specific classes go first and broad ones last.
2. **Why a separate `else` block**: if work meant only for success sits inside try, an error of the same kind raised by that work is caught by mistake. Keep try narrow, around the lines that can fail, and move the rest to else.
3. **Why `finally` always runs**: cleanup that must happen on every path (success, failure or return), like closing a file or releasing a lock, gets one place to live.

## Where it breaks

- **Reading to the end of input**: when you don't know how many lines there are, catch the EOFError that the `input()` function raises at the end, and stop. The first two lines of the code below are practice-only; they imitate the input a judge would feed in.
- **Catching everything with an `except:` or `except Exception:` block**: it swallows even a NameError from a typo, so bugs hide. Name the classes you mean to catch.
- **A broad block written first** keeps the later blocks from ever being reached.
- **Chaining causes**: writing `raise NewError from e` keeps the original exception in the `__cause__` attribute.

```python
import io, sys
sys.stdin = io.StringIO("3\n4\n5\n")   # practice only: imitate the judge's input
total = 0
while True:
    try:
        line = input()
    except EOFError:                    # no more lines to read
        break
    total += int(line)
print(total)

try:
    [1][5]
except LookupError as e:                # catch it through IndexError's parent
    print(type(e).__name__, e)
try:
    try:
        {}["k"]
    except KeyError as e:
        raise ValueError("no setting") from e
except ValueError as e:
    print(repr(e), "cause:", repr(e.__cause__))
```

Output

```text
12
IndexError list index out of range
ValueError('no setting') cause: KeyError('k')
```

::: fold
**If you know JavaScript**

- **Same**: the try/finally flow (finally even before a return) and the rule "go to the nearest place that catches it".
- **How catching works**: a JavaScript `catch` block catches anything, and you sort out the kind inside with the `instanceof` operator. Python sorts by `except Class` blocks.
- **No `else` block**: in JavaScript you put success-only code inside try or use a flag variable.
- **What can be thrown**: JavaScript can throw a string, but in Python the statement `raise "text"` is a TypeError.
- **Failed conversion**: JavaScript's `Number("x")` call gives `NaN` instead of an error. Python's `int("x")` call stops with ValueError, so bad input shows up at once.
:::

## Check yourself

::: check
`try: x = d[k]` / `except KeyError: x = 0` and `x = d[k] if k in d else 0` give the same result. Which is EAFP and which is LBYL? What is shorter than both?

The first reads and catches the exception (EAFP); the second checks first with the `in` operator (LBYL). Here a single `x = d.get(k, 0)` call is the shortest.
:::

::: check
If the total function in the picture had an `except ValueError` block, how would the output change? Explain it in your own words.

The exception would be caught in total and never reach main. total's except block runs, then finally, and total returns the 4 it had added so far and ends normally. The loop broke off at "x", so "5" is never added. main prints 4, and the "caught in main" line never appears.
:::

::: check
Rebuild it without looking: draw three stack boxes (main, total, parse) on paper and write down, in order, where the exception from parse('x') stops and what gets printed.

It starts in parse, and the parse box disappears. In total, finally prints "total: finally", then the total box disappears too. main's except ValueError catches it and prints "caught in main: ValueError", then "main: goes on".
:::
