---
{
  "title": "Destructuring and spread",
  "summary": "Destructuring takes values out by matching a shape; spread unpacks values and copies only one level deep."
}
---
## Why bother?

When you need two or three values out of a server response, do you find yourself writing lines like `const name = state.user.name;` over and over? Destructuring takes "the value in this spot of this shape" out in one line. Spread unpacks an array or an object to build a new one.

As handy as they are, they have traps. If you don't know when a default is used, or **how many levels** a copy goes, you get bugs where the original quietly changes.

## Names first

- **Destructuring assignment**: syntax where you write a pattern shaped like an array or object on the left, and the values in the same spots on the right go into the names.
- **Default value**: the `size = 20` part of a pattern. It's used **only when that spot is undefined**.
- **Rest**: the `...rest` part of a pattern. It gathers the remaining elements or properties into a new array or object.
- **Spread**: the `...` written before a value. In an array literal or a function call, it unpacks an **iterable** (a value you can take items from one by one, such as an array, a string or a Set). In an object literal, it copies the object's own enumerable properties.
- **Shallow copy**: making only one level new, and copying just the references of any objects inside.

Think of destructuring as **the instructions on a parcel**: "put the name tag from the top shelf in the name drawer; if there's no size, put 20 in the size drawer". Things are taken out by shape. Spread is **rewrapping only the outer box**: any smaller boxes inside are moved over as they are.

## Step by step

```js
const state = { user: { name: "kim" }, page: 1, theme: "dark" };
const { user: { name }, page = 10, size = 20, ...rest } = state;
console.log(name, page, size, rest);
const copy = { ...state, page: 2 };
copy.user.name = "lee";
console.log(state.user.name, copy.user === state.user, name);
```

Output

```text
kim 1 20 { theme: 'dark' }
lee true kim
```

::: sketch
```json
{"caption":"Destructuring takes values out of state to fill four variables; a spread copy then shares the inner object","kind":"frames","width":760,"height":440,"frames":[{"title":"start","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"{ user: { name }, page = 10, size = 20, ...rest } = state"},{"id":"st","type":"box","x":24,"y":56,"w":230,"h":140},{"id":"stt","type":"text","x":38,"y":78,"size":18,"tone":"mute","label":"state"},{"id":"st0","type":"text","x":38,"y":106,"size":19,"label":"user: →"},{"id":"st1","type":"text","x":38,"y":136,"size":19,"label":"page: 1"},{"id":"st2","type":"text","x":38,"y":166,"size":19,"label":"theme: \"dark\""},{"id":"lk","type":"arrow","x":258,"y":106,"x2":274,"y2":103,"tone":"blue"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"label":"{ name: \"kim\" }"},{"id":"vnname","type":"text","x":510,"y":92,"size":20,"label":"name"},{"id":"vname","type":"box","x":570,"y":70,"w":170,"h":44,"size":20,"tone":"gray","label":"?"},{"id":"vnpage","type":"text","x":510,"y":156,"size":20,"label":"page"},{"id":"vpage","type":"box","x":570,"y":134,"w":170,"h":44,"size":20,"tone":"gray","label":"?"},{"id":"vnsize","type":"text","x":510,"y":220,"size":20,"label":"size"},{"id":"vsize","type":"box","x":570,"y":198,"w":170,"h":44,"size":20,"tone":"gray","label":"?"},{"id":"vnrest","type":"text","x":510,"y":284,"size":20,"label":"rest"},{"id":"vrest","type":"box","x":570,"y":262,"w":170,"h":44,"size":18,"tone":"gray","label":"?"}],"note":"Following the pattern's shape, values come out of state into the variables on the right. All four are empty for now (**?**). The pattern is handled ==from the left==.","guess":{"ask":"What goes into the variable name?","choices":["\"kim\"","{ name: \"kim\" }","undefined"],"answer":["\"kim\""]}},{"title":"user: { name }","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"user: { name }"},{"id":"st0","type":"text","x":38,"y":106,"size":19,"tone":"red","label":"user: →"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"tone":"red","label":"{ name: \"kim\" }"},{"id":"vname","type":"box","x":570,"y":70,"w":170,"h":44,"size":20,"tone":"red","label":"\"kim\""},{"id":"pick","type":"arrow","x":460,"y":103,"x2":500,"y2":92,"tone":"red"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"no variable named user"}],"note":"Go one level into state.user and take name. The variable name gets **\"kim\"**. The user in the middle only shows the way; it doesn't become a variable.","guess":{"ask":"After page = 10, what is page?","choices":["1","10"],"answer":["1"]}},{"title":"page = 10","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"page = 10"},{"id":"st0","type":"text","x":38,"y":106,"size":19,"label":"user: →"},{"id":"st1","type":"text","x":38,"y":136,"size":19,"tone":"red","label":"page: 1"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"label":"{ name: \"kim\" }"},{"id":"vname","type":"box","x":570,"y":70,"w":170,"h":44,"size":20,"label":"\"kim\""},{"id":"vpage","type":"box","x":570,"y":134,"w":170,"h":44,"size":20,"tone":"red","label":"1"},{"id":"pick","type":"arrow","x":144,"y":136,"x2":500,"y2":156,"tone":"red"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"1 is there, so 10 isn't used"}],"note":"state.page is 1. A default is used ==only when the spot is undefined==, so 10 is dropped and **1** goes in.","guess":{"ask":"After size = 20, what is size?","choices":["undefined","20"],"answer":["20"]}},{"title":"size = 20","remove":["pick"],"add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"size = 20"},{"id":"st1","type":"text","x":38,"y":136,"size":19,"label":"page: 1"},{"id":"vpage","type":"box","x":570,"y":134,"w":170,"h":44,"size":20,"label":"1"},{"id":"vsize","type":"box","x":570,"y":198,"w":170,"h":44,"size":20,"tone":"red","label":"20"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"state.size → undefined → default 20"}],"note":"state has no size. Reading a missing property gives undefined, so this time the default **20** goes in."},{"title":"...rest","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"...rest"},{"id":"st2","type":"text","x":38,"y":166,"size":19,"tone":"red","label":"theme: \"dark\""},{"id":"vsize","type":"box","x":570,"y":198,"w":170,"h":44,"size":20,"label":"20"},{"id":"vrest","type":"box","x":570,"y":262,"w":170,"h":44,"size":18,"tone":"red","label":"{ theme: 'dark' }"},{"id":"pick","type":"arrow","x":184,"y":166,"x2":500,"y2":284,"tone":"red"},{"id":"say","type":"text","x":24,"y":236,"size":18,"tone":"mute","label":"collects the keys not taken yet"}],"note":"...rest gathers the properties not taken yet into a ==new object==. user and page were taken, so only **{ theme: \"dark\" }** is left.","guess":{"ask":"Is copy.user === state.user?","choices":["true","false"],"answer":["true"]}},{"title":"spread copy","remove":["pick","say"],"add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"const copy = { ...state, page: 2 };"},{"id":"st2","type":"text","x":38,"y":166,"size":19,"label":"theme: \"dark\""},{"id":"vrest","type":"box","x":570,"y":262,"w":170,"h":44,"size":18,"label":"{ theme: 'dark' }"},{"id":"cp","type":"box","x":24,"y":250,"w":230,"h":140},{"id":"cpt","type":"text","x":38,"y":272,"size":18,"tone":"mute","label":"copy"},{"id":"cp0","type":"text","x":38,"y":300,"size":19,"tone":"red","label":"user: →"},{"id":"cp1","type":"text","x":38,"y":330,"size":19,"tone":"red","label":"page: 2"},{"id":"cp2","type":"text","x":38,"y":360,"size":19,"tone":"red","label":"theme: \"dark\""},{"id":"lk2","type":"arrow","x":258,"y":300,"x2":368,"y2":130,"tone":"red"}],"note":"The spread makes copy. It copies properties ==one level deep==, so copy.user gets a copy of the inner object's **reference**. Both arrows point at one object.","guess":{"ask":"After changing copy.user.name, what is state.user.name?","choices":["\"kim\"","\"lee\""],"answer":["\"lee\""]}},{"title":"change the inside","add":[{"id":"code","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"copy.user.name = \"lee\";"},{"id":"inner","type":"box","x":280,"y":80,"w":176,"h":46,"size":19,"tone":"red","label":"{ name: \"lee\" }"},{"id":"cp0","type":"text","x":38,"y":300,"size":19,"label":"user: →"},{"id":"cp1","type":"text","x":38,"y":330,"size":19,"label":"page: 2"},{"id":"cp2","type":"text","x":38,"y":360,"size":19,"label":"theme: \"dark\""},{"id":"lk2","type":"arrow","x":258,"y":300,"x2":368,"y2":130,"tone":"blue"},{"id":"read","type":"text","x":290,"y":410,"size":20,"tone":"blue","label":"state.user.name → \"lee\""}],"note":"Changing the inner name to \"lee\" through copy makes **state.user.name \"lee\" too**, since it's the same object. The variable name still holds the \"kim\" copied out earlier."}]}
```
:::

On the left are the state object and the user object inside it; on the right are the variables the pattern fills. The red arrow is the path of the value taken this step, and blue arrows are references.

## Why it works

1. **Why defaults react only to undefined**: undefined means "no value", while null means "someone deliberately put in 'no value'". Overwriting a null the server sent with a default would erase that meaning.
2. **Why array and object spread differ**: array spread has to take ordered values one by one, so it uses the iterable rules. Object spread is "copy the list of properties", so the value doesn't need to be iterable.
3. **Why only one level is copied**: a deep copy has to decide what to do with objects pointing at each other, functions and class instances, and it's costly. Spread promises only a fast, simple one-level copy. If you need a deep one, use the `structuredClone` function.

## Where it breaks

```js
const { x = 1 } = { x: null };
const [p, q = "default", ...others] = [1, undefined, 3, 4];
const [m, n] = [1];
console.log(x, p, q, others, n);
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b, [..."hi"], { ..."hi" });
try { [...{ a: 1 }]; } catch (e) { console.log(e.constructor.name + ":", e.message); }
```

Output

```text
null 1 default [ 3, 4 ] undefined
2 1 [ 'h', 'i' ] { '0': 'h', '1': 'i' }
TypeError: {(intermediate value)} is not iterable
```

- **null doesn't trigger a default.** Above, x stays null.
- **Missing spots are undefined.** If an array pattern is longer than the values, the extra names get undefined (n above). There's no error, so it's easy to miss.
- **Array spread accepts only iterables.** Spreading a plain object into an array throws a TypeError. The other way round, spreading a string into an object makes one numbered property per letter.
- **Destructuring null is a TypeError.** For a function parameter, give it a default, as in `function f({ a } = {})`.
- **Spreading a long array into arguments**: `Math.max(...arr)` turns each element into one argument on the call stack. On this machine (node 26, default settings) 100,000 elements worked and 200,000 threw a RangeError. The limit varies with the engine and the stack size. For big arrays, use reduce or a loop.

```js
for (const n of [1e5, 2e5]) {
  try { Math.max(...new Array(n).fill(1)); console.log(n, "OK"); }
  catch (e) { console.log(n, e.constructor.name + ":", e.message); }
}
```

Output

```text
100000 OK
200000 RangeError: Maximum call stack size exceeded
```

::: fold
**If you know Python**

```python
first, *others = [1, 2, 3]
try:
    p, q = [1]
except ValueError as e:
    print("ValueError:", e)
state = {"page": 1, "user": {"name": "kim"}}
copy = {**state, "page": 2}
copy["user"]["name"] = "lee"
print(first, others, state["user"]["name"], copy["user"] is state["user"])
```

Output

```text
ValueError: not enough values to unpack (expected 2, got 1)
1 [2, 3] lee True
```

- Same: `{**state}` is a one-level copy too, so the inner dict is shared. The swap `a, b = b, a` is the same as JavaScript's `[a, b] = [b, a]`.
- Different: Python unpacking raises ValueError when the counts don't match; JavaScript fills missing spots with undefined. Python has no assignment syntax that takes dict values out **by key name**.
:::

## Check yourself

::: check
In `const { size = 20 } = { size: null }`, what is size, and why?

null. A default is used only when the spot is undefined, and null counts as a value someone put there on purpose.
:::

::: check
Using references, explain why you spread twice, as in `next = { ...state, user: { ...state.user, name: "lee" } }`.

If you spread only the outside, next.user is the same object as state.user, so changing the name changes the original too. The level you change (user) has to be a new object as well before it's separate from the original.
:::

::: check
Redraw it without looking: draw state, the inner user object and copy like the picture above, and connect the arrows. After changing copy.user.name, what is state.user.name?

The arrows from copy.user and state.user point at the same inner object. So state.user.name is "lee" too.
:::
