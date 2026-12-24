---
{
  "title": "Access Tokens and Refresh Tokens",
  "summary": "A short-lived access token you show on every call, and a long-lived refresh token you show only to get a new one."
}
---
## Why bother?

You sign in to an app in the morning, open it again at lunch, and you are still signed in. You never sent your password again. So what goes along with each request to say "it's me"?

HTTP handles every request on its own. So each API call has to carry a pass that says "this person may do this". That raises a dilemma.

- If the pass lasts a long time, one leak lets someone pretend to be you for a long time.
- If the pass is short, the user has to type the password again every 15 minutes.

So the pass is split into **two**: a short one you show on every request, and a long one you take out only to get a new short one. This page follows how the two share the work, and what travels where when one expires or gets stolen.

## Names first

- **Access token**: a string representing an authorization issued to the client (RFC 6749 §1.4). It has a set scope and a set lifetime, and rides along on every API request.
- **Bearer token**: a token that anyone holding it can use (RFC 6750 §1.2). Whoever holds it (the bearer) is treated as the owner, so a thief can use it as is. It goes in the `Authorization: Bearer <token>` header (§2.1).
- **Refresh token**: a token used to get a new access token when the current one expires or stops working. It is sent only to the authorization server, never to the API server (RFC 6749 §1.5).
- **Authorization server**: the server that issues tokens. It also checks sign-ins, so people often call it the auth server; the picture does too. The address that hands out tokens is the **token endpoint**.
- **Resource server**: the server that looks at the token and returns data, that is, the API server.
- **Refresh token rotation**: every time a refresh token is used, a new one is issued and the old one stops working (RFC 6749 §10.4, RFC 9700 §4.14.2).
- **Reuse detection**: when a refresh token that rotation already invalidated comes back, the server assumes someone has a copy and shuts it down (RFC 9700 §4.14.2).
- **Revocation**: making the server refuse a token before it expires (RFC 7009).

Think of an amusement park. **The access token is today's wristband.** You show it at every ride, and staff only check the date. **The refresh token is the season pass.** You never take it out at the rides; you show it only at the front gate to get a new wristband. A gate that rotates passes swaps your pass for a new one each time and punches a hole in the old one. If a punched pass shows up again, someone made a copy.

## Where we start

Mina signs in with her password at 09:00. We set the access token lifetime to 15 minutes. RFC 6750 §5.3 recommends issuing bearer tokens that live one hour or less (SHOULD).

| Where | What | Value |
|---|---|---|
| Browser memory | access token | AT-1, until 09:15 |
| Browser httpOnly cookie | refresh token | RT-1 |
| Auth server records | refresh token state | RT-1: alive |
| API server | what it checks with | one signing key |

The API server has no list of tokens. It just checks the expiry and the signature written in the access token, using the key. The best-known standard format for such self-checkable tokens is JWT.

The events are fixed in advance too. Mina opens her order list at 09:05 and at 09:20. But a copy of RT-1 has leaked somehow, and an attacker tries it at 09:30.

## Step by step

There are three rules.

1. API requests carry only the access token.
2. When a 401 comes back, send the refresh token to the auth server, get a new pair, and resend the failed request **once**.
3. Once a refresh token is used, the auth server marks it "used". If a used token comes again, it revokes every refresh token from that same sign-in.

::: sketch
```json
{"caption": "An access token expires: 401 → refresh → retry, and the moment a stolen refresh token gives itself away", "kind": "frames", "width": 840, "height": 520, "frames": [{"title": "09:00 sign-in", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "now 09:00", "size": 24}, {"id": "br", "type": "box", "x": 30, "y": 58, "w": 230, "h": 302}, {"id": "brT", "type": "text", "x": 50, "y": 86, "label": "browser", "size": 22}, {"id": "memL", "type": "text", "x": 50, "y": 126, "label": "memory", "size": 18}, {"id": "ckL", "type": "text", "x": 50, "y": 214, "label": "httpOnly cookie", "size": 18}, {"id": "api", "type": "box", "x": 580, "y": 58, "w": 230, "h": 84, "label": "API server", "size": 22}, {"id": "auth", "type": "box", "x": 580, "y": 250, "w": 230, "h": 84, "label": "auth server", "size": 22}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-1 · until 09:15", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-1", "size": 18, "fill": "solid"}, {"id": "st", "type": "text", "x": 50, "y": 324, "label": "signed in", "size": 18}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: alive", "size": 18}], "note": "Mina signs in at 09:00. The auth server gives her a 15-minute access token (**AT-1**, until 09:15) and a refresh token (**RT-1**). The access token sits in page memory, the refresh token in an httpOnly cookie.", "guess": {"ask": "Which token goes along when she opens her orders at 09:05?", "choices": ["AT-1", "RT-1", "both"], "answer": ["AT-1"]}}, {"title": "09:05 order list", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "now 09:05", "size": 24, "tone": "red"}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-1", "size": 18, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "200 orders", "size": 18, "tone": "blue"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-1: before 09:15 → OK", "size": 18, "tone": "blue"}], "note": "The request goes to the API server with an `Authorization: Bearer AT-1` header. The API server checks the signature with its key, and since now (09:05) is before the expiry (09:15), it answers ==200==. It never asks the auth server.", "guess": {"ask": "What comes back if she sends the same request at 09:20?", "choices": ["200", "401", "403"], "answer": ["401"]}}, {"title": "09:20 expired", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "now 09:20", "size": 24, "tone": "red"}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-1 · expired", "size": 18, "tone": "gray", "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "401 invalid_token", "size": 18, "tone": "red"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-1: past 09:15 → no", "size": 18, "tone": "red"}], "note": "09:15 has passed. The API server refuses with a **401** and `error=\"invalid_token\"` (RFC 6750 §3). The browser does not show a sign-in screen yet.", "guess": {"ask": "Where does the refresh token go now?", "choices": ["API server", "auth server"], "answer": ["auth server"]}}, {"title": "09:20 new tokens", "remove": ["q1", "a1", "apiC"], "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "now 09:20", "size": 24}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-2 · until 09:35", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-2", "size": 18, "tone": "red", "fill": "solid"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: used", "size": 18, "tone": "red"}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: alive", "size": 18, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 264, "y": 278, "x2": 576, "y2": 278, "label": "POST /token · RT-1", "size": 18, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 576, "y": 318, "x2": 264, "y2": 318, "label": "AT-2 + RT-2", "size": 18, "tone": "blue"}], "note": "The browser sends the refresh token (**RT-1**) from its cookie to the auth server's token endpoint (`grant_type=refresh_token`). The server returns a new access token (**AT-2**, until 09:35) and a new refresh token (**RT-2**), and marks RT-1 ==used==. That is refresh token rotation.", "guess": {"ask": "With new tokens in hand, what does the browser do next?", "choices": ["resend the failed call", "show sign-in screen"], "answer": ["resend the failed call"]}}, {"title": "09:20 retry", "remove": ["q2", "a2"], "add": [{"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-2", "size": 18, "fill": "solid"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: used", "size": 18}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: alive", "size": 18}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-2", "size": 18, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "200 orders", "size": 18, "tone": "blue"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-2: before 09:35 → OK", "size": 18, "tone": "blue"}], "note": "The failed request goes out again with the new access token (**AT-2**), ==exactly once==. This time it gets a 200. Mina notices nothing.", "guess": {"ask": "At 09:30 the attacker sends the RT-1 copy. What happens?", "choices": ["gets new tokens", "gets refused"], "answer": ["gets refused"]}}, {"title": "09:30 stolen RT-1", "remove": ["q1", "a1", "apiC"], "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "now 09:30", "size": 24, "tone": "red"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: again → revoked", "size": 18, "tone": "red"}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: revoked", "size": 18, "tone": "red"}, {"id": "thief", "type": "box", "x": 30, "y": 410, "w": 230, "h": 56, "label": "attacker (RT-1 copy)", "size": 18, "tone": "red"}, {"id": "q3", "type": "arrow", "x": 264, "y": 438, "x2": 576, "y2": 334, "tone": "red"}, {"id": "q3L", "type": "text", "x": 300, "y": 474, "label": "POST /token · RT-1", "size": 18, "tone": "red"}, {"id": "t3", "type": "text", "x": 48, "y": 490, "label": "← 400 invalid_grant", "size": 18, "tone": "red"}], "note": "The refresh token (**RT-1**) was already used at 09:20. When the same refresh token arrives twice, one of them is a copy. The server cannot tell which, so it revokes ==the live RT-2 as well== and refuses with `400 invalid_grant` (RFC 9700 §4.14.2). The browser does not know this yet.", "guess": {"ask": "At 09:32 Mina calls with AT-2. What comes back?", "choices": ["200", "401"], "answer": ["200"]}}, {"title": "09:32 still passes", "remove": ["q3", "q3L", "t3"], "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "now 09:32", "size": 24, "tone": "red"}, {"id": "r1", "type": "text", "x": 580, "y": 360, "label": "RT-1: revoked", "size": 18}, {"id": "r2", "type": "text", "x": 580, "y": 392, "label": "RT-2: revoked", "size": 18}, {"id": "thief", "type": "box", "x": 30, "y": 410, "w": 230, "h": 56, "label": "attacker (RT-1 copy)", "size": 18, "tone": "gray"}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-2", "size": 18, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "200 orders", "size": 18, "tone": "blue"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-2: before 09:35 → OK", "size": 18, "tone": "blue"}], "note": "The refresh token is revoked, but the access token (**AT-2**) ==still passes until 09:35==. The API server looks only at the signature and the expiry, never at the auth server's records. That is why access tokens are kept short.", "guess": {"ask": "She calls again at 09:40. How does it end?", "choices": ["gets new tokens", "must sign in again"], "answer": ["must sign in again"]}}, {"title": "09:40 sign in again", "add": [{"id": "clock", "type": "text", "x": 30, "y": 30, "label": "now 09:40", "size": 24, "tone": "red"}, {"id": "at", "type": "box", "x": 40, "y": 144, "w": 210, "h": 48, "label": "AT-2 · expired", "size": 18, "tone": "gray", "fill": "solid"}, {"id": "rt", "type": "box", "x": 40, "y": 232, "w": 210, "h": 48, "label": "RT-2 · revoked", "size": 18, "tone": "gray", "fill": "solid"}, {"id": "st", "type": "text", "x": 50, "y": 324, "label": "must sign in again", "size": 18, "tone": "red"}, {"id": "q1", "type": "arrow", "x": 264, "y": 88, "x2": 576, "y2": 88, "label": "GET /orders · Bearer AT-2", "size": 18}, {"id": "a1", "type": "arrow", "x": 576, "y": 128, "x2": 264, "y2": 128, "label": "401 invalid_token", "size": 18, "tone": "red"}, {"id": "apiC", "type": "text", "x": 580, "y": 170, "label": "AT-2: past 09:35 → no", "size": 18, "tone": "red"}, {"id": "q2", "type": "arrow", "x": 264, "y": 278, "x2": 576, "y2": 278, "label": "POST /token · RT-2", "size": 18, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 576, "y": 318, "x2": 264, "y2": 318, "label": "400 invalid_grant", "size": 18, "tone": "red"}], "note": "The access token (AT-2) has expired, so a **401** comes back, and the revoked refresh token (RT-2) only earns `400 invalid_grant`. Mina must ==sign in with her password again==. Annoying, but the attacker's copy of RT-1 is now useless too."}]}
```
:::

The browser is on the left, the API server top right, the auth server bottom right. Red arrows are the request happening now, blue text means it passed, and gray cards are tokens that no longer work. The lines under the auth server are its refresh token records.

Here is the same story in code. The access token is shaped `name.user.expiry.signature`, so the API server can check it with just the key. Times are minutes since midnight, printed as 09:05 and so on.

```python
import hashlib, hmac

KEY = hashlib.sha256(b"demo-secret-do-not-use").digest()  # practice key known only to the auth server and the API
ACCESS_LIFE = 15                                         # access token lifetime (minutes)

def hhmm(t):                                              # minutes → "09:05"
    return f"{t // 60:02d}:{t % 60:02d}"

# ── auth server: keeps a record for every refresh token ──
refresh_db = {}                       # "RT-1" → {"user", "login", "state"}
serial = {"AT": 0, "RT": 0}

def issue(user, login, now):
    serial["AT"] += 1
    serial["RT"] += 1
    body = f"AT-{serial['AT']}.{user}.{now + ACCESS_LIFE}"           # name.user.expiry
    sig = hmac.new(KEY, body.encode(), hashlib.sha256).hexdigest()[:16]
    rt = f"RT-{serial['RT']}"
    refresh_db[rt] = {"user": user, "login": login, "state": "alive"}
    return body + "." + sig, rt

def refresh(rt, now):                                     # POST /token (grant_type=refresh_token)
    rec = refresh_db.get(rt)
    if rec is None or rec["state"] == "revoked":
        return "400 invalid_grant", None
    if rec["state"] == "used":                            # a used token came back → likely stolen
        for r in refresh_db.values():
            if r["login"] == rec["login"]:
                r["state"] = "revoked"
        return "400 invalid_grant (reuse → whole login revoked)", None
    rec["state"] = "used"                                 # rotation: one use only
    return "200", issue(rec["user"], rec["login"], now)

# ── API server: checks only the signature and the expiry, with the key ──
def get_orders(authorization, now):
    name, user, exp, sig = authorization.removeprefix("Bearer ").split(".")
    good = hmac.new(KEY, f"{name}.{user}.{exp}".encode(), hashlib.sha256).hexdigest()[:16]
    if not hmac.compare_digest(sig, good):
        return "401 invalid_token"
    if now >= int(exp):
        return "401 invalid_token (expired)"
    return "200"

# ── browser: on a 401, get new tokens once and resend once ──
class Browser:
    def __init__(self, user, now):
        self.access, self.cookie = issue(user, "login#1", now)   # access in memory, refresh in a cookie

    def call(self, now):
        at = self.access.split(".")[0]
        result = get_orders("Bearer " + self.access, now)
        print(f"{hhmm(now)} GET /orders  {at} → {result}")
        if not result.startswith("401"):
            return
        status, tokens = refresh(self.cookie, now)
        print(f"{hhmm(now)} POST /token  {self.cookie} → {status}")
        if tokens is None:
            print(f"{hhmm(now)} go to the sign-in screen")
            return
        self.access, self.cookie = tokens
        at = self.access.split(".")[0]
        print(f"{hhmm(now)} GET /orders  {at} → {get_orders('Bearer ' + self.access, now)} (retry)")

start = 9 * 60
me = Browser("mina", start)            # 09:00 sign-in → AT-1 (until 09:15), RT-1
stolen = me.cookie                     # somehow a copy of RT-1 leaked
me.call(start + 5)
me.call(start + 20)
print(f"{hhmm(start + 30)} attacker POST /token  {stolen} → {refresh(stolen, start + 30)[0]}")
me.call(start + 32)
me.call(start + 40)
print({rt: rec["state"] for rt, rec in refresh_db.items()})
```

Output

```text
09:05 GET /orders  AT-1 → 200
09:20 GET /orders  AT-1 → 401 invalid_token (expired)
09:20 POST /token  RT-1 → 200
09:20 GET /orders  AT-2 → 200 (retry)
09:30 attacker POST /token  RT-1 → 400 invalid_grant (reuse → whole login revoked)
09:32 GET /orders  AT-2 → 200
09:40 GET /orders  AT-2 → 401 invalid_token (expired)
09:40 POST /token  RT-2 → 400 invalid_grant
09:40 go to the sign-in screen
{'RT-1': 'revoked', 'RT-2': 'revoked'}
```

Look at the 09:32 line. The refresh token (RT-2) is already revoked, yet the access token (AT-2) still gets a 200. The API server never looks at the auth server's records. Real servers answer in the same shape: an expired access token gets a 401 with a `WWW-Authenticate: Bearer error="invalid_token"` header (RFC 6750 §3), and an unusable refresh token gets the error code `invalid_grant` (RFC 6749 §5.2).

## Why it works

1. A bearer token's holder is its owner. Unless the server checks something extra, the only thing that stops a leaked token is its expiry.
2. The access token rides on every request, through many servers, logs and memory. It has the most chances to leak, so it gets the shortest life.
3. If it were only short, you would sign in every 15 minutes. So a second token does just one job: getting new access tokens. RFC 9700 §4.14 likewise says refresh tokens are what let the server issue short-lived access tokens.
4. The refresh token goes to one place only, the auth server (RFC 6749 §1.5). The server compares it with its own records on every use, so revoking it takes effect at once.
5. A client with nowhere to hide a secret, like a browser app, is called a public client. RFC 9700 §2.2.2 says a public client's refresh tokens MUST be bound to the sender (sender-constrained) or use rotation.
6. Rotation creates a moment where theft shows. If the same refresh token arrives twice, one of the two is a copy. The server cannot tell which one is real, so it revokes the live refresh token. The real user has to sign in again, but the attack stops too (RFC 9700 §4.14.2).

::: why
The short token is shown often but soon becomes useless; the long token lasts but is shown in one place only and checked on every use. The side with many chances to leak is kept short, and the long-lived side is shown rarely.
:::

## Where it breaks

**Where to keep them?** A browser has three main places for a token.

| Storage | Can page scripts read it? | Sent automatically? | Main risk |
|---|---|---|---|
| localStorage | yes, always | no | one XSS leaks it all |
| memory (a variable) | while the page is open | no | gone on reload |
| httpOnly · Secure · SameSite cookie | no | yes | CSRF must be blocked separately |

The OWASP HTML5 Security Cheat Sheet warns that anything in localStorage is always readable by scripts, so a single XSS can steal all of it. The OWASP Session Management Cheat Sheet says not to keep auth tokens, JWTs or refresh tokens in localStorage or sessionStorage, and to use `HttpOnly; Secure; SameSite=Strict` cookies or a Backend-for-Frontend (BFF) setup instead. Scripts cannot read such a cookie, but the browser sends it automatically. So you must also block CSRF, where another site makes your browser send a request with your cookie; RFC 6750 §5.3 likewise says that if you keep bearer tokens in cookies you MUST guard against CSRF. And httpOnly is not magic: during an XSS, the attacker's script cannot read the value but can still send requests from that page. The example above keeps the access token in memory and the refresh token in an httpOnly cookie. The full trade-offs are on the "Cookies, Sessions and Browser Storage" and "XSS, CSRF and the Same-Origin Policy" pages.

**Sign-out and revocation**

- Signing out is three things: ask the auth server to revoke the refresh token (the RFC 7009 revocation endpoint, `token=…&token_type_hint=refresh_token`), delete the cookie, and drop the access token from memory.
- A revocation request returns 200 even for a token that is already invalid (RFC 7009 §2.2), because the goal is already met.
- RFC 7009 §2.1 says that when a refresh token is revoked, a server that supports access token revocation SHOULD also invalidate access tokens from the same grant. But if the API server checks tokens by itself, as above, it never hears about it. Stopping them at once needs extra, non-standard checking (§3); the alternative is a short lifetime. The 09:32 line is exactly that.
- RFC 9700 §4.14.2 says refresh tokens SHOULD expire after the client has been inactive for some time, and MAY be revoked on security events such as a password change or sign-out.

**Other traps**

- If the resent request still gets a 401 with the new token, do not try again; send the user to sign in. Otherwise you loop forever.
- A 403 (`insufficient_scope`) means the token is fine but lacks permission (RFC 6750 §3.1). A new token carries the same permission, so do not refresh.
- When several requests get a 401 at the same time, each one refreshing on its own causes trouble. Because of rotation, the refresh token the second one sends is already "used", so you flag yourself as the thief. Share a single refresh (see the folded box below).
- Never put tokens in a URL. They end up in browser history and server logs (RFC 6750 §5.3).
- Always send tokens over HTTPS (TLS) only (RFC 6750 §5.3).

## Compared with

:::: compare
::: col
**One session cookie**

The server keeps a "session ID → user" table and looks it up on every request. Delete the row and the user is signed out at once. But if there are several servers, they all have to share that table.
:::
::: col
**Access token + refresh token**

The API server checks only the signature and the expiry, with no table. In exchange it cannot stop a token before it expires, so the lifetime is kept short. What can be stopped at once is the refresh token, which the auth server records.
:::
::::

In the amusement park, a session is the guest list: staff look you up at every ride. A token is the wristband: staff check only the band, and the list sits at the front gate. How you get the very first pair, and the ID token that says who signed in, are on the "OAuth 2.0 and OpenID Connect" page.

::: fold
**If you know JavaScript**

People often wrap `fetch` so that a 401 triggers a refresh and a resend. The 401s that arrive together must all wait for **the same single refresh**. Below, a fake server compares the two ways. Refreshing separately makes the second request send the already-used refresh token (RT-1), and reuse detection revokes everything, the live token included.

```javascript
// Fake auth server: a refresh token works once. If a used one comes back, the live one is revoked too.
function makeServer() {
  let n = 1, live = "RT-1", current = null;      // AT-1 has already expired, so current is empty
  const used = new Set();
  return {
    async token(rt) {                                   // POST /token
      await null;                                       // one tick, standing in for the network
      if (used.has(rt)) { live = null; return { status: 400 }; }
      if (rt !== live) return { status: 400 };
      used.add(rt); n += 1; live = `RT-${n}`; current = `AT-${n}`;
      return { status: 200, access: `AT-${n}`, refresh: live };
    },
    async api(access) { await null; return access === current ? 200 : 401; },
    live: () => live ?? "none",
  };
}

async function run(shareRefresh) {
  const server = makeServer();
  let access = "AT-1", refresh = "RT-1", pending = null;
  const getNew = async () => {
    const r = await server.token(refresh);
    if (r.status !== 200) return null;
    access = r.access; refresh = r.refresh;
    return access;
  };
  const refreshOnce = () => (pending ??= getNew().finally(() => { pending = null; }));

  async function call(path) {
    if ((await server.api(access)) !== 401) return `${path} 200`;
    const got = await (shareRefresh ? refreshOnce() : getNew());
    return got ? `${path} retried with ${got} → ${await server.api(access)}` : `${path} 400 → sign in again`;
  }
  const done = await Promise.all([call("/orders"), call("/profile")]);
  return [...done, `live refresh token: ${server.live()}`];
}

console.log("separate:", (await run(false)).join(" · "));
console.log("shared:  ", (await run(true)).join(" · "));
```

Output

```text
separate: /orders retried with AT-2 → 200 · /profile 400 → sign in again · live refresh token: none
shared:   /orders retried with AT-2 → 200 · /profile retried with AT-2 → 200 · live refresh token: RT-2
```

`pending ??= …` is the key line. If a refresh is already running, it hands back that same `Promise` instead of starting a new one.
:::

## Check yourself

::: check
What gets easier, and what gets riskier, if the access token lives one day instead of 15 minutes? Explain it in your own words.

There are fewer 401s and refreshes, which is easier for everyone. But a leaked access token can then be used for a whole day with no way to stop it, because the API server never looks at the auth server's records. As the 09:32 line shows, revoking the refresh token does not stop the access token before it expires.
:::

::: check
What happens at 09:20 if the attacker used the refresh token (RT-1) first, at 09:10, before Mina? Guess first, then open the answer.

At 09:10 the attacker gets AT-2 (until 09:25) and RT-2. At 09:20 Mina's AT-1 has expired, so she sends RT-1; it is already "used", reuse is detected, and RT-2 is revoked too. Mina has to sign in again, and the attacker can use AT-2 only until 09:25. The server stops the attack without knowing who came first.
:::

::: check
Rebuild it without looking: with no attacker, Mina signs in at 09:00 and opens her orders at 09:20 and 09:50. Write down what travels where, in order.

09:20: AT-1 → 401 → send RT-1, get AT-2 (until 09:35) and RT-2 → retry with AT-2 → 200. 09:50: AT-2 → 401 → send RT-2, get AT-3 (until 10:05) and RT-3 → retry with AT-3 → 200. The auth server's records end with RT-1 and RT-2 "used" and RT-3 "alive".
:::
