---
{
  "title": "Multi-pillar pension system",
  "summary": "National Pension, retirement benefits and personal pensions: three layers with different payers and rules share the job of retirement income."
}
---
## Why bother?

Once you retire, where does the money for each month come from?

If you lean on one source only, you have nothing else when it wobbles. So retirement income in Korea is usually described in three layers, or pillars. Each pillar differs in **who pays in, who invests the money, and which law sets the rules**. With this picture in your head, questions like "which pillar is a retirement pension, and where does a pension savings account belong?" sort themselves out at once.

## Names first

- **Multi-pillar pension system**: spreading retirement income across several schemes of different kinds. A World Bank report (Holzmann and Hinz, 2005) proposed a framework of five pillars, numbered 0 to 4; in Korea people usually shorten it to pillars 1 to 3.
- **Pillar 1, National Pension**: the public pension that covers Korean nationals living in Korea aged 18 to 59 (National Pension Act, art. 6). Civil servants, soldiers, private school teachers and similar groups have their own occupational pensions instead.
- **Pillar 2, retirement benefits**: money the law requires an employer to pay a departing employee. The employer must set up at least one of severance pay, a Defined Benefit (DB) plan or a Defined Contribution (DC) plan (Employee Retirement Benefit Security Act, art. 4).
- **Pillar 3, personal pensions**: money you put in yourself. What you pay into a pension savings account or an Individual Retirement Pension (IRP) counts here, and it earns a tax credit (Income Tax Act, art. 59-3).
- **Standard monthly income and contribution rate**: the standard monthly income is the monthly income the National Pension charges its contribution on; the contribution rate is the share of it paid as the contribution.

The three pillars are like the three legs of a stool. If one leg gets shorter, the other two still hold it up, so the stool tips less.

## Step by step

Let's follow one made-up employee. Monthly pay is 3,000,000 won, the National Pension's standard monthly income is also 3,000,000 won, there is no bonus, and the employer uses a DC plan. Here is 2026 alone.

| Pillar | Who pays | This person in 2026 | Where the rule comes from |
|---|---|---|---|
| 1 | You and the employer, half each | 142,500 won a month from you + 142,500 won from the employer | National Pension Act art. 88, addendum art. 4 |
| 2 | The employer | at least 1/12 of annual pay (36,000,000 won) a year = at least 3,000,000 won | Employee Retirement Benefit Security Act art. 20 |
| 3 | Your choice | e.g. 250,000 won a month = 3,000,000 won a year | Income Tax Act art. 59-3 |

The main text of the law sets the pillar 1 contribution rate at 13% of standard monthly income (6.5% each from you and the employer). But an addendum to the 2025 amendment starts at 9.5% in 2026 and adds 0.5 percentage points a year (a percentage point is the plain difference between two rates) up to 12.5% in 2032; from the year after, the 13% in the main text applies.

Now let's follow this person for four years of work, including a job change partway through and a pause in personal pension payments. Pay stays at 3,000,000 won a month, and returns on pillars 2 and 3 are set to 0.

::: sketch
```json
{"caption": "Money paid into the three pillars over four years: blue is yours, yellow is the employer's (10,000 won; returns 0)", "kind": "frames", "width": 680, "height": 470, "frames": [{"title": "start", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "January 2026 · nothing yet", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "pay 3,000,000 won a month · unit: 10,000 won", "size": 20}, {"id": "ax", "type": "line", "x": 40, "y": 370, "x2": 640, "y2": 370}, {"id": "c10", "type": "text", "x": 111.4, "y": 389, "label": "Pillar 1", "size": 18}, {"id": "c20", "type": "text", "x": 110.4, "y": 417, "label": "national", "size": 18}, {"id": "c11", "type": "text", "x": 301.4, "y": 389, "label": "Pillar 2", "size": 18}, {"id": "c21", "type": "text", "x": 290.5, "y": 417, "label": "retirement", "size": 18}, {"id": "c12", "type": "text", "x": 491.4, "y": 389, "label": "Pillar 3", "size": 18}, {"id": "c22", "type": "text", "x": 490.4, "y": 417, "label": "personal", "size": 18}, {"id": "lg", "type": "text", "x": 24, "y": 448, "label": "blue = paid by you, yellow = paid by the employer", "size": 18}], "note": "A made-up employee. Monthly pay and the National Pension's standard monthly income are both **3,000,000 won** (300 in the picture's unit of 10,000 won), and the employer uses a DC plan. Each bar is the total paid into one pillar so far; all are still 0.", "guess": {"ask": "How much goes into pillar 1 in 2026 (you + employer)?", "choices": ["171", "342", "360"], "answer": ["342"]}}, {"title": "2026", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2026 · contribution rate 9.5%", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "pillar 1 +342 = 300 × 9.5% × 12", "size": 20}, {"id": "p1f", "type": "box", "x": 90, "y": 340.9, "w": 120, "h": 29.1, "label": "firm 171", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p1y", "type": "box", "x": 90, "y": 311.9, "w": 120, "h": 29.1, "label": "you 171", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p1t", "type": "text", "x": 94, "y": 295.9, "label": "342", "size": 18}, {"id": "p2d", "type": "box", "x": 280, "y": 319, "w": 120, "h": 51, "label": "DC 300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p2t", "type": "text", "x": 284, "y": 303, "label": "300", "size": 18}, {"id": "p3", "type": "box", "x": 470, "y": 319, "w": 120, "h": 51, "label": "you 300", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p3t", "type": "text", "x": 474, "y": 303, "label": "300", "size": 18}], "note": "Pillar 1 takes 9.5% of pay: ==342== over the year, 171 from the employee and 171 from the employer. Into pillar 2 the employer puts 1/12 of annual pay, **300**. Into pillar 3 the employee puts 25 a month, **300**.", "guess": {"ask": "What happens to the yearly pillar 1 amount in 2027?", "choices": ["stays 342", "rises to 360"], "answer": ["rises to 360"]}}, {"title": "2027", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2027 · contribution rate 10%", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "pillar 1 +360 = 300 × 10% × 12", "size": 20}, {"id": "p1f", "type": "box", "x": 90, "y": 310.3, "w": 120, "h": 59.7, "label": "firm 351", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p1y", "type": "box", "x": 90, "y": 250.7, "w": 120, "h": 59.7, "label": "you 351", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p1t", "type": "text", "x": 94, "y": 234.7, "label": "702", "size": 18}, {"id": "p2d", "type": "box", "x": 280, "y": 268, "w": 120, "h": 102, "label": "DC 600", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p2t", "type": "text", "x": 284, "y": 252, "label": "600", "size": 18}, {"id": "p3", "type": "box", "x": 470, "y": 268, "w": 120, "h": 102, "label": "you 600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p3t", "type": "text", "x": 474, "y": 252, "label": "600", "size": 18}], "note": "In 2027 the rate goes up 0.5 percentage points to **10%**. Same pay, but ==360== goes into pillar 1 this year. Pillars 2 and 3 stay at 300 each."}, {"title": "2028", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2028 · contribution rate 10.5%", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "pillar 1 +378 = 300 × 10.5% × 12", "size": 20}, {"id": "p1f", "type": "box", "x": 90, "y": 278.2, "w": 120, "h": 91.8, "label": "firm 540", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p1y", "type": "box", "x": 90, "y": 186.4, "w": 120, "h": 91.8, "label": "you 540", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p1t", "type": "text", "x": 94, "y": 170.4, "label": "1,080", "size": 18}, {"id": "p2d", "type": "box", "x": 280, "y": 217, "w": 120, "h": 153, "label": "DC 900", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p2t", "type": "text", "x": 284, "y": 201, "label": "900", "size": 18}, {"id": "p3", "type": "box", "x": 470, "y": 217, "w": 120, "h": 153, "label": "you 900", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p3t", "type": "text", "x": 474, "y": 201, "label": "900", "size": 18}], "note": "In 2028 the rate is 10.5%, so **378** goes into pillar 1. After only three years, ==1,080== has gone into pillar 1.", "guess": {"ask": "Changing jobs at the end of 2028: where does the DC 900 go?", "choices": ["paid out in cash", "into your IRP", "into the new DC"], "answer": ["into your IRP"]}}, {"title": "job change", "remove": ["p2d"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "End of 2028 · changing jobs", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "DC 900 → an IRP in your own name", "size": 20}, {"id": "p2i", "type": "box", "x": 280, "y": 217, "w": 120, "h": 153, "label": "IRP 900", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "mv", "type": "text", "x": 264.3, "y": 173, "label": "job change → IRP", "tone": "red", "size": 18}], "note": "At the end of 2028 the employee changes jobs. Leaving before 55, the DC balance of 900 moves to **an IRP in their own name**. It is still employer money, so it is still pillar 2, and the tax on it waits until it is taken out.", "guess": {"ask": "If the employee stops paying into pillar 3 in 2029, pillars 1 and 2…", "choices": ["stop too", "keep coming in"], "answer": ["keep coming in"]}}, {"title": "2029", "remove": ["mv"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "2029 · personal payments stop", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "pillar 1 +396, pillar 2 +300, pillar 3 +0", "size": 20}, {"id": "p1f", "type": "box", "x": 90, "y": 244.5, "w": 120, "h": 125.5, "label": "firm 738", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p1y", "type": "box", "x": 90, "y": 119.1, "w": 120, "h": 125.5, "label": "you 738", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "p1t", "type": "text", "x": 94, "y": 103.1, "label": "1,476", "size": 18}, {"id": "p2d", "type": "box", "x": 280, "y": 166, "w": 120, "h": 51, "label": "new DC 300", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "p2t", "type": "text", "x": 284, "y": 150, "label": "1,200", "size": 18}], "note": "In 2029 the employee stops paying into pillar 3. Pillar 1 (11%, **+396**) and the new employer's pillar 2 (**+300**) keep coming in. One pillar stopping does not stop the others."}, {"title": "summary", "add": [{"id": "hd", "type": "text", "x": 24, "y": 28, "label": "Four years: who paid how much", "tone": "red"}, {"id": "sb", "type": "text", "x": 24, "y": 62, "label": "you 1,638 · employer 1,938", "size": 20}], "note": "Over four years the employee paid 738 into pillar 1 and 900 into pillar 3, ==1,638==. The employers paid 738 into pillar 1 and 1,200 into pillar 2, ==1,938==. Each pillar has a different payer, so each can fail for a different reason."}]}
```
:::

Each bar is the total paid into one pillar so far (unit: 10,000 won). Blue is the employee's share and yellow is the employer's. Just remember that the pillar 1 bar is not an account balance in your name; it is the sum of contributions paid.

Let's check in code how the pillar 1 contribution changes year by year.

```python
# Unit: 10,000 won. National Pension contribution for a standard monthly income of 3,000,000 won.
# National Pension Act addendum art. 4: 9.5% in 2026, +0.5%p a year to 12.5% in 2032, then the main text's 13% from 2033.
income = 300
for year in range(2026, 2034):
    rate = 9.5 + 0.5 * (year - 2026) if year <= 2032 else 13.0
    mine = income * rate / 100 / 2          # you and the employer pay half each
    print(f"{year}: rate {rate}%, you pay {mine:g} a month, you + employer pay {income * rate / 100 * 12:g} a year")
```

Output

```text
2026: rate 9.5%, you pay 14.25 a month, you + employer pay 342 a year
2027: rate 10.0%, you pay 15 a month, you + employer pay 360 a year
2028: rate 10.5%, you pay 15.75 a month, you + employer pay 378 a year
2029: rate 11.0%, you pay 16.5 a month, you + employer pay 396 a year
2030: rate 11.5%, you pay 17.25 a month, you + employer pay 414 a year
2031: rate 12.0%, you pay 18 a month, you + employer pay 432 a year
2032: rate 12.5%, you pay 18.75 a month, you + employer pay 450 a year
2033: rate 13.0%, you pay 19.5 a month, you + employer pay 468 a year
```

## Why it works

1. Each pillar has a different payer. Pillar 1: you and the employer (or just you, if self-employed). Pillar 2: the employer. Pillar 3: you.
2. So each fails for a different reason. Pillar 1 wobbles with reforms of the scheme, pillar 2 with an employer's underfunding or investment results, pillar 3 with you stopping payments or markets falling.
3. When the reasons differ, all three are less likely to fail at once. That is the point of splitting them.

::: assume
"Splitting into pillars makes retirement income steadier" assumes the three pillars wobble for different reasons. This page does not include data showing that they actually moved separately. You can also read it the other way. Lose your job and both the employer's pillar 2 contributions and your own pillar 3 payments stop together; if markets fall at the same time, pillars 2 and 3 wobble for the same reason.
:::

## Where it breaks

- **"Pillar" is not a legal term.** It is a frame for explaining. Like the World Bank framework, some count pensions paid without contributions, such as the Basic Pension, as pillar 0, and informal support such as family or housing as pillar 4.
- **Some people have no pillar 2.** An employer does not have to set up retirement benefits for employees with less than one year of continuous service, or who work under 15 hours a week on a four-week average (Employee Retirement Benefit Security Act art. 4(1), proviso).
- **An IRP straddles two pillars.** Severance pay moved into it is pillar 2 money; what you pay in yourself is pillar 3 money. Inside the same account, the tax on withdrawal differs.
- **Amounts and rates change.** The contribution rates above are those of the laws in force in December 2026.

## Check yourself

::: check
What does it mean that an IRP sits in both pillar 2 and pillar 3? Explain it in your own words.

Severance pay moved into an IRP is pillar 2 money the employer provided (retirement income whose tax is deferred); money you pay in yourself is pillar 3 money (contributions that earned a tax credit). Even in one account, the tax on the way out depends on where the money came from.
:::

::: check
An employee's standard monthly income is 4,000,000 won. What is their own National Pension contribution per month in 2027? Work it out without looking.

The 2027 rate is 10%, with you and the employer paying 5% each (addendum art. 4, 500 per 10,000). 4,000,000 won × 5% = 200,000 won. The employer also pays 200,000 won.
:::

::: check
As in 2029 in the picture, why do the other pillars keep coming in when one stops? Explain it by who pays.

Pillar 3 is paid by you, so it stops when you decide to stop. Pillar 1 is a contribution set by law, so it keeps being collected, and pillar 2 is paid by the employer, so it comes in whatever you decide about pillar 3.
:::
