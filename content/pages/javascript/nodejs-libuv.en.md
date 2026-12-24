---
{
  "title": "Node.js and libuv: the event loop and the thread pool",
  "summary": "JavaScript runs on one thread; the waiting is handed to the operating system and to libuv's thread pool."
}
---
## Why bother?

A Node server runs JavaScript on a single thread, yet it takes thousands of requests at once. How? And when password-hashing requests pile up, unrelated file reads slow down too. Why that?

Because each kind of work has a different answer to **who waits for it and who does it**. Know that layout and you can tell what blocks the event loop and what blocks the thread pool.

## Names first

- **Node.js**: a runtime that runs JavaScript outside the browser.
- **libuv**: the C library Node uses. It gives the event loop, asynchronous input/output (I/O), timers and a thread pool the same shape on every operating system.
- **Non-blocking I/O**: handing a network socket to the operating system with "tell me when it's ready". Linux uses a mechanism called epoll, macOS one called kqueue. The libuv docs say network I/O is always done on the single loop thread.
- **Thread pool**: a group of worker threads that take on work the operating system has no "tell me" mechanism for, and sit through it. Four by default, changed with the UV_THREADPOOL_SIZE environment variable (libuv's maximum is 1024). The Node docs list the asynchronous functions of the fs module, asynchronous crypto such as crypto.pbkdf2, dns.lookup and zlib as running there.
- **Phase**: a section of one turn of the event loop: timers (setTimeout callbacks), pending callbacks, poll (I/O callbacks), check (setImmediate callbacks) and close callbacks. Each phase has its own line of callbacks.
- **nextTick queue**: the line of callbacks added with the process.nextTick function. Whatever the phase, it is emptied right after the current callback ends, and then the Promise microtasks are emptied.

Picture Node as a restaurant with **one waiter and four kitchen helpers**. The waiter (the JS thread) only takes orders and hands slow cooking (file reads, hashing) to the helpers (the thread pool). The table buzzers (the network) are collected by the buzzer system (the operating system), which tells the waiter who called.

## Step by step

We read one file, and inside the read callback we schedule four things. The fs.readFile function hands the read to the thread pool and calls the callback in the poll phase once it is done. The setTimeout function queues its callback for the timers phase, and the setImmediate function for the check phase.

```js
const fs = require("node:fs");
console.log("main: script start");
fs.readFile(__filename, () => {
  console.log("poll: file read callback");
  setTimeout(() => console.log("timers: setTimeout"), 0);
  setImmediate(() => console.log("check: setImmediate"));
  Promise.resolve().then(() => console.log("microtask: Promise"));
  process.nextTick(() => console.log("nextTick"));
});
console.log("main: script end");
```

Output (the same in all 5 runs)

```text
main: script start
main: script end
poll: file read callback
nextTick
microtask: Promise
check: setImmediate
timers: setTimeout
```

::: sketch
```json
{"caption":"A file read going through the thread pool, its callback in the poll phase, and the work it schedules phase by phase","kind":"frames","width":800,"height":540,"frames":[{"title":"script runs","add":[{"id":"h_loop","type":"text","x":44,"y":38,"size":18,"tone":"mute","label":"event loop phases"},{"id":"ph0","type":"box","x":44,"y":64,"w":186,"h":40,"size":19,"label":"timers"},{"id":"ph1","type":"box","x":44,"y":114,"w":186,"h":40,"size":19,"label":"pending callbacks"},{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll"},{"id":"ph3","type":"box","x":44,"y":214,"w":186,"h":40,"size":19,"label":"check"},{"id":"ph4","type":"box","x":44,"y":264,"w":186,"h":40,"size":19,"label":"close callbacks"},{"id":"back1","type":"line","x":44,"y":284,"x2":28,"y2":284,"tone":"gray"},{"id":"back2","type":"line","x":28,"y":284,"x2":28,"y2":84,"tone":"gray"},{"id":"back3","type":"arrow","x":28,"y":84,"x2":44,"y2":84,"tone":"gray"},{"id":"h_js","type":"text","x":420,"y":38,"size":18,"tone":"mute","label":"JS thread (now)"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"main script","tone":"red","fill":"hachure"},{"id":"h_tick","type":"text","x":420,"y":152,"size":18,"tone":"mute","label":"nextTick queue"},{"id":"tick","type":"box","x":420,"y":168,"w":180,"h":40,"size":18,"label":"(empty)","tone":"gray"},{"id":"h_micro","type":"text","x":420,"y":238,"size":18,"tone":"mute","label":"microtask queue"},{"id":"micro","type":"box","x":420,"y":254,"w":180,"h":40,"size":18,"label":"(empty)","tone":"gray"},{"id":"h_pool","type":"text","x":624,"y":38,"size":18,"tone":"mute","label":"thread pool (4)"},{"id":"th0","type":"box","x":624,"y":64,"w":152,"h":40,"size":18,"label":"reading file","tone":"yellow","fill":"solid"},{"id":"th1","type":"box","x":624,"y":114,"w":152,"h":40,"size":18,"label":"idle","tone":"gray"},{"id":"th2","type":"box","x":624,"y":164,"w":152,"h":40,"size":18,"label":"idle","tone":"gray"},{"id":"th3","type":"box","x":624,"y":214,"w":152,"h":40,"size":18,"label":"idle","tone":"gray"},{"id":"h_out","type":"text","x":44,"y":340,"size":18,"tone":"mute","label":"printed"},{"id":"o0","type":"text","x":44,"y":368,"size":18,"tone":"red","label":"main: script start"}],"note":"The main script runs on the JS thread and prints \"main: script start\". The fs.readFile function hands the read to the **thread pool** and returns at once."},{"title":"script ends","add":[{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll","tone":"yellow","fill":"hachure"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"(empty)","tone":"gray"},{"id":"o0","type":"text","x":44,"y":368,"size":18,"label":"main: script start"},{"id":"o1","type":"text","x":44,"y":392,"size":18,"tone":"red","label":"main: script end"}],"note":"It prints \"main: script end\" and the script ends. With the JS thread free, the event loop starts turning and, having nothing to do, ==waits in the poll phase==.","guess":{"ask":"When the read is done, in which phase does its callback run?","choices":["timers","poll","check"],"answer":["poll"]}},{"title":"poll: read callback","add":[{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll","tone":"red","fill":"hachure"},{"id":"w_timers","type":"box","x":242,"y":64,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"setTimeout"},{"id":"w_check","type":"box","x":242,"y":214,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"setImmediate"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"read callback","tone":"red","fill":"hachure"},{"id":"tick","type":"box","x":420,"y":168,"w":180,"h":40,"size":18,"label":"nextTick cb","tone":"yellow","fill":"solid"},{"id":"micro","type":"box","x":420,"y":254,"w":180,"h":40,"size":18,"label":"Promise cb","tone":"yellow","fill":"solid"},{"id":"th0","type":"box","x":624,"y":64,"w":152,"h":40,"size":18,"label":"idle","tone":"gray"},{"id":"o1","type":"text","x":44,"y":392,"size":18,"label":"main: script end"},{"id":"o2","type":"text","x":44,"y":416,"size":18,"tone":"red","label":"poll: file read callback"}],"note":"When a thread finishes the read, the poll phase calls the **read callback** (\"poll: file read callback\"). It schedules four things: setTimeout goes to timers, setImmediate to check, the Promise to the microtask queue, nextTick to the nextTick queue.","guess":{"ask":"When the callback ends, which line prints next?","choices":["nextTick","Promise","setImmediate","setTimeout"],"answer":["nextTick"]}},{"title":"nextTick","add":[{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"nextTick cb","tone":"red","fill":"hachure"},{"id":"tick","type":"box","x":420,"y":168,"w":180,"h":40,"size":18,"label":"(empty)","tone":"gray"},{"id":"o2","type":"text","x":44,"y":416,"size":18,"label":"poll: file read callback"},{"id":"o3","type":"text","x":44,"y":440,"size":18,"tone":"red","label":"nextTick"}],"note":"As soon as the callback ends, whatever the phase, the ==nextTick queue== is emptied first (\"nextTick\")."},{"title":"microtask","add":[{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"Promise cb","tone":"red","fill":"hachure"},{"id":"micro","type":"box","x":420,"y":254,"w":180,"h":40,"size":18,"label":"(empty)","tone":"gray"},{"id":"o3","type":"text","x":44,"y":440,"size":18,"label":"nextTick"},{"id":"o4","type":"text","x":44,"y":464,"size":18,"tone":"red","label":"microtask: Promise"}],"note":"Then the microtask queue is emptied (\"microtask: Promise\"). Only when both queues are empty does the loop move on.","guess":{"ask":"With both queues empty, which phase is next?","choices":["check","timers"],"answer":["check"]}},{"title":"check","remove":["w_check"],"add":[{"id":"ph3","type":"box","x":44,"y":214,"w":186,"h":40,"size":19,"label":"check","tone":"red","fill":"hachure"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"setImmediate cb","tone":"red","fill":"hachure"},{"id":"o4","type":"text","x":44,"y":464,"size":18,"label":"microtask: Promise"},{"id":"o5","type":"text","x":44,"y":488,"size":18,"tone":"red","label":"check: setImmediate"}],"note":"After poll comes the check phase. The **setImmediate callback** runs (\"check: setImmediate\"). Scheduled inside an I/O callback, it always beats the timer."},{"title":"timers","remove":["w_timers"],"add":[{"id":"ph0","type":"box","x":44,"y":64,"w":186,"h":40,"size":19,"label":"timers","tone":"red","fill":"hachure"},{"id":"ph3","type":"box","x":44,"y":214,"w":186,"h":40,"size":19,"label":"check"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"setTimeout cb","tone":"red","fill":"hachure"},{"id":"o5","type":"text","x":44,"y":488,"size":18,"label":"check: setImmediate"},{"id":"o6","type":"text","x":44,"y":512,"size":18,"tone":"red","label":"timers: setTimeout"}],"note":"Past close callbacks, the timers phase runs the 0 ms timer (\"timers: setTimeout\").","guess":{"ask":"Is there anything left for the loop to do?","choices":["yes","no"],"answer":["no"]}},{"title":"done","add":[{"id":"ph0","type":"box","x":44,"y":64,"w":186,"h":40,"size":19,"label":"timers"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"(empty)","tone":"gray"},{"id":"o6","type":"text","x":44,"y":512,"size":18,"label":"timers: setTimeout"}],"note":"No timers, no file being read, no open sockets. With nothing left to do, the Node process exits. The 7 printed lines match the output above."}]}
```
:::

On the left are the loop's phases (top to bottom, then back to the top), in the middle the JS thread and two queues, on the right the thread pool. Red is what's running now; yellow is work that is waiting.

## Why it works

1. **The network needs no extra threads.** The operating system says "data arrived on this socket", so one loop thread can wait on thousands of sockets at once.
2. **Files go to the thread pool.** The libuv docs say there is no reliable asynchronous file I/O across platforms, so it calls the blocking file functions on other threads. CPU-heavy crypto goes to the pool for the same reason.
3. **setImmediate comes first.** The read callback runs in the poll phase, and the loop goes from poll to check and only later to timers. The Node docs also say that when both are scheduled inside an I/O callback, setImmediate always runs first. Since Node 20 (libuv 1.45), timers run after poll in each turn.
4. **nextTick is not a phase.** The Node docs say the nextTick queue is processed after the current operation completes, regardless of the phase. So it runs before the loop moves on.

## Where it breaks

**When the thread pool is full, unrelated work waits.** The code below runs the same file twice more, changing only the pool size. It hands over a heavy hash (pbkdf2) first and a file read second.

```js
const { execFileSync } = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");

if (process.env.ROLE === "child") {
  const done = [];
  crypto.pbkdf2("pw", "salt", 1000000, 32, "sha256", () => done.push("hash"));
  fs.readFile(__filename, () => done.push("file read"));
  process.on("exit", () => console.log(`${process.env.UV_THREADPOOL_SIZE} thread(s): ${done.join(" → ")}`));
} else {
  for (const n of ["1", "4"]) {
    const env = { ...process.env, ROLE: "child", UV_THREADPOOL_SIZE: n };
    process.stdout.write(execFileSync(process.execPath, [__filename], { env }));
  }
}
```

Output

```text
1 thread(s): hash → file read
4 thread(s): file read → hash
```

- With one thread, the file read waits in line until the hash is done. If hash requests take all four threads, the same thing happens with the default settings. The Node docs say changing the size from inside the process through the process.env object is not guaranteed to work, so set the environment variable at startup.
- **Work that blocks the JS thread**: the fs.readFileSync function, a big JSON.parse call and heavy loops run on the JS thread, not in the pool. Every request stops meanwhile.
- **nextTick starvation**: calling nextTick again and again from nextTick callbacks keeps the loop from reaching the poll phase (Node docs). The setImmediate function is usually the safer choice.

::: fold
**If you know Python**

asyncio also waits on sockets through operating-system notifications and hands blocking work to a thread pool with the asyncio.to_thread function (3.9+). The difference: Node sends fs work to the pool **by itself**, while Python's file functions block, so you hand them over yourself.

```python
import asyncio, time

def blocking_read(i):
    time.sleep(0.1)          # blocks the thread, like a file read
    return i

async def main():
    t = time.perf_counter()
    await asyncio.gather(*(asyncio.to_thread(blocking_read, i) for i in range(8)))
    print("8 via to_thread, under 0.4 s:", time.perf_counter() - t < 0.4)
    t = time.perf_counter()
    for i in range(8):
        blocking_read(i)     # called on the loop thread: one at a time
    print("8 directly on the loop, 0.8 s or more:", time.perf_counter() - t >= 0.8)

asyncio.run(main())
```

Output

```text
8 via to_thread, under 0.4 s: True
8 directly on the loop, 0.8 s or more: True
```
:::

## Check yourself

::: check
With only one JS thread, how can Node wait on 1,000 HTTP requests at once?

Sockets are waited on through operating-system notifications (epoll, kqueue), not threads. The loop thread only runs the callbacks of sockets that are ready, in the poll phase.
:::

::: check
On a server flooded with pbkdf2 requests, why does the fs.readFile function slow down? Explain it with the thread-pool column of the picture.

Both use the same thread pool of size 4. When hashes hold all four threads, the file read waits its turn in the pool's line.
:::

::: check
Rebuild it without looking: draw the five phases, the nextTick queue and the microtask queue, and predict the order in which the four things scheduled inside the read callback print.

nextTick → Promise (right after the callback ends) → setImmediate (check comes after poll) → setTimeout (timers come after close).
:::
