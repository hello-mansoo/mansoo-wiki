---
{
  "title": "How this is decided",
  "summary": "In a regular function, this is not set by where the function was made. It is set on every call, by the shape of that call."
}
---
## Why bother?

Calling `alice.who()` works fine. So why do you get undefined when you store the very same function in a variable and call it?

In real code it usually looks like this. Take a method out into a variable and call it, as in `const f = obj.method; f();`, and an ES module file throws `TypeError: Cannot read properties of undefined (reading 'name')` (checked on Node 26). Hand the method to a timer, as in `setTimeout(obj.method, 0)`, or to a button's click handler, and this is no longer your object either, so you get a wrong value or a similar error. The same function works as `obj.method()` and fails when it's passed somewhere else and called there.

There is one reason. Variables are looked up from where a function **was made** (closures), but in a regular function, this is decided on every call by **the shape of the call**. Learn six rules and their order, and you can predict this for any call.

## Names first

- **this**: a special name inside a function body meaning "the object this job was handed to". Unlike an ordinary variable, its value is set **every time the function is called**.
- **this binding**: a hidden argument that one function call receives. It's stored in that call's environment, and the this in the body reads it.
- **Call site**: the shape of the expression that calls the function: `f()`, `o.f()`, `new F()`, `f.call(x)` and so on.
- **Reference (Reference Record)**: in the specification (ECMAScript, JavaScript's official rulebook), what you get from evaluating an expression like `alice.who`. It carries "the property who of the base object alice". Call it right away and the base object is passed as this.
- **Strict mode**: a way of running code that turns mistakes into errors. It's on with `"use strict"` at the top of a file, in ES modules (standard module files that use import and export), and in class bodies. In strict mode this is used exactly as passed. Outside strict mode, undefined or null is replaced with the global object (globalThis, the object the whole program shares).
- **call and apply**: `f.call(x, …)` calls f once with this set to x. The apply method does the same but takes the arguments as an array.
- **bind**: `f.bind(x)` makes a **new function** with this fixed to x (a bound function).
- **Arrow function**: a short function of the form `() => …`. It has no this of its own, so it looks this up **like a variable, from outside** (lexical this).
- **The new operator**: calling as `new F()` makes a new empty object, passes it as this, and returns that object when the function ends. A function used this way is called a constructor.

Think of this as the word **"I"** when you speak. The sentence "I am alice" means different things depending on who says it. The function body can be the same, yet this changes with the shape of the call.

## Where we start

The code below is an ES module file (.mjs), so strict mode is on.

```js
function who() { return this === undefined ? "undefined" : this.name; }
const alice = { name: "alice", who };
const bob = { name: "bob" };
function Person(name) { this.name = name; }
const team = {
  name: "team",
  arrow() { return [1].map(() => this.name)[0]; },
};
```

Here is the new syntax, unpacked.

- The form `{ name: "alice", who }` is an object with two named slots (properties). The slot name holds the string "alice", and the slot who holds the function who (writing just `who` is short for `who: who`).
- The expression `this.name` reads "the slot name of the object this points at".
- The form `condition ? a : b` gives a if the condition is true and b otherwise. The `===` operator asks whether two values are exactly the same.
- The form `arrow() { … }` is a short way to put a method inside an object.
- The call `[1].map(fn)` calls fn on each item of the array [1] and builds a new array. The `[0]` at the end takes the first item of that array.

| Name | Value |
|---|---|
| who | a regular function |
| alice | `{ name: "alice", who }` (a slot holding **the same function** who) |
| bob | `{ name: "bob" }` |
| Person | a function to call with new |
| team | `{ name: "team", arrow }` |

Nothing has been called yet, so no this has been decided.

## Step by step

Check the rules from the top and use **the first one that matches**.

1. If it's an arrow function, use the this from outside.
2. If it was called with `new`, it's the new object.
3. If it's a function made by bind, it's the bound value.
4. If it was called with call or apply, it's the value passed.
5. If the call looks like `something.fn()`, it's the object left of the dot.
6. If none of these, it's undefined (globalThis outside strict mode).

::: sketch
```json
{"caption":"Seven ways to call a function, and where this points each time","kind":"frames","width":720,"height":420,"frames":[{"title":"start","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"mute","label":"nothing called yet"},{"id":"rh","type":"text","x":24,"y":62,"size":18,"tone":"mute","label":"checked from the top"},{"id":"th","type":"text","x":468,"y":62,"size":18,"tone":"mute","label":"what this points at"},{"id":"r0","type":"box","x":24,"y":82,"w":260,"h":38,"size":18,"label":"① an arrow function?"},{"id":"r1","type":"box","x":24,"y":128,"w":260,"h":38,"size":18,"label":"② called with new?"},{"id":"r2","type":"box","x":24,"y":174,"w":260,"h":38,"size":18,"label":"③ made by bind?"},{"id":"r3","type":"box","x":24,"y":220,"w":260,"h":38,"size":18,"label":"④ call or apply?"},{"id":"r4","type":"box","x":24,"y":266,"w":260,"h":38,"size":18,"label":"⑤ anything left of a dot?"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ none: a plain call"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"object alice"},{"id":"t_bob","type":"box","x":468,"y":140,"w":236,"h":44,"size":20,"label":"object bob"},{"id":"t_team","type":"box","x":468,"y":198,"w":236,"h":44,"size":20,"label":"object team"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (none)"},{"id":"tag","type":"box","x":322,"y":198,"w":92,"h":44,"size":22,"label":"this","tone":"blue"}],"note":"There is a function who, three objects (alice, bob, team) and a function Person to call with new. The rules on the left are ==checked from the top, and the first match== decides this. The file is an ES module, so strict mode is on."},{"title":"who()","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"who()"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ none: a plain call","tone":"red","fill":"hachure"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (none)","tone":"blue","fill":"hachure"},{"id":"ptr1","type":"arrow","x":418,"y":220,"x2":462,"y2":278,"tone":"red"},{"id":"rule2tag1","type":"arrow","x":288,"y":331,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"returned: undefined"}],"note":"No dot, no call, no bind, no new: a **plain call**. In strict mode this stays ==undefined==.","guess":{"ask":"What is this in alice.who()?","choices":["alice","bob","undefined"],"answer":["alice"]}},{"title":"alice.who()","remove":["ptr1","rule2tag1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"alice.who()"},{"id":"r4","type":"box","x":24,"y":266,"w":260,"h":38,"size":18,"label":"⑤ anything left of a dot?","tone":"red","fill":"hachure"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ none: a plain call"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"object alice","tone":"blue","fill":"hachure"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (none)"},{"id":"ptr2","type":"arrow","x":418,"y":220,"x2":462,"y2":104,"tone":"red"},{"id":"rule2tag2","type":"arrow","x":288,"y":285,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"returned: alice"}],"note":"The object left of the dot (**alice**) becomes this. Not because the function lives inside alice, but because the call has the shape 'alice.something()'.","guess":{"ask":"loose = alice.who; what is this in loose()?","choices":["alice","undefined"],"answer":["undefined"]}},{"title":"loose()","remove":["ptr2","rule2tag2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const loose = alice.who;  loose()"},{"id":"r4","type":"box","x":24,"y":266,"w":260,"h":38,"size":18,"label":"⑤ anything left of a dot?"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ none: a plain call","tone":"red","fill":"hachure"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"object alice"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (none)","tone":"blue","fill":"hachure"},{"id":"ptr3","type":"arrow","x":418,"y":220,"x2":462,"y2":278,"tone":"red"},{"id":"rule2tag3","type":"arrow","x":288,"y":331,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"returned: undefined"}],"note":"Storing the function in a variable (loose) stores only the function. The call has nothing left of a dot, so it's a **plain call** again and this is undefined."},{"title":"who.call(bob)","remove":["ptr3","rule2tag3"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"who.call(bob)"},{"id":"r3","type":"box","x":24,"y":220,"w":260,"h":38,"size":18,"label":"④ call or apply?","tone":"red","fill":"hachure"},{"id":"r5","type":"box","x":24,"y":312,"w":260,"h":38,"size":18,"label":"⑥ none: a plain call"},{"id":"t_bob","type":"box","x":468,"y":140,"w":236,"h":44,"size":20,"label":"object bob","tone":"blue","fill":"hachure"},{"id":"t_undef","type":"box","x":468,"y":256,"w":236,"h":44,"size":20,"label":"undefined (none)"},{"id":"ptr4","type":"arrow","x":418,"y":220,"x2":462,"y2":162,"tone":"red"},{"id":"rule2tag4","type":"arrow","x":288,"y":239,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"returned: bob"}],"note":"The call method uses its first argument as this for this one call. So this is **bob**.","guess":{"ask":"A function made with who.bind(alice) is called with call(bob). What is this?","choices":["alice","bob"],"answer":["alice"]}},{"title":"bound.call(bob)","remove":["ptr4","rule2tag4"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const bound = who.bind(alice);  bound.call(bob)"},{"id":"r2","type":"box","x":24,"y":174,"w":260,"h":38,"size":18,"label":"③ made by bind?","tone":"red","fill":"hachure"},{"id":"r3","type":"box","x":24,"y":220,"w":260,"h":38,"size":18,"label":"④ call or apply?"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"object alice","tone":"blue","fill":"hachure"},{"id":"t_bob","type":"box","x":468,"y":140,"w":236,"h":44,"size":20,"label":"object bob"},{"id":"ptr5","type":"arrow","x":418,"y":220,"x2":462,"y2":104,"tone":"red"},{"id":"rule2tag5","type":"arrow","x":288,"y":193,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"returned: alice"}],"note":"This function was made by bind with alice. Even though call passes bob, the bound function drops it and calls the original with ==the alice it was bound to==."},{"title":"new Person(\"carol\")","remove":["ptr5","rule2tag5"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"new Person(\"carol\")"},{"id":"r1","type":"box","x":24,"y":128,"w":260,"h":38,"size":18,"label":"② called with new?","tone":"red","fill":"hachure"},{"id":"r2","type":"box","x":24,"y":174,"w":260,"h":38,"size":18,"label":"③ made by bind?"},{"id":"t_alice","type":"box","x":468,"y":82,"w":236,"h":44,"size":20,"label":"object alice"},{"id":"t_fresh","type":"box","x":468,"y":314,"w":236,"h":44,"size":18,"label":"new { name: \"carol\" }","tone":"blue","fill":"hachure"},{"id":"ptr6","type":"arrow","x":418,"y":220,"x2":462,"y2":336,"tone":"red"},{"id":"rule2tag6","type":"arrow","x":288,"y":147,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"returned: { name: \"carol\" }"}],"note":"Calling Person with new makes a **brand-new empty object** and makes it this. The body writes carol into this.name, and the new object is the result.","guess":{"ask":"What is this in the arrow callback inside team.arrow()?","choices":["team","undefined"],"answer":["team"]}},{"title":"arrow callback","remove":["t_fresh","ptr6","rule2tag6"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"team.arrow()  // inner () => this.name"},{"id":"r0","type":"box","x":24,"y":82,"w":260,"h":38,"size":18,"label":"① an arrow function?","tone":"red","fill":"hachure"},{"id":"r1","type":"box","x":24,"y":128,"w":260,"h":38,"size":18,"label":"② called with new?"},{"id":"t_team","type":"box","x":468,"y":198,"w":236,"h":44,"size":20,"label":"object team","tone":"blue","fill":"hachure"},{"id":"ptr7","type":"arrow","x":418,"y":220,"x2":462,"y2":220,"tone":"red"},{"id":"rule2tag7","type":"arrow","x":288,"y":101,"x2":316,"y2":220,"tone":"red"},{"id":"res","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"returned: team"}],"note":"An arrow function has no this of its own. Like a variable, it finds the this of the surrounding call (team.arrow) and sees ==team==. A regular function callback would be a plain call and get undefined."}]}
```
:::

On the left is the rule ladder, the blue cell in the middle is this for the current call, and on the right is what this can point at. Red marks the rule that matched and where this went.

Let's run the same calls for real.

```js
// An ES module file (.mjs) is in strict mode automatically
function who() { return this === undefined ? "undefined" : this.name; }
const alice = { name: "alice", who };
const bob = { name: "bob" };

console.log("1 who()              →", who());
console.log("2 alice.who()        →", alice.who());
const loose = alice.who;
console.log("3 loose()            →", loose());
console.log("4 who.call(bob)      →", who.call(bob));
const bound = who.bind(alice);
console.log("5 bound.call(bob)    →", bound.call(bob));
function Person(name) { this.name = name; }
const p = new Person("carol");
console.log("6 new Person('carol') →", p.name);
const team = {
  name: "team",
  regular() { return [1].map(function () { return this === undefined ? "undefined" : this.name; })[0]; },
  arrow()   { return [1].map(() => this.name)[0]; },
};
console.log("7 team.regular()     →", team.regular());
console.log("7 team.arrow()       →", team.arrow());
console.log("module top-level this →", this);
```

Output

```text
1 who()              → undefined
2 alice.who()        → alice
3 loose()            → undefined
4 who.call(bob)      → bob
5 bound.call(bob)    → alice
6 new Person('carol') → carol
7 team.regular()     → undefined
7 team.arrow()       → team
module top-level this → undefined
```

`alice.who === who` is true as well. A function doesn't belong to any object. this belongs not to the function but to **one call**.

## Why it works

1. **Why the call decides**: a method is usually kept **once**, on the prototype (a shared object that objects of the same kind all use), and many objects share it. For one function to know "whose job am I doing right now", it has to be told at call time. So this is attached to the call, not to the function.
2. **Why the left of the dot**: evaluating `alice.who` produces a reference, "alice's who". Calling that reference right away passes the base object as this (the specification's EvaluateCall step). Put it in a variable and only the function value remains; the base object is gone.
3. **Why bind beats call**: the function bind makes is a different object from the original. It drops the this it receives and calls the original with the value it stored. call only gives a this to the outer shell.
4. **Why new beats bind**: the point of new is to set up a new object. Calling a bound function with new ignores the bound this and calls the original as a constructor.
5. **Why arrow functions were added**: to use an outer method's this inside a callback, people kept writing `const self = this;` or `.bind(this)`. ES2015 arrow functions make no this of their own, so they find the outer this by the closure rules.

::: why
this belongs to the call, not to the function. So it doesn't matter where the function is stored; only the shape of the final call matters.
:::

## Where it breaks

Node has two kinds of files: the older CommonJS (.cjs, loads code with `require`) and standard ES modules (.mjs, load code with `import`). The file below is CommonJS, so strict mode is off.

```js
function sloppy() { return this === globalThis; }
console.log("not strict, plain call: this === globalThis →", sloppy());
console.log("CommonJS top-level this === module.exports →", this === module.exports);
setTimeout(function () { console.log("this in a Node setTimeout callback →", this.constructor.name); }, 0);
class C { m() { return this; } }
const c = new C(); const f = c.m;
console.log("class method called on its own →", f());
const bf = function () { return this.name; }.bind({ name: "first" });
console.log("bind twice →", bf.bind({ name: "second" })());
const arrow = () => this;
console.log("arrow ignores call →", arrow.call({ x: 1 }) === module.exports);
console.log("new bound →", new (function (n) { this.n = n; }.bind({ ignored: true }))(5));
```

Output (`b.cjs`, a CommonJS file)

```text
not strict, plain call: this === globalThis → true
CommonJS top-level this === module.exports → true
class method called on its own → undefined
bind twice → first
arrow ignores call → true
new bound → { n: 5 }
this in a Node setTimeout callback → Timeout
```

- **Top-level this depends on the file kind**: undefined in an ES module, the `module.exports` object in CommonJS, the window object in a plain browser script.
- **A timer callback's this depends on where you run**: Node passed a Timeout object (the last output line). Browsers pass window, following the timer initialization steps of the HTML Standard. Either way it isn't "your object", so wrap the method with bind or an arrow function before handing it over.
- **Class bodies are always strict**: so even inside a CommonJS file, a method pulled off on its own gets undefined, not globalThis.
- **bind only works once**: binding a bound function again keeps the first value.
- **The parentheses trap**: `(alice.who)()` keeps the reference, so this is alice. But `(0, alice.who)()` uses the comma operator, which returns only the function value, so this is undefined (checked on Node 26). Bundler output often has this shape.

Notice the order of the output too. The setTimeout callback was given 0 ms, yet it printed last. The event loop page explains why.

## Compared with

:::: compare
::: col
**Looking up a variable (where it was made)**

Use a name x inside a function and the lookup starts at the environment where the function **was made**, then goes outward. Wherever you call it from, it's the same x. Reading the code is enough.
:::
::: col
**this in a regular function (the shape of the call)**

this inside a function is decided **at the moment of the call**. The same function gives alice for `alice.who()` and undefined for `loose()`. You have to look at the calling line.
:::
::::

Arrow functions bridge the two. Inside an arrow function, this follows the left-hand rule (variable lookup).

::: fold
**If you know Python**

In Python, pulling a method off its object doesn't lose self.

```python
class Person:
    def __init__(self, name):
        self.name = name
    def who(self):
        return self.name

alice = Person("alice")
loose = alice.who               # a bound method with self = alice is made right here
print("loose():", loose())
print("type:", type(loose).__name__, "| __self__ is alice:", loose.__self__ is alice)
print("Person.who(alice):", Person.who(alice))   # taken from the class it's a plain function; pass self yourself
bob = Person("bob")
print("Person.who.__get__(bob)():", Person.who.__get__(bob)())
print("alice.who is alice.who:", alice.who is alice.who)
```

Output

```text
loose(): alice
type: method | __self__ is alice: True
Person.who(alice): alice
Person.who.__get__(bob)(): bob
alice.who is alice.who: False
```

- **Binding happens at a different moment**: the instant Python **reads** `alice.who`, the function's `__get__` method (the descriptor rule) makes a new bound method object with self tied to alice. So self survives being pulled off, and since every read makes a new object, `is` gives False. JavaScript binds nothing when reading and passes the left of the dot as this **at call time**.
- **self is a visible argument**: Python's self is the first parameter, so you can pass it yourself, as in `Person.who(alice)`. The JavaScript equivalent is `who.call(alice)`.
- Python has no need for something like arrow functions, "functions that take only this from outside". self is an ordinary variable, so closures simply capture it.
:::

## Check yourself

::: check
In `setTimeout(obj.m, 0)`, why doesn't the method m get obj as this? Explain using the word "reference", and give two fixes.

When `obj.m` is passed as an argument, the base object is dropped and only the function value is passed. The timer calls that function without a dot, so obj isn't this. Fix it as `setTimeout(obj.m.bind(obj), 0)` or `setTimeout(() => obj.m(), 0)`.
:::

::: check
Why is this alice in `who.bind(alice).call(bob)`, and why is it not alice in `new (who.bind(alice))()`?

Called normally, a bound function drops the this it received (bob) and uses the bound alice. Called with new, it ignores the bound this and passes a fresh object as this.
:::

::: check
Without looking, write the six rules in order of priority, then predict this inside the callback of `[1].map(function () { return this; }, team)`.

Arrow → new → bind → call/apply → dot call → plain call. map's second argument (thisArg) is passed to the callback the way call would pass it, so rule 4 matches and this is team.
:::
