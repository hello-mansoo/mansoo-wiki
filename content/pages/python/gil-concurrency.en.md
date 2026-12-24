---
{
  "title": "The GIL and concurrency",
  "summary": "CPython runs Python code in only one thread at a time, so waiting jobs and computing jobs need different tools."
}
---
## Why bother?

On an 8-core Mac you split a calculation over 4 threads, and it gets no faster. Why? Yet sending 4 web requests from 4 threads makes them almost 4 times faster. CPython's **GIL** explains both. So whether a job is mostly "waiting" or mostly "computing" decides which tool fits: threads, processes or asyncio.

## Names first

- **CPython**: the most widely used Python implementation, the one you download from python.org.
- **Process**: a running program with its own memory. You make them with the `multiprocessing` module or the `ProcessPoolExecutor` class.
- **Thread**: a separate flow of execution inside one process, sharing its memory. You make them with the `threading` module or the `ThreadPoolExecutor` class.
- **Bytecode**: the small instructions Python turns source code into before running it.
- **Global Interpreter Lock (GIL)**: a lock in CPython that lets only one thread at a time run bytecode.
- **Input/Output (I/O)**: waiting on the outside world, such as files or the network. According to the official glossary, the GIL is always released while doing I/O.
- **Switch interval**: how often the thread holding the GIL is asked to let go. The default is 0.005 seconds.
- **Coroutine and asyncio**: a coroutine is a function made with `async def` that pauses at an `await` and resumes later. asyncio's event loop runs many coroutines in turn on one thread.

As an analogy, the GIL is the single microphone in a meeting room. You need the mic to speak, and when you step out to fetch papers (waiting), you put the mic down first.

## Step by step

One process holds three threads. T1 and T2 each compute for 3 slots. T3 computes for 1 slot, waits 4 slots for a reply, then computes 1 more slot. One slot is the switch interval (5ms). This timeline is not a timing of a real run; it comes from a model that keeps only the rules.

::: sketch
```json
{"caption": "Three threads taking turns with one GIL, and three processes running apart (a simplified model)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "start", "add": [{"id": "axis", "type": "line", "x": 150, "y": 252, "x2": 582, "y2": 252}, {"id": "tick0", "type": "text", "x": 145, "y": 272, "label": "0", "size": 18}, {"id": "tick2", "type": "text", "x": 253, "y": 272, "label": "2", "size": 18}, {"id": "tick4", "type": "text", "x": 361, "y": 272, "label": "4", "size": 18}, {"id": "tick6", "type": "text", "x": 469, "y": 272, "label": "6", "size": 18}, {"id": "tick8", "type": "text", "x": 577, "y": 272, "label": "8", "size": 18}, {"id": "unit", "type": "text", "x": 24, "y": 272, "label": "slot (5ms)", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 44, "size": 22, "label": "one process: 3 threads, 1 GIL"}, {"id": "lnT1", "type": "text", "x": 24, "y": 110, "label": "T1", "size": 20}, {"id": "lwT1", "type": "text", "x": 24, "y": 132, "label": "work", "size": 18}, {"id": "lnT2", "type": "text", "x": 24, "y": 162, "label": "T2", "size": 20}, {"id": "lwT2", "type": "text", "x": 24, "y": 184, "label": "work", "size": 18}, {"id": "lnT3", "type": "text", "x": 24, "y": 214, "label": "T3", "size": 20}, {"id": "lwT3", "type": "text", "x": 24, "y": 236, "label": "work+wait", "size": 18}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL: free", "size": 18}], "note": "Three threads share one process. T1 and T2 each need 3 slots of work; T3 needs 1 slot of work, a 4-slot wait, then 1 more slot. One slot is the switch interval (**5ms**).", "guess": {"ask": "In slot 0–1, how many threads run Python code at the same time?", "choices": ["1", "3"], "answer": ["1"]}}, {"title": "slot 0–1", "add": [{"id": "gT10", "type": "box", "x": 152, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL holder: T1", "size": 18}], "note": "There is only one GIL, so ==one thread at a time== runs Python code. T1, first in line, takes the GIL and works. Slots painted in this step are red; earlier ones turn blue."}, {"title": "slot 1–2", "add": [{"id": "gT10", "type": "box", "x": 152, "y": 100, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT21", "type": "box", "x": 206, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL holder: T1 T2", "size": 18}], "note": "After one slot someone is waiting, so T1 drops the GIL and goes to the back of the line. Now it's **T2**'s turn.", "guess": {"ask": "What happens to the GIL when T3 starts waiting?", "choices": ["T3 keeps it", "T3 drops it at once"], "answer": ["T3 drops it at once"]}}, {"title": "slot 2–3", "add": [{"id": "gT21", "type": "box", "x": 206, "y": 152, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT32", "type": "box", "x": 260, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL holder: T1 T2 T3", "size": 18}], "note": "T3 finishes its 1 slot of work and starts waiting for a network reply. While waiting it ==drops the GIL at once== (yellow)."}, {"title": "slots 3–7", "add": [{"id": "gT13", "type": "box", "x": 314, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT15", "type": "box", "x": 422, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT24", "type": "box", "x": 368, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT26", "type": "box", "x": 476, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gT32", "type": "box", "x": 260, "y": 204, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT33", "type": "box", "x": 314, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gT34", "type": "box", "x": 368, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gT35", "type": "box", "x": 422, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gT36", "type": "box", "x": 476, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL holder: T1 T2 T3 T1 T2 T1 T2", "size": 18}], "note": "While T3 waits without the GIL, T1 and T2 take turns and finish. **Waiting overlapped with working**, and that saved time.", "guess": {"ask": "Does T3 run right away when its wait ends?", "choices": ["yes, right away", "it needs the GIL first"], "answer": ["it needs the GIL first"]}}, {"title": "slot 7–8", "add": [{"id": "gT13", "type": "box", "x": 314, "y": 100, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT15", "type": "box", "x": 422, "y": 100, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT24", "type": "box", "x": 368, "y": 152, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT26", "type": "box", "x": 476, "y": 152, "w": 50, "h": 38, "tone": "blue", "fill": "solid"}, {"id": "gT37", "type": "box", "x": 530, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "GIL holder: T1 T2 T3 T1 T2 T1 T2 T3", "size": 18}, {"id": "end", "type": "text", "x": 24, "y": 360, "label": "3 threads, 1 GIL: done at 8", "tone": "blue", "size": 20}], "note": "When its wait ends, T3 still ==has to get the GIL back== before it can go on. Everything is done at slot 8.", "guess": {"ask": "With three processes (a GIL each), when is everything done?", "choices": ["slot 6", "slot 8", "slot 12"], "answer": ["slot 6"]}}, {"title": "with processes", "remove": ["gT10", "gT13", "gT15", "gT21", "gT24", "gT26", "gT32", "gT33", "gT34", "gT35", "gT36", "gT37"], "add": [{"id": "head", "type": "text", "x": 24, "y": 44, "size": 22, "label": "3 processes, 3 GILs"}, {"id": "lnT1", "type": "text", "x": 24, "y": 110, "label": "P1", "size": 20}, {"id": "lnT2", "type": "text", "x": 24, "y": 162, "label": "P2", "size": 20}, {"id": "lnT3", "type": "text", "x": 24, "y": 214, "label": "P3", "size": 20}, {"id": "pT10", "type": "box", "x": 152, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT11", "type": "box", "x": 206, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT12", "type": "box", "x": 260, "y": 100, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT20", "type": "box", "x": 152, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT21", "type": "box", "x": 206, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT22", "type": "box", "x": 260, "y": 152, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT30", "type": "box", "x": 152, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "pT31", "type": "box", "x": 206, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT32", "type": "box", "x": 260, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT33", "type": "box", "x": 314, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT34", "type": "box", "x": 368, "y": 210, "w": 50, "h": 26, "tone": "yellow", "fill": "hachure"}, {"id": "pT35", "type": "box", "x": 422, "y": 204, "w": 50, "h": 38, "tone": "red", "fill": "solid"}, {"id": "gil", "type": "text", "x": 24, "y": 318, "label": "each process has its own GIL", "size": 18}, {"id": "end", "type": "text", "x": 24, "y": 360, "label": "3 processes: done at 6", "tone": "blue", "size": 20}], "note": "Split the same jobs over three **processes** and each has its own GIL. With enough cores the work also runs at the same time, done at ==slot 6==."}, {"title": "summary", "remove": ["axis", "tick0", "tick2", "tick4", "tick6", "tick8", "unit", "head", "lnT1", "lwT1", "lnT2", "lwT2", "lnT3", "lwT3", "pT10", "pT11", "pT12", "pT20", "pT21", "pT22", "pT30", "pT31", "pT32", "pT33", "pT34", "pT35", "gil", "end"], "add": [{"id": "h", "type": "text", "x": 24, "y": 40, "label": "slots until everything is done", "size": 20}, {"id": "sl0", "type": "text", "x": 24, "y": 90, "label": "one thread, in order", "size": 20}, {"id": "sb0", "type": "box", "x": 24, "y": 110, "w": 480, "h": 34, "label": "12 slots", "tone": "ink", "fill": "hachure", "size": 20}, {"id": "sl1", "type": "text", "x": 24, "y": 180, "label": "3 threads + GIL", "size": 20}, {"id": "sb1", "type": "box", "x": 24, "y": 200, "w": 320, "h": 34, "label": "8 slots", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "sl2", "type": "text", "x": 24, "y": 270, "label": "3 processes", "size": 20}, {"id": "sb2", "type": "box", "x": 24, "y": 290, "w": 240, "h": 34, "label": "6 slots", "tone": "red", "fill": "hachure", "size": 20}], "note": "In order: 12 slots. Threads overlap only the waiting: 8. Processes split the work too: 6. T1 and T2 alone, pure work, still take 6 slots with threads."}]}
```
:::

Blue slots are work done holding the GIL, red slots are the ones painted in this step, and yellow slots are waiting without the GIL.

Let's check it on real Python 3.9 too. Seconds change on every run, so we don't print them; we print only "was it more than 2 times faster?".

```python
import asyncio, sys, time
from concurrent.futures import ThreadPoolExecutor

def cpu(n):                     # only computes
    s = 0
    for i in range(n):
        s += i
    return s

def io(sec):                    # only waits
    time.sleep(sec)
    return sec

def seconds(f):                 # seconds vary per run, so we never print them
    t = time.perf_counter()
    f()
    return time.perf_counter() - t

async def wait_all(k):
    await asyncio.gather(*(asyncio.sleep(0.2) for _ in range(k)))

if __name__ == "__main__":
    N, K = 2_000_000, 4
    print("switch interval (s):", sys.getswitchinterval())
    one = seconds(lambda: [cpu(N) for _ in range(K)])
    with ThreadPoolExecutor(K) as ex:
        four = seconds(lambda: list(ex.map(cpu, [N] * K)))
    print("4 computations: over 2x faster with threads?", four < one / 2)
    one = seconds(lambda: [io(0.2) for _ in range(K)])
    with ThreadPoolExecutor(K) as ex:
        four = seconds(lambda: list(ex.map(io, [0.2] * K)))
    print("4 waits: over 2x faster with threads?", four < one / 2)
    aio = seconds(lambda: asyncio.run(wait_all(K)))
    print("4 waits: over 2x faster with asyncio?", aio < one / 2)
```

Output

```text
switch interval (s): 0.005
4 computations: over 2x faster with threads? False
4 waits: over 2x faster with threads? True
4 waits: over 2x faster with asyncio? True
```

Over three runs, computing with threads took 0.84 to 1.1 times as long as doing it in order, while waiting shrank to about a quarter (0.25 times).

## Why it works

1. Objects inside CPython (reference counts, built-in types such as dict) can break if several threads change them at the same moment.
2. Locking the whole interpreter instead of every object keeps the implementation simple. The official glossary says the same: the GIL makes the object model safe against concurrent access, which simplifies the implementation.
3. The price is most of the parallelism multiple cores could give. So the official docs recommend the `multiprocessing` module or the `ProcessPoolExecutor` class to use several cores, and threads to run several I/O jobs together.

## Where it breaks

- **The GIL does not protect your code.** Even `count += 1` is several bytecode steps (read, add, write), and the thread can switch in between. The official FAQ also says such operations are not atomic. Guard shared values with a `threading.Lock`.

```python
import dis
dis.dis("count += 1")
```

Output

```text
  1           0 LOAD_NAME                0 (count)
              2 LOAD_CONST               0 (1)
              4 INPLACE_ADD
              6 STORE_NAME               0 (count)
              8 LOAD_CONST               1 (None)
             10 RETURN_VALUE
```

- **Processes are expensive.** Starting them takes time, and values passed between them are serialized (pickled) and copied. For small jobs that's a net loss. On macOS and Windows you must create them inside an `if __name__ == "__main__":` block.
- **Some libraries written in C** release the GIL during heavy work such as compression or hashing (official glossary).
- **This is changing between versions.** 3.13 shipped an experimental build with the GIL turned off (`python3.13t`), and the 3.14 docs call this free-threaded build "officially supported but still optional". The default executable still has the GIL. Everything on this page ran on 3.9, which has the GIL.
- **A long computation inside asyncio stops the whole loop.** Coroutines hand over their turn only at an `await`.

## Compared with

:::: compare
::: col
**Threads**

Take turns with the GIL. Waiting overlaps; computing does not. They share memory, so passing values around is easy.
:::
::: col
**Processes**

Each has its own GIL. Computing also runs at the same time, one core each. Starting them and copying values costs time.
:::
::: col
**asyncio**

One thread runs coroutines in turn. Light when there is a huge amount of waiting. A long computation stops everyone.
:::
::::

::: fold
**If you know JavaScript**

- Node also runs JavaScript on one thread and overlaps waiting with an event loop, the same shape as asyncio. `Promise.all` matches the `asyncio.gather` function, and JavaScript's `await` keyword matches Python's.
- A long computation pushes back even a 0-second timer until it ends, just like a long computation inside asyncio.
- Node's loop is always running, so ESM can use `await` at the top level. Python starts the loop itself with `asyncio.run(main())`.
- To spread computing over cores, Node uses the `worker_threads` module and Python uses processes.
:::

## Check yourself

::: check
Downloading 1,000 images, and testing 1,000 big numbers for primality: what do you use for each, and why?

Downloading is mostly waiting on the network, so overlap the waiting with threads or asyncio. Primality testing is computing, and threads won't speed it up because of the GIL, so spread it over cores with processes (the `ProcessPoolExecutor` class).
:::

::: check
"There's a GIL, so it's safe for several threads to do `+= 1` on the same variable." True?

False. The GIL protects one bytecode step at a time, and `+= 1` is several steps: read, add, write. If the thread switches in between, one of the increments can be lost, so you need a Lock.
:::

::: check
Rebuild it without looking: using only the rules of the picture above, draw the timeline on paper for T3 waiting 1 slot instead of 4. When do the three threads finish?

Still at slot 8. All the computing adds up to 3 + 3 + 1 + 1 = 8 slots and there is one GIL, so a shorter wait can't finish before 8. The GIL goes to T1, T2, T3, T1, T2, T1, T3, T2. When its wait ends, T3 lines up at the back and does its last slot at 6–7.
:::
