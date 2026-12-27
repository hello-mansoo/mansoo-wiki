---
{
  "title": "Deductions vs Credits",
  "summary": "Taking a million won off your income is not the same as taking it off your tax. Two people and the same amount show the difference."
}
---
## Why bother?

Year-end guides put lines like these side by side: "card deduction, up to 3 million won" and "rent credit, up to 1.7 million won". Going by the numbers, the card looks far better.

For Lee Seo-jun the rent is worth far more. The 3 million for cards comes off **income**, and lowers the tax by 450,000. The 1.7 million for rent comes straight off the **tax**.

Korean calls both of them "gongje" (공제), which hides the difference: they come off in different places. Once you can tell the places apart, you can hear about any relief and work out for yourself how much less tax you would pay.

## Names first

- **Income deduction (소득공제)**: taken off your income **before** the tax rates are applied.
- **Tax credit (세액공제)**: taken off the tax that comes out after the rates are applied.
- **Credit rate (공제율)**: the share of your spending that comes off the tax. It is a different number from your tax rate.
- **Final tax (결정세액)**: what you owe for the year once all the credits are off.

Think of shopping. A deduction takes an item out of the basket before you reach the till; a credit is a coupon you hand over once the total is rung up. What you save by taking out an item depends on its price. The coupon is worth what is printed on it.

## Where we start

Here are two people. Park Ha-yun is made up for this page. The unit is 10,000 won.

| | Taxable income | Marginal rate | Calculated tax |
|---|---|---|---|
| Lee Seo-jun | 2,985 | 15% | 321.75 |
| Park Ha-yun | 7,000 | 24% | 1,104 |

[Progressive and marginal tax rates](/wiki/tax/progressive-tax) shows where the last column comes from.

## Step by step

Give each of them the same relief on 100 (1 million won). First it comes off income. Then it comes off the tax, at a credit rate of 15%.

::: sketch
```json
{"kind": "frames", "caption": "The same 100, taken off income and taken off tax (unit: 10,000 won)", "width": 640, "height": 304, "frames": [{"title": "Two people", "note": "Each box on the left is 100 (1 million won). Lee's marginal rate is 15% and Park's is 24%. On the right is the tax each of them owes before any of this.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 26, "label": "Deduction: take 100 off income", "size": 18}, {"id": "dan", "type": "text", "x": 20, "y": 67.0, "label": "Lee 15%", "size": 17}, {"id": "dao", "type": "box", "x": 178, "y": 48, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "dar", "type": "text", "x": 446, "y": 67.0, "label": "tax 321.75", "size": 17, "tone": "ink"}, {"id": "dbn", "type": "text", "x": 20, "y": 117.0, "label": "Park 24%", "size": 17}, {"id": "dbo", "type": "box", "x": 178, "y": 98, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "dbr", "type": "text", "x": 446, "y": 117.0, "label": "tax 1,104", "size": 17, "tone": "ink"}, {"id": "h2", "type": "text", "x": 20, "y": 174, "label": "Credit: take 15% of 100 off the tax", "size": 18, "tone": "gray"}, {"id": "can", "type": "text", "x": 20, "y": 215.0, "label": "Lee", "size": 17, "tone": "gray"}, {"id": "cao", "type": "box", "x": 178, "y": 196, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "cbn", "type": "text", "x": 20, "y": 265.0, "label": "Park", "size": 17, "tone": "gray"}, {"id": "cbo", "type": "box", "x": 178, "y": 246, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}]}, {"title": "A deduction for Lee", "note": "Take 100 off Lee's income. That 100 was going to be taxed at 15%, so the blue part, **15**, no longer has to be paid.", "add": [{"id": "dan", "type": "text", "x": 20, "y": 67.0, "label": "Lee 15%", "size": 17}, {"id": "dao", "type": "box", "x": 178, "y": 48, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "daf", "type": "box", "x": 178, "y": 48, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "yellow", "fill": "hachure"}, {"id": "dar", "type": "text", "x": 446, "y": 67.0, "label": "321.75 → 306.75", "size": 17, "tone": "ink"}], "guess": {"ask": "Park also takes 100 off income. How much less tax?", "choices": ["15", "24", "100"], "answer": ["24"]}}, {"title": "A deduction for Park", "note": "Take the same 100 off Park's income. This money was going to be taxed at 24%, so the tax falls by **24**. The same 100 is worth 9 more.", "add": [{"id": "dan", "type": "text", "x": 20, "y": 67.0, "label": "Lee 15%", "size": 17}, {"id": "dao", "type": "box", "x": 178, "y": 48, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "daf", "type": "box", "x": 178, "y": 48, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "blue", "fill": "hachure"}, {"id": "dar", "type": "text", "x": 446, "y": 67.0, "label": "321.75 → 306.75", "size": 17, "tone": "gray"}, {"id": "dbn", "type": "text", "x": 20, "y": 117.0, "label": "Park 24%", "size": 17}, {"id": "dbo", "type": "box", "x": 178, "y": 98, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "dbf", "type": "box", "x": 178, "y": 98, "w": 60.0, "h": 38, "label": "24", "size": 17, "tone": "yellow", "fill": "hachure"}, {"id": "dbr", "type": "text", "x": 446, "y": 117.0, "label": "1,104 → 1,080", "size": 17, "tone": "ink"}]}, {"title": "A credit for Lee", "note": "Now a credit. Lee spent 100 on something with a 15% credit. Whatever the tax rate, **15** comes straight off the tax.", "add": [{"id": "dbn", "type": "text", "x": 20, "y": 117.0, "label": "Park 24%", "size": 17}, {"id": "dbo", "type": "box", "x": 178, "y": 98, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "dbf", "type": "box", "x": 178, "y": 98, "w": 60.0, "h": 38, "label": "24", "size": 17, "tone": "blue", "fill": "hachure"}, {"id": "dbr", "type": "text", "x": 446, "y": 117.0, "label": "1,104 → 1,080", "size": 17, "tone": "gray"}, {"id": "h2", "type": "text", "x": 20, "y": 174, "label": "Credit: take 15% of 100 off the tax", "size": 18}, {"id": "can", "type": "text", "x": 20, "y": 215.0, "label": "Lee", "size": 17}, {"id": "cao", "type": "box", "x": 178, "y": 196, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "caf", "type": "box", "x": 178, "y": 196, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "yellow", "fill": "hachure"}, {"id": "car", "type": "text", "x": 446, "y": 215.0, "label": "321.75 → 306.75", "size": 17, "tone": "ink"}, {"id": "cbn", "type": "text", "x": 20, "y": 265.0, "label": "Park", "size": 17}, {"id": "cbo", "type": "box", "x": 178, "y": 246, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "cbr", "type": "text", "x": 446, "y": 265.0, "label": "tax 1,104", "size": 17, "tone": "ink"}], "guess": {"ask": "Park gets the same credit. How much less tax?", "choices": ["15", "24", "36"], "answer": ["15"]}}, {"title": "A credit for Park", "note": "Park spent 100 on the same thing. Park's marginal rate is 24%, but what comes off is again **15**.", "add": [{"id": "can", "type": "text", "x": 20, "y": 215.0, "label": "Lee", "size": 17}, {"id": "cao", "type": "box", "x": 178, "y": 196, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "caf", "type": "box", "x": 178, "y": 196, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "blue", "fill": "hachure"}, {"id": "car", "type": "text", "x": 446, "y": 215.0, "label": "321.75 → 306.75", "size": 17, "tone": "gray"}, {"id": "cbn", "type": "text", "x": 20, "y": 265.0, "label": "Park", "size": 17}, {"id": "cbo", "type": "box", "x": 178, "y": 246, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "cbf", "type": "box", "x": 178, "y": 246, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "yellow", "fill": "hachure"}, {"id": "cbr", "type": "text", "x": 446, "y": 265.0, "label": "1,104 → 1,089", "size": 17, "tone": "ink"}]}, {"title": "Side by side", "note": "The deduction was worth ==15 to one and 24 to the other==. The credit was worth ==15 to both==. Your own rate sets the value of a deduction; the credit rate sets the value of a credit.", "add": [{"id": "dan", "type": "text", "x": 20, "y": 67.0, "label": "Lee 15%", "size": 17}, {"id": "dao", "type": "box", "x": 178, "y": 48, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "daf", "type": "box", "x": 178, "y": 48, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "blue", "fill": "hachure"}, {"id": "dar", "type": "text", "x": 446, "y": 67.0, "label": "15 less tax", "size": 17, "tone": "blue"}, {"id": "dbn", "type": "text", "x": 20, "y": 117.0, "label": "Park 24%", "size": 17}, {"id": "dbo", "type": "box", "x": 178, "y": 98, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "dbf", "type": "box", "x": 178, "y": 98, "w": 60.0, "h": 38, "label": "24", "size": 17, "tone": "blue", "fill": "hachure"}, {"id": "dbr", "type": "text", "x": 446, "y": 117.0, "label": "24 less tax", "size": 17, "tone": "blue"}, {"id": "can", "type": "text", "x": 20, "y": 215.0, "label": "Lee", "size": 17}, {"id": "cao", "type": "box", "x": 178, "y": 196, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "caf", "type": "box", "x": 178, "y": 196, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "blue", "fill": "hachure"}, {"id": "car", "type": "text", "x": 446, "y": 215.0, "label": "15 less tax", "size": 17, "tone": "blue"}, {"id": "cbn", "type": "text", "x": 20, "y": 265.0, "label": "Park", "size": 17}, {"id": "cbo", "type": "box", "x": 178, "y": 246, "w": 250, "h": 38, "label": "100", "size": 17, "tone": "mute"}, {"id": "cbf", "type": "box", "x": 178, "y": 246, "w": 37.5, "h": 38, "label": "15", "size": 17, "tone": "blue", "fill": "hachure"}, {"id": "cbr", "type": "text", "x": 446, "y": 265.0, "label": "15 less tax", "size": 17, "tone": "blue"}]}]}
```
:::

As sums:

- Tax saved by a deduction = the amount deducted × **your marginal rate**
- Tax saved by a credit = the amount spent × **the fixed credit rate**

If the 100 straddles two brackets, count each part separately. For someone with taxable income of 5,050, half of the 100 was taxed at 24% and half at 15%, so the saving is 12 + 7.5 = **19.5**.

Now the real reliefs, sorted into the two places. Each row pairs things that are easy to mix up.

| | Off income (deduction) | Off the tax (credit) |
|---|---|---|
| Insurance | health and employment insurance taken from your pay | protection insurance you bought yourself (12%) |
| Pension | National Pension contributions | pension savings and IRP accounts (15% or 12%) |
| Home | repaying a rent-deposit loan, housing savings, mortgage interest | monthly rent (17% or 15%) |
| Family | 1.5 million won each for you and your dependants | a set amount by number of children |
| Spending | credit card, debit card, cash receipts | medical costs, education, donations |

## Why it works

1. A deduction is a promise: "we will not count this money as income to be taxed". The tax it would have carried disappears, so the higher your rate, the more you save.
2. If spending such as medical bills and school fees were deducted the same way, two people could spend the same million and the higher earner would get more back. That is how it was until 2013.
3. So in 2014 medical costs, education, donations, protection insurance, pension accounts and rent were **moved to credits**. With a fixed credit rate, the saving is the same share of the spending whatever you earn.
4. After the change, higher earners paid more tax and some lower earners paid less.

::: why
You can check point 1 by counting. With 100 deducted, Lee's taxable income is 2,885, and the tax is 84 + 1,485 × 15% = 306.75. That is exactly 15 less than 321.75. A deduction always removes money from the top of your taxable income, where your highest rate applies.
:::

## What this assumes

::: assume
Both people have enough tax left to use the whole relief. Only the national income tax is counted. Local income tax is 10% of it, so when income tax falls by 150,000 won, the total falls by 165,000.
:::

::: edge
**A credit cannot push your tax below zero.** Taxable income of 1,000 gives a calculated tax of 60. The earned income credit (근로소득세액공제), which everyone on a salary gets, takes off 33 and leaves 27. Another credit of 40 can then remove only 27. The other 13 is not paid out in cash.
:::

This is not a rare case. Of the 21.08 million people who drew a salary in 2024, 6.84 million, or **32.5%**, had a final tax of zero. If yours is already zero, handing in more receipts will not add to your refund.

## Where it breaks

- **Do not compare the headline amounts.** If it is a deduction, multiply it by your marginal rate first.
- **"Up to" means the limit filled to the brim.** The 1.7 million for rent needs rent of at least 10 million a year. Lee pays 6 million, which gives 1.02 million.
- **Spending in order to get a relief loses money.** Spend a million you did not need to on something with a 15% credit, and 150,000 comes back while 850,000 is gone.
- **What you could not use is not always lost.** Unused donation credit can be carried forward for up to 10 years. Pension contributions that earned no credit are treated as not claimed, which leaves ways to use them later ([tax credit on contributions](/wiki/pension/contribution-tax-credit)).

To see how much a relief really saves you, use the estimate tool on Hometax (홈택스, the tax service's site) or call the tax helpline, 126.

## Compared with

:::: compare
::: col
**Deduction**

- Comes off: income, before the rates
- 1 million won is worth: 60,000 at 6%, 150,000 at 15%, 240,000 at 24%
- Worth more the higher your rate
:::
::: col
**Credit**

- Comes off: the tax, after the rates
- 1 million won spent at a 15% credit rate is worth: 150,000 to anyone
- Only as much as the tax you still owe
:::
::::

A tax exemption (비과세) is different again. Money such as a meal allowance is never counted as income in the first place, so there is nothing to claim. The tax it saves follows your own rate, as a deduction does.

## Check yourself

::: check
Explain the difference between a deduction and a credit using the words "where it comes off".

A deduction comes off income before the rates are applied, so the tax it saves depends on your marginal rate. A credit comes off the tax afterwards, so it saves the fixed credit rate, and it stops once the tax reaches zero.
:::

::: check
Lee and Park each put a million won into pension savings. Do both save 150,000?

No. Lee saves 150,000 and Park **120,000**. The credit rate for pension accounts is 15% for total pay up to 55 million won and 12% above. Park's taxable income alone is 70 million, so total pay must be higher than that. Here the person with the higher tax rate has the lower credit rate.
:::

::: check
For someone with a marginal rate of 6%, which saves more tax: a deduction of a million won, or a million spent on something with a 15% credit?

The credit. The deduction saves 60,000 and the credit 150,000, as long as there is at least 150,000 of tax left to take it from.
:::
