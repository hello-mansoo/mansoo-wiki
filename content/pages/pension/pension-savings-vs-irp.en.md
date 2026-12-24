---
{
  "title": "Pension savings account vs IRP",
  "summary": "Two pension accounts that share one tax credit but rest on different laws, so their limits, investment rules and early-withdrawal rules differ."
}
---
## Why bother?

You plan to put 9,000,000 won into pension accounts this year. All of it into pension savings, or some into an IRP?

A pension savings account and an IRP are both "pension accounts", so their tax credit and ways of paying out look alike. But a pension savings account is **a personal savings product defined by the Income Tax Act**, while an IRP is **a retirement pension defined by the Employee Retirement Benefit Security Act**. Different laws mean different rules on who can join, what you can invest in, and when you can take money out. Miss the difference and you can waste part of the credit limit, or find you cannot get at your money when you need it.

## Names first

- **Pension savings account**: an account set up as a trust, a fund (a brokerage contract for collective investment securities) or an insurance policy and named "pension savings" (Income Tax Act Enforcement Decree art. 40-2(1)1). According to the FSS integrated pension portal, products from March 2013 on have no restriction on who can join.
- **Individual Retirement Pension (IRP)**: a retirement pension account that receives transferred retirement benefits or your own contributions (Employee Retirement Benefit Security Act art. 24).
- **Pension account payment limit**: 18,000,000 won a year for both accounts together (Income Tax Act Enforcement Decree art. 40-2(2)).
- **Tax credit limits**: up to 6,000,000 won of pension savings counts, and up to 9,000,000 won for both accounts together (Income Tax Act art. 59-3).

As an analogy, the two accounts are neighbours who share one door to the same tax benefit. There is one door, but each house keeps its own rules.

## Step by step

First, compare three ways for a made-up employee (total pay 50,000,000 won) to put in 9,000,000 won in one year. Total pay is at or below 55,000,000 won, so the credit rate is 15%, with local income tax (10% of income tax) on top.

```python
# Unit: 10,000 won. Total pay 50,000,000 won (at or below 55,000,000 won -> credit rate 15%); local income tax is 10% of income tax.
def credit(savings, irp):
    base = min(min(savings, 600) + irp, 900)   # pension savings count up to 600, both together up to 900
    tax = base * 0.15
    return base, tax, tax * 1.1

for savings, irp in ((900, 0), (600, 300), (0, 900)):
    base, tax, total = credit(savings, irp)
    print(f"savings {savings} + IRP {irp}: counted {base}, income tax cut {tax:g}, with local tax {total:g}")
```

Output

```text
savings 900 + IRP 0: counted 600, income tax cut 90, with local tax 99
savings 600 + IRP 300: counted 900, income tax cut 135, with local tax 148.5
savings 0 + IRP 900: counted 900, income tax cut 135, with local tax 148.5
```

Put all 900 into pension savings and 300 earns no credit. That 300 only becomes a non-taxable amount you can later take out tax-free.

Now let's send the same events to both accounts and see where the rules split.

::: sketch
```json
{"caption": "Same events, two accounts (pension savings vs IRP): credit limits, risky assets, partial withdrawal, single stocks", "kind": "frames", "width": 700, "height": 440, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Two accounts, two different laws", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "total pay 50 million won · credit rate 15%", "size": 20}, {"id": "mid", "type": "line", "x": 350, "y": 96, "x2": 350, "y2": 420}, {"id": "a0", "type": "text", "x": 30, "y": 112, "label": "pension savings", "size": 22}, {"id": "w0", "type": "text", "x": 30, "y": 144, "label": "Income Tax Act account", "size": 18}, {"id": "a1", "type": "text", "x": 370, "y": 112, "label": "IRP", "size": 22}, {"id": "w1", "type": "text", "x": 370, "y": 144, "label": "pension act + Income Tax Act", "size": 18}], "note": "On the left is a **pension savings account**, on the right an **IRP**. Both are pension accounts, so the tax credit and the ways of receiving money look alike. But pension savings follow only the Income Tax Act, while an IRP also follows the Employee Retirement Benefit Security Act. Let's send the same events to both."}, {"title": "savings 900", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "900 into pension savings only", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "counted 600 → income tax −90 (−99 with local tax)", "size": 20}, {"id": "mid", "type": "line", "x": 350, "y": 96, "x2": 350, "y2": 280}, {"id": "bst", "type": "text", "x": 30, "y": 172, "label": "paid in 900", "size": 18}, {"id": "bs", "type": "box", "x": 30, "y": 190, "w": 270, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "cap", "type": "line", "x": 210, "y": 182, "x2": 210, "y2": 248, "tone": "red"}, {"id": "capt", "type": "text", "x": 102.4, "y": 266, "label": "limit 600", "tone": "red", "size": 18}, {"id": "tot", "type": "box", "x": 30, "y": 320, "w": 180, "h": 50, "label": "counted 600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tott", "type": "text", "x": 220, "y": 345, "label": "← both accounts, up to 900", "size": 18}], "note": "An employee with total pay of 50 million won puts 900 a year **into pension savings only**. Pension savings count only up to 600, so ==600== counts and income tax falls by 90. The extra 300 gets no credit.", "guess": {"ask": "Split it, savings 600 + IRP 300. How much counts?", "choices": ["600", "900"], "answer": ["900"]}}, {"title": "600 + 300", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Savings 600 + IRP 300", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "counted 900 → income tax −135 (−148.5 with local tax)", "size": 20}, {"id": "bst", "type": "text", "x": 30, "y": 172, "label": "paid in 600", "size": 18}, {"id": "bs", "type": "box", "x": 30, "y": 190, "w": 180, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "bit", "type": "text", "x": 370, "y": 172, "label": "paid in 300", "size": 18}, {"id": "bi", "type": "box", "x": 370, "y": 190, "w": 90, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "tot", "type": "box", "x": 30, "y": 320, "w": 270, "h": 50, "label": "counted 900", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tott", "type": "text", "x": 310, "y": 345, "label": "← both accounts, up to 900", "size": 18}], "note": "Now the 900 is split: savings 600 + IRP 300. That fills the total limit of 900, so ==900== counts and income tax falls by **135** (148.5 with local income tax).", "guess": {"ask": "Which account can hold 80% of its balance in a stock ETF?", "choices": ["both", "savings only", "IRP only"], "answer": ["savings only"]}}, {"title": "stocks 80%", "remove": ["bst", "bs", "cap", "capt", "bit", "bi", "tot", "tott"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "I want 80% in a stock ETF", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "800 of a 1,000 balance in a stock ETF", "size": 20}, {"id": "mid", "type": "line", "x": 350, "y": 96, "x2": 350, "y2": 420}, {"id": "s0", "type": "box", "x": 30, "y": 200, "w": 300, "h": 64, "label": "allowed", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "r0", "type": "text", "x": 30, "y": 300, "label": "outside the pension act's cap", "size": 18}, {"id": "s1", "type": "box", "x": 370, "y": 200, "w": 300, "h": 64, "label": "70% at most", "tone": "red", "fill": "hachure", "size": 24}, {"id": "r1", "type": "text", "x": 370, "y": 300, "label": "Enforcement Rule art. 10", "size": 18}], "note": "You want 800 of a 1,000 balance in a stock ETF. Pension savings have no risky-asset cap under the pension act, so it is ==allowed==. An IRP can hold risky assets **up to 70%** only.", "guess": {"ask": "Which account lets you take out part with no legal reason?", "choices": ["both", "savings only", "IRP only"], "answer": ["savings only"]}}, {"title": "partial withdrawal", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "I need 300 now, no legal reason", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "a partial early withdrawal", "size": 20}, {"id": "r0", "type": "text", "x": 30, "y": 300, "label": "taxed as non-pension", "size": 18}, {"id": "s1", "type": "box", "x": 370, "y": 200, "w": 300, "h": 64, "label": "not allowed", "tone": "red", "fill": "hachure", "size": 24}, {"id": "r1", "type": "text", "x": 370, "y": 300, "label": "no reason → close it", "size": 18}], "note": "Something urgent comes up and you want just 300 out, with no legal reason. Pension savings ==allow a partial withdrawal== if the contract does (taxed under the non-pension rule). An IRP does **not** allow one without a legal reason; you would have to close the account."}, {"title": "single stock", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "I want to buy a single stock", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "buying one company's shares directly", "size": 20}, {"id": "s0", "type": "box", "x": 30, "y": 200, "w": 300, "h": 64, "label": "not allowed", "tone": "red", "fill": "hachure", "size": 24}, {"id": "r0", "type": "text", "x": 30, "y": 300, "label": "fund type holds funds only", "size": 18}, {"id": "r1", "type": "text", "x": 370, "y": 300, "label": "Supervisory Reg. art. 11(2)", "size": 18}], "note": "Neither account lets you buy a single company's shares directly. A fund-type pension savings contract holds only funds (collective investment securities), and for an IRP the Retirement Pension Supervisory Regulation bans direct investment in equity securities."}]}
```
:::

Pension savings are on the left, the IRP on the right. Blue means "allowed", red means "not allowed or limited", and the text underneath gives the reason.

To sum up:

| Item | Pension savings | IRP | Why they differ |
|---|---|---|---|
| Risky assets | no cap under the pension act | up to 70% of the balance | the rule protecting retirement benefits (Enforcement Rule art. 10) applies only to retirement pensions |
| Capital-guaranteed products | only the insurance type is guaranteed (trust type no longer sold from 2018, fund type not guaranteed) | can hold deposits and other principal-and-interest-guaranteed options | an IRP follows the retirement pension list of investment options (Enforcement Decree art. 25) |
| Partial withdrawal | possible if the contract allows (taxed under the non-pension rule) | only with a legal reason | the pension act's early-withdrawal limits apply only to the IRP (Enforcement Decree art. 18) |
| Default option | does not apply | applies | art. 24(4) of the pension act applies the DC rules |
| Who can join | no restriction | workers, the self-employed and others with income | an IRP is a container for retirement benefits, so it assumes wage or business income |

## Where it breaks

- **Moving between the two**: before pension payments start, moving money between a pension savings account and an IRP is, as a rule, treated as a withdrawal. But moving **the whole** of an account that is 55 or older and at least five years old is not (Income Tax Act Enforcement Decree art. 40-4(1)1, (2)).
- **Moving within the same kind** (pension savings → pension savings at another company) is not treated as a withdrawal (same article, (1) main text).
- **The conditions for receiving are the same.** After 55, with the account at least five years old, and within the annual pension limit, what you take out is taxed as pension income (Enforcement Decree art. 40-2(3)). Retirement benefits in an IRP can be taken as a pension without the five-year condition.
- **The fee structures differ.** An IRP charges account management and asset custody fees plus product fees; a fund-type pension savings account mainly charges fund fees. Check actual rates in the comparison disclosures on the integrated pension portal.
- **A credit rate changes for payments from 2027.** The Income Tax Act amendment promulgated on 2026-12-22 (Act No. 22151, in force 2027-01-01) deals with the credit rate on young people's retirement pension account payments, but who qualifies and from when still need checking. The 15% and 12% calculations above are for 2026; see the page on the tax credit for contributions for details.

## Check yourself

::: check
Put 9,000,000 won into pension savings, and only 6,000,000 won of it earns the credit. Why?

Article 59-3 of the Income Tax Act counts pension savings payments only up to 6,000,000 won, and up to 9,000,000 won together with retirement pensions such as an IRP. The other 3,000,000 won counts only if it goes into a retirement pension account.
:::

::: check
Using the underlying laws, explain why only the IRP has the 70% risky-asset cap and the limits on early withdrawal.

An IRP is a retirement pension under the Employee Retirement Benefit Security Act, so the investment cap that protects retirement benefits (Enforcement Rule art. 10) and the list of early-withdrawal reasons (Enforcement Decree art. 18) apply. A pension savings account is just a pension account under the Income Tax Act and does not follow that act.
:::

::: check
Work it out without looking. Someone with total pay of 50,000,000 won puts 400 into pension savings and 300 into an IRP (unit: 10,000 won). How much counts, and how much does income tax fall?

The 400 of savings is within the 600 limit, so all of it counts; add the IRP's 300 and it is 700. That is within the total limit of 900, so 700 counts and income tax falls by 700 × 15% = 105.
:::
