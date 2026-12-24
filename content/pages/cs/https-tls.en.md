---
{
  "title": "HTTPS and TLS",
  "summary": "Agree on a secret only the two ends know, check the server with its certificate, then send HTTP locked."
}
---
## Why bother?

If you log in to your bank on café Wi-Fi, can someone on the same Wi-Fi see your password? And how do you know you're really talking to your bank?

An HTTP message is just text, so anyone along the path can read it and change it. TLS gives the three things RFC 8446 §1 lists: **authentication** (is the server real?), **confidentiality** (only the two ends can read), and **integrity** (changes on the way get caught). HTTPS (HTTP Secure) is HTTP sent inside that TLS channel.

## Names first

- **TLS (Transport Layer Security)**: the agreement for building a locked channel on top of a TCP connection. The current version is TLS 1.3 (RFC 8446).
- **Handshake**: the messages exchanged before any data, to agree on keys and check who's on the other end.
- **Symmetric encryption**: a cipher where the locking key and the unlocking key are the same. It's fast, but sharing the key between just two people is hard.
- **Key agreement**: each side sends only a public value, computes on its own, and both end up with the same secret. Diffie-Hellman is the classic method. In TLS 1.3 a field called `key_share` carries the public values.
- **Certificate**: a document saying "this domain name's public key is this one", signed by a certificate authority (CA).
- **CertificateVerify**: the server's signature proving it holds the private key that matches the public key in its certificate.
- **Finished**: a check value over every handshake message so far. It confirms both sides have the same keys and nothing in the handshake was changed.
- **Round-trip time (RTT)**: the time for a message to go there and an answer to come back.

Think of a TLS handshake as **agreeing on a private code with someone you've just met**. You show ID (the certificate), prove with a signature that the ID is yours, and make up a code only the two of you know while everyone can hear.

## Step by step

The TCP connection is already open, and there's no shared secret and no check of the server yet. We follow the full handshake from RFC 8446 §2 Figure 1, trimmed down. The key-agreement numbers are toy-sized so you can work them by hand.

::: sketch
```json
{"caption": "A TLS 1.3 handshake (simplified): key agreement → certificate → signature → Finished → first request", "kind": "frames", "width": 800, "height": 600, "frames": [{"title": "start", "add": [{"id": "hC", "type": "box", "x": 90, "y": 20, "w": 160, "h": 40, "label": "client", "size": 20}, {"id": "hS", "type": "box", "x": 550, "y": 20, "w": 160, "h": 40, "label": "server", "size": 20}, {"id": "lC", "type": "line", "x": 170, "y": 104, "x2": 170, "y2": 436, "tone": "mute"}, {"id": "lS", "type": "line", "x": 630, "y": 104, "x2": 630, "y2": 436, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 456, "x2": 780, "y2": 456, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 486, "label": "shared secret: none", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "server checked: not yet", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "protection: none (plain text)", "size": 19}], "note": "Only the TCP connection is open. Both sides know the public numbers p = 23 and g = 5, and each quietly picks a secret number. Anything sent now is **plain text**.", "guess": {"ask": "What does the first message, ClientHello, carry?", "choices": ["public value A", "secret a", "the HTTP request"], "answer": ["public value A"]}}, {"title": "ClientHello", "add": [{"id": "aC", "type": "text", "x": 110, "y": 82, "label": "secret a = 6", "tone": "mute", "size": 18}, {"id": "aS", "type": "text", "x": 564, "y": 82, "label": "secret b = 15", "tone": "mute", "size": 18}, {"id": "m0", "type": "arrow", "x": 176, "y": 132, "x2": 624, "y2": 138, "label": "ClientHello + key_share: A = 8", "size": 18, "tone": "red"}], "note": "The client's greeting (**ClientHello**) carries its public value A = 5⁶ mod 23 = **8**, plus the list of ciphers it can use. The secret 6 is never sent.", "guess": {"ask": "Once the server answers, what can the client compute right away?", "choices": ["the shared secret", "server identity", "nothing yet"], "answer": ["the shared secret"]}}, {"title": "ServerHello", "add": [{"id": "m0", "type": "arrow", "x": 176, "y": 132, "x2": 624, "y2": 138, "label": "ClientHello + key_share: A = 8", "size": 18}, {"id": "m1", "type": "arrow", "x": 624, "y": 172, "x2": 176, "y2": 178, "label": "ServerHello + key_share: B = 19", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 486, "label": "shared secret: 2 (each side computed it; never sent)", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "protection: { } handshake keys", "tone": "red", "size": 19}], "note": "The server answers with **ServerHello** carrying B = **19**. The client computes 19⁶ mod 23, the server 8¹⁵ mod 23, and ==both get 2==. That secret makes the handshake keys.", "guess": {"ask": "Can people on the path read the certificate that comes next?", "choices": ["yes", "no, it's locked"], "answer": ["no, it's locked"]}}, {"title": "certificate", "add": [{"id": "m1", "type": "arrow", "x": 624, "y": 172, "x2": 176, "y2": 178, "label": "ServerHello + key_share: B = 19", "size": 18}, {"id": "m2", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 218, "label": "{EncryptedExtensions}", "size": 18, "tone": "red"}, {"id": "m3", "type": "arrow", "x": 624, "y": 252, "x2": 176, "y2": 258, "label": "{Certificate} name www.example.com", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 486, "label": "shared secret: 2 (each side computed it; never sent)", "tone": "blue", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "server checked: name and CA signature OK, key proof pending", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "protection: { } handshake keys", "size": 19}], "note": "From here on, messages are locked with the handshake keys. The certificate holds a name (**www.example.com**) and a certificate authority's signature. The client checks the name matches and the signer is one it trusts.", "guess": {"ask": "Is receiving the certificate enough to trust the server?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "CertificateVerify", "add": [{"id": "m2", "type": "arrow", "x": 624, "y": 212, "x2": 176, "y2": 218, "label": "{EncryptedExtensions}", "size": 18}, {"id": "m3", "type": "arrow", "x": 624, "y": 252, "x2": 176, "y2": 258, "label": "{Certificate} name www.example.com", "size": 18}, {"id": "m4", "type": "arrow", "x": 624, "y": 292, "x2": 176, "y2": 298, "label": "{CertificateVerify} private-key signature", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "server checked: done (it holds the private key)", "tone": "red", "size": 19}], "note": "A certificate is a public document, so anyone could copy and send it. So the server **signs the handshake so far with the certificate's private key**. Only when that signature checks out is ==the server confirmed==."}, {"title": "server Finished", "add": [{"id": "m4", "type": "arrow", "x": 624, "y": 292, "x2": 176, "y2": 298, "label": "{CertificateVerify} private-key signature", "size": 18}, {"id": "m5", "type": "arrow", "x": 624, "y": 332, "x2": 176, "y2": 338, "label": "{Finished}", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 524, "label": "server checked: done (it holds the private key)", "tone": "blue", "size": 19}], "note": "The server's **Finished** is a check value over every handshake message so far. If anyone changed even one character on the way, the client's own value won't match and the connection stops here.", "guess": {"ask": "When does the client send its first request?", "choices": ["with its own Finished", "after another round trip"], "answer": ["with its own Finished"]}}, {"title": "request leaves", "add": [{"id": "m5", "type": "arrow", "x": 624, "y": 332, "x2": 176, "y2": 338, "label": "{Finished}", "size": 18}, {"id": "m6", "type": "arrow", "x": 176, "y": 372, "x2": 624, "y2": 378, "label": "{Finished} + [GET /]", "size": 18, "tone": "red"}, {"id": "rtt", "type": "text", "x": 22, "y": 374, "label": "after 1 RTT", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "protection: [ ] application keys", "tone": "red", "size": 19}], "note": "The client sends its own **Finished**, and the first request (**GET /**), locked with the application keys, rides along. That's just ==one round trip== after ClientHello."}, {"title": "response", "add": [{"id": "m6", "type": "arrow", "x": 176, "y": 372, "x2": 624, "y2": 378, "label": "{Finished} + [GET /]", "size": 18}, {"id": "m7", "type": "arrow", "x": 624, "y": 412, "x2": 176, "y2": 418, "label": "[HTTP/1.1 200 OK …]", "size": 18, "tone": "red"}, {"id": "rtt", "type": "text", "x": 22, "y": 374, "label": "after 1 RTT", "tone": "mute", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 562, "label": "protection: [ ] application keys", "tone": "blue", "size": 19}], "note": "The server's response comes back locked with the application keys too. On the path you can see roughly the size and timing of the ciphertext; **only the two ends** read the content."}]}
```
:::

The client (the browser) is on the left, the server on the right, and time runs downward. Braces `{ }` mark messages locked with handshake keys and brackets `[ ]` those locked with application keys (the notation of RFC 8446). The three lines at the bottom are what the client holds right now. Messages sent only in some situations (such as asking the client for a certificate) are left out to keep it simple.

First, key agreement with toy numbers. `pow(5, 6, 23)` multiplies 5 by itself six times (15625) and takes the remainder after dividing by 23, which is 8. That remainder operation is called mod.

```python
p, g = 23, 5          # public numbers everyone knows (toy size)
a, b = 6, 15          # secrets the client and server pick; never sent
A = pow(g, a, p)      # client's public value → key_share in ClientHello
B = pow(g, b, p)      # server's public value → key_share in ServerHello
print("sent over the wire: A =", A, "· B =", B)
print("client computes B^a mod p =", pow(B, a, p))
print("server computes A^b mod p =", pow(A, b, p))
```

Output

```text
sent over the wire: A = 8 · B = 19
client computes B^a mod p = 2
server computes A^b mod p = 2
```

Only 8 and 19 crossed the wire, yet both sides got 2. An eavesdropper has to work out 6 or 15 to get 2. With numbers this small you can just try them all, but real connections use 32-byte values on a curve such as X25519 (RFC 7748), so that's practically impossible.

Next, checking the certificate. I connected three times to a practice self-signed certificate, one signed by itself instead of by an authority.

```python
import socket, ssl, subprocess, threading

# a one-day self-signed certificate for the name localhost
subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
                "-keyout", "key.pem", "-out", "cert.pem", "-subj", "/CN=localhost",
                "-addext", "subjectAltName=DNS:localhost"], check=True, capture_output=True)

sctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
sctx.load_cert_chain("cert.pem", "key.pem")
srv = socket.create_server(("127.0.0.1", 0))

def serve():
    for _ in range(3):
        conn, _ = srv.accept()
        try:
            with sctx.wrap_socket(conn, server_side=True) as s:
                s.sendall(b"hello over TLS")
        except OSError:
            pass                      # the handshake breaks if the client refuses

threading.Thread(target=serve, daemon=True).start()

def connect(label, ctx, name):
    try:
        with ctx.wrap_socket(socket.create_connection(srv.getsockname()), server_hostname=name) as s:
            print(label, "→ ok:", s.version(), "·", s.recv(100).decode())
    except ssl.SSLCertVerificationError as e:
        print(label, "→ failed:", e.verify_message)

trust = ssl.create_default_context(cafile="cert.pem")
connect("1) default trust list only", ssl.create_default_context(), "localhost")
connect("2) trust this certificate", trust, "localhost")
connect("3) connect under another name", trust, "example.com")
```

Output

```text
1) default trust list only → failed: self signed certificate
2) trust this certificate → ok: TLSv1.2 · hello over TLS
3) connect under another name → failed: Hostname mismatch, certificate is not valid for 'example.com'.
```

Number 1 was refused because no trusted authority signed it, and number 3 because the certificate's name (localhost) differs from the name connected to. Number 2 says TLSv1.2 because Python 3.9 on this Mac uses an old crypto library (LibreSSL 2.8.3) that can't do TLS 1.3. Checking the certificate's name and signature works the same way in 1.2.

## Why it works

1. **Key agreement + symmetric keys**: public-key math is expensive, so it's done only during the handshake; the data is locked with fast symmetric keys.
2. **Fresh secrets every time**: TLS 1.3 removed fixed RSA and Diffie-Hellman key exchange (§1.2). Each connection picks new secret numbers, so even if the server's certificate key leaks later, conversations recorded earlier stay locked. This is called forward secrecy.
3. **Why the certificate is needed**: key agreement alone doesn't tell you *who* you agreed with. An attacker in the middle (man-in-the-middle) could agree separately with each side. Only when the server signs the handshake with its certificate's private key is the agreement known to be with that domain.
4. **Finished**: if even one handshake message changed, the check values differ and the connection is dropped.

## Where it breaks

- **What isn't hidden**: ClientHello goes out before anything is locked. So the name of the server being contacted (Server Name Indication, SNI) and the IP address are usually visible on the path. What's hidden is the path of the URL, the headers and the body.
- **HTTPS ≠ a trustworthy site**: a certificate shows only who owns the domain name. A phishing site can have a certificate for its own domain.
- **0-RTT data**: on reconnecting, data can ride in the very first message, but RFC 8446 §2.3 warns there is no guarantee against replay between connections. Don't use it for requests like orders.

## Compared with

:::: compare
::: col
**HTTP**

- Requests right after TCP connects
- Anyone on the path can read and change it
- Doesn't check who's on the other end
:::
::: col
**HTTPS (TLS 1.3)**

- Requests after TCP plus a 1 RTT handshake
- Only the ends read it; changes get caught
- Checks the server by its certificate
:::
::::

::: fold
**If you know JavaScript**

Node.js's `tls` module connects with TLS 1.3. Its `ca` (which certificate to trust) and `servername` (which name to check) options are the two values that split cases 1 to 3 in the experiment above.

```js
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import tls from "node:tls";

execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1", "-keyout", "key.pem",
  "-out", "cert.pem", "-subj", "/CN=localhost", "-addext", "subjectAltName=DNS:localhost"], { stdio: "ignore" });
const cert = fs.readFileSync("cert.pem");
const srv = tls.createServer({ key: fs.readFileSync("key.pem"), cert }, (s) => s.end("hello over TLS"));

srv.listen(0, "127.0.0.1", () => {
  const opts = { port: srv.address().port, host: "127.0.0.1", servername: "localhost", ca: cert };
  const s = tls.connect(opts, () => console.log(s.getProtocol(), "·", s.getCipher().name));
  s.on("data", (d) => console.log("received:", d.toString()));
  s.on("end", () => srv.close());
});
```

Output

```text
TLSv1.3 · TLS_AES_256_GCM_SHA384
received: hello over TLS
```
:::

## Check yourself

::: check
If you did key agreement but skipped checking the certificate, what attack becomes possible?

An attacker in the middle does one key agreement with the client and another with the server. Then it can unlock, read and re-lock everything passing through. The client has no way to tell whom it agreed with.
:::

::: check
In TLS 1.3, how many round trips after the TCP connection can the client send its first HTTP request, and which message travels with it?

After 1 RTT. Once it has the server's Finished, it sends its own Finished together with the HTTP request locked with application keys.
:::

::: check
Redo the toy key agreement without looking. With p = 23, g = 5, client a = 3 and server b = 4, what values cross the wire, and what's the shared secret?

A = 5³ mod 23 = 10 and B = 5⁴ mod 23 = 4. The client gets 4³ mod 23 = 18, and the server gets 10⁴ mod 23 = 18.
:::
