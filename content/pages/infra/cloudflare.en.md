---
{
  "title": "What Cloudflare Does",
  "summary": "It answers for your name (DNS) and it can stand between visitors and your server (proxy). Turn on the orange cloud and requests pass through it."
}
---
## Why bother?

"Connect the domain to Cloudflare." "Block it with Cloudflare." "Try clearing the Cloudflare cache." It is one name, yet each time it seems to do something else. So what is it?

Cloudflare isn't one thing. It is **a company that sells several jobs together**. At the center there are only two: **DNS**, which answers for your name, and a **proxy**, which stands between visitors and your server and takes requests for it. Caching, blocking attacks and HTTPS are all things it can do because it is standing in between.

## Names first

- **Reverse proxy**: a server that stands in front of yours, takes requests in its place and passes them on only when needed.
- **Origin server**: your own server, which makes the real answer.
- **Edge**: a Cloudflare data center near the visitor.
- **Anycast**: many data centers sharing one IP address. A visitor usually reaches a nearby one.
- **Proxied (orange cloud) and DNS only (gray cloud)**: a switch on each record. On, requests pass through Cloudflare. Off, Cloudflare only tells people the address.
- **WAF (Web Application Firewall)**: a firewall that reads requests and filters out bad ones by rule.
- **DDoS**: an attack that sends an enormous number of requests at once to make a service unusable.

Think of the front desk of a building. With DNS only, the desk answers the phone: "that shop is on the third floor." With the proxy on, visitors come only as far as the desk. It hands out leaflets itself, turns suspicious people away, and passes only what's necessary up to the third floor.

## Where we start

The origin server of our made-up bakery, `example.com`, is 192.0.2.10. The name servers are already Cloudflare's. There is one A record, and its cloud is still **gray (DNS only)**. In the picture, let Cloudflare's address be 203.0.113.80. Both are addresses reserved for examples.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "Gray: it only tells the address. Orange: it stands in between and takes the request", "width": 480, "height": 430, "frames": [{"title": "gray: DNS only", "note": "Ask for the name and it gives **your server's address** (192.0.2.10). The request goes straight to the origin and never passes through Cloudflare.", "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "visitor", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 192.0.2.10", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112, "tone": "gray"}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "gray cloud: DNS only", "size": 15, "tone": "gray", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "origin server", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "req", "type": "text", "x": 64, "y": 104, "label": "GET /logo.png", "size": 16}, {"id": "p1", "type": "arrow", "x": 50, "y": 56, "x2": 50, "y2": 362, "tone": "blue"}], "guess": {"ask": "Turn on the orange cloud. How does the answer for the name change?", "choices": ["still the origin", "Cloudflare's address"], "answer": ["Cloudflare's address"]}}, {"title": "orange: in between", "note": "Now the name's answer is **Cloudflare's address**, so requests come here first. The first time a picture is asked for, it is fetched from the origin and ==a copy is kept==", "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "visitor", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "red"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "orange cloud: proxied", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "origin server", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png copy", "size": 15, "tone": "red"}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "GET /logo.png", "size": 16}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "blue"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "asks the origin", "size": 16, "tone": "blue"}, {"id": "p2", "type": "arrow", "x": 190, "y": 264, "x2": 130, "y2": 362, "tone": "blue"}], "guess": {"ask": "The next visitor wants the same picture. How far does the request go?", "choices": ["as far as Cloudflare", "down to the origin"], "answer": ["as far as Cloudflare"]}}, {"title": "answering from the copy", "note": "A nearby data center answered **straight from the copy**. The origin never even knew. This is the CDN.", "remove": ["p2"], "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "visitor", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "orange cloud: proxied", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "origin server", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png copy", "size": 15, "tone": "red"}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "GET /logo.png", "size": 16}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "blue"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "answered right here", "size": 16, "tone": "blue"}], "guess": {"ask": "Now it is the front page (HTML). With default settings, how far does it go?", "choices": ["as far as Cloudflare", "down to the origin"], "answer": ["down to the origin"]}}, {"title": "HTML goes to the origin", "note": "HTML may differ from person to person, so **by default no copy is kept**. The origin is asked each time.", "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "visitor", "size": 17}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "orange cloud: proxied", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "origin server", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png copy", "size": 15}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "GET /", "size": 16}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "blue"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "asks the origin", "size": 16, "tone": "blue"}, {"id": "p2", "type": "arrow", "x": 190, "y": 264, "x2": 130, "y2": 362, "tone": "blue"}]}, {"title": "stopping bad requests", "note": "An attack is **filtered** at Cloudflare. However many requests come, many data centers share them, and they don't reach the origin.", "remove": ["p2"], "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "attacker", "size": 17, "tone": "red"}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "orange cloud: proxied", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "origin server", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png copy", "size": 15}, {"id": "req", "type": "text", "x": 176, "y": 104, "label": "millions of requests", "size": 16, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 110, "y": 56, "x2": 190, "y2": 146, "tone": "red"}, {"id": "back", "type": "text", "x": 124, "y": 226, "label": "WAF, DDoS: refused", "size": 16, "tone": "red"}], "guess": {"ask": "What if the attacker knows the origin, 192.0.2.10?", "choices": ["still blocked", "goes around"], "answer": ["goes around"]}}, {"title": "closing the way round", "note": "Knowing the address, they can **skip** Cloudflare. So the origin's firewall lets in only what comes from Cloudflare.", "remove": ["back"], "add": [{"id": "vis", "type": "box", "x": 14, "y": 12, "w": 140, "h": 42, "label": "attacker", "size": 17, "tone": "red"}, {"id": "dq", "type": "text", "x": 172, "y": 24, "label": "example.com?", "size": 15, "tone": "gray"}, {"id": "da", "type": "text", "x": 172, "y": 46, "label": "→ 203.0.113.80", "size": 16, "tone": "blue"}, {"id": "cf", "type": "box", "x": 110, "y": 150, "w": 356, "h": 112}, {"id": "cft", "type": "text", "x": 124, "y": 174, "label": "Cloudflare", "size": 18}, {"id": "cfs", "type": "box", "x": 262, "y": 160, "w": 190, "h": 30, "label": "orange cloud: proxied", "size": 15, "tone": "yellow", "fill": "solid"}, {"id": "org", "type": "box", "x": 14, "y": 366, "w": 140, "h": 46, "label": "origin server", "size": 17}, {"id": "oip", "type": "text", "x": 172, "y": 389, "label": "192.0.2.10", "size": 16, "tone": "gray"}, {"id": "copy", "type": "box", "x": 330, "y": 204, "w": 122, "h": 44, "label": "logo.png copy", "size": 15}, {"id": "wall", "type": "box", "x": 6, "y": 344, "w": 300, "h": 80, "tone": "blue"}, {"id": "wt", "type": "text", "x": 172, "y": 412, "label": "Cloudflare only", "size": 15, "tone": "blue"}, {"id": "req", "type": "text", "x": 64, "y": 104, "label": "straight to 192.0.2.10!", "size": 16, "tone": "red"}, {"id": "p1", "type": "arrow", "x": 50, "y": 56, "x2": 50, "y2": 338, "tone": "red"}, {"id": "no", "type": "text", "x": 62, "y": 318, "label": "blocked", "size": 16, "tone": "red"}, {"id": "p2", "type": "arrow", "x": 190, "y": 264, "x2": 130, "y2": 362, "tone": "blue"}]}]}
```
:::

The visitor is at the top, Cloudflare in the middle and your server at the bottom. The lane on the far left doesn't pass through Cloudflare. Watch which way the arrow goes, and how far down.

There is one thing to remember. **Gray, and Cloudflare is a phone book. Orange, and it is a doorkeeper.** The cache and the WAF work only when it is orange.

### HTTPS has two stretches

With the proxy on, there are two encrypted stretches. The SSL/TLS mode decides what happens on the second.

| Mode | Visitor ↔ Cloudflare | Cloudflare ↔ origin | When |
| --- | --- | --- | --- |
| Flexible | HTTPS | **HTTP, not encrypted** | the origin has no certificate; avoid it if you can |
| Full | HTTPS | HTTPS, certificate not checked | the origin made its own certificate |
| Full (strict) | HTTPS | HTTPS, certificate checked | aim for this |

Even with a padlock in the address bar, Flexible sends the second stretch as plain text.

## Why it works

1. **Holding the DNS, it can change the route.** When someone asks for your name and it answers with its own address, visitors come to Cloudflare by themselves. That is why you are told to change name servers.
2. **Standing in between, it can see the requests.** If a thousand people want the same picture, it asks the origin once and answers the rest from its copy.
3. **It is spread out, so it shares the blow.** Even a flood of requests is divided among data centers around the world and never reaches your server.
4. **It hides your server's address.** Ask for the name and you only get Cloudflare's address. A server is hard to hit when you don't know where it is.
5. **In return, every request passes through one company.** If that company stops, your site won't open even though your server is fine. That is the price of the convenience.

## Where it breaks

- **HTML isn't cached by default.** Cloudflare looks at file extensions and keeps copies of pictures, CSS, fonts and the like. HTML and JSON are cached only if you add a rule. Be careful: cache a page made for a logged-in person and someone else may see it.
- **Your server sees a different visitor address.** The origin's log shows Cloudflare's IPs. The real one is in the `CF-Connecting-IP` header. Trust that header only on requests that came from Cloudflare.
- **Anyone who knows the origin's address can go around.** Let only Cloudflare's IPs through the origin's firewall, or use Cloudflare Tunnel. With a tunnel your server opens the connection **from the inside out**, so no door has to be open at all.
- **Only web traffic can pass.** The proxy is for HTTP and HTTPS on a fixed set of ports. Leave records for SSH (port 22) or mail gray. MX and TXT are always DNS only.
- **The padlock and the endless redirect.** With Flexible, if the origin replies "come back over HTTPS", it goes round forever. Raise the mode to Full (strict) and it stops.

## Compared with

| | Answers for the name (DNS) | Stands in between (CDN, proxy) | Runs servers |
| --- | --- | --- | --- |
| Cloudflare | ○ | ○ | small programs such as Workers |
| Route 53 | ○ | no | no |
| CloudFront (AWS) | no | ○ | small functions only |
| Vercel | ○ | ○ (built in for sites you deploy) | ○ |

"Route 53 or Cloudflare?" If you compare only the DNS part, either is plenty. Choose Cloudflare if you also want something in front that filters and serves copies. Route 53 is handier if you often point aliases at things inside AWS. A site on Vercel already has a front layer, so another proxy before it gives you two layers of cache and two places to look when something is wrong.

It is different from a load balancer too. A load balancer shares work **among your own servers**. Cloudflare filters and answers **between the world and your servers**. Many sites use both.

## Check yourself

::: check
You turned on the orange cloud, and `dig example.com` now shows an address that isn't your server's. Is something broken?

No. With the proxy on, Cloudflare answers with its own address, so that requests come to Cloudflare first.
:::

::: check
The CSS appears at once, but the first page (HTML) is slow whenever the origin is slow. Why?

By default Cloudflare doesn't cache HTML, so each request for it goes all the way down to the origin.
:::

::: check
You turned on the proxy to stop an attack, but the attack still hits the server directly. What do you suspect?

The origin's address is known and its firewall lets anyone in. Old DNS records, or a record left gray, often give the address away. Allow only Cloudflare's IPs or use a tunnel, and change the origin's address if you have to.
:::
