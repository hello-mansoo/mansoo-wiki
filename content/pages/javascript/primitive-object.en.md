---
{
  "title": "Primitive values and objects",
  "summary": "A primitive sits in the variable's slot itself; an object's slot holds only a reference to it."
}
---
## Why bother?

You copy a into b, change only b, and a has changed too. Surprising, right? Yet do the same with a number and a stays put. Why do some values go their own way while others change together?

The answer is **what sits in the variable's slot**. For a number or a string, the value itself goes in the slot. For an object, the slot holds only a marker pointing at "that object over there". This one difference explains assignment, function arguments, equality checks, and even whether React redraws the screen.

## Names first

- **Primitive value**: any value that isn't an object. There are seven kinds: string, number, bigint (big integers), boolean (true or false), undefined, symbol and null. All are **immutable**: once made, they can't be changed.
- **Object**: a collection of named properties. Arrays, functions and Maps are objects too. Their properties can be changed, so they are **mutable**.
- **Reference**: the object lives somewhere in memory on its own, and the variable's slot holds a value that points at it. That pointing value is usually called a reference. It isn't an official term in the specification, but it describes the behavior exactly.
- **Heap**: the name for the memory area where objects live. It's the right side of the picture below.

Think of a primitive as **a number written on a note**, and a reference as **a locker number tag**. Copy the note and each of you has a note; copy the tag and you both open the same locker.

## Step by step

Let's make four variables one after another and change them one at a time. `{ n: 1 }` is the syntax for an object whose property n is 1 (an object literal), and `[1, 2]` makes an array. The `===` operator checks whether two values are the same (strict equality).

```js
let a = 1;
let b = a;      // copies the value 1
b = b + 1;
const o = { n: 1 };
const p = o;    // copies a reference to the same object
p.n = 2;
console.log(a, b, o.n, o === p);
console.log([1, 2] === [1, 2]);
```

Output

```text
1 2 2 true
false
```

::: sketch
```json
{"caption":"Primitives are copied into the slot; for objects only the reference is copied, so both point at one object","kind":"frames","width":720,"height":400,"frames":[{"title":"let a = 1","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"let a = 1;"},{"id":"lh","type":"text","x":24,"y":66,"size":18,"tone":"mute","label":"variable slots"},{"id":"rh","type":"text","x":430,"y":66,"size":18,"tone":"mute","label":"where objects live (heap)"},{"id":"na","type":"text","x":44,"y":114,"size":22,"label":"a"},{"id":"sa","type":"box","x":84,"y":92,"w":150,"h":44,"size":22,"tone":"red","label":"1"}],"note":"The number **1** goes straight into slot a. A primitive sits in the slot itself."},{"title":"let b = a","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"let b = a;"},{"id":"sa","type":"box","x":84,"y":92,"w":150,"h":44,"size":22,"label":"1"},{"id":"nb","type":"text","x":44,"y":174,"size":22,"label":"b"},{"id":"sb","type":"box","x":84,"y":152,"w":150,"h":44,"size":22,"tone":"red","label":"1"}],"note":"a's value, 1, is ==copied== into slot b. Now a and b each hold their own 1.","guess":{"ask":"After b = b + 1, what is in slot a?","choices":["1","2"],"answer":["1"]}},{"title":"b = b + 1","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"b = b + 1;"},{"id":"sb","type":"box","x":84,"y":152,"w":150,"h":44,"size":22,"tone":"red","label":"2"}],"note":"b gets a new value, **2**. a keeps its own 1 in its own slot, so it doesn't change."},{"title":"make an object","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"const o = { n: 1 };"},{"id":"sb","type":"box","x":84,"y":152,"w":150,"h":44,"size":22,"label":"2"},{"id":"no","type":"text","x":44,"y":234,"size":22,"label":"o"},{"id":"so","type":"box","x":84,"y":212,"w":150,"h":44,"size":22,"tone":"red","label":"ref →"},{"id":"ro","type":"arrow","x":238,"y":234,"x2":424,"y2":189,"tone":"red"},{"id":"o1","type":"box","x":430,"y":172,"w":220,"h":50,"size":22,"label":"#1  { n: 1 }"}],"note":"The object `{ n: 1 }` is made on the right (the heap), and slot o only gets a ==reference== to it.","guess":{"ask":"After const p = o, how many objects are on the right?","choices":["1","2"],"answer":["1"]}},{"title":"const p = o","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"const p = o;"},{"id":"so","type":"box","x":84,"y":212,"w":150,"h":44,"size":22,"label":"ref →"},{"id":"ro","type":"arrow","x":238,"y":234,"x2":424,"y2":189,"tone":"blue"},{"id":"np","type":"text","x":44,"y":294,"size":22,"label":"p"},{"id":"sp","type":"box","x":84,"y":272,"w":150,"h":44,"size":22,"tone":"red","label":"ref →"},{"id":"rp","type":"arrow","x":238,"y":294,"x2":424,"y2":205,"tone":"red"}],"note":"p gets a copy of o's reference. Two arrows, but **only one object, #1**.","guess":{"ask":"After p.n = 2, what does o.n give?","choices":["1","2"],"answer":["2"]}},{"title":"p.n = 2","add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"p.n = 2;"},{"id":"sp","type":"box","x":84,"y":272,"w":150,"h":44,"size":22,"label":"ref →"},{"id":"rp","type":"arrow","x":238,"y":294,"x2":424,"y2":205,"tone":"blue"},{"id":"o1","type":"box","x":430,"y":172,"w":220,"h":50,"size":22,"tone":"red","fill":"hachure","label":"#1  { n: 2 }"},{"id":"read","type":"text","x":24,"y":352,"size":20,"tone":"blue","label":"reading o.n → 2"}],"note":"Through p we changed #1's n to **2**. o points at the same #1, so reading o.n also gives 2.","guess":{"ask":"What is [1, 2] === [1, 2]?","choices":["true","false"],"answer":["false"]}},{"title":"[1, 2] === [1, 2]","remove":["read"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"[1, 2] === [1, 2]"},{"id":"o1","type":"box","x":430,"y":172,"w":220,"h":50,"size":22,"label":"#1  { n: 2 }"},{"id":"o2","type":"box","x":430,"y":262,"w":220,"h":50,"size":22,"tone":"red","fill":"hachure","label":"#2  [1, 2]"},{"id":"o3","type":"box","x":430,"y":326,"w":220,"h":50,"size":22,"tone":"red","fill":"hachure","label":"#3  [1, 2]"},{"id":"eq","type":"text","x":24,"y":352,"size":20,"tone":"red","label":"#2 === #3 → false  (two objects)"}],"note":"Writing `[1, 2]` twice makes ==two== array objects. Same contents, different objects, so `===` gives **false**."}]}
```
:::

The left side is the variable slots; the right side is where objects live. Red marks what this line changed, and blue arrows are references. Names like #1 and #2 are just labels for the explanation.

## Why it works

1. Primitives never change. For a value that never changes, copying it and sharing it look exactly the same from outside. So thinking "the value is copied" is never wrong.
2. Objects can be big and can change. Copying a whole object on every assignment would be slow, and several places could never work on the same object together. So only the reference is copied.
3. For the same reason, strict equality doesn't walk through an object's contents; it only asks "is it the same object?". Comparing contents is hard to define and costly, because objects can nest without end or point at each other (circular references).

## Where it breaks

**Function arguments copy the reference too.** Assigning a new object to an argument inside the function doesn't touch the outside, but changing a property changes the outside object. This is called call by sharing.

```js
"use strict";
const o = { n: 1 };
function reassign(x) { x = { n: 99 }; }
function mutate(x) { x.n = 99; }
reassign(o); console.log("after reassign:", o.n);
mutate(o);   console.log("after mutate:", o.n);

const s = "abc";
console.log(s.toUpperCase(), s);
try { s[0] = "X"; } catch (e) { console.log(e.constructor.name + ":", e.message); }
console.log(typeof null);
const frozen = Object.freeze({ inner: { n: 1 } });
frozen.inner.n = 2;
console.log("shallow freeze:", frozen.inner.n);
```

Output

```text
after reassign: 1
after mutate: 99
ABC abc
TypeError: Cannot assign to read only property '0' of string 'abc'
object
shallow freeze: 2
```

- **Primitives can't be changed.** The `toUpperCase()` method returns a new string; the original stays as it was. Outside strict mode (turned on by the `"use strict"` line at the top), the line that changes a letter is **silently ignored**, with no error at all.
- **Why primitives have methods**: when you read a property of a primitive, the engine briefly makes a wrapper object (such as a String or Number), reads from it and throws it away.
- **`typeof null` gives "object".** It's a mistake from the first implementation that stayed for compatibility. Check for null with `x === null`.
- **const locks the slot, not the object.** `Object.freeze` only locks one level too (inner.n changed above). For a deep copy, use the `structuredClone` function. It can't copy objects that contain functions.

## Compared with

:::: compare
::: col
**Primitive (a note)**

The slot holds the value itself. Assigning copies the value, and since it can't be changed, every change makes a new value. Strict equality compares values.
:::
::: col
**Object (a locker tag)**

The slot holds a reference. Assigning copies only the reference, so both share one object. Strict equality asks whether it's the same object.
:::
::::

::: fold
**If you know Python**

```python
a = 1
b = a
b = b + 1
o = {"n": 1}
p = o
p["n"] = 2
print(a, b, o["n"], o is p)
print([1, 2] == [1, 2], [1, 2] is [1, 2])
```

Output

```text
1 2 2 True
True False
```

- Same: assignment means "point at the same thing". Change the dict through p and o sees it.
- Different: Python has no separate primitives. The integer 1 is an int object too, but it's immutable, so it behaves like a JavaScript primitive.
- Python's `==` compares list **contents**, and `is` asks whether it's the same object. JavaScript's `===` does what Python's `is` does when both sides are objects.
:::

## Check yourself

::: check
What happens to the outside array when you call `function f(arr) { arr = []; }` and `function g(arr) { arr.length = 0; }`?

f only puts a new array in its argument slot, so the outside array is untouched. g changes a property of the same array object, so the outside array is emptied.
:::

::: check
Explain, using the words "slot" and "object", why you can change the properties of an object declared with const.

const only stops you putting something else in the variable's slot. The object the slot points at can still be changed.
:::

::: check
Rebuild it without looking: draw four slots (a, b, o, p) on the left and room for objects on the right, then follow the six lines above one at a time.

a=1 and b=2, and the arrows from o and p point at the same single object, which ends up as { n: 2 }.
:::
