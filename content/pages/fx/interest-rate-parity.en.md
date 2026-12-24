---
{
  "title": "Interest rate parity (covered and uncovered)",
  "summary": "The interest-rate gap between two currencies sets the forward rate. When prices drift from it, arbitrage closes the gap."
}
---
## Why bother?

An exporter walks into a bank and says: "I'll receive one million dollars a year from now. I want to fix today the rate at which I'll turn it into won." The bank sets that future rate for them. That's a forward contract.

But the bank doesn't know next year's exchange rate either. So how does it set the price?

The answer: **it doesn't forecast anything**. Today's exchange rate and the two countries' interest rates are enough to work the price out. That rule is interest rate parity. Once you have it, questions like "why is the cost of currency hedging close to the rate gap?" and "why does the won-dollar forward trade below spot?" answer themselves.

## Names first

- **Spot rate**: the rate for converting right now.
- **Forward contract**: a promise made today to swap currencies on a set date at a set rate. It's agreed directly with a bank rather than on an exchange (over-the-counter). The agreed rate is the **forward rate**.
- **Forward points**: the forward rate minus the spot rate, also called swap points. For won-dollar they're written in won. A negative number means the dollar forward is cheaper than spot.
- **Arbitrage**: a trade that makes money from a price gap alone, with no money of your own and no risk.
- **Covered interest rate parity (CIP)**: the condition that, once a forward covers the exchange-rate risk, leaving money in either currency must give the same result. As a formula: "forward rate = spot rate × (1 + won rate) ÷ (1 + dollar rate)".
- **Uncovered interest rate parity (UIP)**: the model you get by putting **the expected exchange rate a year from now** where the forward rate sits in that formula. It's an expectation, not a contract, so nothing guarantees it holds.
- **Cross-currency basis**: how far real market prices sit from the CIP formula, written as an interest rate.

Think of **two shops selling the same thing**. If one is cheaper, people buy there and sell at the other, until the prices match. Here the "thing" is money a year from now, and the two shops are the two roads for growing it.

## Where we start

The numbers are made-up examples (not real quotes or rates). The period is one year.

| Item | Value |
|---|---|
| Spot rate | 1,450 won (price of $1 in won) |
| One-year won rate | 3.0% (assume borrowing and lending rates are equal) |
| One-year dollar rate | 4.5% (same assumption) |
| One-year forward rate seen in the market | 1,440 won |

One question: is 1,440 the "right" price?

## Step by step

One rule. **Two roads whose prices are all fixed today must end in the same place.** If they don't, there's free money, and the trades chasing it wipe the gap out.

::: sketch
```json
{"caption": "Two roads from $1 (a dollar deposit, or a trip through won and back by forward) meet at the forward rate", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Start", "add": [{"id": "hdr", "type": "text", "x": 24, "y": 28, "label": "spot $1 = 1,450 won · won 3.0% · dollar 4.5%", "size": 18, "tone": "mute"}, {"id": "tl", "type": "box", "x": 40, "y": 70, "w": 150, "h": 60, "label": "$1 today", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "tr", "type": "box", "x": 450, "y": 70, "w": 150, "h": 60, "label": "in a year ?", "size": 22, "tone": "mute"}], "note": "A bank has to fix today **the price at which it will buy an exporter's dollars in a year (the forward rate)**. There are two ways to grow $1 for a year. Road A stays in dollars; road B goes through won and comes back.", "guess": {"ask": "Road A: $1 in a 4.5% dollar deposit for a year gives?", "choices": ["$1.03", "$1.045", "$1.075"], "answer": ["$1.045"]}}, {"title": "Road A: dollar deposit", "add": [{"id": "tr", "type": "box", "x": 450, "y": 70, "w": 150, "h": 60, "label": "$1.045", "size": 22, "tone": "red"}, {"id": "aA", "type": "arrow", "x": 194, "y": 100, "x2": 446, "y2": 100, "label": "road A: dollar deposit 4.5%", "size": 19, "tone": "red"}], "note": "Road A is simple: $1 × 1.045 = **$1.045**. Everything is fixed today, so there's no risk.", "guess": {"ask": "Road B's first step: what does $1 convert to at spot today?", "choices": ["1,429.19 won", "1,450 won", "1,493.5 won"], "answer": ["1,450 won"]}}, {"title": "Road B ① into won", "add": [{"id": "tr", "type": "box", "x": 450, "y": 70, "w": 150, "h": 60, "label": "$1.045", "size": 22}, {"id": "aA", "type": "arrow", "x": 194, "y": 100, "x2": 446, "y2": 100, "label": "road A: dollar deposit 4.5%", "size": 19}, {"id": "bl", "type": "box", "x": 40, "y": 270, "w": 150, "h": 60, "label": "1,450 won", "size": 22, "tone": "red"}, {"id": "aB1", "type": "arrow", "x": 115, "y": 134, "x2": 115, "y2": 266, "tone": "red"}, {"id": "t1", "type": "text", "x": 128, "y": 200, "label": "① convert at spot", "size": 19, "tone": "red"}], "note": "Road B's first step: convert $1 at today's spot rate and you get **1,450 won**.", "guess": {"ask": "1,450 won in a 3.0% won deposit for a year gives?", "choices": ["1,450 won", "1,493.5 won", "1,515.25 won"], "answer": ["1,493.5 won"]}}, {"title": "Road B ② won deposit", "add": [{"id": "bl", "type": "box", "x": 40, "y": 270, "w": 150, "h": 60, "label": "1,450 won", "size": 22}, {"id": "aB1", "type": "arrow", "x": 115, "y": 134, "x2": 115, "y2": 266}, {"id": "t1", "type": "text", "x": 128, "y": 200, "label": "① convert at spot", "size": 19}, {"id": "br", "type": "box", "x": 450, "y": 270, "w": 150, "h": 60, "label": "1,493.5 won", "size": 22, "tone": "red"}, {"id": "aB2", "type": "arrow", "x": 194, "y": 300, "x2": 446, "y2": 300, "label": "② won deposit 3.0%", "size": 19, "tone": "red"}], "note": "1,450 won × 1.03 = **1,493.5 won**. Now this won has to come back to dollars in a year. Fix that price today with a forward contract and road B carries no risk either.", "guess": {"ask": "For 1,493.5 won to become $1.045, the forward rate must be?", "choices": ["1,429.19", "1,450", "1,471.12"], "answer": ["1,429.19"]}}, {"title": "Road B ③ forward", "add": [{"id": "tr", "type": "box", "x": 450, "y": 70, "w": 150, "h": 60, "label": "$1.045", "size": 22, "tone": "blue", "fill": "hachure"}, {"id": "br", "type": "box", "x": 450, "y": 270, "w": 150, "h": 60, "label": "1,493.5 won", "size": 22}, {"id": "aB2", "type": "arrow", "x": 194, "y": 300, "x2": 446, "y2": 300, "label": "② won deposit 3.0%", "size": 19}, {"id": "aB3", "type": "arrow", "x": 525, "y": 266, "x2": 525, "y2": 134, "tone": "blue"}, {"id": "t3", "type": "text", "x": 330, "y": 200, "label": "③ forward 1,429.19", "size": 19, "tone": "blue"}, {"id": "f1", "type": "text", "x": 24, "y": 364, "label": "to match: 1,493.5 ÷ 1.045 = 1,429.19", "size": 20, "tone": "red"}, {"id": "f2", "type": "text", "x": 24, "y": 398, "label": "forward points −20.81 won (−1.44%)", "size": 19}], "note": "On both roads, every price is set today. Same risk, so they must end in the same place: 1,493.5 ÷ 1.045 = **1,429.19**. That's 20.81 won (1.44%) below spot. The gap is the ==forward points==.", "guess": {"ask": "If the market forward is 1,440, road B ends with?", "choices": ["less than $1.045", "exactly $1.045", "more than $1.045"], "answer": ["less than $1.045"]}}, {"title": "If the market says 1,440", "add": [{"id": "aB3", "type": "arrow", "x": 525, "y": 266, "x2": 525, "y2": 134, "tone": "red"}, {"id": "t3", "type": "text", "x": 330, "y": 200, "label": "③ forward 1,440", "size": 19, "tone": "red"}, {"id": "f1", "type": "text", "x": 24, "y": 364, "label": "road B ends $1.0372 < road A $1.045", "size": 20, "tone": "red"}, {"id": "f2", "type": "text", "x": 24, "y": 398, "label": "borrow won, take road A: +113,000 won per 14.5M", "size": 19}], "note": "If the market forward is 1,440, road B ends with 1,493.5 ÷ 1,440 = **$1.0372**, less than road A. So a bank borrows won at 3%, converts to dollars, deposits them, and agrees to sell the dollars at 1,440 in a year. Borrowing 14,500,000 won leaves ==113,000 won== with no risk.", "guess": {"ask": "If everyone does this trade, the forward rate will?", "choices": ["rise", "stay", "fall"], "answer": ["fall"]}}, {"title": "Back to 1,429.19", "add": [{"id": "aB3", "type": "arrow", "x": 525, "y": 266, "x2": 525, "y2": 134, "tone": "blue"}, {"id": "t3", "type": "text", "x": 330, "y": 200, "label": "③ forward 1,429.19", "size": 19, "tone": "blue"}, {"id": "f1", "type": "text", "x": 24, "y": 364, "label": "forward 1,429.19: arbitrage profit 0", "size": 20, "tone": "blue"}, {"id": "f2", "type": "text", "x": 24, "y": 398, "label": "a gap either way gets pulled back here", "size": 19}], "note": "Orders to sell dollars forward pile up and the forward rate falls. At **1,429.19** the profit is zero, so it stops. If it were too low, like 1,420, the reverse trade would push it back up. A gap in either direction gets pulled back to the same value."}]}
```
:::

Top left is the start ($1) and top right is where we are a year later. The straight top line is road A (stay in dollars); the U-shaped road that dips down and comes back up is road B (through won, back by forward). Red marks what changed in this step, and blue is the value where the two roads meet.

Let's check the same sums in code, and also see what arbitrage leaves when the market forward is off.

```python
S = 1450                    # spot rate (price of $1 in won)
i_krw, i_usd = 0.030, 0.045 # one-year rates (made-up examples)

# Two roads for $1
road_a = 1 * (1 + i_usd)                 # road A: dollar deposit for a year
won_end = 1 * S * (1 + i_krw)            # road B: into won at spot, won deposit for a year
F_star = won_end / road_a                # forward rate that brings road B back level with road A
print(f"road A ends ${road_a:.3f}, road B ends {won_end:,.1f} won")
print(f"parity forward {F_star:,.2f} won, forward points {F_star - S:+.2f} won ({F_star / S - 1:+.2%})")
for F in (1440, F_star, 1420):
    print(f"market forward {F:,.2f}: road B ends ${won_end / F:.4f}")

def arb_borrow_krw(F, won=14_500_000):
    """Borrow won, convert to dollars, dollar deposit + sell dollars forward to get won back"""
    usd = won / S * (1 + i_usd)          # dollars due in a year
    back = usd * F                       # won locked in by the forward
    owe = won * (1 + i_krw)              # won to repay
    return back - owe

def arb_borrow_usd(F, usd=10_000):
    """Borrow dollars, convert to won, won deposit + buy dollars forward to get dollars back"""
    won = usd * S * (1 + i_krw)          # won due in a year
    usd_back = won / F                   # dollars bought at the forward price fixed today
    owe = usd * (1 + i_usd)              # dollars to repay
    return (usd_back - owe) * F          # leftover dollars, in won

for F in (1440, F_star, 1420):
    print(f"market forward {F:,.2f}: borrow-won road {arb_borrow_krw(F):+,.0f} won, borrow-dollar road {arb_borrow_usd(F):+,.0f} won")
```

Output

```text
road A ends $1.045, road B ends 1,493.5 won
parity forward 1,429.19 won, forward points -20.81 won (-1.44%)
market forward 1,440.00: road B ends $1.0372
market forward 1,429.19: road B ends $1.0450
market forward 1,420.00: road B ends $1.0518
market forward 1,440.00: borrow-won road +113,000 won, borrow-dollar road -113,000 won
market forward 1,429.19: borrow-won road +0 won, borrow-dollar road +0 won
market forward 1,420.00: borrow-won road -96,000 won, borrow-dollar road +96,000 won
```

When the market forward is too high at 1,440, borrowing won leaves 113,000 won. When it's too low at 1,420, borrowing dollars leaves 96,000 won instead. Either way the profit is zero at 1,429.19.

## Why it works

1. There are two roads from $1 to dollars a year later: leave it in dollars, or convert to won, deposit, and come back by forward.
2. Both have every price fixed today, so neither carries risk. If two equally risk-free roads end in different places, an arbitrage appears: borrow on the cheap road, deposit on the dear one.
3. All four arbitrage moves push prices toward closing the gap. When the market forward is too high, they are: borrowing won (won rate up), buying dollars at spot (spot rate up), depositing dollars (dollar rate down) and selling dollars forward (forward rate down).
4. Arbitrage uses no money of your own, so we assume it has no size limit. It keeps going until the gap is zero.
5. Set the two ends equal and solve, and you get "forward rate = spot × (1 + won rate) ÷ (1 + dollar rate)". So the forward rate is **a calculation, not a forecast**. What the market thinks about next year's rate isn't in this formula at all. That belongs to UIP.

::: why
CIP is an arbitrage argument: "same risk, same price". UIP is a behavioral assumption: "investors don't care about risk". The first is enforced by contracts; nothing enforces the second.
:::

## What this assumes

::: assume
CIP assumes four things: (1) borrowing and lending rates are equal, (2) the other side of the trade can't go bust, (3) money crosses borders freely, and (4) banks can grow the balance sheet (capital) they use for arbitrage without limit.
:::

**Major currencies before 2008**: between major advanced-economy currencies, CIP was seen as holding within transaction costs.

**After 2008 it stopped holding.** Du, Tepper and Verdelhan (2018) showed that after the global financial crisis, CIP stayed broken, persistently and systematically, across the ten major (G10) currencies, even after the crisis had passed. They also reported the gaps widening at quarter ends. Their explanation: using bank balance sheets got more expensive after regulation tightened, and investment and funding demand piled up on one side for particular currencies.

**The Bank for International Settlements (BIS) tells a similar story.** Borio and co-authors (2016, BIS Quarterly Review) measured these gaps as the cross-currency basis and explained that the basis widens when demand to hedge into dollars is large and the banks that would arbitrage it have tight balance sheets. That's assumption (4) failing.

**Another explanation is credit risk.** When banks stop trusting each other, as in 2008, assumption (2) fails, and the two roads are no longer "the same risk".

**UIP breaks far more.** Fama (1984) tested how well forward discounts and premiums predict later spot-rate changes, and got the opposite sign from what UIP says. The key contrast: CIP is tied down by contracts and mostly holds; UIP leans on expectations and often fails.

**Something to keep in mind for the won**: the won has a separate offshore market where forwards settle the difference in dollars with no won delivered, the non-deliverable forward (NDF) market, and foreigners face limits on won transactions. The weaker assumption (3), the more room for the formula and real prices to stay apart. How big the gap between actual won-dollar swap points and the rate gap is has to be checked separately in Bank of Korea statistics.

## Where it breaks

- **For periods shorter than a year**, scale the rates to the period: for three months, roughly "1 + rate × 3/12". Real markets count days differently by currency (short-term dollar rates usually count a year as 360 days, the won as 365), so the decimals change. In the code below, the same three months come out at 1,444.62 and 1,444.48.
- **If borrowing costs more than lending pays**, arbitrage doesn't work. Individuals pay much higher borrowing rates, so they can't do it. The 113,000 won above is only possible at rates banks charge each other.
- **Credit risk**: if the other side might not keep its promise in a year, it isn't "risk-free".
- **"The forward is cheap, so the won will get stronger" is a misreading.** Forward points are just the rate gap rewritten as an exchange rate, not the market's forecast.
- **When the two rates are equal**, the forward rate equals the spot rate. The forward points are zero.

```python
S, i_krw, i_usd = 1450, 0.030, 0.045
simple = S * (1 + i_krw * 3 / 12) / (1 + i_usd * 3 / 12)      # 3 months: scale the rates to the period
days = S * (1 + i_krw * 90 / 365) / (1 + i_usd * 90 / 360)    # 90 days: won on 365, dollar on 360
print(f"3-month forward {simple:,.2f} won (points {simple - S:+.2f} won)")
print(f"90 days with day-count conventions {days:,.2f} won")
```

Output

```text
3-month forward 1,444.62 won (points -5.38 won)
90 days with day-count conventions 1,444.48 won
```

## Compared with

:::: compare
::: col
**CIP (covered)**

- The **contracted forward rate** goes in that spot in the formula
- Arbitrage enforces it
- Data: mostly holds, but systematic gaps since 2008
:::
::: col
**UIP (uncovered)**

- The **expected rate a year from now** goes in that spot
- Nothing enforces it; it assumes risk-neutral investors
- Data: often wrong over short periods (Fama 1984)
:::
::::

If you've seen on the Bellman-Ford page that "if some loop gets cheaper every time round (a negative cycle), shortest distances aren't defined", CIP is the condition that removes such loops. Going won → dollars (spot) → dollar interest → won (forward) → won interest, the product around the loop is exactly 1.

::: fold
**If you know JavaScript**

Compare one won taken once around the loop with the won interest. Mathematically they're equal, but floating-point arithmetic leaves the last digit different.

```javascript
const S = 1450, iKrw = 0.03, iUsd = 0.045;
const F = S * (1 + iKrw) / (1 + iUsd);         // parity forward rate
const loop = (1 / S) * (1 + iUsd) * F;         // one won once around the loop
console.log(loop, 1 + iKrw);
console.log(loop === 1 + iKrw, Math.abs(loop - (1 + iKrw)) < 1e-9);
```

Output

```text
1.0299999999999998 1.03
false true
```

So compare by "is the difference tiny?" rather than with the `===` operator. Python uses the same floating-point numbers and offers the `math.isclose` function for this comparison.
:::

## Check yourself

::: check
With spot at 1,300, a 2% won rate and a 5% dollar rate (one year), what one-year forward rate and forward points does CIP give?

1,300 × 1.02 ÷ 1.05 ≈ 1,262.86 won, so the points are about −37.14 won. The dollar rate is higher, so the dollar forward is cheaper than spot.
:::

::: check
Why is "the forward is below spot, so the market expects a stronger won" wrong? Explain in your own words.

The forward rate is a value calculated by arbitrage, so it holds only the rate gap. Expectations about the future exchange rate aren't part of the CIP formula.
:::

::: check
When the market forward is above the formula, list the bank's four arbitrage moves in order, and say which price each pushes and in which direction.

Borrow won (won rate up) → buy dollars at spot (spot up) → deposit dollars (dollar rate down) → sell dollars forward (forward down). All four shrink the gap.
:::

::: check
Rebuild it without looking: write a function that takes spot, the two rates and the market forward and returns the profit of the "borrow won" road. Then write the forward rate where the profit is zero.

The profit is `(won / S * (1 + i_usd)) * F - won * (1 + i_krw)`. It's zero at `S * (1 + i_krw) / (1 + i_usd)`.
:::
