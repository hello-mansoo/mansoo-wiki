---
{
  "title": "Why Two Availability Zones",
  "summary": "Let the other zone take over when one goes dark: web servers in both, a standby database, and enough capacity on the side that is left."
}
---
## Why bother?

"We run in two AZs." You hear it a lot. What exactly is there two of, and when one goes dark, what happens in what order? How is that different from just having two servers?

Two servers in one AZ survive the loss of one server. If that AZ loses power, both are gone. **Running in two AZs means that a whole group of data centers can disappear and the rest carries on.** This is called Multi-AZ.

## Names first

- **Multi-AZ**: placing the same role in two or more AZs.
- **Failover**: one side taking over the work when the other stops.
- **Active-active**: both sides work all the time. Web servers are usually set up this way.
- **Active-standby**: one side works while the other writes along and waits. Databases are usually set up this way. The working side is the **primary**, the waiting one the **standby**.
- **Synchronous replication**: saying "saved" only after the standby has written it too.

The web servers are two **branches of a shop**, both open. The database is a **ledger** kept by one person while a second person copies every line. If both changed their own book freely, the books would soon disagree. So only one person writes.

## Where we start

Our made-up bakery, `example.com`, uses two AZs.

- Web servers: one in AZ 1, one in AZ 2. Both serve visitors.
- Database: the primary in AZ 1, the standby in AZ 2. The program connects to a name, `db.example.com`, which now points to the primary in AZ 1.
- Load balancer: every 30 seconds it asks each server "are you all right?", and after two missed answers in a row it stops using that server. Those are the default values of the AWS load balancer.

Now let's cut the power in AZ 1.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "AZ 1 goes dark: requests move, the standby steps up, the name points to a new address", "width": 480, "height": 440, "frames": [{"title": "a normal day", "note": "Both web servers take visitors. The **primary** in AZ 1 takes the writes, and the standby in AZ 2 copies each one at once.", "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "load balancer", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "gray", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "web server 1", "size": 17}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "web server 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "DB primary", "size": 17}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB standby", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 1", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 200, "y": 116, "x2": 140, "y2": 186, "tone": "blue"}, {"id": "q1", "type": "arrow", "x": 121, "y": 234, "x2": 121, "y2": 326, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 330, "y": 234, "x2": 180, "y2": 326, "tone": "blue"}, {"id": "cp", "type": "arrow", "x": 194, "y": 362, "x2": 284, "y2": 362, "tone": "gray", "label": "copy", "size": 15}], "guess": {"ask": "AZ 1 loses power. Does the load balancer know at once?", "choices": ["at once", "after failed checks"], "answer": ["after failed checks"]}}, {"title": "AZ 1 goes dark", "note": "Nobody knows yet. Half the requests go to a dead server and fail. It checks every 30 seconds and needs two failures, so this can last ==about a minute==.", "remove": ["q1", "cp"], "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "load balancer", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "web server 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "web server 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "DB primary", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB standby", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 1", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 200, "y": 116, "x2": 140, "y2": 186, "tone": "red"}, {"id": "q2", "type": "arrow", "x": 330, "y": 234, "x2": 180, "y2": 326, "tone": "red"}]}, {"title": "web on one side", "note": "The load balancer has **dropped** web server 1, so everyone goes to AZ 2. But the database name still points to the dead side.", "remove": ["a1"], "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "load balancer", "size": 17, "tone": "red"}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "web server 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "web server 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "DB primary", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB standby", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 1", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 330, "y": 234, "x2": 180, "y2": 326, "tone": "red"}], "guess": {"ask": "What happens to the database now?", "choices": ["standby takes over", "restore a backup", "a web server does it"], "answer": ["standby takes over"]}}, {"title": "standby steps up", "note": "The standby **becomes the primary**, and DNS changes so the same name points to AZ 2. RDS gives 60 to 120 seconds as typical.", "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "load balancer", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "web server 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "web server 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "dead DB", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "new primary", "size": 17, "tone": "red"}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 2", "size": 17, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 359, "y": 234, "x2": 359, "y2": 326, "tone": "blue"}], "guess": {"ask": "How much of the usual load does AZ 2 carry now?", "choices": ["the same", "twice", "half"], "answer": ["twice"]}}, {"title": "running on one side", "note": "Orders work again. But AZ 2 now carries **twice its usual load**, so each side must be ready to cope alone.", "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "load balancer", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "web server 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "web server 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "dead DB", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "new primary", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 2", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 359, "y": 234, "x2": 359, "y2": 326, "tone": "blue"}]}]}
```
:::

Red is what is down or has just changed; blue is the path requests take. For the web servers it is over once the load balancer drops the dead side. The database needs one step more: the standby becomes the primary, and DNS changes so that the same name points to its address. AWS says this usually takes 60 to 120 seconds in its database service, RDS.

## Why it works

1. **AZs have separate power and lines.** A power cut on one side doesn't spread. Without that, splitting would mean nothing.
2. **Web servers remember nothing.** What they need is in the database, so any of them can answer, and both sides can work at once.
3. **The database is the memory.** Change it separately in two places and the contents drift apart. So one side takes writes and the other copies.
4. **It waits for the copy before it answers.** That way an order that was told "saved" is still there after the switch. This is possible only because AZs are close.
5. **The name stays, the address changes.** A DNS name sits in the middle so that the program doesn't have to be edited.

### Can the side that is left cope?

This is where people slip. When one AZ goes dark, the other has to serve **every** visitor. If a site needs 6 servers at its busiest, how many should there be?

```python
from math import ceil
need = 6                                   # servers that must be alive at the busiest hour
for zones in (1, 2, 3):
    per_zone = need if zones == 1 else ceil(need / (zones - 1))
    left = per_zone * (zones - 1)
    print(f"{zones} AZ: {per_zone} in each, {per_zone * zones} in all, {left} left when one goes dark")
```

Output

```text
1 AZ: 6 in each, 6 in all, 0 left when one goes dark
2 AZ: 6 in each, 12 in all, 6 left when one goes dark
3 AZ: 3 in each, 9 in all, 6 left when one goes dark
```

Three servers in each of two AZs make six, which looks like enough. Lose one AZ and the three that are left are soon swamped. Many teams use three AZs to get the same safety with fewer servers.

## Where it breaks

- **Two web servers, one database.** If the AZ holding the database goes dark, the site stops even though a web server is alive.
- **The standby doesn't help while it waits.** An RDS standby instance doesn't take reads either. To share out reads you add a read replica.
- **The switch is a short break.** Open database connections are cut. The program must reconnect and try again.
- **Some programs memorize the old address.** Depending on its settings, Java may keep a DNS answer until it is restarted. AWS recommends no more than 60 seconds.
- **Mistakes are copied too.** Drop a table by accident and it is gone from the standby at once. Multi-AZ and backups protect you from different accidents.
- **It costs money.** There are more servers and databases, and AWS also charges $0.01 per GB in each direction for data between AZs.

## Compared with

| | Two servers, one AZ | Two AZs | Two Regions |
| --- | --- | --- | --- |
| One server breaks | survives | survives | survives |
| One AZ goes dark | stops | survives | survives |
| The whole Region stops | stops | stops | survives |
| Keeping databases in step | easy | fine (a few ms) | slow, so the copy usually lags a little |
| Effort | small | medium | large |

The uptime AWS commits to differs as well: 99.5% a month for a single server, 99.99% for servers spread over two or more AZs. Over 30 days that is 216 minutes against 4.3. Note what the promise means: if they miss it, they give you credit on the bill. It doesn't mean it will never stop.

## Check yourself

::: check
Both web servers work at once. Why does only one database take writes?

Web servers leave their memory to the database, so any of them gives the same answer. If two databases were changed separately they would drift apart, so one place takes changes and the other copies.
:::

::: check
At its busiest, a site needs 4 servers. How many do you need in all to survive losing one of two AZs? And with three AZs?

With two AZs, one side alone must have 4, so 4 + 4 = 8. With three, the two that are left must have 4 between them, so 2 in each, 6 in all.
:::

::: check
From the moment AZ 1 goes dark until customers can order again, what happens? Say it in order.

Health checks fail. The load balancer drops the web server in AZ 1. The standby database becomes the primary. DNS for the database name changes to the new address. The web server reconnects there.
:::
