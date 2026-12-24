---
{
  "title": "Beta and the capital asset pricing model (CAPM)",
  "summary": "How many % a stock moved on average when the market moved 1% (beta), and a model that pays only for that."
}
---
## Why bother?

A stock rose 10%. Was that the company doing well, or the whole market rising?

Sometimes you want to tell those apart. And to value a company you need a discount rate: "what yearly return would someone holding this stock demand?" Beta measures how much a stock moves together with the market, and the capital asset pricing model (CAPM) is a simple model that sets the expected return from that one number. It's simple, so it's widely used, but there's plenty of evidence that it fits real data poorly, so **use it knowing its assumptions**.

## Names first

- **Market return**: the return of the whole market. In practice a representative index stands in for it.
- **Beta**: the covariance of the stock's and the market's returns ÷ the variance of the market's returns. On average, how many % the stock moved when the market moved 1%. Written with the Greek letter β; the market's own beta is 1.
- **Risk-free rate**: the return you get with no fear of default. Usually a government bond yield stands in for it.
- **Market risk premium**: the market's expected return − the risk-free rate. The extra you want for taking on risk.
- **CAPM**: expected return = risk-free rate + beta × market risk premium.

Think of a dog on a walk. If for every step its owner (the market) takes, the dog (the stock) takes 1.25 steps on average, the beta is 1.25. The dog darting off sideways on its own doesn't show up in beta.

## Step by step

Here are six monthly returns (%), made up for the example.

| Month | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Market | +2 | −1 | +3 | −2 | +1 | +4 |
| Stock | +3 | 0 | +4 | −3 | −1 | +5 |

1. Find the market's and the stock's means.
2. Each month, multiply (market − market mean) × (stock − stock mean), add them up and divide by 5. That's the covariance.
3. Divide by the variance of the market's returns to get beta.
4. Put an assumed risk-free rate of 3% and an expected market return of 8% into the CAPM formula.

::: sketch
```json
{"caption": "Beta from six made-up months of market and stock returns, then placed on the CAPM line", "kind": "frames", "width": 840, "height": 440, "frames": [{"title": "six months as dots", "add": [{"id": "xax", "type": "line", "x": 94, "y": 250, "x2": 434, "y2": 250, "tone": "mute"}, {"id": "yax", "type": "line", "x": 224, "y": 384, "x2": 224, "y2": 52, "tone": "mute"}, {"id": "xat", "type": "text", "x": 279.9, "y": 412, "label": "market return (%)", "tone": "mute", "size": 18}, {"id": "yat", "type": "text", "x": 234, "y": 30, "label": "stock return (%)", "tone": "mute", "size": 18}, {"id": "d0", "type": "circle", "x": 304, "y": 154, "r": 8, "fill": "solid"}, {"id": "dl0", "type": "text", "x": 316, "y": 140, "label": "M1", "tone": "mute", "size": 18}, {"id": "d1", "type": "circle", "x": 184, "y": 250, "r": 8, "fill": "solid"}, {"id": "dl1", "type": "text", "x": 196, "y": 236, "label": "M2", "tone": "mute", "size": 18}, {"id": "d2", "type": "circle", "x": 344, "y": 122, "r": 8, "fill": "solid"}, {"id": "dl2", "type": "text", "x": 356, "y": 108, "label": "M3", "tone": "mute", "size": 18}, {"id": "d3", "type": "circle", "x": 144, "y": 346, "r": 8, "fill": "solid"}, {"id": "dl3", "type": "text", "x": 156, "y": 332, "label": "M4", "tone": "mute", "size": 18}, {"id": "d4", "type": "circle", "x": 264, "y": 282, "r": 8, "fill": "solid"}, {"id": "dl4", "type": "text", "x": 276, "y": 268, "label": "M5", "tone": "mute", "size": 18}, {"id": "d5", "type": "circle", "x": 384, "y": 90, "r": 8, "fill": "solid"}, {"id": "dl5", "type": "text", "x": 396, "y": 76, "label": "M6", "tone": "mute", "size": 18}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "one dot = one month", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "(market, stock) returns", "size": 20}], "note": "Each month's (market, stock) returns make one dot. When the market rose, the stock mostly rose too. The dots ==line up toward the upper right==.", "guess": {"ask": "The market's mean return?", "choices": ["1.17", "1.33", "2"], "answer": ["1.17"]}}, {"title": "the two means", "add": [{"id": "mmx", "type": "line", "x": 270.7, "y": 384, "x2": 270.7, "y2": 52, "tone": "blue"}, {"id": "msy", "type": "line", "x": 94, "y": 207.3, "x2": 434, "y2": 207.3, "tone": "blue"}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "market mean = 7 ÷ 6 = 1.17", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "stock mean = 8 ÷ 6 = 1.33", "tone": "red", "size": 20}], "note": "Find the two means and draw the blue lines: the market averaged **1.17%**, the stock **1.33%**. Where the lines cross is the middle of the cloud.", "guess": {"ask": "Month 4 (market −2, stock −3): its product...", "choices": ["adds to covariance", "subtracts from it"], "answer": ["adds to covariance"]}}, {"title": "same side or not", "add": [{"id": "d0", "type": "circle", "x": 304, "y": 154, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 184, "y": 250, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 344, "y": 122, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 144, "y": 346, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 264, "y": 282, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d5", "type": "circle", "x": 384, "y": 90, "r": 8, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "both above or both below", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "their means: all 6 months", "size": 20}, {"id": "p2", "type": "text", "x": 480, "y": 172, "label": "covariance = 33.67 ÷ 5", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 480, "y": 212, "label": "= 6.733", "tone": "red", "size": 20}, {"id": "p4", "type": "text", "x": 480, "y": 252, "label": "market variance = 5.367", "tone": "red", "size": 20}], "note": "For each month, multiply (market − market mean) × (stock − stock mean). It's + when both are above or both below their means. Here ==all six months are +==, summing to 33.67; divided by 5, the covariance is **6.733**.", "guess": {"ask": "Beta = 6.733 ÷ 5.367, about?", "choices": ["0.80", "1.255", "6.73"], "answer": ["1.255"]}}, {"title": "beta = the slope", "remove": ["p3", "p4"], "add": [{"id": "d0", "type": "circle", "x": 304, "y": 154, "r": 8, "fill": "solid"}, {"id": "d1", "type": "circle", "x": 184, "y": 250, "r": 8, "fill": "solid"}, {"id": "d2", "type": "circle", "x": 344, "y": 122, "r": 8, "fill": "solid"}, {"id": "d3", "type": "circle", "x": 144, "y": 346, "r": 8, "fill": "solid"}, {"id": "d4", "type": "circle", "x": 264, "y": 282, "r": 8, "fill": "solid"}, {"id": "d5", "type": "circle", "x": 384, "y": 90, "r": 8, "fill": "solid"}, {"id": "fit", "type": "line", "x": 104, "y": 374.6, "x2": 400, "y2": 77.5, "tone": "red"}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "beta = 6.733 ÷ 5.367", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "= 1.255", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 480, "y": 172, "label": "market 1% → stock ~1.25%", "tone": "red", "size": 20}], "note": "Divide the covariance by the market variance, 5.367: ==beta is 1.255==. That's the red line through the crossing point with slope 1.255. When the market moved 1%, the stock moved about 1.25% on average.", "guess": {"ask": "Risk-free 3%, market 8%: the stock's expected return?", "choices": ["8%", "9.27%", "12.5%"], "answer": ["9.27%"]}}, {"title": "the CAPM line", "remove": ["xax", "yax", "xat", "yat", "d0", "dl0", "d1", "dl1", "d2", "dl2", "d3", "dl3", "d4", "dl4", "d5", "dl5", "mmx", "msy", "fit"], "add": [{"id": "bxa", "type": "line", "x": 90, "y": 380, "x2": 420, "y2": 380, "tone": "mute"}, {"id": "bya", "type": "line", "x": 90, "y": 380, "x2": 90, "y2": 58, "tone": "mute"}, {"id": "bxt", "type": "text", "x": 380.4, "y": 404, "label": "beta", "tone": "mute", "size": 18}, {"id": "byt", "type": "text", "x": 100, "y": 50, "label": "expected return (%)", "tone": "mute", "size": 18}, {"id": "sml", "type": "line", "x": 90, "y": 296, "x2": 410, "y2": 72, "tone": "blue"}, {"id": "crf", "type": "circle", "x": 90, "y": 296, "r": 8, "fill": "solid"}, {"id": "trf", "type": "text", "x": 104, "y": 316, "label": "risk-free 3%", "size": 19}, {"id": "cmk", "type": "circle", "x": 290, "y": 156, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "tmk", "type": "text", "x": 304, "y": 174, "label": "market (beta 1) 8%", "tone": "blue", "size": 19}, {"id": "cst", "type": "circle", "x": 340.9, "y": 120.3, "r": 8, "tone": "red", "fill": "solid"}, {"id": "tst", "type": "text", "x": 94.9, "y": 102.3, "label": "stock (beta 1.255) 9.27%", "tone": "red", "size": 19}, {"id": "p0", "type": "text", "x": 480, "y": 252, "label": "expected return", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 292, "label": "= 3 + 1.255 × (8 − 3)", "size": 20}, {"id": "p2", "type": "text", "x": 480, "y": 332, "label": "= 9.27%", "tone": "red", "size": 20}], "note": "CAPM puts expected return on a straight line in beta. On the line through risk-free 3% (beta 0) and the market's 8% (beta 1), a beta of 1.255 gives ==9.27%==."}]}
```
:::

In the first four pictures each dot is one month: across is the market's return, up is the stock's. The last picture is the CAPM line: across is beta, up is expected return.

```python
import statistics

m = [2.0, -1.0, 3.0, -2.0, 1.0, 4.0]    # made-up market index, monthly returns (%)
s = [3.0, 0.0, 4.0, -3.0, -1.0, 5.0]    # made-up stock, monthly returns (%)

mm, ms = statistics.mean(m), statistics.mean(s)
cov = sum((x - mm) * (y - ms) for x, y in zip(m, s)) / (len(m) - 1)
var_m = statistics.variance(m)          # sample variance (n-1)
beta = cov / var_m
corr = cov / (statistics.stdev(m) * statistics.stdev(s))
print(f"covariance {cov:.3f}  market variance {var_m:.3f}  beta {beta:.3f}  correlation {corr:.3f}")

rf, market_expected = 3.0, 8.0          # assumed: risk-free 3%, expected market return 8% (yearly)
capm = rf + beta * (market_expected - rf)
print(f"CAPM expected return = {rf} + {beta:.3f} x ({market_expected} - {rf}) = {capm:.2f}%")
```

Output

```text
covariance 6.733  market variance 5.367  beta 1.255  correlation 0.925
CAPM expected return = 3.0 + 1.255 x (8.0 - 3.0) = 9.27%
```

When the market moved 1%, this stock moved about 1.25% on average, and CAPM puts its expected return at 9.27% a year.

## Why it works

1. As the diversification page showed, mixing many stocks makes each company's own risk cancel out, leaving only the part that moves with the market.
2. There's no reason to pay extra for bearing a risk (company risk) that anyone can remove for free.
3. So the reward attaches only to the risk you can't remove: how much you move with the market (beta). That's Sharpe's (1964) argument, and it makes expected return a straight line in beta.

::: assume
**Assumptions**: CAPM assumes every investor looks only at expected return and variance, has the same information and the same expectations, can borrow and lend any amount at the risk-free rate, and pays no taxes or trading costs.

**Do real data agree?** Fama and French (2004) sum up that CAPM is still widely used to estimate the cost of equity and to judge fund performance, but that its empirical record is poor enough to undermine those uses. They describe how, from the early tests on, the relation between beta and average return was positive but **flatter** than the model predicts: low-beta stocks earned more than predicted, and high-beta stocks less.

**Another explanation**: the same paper says the problem may lie in the model itself, or in the limits of measuring "the whole market" with a representative index. Multifactor models, which add factors such as company size or price relative to book value, try to fill that gap.
:::

## Where it breaks

- **It depends on the period and the index**: a six-month beta moves a lot when a few months change. Which index you call the market, and daily versus monthly data, also change the result.
- **Low beta doesn't mean safe**: beta sees only the part that moves with the market. A crash of the company alone (company risk) doesn't show up in beta.
- **Negative beta**: an asset that moves against the market has, under CAPM, an expected return below the risk-free rate, because it acts like insurance.
- **The inputs are assumptions**: a market risk premium like 8% − 3% is an estimate, not an observation. Change it by 1 percentage point and the expected return changes by beta times that.

## Check yourself

::: check
With beta 1.255, a risk-free rate of 3% and a market risk premium of 6%, what is the CAPM expected return?

3% + 1.255 × 6% = 10.53%.
:::

::: check
Use diversification to explain why CAPM says company-specific risk earns no reward.

Mix many stocks and the company-specific risks cancel out and almost vanish. Since anyone can remove that risk for free, the argument goes, the market has no reason to pay extra return for carrying it.
:::

::: check
Without looking, write a function that finds beta from two lists of returns. What goes on top and on the bottom?

On top, the covariance of the stock's and the market's returns; on the bottom, the variance of the market's returns. Both must divide by the same thing (n − 1) for the ratio to work.
:::
