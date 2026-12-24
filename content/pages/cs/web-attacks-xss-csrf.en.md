---
{
  "title": "XSS, CSRF and the Same-Origin Policy",
  "summary": "The browser rule that keeps origins from reading each other, the two attacks that slip through its gaps (XSS and CSRF), and how to stop them."
}
---
## Why bother?

You're logged in to your bank and open a strange blog in another tab. Can that blog read the balance in the bank's tab? Can it send the bank a request that says "transfer money"?

One browser holds many sites' cookies, storage and open pages at once. With no rules, any page could read any other site's screens and data. The **same-origin policy** is the wall between them. But the wall has two gaps: someone else's code running **inside** it (XSS), and the fact that **sending** across it isn't blocked (CSRF). Every time you build login or payment and add SameSite to a cookie, hide a token in a form, or escape text before it goes on screen, these two gaps are the reason.

## Names first

- **Origin**: the scheme (`http` or `https`), host and port of an address, taken together. Two URLs have the same origin only if all three match (MDN).
- **Same-origin policy (SOP)**: the browser rule that limits how a document or script from one origin can interact with resources from another. MDN sums it up: **sending** to another origin (links, redirects, form submissions) and **embedding** from it (images, script files, stylesheets, iframes) are typically allowed, while **reading** another origin's responses is typically blocked.
- **Site**: a wider scope set by the scheme and the registrable domain. The hosts `api.shop.example` and `shop.example` are different origins but the same site. A cookie's `SameSite` attribute uses this.
- **Cross-Origin Resource Sharing (CORS)**: a way for a server to say, in response headers, "this other origin may read my responses". It's a door the server puts in the wall itself.
- **Preflight request**: in CORS, a request the browser sends first with the `OPTIONS` method to ask "may I send a request like this?" before the real one.
- **Cross-Site Scripting (XSS)**: an attacker's script gets into another site's page and runs as that site's origin. OWASP says such a script can reach the cookies, session tokens and other sensitive data the browser uses with that site, and can rewrite the page.
  - **Stored**: a script saved on the server, in a comment or a forum post, runs for everyone who views it.
  - **Reflected**: the server echoes text from the request straight back into the response, as in an error message or search results. Victims are caught by clicking a link in an email or on another site.
  - **DOM-based**: not the server, but the page's own script puts untrusted data into the page as HTML.
- **Cross-Site Request Forgery (CSRF)**: another site tricks a logged-in user's browser into doing something unwanted on a site that trusts it (OWASP). It works because the browser attaches the matching cookies by itself.
- **Output escaping**: before putting a user's text into HTML, turning special characters such as angle brackets into written-out forms like `&lt;`. OWASP calls it output encoding.
- **Content Security Policy (CSP)**: rules a server sends in the `Content-Security-Policy` response header to tell the browser which scripts this page may run.
- **CSRF token**: a hard-to-guess value the server makes for each session and hides only in its own forms, then checks for on every request.

As an analogy, origins are **shops on one street**. Shops can't look inside each other's display cases (responses). But nobody stops you from sending a note to another shop. **CSRF** is a rogue shop slipping a forged note into a customer's basket; the customer's member card (the cookie) rides along with the note by itself. **XSS** is a sticker on a shop's notice board that says something entirely different when read aloud. It's read inside the shop, in the shop's own voice, so the wall doesn't help.

## Where we start

There are two shops on the street.

- **Shop 1** `https://shop.example`: mina is logged in. Its session cookie line is `Set-Cookie: sid=s1; Path=/; Secure; HttpOnly; SameSite=None`. We start with `SameSite=None` on purpose, to show the attack. The order desk (`POST /order`) checks only the cookie, and the board shows comments exactly as they were written.
- **Shop 2** `https://evil.example`: a shop run by an attacker.
- **mina's browser**: tab 1 has shop 1 open; tab 2 has shop 2, reached by following a link.

Here is how other addresses compare with shop 1's origin.

| Address | Same origin? | Same site? | Why |
|---|---|---|---|
| https://shop.example/board | yes | yes | only the path differs |
| https://shop.example:8443/ | no | yes | the port differs (https defaults to 443) |
| https://api.shop.example/ | no | yes | the host differs |
| http://shop.example/ | no | no | the scheme differs (SameSite looks at the scheme too) |
| https://evil.example/ | no | no | the registrable domain differs |

## Step by step

The browser has three rules. **A script can't read another origin's response without permission. It can still send requests, and the matching cookies attach by themselves. And a script running inside a page runs as that page's origin, whoever wrote it.** These three explain both attacks and every defense.

::: sketch
```json
{"caption": "Two shops on one street (two origins): a forged note (CSRF), a sticker that changes when read (XSS), and defenses", "kind": "frames", "width": 900, "height": 580, "frames": [{"title": "start: two shops", "add": [{"id": "shopA", "type": "box", "x": 20, "y": 20, "w": 420, "h": 230}, {"id": "shopAt", "type": "text", "x": 38, "y": 46, "label": "shop 1 · shop.example", "size": 20}, {"id": "shopB", "type": "box", "x": 460, "y": 20, "w": 420, "h": 230}, {"id": "shopBt", "type": "text", "x": 478, "y": 46, "label": "shop 2 · evil.example", "size": 20}, {"id": "browser", "type": "box", "x": 20, "y": 330, "w": 860, "h": 230}, {"id": "brt", "type": "text", "x": 38, "y": 354, "label": "mina's browser (a customer on the street)", "size": 20}, {"id": "sess", "type": "text", "x": 38, "y": 82, "label": "session table: sid=s1 → mina", "size": 18}, {"id": "board", "type": "box", "x": 34, "y": 100, "w": 392, "h": 64}, {"id": "boardt", "type": "text", "x": 48, "y": 118, "label": "comment board", "size": 18}, {"id": "order", "type": "box", "x": 34, "y": 174, "w": 392, "h": 64}, {"id": "ordert", "type": "text", "x": 48, "y": 192, "label": "order desk · POST /order", "size": 18}, {"id": "tab1", "type": "box", "x": 34, "y": 372, "w": 300, "h": 172}, {"id": "tab1t", "type": "text", "x": 48, "y": 394, "label": "tab 1 · shop.example", "size": 18}, {"id": "pocket", "type": "box", "x": 348, "y": 372, "w": 200, "h": 172}, {"id": "pockett", "type": "text", "x": 362, "y": 394, "label": "pocket (cookies)", "size": 18}, {"id": "tab2", "type": "box", "x": 562, "y": 372, "w": 304, "h": 172}, {"id": "tab2t", "type": "text", "x": 576, "y": 394, "label": "tab 2 · evil.example", "size": 18}, {"id": "sticker", "type": "text", "x": 48, "y": 146, "label": "(comments go out exactly as written)", "tone": "mute", "size": 18}, {"id": "evil", "type": "text", "x": 478, "y": 82, "label": "a shop run by an attacker", "tone": "mute", "size": 18}, {"id": "gap", "type": "text", "x": 150, "y": 290, "label": "https · shop.example · 443  ≠  https · evil.example · 443", "tone": "red", "size": 18}, {"id": "t1l0", "type": "text", "x": 48, "y": 426, "label": "still logged in", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "arrived by a link", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120}, {"id": "c0", "type": "text", "x": 374, "y": 436, "label": "sid=s1", "size": 18}, {"id": "c1", "type": "text", "x": 374, "y": 466, "label": "HttpOnly", "size": 18}, {"id": "c2", "type": "text", "x": 374, "y": 496, "label": "SameSite=None", "size": 18}], "note": "Two shops on one street. An origin is **scheme, host and port** together, so two shops with different hosts are different origins. mina is logged in to shop 1 and has opened a strange shop in tab 2.", "guess": {"ask": "Can a script in tab 2 (evil.example) read shop.example's reply?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "same-origin policy", "remove": ["gap"], "add": [{"id": "arr", "type": "arrow", "x": 600, "y": 326, "x2": 400, "y2": 254, "tone": "red"}, {"id": "gapl", "type": "text", "x": 38, "y": 290, "label": "reached shop 1 · reply {user: mina}", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "request: shop.example/me", "size": 18}, {"id": "t2l1", "type": "text", "x": 576, "y": 456, "label": "reply unreadable (no CORS)", "tone": "red", "size": 18}], "note": "A script in tab 2 sends a request to shop 1. The request ==does arrive==, but shop 1 hasn't allowed it (CORS), so the browser **won't let the script read the reply**. That's the same-origin policy."}, {"title": "CSRF 1: hidden form", "remove": ["evil", "arr", "gapl", "t2l1"], "add": [{"id": "form", "type": "box", "x": 474, "y": 100, "w": 392, "h": 64, "tone": "red"}, {"id": "formt", "type": "text", "x": 488, "y": 118, "label": "hidden form · submits on load", "size": 18}, {"id": "formn", "type": "text", "x": 488, "y": 146, "label": "note: POST /order, pricey item", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "forged note in the basket", "tone": "red", "size": 18}], "note": "Reading is blocked, but **sending** isn't: submitting a form to another origin is basic web behavior. The attacker's shop puts an order note in a hidden form and slips it into mina's basket.", "guess": {"ask": "Will the sid card (SameSite=None) ride on the hidden form's POST?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "CSRF 2: the note arrives", "add": [{"id": "form", "type": "box", "x": 474, "y": 100, "w": 392, "h": 64}, {"id": "formn", "type": "text", "x": 488, "y": 146, "label": "note: POST /order, pricey item", "size": 18}, {"id": "arr", "type": "arrow", "x": 600, "y": 326, "x2": 400, "y2": 254, "tone": "red"}, {"id": "gapr", "type": "text", "x": 540, "y": 290, "label": "cookie sid=s1 rides along", "tone": "red", "size": 18}, {"id": "orderv", "type": "text", "x": 48, "y": 220, "label": "cookie OK → 200 order taken for mina", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "forged note in the basket", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120, "tone": "red", "fill": "solid"}], "note": "Carrying the note to shop 1, the browser attaches the **SameSite=None** card by itself. The server sees a valid cookie and ==takes it as mina's order==. A cookie can't say who wrote the note.", "guess": {"ask": "Which clues can the server use to spot the forged note? (all)", "choices": ["Origin header", "CSRF token", "cookie value"], "answer": ["Origin header", "CSRF token"]}}, {"title": "stopping CSRF", "remove": ["form", "formt", "formn"], "add": [{"id": "evil", "type": "text", "x": 478, "y": 82, "label": "a shop run by an attacker", "tone": "mute", "size": 18}, {"id": "arr", "type": "arrow", "x": 600, "y": 326, "x2": 400, "y2": 254}, {"id": "gapr", "type": "text", "x": 540, "y": 290, "label": "the note goes, no cookie", "tone": "blue", "size": 18}, {"id": "orderv", "type": "text", "x": 48, "y": 220, "label": "cookie ✕ · Origin ✕ · token ✕ → no", "tone": "blue", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120, "tone": "gray"}, {"id": "c2", "type": "text", "x": 374, "y": 496, "label": "SameSite=Lax", "tone": "blue", "size": 18}], "note": "Three layers stop it. Make the card **SameSite=Lax** and it won't ride on another site's POST. The server checks the `Origin` header (evil.example), and the missing **CSRF token** that only shop 1's own forms carry. Any one alone refuses it."}, {"title": "XSS 1: the sticker", "remove": ["arr", "gapr", "orderv"], "add": [{"id": "sticker", "type": "text", "x": 48, "y": 146, "label": "<script>steal()</script>", "tone": "red", "size": 18}, {"id": "evil", "type": "text", "x": 478, "y": 82, "label": "the attacker posts on shop 1's board", "tone": "red", "size": 18}, {"id": "t2l0", "type": "text", "x": 576, "y": 426, "label": "arrived by a link", "size": 18}, {"id": "card", "type": "box", "x": 362, "y": 410, "w": 172, "h": 120}, {"id": "c2", "type": "text", "x": 374, "y": 496, "label": "SameSite=Lax", "size": 18}], "note": "Now the attacker leaves a comment on shop 1's board. The shop stores it and sends it out ==exactly as written==. It looks like text, but it's a **sticker** that turns into a command when the browser reads it.", "guess": {"ask": "When mina opens the board, what happens to the sticker?", "choices": ["shown as text", "runs as code"], "answer": ["runs as code"]}}, {"title": "XSS 2: read aloud", "add": [{"id": "evil", "type": "text", "x": 478, "y": 82, "label": "a shop run by an attacker", "tone": "mute", "size": 18}, {"id": "arr", "type": "arrow", "x": 180, "y": 326, "x2": 180, "y2": 254, "tone": "red"}, {"id": "arr2", "type": "arrow", "x": 330, "y": 326, "x2": 560, "y2": 254, "tone": "red"}, {"id": "gapr", "type": "text", "x": 600, "y": 290, "label": "sends what it read away", "tone": "red", "size": 18}, {"id": "orderv", "type": "text", "x": 48, "y": 220, "label": "200 order taken for mina", "tone": "red", "size": 18}, {"id": "t1l0", "type": "text", "x": 48, "y": 426, "label": "runs as shop.example", "tone": "red", "size": 18}, {"id": "t1l1", "type": "text", "x": 48, "y": 456, "label": "reads localStorage ✓", "tone": "red", "size": 18}, {"id": "t1l2", "type": "text", "x": 48, "y": 486, "label": "orders as mina ✓", "tone": "red", "size": 18}, {"id": "t1l3", "type": "text", "x": 48, "y": 516, "label": "can't read sid (HttpOnly)", "size": 18}, {"id": "c1", "type": "text", "x": 374, "y": 466, "label": "HttpOnly", "tone": "blue", "size": 18}], "note": "When mina opens the board, the browser reads the sticker as code. The script runs **as shop 1's origin**, so the same-origin policy can't help. It reads localStorage and sends an order as mina. Only the HttpOnly sid stays unreadable.", "guess": {"ask": "Which defense turns the sticker into plain text?", "choices": ["output escaping", "HttpOnly", "SameSite"], "answer": ["output escaping"]}}, {"title": "stopping XSS", "remove": ["arr", "arr2", "gapr", "orderv"], "add": [{"id": "sticker", "type": "text", "x": 48, "y": 146, "label": "&lt;script&gt;steal()&lt;/script&gt;", "tone": "blue", "size": 18}, {"id": "t1l0", "type": "text", "x": 48, "y": 426, "label": "shown as plain text", "size": 18}, {"id": "t1l1", "type": "text", "x": 48, "y": 456, "label": "<script>steal()</script>", "tone": "blue", "size": 18}, {"id": "t1l2", "type": "text", "x": 48, "y": 486, "label": "CSP: no inline scripts", "size": 18}, {"id": "t1l3", "type": "text", "x": 48, "y": 516, "label": "HttpOnly: sid unreadable", "size": 18}], "note": "With **output escaping**, `<` goes out as `&lt;` and the sticker shows up as plain text. CSP is a second wall that blocks inline scripts that slip through anyway, and HttpOnly a third that stops session ID theft."}]}
```
:::

The top row is the two shops; below is mina's browser, with the cookie pocket in the small middle box. Red marks where an attack passes; blue marks a defense at work. The behavior in the picture was checked with headless Chromium 148 against the two made-up shops faked on my own machine. The forged POST carried a `SameSite=None` cookie and lost it under `Lax`. The stored script ran as the `https://shop.example` origin and read localStorage, but couldn't read the HttpOnly cookie.

**CORS in one paragraph.** If shop 1 wants only a partner shop (`https://partner.example`) to read its responses, it adds the header `Access-Control-Allow-Origin: https://partner.example`. For requests that carry cookies, the header `Access-Control-Allow-Credentials: true` must be there too, and then the allowed origin can't be the `*` wildcard (MDN). If a request isn't a "simple request" (method GET, HEAD or POST, a form or plain-text content type, and no special headers added by hand), the browser sends a preflight before it. Testing with two servers on my machine: a JSON PUT from another origin sent the `OPTIONS` request first, and without permission the real request never went out at all. A simple POST, on the other hand, **reached** the server even without permission; only its response was unreadable. CORS is a door that opens reading, not a lock that stops sending.

Let's do the output escaping that turns the sticker back into text, with Python's standard library. The `html.parser` module reads the result like a browser, so we can also see which tags appear.

```python
import html
from html.parser import HTMLParser

class Tags(HTMLParser):                         # read it like a browser and collect tag and attribute names
    def __init__(self, page):
        super().__init__()
        self.found = []
        self.feed(page)
    def handle_starttag(self, tag, attrs):
        names = ", ".join(a for a, _ in attrs)
        self.found.append(f"{tag}({names})" if names else tag)

comment = "<script>steal()</script>"           # a comment left by the attacker (a made-up function name)
raw = "<li>" + comment + "</li>"                # pasted in as is
safe = "<li>" + html.escape(comment) + "</li>"  # escaped first
for page in [raw, safe]:
    print(page, "→ tags:", " ".join(Tags(page).found))

name = '" autofocus onfocus="steal()'           # text headed for an attribute value
for page in ['<input value="' + html.escape(name, quote=False) + '">',   # quotes left alone
             '<input value="' + html.escape(name) + '">']:               # quotes escaped too
    print(page, "→ tags:", " ".join(Tags(page).found))
```

Output

```text
<li><script>steal()</script></li> → tags: li script
<li>&lt;script&gt;steal()&lt;/script&gt;</li> → tags: li
<input value="" autofocus onfocus="steal()"> → tags: input(value, autofocus, onfocus)
<input value="&quot; autofocus onfocus=&quot;steal()"> → tags: input(value)
```

The comment pasted in as is creates an extra script tag. The escaped one adds no tags and shows up only as text. The last two lines are an attribute value. Leave the quotes alone and the text closes the value early and creates new attributes such as `onfocus`. That's why OWASP stresses that escaping differs for the HTML body, attribute values, scripts, CSS and URLs.

## Why it works

1. Many sites live in one browser. If any page could freely read other origins' responses, any page could read your mail and your balance. So **reading** is blocked by default.
2. But the web grew up on linking to other sites, sending forms and embedding images. Blocking all of that would break the web. So **sending** and embedding are typically allowed.
3. Cookies attach by looking at the destination address, not at who started the request. So your cookie rides on requests someone else started, and that is CSRF. The `SameSite` attribute adds "who started it?" to the cookie rules.
4. The same-origin policy decides a script's origin by **which page it runs in**. Even a script the attacker wrote is `shop.example` code once it runs inside a `shop.example` page. So the wall is useless against XSS; the script must be kept from getting in at all, at output time.
5. CORS is a door the server puts in the wall. It exists to open reading, so it can't stop sending, and it can't be a CSRF defense.

::: why
Both attacks share one root. The browser grants trust by origin and site: XSS brings code **inside** a trusted origin, and CSRF uses the fact that the mark of trust (the cookie) attaches by itself to a request started outside.
:::

## Where it breaks

- **One XSS breaks every CSRF defense**: that's OWASP's warning. A script inside the page can read the hidden CSRF token, and its requests are same-site, so SameSite lets them through.
- **HttpOnly only limits the damage**: it stops theft of the cookie's value, but not a script in that page sending requests as the user. OWASP says cookie attributes try to limit the impact of XSS but don't prevent the malicious content from running.
- **Tokens in localStorage**: one XSS reads them as they are. The script in the picture read localStorage too.
- **Escaping depends on where the text goes**: escaping meant for the HTML body won't protect a URL or a script. If users must be allowed HTML formatting, use a proven HTML sanitizer instead of escaping; OWASP recommends DOMPurify.
- **CSP is the second wall**: MDN and OWASP both say CSP doesn't replace escaping output and sanitizing input. It limits the damage where you missed a spot.
- **Never make a state-changing GET**: `Lax` sends cookies on GET navigations that arrive by a link from another site. Take orders by GET and a single link becomes a CSRF. OWASP also says not to use GET for state-changing operations.
- **Don't rely on SameSite alone**: browsers treat a missing value differently, and SameSite can't filter requests started on another subdomain of the same site. OWASP treats SameSite as defense in depth, used together with tokens.
- **When there's no `Origin` header**: OWASP says to check the `Referer` header instead, and if neither is there, to accept the request only when another defense, such as a valid token, passes.

Below is a tiny checker that lets the order desk spot forged notes. It looks at the cookie, the `Origin` header and the CSRF token in turn. The `hmac.compare_digest` function compares tokens without leaking the value through how long the comparison takes.

```python
import hmac, secrets

SITE = "https://shop.example"
SESSIONS = {}                                   # session ID -> the user and that session's CSRF token

def login(user):
    sid = secrets.token_urlsafe(16)
    SESSIONS[sid] = {"user": user, "csrf": secrets.token_urlsafe(32)}
    return sid

def check(req):
    """Decide, step by step, whether to accept one order (POST /order)."""
    sess = SESSIONS.get(req["cookies"].get("sid"))
    if sess is None:
        return "401 no login cookie"
    origin = req["headers"].get("Origin")
    if origin is not None and origin != SITE:
        return f"403 came from another origin ({origin})"
    if not hmac.compare_digest(req["form"].get("csrf", ""), sess["csrf"]):
        return "403 CSRF token missing or wrong"
    return f"200 order taken for {sess['user']}"

sid = login("mina")
token = SESSIONS[sid]["csrf"]                    # shop.example hides this only in its own forms

requests = {
    "the shop's own form": {"cookies": {"sid": sid}, "headers": {"Origin": SITE}, "form": {"item": "book", "csrf": token}},
    "evil form, cookie rides": {"cookies": {"sid": sid}, "headers": {"Origin": "https://evil.example"}, "form": {"item": "pricey"}},
    "no Origin, no token": {"cookies": {"sid": sid}, "headers": {}, "form": {"item": "pricey"}},
    "made-up token": {"cookies": {"sid": sid}, "headers": {}, "form": {"item": "pricey", "csrf": "A" * 43}},
    "SameSite=Lax drops the cookie": {"cookies": {}, "headers": {"Origin": "https://evil.example"}, "form": {"item": "pricey"}},
}
for name, req in requests.items():
    print(f"{name}: {check(req)}")
```

Output

```text
the shop's own form: 200 order taken for mina
evil form, cookie rides: 403 came from another origin (https://evil.example)
no Origin, no token: 403 CSRF token missing or wrong
made-up token: 403 CSRF token missing or wrong
SameSite=Lax drops the cookie: 401 no login cookie
```

The token is new on every run, but it's never printed, so the output never changes. Because of the same-origin policy, the rogue shop can't read shop 1's form to copy the token. That wall is exactly why this checker works.

## Compared with

:::: compare
::: col
**XSS: someone else's code inside**

The attack code runs **inside** the site, as the site's origin. It can read and send anything. Defenses: output escaping, HTML sanitizing, CSP, and HttpOnly to limit the damage.
:::
::: col
**CSRF: a forged note from outside**

The attacking site stays **outside**, so it can't read responses; it can only send. Defenses: SameSite cookies, CSRF tokens, checking `Origin`, and never making a state-changing GET.
:::
::::

Four rules that look alike differ in what they look at and what they decide.

| Rule | Looks at | Decides | Who turns it on |
|---|---|---|---|
| Same-origin policy | origin | whether a script may read another origin's response | the browser (always on) |
| CORS | origin | whether the server allows that read | the server (response headers) |
| SameSite | site | whether cookies ride on requests other sites start | the server (cookie attribute) |
| CSRF token | session | whether the request came from our own form | the server (form and check) |

::: fold
**If you know JavaScript**

DOM-based XSS usually comes from one line like this. The results below were checked in headless Chromium.

```javascript
const comment = "<img src=x onerror=\"steal()\">";   // text a user wrote (a made-up function name)

box.textContent = comment;  // shown as plain text: safe
box.innerHTML = comment;    // parsed as HTML, so onerror runs: dangerous
```

MDN says a script tag inserted through the `innerHTML` property doesn't run. But there are many other ways in, like the `onerror` above, so for plain text it says to use the `textContent` property. OWASP likewise says to avoid unsafe sinks like `innerHTML` and use `textContent` or `value` instead. Frameworks like React escape values you insert as `{comment}` automatically, but escape hatches like `dangerouslySetInnerHTML` switch that protection off.

On the CORS side, a request that carries cookies looks like this.

```javascript
// on a page at https://partner.example
const r = await fetch("https://shop.example/me", { credentials: "include" });
// r.json() is readable only if shop.example's response has
// Access-Control-Allow-Origin: https://partner.example and Access-Control-Allow-Credentials: true
```

Without permission the Promise rejects with a `TypeError`, and the reason shows up only in the console (MDN).
:::

## Check yourself

::: check
Compared with `https://shop.example`, are `https://shop.example:443/cart`, `http://shop.example/` and `https://api.shop.example/` the same origin? The same site?

The first is the same origin and the same site: 443 is the default https port, so writing it changes nothing. The second has a different scheme, so it's a different origin and a different site. The third has a different host, so it's a different origin, but its registrable domain matches, so it's the same site.
:::

::: check
"Our server never sends CORS permission headers, so CSRF is blocked too." Explain in your own words why that's wrong.

CORS blocks scripts from another origin **reading** responses. A simple POST sent by a form reaches the server without any permission header, and the cookies ride along whenever their SameSite value allows it. CSRF never needs to read the response, so you need separate defenses: SameSite, CSRF tokens, checking `Origin`.
:::

::: check
Rebuild it without looking: draw the two shops and the browser, and mark three layers of defense along the forged note's path to the order desk. Then mark three layers along the path where the sticker runs.

The CSRF path: SameSite where the cookie gets attached, an `Origin` check at the desk, and a CSRF token check at the same desk. The XSS path: output escaping where the board sends its text to the screen, CSP where the browser is about to run a script, and HttpOnly in the cookie pocket.
:::
