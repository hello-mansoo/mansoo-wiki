---
{
  "title": "Pension income tax",
  "summary": "Money from a pension account is taxed at different rates depending on where it came from and how much you receive in a year."
}
---
## Why bother?

The same amount arrives from your pension account every month, so why does the tax differ from month to month and from person to person?

Depending on **where the money came from**, the tax can be 0%, a little over 1%, 5%, or 15%. Whether the amount received in a year crosses a threshold can even change how the tax is calculated. Knowing these rules lets you take the same retirement savings with less cut away.

## Names first

- **Pension withdrawal**: taking money out after applying to start at 55 or older, with the account at least five years old, and within the annual pension limit (Income Tax Act Enforcement Decree art. 40-2(3)). Money taken this way is pension income.
- **Private pension income**: income withdrawn as a pension from a pension account, as opposed to public pension income such as the National Pension (Income Tax Act art. 20-3).
- **Withholding rate**: the rate the financial company takes off when it pays you. For credited payments and investment returns taken as a pension, it is 5% under 70, 4% from 70 to under 80, and 3% from 80; a life annuity paid until death is 3% (art. 129(1)5-2). The 3% for life annuities applies to payments received from 1 January 2026; before that it was 4% (National Tax Service guidance).
- **Separate taxation**: the tax is settled by withholding, without adding the income to your other income. The opposite, adding it to other income and applying the basic rates, is **comprehensive taxation**.
- **Local income tax**: an extra 10% of the income tax. So 5% is really 5.5% (Financial Supervisory Service guidance).

As an analogy, a pension account is one tap fed by three water tanks. The water comes out of the same tap, but the charge depends on which tank it came from.

## Step by step

Split by source the money Choi Eunsu, a made-up 66-year-old, received from pension accounts over one year (unit: 10,000 won; local income tax included).

| Source | Amount received | Rule applied |
|---|---|---|
| Payments that got no credit | 200 | not taxed |
| Severance (deferred retirement income), pension year 3 | 1,000 | 70% of the original retirement income tax rate of 1.36% |
| Credited payments + investment returns | 1,400 | 5% under 70; 1,500 or less for the year, so separate taxation settles it |

The 1.36% on the severance row is the effective rate worked out in the retirement income tax page's example (severance of 50 million won, 10 years of service). Now let's work out each row's tax, and add an event where the third row grows to 1,600.

::: sketch
```json
{"caption": "Tax on one year of pension income at 66, row by row, and the moment it crosses 1,500 (10,000 won; local tax included)", "kind": "frames", "width": 720, "height": 430, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Choi Eunsu, 66: 2,600 received in a year", "tone": "red"}, {"id": "ax", "type": "line", "x": 240, "y": 94, "x2": 240, "y2": 316}, {"id": "l0", "type": "text", "x": 24, "y": 136, "label": "not credited", "size": 18}, {"id": "b0", "type": "box", "x": 240, "y": 112, "w": 34, "h": 48, "size": 18}, {"id": "a0", "type": "text", "x": 286, "y": 136, "label": "200", "size": 18}, {"id": "l1", "type": "text", "x": 24, "y": 206, "label": "severance (yr 3)", "size": 18}, {"id": "b1", "type": "box", "x": 240, "y": 182, "w": 170, "h": 48, "label": "1,000", "size": 18}, {"id": "l2", "type": "text", "x": 24, "y": 276, "label": "credited + returns", "size": 18}, {"id": "b2", "type": "box", "x": 240, "y": 252, "w": 238, "h": 48, "label": "1,400", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 384, "label": "total tax = ?", "size": 22}], "note": "Choi Eunsu, a made-up 66-year-old, received money from pension accounts over one year; it is split into three rows by source. Each row's tax is worked out separately, and every figure includes local income tax (10% of income tax).", "guess": {"ask": "What tax is due on the 200 that got no credit?", "choices": ["0", "11", "33"], "answer": ["0"]}}, {"title": "not credited", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Money not credited: tax 0", "tone": "red"}, {"id": "b0", "type": "box", "x": 240, "y": 112, "w": 34, "h": 48, "tone": "blue", "fill": "hachure", "size": 18}, {"id": "f0", "type": "text", "x": 332.5, "y": 136, "label": "× 0 = 0", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 384, "label": "total tax = 0 + …", "size": 22}], "note": "The **200** that got no credit when paid in has already been taxed, so ==no tax is due==.", "guess": {"ask": "Tax on severance of 1,000 (original effective rate 1.36%, pension year 3)?", "choices": ["about 10.5", "about 15", "55"], "answer": ["about 10.5"]}}, {"title": "severance", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Severance: 70% of its original rate", "tone": "red"}, {"id": "b1", "type": "box", "x": 240, "y": 182, "w": 170, "h": 48, "label": "1,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "f1", "type": "text", "x": 422, "y": 206, "label": "× 1.36% × 70% × 1.1 ≈ 10.5", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 384, "label": "total tax = 0 + 10.5 + …", "size": 22}], "note": "Severance of 1,000 pays only 70% of its original effective retirement income tax rate of **1.36%** (pension year 3; 70% up to year 10). 1,000 × 1.36% × 70% = 9.52, or ==about 10.5== with local income tax."}, {"title": "credited + returns", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Credited money + returns: 5%", "tone": "red"}, {"id": "b2", "type": "box", "x": 240, "y": 252, "w": 238, "h": 48, "label": "1,400", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "f2", "type": "text", "x": 507, "y": 276, "label": "× 5% × 1.1 = 77", "size": 18}, {"id": "ln", "type": "line", "x": 495, "y": 240, "x2": 495, "y2": 312, "tone": "red"}, {"id": "lnt", "type": "text", "x": 469.7, "y": 330, "label": "1,500", "tone": "red", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 384, "label": "total tax = 0 + 10.5 + 77 = 87.5", "size": 22}], "note": "Credited money and investment returns of 1,400 are taxed at **5%** because he is under 70. It is 1,500 or less for the year, so separate taxation settles it: 1,400 × 5.5% = ==77==, and the total tax is 87.5.", "guess": {"ask": "At 1,600, how much of that row leaves separate taxation?", "choices": ["100", "1,600"], "answer": ["1,600"]}}, {"title": "if it is 1,600", "remove": ["f2"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "If the third row becomes 1,600", "tone": "red"}, {"id": "b2", "type": "box", "x": 240, "y": 252, "w": 272, "h": 48, "label": "1,600", "tone": "red", "fill": "hachure", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 384, "label": "over 1,500: all 1,600 leaves separate taxation", "size": 22}], "note": "Raise the third row to 1,600 and it **crosses the 1,500 line**. Not just the 100 over, but ==all 1,600== leaves separate taxation, and next May he chooses between comprehensive taxation and 15% separate taxation."}, {"title": "summary", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "200 more received, and the tax?", "tone": "red"}, {"id": "f2", "type": "text", "x": 524, "y": 276, "label": "× 15% × 1.1 = 264", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 384, "label": "choosing 15%: 0 + 10.5 + 264 = 274.5", "size": 22}], "note": "Choosing 15% separate taxation gives 1,600 × 16.5% = **264**, so the total becomes ==274.5==. He received 200 more and the tax rose by 187. Comprehensive taxation may come out lower, so in practice compare the two."}]}
```
:::

Each row is one source. Blue rows have had their tax worked out, outlined rows not yet, and red marks the 1,500 line and the row that crossed it. The formula is to the right of each row, and the total tax is at the bottom.

Here is the same calculation in code.

```python
# Unit: 10,000 won. What Choi Eunsu, a made-up 66-year-old, received in a year. Tax includes local income tax (10% of income tax).
def taxes(free, severance, credited, sev_rate=0.0136):
    t_free = 0                                    # money that got no credit: not taxed
    t_sev = severance * sev_rate * 0.70 * 1.1     # 70% of the original retirement income tax rate (up to pension year 10)
    if credited <= 1500:
        t_cred = credited * 0.05 * 1.1            # 5% under 70; separate taxation settles it
        how = "settled by 5% separate taxation"
    else:
        t_cred = credited * 0.15 * 1.1            # over 1,500: if all of it is taxed at the 15% separate rate
        how = "if 15% separate taxation is chosen; compare with comprehensive taxation"
    return t_free, t_sev, t_cred, how

for credited in (1400, 1600):
    f, s, c, how = taxes(200, 1000, credited)
    print(f"credited + returns {credited}: {f} + {s:.3f} + {c:.1f} = {f + s + c:.1f} ({how})")
```

Output

```text
credited + returns 1400: 0 + 10.472 + 77.0 = 87.5 (settled by 5% separate taxation)
credited + returns 1600: 0 + 10.472 + 264.0 = 274.5 (if 15% separate taxation is chosen; compare with comprehensive taxation)
```

The 1,500 line applies to **the whole amount**, not just the part above it. All 1,600 leaves separate taxation, and when filing comprehensive income tax the next May you choose between 15% separate taxation and comprehensive taxation (art. 64-4).

## Why it works

1. Money that got no credit when paid in has already been taxed, so it is not taxed again.
2. Severance is money whose retirement income tax was deferred, so that tax is the base, cut more the longer you spread it out (70% up to year 10, 60% up to year 20, 50% after).
3. Credited money and returns are being taxed for the first time, so they pay pension income tax. The rate is lower the older you are and for life annuities, which nudges people to spread withdrawals over a long time.
4. Small amounts are settled simply by separate taxation; large ones go back to the principle of comprehensive taxation, with 15% separate taxation offered as an option. Since 2024 the line is 15,000,000 won a year (12,000,000 won before).

## Where it breaks

- **What the 1,500 total leaves out**: severance taken as a pension, and money taken for medical or other unavoidable reasons, are taxed separately whatever the amount and are not added to the 1,500 total (art. 14(3)9 (a), (b)).
- **Public pensions are separate.** Public pensions such as the National Pension are withheld using the simplified tax table, settled at year-end and taxed comprehensively. The 1,500 line applies only to private pensions.
- **Anything above the annual pension limit** is treated as a non-pension withdrawal and pays other income tax (credited money and returns) or the full retirement income tax (severance) (Enforcement Decree art. 40-2(5)).
- **When an age rate and the life-annuity rate both apply**, the lower one is used (art. 129(1)5-2, latter part).

## Check yourself

::: check
Private pension income from pension accounts rises by 20, from 1,490 to 1,510. Why can the tax jump?

Because the 1,500 line applies to the whole amount, not just the part above it. All 1,510 leaves separate taxation, and you must choose comprehensive taxation or 15% separate taxation.
:::

::: check
Why does the rate on severance taken as a pension differ from person to person? Explain it in your own words.

Because the pension rate is not a fixed number: it is the person's original effective retirement income tax rate times 70% (or 60%, 50%). Different severance amounts and years of service give different effective rates.
:::

::: check
Work it out without looking. A 72-year-old takes 1,000 a year as a pension from credited money and returns. What is the tax, including local income tax?

From 70 to under 80 the rate is 4%, or 4.4% with local income tax. 1,000 × 4.4% = 44. It is 1,500 or less, so separate taxation settles it.
:::
