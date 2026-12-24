---
{
  "title": "Expectancy, win rate, payoff ratio and breakeven win rate",
  "summary": "How much a trade leaves you on average, and what percentage of trades you must win just to break even."
}
---
## Why bother?

Here's a trading rule with a 70% win rate. Will it make you money?

That alone doesn't tell you. If you win a little and lose a lot, your account shrinks even while you win 70% of the time. And a rule that wins only 40% can still come out ahead if its wins are big. So to judge a trading rule you need both **how much each trade leaves you on average** (the expectancy) and **the lowest win rate that still breaks even** (the breakeven win rate). Without them you can't tell "wins often" from "makes money".

## Names first

- **Win rate**: the share of all trades that ended in profit. Below it's written p.
- **Average win**: the mean profit of the winning trades. Written W.
- **Average loss**: the mean loss of the losing trades, written as a positive number. Written L.
- **Payoff ratio**: average win ÷ average loss, that is, W/L. "One win earns how many times one loss?"
- **Expectancy (expected value)**: the average result of one trade. As a formula, `expectancy = p × W − (1 − p) × L`. You gain W as often as you win and lose L as often as you lose.
- **Breakeven win rate**: the win rate at which the expectancy is exactly zero. It's `L / (W + L)`.
- **Round-trip cost**: fees, taxes and the spread paid for one buy plus one sell.

It's like a coin-toss bet. The chance of heads (the win rate) isn't enough; you also need what you collect on heads and what you pay on tails. Heads 70% of the time sounds great, but if heads pays ₩3,000 and tails costs ₩5,000, you'd better do the math.

## Where we start

Ten trades, each buying and selling **₩1M** worth. Each trade's result, in units of ₩10,000, is below. The numbers are made up to show the calculation.

`+3, +3, −5, +3, +3, −5, +3, +3, +3, −5`

Before any trade, nothing has piled up.

| Trades | Wins | Sum of wins | Sum of losses | Running total |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |

## Step by step

The rule: **each time a trade ends, add it to the sum of wins if it won or the sum of losses if it lost, and update the running total.** At the end, take averages to get the expectancy and the breakeven win rate.

::: sketch
```json
{"caption": "Stack ten trades' results, split wins from losses, and find the expectancy and the breakeven win rate", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "start", "add": [{"id": "zero", "type": "line", "x": 32, "y": 156, "x2": 452, "y2": 156, "tone": "mute"}, {"id": "zl", "type": "text", "x": 20, "y": 156, "label": "0", "tone": "mute", "size": 18}, {"id": "unit", "type": "text", "x": 20, "y": 30, "label": "₩10k", "tone": "mute", "size": 18}, {"id": "h0", "type": "text", "x": 488, "y": 64, "label": "trades · wins", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "0 · 0", "size": 21}, {"id": "h1", "type": "text", "x": 488, "y": 134, "label": "sum of wins · of losses", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "0 · 0", "size": 21}, {"id": "h2", "type": "text", "x": 488, "y": 204, "label": "running total", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0", "size": 21}, {"id": "h3", "type": "text", "x": 488, "y": 274, "label": "win rate", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "—", "size": 21}], "note": "No trades yet. Wins, sum of wins, sum of losses and the running total are all **0**. Up means a gain, down means a loss (in units of ₩10,000).", "guess": {"ask": "After +3, +3, −5, the running total?", "choices": ["+1", "+6", "−5"], "answer": ["+1"]}}, {"title": "trades 1–3", "add": [{"id": "b0", "type": "box", "x": 48, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl0", "type": "text", "x": 50.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b1", "type": "box", "x": 88, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl1", "type": "text", "x": 90.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b2", "type": "box", "x": 128, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl2", "type": "text", "x": 130.1, "y": 257, "label": "−5", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "3 · 2", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "6 · 5", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "+1", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "2/3 = 67%", "tone": "red", "size": 21}], "note": "+3, +3, −5 are done. The win rate is already 67%, yet the running total is only ==+1==. **One loss wipes out nearly two wins**.", "guess": {"ask": "The same three again. Running total?", "choices": ["+2", "+4", "0"], "answer": ["+2"]}}, {"title": "trades 4–6", "add": [{"id": "bl0", "type": "text", "x": 50.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl1", "type": "text", "x": 90.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl2", "type": "text", "x": 130.1, "y": 257, "label": "−5", "size": 18}, {"id": "b3", "type": "box", "x": 168, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl3", "type": "text", "x": 170.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b4", "type": "box", "x": 208, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl4", "type": "text", "x": 210.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b5", "type": "box", "x": 248, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl5", "type": "text", "x": 250.1, "y": 257, "label": "−5", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "6 · 4", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "12 · 10", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "+2", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "4/6 = 67%", "tone": "red", "size": 21}], "note": "The same pattern again. 4 wins out of 6, sum of wins 12, sum of losses 10, running total ==+2==.", "guess": {"ask": "After +3, +3, +3, −5, the running total?", "choices": ["+4", "+6", "+9"], "answer": ["+6"]}}, {"title": "trades 7–10", "add": [{"id": "bl3", "type": "text", "x": 170.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl4", "type": "text", "x": 210.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl5", "type": "text", "x": 250.1, "y": 257, "label": "−5", "size": 18}, {"id": "b6", "type": "box", "x": 288, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl6", "type": "text", "x": 290.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b7", "type": "box", "x": 328, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl7", "type": "text", "x": 330.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b8", "type": "box", "x": 368, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl8", "type": "text", "x": 370.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b9", "type": "box", "x": 408, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl9", "type": "text", "x": 410.1, "y": 257, "label": "−5", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "10 · 7", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "21 · 15", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "+6", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "7/10 = 70%", "tone": "red", "size": 21}], "note": "+3, +3, +3, −5 finish the ten trades. 7 wins, sum of wins 21, sum of losses 15, running total ==+6==.", "guess": {"ask": "Average result per trade (expectancy)?", "choices": ["+0.6", "+2.1", "−1.5"], "answer": ["+0.6"]}}, {"title": "wins together, losses together", "add": [{"id": "b2", "type": "box", "x": 348, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl2", "type": "text", "x": 350.1, "y": 257, "label": "−5", "size": 18}, {"id": "b3", "type": "box", "x": 128, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl3", "type": "text", "x": 130.1, "y": 91, "label": "+3", "size": 18}, {"id": "b4", "type": "box", "x": 168, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl4", "type": "text", "x": 170.1, "y": 91, "label": "+3", "size": 18}, {"id": "b5", "type": "box", "x": 388, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl5", "type": "text", "x": 390.1, "y": 257, "label": "−5", "size": 18}, {"id": "b6", "type": "box", "x": 208, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl6", "type": "text", "x": 210.1, "y": 91, "label": "+3", "size": 18}, {"id": "b7", "type": "box", "x": 248, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl7", "type": "text", "x": 250.1, "y": 91, "label": "+3", "size": 18}, {"id": "b8", "type": "box", "x": 288, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl8", "type": "text", "x": 290.1, "y": 91, "label": "+3", "size": 18}, {"id": "b9", "type": "box", "x": 428, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl9", "type": "text", "x": 430.1, "y": 257, "label": "−5", "size": 18}, {"id": "wg", "type": "text", "x": 48, "y": 61, "label": "7 wins × 3 = 21", "tone": "blue", "size": 19}, {"id": "lg", "type": "text", "x": 291.1, "y": 287, "label": "3 losses × 5 = 15", "size": 19}, {"id": "h0", "type": "text", "x": 488, "y": 64, "label": "win rate p", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "7/10 = 70%", "size": 21}, {"id": "h1", "type": "text", "x": 488, "y": 134, "label": "avg win W · avg loss L", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "3 · 5", "size": 21}, {"id": "h2", "type": "text", "x": 488, "y": 204, "label": "expectancy", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0.7×3 − 0.3×5 = +0.6", "tone": "red", "size": 21}, {"id": "h3", "type": "text", "x": 488, "y": 274, "label": "breakeven win rate", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "?", "size": 21}], "note": "The same trades, grouped into wins and losses. Win rate p = 7/10, average win W = 21/7 = 3, average loss L = 15/3 = 5. Expectancy = 0.7 × 3 − 0.3 × 5 = ==+0.6==, the same as the total 6 ÷ 10.", "guess": {"ask": "What win rate just breaks even?", "choices": ["50%", "62.5%", "70%"], "answer": ["62.5%"]}}, {"title": "breakeven win rate", "add": [{"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0.7×3 − 0.3×5 = +0.6", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "5/8 = 62.5%", "tone": "red", "size": 21}, {"id": "rb", "type": "box", "x": 60, "y": 360, "w": 380, "h": 24}, {"id": "rbw", "type": "box", "x": 60, "y": 360, "w": 266, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r0", "type": "text", "x": 56, "y": 340, "label": "0%", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 396, "y": 340, "label": "100%", "tone": "mute", "size": 18}, {"id": "act", "type": "text", "x": 334, "y": 406, "label": "actual 70%", "tone": "blue", "size": 18}, {"id": "bem", "type": "line", "x": 297.5, "y": 350, "x2": 297.5, "y2": 394, "tone": "red"}, {"id": "bel", "type": "text", "x": 147, "y": 340, "label": "breakeven 62.5%", "tone": "red", "size": 18}], "note": "The win rate that makes the expectancy zero solves p × 3 = (1 − p) × 5: **5/8 = 62.5%**. The actual 70% is ==7.5 percentage points== above it. That gap is where the profit comes from (0.075 × 8 = 0.6).", "guess": {"ask": "Take 0.3 off every trade. Expectancy?", "choices": ["+0.6", "+0.3", "0"], "answer": ["+0.3"]}}, {"title": "round-trip cost 0.3", "remove": ["bl0", "bl1", "bl2", "bl3", "bl4", "bl5", "bl6", "bl7", "bl8", "bl9"], "add": [{"id": "b0", "type": "box", "x": 48, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 88, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b2", "type": "box", "x": 348, "y": 156, "w": 28, "h": 90.1, "fill": "hachure"}, {"id": "b3", "type": "box", "x": 128, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b4", "type": "box", "x": 168, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b5", "type": "box", "x": 388, "y": 156, "w": 28, "h": 90.1, "fill": "hachure"}, {"id": "b6", "type": "box", "x": 208, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b7", "type": "box", "x": 248, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b8", "type": "box", "x": 288, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b9", "type": "box", "x": 428, "y": 156, "w": 28, "h": 90.1, "fill": "hachure"}, {"id": "wg", "type": "text", "x": 48, "y": 61, "label": "7 wins × 2.7 = 18.9", "tone": "blue", "size": 19}, {"id": "lg", "type": "text", "x": 255, "y": 287, "label": "3 losses × 5.3 = 15.9", "size": 19}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "2.7 · 5.3", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0.7×2.7 − 0.3×5.3 = +0.3", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "66.25%", "tone": "red", "size": 21}, {"id": "bem", "type": "line", "x": 311.8, "y": 350, "x2": 311.8, "y2": 394, "tone": "red"}, {"id": "bel", "type": "text", "x": 150.1, "y": 340, "label": "breakeven 66.25%", "tone": "red", "size": 18}], "note": "Take a 0.3 round-trip cost off every trade: wins shrink to 2.7 and losses grow to 5.3. The win rate is still 70%, but the expectancy halves to ==+0.3== and the breakeven win rate rises to **66.25%**."}]}
```
:::

Blue bars sticking up are winning trades; gray bars hanging down are losing trades. The right side shows the values we carry, and red marks what just changed. The horizontal bar at the bottom spreads the win rate from 0% to 100%, and the red tick is the breakeven win rate.

Here's the same calculation in code. The last line is the "one big loss" case we'll come back to in "Where it breaks".

```python
trades = [3, 3, -5, 3, 3, -5, 3, 3, 3, -5]  # ₩1M each time; result of each trade (₩10,000)

def summary(rs):
    wins = [r for r in rs if r > 0]
    losses = [-r for r in rs if r <= 0]
    p = len(wins) / len(rs)
    avg_win = sum(wins) / len(wins)
    avg_loss = sum(losses) / len(losses)
    expectancy = p * avg_win - (1 - p) * avg_loss
    breakeven = avg_loss / (avg_win + avg_loss)
    return p, avg_win, avg_loss, expectancy, breakeven

def report(name, rs):
    p, w, l, e, be = summary(rs)
    print(f"[{name}] win rate {p:.0%}, avg win {w:.2f}, avg loss {l:.2f}, "
          f"expectancy {e:+.2f}/trade, breakeven win rate {be:.2%}, total {sum(rs):+.1f}")

report("before costs", trades)
report("round trip 0.3", [r - 0.3 for r in trades])
report("last loss is -20", trades[:-1] + [-20])
```

Output

```text
[before costs] win rate 70%, avg win 3.00, avg loss 5.00, expectancy +0.60/trade, breakeven win rate 62.50%, total +6.0
[round trip 0.3] win rate 70%, avg win 2.70, avg loss 5.30, expectancy +0.30/trade, breakeven win rate 66.25%, total +3.0
[last loss is -20] win rate 70%, avg win 3.00, avg loss 10.00, expectancy -0.90/trade, breakeven win rate 76.92%, total -9.0
```

With costs, the win rate is still 70%, but the expectancy is **cut in half**.

## Why it works

1. If a trade can only "gain W" or "lose L", the average result is each outcome times how often it happens, added up. That's why the expectancy has the shape `p × W − (1 − p) × L`.
2. Set the expectancy to zero and solve for p: `p = L / (W + L)`. When losses are bigger than wins (L > W), the breakeven win rate is above 50%.
3. Take a cost c off every trade and the win becomes W − c, the loss L + c. The denominator W + L stays the same while the numerator grows by c, so the breakeven win rate rises by exactly c ÷ (W + L). In the example that's 0.3 / 8 = 3.75 percentage points.
4. So the test isn't "is the win rate high?" but **"how far is the win rate above the breakeven win rate?"** That gap times (W + L) is exactly the expectancy per trade (0.075 × 8 = 0.6).

::: why
A win rate is easy to change by how you design the rule. Put the profit target close and the stop far away, and the win rate rises, but W shrinks and L grows, so the breakeven win rate rises with it.
:::

## What this assumes

::: assume
This calculation is a model. It assumes the same amount on every trade, trades that are independent of each other, and future trades drawn from the same distribution as past ones.
:::

**Does real data agree?**

- **With few trades, the win rate is hard to trust.** Even a rule whose true win rate is the breakeven 62.5% has about a 44.7% chance of winning 7 or more times out of 10. That comes from the binomial distribution, the distribution of the number of wins when win-or-lose happens n times independently. In other words, the ten trades above can't tell a "breakeven rule" from a "money-making rule".

```python
from math import comb

p, n = 0.625, 10                      # if the true win rate were the breakeven win rate
prob = sum(comb(n, k) * p**k * (1 - p)**(n - k) for k in range(7, n + 1))
print(f"chance of 7 or more wins out of 10: {prob:.1%}")
```

Output

```text
chance of 7 or more wins out of 10: 44.7%
```

- **The average loss is driven by rare big losses.** Even with a stop-loss set, if the price jumps at the open (a gap) you lose more than planned. As in the last line of the code above, one loss of −20 flips the expectancy to −0.9.

**Other explanations.** A high win rate can come from where the profit target and stop were placed rather than from skill, and a good expectancy can come from the market's direction in that period (a bull market). With real trade records, compute the win rate and the breakeven win rate from the same trades and compare them side by side.

## Where it breaks

- **Looking only at the win rate**: even at a 90% win rate, with W = 1 and L = 10 the expectancy is 0.9 × 1 − 0.1 × 10 = −0.1.
- **Different amounts per trade**: the average of percentage results isn't the average of money. One loss on a big amount can wipe out several wins on small amounts. Recompute in money.
- **Compounding**: betting everything every time, +50% and −50% average 0% in percent, but your wealth becomes 1.5 × 0.5 = 0.75 times, a 25% loss. Even with a positive expectancy, betting too large a fraction can shrink the account.
- **Losing streaks**: even with a positive expectancy, stretches where losses bunch up will come. Whether you can survive them is a separate question, measured by the maximum drawdown.

## Compared with

:::: compare
::: col
**A plain average (the mean and median page)**

Add every value and divide by the count. The average of one list of results is the expectancy. Here, 6 ÷ 10 = 0.6.
:::
::: col
**Averaging in two groups (this page)**

Split into wins and losses, average each separately, then recombine with the win rate. Same value, but now you can see what to fix (win rate, W, L).
:::
::::

The two routes give the same value because the sum of the wins and the sum of the losses, each divided by the total number of trades, are exactly p × W and (1 − p) × L.

::: fold
**If you know JavaScript**

Instead of Python's list comprehensions, split the groups with the `filter` method; instead of the `sum` function, add with the `reduce` method.

```javascript
const trades = [3, 3, -5, 3, 3, -5, 3, 3, 3, -5];
const wins = trades.filter((r) => r > 0);
const losses = trades.filter((r) => r <= 0).map((r) => -r);
const avg = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const p = wins.length / trades.length;
console.log(p, avg(wins), avg(losses), (p * avg(wins) - (1 - p) * avg(losses)).toFixed(2));
```

Output

```text
0.7 3 5 0.60
```
:::

## Check yourself

::: check
A rule wins 70% of the time, with an average win of 3 and an average loss of 5. Derive its breakeven win rate in your own words.

Find where the share of wins × 3 equals the share of losses × 5. Call the share of wins p: 3p = 5(1 − p), 8p = 5, p = 62.5%.
:::

::: check
Why does a round-trip cost c raise the breakeven win rate by exactly c / (W + L)?

The cost cuts each win by c and adds c to each loss. The denominator (win + loss) stays the same while only the numerator (the loss) grows by c.
:::

::: check
Rebuild it without looking: write a function that takes a list of trade results and returns the win rate, average win, average loss, expectancy and breakeven win rate. What happens to the expectancy if one loss becomes −20?

It should look like the `summary` function above. With one loss at −20, the average loss becomes 10 and the expectancy 0.7 × 3 − 0.3 × 10 = −0.9.
:::
