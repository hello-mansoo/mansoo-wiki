---
{
  "title": "Inverse ETF (daily −1× target)",
  "summary": "An ETF that aims for the opposite (−1x, −2x) of its index's daily return and resets its exposure every day."
}
---
## Why bother?

Is there a way to make money when you think the index will fall?

You can short sell, but you have to borrow shares, manage collateral, and your loss has no ceiling. An inverse ETF has a fund do that job. You just buy it like an ordinary stock, and the most you can lose is what you paid.

The catch is that the promise is **"−1x the daily return"**. It moves opposite one day at a time; if the index is −5% over a month, the inverse fund won't be +5%. Put it next to a short sale and you can see when the two part ways.

## Names first

- **Exchange-traded fund (ETF)**: a fund bought and sold on an exchange like a stock.
- **Inverse ETF**: an ETF that aims for −1x its index's daily return. Korean investors nickname the −2x kind gopbeoseu (곱버스).
- **Net asset value (NAV)**: what the fund's holdings are worth right now. Here it starts at 100.
- **Exposure**: the amount riding on the index's moves. For an inverse fund it's negative: when the index rises, it loses.
- **Daily reset**: the trade near each close that brings exposure back to "NAV × target multiple".
- **Short selling**: borrowing shares, selling them, and later buying them back to return.
- **Single-stock leveraged and inverse products**: products that apply a multiple to one stock's daily return instead of an index's. Korea first allowed them in 2026.

Think of someone who decides every morning, "today I'll bet against the market, but only as much as I have". After a losing day the bet is smaller; after a winning day, bigger.

## Step by step

A made-up index (not a real one) starts at 100 and swings +10%, −10%, +10%, −10%, one day each. You put in 100: one side buys the inverse ETF, the other short sells 100 of the index and leaves it alone. All costs are zero.

::: sketch
```json
{"caption": "An inverse ETF (−1x) and a short sale of 100 while the index swings ±10%", "kind": "frames", "width": 820, "height": 440, "frames": [{"title": "start", "add": [{"id": "ref", "type": "line", "x": 50, "y": 228, "x2": 394, "y2": 228, "tone": "mute"}, {"id": "axis", "type": "line", "x": 50, "y": 378, "x2": 394, "y2": 378, "tone": "mute"}, {"id": "lg0", "type": "circle", "x": 32, "y": 40, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "lgt0", "type": "text", "x": 44, "y": 40, "label": "index", "tone": "mute", "size": 19}, {"id": "lg1", "type": "circle", "x": 118.2, "y": 40, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "lgt1", "type": "text", "x": 130.2, "y": 40, "label": "inverse NAV", "tone": "blue", "size": 19}, {"id": "lg2", "type": "circle", "x": 266.4, "y": 40, "r": 6, "fill": "solid"}, {"id": "lgt2", "type": "text", "x": 278.4, "y": 40, "label": "short account", "size": 19}, {"id": "dl0", "type": "text", "x": 45.2, "y": 400, "label": "start", "tone": "mute", "size": 18}, {"id": "i0", "type": "circle", "x": 70, "y": 228, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "n0", "type": "circle", "x": 70, "y": 228, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "s0", "type": "circle", "x": 70, "y": 228, "r": 6, "fill": "solid"}, {"id": "h0", "type": "text", "x": 450, "y": 96, "label": "index", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 450, "y": 124, "label": "100", "size": 21}, {"id": "h1", "type": "text", "x": 450, "y": 168, "label": "inverse: NAV / exposure", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 450, "y": 196, "label": "100 / −100", "tone": "blue", "size": 21}, {"id": "h2", "type": "text", "x": 450, "y": 240, "label": "inverse reset", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 450, "y": 268, "label": "—", "size": 21}, {"id": "h3", "type": "text", "x": 450, "y": 312, "label": "short: account / exposure", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 450, "y": 340, "label": "100 / −100", "size": 21}], "note": "Everything starts at **100**. The inverse fund's exposure is −1 × NAV = −100, and the short sale of 100 of the index is also an exposure of −100.", "guess": {"ask": "The index rises 10%. Inverse NAV?", "choices": ["90", "100", "110"], "answer": ["90"]}}, {"title": "day 1: +10%", "add": [{"id": "dl1", "type": "text", "x": 122.9, "y": 400, "label": "day 1", "tone": "mute", "size": 18}, {"id": "i1", "type": "circle", "x": 146, "y": 133.7, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "li1", "type": "line", "x": 70, "y": 228, "x2": 146, "y2": 133.7, "tone": "mute"}, {"id": "n1", "type": "circle", "x": 146, "y": 322.3, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ln1", "type": "line", "x": 70, "y": 228, "x2": 146, "y2": 322.3, "tone": "blue"}, {"id": "s1", "type": "circle", "x": 146, "y": 322.3, "r": 6, "fill": "solid"}, {"id": "ls1", "type": "line", "x": 70, "y": 228, "x2": 146, "y2": 322.3}, {"id": "v0", "type": "text", "x": 450, "y": 124, "label": "110 (+10%)", "size": 21}, {"id": "v1", "type": "text", "x": 450, "y": 196, "label": "90 / −110 → −90", "tone": "blue", "size": 21}, {"id": "v2", "type": "text", "x": 450, "y": 268, "label": "buy back 20 (shrink)", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 450, "y": 340, "label": "90 / −110", "size": 21}], "note": "The index rises 10%, so both lose 10 and are at **90**. The short's exposure has grown to −110 and stays there. The inverse fund's target is −90, so it ==buys back 20 to shrink its exposure==.", "guess": {"ask": "Next day −10%. Which is higher, short or inverse?", "choices": ["the short", "the inverse", "the same"], "answer": ["the short"]}}, {"title": "day 2: −10%", "add": [{"id": "dl2", "type": "text", "x": 198.9, "y": 400, "label": "day 2", "tone": "mute", "size": 18}, {"id": "i2", "type": "circle", "x": 222, "y": 237.4, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "li2", "type": "line", "x": 146, "y": 133.7, "x2": 222, "y2": 237.4, "tone": "mute"}, {"id": "n2", "type": "circle", "x": 222, "y": 237.4, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ln2", "type": "line", "x": 146, "y": 322.3, "x2": 222, "y2": 237.4, "tone": "blue"}, {"id": "s2", "type": "circle", "x": 222, "y": 218.6, "r": 6, "fill": "solid"}, {"id": "ls2", "type": "line", "x": 146, "y": 322.3, "x2": 222, "y2": 218.6}, {"id": "v0", "type": "text", "x": 450, "y": 124, "label": "99 (−10%)", "size": 21}, {"id": "v1", "type": "text", "x": 450, "y": 196, "label": "99 / −81 → −99", "tone": "blue", "size": 21}, {"id": "v2", "type": "text", "x": 450, "y": 268, "label": "sell 18 more (grow)", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 450, "y": 340, "label": "101 / −99", "size": 21}], "note": "The index falls 10%. The short earns 11 on its bigger −110 exposure and reaches **101**; the inverse earns 9 on its smaller −90 and reaches **99**. The inverse ==sells 18 more==, growing its exposure to −99.", "guess": {"ask": "+10% again. The inverse's exposure...?", "choices": ["shrinks (buys back)", "grows (sells more)"], "answer": ["shrinks (buys back)"]}}, {"title": "day 3: +10%", "add": [{"id": "dl3", "type": "text", "x": 274.9, "y": 400, "label": "day 3", "tone": "mute", "size": 18}, {"id": "i3", "type": "circle", "x": 298, "y": 144.1, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "li3", "type": "line", "x": 222, "y": 237.4, "x2": 298, "y2": 144.1, "tone": "mute"}, {"id": "n3", "type": "circle", "x": 298, "y": 330.8, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ln3", "type": "line", "x": 222, "y": 237.4, "x2": 298, "y2": 330.8, "tone": "blue"}, {"id": "s3", "type": "circle", "x": 298, "y": 311.9, "r": 6, "fill": "solid"}, {"id": "ls3", "type": "line", "x": 222, "y": 218.6, "x2": 298, "y2": 311.9}, {"id": "v0", "type": "text", "x": 450, "y": 124, "label": "108.9 (+10%)", "size": 21}, {"id": "v1", "type": "text", "x": 450, "y": 196, "label": "89.1 / −108.9 → −89.1", "tone": "blue", "size": 21}, {"id": "v2", "type": "text", "x": 450, "y": 268, "label": "buy back 19.8 (shrink)", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 450, "y": 340, "label": "91.1 / −108.9", "size": 21}], "note": "+10% again. The short is at 91.1, the inverse at 89.1. The inverse ==buys back 19.8== again. Shrink after losing, grow after winning, over and over.", "guess": {"ask": "Inverse NAV after 4 days?", "choices": ["98.01", "100", "101.99"], "answer": ["98.01"]}}, {"title": "day 4: −10%", "add": [{"id": "dl4", "type": "text", "x": 350.9, "y": 400, "label": "day 4", "tone": "mute", "size": 18}, {"id": "i4", "type": "circle", "x": 374, "y": 246.8, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "li4", "type": "line", "x": 298, "y": 144.1, "x2": 374, "y2": 246.8, "tone": "mute"}, {"id": "n4", "type": "circle", "x": 374, "y": 246.8, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ln4", "type": "line", "x": 298, "y": 330.8, "x2": 374, "y2": 246.8, "tone": "blue"}, {"id": "s4", "type": "circle", "x": 374, "y": 209.2, "r": 6, "fill": "solid"}, {"id": "ls4", "type": "line", "x": 298, "y": 311.9, "x2": 374, "y2": 209.2}, {"id": "v0", "type": "text", "x": 450, "y": 124, "label": "98.01 (−10%)", "size": 21}, {"id": "v1", "type": "text", "x": 450, "y": 196, "label": "98.01 / −80.19 → −98.01", "tone": "blue", "size": 21}, {"id": "v2", "type": "text", "x": 450, "y": 268, "label": "sell 17.82 more (grow)", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 450, "y": 340, "label": "101.99 / −98.01", "size": 21}], "note": "−10% again. The index is at **98.01**, the short at 101.99 and the inverse at ==98.01==. The inverse lost the same 1.99% as the index."}, {"title": "summary", "remove": ["h3", "v3"], "add": [{"id": "h0", "type": "text", "x": 450, "y": 96, "label": "index after 4 days", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 450, "y": 124, "label": "100 → 98.01 (−1.99%)", "size": 21}, {"id": "h1", "type": "text", "x": 450, "y": 168, "label": "short (left alone)", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 450, "y": 196, "label": "100 → 101.99 (+1.99%)", "size": 21}, {"id": "h2", "type": "text", "x": 450, "y": 240, "label": "inverse (reset daily)", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 450, "y": 268, "label": "100 → 98.01 (−1.99%)", "tone": "red", "size": 21}], "note": "Over four days the index is **−1.99%**. The short left alone made exactly the opposite, +1.99%, but the inverse that reset daily ==lost 1.99%==. The swings made the difference."}]}
```
:::

Gray dots are the index, blue dots the inverse fund's NAV, black dots the short account. On the right is that day's exposure. The inverse fund shrinks or grows its exposure to match its NAV every day (red); the short sale stays as it is.

Now run the same comparison over three paths.

```python
paths = {"swing ±10%": [0.10, -0.10, 0.10, -0.10],
         "+5% daily":  [0.05] * 4,
         "-5% daily":  [-0.05] * 4}

for name, rs in paths.items():
    idx, inv1, inv2 = 100.0, 100.0, 100.0
    for r in rs:
        idx *= 1 + r
        inv1 *= 1 - r            # -1x: reset to -1 x NAV every day
        inv2 *= 1 - 2 * r        # -2x
    short = 100 + (100 - idx)    # short sale: sell 100 once and leave it
    print(f"{name:10} index {idx - 100:+6.2f}%  short {short - 100:+6.2f}%  inverse {inv1 - 100:+6.2f}%  -2x {inv2 - 100:+6.2f}%")
```

Output

```text
swing ±10% index  -1.99%  short  +1.99%  inverse  -1.99%  -2x  -7.84%
+5% daily  index +21.55%  short -21.55%  inverse -18.55%  -2x -34.39%
-5% daily  index -18.55%  short +18.55%  inverse +21.55%  -2x +46.41%
```

## Why it works

1. **Why the inverse loses in choppy markets**: it shrinks its exposure after losing (after the index rises) and grows it after winning (after the index falls). Buying back after prices rise and selling more after they fall repeats every day. It's the same pattern as a leveraged ETF's "buy after a rise, sell after a fall".
2. **Why the inverse does better in trends**: if the index keeps rising, the exposure keeps shrinking and losses pile up more slowly (−18.55% versus −21.55%); if it keeps falling, the exposure grows with the gains and it earns more (+21.55% versus +18.55%).
3. **Why the short's loss is open-ended**: a short's exposure is "shares × today's price", so it grows in the losing direction. The inverse fund trims its exposure to its NAV every day, so its NAV never goes below zero.

::: assume
**Assumptions**: total fees, the cost of the futures or swaps that create the exposure, and slippage on the reset trades are all zero, and the reset happens exactly at each close. On the short side, borrowing fees and interest on collateral are zero too.

**Do real data agree?** FINRA's investor guidance also explains that most leveraged and inverse products have a one-day target, reset their exposure daily, and can perform very differently from that target when held longer than a day. The choppy path above is an example.

**Another explanation**: "inverse funds are built to lose" is wrong. In the same calculation, when the index fell steadily, the inverse earned more than the short. What decides the result is how much the market swings and which way it goes over the period.
:::

## Where it breaks

- **The return over a period isn't −1x**: as above, the swings alone can make both the index and the inverse fund lose. Hold it for long as a hedge and that loss builds up with time.
- **One-day limits**: −1x goes to zero only if the index rises 100% in a day, but −2x goes to zero on a +50% day. Korea's Financial Services Commission warned that for single-stock 2x products, a 60% loss in one day is possible in theory, because Korean stocks have a ±30% daily price limit.
- **Costs**: total fees, futures roll costs and the gap between price and NAV come on top of the numbers above. Check each product's prospectus.
- **Korean rules (checked 2026-12-21)**:
  - The Financial Services Commission said it would keep the leverage multiple of ETFs and ETNs "within ±2x as now" (2026-01-30). So inverse products listed in Korea are −1x or −2x.
  - Single-stock leveraged and inverse products on one Korean blue-chip stock have been listed since 2026-05-27. The commission's July press release said 16 had been listed and were trading since launch. An announcement on 2026-07-16 paused new single-stock leveraged launches, raised the basic deposit from 10 million won to **30 million won in cash** (brought forward to 7-31), and said required pre-training would be extended to 3 hours. Whether new launches have reopened, and when the 3-hour training takes effect, could not be confirmed from official sources on 2026-12-21.
  - According to the commission's explanation (2026-06-26), investing in leveraged products for the first time, whether listed in Korea or abroad, requires a basic deposit of 10 million won and 1 hour of basic training. Whether −1x inverse products fall under this requirement could not be confirmed from official sources. Check with your brokerage.

## Compared with

:::: compare
::: col
**Short selling**

You must borrow shares, with collateral, borrowing fees and a deadline to return them. Exposure is "shares × today's price", so it grows as the index rises. Losses have no ceiling, and there are margin calls. The result depends only on the start and end prices.
:::
::: col
**Inverse ETF**

You buy it like a stock. Exposure returns to "NAV × (−1)" every day. The most you can lose is what you paid, and there are no margin calls. The result depends on the path in between.
:::
::::

## Check yourself

::: check
The index went −10% and then +10% over two days (−1% overall). Work out the result for a −1x inverse fund and for "short 100 and hold".

The inverse fund: 1.1 × 0.9 = 0.99, so −1%. The short: the index ended at 99, so 100 − 99 = +1. The index is down 1%, yet the inverse fund shows a loss, not a gain.
:::

::: check
Using NAV and exposure, explain why an inverse ETF shrinks its exposure the day after the index rises.

When the index rises 10%, the −100 exposure loses 10 and the NAV becomes 90. The target exposure is −1 × NAV = −90, so the fund buys back 20 of its short (taking the exposure from −110 back to −90).
:::

::: check
Redo it without looking: the index falls 10% three days in a row. What are the −1x inverse fund's NAV and the account that shorted 100?

The inverse: 100 × 1.1 × 1.1 × 1.1 = 133.1. The index ends at 72.9, so the short is 100 + (100 − 72.9) = 127.1. In a one-way fall, the inverse earns more.
:::
