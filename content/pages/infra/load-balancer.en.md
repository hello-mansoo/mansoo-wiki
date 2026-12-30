---
{
  "title": "Load Balancer · Health Check",
  "summary": "One address takes the requests and hands them to servers that are alive. It learns who is alive by asking at regular intervals."
}
---
## Why bother?

You now have three servers. Which address do you give your visitors? And if server 2 stops, what happens to the people who were given server 2's address?

Visitors shouldn't have to know how many servers there are or which are alive. So you put one part in front that **takes requests at a single address and passes each to a server that works**. That is the load balancer.

## Names first

- **Load balancer**: the part that shares incoming requests among several servers.
- **Target**: a server that receives them. A set of targets is a target group.
- **Round robin**: giving one to each in turn. It is the default of the AWS Application Load Balancer (ALB).
- **Health check**: sending each server a request at a fixed interval to see whether it answers.
- **Layer 4 and layer 7**: L4 looks only at IP and port. L7 reads the HTTP request, so it can send `/api` one way and `/images` another.

It works like the ticket machine at a bank. You take a number without knowing how many counters are open, and nobody is called to a counter with no clerk.

## Step by step

Requests go to three servers in turn. The numbers are the requests each server received. Partway through, server 2 stops.

::: sketch
```json
{"kind": "frames", "caption": "Server 2 stops: a short spell of failures, then it is taken out, then it slowly returns", "width": 480, "height": 330, "frames": [{"title": "one to each in turn", "note": "Requests 1, 2 and 3 went to servers 1, 2 and 3 **in turn**.", "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "load balancer", "size": 17}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 50, "y": 212, "label": "server 1", "size": 17}, {"id": "n1", "type": "text", "x": 79, "y": 246, "label": "1", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92}, {"id": "t2", "type": "text", "x": 206, "y": 212, "label": "server 2", "size": 17}, {"id": "n2", "type": "text", "x": 235, "y": 246, "label": "2", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 240, "y": 118, "x2": 240, "y2": 186, "tone": "blue"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 362, "y": 212, "label": "server 3", "size": 17}, {"id": "n3", "type": "text", "x": 391, "y": 246, "label": "3", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}], "guess": {"ask": "Server 2 has just stopped. Where does request 5 go?", "choices": ["to server 2, and fails", "to server 3"], "answer": ["to server 2, and fails"]}}, {"title": "it doesn't know yet", "note": "Request 4 went to server 1, 5 to the dead server 2, and 6 to server 3. **Visitor 5 saw an error**.", "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "load balancer", "size": 17}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 50, "y": 212, "label": "server 1", "size": 17}, {"id": "n1", "type": "text", "x": 70, "y": 246, "label": "1, 4", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92, "tone": "red", "fill": "hachure"}, {"id": "t2", "type": "text", "x": 206, "y": 212, "label": "server 2", "size": 17, "tone": "red"}, {"id": "n2", "type": "text", "x": 235, "y": 246, "label": "2", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 240, "y": 118, "x2": 240, "y2": 186, "tone": "red"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 362, "y": 212, "label": "server 3", "size": 17}, {"id": "n3", "type": "text", "x": 382, "y": 246, "label": "3, 6", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}, {"id": "c", "type": "text", "x": 149, "y": 308, "label": "failed request: number 5", "size": 16, "tone": "red"}]}, {"title": "two failures, taken out", "note": "Two checks in a row failed, so server 2 is **taken out**. From request 7 on, servers 1 and 3 take turns.", "remove": ["a2"], "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "load balancer", "size": 17, "tone": "red"}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 50, "y": 212, "label": "server 1", "size": 17}, {"id": "n1", "type": "text", "x": 51, "y": 246, "label": "1, 4, 7, 9", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92, "tone": "red", "fill": "hachure"}, {"id": "t2", "type": "text", "x": 206, "y": 212, "label": "server 2", "size": 17, "tone": "red"}, {"id": "n2", "type": "text", "x": 235, "y": 246, "label": "2", "size": 17, "tone": "blue"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 362, "y": 212, "label": "server 3", "size": 17}, {"id": "n3", "type": "text", "x": 358, "y": 246, "label": "3, 6, 8, 10", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}, {"id": "c", "type": "text", "x": 140, "y": 308, "label": "health check: failed, failed", "size": 16, "tone": "red"}], "guess": {"ask": "Server 2 is back. Does one good check put it back?", "choices": ["yes, right away", "it needs several"], "answer": ["it needs several"]}}, {"title": "five successes, back in", "note": "After **five** good checks in a row it is back. Requests 11, 12 and 13 go to the three servers in turn again.", "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "visitors", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "load balancer", "size": 17}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 50, "y": 212, "label": "server 1", "size": 17}, {"id": "n1", "type": "text", "x": 37, "y": 246, "label": "1, 4, 7, 9, 11", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92, "tone": "red"}, {"id": "t2", "type": "text", "x": 206, "y": 212, "label": "server 2", "size": 17, "tone": "red"}, {"id": "n2", "type": "text", "x": 221, "y": 246, "label": "2, 12", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 240, "y": 118, "x2": 240, "y2": 186, "tone": "blue"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 362, "y": 212, "label": "server 3", "size": 17}, {"id": "n3", "type": "text", "x": 344, "y": 246, "label": "3, 6, 8, 10, 13", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}, {"id": "c", "type": "text", "x": 143, "y": 308, "label": "health check: 5 successes", "size": 16, "tone": "blue"}]}]}
```
:::

After the server stops, requests keep going there until the load balancer finds out. So **how often it asks, and how many failures it waits for**, decide how long visitors see errors. The ALB defaults are these.

| Setting | Default | Meaning |
| --- | --- | --- |
| Interval | 30 seconds | asks once every 30 seconds |
| To take it out | 2 | two failures in a row |
| To put it back | 5 | five successes in a row |

It is quick to remove and slow to return. A server that comes back and falls over again shouldn't get visitors right away.

## Where it breaks

- **The check is too shallow.** If it only asks for the front page, a server may say "fine" while its database is cut off. Ask too deeply, all the way into the database, and one slow moment there takes out every server at once. Asking whether the server itself can work is a safe middle.
- **When all fail, all get traffic.** If every registered server is unhealthy, the ALB ignores health and sends requests to all of them. It bets that the check may be what is wrong.
- **Memory kept on a server gets mixed up.** Keep a cart in server 1's memory and it looks empty when the next request lands on server 3. Keep it in the database or a shared cache.
- **The load balancer's address can change.** A cloud load balancer grows with the traffic, and its IPs change as it does. So don't write down an IP; point to the name you were given with a [CNAME or an alias](/wiki/infra/dns-records).
- **A single load balancer is a weak spot too.** The cloud ones can run a node in each AZ. Turn on at least two AZs.

## Check yourself

::: check
With an interval of 30 seconds and two failures needed, how long do requests keep going to a server that has stopped?

It has to fail two checks in a row, starting with the next one, so roughly 30 seconds to a minute. A shorter interval cuts that, but a server that was only slow for a moment may be dropped too.
:::

::: check
After adding a load balancer, people say they are sometimes logged out. What do you suspect first?

Whether the login is kept in one server's memory. When a request lands on another server, that server doesn't know the visitor. Move sessions to the database or a shared cache.
:::
