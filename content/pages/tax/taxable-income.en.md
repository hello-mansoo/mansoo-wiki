---
{
  "title": "From Total Pay to Taxable Income",
  "summary": "Set amounts come off a salary of 50 million won one at a time, and the tax rates touch only the 29.85 million that is left."
}
---
## Why bother?

If you earn 50 million won in a year, is all of it taxed?

No. Lee Seo-jun, a made-up office worker, earns 50 million, but the tax rates are applied to only **29.85 million**. The other 20.15 million comes off before any rate is used.

Why take it off? Because earning 50 million does not mean you can afford tax on 50 million. Going to work costs money, you have to eat, and pension and health premiums leave your salary before you see it. Those parts are removed, and the rates are applied **only to what is left**.

Follow this path once, and you start to see where each of the deductions on the settlement forms does its work, and what it makes smaller.

## Names first

- **Non-taxable income (비과세소득)**: money the law has decided not to tax. The usual example is the meal allowance paid by a company that does not provide meals, tax-free up to 200,000 won a month.
- **Total pay (총급여)**: a year's salary without the non-taxable part. If you were given a meal allowance of 200,000 won a month, that 2.4 million is not in your total pay.
- **Income deduction (소득공제)**: an amount taken off income before the rates are applied.
- **Earned income deduction (근로소득공제)**: the first deduction, which everyone on a salary gets. Your total pay decides how much it is.
- **Earned income amount (근로소득금액)**: total pay minus the earned income deduction. The names are alike, but it is a different number from total pay.
- **Taxable income (과세표준)**: what is left when everything has come off, and what the rates are applied to.

Think of fruit weighed in its box. The weight with the box is your total pay. The fruit alone is your taxable income, and you are charged only for the fruit.

## Where we start

Lee Seo-jun lives alone and has total pay of 5,000 for 2026. All amounts are in units of 10,000 won, so that is 50 million won. During the year this money went out:

| Item | For the year |
|---|---|
| National pension premiums, taken from the salary | 240 |
| Health and employment insurance premiums, taken from the salary | 250 |
| Spent by credit card | 1,250 |
| Spent by debit card | 500 |

The premiums are rounded to keep the sums easy. The health premium includes long-term care insurance.

## Step by step

The rule is **subtract one thing at a time, from the top**. There is no multiplying yet.

::: sketch
```json
{"kind": "frames", "caption": "From total pay of 5,000 to taxable income of 2,985 (unit: 10,000 won)", "width": 640, "height": 334, "frames": [{"title": "Total pay", "note": "We start here: **total pay of 5,000** (50 million won), a year of salary and bonuses without the tax-free parts. Nothing has been taken off yet.", "add": [{"id": "l0", "type": "text", "x": 20, "y": 35.0, "label": "Total pay", "size": 16, "tone": "ink"}, {"id": "b0", "type": "box", "x": 292, "y": 20, "w": 324.0, "h": 30, "label": "5,000", "size": 16, "tone": "yellow", "fill": "hachure"}], "guess": {"ask": "Five amounts will come off. Which is the largest?", "choices": ["earned income", "insurance", "card spending"], "answer": ["earned income"]}}, {"title": "Earned income deduction", "note": "Everyone on a salary gets this one. **1,225** comes off as the assumed cost of working, and no receipts are needed. What is left, 3,775, is called the earned income amount.", "add": [{"id": "l0", "type": "text", "x": 20, "y": 35.0, "label": "Total pay", "size": 16, "tone": "gray"}, {"id": "b0", "type": "box", "x": 292, "y": 20, "w": 324.0, "h": 30, "label": "5,000", "size": 16, "tone": "mute"}, {"id": "l1", "type": "text", "x": 20, "y": 79.0, "label": "− earned income deduction 1,225", "size": 16, "tone": "ink"}, {"id": "b1", "type": "box", "x": 292, "y": 64, "w": 244.6, "h": 30, "label": "3,775", "size": 16, "tone": "yellow", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 536.6, "y": 64, "w": 79.4, "h": 30, "tone": "red", "fill": "hachure"}]}, {"title": "Personal deduction", "note": "This is money needed simply to live: 150 for each person. Lee lives alone, so **a single 150** comes off. With family to support, it would be another 150 for each of them.", "add": [{"id": "l1", "type": "text", "x": 20, "y": 79.0, "label": "− earned income deduction 1,225", "size": 16, "tone": "gray"}, {"id": "b1", "type": "box", "x": 292, "y": 64, "w": 244.6, "h": 30, "label": "3,775", "size": 16, "tone": "mute"}, {"id": "c1", "type": "box", "x": 536.6, "y": 64, "w": 79.4, "h": 30, "tone": "mute"}, {"id": "l2", "type": "text", "x": 20, "y": 123.0, "label": "− personal deduction 150", "size": 16, "tone": "ink"}, {"id": "b2", "type": "box", "x": 292, "y": 108, "w": 234.9, "h": 30, "label": "3,625", "size": 16, "tone": "yellow", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 526.9, "y": 108, "w": 9.7, "h": 30, "tone": "red", "fill": "hachure"}]}, {"title": "Pension premiums", "note": "The national pension premiums taken from the salary, **240**, come off in full. This money leaves whether you like it or not, so you are that much less able to pay tax.", "add": [{"id": "l2", "type": "text", "x": 20, "y": 123.0, "label": "− personal deduction 150", "size": 16, "tone": "gray"}, {"id": "b2", "type": "box", "x": 292, "y": 108, "w": 234.9, "h": 30, "label": "3,625", "size": 16, "tone": "mute"}, {"id": "c2", "type": "box", "x": 526.9, "y": 108, "w": 9.7, "h": 30, "tone": "mute"}, {"id": "l3", "type": "text", "x": 20, "y": 167.0, "label": "− pension premiums 240", "size": 16, "tone": "ink"}, {"id": "b3", "type": "box", "x": 292, "y": 152, "w": 219.3, "h": 30, "label": "3,385", "size": 16, "tone": "yellow", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 511.3, "y": 152, "w": 15.6, "h": 30, "tone": "red", "fill": "hachure"}]}, {"title": "Health and job insurance", "note": "Health and employment insurance premiums, **250**, come off in full too. They also went straight out of the salary.", "add": [{"id": "l3", "type": "text", "x": 20, "y": 167.0, "label": "− pension premiums 240", "size": 16, "tone": "gray"}, {"id": "b3", "type": "box", "x": 292, "y": 152, "w": 219.3, "h": 30, "label": "3,385", "size": 16, "tone": "mute"}, {"id": "c3", "type": "box", "x": 511.3, "y": 152, "w": 15.6, "h": 30, "tone": "mute"}, {"id": "l4", "type": "text", "x": 20, "y": 211.0, "label": "− health, job insurance 250", "size": 16, "tone": "ink"}, {"id": "b4", "type": "box", "x": 292, "y": 196, "w": 203.1, "h": 30, "label": "3,135", "size": 16, "tone": "yellow", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 495.1, "y": 196, "w": 16.2, "h": 30, "tone": "red", "fill": "hachure"}], "guess": {"ask": "Lee paid 1,750 by card. How much comes off?", "choices": ["1,750", "500", "150"], "answer": ["150"]}}, {"title": "Card spending", "note": "Lee paid 1,750 by card, but only **150** comes off. Only spending above 25% of total pay (1,250) counts, and only a part of that.", "add": [{"id": "l4", "type": "text", "x": 20, "y": 211.0, "label": "− health, job insurance 250", "size": 16, "tone": "gray"}, {"id": "b4", "type": "box", "x": 292, "y": 196, "w": 203.1, "h": 30, "label": "3,135", "size": 16, "tone": "mute"}, {"id": "c4", "type": "box", "x": 495.1, "y": 196, "w": 16.2, "h": 30, "tone": "mute"}, {"id": "l5", "type": "text", "x": 20, "y": 255.0, "label": "− card spending 150", "size": 16, "tone": "ink"}, {"id": "b5", "type": "box", "x": 292, "y": 240, "w": 193.4, "h": 30, "label": "2,985", "size": 16, "tone": "yellow", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 485.4, "y": 240, "w": 9.7, "h": 30, "tone": "red", "fill": "hachure"}], "guess": {"ask": "What is the 2,985 that remains?", "choices": ["the tax to pay", "what rates apply to", "the refund"], "answer": ["what rates apply to"]}}, {"title": "Taxable income", "note": "What is left, **2,985**, is the taxable income. ==In all, 2,015 came off== the 5,000. The tax rates start here, and touch only this amount.", "add": [{"id": "l5", "type": "text", "x": 20, "y": 255.0, "label": "− card spending 150", "size": 16, "tone": "gray"}, {"id": "b5", "type": "box", "x": 292, "y": 240, "w": 193.4, "h": 30, "label": "2,985", "size": 16, "tone": "mute"}, {"id": "c5", "type": "box", "x": 485.4, "y": 240, "w": 9.7, "h": 30, "tone": "mute"}, {"id": "l6", "type": "text", "x": 20, "y": 299.0, "label": "Taxable income", "size": 16, "tone": "ink"}, {"id": "b6", "type": "box", "x": 292, "y": 284, "w": 193.4, "h": 30, "label": "2,985", "size": 16, "tone": "blue", "fill": "hachure"}]}]}
```
:::

In each row, the red part is what has just come off and the yellow bar is what is left. The bars get shorter as you go down. The blue bar at the bottom is the taxable income.

The largest cut, the earned income deduction, comes from this table. Lee's total pay is above 4,500, so it is the fourth line: 1,200 + 500 × 5% = **1,225**.

| Total pay (10,000 won) | Earned income deduction (10,000 won) |
|---|---|
| up to 500 | 70% of total pay |
| up to 1,500 | 350 + 40% of the part above 500 |
| up to 4,500 | 750 + 15% of the part above 1,500 |
| **up to 10,000** | **1,200 + 5% of the part above 4,500** |
| above 10,000 | 1,475 + 2% of the part above 10,000 (never more than 2,000 in all) |

## Why it works

The first article of the Income Tax Act says the tax is charged according to, among other things, the taxpayer's ability to bear it. What you earn and what you can afford are not the same, so the difference is taken off in turn.

1. **The earned income deduction stands for the cost of working.** A shop owner takes the cost of stock and rent off the sales before counting any income. A salaried worker is not asked about bus fares and work clothes one by one. Instead, an amount set by total pay is treated as the cost.
2. **The personal deduction stands for the money needed to live.** The Constitutional Court has said that the state may tax only what remains after the income you and your family need for a basic living.
3. **The premiums are money you cannot choose to keep.** Pension, health and employment insurance leave your salary by rule, and you are that much less able to pay tax.
4. **The card deduction has a different reason.** It was created in 1999 to bring shops' sales into the open, since card payments leave a record. It is not about ability to pay, so it follows rules of its own. [The card spending deduction](/wiki/tax/card-deduction) works through them.

::: why
The more you earn, the smaller the share taken off by the earned income deduction: 70% at total pay of 500, 24.5% at 5,000, and 14.75% at 10,000. So when a salary doubles, taxable income more than doubles.
:::

## What this assumes

::: assume
Lee Seo-jun supports no family, has not borrowed for a home or a rent deposit, and has no housing savings account. Each of these would add a step or two to the staircase and make the taxable income smaller.
:::

**Does as much come off for real workers?** Roughly, yes. A table that the National Assembly Budget Office made from tax statistics covers 3.826 million people whose total pay in 2024 was between 40 and 60 million won.

- Their pay was **50.1 million won** on average.
- Their taxable income was **25.9 million won** on average. Nearly half had come off.

Lee's 29.85 million is a little above that average. For someone who lives alone and gets a single personal deduction, that is no surprise.

## Where it breaks

- **A deduction of 1.5 million won does not cut your tax by 1.5 million.** It cuts your income. The tax falls by that amount times your rate, which for Lee is 225,000 won. [Deductions vs credits](/wiki/tax/deduction-vs-credit) looks at this difference closely.
- **Do not mix up total pay and the earned income amount.** Whether you can claim the rent credit depends on total pay. Whether you can claim a family member depends on that person's income amount. Check which of the two a notice is talking about.
- **Some amounts come off by themselves and some need you.** You do not apply for the earned income deduction, and your company already knows the premiums it took. Family members and card spending come off only if they are on your form.
- **It never goes below zero.** With low pay, the subtraction may reach zero halfway. Then the tax is zero too, and the deductions left over are not paid out to you.

For your own numbers, use the estimate tool on Hometax (홈택스, the tax service's site) or call the tax helpline, 126.

## Compared with

:::: compare
::: col
**A shop owner**

Takes the costs of the business off the sales, and shows them with receipts and books. What is left is the business income amount.
:::
::: col
**A salaried worker**

Takes the earned income deduction off total pay. A table sets the cost, so no receipts are needed. What is left is the earned income amount.
:::
::::

From there the two go the same way: personal deductions and national pension premiums come off, and the same rates apply.

Three numbers are often confused on the forms. Here they are side by side.

| Name | Lee Seo-jun | Mostly used for |
|---|---|---|
| Total pay | 5,000 | the line where the card deduction starts (25%), the line where medical costs start to count (3%), the test for the rent credit |
| Earned income amount | 3,775 | the income test for a family member (using that person's own number), the ceiling on donations |
| Taxable income | 2,985 | applying the tax rates |

## Check yourself

::: check
A friend says, "I earn 50 million, so I am taxed on 50 million." How would you explain it?

The rates apply to taxable income, not to total pay. The cost of working, the money needed to live and the compulsory premiums come off first. For Lee, 20.15 million came off and the rates applied to 29.85 million.
:::

::: check
Someone has total pay of 4,800. What is their earned income amount? Use the table and work it out.

The earned income deduction is 1,200 + 300 × 5% = 1,215, and 4,800 − 1,215 = **3,585**. The tax office's own guide has the same example, with the same answer.
:::

::: check
Draw the staircase again without looking. If Lee also claims a mother who has no income, which row changes, and what does the taxable income become?

The personal deduction row grows from 150 to 300. Every bar below it gets 150 shorter, so the taxable income becomes **2,835**.
:::
