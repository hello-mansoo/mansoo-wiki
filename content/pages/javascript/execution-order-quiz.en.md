---
{
  "title": "Execution-order quiz: setTimeout 0 vs Promise.then",
  "summary": "Predict print order with six rules about sync code, nextTick, microtasks and tasks, then check it with node."
}
---
## Why bother?

A function you asked setTimeout to call after 0 milliseconds, or a Promise's then callback: which runs first? It's an interview favorite, but in real work it's the skill of reading bugs like "I changed the value, so why does the next line still see the old one?" or "why doesn't my loading spinner show up?".

Memorized answers fail as soon as the question changes a little. Here you'll practice **following six rules by hand**, then checking the real output with node.

## Names first

- **Synchronous code**: lines that run right away, inside the task that's running now.
- **Task**: a piece of work the event loop takes out and runs, one at a time. setTimeout and setInterval callbacks, input/output (I/O) callbacks and Node's setImmediate callbacks go here.
- **Microtask**: then, catch and finally callbacks, the code after an await, and callbacks passed to the queueMicrotask function. Each time a task finishes, they all run until the queue is empty.
- **process.nextTick**: a separate queue that only Node has. In a CommonJS file, it runs when the current work finishes, **even before the microtasks**.
- **Executor**: the function you pass in a `new Promise(fn)` call. It runs synchronously the moment the Promise is made.

Think of **a bank counter**. The clerk finishes the current customer (synchronous code), handles every urgent note that customer left (microtasks), and only then calls the next ticket number (a task).

## Step by step

The prediction rules:

1. Run synchronous code from top to bottom, to the end. The executor of a new Promise is synchronous too.
2. An async function runs synchronously **up to its first await**. What comes after the await is a microtask.
3. A then callback joins the queue **when its Promise settles**. The next then in a chain joins only after the previous then finishes.
4. When the stack is empty, run the microtask queue **until it's empty**. In Node's CommonJS, the nextTick queue comes even before that.
5. Then take one task. When it's done, back to rule 4.
6. In Node, the order of setTimeout and setImmediate depends on **where they were called from** (see "Where it breaks" below).

A warm-up. Guess the print order first.

```js
console.log(1);
setTimeout(() => console.log(2), 0);
new Promise((resolve) => { console.log(3); resolve(); })
  .then(() => console.log(4));
console.log(5);
```

Output

```text
1
3
5
4
2
```

::: sketch
```json
{"caption":"How 1 3 5 4 2 gets printed: sync code, then microtasks, then tasks","kind":"frames","width":720,"height":420,"frames":[{"title":"just before","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"mute","label":"just before the start"},{"id":"box_stack","type":"box","x":24,"y":64,"w":200,"h":200},{"id":"head_stack","type":"text","x":38,"y":86,"size":18,"label":"call stack"},{"id":"box_micro","type":"box","x":252,"y":64,"w":216,"h":200},{"id":"head_micro","type":"text","x":266,"y":86,"size":18,"label":"microtask queue"},{"id":"box_tasks","type":"box","x":496,"y":64,"w":200,"h":200},{"id":"head_tasks","type":"text","x":510,"y":86,"size":18,"label":"task queue (timers)"},{"id":"s_script","type":"box","x":40,"y":208,"w":168,"h":40,"size":20,"tone":"red","fill":"hachure","label":"whole script"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"printed: (nothing yet)"}],"note":"The whole script is on the call stack as the first task. Both queues are empty. Yellow cells are work waiting in line; the red cell is what's running now."},{"title":"1, a timer","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(1); setTimeout(…, 0);"},{"id":"t_log2","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"tone":"yellow","fill":"solid","label":"log 2"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"rule 1: sync code runs top to bottom"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"printed: 1"}],"note":"1 is printed. setTimeout doesn't call its callback now; it hands it to a timer, and the callback (log 2) lines up in the ==task queue==.","guess":{"ask":"When will 3 be printed?","choices":["right now","after the script ends"],"answer":["right now"]}},{"title":"new Promise","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"new Promise((resolve) => { log(3); resolve(); }).then(…)"},{"id":"m_log4","type":"box","x":268,"y":112,"w":184,"h":40,"size":20,"tone":"yellow","fill":"solid","label":"log 4"},{"id":"t_log2","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"tone":"yellow","fill":"hachure","label":"log 2"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"rules 1, 3: executor is sync; then queues once resolved"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"printed: 1 3"}],"note":"The executor function passed to new Promise runs **synchronously, right there**, and prints 3. resolve() has already been called, so the then callback (log 4) goes straight into the ==microtask queue==."},{"title":"5, script ends","remove":["s_script"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(5);"},{"id":"empty","type":"text","x":74,"y":228,"size":18,"tone":"mute","label":"(empty)"},{"id":"m_log4","type":"box","x":268,"y":112,"w":184,"h":40,"size":20,"tone":"yellow","fill":"hachure","label":"log 4"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"rule 4: empty stack → microtasks first"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"printed: 1 3 5"}],"note":"5 is printed and the script ends, so the call stack is empty. Now the **microtask (4) goes before** the task (2).","guess":{"ask":"The stack is empty. What runs first?","choices":["log 2","log 4"],"answer":["log 4"]}},{"title":"microtask 4","remove":["empty","m_log4"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run microtask: log 4"},{"id":"s_log4","type":"box","x":40,"y":208,"w":168,"h":40,"size":20,"tone":"red","fill":"hachure","label":"log 4"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"rule 4: until the microtask queue is empty"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"printed: 1 3 5 4"}],"note":"The microtask log 4 runs and prints 4. The microtask queue is empty, so only now is it the task's turn.","guess":{"ask":"Which number is printed next?","choices":["2","nothing, it's done"],"answer":["2"]}},{"title":"task 2","remove":["s_log4","t_log2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run task: log 2"},{"id":"s_log2","type":"box","x":40,"y":208,"w":168,"h":40,"size":20,"tone":"red","fill":"hachure","label":"log 2"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"rule 5: then one task"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"printed: 1 3 5 4 2"}],"note":"The task log 2 runs and prints 2. The final output is ==1 3 5 4 2==. Running it with node 5 times as an ES module and 5 times as CommonJS gave the same every time."}]}
```
:::

Left is the call stack, middle the microtask queue, right the task queue. The top of a queue is its front, and a solid yellow cell is work that just joined the line. The blue line is the rule used in this step.

## Where it breaks

- **setTimeout 0 and setImmediate**: called from the main module, the Node docs say their order is **not guaranteed** (it depends on the process's performance). On this machine timeout came first all 20 times, but don't rely on it. Called inside an I/O callback, the check phase comes right after the poll phase, so **immediate is always first** (the third question below).
- **Browsers have no nextTick or setImmediate.** When solving the same puzzle for a browser, drop the Node parts of rules 4 and 6.
- **In an ES module, nextTick gets pushed back.** According to the Node docs, an ES module is evaluated while the microtask queue is already being processed, so microtasks run before nextTick. Here are the same three lines run as a .cjs file and as a .mjs file.

```js
const { writeFileSync } = require("node:fs");
const { execFileSync } = require("node:child_process");
const code = `Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("sync");`;
for (const ext of ["cjs", "mjs"]) {
  writeFileSync(`order.${ext}`, code);
  const out = execFileSync(process.execPath, [`order.${ext}`]).toString();
  console.log(ext + ":", out.trim().split("\n").join(" "));
}
```

Output

```text
cjs: sync nextTick promise
mjs: sync promise nextTick
```

- **One await costs less than it used to.** According to the V8 blog ("Faster async functions and promises", November 2018), awaiting a Promise used to take at least 3 microtasks and, after a change to the specification, takes 1. Answers in posts written before that may differ from what node prints today.

## Check yourself

```js
async function f() {
  console.log("f1");
  await null;
  console.log("f2");
}
console.log("s1");
f();
Promise.resolve().then(() => console.log("p1"));
console.log("s2");
```

::: check
What does the code above print, in order?

s1 f1 s2 f2 p1 (the same in all 20 runs with node). f runs synchronously up to its first await, so f1 comes before s2. The resumption after await null (f2) joined the queue before p1, so f2 comes first.
:::

```js
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("sync");
```

::: check
Run as a CommonJS file (.cjs), what's the print order? Which part isn't guaranteed?

sync nextTick promise timeout immediate (the same in all 20 runs). The first three are fixed by the rules, but from the main module the order of timeout and immediate isn't guaranteed by the Node docs. Run as .mjs, promise comes before nextTick.
:::

```js
const fs = require("node:fs");
fs.readFile(__filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
});
```

::: check
Inside an I/O callback, what's the order, and why is it always the same?

immediate timeout (all 20 runs). The readFile callback runs in the poll phase, and the loop passes the check phase (setImmediate) right after poll. Timers only run in the timers phase of the next turn.
:::

```js
async function returnsValue() { return 1; }
async function returnsPromise() { return Promise.resolve(1); }
returnsPromise().then(() => console.log("returned a promise"));
returnsValue().then(() => console.log("returned a value"));
Promise.resolve()
  .then(() => console.log("tick 1"))
  .then(() => console.log("tick 2"))
  .then(() => console.log("tick 3"));
```

::: check
"returned a promise" was called first. Where in the order does it print?

returned a value, tick 1, tick 2, returned a promise, tick 3 (checked with node). When an async function returns a Promise, the outer Promise can't fulfill right away. The specification's NewPromiseResolveThenableJob spends one microtask attaching a then to the inner Promise and another when that then runs: two extra microtasks. So it lands two places later than returning a plain value.
:::
