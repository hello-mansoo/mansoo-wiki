---
{
  "title": "HTTP requests and status codes",
  "summary": "The web's agreement: ask with a request line, headers and a body; answer with a three-digit status code, headers and a body."
}
---
## Why bother?

When a browser asks a server for a page, what characters does it actually send? And when the server says "no such thing", how does the browser notice?

TCP carries bytes without losing any, but it doesn't say what those bytes mean. If every server spoke its own way, a browser would need different code for each one. HTTP is **one agreed shape for asking (the request) and for answering (the response)**. The three-digit number at the start of a response is enough to tell success, "go elsewhere", a fault on the request's side, or a fault on the server's side.

## Names first

- **HTTP (Hypertext Transfer Protocol)**: the agreement for exchanging requests and responses on the web. Here we look at HTTP/1.1, which travels as text people can read.
- **Request**: one request line, several header lines, a blank line, and a body if needed. Each line ends with two characters, CR and LF (RFC 9112 §2.1).
- **Request line**: three fields, `method target version`. The method is what you want done: GET (fetch), POST (send something to be processed), PUT (replace as a whole), DELETE (remove), and others.
- **Header**: extra information shaped `name: value`. The Host header says which site you're asking (RFC 9110 §7.2).
- **Response**: a status line `version code reason`, headers, a blank line, then the body (RFC 9112 §4).
- **Status code**: a three-digit number whose first digit sets the class (RFC 9110 §15). 1 is informational, 2 success, 3 redirection (go elsewhere), 4 client error (the request's fault), 5 server error (the server's fault).

Think of HTTP as **an order form**. The top line says "what, and where", the lines below hold extra notes, then a blank line, then the body. The reply comes back with a result stamp (200, 404) at the very top.

## Step by step

I started a tiny server on my own computer. At `/hello` it answers "café", at `/old` it says "moved to /hello", and anything else gets "not here". Let's write the request characters by hand and send them one at a time.

::: sketch
```json
{"caption": "Writing an HTTP/1.1 request line by line and getting answers: /hello → 200, /old → 301, /nope → 404", "kind": "frames", "width": 800, "height": 470, "frames": [{"title": "start", "add": [{"id": "hl", "type": "text", "x": 26, "y": 30, "label": "request · the client writes", "size": 19}, {"id": "hr", "type": "text", "x": 416, "y": 30, "label": "response · the server writes", "size": 19}, {"id": "pl", "type": "box", "x": 20, "y": 52, "w": 370, "h": 228, "tone": "mute"}, {"id": "pr", "type": "box", "x": 410, "y": 52, "w": 370, "h": 228, "tone": "mute"}, {"id": "eL", "type": "text", "x": 36, "y": 84, "label": "(still empty)", "tone": "mute", "size": 19}, {"id": "eR", "type": "text", "x": 426, "y": 84, "label": "(still empty)", "tone": "mute", "size": 19}, {"id": "c0", "type": "box", "x": 20, "y": 340, "w": 144, "h": 44, "label": "1xx", "size": 20}, {"id": "cl0", "type": "text", "x": 72, "y": 404, "label": "info", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 174, "y": 340, "w": 144, "h": 44, "label": "2xx", "size": 20}, {"id": "cl1", "type": "text", "x": 211, "y": 404, "label": "success", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 328, "y": 340, "w": 144, "h": 44, "label": "3xx", "size": 20}, {"id": "cl2", "type": "text", "x": 340, "y": 404, "label": "go elsewhere", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 482, "y": 340, "w": 144, "h": 44, "label": "4xx", "size": 20}, {"id": "cl3", "type": "text", "x": 494, "y": 404, "label": "client error", "tone": "mute", "size": 18}, {"id": "c4", "type": "box", "x": 636, "y": 340, "w": 144, "h": 44, "label": "5xx", "size": 20}, {"id": "cl4", "type": "text", "x": 648, "y": 404, "label": "server error", "tone": "mute", "size": 18}], "note": "The TCP connection is open and nothing has been sent yet. An HTTP/1.1 request is **text, line by line**. Each line ends with two characters, CR and LF.", "guess": {"ask": "What goes in the first line of a request?", "choices": ["method, target, version", "status code", "body"], "answer": ["method, target, version"]}}, {"title": "request line", "remove": ["eL"], "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /hello HTTP/1.1", "tone": "red", "size": 19}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "method GET · target /hello · version HTTP/1.1", "size": 19}], "note": "The first line is the **request line**: what to do (GET), the target (/hello) and the version (HTTP/1.1), separated by spaces."}, {"title": "header lines", "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /hello HTTP/1.1", "size": 19}, {"id": "q1", "type": "text", "x": 36, "y": 120, "label": "Host: 127.0.0.1", "tone": "red", "size": 19}, {"id": "q2", "type": "text", "x": 36, "y": 156, "label": "Connection: close", "tone": "red", "size": 19}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "Host = which site · Connection: close = answer, then hang up", "size": 19}], "note": "Next come **header** lines shaped `name: value`. In HTTP/1.1 ==Host is required==, because one IP address can host many sites.", "guess": {"ask": "How does the server know the headers have ended?", "choices": ["one blank line", "the connection drops", "the word END"], "answer": ["one blank line"]}}, {"title": "blank line, send", "add": [{"id": "q1", "type": "text", "x": 36, "y": 120, "label": "Host: 127.0.0.1", "size": 19}, {"id": "q2", "type": "text", "x": 36, "y": 156, "label": "Connection: close", "size": 19}, {"id": "q3", "type": "text", "x": 36, "y": 192, "label": "(blank line)", "tone": "red", "size": 19}, {"id": "wire", "type": "arrow", "x": 290, "y": 312, "x2": 510, "y2": 312, "label": "request sent →", "tone": "red", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "GET has no body, so the request ends at the blank line", "size": 19}], "note": "One **blank line** means 'end of headers'. GET has no body, so the request ends here and goes to the server.", "guess": {"ask": "/hello exists. What's the status code's first digit?", "choices": ["2", "3", "4"], "answer": ["2"]}}, {"title": "status line", "remove": ["eR"], "add": [{"id": "q3", "type": "text", "x": 36, "y": 192, "label": "(blank line)", "tone": "mute", "size": 19}, {"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 200 OK", "tone": "red", "size": 19}, {"id": "wire", "type": "arrow", "x": 510, "y": 312, "x2": 290, "y2": 312, "label": "← response back", "tone": "red", "size": 18}, {"id": "c1", "type": "box", "x": 174, "y": 340, "w": 144, "h": 44, "label": "2xx", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "cl1", "type": "text", "x": 211, "y": 404, "label": "success", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "first digit 2 = success", "size": 19}], "note": "The server's first line is the **status line**: version, three-digit code, reason phrase. The code starts with ==2==, so it worked."}, {"title": "headers, body", "add": [{"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 200 OK", "size": 19}, {"id": "r1", "type": "text", "x": 426, "y": 120, "label": "Content-Length: 5", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 426, "y": 156, "label": "(blank line)", "tone": "red", "size": 19}, {"id": "r3", "type": "text", "x": 426, "y": 192, "label": "café", "tone": "red", "size": 19}, {"id": "wire", "type": "arrow", "x": 510, "y": 312, "x2": 290, "y2": 312, "label": "← response back", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "body 5 bytes = 'café' (é takes 2 bytes in UTF-8)", "size": 19}], "note": "Headers, a blank line and the body follow. `Content-Length: 5` says 'the body is **5 bytes**', so the receiver reads exactly that much and stops.", "guess": {"ask": "/old moved to /hello. First digit?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "/old → 301", "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /old HTTP/1.1", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 301 Moved Permanently", "tone": "red", "size": 19}, {"id": "r1", "type": "text", "x": 426, "y": 120, "label": "Location: /hello", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 426, "y": 156, "label": "Content-Length: 0", "tone": "red", "size": 19}, {"id": "r3", "type": "text", "x": 426, "y": 192, "label": "(blank line)", "tone": "mute", "size": 19}, {"id": "r4", "type": "text", "x": 426, "y": 228, "label": "(no body)", "tone": "red", "size": 19}, {"id": "c1", "type": "box", "x": 174, "y": 340, "w": 144, "h": 44, "label": "2xx", "size": 20}, {"id": "cl1", "type": "text", "x": 211, "y": 404, "label": "success", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 328, "y": 340, "w": 144, "h": 44, "label": "3xx", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "cl2", "type": "text", "x": 340, "y": 404, "label": "go elsewhere", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "The browser asks again at the Location address (/hello)", "size": 19}], "note": "Asking for /old gets **301**. A first digit of ==3== means 'go elsewhere'. Instead of a body, the `Location` header holds the new address.", "guess": {"ask": "/nope doesn't exist. First digit?", "choices": ["3", "4", "5"], "answer": ["4"]}}, {"title": "/nope → 404", "remove": ["r4"], "add": [{"id": "q0", "type": "text", "x": 36, "y": 84, "label": "GET /nope HTTP/1.1", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 426, "y": 84, "label": "HTTP/1.1 404 Not Found", "tone": "red", "size": 19}, {"id": "r1", "type": "text", "x": 426, "y": 120, "label": "Content-Length: 0", "size": 19}, {"id": "r2", "type": "text", "x": 426, "y": 156, "label": "(blank line)", "tone": "mute", "size": 19}, {"id": "r3", "type": "text", "x": 426, "y": 192, "label": "(no body)", "tone": "mute", "size": 19}, {"id": "c2", "type": "box", "x": 328, "y": 340, "w": 144, "h": 44, "label": "3xx", "size": 20}, {"id": "cl2", "type": "text", "x": 340, "y": 404, "label": "go elsewhere", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 482, "y": 340, "w": 144, "h": 44, "label": "4xx", "size": 20, "tone": "blue", "fill": "hachure"}, {"id": "cl3", "type": "text", "x": 494, "y": 404, "label": "client error", "tone": "blue", "size": 18}, {"id": "foot", "type": "text", "x": 26, "y": 446, "label": "4 = the request's fault; 5 = the server failed to handle it", "size": 19}], "note": "The missing address /nope gets **404**. A first digit of ==4== means the request was at fault. Had the server broken while answering, the code would start with 5."}]}
```
:::

The left side is the request the client writes; the right side is the server's response. The red line is the one just written, and the strip at the bottom shows the five classes a status code's first digit can name. To keep it simple, the `Date` and `Server` headers the server really adds are left out of the picture and the output.

Here's the same thing in code.

```python
import socket, threading
from http.server import BaseHTTPRequestHandler, HTTPServer

# per address: (status code, extra headers, body)
ROUTES = {"/hello": (200, {}, "café"), "/old": (301, {"Location": "/hello"}, "")}

class Server(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def do_GET(self):
        code, headers, text = ROUTES.get(self.path, (404, {}, ""))
        body = text.encode()                          # turn into UTF-8 bytes
        self.send_response(code)                      # status line
        for name, value in headers.items():
            self.send_header(name, value)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()                            # blank line
        self.wfile.write(body)
    def log_message(self, *args):
        pass

srv = HTTPServer(("127.0.0.1", 0), Server)
threading.Thread(target=srv.serve_forever, daemon=True).start()

def ask(path):
    req = f"GET {path} HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n"
    with socket.create_connection(srv.server_address) as s:
        s.sendall(req.encode())
        data = b""
        while True:
            chunk = s.recv(4096)
            if not chunk:
                break
            data += chunk
    head, _, body = data.partition(b"\r\n\r\n")       # the blank line splits headers from body
    print(">>", req.split("\r\n")[0])
    for line in head.decode().split("\r\n"):
        if not line.startswith(("Date:", "Server:")):   # skip lines that change every run
            print("  ", line)
    print("   body:", body.decode() or "(none)")

for path in ["/hello", "/old", "/nope"]:
    ask(path)
srv.shutdown()
```

Output

```text
>> GET /hello HTTP/1.1
   HTTP/1.1 200 OK
   Content-Length: 5
   body: café
>> GET /old HTTP/1.1
   HTTP/1.1 301 Moved Permanently
   Location: /hello
   Content-Length: 0
   body: (none)
>> GET /nope HTTP/1.1
   HTTP/1.1 404 Not Found
   Content-Length: 0
   body: (none)
```

"café" is four letters but 5 bytes in UTF-8 (é takes two), so the response says `Content-Length: 5`. HTTP/1.1 keeps the connection open by default (RFC 9112 §9.3), so the receiver reads exactly that many bytes and decides the body is over.

## Why it works

1. **Classes by first digit**: even an unfamiliar code can be handled from its first digit. RFC 9110 §15 says to treat an unknown code like the x00 code of its class, so an unknown 299 counts as 200.
2. **The Host header**: one IP address can host many sites, so the request says which one it's for.
3. **Blank line and length**: TCP has no message boundaries. So HTTP marks the end of the headers with a blank line and the end of the body with `Content-Length`.
4. **Requests stand alone (stateless)**: the server doesn't remember anything between requests. That makes it easy to add servers, and login state rides along in a cookie or token header every time.

## Where it breaks

- **Missing Host**: if an HTTP/1.1 request has no Host header, the server must answer 400 (Bad Request) (RFC 9112 §3.2).
- **Requests that are safe to resend**: a safe method promises not to change server state: GET, HEAD, OPTIONS, TRACE (RFC 9110 §9.2.1). An idempotent method gives the same result whether sent once or many times: PUT, DELETE and the safe methods (§9.2.2). POST is neither. Automatically resending a POST order because no answer came can create the order twice.
- **401 vs 403**: 401 (Unauthorized) means "no valid proof of who you are", 403 (Forbidden) means "I know who you are, and the answer is no".
- **Wrong length**: if `Content-Length` is larger than the real body, the receiver waits for bytes that never come. If it's smaller, the leftover bytes get mixed into the front of the next response.
- **HTTP/2 and HTTP/3**: methods and status codes mean the same (RFC 9110); only the way they're packed into bytes differs.

::: fold
**If you know JavaScript**

`fetch()` treats a 404 as "a response arrived" and fulfills its Promise. It rejects only when no connection can be made. So you have to check `if (!r.ok)` yourself.

```js
import http from "node:http";

const srv = http.createServer((req, res) => {
  res.statusCode = 404;
  res.end();
});
srv.listen(0, "127.0.0.1", async () => {
  const r = await fetch(`http://127.0.0.1:${srv.address().port}/nope`);
  console.log("/nope fulfilled · status", r.status, "· ok", r.ok);
  try {
    await fetch("http://127.0.0.1:1/");   // a port nobody listens on
  } catch (e) {
    console.log("port 1 rejected", e.name);
  }
  srv.close();
});
```

Output

```text
/nope fulfilled · status 404 · ok false
port 1 rejected TypeError
```
:::

## Check yourself

::: check
A `GET /a HTTP/1.1` request has no Host header. How must an HTTP/1.1 server answer, and why does that rule exist?

With 400 (Bad Request) (RFC 9112 §3.2). One IP can host many sites, so without Host there's no telling which site's /a is meant.
:::

::: check
A payment request timed out. Which method may a client resend automatically, PUT or POST?

PUT. It's idempotent, so sending it twice ends the same as sending it once. POST isn't, so the payment could go through twice.
:::

::: check
Without looking, write the whole 301 response for `/old` (status line, headers, blank line).

`HTTP/1.1 301 Moved Permanently`, `Location: /hello`, `Content-Length: 0`, then one blank line.
:::
