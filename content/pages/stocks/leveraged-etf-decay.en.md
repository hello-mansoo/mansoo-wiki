---
{
  "title": "Path dependence of leveraged ETFs: daily reset and volatility decay",
  "summary": "An ETF that resets its multiple every day loses ground to 'index return × multiple' the more the index swings."
}
---
## Why bother?

Over four days an index bounces up and down and ends about 2% lower. How much did the "2x the index" ETF lose? It's tempting to say 4%, but in the example below it's almost 8%.

Most leveraged and inverse ETFs target a multiple of the **daily** return and reset their exposure every day. The investor guide from the Financial Industry Regulatory Authority (FINRA) in the United States explains that most of these products have a one-day goal and rebalance their exposure daily, so holding them longer than a day can give results very different from the target. If you don't know where the gap comes from, you can't explain why the 2x product is down while the index has barely moved.

## Names first

- **Exchange-traded fund (ETF)**: a fund bought and sold on an exchange like a stock.
- **Leveraged ETF**: an ETF that targets a multiple, such as 2x, of the index's daily return.
- **Inverse ETF**: an ETF that targets −1x the daily return, the opposite direction.
- **Net asset value (NAV)**: what the fund's holdings are worth right now. Here it starts at 100.
- **Exposure**: the amount actually riding on the index's moves. A 2x product sets it to twice the NAV at each close.
- **Daily reset (daily rebalancing)**: the trade near each close that brings the exposure back to the target multiple.
- **Path dependence**: even with the same start and end index, the result depends on how the index moved in between. The part lost to the swings is also called volatility decay.

Think of someone who decides every morning, "today I'll bet exactly twice my balance". After a win they bet bigger, after a loss smaller. Alternate wins and losses, and they keep losing the big bets and winning the small ones.

## Where we start

A made-up index path for the example (not a real index). It swings +10%, −10%, +10%, −10%, one day at a time.

| State | Value |
|---|---|
| Index | 100 |
| 2x ETF NAV | 100 |
| 2x ETF exposure | 200 (twice the NAV) |

## Step by step

One rule, once a day. **Today's gain = exposure × index return. Add it to the NAV, then reset the exposure to twice the new NAV.**

::: sketch
```json
{"caption": "A 2x ETF resetting its exposure every day while the index swings ±10%", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "start", "add": [{"id": "ref", "type": "line", "x": 40, "y": 252, "x2": 400, "y2": 252, "tone": "mute"}, {"id": "lgi", "type": "circle", "x": 32, "y": 36, "r": 6, "fill": "solid"}, {"id": "lgit", "type": "text", "x": 46, "y": 36, "label": "index", "size": 19}, {"id": "lgn", "type": "circle", "x": 128, "y": 36, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "lgnt", "type": "text", "x": 142, "y": 36, "label": "2x ETF NAV", "tone": "blue", "size": 19}, {"id": "axis", "type": "line", "x": 40, "y": 354, "x2": 400, "y2": 354, "tone": "mute"}, {"id": "dl0", "type": "text", "x": 35.2, "y": 376, "label": "start", "tone": "mute", "size": 18}, {"id": "i0", "type": "circle", "x": 60, "y": 252, "r": 6, "fill": "solid"}, {"id": "n0", "type": "circle", "x": 60, "y": 252, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ti", "type": "text", "x": 72, "y": 236, "label": "100", "size": 19}, {"id": "h0", "type": "text", "x": 480, "y": 92, "label": "index", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 480, "y": 120, "label": "100", "size": 22}, {"id": "h1", "type": "text", "x": 480, "y": 164, "label": "2x ETF NAV", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 480, "y": 192, "label": "100", "tone": "blue", "size": 22}, {"id": "h2", "type": "text", "x": 480, "y": 236, "label": "exposure → target", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 480, "y": 264, "label": "200", "size": 22}, {"id": "h3", "type": "text", "x": 480, "y": 308, "label": "rebalancing trade", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 480, "y": 336, "label": "—", "size": 22}], "note": "Both the index and the 2x ETF's NAV start at **100**. To be 2x, the exposure is twice the NAV: ==200==.", "guess": {"ask": "The index rises 10%. The 2x ETF's NAV?", "choices": ["110", "120", "200"], "answer": ["120"]}}, {"title": "day 1: +10%", "add": [{"id": "dl1", "type": "text", "x": 116.9, "y": 376, "label": "day 1", "tone": "mute", "size": 18}, {"id": "i1", "type": "circle", "x": 140, "y": 175.6, "r": 6, "fill": "solid"}, {"id": "n1", "type": "circle", "x": 140, "y": 99.3, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "li1", "type": "line", "x": 60, "y": 252, "x2": 140, "y2": 175.6}, {"id": "ln1", "type": "line", "x": 60, "y": 252, "x2": 140, "y2": 99.3, "tone": "blue"}, {"id": "ti", "type": "text", "x": 152, "y": 175.6, "label": "110", "size": 19}, {"id": "tn", "type": "text", "x": 152, "y": 99.3, "label": "120", "tone": "blue", "size": 19}, {"id": "v0", "type": "text", "x": 480, "y": 120, "label": "110 (+10%)", "size": 22}, {"id": "v1", "type": "text", "x": 480, "y": 192, "label": "120 (+20%)", "tone": "blue", "size": 22}, {"id": "v2", "type": "text", "x": 480, "y": 264, "label": "220 → 240", "size": 22}, {"id": "v3", "type": "text", "x": 480, "y": 336, "label": "buy 20", "tone": "red", "size": 22}], "note": "The index rises 10%, so the 200 of exposure earns 20 and the NAV becomes **120** (+20%). The exposure grew to 220, but the target is 120 × 2 = 240, so it ==buys 20 more==. It buys after a rise.", "guess": {"ask": "Next day the index falls 10%. NAV?", "choices": ["108", "99", "96"], "answer": ["96"]}}, {"title": "day 2: −10%", "add": [{"id": "dl2", "type": "text", "x": 196.9, "y": 376, "label": "day 2", "tone": "mute", "size": 18}, {"id": "i2", "type": "circle", "x": 220, "y": 259.6, "r": 6, "fill": "solid"}, {"id": "n2", "type": "circle", "x": 220, "y": 282.5, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "li2", "type": "line", "x": 140, "y": 175.6, "x2": 220, "y2": 259.6}, {"id": "ln2", "type": "line", "x": 140, "y": 99.3, "x2": 220, "y2": 282.5, "tone": "blue"}, {"id": "ti", "type": "text", "x": 232, "y": 259.1, "label": "99", "size": 19}, {"id": "tn", "type": "text", "x": 232, "y": 283.1, "label": "96", "tone": "blue", "size": 19}, {"id": "v0", "type": "text", "x": 480, "y": 120, "label": "99 (−10%)", "size": 22}, {"id": "v1", "type": "text", "x": 480, "y": 192, "label": "96 (−20%)", "tone": "blue", "size": 22}, {"id": "v2", "type": "text", "x": 480, "y": 264, "label": "216 → 192", "size": 22}, {"id": "v3", "type": "text", "x": 480, "y": 336, "label": "sell 24", "tone": "red", "size": 22}], "note": "The bigger 240 of exposure loses 24, leaving the NAV at **96**. The index is at 99 (−1%) but the 2x ETF is down 4%. To reach the target of 192 it ==sells 24==. It sells after a fall.", "guess": {"ask": "+10% again. NAV?", "choices": ["120", "115.2", "105.6"], "answer": ["115.2"]}}, {"title": "day 3: +10%", "add": [{"id": "dl3", "type": "text", "x": 276.9, "y": 376, "label": "day 3", "tone": "mute", "size": 18}, {"id": "i3", "type": "circle", "x": 300, "y": 184, "r": 6, "fill": "solid"}, {"id": "n3", "type": "circle", "x": 300, "y": 135.9, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "li3", "type": "line", "x": 220, "y": 259.6, "x2": 300, "y2": 184}, {"id": "ln3", "type": "line", "x": 220, "y": 282.5, "x2": 300, "y2": 135.9, "tone": "blue"}, {"id": "ti", "type": "text", "x": 312, "y": 184, "label": "108.9", "size": 19}, {"id": "tn", "type": "text", "x": 312, "y": 135.9, "label": "115.2", "tone": "blue", "size": 19}, {"id": "v0", "type": "text", "x": 480, "y": 120, "label": "108.9 (+10%)", "size": 22}, {"id": "v1", "type": "text", "x": 480, "y": 192, "label": "115.2 (+20%)", "tone": "blue", "size": 22}, {"id": "v2", "type": "text", "x": 480, "y": 264, "label": "211.2 → 230.4", "size": 22}, {"id": "v3", "type": "text", "x": 480, "y": 336, "label": "buy 19.2", "tone": "red", "size": 22}], "note": "+10% again. Starting from 96, the NAV becomes **115.2**, lower than after the first +10% (120) because it started lower. It ==buys 19.2== again.", "guess": {"ask": "−10% again. 2x ETF versus the start?", "choices": ["−3.98%", "−7.84%", "0%"], "answer": ["−7.84%"]}}, {"title": "day 4: −10%", "add": [{"id": "dl4", "type": "text", "x": 356.9, "y": 376, "label": "day 4", "tone": "mute", "size": 18}, {"id": "i4", "type": "circle", "x": 380, "y": 267.2, "r": 6, "fill": "solid"}, {"id": "n4", "type": "circle", "x": 380, "y": 311.9, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "li4", "type": "line", "x": 300, "y": 184, "x2": 380, "y2": 267.2}, {"id": "ln4", "type": "line", "x": 300, "y": 135.9, "x2": 380, "y2": 311.9, "tone": "blue"}, {"id": "ti", "type": "text", "x": 392, "y": 267.2, "label": "98.01", "size": 19}, {"id": "tn", "type": "text", "x": 392, "y": 311.9, "label": "92.16", "tone": "blue", "size": 19}, {"id": "v0", "type": "text", "x": 480, "y": 120, "label": "98.01 (−10%)", "size": 22}, {"id": "v1", "type": "text", "x": 480, "y": 192, "label": "92.16 (−20%)", "tone": "blue", "size": 22}, {"id": "v2", "type": "text", "x": 480, "y": 264, "label": "207.36 → 184.32", "size": 22}, {"id": "v3", "type": "text", "x": 480, "y": 336, "label": "sell 23.04", "tone": "red", "size": 22}], "note": "−10% again. The NAV is **92.16** and the index is 98.01. The exposure is too big, so it ==sells 23.04==. In four days it bought after rises and sold after falls, twice each.", "guess": {"ask": "Index −1.99% × 2 = −3.98%. Gap to the real ETF?", "choices": ["0 pp", "about 1.9 pp", "about 3.9 pp"], "answer": ["about 3.9 pp"]}}, {"title": "summary", "add": [{"id": "h0", "type": "text", "x": 480, "y": 92, "label": "index over 4 days", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 480, "y": 120, "label": "100 → 98.01 (−1.99%)", "size": 22}, {"id": "h1", "type": "text", "x": 480, "y": 164, "label": "if it were index × 2", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 480, "y": 192, "label": "100 → 96.02 (−3.98%)", "size": 22}, {"id": "h2", "type": "text", "x": 480, "y": 236, "label": "actual 2x ETF", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 480, "y": 264, "label": "100 → 92.16 (−7.84%)", "tone": "red", "size": 22}, {"id": "h3", "type": "text", "x": 480, "y": 308, "label": "4 rebalancing trades", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 480, "y": 336, "label": "+20 −24 +19.2 −23.04", "tone": "blue", "size": 20}], "note": "The index is **−1.99%**; 'index × 2' would be −3.98% (96.02). The real 2x ETF is ==−7.84%==. The swings alone cost 3.86 percentage points more than expected."}]}
```
:::

Black dots are the index; blue dots are the 2x ETF's NAV. The right side is that day's exposure arithmetic. If the exposure after the move falls short of the target (NAV × 2), the fund buys (red +); if it overshoots, it sells (red −).

Here is the same reset in code.

```python
nav, idx = 100.0, 100.0
exposure = 2 * nav                      # at each close, exposure is twice the NAV
for day, r in enumerate([0.10, -0.10, 0.10, -0.10], 1):
    idx *= 1 + r
    gain = exposure * r                 # gain or loss on today's exposure
    nav += gain
    after_move = exposure * (1 + r)     # exposure after the move
    target = 2 * nav                    # exposure to reset to
    trade = target - after_move         # + means buy more, - means sell
    print(f"day {day}  index {idx:6.2f}  NAV {nav:6.2f}  exposure after move {after_move:6.2f}  target {target:6.2f}  trade {trade:+6.2f}")
    exposure = target
```

Output

```text
day 1  index 110.00  NAV 120.00  exposure after move 220.00  target 240.00  trade +20.00
day 2  index  99.00  NAV  96.00  exposure after move 216.00  target 192.00  trade -24.00
day 3  index 108.90  NAV 115.20  exposure after move 211.20  target 230.40  trade +19.20
day 4  index  98.01  NAV  92.16  exposure after move 207.36  target 184.32  trade -23.04
```

Over four days the index is down 1.99%, but the 2x ETF is down 7.84%, almost twice the −3.98% of "index × 2".

What if the path is different? Let's run a swinging path and two one-way paths side by side, for 2x and −1x (same assumptions, 4 days).

```python
def total(daily, k):
    v = 1.0
    for r in daily:
        v *= 1 + k * r          # k times the daily return, every day
    return v - 1

paths = {"swing": [0.10, -0.10, 0.10, -0.10], "+5% daily": [0.05] * 4, "-5% daily": [-0.05] * 4}
for name, daily in paths.items():
    idx = total(daily, 1)
    print(f"[{name}] index {idx:+.2%} | index x2 {2 * idx:+.2%} real 2x {total(daily, 2):+.2%} | index x(-1) {-idx:+.2%} real -1x {total(daily, -1):+.2%}")
```

Output

```text
[swing] index -1.99% | index x2 -3.98% real 2x -7.84% | index x(-1) +1.99% real -1x -1.99%
[+5% daily] index +21.55% | index x2 +43.10% real 2x +46.41% | index x(-1) -21.55% real -1x -18.55%
[-5% daily] index -18.55% | index x2 -37.10% real 2x -34.39% | index x(-1) +18.55% real -1x +21.55%
```

In a swinging market both 2x and −1x lose. In a market that moves steadily one way, they actually do better than "index × multiple".

## Why it works

1. Within a single day it's exactly 2x. The trouble is that days are joined by **multiplication**.
2. Rise and fall once by the same size x, and the index gives (1 + x)(1 − x) = 1 − x², while the 2x product gives (1 + 2x)(1 − 2x) = 1 − 4x². With x = 10%, the index loses 1% and the 2x product 4%, four times as much. It's the same structure as FINRA's example, "the index lost 1% but the 2x product lost 4%".
3. The daily reset raises exposure after an up day (buying after it got pricier) and cuts it after a down day (selling after it got cheaper). With no direction, these trades keep adding up to losses.
4. When the moves keep going the same way, the exposure added after a rise earns on the next rise too. So it makes more than "index × 2" (the compounding effect).

::: why
The cause of path dependence is not "the multiple" but "resetting every day". Set the exposure once and never reset it (borrow, buy once, and just hold), and the result depends only on the start and end index. The price is losing the promise of "exactly 2x the daily return".
:::

## What this assumes

::: assume
Management fees, borrowing (swap) costs, and the trading costs and slippage of the daily reset are all set to zero. The reset is assumed to happen exactly at each day's close.
:::

**Does real data agree?**

- **What the model says**: Avellaneda and Zhang (2010) derived that the value of a daily-reset product is approximately "the index change raised to the power of the multiple" times "a term that shrinks in proportion to the variance and the time held". Call the multiple β (beta): the shrinking term is proportional to β² − β. For 2x that's 4 − 2 = 2, and for −1x it's 1 + 1 = 2, the same.
- **Checked on the example**: on the swinging path the index ratio is 0.9801. The real 2x value divided by 0.9801² is 0.9594, and the real −1x value divided by (1 ÷ 0.9801) is 0.9606. Both products shrank by nearly the same fraction (about 4%), as the model's "same decay factor for 2x and −1x" says. The model is a continuous-time approximation and the example is four days long, so they aren't exactly equal.
- **What's left out**: real products also pay management fees, the cost of building exposure with futures or swaps, and slippage on the reset trades, so they do worse than the results above. Check each product's costs in its prospectus.

**Other explanations.** "Leveraged products always lose" is wrong. As the results show, when a trend continues they can beat the multiple. What decides the outcome is how much the index swings and which way it goes over the holding period.

## Where it breaks

- **A −50% day**: if the index falls 50% in one day, a 2x product's NAV hits zero. Even if the index recovers afterwards, zero can't grow again. The bigger the multiple, the closer this edge (about −33.3% in a day for 3x).
- **Buying during the day**: the target is the multiple "from yesterday's close to today's close". Buy mid-day and even your first day isn't exactly 2x.
- **Longer holding**: the shrinking term builds up in proportion to time, so at the same volatility the gap grows the longer you hold.
- **Hedging with −1x**: hold an inverse product for a long time to guard against a fall, and you can lose from the swings alone even if the index ends flat (the first line of the results above).

## Compared with

:::: compare
::: col
**Ordinary rebalancing (target weights)**

When an asset that rose takes up too much, you **sell** it. You **buy** the one that fell. It helps in a swinging market and hurts in a one-way trend.
:::
::: col
**A leveraged ETF's daily reset**

After a rise the exposure is too small, so it **buys**. After a fall the exposure is too big, so it **sells**. It hurts in a swinging market and helps in a one-way trend.
:::
::::

Compare it with an account that borrows, buys once and holds (the leverage and margin page). That account never resets, so its result depends only on the start and end prices, but if collateral runs short on the way down it gets sold by force.

::: fold
**If you know JavaScript**

The multiple has to go **inside** the multiplication. Multiplying the period's return by the multiple gives a different answer.

```javascript
const daily = [0.1, -0.1, 0.1, -0.1];
const etf = daily.reduce((v, r) => v * (1 + 2 * r), 100);
const naive = 2 * (daily.reduce((v, r) => v * (1 + r), 1) - 1);
console.log(etf.toFixed(2), (naive * 100).toFixed(2) + "%");
```

Output

```text
92.16 -3.98%
```
:::

## Check yourself

::: check
An index moves +20% then −20% over two days. Give the two-day return for the index, for 2x and for −1x.

The index is 1.2 × 0.8 = 0.96, so −4%. 2x is 1.4 × 0.6 = 0.84, so −16%. −1x is 0.8 × 1.2 = 0.96, so −4%. The 2x product lost far more than twice the index's −4% (−8%), and the −1x product lost money too instead of gaining.
:::

::: check
Using exposure amounts, explain why the daily reset ends up "buying after rises and selling after falls".

When the index rises 10%, the exposure grows only 10% but the NAV grows 20%, so the exposure falls short of twice the NAV (220 versus a target of 240). So it buys more. When the index falls 10%, the exposure shrinks only 10% but the NAV shrinks 20%, so too much exposure is left (216 versus a target of 192). So it sells.
:::

::: check
Rebuild it without looking: write a function that takes a list of daily returns and a multiple and returns the leveraged ETF's final NAV. Add a line that compares it with "the period's index return × multiple".

Multiply the NAV by (1 + multiple × daily return) every day. For the period's index return, multiply all the (1 + daily return) together and subtract 1, then multiply that by the multiple to compare.
:::
