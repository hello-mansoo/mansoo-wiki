---
{
  "title": "Year-End Tax Settlement",
  "summary": "Each month a guess at your tax is taken from your pay; after the year ends it is compared with the real tax."
}
---
## Why bother?

It is payday in February. The colleague beside you is smiling at a "thirteenth month's pay", while you have been asked for more tax. You did the same work. Why the difference?

Income tax can only be worked out exactly once the year is over. It depends on what you earned in twelve months, how many people you support, and what you spent on things like hospital bills and rent. But asking for the whole amount in one go in December would be a heavy blow.

So the order is turned around. **A rough amount is taken every month, and when the year is over it is compared with the real tax.** That comparison is the year-end settlement. Paid too much? It comes back. Paid too little? You pay the rest.

So a refund is not a bonus from the state. **It is your own money, which you overpaid, coming back.**

## Names first

- **Withholding (원천징수)**: the company that pays you takes the tax out first and sends it to the state for you. The Korean word means "collected at the source".
- **Simplified withholding table (근로소득 간이세액표)**: the table that says how much to take this month, from your pay and the size of your family. It is a guess, hence "simplified".
- **Tax already paid (기납부세액)**: everything withheld over the year, added up.
- **Determined tax (결정세액)**: the real tax you owe for the year, with every relief counted.
- **Year-end tax settlement (연말정산)**: subtracting the tax already paid from the determined tax, and returning or collecting the difference.
- **Local income tax (지방소득세)**: a separate tax of 10% of the income tax. If 80,000 won of income tax comes back, about 8,000 won of local tax comes with it.

It works like the shared purse on a group trip. Everyone puts in 100,000 won at the start, you go through the receipts when you are home, and the purse pays back what is left or asks for a little more.

## Where we start

Meet Lee Seo-jun, who is made up, lives alone, and has a total pay (salary without the tax-free parts) of 5,000 for 2026. All amounts are in units of 10,000 won, so that is 50 million won.

| | Before January |
|---|---|
| Paid ahead | 0 |
| The real tax | not known yet |

Say the company takes 22 each month. (The real amount comes from the withholding table; this is a round figure that is easy to add up.)

## Step by step

The rule is one line: **determined tax − tax already paid.** Below zero, it comes back. Above zero, you pay it.

::: sketch
```json
{"kind": "frames", "caption": "What was paid ahead against the real tax (unit: 10,000 won)", "width": 640, "height": 256, "frames": [{"title": "January payday", "note": "On payday the company takes **22** (220,000 won) and sends it to the state. Nobody knows yet what this person's tax for the year will be, so the amount is a guess from a table.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 28, "label": "Paid ahead: 22", "size": 18}, {"id": "p", "type": "box", "x": 20, "y": 46, "w": 48.4, "h": 42, "tone": "yellow", "fill": "hachure"}, {"id": "h2", "type": "text", "x": 20, "y": 126, "label": "The real tax (determined tax): not known yet", "size": 18, "tone": "gray"}, {"id": "r", "type": "box", "x": 20, "y": 144, "w": 581, "h": 42, "label": "?", "tone": "mute", "size": 18}, {"id": "res", "type": "text", "x": 20, "y": 226, "label": "Known only after the year ends", "size": 20, "tone": "gray"}]}, {"title": "June", "note": "Six months at 22 each make **132**. The real tax is still unknown: neither the year's pay nor its spending is complete.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 28, "label": "Paid ahead: 132", "size": 18}, {"id": "p", "type": "box", "x": 20, "y": 46, "w": 290.4, "h": 42, "tone": "yellow", "fill": "hachure"}]}, {"title": "December", "note": "Twelve months, **264** paid ahead. The year is over, so now the real tax can be worked out.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 28, "label": "Paid ahead: 264", "size": 18}, {"id": "p", "type": "box", "x": 20, "y": 46, "w": 580.8, "h": 42, "tone": "yellow", "fill": "hachure"}]}, {"title": "February: the real tax", "note": "In February the company works out the real tax with all the reliefs: **255.75**. It is shorter than what was paid.", "remove": ["r", "res"], "add": [{"id": "h2", "type": "text", "x": 20, "y": 126, "label": "The real tax (determined tax): 255.75", "size": 18}, {"id": "r", "type": "box", "x": 20, "y": 144, "w": 562.7, "h": 42, "tone": "blue", "fill": "hachure"}], "guess": {"ask": "Paid ahead 264, real tax 255.75. What happens in February?", "choices": ["8.25 comes back", "8.25 more to pay", "nothing"], "answer": ["8.25 comes back"]}}, {"title": "Settle the gap", "note": "264 − 255.75 = **8.25**. That was paid too much, so ==your own money comes back==, often with the February pay.", "add": [{"id": "g", "type": "box", "x": 582.7, "y": 144, "w": 18.2, "h": 42, "tone": "red"}, {"id": "res", "type": "text", "x": 20, "y": 226, "label": "264 − 255.75 = 8.25 comes back", "size": 20, "tone": "red"}]}, {"title": "Add the rent credit", "note": "Add the rent of 50 a month as a credit and the real tax falls by 102 to **153.75**. What was paid ahead has not changed, so more comes back.", "add": [{"id": "h2", "type": "text", "x": 20, "y": 126, "label": "The real tax (determined tax): 153.75", "size": 18}, {"id": "r", "type": "box", "x": 20, "y": 144, "w": 338.2, "h": 42, "tone": "blue", "fill": "hachure"}, {"id": "g", "type": "box", "x": 358.2, "y": 144, "w": 242.6, "h": 42, "tone": "red"}, {"id": "res", "type": "text", "x": 20, "y": 226, "label": "264 − 153.75 = 110.25 comes back", "size": 20, "tone": "red"}], "guess": {"ask": "With only 80% withheld, does the tax for the year fall?", "choices": ["it falls", "it stays the same", "it rises"], "answer": ["it stays the same"]}}, {"title": "If only 80% was withheld", "note": "Had this person chosen to have 80% withheld, only 211.2 would have been paid ahead. The real tax is the same 255.75, so **44.55 more is due** in February. In return, every month's pay was 4.4 higher.", "add": [{"id": "h1", "type": "text", "x": 20, "y": 28, "label": "Paid ahead: 211.2", "size": 18}, {"id": "p", "type": "box", "x": 20, "y": 46, "w": 464.6, "h": 42, "tone": "yellow", "fill": "hachure"}, {"id": "h2", "type": "text", "x": 20, "y": 126, "label": "The real tax (determined tax): 255.75", "size": 18}, {"id": "r", "type": "box", "x": 20, "y": 144, "w": 562.7, "h": 42, "tone": "blue", "fill": "hachure"}, {"id": "g", "type": "box", "x": 484.6, "y": 46, "w": 98.0, "h": 42, "tone": "red"}, {"id": "res", "type": "text", "x": 20, "y": 226, "label": "255.75 − 211.2 = 44.55 more to pay", "size": 20, "tone": "red"}]}]}
```
:::

The yellow bar is what was paid ahead, the blue bar is the real tax, and the red part is the gap between them. If the blue bar is shorter, money comes back. If the yellow bar is shorter, there is more to pay.

This is where the real tax of 255.75 comes from. [From total pay to taxable income](/wiki/tax/taxable-income) takes it apart line by line.

| Step | Sum | What is left |
|---|---|---|
| Total pay | | 5,000 |
| Take off the deductions | − 2,015 | taxable income 2,985 |
| Apply the rates | 84 + 1,585 × 15% | calculated tax 321.75 |
| Take off the tax credit | − 66 | **determined tax 255.75** |

## Why it works

1. Income tax is charged on everything you earn in a year, and the rate rises as you earn more. One month's pay is not enough to know the exact tax.
2. Waiting for the end of the year would mean one large bill for you, and nothing coming in for the state until then.
3. So a rough amount is taken each month. The company knows your pay and the size of your family, but not your hospital bills or your rent. That is why the table leaves them out.
4. When the year is over, everything unknown is settled. It is only natural that the real tax differs from the guess.
5. The gap can go two ways. With many reliefs the guess was too high and money comes back. With few, it was too low and you pay more.

::: why
You may choose to have 80%, 100% or 120% of the table's amount withheld. Whatever you choose, **the tax for the year stays the same**. At 80% your monthly pay is a little higher and you pay more in February; at 120% it is the other way round. Only the timing moves.
:::

## What this assumes

::: assume
Lee Seo-jun worked for one company all year and had no income besides pay. Amounts such as insurance are rounded, and local income tax is left out. The assumption that fails most often is "one company, and only pay". If you changed jobs or had other income, there is more to do.
:::

**Do more people really get money back?** Yes. According to a news report quoting figures the National Tax Service gave to the National Assembly, 21,078,535 people settled their 2024 income: **70.5% got money back and 17.9% paid more**. For the rest there was no difference.

- The average refund was 847,000 won, but the person in the middle got **367,000 won**. A few very large refunds pull the average up.
- Those who paid more paid 1,171,000 won on average, and 281,000 won in the middle.

That so many get money back does not mean that the state is generous. It means that for many people the monthly guess is higher than the real tax.

## Where it breaks

- **A bigger refund does not mean less tax.** Two people can owe exactly the same, and the one who had more withheld gets more back. To compare, look at the determined tax, not at the refund.
- **You cannot get back more than you paid.** However many reliefs you have, the determined tax stops at zero, so the refund stops at the tax you had already paid.
- **If you changed companies during the year**, the two salaries have to be settled together. Give the new company the withholding receipt from the old one. Settled apart, each salary is taxed at too low a rate, and you pay the difference later.
- **If you owe more than 100,000 won**, you can ask your company to spread it over your pay from February to April.
- **If you have income besides your pay**, the settlement may not be the end: you may have to file a general income tax return in May.

For the exact amount in your own case, use the estimate tool on Hometax (홈택스, the tax service's site) or call the tax helpline, 126.

## Compared with

:::: compare
::: col
**Year-end settlement**

For people whose only income is pay. **The company** does the sum and settles the gap in the February pay.
:::
::: col
**General income tax return**

For people who also have other income, such as a business, interest or dividends. **You** file it yourself in May.
:::
::::

They do the same job: work out the real tax for the year and compare it with what was paid ahead. Only who does it, and when, differs. If something was missed in the settlement, the May return can put it right.

What about a savings plan at the bank? Both seem to take money monthly and give it back later. But savings earn interest, and a refund does not.

## Check yourself

::: check
Why is it not quite right to say "I made a million won from the settlement"? Explain it in your own words.

The million won is the part of your withheld tax that was too much. It is not earned; it is your own money, left with the state for a while, coming back.
:::

::: check
Someone paid 180 ahead, and the determined tax is 203. What happens in February?

203 − 180 = 23. It is above zero, so 23 (230,000 won) more is due. That is over 100,000 won, so it can be spread from February to April.
:::

::: check
Without looking, draw the figure again. If the withholding changes from 100% to 80%, which bar changes, the yellow or the blue?

Only the yellow bar (paid ahead) gets shorter. The blue bar (the real tax) stays, so someone who used to get money back may now have to pay.
:::
