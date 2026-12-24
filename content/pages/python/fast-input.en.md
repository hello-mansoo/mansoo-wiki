---
{
  "title": "Fast input: sys.stdin.readline",
  "summary": "Why you read with sys.stdin instead of input() when the input runs to hundreds of thousands of lines, and the newline trap."
}
---
## Why bother?

The algorithm is right, so why the time-out? Sometimes the culprit is not the computing but the **reading**.

A judge streams the input file into your program's standard input. For input like 200,000 lines of graph edges, calling the `input()` function 200,000 times can spend more than 0.3 seconds just reading, before any computing starts (we measure it below). With a 1-second limit, that much less time is left to compute.

## Names first

- **Standard input (stdin)**: the stream of characters coming into a program, as if typed on a keyboard. In Python it is the text file object that the name `sys.stdin` points to.
- **The `input()` function**: reads the next line and returns it with the trailing newline character (`\n`) cut off. If there are no more lines, it raises the EOFError exception.
- **The `sys.stdin.readline()` method**: reads the next line and returns it **with** the newline. At the end it returns the empty string (`""`).
- **The `sys.stdin.read()` method**: returns everything that is left as one string.
- **EOF (End Of File)**: the input has ended.

As a picture, standard input is a **scroll of paper**, and Python keeps a single **bookmark** at the spot it has read up to. Whichever way you read, the same bookmark moves forward.

## Step by step

The input is two lines (`9 2` and `3 5 2`). The bookmark starts at the very beginning. We read three ways and watch the bookmark and the values we get back.

::: sketch
```json
{"caption": "The read position moving over standard input", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "before reading", "add": [{"id": "lb", "type": "text", "x": 24, "y": 72, "label": "standard input (one character per cell)", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "ink", "size": 22}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "ink", "size": 22}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "ink", "size": 22}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "ink", "size": 22}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "ink", "size": 22}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "ink", "size": 22}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "ink", "size": 22}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "ink", "size": 22}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "ink", "size": 22}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "ink", "size": 22}, {"id": "cur", "type": "text", "x": 40, "y": 166, "label": "▲", "tone": "red", "size": 22}, {"id": "curl", "type": "text", "x": 24, "y": 200, "label": "read position: 0", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "before reading", "tone": "mute", "size": 22}], "note": "Two lines of input sit in the cells, one character each. ␣ is a space and \\n is the newline character. Python remembers ==how far it has read== as a single position, starting at 0.", "guess": {"ask": "What does input() return?", "choices": ["'9 2'", "'9 2\\n'"], "answer": ["'9 2'"]}}, {"title": "input()", "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "red", "size": 22}, {"id": "cur", "type": "text", "x": 256, "y": 166, "label": "▲", "tone": "red", "size": 22}, {"id": "curl", "type": "text", "x": 24, "y": 200, "label": "read position: 4", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "input()", "tone": "red", "size": 24}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ '9 2'", "tone": "blue", "size": 26}, {"id": "cut", "type": "text", "x": 260, "y": 248, "label": "\\n is cut off", "tone": "red", "size": 18}], "note": "input() reads the next line up to \\n, **cuts off the \\n** and returns '9 2'. The position moves to the start of the next line (4).", "guess": {"ask": "What does readline() return next?", "choices": ["'3 5 2'", "'3 5 2\\n'"], "answer": ["'3 5 2\\n'"]}}, {"title": "readline()", "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "mute", "size": 22}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "cur", "type": "text", "x": 556, "y": 166, "label": "▲", "tone": "red", "size": 22}, {"id": "curl", "type": "text", "x": 24, "y": 200, "label": "read position: 10 (end)", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "sys.stdin.readline()", "tone": "red", "size": 24}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ '3 5 2\\n'", "tone": "blue", "size": 26}, {"id": "cut", "type": "text", "x": 260, "y": 248, "label": "\\n kept", "tone": "red", "size": 18}], "note": "readline() reads the next line but returns it **with the \\n kept**: '3 5 2\\n'. The position is now the end (10). input() reads from the same sys.stdin, so the position carries over.", "guess": {"ask": "What does readline() return at the end?", "choices": ["''", "EOFError"], "answer": ["''"]}}, {"title": "readline() at the end", "add": [{"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "mute", "size": 22}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "mute", "size": 22}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ ''", "tone": "blue", "size": 26}, {"id": "cut", "type": "text", "x": 260, "y": 248, "label": "empty string, no error", "tone": "red", "size": 18}], "note": "Calling readline() again at the end returns ==the empty string ''==. It is not an error, so if you miss the end you keep getting empty strings.", "guess": {"ask": "What does input() do at the end?", "choices": ["''", "EOFError"], "answer": ["EOFError"]}}, {"title": "input() at the end", "remove": ["cut"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "input()", "tone": "red", "size": 24}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ EOFError", "tone": "red", "size": 26}], "note": "Calling input() at the same end raises the **EOFError** exception. The two report the end in different ways."}, {"title": "read().split()", "remove": ["ret"], "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "data = sys.stdin.read().split()", "tone": "red", "size": 22}, {"id": "lt", "type": "text", "x": 24, "y": 268, "label": "data (list of tokens)", "tone": "mute", "size": 18}, {"id": "t0", "type": "box", "x": 24, "y": 290, "w": 56, "h": 44, "label": "'9'", "tone": "ink", "size": 20}, {"id": "t1", "type": "box", "x": 90, "y": 290, "w": 56, "h": 44, "label": "'2'", "tone": "ink", "size": 20}, {"id": "t2", "type": "box", "x": 156, "y": 290, "w": 56, "h": 44, "label": "'3'", "tone": "ink", "size": 20}, {"id": "t3", "type": "box", "x": 222, "y": 290, "w": 56, "h": 44, "label": "'5'", "tone": "ink", "size": 20}, {"id": "t4", "type": "box", "x": 288, "y": 290, "w": 56, "h": 44, "label": "'2'", "tone": "ink", "size": 20}], "note": "Now the same input, read from the start another way. read() takes ==everything left at once==, and split() cuts it at spaces and newlines into five tokens.", "guess": {"ask": "What do two next(it) calls give?", "choices": ["'9', '2'", "'9 2', '3 5 2'"], "answer": ["'9', '2'"]}}, {"title": "next(it) twice", "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "mute", "size": 22}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "mute", "size": 22}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "mute", "size": 22}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "it = iter(data); next(it), next(it)", "tone": "red", "size": 22}, {"id": "t0", "type": "box", "x": 24, "y": 290, "w": 56, "h": 44, "label": "'9'", "tone": "blue", "size": 20, "fill": "hachure"}, {"id": "t1", "type": "box", "x": 90, "y": 290, "w": 56, "h": 44, "label": "'2'", "tone": "blue", "size": 20, "fill": "hachure"}, {"id": "tcur", "type": "text", "x": 176, "y": 356, "label": "▲", "tone": "red", "size": 22}, {"id": "ret", "type": "text", "x": 380, "y": 312, "label": "→ '9', '2'", "tone": "blue", "size": 24}], "note": "An iterator made with iter() remembers how far it has handed things out. Two next() calls give '9' and '2', and the next next() will give '3'."}]}
```
:::

Blue cells are the characters this call read; faded cells were read earlier. The red ▲ is where the next read starts.

The second line of the code below is practice-only. It swaps the name `sys.stdin` for a bundle of text so we can imitate the judge's input. Delete it when you submit.

```python
import io, sys
sys.stdin = io.StringIO("9 2\n3 5 2\n")      # practice only: imitate the judge's input
first = input()
second = sys.stdin.readline()
third = sys.stdin.readline()
print(repr(first), repr(second), repr(third))   # repr shows the hidden \n too
try:
    input()
except EOFError:
    print("input() at the end: EOFError")
```

Output

```text
'9 2' '3 5 2\n' ''
input() at the end: EOFError
```

Coding tests use two shapes. One puts readline in place of the name `input`; the other reads everything and splits it into tokens.

```python
import io, sys
sys.stdin = io.StringIO("2 3\nhello\n7 8\n")   # practice only: imitate the judge's input

input = sys.stdin.readline              # 1) move the name input to the fast method
n, m = map(int, input().split())        # split() and int() ignore the \n for you
word = input().strip()                  # strip is a must when you keep the text

data = sys.stdin.read().split()         # 2) all remaining input as a list of tokens
it = iter(data)
a, b = int(next(it)), int(next(it))     # one token at a time
print(n, m, repr(word), data, a, b)
```

Output

```text
2 3 'hello' ['7', '8'] 7 8
```

## Why it works

The CPython 3.9 source (the `builtin_input_impl` function) shows that the `input()` function does this on every call:

1. Checks the audit hook and **flushes standard error**.
2. Calls the `sys.stdin.fileno()` method and asks the operating system **whether it is a terminal (isatty)**.
3. **Flushes standard output.**
4. Only then reads one line and builds a **new string** with the trailing newline character (`\n`) cut off.

Steps 1 to 3 exist for a person typing at a terminal and are useless for file input, but 200,000 times they add up. The `readline` method does only the reading in step 4, and the `read().split()` call does both reading and splitting **in one go** inside C code. Let's read the same 200,000 lines three ways and sum them.

```python
import os, subprocess, sys, tempfile, time   # times vary a little on every run

N = 200_000
path = os.path.join(tempfile.mkdtemp(), "in.txt")
with open(path, "w") as f:                     # first line N, then N integer lines
    f.write(f"{N}\n" + "\n".join(str(i % 1000) for i in range(N)) + "\n")

loop = "n = int(input())\ns = 0\nfor _ in range(n): s += int(input())\nprint(s)"
readers = {
    "input()": loop,
    "sys.stdin.readline": "import sys\ninput = sys.stdin.readline\n" + loop,
    "sys.stdin.read().split()": "import sys\nd = sys.stdin.read().split()\nprint(sum(map(int, d[1:])))",
}
for name, code in readers.items():
    best = None
    for _ in range(3):                         # measure three times, keep the fastest
        with open(path) as f:
            t = time.perf_counter()
            out = subprocess.run([sys.executable, "-c", code], stdin=f,
                                 capture_output=True, text=True).stdout.strip()
            sec = time.perf_counter() - t
        best = sec if best is None else min(best, sec)
    print(f"{name:25} sum={out}  {best:.2f}s")
```

Output

```text
input()                   sum=99900000  0.43s
sys.stdin.readline        sum=99900000  0.15s
sys.stdin.read().split()  sum=99900000  0.09s
```

Measured with Python 3.9 on a Mac that was busy with a lot of other work. The times include interpreter start-up and change from run to run. Over six runs the `input()` line took 0.26 to 0.56 seconds and was always about 3 to 4 times slower than readline.

## Where it breaks

- **The newline character (`\n`) stays**: the value `'hello\n'` read with the `readline()` method is not equal to `'hello'`. Add the `.strip()` method before comparing or storing text. If spaces at either end of a line matter, use only the `.rstrip("\n")` method.
- **Miss the end and empty strings keep coming**: stop with the line `if not line: break`.
- **The `read()` method waits for EOF**: typing at a terminal, you must press Ctrl+D (Mac, Linux) to finish. Feeding a file is fine.
- **For a few lines**, the `input()` function is plenty. Problems where you fill in a function (Programmers) need no reading code at all.
- **Output costs time too**: instead of calling the `print` function tens of thousands of times, write it once in the form `"\n".join(map(str, ans))`.

::: fold
**If you know JavaScript**

The `require("fs").readFileSync(0, "utf8")` call you used for Baekjoon in Node.js is the same strategy as the `sys.stdin.read()` call: read all input at once, then split on whitespace.

- In Python the `split()` method with no argument treats any run of spaces, tabs and newlines as one gap and never makes empty pieces. In JavaScript, after `split(/\s+/)` you must remove the trailing empty string with a `filter(Boolean)` call.
- The "next token" you got with `data[i++]` in JavaScript is handled in Python by one iterator (`it`) and the `next(it)` call.
:::

## Check yourself

::: check
After the line `input = sys.stdin.readline`, why is the condition `if input() == "yes":` always false?

readline keeps the newline character (`\n`) at the end of the line, so the value read is the string `"yes\n"`. Write the condition as `input().strip() == "yes"`.
:::

::: check
Explain in your own words, using "what it does on every call", why the `input()` function is slower than readline.

Every call it flushes standard error and standard output, asks whether the input is a terminal (fileno, isatty), and builds a new string with the newline character (`\n`) cut off. All of that is for a person typing, and useless for file input.
:::

::: check
Rebuild it without looking: the first line holds N, and the next N lines hold "name score". Read it with the `sys.stdin.read().split()` call and the `next` function into a list of `(name, score)` tuples.

Three lines: `it = iter(sys.stdin.read().split())`, `n = int(next(it))`, `rows = [(next(it), int(next(it))) for _ in range(n)]`. The two next calls inside the tuple run left to right.
:::
