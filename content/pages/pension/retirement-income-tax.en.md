---
{
  "title": "Retirement income tax and the pension discount",
  "summary": "Severance is scaled to one year's worth before it is taxed, and if you take it as a pension, that tax is cut by 30 to 50%."
}
---
## Why bother?

You worked 10 years and received 50,000,000 won of severance. What if it were simply added to that year's salary and taxed?

Severance is pay for many years of work arriving all at once. Add it to the year's wages and apply progressive rates as if it were one year's income, and the tax becomes far too large. So retirement income is not added to other income; it gets a calculation of its own that **divides by the years of service to make one year's worth, applies the rates, then multiplies back by the years of service**. On top of that, a rule cuts the tax if you take the money as a pension.

## Names first

- **Retirement income**: lump sums and the like received on retirement (Income Tax Act art. 22). It is taxed separately, not added to other income.
- **Service deduction**: a deduction that grows the longer you worked: 1,000,000 won a year for up to 5 years, 5,000,000 won plus 2,000,000 won for each year over five for up to 10 years, and so on (art. 48(1)1).
- **Annualized pay**: (retirement income − service deduction) ÷ years of service × 12. The severance scaled to "one year's salary".
- **Annualized pay deduction**: a deduction that depends on the size of annualized pay: all of it up to 8,000,000 won; up to 70,000,000 won, 8,000,000 won plus 60% of the part above; and so on (art. 48(1)2).
- **Retirement income tax**: the basic rates applied to the tax base (annualized pay − annualized pay deduction), ÷ 12 × years of service (art. 55(2)).
- **Pension discount**: if severance in a pension account is taken as a pension, only 70% of the original rate is withheld (up to the 10th year in which a pension is actually received), 60% (years 11–20), or 50% (from year 21) (art. 129(1)5-3). The 50% band applies to payments received from 1 January 2026 (National Tax Service guidance).

As an analogy, instead of putting ten years of luggage on the scale at once, you weigh one year's worth and multiply by ten.

## Step by step

A made-up severance of 50,000,000 won after 10 years of service, worked out one line at a time (unit: 10,000 won).

::: sketch
```json
{"caption": "Retirement income tax on severance of 5,000 after 10 years, one line at a time, then as a pension (unit: 10,000 won)", "kind": "frames", "width": 720, "height": 480, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Severance 5,000 · 10 years of service", "tone": "red"}, {"id": "ax", "type": "line", "x": 24, "y": 368, "x2": 696, "y2": 368}, {"id": "bar", "type": "box", "x": 24, "y": 412, "w": 600, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 24, "y": 396, "label": "value now 5,000", "size": 20}], "note": "A made-up severance of **5,000** after 10 years of service. It is not added to the year's wages and taxed at progressive rates; it gets its own calculation. The bar at the bottom is the value being worked on.", "guess": {"ask": "What is the service deduction for 10 years?", "choices": ["500", "1,500", "2,000"], "answer": ["1,500"]}}, {"title": "service deduction", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "① Subtract for years served", "tone": "red"}, {"id": "r0", "type": "text", "x": 24, "y": 70, "label": "① service deduction = 500 + 200 × (10 − 5) = 1,500", "tone": "red", "size": 21}, {"id": "bar", "type": "box", "x": 24, "y": 412, "w": 420, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 24, "y": 396, "label": "value now 3,500", "size": 20}], "note": "Subtract the service deduction. For 10 years or fewer it is 500 plus 200 for each year over five: ==1,500==. That leaves 3,500.", "guess": {"ask": "Scale 3,500 to one year's pay (÷ 10 × 12)?", "choices": ["350", "4,200", "42,000"], "answer": ["4,200"]}}, {"title": "annualized pay", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "② Scale to one year's pay", "tone": "red"}, {"id": "r0", "type": "text", "x": 24, "y": 70, "label": "① service deduction = 500 + 200 × (10 − 5) = 1,500", "size": 21}, {"id": "r1", "type": "text", "x": 24, "y": 114, "label": "② annualized pay = (5,000 − 1,500) ÷ 10 × 12 = 4,200", "tone": "red", "size": 21}, {"id": "bar", "type": "box", "x": 24, "y": 412, "w": 504, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 24, "y": 396, "label": "value now 4,200", "size": 20}], "note": "Divide 3,500 by the years of service (10) to get one year's worth, then multiply by 12. ==4,200==: annualized pay, the size of \"one year's salary\"."}, {"title": "tax base", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "③④ Subtract again, by size", "tone": "red"}, {"id": "r1", "type": "text", "x": 24, "y": 114, "label": "② annualized pay = (5,000 − 1,500) ÷ 10 × 12 = 4,200", "size": 21}, {"id": "r2", "type": "text", "x": 24, "y": 158, "label": "③ its deduction = 800 + (4,200 − 800) × 60% = 2,840", "tone": "red", "size": 21}, {"id": "r3", "type": "text", "x": 24, "y": 202, "label": "④ tax base = 4,200 − 2,840 = 1,360", "tone": "red", "size": 21}, {"id": "bar", "type": "box", "x": 24, "y": 412, "w": 163.2, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 24, "y": 396, "label": "value now 1,360", "size": 20}], "note": "The deduction on annualized pay, for 7,000 or less, is 800 plus 60% of the part above 800: **2,840**. Subtract it and the tax base is ==1,360==.", "guess": {"ask": "Basic rate on a tax base of 1,360 (6% up to 1,400)?", "choices": ["68", "81.6", "136"], "answer": ["81.6"]}}, {"title": "one year's tax", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "⑤ One year's tax", "tone": "red"}, {"id": "r2", "type": "text", "x": 24, "y": 158, "label": "③ its deduction = 800 + (4,200 − 800) × 60% = 2,840", "size": 21}, {"id": "r3", "type": "text", "x": 24, "y": 202, "label": "④ tax base = 4,200 − 2,840 = 1,360", "size": 21}, {"id": "r4", "type": "text", "x": 24, "y": 246, "label": "⑤ one year's tax = 1,360 × 6% = 81.6", "tone": "red", "size": 21}, {"id": "bar", "type": "box", "x": 24, "y": 412, "w": 9.8, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 24, "y": 396, "label": "value now 81.6", "size": 20}], "note": "1,360 falls in the first bracket of the basic rates (1,400 or less, 6%). One year's tax is ==81.6==."}, {"title": "retirement income tax", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "⑥ Back to ten years", "tone": "red"}, {"id": "r4", "type": "text", "x": 24, "y": 246, "label": "⑤ one year's tax = 1,360 × 6% = 81.6", "size": 21}, {"id": "r5", "type": "text", "x": 24, "y": 290, "label": "⑥ retirement income tax = 81.6 ÷ 12 × 10 = 68", "tone": "red", "size": 21}, {"id": "bar", "type": "box", "x": 24, "y": 412, "w": 8.2, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 24, "y": 396, "label": "value now 68", "size": 20}], "note": "Divide one year's tax by 12 and multiply by the 10 years of service to scale back. The retirement income tax is ==68==, 1.36% of the severance. Local income tax of 6.8 comes on top.", "guess": {"ask": "Taken as a pension (70% up to year 10), 68 becomes…", "choices": ["47.6", "20.4", "68"], "answer": ["47.6"]}}, {"title": "as a pension", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "⑦ Taken as a pension", "tone": "red"}, {"id": "r5", "type": "text", "x": 24, "y": 290, "label": "⑥ retirement income tax = 81.6 ÷ 12 × 10 = 68", "size": 21}, {"id": "r6", "type": "text", "x": 24, "y": 334, "label": "⑦ taken as a pension = 68 × 70% = 47.6", "tone": "red", "size": 21}, {"id": "bar", "type": "box", "x": 24, "y": 412, "w": 5.7, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "bv", "type": "text", "x": 24, "y": 396, "label": "value now 47.6", "size": 20}], "note": "Keep this severance in an IRP and take it as a pension, and only **70%** is withheld up to the 10th year in which a pension is actually received. Taken entirely within that time, it is ==47.6==."}]}
```
:::

The lines at the top are the calculation so far, and the red line is the current step. The bar at the bottom is the value being worked on. Starting from 5,000, by the tax steps the bar is so short you can barely see it.

Let's check the same calculation in code, and compare a severance of 200,000,000 won.

```python
# Unit: won. The order of calculation in Income Tax Act art. 48 (deductions) and art. 55 (rates). Made-up severance.
def service_deduction(y):                      # service deduction
    if y <= 5:  return 1_000_000 * y
    if y <= 10: return 5_000_000 + 2_000_000 * (y - 5)
    if y <= 20: return 15_000_000 + 2_500_000 * (y - 10)
    return 40_000_000 + 3_000_000 * (y - 20)

def converted_deduction(c):                    # annualized pay deduction
    if c <= 8_000_000:   return c
    if c <= 70_000_000:  return 8_000_000 + (c - 8_000_000) * 0.60
    if c <= 100_000_000: return 45_200_000 + (c - 70_000_000) * 0.55
    if c <= 300_000_000: return 61_700_000 + (c - 100_000_000) * 0.45
    return 151_700_000 + (c - 300_000_000) * 0.35

def basic_tax(base):                           # basic rates (quick-deduction form)
    for top, rate, sub in [(14e6, .06, 0), (50e6, .15, 1.26e6), (88e6, .24, 5.76e6), (150e6, .35, 15.44e6),
                           (300e6, .38, 19.94e6), (500e6, .40, 25.94e6), (1e9, .42, 35.94e6)]:
        if base <= top:
            return base * rate - sub
    return base * .45 - 65.94e6

for pay, years in ((50_000_000, 10), (200_000_000, 10)):
    conv = (pay - service_deduction(years)) / years * 12      # annualized pay
    base = conv - converted_deduction(conv)                   # tax base
    tax = basic_tax(base) / 12 * years                        # retirement income tax
    print(f"severance {pay:,}, {years} years: annualized {conv:,.0f}, tax base {base:,.0f}, "
          f"tax {tax:,.0f} (effective {tax / pay:.2%}, as a pension up to year 10 {tax / pay * 0.7:.3%})")
```

Output

```text
severance 50,000,000, 10 years: annualized 42,000,000, tax base 13,600,000, tax 680,000 (effective 1.36%, as a pension up to year 10 0.952%)
severance 200,000,000, 10 years: annualized 222,000,000, tax base 105,400,000, tax 17,875,000 (effective 8.94%, as a pension up to year 10 6.256%)
```

Local income tax is 10% of income tax, so in the 50,000,000-won example another 68,000 won comes on top. Keep it in an IRP and take it as a pension, and up to year 10 only 1.36% × 70% = 0.952% of what you receive is withheld.

## Why it works

1. Shrinking the severance to "one year's salary" with ÷ years × 12 stops many years' pay from landing in one year and jumping into a high progressive bracket.
2. Finding one year's tax and scaling back with ÷ 12 × years gives about the tax you would have paid receiving a little each year of service.
3. The service deduction grows with service, so people who worked longer get a lower effective rate.
4. With the same 10 years of service but four times the severance (200,000,000 won), annualized pay climbs into higher brackets and the effective rate jumps from 1.36% to 8.94%. So the pension discount makes a bigger difference in money to people with a larger tax.

## Where it breaks

- **Service under one year counts as one year** (art. 48(1)).
- **No discount for a non-pension withdrawal.** Put it in a pension account and then close the account, or take out more than the limit, and you pay the original retirement income tax.
- **The effective rate is the base for the pension rate.** The tax that would be withheld on a non-pension withdrawal ÷ that amount is the base ratio (Enforcement Decree art. 187-3(2)).
- **"Years a pension is actually received" counts the years you actually received one.** Start with the first year you received a pension and add each later year you did; with two or more accounts, count per account (Enforcement Decree art. 187-3(1)).
- **Executives' severance** has a separate rule treating the part above a limit as wage income (art. 22(3)). The amount needs checking in official material.

## Check yourself

::: check
Why is annualized pay calculated by dividing by the years of service and then multiplying by 12? Explain it in your own words.

To scale severance, many years' pay arriving at once, to one year's salary before applying progressive rates. After the tax is found, it is divided by 12 and multiplied by the years of service to return to the original size.
:::

::: check
Rebuild it without looking. For severance of 30,000,000 won after 5 years, what are the service deduction and annualized pay?

Service deduction = 1,000,000 won × 5 = 5,000,000 won. Annualized pay = (30,000,000 − 5,000,000) ÷ 5 × 12 = 60,000,000 won.
:::

::: check
In picture (g), when does 68 become 47.6?

When the severance stays in a pension account and is taken as a pension, all within the first 10 years in which a pension is actually received. Close the account or take out more than the limit and you pay 68 with no discount.
:::
