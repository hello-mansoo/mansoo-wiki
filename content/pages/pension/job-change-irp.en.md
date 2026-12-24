---
{
  "title": "Moving retirement benefits to an IRP on a job change",
  "summary": "Change jobs before 55 and your retirement benefit goes into an IRP with its tax deferred; close the IRP and that tax is due."
}
---
## Why bother?

You changed jobs and 50,000,000 won of severance landed in an IRP. If you take it out and spend it now, what do you lose?

According to the Ministry of Employment and Labor, the average length of service for workers in 2025 was 7.1 years. That means receiving retirement benefits several times over a working life, and each time it is tempting to spend the "windfall". So the law requires that **retirement benefits go into your own IRP** if you leave before 55, and the tax law **defers the retirement income tax instead of withholding it** while the money stays in a pension account. What you do at the moment you change jobs decides whether that money is still there in old age.

## Names first

- **IRP transfer rule**: severance pay, DB benefits and DC balances are paid by moving them into an Individual Retirement Pension (IRP) account the worker names (Employee Retirement Benefit Security Act art. 9(2), 17(4), 19(2)). If none is named, they go into an IRP in the worker's name (art. 9(3), 17(5)).
- **Exceptions**: leaving at 55 or older, a benefit at or below an amount the Ministry announces, death, foreign workers with a work visa leaving Korea, repaying a loan secured on the pension, and so on (Enforcement Decree art. 3-2, 9). The announced amount needs checking in official material.
- **Tax deferral**: if retirement income is paid into a pension account, or put into one within 60 days of receiving it, the retirement income tax is not withheld until a non-pension withdrawal. If it was already withheld, you can apply for a refund (Income Tax Act art. 146(2)).
- **In-kind transfer**: a DC member's request to move the investments as they are into the IRP, without selling them for cash (pension act art. 20(6), (7)).

As an analogy, tax deferral is telling the cashier "I'll pay on the way out". While you stay in the shop (the pension account) you pay nothing, and how much you pay depends on which door you leave by: closing the account, or a pension.

## Step by step

Yoon Seojin, a made-up 35-year-old, leaves a company after 10 years for another job. Her severance is 50,000,000 won, and as worked out on the retirement income tax page, its original retirement income tax is 680,000 won (plus 68,000 won of local income tax).

::: sketch
```json
{"caption": "At a job change, severance of 5,000 goes into an IRP and its tax is deferred; close it and you pay at once (10,000 won)", "kind": "frames", "width": 720, "height": 420, "frames": [{"title": "before leaving", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Yoon Seojin, 35, leaves after 10 years", "tone": "red"}, {"id": "cot", "type": "text", "x": 24, "y": 112, "label": "old employer", "size": 20}, {"id": "co", "type": "box", "x": 24, "y": 130, "w": 170, "h": 90, "label": "5,000 due", "size": 20}, {"id": "irpt", "type": "text", "x": 280, "y": 112, "label": "Seojin's IRP", "size": 20}, {"id": "irp", "type": "box", "x": 280, "y": 130, "w": 170, "h": 90, "label": "0", "size": 20}, {"id": "l1", "type": "text", "x": 24, "y": 300, "label": "severance 5,000 (10 years of service)", "size": 22}, {"id": "l2", "type": "text", "x": 24, "y": 344, "label": "original retirement income tax 68 (1.36%)", "size": 20}], "note": "Yoon Seojin, a made-up 35-year-old, leaves a company after 10 years for another job. Her severance is **5,000**, and as worked out on the retirement income tax page, its original retirement income tax is 68.", "guess": {"ask": "Leaving before 55, where does the severance go?", "choices": ["bank account", "her own IRP"], "answer": ["her own IRP"]}}, {"title": "into the IRP", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Into the IRP within 14 days", "tone": "red"}, {"id": "co", "type": "box", "x": 24, "y": 130, "w": 170, "h": 90, "label": "0", "size": 20}, {"id": "irp", "type": "box", "x": 280, "y": 130, "w": 170, "h": 90, "label": "5,000", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "a1", "type": "arrow", "x": 200, "y": 175, "x2": 274, "y2": 175, "label": "14 days", "size": 18}, {"id": "l1", "type": "text", "x": 24, "y": 300, "label": "withheld 0 · the tax of 68 is deferred", "size": 22}, {"id": "l2", "type": "text", "x": 24, "y": 344, "label": "deferred retirement income 5,000", "size": 20}], "note": "She is leaving before 55, so within 14 days the company pays the severance ==into the IRP she named==. Retirement income paid into a pension account has no tax withheld, so **0** is taken. The 68 has not vanished; it has been deferred.", "guess": {"ask": "Close the IRP 3 months later: how much tax right away?", "choices": ["0", "47.6", "74.8"], "answer": ["74.8"]}}, {"title": "closed 3 months later", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Closing it 3 months later", "tone": "red"}, {"id": "irp", "type": "box", "x": 280, "y": 130, "w": 170, "h": 90, "label": "0", "size": 20}, {"id": "outt", "type": "text", "x": 536, "y": 112, "label": "bank account", "size": 20}, {"id": "out", "type": "box", "x": 536, "y": 130, "w": 160, "h": 90, "label": "4,925.2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "a2", "type": "arrow", "x": 456, "y": 175, "x2": 530, "y2": 175, "tone": "red"}, {"id": "l1", "type": "text", "x": 24, "y": 300, "label": "deferred 68 + local tax 6.8 = 74.8 paid now", "tone": "red", "size": 22}, {"id": "l2", "type": "text", "x": 24, "y": 344, "label": "money in hand 4,925.2", "size": 20}], "note": "If something urgent comes up and she closes the IRP three months later, she pays the deferred retirement income tax of 68 plus local income tax of 6.8, ==74.8== in all, at once and with no discount. Any investment returns would pay other income tax on top.", "guess": {"ask": "Kept, then taken as a pension after 55 within 10 years: the income tax?", "choices": ["68", "47.6", "0"], "answer": ["47.6"]}}, {"title": "kept", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Keeping it, a pension after 55", "tone": "red"}, {"id": "irp", "type": "box", "x": 280, "y": 130, "w": 170, "h": 90, "label": "5,000", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "outt", "type": "text", "x": 536, "y": 112, "label": "pension 55+", "size": 20}, {"id": "out", "type": "box", "x": 536, "y": 130, "w": 160, "h": 90, "label": "70% taxed", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "a2", "type": "arrow", "x": 456, "y": 175, "x2": 530, "y2": 175, "tone": "blue"}, {"id": "l1", "type": "text", "x": 24, "y": 300, "label": "all received by year 10: 68 × 70% = 47.6", "size": 22}, {"id": "l2", "type": "text", "x": 24, "y": 344, "label": "local tax 4.76 on top · returns 0", "size": 20}], "note": "If she keeps it and takes a pension after 55, she pays only **70%** of the original tax up to the 10th year in which she actually receives a pension. Received entirely within that time: ==47.6==. The longer it stays, the better."}, {"title": "the 60-day rule", "remove": ["a1"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "If it went to an ordinary account", "tone": "red"}, {"id": "irp", "type": "box", "x": 280, "y": 130, "w": 170, "h": 90, "label": "paid back in", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "outt", "type": "text", "x": 536, "y": 112, "label": "bank account", "size": 20}, {"id": "out", "type": "box", "x": 536, "y": 130, "w": 160, "h": 90, "label": "tax taken", "size": 20}, {"id": "a2", "type": "arrow", "x": 530, "y": 175, "x2": 456, "y2": 175, "label": "60 days", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 24, "y": 300, "label": "pay it into a pension account within 60 days", "size": 22}, {"id": "l2", "type": "text", "x": 24, "y": 344, "label": "and apply for the tax withheld back", "size": 20}], "note": "Even if, for an exceptional reason, the money went to an ordinary account with the retirement income tax already withheld, paying it into a pension account ==within 60 days== of receiving it lets her apply to get that tax back."}]}
```
:::

On the left is her old employer, in the middle her IRP, and on the right where the money goes next (unit: 10,000 won). Yellow is money sitting in the IRP with its tax deferred, red is the path where tax is paid at once, and blue is the path with the discount.

Let's check the tax in each case in code.

```python
# Unit: 10,000 won. Made-up Yoon Seojin: 10 years of service, severance 5,000, original retirement income tax 68 (1.36%). Returns set to 0.
severance, tax = 5000, 68
local = tax * 0.1                          # local income tax = 10% of income tax
print("tax withheld on the day it lands in the IRP:", 0)
print(f"close the IRP 3 months later: tax {tax + local:g}, money in hand {severance - tax - local:g}")
print(f"after 55, as a pension, all within year 10: income tax {tax * 0.7:g} + local income tax {local * 0.7:g}")
```

Output

```text
tax withheld on the day it lands in the IRP: 0
close the IRP 3 months later: tax 74.8, money in hand 4925.2
after 55, as a pension, all within year 10: income tax 47.6 + local income tax 4.76
```

The difference between closing it and keeping it is less "pay or don't pay" than **when, and with how much off**. Close it and the deferred tax is paid at once with no discount; any investment returns pay other income tax on top.

## Why it works

1. Retirement benefits are meant for income in old age, so the law sets the payment route itself to an IRP, putting one step between the money and spending it.
2. The tax law defers the tax while the money stays in a pension account, so there is no need to close it.
3. Taken later as a pension, the deferred tax is cut (to 70%, 60%, 50%), so the longer it stays, the better.

## Where it breaks

- **Borrow instead of closing**: with a reason such as buying a home, the right to retirement pension benefits can secure a loan of up to 50% of the balance (pension act art. 7(2), Enforcement Decree art. 2). A Ministry of Employment and Labor and FSS seminar (2026-05-14) also discussed reducing IRP closures during job changes and using alternatives such as secured loans.
- **If the DB plan was underfunded**: you are paid from the fund first, and the company must pay any shortfall within 14 days (art. 17(3)).
- **With several accounts**, the years a pension is actually received are counted per account (Income Tax Act Enforcement Decree art. 187-3). The rule for merging accounts by transfer is in the same article.
- **Leaving at 55 or older** is an exception to the IRP transfer, so you can take a lump sum, but putting it into a pension account still brings the same deferral and discount.

## Check yourself

::: check
On what basis is the retirement income tax of 68 not withheld when Seojin's severance lands in the IRP? Does the tax disappear?

Article 146(2) of the Income Tax Act says retirement income paid into a pension account is not withheld until a non-pension withdrawal. It does not disappear; it is deferred. Close the account and it is paid in full; take a pension and it is paid with 30–50% off.
:::

::: check
If, for an exceptional reason, the severance was paid into an ordinary bank account, is there still a way to get the deferral?

Yes: put it into a pension account within 60 days of receiving it. You can apply for a refund of the tax already withheld.
:::

::: check
Work it out without looking. Severance whose original retirement income tax is 200 sits in an IRP. Close it, and how much do you pay including local income tax? Take it as a pension instead, all within year 10, and what is the income tax?

Closing it: 200 + 20 = 220. As a pension, all within year 10: income tax 200 × 70% = 140 (local income tax of 14 on top).
:::
