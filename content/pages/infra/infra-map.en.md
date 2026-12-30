---
{
  "title": "Infrastructure, One Part at a Time",
  "summary": "Every part of a setup was added to stop one failure of the picture before it. Start with one server and add them in order."
}
---
## Why bother?

Your site runs fine on your laptop, so you open a cloud console to put it online. Regions, zones, VPCs, load balancers, name servers and CDNs all arrive at once. Do you need to know all of this?

If you start by memorizing names, they blur together. These parts were never one set. **Each was added to stop one failure of the picture before it.** So this page starts with a single server and asks, each time something breaks, which part gets added. Once you know the order, you can also say "we don't need that one yet."

## Names first

- **Infrastructure**: everything your code needs to run and to be reached: computers, networks, names and storage.
- **Cloud**: renting computers in someone else's data center and paying for what you use, instead of buying them.
- **Instance**: one server rented in the cloud.
- **Single point of failure (SPOF)**: a part whose failure stops everything. This is the real subject of the page.
- **Origin server**: the server that makes the real answer, behind any cache or proxy.

Think of a small restaurant growing. One person takes orders and cooks. Then there is a separate cook, then two cooks, then someone at the door to seat people, then a second kitchen in the next neighborhood. No restaurant hires the person at the door first.

## Where we start

A made-up bakery has a site, `example.com`. One server (192.0.2.10) holds both the web program and the database. Customers still type the number. That address is reserved for examples in documents (RFC 5737).

The site works like this, but it has four weak spots. People must remember a number, the web program and the database fight over one machine, everything stops when that machine stops, and it is slow for people far away.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "Each part is added to stop one failure of the picture before it", "width": 480, "height": 470, "frames": [{"title": "one server", "note": "Visitors come in by number. The web program and the database share **one machine**. The site does work.", "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "visitor", "size": 17}, {"id": "toweb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 262}, {"id": "web", "type": "box", "x": 160, "y": 266, "w": 160, "h": 100}, {"id": "webt", "type": "text", "x": 197, "y": 298, "label": "one server", "size": 17}, {"id": "webu", "type": "text", "x": 206, "y": 332, "label": "web + DB", "size": 17, "tone": "blue"}, {"id": "ip", "type": "text", "x": 252, "y": 160, "label": "192.0.2.10", "tone": "blue", "size": 16}], "guess": {"ask": "What lets people type example.com instead of a number?", "choices": ["DNS", "load balancer", "CDN"], "answer": ["DNS"]}}, {"title": "give it a name", "note": "**DNS** turns the name into the number. The server can move and people keep using the same name.", "remove": ["ip"], "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "visitor", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17, "tone": "red"}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34, "tone": "red"}, {"id": "toweb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 262}, {"id": "web", "type": "box", "x": 160, "y": 266, "w": 160, "h": 100}, {"id": "webt", "type": "text", "x": 197, "y": 298, "label": "one server", "size": 17}, {"id": "webu", "type": "text", "x": 206, "y": 332, "label": "web + DB", "size": 17, "tone": "blue"}]}, {"title": "database apart", "note": "Web and database are apart. They stop fighting over memory, and now the web server ==can be doubled== on its own.", "remove": ["webt", "webu"], "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "visitor", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "toweb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 262}, {"id": "web", "type": "box", "x": 175, "y": 266, "w": 130, "h": 46, "label": "web server", "size": 17}, {"id": "db", "type": "box", "x": 175, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17, "tone": "red"}, {"id": "w1", "type": "arrow", "x": 240, "y": 312, "x2": 240, "y2": 386, "tone": "red"}], "guess": {"ask": "Now there will be two web servers. What shares out the requests?", "choices": ["DNS", "load balancer", "DB"], "answer": ["load balancer"]}}, {"title": "two web servers", "note": "The **load balancer** sends requests only to servers that are alive. One can stop and the site stays up.", "remove": ["toweb"], "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "visitor", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "tolb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 166}, {"id": "lb", "type": "box", "x": 130, "y": 168, "w": 220, "h": 42, "label": "load balancer", "size": 17, "tone": "red"}, {"id": "l1", "type": "arrow", "x": 210, "y": 210, "x2": 130, "y2": 262}, {"id": "l2", "type": "arrow", "x": 270, "y": 210, "x2": 350, "y2": 262}, {"id": "web", "type": "box", "x": 60, "y": 266, "w": 130, "h": 46, "label": "web server 1", "size": 17}, {"id": "web2", "type": "box", "x": 290, "y": 266, "w": 130, "h": 46, "label": "web server 2", "size": 17, "tone": "red"}, {"id": "db", "type": "box", "x": 175, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17}, {"id": "w1", "type": "arrow", "x": 125, "y": 312, "x2": 210, "y2": 386}, {"id": "w2", "type": "arrow", "x": 355, "y": 312, "x2": 270, "y2": 386}], "guess": {"ask": "The building holding both servers loses power. What happens to the site?", "choices": ["it stays up", "everything stops"], "answer": ["everything stops"]}}, {"title": "spread over two zones", "note": "Spread it over two separate places (**zones**), with a standby database. If one goes dark, the other takes over.", "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "visitor", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "tolb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 166}, {"id": "lb", "type": "box", "x": 130, "y": 168, "w": 220, "h": 42, "label": "load balancer", "size": 17}, {"id": "l1", "type": "arrow", "x": 210, "y": 210, "x2": 130, "y2": 262}, {"id": "l2", "type": "arrow", "x": 270, "y": 210, "x2": 350, "y2": 262}, {"id": "za", "type": "box", "x": 14, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zb", "type": "box", "x": 248, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zat", "type": "text", "x": 24, "y": 250, "label": "AZ 1", "tone": "red", "size": 15}, {"id": "zbt", "type": "text", "x": 424, "y": 250, "label": "AZ 2", "tone": "red", "size": 15}, {"id": "web", "type": "box", "x": 60, "y": 266, "w": 130, "h": 46, "label": "web server 1", "size": 17}, {"id": "web2", "type": "box", "x": 290, "y": 266, "w": 130, "h": 46, "label": "web server 2", "size": 17}, {"id": "db", "type": "box", "x": 60, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17}, {"id": "db2", "type": "box", "x": 290, "y": 390, "w": 130, "h": 46, "label": "DB standby", "size": 17, "tone": "red"}, {"id": "w1", "type": "arrow", "x": 125, "y": 312, "x2": 125, "y2": 386}, {"id": "w2", "type": "arrow", "x": 310, "y": 312, "x2": 180, "y2": 388}, {"id": "copy", "type": "arrow", "x": 192, "y": 420, "x2": 286, "y2": 420, "tone": "red", "label": "copy", "size": 15}], "guess": {"ask": "Visitors far away say it is slow. What goes in front?", "choices": ["DB", "CDN", "DNS"], "answer": ["CDN"]}}, {"title": "something in front", "note": "A **CDN and proxy** answers close to the visitor. Files such as pictures are served right there, and bad traffic is stopped there too.", "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "visitor", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "tocdn", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 90, "tone": "red"}, {"id": "cdn", "type": "box", "x": 130, "y": 92, "w": 220, "h": 42, "label": "CDN and proxy", "size": 17, "tone": "red"}, {"id": "tolb", "type": "arrow", "x": 240, "y": 134, "x2": 240, "y2": 166}, {"id": "lb", "type": "box", "x": 130, "y": 168, "w": 220, "h": 42, "label": "load balancer", "size": 17}, {"id": "l1", "type": "arrow", "x": 210, "y": 210, "x2": 130, "y2": 262}, {"id": "l2", "type": "arrow", "x": 270, "y": 210, "x2": 350, "y2": 262}, {"id": "za", "type": "box", "x": 14, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zb", "type": "box", "x": 248, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zat", "type": "text", "x": 24, "y": 250, "label": "AZ 1", "tone": "gray", "size": 15}, {"id": "zbt", "type": "text", "x": 424, "y": 250, "label": "AZ 2", "tone": "gray", "size": 15}, {"id": "web", "type": "box", "x": 60, "y": 266, "w": 130, "h": 46, "label": "web server 1", "size": 17}, {"id": "web2", "type": "box", "x": 290, "y": 266, "w": 130, "h": 46, "label": "web server 2", "size": 17}, {"id": "db", "type": "box", "x": 60, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17}, {"id": "db2", "type": "box", "x": 290, "y": 390, "w": 130, "h": 46, "label": "DB standby", "size": 17}, {"id": "w1", "type": "arrow", "x": 125, "y": 312, "x2": 125, "y2": 386}, {"id": "w2", "type": "arrow", "x": 310, "y": 312, "x2": 180, "y2": 388}, {"id": "copy", "type": "arrow", "x": 192, "y": 420, "x2": 286, "y2": 420, "tone": "blue", "label": "copy", "size": 15}]}]}
```
:::

A request travels from top to bottom. Red marks the part that is new in that step. Here is each part beside the trouble it prevents.

| Part added | What it prevents | More |
| --- | --- | --- |
| DNS | Remembering a number, and telling everyone again whenever the server moves | [From buying a domain to a live site](/wiki/infra/domain-to-site) |
| A separate database | Web and database fighting over one machine's memory and CPU | [VPCs and subnets](/wiki/infra/vpc-subnet) |
| Two web servers and a load balancer | One stopped web server ending everything | [Load balancers and health checks](/wiki/infra/load-balancer) |
| A second zone | One data center's power cut taking it all down | [Why two zones](/wiki/infra/multi-az) |
| CDN and proxy | Slow pages far away, and the origin taking every hit | [What Cloudflare does](/wiki/infra/cloudflare) |

## Why it works

1. **Parts stop sooner or later.** Disks fail, power goes out, a new version has a bug.
2. **When a part you have only one of stops, everything stops.** That is a single point of failure, so those are the parts you double first.
3. **Two servers need something to share out the work.** A visitor can't know which server is alive. The load balancer does that job.
4. **Two servers need one shared memory.** If a cart is kept only on server 1, it is gone when the next request lands on server 2. That is why the database moved out first.
5. **Every part has a price.** It costs money, and it adds settings to manage and places to break. Add one only when you can name the failure it stops.

## Where it breaks

- **Don't add everything on day one.** For a site with a hundred visitors a day, one server and a daily backup may be the better choice. Decide first how long you can afford to be down.
- **Two servers in the same place.** If both sit in one zone, both go down with it.
- **Look for what is still single.** You may have two web servers but one database, one person who gets the domain renewal notice, and one payment card.
- **A replica is not a backup.** Data deleted by mistake is deleted on the replica too. Keep a separate copy you can go back to.

## Compared with

:::: compare
::: col
**Assembling the parts yourself (AWS, Google Cloud, Azure)**

- You choose zones, subnets and load balancers one by one
- You can build the exact shape you want
- Setup and upkeep are yours too
:::
::: col
**Renting it assembled (a hosting service such as Vercel)**

- You push code; they run the servers, the sharing out and the CDN
- There is less to choose
- The domain and its DNS records are still your job
:::
::::

## Check yourself

::: check
Adding a second web server also made a load balancer necessary. Why?

A visitor can't tell which server is alive or less busy. Something has to take requests at one address and hand them to a server that is working.
:::

::: check
In the last picture, which parts are still single? Find at least one.

For example, the DNS company, the CDN company and the region. The database also accepts writes in only one place at a time. How far you go depends on how long you can be down and what you can spend.
:::

::: check
Draw it without looking: visitor, DNS, CDN, load balancer, two web servers and two databases, from top to bottom. Beside each, write one line on what fails without it.

Compare with the table above. A part you couldn't give a reason for is the page to read next.
:::
