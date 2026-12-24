---
{
  "title": "OAuth 2.0 and OpenID Connect",
  "summary": "OAuth lends an app a token with a set scope instead of your password; OpenID Connect adds \"who you are\" on top."
}
---
## Why bother?

A photo-printing app offers to fetch your photos from Google Photos and print them. Does it need your Google password for that?

Handing over the password causes a pile of problems. These are the ones the OAuth spec lists (RFC 6749 §1):

- The app has to store your password. If the app is breached, your password goes with it.
- The app only needs photos, but with your password it could read mail, pay, even delete your account.
- To cut off just this one app you'd have to change your password, which cuts off every other app too.

OAuth 2.0 solves this by **making a separate key, limited in scope and time, instead of sharing the password**. But that key only says "may read photos"; it doesn't say "this person is so-and-so". OpenID Connect adds that piece, which is what a "Sign in with Google" button needs.

## Names first

- **OAuth 2.0 (RFC 6749)**: a framework for handing access to your resources over to another app. In English that's *delegated authorization*. It is not a login standard.
- **The four roles**: OAuth splits the cast into four (§1.1).
  - **Resource owner**: whoever can grant access. When it's a person, that's **me**.
  - **Client**: the **app** that makes requests on my behalf, with my permission.
  - **Authorization server**: the server that checks who I am, gets my permission, and gives the app a token. Example: **Google's sign-in server**.
  - **Resource server**: the server holding the protected things, like photos. Example: **the Google API**.
- **Access token**: a string that stands for access with a set scope and duration (§1.4).
- **Scope and consent**: the scope is the list of permissions the app wants, separated by spaces (§3.3). Consent is me looking at that list and saying yes.
- **Authorization code**: a short-lived, one-time voucher that can be swapped for an access token. The spec recommends a lifetime of at most 10 minutes (§4.1.2).
- **Redirect URI (redirect_uri)**: the app's address that the authorization server sends the browser back to when it's done.
- **The state value**: a hard-to-guess value the app makes. It goes out with the request and comes back unchanged, so the app can check "this is a request I started".
- **PKCE (Proof Key for Code Exchange, said "pixy", RFC 7636)**: the app makes a secret (**code_verifier**, or just verifier) and sends only its hash (**code_challenge**) up front. To swap the code for a token, it must show the original.
- **OpenID Connect (OIDC)**: an identity layer on top of OAuth 2.0. It lets the app confirm who signed in.
- **ID token**: a JWT the authorization server writes about the signed-in user. A JWT is a JSON document format that can be signed.

As an analogy, OAuth is a **valet key**. Instead of giving the parking attendant your whole key ring with the house key on it (your password), you hand over a key that starts the car but won't open the trunk (an access token). One difference: in OAuth you don't cut the key yourself. The authorization server, like a locksmith, makes it with your permission and hands it to the app.

## Where we start

A photo-printing app wants to read my photos. Google is the example, but every address and value below is made up on `example.com`.

| Who | Holds at the start |
|---|---|
| me (resource owner) | my Google password (only I know it), a browser |
| app (client) | the name `photo-print-app`, its registered return address `https://app.example.com/callback` |
| Google sign-in server (authorization server) | my account, the list of registered apps |
| Google API (resource server) | my photos, a way to check tokens |

The app wants the scope `openid photos.read`. `photos.read` is a made-up "read photos" scope, and `openid` says "I'm using OpenID Connect" (OIDC §3.1.2.1). Before it starts, the app makes one state value and one verifier and writes them into my browser session.

## Step by step

One rule. **The app never receives the password. It sends the browser to the sign-in server, the browser comes back carrying a one-time code, and the app swaps that code for a token behind the scenes.** This is the authorization code flow (RFC 6749 §4.1).

::: sketch
```json
{"caption": "OAuth code flow + PKCE + OpenID Connect: only the sign-in server sees the password; the app swaps a code for tokens", "kind": "frames", "width": 800, "height": 660, "frames": [{"title": "start", "add": [{"id": "h0", "type": "box", "x": 5, "y": 18, "w": 180, "h": 46, "label": "me", "size": 19, "fill": "solid"}, {"id": "u0", "type": "text", "x": 24, "y": 86, "label": "resource owner", "tone": "mute", "size": 18}, {"id": "h1", "type": "box", "x": 210, "y": 18, "w": 180, "h": 46, "label": "app", "size": 19, "fill": "solid"}, {"id": "u1", "type": "text", "x": 270, "y": 86, "label": "client", "tone": "mute", "size": 18}, {"id": "h2", "type": "box", "x": 415, "y": 18, "w": 180, "h": 46, "label": "Google sign-in", "size": 19, "fill": "solid"}, {"id": "u2", "type": "text", "x": 404, "y": 86, "label": "authorization server", "tone": "mute", "size": 18}, {"id": "h3", "type": "box", "x": 615, "y": 18, "w": 180, "h": 46, "label": "Google API", "size": 19, "fill": "solid"}, {"id": "u3", "type": "text", "x": 629, "y": 86, "label": "resource server", "tone": "mute", "size": 18}, {"id": "sep", "type": "line", "x": 20, "y": 488, "x2": 780, "y2": 488, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 520, "label": "app wrote down: state = af0ifjsldkj · verifier (secret)", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "app holds: nothing", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "sign-in server wrote down: nothing", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "my password was seen by: nobody yet", "size": 18}], "note": "A photo-printing app wants to read my photos. It doesn't ask for my password. First it makes two hard-to-guess values and writes them down: a ==state value== to check when I come back, and a ==verifier value== to show at the very end.", "guess": {"ask": "Where does the app send me first?", "choices": ["Google sign-in server", "Google API", "the app's password box"], "answer": ["Google sign-in server"]}}, {"title": "① off to sign-in", "add": [{"id": "m0", "type": "arrow", "x": 294, "y": 140, "x2": 101, "y2": 140, "label": "302: go to the sign-in server", "size": 18, "tone": "red"}], "note": "The app answers the browser with a **302 redirect**, meaning \"go to the sign-in server\". The address carries the app's name (client_id), where to come back (redirect_uri), what it wants (scope), the state value and the challenge value."}, {"title": "② authorization request", "add": [{"id": "m0", "type": "arrow", "x": 294, "y": 140, "x2": 101, "y2": 140, "label": "302: go to the sign-in server", "size": 18}, {"id": "m1", "type": "arrow", "x": 101, "y": 180, "x2": 499, "y2": 180, "label": "GET /authorize ?client_id·scope·state·challenge", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "sign-in server wrote down: challenge = E9Mel…", "tone": "red", "size": 18}], "note": "The browser follows that address to the sign-in server. The server writes down the challenge (**E9Mel…**). It's the SHA-256 hash of the verifier, so seeing it doesn't reveal the verifier.", "guess": {"ask": "Who do I type my password to?", "choices": ["the app", "Google sign-in server", "Google API"], "answer": ["Google sign-in server"]}}, {"title": "③ sign in and consent", "add": [{"id": "m1", "type": "arrow", "x": 101, "y": 180, "x2": 499, "y2": 180, "label": "GET /authorize ?client_id·scope·state·challenge", "size": 18}, {"id": "m2", "type": "arrow", "x": 101, "y": 220, "x2": 499, "y2": 220, "label": "type password + press 'Allow'", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "sign-in server wrote down: challenge = E9Mel…", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "my password was seen by: the Google sign-in server only", "tone": "red", "size": 18}], "note": "The sign-in page is ==Google's own page==. I type my password to Google only, then press **Allow** on a consent screen that says \"Photo-print app wants to see your photos (read only)\".", "guess": {"ask": "What does the sign-in server attach when it sends me back?", "choices": ["an access token", "a one-time code", "my password"], "answer": ["a one-time code"]}}, {"title": "④ back with a code", "add": [{"id": "m2", "type": "arrow", "x": 101, "y": 220, "x2": 499, "y2": 220, "label": "type password + press 'Allow'", "size": 18}, {"id": "m3", "type": "arrow", "x": 499, "y": 260, "x2": 101, "y2": 260, "label": "302 → /callback?code=c1&state=af0ifjsldkj", "size": 18, "tone": "red"}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "sign-in server wrote down: code c1 ↔ challenge E9Mel…", "tone": "red", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "my password was seen by: the Google sign-in server only", "size": 18}], "note": "The sign-in server sends me back to the app's return address. Attached are a short-lived, one-time **code (c1)** and the state value exactly as the app sent it. No token travels in the address."}, {"title": "⑤ arrives at the app", "add": [{"id": "m3", "type": "arrow", "x": 499, "y": 260, "x2": 101, "y2": 260, "label": "302 → /callback?code=c1&state=af0ifjsldkj", "size": 18}, {"id": "m4", "type": "arrow", "x": 101, "y": 300, "x2": 294, "y2": 300, "label": "GET /callback?code=c1&state=…", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 520, "label": "app wrote down: state = af0ifjsldkj · verifier (secret)", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "app holds: code c1 (useless on its own)", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "sign-in server wrote down: code c1 ↔ challenge E9Mel…", "size": 18}], "note": "The browser opens the app's /callback address. The app first checks that **state matches what it wrote down**. Only then is it \"a sign-in I started\". Now the app holds the code.", "guess": {"ask": "What secret does the app show when it swaps the code?", "choices": ["the state value", "the verifier", "my password"], "answer": ["the verifier"]}}, {"title": "⑥ code → token exchange", "add": [{"id": "m4", "type": "arrow", "x": 101, "y": 300, "x2": 294, "y2": 300, "label": "GET /callback?code=c1&state=…", "size": 18}, {"id": "m5", "type": "arrow", "x": 306, "y": 340, "x2": 499, "y2": 340, "label": "POST /token  code=c1 + verifier", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "app holds: code c1 (useless on its own)", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "sign-in server wrote down: code c1 used (deleted)", "tone": "red", "size": 18}], "note": "The app calls the sign-in server's token endpoint directly, not through the browser. Along with the code it shows the **verifier**. The server hashes the verifier, compares it with the stored challenge, and deletes the used code."}, {"title": "⑦ tokens arrive", "add": [{"id": "m5", "type": "arrow", "x": 306, "y": 340, "x2": 499, "y2": 340, "label": "POST /token  code=c1 + verifier", "size": 18}, {"id": "m6", "type": "arrow", "x": 499, "y": 380, "x2": 306, "y2": 380, "label": "access token + ID token", "size": 18, "tone": "red"}, {"id": "s0", "type": "text", "x": 40, "y": 520, "label": "app wrote down: state = af0ifjsldkj · verifier (secret)", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "app holds: access token (read photos) + ID token (who)", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 592, "label": "sign-in server wrote down: code c1 used (deleted)", "size": 18}], "note": "The sign-in server hands over an **access token**. Because the scope list had openid, an **ID token** comes too. The access token says \"may read photos\"; the ID token says \"who this person is\".", "guess": {"ask": "What does the app show to get the photos?", "choices": ["the ID token", "the access token"], "answer": ["the access token"]}}, {"title": "⑧ API call", "add": [{"id": "m6", "type": "arrow", "x": 499, "y": 380, "x2": 306, "y2": 380, "label": "access token + ID token", "size": 18}, {"id": "m7", "type": "arrow", "x": 306, "y": 420, "x2": 699, "y2": 420, "label": "GET /photos  Authorization: Bearer <access token>", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "app holds: access token (read photos) + ID token (who)", "size": 18}], "note": "The app asks the Google API for photos and puts the access token in the **Authorization: Bearer** header. The API checks that the token is alive and that its scope is reading photos."}, {"title": "⑨ photos arrive", "add": [{"id": "m7", "type": "arrow", "x": 306, "y": 420, "x2": 699, "y2": 420, "label": "GET /photos  Authorization: Bearer <access token>", "size": 18}, {"id": "m8", "type": "arrow", "x": 699, "y": 460, "x2": 306, "y2": 460, "label": "200 list of photos (read only)", "size": 18, "tone": "red"}, {"id": "s1", "type": "text", "x": 40, "y": 556, "label": "app holds: the list of photos", "tone": "red", "size": 18}, {"id": "s3", "type": "text", "x": 40, "y": 628, "label": "my password was seen by: the Google sign-in server only", "tone": "blue", "size": 18}], "note": "The photos arrive. All along, ==only the Google sign-in server saw the password==, and the app got a token that can only read photos. Later I can take back this permission from this one app."}]}
```
:::

The four boxes on top are the four roles, with their official names in small print underneath. Each arrow is one message, and later messages sit lower. The red arrow is the message happening now. The four lines under the rule show who holds what at this moment.

Let's build the address the app makes in ① and ② in Python. `urlencode` turns a dictionary into `name=value&name=value` and replaces characters that can't go in an address with codes like `%3A`. The verifier is the example from RFC 7636 Appendix B.

```python
import base64, hashlib
from urllib.parse import urlencode

# Fixed example values. Real ones are made fresh for every sign-in with the secrets module.
verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"   # the example from RFC 7636 Appendix B
state = "af0ifjsldkj"

digest = hashlib.sha256(verifier.encode("ascii")).digest()               # 32-byte SHA-256 hash
challenge = base64.urlsafe_b64encode(digest).rstrip(b"=").decode("ascii")  # as URL-safe characters

params = {
    "response_type": "code",
    "client_id": "photo-print-app",
    "redirect_uri": "https://app.example.com/callback",
    "scope": "openid photos.read",
    "state": state,
    "code_challenge": challenge,
    "code_challenge_method": "S256",
}
url = "https://login.example.com/authorize?" + urlencode(params)
print(url.replace("&", "\n  &"))
print("verifier length:", len(verifier), "· challenge length:", len(challenge))
```

Output

```text
https://login.example.com/authorize?response_type=code
  &client_id=photo-print-app
  &redirect_uri=https%3A%2F%2Fapp.example.com%2Fcallback
  &scope=openid+photos.read
  &state=af0ifjsldkj
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
  &code_challenge_method=S256
verifier length: 43 · challenge length: 43
```

The challenge (`E9Mel…-cM`) matches the value printed in RFC 7636 Appendix B, character for character. This method is called S256: hash the verifier with SHA-256, turn the bytes into URL-safe base64url characters, and drop the trailing `=`. A verifier must be 43 to 128 characters long (RFC 7636 §4.1). A 32-byte hash in base64url is 43 characters, so the challenge is 43 too. The space in the scope became `+` in the address.

Now let's imitate the checks the sign-in server and the app make in ④ to ⑥: one normal flow and three cases that must be stopped.

```python
import base64, hashlib

def s256(verifier):
    digest = hashlib.sha256(verifier.encode("ascii")).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode("ascii")

APP, CALLBACK = "photo-print-app", "https://app.example.com/callback"

# ── authorization server (the sign-in server) ──
codes = {}   # code → what was written down when it was issued

def authorize(user, challenge, n):
    code = f"code-{n}"                    # really an unguessable random value that lives minutes
    codes[code] = {"user": user, "client_id": APP, "redirect_uri": CALLBACK, "challenge": challenge}
    return code

def token_endpoint(code, client_id, redirect_uri, verifier):
    saved = codes.pop(code, None)         # taking it out deletes it: a code is used once
    if saved is None:
        return "invalid_grant: unknown or already used code"
    if (client_id, redirect_uri) != (saved["client_id"], saved["redirect_uri"]):
        return "invalid_grant: different app or address"
    if s256(verifier) != saved["challenge"]:
        return "invalid_grant: verifier does not match"
    return f"access_token issued for {saved['user']} (read photos)"

# ── app (client): values written into my browser session when sign-in started ──
session = {"state": "af0ifjsldkj", "verifier": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"}

def callback(state, code):                # the address the sign-in server sent me back to
    if state != session["state"]:
        return "rejected: state differs (not a sign-in I started)"
    return token_endpoint(code, APP, CALLBACK, session["verifier"])

code1 = authorize("me", s256(session["verifier"]), 1)
print("1) normal flow        →", callback("af0ifjsldkj", code1))
print("2) same code again    →", callback("af0ifjsldkj", code1))
evil = authorize("attacker", s256("attacker-verifier-0000000000000000000000000"), 2)
print("3) someone's address  →", callback("evil-state", evil))
code3 = authorize("me", s256(session["verifier"]), 3)
print("4) stolen code        →", token_endpoint(code3, APP, CALLBACK, "attacker-guess-00000000000000000000000000"))
```

Output

```text
1) normal flow        → access_token issued for me (read photos)
2) same code again    → invalid_grant: unknown or already used code
3) someone's address  → rejected: state differs (not a sign-in I started)
4) stolen code        → invalid_grant: verifier does not match
```

Case 2 is the rule that a code is used only once (RFC 6749 §4.1.2). In case 3 an attacker got my browser to open the return address with the attacker's own code; the attacker doesn't know my state value, so it's stopped. In case 4 someone who stole a code on the way tries to get a token directly; without the verifier it's stopped. `invalid_grant` is the error name the spec defines (RFC 7636 §4.6).

## Why it works

1. **The password goes only to the sign-in server.** The app gets a separately made token instead. So a breached app doesn't leak the password, the permission is only as wide as I allowed, and I can cut off this one app alone (RFC 6749 §1).
2. **Only a code travels in the address; the token comes behind the scenes.** Browser addresses easily show up in history or to other apps on the same device. So the address carries only a short-lived one-time code, and the app fetches the token by calling the token endpoint itself. The token is never exposed to the browser, and the server can check the app at that moment (OIDC §3.1).
3. **Anyone can make a browser open the return address.** That's why the state value exists. If an attacker gets my browser to open the address with the attacker's code, the app may use a token for the attacker's account as if it were mine. The spec's example: my bank details get saved on the attacker's side (RFC 6749 §10.12). Checking the state value tied to my session filters out addresses someone else made.
4. **Codes can leak.** That's why PKCE exists. On phones, malicious apps have registered the same custom address scheme and intercepted codes in the wild (RFC 7636 §1). If only the hash of the verifier is posted first and the original must be shown at the end, someone holding just the code is stuck, because you can't work backwards from a hash to the original.
5. **Permission and identity are different things.** That's why OIDC exists. An access token means "may read photos", and the resource server reads it. An ID token is a document saying "who signed in, for which app, valid until when", and the app reads it itself.

::: why
Take the password away from the app, and let only codes that are useless on their own travel the exposed route (the browser address). Every step and device in OAuth is there to keep those two promises.
:::

## Where it breaks

- **The implicit flow is no longer used.** It's the old way that skips the code and puts the access token straight into the return address (RFC 6749 §4.2). Tokens in addresses can leak and be replayed, so the security advice (RFC 9700 §2.1.2) says clients SHOULD NOT use it and should use the code flow.
- **Handing your password to the app is out too.** OAuth 2.0 also had a way for the app to take my username and password and get a token (the resource owner password credentials grant). RFC 9700 §2.4 says it MUST NOT be used.
- **PKCE is on almost always.** Public clients that can't keep secrets, like phone apps and in-browser apps, MUST use it; confidential clients running on servers are RECOMMENDED to. Use S256, not `plain` (RFC 9700 §2.1.1).
- **Compare return addresses letter for letter.** The sign-in server must check that the address is exactly the same string as the registered one (RFC 9700 §2.1). Allowing "similar" addresses lets codes leak to the wrong place.
- **Anyone holding an access token can use it.** Such tokens are called bearer tokens (RFC 6750 §1.2). Keep them out of logs and addresses, and ask for only the scope you need (RFC 9700 §2.3).
- **"Got an access token, so the sign-in succeeded" is wrong.** An access token is usually an opaque string to the app (RFC 6749 §1.4), and OAuth 2.0 by itself has no standard way to say who signed in (OIDC §1). Use the ID token for sign-in, and check these four things (OIDC §3.1.3.7).

```python
ISSUER, CLIENT_ID = "https://login.example.com", "photo-print-app"
NOW = 1_800_000_000                      # "now" in seconds since 1970, fixed for the example

def check_id_token(claims, sent_nonce):
    """Checking the signature is covered on the JWT page. Here we look only at the contents (claims)."""
    aud = claims["aud"] if isinstance(claims["aud"], list) else [claims["aud"]]
    if claims["iss"] != ISSUER:
        return "rejected: different issuer (iss)"
    if CLIENT_ID not in aud:
        return "rejected: token meant for another app (aud)"
    if NOW >= claims["exp"]:
        return "rejected: expired (exp)"
    if claims.get("nonce") != sent_nonce:
        return "rejected: not the nonce I sent"
    return f"signed in: user key = ({claims['iss']}, {claims['sub']})"

good = {"iss": ISSUER, "sub": "24400320", "aud": CLIENT_ID,
        "iat": NOW - 60, "exp": NOW + 540, "nonce": "n-0S6_WzA2Mj"}
print(check_id_token(good, "n-0S6_WzA2Mj"))
print(check_id_token(dict(good, aud="other-app"), "n-0S6_WzA2Mj"))
print(check_id_token(dict(good, exp=NOW - 1), "n-0S6_WzA2Mj"))
print(check_id_token(good, "n-something-else"))
```

Output

```text
signed in: user key = (https://login.example.com, 24400320)
rejected: token meant for another app (aud)
rejected: expired (exp)
rejected: not the nonce I sent
```

The values inside an ID token are called claims. **iss** is the issuer, **sub** is the number for the user within that issuer, **aud** is the app the token is for (its client_id), **exp** is the expiry time, and **nonce** is the one-time value the app sent with its request (OIDC §2).

- Tell users apart by **the pair iss and sub**, not by email. The spec says these two together are the only claims you can rely on as a stable identifier (OIDC §5.7).
- Whether to check the signature depends on the route. An ID token received directly from the token endpoint over TLS in the code flow may rely on the TLS server check instead of the signature. An ID token that arrived any other way must have its signature checked (OIDC §3.1.3.7).

## Compared with

:::: compare
::: col
**OAuth 2.0 (authorization)**

- Asks: what **may** this app do?
- Produces: an access token
- Read by: the resource server (Google API)
- Usually an opaque string to the app
:::
::: col
**OpenID Connect (authentication)**

- Asks: **who** just signed in?
- Produces: an ID token (a JWT)
- Read by: the app (client)
- The app checks iss, sub, aud, exp and nonce itself
:::
::::

Compared with giving the app your password, OAuth does the same job with **a narrower permission, a shorter lifetime, and a key you can revoke on its own**. Compared with an app's own sign-up and sign-in, OIDC leaves "who is this person" to an issuer such as Google. In exchange, the app has to trust that issuer and check the ID token carefully, as above.

::: fold
**If you know JavaScript**

Browsers and Node have tools for the same job. `URLSearchParams` plays the part of Python's `urlencode`, and `crypto.subtle.digest` the part of `hashlib.sha256`. The code below ran in Node. Browsers have no `Buffer`, so there you'd do the base64url step yourself with `btoa`.

```javascript
const verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk";
const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
const challenge = Buffer.from(digest).toString("base64url");   // no trailing '='
const query = new URLSearchParams({ scope: "openid photos.read", state: "af0ifjsldkj", code_challenge: challenge });
console.log(challenge);
console.log(query.toString());
```

Output

```text
E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
scope=openid+photos.read&state=af0ifjsldkj&code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
```
:::

## Check yourself

::: check
Among steps ① to ⑨ in the picture, does the app ever see my password? Who gets shown the access token?

Never. The password is typed only to the Google sign-in server, in ③. The access token is shown to the resource server (the Google API) in ⑧, in the `Authorization: Bearer` header.
:::

::: check
An attacker stole the code from the address in ④. Why can't they swap it for a token? Explain in your own words.

The sign-in server wrote down the challenge from ② next to the code. To swap the code, you must show the original verifier that produced that challenge. Only the app has the verifier, and it never travelled in an address. You can't work backwards from the hash either, so the attacker is stuck.
:::

::: check
"I got an access token that can read the user's profile from the Google API, so I'll sign them in as that person." Where is the danger?

An access token is an opaque string to the app, so the app can't read which app it was issued for. The API returns data for any live token, so someone could bring a token obtained by a different app and be signed in as that person. An ID token lets the app check that aud contains its own client_id and that iss, exp and nonce are right, which is why sign-in uses it.
:::

::: check
Rebuild it without looking: draw the four role boxes and connect, in order, the messages until the app gets the photos.

① app → me: go to the sign-in server (302) ② me → sign-in server: authorization request (client_id, scope, state, challenge) ③ me → sign-in server: sign in and consent ④ sign-in server → me: sent back with the code and state ⑤ me → app: open the return address (state checked) ⑥ app → sign-in server: code + verifier ⑦ sign-in server → app: access token + ID token ⑧ app → API: bearer token ⑨ API → app: photos.
:::
