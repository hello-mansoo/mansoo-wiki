---
{
  "title": "Real interest rate and the Fisher equation",
  "summary": "Take inflation out of the rate printed on your bank statement and see how much more you can actually buy."
}
---
## Why bother?

Your savings account pays 3%, but prices rise 5%. Did you get richer?

The number in your account went up, but what you can buy a year later went down. Whether a rate is really high, whether saving really pays, whether a central bank's rate is squeezing or loosening the economy: you can only judge these with **the rate after taking inflation out**. That is the real interest rate.

## Names first

- **Nominal interest rate**: the rate written on your statement or contract: how many percent the amount of money grows.
- **Real interest rate**: how many percent what you can buy (your purchasing power) grows.
- **Fisher equation**: (1 + nominal rate) = (1 + real rate) × (1 + inflation). It is named after the economist Irving Fisher. When both are small, **real ≈ nominal − inflation** is a good rough guide.
- **Ex-ante real rate**: the nominal rate minus **expected** inflation. It is what borrowers and lenders use to decide.
- **Ex-post real rate**: the nominal rate minus the inflation that actually happened. You can only check it afterwards.
- **Neutral rate (r-star)**: the real rate that neither stimulates nor squeezes the economy. It can't be observed directly, so it is estimated with models.

As an analogy, the nominal rate is **the amount on your paycheck**, and the real rate is **how many shopping baskets that paycheck buys**. If prices rise faster than your pay, you get fewer baskets.

## Step by step

A deposit of 1,000,000 won, a 1-year nominal rate of 3%, and inflation of 5%. Think of prices as "the price of one shopping basket". At the start a basket costs 10,000 won, so the money buys 100 baskets. The rule: **money grows by (1 + nominal rate), prices by (1 + inflation), and what you can buy is money ÷ price.**

::: sketch
```json
{"caption": "3% nominal, 5% inflation: the account grows, but you can buy fewer baskets", "kind": "frames", "width": 640, "height": 470, "frames": [{"title": "now", "add": [{"id": "row0", "type": "text", "x": 20, "y": 54, "label": "account", "size": 18}, {"id": "row1", "type": "text", "x": 20, "y": 116, "label": "one basket", "size": 18}, {"id": "row2", "type": "text", "x": 20, "y": 178, "label": "baskets you can buy", "size": 18}, {"id": "mv", "type": "box", "x": 210, "y": 34, "w": 200, "h": 40, "label": "1,000,000 won", "size": 20}, {"id": "pv", "type": "box", "x": 210, "y": 96, "w": 200, "h": 40, "label": "10,000 won", "size": 20}, {"id": "uv", "type": "box", "x": 210, "y": 158, "w": 400, "h": 40, "label": "100.00", "tone": "blue", "fill": "hachure", "size": 20}], "note": "A deposit of **1,000,000 won**, and a basket costs 10,000 won. Today the money buys ==100 baskets==.", "guess": {"ask": "At 3% nominal, the account a year later?", "choices": ["1,030,000 won", "1,050,000 won"], "answer": ["1,030,000 won"]}}, {"title": "the account a year later", "add": [{"id": "mv", "type": "box", "x": 210, "y": 34, "w": 200, "h": 40, "label": "1,030,000 won", "tone": "red", "size": 20}, {"id": "mt", "type": "text", "x": 424, "y": 54, "label": "+3%", "tone": "red", "size": 18}], "note": "Over the year the 3% nominal rate takes the account to ==1,030,000 won==. By the number, you're 3% richer.", "guess": {"ask": "Prices rise 5%. One basket costs…", "choices": ["10,300 won", "10,500 won"], "answer": ["10,500 won"]}}, {"title": "the basket price a year later", "add": [{"id": "mv", "type": "box", "x": 210, "y": 34, "w": 200, "h": 40, "label": "1,030,000 won", "size": 20}, {"id": "mt", "type": "text", "x": 424, "y": 54, "label": "+3%", "size": 18}, {"id": "pv", "type": "box", "x": 210, "y": 96, "w": 200, "h": 40, "label": "10,500 won", "tone": "red", "size": 20}, {"id": "pt", "type": "text", "x": 424, "y": 116, "label": "+5%", "tone": "red", "size": 18}], "note": "Meanwhile prices rose 5%, so a basket now costs ==10,500 won==. Prices grew faster than your money.", "guess": {"ask": "Baskets you can buy a year later?", "choices": ["103", "100", "98.10"], "answer": ["98.10"]}}, {"title": "what you can buy", "add": [{"id": "pv", "type": "box", "x": 210, "y": 96, "w": 200, "h": 40, "label": "10,500 won", "size": 20}, {"id": "pt", "type": "text", "x": 424, "y": 116, "label": "+5%", "size": 18}, {"id": "uv", "type": "box", "x": 210, "y": 158, "w": 392.4, "h": 40, "label": "98.10", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ul", "type": "box", "x": 602.4, "y": 158, "w": 7.6, "h": 40, "tone": "red", "fill": "solid"}, {"id": "ut", "type": "text", "x": 538, "y": 216, "label": "−1.90", "tone": "red", "size": 18}], "note": "1,030,000 ÷ 10,500 = **98.10 baskets**. You can buy ==1.90 fewer baskets==: what you can buy was multiplied by 1.03 ÷ 1.05 = 0.981."}, {"title": "as rates", "add": [{"id": "zero", "type": "line", "x": 236, "y": 386, "x2": 606, "y2": 386}, {"id": "rb0", "type": "box", "x": 256, "y": 326, "w": 90, "h": 60, "tone": "blue", "fill": "hachure"}, {"id": "rv0", "type": "text", "x": 260, "y": 310, "label": "+3%", "tone": "blue", "size": 18}, {"id": "rn0", "type": "text", "x": 260, "y": 404, "label": "nominal", "size": 18}, {"id": "rb1", "type": "box", "x": 376, "y": 286, "w": 90, "h": 100, "tone": "yellow", "fill": "hachure"}, {"id": "rv1", "type": "text", "x": 380, "y": 270, "label": "+5%", "size": 18}, {"id": "rn1", "type": "text", "x": 380, "y": 404, "label": "inflation", "size": 18}, {"id": "rb2", "type": "box", "x": 496, "y": 386, "w": 90, "h": 38.1, "tone": "red", "fill": "hachure"}, {"id": "rv2", "type": "text", "x": 500, "y": 442.1, "label": "−1.905%", "tone": "red", "size": 18}, {"id": "rn2", "type": "text", "x": 500, "y": 370, "label": "real", "size": 18}, {"id": "ex", "type": "text", "x": 20, "y": 262, "label": "exact: 1.03 ÷ 1.05 − 1", "size": 18}, {"id": "ro", "type": "text", "x": 20, "y": 294, "label": "rough: 3% − 5% = −2%", "size": 18}], "note": "As rates: nominal +3%, inflation +5%, real ==−1.905%==. The rough rule (nominal − inflation) says −2%; the exact value is 1.03 ÷ 1.05 − 1.", "guess": {"ask": "Add a 15% tax on interest. The after-tax real rate?", "choices": ["above −1.905%", "below −1.905%"], "answer": ["below −1.905%"]}}, {"title": "with tax", "add": [{"id": "rb0", "type": "box", "x": 256, "y": 335, "w": 90, "h": 51, "tone": "red", "fill": "hachure"}, {"id": "rv0", "type": "text", "x": 260, "y": 319, "label": "+2.55%", "tone": "red", "size": 18}, {"id": "rn0", "type": "text", "x": 260, "y": 404, "label": "after tax", "size": 18}, {"id": "rb2", "type": "box", "x": 496, "y": 386, "w": 90, "h": 46.7, "tone": "red", "fill": "hachure"}, {"id": "rv2", "type": "text", "x": 500, "y": 450.7, "label": "−2.333%", "tone": "red", "size": 18}, {"id": "rn2", "type": "text", "x": 500, "y": 370, "label": "real, taxed", "size": 18}, {"id": "ex", "type": "text", "x": 20, "y": 262, "label": "15% tax (illustrative)", "size": 18}, {"id": "ro", "type": "text", "x": 20, "y": 294, "label": "tax is on interest", "size": 18}], "note": "Tax is charged on nominal interest. Assume a 15% tax rate and the after-tax nominal rate is **2.55%**, and the after-tax real rate ==−2.333%==: a bigger loss."}]}
```
:::

The top three rows are the account, the basket price and the number of baskets you can buy. The bars below show the same thing as rates. Red marks what changed in this frame.

```python
deposit, nominal, inflation = 1_000_000, 0.03, 0.05
price_now = 10_000                                  # price of one shopping basket
units_now = deposit / price_now
after = deposit * (1 + nominal)
price_next = price_now * (1 + inflation)
units_next = after / price_next
print(f"now: {deposit:,} won buys {units_now:.2f} baskets")
print(f"in a year: {after:,.0f} won, basket price {price_next:,.0f} won → {units_next:.2f} baskets")
print(f"real rate (exact): {(1 + nominal) / (1 + inflation) - 1:.3%}, rough (nominal − inflation): {nominal - inflation:.1%}")
tax = 0.15                                          # illustrative tax rate
after_tax = nominal * (1 - tax)
print(f"with a 15% tax: after-tax nominal {after_tax:.2%}, after-tax real {(1 + after_tax) / (1 + inflation) - 1:.3%}")
for n, p in [(0.10, 0.08), (0.02, -0.01)]:
    print(f"nominal {n:.0%}, inflation {p:+.0%} → real {(1 + n) / (1 + p) - 1:.2%}")
```

Output

```text
now: 1,000,000 won buys 100.00 baskets
in a year: 1,030,000 won, basket price 10,500 won → 98.10 baskets
real rate (exact): -1.905%, rough (nominal − inflation): -2.0%
with a 15% tax: after-tax nominal 2.55%, after-tax real -2.333%
nominal 10%, inflation +8% → real 1.85%
nominal 2%, inflation -1% → real 3.03%
```

Look at the last two lines. Even at a 10% nominal rate, 8% inflation leaves a real rate of only 1.85%; and even at 2% nominal, inflation of −1% (falling prices) gives a bigger real rate of 3.03%.

## Why it works

1. The point of money is, in the end, to buy goods and services. So "how much richer did I get" has to be measured in what you can buy, not in won.
2. Money grows by (1 + nominal) and prices by (1 + inflation), so what you can buy grows by (1 + nominal) ÷ (1 + inflation). The Fisher equation is that division, rearranged.
3. The same goes for borrowers. If prices rise faster than the rate, the real weight of what they must repay gets lighter. So a low real rate makes more people borrow to spend and invest, and a high one makes fewer. That is why a central bank's squeeze on the economy comes from the real rate, not the nominal one.

## What this assumes

::: assume
Real decisions use **expected** inflation, which can't be seen directly. It is estimated from surveys (household and expert inflation expectations) or from the gap between inflation-linked and ordinary government bond yields. Over long spans the data fit Fisher's idea fairly well. Fisher argued that when expected inflation rises, nominal rates rise with it, so the real rate stays roughly the same (the Fisher effect). Comparing high-inflation countries over long periods, nominal rates and inflation clearly tend to move together; over short periods, central bank policy and forecast errors make real rates swing a lot. There is another catch: saying "real rates are tight now" leans on an estimate of the neutral rate, and estimates such as Laubach-Williams, which the New York Fed publishes, differ from model to model and have wide error bands, so it is hard to be sure.
:::

**There is also a real rate you can see in markets.** Inflation-linked government bonds, whose principal and interest track prices (US TIPS, Korean inflation-linked treasury bonds), yield something close to the real rate markets set. But they trade thinly, so a liquidity premium gets mixed in.

## Where it breaks

- **The rough rule's error**: when inflation is high, "nominal − inflation" goes wrong. At 50% nominal and 40% inflation the rough answer is 10%, but the exact one is 1.5 ÷ 1.4 − 1 ≈ 7.1%.
- **Which inflation do you subtract?**: consumer prices, core prices or expected inflation each give a different real rate for the same day. Check what was subtracted.
- **Deflation**: when prices fall, even a 0% nominal rate is positive in real terms, so cutting rates to 0 may not loosen money enough.
- **Your inflation vs. the average**: if your spending differs from the average basket, your own real rate differs from the official figure.

## Check yourself

::: check
Your deposit pays 3% but prices rise 5%. Why is that a "loss"? Explain it in your own words with baskets.

Today 1,000,000 won buys 100 baskets; a year later 1,030,000 won buys only 98.1 baskets at 10,500 won each. The number in the account rose, but what you can buy fell by about 1.9%.
:::

::: check
Work it out without looking: with a 6% nominal rate and 2% inflation, what are the rough and exact real rates?

Roughly 4%; exactly 1.06 ÷ 1.02 − 1 ≈ 3.92%.
:::

::: check
Can the real rate fall even when a central bank raises its nominal policy rate?

Yes. If it raises the nominal rate by 1 percentage point while expected inflation rises by 2 points, the real rate falls by about 1 point. That is why, when inflation is climbing fast, the nominal rate has to rise by more than inflation to actually squeeze the economy.
:::
