---
{
  "title": "Sorting with key: sorted, key and stable sort",
  "summary": "Build one sort value (a key) per item, line items up by it, and keep the original order on ties."
}
---
## Why bother?

How do you line up four students "oldest first, and by name when the age is the same"? Sorting like this is the first line of many greedy and graph problems. "By finishing time" and "edges by cost" are the same kind of job.

In Python you only hand over **a function that turns one item into one sort value**. Learn two rules and a multi-rule sort fits on one line, and you can predict the order of items whose sort values tie.

## Names first

- **Sorting**: laying items out again in a set order.
- **`sorted()` function**: returns a **new list** in order. The original stays as it was.
- **`list.sort()` method**: sorts the list **in place** and returns `None`.
- **Key function**: takes one item and returns the value to sort it by (its key). It is called **once per item**.
- **Lexicographic comparison**: tuples compare from the first slot and look at the next slot only on a tie.
- **Stable sort**: items with equal keys keep their original order. The Python docs guarantee this.
- **`functools.cmp_to_key()` function**: turns a two-item compare function (negative, zero or positive) into a key.

Think of a key as **a numbered ticket**. Every item gets one ticket, and the line is formed by tickets only. On equal tickets, whoever was there first stands in front.

## Step by step

The list `people` holds four `(name, age)` tuples at positions 0 to 3. The key will be the tuple `(-age, name)`. A minus sign turns a bigger age into a smaller number, so it moves forward in a smallest-first sort.

::: sketch
```json
{"caption": "Lining up four people by key: a tuple key, age only (stable sort), and two passes", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "start", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "people = [...]  (positions 0-3)", "tone": "mute", "size": 19}, {"id": "hl", "type": "text", "x": 44, "y": 70, "label": "people", "tone": "mute", "size": 18}, {"id": "ix0", "type": "text", "x": 24, "y": 117, "label": "0", "tone": "mute", "size": 18}, {"id": "in0", "type": "box", "x": 44, "y": 96, "w": 140, "h": 42, "label": "('kim', 30)", "size": 19}, {"id": "ix1", "type": "text", "x": 24, "y": 175, "label": "1", "tone": "mute", "size": 18}, {"id": "in1", "type": "box", "x": 44, "y": 154, "w": 140, "h": 42, "label": "('lee', 25)", "size": 19}, {"id": "ix2", "type": "text", "x": 24, "y": 233, "label": "2", "tone": "mute", "size": 18}, {"id": "in2", "type": "box", "x": 44, "y": 212, "w": 140, "h": 42, "label": "('park', 30)", "size": 19}, {"id": "ix3", "type": "text", "x": 24, "y": 291, "label": "3", "tone": "mute", "size": 18}, {"id": "in3", "type": "box", "x": 44, "y": 270, "w": 140, "h": 42, "label": "('choi', 25)", "size": 19}], "note": "Four people stand at their original positions, **0 to 3**. We want the oldest first, and the same age in name order.", "guess": {"ask": "What is kim's key (-p[1], p[0])?", "choices": ["(30, 'kim')", "(-30, 'kim')", "('kim', -30)"], "answer": ["(-30, 'kim')"]}}, {"title": "compute keys", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "sorted(people, key=lambda p: (-p[1], p[0]))", "tone": "red", "size": 19}, {"id": "hk", "type": "text", "x": 228, "y": 70, "label": "key", "tone": "mute", "size": 18}, {"id": "ar0", "type": "arrow", "x": 190, "y": 117, "x2": 222, "y2": 117, "tone": "mute"}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "(-30, 'kim')", "tone": "red", "size": 19}, {"id": "ar1", "type": "arrow", "x": 190, "y": 175, "x2": 222, "y2": 175, "tone": "mute"}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "(-25, 'lee')", "tone": "red", "size": 19}, {"id": "ar2", "type": "arrow", "x": 190, "y": 233, "x2": 222, "y2": 233, "tone": "mute"}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "(-30, 'park')", "tone": "red", "size": 19}, {"id": "ar3", "type": "arrow", "x": 190, "y": 291, "x2": 222, "y2": 291, "tone": "mute"}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "(-25, 'choi')", "tone": "red", "size": 19}, {"id": "calls", "type": "text", "x": 24, "y": 340, "label": "key calls: 4", "tone": "red", "size": 20}], "note": "The key function runs ==once per item==, **4 times** in all, and builds the keys. Age gets a minus sign, so 30 becomes -30 and 25 becomes -25.", "guess": {"ask": "Comparing the first slot only, which group goes first?", "choices": ["the -30 group", "the -25 group"], "answer": ["the -30 group"]}}, {"title": "split by first slot", "remove": ["calls"], "add": [{"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "(-30, 'kim')", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "(-25, 'lee')", "tone": "ink", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "(-30, 'park')", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "(-25, 'choi')", "tone": "ink", "size": 19}, {"id": "hr", "type": "text", "x": 422, "y": 70, "label": "result", "tone": "mute", "size": 18}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "(-30, ?)", "tone": "blue", "size": 19}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "(-30, ?)", "tone": "blue", "size": 19}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "(-25, ?)", "tone": "blue", "size": 19}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "(-25, ?)", "tone": "blue", "size": 19}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "first slot: -30 < -25", "tone": "red", "size": 20}], "note": "Tuples compare ==from the first slot==. -30 is smaller than -25, so the two 30-year-olds take the first two places and the 25-year-olds the last two. Order inside each group is still open.", "guess": {"ask": "Who goes first among the 25-year-olds?", "choices": ["lee", "choi"], "answer": ["choi"]}}, {"title": "split by second slot", "add": [{"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "blue", "size": 19}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('park', 30)", "tone": "blue", "size": 19}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "blue", "size": 19}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "blue", "size": 19}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "second slot: 'kim' < 'park', 'choi' < 'lee'", "tone": "red", "size": 20}], "note": "Only when the first slot ties does Python look at the ==second slot (the name)==. Sorting compares keys only and puts the **original items** in the result: kim, park, choi, lee.", "guess": {"ask": "With age alone (p[1]) as the key, who goes first among the 25-year-olds?", "choices": ["lee", "choi"], "answer": ["lee"]}}, {"title": "age-only key", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "sorted(people, key=lambda p: p[1])", "tone": "red", "size": 19}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "30", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "25", "tone": "red", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "30", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "25", "tone": "red", "size": 19}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "red", "size": 19}, {"id": "ro0", "type": "text", "x": 572, "y": 117, "label": "← 1", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "red", "size": 19}, {"id": "ro1", "type": "text", "x": 572, "y": 175, "label": "← 3", "tone": "mute", "size": 18}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "blue", "size": 19}, {"id": "ro2", "type": "text", "x": 572, "y": 233, "label": "← 0", "tone": "mute", "size": 18}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "('park', 30)", "tone": "blue", "size": 19}, {"id": "ro3", "type": "text", "x": 572, "y": 291, "label": "← 2", "tone": "mute", "size": 18}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "same key 25 → keep positions 1, 3", "tone": "red", "size": 20}], "note": "This key is the age alone. lee and choi both have key 25, so they keep their original order (**positions 1 and 3**). That is a ==stable sort==. The numbers on the right are original positions."}, {"title": "pass 1: by name", "remove": ["rule"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "s = sorted(people, key=lambda p: p[0])", "tone": "red", "size": 19}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "'kim'", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "'lee'", "tone": "ink", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "'park'", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "'choi'", "tone": "ink", "size": 19}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "blue", "size": 19}, {"id": "ro0", "type": "text", "x": 572, "y": 117, "label": "← 3", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "blue", "size": 19}, {"id": "ro1", "type": "text", "x": 572, "y": 175, "label": "← 0", "tone": "mute", "size": 18}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "blue", "size": 19}, {"id": "ro2", "type": "text", "x": 572, "y": 233, "label": "← 1", "tone": "mute", "size": 18}], "note": "Two passes work instead of a tuple. First sort by the **secondary rule**, the name.", "guess": {"ask": "Sorting this by age, oldest first, what order do the 30-year-olds end in?", "choices": ["kim, park", "park, kim"], "answer": ["kim, park"]}}, {"title": "pass 2: by age", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "sorted(s, key=lambda p: p[1], reverse=True)", "tone": "red", "size": 19}, {"id": "hl", "type": "text", "x": 44, "y": 70, "label": "s (by name)", "tone": "mute", "size": 18}, {"id": "ix0", "type": "text", "x": 24, "y": 117, "label": "3", "tone": "mute", "size": 18}, {"id": "in0", "type": "box", "x": 44, "y": 96, "w": 140, "h": 42, "label": "('choi', 25)", "size": 19}, {"id": "ix1", "type": "text", "x": 24, "y": 175, "label": "0", "tone": "mute", "size": 18}, {"id": "in1", "type": "box", "x": 44, "y": 154, "w": 140, "h": 42, "label": "('kim', 30)", "size": 19}, {"id": "ix2", "type": "text", "x": 24, "y": 233, "label": "1", "tone": "mute", "size": 18}, {"id": "in2", "type": "box", "x": 44, "y": 212, "w": 140, "h": 42, "label": "('lee', 25)", "size": 19}, {"id": "ix3", "type": "text", "x": 24, "y": 291, "label": "2", "tone": "mute", "size": 18}, {"id": "in3", "type": "box", "x": 44, "y": 270, "w": 140, "h": 42, "label": "('park', 30)", "size": 19}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "25", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "30", "tone": "red", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "25", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "30", "tone": "red", "size": 19}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "red", "size": 19}, {"id": "ro0", "type": "text", "x": 572, "y": 117, "label": "← 0", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('park', 30)", "tone": "red", "size": 19}, {"id": "ro1", "type": "text", "x": 572, "y": 175, "label": "← 2", "tone": "mute", "size": 18}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "blue", "size": 19}, {"id": "ro2", "type": "text", "x": 572, "y": 233, "label": "← 3", "tone": "mute", "size": 18}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "blue", "size": 19}, {"id": "ro3", "type": "text", "x": 572, "y": 291, "label": "← 1", "tone": "mute", "size": 18}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "same 30 → kim, park order survives", "tone": "red", "size": 20}], "note": "Then sort by the **main rule**, age, with `reverse=True`. People of the same age keep the name order from pass 1, so the result is ==the same as the tuple key==."}]}
```
:::

Red marks what to look at in this step; blue boxes are the sorted result. The `← number` beside each result is that person's original position.

```python
people = [("kim", 30), ("lee", 25), ("park", 30), ("choi", 25)]
calls = 0
def by_age_then_name(p):
    global calls
    calls += 1
    return (-p[1], p[0])            # age gets a minus sign, name stays
print(sorted(people, key=by_age_then_name), "key calls:", calls)
print(sorted(people, key=lambda p: p[1]))         # age only: ties keep original order
s = sorted(people, key=lambda p: p[0])            # pass 1: secondary rule (name)
s = sorted(s, key=lambda p: p[1], reverse=True)   # pass 2: main rule (age)
print(s)
print(people)                                     # the original is unchanged
```

Output

```text
[('kim', 30), ('park', 30), ('choi', 25), ('lee', 25)] key calls: 4
[('lee', 25), ('choi', 25), ('kim', 30), ('park', 30)]
[('kim', 30), ('park', 30), ('choi', 25), ('lee', 25)]
[('kim', 30), ('lee', 25), ('park', 30), ('choi', 25)]
```

## Why it works

1. With N items, a sort makes roughly N × log₂N comparisons; log₂N is how many times you halve N to reach 1. Computing the rule inside every comparison would repeat that work; computing N keys up front means comparisons only touch ready-made values. "key calls: 4" in the output shows it.
2. Because the sort is stable, sorting twice ("secondary rule first, main rule last") gives a multi-rule sort. The docs say `reverse=True` keeps stability too.
3. `reverse` flips every rule at once. To make just one rule descending, put a minus sign on that value only. Strings can't take a minus sign, so use two passes for them.

## Where it breaks

- **`a = a.sort()` turns a into `None`.** Write just `a.sort()`, or `a = sorted(a)`.
- **Capitals sort before lowercase letters**, because their character codes are smaller. Pass `key=str.lower` to ignore case.
- **Numbers read from input are strings, so they sort like words**: "10" comes before "9". Pass `key=int` or convert them first.
- **Mixing values that can't be compared raises TypeError.** Python won't quietly turn numbers into strings.
- **Rules that are hard to express as a key** go through `cmp_to_key`. "Arrange the numbers so that gluing them together gives the largest number" needs to compare two items directly.

```python
from functools import cmp_to_key
a = [3, 1, 2]
print(a.sort(), a)                          # the sort method returns None
print(sorted(["b", "a", "C"]), sorted(["b", "a", "C"], key=str.lower))
print(sorted(["10", "9", "1"]), sorted(["10", "9", "1"], key=int))
try:
    sorted([1, "a"])
except TypeError as e:
    print("TypeError:", e)
def order(x, y):                            # whichever glues into the bigger number first
    return -1 if x + y > y + x else (1 if x + y < y + x else 0)
print("".join(sorted(["3", "30", "34", "5", "9"], key=cmp_to_key(order))))
```

Output

```text
None [1, 2, 3]
['C', 'a', 'b'] ['a', 'b', 'C']
['1', '10', '9'] ['1', '9', '10']
TypeError: '<' not supported between instances of 'str' and 'int'
9534330
```

::: fold
**If you know JavaScript**

- `[10, 9, 1].sort()` compares numbers as strings and gives `[1, 10, 9]`. Python compares numbers as numbers.
- JavaScript calls a two-item compare function on every comparison. Sorting the same four people called it 5 times in Node 26. A Python key runs once per item.
- `sort()` changes the original array; `toSorted()` returns a new one. Python splits the two as `sort()` and `sorted()`.
- Both sorts are stable, so equal sort values keep their original order.
:::

## Check yourself

::: check
Write a key that sorts words "longest first, then alphabetically".

`sorted(words, key=lambda w: (-len(w), w))`. The minus sign on the length puts long words first, and on equal lengths the second slot, the word itself, decides.
:::

::: check
"Names descending, then ages ascending" can't put a minus sign on a string. What do you do? Explain it in your own words.

Use stability and sort twice. First sort by the secondary rule, age, ascending. Then sort by the main rule, name, with `reverse=True`. People with the same name keep the age order from the first pass.
:::

::: check
Rebuild it without looking: write the `(-age, name)` key for each of the four people by hand, then write the sorted result without peeking at the picture.

The keys are (-30, 'kim'), (-25, 'lee'), (-30, 'park') and (-25, 'choi'). The result is `[('kim', 30), ('park', 30), ('choi', 25), ('lee', 25)]`.
:::
