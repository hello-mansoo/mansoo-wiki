---
{
  "title": "IP addresses, ports and CIDR",
  "summary": "An IP address numbers a computer, a port numbers a program inside it, and CIDR names a block of addresses that share their first bits."
}
---
## Why bother?

To send a parcel you need the recipient's address. The internet is the same: for data to arrive, you must say exactly **which computer** and **which program on it**.

One address is often not enough, though. Say you want a server firewall or a cloud security group to "let in only the computers in our office". You can't list hundreds of addresses one per line, so you need **a way to write a whole block of addresses in one line**.

Have you seen something like `10.0.0.0/16` in a security group? If you can say right away how many addresses it holds and whether your laptop's address is inside it, you're done with this page. Let's look at the three tools in turn: IP addresses, ports and CIDR.

## Names first

- **IP address**: a number that points to a computer (strictly, to one network connection) at the internet layer. The IPv4 addresses this page mostly uses are **32 bits** long. RFC 791 §2.3 says addresses are "fixed length of four octets (32 bits)".
- **Octet**: a group of 8 bits. The four parts of an IPv4 address, split by dots, are one octet each, so each part holds 0 to 255. This way of writing it is called dotted decimal.
- **Network part and host part**: RFC 791 says an address "begins with a network number, followed by local address (called the 'rest' field)". Addresses that share the front part are on the same network. A host is a computer attached to a network.
- **CIDR (Classless Inter-Domain Routing)**: writing how many bits are the network part after the address, as a slash and a number (`/n`). RFC 4632 §3.1 puts a decimal value between 0 and 32 after the slash and calls it "the number of significant bits". That front part is the **prefix**.
- **Netmask**: a 32-bit value whose first n bits are 1 and the rest 0. A prefix of length 24 has the netmask 255.255.255.0.
- **Port**: a number that picks which program inside one computer gets the data. RFC 6335 says ports are 16-bit numbers, so they run from 0 to 65535.
- **Socket address**: an IP address and a port joined by a colon. For example, `192.168.10.37:443`. The RFC 9293 glossary defines a socket as "the concatenation of an Internet Address with a TCP port".
- **Private address**: the three blocks RFC 1918 sets aside for networks inside a company or a home. Routes to them aren't announced on the internet, so nobody outside can reach them directly. Other addresses are often called public addresses.

As an everyday picture, think of an **apartment address**. The building number is the network part, the unit number is the host part, and the room inside the home is the port. Homes in the same building share the building number, and the courier (a router) finds the building first, then the unit.

::: sketch
```json
{"caption": "192.168.10.37:443 as an apartment address: building = network, unit = host, room = port", "kind": "frames", "width": 860, "height": 410, "frames": [{"title": "building = network", "add": [{"id": "roofL", "type": "line", "x": 40, "y": 96, "x2": 220, "y2": 40}, {"id": "roofR", "type": "line", "x": 220, "y": 40, "x2": 400, "y2": 96}, {"id": "bldg", "type": "box", "x": 40, "y": 96, "w": 360, "h": 300}, {"id": "bname", "type": "text", "x": 60, "y": 128, "label": "Building 192.168.10", "tone": "blue", "size": 22}, {"id": "u0", "type": "box", "x": 58, "y": 160, "w": 96, "h": 56, "label": "#1", "size": 20}, {"id": "u1", "type": "box", "x": 172, "y": 160, "w": 96, "h": 56, "label": "#2", "size": 20}, {"id": "u2", "type": "box", "x": 286, "y": 160, "w": 96, "h": 56, "label": "#3", "size": 20}, {"id": "u3", "type": "box", "x": 58, "y": 236, "w": 96, "h": 56, "label": "…", "size": 20}, {"id": "u4", "type": "box", "x": 172, "y": 236, "w": 96, "h": 56, "label": "#37", "size": 20}, {"id": "u5", "type": "box", "x": 286, "y": 236, "w": 96, "h": 56, "label": "…", "size": 20}, {"id": "u6", "type": "box", "x": 58, "y": 312, "w": 96, "h": 56, "label": "#200", "size": 20}, {"id": "u7", "type": "box", "x": 172, "y": 312, "w": 96, "h": 56, "label": "…", "size": 20}, {"id": "u8", "type": "box", "x": 286, "y": 312, "w": 96, "h": 56, "label": "#254", "size": 20}, {"id": "addr", "type": "text", "x": 440, "y": 60, "label": "192.168.10.37", "size": 26}, {"id": "l1", "type": "text", "x": 440, "y": 112, "label": "192.168.10 → building (network)", "tone": "blue", "size": 20}], "note": "Read the IP address **192.168.10.37** like an apartment address. The first 24 bits, **192.168.10**, are the ==building number==. Every home in the same building shares this part.", "guess": {"ask": "Which part of the address picks unit 37?", "choices": ["first 24 bits", "last 8 bits"], "answer": ["last 8 bits"]}}, {"title": "unit = host", "add": [{"id": "bname", "type": "text", "x": 60, "y": 128, "label": "Building 192.168.10", "size": 22}, {"id": "u4", "type": "box", "x": 172, "y": 236, "w": 96, "h": 56, "label": "#37", "tone": "red", "fill": "solid", "size": 20}, {"id": "l1", "type": "text", "x": 440, "y": 112, "label": "192.168.10 → building (network)", "size": 20}, {"id": "l2", "type": "text", "x": 440, "y": 152, "label": "37 → unit (host)", "tone": "red", "size": 20}], "note": "The last 8 bits, **37**, are the ==unit number==. They pick one home inside the building. This building has 256 units, #0 to #255.", "guess": {"ask": "Inside unit 37, which room is the HTTPS server in?", "choices": ["22", "80", "443"], "answer": ["443"]}}, {"title": "room = port", "add": [{"id": "addr", "type": "text", "x": 440, "y": 60, "label": "192.168.10.37:443", "tone": "red", "size": 26}, {"id": "l2", "type": "text", "x": 440, "y": 152, "label": "37 → unit (host)", "size": 20}, {"id": "l3", "type": "text", "x": 440, "y": 192, "label": "443 → room (port)", "tone": "red", "size": 20}, {"id": "inside", "type": "box", "x": 430, "y": 228, "w": 404, "h": 136}, {"id": "insideT", "type": "text", "x": 444, "y": 254, "label": "Rooms inside unit #37", "tone": "mute", "size": 18}, {"id": "r0", "type": "box", "x": 444, "y": 282, "w": 120, "h": 62, "label": "22 SSH", "size": 18}, {"id": "r1", "type": "box", "x": 572, "y": 282, "w": 120, "h": 62, "label": "80 HTTP", "size": 18}, {"id": "r2", "type": "box", "x": 700, "y": 282, "w": 120, "h": 62, "label": "443 HTTPS", "tone": "red", "fill": "solid", "size": 18}], "note": "A home has several rooms, and the port number is the ==room number==. An HTTPS server lives in room 443. So the socket address **192.168.10.37:443** means 'building 192.168.10, unit 37, room 443'.", "guess": {"ask": "Does 192.168.11.5 live in building 192.168.10?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "same building or not", "remove": ["inside", "insideT", "r0", "r1", "r2"], "add": [{"id": "u4", "type": "box", "x": 172, "y": 236, "w": 96, "h": 56, "label": "#37", "tone": "gray", "size": 20}, {"id": "u6", "type": "box", "x": 58, "y": 312, "w": 96, "h": 56, "label": "#200", "tone": "blue", "fill": "solid", "size": 20}, {"id": "addr", "type": "text", "x": 440, "y": 60, "label": "192.168.10.37:443", "size": 26}, {"id": "l1", "type": "text", "x": 440, "y": 112, "label": "192.168.10 → building (network)", "tone": "gray", "size": 20}, {"id": "l2", "type": "text", "x": 440, "y": 152, "label": "37 → unit (host)", "tone": "gray", "size": 20}, {"id": "l3", "type": "text", "x": 440, "y": 192, "label": "443 → room (port)", "tone": "gray", "size": 20}, {"id": "near", "type": "text", "x": 440, "y": 232, "label": "192.168.10.200 → same building", "tone": "blue", "size": 20}, {"id": "farT", "type": "text", "x": 440, "y": 272, "label": "192.168.11.5 → another building", "size": 20}, {"id": "roofL2", "type": "line", "x": 500, "y": 334, "x2": 620, "y2": 302}, {"id": "roofR2", "type": "line", "x": 620, "y": 302, "x2": 740, "y2": 334}, {"id": "far", "type": "box", "x": 500, "y": 334, "w": 240, "h": 60, "label": "Building 192.168.11", "size": 18}], "note": "**192.168.10.200** has the same first 24 bits, so it's unit 200 in the same building. **192.168.11.5** has a different building number (192.168.11), so it lives elsewhere. Routers carry mail between buildings."}]}
```
:::

The picture fits exactly only when the prefix is 24 bits. Change the prefix length and the line between building and unit moves. That's the next picture.

## Where we start

My laptop, behind the home router, has the address **192.168.10.37**. On the laptop, a web server program waits for connections on port 443. So that program's socket address is written `192.168.10.37:443`.

Here are the four parts in binary:

| Part (octet) | Decimal | 8 binary digits | How |
|---|---|---|---|
| first | 192 | 11000000 | 128 + 64 |
| second | 168 | 10101000 | 128 + 32 + 8 |
| third | 10 | 00001010 | 8 + 2 |
| fourth | 37 | 00100101 | 32 + 4 + 1 |

We haven't picked a prefix length yet, so we don't know where the network part ends. Two questions: how many addresses are in the block 192.168.10.0/24, and are 192.168.10.200 and 192.168.11.5 inside it?

Well-known port numbers are kept in a table by an organisation called IANA. Port 22 is SSH, 53 is DNS, 80 is HTTP and 443 is HTTPS. The operating system keeps a table of service names and numbers too, so you can look a number up by name.

```python
import socket

for name in ("ssh", "domain", "http", "https"):
    print(name, socket.getservbyname(name, "tcp"))   # look up a well-known port by name
```

Output

```text
ssh 22
domain 53
http 80
https 443
```

DNS's service name is domain, which is also how port 53 appears in the IANA table.

## Step by step

One rule. **With a prefix of length n, addresses whose first n bits match form one block, and the block holds 2 multiplied by itself (32 − n) times.** Each bit left over can be 0 or 1, which doubles the count. Two multiplied by itself 24 times is written small and raised, as 2²⁴, or as 2^24. We grow the prefix /8 → /16 → /24 → /32, then look at /0 at the end.

::: sketch
```json
{"caption": "Shading the first n bits (the network part) of 192.168.10.37 to read the /8, /16, /24, /32 and /0 blocks", "kind": "frames", "width": 960, "height": 440, "frames": [{"title": "one address", "add": [{"id": "ldec", "type": "text", "x": 20, "y": 52, "label": "address", "tone": "mute", "size": 18}, {"id": "d0", "type": "box", "x": 118, "y": 30, "w": 190, "h": 44, "label": "192", "size": 24}, {"id": "d1", "type": "box", "x": 324, "y": 30, "w": 190, "h": 44, "label": "168", "size": 24}, {"id": "d2", "type": "box", "x": 530, "y": 30, "w": 190, "h": 44, "label": "10", "size": 24}, {"id": "d3", "type": "box", "x": 736, "y": 30, "w": 190, "h": 44, "label": "37", "size": 24}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "Four parts split by dots, each 0 to 255", "size": 21}], "note": "An IPv4 address like **192.168.10.37** is four parts split by dots. Each part holds 0 to 255; 255 is the largest number you can write with 8 binary digits.", "guess": {"ask": "How do you write 192 as 8 binary digits?", "choices": ["11000000", "10101000", "00001010"], "answer": ["11000000"]}}, {"title": "spread into 32 bits", "add": [{"id": "lbits", "type": "text", "x": 20, "y": 116, "label": "bits", "tone": "mute", "size": 18}, {"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b24", "type": "box", "x": 736, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b25", "type": "box", "x": 760, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b26", "type": "box", "x": 784, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b27", "type": "box", "x": 808, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b28", "type": "box", "x": 832, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b29", "type": "box", "x": 856, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b30", "type": "box", "x": 880, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b31", "type": "box", "x": 904, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "Each part = 8 bits (an octet) → 4 × 8 = 32 bits", "tone": "red", "size": 21}], "note": "Write each part as 8 binary digits and you get ==32 boxes==. The first part, 192, is 128 + 64, so it's ==11000000==; the last part, 37, is 32 + 4 + 1, so it's ==00100101==. The computer treats these 32 bits as one number.", "guess": {"ask": "How many addresses are in the /8 block?", "choices": ["8", "256", "16,777,216"], "answer": ["16,777,216"]}}, {"title": "/8", "add": [{"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 308, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "network 8 bits", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 324, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 324, "y": 174, "label": "host 24 bits", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "block 192.0.0.0/8", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "netmask 255.0.0.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "2²⁴ = 16,777,216 addresses (24 bits left)", "size": 21}], "note": "**/8** means 'the first 8 bits are the network part'. Every address with the same blue boxes is in one block. The other 24 bits can be anything, so the block holds 2²⁴ = ==16,777,216 addresses==.", "guess": {"ask": "How many addresses are in the /16 block?", "choices": ["16", "65,536", "16,777,216"], "answer": ["65,536"]}}, {"title": "/16", "add": [{"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 514, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "network 16 bits", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 530, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 530, "y": 174, "label": "host 16 bits", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "block 192.168.0.0/16", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "netmask 255.255.0.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "2¹⁶ = 65,536 addresses (16 bits left)", "size": 21}], "note": "**/16** shades the first 16 bits. The block is **192.168.0.0/16**, with 2¹⁶ = ==65,536 addresses==. It's exactly the private block 192.168/16 from RFC 1918.", "guess": {"ask": "What is the network address of the /24 block?", "choices": ["192.168.10.0", "192.168.0.0", "192.168.10.37"], "answer": ["192.168.10.0"]}}, {"title": "/24", "add": [{"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 720, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "network 24 bits", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 736, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 736, "y": 174, "label": "host 8 bits", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "block 192.168.10.0/24", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "netmask 255.255.255.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "2⁸ = 256 addresses (8 bits left)", "size": 21}], "note": "**/24** shades the first 24 bits. The block is **192.168.10.0/24** and the netmask is 255.255.255.0. The 8 bits left make 2⁸ = ==256 addresses==. Each 8 more shaded bits cut the block to 1/256.", "guess": {"ask": "How many addresses are in the /32 block?", "choices": ["0", "1", "32"], "answer": ["1"]}}, {"title": "/32", "remove": ["bhost", "thost"], "add": [{"id": "b24", "type": "box", "x": 736, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b25", "type": "box", "x": 760, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b26", "type": "box", "x": 784, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b27", "type": "box", "x": 808, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b28", "type": "box", "x": 832, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b29", "type": "box", "x": 856, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b30", "type": "box", "x": 880, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b31", "type": "box", "x": 904, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 926, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "network 32 bits", "tone": "blue", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "block 192.168.10.37/32", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "netmask 255.255.255.255", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "2⁰ = 1 address (0 bits left)", "size": 21}], "note": "**/32** shades all 32 boxes. No bits are left, so 2⁰ = ==1 address==: just this one. This is how you write 'just this one address' as a CIDR block.", "guess": {"ask": "How many addresses are in 0.0.0.0/0?", "choices": ["0", "1", "4,294,967,296"], "answer": ["4,294,967,296"]}}, {"title": "/0", "remove": ["bnet", "tnet"], "add": [{"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b24", "type": "box", "x": 736, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b25", "type": "box", "x": 760, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b26", "type": "box", "x": 784, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b27", "type": "box", "x": 808, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b28", "type": "box", "x": 832, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b29", "type": "box", "x": 856, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "b30", "type": "box", "x": 880, "y": 96, "w": 22, "h": 40, "label": "0", "size": 18}, {"id": "b31", "type": "box", "x": 904, "y": 96, "w": 22, "h": 40, "label": "1", "size": 18}, {"id": "bhost", "type": "line", "x": 118, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 118, "y": 174, "label": "host 32 bits", "tone": "mute", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "block 0.0.0.0/0", "tone": "red", "size": 22}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "netmask 0.0.0.0", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "2³² = 4,294,967,296 addresses (all of IPv4)", "size": 21}], "note": "**/0** shades nothing. No bit is checked, so all 2³² = ==4,294,967,296== IPv4 addresses are in. That's why **0.0.0.0/0** means 'the whole internet'.", "guess": {"ask": "Is 192.168.10.200 inside 192.168.10.0/24?", "choices": ["inside", "outside"], "answer": ["inside"]}}, {"title": "same block? (1)", "add": [{"id": "b0", "type": "box", "x": 118, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b1", "type": "box", "x": 142, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b2", "type": "box", "x": 166, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b3", "type": "box", "x": 190, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b4", "type": "box", "x": 214, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b5", "type": "box", "x": 238, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b6", "type": "box", "x": 262, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b7", "type": "box", "x": 286, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b8", "type": "box", "x": 324, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b9", "type": "box", "x": 348, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b10", "type": "box", "x": 372, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b11", "type": "box", "x": 396, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b12", "type": "box", "x": 420, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b13", "type": "box", "x": 444, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b14", "type": "box", "x": 468, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b15", "type": "box", "x": 492, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b16", "type": "box", "x": 530, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b17", "type": "box", "x": 554, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b18", "type": "box", "x": 578, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b19", "type": "box", "x": 602, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b20", "type": "box", "x": 626, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b21", "type": "box", "x": 650, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b22", "type": "box", "x": 674, "y": 96, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "b23", "type": "box", "x": 698, "y": 96, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "bnet", "type": "line", "x": 118, "y": 152, "x2": 720, "y2": 152, "tone": "blue"}, {"id": "tnet", "type": "text", "x": 118, "y": 174, "label": "network 24 bits", "tone": "blue", "size": 18}, {"id": "bhost", "type": "line", "x": 736, "y": 152, "x2": 926, "y2": 152, "tone": "gray"}, {"id": "thost", "type": "text", "x": 736, "y": 174, "label": "host 8 bits", "tone": "mute", "size": 18}, {"id": "ltest", "type": "text", "x": 20, "y": 234, "label": "test", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 118, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c1", "type": "box", "x": 142, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c2", "type": "box", "x": 166, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c3", "type": "box", "x": 190, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c4", "type": "box", "x": 214, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c5", "type": "box", "x": 238, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c6", "type": "box", "x": 262, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c7", "type": "box", "x": 286, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c8", "type": "box", "x": 324, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c9", "type": "box", "x": 348, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c10", "type": "box", "x": 372, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c11", "type": "box", "x": 396, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c12", "type": "box", "x": 420, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c13", "type": "box", "x": 444, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c14", "type": "box", "x": 468, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c15", "type": "box", "x": 492, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c16", "type": "box", "x": 530, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c17", "type": "box", "x": 554, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c18", "type": "box", "x": 578, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c19", "type": "box", "x": 602, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c20", "type": "box", "x": 626, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c21", "type": "box", "x": 650, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c22", "type": "box", "x": 674, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c23", "type": "box", "x": 698, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "blue", "fill": "solid", "size": 18}, {"id": "c24", "type": "box", "x": 736, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c25", "type": "box", "x": 760, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c26", "type": "box", "x": 784, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c27", "type": "box", "x": 808, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c28", "type": "box", "x": 832, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c29", "type": "box", "x": 856, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c30", "type": "box", "x": 880, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c31", "type": "box", "x": 904, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "i0", "type": "text", "x": 20, "y": 292, "label": "block 192.168.10.0/24", "size": 21}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "testing 192.168.10.200", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "The first 24 bits all match → inside the block", "tone": "blue", "size": 22}], "note": "Back to **/24**. To see whether **192.168.10.200** is in the block, compare only the first 24 bits. They ==all match==, so it's inside. The last 8 bits don't matter.", "guess": {"ask": "Is 192.168.11.5 inside 192.168.10.0/24?", "choices": ["inside", "outside"], "answer": ["outside"]}}, {"title": "same block? (2)", "add": [{"id": "c23", "type": "box", "x": 698, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "red", "size": 18}, {"id": "c24", "type": "box", "x": 736, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c25", "type": "box", "x": 760, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c28", "type": "box", "x": 832, "y": 214, "w": 22, "h": 40, "label": "0", "tone": "gray", "size": 18}, {"id": "c29", "type": "box", "x": 856, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "c31", "type": "box", "x": 904, "y": 214, "w": 22, "h": 40, "label": "1", "tone": "gray", "size": 18}, {"id": "i1", "type": "text", "x": 20, "y": 334, "label": "testing 192.168.11.5", "size": 21}, {"id": "i2", "type": "text", "x": 20, "y": 376, "label": "Bit 24 differs → outside the block", "tone": "red", "size": 22}], "note": "**192.168.11.5** matches for 23 bits, then ==bit 24== differs: the third part is 10 (00001010) versus 11 (00001011). One different bit is enough to be outside."}]}
```
:::

Blue boxes are the network part (the prefix); white boxes are the host part. The lines below give the block's name, its netmask and how many addresses it holds. In the last two scenes a second row holds the address being tested: matching bits in the first 24 are blue, and the first bit that differs is red.

The numbers in the picture come from Python's `ipaddress` module.

```python
import ipaddress

addr = ipaddress.ip_address("192.168.10.37")
print(int(addr))                    # an address is really one 32-bit integer
print(format(int(addr), "032b"))    # spread it into 32 binary digits

for n in (8, 16, 24, 32, 0):
    block = ipaddress.ip_network(f"{addr}/{n}", strict=False)   # keep only the first n bits
    print(f"/{n:<2}", block, block.netmask, block.num_addresses)
```

Output

```text
3232238117
11000000101010000000101000100101
/8  192.0.0.0/8 255.0.0.0 16777216
/16 192.168.0.0/16 255.255.0.0 65536
/24 192.168.10.0/24 255.255.255.0 256
/32 192.168.10.37/32 255.255.255.255 1
/0  0.0.0.0/0 0.0.0.0 4294967296
```

- Each 8 more prefix bits cut the count to 1/256: 16,777,216 → 65,536 → 256 → 1.
- The table in RFC 4632 §3.1 gives the same numbers: a /24 block has 256 addresses, a /32 block has 1 ("host route"), and the 0.0.0.0/0 block has 4,294,967,296 ("default route").

## Why it works

1. An IPv4 address has 32 bits, so there are 2³² = 4,294,967,296 possible addresses.
2. Fix the first n bits and only the remaining (32 − n) bits are free. So a block has 2^(32 − n) addresses, and each extra prefix bit halves the block.
3. "Is this address in the block?" only needs the first n bits. The computer does a bitwise AND of the address and the netmask (1 only where both are 1), which wipes the back part to 0, then checks whether the result equals the block's network address. One comparison and it's done.
4. Thanks to this, a router **remembers a route per block**, not per address. RFC 4632's abstract gives CIDR's aims as "conserving the address space and limiting the growth rate of global routing state".

Let's do the AND by hand and compare it with the `in` operator.

```python
import ipaddress

block = ipaddress.ip_network("192.168.10.0/24")
mask = int(block.netmask)                  # first 24 bits 1, last 8 bits 0

for text in ("192.168.10.200", "192.168.11.5"):
    a = ipaddress.ip_address(text)
    by_hand = (int(a) & mask) == int(block.network_address)   # keep the first 24 bits, compare
    print(text, by_hand, a in block)
```

Output

```text
192.168.10.200 True True
192.168.11.5 False False
```

::: why
A block is defined by a single condition: "the first n bits match". So its size depends only on how many bits are left (2^(32 − n)), and one comparison of the first n bits tells you whether an address is inside.
:::

## Where it breaks

- **Where 172.16/12 ends**: the private block 172.16.0.0/12 runs from 172.16.0.0 to 172.31.255.255. The address 172.32.0.1 is outside it, a public address. "Starts with 172, so it's private" is wrong.
- **Python's `is_private` attribute is wider than RFC 1918**: the Python docs say it is true for every address the IANA special-purpose registry marks as not globally reachable. So 127.0.0.1 (the computer itself) is true too. The docs also note that version 3.13 fixed some of its answers. To test only the three RFC 1918 blocks, compare directly.

```python
import ipaddress

rfc1918 = [ipaddress.ip_network(b) for b in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")]
for b in rfc1918:
    print(b, b[0], "~", b[-1], b.num_addresses)    # first address ~ last address, count

for text in ("172.31.255.255", "172.32.0.1", "8.8.8.8", "127.0.0.1"):
    a = ipaddress.ip_address(text)
    print(text, any(a in b for b in rfc1918), a.is_private)   # inside RFC 1918?, is_private
```

Output

```text
10.0.0.0/8 10.0.0.0 ~ 10.255.255.255 16777216
172.16.0.0/12 172.16.0.0 ~ 172.31.255.255 1048576
192.168.0.0/16 192.168.0.0 ~ 192.168.255.255 65536
172.31.255.255 True True
172.32.0.1 False False
8.8.8.8 False False
127.0.0.1 False True
```

- **Private addresses can't be reached from outside**: RFC 1918 §3 says hosts with private addresses can talk to every host inside the enterprise but "cannot have IP connectivity to any host outside of the enterprise". To get out, traffic goes through a go-between. One such method is Network Address Translation (NAT). RFC 3022 describes NAT as a method "by which IP addresses are mapped from one group to another" and says it lets hosts in a private network reach the external network. Behind NAT, the sender address a server sees is not 192.168.10.37 but the NAT device's public address.
- **Private addresses repeat**: RFC 1918 §2 says an internal network "can use non-unique IP network numbers". My home's 192.168.0.5 and my neighbour's 192.168.0.5 can exist at the same time.
- **The first and last address of a block**: a /24 block doesn't give addresses to 256 machines. The first one (.0) is the network address and the last (.255) is the broadcast address (the one that reaches everyone on the network), so Python's `hosts()` method returns only 254.
- **Host bits left in a block name**: writing the block as `192.168.10.37/24` is an error. The last 8 bits aren't 0, so with the default `strict=True` Python raises a `ValueError` exception. Pass `strict=False` to turn it into the block.

```python
import ipaddress

block = ipaddress.ip_network("192.168.10.0/24")
hosts = list(block.hosts())                      # addresses you can give to machines
print(len(hosts), hosts[0], hosts[-1], block.broadcast_address)

try:
    ipaddress.ip_network("192.168.10.37/24")      # the last 8 bits (host part) aren't 0
except ValueError as err:
    print("ValueError:", err)
print(ipaddress.ip_network("192.168.10.37/24", strict=False))
```

Output

```text
254 192.168.10.1 192.168.10.254 192.168.10.255
ValueError: 192.168.10.37/24 has host bits set
192.168.10.0/24
```

- **Allowing 0.0.0.0/0**: allowing this block in a security group opens the door to every IPv4 address, that is, the whole internet. Be extra careful with admin ports like 22 (SSH).
- **A port number is only a convention**: 443 is registered for HTTPS, but a server program can wait on any number. RFC 6335 splits ports into System Ports (well-known, 0–1023), User Ports (1024–49151) and Dynamic Ports (also called ephemeral, 49152–65535), and says Dynamic Ports are never assigned by IANA.

## Compared with

:::: compare
::: col
**IP address**

Points to "which computer (connection)". Written in the internet-layer (IP) header. IPv4 is 32 bits. Routers read this address's prefix to choose the next hop.
:::
::: col
**Port**

Points to "which program on that computer". Written in the transport-layer (TCP, UDP) header. 16 bits, so 0 to 65535. Routers usually don't look at it.
:::
::::

IPv4 has 2³² = 4,294,967,296 addresses in all, about 4.3 billion. **IPv6** uses a far larger space: its addresses are **128 bits** long. As the Python docs describe, you write eight groups of 16 bits in hexadecimal, separated by colons. A run of all-zero groups can be shortened once with `::`. CIDR notation and the rule "matching first n bits make a block" work the same; the prefix length just runs from 0 to 128. For example, Google Public DNS has the IPv4 address 8.8.8.8 and the IPv6 address 2001:4860:4860::8888.

```python
import ipaddress

v4 = ipaddress.ip_address("8.8.8.8")
v6 = ipaddress.ip_address("2001:4860:4860::8888")
print(v4.max_prefixlen, v6.max_prefixlen)        # address length in bits
print(v6.exploded)                               # the long form, nothing shortened
print(2 ** 32, 2 ** 128)
```

Output

```text
32 128
2001:4860:4860:0000:0000:0000:0000:8888
4294967296 340282366920938463463374607431768211456
```

One TCP connection is told apart by two socket addresses: mine and the other side's. RFC 9293 §3.4.1 says "a connection is defined by a pair of sockets". That's why many connections to the same server's port 443 never get mixed up: my side's port number differs per connection.

::: fold
**If you know JavaScript**

Node.js's `net.BlockList` class can test CIDR blocks. The `URL` object in browsers and Node.js splits out the host and the port; a default port (443 for https) comes back as an empty string.

```javascript
const net = require("node:net");

const list = new net.BlockList();
list.addSubnet("192.168.10.0", 24, "ipv4");
console.log(list.check("192.168.10.200", "ipv4"), list.check("192.168.11.5", "ipv4"));

const url = new URL("https://192.168.10.37:8443/login");
console.log(url.hostname, url.port, JSON.stringify(new URL("https://example.com/").port));
```

Output

```text
true false
192.168.10.37 8443 ""
```
:::

## Check yourself

::: check
A security group lists the block `10.0.0.0/16`. How many addresses does it hold? Are 10.0.255.1 and 10.1.0.1 inside?

16 bits are left, so 2¹⁶ = 65,536 addresses. The block runs from 10.0.0.0 to 10.0.255.255, so 10.0.255.1 is inside and 10.1.0.1, whose second part differs, is outside.
:::

::: check
Why does a /32 block hold just one address, while a /0 block holds every address? Explain it in your own words.

A /32 block fixes all 32 bits, so no bit can change (2⁰ = 1). A /0 block fixes none, so all 32 bits are free (2³² = 4,294,967,296).
:::

::: check
Which of 172.20.5.5 and 172.32.0.1 is an RFC 1918 private address? Explain why in binary.

172.20.5.5. The block 172.16.0.0/12 needs the first 12 bits (10101100.0001) to match. The second part 20 is 00010100, whose first four bits are 0001, a match; 32 is 00100000, which starts 0010, a mismatch.
:::

::: check
Do it again without looking: draw the 32 bits of 192.168.10.37 on paper and shade the first 20. What are the block's name, its size and its last address?

The third part, 10 (00001010), starts with 0000, so the block is 192.168.0.0/20. It holds 2¹² = 4,096 addresses, and the last one is 192.168.15.255.
:::
