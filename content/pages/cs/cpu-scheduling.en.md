---
{
  "title": "CPU scheduling (FCFS, SJF, round robin)",
  "summary": "The rule that picks which waiting job gets the CPU next, and for how long."
}
---
## Why bother?

One CPU core runs one job at any moment. Yet the browser, the music player and the compiler all want to run at once. Who should get the CPU first, and for how long?

Without a rule, one long job can make everything else wait, or a key press shows up only much later. CPU scheduling is **the rule for picking the next job from the waiting line**, and the rule changes the average waiting time and how responsive the machine feels.

## Names first

- **Ready queue**: the line of jobs that could run right away if they had the CPU.
- **Context switch**: saving the running job's register values and loading another job's. It isn't free.
- **Preemption**: the operating system taking the CPU away before a job finishes. Without that, it's non-preemptive.
- **First-come, first-served (FCFS)**: run jobs to the end in arrival order. OSTEP calls it FIFO.
- **Shortest job first (SJF)**: run the shortest job to the end first.
- **Round robin (RR)**: run each job for a fixed **time slice (quantum)** only, then send it to the back of the line.
- **Waiting time**: the total time spent waiting in the ready queue. **Response time** is the time from arrival until a job first gets the CPU.

Think of a supermarket checkout. If someone with just a carton of milk lines up behind a full cart, they wait a long time. Let short customers go first (SJF) and everyone's average wait drops; scan only two items at a time and send people to the back (RR), and everyone reaches the till quickly at least once.

## Step by step

At time 0, three jobs arrive in the order A, B, C. They need 5, 2 and 1 units of CPU time. The RR time slice is 2. The rule: **take the front of the line, run it for at most 2, and if anything is left, send it to the back.**

::: sketch
```json
{"caption": "Round robin (time slice 2) on A 5, B 2, C 1, then side by side with FCFS and SJF", "kind": "frames", "width": 780, "height": 446, "frames": [{"title": "start", "add": [{"id": "rowrr", "type": "text", "x": 24, "y": 244, "label": "RR(2)", "tone": "mute", "size": 20}, {"id": "tick0", "type": "text", "x": 125, "y": 418, "label": "0", "tone": "mute", "size": 18}, {"id": "tick1", "type": "text", "x": 185, "y": 418, "label": "1", "tone": "mute", "size": 18}, {"id": "tick2", "type": "text", "x": 245, "y": 418, "label": "2", "tone": "mute", "size": 18}, {"id": "tick3", "type": "text", "x": 305, "y": 418, "label": "3", "tone": "mute", "size": 18}, {"id": "tick4", "type": "text", "x": 365, "y": 418, "label": "4", "tone": "mute", "size": 18}, {"id": "tick5", "type": "text", "x": 425, "y": 418, "label": "5", "tone": "mute", "size": 18}, {"id": "tick6", "type": "text", "x": 485, "y": 418, "label": "6", "tone": "mute", "size": 18}, {"id": "tick7", "type": "text", "x": 545, "y": 418, "label": "7", "tone": "mute", "size": 18}, {"id": "tick8", "type": "text", "x": 605, "y": 418, "label": "8", "tone": "mute", "size": 18}, {"id": "time", "type": "text", "x": 24, "y": 24, "label": "time 0", "size": 22}, {"id": "ql", "type": "text", "x": 24, "y": 80, "label": "ready queue", "tone": "mute", "size": 20}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "A · 5 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q1", "type": "box", "x": 266, "y": 58, "w": 104, "h": 44, "label": "B · 2 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q2", "type": "box", "x": 380, "y": 58, "w": 104, "h": 44, "label": "C · 1 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cl", "type": "text", "x": 24, "y": 150, "label": "CPU", "tone": "mute", "size": 20}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "not started yet", "tone": "gray", "size": 20}], "note": "At time 0, A, B and C arrive in that order. They need **5**, **2** and **1** units of CPU time. The rule: take the front of the line, run it for at most **2**, and if anything is left, send it to the back.", "guess": {"ask": "After A runs for 2, where does A go?", "choices": ["back of the line", "front of the line", "it's done"], "answer": ["back of the line"]}}, {"title": "A runs 2", "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "time 0 → 2", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "B · 2 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q1", "type": "box", "x": 266, "y": 58, "w": 104, "h": 44, "label": "C · 1 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q2", "type": "box", "x": 380, "y": 58, "w": 104, "h": 44, "label": "A · 3 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "A runs for 2", "tone": "red", "size": 20}, {"id": "rr0", "type": "box", "x": 130, "y": 222, "w": 120, "h": 44, "label": "A", "tone": "red", "size": 22}], "note": "Take A and run it for 2. A has 3 left, so it goes ==to the back of the line==. The line is now B, C, A.", "guess": {"ask": "Which job gets the CPU next?", "choices": ["A", "B", "C"], "answer": ["B"]}}, {"title": "B runs 2, done", "remove": ["q2"], "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "time 2 → 4", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "C · 1 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "q1", "type": "box", "x": 266, "y": 58, "w": 104, "h": 44, "label": "A · 3 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "B runs for 2", "tone": "red", "size": 20}, {"id": "dl", "type": "text", "x": 460, "y": 122, "label": "finished", "tone": "mute", "size": 18}, {"id": "dB", "type": "text", "x": 460, "y": 150, "label": "B: done at 4, waited 2", "tone": "red", "size": 19}, {"id": "rr0", "type": "box", "x": 130, "y": 222, "w": 120, "h": 44, "label": "A", "size": 22}, {"id": "rr1", "type": "box", "x": 250, "y": 222, "w": 120, "h": 44, "label": "B", "tone": "red", "size": 22}], "note": "Take B. B needs exactly 2, so it **finishes** on this turn, at time 4, after waiting 2."}, {"title": "C runs 1, done", "remove": ["q1"], "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "time 4 → 5", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "A · 3 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "C runs for 1", "tone": "red", "size": 20}, {"id": "dB", "type": "text", "x": 460, "y": 150, "label": "B: done at 4, waited 2", "size": 19}, {"id": "dC", "type": "text", "x": 460, "y": 178, "label": "C: done at 5, waited 4", "tone": "red", "size": 19}, {"id": "rr1", "type": "box", "x": 250, "y": 222, "w": 120, "h": 44, "label": "B", "size": 22}, {"id": "rr2", "type": "box", "x": 370, "y": 222, "w": 60, "h": 44, "label": "C", "tone": "red", "size": 22}], "note": "C needs only 1, so it runs 1 and finishes. A job that finishes early hands over right away without using the whole slice. C waited **4**.", "guess": {"ask": "Only A is left. How many more turns does A get?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "A runs 2", "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "time 5 → 7", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "A · 1 left", "tone": "yellow", "fill": "hachure", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "A runs for 2", "tone": "red", "size": 20}, {"id": "dC", "type": "text", "x": 460, "y": 178, "label": "C: done at 5, waited 4", "size": 19}, {"id": "rr2", "type": "box", "x": 370, "y": 222, "w": 60, "h": 44, "label": "C", "size": 22}, {"id": "rr3", "type": "box", "x": 430, "y": 222, "w": 120, "h": 44, "label": "A", "tone": "red", "size": 22}], "note": "Only A is left. Run it for 2 and it has 1 left. Nobody else is waiting, so A is at the front again."}, {"title": "A runs 1, done", "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "time 7 → 8", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 152, "y": 58, "w": 104, "h": 44, "label": "empty", "tone": "gray", "size": 19}, {"id": "cpu", "type": "box", "x": 152, "y": 128, "w": 230, "h": 44, "label": "A runs for 1", "tone": "red", "size": 20}, {"id": "dA", "type": "text", "x": 460, "y": 206, "label": "A: done at 8, waited 3", "tone": "red", "size": 19}, {"id": "rr3", "type": "box", "x": 430, "y": 222, "w": 120, "h": 44, "label": "A", "size": 22}, {"id": "rr4", "type": "box", "x": 550, "y": 222, "w": 60, "h": 44, "label": "A", "tone": "red", "size": 22}, {"id": "avgrr", "type": "text", "x": 626, "y": 244, "label": "avg wait 3.0", "tone": "blue", "size": 20}], "note": "A runs its last 1 and finishes at time **8**. Waits are A 3, B 2, C 4, an average of ==3.0==.", "guess": {"ask": "Which rule has the shortest average wait?", "choices": ["FCFS", "SJF", "RR(2)"], "answer": ["SJF"]}}, {"title": "three rules compared", "remove": ["ql", "q0", "cl", "cpu", "dl", "dB", "dC", "dA"], "add": [{"id": "time", "type": "text", "x": 24, "y": 24, "label": "time 0 → 8", "size": 22}, {"id": "rr4", "type": "box", "x": 550, "y": 222, "w": 60, "h": 44, "label": "A", "size": 22}, {"id": "fcfs0", "type": "box", "x": 130, "y": 282, "w": 300, "h": 44, "label": "A", "size": 22}, {"id": "fcfs1", "type": "box", "x": 430, "y": 282, "w": 120, "h": 44, "label": "B", "size": 22}, {"id": "fcfs2", "type": "box", "x": 550, "y": 282, "w": 60, "h": 44, "label": "C", "size": 22}, {"id": "sjf0", "type": "box", "x": 130, "y": 342, "w": 60, "h": 44, "label": "C", "size": 22}, {"id": "sjf1", "type": "box", "x": 190, "y": 342, "w": 120, "h": 44, "label": "B", "size": 22}, {"id": "sjf2", "type": "box", "x": 310, "y": 342, "w": 300, "h": 44, "label": "A", "size": 22}, {"id": "avgrr", "type": "text", "x": 626, "y": 244, "label": "avg wait 3.0", "size": 20}, {"id": "rowfcfs", "type": "text", "x": 24, "y": 304, "label": "FCFS", "tone": "mute", "size": 20}, {"id": "avgfcfs", "type": "text", "x": 626, "y": 304, "label": "avg wait 4.0", "tone": "red", "size": 20}, {"id": "rowsjf", "type": "text", "x": 24, "y": 364, "label": "SJF", "tone": "mute", "size": 20}, {"id": "avgsjf", "type": "text", "x": 626, "y": 364, "label": "avg wait 1.33", "tone": "blue", "size": 20}], "note": "Run the same three jobs with FCFS and SJF. SJF, shortest first, has the lowest average wait, **1.33**; FCFS, with the long A in front, has the highest, **4.0**. RR is in between, but everyone gets the CPU early once."}]}
```
:::

Yellow boxes are the ready queue, and red is the job using the CPU right now. The bars at the bottom are the timeline: who used the CPU in each unit of time. The last picture compares it with FCFS and SJF on the same three jobs.

Let's run all three rules in code. Each letter of a timeline is one unit of time.

```python
from collections import deque

jobs = {"A": 5, "B": 2, "C": 1}            # job name: CPU time needed (all arrive at time 0)

def run_in_order(order):                    # FCFS, SJF: run each to the end in the chosen order
    return "".join(name * jobs[name] for name in order)

def round_robin(q):                         # RR: run at most q, then back of the line
    ready, left, timeline = deque(jobs), dict(jobs), ""
    while ready:
        name = ready.popleft()
        run = min(q, left[name])
        timeline += name * run
        left[name] -= run
        if left[name]:
            ready.append(name)
    return timeline

def report(title, timeline):
    done = {n: timeline.rindex(n) + 1 for n in jobs}      # time it finished
    first = {n: timeline.index(n) for n in jobs}          # time it first got the CPU
    wait = {n: done[n] - jobs[n] for n in jobs}           # waiting = finish time - run time
    avg = lambda d: round(sum(d.values()) / len(d), 2)
    print(f"{title:5} {timeline}  wait {wait} avg {avg(wait)}  first response avg {avg(first)}")

report("FCFS", run_in_order(["A", "B", "C"]))
report("SJF", run_in_order(sorted(jobs, key=jobs.get)))
report("RR2", round_robin(2))
```

Output

```text
FCFS  AAAAABBC  wait {'A': 0, 'B': 5, 'C': 7} avg 4.0  first response avg 4.0
SJF   CBBAAAAA  wait {'A': 3, 'B': 1, 'C': 0} avg 1.33  first response avg 1.33
RR2   AABBCAAA  wait {'A': 3, 'B': 2, 'C': 4} avg 3.0  first response avg 2.0
```

## Why it works

1. While one job runs, **every job left in the line** waits along with it.
2. So putting short jobs first shrinks the sum of "number of jobs waiting × time waited". When all jobs arrive together, SJF gives the smallest average waiting time (OSTEP §7.4).
3. In FCFS, a long A at the front ties the short B and C up behind it. OSTEP calls this the **convoy effect**.
4. RR has a longer average wait than SJF, but every job gets the CPU once soon, so **response time** is short. For interactive programs people use directly, that matters.

## Where it breaks

- **Run times aren't known in advance**: SJF needs to know how long each job is, and the operating system usually doesn't. Real operating systems use rules that guess from past behavior, like the multi-level feedback queue (MLFQ, OSTEP ch. 8).
- **Starvation**: if short jobs keep arriving, a long job may never get its turn under SJF.
- **A short job that arrives late**: non-preemptive SJF makes a late short job wait if A is already running. The preemptive version, which switches at once to the job with the least time left, is called STCF (shortest time-to-completion first).
- **Time slice size**: too small and context-switch overhead outweighs the real work; too large and it becomes FCFS.

## Compared with

Python threads hand the GIL to another thread at a fixed interval. On this Mac, the default `sys.getswitchinterval()` was 0.005 seconds. It's the same idea as a round-robin time slice.

::: fold
**If you know JavaScript**

The JavaScript event loop is non-preemptive: it runs each task **to the end**, one at a time. When one long loop runs, click handling queues up behind it, which is exactly FCFS's convoy effect.
:::

## Check yourself

::: check
Explain in words why C's waiting time is 7 under FCFS.

C is at the back of the line, so it waits for A's 5 and B's 2 to finish. 5 + 2 = 7.
:::

::: check
If the RR time slice grows to 5, what does the timeline look like?

A uses all 5 at once, so the timeline becomes `AAAAABBC`. Every job finishes within one slice, so it's the same as FCFS.
:::

::: check
Without looking, rewrite the `round_robin` function. When does a job go back into the line?

Only if it still has time left after this turn. If finished jobs went back too, turns of 0 would cycle forever, the line would never empty, and the loop would never end.
:::
