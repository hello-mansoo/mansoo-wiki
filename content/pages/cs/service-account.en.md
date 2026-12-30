---
{
  "title": "Service accounts and credentials",
  "summary": "How a program that runs with nobody logged in calls other services under its own name, with keys that do not live long."
}
---
## Why bother?

It is 2 a.m. Nobody is logged in, and a batch program calls the orders API. The API asks: "Who are you, and where is your key?"

The easy answer is to borrow a person's account. Put the owner's username and password in a config file, or use a shared password the whole team knows. Three things then break.

- **When the person leaves, the program stops.** The day the owner's account is locked, the batch stops with it.
- **The permission is too wide.** Whatever that person can do, the program can do too.
- **The record gets blurry.** Only the owner's name is logged, so you cannot tell what the person did from what the program did.

So a program gets a name of its own, and a key that proves the name. This page compares three ways that key gets into the program's hands.

## Names first

- **Service account**: an account given to a program, not a person. Google Cloud's documentation defines it as "a special kind of account typically used by an application or compute workload", and Kubernetes' as "a type of non-human account".
- **Non-human identity (machine identity)**: Microsoft's documentation splits identities into human and machine, and machine identities into device and **workload identities**. A workload is running software such as an application, a service, a script or a container. The same page adds that this terminology is inconsistent across the industry.
- **Credential**: whatever proves "I really am that account". Passwords, API keys, tokens and certificates all count.
- **Secrets manager (vault)**: a store that keeps credentials in one place, decides who may read them, and records each read.
- **Rotation**: replacing the keys in use with new ones and then invalidating the old ones (Google Cloud's definition).
- **OAuth 2.0 client credentials grant (RFC 6749 §4.4)**: a program gets an access token from the token server with its own id and secret (`client_id`, `client_secret`). There is no user and no consent screen. Only confidential clients, which can keep a secret, may use it (MUST).
- **Short-lived token**: a token whose expiry time is near. [Access Tokens and Refresh Tokens](/wiki/cs/access-refresh-token) covers access tokens and expiry.
- **Workload identity federation**: a workload swaps a proof from its own platform for a short token of another system.
- **Mutual TLS (mTLS)**: on top of ordinary TLS, where only the server shows a certificate, the client also presents an X.509 certificate and proves it holds the private key (RFC 8705 §1.2).
- **SPIFFE (Secure Production Identity Framework for Everyone)**: an open standard that gives a workload a name shaped like `spiffe://trust-domain/workload` and a document (an SVID) that proves the name.

Think of a **door badge**. Instead of hanging the owner's staff badge on the cleaning robot, you make the robot a badge of its own. It opens only the floors the robot cleans, and the log says "robot".

## Where we start

| Who | At the start |
|---|---|
| Worker `report-worker` | A batch that reads orders every night and builds a report. The story is the same for a gateway or an MCP server |
| Orders API `api://orders` | Reading needs the `orders:read` scope |
| Secret store | Keeps long-lived secrets. At first it holds one practice key (`key-v1`) |
| Token server | Writes short-lived access tokens. This is OAuth's authorization server |
| Platform | Where the worker actually runs (a cloud, Kubernetes and so on). It knows which workload is running |

The clock starts at 01:50. The 5-minute token, the 10-minute proof and the 60-minute overlap are all values chosen for this example.

## Step by step

One rule. **Keep as few long-lived secrets as you can, in as few places as you can, and show the API something that ends soon.** The three ways differ in how well they keep it.

::: sketch
```json
{"caption": "A fixed key, a token for a secret, a token for a platform proof: who holds what, and how long a leak works", "kind": "frames", "width": 920, "height": 508, "frames": [{"title": "Way ① a fixed key (01:50)", "add": [{"id": "a0", "type": "box", "x": 12, "y": 12, "w": 168, "h": 50, "label": "Platform", "size": 18}, {"id": "s0", "type": "text", "x": 20, "y": 80, "label": "runs the worker", "tone": "gray", "size": 18}, {"id": "a1", "type": "box", "x": 194, "y": 12, "w": 168, "h": 50, "label": "Worker", "size": 18}, {"id": "s1", "type": "text", "x": 202, "y": 80, "label": "report-worker", "tone": "gray", "size": 18}, {"id": "a2", "type": "box", "x": 376, "y": 12, "w": 168, "h": 50, "label": "Secret store", "size": 18}, {"id": "s2", "type": "text", "x": 384, "y": 80, "label": "long-lived", "tone": "gray", "size": 18}, {"id": "a3", "type": "box", "x": 558, "y": 12, "w": 168, "h": 50, "label": "Token server", "size": 18}, {"id": "s3", "type": "text", "x": 566, "y": 80, "label": "short tokens", "tone": "gray", "size": 18}, {"id": "a4", "type": "box", "x": 740, "y": 12, "w": 168, "h": 50, "label": "Orders API", "size": 18}, {"id": "s4", "type": "text", "x": 748, "y": 80, "label": "api://orders", "tone": "gray", "size": 18}, {"id": "sep", "type": "line", "x": 14, "y": 306, "x2": 906, "y2": 306, "tone": "gray"}, {"id": "m0a", "type": "arrow", "x": 454, "y": 104, "x2": 284, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 322, "y": 112, "w": 93, "h": 36, "label": "key-v1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 818, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 504, "y": 158, "w": 93, "h": 36, "label": "key-v1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 818, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 520, "y": 204, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "Orders API accepts: key-v1 (no end date)", "size": 19}, {"id": "c0", "type": "box", "x": 12, "y": 316, "w": 500, "h": 180}, {"id": "c0h", "type": "text", "x": 28, "y": 340, "label": "Who holds what right now", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: key-v1", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "worker: key-v1 (read at 01:50)", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 440, "label": "token server: (not used on this way)", "tone": "gray", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "orders API: key-v1 ok (no end date)", "size": 19}, {"id": "c1", "type": "box", "x": 524, "y": 316, "w": 384, "h": 180}, {"id": "c1h", "type": "text", "x": 540, "y": 340, "label": "If this leaks", "size": 20}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: key-v1", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "where: orders API", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: someone replaces it", "tone": "red", "size": 19}], "note": "The worker reads a fixed key (`key-v1`) from the secret store and shows it to the orders API. The key is on the list, so the answer is **200**. This key has ==no end time==. If someone copies it, it keeps working until somebody replaces it.", "guess": {"ask": "The key changes at 02:00. How does a worker still holding the old key keep working?", "choices": ["cut the old key at once", "accept both for a while"], "answer": ["accept both for a while"]}}, {"title": "Way ① rotation starts (02:00)", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 465, "y": 112, "w": 172, "h": 36, "label": "key-v1 (02:10)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "02:00 rotation: key-v2 added · key-v1 ends at 03:00", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "The worker re-reads the store every 30 min", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: key-v2", "tone": "red", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "orders API: key-v1 to 03:00 · key-v2 ok", "tone": "red", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: 03:00", "tone": "blue", "size": 19}], "note": "At 02:00 the **rotation** starts. The orders API begins accepting the new key (`key-v2`) first, and writes an end on the old key (`key-v1`): ==until 03:00==. The worker re-reads the store only every 30 minutes, so at 02:10 it still holds the old key. Thanks to the overlap the answer is still **200**.", "guess": {"ask": "Call the orders API with the stolen key-v1 at 03:10?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "Way ① after the overlap (03:10)", "add": [{"id": "m0a", "type": "arrow", "x": 454, "y": 104, "x2": 284, "y2": 104, "tone": "blue"}, {"id": "m0c", "type": "box", "x": 283, "y": 112, "w": 172, "h": 36, "label": "key-v2 (02:30)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 818, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 465, "y": 158, "w": 172, "h": 36, "label": "key-v2 (03:10)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 818, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 520, "y": 204, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "At 03:00 the old key (key-v1) left the list", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "The stolen key (key-v1) at 03:10 → 401", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: key-v2", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "worker: key-v2 (read at 02:30)", "tone": "blue", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "orders API: key-v2 ok", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: key-v2", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: the next rotation ends", "size": 19}], "note": "At 02:30 the worker re-read the store and moved to the new key (`key-v2`). After 03:00 the old key left the list, so the stolen copy gets **401** at 03:10. Rotation ==cut the leaked key's life short==, and the worker never failed.", "guess": {"ask": "With no overlap (key-v1 cut at 02:00), what does the worker get at 02:10?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "Way ① with no overlap", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 465, "y": 112, "w": 172, "h": 36, "label": "key-v1 (02:10)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "401", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "Overlap 0 min: the old key (key-v1) ends at 02:00 at once", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "The worker gets 200 only after re-reading at 02:30", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "worker: key-v1 (read at 01:50)", "tone": "red", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "orders API: key-v2 only", "tone": "red", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: key-v1", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "where: nowhere", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: already ended at 02:00", "size": 19}], "note": "The same night again with ==an overlap of 0 minutes==. Cutting the old key off at 02:00 makes the worker's 02:10 call fail with **401**, because it still holds that key. It stays broken until the worker re-reads the store at 02:30. So: new key in first, old key out later.", "guess": {"ask": "Way ②: what does the worker show the token server to get a short token?", "choices": ["a person's password", "its own id and secret"], "answer": ["its own id and secret"]}}, {"title": "Way ② a secret for a token (03:10)", "add": [{"id": "m0a", "type": "arrow", "x": 454, "y": 104, "x2": 284, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 290, "y": 112, "w": 157, "h": 36, "label": "client secret", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 636, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 214, "y": 158, "w": 493, "h": 36, "label": "client_credentials · id + secret · orders:read", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 636, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 322, "y": 204, "w": 275, "h": 36, "label": "access token (exp 03:15)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "sub=report-worker · aud=api://orders · scope=orders:read", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "Lifetime 5 min: issued 03:10, ends 03:15", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: client secret", "tone": "red", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "worker: access token (exp 03:15)", "tone": "red", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 440, "label": "token server: checks secret · signs tokens", "size": 19}, {"id": "c0r3", "type": "text", "x": 28, "y": 472, "label": "orders API: checks token signature", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: access token", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "where: orders API (read only)", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: 03:15 (5 min)", "tone": "blue", "size": 19}], "note": "The store now holds a **client secret** instead of a key. The worker shows it ==to the token server only== (`grant_type=client_credentials`) and gets an access token that ends 5 minutes later, at 03:15. The token says who it is (`sub`), where it may be used (`aud`) and what it may do (`scope`).", "guess": {"ask": "Call the orders API with this token at 03:15?", "choices": ["200", "401"], "answer": ["401"]}}, {"title": "Way ② calling with the token", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 433, "y": 112, "w": 236, "h": 36, "label": "Bearer token (03:12)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "Same token at 03:15 → 401 expired", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "At api://payments → 401 · for orders:write → 403", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: client secret", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "worker: access token (exp 03:15)", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: client secret", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "where: token server (new tokens)", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: the secret is rotated", "tone": "red", "size": 19}], "note": "At 03:12 the token gets **200**. The orders API checks signature, expiry, audience and scope in turn. The same token at 03:15 is ==401, expired==, and at the payments API it is 401 because the audience differs. A leaked token is worth 5 minutes of reading orders. But the client secret in the store ==is still long-lived==.", "guess": {"ask": "Can the worker prove who it is with no stored secret at all?", "choices": ["no", "the platform vouches"], "answer": ["the platform vouches"]}}, {"title": "Way ③ the platform's proof (03:20)", "add": [{"id": "m0a", "type": "arrow", "x": 102, "y": 104, "x2": 272, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 16, "y": 112, "w": 495, "h": 36, "label": "proof · sub=batch/report-worker · exp 03:30", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 284, "y": 150, "x2": 636, "y2": 150, "tone": "red"}, {"id": "m1c", "type": "box", "x": 347, "y": 158, "w": 226, "h": 36, "label": "proof + orders:read", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m2a", "type": "arrow", "x": 636, "y": 196, "x2": 284, "y2": 196, "tone": "blue"}, {"id": "m2c", "type": "box", "x": 322, "y": 204, "w": 275, "h": 36, "label": "access token (exp 03:25)", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "Token server trusts: batch/report-worker from platform", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "Proof lifetime 10 min · proof aud = token-server", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: (empty)", "tone": "red", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "worker: proof (exp 03:30)", "tone": "red", "size": 19}, {"id": "c0r2", "type": "text", "x": 28, "y": 440, "label": "token server: checks platform · trust list", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: proof", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "where: token server only", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: 03:30 (10 min)", "tone": "blue", "size": 19}], "note": "This is **workload identity**. The platform knows which workload is running, so it writes the worker a short **proof** (10 minutes, addressed to the token server). The token server checks the platform's signature and ==whether it trusts that workload==, then swaps the proof for a 5-minute access token. ==No secret is stored== anywhere.", "guess": {"ask": "batch/other-job on the same platform asks for an orders token with its own proof?", "choices": ["it gets one", "refused"], "answer": ["refused"]}}, {"title": "Way ③ the token from the proof", "remove": ["m2a", "m2c"], "add": [{"id": "m0a", "type": "arrow", "x": 284, "y": 104, "x2": 818, "y2": 104, "tone": "red"}, {"id": "m0c", "type": "box", "x": 433, "y": 112, "w": 236, "h": 36, "label": "Bearer token (03:22)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "m1a", "type": "arrow", "x": 818, "y": 150, "x2": 284, "y2": 150, "tone": "blue"}, {"id": "m1c", "type": "box", "x": 520, "y": 158, "w": 61, "h": 36, "label": "200", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 262, "label": "A proof for batch/other-job → refused (not on the list)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 288, "label": "The old proof at 03:30 → refused", "size": 19}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: (empty)", "size": 19}, {"id": "c0r1", "type": "text", "x": 28, "y": 408, "label": "worker: proof (03:30) · token (03:25)", "size": 19}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: access token", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "where: orders API (read only)", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: 03:25 (5 min)", "tone": "blue", "size": 19}], "note": "The token looks exactly like the one from way ②, so the orders API cannot tell the difference. A proof for another workload (`batch/other-job`) is refused because it is not on the trust list, and the old proof is refused at 03:30. All that is left to steal ==ends soon==."}, {"title": "summary", "remove": ["m0a", "m0c", "m1a", "m1c", "d1", "d2"], "add": [{"id": "sum0", "type": "text", "x": 24, "y": 118, "label": "Way ① fixed key: key stored · a leak lasts until rotated", "size": 20}, {"id": "sum1", "type": "text", "x": 24, "y": 158, "label": "Way ② secret → token: secret stored · token lasts 5 min", "size": 20}, {"id": "sum2", "type": "text", "x": 24, "y": 198, "label": "Way ③ proof → token: nothing stored · proof 10, token 5 min", "tone": "blue", "size": 20}, {"id": "c0r0", "type": "text", "x": 28, "y": 376, "label": "store: (empty)", "tone": "blue", "size": 19}, {"id": "c1h", "type": "text", "x": 540, "y": 340, "label": "A leak on way ③", "size": 20}, {"id": "c1r0", "type": "text", "x": 540, "y": 376, "label": "what: only things that end soon", "size": 19}, {"id": "c1r1", "type": "text", "x": 540, "y": 408, "label": "where: one named place", "size": 19}, {"id": "c1r2", "type": "text", "x": 540, "y": 440, "label": "until: 10 min at most", "tone": "blue", "size": 19}], "note": "Side by side, each way ==keeps fewer long-lived secrets== than the one before. In way ① the key travels to the API; in way ② the secret goes only to the token server; in way ③ nothing is stored. In return, way ③ depends on the platform and on the **trust list** being right."}]}
```
:::

The five boxes on top are the cast. The cards under the arrows are what travels, and red marks what happens in this step. The lower left card says who holds what right now; the lower right card says where a leak would work, and until when.

| Way | What is stored | What the API sees | If it leaks |
|---|---|---|---|
| ① Fixed key + rotation | the key | that same key | It works until the rotation ends |
| ② A secret for a token | a client secret | a 5-minute token | The token: 5 minutes, one place, one scope. A leaked secret buys new tokens until it is rotated |
| ③ Workload identity | nothing | a 5-minute token | Proof and token both end soon. In return you must guard the platform and the "whom do we trust" setting |

The third way has a different name in every product.

- **AWS**: on EC2 or Lambda, AWS delivers the temporary credentials of an IAM role to that compute resource, so there is no need to distribute long-lived credentials (IAM best practices).
- **Kubernetes**: it puts a service account token into the Pod. The token is bound to that Pod and expires when the Pod is deleted or after a defined lifespan (1 hour by default). The kubelet refreshes it before it expires.
- **Azure**: managed identities. The documentation says "You don't need to manage credentials. Credentials aren't even accessible to you."
- **Leaving the platform**: workload identity federation. Google Cloud takes an outside credential and returns a short-lived token, and says the flow follows OAuth 2.0 token exchange (RFC 8693). Microsoft has the workload use the client credentials flow, passing the outside platform's JWT instead of one it would create itself with a stored certificate.

Let's run the rotation of the first way in code. The same night passes twice: with a 60-minute overlap, and with none.

```python
def t(hhmm):                      # "02:10" → 130 (minutes since midnight)
    h, m = hhmm.split(":")
    return int(h) * 60 + int(m)

def clock(m):
    return f"{m // 60:02d}:{m % 60:02d}"

def night(overlap):               # overlap = minutes in which the old and new keys both work
    store = "key-v1"              # the key the secret store hands out now (a practice value)
    accepted = {"key-v1": None}   # the orders API's list: key → valid until (None = no end)
    held, read_at = None, None    # the key the worker read, and when
    stolen = "key-v1"             # a copy somebody took at 01:50

    def api(key, now):
        if key not in accepted:
            return 401
        until = accepted[key]
        return 200 if until is None or now < until else 401

    for at, event in [("01:50", "call"), ("02:00", "rotate"), ("02:10", "call"),
                      ("02:30", "call"), ("03:10", "call")]:
        now = t(at)
        if event == "rotate":
            accepted["key-v2"] = None             # ① accept the new key first
            accepted[store] = now + overlap       # ② write an end time on the old key
            store = "key-v2"                      # ③ the store hands out the new key
            print(f"  {at} rotation: key-v2 starts · key-v1 ends at {clock(now + overlap)}")
            continue
        if held is None or now - read_at >= 30:   # the worker re-reads the store every 30 minutes
            held, read_at = store, now
        print(f"  {at} worker {held} → {api(held, now)} · stolen {stolen} → {api(stolen, now)}")

print("overlap 60 minutes")
night(60)
print("overlap 0 minutes")
night(0)
```

Output

```text
overlap 60 minutes
  01:50 worker key-v1 → 200 · stolen key-v1 → 200
  02:00 rotation: key-v2 starts · key-v1 ends at 03:00
  02:10 worker key-v1 → 200 · stolen key-v1 → 200
  02:30 worker key-v2 → 200 · stolen key-v1 → 200
  03:10 worker key-v2 → 200 · stolen key-v1 → 401
overlap 0 minutes
  01:50 worker key-v1 → 200 · stolen key-v1 → 200
  02:00 rotation: key-v2 starts · key-v1 ends at 02:00
  02:10 worker key-v1 → 401 · stolen key-v1 → 401
  02:30 worker key-v2 → 200 · stolen key-v1 → 401
  03:10 worker key-v2 → 200 · stolen key-v1 → 401
```

With an overlap the worker never fails, and the stolen key is cut off at 03:00. With none, the stolen key dies at once, but the worker's 02:10 call fails with it.

The second and third ways use tokens. The token below is a practice one, made and checked with a single signing key. Real token servers usually sign with a private key and receivers check with the public key (see [JWT](/wiki/cs/jwt)). A real `exp` value counts seconds since 1 January 1970 (RFC 7519 §2); here it counts minutes since midnight so it is easy to read.

```python
import base64, hmac, json

def t(hhmm):
    h, m = hhmm.split(":")
    return int(h) * 60 + int(m)

def clock(m):
    return f"{m // 60:02d}:{m % 60:02d}"

def sign(key, claims):                                # content + signature; no key, no token
    body = base64.urlsafe_b64encode(json.dumps(claims, sort_keys=True).encode()).decode()
    return body + "." + hmac.new(key, body.encode(), "sha256").hexdigest()[:16]

def read(key, token):                                 # trust the content only if the signature fits
    body, _, sig = token.partition(".")
    good = hmac.new(key, body.encode(), "sha256").hexdigest()[:16]
    return json.loads(base64.urlsafe_b64decode(body)) if hmac.compare_digest(sig, good) else None

# every value below is a practice value
TOKEN_KEY, PLATFORM_KEY = b"practice-token-key", b"practice-platform-key"
SECRETS = {"report-worker": "practice-client-secret"}             # client secrets the token server knows
POLICY = {"report-worker": ("api://orders", {"orders:read"})}     # account → audience, allowed scopes
TRUST = {("platform", "batch/report-worker"): "report-worker"}    # whose workload counts as which account
LIFE, PROOF_LIFE = 5, 10                                          # token and proof lifetimes (minutes)

def issue(account, scope, now):                       # the token server writes a short access token
    aud, allowed = POLICY[account]
    if scope not in allowed:
        return "refused: scope not allowed"
    return sign(TOKEN_KEY, {"sub": account, "aud": aud, "scope": scope, "exp": now + LIFE})

def client_credentials(client_id, secret, scope, now):            # ② prove yourself with a secret
    if not hmac.compare_digest(SECRETS.get(client_id, ""), secret):
        return "refused: client authentication failed"
    return issue(client_id, scope, now)

def platform_proof(workload, now):                    # ③ the platform's proof for a running workload
    return sign(PLATFORM_KEY, {"iss": "platform", "sub": workload, "aud": "token-server",
                               "exp": now + PROOF_LIFE})

def exchange(proof, scope, now):                      # the token server swaps a proof for an access token
    c = read(PLATFORM_KEY, proof)
    if c is None or now >= c["exp"] or c["aud"] != "token-server":
        return "refused: the proof does not fit"
    account = TRUST.get((c["iss"], c["sub"]))
    return issue(account, scope, now) if account else "refused: not a trusted workload"

def api(name, need, token, now):                      # the receiving API: signature → expiry → audience → scope
    c = read(TOKEN_KEY, token)
    if c is None:
        return "401 bad signature"
    if now >= c["exp"]:
        return f"401 expired (exp {clock(c['exp'])})"
    if c["aud"] != name:
        return f"401 wrong audience (aud {c['aud']})"
    if need not in c["scope"].split():
        return "403 insufficient scope"
    return f"200 (sub {c['sub']})"

def show(token):
    c = read(TOKEN_KEY, token)
    return f"sub={c['sub']} aud={c['aud']} scope={c['scope']} exp={clock(c['exp'])}"

tok = client_credentials("report-worker", "practice-client-secret", "orders:read", t("03:10"))
print("1) 03:10 issued for the secret:", show(tok))
print("2) 03:12 read orders:", api("api://orders", "orders:read", tok, t("03:12")))
print("3) 03:15 read orders:", api("api://orders", "orders:read", tok, t("03:15")))
print("4) 03:12 same token at the payments API:", api("api://payments", "payments:refund", tok, t("03:12")))
print("5) 03:12 cancel an order (orders:write):", api("api://orders", "orders:write", tok, t("03:12")))
proof = platform_proof("batch/report-worker", t("03:20"))
tok2 = exchange(proof, "orders:read", t("03:20"))
print("6) 03:20 issued for the proof:", show(tok2))
print("7) 03:22 read orders:", api("api://orders", "orders:read", tok2, t("03:22")))
other = platform_proof("batch/other-job", t("03:20"))
print("8) 03:20 another workload's proof:", exchange(other, "orders:read", t("03:20")))
print("9) 03:30 the old proof:", exchange(proof, "orders:read", t("03:30")))
```

Output

```text
1) 03:10 issued for the secret: sub=report-worker aud=api://orders scope=orders:read exp=03:15
2) 03:12 read orders: 200 (sub report-worker)
3) 03:15 read orders: 401 expired (exp 03:15)
4) 03:12 same token at the payments API: 401 wrong audience (aud api://orders)
5) 03:12 cancel an order (orders:write): 403 insufficient scope
6) 03:20 issued for the proof: sub=report-worker aud=api://orders scope=orders:read exp=03:25
7) 03:22 read orders: 200 (sub report-worker)
8) 03:20 another workload's proof: refused: not a trusted workload
9) 03:30 the old proof: refused: the proof does not fit
```

Line 3) stops at expiry, line 4) at the audience (`aud`), and line 5) at the scope. A leaked token is narrow in time, in place and in what it can do. The token in line 6) looks exactly like the one in line 1), so the orders API cannot tell them apart. What changed is what the worker showed the token server.

## Why it works

1. **At night nobody is there to click a login screen.** So the program's own credential is the permission. RFC 6749 §4.4.1 says the same: client authentication is used as the authorization grant, so no further authorization request is needed.
2. **The shorter a credential lives, the less time a thief has.** Kubernetes' documentation calls long-lived bearer tokens a security risk because a disclosed token can be misused, and the OWASP Secrets Management Cheat Sheet says credentials generated on demand significantly reduce the blast radius of credential theft.
3. **One account per workload keeps the record and the permission clear.** According to Google Cloud, audit logs show the service account's name but not which application used it. Share one account and you cannot trace activity back, and the account grows wider as each application's needs pile up.
4. **Rotate with an overlap and nothing stops.** For services that accept two credentials at once, OWASP says to introduce the new credential, migrate consumers during a bounded overlap period, and then revoke the old one. The alternating-users strategy that AWS Secrets Manager offers for database secrets likewise lets an application that retrieves the secret during rotation still get valid credentials.
5. **A secret you never stored cannot leak.** To read the secret store, the worker already needs an identity the store recognizes. Google Cloud's advice about service account keys: if the application already has such an identity, authenticate with it directly instead of putting a key in the secret store. That is the third way.

::: why
From the first way to the third, fewer long-lived secrets exist. In the first the key travels all the way to the API; in the second the secret goes only as far as the token server; in the third nothing is stored. When everything that can leak ends soon, the size of an accident is bounded by time.
:::

## Where it breaks

- **The key ends up in code, logs or images.** Google Cloud says that if a key was submitted to a source code repository, deleting the file is not sufficient: delete the key itself as quickly as possible, because the history keeps it and others may already have seen it. OWASP says never to log plaintext secrets and never to hardcode them with a container image's `ENV` or `ARG`. It also notes that environment variables are generally accessible to all processes and may end up in logs or dumps.
- **Everything shares one wide account.** That invites the **confused deputy problem** (AWS IAM's definition: an entity without permission coerces a more-privileged entity into acting for it). It is the problem seen in [How Enterprises Build an Agent per Employee](/wiki/ai-llm/enterprise-agents). In the OWASP Non-Human Identities Top 10 (NHI Top 10) this is NHI5 (overprivileged) and NHI9 (reuse).
- **A key that was never changed.** That is NHI7 (long-lived secrets). Google Cloud recommends rotating service account keys at least every 90 days.
- **Rotation without an overlap.** The 02:10 line in the output above. Google Cloud advises against using expiring keys as the way to rotate, because they cause outages when not replaced in time.
- **Clocks disagree.** RFC 7519 §4.1.4 allows (MAY) a small leeway in the expiry check, usually no more than a few minutes. With a 5-minute lifetime, a server clock that is minutes off rejects a healthy token.
- **A person uses the service account.** NHI10 in the OWASP list. Google Cloud points out that when a key is used there is no reliable way to tell who used it.
- **A key that left its platform.** In Google Cloud's words, a service account key can be used in any environment. Once copied to a laptop it is outside the platform's protection. Address-based [security groups](/wiki/infra/security-group-ip) are a different layer of defence, so use both.

### What the official documents recommend

1. **Temporary credentials instead of long-lived keys**: AWS IAM best practices ("Require workloads to use temporary credentials with IAM roles"), Google Cloud ("avoid using service account keys whenever possible").
2. **A dedicated account per application; avoid default accounts**: Google Cloud.
3. **Only the permissions the task needs (least privilege)**: AWS IAM, OWASP Secrets Management Cheat Sheet.
4. **Rotate automatically, and at once on suspected compromise**: OWASP Secrets Management Cheat Sheet.
5. **Keep secrets in one place and log who requested which secret**: OWASP Secrets Management Cheat Sheet.
6. **Disable and delete unused accounts and keys**: Google Cloud (disable before deleting), AWS IAM, OWASP NHI1 (improper offboarding).
7. **The receiver checks the token is addressed to it**: Kubernetes ("Your application should always define the audience that it accepts"), RFC 7519 §4.1.3.

## Compared with

:::: compare
::: col
**User account**

Belongs to a person. Proven at a login screen with a password or passkey. Created and removed as the person joins and leaves. The log shows that person.
:::
::: col
**Service account**

Belongs to a workload. Proven with a key, a secret or the platform's proof. Created and removed as the workload is deployed and retired. The log shows that workload.
:::
::::

Each hop uses a different kind of authentication. A row marked "practice" is something people commonly do, not something a standard requires.

| Hop | Authentication | Basis |
|---|---|---|
| Person → internal app | OIDC login. [OAuth 2.0 and OpenID Connect](/wiki/cs/oauth-oidc) | Practice. OIDC is an identity layer on top of OAuth 2.0 |
| Service → model gateway | A key issued by the gateway | Practice. For example, LiteLLM's virtual keys limit the models each key may call and track its spend |
| Service → internal service | A token from the client credentials grant, or workload identity | RFC 6749 §4.4, each platform's documentation |
| MCP client → remote MCP server | An OAuth 2.1 access token. [Building MCP Servers: Auth and Security](/wiki/ai-llm/mcp-auth-security) | MCP specification (2026-07-28). This authorization flow is OPTIONAL and is for HTTP transports; stdio servers take credentials from the environment |
| Carrying the user's identity downstream | Token exchange. [Token Exchange and Calling on Someone's Behalf](/wiki/cs/token-exchange) | RFC 8693 |

## Check yourself

::: check
For each of the three ways, say what stays in the secret store, and how long a leaked copy of what the API sees keeps working.

First way: the key stays, and a leak works until the rotation ends (03:00 in the example). Second way: the client secret stays, and a leaked token ends 5 minutes later. Third way: nothing stays; the token ends after 5 minutes and the proof after 10.
:::

::: check
With an overlap of 0 minutes, why did the worker get 401 at 02:10? What order keeps it running?

The worker still held the old key it read at 01:50, and the orders API cut that key off at 02:00. Accept the new key first, and cut the old key only after every consumer has moved to the new one. The overlap must be at least as long as the worker's re-read interval (30 minutes).
:::

::: check
At 03:12 the orders token is shown to the payments API. What happens, and which field stops it?

401. The token's `aud` value is the orders API (`api://orders`), so the payments API refuses a token that is not addressed to it. That is why a leaked token works in one place only.
:::

::: check
Five batches share one service account. Explain in your own words at least two problems this causes.

The log shows only the account name, so you cannot tell which batch did what. The permissions of all five pile up on one account, so the narrowest batch holds the widest permission. When one batch is retired it is hard to know whether the account can go. And one leaked key leaks the permissions of all five at once.
:::
