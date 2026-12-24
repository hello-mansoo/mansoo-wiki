---
{
  "title": "Early withdrawal and other income tax",
  "summary": "Taking money out before the pension conditions are met raises two separate questions: may it come out (pension act), and how much tax is due (Income Tax Act)."
}
---
## Why bother?

You suddenly need money that sits in a pension account, and you are not yet 55. Can you take it out, and if so, how much tax will you pay?

Pension account money is meant to be taken as a pension after 55, but life sometimes calls for a lump sum earlier. Then you have to ask **two questions separately**. First, does the law let it come out (the Employee Retirement Benefit Security Act for IRP and DC, the product contract for pension savings)? Second, how much tax does the money carry (the Income Tax Act)? The two laws list different reasons, so "you can take it out, but the tax is heavy" happens.

## Names first

- **Non-pension withdrawal**: taking money out without meeting the pension conditions (age 55, five years in the account, within the annual pension limit) (Income Tax Act art. 20-3).
- **Other income tax**: when credited payments and investment returns come out as a non-pension withdrawal, they count as other income; 15% is withheld and the income is not added to your other income (art. 21(1)21, 129(1)6(b), 14(3)8(b)). With local income tax it is 16.5%.
- **Unavoidable reasons**: natural disaster, the member's death or emigration, three months or more of medical care for the member or a dependant, 15 days or more in hospital because of a disaster, bankruptcy or rehabilitation, a financial company's suspension, and so on (Enforcement Decree art. 20-2). Money taken out for these reasons counts as pension income, not other income, and pays the pension income tax rate (3–5%).
- **Withdrawal order**: money counts as leaving in this order: payments that got no credit → severance (deferred retirement income) → credited payments and investment returns (Enforcement Decree art. 40-3).

As an analogy, there are two doors. The first (the pension act) decides "may you leave?"; the second (the Income Tax Act) decides separately "do you get a discount on the toll?".

## Step by step

Han Jiwoo, a made-up 40-year-old, takes 10,000,000 won out of a pension savings account (no severance in it).

| Row | Amount (10,000 won) |
|---|---|
| Payments that got no credit (paid in above the credit limit) | 600 |
| Credited payments | 2,400 |
| Investment returns | 500 |

::: sketch
```json
{"caption": "Taking 1,000 early from pension savings: the order, the tax, and the tax with a reason (10,000 won; local tax incl.)", "kind": "frames", "width": 700, "height": 440, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Han Jiwoo, 40, needs 1,000", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "account 3,500 · no severance in it", "size": 20}, {"id": "ax", "type": "line", "x": 250, "y": 100, "x2": 250, "y2": 272}, {"id": "l0", "type": "text", "x": 24, "y": 146, "label": "not credited", "size": 20}, {"id": "b0", "type": "box", "x": 250, "y": 120, "w": 78, "h": 52, "label": "600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "l1", "type": "text", "x": 24, "y": 226, "label": "credited + returns", "size": 20}, {"id": "b1", "type": "box", "x": 250, "y": 200, "w": 377, "h": 52, "label": "2,900", "tone": "blue", "fill": "hachure", "size": 18}], "note": "Han Jiwoo, a made-up 40-year-old, wants to take **1,000** out of a pension savings account. It holds 600 paid in above the credit limit (no credit), plus 2,400 of credited payments and 500 of investment returns.", "guess": {"ask": "Taking 1,000 out: which row leaves first?", "choices": ["not credited", "credited + returns"], "answer": ["not credited"]}}, {"title": "the 600 not credited", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "The 600 not credited leaves first", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "600 × 0 = 0", "size": 20}, {"id": "b0", "type": "text", "x": 260, "y": 146, "label": "0", "size": 18}, {"id": "ot", "type": "text", "x": 24, "y": 330, "label": "taken out", "size": 20}, {"id": "o1", "type": "box", "x": 250, "y": 304, "w": 180, "h": 52, "label": "600", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "t1", "type": "text", "x": 316.9, "y": 382, "label": "tax 0", "size": 18}], "note": "Under the legal **withdrawal order**, the 600 that got no credit counts as leaving first. That money was already taxed, so the ==tax is 0==. Another 400 is still needed.", "guess": {"ask": "Taking the other 400 with no reason: what is the tax?", "choices": ["22", "66", "165"], "answer": ["66"]}}, {"title": "no reason", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "The other 400, no reason: 16.5%", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "400 × 16.5% = 66", "size": 20}, {"id": "b1", "type": "box", "x": 250, "y": 200, "w": 325, "h": 52, "label": "2,500", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "o2", "type": "box", "x": 430, "y": 304, "w": 120, "h": 52, "label": "400", "tone": "red", "fill": "hachure", "size": 18}, {"id": "t2", "type": "text", "x": 461.3, "y": 382, "label": "tax 66", "tone": "red", "size": 18}], "note": "The other 400 comes from the credited payments and returns row. Without a reason the law accepts, it pays other income tax of 15% plus local income tax: ==400 × 16.5% = 66==. Not 16.5% of the whole 1,000 (165).", "guess": {"ask": "If the reason is 3+ months of care, the tax on the same 400?", "choices": ["22", "66"], "answer": ["22"]}}, {"title": "medical care", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "With 3+ months of care: 5.5%", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "400 × 5.5% = 22", "size": 20}, {"id": "t2", "type": "text", "x": 461.3, "y": 382, "label": "tax 22", "tone": "red", "size": 18}], "note": "If Jiwoo needs three months or more of medical care and hands in the papers within six months of the reason being confirmed, it counts as pension income. At 40 that is 5% plus local income tax: ==400 × 5.5% = 22==."}, {"title": "two questions", "remove": ["sb", "ax", "l0", "b0", "l1", "b1", "ot", "o1", "t1", "o2", "t2"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Two separate questions", "tone": "red"}, {"id": "g01", "type": "text", "x": 320, "y": 130, "label": "buy a home", "size": 20}, {"id": "g02", "type": "text", "x": 495.8, "y": 130, "label": "6+ months care", "size": 20}, {"id": "g10", "type": "text", "x": 24, "y": 210, "label": "can it come out (IRP)", "size": 20}, {"id": "g11", "type": "box", "x": 290, "y": 184, "w": 160, "h": 52, "label": "yes", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "g12", "type": "box", "x": 490, "y": 184, "w": 160, "h": 52, "label": "yes", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "g20", "type": "text", "x": 24, "y": 290, "label": "is the tax lower", "size": 20}, {"id": "g21", "type": "box", "x": 290, "y": 264, "w": 160, "h": 52, "label": "no", "tone": "red", "fill": "hachure", "size": 22}, {"id": "g22", "type": "box", "x": 490, "y": 264, "w": 160, "h": 52, "label": "yes", "tone": "blue", "fill": "hachure", "size": 22}], "note": "Taking money out of an IRP raises **two questions**. Whether it can come out is set by the pension act; whether the tax is lower is set by the Income Tax Act. Buying a home: ==it can come out, but with no tax break==. Six months or more of care: yes to both (the pension act asks for 6 months of care, the tax law for 3 or more)."}]}
```
:::

The top two rows are what is left in the account; the "taken out" row at the bottom is what just left. Yellow is the part with no tax, red the part that is taxed. Credited payments and investment returns share the same place in the order, so they are merged into one row.

Here is the same calculation in code.

```python
# Unit: 10,000 won. Han Jiwoo, a made-up 40-year-old, takes 1,000 out of a pension savings account (no severance).
rows = [("payments that got no credit", 600, 0.0), ("credited payments+returns", 2400 + 500, None)]

def withdraw(amount, rate_for_credited):
    total = 0.0
    for name, have, rate in rows:            # money leaves in the order the law sets
        take = min(amount, have)
        r = rate_for_credited if rate is None else rate
        print(f"  {take} from {name} -> tax {round(take * r, 1):g}")
        total += take * r
        amount -= take
    return round(total, 1)

print("no reason (other income tax 16.5%):")
print("  total", withdraw(1000, 0.165))
print("own medical care of 3+ months (pension income tax 5.5%):")
print("  total", withdraw(1000, 0.055))
```

Output

```text
no reason (other income tax 16.5%):
  600 from payments that got no credit -> tax 0
  400 from credited payments+returns -> tax 66
  total 66.0
own medical care of 3+ months (pension income tax 5.5%):
  600 from payments that got no credit -> tax 0
  400 from credited payments+returns -> tax 22
  total 22.0
```

The medical-care reason is accepted when the papers are handed in within six months of the reason being confirmed.

**Event: taking money out of an IRP to buy a home?** Buying a home in your own name when you own none is a reason the pension act accepts for an IRP early withdrawal (Enforcement Decree art. 18(2)). But it is not on the Income Tax Act's list of unavoidable reasons, so the tax follows the non-pension rule. Credited payments and returns pay other income tax, and the severance row pays the deferred retirement income tax in full.

| Question | Basis | Buying a home | 6+ months of medical care |
|---|---|---|---|
| Can it come out (IRP, DC)? | pension act Enforcement Decree art. 2, 14, 18 | yes | yes |
| Is the tax lower? | Income Tax Act Enforcement Decree art. 20-2 | no (non-pension withdrawal) | yes (the 3+ months of care reason) |

## Why it works

1. Credited money is money whose tax was cut on the condition that it comes out as a pension.
2. Break the condition and the credit should be taken back; collecting 16.5%, close to the credit rate (16.5% or 13.2%), does that in effect.
3. But for things you did not choose, like illness or disaster, there is no reason to penalize you, so it counts as pension income.
4. The pension act's reasons aim to "protect retirement benefits but open them for essential living costs"; the tax law's reasons decide "whether to claw back a tax break". Different aims, different lists.

## Where it breaks

- **A DB plan allows no early withdrawal.** The money is the company's fund (Financial Supervisory Service guidance).
- **Withdrawals for medical care have a cap.** It is the amount set by Ministry of Economy and Finance ordinance, which considers medical costs, carer costs, minimum living costs and so on (Enforcement Decree art. 20-2(2)).
- **Your own medical costs after 55** can be taken as a pension withdrawal from the one account designated as a medical-expense pension account, if you hand in proof within six months of payment (same article, (1)2 and (3)).
- **Borrow instead of withdrawing**: with a reason such as buying a home, the right to retirement pension benefits can be pledged as collateral for up to 50% of the balance (pension act art. 7(2), Enforcement Decree art. 2). A Ministry of Employment and Labor and FSS seminar (2026-05-14) also discussed loans secured on the pension as an alternative to closing IRPs.

## Check yourself

::: check
Jiwoo takes out 1,000 and pays 66 in tax. Why isn't it 165, 16.5% of everything taken out?

Because of the withdrawal order. The 600 that got no credit counts as leaving first and carries no tax; only the other 400 pays 16.5%.
:::

::: check
You can take money out of an IRP to buy a home, but you get no tax break. Explain why, law by law.

The pension act's Enforcement Decree accepts buying a home when you own none as a reason for early withdrawal, but buying a home is not among the Income Tax Act Enforcement Decree's unavoidable reasons. So it is taxed as a non-pension withdrawal.
:::

::: check
Work it out without looking. If Jiwoo takes out 500 instead of 1,000 from the same account (no reason), what is the tax?

The row of payments that got no credit holds 600, so all 500 comes from it. The tax is 0.
:::
