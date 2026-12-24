---
{
  "title": "From callbacks to Promises and async/await",
  "summary": "Receive a result that arrives later as a value that is settled only once (a Promise), and use await to pause just the one function for a moment."
}
---
## Why bother?

You ask a server for some data and the answer comes back a second later. What does the program do in the meantime, and how does it pick up where it left off when the answer arrives?

For work whose result comes **later**, such as reading a file, a network request or a timer, you have to hand over "do this when it's done" in advance. At first that meant passing a function (a callback). But when steps followed one another, callbacks nested deeper and deeper inside callbacks, and every step had to check for errors by hand. The function you passed could also be **called twice, never called, or called right away without any waiting**.

A Promise solves this by turning "a result that is decided once, later" into a **value**. async/await then lets the code that waits for that value read from top to bottom.

## Names first

- **Synchronous and asynchronous**: synchronous means a line must finish before the next one starts. Asynchronous means handing the work off, moving on to the next line first, and handling the result later when it arrives.
- **Callback**: a function you pass along to be called when the work is done. Node's traditional style is the error-first callback, whose first argument is an error. It's received as `(err, value)`: if err is set it failed; otherwise value is the result.
- **Promise**: an object that holds a result to be decided later. It has three states, **pending**, **fulfilled** and **rejected**; fulfilled and rejected together are called **settled**. Once settled, it never changes again.
- **Executor**: the function passed to `new Promise((resolve, reject) => { … })`. It runs **immediately and synchronously** when the Promise is made. Calling resolve inside it fulfills the Promise; calling reject rejects it.
- **Reaction**: a callback registered with the then, catch or finally methods. When the Promise settles, it runs as a microtask. then always returns a **new Promise**, so calls can be chained.
- **async function**: a function marked with async in front. It always returns a Promise. The value the body returns fulfills that Promise, and throwing an error rejects it.
- **await**: a word used inside an async function that pauses **only this function** until a Promise settles. The thread (the worker running the code) doesn't stop; it does other work. Picking the function up again happens as a microtask.

Think of a café **pager**. When you order, you get a pager (a Promise) instead of the drink. You sit down and do something else, and when the drink is ready (fulfilled) the pager buzzes. If it's sold out (rejected) you get a different signal. Once a pager has gone off, it never goes back to "waiting".

## Where we start

```js
function wait(ms, v) { return new Promise((resolve) => setTimeout(() => resolve(v), ms)); }
async function main() {
  console.log("1 main starts");
  const a = await wait(10, "A");
  console.log("4 a =", a);
  const b = await Promise.resolve("B");
  console.log("5 b =", b);
  return a + b;
}
const p = main();
console.log("2 right after calling main, p:", p);
p.then((v) => console.log("6 result:", v, "| p:", p));
console.log("3 synchronous code done");
```

Let's go through it line by line.

- The function wait makes a Promise and returns it. Its executor sets a timer with `setTimeout(…, ms)` and, after ms milliseconds, calls `resolve(v)` to fulfill the Promise with the value v.
- The line `async function main()` makes an async function, so calling main always gives back a Promise.
- The line `const a = await wait(10, "A");` pauses main until the Promise from wait settles, then puts its value ("A") in a.
- The call `Promise.resolve("B")` makes a Promise that is fulfilled with "B" from the start.
- The call `p.then(fn)` arranges for fn to be called with p's value once p is fulfilled.
- When `console.log` prints a Promise, it shows the state too: `Promise { <pending> }` while pending, `Promise { 'AB' }` once fulfilled.

The number at the start of each line is the order it gets printed. Think first about why that differs from the order in the code, then open the box.

::: fold
**Output (open it after you've thought about it)**

```text
1 main starts
2 right after calling main, p: Promise { <pending> }
3 synchronous code done
4 a = A
5 b = B
6 result: AB | p: Promise { 'AB' }
```
:::

Before the start there are no Promises at all. Watch four things: where main is paused, each Promise's state, the microtask queue, and the timer.

| main | Promises | Microtask queue | Timer | Printed |
|---|---|---|---|---|
| not called yet | none | empty | none | nothing |

## Step by step

There are four rules.

1. An async function, once called, runs **synchronously up to the first await**.
2. At an await, the function pauses and control goes back to the caller.
3. When the awaited Promise settles, "resume" joins the **microtask queue**.
4. A return fulfills the function's Promise, and any then callback waiting on it joins the queue.

::: sketch
```json
{"caption":"The async function main pausing at await and resuming, with promise states and the microtask queue changing","kind":"frames","width":720,"height":440,"frames":[{"title":"before any line","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"label":"before any line"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130},{"id":"mainh","type":"text","x":38,"y":88,"size":18,"label":"async function main"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"label":"not called yet"},{"id":"mq","type":"box","x":500,"y":64,"w":196,"h":160},{"id":"mqh","type":"text","x":514,"y":86,"size":18,"label":"microtask queue"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"lines printed: none"}],"note":"Nothing has run yet. No promises, and the queue is empty.","guess":{"ask":"When main() is called, is '1 main starts' printed before '2 …'?","choices":["before","after"],"answer":["before"]}},{"title":"call main()","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const p = main();"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130,"tone":"red"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"tone":"red","label":"paused: first await"},{"id":"pr_P1","type":"box","x":280,"y":76,"w":196,"h":48,"size":20,"tone":"yellow","fill":"hachure","label":"P1: pending"},{"id":"pr_p","type":"box","x":280,"y":150,"w":196,"h":48,"size":20,"tone":"yellow","fill":"hachure","label":"p: pending"},{"id":"plegend","type":"text","x":280,"y":52,"size":18,"label":"Promise"},{"id":"timer","type":"box","x":500,"y":244,"w":196,"h":48,"size":18,"tone":"yellow","fill":"hachure","label":"timer: in 10 ms"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"lines printed: 1"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"latest: 1 main starts"}],"note":"Calling main runs it **like a normal function, right away, up to the first await**, so line 1 is printed. The P1 that wait() made is pending, so main pauses there and hands back its result promise, ==p (pending)==."},{"title":"line 2, then registered","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"2 …\", p); p.then(…)"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130},{"id":"mains","type":"text","x":38,"y":130,"size":20,"label":"paused: first await"},{"id":"react","type":"text","x":280,"y":222,"size":18,"label":"1 then waiting on p"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"lines printed: 1 2"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"latest: 2 right after calling main, p: Promise { <pending> }"}],"note":"p is still pending, so it prints as 'Promise { <pending> }'. p.then(…) only **attaches** a reaction to p; nothing is queued yet.","guess":{"ask":"Is '4 a = A' printed right after line 3?","choices":["right after","after the timer"],"answer":["after the timer"]}},{"title":"line 3, stack empty","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"3 …\")"},{"id":"idle","type":"text","x":24,"y":280,"size":18,"label":"stack empty, queue empty → idle until the timer"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"lines printed: 1 2 3"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"latest: 3 synchronous code done"}],"note":"Line 3 is printed and the synchronous code is over. The stack and the queue are both empty, so ==no JavaScript runs until the timer fires==. main waits, paused."},{"title":"timer: P1 fulfilled","remove":["timer","idle"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"timer after 10 ms: resolve(\"A\")"},{"id":"pr_P1","type":"box","x":280,"y":76,"w":196,"h":48,"size":20,"tone":"red","fill":"hachure","label":"P1: fulfilled 'A'"},{"id":"mc_resume","type":"box","x":516,"y":108,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"resume main"}],"note":"After 10 ms the timer task calls resolve(\"A\") and **P1 is fulfilled**. At that moment 'resume main' joins the microtask queue. p is still pending.","guess":{"ask":"Does main pause at await Promise.resolve(\"B\")?","choices":["no","yes, once"],"answer":["yes, once"]}},{"title":"main resumes → pauses again","remove":["mc_resume"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const b = await Promise.resolve(\"B\");"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130,"tone":"red"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"tone":"red","label":"paused: second await"},{"id":"mainv","type":"text","x":38,"y":168,"size":18,"label":"a = \"A\""},{"id":"pr_P1","type":"box","x":280,"y":76,"w":196,"h":48,"size":20,"tone":"blue","fill":"hachure","label":"P1: fulfilled 'A'"},{"id":"mc_resume2","type":"box","x":516,"y":108,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"resume main"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"lines printed: 1 2 3 4"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"latest: 4 a = A"}],"note":"main gets a = \"A\" and prints line 4. The next await waits on an **already fulfilled** promise, yet main still ==pauses once== and queues its resumption again.","guess":{"ask":"After return a + b, what is p's state?","choices":["pending","fulfilled 'AB'","rejected"],"answer":["fulfilled 'AB'"]}},{"title":"main resumes → return","remove":["react","mc_resume2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"return a + b;"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"tone":"red","label":"finished"},{"id":"mainv","type":"text","x":38,"y":168,"size":18,"label":"a = \"A\", b = \"B\""},{"id":"pr_p","type":"box","x":280,"y":150,"w":196,"h":48,"size":20,"tone":"red","fill":"hachure","label":"p: fulfilled 'AB'"},{"id":"mc_then","type":"box","x":516,"y":108,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"p's then callback"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"lines printed: 1 2 3 4 5"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"latest: 5 b = B"}],"note":"main continues, prints line 5 and returns \"AB\". So **p becomes fulfilled 'AB'**, and the then callback waiting on it joins the queue."},{"title":"then callback","remove":["mc_then"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run the then callback"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130},{"id":"mains","type":"text","x":38,"y":130,"size":20,"label":"finished"},{"id":"pr_p","type":"box","x":280,"y":150,"w":196,"h":48,"size":20,"tone":"blue","fill":"hachure","label":"p: fulfilled 'AB'"},{"id":"thenrun","type":"text","x":24,"y":280,"size":18,"tone":"red","label":"running: p's then callback"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"lines printed: 1 2 3 4 5 6"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"latest: 6 result: AB | p: Promise { 'AB' }"}],"note":"The then callback prints line 6. Now p shows as 'Promise { 'AB' }'. The queue is empty and all the work is done."}]}
```
:::

Yellow cells are pending Promises and work waiting in the queue or on the timer; blue cells are fulfilled Promises. Red marks what changed in this step or is running right now. The "latest" line at the bottom is the output that was just printed.

## Why it works

1. **Inversion of control**: when you hand over a callback, someone else decides "when, how many times, and with what arguments" to call it. A Promise turns the result into **a value you hold**. Once settled it doesn't change (below, `resolve(2)` is ignored), and reactions are called **always asynchronously**, once each.
2. **Why always asynchronous**: if callbacks ran right away when the result already existed and later when it didn't, the same code would run in different orders depending on the situation. So even then on an already fulfilled Promise, and await on an already fulfilled value, are deferred as microtasks.
3. **Why errors flow down the chain**: then returns a new Promise, and if the callback throws, that new Promise is rejected. So the middle steps are skipped and the error goes to the nearest catch. It has the same shape as try/catch (the syntax for catching errors) in synchronous code, and with async/await you literally write try/catch.
4. **Why await doesn't stop the thread**: only this function's running state stops. The specification's Await step saves the function's state, takes it off the stack, and attaches a "resume" reaction to the Promise. It's the same mechanism as a generator pausing at yield.

Let's write the same flow with callbacks and with Promises. The callback version checks errors at every step by hand; the async version needs one try/catch.

```js
// The same flow: callback version and Promise version
function readCb(name, cb) { setTimeout(() => (name === "bad" ? cb(new Error("missing: " + name)) : cb(null, name.toUpperCase())), 5); }
readCb("a", (err, x) => {
  if (err) return console.log("cb error", err.message);
  readCb("bad", (err2, y) => {
    if (err2) return console.log("cb error:", err2.message, "(checked at every step)");
    console.log(x, y);
  });
});
const read = (name) => new Promise((res, rej) => readCb(name, (e, v) => (e ? rej(e) : res(v))));
(async () => {
  try {
    const x = await read("a");
    const y = await read("bad");
    console.log(x, y);
  } catch (e) {
    console.log("async error:", e.message, "(one try/catch)");
  }
})();
```

Output

```text
cb error: missing: bad (checked at every step)
async error: missing: bad (one try/catch)
```

The executor runs right away, and the result is decided only once.

```js
const p = new Promise((resolve, reject) => {
  console.log("the executor runs synchronously");
  resolve(1);
  resolve(2);      // ignored
  reject(new Error("ignored"));
});
p.then((v) => console.log("then:", v));
console.log("right after registering then");
```

Output

```text
the executor runs synchronously
right after registering then
then: 1
```

::: why
Two promises, "a value decided only once" and "reactions always run later (as microtasks)", give the code a single fixed order no matter when the result arrives.
:::

## Where it breaks

**await inside a loop waits one at a time.** If you await unrelated jobs one by one in a `for … of` loop, the times add up. To start them together and wait for all of them at once, use the `Promise.all` function. `performance.now()` returns the current time in milliseconds, and the times below are rounded to the nearest 100 ms.

```js
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const round = (ms) => Math.round(ms / 100) * 100;
(async () => {
  let t = performance.now();
  for (const ms of [100, 100, 100]) await wait(ms);
  console.log("await one by one: about", round(performance.now() - t), "ms");
  t = performance.now();
  await Promise.all([wait(100), wait(100), wait(100)]);
  console.log("Promise.all: about", round(performance.now() - t), "ms");
})();
```

Output

```text
await one by one: about 300 ms
Promise.all: about 100 ms
```

**forEach doesn't wait for you.** An array's forEach method throws away the Promise each async callback returns. So right after forEach, nothing has finished. To go in order, await inside a `for … of` loop; to run them together, write `Promise.all(arr.map(…))`.

```js
const done = [];
[1, 2, 3].forEach(async (x) => {
  await new Promise((r) => setTimeout(r, 10));
  done.push(x);
});
console.log("right after forEach:", done);
setTimeout(() => console.log("30ms later:", done), 30);
```

Output

```text
right after forEach: []
30ms later: [ 1, 2, 3 ]
```

**A rejection nobody handles ends the process.** Since v15, Node turns an unhandled rejection into an uncaught exception and ends the process. The code below runs such a file as a child process (a separate Node started from this one) and reads what happened. The 10 ms timer never ran.

```js
import { spawnSync } from "node:child_process";
const child = `
Promise.reject(new Error("nobody handles this"));
setTimeout(() => console.log("never gets here"), 10);
`;
const r = spawnSync(process.execPath, ["-e", child], { encoding: "utf8" });
console.log("exit code:", r.status);
console.log("standard output:", JSON.stringify(r.stdout));
console.log("error line:", r.stderr.split("\n").find((line) => line.startsWith("Error")));
```

Output

```text
exit code: 1
standard output: ""
error line: Error: nobody handles this
```

- **An asynchronous throw inside the executor**: throwing directly in the executor turns into a rejection. But throwing inside a setTimeout callback within the executor becomes an exception unrelated to the Promise, and the Promise stays pending forever (checked on Node 26). When you wrap a callback API, call reject inside the callback, as the read function above does.

## Compared with

:::: compare
::: col
**Passing a callback**

You **give your function to someone else**: "call this when you're done". They decide when and how many times to call it. As steps pile up, callbacks go inside callbacks, and errors are checked by hand at each step.
:::
::: col
**Receiving a Promise**

You **receive a value**: "I'll let you know when the result is decided". The result is decided once, and reactions are always called later, once each. You continue with a chain or await, and catch errors in one place.
:::
::::

async/await is syntax built on top of Promises. One await line means the same as "attach a then to this Promise, and when it's fulfilled, run the rest of this function".

::: fold
**If you know Python**

The biggest difference from Python's asyncio is **when things start**.

```python
import asyncio, gc, warnings

async def main():
    print("main starts")
    await asyncio.sleep(0.01)
    return "AB"

coro = main()                      # nothing has run yet
print("right after the call:", type(coro).__name__)
print("result:", asyncio.run(coro))  # it runs only when the event loop drives it

async def f():
    print("f ran")
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    f()                            # thrown away without await → the body never runs
    gc.collect()
print("warning:", w[0].message)
```

Output

```text
right after the call: coroutine
main starts
result: AB
warning: coroutine 'f' was never awaited
```

In JavaScript, just calling the function runs its body right away.

```js
async function f() { console.log("f ran"); }
const r = f();                      // the body runs right away, no await needed
console.log("right after the call:", r);
```

Output

```text
f ran
right after the call: Promise { undefined }
```

- Calling `main()` in Python only makes a coroutine object; the body doesn't run at all. It runs only once handed to the event loop with `asyncio.run`, `await` or `create_task`; throw it away and the body never runs, and you just get a warning. A JavaScript async function runs up to its first await the moment you call it, and the work goes on even if you discard the returned Promise.
- In Python you must start the loop yourself before you can use await. In JavaScript the environment is already running the loop, and in ES modules you can even use await at the top level, outside any function.
- In both, await pauses only the function and the thread does other work. The `asyncio.gather` function corresponds to the `Promise.all` function.
:::

## Check yourself

::: check
In the first example, why is "2 right after calling main" printed before "4 a = A"? Explain it by where main pauses.

main pauses at the first await (on P1, still pending) and hands its result Promise p back to the caller. The caller runs its synchronous code to the end, and main resumes as a microtask only after P1 is fulfilled 10 ms later.
:::

::: check
Why does a function still pause once when it awaits something that already has a result, such as `await Promise.resolve("B")`?

Resuming is always deferred as a microtask, whether or not the result exists yet, so that the order of execution doesn't change from case to case.
:::

::: check
Without looking, wrap an error-first callback function `readCb(name, cb)` in a function `read(name)` that returns a Promise.

`const read = (name) => new Promise((res, rej) => readCb(name, (e, v) => (e ? rej(e) : res(v))));` Inside the callback, call reject if there's an error and resolve otherwise.
:::

::: check
Define `async function f() { console.log("f1"); await Promise.resolve(); console.log("f2"); }` and run `f(); console.log("after f");`. What is printed, in what order?

f1, after f, f2. f runs right away up to its first await and prints f1, then pauses at the await and returns to the caller. The caller prints after f and finishes, and then f resumes as a microtask and prints f2.
:::
