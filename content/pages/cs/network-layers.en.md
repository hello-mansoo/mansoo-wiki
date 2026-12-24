---
{
  "title": "Network layer models (OSI, TCP/IP)",
  "summary": "Split networking into layers; on the way down, each layer puts its own header in front."
}
---
## Why bother?

What if, for every message a browser sent, it had to handle Wi-Fi radio, the choice of routers and resending lost pieces all by itself? Every program would write the same code again, and switching from Wi-Fi to a cable would mean changing the browser too.

A layer model **splits networking into layers, where each layer only uses the service of the layer right below and serves the layer right above**. Then you can change one layer and leave the others alone.

## Names first

- **Layer**: a unit that takes care of one part of the job. An upper layer doesn't know *how* the layer below works, only *what* it provides.
- **OSI reference model**: the 7-layer model from ISO. From the bottom: physical, data link, network, transport, session, presentation, application. It's mostly used as a frame for explaining.
- **TCP/IP model (Internet protocol suite)**: the 4 layers the internet actually uses. RFC 1122 §1.1.3 divides them into application, transport, internet and link.
- **Header and payload**: the header is the information a layer needs to do its job (addresses, numbers and so on); the payload is everything it got from the layer above.
- **Encapsulation**: putting each layer's header in front on the way down. The receiver removes them from the outside in (decapsulation).
- **IP address**: the address of a computer at the internet layer. A **port** is a 16-bit number at the transport layer saying which program on that computer.

Think of **putting a letter in an envelope and the envelope in a parcel box**. The letter has only the content, the envelope has the recipient's name (the port), and the box has the street address (the IP). The courier looks only at the box, and at the other end it's opened box → envelope → letter.

## Step by step

A program on my computer (192.168.0.10) wants to send 2 bytes (`hi`) over UDP to port 53 on a server (192.0.2.53, an address reserved for documentation). At the start, only the application layer's content `hi` exists. The rule: **on the way down, each layer puts its header in front; the receiver reads and removes the outermost header first.**

::: sketch
```json
{"caption": "'hi' (2 bytes) picks up one header per layer on the way down; the receiver peels them from the outside", "kind": "frames", "width": 800, "height": 430, "frames": [{"title": "app: 'hi'", "add": [{"id": "Lapp", "type": "text", "x": 24, "y": 76, "label": "application · 2 bytes", "tone": "red", "size": 18}, {"id": "appd", "type": "box", "x": 620, "y": 52, "w": 90, "h": 48, "label": "hi", "size": 20, "tone": "red", "fill": "hachure"}, {"id": "dir", "type": "text", "x": 24, "y": 24, "label": "sending ↓", "tone": "mute", "size": 19}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "What the program sends: 'hi' (68 69)", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "Where to: port 53 at 192.0.2.53", "size": 19}], "note": "A program on my computer (192.168.0.10) wants to send **'hi', 2 bytes**, to port 53 on a server (192.0.2.53). The application layer only decides the content.", "guess": {"ask": "With the 8-byte UDP header added, how many bytes in all?", "choices": ["2", "10", "30"], "answer": ["10"]}}, {"title": "transport: UDP header", "add": [{"id": "Lapp", "type": "text", "x": 24, "y": 76, "label": "application · 2 bytes", "tone": "mute", "size": 18}, {"id": "appd", "type": "box", "x": 620, "y": 52, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "Ludp", "type": "text", "x": 24, "y": 146, "label": "transport (UDP) · 10 bytes", "tone": "red", "size": 18}, {"id": "udpu", "type": "box", "x": 470, "y": 122, "w": 142, "h": 48, "label": "UDP header 8", "size": 19, "tone": "red"}, {"id": "udpd", "type": "box", "x": 620, "y": 122, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "UDP header: ports 50000 → 53 · length 10 · checksum 0", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "c3 50 00 35 00 0a 00 00", "size": 19}], "note": "The transport layer (UDP) puts an **8-byte header** in front: source and destination ports, length and checksum, 2 bytes each. Now it's ==10 bytes==.", "guess": {"ask": "With the 20-byte IP header added, how many bytes in all?", "choices": ["22", "30", "40"], "answer": ["30"]}}, {"title": "internet: IP header", "add": [{"id": "Ludp", "type": "text", "x": 24, "y": 146, "label": "transport (UDP) · 10 bytes", "tone": "mute", "size": 18}, {"id": "udpu", "type": "box", "x": 470, "y": 122, "w": 142, "h": 48, "label": "UDP header 8", "size": 19}, {"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "internet (IPv4) · 30 bytes", "tone": "red", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP header 20", "size": 19, "tone": "red"}, {"id": "ipu", "type": "box", "x": 470, "y": 192, "w": 142, "h": 48, "label": "UDP header 8", "size": 19}, {"id": "ipd", "type": "box", "x": 620, "y": 192, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "IP header: total length 30 · TTL 64 · next layer 17 (UDP)", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "192.168.0.10 → 192.0.2.53", "size": 19}], "note": "The internet layer (IPv4) puts a 20-byte header in front of the **whole** 10-byte UDP piece. Next-layer number **17** marks 'UDP inside'. Now it's ==30 bytes==."}, {"title": "link: into a frame", "add": [{"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "internet (IPv4) · 30 bytes", "tone": "mute", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP header 20", "size": 19}, {"id": "Llink", "type": "text", "x": 24, "y": 286, "label": "link", "tone": "red", "size": 18}, {"id": "linklh", "type": "box", "x": 170, "y": 262, "w": 122, "h": 48, "label": "link header", "size": 19, "tone": "red"}, {"id": "linki", "type": "box", "x": 300, "y": 262, "w": 162, "h": 48, "label": "IP header 20", "size": 19}, {"id": "linku", "type": "box", "x": 470, "y": 262, "w": 142, "h": 48, "label": "UDP header 8", "size": 19}, {"id": "linkd", "type": "box", "x": 620, "y": 262, "w": 90, "h": 48, "label": "hi", "size": 20, "fill": "hachure"}, {"id": "linklt", "type": "box", "x": 718, "y": 262, "w": 62, "h": 48, "label": "end", "size": 20, "tone": "red"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "Wrapped in a link-layer frame (Ethernet, Wi-Fi)", "tone": "red", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "The frame's shape depends on the link type", "size": 19}], "note": "The link layer puts the 30 bytes in an Ethernet or Wi-Fi **frame** and sends it. Frame shapes differ by link, so it's drawn as plain boxes. Routers pick the way using only the frame and the IP header."}, {"title": "receiver: remove frame", "add": [{"id": "Llink", "type": "text", "x": 24, "y": 286, "label": "link", "tone": "blue", "size": 18}, {"id": "linklh", "type": "box", "x": 170, "y": 262, "w": 122, "h": 48, "label": "link header", "size": 19, "tone": "blue"}, {"id": "linklt", "type": "box", "x": 718, "y": 262, "w": 62, "h": 48, "label": "end", "size": 20, "tone": "blue"}, {"id": "dir", "type": "text", "x": 24, "y": 24, "label": "receiving ↑", "tone": "blue", "size": 19}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "The receiver's link layer removes the frame", "tone": "blue", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "and hands the 30 bytes inside to IP", "size": 19}], "note": "Now the receiving side, going back up from the bottom. The link layer **removes the frame** and hands the 30 bytes inside to IP.", "guess": {"ask": "Next-layer number 17 in the IP header means hand it to…?", "choices": ["TCP", "UDP", "HTTP"], "answer": ["UDP"]}}, {"title": "read the IP header", "add": [{"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "internet (IPv4) · 30 bytes", "tone": "blue", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP header 20", "size": 19, "tone": "blue"}, {"id": "Llink", "type": "text", "x": 24, "y": 286, "label": "link", "tone": "mute", "size": 18}, {"id": "linklh", "type": "box", "x": 170, "y": 262, "w": 122, "h": 48, "label": "link header", "size": 19, "tone": "gray"}, {"id": "linklt", "type": "box", "x": 718, "y": 262, "w": 62, "h": 48, "label": "end", "size": 20, "tone": "gray"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "IP reads its header: next layer 17 = UDP", "tone": "blue", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "→ strips the header, passes 10 bytes to UDP", "size": 19}], "note": "IP reads only its own header. The next-layer number is **17**, so it belongs to UDP. IP ==strips== its 20-byte header and passes the remaining 10 bytes to UDP.", "guess": {"ask": "How does UDP pick the program that gets 'hi'?", "choices": ["destination port", "source port", "IP address"], "answer": ["destination port"]}}, {"title": "read the UDP header", "add": [{"id": "appd", "type": "box", "x": 620, "y": 52, "w": 90, "h": 48, "label": "hi", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "Ludp", "type": "text", "x": 24, "y": 146, "label": "transport (UDP) · 10 bytes", "tone": "blue", "size": 18}, {"id": "udpu", "type": "box", "x": 470, "y": 122, "w": 142, "h": 48, "label": "UDP header 8", "size": 19, "tone": "blue"}, {"id": "Lip", "type": "text", "x": 24, "y": 216, "label": "internet (IPv4) · 30 bytes", "tone": "mute", "size": 18}, {"id": "ipi", "type": "box", "x": 300, "y": 192, "w": 162, "h": 48, "label": "IP header 20", "size": 19, "tone": "gray"}, {"id": "linki", "type": "box", "x": 300, "y": 262, "w": 162, "h": 48, "label": "IP header 20", "size": 19, "tone": "gray"}, {"id": "det0", "type": "text", "x": 24, "y": 352, "label": "UDP reads its header: destination port 53", "tone": "blue", "size": 19}, {"id": "det1", "type": "text", "x": 24, "y": 388, "label": "→ hands 'hi' to the program on port 53", "size": 19}], "note": "UDP reads its header. Seeing destination port **53**, it hands just 'hi' to the program that opened that port. The header added last was the first one peeled off."}]}
```
:::

Each row is what one layer sees. Red is the header that layer just added; gray is a header the receiver has already removed. The byte counts and header values in the picture come from the bytes the code below builds.

Let's build the actual bytes.

```python
import struct

app = b"hi"                                            # what the application layer sends
udp = struct.pack("!HHHH", 50000, 53, 8 + len(app), 0) + app
                     # ↑ UDP header (RFC 768): source port, destination port, length, checksum, 2 bytes each

def checksum(b):                                       # IPv4 header checksum
    s = sum(struct.unpack("!10H", b))
    while s >> 16:
        s = (s & 0xFFFF) + (s >> 16)
    return ~s & 0xFFFF

src, dst = bytes([192, 168, 0, 10]), bytes([192, 0, 2, 53])
hdr = struct.pack("!BBHHHBBH4s4s", 0x45, 0, 20 + len(udp), 1, 0, 64, 17, 0, src, dst)
                     # ↑ IPv4 header (20 bytes, no options): version+length, total length, TTL 64, next layer 17 (UDP) …
hdr = hdr[:10] + struct.pack("!H", checksum(hdr)) + hdr[12:]
ip = hdr + udp

for name, data in [("app", app), ("UDP", udp), ("IPv4", ip)]:
    print(f"{name:4} {len(data):2} bytes  {data.hex(' ')}")

ihl = (ip[0] & 0x0F) * 4                               # receiving side: peel from the outside in
proto = ip[9]
sport, dport, length, _ = struct.unpack("!HHHH", ip[ihl:ihl + 8])
print("IP header length", ihl, "· next layer", proto, "· destination port", dport, "· data", ip[ihl + 8:])
```

Output

```text
app   2 bytes  68 69
UDP  10 bytes  c3 50 00 35 00 0a 00 00 68 69
IPv4 30 bytes  45 00 00 1e 00 01 00 00 40 11 f7 e6 c0 a8 00 0a c0 00 02 35 c3 50 00 35 00 0a 00 00 68 69
IP header length 20 · next layer 17 · destination port 53 · data b'hi'
```

- In the UDP line, the first two bytes (`c3 50`) are 50000 and the next two (`00 35`) are 53. Eight bytes were **added** in front of the content (`68 69`).
- In the IPv4 line, 20 more bytes were **added** in front of the whole 10-byte UDP piece. The byte `11` (17 in decimal) marks "UDP inside".

## Why it works

1. Each layer **reads only its own header**. A router picks the next hop from the IP address alone, so it doesn't need to know whether the content is HTTP or DNS.
2. So changing one layer leaves the layers above and below alone. Swap Wi-Fi for a cable and the IP header and everything inside it stay the same.
3. To hand data to the right upper layer, the receiver needs a header saying what's inside. IP's next-layer number and the transport layer's port do that.
4. The price is **header overhead**. Above, sending 2 bytes of content took 30 bytes. The smaller the message, the bigger the share of headers.

## Where it breaks

- **Layers aren't cleanly separate**: RFC 1122 §1.3.1 calls strict layering an imperfect model. A home router's address translation (NAT) and firewalls are IP-layer devices, yet they look at ports too.
- **Where TLS fits**: TLS sits above TCP and below HTTP, so it's unclear which of the 4 layers it belongs to. Rather than the layer names, look at who uses whose service.
- **OSI layers 5 and 6**: the TCP/IP model has no separate session or presentation layer. RFC 1122 §1.1.3 explains that the internet's application layer covers the work of OSI's top two layers (presentation and application).

## Compared with

| OSI 7 layers | TCP/IP 4 layers | Examples |
|---|---|---|
| application, presentation, session | application | HTTP, DNS |
| transport | transport | TCP, UDP |
| network | internet | IP |
| data link, physical | link | Ethernet, Wi-Fi |

Adding and removing headers follows the same order as a stack. The link frame added last comes off first, and the UDP header added first comes off last.

::: fold
**If you know JavaScript**

With `fetch()`, a developer decides only the application layer (the request line and headers). The operating system and network equipment handle the layers below. As an object, it looks like `{ ip: { udp: { data: "hi" } } }`, and you open it from the outermost shell in.
:::

## Check yourself

::: check
Why can a router forward a packet without knowing whether it's an HTTP request or a DNS query?

A router picks the next hop from the IP header (the destination address) alone. The UDP or TCP header and the content inside are carried along untouched as payload.
:::

::: check
When the receiving computer gets the 30 bytes, which two pieces of information decide which program gets `hi`?

The next-layer number 17 in the IP header (hand it to UDP) and the destination port 53 in the UDP header (hand it to the program that opened that port).
:::

::: check
Without looking, list the 7 OSI layers and the 4 TCP/IP layers from the bottom up, and draw lines between the ones that match.

Physical and data link → link, network → internet, transport → transport, session, presentation and application → application.
:::
