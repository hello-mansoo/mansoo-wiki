---
{
  "title": "Lexical scope and closures",
  "summary": "A function remembers the variable table of the place it was made, so it can read and change those variables even after that call has finished."
}
---
## Why bother?

Say you want a counter that goes 1, 2, 3… each time a button is pressed. The current number has to be remembered somewhere, but you've heard that variables made inside a function disappear when the function ends. So where does the number live?

You could put it in a variable the whole program shares (a global variable), but then any code can change it, and two counters would mix their numbers. Functions that run **later, from somewhere else**, such as click handlers and timer callbacks, also need the variables that were around when they were made.

JavaScript's answer: **a function remembers the variable table of the place where it was made, and as long as the function is alive, that table stays.** That pairing is called a closure. React hooks, debounce (collecting input for a moment and handling it once), and memoization (saving computed results) all stand on it.

## Names first

- **Scope**: the part of the code where a name (a variable) can be seen.
- **Lexical scope**: the rule that where a name is looked up is decided by **where the code is written**. Also called static scope. Where you call it from doesn't matter.
- **Environment Record**: the "name → value" table used by JavaScript's official rulebook (the ECMAScript specification). A new one is made **every time a function is called**, and **every time a block** (a chunk of code in curly braces) containing `let` or `const` is entered. On this page we'll just say "environment".
- **Outer environment reference**: each environment has one arrow to "the table just outside". If a name isn't found, lookup follows this arrow outward. The chain of these arrows is often called the scope chain.
- **The environment a function keeps**: a hidden slot attached to a function the moment it is made. It points at the environment of that moment. The specification writes it with double square brackets, [[Environment]], and code can't read it directly.
- **Closure**: a function together with the environment it keeps. In JavaScript every function is a closure. In practice the word is used for "a function that still uses outer variables after the outer function has finished".

Think of a **backpack**. When a function is made, it packs the variable table of that place and carries it out. Wherever it's called, it opens the backpack and looks at that table. It's the original table, not a copy, so if another function shares the same backpack and changes a value, you see the change.

## Where we start

Here is a function that makes counters.

```js
function makeCounter(start) {
  let count = start;
  return function inc() {
    count += 1;
    return count;
  };
}
const a = makeCounter(0);
const b = makeCounter(10);
console.log(a(), a(), b(), a());
```

Output

```text
1 2 11 3
```

If JavaScript is new to you, let's read it line by line.

- The line `function makeCounter(start) { … }` makes a function. Its name is makeCounter; when called, it takes one value and uses it under the name start. The part in curly braces is the body.
- The line `let count = start;` makes a variable count and puts start's value in it. A variable made with `let` can be changed later.
- The line `return function inc() { … };` **makes a function inc and hands it back**. In JavaScript a function is a value like a number, so it can be returned or stored in a variable.
- The line `count += 1;` adds 1 to count.
- The line `const a = makeCounter(0);` calls makeCounter and stores the returned function in a. A variable made with `const` can't be assigned again.
- The call `console.log(…)` prints the values in the parentheses on one line, separated by spaces. Each `a()` inside means "call the function stored in a", and they're called left to right.

a and b come from the same function but count separately. Call a twice, then b, and you get 11; call a again and you get 3.

Just before the program starts there is a single global environment. makeCounter is a function declaration, so it holds a function from the start; a and b were made with `const`, so they are "not ready yet" and can't be used.

| Environment | What's in it | Outer |
|---|---|---|
| global | makeCounter: function, a: not ready, b: not ready | none |

## Step by step

There are two rules.

1. **Calling a function makes a new environment, and its outer is the environment the function keeps.** Not the place it was called from.
2. **A name is looked up starting from the current environment, following the outer arrows.** The first place it's found is where it's read and changed.

::: sketch
```json
{"caption":"Environments appearing and changing as makeCounter runs twice and a(), a(), b(), a() are called","kind":"frames","width":760,"height":440,"frames":[{"title":"before any line","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"mute","label":"before any line"},{"id":"g","type":"box","x":24,"y":60,"w":220,"h":150},{"id":"gt","type":"text","x":40,"y":84,"size":18,"tone":"mute","label":"global environment"},{"id":"g0","type":"text","x":40,"y":118,"size":18,"label":"makeCounter: function"},{"id":"ga","type":"text","x":40,"y":150,"size":18,"label":"a: not ready yet"},{"id":"gb","type":"text","x":40,"y":182,"size":18,"label":"b: not ready yet"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"printed: (nothing yet)"}],"note":"Nothing has run yet. There is one global environment. a and b are const, so they are **not ready yet** and can't be used.","guess":{"ask":"How many new environments does makeCounter(0) create?","choices":["0","1","2"],"answer":["1"]}},{"title":"call makeCounter(0)","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"inside makeCounter(0)"},{"id":"f1","type":"box","x":280,"y":90,"w":150,"h":44,"size":20,"tone":"red","label":"function inc①"},{"id":"m1","type":"arrow","x":434,"y":112,"x2":494,"y2":112,"tone":"blue","label":"keeps"},{"id":"e1","type":"box","x":500,"y":60,"w":236,"h":150,"tone":"red"},{"id":"et1","type":"text","x":516,"y":84,"size":18,"tone":"mute","label":"E1 · makeCounter(0)"},{"id":"es1","type":"text","x":516,"y":118,"size":18,"label":"start: 0"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"label":"count: 0"},{"id":"eo1","type":"text","x":516,"y":182,"size":18,"label":"outer: global"}],"note":"Calling makeCounter(0) makes a **new environment E1** (start: 0, count: 0). The function inc① made inside it ==keeps E1==, the place it was born (blue arrow).","guess":{"ask":"When the makeCounter(0) call ends, what happens to E1?","choices":["it goes away","it stays"],"answer":["it stays"]}},{"title":"store it in a","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const a = makeCounter(0);"},{"id":"ga","type":"text","x":40,"y":150,"size":18,"tone":"red","label":"a: function inc①"},{"id":"ra","type":"arrow","x":248,"y":150,"x2":274,"y2":112,"tone":"red"},{"id":"f1","type":"box","x":280,"y":90,"w":150,"h":44,"size":20,"label":"function inc①"},{"id":"e1","type":"box","x":500,"y":60,"w":236,"h":150}],"note":"The makeCounter call is over and inc① is stored in a. Normally a finished call's variables go away, but inc① points at E1, so **E1 stays**."},{"title":"makeCounter(10)","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const b = makeCounter(10);"},{"id":"ga","type":"text","x":40,"y":150,"size":18,"label":"a: function inc①"},{"id":"ra","type":"arrow","x":248,"y":150,"x2":274,"y2":112},{"id":"gb","type":"text","x":40,"y":182,"size":18,"tone":"red","label":"b: function inc②"},{"id":"rb","type":"arrow","x":248,"y":182,"x2":274,"y2":284,"tone":"red"},{"id":"f2","type":"box","x":280,"y":262,"w":150,"h":44,"size":20,"tone":"red","label":"function inc②"},{"id":"m2","type":"arrow","x":434,"y":284,"x2":494,"y2":284,"tone":"blue","label":"keeps"},{"id":"e2","type":"box","x":500,"y":240,"w":236,"h":150,"tone":"red"},{"id":"et2","type":"text","x":516,"y":264,"size":18,"tone":"mute","label":"E2 · makeCounter(10)"},{"id":"es2","type":"text","x":516,"y":298,"size":18,"label":"start: 10"},{"id":"ec2","type":"text","x":516,"y":330,"size":18,"label":"count: 10"},{"id":"eo2","type":"text","x":516,"y":362,"size":18,"label":"outer: global"}],"note":"Calling the same function again makes **another new environment, E2** (count: 10). inc② keeps E2. E1 and E2 know nothing of each other.","guess":{"ask":"What does a() return?","choices":["1","2","11"],"answer":["1"]}},{"title":"first a()","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"a() → 1"},{"id":"gb","type":"text","x":40,"y":182,"size":18,"label":"b: function inc②"},{"id":"rb","type":"arrow","x":248,"y":182,"x2":274,"y2":284},{"id":"f2","type":"box","x":280,"y":262,"w":150,"h":44,"size":20,"label":"function inc②"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"tone":"red","label":"count: 1"},{"id":"e2","type":"box","x":500,"y":240,"w":236,"h":150},{"id":"call0","type":"box","x":280,"y":152,"w":150,"h":44,"size":18,"tone":"red","label":"a() call env"},{"id":"callo0","type":"arrow","x":434,"y":174,"x2":494,"y2":174,"tone":"red","label":"outer"},{"id":"lk0","type":"text","x":24,"y":262,"size":18,"tone":"mute","label":"looking up count"},{"id":"lk1","type":"text","x":24,"y":294,"size":18,"label":"1. a() call env → none"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E1 → found, 0 → 1"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"printed: 1"}],"note":"Calling a() makes an environment for that call. Its outer is not where we called from (global) but ==E1, which inc① keeps==. count is found in E1 and goes from 0 to **1**."},{"title":"second a()","remove":["call0","callo0"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"a() → 2"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"tone":"red","label":"count: 2"},{"id":"call1","type":"box","x":280,"y":152,"w":150,"h":44,"size":18,"tone":"red","label":"a() call env"},{"id":"callo1","type":"arrow","x":434,"y":174,"x2":494,"y2":174,"tone":"red","label":"outer"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E1 → found, 1 → 2"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"printed: 1 2"}],"note":"Another call environment, the same path, and E1's count becomes **2**. The previous call's environment had nothing pointing at it, so it was thrown away.","guess":{"ask":"What does b() return?","choices":["3","11","12"],"answer":["11"]}},{"title":"b()","remove":["call1","callo1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"b() → 11"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"label":"count: 2"},{"id":"ec2","type":"text","x":516,"y":330,"size":18,"tone":"red","label":"count: 11"},{"id":"call2","type":"box","x":280,"y":324,"w":150,"h":44,"size":18,"tone":"red","label":"b() call env"},{"id":"callo2","type":"arrow","x":434,"y":346,"x2":494,"y2":346,"tone":"red","label":"outer"},{"id":"lk1","type":"text","x":24,"y":294,"size":18,"label":"1. b() call env → none"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E2 → found, 10 → 11"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"printed: 1 2 11"}],"note":"b()'s call environment has **E2** as its outer. E2's count goes from 10 to 11. E1's 2 is not involved.","guess":{"ask":"What does the last a() return?","choices":["3","12"],"answer":["3"]}},{"title":"third a()","remove":["call2","callo2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"a() → 3"},{"id":"ec1","type":"text","x":516,"y":150,"size":18,"tone":"red","label":"count: 3"},{"id":"ec2","type":"text","x":516,"y":330,"size":18,"label":"count: 11"},{"id":"call3","type":"box","x":280,"y":152,"w":150,"h":44,"size":18,"tone":"red","label":"a() call env"},{"id":"callo3","type":"arrow","x":434,"y":174,"x2":494,"y2":174,"tone":"red","label":"outer"},{"id":"lk1","type":"text","x":24,"y":294,"size":18,"label":"1. a() call env → none"},{"id":"lk2","type":"text","x":24,"y":326,"size":18,"label":"2. E1 → found, 2 → 3"},{"id":"out","type":"text","x":24,"y":412,"size":20,"tone":"blue","label":"printed: 1 2 11 3"}],"note":"a() again. E1's count becomes **3**. The printed line is ==1 2 11 3==, and E1 and E2 stay as long as a and b are alive."}]}
```
:::

The left box is the global environment, the middle boxes are functions, and the right boxes are the environments made by each makeCounter call. Blue arrows mean "the environment this function keeps", and red marks what this line created or changed. The text at the bottom left shows the path taken to find count.

## Why it works

1. If a function's outer were "where it was called" (dynamic scope), the same function would see different variables depending on the caller. You couldn't tell what count is just by reading the code.
2. With "where it was made", **reading the code is enough** to know what each name refers to. That's why a function records the environment of its birthplace when it's made.
3. Environments are treated like objects in memory. As long as something (the function inc①) points at one, it isn't deleted. That's the difference from call stack slots, which vanish as soon as the call returns.
4. There's a reason every call gets a new table, too. If each function had just one table, a and b would share a single count, and recursive calls would overwrite each other's local variables.

The code below checks two things: two functions made in the same call **share** one environment, and a function sees names from where it was made, not where it was called.

```js
function make() {
  let n = 0;
  return { up: () => ++n, read: () => n };
}
const m = make();
m.up();
m.up();
console.log("read:", m.read());

let x = "global";
function show() { return x; }
function caller() { let x = "caller's local"; return show(); }
console.log("show():", caller());
```

Output

```text
read: 2
show(): global
```

The form `() => ++n` is an arrow function: a short way to write a nameless function that returns the value of the expression on the right of the arrow. Here the expression `++n` adds 1 to n and gives back the new value. The form `{ up: …, read: … }` is an object with two named slots, up and read.

up and read were made in **the same call**, so they keep the same environment. That's why read sees the n that up changed. Nothing was copied; **they share the same slot**. show was called inside caller, but it saw the x from where it was made (global).

::: why
Two things together make this work: "every call gets a new environment" and "a function keeps the environment where it was made". That's why a and b count separately, and why a finished call's variables live on.
:::

## Where it breaks

**Functions made in a loop.** A loop of the form `for (let i = 0; i < 3; i++)` starts i at 0, adds 1 each time, and repeats the body while i is less than 3. A loop variable made with `let` gets its own new environment on every pass (the specification's CreatePerIterationEnvironment step). The old `var` declaration has just one slot for the whole function.

```js
const fs = [];
for (let i = 0; i < 3; i++) fs.push(() => i);
console.log("let:", fs.map((f) => f()));
const gs = [];
for (var j = 0; j < 3; j++) gs.push(() => j);
console.log("var:", gs.map((g) => g()));
```

Output

```text
let: [ 0, 1, 2 ]
var: [ 3, 3, 3 ]
```

An array's push method adds a value at the end, and its map method calls a function on each item and collects the results in a new array. The three functions on the var side share one slot, j, and when the loop is done it holds 3, so all of them return 3.

- **Stale closures**: what a function keeps is **the very environment it was made in**. A React component is called again every time the screen is drawn (every render), so a handler made in an old render keeps seeing that old render's values.
- **Holding on to memory**: if a long-lived function (a global event listener, a repeating timer) is made next to big data, the environment and the data it points at live as long as the function does.

::: fold
**Going deeper: unused variables can be kept too (the V8 engine)**

The specification says a function keeps its whole environment. V8, the engine in Node and Chrome, optimizes this by storing only the variables inner functions actually use. But **inner functions made in the same call share that storage.** Below, the function makeB hands back does not use big, yet big was not freed, because the discarded function unused does use it.

Two tools were used to check this. Running with `node --expose-gc` lets you trigger memory cleanup (garbage collection) yourself with `globalThis.gc()`. A weak reference (WeakRef) doesn't hold on to its target, so once the target is freed, its deref method returns undefined.

```js
// node --expose-gc leak.mjs
const tick = () => new Promise((r) => setTimeout(r, 0));
function makeA() {            // no inner function uses the big object
  const big = { tag: "A" };
  const ref = new WeakRef(big);
  return [() => 1, ref];
}
function makeB() {            // an unused inner function refers to big
  const big = { tag: "B" };
  const ref = new WeakRef(big);
  function unused() { return big; }
  return [() => 1, ref];
}
const [fa, ra] = makeA();
const [fb, rb] = makeB();
await tick(); globalThis.gc(); await tick();
console.log("A's big still alive:", ra.deref() !== undefined);
console.log("B's big still alive:", rb.deref() !== undefined, "(the kept function fb never uses big)");
console.log(fa(), fb());
```

Output (Node 26.3.0, the same in all 5 runs)

```text
A's big still alive: false
B's big still alive: true (the kept function fb never uses big)
1 1
```

This is an engine implementation detail, so other engines or versions may behave differently.
:::

## Compared with

:::: compare
::: col
**State in a closure**

Put the variable inside an environment, as makeCounter does, and outside code can only touch it through the returned functions. There's no direct path to the number, so nobody changes it by accident. On the other hand, it's hard to peek at the current value.
:::
::: col
**State in an object property**

Put it in an object like `{ count: 0, inc() { … } }` and anyone can change it with one line, `counter.count = 999`. On the other hand, the value is easy to inspect. A class private field (a name starting with #, such as `#count`) blocks outside access.
:::
::::

Compare it with dynamic scope as well. In the show example above, JavaScript saw the x from where show was made (global). Under a "where it was called" rule you'd have gotten "caller's local". Only the "where it was made" rule lets you settle the answer by looking at one place in the code.

::: fold
**If you know Python**

Python is lexically scoped too, and the same counter gives the same result. There are two differences.

```python
fs = [lambda: i for i in range(3)]
print("default:", [f() for f in fs])
gs = [lambda i=i: i for i in range(3)]
print("default-arg copy:", [g() for g in gs])

def make_counter(start):
    count = start
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

a, b = make_counter(0), make_counter(10)
print(a(), a(), b(), a())
```

Output

```text
default: [2, 2, 2]
default-arg copy: [0, 1, 2]
1 2 11 3
```

- **The nonlocal declaration**: Python treats a name assigned inside a function as local to that function, so writing to an outer slot needs a nonlocal declaration. In JavaScript an assignment goes to the outer slot unless you declare a new name with `let` or `const`.
- **No new slot per pass**: the for in a Python comprehension does not make a new slot on each pass, so all three lambdas see the last value (2) in the same slot. You have to copy the value at creation time with a default argument (`i=i`). JavaScript's `let` loop does that for you.
:::

## Check yourself

::: check
When a() is called, why is the outer of its new environment E1 and not global? Say it in one sentence.

The outer is set by the environment the function keeps, not by where it's called, and the function inc① was made inside E1.
:::

::: check
If you call makeCounter three times and keep only one of the results in a variable, how many of the environments makeCounter made remain?

One: the environment the kept function points at. Nothing points at the other two functions, so they and their environments can be freed together.
:::

::: check
Without looking, write makeCounter again and make it also return a reset function. Why does reset change the same count as inc?

Something like `return { inc: () => ++count, reset: () => { count = 0; } };`. Both functions were made in the same call, so they keep the same environment.
:::

::: check
If the loop uses `var`, why do all three functions return 3? Explain it with the environment picture.

A `var` declaration doesn't make a new environment per pass, so the three functions all point at one slot, j. By the time they're called the loop is over and that slot holds 3. A `let` loop gives each pass its own environment with its own i, so you get 0, 1, 2.
:::
