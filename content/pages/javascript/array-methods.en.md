---
{
  "title": "Array methods: map, filter, reduce",
  "summary": "Methods that call your callback once per element to build a new array or a single value, and which ones change the original."
}
---
## Why bother?

Say you want to take a list of scores, "multiply each by 10, keep the ones over 15, and add them up". Written as a for loop, the "how" (indexes, an empty array, push) piles up until the "what" gets lost.

The array methods map, filter and reduce take over the looping. You hand over only what to do with one element, as a function. But if you don't know **which arguments that function receives** and **whether the method changes the original**, strange values come out.

## Names first

- **Higher-order function**: a function that takes a function as an argument or returns one. The array methods are like this.
- **Callback**: the function the method calls for each element. It receives three arguments: (value, index, array).
- **Arrow function**: a short way to write a function, like `(x) => x * 10`. It means "take x and return x * 10".
- **map / filter**: build a new array from what the callback returns / build a new array of only the elements whose callback returned true.
- **reduce**: update one running value (the accumulator) for each element and return that single value at the end.
- **Mutating method**: a method that changes the original. sort, reverse, splice and push are. toSorted, toReversed and toSpliced, from the 2023 standard, leave the original alone and return a new array.

Think of **a conveyor belt in a factory**. The map station does the same work on every item, the filter station pulls out the rejects, and the reduce station packs what's left into one box.

## Step by step

Chaining methods with dots calls each method on the array the previous one returned.

```js
const result = [3, 1, 4]
  .map((x) => x * 10)
  .filter((x) => x > 15)
  .reduce((acc, x) => {
    console.log(`acc=${acc} x=${x} → ${acc + x}`);
    return acc + x;
  }, 0);
console.log("result:", result);
```

Output

```text
acc=0 x=30 → 30
acc=30 x=40 → 70
result: 70
```

::: sketch
```json
{"caption":"[3, 1, 4] going through map, then filter, then reduce, becoming a new array and then one value","kind":"frames","width":760,"height":420,"frames":[{"title":"the array","add":[{"id":"hin","type":"text","x":24,"y":75,"size":20,"tone":"red","label":"the array"},{"id":"in0","type":"box","x":300,"y":52,"w":84,"h":46,"size":22,"label":"3"},{"id":"in1","type":"box","x":410,"y":52,"w":84,"h":46,"size":22,"label":"1"},{"id":"in2","type":"box","x":520,"y":52,"w":84,"h":46,"size":22,"label":"4"}],"note":"We start from the array [3, 1, 4]. Each method calls its callback **once per element**, and the next method starts only ==after the previous one has finished==.","guess":{"ask":"When map is done, what is the new array?","choices":["[3, 1, 4]","[30, 10, 40]","[30, 40]"],"answer":["[30, 10, 40]"]}},{"title":"map","add":[{"id":"hin","type":"text","x":24,"y":75,"size":20,"tone":"mute","label":"the array"},{"id":"hmap","type":"text","x":24,"y":173,"size":20,"tone":"red","label":".map(x => x * 10)"},{"id":"map0","type":"box","x":300,"y":150,"w":84,"h":46,"size":22,"label":"30","tone":"red"},{"id":"map1","type":"box","x":410,"y":150,"w":84,"h":46,"size":22,"label":"10","tone":"red"},{"id":"map2","type":"box","x":520,"y":150,"w":84,"h":46,"size":22,"label":"40","tone":"red"},{"id":"am0","type":"arrow","x":342,"y":102,"x2":342,"y2":144,"tone":"red"},{"id":"am1","type":"arrow","x":452,"y":102,"x2":452,"y2":144,"tone":"red"},{"id":"am2","type":"arrow","x":562,"y":102,"x2":562,"y2":144,"tone":"red"}],"note":"map calls the callback three times and builds a **new array** from what it returns: [30, 10, 40]. The original [3, 1, 4] is unchanged.","guess":{"ask":"What is left after filter(x > 15)?","choices":["[30, 10, 40]","[30, 40]","[10]"],"answer":["[30, 40]"]}},{"title":"filter","add":[{"id":"hmap","type":"text","x":24,"y":173,"size":20,"tone":"mute","label":".map(x => x * 10)"},{"id":"map0","type":"box","x":300,"y":150,"w":84,"h":46,"size":22,"label":"30"},{"id":"map1","type":"box","x":410,"y":150,"w":84,"h":46,"size":22,"label":"10 ✕","tone":"gray"},{"id":"map2","type":"box","x":520,"y":150,"w":84,"h":46,"size":22,"label":"40"},{"id":"am0","type":"arrow","x":342,"y":102,"x2":342,"y2":144,"tone":"gray"},{"id":"am1","type":"arrow","x":452,"y":102,"x2":452,"y2":144,"tone":"gray"},{"id":"am2","type":"arrow","x":562,"y":102,"x2":562,"y2":144,"tone":"gray"},{"id":"hfilter","type":"text","x":24,"y":271,"size":20,"tone":"red","label":".filter(x => x > 15)"},{"id":"filter0","type":"box","x":300,"y":248,"w":84,"h":46,"size":22,"label":"30","tone":"red"},{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40","tone":"red"},{"id":"af0","type":"arrow","x":342,"y":200,"x2":342,"y2":242,"tone":"red"},{"id":"af2","type":"arrow","x":562,"y":200,"x2":452,"y2":242,"tone":"red"},{"id":"why","type":"text","x":24,"y":320,"size":18,"tone":"mute","label":"10 > 15 is false, so it's left out"}],"note":"filter keeps only the elements whose callback returned true. 10 is not greater than 15, so it's dropped and **[30, 40]** remains."},{"title":"reduce starts","remove":["why"],"add":[{"id":"hfilter","type":"text","x":24,"y":271,"size":20,"tone":"mute","label":".filter(x => x > 15)"},{"id":"filter0","type":"box","x":300,"y":248,"w":84,"h":46,"size":22,"label":"30","tone":"yellow","fill":"solid"},{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40"},{"id":"af0","type":"arrow","x":342,"y":200,"x2":342,"y2":242,"tone":"gray"},{"id":"af2","type":"arrow","x":562,"y":200,"x2":452,"y2":242,"tone":"gray"},{"id":"hreduce","type":"text","x":24,"y":369,"size":20,"tone":"red","label":".reduce(…, 0)"},{"id":"acc","type":"box","x":300,"y":346,"w":194,"h":46,"size":22,"tone":"blue","fill":"hachure","label":"acc = 0"}],"note":"reduce carries one running value, acc. The second argument, ==0==, is the first acc. The yellow cell is the element going in next.","guess":{"ask":"After 30 goes in, what is acc?","choices":["0","30","70"],"answer":["30"]}},{"title":"reduce, 1st","add":[{"id":"filter0","type":"box","x":300,"y":248,"w":84,"h":46,"size":22,"label":"30","tone":"done"},{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40","tone":"yellow","fill":"solid"},{"id":"acc","type":"box","x":300,"y":346,"w":194,"h":46,"size":22,"tone":"blue","fill":"hachure","label":"acc = 30"},{"id":"step","type":"text","x":516,"y":369,"size":20,"tone":"red","label":"0 + 30 = 30"},{"id":"ar","type":"arrow","x":342,"y":298,"x2":397,"y2":340,"tone":"red"}],"note":"The first element, 30, goes in. The callback returns acc + x, and that becomes the next acc: **0 + 30 = 30**.","guess":{"ask":"What does reduce return?","choices":["40","70","[30, 40]"],"answer":["70"]}},{"title":"reduce, 2nd","add":[{"id":"filter1","type":"box","x":410,"y":248,"w":84,"h":46,"size":22,"label":"40","tone":"done"},{"id":"acc","type":"box","x":300,"y":346,"w":194,"h":46,"size":22,"tone":"blue","fill":"hachure","label":"acc = 70"},{"id":"step","type":"text","x":516,"y":369,"size":20,"tone":"red","label":"30 + 40 = 70"},{"id":"ar","type":"arrow","x":452,"y":298,"x2":397,"y2":340,"tone":"red"}],"note":"The next element, 40, goes in: **30 + 40 = 70**. No elements are left, so reduce returns the last acc, ==70==."}]}
```
:::

Each row is the array after one method has finished. Red cells are new values from this step; a gray ✕ is an element filter dropped. In the reduce step, the yellow cell is the element going in now and the blue box is the running value.

## Why it works

1. **Why map and filter make new arrays**: leaving the original untouched means other code can keep using that array safely. So the result is always a new array.
2. **Why reduce carries one value**: a total, a maximum or a count all repeat "result so far + this element → new result". That "result so far" is the accumulator.
3. **Why reduce's starting value matters**: without one, the first element becomes the accumulator and the loop starts at the second. An empty array has no first element, so it throws a TypeError. Always passing a starting value is safer.

## Where it breaks

```js
console.log(["1", "2", "3"].map(parseInt), ["1", "2", "3"].map(Number));
console.log([10, 9, 1].sort(), [10, 9, 1].sort((a, b) => a - b));
const arr = [3, 1, 2];
console.log(arr.toSorted((a, b) => a - b), arr);
try { [].reduce((a, b) => a + b); } catch (e) { console.log(e.constructor.name + ":", e.message); }
const lazy = [1, 2, 3, 4].values()
  .map((x) => { console.log("  map", x); return x * 10; })
  .filter((x) => x > 15).take(1);
console.log("toArray:", lazy.toArray());
```

Output

```text
[ 1, NaN, NaN ] [ 1, 2, 3 ]
[ 1, 10, 9 ] [ 1, 9, 10 ]
[ 1, 2, 3 ] [ 3, 1, 2 ]
TypeError: Reduce of empty array with no initial value
  map 1
  map 2
toArray: [ 20 ]
```

- **The parseInt trap**: map passes (value, index, array) to the callback. parseInt's second argument is the radix (number base), so `parseInt("2", 1)` and `parseInt("3", 2)` get called and give NaN. The Number function, which uses only one argument, is fine.
- **sort's default order**: an array can mix numbers, strings and objects. The specification needs an order that works for all of them, so without a compare function it **converts to strings** and compares those. As strings, "10" comes before "9", giving [1, 10, 9]. And sort changes the original; use toSorted to keep it.
- **A new array at every step**: map followed by filter makes one extra array in between. With millions of elements, that's that much more memory. Iterator helpers (values().map().filter().take()) compute one value at a time, only when asked, so above they looked at just two elements and stopped. According to MDN, major browsers support them since 2025.
- **Holes**: empty slots, as in [1, , 3], are skipped by map and forEach. That's different from a slot holding undefined.
- **Stopping early**: forEach can't be stopped with break. If you need to stop, use a for…of loop, some or find.

::: fold
**If you know Python**

```python
from functools import reduce
m = map(lambda x: x * 10, [3, 1, 4])
print(type(m).__name__, list(m), list(m))
print(reduce(lambda acc, x: acc + x, [x * 10 for x in [3, 1, 4] if x * 10 > 15], 0))
print(sorted([10, 9, 1]))
```

Output

```text
map [30, 10, 40] []
70
[1, 9, 10]
```

- Python's map returns a **lazy iterator**, not a list. Once used up it's empty, so the second list(m) is an empty list. JavaScript's array map builds an array right away, which you can read as often as you like.
- Python moved reduce into the functools module and recommends comprehensions for transforming and filtering.
- Python's sorted compares numbers as numbers, giving [1, 9, 10]. When types are mixed, it raises a TypeError instead of converting to strings.
:::

## Check yourself

::: check
`["1", "2", "3"].map(parseInt)` gives [1, NaN, NaN]. Explain why by writing out the three calls that actually happen.

parseInt("1", 0) picks the base automatically and gives 1. parseInt("2", 1) is NaN because base 1 doesn't exist, and parseInt("3", 2) is NaN because 3 isn't a base-2 digit.
:::

::: check
Rebuild it without looking: use reduce to build an object counting ["a", "b", "a"]. What goes wrong if you leave out the starting value?

`arr.reduce((acc, w) => { acc[w] = (acc[w] ?? 0) + 1; return acc; }, {})`, which gives { a: 2, b: 1 }. Without a starting value, the first element, the string "a", becomes the accumulator, and the code tries to set a property on a string. In strict mode that's a TypeError; otherwise it's silently ignored and the result is just "a".
:::

::: check
When showing a sorted copy of a React state array, why use toSorted instead of sort?

sort changes the original, which is the current state itself. The same array reference changes underneath React, so it can miss the change or alter the previous render's values. toSorted returns a new array.
:::
