---
{
  "title": "Volatility (standard deviation of returns)",
  "summary": "How far returns scatter around their average, measured as a standard deviation. It's the size of the swings, not their direction."
}
---
## Why bother?

Two stocks have exactly the same average return. One moves about 0.5% a day; the other swings 3% up and down. Are they the same?

No. The second can fall much further over the same stretch, and you're more likely to sell halfway because you can't stand the loss. Volatility puts "how big the swings are" into one number so you can compare. Risk management, deciding how much to buy at once, diversification and the losses of leveraged products all start from this number.

## Names first

- **Volatility**: the standard deviation of returns over equal periods. Written with the Greek letter σ (sigma).
- **Deviation**: how far one value is from the mean: value − mean.
- **Variance**: the average of the squared deviations.
- **Standard deviation**: the square root of the variance. How far values typically are from the mean, back in the original unit (%).
- **Sample standard deviation**: divide the sum of squared deviations by "the number of observations − 1", then take the square root. Use it when a few observations stand in for the whole. Python's `statistics.stdev` function does this.
- **Annualization**: multiplying daily volatility by √(trading days in a year) to get a yearly figure. 252 days is the usual convention, but the real count differs by market and year.

Think of two swings. Their average height is the same, but the one pushed harder travels further up and down. Volatility is a ruler for "how far from the average height it usually goes".

## Step by step

Here are six daily returns (%) for two stocks, made up for the example. Both average 0.20%.

| | Day 1 | Day 2 | Day 3 | Day 4 | Day 5 | Day 6 |
|---|---|---|---|---|---|---|
| A | +0.5 | −0.3 | +0.8 | −0.6 | +0.2 | +0.6 |
| B | +2.5 | −2.0 | +3.0 | −2.8 | +1.0 | −0.5 |

Let's work through stock B by hand: find the mean, measure the deviations, square and add them, divide, and take the square root.

::: sketch
```json
{"caption": "Working out the sample standard deviation of made-up stock B's six daily returns by hand", "kind": "frames", "width": 880, "height": 420, "frames": [{"title": "B's six days", "add": [{"id": "ax", "type": "text", "x": 24, "y": 34, "label": "daily return (%)", "tone": "mute", "size": 18}, {"id": "t3", "type": "text", "x": 24, "y": 94, "label": "+3", "tone": "mute", "size": 18}, {"id": "t0", "type": "text", "x": 24, "y": 214, "label": "0", "tone": "mute", "size": 18}, {"id": "tm3", "type": "text", "x": 24, "y": 334, "label": "−3", "tone": "mute", "size": 18}, {"id": "d0", "type": "text", "x": 72.9, "y": 394, "label": "day 1", "tone": "mute", "size": 18}, {"id": "d1", "type": "text", "x": 136.9, "y": 394, "label": "day 2", "tone": "mute", "size": 18}, {"id": "d2", "type": "text", "x": 200.9, "y": 394, "label": "day 3", "tone": "mute", "size": 18}, {"id": "d3", "type": "text", "x": 264.9, "y": 394, "label": "day 4", "tone": "mute", "size": 18}, {"id": "d4", "type": "text", "x": 328.9, "y": 394, "label": "day 5", "tone": "mute", "size": 18}, {"id": "d5", "type": "text", "x": 392.9, "y": 394, "label": "day 6", "tone": "mute", "size": 18}, {"id": "zero", "type": "line", "x": 66, "y": 214, "x2": 446, "y2": 214, "tone": "mute"}, {"id": "b0", "type": "circle", "x": 96, "y": 114, "r": 7, "fill": "solid"}, {"id": "b1", "type": "circle", "x": 160, "y": 294, "r": 7, "fill": "solid"}, {"id": "b2", "type": "circle", "x": 224, "y": 94, "r": 7, "fill": "solid"}, {"id": "b3", "type": "circle", "x": 288, "y": 326, "r": 7, "fill": "solid"}, {"id": "b4", "type": "circle", "x": 352, "y": 174, "r": 7, "fill": "solid"}, {"id": "b5", "type": "circle", "x": 416, "y": 234, "r": 7, "fill": "solid"}, {"id": "l0", "type": "text", "x": 106, "y": 94, "label": "+2.5", "size": 18}, {"id": "l1", "type": "text", "x": 170, "y": 314, "label": "−2.0", "size": 18}, {"id": "l2", "type": "text", "x": 234, "y": 74, "label": "+3.0", "size": 18}, {"id": "l3", "type": "text", "x": 298, "y": 346, "label": "−2.8", "size": 18}, {"id": "l4", "type": "text", "x": 362, "y": 154, "label": "+1.0", "size": 18}, {"id": "l5", "type": "text", "x": 426, "y": 254, "label": "−0.5", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "six returns (%)", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "+2.5, −2.0, +3.0", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "−2.8, +1.0, −0.5", "size": 20}], "note": "Made-up stock B's returns over six days. Up days and down days are mixed, ==moving 2 to 3% around zero==.", "guess": {"ask": "The six-day mean?", "choices": ["0", "0.2", "1.2"], "answer": ["0.2"]}}, {"title": "mean", "remove": ["zero"], "add": [{"id": "mean", "type": "line", "x": 66, "y": 206, "x2": 446, "y2": 206, "tone": "blue"}, {"id": "meant", "type": "text", "x": 452, "y": 206, "label": "mean 0.2", "tone": "blue", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "mean", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "= 1.2 ÷ 6", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "= 0.2", "tone": "red", "size": 20}], "note": "Add the six to get **1.2**, divide by 6: ==a mean of 0.2%==. The blue line is the mean.", "guess": {"ask": "Add up all deviations (value − mean)?", "choices": ["0", "1.2", "28.1"], "answer": ["0"]}}, {"title": "deviations", "add": [{"id": "l0", "type": "text", "x": 106, "y": 94, "label": "+2.3", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 170, "y": 314, "label": "−2.2", "tone": "red", "size": 18}, {"id": "l2", "type": "text", "x": 234, "y": 74, "label": "+2.8", "tone": "red", "size": 18}, {"id": "l3", "type": "text", "x": 298, "y": 346, "label": "−3.0", "tone": "red", "size": 18}, {"id": "l4", "type": "text", "x": 362, "y": 154, "label": "+0.8", "tone": "red", "size": 18}, {"id": "l5", "type": "text", "x": 426, "y": 254, "label": "−0.7", "tone": "red", "size": 18}, {"id": "dv0", "type": "line", "x": 96, "y": 206, "x2": 96, "y2": 114, "tone": "red"}, {"id": "dv1", "type": "line", "x": 160, "y": 206, "x2": 160, "y2": 294, "tone": "red"}, {"id": "dv2", "type": "line", "x": 224, "y": 206, "x2": 224, "y2": 94, "tone": "red"}, {"id": "dv3", "type": "line", "x": 288, "y": 206, "x2": 288, "y2": 326, "tone": "red"}, {"id": "dv4", "type": "line", "x": 352, "y": 206, "x2": 352, "y2": 174, "tone": "red"}, {"id": "dv5", "type": "line", "x": 416, "y": 206, "x2": 416, "y2": 234, "tone": "red"}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "deviation = value − mean", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "+2.3, −2.2, +2.8", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "−3.0, +0.8, −0.7", "size": 20}, {"id": "p3", "type": "text", "x": 580, "y": 212, "label": "sum = 0", "tone": "red", "size": 20}], "note": "Measure each dot's distance from the mean (its deviation), the red lines. Add the deviations as they are and ==the pluses and minuses cancel to 0==, so they can't measure spread directly.", "guess": {"ask": "Day 4's deviation −3.0, squared?", "choices": ["−9.00", "6.00", "9.00"], "answer": ["9.00"]}}, {"title": "square and add", "add": [{"id": "dv0", "type": "line", "x": 96, "y": 206, "x2": 96, "y2": 114, "tone": "mute"}, {"id": "dv1", "type": "line", "x": 160, "y": 206, "x2": 160, "y2": 294, "tone": "mute"}, {"id": "dv2", "type": "line", "x": 224, "y": 206, "x2": 224, "y2": 94, "tone": "mute"}, {"id": "dv3", "type": "line", "x": 288, "y": 206, "x2": 288, "y2": 326, "tone": "mute"}, {"id": "dv4", "type": "line", "x": 352, "y": 206, "x2": 352, "y2": 174, "tone": "mute"}, {"id": "dv5", "type": "line", "x": 416, "y": 206, "x2": 416, "y2": 234, "tone": "mute"}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "squared deviations", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "5.29 + 4.84 + 7.84", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "+ 9.00 + 0.64 + 0.49", "size": 20}, {"id": "p3", "type": "text", "x": 580, "y": 212, "label": "= 28.10", "tone": "red", "size": 20}], "note": "Squaring removes the sign and keeps the size. The squares add up to ==28.10==. Day 4, the farthest (−3.0), adds the most: **9.00**.", "guess": {"ask": "B's standard deviation?", "choices": ["0.55", "2.37", "5.62"], "answer": ["2.37"]}}, {"title": "divide, square root", "remove": ["l0", "l1", "l2", "l3", "l4", "l5", "dv0", "dv1", "dv2", "dv3", "dv4", "dv5", "p3"], "add": [{"id": "bu", "type": "line", "x": 66, "y": 111.2, "x2": 446, "y2": 111.2, "tone": "blue"}, {"id": "bd", "type": "line", "x": 66, "y": 300.8, "x2": 446, "y2": 300.8, "tone": "blue"}, {"id": "bt", "type": "text", "x": 452, "y": 111.2, "label": "mean ± 2.37", "tone": "blue", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "28.10 ÷ (6 − 1) = 5.62", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "√5.62 = 2.37", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "B's volatility 2.37%", "tone": "red", "size": 20}], "note": "Six days stand in for the whole, so divide by 6 − 1 = 5: a variance of **5.62**. Its square root is ==a standard deviation of 2.37%==. The two outer blue lines mark the mean ± 2.37.", "guess": {"ask": "A's standard deviation compared with B's?", "choices": ["smaller", "the same", "bigger"], "answer": ["smaller"]}}, {"title": "next to A", "add": [{"id": "b0", "type": "circle", "x": 96, "y": 114, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b1", "type": "circle", "x": 160, "y": 294, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b2", "type": "circle", "x": 224, "y": 94, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b3", "type": "circle", "x": 288, "y": 326, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b4", "type": "circle", "x": 352, "y": 174, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b5", "type": "circle", "x": 416, "y": 234, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "a0", "type": "circle", "x": 96, "y": 194, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a1", "type": "circle", "x": 160, "y": 226, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a2", "type": "circle", "x": 224, "y": 182, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a3", "type": "circle", "x": 288, "y": 238, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a4", "type": "circle", "x": 352, "y": 206, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a5", "type": "circle", "x": 416, "y": 190, "r": 6, "tone": "red", "fill": "solid"}, {"id": "at", "type": "text", "x": 250, "y": 34, "label": "red dots = A, gray dots = B", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "A 0.55% / B 2.37%", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "per year (× √252)", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "A 8.7% / B 37.6%", "tone": "red", "size": 20}], "note": "The same steps for A give **0.55%**. Both average 0.2%, but B swings over four times as much. Times √252, per year that's ==A 8.7%, B 37.6%==."}]}
```
:::

The dots are daily returns and the blue line across is the mean. The red vertical lines are the deviations, the distances from the mean.

```python
import math, statistics

a = [0.5, -0.3, 0.8, -0.6, 0.2, 0.6]     # made-up stock A, daily returns (%)
b = [2.5, -2.0, 3.0, -2.8, 1.0, -0.5]    # made-up stock B, daily returns (%)

for name, r in (("A", a), ("B", b)):
    mean = statistics.mean(r)
    sd = statistics.stdev(r)               # sample standard deviation (divide by n-1)
    print(f"{name}: mean {mean:.2f}%  daily volatility {sd:.2f}%  annualized (x√252) {sd * math.sqrt(252):.1f}%")

print("B reordered:", f"{statistics.stdev(sorted(b)):.2f}%")
print("population formula (divide by n), B:", f"{statistics.pstdev(b):.2f}%")
```

Output

```text
A: mean 0.20%  daily volatility 0.55%  annualized (x√252) 8.7%
B: mean 0.20%  daily volatility 2.37%  annualized (x√252) 37.6%
B reordered: 2.37%
population formula (divide by n), B: 2.16%
```

::: fold
**If you know JavaScript**

JavaScript has no built-in like `statistics.stdev`, so you write it yourself. Make sure you divide by `length - 1`.

```javascript
const b = [2.5, -2.0, 3.0, -2.8, 1.0, -0.5];
const mean = b.reduce((s, x) => s + x, 0) / b.length;
const sq = b.reduce((s, x) => s + (x - mean) ** 2, 0);
const sd = Math.sqrt(sq / (b.length - 1));   // sample standard deviation
console.log(mean.toFixed(2), sq.toFixed(2), sd.toFixed(2));
```

Output

```text
0.20 28.10 2.37
```
:::

## Why it works

1. **Why square**: add the deviations as they are and the pluses and minuses always cancel to 0. Squaring drops the sign and keeps the size. The final square root brings the unit back to %.
2. **Why multiply by √252**: if each day's return is independent and drawn from the same distribution, variances add up day by day (252-day variance = 252 × daily variance). The standard deviation is the square root of that, so it grows by √252.
3. **Why order doesn't matter**: the standard deviation looks only at the set of values, not their order. Whether the falls come bunched together or spread out doesn't show in volatility, which is why path measures like maximum drawdown exist.

::: assume
**Assumptions**: annualizing (× √252) assumes each day's return is independent and comes from the same distribution. Using one standard deviation as "the risk" also assumes swings up and swings down count the same.

**Do real data agree?** In a paper analyzing changes in speculative prices such as cotton, Mandelbrot (1963) wrote that large changes tend to be followed by large changes, of either sign, and small changes by small changes. Today this is called volatility clustering. It breaks the "independent days" assumption, so a figure scaled up by √252 can miss the real yearly swings.

**Another yardstick**: some measure risk not as "spread around the mean" but as "spread on the loss side" (downside deviation) or "how far it fell from a peak" (maximum drawdown). The same stocks can rank differently on risk depending on the yardstick.
:::

## Where it breaks

- **Up and down count the same**: +3% and −3% enter as the same amount of "risk". To look at the loss side only, use downside deviation.
- **Small samples**: volatility from a short record like six days swings a lot by chance. A big crash may just not be in the sample yet.
- **Say which formula**: the population formula (the `statistics.pstdev` function) gives a slightly smaller 2.16% for B. Different divisors can't be compared.
- **The trading days in a year**: 252 is a convention. When comparing with figures that used another count, convert to the same basis.

## Check yourself

::: check
A and B have the same mean. Why is B called "riskier"? Explain using what the standard deviation measures.

The standard deviation measures how far daily returns scatter from their mean. B strays ±2 to 3% from its 0.2% mean, so over the same period it can run into bigger losses.
:::

::: check
What is a daily volatility of 1% per year, roughly? What must be assumed for that to be right?

1% × √252 ≈ 15.9%. Each day's return must be independent and from the same distribution for the variances to add up day by day.
:::

::: check
Redo it without looking: find the sample standard deviation of returns +1, −1, +3, −3 by hand.

The mean is 0. The squared deviations are 1, 1, 9, 9, summing to 20. Divide by 4 − 1 = 3 for a variance of 6.67; the square root is about 2.58%.
:::
