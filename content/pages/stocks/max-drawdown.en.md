---
{
  "title": "Maximum drawdown (MDD)",
  "summary": "The biggest fall, in percent, from the highest point so far to a later low."
}
---
## Why bother?

Two funds both earned 8% a year over three years. Are they equally good?

One might have climbed with small wobbles; the other might have halved along the way and then come back. A return only looks at the start and the end, so it erases that difference. But a person with money in the fund lives through **the low point in the middle**. Sell in a panic there, and the final return is no longer yours.

Maximum drawdown puts one number on "if I had been unlucky enough to buy at a peak in this period and held on to the low that followed, how much would I have lost in the worst case?" It also lets you work out straight away how much the price must rise to fill that hole.

## Names first

- **Running peak**: the highest price seen so far, from the start up to today.
- **Drawdown**: `today's price ÷ running peak − 1`. It's 0% at the peak and negative below it.
- **Maximum drawdown (MDD)**: the deepest drawdown over the whole period.
- **Recovery return**: the rise needed to get from the low back to the old peak. The formula is `1 ÷ (1 − size of the drawdown) − 1`.
- **Drawdown duration**: how long it takes, after a peak, to pass that peak again.

Think of a hike. The running peak is "the highest point you've climbed to so far", and the drawdown is how many percent below it you are right now. The maximum drawdown is the deepest valley of the whole hike.

## Where we start

Nine made-up closing prices (not a real stock).

| Day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Price | 100 | 110 | 105 | 120 | 90 | 96 | 84 | 108 | 126 |

We carry three values. The running peak starts at the first day's price, 100; today's drawdown starts at 0%, and so does the maximum drawdown.

## Step by step

One rule, once a day. **If today's price is above the peak, move the peak up. Compute drawdown = price ÷ peak − 1, and if it's the deepest so far, update the MDD.**

::: sketch
```json
{"caption": "Carry the running peak (blue steps) for 9 days and update today's drawdown and the maximum drawdown", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "days 1–2: only up", "add": [{"id": "axis", "type": "line", "x": 40, "y": 344, "x2": 482, "y2": 344, "tone": "mute"}, {"id": "dl", "type": "text", "x": 14, "y": 362, "label": "day", "tone": "mute", "size": 18}, {"id": "pl", "type": "text", "x": 14, "y": 392, "label": "price", "tone": "mute", "size": 18}, {"id": "dn0", "type": "text", "x": 82, "y": 362, "label": "1", "tone": "mute", "size": 18}, {"id": "pv0", "type": "text", "x": 72, "y": 392, "label": "100", "tone": "red", "size": 18}, {"id": "p0", "type": "circle", "x": 88, "y": 226, "r": 5, "tone": "red", "fill": "solid"}, {"id": "k0", "type": "line", "x": 74, "y": 226, "x2": 111, "y2": 226, "tone": "blue"}, {"id": "dn1", "type": "text", "x": 128, "y": 362, "label": "2", "tone": "mute", "size": 18}, {"id": "pv1", "type": "text", "x": 118, "y": 392, "label": "110", "tone": "red", "size": 18}, {"id": "p1", "type": "circle", "x": 134, "y": 174, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1", "type": "line", "x": 88, "y": 226, "x2": 134, "y2": 174}, {"id": "k1", "type": "line", "x": 111, "y": 174, "x2": 148, "y2": 174, "tone": "blue"}, {"id": "kr1", "type": "line", "x": 111, "y": 226, "x2": 111, "y2": 174, "tone": "blue"}, {"id": "h0", "type": "text", "x": 516, "y": 96, "label": "running peak", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "110", "tone": "blue", "size": 24}, {"id": "h1", "type": "text", "x": 516, "y": 180, "label": "today's drawdown", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "0%", "size": 24}, {"id": "h2", "type": "text", "x": 516, "y": 264, "label": "max drawdown (MDD)", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "0%", "size": 24}], "note": "Day 1 is 100 and day 2 is 110: straight up. Each time the price passes the peak, **the peak moves up with it** and the drawdown is 0%.", "guess": {"ask": "Day 3 is 105. Its drawdown?", "choices": ["+5%", "−4.55%", "−5%"], "answer": ["−4.55%"]}}, {"title": "day 3: first drawdown", "add": [{"id": "pv0", "type": "text", "x": 72, "y": 392, "label": "100", "size": 18}, {"id": "p0", "type": "circle", "x": 88, "y": 226, "r": 5, "fill": "solid"}, {"id": "pv1", "type": "text", "x": 118, "y": 392, "label": "110", "size": 18}, {"id": "p1", "type": "circle", "x": 134, "y": 174, "r": 5, "fill": "solid"}, {"id": "k1", "type": "line", "x": 111, "y": 174, "x2": 157, "y2": 174, "tone": "blue"}, {"id": "dn2", "type": "text", "x": 174, "y": 362, "label": "3", "tone": "mute", "size": 18}, {"id": "pv2", "type": "text", "x": 164, "y": 392, "label": "105", "tone": "red", "size": 18}, {"id": "p2", "type": "circle", "x": 180, "y": 200, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l2", "type": "line", "x": 134, "y": 174, "x2": 180, "y2": 200}, {"id": "k2", "type": "line", "x": 157, "y": 174, "x2": 194, "y2": 174, "tone": "blue"}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "−4.55%", "tone": "red", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−4.55%", "tone": "red", "size": 24}, {"id": "dd", "type": "line", "x": 180, "y": 176, "x2": 180, "y2": 194, "tone": "red"}], "note": "Day 3's 105 is below the peak of 110. The drawdown is 105 ÷ 110 − 1 = **−4.55%**, the first one, so the MDD becomes ==−4.55%== too.", "guess": {"ask": "At 120 on day 4, what happens to the MDD?", "choices": ["back to 0%", "stays −4.55%"], "answer": ["stays −4.55%"]}}, {"title": "day 4: new peak", "remove": ["dd"], "add": [{"id": "pv2", "type": "text", "x": 164, "y": 392, "label": "105", "size": 18}, {"id": "p2", "type": "circle", "x": 180, "y": 200, "r": 5, "fill": "solid"}, {"id": "k2", "type": "line", "x": 157, "y": 174, "x2": 203, "y2": 174, "tone": "blue"}, {"id": "dn3", "type": "text", "x": 220, "y": 362, "label": "4", "tone": "mute", "size": 18}, {"id": "pv3", "type": "text", "x": 210, "y": 392, "label": "120", "tone": "red", "size": 18}, {"id": "p3", "type": "circle", "x": 226, "y": 122, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l3", "type": "line", "x": 180, "y": 200, "x2": 226, "y2": 122}, {"id": "k3", "type": "line", "x": 203, "y": 122, "x2": 240, "y2": 122, "tone": "blue"}, {"id": "kr3", "type": "line", "x": 203, "y": 174, "x2": 203, "y2": 122, "tone": "blue"}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "120", "tone": "blue", "size": 24}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "0%", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−4.55%", "size": 24}], "note": "Day 4's 120 passes the peak, so **the peak becomes 120** and today's drawdown is 0%. The MDD stays at ==−4.55%==: it's the deepest so far, and a recovery doesn't erase it.", "guess": {"ask": "Day 5's 90: measured against what?", "choices": ["the start, 100", "the peak, 120", "yesterday"], "answer": ["the peak, 120"]}}, {"title": "day 5: 120 to 90", "add": [{"id": "pv3", "type": "text", "x": 210, "y": 392, "label": "120", "size": 18}, {"id": "p3", "type": "circle", "x": 226, "y": 122, "r": 5, "fill": "solid"}, {"id": "k3", "type": "line", "x": 203, "y": 122, "x2": 249, "y2": 122, "tone": "blue"}, {"id": "dn4", "type": "text", "x": 266, "y": 362, "label": "5", "tone": "mute", "size": 18}, {"id": "pv4", "type": "text", "x": 261, "y": 392, "label": "90", "tone": "red", "size": 18}, {"id": "p4", "type": "circle", "x": 272, "y": 278, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l4", "type": "line", "x": 226, "y": 122, "x2": 272, "y2": 278}, {"id": "k4", "type": "line", "x": 249, "y": 122, "x2": 286, "y2": 122, "tone": "blue"}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "−25%", "tone": "red", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−25%", "tone": "red", "size": 24}, {"id": "dd", "type": "line", "x": 272, "y": 124, "x2": 272, "y2": 272, "tone": "red"}], "note": "Day 5's 90 is measured against the new peak of 120. 90 ÷ 120 − 1 = **−25%**, and the MDD deepens to ==−25%==.", "guess": {"ask": "If day 7 is 84, the MDD becomes…", "choices": ["still −25%", "−30%", "−36%"], "answer": ["−30%"]}}, {"title": "days 6–7: new low", "add": [{"id": "pv4", "type": "text", "x": 261, "y": 392, "label": "90", "size": 18}, {"id": "p4", "type": "circle", "x": 272, "y": 278, "r": 5, "fill": "solid"}, {"id": "k4", "type": "line", "x": 249, "y": 122, "x2": 295, "y2": 122, "tone": "blue"}, {"id": "dn5", "type": "text", "x": 312, "y": 362, "label": "6", "tone": "mute", "size": 18}, {"id": "pv5", "type": "text", "x": 307, "y": 392, "label": "96", "tone": "red", "size": 18}, {"id": "p5", "type": "circle", "x": 318, "y": 246.8, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l5", "type": "line", "x": 272, "y": 278, "x2": 318, "y2": 246.8}, {"id": "k5", "type": "line", "x": 295, "y": 122, "x2": 341, "y2": 122, "tone": "blue"}, {"id": "dn6", "type": "text", "x": 358, "y": 362, "label": "7", "tone": "mute", "size": 18}, {"id": "pv6", "type": "text", "x": 353, "y": 392, "label": "84", "tone": "red", "size": 18}, {"id": "p6", "type": "circle", "x": 364, "y": 309.2, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l6", "type": "line", "x": 318, "y": 246.8, "x2": 364, "y2": 309.2}, {"id": "k6", "type": "line", "x": 341, "y": 122, "x2": 378, "y2": 122, "tone": "blue"}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "−30%", "tone": "red", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−30%", "tone": "red", "size": 24}, {"id": "dd", "type": "line", "x": 364, "y": 124, "x2": 364, "y2": 303.2, "tone": "red"}], "note": "Day 6's 96 rose a bit but is still under the peak: −20%, MDD unchanged. Day 7's 84 is 84 ÷ 120 − 1 = **−30%**, a new low, and the MDD becomes ==−30%==.", "guess": {"ask": "Day 9 is at 0% drawdown. The MDD is…", "choices": ["0%", "−30%"], "answer": ["−30%"]}}, {"title": "days 8–9: recovery", "remove": ["dd"], "add": [{"id": "pv5", "type": "text", "x": 307, "y": 392, "label": "96", "size": 18}, {"id": "p5", "type": "circle", "x": 318, "y": 246.8, "r": 5, "fill": "solid"}, {"id": "pv6", "type": "text", "x": 353, "y": 392, "label": "84", "size": 18}, {"id": "p6", "type": "circle", "x": 364, "y": 309.2, "r": 5, "fill": "solid"}, {"id": "k6", "type": "line", "x": 341, "y": 122, "x2": 387, "y2": 122, "tone": "blue"}, {"id": "dn7", "type": "text", "x": 404, "y": 362, "label": "8", "tone": "mute", "size": 18}, {"id": "pv7", "type": "text", "x": 394, "y": 392, "label": "108", "tone": "red", "size": 18}, {"id": "p7", "type": "circle", "x": 410, "y": 184.4, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l7", "type": "line", "x": 364, "y": 309.2, "x2": 410, "y2": 184.4}, {"id": "k7", "type": "line", "x": 387, "y": 122, "x2": 433, "y2": 122, "tone": "blue"}, {"id": "dn8", "type": "text", "x": 450, "y": 362, "label": "9", "tone": "mute", "size": 18}, {"id": "pv8", "type": "text", "x": 440, "y": 392, "label": "126", "tone": "red", "size": 18}, {"id": "p8", "type": "circle", "x": 456, "y": 90.8, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l8", "type": "line", "x": 410, "y": 184.4, "x2": 456, "y2": 90.8}, {"id": "k8", "type": "line", "x": 433, "y": 90.8, "x2": 470, "y2": 90.8, "tone": "blue"}, {"id": "kr8", "type": "line", "x": 433, "y": 122, "x2": 433, "y2": 90.8, "tone": "blue"}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "126", "tone": "blue", "size": 24}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "0%", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−30%", "size": 24}], "note": "Day 8's 108 is still below the peak (−10%). Day 9's 126 passes 120, **a new peak**, and the drawdown is back to 0%. The MDD stays ==−30%==.", "guess": {"ask": "From 84, how much rise to reach 120?", "choices": ["+30%", "+36%", "+42.86%"], "answer": ["+42.86%"]}}, {"title": "summary: MDD −30%", "add": [{"id": "pv7", "type": "text", "x": 394, "y": 392, "label": "108", "size": 18}, {"id": "p7", "type": "circle", "x": 410, "y": 184.4, "r": 5, "fill": "solid"}, {"id": "pv8", "type": "text", "x": 440, "y": 392, "label": "126", "size": 18}, {"id": "p8", "type": "circle", "x": 456, "y": 90.8, "r": 5, "fill": "solid"}, {"id": "mddtop", "type": "line", "x": 226, "y": 122, "x2": 364, "y2": 122, "tone": "red"}, {"id": "mdd", "type": "arrow", "x": 364, "y": 124, "x2": 364, "y2": 302.2, "tone": "red"}, {"id": "mddl", "type": "text", "x": 268, "y": 201.6, "label": "MDD −30%", "tone": "red", "size": 19}, {"id": "h0", "type": "text", "x": 516, "y": 96, "label": "MDD (120 → 84)", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "−30%", "tone": "red", "size": 24}, {"id": "h1", "type": "text", "x": 516, "y": 180, "label": "rise to recover", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "+42.86%", "tone": "red", "size": 24}, {"id": "h2", "type": "text", "x": 516, "y": 264, "label": "drawdown duration", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "day 4 → 9, 5 days", "tone": "blue", "size": 20}], "note": "The MDD runs from the day-4 peak of 120 to the day-7 low of 84: **−30%**. Getting from 84 back to 120 takes 120 ÷ 84 − 1 = ==+42.86%==. It took 5 days to pass the old peak again."}]}
```
:::

Black dots and lines are the price, and the blue steps are the running peak. The red vertical line shows how far today's price is below the peak (today's drawdown). The three lines on the right are the values we carry, and the red arrow in the last picture is the MDD.

Here is the same process in code.

```python
prices = [100, 110, 105, 120, 90, 96, 84, 108, 126]   # example prices (day 1 to day 9)

peak = prices[0]
mdd = 0.0
for day, p in enumerate(prices, 1):
    peak = max(peak, p)            # highest price so far
    dd = p / peak - 1              # drawdown from the peak
    mdd = min(mdd, dd)             # deepest drawdown so far
    print(f"day {day}  price {p:>3}  peak {peak:>3}  drawdown {dd:+.2%}  MDD {mdd:+.2%}")

need = 1 / (1 + mdd) - 1           # rise needed from the low back to the peak
print(f"rise needed to recover: {need:+.2%}")
```

Output

```text
day 1  price 100  peak 100  drawdown +0.00%  MDD +0.00%
day 2  price 110  peak 110  drawdown +0.00%  MDD +0.00%
day 3  price 105  peak 110  drawdown -4.55%  MDD -4.55%
day 4  price 120  peak 120  drawdown +0.00%  MDD -4.55%
day 5  price  90  peak 120  drawdown -25.00%  MDD -25.00%
day 6  price  96  peak 120  drawdown -20.00%  MDD -25.00%
day 7  price  84  peak 120  drawdown -30.00%  MDD -30.00%
day 8  price 108  peak 120  drawdown -10.00%  MDD -30.00%
day 9  price 126  peak 126  drawdown +0.00%  MDD -30.00%
rise needed to recover: +42.86%
```

The final MDD is −30% (120 on day 4 → 84 on day 7). The drawdown lasted 5 days, from day 4 until day 9 passed the old peak. The price went from 100 to 126, a 26% gain, but passed through −30% on the way.

## Why it works

1. A drawdown is measured from "the highest point so far", not from the starting price. The loss investors actually feel is the gap from the best moment, and it's also the worst case for anyone who bought near the peak.
2. The peak only needs a running max as you scan once. A low on any day only has to be compared with the single highest price before it, so you never have to check every (peak, low) pair.
3. The rise needed to recover is bigger than the drawdown, because you climb back from a smaller amount. If 1 − 30% = 0.7 is left, you need 1 ÷ 0.7 ≈ 1.4286 times. −10% needs +11.11%, −50% needs +100%, −90% needs +900%. The deeper the fall, the faster the needed rise grows.

::: why
MDD is needed alongside the final return because two paths with the same start and end can put you through very different losses. And since MDD is "the deepest so far", a recovery never erases it.
:::

## What this assumes

::: assume
MDD is one number from "that period, that path". A product with the same character meets a different path and gives a different value. The simulation below assumes daily log returns are normally distributed with mean 0.03% and standard deviation 1.2%. These are example assumptions, not estimates of a real market.
:::

**Does real data agree?**

- **What the model says**: Magdon-Ismail and co-authors (2004) derived, in a model where prices follow Brownian motion (random movement in continuous time), that the expected MDD depends on the length of the period, the trend and the volatility. MDD depends not only on the product but also on **how long you watched**.
- **A simulation we ran**: with the assumptions above, we built 2,000 paths and measured the median MDD.

```python
import math, random, statistics

random.seed(42)

def mdd(path):
    peak, worst = path[0], 0.0
    for p in path:
        peak = max(peak, p)
        worst = min(worst, p / peak - 1)
    return worst

def one_path(days):
    p, path = 1.0, [1.0]
    for _ in range(days):
        p *= math.exp(random.gauss(0.0003, 0.012))   # assumption: daily log return mean 0.03%, sd 1.2%
        path.append(p)
    return path

for days in (250, 1000):
    daily, monthly = [], []
    for _ in range(2000):
        path = one_path(days)
        daily.append(mdd(path))
        monthly.append(mdd(path[::21]))   # looked at only every 21 trading days
    print(f"{days}-day paths x2000  median MDD daily {statistics.median(daily):+.1%}  monthly {statistics.median(monthly):+.1%}")
```

Output

```text
250-day paths x2000  median MDD daily -16.1%  monthly -11.7%
1000-day paths x2000  median MDD daily -28.3%  monthly -24.6%
```

Paths from the same rule have a deeper median MDD when the period is four times longer. Looking only every 21 trading days (monthly) gives a shallower number than looking daily. So before comparing MDDs, check that **the period and the measuring interval match**.

**Other explanations.** Real markets have big drops more often than a normal distribution allows (fat tails), and drops come in clusters. The simulation leaves both out, so real MDDs can be deeper.

## Where it breaks

- **Short periods**: the MDD looks small only because no big drop has happened yet. A small MDD from a short record is not evidence of safety.
- **Measuring interval**: daily closes miss intraday lows. Month-end values miss crashes within the month.
- **Cash flows**: measured on an account balance with deposits and withdrawals, money moving in and out looks like drawdowns. Measure on a unit price, like a fund's net asset value per share.
- **Not yet recovered**: if the old peak still hasn't been passed at the end, the drawdown duration is "ongoing". Don't report it as a finished number.

## Compared with

:::: compare
::: col
**Volatility**

The average size of the ups and downs. Shuffle the returns and it stays the same. It says "how much does it usually wobble?"
:::
::: col
**Maximum drawdown (MDD)**

The single worst stretch. The same returns give a deeper MDD when the drops are bunched together and a shallower one when they're spread out. It says "how much did it hurt at the worst?"
:::
::::

The structure is the same as a prefix sum (a running total). A prefix sum carries one value, "the total so far"; the peak carries one value, "the maximum so far", and both scan once. The only change is that the running operation is max instead of plus.

::: fold
**If you know JavaScript**

`Math.max` and `Math.min` do what Python's `max` and `min` do. Carrying two values (`peak` and `mdd`) through one scan looks the same too.

```javascript
const prices = [100, 110, 105, 120, 90, 96, 84, 108, 126];
let peak = prices[0];
let mdd = 0;
for (const p of prices) {
  peak = Math.max(peak, p);
  mdd = Math.min(mdd, p / peak - 1);
}
console.log((mdd * 100).toFixed(2) + "%", ((1 / (1 + mdd) - 1) * 100).toFixed(2) + "%");
```

Output

```text
-30.00% 42.86%
```
:::

## Check yourself

::: check
A price moves 100 → 80 → 120 → 90. Give the peak and the drawdown at each point, and the final MDD.

The peak is 100, 100, 120, 120. The drawdown is 0%, −20%, 0%, −25%. The MDD is −25% (120 → 90): the later fall is deeper than the first −20%.
:::

::: check
How much must the price rise to make up an MDD of −40%? Explain in your own words why it isn't +40%.

1 ÷ 0.6 − 1 ≈ +66.67%. You climb from the 60% that's left, so 40% of that falls short of the original size.
:::

::: check
Rebuild it without looking: write the MDD function. Why don't you need a double loop over every (peak, low) pair?

To find the worst case on any day you need only the highest price before that day. Carry that highest price as you go, and one scan is enough.
:::
