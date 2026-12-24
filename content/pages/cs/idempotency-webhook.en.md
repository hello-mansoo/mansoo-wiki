---
{
  "title": "Idempotency, Retries and Webhooks",
  "summary": "Make the same request count once even if it arrives twice, so a cut-off request can be sent again without fear."
}
---
## Why bother?

You press "Pay" in an online shop, the page spins for a long time, and then says "timed out". If you press again, will you pay twice, or have you not paid at all yet?

On a network, **a timeout doesn't mean "failed"; it means "don't know"**. The request may never have reached the server, or the server may have finished the charge and only the answer got lost on the way back. If you don't resend, the payment may never happen; if you just resend, it may happen twice.

Idempotency removes that fork in the road. If **sending the same request any number of times is the same as sending it once**, then when you don't know, you simply send it again. Anything that moves money needs this. The same problem shows up in the other direction too: the webhook a payment provider uses to tell your server "payment done" can also arrive twice, or out of order.

## Names first

- **Idempotency**: sending the same request many times leaves the server in the same state as sending it once. In the words of the HTTP spec, "the intended effect on the server of multiple identical requests ... is the same as the effect for a single such request" (RFC 9110 §9.2.2).
- **Idempotent methods**: of the methods RFC 9110 defines, PUT, DELETE and the safe methods (GET, HEAD, OPTIONS, TRACE). **POST is not idempotent.** Neither is PATCH (RFC 5789 §2).
- **Safe methods**: methods that only read and don't ask the server to change anything (RFC 9110 §9.2.1).
- **Timeout and retry**: giving up on waiting when no answer arrives within a set time is a timeout; sending the same request again is a retry.
- **Idempotency key**: a unique value the client makes for each request. The server uses it to recognize "a retry of that earlier request". There is an IETF document for carrying it in an `Idempotency-Key` header, but it is still **a draft (Internet-Draft), not a standard (RFC)**. Payment providers such as Stripe already use a header with that name.
- **Exponential backoff**: multiplying the wait by a fixed factor after each failed try, with a cap so it doesn't grow forever.
- **Jitter**: mixing randomness into the wait so many clients don't all come back at the same instant.
- **Webhook**: when something happens, another service **sends an HTTP request to your server's address** to tell you. Payment providers use it a lot to say "payment complete".
- **HMAC signature**: a check value made from a secret key and a hash function. Only someone holding the key can make a matching value.

As an analogy, an idempotent request is **an elevator call button**. Press a lit button five more times and still only one elevator comes. A non-idempotent POST is closer to **a vending machine button**: every press drops another drink. An idempotency key gives the vending machine a memory: "I've already served this order number".

## Where we start

A shop's server (the "app" in the picture) is about to ask the payment provider's server to "charge ₩5,000 to the customer's card".

| What | Value at the start |
|---|---|
| charges | 0, money taken ₩0 |
| key store (on the server) | empty |
| what the app knows | nothing yet |
| network | the first answer gets lost on the way back (we set it up that way) |

We'll do it twice: once with no key, once with the idempotency key `order-42`.

## Step by step

The server has one rule. **For a key it hasn't seen, do the work and write the answer down next to the key. For a key it has seen, don't do the work; send the stored answer again.**

::: sketch
```json
{"caption": "The same ₩5,000 charge, answer lost to a timeout, then a retry: twice without a key, once with an idempotency key", "kind": "frames", "width": 800, "height": 560, "frames": [{"title": "start", "add": [{"id": "div", "type": "line", "x": 400, "y": 16, "x2": 400, "y2": 544, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 348, "x2": 780, "y2": 348, "tone": "mute"}, {"id": "tiL", "type": "text", "x": 127, "y": 26, "label": "without a key", "size": 20}, {"id": "bL0", "type": "box", "x": 20, "y": 48, "w": 110, "h": 40, "label": "app", "size": 19, "fill": "solid"}, {"id": "lL0", "type": "line", "x": 75, "y": 96, "x2": 75, "y2": 324, "tone": "mute"}, {"id": "bL1", "type": "box", "x": 270, "y": 48, "w": 110, "h": 40, "label": "payments", "size": 19, "fill": "solid"}, {"id": "lL1", "type": "line", "x": 325, "y": 96, "x2": 325, "y2": 324, "tone": "mute"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "app knows: nothing yet", "size": 18}, {"id": "gL", "type": "text", "x": 20, "y": 430, "label": "charges:", "size": 18}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "money taken: ₩0", "size": 18}, {"id": "tiR", "type": "text", "x": 471, "y": 26, "label": "with an idempotency key", "size": 20}, {"id": "bR0", "type": "box", "x": 420, "y": 48, "w": 110, "h": 40, "label": "app", "size": 19, "fill": "solid"}, {"id": "lR0", "type": "line", "x": 475, "y": 96, "x2": 475, "y2": 324, "tone": "mute"}, {"id": "bR1", "type": "box", "x": 670, "y": 48, "w": 110, "h": 40, "label": "payments", "size": 19, "fill": "solid"}, {"id": "lR1", "type": "line", "x": 725, "y": 96, "x2": 725, "y2": 324, "tone": "mute"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "app knows: nothing yet", "size": 18}, {"id": "gR", "type": "text", "x": 420, "y": 430, "label": "charges:", "size": 18}, {"id": "ttR", "type": "text", "x": 420, "y": 484, "label": "money taken: ₩0", "size": 18}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "key store: empty", "size": 18}], "note": "Both sides want the same thing: **one** charge of ₩5,000. The left sends no key; the right attaches an idempotency key (Idempotency-Key). On both sides, the first answer gets lost on its way back.", "guess": {"ask": "When the left request reaches the server, how many charges are there?", "choices": ["0", "1"], "answer": ["1"]}}, {"title": "left: request", "add": [{"id": "mL0", "type": "arrow", "x": 81, "y": 134, "x2": 319, "y2": 134, "label": "POST ₩5,000", "size": 18, "tone": "red"}, {"id": "cL0", "type": "circle", "x": 164, "y": 430, "r": 32, "label": "5,000", "size": 18, "tone": "yellow", "fill": "solid"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "money taken: ₩5,000", "size": 18, "tone": "red"}], "note": "The left app asks for the charge. The request ==reaches the server==, and the server charges ₩5,000. One coin appears in the charges."}, {"title": "left: answer lost", "add": [{"id": "mL0", "type": "arrow", "x": 81, "y": 134, "x2": 319, "y2": 134, "label": "POST ₩5,000", "size": 18}, {"id": "mL1", "type": "arrow", "x": 319, "y": 186, "x2": 160, "y2": 186, "label": "200 ch_1", "size": 18, "tone": "red"}, {"id": "xL", "type": "text", "x": 137, "y": 186, "label": "✕", "size": 22, "tone": "red"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "app knows: no idea (timed out)", "size": 18, "tone": "red"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "money taken: ₩5,000", "size": 18}], "note": "But the server's answer (**200 ch_1**) is lost on the way back. The app waits as long as it's willing to, then gives up (a timeout). It **can't tell** whether the charge happened.", "guess": {"ask": "If the app sends the same request again, how many charges on the left?", "choices": ["still 1", "2"], "answer": ["2"]}}, {"title": "left: send again", "add": [{"id": "mL1", "type": "arrow", "x": 319, "y": 186, "x2": 160, "y2": 186, "label": "200 ch_1", "size": 18}, {"id": "mL2", "type": "arrow", "x": 81, "y": 238, "x2": 319, "y2": 238, "label": "again: POST ₩5,000", "size": 18, "tone": "red"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "app knows: no idea (timed out)", "size": 18}, {"id": "cL1", "type": "circle", "x": 246, "y": 430, "r": 32, "label": "5,000", "size": 18, "tone": "yellow", "fill": "solid"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "money taken: ₩10,000 (twice!)", "size": 18, "tone": "red"}], "note": "The app waits 0.5 s and sends the same request again. To the server this is just **a new charge request**. ==Another coin== appears in the charges."}, {"title": "left: answer arrives", "add": [{"id": "mL2", "type": "arrow", "x": 81, "y": 238, "x2": 319, "y2": 238, "label": "again: POST ₩5,000", "size": 18}, {"id": "mL3", "type": "arrow", "x": 319, "y": 290, "x2": 81, "y2": 290, "label": "200 ch_2", "size": 18, "tone": "red"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "app knows: thinks there is only ch_2", "size": 18, "tone": "red"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "money taken: ₩10,000 (twice!)", "size": 18}], "note": "This time the answer (**200 ch_2**) arrives. The app believes there's one charge, but the customer was ==charged twice==: ₩10,000 left their card.", "guess": {"ask": "What does the server do with the right side's first request?", "choices": ["charge only", "charge + store key", "store key only"], "answer": ["charge + store key"]}}, {"title": "right: request with key", "add": [{"id": "mL3", "type": "arrow", "x": 319, "y": 290, "x2": 81, "y2": 290, "label": "200 ch_2", "size": 18}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "app knows: thinks there is only ch_2", "size": 18}, {"id": "mR0", "type": "arrow", "x": 481, "y": 134, "x2": 719, "y2": 134, "label": "POST ₩5,000 + key", "size": 18, "tone": "red"}, {"id": "cR0", "type": "circle", "x": 564, "y": 430, "r": 32, "label": "5,000", "size": 18, "tone": "yellow", "fill": "solid"}, {"id": "ttR", "type": "text", "x": 420, "y": 484, "label": "money taken: ₩5,000", "size": 18, "tone": "red"}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "key store: order-42 → 200 ch_1", "size": 18, "tone": "red"}], "note": "Now the right side. The app makes a unique key for this payment (**order-42**) and attaches it. The server charges, and writes the key and ==the first answer it sent== into its key store."}, {"title": "right: answer lost", "add": [{"id": "mR0", "type": "arrow", "x": 481, "y": 134, "x2": 719, "y2": 134, "label": "POST ₩5,000 + key", "size": 18}, {"id": "mR1", "type": "arrow", "x": 719, "y": 186, "x2": 560, "y2": 186, "label": "200 ch_1", "size": 18, "tone": "red"}, {"id": "xR", "type": "text", "x": 537, "y": 186, "label": "✕", "size": 22, "tone": "red"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "app knows: no idea (timed out)", "size": 18, "tone": "red"}, {"id": "ttR", "type": "text", "x": 420, "y": 484, "label": "money taken: ₩5,000", "size": 18}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "key store: order-42 → 200 ch_1", "size": 18}], "note": "On the right, too, the first answer (**200 ch_1**) is lost. Again the app can't tell whether the charge happened. But this time it holds the same key.", "guess": {"ask": "Resending with the same key: how many charges on the right?", "choices": ["still 1", "2"], "answer": ["still 1"]}}, {"title": "right: again, same key", "add": [{"id": "mR1", "type": "arrow", "x": 719, "y": 186, "x2": 560, "y2": 186, "label": "200 ch_1", "size": 18}, {"id": "mR2", "type": "arrow", "x": 481, "y": 238, "x2": 719, "y2": 238, "label": "again: POST ₩5,000 + key", "size": 18, "tone": "red"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "app knows: no idea (timed out)", "size": 18}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "key store: order-42 found → reuse", "size": 18, "tone": "red"}], "note": "After 0.5 s the app sends again **with the same key**. The server finds order-42 in its key store. The amount matches the first request, so it ==doesn't charge== and takes out the stored answer."}, {"title": "right: stored answer", "add": [{"id": "mR2", "type": "arrow", "x": 481, "y": 238, "x2": 719, "y2": 238, "label": "again: POST ₩5,000 + key", "size": 18}, {"id": "mR3", "type": "arrow", "x": 719, "y": 290, "x2": 481, "y2": 290, "label": "200 ch_1 (stored answer)", "size": 18, "tone": "red"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "app knows: ch_1 (matches reality)", "size": 18, "tone": "red"}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "key store: order-42 → 200 ch_1", "size": 18}], "note": "The server sends back the same answer as before (**200 ch_1**). Still one charge. However many times the app resends, ==it's the same as sending once==. That's idempotency."}]}
```
:::

The left half does it with no key, the right half with an idempotency key. Time flows downward. A red ✕ is an answer lost on its way back, and each yellow coin is one charge that really left the card.

Let's build the server in the picture as code. The first answer is lost on purpose, and the app sends once more.

```python
class PaymentServer:
    def __init__(self):
        self.charges = []   # money that actually left the card
        self.saved = {}     # idempotency key → (request content, first answer)

    def post_charge(self, amount, key=None):
        if key in self.saved:
            first_amount, first_answer = self.saved[key]
            if amount != first_amount:
                return "422: same key, different content"
            return first_answer + " (stored answer sent again)"
        self.charges.append(amount)                  # money leaves the card
        answer = f"200 ch_{len(self.charges)}"
        if key is not None:
            self.saved[key] = (amount, answer)
        return answer

def pay(server, amount, key):
    """The request reaches the server, but say the first answer is lost on the way back."""
    for attempt in (1, 2):
        answer = server.post_charge(amount, key)
        if attempt == 1:
            print("  try 1: no answer → timeout, sending again")
            continue
        print("  try 2:", answer)

for key in (None, "order-42"):
    server = PaymentServer()
    print("idempotency key:", key)
    pay(server, 5000, key)
    print("  charges:", server.charges, "→ total", sum(server.charges), "won")
print("same key, different amount:", server.post_charge(9000, "order-42"))
```

Output

```text
idempotency key: None
  try 1: no answer → timeout, sending again
  try 2: 200 ch_2
  charges: [5000, 5000] → total 10000 won
idempotency key: order-42
  try 1: no answer → timeout, sending again
  try 2: 200 ch_1 (stored answer sent again)
  charges: [5000] → total 5000 won
same key, different amount: 422: same key, different content
```

With no key there are two charges (10,000 won); with a key there is one (5,000 won). The second answer `200 ch_1` is the first charge's answer sent again. The last line is a mistake: the same key with a different amount. The server catches it because it stored the first request's content too. The draft says to answer this with 422 (SHOULD, §2.7).

### When to retry: backoff and jitter

If the server is slow because it's busy, sending again right away only adds to its load. So the waits grow. Here is the formula from the AWS Architecture Blog: waiting `min(cap, base * 2 ** attempt)` is capped exponential backoff, and picking a random wait between 0 and that value is Full Jitter.

```python
import random

BASE, CAP = 0.5, 8.0        # first wait 0.5 s, never longer than 8 s
rng = random.Random(7)      # a fixed seed gives the same numbers every run

print("try   exp. backoff   full jitter (random from 0 to backoff)")
for attempt in range(6):
    backoff = min(CAP, BASE * 2 ** attempt)
    jitter = rng.uniform(0, backoff)
    print(f"{attempt:>3}   {backoff:>9.1f} s   {jitter:>9.2f} s")

# Four clients failed at the same moment. When does their first retry land?
plain = [min(CAP, BASE * 2 ** 0) for _ in range(4)]
spread = [round(rng.uniform(0, min(CAP, BASE * 2 ** 0)), 2) for _ in range(4)]
print("no jitter:  ", plain)
print("with jitter:", spread)
```

Output

```text
try   exp. backoff   full jitter (random from 0 to backoff)
  0         0.5 s        0.16 s
  1         1.0 s        0.15 s
  2         2.0 s        1.30 s
  3         4.0 s        0.29 s
  4         8.0 s        4.29 s
  5         8.0 s        2.93 s
no jitter:   [0.5, 0.5, 0.5, 0.5]
with jitter: [0.03, 0.25, 0.02, 0.22]
```

Without jitter, all four clients come back together exactly 0.5 s later. With jitter they spread out between 0 and 0.5 s. The seed is fixed so these numbers come out the same every run; in real code you don't fix it.

### The other direction: webhooks

Now the payment provider calls you. When a payment finishes, the provider sends a POST request to your webhook address. That request crosses the network too, so the same things happen. According to Stripe's docs, if your server doesn't answer with a 2xx, live mode retries for up to three days with exponential backoff; the same event can arrive twice; and there's no guarantee events arrive in the order they were created.

So the receiving side does four things: ① check the signature, ② check the signing time isn't too old, ③ skip event ids it has already handled, and ④ stop late, old news from moving a status backwards. The signature follows the scheme Stripe describes: join the signing time and the body as `time.body` and compute HMAC-SHA256. The secret is fake.

```python
import hashlib, hmac, json

SECRET = b"whsec_fake_secret_for_docs"   # a fake signing secret (only the provider and I know it)
NOW, TOLERANCE = 1_800_000_000, 300      # "now" in seconds, and a 5-minute tolerance

def sign(t, body):                       # what the provider computes when sending
    return hmac.new(SECRET, f"{t}.{body}".encode(), hashlib.sha256).hexdigest()

def verify(header, body):                # what I compute when receiving
    items = [part.split("=", 1) for part in header.split(",")]
    t = int(next(v for k, v in items if k == "t"))
    sigs = [v for k, v in items if k == "v1"]
    if not any(hmac.compare_digest(sign(t, body), s) for s in sigs):
        return "400 signature does not match"
    if abs(NOW - t) > TOLERANCE:
        return "400 signature too old"
    return None

seen, status = set(), {}                 # event ids already handled, current status per payment
ORDER = ["created", "succeeded", "refunded"]

def webhook(header, body):
    problem = verify(header, body)
    if problem:
        return problem
    event = json.loads(body)
    if event["id"] in seen:
        return "200 already handled, skipped"
    seen.add(event["id"])
    pay, new, old = event["payment"], event["status"], status.get(event["payment"])
    if old is not None and ORDER.index(new) <= ORDER.index(old):
        return f"200 late old news ({new}), status stays {old}"
    status[pay] = new
    return f"200 {pay}: {old} → {new}"

def deliver(event, t=NOW):               # how the provider sends one event
    body = json.dumps(event)
    return f"t={t},v1={sign(t, body)}", body

succeeded = deliver({"id": "evt_2", "payment": "pay_7", "status": "succeeded"})
created = deliver({"id": "evt_1", "payment": "pay_7", "status": "created"})
header, body = deliver({"id": "evt_3", "payment": "pay_8", "status": "succeeded"})
old = deliver({"id": "evt_4", "payment": "pay_8", "status": "succeeded"}, NOW - 600)
print("1)", webhook(*succeeded))                           # "succeeded" arrives first
print("2)", webhook(*created))                             # "created" arrives late
print("3)", webhook(*succeeded))                           # the same event again
print("4)", webhook(header, body.replace("pay_8", "pay_9")))  # body swapped
print("5)", webhook(*old))                                 # signed 10 minutes ago
```

Output

```text
1) 200 pay_7: None → succeeded
2) 200 late old news (created), status stays succeeded
3) 200 already handled, skipped
4) 400 signature does not match
5) 400 signature too old
```

1) and 2) arrived in swapped order. This example decides that a payment status only moves one way (created → succeeded → refunded), and news that would move it backwards is noted but doesn't change the status. Another option is to read the current status again from the provider's API (Stripe's docs). In 3) the same event arrived twice but was handled once. Webhook handling has to be idempotent too.

## Why it works

1. **A timeout means "don't know".** The client can't tell whether the server did the work. So what matters is whether it's safe to send again.
2. **GET, PUT and DELETE are idempotent by meaning.** "Read this", "set my address to Seoul", "delete this post" give the same result if done twice. That's why RFC 9110 says these requests may be repeated automatically if the connection fails before the response is read.
3. **POST means "process one more of these".** Send it twice and it's processed twice. RFC 9110 says a client SHOULD NOT automatically retry a non-idempotent request, unless it has some means to know the request is actually idempotent.
4. **An idempotency key is exactly that means.** With a name tag on the request, the server recognizes "that earlier request" and returns its first result. Then even a POST becomes a button you can press again, like the elevator's.
5. **Retry slowly, and spread out.** A retry is a "selfish" act that spends more of the server's time, so if the server is overloaded and everyone retries at once, recovery takes longer (Amazon Builders' Library). Exponential backoff widens the gaps; jitter breaks up the crowd.

::: why
Idempotency is what makes "if in doubt, send again" safe. The sender resends slowly with the same key; the receiver recognizes work already done by the key or the event id. Requests and webhooks run on the same idea.
:::

## Where it breaks

- **Charge and store the key as one unit.** If the server charges and then stops before writing the key, the next retry charges again. Writing the charge and the key in one transaction closes that gap.
- **If the same key arrives twice at the same moment**, both requests may decide "new key". Put a unique constraint on the key column or take a lock. The draft says a retry that arrives while the first request is still being processed should get 409 Conflict (SHOULD, §2.6–§2.7).
- **Make keys random and free of personal data.** The draft RECOMMENDS a UUID or similar random value, and Stripe suggests V4 UUIDs and says not to use personal data such as email addresses as keys.
- **Keys have a lifetime.** Stripe (API v1) removes keys once they're at least 24 hours old, and treats a later request with that key as new. A retry days later isn't protected by the key.
- **Even an error comes back unchanged.** Stripe (API v1) saves the first answer once processing has begun, so even if that answer was a 500 error, the same key gets the same 500. Resending with the same key won't change the result, so check whether the charge really happened through the provider's API.
- **Pick which errors to retry.** Client errors such as 4xx mostly won't succeed if the same request is sent again, while server errors may succeed later (Amazon Builders' Library). The 409 above is an exception: send it again a little later with nothing changed (draft §2.7). Cap the number of retries too.
- **Answer a webhook with 2xx first.** If heavy work (updating the books, say) causes a timeout, the provider counts it as failed and sends it again. Stripe says to return 2xx right away, before any complex logic, and hand processing to an asynchronous queue.
- **Check a webhook signature against the raw body.** If a framework rebuilds the JSON or changes whitespace, the signature won't match. Compare with a constant-time comparison such as `hmac.compare_digest`. Stripe's libraries default to a 5-minute tolerance, and setting it to 0 turns the time check off entirely.

## Compared with

:::: compare
::: col
**Idempotency key (the sender attaches it)**

- Direction: my server → payment provider
- What identifies a repeat: a key I made
- Answer to the second request: the first answer, sent again
:::
::: col
**Webhook event id (the receiver remembers it)**

- Direction: payment provider → my server
- What identifies a repeat: the event id the provider gave
- Answer to the second request: 2xx, with no processing
:::
::::

It's worth comparing with transactions as well. A transaction binds several changes inside one request into "all or nothing"; idempotency binds many copies of the same request into "once". A real payment server needs both.

::: fold
**If you know JavaScript**

`fetch()` has no retry built in, so you write it yourself. Set the timeout with `AbortSignal.timeout(ms)`, and the key point is to reuse **the same key** on every try. Below, the code runs against a fake `fetch` that drops the first answer.

```javascript
const charges = [];
const saved = new Map();   // idempotency key → first answer sent
let calls = 0;

// a fake fetch: the server does the work, but the first answer is lost to a timeout
async function fakeFetch(url, { headers, body }) {
  const key = headers["Idempotency-Key"];
  let answer = saved.get(key);
  if (!answer) {
    charges.push(JSON.parse(body).amount);
    answer = `200 ch_${charges.length}`;
    saved.set(key, answer);
  }
  if (++calls === 1) throw new DOMException("timed out", "TimeoutError");
  return answer;
}

async function pay(amount) {
  const key = crypto.randomUUID();   // made once per payment, not once per try
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await fakeFetch("/charges", {
        headers: { "Idempotency-Key": key },
        body: JSON.stringify({ amount }),
        signal: AbortSignal.timeout(5000),   // with the real fetch, this cuts the request after 5 s
      });
    } catch (err) {
      if (err.name !== "TimeoutError") throw err;
      console.log(`try ${attempt + 1}: timed out, sending again with the same key`);
      await new Promise((r) => setTimeout(r, Math.random() * Math.min(8000, 100 * 2 ** attempt)));
    }
  }
}

console.log(await pay(5000), "· charges:", charges);
```

Output

```text
try 1: timed out, sending again with the same key
200 ch_1 · charges: [ 5000 ]
```
:::

## Check yourself

::: check
A payment request ended in a timeout. Why is "it failed, so just send it again" dangerous? Explain in your own words.

A timeout means we don't know whether the server did the work. It may have finished the charge and lost only the answer. Send the POST again without an idempotency key and the server sees a new charge and charges once more.
:::

::: check
You sent PUT "set my address to Seoul" three times, and POST "charge ₩5,000" three times. What is left on the server in each case?

The PUT leaves one state: the address is Seoul (idempotent). The POST without a key creates three charges. With the same idempotency key there is one charge, and the second and third get the first answer back unchanged.
:::

::: check
Rebuild it without looking: write a server function that handles idempotency keys on paper. What does it store, and when does it return the stored answer?

For each key it stores (request content, first answer). For a new key it does the work and writes both. For a known key with the same content it skips the work and returns the stored answer; with different content it answers with an error (422 in the draft).
:::

::: check
A webhook "payment succeeded" event arrived twice with the same id, and a "payment created" event arrived after it. How should the receiving server handle them?

First check the signature and the signing time. Record event ids so the second "payment succeeded" is not processed, only answered with 2xx. Don't let the late "payment created" move the status backwards. If needed, read the current status again from the provider's API.
:::
