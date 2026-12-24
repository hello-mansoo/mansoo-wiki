---
{
  "title": "Target date fund (TDF)",
  "summary": "A fund that cuts its share of risky assets by itself as the planned retirement year approaches."
}
---
## Why bother?

You've heard "hold fewer stocks as you get older", right? But how many people actually change their mix every year?

When you are young you have time to ride out falls, but a big fall just before retirement leaves no time to recover. So "cut risky assets as you age" is common advice, yet few people actually rebalance every year. A target date fund (TDF) **does that adjustment for you**. In a retirement pension, a TDF that meets set standards can make up the whole balance, outside the 70% risky-asset cap.

## Names first

- **Target date**: the year you plan to start spending the money, such as your retirement year. It is the number in the product's name (e.g. 2055).
- **Glide path**: the schedule for cutting the risky share as the time left to the target date shrinks.
- **Qualified TDF**: a TDF that meets the standards in art. 5-2 of the Enforcement Rules of the Retirement Pension Supervisory Regulation and is therefore left out of the risky-asset cap. The standards: ① a life-cycle strategy that cuts risky assets as the target date approaches; ② a target date at least five years after the fund's launch, written in its name; ③ cash and bonds of at least 20% before the target date and at least 60% after; ④ bonds below investment grade within 20% of assets and 50% of bond holdings; ⑤ stocks or bonds of any single country within 80% of stock or bond holdings respectively (added in March 2026).

As an analogy, a TDF is a plane's approach path: it flies high, then lowers its altitude (risk) bit by bit as arrival nears. The English name "glide path" is itself a flying term.

## Step by step

Let's build the path of a made-up "TDF 2055" (not a real product). With 25 years or more left to the target, risky assets are 80%; from there it falls in a straight line to 40% at the target year, and stays at 40% after.

::: sketch
```json
{"caption": "A made-up TDF 2055: nearer the target year, risky assets (blue) shrink and cash and bonds (yellow) grow", "kind": "frames", "width": 700, "height": 450, "frames": [{"title": "the path rule", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "A made-up TDF 2055 · the path rule", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "80% with 25+ years left, straight down to 40%", "size": 20}, {"id": "axb", "type": "line", "x": 80, "y": 360, "x2": 670, "y2": 360}, {"id": "axl", "type": "line", "x": 80, "y": 100, "x2": 80, "y2": 360}, {"id": "y100", "type": "text", "x": 24, "y": 100, "label": "100%", "size": 18}, {"id": "y0", "type": "text", "x": 44, "y": 360, "label": "0%", "size": 18}, {"id": "f1", "type": "line", "x": 80, "y": 308, "x2": 526, "y2": 308, "tone": "red"}, {"id": "f2", "type": "line", "x": 526, "y": 204, "x2": 670, "y2": 204, "tone": "red"}, {"id": "lg", "type": "text", "x": 24, "y": 426, "label": "red line: cash+bonds floor (20% before target, 60% after)", "size": 18}], "note": "A made-up \"TDF 2055\", not a real product. With **25 years or more** left to the target year it holds 80% risky assets; after that it cuts by the same amount each year to 40% at the target year, and stays at 40% after. The red line is the minimum share of cash and bonds a qualified TDF must keep.", "guess": {"ask": "2026 (29 years left): what share is in risky assets?", "choices": ["80%", "72%", "40%"], "answer": ["80%"]}}, {"title": "2026", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2026 · 29 years left", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "risky assets 80%", "size": 20}, {"id": "s0", "type": "box", "x": 113.5, "y": 308, "w": 40, "h": 52, "tone": "yellow", "fill": "hachure"}, {"id": "r0", "type": "box", "x": 113.5, "y": 100, "w": 40, "h": 208, "label": "80", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "x0", "type": "text", "x": 111.2, "y": 382, "label": "2026", "size": 18}], "note": "In 2026, 29 years remain, so risky assets are ==80%==. The 20% in cash and bonds sits exactly on the red line (20% before the target).", "guess": {"ask": "2035 (20 years left): what share is in risky assets?", "choices": ["64%", "72%", "80%"], "answer": ["72%"]}}, {"title": "2035", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2035 · 20 years left", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "40 + 40 × 20 ÷ 25 = 72%", "size": 20}, {"id": "s1", "type": "box", "x": 244, "y": 287.2, "w": 40, "h": 72.8, "tone": "yellow", "fill": "hachure"}, {"id": "r1", "type": "box", "x": 244, "y": 100, "w": 40, "h": 187.2, "label": "72", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "x1", "type": "text", "x": 241.7, "y": 382, "label": "2035", "size": 18}], "note": "In 2035, with 20 years left: 40 + 40 × 20 ÷ 25 = ==72%==. The fund cuts its risky assets by itself."}, {"title": "2045", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2045 · 10 years left", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "40 + 40 × 10 ÷ 25 = 56%", "size": 20}, {"id": "s2", "type": "box", "x": 389, "y": 245.6, "w": 40, "h": 114.4, "tone": "yellow", "fill": "hachure"}, {"id": "r2", "type": "box", "x": 389, "y": 100, "w": 40, "h": 145.6, "label": "56", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "x2", "type": "text", "x": 386.7, "y": 382, "label": "2045", "size": 18}], "note": "In 2045, with 10 years left: ==56%==. The closer retirement gets, the less time there is to recover from a big fall, so the share comes down."}, {"title": "2050", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2050 · 5 years left", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "40 + 40 × 5 ÷ 25 = 48%", "size": 20}, {"id": "s3", "type": "box", "x": 461.5, "y": 224.8, "w": 40, "h": 135.2, "tone": "yellow", "fill": "hachure"}, {"id": "r3", "type": "box", "x": 461.5, "y": 100, "w": 40, "h": 124.8, "label": "48", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "x3", "type": "text", "x": 459.2, "y": 382, "label": "2050", "size": 18}], "note": "In 2050, with 5 years left: ==48%==. It has fallen by the same 1.6 percentage points every year.", "guess": {"ask": "In the target year, 2055, the risky share is…", "choices": ["0%", "40%", "48%"], "answer": ["40%"]}}, {"title": "2055", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2055 · the target year", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "risky 40% · cash and bonds 60%", "size": 20}, {"id": "s4", "type": "box", "x": 534, "y": 204, "w": 40, "h": 156, "tone": "yellow", "fill": "hachure"}, {"id": "r4", "type": "box", "x": 534, "y": 100, "w": 40, "h": 104, "label": "40", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "x4", "type": "text", "x": 531.7, "y": 382, "label": "2055", "size": 18}], "note": "In the target year, 2055: risky assets ==40%==, cash and bonds 60%. The red line rises to **60%**, and this path sits exactly on it."}, {"title": "2060", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2060 · after the target", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "stays at 40%", "size": 20}, {"id": "s5", "type": "box", "x": 606.5, "y": 204, "w": 40, "h": 156, "tone": "yellow", "fill": "hachure"}, {"id": "r5", "type": "box", "x": 606.5, "y": 100, "w": 40, "h": 104, "label": "40", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "x5", "type": "text", "x": 604.2, "y": 382, "label": "2060", "size": 18}], "note": "In 2060, after the target, ==40%== is still in risky assets. You can still lose money after the target year."}]}
```
:::

Each bar is that year's mix. Blue (the number on top) is the risky share, yellow is cash and bonds. The red line is the floor for cash and bonds a qualified TDF must keep, so the yellow part must always reach up to the red line.

Let's compute the same path in code and check that it meets standard ③.

```python
# A made-up TDF 2055 path (not a real product): 80% with 25+ years left, straight down to 40% at the target, 40% after.
def risky(year, target=2055):
    left = target - year
    if left >= 25:
        return 80.0
    if left <= 0:
        return 40.0
    return 40 + 40 * left / 25

for year in (2026, 2035, 2045, 2050, 2055, 2060):
    r = risky(year)
    floor = 60 if year >= 2055 else 20          # qualified-TDF rule: minimum share in cash and bonds
    print(f"{year}: risky {r:g}%, cash and bonds {100 - r:g}% (minimum {floor}%) -> {'meets it' if 100 - r >= floor else 'breaks it'}")
```

Output

```text
2026: risky 80%, cash and bonds 20% (minimum 20%) -> meets it
2035: risky 72%, cash and bonds 28% (minimum 20%) -> meets it
2045: risky 56%, cash and bonds 44% (minimum 20%) -> meets it
2050: risky 48%, cash and bonds 52% (minimum 20%) -> meets it
2055: risky 40%, cash and bonds 60% (minimum 60%) -> meets it
2060: risky 40%, cash and bonds 60% (minimum 60%) -> meets it
```

When markets move the mix off the path, the fund buys and sells to bring it back.

::: assume
The path above is an assumption made for explanation. The 80% start, the 40% target, the straight-line cut and the flat line after the target are all made up; real TDFs differ by manager in the path's shape, the starting share, and whether they keep cutting after the target. There is one piece of real data. The Ministry of Employment and Labor and the Financial Supervisory Service (2026-05-20) reported TDF balances inside retirement pensions of 20.1 trillion won at the end of 2025, with a return of 13.7%. But that is one year in which stock markets rose sharply, so it says nothing about falling markets or long periods. The same return could also be put down to the market rising that year rather than to the glide path.
:::

## Where it breaks

- **You can lose money after the target year.** Even under the qualified standards, up to 40% can stay in risky assets after the target.
- **Same number, different product**: two funds called 2055 can follow different paths, so read the asset allocation plan in the prospectus.
- **Picking the target year**: if it does not match your retirement or the start of your pension, risky assets may still be high when you need the money, or cut too early.
- **Pension savings accounts can buy TDFs too**, but the benefit of being "qualified" (left out of the 70% cap) matters only in retirement pensions (DC, IRP).

## Check yourself

::: check
Why is a qualified TDF left out of the 70% risky-asset cap? Explain it in your own words.

Because inside the product it already limits risk, holding at least 20% cash and bonds before the target and at least 60% after, and cuts risk over time. Capping it again at 70% from outside would limit the same risk twice.
:::

::: check
Work it out without looking. On the made-up path above, what is the risky share with 15 years to go?

40% + 40% × 15 ÷ 25 = 64%.
:::

::: check
Someone retiring in 2030 picks a TDF 2055 just from the name. What goes wrong?

In 2030, 25 years remain on this path, so risky assets are still 80%. A big fall just as they start spending leaves no time to recover. The target year should match the year you start spending.
:::
