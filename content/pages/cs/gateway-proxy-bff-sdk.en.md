---
{
  "title": "API Gateway, Reverse Proxy, BFF and SDK",
  "summary": "Tell five look-alikes apart by asking whether a part ends the request, passes it on, or swaps the keys on the way."
}
---
## Why bother?

Someone looks at a server you built and asks, "So that's a gateway, right?" What do you say? Does a server become a gateway once a few of its endpoints pass requests on to another server? If you hand out a library that helps people sign in, is that a proxy?

Gateways, reverse proxies, BFFs and SDKs all sit "between two programs", so people mix the names up. Loose names cause two problems. You either inflate a small server into a gateway, or you miss the part that really plays the gateway role. Rules such as authentication, limits and audit logs tend to go missing from the part you missed.

This page pins down five names with official definitions first, then gives you **five questions** you can hold up against any system. After that we classify one made-up internal platform, part by part.

## Names first

- **Intermediary**: a program that lets an HTTP request travel through a chain of connections. The HTTP specification (RFC 9110 §3.7) splits the common forms into three: proxy, gateway and tunnel.
- **Origin server**: a program that can originate authoritative responses for a given resource (RFC 9110 §3.6). It's where a request ends.
- **API server**: on this page, an origin server that runs business logic to make the answer. Business logic is the service's own rules: choosing which tests to run, checking who owns an order, and so on.
- **Reverse proxy**: an intermediary that stands in front of servers, receives requests on their behalf and passes them to the servers behind it (upstream). RFC 9110 calls it a **gateway** and notes it's "a.k.a. reverse proxy". To the client it looks like the origin server, but it translates the requests it receives and forwards them inward. It's commonly used for load balancing, TLS termination and caching. NGINX, for example, picks servers in turn (round robin) when it forwards to a group, unless told otherwise.
- **Forward proxy**: what RFC 9110 simply calls a "proxy": an intermediary that **the client chooses** through its own configuration. A reverse proxy is set up by the server side; a forward proxy is picked by the sender.
- **API gateway**: **one entrance** in front of many backend APIs. The Azure Architecture Center describes it as routing requests to the right services like a reverse proxy, while also taking on **cross-cutting concerns** such as authentication, TLS termination and rate limiting. Cross-cutting concerns are jobs every service needs in the same way. Kong also lists request and response transformation and logging, and Azure API Management attaches a stored access token to requests it forwards to an outside service. That last one is often called credential injection. AWS calls API Gateway the "front door" to your backend services' data and business logic: the business logic sits behind the door. The Azure guidance agrees: "Never offload business logic to the gateway."
- **Egress gateway**: the exit that every request **leaving** a system passes through. The Istio docs describe it as defining exit points from the mesh.
- **BFF (Backend for Frontend)**: a backend built **for one frontend only**. Sam Newman defines it as "one backend per user experience" instead of a general-purpose API backend, typically maintained by the same team as that user interface. It calls several services on the screen's behalf (aggregation) and returns data shaped for that screen. IETF RFC 10017 (August 2026) defines the BFF of a browser app as an **OAuth client**: the BFF keeps the tokens on the server side, and the browser holds only a cookie session.
- **Authentication SDK**: SDK stands for Software Development Kit. An auth SDK is a library that runs **inside the calling app**: it signs in, keeps the tokens and attaches them to the requests you send. Microsoft's MSAL is a well-known one; it keeps a token cache and refreshes tokens that are close to expiring. It never receives anyone else's requests, so **it forwards nothing**.

Picture an office building. **A reverse proxy is the front desk in the lobby**: visitors tell the desk where they're going, and the desk sends them to the right floor. It doesn't do the work. **An API gateway is a front desk with a security gate**: it checks badges, counts visitors, writes a visitor log and taps the card that opens the inner doors for you. **A BFF is a personal assistant to one executive**: it holds the boss's keys and runs around the departments to bring back only what's needed. **An auth SDK is the card wallet in your pocket**: it taps your own card when you go through a door, and never takes in anyone else's mail. **The API server is the office where the work actually happens**, and **an egress gateway is the mail room**: all outgoing mail passes through it, gets the company stamp and goes into the dispatch log.

## Where we start

Here is a made-up internal test platform with four parts.

| Part | What it does |
|---|---|
| Test server (`qa-api`) | On `POST /jobs` it picks tests and runs them as a job. A few endpoints, such as `GET /issues/*`, are passed almost unchanged to the internal issue tracker |
| Auth SDK (`qa-sdk`) | A library other internal tools import. It attaches the token it got at sign-in to requests going to the test server |
| Egress proxy (`egress-proxy`) | Every outgoing request from the test server passes through it. It removes the internal service token, attaches the outside API's real key, and writes one audit line |
| Outside messenger API | A service outside the company that gets a notice when a job finishes. Its real key lives only in the egress proxy's vault |

Three requests arrive one after another: a job request from a tool, an issue lookup from a tool, and a notice the test server sends out while a job runs.

## Step by step

The rule: **for every part, or rather every endpoint, ask the five questions in order.**

1. Does it run business logic?
2. Does the request end here (is it the final destination)?
3. Does it hold or swap credentials?
4. Does it pass the request on mostly unchanged?
5. Who calls it, to reach what?

::: sketch
```json
{"caption": "Five questions classify a made-up test platform: the test server is an API server, the egress proxy is the gateway", "kind": "frames", "width": 940, "height": 650, "frames": [{"title": "start", "add": [{"id": "tool", "type": "box", "x": 20, "y": 40, "w": 150, "h": 230}, {"id": "tool_t", "type": "text", "x": 32, "y": 64, "label": "dev tool", "size": 19}, {"id": "sdk", "type": "box", "x": 32, "y": 96, "w": 126, "h": 96, "label": "auth SDK", "size": 19}, {"id": "api", "type": "box", "x": 320, "y": 40, "w": 280, "h": 240}, {"id": "api_t", "type": "text", "x": 334, "y": 64, "label": "test server qa-api", "size": 19}, {"id": "epA", "type": "box", "x": 334, "y": 90, "w": 252, "h": 44, "label": "GET /issues/* relay", "size": 18}, {"id": "epB", "type": "box", "x": 334, "y": 150, "w": 252, "h": 44, "label": "POST /jobs work", "size": 18}, {"id": "tracker", "type": "box", "x": 720, "y": 90, "w": 200, "h": 44, "label": "issue tracker", "size": 19}, {"id": "egress", "type": "box", "x": 720, "y": 220, "w": 200, "h": 44, "label": "egress proxy", "size": 19}, {"id": "msg", "type": "box", "x": 720, "y": 300, "w": 200, "h": 44, "label": "messenger API", "size": 19}, {"id": "side", "type": "box", "x": 560, "y": 360, "w": 360, "h": 130}, {"id": "side_t", "type": "text", "x": 576, "y": 384, "label": "egress proxy: vault and log", "size": 18}, {"id": "vault", "type": "text", "x": 576, "y": 424, "label": "vault: messenger key msg-key", "size": 18}, {"id": "audit", "type": "text", "x": 576, "y": 460, "label": "log: empty so far", "size": 18}, {"id": "head", "type": "text", "x": 20, "y": 512, "label": "verdicts  ①logic ②destination ③credentials ④forwards as is", "size": 18}, {"id": "card", "type": "box", "x": 20, "y": 360, "w": 520, "h": 130, "tone": "yellow", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "request card: none yet", "size": 19}], "note": "A made-up internal test platform. On the left, an internal dev tool with an auth SDK inside; in the middle, the test server; on the right, the issue tracker, the egress proxy and an outside messenger API. The messenger's real key lives ==only in the egress proxy's vault==.", "guess": {"ask": "When the tool calls the test server, who attaches the token?", "choices": ["the SDK in the tool", "the test server", "the egress proxy"], "answer": ["the SDK in the tool"]}}, {"title": "① the SDK adds a token", "add": [{"id": "sdk", "type": "box", "x": 32, "y": 96, "w": 126, "h": 96, "label": "auth SDK", "tone": "red", "size": 19}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "card ①: inside the dev tool", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "POST /jobs  {suite: login}", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "+ Authorization: Bearer tok-A ← the SDK", "size": 18}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "⑤ the tool wants tests run", "size": 18}, {"id": "r_sdk", "type": "text", "x": 20, "y": 544, "label": "auth SDK: ①✕ ②✕ ③adds own token ④nothing to pass → library", "size": 18, "tone": "red"}], "note": "When the tool's code calls an SDK function, the SDK attaches the token it got at sign-in (**tok-A**). The SDK is a function running ==inside== the tool, so it never receives anyone else's request. It forwards nothing: a library, not an intermediary.", "guess": {"ask": "What does the test server do with POST /jobs?", "choices": ["runs the tests itself", "forwards it elsewhere"], "answer": ["runs the tests itself"]}}, {"title": "② job request", "add": [{"id": "sdk", "type": "box", "x": 32, "y": 96, "w": 126, "h": 96, "label": "auth SDK", "size": 19}, {"id": "epB", "type": "box", "x": 334, "y": 150, "w": 252, "h": 44, "label": "POST /jobs work", "tone": "red", "size": 18}, {"id": "job", "type": "box", "x": 334, "y": 220, "w": 252, "h": 44, "label": "job-7 running", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "a_jobs", "type": "arrow", "x": 170, "y": 172, "x2": 334, "y2": 172, "size": 18, "label": "job", "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "card ②: tool → test server", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "POST /jobs ends at the test server", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "answer: 202, job number job-7", "size": 18}, {"id": "r_sdk", "type": "text", "x": 20, "y": 544, "label": "auth SDK: ①✕ ②✕ ③adds own token ④nothing to pass → library", "size": 18}, {"id": "r_jobs", "type": "text", "x": 20, "y": 574, "label": "POST /jobs: ①○ ②○ ③checks the token ④✕ → API server", "size": 18, "tone": "red"}], "note": "The request ==ends== at the test server's POST /jobs endpoint. The server picks which tests to run and creates a job (**job-7**). It runs business logic and is the final destination, so this endpoint is an API server. The work is long, so it answers 202 with just the job number.", "guess": {"ask": "Who makes the answer to GET /issues/42?", "choices": ["the test server", "the issue tracker"], "answer": ["the issue tracker"]}}, {"title": "③ issue lookup", "add": [{"id": "epA", "type": "box", "x": 334, "y": 90, "w": 252, "h": 44, "label": "GET /issues/* relay", "tone": "red", "size": 18}, {"id": "epB", "type": "box", "x": 334, "y": 150, "w": 252, "h": 44, "label": "POST /jobs work", "size": 18}, {"id": "tracker", "type": "box", "x": 720, "y": 90, "w": 200, "h": 44, "label": "issue tracker", "tone": "red", "size": 19}, {"id": "a_jobs", "type": "arrow", "x": 170, "y": 172, "x2": 334, "y2": 172, "size": 18, "label": "job", "tone": "gray"}, {"id": "a_issues", "type": "arrow", "x": 170, "y": 112, "x2": 334, "y2": 112, "size": 18, "label": "issue", "tone": "red"}, {"id": "a_fwd", "type": "arrow", "x": 586, "y": 112, "x2": 720, "y2": 112, "size": 18, "label": "as is", "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "card ③: tool → server → tracker", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "GET /issues/42  almost as is (+Via)", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "the issue tracker makes the answer", "size": 18}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "⑤ the tool wants to reach the tracker", "size": 18}, {"id": "r_jobs", "type": "text", "x": 20, "y": 574, "label": "POST /jobs: ①○ ②○ ③checks the token ④✕ → API server", "size": 18}, {"id": "r_issues", "type": "text", "x": 20, "y": 604, "label": "GET /issues/*: ①✕ ②✕ ③✕ ④○ → this part is gateway-like", "size": 18, "tone": "red"}], "note": "Another endpoint on the same server. Here the test server ==uses no business logic== and passes the request almost unchanged to the issue tracker, which makes the answer. Looked at alone, this endpoint acts like a reverse proxy, that is, a gateway.", "guess": {"ask": "For the notice, who holds the messenger's real key?", "choices": ["the test server", "the egress proxy", "the dev tool"], "answer": ["the egress proxy"]}}, {"title": "④ an outbound notice", "add": [{"id": "epA", "type": "box", "x": 334, "y": 90, "w": 252, "h": 44, "label": "GET /issues/* relay", "size": 18}, {"id": "tracker", "type": "box", "x": 720, "y": 90, "w": 200, "h": 44, "label": "issue tracker", "size": 19}, {"id": "job", "type": "box", "x": 334, "y": 220, "w": 252, "h": 44, "label": "job-7 done, notify", "tone": "red", "size": 18}, {"id": "a_issues", "type": "arrow", "x": 170, "y": 112, "x2": 334, "y2": 112, "size": 18, "label": "issue", "tone": "gray"}, {"id": "a_fwd", "type": "arrow", "x": 586, "y": 112, "x2": 720, "y2": 112, "size": 18, "label": "as is", "tone": "gray"}, {"id": "a_out", "type": "arrow", "x": 586, "y": 242, "x2": 720, "y2": 242, "size": 18, "label": "notify", "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "card ④: test server → egress proxy", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "POST /messages  \"job-7 passed\"", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "Authorization: Bearer svc-qa (internal)", "size": 18}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "⑤ the test server wants the messenger", "size": 18}, {"id": "r_issues", "type": "text", "x": 20, "y": 604, "label": "GET /issues/*: ①✕ ②✕ ③✕ ④○ → this part is gateway-like", "size": 18}], "note": "The job is done, so the test server sends a notice to the messenger. It doesn't know the messenger key; it attaches only its internal service token (**svc-qa**) and sends the request to the egress proxy. This time the test server is ==the caller==.", "guess": {"ask": "What does the egress proxy swap in the request?", "choices": ["the message body", "the credentials"], "answer": ["the credentials"]}}, {"title": "⑤ key swap and log", "add": [{"id": "egress", "type": "box", "x": 720, "y": 220, "w": 200, "h": 44, "label": "egress proxy", "tone": "red", "size": 19}, {"id": "msg", "type": "box", "x": 720, "y": 300, "w": 200, "h": 44, "label": "messenger API", "tone": "red", "size": 19}, {"id": "vault", "type": "text", "x": 576, "y": 424, "label": "vault: msg-key attached", "size": 18, "tone": "red"}, {"id": "audit", "type": "text", "x": 576, "y": 460, "label": "log: job-7 → messenger 200", "size": 18, "tone": "red"}, {"id": "job", "type": "box", "x": 334, "y": 220, "w": 252, "h": 44, "label": "job-7 done, notify", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "a_out", "type": "arrow", "x": 586, "y": 242, "x2": 720, "y2": 242, "size": 18, "label": "notify", "tone": "gray"}, {"id": "a_msg", "type": "arrow", "x": 820, "y": 264, "x2": 820, "y2": 300, "size": 18, "tone": "red"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "card ⑤: egress proxy → messenger", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "- Bearer svc-qa   + API key msg-key", "size": 18}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "body untouched, one audit line", "size": 18}, {"id": "r_egress", "type": "text", "x": 20, "y": 634, "label": "egress proxy: ①✕ ②✕ ③swaps keys ④○ + log → gateway", "size": 18, "tone": "red"}], "note": "The egress proxy removes the internal token and attaches ==the messenger key from its vault==. It leaves the body alone, writes one audit line, and forwards the request. No business logic, just swapping credentials and logging: this proxy is the platform's **gateway**."}, {"title": "summary", "remove": ["a_jobs", "a_issues", "a_fwd", "a_out", "a_msg"], "add": [{"id": "egress", "type": "box", "x": 720, "y": 220, "w": 200, "h": 44, "label": "egress proxy", "size": 19}, {"id": "msg", "type": "box", "x": 720, "y": 300, "w": 200, "h": 44, "label": "messenger API", "size": 19}, {"id": "vault", "type": "text", "x": 576, "y": 424, "label": "vault: msg-key attached", "size": 18}, {"id": "audit", "type": "text", "x": 576, "y": 460, "label": "log: job-7 → messenger 200", "size": 18}, {"id": "card", "type": "box", "x": 20, "y": 360, "w": 520, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 36, "y": 384, "label": "summary", "size": 19}, {"id": "c1", "type": "text", "x": 36, "y": 414, "label": "test server = API server (+ a few relays)", "size": 18, "tone": "blue"}, {"id": "c2", "type": "text", "x": 36, "y": 444, "label": "egress proxy = gateway (outbound)", "size": 18, "tone": "blue"}, {"id": "c3", "type": "text", "x": 36, "y": 474, "label": "SDK = library · no BFF in this picture", "size": 18, "tone": "blue"}, {"id": "r_jobs", "type": "text", "x": 20, "y": 574, "label": "POST /jobs: ①○ ②○ ③checks the token ④✕ → API server", "size": 18, "tone": "blue"}, {"id": "r_egress", "type": "text", "x": 20, "y": 634, "label": "egress proxy: ①✕ ②✕ ③swaps keys ④○ + log → gateway", "size": 18, "tone": "blue"}], "note": "Put the verdicts together. The test server is an ==API server==; only a few forwarding endpoints act like a gateway. The part to call a gateway is the egress proxy. The SDK is a library inside the tool, and since no server holds tokens for one screen, there is no BFF here."}]}
```
:::

The yellow card is the request moving right now, and the red arrow is the path it just took. Down below, the verdict table gains one row per part: its answers to the five questions and its name.

## Why it works

1. **HTTP allowed middlemen from the start.** RFC 9110 §3.7 says one request may pass through several connections before it reaches the origin server. Whatever their names, the things in the middle share one trait: they take and pass on. So "pass on or finish?" is the first fork.
2. **The passing-on spot is a good place for shared work.** If authentication, limits and logging happen once where every request passes, the services behind don't each need the same code. Azure calls this gateway offloading.
3. **Put business logic there and the entrance gets tied to the services.** Every time a service rule changed, you'd redeploy the gateway. That's why the Azure guidance says never to offload business logic to the gateway, and says the pattern may not fit when the gateway must contain service-specific logic.
4. **A BFF is tied to one screen on purpose.** That screen's team owns it and gathers and shapes data for it. In return, Azure says to keep shared features such as authorization and monitoring out of the BFF. RFC 10017 asks you to remember that the BFF becomes the screen's **OAuth client**, so you don't confuse it with API gateways or reverse proxies.
5. **An SDK never stands where requests come in.** It runs as functions inside the caller's process, so it isn't an intermediary. Both attach tokens, but a gateway attaches them to other people's requests and an SDK attaches them to your own.

::: why
Names come from **position and role**, not looks. Finishing the request makes it an API server; passing it on in front of many APIs while doing shared checks makes it an API gateway; passing it on with no checks makes it a reverse proxy; holding tokens and gathering data for one screen makes it a BFF; adding tokens from inside the caller makes it an SDK.
:::

## Where it breaks

- **Same word, two levels.** In RFC 9110, "gateway" is the HTTP-level term and means the same as reverse proxy. "API gateway" as a product or pattern adds policies such as authentication, limits and transformation on top. Say which meaning you intend and most confusion goes away.
- **Say the direction.** A middleman that the sender picks, like the egress proxy, is a forward proxy in HTTP terms and an egress gateway in architecture terms. Both are right, so add "inbound" or "outbound".
- **Judge endpoints, not boxes.** RFC 9110 §3.7 says a single intermediary might act as an origin server, proxy, gateway or tunnel depending on each request. The test server is exactly that: mostly an API server, with only its forwarding endpoints acting like a gateway.
- **Close the way around the gateway.** If the services behind it also accept requests that skipped the gateway, authentication, limits and logging all vanish on that path (Azure, Gateway Offloading).
- **Don't treat forwarded headers as proof of identity.** If a request can arrive without passing the gateway, anyone can write a header such as `X-User` that the gateway supposedly added. The link between the gateway and the service needs its own authentication too (same document).
- **A BFF that forwards anywhere leaks tokens.** RFC 10017 §6.1.3.6 says a BFF MUST forward only to destinations on an allowlist. Otherwise an attacker can point the BFF at their own server and collect the user's access token.
- **One entrance is one weak spot.** A gateway adds a hop to every request, so latency grows, and if it stops, everything behind it stops. Run several copies and size them for peak load.
- **502 and 504 come from middlemen.** 502 Bad Gateway means a gateway or proxy got an invalid response from the server behind it; 504 Gateway Timeout means it didn't get one in time (RFC 9110 §15.6.3, §15.6.5).

**When to split a gateway out of an API server.** A handful of forwarding endpoints on the test server is fine. But **once callers come to the test server mainly to reach the services behind it, not for its own features**, it's time to split. The signs below are a judgment drawn from the cautions in the Azure guidance (the entrance gets coupled to services, change bottlenecks, a single point of failure).

- Most incoming requests are ones it forwards.
- Every time another team's service changes, you edit the test server's forwarding routes and redeploy.
- The forwarding side starts to need shared rules of its own: authentication, limits, audit logs.
- The forwarding side needs a different scale or availability from the test-running side.

Then move the forwarding routes into a dedicated gateway and leave only test work on the test server.

## Compared with

Here are all five side by side, through the five questions.

| | Reverse proxy | API gateway | BFF | Auth SDK | API server |
|---|---|---|---|---|---|
| Runs where | in front of servers | one entrance for many APIs | a server for one screen | inside the calling app | a server |
| ① Business logic | none | none (you're told not to add it) | screen-only logic (gathering, shaping) | none | yes |
| ② Final destination | no | no (it answers refusals itself) | usually no (it calls APIs behind it) | no (it's the sender) | yes |
| ③ Credentials | usually not the user's (holds the server certificate if it ends TLS) | checks them, sometimes swaps them for the backend | holds user tokens, swaps the cookie for a token | receives your token, keeps it, attaches it | checks what it gets |
| ④ Passes on as is | yes | yes (after checks) | partly (may build a new response) | nothing to pass on | no |
| ⑤ Who calls, to reach what | clients, to reach "the site" | many clients, to reach many APIs behind | one screen, to reach its data | your code, to reach an API | clients, to use this server's features |

:::: compare
::: col
**API gateway**

An entrance many clients share. It does the same jobs for everyone: authentication, limits, logging. Azure counts it as a benefit that a dedicated team can own shared work that needs special expertise, such as security.
:::
::: col
**BFF**

A backend only one screen uses. It gathers several APIs to fit that screen and holds the user's tokens. That screen's team owns it.
:::
::::

A load balancer is worth comparing too. Kong explains that a traditional load balancer works at Layer 4 (TCP/UDP) and has no understanding of what a request contains. An API gateway reads the content to decide routes, authentication and limits; load balancing is one of its many jobs.

Let's line up the four in code. Each part prints what it removes from or adds to the request, and who answers directly. Real systems differ in order and count. The SDK isn't in this line: it lives on the sending side (a browser or a tool), not the receiving side.

```python
SESSIONS = {"s1": "tok-mina", "s2": "tok-old"}     # BFF: session in the cookie → that person's access token
TOKENS = {"tok-mina": "mina"}                       # live tokens → user (tok-old has expired)
ORDERS = {"7": {"owner": "mina", "item": "umbrella"}}  # only the API server has business data
log = []                                            # the gateway's log

def changes(before, after):                         # describe what was removed and added
    b, a = before["headers"], after["headers"]
    out = [f"-{k}" for k in b if k not in a] + [f"+{k}: {a[k]}" for k in a if k not in b]
    if before["path"] != after["path"]:
        out.append(f"(path {before['path']} → {after['path']})")
    return " ".join(out)

def reverse_proxy(req):        # stands in front of servers, takes and passes on
    out = {"path": req["path"], "headers": dict(req["headers"])}
    out["headers"].pop("Connection", None)          # drop the header meant for this hop only
    out["headers"]["Via"] = "1.1 front"             # leave a trace that we passed through
    return "forwards", out

def bff(req):                  # for one screen only: swaps the cookie for a token
    token = SESSIONS.get(req["headers"].get("Cookie", "").removeprefix("session="))
    if token is None:
        return "answers", (401, "please sign in")
    out = {"path": req["path"].removeprefix("/api"), "headers": dict(req["headers"])}
    del out["headers"]["Cookie"]
    out["headers"]["Authorization"] = "Bearer " + token
    return "forwards", out

def gateway(req):              # one entrance for many APIs: shared checks only
    user = TOKENS.get(req["headers"].get("Authorization", "").removeprefix("Bearer "))
    log.append(f"{req['path']} {user or '?'}")
    if user is None:
        return "answers", (401, "unknown token")
    out = {"path": req["path"], "headers": dict(req["headers"])}
    out["headers"]["X-Request-Id"] = f"r-{len(log)}"
    return "forwards", out

def api_server(req):           # the final destination: business rules make the answer
    user = TOKENS.get(req["headers"]["Authorization"].removeprefix("Bearer "))
    order = ORDERS.get(req["path"].split("/")[-1])
    if order is None or order["owner"] != user:     # someone else's order counts as missing
        return "answers", (404, "no such order")
    return "answers", (200, {"item": order["item"]})

CHAIN = [("reverse proxy", reverse_proxy), ("BFF", bff), ("API gateway", gateway), ("API server", api_server)]

def send(cookie):
    req = {"path": "/api/orders/7",
           "headers": {"Host": "shop.example", "Connection": "keep-alive", "Cookie": cookie}}
    for name, handler in CHAIN:
        kind, result = handler(req)
        if kind == "answers":
            print(f"  {name}: answers {result[0]} {result[1]}")
            return
        print(f"  {name}: forwards {changes(req, result)}")
        req = result

print("request 1: session s1")
send("session=s1")
print("request 2: session s2 (token expired)")
send("session=s2")
print("gateway log:", log)
```

Output

```text
request 1: session s1
  reverse proxy: forwards -Connection +Via: 1.1 front
  BFF: forwards -Cookie +Authorization: Bearer tok-mina (path /api/orders/7 → /orders/7)
  API gateway: forwards +X-Request-Id: r-1
  API server: answers 200 {'item': 'umbrella'}
request 2: session s2 (token expired)
  reverse proxy: forwards -Connection +Via: 1.1 front
  BFF: forwards -Cookie +Authorization: Bearer tok-old (path /api/orders/7 → /orders/7)
  API gateway: answers 401 unknown token
gateway log: ['/orders/7 mina', '/orders/7 ?']
```

The reverse proxy dropped the hop-only `Connection` header and added a `Via` header, which RFC 9110 asks intermediaries to do (§7.6.1, §7.6.3). Real NGINX, unless configured otherwise, also rewrites `Host` to the upstream's name and sets `Connection` to `close`. The BFF removed the cookie and attached a token, exactly the BFF's job in RFC 10017 §6.1.1. The gateway only logged and added a tracking number; the only answer it made itself was a refusal (401). The one part that answered with business data, the umbrella, is the API server.

::: fold
**If you know JavaScript**

A function that receives a request, tweaks it and passes it on, like Express middleware, is a proxy. A function that wraps `fetch` to add a token is an SDK. Both add headers, but the proxy receives someone else's request while the SDK builds the request you're about to send.

```javascript
// SDK: runs inside my app. It receives no requests; it adds a token to the ones I send.
function makeSdk(getToken, send) {
  return (path) => send({ path, headers: { Authorization: `Bearer ${getToken()}` } });
}

// Reverse proxy: receives someone else's request, tweaks it, passes it on.
function makeProxy(upstream) {
  return (req) => upstream({ ...req, headers: { ...req.headers, Via: "1.1 front" } });
}

// API server: makes the answer to the request it receives.
const apiServer = (req) => `200 ${req.path} ${JSON.stringify(req.headers)}`;

const call = makeSdk(() => "tok-mina", makeProxy(apiServer));
console.log(call("/orders/7"));
```

Output

```text
200 /orders/7 {"Authorization":"Bearer tok-mina","Via":"1.1 front"}
```
:::

## Check yourself

::: check
A server built just for a web screen takes the browser's cookie, finds the user's token in the session, removes the cookie, attaches the token and forwards the request to the orders API. Classify it with the five questions.

① No business logic. ② Not the final destination. ③ It holds user tokens and swaps the cookie for a token. ④ It passes the request on mostly unchanged. ⑤ One screen calls it to reach its own data. So it's a BFF.
:::

::: check
Someone asks, "The test server (`qa-api`) is a gateway, right?" Answer in two or three sentences.

"The test server is an API server that picks and runs test jobs. A few endpoints, like the issue lookup, pass requests on almost unchanged, so only that part acts like a gateway. The platform's gateway is the egress proxy, which swaps credentials on outgoing requests and writes an audit log."
:::

::: check
An auth SDK also attaches tokens to requests. Why isn't it a proxy or a gateway? Explain in your own words.

An SDK runs as functions inside the calling app. It never stands where other people's requests arrive, so it has nothing to pass on. A gateway attaches tokens to other people's requests while passing them on; an SDK attaches your token to the request you're about to send.
:::

::: check
Name at least two signs that it's time to move the test server's forwarding endpoints into a dedicated gateway.

Callers mostly come to the test server to reach services behind it. Most requests are forwarded ones. You edit forwarding routes and redeploy whenever another team's service changes. The forwarding side needs authentication, limits and audit logs. The forwarding side needs a different scale or availability.
:::
