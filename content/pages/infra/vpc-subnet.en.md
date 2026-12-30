---
{
  "title": "VPC · Subnet · Route Table",
  "summary": "Build your own network inside the cloud, and use route tables to decide which part of it the internet can reach."
}
---
## Why bother?

You start a database server, and before long strangers are trying to log in. You left it open to the internet. Only your own program needs that database, so why should the whole world be able to reach it?

That is why you first make **a network of your own** in the cloud and divide it into a part the outside can reach and a part it can't. The database and the program hide in the inner part. Only the door for visitors stands in the outer one.

## Names first

- **VPC (Virtual Private Cloud)**: your own virtual network inside the cloud. You choose its range of addresses.
- **Subnet**: one slice of that range. In AWS a subnet belongs to exactly one AZ.
- **Route table**: the signpost that says "for this address, go this way". Each subnet has one.
- **Internet gateway**: the door between the VPC and the internet.
- **Public subnet**: a subnet whose route table has a direct route to the internet gateway. Without that route it is a **private subnet**.
- **NAT gateway**: sends **outgoing** connections out on behalf of a private subnet. It doesn't let in connections that start outside.

Think of a restaurant building. Guests walk into the dining room (public). Only staff go to the kitchen and the safe (private). When the kitchen needs supplies, someone leaves by the back door (NAT), and that door opens only from the inside.

## Step by step

Let's make a VPC, `10.0.0.0/16`, and cut it into subnets. The outside address 198.51.100.20 is one reserved for examples.

::: sketch
```json
{"kind": "frames", "caption": "A route table decides which subnet the outside can reach", "width": 480, "height": 440, "frames": [{"title": "my network", "note": "A **VPC** with the range `10.0.0.0/16`. So far it is an empty building with no way out.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "the internet", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "red"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "red", "size": 16}]}, {"title": "cut into subnets", "note": "The range is cut into two subnets. They have names, but for now **neither** can reach the outside.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "the internet", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "red"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "public 10.0.1.0/24", "size": 15, "tone": "red"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "red"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "private 10.0.21.0/24", "size": 15, "tone": "red"}], "guess": {"ask": "What makes the upper subnet really public?", "choices": ["its name", "a line in a route table", "a bigger server"], "answer": ["a line in a route table"]}}, {"title": "a door and a signpost", "note": "An **internet gateway** is attached, and only the upper table gets a line to it. ==That one line makes a subnet public==.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "the internet", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "internet gateway", "size": 16, "tone": "red"}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "public 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "private 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → internet gateway", "size": 15, "tone": "red"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → none", "size": 15, "tone": "blue"}]}, {"title": "taking visitors", "note": "Only the load balancer stands in the public subnet. Visitors reach it, and it passes requests to the app server inside.", "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "the internet", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "internet gateway", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "public 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "private 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → internet gateway", "size": 15, "tone": "blue"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → none", "size": 15, "tone": "blue"}, {"id": "lb", "type": "box", "x": 308, "y": 154, "w": 136, "h": 42, "label": "load balancer", "size": 16}, {"id": "app", "type": "box", "x": 308, "y": 300, "w": 136, "h": 42, "label": "app server", "size": 16}, {"id": "dbs", "type": "box", "x": 40, "y": 300, "w": 110, "h": 42, "label": "DB", "size": 16}, {"id": "q", "type": "arrow", "x": 304, "y": 321, "x2": 154, "y2": 321, "tone": "gray"}, {"id": "p0", "type": "arrow", "x": 240, "y": 44, "x2": 240, "y2": 56, "tone": "blue"}, {"id": "p1", "type": "arrow", "x": 320, "y": 92, "x2": 368, "y2": 150, "tone": "blue"}, {"id": "p2", "type": "arrow", "x": 376, "y": 196, "x2": 376, "y2": 296, "tone": "blue"}], "guess": {"ask": "What if someone outside goes straight for the database?", "choices": ["it works", "no route, no way in"], "answer": ["no route, no way in"]}}, {"title": "going straight in", "note": "The inner table has **no** line to the outside, so a connection with the outside can't be made.", "remove": ["p2"], "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "the internet", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "internet gateway", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "public 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "private 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → internet gateway", "size": 15, "tone": "blue"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → none", "size": 15, "tone": "red"}, {"id": "lb", "type": "box", "x": 308, "y": 154, "w": 136, "h": 42, "label": "load balancer", "size": 16}, {"id": "app", "type": "box", "x": 308, "y": 300, "w": 136, "h": 42, "label": "app server", "size": 16}, {"id": "dbs", "type": "box", "x": 40, "y": 300, "w": 110, "h": 42, "label": "DB", "size": 16}, {"id": "q", "type": "arrow", "x": 304, "y": 321, "x2": 154, "y2": 321, "tone": "gray"}, {"id": "p0", "type": "arrow", "x": 240, "y": 44, "x2": 240, "y2": 56, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 278, "y": 92, "x2": 278, "y2": 284, "tone": "red"}, {"id": "x", "type": "text", "x": 262, "y": 368, "label": "no route", "tone": "red", "size": 16}], "guess": {"ask": "The app must call a payment company outside. What does it need?", "choices": ["NAT", "move it to public", "another DB"], "answer": ["NAT"]}}, {"title": "a way out only", "note": "A **NAT** gateway stands in the public subnet and the inner table points to it. Connections started inside go out and come back. Nobody outside can start one.", "remove": ["p0", "x"], "add": [{"id": "net", "type": "box", "x": 150, "y": 10, "w": 180, "h": 34, "label": "the internet", "size": 16}, {"id": "vpc", "type": "box", "x": 10, "y": 106, "w": 460, "h": 326, "tone": "blue"}, {"id": "vt", "type": "text", "x": 22, "y": 124, "label": "VPC 10.0.0.0/16", "tone": "blue", "size": 16}, {"id": "igw", "type": "box", "x": 130, "y": 58, "w": 220, "h": 34, "label": "internet gateway", "size": 16}, {"id": "pub", "type": "box", "x": 24, "y": 142, "w": 432, "h": 130, "tone": "gray"}, {"id": "pt", "type": "text", "x": 36, "y": 222, "label": "public 10.0.1.0/24", "size": 15, "tone": "gray"}, {"id": "pri", "type": "box", "x": 24, "y": 288, "w": 432, "h": 130, "tone": "gray"}, {"id": "rt", "type": "text", "x": 36, "y": 368, "label": "private 10.0.21.0/24", "size": 15, "tone": "gray"}, {"id": "pr", "type": "text", "x": 36, "y": 248, "label": "0.0.0.0/0 → internet gateway", "size": 15, "tone": "blue"}, {"id": "rr", "type": "text", "x": 36, "y": 394, "label": "0.0.0.0/0 → NAT", "size": 15, "tone": "red"}, {"id": "lb", "type": "box", "x": 308, "y": 154, "w": 136, "h": 42, "label": "load balancer", "size": 16}, {"id": "app", "type": "box", "x": 308, "y": 300, "w": 136, "h": 42, "label": "app server", "size": 16}, {"id": "dbs", "type": "box", "x": 40, "y": 300, "w": 110, "h": 42, "label": "DB", "size": 16}, {"id": "q", "type": "arrow", "x": 304, "y": 321, "x2": 154, "y2": 321, "tone": "gray"}, {"id": "nat", "type": "box", "x": 180, "y": 154, "w": 104, "h": 42, "label": "NAT", "size": 16, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 340, "y": 298, "x2": 268, "y2": 200, "tone": "red"}, {"id": "p2", "type": "arrow", "x": 232, "y": 152, "x2": 232, "y2": 96, "tone": "red"}, {"id": "p3", "type": "arrow", "x": 240, "y": 56, "x2": 240, "y2": 46, "tone": "red"}]}]}
```
:::

In real setups you repeat this pair in every AZ, so four subnets (two AZs × public and private) is a common shape.

What separates them is not the name but the **route table**. The private subnet's table has two lines. If an address matches both, the narrower block wins, the one with the larger number after the slash. Try it.

```python
import ipaddress
routes = {"10.0.0.0/16": "inside the VPC", "0.0.0.0/0": "NAT gateway"}   # the private subnet's route table

def where(ip):
    hits = [n for n in map(ipaddress.ip_network, routes) if ipaddress.ip_address(ip) in n]
    return routes[str(max(hits, key=lambda n: n.prefixlen))]             # the narrower block wins

for ip in ("10.0.21.7", "198.51.100.20"):
    print(ip, "→", where(ip))
```

Output

```text
10.0.21.7 → inside the VPC
198.51.100.20 → NAT gateway
```

`0.0.0.0/0` means "every other address". If that line points to the internet gateway, the subnet is public. If it points to NAT, or isn't there at all, it is private.

## Where it breaks

- **Subnets that are private in name only.** A name is just a note. If the route table has a line to the internet gateway, the subnet is public.
- **A road and a door are two things.** The route table may open the way while a [security group](/wiki/infra/security-group-ip) still shuts the door. When something can't connect, check both.
- **Leave room in the range.** AWS keeps five addresses in every subnet for itself. A `/24` has 256 addresses, of which you can use 251.
- **Don't overlap with other networks.** If the office network is also `10.0.0.0/16`, then once you join the two, nobody can tell which side an address belongs to.
- **A NAT gateway costs money for every hour it is on and for the data that passes.** If nothing inside needs to go out, you don't need one.

## Check yourself

::: check
What really makes a subnet public or private?

The route table. With a direct route to an internet gateway it is public; without one it is private.
:::

::: check
A program in the private subnet must call a payment company outside, but nobody outside may start a connection to it. What do you use?

Put a NAT gateway in the public subnet and point `0.0.0.0/0` in the private subnet's route table at it. Only connections started inside go out and come back.
:::
