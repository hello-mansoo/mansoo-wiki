---
{
  "title": "Cookies, Sessions and Browser Storage",
  "summary": "HTTP remembers nothing, so the browser hands back the cookies a server gave it, picked by rules, to carry state from request to request."
}
---
## Why bother?

You log in to a shop, put a book in your cart and move to another page. How does the server know the new request comes from the same person?

By default HTTP is **stateless** (MDN). Every request is handled on its own, and the server keeps no memory of the one before. With nothing else, you would log in again on every page and your cart would always be empty. Cookies were made to fill that gap. RFC 6265 introduces them as a way to let servers keep a stateful session over the mostly stateless HTTP protocol.

But the moment the browser holds something for a server, new questions appear. Which requests should carry it? May scripts in the page read it? When does it go away? This page walks through those rules one at a time. Login, tokens, XSS and CSRF all stand on them.

## Names first

- **Stateless**: the server keeps no memory between one request and the next.
- **HTTP cookie**: a small `name=value` pair a server leaves with the browser. It arrives with **attributes** that say when and where to send it back.
- **The `Set-Cookie` response header**: how a server says "please keep this cookie". One line per cookie; several cookies mean several lines (RFC 6265 §3).
- **The `Cookie` request header**: how the browser sends back the matching cookies, gathered on one line as `name=value; name=value`. The attributes are not sent back (§4.2.2).
- **Session cookie and persistent cookie**: with no expiry, a cookie is deleted when the browser session ends (a session cookie); with `Expires` or `Max-Age`, it lasts until then (a persistent cookie).
- **Server-side session**: the user's state (who they are, their cart) lives in a table on the server, and the cookie holds only a random number that finds their row, the **session identifier** (session ID).
- **Web Storage**: two places in the browser that store text. The `localStorage` area lasts until it's cleared; the `sessionStorage` area disappears when the tab closes. Neither is sent to the server on its own.
- **Origin**: the scheme (`http` or `https`), host and port of an address, taken together. Web Storage is kept separately per origin.
- **Site**: a wider scope set by the scheme and the registrable domain. A registrable domain is a public suffix (the part under which anyone can buy a name, such as `com` or `co.uk`) plus one more label. So the hosts `img.shop.example` and `shop.example` are different origins but the same site (MDN, Site).

The back of each cookie card carries these attributes.

- **`Domain`**: leave it out and the cookie goes back only to the host that set it, which is called a host-only cookie (RFC 6265 §4.1.2.3). Set it and the cookie goes to that domain and every subdomain, so setting it is actually wider (MDN). A server can't name someone else's domain, or a public suffix like `com`.
- **`Path`**: the cookie goes only when the request path is this path or below it. A cookie with `Path=/docs` goes to `/docs` and `/docs/Web/`, but not to `/docsets` or `/` (§5.1.4, MDN). Left out, it defaults to the folder of the address that set it.
- **`Expires` / `Max-Age`**: when to delete it. The `Expires` value is a date and the `Max-Age` value is seconds. If both are there, `Max-Age` wins (§4.1.2.2), and zero or less deletes the cookie at once. With neither, it's a session cookie.
- **`Secure`**: send it only over an encrypted connection (HTTPS) (§4.1.2.5). Browsers also stop `http:` pages from creating `Secure` cookies (MDN).
- **`HttpOnly`**: put it on HTTP requests only, and hide it from the ways page scripts read cookies (the RFC calls them non-HTTP APIs) (§4.1.2.6).
- **`SameSite`**: whether to send it on requests that started on another site. It isn't in RFC 6265; its revision draft (RFC 6265bis, not yet given an RFC number) and MDN define it like this.
  - `Strict`: only on requests that started on the same site.
  - `Lax`: same-site requests, plus moves from another site where you click a link and the address bar changes (a top-level navigation) using a safe method like GET.
  - `None`: on every request. It must come with `Secure`.

As an analogy, the browser is a **pocket**. A shop (the server) hands the customer a **card** (a cookie), and writes on the back: which shop, which floor, until when, only through locked corridors, only for staff, and whether to show it when you arrive from another shop. Each time the customer walks into a shop, they go through the pocket and show only the cards whose backs allow it.

## Where we start

You log in to a shop (`https://shop.example`), and the response carries three `Set-Cookie` lines. The values are short examples.

```http
Set-Cookie: sid=k3J9xQ; Path=/; Secure; HttpOnly; SameSite=Lax
Set-Cookie: lang=ko; Domain=shop.example; Path=/; Max-Age=2592000; SameSite=Lax
Set-Cookie: cart=3; Path=/cart; Secure; SameSite=Strict
```

| Card | Job | Where | Channel | Scripts | Other sites | Lifetime |
|---|---|---|---|---|---|---|
| sid=k3J9xQ | session ID (logged in) | shop.example only, everything under / | HTTPS only | can't read | Lax | this session |
| lang=ko | display language (Korean) | shop.example and subdomains, everything under / | any channel | can read | Lax | 30 days (2,592,000 s) |
| cart=3 | items in the cart | shop.example only, under /cart | HTTPS only | can read | Strict | this session |

Until the login request, the pocket (the cookie store) was empty. Now let's carry these three cards through seven requests and one script read, one at a time.

## Step by step

One rule. **On every request, the browser takes out each card and puts on the `Cookie` header only those that pass every rule on the back (Domain, Path, Secure, SameSite).** Cards with longer paths go first (RFC 6265 §5.4).

::: sketch
```json
{"caption": "Cookie cards in the browser's pocket: each request takes only the cards that pass Domain, Path, Secure and SameSite", "kind": "frames", "width": 880, "height": 540, "frames": [{"title": "start: empty pocket", "add": [{"id": "band", "type": "box", "x": 20, "y": 14, "w": 840, "h": 92}, {"id": "pocket", "type": "box", "x": 20, "y": 124, "w": 840, "h": 300}, {"id": "ptitle", "type": "text", "x": 40, "y": 148, "label": "the browser's pocket = cookie store", "size": 19}, {"id": "out", "type": "box", "x": 20, "y": 440, "w": 840, "h": 86}, {"id": "who", "type": "text", "x": 40, "y": 40, "label": "typed in the address bar to log in", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "POST https://shop.example/login", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "header sent with this request", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "(no Cookie header)", "size": 21}], "note": "Before logging in the pocket (the cookie store) is empty, so the first request has **no** `Cookie` header. From this request alone, the server can't tell who sent it."}, {"title": "three cards", "add": [{"id": "outh", "type": "text", "x": 40, "y": 464, "label": "header in the response", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Set-Cookie × 3 → three cards", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242}, {"id": "namesid", "type": "text", "x": 54, "y": 200, "label": "sid=k3J9xQ", "size": 22}, {"id": "sidr0", "type": "text", "x": 54, "y": 234, "label": "no Domain", "size": 18}, {"id": "sidr1", "type": "text", "x": 54, "y": 266, "label": "Path=/", "size": 18}, {"id": "sidr2", "type": "text", "x": 54, "y": 298, "label": "Secure", "size": 18}, {"id": "sidr3", "type": "text", "x": 54, "y": 330, "label": "HttpOnly", "size": 18}, {"id": "sidr4", "type": "text", "x": 54, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "sidr5", "type": "text", "x": 54, "y": 394, "label": "no expiry → session", "size": 18}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242}, {"id": "namelang", "type": "text", "x": 334, "y": 200, "label": "lang=ko", "size": 22}, {"id": "langr0", "type": "text", "x": 334, "y": 234, "label": "Domain=shop.example", "size": 18}, {"id": "langr1", "type": "text", "x": 334, "y": 266, "label": "Path=/", "size": 18}, {"id": "langr2", "type": "text", "x": 334, "y": 298, "label": "no Secure", "size": 18}, {"id": "langr3", "type": "text", "x": 334, "y": 330, "label": "no HttpOnly", "size": 18}, {"id": "langr4", "type": "text", "x": 334, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "langr5", "type": "text", "x": 334, "y": 394, "label": "Max-Age=30 days", "size": 18}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242}, {"id": "namecart", "type": "text", "x": 614, "y": 200, "label": "cart=3", "size": 22}, {"id": "cartr0", "type": "text", "x": 614, "y": 234, "label": "no Domain", "size": 18}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "size": 18}, {"id": "cartr2", "type": "text", "x": 614, "y": 298, "label": "Secure", "size": 18}, {"id": "cartr3", "type": "text", "x": 614, "y": 330, "label": "no HttpOnly", "size": 18}, {"id": "cartr4", "type": "text", "x": 614, "y": 362, "label": "SameSite=Strict", "size": 18}, {"id": "cartr5", "type": "text", "x": 614, "y": 394, "label": "no expiry → session", "size": 18}], "note": "The three `Set-Cookie` lines became **three cards**. Along with `name=value`, the pocket keeps what's on the back of each card: where it may go, over which channel, until when.", "guess": {"ask": "Typing https://shop.example/cart: which cards go?", "choices": ["sid", "lang", "cart"], "answer": ["sid", "lang", "cart"]}}, {"title": "request /cart", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "typed in the address bar", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/cart", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "header sent with this request", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: cart=3; sid=k3J9xQ; lang=ko", "tone": "blue", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}], "note": "All three cards pass, so ==all three go==. The card with the longer path (`cart`, `/cart`) comes first; the rest keep the order they arrived in. Only `name=value` is sent, never the attributes.", "guess": {"ask": "Going home (https://shop.example/): which card stays?", "choices": ["sid", "lang", "cart"], "answer": ["cart"]}}, {"title": "request /", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "back to the home page, same site", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: sid=k3J9xQ; lang=ko", "tone": "blue", "size": 21}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "tone": "red", "size": 18}], "note": "The `cart` card has **Path=/cart**, so it stays home for a request to `/`. A card's path matches only that path or paths below it.", "guess": {"ask": "Typing http://shop.example/cart instead: which cards go?", "choices": ["sid", "lang", "cart"], "answer": ["lang"]}}, {"title": "an http:// request", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "typed with http://", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET http://shop.example/cart", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: lang=ko", "tone": "blue", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "sidr2", "type": "text", "x": 54, "y": 298, "label": "Secure", "tone": "red", "size": 18}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "size": 18}, {"id": "cartr2", "type": "text", "x": 614, "y": 298, "label": "Secure", "tone": "red", "size": 18}], "note": "The same `/cart` address, but over unencrypted `http://`. The **Secure** cards `sid` and `cart` stay; only `lang` goes. On this road, anyone in the middle could read it."}, {"title": "image on a subdomain", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "an image inside a shop.example page", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://img.shop.example/logo.png", "size": 21}, {"id": "sidr0", "type": "text", "x": 54, "y": 234, "label": "no Domain", "tone": "red", "size": 18}, {"id": "sidr2", "type": "text", "x": 54, "y": 298, "label": "Secure", "size": 18}, {"id": "cartr0", "type": "text", "x": 614, "y": 234, "label": "no Domain", "tone": "red", "size": 18}, {"id": "cartr2", "type": "text", "x": 614, "y": 298, "label": "Secure", "size": 18}], "note": "`img.shop.example` is a different host. A card with **no Domain** goes only to the host that set it (`shop.example`). Only `lang`, with `Domain=shop.example`, reaches subdomains.", "guess": {"ask": "Arriving at /cart from a blog.example link: which go?", "choices": ["sid", "lang", "cart"], "answer": ["sid", "lang"]}}, {"title": "a link from another site", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "clicked a link in a blog.example post", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/cart", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: sid=k3J9xQ; lang=ko", "tone": "blue", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "sidr0", "type": "text", "x": 54, "y": 234, "label": "no Domain", "size": 18}, {"id": "cartr0", "type": "text", "x": 614, "y": 234, "label": "no Domain", "size": 18}, {"id": "cartr4", "type": "text", "x": 614, "y": 362, "label": "SameSite=Strict", "tone": "red", "size": 18}], "note": "It started on another site (`blog.example`), but it's a GET navigation that changes the address bar. `Lax` cards go; `cart`, with **SameSite=Strict**, stays.", "guess": {"ask": "A hidden form on evil.example POSTs to /order: which go?", "choices": ["sid", "lang", "cart", "none"], "answer": ["none"]}}, {"title": "a POST from another site", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "a hidden form on evil.example submits itself", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "POST https://shop.example/order", "size": 21}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "(no Cookie header)", "size": 21}, {"id": "cardsid", "type": "box", "x": 40, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "sidr4", "type": "text", "x": 54, "y": 362, "label": "SameSite=Lax", "tone": "red", "size": 18}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242, "tone": "gray"}, {"id": "langr4", "type": "text", "x": 334, "y": 362, "label": "SameSite=Lax", "tone": "red", "size": 18}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "tone": "red", "size": 18}, {"id": "cartr4", "type": "text", "x": 614, "y": 362, "label": "SameSite=Strict", "size": 18}], "note": "A **POST** started by another site. `Lax` cards don't ride on another site's POST, and `cart` already fails the path (`/order`). ==Nothing goes==. This is the scene that stops CSRF.", "guess": {"ask": "A script in the /cart page reads cookies: which is hidden?", "choices": ["sid", "lang", "cart"], "answer": ["sid"]}}, {"title": "a script reads", "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "a script in the shop.example/cart page", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "reading cookies (not a request)", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "what the script sees", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "cart=3; lang=ko", "tone": "blue", "size": 21}, {"id": "sidr3", "type": "text", "x": 54, "y": 330, "label": "HttpOnly", "tone": "red", "size": 18}, {"id": "sidr4", "type": "text", "x": 54, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "cardlang", "type": "box", "x": 320, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "langr4", "type": "text", "x": 334, "y": 362, "label": "SameSite=Lax", "size": 18}, {"id": "cardcart", "type": "box", "x": 600, "y": 170, "w": 250, "h": 242, "tone": "blue", "fill": "solid"}, {"id": "cartr1", "type": "text", "x": 614, "y": 266, "label": "Path=/cart", "size": 18}], "note": "Now it's not a request: a script in the page looks into the pocket. The **HttpOnly** card `sid` is invisible, so even an injected script (XSS) can't read the session ID.", "guess": {"ask": "After closing and reopening the browser, which card is left?", "choices": ["sid", "lang", "cart"], "answer": ["lang"]}}, {"title": "after a restart", "remove": ["cardsid", "namesid", "sidr0", "sidr1", "sidr2", "sidr3", "sidr4", "sidr5", "cardcart", "namecart", "cartr0", "cartr1", "cartr2", "cartr3", "cartr4", "cartr5"], "add": [{"id": "who", "type": "text", "x": 40, "y": 40, "label": "browser closed and reopened, address typed", "size": 19}, {"id": "req", "type": "text", "x": 40, "y": 78, "label": "GET https://shop.example/", "size": 21}, {"id": "outh", "type": "text", "x": 40, "y": 464, "label": "header sent with this request", "size": 18}, {"id": "outv", "type": "text", "x": 40, "y": 500, "label": "Cookie: lang=ko", "tone": "blue", "size": 21}, {"id": "gonesid", "type": "text", "x": 54, "y": 291, "label": "(gone: session ended)", "tone": "mute", "size": 18}, {"id": "langr5", "type": "text", "x": 334, "y": 394, "label": "Max-Age=30 days", "tone": "red", "size": 18}, {"id": "gonecart", "type": "text", "x": 614, "y": 291, "label": "(gone: session ended)", "tone": "mute", "size": 18}], "note": "`sid` and `cart` had no expiry, so they were deleted when the session ended. Only `lang`, with **Max-Age=30 days**, is left to go. Browsers that restore tabs may keep session cookies."}]}
```
:::

The top band says who sent this request and how, the middle is the cards in the pocket, and the bottom band is the header that actually went out. Blue cards rode along, gray cards stayed, and the red line is the rule that kept a card home. Except for the last scene (the restart), the headers in the picture match what headless Chromium 148 sent when given the same three cards and the same requests.

On the server side, Python's standard library module `http.cookies` can make and read these headers.

```python
from http.cookies import SimpleCookie

# server side: turn the three cards into Set-Cookie headers
jar = SimpleCookie()
jar["sid"] = "k3J9xQ"
jar["sid"].update({"path": "/", "secure": True, "httponly": True, "samesite": "Lax"})
jar["lang"] = "ko"
jar["lang"].update({"domain": "shop.example", "path": "/", "max-age": 60 * 60 * 24 * 30, "samesite": "Lax"})
jar["cart"] = "3"
jar["cart"].update({"path": "/cart", "secure": True, "samesite": "Strict"})
print(jar.output())                      # one Set-Cookie line per cookie (by name)

# server side: read the Cookie header the browser sent
got = SimpleCookie("cart=3; sid=k3J9xQ; lang=ko")
print({name: m.value for name, m in got.items()})
print("Did the Path attribute come back?", repr(got["sid"]["path"]))
```

Output

```text
Set-Cookie: cart=3; Path=/cart; SameSite=Strict; Secure
Set-Cookie: lang=ko; Domain=shop.example; Max-Age=2592000; Path=/; SameSite=Lax
Set-Cookie: sid=k3J9xQ; HttpOnly; Path=/; SameSite=Lax; Secure
{'cart': '3', 'sid': 'k3J9xQ', 'lang': 'ko'}
Did the Path attribute come back? ''
```

The attributes come out in a different order from the three lines above, but they mean the same. The last line is empty because the `Cookie` header carries no attributes: the server can't tell which path a returned card was meant for.

## Why it works

1. HTTP is stateless, so the fact "this is the same person as before" has to be brought back by the browser every time.
2. You can't ask a person to remember that on every click, so the browser attaches cookies to matching requests **by itself**.
3. Attached by itself also means attached to requests you didn't want. So attributes appeared that narrow the scope. `Domain` and `Path` narrow which addresses, `Secure` which channel, `SameSite` who started the request, `HttpOnly` who may read it, and `Expires` and `Max-Age` how long.
4. If the card said "I am mina", the customer could rewrite it. So a server-side session hands out only a hard-to-guess random number and keeps the real state in its own table. OWASP asks for session IDs with at least 64 bits of entropy (randomness), and says the value itself must be meaningless.
5. Web Storage makes the opposite trade. It's never attached on its own, so it can't sneak into a request someone else started, but any script running on the same origin can read it. That's why OWASP says not to keep session IDs or tokens there.

::: why
"Attached by itself" is both the convenience and the danger. Cookie attributes shrink the reach of that automatic delivery, and a server-side session makes sure the delivered card means nothing on its own.
:::

## Where it breaks

- **No split by port**: cookies are not isolated by port, nor by scheme (RFC 6265 §8.5). A server on another port of the same host gets the same cookies. That's different from Web Storage, which is per origin. This is why the `Secure` attribute, not the scheme, decides the channel.
- **Setting `Domain` widens it**: the moment you set it, the cookie goes to every subdomain. OWASP says not to set the `Domain` attribute on session cookies.
- **Session cookies may not go away**: the browser decides when "the session ends". Browsers that restore tabs on restart (session restoring) can keep session cookies alive indefinitely (MDN). Logging out only really ends when the server deletes the session from its table.
- **Always set a `SameSite` value**: left out, behavior differs by browser. Some browsers treat it as `Lax`, and in that looser default a cookie less than two minutes old still rides on another site's POST (MDN). A `None` value without `Secure` gets the cookie thrown away.
- **Size and count**: one cookie is usually limited to 4KB, and a domain to a number that varies by browser but is generally in the hundreds (MDN). Every matching request carries them all, so the more you add, the heavier requests get.
- **Change the session ID right after login**: reusing the number handed out before login allows session fixation, where an attacker plants a number in advance and gets the victim to log in with it. OWASP says to regenerate the session ID after any change of privilege level.
- **Web Storage traps**: every value is stored as text, so a number you put in comes back as a string. The `localStorage` area never expires, and the `sessionStorage` area is tied to one tab, so a new tab starts empty. Addresses on `http://` and on `https://` are different origins with separate storage. The HTML Standard notes there is no way to restrict storage by path (§12.4.2): if several people share one host, they can read each other's storage.

A tiny server-side session shows several of these at a glance. In the code below, one table in server memory is the whole session store.

```python
import secrets
from http.cookies import SimpleCookie

SESSIONS = {}                                  # server memory: session ID -> that person's state

def login(user):
    sid = secrets.token_urlsafe(16)            # 16 bytes = 128 random bits
    SESSIONS[sid] = {"user": user, "cart": []}
    return sid

def handle(cookie_header, add=None):           # session style: the card holds only a number
    card = SimpleCookie(cookie_header).get("sid")
    data = SESSIONS.get(card.value) if card else None
    if data is None:
        return "401 who are you?"
    if add:
        data["cart"].append(add)
    return f"200 hi {data['user']}, cart {data['cart']}"

def logout(cookie_header):
    SESSIONS.pop(SimpleCookie(cookie_header)["sid"].value, None)   # delete it from the server's table

def handle_naive(cookie_header):               # a server that trusts the name written on the card
    return f"200 welcome, {SimpleCookie(cookie_header)['user'].value}"

sid = login("mina")
print("session ID:", len(sid), "characters, different every run")
mine = f"sid={sid}"
print("1.", handle(mine, add="book"))
print("2.", handle(mine, add="pen"))
print("3.", handle("sid=" + "A" * 22))         # a made-up number
print("4.", handle("user=mina"))               # just a name, no number
logout(mine)
print("5.", handle(mine))                      # the same card after logout
print("6.", handle_naive("user=mina"))
print("7.", handle_naive("user=admin"))        # a card edited in the browser
```

Output

```text
session ID: 22 characters, different every run
1. 200 hi mina, cart ['book']
2. 200 hi mina, cart ['book', 'pen']
3. 401 who are you?
4. 401 who are you?
5. 401 who are you?
6. 200 welcome, mina
7. 200 welcome, admin
```

The cart piles up in the server's table, while the card holds only a 22-character number. A made-up number (line 3) and a card from before logout (line 5) aren't in the table, so they're refused. The server that lets the card carry the name (lines 6 and 7) believes it even when the customer rewrites it to `admin`.

## Compared with

| | Cookie | localStorage | sessionStorage |
|---|---|---|---|
| Sent to the server? | on every matching request, by itself | no | no |
| Kept apart by | Domain and Path (not by port) | origin | origin + tab |
| Lifetime | Expires/Max-Age, otherwise this session | until cleared | until the tab closes |
| Can page scripts read it? | not if HttpOnly | every script on the origin | every script on the origin |
| Size | usually 4KB per cookie | more than cookies | more than cookies |

The HTML Standard gives no number for Web Storage size; it only says to raise an error when the quota is exceeded. MDN recommends storage APIs such as Web Storage or IndexedDB, rather than cookies, for data the server doesn't need to receive.

:::: compare
::: col
**Server-side session**

The card holds a random number; the state sits in the server's table. Delete the row and it's over that instant, so logout and forced sign-out are easy. In exchange, the server must keep that table, and if there are several servers, they all have to see the same one.
:::
::: col
**Keeping state in the client**

Put the state itself in a cookie or in Web Storage. The server needs no table. But to stop edits you must attach a signature that only the server can make, and it's hard to take back a value already handed out. The JWT page covers this approach.
:::
::::

**Third-party cookies** deserve one paragraph. A cookie whose domain and scheme match the site in the address bar is a first-party cookie; any other is a third-party cookie (MDN). For example, if an article on a news site (`news.example`) contains an image or an iframe (another page embedded in the page) from an ad server (`ads.example`), those requests carry `ads.example` cookies and may create new ones. When the same ad server is embedded in many sites, it can follow one person from site to site. So Firefox, by default, gives each site its own cookie jar (Total Cookie Protection), and Safari turns on similar protections (ITP) by default. Chrome doesn't block them by default; it does in Incognito mode or when the user chooses to (MDN, checked 2026-12-22). There is also the `Partitioned` attribute (CHIPS), with which a cookie opts in to a separate jar per top-level site.

::: fold
**If you know JavaScript**

You can poke at cookies and Web Storage from the browser's developer console. The values in the comments were checked in headless Chromium on the page `https://shop.example/cart`, holding the three cards above.

```javascript
document.cookie;                       // "cart=3; lang=ko"  <- the HttpOnly sid is invisible
document.cookie = "theme=dark; Path=/; Max-Age=3600";   // adds one card, doesn't replace the rest
document.cookie;                       // "cart=3; lang=ko; theme=dark"
document.cookie = "sid=fake; Path=/";  // a script can't overwrite an HttpOnly card of the same name
document.cookie;                       // still "cart=3; lang=ko; theme=dark"

localStorage.setItem("n", 5);
typeof localStorage.getItem("n");      // "string": numbers are stored as text
sessionStorage.setItem("step", "2");   // visible in this tab only; a new tab gets null
```

When read, the `document.cookie` property shows only `name=value` pairs, like the `Cookie` header; when written, it takes one line like `Set-Cookie`. A script can't replace an existing HttpOnly cookie of the same name; that's a rule in RFC 6265 §5.3. And that any script on the origin can read `localStorage` is where the XSS story begins.
:::

## Check yourself

::: check
A shop (`https://shop.example`) sent `Set-Cookie: pref=1; Path=/admin; Secure`. Which of these requests carry it? `https://shop.example/admin/users`, `https://shop.example/administrator`, `http://shop.example/admin`, `https://m.shop.example/admin`

Only the first. The path `/administrator` doesn't match, because the character after `/admin` isn't a slash. The `http://` request misses out because of `Secure`, and the host `m.shop.example` because a cookie without `Domain` is host-only.
:::

::: check
Why does the card hold a 22-character random number instead of a name (`user=mina`)? Say it in your own words.

The card is in the customer's hands, so it can be rewritten. With a name on it, anyone could hand over `admin` instead. Rewriting a random number just produces a number that isn't in the server's table, and at 128 bits nobody can guess someone else's. Deleting the row also makes logout immediate.
:::

::: check
Rebuild it without looking: write the `Set-Cookie` line for a session ID cookie, and add one line per attribute saying what it prevents.

For example: `Set-Cookie: sid=<random number>; Path=/; Secure; HttpOnly; SameSite=Lax`. Leaving out `Domain` keeps it on this host. `Secure` stops leaks over unencrypted channels, `HttpOnly` stops scripts from reading it, and `SameSite=Lax` stops it from riding on POSTs started by other sites. With no expiry, it's a session cookie.
:::
