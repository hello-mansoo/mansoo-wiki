---
{
  "title": "Futures (daily settlement, mark-to-market, basis)",
  "summary": "A standard contract to buy or sell at a set price on a set date. Gains and losses are settled every day, and margin guarantees both sides pay."
}
---
## Why bother?

A fund is worried the index will fall over the next three months. Can it protect itself without selling all its stocks?

On the other side, someone expecting money in three months wants to lock in today's price for the stocks they'll buy then. If the two promise each other directly, "in three months we trade at this price" (a forward contract), they still face the risk that the other side won't pay, and the trouble of finding each other.

Futures remove that risk: **the exchange standardizes** the promise, takes **margin** from both sides, and **settles gains and losses every day**. Daily settlement is what keeps anyone from ending up unable to pay a big lump sum on the last day.

## Names first

- **Futures and forwards**: contracts to trade at a set price on a set future date. Traded on an exchange on standard terms, it's a future; agreed privately between two parties, it's a forward.
- **Multiplier**: how many won one point of price is worth. For Korea Exchange KOSPI200 futures it's 250,000 won. So the **notional** = futures price × 250,000 won.
- **Initial margin and maintenance margin**: the initial margin is the money you deposit to open a contract; the maintenance margin is the line below which you must add money. Korean brokerage documents call them wituk jeunggeogeum (위탁증거금) and yuji wituk jeunggeogeum (유지위탁증거금).
- **Daily settlement (mark-to-market)**: revaluing the contract at each day's closing settlement price and paying or receiving the change from the day before, that same day.
- **Settlement price**: the price that day's settlement uses. For KOSPI200 futures it is the day's last traded price (or a theoretical price if there was no trade), and it becomes the next day's base price.
- **Basis**: futures price − spot price. At expiry it shrinks to 0 (**convergence**).
- **Cost of carry model**: theoretical futures price = spot × (1 + (interest rate − dividend yield) × time left).

Think of two friends who settle a running bet every evening: "whatever you lost today, pay it tonight." That way no one ends the month owing a debt they can't pay.

## Step by step

We buy one contract of a made-up index future (only its multiplier, 250,000 won, matches KOSPI200 futures) at 400.00. The notional is 100 million won. An initial margin of 10 million won (10x leverage) and a maintenance margin of 7 million won are this example's assumptions. The rule that a balance below maintenance must be topped up to the initial margin follows Hull's textbook. Settlement prices are assumed to be 396.00, 390.00, 387.00, 394.00 and 392.00, with the last day being expiry.

::: sketch
```json
{"caption": "One made-up index futures contract bought at 400.00: a margin account settled every day", "kind": "frames", "width": 960, "height": 440, "frames": [{"title": "buy", "add": [{"id": "pa", "type": "text", "x": 40, "y": 40, "label": "settlement price", "tone": "mute", "size": 18}, {"id": "ac", "type": "text", "x": 374, "y": 40, "label": "margin balance", "tone": "mute", "size": 18}, {"id": "pax", "type": "line", "x": 40, "y": 376, "x2": 310, "y2": 376, "tone": "mute"}, {"id": "ref", "type": "line", "x": 40, "y": 132.6, "x2": 310, "y2": 132.6, "tone": "mute"}, {"id": "li", "type": "line", "x": 364, "y": 155, "x2": 494, "y2": 155, "tone": "mute"}, {"id": "lm", "type": "line", "x": 364, "y": 222.5, "x2": 494, "y2": 222.5, "tone": "mute"}, {"id": "lit", "type": "text", "x": 500, "y": 155, "label": "initial 10 m", "tone": "mute", "size": 18}, {"id": "lmt", "type": "text", "x": 500, "y": 222.5, "label": "maint. 7 m", "tone": "mute", "size": 18}, {"id": "bbase", "type": "line", "x": 364, "y": 380, "x2": 494, "y2": 380}, {"id": "dl0", "type": "text", "x": 45.1, "y": 398, "label": "buy", "tone": "mute", "size": 18}, {"id": "c0", "type": "circle", "x": 60, "y": 132.6, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "bar", "type": "box", "x": 384, "y": 155, "w": 90, "h": 225, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 375.6, "y": 404, "label": "10,000,000", "size": 19}, {"id": "pv", "type": "text", "x": 70, "y": 116.6, "label": "400.00", "size": 18}, {"id": "p0", "type": "text", "x": 644, "y": 100, "label": "bought 1 at 400.00", "size": 19}, {"id": "p1", "type": "text", "x": 644, "y": 144, "label": "notional 100 m won", "size": 19}, {"id": "p2", "type": "text", "x": 644, "y": 188, "label": "balance 10,000,000", "size": 19}], "note": "Buy one contract at 400.00 and put up **10 million won** of margin. The notional is 400 × 250,000 = 100 million won: 10x leverage.", "guess": {"ask": "Settles at 396.00. Today's P&L?", "choices": ["−40,000", "−1 million", "−4 million"], "answer": ["−1 million"]}}, {"title": "day 1", "add": [{"id": "dl1", "type": "text", "x": 95.5, "y": 398, "label": "d1", "tone": "mute", "size": 18}, {"id": "c1", "type": "circle", "x": 106, "y": 189.5, "r": 6, "tone": "red", "fill": "solid"}, {"id": "l1", "type": "line", "x": 60, "y": 132.6, "x2": 106, "y2": 189.5, "tone": "blue"}, {"id": "bar", "type": "box", "x": 384, "y": 177.5, "w": 90, "h": 202.5, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 381.5, "y": 404, "label": "9,000,000", "size": 19}, {"id": "pv", "type": "text", "x": 116, "y": 173.5, "label": "396.00", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 644, "y": 100, "label": "day 1 settle 396.00", "size": 19}, {"id": "p1", "type": "text", "x": 644, "y": 144, "label": "today −1,000,000", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 644, "y": 188, "label": "balance 9,000,000", "size": 19}], "note": "It settles at 396.00. 4 points × 250,000 = ==1 million won== leaves the account today and goes to the seller. The balance is 9 million.", "guess": {"ask": "At 390.00, the balance?", "choices": ["9 million", "7.5 million", "6 million"], "answer": ["7.5 million"]}}, {"title": "day 2", "add": [{"id": "c1", "type": "circle", "x": 106, "y": 189.5, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "dl2", "type": "text", "x": 141.5, "y": 398, "label": "d2", "tone": "mute", "size": 18}, {"id": "c2", "type": "circle", "x": 152, "y": 274.7, "r": 6, "tone": "red", "fill": "solid"}, {"id": "l2", "type": "line", "x": 106, "y": 189.5, "x2": 152, "y2": 274.7, "tone": "blue"}, {"id": "bar", "type": "box", "x": 384, "y": 211.2, "w": 90, "h": 168.8, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 381.5, "y": 404, "label": "7,500,000", "size": 19}, {"id": "pv", "type": "text", "x": 162, "y": 258.7, "label": "390.00", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 644, "y": 100, "label": "day 2 settle 390.00", "size": 19}, {"id": "p1", "type": "text", "x": 644, "y": 144, "label": "today −1,500,000", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 644, "y": 188, "label": "balance 7,500,000", "size": 19}], "note": "390.00: down 6 points, 1.5 million out. The balance is **7.5 million**, still above the 7 million maintenance line.", "guess": {"ask": "At 387.00, below the 7 million line?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "day 3: below maintenance", "add": [{"id": "c2", "type": "circle", "x": 152, "y": 274.7, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "dl3", "type": "text", "x": 187.5, "y": 398, "label": "d3", "tone": "mute", "size": 18}, {"id": "c3", "type": "circle", "x": 198, "y": 317.4, "r": 6, "tone": "red", "fill": "solid"}, {"id": "l3", "type": "line", "x": 152, "y": 274.7, "x2": 198, "y2": 317.4, "tone": "blue"}, {"id": "bar", "type": "box", "x": 384, "y": 228.1, "w": 90, "h": 151.9, "tone": "red", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 381.5, "y": 404, "label": "6,750,000", "tone": "red", "size": 19}, {"id": "pv", "type": "text", "x": 208, "y": 301.4, "label": "387.00", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 644, "y": 100, "label": "day 3 settle 387.00", "size": 19}, {"id": "p1", "type": "text", "x": 644, "y": 144, "label": "today −750,000", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 644, "y": 188, "label": "balance 6,750,000", "size": 19}], "note": "387.00: 0.75 million out, leaving ==6.75 million==, below the 7 million line. A call comes to top up to the initial margin.", "guess": {"ask": "How much to pay in to get back to 10 million?", "choices": ["250,000", "3.25 million", "10 million"], "answer": ["3.25 million"]}}, {"title": "margin call", "add": [{"id": "c3", "type": "circle", "x": 198, "y": 317.4, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "bar", "type": "box", "x": 384, "y": 155, "w": 90, "h": 225, "tone": "red", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 375.6, "y": 404, "label": "10,000,000", "tone": "red", "size": 19}, {"id": "pv", "type": "text", "x": 208, "y": 301.4, "label": "387.00", "size": 18}, {"id": "callb", "type": "box", "x": 384, "y": 155, "w": 90, "h": 73.1, "tone": "red", "fill": "solid"}, {"id": "p1", "type": "text", "x": 644, "y": 144, "label": "top-up +3,250,000", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 644, "y": 188, "label": "balance 10,000,000", "size": 19}], "note": "Pay in **3.25 million** to bring the balance back to ==10 million==. If you can't, the broker closes the position."}, {"title": "day 4", "remove": ["callb"], "add": [{"id": "dl4", "type": "text", "x": 233.5, "y": 398, "label": "d4", "tone": "mute", "size": 18}, {"id": "c4", "type": "circle", "x": 244, "y": 217.9, "r": 6, "tone": "red", "fill": "solid"}, {"id": "l4", "type": "line", "x": 198, "y": 317.4, "x2": 244, "y2": 217.9, "tone": "blue"}, {"id": "bar", "type": "box", "x": 384, "y": 115.6, "w": 90, "h": 264.4, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 375.6, "y": 404, "label": "11,750,000", "size": 19}, {"id": "pv", "type": "text", "x": 254, "y": 201.9, "label": "394.00", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 644, "y": 100, "label": "day 4 settle 394.00", "size": 19}, {"id": "p1", "type": "text", "x": 644, "y": 144, "label": "today +1,750,000", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 644, "y": 188, "label": "balance 11,750,000", "size": 19}], "note": "Up 7 points to 394.00: you ==receive 1.75 million==. The balance is 11.75 million. The top-up stays in the account.", "guess": {"ask": "Sum of the five days' P&L?", "choices": ["−2 million", "−5.25 million", "+1.25 million"], "answer": ["−2 million"]}}, {"title": "day 5 (expiry)", "add": [{"id": "c4", "type": "circle", "x": 244, "y": 217.9, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "dl5", "type": "text", "x": 279.5, "y": 398, "label": "d5", "tone": "mute", "size": 18}, {"id": "c5", "type": "circle", "x": 290, "y": 246.3, "r": 6, "tone": "red", "fill": "solid"}, {"id": "l5", "type": "line", "x": 244, "y": 217.9, "x2": 290, "y2": 246.3, "tone": "blue"}, {"id": "bar", "type": "box", "x": 384, "y": 126.9, "w": 90, "h": 253.1, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 375.6, "y": 404, "label": "11,250,000", "size": 19}, {"id": "pv", "type": "text", "x": 300, "y": 230.3, "label": "392.00", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 644, "y": 100, "label": "day 5 settle 392.00", "size": 19}, {"id": "p1", "type": "text", "x": 644, "y": 144, "label": "today −500,000", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 644, "y": 188, "label": "balance 11,250,000", "size": 19}, {"id": "s0", "type": "text", "x": 644, "y": 250, "label": "put in 13,250,000", "size": 19}, {"id": "s1", "type": "text", "x": 644, "y": 284, "label": "left 11,250,000", "size": 19}, {"id": "s2", "type": "text", "x": 644, "y": 318, "label": "total −2,000,000", "tone": "red", "size": 19}, {"id": "s3", "type": "text", "x": 644, "y": 352, "label": "= (392 − 400) × 250,000", "size": 19}], "note": "It ends at the expiry settlement of 392.00. You put in 13.25 million and have 11.25 million left: a total of ==−2 million==, exactly (392 − 400) × 250,000."}]}
```
:::

On the left are each day's settlement prices; the bar on the right is the margin account balance. The two lines across the bar are the 10 million initial margin and the 7 million maintenance margin.

```python
mult = 250_000                     # won per point (multiplier)
initial, maint = 10_000_000, 7_000_000   # initial and maintenance margin (assumed)
entry = 400.00                     # bought 1 contract at this price
settles = [396.00, 390.00, 387.00, 394.00, 392.00]   # daily settlement prices (made up), last day = expiry

balance, prev, deposits = initial, entry, initial
for day, s in enumerate(settles, 1):
    pnl = (s - prev) * mult        # yesterday's settle -> today's settle, paid today
    balance += pnl
    note = ""
    if balance < maint:            # below maintenance -> top up to the initial margin
        call = initial - balance
        deposits += call
        balance += call
        note = f"  <- margin call, paid in {call:,.0f}"
    print(f"day {day} settle {s:6.2f}  today {pnl:>+11,.0f}  balance {balance:>11,.0f}{note}")
    prev = s
print(f"put in {deposits:,.0f}, left {balance:,.0f}, total {balance - deposits:+,.0f} = (392 - 400) x 250,000")

spot, r, q, days = 398.00, 0.03, 0.015, 90   # spot index, interest rate, dividend yield, days to expiry (assumed)
fair = spot * (1 + (r - q) * days / 365)
print(f"theoretical futures price {fair:.2f}, market price 400.00, basis (futures - spot) {400 - spot:+.2f}")
```

Output

```text
day 1 settle 396.00  today  -1,000,000  balance   9,000,000
day 2 settle 390.00  today  -1,500,000  balance   7,500,000
day 3 settle 387.00  today    -750,000  balance  10,000,000  <- margin call, paid in 3,250,000
day 4 settle 394.00  today  +1,750,000  balance  11,750,000
day 5 settle 392.00  today    -500,000  balance  11,250,000
put in 13,250,000, left 11,250,000, total -2,000,000 = (392 - 400) x 250,000
theoretical futures price 399.47, market price 400.00, basis (futures - spot) +2.00
```

The 1 million and 1.5 million that left the account on days 1 and 2 went into the account of whoever sold the same contract. On day 3 the balance of 6.75 million fell below the maintenance line, so 3.25 million was paid in. Without it, the broker would close the position.

## Why it works

1. **Why settle every day**: settle only at expiry and some people can't pay three months of piled-up losses. Settle daily and the risk shrinks to one day's price move, so margin only needs to cover one day.
2. **Why the total doesn't change**: each day's P&L is (today's settle − yesterday's settle) × multiplier. Add them up to expiry and every in-between settlement price cancels out, leaving (392 − 400) × 250,000 = −2 million won. Daily settlement **doesn't change the total; it only pulls the payments forward to each day**.
3. **Why a futures price can sit above spot**: buying the spot index now means borrowing money (an interest cost), but you collect dividends. Buying futures means paying later but missing the dividends. The cost of carry model's theoretical price is the one that balances the two. With the assumptions above (3% interest, 1.5% dividends, 90 days) it's 399.47.
4. **Why it converges at expiry**: on the expiry day the future settles at that day's spot price. KOSPI200 futures settle in cash at the index value itself.

::: assume
**Assumptions**: the cost of carry model assumes you can borrow any amount at the interest rate and buy or sell the basket of spot stocks at no cost.

**Do real data agree?** With trading costs or limits on short selling, the real futures price can move within a band around the theoretical price, and inside that band arbitrage doesn't pay. The gap in the example between the market's 400.00 and the theoretical 399.47 (0.53 points) is made up, and this page did not check it against real KOSPI200 basis data.

**Another explanation**: the real basis also changes daily with hedging demand, not just with interest rates and dividend dates. A gap from the theoretical price is not free money.
:::

## Where it breaks

- **10x leverage**: with a notional of 100 million and 10 million of margin, a 10% move in the index moves your entire margin. A bigger move within a day means losing more than you put in, and the account owner must pay the shortfall.
- **Price limits and night trading**: Korea Exchange widens the KOSPI200 futures price limit in stages to ±8%, ±15% and ±20% of the base price. In night trading (18:00 to 06:00) only the first stage applies. News outside regular hours moves your margin too.
- **Expiry and rollover**: the last trading day of KOSPI200 futures is the second Thursday of the settlement month (March, June, September, December). To keep the position, you sell the near month and buy the next before expiry, paying the basis difference and trading costs.
- **Requirements for Korean individual investors (checked 2026-12-21)**: according to Korea Exchange, ordinary individuals must complete at least 1 hour of Korea Financial Investment Association pre-training and at least 3 hours of mock trading. The basic deposit is 10 million won for level 1 (futures other than volatility index futures, and buying options) and 20 million won for level 2 (all futures and options, which requires experience holding open interest for at least 10 trading days). Actual margin rates are set by the exchange and brokers, so check your brokerage's screen.

## Check yourself

::: check
You bought one contract at 400.00 and the next day it settles at 403.50. How much comes into your account that day, and who pays it?

3.5 points × 250,000 won = 875,000 won. The same amount leaves the account of whoever sold the contract. The exchange (the clearing house) stands in the middle and guarantees the transfer.
:::

::: check
In your own words, why does daily settlement still give a total of "(expiry price − entry price) × multiplier"?

Each day's P&L is (today's settle − yesterday's settle) × multiplier. Add them up to expiry and each in-between settlement price is added once and subtracted once, so they all cancel, leaving only the last minus the first.
:::

::: check
Without looking, find the theoretical price with the cost of carry model: spot 300, interest 4% a year, dividends 1% a year, 73 days to expiry.

300 × (1 + 0.03 × 73/365) = 300 × 1.006 = 301.8.
:::
