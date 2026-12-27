---
{
  "title": "The Card Spending Deduction",
  "summary": "Only what you spend above 25% of your pay counts, and only a part of that comes off your income."
}
---
## Why bother?

Say your cards paid for 17.5 million won of shopping this year. How much less tax will you pay after the year-end settlement?

The answer, worked out below, is **225,000 won**. Less than you hoped? Most of the spending is not counted at all: only the part above a certain line is. And only a share of that part comes off your income.

Why would a state cut your tax because you bought groceries? The deduction dates from 1999. When customers paid cash, the state could hardly tell how much a shop had earned. A card payment leaves a record. So **customers were given a small tax cut for paying in the way that leaves a trace.**

People who don't know the rule tend to make two mistakes. They buy things they don't need "for the deduction", and they fret from January over which card to use first. Neither is worth it.

## Names first

- **Card spending deduction (신용카드 등 사용금액 소득공제)**: part of what you paid by card over the year is taken off your income. Despite the name "credit card and so on", debit cards, prepaid cards and registered cash receipts count too.
- **Income deduction (소득공제)**: it comes off the income that is taxed, not off the tax. A deduction of 1 million won does not cut your tax by 1 million won. [Deductions vs credits](/wiki/tax/deduction-vs-credit) shows the difference.
- **Minimum spending (최저사용금액)**: 25% of your total pay. Spending up to here earns nothing. Below, it is simply "the 25% line".
- **Deduction rate (공제율)**: the share of the spending above the line that comes off your income.
- **Ceiling (공제 한도)**: the most that can come off, however much you spend.

Think of pouring water into a tub. What you pour until the tub is full is not counted; only the overflow is caught and measured. And the bowl that catches it has a size of its own. The tub is the 25% line, and the bowl is the ceiling.

## Where we start

Lee Seo-jun is made up, lives alone, and has a total pay of 5,000 for 2026. From here on, every amount is in units of 10,000 won.

| | 1 January |
|---|---|
| The 25% line | 5,000 × 25% = 1,250 |
| Spent on the credit card | 0 |
| Spent on the debit card | 0 |
| Taken off income | 0 |

Spending above the line is multiplied by a rate that depends on how and where you paid.

| How or where | Rate |
|---|---|
| Credit card | 15% |
| Debit card, prepaid card, cash receipt | 30% |
| Books, shows, films, museums, pools, gyms (total pay up to 7,000 only) | 30% |
| Traditional markets, public transport | 40% |

## Step by step

There are three moves. **Fill the tub, multiply the overflow by its rate, stop at the ceiling.** Seo-jun used the debit card first, in spring, and the credit card after that.

::: sketch
```json
{"kind": "frames", "caption": "Only spending above the 25% line counts (unit: 10,000 won)", "width": 640, "height": 292, "frames": [{"title": "An empty tub", "note": "25% of a total pay of 5,000 is **1,250**. Spending up to there is not counted, so until the cards reach 1,250 the deduction is 0.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Spent: 0", "size": 18}, {"id": "tub", "type": "box", "x": 22, "y": 44, "w": 268.2, "h": 38, "tone": "mute"}, {"id": "lt", "type": "text", "x": 260.2, "y": 22, "label": "25% line", "size": 16, "tone": "red"}, {"id": "l1", "type": "line", "x": 290.2, "y": 33, "x2": 290.2, "y2": 43, "tone": "red"}, {"id": "l2", "type": "line", "x": 290.2, "y": 83, "x2": 290.2, "y2": 93, "tone": "red"}, {"id": "un", "type": "text", "x": 22, "y": 106, "label": "up to 1,250: no deduction", "size": 16, "tone": "gray"}, {"id": "h2", "type": "text", "x": 22, "y": 150, "label": "Taken off income: 0", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 230, "label": "Tax saved: 0", "size": 18}]}, {"title": "Spring: debit 500", "note": "In spring, 500 goes on the debit card. That is still far below the line, so the deduction is **0**.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Spent: 500", "size": 18}, {"id": "db", "type": "box", "x": 22.0, "y": 44, "w": 107.3, "h": 38, "label": "debit 500", "tone": "blue", "fill": "hachure", "size": 16}]}, {"title": "By December: credit 1,250", "note": "After that, 1,250 goes on the credit card. The total is 1,750, which is **500** above the line. But which card does that 500 belong to?", "remove": ["tub"], "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Spent: 1,750", "size": 18}, {"id": "cr", "type": "box", "x": 129.3, "y": 44, "w": 268.2, "h": 38, "label": "credit 1,250", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "ov", "type": "text", "x": 298.2, "y": 106, "label": "above the line 500", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 150, "label": "Taken off income: ?", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 230, "label": "Tax saved: ?", "size": 18}], "guess": {"ask": "1,750 in total. Which card does the 500 above the line count as?", "choices": ["credit", "debit", "half and half"], "answer": ["debit"]}}, {"title": "Credit goes in first", "note": "Whatever the dates, **credit card spending fills the tub first**. The 1,250 on credit fits exactly, so all 500 above the line counts as debit.", "add": [{"id": "cr", "type": "box", "x": 22.0, "y": 44, "w": 268.2, "h": 38, "label": "credit 1,250", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "db", "type": "box", "x": 290.2, "y": 44, "w": 107.3, "h": 38, "label": "debit 500", "tone": "blue", "fill": "hachure", "size": 16}]}, {"title": "30% of the overflow", "note": "The rate for a debit card is 30%. 500 × 30% = **150**. The income to be taxed falls by 150.", "add": [{"id": "h2", "type": "text", "x": 22, "y": 150, "label": "Taken off income: 500 × 30% = 150", "size": 18}, {"id": "d", "type": "box", "x": 22, "y": 166, "w": 32.2, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "h3", "type": "text", "x": 22, "y": 230, "label": "Tax saved: ?", "size": 18}], "guess": {"ask": "Income falls by 150. By how much does tax fall? (rate 15%)", "choices": ["150", "75", "22.5"], "answer": ["22.5"]}}, {"title": "Turned into tax", "note": "Seo-jun's tax rate is 15%. 150 × 15% = **22.5**. ==The cards paid 1,750, and the tax fell by 22.5.==", "add": [{"id": "h3", "type": "text", "x": 22, "y": 230, "label": "Tax saved: 150 × 15% = 22.5", "size": 18}, {"id": "x", "type": "box", "x": 22, "y": 246, "w": 4.8, "h": 30, "tone": "red"}]}, {"title": "If it had all been credit", "note": "Had all 1,750 gone on the credit card, the 500 above the line would count at 15%: **75** off income, **11.25** off tax. Exactly half.", "remove": ["db"], "add": [{"id": "cr", "type": "box", "x": 22.0, "y": 44, "w": 375.5, "h": 38, "label": "credit 1,750", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "h2", "type": "text", "x": 22, "y": 150, "label": "Taken off income: 500 × 15% = 75", "size": 18}, {"id": "d", "type": "box", "x": 22, "y": 166, "w": 16.1, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "h3", "type": "text", "x": 22, "y": 230, "label": "Tax saved: 75 × 15% = 11.25", "size": 18}, {"id": "x", "type": "line", "x": 23, "y": 246, "x2": 23, "y2": 276, "tone": "red"}], "guess": {"ask": "Raise debit spending to 1,500. How much comes off income?", "choices": ["450", "300", "150"], "answer": ["300"]}}, {"title": "With 1,500 on debit", "note": "Now 1,250 on credit and as much as 1,500 on debit. 1,500 × 30% = 450, but ==it stops at the ceiling of 300==. The tax falls by **45**. The ceiling was reached at 1,000 on debit, so the last 500 earned nothing.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Spent: 2,750", "size": 18}, {"id": "cr", "type": "box", "x": 22.0, "y": 44, "w": 268.2, "h": 38, "label": "credit 1,250", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "db", "type": "box", "x": 290.2, "y": 44, "w": 321.8, "h": 38, "label": "debit 1,500", "tone": "blue", "fill": "hachure", "size": 16}, {"id": "ov", "type": "text", "x": 298.2, "y": 106, "label": "above the line 1,500", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 150, "label": "Taken off income: 450, but the ceiling is 300", "size": 18}, {"id": "d", "type": "box", "x": 22, "y": 166, "w": 64.4, "h": 30, "tone": "blue", "fill": "hachure"}, {"id": "h3", "type": "text", "x": 22, "y": 230, "label": "Tax saved: 300 × 15% = 45", "size": 18}, {"id": "x", "type": "box", "x": 22, "y": 246, "w": 9.7, "h": 30, "tone": "red"}]}]}
```
:::

All three bars are drawn to the same scale. The first is what was spent, the second is what comes off income, the third is the tax actually saved. Watch how much shorter they get on the way down.

The ceiling depends on your pay and your children. The extra room for children is new in 2026.

| | No children | One child | Two or more |
|---|---|---|---|
| Total pay up to 7,000 | 300 | 350 | 400 |
| Total pay above 7,000 | 250 | 275 | 300 |

Spending at traditional markets, on public transport, and on books, shows and sports facilities can add a little on top of the ceiling (up to 300; above a total pay of 7,000, up to 200 and for markets and transport only). If Seo-jun had spent 3,000 on credit, 1,500 on debit, and another 100 each on markets and transport, the deduction would not stop at 300 but reach 380.

## Why it works

1. **Why cards?** Cards and cash receipts leave a record of what a shop sold. Bringing that income into the open is what the deduction was created for.
2. **Why a line?** I found no document that says why it stands at 25%. As the arithmetic works out, everyday spending that everyone has is left out, and only what goes beyond it counts.
3. **Why does a debit card earn twice as much?** This reason was written down when the law was changed: to encourage sound spending, and to ease the card fees that shops pay. A credit card spends first and pays later; a debit card can only spend what is in the account.
4. **Why does credit fill the tub first?** That is how the formula in the law is built. The spending with the lowest rate goes in first. That leaves the better-rated spending in the overflow, so the order works in your favor.
5. **Why is so little tax saved?** Because the amount shrinks twice. An overflow of 500 times 30% is 150, and that times Seo-jun's tax rate of 15% is 22.5.

You may have heard the advice "credit card up to 25%, debit card after that". **It is right about the amounts, but you need not follow it by date.** The sum is done once, on the totals for the whole year. Split the same 1,750 in these ways and the first three rows come out equal.

| Credit card | Debit card | Taken off income |
|---|---|---|
| 0 | 1,750 | 150 |
| 500 | 1,250 | 150 |
| 1,250 | 500 | 150 |
| 1,750 | 0 | 75 |

::: why
Below the 25% line, the tax is the same whichever card you use. So up to there, use the one with the better discounts or points. "Credit card first" is advice **about card perks, not about tax**.
:::

## What this assumes

::: assume
Seo-jun's taxable income sits inside the 15% bracket, so 150 less income means 22.5 less tax. For someone in the 24% bracket the same 150 is worth 36. With local income tax (10% of the income tax) included, Seo-jun saves 24.75 rather than 22.5.
:::

**Did the deduction make people use their cards more?** The Korea Institute of Public Finance evaluated it in 2025.

- About 60% of the people who settle their tax use it, and it cuts a person's tax by nearly 200,000 won a year. Seo-jun's 225,000 won is close to that.
- Yet when the deduction was made more generous in 2021 and 2022, the study found no evidence that card use or total spending clearly rose.
- It recommends reducing or ending the deduction over the longer term, but gradually, because so many people rely on it.

That debate is part of why the rules keep moving. From 2027 the separate 40% for public transport goes away, and the deduction for books, shows and sports facilities opens to everyone whatever their pay.

## Where it breaks

- **Spending money to get the deduction loses money.** If Seo-jun, already above the line, puts another 100 on the debit card, 30 comes off income and the tax falls by 4.5. That is paying 100 to get 4.5. Treat it as a small extra on things you would buy anyway.
- **Not everything you pay by card counts.** Taxes, insurance, electricity, water, gas and phone bills, apartment maintenance fees, school tuition, gift vouchers, a new car, duty-free goods and anything spent abroad are left out. A used car counts for 10% of its price.
- **Rent and donations are not counted twice.** Rent that earned the rent credit, and donations, are left out here. Medical bills paid by card can count on both sides.
- **Family cards come with a condition.** You may add the spending of a spouse, parent or child whose income is 100 or less (total pay of 500 or less if they only have wages). A brother's or sister's spending never counts. In a couple where both work, each claims only their own.
- **Only spending while you were employed counts.** If you started work in July, what your card paid from January to June is left out.

To see whether you passed the line this year, use the estimate tool on Hometax (홈택스, the tax service's site) or call the tax helpline, 126.

## Compared with

:::: compare
::: col
**Card spending deduction**

Counts only what is above a line (25% of total pay). Comes off **income**. Once above the line, another 100 on Seo-jun's debit card cuts the tax by **4.5**.
:::
::: col
**Rent credit**

There is no line, so the first month's rent already counts. Comes straight off the **tax**. Rent of 100 cuts Seo-jun's tax by **17**.
:::
::::

The same 100, and nearly four times the effect. If you only have time to get one of them right, take care of the rent before the cards. [Rent, housing savings and home loans](/wiki/tax/housing) covers it.

It is not like a card company's discount either. A discount arrives when you pay. The deduction is worked out once, for the whole year together, the following February.

## Check yourself

::: check
Someone with a total pay of 4,000 spent 800 on a credit card and 600 on a debit card. How much comes off their income?

The 25% line is 1,000. The 800 on credit goes in first, and 200 from the debit card fills the rest. The remaining 400 on debit times 30% is 120.
:::

::: check
At the end of December a friend says, "I should buy another million won's worth on my debit card, for the settlement." What would you say?

If the friend is in the 15% bracket and already above the line, the tax falls by about 45,000 won. If the friend is still below the 25% line, or already at the ceiling, it does not fall at all. If the thing isn't needed, not buying it is the better deal.
:::

::: check
Without looking, draw the figure again for 1,500 on the credit card and 250 on the debit card. What comes out?

The credit card alone fills the 1,250 and overflows by 250. The overflow is 250 of credit × 15% = 37.5 and 250 of debit × 30% = 75, which makes 112.5.
:::
