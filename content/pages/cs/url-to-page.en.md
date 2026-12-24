---
{
  "title": "What happens when you type a URL",
  "summary": "Read the URL → DNS → TCP → TLS → HTTP → paint: each step makes the value the next step needs."
}
---
## Why bother?

You type `https://www.example.com/index.html` into the address bar and press Enter. What happens before the page shows up?

Six different things happen, one after another. The name is turned into an address, a connection is made, secret keys are agreed, a request goes out, the reply is read, and the page is painted. Once you know this order, you can tell at once **which step stopped** behind "site can't be found", "connection refused", "certificate error", "404" or a blank white page. You can also see what to cut when a page is slow: round trips or file size.

## Names first

- **URL (Uniform Resource Locator)**: the address of a resource, shaped like `scheme://host:port/path`. If the scheme is https and no port is given, it's port 443 (RFC 9110 §4.2.2).
- **IP address**: the numeric address used to find one computer on the internet. It looks like 192.0.2.10.
- **DNS resolution**: asking the Domain Name System to turn a host name into an IP address. The server that does the asking for you is called a **resolver**.
- **TCP three-way handshake**: opening a connection with three messages, a connection request (SYN), an accept-and-confirm (SYN+ACK) and a confirm (ACK) (RFC 9293 §3.5). TCP is a channel that delivers bytes completely and in order.
- **TLS handshake**: the conversation that starts Transport Layer Security. It agrees on secret keys and checks the server's certificate (RFC 8446 §2).
- **HTTP request and response**: the agreement for "please give me the file at this path" (GET) and "here it is" (200 OK + body).
- **Round-trip time (RTT)**: the time for a message to reach the other side and for the answer to come back. Here we don't measure time; we **count round trips**, because real time depends on distance and the line.
- **DOM (Document Object Model)**: the document tree built by reading HTML. **CSSOM (CSS Object Model)** is the style tree built by reading CSS.
- **Render tree, layout, paint**: a tree of only the visible elements, working out each element's position and size, and filling in the actual pixels (MDN).

Think of **phoning in an order to a shop you've never called**. You look up the number in the phone book (DNS), call and check you can hear each other (TCP), confirm who you are and agree on a secret word (TLS), place the order (HTTP), and cook with what arrives (rendering). As with the call, each step has to finish before the next can start.

## Where we start

Neither the browser nor the operating system has seen this site before. All caches are empty, and say the server speaks TLS 1.3 and HTTP/1.1. The IP address 192.0.2.10 comes from a block set aside for documentation examples (RFC 5737).

| What the browser knows | Value |
|---|---|
| URL | `https://www.example.com/index.html` |
| IP address | unknown |
| TCP connection | none |
| Secret keys | none |
| Response | none |
| Screen | blank |

## Step by step

One rule. **A step can start only when the step before it has produced its value.** Connecting needs the IP address, agreeing keys needs the connection, and requesting needs the keys.

::: sketch
```json
{"caption": "After typing an https address: DNS → TCP → TLS → HTTP → CSS on the same connection → paint", "kind": "frames", "width": 800, "height": 620, "frames": [{"title": "start", "add": [{"id": "url", "type": "text", "x": 30, "y": 26, "label": "https://www.example.com/index.html", "size": 20}, {"id": "hd", "type": "box", "x": 30, "y": 52, "w": 132, "h": 40, "label": "DNS resolver", "size": 19}, {"id": "hb", "type": "box", "x": 226, "y": 52, "w": 140, "h": 40, "label": "browser", "size": 19}, {"id": "hs", "type": "box", "x": 566, "y": 52, "w": 140, "h": 40, "label": "web server", "size": 19}, {"id": "ld", "type": "line", "x": 96, "y": 96, "x2": 96, "y2": 520, "tone": "mute"}, {"id": "lb", "type": "line", "x": 296, "y": 96, "x2": 296, "y2": 520, "tone": "mute"}, {"id": "ls", "type": "line", "x": 636, "y": 96, "x2": 636, "y2": 520, "tone": "mute"}, {"id": "s0", "type": "text", "x": 30, "y": 592, "label": "IP: ?", "tone": "mute", "size": 18}, {"id": "s1", "type": "text", "x": 210, "y": 592, "label": "connection: none", "tone": "mute", "size": 18}, {"id": "s2", "type": "text", "x": 400, "y": 592, "label": "keys: none", "tone": "mute", "size": 18}, {"id": "s3", "type": "text", "x": 580, "y": 592, "label": "screen: blank", "tone": "mute", "size": 18}], "note": "All the browser has is one line of address. No IP address, no connection, no keys, and the screen is blank (bottom row).", "guess": {"ask": "The address has no port number. Which port for https?", "choices": ["80", "443", "8080"], "answer": ["443"]}}, {"title": "read the URL", "add": [{"id": "url", "type": "text", "x": 30, "y": 26, "label": "https · www.example.com · 443 · /index.html", "tone": "red", "size": 20}], "note": "Split the address. No port was typed, so it's the https default, **443**. Nothing has gone over the network yet.", "guess": {"ask": "Who does the browser contact first?", "choices": ["DNS resolver", "web server"], "answer": ["DNS resolver"]}}, {"title": "DNS", "add": [{"id": "url", "type": "text", "x": 30, "y": 26, "label": "https · www.example.com · 443 · /index.html", "size": 20}, {"id": "m0", "type": "arrow", "x": 290, "y": 130, "x2": 102, "y2": 144, "label": "www.example.com?", "size": 18, "tone": "red"}, {"id": "m1", "type": "arrow", "x": 102, "y": 169, "x2": 290, "y2": 183, "label": "192.0.2.10", "size": 18, "tone": "red"}, {"id": "pdns", "type": "text", "x": 652, "y": 156, "label": "DNS lookup", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 30, "y": 592, "label": "IP: 192.0.2.10", "tone": "red", "size": 18}], "note": "A TCP connection is made to an IP address, not a name. So first ask the DNS resolver and get **192.0.2.10**. If it's cached, this whole round trip disappears.", "guess": {"ask": "The IP address is known. Can the GET request go out right away?", "choices": ["yes", "no, connect first"], "answer": ["no, connect first"]}}, {"title": "TCP", "add": [{"id": "m0", "type": "arrow", "x": 290, "y": 130, "x2": 102, "y2": 144, "label": "www.example.com?", "size": 18}, {"id": "m1", "type": "arrow", "x": 102, "y": 169, "x2": 290, "y2": 183, "label": "192.0.2.10", "size": 18}, {"id": "m2", "type": "arrow", "x": 302, "y": 208, "x2": 630, "y2": 222, "label": "SYN", "size": 18, "tone": "red"}, {"id": "m3", "type": "arrow", "x": 630, "y": 247, "x2": 302, "y2": 261, "label": "SYN+ACK", "size": 18, "tone": "red"}, {"id": "pdns", "type": "text", "x": 652, "y": 156, "label": "DNS lookup", "tone": "mute", "size": 18}, {"id": "ptcp", "type": "text", "x": 652, "y": 234, "label": "TCP 1 trip", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 30, "y": 592, "label": "IP: 192.0.2.10", "tone": "mute", "size": 18}, {"id": "s1", "type": "text", "x": 210, "y": 592, "label": "connection: open", "tone": "red", "size": 18}], "note": "Send **SYN** to port 443 at that IP; when **SYN+ACK** comes back, the connection is open. That's ==1 round trip==.", "guess": {"ask": "The connection is open. For an https address, what comes next?", "choices": ["send the GET", "TLS handshake"], "answer": ["TLS handshake"]}}, {"title": "TLS", "add": [{"id": "m2", "type": "arrow", "x": 302, "y": 208, "x2": 630, "y2": 222, "label": "SYN", "size": 18}, {"id": "m3", "type": "arrow", "x": 630, "y": 247, "x2": 302, "y2": 261, "label": "SYN+ACK", "size": 18}, {"id": "m4", "type": "arrow", "x": 302, "y": 286, "x2": 630, "y2": 300, "label": "ACK + ClientHello", "size": 18, "tone": "red"}, {"id": "m5", "type": "arrow", "x": 630, "y": 325, "x2": 302, "y2": 339, "label": "ServerHello, cert, Finished", "size": 18, "tone": "red"}, {"id": "ptcp", "type": "text", "x": 652, "y": 234, "label": "TCP 1 trip", "tone": "mute", "size": 18}, {"id": "ptls", "type": "text", "x": 652, "y": 312, "label": "TLS 1 trip", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 210, "y": 592, "label": "connection: open", "tone": "mute", "size": 18}, {"id": "s2", "type": "text", "x": 400, "y": 592, "label": "keys: agreed", "tone": "red", "size": 18}], "note": "It's https, so no request yet. The last ACK carries the **ClientHello**, and the server sends back its certificate and Finished. The browser checks the certificate's name matches www.example.com. Another ==1 round trip==.", "guess": {"ask": "Not counting DNS, how many round trips before the first request left?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "HTTP", "add": [{"id": "m4", "type": "arrow", "x": 302, "y": 286, "x2": 630, "y2": 300, "label": "ACK + ClientHello", "size": 18}, {"id": "m5", "type": "arrow", "x": 630, "y": 325, "x2": 302, "y2": 339, "label": "ServerHello, cert, Finished", "size": 18}, {"id": "m6", "type": "arrow", "x": 302, "y": 364, "x2": 630, "y2": 378, "label": "Finished + GET /index.html", "size": 18, "tone": "red"}, {"id": "m7", "type": "arrow", "x": 630, "y": 403, "x2": 302, "y2": 417, "label": "200 OK + HTML", "size": 18, "tone": "red"}, {"id": "ptls", "type": "text", "x": 652, "y": 312, "label": "TLS 1 trip", "tone": "mute", "size": 18}, {"id": "phttp", "type": "text", "x": 652, "y": 390, "label": "HTTP 1 trip", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 400, "y": 592, "label": "keys: agreed", "tone": "mute", "size": 18}, {"id": "rd", "type": "text", "x": 30, "y": 552, "label": "Got index.html → start reading from the top", "size": 19}], "note": "Only now does the request go out. **GET /index.html** rides along with the browser's Finished, and the HTML comes back. Not counting DNS, that's **3 round trips** to the first answer.", "guess": {"ask": "To get /style.css from the HTML, does it redo DNS, TCP and TLS?", "choices": ["yes, all again", "reuses the connection"], "answer": ["reuses the connection"]}}, {"title": "CSS (reuse)", "add": [{"id": "m6", "type": "arrow", "x": 302, "y": 364, "x2": 630, "y2": 378, "label": "Finished + GET /index.html", "size": 18}, {"id": "m7", "type": "arrow", "x": 630, "y": 403, "x2": 302, "y2": 417, "label": "200 OK + HTML", "size": 18}, {"id": "m8", "type": "arrow", "x": 302, "y": 442, "x2": 630, "y2": 456, "label": "GET /style.css", "size": 18, "tone": "red"}, {"id": "m9", "type": "arrow", "x": 630, "y": 481, "x2": 302, "y2": 495, "label": "200 OK + CSS", "size": 18, "tone": "red"}, {"id": "phttp", "type": "text", "x": 652, "y": 390, "label": "HTTP 1 trip", "tone": "mute", "size": 18}, {"id": "pcss", "type": "text", "x": 652, "y": 468, "label": "reuse 1 trip", "tone": "red", "size": 18}, {"id": "rd", "type": "text", "x": 30, "y": 552, "label": "Found /style.css while reading → ask on the open connection", "size": 19}], "note": "While reading the HTML, the browser finds /style.css. Same server, so it ==reuses the open connection==: no DNS, TCP or TLS, just 1 round trip.", "guess": {"ask": "HTML and CSS have arrived. What gets built before painting?", "choices": ["DOM and CSSOM", "a new TCP connection"], "answer": ["DOM and CSSOM"]}}, {"title": "paint", "add": [{"id": "m8", "type": "arrow", "x": 302, "y": 442, "x2": 630, "y2": 456, "label": "GET /style.css", "size": 18}, {"id": "m9", "type": "arrow", "x": 630, "y": 481, "x2": 302, "y2": 495, "label": "200 OK + CSS", "size": 18}, {"id": "pcss", "type": "text", "x": 652, "y": 468, "label": "reuse 1 trip", "tone": "mute", "size": 18}, {"id": "s3", "type": "text", "x": 580, "y": 592, "label": "screen: page shown", "tone": "blue", "size": 18}, {"id": "rd", "type": "text", "x": 30, "y": 552, "label": "DOM + CSSOM → render tree → layout → paint", "tone": "red", "size": 20}], "note": "DOM and CSSOM are combined into a render tree, layout works out positions and sizes, and paint fills in the pixels. **The page shows.** The connection stays open for the next request."}]}
```
:::

The vertical lines are the three parties, and the horizontal arrows are messages; lower means later. The text on the right is how many round trips that step took, and the bottom row is what the browser knows right now. Red is what this step produced.

Some things didn't fit in the picture.

- **DNS**: the operating system and the resolver check their caches first. If the name isn't there, the resolver follows the delegation chain, asking the root, then `com`, then `example.com` (RFC 1034 §5.3.3). So DNS takes anywhere from zero round trips to several, depending on the caches.
- **TCP's last ACK** doesn't need its own message; it can ride on the first data (the ClientHello). That's why TCP costs 1 round trip.
- **TLS**: the browser checks that the name in the certificate matches the host it connected to, and that a trusted authority signed it. In TLS 1.3 the handshake is 1 round trip, so the first request rides along with the browser's Finished message.
- **Parsing**: the browser starts reading the HTML from the top before it has all arrived. A preload scanner finds CSS, script and font addresses early and requests them (MDN).

We ran the same order inside one computer. First we make a practice self-signed certificate. The name written in it is `localhost`, the name a computer uses for itself. With that certificate we start a small HTTPS server, then do the browser's work by hand, one step at a time.

```python
import re, socket, ssl, subprocess, threading
from http.client import HTTPResponse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

# practice certificate: a one-day self-signed certificate for the name localhost
subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
                "-keyout", "key.pem", "-out", "cert.pem", "-subj", "/CN=localhost",
                "-addext", "subjectAltName=DNS:localhost"], check=True, capture_output=True)

FILES = {"/": ("text/html", b'<html><head><link rel="stylesheet" href="/style.css"></head><body>Hi</body></html>'),
         "/style.css": ("text/css", b"body { color: teal }")}
seen = []                                    # one (client IP, client port) per request the server gets

class Server(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"            # keep the connection open after each response
    def do_GET(self):
        seen.append(self.client_address)
        ctype, body = FILES.get(self.path, ("text/plain", b"not found"))
        self.send_response(200 if self.path in FILES else 404)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *args):
        pass

httpd = ThreadingHTTPServer(("127.0.0.1", 0), Server)
sctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
sctx.load_cert_chain("cert.pem", "key.pem")
httpd.socket = sctx.wrap_socket(httpd.socket, server_side=True)
port = httpd.server_address[1]
threading.Thread(target=httpd.serve_forever, daemon=True).start()

def get(conn, path):
    conn.sendall(f"GET {path} HTTP/1.1\r\nHost: localhost\r\n\r\n".encode())
    res = HTTPResponse(conn)
    res.begin()
    return res.status, res.getheader("Content-Type"), res.read().decode()

host = "localhost"
ip = socket.getaddrinfo(host, port, socket.AF_INET, socket.SOCK_STREAM)[0][4][0]
print("2 DNS   ", host, "→", ip)
raw = socket.create_connection((ip, port))
print("3 TCP    connected →", raw.getpeername()[0])
cctx = ssl.create_default_context(cafile="cert.pem")
conn = cctx.wrap_socket(raw, server_hostname=host)
print("4 TLS   ", conn.version(), "· certificate name checked")
status, ctype, html = get(conn, "/")
print("5 HTTP   GET / →", status, ctype)
found = re.findall(r'href="([^"]+)"', html)
print("6 parse  more files found in the HTML:", found)
for path in found:
    status, ctype, css = get(conn, path)
    print("6 HTTP   GET", path, "→", status, ctype)
print("  the server got", len(seen), "requests on", len(set(seen)), "connection(s)")
print("  crypto library:", ssl.OPENSSL_VERSION)
```

Output

```text
2 DNS    localhost → 127.0.0.1
3 TCP    connected → 127.0.0.1
4 TLS    TLSv1.2 · certificate name checked
5 HTTP   GET / → 200 text/html
6 parse  more files found in the HTML: ['/style.css']
6 HTTP   GET /style.css → 200 text/css
  the server got 2 requests on 1 connection(s)
  crypto library: LibreSSL 2.8.3
```

The number at the start of each line is the step in the picture. A few things worth pointing out:

- **Connection reuse**: the server got two requests but only one connection. The second request skipped DNS, TCP and TLS and went straight down the open connection.
- **TLS version**: this Mac's Python 3.9 uses an old crypto library (LibreSSL 2.8.3) that doesn't support TLS 1.3 (`ssl.HAS_TLSv1_3` is False). So it settled on TLS 1.2. A first TLS 1.2 handshake takes 2 round trips, one more before the request (RFC 5246 §7.3). The order is the same.
- **Name lookup**: here the name `localhost` never reached a DNS server; the operating system's hosts settings answered it directly. Finding links with a regular expression only imitates a real HTML parser.

## Why it works

1. **Dependencies set the order.** TCP needs an IP address, TLS needs a channel that delivers bytes completely and in order, an HTTPS request needs agreed keys, and painting needs the bytes that arrived.
2. **Every handshake waits for the other side's answer.** So the cost is set by the number of round trips and the distance, more than by line speed. On a first visit there are 2 round trips before the request (TCP + TLS 1.3) and at least 3 before the first answer, plus the time for DNS.
3. **So the way to speed up is to remove round trips.** A DNS cache skips the DNS step; connection reuse (the HTTP/1.1 default, RFC 9112 §9.3) skips DNS, TCP and TLS; an HTTP cache skips even the request. TLS 1.3 is faster than 1.2 for the same reason: one fewer round trip in the handshake.
4. **Why read while receiving**: HTML arrives front first. If the browser waited for all of it, the round trips for CSS and scripts would start that much later.

::: why
"One request = one round trip" is not true. Every host you connect to for the first time puts DNS + TCP + TLS round trips in front.
:::

## Where it breaks

A table for finding the step that stopped, by symptom. The reason is always the same: **that step never produced the value it was supposed to.**

| Symptom | Step that stopped | Missing value |
|---|---|---|
| Site can't be found | DNS | IP address (answer: no such name) |
| Connection refused | TCP | connection (nothing listens on that port, so RST) |
| Certificate error | TLS | server check (wrong name or untrusted signature) |
| 404 or 500 page | HTTP | the resource you wanted (a response did arrive) |
| Blank white page | parse or paint | the screen (CSS or scripts didn't arrive, or a script failed) |

Continuing from the code above, we caused four failures on purpose. On failure, it prints only the name of the error type.

```python
def stop_at(step):
    try:
        step()
        return "passed"
    except Exception as e:
        return type(e).__name__

spare = socket.socket()
spare.bind(("127.0.0.1", 0))
closed = spare.getsockname()[1]              # a port just freed: nothing listens there
spare.close()
print("host name that doesn't exist →", stop_at(lambda: socket.getaddrinfo("no-such-host.invalid", 443)))
print("port nobody listens on       →", stop_at(lambda: socket.create_connection(("127.0.0.1", closed))))
print("certificate name differs     →", stop_at(lambda: cctx.wrap_socket(socket.create_connection((ip, port)), server_hostname="www.example.com")))
print("path that doesn't exist      →", get(conn, "/nope")[0])
```

Output

```text
host name that doesn't exist → gaierror
port nobody listens on       → ConnectionRefusedError
certificate name differs     → SSLCertVerificationError
path that doesn't exist      → 404
```

They match the first four rows of the table, in order. The name `.invalid` is a top-level domain reserved so that it never exists, so the lookup stopped there. A 404 looks like an error, but a response did arrive, so everything up to the HTTP step worked.

- **Another host**: if CSS comes from another domain (a CDN, say), DNS, TCP and TLS happen again for that host. MDN also notes that a DNS lookup is needed for each unique host name the page refers to.
- **HTTP/3**: QUIC runs over UDP and does the connection setup and the TLS 1.3 handshake together, merging the TCP and TLS steps (RFC 9000).
- **Typing without a scheme**: if you type just the address `example.com`, whether the browser tries http first or goes straight to https differs by browser. Going to http and being moved to https by a 301 response adds round trips.

## Compared with

:::: compare
::: col
**First visit**

- Needs a DNS lookup
- TCP 1 round trip + TLS 1 round trip
- HTML and CSS both come from the server
:::
::: col
**Asking again soon, same tab**

- Found in the DNS cache right away
- Reuses the open connection: zero handshakes
- Skips the request too, if the cache headers allow
:::
::::

The everyday version is **calling your usual shop again**. The number is already on speed dial (DNS cache), and if the call never hung up, you don't even need to redial (connection reuse). If last time's menu is still valid, you don't ask for it again (HTTP cache).

::: fold
**If you know JavaScript**

JavaScript's `fetch()` function does only the part from DNS to the HTTP response. It hands back a `Response` object; it doesn't parse or paint anything.

The other way round, a long-running script on the page delays painting by that much, because style calculation, layout and paint share the same main thread with script execution.
:::

## Check yourself

::: check
On a first visit to an https site, how many round trips at least before the first byte of HTML arrives? Break it down by step (TLS 1.3, not counting DNS).

3 round trips: TCP handshake 1, TLS 1.3 handshake 1, HTTP request and response 1. The DNS lookup time comes on top, in front.
:::

::: check
If you see a "certificate error", can you say the DNS and TCP steps succeeded? Why?

Yes. The server sends its certificate during the TLS step, so having received it means you got an IP address and the TCP connection opened.
:::

::: check
In the output above, the server got 2 requests but only 1 connection. Explain why. How would it change if the CSS lived on another host?

Both requests went to the same server and used the already open connection (`conn`). With another host, DNS, TCP and TLS would start over for that host, and there would be one more connection.
:::

::: check
Without looking, write down the steps in order, and for each, the value it hands to the next.

Read the URL (host, port) → DNS (IP address) → TCP (connection) → TLS (keys, server checked) → HTTP (HTML) → parse (DOM and CSSOM, more files) → paint (the screen).
:::
