---
{
  "title": "Names, objects and references",
  "summary": "A Python variable is not a box that holds a value. It is a name tag stuck on an object."
}
---
## Why bother?

You put a list into another variable and changed only that one. Why did the original list change too?

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
```

Output

```text
[1, 2, 3, 4]
```

Only b was changed, yet a changed as well. But with whole numbers, running `b = a` and then `b += 1` leaves a alone. And a list you pass into a function can come back changed. If you picture a variable as "a box that holds a value", you can't explain all three at once.

Python has one rule. **A variable is not a box; it is a name tag stuck on an object, and the equals sign (`=`) never copies anything. It only sticks a tag on.** With this one picture, the next topics (mutable and immutable values, `is` versus `==`, function arguments) all line up.

## Names first

- **Object**: one value created in memory. It has three things: an identity, a type and a value. In Python everything is an object: the number 5, strings, lists, functions, even modules.
- **Name**: an identifier that points at an object. People usually call it a variable.
- **Binding**: attaching a name to an object. An assignment with the equals sign, a function parameter, the loop variable of a `for` statement, a `def` statement and an `import` statement are all bindings.
- **Reference**: the arrow from a name (or from one slot of a list) to an object.
- **Identity and the `id()` function**: a number that never changes while the object is alive. In CPython, the most widely used implementation of Python, it is the memory address.
- **Aliasing**: one object having two or more names.
- **Namespace**: a table of "name → object". Each module has one, and each function call gets its own.

The picture to keep is a **name tag**. Objects are things sitting in a storeroom, and names are tags tied to them. One thing can carry several tags, and you can untie a tag and tie it to something else. Adding a tag never creates a second thing.

## Where we start

We'll run these five lines one at a time.

```python
x = [1, 2, 3]
y = x
z = list(x)
x.append(4)
x = [9]
```

Before anything runs, there are no names or objects of our own (leaving out built-in names such as `print`). The namespace table is empty.

| Name | Object it points at |
|---|---|
| (none) | |

## Step by step

There are two rules.

1. **The equals sign sticks the name on the left onto the object on the right.** A new name gets a new tag; a name already stuck somewhere is untied and moved.
2. **A method call (such as `x.append(4)`) leaves every tag where it is and changes the object itself.**

::: sketch
```json
{"caption": "Name tags (names) pointing at objects as five lines run", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "before any line", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "before any line", "tone": "mute", "size": 20}, {"id": "h1", "type": "text", "x": 40, "y": 78, "label": "names", "tone": "mute", "size": 18}, {"id": "h2", "type": "text", "x": 330, "y": 78, "label": "objects", "tone": "mute", "size": 18}], "note": "Nothing has run yet. **Name tags** (names) will go on the left and **objects** on the right.", "guess": {"ask": "What does x = [1, 2, 3] create?", "choices": ["only a list object", "only the tag x", "both"], "answer": ["both"]}}, {"title": "x = [1, 2, 3]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x = [1, 2, 3]", "tone": "red", "size": 22}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3]", "tone": "red"}, {"id": "tx", "type": "box", "x": 40, "y": 128, "w": 70, "h": 44, "label": "x", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "ax", "type": "arrow", "x": 114, "y": 150, "x2": 324, "y2": 196, "tone": "red"}], "note": "The list on the right is made first (object **①**). Then the tag **x** is attached to ①. The equals sign means 'attach this tag to this object'.", "guess": {"ask": "After y = x, how many object boxes are there?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "y = x", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "y = x", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 330, "y": 32, "label": "x is y → True", "tone": "blue", "size": 20}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3]", "tone": "ink"}, {"id": "ty", "type": "box", "x": 40, "y": 218, "w": 70, "h": 44, "label": "y", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "ax", "type": "arrow", "x": 114, "y": 150, "x2": 324, "y2": 196, "tone": "ink"}, {"id": "ay", "type": "arrow", "x": 114, "y": 240, "x2": 324, "y2": 214, "tone": "red"}], "note": "No copy. Object ① just gets a second tag, **y**. There is still one box, so ==x is y is True==.", "guess": {"ask": "After z = list(x), how many object boxes are there?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "z = list(x)", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "z = list(x)", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 330, "y": 32, "label": "x is z → False", "tone": "blue", "size": 20}, {"id": "o1", "type": "box", "x": 330, "y": 305, "w": 230, "h": 50, "label": "② [1, 2, 3]", "tone": "red"}, {"id": "tz", "type": "box", "x": 40, "y": 308, "w": 70, "h": 44, "label": "z", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "ay", "type": "arrow", "x": 114, "y": 240, "x2": 324, "y2": 214, "tone": "ink"}, {"id": "az", "type": "arrow", "x": 114, "y": 330, "x2": 324, "y2": 330, "tone": "red"}], "note": "list(x) reads ①'s contents and builds a **new list ②**. Same contents, so 'same contents?' is True, but a different box, so **x is z is False**.", "guess": {"ask": "After x.append(4), which list do you see through y?", "choices": ["[1, 2, 3]", "[1, 2, 3, 4]"], "answer": ["[1, 2, 3, 4]"]}}, {"title": "x.append(4)", "remove": ["is"], "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x.append(4)", "tone": "red", "size": 22}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3, 4]", "tone": "red"}, {"id": "o1", "type": "box", "x": 330, "y": 305, "w": 230, "h": 50, "label": "② [1, 2, 3]", "tone": "ink"}, {"id": "az", "type": "arrow", "x": 114, "y": 330, "x2": 324, "y2": 330, "tone": "ink"}], "note": "No tag moved. Object ① **itself** grew. So you see [1, 2, 3, 4] through x and through y alike. ② is unchanged.", "guess": {"ask": "After x = [9], which list do you see through y?", "choices": ["[9]", "[1, 2, 3, 4]"], "answer": ["[1, 2, 3, 4]"]}}, {"title": "x = [9]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x = [9]", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 330, "y": 32, "label": "x is y → False", "tone": "blue", "size": 20}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3, 4]", "tone": "ink"}, {"id": "o2", "type": "box", "x": 330, "y": 100, "w": 230, "h": 50, "label": "③ [9]", "tone": "red"}, {"id": "ax", "type": "arrow", "x": 114, "y": 150, "x2": 324, "y2": 116, "tone": "red"}], "note": "A new list ③ appears and **only tag x** moves to it. ① was not touched, and y is still on it. Now ==x is y is False==."}]}
```
:::

Blue cells are name tags and the boxes on the right are objects. ①②③ number the objects in the order they were made, and red marks what this line changed. The blue text at the top is Python's own answer at that moment.

Let's run the same thing to check.

```python
x = [1, 2, 3]
y = x
z = list(x)
print(x is y, x is z, x == z)   # same object? same contents?
x.append(4)
print(x, y, z)
x = [9]
print(x, y, z, x is y)
```

Output

```text
True False True
[1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3]
[9] [1, 2, 3, 4] [1, 2, 3] False
```

The `is` operator asks "are these two names on the same object?" and the `==` operator asks "do these two objects hold the same contents?" x and z hold the same contents but are different boxes, so the first answer is False and the second is True.

## Why it works

1. In Python you don't declare a type for a variable. One name can point at a number now and at a list later.
2. A value whose size and kind aren't fixed can't live in a slot of fixed size. So a name only **points at** an object.
3. That makes assignment just hanging one arrow. Even a list with a million items is assigned in one step. If you want a copy, you must **ask for one** with `list(x)`, `x[:]` or `x.copy()`.
4. Calling a function follows the same rule. The official FAQ says arguments are "passed by assignment": the parameter is one more tag on the argument object.

```python
def add_one(nums):
    nums.append(1)   # changes the object the parameter points at (the same one as data outside)
    nums = [0]       # moves only the tag nums inside the function to a new object
    return nums

data = [5]
r = add_one(data)
print(data, r)
```

Output

```text
[5, 1] [0]
```

The outside data got a 1 added. But the tag data is still on the original object. The first line in the function changed the object; the second line only moved the function's own tag.

::: why
"Changed the object" and "moved the tag" are different events. A method call changes the object; the equals sign moves a tag. Telling these two apart answers most "why did my original change?" puzzles.
:::

## Where it breaks

- **Shallow copy**: calling `list(x)` builds only a new outer list and shares the objects inside it. A list inside the list is still shared. To copy all the way down, make a deep copy with the `copy.deepcopy` function.
- **The `del x` statement only removes the tag.** The object lives on while any other name or slot points at it. CPython counts the references to each object and usually frees it the moment the count hits 0. The `sys.getrefcount` function reports one extra: the temporary reference made while passing the object in.
- **Built-in names are just names too.** Writing `list = [1, 2]` moves the tag `list` off the built-in type and onto your list. After that, calling `list("ab")` fails. Avoid names like list, dict, str, sum and max for your own variables.

```python
import copy, sys
grid = [[0], [0]]
g2 = list(grid)              # shallow copy
g2[0].append(1)
g3 = copy.deepcopy(grid)     # deep copy
g3[1].append(7)
print(grid, g2, g3)

a = [1, 2]
print(sys.getrefcount(a))    # a + the temporary reference from passing it in
b = a
print(sys.getrefcount(a))    # one more for b
del b
print(sys.getrefcount(a))

list = [1, 2]                # moves the built-in name list onto my list
try:
    list("ab")
except TypeError as e:
    print("TypeError:", e)
```

Output

```text
[[0, 1], [0]] [[0, 1], [0]] [[0, 1], [0, 7]]
2
3
2
TypeError: 'list' object is not callable
```

The first line shows that the inner list changed through the shallow copy g2 also shows up in the original grid. The change made through the deep copy g3 stays in g3 only.

## Compared with

:::: compare
::: col
**The box picture (doesn't match Python)**

Each variable has a box, and the line `y = x` copies the contents. Then y would still be [1, 2, 3] after `x.append(4)`. That's not what actually happens.
:::
::: col
**The name-tag picture (Python's rule)**

One object, two tags. Calling `x.append(4)` changes the object, so through y you also see [1, 2, 3, 4]. That matches the real output.
:::
::::

The closest everyday thing is a **shortcut** on your computer. If two desktop shortcuts point at the same document, editing through either one changes the same document. Deleting one shortcut leaves the document in place, just like the `del` statement removes only a tag.

::: fold
**If you know JavaScript**

JavaScript also handles arrays and objects by reference, so the same five lines give the same result.

```js
let x = [1, 2, 3];
let y = x;
let z = [...x];
x.push(4);
x = [9];
console.log(x, y, z);
```

Output

```text
[ 9 ] [ 1, 2, 3, 4 ] [ 1, 2, 3 ]
```

Three things differ.

- **Primitives**: JavaScript treats numbers and strings as primitive values, not objects. In Python the number 5 is an object too, and a name just points at it. Integers are immutable, which is why they *look* like primitives (next page).
- **No const**: a const declaration in JavaScript promises "this name won't move to another object". Python has no such promise; by convention an all-caps name (`MAX_N`) is treated as a constant.
- **Asking "same object?"**: JavaScript compares arrays with `===` to see if they are the same object. In Python that question belongs to the `is` operator, and the `==` operator compares contents.
:::

## Check yourself

::: check
Run the three lines `a = [1]`, `b = a`, `a = a + [2]`. What is b? What if the last line were `a += [2]` instead?

The line `a = a + [2]` builds a new list and moves only the tag a. So b is still the original `[1]`. For a list, the line `a += [2]` grows the object in place, so through b you also see the longer list `[1, 2]`. The next page (mutable and immutable) covers this difference in detail.
:::

::: check
Calling the function `def f(nums): nums = []` doesn't empty the list outside. Explain why with the name-tag picture.

The moment you call it, the parameter tag nums is stuck onto the outside list as one more tag. The line `nums = []` moves only the function's own tag nums to a new empty list; the outside name and the original object are untouched. To empty it, change the object, as in `nums.clear()`.
:::

::: check
Rebuild it without looking: write the five lines yourself, draw the "name → object" picture by hand after each line, and compare with the figure above.

If you got it, the last picture is x → [9], y → [1, 2, 3, 4], z → [1, 2, 3]. If something is off, first ask whether that line "changed an object" or "moved a tag".
:::
