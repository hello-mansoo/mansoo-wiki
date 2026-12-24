---
{
  "title": "Choosing DB or DC: wage growth vs investment return",
  "summary": "A way to decide: DB grows with your wage growth, DC grows with your own investment return, so compare the two rates."
}
---
## Why bother?

Your company asks, "Stay in DB, or switch to DC?" What should you look at to choose?

When a company offers both a Defined Benefit plan (DB, 확정급여형) and a Defined Contribution plan (DC, 확정기여형), or proposes moving from DB to DC, a worker has to ask which leaves more for them. There is no single right answer, because the result hangs on two unknowns: **your future pay path and your own investment return**. This page boils the two unknowns down to one inequality and shows what you have to assume before you can decide. It does not tell anyone which one to pick.

## Names first

- **Wage growth (임금상승률)**: how fast your pay rises each year. Promotions, seniority steps, job changes and wage peaks all count. Written g in formulas.
- **Return (수익률)**: how fast the DC balance grows each year, after fees. Written r in formulas.
- **Retroactive uplift (소급 효과)**: in DB, a raise recounts every past year of service at the new pay.
- **Hybrid (혼합 설정)**: setting up DB and DC together for one person, in an agreed ratio (Employee Retirement Benefit Security Act, Article 6).
- **Percentage point (%p)**: the difference between two rates. 7% minus 5% is 2 percentage points.

Think of the two plans as **two savings accounts with different interest rates**. DB is an account whose interest rate is tied to your pay rises; DC is an account whose interest rate is tied to the return you pick. Which is better depends on which rate turns out larger.

## Where we start

Put one made-up worker into two worlds side by side. To keep the arithmetic simple: DB benefit = final year's pay × years of service; DC contribution = one month of that year's pay, paid in at year-end.

| Item | Value |
|---|---|
| Pay in year 1 | 3,000,000 won a month |
| Wage growth | 5% a year |
| DC return | three cases: 3%, 5%, 7% |
| Fees and taxes | none (assumed) |

At the start the DB benefit is 0 and the DC balance is 0. The pay path is the same in both worlds.

## Step by step

Two rules. **DB = final year's pay × years of service.** **DC = repeat (last balance × (1 + return) + one month of this year's pay) every year.**

::: sketch
```json
{"caption": "One worker, two plans: DB recounts at the final pay, DC grows each year's money at the return", "kind": "frames", "width": 680, "height": 420, "frames": [{"title": "start", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Day one · pay 300 in year 1, up 5% a year", "tone": "red"}, {"id": "hd", "type": "text", "x": 24, "y": 62, "label": "DB block = final pay; DC block = that year's money, grown", "size": 18}, {"id": "ln0", "type": "text", "x": 24, "y": 117, "label": "DB", "size": 18}, {"id": "ln1", "type": "text", "x": 24, "y": 187, "label": "DC 3%", "size": 18}, {"id": "ln2", "type": "text", "x": 24, "y": 257, "label": "DC 5%", "size": 18}, {"id": "ln3", "type": "text", "x": 24, "y": 327, "label": "DC 7%", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 386, "label": "same person, same pay, two plans", "size": 20}], "note": "Put one made-up worker into two worlds side by side. Pay starts at **300** and rises **5%** a year. DB pays final pay × years of service; DC pays in one month's pay at each year-end and invests it at 3%, 5% or 7%. Numbers are in 10,000 won."}, {"title": "end of year 1", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 1 · pay 300", "tone": "red"}, {"id": "b00", "type": "box", "x": 140, "y": 92, "w": 112, "h": 50, "label": "300", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tot0", "type": "text", "x": 266, "y": 117, "label": "= 300", "size": 20}, {"id": "b10", "type": "box", "x": 140, "y": 162, "w": 112, "h": 50, "label": "300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot1", "type": "text", "x": 266, "y": 187, "label": "= 300", "size": 20}, {"id": "b20", "type": "box", "x": 140, "y": 232, "w": 112, "h": 50, "label": "300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot2", "type": "text", "x": 266, "y": 257, "label": "= 300", "size": 20}, {"id": "b30", "type": "box", "x": 140, "y": 302, "w": 112, "h": 50, "label": "300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot3", "type": "text", "x": 266, "y": 327, "label": "= 300", "size": 20}, {"id": "bt", "type": "text", "x": 24, "y": 386, "label": "all 300 after year 1", "size": 20}], "note": "After one year all four rows show **300**. DB is 300 × 1 year; DC is the 300 that just arrived, not yet invested.", "guess": {"ask": "Pay is 315 in year 2. DB's expected benefit at the end of year 2?", "choices": ["615", "630"], "answer": ["630"]}}, {"title": "end of year 2", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 2 · pay 315", "tone": "red"}, {"id": "b00", "type": "box", "x": 140, "y": 92, "w": 112, "h": 50, "label": "315", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b01", "type": "box", "x": 260, "y": 92, "w": 112, "h": 50, "label": "315", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tot0", "type": "text", "x": 386, "y": 117, "label": "= 630", "size": 20}, {"id": "b10", "type": "box", "x": 140, "y": 162, "w": 112, "h": 50, "label": "309", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b11", "type": "box", "x": 260, "y": 162, "w": 112, "h": 50, "label": "315", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot1", "type": "text", "x": 386, "y": 187, "label": "= 624", "size": 20}, {"id": "b20", "type": "box", "x": 140, "y": 232, "w": 112, "h": 50, "label": "315", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b21", "type": "box", "x": 260, "y": 232, "w": 112, "h": 50, "label": "315", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot2", "type": "text", "x": 386, "y": 257, "label": "= 630", "tone": "red", "size": 20}, {"id": "b30", "type": "box", "x": 140, "y": 302, "w": 112, "h": 50, "label": "321", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b31", "type": "box", "x": 260, "y": 302, "w": 112, "h": 50, "label": "315", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot3", "type": "text", "x": 386, "y": 327, "label": "= 636", "size": 20}, {"id": "bt", "type": "text", "x": 24, "y": 386, "label": "DC 5% equals DB (return = wage growth)", "size": 20}], "note": "Pay is now 315. DB recounts the first block at **315** too, so ==630==. In DC last year's 300 grows at the return: 309 at 3%, **315** at 5%, 321 at 7%. When the return equals wage growth (5%), DC matches DB exactly.", "guess": {"ask": "End of year 3: the three blocks of DC at 5% are…", "choices": ["all 330.75", "all different"], "answer": ["all 330.75"]}}, {"title": "end of year 3", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 3 · pay 330.75", "tone": "red"}, {"id": "b00", "type": "box", "x": 140, "y": 92, "w": 112, "h": 50, "label": "330.75", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b01", "type": "box", "x": 260, "y": 92, "w": 112, "h": 50, "label": "330.75", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b02", "type": "box", "x": 380, "y": 92, "w": 112, "h": 50, "label": "330.75", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tot0", "type": "text", "x": 506, "y": 117, "label": "= 992.25", "size": 20}, {"id": "b10", "type": "box", "x": 140, "y": 162, "w": 112, "h": 50, "label": "318.27", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b11", "type": "box", "x": 260, "y": 162, "w": 112, "h": 50, "label": "324.45", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b12", "type": "box", "x": 380, "y": 162, "w": 112, "h": 50, "label": "330.75", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot1", "type": "text", "x": 506, "y": 187, "label": "= 973.47", "size": 20}, {"id": "b20", "type": "box", "x": 140, "y": 232, "w": 112, "h": 50, "label": "330.75", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b21", "type": "box", "x": 260, "y": 232, "w": 112, "h": 50, "label": "330.75", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b22", "type": "box", "x": 380, "y": 232, "w": 112, "h": 50, "label": "330.75", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot2", "type": "text", "x": 506, "y": 257, "label": "= 992.25", "tone": "red", "size": 20}, {"id": "b30", "type": "box", "x": 140, "y": 302, "w": 112, "h": 50, "label": "343.47", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b31", "type": "box", "x": 260, "y": 302, "w": 112, "h": 50, "label": "337.05", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "b32", "type": "box", "x": 380, "y": 302, "w": 112, "h": 50, "label": "330.75", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tot3", "type": "text", "x": 506, "y": 327, "label": "= 1,011.27", "size": 20}, {"id": "bt", "type": "text", "x": 24, "y": 386, "label": "all three DC 5% blocks equal the final pay", "size": 20}], "note": "Pay is 330.75. All three DB blocks are 330.75. The DC 5% blocks also grow 5% a year, so **all three become 330.75** and the total is the same ==992.25==. At 3% it falls short (973.47); at 7% it goes over (1,011.27).", "guess": {"ask": "After 30 years, are DC 5% and DB still equal?", "choices": ["equal", "DC is larger", "DB is larger"], "answer": ["equal"]}}, {"title": "after 30 years", "remove": ["b00", "b01", "b02", "tot0", "b10", "b11", "b12", "tot1", "b20", "b21", "b22", "tot2", "b30", "b31", "b32", "tot3"], "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "End of year 30 (unit: 10,000 won)", "tone": "red"}, {"id": "hd", "type": "text", "x": 24, "y": 62, "label": "after 30 years · final pay 1,234.8 × 30 years", "size": 18}, {"id": "bar0", "type": "box", "x": 140, "y": 92, "w": 352.8, "h": 50, "label": "37,045", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bar1", "type": "box", "x": 140, "y": 162, "w": 270.6, "h": 50, "label": "28,420", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bar2", "type": "box", "x": 140, "y": 232, "w": 352.8, "h": 50, "label": "37,045", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bar3", "type": "box", "x": 140, "y": 302, "w": 470, "h": 50, "label": "49,355", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 386, "label": "a 2-point gap over 30 years: 8,625 down, 12,310 up", "size": 20}], "note": "Thirty years on, shown as total bars instead of blocks. DC 5% still equals DB: ==37,045==. Two points below wage growth gives **28,420**; two points above gives **49,355**. A 2-percentage-point gap (the difference between two rates) adds up to this much over 30 years.", "guess": {"ask": "Pay is cut 20% from year 26. Which falls further?", "choices": ["DB", "DC"], "answer": ["DB"]}}, {"title": "wage peak", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Event: wage peak", "tone": "red"}, {"id": "hd", "type": "text", "x": 24, "y": 62, "label": "pay cut 20% from year 26 (967.5 → 774.0)", "size": 18}, {"id": "bar0", "type": "box", "x": 140, "y": 92, "w": 221.1, "h": 50, "label": "37,045 → 23,221", "tone": "red", "fill": "hachure", "size": 18}, {"id": "bar1", "type": "box", "x": 140, "y": 162, "w": 253.2, "h": 50, "label": "28,420 → 26,586", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bar2", "type": "box", "x": 140, "y": 232, "w": 334.7, "h": 50, "label": "37,045 → 35,148", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bar3", "type": "box", "x": 140, "y": 302, "w": 451.3, "h": 50, "label": "49,355 → 47,392", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 386, "label": "DB falls further", "size": 20}], "note": "From year 26 a wage peak cuts pay by 20%. DB recounts all 30 years at the final pay of 774.0 and drops to ==23,221==. In DC the earlier contributions are already invested, so even at 3% it holds **26,586**.", "guess": {"ask": "Changing jobs every 10 years and earning 5% in the IRP, compared with one 30-year DB:", "choices": ["smaller", "equal", "larger"], "answer": ["equal"]}}, {"title": "new job every 10 years", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "label": "Event: a new job every 10 years", "tone": "red"}, {"id": "hd", "type": "text", "x": 24, "y": 62, "label": "no wage peak; new job every 10 years, DB money into an IRP", "size": 18}, {"id": "ln0", "type": "text", "x": 24, "y": 117, "label": "one job", "size": 18}, {"id": "ln1", "type": "text", "x": 24, "y": 187, "label": "IRP 3%", "size": 18}, {"id": "ln2", "type": "text", "x": 24, "y": 257, "label": "IRP 5%", "size": 18}, {"id": "ln3", "type": "text", "x": 24, "y": 327, "label": "IRP 7%", "size": 18}, {"id": "bar0", "type": "box", "x": 140, "y": 92, "w": 352.8, "h": 50, "label": "37,045", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bar1", "type": "box", "x": 140, "y": 162, "w": 294.7, "h": 50, "label": "30,942", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bar2", "type": "box", "x": 140, "y": 232, "w": 352.8, "h": 50, "label": "37,045", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bar3", "type": "box", "x": 140, "y": 302, "w": 431.1, "h": 50, "label": "45,271", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 386, "label": "new employer, no recount: return vs wage growth again", "size": 20}], "note": "No wage peak now, but a new job every 10 years. Each DB counts only that employer's final pay, and the money moves into an IRP to be invested. At 5% in the IRP you get the same ==37,045== as one 30-year job; at 3%, **30,942**; at 7%, 45,271."}]}
```
:::

Each row is one plan. In the first pictures each block is one year's share, and the number inside is what that share is worth now. DB blocks (blue) all equal the final pay; DC blocks (yellow) are that year's contribution after growing at the return since. From 30 years on, only the totals are drawn, as bars.

Let's check the same numbers in code.

```python
# Unit: 10,000 won. A made-up worker. Pay starts at 300 and rises by wage growth g each year.
# DB = final year's pay x years of service (30 days of average wage = one month's pay, to keep it simple)
# DC = one month's pay (1/12 of yearly pay) paid in at each year-end; the balance grows by return r each year
def wage_path(n, g, w1=300.0, peak=None):
    w = [w1 * (1 + g) ** (k - 1) for k in range(1, n + 1)]
    if peak:                                  # (first year of the cut, cut rate)
        start, cut = peak
        base = w[start - 2]
        for k in range(start, n + 1):
            w[k - 1] = base * (1 - cut)
    return w

def db(w):
    return w[-1] * len(w)

def dc(w, r):
    bal = 0.0
    for x in w:
        bal = bal * (1 + r) + x
    return bal

g = 0.05
for n in (1, 2, 3):
    w = wage_path(n, g)
    print(f"year {n} pay {w[-1]:.2f} | DB {db(w):.2f} | DC r=3% {dc(w, 0.03):.2f}, r=5% {dc(w, 0.05):.2f}, r=7% {dc(w, 0.07):.2f}")

w30 = wage_path(30, g)
print("30 years g=5% | DB", round(db(w30)), "| DC r=3%", round(dc(w30, 0.03)),
      "r=5%", round(dc(w30, 0.05)), "r=7%", round(dc(w30, 0.07)))

wp = wage_path(30, g, peak=(26, 0.20))
print("pay cut 20% from year 26 | DB", round(db(wp)), "| DC r=3%", round(dc(wp, 0.03)),
      "r=5%", round(dc(wp, 0.05)), "r=7%", round(dc(wp, 0.07)))

for r in (0.03, 0.05, 0.07):   # new job every 10 years; each DB payout moves to an IRP earning r
    total = sum(w30[10 * j + 9] * 10 * (1 + r) ** (20 - 10 * j) for j in range(3))
    print(f"three 10-year jobs, IRP return {r:.0%} | total after 30 years {round(total)}")
```

Output

```text
year 1 pay 300.00 | DB 300.00 | DC r=3% 300.00, r=5% 300.00, r=7% 300.00
year 2 pay 315.00 | DB 630.00 | DC r=3% 624.00, r=5% 630.00, r=7% 636.00
year 3 pay 330.75 | DB 992.25 | DC r=3% 973.47, r=5% 992.25, r=7% 1011.27
30 years g=5% | DB 37045 | DC r=3% 28420 r=5% 37045 r=7% 49355
pay cut 20% from year 26 | DB 23221 | DC r=3% 26586 r=5% 35148 r=7% 47392
three 10-year jobs, IRP return 3% | total after 30 years 30942
three 10-year jobs, IRP return 5% | total after 30 years 37045
three 10-year jobs, IRP return 7% | total after 30 years 45271
```

Look at the wage-peak line: DB fell about 37%, from 37,045 to 23,221, while DC at 5% fell only about 5%, from 37,045 to 35,148.

## Why it works

1. The contribution in some year (call it year k) is one month of that year's pay. If pay rises at a steady rate, that contribution is year-1 pay multiplied by (1 + wage growth), (k − 1) times.
2. It then grows at the return for the years left until you leave. With n years of service in total, that is (n − k) more times.
3. If the return equals wage growth, every contribution ends up as year-1 pay multiplied by the same rate (n − 1) times: exactly **the final year's pay**. That is why all three DC 5% blocks read 330.75 in picture (d).
4. There are n such contributions, so the DC balance = final pay × n = the DB benefit.
5. So if the return beats wage growth, DC is larger; if it falls short, DB is larger. The decision shrinks to one line: **"Will my return after fees beat my wage growth?"**

::: why
The return on the DB reserve does not appear in this inequality. A DB worker's benefit is fixed by the formula, so it is the same whether the company's reserve does well or badly.
:::

## What this assumes

::: assume
The conclusion rests on four assumptions: (1) wage growth and return are constant every year; (2) there are no fees or taxes; (3) 30 days of average wage equals one month's pay; (4) the company keeps its DB promise to the end. In reality, wage growth swings with promotions, wage peaks and job changes, and returns swing year to year, sometimes below zero.
:::

- **What the statistics say**: the Ministry of Employment and Labor (2026-08-26) reports that workers' average length of service in 2025 was 7.1 years. The uplift that grows only with long service at one employer is cut short for many workers (picture (g)). The same release's "5-year cumulative DB reserve return 15.9% < cumulative wage growth 18.9%" is about the **company's reserve**. Over that period a DB worker's benefit followed wages, by formula, not the reserve's return; the company covers the gap by paying in more.
- **What they don't say**: the 2025 average DC return of 8.5% is one year and an average over the whole plan type (press release, 2026-05-20). In the same data individual returns split widely: 19.5% for the top 10% and 0.5% for the bottom 10%. Your return is set by your choices and the market's path, not by the average.
- **Another explanation**: the real advantage of DB may be **certainty** rather than size. Even if the expected return beats wage growth, preferring DB can be sensible if you want to avoid path risk, such as a crash just before retirement. On the other hand, if you doubt the company will last, DC money already in your account may look safer.

## Where it breaks

- **It is not an individual's free choice.** To set up a plan or switch to another type, the company needs the consent of the workers' representative (Article 4(3)). Whether an individual can choose depends on the company's plan rules.
- **If pay falls near the end**, DB loses out (picture (f)). For such cases the law requires the company to warn that benefits may shrink and to discuss steps such as switching to DC (Article 32(5)).
- **When you switch**: after a move from DB to DC, later raises are not applied back to the years before the switch, because DC fixes what goes in. So if a big raise is coming, the timing of the switch changes the result. How service up to the switch is carried over is set by the company's plan rules, so check them.
- **Fees**: the return in the comparison is after fees. Paying 0.7 percentage points more in fees is the same as a 5% return dropping to 4.3%.

## Compared with

:::: compare
::: col
**What tilts toward DB**

Steady, large raises ahead; a long career at one employer; little time to manage investments; wanting to avoid the path risk of a falling market.
:::
::: col
**What tilts toward DC**

Flat pay or a planned wage peak; frequent job changes; expecting a long-run return after fees above wage growth; doubts about whether the company will last.
:::
::::

On the DB and DC pages, DB was computed from the **end value** and DC from **the path taken**. The inequality on this page finds when the two calculations agree (return = wage growth), joining the end value and the path in one line.

## Check yourself

::: check
In three lines, explain why the DC balance equals the DB benefit exactly when the return equals wage growth.

The year-k contribution is year-1 pay times (1 + wage growth), (k − 1) times; it then grows by (1 + return) another (n − k) times. With equal rates, every contribution becomes the final year's pay. Add up n of them: final pay × n, the DB benefit.
:::

::: check
A DB worker reads "DB reserve returns are low" and decides to switch to DC. What did they miss?

A DB worker's benefit is set by the formula (final average wage × years of service) and has nothing to do with the reserve's return. What to compare is not the company's reserve return but your own after-fee return in DC against your own wage growth.
:::

::: check
Rebuild it without looking. Pay rises 10% a year (100 in year 1) and the DC return is also 10%. What are DB and DC at the end of year 3?

DB = 121 × 3 = 363. DC = 100 × 1.1 × 1.1 + 110 × 1.1 + 121 = 121 + 121 + 121 = 363, the same.
:::
