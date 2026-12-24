---
{
  "title": "How online payment is really built",
  "summary": "Card numbers go only into the PG's window; the server checks the amount against its own order and confirms with a secret key; retries carry an idempotency key so they count once."
}
---
## Why bother?

Say you're buying a pair of sneakers for 39,000 won. What if, just before pressing Pay, someone opens the browser's developer tools and changes the amount to 100 won? If the confirmation reply gets cut off and the shop sends the request again, will the money leave twice? And may the shop keep card numbers on its server?

Real payment systems are built to answer these three questions.

1. **The browser is in the customer's hands.** Never trust an amount that came from it; compare it with the order amount the shop server wrote down beforehand.
2. **Networks drop things.** Attach an idempotency key so a resent request is handled only once.
3. **Card numbers are typed only into the PG's window.** The shop server never touches them.

This page uses the flow from the official docs of Toss Payments, a Korean payment gateway, as its example. Other providers may name and order their APIs differently. At the end we compare it with Stripe.

## Names first

- **Payment gateway (PG)**: a company that connects a shop to card companies and banks and processes payments for it. Toss Payments is one.
- **Card issuer (card company)**: the company that issued the customer's card. According to the Toss Payments docs, it authenticates the card owner and, once the payment is approved, takes the amount from the card limit or account.
- **SDK (Software Development Kit) and payment window**: the library the PG gives the shop to put in its web page, and the PG's own screen that library opens. Card details are typed into that screen.
- **Authentication and approval**: Toss Payments splits a payment into request → authentication → approval. In authentication the card company confirms "this person owns the card"; approval actually takes the money and finishes the payment.
- **paymentKey · orderId · amount**: the payment number the PG made, the order number the shop chose, and the amount. After authentication, these three come back attached to the shop's success URL (successUrl).
- **Secret key**: the shop's private key for calling the confirm, cancel and lookup APIs. It stays on the server and never goes anywhere else.
- **Idempotency and idempotency key**: the property that sending the same request several times has the same result as sending it once, and the unique value attached to a request to get that property. The header is called `Idempotency-Key`.
- **Webhook**: an HTTP request the PG sends on its own to an address the shop registered, when a payment's status changes.
- **PCI DSS (Payment Card Industry Data Security Standard)**: the card industry's security standard for anyone who stores, processes or transmits card data.

Confirming is like **a shop that phones the card company itself instead of trusting the receipt a customer hands over**. The values on the success URL are the receipt the customer brought; the confirm API is the check-up call, dialed with a number only the shop knows (the secret key).

## Where we start

There are four players.

| Who | Holds | Now |
|---|---|---|
| the customer's (Mina's) browser | the shop's page, the PG's SDK | sneakers for 39,000 won in the cart |
| shop server | order table, secret key | order table empty |
| PG | payment records, link to card companies | no record |
| card company | Mina's card limit | 0 charges |

The order number is order-1001 and the payment key is pay_001. A real paymentKey is a much longer value made by the PG; here we use made-up ones that are easy to read. No example uses a real key or a real card number.

## Step by step

The rule: **the shop server writes the amount down first. It compares the amount that comes back with that value, then the server asks for approval with the secret key. When resending, it attaches the same idempotency key.**

::: sketch
```json
{"caption": "One card payment: save order → payment window → authenticate → success URL → check amount → confirm → charge → webhook", "kind": "frames", "width": 800, "height": 700, "frames": [{"title": "start", "add": [{"id": "hB", "type": "box", "x": 40, "y": 18, "w": 110, "h": 42, "label": "browser", "size": 19}, {"id": "hS", "type": "box", "x": 243, "y": 18, "w": 153, "h": 42, "label": "shop server", "size": 19}, {"id": "hP", "type": "box", "x": 500, "y": 18, "w": 110, "h": 42, "label": "PG", "size": 19}, {"id": "hC", "type": "box", "x": 626, "y": 18, "w": 165, "h": 42, "label": "card company", "size": 19}, {"id": "lB", "type": "line", "x": 95, "y": 74, "x2": 95, "y2": 516, "tone": "mute"}, {"id": "lS", "type": "line", "x": 320, "y": 74, "x2": 320, "y2": 516, "tone": "mute"}, {"id": "lP", "type": "line", "x": 555, "y": 74, "x2": 555, "y2": 516, "tone": "mute"}, {"id": "lC", "type": "line", "x": 708, "y": 74, "x2": 708, "y2": 516, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 534, "x2": 780, "y2": 534, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "shop orders: empty", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "PG record: none", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 632, "label": "shop received: nothing", "size": 19}, {"id": "s3", "type": "text", "x": 40, "y": 666, "label": "card charges: 0", "size": 19}], "note": "Mina wants a pair of sneakers for 39,000 won. The shop server's order table is empty, and the PG and the card company have no record.", "guess": {"ask": "Before the payment window opens, what does the shop server do first?", "choices": ["save order + amount", "call the card company", "nothing"], "answer": ["save order + amount"]}}, {"title": "save order", "add": [{"id": "m0", "type": "arrow", "x": 101, "y": 112, "x2": 314, "y2": 112, "tone": "red"}, {"id": "t0", "type": "text", "x": 110, "y": 99, "label": "order (39,000 won)", "tone": "red", "size": 18}, {"id": "t1", "type": "text", "x": 332, "y": 131, "label": "save order-1001", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "shop orders: order-1001 · 39,000 won · unpaid", "tone": "red", "size": 19}], "note": "When Mina presses ‘Place order’, the shop server first writes the order number (**order-1001**) and the amount (==39,000 won==) in its own table. That's the yardstick for later."}, {"title": "payment window", "add": [{"id": "m0", "type": "arrow", "x": 101, "y": 112, "x2": 314, "y2": 112}, {"id": "t0", "type": "text", "x": 110, "y": 99, "label": "order (39,000 won)", "size": 18}, {"id": "t1", "type": "text", "x": 332, "y": 131, "label": "save order-1001", "size": 18}, {"id": "m2", "type": "arrow", "x": 101, "y": 168, "x2": 549, "y2": 168, "tone": "red"}, {"id": "t2", "type": "text", "x": 132, "y": 155, "label": "pay 39,000 won", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "shop orders: order-1001 · 39,000 won · unpaid", "size": 19}], "note": "In the browser, the PG's SDK opens **the PG's payment window**. The card number is typed into that window and goes only to the PG. The shop server ==never receives the card number==.", "guess": {"ask": "Once the card company confirms the owner, has money left the account?", "choices": ["yes, right away", "not yet"], "answer": ["not yet"]}}, {"title": "authenticate", "add": [{"id": "m2", "type": "arrow", "x": 101, "y": 168, "x2": 549, "y2": 168}, {"id": "t2", "type": "text", "x": 132, "y": 155, "label": "pay 39,000 won", "size": 18}, {"id": "m3", "type": "arrow", "x": 561, "y": 196, "x2": 702, "y2": 196, "tone": "red"}, {"id": "t3", "type": "text", "x": 572, "y": 183, "label": "check owner", "tone": "red", "size": 18}, {"id": "m4", "type": "arrow", "x": 702, "y": 224, "x2": 561, "y2": 224, "tone": "red"}, {"id": "t4", "type": "text", "x": 588, "y": 211, "label": "owner OK", "tone": "red", "size": 18}, {"id": "t5", "type": "text", "x": 370, "y": 243, "label": "issue paymentKey", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "PG record: pay_001 · 39,000 won · IN_PROGRESS", "tone": "red", "size": 19}], "note": "The card company **authenticates Mina as the card owner**. The PG makes a payment key (**pay_001**) and records the status IN_PROGRESS. No money has moved yet."}, {"title": "success URL", "add": [{"id": "m3", "type": "arrow", "x": 561, "y": 196, "x2": 702, "y2": 196}, {"id": "t3", "type": "text", "x": 572, "y": 183, "label": "check owner", "size": 18}, {"id": "m4", "type": "arrow", "x": 702, "y": 224, "x2": 561, "y2": 224}, {"id": "t4", "type": "text", "x": 588, "y": 211, "label": "owner OK", "size": 18}, {"id": "t5", "type": "text", "x": 370, "y": 243, "label": "issue paymentKey", "size": 18}, {"id": "m6", "type": "arrow", "x": 549, "y": 280, "x2": 101, "y2": 280, "tone": "red"}, {"id": "t6", "type": "text", "x": 346, "y": 267, "label": "go to success URL", "tone": "red", "size": 18}, {"id": "m7", "type": "arrow", "x": 101, "y": 308, "x2": 314, "y2": 308, "tone": "red"}, {"id": "t7", "type": "text", "x": 110, "y": 295, "label": "success URL, query", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "PG record: pay_001 · 39,000 won · IN_PROGRESS", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 632, "label": "shop received: paymentKey=pay_001 · amount=39000", "tone": "red", "size": 19}], "note": "The PG sends the browser to the shop's **success URL**, with paymentKey, orderId and ==amount=39000== attached. These values passed through the customer's hands.", "guess": {"ask": "Who has to check the amount that came back on the success URL?", "choices": ["the shop server", "the browser", "the card company"], "answer": ["the shop server"]}}, {"title": "check amount", "add": [{"id": "m6", "type": "arrow", "x": 549, "y": 280, "x2": 101, "y2": 280}, {"id": "t6", "type": "text", "x": 346, "y": 267, "label": "go to success URL", "size": 18}, {"id": "m7", "type": "arrow", "x": 101, "y": 308, "x2": 314, "y2": 308}, {"id": "t7", "type": "text", "x": 110, "y": 295, "label": "success URL, query", "size": 18}, {"id": "t8", "type": "text", "x": 332, "y": 327, "label": "39,000 = 39,000 ✓", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 632, "label": "shop received: paymentKey=pay_001 · amount=39000", "size": 19}], "note": "The shop server compares the amount it received (39,000) with **the amount in its own table** (39,000). They match, so it passes. Had 100 arrived, it would stop here and never confirm.", "guess": {"ask": "After the check, who sends the confirm request?", "choices": ["the shop server", "the browser"], "answer": ["the shop server"]}}, {"title": "confirm", "add": [{"id": "t8", "type": "text", "x": 332, "y": 327, "label": "39,000 = 39,000 ✓", "size": 18}, {"id": "m9", "type": "arrow", "x": 326, "y": 364, "x2": 549, "y2": 364, "tone": "red"}, {"id": "t9", "type": "text", "x": 335, "y": 351, "label": "confirm, secret key", "tone": "red", "size": 18}], "note": "The shop server calls the PG's confirm API (`POST /v1/payments/confirm`): paymentKey, orderId and amount in the body, the **secret key** and an idempotency key in the headers. Only the server has the secret key."}, {"title": "card approves", "add": [{"id": "m9", "type": "arrow", "x": 326, "y": 364, "x2": 549, "y2": 364}, {"id": "t9", "type": "text", "x": 335, "y": 351, "label": "confirm, secret key", "size": 18}, {"id": "m10", "type": "arrow", "x": 561, "y": 392, "x2": 702, "y2": 392, "tone": "red"}, {"id": "t10", "type": "text", "x": 594, "y": 379, "label": "approve", "tone": "red", "size": 18}, {"id": "m11", "type": "arrow", "x": 702, "y": 420, "x2": 561, "y2": 420, "tone": "red"}, {"id": "t11", "type": "text", "x": 588, "y": 407, "label": "deducted", "tone": "red", "size": 18}, {"id": "m12", "type": "arrow", "x": 549, "y": 448, "x2": 326, "y2": 448, "tone": "red"}, {"id": "t12", "type": "text", "x": 346, "y": 435, "label": "200 · status DONE", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "shop orders: order-1001 · 39,000 won · paid", "tone": "red", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "PG record: pay_001 · 39,000 won · DONE", "tone": "red", "size": 19}, {"id": "s3", "type": "text", "x": 40, "y": 666, "label": "card charges: 1 · 39,000 won", "tone": "red", "size": 19}], "note": "The PG asks the card company to approve, and the card company **takes 39,000 won from Mina's card limit**. The PG answers status ==DONE==, and the shop marks the order paid.", "guess": {"ask": "If the payment is cancelled later, how does the shop find out?", "choices": ["the PG's webhook", "the customer tells it"], "answer": ["the PG's webhook"]}}, {"title": "done · webhook", "add": [{"id": "m10", "type": "arrow", "x": 561, "y": 392, "x2": 702, "y2": 392}, {"id": "t10", "type": "text", "x": 594, "y": 379, "label": "approve", "size": 18}, {"id": "m11", "type": "arrow", "x": 702, "y": 420, "x2": 561, "y2": 420}, {"id": "t11", "type": "text", "x": 588, "y": 407, "label": "deducted", "size": 18}, {"id": "m12", "type": "arrow", "x": 549, "y": 448, "x2": 326, "y2": 448}, {"id": "t12", "type": "text", "x": 346, "y": 435, "label": "200 · status DONE", "size": 18}, {"id": "m13", "type": "arrow", "x": 314, "y": 476, "x2": 101, "y2": 476, "tone": "red"}, {"id": "t13", "type": "text", "x": 148, "y": 463, "label": "'paid' page", "tone": "red", "size": 18}, {"id": "m14", "type": "arrow", "x": 549, "y": 504, "x2": 326, "y2": 504, "tone": "red"}, {"id": "t14", "type": "text", "x": 351, "y": 491, "label": "webhook: changed", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "shop orders: order-1001 · 39,000 won · paid", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "PG record: pay_001 · 39,000 won · DONE", "size": 19}, {"id": "s3", "type": "text", "x": 40, "y": 666, "label": "card charges: 1 · 39,000 won", "size": 19}], "note": "The shop shows the 'payment done' page. If the status changes later (a cancellation, a bank-transfer deposit), the PG tells the shop by **webhook**. The shop answers 200 within 10 seconds and re-checks amount and status with the payment lookup API."}]}
```
:::

From left to right the four columns are the customer's browser, the shop server, the PG and the card company. Time runs downward, and red marks what happened in this step. The four bottom lines are each party's records.

Now let's run the same flow with a small program that pretends to be the PG. It connects to no real PG, and a line in a list stands in for billing the card company. It includes a customer who changed the amount, a shop that resends after losing a reply, and a browser that tries to confirm without the secret key.

```python
import base64, uuid

SECRET_KEY = "test_sk_FAKE_DO_NOT_USE"                     # a fake key; real keys never go in code
AUTH = "Basic " + base64.b64encode((SECRET_KEY + ":").encode()).decode()

class ToyPG:
    """A pretend PG. Writing a line in charges stands in for billing the card company."""
    def __init__(self):
        self.payments, self.answers, self.charges, self.refunds = {}, {}, [], []

    def authenticate(self, order_id, amount):              # the moment card authentication ends in the window
        key = f"pay_{len(self.payments) + 1:03d}"
        self.payments[key] = {"orderId": order_id, "amount": amount, "status": "IN_PROGRESS"}
        return {"paymentKey": key, "orderId": order_id, "amount": amount}   # what rides on the success URL

    def confirm(self, auth, idem_key, paymentKey, orderId, amount):
        if auth != AUTH:
            return {"http": 401}
        if idem_key in self.answers:                       # same idempotency key: return the first answer
            return self.answers[idem_key]
        p = self.payments[paymentKey]
        if (p["orderId"], p["amount"]) != (orderId, amount):
            answer = {"http": 400, "reason": "does not match the authenticated payment"}
        else:
            self.charges.append((paymentKey, amount))      # bill the card company
            p["status"] = "DONE"
            answer = {"http": 200, "status": "DONE", "totalAmount": amount}
        self.answers[idem_key] = answer
        return answer

    def cancel(self, auth, idem_key, paymentKey, cancelAmount):
        if auth != AUTH:
            return {"http": 401}
        if idem_key and idem_key in self.answers:
            return self.answers[idem_key]
        self.refunds.append((paymentKey, cancelAmount))
        answer = {"http": 200, "canceled": cancelAmount}
        if idem_key:
            self.answers[idem_key] = answer
        return answer

pg, orders = ToyPG(), {}                                   # orders = the shop server's order table (DB)

def create_order(order_id, amount):                         # written on the server before the window opens
    orders[order_id] = {"amount": amount, "paid": False, "idem": str(uuid.uuid4())}

def on_success(query, check_amount=True):                   # the shop server receiving the success URL
    order = orders[query["orderId"]]
    if check_amount and query["amount"] != order["amount"]:
        return f"not confirmed: order says {order['amount']:,} won ≠ received {query['amount']:,} won"
    answer = pg.confirm(AUTH, order["idem"], query["paymentKey"], query["orderId"], query["amount"])
    order["paid"] = answer["http"] == 200
    return f"{answer['http']} {answer.get('status', '')} {answer.get('totalAmount', 0):,} won"

create_order("order-1001", 39000)
print("① honest customer:", on_success(pg.authenticate("order-1001", 39000)))

create_order("order-1002", 39000)                           # a customer who changed the amount to 100 in the browser
print("② shop without the check:", on_success(pg.authenticate("order-1002", 100), check_amount=False),
      "→ 39,000 won order marked paid?", orders["order-1002"]["paid"])
create_order("order-1003", 39000)
print("③ shop that checks:", on_success(pg.authenticate("order-1003", 100)))

create_order("order-1004", 39000)
query = pg.authenticate("order-1004", 39000)
first = on_success(query)                                   # pretend this answer got lost on the network
again = on_success(query)                                   # same order → resend with the same key
print("④ confirm resent with the same key:", first, "/", again, "· charges for this payment:",
      sum(1 for k, _ in pg.charges if k == query["paymentKey"]))

for label, keys in [("no key", [None, None]), ("same key", ["refund-1"] * 2)]:
    pg.refunds.clear()
    for k in keys:                                          # a 5,000 won partial refund, resent after a lost answer
        pg.cancel(AUTH, k, "pay_001", 5000)
    print(f"⑤ partial refund resent ({label}): {len(pg.refunds)} refund(s), {sum(a for _, a in pg.refunds):,} won in total")

print("⑥ browser confirming by itself, no secret key:", pg.confirm("", "x", "pay_003", "order-1003", 100)["http"])
print("card company charges:", pg.charges)
```

Output

```text
① honest customer: 200 DONE 39,000 won
② shop without the check: 200 DONE 100 won → 39,000 won order marked paid? True
③ shop that checks: not confirmed: order says 39,000 won ≠ received 100 won
④ confirm resent with the same key: 200 DONE 39,000 won / 200 DONE 39,000 won · charges for this payment: 1
⑤ partial refund resent (no key): 2 refund(s), 10,000 won in total
⑤ partial refund resent (same key): 1 refund(s), 5,000 won in total
⑥ browser confirming by itself, no secret key: 401
card company charges: [('pay_001', 39000), ('pay_002', 100), ('pay_004', 39000)]
```

- ② This toy PG does check that the approved amount equals the authenticated amount. But the customer opened the window with 100 won, so 100 won is what was authenticated. The two match, so it passes. Only **the shop knows** the sneakers cost 39,000 won.
- ③ The shop server compares with the amount in its own order table and catches it at once. The Toss Payments docs also say that if the amounts differ, you should cancel the payment and tell the buyer.
- ④ Even if the first confirm reply is lost, resending with the same idempotency key makes the PG return its first answer instead of processing again. One charge.
- ⑤ Requests that create something new each time, such as a partial refund, are riskier. Without a key, 5,000 won is refunded twice.
- ⑥ A browser without the secret key can't call the confirm API (a 401 response).

## Why it works

1. **Values from the browser can be changed by the customer.** The amount handed to the payment window and the amount on the success URL both pass through the customer's browser. So the yardstick must be the amount the shop server wrote down **before** the window opened. The Toss Payments docs also say to store orderId and amount on the server before requesting payment, and check that the values that come back match.
2. **All the PG knows is "an authenticated payment".** The PG doesn't know what was in the cart. Only the shop can check the amount against the product's price.
3. **Splitting authentication from approval leaves room to check.** No money moves during authentication. The card company takes the money only after the shop has checked the amount and called for approval. The Toss Payments docs give "data consistency and ease of integration" as the reason requests and approvals are separate.
4. **Only the server with the secret key confirms.** The Toss Payments docs say that without the secret key, a paymentKey alone can't call any API. A key in the browser is visible to anyone through developer tools, so the browser calls the shop server's own address and only the server calls the PG.
5. **Networks drop things.** If a confirm request goes out and no answer returns, the shop can't tell whether it was processed. It has to resend, and if the same idempotency key is attached, the PG recognizes work it already did and returns the first answer.
6. **A payment's status keeps changing later.** Things that happen when the shop didn't ask, such as a cancellation or a bank-transfer deposit, reach the shop first by webhook.

::: why
Every payment rule comes from one line: "decisions that move money are made only between servers that can be trusted". The browser only shows the way; the amount check and the approval happen between the shop server and the PG. And since even server-to-server calls can drop, an idempotency key keeps it to "exactly once".
:::

## Where it breaks

- **Time limit on approval**: the Toss Payments API reference says that if the confirm API isn't called within the 10 minutes an authentication stays valid, the payment expires. If the customer closes the window before reaching the success URL, nothing gets confirmed, so it ends with no money taken.
- **Idempotency key rules**: Toss Payments accepts an idempotency key header on every POST API. Make the key a sufficiently random value such as a UUID (at most 300 characters); it stays valid for 15 days from first use. Sending the same key again while the first request is still being processed returns a 409 error (IDEMPOTENT_REQUEST_PROCESSING). Stripe accepts keys up to 255 characters and may remove keys once they're at least 24 hours old, and it rejects the same key sent with different parameters. Create the key **once per attempt**, store it, and reuse that exact value when resending. A new key on every resend achieves nothing.
- **A double-clicked button**: two clicks send two requests that reach the server almost at once. To make one order lead to one approval, check and change the order's status in one indivisible step. [Race Condition · Mutex](/wiki/cs/race-condition-lock) covers the same problem.
- **Receiving webhooks**: Toss Payments asks for a 200 response within 10 seconds of a webhook. Without one, it resends up to 7 times (over 3 days and 19 hours from the first attempt). Verify the signature header, and for payment webhooks re-check the amount and status with the payment lookup API even after the signature checks out. Stripe's docs say the same event may arrive more than once and in no guaranteed order, so record the event ids you've processed and skip repeats. More in [Idempotency, Retries and Webhooks](/wiki/cs/idempotency-webhook).
- **Cancels and refunds**: the Toss Payments cancel API (`POST /v1/payments/{paymentKey}/cancel`) requires a cancel reason (cancelReason); leaving out the cancel amount (cancelAmount) cancels the whole payment. A full cancel sets the status to CANCELED, a partial one to PARTIAL_CANCELED. Resending the same partial cancel without a key can process it twice, as in ⑤ above, so cancels get a key too.
- **Never receive card numbers on the shop server**: per the PCI SSC, PCI DSS applies to every entity that stores, processes or transmits cardholder data. When the PG serves the whole payment window (a redirect or an iframe), the shop server never touches card numbers, which shrinks what it must protect a great deal. A PCI SSC FAQ from the PCI DSS v3 days says a merchant whose payment pages all come from the third party can use the shortest self-assessment (SAQ A), and that if any element of the payment page comes from the merchant's site, it can't. The shop's page that sends customers to the window still needs protecting: if it's tampered with, customers can be sent somewhere else.
- **Handling the secret key**: keys starting with test_sk are test keys and keys starting with live_sk are live keys (Toss Payments). Don't put keys in code or on GitHub; keep them in the server's secret store. Basic authentication is only base64 encoding, not encryption, so anyone who sees the header sees the key.

## Compared with

:::: compare
::: col
**Toss Payments (payment window → server confirm)**

The browser opens the payment window with an amount and, after authentication, comes back to the success URL. Money moves only when the shop server has checked the stored amount and called the confirm API. The shop checks the amount **right before approval**.
:::
::: col
**Stripe (PaymentIntent)**

The shop server first creates a PaymentIntent with the amount and currency and passes only its client secret to the browser. Stripe.js in the browser uses that value to confirm the payment, and the recommended way for the server to learn the result is a webhook. The server sets the amount **from the start**.
:::
::::

A Stripe PaymentIntent is an object that follows one payment from start to finish. Its status moves from requires_payment_method (waiting for a payment method), through requires_action if extra authentication such as 3D Secure is needed, to processing and succeeded. Stripe says to create the PaymentIntent as soon as the amount is known and, if checkout is interrupted, to reuse the same object instead of creating a new one, with an idempotency key based on the cart's id to avoid duplicates. Stripe's docs now recommend Checkout Sessions over PaymentIntents for most integrations. Either way, the secret key stays on the server, webhooks bring the status, and idempotency keys make retries safe.

It also resembles "Sign in with Google" in [How Login Is Really Built](/wiki/cs/login-flow): the shop server takes a one-time value the browser brought back (an authorization code, a paymentKey) and sends it directly to the other server together with its own secret (the client secret, the secret key) to settle it. Neither trusts the browser's value alone.

::: fold
**If you know JavaScript**

Let's build just the shape of a confirm request with the `Request` object that modern Node.js ships; nothing is sent. The Basic authentication header is only "secret key + colon" in base64, so decoding it gives the key right back. That's why this code must only ever run on the server.

```javascript
const secretKey = "test_sk_FAKE_DO_NOT_USE";                  // a fake key
const auth = "Basic " + Buffer.from(secretKey + ":").toString("base64");

// Only build the request; nothing is sent
const request = new Request("https://api.tosspayments.com/v1/payments/confirm", {
  method: "POST",
  headers: { Authorization: auth, "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() },
  body: JSON.stringify({ paymentKey: "pay_001", orderId: "order-1001", amount: 39000 }),
});
console.log(request.method, new URL(request.url).pathname);
console.log("Authorization:", request.headers.get("authorization"));
console.log("decoded:", Buffer.from(auth.slice("Basic ".length), "base64").toString());
console.log("body:", await request.text());
```

Output

```text
POST /v1/payments/confirm
Authorization: Basic dGVzdF9za19GQUtFX0RPX05PVF9VU0U6
decoded: test_sk_FAKE_DO_NOT_USE:
body: {"paymentKey":"pay_001","orderId":"order-1001","amount":39000}
```
:::

## Check yourself

::: check
What happens if the shop server passes the amount from the success URL straight to the confirm API? Explain in your own words why the PG can't stop it.

If the customer opens the window with 100 won, a 100-won payment is authenticated and 100 comes back on the success URL. Confirming that as-is passes, because to the PG the authenticated and approved amounts match, and a 39,000-won order ends up paid with 100 won. Only the shop knows the product's price, so it must compare with the order amount it stored.
:::

::: check
A confirm reply got lost. What happens if you resend with a newly made idempotency key, and what if you reuse the first one?

A new key looks like a brand-new request to the PG, so it gets processed again. For a request that creates something new each time, such as a partial refund, that can happen twice. Reusing the first key lets the PG recognize work it already did and return its first answer, so there's one charge and the shop learns the result.
:::

::: check
Redraw it without looking: draw the customer's browser, the shop server, the PG and the card company as columns, then draw the arrows in order from saving the order to the webhook. Which arrow carries the secret key?

Place order (browser → shop) → open the payment window (browser → PG) → authenticate the card owner (PG ↔ card company) → go to the success URL (PG → browser → shop) → check the amount (shop) → confirm (shop → PG) → approve and take the money (PG ↔ card company) → result (PG → shop) → webhook (PG → shop). The secret key rides only on the confirm request from the shop server to the PG.
:::

::: check
The same status-change webhook arrived twice. How should the shop server handle it?

Check the signature first and answer 200 within 10 seconds. Keep a record of processed events and skip ones already handled. Don't trust the webhook's content alone: re-check amount and status with the payment lookup API before updating the order table.
:::
