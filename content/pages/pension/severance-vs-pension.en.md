---
{
  "title": "Severance pay vs retirement pension",
  "summary": "Severance pay is the company's promise to pay when you leave; a retirement pension sets that money aside outside the company in advance."
}
---
## Why bother?

If the company you have worked at for five years suddenly closes, what happens to your severance pay?

Severance pay is the company's promise: "we will pay you when you leave." As long as the company does well, that is fine. But if it collapses just before you leave, the money to keep the promise may not be there. A retirement pension makes the company **set the money aside at a financial company outside itself while you work**, which separates the company's fortunes from your retirement benefit.

## Names first

- **Severance pay system**: on leaving, you get at least 30 days of average wage for each year of continuous service (Employee Retirement Benefit Security Act art. 8(1)).
- **Average wage**: total wages paid in the three months before the day it must be calculated, divided by the number of days in that period (Labor Standards Act art. 2(1)6).
- **Retirement pension system**: the umbrella term for Defined Benefit (DB), Defined Contribution (DC) and the Individual Retirement Pension (IRP) (art. 2(7)). The company puts the money with a financial company, the pension provider.
- **Interim settlement**: receiving the severance earned so far before leaving. It is allowed only for reasons the law lists (art. 8(2), Enforcement Decree art. 3).

As an analogy, severance pay is an IOU kept in the company safe; a retirement pension is that money deposited separately at a bank.

## Step by step

A made-up employee works for five years. Monthly pay rises each year: 3.0, 3.1, 3.2, 3.3 and 3.4 million won. To keep the arithmetic simple, take 30 days of average wage as one month's pay; then the severance after five years is 3.4 million won × 5 years = 17 million won. Let's say the same person worked at a company with severance pay, one with a DB plan and one with a DC plan, and follow all three side by side.

::: sketch
```json
{"caption": "Same retirement benefit, different places: severance pay, DB and DC over five years, inside and outside the company", "kind": "frames", "width": 700, "height": 470, "frames": [{"title": "joining", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Joining · still 0", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "assume the DB fund always holds 90%", "size": 20}, {"id": "zi", "type": "text", "x": 150, "y": 100, "label": "inside the company", "size": 18}, {"id": "zo", "type": "text", "x": 430, "y": 100, "label": "outside (financial firm)", "size": 18}, {"id": "mid", "type": "line", "x": 416, "y": 86, "x2": 416, "y2": 446}, {"id": "ln0", "type": "text", "x": 24, "y": 168, "label": "Severance", "size": 20}, {"id": "ln1", "type": "text", "x": 24, "y": 273, "label": "DB plan", "size": 20}, {"id": "ln2", "type": "text", "x": 24, "y": 378, "label": "DC plan", "size": 20}], "note": "A made-up employee joins. Monthly pay rises 300, 310, 320, 330, 340 (in 10,000 won). The three rows are the same person at a company with severance pay, a DB plan and a DC plan. The left side is **inside the company**; the right is **outside** it, at a financial company.", "guess": {"ask": "After one year, how much severance money sits outside the company?", "choices": ["0", "300"], "answer": ["0"]}}, {"title": "end of year 1", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "End of year 1 · pay 300", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "severance = 300 × 1 year", "size": 20}, {"id": "a", "type": "box", "x": 150, "y": 140, "w": 42, "h": 56, "tone": "yellow", "fill": "hachure"}, {"id": "at", "type": "text", "x": 200, "y": 168, "label": "IOU 300", "size": 18}, {"id": "bi", "type": "box", "x": 150, "y": 245, "w": 4.2, "h": 56, "tone": "yellow", "fill": "hachure"}, {"id": "bit", "type": "text", "x": 162.2, "y": 273, "label": "30", "size": 18}, {"id": "bo", "type": "box", "x": 430, "y": 245, "w": 37.8, "h": 56, "tone": "blue", "fill": "hachure"}, {"id": "bot", "type": "text", "x": 475.8, "y": 273, "label": "fund 270", "size": 18}, {"id": "c", "type": "box", "x": 430, "y": 350, "w": 42, "h": 56, "tone": "blue", "fill": "hachure"}, {"id": "ct", "type": "text", "x": 480, "y": 378, "label": "mine 300", "size": 18}], "note": "Under severance pay, one year's 300 exists only as **an IOU on the company's books**. In the DB plan, 270 (assuming 90%) sits in a fund outside and 30 is still the company's to pay. In the DC plan, one month of this year's pay, 300, is ==already in my account==."}, {"title": "end of year 3", "remove": ["at", "bot", "ct"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "End of year 3 · pay 320", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "severance = 320 × 3 years = 960", "size": 20}, {"id": "a", "type": "box", "x": 150, "y": 140, "w": 134.4, "h": 56, "label": "IOU 960", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bi", "type": "box", "x": 150, "y": 245, "w": 13.4, "h": 56, "tone": "yellow", "fill": "hachure"}, {"id": "bit", "type": "text", "x": 171.4, "y": 273, "label": "96", "size": 18}, {"id": "bo", "type": "box", "x": 430, "y": 245, "w": 121, "h": 56, "label": "fund 864", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c", "type": "box", "x": 430, "y": 350, "w": 130.2, "h": 56, "label": "mine 930", "tone": "blue", "fill": "hachure", "size": 18}], "note": "End of year 3. Severance and the DB benefit are **last monthly pay × years of service**, so 320 × 3 = 960. The DC account holds 300 + 310 + 320 = ==930== (returns assumed 0).", "guess": {"ask": "What is severance at the end of year 5? (last pay 340)", "choices": ["1,600", "1,700"], "answer": ["1,700"]}}, {"title": "end of year 5", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "End of year 5 · pay 340", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "severance = 340 × 5 years = 1,700", "size": 20}, {"id": "a", "type": "box", "x": 150, "y": 140, "w": 238, "h": 56, "label": "IOU 1,700", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bi", "type": "box", "x": 150, "y": 245, "w": 23.8, "h": 56, "tone": "yellow", "fill": "hachure"}, {"id": "bit", "type": "text", "x": 181.8, "y": 273, "label": "170", "size": 18}, {"id": "bo", "type": "box", "x": 430, "y": 245, "w": 214.2, "h": 56, "label": "fund 1,530", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c", "type": "box", "x": 430, "y": 350, "w": 224, "h": 56, "label": "mine 1,600", "tone": "blue", "fill": "hachure", "size": 18}], "note": "End of year 5: severance and the DB benefit are 340 × 5 = **1,700**. The DB fund holds 1,530, and the company owes the missing 170. The DC account holds ==1,600==.", "guess": {"ask": "If the company closes now, which money is safest?", "choices": ["Severance", "DB plan", "DC plan"], "answer": ["DC plan"]}}, {"title": "if the company closes", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "If the company closes", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "red = must come from the company's assets", "size": 20}, {"id": "a", "type": "box", "x": 150, "y": 140, "w": 238, "h": 56, "label": "claim on firm 1,700", "tone": "red", "fill": "hachure", "size": 18}, {"id": "bi", "type": "box", "x": 150, "y": 245, "w": 23.8, "h": 56, "tone": "red", "fill": "hachure"}], "note": "What if the company closes now? Severance of 1,700 must all come **from the company's assets** (the last three years' worth ranks even ahead of secured debts). The DB fund pays its 1,530 first, and only **170** is claimed from the company. The DC 1,600 is ==already mine==."}, {"title": "a normal departure", "remove": ["bi", "bit"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Company fine, leaving before 55", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "paid within 14 days, into your IRP", "size": 20}, {"id": "a", "type": "box", "x": 430, "y": 140, "w": 238, "h": 56, "label": "my IRP 1,700", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bo", "type": "box", "x": 430, "y": 245, "w": 238, "h": 56, "label": "my IRP 1,700", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c", "type": "box", "x": 430, "y": 350, "w": 224, "h": 56, "label": "my IRP 1,600", "tone": "blue", "fill": "hachure", "size": 18}], "note": "If the company is fine, all three must pay **within 14 days** of leaving, and leaving before 55 it goes into the worker's IRP. Severance and DB follow the same formula, 1,700; DC depends on what went in and how it was invested, here ==1,600==."}]}
```
:::

Each row is one system (unit: 10,000 won). Yellow is money still inside the company (a promise), blue is money already moved outside, and red is money that, if the company closes, has to be recovered from the company's assets. The DB fund at 90% is an assumption made for the picture.

Let's check the picture's numbers in code.

```python
# Unit: 10,000 won. A made-up employee. 30 days of average wage is simplified to one month's pay.
wages = [300, 310, 320, 330, 340]
for k in (1, 3, 5):
    owed = wages[k - 1] * k          # severance and DB benefit = last monthly pay x years of service
    fund = round(owed * 0.9, 1)      # DB fund: assume it holds only 90%
    dc = sum(wages[:k])              # DC: one month of each year's pay, returns 0
    print(f"end of year {k}: severance {owed}, DB fund {fund:g} + company's part {owed - fund:g}, DC account {dc}")

# Average wage = wages over the last 3 months / days in that period; 30 days' worth multiplies it by 30.
for days in (92, 90):
    print(f"pay of 300 for three months, a {days}-day period: 30 days of average wage = {900 / days * 30:.1f}")
```

Output

```text
end of year 1: severance 300, DB fund 270 + company's part 30, DC account 300
end of year 3: severance 960, DB fund 864 + company's part 96, DC account 930
end of year 5: severance 1700, DB fund 1530 + company's part 170, DC account 1600
pay of 300 for three months, a 92-day period: 30 days of average wage = 293.5
pay of 300 for three months, a 90-day period: 30 days of average wage = 300.0
```

If the company closes, the outcomes split like this.

| System | Where the money is | If the company closes |
|---|---|---|
| Severance pay | a debt on the company's books | It must come from the company's assets. The last three years of severance are paid ahead of even secured debts (art. 12(2)), but if the assets fall short you may get less. |
| DB plan | a fund outside the company + the company for any shortfall | The pension provider holds the fund (art. 29), and benefits come from it first. In a bankruptcy or similar case, you first get the funded share, and the company must pay the rest (art. 17(2), (3)). |
| DC plan | money already in your account | What has gone in is yours. Only contributions the company failed to pay, plus late interest, are claimed from the company (art. 12(1)). |

Under every system the company must pay within 14 days of leaving (art. 9(1), 17(2)), and if you leave before 55 it is, as a rule, moved into your own IRP (art. 9(2), 17(4)).

## Why it works

1. Severance pay leaves the company only at the moment you leave. Until then it sits in the same pocket as the company's other debts.
2. A retirement pension hands the money each year to a pension provider outside the company (art. 29), and the right to receive the benefit cannot be transferred, seized or pledged (art. 7(1)).
3. So even if the company wobbles, whatever has been moved outside stays the worker's.

::: assume
The picture assumes three things: 30 days of average wage equals one month's pay, the DB fund always holds 90% of the benefit, and DC returns are 0. Real average wage depends on the number of days; as in the code above, a 92-day three-month period gives about 2,935,000 won. The Ministry of Employment and Labor explains that outside funding protects workers' right to benefits more securely, but this page includes no data on how much workers actually recovered in bankruptcies. Retirement pensions keep other risks: a DB plan can be underfunded, and a DC plan can invest badly.
:::

## Where it breaks

- **An interim settlement restarts your service count at 0** (art. 8(2), latter part). The allowed reasons are listed, such as buying a home when you own none, or medical costs for six months or more of treatment (Enforcement Decree art. 3).
- **The right to severance pay expires** if not exercised for 3 years (art. 10).
- If a company sets up no system at all, it is treated as having set up severance pay (art. 11).
- **There are exceptions to the IRP transfer.** Leaving at 55 or older, a benefit at or below an amount the Ministry announces, death and so on can be paid without going through an IRP (Enforcement Decree art. 3-2). The announced amount needs checking in official material.

## Compared with

:::: compare
::: col
**Severance pay**

A debt the company works out once, at the end. The formula is 30 days of average wage × years of service. The money stays inside the company until you leave.
:::
::: col
**Retirement pension**

The same money (DB) or a set contribution (DC) moved outside the company in advance, every year. A financial company sits between the company and the worker and holds the money.
:::
::::

## Check yourself

::: check
Severance pay and a DB plan use the same formula. What is different? Think of picture (e).

Where the money is. Severance stays a debt inside the company until you leave; a DB plan builds a fund each year at a pension provider outside the company, and benefits come from that fund first.
:::

::: check
If your pay jumps after an interim settlement, what do you lose in the severance or DB calculation?

Service is counted again from the settlement, so the higher pay does not apply to the years before it. The effect of recalculating all your years with your final pay is lost for those years.
:::

::: check
Work it out without looking. If monthly pay over four years was 400, 410, 420 and 430, what are the severance and the DC account (returns 0) at the end of year 4?

Severance is last monthly pay × years of service: 430 × 4 = 1,720. The DC account is the sum of what went in: 400 + 410 + 420 + 430 = 1,660.
:::
