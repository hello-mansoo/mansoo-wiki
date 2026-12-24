---
{
  "title": "Diversification and correlation",
  "summary": "Mix assets that don't move together and the mix swings less than each one alone. Correlation decides by how much."
}
---
## Why bother?

Put everything in one stock and that one company's accident (an earnings shock, a lawsuit, a delisting) becomes your whole account's accident. So are ten stocks safe?

Not necessarily. Ten assets that always move the same way are really about one. Only when you mix assets that move differently does one fall less, or even rise, while another drops, so the whole mix swings less. **How much it shrinks depends not on how many you hold but on how they correlate.**

## Names first

- **Diversification**: spreading money across several assets to make the mix (the portfolio) swing less.
- **Volatility**: the standard deviation of returns, the size of the swings. Written σ (sigma).
- **Covariance**: how much two returns are above or below their own means at the same time.
- **Correlation coefficient**: covariance divided by the product of the two standard deviations, scaled to between −1 and +1. Written with the Greek letter ρ (rho). +1 means always the same direction, 0 no straight-line relation, −1 always opposite.
- **Systematic risk**: risk from the whole market moving together. Mixing can't remove it.
- **Idiosyncratic risk**: risk that belongs to one company. Mixing shrinks it.

Think of an umbrella seller and an ice-cream seller. Back both, half and half, and rain or shine one of them sells well. Back two ice-cream sellers and a rainy day sinks them both.

## Step by step

Here are six monthly returns (%) for two assets, made up for the example. Both average 1%. A swings a lot, B a bit less, and the numbers were picked so their correlation is exactly 0. What happens if you put half in each?

| | Jan | Feb | Mar | Apr | May | Jun |
|---|---|---|---|---|---|---|
| A | +6 | −4 | +5 | −3 | +7 | −5 |
| B | +3 | +3 | −4 | −4 | +4 | +4 |

::: sketch
```json
{"caption": "Made-up assets A and B over six months, their 50:50 mix, and mix volatility by correlation and number of stocks", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "asset A", "add": [{"id": "zero", "type": "line", "x": 60, "y": 208, "x2": 690, "y2": 208}, {"id": "m0", "type": "text", "x": 90.5, "y": 334, "label": "Jan", "size": 18}, {"id": "m1", "type": "text", "x": 194.5, "y": 334, "label": "Feb", "size": 18}, {"id": "m2", "type": "text", "x": 298.5, "y": 334, "label": "Mar", "size": 18}, {"id": "m3", "type": "text", "x": 402.5, "y": 334, "label": "Apr", "size": 18}, {"id": "m4", "type": "text", "x": 506.5, "y": 334, "label": "May", "size": 18}, {"id": "m5", "type": "text", "x": 610.5, "y": 334, "label": "Jun", "size": 18}, {"id": "a0", "type": "box", "x": 60, "y": 106, "w": 24, "h": 102, "tone": "blue", "fill": "hachure"}, {"id": "a1", "type": "box", "x": 164, "y": 208, "w": 24, "h": 68, "tone": "blue", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 268, "y": 123, "w": 24, "h": 85, "tone": "blue", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 372, "y": 208, "w": 24, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 476, "y": 89, "w": 24, "h": 119, "tone": "blue", "fill": "hachure"}, {"id": "a5", "type": "box", "x": 580, "y": 208, "w": 24, "h": 85, "tone": "blue", "fill": "hachure"}, {"id": "qa", "type": "box", "x": 40, "y": 28, "w": 16, "h": 16, "tone": "blue", "fill": "hachure"}, {"id": "sa", "type": "text", "x": 64, "y": 36, "label": "A σ 5.55%", "size": 21}], "note": "Asset A's returns over six months. It swings from +7% to −5%, a ==volatility (σ) of 5.55%==. Its mean is 1%.", "guess": {"ask": "B swings less than A. B's σ?", "choices": ["3.90%", "5.55%", "7.00%"], "answer": ["3.90%"]}}, {"title": "asset B", "add": [{"id": "b0", "type": "box", "x": 92, "y": 157, "w": 24, "h": 51, "tone": "yellow", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 196, "y": 157, "w": 24, "h": 51, "tone": "yellow", "fill": "hachure"}, {"id": "b2", "type": "box", "x": 300, "y": 208, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "b3", "type": "box", "x": 404, "y": 208, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "b4", "type": "box", "x": 508, "y": 140, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "b5", "type": "box", "x": 612, "y": 140, "w": 24, "h": 68, "tone": "yellow", "fill": "hachure"}, {"id": "qb", "type": "box", "x": 230, "y": 28, "w": 16, "h": 16, "tone": "yellow", "fill": "solid"}, {"id": "sb", "type": "text", "x": 254, "y": 36, "label": "B σ 3.90%", "size": 21}], "note": "Asset B also averages 1% but swings less: **σ 3.90%**. Some months it rises with A, some months it goes the other way, so their ==correlation is 0==.", "guess": {"ask": "σ of the 50:50 mix?", "choices": ["4.7% (average σ)", "3.4%", "0%"], "answer": ["3.4%"]}}, {"title": "50:50 mix", "add": [{"id": "a0", "type": "box", "x": 60, "y": 106, "w": 24, "h": 102, "tone": "gray", "fill": "hachure"}, {"id": "a1", "type": "box", "x": 164, "y": 208, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 268, "y": 123, "w": 24, "h": 85, "tone": "gray", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 372, "y": 208, "w": 24, "h": 51, "tone": "gray", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 476, "y": 89, "w": 24, "h": 119, "tone": "gray", "fill": "hachure"}, {"id": "a5", "type": "box", "x": 580, "y": 208, "w": 24, "h": 85, "tone": "gray", "fill": "hachure"}, {"id": "b0", "type": "box", "x": 92, "y": 157, "w": 24, "h": 51, "tone": "gray", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 196, "y": 157, "w": 24, "h": 51, "tone": "gray", "fill": "hachure"}, {"id": "b2", "type": "box", "x": 300, "y": 208, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "b3", "type": "box", "x": 404, "y": 208, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "b4", "type": "box", "x": 508, "y": 140, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "b5", "type": "box", "x": 612, "y": 140, "w": 24, "h": 68, "tone": "gray", "fill": "hachure"}, {"id": "x0", "type": "box", "x": 124, "y": 131.5, "w": 24, "h": 76.5, "tone": "red", "fill": "solid"}, {"id": "x1", "type": "box", "x": 228, "y": 208, "w": 24, "h": 8.5, "tone": "red", "fill": "solid"}, {"id": "x2", "type": "box", "x": 332, "y": 199.5, "w": 24, "h": 8.5, "tone": "red", "fill": "solid"}, {"id": "x3", "type": "box", "x": 436, "y": 208, "w": 24, "h": 59.5, "tone": "red", "fill": "solid"}, {"id": "x4", "type": "box", "x": 540, "y": 114.5, "w": 24, "h": 93.5, "tone": "red", "fill": "solid"}, {"id": "x5", "type": "box", "x": 644, "y": 208, "w": 24, "h": 8.5, "tone": "red", "fill": "solid"}, {"id": "qa", "type": "box", "x": 40, "y": 28, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "qb", "type": "box", "x": 230, "y": 28, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "qm", "type": "box", "x": 420, "y": 28, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "sm", "type": "text", "x": 444, "y": 36, "label": "50:50 mix σ 3.39%", "tone": "red", "size": 21}], "note": "The 50:50 mix is each month's average of the two. They partly cancel each other, so ==σ is 3.39%==, below even the calmer B. The mean is still 1%.", "guess": {"ask": "20% and 30%, 50:50, correlation +1. Mix σ?", "choices": ["18%", "25%", "30%"], "answer": ["25%"]}}, {"title": "change ρ", "remove": ["zero", "m0", "m1", "m2", "m3", "m4", "m5", "a0", "a1", "a2", "a3", "a4", "a5", "b0", "b1", "b2", "b3", "b4", "b5", "x0", "x1", "x2", "x3", "x4", "x5", "qa", "sa", "qb", "sb", "qm", "sm"], "add": [{"id": "ph", "type": "text", "x": 40, "y": 40, "label": "20% and 30% volatility, 50:50: change only ρ", "size": 20}, {"id": "rl0", "type": "text", "x": 40, "y": 114, "label": "ρ +1.0", "size": 20}, {"id": "rb0", "type": "box", "x": 170, "y": 96, "w": 375, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "rv0", "type": "text", "x": 555, "y": 114, "label": "25.0%", "tone": "blue", "size": 21}, {"id": "rl1", "type": "text", "x": 40, "y": 178, "label": "ρ +0.5", "size": 20}, {"id": "rb1", "type": "box", "x": 170, "y": 160, "w": 326.9, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "rv1", "type": "text", "x": 506.9, "y": 178, "label": "21.8%", "size": 21}, {"id": "rl2", "type": "text", "x": 40, "y": 242, "label": "ρ +0.0", "size": 20}, {"id": "rb2", "type": "box", "x": 170, "y": 224, "w": 270.4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "rv2", "type": "text", "x": 450.4, "y": 242, "label": "18.0%", "tone": "red", "size": 21}, {"id": "rl3", "type": "text", "x": 40, "y": 306, "label": "ρ -1.0", "size": 20}, {"id": "rb3", "type": "box", "x": 170, "y": 288, "w": 75, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "rv3", "type": "text", "x": 255, "y": 306, "label": "5.0%", "size": 21}], "note": "By the formula, mixing 20% and 30% volatility 50:50 gives **25.0%** at correlation +1 (just the average), ==18.0% at 0==, and 5.0% at −1. The lower the correlation, the bigger the drop.", "guess": {"ask": "Mix 100 stocks with correlation 0.3. σ?", "choices": ["0%", "16.6%", "30%"], "answer": ["16.6%"]}}, {"title": "more stocks", "remove": ["ph", "rl0", "rb0", "rv0", "rl1", "rb1", "rv1", "rl2", "rb2", "rv2", "rl3", "rb3", "rv3"], "add": [{"id": "nh", "type": "text", "x": 40, "y": 40, "label": "n stocks, 30% volatility, correlation 0.3", "size": 20}, {"id": "nbase", "type": "line", "x": 50, "y": 350, "x2": 644, "y2": 350, "tone": "mute"}, {"id": "nb0", "type": "box", "x": 80, "y": 110, "w": 56, "h": 240, "tone": "blue", "fill": "hachure"}, {"id": "nv0", "type": "text", "x": 80.5, "y": 94, "label": "30.0%", "size": 19}, {"id": "nl0", "type": "text", "x": 102.4, "y": 372, "label": "1", "tone": "mute", "size": 18}, {"id": "nb1", "type": "box", "x": 180, "y": 156.5, "w": 56, "h": 193.5, "tone": "blue", "fill": "hachure"}, {"id": "nv1", "type": "text", "x": 180.5, "y": 140.5, "label": "24.2%", "size": 19}, {"id": "nl1", "type": "text", "x": 202.4, "y": 372, "label": "2", "tone": "mute", "size": 18}, {"id": "nb2", "type": "box", "x": 280, "y": 190.8, "w": 56, "h": 159.2, "tone": "blue", "fill": "hachure"}, {"id": "nv2", "type": "text", "x": 280.5, "y": 174.8, "label": "19.9%", "size": 19}, {"id": "nl2", "type": "text", "x": 302.4, "y": 372, "label": "5", "tone": "mute", "size": 18}, {"id": "nb3", "type": "box", "x": 380, "y": 204, "w": 56, "h": 146, "tone": "blue", "fill": "hachure"}, {"id": "nv3", "type": "text", "x": 380.5, "y": 188, "label": "18.2%", "size": 19}, {"id": "nl3", "type": "text", "x": 396.8, "y": 372, "label": "10", "tone": "mute", "size": 18}, {"id": "nb4", "type": "box", "x": 480, "y": 213.5, "w": 56, "h": 136.5, "tone": "blue", "fill": "hachure"}, {"id": "nv4", "type": "text", "x": 480.5, "y": 197.5, "label": "17.1%", "size": 19}, {"id": "nl4", "type": "text", "x": 496.8, "y": 372, "label": "30", "tone": "mute", "size": 18}, {"id": "nb5", "type": "box", "x": 580, "y": 217, "w": 56, "h": 133, "tone": "blue", "fill": "hachure"}, {"id": "nv5", "type": "text", "x": 580.5, "y": 201, "label": "16.6%", "size": 19}, {"id": "nl5", "type": "text", "x": 591.3, "y": 372, "label": "100", "tone": "mute", "size": 18}, {"id": "fl", "type": "line", "x": 50, "y": 218.5, "x2": 644, "y2": 218.5, "tone": "red"}, {"id": "ft", "type": "text", "x": 440, "y": 84, "label": "red line = floor 16.4%", "tone": "red", "size": 19}], "note": "Add equal-weight stocks with 30% volatility and correlation 0.3: 30.0% → 24.2% → … → 16.6%. No matter how many, it ==never falls below 16.4%==. What's left is the market's own risk."}]}
```
:::

The bars are each month's return, and the numbers on top are each one's volatility. The last two pictures come from the formula below.

```python
import statistics

a = [6, -4, 5, -3, 7, -5]          # made-up asset A, monthly returns (%)
b = [3, 3, -4, -4, 4, 4]           # made-up asset B, monthly returns (%)
mix = [(x + y) / 2 for x, y in zip(a, b)]   # the 50:50 mix

print("50:50 mix:", mix)
for name, r in (("A", a), ("B", b), ("mix", mix)):
    print(f"{name} mean {statistics.mean(r):.1f}%  volatility {statistics.stdev(r):.2f}%")
ma, mb = statistics.mean(a), statistics.mean(b)
cov = sum((x - ma) * (y - mb) for x, y in zip(a, b)) / (len(a) - 1)
print("covariance", cov, "-> correlation", cov / (statistics.stdev(a) * statistics.stdev(b)))
```

Output

```text
50:50 mix: [4.5, -0.5, 0.5, -3.5, 5.5, -0.5]
A mean 1.0%  volatility 5.55%
B mean 1.0%  volatility 3.90%
mix mean 1.0%  volatility 3.39%
covariance 0.0 -> correlation 0.0
```

The mix swings even less than B. Here is the general formula. With weights w1 and w2, volatilities σ1 and σ2, and correlation ρ:

`mix variance = (w1·σ1)² + (w2·σ2)² + 2·w1·w2·ρ·σ1·σ2`

Mix two assets with 20% and 30% volatility half and half, changing only the correlation; then mix n stocks in equal weights, each with 30% volatility and a correlation of 0.3 with the others.

```python
import math

s1, s2 = 0.20, 0.30        # example: yearly volatility of assets 1 and 2
w1, w2 = 0.5, 0.5          # half and half
for rho in (1.0, 0.5, 0.0, -1.0):
    var = (w1 * s1) ** 2 + (w2 * s2) ** 2 + 2 * w1 * w2 * rho * s1 * s2
    print(f"correlation {rho:+.1f} -> mix volatility {math.sqrt(var):.1%}")

s, rho = 0.30, 0.3         # example: 30% volatility each, correlation 0.3
for n in (1, 2, 5, 10, 30, 100):
    var = s * s / n + (1 - 1 / n) * rho * s * s     # n stocks, equal weights
    print(f"{n:>3} stocks -> {math.sqrt(var):.1%}")
print(f"limit (infinitely many) -> {math.sqrt(rho) * s:.1%}")
```

Output

```text
correlation +1.0 -> mix volatility 25.0%
correlation +0.5 -> mix volatility 21.8%
correlation +0.0 -> mix volatility 18.0%
correlation -1.0 -> mix volatility 5.0%
  1 stocks -> 30.0%
  2 stocks -> 24.2%
  5 stocks -> 19.9%
 10 stocks -> 18.2%
 30 stocks -> 17.1%
100 stocks -> 16.6%
limit (infinitely many) -> 16.4%
```

## Why it works

1. At correlation +1 the mix's volatility is just the weighted average (25%). Mixing removes nothing.
2. Below +1 the third term shrinks, so the mix swings less than the weighted average. At 0 it's 18%, less than holding only the calmer asset 1 (20%). That's also why the six-month mix (3.39%) swung less than B (3.90%).
3. Add more stocks and each one's own term (the first) fades as 1/n, but the shared term (ρ·σ²) stays. So this example never gets below 16.4% however many you add. That floor is systematic risk.

::: assume
**Assumptions**: Markowitz (1952) set out that investors should look not only at expected return but at the variance of the mix, and that the mix's variance depends on the covariances between assets. The formula above is the heart of it. Using it for the future assumes volatilities and correlations stay what they were.

**Do real data agree?** Using monthly data for five big stock markets from 1959 to 1996, Longin and Solnik (2001) reported that correlations between markets rise in falling markets but not in rising ones. Diversification can shrink just when you need it most.

**Another explanation**: correlations may look high because assets respond to the same causes (interest rates, the economy). Correlation records that things moved together; it doesn't say why.
:::

## Where it breaks

- **Correlation −1 almost never happens**: assets that always move in opposite directions are rare, and when they exist their expected returns tend to cancel out too.
- **Estimation error**: correlations measured over short periods jump around. The six-month example lands exactly on 0 only because the numbers were picked that way. Weights that were "optimal" for past correlations needn't be optimal ahead.
- **It only cuts the swings**: diversification doesn't guarantee returns. The expected return is the weighted average of what you mix. In the six-month example, A, B and the mix all averaged 1%.

## Check yourself

::: check
You mixed an asset with 30% volatility into one with 20%, and the mix swings less than 20%. How is that possible?

The two have a low correlation (0 in the example), so one partly cancels the other's swings. Half and half at correlation 0 gives 18%.
:::

::: check
Using the formula's two terms, explain why even 100 stocks don't bring volatility to zero.

Each stock's own variance term shrinks as 1/n and fades away, but the covariance term for stocks moving together (ρ·σ²) stays however large n gets. What remains is the risk of the market as a whole.
:::

::: check
Redo it without looking: two assets both have 10% volatility and a correlation of 0. What is the volatility of a 50:50 mix?

(0.5 × 10)² + (0.5 × 10)² = 50, and its square root is about 7.07%. The correlation term is 0, so it drops out.
:::
