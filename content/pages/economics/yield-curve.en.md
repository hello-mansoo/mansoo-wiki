---
{
  "title": "Yield curve and term spread",
  "summary": "Government bond yields across maturities, joined into one line. Its shape carries what markets expect for future rates and the economy."
}
---
## Why bother?

You see a headline like "yield curve inverts, recession signal". What flipped, and why would that be a signal?

Lending money for 1 year and for 10 years pays different rates. The difference holds what markets expect for future rates, which means future growth and inflation. Join the yields for each maturity into one line and you can read, at a glance, the forecast that countless investors have put money on.

## Names first

- **Yield curve**: a line joining the yields of one issuer's bonds (usually the government's), with maturity across and yield up. It is also called **the term structure of interest rates**.
- **Normal curve**: longer maturities pay more, so the line rises to the right.
- **Flat and inverted**: flat when yields are about the same at every maturity, inverted when short maturities pay more.
- **Term spread**: long yield − short yield. In the US people often watch 10-year − 3-month and 10-year − 2-year.
- **Expectations hypothesis**: the idea that a long yield equals the compounded average of the short rates expected over its life.
- **Term premium**: extra pay for having money tied up for a long time (the risk that rates change meanwhile). It is usually thought to grow with maturity.

As an analogy, a long yield is **a season ticket that prepays all the 1-year bus fares ahead**. If you expect fares to fall, the season ticket is cheaper than today's fare.

## Step by step

Let's build 1-, 2- and 3-year yields with the expectations hypothesis. The rule: **rolling money once at a long yield = rolling it year after year at the expected 1-year rates, for the same number of years.** For example, (1 + the 2-year yield)² = (1 + this year's 1-year rate) × (1 + next year's 1-year rate). On top, add a term premium of 0.2 point per year of maturity (an illustrative value).

At the start, markets expect the 1-year rate to stay at 3%. Then the expectations change; watch what happens to the curve.

::: sketch
```json
{"caption": "As expectations change, the 1-, 2-, 3-year curve flattens, then inverts (term premium 0.2 pt per year)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "normal curve", "add": [{"id": "ax", "type": "line", "x": 90, "y": 380, "x2": 560, "y2": 380}, {"id": "ay", "type": "line", "x": 90, "y": 380, "x2": 90, "y2": 120}, {"id": "m0", "type": "text", "x": 158, "y": 404, "label": "1y", "size": 18}, {"id": "m1", "type": "text", "x": 318, "y": 404, "label": "2y", "size": 18}, {"id": "m2", "type": "text", "x": 478, "y": 404, "label": "3y", "size": 18}, {"id": "mt", "type": "text", "x": 20, "y": 404, "label": "maturity", "tone": "gray", "size": 18}, {"id": "r0", "type": "text", "x": 22, "y": 334.3, "label": "3.0%", "size": 18}, {"id": "r1", "type": "text", "x": 22, "y": 245, "label": "3.5%", "size": 18}, {"id": "r2", "type": "text", "x": 22, "y": 155.7, "label": "4.0%", "size": 18}, {"id": "tk0", "type": "line", "x": 84, "y": 334.3, "x2": 90, "y2": 334.3}, {"id": "tk1", "type": "line", "x": 84, "y": 245, "x2": 90, "y2": 245}, {"id": "tk2", "type": "line", "x": 84, "y": 155.7, "x2": 90, "y2": 155.7}, {"id": "head", "type": "text", "x": 20, "y": 30, "label": "hold expected: 3% → 3% → 3%", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3y − 1y = +0.4 pt", "tone": "red", "size": 20}, {"id": "np0", "type": "circle", "x": 170, "y": 334.3, "r": 7, "tone": "red", "fill": "solid"}, {"id": "nv0", "type": "text", "x": 182, "y": 316.3, "label": "3.0%", "tone": "red", "size": 18}, {"id": "np1", "type": "circle", "x": 330, "y": 298.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "nv1", "type": "text", "x": 342, "y": 280.6, "label": "3.2%", "tone": "red", "size": 18}, {"id": "np2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "nv2", "type": "text", "x": 502, "y": 244.9, "label": "3.4%", "tone": "red", "size": 18}, {"id": "ns0", "type": "line", "x": 170, "y": 334.3, "x2": 330, "y2": 298.6, "tone": "red"}, {"id": "ns1", "type": "line", "x": 330, "y": 298.6, "x2": 490, "y2": 262.9, "tone": "red"}], "note": "Markets expect the 1-year rate to stay at 3%. Expectations alone would give a flat line, but the term premium lifts the 1-, 2-, 3-year yields to **3.0 → 3.2 → 3.4%**. It rises to the right: a ==normal curve==.", "guess": {"ask": "Hike now, trim a little later. The curve…", "choices": ["steepens", "flattens", "inverts"], "answer": ["flattens"]}}, {"title": "it flattens", "remove": ["nv0", "nv1", "nv2"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "hike, then trim: 3.4 → 3.2 → 3.0%", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3y − 1y = +0.2 pt", "tone": "red", "size": 20}, {"id": "np0", "type": "circle", "x": 170, "y": 334.3, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "np1", "type": "circle", "x": 330, "y": 298.6, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "np2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "ns0", "type": "line", "x": 170, "y": 334.3, "x2": 330, "y2": 298.6, "tone": "gray"}, {"id": "ns1", "type": "line", "x": 330, "y": 298.6, "x2": 490, "y2": 262.9, "tone": "gray"}, {"id": "fp0", "type": "circle", "x": 170, "y": 262.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "fv0", "type": "text", "x": 182, "y": 244.9, "label": "3.4%", "tone": "red", "size": 18}, {"id": "fp1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "red", "fill": "solid"}, {"id": "fv1", "type": "text", "x": 342, "y": 227, "label": "3.5%", "tone": "red", "size": 18}, {"id": "fp2", "type": "circle", "x": 490, "y": 227.1, "r": 7, "tone": "red", "fill": "solid"}, {"id": "fv2", "type": "text", "x": 502, "y": 209.1, "label": "3.6%", "tone": "red", "size": 18}, {"id": "fs0", "type": "line", "x": 170, "y": 262.9, "x2": 330, "y2": 245, "tone": "red"}, {"id": "fs1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 227.1, "tone": "red"}], "note": "Now markets expect the central bank to raise rates now and trim them a little later. The 1-year yield jumps to 3.4% and the 3-year is 3.6%. The 3y − 1y spread shrinks **from +0.4 to +0.2 pt**: ==the curve flattens==.", "guess": {"ask": "Expect big cuts, 4% → 3% → 2%. The curve is…", "choices": ["normal", "flat", "inverted"], "answer": ["inverted"]}}, {"title": "it inverts", "remove": ["fv0", "fv1", "fv2"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "big cuts: 4% → 3% → 2%", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3y − 1y = −0.6 pt", "tone": "red", "size": 20}, {"id": "fp0", "type": "circle", "x": 170, "y": 262.9, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp2", "type": "circle", "x": 490, "y": 227.1, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fs0", "type": "line", "x": 170, "y": 262.9, "x2": 330, "y2": 245, "tone": "gray"}, {"id": "fs1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 227.1, "tone": "gray"}, {"id": "ip0", "type": "circle", "x": 170, "y": 155.7, "r": 7, "tone": "red", "fill": "solid"}, {"id": "iv0", "type": "text", "x": 182, "y": 137.7, "label": "4.0%", "tone": "red", "size": 18}, {"id": "ip1", "type": "circle", "x": 330, "y": 209.3, "r": 7, "tone": "red", "fill": "solid"}, {"id": "iv1", "type": "text", "x": 342, "y": 191.3, "label": "3.7%", "tone": "red", "size": 18}, {"id": "ip2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "iv2", "type": "text", "x": 502, "y": 244.9, "label": "3.4%", "tone": "red", "size": 18}, {"id": "is0", "type": "line", "x": 170, "y": 155.7, "x2": 330, "y2": 209.3, "tone": "red"}, {"id": "is1", "type": "line", "x": 330, "y": 209.3, "x2": 490, "y2": 262.9, "tone": "red"}], "note": "Markets expect the economy to cool and the 1-year rate to fall 4% → 3% → 2%. The 3-year yield (3.4%) is below the 1-year (4.0%). The spread is **−0.6 pt**: ==the curve has inverted==.", "guess": {"ask": "Take out the premium. The 3-year yield?", "choices": ["3.0%", "3.4%", "3.8%"], "answer": ["3.0%"]}}, {"title": "without the premium", "remove": ["np0", "np1", "np2", "ns0", "ns1", "fp0", "fp1", "fp2", "fs0", "fs1", "iv0", "iv1", "iv2"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "big cuts, premium taken out", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3y − 1y = −1.0 pt", "tone": "blue", "size": 20}, {"id": "ep0", "type": "circle", "x": 170, "y": 155.7, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ev0", "type": "text", "x": 182, "y": 137.7, "label": "4.0%", "tone": "blue", "size": 18}, {"id": "ep1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ev1", "type": "text", "x": 272, "y": 265, "label": "3.5%", "tone": "blue", "size": 18}, {"id": "ep2", "type": "circle", "x": 490, "y": 334.3, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ev2", "type": "text", "x": 432, "y": 354.3, "label": "3.0%", "tone": "blue", "size": 18}, {"id": "es0", "type": "line", "x": 170, "y": 155.7, "x2": 330, "y2": 245, "tone": "blue"}, {"id": "es1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 334.3, "tone": "blue"}, {"id": "pa1", "type": "arrow", "x": 314, "y": 241, "x2": 314, "y2": 215.3, "tone": "red"}, {"id": "pa2", "type": "arrow", "x": 474, "y": 330.3, "x2": 474, "y2": 268.9, "tone": "red"}, {"id": "pt", "type": "text", "x": 20, "y": 94, "label": "red line = blue line + premium (2y +0.2, 3y +0.4 pt)", "tone": "red", "size": 18}], "note": "The blue line is the curve from expectations alone (4.0 → 3.5 → 3.0%). Add the premium of **+0.2 and +0.4 pt** and it is still inverted. An inversion means expecting ==cuts big enough to beat the premium==."}, {"title": "three curves", "remove": ["spr", "ep0", "ev0", "ep1", "ev1", "ep2", "ev2", "es0", "es1", "pa1", "pa2", "pt"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "three curves side by side", "size": 20}, {"id": "np0", "type": "circle", "x": 170, "y": 334.3, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "np1", "type": "circle", "x": 330, "y": 298.6, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "np2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ns0", "type": "line", "x": 170, "y": 334.3, "x2": 330, "y2": 298.6, "tone": "blue"}, {"id": "ns1", "type": "line", "x": 330, "y": 298.6, "x2": 490, "y2": 262.9, "tone": "blue"}, {"id": "fp0", "type": "circle", "x": 170, "y": 262.9, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp2", "type": "circle", "x": 490, "y": 227.1, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fs0", "type": "line", "x": 170, "y": 262.9, "x2": 330, "y2": 245, "tone": "gray"}, {"id": "fs1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 227.1, "tone": "gray"}, {"id": "lg0", "type": "text", "x": 400, "y": 34, "label": "normal +0.4 pt", "tone": "blue", "size": 18}, {"id": "lg1", "type": "text", "x": 400, "y": 62, "label": "flat +0.2 pt", "tone": "gray", "size": 18}, {"id": "lg2", "type": "text", "x": 400, "y": 90, "label": "inverted −0.6 pt", "tone": "red", "size": 18}], "note": "Changing only the expectations took the curve from normal to flat to inverted. The 3y − 1y spread went ==+0.4 → +0.2 → −0.6 pt==, shrinking and then turning negative. Expect rates to keep rising and the curve steepens instead (+1.4 pt)."}]}
```
:::

The red line is the curve now; gray lines are the curves from earlier steps. If the 3-year yield − the 1-year yield is positive the curve is normal, near 0 it is flat, and negative it is inverted.

```python
def curve(expected_1y, premium=0.2):
    out, growth = [], 1.0
    for n, r in enumerate(expected_1y, 1):
        growth *= 1 + r / 100                    # rolling a 1-year loan n times
        y = (growth ** (1 / n) - 1) * 100        # the n-year yield (per year) with the same result
        out.append(round(y + premium * (n - 1), 2))
    return out

for name, expected in [("hold", [3, 3, 3]), ("hike, then trim", [3.4, 3.2, 3.0]),
                       ("big cuts", [4, 3, 2]), ("keep hiking", [2, 3, 4])]:
    c = curve(expected)
    print(f"{name} {expected}: {c}, 3y - 1y = {c[2] - c[0]:+.1f} pt")
print("big cuts, no premium:", curve([4, 3, 2], premium=0))
```

Output

```text
hold [3, 3, 3]: [3.0, 3.2, 3.4], 3y - 1y = +0.4 pt
hike, then trim [3.4, 3.2, 3.0]: [3.4, 3.5, 3.6], 3y - 1y = +0.2 pt
big cuts [4, 3, 2]: [4.0, 3.7, 3.4], 3y - 1y = -0.6 pt
keep hiking [2, 3, 4]: [2.0, 2.7, 3.4], 3y - 1y = +1.4 pt
big cuts, no premium: [4.0, 3.5, 3.0]
```

If markets expect rates to keep rising, the curve goes the other way and steepens (+1.4 points). An inversion says "markets expect cuts big enough to beat the premium".

## Why it works

1. There are two ways to invest money for 2 years: "one 2-year bond" or "two 1-year bonds in a row". If one clearly paid more, everyone would pile in and prices would adjust, so yields settle where the expected returns match.
2. So long yields contain expectations of future short rates.
3. Central banks cut rates when the economy weakens. Markets expecting big cuts means markets expecting a slowdown. That is why an inversion reads as a recession signal.

## What this assumes

::: assume
The expectations hypothesis assumes investors care only about expected return, whatever the maturity, and that the term premium is small or steady. In reality the term premium changes a lot over time and can't be seen directly, so it is estimated with models. The data back the forecasting power fairly well. Estrella and Mishkin (1996) reported that the US 10-year − 3-month spread predicted recessions 2–6 quarters ahead clearly better than other financial and macro indicators, and the New York Fed still uses this spread to compute and publish **the probability of a US recession 12 months ahead**. There is another explanation too. When a central bank buys long bonds in bulk (quantitative easing), or pension funds and insurers buy lots of long bonds, the term premium is squeezed and long yields fall. Then an inversion may reflect supply and demand for bonds more than a recession forecast.
:::

**The 2022–2024 inversion**: computed from the Fed's H.15 daily Treasury yields, the US 10-year − 2-year spread was negative without a break from 6 July 2022 to 26 August 2024, and the 10-year − 3-month spread from 25 October 2022 to 12 December 2024. The 10-year − 3-month spread then turned negative again several times between February and October 2025, and has been positive since 17 October 2025. It was a historically long inversion, yet the latest peak in the chronology of the National Bureau of Economic Research (NBER), which dates US business cycles, is still February 2020 (checked 2026-12-21). With no recession dated so far, it became a candidate counterexample to "an inversion always leads to a recession". NBER dates come late, so check again.

## Where it breaks

- **The timing jumps around**: the gap between an inversion and a recession isn't steady. You can't say "a recession comes so many months after an inversion".
- **Few cases**: the US has had only a handful of recessions in decades, so the forecasting statistics rest on few events.
- **Countries differ**: in an economy driven heavily by the outside world, like Korea, there is no guarantee that the domestic spread signals as clearly as in the US. Korea's composite leading index includes the term spread only as one of its components.
- **Which two maturities?**: the 10-year − 2-year and 10-year − 3-month spreads started and ended their inversions at different times. Always say which pair you mean.

## Check yourself

::: check
Work it out without looking: this year's 1-year rate is 5% and next year's is expected at 3%. Under the expectations hypothesis, what is the 2-year yield roughly, and what shape is the curve?

The square root of (1.05 × 1.03), minus 1, is about 3.995%. That is below the 1-year rate of 5%, so the curve is inverted.
:::

::: check
Explain in your own words why an inverted curve reads as a recession signal, tying it to what central banks do.

Long yields contain expectations of future short rates. A long yield below the short one means markets expect rate cuts, and central banks usually cut when the economy weakens, so it reads as an expected slowdown.
:::

::: check
Name one way the curve can invert for a reason other than an expected recession.

If quantitative easing or pension and insurance demand for long bonds pushes their prices up (yields down) and shrinks the term premium, the curve can flatten or invert regardless of the economic outlook.
:::
