---
{
  "title": "JSON Web Token (JWT)",
  "summary": "Three dot-separated pieces (header.payload.signature) that carry who vouches for what: signed, so tampering shows, but readable by anyone."
}
---
## Why bother?

Should an API server ask the database "whose token is this again?" on every request? What if there are ten servers and five services?

If a token is a meaningless random string, whoever receives it must ask the place that issued it, every time. JWT does the opposite. **It writes who, about whom and until when inside the token, and attaches a signature over that content.** Any server holding the key can check, on its own and without asking anyone, that the token is not forged, still valid, and meant for it.

That comes at two prices. The content is **readable by anyone**, and a token once issued is **hard to take back before it expires**. This page builds a JWT by hand and follows the receiver as it checks it, one step at a time.

## Names first

- **JWT (JSON Web Token)**: a compact format for representing claims (RFC 7519 §1). The RFC suggests pronouncing it like the English word "jot".
- **Claim**: a statement made of a name and a value. `"sub": "mina"` is the claim "this token is about mina".
- **JWS (JSON Web Signature)**: what a signed JWT actually looks like (RFC 7515). In the Compact Serialization, the three pieces `header.payload.signature` are joined with dots (§3.1).
- **Header**: the piece that says how it was signed. `alg` is the signing algorithm; `typ` is the type, and `JWT` is the recommended value (RFC 7519 §5.1).
- **Payload**: the JSON that holds the claims.
- **Base64url**: an encoding that writes bytes with 64 characters (A–Z, a–z, 0–9, `-`, `_`) and drops the trailing `=` padding (RFC 7515 §2). There is no key, so anyone can reverse it.
- **HMAC and HS256**: HMAC is a tag made from a secret key and a hash. HS256 is HMAC with SHA-256, and its key must be 256 bits or longer (RFC 7518 §3.2).
- **NumericDate**: seconds counted from 1970-01-01T00:00:00Z UTC (RFC 7519 §2). Every time claim is written as this number.

RFC 7519 §4.1 names seven registered claims. All of them are OPTIONAL; the receiver decides which ones it insists on.

| Claim | Full name | Meaning |
|---|---|---|
| `iss` | issuer | who made it (§4.1.1) |
| `sub` | subject | who the token is about (§4.1.2) |
| `aud` | audience | who it was made for. A receiver that cannot find itself here MUST reject it (§4.1.3) |
| `exp` | expiration time | from this time on it MUST NOT be accepted (§4.1.4) |
| `nbf` | not before | before this time it MUST NOT be accepted (§4.1.5) |
| `iat` | issued at | when it was made; the token's age (§4.1.6) |
| `jti` | JWT ID | a number unique to each token, used to stop the same token being replayed (§4.1.7) |

Think of a JWT as **a note in a clear plastic sleeve**. At the bottom is a check number that the teacher worked out from every letter of the note, using a secret rule only the teacher knows. Anyone can read the note, but change one letter and the check number no longer fits. And someone who doesn't know the rule can't work out a new matching number.

## Where we start

The auth server makes mina a token for the orders API (`orders-api`). It needs three ingredients.

- Header: `{"alg": "HS256", "typ": "JWT"}`
- Payload: issuer `https://id.demo`, subject `mina`, audience `orders-api`, role `user`, issued at 1767225600 (2026-01-01 00:00:00 UTC), expires at 1767226500 (15 minutes later, 00:15:00 UTC), token ID `t-0001`
- Key: a 32-byte (256-bit) key known only to the auth server and the orders API. This practice key is derived from a fixed phrase; real keys are random.

The recipe (RFC 7515 §2, §3.1):

1. Write the header and payload as JSON and turn each into Base64url. These are ① and ②.
2. The whole string `①.②` is the signing input (JWS Signing Input).
3. HMAC-SHA256 of the signing input with the key gives 32 bytes. Their Base64url form is ③.
4. `①.②.③` is the token.

```python
import base64, hashlib, hmac, json

KEY = hashlib.sha256(b"demo-secret-do-not-use").digest()   # 32-byte practice key (real keys are random)

def b64url(data):                       # bytes → URL-safe characters, trailing = removed
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")

def b64url_decode(text):                # put the missing = back, then decode
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))

def part(obj):                          # dict → JSON (no spaces) → base64url
    return b64url(json.dumps(obj, separators=(",", ":")).encode())

def sign(header, payload):
    h, p = part(header), part(payload)
    tag = hmac.new(KEY, f"{h}.{p}".encode("ascii"), hashlib.sha256).digest()   # signing input = ①.②
    return f"{h}.{p}.{b64url(tag)}"

header = {"alg": "HS256", "typ": "JWT"}
payload = {"iss": "https://id.demo", "sub": "mina", "aud": "orders-api", "role": "user",
           "iat": 1767225600, "exp": 1767226500, "jti": "t-0001"}   # issued 2026-01-01 00:00 UTC, expires 15 min later
token = sign(header, payload)
for name, piece in zip(["① header   ", "② payload  ", "③ signature"], token.split(".")):
    print(name, piece)
print("length", len(token), "characters, dots:", token.count("."))
```

Output

```text
① header    eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9
② payload   eyJpc3MiOiJodHRwczovL2lkLmRlbW8iLCJzdWIiOiJtaW5hIiwiYXVkIjoib3JkZXJzLWFwaSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY3MjI1NjAwLCJleHAiOjE3NjcyMjY1MDAsImp0aSI6InQtMDAwMSJ9
③ signature hm3rYhKJY91cX1pZgSlJzwkEe2D3f5r-Xc_f2imcJPo
length 241 characters, dots: 2
```

Let's check that our functions compute exactly what the standard does, using the example in RFC 7515 Appendix A.1. This code continues from the block above.

```python
# RFC 7515 Appendix A.1: the header and payload contain line breaks (\r\n) and spaces, kept as is
rfc_key = b64url_decode("AyM1SysPpbyDfgZld3umj1qzKObwVMkoqQ-EstJQLr_T-1qS0gZH75aKtMN3Yj0iPS4hcgUuTwjAzZr1Z9CAow")
rfc_h = b64url(b'{"typ":"JWT",\r\n "alg":"HS256"}')
rfc_p = b64url(b'{"iss":"joe",\r\n "exp":1300819380,\r\n "http://example.com/is_root":true}')
rfc_sig = b64url(hmac.new(rfc_key, f"{rfc_h}.{rfc_p}".encode("ascii"), hashlib.sha256).digest())
print(rfc_h)
print(rfc_sig, rfc_sig == "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk")
```

Output

```text
eyJ0eXAiOiJKV1QiLA0KICJhbGciOiJIUzI1NiJ9
dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk True
```

Not one character differs from the signature printed in the RFC (`dBjftJeZ…`). It also shows that even the line breaks and spaces inside the header go into the signing input as they are.

## Step by step

Now the orders API receives this token. The time is 00:05 UTC (1767225900). Following the order in RFC 7519 §7.2, the receiver checks the shape and the signature before it trusts the content.

::: sketch
```json
{"caption": "The orders API receives an HS256 JWT, cuts it, decodes it, recomputes the signature, then checks the claims", "kind": "frames", "width": 860, "height": 440, "frames": [{"title": "token arrives", "add": [{"id": "tok", "type": "text", "x": 30, "y": 30, "label": "Bearer eyJhbGciOiJIUzI1NiIsIn….eyJpc3MiOiJodH….hm3rYhKJY9…", "size": 18, "tone": "red"}, {"id": "div", "type": "line", "x": 30, "y": 140, "x2": 830, "y2": 140, "tone": "gray"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "241 characters, 2 dots", "size": 20}, {"id": "klist", "type": "text", "x": 556, "y": 176, "label": "checklist", "size": 22}, {"id": "k0", "type": "text", "x": 556, "y": 212, "label": "· 2 dots, 3 pieces", "size": 20, "tone": "gray"}, {"id": "k1", "type": "text", "x": 556, "y": 248, "label": "· alg HS256: allowed", "size": 20, "tone": "gray"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "· recomputed sig = ③", "size": 20, "tone": "gray"}, {"id": "k3", "type": "text", "x": 556, "y": 320, "label": "· exp 00:15 > now 00:05", "size": 20, "tone": "gray"}, {"id": "k4", "type": "text", "x": 556, "y": 356, "label": "· aud = orders-api", "size": 20, "tone": "gray"}], "note": "This string reached the orders API after `Authorization: Bearer`. It is 241 characters long and shows ==two dots==. Nothing is trusted yet.", "guess": {"ask": "How many pieces do you get by cutting at the dots?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "cut at the dots", "remove": ["w0"], "add": [{"id": "tok", "type": "text", "x": 30, "y": 30, "label": "Bearer eyJhbGciOiJIUzI1NiIsIn….eyJpc3MiOiJodH….hm3rYhKJY9…", "size": 18}, {"id": "p0", "type": "box", "x": 30, "y": 62, "w": 262, "h": 48, "label": "① header eyJhbGciOiJ…", "size": 18, "tone": "red"}, {"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② payload eyJpc3MiOiJ…", "size": 18, "tone": "red"}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ sig hm3rYhKJY91…", "size": 18, "tone": "red"}, {"id": "k0", "type": "text", "x": 556, "y": 212, "label": "O 2 dots, 3 pieces", "size": 20, "tone": "blue"}], "note": "Cutting at the dots gives three pieces: ① header, ② payload, ③ signature. If there were not exactly three, it would be rejected right here.", "guess": {"ask": "Do you need the key to read the ① header?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "decode header", "add": [{"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② payload eyJpc3MiOiJ…", "size": 18}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ sig hm3rYhKJY91…", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "① base64url-decode (no key)", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "{\"alg\":\"HS256\",\"typ\":\"JWT\"}", "size": 20, "tone": "red"}, {"id": "k1", "type": "text", "x": 556, "y": 248, "label": "O alg HS256: allowed", "size": 20, "tone": "blue"}], "note": "Piece ① is just JSON turned into Base64url, so it decodes ==without any key==. The `alg` value is **HS256**. The receiver does not obey it; it only checks it is on its own allow-list (HS256 alone)."}, {"title": "decode payload", "add": [{"id": "p0", "type": "box", "x": 30, "y": 62, "w": 262, "h": 48, "label": "① header eyJhbGciOiJ…", "size": 18}, {"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② payload eyJpc3MiOiJ…", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "iss: \"https://id.demo\"", "size": 20, "tone": "red"}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "sub: \"mina\"", "size": 20, "tone": "red"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "aud: \"orders-api\"", "size": 20, "tone": "red"}, {"id": "w3", "type": "text", "x": 30, "y": 284, "label": "role: \"user\"", "size": 20, "tone": "red"}, {"id": "w4", "type": "text", "x": 30, "y": 320, "label": "iat: 1767225600 (00:00 UTC)", "size": 20, "tone": "red"}, {"id": "w5", "type": "text", "x": 30, "y": 356, "label": "exp: 1767226500 (00:15 UTC)", "size": 20, "tone": "red"}, {"id": "w6", "type": "text", "x": 30, "y": 392, "label": "jti: \"t-0001\"", "size": 20, "tone": "red"}], "note": "Piece ② decodes without a key too, and all seven claims show. ==Anyone can read them==. But the content cannot be trusted yet: the signature has not been checked.", "guess": {"ask": "To check the signature, the HMAC of what gets recomputed?", "choices": ["all of ①.②", "② only", "③"], "answer": ["all of ①.②"]}}, {"title": "recompute signature", "remove": ["w4", "w5", "w6"], "add": [{"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② payload eyJpc3MiOiJ…", "size": 18}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ sig hm3rYhKJY91…", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "HMAC-SHA256(key, \"①.②\")", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "= hm3rYhKJY91cX1pZgSlJzwkEe2…", "size": 20, "tone": "blue"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "③ hm3rYhKJY91cX1pZgSlJzwkEe2…", "size": 20}, {"id": "w3", "type": "text", "x": 30, "y": 284, "label": "the two match", "size": 20, "tone": "blue"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "O recomputed sig = ③", "size": 20, "tone": "blue"}], "note": "Compute HMAC-SHA256 over the whole string `①.②` with the key, and turn it into Base64url. It matches the received ③ ==to the last character==. So someone with the key made it, and nothing changed since.", "guess": {"ask": "Once the signature matches, accept right away?", "choices": ["yes", "no, check time and aud"], "answer": ["no, check time and aud"]}}, {"title": "check claims", "add": [{"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ sig hm3rYhKJY91…", "size": 18}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "now 1767225900 (00:05 UTC)", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "before exp 1767226500 → OK", "size": 20, "tone": "blue"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "aud has orders-api → OK", "size": 20, "tone": "blue"}, {"id": "w3", "type": "text", "x": 30, "y": 320, "label": "accepted: sub=mina, role=user", "size": 22, "tone": "blue"}, {"id": "k3", "type": "text", "x": 556, "y": 320, "label": "O exp 00:15 > now 00:05", "size": 20, "tone": "blue"}, {"id": "k4", "type": "text", "x": 556, "y": 356, "label": "O aud = orders-api", "size": 20, "tone": "blue"}], "note": "A good signature is not the end. Now (00:05) is before the expiry (00:15), and `aud` names us (orders-api), so the token is ==accepted==. RFC 7519 says that if either check fails, it must not be accepted.", "guess": {"ask": "What if someone changes role in ② to admin?", "choices": ["it passes", "the signature fails"], "answer": ["the signature fails"]}}, {"title": "edited payload", "add": [{"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② edited …iOiJhZG1pb…", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "HMAC-SHA256(key, \"①.②′\")", "size": 20}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "= L2nUda04vzDzGBqkwqogZOjom3…", "size": 20, "tone": "red"}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "③ hm3rYhKJY91cX1pZgSlJzwkEe2…", "size": 20}, {"id": "w3", "type": "text", "x": 30, "y": 284, "label": "they differ → 401 rejected", "size": 20, "tone": "red"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "X signature differs", "size": 20, "tone": "red"}, {"id": "k3", "type": "text", "x": 556, "y": 320, "label": "· exp 00:15 > now 00:05", "size": 20, "tone": "gray"}, {"id": "k4", "type": "text", "x": 556, "y": 356, "label": "· aud = orders-api", "size": 20, "tone": "gray"}], "note": "Someone changed role to **admin** in piece ②. The recomputed value is ==completely different== from ③. Without the key, the attacker cannot make a matching ③. It is rejected before the expiry check is even reached.", "guess": {"ask": "What if the header says alg: none and ③ is empty?", "choices": ["it passes", "it is rejected"], "answer": ["it is rejected"]}}, {"title": "alg: none", "add": [{"id": "p0", "type": "box", "x": 30, "y": 62, "w": 262, "h": 48, "label": "① eyJhbGciOiJub25lIi…", "size": 18, "tone": "red"}, {"id": "p1", "type": "box", "x": 299, "y": 62, "w": 262, "h": 48, "label": "② edited …iOiJhZG1pb…", "size": 18}, {"id": "p2", "type": "box", "x": 568, "y": 62, "w": 262, "h": 48, "label": "③ (empty)", "size": 18, "tone": "red"}, {"id": "w0", "type": "text", "x": 30, "y": 176, "label": "{\"alg\":\"none\",\"typ\":\"JWT\"}", "size": 20, "tone": "red"}, {"id": "w1", "type": "text", "x": 30, "y": 212, "label": "not on the allow-list {HS256}", "size": 20}, {"id": "w2", "type": "text", "x": 30, "y": 248, "label": "→ rejected before any HMAC", "size": 20, "tone": "red"}, {"id": "w3", "type": "text", "x": 30, "y": 320, "label": "a verifier trusting alg: role = admin", "size": 20}, {"id": "k1", "type": "text", "x": 556, "y": 248, "label": "X alg none: not allowed", "size": 20, "tone": "red"}, {"id": "k2", "type": "text", "x": 556, "y": 284, "label": "· recomputed sig = ③", "size": 20, "tone": "gray"}], "note": "This time the header says `alg: none` and ③ is empty. It is not on the allow-list, so it is rejected ==before any calculation==. A verifier that trusts the token's alg would skip the signature check and let admin through (RFC 8725 §2.1)."}]}
```
:::

The three boxes on top are the pieces cut at the dots, the lower left is the calculation happening now, and the lower right is the checklist. Red is where we are looking now, blue means passed, and gray means not checked yet. The last two frames show what happens when someone edits the token.

## Why it works

1. The signing input is the whole `①.②`. Change one character in the header or payload and the HMAC comes out completely different, so it no longer matches ③.
2. HMAC can only be computed with the key. So someone without the key cannot make a new ③ that fits edited content.
3. ① and ② are only Base64url encoding. Anyone can read them without the key, so what the signature protects is **that nothing changed and who made it**, not secrecy. The OWASP JWT Cheat Sheet also says signed JWTs are not confidential.
4. Checking needs only the key and the current time, so many receiving servers can each check on their own. But because the server remembers nothing, there is no built-in way to take back a token before it expires.
5. The `alg` in the header is a field an attacker can edit too. So the receiver does not follow the algorithm the token names; it decides only by its own allow-list (RFC 7515 §5.2, RFC 8725 §3.1).

::: why
Two facts together make any edited token fail: the signing input includes both the header and the payload, and nobody can compute the HMAC without the key. Reading is not prevented.
:::

## Where it breaks

Here is the receiver's code, fed some deliberately broken tokens. It continues from the two blocks above.

```python
ALLOWED = {"HS256"}                     # the server's own allow-list; the token's alg is not obeyed

def verify(token, now, audience):
    pieces = token.split(".")
    if len(pieces) != 3:
        raise ValueError("not three pieces")
    h, p, s = pieces
    alg = json.loads(b64url_decode(h)).get("alg")
    if alg not in ALLOWED:
        raise ValueError(f"alg not allowed: {alg}")
    expected = hmac.new(KEY, f"{h}.{p}".encode("ascii"), hashlib.sha256).digest()
    if not hmac.compare_digest(expected, b64url_decode(s)):   # comparison that leaks no timing hints
        raise ValueError("signature does not match")
    claims = json.loads(b64url_decode(p))
    if now >= claims["exp"]:
        raise ValueError("expired")
    if claims.get("aud") != audience:
        raise ValueError(f"wrong audience: {claims.get('aud')}")
    return claims

def attempt(label, tok, now=1767225900, audience="orders-api"):   # default "now" = 5 minutes after issue
    try:
        c = verify(tok, now, audience)
        print(f"{label}: accepted → sub={c['sub']}, role={c['role']}")
    except ValueError as e:
        print(f"{label}: rejected → {e}")

h, p, s = token.split(".")
print("payload read without the key:", json.loads(b64url_decode(p)))
forged = dict(payload, role="admin")
attempt("1) as received", token)
attempt("2) role changed to admin", f"{h}.{part(forged)}.{s}")
unsigned = f"{part({'alg': 'none', 'typ': 'JWT'})}.{part(forged)}."   # the signature slot is empty
attempt("3) alg none + admin", unsigned)
attempt("4) 20 minutes later", token, now=1767225900 + 20 * 60)
attempt("5) billing server gets it", token, audience="billing-api")

def naive(tok):                         # bad example: trusts whatever alg the token names
    h, p, s = tok.split(".")
    if json.loads(b64url_decode(h))["alg"] == "none":
        return json.loads(b64url_decode(p))        # skips the signature check
    raise ValueError("(omitted)")

print("a naive verifier given 3) returns role =", naive(unsigned)["role"])
```

Output

```text
payload read without the key: {'iss': 'https://id.demo', 'sub': 'mina', 'aud': 'orders-api', 'role': 'user', 'iat': 1767225600, 'exp': 1767226500, 'jti': 't-0001'}
1) as received: accepted → sub=mina, role=user
2) role changed to admin: rejected → signature does not match
3) alg none + admin: rejected → alg not allowed: none
4) 20 minutes later: rejected → expired
5) billing server gets it: rejected → wrong audience: orders-api
a naive verifier given 3) returns role = admin
```

The traps on display, one by one:

- **`alg: none`**: a token with no signature (an Unsecured JWS). RFC 7518 §3.6 says implementations MUST NOT accept these by default. A verifier that trusts the token's `alg`, like the one in line 3, lets through a token whose content was rewritten at will.
- **Taking the algorithm from the token**: RFC 8725 §2.1 describes swapping `RS256` for `HS256`, after which some libraries used the RSA public key as the HMAC secret. Everyone has the public key, so everyone could mint tokens. Fix the allowed algorithms in advance and use each key with exactly one algorithm (§3.1).
- **Skipping `exp` and `aud`**: even with a valid signature, lines 4 (expired) and 5 (meant for another service) must be rejected. If one issuer serves several services, the token MUST carry an `aud` (RFC 8725 §3.9). Server clocks can drift a little, so a leeway of a few minutes at most is allowed (RFC 7519 §4.1.4).
- **Putting secrets in the payload**: as the first line shows, all of it is readable without the key. Keep out passwords, personal data and internal details. If the content must be hidden, use an encrypted JWT (JWE) (RFC 7519 §12).
- **Revoking before expiry**: a server that looks only at the signature and the time cannot know "this token was cancelled". Revoking needs some state, such as a denylist keyed by `jti`, and then the scheme is no longer fully stateless (OWASP JWT Cheat Sheet). That is why the lifetime is kept short and paired with a refresh token.
- **Weak keys**: an HS256 key must be 256 bits or longer (RFC 7518 §3.2), and a human-memorable password MUST NOT be used directly as the key (RFC 8725 §3.5).
- **Comparing carefully**: compare signatures in constant time (RFC 7518 §3.2). The code above uses `hmac.compare_digest`. A plain `==` can hint, through how long it takes, how many leading characters matched.

## Compared with

:::: compare
::: col
**HS256 (HMAC, one shared secret)**

The issuer and every checker share the same secret key. The setup is simple. But any server that can check tokens can also make them, so every extra place that knows the key adds risk.
:::
::: col
**RS256 · ES256 (public-key signatures)**

Only the issuer signs, with its private key; receivers only check, with the public key. However many servers check, only one place can make tokens.
:::
::::

RS256 is RSASSA-PKCS1-v1_5 with SHA-256, and its key must be 2048 bits or larger (RFC 7518 §3.3). ES256 is ECDSA on the P-256 curve with SHA-256 (§3.4). The issuer publishes its public keys as a JSON object called a JWK Set, with one key per entry in a `keys` array (RFC 7517 §5); it is often shortened to JWKS. The `kid` in a token's header is the key ID that says which of those keys to check with, which matters while old and new keys live side by side during a key change (RFC 7517 §4.5). How signing and checking pair up is covered on the "Public-Key Cryptography and Digital Signatures" page.

Compare it with a session ID too. A session ID is a meaningless random string, so the server must look it up in a table to know who it is, and deleting the row ends it at once. A JWT carries its content, so no table is needed, but for the same reason it is hard to take back. That difference is why access tokens and refresh tokens are split.

::: fold
**If you know JavaScript**

In Node, `Buffer` supports base64url directly. Built from the same ingredients, it yields exactly the same ③ as Python. That works because `JSON.stringify` writes no spaces and keeps insertion order, giving the same bytes as Python's `separators=(",", ":")`.

```javascript
import { createHash, createHmac } from "node:crypto";

const key = createHash("sha256").update("demo-secret-do-not-use").digest();
const part = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");   // comes out without =
const h = part({ alg: "HS256", typ: "JWT" });
const p = part({ iss: "https://id.demo", sub: "mina", aud: "orders-api", role: "user",
                 iat: 1767225600, exp: 1767226500, jti: "t-0001" });
const s = createHmac("sha256", key).update(`${h}.${p}`).digest("base64url");
console.log(s);                                                     // same ③ as Python
console.log(Buffer.from(p, "base64url").toString());                // readable without the key
```

Output

```text
hm3rYhKJY91cX1pZgSlJzwkEe2D3f5r-Xc_f2imcJPo
{"iss":"https://id.demo","sub":"mina","aud":"orders-api","role":"user","iat":1767225600,"exp":1767226500,"jti":"t-0001"}
```

A JWT the browser receives can be read this way too, without the key. Reading it for display is fine, but permission decisions must always happen on a server that checks the signature.
:::

## Check yourself

::: check
Anyone can read ② without the key. So what does the signature protect? Explain it in your own words.

It protects that the content has not changed and that it was made by someone holding the key. It does not keep the content from being read; hiding it takes encryption (JWE).
:::

::: check
Someone edits only the `exp` in ② to push it an hour later and sends it. For what reason does the `verify` above reject it?

"Signature does not match". Once ② changes, the HMAC of `①.②` comes out completely different, and the attacker has no key to make a matching ③. The expiry check is never even reached.
:::

::: check
A service uses RS256 tokens. An attacker changes the header to `HS256` and attaches an HMAC made with the public key as the secret. Which kind of verifier lets this through?

One that picks its computation from the token's `alg` and hands the same key bytes (the public key) to HMAC (RFC 8725 §2.1). Fixing the allowed algorithm to RS256 alone blocks it.
:::

::: check
Rebuild it without looking: write `sign` and `verify` again with only the standard library. In what order should `verify` check things?

Split at the dots and confirm there are 3 pieces → confirm the header's `alg` is on the allow-list → recompute the HMAC of `①.②` and compare it with ③ in constant time → only then trust the content and check `exp` (and `nbf` if needed), `aud` and `iss`.
:::
