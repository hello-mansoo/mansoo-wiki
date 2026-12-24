---
{
  "title": "Stack (LIFO)",
  "summary": "The last thing in is the first thing out. A stack holds what is still waiting for its partner or its answer."
}
---
## Why bother?

How can you tell whether text with nested brackets closes properly? For example, `([]){}` is fine and `([)]` is broken. Each time a closing bracket appears, check that it matches "the most recently opened bracket that is still open".

Lots of jobs work **most recent first** like this: undo, function calls, finding "the next greater number to the right". A stack piles up whatever has no answer yet, and each new value settles answers starting from the top.

## Names first

- **Stack**: a structure where the last thing put in is the first taken out. Last-in, first-out, or LIFO.
- **push / pop**: put on top / take from the top. In Python these are a list's `append(x)` and `pop()`, both O(1).
- **top (peek)**: look at the top without taking it. In Python, `st[-1]`.
- **Monotonic stack**: a stack kept sorted in one direction at all times, for example getting smaller from bottom to top. When a new value would break that order, the values it breaks are popped and get their answers.

Picture a pile of plates in a restaurant. Clean plates go on top, and you take a plate from the top. The bottom plate comes out only after every plate above it is gone.

## Step by step

Start with the **bracket check**. The rule: push opening brackets; when a closing bracket comes, pop the top and see if it is the partner. When you finish reading, the stack must be empty. At the start the stack is empty and the text to read is the six characters `([]){}`.

::: sketch
```json
{"caption": "Bracket check: push openers, match each closer with the top", "kind": "frames", "width": 640, "height": 280, "frames": [{"title": "Start", "add": [{"id": "l1", "type": "text", "x": 24, "y": 52.0, "size": 20, "label": "text"}, {"id": "l2", "type": "text", "x": 24, "y": 238.0, "size": 20, "label": "stack"}, {"id": "ch0", "type": "box", "x": 150, "y": 30, "w": 48, "h": 44, "label": "(", "size": 24}, {"id": "ch1", "type": "box", "x": 208, "y": 30, "w": 48, "h": 44, "label": "[", "size": 24}, {"id": "ch2", "type": "box", "x": 266, "y": 30, "w": 48, "h": 44, "label": "]", "size": 24}, {"id": "ch3", "type": "box", "x": 324, "y": 30, "w": 48, "h": 44, "label": ")", "size": 24}, {"id": "ch4", "type": "box", "x": 382, "y": 30, "w": 48, "h": 44, "label": "{", "size": 24}, {"id": "ch5", "type": "box", "x": 440, "y": 30, "w": 48, "h": 44, "label": "}", "size": 24}, {"id": "empty", "type": "text", "x": 158, "y": 238.0, "size": 18, "tone": "mute", "label": "(empty)"}], "note": "The text has 6 characters and the stack is empty. Read one character at a time from the left.", "guess": {"ask": "The first character opens a bracket. What do you do?", "choices": ["push it", "pop"], "answer": ["push it"]}}, {"title": "char 1: push", "add": [{"id": "ch0", "type": "box", "x": 150, "y": 30, "w": 48, "h": 44, "label": "(", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "(", "size": 22, "tone": "red", "fill": "hachure"}], "note": "Opening bracket (: push it on top. The stack is 1 high.", "remove": ["empty"]}, {"title": "char 2: push", "add": [{"id": "ch1", "type": "box", "x": 208, "y": 30, "w": 48, "h": 44, "label": "[", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch0", "type": "box", "x": 150, "y": 30, "w": 48, "h": 44, "label": "(", "size": 24, "tone": "done"}, {"id": "s1", "type": "box", "x": 150, "y": 166, "w": 120, "h": 44, "label": "[", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "(", "size": 22}], "note": "Opening bracket [: push it on top. The stack is 2 high.", "guess": {"ask": "Next comes ]. Will it match the top?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "char 3: pop and compare", "add": [{"id": "ch2", "type": "box", "x": 266, "y": 30, "w": 48, "h": 44, "label": "]", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch1", "type": "box", "x": 208, "y": 30, "w": 48, "h": 44, "label": "[", "size": 24, "tone": "done"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "(", "size": 22}, {"id": "res", "type": "text", "x": 330, "y": 186, "size": 22, "tone": "blue", "label": "popped [  ·  partners"}], "note": "Closing bracket ]: pop the top. The popped [ ==is its partner==. 1 left.", "remove": ["s1"]}, {"title": "char 4: pop and compare", "add": [{"id": "ch3", "type": "box", "x": 324, "y": 30, "w": 48, "h": 44, "label": ")", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch2", "type": "box", "x": 266, "y": 30, "w": 48, "h": 44, "label": "]", "size": 24, "tone": "done"}, {"id": "empty", "type": "text", "x": 158, "y": 238.0, "size": 18, "tone": "mute", "label": "(empty)"}, {"id": "res", "type": "text", "x": 330, "y": 186, "size": 22, "tone": "blue", "label": "popped (  ·  partners"}], "note": "Closing bracket ): pop the top. The popped ( ==is its partner==. The stack is empty.", "remove": ["s0"]}, {"title": "char 5: push", "add": [{"id": "ch4", "type": "box", "x": 382, "y": 30, "w": 48, "h": 44, "label": "{", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch3", "type": "box", "x": 324, "y": 30, "w": 48, "h": 44, "label": ")", "size": 24, "tone": "done"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "{", "size": 22, "tone": "red", "fill": "hachure"}], "note": "Opening bracket {: push it on top. The stack is 1 high.", "remove": ["empty", "res"]}, {"title": "char 6: pop and compare", "add": [{"id": "ch5", "type": "box", "x": 440, "y": 30, "w": 48, "h": 44, "label": "}", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch4", "type": "box", "x": 382, "y": 30, "w": 48, "h": 44, "label": "{", "size": 24, "tone": "done"}, {"id": "empty", "type": "text", "x": 158, "y": 238.0, "size": 18, "tone": "mute", "label": "(empty)"}, {"id": "res", "type": "text", "x": 330, "y": 186, "size": 22, "tone": "blue", "label": "popped {  ·  partners"}], "note": "Closing bracket }: pop the top. The popped { ==is its partner==. The stack is empty.", "remove": ["s0"], "guess": {"ask": "All read. The verdict?", "choices": ["YES", "NO"], "answer": ["YES"]}}, {"title": "Verdict", "remove": ["res"], "add": [{"id": "ch5", "type": "box", "x": 440, "y": 30, "w": 48, "h": 44, "label": "}", "size": 24, "tone": "done"}, {"id": "verdict", "type": "text", "x": 330, "y": 186, "size": 30, "tone": "blue", "label": "YES"}], "note": "Everything is read and the stack is empty. Every bracket found its partner, so the answer is **YES**."}]}
```
:::

The top row is the text to read and the column below is the stack. Red marks the character being read or the bracket just pushed; blue text is the result of popping a matching partner.

Next, **a monotonic stack finds "the next greater number to the right"**. Keep the indexes that still have no answer on the stack. When a new value x is greater than the value on top, pop it and write x as that index's answer. We start with the array [3, 5, 2, 7, 4], every answer −1 (none), and an empty stack.

::: sketch
```json
{"caption": "Monotonic stack: the next greater number to the right", "kind": "frames", "width": 680, "height": 330, "frames": [{"title": "Start", "add": [{"id": "la", "type": "text", "x": 24, "y": 52.0, "size": 20, "label": "array a"}, {"id": "lr", "type": "text", "x": 24, "y": 142.0, "size": 20, "label": "answer"}, {"id": "ls", "type": "text", "x": 24, "y": 288.0, "size": 20, "label": "stack"}, {"id": "a0", "type": "box", "x": 170, "y": 30, "w": 60, "h": 44, "label": "3"}, {"id": "a1", "type": "box", "x": 244, "y": 30, "w": 60, "h": 44, "label": "5"}, {"id": "a2", "type": "box", "x": 318, "y": 30, "w": 60, "h": 44, "label": "2"}, {"id": "a3", "type": "box", "x": 392, "y": 30, "w": 60, "h": 44, "label": "7"}, {"id": "a4", "type": "box", "x": 466, "y": 30, "w": 60, "h": 44, "label": "4"}, {"id": "r0", "type": "box", "x": 170, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r1", "type": "box", "x": 244, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r2", "type": "box", "x": 318, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r3", "type": "box", "x": 392, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r4", "type": "box", "x": 466, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "ix0", "type": "text", "x": 195.0, "y": 90, "size": 18, "tone": "mute", "label": "0"}, {"id": "ix1", "type": "text", "x": 269.0, "y": 90, "size": 18, "tone": "mute", "label": "1"}, {"id": "ix2", "type": "text", "x": 343.0, "y": 90, "size": 18, "tone": "mute", "label": "2"}, {"id": "ix3", "type": "text", "x": 417.0, "y": 90, "size": 18, "tone": "mute", "label": "3"}, {"id": "ix4", "type": "text", "x": 491.0, "y": 90, "size": 18, "tone": "mute", "label": "4"}, {"id": "mempty", "type": "text", "x": 178, "y": 288.0, "size": 18, "tone": "mute", "label": "(empty)"}], "note": "Every answer starts at −1 (no greater number to the right). The stack will hold indexes still waiting for an answer.", "guess": {"ask": "Seeing x = 3 (index 0), what happens to the stack?", "choices": ["[0]", "stays empty"], "answer": ["[0]"]}}, {"title": "x = 3 (index 0)", "add": [{"id": "a0", "type": "box", "x": 170, "y": 30, "w": 60, "h": 44, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "0 (3)", "tone": "blue", "fill": "hachure"}], "note": "x = 3. The stack is empty, so nothing pops. Push index 0.", "remove": ["mempty"], "guess": {"ask": "When x = 5 comes, how many pop?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "x = 5 (index 1)", "add": [{"id": "a1", "type": "box", "x": 244, "y": 30, "w": 60, "h": 44, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "a0", "type": "box", "x": 170, "y": 30, "w": 60, "h": 44, "label": "3"}, {"id": "r0", "type": "box", "x": 170, "y": 120, "w": 60, "h": 44, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "1 (5)", "tone": "blue", "fill": "hachure"}], "note": "x = 5. Pop while the top value is smaller than 5: 0 (3). Those indexes get the answer **5**. Then push index 1.", "guess": {"ask": "When x = 2 comes, how many pop?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "x = 2 (index 2)", "add": [{"id": "a2", "type": "box", "x": 318, "y": 30, "w": 60, "h": 44, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "a1", "type": "box", "x": 244, "y": 30, "w": 60, "h": 44, "label": "5"}, {"id": "r0", "type": "box", "x": 170, "y": 120, "w": 60, "h": 44, "label": "5"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "1 (5)"}, {"id": "m1", "type": "box", "x": 170, "y": 216, "w": 120, "h": 44, "label": "2 (2)", "tone": "blue", "fill": "hachure"}], "note": "x = 2. The top value (5) is bigger than 2, so nothing pops. Push index 2.", "guess": {"ask": "When x = 7 comes, how many pop?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "x = 7 (index 3)", "add": [{"id": "a3", "type": "box", "x": 392, "y": 30, "w": 60, "h": 44, "label": "7", "tone": "yellow", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 318, "y": 30, "w": 60, "h": 44, "label": "2"}, {"id": "r2", "type": "box", "x": 318, "y": 120, "w": 60, "h": 44, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r1", "type": "box", "x": 244, "y": 120, "w": 60, "h": 44, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "3 (7)", "tone": "blue", "fill": "hachure"}], "note": "x = 7. Pop while the top value is smaller than 7: 2 (2), 1 (5). Those indexes get the answer **7**. Then push index 3.", "remove": ["m1"], "guess": {"ask": "When x = 4 comes, how many pop?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "x = 4 (index 4)", "add": [{"id": "a4", "type": "box", "x": 466, "y": 30, "w": 60, "h": 44, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 392, "y": 30, "w": 60, "h": 44, "label": "7"}, {"id": "r2", "type": "box", "x": 318, "y": 120, "w": 60, "h": 44, "label": "7"}, {"id": "r1", "type": "box", "x": 244, "y": 120, "w": 60, "h": 44, "label": "7"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "3 (7)"}, {"id": "m1", "type": "box", "x": 170, "y": 216, "w": 120, "h": 44, "label": "4 (4)", "tone": "blue", "fill": "hachure"}], "note": "x = 4. The top value (7) is bigger than 4, so nothing pops. Push index 4.", "guess": {"ask": "Indexes 3, 4 are left at the end. Their answer?", "choices": ["-1", "4", "7"], "answer": ["-1"]}}, {"title": "End", "add": [{"id": "a4", "type": "box", "x": 466, "y": 30, "w": 60, "h": 44, "label": "4"}, {"id": "r3", "type": "box", "x": 392, "y": 120, "w": 60, "h": 44, "label": "-1", "tone": "blue", "fill": "hachure"}, {"id": "r4", "type": "box", "x": 466, "y": 120, "w": 60, "h": 44, "label": "-1", "tone": "blue", "fill": "hachure"}, {"id": "final", "type": "text", "x": 330, "y": 246, "size": 20, "label": "answer = [5, 7, 7, -1, -1]"}], "note": "All done. Indexes 3, 4 remain on the stack: nothing greater comes to their right, so they stay −1. Each element is pushed once and popped at most once: O(N)."}]}
```
:::

A stack cell like "1 (5)" means "index 1, value 5". Red cells are answers just settled. The values in the stack always get smaller from bottom to top.

Now run both as code.

```python
pair = {")": "(", "]": "[", "}": "{"}      # closing bracket → its opening partner

def check(s):
    st = []
    for c in s:
        if c in "([{":
            st.append(c)                   # push opening brackets
        elif not st or st.pop() != pair[c]:
            return "NO"                    # empty, or the top is not its partner
    return "YES" if not st else "NO"       # leftover openers mean failure

for s in ["([]){}", "([)]", "((", "}{"]:
    print(s, check(s))

a = [3, 5, 2, 7, 4]                        # next greater number to the right
ans = [-1] * len(a)
st = []                                    # indexes still waiting for an answer
for i, x in enumerate(a):
    while st and a[st[-1]] < x:
        ans[st.pop()] = x                  # x is their answer
    st.append(i)
    print(f"x={x}: stack (indexes) {st}, answer {ans}")
```

Output

```text
([]){} YES
([)] NO
(( NO
}{ NO
x=3: stack (indexes) [0], answer [-1, -1, -1, -1, -1]
x=5: stack (indexes) [1], answer [5, -1, -1, -1, -1]
x=2: stack (indexes) [1, 2], answer [5, -1, -1, -1, -1]
x=7: stack (indexes) [3], answer [5, 7, 7, -1, -1]
x=4: stack (indexes) [3, 4], answer [5, 7, 7, -1, -1]
```

## Why it works

1. Brackets must close from the inside out. The bracket opened last closes first, which is exactly the LIFO shape.
2. The values left in a monotonic stack shrink from bottom to top; a bigger value on top would already have been popped. So everything smaller than a new x sits together at the top, and you pop from the top.
3. Each element is pushed once and popped at most once. Even with a while inside the for, the total number of pops is at most N, so it is O(N). Much faster than checking every pair, O(N²).

## Where it breaks

- **Popping an empty stack**: Python stops with IndexError. Check with `if st` before popping. The `}{` input in the bracket check is exactly this case.
- **Something left at the end**: `((` never mismatches, but the stack is not empty, so the answer is NO. The final check is easy to forget.
- **Push indexes, not values**: when you need a place to write the answer, push the index. The code above reads the value with `a[st[-1]]`.
- **Equal values**: whether you want "greater" or "greater or equal" decides between `<` and `<=`. Always test an example with repeated values.

## Compared with

:::: compare
::: col
**Stack (LIFO)**

Takes out the last thing put in. Used for bracket matching, undo and depth-first search.
:::
::: col
**Queue (FIFO)**

Takes out the first thing put in. Used for waiting lines and breadth-first search.
:::
::::

::: fold
**If you know JavaScript**

Both languages use the end of an array as the top of the stack. JavaScript's `push`, `pop` and `at(-1)` match Python's `append`, `pop` and `[-1]`. The only difference is popping an empty stack.

```javascript
const st = [];
st.push(1);
console.log(st.pop(), st.pop());   // the second pop is from an empty stack
```

Output

```text
1 undefined
```

JavaScript quietly returns `undefined`, so the bug shows up later. Python stops right away with IndexError. The JavaScript engine's call stack is the same LIFO structure.
:::

## Check yourself

::: check
Checking `([)]`: at which character does it fail, and why? Draw the stack as in the first picture.

At the third character, `)`. The stack then has an opening square bracket on top of an opening round one. Popping the top gives the square bracket, but the partner of a closing round bracket is an opening round one.
:::

::: check
The monotonic stack code has a while inside a for. Why is it O(N) and not O(N²)?

Each index enters the stack once and can leave it once. Adding up every turn of the while gives the number of pops, which is at most N.
:::

::: check
Without looking, describe how to find "the nearest smaller number to the left". What do you pop from the stack, and when?

Go from the left. While the top value is at least x, pop it (for anything to the right of x it can never be the answer again). What remains on top is the answer; if the stack is empty, there is none. Then push x.
:::
