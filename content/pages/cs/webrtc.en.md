---
{
  "title": "WebRTC: connecting browsers directly",
  "summary": "Swap address candidates through a server, knock from both sides to open a path through the routers, then send encrypted audio and video straight across."
}
---
## Why bother?

People say that in a video call your voice goes straight to the other browser without passing a server. But if both of you sit behind home routers, neither even knows the other's address. So how do the two browsers find each other and connect? And why not simply send everything over a WebSocket?

In a call, sound that arrives late is useless. Losing a little is better than waiting, so UDP fits better than TCP, which holds back everything behind a missing piece until it has been sent again ([TCP and UDP](/wiki/cs/tcp-udp)). A WebSocket runs over TCP and always goes through a server (RFC 6455). The ICE specification (RFC 8445 §1) says a direct flow between the two reduces delay and loss and saves operating cost.

The obstacle is the router. Devices at home use private addresses, and nobody outside can reach them at those addresses ([IP addresses, ports and CIDR](/wiki/cs/ip-port-cidr)). WebRTC is the way two browsers connect across that wall.

## Names first

- **WebRTC (Web Real-Time Communication)**: a set of standards that lets browsers exchange audio, video and data in real time. The browser API comes from the W3C, the protocols from the IETF (RFC 8825).
- **Peer**: either end of the connection.
- **Network Address Translation (NAT)**: the router rewrites a private address and port inside to its own public address and port on the way out, and notes the pair in a table (a mapping).
- **Signaling**: the messages exchanged to set up and manage the paths media will use (RFC 8825).
- **SDP (Session Description Protocol)**: text that says what will be exchanged and in which formats. One side sends an **offer**, the other replies with an **answer**.
- **ICE (Interactive Connectivity Establishment)**: the procedure that gathers several address **candidates**, swaps them, pairs them up and tries each pair to find one that works (RFC 8445). There are three kinds of candidate.
  - Host candidate: the address on the device itself. At home that is a private address.
  - Server-reflexive candidate (srflx for short): my public address and port as seen from outside the router.
  - Relayed candidate (relay for short): an address lent by a relay server.
- **STUN (Session Traversal Utilities for NAT)**: a protocol that tells you "this is your address as seen from outside". ICE's connectivity checks are STUN messages too (RFC 8489).
- **TURN (Traversal Using Relays around NAT)**: a protocol in which a server carries the packets for you when there is no direct path (RFC 8656).
- **DTLS (Datagram Transport Layer Security)**: gives the protection of [TLS](/wiki/cs/https-tls) to traffic sent as separate datagrams, such as UDP (RFC 6347).
- **SRTP (Secure Real-time Transport Protocol)**: RTP, which carries real-time audio and video, with encryption and tamper checks added (RFC 3711).
- **Data channel**: a path for data that is not audio or video, peer to peer. It runs SCTP (Stream Control Transmission Protocol) on top of DTLS (RFC 8831).
- **Mesh, SFU (Selective Forwarding Unit), MCU (Multipoint Control Unit)**: three shapes for a call with many people. They are compared below.

As a picture: two people each live in an apartment block with a front desk. The front desk (the router) only lets in replies from someone a resident contacted first. A friend they both know (the signaling server) passes notes, and when both reach out to each other, both front desks open the door.

## Where we start

Every address is made up, taken from the ranges set aside for documentation (RFC 5737) and for private use (RFC 1918).

| Who | Address | What it knows at the start |
|---|---|---|
| Browser A | 192.168.0.10:5000 (private) | only its own private address |
| Router A | 203.0.113.7 (public) | an empty table |
| Browser B | 192.168.0.20:6000 (private) | only its own private address |
| Router B | 198.51.100.9 (public) | an empty table |
| Signaling server | the calling service's web server | A and B are each connected to it |
| STUN server | 192.0.2.1:3478 | replies with the source address it sees |
| TURN server | 192.0.2.2:3478 | can lend A the relay address 192.0.2.2:49152 |

Both homes use 192.168.0.x. Private addresses are reused in every home, so the internet has no route to them.

## Step by step

There is one rule. **Collect every address that might work, tell the other side, and have both sides send to each other until a pair gets through.**

::: sketch
```json
{"caption": "Two browsers connect directly via signaling, STUN, connectivity checks and DTLS, or fall back to TURN", "kind": "frames", "width": 920, "height": 552, "frames": [{"title": "start", "add": [{"id": "sig", "type": "box", "x": 140, "y": 14, "w": 180, "h": 46, "label": "Signaling server", "size": 18}, {"id": "stun", "type": "box", "x": 370, "y": 14, "w": 180, "h": 46, "label": "STUN 192.0.2.1", "size": 18}, {"id": "turn", "type": "box", "x": 600, "y": 14, "w": 180, "h": 46, "label": "TURN 192.0.2.2", "size": 18}, {"id": "actA", "type": "box", "x": 14, "y": 150, "w": 130, "h": 50, "label": "Browser A", "size": 18}, {"id": "subA", "type": "text", "x": 18, "y": 218, "label": "192.168.0.10", "tone": "gray", "size": 18}, {"id": "actRA", "type": "box", "x": 190, "y": 150, "w": 150, "h": 50, "label": "Router A", "size": 18}, {"id": "subRA", "type": "text", "x": 198, "y": 218, "label": "203.0.113.7", "tone": "gray", "size": 18}, {"id": "actRB", "type": "box", "x": 580, "y": 150, "w": 150, "h": 50, "label": "Router B", "size": 18}, {"id": "subRB", "type": "text", "x": 588, "y": 218, "label": "198.51.100.9", "tone": "gray", "size": 18}, {"id": "actB", "type": "box", "x": 776, "y": 150, "w": 130, "h": 50, "label": "Browser B", "size": 18}, {"id": "subB", "type": "text", "x": 764, "y": 218, "label": "192.168.0.20", "tone": "gray", "size": 18}, {"id": "la", "type": "line", "x": 144, "y": 175, "x2": 190, "y2": 175, "tone": "gray"}, {"id": "lb", "type": "line", "x": 730, "y": 175, "x2": 776, "y2": 175, "tone": "gray"}, {"id": "c0", "type": "box", "x": 14, "y": 298, "w": 440, "h": 240}, {"id": "c0h", "type": "text", "x": 28, "y": 322, "label": "What A knows", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 350, "label": "my host: 192.168.0.10:5000", "size": 18}, {"id": "c0r1", "type": "text", "x": 28, "y": 376, "label": "my srflx: not known yet", "tone": "gray", "size": 18}, {"id": "c0r2", "type": "text", "x": 28, "y": 402, "label": "my relay: not known yet", "tone": "gray", "size": 18}, {"id": "c0r3", "type": "text", "x": 28, "y": 428, "label": "B's addresses: not known yet", "tone": "gray", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "Router A table: empty", "size": 18}, {"id": "c1", "type": "box", "x": 466, "y": 298, "w": 440, "h": 240}, {"id": "c1h", "type": "text", "x": 480, "y": 322, "label": "What B knows", "size": 20}, {"id": "c1r0", "type": "text", "x": 480, "y": 350, "label": "my host: 192.168.0.20:6000", "size": 18}, {"id": "c1r1", "type": "text", "x": 480, "y": 376, "label": "my srflx: not known yet", "tone": "gray", "size": 18}, {"id": "c1r2", "type": "text", "x": 480, "y": 402, "label": "A's addresses: not known yet", "tone": "gray", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "Router B table: empty", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A and B are both signed in to the same calling service.", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "Neither knows the other's address, nor its own public one.", "size": 19}], "note": "Browsers A and B each sit behind a home router. A knows only its private address (`192.168.0.10:5000`), not even how it looks from outside. Both router tables are ==empty==. The one place both can reach is the calling service's **signaling server**.", "guess": {"ask": "What does A send first to start a call?", "choices": ["audio and video", "an offer"], "answer": ["an offer"]}}, {"title": "the offer", "add": [{"id": "m1", "type": "arrow", "x": 250, "y": 150, "x2": 200, "y2": 62, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 260, "y": 62, "x2": 670, "y2": 150, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "Offer (SDP): which audio and video formats A can use", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "+ the fingerprint of A's DTLS certificate", "tone": "red", "size": 19}], "note": "A creates an **offer**: SDP text saying which audio and video formats it can use, plus ==the fingerprint of its DTLS certificate== for later. There is no direct way to B yet, so the signaling server passes it on. WebRTC does not define how this delivery is done."}, {"title": "the answer", "add": [{"id": "m1", "type": "arrow", "x": 670, "y": 150, "x2": 260, "y2": 62, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 200, "y": 62, "x2": 250, "y2": 150, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "Answer (SDP): the formats B picked", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "+ the fingerprint of B's DTLS certificate", "tone": "red", "size": 19}], "note": "B replies with an **answer**: the formats it picked and ==its own certificate fingerprint==, sent back the same way. Now they agree on what to exchange. They still do not know where to send it.", "guess": {"ask": "How can A learn how its address looks from outside?", "choices": ["ask B", "ask the STUN server"], "answer": ["ask the STUN server"]}}, {"title": "gathering candidates", "add": [{"id": "c0r1", "type": "text", "x": 28, "y": 376, "label": "my srflx: 203.0.113.7:40001", "tone": "red", "size": 18}, {"id": "c0r2", "type": "text", "x": 28, "y": 402, "label": "my relay: 192.0.2.2:49152", "tone": "red", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "Router A table: 40001 → STUN, TURN", "tone": "red", "size": 18}, {"id": "c1r1", "type": "text", "x": 480, "y": 376, "label": "my srflx: 198.51.100.9:50001", "tone": "red", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "Router B table: 50001 → STUN", "tone": "red", "size": 18}, {"id": "m1", "type": "arrow", "x": 285, "y": 150, "x2": 430, "y2": 62, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 635, "y": 150, "x2": 490, "y2": 62, "tone": "red"}, {"id": "m3", "type": "arrow", "x": 305, "y": 150, "x2": 660, "y2": 62, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "STUN says: A 203.0.113.7:40001 · B 198.51.100.9:50001", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "TURN lends A a relay address: 192.0.2.2:49152", "tone": "red", "size": 19}], "note": "Both ask the **STUN server**. The request adds a row to the router's table on its way out, and STUN replies with the source address it saw: `203.0.113.7:40001` for A, `198.51.100.9:50001` for B. These are the server-reflexive candidates (**srflx**). A also borrows a relay address (`192.0.2.2:49152`) from the TURN server."}, {"title": "exchanging candidates", "remove": ["m3"], "add": [{"id": "c0r1", "type": "text", "x": 28, "y": 376, "label": "my srflx: 203.0.113.7:40001", "size": 18}, {"id": "c0r2", "type": "text", "x": 28, "y": 402, "label": "my relay: 192.0.2.2:49152", "size": 18}, {"id": "c0r3", "type": "text", "x": 28, "y": 428, "label": "B's host: 192.168.0.20:6000", "tone": "red", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "B's srflx: 198.51.100.9:50001", "tone": "red", "size": 18}, {"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "Router A table: 40001 → STUN, TURN", "size": 18}, {"id": "c1r1", "type": "text", "x": 480, "y": 376, "label": "my srflx: 198.51.100.9:50001", "size": 18}, {"id": "c1r2", "type": "text", "x": 480, "y": 402, "label": "A's host: 192.168.0.10:5000", "tone": "red", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "A's srflx: 203.0.113.7:40001", "tone": "red", "size": 18}, {"id": "c1r4", "type": "text", "x": 480, "y": 454, "label": "A's relay: 192.0.2.2:49152", "tone": "red", "size": 18}, {"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "Router B table: 50001 → STUN", "size": 18}, {"id": "m1", "type": "line", "x": 250, "y": 150, "x2": 200, "y2": 62, "tone": "red"}, {"id": "m2", "type": "line", "x": 670, "y": 150, "x2": 260, "y2": 62, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A's 3 candidates → B · B's 2 candidates → A", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "The signaling server passes the candidates along too.", "size": 19}], "note": "Each side sends its candidates to the other ==through the signaling server==. A now knows B's 2 candidates and B knows A's 3. The router tables are unchanged, because neither has sent anything to the other yet.", "guess": {"ask": "A sends the first check to B's public (srflx) address. Router B…", "choices": ["lets it in", "drops it"], "answer": ["drops it"]}}, {"title": "A knocks first", "remove": ["m2"], "add": [{"id": "c0r3", "type": "text", "x": 28, "y": 428, "label": "B's host: 192.168.0.20:6000", "size": 18}, {"id": "c0r4", "type": "text", "x": 28, "y": 454, "label": "B's srflx: 198.51.100.9:50001", "size": 18}, {"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "Router A table: 40001 → STUN, TURN, B", "tone": "red", "size": 18}, {"id": "c1r2", "type": "text", "x": 480, "y": 402, "label": "A's host: 192.168.0.10:5000", "size": 18}, {"id": "c1r3", "type": "text", "x": 480, "y": 428, "label": "A's srflx: 203.0.113.7:40001", "size": 18}, {"id": "c1r4", "type": "text", "x": 480, "y": 454, "label": "A's relay: 192.0.2.2:49152", "size": 18}, {"id": "m1", "type": "arrow", "x": 340, "y": 166, "x2": 580, "y2": 166, "tone": "red", "label": "check ✗", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A → host 192.168.0.20:6000: no route (a private address)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "A → srflx 198.51.100.9:50001: router B drops it", "tone": "red", "size": 19}], "note": "A knocks, highest priority first. B's host address is private, so there is no route. The check to B's srflx address **is dropped by router B**, because B has never sent anything to A. Still, it was not wasted: router A's table now says =='sent to B'==.", "guess": {"ask": "Now B sends a check to A's public address. Router A…", "choices": ["lets it in", "drops it"], "answer": ["lets it in"]}}, {"title": "B's check gets in", "add": [{"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "Router A table: 40001 → STUN, TURN, B", "size": 18}, {"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "Router B table: 50001 → STUN, A", "tone": "red", "size": 18}, {"id": "m1", "type": "arrow", "x": 580, "y": 186, "x2": 340, "y2": 186, "tone": "blue", "label": "check ✓", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "B → srflx 203.0.113.7:40001: passes router A", "tone": "blue", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "Router A's table already says 'sent to B'.", "size": 19}], "note": "Now B sends a check to A's srflx address (`203.0.113.7:40001`). Router A finds 'sent to B' in its table and **lets it in**. It arrived first from outside, yet to router A it looks like ==a reply from someone I contacted==. Router B's table now says 'sent to A' too."}, {"title": "both ways work: pair chosen", "add": [{"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "Router B table: 50001 → STUN, A", "size": 18}, {"id": "m1", "type": "arrow", "x": 340, "y": 166, "x2": 580, "y2": 166, "tone": "blue", "label": "check ✓", "size": 18}, {"id": "m2", "type": "arrow", "x": 580, "y": 186, "x2": 340, "y2": 186, "tone": "blue", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A → srflx 198.51.100.9:50001: this time router B lets it in", "tone": "blue", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "Chosen: A 203.0.113.7:40001 ↔ B 198.51.100.9:50001 (direct)", "tone": "blue", "size": 19}], "note": "A's next check passes router B as well, ==because each table now lists the other==. This pair (A's srflx ↔ B's srflx) works in both directions, so it is chosen as the path for media. It is a direct path, so the relay candidate goes unused.", "guess": {"ask": "The path is chosen. Does audio flow right away?", "choices": ["yes, at once", "DTLS handshake first"], "answer": ["DTLS handshake first"]}}, {"title": "DTLS handshake, then SRTP", "remove": ["m2"], "add": [{"id": "m1", "type": "line", "x": 340, "y": 176, "x2": 580, "y2": 176, "tone": "blue", "label": "DTLS → SRTP", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "DTLS: the certificate's hash must equal the SDP fingerprint.", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "Then audio and video (SRTP) go A ↔ B, past no server.", "tone": "blue", "size": 19}], "note": "On the chosen path they first run a **DTLS handshake**. The hash of the certificate the peer shows must equal the fingerprint received through signaling. The keys from the handshake encrypt audio and video (**SRTP**). These packets travel ==without passing a server==, straight between router A and router B.", "guess": {"ask": "If routers hand out a new public port per destination, the direct path…", "choices": ["still opens", "fails; TURN relays"], "answer": ["fails; TURN relays"]}}, {"title": "stricter routers: the relay", "add": [{"id": "turn", "type": "box", "x": 600, "y": 14, "w": 180, "h": 46, "label": "TURN 192.0.2.2", "tone": "blue", "size": 18}, {"id": "c0r5", "type": "text", "x": 28, "y": 480, "label": "Router A table: 40001→STUN,", "tone": "red", "size": 18}, {"id": "c0r6", "type": "text", "x": 28, "y": 506, "label": "      40002→TURN, 40003→B", "tone": "red", "size": 18}, {"id": "c1r5", "type": "text", "x": 480, "y": 480, "label": "Router B table: 50001→STUN,", "tone": "red", "size": 18}, {"id": "c1r6", "type": "text", "x": 480, "y": 506, "label": "      50002→A, 50003→relay", "tone": "red", "size": 18}, {"id": "m1", "type": "arrow", "x": 340, "y": 176, "x2": 580, "y2": 176, "tone": "red", "label": "direct ✗", "size": 18}, {"id": "m2", "type": "line", "x": 305, "y": 150, "x2": 660, "y2": 62, "tone": "blue"}, {"id": "m3", "type": "line", "x": 615, "y": 150, "x2": 720, "y2": 62, "tone": "blue"}, {"id": "d1", "type": "text", "x": 24, "y": 254, "label": "A goes to B from port 40003; STUN reported port 40001", "tone": "red", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 280, "label": "B → relay 192.0.2.2:49152: passes. TURN carries it to A.", "tone": "blue", "size": 19}], "note": "The same call again with ==routers that hand out a new public port per destination==. A leaves towards B as `203.0.113.7:40003`, but B only knows the `203.0.113.7:40001` that STUN reported, so the direct path never opens. B sends to the relay address instead, and **TURN** carries the encrypted media as it is."}]}
```
:::

The three boxes on top are servers; the middle row is the two homes. Red is what travels in this step, and blue marks a path that works. The two cards below show which addresses A and B know right now, and each router's table.

Four points to get straight.

1. **WebRTC does not define the signaling method.** JSEP (RFC 8829 §3.1) leaves how offers and answers reach the other side "entirely up to the application". The figure in RFC 8825 draws this path as "application-defined over HTTPS/WebSockets" ([SSE and WebSocket](/wiki/cs/sse-websocket)).
2. **STUN only reports an address; TURN actually carries the data.** The STUN specification says STUN is not a NAT traversal solution by itself, but a tool.
3. **Media is always encrypted.** RFC 8827 §6.5 says all media channels MUST be secured with SRTP and must not be sent as plain RTP. The keys must be exchanged with DTLS-SRTP (RFC 8835 §3.5), and data channels must be secured with DTLS as well.
4. **"No server" is not accurate.** A server that passes the signaling is always needed, and behind a router you also need a STUN server to learn your address. When the direct path is blocked, a TURN server carries the media. What skips the server is the media, once a path is open.

Here is the same process as a small model that keeps only the router tables. It uses no real network.

```python
STUN, TURN, RELAY = ("192.0.2.1", 3478), ("192.0.2.2", 3478), ("192.0.2.2", 49152)

class Router:                                  # a home router (NAT); strict=True is the stricter kind
    def __init__(self, ip, first_port, strict):
        self.ip, self.port, self.strict, self.table = ip, first_port, strict, {}

    def out(self, inner, dst):                 # inside → outside: rewrite the source to a public one, note it in the table
        for port, (who, sent) in self.table.items():
            if who == inner and (dst in sent or not self.strict):
                sent.add(dst)                  # keep using the same public port
                return (self.ip, port)
        self.table[self.port] = (inner, {dst}) # hand out a new public port
        self.port += 1
        return (self.ip, self.port - 1)

    def back(self, src, port):                 # outside → inside: passes only if we sent to src from that port first
        who, sent = self.table.get(port, (None, ()))
        return who if src in sent else None

def call(strict):
    a, b = ("192.168.0.10", 5000), ("192.168.0.20", 6000)
    ra, rb = Router("203.0.113.7", 40001, strict), Router("198.51.100.9", 50001, strict)
    net = {ra.ip: ra, rb.ip: rb}               # the routers the internet can route to
    cand_a = {"host": a, "srflx": ra.out(a, STUN), "relay": RELAY}   # the source address STUN saw = srflx
    cand_b = {"host": b, "srflx": rb.out(b, STUN)}
    a_turn = ra.out(a, TURN)                   # the address A used when borrowing the relay address from TURN
    allowed = {cand_b["srflx"][0]}             # A tells TURN: "accept packets from this IP"
    # assume the signaling server passed cand_a to B and cand_b to A

    def check(me, router, target):             # connectivity check: me tries sending to target
        if target == RELAY:                    # TURN forwards to A only what comes from a permitted IP
            seen = router.out(me, target)
            return seen, seen[0] in allowed and ra.back(TURN, a_turn[1]) == a
        if target[0] not in net:               # a private address: the internet has no route to it
            return None, False
        seen = router.out(me, target)
        return seen, net[target[0]].back(seen, target[1]) is not None

    plan = [("A", a, ra, "host", cand_b), ("A", a, ra, "srflx", cand_b),
            ("B", b, rb, "srflx", cand_a), ("A", a, ra, "srflx", cand_b)]
    log = []
    for who, me, router, kind, cands in plan:
        log.append((who, kind, cands[kind]) + check(me, router, cands[kind]))
    if not log[-1][-1]:                        # no direct path: try the relay candidate
        log.append(("B", "relay", RELAY) + check(b, rb, RELAY))
    return cand_a, cand_b, log, ra, rb

def show(t):
    return f"{t[0]}:{t[1]}" if t else "-"

for strict in (False, True):
    cand_a, cand_b, log, ra, rb = call(strict)
    print("stricter routers" if strict else "ordinary routers")
    print("  A's candidates:", " · ".join(f"{k} {show(v)}" for k, v in cand_a.items()))
    print("  B's candidates:", " · ".join(f"{k} {show(v)}" for k, v in cand_b.items()))
    for who, kind, target, seen, ok in log:
        print(f"  {who} → {kind} {show(target)} | sent from {show(seen)} | {'ok' if ok else 'failed'}")
    print("  chosen path:", "relay (TURN)" if log[-1][1] == "relay" else "direct")
```

Output

```text
ordinary routers
  A's candidates: host 192.168.0.10:5000 · srflx 203.0.113.7:40001 · relay 192.0.2.2:49152
  B's candidates: host 192.168.0.20:6000 · srflx 198.51.100.9:50001
  A → host 192.168.0.20:6000 | sent from - | failed
  A → srflx 198.51.100.9:50001 | sent from 203.0.113.7:40001 | failed
  B → srflx 203.0.113.7:40001 | sent from 198.51.100.9:50001 | ok
  A → srflx 198.51.100.9:50001 | sent from 203.0.113.7:40001 | ok
  chosen path: direct
stricter routers
  A's candidates: host 192.168.0.10:5000 · srflx 203.0.113.7:40001 · relay 192.0.2.2:49152
  B's candidates: host 192.168.0.20:6000 · srflx 198.51.100.9:50001
  A → host 192.168.0.20:6000 | sent from - | failed
  A → srflx 198.51.100.9:50001 | sent from 203.0.113.7:40003 | failed
  B → srflx 203.0.113.7:40001 | sent from 198.51.100.9:50002 | failed
  A → srflx 198.51.100.9:50001 | sent from 203.0.113.7:40003 | failed
  B → relay 192.0.2.2:49152 | sent from 198.51.100.9:50003 | ok
  chosen path: relay (TURN)
```

With ordinary routers, A's first check fails, because router B's table does not yet say "sent to A". But that attempt leaves "sent to B" in router A's table, so B's check that follows gets in, and A's next check passes too.

A stricter router hands out a new public port whenever the destination changes. A leaves towards B from port 40003, while STUN reported port 40001, so knocking on the address B knows never opens anything. The call then goes around through the address TURN lent.

This is a simplified model. It leaves these out. A real connectivity check is a STUN request and response pair, protected by a password. In reality gathering starts as soon as the offer is created, and candidates can be sent one by one as they appear (trickle, RFC 8829 §3.5). A row in a router's table is removed after it has been idle for a while, so ICE keeps it alive with periodic packets (RFC 8445 §11). Also missing: the row the signaling connection leaves in the table, addresses discovered during the checks (peer-reflexive candidates), the two roles and the final nomination, a relay candidate on B's side, IPv6, and DTLS and SRTP themselves. Routers handing out ports in sequence is an assumption of the model.

## Why it works

1. **A router remembers what went out.** When a device inside sends out, the router hands it a public address and port and notes it in the table so the reply can come back (RFC 4787 §4.1). A packet to a port that is not in the table has nowhere to go and is dropped. Some routers also drop a packet to a port that is in the table unless the inside device sent to that sender first (§5). The routers in the model above behave that way.
2. **So both sides send.** In ICE both peers send a check on the same pair (RFC 8445 §2.2). Once each table lists the other, both directions are open.
3. **The direct path is tried first.** ICE gives each candidate a priority and checks the highest pairs first. The recommended values are 126 for host, 110 for peer-reflexive, 100 for server-reflexive and 0 for relayed. 0 means "only as a last resort" (RFC 8445 §5.1.2).
4. **The fingerprint ties the encryption to the signaling.** The SDP carries the fingerprint of each side's DTLS certificate (a hash of the certificate). If the certificate received in the DTLS handshake does not match that fingerprint, the session must be torn down at once (RFC 8842 §5.1). So as long as the signaling is intact, someone sitting on the path cannot present their own certificate. Hashes and certificates are covered in [Public keys and signatures](/wiki/cs/public-key-signature).

Here is the formula from point 3.

```python
TYPE_PREF = {"host": 126, "prflx": 110, "srflx": 100, "relay": 0}   # RFC 8445 §5.1.2.2 recommended values

def priority(kind, local_pref=65535, component=1):                   # RFC 8445 §5.1.2.1
    return 2**24 * TYPE_PREF[kind] + 2**8 * local_pref + (256 - component)

def pair_priority(g, d):                                             # RFC 8445 §6.1.2.3
    return 2**32 * min(g, d) + 2 * max(g, d) + (1 if g > d else 0)

for kind in TYPE_PREF:
    print(f"{kind:5} {priority(kind):>10}")
pairs = [("host", "host"), ("relay", "srflx"), ("srflx", "srflx")]   # (A's candidate, B's candidate)
for g, d in sorted(pairs, key=lambda p: -pair_priority(priority(p[0]), priority(p[1]))):
    print(f"{g}-{d} {pair_priority(priority(g), priority(d))}")
```

Output

```text
host  2130706431
prflx 1862270975
srflx 1694498815
relay   16777215
host-host 9151314442783293438
srflx-srflx 7277816996924751870
relay-srflx 72057593131958270
```

All the other terms together stay below 2 to the 24th power, so between different types the type preference decides the order. A pair's priority is driven by the lower of its two candidates, so any pair with a relay in it goes to the back.

::: why
A router lets in only "a reply from someone I sent to first". So when both sides learn each other's outside address from a third party and both send, a door that cannot be opened from outside is opened from inside.
:::

## Where it breaks

- **Some routers never open a direct path.** The TURN specification (RFC 8656 §1) says that if both routers map differently depending on the destination (address-dependent or address and port-dependent mapping), hole punching "generally fail[s]". The stricter routers in the model are that case. MDN calls a router that needs TURN a "Symmetric NAT", while RFC 4787 §3 says that older classification caused confusion and uses names for the behaviors instead. That is why a WebRTC implementation must support TURN (RFC 8835 §3.4).
- **Relaying is expensive.** RFC 8656 §1 says a TURN server typically needs a high-bandwidth connection, which is a high cost to whoever runs it, so it is best used only when no direct path can be found. The official documents I opened do not say what share of calls go through a relay, so no figure is given here.
- **Some firewalls block UDP entirely.** For that case, TURN over TCP and over TLS between the browser and the TURN server must also be supported (RFC 8835 §3.4). In return, RFC 8828 §5.1 notes media-quality problems when WebRTC traffic is sent over TCP.
- **If signaling is compromised, so is the encryption.** According to RFC 8827 §9.1, without HTTPS on the signaling path an on-path attacker can replace the fingerprints. Even with HTTPS, the signaling server itself can act as a man in the middle unless there is some way to verify keys independently.
- **Addresses are exposed.** Candidates carry private and public addresses, and they are given to the web page and to the other peer (RFC 8828 §3). Using relay candidates only hides your address from the peer (RFC 8827 §6.4). Putting an mDNS name in place of the private address is described in an expired IETF draft. It is not a standard, and I could not confirm what each browser does.
- **Microphone and camera need permission.** The browser must get the user's consent and must refuse HTTP origins (RFC 8827 §6.2). MDN also says this feature works only in secure contexts such as HTTPS.
- **A mesh gets heavy as people join.** If everyone connects to everyone, there are n(n−1)/2 connections, and each person has to send their video n−1 times (RFC 7667 §3.4).

```python
print(" n  mesh links  each one sends to  SFU links")
for n in range(2, 9):
    print(f"{n:2} {n * (n - 1) // 2:11} {n - 1:18} {n:10}")
```

Output

```text
 n  mesh links  each one sends to  SFU links
 2           1                  1          2
 3           3                  2          3
 4           6                  3          4
 5          10                  4          5
 6          15                  5          6
 7          21                  6          7
 8          28                  7          8
```

With an SFU, each person keeps one connection, to the SFU, and uploads once. The SFU column counts one connection per participant.

## Compared with

| | WebSocket | WebRTC |
|---|---|---|
| Who talks to whom | browser and server | peer and peer (the peer may be a server) |
| Carried over | TCP | mostly UDP; if UDP is blocked, TCP as far as the TURN server is possible |
| When something is lost | TCP resends and restores the order | RTP, which carries the media, guarantees neither delivery nor order (RFC 3550 §1); a data channel chooses reliability and ordering per channel |
| Encryption | when the address uses TLS (`wss://`) | always (DTLS, SRTP) |
| What you must run | a WebSocket server | a signaling server and STUN, often TURN, and often an SFU for groups (the last two are common practice) |

So the two work together more than they compete. A WebSocket carries the offer, the answer and the candidates; WebRTC carries the audio and video.

| | Mesh | SFU | MCU |
|---|---|---|---|
| Shape | everyone directly with everyone | each with one server | each with one server |
| What the server does | nothing | picks among the streams it receives and forwards them as they are | decodes several streams and mixes them into one |
| The price | each person sends separately to n−1 others | it only selects, so no signal processing on the server | mixing takes server resources, and video is computationally complex |

The table restates RFC 7667 §3.4, §3.7 and §4.4. That RFC calls the SFU a Selective Forwarding Middlebox (SFM) and says its delay is extremely low. MCU is an industry name used with several meanings, so here it stands only for the mixing kind (media-mixing mixer). Through an SFU, SRTP encryption covers each hop between a participant and the SFU. To keep the SFU itself from reading the media, one more layer of end-to-end encryption is needed (RFC 9605 §1).

For example, a two-person video call suits a direct connection, a meeting with many people suits an SFU, and a voice service you talk to from the browser suits a setup where the other peer is a server. These are examples only.

::: fold
**If you know JavaScript**

These are the browser API names. The code runs only in a browser, so there is no output here. The names follow the example in §10.1 of the W3C specification and the MDN pages; `signaling` is the delivery channel you have to build yourself (for example a WebSocket).

```javascript
const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.example.org" }] });

// send every candidate to the other peer through signaling as it appears
pc.onicecandidate = ({ candidate }) => signaling.send({ candidate });

// caller: get permission for microphone and camera, attach them, create and send the offer
const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
for (const track of stream.getTracks()) pc.addTrack(track, stream);
const offer = await pc.createOffer();
await pc.setLocalDescription(offer);          // candidate gathering starts here
signaling.send({ description: pc.localDescription });

// both sides: feed in the offer, answer and candidates that arrive through signaling
signaling.onmessage = async ({ data: { description, candidate } }) => {
  if (description) {
    await pc.setRemoteDescription(description);
    if (description.type === "offer") {
      await pc.setLocalDescription(await pc.createAnswer());
      signaling.send({ description: pc.localDescription });
    }
  } else if (candidate) {
    await pc.addIceCandidate(candidate);
  }
};
```

The `RTCPeerConnection` object takes care of the STUN and TURN requests, the connectivity checks and the DTLS handshake. The only part you write is the signaling.
:::

## Check yourself

::: check
Say in one sentence each, in your own words, what STUN and TURN do.

STUN only tells me my address and port as seen from outside the router; no media passes through it. TURN, when there is no direct path, carries packets that arrive at the address it lent me on to me.
:::

::: check
In the output for ordinary routers, why does A's first srflx check fail, and why does the same check succeed the second time?

The first time, router B's table has no record of sending to A's address (203.0.113.7:40001), so the packet is dropped. In between, B sends a check to A, which creates that record in router B's table. The second time, the packet passes as "a reply from someone I sent to first".
:::

::: check
Six people call each other in a mesh. How many connections are there, and to how many places does each person send their video? And with an SFU?

There are 6×5÷2 = 15 connections, and each person sends to 5 places. With an SFU there are 6 connections, one per participant, and each person sends to the SFU only.
:::

::: check
"WebRTC works without a server." Which part of that is right and which part is wrong?

Once a path is open, audio and video can travel without passing a server. But a signaling server is needed to pass the offer, the answer and the candidates, and behind a router a STUN server is needed to learn the address. If the direct path is blocked, a TURN server carries the media.
:::
