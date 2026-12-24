---
{
  "title": "Return calculation: simple return, log return and CAGR",
  "summary": "Three ways to turn a price change into a percentage, and why the same price path gives them different answers."
}
---
## Why bother?

A stock rises 10% one day and falls 10% the next. Are you back where you started?

₩10,000 becomes ₩11,000, then loses 10% of that ₩11,000, which is ₩1,100, and ends at ₩9,900. That's a 1% loss. The second 10% was taken from **money that had already grown**.

"Something worth ₩10,000 is now worth ₩9,000" isn't enough to compare two investments either, because the periods and the starting amounts differ. So we turn price changes into ratios, called returns. The trouble is that there are several ways to build a return, and on the same price path they disagree. If you don't know what each number says, an account whose "average return is positive" while its money shrank makes no sense.

## Names first

- **Simple return**: for one period, `end price ÷ start price − 1`. It's the number behind "it went up so many percent".
- **Growth factor**: multiply (1 + simple return) period after period. It says how many times over your starting money has become.
- **Natural logarithm (ln)**: the logarithm with base e (about 2.718). It turns multiplication into addition: ln(a × b) = ln a + ln b.
- **Log return**: ln(end price ÷ start price), also called the continuously compounded return. Log returns from different periods can simply be added.
- **Arithmetic mean**: add up the period returns and divide by the number of periods.
- **Compound annual growth rate (CAGR)**: the single yearly rate that, applied every year, reaches the same end value. It's also called the geometric mean return.

A return is a bit like stretching and shrinking a rubber band. Stretch a 10 cm band by 50% and it's 15 cm; shrink that by 50% and it's 7.5 cm. The 50% shrink applied to the stretched 15 cm, so you end up shorter than you started.

## Where we start

A made-up price path for the example (not a real stock). We look at the price once a year.

| Time | Year 0 | Year 1 | Year 2 | Year 3 |
|---|---|---|---|---|
| Price (₩) | 10,000 | 15,000 | 7,500 | 9,000 |

We carry three values. For comparison, the **sum of returns** (returns just added up) starts at 0%, the **growth factor** at 1.0, and the **sum of log returns** at 0.

## Step by step

Two rules. **Multiply the growth factor by (1 + simple return), and add the log return to the log sum.** The sum of returns sits beside them to show what happens if you "just add".

::: sketch
```json
{"caption": "One price path, year by year: returns added up, the growth factor multiplied, and log returns added", "kind": "frames", "width": 740, "height": 420, "frames": [{"title": "start (year 0)", "add": [{"id": "axis", "type": "line", "x": 26, "y": 360, "x2": 424, "y2": 360, "tone": "mute"}, {"id": "yr0", "type": "text", "x": 60, "y": 384, "label": "yr 0", "tone": "mute", "size": 18}, {"id": "yr1", "type": "text", "x": 156, "y": 384, "label": "yr 1", "tone": "mute", "size": 18}, {"id": "yr2", "type": "text", "x": 252, "y": 384, "label": "yr 2", "tone": "mute", "size": 18}, {"id": "yr3", "type": "text", "x": 348, "y": 384, "label": "yr 3", "tone": "mute", "size": 18}, {"id": "b0", "type": "box", "x": 40, "y": 194.7, "w": 80, "h": 165.3, "label": "10,000", "fill": "hachure", "size": 19}, {"id": "hs", "type": "text", "x": 450, "y": 100, "label": "returns just added", "tone": "mute", "size": 18}, {"id": "vs", "type": "text", "x": 450, "y": 130, "label": "0%", "size": 22}, {"id": "hm", "type": "text", "x": 450, "y": 180, "label": "growth factor (multiply)", "tone": "mute", "size": 18}, {"id": "vm", "type": "text", "x": 450, "y": 210, "label": "1", "size": 22}, {"id": "hl", "type": "text", "x": 450, "y": 260, "label": "sum of log returns (add)", "tone": "mute", "size": 18}, {"id": "vl", "type": "text", "x": 450, "y": 290, "label": "0", "size": 22}], "note": "The price in year 0 is **₩10,000**. Nothing has happened yet: the summed return is 0%, the growth factor is 1, and the log sum is 0.", "guess": {"ask": "₩15,000 after a year. Growth factor?", "choices": ["0.5", "1.5", "15,000"], "answer": ["1.5"]}}, {"title": "year 1: +50%", "add": [{"id": "b1", "type": "box", "x": 136, "y": 112, "w": 80, "h": 248, "label": "15,000", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r1", "type": "text", "x": 152, "y": 94, "label": "+50%", "tone": "red", "size": 20}, {"id": "vs", "type": "text", "x": 450, "y": 130, "label": "+50%", "tone": "red", "size": 22}, {"id": "vm", "type": "text", "x": 450, "y": 210, "label": "× 1.5 → 1.5", "tone": "red", "size": 22}, {"id": "vl", "type": "text", "x": 450, "y": 290, "label": "+0.4055 → +0.4055", "tone": "red", "size": 22}], "note": "15,000 ÷ 10,000 − 1 = **+50%**. Multiply the growth factor by 1.5 and add ln(1.5) = **+0.4055** to the log sum. For now all three tell the same story.", "guess": {"ask": "₩7,500 in year 2 (−50%). Growth factor?", "choices": ["1.0", "0.75", "0.5"], "answer": ["0.75"]}}, {"title": "year 2: −50%", "add": [{"id": "b1", "type": "box", "x": 136, "y": 112, "w": 80, "h": 248, "label": "15,000", "fill": "hachure", "size": 19}, {"id": "r1", "type": "text", "x": 152, "y": 94, "label": "+50%", "size": 20}, {"id": "b2", "type": "box", "x": 232, "y": 236, "w": 80, "h": 124, "label": "7,500", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r2", "type": "text", "x": 248, "y": 218, "label": "−50%", "tone": "red", "size": 20}, {"id": "vs", "type": "text", "x": 450, "y": 130, "label": "0%", "tone": "red", "size": 22}, {"id": "vm", "type": "text", "x": 450, "y": 210, "label": "× 0.5 → 0.75", "tone": "red", "size": 22}, {"id": "vl", "type": "text", "x": 450, "y": 290, "label": "−0.6931 → −0.2877", "tone": "red", "size": 22}], "note": "7,500 ÷ 15,000 − 1 = **−50%**. Added up, the returns say ==0%==, as if you broke even, but the growth factor is 1.5 × 0.5 = **0.75**. You lost half of the grown ₩15,000.", "guess": {"ask": "₩9,000 in year 3 (+20%). Versus the start?", "choices": ["+20%", "+10%", "−10%"], "answer": ["−10%"]}}, {"title": "year 3: +20%", "add": [{"id": "b2", "type": "box", "x": 232, "y": 236, "w": 80, "h": 124, "label": "7,500", "fill": "hachure", "size": 19}, {"id": "r2", "type": "text", "x": 248, "y": 218, "label": "−50%", "size": 20}, {"id": "b3", "type": "box", "x": 328, "y": 211.2, "w": 80, "h": 148.8, "label": "9,000", "tone": "red", "fill": "hachure", "size": 19}, {"id": "r3", "type": "text", "x": 344, "y": 193.2, "label": "+20%", "tone": "red", "size": 20}, {"id": "vs", "type": "text", "x": 450, "y": 130, "label": "+20%", "tone": "red", "size": 22}, {"id": "vm", "type": "text", "x": 450, "y": 210, "label": "× 1.2 → 0.9", "tone": "red", "size": 22}, {"id": "vl", "type": "text", "x": 450, "y": 290, "label": "+0.1823 → −0.1054", "tone": "red", "size": 22}], "note": "9,000 ÷ 7,500 − 1 = **+20%**. Growth factor 0.75 × 1.2 = **0.9**: the money is 10% below the start. Yet the added-up returns say ==+20%==.", "guess": {"ask": "Which yearly average matches the money (−10%)?", "choices": ["arithmetic mean", "CAGR"], "answer": ["CAGR"]}}, {"title": "three yearly averages", "add": [{"id": "b3", "type": "box", "x": 328, "y": 211.2, "w": 80, "h": 148.8, "label": "9,000", "fill": "hachure", "size": 19}, {"id": "r3", "type": "text", "x": 344, "y": 193.2, "label": "+20%", "size": 20}, {"id": "hs", "type": "text", "x": 450, "y": 100, "label": "arithmetic mean (add, ÷ 3)", "tone": "mute", "size": 18}, {"id": "vs", "type": "text", "x": 450, "y": 130, "label": "+6.67%", "tone": "red", "size": 22}, {"id": "hm", "type": "text", "x": 450, "y": 180, "label": "CAGR (multiply, cube root)", "tone": "mute", "size": 18}, {"id": "vm", "type": "text", "x": 450, "y": 210, "label": "−3.45%", "tone": "blue", "size": 22}, {"id": "hl", "type": "text", "x": 450, "y": 260, "label": "log mean, turned back", "tone": "mute", "size": 18}, {"id": "vl", "type": "text", "x": 450, "y": 290, "label": "−3.45%", "tone": "blue", "size": 22}], "note": "Divide the sum by 3 and you get the arithmetic mean, **+6.67%**. The cube root of 0.9, minus 1, is ==CAGR −3.45%==; dividing the log sum by 3 and turning it back gives the same.", "guess": {"ask": "−3.45% a year for 3 years ends at…", "choices": ["₩8,965", "₩9,000", "₩9,655"], "answer": ["₩9,000"]}}, {"title": "CAGR's smooth path", "remove": ["r1", "r2", "r3"], "add": [{"id": "c0", "type": "circle", "x": 80, "y": 194.7, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "c1", "type": "circle", "x": 176, "y": 200.4, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "c2", "type": "circle", "x": 272, "y": 205.9, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "c3", "type": "circle", "x": 368, "y": 211.2, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "s0", "type": "line", "x": 86, "y": 194.7, "x2": 170, "y2": 200.4, "tone": "blue"}, {"id": "s1", "type": "line", "x": 182, "y": 200.4, "x2": 266, "y2": 205.9, "tone": "blue"}, {"id": "s2", "type": "line", "x": 278, "y": 205.9, "x2": 362, "y2": 211.2, "tone": "blue"}, {"id": "sm", "type": "text", "x": 450, "y": 336, "label": "if −3.45% every year", "tone": "blue", "size": 19}, {"id": "sv1", "type": "text", "x": 450, "y": 364, "label": "10,000 → 9,655", "tone": "blue", "size": 19}, {"id": "sv2", "type": "text", "x": 450, "y": 390, "label": "→ 9,322 → 9,000", "tone": "blue", "size": 19}], "note": "CAGR is the smooth path 'as if it fell 3.45% every year': 10,000 → 9,655 → 9,322 → **9,000**. It hits the end value exactly, but the ₩15,000 and ₩7,500 in between are erased."}]}
```
:::

Bars are each year's price, and the number above a bar is the simple return from the year before. The three lines on the right are the values we carry. Red marks what changed this year; blue marks the yearly averages found at the end.

Here is the same process in code.

```python
import math

prices = [10000, 15000, 7500, 9000]   # example prices: start, after 1, 2 and 3 years

simple = []
logs = []
growth = 1.0
for prev, cur in zip(prices, prices[1:]):
    r = cur / prev - 1            # simple return
    lr = math.log(cur / prev)     # log return
    simple.append(r)
    logs.append(lr)
    growth *= 1 + r
    print(f"{prev:>6} -> {cur:>6}  simple {r:+.2%}  log {lr:+.4f}  growth {growth:.4f}")

years = len(prices) - 1
arith = sum(simple) / years
cagr = (prices[-1] / prices[0]) ** (1 / years) - 1
print("total simple return:", f"{prices[-1] / prices[0] - 1:+.2%}")
print("sum of log returns:", f"{sum(logs):+.4f}", "-> exp(sum)-1 =", f"{math.exp(sum(logs)) - 1:+.2%}")
print("arithmetic mean:", f"{arith:+.2%}")
print("CAGR (geometric mean):", f"{cagr:+.2%}")
print("log mean -> exp-1:", f"{math.exp(sum(logs) / years) - 1:+.2%}")
```

Output

```text
 10000 ->  15000  simple +50.00%  log +0.4055  growth 1.5000
 15000 ->   7500  simple -50.00%  log -0.6931  growth 0.7500
  7500 ->   9000  simple +20.00%  log +0.1823  growth 0.9000
total simple return: -10.00%
sum of log returns: -0.1054 -> exp(sum)-1 = -10.00%
arithmetic mean: +6.67%
CAGR (geometric mean): -3.45%
log mean -> exp-1: -3.45%
```

Over three years the money shrank by 10%. The only yearly average that agrees is CAGR (−3.45%), and starting from the log sum gives the same answer. The arithmetic mean (+6.67%) even has the wrong sign.

## Why it works

1. A return applies to **the money you have at that moment**. So joining periods together is not addition but multiplication by (1 + r).
2. The arithmetic mean assumes addition, so it drifts away from money that grows by multiplication. The bigger the swings, the more it overstates. "Arithmetic mean ≥ geometric mean" is an inequality that always holds.
3. Logarithms turn multiplication into addition. That's why log returns can be added, and turning the mean log return back with e gives exactly the CAGR.
4. CAGR is an imaginary smooth path, "as if it grew at the same rate every year". It matches the end value exactly and erases the path in between.

::: why
"+50% then −50%" is a loss because 1.5 × 0.5 = 0.75. In general (1 + x)(1 − x) = 1 − x², so equal-sized rises and falls always cost x². The ±10% from the opening question is 1 − 0.01 = 0.99, which is the 1% loss.
:::

## What this assumes

::: assume
The calculation assumes no dividends, fees or taxes, and no money added or taken out along the way. With dividends, look at the total return; with deposits and withdrawals, look at the money-weighted return.
:::

**Does real data agree?**

- **The parts that are always true**: "arithmetic mean ≥ geometric mean" and "sum of log returns = log of the growth factor" hold for any data at all.
- **The shortcut comes with conditions**: the textbook (Bodie, Kane and Marcus, Ch. 5) gives the approximation "geometric mean ≈ arithmetic mean − variance ÷ 2". Variance measures how far returns scatter around their mean. It works well for small returns and badly for big ones like ±50%.

```python
def check(rs):
    arith = sum(rs) / len(rs)
    var = sum((r - arith) ** 2 for r in rs) / len(rs)   # variance (population)
    g = 1.0
    for r in rs:
        g *= 1 + r
    geo = g ** (1 / len(rs)) - 1
    print(f"approx {arith - var / 2:+.4%}   actual {geo:+.4%}")

check([0.05, -0.03, 0.04, 0.01, -0.02])   # small returns
check([0.50, -0.50, 0.20])                # the example above
```

Output

```text
approx +0.9500%   actual +0.9505%
approx -2.1111%   actual -3.4511%
```

When the swings are large, multiply directly instead of using the shortcut.

**Other explanations.** On the same path, moving the start or end date changes the CAGR a lot. Measured from year 1 (₩15,000) to year 3 (₩9,000), this example's CAGR is −22.54%. So with any advertised yearly return, check "from when to when" before the number.

## Where it breaks

- **If the price hits zero**: the simple return is −100%, and the log return is ln(0), which is undefined (it heads to minus infinity). This is where log returns blow up on delisted stocks.
- **Periods shorter than a year**: stretching +5% over three months to a year gives 1.05⁴ − 1 = 21.55% with compounding, or 5% × 4 = 20% by simple multiplication. Say which one you mean.
- **Making up a −50% loss**: after halving, you need +100% to get back (0.5 × 2 = 1). The bigger the loss, the faster the needed recovery grows.
- **Small returns**: near 1%, as in ln(1.01) = 0.00995, simple and log returns are nearly equal. The difference only shows on big moves.

## Compared with

:::: compare
::: col
**Arithmetic mean (adding)**

Add the returns and divide. Use it to ask "how much did it usually move in a year?" It does not tell you how much the money actually grew. Here it's +6.67%.
:::
::: col
**CAGR (multiplying)**

Take the n-th root of the growth factor and subtract 1. Use it to ask "in the end, how many percent a year did it grow?" You need only the start price, the end price and the number of years. Here it's −3.45%.
:::
::::

Comparing with a prefix sum (a running total) makes the difference clear. Log returns can use a running total directly. To do the same with simple returns you need a running product, stacking by multiplication instead of addition.

::: fold
**If you know JavaScript**

`Math.log` is the natural logarithm, like Python's `math.log`. Both languages use the same 64-bit floating point numbers, so the digits match. Folding a list of returns with `reduce` and addition only gives you material for the arithmetic mean; the change in money comes from folding with multiplication.

```javascript
const rs = [0.5, -0.5, 0.2];
const sum = rs.reduce((a, r) => a + r, 0);
const growth = rs.reduce((g, r) => g * (1 + r), 1);
console.log(Math.log(1.5).toFixed(4), sum.toFixed(2), growth.toFixed(2), (growth ** (1 / 3) - 1).toFixed(4));
```

Output

```text
0.4055 0.20 0.90 -0.0345
```
:::

## Check yourself

::: check
A fund returned +30%, −20%, +30% and −20% over four years. Give the arithmetic mean and the CAGR, and say which one matches what happened to your account.

The arithmetic mean is +5%. The growth factor is 1.3 × 0.8 × 1.3 × 0.8 = 1.0816, so the CAGR is the fourth root of 1.0816 minus 1, about +1.98%. The account grew 8.16% in four years, and the CAGR is the one that matches.
:::

::: check
Why can log returns be added while simple returns can't? Explain it in your own words.

Returns apply to the money at that moment, so periods multiply. Logs turn products into sums, so the sum of log returns equals the overall log return. The sum of simple returns has no such link.
:::

::: check
Rebuild it without looking: write a function that takes a list of prices and prints the simple returns, the growth factor and the CAGR. What does the CAGR actually need?

Just three things: the start price, the end price and the number of periods. Raise (end ÷ start) to the power 1 ÷ periods and subtract 1. The prices in between don't affect the CAGR.
:::
