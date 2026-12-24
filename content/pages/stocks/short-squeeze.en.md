---
{
  "title": "Short squeeze (forced buy-to-cover)",
  "summary": "Short sellers buying back all at once because of losses and thin collateral, their buying pushing the price higher still: a chain reaction."
}
---
## Why bother?

One piece of good news lifted a stock 18%. A little later it's up almost 50%. Where did the rest come from?

A short seller loses more as the price rises, and when collateral falls below the required level they're forced to buy back. Buying back is a **buy order**. So when the price of a heavily shorted stock starts rising, short sellers buying back push it higher, and that rise forces the next short seller to buy back, and so on. That chain is a short squeeze.

Knowing how it works lets you tell whether a price rose on new information about the company's value or on **orders from people who are forced to buy**. In the second case, once the forced buying ends, the demand holding the price up is gone too.

## Names first

- **Short selling**: borrowing shares, selling them, and later buying them back to return. It pays when the price falls.
- **Short interest**: the number of shorted shares not yet bought back. Also shown as a share of all shares.
- **Days to cover**: short interest ÷ average daily volume. How many days of normal trading it would take for every short seller to buy back.
- **Short covering (buy-to-cover)**: a short seller's purchase to return the borrowed shares.
- **Recall**: the lender asking for its shares back. After a recall you may have to buy back whatever your profit or loss.
- **Price impact**: how far a big order moves the price as it eats through the order book.
- **Gamma squeeze**: a chain in which market makers who sold call options buy shares to cut their risk, pushing the price up. Similar to a short squeeze, but different people are doing the buying.

Think of musical chairs. When the music stops (a loss limit is hit) everyone must sit down (buy back), but there are few chairs (shares offered for sale), so the later you sit, the more expensive the chair.

## Step by step

A made-up stock (not a real one) trades at 10,000 won. Short sellers A, B, C and D have each shorted 10,000 shares, and depending on their collateral each has a different price at which they're forced to buy back. Those prices would come from the formulas on the margin call and forced liquidation page; here we simply assume them. We also assume a thin order book, so buying 10,000 shares at market lifts the price 8%. Now good news lifts the stock 18%.

::: sketch
```json
{"caption": "A short squeeze in a made-up stock (toy model): forced buy-backs after +18% good news", "kind": "frames", "width": 960, "height": 440, "frames": [{"title": "start", "add": [{"id": "ax", "type": "line", "x": 190, "y": 398, "x2": 190, "y2": 56, "tone": "mute"}, {"id": "axt", "type": "text", "x": 150, "y": 40, "label": "price (won)", "tone": "mute", "size": 18}, {"id": "fA", "type": "line", "x": 120, "y": 309.5, "x2": 400, "y2": 309.5}, {"id": "ftA", "type": "text", "x": 408, "y": 309.5, "label": "seller A: 11,500", "size": 18}, {"id": "fB", "type": "line", "x": 120, "y": 260, "x2": 400, "y2": 260}, {"id": "ftB", "type": "text", "x": 408, "y": 260, "label": "seller B: 12,400", "size": 18}, {"id": "fC", "type": "line", "x": 120, "y": 205, "x2": 400, "y2": 205}, {"id": "ftC", "type": "text", "x": 408, "y": 205, "label": "seller C: 13,400", "size": 18}, {"id": "fD", "type": "line", "x": 120, "y": 117, "x2": 400, "y2": 117}, {"id": "ftD", "type": "text", "x": 408, "y": 117, "label": "seller D: 15,000", "size": 18}, {"id": "now", "type": "circle", "x": 190, "y": 392, "r": 9, "tone": "red", "fill": "solid"}, {"id": "nowl", "type": "text", "x": 103.4, "y": 392, "label": "10,000", "tone": "red", "size": 20}, {"id": "p0", "type": "text", "x": 640, "y": 110, "label": "price now 10,000", "size": 20}, {"id": "p1", "type": "text", "x": 640, "y": 154, "label": "vs start +0.0%", "size": 20}, {"id": "p2", "type": "text", "x": 640, "y": 198, "label": "bought back: none", "size": 20}], "note": "The price is **10,000 won**. The lines are the prices at which short sellers A to D are forced to buy back. Each has shorted 10,000 shares.", "guess": {"ask": "Good news, +18%. The price?", "choices": ["11,500", "11,800", "12,400"], "answer": ["11,800"]}}, {"title": "news +18%", "add": [{"id": "fA", "type": "line", "x": 120, "y": 309.5, "x2": 400, "y2": 309.5, "tone": "red"}, {"id": "ftA", "type": "text", "x": 408, "y": 309.5, "label": "seller A: 11,500", "tone": "red", "size": 18}, {"id": "tr0", "type": "circle", "x": 190, "y": 392, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "trl0", "type": "text", "x": 110.3, "y": 392, "label": "10,000", "tone": "mute", "size": 18}, {"id": "jump", "type": "arrow", "x": 206, "y": 388, "x2": 206, "y2": 301, "tone": "red"}, {"id": "now", "type": "circle", "x": 190, "y": 293, "r": 9, "tone": "red", "fill": "solid"}, {"id": "nowl", "type": "text", "x": 103.4, "y": 293, "label": "11,800", "tone": "red", "size": 20}, {"id": "p0", "type": "text", "x": 640, "y": 110, "label": "price now 11,800", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 640, "y": 154, "label": "vs start +18.0%", "size": 20}], "note": "Good news lifts it 18% to **11,800 won**. ==It's past A's line at 11,500==, so A must buy back 10,000 shares.", "guess": {"ask": "A buys back 10,000 shares (+8%). The price?", "choices": ["12,400", "12,744", "13,000"], "answer": ["12,744"]}}, {"title": "A buys back", "add": [{"id": "fA", "type": "line", "x": 120, "y": 309.5, "x2": 400, "y2": 309.5, "tone": "mute"}, {"id": "ftA", "type": "text", "x": 408, "y": 309.5, "label": "seller A: 11,500", "tone": "mute", "size": 18}, {"id": "fB", "type": "line", "x": 120, "y": 260, "x2": 400, "y2": 260, "tone": "red"}, {"id": "ftB", "type": "text", "x": 408, "y": 260, "label": "seller B: 12,400", "tone": "red", "size": 18}, {"id": "tr1", "type": "circle", "x": 190, "y": 293, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "trl1", "type": "text", "x": 110.3, "y": 293, "label": "11,800", "tone": "mute", "size": 18}, {"id": "jump", "type": "arrow", "x": 206, "y": 289, "x2": 206, "y2": 249.1, "tone": "red"}, {"id": "now", "type": "circle", "x": 190, "y": 241.1, "r": 9, "tone": "red", "fill": "solid"}, {"id": "nowl", "type": "text", "x": 103.4, "y": 241.1, "label": "12,744", "tone": "red", "size": 20}, {"id": "p0", "type": "text", "x": 640, "y": 110, "label": "price now 12,744", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 640, "y": 154, "label": "vs start +27.4%", "size": 20}, {"id": "p2", "type": "text", "x": 640, "y": 198, "label": "bought back: A", "size": 20}], "note": "A buys 10,000 shares at market, pushing the price up 8% to **12,744 won**. Now it's ==past B's line at 12,400==.", "guess": {"ask": "After B, is the price past C's 13,400?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "B buys back", "add": [{"id": "fB", "type": "line", "x": 120, "y": 260, "x2": 400, "y2": 260, "tone": "mute"}, {"id": "ftB", "type": "text", "x": 408, "y": 260, "label": "seller B: 12,400", "tone": "mute", "size": 18}, {"id": "fC", "type": "line", "x": 120, "y": 205, "x2": 400, "y2": 205, "tone": "red"}, {"id": "ftC", "type": "text", "x": 408, "y": 205, "label": "seller C: 13,400", "tone": "red", "size": 18}, {"id": "tr2", "type": "circle", "x": 190, "y": 241.1, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "trl2", "type": "text", "x": 110.3, "y": 241.1, "label": "12,744", "tone": "mute", "size": 18}, {"id": "jump", "type": "arrow", "x": 206, "y": 237.1, "x2": 206, "y2": 193, "tone": "red"}, {"id": "now", "type": "circle", "x": 190, "y": 185, "r": 9, "tone": "red", "fill": "solid"}, {"id": "nowl", "type": "text", "x": 103.4, "y": 185, "label": "13,764", "tone": "red", "size": 20}, {"id": "p0", "type": "text", "x": 640, "y": 110, "label": "price now 13,764", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 640, "y": 154, "label": "vs start +37.6%", "size": 20}, {"id": "p2", "type": "text", "x": 640, "y": 198, "label": "bought back: A, B", "size": 20}], "note": "B buys back too: **13,764 won**. That's ==past C's line at 13,400==, so C is next. One person's buying drags in the next.", "guess": {"ask": "After C, must D (15,000) buy back too?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "C buys back", "add": [{"id": "fC", "type": "line", "x": 120, "y": 205, "x2": 400, "y2": 205, "tone": "mute"}, {"id": "ftC", "type": "text", "x": 408, "y": 205, "label": "seller C: 13,400", "tone": "mute", "size": 18}, {"id": "tr3", "type": "circle", "x": 190, "y": 185, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "trl3", "type": "text", "x": 110.3, "y": 185, "label": "13,764", "tone": "mute", "size": 18}, {"id": "jump", "type": "arrow", "x": 206, "y": 181, "x2": 206, "y2": 132.4, "tone": "red"}, {"id": "now", "type": "circle", "x": 190, "y": 124.4, "r": 9, "tone": "red", "fill": "solid"}, {"id": "nowl", "type": "text", "x": 103.4, "y": 124.4, "label": "14,865", "tone": "red", "size": 20}, {"id": "p0", "type": "text", "x": 640, "y": 110, "label": "price now 14,865", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 640, "y": 154, "label": "vs start +48.6%", "size": 20}, {"id": "p2", "type": "text", "x": 640, "y": 198, "label": "bought back: A, B, C", "size": 20}], "note": "C's buy-back takes it to **14,865 won**. It ==doesn't reach D's 15,000==, so the chain stops."}, {"title": "summary", "remove": ["jump"], "add": [{"id": "p0", "type": "text", "x": 640, "y": 110, "label": "news +1,800 won (+18.0%)", "tone": "blue", "size": 19}, {"id": "p1", "type": "text", "x": 640, "y": 154, "label": "forced buying +3,065 won", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 640, "y": 198, "label": "total +48.6%", "size": 19}, {"id": "bn", "type": "box", "x": 220, "y": 293, "w": 26, "h": 99, "tone": "blue", "fill": "hachure"}, {"id": "bf", "type": "box", "x": 220, "y": 124.4, "w": 26, "h": 168.6, "tone": "red", "fill": "solid"}], "note": "The news added 1,800 won (+18.0%); forced buying added ==3,065 won== more. In total, **+48.6%**. Once the forced buying ends, nothing is left to hold that part up."}]}
```
:::

Up is price. The lines across are each short seller's forced buy-back price, and the red dot is the current price. A short seller's line fades once they've bought back.

```python
price = 10_000 * 1.18             # good news, +18% (made up)
impact = 0.08                     # a forced buy of 10,000 shares lifts the price 8% (thin order book, assumed)
forced = {"A": 11_500, "B": 12_400, "C": 13_400, "D": 15_000}   # forced buy-back price per short seller (assumed, 10,000 shares each)

print(f"price after the news {price:,.0f}")
covered = set()
while True:
    hit = [name for name, p in forced.items() if name not in covered and price >= p]
    if not hit:
        break
    for name in hit:
        covered.add(name)
        price *= 1 + impact       # the buy-back eats the sell orders upward
        print(f"{name} forced to buy back (line {forced[name]:,}) -> price {price:,.0f}")
print(f"final {price:,.0f} won: {price / 10_000 - 1:+.1%} from the start, news alone +18.0%")

short_interest, daily_volume = 40_000, 8_000
print("days to cover =", short_interest / daily_volume, "days")
```

Output

```text
price after the news 11,800
A forced to buy back (line 11,500) -> price 12,744
B forced to buy back (line 12,400) -> price 13,764
C forced to buy back (line 13,400) -> price 14,865
final 14,865 won: +48.6% from the start, news alone +18.0%
days to cover = 5.0 days
```

The news alone was worth +18%, but the final rise is **+48.6%**. All of the difference came from forced buying. The chain stopped because the price never reached D's line (15,000 won).

## Why it works

1. **A feedback loop**: price rises → short sellers lose and run short of collateral → forced buying → price rises. It's the margin call's forced-selling chain turned upside down.
2. **Demand that moves with the price**: normal buyers buy less as things get pricier. Someone forced to buy back has to buy **more** as the price climbs. With enough of that demand, the price doesn't return to balance; it jumps one way.
3. **The longer the days to cover, the riskier**: if short interest is five days of normal volume, the market can't absorb it at once when everyone heads for the exit. Buyers have no choice but to eat through the remaining sell orders, upward.

::: assume
**Assumptions**: the calculation above is a toy model with a fixed price impact of "+8% per 10,000 shares" and set forced prices. Real price impact depends on the orders in the book at the time and on other buyers and sellers.

**Do real data agree?** According to a staff report of the U.S. Securities and Exchange Commission (SEC) dated 2021-10-14, GameStop's (GME) short interest peaked at 109.26% on 2020-12-31 (the report's definition: shares sold short ÷ shares outstanding). The report explains it can exceed 100% when the same shares are borrowed and sold, and the buyer lends them out again. The price closed at $347.51 on 2021-01-27, reached $483.00 intraday the next day, and by the end of the following week had fallen more than 86% from its intraday high (prices as stated in the report).

**Another explanation**: the same report concluded that short sellers' buying coincided with the start of the surge but was a small part of total buying, and that what sustained the weeks-long rise was not "buying-to-cover" but "positive sentiment". It also said it found no evidence of a gamma squeeze. So although the event is known as a "short squeeze", its causes mixed forced buying with optimistic buying, and the official analysis put more weight on the latter.
:::

## Where it breaks

- **Lots of short interest doesn't guarantee a squeeze**: if short sellers have ample collateral, their forced prices are far away and the chain never starts. With only D in the example, nothing would have happened.
- **After the squeeze**: when the forced buying ends, that demand vanishes. People who bought late hoping for a squeeze tend to be the ones left holding the fall.
- **Korea**: individual stock borrowing must be repaid within 90 days (at most 12 months with extensions), and institutional stock lending can be recalled (see the short selling page). A recall or a repayment deadline also forces buying back, whatever the profit or loss.

## Check yourself

::: check
In the example, if D's forced price were 14,500 won, what would the final price be? Say the direction before you calculate.

After C buys back, the price (14,865 won) is above 14,500, so D must buy back too, and the price rises another 8% to about 16,054 won. When the gaps between forced prices are smaller than the price impact, the chain runs to the end.
:::

::: check
In one sentence, why did the SEC report find that a short squeeze alone doesn't explain the GME surge?

The price stayed high after the direct effect of buying back faded, and the report found that what kept it going was optimistic buying, not buying to cover.
:::

::: check
Redo it without looking: with short interest of 60,000 shares and average daily volume of 15,000 shares, what are the days to cover, and what do they mean?

60,000 ÷ 15,000 = 4 days. For every short seller to buy back, they'd need to buy four full days of normal volume between them, so if they all rush at once, the price can be pushed up a long way.
:::
