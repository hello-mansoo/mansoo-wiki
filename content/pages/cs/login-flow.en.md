---
{
  "title": "How login is really built",
  "summary": "Store passwords as a salted slow hash, recognize later requests by a session cookie, and handle Sign in with Google by swapping a code on the server."
}
---
## Why bother?

Once you log in to a shop, the next page still knows who you are. How does the server remember that? And where on the server is your password written down, and in what form?

Every HTTP request is handled on its own. So building a login takes three things.

1. **Check the password without keeping the password.** Build the user table as if it will leak someday. If plain passwords are in it, every account opens the moment it leaks, and so does every other site where people reused that password.
2. **Recognize the requests that come after logging in.** You can't ask for the password on every request, so the server hands out a ticket nobody can guess and recognizes people by it.
3. **Keep others from getting in.** Block attackers who try password after password, and sites that trick your browser into using your cookie for them.

There is also a way to never receive a password at all: "Sign in with Google". This page follows all four the way real sites do them, with one small example.

## Names first

- **Authentication**: confirming who someone is. Logging in is authentication.
- **Password hash**: the result of a one-way function. The same input always gives the same value, but you can't get from the value back to the input. OWASP points out that encryption can be undone with a key, so passwords get hashed instead.
- **Salt**: a random value drawn fresh for each person and mixed into their password before hashing.
- **Slow hash and work factor**: a password-only hash made slow on purpose, and the number that says how slow. OWASP's order of preference is Argon2id → scrypt → bcrypt (legacy systems) → PBKDF2 (where FIPS-140 compliance is required).
- **Constant-time comparison**: a comparison that always checks every byte, wherever they differ, so the time it takes reveals nothing.
- **Session and session identifier**: the server's table of "this number = this person", and the number itself. The number carries no meaning on its own.
- **Cookie**: a small value the server hands over in a `Set-Cookie` response header; the browser then attaches it automatically to every request to the same site. Attributes such as HttpOnly, Secure and SameSite decide where it travels and who can read it.
- **CSRF (Cross-Site Request Forgery)**: an attack in which another site gets your browser to send a request that carries your cookie, without you knowing.
- **Authorization code**: in OAuth 2.0, a short-lived, one-time code that an authorization server such as Google sends back with the browser after the user signs in. The shop server swaps the code for tokens.
- **PKCE (Proof Key for Code Exchange, said "pixy")**: a guard where the client first leaves the hash (code_challenge) of a secret value (code_verifier) and later shows the original value when swapping the code, proving it is the same party that started.
- **OpenID Connect (OIDC) and ID token**: a standard that adds "who signed in" on top of OAuth 2.0, and the signed JWT that carries that fact.

A session id works like a **coat-check ticket**. Hand over the ticket and you get your coat back. The ticket says nothing about the coat; the ledger stays at the coat check (the server). If a ticket is lost, the coat check just crosses that number out of its ledger.

## Where we start

Say we're building a small online store, "the shop". The server has two tables, both empty.

| Table | Columns | Now |
|---|---|---|
| user table | email · salt · hash | empty |
| session table | session id → email | empty |

The rules we've picked:

| What | In this example | Why |
|---|---|---|
| password hash | PBKDF2-HMAC-SHA256, 600,000 iterations | OWASP's PBKDF2 setting |
| salt | 16 random bytes per person | must differ per person (OWASP) |
| session id | 32 random bytes → 43 characters | at least 64 bits of entropy (OWASP) |
| session cookie | HttpOnly · Secure · SameSite=Lax | OWASP session management |

Mina (mina@example.com) picks a four-word password, "correct horse battery staple", and wants to sign up.

OWASP's first choice, Argon2id, isn't in Python's standard library. The second, scrypt (`hashlib.scrypt`), is missing from this Mac's Python 3.9 as well: it needs OpenSSL 1.1 or later, and this Python was built against the old LibreSSL 2.8.3. So the example uses PBKDF2, which the standard library has, at OWASP's recommended count.

## Step by step

The rule: **at sign-up, draw a fresh salt and store only the slow hash. At log-in, hash again with the same salt and compare; if they match, hand out a random session id as a cookie. From then on, recognize the person by the cookie.**

::: sketch
```json
{"caption": "Signing up and logging in with a password, then recognizing later requests by a session cookie", "kind": "frames", "width": 800, "height": 640, "frames": [{"title": "start", "add": [{"id": "hB", "type": "box", "x": 36, "y": 18, "w": 188, "h": 42, "label": "browser (Mina)", "size": 19}, {"id": "hS", "type": "box", "x": 393, "y": 18, "w": 153, "h": 42, "label": "shop server", "size": 19}, {"id": "lB", "type": "line", "x": 130, "y": 74, "x2": 130, "y2": 484, "tone": "mute"}, {"id": "lS", "type": "line", "x": 470, "y": 74, "x2": 470, "y2": 484, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 502, "x2": 780, "y2": 502, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 532, "label": "user table: empty", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "session table: empty", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "browser cookie: none", "size": 19}], "note": "Mina is new and wants to sign up. The server's user table and session table are empty, and the browser holds no cookie.", "guess": {"ask": "In what form does the server store the password?", "choices": ["as typed", "encrypted, reversible", "salt + slow hash"], "answer": ["salt + slow hash"]}}, {"title": "sign up", "add": [{"id": "m0", "type": "arrow", "x": 136, "y": 112, "x2": 464, "y2": 112, "tone": "red"}, {"id": "t0", "type": "text", "x": 165, "y": 99, "label": "sign up: email + password", "tone": "red", "size": 18}, {"id": "t1", "type": "text", "x": 482, "y": 133, "label": "new salt → 600,000 rounds", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 532, "label": "user table: mina · salt 833482… · hash 3a9a81…", "tone": "red", "size": 19}], "note": "The server draws a fresh **salt** just for Mina (16 random bytes), mixes it in and hashes with PBKDF2 ==600,000 times==. Only the salt and the hash go in the table; the password itself is kept nowhere. (833482… and 3a9a81… are the first digits of a real computation with a fixed example salt.)"}, {"title": "log-in request", "add": [{"id": "m0", "type": "arrow", "x": 136, "y": 112, "x2": 464, "y2": 112}, {"id": "t0", "type": "text", "x": 165, "y": 99, "label": "sign up: email + password", "size": 18}, {"id": "t1", "type": "text", "x": 482, "y": 133, "label": "new salt → 600,000 rounds", "size": 18}, {"id": "m2", "type": "arrow", "x": 136, "y": 172, "x2": 464, "y2": 172, "tone": "red"}, {"id": "t2", "type": "text", "x": 170, "y": 159, "label": "log in: email + password", "tone": "red", "size": 18}, {"id": "t3", "type": "text", "x": 482, "y": 193, "label": "hash again with stored salt", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 532, "label": "user table: mina · salt 833482… · hash 3a9a81…", "size": 19}], "note": "The next day Mina logs in. The server takes **the salt stored in the table** and hashes the password it just received the same 600,000 times. A hash can't be reversed, so the only way to check is to redo the computation and compare."}, {"title": "compare · session", "add": [{"id": "m2", "type": "arrow", "x": 136, "y": 172, "x2": 464, "y2": 172}, {"id": "t2", "type": "text", "x": 170, "y": 159, "label": "log in: email + password", "size": 18}, {"id": "t3", "type": "text", "x": 482, "y": 193, "label": "hash again with stored salt", "size": 18}, {"id": "t4", "type": "text", "x": 482, "y": 223, "label": "compare (constant time) ✓", "tone": "red", "size": 18}, {"id": "t5", "type": "text", "x": 482, "y": 253, "label": "draw a new session id", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "session table: tHgur… → mina", "tone": "red", "size": 19}], "note": "It compares the two hashes with a **function that always compares every byte** (`hmac.compare_digest`). They match, so it draws a new, unguessable **session id** (43 characters) and writes ==id → mina== in the session table.", "guess": {"ask": "What does the server give the browser after a good log-in?", "choices": ["the password hash", "a session id cookie", "the user table"], "answer": ["a session id cookie"]}}, {"title": "cookie arrives", "add": [{"id": "t4", "type": "text", "x": 482, "y": 223, "label": "compare (constant time) ✓", "size": 18}, {"id": "t5", "type": "text", "x": 482, "y": 253, "label": "draw a new session id", "size": 18}, {"id": "m6", "type": "arrow", "x": 464, "y": 292, "x2": 136, "y2": 292, "tone": "red"}, {"id": "t6", "type": "text", "x": 184, "y": 279, "label": "Set-Cookie: id=tHgur…", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "session table: tHgur… → mina", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "browser cookie: id=tHgur… (HttpOnly · Secure · Lax)", "tone": "red", "size": 19}], "note": "The server sends only the session id, in `Set-Cookie`. **HttpOnly** keeps page scripts from reading it, **Secure** keeps it on HTTPS, and **SameSite=Lax** keeps it off POSTs sent from other sites.", "guess": {"ask": "On the next request, does the browser send the password again?", "choices": ["yes, every time", "only the cookie"], "answer": ["only the cookie"]}}, {"title": "next request", "add": [{"id": "m6", "type": "arrow", "x": 464, "y": 292, "x2": 136, "y2": 292}, {"id": "t6", "type": "text", "x": 184, "y": 279, "label": "Set-Cookie: id=tHgur…", "size": 18}, {"id": "m7", "type": "arrow", "x": 136, "y": 322, "x2": 464, "y2": 322, "tone": "red"}, {"id": "t7", "type": "text", "x": 192, "y": 309, "label": "GET /orders + cookie", "tone": "red", "size": 18}, {"id": "t8", "type": "text", "x": 482, "y": 343, "label": "session table → mina", "tone": "red", "size": 18}, {"id": "m9", "type": "arrow", "x": 464, "y": 382, "x2": 136, "y2": 382, "tone": "red"}, {"id": "t9", "type": "text", "x": 197, "y": 369, "label": "200 · Mina's orders", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "browser cookie: id=tHgur… (HttpOnly · Secure · Lax)", "size": 19}], "note": "From now on the browser sends the **cookie** automatically instead of the password. The server looks the id up in the session table and knows it's ==Mina==. Like handing over a coat-check ticket to get your coat back."}, {"title": "log out", "add": [{"id": "m7", "type": "arrow", "x": 136, "y": 322, "x2": 464, "y2": 322}, {"id": "t7", "type": "text", "x": 192, "y": 309, "label": "GET /orders + cookie", "size": 18}, {"id": "t8", "type": "text", "x": 482, "y": 343, "label": "session table → mina", "size": 18}, {"id": "m9", "type": "arrow", "x": 464, "y": 382, "x2": 136, "y2": 382}, {"id": "t9", "type": "text", "x": 197, "y": 369, "label": "200 · Mina's orders", "size": 18}, {"id": "m10", "type": "arrow", "x": 136, "y": 412, "x2": 464, "y2": 412, "tone": "red"}, {"id": "t10", "type": "text", "x": 235, "y": 399, "label": "POST /logout", "tone": "red", "size": 18}, {"id": "t11", "type": "text", "x": 482, "y": 433, "label": "delete the session row", "tone": "red", "size": 18}, {"id": "m12", "type": "arrow", "x": 464, "y": 472, "x2": 136, "y2": 472, "tone": "red"}, {"id": "t12", "type": "text", "x": 170, "y": 459, "label": "clear cookie (Max-Age=0)", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 566, "label": "session table: empty", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 600, "label": "browser cookie: none", "tone": "red", "size": 19}], "note": "On logout the server **deletes the row from the session table**. Clearing the cookie is not enough: removing the server's record is what makes the id ==useless==, even if someone copied it."}]}
```
:::

Mina's browser is on the left, the shop server on the right, and time runs downward. Red marks what happened in this step. The three lines at the bottom are the server's two tables and the browser's cookie.

Now let's run the same steps as code. The salt and the session id are drawn fresh on every run, so we print their lengths instead of their values.

```python
import hashlib, hmac, secrets
from http.cookies import SimpleCookie

ITERATIONS = 600_000                  # OWASP: PBKDF2-HMAC-SHA256, 600,000 iterations
DUMMY_SALT = secrets.token_bytes(16)  # a fake salt so unknown accounts cost the same work
users, sessions = {}, {}              # user table, session table (a database in real life)

def slow_hash(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, ITERATIONS)

def sign_up(email, password):
    salt = secrets.token_bytes(16)                    # a new salt for every person
    users[email] = {"salt": salt, "hash": slow_hash(password, salt)}

def log_in(email, password):
    user = users.get(email)
    candidate = slow_hash(password, user["salt"] if user else DUMMY_SALT)
    if user and hmac.compare_digest(candidate, user["hash"]):
        sid = secrets.token_urlsafe(32)               # 256 random bits
        sessions[sid] = email
        return sid
    return None                                       # never say which part was wrong

sign_up("mina@example.com", "correct horse battery staple")
sign_up("joon@example.com", "correct horse battery staple")    # two people, same password
mina = users["mina@example.com"]
print("Mina's row:", sorted(mina), "· salt", len(mina["salt"]), "bytes · hash", len(mina["hash"]), "bytes")
print("Same hash for both?", mina["hash"] == users["joon@example.com"]["hash"])

for email, pw in [("mina@example.com", "correct horse battery staple"),
                  ("mina@example.com", "wrong password"),
                  ("nobody@example.com", "anything")]:
    sid = log_in(email, pw)
    print(f"{email} → " + (f"success (session id, {len(sid)} chars)" if sid else "failed: wrong email or password"))

sid = next(iter(sessions))
cookie = SimpleCookie()
cookie["id"] = sid
cookie["id"].update({"httponly": True, "secure": True, "samesite": "Lax", "path": "/"})
print(cookie.output().replace(sid, "<session id>"))
print("Who the next request's cookie finds:", sessions.get(sid))
del sessions[sid]                                       # log out: delete the server's row
print("Same cookie after logout finds:", sessions.get(sid))
```

Output

```text
Mina's row: ['hash', 'salt'] · salt 16 bytes · hash 32 bytes
Same hash for both? False
mina@example.com → success (session id, 43 chars)
mina@example.com → failed: wrong email or password
nobody@example.com → failed: wrong email or password
Set-Cookie: id=<session id>; HttpOnly; Path=/; SameSite=Lax; Secure
Who the next request's cookie finds: mina@example.com
Same cookie after logout finds: None
```

- Mina and Joon use the same password, yet their hashes differ (`False`). Their salts differ.
- A wrong password and an unknown email get the same sentence. For an unknown account the code still computes one hash with a fake salt, so the time taken is similar too.
- After logout the same cookie finds nobody (`None`), because the server's row is gone.

Timed on this Mac, one hash took about 0.3 seconds of CPU time. Someone logging in barely notices.

### Sign in with Google

With "Sign in with Google", the shop never receives a password. Mina signs in on Google's page, and the shop server takes the **code** Google sends back and swaps it for tokens by talking to Google directly. It's the OAuth 2.0 authorization code flow (RFC 6749 §4.1) plus PKCE (RFC 7636), with OpenID Connect's ID token naming the user. The rules for each value are covered in [OAuth 2.0 and OpenID Connect](/wiki/cs/oauth-oidc).

::: sketch
```json
{"caption": "Sign in with Google: an authorization code with PKCE, swapped by the server for tokens; the ID token names the user", "kind": "frames", "width": 800, "height": 680, "frames": [{"title": "start", "add": [{"id": "hB", "type": "box", "x": 16, "y": 18, "w": 188, "h": 42, "label": "browser (Mina)", "size": 19}, {"id": "hS", "type": "box", "x": 293, "y": 18, "w": 153, "h": 42, "label": "shop server", "size": 19}, {"id": "hG", "type": "box", "x": 650, "y": 18, "w": 110, "h": 42, "label": "Google", "size": 19}, {"id": "lB", "type": "line", "x": 110, "y": 74, "x2": 110, "y2": 544, "tone": "mute"}, {"id": "lS", "type": "line", "x": 370, "y": 74, "x2": 370, "y2": 544, "tone": "mute"}, {"id": "lG", "type": "line", "x": 705, "y": 74, "x2": 705, "y2": 544, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 562, "x2": 780, "y2": 562, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "shop server keeps: nothing", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "Google keeps: nothing", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "browser: not logged in to the shop", "size": 19}], "note": "Mina is about to press ‘Sign in with Google’ on the shop's site. The shop doesn't know her Google password and never will."}, {"title": "prepare", "add": [{"id": "m0", "type": "arrow", "x": 116, "y": 112, "x2": 364, "y2": 112, "tone": "red"}, {"id": "t0", "type": "text", "x": 132, "y": 99, "label": "click Google sign-in", "tone": "red", "size": 18}, {"id": "t1", "type": "text", "x": 382, "y": 133, "label": "draw state, nonce, verifier", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "shop server keeps: state=xyz · verifier=dBjft…", "tone": "red", "size": 19}], "note": "The shop server draws three random values and remembers them. **state** checks that the request coming back is one it sent; **nonce** checks that the ID token belongs to this log-in. **verifier** is the PKCE secret; Google gets only its hash, the challenge (=E9Mel…).", "guess": {"ask": "Who gets to see Mina's Google password?", "choices": ["only Google", "the shop server too", "nobody"], "answer": ["only Google"]}}, {"title": "off to Google", "add": [{"id": "m0", "type": "arrow", "x": 116, "y": 112, "x2": 364, "y2": 112}, {"id": "t0", "type": "text", "x": 132, "y": 99, "label": "click Google sign-in", "size": 18}, {"id": "t1", "type": "text", "x": 382, "y": 133, "label": "draw state, nonce, verifier", "size": 18}, {"id": "m2", "type": "arrow", "x": 364, "y": 172, "x2": 116, "y2": 172, "tone": "red"}, {"id": "t2", "type": "text", "x": 129, "y": 159, "label": "302 → Google sign-in", "tone": "red", "size": 18}, {"id": "m3", "type": "arrow", "x": 116, "y": 202, "x2": 699, "y2": 202, "tone": "red"}, {"id": "t3", "type": "text", "x": 137, "y": 189, "label": "request + challenge", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "shop server keeps: state=xyz · verifier=dBjft…", "size": 19}], "note": "The server **redirects** the browser to Google's sign-in address (a 302). The address carries client_id, the return address (redirect_uri), scope=openid, state, nonce and ==code_challenge==."}, {"title": "signing in at Google", "add": [{"id": "m2", "type": "arrow", "x": 364, "y": 172, "x2": 116, "y2": 172}, {"id": "t2", "type": "text", "x": 129, "y": 159, "label": "302 → Google sign-in", "size": 18}, {"id": "m3", "type": "arrow", "x": 116, "y": 202, "x2": 699, "y2": 202}, {"id": "t3", "type": "text", "x": 137, "y": 189, "label": "request + challenge", "size": 18}, {"id": "t4", "type": "text", "x": 466, "y": 223, "label": "Mina signs in, agrees", "tone": "red", "size": 18}, {"id": "t5", "type": "text", "x": 412, "y": 253, "label": "issue code, keep challenge", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "Google keeps: code=SplxlO… ↔ challenge=E9Mel…", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "browser: signed in to Google (Google's cookie)", "tone": "red", "size": 19}], "note": "Mina signs in and agrees **on Google's own page**. Google makes a short-lived **authorization code** (SplxlO…) and notes that this code pairs with the challenge (E9Mel…)."}, {"title": "back with a code", "add": [{"id": "t4", "type": "text", "x": 466, "y": 223, "label": "Mina signs in, agrees", "size": 18}, {"id": "t5", "type": "text", "x": 412, "y": 253, "label": "issue code, keep challenge", "size": 18}, {"id": "m6", "type": "arrow", "x": 699, "y": 292, "x2": 116, "y2": 292, "tone": "red"}, {"id": "t6", "type": "text", "x": 416, "y": 279, "label": "302 → shop ?code&state", "tone": "red", "size": 18}, {"id": "m7", "type": "arrow", "x": 116, "y": 322, "x2": 364, "y2": 322, "tone": "red"}, {"id": "t7", "type": "text", "x": 135, "y": 309, "label": "GET /callback?code…", "tone": "red", "size": 18}, {"id": "t8", "type": "text", "x": 382, "y": 343, "label": "state matches ✓", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "Google keeps: code=SplxlO… ↔ challenge=E9Mel…", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "browser: signed in to Google (Google's cookie)", "size": 19}], "note": "Google redirects the browser back to the shop's redirect_uri with ==code and state== in the address. The shop server first checks that state equals the value it kept in step 1.", "guess": {"ask": "Could someone who stole just the code on the way do the next step?", "choices": ["yes", "no, no verifier"], "answer": ["no, no verifier"]}}, {"title": "code exchange", "add": [{"id": "m6", "type": "arrow", "x": 699, "y": 292, "x2": 116, "y2": 292}, {"id": "t6", "type": "text", "x": 416, "y": 279, "label": "302 → shop ?code&state", "size": 18}, {"id": "m7", "type": "arrow", "x": 116, "y": 322, "x2": 364, "y2": 322}, {"id": "t7", "type": "text", "x": 135, "y": 309, "label": "GET /callback?code…", "size": 18}, {"id": "t8", "type": "text", "x": 382, "y": 343, "label": "state matches ✓", "size": 18}, {"id": "m9", "type": "arrow", "x": 376, "y": 382, "x2": 699, "y2": 382, "tone": "red"}, {"id": "t9", "type": "text", "x": 408, "y": 369, "label": "code + verifier + secret", "tone": "red", "size": 18}, {"id": "t10", "type": "text", "x": 385, "y": 403, "label": "S256(verifier) = challenge ✓", "tone": "red", "size": 18}, {"id": "m11", "type": "arrow", "x": 699, "y": 442, "x2": 376, "y2": 442, "tone": "red"}, {"id": "t11", "type": "text", "x": 413, "y": 429, "label": "id_token + access_token", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "Google keeps: code=SplxlO… used up", "tone": "red", "size": 19}], "note": "The shop server itself sends code, verifier and its client secret **directly** to Google's token address. Google hashes the verifier and checks it against the challenge; if it matches, it returns an ==ID token== and an access token. The code can't be used again.", "guess": {"ask": "Which value should the shop use to recognize Mina?", "choices": ["her email", "the (iss, sub) pair", "the access token"], "answer": ["the (iss, sub) pair"]}}, {"title": "find user · session", "add": [{"id": "m9", "type": "arrow", "x": 376, "y": 382, "x2": 699, "y2": 382}, {"id": "t9", "type": "text", "x": 408, "y": 369, "label": "code + verifier + secret", "size": 18}, {"id": "t10", "type": "text", "x": 385, "y": 403, "label": "S256(verifier) = challenge ✓", "size": 18}, {"id": "m11", "type": "arrow", "x": 699, "y": 442, "x2": 376, "y2": 442}, {"id": "t11", "type": "text", "x": 413, "y": 429, "label": "id_token + access_token", "size": 18}, {"id": "t12", "type": "text", "x": 382, "y": 463, "label": "check id_token: iss·aud·exp", "tone": "red", "size": 18}, {"id": "t13", "type": "text", "x": 382, "y": 493, "label": "find user by (iss, sub)", "tone": "red", "size": 18}, {"id": "m14", "type": "arrow", "x": 364, "y": 532, "x2": 116, "y2": 532, "tone": "red"}, {"id": "t14", "type": "text", "x": 124, "y": 519, "label": "Set-Cookie: id=tHgur…", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 592, "label": "shop server: Mina logged in (sub=24400320) · session tHgur…", "tone": "red", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 626, "label": "Google keeps: code=SplxlO… used up", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 660, "label": "browser: shop cookie id=tHgur…", "tone": "red", "size": 19}], "note": "The server checks the ID token's issuer (iss), audience (aud), expiry (exp) and nonce, then finds the user by **(iss, sub)** (sub=24400320 is an example). From here it's the same as a password log-in: it hands out ==the shop's own session cookie==."}]}
```
:::

The three columns are Mina's browser, the shop server and Google. A 302 response is a redirect: "go to this address". The three bottom lines are what each side remembers. The code and state in the picture are RFC 6749's example values; the verifier and challenge are RFC 7636 Appendix B's.

The PKCE math is short: hash the verifier with SHA-256, turn the result into base64url characters, and drop the trailing `=` characters. That's the challenge (RFC 7636 §4.2). Let's compute it with the RFC's example, and act out why someone holding only the code is stopped.

```python
import base64, hashlib, hmac, secrets

def s256(verifier):                                  # BASE64URL(SHA256(verifier)), trailing = removed
    digest = hashlib.sha256(verifier.encode("ascii")).digest()
    return base64.urlsafe_b64encode(digest).rstrip(b"=").decode()

verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"    # RFC 7636 Appendix B example
challenge = s256(verifier)
print("code_challenge:", challenge)
print("Same as RFC Appendix B?", challenge == "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM")
print("Length of a fresh verifier:", len(secrets.token_urlsafe(32)), "chars")

# Pretend to be Google (the authorization server): remember the challenge when issuing a code,
# then check the verifier at exchange time
issued, used = {"SplxlOBeZQQYbYS6WxSbIA": challenge}, set()

def exchange(code, code_verifier):
    if code in used:
        return "refused: code already used"
    if code not in issued:
        return "refused: unknown code"
    if not hmac.compare_digest(s256(code_verifier), issued[code]):
        return "refused: verifier doesn't match"
    used.add(code)
    return "tokens issued"

print("Someone who stole only the code →", exchange("SplxlOBeZQQYbYS6WxSbIA", secrets.token_urlsafe(32)))
print("The shop server                 →", exchange("SplxlOBeZQQYbYS6WxSbIA", verifier))
print("The same code again             →", exchange("SplxlOBeZQQYbYS6WxSbIA", verifier))
```

Output

```text
code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
Same as RFC Appendix B? True
Length of a fresh verifier: 43 chars
Someone who stole only the code → refused: verifier doesn't match
The shop server                 → tokens issued
The same code again             → refused: code already used
```

Following RFC 7636's advice, 32 random bytes in base64url make a 43-character verifier: the shortest length allowed (43 to 128 characters).

## Why it works

1. **Why store only a hash**: a hash can't be reversed, so a leaked table doesn't hand over passwords directly. At log-in you just repeat the computation and compare results.
2. **Why add salt**: without it, the same password gives the same hash. An attacker could hash common passwords once and try them against everyone's row at once. With a different salt per person, the work has to be done per person.
3. **Why make it slow**: someone logging in computes it once, so 0.3 seconds is fine. An attacker with the stolen table pays that 0.3 seconds for every candidate password. A single SHA-256 takes well under a millisecond, which would let them try far more.
4. **Why compare to the end**: a comparison that stops at the first difference leaks, through its timing, how much matched. OWASP says the password comparison should return in constant time.
5. **Why the session id is random**: if the number meant something (an email, a counter), others' numbers could be guessed. 256 random bits can't be guessed, and since the meaning lives only in the server's table, deleting the row kills the id at once.
6. **Why log-in draws a new session id**: if the id used before log-in simply carried on, an id planted by an attacker could become a logged-in one (session fixation). OWASP says to regenerate the session id whenever the privilege level changes.
7. **Why Google's flow swaps the code once more**: the code rides in the browser's address bar, so it leaks easily. The tokens travel directly between the shop server and Google over HTTPS, and that exchange also needs the client secret and the PKCE verifier, so a code picked up on the way gets nobody any tokens.

::: why
Every login rule comes from one line: "whatever the server holds may leak and whatever travels may be picked up, and neither alone should let anyone become someone else". Hence a slow hash instead of the password, a random number instead of a meaningful one, and code plus verifier instead of the code alone.
:::

## Where it breaks

- **Don't say what was wrong**: answering "no such email" differently from "wrong password" lets people find out which emails are registered. OWASP's example message is "Login failed; Invalid user ID or password". Keep the response time similar too.
- **Stop guessing attacks**: brute force tries many passwords on one account; credential stuffing replays email and password pairs leaked from other sites. Limit attempts, and after enough failures lock the account for a while (account lockout). OWASP gives no fixed numbers; it asks you to choose the three settings yourself (lockout threshold, observation window, lockout duration). Tie the failure counter to the account rather than the IP address, and remember attackers may lock others out on purpose. CAPTCHA is a supporting measure; multi-factor authentication (MFA) is by far the strongest defense.
- **Password length**: per OWASP, under 15 characters is weak without MFA, and under 8 with it. Allow at least 64 characters and never truncate silently. bcrypt only uses the first 72 bytes.
- **A hash that's too slow**: if one hash takes seconds, a flood of log-in requests can use up the server's CPU. OWASP suggests generally staying under one second and measuring on your own servers.
- **CSRF and SameSite**: browsers attach cookies automatically, so a hidden form on another site that POSTs to the shop would carry Mina's cookie. A SameSite=Lax cookie isn't sent with POSTs that start on another site. It is still sent when following a link (a top-level GET), so never change state with GET. OWASP treats SameSite as defense in depth and still asks for a CSRF token, and warns that an XSS hole defeats every CSRF defense. More in [XSS, CSRF and the Same-Origin Policy](/wiki/cs/web-attacks-xss-csrf).
- **SameSite=Strict and Google sign-in**: a Strict cookie isn't sent even on navigations arriving from another site (OWASP). Coming back from Google to the shop's callback address is exactly such a navigation, so if the pre-login session lives in a Strict cookie, the callback can't find its state value.
- **Google sign-in traps**: the return address (redirect_uri) must match the registered one character for character (RFC 9700). A code is short-lived (10 minutes at most is recommended) and single-use (RFC 6749 §4.1.2). And **never look people up by email**. OpenID Connect Core §5.7 says only the issuer (iss) and subject (sub) pair is a stable identifier; Google's docs also say to use sub, which stays the same even if the email address changes.
- **Ending sessions**: logout only ends a session once the server deletes it. OWASP's examples are an idle timeout of 2–5 minutes for high-value services and 15–30 for low-risk ones, and an absolute timeout of 4–8 hours. They're examples, not limits.

## Compared with

:::: compare
::: col
**Server session (this page)**

The server keeps a "session id → person" table, and the cookie carries only a meaningless number. Deleting the row logs the person out at once. The price is a table lookup on every request.
:::
::: col
**Tokens (access and refresh)**

The client carries a token the server signed. The server checks it by computing the signature and expiry, with no table. The price is that revoking one before it expires is hard, so access tokens are kept short and renewed with a refresh token. Continue at [Access Tokens and Refresh Tokens](/wiki/cs/access-refresh-token).
:::
::::

Password log-in and Sign in with Google differ only in **who checks the password**: the shop or Google. They end the same way: the shop hands out **its own session cookie**. Google's access token is a key for calling Google's APIs, not the shop's record of who is logged in.

::: fold
**If you know JavaScript**

Node.js ships OWASP's second choice, scrypt (`crypto.scryptSync`). With OWASP's minimum N = 2^17, r = 8, p = 1, one hash uses 128 MiB of memory, so you must raise Node's default memory cap (32 MiB) with the `maxmem` option. `crypto.timingSafeEqual` does the constant-time comparison.

```javascript
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// OWASP: scrypt N = 2^17, r = 8, p = 1 (128 MiB of memory per hash)
const options = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };
const slowHash = (password, salt) => scryptSync(password, salt, 32, options);

const salt = randomBytes(16);
const stored = slowHash("correct horse battery staple", salt);
console.log("right password:", timingSafeEqual(slowHash("correct horse battery staple", salt), stored));
console.log("wrong password:", timingSafeEqual(slowHash("wrong password", salt), stored));
```

Output

```text
right password: true
wrong password: false
```
:::

## Check yourself

::: check
Mina and Joon use exactly the same password, so why do their hashes in the user table differ? Explain in your own words what extra work that forces on an attacker who stole the table.

Their salts differ, so their hashes differ. The attacker can't hash a common password once and try it on everyone; for each person, they must redo the 600,000-iteration computation with that person's salt.
:::

::: check
What goes wrong if logout clears the browser's cookie but leaves the server's session table alone?

Anyone who copied that session id earlier can keep acting as Mina. As long as the row exists on the server, the number is alive. OWASP also says logout must invalidate the session on the server.
:::

::: check
Rebuild it without looking: for the three values the shop server makes in Sign in with Google (state, nonce, verifier), write down where each one travels and where it gets checked.

The state value rides in the address to Google, comes back on the callback address, and the shop server compares it with what it kept. The nonce value rides to Google and comes back inside the ID token, where the shop server checks it. The verifier goes to Google first only as its hash (the challenge); at code exchange the original goes, and Google hashes it again to compare.
:::

::: check
Why is it risky for the shop to look up a Google user by email address?

An email address can change, so the shop could lose track of a person or mistake one person for another. OpenID Connect says to trust only the issuer (iss) and subject (sub) pair as a stable identifier, so the user table stores the (iss, sub) pair and looks people up by it.
:::
