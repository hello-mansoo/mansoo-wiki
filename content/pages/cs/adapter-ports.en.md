---
{
  "title": "The Adapter Pattern and Ports and Adapters",
  "summary": "Wrap an outside API whose shape doesn't fit so it matches your own contract, and give each outside system its own adapter."
}
---
## Why bother?

The previous page showed that a rule only needs to look at a contract (an interface). But real outside services don't know our contract. If an exchange SDK is shaped differently from what your rule wants, should you bend the rule to fit the SDK?

Say an exchange SDK asks for prices with a `ticker("KRW-BTC")` function and answers with a list, `[{"trade_price": 95000.0}]`. When something fails it raises its own exception carrying an HTTP status code (429, 503). Payment, mail and database services each speak their own language too.

- Call the SDK straight from the rule and its way of talking seeps all through the rule: symbol codes like "KRW-BTC", prices that arrive as decimals, handling for 429.
- Switch exchanges, or get a new SDK version, and the rule has to change.
- Testing the rule means placing orders on a real exchange. That's a test that costs money.

So we hire an interpreter: a thin layer that turns the rule's words into the exchange's words, and the exchange's answers and failures back into the rule's words.

## Names first

- **Adapter pattern**: a structural pattern in the Design Patterns book (Gamma, Helm, Johnson, Vlissides, 1994). The book's stated intent is "Convert the interface of a class into another interface clients expect." Its other name is Wrapper. There are four parts.
  - **Target**: the interface the caller uses. Here, the `Broker` contract.
  - **Client**: whoever calls the target. Here, the buying rule.
  - **Adaptee**: something that already exists but has the wrong shape. Here, the exchange SDK.
  - **Adapter**: the piece that makes the adaptee fit the target's shape. The client calls the adapter, and the adapter calls the adaptee to do the work.
- **Ports and Adapters**: a structure Alistair Cockburn laid out in a 2005 article, also called Hexagonal Architecture. The article states its intent as "Allow an application to equally be driven by users, programs, automated test or batch scripts," and also to let the application be developed and tested apart from its real devices and databases.
  - **Core (the application)**: the inside, where the business rules live.
  - **Port**: one conversation the core has with the outside. The article says "A port identifies a purposeful conversation." The name was picked to recall ports in an operating system, where any device that follows the port's protocol can be plugged in. In code, it's an interface the core defines.
  - **Adapter**: one for each outside device. It turns the port's words into signals that device understands.
  - **Primary (driving) actor**: whoever calls the core, such as a screen, automated tests or a batch script.
  - **Secondary (driven) actor**: whatever the core calls, such as a database, a notification service, or this page's exchange.
- **Error normalization**: turning the outside world's many failures (429, 503, a dropped connection…) into the few errors the core knows.
- **Redaction**: removing secrets such as API keys or tokens so they don't end up in logs.

The hexagon has no special meaning. Cockburn wrote, "The hexagon is not a hexagon because the number six is important"; the shape just leaves room to draw ports.

Think of a travel plug adapter. Your charger (the core) stays the same, and so does the wall socket abroad (the outside service). Only the adapter in between changes from country to country.

## Where we start

The core side looks like this.

| What | Starting state |
|---|---|
| Buying rule, the `buy_the_dip` function | Reference price 100,000. If the price now is 5% or more below it (now × 100 ≤ reference × 95), buy 10,000 won's worth |
| Port `Broker` (owned by the core) | `price(symbol) -> int`, `buy(symbol, krw) -> str` (an order id) |
| The core's error, `BrokerError` | Three kinds: `rate_limited`, `unavailable`, `rejected` |

The outside exchange SDK says the same things in other words. This SDK and its values are made up for practice.

| The port's words | The made-up exchange SDK's words |
|---|---|
| `price("BTC")` → `95000` | `ticker("KRW-BTC")` → `[{"market": "KRW-BTC", "trade_price": 95000.0}]` |
| `buy("BTC", 10000)` → order id | `place_order(market="KRW-BTC", side="bid", ord_type="price", price="10000", headers=…)` → `{"uuid": "v-7f3a", …}` |
| Failure is one exception, `BrokerError` | Failure is a `VendorHTTPError` exception carrying 429 (too many requests) or 503 (can't handle it right now) |
| Knows no keys | Needs an API key in the `Authorization` header |

This practice exchange is set up to answer the first order request with 429 and a resend with 201 (order accepted). It is also set up so that a 429 means the order was not taken.

## Step by step

The rule: **The core talks only to its port. Translating into outside words, attaching keys, retrying, turning failures into the core's error, and hiding secrets are all the adapter's job.**

::: sketch
```json
{"caption": "The buying rule talks only to the Broker port; the adapter translates, adds keys, retries, maps errors. A fake swaps in", "kind": "frames", "width": 940, "height": 560, "frames": [{"title": "start", "add": [{"id": "core", "type": "box", "x": 20, "y": 40, "w": 500, "h": 240}, {"id": "core_t", "type": "text", "x": 36, "y": 60, "label": "core", "size": 20}, {"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100}, {"id": "rule0", "type": "text", "x": 56, "y": 110, "label": "buying rule", "size": 20}, {"id": "rule1", "type": "text", "x": 56, "y": 148, "label": "buy_the_dip", "size": 18}, {"id": "err", "type": "text", "x": 36, "y": 212, "label": "error: BrokerError", "size": 18}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "result: none yet", "size": 19, "tone": "gray"}, {"id": "port", "type": "box", "x": 320, "y": 70, "w": 200, "h": 170, "tone": "blue", "fill": "hachure"}, {"id": "port0", "type": "text", "x": 334, "y": 98, "label": "port Broker", "size": 19}, {"id": "port1", "type": "text", "x": 334, "y": 152, "label": "price → int", "size": 18}, {"id": "port2", "type": "text", "x": 334, "y": 198, "label": "buy → order id", "size": 18}, {"id": "h_ad", "type": "text", "x": 560, "y": 54, "label": "adapters", "size": 18, "tone": "gray"}, {"id": "h_out", "type": "text", "x": 780, "y": 54, "label": "outside", "size": 18, "tone": "gray"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "vendor SDK", "size": 19}, {"id": "fa", "type": "box", "x": 560, "y": 180, "w": 190, "h": 64, "label": "FakeBroker", "size": 19}, {"id": "mem", "type": "box", "x": 780, "y": 180, "w": 140, "h": 64, "label": "order list", "size": 19}, {"id": "a_pv", "type": "arrow", "x": 520, "y": 112, "x2": 560, "y2": 112, "tone": "blue"}, {"id": "a_vs", "type": "arrow", "x": 750, "y": 112, "x2": 780, "y2": 112}, {"id": "card", "type": "box", "x": 20, "y": 300, "w": 900, "h": 245}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "The port's words", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "  price(\"BTC\") → int   ·   buy(\"BTC\", 10000) → order id", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "The vendor SDK's words", "size": 19}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "  ticker(\"KRW-BTC\") → [{\"trade_price\": 95000.0}]", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "  place_order(…, headers) · fails with VendorHTTPError", "size": 18}], "note": "Inside the ==core== on the left sits the buying rule, and on its edge is the **port** the core defined. Right now the VendorBroker adapter is plugged into the port, and behind it is a vendor SDK that speaks a completely different language.", "guess": {"ask": "When the rule calls price(\"BTC\"), what name reaches the SDK?", "choices": ["BTC", "KRW-BTC"], "answer": ["KRW-BTC"]}}, {"title": "ask the price", "add": [{"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100, "tone": "red", "fill": "hachure"}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "now 95,000 · ref 100,000", "size": 19, "tone": "red"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "tone": "red", "fill": "hachure", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "vendor SDK", "tone": "red", "fill": "hachure", "size": 19}, {"id": "a_rp", "type": "arrow", "x": 290, "y": 130, "x2": 320, "y2": 130, "tone": "red"}, {"id": "a_pv", "type": "arrow", "x": 520, "y": 112, "x2": 560, "y2": 112, "tone": "red"}, {"id": "a_vs", "type": "arrow", "x": 750, "y": 112, "x2": 780, "y2": 112, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "rule → port:  price(\"BTC\")", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "adapter → SDK:  ticker(\"KRW-BTC\")", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "SDK → adapter:  [{\"trade_price\": 95000.0}]", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "adapter → rule:  95000  (decimal → int)", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "rule decides:  95,000 × 100 ≤ 100,000 × 95 → buy", "size": 18, "tone": "red"}], "note": "The rule calls `price(\"BTC\")` on the port. The adapter turns the symbol into the code `KRW-BTC`, asks the SDK, and ==turns the decimal price== (**95000.0**) into an integer. The price is down 5% or more, so the rule decides to buy.", "guess": {"ask": "Who attaches the API key when the order goes out?", "choices": ["the buying rule", "the adapter", "the port"], "answer": ["the adapter"]}}, {"title": "order and 429", "add": [{"id": "res", "type": "text", "x": 36, "y": 254, "label": "now 95,000 · ordering", "size": 19, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "rule → port:  buy(\"BTC\", 10000)", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "adapter → SDK: place_order(\"KRW-BTC\",\"bid\",\"price\",\"10000\")", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "               + key header Authorization: Bearer …", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "SDK → adapter:  429 too many requests", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "log:  [log] 429 rate_limited try 1 key=sk-***", "size": 18, "tone": "gray"}], "note": "The rule calls `buy(\"BTC\", 10000)`. The adapter translates it into SDK words and ==puts the API key in a header==; the rule never sees the key. The exchange answers **429** (too many requests), and the log keeps only the key's first three characters.", "guess": {"ask": "What does the adapter do after a 429?", "choices": ["sends it once more", "hands 429 to the rule"], "answer": ["sends it once more"]}}, {"title": "retry", "remove": ["a_rp", "k4"], "add": [{"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "→ bought: v-7f3a", "size": 19, "tone": "blue"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "adapter → SDK:  same order again (429 is worth a retry)", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "SDK → adapter:  201 {\"uuid\": \"v-7f3a\"}", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "adapter → rule:  \"v-7f3a\"", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "the rule never learns there was a 429", "size": 18}], "note": "A 429 is worth retrying, so the adapter sends it ==once more==. This time 201 comes back with an order id (**v-7f3a**). The rule never even learns there was a 429.", "guess": {"ask": "Another day the exchange answers 503. What does the rule get?", "choices": ["VendorHTTPError(503)", "BrokerError"], "answer": ["BrokerError"]}}, {"title": "maintenance (503)", "add": [{"id": "res", "type": "text", "x": 36, "y": 254, "label": "→ skipped: unavailable", "size": 19, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "another day: the exchange is under maintenance", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "SDK → adapter:  503 can't handle it right now", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "adapter:  unavailable → no retry", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "adapter → rule:  BrokerError(\"unavailable\")", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "log:  [log] 503 unavailable try 1 key=sk-***", "size": 18, "tone": "gray"}], "note": "Another day the exchange is under maintenance and answers **503**. Retrying won't help, so the adapter stops and turns the SDK's exception into ==the core's own error==, `BrokerError(\"unavailable\")`. The rule catches that one exception and skips.", "guess": {"ask": "Swap in the fake adapter. How many lines of the buying rule change?", "choices": ["0", "a few", "almost all"], "answer": ["0"]}}, {"title": "swap in the fake", "remove": ["a_pv", "a_vs"], "add": [{"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100, "tone": "red", "fill": "hachure"}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "→ bought: fake-1", "size": 19, "tone": "blue"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "tone": "gray", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "vendor SDK", "tone": "gray", "size": 19}, {"id": "fa", "type": "box", "x": 560, "y": 180, "w": 190, "h": 64, "label": "FakeBroker", "tone": "red", "fill": "hachure", "size": 19}, {"id": "mem", "type": "box", "x": 780, "y": 180, "w": 140, "h": 64, "label": "order list", "tone": "red", "fill": "hachure", "size": 19}, {"id": "a_rp", "type": "arrow", "x": 290, "y": 130, "x2": 320, "y2": 130, "tone": "red"}, {"id": "a_pf", "type": "arrow", "x": 520, "y": 212, "x2": 560, "y2": 212, "tone": "red"}, {"id": "a_fm", "type": "arrow", "x": 750, "y": 212, "x2": 780, "y2": 212, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "FakeBroker plugged into the port (VendorBroker out)", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "rule → port:  price(\"BTC\") → 94000", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "rule → port:  buy(\"BTC\", 10000) → \"fake-1\"", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "inside the fake:  orders = [('BTC', 10000)]", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "0 network calls · no key · no money", "size": 19}], "note": "Now plug the **FakeBroker** adapter into the port. Given a price of 94,000, the rule buys and the fake writes the order in its list. The buying rule ==did not change by a single line==."}, {"title": "summary", "remove": ["a_rp", "a_pf", "a_fm"], "add": [{"id": "core", "type": "box", "x": 20, "y": 40, "w": 500, "h": 240, "tone": "blue", "fill": "hachure"}, {"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "the rule changed by 0 lines", "size": 19, "tone": "blue"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "vendor SDK", "size": 19}, {"id": "fa", "type": "box", "x": 560, "y": 180, "w": 190, "h": 64, "label": "FakeBroker", "size": 19}, {"id": "mem", "type": "box", "x": 780, "y": 180, "w": 140, "h": 64, "label": "order list", "size": 19}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "core:  buying rule · port Broker · BrokerError", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "adapter:  renaming · key · retry · error mapping · redaction", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "outside:  vendor SDK (real) · order list (fake)", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "outside words change → edit only the adapter", "size": 18, "tone": "blue"}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "buying threshold changes → edit only the core", "size": 18, "tone": "blue"}], "note": "Summary: the core knows only its rule, its port and its own error. Translating, the key, retrying, mapping errors and redaction are ==the adapter's job==, so when the outside changes, only the adapter changes."}]}
```
:::

The big box on the left is the core, and the box on its right edge is the port. The middle column holds the adapters, the right column the outside systems. The card below lists what was said at that step, in the port's words and in the exchange's words.

Here's the same story in code. It's all in one file, but if you split it by the file names in the comments, `core.py` imports none of the outside files.

```python
from typing import Protocol

# ── core.py: the core rule, the port (contract), the core's own error ──
class BrokerError(Exception):              # the only exchange error the core knows
    def __init__(self, kind):              # kind: rate_limited | unavailable | rejected
        super().__init__(kind)
        self.kind = kind

class Broker(Protocol):                    # the port: only what the core needs
    def price(self, symbol: str) -> int: ...
    def buy(self, symbol: str, krw: int) -> str: ...

def buy_the_dip(broker: Broker, symbol: str, ref: int, krw: int) -> str:
    try:
        now = broker.price(symbol)
        if now * 100 > ref * 95:           # not down 5% or more: wait
            return f"wait: {now:,} won"
        return "bought: " + broker.buy(symbol, krw)
    except BrokerError as e:
        return "skipped: " + e.kind

# ── vendor_sdk.py: a made-up exchange SDK. Different names, different shapes ──
class VendorHTTPError(Exception):
    def __init__(self, status):
        super().__init__(status)
        self.status = status

class VendorClient:
    def __init__(self, replies):           # replies: status codes to answer order requests with
        self.replies = list(replies)
    def ticker(self, market):
        return [{"market": market, "trade_price": 95000.0}]
    def place_order(self, market, side, ord_type, price, headers):
        status = self.replies.pop(0)
        if status != 201:
            raise VendorHTTPError(status)
        return {"uuid": "v-7f3a", "market": market, "side": side}

# ── vendor_broker.py: the adapter. Port shape <-> exchange shape ──
class VendorBroker:
    KINDS = {429: "rate_limited", 503: "unavailable"}
    def __init__(self, client, api_key, retries=1):
        self.client, self.key, self.retries = client, api_key, retries
    def price(self, symbol):
        rows = self.client.ticker("KRW-" + symbol)       # BTC -> KRW-BTC
        return int(rows[0]["trade_price"])               # 95000.0 -> 95000
    def buy(self, symbol, krw):
        for attempt in range(1 + self.retries):
            try:
                r = self.client.place_order("KRW-" + symbol, side="bid", ord_type="price",
                                            price=str(krw), headers={"Authorization": "Bearer " + self.key})
                return r["uuid"]
            except VendorHTTPError as e:
                kind = self.KINDS.get(e.status, "rejected")
                print(f"  [log] {e.status} {kind} try {attempt + 1} key={self.key[:3]}***")
                if kind != "rate_limited":             # retry only when it can help
                    break
        raise BrokerError(kind)

# ── fake_broker.py: an adapter for tests. No network, no key ──
class FakeBroker:
    def __init__(self, prices):
        self.prices, self.orders = prices, []
    def price(self, symbol):
        return self.prices[symbol]
    def buy(self, symbol, krw):
        self.orders.append((symbol, krw))
        return f"fake-{len(self.orders)}"

fake = FakeBroker({"BTC": 94_000})
print("fake 1", buy_the_dip(fake, "BTC", 100_000, 10_000), fake.orders)
print("fake 2", buy_the_dip(FakeBroker({"BTC": 97_000}), "BTC", 100_000, 10_000))
print("real 1", buy_the_dip(VendorBroker(VendorClient([429, 201]), "sk-demo-123"), "BTC", 100_000, 10_000))
print("real 2", buy_the_dip(VendorBroker(VendorClient([503]), "sk-demo-123"), "BTC", 100_000, 10_000))
```

Output

```text
fake 1 bought: fake-1 [('BTC', 10000)]
fake 2 wait: 97,000 won
  [log] 429 rate_limited try 1 key=sk-***
real 1 bought: v-7f3a
  [log] 503 unavailable try 1 key=sk-***
real 2 skipped: unavailable
```

The `[log]` lines print before their result lines because the adapter logs while it works, and the rule hands back its answer afterwards.

## Why it works

1. The core decides the port's shape. It lists only what the rule needs (one price, one order), so each exchange's own vocabulary never enters the rule.
2. The only place that knows the outside words is that exchange's adapter. When the SDK changes, you edit that one adapter file.
3. Failures get translated too. The rule only has to catch one exception, `BrokerError`, and the adapter is the one that knows which status codes are worth retrying.
4. Several adapters can plug into the same port. Cockburn's article gives this example: run the automated tests first against a fake repository (a mock) that returns fixed values from memory, and plug in the real database later.
5. That delivers the goal: you can develop and test the core without a real exchange, and tests or a scheduler can drive the same core.

::: why
"The core owns the port; adapters follow the port." That one line is all of it. So when the outside changes, only the adapter on the outside changes.
:::

Real services split things the same way. For example, the server's `*Adapter.ts` files wrap every outside provider and handle authentication, retries, error normalization and redaction, and the team agrees that no provider SDK is called outside an adapter. Exchange orders go through an exchange adapter, brokerage orders through a brokerage adapter.

## Where it breaks

- **A port that copies the outside shape**: if exchange names like `ticker(market)` or `trade_price` end up in the port, the adapter just passes things through and the outside vocabulary leaks into the core. Name the port in the core's own words.
- **Retry only when it's safe**: this practice exchange is set up so that a 429 means the order wasn't taken. With a real exchange, first check what that company's documentation actually promises. If the connection drops and you can't tell whether the order went in, blindly resending can buy twice. That's where an idempotency key, which makes the same request count only once, is needed.
- **An adapter that swallows the rule**: once a decision like "buy when it's down 5%" slips into the adapter, switching exchanges means rewriting the rule too. The Design Patterns book also says the work an adapter does spans a range, from "simple interface conversion" to "supporting an entirely different set of operations." So decide how much the adapter gets to do. On this page that's translating, keys, retries, mapping errors and redaction.
- **A fake that drifts from the real thing**: a `FakeBroker` object always succeeds; the real one throws 429s and 503s. Trust only the fake and you never test the failure paths. Let the fake simulate failures too, or run the same tests against the real adapter to check that both keep the same contract.
- **Secrets leaking into logs**: the adapter is the only place that touches the key, so redaction happens there too. The example keeps the key's first three characters and replaces the rest with `***`.
- **Small scripts**: building ports and adapters for a script you'll run once and throw away is more ceremony than it's worth.

## Compared with

:::: compare
::: col
**Adapter pattern (Gamma et al., 1994)**

A small design that changes one class's shape. It wraps an existing class, without editing it, in the interface the caller wants. It says nothing about where the wrapper should live.
:::
::: col
**Ports and Adapters (Cockburn, 2005)**

A structure that sets the edges of a whole application. The core owns its ports, and each outside system gets its own adapter. Both the callers (tests, screens) and the things being called (databases, exchanges) go through adapters.
:::
::::

The Design Patterns book also compares Adapter with its neighbors. A Decorator adds behavior while keeping the interface the same, and a Proxy stands in for another object without changing its interface. Adapter is the one that changes the interface. In his 1996 article on dependency inversion, Robert C. Martin also used an adapter to connect a `Lamp` class from an outside library he couldn't modify to his own contract.

It resembles an API gateway too. A gateway is a separate server on the network that swaps keys and keeps records; an adapter is code inside your own program. The idea of "keep all the talking to the outside in one place" is the same.

::: fold
**If you know JavaScript**

`fetch()` doesn't throw when the server answers 503. MDN says outright that a fetch promise does not reject on HTTP error statuses. So the adapter has to look at `res.ok` and turn it into the core's error. The code below starts a practice server on your own machine to show it.

```js
import http from "node:http";

// A practice exchange: it always answers orders with 503 (maintenance)
const server = http.createServer((req, res) => { res.statusCode = 503; res.end('{"error":"maintenance"}'); });
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const url = `http://127.0.0.1:${server.address().port}/orders`;

class BrokerError extends Error {}

async function buy() {                       // inside the adapter
  const res = await fetch(url, { method: "POST" });
  console.log("fetch result:", res.status, "ok =", res.ok);   // 503, yet no throw
  if (!res.ok) throw new BrokerError(res.status === 503 ? "unavailable" : "rejected");
  return res.json();
}

try {
  await buy();
} catch (e) {
  console.log("error the core gets:", e.constructor.name, e.message);
}
server.close();
```

Output

```text
fetch result: 503 ok = false
error the core gets: BrokerError unavailable
```
:::

## Check yourself

::: check
In a new version, the exchange SDK renames the `trade_price` field to `last`. Which file, and which part of it, do you edit? What about the buying rule and the `FakeBroker` class?

Only one line in the `price` method of `vendor_broker.py` (`rows[0]["trade_price"]`). The buying rule and `FakeBroker` follow only the port, so they stay as they are.
:::

::: check
If the practice exchange answered `[429, 429]` instead of `[503]`, what would the result line be? How many log lines print?

With `retries=1` it tries twice. Two log lines print, `429 rate_limited try 1` and `429 rate_limited try 2`, then the adapter raises `BrokerError("rate_limited")`, so the result is "skipped: rate_limited".
:::

::: check
Suppose you had shaped the port like the exchange SDK, as `ticker(market) -> list[dict]`. What gets worse? Explain it in your own words.

The rule would have to know the exchange's symbol codes like "KRW-BTC", the `trade_price` field, and decimal prices. Switching exchanges would mean editing the rule, and the fake adapter would have to imitate the exchange's response shape. The translation the adapter used to do leaks into the core.
:::

::: check
Redraw it without looking: draw four boxes (core, port, adapter, outside system) and attach a port for sending mail (`send(to, subject)`). Mark which boxes stay the same and which change when you swap a real mail adapter for a fake one.

The core and the port stay the same. The adapter box changes from "real mail adapter" to "fake adapter that piles sent letters into a list," and the outside mail service box disappears entirely in tests.
:::
