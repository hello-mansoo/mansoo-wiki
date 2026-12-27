---
{
  "title": "Progressive and Marginal Tax Rates",
  "summary": "The higher rate applies only to the money above the line, so moving up a bracket still leaves you with more."
}
---
## Why bother?

"If a small raise pushes you into the next tax bracket, you end up taking home less."

You hear this at work sooner or later, and a glance at the table makes it sound right: 15% up to 50 million won, 24% above that. If earning 500,000 won more put 24% on everything, it would indeed be a disaster.

But the tax is not charged that way. **The higher rate applies only to the money above the line.** Moving up a bracket still leaves you with more in your hand. Let us fill the steps with money and check.

## Names first

- **Taxable income (과세표준)**: the money the rates apply to. It is your total pay after all the deductions, so it is much smaller than your salary. We worked it out in [From total pay to taxable income](/wiki/tax/taxable-income).
- **Tax bracket (세율 구간)**: one of the steps that taxable income is divided into. Each has its own rate.
- **Progressive tax rates (누진세율)**: rates that rise as taxable income grows.
- **Calculated tax (산출세액)**: what you get by applying the rates to taxable income. It is not the final figure yet, because tax credits still come off.
- **Marginal tax rate (한계세율)**: the rate on the next bit of taxable income you add. "Marginal" here means "the next unit".
- **Effective tax rate (실효세율)**: the tax you really paid as a share of what you earned.

Picture a row of buckets filled from the left. Water reaches the second bucket only when the first is full, and pouring into the second does nothing to the water in the first.

## Where we start

Lee Seo-jun's taxable income is 2,985 (in units of 10,000 won, so 29.85 million won). These are the steps in front of it.

| Step | Taxable income (10,000 won) | Rate on the money that lands here |
|---|---|---|
| First | up to 1,400 | 6% |
| Second | above 1,400, up to 5,000 | 15% |
| Third | above 5,000, up to 8,800 | 24% |
| Fourth | above 8,800, up to 15,000 | 35% |

There are four more above these: 38% up to 300 million won, 40% up to 500 million, 42% up to 1 billion, and 45% beyond that.

## Step by step

The rule: **fill the lowest step first, multiply the money on each step by that step's rate, and add up.**

::: sketch
```json
{"kind": "frames", "caption": "Taxable income fills the lowest step first; the coloured area is the tax (unit: 10,000 won)", "width": 640, "height": 308, "frames": [{"title": "Empty steps", "note": "The tax brackets, drawn as steps. Width is money and height is the rate. The first step is 6% up to 1,400, the second is 15% up to 5,000, and the third is 24%.", "add": [{"id": "s1", "type": "box", "x": 24.0, "y": 224.6, "w": 138.1, "h": 47.4, "size": 18, "tone": "mute"}, {"id": "s2", "type": "box", "x": 162.1, "y": 153.5, "w": 355.2, "h": 118.5, "size": 18, "tone": "mute"}, {"id": "s3", "type": "box", "x": 517.3, "y": 82.4, "w": 98.7, "h": 189.6, "size": 18, "tone": "mute"}, {"id": "r1", "type": "text", "x": 24, "y": 208.6, "label": "6%", "size": 18, "tone": "gray"}, {"id": "r2", "type": "text", "x": 162.1, "y": 137.5, "label": "15%", "size": 18, "tone": "gray"}, {"id": "r3", "type": "text", "x": 517.3, "y": 66.39999999999998, "label": "24%", "size": 18, "tone": "gray"}, {"id": "k1", "type": "text", "x": 143.1, "y": 292, "label": "1,400", "size": 16, "tone": "gray"}, {"id": "k2", "type": "text", "x": 498.3, "y": 292, "label": "5,000", "size": 16, "tone": "gray"}, {"id": "res", "type": "text", "x": 24, "y": 28, "label": "Tax: 0", "size": 20, "tone": "gray"}]}, {"title": "Fill the first step", "note": "Pour Lee's taxable income of 2,985 in from the left. The first 1,400 lands on the 6% step. The tax is **84**.", "add": [{"id": "f1", "type": "box", "x": 24.0, "y": 224.6, "w": 138.1, "h": 47.4, "label": "84", "size": 18, "tone": "yellow", "fill": "hachure"}, {"id": "res", "type": "text", "x": 24, "y": 28, "label": "Tax: 1,400 × 6% = 84", "size": 20, "tone": "ink"}]}, {"title": "On to the second step", "note": "The other 1,585 lands on the 15% step: 1,585 × 15% = 237.75. The 84 from the first step has not changed, so the tax is ==321.75== in all.", "add": [{"id": "f1", "type": "box", "x": 24.0, "y": 224.6, "w": 138.1, "h": 47.4, "label": "84", "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "f2", "type": "box", "x": 162.1, "y": 153.5, "w": 156.4, "h": 118.5, "label": "237.75", "size": 18, "tone": "yellow", "fill": "hachure"}, {"id": "k3", "type": "text", "x": 299.5, "y": 292, "label": "2,985", "size": 16}, {"id": "res", "type": "text", "x": 24, "y": 28, "label": "Tax: 84 + 237.75 = 321.75", "size": 20, "tone": "ink"}], "guess": {"ask": "Taxable income grows by 100. How much more tax?", "choices": ["6", "15", "24"], "answer": ["15"]}}, {"title": "With 100 more", "note": "If taxable income grows by 100, the new money lands on the 15% step. The tax grows by **15**, and 85 is left. This 15% is the marginal rate.", "add": [{"id": "f2", "type": "box", "x": 162.1, "y": 153.5, "w": 156.4, "h": 118.5, "label": "237.75", "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m", "type": "box", "x": 318.5, "y": 153.5, "w": 9.9, "h": 118.5, "size": 18, "tone": "red", "fill": "hachure"}, {"id": "ml", "type": "text", "x": 338.4, "y": 212, "label": "+15", "size": 18, "tone": "red"}, {"id": "res", "type": "text", "x": 24, "y": 28, "label": "Extra tax: 100 × 15% = 15", "size": 20, "tone": "red"}]}, {"title": "Taxable income of 5,000", "note": "Now someone with taxable income of 5,000. The second step is exactly full: 3,600 × 15% = 540, so the tax is **624**.", "remove": ["m", "ml", "k3"], "add": [{"id": "f2", "type": "box", "x": 162.1, "y": 153.5, "w": 355.2, "h": 118.5, "label": "540", "size": 18, "tone": "yellow", "fill": "hachure"}, {"id": "res", "type": "text", "x": 24, "y": 28, "label": "Tax: 84 + 540 = 624", "size": 20, "tone": "ink"}], "guess": {"ask": "With 50 more, taxable income is 5,050. The tax?", "choices": ["636", "1,212", "still 624"], "answer": ["636"]}}, {"title": "The common mistake", "note": "Many people believe that 50 more would turn everything into 24%. The tax would nearly double, to 1,212. **It does not work this way.**", "remove": ["f1", "f2", "r1", "r2"], "add": [{"id": "w", "type": "box", "x": 24.0, "y": 82.4, "w": 498.3, "h": 189.6, "label": "1,212", "size": 18, "tone": "red", "fill": "hachure"}, {"id": "res", "type": "text", "x": 24, "y": 28, "label": "The mistake: 5,050 × 24% = 1,212", "size": 20, "tone": "red"}]}, {"title": "How it really works", "note": "Only the 50 above the line is taxed at 24%: 50 × 24% = **12**. What is left after tax goes from 4,376 to 4,414, ==38 more than before==.", "remove": ["w"], "add": [{"id": "r1", "type": "text", "x": 24, "y": 208.6, "label": "6%", "size": 18, "tone": "gray"}, {"id": "r2", "type": "text", "x": 162.1, "y": 137.5, "label": "15%", "size": 18, "tone": "gray"}, {"id": "f1", "type": "box", "x": 24.0, "y": 224.6, "w": 138.1, "h": 47.4, "label": "84", "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "f2", "type": "box", "x": 162.1, "y": 153.5, "w": 355.2, "h": 118.5, "label": "540", "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m", "type": "box", "x": 517.3, "y": 82.4, "w": 4.9, "h": 189.6, "size": 18, "tone": "red", "fill": "hachure"}, {"id": "ml", "type": "text", "x": 532.3, "y": 212, "label": "+12", "size": 18, "tone": "red"}, {"id": "res", "type": "text", "x": 24, "y": 28, "label": "Tax: 84 + 540 + 12 = 636", "size": 20, "tone": "ink"}]}]}
```
:::

Width is money and height is the rate, so the coloured area is the tax. The red pieces are tax on newly added money. Only the large red block in the sixth picture is different: it shows the common mistake.

So what is Lee's tax rate? It depends on what you are asking.

| Question | Sum | Answer |
|---|---|---|
| What rate applies to the next money earned? (marginal rate) | the second step's rate | 15% |
| How much of taxable income is the calculated tax? | 321.75 ÷ 2,985 | 10.8% |
| How much of total pay is the final tax? (effective rate) | 255.75 ÷ 5,000 | 5.1% |

"I am in the 15% bracket" is true. It does not mean that 15% of the salary goes in tax.

## Why it works

1. The same million won weighs far more on someone who earns little. So the rates were built as steps, and those who earn more pay a larger share.
2. But if each new bracket applied to **everything**, strange things would happen. Taxable income of 5,000 would owe 5,000 × 15% = 750, and 5,050 would owe 5,050 × 24% = 1,212. You would earn 50 more and pay 462 more.
3. So the new rate is put **only on the part above the line**. The tax no longer jumps when you cross it.
4. Even the top step is 45%. No step takes more than half of the extra money in income tax, so as far as the rates go, earning more always leaves you with more.

::: why
Rate tables often carry an extra number, such as "progressive deduction (누진공제) 126". It is a shortcut. Multiply all of 2,985 by 15% and you get 447.75, but that charges 15% on the first 1,400, which should pay 6%. The excess is 9 percentage points of it: 1,400 × 9% = 126. Take it off and you have **321.75**, the same as counting by steps.
:::

## What this assumes

::: assume
Only the national income tax is counted. Local income tax adds 10% of it, so 15% is really 16.5% and 24% is 26.4%. Also, "15 more for every 100" means 100 of taxable income. When pay rises by 100, the earned income deduction rises a little too, so taxable income grows by less than 100.
:::

**What share do people really pay?** Less than you might think. This table for 2024 was made by the National Assembly Budget Office from tax statistics. It divides the tax finally owed by pay.

| Total pay | Effective rate |
|---|---|
| 40 to 60 million won | 2.9% |
| 60 to 80 million won | 5.1% |
| 80 to 100 million won | 7.5% |
| 100 to 200 million won | 13.0% |
| above 1 billion won | 37.4% |

Of all people on a salary, 92.7% had total pay below 100 million won, and every group among them paid under 10% on average. Still, the share grows as you go down the table. That is the steps at work.

The steps do not stay in place for ever. The first two used to end at 1,200 and 4,600, and moved to 1,400 and 5,000 for income earned from 2023. That was the first change since 2008. If the steps stay put while [prices](/wiki/economics/inflation-cpi) and pay rise together, people land on a higher step without living any better.

## Where it breaks

- **The 50 million in the rate table is not your salary.** It is taxable income. Lee's total pay is 50 million won, but the taxable income is 29.85 million, a long way from the 24% step.
- **The conditions for some reliefs do have real cliffs.** The rent credit is 17% for total pay up to 55 million won and 15% above it. On rent of 6 million a year, that cuts the credit from 1.02 million to 900,000, a loss of 120,000 won ([rent, housing savings and home loans](/wiki/tax/housing)). Stories about losing money on a raise sometimes have a cause like this.
- **Do not be alarmed by the tax in a bonus month.** What is taken each month is a guess. The tax for the year is worked out again, by steps, in the [year-end settlement](/wiki/tax/year-end-settlement).

To see which step your own taxable income is on, use the estimate tool on Hometax (홈택스, the tax service's site) or call the tax helpline, 126.

## Compared with

:::: compare
::: col
**Marginal rate**

Use it when you decide what to do next. It tells you how much of another million you would keep, and how much tax a deduction of a million would save.
:::
::: col
**Effective rate**

Use it when you look back on a year. It tells you what share of your earnings went in tax.
:::
::::

Swap them and your sums go wrong. Judging the next choice by the next unit instead of the average is what [marginal thinking](/wiki/economics/marginal-thinking) is about.

Not every tax has steps. Value-added tax is 10% whoever buys and however much they buy. That is called a proportional rate (비례세율).

## Check yourself

::: check
A colleague worries, "A promotion will put me in a higher bracket and I will lose out." Explain it in your own words.

The higher rate applies only to the money above the line. If taxable income goes from 5,000 to 5,050, 24% applies to just 50: the tax grows by 12 and you keep 38 more. Some reliefs do stop at a certain total pay, so check those separately.
:::

::: check
What is the calculated tax on taxable income of 4,000?

The first step gives 1,400 × 6% = 84 and the second 2,600 × 15% = 390. Together that is **474**. The tax office's leaflet has the same example.
:::

::: check
Without looking, draw the steps for taxable income of 7,000. What are the calculated tax and the marginal rate?

84 + 540 + 2,000 × 24% = 84 + 540 + 480 = **1,104**, and the marginal rate is 24%. This is Park Ha-yun, whom you will meet on the next page.
:::
