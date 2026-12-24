---
{
  "title": "Overseas ETFs: currency exposure and currency hedging",
  "summary": "The won return on dollar assets is the asset return multiplied by the currency move. Hedging pays the rate gap to take the currency part out."
}
---
## Why bother?

Two ETFs track the same US index. A year later, one has made 17% and the other 9%. What's different?

When you buy a US index ETF through a Korean broker, the price tag is in won, but what's inside is dollar assets. So a 10% rise in US shares can become 17% in won, or 2%. That's why funds tracking the same index come in two kinds: "unhedged" and "hedged".

Choosing between them comes down to one question: **"Do you also want to bet on the exchange rate, not just the shares?"** Without this structure in mind, it's easy to mistake the gap between the two funds for management skill, or to think hedging is free insurance.

## Names first

- **Exchange-traded fund (ETF)**: a fund you buy and sell on an exchange like a share. An index ETF follows one index.
- **Currency exposure (unhedged)**: holding dollar assets as they are, so the whole exchange-rate move flows into your won return.
- **Currency hedging**: fixing a future exchange rate with a contract such as a forward, to shrink the effect of exchange-rate moves on your return. Korean-listed funds often add "(H)" to their names, but check the hedging section of the prospectus to be sure.
- **Forward contract**: a promise made today to swap currencies on a set date at a set rate. That rate is the forward rate.
- **Hedging cost and hedging premium**: the loss when the forward rate is below spot is the hedging cost; the gain when it's above spot is the hedging premium. In the interest rate parity model, it's roughly "won rate − dollar rate".
- **Hedge ratio**: what share of the assets is hedged. Real funds usually reset it every month.
- **Price return and FX return**: the change in the asset price measured in dollars, and the change in the won-dollar rate.

Think of hedging as **booking next year's currency exchange today**. You pay a booking fee (the hedging cost), and in return you don't care what the rate is on the day. Unhedged means walking up to the counter that day with no booking and taking whatever the rate is.

## Where we start

All numbers are made-up examples (no real fund, quote or rate). The period is one year, and we leave out dividends and fees.

| Item | Value |
|---|---|
| My money | 14,500,000 won |
| Today's rate | 1,450 won (price of $1 in won) |
| Dollar assets the ETF bought | $10,000 |
| One-year won rate / dollar rate | 3.0% / 4.5% |
| One-year forward rate (interest rate parity) | 1,450 × 1.03 ÷ 1.045 = 1,429.19 won |

We'll look at four things that might happen in a year: assets +10% with the rate flat, up or down, and a crisis where assets fall 20% and the rate jumps.

## Step by step

Two lines of rules.

1. **Unhedged**: convert all the dollars at next year's rate.
2. **Hedged**: convert the original $10,000 at the forward rate (1,429.19) and only the amount gained or lost at next year's rate.

::: sketch
```json
{"caption": "Same dollar assets, unhedged vs hedged one-year won return: rate flat, up, down, and a crisis", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Today", "add": [{"id": "base", "type": "line", "x": 44, "y": 200, "x2": 316, "y2": 200, "tone": "gray"}, {"id": "zero", "type": "text", "x": 14, "y": 200, "label": "0%", "size": 18, "tone": "mute"}, {"id": "nU", "type": "text", "x": 66, "y": 392, "label": "unhedged", "size": 20, "tone": "blue"}, {"id": "nH", "type": "text", "x": 206, "y": 392, "label": "hedged", "size": 20}, {"id": "p1", "type": "text", "x": 340, "y": 80, "label": "unhedged", "size": 20, "tone": "blue"}, {"id": "p4", "type": "text", "x": 340, "y": 196, "label": "hedged", "size": 20}, {"id": "hdr", "type": "text", "x": 24, "y": 30, "label": "today 14,500,000 won = $10,000", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 112, "label": "just holds the $10,000", "size": 19}, {"id": "p5", "type": "text", "x": 340, "y": 228, "label": "agrees to sell $10,000", "size": 19}, {"id": "p6", "type": "text", "x": 340, "y": 260, "label": "in a year at 1,429.19", "size": 19}, {"id": "p7", "type": "text", "x": 340, "y": 292, "label": "= 14,291,866 won locked (−1.44%)", "size": 19, "tone": "red"}], "note": "14,500,000 won buys **$10,000** of dollar assets. The unhedged fund just holds them. The hedged fund promises today to **sell $10,000 in a year at 1,429.19**. The forward is 1.44% below spot, so the hedged fund locks in ==−1.44%== on the principal up front. That's the hedging cost.", "guess": {"ask": "Assets +10%, rate unchanged: what does the unhedged fund return?", "choices": ["+8.56%", "+10.00%", "+11.44%"], "answer": ["+10.00%"]}}, {"title": "Rate flat at 1,450", "add": [{"id": "hdr", "type": "text", "x": 24, "y": 30, "label": "assets +10% · rate 1,450 → 1,450", "size": 20, "tone": "red"}, {"id": "bU", "type": "box", "x": 60, "y": 140, "w": 100, "h": 60, "tone": "blue", "fill": "hachure"}, {"id": "vbU", "type": "text", "x": 72, "y": 126, "label": "+10.00%", "size": 20, "tone": "red"}, {"id": "bH", "type": "box", "x": 190, "y": 149, "w": 100, "h": 51, "tone": "ink", "fill": "hachure"}, {"id": "vbH", "type": "text", "x": 207, "y": 135, "label": "+8.56%", "size": 20, "tone": "red"}, {"id": "p2", "type": "text", "x": 340, "y": 112, "label": "$11,000 × 1,450", "size": 19}, {"id": "p3", "type": "text", "x": 340, "y": 144, "label": "= 15,950,000 won (+10.00%)", "size": 19, "tone": "red"}, {"id": "p5", "type": "text", "x": 340, "y": 228, "label": "$10,000 × 1,429.19", "size": 19}, {"id": "p6", "type": "text", "x": 340, "y": 260, "label": "+ $1,000 × 1,450", "size": 19}, {"id": "p7", "type": "text", "x": 340, "y": 292, "label": "= 15,741,866 won (+8.56%)", "size": 19, "tone": "red"}], "note": "A year later the assets are up 10% ($11,000) and the rate is still 1,450. Unhedged: 11,000 × 1,450 gives ==+10.00%==. Hedged: the original $10,000 converts at 1,429.19 and only the extra $1,000 at 1,450, for **+8.56%**. It earns less by the hedging cost.", "guess": {"ask": "If the rate rises to 1,550, which earns more?", "choices": ["unhedged", "hedged", "the same"], "answer": ["unhedged"]}}, {"title": "Rate 1,550 (weaker won)", "add": [{"id": "hdr", "type": "text", "x": 24, "y": 30, "label": "assets +10% · rate 1,450 → 1,550", "size": 20, "tone": "red"}, {"id": "bU", "type": "box", "x": 60, "y": 94, "w": 100, "h": 106, "tone": "blue", "fill": "hachure"}, {"id": "vbU", "type": "text", "x": 72, "y": 80, "label": "+17.59%", "size": 20, "tone": "red"}, {"id": "bH", "type": "box", "x": 190, "y": 144, "w": 100, "h": 56, "tone": "ink", "fill": "hachure"}, {"id": "vbH", "type": "text", "x": 207, "y": 130, "label": "+9.25%", "size": 20, "tone": "red"}, {"id": "p2", "type": "text", "x": 340, "y": 112, "label": "$11,000 × 1,550", "size": 19}, {"id": "p3", "type": "text", "x": 340, "y": 144, "label": "= 17,050,000 won (+17.59%)", "size": 19, "tone": "red"}, {"id": "p6", "type": "text", "x": 340, "y": 260, "label": "+ $1,000 × 1,550", "size": 19}, {"id": "p7", "type": "text", "x": 340, "y": 292, "label": "= 15,841,866 won (+9.25%)", "size": 19, "tone": "red"}], "note": "The rate rose to 1,550 (+6.90%). Unhedged, the asset gain and the currency gain multiply: 1.10 × 1.069 − 1 = ==+17.59%==. Hedged, only the extra $1,000 benefits from the rate, for **+9.25%**.", "guess": {"ask": "If the rate falls to 1,350, which earns more?", "choices": ["unhedged", "hedged", "the same"], "answer": ["hedged"]}}, {"title": "Rate 1,350 (stronger won)", "add": [{"id": "hdr", "type": "text", "x": 24, "y": 30, "label": "assets +10% · rate 1,450 → 1,350", "size": 20, "tone": "red"}, {"id": "bU", "type": "box", "x": 60, "y": 186, "w": 100, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "vbU", "type": "text", "x": 77, "y": 172, "label": "+2.41%", "size": 20, "tone": "red"}, {"id": "bH", "type": "box", "x": 190, "y": 153, "w": 100, "h": 47, "tone": "ink", "fill": "hachure"}, {"id": "vbH", "type": "text", "x": 207, "y": 139, "label": "+7.87%", "size": 20, "tone": "red"}, {"id": "p2", "type": "text", "x": 340, "y": 112, "label": "$11,000 × 1,350", "size": 19}, {"id": "p3", "type": "text", "x": 340, "y": 144, "label": "= 14,850,000 won (+2.41%)", "size": 19, "tone": "red"}, {"id": "p6", "type": "text", "x": 340, "y": 260, "label": "+ $1,000 × 1,350", "size": 19}, {"id": "p7", "type": "text", "x": 340, "y": 292, "label": "= 15,641,866 won (+7.87%)", "size": 19, "tone": "red"}], "note": "The rate fell to 1,350 (−6.90%). Unhedged drops to **+2.41%**, losing most of the asset gain to the exchange rate. Hedged stays near where it was at ==+7.87%==. When the won strengthens, the hedge wins.", "guess": {"ask": "Assets −20% and the rate at 1,600: which loses more?", "choices": ["unhedged", "hedged"], "answer": ["hedged"]}}, {"title": "Crisis: assets −20%, 1,600", "add": [{"id": "hdr", "type": "text", "x": 24, "y": 30, "label": "assets −20% · rate 1,450 → 1,600", "size": 20, "tone": "red"}, {"id": "bU", "type": "box", "x": 60, "y": 200, "w": 100, "h": 70, "tone": "blue", "fill": "hachure"}, {"id": "vbU", "type": "text", "x": 72, "y": 286, "label": "−11.72%", "size": 20, "tone": "red"}, {"id": "bH", "type": "box", "x": 190, "y": 200, "w": 100, "h": 141, "tone": "ink", "fill": "hachure"}, {"id": "vbH", "type": "text", "x": 202, "y": 357, "label": "−23.50%", "size": 20, "tone": "red"}, {"id": "p2", "type": "text", "x": 340, "y": 112, "label": "$8,000 × 1,600", "size": 19}, {"id": "p3", "type": "text", "x": 340, "y": 144, "label": "= 12,800,000 won (−11.72%)", "size": 19, "tone": "red"}, {"id": "p6", "type": "text", "x": 340, "y": 260, "label": "− $2,000 × 1,600", "size": 19}, {"id": "p7", "type": "text", "x": 340, "y": 292, "label": "= 11,091,866 won (−23.50%)", "size": 19, "tone": "red"}], "note": "The crisis path. The assets are down 20% ($8,000) and the rate jumped to 1,600. Unhedged loses **−11.72%**: the currency gain softens the loss. The hedged fund promised to sell $10,000 but has only $8,000, so it must buy the missing $2,000 at 1,600 to deliver. That makes ==−23.50%==. The hedge has grown bigger than the assets: an **over-hedge**.", "guess": {"ask": "Across all four outcomes, whose results spread wider?", "choices": ["unhedged", "hedged"], "answer": ["unhedged"]}}, {"title": "Summary", "remove": ["base", "zero", "nU", "nH", "p1", "p4", "hdr", "bU", "vbU", "bH", "vbH", "p2", "p3", "p5", "p6", "p7"], "add": [{"id": "th0", "type": "text", "x": 40, "y": 50, "label": "assets", "size": 19, "tone": "mute"}, {"id": "th1", "type": "text", "x": 150, "y": 50, "label": "rate", "size": 19, "tone": "mute"}, {"id": "th2", "type": "text", "x": 290, "y": 50, "label": "unhedged", "size": 19, "tone": "mute"}, {"id": "th3", "type": "text", "x": 450, "y": 50, "label": "hedged", "size": 19, "tone": "mute"}, {"id": "t00", "type": "text", "x": 40, "y": 94, "label": "+10%", "size": 20}, {"id": "t01", "type": "text", "x": 150, "y": 94, "label": "1,450", "size": 20}, {"id": "t02", "type": "text", "x": 290, "y": 94, "label": "+10.00%", "size": 20}, {"id": "t03", "type": "text", "x": 450, "y": 94, "label": "+8.56%", "size": 20}, {"id": "t10", "type": "text", "x": 40, "y": 136, "label": "+10%", "size": 20}, {"id": "t11", "type": "text", "x": 150, "y": 136, "label": "1,550", "size": 20}, {"id": "t12", "type": "text", "x": 290, "y": 136, "label": "+17.59%", "size": 20}, {"id": "t13", "type": "text", "x": 450, "y": 136, "label": "+9.25%", "size": 20}, {"id": "t20", "type": "text", "x": 40, "y": 178, "label": "+10%", "size": 20}, {"id": "t21", "type": "text", "x": 150, "y": 178, "label": "1,350", "size": 20}, {"id": "t22", "type": "text", "x": 290, "y": 178, "label": "+2.41%", "size": 20}, {"id": "t23", "type": "text", "x": 450, "y": 178, "label": "+7.87%", "size": 20}, {"id": "t30", "type": "text", "x": 40, "y": 220, "label": "−20%", "size": 20}, {"id": "t31", "type": "text", "x": 150, "y": 220, "label": "1,600", "size": 20}, {"id": "t32", "type": "text", "x": 290, "y": 220, "label": "−11.72%", "size": 20}, {"id": "t33", "type": "text", "x": 450, "y": 220, "label": "−23.50%", "size": 20}, {"id": "sum1", "type": "text", "x": 40, "y": 290, "label": "unhedged: results spread wide (+2.41% to +17.59%)", "size": 20, "tone": "blue"}, {"id": "sum2", "type": "text", "x": 40, "y": 330, "label": "hedged: bunched near 'assets − 1.44%' (+7.87% to +9.25%)", "size": 20}, {"id": "sum3", "type": "text", "x": 40, "y": 370, "label": "but a big asset drop throws the hedge off (−23.50%)", "size": 20, "tone": "red"}], "note": "All four outcomes together. Unhedged results spread wide; hedged ones bunch near 'asset return minus the hedging cost'. But when the assets move a lot, the hedge goes off."}]}
```
:::

On the left are bars for each fund's one-year won return. Bars start at 0%; the blue bar is unhedged and the black one is hedged. On the right is the arithmetic behind each return. Red marks the values that changed in this step.

Here is the code behind the picture.

```python
won0, S0 = 14_500_000, 1450         # starting won, today's rate (price of $1 in won)
i_krw, i_usd = 0.030, 0.045         # one-year rates (made-up examples)
F = S0 * (1 + i_krw) / (1 + i_usd)  # one-year forward rate (interest rate parity)
usd0 = won0 / S0                    # dollars the ETF holds
print(f"forward {F:,.2f} won, hedging cost {F / S0 - 1:+.2%} (rate gap {(i_krw - i_usd) * 100:+.1f} points)")

def result(price_ret, S1):
    usd1 = usd0 * (1 + price_ret)               # ETF's dollar value a year later
    unhedged = usd1 * S1                        # unhedged: everything at next year's rate
    hedged = usd0 * F + (usd1 - usd0) * S1      # hedged: principal at the forward, the change at next year's rate
    return unhedged / won0 - 1, hedged / won0 - 1

for p, S1 in [(0.10, 1450), (0.10, 1550), (0.10, 1350), (-0.20, 1600)]:
    o, h = result(p, S1)
    print(f"assets {p:+.0%}, rate {S0}->{S1} ({S1 / S0 - 1:+.2%}): unhedged {o:+.2%}, hedged {h:+.2%}")
```

Output

```text
forward 1,429.19 won, hedging cost -1.44% (rate gap -1.5 points)
assets +10%, rate 1450->1450 (+0.00%): unhedged +10.00%, hedged +8.56%
assets +10%, rate 1450->1550 (+6.90%): unhedged +17.59%, hedged +9.25%
assets +10%, rate 1450->1350 (-6.90%): unhedged +2.41%, hedged +7.87%
assets -20%, rate 1450->1600 (+10.34%): unhedged -11.72%, hedged -23.50%
```

## Why it works

1. Value in won = value in dollars × the exchange rate. So 1 + won return = (1 + price return) × (1 + FX return). Multiply it out and you get the price part + the currency part + the two multiplied together (the cross term).
2. A hedge fixes the future rate today, swapping the second bracket for "forward rate ÷ today's rate". Where the currency move used to be, the gap between the forward and spot rates goes in.
3. Under interest rate parity that gap is "(1 + won rate) ÷ (1 + dollar rate)". When the dollar rate is higher it's below 1, a **cost**; when the won rate is higher it's above 1, a **premium**.
4. A hedge contract is a fixed dollar amount. When the assets grow or shrink, the difference is exposed to the exchange rate again. That's why real funds reset their hedge ratio every month.

::: why
Hedging takes out "the currency part" and puts "the rate gap" in its place. So a hedged fund's won return is roughly "price return + (won rate − dollar rate)".
:::

## What this assumes

::: assume
"Hedging cost = the rate gap" is an approximation that assumes covered interest rate parity (CIP) holds. Real costs add forward trading spreads, the cost of rolling contracts over, and hedge-ratio errors. And interest parity has been systematically off even for major currencies since 2008 (Du, Tepper and Verdelhan 2018).
:::

**What did the won do in real crises?** Take two falling markets in monthly averages from the Bank of Korea's statistics system (ECOS). The share index is the US index from Organisation for Economic Co-operation and Development (OECD) source data (2015 = 100).

| Period | US share index | Won-dollar monthly average | Converted to won |
|---|---|---|---|
| Dec 2007 → Dec 2008 | 91.9 → 51.7 (−43.7%) | 930.24 → 1,373.84 won (+47.7%) | about −16.9% |
| Dec 2021 → Dec 2022 | −9.0% | +9.5% | about −0.3% |

Both times, currency exposure made up much of the share loss. But these are monthly-average price indices, so they leave out dividends and daily highs and lows.

**Research points the same way.** Campbell, Serfaty-de Medeiros and Viceira (2010) reported, from the view of investors in several countries, that some currencies, the US dollar among them, tend to move against world share prices. So investors trying to cut risk were better off holding those currencies unhedged.

**There are other explanations and limits.** If a crisis starts in the US, the dollar could weaken instead. The two cases above are a small sample. And over long periods, the price-level gap between the won and the dollar (purchasing power parity) can steer the exchange rate. "Unhedged is always insurance" is not a guaranteed rule.

## Where it breaks

- **If the rate gap flips**, the won rate goes above the dollar rate and hedging pays a premium instead. The hedging cost isn't fixed; it changes with both countries' rates.
- **Hedging in a crash**: as in the fifth frame, when the assets shrink a lot, the hedge becomes bigger than the assets (an over-hedge). Until the manager resets the ratio, losses can grow.
- **Direct investing, not a won-listed fund**: buying foreign shares directly with dollars is always unhedged. The rate and the exchange spread when you convert back to won go into the result.
- **Very short periods**: over days or weeks, trading costs and small currency wiggles outweigh the hedging cost.
- **Taxes and fees**: even for the same index, the fund's structure (listed in Korea or not, how it hedges) changes taxes and fees, and so the result. Compare using the prospectus.

## Compared with

:::: compare
::: col
**Unhedged**

- Won return = shares and currency multiplied
- No hedging cost
- Cushions you if the dollar strengthens in a crisis
- Loses while the won is strengthening
:::
::: col
**Hedged**

- Won return ≈ shares + (won rate − dollar rate)
- A cost or premium equal to the rate gap
- The currency cushion is gone
- The hedge drifts when the assets move sharply
:::
::::

The forward points from the interest rate parity page show up here as a cost taken out of the return each year. In this example it's −20.81 won, or −1.44%.

::: fold
**If you know JavaScript**

Unhedged is like reading a variable at the end; hedged is like reading a value you fixed with `const` at the start.

```javascript
const usd0 = 10000;                              // principal in dollars
const F = 1450 * 1.03 / 1.045;                   // forward rate fixed today
const usd1 = usd0 * 1.10;                        // assets +10% a year later
const later = 1350;                              // next year's rate, read when it comes
const unhedged = usd1 * later;                   // everything at the closing rate
const hedged = usd0 * F + (usd1 - usd0) * later; // principal at the fixed value
console.log(Math.round(unhedged), Math.round(hedged));
```

Output

```text
14850000 15641866
```

The fixed value was set today, so how far it sits below spot (1,450 won) is exactly the cost.
:::

## Check yourself

::: check
The dollar assets rise 5% and the rate goes from 1,400 to 1,330 (−5%). Is the unhedged won return 0%?

No. 1.05 × 0.95 − 1 = −0.25%. The two returns multiply rather than add, so a cross term of −0.25% is left.
:::

::: check
With a 5% dollar rate and a 2% won rate, roughly what is the one-year hedging cost? What if the won rate rises to 4%?

1.02 ÷ 1.05 − 1 ≈ −2.86% (a cost). With a 4% won rate, 1.04 ÷ 1.05 − 1 ≈ −0.95%, so the cost shrinks.
:::

::: check
On the crisis path, explain with the words "over-hedge" why the hedged fund loses more than the unhedged one.

The hedge contract is fixed at $10,000, but the assets shrank to $8,000. The $2,000 difference is left in a "sold dollars" position, a bet on the dollar falling, so when the dollar rose it lost that much.
:::

::: check
Rebuild it without looking: write a function that takes the price return and next year's rate and returns the unhedged and hedged won returns. Assume the hedge converts only the original dollars at the forward rate.

Unhedged is `(1 + p) * S1 / S0 - 1` and hedged is `(usd0 * F + usd0 * p * S1) / won0 - 1`, with the forward rate `S0 * (1 + i_krw) / (1 + i_usd)`.
:::
