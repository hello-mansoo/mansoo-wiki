---
{
  "title": "Processes and threads",
  "summary": "A process is a running program with its own memory; a thread is a flow of execution that shares that memory."
}
---
## Why bother?

When one browser tab freezes, the other tabs keep working. Yet inside one program, a download runs while the screen keeps redrawing. How are those two different?

The first is about **keeping programs apart so they can't touch each other's memory**. The second is about **running several jobs at once while looking at the same memory**. The operating system gives you a unit for each: the process for the first, the thread for the second. Telling them apart explains why a thread's change is visible but a child process's isn't, and why threads get race conditions.

## Names first

- **Program**: an executable file on disk. It isn't running yet.
- **Process**: one running program. It has its own **address space**, the memory area holding its code, global variables, heap and stack, plus resources like open files. The operating system tells processes apart by a process ID (PID).
- **Thread**: a flow of execution that follows the code inside a process. Threads of the same process **share** code, global variables and heap; each has only its own stack and register values (such as where it is in the code).
- **Context switch**: the CPU saving the register values of the thread it was running and loading another thread's values to carry on with that one.
- **Inter-process communication (IPC)**: how processes that share no memory pass data, through channels like pipes, queues and sockets.
- **spawn and fork**: two ways (start methods) Python creates a child process. spawn starts a new Python that runs the file from the top; fork copies the parent's memory exactly as it is at that moment.

Think of a process as **a house** and threads as **the family living in it**. They share one fridge, so when someone takes the milk, everyone knows at once. You can't look into the neighbor's fridge; to share something you have to carry it over.

## Step by step

At the start there's one process with one global list (`box`), holding `["start"]`. Three things happen in turn: a thread adds an item to the list, and then two child processes (spawn, fork) each add an item to a list with the same name. Afterwards, what list does main see?

::: sketch
```json
{"caption": "One thread and two child processes (spawn, fork) each add one item to the list box", "kind": "frames", "width": 800, "height": 410, "frames": [{"title": "start", "add": [{"id": "mainreg", "type": "box", "x": 24, "y": 44, "w": 350, "h": 310}, {"id": "mainT", "type": "text", "x": 40, "y": 68, "label": "main process", "tone": "mute", "size": 19}, {"id": "memL", "type": "text", "x": 44, "y": 104, "label": "box in memory", "tone": "mute", "size": 18}, {"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['start']", "size": 20}, {"id": "tmain", "type": "circle", "x": 114, "y": 276, "r": 38, "label": "main", "size": 19}], "note": "There's one process (**main**) with one list (**box**) in its memory. Right now the only flow of execution is main's own thread.", "guess": {"ask": "A thread adds an item to box. Does main's box change?", "choices": ["it changes", "it stays"], "answer": ["it changes"]}}, {"title": "thread adds", "add": [{"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['start', 'thread']", "tone": "red", "size": 20}, {"id": "tthr", "type": "circle", "x": 274, "y": 276, "r": 38, "label": "thread", "tone": "red", "size": 18}, {"id": "tw", "type": "arrow", "x": 264, "y": 234, "x2": 234, "y2": 178, "tone": "red"}, {"id": "mr", "type": "arrow", "x": 124, "y": 234, "x2": 154, "y2": 178, "tone": "blue"}, {"id": "sees", "type": "text", "x": 24, "y": 384, "label": "main's box: ['start', 'thread']", "tone": "blue", "size": 20}], "note": "Inside main, start one more thread and have it add an item to box. A thread uses ==the same memory== as main, so main sees the very list the thread changed.", "guess": {"ask": "What does the spawn child's box start as?", "choices": ["['start']", "['start', 'thread']"], "answer": ["['start']"]}}, {"title": "spawn child starts", "remove": ["tw", "mr"], "add": [{"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['start', 'thread']", "size": 20}, {"id": "tthr", "type": "circle", "x": 274, "y": 276, "r": 38, "label": "thread", "tone": "gray", "size": 18}, {"id": "childreg", "type": "box", "x": 420, "y": 44, "w": 356, "h": 310}, {"id": "childT", "type": "text", "x": 436, "y": 68, "label": "spawn child process", "tone": "mute", "size": 19}, {"id": "cmemL", "type": "text", "x": 440, "y": 104, "label": "box in the child's memory", "tone": "mute", "size": 18}, {"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['start']", "tone": "red", "size": 20}, {"id": "how", "type": "text", "x": 440, "y": 206, "label": "runs the file again from the top", "tone": "red", "size": 19}, {"id": "sees", "type": "text", "x": 24, "y": 384, "label": "main's box: ['start', 'thread']", "size": 20}], "note": "Now start a child process with spawn. A new Python runs the file again from the top, so the child's box is **a brand-new list**. The thread's item isn't there."}, {"title": "spawn child adds", "remove": ["how"], "add": [{"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['start', 'spawn']", "tone": "red", "size": 20}, {"id": "tchild", "type": "circle", "x": 598, "y": 276, "r": 38, "label": "child", "tone": "red", "size": 19}, {"id": "cw", "type": "arrow", "x": 598, "y": 234, "x2": 598, "y2": 178, "tone": "red"}], "note": "The child adds an item to its own box. The child's memory is separate, so ==main's box is unchanged==.", "guess": {"ask": "What does the fork child's box start as?", "choices": ["['start']", "['start', 'thread']"], "answer": ["['start', 'thread']"]}}, {"title": "fork child starts", "remove": ["tchild", "cw"], "add": [{"id": "childT", "type": "text", "x": 436, "y": 68, "label": "fork child process", "tone": "mute", "size": 19}, {"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['start', 'thread']", "tone": "red", "size": 20}, {"id": "how", "type": "text", "x": 440, "y": 206, "label": "copies the parent's memory as is", "tone": "red", "size": 19}, {"id": "copy", "type": "arrow", "x": 356, "y": 145, "x2": 438, "y2": 145, "label": "copy", "size": 18, "tone": "red"}], "note": "Now fork. It makes the child by **copying** the parent's memory exactly as it is at that moment. So the child's box already holds the thread's item.", "guess": {"ask": "The fork child adds an item. Does main's box change?", "choices": ["it changes", "it stays"], "answer": ["it stays"]}}, {"title": "fork child adds", "remove": ["how", "copy"], "add": [{"id": "cmem", "type": "box", "x": 440, "y": 118, "w": 316, "h": 54, "label": "['start', 'thread', 'fork']", "tone": "red", "size": 20}, {"id": "tchild", "type": "circle", "x": 598, "y": 276, "r": 38, "label": "child", "tone": "red", "size": 19}, {"id": "cw", "type": "arrow", "x": 598, "y": 234, "x2": 598, "y2": 178, "tone": "red"}], "note": "The fork child adds an item to its copy. It's a copy, so ==main's box is unchanged again==."}, {"title": "summary", "remove": ["childreg", "childT", "cmemL", "cmem", "tchild", "cw"], "add": [{"id": "mem", "type": "box", "x": 44, "y": 118, "w": 310, "h": 54, "label": "['start', 'thread']", "tone": "blue", "size": 20}, {"id": "sum0", "type": "text", "x": 424, "y": 120, "label": "thread: edits the same box → visible", "tone": "blue", "size": 20}, {"id": "sum1", "type": "text", "x": 424, "y": 176, "label": "spawn: a brand-new box → not visible", "size": 20}, {"id": "sum2", "type": "text", "x": 424, "y": 232, "label": "fork: a copied box → not visible", "size": 20}, {"id": "sees", "type": "text", "x": 24, "y": 384, "label": "main's box: ['start', 'thread']", "tone": "blue", "size": 20}], "note": "Only the thread's change shows up in main. Processes have separate memory, so to get a value back you have to send it over **IPC**, such as a pipe or a queue."}]}
```
:::

The big box on the left is the main process; the one on the right is a child process. Red is what just changed, and the bottom line is the list main sees. The lists in the picture are what the code below actually printed.

```python
import os, threading, multiprocessing as mp

box = ["start"]                       # one global list

def work(tag, main_pid):
    box.append(tag)                  # add one item to the list with this name
    print(f"  {tag}: same process as main? {os.getpid() == main_pid}, box={box}")

if __name__ == "__main__":
    me = os.getpid()
    print(f"main: box={box}")

    t = threading.Thread(target=work, args=("thread", me))
    t.start(); t.join()
    print(f"main after the thread: box={box}")

    for method in ["spawn", "fork"]:            # two ways to start a child process
        p = mp.get_context(method).Process(target=work, args=(method, me))
        p.start(); p.join()
        print(f"main after the {method} child: box={box}")
```

Output

```text
main: box=['start']
  thread: same process as main? True, box=['start', 'thread']
main after the thread: box=['start', 'thread']
  spawn: same process as main? False, box=['start', 'spawn']
main after the spawn child: box=['start', 'thread']
  fork: same process as main? False, box=['start', 'thread', 'fork']
main after the fork child: box=['start', 'thread']
```

- **The thread** changes the very same list as main, so main sees it afterwards.
- **The spawn child** reads the file again from the top, so its list is built fresh from `["start"]`. The thread's item isn't there.
- **The fork child** copies the parent's memory at that moment, so it adds to a copy that already has the thread's item.
- Both children change **their own copy**, so nothing comes back to the parent.

## Why it works

1. Processes are kept apart for protection. If one process writes to a wrong address, other processes' memory must not break. So each gets its own address space.
2. The price: to share data, processes have to copy it over IPC, and creating and switching between them costs more.
3. Threads use the same address space, so they're cheap to create, and handing over a list needs no copying.
4. The price of that: no protection. If two threads change the same value at once, one can overwrite the other's result (a race condition).

## Where it breaks

- **The start method differs by operating system and version.** According to the Python docs, spawn has been the default on macOS since 3.8, and on POSIX systems like Linux the default changed from fork to forkserver in 3.14. The same code can give the child a different starting value.
- **spawn needs the `if __name__ == "__main__":` guard.** It stops the code that creates processes from running again when the child re-reads the file.
- **More threads aren't automatically faster.** In CPython, the GIL lets only one thread run Python code at any moment. Threads help with waiting (network, files); to split up computation, use processes.
- **If one thread kills the process**, the other threads in it end too. When you need isolation, split into processes.

## Compared with

:::: compare
::: col
**Process**

Separate memory. If one dies, the other lives on. Sharing data means copying it over IPC, and creating one is expensive.
:::
::: col
**Thread**

Shares one process's memory. Cheap to create and sees shared data directly. But changing the same value at once causes race conditions, so you need locks.
:::
::::

::: fold
**If you know JavaScript**

A Node.js Worker is, to the operating system, a thread inside the same process. But it doesn't share JavaScript objects. `postMessage` copies the object across, so the memory model is actually closer to a process.

```js
import { Worker } from "node:worker_threads";

const box = { items: ["start"] };
const w = new Worker(
  `const { parentPort } = require("node:worker_threads");
   parentPort.on("message", (b) => { b.items.push("worker"); parentPort.postMessage(b); });`,
  { eval: true });
w.on("message", (b) => {
  console.log("what the worker sent back:", b.items);
  console.log("main's box             :", box.items);
  w.terminate();
});
w.postMessage(box);                    // the object is copied across
```

Output

```text
what the worker sent back: [ 'start', 'worker' ]
main's box             : [ 'start' ]
```

To really share memory you have to pass a `SharedArrayBuffer`, and from then on race conditions can happen. Ordinary browser code runs on one main thread that takes turns through the event loop.
:::

## Check yourself

::: check
Why does main see the thread's item but not the child processes' items? Explain it in your own words.

The thread changes the same list in the same address space as main. A child process changes a copy (fork) or a brand-new list (spawn) in its own address space, so the parent's list stays as it was.
:::

::: check
Why is there no 'thread' in the spawn child's list?

spawn doesn't copy the parent's memory; a new Python runs the file from the top. The global line (`box = ["start"]`) runs again, and the code that starts the thread sits inside the `__main__` guard, so it doesn't run.
:::

::: check
To convert 100 images quickly in Python (heavy CPU work), would you use threads or processes? What about downloading 100 web pages?

Image conversion is computation, so use processes to get around the GIL. Downloading is mostly waiting on the network, and the GIL is released while waiting, so threads are fast enough.
:::
