---
{
  "title": "SSE and WebSocket: letting the server speak first",
  "summary": "Open one connection and let the server send first. SSE keeps an HTTP response open; WebSocket leaves HTTP so both sides can send."
}
---
## Why bother?

In a chat window the answer flows out a few letters at a time, and on an order page "paid" turns into "shipped" without a reload. Yet [HTTP](/wiki/cs/http) is a protocol where the server answers only when the client asks. When the server has news, it cannot speak first.

The easiest way around this is to keep asking, which is **polling** ([Async jobs and polling](/wiki/cs/async-jobs-polling)). But the sooner you want to know, the more often you must ask, and the server and the network do that much more wasted work (RFC 6202 section 2.1).

So two ways appeared to **open a connection once and let the server send whenever there is news**. Let's follow, line by line, what the two of them really put on the wire.

## Names first

- **Polling**: the client sends a request at regular intervals asking "anything new?".
- **Long polling**: polling where the server holds its response until there is news or a set time runs out. The client then sends the next request straight away (RFC 6202 section 2.1).
- **Server-Sent Events (SSE)**: the server leaves one HTTP response open and keeps sending events down it as text. The format of that response body is called an event stream (`text/event-stream`), and the browser's way to receive it is the `EventSource` interface (WHATWG HTML Standard section 9.2).
- **WebSocket**: a protocol that starts with one HTTP request and turns the same TCP connection into a path where either side can send at any time. RFC 6455 defines it.
- **Opening handshake and upgrade**: the client asks to "switch the protocol on this connection" with an `Upgrade: websocket` header, and the server agrees with status code **101** (Switching Protocols).
- **Frame**: the unit WebSocket carries data in. A kind number (the opcode) and a length sit at its head. There are text and binary frames, plus control frames: close, ping and pong.
- **Masking**: the rule that the content of every frame the client sends is XORed (1 where two bits differ) with a 4-byte key.
- **Ping and pong**: control frames; a ping must be answered with a pong. They are used to check that the connection is still alive.
- **Unidirectional, bidirectional, full-duplex**: one side sends, both sides send, and both sides can send at the same time without waiting for each other. SSE is unidirectional, from server to client, and WebSocket is, in the words of RFC 6455, a channel where "each side can, independently from the other, send data at will".

As a picture: SSE is a **radio**. You tune in once and only the station talks. WebSocket is a **phone call**. Once connected, both of you talk whenever you like.

## Where we start

The page for order 42 of a shop (`shop.example`) is open. The server wants to announce the state of this order three times.

| Order | Value sent | Meaning |
|---|---|---|
| 1 | `paid` | payment received |
| 2 | `packed` | packed |
| 3 | `shipped` | out for delivery |

The screen is empty and no connection is open yet. We will send the same three updates once over SSE and once over WebSocket. The addresses and values are examples.

## Step by step

SSE first. There is one rule. **The browser sends one GET, and the server, without closing that response, sends each event as "a few lines + a blank line".**

::: sketch
```json
{"caption": "SSE: three updates flow down one open response, and the browser picks up after a drop", "kind": "frames", "width": 760, "height": 464, "frames": [{"title": "start", "add": [{"id": "browser", "type": "box", "x": 16, "y": 10, "w": 170, "h": 46, "label": "Browser", "size": 20}, {"id": "server", "type": "box", "x": 574, "y": 10, "w": 170, "h": 46, "label": "Server", "size": 20}, {"id": "idle", "type": "text", "x": 284, "y": 33, "label": "no open connection", "tone": "gray", "size": 18}, {"id": "panel", "type": "box", "x": 16, "y": 68, "w": 728, "h": 220}, {"id": "w0", "type": "text", "x": 50, "y": 90, "label": "(nothing has been sent yet)", "tone": "gray", "size": 18}, {"id": "cl", "type": "box", "x": 16, "y": 298, "w": 430, "h": 154}, {"id": "cr", "type": "box", "x": 458, "y": 298, "w": 286, "h": 154}, {"id": "clh", "type": "text", "x": 30, "y": 322, "label": "What the browser remembers", "size": 19}, {"id": "crh", "type": "text", "x": 472, "y": 322, "label": "Screen: order 42", "size": 19}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "last event ID: (none)", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "reconnect wait: browser default", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "HTTP requests sent: 0", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "(empty)", "tone": "gray", "size": 18}], "note": "The page for order 42 is open. When the page creates an `EventSource`, the browser sets its state to **CONNECTING (0)** and prepares a connection. Nothing is on the wire yet.", "guess": {"ask": "What does the browser send first?", "choices": ["one GET request", "an empty event", "nothing"], "answer": ["one GET request"]}}, {"title": "one GET", "remove": ["idle"], "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "HTTP request", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Browser → server", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "GET /orders/42/events HTTP/1.1", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Host: shop.example", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Accept: text/event-stream", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "HTTP requests sent: 1", "tone": "red", "size": 18}], "note": "The browser sends **one GET request**. The standard says the browser may add the `Accept: text/event-stream` header. After this the browser ==asks nothing more==."}, {"title": "the response opens", "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "HTTP response (left open)", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Server → browser", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "HTTP/1.1 200 OK", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Content-Type: text/event-stream", "tone": "red", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "(blank line: the body starts and is not closed)", "tone": "gray", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": ": order 42", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "retry: 3000", "tone": "red", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "(blank line)", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "tone": "red", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "reconnect wait: 3000 ms", "tone": "red", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "HTTP requests sent: 1", "size": 18}], "note": "The server answers **200** with `Content-Type: text/event-stream` and ==does not end the response==. The state becomes **OPEN (1)**. A line starting with a colon is a comment and is ignored; the `retry: 3000` line sets the wait after a drop to 3000 ms.", "guess": {"ask": "The line data: paid has arrived. When does it show on screen?", "choices": ["at once", "after the blank line"], "answer": ["after the blank line"]}}, {"title": "first event", "remove": ["w5", "w6"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "more lines of the same response", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "id: 1", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "event: status", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "data: paid", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "(blank line) → one event is complete", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "last event ID: 1", "tone": "red", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "reconnect wait: 3000 ms", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "tone": "red", "size": 18}], "note": "The first update. The `id`, `event` and `data` lines arrive in turn, and only the **blank line** completes the event. Now `paid` appears on the screen and the browser notes ==last event ID 1==. The browser asked for nothing in between."}, {"title": "a comment and event two", "add": [{"id": "w1", "type": "text", "x": 50, "y": 115, "label": ": keep-alive", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "(blank line)", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "id: 2", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "event: status", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "data: packed", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "(blank line) → one event is complete", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "last event ID: 2", "tone": "red", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "tone": "red", "size": 18}], "note": "While things are quiet the server sends a comment line (`: keep-alive`). Nothing happens on the screen, but it stops boxes in the middle from cutting a silent connection. Then the second update (`packed`) is completed by its blank line. The last event ID is **2**.", "guess": {"ask": "If event three is cut before its blank line, what happens to its data line?", "choices": ["it is shown", "it is discarded"], "answer": ["it is discarded"]}}, {"title": "dropped midway", "remove": ["w5", "w6"], "add": [{"id": "flow", "type": "line", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "red", "label": "the connection dropped", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "id: 3", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "event: status", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "data: shipped", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "✕ dropped before the blank line → discarded", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "last event ID: 2", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "size": 18}], "note": "The third update was on its way when the connection dropped **before the blank line**. The unfinished event is ==discarded==: nothing new on the screen, and the last event ID stays **2**. The browser goes back to CONNECTING (0) and waits 3000 ms.", "guess": {"ask": "Which header does the reconnecting request carry?", "choices": ["Last-Event-ID: 2", "Last-Event-ID: 3", "none"], "answer": ["Last-Event-ID: 2"]}}, {"title": "reconnecting on its own", "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "a new HTTP request", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Browser → server (after 3000 ms, on its own)", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "GET /orders/42/events HTTP/1.1", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Host: shop.example", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Accept: text/event-stream", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "Last-Event-ID: 2", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "HTTP requests sent: 2", "tone": "red", "size": 18}], "note": "Without being told to, the browser **asks again on its own**. This time the request carries `Last-Event-ID: 2`, meaning \"I have everything up to 2\"."}, {"title": "picking up", "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "a new response (left open again)", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Server → browser", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "HTTP/1.1 200 OK", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "(headers and the retry line as before)", "tone": "gray", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "id: 3", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "event: status", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "data: shipped", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "data: track KR123", "size": 18}, {"id": "w7", "type": "text", "x": 50, "y": 265, "label": "(blank line) → one event is complete", "tone": "red", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "last event ID: 3", "tone": "red", "size": 18}, {"id": "l3", "type": "text", "x": 30, "y": 436, "label": "HTTP requests sent: 2", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped · track KR123", "tone": "red", "size": 18}], "note": "The server reads that header and sends from 3 on. That part is the server's own code, not the standard. There are two `data` lines, so the value is two lines joined by a newline. The blank line arrives, the screen updates, and the last event ID becomes **3**."}, {"title": "close", "remove": ["flow", "w2", "w3", "w4", "w5", "w6", "w7"], "add": [{"id": "idle", "type": "text", "x": 289, "y": 33, "label": "connection closed", "tone": "gray", "size": 18}, {"id": "w0", "type": "text", "x": 50, "y": 90, "label": "(the page called close() and the connection ended)", "tone": "gray", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "(the browser will not reconnect now)", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CLOSED (2)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "last event ID: 3", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped · track KR123", "size": 18}], "note": "The order is done and the page closes the connection. The state is **CLOSED (2)** and the browser will not reconnect. For three updates it sent ==two requests in all==: the first one, and one after the drop."}]}
```
:::

The box in the middle is the text crossing the wire in this step. Blue lines say who is sending, and red lines are the ones to look at. Bottom left is what the browser remembers, and bottom right is the screen.

Now WebSocket. **One HTTP request and response switch the protocol, and then both sides send frames on the same connection.** The pairs of characters are bytes written in hexadecimal.

::: sketch
```json
{"caption": "WebSocket: an HTTP handshake, then frames both ways on the same connection, closed by Close frames", "kind": "frames", "width": 760, "height": 464, "frames": [{"title": "start", "add": [{"id": "browser", "type": "box", "x": 16, "y": 10, "w": 170, "h": 46, "label": "Browser", "size": 20}, {"id": "server", "type": "box", "x": 574, "y": 10, "w": 170, "h": 46, "label": "Server", "size": 20}, {"id": "idle", "type": "text", "x": 284, "y": 33, "label": "no open connection", "tone": "gray", "size": 18}, {"id": "panel", "type": "box", "x": 16, "y": 68, "w": 728, "h": 220}, {"id": "w0", "type": "text", "x": 50, "y": 90, "label": "(nothing has been sent yet)", "tone": "gray", "size": 18}, {"id": "cl", "type": "box", "x": 16, "y": 298, "w": 430, "h": 154}, {"id": "cr", "type": "box", "x": 458, "y": 298, "w": 286, "h": 154}, {"id": "clh", "type": "text", "x": 30, "y": 322, "label": "What the browser remembers", "size": 19}, {"id": "crh", "type": "text", "x": 472, "y": 322, "label": "Screen: order 42", "size": 19}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CONNECTING (0)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "protocol in use: (nothing yet)", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "frames sent 0 · frames received 0", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "(empty)", "tone": "gray", "size": 18}], "note": "The same page, this time over WebSocket. The state is **CONNECTING (0)**. The browser first opens a TCP connection to the server (plus TLS for a `wss://` address). The picture follows what crosses the wire after that.", "guess": {"ask": "What is the first message on the wire of a WebSocket connection?", "choices": ["an HTTP GET request", "a WebSocket frame"], "answer": ["an HTTP GET request"]}}, {"title": "opening handshake: request", "remove": ["idle"], "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "HTTP request", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Browser → server", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "GET /orders/42 HTTP/1.1", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Host: shop.example", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Upgrade: websocket", "tone": "red", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "Connection: Upgrade", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==", "tone": "red", "size": 18}, {"id": "w6", "type": "text", "x": 50, "y": 240, "label": "Sec-WebSocket-Version: 13", "size": 18}, {"id": "w7", "type": "text", "x": 50, "y": 265, "label": "Origin: https://shop.example", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "protocol in use: HTTP/1.1", "tone": "red", "size": 18}], "note": "The first message is not a WebSocket frame but an **HTTP GET request**. `Upgrade: websocket` asks to switch protocols, and the key is 16 random bytes written in base64. `Origin` says which site's page is opening the connection. The key shown is the example value from RFC 6455.", "guess": {"ask": "Which status code does the server send when it agrees to switch?", "choices": ["200", "101", "202"], "answer": ["101"]}}, {"title": "opening handshake: 101", "remove": ["w6", "w7"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "HTTP response", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Server → browser", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "HTTP/1.1 101 Switching Protocols", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "Upgrade: websocket", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "Connection: Upgrade", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=", "tone": "red", "size": 18}, {"id": "w5", "type": "text", "x": 50, "y": 215, "label": "(HTTP ends here; only frames from now on)", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "protocol in use: WebSocket frames", "tone": "red", "size": 18}], "note": "The server accepts with **101 Switching Protocols**. `Sec-WebSocket-Accept` is the key with a fixed string appended, put through SHA-1 and base64. Once the browser has checked it, the state is **OPEN (1)** and ==this connection is no longer HTTP==."}, {"title": "the server speaks first", "remove": ["w5"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "one frame", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "81 04 70 61 69 64", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "81 = final piece (FIN) + text", "tone": "gray", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "04 = no mask + 4 bytes of content", "tone": "gray", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "70 61 69 64 = paid", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: OPEN (1)", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "protocol in use: WebSocket frames", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "frames sent 0 · frames received 1", "tone": "red", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "tone": "red", "size": 18}], "note": "The server sends first, without being asked. One frame is 6 bytes: two header bytes give the kind and the length, and the rest is the content (`paid`). No HTTP headers travel again.", "guess": {"ask": "What do only frames sent by the browser carry?", "choices": ["a 4-byte masking key", "a status code", "an id line"], "answer": ["a 4-byte masking key"]}}, {"title": "the browser sends too", "add": [{"id": "flow", "type": "arrow", "x": 196, "y": 43, "x2": 564, "y2": 43, "tone": "blue", "label": "one frame (masked)", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Browser → server", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "81 85 37 fa 21 3d 7f 9f 4d 51 58", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "85 = masked + 5 bytes of content", "tone": "gray", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "37 fa 21 3d = the masking key", "tone": "gray", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "7f 9f 4d 51 58 = Hello after XOR with the key", "tone": "gray", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "frames sent 1 · frames received 1", "tone": "red", "size": 18}, {"id": "r0", "type": "text", "x": 472, "y": 352, "label": "paid", "size": 18}], "note": "The browser can send at any time too. A frame from the browser carries a **4-byte masking key**, and its content is XORed with that key. The server XORs again with the same key and gets `Hello`. These 11 bytes are the example in RFC 6455 section 5.7."}, {"title": "two updates in a row", "remove": ["w4"], "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 43, "x2": 196, "y2": 43, "tone": "blue", "label": "two frames in a row", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Server → browser", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "81 06 70 61 63 6b 65 64   (packed)", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 50, "y": 140, "label": "81 07 73 68 69 70 70 65 64   (shipped)", "tone": "red", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "(no request in between; 2 header bytes per frame)", "tone": "gray", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "frames sent 1 · frames received 3", "tone": "red", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "tone": "red", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped", "tone": "red", "size": 18}], "note": "Two updates arrive one after the other. ==No request comes in between==. Each frame adds only 2 header bytes."}, {"title": "ping and pong", "add": [{"id": "flow", "type": "arrow", "x": 564, "y": 24, "x2": 196, "y2": 24, "tone": "blue"}, {"id": "flow2", "type": "arrow", "x": 196, "y": 44, "x2": 564, "y2": 44, "tone": "blue"}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "89 00   (ping)", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 30, "y": 140, "label": "Browser → server", "tone": "blue", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "8a 80 37 fa 21 3d   (pong)", "tone": "red", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "(a pong from the browser also carries a masking key)", "tone": "gray", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "frames sent 2 · frames received 4", "tone": "red", "size": 18}, {"id": "r1", "type": "text", "x": 472, "y": 380, "label": "packed", "size": 18}, {"id": "r2", "type": "text", "x": 472, "y": 408, "label": "shipped", "size": 18}], "note": "When things are quiet the server sends a **ping** and the browser must answer with a **pong**. It checks that the other side is alive and keeps boxes in the middle from cutting a silent connection. In a browser, the browser itself answers, not the page.", "guess": {"ask": "How do Close frames travel when the connection is closed?", "choices": ["one side sends one", "each side sends one"], "answer": ["each side sends one"]}}, {"title": "closing handshake", "add": [{"id": "w0", "type": "text", "x": 30, "y": 90, "label": "Browser → server", "tone": "blue", "size": 18}, {"id": "w1", "type": "text", "x": 50, "y": 115, "label": "88 82 37 fa 21 3d 34 12   (close 1000)", "tone": "red", "size": 18}, {"id": "w2", "type": "text", "x": 30, "y": 140, "label": "Server → browser", "tone": "blue", "size": 18}, {"id": "w3", "type": "text", "x": 50, "y": 165, "label": "88 02 03 e8   (close 1000)", "tone": "red", "size": 18}, {"id": "w4", "type": "text", "x": 50, "y": 190, "label": "(then the server closes the TCP connection)", "tone": "gray", "size": 18}, {"id": "l0", "type": "text", "x": 30, "y": 352, "label": "readyState: CLOSED (3)", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 380, "label": "protocol in use: (connection ended)", "size": 18}, {"id": "l2", "type": "text", "x": 30, "y": 408, "label": "frames sent 3 · frames received 5", "size": 18}], "note": "To close, **each side sends one Close frame**. The last two bytes (`03 e8`) are the reason, 1000 (normal closure). Then the server closes the TCP connection and the state is **CLOSED (3)**. A WebSocket ==does not reconnect by itself==."}]}
```
:::

Here is the SSE side as code. The line rules and the two example streams in part 1 come straight from HTML Standard section 9.2.6; the order stream in part 2 is this page's own example.

```python
import re

class EventStream:                               # how an event stream is read (HTML Standard 9.2.6)
    def __init__(self):
        self.last_event_id = ""                  # sent in the Last-Event-ID header when reconnecting
        self.retry_ms = None                     # how long to wait before reconnecting

    def read(self, raw):                         # raw = the bytes received on one connection
        text = raw.decode("utf-8")
        text = text[1:] if text.startswith("﻿") else text
        lines = re.split(r"\r\n|\n|\r", text)[:-1]          # only lines whose line end has arrived
        data, kind, id_buf, events = "", "", "", []
        for line in lines:
            if line == "":                                  # blank line: dispatch what was collected
                self.last_event_id = id_buf
                if data != "":
                    events.append((kind or "message", data[:-1], self.last_event_id))
                data, kind = "", ""
            elif line.startswith(":"):                      # comment line: ignored
                continue
            else:
                field, _, value = line.partition(":")
                value = value[1:] if value.startswith(" ") else value
                if field == "data":
                    data += value + "\n"                    # several data lines are joined by newlines
                elif field == "event":
                    kind = value
                elif field == "id" and "\x00" not in value:
                    id_buf = value
                elif field == "retry" and value and all(c in "0123456789" for c in value):
                    self.retry_ms = int(value)
        return events                                       # a piece with no blank line is discarded

# 1) two example streams printed in the standard, with the results the standard states
SPEC = [
    (": test stream\n\ndata: first event\nid: 1\n\ndata:second event\nid\n\ndata:  third event\n\n",
     [("first event", "1"), ("second event", ""), (" third event", "")]),
    ("data\n\ndata\ndata\n\ndata:", [("", ""), ("\n", "")]),
]
for n, (stream, want) in enumerate(SPEC, 1):
    got = [(d, i) for _, d, i in EventStream().read(stream.encode())]
    print(f"standard example {n}: {'same' if got == want else 'DIFFERENT'} {[d for d, _ in got]}")

# 2) our example: three updates for order 42
UPDATES = [("1", "paid"), ("2", "packed"), ("3", "shipped\ntrack KR123")]

def server(last_event_id=""):                    # resuming after the given id is the server's own job
    out = ": order 42\nretry: 3000\n\n"
    for eid, data in UPDATES:
        if last_event_id and int(eid) <= int(last_event_id):
            continue
        if eid == "2":
            out += ": keep-alive\n\n"
        out += f"id: {eid}\nevent: status\n" + "".join(f"data: {d}\n" for d in data.split("\n")) + "\n"
    return out.encode("utf-8")

es, screen = EventStream(), []

def connect(raw, header=""):
    print("GET /orders/42/events" + (f" + Last-Event-ID: {header}" if header else ""))
    for kind, data, eid in es.read(raw):
        screen.append(data.split("\n")[0])
        print(f"  {kind} {data!r} id={eid}")

first = server()
cut = first[:first.index(b"data: track")]        # the connection drops in the middle of event three
connect(cut)
print(f"  dropped: last event ID {es.last_event_id!r}, reconnect after {es.retry_ms} ms")
connect(server(es.last_event_id), es.last_event_id)
print("  screen:", screen)
```

Output

```text
standard example 1: same ['first event', 'second event', ' third event']
standard example 2: same ['', '\n']
GET /orders/42/events
  status 'paid' id=1
  status 'packed' id=2
  dropped: last event ID '2', reconnect after 3000 ms
GET /orders/42/events + Last-Event-ID: 2
  status 'shipped\ntrack KR123' id=3
  screen: ['paid', 'packed', 'shipped']
```

For WebSocket we compute two things. First, the accept value the server sends back. The fixed string, the sample key and the expected answer are all values printed in RFC 6455 section 1.3.

```python
import base64, hashlib

GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"            # the fixed string from RFC 6455 section 1.3

def accept(key):                                          # the Sec-WebSocket-Accept value the server returns
    return base64.b64encode(hashlib.sha1((key + GUID).encode("ascii")).digest()).decode("ascii")

key = "dGhlIHNhbXBsZSBub25jZQ=="                          # the Sec-WebSocket-Key of the RFC's example
nonce = base64.b64decode(key)
print("the key decodes to:", nonce, f"({len(nonce)} bytes)")
print("Sec-WebSocket-Accept:", accept(key))
print("same as the RFC's example value?", accept(key) == "s3pPLMBiTxaQ9kYGzzhZRbK+xOo=")
```

Output

```text
the key decodes to: b'the sample nonce' (16 bytes)
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
same as the RFC's example value? True
```

Next, frames. The masking key (`37 fa 21 3d`) and the bytes of the two `Hello` frames are the examples in RFC 6455 section 5.7. A real browser must pick a fresh random key for every frame (MUST). Here the example key is reused so the output is the same on every run.

```python
NAMES = {0x1: "text", 0x2: "binary", 0x8: "close", 0x9: "ping", 0xA: "pong"}

def frame(opcode, payload=b"", key=None):                 # 2 header bytes (+ 4 key bytes) + content
    assert len(payload) <= 125                            # longer content needs a longer length field
    head = bytes([0x80 | opcode, (0x80 if key else 0) | len(payload)])    # FIN=1, MASK bit, length
    if key:
        payload = bytes(b ^ key[i % 4] for i, b in enumerate(payload))    # masking: XOR with the key
    return head + (key or b"") + payload

def read(raw):                                            # take a received frame apart
    opcode, masked, n = raw[0] & 0x0F, raw[1] >> 7, raw[1] & 0x7F
    key = raw[2:6] if masked else b""
    body = raw[2 + len(key):2 + len(key) + n]
    if masked:
        body = bytes(b ^ key[i % 4] for i, b in enumerate(body))          # the same XOR once more
    return NAMES[opcode], "masked" if masked else "unmasked", body

KEY = bytes.fromhex("37fa213d")                           # the masking key of the RFC 6455 section 5.7 example
hello = frame(0x1, b"Hello", KEY)
print("browser->server", hello.hex(" "), read(hello))
print("same as the RFC's examples?", hello.hex(" ") == "81 85 37 fa 21 3d 7f 9f 4d 51 58",
      frame(0x1, b"Hello").hex(" ") == "81 05 48 65 6c 6c 6f")
for word in ("paid", "packed", "shipped"):
    print("server->browser", frame(0x1, word.encode()).hex(" "))
ping, pong = frame(0x9), frame(0xA, key=KEY)
print("server->browser", ping.hex(" "), read(ping), "| browser->server", pong.hex(" "), read(pong))
bye = (1000).to_bytes(2, "big")                           # close reason 1000 = normal closure
print("browser->server", frame(0x8, bye, KEY).hex(" "), "| server->browser", frame(0x8, bye).hex(" "))
```

Output

```text
browser->server 81 85 37 fa 21 3d 7f 9f 4d 51 58 ('text', 'masked', b'Hello')
same as the RFC's examples? True True
server->browser 81 04 70 61 69 64
server->browser 81 06 70 61 63 6b 65 64
server->browser 81 07 73 68 69 70 70 65 64
server->browser 89 00 ('ping', 'unmasked', b'') | browser->server 8a 80 37 fa 21 3d ('pong', 'masked', b'')
browser->server 88 82 37 fa 21 3d 34 12 | server->browser 88 02 03 e8
```

The word `paid` is 6 bytes. With polling, the headers of a request and a response would travel with it every time.

## Why it works

1. **SSE is one HTTP response that does not end.** The HTML Standard says to read the body line by line only when the status is 200 and the `Content-Type` value is an event stream (`text/event-stream`). It is still ordinary HTTP, so same-origin cookies and redirects (301, 307) work as usual, and over HTTP/2 it travels as one stream.
2. **The blank line is the end of an event.** Text arrives in pieces, so something has to say "this much is one event". Several `data` lines are joined with newlines, and a piece cut off before its blank line is thrown away.
3. **The `id` line is a bookmark.** The browser remembers the ID of the last completed event; after a drop it waits, then asks again on its own with that ID in the `Last-Event-ID` header. The wait starts at a value the browser picks (the standard says "probably in the region of a few seconds") and a `retry` line changes it, in milliseconds. Sending again from the next number on is something the server has to write.
4. **WebSocket opens the door with HTTP and then leaves HTTP.** The opening request is a valid HTTP Upgrade request, so it can share ports 80 and 443 with an HTTP server. RFC 6455 section 1.7 says WebSocket is an independent protocol on TCP whose only relationship to HTTP is the handshake ([TCP and UDP](/wiki/cs/tcp-udp)). After 101 there are no request and response pairs, so either side sends a frame whenever it wants.
5. **The accept value proves "I read your handshake".** A server that does not know WebSocket cannot produce it, and an ordinary request such as a form submission cannot add the key header, whose name starts with `Sec-`. So a WebSocket connection with a peer that is not speaking WebSocket is prevented from both sides (sections 1.3 and 1.6). It is not a secret: as the code above shows, anyone can compute it.
6. **Masking protects the boxes in the middle.** An experiment showed an attack in which a malicious page dresses frame content up as an HTTP request and plants a fake response in a caching proxy that mistakes it for HTTP (section 10.3). With an unpredictable key XORed into every frame, the page cannot choose the bytes on the wire. The key travels with the frame, so this is not encryption. Frames from the server are not masked.
7. **Closing is confirmed too.** When one side sends a Close frame, the other answers with a Close frame and only then is the TCP connection closed. That way data still on its way is not lost (section 1.4).

::: why
SSE is simple because it stays inside HTTP, and WebSocket is free because it leaves HTTP. Most of the other differences (automatic reconnection, binary data, how you authenticate, proxy settings) follow from that one fact.
:::

## Where it breaks

- **On HTTP/1.1 a few tabs use up all the SSE connections.** MDN says that when HTTP/2 is not used, the limit is 6 open connections per browser and domain. On HTTP/2 many streams share one connection, so the limit becomes the number of concurrent streams negotiated with the server (MDN says it defaults to 100, and RFC 9113 recommends at least 100).
- **The `EventSource` interface takes only a URL and a `withCredentials` value.** There is no place to set the method, the headers or a body, so the request is a GET and cannot carry an `Authorization` header. So you authenticate with a cookie (turn `withCredentials` on for another origin), or you send the request with the `fetch` function and read the response body chunk by chunk as it arrives (MDN). Then parsing the format and reconnecting are yours to write. The Streamable HTTP transport of [MCP](/wiki/ai-llm/mcp) is an example: it answers a POST request with one JSON object or a `text/event-stream` response, and its specification (2026-07-28) says resuming with the `Last-Event-ID` header is not supported.
- **Boxes in the middle buffer or cut the stream.** With its default settings nginx collects a response in buffers (`proxy_buffering`) and closes the connection when nothing arrives for 60 seconds (`proxy_read_timeout`). So the server turns buffering off (nginx understands an `X-Accel-Buffering: no` response header) and sends a comment line when things are quiet. The HTML Standard advises one every 15 seconds or so.
- **SSE carries text (UTF-8) only.** Bytes such as images or sound belong in WebSocket binary frames.
- **A proxy must be told about WebSocket.** The `Upgrade` header is valid for one hop only (hop-by-hop), so a reverse proxy such as nginx has to be configured to pass it on to the server behind it. Here too 60 seconds of silence closes the connection, so ping frames are sent periodically.
- **WebSocket does not reconnect by itself.** The WHATWG WebSockets Standard defines no reconnection. After a drop the application opens it again, and working out how far it got is the application's job too. RFC 6455 section 7.2.3 says that, so that everyone does not come back at once, the first retry should be delayed by a random amount (for example 0 to 5 seconds) and later ones by longer and longer.
- **WebSocket authentication happens at the handshake.** The browser's WebSocket constructor takes only a URL and subprotocols, so no header can be added. Cookies, however, are sent automatically. So when someone else's site opens a WebSocket to your server, a logged-in connection can result. This is **Cross-Site WebSocket Hijacking (CSWSH)**. The server checks the `Origin` header against an allowlist and refuses with 403 otherwise (RFC 6455 section 10.2, OWASP). OWASP also says not to put tokens in the URL query string, because they end up in access logs. It is a cousin of [CSRF](/wiki/cs/web-attacks-xss-csrf).
- **Masking is not encryption.** Eavesdropping and tampering are stopped only by running over [TLS](/wiki/cs/https-tls) (a `wss://` address) (RFC 6455 section 10.6).
- **An open connection belongs to one server.** News has to reach the server that holds that connection. RFC 6455 section 1.8 also notes that with several servers, a separate set of hosts for WebSocket is probably easier to manage.
- **HTTP/2 has no `Upgrade` header and no 101** (RFC 9113 section 8.6). Instead RFC 8441 defines an extended CONNECT request (`:protocol = websocket`) that uses one stream as a WebSocket tunnel. There is also WebTransport, which uses several streams and datagrams over HTTP/3 (MDN).

## Compared with

| | Polling | Long polling | SSE | WebSocket |
|---|---|---|---|---|
| Who sends | the server answers only when asked | asked, and the server holds its answer | server → client (one way) | both sides (two way) |
| What carries it | an HTTP request and response each time | an HTTP request and response per update | one HTTP response left open | starts as HTTP, then frames on TCP |
| After a drop | the next request is the retry | the same | the browser reconnects on its own and sends the `Last-Event-ID` value | the application reopens it |
| Binary data | any format, since it is an HTTP body | the same | text (UTF-8) only | text and binary frames |
| Typical use (examples) | progress of a job that changes now and then | a workaround older than WebSocket | answers that flow out as text, progress notices | chat, shared editing, games |

The uses are examples, not fixed answers.

- **When only the server needs to send, SSE is lighter.** Receiving an LLM's answer token by token is the usual case. The Claude API documentation says that with the stream option (`"stream": true`) on, the response is streamed as SSE.
- **When both sides send often, WebSocket fits.** RFC 6455 section 1.1 names instant messaging, games and editing by several users at once. Streaming microphone audio to a speech recognition service is another. The Amazon Transcribe documentation explains how to open a real-time transcription stream over HTTP/2 or WebSocket.
- **Sending audio and video directly between browsers** is the job of [WebRTC](/wiki/cs/webrtc).

::: fold
**If you know JavaScript**

This is how it looks in a browser. It needs a server, so it is not run here.

```javascript
// SSE: receive only. After a drop the browser reconnects on its own.
const source = new EventSource("/orders/42/events");
source.addEventListener("status", (e) => {            // events that carry an "event: status" line
  console.log(e.data, e.lastEventId);                 // "paid" "1"
});

// WebSocket: send as well. After a drop you reopen it yourself.
const socket = new WebSocket("wss://shop.example/orders/42");
socket.onopen = () => socket.send("Hello");
socket.onmessage = (e) => console.log(e.data);        // "paid"
socket.onclose = (e) => console.log(e.code);          // 1000 means a normal closure
```

An event named with an `event:` line goes to the listener for that name, not to the default handler (`onmessage`). Only an event with no name gets the default type (`message`). Each arriving event waits in the task queue and is handled one at a time ([Event loop](/wiki/javascript/event-loop)).
:::

## Check yourself

::: check
Over SSE, the line `data: shipped` arrived and then the connection dropped. Does that value show on the screen? Which header does the reconnecting request carry?

No. The blank line had not arrived, so the event was never completed, and the unfinished piece is discarded. The last completed event was number 2, so the request carries a `Last-Event-ID: 2` header.
:::

::: check
Write these 11 bytes on paper (`81 85 37 fa 21 3d 7f 9f 4d 51 58`) and decode them by hand. Who sent this frame?

The first byte (`81`) means a text frame that is the final piece (FIN). The second byte (`85`) means masked with 5 bytes of content, so the browser sent it. The key is the next 4 bytes (`37 fa 21 3d`). XOR the first content byte (`7f`) with the first key byte (`37`) and you get the code of the letter H (`48`). Carry on to the end and it reads Hello.
:::

::: check
Which would you pick, and why? (a) showing an LLM's answer on screen a few letters at a time (b) a document editor several people change at once (c) the progress of a batch job that changes about once every five minutes

(a) SSE. It is text going one way, from server to screen, so plain HTTP is enough. (b) WebSocket. Both sides must send often, without waiting for each other. (c) Polling will do. A value like that gives no reason to keep a connection open.
:::

::: check
What does the accept value stop, and what does masking stop? Explain in your own words why neither is a secret.

The accept value stops a connection being set up with a peer that is not speaking WebSocket. Anyone can compute it from a fixed string and a hash, so it is no secret. Masking stops a page from choosing the bytes on the wire to fool a proxy in the middle. The key travels with the frame, so anyone can undo it. Eavesdropping is stopped by TLS.
:::
