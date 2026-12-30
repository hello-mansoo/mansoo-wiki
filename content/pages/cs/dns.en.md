---
{
  "title": "DNS lookups",
  "summary": "To turn a name into an IP address, follow referrals down from the root, and cache each answer for its TTL."
}
---
## Why bother?

You type `www.example.com` into the address bar. How does your computer know where that server is?

Packets on the internet travel by number (IP address) only. People remember names, and servers move house and change numbers. Putting every name in the world into one server's table would make that server carry every question and every change. DNS (Domain Name System) solves this by **splitting names into a tree, handing each part to its owner (delegation), and caching answers for a set time**.

## Names first

- **Domain name space**: the tree of names branching from the root. The name `www.example.com.` is the spot you reach reading right to left: root (the final dot) → `com` → `example` → `www`. One piece between dots (a label) is at most 63 bytes, and the whole name at most 255 bytes (RFC 1035 §2.3.4).
- **Resource record (RR)**: one line of information attached to a name. Types include A (an IPv4 address), NS (the server in charge of that zone) and CNAME (an alias) (§3.2.2).
- **Authoritative name server**: a server that holds a zone's records itself. For zones below it, it says "ask that server" with an NS record. That hand-off is a **delegation** (and the answer that carries it is a referral).
- **Resolver**: the program that takes a question and goes around the name servers to find the answer (RFC 1034 §2.4).
- **Recursive and iterative queries**: recursive means whoever receives the question finds the answer all the way for you; iterative means it sends you back with "ask over there", and the asker follows (§2.3, §4.3.1).
- **TTL (Time To Live)**: how long, in seconds, a record may stay in a cache (§3.6).

Think of DNS as **finding someone through information desks**. Head office (the root) only says "go to the com building", the com building's desk says "go to the example floor", and only the example floor gives you the desk number. And you jot down every direction in a notebook (the cache).

## Step by step

At first the resolver's cache is empty. Each server knows just one thing. The root knows "`com.` is the com server's", the com server knows "`example.com.` is the example server's", and the example server knows "`www.example.com.` has A = 192.0.2.10, TTL 300 seconds". 192.0.2.10 is from an address block set aside for documentation (RFC 5737). We ask for the same name at 0, 10 and 400 seconds.

::: sketch
```json
{"caption": "A DNS lookup: root → com → example at 0 s, the cache at 10 s, straight to the example server at 400 s", "kind": "frames", "width": 900, "height": 580, "frames": [{"title": "0 s: question", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 0 s", "tone": "red", "size": 22}, {"id": "hresolver", "type": "box", "x": 40, "y": 46, "w": 140, "h": 40, "label": "resolver", "size": 19}, {"id": "lresolver", "type": "line", "x": 110, "y": 92, "x2": 110, "y2": 352, "tone": "mute"}, {"id": "hroot", "type": "box", "x": 455, "y": 46, "w": 130, "h": 40, "label": "root", "size": 19}, {"id": "lroot", "type": "line", "x": 520, "y": 92, "x2": 520, "y2": 352, "tone": "mute"}, {"id": "hcom", "type": "box", "x": 600, "y": 46, "w": 130, "h": 40, "label": "com server", "size": 19}, {"id": "lcom", "type": "line", "x": 665, "y": 92, "x2": 665, "y2": 352, "tone": "mute"}, {"id": "hexample", "type": "box", "x": 740, "y": 46, "w": 150, "h": 40, "label": "example server", "size": 19}, {"id": "lexample", "type": "line", "x": 815, "y": 92, "x2": 815, "y2": 352, "tone": "mute"}, {"id": "q", "type": "text", "x": 124, "y": 112, "label": "my computer: IP of www.example.com?", "tone": "red", "size": 19}, {"id": "sep", "type": "line", "x": 20, "y": 372, "x2": 880, "y2": 372, "tone": "mute"}, {"id": "ch", "type": "text", "x": 30, "y": 396, "label": "resolver cache (name → value · time left)", "tone": "mute", "size": 18}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "(empty)", "tone": "mute", "size": 19}], "note": "My computer asks the resolver for the IP of `www.example.com`. The resolver's **cache is empty**, so it has to search from the top.", "guess": {"ask": "The cache is empty. Whom does the resolver ask first?", "choices": ["root", "com server", "example server"], "answer": ["root"]}}, {"title": "root", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 0 s", "size": 22}, {"id": "q", "type": "text", "x": 124, "y": 112, "label": "my computer: IP of www.example.com?", "size": 19}, {"id": "a0", "type": "arrow", "x": 116, "y": 160, "x2": 514, "y2": 160, "tone": "red"}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 514, "y": 196, "x2": 116, "y2": 196, "tone": "red"}, {"id": "t1", "type": "text", "x": 124, "y": 182, "label": "referral: com. → com server", "tone": "red", "size": 18}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com server · 172800 s left", "tone": "red", "size": 19}], "note": "The resolver asks the **root**. The root doesn't know the answer; it only gives a ==referral==: 'for com., ask the com server'. The resolver writes that in its cache.", "guess": {"ask": "Whom does it ask next?", "choices": ["root", "com server", "example server"], "answer": ["com server"]}}, {"title": "com server", "add": [{"id": "a0", "type": "arrow", "x": 116, "y": 160, "x2": 514, "y2": 160}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "www.example.com A?", "size": 18}, {"id": "a1", "type": "arrow", "x": 514, "y": 196, "x2": 116, "y2": 196}, {"id": "t1", "type": "text", "x": 124, "y": 182, "label": "referral: com. → com server", "size": 18}, {"id": "a2", "type": "arrow", "x": 116, "y": 232, "x2": 659, "y2": 232, "tone": "red"}, {"id": "t2", "type": "text", "x": 124, "y": 218, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a3", "type": "arrow", "x": 659, "y": 268, "x2": 116, "y2": 268, "tone": "red"}, {"id": "t3", "type": "text", "x": 124, "y": 254, "label": "referral: example.com. → example", "tone": "red", "size": 18}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com server · 172800 s left", "size": 19}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example server · 172800 s left", "tone": "red", "size": 19}], "note": "The **com server** doesn't answer either; it refers on: 'for example.com., ask the example server'. That goes in the cache too."}, {"title": "example server", "add": [{"id": "a2", "type": "arrow", "x": 116, "y": 232, "x2": 659, "y2": 232}, {"id": "t2", "type": "text", "x": 124, "y": 218, "label": "www.example.com A?", "size": 18}, {"id": "a3", "type": "arrow", "x": 659, "y": 268, "x2": 116, "y2": 268}, {"id": "t3", "type": "text", "x": 124, "y": 254, "label": "referral: example.com. → example", "size": 18}, {"id": "a4", "type": "arrow", "x": 116, "y": 304, "x2": 809, "y2": 304, "tone": "red"}, {"id": "t4", "type": "text", "x": 124, "y": 290, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a5", "type": "arrow", "x": 809, "y": 340, "x2": 116, "y2": 340, "tone": "red"}, {"id": "t5", "type": "text", "x": 124, "y": 326, "label": "answer: A 192.0.2.10 · TTL 300", "tone": "red", "size": 18}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example server · 172800 s left", "size": 19}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · 300 s left", "tone": "red", "size": 19}], "note": "The **example server** owns this name, so it knows: A record 192.0.2.10, TTL 300 seconds. The resolver caches the answer and hands it to my computer. ==3 servers== asked.", "guess": {"ask": "Same question 10 s later. How many servers get asked?", "choices": ["0", "1", "3"], "answer": ["0"]}}, {"title": "10 s: cache", "remove": ["a0", "a1", "t1", "a2", "t2", "a3", "t3", "a4", "t4", "a5", "t5"], "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 10 s", "tone": "red", "size": 22}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "cached → answered at once, asked 0", "tone": "red", "size": 19}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com server · 172790 s left", "size": 19}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example server · 172790 s left", "size": 19}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · 290 s left", "size": 19}], "note": "10 seconds later the same question comes. The answer has **290 seconds** left, so the resolver asks no one and answers from the cache.", "guess": {"ask": "At 400 s, what happens to the www answer (TTL 300)?", "choices": ["still usable", "expired"], "answer": ["expired"]}}, {"title": "400 s: expired", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 400 s", "tone": "red", "size": 22}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "answer expired, referral kept", "tone": "red", "size": 19}, {"id": "c0", "type": "text", "x": 40, "y": 434, "label": "com. → com server · 172400 s left", "size": 19}, {"id": "c1", "type": "text", "x": 40, "y": 472, "label": "example.com. → example server · 172400 s left", "size": 19}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · expired 100 s ago", "tone": "gray", "size": 19}], "note": "Now it's 400 seconds. The answer ran out at 300, so it has ==expired==. But the example.com. referral still has **172400 seconds** left.", "guess": {"ask": "So where does the lookup start again?", "choices": ["root", "com server", "example server"], "answer": ["example server"]}}, {"title": "400 s: straight to example", "add": [{"id": "time", "type": "text", "x": 20, "y": 26, "label": "t = 400 s", "size": 22}, {"id": "a0", "type": "arrow", "x": 116, "y": 160, "x2": 809, "y2": 160, "tone": "red"}, {"id": "t0", "type": "text", "x": 124, "y": 146, "label": "www.example.com A?", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 809, "y": 196, "x2": 116, "y2": 196, "tone": "red"}, {"id": "t1", "type": "text", "x": 124, "y": 182, "label": "answer: A 192.0.2.10 · TTL 300", "tone": "red", "size": 18}, {"id": "c2", "type": "text", "x": 40, "y": 510, "label": "www.example.com. → 192.0.2.10 · 300 s left", "tone": "red", "size": 19}, {"id": "sum", "type": "text", "x": 30, "y": 552, "label": "servers asked: 0 s → 3 · 10 s → 0 · 400 s → 1", "tone": "blue", "size": 19}], "note": "So the resolver skips the root and the com server and asks **the example server directly**. The new answer lasts until 700. The cache lets it start again from the lowest referral it still holds."}]}
```
:::

The left vertical line is the resolver, the three on the right are name servers. Arrows are questions and answers, and the area at the bottom is the resolver's cache. The picture is simplified. Real referrals carry the servers' names (NS) together with their addresses (glue records, §4.2.1), and the resolver starts out knowing the root servers' addresses from a configuration file (§5.3.2).

Here's the same flow, imitated in code. The referrals' TTL of 172800 seconds is an example value.

```python
SERVERS = {   # what each server knows: zone → (kind, value, TTL seconds)
    "root":           {"com.": ("referral", "com server", 172800)},
    "com server":     {"example.com.": ("referral", "example server", 172800)},
    "example server": {"www.example.com.": ("answer", "192.0.2.10", 300)},
}
cache = {}                                   # name → (value, expiry time)

def resolve(name, now):
    if name in cache and cache[name][1] > now:
        return cache[name][0], ["cache"]
    asked, server = [], "root"
    for zone in ["example.com.", "com."]:    # start from the lowest referral still cached
        if zone in cache and cache[zone][1] > now:
            server = cache[zone][0]
            break
    while True:
        asked.append(server)
        zone = next(z for z in SERVERS[server] if name.endswith(z))
        kind, value, ttl = SERVERS[server][zone]
        cache[zone if kind == "referral" else name] = (value, now + ttl)
        if kind == "answer":
            return value, asked
        server = value

for now in [0, 10, 400]:
    ip, asked = resolve("www.example.com.", now)
    print(f"{now:>3} s: {ip}  asked {asked}")
```

Output

```text
  0 s: 192.0.2.10  asked ['root', 'com server', 'example server']
 10 s: 192.0.2.10  asked ['cache']
400 s: 192.0.2.10  asked ['example server']
```

I also built the question message that actually goes over the wire (RFC 1035 §4.1.1 header, §4.1.2 question).

```python
import struct
header = struct.pack("!HHHHHH", 0x1234, 0x0100, 1, 0, 0, 0)   # ID, flags (RD=1), 1 question
qname = b"".join(bytes([len(p)]) + p.encode() for p in "www.example.com".split(".")) + b"\x00"
msg = header + qname + struct.pack("!HH", 1, 1)               # QTYPE 1(A), QCLASS 1(IN)
print(len(msg), "bytes:", msg.hex(" "))
```

Output

```text
33 bytes: 12 34 01 00 00 01 00 00 00 00 00 00 03 77 77 77 07 65 78 61 6d 70 6c 65 03 63 6f 6d 00 00 01 00 01
```

The name goes in as "length + letters" instead of dots. The bytes `03 77 77 77` are the three letters www, the seven letters starting after `07` are example, and the final `00` byte is the root. The RD (Recursion Desired) flag is the recursive request: "please find it all the way".

## Where it breaks

- **A changed address doesn't show up at once**: even after the owner changes the address, a resolver that cached it keeps the old answer until the TTL runs out. The [TTL page](/wiki/infra/dns-ttl) follows when everyone has switched, and what to do first to move a server without a gap.
- **Names that don't exist**: response code (RCODE) 3 means "no such name (Name Error)" (RFC 1035 §4.1.1).
- **UDP 512 bytes**: a UDP message without extensions is at most 512 bytes. A longer answer sets the TC (truncated) flag (§4.2.1), and the asker asks again over TCP. Today's resolvers say in their question that they can take bigger UDP answers, using the EDNS(0) extension (RFC 6891 §4.3, §6.2.3).
- **Forgery**: plain DNS answers carry no signature, so you can be handed a fake IP. Over HTTPS, the fake server can't present a certificate for the domain, so it gets caught at TLS.

::: fold
**If you know JavaScript**

In Node.js, `dns.lookup()` uses the operating system's facility (including the hosts file and OS settings), while `dns.resolve4()` always sends a DNS question over the network (Node.js docs). So a name that's only in the hosts file can resolve with `lookup` but not with `resolve4`. Python's `socket.getaddrinfo()` takes the same operating-system path as `lookup`.
:::

## Check yourself

::: check
Why did the 400-second question start at the example server instead of the root?

The `www.example.com.` answer expired after its 300-second TTL, but the `example.com.` referral has a TTL of 172800 seconds and was still cached. The resolver starts from the lowest referral left in its cache.
:::

::: check
After answering at 0 s, the example server stops. What happens if you ask for the same name at 100 s and at 400 s?

At 100 s you get an answer: the 300-second TTL hasn't run out, so the cache replies. At 400 s the cached answer has expired and the example server must be asked, but it doesn't reply, so by the basic rules the lookup fails.
:::

::: check
Without looking, write the question name (QNAME) bytes for `mail.example.com` in hex.

`04 6d 61 69 6c 07 65 78 61 6d 70 6c 65 03 63 6f 6d 00`. mail has four letters, so it starts with 04.
:::
