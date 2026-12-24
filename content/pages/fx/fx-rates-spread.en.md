---
{
  "title": "Base rate, cash and wire rates, and the spread",
  "summary": "Banks hang a buying price and a selling price above and below one middle value, the base rate."
}
---
## Why bother?

The news says the rate is 1,450 won per dollar, yet a bank charges you over 1,470 for dollar bills. Is the bank wrong?

No. Banks put a separate **price for buying and price for selling** above and below one middle value. Without seeing that, you can't compare what currency exchange really costs, or tell what a "90% rate discount" is 90% off.

## Names first

- **Base rate**: the reference rate defined by Korea's Foreign Exchange Transaction Regulation.
  - **Until 2026-12-31**: "the market average rate: the volume-weighted average of US dollar spot trades (settling two business days later) made through foreign exchange brokers from 9:00 to 15:30 on the latest trading day."
  - **From 2027-01-01**: for the dollar it becomes "the 4 p.m. time-weighted average price (TWAP) of the latest business day." It averages rates taken from brokered trades within five minutes either side of each hour (Ministry of Economy and Finance notice 2026-88).
- **Arbitraged base rate**: the base rate for currencies other than the dollar and the yuan (yen, euro and so on). It multiplies that currency's international rate against the dollar by the dollar base rate. In other words, it's a cross rate worked out through the dollar.
- **Bank's posted rates**: the rate sheet a bank publishes for its customers. The "base rate" column on that sheet is the bank's own middle value, so there's no promise it equals the regulation's base rate.
- **Spread**: the gap between what customers pay when they buy and what they get when they sell. The bank's costs, risk and profit live there.
- **Cash rate**: the rate for buying and selling paper money. Shipping, storing and insuring bills costs money, so its spread is the widest.
- **Telegraphic transfer (wire) rate**: the rate for electronic transfers between accounts. No paper money, so the spread is narrower than cash.
- **Spread discount**: part of the spread waived. "80% off" means the **gap** from the base rate shrinks by 80%, not that the rate itself is cut by 80%.

Think of a second-hand bookshop. The price to buy a book is always above the price they'll pay you for it, and that gap is the shop's cut. The gap above and below the base rate is the bank's cut in the same way.

## Step by step

All numbers are **an invented bank's invented percentages** (not any real bank's rates). We start from a base rate of 1,450 won, a cash spread of 1.8% and a wire spread of 1.0%. At this bank, a traveller buys $1,000 in cash, sells the $300 left over back, and next time gets a discount.

::: sketch
```json
{"caption": "An invented bank's rate sheet: cash and wire prices around a 1,450 base rate, and one traveller's three trades", "kind": "frames", "width": 640, "height": 450, "frames": [{"title": "The middle value", "add": [{"id": "sep", "type": "line", "x": 20, "y": 368, "x2": 620, "y2": 368, "tone": "gray"}, {"id": "base", "type": "line", "x": 150, "y": 200, "x2": 320, "y2": 200, "tone": "blue"}, {"id": "basen", "type": "text", "x": 334, "y": 200, "label": "base rate", "tone": "blue", "size": 18}, {"id": "basev", "type": "text", "x": 40, "y": 200, "label": "1,450.00", "tone": "blue", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 392, "label": "1,450 won is the middle value", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 426, "label": "nobody trades with you at this price", "size": 19}], "note": "The invented bank's **base rate is 1,450 won**. It is the middle value everything hangs on, but no counter trades with you at exactly that price.", "guess": {"ask": "When you buy cash dollars, is the rate above or below 1,450?", "choices": ["above", "equal", "below"], "answer": ["above"]}}, {"title": "Cash: 1.8% each way", "add": [{"id": "cb", "type": "line", "x": 150, "y": 69.5, "x2": 320, "y2": 69.5, "tone": "red"}, {"id": "cbn", "type": "text", "x": 334, "y": 69.5, "label": "cash · you buy", "tone": "red", "size": 18}, {"id": "cbv", "type": "text", "x": 40, "y": 69.5, "label": "1,476.10", "tone": "red", "size": 18}, {"id": "cs", "type": "line", "x": 150, "y": 330.5, "x2": 320, "y2": 330.5, "tone": "red"}, {"id": "csn", "type": "text", "x": 334, "y": 330.5, "label": "cash · you sell", "tone": "red", "size": 18}, {"id": "csv", "type": "text", "x": 40, "y": 330.5, "label": "1,423.90", "tone": "red", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 392, "label": "buy 1,450 × 1.018 = 1,476.10", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 426, "label": "sell 1,450 × 0.982 = 1,423.90", "size": 19}], "note": "Cash is spread 1.8% each way. You buy at **1,476.10** and sell at **1,423.90**. The ==52.20 won== between them is the spread.", "guess": {"ask": "Is the wire spread wider or narrower than cash?", "choices": ["wider", "the same", "narrower"], "answer": ["narrower"]}}, {"title": "Wire: 1.0% each way", "add": [{"id": "cb", "type": "line", "x": 150, "y": 69.5, "x2": 320, "y2": 69.5}, {"id": "cbn", "type": "text", "x": 334, "y": 69.5, "label": "cash · you buy", "size": 18}, {"id": "cbv", "type": "text", "x": 40, "y": 69.5, "label": "1,476.10", "size": 18}, {"id": "cs", "type": "line", "x": 150, "y": 330.5, "x2": 320, "y2": 330.5}, {"id": "csn", "type": "text", "x": 334, "y": 330.5, "label": "cash · you sell", "size": 18}, {"id": "csv", "type": "text", "x": 40, "y": 330.5, "label": "1,423.90", "size": 18}, {"id": "wb", "type": "line", "x": 150, "y": 127.5, "x2": 320, "y2": 127.5, "tone": "red"}, {"id": "wbn", "type": "text", "x": 334, "y": 127.5, "label": "wire · you send", "tone": "red", "size": 18}, {"id": "wbv", "type": "text", "x": 40, "y": 127.5, "label": "1,464.50", "tone": "red", "size": 18}, {"id": "ws", "type": "line", "x": 150, "y": 272.5, "x2": 320, "y2": 272.5, "tone": "red"}, {"id": "wsn", "type": "text", "x": 334, "y": 272.5, "label": "wire · you receive", "tone": "red", "size": 18}, {"id": "wsv", "type": "text", "x": 40, "y": 272.5, "label": "1,435.50", "tone": "red", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 392, "label": "send 1,450 × 1.010 = 1,464.50", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 426, "label": "receive 1,450 × 0.990 = 1,435.50", "size": 19}], "note": "Wires move no paper money, so they are spread only 1.0%. You send at **1,464.50** and receive at **1,435.50**. Sending the same $1,000 by wire costs 1,464,500 won, 11,600 less than cash."}, {"title": "Buy $1,000 cash", "add": [{"id": "cb", "type": "line", "x": 150, "y": 69.5, "x2": 320, "y2": 69.5, "tone": "red"}, {"id": "cbn", "type": "text", "x": 334, "y": 69.5, "label": "cash · you buy", "tone": "red", "size": 18}, {"id": "cbv", "type": "text", "x": 40, "y": 69.5, "label": "1,476.10", "tone": "red", "size": 18}, {"id": "wb", "type": "line", "x": 150, "y": 127.5, "x2": 320, "y2": 127.5, "tone": "gray"}, {"id": "wbn", "type": "text", "x": 334, "y": 127.5, "label": "wire · you send", "tone": "gray", "size": 18}, {"id": "wbv", "type": "text", "x": 40, "y": 127.5, "label": "1,464.50", "tone": "gray", "size": 18}, {"id": "ws", "type": "line", "x": 150, "y": 272.5, "x2": 320, "y2": 272.5, "tone": "gray"}, {"id": "wsn", "type": "text", "x": 334, "y": 272.5, "label": "wire · you receive", "tone": "gray", "size": 18}, {"id": "wsv", "type": "text", "x": 40, "y": 272.5, "label": "1,435.50", "tone": "gray", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 392, "label": "1,000 × 1,476.10 = 1,476,100 won", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 426, "label": "at the base rate 1,450,000 → 26,100 more", "tone": "red", "size": 19}], "note": "A traveller buys $1,000 in cash at the buy price and pays **1,476,100 won**. That is ==26,100 won== more than the 1,450,000 the base rate would give.", "guess": {"ask": "Sell the $300 left over right away. How much is lost on the round trip?", "choices": ["0 won", "7,830 won", "15,660 won"], "answer": ["15,660 won"]}}, {"title": "Sell $300 back", "add": [{"id": "cb", "type": "line", "x": 150, "y": 69.5, "x2": 320, "y2": 69.5}, {"id": "cbn", "type": "text", "x": 334, "y": 69.5, "label": "cash · you buy", "size": 18}, {"id": "cbv", "type": "text", "x": 40, "y": 69.5, "label": "1,476.10", "size": 18}, {"id": "cs", "type": "line", "x": 150, "y": 330.5, "x2": 320, "y2": 330.5, "tone": "red"}, {"id": "csn", "type": "text", "x": 334, "y": 330.5, "label": "cash · you sell", "tone": "red", "size": 18}, {"id": "csv", "type": "text", "x": 40, "y": 330.5, "label": "1,423.90", "tone": "red", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 392, "label": "paid 300 × 1,476.10 = 442,830 won", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 426, "label": "got 300 × 1,423.90 = 427,170 → lost 15,660", "tone": "red", "size": 19}], "note": "Back home, the $300 left over is sold back at the sell price: only 427,170 won. The rate never moved, yet **15,660 won** is gone. The round trip paid the whole spread once.", "guess": {"ask": "With an 80% discount, what is the cash buy rate?", "choices": ["1,455.22", "1,470.88", "295.22"], "answer": ["1,455.22"]}}, {"title": "80% discount", "add": [{"id": "cb", "type": "line", "x": 150, "y": 69.5, "x2": 320, "y2": 69.5, "tone": "gray"}, {"id": "cbn", "type": "text", "x": 334, "y": 69.5, "label": "(before)", "tone": "gray", "size": 18}, {"id": "cbv", "type": "text", "x": 40, "y": 69.5, "label": "1,476.10", "tone": "gray", "size": 18}, {"id": "cs", "type": "line", "x": 150, "y": 330.5, "x2": 320, "y2": 330.5}, {"id": "csn", "type": "text", "x": 334, "y": 330.5, "label": "cash · you sell", "size": 18}, {"id": "csv", "type": "text", "x": 40, "y": 330.5, "label": "1,423.90", "size": 18}, {"id": "db", "type": "line", "x": 150, "y": 173.9, "x2": 320, "y2": 173.9, "tone": "red"}, {"id": "dbn", "type": "text", "x": 334, "y": 173.9, "label": "cash buy · 80% off", "tone": "red", "size": 18}, {"id": "dbv", "type": "text", "x": 40, "y": 173.9, "label": "1,455.22", "tone": "red", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 392, "label": "1.8% × (1 − 0.8) = 0.36% → 1,455.22", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 426, "label": "$1,000 = 1,455,220 won (20,880 saved)", "tone": "red", "size": 19}], "note": "Next trip comes with an 80% discount. What shrinks is the **gap**, not the rate: 1.8% becomes 0.36%, so the buy price is ==1,455.22== and $1,000 costs 1,455,220 won."}, {"title": "Summary", "add": [{"id": "cb", "type": "line", "x": 150, "y": 69.5, "x2": 320, "y2": 69.5}, {"id": "cbn", "type": "text", "x": 334, "y": 69.5, "label": "cash · you buy", "size": 18}, {"id": "cbv", "type": "text", "x": 40, "y": 69.5, "label": "1,476.10", "size": 18}, {"id": "wb", "type": "line", "x": 150, "y": 127.5, "x2": 320, "y2": 127.5}, {"id": "wbn", "type": "text", "x": 334, "y": 127.5, "label": "wire · you send", "size": 18}, {"id": "wbv", "type": "text", "x": 40, "y": 127.5, "label": "1,464.50", "size": 18}, {"id": "ws", "type": "line", "x": 150, "y": 272.5, "x2": 320, "y2": 272.5}, {"id": "wsn", "type": "text", "x": 334, "y": 272.5, "label": "wire · you receive", "size": 18}, {"id": "wsv", "type": "text", "x": 40, "y": 272.5, "label": "1,435.50", "size": 18}, {"id": "db", "type": "line", "x": 150, "y": 173.9, "x2": 320, "y2": 173.9, "tone": "blue"}, {"id": "dbn", "type": "text", "x": 334, "y": 173.9, "label": "cash buy · 80% off", "tone": "blue", "size": 18}, {"id": "dbv", "type": "text", "x": 40, "y": 173.9, "label": "1,455.22", "tone": "blue", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 392, "label": "higher up you pay more, lower down you get less", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 426, "label": "cash > wire > discount: narrower is cheaper", "size": 19}], "note": "In short, the further from the base rate, the worse for you. **Cash is the widest** because of the cost of paper money, wire comes next, and a discount narrows it further."}]}
```
:::

The middle line is the base rate; lines above are what customers pay to buy, lines below what they get when they sell. Each line's height is proportional to its rate. Red marks what changed in this step, and the two lines at the bottom are that step's arithmetic.

Here is the code behind the picture.

```python
base = 1450.0                  # the invented bank's base rate (won per dollar)
cash_sp, wire_sp = 0.018, 0.010  # invented spreads: cash 1.8%, wire 1.0%

def quote(sp, discount=0.0):
    s = sp * (1 - discount)     # the discount shrinks the spread
    return base * (1 + s), base * (1 - s)   # (customer buys, customer sells)

buy, sell = quote(cash_sp)
print(f"cash buy {buy:,.2f} / sell {sell:,.2f}")
wbuy, wsell = quote(wire_sp)
print(f"wire send {wbuy:,.2f} / receive {wsell:,.2f}")
print(f"buy $1,000 cash: {1000*buy:,.0f} won ({1000*(buy-base):,.0f} more than at the base rate)")
b80, s80 = quote(cash_sp, 0.8)
print(f"80% discount: buy {b80:,.2f} -> $1,000 {1000*b80:,.0f} won")
print(f"sell the $300 left back as cash (no discount): {300*sell:,.0f} won, paid {300*buy:,.0f} won, round-trip loss {300*(buy-sell):,.0f} won")
print(f"wire $1,000: {1000*wbuy:,.0f} won")
```

Output

```text
cash buy 1,476.10 / sell 1,423.90
wire send 1,464.50 / receive 1,435.50
buy $1,000 cash: 1,476,100 won (26,100 more than at the base rate)
80% discount: buy 1,455.22 -> $1,000 1,455,220 won
sell the $300 left back as cash (no discount): 427,170 won, paid 442,830 won, round-trip loss 15,660 won
wire $1,000: 1,464,500 won
```

1. **The rate sheet**: customers buy cash at 1,450 × 1.018 = 1,476.10 won and sell it at 1,450 × 0.982 = 1,423.90. Wires go out at 1,464.50 and come in at 1,435.50.
2. **Buy $1,000 in cash**: you pay 1,476,100 won, 26,100 more than the 1,450,000 the base rate would give.
3. **Sell the $300 left over**: even with the rate unchanged, you lose the gap between 442,830 paid and 427,170 received, **15,660 won**.
4. **80% discount**: the spread shrinks from 1.8% to 0.36%, so the buy price becomes 1,455.22. $1,000 costs 1,455,220 won.

## Where it breaks

- **Real percentages differ by bank, currency and channel.** The 1.8% and 1.0% above are made up. Check real ones on each bank's rate sheet and the time it was posted. Less-traded currencies tend to have wider spreads.
- **The base rate itself changes method.** From 2027-01-01 the dollar base rate moves from the market average rate to the 4 p.m. TWAP. On the same day in the same market, the old and new methods can give different values.
- **Wire fees come on top.** Besides the wire rate's spread, there can be a per-transfer fee and intermediary bank fees.
- **A loop through three currencies loses money.** Go won → dollar → yen → won and the middle values multiply to exactly 1. Add even a tiny spread (0.1% each, invented) and 1,000,000 won shrinks to about 997,004. That's why customer rates never let you profit from a round of exchanges.

```python
r = 1_000_000 / 1.001   # won -> dollar: divide by the buy price (middle x 1.001)
r *= 0.999              # dollar -> yen: sell dollars, receive yen
r *= 0.999              # yen -> won: the sell price for yen (middle x 0.999)
print(f"after one loop: {r:,.0f} won")
```

Output

```text
after one loop: 997,004 won
```

## Check yourself

::: check
At a bank with a 1,400 base rate and a 2% cash spread, what is the cash buy rate with a 50% discount?

The spread shrinks to 2% × 0.5 = 1%, so 1,400 × 1.01 = 1,414 won.
:::

::: check
In your own words, explain from the cost side why the cash spread is wider than the wire spread.

Paper money has to be brought in, stored, transported and insured, and leftover bills have to be shipped back abroad. Electronic transfers have none of those costs.
:::

::: check
Why can more than one number carry the name "base rate"?

There is the regulation's base rate (computed from brokered trades, and from 2027 the 4 p.m. TWAP) and there is the middle value each bank writes on its own rate sheet. They're computed at different times in different ways, so the numbers can differ.
:::
