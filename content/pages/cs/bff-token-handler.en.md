---
{
  "title": "The BFF and token handler pattern",
  "summary": "Keep the sign-in server's tokens in our server's vault, and give the tool only a session token that works at our server alone."
}
---
## Why bother?

A tool we built has to call the company's orders service **in Mina's name**. The tool might be a browser app or a command-line tool in a terminal. The orders service accepts only access tokens issued by a sign-in server such as Okta. So who should hold that token, and the refresh token that lives much longer?

If the tool holds them itself, trouble follows.

- **A browser has nowhere to hide a secret.** The OAuth framework calls apps like browser apps, which cannot keep their credentials confidential, public clients. It also notes that such apps' credentials are easily visible to the user (RFC 6749 §2.1). OWASP says not to keep tokens in localStorage, because any script on the page can read it.
- **A command-line tool usually writes tokens to a file on the user's computer.** It can leak through other programs on the same machine, backups or accidentally shared config files.
- **Refresh tokens live long and carry a lot of power.** RFC 9700 §4.14.1 says refresh tokens are an attractive target because they represent the full scope of access granted to the client.

So we turn it around. **All tokens from the sign-in server stay on our server, and the tool gets a single session token that works only at our server.** Whatever leaks from the tool can be used only through our server, which cuts it off at once by deleting one session row.

## Names first

- **BFF (Backend for Frontend)**: a server set up for one front end only. RFC 10017 (OAuth 2.0 for Browser-Based Applications) §6.1 describes a BFF that talks to the sign-in server as a **confidential client**, never hands tokens to the browser, and connects to the browser only through a cookie session. The document was an IETF draft for a long time (last revision -27) and came out as an RFC in August 2026.
- **Token handler pattern**: a name from the security company Curity. Curity presents it as an evolution of the BFF and splits it into an OAuth Agent, which runs the OAuth flow and issues cookies, and an OAuth Proxy, which swaps the cookie for an access token on API calls. The skeleton is the BFF's: tokens on the server side, only a session on the client.
- **Token-mediating backend**: another option in RFC 10017 §6.2. The server keeps the refresh token but hands the access token to the front end. Because the access token is exposed in the browser, the document calls it less secure than a BFF.
- **Public client and confidential client**: an app that cannot keep its own secret (client secret) and one that can (RFC 6749 §2.1). The app on this page is registered as a public client with no secret.
- **PKCE and the state value**: exactly as in "OAuth 2.0 and OpenID Connect". You first commit to the hash (challenge) of a secret value (verifier), then show the original verifier when you swap the code for tokens. The state value checks that a response belongs to "the sign-in I started".
- **Session token**: a random string made by our server. Its meaning lives only in our server's session table. On this page it means the same as a session ID.
- **One-way verifier**: the hash written into the session table instead of the session token itself. The term comes from the OWASP Session Management Cheat Sheet.
- **TTL (Time To Live)**: how long a cached value is trusted.
- **Idle timeout and absolute timeout**: the time after which a session with no requests ends, and the time after sign-in after which it ends no matter what (OWASP). Resetting the idle clock on every request is often called sliding expiration.

Think of a **hotel front desk**. At check-in you leave your passport (the sign-in server's refresh token) in the desk's safe, and the desk gives you a room card (session token) that opens doors in this hotel only. Lose the card and the desk cancels just that card. The passport never left the safe. The desk's ledger holds not the card number but a fingerprint ground out of it (a hash), so whoever steals the ledger still cannot print a new card.

## Where we start

| Who | Holds at the start |
|---|---|
| Tool (client) | our server's address, the app name `tool-app` registered at the sign-in server (no secret), the return address `http://127.0.0.1:8765/callback` |
| Our server (BFF) | an empty session table (DB), an empty access token cache (memory), a key to seal refresh tokens |
| Sign-in server (an IdP such as Okta) | Mina's account (issuer `https://idp.example.com`, user number `00u1mina`), access tokens live 5 minutes |
| Downstream (orders API) | accepts only live access tokens issued by the sign-in server |

The return address is `127.0.0.1` because the command-line tool briefly starts a tiny web server on its own computer to receive the code (RFC 8252 §7.3). The sign-in server must allow any port for such addresses (MUST), and a numeric address is recommended over the name `localhost` (§8.3).

Our server uses a 30-minute idle timeout, an 8-hour absolute timeout and a 30-second cache margin. The clock starts at 09:00.

## Step by step

The rule: **the tool does only the browser sign-in (PKCE + state) and hands the code and the verifier to our server. Our server redeems the code, puts the tokens in the vault and gives the tool only a session token. From then on the tool presents only the session token.**

::: sketch
```json
{"caption": "BFF / token handler: the tool only signs in; our server redeems the code and keeps the tokens; the tool gets a session", "kind": "frames", "width": 920, "height": 510, "frames": [{"title": "start", "add": [{"id": "a0", "type": "box", "x": 12, "y": 12, "w": 214, "h": 50, "label": "Tool", "size": 20}, {"id": "s0", "type": "text", "x": 20, "y": 80, "label": "client", "tone": "gray", "size": 18}, {"id": "a1", "type": "box", "x": 238, "y": 12, "w": 214, "h": 50, "label": "Our server", "size": 20}, {"id": "s1", "type": "text", "x": 246, "y": 80, "label": "BFF · token vault", "tone": "gray", "size": 18}, {"id": "a2", "type": "box", "x": 464, "y": 12, "w": 214, "h": 50, "label": "Sign-in server", "size": 20}, {"id": "s2", "type": "text", "x": 472, "y": 80, "label": "IdP, e.g. Okta", "tone": "gray", "size": 18}, {"id": "a3", "type": "box", "x": 690, "y": 12, "w": 214, "h": 50, "label": "Downstream", "size": 20}, {"id": "s3", "type": "text", "x": 698, "y": 80, "label": "orders API", "tone": "gray", "size": 18}, {"id": "sep", "type": "line", "x": 14, "y": 314, "x2": 906, "y2": 314, "tone": "gray"}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "The app tool-app is a public client with no client secret", "size": 19}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "session table: empty", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h20", "type": "box", "x": 464, "y": 326, "w": 214, "h": 36, "label": "account 00u1mina", "tone": "blue", "fill": "solid", "size": 18}], "note": "The tool wants to call the orders API in Mina's name. Our server's session table is empty, and the sign-in server has Mina's account. The app (tool-app) is ==a public client with no secret==.", "guess": {"ask": "Which value does the tool send to the sign-in server first?", "choices": ["verifier", "challenge", "session token"], "answer": ["challenge"]}}, {"title": "① start sign-in", "add": [{"id": "m0a", "type": "arrow", "x": 125, "y": 100, "x2": 565, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 119, "y": 108, "w": 452, "h": 36, "label": "GET /authorize · challenge · state=st-42", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "challenge = SHA-256(verifier) = E9Melhoa… · verifier stays", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "verifier (secret)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "state = st-42", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "challenge E9Mel…", "tone": "red", "fill": "hachure", "size": 18}], "note": "The tool makes a verifier and a state value and sends the browser to the sign-in server. Only the **challenge**, the verifier's hash, goes there. The verifier stays inside the tool."}, {"title": "② the code comes back", "add": [{"id": "m0a", "type": "arrow", "x": 565, "y": 100, "x2": 125, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 94, "y": 108, "w": 503, "h": 36, "label": "302 → 127.0.0.1:8765 · code-1 · state=st-42", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "The tool checks state first: sent st-42 = returned st-42", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "verifier (secret)", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "state = st-42 ✓", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h02", "type": "box", "x": 12, "y": 414, "w": 214, "h": 36, "label": "code-1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "code-1 + challenge", "tone": "red", "fill": "hachure", "size": 18}], "note": "Mina signs in and consents, and the sign-in server sends **code-1** and the state back to the tool's `127.0.0.1` address. The tool first checks ==that state matches what it sent==.", "guess": {"ask": "Who does the tool hand the code to?", "choices": ["sign-in server", "our server"], "answer": ["our server"]}}, {"title": "③ to our server", "add": [{"id": "m0a", "type": "arrow", "x": 125, "y": 100, "x2": 339, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 61, "y": 108, "w": 342, "h": 36, "label": "POST /login · code-1 + verifier", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "The tool does not redeem the code; our server does", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "verifier (handed)", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "state = st-42 ✓", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h02", "type": "box", "x": 12, "y": 414, "w": 214, "h": 36, "label": "code-1 (handed)", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "code-1 + verifier", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "code-1 + challenge", "tone": "blue", "fill": "solid", "size": 18}], "note": "The tool does not redeem the code itself. It hands **code-1 and the verifier** to our server's `/login` and forgets them."}, {"title": "④ code exchange", "remove": ["h00", "h01", "h02"], "add": [{"id": "m0a", "type": "arrow", "x": 351, "y": 100, "x2": 565, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 225, "y": 108, "w": 466, "h": 36, "label": "POST /token · code-1 + verifier + client_id", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 565, "y": 158, "x2": 351, "y2": 158, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 278, "y": 166, "w": 360, "h": 36, "label": "AT-1 · RT-1 · ID token (iss, sub)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "Sign-in server: SHA-256(verifier) = challenge ✓ (no secret)", "size": 19}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "AT-1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "RT-1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "ID token 00u1mina", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "code-1 used up", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-1 live", "tone": "red", "fill": "hachure", "size": 18}], "note": "Our server sends code-1, the verifier and the client_id to the sign-in server's token endpoint. There is no secret. The sign-in server checks ==that the verifier hashes to the challenge== and returns AT-1, RT-1 and an ID token.", "guess": {"ask": "How is the session token written into the session table?", "choices": ["as is", "as a SHA-256 hash"], "answer": ["as a SHA-256 hash"]}}, {"title": "⑤ vault and session token", "remove": ["m1a", "m1c", "h22"], "add": [{"id": "m0a", "type": "arrow", "x": 339, "y": 100, "x2": 125, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 38, "y": 108, "w": 387, "h": 36, "label": "session token sess-1d7c350f170…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "DB: sha256(session token) = 620cdd818701… + sealed RT", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "token sess-1d7c…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "hash 620cdd81…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "sealed RT 51a66d39", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "AT-1 ~09:04:30", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h13", "type": "box", "x": 238, "y": 458, "w": 214, "h": 36, "label": "sub 00u1mina", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "RT-1 live", "tone": "blue", "fill": "solid", "size": 18}], "note": "Our server recognizes Mina by the ID token's iss and sub, **seals** RT-1, and writes the session token into the session table ==only as a hash==. AT-1 sits in a memory cache until 09:04:30. The tool gets back **one session token**, nothing else."}, {"title": "⑥ 09:01 request", "add": [{"id": "m0a", "type": "arrow", "x": 125, "y": 100, "x2": 339, "y2": 100, "tone": "red"}, {"id": "m0c", "type": "box", "x": 82, "y": 108, "w": 301, "h": 36, "label": "GET /orders · sess-1d7c…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 351, "y": 158, "x2": 791, "y2": 158, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 460, "y": 166, "w": 223, "h": 36, "label": "Bearer AT-1 → 200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 339, "y": 216, "x2": 125, "y2": 216, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 148, "y": 224, "w": 168, "h": 36, "label": "200 order list", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "sha256(presented) = 620cdd818701… → row found → cached AT-1", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "token sess-1d7c…", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "hash 620cdd81… ✓", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "sealed RT 51a66d39", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h13", "type": "box", "x": 238, "y": 458, "w": 214, "h": 36, "label": "sub 00u1mina", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-1 valid → 200", "tone": "red", "fill": "hachure", "size": 18}], "note": "At 09:01 the tool presents its session token. Our server hashes it, finds the row, and calls the orders API with the cached **AT-1**: 200. The sign-in server is ==not asked==.", "guess": {"ask": "Same request at 09:07: what about AT-1?", "choices": ["used as is", "refreshed"], "answer": ["refreshed"]}}, {"title": "⑦ 09:07 refresh", "add": [{"id": "m1a", "type": "arrow", "x": 351, "y": 158, "x2": 565, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 260, "y": 166, "w": 395, "h": 36, "label": "refresh_token=RT-1 → AT-2 · RT-2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 351, "y": 216, "x2": 791, "y2": 216, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 460, "y": 224, "w": 223, "h": 36, "label": "Bearer AT-2 → 200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "Cache good until 09:04:30 → past → unseal RT, refresh", "size": 19}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "hash 620cdd81… ✓", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "sealed RT 51a66d3a", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "AT-2 ~09:11:30", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h21", "type": "box", "x": 464, "y": 370, "w": 214, "h": 36, "label": "RT-1 used", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-2 live", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-2 valid → 200", "tone": "red", "fill": "hachure", "size": 18}], "note": "At 09:07 the cache time (09:04:30) has passed. Our server unseals RT-1 and gets **AT-2 and RT-2** from the sign-in server. RT-1 is now 'used'. The tool ==notices nothing==.", "guess": {"ask": "Present the DB's hash as a session token?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "⑧ if the DB leaks", "remove": ["m2a", "m2c"], "add": [{"id": "m0c", "type": "box", "x": 16, "y": 108, "w": 496, "h": 36, "label": "attacker: 620cdd818701… as a session token", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 339, "y": 158, "x2": 125, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 30, "y": 166, "w": 405, "h": 36, "label": "401 · hashed again → no matching row", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "sha256(620cdd818701…) = 46f9607c0c3a… → no such row", "size": 19}, {"id": "h01", "type": "box", "x": 12, "y": 370, "w": 214, "h": 36, "label": "attacker: DB copy", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "hash 620cdd81…", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h11", "type": "box", "x": 238, "y": 370, "w": 214, "h": 36, "label": "sealed RT 51a66d3a", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h12", "type": "box", "x": 238, "y": 414, "w": 214, "h": 36, "label": "AT-2 ~09:11:30", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-2 live", "tone": "blue", "fill": "solid", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-2 valid → 200", "tone": "gray", "fill": "solid", "size": 18}], "note": "An attacker with a copy of the DB presents the stored hash as if it were a session token. Our server ==hashes it again==, finds no row, and answers **401**. The sealed RT is useless too if its key lives outside the DB."}, {"title": "⑨ 09:10 sign out", "remove": ["h01", "h11", "h12", "h13"], "add": [{"id": "m0c", "type": "box", "x": 78, "y": 108, "w": 309, "h": 36, "label": "POST /logout · sess-1d7c…", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 351, "y": 158, "x2": 565, "y2": 158, "tone": "red"}, {"id": "m1c", "type": "box", "x": 348, "y": 166, "w": 221, "h": 36, "label": "revoke RT-2 → 200", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 339, "y": 216, "x2": 125, "y2": 216, "tone": "red"}, {"id": "m2c", "type": "box", "x": 65, "y": 224, "w": 334, "h": 36, "label": "after this sess-1d7c… → 401", "tone": "red", "fill": "hachure", "size": 18}, {"id": "detail", "type": "text", "x": 24, "y": 292, "label": "Row deleted · RT-2 revoked (RFC 7009) · no AT ever left", "size": 19}, {"id": "h00", "type": "box", "x": 12, "y": 326, "w": 214, "h": 36, "label": "sess-1d7c… dead", "tone": "gray", "fill": "solid", "size": 18}, {"id": "h10", "type": "box", "x": 238, "y": 326, "w": 214, "h": 36, "label": "session table: empty", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h22", "type": "box", "x": 464, "y": 414, "w": 214, "h": 36, "label": "RT-2 revoked", "tone": "red", "fill": "hachure", "size": 18}, {"id": "h30", "type": "box", "x": 690, "y": 326, "w": 214, "h": 36, "label": "AT-2 valid to 09:12", "tone": "gray", "fill": "solid", "size": 18}], "note": "On sign-out our server **deletes the row** and asks the sign-in server to ==revoke== RT-2. The same session token now gets 401. AT-2 stays valid until 09:12, but it never left our server."}]}
```
:::

The four boxes on top are the cast. The card under an arrow is the message on its way, and red marks what happened in this step. The cards below the line are what each one holds now: blue is alive, gray can no longer be used.

Here is the same story in code. The sign-in server and the orders service are toys, and the tokens have fake names like `AT-1`. Times are seconds since 09:00.

```python
import base64, hashlib

def b64url(raw):
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode()

def sha256_hex(text):
    return hashlib.sha256(text.encode()).hexdigest()

def hhmm(t):                                         # seconds since 09:00 → "09:07"
    return f"{9 + t // 3600:02d}:{t // 60 % 60:02d}"

# ── Toy sign-in server (IdP). The app (tool-app) is a public client with no secret ──
class IdP:
    ISS = "https://idp.example.com"

    def __init__(self):
        self.codes, self.rts, self.owner, self.at_exp, self.n = {}, {}, {}, {}, 0

    def authorize(self, sub, challenge, state):     # after sign-in and consent
        self.codes["code-1"] = (sub, challenge)
        return "code-1", state                       # send back the code and the state

    def _issue(self, sub, now):
        self.n += 1
        at, rt = f"AT-{self.n}", f"RT-{self.n}"
        self.at_exp[at] = now + 300                  # access tokens live 5 minutes
        self.rts[rt], self.owner[rt] = "live", sub
        return {"access_token": at, "expires_in": 300, "refresh_token": rt,
                "id_token": {"iss": self.ISS, "sub": sub, "aud": "tool-app"}}

    def token(self, code, verifier, now):            # the PKCE verifier stands in for a secret
        sub, saved = self.codes.pop(code, (None, None))
        if sub is None or b64url(hashlib.sha256(verifier.encode()).digest()) != saved:
            return None                              # invalid_grant
        return self._issue(sub, now)

    def refresh(self, rt, now):                      # rotation: a used refresh token is done
        if self.rts.get(rt) != "live":
            return None
        self.rts[rt] = "used"
        return self._issue(self.owner[rt], now)

    def revoke(self, rt):                            # RFC 7009 revocation
        self.rts[rt] = "revoked"

idp = IdP()

def orders_api(at, now):                             # downstream: accepts only live access tokens
    return 200 if now < idp.at_exp.get(at, -1) else 401

# ── Our server (BFF) ──
DISK_KEY = b"demo-disk-key"     # practice key. A real one lives away from the DB (a KMS, say)

def _pad(n):                    # practice encryption (XOR). Use a vetted authenticated cipher such as AES-GCM
    return b"".join(hashlib.sha256(DISK_KEY + bytes([i])).digest() for i in range(n // 32 + 1))[:n]

def seal(text):
    return bytes(a ^ b for a, b in zip(text.encode(), _pad(len(text)))).hex()

def unseal(hexed):
    raw = bytes.fromhex(hexed)
    return bytes(a ^ b for a, b in zip(raw, _pad(len(raw)))).decode()

sessions = {}    # DB: sha256(session token) → user, sealed refresh token, times
at_cache = {}    # memory: sha256(session token) → (access token, last moment the cache is trusted)
IDLE, ABSOLUTE, MARGIN = 1800, 8 * 3600, 30

def login(code, verifier, now):                      # POST /login (the tool sends code and verifier)
    tok = idp.token(code, verifier, now)
    if tok is None:
        return None
    user = (tok["id_token"]["iss"], tok["id_token"]["sub"])           # iss + sub, not the email
    session_token = "sess-" + sha256_hex(f"demo-{now}")[:20]          # really: secrets.token_urlsafe(32)
    key = sha256_hex(session_token)
    sessions[key] = {"user": user, "rt": seal(tok["refresh_token"]), "start": now, "seen": now}
    at_cache[key] = (tok["access_token"], now + tok["expires_in"] - MARGIN)
    return session_token                                               # the only thing the tool gets

def get_orders(session_token, now):                  # GET /orders
    key = sha256_hex(session_token)                  # hash what arrived, then look it up
    s = sessions.get(key)
    if s is None or now - s["seen"] > IDLE or now - s["start"] > ABSOLUTE:
        return "401 (no session)"
    s["seen"] = now                                  # every use resets the idle clock
    at, until = at_cache.get(key, (None, -1))
    how = "cached"
    if now >= until:                                 # cache time is over: refresh
        tok = idp.refresh(unseal(s["rt"]), now)
        s["rt"] = seal(tok["refresh_token"])
        at, how = tok["access_token"], "refreshed"
        at_cache[key] = (at, now + tok["expires_in"] - MARGIN)
    return f"{orders_api(at, now)} ({at} {how})"

def logout(session_token):                           # POST /logout
    key = sha256_hex(session_token)
    s = sessions.pop(key, None)
    at_cache.pop(key, None)
    if s:
        idp.revoke(unseal(s["rt"]))

# ── The story: the tool signs in, looks at orders twice, signs out ──
verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"           # RFC 7636 Appendix B example
challenge = b64url(hashlib.sha256(verifier.encode()).digest())    # S256
print("1) challenge made by the tool =", challenge)
code, back_state = idp.authorize("00u1mina", challenge, state="st-42")
assert back_state == "st-42"                                       # the tool checks state first
token = login(code, verifier, now=0)
print(f"2) {hhmm(0)} sign-in → what the tool got: {token}")
key, row = next(iter(sessions.items()))
print(f"3) one DB row: {key[:12]}… → sub={row['user'][1]}, rt={row['rt']}")
print(f"4) {hhmm(60)} GET /orders →", get_orders(token, 60))
print(f"5) {hhmm(420)} GET /orders →", get_orders(token, 420))
print("6) a DB thief presents the hash →", get_orders(key, 430))
logout(token)
print(f"7) {hhmm(600)} sign out → sign-in server record:", idp.rts)
print(f"8) {hhmm(660)} GET /orders with the same session token →", get_orders(token, 660))
```

Output

```text
1) challenge made by the tool = E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
2) 09:00 sign-in → what the tool got: sess-1d7c350f170a9aa03b26
3) one DB row: 620cdd818701… → sub=00u1mina, rt=51a66d39
4) 09:01 GET /orders → 200 (AT-1 cached)
5) 09:07 GET /orders → 200 (AT-2 refreshed)
6) a DB thief presents the hash → 401 (no session)
7) 09:10 sign out → sign-in server record: {'RT-1': 'used', 'RT-2': 'revoked'}
8) 09:11 GET /orders with the same session token → 401 (no session)
```

Line by line:

- **1)** The challenge matches the value printed in RFC 7636 Appendix B. Only this hash goes to the sign-in server.
- **2)** The tool got one `sess-…` string. It holds none of the sign-in server's tokens.
- **3)** The DB holds only the session token's SHA-256 hash (`620cdd…`) and the sealed refresh token (`51a66d39`). Neither `RT-1` nor `sess-` appears.
- **4)** At 09:01 the cached `AT-1` token is used as is.
- **5)** The cache is trusted only until 09:04:30 (5-minute expiry minus the 30-second margin). On the 09:07 request our server uses the refresh token to get a new pair. The tool knows nothing about it.
- **6)** Someone who stole the whole DB presents the hash as if it were a session token, but the server hashes it **once more** before looking it up, so no row matches.
- **7)–8)** Sign-out deletes the session row and revokes the refresh token (RFC 7009). The same session token now gets 401.

## Why it works

1. **No tokens in the tool means no tokens to steal from the tool.** That is exactly the benefit RFC 10017 §6.1 names for a BFF: tokens exist only in the BFF, so there are none to extract from the browser.
2. **A session token means something only at our server.** If it leaks, it still has to go through our server, which cuts it off at once by deleting one row. Had it been the sign-in server's access token, downstream services would accept it until it expired.
3. **Storing only the hash still lets us find the row.** We hash whatever arrives the same way and look that up. The other direction, from hash back to token, is impossible. So a copy of the DB yields no usable session tokens. OWASP says that if read-only disclosure of the store is in your threat model, store a one-way verifier instead of the token.
4. **A fast hash is enough for session tokens.** Passwords are short values people choose, so they need slow hashes. Session tokens are long random values from the start, so guessing one by one gets nowhere. OWASP also says a fast hash is sufficient for such random values.
5. **Refresh tokens are encrypted, not hashed.** Our server has to take the original out later and send it to the sign-in server. RFC 6749 §10.4 says refresh tokens MUST be kept confidential both in transit and in storage.
6. **Access tokens are cached only until just before they expire.** Fetching a new one on every request burdens the sign-in server, and caching past expiry earns a 401 from downstream. The 30-second margin covers clock differences and requests in flight.
7. **For an app without a secret, PKCE is the last lock.** Without a secret, anyone holding the code could go to the token endpoint. PKCE makes the code useless without the verifier, and RFC 9700 §2.1.1 says public clients MUST use PKCE.
8. **Users are recognized by `iss` and `sub`.** OpenID Connect Core §5.7 says only the two together are a guaranteed unique identifier, and values like the email MUST NOT be used as unique identifiers. Emails change, after all.

::: why
The sign-in server's tokens are keys that work anywhere; the session token is a key that works only at our server's door. Gather the work-anywhere keys in the one place easiest to guard (our server), and let only keys that can be cut off at any moment go outside. That is the whole pattern.
:::

## Where it breaks

- **Our server becomes a token vault.** Every user's refresh token sits in one place. If it is breached, the damage is large.
  - Store refresh tokens with a vetted authenticated cipher such as AES-GCM, and keep the key away from the DB. The example's practice sealing always mixes in the same values, so RT-1 and RT-2 seal almost alike (`51a66d39`, `51a66d3a`). A real authenticated cipher uses a fresh nonce every time, so that does not happen.
  - Limit who and what can reach the session store, and encrypt backups and replicas too (OWASP).
  - Never write tokens to logs.
- **Hashing does not stop everything.** OWASP says hashed storage protects only against leaked session records and backups, not against stolen session tokens, modified session records or a compromised application. Storing the original next to its hash defeats the point.
- **OWASP describes another layout too.** Split the session token into "a lookup ID + a secret part": find the row by the ID, then compare the SHA-256 hash of the secret part in constant time. The secret part has at least 128 bits (preferably 160 or more).
- **You must decide session lifetimes.** OWASP gives example idle timeouts of 2–5 minutes for high-value services and 15–30 minutes for low-risk ones, and absolute timeouts of 4–8 hours. Expiry must be enforced on the server. RFC 10017 §6.1.2.2 says to match the BFF session's lifetime to the refresh token's maximum lifetime, and to invalidate the session once the refresh token is known to be invalid.
- **Refresh token rotation collides with concurrent requests.** According to Okta's documentation, rotation is the default for SPA apps. The previous token keeps working only for a grace period (30 seconds by default, 0–60 seconds). If a used token comes back, Okta immediately invalidates the most recently issued refresh token and the access tokens issued since the user signed in. So refreshes within one session must be merged into one.
- **Sign-out happens in two places.** Delete the session row, and ask the sign-in server to revoke the refresh token (RFC 7009). If downstream services check access tokens on their own, any already issued can keep working until they expire.
- **A session token is usable by whoever holds it.** If it leaks, an attacker can act as Mina through our server. But only as far as our server's features reach, and deleting one row ends it. RFC 10017 also says that a malicious script running inside the page can always send requests to the BFF; that risk stays with browser apps.
- **If you use a browser and cookies,** follow RFC 10017 §6.1.3. The `Secure` and `HttpOnly` attributes are required (MUST); the `SameSite=Strict` attribute and the `__Host-Http-` name prefix are recommended (SHOULD). A CSRF defense is required (MUST).
- **A BFF must not call just anywhere on request.** If the BFF forwards requests to downstream services as a proxy, it must check that the destination is allowed before forwarding (RFC 10017 §6.1.3.6).

## Compared with

:::: compare
::: col
**Tokens kept in the tool**

The tool holds the access and refresh tokens itself and calls downstream services directly. No server, so it is simple. But if the tool is breached, keys that work anywhere leave all at once, and the refresh token lives long.
:::
::: col
**BFF / token handler**

The tool holds only a session token; the tokens sit in our server's vault. A leak works only at our server's door and can be cut off at once. In exchange, every call goes through our server, and our server must be guarded like a vault.
:::
::::

Between the two sits the token-mediating backend. Only the refresh token stays on the server; the access token goes to the tool. The refresh token becomes safe, but the access token is still exposed (RFC 10017 §6.2).

The textbook browser BFF handles the start of sign-in (the redirect) and the return address itself (RFC 10017 §6.1.1). There are also setups like this page's, where the client does the browser sign-in and passes on only the code and the verifier. Either way the code exchange, token storage and refreshing happen on the server, and the client holds only its own session.

::: fold
**If you know JavaScript**

Node's `crypto` module does the same "look it up by hash". The hash of the hash finds nothing.

```javascript
const { createHash } = require("node:crypto");
const sha256 = (s) => createHash("sha256").update(s).digest("hex");

const sessions = new Map();
const token = "sess-1d7c350f170a9aa03b26";   // really: randomBytes(32).toString("base64url")
sessions.set(sha256(token), { sub: "00u1mina" });

console.log(sha256(token).slice(0, 12));
console.log(sessions.get(sha256(token)));
console.log(sessions.get(sha256(sha256(token))));
```

Output

```text
620cdd818701
{ sub: '00u1mina' }
undefined
```
:::

## Check yourself

::: check
The session table and its backups leaked in full. Sort, in your own words, what the attacker got and what they did not get.

They got the session tokens' hashes, the sealed refresh tokens, the user numbers (iss and sub) and the times. They did not get usable session tokens (presenting a hash gets it hashed again, so nothing matches) or the refresh tokens themselves (if the sealing key lives outside the DB). That is why the key is kept apart from the DB.
:::

::: check
On the 09:07 request, what did the tool send, and what went back and forth behind our server? Write it down first, then open this.

The tool sent only its session token, exactly as at 09:01. Our server saw that the cache time (09:04:30) had passed, unsealed the refresh token (RT-1), sent it to the sign-in server and got AT-2 and RT-2. It sealed RT-2 into the session row and called the orders service with AT-2. In the sign-in server's record, RT-1 became 'used'.
:::

::: check
This app is a public client registered without a client secret. If someone intercepts the code at the return address, why can't they get tokens?

The sign-in server tied the challenge to the code, and redeeming the code requires the original verifier that produced that challenge. Only the tool knows the verifier, and it never traveled in an address. For an app with no secret, this is the last lock on the code (RFC 7636, RFC 9700 §2.1.1).
:::

::: check
Redraw it without looking: draw the four boxes and write, in order, the messages from sign-in to sign-out and what each one holds.

The tool makes a verifier and a state and sends the challenge to the sign-in server → sign-in and consent → the code and the state come back to the tool (state checked) → the tool sends code + verifier to our server → our server gets a token pair and an ID token → it seals the refresh token, writes the session token as a hash into the DB, keeps the access token in the cache, and gives the tool only the session token → on each request it finds the session by hash and calls downstream → when the cache time is over it refreshes → on sign-out it deletes the session row and revokes the refresh token.
:::
