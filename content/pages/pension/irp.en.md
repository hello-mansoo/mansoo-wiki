---
{
  "title": "Individual Retirement Pension (IRP)",
  "summary": "A retirement pension account in your own name: it collects the retirement benefits you receive, adds your own payments, and invests them."
}
---
## Why bother?

Change companies three times and your severance pay arrives in three separate pieces. Will that money still be there when you retire?

If you spend each piece as it arrives, nothing is left for old age. The Individual Retirement Pension (IRP) is a container that **gathers those pieces into one account in your name and keeps them invested until after 55**. If you pay more into the same account yourself, you also get a tax credit.

## Names first

- **IRP**: a retirement pension that holds and invests lump sums or contributions the member puts in. Neither the amount you will receive nor the amount you must put in is fixed (Employee Retirement Benefit Security Act art. 2(10)).
- **Who can open one**: people who received retirement benefits as a lump sum, DB or DC members who want an extra account, the self-employed, short-hours or short-term workers with no retirement benefit plan, workers under severance pay, civil servants, soldiers, teachers and others (art. 24(2), Enforcement Decree art. 17).
- **Deferred retirement income**: retirement benefits that came into a pension account without retirement income tax being taken yet (Income Tax Act art. 146(2)).
- **Non-taxable contributions**: money you paid in but did not get a tax credit for. No tax is due when it comes out.
- **Annual pension limit**: how much you can take out as a pension in one year after 55. It is the start-of-year value ÷ (11 − pension year) × 120% (Income Tax Act Enforcement Decree art. 40-2).

An IRP is like a piggy bank with dividers. There is one bank, but each compartment is labelled with how its money came in, and on the way out the compartments empty in a set order.

## Step by step

Let's follow one IRP belonging to Jeong Minseo, a made-up member (unit: 10,000 won). It is one account, but **the money is recorded in separate rows by where it came from.**

| Event | Not credited | Deferred retirement income | Credited payments | Returns |
|---|---|---|---|---|
| Start | 0 | 0 | 0 | 0 |
| Severance of 2,000 comes in at a job change | 0 | **2,000** | 0 | 0 |
| Pays in 1,000 in one year, no pension savings account | **100** | 2,000 | **900** | 0 |
| Investing earns 150 | 100 | 2,000 | 900 | **150** |

Only 900 of the 1,000 goes to the credited row, because the pension account tax credit counts at most 9,000,000 won a year (Income Tax Act art. 59-3). The other 100 is money that got no credit.

When it comes out as a pension after 55, it leaves in the order the law sets (Enforcement Decree art. 40-3): ① not credited → ② deferred retirement income → ③ credited payments and returns.

::: sketch
```json
{"caption": "One IRP, four rows by source: the order money comes in, and the order it leaves after 55 (unit: 10,000 won)", "kind": "frames", "width": 800, "height": 450, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "The IRP is opened · four rows", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "each row is taxed differently on the way out", "size": 20}, {"id": "ax", "type": "line", "x": 240, "y": 94, "x2": 240, "y2": 344}, {"id": "lfree", "type": "text", "x": 24, "y": 135, "label": "not credited", "size": 20}, {"id": "tfree", "type": "text", "x": 550.1, "y": 135, "label": "tax 0 on the way out", "size": 20}, {"id": "lret", "type": "text", "x": 24, "y": 195, "label": "deferred severance", "size": 20}, {"id": "tret", "type": "text", "x": 533.6, "y": 195, "label": "70% of severance tax", "size": 20}, {"id": "lcred", "type": "text", "x": 24, "y": 255, "label": "credited payments", "size": 20}, {"id": "tcred", "type": "text", "x": 583.5, "y": 255, "label": "pension tax 5.5%", "size": 20}, {"id": "lgain", "type": "text", "x": 24, "y": 315, "label": "returns", "size": 20}, {"id": "tgain", "type": "text", "x": 583.5, "y": 315, "label": "pension tax 5.5%", "size": 20}], "note": "The IRP of Jeong Minseo, a made-up member. It is one account, but the money is written down **in rows by source**. The text on the right is the tax each row carries when taken as a pension after 55 (under 70, local income tax included)."}, {"title": "severance in", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "A job change brings in severance of 2,000", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "the retirement income tax is deferred", "size": 20}, {"id": "bret", "type": "box", "x": 240, "y": 172, "w": 200, "h": 46, "tone": "yellow", "fill": "hachure"}, {"id": "vret", "type": "text", "x": 448, "y": 195, "label": "2,000", "size": 20}], "note": "A job change brings in severance pay of **2,000**. Its retirement income tax was not withheld but deferred, so it goes in the ==deferred retirement income== row.", "guess": {"ask": "1,000 paid in (no pension savings account). How much goes to the credited row?", "choices": ["900", "1,000"], "answer": ["900"]}}, {"title": "own payment", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "1,000 paid in during one year", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "credit counts up to 900 a year → 100 not credited", "size": 20}, {"id": "bfree", "type": "box", "x": 240, "y": 112, "w": 10, "h": 46, "tone": "blue", "fill": "hachure"}, {"id": "vfree", "type": "text", "x": 258, "y": 135, "label": "100", "size": 20}, {"id": "bcred", "type": "box", "x": 240, "y": 232, "w": 90, "h": 46, "tone": "blue", "fill": "hachure"}, {"id": "vcred", "type": "text", "x": 338, "y": 255, "label": "900", "size": 20}], "note": "Minseo pays in 1,000 in a year (no pension savings account). The tax credit counts **up to 900 a year**, so 900 goes to the credited row and ==the other 100 is not credited==."}, {"title": "returns", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Investing adds 150", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "balance 3,150 · first-year limit 3,150 ÷ 10 × 1.2 = 378", "size": 20}, {"id": "bgain", "type": "box", "x": 240, "y": 292, "w": 15, "h": 46, "tone": "blue", "fill": "hachure"}, {"id": "vgain", "type": "text", "x": 263, "y": 315, "label": "150", "size": 20}], "note": "A year of investing adds **150**. Returns are taxed by the same rule as credited payments. The balance is ==3,150==.", "guess": {"ask": "Taking out 300: which row empties first?", "choices": ["not credited", "deferred severance", "returns"], "answer": ["not credited"]}}, {"title": "taking out 300", "remove": ["bfree", "vfree"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "After 55, the first year: take out 300", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "not credited 100 → deferred severance 200, in that order", "size": 20}, {"id": "bret", "type": "box", "x": 240, "y": 172, "w": 180, "h": 46, "tone": "yellow", "fill": "hachure"}, {"id": "vret", "type": "text", "x": 448, "y": 195, "label": "1,800", "size": 20}, {"id": "out", "type": "text", "x": 24, "y": 392, "label": "300 out = 100 (tax 0) + 200 (70% of severance tax)", "tone": "red", "size": 20}, {"id": "xfree", "type": "box", "x": 240, "y": 112, "w": 10, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "xret", "type": "box", "x": 420, "y": 172, "w": 20, "h": 46, "tone": "red", "fill": "hachure"}], "note": "In the first year after 55, Minseo takes out 300. That is within the first-year limit of 378, so it counts as a pension. In the legal order, ==the 100 not credited== leaves first, then **200 of deferred severance**. The credited row is untouched for now."}]}
```
:::

Each line is one row. The bar's length is the amount in that row, and the text on the right is the tax that row carries when taken as a pension after 55 (under 70, local income tax included). In the last picture, the red pieces are what was just taken out.

Let's check the order rule in code.

```python
# Unit: 10,000 won. The IRP of Jeong Minseo, a made-up member. Money leaves the rows in the order the law sets.
buckets = {"not credited": 100, "deferred retirement income": 2000, "credited payments+returns": 900 + 150}
balance = sum(buckets.values())
limit = balance / (11 - 1) * 1.2          # annual pension limit (pension year 1)
print(f"balance {balance}, year-1 pension limit {limit:g}")

def withdraw(amount):
    for name in buckets:                  # the order they are written in is the order they leave
        take = min(amount, buckets[name])
        if take:
            buckets[name] -= take
            amount -= take
            print(f"  {take} from {name}")

print("take out 300")
withdraw(300)
print("rows left:", buckets)
```

Output

```text
balance 3150, year-1 pension limit 378
take out 300
  100 from not credited
  200 from deferred retirement income
rows left: {'not credited': 0, 'deferred retirement income': 1800, 'credited payments+returns': 1050}
```

The tax on each row: ① money not credited carries no tax. ② Deferred retirement income is taxed at 70% of the original retirement income tax (up to the 10th year in which a pension is actually received). ③ Credited payments and returns pay pension income tax (5% under 70, plus local income tax).

## Where it breaks

- **The payment limit** is 18,000,000 won a year, together with pension savings accounts (Enforcement Decree art. 17-2, Income Tax Act Enforcement Decree art. 40-2(2)). Retirement benefits moved in do not count against it.
- **Early withdrawals need a reason.** Buying a home when you own none, a rental deposit, medical costs for six months or more of treatment, bankruptcy or rehabilitation within the last five years, a disaster, or repaying a loan secured on the pension (Enforcement Decree art. 18(2)). Without a reason you cannot take out part of it; you have to close the account.
- **If you close it**, deferred retirement income pays the deferred retirement income tax, and credited payments and returns pay other income tax.
- **How you receive it**: from 55, as a pension (paid over at least five years) or as a lump sum (Enforcement Decree art. 18(1)).
- **Investing**: risky assets up to 70%, and the same rules as DC for choosing investments and for the default option (art. 24(4)).
- **Workplaces with fewer than 10 employees**: with the employees' consent, the employer can pay contributions into their IRPs instead of setting up another retirement benefit plan (art. 25).

## Check yourself

::: check
Why does one IRP record its money in separate rows by source? Explain it in your own words.

Because the tax on the way out differs by source. Payments that got no credit carry no tax; severance pays retirement income tax (reduced if taken as a pension); credited payments and returns pay pension income tax or other income tax.
:::

::: check
Someone with no pension savings account pays 12,000,000 won into an IRP in one year. How much counts for the tax credit, and how much is non-taxable?

9,000,000 won counts for the credit; the other 3,000,000 won is a non-taxable contribution that got no credit. It is within the 18,000,000 won payment limit, so paying it in is allowed.
:::

::: check
Try it without looking. After the 300 in the picture, the member takes out another 300 the next year. Which row does it come from, and how much?

The not-credited row is already 0, so 300 comes out of deferred retirement income (1,800 → 1,500). The credited payments and returns row shrinks only after the deferred retirement income is used up.
:::
