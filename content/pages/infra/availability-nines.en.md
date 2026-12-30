---
{
  "title": "Availability · RTO · RPO",
  "summary": "Turn 99.9% into minutes, then decide how fast you must be back (RTO) and how much data you can afford to lose (RPO)."
}
---
## Why bother?

A service boasts of 99.9% availability. It looks like nearly everything, but how many minutes a month is it down? And does your own site need that much?

"Please make sure it never stops" decides nothing. Only when you say in numbers **how many minutes you can be down and how many minutes of data you can lose** do you know whether to run in two AZs and how often to back up.

## Names first

- **Availability**: the share of the time that something worked properly. People call 99.9% "three nines".
- **SLI (Service Level Indicator)**: what you actually measured. For example, 99.95% of last month's requests succeeded.
- **SLO (Service Level Objective)**: the goal you set. For example, 99.9% or better.
- **SLA (Service Level Agreement)**: a promise to customers. Miss it and something follows, such as money back.
- **RTO (Recovery Time Objective)**: the longest you can bear **before it is open again** after stopping.
- **RPO (Recovery Point Objective)**: the longest gap you accept between the last point you can go back to and the accident. In other words, **how much data you can lose**.

Imagine losing your diary. The time until you have a new one and are writing again is the RTO. The pages since you last made a copy are the RPO.

## Step by step

Our made-up bakery backs up its database every day at 3 in the morning. One day it breaks at 10.

::: sketch
```json
{"kind": "frames", "caption": "RPO looks back at what is lost; RTO looks forward to when it opens", "width": 480, "height": 300, "frames": [{"title": "backup at 3:00", "note": "Every day at 3:00 the whole database is copied. After that, **orders keep coming**.", "add": [{"id": "ax", "type": "arrow", "x": 16, "y": 130, "x2": 470, "y2": 130, "tone": "gray"}, {"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 39, "y": 76, "label": "backup", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "leg", "type": "text", "x": 16, "y": 276, "label": "○ orders since the backup", "size": 16, "tone": "gray"}]}, {"title": "failure at 10:00", "note": "The database breaks. The nearest point you can go back to is **3:00**.", "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 39, "y": 76, "label": "backup", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "ink", "fill": "solid"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 314, "y": 76, "label": "failure", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "leg", "type": "text", "x": 16, "y": 276, "label": "○ orders since the backup", "size": 16, "tone": "gray"}], "guess": {"ask": "Go back to the backup. How many hours of orders are gone?", "choices": ["0", "3", "7"], "answer": ["7"]}}, {"title": "looking back: RPO", "note": "**7 hours** of data, from 3:00 to 10:00, are gone. If the goal (RPO) was one hour, a daily backup can't meet it.", "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 39, "y": 76, "label": "backup", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 314, "y": 76, "label": "failure", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "lost", "type": "box", "x": 63, "y": 180, "w": 275, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "lostt", "type": "text", "x": 125, "y": 200, "label": "7 hours of data lost", "size": 16, "tone": "red"}, {"id": "leg", "type": "text", "x": 16, "y": 276, "label": "○ lost orders", "size": 16, "tone": "red"}]}, {"title": "looking forward: RTO", "note": "Starting a new database, loading the backup and checking it took an hour and a half. The goal for this time is the **RTO**.", "remove": ["leg"], "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 39, "y": 76, "label": "backup", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "o0", "type": "circle", "x": 95, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o1", "type": "circle", "x": 142, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o2", "type": "circle", "x": 189, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o3", "type": "circle", "x": 228, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o4", "type": "circle", "x": 264, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o5", "type": "circle", "x": 295, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "o6", "type": "circle", "x": 322, "y": 130, "r": 6, "tone": "red", "fill": "solid"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 314, "y": 76, "label": "failure", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "lost", "type": "box", "x": 63, "y": 180, "w": 275, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "lostt", "type": "text", "x": 125, "y": 200, "label": "7 hours of data lost", "size": 16, "tone": "red"}, {"id": "down", "type": "box", "x": 338, "y": 230, "w": 59, "h": 32, "tone": "yellow", "fill": "solid"}, {"id": "downt", "type": "text", "x": 150, "y": 246, "label": "down for 1:30", "size": 16}, {"id": "op", "type": "line", "x": 397, "y": 116, "x2": 397, "y2": 140, "tone": "blue"}, {"id": "opt", "type": "text", "x": 383, "y": 102, "label": "open", "size": 15, "tone": "blue"}, {"id": "oph", "type": "text", "x": 401, "y": 158, "label": "11:30", "size": 15, "tone": "gray"}], "guess": {"ask": "What if the changes since the backup had been saved every five minutes?", "choices": ["still 7 hours", "5 minutes or less", "nothing at all"], "answer": ["5 minutes or less"]}}, {"title": "saving the changes too", "note": "Replay the log on top of the backup and you get back to **just before the failure**. RDS on AWS uploads its log every five minutes. Being down for less time is another matter and needs a standby.", "remove": ["o0", "o1", "o2", "o3", "o4", "o5", "o6"], "add": [{"id": "bk", "type": "line", "x": 63, "y": 90, "x2": 63, "y2": 140, "tone": "blue"}, {"id": "bkt", "type": "text", "x": 39, "y": 76, "label": "backup", "size": 15, "tone": "blue"}, {"id": "bkh", "type": "text", "x": 49, "y": 158, "label": "3:00", "size": 15, "tone": "gray"}, {"id": "fl", "type": "line", "x": 338, "y": 90, "x2": 338, "y2": 140, "tone": "red"}, {"id": "flt", "type": "text", "x": 314, "y": 76, "label": "failure", "size": 15, "tone": "red"}, {"id": "flh", "type": "text", "x": 320, "y": 158, "label": "10:00", "size": 15, "tone": "gray"}, {"id": "lost", "type": "box", "x": 333, "y": 180, "w": 8, "h": 40, "tone": "red", "fill": "solid"}, {"id": "lostt", "type": "text", "x": 120, "y": 200, "label": "5 minutes lost at most", "size": 16, "tone": "red"}, {"id": "log", "type": "box", "x": 63, "y": 124, "w": 275, "h": 12, "tone": "blue", "fill": "solid"}, {"id": "down", "type": "box", "x": 338, "y": 230, "w": 59, "h": 32, "tone": "yellow", "fill": "solid"}, {"id": "downt", "type": "text", "x": 150, "y": 246, "label": "down for 1:30", "size": 16}, {"id": "op", "type": "line", "x": 397, "y": 116, "x2": 397, "y2": 140, "tone": "blue"}, {"id": "opt", "type": "text", "x": 383, "y": 102, "label": "open", "size": 15, "tone": "blue"}, {"id": "oph", "type": "text", "x": 401, "y": 158, "label": "11:30", "size": 15, "tone": "gray"}]}]}
```
:::

However good the backup, going back takes time, and the orders made after it are gone. To lose less you must save more often. To be down for less time you need a standby already running.

Now let's turn availability into minutes, and work out the figure for a site that needs several parts in a row.

```python
year, month = 365 * 24 * 60, 30 * 24 * 60           # minutes
for nines in (99, 99.9, 99.99, 99.999):
    off = (100 - nines) / 100
    print(f"{nines}%: {year * off:,.1f} min a year, {month * off:.1f} min in 30 days")

chain = 0.9999 * 0.999 * 0.9995                     # load balancer, web server and database must all be up
print(f"all three in a row: {chain:.2%}, {month * (1 - chain):.0f} min in 30 days")
pair = 1 - (1 - 0.999) ** 2                         # one of two web servers is enough
print(f"with two web servers: {0.9999 * pair * 0.9995:.2%}")
```

Output

```text
99%: 5,256.0 min a year, 432.0 min in 30 days
99.9%: 525.6 min a year, 43.2 min in 30 days
99.99%: 52.6 min a year, 4.3 min in 30 days
99.999%: 5.3 min a year, 0.4 min in 30 days
all three in a row: 99.84%, 69 min in 30 days
with two web servers: 99.94%
```

Parts in a row give you less than the weakest of them. Parts side by side give you more. But the sum holds only if **they fail independently**. In the same AZ, or with the same bug, they stop together.

## Where it breaks

- **Each extra nine costs more.** At 99.99% you have four minutes a month, too short for a person to wake up and fix anything. It has to fail over by itself, and that means more servers and more work.
- **A backup you have never restored isn't a backup.** The file may not open, or it may take a day. Restore it for real now and then, and time it.
- **A backup kept in the same place disappears with it.** Keep one copy in another account or another Region.
- **An SLA is more like an insurance payout.** They take something off your bill; they don't make up for the customers you lost.
- **"It is on" and "it works" are different.** If the servers are up but payment fails, to a customer it is down. Measure the share of requests that succeed and you catch this too.

| What you want to decide | Number | How to shrink it |
| --- | --- | --- |
| Time down | RTO | keep a standby running, switch automatically, practice restoring |
| Data lost | RPO | back up often, keep a running log of changes, synchronous replication |
| Everyday reliability | SLO | remove parts you have only one of, release safely |

## Check yourself

::: check
You back up at midnight every day, and restoring takes two hours. The database breaks at 11 p.m. What do you lose?

Up to 23 hours of data, and at least two hours of being open. If your goals were an RPO of 5 minutes and an RTO of 1 hour, you miss both.
:::

::: check
A page needs five outside services, each at 99.9%. Is the page at 99.9%?

No. Multiply 0.999 by itself five times and you get about 99.5%. It improves if the page still shows the rest when one of them fails.
:::
