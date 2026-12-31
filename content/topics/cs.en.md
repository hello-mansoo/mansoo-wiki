## What you will learn

How does the code you write run inside the machine, and how does a request you send reach the server? This topic follows, one step at a time, how numbers are stored as bits, in what orders two threads of execution can fight over the same value, and the path one request takes through the network layers. On top of that, it shows how login and payments are really built.

## Suggested order

1. **Computer architecture**: binary and two's complement → [floating point](/wiki/cs/floating-point) → the memory hierarchy.
2. **Operating systems**: processes and threads → [race conditions and locks](/wiki/cs/race-condition-lock) → deadlock.
3. **Networks**: [layer models](/wiki/cs/network-layers) → [IP addresses, ports and CIDR](/wiki/cs/ip-port-cidr) → [TCP and UDP](/wiki/cs/tcp-udp) → [the TCP three-way handshake](/wiki/cs/tcp-handshake) → [HTTP requests and status codes](/wiki/cs/http) → [HTTPS and TLS](/wiki/cs/https-tls) → [tunneling](/wiki/cs/tunneling) → [DNS resolution](/wiki/cs/dns) → [what happens when you type a URL](/wiki/cs/url-to-page). Where servers live and who may reach them (security groups, AZs, DNS records) is in [Infrastructure & Cloud](/wiki/infra).
4. **Security and the web**: [hashing, encryption and encoding](/wiki/cs/hash-encrypt-encode) → [public-key cryptography and digital signatures](/wiki/cs/public-key-signature) → [authentication and authorization](/wiki/cs/authn-authz) → [cookies, sessions and browser storage](/wiki/cs/cookie-session-storage) → [XSS, CSRF and the same-origin policy](/wiki/cs/web-attacks-xss-csrf).
5. **Building login and payments**: [access tokens and refresh tokens](/wiki/cs/access-refresh-token) → [JSON Web Tokens (JWT)](/wiki/cs/jwt) → [OAuth 2.0 and OpenID Connect](/wiki/cs/oauth-oidc) → [how login is really built](/wiki/cs/login-flow) → [idempotency, retries and webhooks](/wiki/cs/idempotency-webhook) → [how online payment is really built](/wiki/cs/payment-flow).
6. **Caching**: [HTTP caching and CDNs](/wiki/cs/cache-cdn) → [where to keep the copy](/wiki/cs/caching-where) → [how long a cached value is good for](/wiki/cs/cache-lifetime) → [caches and consistency](/wiki/data-db/cache-consistency). How to choose between server memory, Redis and disk, and when to throw a copy out.

**Where should you start?** If you want the whole picture, start at 1. If your goal is login and payments, put 1 and 2 aside and **start from the network [layer models](/wiki/cs/network-layers)**, then read 3 → 4 → 5 in arrow order. Each page is the ground for the next one, so if you jump straight to 5 you'll get stuck without part 4's authentication and authorization, cookies and sessions, and web attacks. CIDR address blocks and hashes talk about bits, so skim binary and two's complement first. The idempotency page before payments also builds on [transactions and ACID](/wiki/data-db/transactions-acid).

## Questions to carry

- What bits does this value become in memory?
- If two threads of execution change the same value at once, which orders are possible?
- What steps does one request pass through, and what does each step take from the one before it?
- Who can see this value, and who can change it? What happens if the same request arrives twice?

The table of contents is in the suggested order. The map below and "Links to other topics" show why the pages connect, with a reason for each link.
