---
{
  "title": "Deadlock",
  "summary": "Two or more flows of execution each wait for a resource the other holds, and all of them stop forever."
}
---
## Why bother?

No error message, the CPU is idle, and yet the program has simply stopped. What happened?

Picture a bank transfer function. To be safe it locks both the sending and the receiving account. Thread 1 runs "transfer A → B", so it locks A first; thread 2 runs "transfer B → A", so it locks B first. Now each waits for the lock the other holds, and both **stop forever**. No error, no CPU use, so it's hard to find. Once you know the conditions that create a deadlock, you can block one of them with a rule so it never happens at all.

## Names first

- **Deadlock**: flows of execution each waiting for something another one holds, so none of them can move on.
- **Lock (mutex)**: a resource only one thread can hold at a time. In Python it's a `threading.Lock` object.
- **Wait-for graph**: a picture where "T1 waits for something T2 holds" is drawn as an arrow T1 → T2. If the arrows come back around in a loop (a cycle), it's a deadlock.
- **Coffman conditions**: a deadlock needs **all four** of these (Coffman et al., 1971).
  1. **Mutual exclusion**: a resource can be held by only one at a time.
  2. **Hold and wait**: you keep what you hold while waiting for something else.
  3. **No preemption**: you can't forcibly take a resource someone else holds.
  4. **Circular wait**: the waiting goes all the way around in a loop.

Imagine two cars entering a one-lane bridge from both ends at once and meeting in the middle. If neither backs up (no preemption), they both sit there forever, each waiting for the other to make way.

## Step by step

At the start, locks A and B are both free. Thread T1 wants to take the two locks in the order A → B, and T2 in the order B → A. After that, we switch both to the same order (A → B) and watch again.

::: sketch
```json
{"caption": "Two threads take locks A and B in opposite order, then in the same order: does the wait-for graph close a loop?", "kind": "frames", "width": 780, "height": 410, "frames": [{"title": "start (opposite order)", "add": [{"id": "mode", "type": "text", "x": 24, "y": 20, "label": "opposite order", "tone": "blue", "size": 20}, {"id": "legend", "type": "text", "x": 24, "y": 392, "label": "blue line: holds · red arrow: waits for", "tone": "mute", "size": 18}, {"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "lock A: free", "size": 20}, {"id": "LB", "type": "box", "x": 300, "y": 44, "w": 140, "h": 54, "label": "lock B: free", "size": 20}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "order A → B", "tone": "mute", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "order B → A", "tone": "mute", "size": 18}, {"id": "gT", "type": "text", "x": 540, "y": 86, "label": "wait-for graph", "tone": "mute", "size": 19}, {"id": "GT1", "type": "circle", "x": 580, "y": 176, "r": 32, "label": "T1", "size": 19}, {"id": "GT2", "type": "circle", "x": 712, "y": 176, "r": 32, "label": "T2", "size": 19}, {"id": "gS", "type": "text", "x": 540, "y": 262, "label": "no loop", "tone": "mute", "size": 20}], "note": "Locks A and B are free. T1 wants to take them in the order **A → B**, T2 in the order **B → A**. On the right is the wait-for graph: who is waiting for whom."}, {"title": "T1 takes A", "add": [{"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "lock A: T1", "size": 20, "tone": "blue"}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "red"}, {"id": "HT1A", "type": "line", "x": 150, "y": 102, "x2": 150, "y2": 238, "tone": "blue"}], "note": "T1 takes A. It pauses 0.2 s to give the other thread time to take its first lock."}, {"title": "T2 takes B", "add": [{"id": "LB", "type": "box", "x": 300, "y": 44, "w": 140, "h": 54, "label": "lock B: T2", "size": 20, "tone": "blue"}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "red"}, {"id": "HT2B", "type": "line", "x": 370, "y": 102, "x2": 370, "y2": 238, "tone": "blue"}], "note": "Meanwhile T2 takes B. Nobody is waiting yet.", "guess": {"ask": "T1 now asks for B. What happens?", "choices": ["gets it at once", "waits"], "answer": ["waits"]}}, {"title": "T1 waits for B", "add": [{"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "red"}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22}, {"id": "WT1B", "type": "arrow", "x": 176, "y": 250, "x2": 346, "y2": 104, "tone": "red"}, {"id": "E12", "type": "arrow", "x": 616, "y": 164, "x2": 676, "y2": 164, "tone": "red"}], "note": "T1 asks for B, but T2 holds it. T1 waits **while still holding A**. The wait-for graph gets an arrow **T1 → T2**.", "guess": {"ask": "T2 asks for A. What appears in the wait-for graph?", "choices": ["a loop", "nothing new"], "answer": ["a loop"]}}, {"title": "T2 waits for A", "add": [{"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "red"}, {"id": "WT2A", "type": "arrow", "x": 344, "y": 250, "x2": 174, "y2": 104, "tone": "red"}, {"id": "E21", "type": "arrow", "x": 676, "y": 188, "x2": 616, "y2": 188, "tone": "red"}, {"id": "gS", "type": "text", "x": 540, "y": 262, "label": "loop closed → deadlock", "tone": "red", "size": 20}], "note": "T2 asks for A, which T1 holds. The arrow **T2 → T1** is added and ==the loop is closed==. Each waits for the other to let go, so both stop forever."}, {"title": "after 1 s both give up", "remove": ["HT1A", "HT2B", "WT1B", "WT2A", "E12", "E21"], "add": [{"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "lock A: free", "size": 20}, {"id": "LB", "type": "box", "x": 300, "y": 44, "w": 140, "h": 54, "label": "lock B: free", "size": 20}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "gray"}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "1 s timeout → give up", "tone": "gray", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "gray"}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "1 s timeout → give up", "tone": "gray", "size": 18}, {"id": "gS", "type": "text", "x": 540, "y": 262, "label": "no loop", "tone": "mute", "size": 20}], "note": "In the code they only wait 1 second (`timeout=1`). Both **time out**, give up and let go of the lock they hold. The time limit breaks 'hold and wait'.", "guess": {"ask": "If both use the order A → B, where does T2 wait first?", "choices": ["at A", "at B"], "answer": ["at A"]}}, {"title": "same order: T2 waits at A", "add": [{"id": "mode", "type": "text", "x": 24, "y": 20, "label": "same order", "tone": "blue", "size": 20}, {"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "lock A: T1", "size": 20, "tone": "blue"}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "order A → B", "tone": "mute", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "red"}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "order A → B", "tone": "mute", "size": 18}, {"id": "HT1A", "type": "line", "x": 150, "y": 102, "x2": 150, "y2": 238, "tone": "blue"}, {"id": "WT2A", "type": "arrow", "x": 344, "y": 250, "x2": 174, "y2": 104, "tone": "red"}, {"id": "E21", "type": "arrow", "x": 676, "y": 188, "x2": 616, "y2": 188, "tone": "red"}], "note": "Now both use the order **A → B**. T1 takes A and T2 waits at its first lock, A. T2 holds nothing while it waits, so ==the arrow only goes one way==."}, {"title": "T1 finishes, lets go", "remove": ["HT1A", "E21"], "add": [{"id": "LA", "type": "box", "x": 80, "y": 44, "w": 140, "h": 54, "label": "lock A: free", "size": 20}, {"id": "CT1", "type": "circle", "x": 150, "y": 282, "r": 40, "label": "T1", "size": 22, "tone": "done"}, {"id": "PT1", "type": "text", "x": 88, "y": 344, "label": "success", "tone": "blue", "size": 18}, {"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22}], "note": "T1 takes B as well, finishes its work and lets go of both locks. Now the waiting T2 can take A.", "guess": {"ask": "T1 let go of both locks. What happens to T2?", "choices": ["takes both, finishes", "keeps waiting"], "answer": ["takes both, finishes"]}}, {"title": "T2 succeeds too", "remove": ["WT2A"], "add": [{"id": "CT2", "type": "circle", "x": 370, "y": 282, "r": 40, "label": "T2", "size": 22, "tone": "done"}, {"id": "PT2", "type": "text", "x": 308, "y": 344, "label": "success", "tone": "blue", "size": 18}], "note": "T2 takes A and then B, and finishes. With one fixed order, every wait arrow points from 'earlier in the order' to 'later', so **a loop can't form**."}]}
```
:::

A blue line means the thread holds that lock, and a red arrow means it's waiting for that lock. The moment a loop closes in the wait-for graph on the right is the deadlock. The order of events in the picture is a log from running real threads.

Here's an actual run. Instead of waiting forever, each thread waits only 1 second (`acquire(timeout=1)`) so the program ends.

```python
import threading, time

locks = {"A": threading.Lock(), "B": threading.Lock()}

def run(order1, order2):
    result = {}
    both_failed = threading.Barrier(2)
    def worker(name, order):
        first, second = order
        with locks[first]:
            time.sleep(0.2)                         # give the other thread time to take its first lock
            got = locks[second].acquire(timeout=1)  # wait at most 1 s for the second lock
            if got:
                locks[second].release()
            else:
                both_failed.wait()                  # fixed output: let go only after both gave up
            result[name] = f"holds {first}, asks for {second} → " + ("success" if got else "1 s timeout")
    ts = [threading.Thread(target=worker, args=("T1", order1)),
          threading.Thread(target=worker, args=("T2", order2))]
    for t in ts: t.start()
    for t in ts: t.join()
    for name in sorted(result):
        print(name, result[name])

print("[opposite order: T1 A→B, T2 B→A]"); run("AB", "BA")
print("[same order: both A→B]");           run("AB", "AB")
```

Output

```text
[opposite order: T1 A→B, T2 B→A]
T1 holds A, asks for B → 1 s timeout
T2 holds B, asks for A → 1 s timeout
[same order: both A→B]
T1 holds A, asks for B → success
T2 holds A, asks for B → success
```

## Why it works

1. Break any one of the four conditions and a deadlock can't happen. A lock is mutual exclusion by design, so in practice you break one of the other three.
2. **A fixed lock order** breaks circular wait. If everyone only does "A, then B", a thread holding B never waits for A. Every arrow points from "earlier in the order" to "later", so the arrows can never come back around.
3. **A timeout** breaks hold and wait. Give up after waiting, let go of what you hold, and the other side can move on.
4. **Taking everything at once** also breaks hold and wait, but you have to know in advance every lock you'll need.

## Where it breaks

- **Livelock**: if after a timeout both threads let go at the same moment and retry at the same moment, nothing is stuck, but they fail over and over forever. Sleep a random amount of time before retrying.
- **Deadlocking with yourself**: if the same thread takes a `threading.Lock` twice, it waits for itself. When tried, the second `acquire(timeout=0.1)` returned False. An `RLock`, which lets the same thread re-enter, returned True.
- **When an order is hard to set**: if there's a natural sort key, like account numbers, use "smaller number first". Locks taken inside someone else's library are hard to put in order.
- **Databases detect and cancel**: PostgreSQL, on detecting a deadlock, cancels one of the transactions involved, and its documentation says not to predict which. So the application needs retry code.

## Compared with

:::: compare
::: col
**Race condition**

Happens because there's **no** lock. Two threads' reads and writes interleave and one result is lost. The program keeps running, but with a wrong value.
:::
::: col
**Deadlock**

Happens because there are **several** locks. Each waits for a lock another holds, so nobody moves on. No value goes wrong, but the program stops.
:::
::::

::: fold
**If you know JavaScript**

JavaScript has one main thread and no locks, so a lock deadlock like the one above doesn't happen in ordinary code. But if a Node server opens two database transactions that lock rows in opposite order, the same deadlock happens inside the database.
:::

## Check yourself

::: check
Which condition does "a fixed lock order" break, and why is breaking just that one enough?

Circular wait. A deadlock needs all four conditions, so if one is missing, it can't happen. With a fixed order, wait arrows only point one way, so the loop never closes.
:::

::: check
If T1 takes locks in the order A → B → C and T2 in the order C → A, can they deadlock? Explain with a wait-for graph.

Yes. With T1 holding A and T2 holding C, T1 goes on through B and waits for C while T2 waits for A: that's a loop T1 → T2, T2 → T1. Switching T2 to the order A → C removes it.
:::

::: check
Without looking, write a transfer function that locks two accounts with no chance of deadlock. What rule sets the order?

Compare the two account numbers and take the lock of the smaller number first, the larger one second. Then every thread uses the same order, whichever way the money moves.
:::
