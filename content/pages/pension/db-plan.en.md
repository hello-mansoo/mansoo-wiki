---
{
  "title": "Defined Benefit (DB) retirement pension",
  "summary": "Your benefit is fixed by a formula (final average wage × years of service), and the company carries the job of saving and investing for it."
}
---
## Why bother?

Can you know today what you'll get when you retire? And will you still get it if the company gets into trouble?

If the payout is promised by a formula, you can expect the same amount whether markets rise or fall. But if the money behind the promise sits inside the company, the promise falls when the company falls. A Defined Benefit plan (DB, 확정급여형) solves both problems at once. **The amount is fixed by a formula, and the company must set the money aside outside the company in advance.** In exchange for that fixed amount, the company carries the burden of saving and investing enough.

## Names first

- **Defined Benefit plan (DB, 확정급여형 퇴직연금제도)**: a retirement pension where the benefit level is set in advance (Employee Retirement Benefit Security Act, Article 2, item 8). The benefit must be at least 30 days of average wage for every year of continuous service (Article 15).
- **30 days of average wage (30일분 평균임금)**: total pay over the last 3 months before leaving, divided by the number of days in that period, times 30. Roughly one month's pay.
- **Reserve (적립금)**: the money the company has placed with a pension provider (a financial company that runs retirement plans), plus whatever it has earned.
- **Benchmark liability (기준책임준비금)**: the amount the company should hold. It is the larger of two calculations (Article 16(1)). One is the present value of the benefit cost up to expected retirement, minus the present value of contributions still to come. The other is the expected benefit for service so far.
- **Minimum funding (최소적립금)**: the benchmark liability times a set ratio. Since 2022 that ratio is 100/100, that is, 100% (Enforcement Rule, Article 4-2).
- **Funding check (재정검증)**: within 6 months after each business year ends, the pension provider checks whether the reserve exceeds minimum funding and tells the company (Article 16(2)).

Think of a DB plan as **made-to-order work at a fixed price**. What the customer (the worker) receives is written in the contract; if materials get cheaper or dearer, the shop (the company) absorbs the difference.

## Where we start

Kim Haneul, a made-up worker, joins a company with a DB plan. To keep the arithmetic easy, we simplify two things:

- 30 days of average wage = one month of this year's pay.
- Benchmark liability = the benefit for service so far (monthly pay × years). At every year-end the company tops the reserve up to exactly 100%.

| Service | Monthly pay | Expected benefit | Reserve | Reserve return |
|---|---|---|---|---|
| 0 years | 3,000,000 won | 0 | 0 | 3% a year (assumed) |

Pay rises 300, 310, 320, 330, 340 (in 10,000 won) and then, in year 6, a wage peak cuts it to 270. Let's see what changes each year.

## Step by step

Two rules:

1. **Expected benefit = this year's monthly pay × years of service**
2. **Company pays = expected benefit − last year's reserve × (1 + return)**. If that is below zero, it pays 0.

::: sketch
```json
{"caption": "DB: the benefit is last pay × years of service, and the company tops its fund up to it", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "day one", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Day one · pay 300 (unit: 10,000 won)", "tone": "red"}, {"id": "h1", "type": "text", "x": 24, "y": 62, "label": "one block = 1 year of service; inside = this year's pay", "size": 18}, {"id": "h2", "type": "text", "x": 24, "y": 204, "label": "fund: blue = last fund + return, yellow = new payment", "size": 18}, {"id": "e0", "type": "text", "x": 36, "y": 109, "label": "(no service yet)", "size": 18}, {"id": "fm", "type": "text", "x": 24, "y": 164, "label": "expected benefit = 0"}, {"id": "f0", "type": "text", "x": 70, "y": 255, "label": "fund 0", "size": 18}], "note": "Kim Haneul, a made-up worker, joins a company with a DB plan. Zero years of service, monthly pay **300** (all numbers are in 10,000 won). The fund held outside the company is empty.", "guess": {"ask": "What is the expected benefit at the end of year 1?", "choices": ["0", "300", "3,600"], "answer": ["300"]}}, {"title": "end of year 1", "remove": ["e0", "f0"], "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 1 · pay 300", "tone": "red"}, {"id": "b0", "type": "box", "x": 36, "y": 82, "w": 86, "h": 54, "label": "300", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 164, "label": "expected benefit = 300 × 1 yr = 300"}, {"id": "rl", "type": "text", "x": 24, "y": 255, "label": "3%", "size": 18}, {"id": "bp", "type": "box", "x": 70, "y": 230, "w": 90, "h": 50, "label": "+300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tl", "type": "line", "x": 160, "y": 222, "x2": 160, "y2": 288}, {"id": "tt", "type": "text", "x": 110.9, "y": 306, "label": "needed 300", "size": 18}, {"id": "sm", "type": "text", "x": 24, "y": 346, "label": "company pays 300 · return 0", "size": 20}, {"id": "cu", "type": "text", "x": 24, "y": 382, "label": "so far: company 300 · return 0", "size": 18}], "note": "One year done, one block. The expected benefit is ==300 × 1 year = 300==. The fund is empty, so the company pays all **300**.", "guess": {"ask": "Pay becomes 310 in year 2. Expected benefit?", "choices": ["610", "620"], "answer": ["620"]}}, {"title": "end of year 2", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 2 · pay 310", "tone": "red"}, {"id": "b0", "type": "box", "x": 36, "y": 82, "w": 86, "h": 54, "label": "310", "tone": "red"}, {"id": "b1", "type": "box", "x": 132, "y": 82, "w": 86, "h": 54, "label": "310", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 164, "label": "expected benefit = 310 × 2 yrs = 620"}, {"id": "bg", "type": "box", "x": 70, "y": 230, "w": 92.7, "h": 50, "label": "309", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bp", "type": "box", "x": 162.7, "y": 230, "w": 93.3, "h": 50, "label": "+311", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tl", "type": "line", "x": 256, "y": 222, "x2": 256, "y2": 288}, {"id": "tt", "type": "text", "x": 206.9, "y": 306, "label": "needed 620", "size": 18}, {"id": "sm", "type": "text", "x": 24, "y": 346, "label": "company pays 311 · return 9", "size": 20}, {"id": "cu", "type": "text", "x": 24, "y": 382, "label": "so far: company 611 · return 9", "size": 18}], "note": "Pay rises to 310, and **the first block changes from 300 to 310 too**: the whole service is recounted at the latest pay. So ==310 × 2 = 620==. Last year's 300 grew 3% to 309, and the company pays only the missing **311**.", "guess": {"ask": "Pay becomes 320 in year 3. Expected benefit?", "choices": ["940", "960"], "answer": ["960"]}}, {"title": "end of year 3", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 3 · pay 320", "tone": "red"}, {"id": "b0", "type": "box", "x": 36, "y": 82, "w": 86, "h": 54, "label": "320", "tone": "red"}, {"id": "b1", "type": "box", "x": 132, "y": 82, "w": 86, "h": 54, "label": "320", "tone": "red"}, {"id": "b2", "type": "box", "x": 228, "y": 82, "w": 86, "h": 54, "label": "320", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 164, "label": "expected benefit = 320 × 3 yrs = 960"}, {"id": "bg", "type": "box", "x": 70, "y": 230, "w": 191.6, "h": 50, "label": "638.6", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bp", "type": "box", "x": 261.6, "y": 230, "w": 96.4, "h": 50, "label": "+321.4", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tl", "type": "line", "x": 358, "y": 222, "x2": 358, "y2": 288}, {"id": "tt", "type": "text", "x": 308.9, "y": 306, "label": "needed 960", "size": 18}, {"id": "sm", "type": "text", "x": 24, "y": 346, "label": "company pays 321.4 · return 18.6", "size": 20}, {"id": "cu", "type": "text", "x": 24, "y": 382, "label": "so far: company 932.4 · return 27.6", "size": 18}], "note": "Pay 320, three years: ==960==. Again the earlier two blocks moved up to 320. The fund of 620 grew to 638.6, and the company pays **321.4**."}, {"title": "end of year 4", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 4 · pay 330", "tone": "red"}, {"id": "b0", "type": "box", "x": 36, "y": 82, "w": 86, "h": 54, "label": "330", "tone": "red"}, {"id": "b1", "type": "box", "x": 132, "y": 82, "w": 86, "h": 54, "label": "330", "tone": "red"}, {"id": "b2", "type": "box", "x": 228, "y": 82, "w": 86, "h": 54, "label": "330", "tone": "red"}, {"id": "b3", "type": "box", "x": 324, "y": 82, "w": 86, "h": 54, "label": "330", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 164, "label": "expected benefit = 330 × 4 yrs = 1,320"}, {"id": "bg", "type": "box", "x": 70, "y": 230, "w": 296.6, "h": 50, "label": "988.8", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bp", "type": "box", "x": 366.6, "y": 230, "w": 99.4, "h": 50, "label": "+331.2", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tl", "type": "line", "x": 466, "y": 222, "x2": 466, "y2": 288}, {"id": "tt", "type": "text", "x": 408.3, "y": 306, "label": "needed 1,320", "size": 18}, {"id": "sm", "type": "text", "x": 24, "y": 346, "label": "company pays 331.2 · return 28.8", "size": 20}, {"id": "cu", "type": "text", "x": 24, "y": 382, "label": "so far: company 1,263.6 · return 56.4", "size": 18}], "note": "Pay 330, four years: ==1,320==. The fund of 960 grew to 988.8, and the company pays **331.2**."}, {"title": "end of year 5", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 5 · pay 340", "tone": "red"}, {"id": "b0", "type": "box", "x": 36, "y": 82, "w": 86, "h": 54, "label": "340", "tone": "red"}, {"id": "b1", "type": "box", "x": 132, "y": 82, "w": 86, "h": 54, "label": "340", "tone": "red"}, {"id": "b2", "type": "box", "x": 228, "y": 82, "w": 86, "h": 54, "label": "340", "tone": "red"}, {"id": "b3", "type": "box", "x": 324, "y": 82, "w": 86, "h": 54, "label": "340", "tone": "red"}, {"id": "b4", "type": "box", "x": 420, "y": 82, "w": 86, "h": 54, "label": "340", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 164, "label": "expected benefit = 340 × 5 yrs = 1,700"}, {"id": "bg", "type": "box", "x": 70, "y": 230, "w": 407.9, "h": 50, "label": "1,359.6", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bp", "type": "box", "x": 477.9, "y": 230, "w": 102.1, "h": 50, "label": "+340.4", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tl", "type": "line", "x": 580, "y": 222, "x2": 580, "y2": 288}, {"id": "tt", "type": "text", "x": 491.3, "y": 306, "label": "needed 1,700", "size": 18}, {"id": "sm", "type": "text", "x": 24, "y": 346, "label": "company pays 340.4 · return 39.6", "size": 20}, {"id": "cu", "type": "text", "x": 24, "y": 382, "label": "so far: company 1,604 · return 96", "size": 18}], "note": "Pay 340, five years: ==1,700==. Over five years the company paid **1,604** in total; returns covered the other 96.", "guess": {"ask": "If the fund earned 6%, Haneul's benefit after 5 years would be…", "choices": ["still 1,700", "more than 1,700"], "answer": ["still 1,700"]}}, {"title": "change only the return", "remove": ["rl", "bg", "bp", "cu"], "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 5 · change only the return", "tone": "red"}, {"id": "h2", "type": "text", "x": 24, "y": 204, "label": "5-year totals: yellow = company paid, blue = returns", "size": 18}, {"id": "b0", "type": "box", "x": 36, "y": 82, "w": 86, "h": 54, "label": "340"}, {"id": "b1", "type": "box", "x": 132, "y": 82, "w": 86, "h": 54, "label": "340"}, {"id": "b2", "type": "box", "x": 228, "y": 82, "w": 86, "h": 54, "label": "340"}, {"id": "b3", "type": "box", "x": 324, "y": 82, "w": 86, "h": 54, "label": "340"}, {"id": "b4", "type": "box", "x": 420, "y": 82, "w": 86, "h": 54, "label": "340"}, {"id": "rl0", "type": "text", "x": 24, "y": 239, "label": "0%", "size": 18}, {"id": "ry0", "type": "box", "x": 70, "y": 224, "w": 510, "h": 30, "label": "company 1,700 · return 0", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "rl1", "type": "text", "x": 24, "y": 277, "label": "3%", "size": 18}, {"id": "ry1", "type": "box", "x": 70, "y": 262, "w": 481.2, "h": 30, "label": "company 1,604 · return 96", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "rg1", "type": "box", "x": 551.2, "y": 262, "w": 28.8, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "rl2", "type": "text", "x": 24, "y": 315, "label": "6%", "size": 18}, {"id": "ry2", "type": "box", "x": 70, "y": 300, "w": 452.4, "h": 30, "label": "company 1,508 · return 192", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "rg2", "type": "box", "x": 522.4, "y": 300, "w": 57.6, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "tl", "type": "line", "x": 580, "y": 218, "x2": 580, "y2": 340}, {"id": "tt", "type": "text", "x": 491.3, "y": 356, "label": "needed 1,700", "size": 18}, {"id": "sm", "type": "text", "x": 24, "y": 392, "label": "Haneul gets 1,700 in all three", "size": 20}], "note": "Same pay path, but the fund earns 0%, 3% or 6%. Haneul gets ==1,700== in all three. Only **what the company paid** changes (1,700 → 1,604 → 1,508).", "guess": {"ask": "Pay drops to 270 in year 6. Expected benefit?", "choices": ["1,620", "1,970", "2,040"], "answer": ["1,620"]}}, {"title": "year 6 wage peak", "remove": ["rl0", "ry0", "rl1", "ry1", "rg1", "rl2", "ry2", "rg2"], "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 6 · wage peak, pay 270", "tone": "red"}, {"id": "h2", "type": "text", "x": 24, "y": 204, "label": "fund: blue = last fund + return, yellow = new payment", "size": 18}, {"id": "b0", "type": "box", "x": 36, "y": 82, "w": 86, "h": 54, "label": "270", "tone": "red"}, {"id": "b1", "type": "box", "x": 132, "y": 82, "w": 86, "h": 54, "label": "270", "tone": "red"}, {"id": "b2", "type": "box", "x": 228, "y": 82, "w": 86, "h": 54, "label": "270", "tone": "red"}, {"id": "b3", "type": "box", "x": 324, "y": 82, "w": 86, "h": 54, "label": "270", "tone": "red"}, {"id": "b4", "type": "box", "x": 420, "y": 82, "w": 86, "h": 54, "label": "270", "tone": "red"}, {"id": "b5", "type": "box", "x": 516, "y": 82, "w": 86, "h": 54, "label": "270", "tone": "red"}, {"id": "fm", "type": "text", "x": 24, "y": 164, "label": "expected benefit = 270 × 6 yrs = 1,620"}, {"id": "rl", "type": "text", "x": 24, "y": 255, "label": "3%", "size": 18}, {"id": "bg", "type": "box", "x": 70, "y": 230, "w": 525.3, "h": 50, "label": "1,751", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tl", "type": "line", "x": 556, "y": 222, "x2": 556, "y2": 288}, {"id": "tt", "type": "text", "x": 491.3, "y": 306, "label": "needed 1,620", "size": 18}, {"id": "sm", "type": "text", "x": 24, "y": 346, "label": "company pays 0 · return 51", "size": 20}, {"id": "cu", "type": "text", "x": 24, "y": 382, "label": "the fund is 131 over", "size": 18}], "note": "In year 6 a wage peak cuts pay to 270. **All six blocks** are recounted at 270, so ==270 × 6 = 1,620==: one more year of work, and less than 1,700. The fund of 1,700 grew 3% to 1,751, already enough, so the company pays 0."}]}
```
:::

Each block on top is one year of service, and the number inside is this year's pay. Red blocks changed this year. The bar below is the reserve: blue is last year's money after its return, yellow is what the company adds now, and the vertical line is the amount that must be there.

Let's check the same numbers in code.

```python
# Unit: 10,000 won. Kim Haneul is made up. 30 days of average wage = this year's monthly pay, to keep it simple.
# Each year-end the company tops the fund up to exactly 100% of the benefit earned so far.
wages = [300, 310, 320, 330, 340, 270]   # wage peak cuts pay to 270 in year 6

def simulate(fund_return, years):
    fund = 0.0
    rows = []
    for k in range(1, years + 1):
        need = wages[k - 1] * k              # expected benefit = monthly pay x years of service
        grown = fund * (1 + fund_return)     # last year's fund after its return
        pay = max(need - grown, 0)           # the company pays only what is missing
        fund = grown + pay
        rows.append((k, wages[k - 1], need, round(pay, 1), round(fund, 1)))
    return rows

for r in (0.03, 0.0, 0.06):
    rows = simulate(r, 5)
    total = sum(row[3] for row in rows)
    print(f"return {r:.0%}: benefit after 5 years {rows[-1][2]}, company paid in total {total:.1f}")
    if r == 0.03:
        for row in rows:
            print("  year, pay, expected benefit, company pays, fund:", row)

six = simulate(0.03, 6)[-1]
print("year 6 (wage peak) year, pay, expected benefit, company pays, fund:", six)
```

Output

```text
return 3%: benefit after 5 years 1700, company paid in total 1604.0
  year, pay, expected benefit, company pays, fund: (1, 300, 300, 300.0, 300.0)
  year, pay, expected benefit, company pays, fund: (2, 310, 620, 311.0, 620.0)
  year, pay, expected benefit, company pays, fund: (3, 320, 960, 321.4, 960.0)
  year, pay, expected benefit, company pays, fund: (4, 330, 1320, 331.2, 1320.0)
  year, pay, expected benefit, company pays, fund: (5, 340, 1700, 340.4, 1700.0)
return 0%: benefit after 5 years 1700, company paid in total 1700.0
return 6%: benefit after 5 years 1700, company paid in total 1508.0
year 6 (wage peak) year, pay, expected benefit, company pays, fund: (6, 270, 1620, 0, 1751.0)
```

## Why it works

1. The formula is **final average wage × all years of service**. So when pay rises, the earlier years are recounted at the new pay too. That is the first block turning from 300 into 310 in picture (c).
2. From the worker's side, a DB benefit behaves like money that grows each year at the rate wages grow.
3. Because the payout is fixed by the formula, good or bad investing shows up as the company's contributions, not as the worker's benefit (picture (g)).
4. If the company saved too little, the promise would fail, so the law sets minimum funding (100%) and a yearly funding check. If the reserve falls below 95% of minimum funding, the company must close at least a third of the shortfall ratio within a year (Enforcement Decree, Article 7).

::: why
In a DB plan, the company is the one who worries about returns. What the worker should watch is how the final pay will move, and whether the company has actually funded the plan.
:::

## What this assumes

::: assume
The model on this page assumes three things: (1) 30 days of average wage = one month's pay; (2) benchmark liability = the benefit for service so far (the real rule compares it with a version that includes future pay rises and takes the larger); (3) the company tops up to exactly 100% each year. Real companies set contributions ahead of time from actuarial assumptions such as the expected interest rate, expected wage growth and expected turnover (Enforcement Rule, Article 3).
:::

- **Where real data agrees**: according to the Ministry of Employment and Labor (press release, 2026-08-26), DB plans held about 45.7% (228.9 trillion won) of the 501.4 trillion won in retirement pension reserves at the end of 2025. 91.9% of DB reserves sat in principal-guaranteed products, and the 2025 return was 3.5%. The same release says the 5-year cumulative return on DB reserves (15.9%) was lower than cumulative wage growth over the same period (18.9%), so companies have to pay in more. That is the direction the model predicts (picture (g)): when returns trail wage growth, the company's burden grows.
- **Another explanation**: a low return does not by itself mean bad investing. The same release also points to matching the maturity of assets and liabilities (duration). The expected interest rate used to set contributions is the 36-month average yield on 10-year government bonds (3.25% at the end of 2025). When rates fall, the present value of future benefits rises, so the burden can grow whatever the investment return.

## Where it breaks

- **When pay falls near the end**: if a wage peak or shorter hours lower the final pay, all years of service are recounted at the lower pay (picture (h)). When such a cut is planned, the company must warn that the benefit may shrink and discuss steps such as switching to DC with the workers (Article 32(5)). For the worker it is also a ground for interim settlement (Enforcement Decree, Article 3(1), item 6).
- **When the company closes underfunded**: in cases such as bankruptcy, the funded share is paid first, and the company must pay the rest within 14 days (Article 17(2) and (3)). If the company has no money, that part may be hard to collect.
- **When the reserve is more than enough**: if it exceeds the benchmark liability, the company can use the excess toward its next contributions, and above 150% it may take some back (Article 16(4)).
- **The worker cannot add money or take it out early.** It is the company's reserve, not an account in your name. The Financial Supervisory Service's integrated pension portal also says a DB plan allows no early withdrawal.
- **To take it as a pension**: you must be 55 or older with at least 10 years in the plan, and the payout must run at least 5 years (Article 17(1)). If you leave before 55, the money normally moves to an Individual Retirement Pension account (IRP, 개인형 퇴직연금) (Article 17(4)).

## Compared with

:::: compare
::: col
**DB: computed from the end state**

Final pay and years of service are all you need (340 × 5 = 1,700). How the pay got there does not matter.
:::
::: col
**Defined Contribution (DC, 확정기여형): the path adds up**

You add up what the company paid in each year and what it earned afterwards, in order. Two paths with the same final pay can end differently.
:::
::::

Next to the severance pay from the previous page, the formula is the same (30 days of average wage × years of service). The only difference is that the money is set aside outside the company in advance. So "severance pay kept in a safe outside the company" is not far off.

::: fold
**If you know JavaScript**

The DB benefit uses only the last element and the length of an array; the DC balance folds the path with `reduce`. Feed in two paths that end at the same pay and the difference shows.

```javascript
const db = (w) => w.at(-1) * w.length;                             // last value × years of service
const dc = (w, r) => w.reduce((bal, x) => bal * (1 + r) + x, 0);   // fold the path, year by year

const rising = [300, 310, 320, 330, 340];
const flat = [300, 300, 300, 300, 340];   // another path, same final pay
console.log(db(rising), db(flat));
console.log(dc(rising, 0.03).toFixed(1), dc(flat, 0.03).toFixed(1));
```

Output

```text
1700 1700
1695.8 1632.7
```

On the DB side both paths give 1,700. On the DC side the same final pay ends 63.1 apart because the paths differ.
:::

## Check yourself

::: check
From picture (b) to (c), why did the expected benefit grow by 320 and not 310? Say it in your own words.

This year's service adds 310, and the raise of 10 is also applied back to the first year. The DB formula recounts all service at the final pay.
:::

::: check
If the reserve return moved from 0% to 6%, what changes for Haneul, and what for the company?

Haneul's expected benefit stays 1,700. The company's five-year total falls from 1,700 to 1,508. Investment results land on the company.
:::

::: check
Rebuild it without looking. Pay is 400, 420, 440 and the reserve earns 0%. What is the expected benefit at the end of year 3, and what did the company pay over the three years?

The benefit is 440 × 3 = 1,320. At 0% the company pays everything, so it also paid 1,320 in total (400, 440, 480 by year).
:::
