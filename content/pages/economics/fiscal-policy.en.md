---
{
  "title": "Fiscal policy and public debt",
  "summary": "Governments steer demand with spending and taxes, and the debt ratio left behind moves with the interest rate, growth and the primary balance."
}
---
## Why bother?

If a government spends 100, does the economy grow by exactly 100? And if that money is left as debt, when does "public debt at so many percent of GDP" become dangerous?

When the economy suddenly freezes and people stop spending, shops close, and people who lose their jobs spend even less: a vicious circle. The central bank may want to cut rates, but if they are already near 0 it can't. Then the government spends directly or cuts taxes. How far that spending spreads, and how the debt it leaves grows, can both be followed with simple rules.

## Names first

- **Fiscal policy**: the government changing spending, taxes and transfers (support payments) to affect the economy.
- **Budget balance**: revenue − spending. A negative number is a deficit.
- **Primary balance**: the budget balance leaving out interest payments. It asks: "apart from interest, is the rest of the budget in surplus or deficit?"
- **Debt-to-GDP ratio**: government debt ÷ nominal GDP.
- **Marginal propensity to consume (MPC)**: how much more people spend when their income rises by 1. In the example below it is 0.6.
- **Fiscal multiplier**: how much GDP rises for each 1 of government spending.
- **Automatic stabilizer**: when the economy weakens, taxes fall and unemployment benefits rise on their own, so the budget props up the economy without any new decision.
- **Crowding out**: heavy government borrowing pushes rates up, and private investment falls.

The multiplier is like **the ripples from a stone thrown into still water**. One throw makes several rings, each a little weaker, until they fade out.

## Step by step

The government spends 100 on road works. At the start nobody has received anything. One rule: **whoever receives money spends 60% of it again, and the other 40% leaks out into saving, taxes and imports.**

::: sketch
```json
{"caption": "The government spends 100, each receiver re-spends 60%, and income grows to 250 (MPC 0.6)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "round 1: road works", "add": [{"id": "hd", "type": "text", "x": 20, "y": 30, "label": "Each receiver re-spends 60%; 40% leaks out", "size": 20}, {"id": "lg", "type": "text", "x": 20, "y": 62, "label": "colored: re-spent · gray: leaked · right: round income", "tone": "gray", "size": 18}, {"id": "base", "type": "line", "x": 110, "y": 82, "x2": 110, "y2": 276, "tone": "gray"}, {"id": "rl0", "type": "text", "x": 20, "y": 102, "label": "round 1", "size": 18}, {"id": "sp0", "type": "box", "x": 110, "y": 87, "w": 120, "h": 30, "label": "60", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk0", "type": "box", "x": 230, "y": 87, "w": 80, "h": 30, "label": "40", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv0", "type": "text", "x": 320, "y": 102, "label": "100", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "total 100", "tone": "red", "size": 18}, {"id": "cb0", "type": "box", "x": 110, "y": 338, "w": 200, "h": 30, "tone": "red", "fill": "hachure"}], "note": "The government spends 100 on road works. The workers' income rises by **100**. They spend 60 of it again (the colored part), and 40 (the gray part) is saved or goes on taxes and imports: it ==leaks out of domestic income==.", "guess": {"ask": "Workers spend 60% of 100. The next person's income?", "choices": ["40", "60", "100"], "answer": ["60"]}}, {"title": "round 2: the diner", "add": [{"id": "sp0", "type": "box", "x": 110, "y": 87, "w": 120, "h": 30, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv0", "type": "text", "x": 320, "y": 102, "label": "100", "tone": "blue", "size": 18}, {"id": "rl1", "type": "text", "x": 20, "y": 140, "label": "round 2", "size": 18}, {"id": "sp1", "type": "box", "x": 110, "y": 125, "w": 72, "h": 30, "label": "36", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk1", "type": "box", "x": 182, "y": 125, "w": 48, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv1", "type": "text", "x": 240, "y": 140, "label": "60", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "total 160", "tone": "red", "size": 18}, {"id": "cb0", "type": "box", "x": 110, "y": 338, "w": 200, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb1", "type": "box", "x": 310, "y": 338, "w": 120, "h": 30, "tone": "red", "fill": "hachure"}], "note": "The 60 the workers spend at a diner becomes the owner's income. The owner spends 60% of it, 36, again. Income added so far: 100 + 60 = ==160==."}, {"title": "round 3", "add": [{"id": "sp1", "type": "box", "x": 110, "y": 125, "w": 72, "h": 30, "label": "36", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv1", "type": "text", "x": 240, "y": 140, "label": "60", "tone": "blue", "size": 18}, {"id": "rl2", "type": "text", "x": 20, "y": 178, "label": "round 3", "size": 18}, {"id": "sp2", "type": "box", "x": 110, "y": 163, "w": 43.2, "h": 30, "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk2", "type": "box", "x": 153.2, "y": 163, "w": 28.8, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv2", "type": "text", "x": 192, "y": 178, "label": "36", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "total 196", "tone": "red", "size": 18}, {"id": "cb1", "type": "box", "x": 310, "y": 338, "w": 120, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb2", "type": "box", "x": 430, "y": 338, "w": 72, "h": 30, "tone": "red", "fill": "hachure"}], "note": "Whoever received the 36 spends 21.6 again. The total is ==196==. Each round passes on only **0.6 times** the round before.", "guess": {"ask": "Income passed on in round 4?", "choices": ["21.6", "24", "30"], "answer": ["21.6"]}}, {"title": "round 4", "add": [{"id": "sp2", "type": "box", "x": 110, "y": 163, "w": 43.2, "h": 30, "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv2", "type": "text", "x": 192, "y": 178, "label": "36", "tone": "blue", "size": 18}, {"id": "rl3", "type": "text", "x": 20, "y": 216, "label": "round 4", "size": 18}, {"id": "sp3", "type": "box", "x": 110, "y": 201, "w": 25.9, "h": 30, "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk3", "type": "box", "x": 135.9, "y": 201, "w": 17.3, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv3", "type": "text", "x": 163.2, "y": 216, "label": "21.6", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "total 217.6", "tone": "red", "size": 18}, {"id": "cb2", "type": "box", "x": 430, "y": 338, "w": 72, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb3", "type": "box", "x": 502, "y": 338, "w": 43.2, "h": 30, "tone": "red", "fill": "hachure"}], "note": "Whoever received the 21.6 spends 12.96 again. The total is ==217.6==. Each step adds less than the last."}, {"title": "round 5", "add": [{"id": "sp3", "type": "box", "x": 110, "y": 201, "w": 25.9, "h": 30, "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv3", "type": "text", "x": 163.2, "y": 216, "label": "21.6", "tone": "blue", "size": 18}, {"id": "rl4", "type": "text", "x": 20, "y": 254, "label": "round 5", "size": 18}, {"id": "sp4", "type": "box", "x": 110, "y": 239, "w": 15.6, "h": 30, "tone": "red", "fill": "hachure", "size": 18}, {"id": "lk4", "type": "box", "x": 125.6, "y": 239, "w": 10.4, "h": 30, "tone": "gray", "fill": "hachure", "size": 18}, {"id": "rv4", "type": "text", "x": 145.9, "y": 254, "label": "12.96", "tone": "red", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "total 230.56", "tone": "red", "size": 18}, {"id": "cb3", "type": "box", "x": 502, "y": 338, "w": 43.2, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "cb4", "type": "box", "x": 545.2, "y": 338, "w": 25.9, "h": 30, "tone": "red", "fill": "hachure"}], "note": "Five rounds add up to ==230.56==. The remaining rounds keep getting smaller.", "guess": {"ask": "Keep adding forever. The total?", "choices": ["250", "300", "grows forever"], "answer": ["250"]}}, {"title": "summed to the end", "add": [{"id": "sp4", "type": "box", "x": 110, "y": 239, "w": 15.6, "h": 30, "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rv4", "type": "text", "x": 145.9, "y": 254, "label": "12.96", "tone": "blue", "size": 18}, {"id": "cl", "type": "text", "x": 20, "y": 322, "label": "total 230.56", "size": 18}, {"id": "cb4", "type": "box", "x": 545.2, "y": 338, "w": 25.9, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "rest", "type": "box", "x": 571.1, "y": 338, "w": 38.9, "h": 30, "tone": "gray", "fill": "hachure"}, {"id": "lim", "type": "line", "x": 610, "y": 328, "x2": 610, "y2": 378, "tone": "red"}, {"id": "limt", "type": "text", "x": 534, "y": 320, "label": "end 250", "tone": "red", "size": 18}, {"id": "fm", "type": "text", "x": 20, "y": 404, "label": "100 ÷ (1 − 0.6) = 250 · leaks add up to 100", "tone": "red", "size": 20}], "note": "Summed to the end it is ==100 ÷ (1 − 0.6) = 250==: the textbook's simple multiplier of **2.5**. Add up all the gray parts (the leaks) and they equal the first 100 of spending, which is why the ripples stop."}]}
```
:::

Each row is one round. The colored part is what becomes the next person's income; the gray part is what leaked out. The bar at the bottom is the total income added so far.

Now the multiplier and the debt ratio in code. The code calls the average interest rate the government pays on its debt r and nominal growth g; the debt ratio is in percent of GDP.

```python
spend, total = 100.0, 0.0                       # the government spends 100; each receiver spends 60% again
for rnd in range(1, 6):
    total += spend
    print(f"round {rnd} spending {spend:.2f} total {total:.2f}")
    spend *= 0.6
print("summed to the end:", round(100 / (1 - 0.6), 2))

def path(d, r, g, primary_deficit, years=5):    # next year's ratio = ratio × (1+r)/(1+g) + primary deficit ratio
    out = [d]
    for _ in range(years):
        d = d * (1 + r) / (1 + g) + primary_deficit
        out.append(round(d, 2))
    return out

print("r 3%, g 4%, deficit 2%:", path(50, 0.03, 0.04, 2))
print("r 5%, g 3%, deficit 2%:", path(50, 0.05, 0.03, 2))
print("r 5%, g 3%, deficit 0%:", path(50, 0.05, 0.03, 0))
print("surplus needed to hold the ratio at 50% (r 5%, g 3%):", round(50 * (0.05 - 0.03) / 1.03, 2))
```

Output

```text
round 1 spending 100.00 total 100.00
round 2 spending 60.00 total 160.00
round 3 spending 36.00 total 196.00
round 4 spending 21.60 total 217.60
round 5 spending 12.96 total 230.56
summed to the end: 250.0
r 3%, g 4%, deficit 2%: [50, 51.52, 53.02, 54.51, 55.99, 57.45]
r 5%, g 3%, deficit 2%: [50, 52.97, 56.0, 59.09, 62.23, 65.44]
r 5%, g 3%, deficit 0%: [50, 50.97, 51.96, 52.97, 54.0, 55.05]
surplus needed to hold the ratio at 50% (r 5%, g 3%): 0.97
```

**Reading the debt ratio**

1. **r < g**: with a 3% rate and 4% growth, GDP grows faster than the interest piles up, so the existing debt ratio shrinks on its own. Still, a primary deficit of 2% every year lifts the ratio slowly from 50 to 57.45.
2. **r > g**: with a 5% rate and 3% growth, the same deficit lifts the ratio faster, to 65.44.
3. **Even with no deficit**: if r > g, interest alone lifts the ratio from 50 to 55.05. To hold it at 50 the government needs a primary surplus of about 0.97% of GDP every year.

## Why it works

1. **The multiplier**: one person's spending is another person's income, and part of that income is spent again. So GDP can rise by more than the first spending. The bigger the leaks (saving, taxes, imports), the smaller the multiplier. Add up all the leaks to the end and they equal the first 100, which is why the ripples stop.
2. **The debt ratio**: the numerator (debt) grows by (1 + r) each year with interest, and the denominator (GDP) by (1 + g). So the ratio is multiplied by (1 + r) ÷ (1 + g), and that year's new primary deficit is added.
3. So the danger of public debt is set not by one ratio but by **the gap between the interest rate and growth, together with the primary balance**.

## What this assumes

::: assume
The simple multiplier assumes rates and prices stay put, people don't worry about future taxes, and there are idle resources (unemployed workers, empty factories). The debt formula assumes r and g stay constant. The data point to smaller numbers than the textbook. Ramey (2019), surveying the flood of multiplier studies after the financial crisis, found estimates spread widely across methods, periods and countries, and generally smaller than the textbook's 2.5. Another explanation is Ricardian equivalence: Barro (1974) argued that if people know today's tax cut means tomorrow's tax rise, they save it and spending doesn't rise. Many doubt that real households look that far ahead.
:::

- **Bigger when rates are at the floor**: some studies find that when the central bank doesn't offset spending by raising rates (because rates are stuck near 0), crowding out is small and the multiplier is bigger.
- **The r < g debate**: Blanchard (2019) pointed out that US government bond rates were below growth for long stretches, and that in such conditions debt may cost less than people think. But as rates rose after 2022, the relation between r and g can change, so the conclusion depends on the rate environment.

## Where it breaks

- **No idle resources**: if everyone is working and factories are full, government spending can't raise output and only pushes prices up. The multiplier gets close to 0.
- **Foreign-currency debt**: unlike debt in its own currency, debt in a foreign currency suddenly gets heavier when the exchange rate rises, and the central bank can't print that currency.
- **Leaks into imports**: in a small open economy, much of the extra spending goes on imported goods, so the domestic multiplier is small.
- **Lags and politics**: budgets have to pass through parliament, so the response can be slow, and spending once raised is hard to cut even after recovery.

## Check yourself

::: check
With a marginal propensity to consume of 0.8, what is the simple multiplier? Explain in your own words why it's bigger than at 0.6.

1 ÷ (1 − 0.8) = 5. People who receive money spend more of it again, so a bigger share passes on as the next person's income.
:::

::: check
Explain with the formula why the debt ratio can rise even with no deficit at all.

Each year the ratio is multiplied by (1 + r) ÷ (1 + g). If the interest rate r is above growth g, that factor is above 1, so even with a primary balance of 0, interest makes debt grow faster than GDP.
:::

::: check
Work it out without looking: with debt at 60% of GDP, r 4% and g 2%, about what primary surplus (in % of GDP) keeps the ratio steady?

60 × (0.04 − 0.02) ÷ 1.02 ≈ 1.18%.
:::
