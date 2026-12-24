---
{
  "title": "Interest rate gaps and capital flows",
  "summary": "When money crowds into the higher-rate currency, today's exchange rate moves. Here is that model, step by step, and where it fails."
}
---
## Why bother?

If a US dollar deposit pays more interest than a Korean won deposit, why not just convert and leave the money in dollars?

The news often says "when US rates go up, the won gets weaker." If you don't know why, or when that fails, a single rate announcement can lead you to change money at the wrong time.

Here's the key. The won return on a foreign deposit is **the interest multiplied by the change in the exchange rate**. Move money for the rate gap alone and you can lose it all on the exchange rate. This page follows the chain "rate gap → money moves → today's exchange rate" one step at a time, then checks how well that chain fits real data.

## Names first

- **Interest rate differential (rate gap)**: the difference in interest you earn by leaving money in two currencies for the same period. Here we write it as "US rate − Korean rate".
- **Percentage point**: the unit for the difference between two percentages. The gap between 4.5% and 3.0% is 1.5 percentage points.
- **Capital flows**: money crossing borders to buy deposits, bonds or shares. Money coming in is an inflow; money going out is an outflow.
- **Spot rate**: the rate for converting right now. On this page we call it "today's rate".
- **Expected future spot rate**: the market's average guess at next year's rate. Nobody knows it for sure.
- **Uncovered interest rate parity (UIP)**: a model that says "a higher-rate currency is expected to weaken by just enough that every currency offers the same expected return". It's "uncovered" because the exchange-rate risk isn't covered by a contract.
- **Carry trade**: borrowing or selling a low-rate currency to hold assets in a high-rate one. The name comes from "carrying" the rate gap.

Picture **a bank in the next town that pays more interest**. People head over there. But to get in you need to buy a ticket (dollars), and the longer the queue, the dearer the ticket (the exchange rate). Once the ticket is expensive enough, the extra interest leaves nothing over, and the queue stops growing.

## Where we start

All numbers are made-up examples, not real rates or quotes.

| Item | Value |
|---|---|
| My money | 14,500,000 won |
| Today's rate | 1,450 won (price of $1 in won) |
| Korean one-year deposit rate | 3.0% |
| US one-year deposit rate | 4.5% |
| Rate gap (US − Korea) | +1.5 points |

There are two roads. **Road A** leaves the won in a won deposit for a year. **Road B** converts to dollars today, leaves them in a dollar deposit for a year, then converts back to won.

## Step by step

One rule. **Road B's result in won = (won ÷ today's rate) × (1 + dollar rate) × the rate a year from now.** The interest and the exchange-rate change multiply; they don't add.

::: sketch
```json
{"caption": "Money crowds into the higher-rate currency, today's rate rises, and the flow stops when no gain is left", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Start", "add": [{"id": "tag", "type": "box", "x": 170, "y": 18, "w": 300, "h": 52, "size": 24, "label": "today $1 = 1,450 won", "tone": "ink"}, {"id": "boxA", "type": "box", "x": 24, "y": 96, "w": 240, "h": 60, "label": "A: won deposit 3.0%", "size": 22}, {"id": "boxB", "type": "box", "x": 376, "y": 96, "w": 240, "h": 60, "label": "B: dollar deposit 4.5%", "size": 22, "tone": "blue"}, {"id": "a1", "type": "text", "x": 34, "y": 188, "label": "now 14,500,000 won", "size": 20}, {"id": "b1", "type": "text", "x": 386, "y": 188, "label": "not converted yet", "size": 20, "tone": "mute"}, {"id": "n1", "type": "text", "x": 24, "y": 350, "size": 20, "tone": "blue", "label": "rate gap (US − Korea) = +1.5 points"}], "note": "There are two roads. **A** keeps won in a won deposit for a year. **B** converts to dollars today, leaves them in a dollar deposit for a year, then converts back to won. B's rate is 1.5 points higher.", "guess": {"ask": "If the rate is still 1,450 in a year, which road earns more?", "choices": ["A", "B", "the same"], "answer": ["B"]}}, {"title": "A year on, rate unchanged", "add": [{"id": "a2", "type": "text", "x": 34, "y": 224, "label": "in a year 14,935,000 won", "size": 20, "tone": "red"}, {"id": "b1", "type": "text", "x": 386, "y": 188, "label": "now $10,000", "size": 20}, {"id": "b2", "type": "text", "x": 386, "y": 224, "label": "in a year $10,450", "size": 20, "tone": "red"}, {"id": "b3", "type": "text", "x": 386, "y": 260, "label": "sold back at 1,450", "size": 20, "tone": "red"}, {"id": "b4", "type": "text", "x": 386, "y": 296, "label": "= 15,152,500 won", "size": 20, "tone": "red"}, {"id": "n1", "type": "text", "x": 24, "y": 350, "size": 20, "tone": "red", "label": "B earns 217,500 won more than A"}], "note": "A gives 14,500,000 × 1.03 = **14,935,000 won**. B's $10,000 grows to $10,450, which sells back at 1,450 for **15,152,500 won**. If the rate stays put, B earns ==217,500 won== more.", "guess": {"ask": "At what rate a year from now do B and A come out the same?", "choices": ["1,400", "1,429.19", "1,450"], "answer": ["1,429.19"]}}, {"title": "Break-even rate", "add": [{"id": "a2", "type": "text", "x": 34, "y": 224, "label": "in a year 14,935,000 won", "size": 20}, {"id": "b2", "type": "text", "x": 386, "y": 224, "label": "in a year $10,450", "size": 20}, {"id": "b3", "type": "text", "x": 386, "y": 260, "label": "sold back at 1,429.19", "size": 20, "tone": "red"}, {"id": "b4", "type": "text", "x": 386, "y": 296, "label": "= 14,935,000 won", "size": 20, "tone": "red"}, {"id": "n1", "type": "text", "x": 24, "y": 350, "size": 20, "tone": "red", "label": "break-even 1,429.19 (−1.44% from now)"}, {"id": "n2", "type": "text", "x": 24, "y": 388, "size": 20, "tone": "mute", "label": "at 1,400, B loses 305,000 won vs A"}], "note": "At 1,450 × 1.03 ÷ 1.045 = **1,429.19**, the two roads come out exactly the same. If the won gets just ==1.44%== stronger, the 1.5-point rate gap is gone. The interest is certain; next year's rate is not.", "guess": {"ask": "If everyone believes 'still 1,450 next year', what happens today?", "choices": ["people buy won", "people buy dollars", "nothing"], "answer": ["people buy dollars"]}}, {"title": "Money crowds into B", "remove": ["b4"], "add": [{"id": "tag", "type": "box", "x": 170, "y": 18, "w": 300, "h": 52, "size": 24, "label": "today $1 = 1,460 won", "tone": "red"}, {"id": "boxB", "type": "box", "x": 376, "y": 96, "w": 240, "h": 60, "label": "B: dollar deposit 4.5%", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "flow", "type": "arrow", "x": 270, "y": 126, "x2": 370, "y2": 126, "size": 18, "label": "won → $", "tone": "red"}, {"id": "b1", "type": "text", "x": 386, "y": 188, "label": "buy at 1,460 today", "size": 20}, {"id": "b2", "type": "text", "x": 386, "y": 224, "label": "expect to sell at 1,450", "size": 20}, {"id": "b3", "type": "text", "x": 386, "y": 260, "label": "expected return 3.78%", "size": 20, "tone": "red"}, {"id": "n1", "type": "text", "x": 24, "y": 350, "size": 20, "label": "B's expected return 4.50% → 3.78%"}, {"id": "n2", "type": "text", "x": 24, "y": 388, "size": 20, "tone": "mute", "label": "the dearer the dollar, the less gain is left"}], "note": "Lots of people sell won and buy dollars **today**. The rush of orders lifts today's rate to **1,460**. If they still expect to sell at 1,450 in a year, B's expected return falls from 4.50% to ==3.78%==.", "guess": {"ask": "At what rate today does B's expected return equal A's 3.0%?", "choices": ["1,460", "1,471.12", "1,500"], "answer": ["1,471.12"]}}, {"title": "The flow stops", "add": [{"id": "tag", "type": "box", "x": 170, "y": 18, "w": 300, "h": 52, "size": 24, "label": "today $1 = 1,471.12 won", "tone": "red"}, {"id": "flow", "type": "arrow", "x": 270, "y": 126, "x2": 370, "y2": 126, "size": 18, "label": "stops", "tone": "gray"}, {"id": "b1", "type": "text", "x": 386, "y": 188, "label": "buy at 1,471.12 today", "size": 20}, {"id": "b3", "type": "text", "x": 386, "y": 260, "label": "expected return 3.00%", "size": 20, "tone": "red"}, {"id": "n1", "type": "text", "x": 24, "y": 350, "size": 20, "tone": "blue", "label": "A = B = 3.00%: no reason to move"}, {"id": "n2", "type": "text", "x": 24, "y": 388, "size": 20, "tone": "mute", "label": "dollar: +1.46% today, then −1.44% expected"}], "note": "When today's rate reaches 1,450 × 1.045 ÷ 1.03 = **1,471.12**, both roads expect 3.0%. There's no reason left to move, so the flow stops. This is the balance that uncovered interest rate parity (UIP) describes: the higher-rate dollar gets stronger right away (+1.46%), then is expected to weaken by 1.44%."}]}
```
:::

The box at the top is today's rate; road A is on the left and road B on the right. Red marks the values that changed in this step. From the fourth frame on, people crowd into road B and today's rate moves. There we assume "the expected rate a year from now stays at 1,450".

Let's check the arithmetic in code.

```python
won0 = 14_500_000          # starting won
s0 = 1450                  # today's rate (price of $1 in won)
i_kr, i_us = 0.030, 0.045  # one-year rates (made-up examples, not real rates)

a = won0 * (1 + i_kr)                    # road A: won deposit
usd0 = won0 / s0                         # road B: converted to dollars
usd1 = usd0 * (1 + i_us)                 # road B: dollar deposit after a year
be = s0 * (1 + i_kr) / (1 + i_us)        # future rate where the two roads match
print(f"A won deposit after a year: {a:,.0f} won")
print(f"B converted: ${usd0:,.2f} -> after a year ${usd1:,.2f}")
print(f"break-even rate in a year: {be:,.2f} ({be / s0 - 1:+.2%} from now)")
for s1 in (1450, be, 1400, 1500):
    b = usd1 * s1
    print(f"rate in a year {s1:>8,.2f}: B {b:,.0f} won, return {b / won0 - 1:+.2%}, vs A {b - a:+,.0f} won")

# What if everyone piles into B and today's rate rises? (expected future rate held at 1,450)
for s_now in (1450, 1460, 1470):
    exp_ret = (1 + i_us) * 1450 / s_now - 1
    print(f"buy dollars today at {s_now:,}: expected return {exp_ret:+.2%}")
s_eq = 1450 * (1 + i_us) / (1 + i_kr)
print(f"today's rate where expected returns match: {s_eq:,.2f} ({s_eq / s0 - 1:+.2%} from the start)")
```

Output

```text
A won deposit after a year: 14,935,000 won
B converted: $10,000.00 -> after a year $10,450.00
break-even rate in a year: 1,429.19 (-1.44% from now)
rate in a year 1,450.00: B 15,152,500 won, return +4.50%, vs A +217,500 won
rate in a year 1,429.19: B 14,935,000 won, return +3.00%, vs A +0 won
rate in a year 1,400.00: B 14,630,000 won, return +0.90%, vs A -305,000 won
rate in a year 1,500.00: B 15,675,000 won, return +8.10%, vs A +740,000 won
buy dollars today at 1,450: expected return +4.50%
buy dollars today at 1,460: expected return +3.78%
buy dollars today at 1,470: expected return +3.08%
today's rate where expected returns match: 1,471.12 (+1.46% from the start)
```

If the rate is 1,500 a year from now, road B makes +8.10%; at 1,400, just +0.90%. The 1.5-point rate gap is certain, but the exchange-rate part swings far more than that, both ways.

## Why it works

1. The won return on a foreign deposit is (1 + foreign rate) × (rate in a year ÷ today's rate) − 1. Interest and the exchange-rate change **multiply**.
2. So the rate gap is a clean gain only if the exchange rate stays put.
3. When many investors run the same sum, orders pile up to buy the higher-rate currency today. Its price today goes up.
4. The higher today's price, the less expected gain is left. UIP's balance says the flow stops where the remaining gain hits zero.
5. This chain is the skeleton of the headline "US rate hike → stronger dollar → higher won-dollar rate". Two assumptions hide inside it: "the expected future rate doesn't move" and "nobody minds exchange-rate risk".

::: why
The currency whose rate went up gets stronger **all at once, today**, and is then **expected to weaken a little at a time** by the rate gap. Today's price eats the future interest gain in advance.
:::

## What this assumes

::: assume
UIP stands on three assumptions: investors don't mind exchange-rate risk (they are risk-neutral), their expectations are rational, and money crosses borders freely.
:::

**Over short periods, data often goes against UIP.** Fama (1984) tested "a higher-rate currency weakens by the rate gap" on monthly data for major currencies. On average he found the opposite: higher-rate currencies tended to get **stronger**. This is called the forward premium puzzle. It's why carry trades make money on average.

**The price is crashes.** Brunnermeier, Nagel and Pedersen (2009) showed that carry-trade returns are skewed to the left: small, steady gains most of the time, then high-rate currencies collapsing together when investors turn risk-averse. A leading explanation is that the average gain is pay for carrying that crash risk (a risk premium).

**What about Korea in 2022?** The Bank of Korea's base rate went from 1.00% in December 2021 to 3.25% in November 2022 (the Bank of Korea's statistics system, ECOS). The US Federal Reserve (Fed) raised its target range seven times from March 2022, to 4.25–4.50% in December. From late July, the top of the US range was above Korea's rate. The won-dollar 3:30 p.m. close rose 20.8%, from 1,191.8 won on 2022-01-03 to 1,439.9 won on 09-28. So far, that's the direction the model predicts. But on December 29, with the gap even wider, it was 1,264.5 won, 12.2% below the late-September level. The **level** of the rate gap alone doesn't explain that.

**There are other explanations.** One says markets move more when **expectations about the future path of rates change** than on a gap that's already known. Another says that when fear rises, money runs to the dollar whatever the rates (see the risk-off and safe-haven dollar page). A third points to dollar supply and demand from trade payments moving at the same time. None of them is always right.

**Current values (as of 2026-12-21)**: In ECOS, the Bank of Korea base rate is 3.25% as of 2026-12-19. The Fed's target range is 4.00–4.25% after the 2026-12-09 decision (effective 12-10). The US side is 0.75 to 1.0 points higher. Rates change, so read this line together with its date.

## Where it breaks

- **Cover the exchange-rate risk and the rate-gap gain disappears too.** Fix next year's rate with a forward contract and that price lands near the break-even rate, so there's no free gain (see the interest rate parity page).
- **With capital controls**, money can't move freely, so what happens in the fourth frame doesn't happen. The rate gap can be large while the exchange rate stays still.
- **When inflation differs**, a high nominal rate can still give a low real return, if that country's prices rise faster. That's a common reason high-rate emerging-market currencies weaken over the long run.
- **In a crisis**, risk aversion rises and high-rate currencies get sold instead. Carry trades being unwound all at once make the drop worse.
- **Taxes and fees** matter too. The currency-exchange spread (the round-trip cost) and interest income tax can eat much of a 1.5-point gain.

## Compared with

:::: compare
::: col
**The world the model (UIP) draws**

- Rate hike → that currency gets stronger **once, today**
- Then it's expected to weaken slowly by the rate gap
- The carry trade's expected gain is zero
:::
::: col
**The world data often shows**

- A higher-rate currency sometimes keeps getting **stronger** for a while
- Carry trades pay on average
- But they crash together in a crisis
:::
::::

If you've seen "the price settles where buyers and sellers meet" on the supply and demand page, this page adds the rate gap as a reason to buy dollars. A wider gap pushes the dollar demand curve to the right, and the meeting price (the exchange rate) goes up.

::: fold
**If you know JavaScript**

UIP is like assuming every market participant runs one function like the one below, gets the same answer, and places orders on it immediately.

```javascript
// The future rate where both roads match: same inputs, same answer for everyone
const breakEven = (s0, iHome, iForeign) => s0 * (1 + iHome) / (1 + iForeign);
console.log(breakEven(1450, 0.03, 0.045).toFixed(2));
console.log(breakEven(1450, 0.03, 0.03).toFixed(2));
```

Output

```text
1429.19
1450.00
```

The function may be the same, but real participants feed it different inputs. Their expected rates differ, so do the losses they can bear, and their orders arrive at different times. As the second line shows, when the two rates are equal the break-even rate is just today's rate.
:::

## Check yourself

::: check
The Korean rate is 2%, the US rate 5%, and today's rate 1,400 won. Below what rate a year from now (a stronger won) does the dollar deposit lose to the won deposit?

1,400 × 1.02 ÷ 1.05 = 1,360 won. If the rate a year from now is below 1,360, the dollar deposit loses.
:::

::: check
Explain "when the US raises rates, the dollar gets stronger" in the order of the picture's steps. Which steps are assumptions?

Wider rate gap → higher expected return on dollar assets → selling won and buying dollars → today's rate rises → it stops when the remaining expected gain is zero. "The expected rate a year from now doesn't change" and "investors don't mind exchange-rate risk" are the assumptions.
:::

::: check
In one sentence, how does Fama's (1984) result differ from UIP?

UIP predicts a higher-rate currency weakens by the rate gap, but the data showed such currencies tended, on average, to get stronger instead.
:::

::: check
Rebuild it without looking: write a function that takes two rates and today's exchange rate and returns the break-even rate a year from now. What happens when the rate gap is zero?

`def be(s0, i_home, i_foreign): return s0 * (1 + i_home) / (1 + i_foreign)`. With equal rates, the break-even rate equals today's rate: the exchange rate has to stay put for the two roads to match.
:::
