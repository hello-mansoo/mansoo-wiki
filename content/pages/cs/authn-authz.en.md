---
{
  "title": "Authentication and authorization",
  "summary": "Authentication checks who you are, authorization decides what you may do; plus sessions, tokens and OAuth."
}
---
## Why bother?

You've just logged in. How does the server know the next request comes from you? And once you're logged in, can you see other people's orders?

HTTP handles each request on its own, so the server doesn't remember who just logged in. Each request has to carry **proof of "who I am"**, and after checking that proof the server has to decide separately **"may this person do this?"** Mix the two steps up and you get holes like "anyone logged in can see anyone's orders".

## Names first

- **Authentication (AuthN)**: checking who someone is. Failure means **401 Unauthorized**. RFC 9110 §15.5.2 defines 401 as "the request has not been applied because it lacks valid authentication credentials", and requires a `WWW-Authenticate` header.
- **Authorization (AuthZ)**: deciding whether a known person may do this to this resource. Refusal is **403 Forbidden** (§15.5.4: understood but refused; don't automatically retry with the same credentials).
- **Session**: the server stores a "session ID → user" table, and the browser sends that ID in a cookie.
- **Token, JWT (JSON Web Token)**: a signed string holding facts about the user (claims). Its three dot-separated parts (header.content.signature) are each Base64url (RFC 7519 §3).
- **OAuth 2.0**: an **authorization** framework for letting another app access your resources without handing over your password (RFC 6749).

Think of authentication as **the ID check at the building entrance**, and authorization as **the access rights for each floor**. Even once your ID checks out (past 401), you can't enter floors you have no rights to (403).

## Step by step

After a successful login, the server signs a token. Its content is `{"sub": "u1", "role": "user", "exp": 2000}`: sub is the user ID, role the role, and exp the expiry time. Times are small numbers so they're easy to check by hand. Let's send six requests with this token, one after another.

::: sketch
```json
{"caption": "Login → token → each request passes ① authentication (who?) ② authorization (allowed?) → 200 · 401 · 403", "kind": "frames", "width": 900, "height": 560, "frames": [{"title": "log in", "add": [{"id": "ar1", "type": "arrow", "x": 234, "y": 85, "x2": 266, "y2": 85, "tone": "mute"}, {"id": "ar2", "type": "arrow", "x": 494, "y": 85, "x2": 526, "y2": 85, "tone": "mute"}, {"id": "ar3", "type": "arrow", "x": 754, "y": 85, "x2": 786, "y2": 85, "tone": "mute"}, {"id": "req", "type": "box", "x": 20, "y": 40, "w": 210, "h": 90, "tone": "mute"}, {"id": "rq1", "type": "text", "x": 63, "y": 70, "label": "POST /login", "size": 20}, {"id": "rq2", "type": "text", "x": 59, "y": 102, "label": "ID + password", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "gray"}, {"id": "g0a", "type": "text", "x": 341, "y": 70, "label": "① authN", "tone": "gray", "size": 20}, {"id": "g0b", "type": "text", "x": 320, "y": 102, "label": "who are you?", "tone": "gray", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "gray"}, {"id": "g1a", "type": "text", "x": 601, "y": 70, "label": "② authZ", "tone": "gray", "size": 20}, {"id": "g1b", "type": "text", "x": 600, "y": 102, "label": "allowed?", "tone": "gray", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "token", "size": 22, "tone": "red"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "token = header . content . signature (server key only)", "tone": "red", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "content = {\"sub\": \"u1\", \"role\": \"user\", \"exp\": 2000}", "tone": "red", "size": 19}, {"id": "srv", "type": "text", "x": 30, "y": 232, "label": "server holds: signing key · rule: /admin needs role admin", "tone": "mute", "size": 18}], "note": "After a successful login, the server signs a **token** (the password check itself is left out). Anyone can read the token's middle part, but ==only the server's key== can make its signature.", "guess": {"ask": "GET /me with no token?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "no token", "add": [{"id": "rq1", "type": "text", "x": 86, "y": 70, "label": "GET /me", "size": 20}, {"id": "rq2", "type": "text", "x": 85, "y": 102, "label": "no token", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 341, "y": 70, "label": "① authN", "tone": "red", "size": 20}, {"id": "g0b", "type": "text", "x": 320, "y": 102, "label": "who are you?", "tone": "red", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "401", "size": 30, "tone": "red", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① no token → who is this? unknown", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② never reaches authorization", "size": 19}, {"id": "lh", "type": "text", "x": 30, "y": 270, "label": "requests so far", "tone": "mute", "size": 18}, {"id": "log0", "type": "text", "x": 30, "y": 304, "label": "no token · GET /me → 401", "tone": "red", "size": 19}], "note": "Asking for /me with no token is stopped right at gate ①, authentication. The server doesn't know who this is, so it's **401**. Gate ② is never even checked.", "guess": {"ask": "GET /me with the user token?", "choices": ["200", "401", "403"], "answer": ["200"]}}, {"title": "user · /me", "add": [{"id": "rq2", "type": "text", "x": 70, "y": 102, "label": "token: user", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 341, "y": 70, "label": "① authN", "tone": "blue", "size": 20}, {"id": "g0b", "type": "text", "x": 320, "y": 102, "label": "who are you?", "tone": "blue", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g1a", "type": "text", "x": 601, "y": 70, "label": "② authZ", "tone": "blue", "size": 20}, {"id": "g1b", "type": "text", "x": 600, "y": 102, "label": "allowed?", "tone": "blue", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "200", "size": 30, "tone": "blue", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① signature OK · not expired (1000 < 2000) → u1, role user", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② /me: anyone logged in is OK", "size": 19}, {"id": "log0", "type": "text", "x": 30, "y": 304, "label": "no token · GET /me → 401", "size": 19}, {"id": "log1", "type": "text", "x": 30, "y": 336, "label": "user · GET /me → 200", "tone": "red", "size": 19}], "note": "The user token asks for /me. The signature matches and it hasn't expired, so ① passes; anyone logged in may see /me, so ② passes too: **200**.", "guess": {"ask": "GET /admin with that same user token?", "choices": ["200", "401", "403"], "answer": ["403"]}}, {"title": "user · /admin", "add": [{"id": "rq1", "type": "text", "x": 69, "y": 70, "label": "GET /admin", "size": 20}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "g1a", "type": "text", "x": 601, "y": 70, "label": "② authZ", "tone": "red", "size": 20}, {"id": "g1b", "type": "text", "x": 600, "y": 102, "label": "allowed?", "tone": "red", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "403", "size": 30, "tone": "red", "fill": "hachure"}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② /admin needs role admin → user, refused", "size": 19}, {"id": "log1", "type": "text", "x": 30, "y": 336, "label": "user · GET /me → 200", "size": 19}, {"id": "log2", "type": "text", "x": 30, "y": 368, "label": "user · GET /admin → 403", "tone": "red", "size": 19}], "note": "The same token asks for /admin. ① passes. But /admin is for role admin only, and this person is a user, so gate ② stops it. ==Known, but not allowed==: **403**.", "guess": {"ask": "A token with only role changed to admin, on /admin?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "forged token", "add": [{"id": "rq2", "type": "text", "x": 59, "y": 102, "label": "token: forged", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 341, "y": 70, "label": "① authN", "tone": "red", "size": 20}, {"id": "g0b", "type": "text", "x": 320, "y": 102, "label": "who are you?", "tone": "red", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "gray"}, {"id": "g1a", "type": "text", "x": 601, "y": 70, "label": "② authZ", "tone": "gray", "size": 20}, {"id": "g1b", "type": "text", "x": 600, "y": 102, "label": "allowed?", "tone": "gray", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "401", "size": 30, "tone": "red", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① signature doesn't match the changed content → forged", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② never reaches authorization", "size": 19}, {"id": "log2", "type": "text", "x": 30, "y": 368, "label": "user · GET /admin → 403", "size": 19}, {"id": "log3", "type": "text", "x": 30, "y": 400, "label": "forged (role changed) · GET /admin → 401", "tone": "red", "size": 19}], "note": "A forged token with only role changed to admin. The signature was computed over the original content, so it doesn't match. Stopped at ①: **401**, not 403.", "guess": {"ask": "A token with exp 2000, used at time 2500?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "expired", "add": [{"id": "rq1", "type": "text", "x": 86, "y": 70, "label": "GET /me", "size": 20}, {"id": "rq2", "type": "text", "x": 70, "y": 102, "label": "token: user", "tone": "red", "size": 18}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① signature fine, but expired (2500 ≥ 2000)", "size": 19}, {"id": "log3", "type": "text", "x": 30, "y": 400, "label": "forged (role changed) · GET /admin → 401", "size": 19}, {"id": "log4", "type": "text", "x": 30, "y": 432, "label": "user, expired · GET /me → 401", "tone": "red", "size": 19}], "note": "A genuine user token, but the time now (2500) is past its expiry (2000). Even with a valid signature, ① stops it: **401**. Logging in again fixes it."}, {"title": "admin · /admin", "add": [{"id": "rq1", "type": "text", "x": 69, "y": 70, "label": "GET /admin", "size": 20}, {"id": "rq2", "type": "text", "x": 65, "y": 102, "label": "token: admin", "tone": "red", "size": 18}, {"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g0a", "type": "text", "x": 341, "y": 70, "label": "① authN", "tone": "blue", "size": 20}, {"id": "g0b", "type": "text", "x": 320, "y": 102, "label": "who are you?", "tone": "blue", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "g1a", "type": "text", "x": 601, "y": 70, "label": "② authZ", "tone": "blue", "size": 20}, {"id": "g1b", "type": "text", "x": 600, "y": 102, "label": "allowed?", "tone": "blue", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "200", "size": 30, "tone": "blue", "fill": "hachure"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "① signature OK · not expired (1000 < 2000) → a1, role admin", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "② /admin needs role admin → admin, OK", "size": 19}, {"id": "log4", "type": "text", "x": 30, "y": 432, "label": "user, expired · GET /me → 401", "size": 19}, {"id": "log5", "type": "text", "x": 30, "y": 464, "label": "admin · GET /admin → 200", "tone": "red", "size": 19}], "note": "The admin token asks for /admin. ① signature OK, not expired → a1, role admin. ② the /admin rule passes too: **200**."}, {"title": "summary", "remove": ["rq1", "rq2"], "add": [{"id": "g0", "type": "box", "x": 270, "y": 40, "w": 220, "h": 90}, {"id": "g0a", "type": "text", "x": 341, "y": 70, "label": "① authN", "size": 20}, {"id": "g0b", "type": "text", "x": 320, "y": 102, "label": "who are you?", "size": 18}, {"id": "g1", "type": "box", "x": 530, "y": 40, "w": 220, "h": 90}, {"id": "g1a", "type": "text", "x": 601, "y": 70, "label": "② authZ", "size": 20}, {"id": "g1b", "type": "text", "x": 600, "y": 102, "label": "allowed?", "size": 18}, {"id": "res", "type": "box", "x": 790, "y": 40, "w": 100, "h": 90, "label": "?", "size": 30, "tone": "mute"}, {"id": "d0", "type": "text", "x": 30, "y": 160, "label": "401 = stopped at ①: no token · forged · expired", "tone": "blue", "size": 19}, {"id": "d1", "type": "text", "x": 30, "y": 192, "label": "403 = stopped at ②: known, but not allowed", "tone": "blue", "size": 19}, {"id": "log5", "type": "text", "x": 30, "y": 464, "label": "admin · GET /admin → 200", "size": 19}], "note": "Where a request is stopped decides the code. ==Stopped at ① gives 401== (logging in again may help); ==stopped at ② gives 403== (logging in won't help)."}]}
```
:::

A request comes in on the left and passes gate ① authentication, then gate ② authorization. A red gate is where it got stopped, and the list below is the record of requests so far.

```python
import base64, hashlib, hmac, json

SECRET = b"k" * 32                  # a demo key; HS256 keys are 256 bits or more (RFC 7518 §3.2)
b64 = lambda b: base64.urlsafe_b64encode(b).rstrip(b"=").decode()
mac = lambda s: b64(hmac.new(SECRET, s.encode(), hashlib.sha256).digest())

def sign(claims):                   # after a successful login the server signs a token
    head = b64(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
    body = b64(json.dumps(claims).encode())
    return f"{head}.{body}.{mac(head + '.' + body)}"

def verify(token, now):             # ① authentication: valid signature, not expired?
    head, body, sig = token.split(".")
    if not hmac.compare_digest(sig, mac(head + "." + body)):
        return None                 # signature mismatch = forged
    claims = json.loads(base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)))
    return claims if now < claims["exp"] else None

def handle(path, token, now=1000):
    claims = verify(token, now) if token else None
    if claims is None:
        return 401                  # could not tell who this is
    if path.startswith("/admin") and claims["role"] != "admin":
        return 403                  # ② authorization: known, but not allowed
    return 200

user = sign({"sub": "u1", "role": "user", "exp": 2000})
head, body, sig = user.split(".")
print("middle part:", base64.urlsafe_b64decode(body + "=" * (-len(body) % 4)).decode())
forged = head + "." + b64(b'{"sub": "u1", "role": "admin", "exp": 2000}') + "." + sig
admin = sign({"sub": "a1", "role": "admin", "exp": 2000})
for label, path, tok, now in [("no token", "/me", None, 1000), ("user", "/me", user, 1000),
                              ("user", "/admin", user, 1000), ("forged (role changed)", "/admin", forged, 1000),
                              ("user, expired", "/me", user, 2500), ("admin", "/admin", admin, 1000)]:
    print(f"{label} · GET {path} → {handle(path, tok, now)}")
```

Output

```text
middle part: {"sub": "u1", "role": "user", "exp": 2000}
no token · GET /me → 401
user · GET /me → 200
user · GET /admin → 403
forged (role changed) · GET /admin → 401
user, expired · GET /me → 401
admin · GET /admin → 200
```

## Why it works

1. Splitting authentication from authorization is what separates 401 from 403. 401 says "logging in again might help", 403 says "logging in won't help", so the client's next move differs.
2. The forged token changed the content but couldn't change the signature. Signatures can only be computed with the server's key, so it's stopped at ① authentication: 401.
3. A token only needs its signature computed, so the server doesn't look anything up. In exchange, since the server remembers nothing, cancelling an issued token before it expires needs a separate block list (OWASP JWT Cheat Sheet).

## Where it breaks

- **JWT content isn't secret**: as the run shows, anyone can decode the middle part. Don't put passwords or personal data there.
- **Don't trust the token's own `alg`**: if you use whatever algorithm the token names, you can end up accepting unsigned tokens (`none`). The server should fix which algorithms it accepts.
- **Cookie attributes**: OWASP says to give session cookies `HttpOnly` (scripts can't read it) and `Secure` (sent over HTTPS only).
- **OAuth is not a login standard**: OAuth is an authorization framework for delegating access. OpenID Connect adds "who is this" on top. The flow goes like this (RFC 6749 §1.3.1). The app sends the user to the authorization server; the user logs in there and agrees; the authorization server sends the user back to the app with a short-lived code. The app swaps that code for an access token and uses it with the resource server. The password never reaches the app.
- **Use 404 to hide existence**: a 403 reveals that the resource exists. RFC 9110 §15.5.4 says a server may answer 404 instead to hide it.

## Compared with

:::: compare
::: col
**Session**

- The server stores a "session ID → user" table
- Requests carry `Cookie: sid=…`
- Check: look it up in the table
- Forced logout: delete it from the table, done
:::
::: col
**Token (JWT)**

- The server keeps only the signing key
- Requests carry `Authorization: Bearer …`
- Check: compute the signature and expiry
- Forced logout: valid until expiry; needs a block list
:::
::::

::: fold
**If you know JavaScript**

To send a token with `fetch()` in the browser, add `headers: { Authorization: "Bearer " + token }`. An `HttpOnly` cookie can't be read through `document.cookie`, so a script injected into the page can't steal the session ID.
:::

## Check yourself

::: check
A logged-in regular user opens the admin page. Is it 401 or 403, and why?

403. Who they are has been confirmed (authentication passed); they just don't have the right (authorization failed).
:::

::: check
The forged token changed only `role` to admin. Why is it 401 and not 403?

The signature was computed over the original content, so it doesn't match the changed content. The signature check fails, so even who they are isn't established.
:::

::: check
Without looking, explain how "forced logout" differs between sessions and tokens.

With sessions, deleting the session ID from the server's table rejects the very next request. A token isn't remembered by the server, so it stays valid until it expires. So you keep a block list, or keep expiry short and use refresh tokens.
:::
