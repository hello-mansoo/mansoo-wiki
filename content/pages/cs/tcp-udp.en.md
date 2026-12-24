---
{
  "title": "TCP and UDP",
  "summary": "TCP sets up a connection and delivers an ordered, complete byte stream; UDP sends single messages with no guarantees."
}
---
## Why bother?

IP does its best to carry packets, but if one gets lost or arrives out of order, nobody tells you. Programs want different things, though. A web page breaks if a single byte is missing, while a short question is better thrown out fast with no setup. How do you satisfy both?

The transport layer offers two options. **TCP sets up a connection and delivers everything, in order; UDP throws messages out one at a time with no setup.**

## Names first

- **TCP (Transmission Control Protocol)**: in the words of RFC 9293 §2.2, a protocol providing a "reliable, in-order, byte-stream service".
- **UDP (User Datagram Protocol)**: in the words of RFC 768, it sends messages with a "minimum of protocol mechanism". It doesn't guarantee delivery or protect against duplicates. Its header has four fields (8 bytes): source port, destination port, length and checksum.
- **Datagram**: one message UDP sends in one go. The receiver gets it as that same piece.
- **Sequence number (SEQ) and acknowledgment number (ACK)**: the number TCP gives every byte, and the reply "I've got everything up to here; next I expect this number".
- **Control bits**: flags in the TCP header, such as SYN (start a connection), ACK (the ACK number is valid), FIN (nothing more to send) and RST (refuse or abort a connection) (§3.1).
- **Three-way handshake**: the exchange of three messages that sets up a TCP connection (§3.5).
- **Round-trip time (RTT)**: the time for a message to reach the other side and a reply to come back.

Think of TCP as **numbered registered mail**. First both sides confirm: "I'll send", "OK, I'll receive", "Sending now", and the receiver replies with how far it has got. UDP is **a postcard**: you can mail it right away, but nobody tells you whether it arrived.

## Step by step

We follow the example in RFC 9293 §3.5, Figure 6. At the start, server B is in LISTEN, waiting for connections, and client A is CLOSED. A picks 100 as its first number, and B picks 300. After connecting, A sends 'hello' and 'world', then closes its sending side with FIN.

::: sketch
```json
{"caption": "The numbers as TCP's three-way handshake connects, 'hello' and 'world' are sent, and A closes with FIN", "kind": "frames", "width": 800, "height": 506, "frames": [{"title": "start", "add": [{"id": "hA", "type": "box", "x": 90, "y": 20, "w": 160, "h": 40, "label": "client A", "size": 20}, {"id": "hB", "type": "box", "x": 550, "y": 20, "w": 160, "h": 40, "label": "server B", "size": 20}, {"id": "sA", "type": "text", "x": 134, "y": 84, "label": "CLOSED", "size": 19}, {"id": "sB", "type": "text", "x": 594, "y": 84, "label": "LISTEN", "size": 19}, {"id": "iA", "type": "text", "x": 122, "y": 112, "label": "starts at 100", "tone": "mute", "size": 18}, {"id": "iB", "type": "text", "x": 582, "y": 112, "label": "starts at 300", "tone": "mute", "size": 18}, {"id": "lA", "type": "line", "x": 170, "y": 134, "x2": 170, "y2": 490, "tone": "mute"}, {"id": "lB", "type": "line", "x": 630, "y": 134, "x2": 630, "y2": 490, "tone": "mute"}], "note": "Server B is in **LISTEN**, waiting for connections; client A is **CLOSED**. Following the example in RFC 9293 Figure 6, A starts numbering at 100 and B at 300.", "guess": {"ask": "A sends SYN (SEQ=100). What ACK number will B answer with?", "choices": ["100", "101", "300"], "answer": ["101"]}}, {"title": "SYN", "add": [{"id": "sA", "type": "text", "x": 122, "y": 84, "label": "SYN-SENT", "size": 19, "tone": "red"}, {"id": "sB", "type": "text", "x": 558, "y": 84, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "m0", "type": "arrow", "x": 176, "y": 174, "x2": 624, "y2": 182, "label": "SYN · SEQ=100", "size": 18, "tone": "red"}], "note": "A sends the start-of-connection flag (**SYN**) carrying its first number, 100. A is now SYN-SENT, waiting for an answer, and B is SYN-RECEIVED.", "guess": {"ask": "When does A become connected (ESTABLISHED)?", "choices": ["on getting SYN+ACK", "after sending its ACK"], "answer": ["on getting SYN+ACK"]}}, {"title": "SYN+ACK", "add": [{"id": "sA", "type": "text", "x": 104, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "text", "x": 558, "y": 84, "label": "SYN-RECEIVED", "size": 19}, {"id": "m0", "type": "arrow", "x": 176, "y": 174, "x2": 624, "y2": 182, "label": "SYN · SEQ=100", "size": 18}, {"id": "m1", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 220, "label": "SYN+ACK · SEQ=300 · ACK=101", "size": 18, "tone": "red"}], "note": "B sends its own first number, 300, with **ACK=101**: 'your SYN took number 100, so I expect 101 next'. The moment A gets this, ==A is connected==."}, {"title": "ACK: connected", "add": [{"id": "sA", "type": "text", "x": 104, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "text", "x": 564, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m1", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 220, "label": "SYN+ACK · SEQ=300 · ACK=101", "size": 18}, {"id": "m2", "type": "arrow", "x": 176, "y": 250, "x2": 624, "y2": 258, "label": "ACK · SEQ=101 · ACK=301", "size": 18, "tone": "red"}], "note": "A confirms B's number with ACK=301, and B is connected too. A may send data **1 RTT** after sending SYN, once the answer is back. Data may even ride on this ACK.", "guess": {"ask": "'hello', 5 bytes from SEQ=101. What's B's ACK?", "choices": ["102", "105", "106"], "answer": ["106"]}}, {"title": "send 'hello'", "add": [{"id": "sB", "type": "text", "x": 564, "y": 84, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "m2", "type": "arrow", "x": 176, "y": 250, "x2": 624, "y2": 258, "label": "ACK · SEQ=101 · ACK=301", "size": 18}, {"id": "m3", "type": "arrow", "x": 176, "y": 288, "x2": 624, "y2": 296, "label": "'hello' 5 bytes · SEQ=101", "size": 18, "tone": "red"}, {"id": "m4", "type": "arrow", "x": 624, "y": 326, "x2": 176, "y2": 334, "label": "ACK=106", "size": 18, "tone": "red"}], "note": "A sends 'hello', **5 bytes**, starting at SEQ=101. Each byte takes one number, so 101–105. B answers **ACK=106**: 'next I expect 106'.", "guess": {"ask": "Which number does 'world' start at?", "choices": ["101", "106", "111"], "answer": ["106"]}}, {"title": "send 'world'", "add": [{"id": "m3", "type": "arrow", "x": 176, "y": 288, "x2": 624, "y2": 296, "label": "'hello' 5 bytes · SEQ=101", "size": 18}, {"id": "m4", "type": "arrow", "x": 624, "y": 326, "x2": 176, "y2": 334, "label": "ACK=106", "size": 18}, {"id": "m5", "type": "arrow", "x": 176, "y": 364, "x2": 624, "y2": 372, "label": "'world' 5 bytes · SEQ=106", "size": 18, "tone": "red"}, {"id": "m6", "type": "arrow", "x": 624, "y": 402, "x2": 176, "y2": 410, "label": "ACK=111", "size": 18, "tone": "red"}], "note": "'world' carries on from **106**. B answers ACK=111. The numbers are positions in the byte stream, so the receiver can put things in order and spot gaps.", "guess": {"ask": "A sends FIN with SEQ=111. What's B's ACK?", "choices": ["111", "112"], "answer": ["112"]}}, {"title": "FIN: done sending", "add": [{"id": "sA", "type": "text", "x": 110, "y": 84, "label": "FIN-WAIT-2", "size": 19, "tone": "red"}, {"id": "sB", "type": "text", "x": 570, "y": 84, "label": "CLOSE-WAIT", "size": 19, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 176, "y": 364, "x2": 624, "y2": 372, "label": "'world' 5 bytes · SEQ=106", "size": 18}, {"id": "m6", "type": "arrow", "x": 624, "y": 402, "x2": 176, "y2": 410, "label": "ACK=111", "size": 18}, {"id": "m7", "type": "arrow", "x": 176, "y": 440, "x2": 624, "y2": 448, "label": "FIN · SEQ=111 · ACK=301", "size": 18, "tone": "red"}, {"id": "m8", "type": "arrow", "x": 624, "y": 478, "x2": 176, "y2": 486, "label": "ACK=112", "size": 18, "tone": "red"}], "note": "A has nothing more to send, so it sends **FIN** (SEQ=111). Like SYN, FIN takes one number, so the answer is **ACK=112**. A is FIN-WAIT-2, B is CLOSE-WAIT, and B can still send."}]}
```
:::

A is on the left, B on the right, and time runs downward. The words at the top are each side's state, and the red arrows are the messages that just went across. To keep it simple, each data piece is acknowledged right away; real stacks sometimes delay ACKs or combine them.

Let's use TCP and UDP for real, on one machine.

```python
import socket, threading

srv = socket.socket(socket.AF_INET, socket.SOCK_STREAM)    # TCP
srv.bind(("127.0.0.1", 0)); srv.listen(1)
port = srv.getsockname()[1]
got = []

def serve():
    conn, _ = srv.accept()          # accept a connection whose handshake is done
    while True:
        chunk = conn.recv(1024)
        if not chunk:               # empty bytes once the other side stops sending (FIN)
            break
        got.append(chunk)
    conn.close()

t = threading.Thread(target=serve); t.start()
c = socket.create_connection(("127.0.0.1", port))
c.sendall(b"hello"); c.sendall(b"world")
c.shutdown(socket.SHUT_WR)          # nothing more to send (FIN)
t.join(); c.close(); srv.close()
print("TCP received:", b"".join(got))

r = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); r.bind(("127.0.0.1", 0))   # UDP
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(b"hello", r.getsockname()); s.sendto(b"world", r.getsockname())
print("UDP 1st:", r.recvfrom(1024)[0], "· 2nd:", r.recvfrom(1024)[0])

closed = r.getsockname()[1]; r.close()                  # a port nobody listens on
try:
    socket.create_connection(("127.0.0.1", closed), timeout=2)
except OSError as e:
    print("TCP connect:", type(e).__name__)
print("UDP send:", s.sendto(b"x", ("127.0.0.1", closed)), "byte sent (no error)")
```

Output

```text
TCP received: b'helloworld'
UDP 1st: b'hello' · 2nd: b'world'
TCP connect: ConnectionRefusedError
UDP send: 1 byte sent (no error)
```

TCP hands over the two sends as one byte stream with no boundary. UDP receives the two pieces exactly as sent. On a port nobody listens on, TCP gets an RST refusal and fails at once, while UDP's send itself succeeds.

## Why it works

1. Each side has to announce "my first number" and get confirmation "I got your first number". SYN carries A's number, SYN+ACK carries B's number plus confirmation of A's, and the last ACK confirms B's. With only two messages, B wouldn't know its number had arrived.
2. RFC 9293 §3.5 gives the main reason for the three-way handshake: keeping an old connection request still drifting around the network (an old duplicate) from being mistaken for a new connection.
3. With numbers, the receiver can put things back in order and report missing numbers to get them resent. That's the basis of reliability.
4. UDP drops all this setup and sends the first message right away. Dealing with losses is up to the program on top.

## Where it breaks

- **TCP has no message boundaries.** There's no guarantee how much one `recv` returns, so the code above collected everything until FIN. That's why HTTP announces the body length in a `Content-Length` header.
- **The price of ordering**: if one early piece is lost, bytes that already arrived behind it aren't handed to the program until the lost piece is received again. QUIC, used by HTTP/3, keeps order separately per stream on top of UDP, so a loss in one stream doesn't block the others (RFC 9000).
- **A successful UDP send ≠ delivery**: as above, sending to a port with nobody there still succeeds. If no answer comes, the program itself has to wait and ask again.
- **Closing**: the side that closes first stays in TIME-WAIT for twice the maximum segment lifetime (2 MSL) (§3.6.1). That keeps late pieces of the old connection from mixing into the next one.

## Compared with

:::: compare
::: col
**TCP**

- Connects first (1 RTT)
- Guarantees order and resending
- A byte stream, no boundaries
- Examples: HTTP/1.1, HTTP/2, TLS
:::
::: col
**UDP**

- Sends right away, no setup
- No guarantees; the program handles it
- One message (datagram) at a time
- Examples: DNS queries, QUIC (HTTP/3)
:::
::::

::: fold
**If you know JavaScript**

In Node.js, the `net` module is TCP and the `dgram` module is UDP. Browser JavaScript can't open sockets directly; `fetch()` uses a TCP or QUIC connection inside the browser on your behalf.
:::

## Check yourself

::: check
Explain with the numbers why the handshake's second message carries ACK=101.

A sent SYN with SEQ=100, and SYN takes up one number. So B sends 101, meaning "I've got up to 100; next I expect 101".
:::

::: check
You sent "hello" and "world" separately over TCP. Could the receiver get "hellowor" and "ld"?

Yes. TCP is a byte stream and doesn't keep the boundaries of separate sends. To split messages, the program has to define a length or a separator.
:::

::: check
If DNS queries went only over TCP, what would each query cost extra?

A three-way handshake before any data, so at least 1 more RTT, and both sides have to keep connection state.
:::
