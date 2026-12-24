---
{
  "title": "Python ↔ JavaScript: matching expressions and traps",
  "summary": "Pair up Python and JavaScript expressions that do the same job, and check the traps where the values differ."
}
---
## Why bother?

If you do coding tests in Python and your job in JavaScript, you keep translating in your head. Most things translate one to one, but in a few places **the same-looking expression gives a different value.** Negative remainders, rounding, big integers, the truthiness of empty containers and dictionary keys are the usual ones.

There's no error, just a wrong answer, which is what makes them scary. Learn the pairs ahead of time and you'll know where to pause when translating.

## Names first

- **Mapping**: a pair of expressions in two languages with the same purpose. It counts as a mapping only if the **behavior** matches, not just the syntax.
- **Floor division**: division whose quotient is rounded toward negative infinity. Python's `//` operator does this.
- **Truncation**: cutting toward 0. JavaScript's Math.trunc function does this.
- **Round half to even (banker's rounding)**: an exact .5 goes to the even neighbor. Python's round function does this.
- **Safe integer**: the range of integers a JavaScript number represents exactly: ±(2 to the 53rd − 1), stored in the Number.MAX_SAFE_INTEGER constant.
- **Comparator**: the function JavaScript's sort method takes. Given two values, it returns a negative number if the first goes first, 0 if they're equal, and a positive number if the second goes first. Python takes a key function instead.

Think of **false friends** from learning a foreign language: words that look the same but mean something different. These traps are exactly that.

## Step by step

Let's translate one small problem: "Count the words and pick the two most frequent (ties in dictionary order)." The words are b a c a b c a, seven in all.

```python
from collections import Counter
words = "b a c a b c a".split()
cnt = Counter(words)
top = sorted(cnt.items(), key=lambda kv: (-kv[1], kv[0]))[:2]
print(cnt)
print(top)
```

Output

```text
Counter({'a': 3, 'b': 2, 'c': 2})
[('a', 3), ('b', 2)]
```

```js
const words = "b a c a b c a".split(" ");
const cnt = new Map();
for (const w of words) cnt.set(w, (cnt.get(w) ?? 0) + 1);
const top = [...cnt].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).slice(0, 2);
console.log(cnt);
console.log(top);
```

Output

```text
Map(3) { 'b' => 2, 'a' => 3, 'c' => 2 }
[ [ 'a', 3 ], [ 'b', 2 ] ]
```

::: sketch
```json
{"caption":"Counting seven words with Python's Counter and JavaScript's Map, then sorting with a key tuple vs a || comparator","kind":"frames","width":800,"height":362,"frames":[{"title":"start","add":[{"id":"hw","type":"text","x":24,"y":30,"size":18,"tone":"mute","label":"words"},{"id":"w0","type":"box","x":92,"y":12,"w":46,"h":40,"size":22,"label":"b"},{"id":"w1","type":"box","x":148,"y":12,"w":46,"h":40,"size":22,"label":"a"},{"id":"w2","type":"box","x":204,"y":12,"w":46,"h":40,"size":22,"label":"c"},{"id":"w3","type":"box","x":260,"y":12,"w":46,"h":40,"size":22,"label":"a"},{"id":"w4","type":"box","x":316,"y":12,"w":46,"h":40,"size":22,"label":"b"},{"id":"w5","type":"box","x":372,"y":12,"w":46,"h":40,"size":22,"label":"c"},{"id":"w6","type":"box","x":428,"y":12,"w":46,"h":40,"size":22,"label":"a"},{"id":"hp","type":"text","x":24,"y":92,"size":19,"tone":"blue","label":"Python: Counter"},{"id":"hj","type":"text","x":420,"y":92,"size":19,"tone":"blue","label":"JavaScript: Map"},{"id":"pe","type":"text","x":24,"y":130,"size":18,"tone":"mute","label":"(empty)"},{"id":"je","type":"text","x":420,"y":130,"size":18,"tone":"mute","label":"(empty)"}],"note":"We count the seven words one by one. Both the Counter and the Map are empty.","guess":{"ask":"When counting the first word, what does cnt.get(\"b\") return?","choices":["undefined","0","1"],"answer":["undefined"]}},{"title":"first word","remove":["pe","je"],"add":[{"id":"w0","type":"box","x":92,"y":12,"w":46,"h":40,"size":22,"label":"b","tone":"red","fill":"hachure"},{"id":"pb","type":"box","x":24,"y":112,"w":180,"h":36,"size":20,"label":"'b': 1","tone":"red","fill":"hachure"},{"id":"jb","type":"box","x":420,"y":112,"w":180,"h":36,"size":20,"label":"'b' => 1","tone":"red","fill":"hachure"},{"id":"get","type":"text","x":420,"y":176,"size":18,"tone":"red","label":"cnt.get(\"b\") → undefined → ?? 0 → +1"}],"note":"Count the first word (b). In the Map, cnt.get returns ==undefined==, the ?? operator turns it into 0, and 1 is added. Python's Counter treats a missing key as 0."},{"title":"third word","remove":["get"],"add":[{"id":"w0","type":"box","x":92,"y":12,"w":46,"h":40,"size":22,"label":"b","tone":"gray"},{"id":"w1","type":"box","x":148,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"red","fill":"hachure"},{"id":"w2","type":"box","x":204,"y":12,"w":46,"h":40,"size":22,"label":"c","tone":"red","fill":"hachure"},{"id":"pb","type":"box","x":24,"y":112,"w":180,"h":36,"size":20,"label":"'b': 1"},{"id":"jb","type":"box","x":420,"y":112,"w":180,"h":36,"size":20,"label":"'b' => 1"},{"id":"pa","type":"box","x":24,"y":156,"w":180,"h":36,"size":20,"label":"'a': 1","tone":"red","fill":"hachure"},{"id":"ja","type":"box","x":420,"y":156,"w":180,"h":36,"size":20,"label":"'a' => 1","tone":"red","fill":"hachure"},{"id":"pc","type":"box","x":24,"y":200,"w":180,"h":36,"size":20,"label":"'c': 1","tone":"red","fill":"hachure"},{"id":"jc","type":"box","x":420,"y":200,"w":180,"h":36,"size":20,"label":"'c' => 1","tone":"red","fill":"hachure"}],"note":"Three words (b, a, c) are counted. Both add keys in **first-seen order**."},{"title":"all counted","add":[{"id":"w1","type":"box","x":148,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"gray"},{"id":"w2","type":"box","x":204,"y":12,"w":46,"h":40,"size":22,"label":"c","tone":"gray"},{"id":"w3","type":"box","x":260,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"gray"},{"id":"w4","type":"box","x":316,"y":12,"w":46,"h":40,"size":22,"label":"b","tone":"gray"},{"id":"w5","type":"box","x":372,"y":12,"w":46,"h":40,"size":22,"label":"c","tone":"gray"},{"id":"w6","type":"box","x":428,"y":12,"w":46,"h":40,"size":22,"label":"a","tone":"gray"},{"id":"pb","type":"box","x":24,"y":112,"w":180,"h":36,"size":20,"label":"'b': 2"},{"id":"jb","type":"box","x":420,"y":112,"w":180,"h":36,"size":20,"label":"'b' => 2"},{"id":"pa","type":"box","x":24,"y":156,"w":180,"h":36,"size":20,"label":"'a': 3"},{"id":"ja","type":"box","x":420,"y":156,"w":180,"h":36,"size":20,"label":"'a' => 3"},{"id":"pc","type":"box","x":24,"y":200,"w":180,"h":36,"size":20,"label":"'c': 2"},{"id":"jc","type":"box","x":420,"y":200,"w":180,"h":36,"size":20,"label":"'c' => 2"}],"note":"All seven words are counted: a 3 times, b twice, c twice. The two languages held exactly the same entries at every step.","guess":{"ask":"b and c both appear twice. Which goes first?","choices":["b","c","order of arrival"],"answer":["b"]}},{"title":"sort criteria","remove":["pb","jb","pa","ja","pc","jc"],"add":[{"id":"kh","type":"text","x":24,"y":130,"size":18,"tone":"mute","label":"key tuples (smaller first)"},{"id":"pka","type":"box","x":24,"y":150,"w":220,"h":36,"size":20,"label":"(-3, 'a')"},{"id":"pkb","type":"box","x":24,"y":194,"w":220,"h":36,"size":20,"label":"(-2, 'b')","tone":"red"},{"id":"pkc","type":"box","x":24,"y":238,"w":220,"h":36,"size":20,"label":"(-2, 'c')","tone":"red"},{"id":"ch","type":"text","x":420,"y":130,"size":18,"tone":"mute","label":"comparing b and c"},{"id":"c1","type":"text","x":420,"y":166,"size":19,"label":"y[1] - x[1] = 2 - 2 = 0"},{"id":"c2","type":"text","x":420,"y":202,"size":19,"tone":"red","label":"|| \"b\".localeCompare(\"c\") = -1"},{"id":"c3","type":"text","x":420,"y":238,"size":19,"tone":"blue","label":"negative → b first"}],"note":"Python compares key tuples: when the first slots (-3, -2, -2) tie, it looks at the second (the word). The JavaScript comparator gets 2 − 2 = 0 for b and c, so **||** evaluates the expression after it, and \"b\".localeCompare(\"c\") (-1) puts b first.","guess":{"ask":"What do you get by taking the first two?","choices":["a, b","a, c","b, c"],"answer":["a, b"]}},{"title":"first two","remove":["ch","c1","c2","c3"],"add":[{"id":"pka","type":"box","x":24,"y":150,"w":220,"h":36,"size":20,"label":"(-3, 'a')","tone":"blue","fill":"hachure"},{"id":"pkb","type":"box","x":24,"y":194,"w":220,"h":36,"size":20,"label":"(-2, 'b')","tone":"blue","fill":"hachure"},{"id":"pkc","type":"box","x":24,"y":238,"w":220,"h":36,"size":20,"label":"(-2, 'c')","tone":"gray"},{"id":"jsa","type":"box","x":420,"y":150,"w":180,"h":36,"size":20,"label":"['a', 3]","tone":"blue","fill":"hachure"},{"id":"jsb","type":"box","x":420,"y":194,"w":180,"h":36,"size":20,"label":"['b', 2]","tone":"blue","fill":"hachure"},{"id":"jsc","type":"box","x":420,"y":238,"w":180,"h":36,"size":20,"label":"['c', 2]","tone":"gray"},{"id":"res","type":"text","x":24,"y":330,"size":20,"tone":"blue","label":"[:2] / .slice(0, 2) → a 3, b 2"}],"note":"Slice the first two off the sorted result. Both languages give a (3), b (2), matching the two outputs above."}]}
```
:::

The top row is the words, the left Python's Counter, the right JavaScript's Map. Red marks what changed this step. Printing a Counter shows the most frequent first, but inside it keeps first-seen order (b, a, c), just like the Map.

| Python | JavaScript | What to keep in mind |
|---|---|---|
| `Counter(words)` | `Map` + `get(w) ?? 0` | there's no Counter, so write "0 if missing" yourself |
| `cnt.items()` | `[...cnt]` | spreading a Map gives [key, value] arrays |
| `key=lambda kv: (-kv[1], kv[0])` | `y[1] - x[1] \|\| x[0].localeCompare(y[0])` | the next criterion is used only when the first is 0 (equal) |
| `[:2]` | `.slice(0, 2)` | both make a new array |

## Where it breaks

We ran expressions whose results differ in both languages.

```js
console.log("quotient:", Math.floor(-7 / 2), Math.trunc(-7 / 2), "| -7 % 3:", -7 % 3);
console.log("round 2.5, 3.5, -2.5:", Math.round(2.5), Math.round(3.5), Math.round(-2.5));
console.log("2**53 + 1:", 2 ** 53 + 1, "| BigInt:", 2n ** 53n + 1n);
console.log("empty array truthy?:", Boolean([]));
console.log("object keys:", Object.keys({ 1: "a", "1": "b" }));
function f(x = []) { x.push(1); return x.length; }
console.log("default argument twice:", f(), f());
```

Output

```text
quotient: -4 -3 | -7 % 3: -1
round 2.5, 3.5, -2.5: 3 4 -2
2**53 + 1: 9007199254740992 | BigInt: 9007199254740993n
empty array truthy?: true
object keys: [ '1' ]
default argument twice: 1 1
```

```python
print("quotient:", -7 // 2, int(-7 / 2), "| -7 % 3:", -7 % 3)
print("round 2.5, 3.5, -2.5:", round(2.5), round(3.5), round(-2.5))
print("2**53 + 1:", 2 ** 53 + 1)
print("empty list truthy?:", bool([]))
print("dict keys:", list({1: "a", "1": "b"}.keys()))
def f(x=[]):
    x.append(1)
    return len(x)
print("default argument twice:", f(), f())
```

Output

```text
quotient: -4 -3 | -7 % 3: 2
round 2.5, 3.5, -2.5: 2 4 -2
2**53 + 1: 9007199254740993
empty list truthy?: False
dict keys: [1, '1']
default argument twice: 1 2
```

- **Remainder**: JavaScript's % operator follows the sign of the left number, giving -1. Python follows the sign of the right number, giving 2. Python pairs it with floor division so that `a == (a // b) * b + a % b` always holds. In JavaScript, a Python-style remainder is `((a % b) + b) % b`.
- **Rounding**: Python rounds 2.5 to the even side (2); JavaScript's Math.round function always rounds .5 up (2.5 to 3, -2.5 to -2).
- **Big integers**: past 2 to the 53rd, JavaScript integers go wrong. Move big products or running sums to BigInt (an n after the number).
- **Empty containers**: in Python an empty list is falsy, but in JavaScript even an empty array is truthy. Check emptiness with the length property.
- **Object keys**: a plain JavaScript object turns keys into strings, so 1 and "1" share one slot. Use a Map when you need keys kept as they are.
- **Default arguments**: a Python default is created **once**, when the def statement runs, and shared between calls (1, 2). JavaScript evaluates it fresh on every call (1, 1).

## Compared with

:::: compare
::: col
**The same**

Names point at values, and assigning a list or object shares the same one. Functions can be passed around like values and make closures. Async code is async/await on top of a single event loop.
:::
::: col
**Different**

Integers have unlimited digits ↔ 64-bit floats (plus BigInt). Empty containers are falsy ↔ even empty arrays and objects are truthy. Content comparison is the == operator ↔ there's no operator that compares contents.
:::
::::

## Check yourself

::: check
Translate Python's `-7 // 2` and `-7 % 3` into JavaScript exactly.

The quotient is `Math.floor(-7 / 2)`, which is -4, and the remainder is `((-7 % 3) + 3) % 3`, which is 2. Using the Math.trunc function or the % operator as they are gives -3 and -1, which is wrong.
:::

::: check
In the picture, the words b and c both appear twice. Explain how the `||` operator in the JavaScript comparator decides their order.

The first criterion's difference (2 − 2) is 0, which counts as falsy, so the `||` operator evaluates the next expression, `"b".localeCompare("c")`. That's negative (-1), so b goes first. When the difference isn't 0, that value is the result as it is.
:::

::: check
Rebuild it without looking: run both pieces of code on paper with the words "x y x z y x", and write down the Counter and Map states for both languages and the final result.

In both languages it's x 3, y 2, z 1, and the result is x and y. The Map holds them in first-seen order (x, y, z).
:::
