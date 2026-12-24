---
{
  "title": "Price/earnings-to-growth ratio (PEG)",
  "summary": "The P/E divided by the expected earnings growth rate (in %): a rough way to put fast and slow growers on the same scale."
}
---
## Why bother?

One company has a P/E of 12, another a P/E of 40. Which one is cheaper?

On the numbers alone, the first. But if the second one's earnings grow 30% a year, the story changes within a few years: as earnings grow, the P/E at the same price falls. The PEG ratio divides the P/E by the expected earnings growth rate, to answer "how expensive is it once growth is counted?" with one number.

Peter Lynch made it popular in *One Up on Wall Street* with the rule of thumb that a fairly priced company has a P/E about equal to its earnings growth rate. It is a rule of thumb, not a formula derived from any theory.

## Names first

- **Price-to-earnings ratio (P/E, PER)**: share price ÷ earnings per share. How many years of this year's earnings you pay.
- **Earnings per share (EPS)**: net income divided by the number of shares, so one share's slice of a year's profit.
- **EPS growth rate**: how many % EPS grows in a year. People usually use a forecast for the next 3 to 5 years.
- **PEG (price/earnings-to-growth ratio)**: P/E ÷ growth rate, with the growth rate entered without the % sign. For 8%, divide by 8.

Think of pricing fruit trees. If P/E is "how many times this year's crop you pay", PEG divides that once more by "how fast the crop grows each year". A young tree may look pricey, but if its crop grows fast, it can look similar on PEG.

## Step by step

The valuation pages in this wiki use **Gana Electronics, a made-up example company** (not a real one). Its price is 30,000 won and its EPS is 2,500 won, so its P/E is 12. We **assume** EPS grows 8% a year for the next three years, and we keep the price where it is.

::: sketch
```json
{"caption": "Gana Electronics (made-up): price unchanged, EPS growing 8% a year; P/E and PEG", "kind": "frames", "width": 760, "height": 400, "frames": [{"title": "now", "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "price 30,000 won (unchanged)", "size": 20}, {"id": "leg", "type": "text", "x": 40, "y": 70, "label": "bars = EPS, number on top = P/E", "tone": "mute", "size": 18}, {"id": "base", "type": "line", "x": 36, "y": 320, "x2": 462, "y2": 320, "tone": "mute"}, {"id": "b0", "type": "box", "x": 48, "y": 169.2, "w": 72, "h": 150.8, "label": "2,500", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p0", "type": "text", "x": 71.6, "y": 147.2, "label": "12", "tone": "blue", "size": 20}, {"id": "y0", "type": "text", "x": 69.2, "y": 346, "label": "now", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 2,500 won", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "P/E = 30,000 ÷ 2,500", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 12", "tone": "blue", "size": 26}], "note": "A price of 30,000 won divided by EPS of 2,500 won is a **P/E of 12**. You pay 12 years' worth of this year's earnings.", "guess": {"ask": "EPS grows 8%. P/E after a year?", "choices": ["12", "11.11", "13"], "answer": ["11.11"]}}, {"title": "year 1", "add": [{"id": "p0", "type": "text", "x": 71.6, "y": 147.2, "label": "12", "size": 20}, {"id": "b1", "type": "box", "x": 158, "y": 157.1, "w": 72, "h": 162.9, "label": "2,700", "tone": "red", "fill": "hachure", "size": 18}, {"id": "p1", "type": "text", "x": 165.9, "y": 135.1, "label": "11.11", "tone": "red", "size": 20}, {"id": "y1", "type": "text", "x": 165.9, "y": 346, "label": "year 1", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 2,700 won", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "P/E = 30,000 ÷ 2,700", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 11.11", "tone": "red", "size": 26}], "note": "EPS grows 8% to **2,700 won**. The price is unchanged, so the P/E falls to ==11.11==."}, {"title": "year 2", "add": [{"id": "b1", "type": "box", "x": 158, "y": 157.1, "w": 72, "h": 162.9, "label": "2,700", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p1", "type": "text", "x": 165.9, "y": 135.1, "label": "11.11", "size": 20}, {"id": "b2", "type": "box", "x": 268, "y": 144.1, "w": 72, "h": 175.9, "label": "2,916", "tone": "red", "fill": "hachure", "size": 18}, {"id": "p2", "type": "text", "x": 275.9, "y": 122.1, "label": "10.29", "tone": "red", "size": 20}, {"id": "y2", "type": "text", "x": 275.9, "y": 346, "label": "year 2", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 2,916 won", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "P/E = 30,000 ÷ 2,916", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 10.29", "tone": "red", "size": 26}], "note": "Another 8%: **2,916 won**, and a P/E of ==10.29==. As earnings grow, the same price keeps getting cheaper.", "guess": {"ask": "Is the year-3 P/E above 9?", "choices": ["above 9", "below 9"], "answer": ["above 9"]}}, {"title": "year 3", "add": [{"id": "b2", "type": "box", "x": 268, "y": 144.1, "w": 72, "h": 175.9, "label": "2,916", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p2", "type": "text", "x": 275.9, "y": 122.1, "label": "10.29", "size": 20}, {"id": "b3", "type": "box", "x": 378, "y": 130, "w": 72, "h": 190, "label": "3,149", "tone": "red", "fill": "hachure", "size": 18}, {"id": "p3", "type": "text", "x": 392.1, "y": 108, "label": "9.53", "tone": "red", "size": 20}, {"id": "y3", "type": "text", "x": 385.9, "y": 346, "label": "year 3", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "EPS 3,149 won", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "P/E = 30,000 ÷ 3,149", "size": 20}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 9.53", "tone": "red", "size": 26}], "note": "In year 3 EPS is **3,149 won** and the P/E is ==9.53==. So a P/E of 12 today may not be that expensive for a fast grower.", "guess": {"ask": "Today's P/E of 12 divided by growth 8?", "choices": ["0.67", "1.5", "96"], "answer": ["1.5"]}}, {"title": "PEG", "add": [{"id": "b0", "type": "box", "x": 48, "y": 169.2, "w": 72, "h": 150.8, "label": "2,500", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p0", "type": "text", "x": 71.6, "y": 147.2, "label": "12", "size": 20, "tone": "mute"}, {"id": "b1", "type": "box", "x": 158, "y": 157.1, "w": 72, "h": 162.9, "label": "2,700", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p1", "type": "text", "x": 165.9, "y": 135.1, "label": "11.11", "size": 20, "tone": "mute"}, {"id": "b2", "type": "box", "x": 268, "y": 144.1, "w": 72, "h": 175.9, "label": "2,916", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p2", "type": "text", "x": 275.9, "y": 122.1, "label": "10.29", "size": 20, "tone": "mute"}, {"id": "b3", "type": "box", "x": 378, "y": 130, "w": 72, "h": 190, "label": "3,149", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "p3", "type": "text", "x": 392.1, "y": 108, "label": "9.53", "size": 20, "tone": "mute"}, {"id": "r1", "type": "text", "x": 490, "y": 120, "label": "PEG = P/E ÷ growth", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "= 12 ÷ 8", "size": 21}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "= 1.5", "tone": "red", "size": 26}], "note": "To fold that in at once, divide today's P/E by the expected growth rate (the number without %). 12 ÷ 8 = ==a PEG of 1.5==.", "guess": {"ask": "Change only the growth guess to 10%. PEG?", "choices": ["1.8", "1.5", "1.2"], "answer": ["1.2"]}}, {"title": "change the guess", "add": [{"id": "r1", "type": "text", "x": 490, "y": 120, "label": "growth 6% → 2.00", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 490, "y": 164, "label": "growth 8% → 1.50", "size": 21}, {"id": "r3", "type": "text", "x": 490, "y": 210, "label": "growth 10% → 1.20", "tone": "red", "size": 21}], "note": "Same price, but change only the growth guess to 6% or 10% and the PEG becomes **2.00** or **1.20**. The bottom is a forecast, so the number moves easily."}]}
```
:::

The bars are each year's EPS, and the number on top is the P/E at today's price (30,000 won). Red marks what changed in this step.

Here is the same arithmetic in code.

```python
price, eps, per = 30_000, 2_500, 12
for t in (1, 2, 3):                         # if EPS grows 8% a year, P/E at today's price?
    e = eps * 1.08 ** t
    print(f"year {t}: EPS {e:,.0f} won -> P/E {price / e:.2f}")
for g in (6, 8, 10):                        # expected yearly EPS growth (%)
    print(f"growth {g}% expected -> PEG {per / g:.2f}")
```

Output

```text
year 1: EPS 2,700 won -> P/E 11.11
year 2: EPS 2,916 won -> P/E 10.29
year 3: EPS 3,149 won -> P/E 9.53
growth 6% expected -> PEG 2.00
growth 8% expected -> PEG 1.50
growth 10% expected -> PEG 1.20
```

## Why it works

1. Even at an unchanged price, a growing EPS pulls the P/E down every year: 12 → 11.11 → 10.29 → 9.53.
2. The faster the growth, the faster the P/E falls, so a high P/E today may not be expensive.
3. PEG folds this in roughly, with one division: "P/E ÷ growth rate". A company with 8% growth at a P/E of 12 and one with 16% growth at a P/E of 24 both have a PEG of 1.5.

But does the P/E really rise in proportion to growth? Let's test it on a small model. Shareholders want 9% a year (the required return). For the first 5 years the company grows at the growth rate and pays out 40% of earnings; after that it grows 2% a year and reinvests only what that growth needs (each reinvested won earns 12.5% a year). These made-up companies differ only in their growth rate.

```python
def fair_per(g, r=0.09, payout=0.4, g2=0.02, roe=0.125, years=5):
    e, v = 1.0, 0.0                         # fair P/E of a company with EPS of 1
    for t in range(1, years + 1):
        e *= 1 + g
        v += e * payout / (1 + r) ** t      # present value of dividends in the 5 fast years
    tv = e * (1 + g2) * (1 - g2 / roe) / (r - g2)   # from year 6, 2% growth
    return v + tv / (1 + r) ** years

for g in (0.04, 0.08, 0.12, 0.16, 0.20):
    p = fair_per(g)
    print(f"growth {g:.0%} -> fair P/E {p:.1f}, PEG {p / (g * 100):.2f}")
```

Output

```text
growth 4% -> fair P/E 11.4, PEG 2.85
growth 8% -> fair P/E 13.6, PEG 1.70
growth 12% -> fair P/E 16.2, PEG 1.35
growth 16% -> fair P/E 19.1, PEG 1.20
growth 20% -> fair P/E 22.5, PEG 1.12
```

As growth rises from 4% to 20%, the model's fair PEG falls from 2.85 to 1.12. Fast growth lasts only so long, and far-off earnings are heavily discounted, so the P/E doesn't rise as fast as the growth rate.

::: assume
**Assumptions**: "A PEG of 1 is fair" assumes the P/E is proportional to growth, and that risk and the length of growth are the same for every company. The model above also rests on assumptions (a 9% required return, 5 fast years), so it is not evidence.

**Do real data agree?** In Damodaran's January 2026 US industry data, the whole market's PEG was 1.90 (expected growth over the next 5 years: 13.95%). The market as a whole traded well above a PEG of 1. Low expected growth went with high PEG: general utilities (6.91%) at 2.96 and tobacco (6.11%) at 3.24, while system and application software (22.76%) was at 1.65. That matches the model's direction: lower growth, higher PEG. But semiconductors expected 22.88% growth and still had a PEG of 2.13, so growth alone doesn't explain everything.

**Another explanation**: regional banks had expected growth of 13.96% and a PEG of 0.90. You could read that as "cheap", but the market may see banks' risk differently, or simply trust the growth forecast less. PEG alone can't tell these apart.
:::

## Where it breaks

- **Growth is a forecast**: the bottom of the ratio is its least certain number. Between 6% and 10%, the PEG splits into 2.0 and 1.2. The price stays put, yet a new forecast alone makes the stock look "cheaper".
- **The starting EPS**: Gana Electronics' EPS of 2,500 won includes a one-off gain from selling land. Use the adjusted EPS of 2,100 won without it, and the P/E is about 14.29 and the PEG about 1.79.
- **Zero or negative growth, or losses**: divide by zero and there is no answer; divide by a negative number and the meaning flips.
- **The top of the cycle**: plug in boom-time growth and the PEG looks cheap, until earnings turn and it suddenly looks expensive.
- **Risk and the length of growth are left out**: made-up Dara Soft (P/E 40, assumed 30% growth) has a PEG of about 1.33, and made-up Maba Bank (P/E 5, assumed 2% growth) a PEG of 2.5. The bank looks more expensive, but PEG always comes out high for slow-growth industries like this.

## Check yourself

::: check
If the growth forecast for Gana Electronics changes from 8% to 10%, what is the PEG? Why does it look "cheaper" when the price hasn't moved?

12 ÷ 10 = 1.2. The price is the same, but the forecast at the bottom changed. A change in PEG can come from a change in forecasts, not in price.
:::

::: check
In the model, why does the fair PEG fall as growth rises? Explain it in your own words.

The P/E isn't proportional to growth. Fast growth lasts a limited time and far-off earnings are heavily discounted, so the P/E rises more slowly than the growth rate. That makes P/E ÷ growth smaller and smaller.
:::

::: check
Redo it without looking: price 30,000 won, EPS 2,500 won, EPS growing 8% a year. What is the P/E two years from now?

EPS in two years is 2,500 × 1.08 × 1.08 = 2,916 won, so the P/E is 30,000 ÷ 2,916 ≈ 10.29.
:::
