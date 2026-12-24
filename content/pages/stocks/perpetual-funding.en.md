---
{
  "title": "Perpetual futures and the funding rate",
  "summary": "Futures with no expiry stay tied to the spot price because longs and shorts pay each other every 8 hours."
}
---
## Why bother?

The coin's price hasn't moved, yet money keeps trickling out of your futures account. Why?

Ordinary futures settle at the spot price on expiry day, so as expiry nears their price is pulled toward spot on its own. Perpetual futures never expire, so that pull is missing. With nothing else in place, a crowd of longs could push the perpetual's price far away from spot and keep it there.

The thing that's in place is the **funding rate**. Most crypto derivatives work this way, so you need it to answer "why is money leaving when the price hasn't changed?"

## Names first

- **Perpetual futures**: futures with no expiry. You post margin and take a long (you gain if the price rises) or a short (you gain if it falls).
- **Index price**: a reference price built from several spot exchanges.
- **Premium**: how many percent the perpetual is above the index: (perpetual − index) ÷ index.
- **Funding rate**: the percentage longs and shorts exchange at each settlement. Binance's default formula is "funding rate = premium + clamp(interest − premium, −0.05%, +0.05%)". A clamp cuts a value down to a set range. The interest is 0.01% per 8 hours by default, and settlement happens every 8 hours.
- **Funding amount**: position notional × funding rate. If it's positive, **longs pay shorts**; if negative, **shorts pay longs**. Binance says it takes no fee on this payment, and if you close before settlement you neither pay nor receive.

Think of it as a seat charge for sitting on the crowded side. When the long side is packed, longs pay; when the short side is packed, shorts pay.

## Step by step

A made-up coin (not a real one) has an index price of 100.00 and a perpetual price of 100.30. A holds a 10-million-won long (1 million won of margin, 10x), and B holds a short of the same size. Real exchanges use the average premium over the 8 hours; here we pretend the premium seen at settlement held for the whole 8 hours. We leave out gains and losses from price moves and look at funding alone.

::: sketch
```json
{"caption": "A made-up coin's perpetual: funding settled every 8 hours (10 million won notional each)", "kind": "frames", "width": 940, "height": 430, "frames": [{"title": "start", "add": [{"id": "ph", "type": "text", "x": 40, "y": 40, "label": "perpetual price", "tone": "mute", "size": 18}, {"id": "fh", "type": "text", "x": 520, "y": 172, "label": "funding so far (won)", "tone": "mute", "size": 18}, {"id": "ix", "type": "line", "x": 70, "y": 238.6, "x2": 460, "y2": 238.6, "tone": "mute"}, {"id": "ixl", "type": "text", "x": 80, "y": 258.6, "label": "index 100.00", "tone": "mute", "size": 18}, {"id": "bl", "type": "line", "x": 540, "y": 262, "x2": 840, "y2": 262}, {"id": "nA", "type": "text", "x": 571.2, "y": 404, "label": "A · long", "tone": "mute", "size": 18}, {"id": "nB", "type": "text", "x": 736.3, "y": 404, "label": "B · short", "tone": "mute", "size": 18}, {"id": "t0", "type": "text", "x": 96.8, "y": 380, "label": "0 h", "tone": "mute", "size": 18}, {"id": "c0", "type": "circle", "x": 110, "y": 127.1, "r": 7, "tone": "red", "fill": "solid"}, {"id": "pv", "type": "text", "x": 122, "y": 105.1, "label": "100.30", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 520, "y": 40, "label": "premium +0.30%", "size": 19}, {"id": "r1", "type": "text", "x": 520, "y": 74, "label": "funding rate ?", "size": 19}], "note": "The index is ==100.00== and the perpetual is **100.30**: 0.30% dearer. Longs are crowding in.", "guess": {"ask": "The first funding rate?", "choices": ["+0.30%", "+0.25%", "+0.01%"], "answer": ["+0.25%"]}}, {"title": "0 h settlement", "add": [{"id": "barA", "type": "box", "x": 560, "y": 262, "w": 90, "h": 62.5, "tone": "blue", "fill": "hachure"}, {"id": "bvA", "type": "text", "x": 565.8, "y": 338.5, "label": "−25,000", "tone": "red", "size": 19}, {"id": "barB", "type": "box", "x": 730, "y": 199.5, "w": 90, "h": 62.5, "tone": "blue", "fill": "hachure"}, {"id": "bvB", "type": "text", "x": 735.8, "y": 185.5, "label": "+25,000", "tone": "red", "size": 19}, {"id": "r1", "type": "text", "x": 520, "y": 74, "label": "funding rate +0.25%", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 520, "y": 108, "label": "long → short 25,000 won", "size": 19}], "note": "The rate is 0.30% − 0.05% = **+0.25%**. Positive, so longs pay: 10 million × 0.25% = ==25,000 won== goes from A to B.", "guess": {"ask": "Arbitrageurs sell the perpetual. Its price?", "choices": ["moves toward spot", "moves further away"], "answer": ["moves toward spot"]}}, {"title": "8 h settlement", "add": [{"id": "c0", "type": "circle", "x": 110, "y": 127.1, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "t1", "type": "text", "x": 196.8, "y": 380, "label": "8 h", "tone": "mute", "size": 18}, {"id": "c1", "type": "circle", "x": 210, "y": 182.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "l1", "type": "line", "x": 110, "y": 127.1, "x2": 210, "y2": 182.9, "tone": "blue"}, {"id": "pv", "type": "text", "x": 222, "y": 160.9, "label": "100.15", "tone": "red", "size": 19}, {"id": "barA", "type": "box", "x": 560, "y": 262, "w": 90, "h": 87.5, "tone": "blue", "fill": "hachure"}, {"id": "bvA", "type": "text", "x": 565.8, "y": 363.5, "label": "−35,000", "tone": "red", "size": 19}, {"id": "barB", "type": "box", "x": 730, "y": 174.5, "w": 90, "h": 87.5, "tone": "blue", "fill": "hachure"}, {"id": "bvB", "type": "text", "x": 735.8, "y": 160.5, "label": "+35,000", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 520, "y": 40, "label": "premium +0.15%", "size": 19}, {"id": "r1", "type": "text", "x": 520, "y": 74, "label": "funding rate +0.10%", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 520, "y": 108, "label": "long → short 10,000 won", "size": 19}], "note": "Arbitrageurs buy spot and sell the perpetual, so it slips to **100.15** (an example). Rate +0.10%: A pays ==10,000 won== more.", "guess": {"ask": "At 100.05, the funding rate?", "choices": ["+0.05%", "+0.01%", "0%"], "answer": ["+0.01%"]}}, {"title": "16 h settlement", "add": [{"id": "c1", "type": "circle", "x": 210, "y": 182.9, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "t2", "type": "text", "x": 291.2, "y": 380, "label": "16 h", "tone": "mute", "size": 18}, {"id": "c2", "type": "circle", "x": 310, "y": 220, "r": 7, "tone": "red", "fill": "solid"}, {"id": "l2", "type": "line", "x": 210, "y": 182.9, "x2": 310, "y2": 220, "tone": "blue"}, {"id": "pv", "type": "text", "x": 322, "y": 198, "label": "100.05", "tone": "red", "size": 19}, {"id": "barA", "type": "box", "x": 560, "y": 262, "w": 90, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "bvA", "type": "text", "x": 565.8, "y": 366, "label": "−36,000", "tone": "red", "size": 19}, {"id": "barB", "type": "box", "x": 730, "y": 172, "w": 90, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "bvB", "type": "text", "x": 735.8, "y": 158, "label": "+36,000", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 520, "y": 40, "label": "premium +0.05%", "size": 19}, {"id": "r1", "type": "text", "x": 520, "y": 74, "label": "funding rate +0.01%", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 520, "y": 108, "label": "long → short 1,000 won", "size": 19}], "note": "Perpetual **100.05**, premium +0.05%. The clamp cuts nothing now, so the rate is the interest value ==+0.01%==: 1,000 won.", "guess": {"ask": "At 99.80, below spot, who pays?", "choices": ["longs pay shorts", "shorts pay longs"], "answer": ["shorts pay longs"]}}, {"title": "24 h settlement", "add": [{"id": "c2", "type": "circle", "x": 310, "y": 220, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "t3", "type": "text", "x": 391.2, "y": 380, "label": "24 h", "tone": "mute", "size": 18}, {"id": "c3", "type": "circle", "x": 410, "y": 312.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "l3", "type": "line", "x": 310, "y": 220, "x2": 410, "y2": 312.9, "tone": "blue"}, {"id": "pv", "type": "text", "x": 422, "y": 334.9, "label": "99.80", "tone": "red", "size": 19}, {"id": "barA", "type": "box", "x": 560, "y": 262, "w": 90, "h": 52.5, "tone": "blue", "fill": "hachure"}, {"id": "bvA", "type": "text", "x": 565.8, "y": 328.5, "label": "−21,000", "tone": "red", "size": 19}, {"id": "barB", "type": "box", "x": 730, "y": 209.5, "w": 90, "h": 52.5, "tone": "blue", "fill": "hachure"}, {"id": "bvB", "type": "text", "x": 735.8, "y": 195.5, "label": "+21,000", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 520, "y": 40, "label": "premium −0.20%", "size": 19}, {"id": "r1", "type": "text", "x": 520, "y": 74, "label": "funding rate −0.15%", "tone": "red", "size": 19}, {"id": "r2", "type": "text", "x": 520, "y": 108, "label": "short → long 15,000 won", "size": 19}], "note": "The perpetual drops to **99.80**, below spot. Rate −0.15%, so this time ==shorts pay longs== 15,000 won. A's total is −21,000 won.", "guess": {"ask": "+0.01% for 30 days: what % of 10x margin?", "choices": ["0.3%", "9%", "90%"], "answer": ["9%"]}}, {"title": "over 30 days", "add": [{"id": "c3", "type": "circle", "x": 410, "y": 312.9, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "pv", "type": "text", "x": 422, "y": 334.9, "label": "99.80", "size": 19}, {"id": "bvA", "type": "text", "x": 565.8, "y": 328.5, "label": "−21,000", "size": 19}, {"id": "bvB", "type": "text", "x": 735.8, "y": 195.5, "label": "+21,000", "size": 19}, {"id": "r0", "type": "text", "x": 520, "y": 40, "label": "30 days, % of 10x margin", "size": 19}, {"id": "r1", "type": "text", "x": 520, "y": 74, "label": "calm +0.01%: 90,000 won = 9%", "size": 19}, {"id": "r2", "type": "text", "x": 520, "y": 108, "label": "hot +0.25%: 2,250,000 won = 225%", "size": 19}], "note": "Even calm (+0.01%), a month costs ==90,000 won==, 9% of the margin. A hot month (+0.25%) costs **2.25 million**, more than the margin."}]}
```
:::

On the left is the perpetual's price at each settlement; on the right, the funding A and B have paid or received so far. Bars above the line are money received, bars below are money paid.

Here's the same formula in code, plus what 30 days adds up to.

```python
def funding_rate(premium, interest=0.0001, band=0.0005):
    """8-hour funding rate = premium + clamp(interest - premium, ±0.05%)  (Binance's default formula)"""
    return premium + min(max(interest - premium, -band), band)

spot = 100.00
for perp in (100.30, 100.15, 100.05, 100.00, 99.80):
    prem = (perp - spot) / spot
    f = funding_rate(prem)
    payer = "long → short" if f > 0 else "short → long"
    print(f"perp {perp:6.2f}  premium {prem:+.2%}  funding {f:+.4%}  ({payer})")

notional, margin = 10_000_000, 1_000_000     # 10 million won notional, 1 million won margin (10x)
for prem, label in ((0.0005, "calm (0.01%)"), (0.0030, "hot (0.25%)")):
    f = funding_rate(prem)
    per8h = notional * f
    month = per8h * 3 * 30                   # 3 times a day × 30 days
    print(f"{label}: 8 hours {per8h:,.0f} won, 30 days {month:,.0f} won = {month / margin:.0%} of margin")
```

Output

```text
perp 100.30  premium +0.30%  funding +0.2500%  (long → short)
perp 100.15  premium +0.15%  funding +0.1000%  (long → short)
perp 100.05  premium +0.05%  funding +0.0100%  (long → short)
perp 100.00  premium +0.00%  funding +0.0100%  (long → short)
perp  99.80  premium -0.20%  funding -0.1500%  (short → long)
calm (0.01%): 8 hours 1,000 won, 30 days 90,000 won = 9% of margin
hot (0.25%): 8 hours 25,000 won, 30 days 2,250,000 won = 225% of margin
```

## Why it works

1. When the dear side (the crowded longs) pays, there's less reason to hold a long and more reason to hold the short that gets paid.
2. An arbitrageur buys spot and sells the same amount of the perpetual. Wherever the price goes, the two cancel out, and they collect funding at every settlement.
3. Both forces sell the perpetual, so its price comes down toward spot.
4. Once the premium is between −0.04% and +0.06%, the clamp cuts nothing and the rate sits exactly at the interest value of 0.01%. That's why longs pay 0.01% every 8 hours even in a calm market (Binance's default). The exchange just sets this interest as a fixed value and doesn't explain why.
5. Funding is charged on the notional, but it hits your margin. At 10x, even a calm month costs about 9% of the margin.

::: assume
**Assumptions**: the formula is Binance's default, and we pretended the premium stays put for 8 hours. Settlement intervals, interest and caps can differ by exchange and by contract.

**Does real data agree?** He, Manela, Ross and von Wachter (arXiv:2212.06888) explain that perpetuals aren't guaranteed to converge to spot, so longs make periodic funding payments to shorts to narrow the gap, and they derive no-arbitrage prices. They report that crypto deviations are larger than in traditional currency markets, move together across coins, and have shrunk over time.

**Another explanation**: the same paper derives a range, not a single price, for markets with trading costs. A gap inside that range can't be arbitraged at a profit, so it can survive even with funding in place. That's why a visible gap doesn't by itself mean "the mechanism is broken".
:::

## Where it breaks

- **Liquidation**: when your margin hits the maintenance level, the exchange closes the position at once. Funding shaves the margin bit by bit, pulling the liquidation price closer.
- **Status in Korea (checked 2026-12-21)**: the Financial Services Commission and Financial Supervisory Service (2026-10-16) noted that perpetuals on overseas platforms carry 10x to 200x leverage and that such products are not institutionally permitted in Korea. They treat soliciting Korean residents as illegal business and wrote that protection of deposited assets and dispute relief under Korean law are hard to expect. The Korea Financial Intelligence Unit blocked Korean access to the Google Play apps of 17 foreign operators that did business in Korea without reporting under the Act on Reporting and Using Specified Financial Transaction Information, starting 2025-03-25.
- **Not the same as Korean coin lending**: coin lending on Korean exchanges follows guidelines in force since 2025-09-05. Lending beyond the collateral value (leverage) is restricted, and fees can't exceed 20% a year. That's a separate system from funding.

## Check yourself

::: check
The perpetual is 0.20% below the index. Give the sign of the funding rate and who pays whom, and say which way the price should move as a result.

The clamp adds +0.05%, giving −0.15%: negative, so shorts pay longs. There's less reason to stay short, and more arbitrage that buys the perpetual and sells spot, so the perpetual's price rises.
:::

::: check
You hold a 10-million-won long for 30 days at +0.01%. How much funding is that, and what percent of the margin is it at 20x (500,000 won of margin)?

1,000 won per 8 hours × 3 a day × 30 days = 90,000 won, which is 18% of 500,000 won. Double the leverage and the cost relative to margin doubles too.
:::

::: check
Work it out without looking: for what range of premiums is the funding rate exactly the 0.01% interest value?

The clamp cuts nothing only while interest − premium is between −0.05% and +0.05%. That means a premium between −0.04% and +0.06%.
:::
