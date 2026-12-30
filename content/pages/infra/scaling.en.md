---
{
  "title": "Scaling Up · Scaling Out",
  "summary": "When visitors pour in: swap in a bigger server, or add more of the same? And the rule that adds and removes them automatically."
}
---
## Why bother?

The bakery's site was on television. Two servers that were plenty are at 90% by lunchtime. Do you swap in a bigger server, or add more of the same? And should they all still be running at ten at night?

The number of visitors can change several times over in a day. If the number of servers stays the same, you overflow at the busy hour and waste money at the quiet one. Scaling means choosing **a rule that keeps on only as much as you need**.

## Names first

- **Scale up**: replace a server with a bigger one. Also called vertical scaling.
- **Scale out**: add more servers of the same kind. Also called horizontal scaling. Removing them is scaling in.
- **Stateless**: a server that keeps no memory of visitors inside itself, so any server can answer.
- **Autoscaling**: changing the number of servers automatically from a measurement. You set a minimum, a maximum and a target.

Scaling up is hiring a stronger cook. Scaling out is calling in more cooks. With several cooks, order slips can't stay in one person's pocket; they go on **a board everyone can see**.

## Step by step

Here is the rule. The target for CPU use is 50%. The number of servers needed is `servers now × CPU now ÷ target CPU`, rounded up. This is the formula Kubernetes gives in its documentation. Keep it between two and eight.

::: sketch
```json
{"kind": "frames", "caption": "The number of servers follows the load to stay near 50% (2 at least, 8 at most)", "width": 480, "height": 330, "frames": [{"title": "9:00: morning", "note": "An ordinary morning. It is under the target and the minimum is two, so **nothing changes**.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "9:00", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU use", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 135, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "45%", "size": 15, "tone": "blue"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 242, "y": 106, "label": "target 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "2 × 45 ÷ 50 = 1.8 → 2", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "server 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "server 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}], "guess": {"ask": "At noon two servers are at 90%. How many next?", "choices": ["3", "4", "8"], "answer": ["4"]}}, {"title": "12:00: lunch", "note": "By lunch the CPU is at 90%. 2 × 90 ÷ 50 = 3.6, rounded up, so it grows to **four**.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "12:00", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU use", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 270, "h": 24, "tone": "red", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "90%", "size": 15, "tone": "red"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 242, "y": 106, "label": "target 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "2 × 90 ÷ 50 = 3.6 → 4", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "server 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "server 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "server 3", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "server 4", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}], "guess": {"ask": "At 13:00 four servers are at 80%. How many next?", "choices": ["5", "7", "8"], "answer": ["7"]}}, {"title": "13:00: even busier", "note": "More visitors still came. 4 × 80 ÷ 50 = 6.4, so there are **seven**. It can grow like this up to eight.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "13:00", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU use", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 240, "h": 24, "tone": "red", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "80%", "size": 15, "tone": "red"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 242, "y": 106, "label": "target 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "4 × 80 ÷ 50 = 6.4 → 7", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "server 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "server 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "server 3", "size": 16, "tone": "ink"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "server 4", "size": 16, "tone": "ink"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "server 5", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "server 6", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "server 7", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}]}, {"title": "15:00: quieter", "note": "When it gets quiet, servers go. 7 × 40 ÷ 50 = 5.6, so **six** stay.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "15:00", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU use", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 120, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "40%", "size": 15, "tone": "blue"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 242, "y": 106, "label": "target 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "7 × 40 ÷ 50 = 5.6 → 6", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "server 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "server 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "server 3", "size": 16, "tone": "ink"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "server 4", "size": 16, "tone": "ink"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "server 5", "size": 16, "tone": "ink"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "server 6", "size": 16, "tone": "ink"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "off", "size": 16, "tone": "gray"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}], "guess": {"ask": "At night six servers are at 10%. How many next?", "choices": ["1", "2", "6"], "answer": ["2"]}}, {"title": "22:00: night", "note": "It is night. The sum gives 1.2, which rounds up to two, and the minimum is two as well. ==It never goes down to one==.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "22:00", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU use", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 30, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "10%", "size": 15, "tone": "blue"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 242, "y": 106, "label": "target 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "6 × 10 ÷ 50 = 1.2 → 2", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "server 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "server 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "off", "size": 16, "tone": "gray"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "off", "size": 16, "tone": "gray"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "off", "size": 16, "tone": "gray"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "off", "size": 16, "tone": "gray"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "empty", "size": 16, "tone": "mute"}]}]}
```
:::

The same rule, run as code. The CPU values are made up for the example.

```python
from math import ceil

def servers(now, cpu, target=50, low=2, high=8):
    return min(high, max(low, ceil(now * cpu / target)))

n = 2
for hour, cpu in ((9, 45), (12, 90), (13, 80), (15, 40), (22, 10)):
    new = servers(n, cpu)
    print(f"{hour}:00  {n} servers, CPU {cpu}% → {new}")
    n = new
```

Output

```text
9:00  2 servers, CPU 45% → 2
12:00  2 servers, CPU 90% → 4
13:00  4 servers, CPU 80% → 7
15:00  7 servers, CPU 40% → 6
22:00  6 servers, CPU 10% → 2
```

There is a reason the target is 50% and not 100%. A new server takes time to start and pass its health checks, and until then the ones already running must carry the extra visitors.

## Where it breaks

- **You can't remove a server that remembers things.** If logins or uploaded files live only inside it, they vanish when it is turned off. Move them to the database, a shared cache or file storage first.
- **The blockage may be the database.** More web servers mean more connections to it. If the database was the slow part, things get slower.
- **Always set a maximum.** When an attack or a bug sends requests flooding in, servers and the bill grow together.
- **Keep the minimum at two or more.** Shrink to one and that one is a single point of failure again.
- **Scaling up has an end.** You can't go past the biggest server, and changing size often means a restart. On the other hand no code has to change, so for a database it is worth trying first.

## Check yourself

::: check
Four servers are at 75% CPU and the target is 50%. How many will there be?

4 × 75 ÷ 50 = 6. It grows to six.
:::

::: check
Why move logins out of server memory before you scale out?

You don't know which server the next request will reach, and servers disappear when you scale in. Only when the memory sits where all can see it can any server answer.
:::
