---
{
  "title": "The event loop: tasks and microtasks",
  "summary": "After each task finishes, the whole microtask queue is emptied before the next task starts."
}
---
## Why bother?

`setTimeout(f, 0)` means "call f after 0 milliseconds". So why does a Promise callback written after it run before f?

JavaScript in a browser runs on one worker (one thread). Click handling, timers, network responses and drawing the screen all have to share that single worker. If the worker stood still while waiting for a response, the screen would freeze too. So the "waiting" is handed to the browser or the operating system, and when it's done, **the follow-up work (a callback) is put in a line**, to be taken out and run one at a time whenever the worker is free. The rule for taking work out of the line is the event loop.

Once you know the rule, you can explain why `setTimeout(f, 0)` comes after Promises, and why one heavy loop freezes both clicks and the screen.

## Names first

- **Thread**: a worker that runs code one line at a time. JavaScript on a web page runs on one such worker (the main thread), so it does one thing at any moment.
- **Callback**: a function you hand over saying "call this later".
- **Call stack**: where the functions currently running are piled up. The specification calls it the execution context stack.
- **Task**: a piece of work the event loop takes out and runs, one at a time. Running the whole script, a timer callback, and handling an event such as a click are tasks. People often say macrotask, but the standard term is task.
- **Task queue**: the line where tasks wait. A queue is a line where whoever joined first leaves first (FIFO). Browsers keep several queues by source (timers, user input and so on), and the browser decides which one to take from.
- **Microtask**: Promise then callbacks, callbacks passed to the `queueMicrotask` function, and the code after an await go here. The JavaScript specification (ECMAScript) calls them Jobs.
- **Microtask checkpoint**: the step that takes microtasks out one by one until the queue is empty, **including any that join while it runs**.
- **Run-to-completion**: once a task or microtask starts, no other JavaScript cuts in; it runs to the end.
- **Event loop**: the rule repeated forever: "run one task → run every microtask → next task".

Picture a **shop with a single clerk**. The clerk serves one customer (a task) all the way through, then handles every "do this right after" note that customer left (microtasks), and only then calls the next customer. Even if notes produce more notes, the next customer waits until all of them are done.

## Where we start

```js
console.log("A");
setTimeout(() => {
  console.log("T1");
  Promise.resolve().then(() => console.log("T1-micro"));
}, 0);
setTimeout(() => console.log("T2"), 0);
Promise.resolve()
  .then(() => console.log("M1"))
  .then(() => console.log("M3"));
queueMicrotask(() => console.log("M2"));
console.log("B");
```

Here is the new syntax, unpacked.

- The call `console.log("A")` prints A on its own line.
- The form `() => { … }` is an arrow function: a short way to write a nameless function.
- The call `setTimeout(fn, 0)` sets a timer. It doesn't call fn now; it asks for fn to be run as a task once 0 milliseconds have passed.
- The call `Promise.resolve()` makes a Promise whose result is already settled (fulfilled). A Promise is an object that holds "a result that will be decided later" (more on the next page).
- The call `.then(fn)` registers "when this Promise's result is decided, call fn". then returns a new Promise, so you can chain `.then(…).then(…)`.
- The call `queueMicrotask(fn)` puts fn straight into the microtask queue.

Guess the printed order first. Then open the box to check.

::: fold
**Output (open it after you've guessed)**

```text
A
B
M1
M2
M3
T1
T1-micro
T2
```

On Node 26.3.0, three runs all gave this.
:::

Just before the start, the whole script sits on the stack as the first task, and both queues are empty.

| Call stack | Task queue | Microtask queue | Printed |
|---|---|---|---|
| whole script | empty | empty | nothing |

## Step by step

One rule. **Run one task to the end → when the stack is empty, empty the microtask queue completely → take the next task.** While any microtask remains, the next task doesn't start.

::: sketch
```json
{"caption":"The script, microtasks and tasks running in turn, printing A B M1 M2 M3 T1 T1-micro T2","kind":"frames","width":720,"height":420,"frames":[{"title":"just before","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"label":"just before the script runs"},{"id":"box_stack","type":"box","x":24,"y":64,"w":200,"h":238},{"id":"head_stack","type":"text","x":38,"y":86,"size":18,"label":"call stack"},{"id":"box_micro","type":"box","x":252,"y":64,"w":216,"h":238},{"id":"head_micro","type":"text","x":266,"y":86,"size":18,"label":"microtask queue"},{"id":"box_tasks","type":"box","x":496,"y":64,"w":200,"h":238},{"id":"head_tasks","type":"text","x":510,"y":86,"size":18,"label":"task queue (timers)"},{"id":"j_script","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"whole script","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: (nothing yet)"}],"note":"The whole script is on the call stack as the first task. Both queues are empty and nothing has been printed.","guess":{"ask":"When does a setTimeout(…, 0) callback run?","choices":["right there","later, as a task"],"answer":["later, as a task"]}},{"title":"A, two timers","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"A\"); setTimeout(…, 0) ×2"},{"id":"j_T1","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"label":"T1","tone":"yellow","fill":"solid"},{"id":"j_T2","type":"box","x":512,"y":162,"w":168,"h":40,"size":20,"label":"T2","tone":"yellow","fill":"solid"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A"}],"note":"A is printed. The two setTimeout calls don't call their callbacks; they **hand them to timers** (right column). When the time is up, T1 and T2 wait for their turn to run as tasks."},{"title":"then chain","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"Promise.resolve().then(M1).then(M3)"},{"id":"j_M1","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M1","tone":"yellow","fill":"solid"},{"id":"j_T1","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"label":"T1","tone":"yellow","fill":"hachure"},{"id":"j_T2","type":"box","x":512,"y":162,"w":168,"h":40,"size":20,"label":"T2","tone":"yellow","fill":"hachure"},{"id":"wait_M3","type":"text","x":252,"y":326,"size":18,"label":"waiting: M3 (queues after M1 ends)"}],"note":"Promise.resolve() is already fulfilled, so **M1 goes straight into the microtask queue**. M3 hangs on a promise that is only settled when M1 ends, so it isn't queued yet.","guess":{"ask":"When the script ends, what runs next?","choices":["T1","M1","M2"],"answer":["M1"]}},{"title":"script ends","remove":["j_script"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"queueMicrotask(M2); console.log(\"B\")"},{"id":"j_M1","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M1","tone":"yellow","fill":"hachure"},{"id":"j_M2","type":"box","x":276,"y":162,"w":168,"h":40,"size":20,"label":"M2","tone":"yellow","fill":"solid"},{"id":"empty_stack","type":"text","x":74,"y":266,"size":18,"label":"(empty)"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A B"}],"note":"M2 joins the back of the queue, B is printed, and the script ends: ==the call stack is empty==. Now the microtask queue is emptied before the next task (T1).","guess":{"ask":"After M1 ends, what is in the microtask queue?","choices":["[M2]","[M2, M3]","[M3, M2]"],"answer":["[M2, M3]"]}},{"title":"M1","remove":["empty_stack","wait_M3"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run microtask M1"},{"id":"j_M1","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"M1","tone":"red","fill":"hachure"},{"id":"j_M2","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M2","tone":"yellow","fill":"hachure"},{"id":"j_M3","type":"box","x":276,"y":162,"w":168,"h":40,"size":20,"label":"M3","tone":"yellow","fill":"solid"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A B M1"}],"note":"M1 goes on the stack and prints M1. When it ends, the promise its then returned is fulfilled, so **M3 joins the back of the queue**."},{"title":"M2","remove":["j_M1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run microtask M2"},{"id":"j_M2","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"M2","tone":"red","fill":"hachure"},{"id":"j_M3","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M3","tone":"yellow","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A B M1 M2"}],"note":"M2 runs. The queue lets out whoever joined first, so M2 comes before M3."},{"title":"M3","remove":["j_M2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run microtask M3"},{"id":"j_M3","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"M3","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A B M1 M2 M3"}],"note":"M3, which joined midway, runs too. The checkpoint keeps going ==until the queue is completely empty==. Only now is it a task's turn.","guess":{"ask":"While T1 runs, what joins a queue?","choices":["T1-micro","T2","nothing"],"answer":["T1-micro"]}},{"title":"T1","remove":["j_M3"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run task T1"},{"id":"j_T1","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"T1","tone":"red","fill":"hachure"},{"id":"j_T1-micro","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"T1-micro","tone":"yellow","fill":"solid"},{"id":"j_T2","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"label":"T2","tone":"yellow","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A B M1 M2 M3 T1"}],"note":"Task T1 runs. T1 makes a promise, so **T1-micro joins the microtask queue**. T2 is still waiting in the task queue.","guess":{"ask":"When T1 ends, what runs next?","choices":["T2","T1-micro"],"answer":["T1-micro"]}},{"title":"T1-micro","remove":["j_T1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run microtask T1-micro"},{"id":"j_T1-micro","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"T1-micro","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A B M1 M2 M3 T1 T1-micro"}],"note":"T1 is done and the stack is empty, so ==the microtask T1-micro== runs before T2. There is a checkpoint after every task."},{"title":"T2","remove":["j_T1-micro"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"run task T2"},{"id":"j_T2","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"T2","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"printed: A B M1 M2 M3 T1 T1-micro T2"}],"note":"The last task, T2, runs. Nothing is left, so the Node process exits. A browser would wait for the next event."}]}
```
:::

Red cells are running on the stack right now; yellow cells are waiting in a queue. A solid yellow cell has just joined. The top of a queue is its front. The printed line in the last frame matches the output in the folded box above.

## Why it works

1. **Why one thread**: the document structure behind the screen (the DOM) wasn't built for several threads changing it at once. Doing one thing at a time on one thread guarantees, without locks, that "nobody changes my objects while my function runs".
2. **Why callbacks wait in line**: if a callback cut in before the current code finished, that guarantee would break. So callbacks always wait in a queue and run when the stack is empty.
3. **Why a separate microtask queue**: code waiting on a Promise result wants to continue "right after the current work, before other events or a screen update". If it lined up behind the task queue, a click handler or a render could slip in between, and you might see a half-updated screen. So the HTML Standard runs a microtask checkpoint at the end of every task (§8.1.7.3).
4. **Why newcomers are emptied too**: in a then chain (M1 → M3), the next step is queued only when the previous one ends. To finish the whole chain before any other task, the checkpoint has to run "until empty".

```mermaid
flowchart LR
  T["take one task and run it"] --> E{"is the call stack empty"}
  E --> M["run microtasks until the queue is empty"]
  M --> R{"time to render (browser)"}
  R -->|"yes"| D["a rendering update joins as a task"]
  R -->|"no"| T
  D --> T
```

::: why
"Tasks one at a time, microtasks until empty": this one asymmetry sets the order. That's why a 0 ms timer (a task) can never overtake a Promise callback (a microtask) that's already queued.
:::

## Where it breaks

**Long synchronous code blocks everything.** Below, the 0 ms timer waited until a 200 ms loop was done. `Date.now()` returns the current time in milliseconds, and a `while (condition) {}` loop spins doing nothing while the condition is true.

```js
const start = Date.now();
setTimeout(() => {
  const waited = Date.now() - start;
  console.log("setTimeout 0 really waited >= 200ms:", waited >= 200);
}, 0);
while (Date.now() - start < 200) {}   // hold the call stack for 200ms
console.log("synchronous loop done");
```

Output

```text
synchronous loop done
setTimeout 0 really waited >= 200ms: true
```

**Microtasks can starve tasks.** If each microtask queues another, the timer doesn't run until that chain ends. Queue them forever and the page freezes for good.

```js
let n = 0;
setTimeout(() => console.log("timer ran; microtasks handled before it:", n), 0);
function again() { if (++n < 100000) queueMicrotask(again); }
queueMicrotask(again);
```

Output

```text
timer ran; microtasks handled before it: 100000
```

- **0 ms is not 0 ms**: the HTML Standard raises delays under 4 ms to 4 ms once setTimeout calls are nested more than 5 levels deep. Node also turns any delay below 1 into 1 ms.
- **Browser rendering**: under the current HTML Standard, when it's time to render, a "rendering update" is queued as a task. So nothing is drawn until a long task finishes, and microtasks always finish before rendering.
- **Who decides what**: the JavaScript specification only covers putting Promise jobs in a queue (HostEnqueuePromiseJob). Tasks and the loop itself are defined by the environment it runs in (the host: the HTML Standard in browsers, or Node). That's why Node has extra rules such as `process.nextTick` and `setImmediate`.

## Compared with

:::: compare
::: col
**Tasks (the shop's customers)**

Timer callbacks, click handling and the whole script go here. The loop takes **just one** per turn. When it ends, microtasks are handled before moving on.
:::
::: col
**Microtasks (notes a customer leaves)**

then callbacks, code after await, and queueMicrotask callbacks go here. Each time the stack is empty they **all** run, until the queue is empty. That's how they overtake timers registered earlier.
:::
::::

In everyday terms it's like an elevator. When the doors open on a floor (a task), everyone waiting on that floor (the microtasks) gets on, however long the line, and only then does it move to the next floor.

::: fold
**If you know Python**

Python's asyncio also runs an event loop on one thread, but it has just one queue of ready callbacks.

```python
import asyncio

async def main():
    loop = asyncio.get_running_loop()
    print("A")
    loop.call_later(0, lambda: print("T1 (call_later 0)"))
    loop.call_soon(lambda: print("S1 (call_soon)"))
    fut = loop.create_future()
    fut.add_done_callback(lambda f: print("F1 (future callback)"))
    loop.call_soon(lambda: print("S2 (call_soon)"))
    fut.set_result(None)            # the callback joins the BACK of the ready queue now
    print("B")
    await asyncio.sleep(0.01)

asyncio.run(main())
```

Output

```text
A
B
S1 (call_soon)
S2 (call_soon)
F1 (future callback)
T1 (call_later 0)
```

- When a Future finishes, its callback is put **at the back of the same FIFO queue**, the `call_soon` way. So S2, which lined up earlier, runs before F1. In JavaScript the Promise callback (the counterpart of F1) would be a microtask and would have gone first.
- Timers (`call_later`) are kept apart in time order and moved into the same queue when they're due.
- The event loop is an object you can see (`asyncio.run`, `get_running_loop`). JavaScript's loop is hidden inside the environment.
- Both run "one thing at a time, each callback to completion", so neither needs locks around shared objects.
:::

## Check yourself

::: check
In the first example, why is M2 printed before M3? Explain it in terms of "when each joined the queue".

M2 joined the queue directly while the script was running. M3 joined only after M1 ran and the promise before it was fulfilled. The queue lets out whoever joined first, so M2 goes first.
:::

::: check
Why does T1-micro, made inside T1, come before T2?

When one task (T1) ends and the stack is empty, a microtask checkpoint runs before the next task (T2).
:::

::: check
Without looking, draw three boxes, "stack / microtask queue / task queue", and predict the printed order of `setTimeout(a); queueMicrotask(b); Promise.resolve().then(c); console.log("d")` (a, b and c are functions that print their own names).

d (synchronous code) → b → c (microtasks, in the order they joined) → a (a task). The answer is d b c a.
:::

::: check
If a button's click handler runs a loop adding up the numbers from 0 to a billion, why does the screen stop updating meanwhile?

The stack isn't empty until the click-handling task ends, and the rendering update is itself a task waiting in a queue, so it can only run after that.
:::
