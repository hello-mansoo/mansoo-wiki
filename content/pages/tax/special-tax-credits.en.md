---
{
  "title": "Medical, Education, Insurance and Donations",
  "summary": "Medical bills count only above 3% of your pay; tuition, insurance and donations take a set share off your tax."
}
---
## Why bother?

You paid the dentist 1 million won this year. How much of it comes back at the year-end settlement?

For Seo-jun, **nothing**. But if an operation in the summer cost another 2 million won, 225,000 won comes back. The relief for medical bills has a line you must first get above.

Medical bills, tuition, insurance and donations are each counted in their own way. One counts from the first won, one only above a line, one stops at a low ceiling. After this page you can look at a receipt and tell for yourself: this one lowers my tax, that one doesn't.

## Names first

- **Special tax credits (특별세액공제)**: the shared name for four reliefs: insurance, medical bills, education and donations. A set share of what you paid comes off your tax.
- **Protection insurance (보장성보험)**: insurance against illness, injury or damage, which never pays back more at the end than you put in. Car insurance and cancer insurance belong here. It is not the health insurance taken from your salary.
- **Medical insurance reimbursement (실손의료보험금)**: money an insurance company pays to cover a medical bill you have already paid.
- **Hometown donation (고향사랑기부금)**: a donation to a district, city or province where you do not live.
- **Standard tax credit (표준세액공제)**: a flat 13 (130,000 won) for employees who claim none of these reliefs.

The medical credit works like a rain gauge that ignores ordinary rain. The first 3 cm at the bottom is "the rain that always falls", and only the water above it is measured. That 3 is 3% of your total pay.

## Where we start

Seo-jun's total pay is 5,000. From here on, every amount is in units of 10,000 won.

| | 1 January |
|---|---|
| The line for medical bills | 5,000 × 3% = 150 |
| Medical bills paid this year | 0 |
| Taken off the tax | 0 |

Here are the four sets of rules side by side.

| Relief | Rate | How much counts | Whose costs count |
|---|---|---|---|
| Protection insurance | 12% | Up to 100 a year, so 12 at most | Policies covering you or family members you claim the basic deduction for |
| Medical bills | 15% | The part above 3% of total pay | You and the family you support. **Age and income don't matter** |
| Education | 15% | All of your own; up to 900 for each university student; up to 300 for each child from preschool to high school | You, your spouse, children, brothers and sisters. Age and income don't matter. Parents don't count |
| Donations | 15%, and 30% on the part above 1,000 | Up to a set share of your income | You and family members whose income is under the limit |

## Step by step

For medical bills there are three moves. **Take away what insurance paid back, keep only the part above the line, multiply by 15%.**

::: sketch
```json
{"kind": "frames", "caption": "Only medical bills above 3% of total pay count (unit: 10,000 won)", "width": 640, "height": 260, "frames": [{"title": "January: nothing paid yet", "note": "3% of a total pay of 5,000 is **150**. Counting starts once the year's bills pass that line.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Paid to hospitals: 0", "size": 18}, {"id": "lt", "type": "line", "x": 194.5, "y": 36, "x2": 194.5, "y2": 104, "tone": "red"}, {"id": "ll", "type": "text", "x": 170.5, "y": 118, "label": "3% line 150", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 156, "label": "Counted: 0 (not above the line)", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 192, "label": "Taken off the tax: 0", "size": 18}], "guess": {"ask": "The dentist cost 100 in spring. By how much does the tax fall?", "choices": ["15", "3", "0"], "answer": ["0"]}}, {"title": "Spring: 100 to the dentist", "note": "100 is below the line, so the tax **stays the same**. It isn't lost, though. The next bill is stacked on top of it.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Paid to hospitals: 100", "size": 18}, {"id": "low", "type": "box", "x": 22, "y": 48, "w": 115.0, "h": 42, "label": "100", "tone": "gray", "fill": "hachure", "size": 16}, {"id": "lt", "type": "line", "x": 194.5, "y": 36, "x2": 194.5, "y2": 104, "tone": "red"}, {"id": "ll", "type": "text", "x": 170.5, "y": 118, "label": "3% line 150", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 156, "label": "Counted: 0 (not above the line)", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 192, "label": "Taken off the tax: 0", "size": 18}]}, {"title": "Summer: an operation, 200", "note": "The bills now add up to 300, which is 150 above the line. 150 × 15% = **22.5** comes off the tax.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Paid to hospitals: 300", "size": 18}, {"id": "low", "type": "box", "x": 22, "y": 48, "w": 172.5, "h": 42, "label": "150", "tone": "gray", "fill": "hachure", "size": 16}, {"id": "high", "type": "box", "x": 194.5, "y": 48, "w": 172.5, "h": 42, "label": "150", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "lt", "type": "line", "x": 194.5, "y": 36, "x2": 194.5, "y2": 46, "tone": "red"}, {"id": "lb", "type": "line", "x": 194.5, "y": 92, "x2": 194.5, "y2": 104, "tone": "red"}, {"id": "ll", "type": "text", "x": 170.5, "y": 118, "label": "3% line 150", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 156, "label": "Counted: 300 − 150 = 150", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 192, "label": "Taken off the tax: 150 × 15% = 22.5", "size": 18}, {"id": "c", "type": "box", "x": 22, "y": 210, "w": 25.9, "h": 34, "tone": "blue", "fill": "hachure"}], "guess": {"ask": "Insurance pays back 100. What happens to the 22.5?", "choices": ["it stays", "it drops to 7.5", "it drops to 0"], "answer": ["it drops to 7.5"]}}, {"title": "Fall: insurance pays back 100", "note": "The insurer pays back 100, so Seo-jun really bore 200. Only 50 is above the line now, and the credit drops ==from 22.5 to 7.5==.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Paid to hospitals: 300 (insurer −100)", "size": 18}, {"id": "low", "type": "box", "x": 22, "y": 48, "w": 172.5, "h": 42, "label": "150", "tone": "gray", "fill": "hachure", "size": 16}, {"id": "high", "type": "box", "x": 194.5, "y": 48, "w": 57.5, "h": 42, "label": "50", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "back", "type": "box", "x": 252.0, "y": 48, "w": 115.0, "h": 42, "label": "insurer 100", "tone": "red", "size": 16}, {"id": "lt", "type": "line", "x": 194.5, "y": 36, "x2": 194.5, "y2": 46, "tone": "red"}, {"id": "lb", "type": "line", "x": 194.5, "y": 92, "x2": 194.5, "y2": 104, "tone": "red"}, {"id": "ll", "type": "text", "x": 170.5, "y": 118, "label": "3% line 150", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 156, "label": "Counted: 200 − 150 = 50", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 192, "label": "Taken off the tax: 50 × 15% = 7.5", "size": 18}, {"id": "c", "type": "box", "x": 22, "y": 210, "w": 8.6, "h": 34, "tone": "blue", "fill": "hachure"}]}, {"title": "Winter: a parent's operation, 200", "note": "Seo-jun supports a parent aged 62 and pays for the operation. The bill counts even if that parent has income. Now 250 is above the line and **37.5** comes off.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Paid to hospitals: 500 (insurer −100)", "size": 18}, {"id": "low", "type": "box", "x": 22, "y": 48, "w": 172.5, "h": 42, "label": "150", "tone": "gray", "fill": "hachure", "size": 16}, {"id": "high", "type": "box", "x": 194.5, "y": 48, "w": 287.5, "h": 42, "label": "250", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "back", "type": "box", "x": 482.0, "y": 48, "w": 115.0, "h": 42, "label": "insurer 100", "tone": "red", "size": 16}, {"id": "lt", "type": "line", "x": 194.5, "y": 36, "x2": 194.5, "y2": 46, "tone": "red"}, {"id": "lb", "type": "line", "x": 194.5, "y": 92, "x2": 194.5, "y2": 104, "tone": "red"}, {"id": "ll", "type": "text", "x": 170.5, "y": 118, "label": "3% line 150", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 156, "label": "Counted: 400 − 150 = 250", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 192, "label": "Taken off the tax: 250 × 15% = 37.5", "size": 18}, {"id": "c", "type": "box", "x": 22, "y": 210, "w": 43.1, "h": 34, "tone": "blue", "fill": "hachure"}], "guess": {"ask": "Same bills, but a total pay of 8,000. The 37.5 becomes", "choices": ["larger", "the same", "smaller"], "answer": ["smaller"]}}, {"title": "If total pay were 8,000", "note": "The bills are the same, but with a total pay of 8,000 the line rises to 240. Only 160 is above it, worth **24**. So in a working couple it often pays for ==the lower earner to cover the bills==.", "add": [{"id": "h1", "type": "text", "x": 22, "y": 22, "label": "Paid to hospitals: 500 (insurer −100)", "size": 18}, {"id": "low", "type": "box", "x": 22, "y": 48, "w": 276.0, "h": 42, "label": "240", "tone": "gray", "fill": "hachure", "size": 16}, {"id": "high", "type": "box", "x": 298.0, "y": 48, "w": 184.0, "h": 42, "label": "160", "tone": "yellow", "fill": "hachure", "size": 16}, {"id": "back", "type": "box", "x": 482.0, "y": 48, "w": 115.0, "h": 42, "label": "insurer 100", "tone": "red", "size": 16}, {"id": "lt", "type": "line", "x": 298.0, "y": 36, "x2": 298.0, "y2": 46, "tone": "red"}, {"id": "lb", "type": "line", "x": 298.0, "y": 92, "x2": 298.0, "y2": 104, "tone": "red"}, {"id": "ll", "type": "text", "x": 274.0, "y": 118, "label": "3% line 240", "size": 16, "tone": "red"}, {"id": "h2", "type": "text", "x": 22, "y": 156, "label": "Counted: 400 − 240 = 160", "size": 18}, {"id": "h3", "type": "text", "x": 22, "y": 192, "label": "Taken off the tax: 160 × 15% = 24", "size": 18}, {"id": "c", "type": "box", "x": 22, "y": 210, "w": 27.6, "h": 34, "tone": "blue", "fill": "hachure"}]}]}
```
:::

The upper bar is what went to the hospital, the lower bar is what comes off the tax. Both are drawn to the same scale. Gray lies below the line and is not counted; yellow is the part above it.

The other three are quicker. Say Seo-jun also paid for these.

- Car and cancer insurance, 120. Only 100 counts, so 100 × 12% = **12**.
- Graduate school tuition, 400. There is no ceiling on your own tuition, so 400 × 15% = **60**.
- A gift of 50 to a relief charity. 50 × 15% = **7.5**.
- A hometown donation of 20. The first 10 gives 100/110 of itself, 9.09. The next 10 gives 40%, which is 4. Together that is **13.09**.

The hometown donation got better in 2026: the rate on the part between 10 and 20 rose from 15% to 40%. Above 20 it is 15%.

## Why it works

1. **Why these four?** Illness, schooling and insurance cost money that people can hardly avoid spending. When the law was changed in 2002, the stated reasons called them "basic living costs". The relief for donations is there to encourage giving.
2. **Why is there a line for medical bills?** I found no document that says why it stands at 3%. As the arithmetic works out, the bills everyone has are left out, and help comes only in a year when they are unusually high.
3. **Why take away the insurance money?** Because only what you really bore yourself counts. If an insurer covered 100, that 100 was not your burden.
4. **Where does 100/110 come from?** When income tax falls, local income tax, which is 10% of it, falls too. Donate 100,000 won and your income tax drops by 90,909 won and your local tax by 9,091 won: 100,000 won in all. **The fraction is chosen so that you get back exactly what you gave.**

Now the standard credit. It takes 13 off your tax if you claim none of these: the deduction for health and employment insurance, the special tax credits, the home-loan deductions and the rent credit. You can still have the card deduction, the pension contribution deduction and the hometown donation credit alongside it.

Which is better for Seo-jun?

| | Claim the 250 paid for health and employment insurance | Take the standard 13 |
|---|---|---|
| Less tax | 250 × 15% = 37.5 | 13 |
| Determined tax | **255.75** | 280.25 |

The insurance payments alone are already worth far more than 13. So Seo-jun does not take the standard credit.

::: why
On low pay it can be the other way round. Someone with a total pay of 2,400 who paid about 120 in insurance is in the 6% bracket, so claiming it lowers the calculated tax by only 7.2. **That person is better off with the 13.** It needs no receipts at all.
:::

## What this assumes

::: assume
Seo-jun is assumed to have enough tax left to take things off. Once the tax reaches zero, any unused insurance, medical, education or rent credit is lost. Only donations can be carried forward, for up to 10 years, and even that does not apply to hometown or political donations.
:::

The usual rate for medical bills is 15%. For fertility treatment it is 30%, and for treating premature babies or babies born with a serious condition it is 20%. The ceiling depends on who the money was spent on. There is none for you, for anyone aged 65 or over or 6 or under, for disabled people and for the seriously ill. For the rest of the family, up to 700 a year counts in all.

## Where it breaks

- **Your parents' medical bills count even if their income is high.** They may earn too much for the basic deduction, but if you support them and paid the bill, it goes in. This is one of the reliefs people often miss. If brothers and sisters split the bill, only the one who supports the parents can claim, and only the share that person paid.
- **If insurance pays this year for a bill from last year,** it is taken off last year's bills, not this year's. If you already had the credit, that return has to be corrected.
- **Not every medical bill counts.** Cosmetic surgery, health supplements and hospitals abroad are out. Glasses and contact lenses count up to 50 per person, a postnatal care center up to 200 per birth. Laser eye surgery and health check-ups do count.
- **Private lessons mostly don't count.** Until now they counted only for children not yet in school. From 2026, art, music and sports classes count as well for children under 9 or in the first two years of primary school. English and math academies are still out.
- **A child at university with a part-time job still counts.** The income condition was dropped in 2026. A child's graduate school does not count, and neither does the part a scholarship paid.
- **In a couple where both work, it is often better for the one with the lower pay to cover the medical bills.** The line is lower, so it is passed sooner. A child's bills count only for the parent who claims that child's basic deduction and paid them.

To see whether your receipts count, use the estimate tool on Hometax (홈택스, the tax service's site) or call the tax helpline, 126.

## Compared with

:::: compare
::: col
**A medical bill paid by debit card**

It goes into **both** the medical credit and the [card deduction](/wiki/tax/card-deduction). If you are above both lines, a bill of 100 saves 15 + 4.5 = 19.5.
:::
::: col
**Rent paid with a cash receipt**

You choose **one**: the rent credit or the card deduction. If you meet the conditions, the [rent credit](/wiki/tax/housing) is far better.
:::
::::

Don't mix up the two kinds of insurance either. The health insurance taken from your salary comes off income and has no ceiling. The protection insurance you bought yourself comes off the tax, and only up to 100 of it counts.

## Check yourself

::: check
Someone with a total pay of 4,000 paid 220 in medical bills and got 60 back from insurance. By how much does the tax fall?

The line is 4,000 × 3% = 120. The person really bore 220 − 60 = 160, which is 40 above the line. 40 × 15% = 6.
:::

::: check
A friend with a total pay of 30 million won says, "I spent 500,000 won on doctors this year, I must claim it." What would you say?

The line is 900,000 won, so 500,000 won does not lower the tax. But if the friend supports a parent and paid that parent's bills, the two add up and may pass the line. That is worth checking first.
:::

::: check
Why does a hometown donation of 100,000 won come back in full?

Income tax falls by 100/110 of it, which is 90,909 won. Local income tax is 10% of income tax, so it falls by 9,091 won. Together that makes 100,000 won, as long as you have that much tax left to pay.
:::
