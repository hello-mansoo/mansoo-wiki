---
{
  "title": "Withdrawal timing and methods",
  "summary": "After 55, how many years you spread pension-account withdrawals over, within the annual pension limit, changes the tax."
}
---
## Why bother?

You've turned 55. Take the 100 million won in your pension account all at once, or spread it over 10 or 20 years?

Pension account money can come out after 55, but the tax depends on **how much you take each year, and over how many years**. Take a lot at once and part of it becomes a non-pension withdrawal at a higher rate; spread it out longer and the tax on severance is cut further. Planning how you receive it is planning your tax.

## Names first

- **Conditions for a pension withdrawal**: apply to the financial company to start pension payments after 55, with at least five years since the account was opened, and take no more than the annual pension limit (Income Tax Act Enforcement Decree art. 40-2(3)). An account holding severance skips the five-year condition.
- **Annual pension limit**: start-of-year value ÷ (11 − pension year) × 120%. Anything taken above it counts as a non-pension withdrawal (same article, (3)3 and (5)).
- **Pension year**: the count that makes the first year you could take a pension year 1. From year 11 the limit formula no longer applies (same article, (4)). Accounts opened before 1 March 2013 start counting at year 6.
- **Years a pension is actually received**: a count of the years you actually received a pension. The severance discount (taxed at 70% up to year 10, 60% up to year 20, 50% after) depends on this count (Enforcement Decree art. 187-3). It is a different number from the pension year.

As an analogy, the annual pension limit is a tap's maximum flow. Even fully open, only so much can come out in a year, and anything you pump out beyond that is taxed at a higher rate.

## Step by step

Two calculations (unit: 10,000 won; returns assumed 0%). (1) How does an account worth 100 million won shrink if you take the limit every year? (2) What is the tax on severance of 100 million won (original effective retirement income tax rate 1.12%, the same rate as the 20-year example on the retirement income tax page) spread over different numbers of years?

::: sketch
```json
{"caption": "A 100-million-won account drawn down by the annual pension limit, and the tax by payout length (unit: 10,000 won)", "kind": "frames", "width": 720, "height": 460, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Year 1 · value 10,000", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "limit = start-of-year value ÷ (11 − pension year) × 120%", "size": 20}, {"id": "ax", "type": "line", "x": 70, "y": 390, "x2": 700, "y2": 390}, {"id": "lg", "type": "text", "x": 24, "y": 438, "label": "x = pension year · yellow = start value · blue = taken", "size": 18}, {"id": "y0", "type": "box", "x": 79, "y": 140, "w": 42, "h": 250, "tone": "yellow", "fill": "hachure"}, {"id": "x0", "type": "text", "x": 94.4, "y": 412, "label": "1", "size": 18}], "note": "A made-up pension account is worth **10,000** (100 million won). Returns are set to 0. The most you can take as a pension in a year is the start-of-year value ÷ (11 − pension year) × 120%.", "guess": {"ask": "What is the year-1 annual pension limit?", "choices": ["1,000", "1,200", "10,000"], "answer": ["1,200"]}}, {"title": "year 1", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Year 1: take up to the limit", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "10,000 ÷ 10 × 1.2 = 1,200", "size": 20}, {"id": "y0", "type": "box", "x": 79, "y": 170, "w": 42, "h": 220, "tone": "yellow", "fill": "hachure"}, {"id": "t0", "type": "box", "x": 79, "y": 140, "w": 42, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 74.7, "y": 124, "label": "1,200", "size": 18}], "note": "The year-1 limit is 10,000 ÷ 10 × 1.2 = ==1,200==. Take that much and 8,800 is left.", "guess": {"ask": "And the year-2 limit (value 8,800)?", "choices": ["880", "1,173.3", "1,200"], "answer": ["1,173.3"]}}, {"title": "year 2", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Year 2", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "8,800 ÷ 9 × 1.2 = 1,173.3", "size": 20}, {"id": "y1", "type": "box", "x": 141, "y": 199.3, "w": 42, "h": 190.7, "tone": "yellow", "fill": "hachure"}, {"id": "t1", "type": "box", "x": 141, "y": 170, "w": 42, "h": 29.3, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 136.7, "y": 154, "label": "1,173", "size": 18}, {"id": "x1", "type": "text", "x": 156.4, "y": 412, "label": "2", "size": 18}], "note": "In year 2, 9 years remain: 8,800 ÷ 9 × 1.2 = ==1,173.3==. The balance shrinks, but so does the number it is divided by, so the limit falls only a little."}, {"title": "years 3–5", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Years 3–5", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "1.2 × the value divided by years left", "size": 20}, {"id": "y2", "type": "box", "x": 203, "y": 227.9, "w": 42, "h": 162.1, "tone": "yellow", "fill": "hachure"}, {"id": "t2", "type": "box", "x": 203, "y": 199.3, "w": 42, "h": 28.6, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 198.7, "y": 183.3, "label": "1,144", "size": 18}, {"id": "x2", "type": "text", "x": 218.4, "y": 412, "label": "3", "size": 18}, {"id": "y3", "type": "box", "x": 265, "y": 255.7, "w": 42, "h": 134.3, "tone": "yellow", "fill": "hachure"}, {"id": "t3", "type": "box", "x": 265, "y": 227.9, "w": 42, "h": 27.8, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 260.7, "y": 211.9, "label": "1,111", "size": 18}, {"id": "x3", "type": "text", "x": 280.4, "y": 412, "label": "4", "size": 18}, {"id": "y4", "type": "box", "x": 327, "y": 282.6, "w": 42, "h": 107.4, "tone": "yellow", "fill": "hachure"}, {"id": "t4", "type": "box", "x": 327, "y": 255.7, "w": 42, "h": 26.9, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 322.7, "y": 239.7, "label": "1,074", "size": 18}, {"id": "x4", "type": "text", "x": 342.4, "y": 412, "label": "5", "size": 18}], "note": "Years 3 to 5 follow the same rule: 1,144.0, 1,111.3, ==1,074.3==. Because the limit is \"1.2 times the value divided by the years left\", the account empties a bit faster than over a full 10 years."}, {"title": "years 6–10", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Years 6–10", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "year 10: limit 658.4 > balance 548.7", "size": 20}, {"id": "y5", "type": "box", "x": 389, "y": 308.4, "w": 42, "h": 81.6, "tone": "yellow", "fill": "hachure"}, {"id": "t5", "type": "box", "x": 389, "y": 282.6, "w": 42, "h": 25.8, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 384.7, "y": 266.6, "label": "1,031", "size": 18}, {"id": "x5", "type": "text", "x": 404.4, "y": 412, "label": "6", "size": 18}, {"id": "y6", "type": "box", "x": 451, "y": 332.8, "w": 42, "h": 57.2, "tone": "yellow", "fill": "hachure"}, {"id": "t6", "type": "box", "x": 451, "y": 308.4, "w": 42, "h": 24.5, "tone": "blue", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 455.3, "y": 292.4, "label": "980", "size": 18}, {"id": "x6", "type": "text", "x": 466.4, "y": 412, "label": "7", "size": 18}, {"id": "y7", "type": "box", "x": 513, "y": 355.7, "w": 42, "h": 34.3, "tone": "yellow", "fill": "hachure"}, {"id": "t7", "type": "box", "x": 513, "y": 332.8, "w": 42, "h": 22.9, "tone": "blue", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 517.3, "y": 316.8, "label": "914", "size": 18}, {"id": "x7", "type": "text", "x": 528.4, "y": 412, "label": "8", "size": 18}, {"id": "y8", "type": "box", "x": 575, "y": 376.3, "w": 42, "h": 13.7, "tone": "yellow", "fill": "hachure"}, {"id": "t8", "type": "box", "x": 575, "y": 355.7, "w": 42, "h": 20.6, "tone": "blue", "fill": "hachure"}, {"id": "v8", "type": "text", "x": 579.3, "y": 339.7, "label": "823", "size": 18}, {"id": "x8", "type": "text", "x": 590.4, "y": 412, "label": "9", "size": 18}, {"id": "t9", "type": "box", "x": 637, "y": 376.3, "w": 42, "h": 13.7, "tone": "blue", "fill": "hachure"}, {"id": "v9", "type": "text", "x": 641.3, "y": 360.3, "label": "549", "size": 18}, {"id": "x9", "type": "text", "x": 646.8, "y": 412, "label": "10", "size": 18}], "note": "In year 10 the limit (658.4) is larger than what is left (**548.7**), so ==all of it== comes out. Taking the limit each year, the account empties within 10 years. From year 11 the limit formula no longer applies.", "guess": {"ask": "Take all 10,000 in year 1: how much is non-pension?", "choices": ["0", "8,800", "10,000"], "answer": ["8,800"]}}, {"title": "all at once", "remove": ["ax", "lg", "y0", "t0", "v0", "x0", "y1", "t1", "v1", "x1", "y2", "t2", "v2", "x2", "y3", "t3", "v3", "x3", "y4", "t4", "v4", "x4", "y5", "t5", "v5", "x5", "y6", "t6", "v6", "x6", "y7", "t7", "v7", "x7", "y8", "t8", "v8", "x8", "t9", "v9", "x9"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Ignore the limit, take it all in year 1", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "only 1,200 counts as a pension", "size": 20}, {"id": "la", "type": "box", "x": 24, "y": 140, "w": 72, "h": 60, "tone": "blue", "fill": "hachure"}, {"id": "lb", "type": "box", "x": 96, "y": 140, "w": 528, "h": 60, "label": "non-pension 8,800", "tone": "red", "fill": "hachure", "size": 20}, {"id": "lat", "type": "text", "x": 24, "y": 230, "label": "pension 1,200", "tone": "blue", "size": 20}], "note": "Ignore the limit and take all 10,000 in year 1: only up to the 1,200 limit counts as a pension, and ==the other 8,800 is a non-pension withdrawal==. If it is severance, the full retirement income tax applies; if it is credited money or returns, other income tax.", "guess": {"ask": "Severance of 10,000 spread over 10 years: the income tax? (lump sum 112)", "choices": ["112", "78.4", "56"], "answer": ["78.4"]}}, {"title": "spread and tax", "remove": ["la", "lb", "lat"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Severance of 10,000: spread over how long?", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "original effective rate 1.12%, income tax only", "size": 20}, {"id": "tr0", "type": "text", "x": 24, "y": 134, "label": "lump sum", "size": 20}, {"id": "tb0", "type": "box", "x": 170, "y": 110, "w": 448, "h": 48, "tone": "red", "fill": "hachure"}, {"id": "tv0", "type": "text", "x": 628, "y": 134, "label": "112", "size": 20}, {"id": "tr1", "type": "text", "x": 24, "y": 204, "label": "10 years", "size": 20}, {"id": "tb1", "type": "box", "x": 170, "y": 180, "w": 313.6, "h": 48, "tone": "blue", "fill": "hachure"}, {"id": "tv1", "type": "text", "x": 493.6, "y": 204, "label": "78.40", "size": 20}, {"id": "tr2", "type": "text", "x": 24, "y": 274, "label": "20 years", "size": 20}, {"id": "tb2", "type": "box", "x": 170, "y": 250, "w": 291.2, "h": 48, "tone": "blue", "fill": "hachure"}, {"id": "tv2", "type": "text", "x": 471.2, "y": 274, "label": "72.80", "size": 20}, {"id": "tr3", "type": "text", "x": 24, "y": 344, "label": "25 years", "size": 20}, {"id": "tb3", "type": "box", "x": 170, "y": 320, "w": 277.8, "h": 48, "tone": "blue", "fill": "hachure"}, {"id": "tv3", "type": "text", "x": 457.8, "y": 344, "label": "69.44", "size": 20}], "note": "Now the income tax on severance of 10,000 (original effective rate 1.12%) taken as a pension. A lump sum pays **112**; spread over 10 years, 70% of that, ==78.4==; over 20 years 72.8; over 25 years 69.44. The 50% band applies from year 21."}]}
```
:::

The first five pictures show each year's start-of-year value (the whole yellow bar) and what was taken that year (blue at the top, with the number above). The last two show taking it all at once, and the income tax on severance by how many years it is spread over.

```python
# Unit: 10,000 won. A made-up example; returns assumed 0%.
# (1) annual pension limit = start-of-year value / (11 - pension year) x 120% (Income Tax Act Enforcement Decree art. 40-2(3))
bal = 10000.0
for year in range(1, 11):
    limit = bal / (11 - year) * 1.2
    take = min(bal, limit)
    print(f"year {year}: value {bal:,.1f}, limit {limit:,.1f}, taken {take:,.1f}")
    bal -= take

# (2) deferred severance of 10,000, original effective retirement income tax rate 1.12%; the same amount each year.
pay, rate = 10000.0, 0.0112
for years in (10, 20, 25):
    each = pay / years
    tax = sum(each * rate * (0.7 if k <= 10 else 0.6 if k <= 20 else 0.5) for k in range(1, years + 1))
    print(f"spread over {years} years: income tax {tax:.2f} (lump sum {pay * rate:.2f})")
```

Output

```text
year 1: value 10,000.0, limit 1,200.0, taken 1,200.0
year 2: value 8,800.0, limit 1,173.3, taken 1,173.3
year 3: value 7,626.7, limit 1,144.0, taken 1,144.0
year 4: value 6,482.7, limit 1,111.3, taken 1,111.3
year 5: value 5,371.4, limit 1,074.3, taken 1,074.3
year 6: value 4,297.1, limit 1,031.3, taken 1,031.3
year 7: value 3,265.8, limit 979.7, taken 979.7
year 8: value 2,286.0, limit 914.4, taken 914.4
year 9: value 1,371.6, limit 823.0, taken 823.0
year 10: value 548.7, limit 658.4, taken 548.7
spread over 10 years: income tax 78.40 (lump sum 112.00)
spread over 20 years: income tax 72.80 (lump sum 112.00)
spread over 25 years: income tax 69.44 (lump sum 112.00)
```

In (1) the limit is "1.2 times the value divided by the years left", so taking the limit each year still empties the account within 10 years. In (2) a lump sum pays 112; over 10 years, 70% of that, 78.4; over 20 years 65%; over 25 years 62%.

::: assume
These calculations assume 0% returns, the same amount every year, and no change in tax law. In reality the remaining balance keeps being invested, so the limit and the tax change with it. And real choices differ from what the law rewards. The Ministry of Employment and Labor and the Financial Supervisory Service (2026-05-14) reported that of the 601,000 people who started receiving retirement pensions in 2025, 83.5% took a lump sum and only 16.5% a pension. Among those who took a pension, 64.3% chose 5 to 10 years and 2.3% more than 20. Other explanations are possible: an immediate need for a lump sum, inflation and market risk over a long payout, and uncertainty about how long one will live may weigh more than the tax difference (a few hundred thousand won on 100 million in the example above).
:::

## Where it breaks

- **The 15,000,000-won-a-year line**: if pension income from credited payments and returns exceeds 15,000,000 won in a year, all of it leaves separate taxation. Pension income from severance is not counted in that total.
- **Years when your age changes**: the withholding rate on credited money and returns is 5% under 70, 4% under 80, 3% from 80, and 3% for life annuities (Income Tax Act art. 129(1)5-2).
- **No payments in after starting.** Once you apply to start pension payments, you cannot pay more into that account (Enforcement Decree art. 40-2(2)2).
- **From year 11** there is no limit, so even taking everything at once counts as a pension withdrawal. It can still hit the 15,000,000-won line, though.

## Check yourself

::: check
In year 1, you take 3,000 out of an account worth 10,000. How is it taxed?

Up to the 1,200 limit it is a pension withdrawal; the 1,800 above it is a non-pension withdrawal. Following the order of sources, severance pays the full retirement income tax and credited money or returns pay other income tax.
:::

::: check
How do the pension year and the years a pension is actually received differ, and what does each decide? Explain it in your own words.

The pension year counts from the first year you could take a pension and sets the annual pension limit. The years a pension is actually received count only the years you did receive one, and set the severance discount (70%, 60%, 50%).
:::

::: check
Work it out without looking. If the start-of-year value in year 3 is 6,000, what is that year's limit?

6,000 ÷ (11 − 3) × 1.2 = 6,000 ÷ 8 × 1.2 = 900.
:::
