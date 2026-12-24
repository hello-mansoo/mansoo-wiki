---
{
  "title": "Race conditions and locks (mutex)",
  "summary": "When two threads read and change the same value at once, one result can vanish. A lock lets only one in at a time."
}
---
## Why bother?

One concert seat is left, and two people press "book" at the same moment. What happens? Both requests can read "1 seat left" and both can succeed. Or a view counter is bumped by 1 from two places and ends up at 1 instead of 2.

Both have the same cause. **Reading a value, changing it and writing it back** overlapped, and one side's result vanished. Bugs like this only show up when the timing lines up just so. That's why tests pass and the live service fails now and then. A lock stops the overlap, so **the result is the same no matter who runs first**.

## Names first

- **Thread**: one line of execution inside a program. Threads of the same program share memory.
- **Shared resource**: a value several threads read and write. Here the shared resource is the global variable (`counter`).
- **Read-modify-write**: three actions: read a value, compute, write it back. Even the single line `counter += 1` splits into these three inside.
- **Interleaving**: the order in which two threads' actions take turns. The operating system decides when to switch threads, so it can differ from run to run.
- **Race condition**: when the result depends on the interleaving, that is, on who happens to run first.
- **Lost update**: one thread's write is overwritten by another that didn't know about it, and disappears.
- **Critical section**: the stretch of code that reads and writes the shared resource. Only one thread at a time should be inside.
- **Atomic**: an action that, as other threads see it, happens all at once with no in-between state.
- **Lock, or mutex (mutual exclusion)**: a device that lets only one thread into the critical section. Only the thread that succeeds in taking it (acquire) goes in; others wait until it is let go (release).

Think of **a restroom with only one key**. Whoever has the key goes in, and everyone else waits at the door. The next person can enter only after the key comes back.

## Where we start

Shared memory holds a value (`counter = 0`). Threads A and B each want to add 1 to counter. Each thread holds what it read in its own variable (v) for a moment. In a real CPU, a small storage slot called a register plays that role.

| counter (shared) | lock | A's v | B's v |
|---|---|---|---|
| 0 | free | – | – |

Two threads each add 1, so the end result should be 2. Will it?

## Step by step

There are two rules.

1. **The operating system can switch threads between any two actions.** Between a read and a write is no exception.
2. **With a lock, any other thread that tries to take the same lock stops and waits until the holder lets go.**

First, with no lock.

::: sketch
```json
{"caption": "Two threads add 1 to counter with no lock: A's +1 is lost", "kind": "frames", "width": 760, "height": 382, "frames": [{"title": "start", "add": [{"id": "hA", "type": "text", "x": 24, "y": 36, "label": "thread A", "tone": "mute", "size": 18}, {"id": "hC", "type": "text", "x": 318, "y": 36, "label": "counter (shared)", "tone": "mute", "size": 18}, {"id": "hB", "type": "text", "x": 530, "y": 36, "label": "thread B", "tone": "mute", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 85, "label": "start", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 318, "y": 64, "w": 104, "h": 42, "label": "0", "size": 20}], "note": "The shared counter is 0. Threads A and B each want to add 1. Each one holds what it read in its own variable **v** for a moment, then writes v + 1."}, {"title": "A reads", "add": [{"id": "r0", "type": "box", "x": 24, "y": 120, "w": 256, "h": 42, "label": "read: v = 0", "tone": "red", "size": 19}, {"id": "c1", "type": "box", "x": 318, "y": 120, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "a0", "type": "arrow", "x": 314, "y": 141, "x2": 284, "y2": 141, "tone": "red"}], "note": "A reads counter and holds **v = 0**. But before A writes, the operating system hands the turn to B.", "guess": {"ask": "If B reads counter before A writes, what is B's v?", "choices": ["0", "1"], "answer": ["0"]}}, {"title": "B reads", "add": [{"id": "r0", "type": "box", "x": 24, "y": 120, "w": 256, "h": 42, "label": "read: v = 0", "size": 19}, {"id": "a0", "type": "arrow", "x": 314, "y": 141, "x2": 284, "y2": 141}, {"id": "r1", "type": "box", "x": 460, "y": 176, "w": 276, "h": 42, "label": "read: v = 0", "tone": "red", "size": 19}, {"id": "c2", "type": "box", "x": 318, "y": 176, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "a1", "type": "arrow", "x": 426, "y": 197, "x2": 456, "y2": 197, "tone": "red"}], "note": "A hasn't written yet, so B also reads **0**. Now both threads hold the same 0.", "guess": {"ask": "A writes v + 1. What is counter now?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "A writes", "add": [{"id": "r1", "type": "box", "x": 460, "y": 176, "w": 276, "h": 42, "label": "read: v = 0", "size": 19}, {"id": "a1", "type": "arrow", "x": 426, "y": 197, "x2": 456, "y2": 197}, {"id": "r2", "type": "box", "x": 24, "y": 232, "w": 256, "h": 42, "label": "write v + 1 = 1", "tone": "red", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 232, "w": 104, "h": 42, "label": "1", "tone": "red", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 253, "x2": 314, "y2": 253, "tone": "red"}], "note": "A writes 0 + 1 = **1**. The counter is 1. B doesn't know.", "guess": {"ask": "Now B writes its own v + 1. What is counter?", "choices": ["1", "2"], "answer": ["1"]}}, {"title": "B writes", "add": [{"id": "r2", "type": "box", "x": 24, "y": 232, "w": 256, "h": 42, "label": "write v + 1 = 1", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 232, "w": 104, "h": 42, "label": "1", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 253, "x2": 314, "y2": 253}, {"id": "r3", "type": "box", "x": 460, "y": 288, "w": 276, "h": 42, "label": "write v + 1 = 1", "tone": "red", "size": 19}, {"id": "c4", "type": "box", "x": 318, "y": 288, "w": 104, "h": 42, "label": "1", "tone": "red", "size": 20}, {"id": "a3", "type": "arrow", "x": 456, "y": 309, "x2": 426, "y2": 309, "tone": "red"}, {"id": "verdict", "type": "text", "x": 24, "y": 354, "label": "Expected 2, got 1: A's +1 is gone (lost update)", "tone": "red", "size": 20}], "note": "B adds 1 to the 0 it was holding and writes **1**, right over A's 1. Two additions, result 1: ==A's +1 is lost==."}]}
```
:::

Lower rows happened later. The middle cell is counter after that event, and the arrows show which way the value moved: from counter to a thread is a read, from a thread to counter is a write. Red is what just happened.

Now the same work wrapped in a lock.

::: sketch
```json
{"caption": "The same work wrapped in a lock: B waits until A lets go", "kind": "frames", "width": 760, "height": 502, "frames": [{"title": "start", "add": [{"id": "hA", "type": "text", "x": 24, "y": 100, "label": "thread A", "tone": "mute", "size": 18}, {"id": "hC", "type": "text", "x": 318, "y": 100, "label": "counter (shared)", "tone": "mute", "size": 18}, {"id": "hB", "type": "text", "x": 530, "y": 100, "label": "thread B", "tone": "mute", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 149, "label": "start", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 318, "y": 128, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "lock: free", "size": 19}], "note": "This time one **lock** wraps everything from read to write. Only one thread can hold the lock at a time. Right now nobody holds it."}, {"title": "A locks, reads", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "lock: held by A", "tone": "blue", "size": 19}, {"id": "r0", "type": "box", "x": 24, "y": 184, "w": 256, "h": 42, "label": "lock + read: v = 0", "tone": "red", "size": 19}, {"id": "c1", "type": "box", "x": 318, "y": 184, "w": 104, "h": 42, "label": "0", "size": 20}, {"id": "a0", "type": "arrow", "x": 314, "y": 205, "x2": 284, "y2": 205, "tone": "red"}], "note": "A takes the lock, reads counter and holds **v = 0**. The lock is A's now.", "guess": {"ask": "What happens if B tries to take the lock now?", "choices": ["gets it at once", "waits"], "answer": ["waits"]}}, {"title": "B waits", "add": [{"id": "r0", "type": "box", "x": 24, "y": 184, "w": 256, "h": 42, "label": "lock + read: v = 0", "size": 19}, {"id": "a0", "type": "arrow", "x": 314, "y": 205, "x2": 284, "y2": 205}, {"id": "r1", "type": "box", "x": 460, "y": 240, "w": 276, "h": 42, "label": "try lock → wait", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "c2", "type": "box", "x": 318, "y": 240, "w": 104, "h": 42, "label": "0", "size": 20}], "note": "B tries to take the lock too, but A has it. So B ==waits without even reading==. This is where it parts from the first picture."}, {"title": "A writes, unlocks", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "lock: free", "size": 19}, {"id": "r2", "type": "box", "x": 24, "y": 296, "w": 256, "h": 42, "label": "write 1 + unlock", "tone": "red", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 296, "w": 104, "h": 42, "label": "1", "tone": "red", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 317, "x2": 314, "y2": 317, "tone": "red"}], "note": "A writes **1** and lets go of the lock. Now the waiting B can take it.", "guess": {"ask": "B takes the lock and reads counter. What is v?", "choices": ["0", "1"], "answer": ["1"]}}, {"title": "B locks, reads", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "lock: held by B", "tone": "blue", "size": 19}, {"id": "r1", "type": "box", "x": 460, "y": 240, "w": 276, "h": 42, "label": "try lock → wait", "size": 19}, {"id": "r2", "type": "box", "x": 24, "y": 296, "w": 256, "h": 42, "label": "write 1 + unlock", "size": 19}, {"id": "c3", "type": "box", "x": 318, "y": 296, "w": 104, "h": 42, "label": "1", "size": 20}, {"id": "a2", "type": "arrow", "x": 284, "y": 317, "x2": 314, "y2": 317}, {"id": "r3", "type": "box", "x": 460, "y": 352, "w": 276, "h": 42, "label": "lock + read: v = 1", "tone": "red", "size": 19}, {"id": "c4", "type": "box", "x": 318, "y": 352, "w": 104, "h": 42, "label": "1", "size": 20}, {"id": "a3", "type": "arrow", "x": 426, "y": 373, "x2": 456, "y2": 373, "tone": "red"}], "note": "B takes the lock and reads, and sees A's **1**. B only got in after A's write was finished.", "guess": {"ask": "B writes v + 1. What is the final counter?", "choices": ["1", "2"], "answer": ["2"]}}, {"title": "B writes, unlocks", "add": [{"id": "lock", "type": "box", "x": 240, "y": 16, "w": 280, "h": 44, "label": "lock: free", "size": 19}, {"id": "r3", "type": "box", "x": 460, "y": 352, "w": 276, "h": 42, "label": "lock + read: v = 1", "size": 19}, {"id": "a3", "type": "arrow", "x": 426, "y": 373, "x2": 456, "y2": 373}, {"id": "r4", "type": "box", "x": 460, "y": 408, "w": 276, "h": 42, "label": "write 2 + unlock", "tone": "red", "size": 19}, {"id": "c5", "type": "box", "x": 318, "y": 408, "w": 104, "h": 42, "label": "2", "tone": "red", "size": 20}, {"id": "a4", "type": "arrow", "x": 456, "y": 429, "x2": 426, "y2": 429, "tone": "red"}, {"id": "verdict", "type": "text", "x": 24, "y": 474, "label": "Expected 2, got 2: read-to-write became one piece", "tone": "blue", "size": 20}], "note": "B writes 1 + 1 = **2** and lets go. 2, as expected. With the lock, the two threads' read-to-write steps never mixed."}]}
```
:::

The box at the top shows who holds the lock right now. A yellow cell is a thread waiting for the lock.

We ran both pictures with real threads. To force the unlucky order on purpose, B starts 0.05 seconds late, and each thread rests 0.1 seconds between its read and its write (the `time.sleep` function). While one rests, the operating system runs the other.

```python
import threading, time

counter = 0
log = []
lock = threading.Lock()

def work(name, wait_first, use_lock):
    global counter
    time.sleep(wait_first)                # B starts 0.05 s late
    if use_lock and not lock.acquire(blocking=False):
        log.append(f"{name} waits")       # the lock is taken: note it
        lock.acquire()                    # then stop and wait until it's free
    v = counter                           # read
    log.append(f"{name} reads {v}")
    time.sleep(0.1)                       # widen the gap between read and write on purpose
    counter = v + 1                       # change and write
    log.append(f"{name} writes {v + 1}")
    if use_lock:
        lock.release()

for use_lock in (False, True):
    counter = 0
    log.clear()
    a = threading.Thread(target=work, args=("A", 0, use_lock))
    b = threading.Thread(target=work, args=("B", 0.05, use_lock))
    a.start(); b.start(); a.join(); b.join()
    print("lock   " if use_lock else "no lock", "| final", counter, "|", " → ".join(log))
```

Output

```text
no lock | final 1 | A reads 0 → B reads 0 → A writes 1 → B writes 1
lock    | final 2 | A reads 0 → B waits → A writes 1 → B reads 1 → B writes 2
```

The events come in exactly the order of the two pictures. In fact the pictures were drawn from the log this code really wrote. In everyday code you take and release a lock with the single line `with lock:`. Here we call the `acquire` method directly so we can log the moment of waiting.

## Why it works

1. Even the one line `counter += 1` is several actions to the machine: read, add, write.
2. The operating system can switch threads between any two actions. So an order where both threads read before either writes is possible.
3. In that order, the second write overwrites the first without knowing about it.
4. A lock guarantees that "between the read and the write, no other thread using the same lock can come in". Then only two orders are possible, "all of A, then all of B" or "all of B, then all of A", and both give 2.

::: why
A lock doesn't stop things from "running at the same time"; it stops critical sections from mixing. So every piece of code that touches the value must take **the same lock**. One place that writes without it brings the mixing back.
:::

## Where it breaks

Two threads each added 1 a million times, one version without a lock and one taking the lock every time.

```python
import dis, sys, threading

counter = 0
lock = threading.Lock()
N = 1_000_000

def plain():
    global counter
    for _ in range(N):
        counter += 1

def locked():
    global counter
    for _ in range(N):
        with lock:
            counter += 1

def inc():
    global counter
    counter += 1

print("Python", sys.version.split()[0])
print([i.opname for i in dis.get_instructions(inc)][:4])
for f in (plain, locked):
    counter = 0
    ts = [threading.Thread(target=f) for _ in range(2)]
    for t in ts: t.start()
    for t in ts: t.join()
    print(f"{f.__name__}: expected {2 * N:,} / all counted? {counter == 2 * N}")
```

Output

```text
Python 3.9.6
['LOAD_GLOBAL', 'LOAD_CONST', 'INPLACE_ADD', 'STORE_GLOBAL']
plain: expected 2,000,000 / all counted? False
locked: expected 2,000,000 / all counted? True
```

In one run, the version without a lock ended at 1,258,257: over 740,000 additions vanished. How many vanish changes from run to run.

- **The Global Interpreter Lock (GIL) doesn't make it safe.** CPython, the most widely used Python, has a GIL that lets only one thread run Python code at a time. But the GIL only makes a single bytecode instruction atomic. As the output shows, `counter += 1` splits into read (LOAD_GLOBAL), add (INPLACE_ADD) and write (STORE_GLOBAL) instructions, and threads can switch in between. The Python FAQ gives `i = i+1` as an example of something that is not atomic.
- **Don't lean on the version.** The same code run four times on this Mac's Python 3.12.0 lost nothing. That seems to be because the interpreter switches threads at different points. But no document promises it, and on builds without the GIL (optional from 3.13) you can rely on it even less. Always guard shared values with a lock.
- **Locks aren't free.** Taking and releasing costs time, and a long critical section makes other threads wait, which eats away the benefit of running them together. Keep critical sections short.
- **A lock never released**: if an exception skips the `release` call, other threads wait forever. Always release with a `with lock:` statement or a `try`/`finally` statement.
- **With two or more locks**, taking them in crossed orders can make threads wait for each other forever, a deadlock.
- **Hard to reproduce.** Adding a single `print` call can shift the timing and hide the bug. So "I ran it and it was fine" is no proof.

## Compared with

:::: compare
::: col
**Lock**

Ties several lines into one piece. However many lines the read, compute and write take, threads holding the same lock never mix. The price is time spent waiting.
:::
::: col
**Atomic operation**

The CPU does read, add and write as one instruction. No waiting line, so it's fast, but it only works for changing one value in one go. If several values must change together, you need a lock.
:::
::::

Databases have the same problem. If two transactions read the same row and write it back, one update vanishes. Databases prevent it with row locks or multi-version concurrency control (MVCC).

::: fold
**If you know JavaScript**

Ordinary JavaScript runs on one thread. No other code cuts in until a callback finishes, so the single line `count++` is safe. But if there's an `await` keyword between the read and the write, other async work runs in that gap.

```js
let count = 0;
const later = () => new Promise((ok) => setTimeout(ok, 1));
async function inc() {
  const v = count;          // read
  await later();            // other work can cut in here
  count = v + 1;            // write
}
await Promise.all([inc(), inc()]);
console.log("race across await:", count, "(expected 2)");
```

Output

```text
race across await: 1 (expected 2)
```

To truly share memory, you hand a `SharedArrayBuffer` to workers. Then, instead of Python's lock, the operations of the `Atomics` object (such as `Atomics.add`) read, add and write in one go.
:::

## Check yourself

::: check
Write an order of A's and B's four actions (reads and writes) that ends with 1 when there's no lock. Then write one that ends with 2.

Ends with 1: A reads 0 → B reads 0 → A writes 1 → B writes 1. Ends with 2: A reads 0 → A writes 1 → B reads 1 → B writes 2. If both reads come before the writes, an update is lost.
:::

::: check
If only thread A takes the lock and B runs `counter += 1` without it, is that safe?

No. A lock only stops threads that try to take the same lock. B walks right in and reads and writes even while A holds the lock, so they mix just the same.
:::

::: check
CPython has a GIL, so why did `counter += 1` lose updates on 3.9? Explain it in your own words.

The GIL makes only single bytecode instructions atomic. `counter += 1` splits into read, add and write instructions, and a switch to another thread can happen between them.
:::

::: check
Without looking, write the counter code with a lock again. Where is the lock taken, and where is it released?

Put just the line `counter += 1` inside a `with lock:` block. It's taken right before the read and released right after the write, keeping the critical section as short as possible.
:::
