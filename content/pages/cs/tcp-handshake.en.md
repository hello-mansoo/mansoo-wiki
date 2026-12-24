---
{
  "title": "TCP Three-Way Handshake",
  "summary": "Three messages, SYN, SYN+ACK and ACK, line up both sides' start numbers before a TCP connection opens."
}
---
## Why bother?

Before a browser sends any data to a server, why does TCP always swap three messages first? Why not just start sending?

TCP numbers every byte it sends, so it can ask again for missing pieces and put shuffled pieces back in order (you saw this on the TCP and UDP page). For that to work, **both sides must tell each other "my numbers start here" and hear back that the other side got it**, before any data flows. The short greeting that settles this is the three-way handshake.

Without it, the receiver wouldn't know which number the first byte carries, so it couldn't put anything in order. It could also mistake an old connection request, one that wandered the network for a long time and arrived late, for a new visitor.

## Names first

- **Segment**: one piece TCP sends at a time. Its header at the front holds the numbers and flags.
- **Control bits**: on/off flags in the header. This page uses four: SYN (synchronize: line up numbers, start a connection), ACK (acknowledgment: an acknowledgment number is present), FIN (finish: nothing more to send) and RST (reset: start over, or refuse).
- **Sequence number (SEQ)**: a 32-bit number attached to every byte sent. It runs from 0 to 4,294,967,295 (2 to the 32nd power, minus 1) and wraps back to 0 at the end.
- **Initial sequence number (ISN)**: the start number picked anew for each connection. RFC 9293 §3.4.1 says to take a clock that ticks up by one roughly every 4 microseconds and add a value made from the connection's details and a secret key. From outside, it looks like a random number that is hard to guess.
- **Acknowledgment number**: the reply "I've got everything up to here, send this number next." Pictures and code write it as ACK=….
- **Three-way handshake**: the three messages swapped to open a TCP connection, SYN → SYN+ACK → ACK (§3.5).
- **Connection state**: the stage each side remembers on its own (§3.3.2). Opening uses CLOSED (no connection), LISTEN (waiting for visitors), SYN-SENT (sent a SYN, waiting for an answer), SYN-RECEIVED (got a SYN and answered, waiting for confirmation) and ESTABLISHED (connected). Closing uses FIN-WAIT-1, FIN-WAIT-2, CLOSE-WAIT, LAST-ACK and TIME-WAIT.
- **Round-trip time (RTT)** and **retransmission timeout (RTO)**: how long a message takes to go and get an answer back, and how long to wait for an answer before sending again.

It's like **the first words of a phone call**. "Hello, can you hear me?" (SYN) → "Yes, I hear you. Can you hear me?" (SYN+ACK) → "Yes, I hear you." (ACK) Only after those three lines do both people know "my voice gets there, and theirs gets here".

## Where we start

Client A (say, a browser) wants to connect to port 443 on server B. One connection is told apart by four values: A's IP address and port, and B's IP address and port.

| | Client A | Server B |
|---|---|---|
| State | CLOSED | LISTEN (waiting on port 443) |
| Start number | 511616025 (picked at random) | none yet; picks one when a SYN comes (1372175472) |
| Next number expected from the other side | unknown | unknown |

Both start numbers come from the code below, drawn with Python's random numbers (seed fixed at 2026). Real operating systems use the clock and secret key described above.

## Step by step

Three rules.

1. When sending, the SEQ field holds **my next number**.
2. **SYN and FIN take one number each.** A message carrying only an ACK takes none.
3. The ACK field holds **the next number I want from the other side**: the number received plus how many numbers that message took.

::: sketch
```json
{"caption": "Opening a TCP connection with random start numbers (SYN → SYN+ACK → ACK), closing it (FIN, ACK twice), and both states", "kind": "frames", "width": 860, "height": 540, "frames": [{"title": "start", "add": [{"id": "hA", "type": "box", "x": 50, "y": 14, "w": 200, "h": 52, "label": "client A", "fill": "solid"}, {"id": "hB", "type": "box", "x": 610, "y": 14, "w": 200, "h": 52, "label": "server B", "fill": "solid"}, {"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19}, {"id": "iA", "type": "text", "x": 55, "y": 140, "label": "starts at 511616025", "size": 18}, {"id": "lA", "type": "line", "x": 150, "y": 164, "x2": 150, "y2": 524, "tone": "gray"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "no start number yet", "size": 18}, {"id": "lB", "type": "line", "x": 710, "y": 164, "x2": 710, "y2": 524, "tone": "gray"}], "note": "Server B is in **LISTEN**, waiting for visitors; client A is **CLOSED**, with no connection. Before opening one, A picked a start number at random: ==511616025==.", "guess": {"ask": "What will A send first?", "choices": ["SYN", "ACK", "data"], "answer": ["SYN"]}}, {"title": "1 SYN", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 1372175472", "tone": "red", "size": 18}, {"id": "m0", "type": "arrow", "x": 156, "y": 204, "x2": 704, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18, "tone": "red"}], "note": "A sends a connection request (**SYN**): 'I'd like to connect; my numbers start at 511616025.' A is now SYN-SENT, waiting for an answer. B, on receiving it, becomes SYN-RECEIVED and picks its own random start number.", "guess": {"ask": "What ACK number goes in B's answer?", "choices": ["511616025", "511616026", "1372175472"], "answer": ["511616026"]}}, {"title": "2 SYN+ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 1372175472", "size": 18}, {"id": "m0", "type": "arrow", "x": 156, "y": 204, "x2": 704, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18}, {"id": "m1", "type": "arrow", "x": 704, "y": 248, "x2": 156, "y2": 256, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18, "tone": "red"}], "note": "B packs two things into one message: 'got your number, send ==511616026== next' (ACK) and 'my numbers start at 1372175472' (SYN). The SYN takes up one number, hence the +1. On receiving it, A becomes **ESTABLISHED**.", "guess": {"ask": "What ACK number will A's last handshake message carry?", "choices": ["1372175472", "1372175473", "511616026"], "answer": ["1372175473"]}}, {"title": "3 ACK: connected", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m1", "type": "arrow", "x": 704, "y": 248, "x2": 156, "y2": 256, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18}, {"id": "m2", "type": "arrow", "x": 156, "y": 292, "x2": 704, "y2": 300, "label": "ACK · SEQ=511616026 · ACK=1372175473", "size": 18, "tone": "red"}], "note": "A answers 'got yours too, send 1372175473 next'. Now **B is ESTABLISHED as well**. Each side knows the other's start number and has heard that its own arrived. Sending data is pictured on the TCP and UDP page.", "guess": {"ask": "Which mark will A send when it's done?", "choices": ["FIN", "RST", "SYN"], "answer": ["FIN"]}}, {"title": "4 FIN", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "FIN-WAIT-1", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSE-WAIT", "size": 19, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 156, "y": 292, "x2": 704, "y2": 300, "label": "ACK · SEQ=511616026 · ACK=1372175473", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "FIN · SEQ=511616026 · ACK=1372175473", "size": 18, "tone": "red"}], "note": "A sends the end mark (**FIN**): 'I'm done sending.' The ACK in step 3 used no number, so the FIN's SEQ is still 511616026. A becomes FIN-WAIT-1 and B becomes CLOSE-WAIT.", "guess": {"ask": "What ACK number will B use to confirm the FIN?", "choices": ["511616026", "511616027"], "answer": ["511616027"]}}, {"title": "5 ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "FIN-WAIT-2", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSE-WAIT", "size": 19}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "FIN · SEQ=511616026 · ACK=1372175473", "size": 18}, {"id": "m4", "type": "arrow", "x": 704, "y": 380, "x2": 156, "y2": 388, "label": "ACK · SEQ=1372175473 · ACK=511616027", "size": 18, "tone": "red"}], "note": "B confirms it got the FIN. A FIN also takes one number, so the ACK is ==511616027==. A is now **FIN-WAIT-2**, waiting for B's FIN. B may still send anything it has left.", "guess": {"ask": "Once B sends its FIN, is A CLOSED right away?", "choices": ["yes, at once", "no, it waits"], "answer": ["no, it waits"]}}, {"title": "6 FIN", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "TIME-WAIT", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LAST-ACK", "size": 19, "tone": "red"}, {"id": "m4", "type": "arrow", "x": 704, "y": 380, "x2": 156, "y2": 388, "label": "ACK · SEQ=1372175473 · ACK=511616027", "size": 18}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "FIN · SEQ=1372175473 · ACK=511616027", "size": 18, "tone": "red"}], "note": "B is done too and sends its **FIN**. B becomes LAST-ACK, waiting for the final confirmation, and A, having got the FIN, enters **TIME-WAIT**.", "guess": {"ask": "What ACK number will A's last message carry?", "choices": ["1372175473", "1372175474"], "answer": ["1372175474"]}}, {"title": "7 ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "TIME-WAIT", "size": 19}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "FIN · SEQ=1372175473 · ACK=511616027", "size": 18}, {"id": "m6", "type": "arrow", "x": 156, "y": 468, "x2": 704, "y2": 476, "label": "ACK · SEQ=511616027 · ACK=1372175474", "size": 18, "tone": "red"}], "note": "A sends the last ACK (1372175474), and B, on receiving it, wraps up as **CLOSED**. A is still in TIME-WAIT: if this ACK got lost, B would resend its FIN, and A must be there to answer again.", "guess": {"ask": "How long does A stay in TIME-WAIT?", "choices": ["0 s", "2 MSL", "forever"], "answer": ["2 MSL"]}}, {"title": "after 2 MSL", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "CLOSED", "size": 19}, {"id": "m6", "type": "arrow", "x": 156, "y": 468, "x2": 704, "y2": 476, "label": "ACK · SEQ=511616027 · ACK=1372175474", "size": 18}, {"id": "msl", "type": "text", "x": 170, "y": 512, "label": "waits 2 × MSL = 2 × 2 min = 4 min, then CLOSED", "tone": "red", "size": 19}], "note": "After waiting ==2 MSL==, A becomes CLOSED. MSL (Maximum Segment Lifetime) is the longest a segment can stay in the network; RFC 9293 takes it as 2 minutes. The wait keeps late stragglers out of the next connection."}]}
```
:::

A is on the left, B on the right, and time runs downward. The box under each name is that side's state, and red marks what just changed. Steps 1–3 open the connection; steps 4–7 close it.

Let's run the same rules as code. The state changes all live in one table (`MOVE`). It is a small model that only covers the order in the picture.

```python
import random

rng = random.Random(2026)        # fixed seed, so the 'random' numbers are the same every run
nxt = {"A": rng.getrandbits(32), "B": rng.getrandbits(32)}   # start numbers (ISN), 0 to 2**32-1
print("start numbers  A:", nxt["A"], " B:", nxt["B"])
want = {}                        # next number expected from the other side = the ACK I send
state = {"A": "CLOSED", "B": "LISTEN"}
MOVE = {("CLOSED", "SYN sent"): "SYN-SENT", ("LISTEN", "SYN got"): "SYN-RECEIVED",
        ("SYN-SENT", "SYN+ACK got"): "ESTABLISHED", ("SYN-RECEIVED", "ACK got"): "ESTABLISHED",
        ("ESTABLISHED", "FIN sent"): "FIN-WAIT-1", ("ESTABLISHED", "FIN got"): "CLOSE-WAIT",
        ("FIN-WAIT-1", "ACK got"): "FIN-WAIT-2", ("CLOSE-WAIT", "FIN sent"): "LAST-ACK",
        ("FIN-WAIT-2", "FIN got"): "TIME-WAIT", ("LAST-ACK", "ACK got"): "CLOSED"}

def send(who, kind):
    other = "B" if who == "A" else "A"
    seq, ack = nxt[who], want.get(who, "-")
    size = 1 if kind in ("SYN", "SYN+ACK", "FIN") else 0   # SYN and FIN take one number, a bare ACK none
    nxt[who] = (seq + size) % 2**32
    want[other] = (seq + size) % 2**32
    state[who] = MOVE.get((state[who], kind + " sent"), state[who])
    state[other] = MOVE.get((state[other], kind + " got"), state[other])
    print(f"{who}->{other} {kind:7} SEQ={seq:<10} ACK={ack:<10}  A={state['A']:<11} B={state['B']}")

for who, kind in [("A", "SYN"), ("B", "SYN+ACK"), ("A", "ACK"),
                  ("A", "FIN"), ("B", "ACK"), ("B", "FIN"), ("A", "ACK")]:
    send(who, kind)
```

Output

```text
start numbers  A: 511616025  B: 1372175472
A->B SYN     SEQ=511616025  ACK=-           A=SYN-SENT    B=SYN-RECEIVED
B->A SYN+ACK SEQ=1372175472 ACK=511616026   A=ESTABLISHED B=SYN-RECEIVED
A->B ACK     SEQ=511616026  ACK=1372175473  A=ESTABLISHED B=ESTABLISHED
A->B FIN     SEQ=511616026  ACK=1372175473  A=FIN-WAIT-1  B=CLOSE-WAIT
B->A ACK     SEQ=1372175473 ACK=511616027   A=FIN-WAIT-2  B=CLOSE-WAIT
B->A FIN     SEQ=1372175473 ACK=511616027   A=TIME-WAIT   B=LAST-ACK
A->B ACK     SEQ=511616027  ACK=1372175474  A=TIME-WAIT   B=CLOSED
```

- The ACK column is always the other side's last SEQ plus the count of numbers that message took.
- The ACK on the third line and the FIN on the fourth share a SEQ, because a message carrying only an ACK uses no number. RFC 9293 Figure 6 shows the same thing: the last ACK and the first data after it have the same SEQ.

## Why it works

1. To number bytes, each side needs four things: send its own start number, hear that it arrived, receive the other side's start number, and confirm it got it. RFC 9293 §3.4.1 lists exactly these four steps.
2. The middle two, "got your number" (ACK) and "here's mine" (SYN), are both things B says to A. So **they fit in one message**, and four become three.
3. Two is too few. With only SYN and SYN+ACK, **B never hears whether its own start number reached A.**
4. The bigger reason is the **old duplicate SYN**. RFC 9293 §3.5 gives the main reason for the three-way handshake as keeping old connection requests from causing confusion. The picture below is RFC 9293 Figure 8, which shows that case.

::: sketch
```json
{"caption": "RFC 9293 Figure 8: an old SYN (SEQ=90) arrives first, and the third message lets A fix it with RST", "kind": "frames", "width": 860, "height": 520, "frames": [{"title": "start", "add": [{"id": "hA", "type": "box", "x": 50, "y": 14, "w": 200, "h": 52, "label": "client A", "fill": "solid"}, {"id": "hB", "type": "box", "x": 610, "y": 14, "w": 200, "h": 52, "label": "server B", "fill": "solid"}, {"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19}, {"id": "iA", "type": "text", "x": 55, "y": 140, "label": "starts at 100", "size": 18}, {"id": "lA", "type": "line", "x": 150, "y": 164, "x2": 150, "y2": 504, "tone": "gray"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "picks its own later", "size": 18}, {"id": "lB", "type": "line", "x": 710, "y": 164, "x2": 710, "y2": 504, "tone": "gray"}, {"id": "new", "type": "arrow", "x": 156, "y": 204, "x2": 390, "y2": 212, "label": "SYN · SEQ=100 …", "size": 18, "tone": "red"}, {"id": "ghost", "type": "text", "x": 280, "y": 242, "label": "an old SYN (SEQ=90) is still around", "tone": "gray", "size": 18}], "note": "A sent a SYN with SEQ=100, and it is still on its way. Meanwhile an **old SYN** (SEQ=90), sent long ago and delayed on the road, is still in the network. The numbers are those of RFC 9293 Figure 8.", "guess": {"ask": "Can B tell the old SYN from the new one?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "old SYN arrives", "remove": ["ghost"], "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 300", "tone": "red", "size": 18}, {"id": "new", "type": "arrow", "x": 156, "y": 204, "x2": 390, "y2": 212, "label": "SYN · SEQ=100 …", "size": 18, "tone": "gray"}, {"id": "dup", "type": "arrow", "x": 390, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=90 (old)", "size": 18, "tone": "red"}], "note": "The old SYN reaches B first. B has no way to tell it is old, so it accepts it as usual and becomes **SYN-RECEIVED**.", "guess": {"ask": "What ACK number goes in B's SYN+ACK?", "choices": ["91", "101", "301"], "answer": ["91"]}}, {"title": "SYN+ACK", "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 300", "size": 18}, {"id": "dup", "type": "arrow", "x": 390, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=90 (old)", "size": 18, "tone": "gray"}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=300 · ACK=91", "size": 18, "tone": "red"}, {"id": "bad", "type": "text", "x": 170, "y": 326, "label": "expected 101, got 91!", "tone": "red", "size": 18}], "note": "B answers with SYN+ACK carrying 'ACK=91'. A started at 100, so it was waiting for 101. **91 is not an answer to A's SYN.**", "guess": {"ask": "A receives ACK=91. What does it do?", "choices": ["accepts it", "refuses with RST", "just waits"], "answer": ["refuses with RST"]}}, {"title": "RST", "remove": ["bad"], "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "picks its own later", "size": 18}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=300 · ACK=91", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "RST · SEQ=91", "size": 18, "tone": "red"}], "note": "A sends **RST** (reset): 'that connection isn't mine.' The RST's SEQ is the ACK value it received, 91, so B will believe it. B goes back to **LISTEN**.", "guess": {"ask": "When the real SYN (100) arrives, what does B do?", "choices": ["a normal handshake", "refuses again"], "answer": ["a normal handshake"]}}, {"title": "new SYN arrives", "add": [{"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 400", "tone": "red", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "RST · SEQ=91", "size": 18}, {"id": "new", "type": "arrow", "x": 390, "y": 380, "x2": 704, "y2": 388, "label": "SYN · SEQ=100", "size": 18, "tone": "red"}], "note": "The real SYN (SEQ=100), running late, arrives now. B becomes SYN-RECEIVED again and this time picks 400 as its start number.", "guess": {"ask": "What ACK number goes in B's new SYN+ACK?", "choices": ["91", "101", "401"], "answer": ["101"]}}, {"title": "SYN+ACK", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 400", "size": 18}, {"id": "new", "type": "arrow", "x": 390, "y": 380, "x2": 704, "y2": 388, "label": "SYN · SEQ=100", "size": 18}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "SYN+ACK · SEQ=400 · ACK=101", "size": 18, "tone": "red"}], "note": "B sends SYN+ACK (SEQ=400, ACK=101). This time it is the ==101== A was waiting for, so A becomes **ESTABLISHED**."}, {"title": "ACK: connected", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 704, "y": 424, "x2": 156, "y2": 432, "label": "SYN+ACK · SEQ=400 · ACK=101", "size": 18}, {"id": "m6", "type": "arrow", "x": 156, "y": 468, "x2": 704, "y2": 476, "label": "ACK · SEQ=101 · ACK=401", "size": 18, "tone": "red"}], "note": "A's ACK (ACK=401) arrives and **B is ESTABLISHED too**. B opens the connection only after the third message, where A confirms 'this is the one I asked for'. With only two messages, B would have held on to a connection opened by the old SYN."}]}
```
:::

Picking start numbers fresh for each connection, and hard to guess, serves the same purpose. If every connection started at 0, late pieces from the last connection could easily overlap the new one's numbers, and an outsider could easily guess numbers and slip in fake pieces (§3.4.1).

::: why
The third message says both "I got B's number" and "this connection is the one I want right now". B opens the connection only once that confirmation arrives.
:::

## Where it breaks

**When a message is lost**, TCP waits and sends it again with the same number. This is called retransmission. For the very first SYN, no round trip has been measured yet, so it waits the 1 second RFC 6298 §2.1 recommends, and doubles the wait after each miss (§5.5).

::: sketch
```json
{"caption": "If the first SYN is lost: wait 1 second, then send it again with the same number", "kind": "frames", "width": 860, "height": 420, "frames": [{"title": "SYN lost", "add": [{"id": "hA", "type": "box", "x": 50, "y": 14, "w": 200, "h": 52, "label": "client A", "fill": "solid"}, {"id": "hB", "type": "box", "x": 610, "y": 14, "w": 200, "h": 52, "label": "server B", "fill": "solid"}, {"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19, "tone": "red"}, {"id": "iA", "type": "text", "x": 55, "y": 140, "label": "starts at 511616025", "size": 18}, {"id": "lA", "type": "line", "x": 150, "y": 164, "x2": 150, "y2": 404, "tone": "gray"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "LISTEN", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "no start number yet", "size": 18}, {"id": "lB", "type": "line", "x": 710, "y": 164, "x2": 710, "y2": 404, "tone": "gray"}, {"id": "lost", "type": "arrow", "x": 156, "y": 204, "x2": 460, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18, "tone": "red"}, {"id": "x", "type": "text", "x": 470, "y": 208, "label": "✕", "tone": "red", "size": 26}, {"id": "timer", "type": "box", "x": 170, "y": 232, "w": 250, "h": 40, "label": "timer: 1 s, tick tock", "tone": "yellow", "fill": "hachure", "size": 19}], "note": "A's SYN vanished on the way. When sending, A started a **retransmission timer**. It hasn't measured a round trip yet, so it waits the starting value RFC 6298 recommends: ==1 second==.", "guess": {"ask": "No answer for 1 second. What does A do?", "choices": ["SYN with a new number", "SYN with the same number", "give up at once"], "answer": ["SYN with the same number"]}}, {"title": "again after 1 s", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "SYN-SENT", "size": 19}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19, "tone": "red"}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 1372175472", "tone": "red", "size": 18}, {"id": "lost", "type": "arrow", "x": 156, "y": 204, "x2": 460, "y2": 212, "label": "SYN · SEQ=511616025", "size": 18, "tone": "gray"}, {"id": "x", "type": "text", "x": 470, "y": 208, "label": "✕", "tone": "gray", "size": 26}, {"id": "re", "type": "arrow", "x": 156, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=511616025 (again)", "size": 18, "tone": "red"}, {"id": "timer", "type": "box", "x": 170, "y": 276, "w": 250, "h": 40, "label": "if lost again, wait 2 s", "tone": "yellow", "fill": "hachure", "size": 19}], "note": "A second passes with no answer, so A sends the SYN again with **the same SEQ**. This time it arrives and B becomes SYN-RECEIVED. Had it been lost again, A would have doubled the wait to 2 seconds.", "guess": {"ask": "What ACK number goes in B's SYN+ACK?", "choices": ["511616026", "511616027"], "answer": ["511616026"]}}, {"title": "SYN+ACK", "remove": ["timer"], "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "SYN-RECEIVED", "size": 19}, {"id": "iB", "type": "text", "x": 615, "y": 140, "label": "starts at 1372175472", "size": 18}, {"id": "re", "type": "arrow", "x": 156, "y": 248, "x2": 704, "y2": 256, "label": "SYN · SEQ=511616025 (again)", "size": 18}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18, "tone": "red"}], "note": "B answers with SYN+ACK. The resent SYN carries the same number, so the ACK is the same ==511616026== as before. A becomes ESTABLISHED.", "guess": {"ask": "What must arrive for B to become ESTABLISHED?", "choices": ["A's ACK", "another SYN from A"], "answer": ["A's ACK"]}}, {"title": "ACK: connected", "add": [{"id": "sA", "type": "box", "x": 55, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "blue"}, {"id": "sB", "type": "box", "x": 615, "y": 78, "w": 190, "h": 40, "label": "ESTABLISHED", "size": 19, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 704, "y": 292, "x2": 156, "y2": 300, "label": "SYN+ACK · SEQ=1372175472 · ACK=511616026", "size": 18}, {"id": "m3", "type": "arrow", "x": 156, "y": 336, "x2": 704, "y2": 344, "label": "ACK · SEQ=511616026 · ACK=1372175473", "size": 18, "tone": "red"}], "note": "With A's ACK, B is ESTABLISHED too. The connection opened a second late, with the same numbers. If SYNs keep vanishing, A keeps resending with longer waits and finally gives up with a 'timed out'."}]}
```
:::

If SYNs keep vanishing, the connection fails in the end. RFC 9293 §3.8.3 requires that SYN retransmission can go on for at least 3 minutes; an app may give up sooner. That is why a firewall that silently drops SYNs gives you "timed out". A port nobody listens on is different: a refusal (RST) comes straight back, and you get "connection refused".

**The operating system does the handshake, not your program.** The connection is already open before the server program calls `accept()`.

```python
import socket

srv = socket.socket()                      # a TCP socket
srv.bind(("127.0.0.1", 0))
srv.listen(5)                              # LISTEN: up to 5 not-yet-accepted connections wait in line
cli = socket.socket()
cli.connect(srv.getsockname())             # here the two operating systems do SYN -> SYN+ACK -> ACK
print("connect() returned; the server program hasn't called accept() yet")
conn, addr = srv.accept()                  # just takes an already-open connection off the line
print("accepted peer port == client's port?", addr[1] == cli.getsockname()[1])
for s in (conn, cli, srv):
    s.close()
```

Output

```text
connect() returned; the server program hasn't called accept() yet
accepted peer port == client's port? True
```

The 5 in `listen(5)` is the backlog. In the Python docs' words, it is "the number of unaccepted connections that the system will allow before refusing new connections".

**A SYN flood aims at that line.** An attacker sends a flood of SYNs from fake source addresses. The server sets up state for each and sends SYN+ACK, but the final ACK never comes. Once half-open connections stuck in SYN-RECEIVED fill the backlog, real visitors' SYNs are ignored or other entries get pushed out (RFC 4987 §2.2).

**SYN cookies** keep no SYN-RECEIVED state at all. They pack what is needed into the start number of the SYN+ACK (RFC 4987 §3.6). A real visitor sends that number plus 1 back as its ACK, so the server only has to redo the calculation and compare. Below is a model that keeps just that idea. Real schemes also pack time-changing bits and option details such as the maximum segment size (MSS) into the number.

```python
import hashlib, hmac

SECRET = b"only-the-server-knows"          # a secret only the server has

def cookie(ip, port, minute):              # mix the visitor's address, port and time with the secret, keep 32 bits
    msg = f"{ip}:{port}|{minute}".encode()
    return int.from_bytes(hmac.new(SECRET, msg, hashlib.sha256).digest()[:4], "big")

def ack_ok(ip, port, ack, now):            # nothing was stored: recompute and compare
    return any((cookie(ip, port, m) + 1) % 2**32 == ack for m in (now, now - 1))

y = cookie("198.51.100.7", 51000, minute=1000)    # when a SYN comes, use this as the SYN+ACK's SEQ
print("SEQ of the SYN+ACK (cookie):", y)
print("real visitor's ACK      :", ack_ok("198.51.100.7", 51000, (y + 1) % 2**32, now=1000))
print("ACK a minute later      :", ack_ok("198.51.100.7", 51000, (y + 1) % 2**32, now=1001))
print("guessed ACK             :", ack_ok("198.51.100.7", 51000, 12345, now=1000))
print("ACK ten minutes later   :", ack_ok("198.51.100.7", 51000, (y + 1) % 2**32, now=1010))
```

Output

```text
SEQ of the SYN+ACK (cookie): 4076241088
real visitor's ACK      : True
ACK a minute later      : True
guessed ACK             : False
ACK ten minutes later   : False
```

It isn't free. RFC 4987 names losing some TCP options, above all window scaling, as the biggest price of SYN cookies. So systems usually turn them on only under load that looks like an attack, or when an administrator asks.

**TIME-WAIT can stop a quick restart.** Stop a server program and start it again right away, and you may get an "Address already in use" error. The Python docs explain that the previous run left its socket in TIME-WAIT, and that setting the `SO_REUSEADDR` option lets you reuse it without waiting.

**Numbers go round.** After 4,294,967,295, SEQ wraps to 0, so all the arithmetic is done as the remainder after dividing by 2 to the 32nd. The clock that picks start numbers goes round about every 4.55 hours (§3.4.1).

## Compared with

:::: compare
::: col
**Opening: the three-way handshake**

- SYN → SYN+ACK → ACK, three messages
- Lines up both start numbers
- A can send data 1 RTT after sending its SYN, once the answer is back
:::
::: col
**Closing: FIN and ACK, twice**

- FIN → ACK, FIN → ACK, four messages
- Each direction closes on its own, so one side can keep sending after the other has closed (half-close, §3.6.1)
- The side that closed first waits 2 MSL in TIME-WAIT
:::
::::

- **FIN vs RST**: FIN is a polite goodbye, "I've sent everything"; RST hangs up at once. Sending RST throws the connection state away immediately (§3.6).
- **UDP**: no handshake, so the first message goes out right away. In exchange, the program itself must deal with lost messages.
- **The TLS handshake**: HTTPS runs another handshake, for encryption, on top of a TCP connection that has already finished its own. They do different jobs: TCP lines up numbers, TLS lines up keys.

::: fold
**If you know JavaScript**

Node.js's `server.listen()` takes the same line length (backlog), with a default of 511; the operating system's settings decide the real length. A client socket's `'connect'` event fires "when a socket connection is successfully established", that is, after the three-way handshake. In the browser, `fetch()` does the handshake for you, so it never shows up in your code.
:::

## Check yourself

::: check
If A's start number is 4294967295, what ACK number goes in B's SYN+ACK?

0. The SYN takes one number, which would make 4294967296, but numbers wrap to 0 at 2 to the 32nd.
:::

::: check
Say in your own words what goes wrong with only two messages.

B never hears whether its own start number reached A. And when a late old SYN arrives, B would count the connection as open the moment it answers, leaving A no chance to say "that one isn't mine".
:::

::: check
Write it out without looking: A starts at 1000 and B at 5000. Open the connection, have A send 'hi' (2 bytes) and B confirm, then A closes first. Write the SEQ and ACK of every message.

SYN 1000 → SYN+ACK 5000·1001 → ACK 1001·5001 → 'hi' 1001·5001 → ACK 5001·1003 → FIN 1003·5001 → ACK 5001·1004 → FIN 5001·1004 → ACK 1004·5002. SEQ comes first, ACK second.
:::

::: check
You stopped a server and started it again, and got "Address already in use". Which state caused it, and why is that state needed?

TIME-WAIT, which the side that closed first enters. It waits 2 MSL so it can answer again if the last ACK was lost, and so late stragglers can't mix into the next connection on the same address and port.
:::
