---
{
  "title": "Token exchange and calling on someone's behalf",
  "summary": "Don't forward the user's token as is; swap it for a token meant for the service you call, then call on the user's behalf."
}
---
## Why bother?

Mina asked our server (assistant) to "show my orders". Our server has to ask the orders service in turn. In hand it has the token Mina gave it for use at our server. Can it just pass that token to the orders service?

One service calling another for a user happens all the time. The service further down then needs to know three things.

1. **Whose rights?** Mina's.
2. **Who called on her behalf?** Our server.
3. **Was this token issued for me?** If the answer is "no", it must not be accepted.

Forwarding the received token blurs all three. An orders service that checks properly says "this token is not for me" and refuses. A service that does not check accepts it, which is worse. This page compares, in turn: forwarding as is, using the service's own credential, exchanging the token, and a proxy that swaps credentials.

## Names first

- **Calling on someone's behalf**: service A calls service C for user B. RFC 8693 §1.1 splits it in two.
  - **Delegation**: A keeps its own identity and acts as B's agent. The composite token the sign-in server issues then carries information about both parties.
  - **Impersonation**: within the granted rights, A is indistinguishable from B. A simply is B.
- **Audience (the `aud` claim)**: says who the token was made for. RFC 9068 §4 says a receiving server MUST reject a token whose `aud` does not name it.
- **Scope**: the list of things a token allows, for example `orders:read`.
- **Token passthrough**: forwarding a received token to a downstream API without checking that it was issued to you. The MCP Security Best Practices document defines it this way and forbids it.
- **Confused deputy problem**: a program holding authority is tricked by someone else's request into using that authority wrongly. Norm Hardy named it in 1988 with a compiler example. The compiler could write a billing file with its own authority, and when a user gave the billing file's name as the output file, it overwrote it.
- **Token exchange (OAuth 2.0 Token Exchange, RFC 8693)**: you present a token to the sign-in server and receive a different one. The service that does this is called a Security Token Service (STS). The request's `grant_type` is the string `urn:ietf:params:oauth:grant-type:token-exchange` (§2.1). The main fields:
  - `subject_token` (required): the token for the party on whose behalf the request is made, usually the user's token. Its kind is required too, in `subject_token_type`.
  - `resource` or `audience` (optional): where the new token will be used. The first is an address (URI), the second a logical name.
  - `scope` (optional): the scope wanted for the new token.
  - `actor_token` (optional): a token for the party doing the acting.
- **The `act` claim (actor)**: marks that delegation happened (§4.1). For example, `"act": {"sub": "assistant"}` means "assistant acted on the subject's behalf". The similar `may_act` claim records permission for a party to act on someone's behalf (§4.4).
- **OBO (On-Behalf-Of) flow**: Microsoft's name for calling on someone's behalf. Microsoft's documentation describes it as what OAuth calls delegation, but the request is not RFC 8693's: it is `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer` with `requested_token_use=on_behalf_of` added.
- **Audit log**: a record of who did what, when, on whose behalf, and how it turned out.

Think of a **power of attorney**. Forwarding the user's token is lending a friend your ID card: the bank teller takes your friend for you. Token exchange is getting a fresh power of attorney at a notary (the sign-in server). It says "Mina (sub) lets her friend (act) check her balance only (scope) at this bank's counter only (aud) for one hour today (exp)".

## Where we start

| Who | Starting state |
|---|---|
| Tool (client) | calls our server with Mina's user token |
| Our server (assistant) | registered at the sign-in server as client `assistant`, practice secret `demo-secret` |
| Sign-in server (an IdP such as Okta) | signs tokens. Its exchange policy has exactly one row: `assistant` → `api://orders`, scope `orders:read` only |
| Orders service | accepts only `aud` = `api://orders` with the needed scope |
| Payments service | accepts only `aud` = `api://payments` |
| Reports service | checks only signature and expiry and **skips** `aud` (a deliberately bad example) |
| Weather company API | knows nothing of our users. Accepts only the API key it gave our company |

Mina's user token carries these claims. The time now is 1000.

```json
{"iss": "https://idp.example.com", "sub": "00u1mina", "aud": "api://assistant", "scope": "assistant", "exp": 1300}
```

## Step by step

The rule: **a received token ends where it was received. To call further down, exchange it at the sign-in server for a token meant for that place, and let that token record who acts for whom.**

::: sketch
```json
{"caption": "A forwarded user token is refused by aud or slips through unseen; an exchanged one fits one service and names its actor", "kind": "frames", "width": 920, "height": 516, "frames": [{"title": "start", "add": [{"id": "a0", "type": "box", "x": 12, "y": 12, "w": 168, "h": 50, "label": "Tool", "size": 18}, {"id": "s0", "type": "text", "x": 20, "y": 80, "label": "client", "tone": "gray", "size": 18}, {"id": "a1", "type": "box", "x": 194, "y": 12, "w": 168, "h": 50, "label": "Our server", "size": 18}, {"id": "s1", "type": "text", "x": 202, "y": 80, "label": "assistant", "tone": "gray", "size": 18}, {"id": "a2", "type": "box", "x": 376, "y": 12, "w": 168, "h": 50, "label": "Sign-in server", "size": 18}, {"id": "s2", "type": "text", "x": 384, "y": 80, "label": "IdP, e.g. Okta", "tone": "gray", "size": 18}, {"id": "a3", "type": "box", "x": 558, "y": 12, "w": 168, "h": 50, "label": "Orders", "size": 18}, {"id": "s3", "type": "text", "x": 566, "y": 80, "label": "checks aud", "tone": "gray", "size": 18}, {"id": "a4", "type": "box", "x": 740, "y": 12, "w": 168, "h": 50, "label": "Reports", "size": 18}, {"id": "s4", "type": "text", "x": 748, "y": 80, "label": "skips aud", "tone": "gray", "size": 18}, {"id": "sep", "type": "line", "x": 14, "y": 280, "x2": 906, "y2": 280, "tone": "gray"}, {"id": "m0a", "type": "arrow", "x": 102, "y": 100, "x2": 272, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 82, "y": 108, "w": 209, "h": 36, "label": "Bearer user token", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "Our server: signature ✓ · exp 1300 > now 1000 ✓ · aud ✓", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "Who may use this token: our server (api://assistant)", "size": 19}, {"id": "c0", "type": "box", "x": 12, "y": 292, "w": 440, "h": 212}, {"id": "c0h", "type": "text", "x": 28, "y": 316, "label": "user token (Mina → our server)", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 352, "label": "sub = 00u1mina", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "tone": "blue", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 416, "label": "scope = assistant", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 448, "label": "exp = 1300", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (none)", "size": 19}, {"id": "c1", "type": "box", "x": 468, "y": 292, "w": 440, "h": 212}, {"id": "c1h", "type": "text", "x": 484, "y": 316, "label": "exchanged token", "tone": "gray", "size": 20}, {"id": "c1r0", "type": "text", "x": 484, "y": 352, "label": "(not yet)", "tone": "gray", "size": 19}], "note": "The tool called our server with Mina's user token. Our server checks the signature, the expiry and **that aud is itself (api://assistant)**. This token is ==meant for our server==.", "guess": {"ask": "Send this token to orders as is?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "① as is → orders", "remove": ["d2"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 636, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 322, "y": 108, "w": 277, "h": 36, "label": "Bearer user token (as is)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 636, "y": 158, "x2": 284, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 324, "y": 166, "w": 273, "h": 36, "label": "401 aud=api://assistant", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "Orders: aud = api://assistant ≠ api://orders → refused", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "tone": "red", "size": 19}], "note": "Our server forwards that token to orders **as is**. Orders sees aud `api://assistant`, decides ==it is not meant for orders==, and refuses with 401.", "guess": {"ask": "And at reports, which skips aud?", "choices": ["200", "401"], "answer": ["200"]}}, {"title": "② as is → reports", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 818, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 412, "y": 108, "w": 277, "h": 36, "label": "Bearer user token (as is)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 158, "x2": 284, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 423, "y": 166, "w": 256, "h": 36, "label": "200 (wrongly accepted)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "Reports: signature ✓ exp ✓ · aud not checked → accepted", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "Reports log: sub=00u1mina act=- (no sign of who called)", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (none)", "tone": "red", "size": 19}], "note": "Reports, which skips the aud check, ==accepts== the same token. Its log shows only `sub=00u1mina act=-`. Nothing says our server called on Mina's behalf, and the scope was **never** narrowed.", "guess": {"ask": "How do we get a token orders will accept?", "choices": ["edit the aud", "exchange it at the IdP"], "answer": ["exchange it at the IdP"]}}, {"title": "③ exchange request", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 454, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 128, "y": 108, "w": 481, "h": 36, "label": "token-exchange · subject_token=user token", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 158, "x2": 454, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 136, "y": 166, "w": 466, "h": 36, "label": "audience=api://orders · scope=orders:read", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "Sign-in server: assistant authenticated ✓ · subject_token ✓", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "Policy: assistant → api://orders may get orders:read only ✓", "size": 19}, {"id": "c0h", "type": "text", "x": 28, "y": 316, "label": "user token (Mina → our server)", "tone": "red", "size": 20}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (none)", "size": 19}], "note": "This time our server asks the sign-in server for a **token exchange**. It sends the user token as `subject_token`, the destination `api://orders` and the scope `orders:read`, and authenticates with its own client secret. The sign-in server checks ==its one policy row==.", "guess": {"ask": "Whose is the new token's sub?", "choices": ["00u1mina", "assistant"], "answer": ["00u1mina"]}}, {"title": "④ new token", "remove": ["m1a", "m1c"], "add": [{"id": "m0a", "type": "arrow", "x": 454, "y": 100, "x2": 284, "y2": 100, "tone": "blue"}, {"id": "m0c", "type": "box", "x": 207, "y": 108, "w": 324, "h": 36, "label": "access_token · Bearer · 60 s", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "sub stays Mina · new aud, scope, exp · act = assistant", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "issued_token_type = …:token-type:access_token", "size": 19}, {"id": "c0h", "type": "text", "x": 28, "y": 316, "label": "user token (Mina → our server)", "size": 20}, {"id": "c1h", "type": "text", "x": 484, "y": 316, "label": "exchanged token", "size": 20}, {"id": "c1r0", "type": "text", "x": 484, "y": 352, "label": "sub = 00u1mina", "tone": "red", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "tone": "red", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "tone": "red", "size": 19}, {"id": "c1r3", "type": "text", "x": 484, "y": 448, "label": "exp = 1060 (60 s)", "tone": "red", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "tone": "red", "size": 19}], "note": "The sign-in server issues a new token. sub is still Mina, aud is **api://orders**, the scope is just **orders:read**, and it lives 60 seconds. And ==the act claim names assistant==.", "guess": {"ask": "Will orders accept the new token?", "choices": ["accepts", "refuses"], "answer": ["accepts"]}}, {"title": "⑤ new token → orders", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 636, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 326, "y": 108, "w": 267, "h": 36, "label": "Bearer exchanged token", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 636, "y": 158, "x2": 284, "y2": 158, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 430, "y": 166, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "Orders: aud = api://orders ✓ · scope orders:read ✓", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "Orders log: sub=00u1mina act=assistant", "size": 19}, {"id": "c1r0", "type": "text", "x": 484, "y": 352, "label": "sub = 00u1mina", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "tone": "blue", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "tone": "blue", "size": 19}, {"id": "c1r3", "type": "text", "x": 484, "y": 448, "label": "exp = 1060 (60 s)", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "tone": "blue", "size": 19}], "note": "Our server calls orders with the new token. aud and scope fit, so it gets **200**. The log keeps `sub=00u1mina act=assistant`, showing ==who called on whose behalf==.", "guess": {"ask": "Ask for a payments:refund token for payments?", "choices": ["a new token", "invalid_target"], "answer": ["invalid_target"]}}, {"title": "⑥ exchange for payments", "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 100, "x2": 454, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 101, "y": 108, "w": 536, "h": 36, "label": "audience=api://payments · scope=payments:refund", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 454, "y": 158, "x2": 284, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 249, "y": 166, "w": 240, "h": 36, "label": "error: invalid_target", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 226, "label": "No policy row (assistant, api://payments) → invalid_target", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "The exchanged token at payments: 401 (aud=api://orders)", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "size": 19}], "note": "Ask for a token for payments, and the sign-in server refuses with **invalid_target**, because no policy row allows it. Present the orders token at payments and ==the aud differs, so 401==."}, {"title": "summary", "remove": ["m0a", "m0c", "m1a", "m1c"], "add": [{"id": "d1", "type": "text", "x": 24, "y": 226, "label": "As is: orders refuses, reports wrongly accepts (no trace)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 256, "label": "Exchanged: one service · narrow scope · 60 s · act logged", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 384, "label": "aud = api://assistant", "tone": "gray", "size": 19}, {"id": "c0r4", "type": "text", "x": 28, "y": 480, "label": "act = (none)", "tone": "gray", "size": 19}, {"id": "c1r1", "type": "text", "x": 484, "y": 384, "label": "aud = api://orders", "tone": "blue", "size": 19}, {"id": "c1r2", "type": "text", "x": 484, "y": 416, "label": "scope = orders:read", "tone": "blue", "size": 19}, {"id": "c1r4", "type": "text", "x": 484, "y": 480, "label": "act.sub = assistant", "tone": "blue", "size": 19}], "note": "To sum up: passed as is, a token is refused where aud is checked and accepted ==without a trace== where it is not. Exchanged, it is for that service only, narrow, short-lived, and carries an **act record**."}]}
```
:::

The five boxes on top are the cast. The card under an arrow is the message, and red marks this step's action. The two cards at the bottom show what is inside the tokens: on the left the user token Mina gave our server, on the right the new token from the exchange.

Here is the same story in code. The sign-in server is a toy that signs with a practice key, and the downstream services check signatures with the same key. A real sign-in server signs with a private key and receivers verify with the public key.

```python
import base64, hashlib, hmac, json

KEY = b"demo-idp-key"      # practice key. A real IdP signs with a private key; receivers use the public key
ISS, NOW = "https://idp.example.com", 1000

def sign(claims):                                      # the sign-in server makes a token
    body = base64.urlsafe_b64encode(json.dumps(claims, sort_keys=True).encode()).decode()
    return body + "." + hmac.new(KEY, body.encode(), "sha256").hexdigest()[:16]

def read(token):                                       # trust the contents only if the signature matches
    body, _, sig = token.partition(".")
    if not hmac.compare_digest(sig, hmac.new(KEY, body.encode(), "sha256").hexdigest()[:16]):
        return None
    return json.loads(base64.urlsafe_b64decode(body))

# the token Mina got for use at our server (assistant)
user_token = sign({"iss": ISS, "sub": "00u1mina", "aud": "api://assistant",
                   "scope": "assistant", "exp": 1300})

# ── three downstream services: two check aud, one does not ──
def service(name, check_aud=True):
    log = []
    def handle(token, need):
        c = read(token)
        if c is None or NOW >= c["exp"]:
            return "401 invalid_token"
        if check_aud and c["aud"] != "api://" + name:
            return f"401 aud={c['aud']} (not mine)"
        if check_aud and need not in c["scope"].split():
            return "403 insufficient_scope"
        log.append(f"sub={c['sub']} act={c.get('act', {}).get('sub', '-')}")
        return "200"
    handle.log = log
    return handle

orders, payments, reports = service("orders"), service("payments"), service("reports", check_aud=False)

# ── the sign-in server's token exchange (RFC 8693). A policy says who may get what for where ──
CLIENTS = {"assistant": "demo-secret"}
POLICY = {("assistant", "api://orders"): {"orders:read"}}

def token_exchange(client_id, secret, subject_token, audience, scope):
    if CLIENTS.get(client_id) != secret:
        return {"error": "invalid_client"}
    c = read(subject_token)
    if c is None or NOW >= c["exp"] or c["aud"] != "api://" + client_id:
        return {"error": "invalid_request"}            # expired, or not a token issued to the caller
    allowed = POLICY.get((client_id, audience))
    if allowed is None:
        return {"error": "invalid_target"}
    if not set(scope.split()) <= allowed:
        return {"error": "invalid_scope"}
    new = sign({"iss": ISS, "sub": c["sub"], "aud": audience, "scope": scope,
                "exp": min(c["exp"], NOW + 60), "act": {"sub": client_id}})
    return {"access_token": new, "token_type": "Bearer", "expires_in": 60,
            "issued_token_type": "urn:ietf:params:oauth:token-type:access_token"}

# ── a proxy in front of an outside company's API: strip the user token, insert our key ──
VENDOR_KEY = "vk_live_9f8e7d6c"                        # neither the tool nor the user ever sees it
AUDIT = []

def weather_vendor(headers):                           # the outside company knows only its own key
    return "200" if headers.get("X-Api-Key") == VENDOR_KEY else "401"

def proxy(headers, path):
    c = read(headers.get("Authorization", "").removeprefix("Bearer "))
    if c is None or c["aud"] != "api://assistant":
        return "401"
    out = {k: v for k, v in headers.items() if k != "Authorization"}   # strip the user token
    out["X-Api-Key"] = VENDOR_KEY                                          # insert our key
    status = weather_vendor(out)
    AUDIT.append(f"t={NOW} user={c['sub']} via=assistant GET {path} → {status}")
    return status

print("1) as is → orders:", orders(user_token, "orders:read"))
print("2) as is → reports:", reports(user_token, "reports:read"), "· log", reports.log)
r = token_exchange("assistant", "demo-secret", user_token, "api://orders", "orders:read")
c = read(r["access_token"])
print(f"3) exchange → {r['token_type']}, {r['expires_in']} s")
print(f"   new token: sub={c['sub']} aud={c['aud']} scope={c['scope']} exp={c['exp']} act={c['act']}")
print("4) new token → orders:", orders(r["access_token"], "orders:read"), "· log", orders.log)
print("5) new token → payments:", payments(r["access_token"], "payments:refund"))
print("6) exchange for payments →", token_exchange("assistant", "demo-secret", user_token, "api://payments", "payments:refund"))
other = sign({"iss": ISS, "sub": "00u1mina", "aud": "api://reports", "scope": "reports:read", "exp": 1300})
print("7) exchange someone else's token →", token_exchange("assistant", "demo-secret", other, "api://orders", "orders:read"))
print("8) proxy → weather:", proxy({"Authorization": "Bearer " + user_token}, "/forecast"))
print("   audit line:", AUDIT[0])
print("   is the key in the log?", VENDOR_KEY in AUDIT[0])
```

Output

```text
1) as is → orders: 401 aud=api://assistant (not mine)
2) as is → reports: 200 · log ['sub=00u1mina act=-']
3) exchange → Bearer, 60 s
   new token: sub=00u1mina aud=api://orders scope=orders:read exp=1060 act={'sub': 'assistant'}
4) new token → orders: 200 · log ['sub=00u1mina act=assistant']
5) new token → payments: 401 aud=api://orders (not mine)
6) exchange for payments → {'error': 'invalid_target'}
7) exchange someone else's token → {'error': 'invalid_request'}
8) proxy → weather: 200
   audit line: t=1000 user=00u1mina via=assistant GET /forecast → 200
   is the key in the log? False
```

Line by line:

- **1)** Orders refuses because of `aud`. The token came to our server, not to orders.
- **2)** Reports accepts it. But its log shows only `act=-`, so there is no trace that our server called on Mina's behalf. It looks like success, but it is an incident.
- **3)** In the exchanged token, `aud` now names orders, the scope narrows to just `orders:read`, and it lives 60 seconds. `sub` is still Mina, and the `act` claim names our server.
- **4)** Orders accepts it. Its log keeps both Mina and our server.
- **5)** Present that new token at payments and it is refused. A leak in one place is useless elsewhere.
- **6)** No exchange toward a place the policy does not list (payments). RFC 8693 §2.2.2 says the `invalid_target` error SHOULD be used here.
- **7)** No exchange of a token that was not issued to our server (the reports one). RFC 8693 says an unacceptable `subject_token` MUST get the `invalid_request` error. The check itself is this example's policy; Microsoft's OBO flow has the same rule, requiring the incoming token's `aud` to be the requesting app.
- **8)** The outside company's API knows nothing of our users. So the proxy checks the user token, **strips** it, and inserts our company's key. Who used it is kept only in the audit log, and the log holds no key (`False`).

## Why it works

1. **The `aud` check is the boundary.** RFC 9700 §2.3 says access tokens SHOULD be restricted to a specific resource server, and a resource server MUST check on every request that the token was meant for it and refuse otherwise. With that line in place, a token leaked from one service does not work at another.
2. **Forwarding as is crosses that line on purpose.** The MCP Security Best Practices document lists the risks of passthrough: it bypasses downstream controls such as rate limiting and request validation, the logs show the wrong party so incidents are hard to trace, and an attacker who breaks one service can use the token to reach other connected services. It also causes the confused deputy problem, where the downstream API trusts the token as if it came from the middle server or assumes it was already validated.
3. **Exchanging lets you change three things.** The audience (`aud`) to the new destination, the scope to only what is needed, and the lifetime to something short. RFC 8693 §5 likewise names the `scope` claim and short lifetimes as ways to limit abuse of delegated rights.
4. **The `act` claim records "who on whose behalf".** Orders learns Mina's rights from `sub` and the calling server from `act`. In calls that pass through several hops, earlier `act` claims nest inside the current one. Access decisions look only at the top-level claims and the current actor; nested earlier actors are for information only (§4.1).
5. **The policy lives in one place, the sign-in server.** The sign-in server decides who may exchange for where and what, so downstream services only need to check tokens. In Okta's On-Behalf-Of Token Exchange, an app of the API Services type authenticates with its client ID and secret and sends `subject_token`, `audience` and `scope`. The issued token's `sub` is the original user, and its `act` holds that app's client ID.
6. **The party asking for an exchange authenticates too.** RFC 8693 §2.1 leaves the client authentication method to the sign-in server but warns that omitting it lets a stolen token be turned into other tokens through the STS.

::: why
One token carries "whose", "where", "what" and "until when". Forwarded as is, it travels with the wrong "where". Exchanged, the sign-in server rewrites all four for the new destination and adds "who acts on the user's behalf".
:::

## Where it breaks

- **The trap in "service key + user number"**: our server calls with its own credential and names the user in a header. Simple, but the downstream service must take our server's word for the user. If our server is breached, it can act as any user, and the user's consent and scope can't be checked downstream.
- **Don't open the exchange policy wide.** A policy like "assistant may get anything for anywhere" makes exchange no better than passthrough. Allow destinations and scopes in pairs.
- **New tokens short, without refresh**: RFC 8693 §2.2.1 says refresh tokens are usually not issued when one temporary credential is exchanged for another. Okta's documentation also says a service app's exchange cannot request `offline_access` or OpenID Connect scopes, so no refresh token or ID token comes back.
- **Delegation chains can grow.** With A → B → C, `act` claims pile up inside `act`. Okta's documentation caps the chain at five actors.
- **If you use Microsoft OBO**: the incoming token (`assertion`) must have the requesting app as its `aud`. Tokens for another app are not to be exchanged; reject them. OBO works only for user principals; app-only tokens use the client credentials flow instead. A SPA should pass its access token to a confidential middle tier and let that do OBO.
- **Don't hand tokens obtained by the middle tier back to the client.** Microsoft's documentation warns not to send access tokens issued to the middle tier anywhere except their intended audience.
- **Pin the proxy's destinations.** A proxy that calls whatever address a request names becomes a confused deputy itself. Call only allow-listed places, and keep a separate key per destination.
- **What goes in the audit log?** The OWASP Logging Cheat Sheet says to record when, where, who, what and the result. It also says to leave out secrets such as access tokens, passwords and encryption keys, and to replace session IDs with a hash if needed. For on-behalf-of calls, record `sub` (on whose behalf), `act` (who), `aud` (where), `scope` and the result.

## Compared with

| Way | What downstream receives | Who did it | Good for |
|---|---|---|---|
| Forward as is | the user token meant for our server | only the user shows in logs | don't. It fails the `aud` check, or worse, passes |
| Service key + user number | our server's credential | whatever our server says | only when downstream fully trusts our server |
| Token exchange (RFC 8693, OBO) | a token for that service: narrow and short | both, via `sub` + `act` | services that trust the same sign-in server |
| Key-swapping proxy | our company's key | only in the proxy's audit log | outside APIs that don't know our users |

:::: compare
::: col
**Forwarding as is (passthrough)**

Like lending your ID card. The receiver can't tell it went through our server. The scope stays as wide as the original token, and the log shows only Mina. The MCP specification forbids this for MCP servers (MUST NOT).
:::
::: col
**Exchanging (token exchange)**

Like getting a fresh power of attorney. Meant only for the receiver, narrow, short-lived. Mina (`sub`) and our server (`act`) are both written down, so logs can follow it. The cost is one more trip to the sign-in server.
:::
::::

::: fold
**If you know JavaScript**

Stripping the user token and inserting a key in a proxy is short with object destructuring. The stripped `authorization` value is never sent on.

```javascript
const incoming = { authorization: "Bearer user-token", accept: "application/json" };
const { authorization, ...rest } = incoming;              // strip the user token
const outgoing = { ...rest, "x-api-key": "vk_live_9f8e7d6c" };   // insert our key
console.log(Object.keys(outgoing));
console.log(JSON.stringify(outgoing).includes("user-token"));
```

Output

```text
[ 'accept', 'x-api-key' ]
false
```
:::

## Check yourself

::: check
In line 2), reports accepted the user token. Why is that an incident, not a success? Give at least two reasons in your own words.

First, reports skipped `aud` and accepted a token meant for another service, so anyone holding that token can get into reports. Second, the log kept only `act=-`, so the fact that our server called on Mina's behalf is lost. Third, the scope was never narrowed to fit the receiver.
:::

::: check
Who are the exchanged token's `sub` and `act.sub`, and what does orders look at when deciding access?

`sub` is Mina (`00u1mina`), `act.sub` is our server (`assistant`). Orders looks at the top-level claims (`aud`, `scope`, `sub`, `exp`) and the current actor (`act`). Earlier actors nested deeper inside `act` are for information only (RFC 8693 §4.1).
:::

::: check
In line 6), the exchange for payments was blocked with `invalid_target`. What would you change to allow it, and how do you decide whether you should?

Add a row (`assistant`, `api://payments`) with the allowed scope to the sign-in server's exchange policy. Before that, ask whether our server really has to issue refunds on Mina's behalf, and whether the scope can be kept as narrow as possible. Opening the policy wide makes exchange no better than passthrough.
:::

::: check
Write it again without looking: list the fields of the exchange request our server sends to the sign-in server to get a token for orders.

`grant_type=urn:ietf:params:oauth:grant-type:token-exchange`, `subject_token` (Mina's user token), `subject_token_type=urn:ietf:params:oauth:token-type:access_token`, `audience=api://orders` (or `resource`), `scope=orders:read`, plus our server's client authentication. The response carries `access_token`, `issued_token_type`, `token_type` and the recommended `expires_in`.
:::
