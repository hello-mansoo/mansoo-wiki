---
{
  "title": "How Assets Move Together",
  "summary": "What moves stocks, government bonds and gold, and why the relation between them changes from one period to the next."
}
---
## Why bother?

You may have heard that "when stocks fall, bonds rise and cushion the blow". In 2008 that's just what happened. But in 2022 US stocks and US government bonds **both** fell by about 18%. Was the saying wrong?

Not wrong, but never a law. Each asset has its own reasons to move, and depending on what goes wrong that year they walk side by side or part ways. Know the reasons, and you can tell when to trust "they normally go opposite ways" and when to doubt it.

## Names first

- **Correlation coefficient**: a number from −1 to +1 that says how much two assets moved together. Its meaning and how it is worked out are on [Diversification and correlation](/wiki/stocks/diversification).
- **Treasury bond**: the paper a government gives when it borrows. Here it means the US government's 10-year bond, and its return includes both the interest and the change in the bond's price.
- **Real interest rate**: the interest rate minus expected inflation. It says how much more your interest will really buy.
- **Safe haven**: an asset money runs to when people are frightened. It doesn't mean the price can't fall.
- **Confidence interval**: when a value is measured from a handful of numbers, luck is mixed in. This is the range where the true value may lie. The fewer the numbers, the wider it gets.

## Where we start

The three assets differ from the start in **what pays you**. So they dislike different things.

| Asset | What pays you | What pushes its price down |
|---|---|---|
| Stocks | the profits companies make (dividends and price) | profits look likely to shrink, or interest rates jump |
| Government bonds | interest and principal fixed in advance | interest rates rise, or inflation jumps |
| Gold | no interest, no dividend; only someone willing to pay more | real interest rates rise, so assets that pay interest look better |
| Cash (short deposits) | the interest of the day | prices rise faster than the interest |

Until August 1971 the United States gave foreign governments gold for their dollars at 35 dollars an ounce, so the price could not move freely. That's why we only look at gold from 1972.

## Step by step

These are the real yearly returns of US stocks (with dividends), 10-year Treasuries and gold. Before you open the next year, guess where Treasuries went.

::: sketch
```json
{"caption": "Yearly returns (%) of US stocks, Treasuries and gold, and how the stock-Treasury correlation changes by period", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "2000", "add": [{"id": "q0", "type": "box", "x": 34, "y": 16, "w": 18, "h": 18, "tone": "blue", "fill": "hachure"}, {"id": "l0", "type": "text", "x": 60, "y": 25, "label": "stocks", "size": 20}, {"id": "q1", "type": "box", "x": 161.9, "y": 16, "w": 18, "h": 18, "fill": "hachure"}, {"id": "l1", "type": "text", "x": 187.9, "y": 25, "label": "Treasuries", "size": 20}, {"id": "q2", "type": "box", "x": 342, "y": 16, "w": 18, "h": 18, "tone": "yellow", "fill": "solid"}, {"id": "l2", "type": "text", "x": 368, "y": 25, "label": "gold", "size": 20}, {"id": "unit", "type": "text", "x": 445.6, "y": 25, "label": "yearly return, %", "size": 18}, {"id": "zero", "type": "line", "x": 24, "y": 206, "x2": 616, "y2": 206}, {"id": "y0", "type": "text", "x": 60.2, "y": 416, "label": "2000", "tone": "red", "size": 20}, {"id": "b00", "type": "box", "x": 34, "y": 206, "w": 30, "h": 40.6, "tone": "blue", "fill": "hachure"}, {"id": "v00", "type": "text", "x": 28.6, "y": 261.6, "label": "−9.0", "size": 18}, {"id": "b01", "type": "box", "x": 68, "y": 131, "w": 30, "h": 75, "fill": "hachure"}, {"id": "v01", "type": "text", "x": 57, "y": 117, "label": "+16.7", "size": 18}, {"id": "b02", "type": "box", "x": 102, "y": 206, "w": 30, "h": 24.5, "tone": "yellow", "fill": "solid"}, {"id": "v02", "type": "text", "x": 96.6, "y": 245.5, "label": "−5.4", "size": 18}], "note": "In 2000 the internet bubble burst and US stocks returned **−9.0%**. The same year Treasuries returned ==+16.7%== and gold −5.4%."}, {"title": "2001 and 2002", "add": [{"id": "y0", "type": "text", "x": 60.2, "y": 416, "label": "2000", "size": 20}, {"id": "y1", "type": "text", "x": 178.2, "y": 416, "label": "2001", "tone": "red", "size": 20}, {"id": "b10", "type": "box", "x": 152, "y": 206, "w": 30, "h": 53.3, "tone": "blue", "fill": "hachure"}, {"id": "v10", "type": "text", "x": 141, "y": 274.3, "label": "−11.9", "size": 18}, {"id": "b11", "type": "box", "x": 186, "y": 180.9, "w": 30, "h": 25.1, "fill": "hachure"}, {"id": "v11", "type": "text", "x": 180.6, "y": 166.9, "label": "+5.6", "size": 18}, {"id": "b12", "type": "box", "x": 220, "y": 202.6, "w": 30, "h": 4, "tone": "yellow", "fill": "solid"}, {"id": "v12", "type": "text", "x": 214.6, "y": 222.6, "label": "+0.8", "size": 18}, {"id": "y2", "type": "text", "x": 296.2, "y": 416, "label": "2002", "tone": "red", "size": 20}, {"id": "b20", "type": "box", "x": 270, "y": 206, "w": 30, "h": 98.9, "tone": "blue", "fill": "hachure"}, {"id": "v20", "type": "text", "x": 259, "y": 319.9, "label": "−22.0", "size": 18}, {"id": "b21", "type": "box", "x": 304, "y": 138, "w": 30, "h": 68, "fill": "hachure"}, {"id": "v21", "type": "text", "x": 280, "y": 124, "label": "+15.1", "size": 18}, {"id": "b22", "type": "box", "x": 338, "y": 90.9, "w": 30, "h": 115.1, "tone": "yellow", "fill": "solid"}, {"id": "v22", "type": "text", "x": 327, "y": 76.9, "label": "+25.6", "size": 18}], "note": "Stocks fell for two more years, and Treasuries rose in both. In 2002: stocks −22.0%, Treasuries ==+15.1%==, gold +25.6%. \"Stocks fall, Treasuries rise\" held like a habit.", "guess": {"ask": "In 2008 stocks returned −36.6%. And Treasuries?", "choices": ["about −20%", "about 0%", "about +20%"], "answer": ["about +20%"]}}, {"title": "2008", "add": [{"id": "y1", "type": "text", "x": 178.2, "y": 416, "label": "2001", "size": 20}, {"id": "y2", "type": "text", "x": 296.2, "y": 416, "label": "2002", "size": 20}, {"id": "y3", "type": "text", "x": 414.2, "y": 416, "label": "2008", "tone": "red", "size": 20}, {"id": "b30", "type": "box", "x": 388, "y": 206, "w": 30, "h": 164.5, "tone": "blue", "fill": "hachure"}, {"id": "v30", "type": "text", "x": 377, "y": 385.5, "label": "−36.6", "size": 18}, {"id": "b31", "type": "box", "x": 422, "y": 115.5, "w": 30, "h": 90.5, "fill": "hachure"}, {"id": "v31", "type": "text", "x": 411, "y": 101.5, "label": "+20.1", "size": 18}, {"id": "b32", "type": "box", "x": 456, "y": 186.6, "w": 30, "h": 19.4, "tone": "yellow", "fill": "solid"}, {"id": "v32", "type": "text", "x": 464.6, "y": 172.6, "label": "+4.3", "size": 18}], "note": "The year of the financial crisis. Stocks collapsed by **−36.6%** and Treasuries returned ==+20.1%==. Frightened money ran to Treasuries.", "guess": {"ask": "In 2022 stocks returned −18.0%. Treasuries this time?", "choices": ["about +15%", "about 0%", "about −18%"], "answer": ["about −18%"]}}, {"title": "2022", "add": [{"id": "y3", "type": "text", "x": 414.2, "y": 416, "label": "2008", "size": 20}, {"id": "y4", "type": "text", "x": 532.2, "y": 416, "label": "2022", "tone": "red", "size": 20}, {"id": "b40", "type": "box", "x": 506, "y": 206, "w": 30, "h": 81.2, "tone": "blue", "fill": "hachure"}, {"id": "v40", "type": "text", "x": 495, "y": 302.2, "label": "−18.0", "size": 18}, {"id": "b41", "type": "box", "x": 540, "y": 206, "w": 30, "h": 80.2, "fill": "hachure"}, {"id": "v41", "type": "text", "x": 529, "y": 328.2, "label": "−17.8", "size": 18}, {"id": "b42", "type": "box", "x": 574, "y": 203.5, "w": 30, "h": 4, "tone": "yellow", "fill": "solid"}, {"id": "v42", "type": "text", "x": 568.6, "y": 189.5, "label": "+0.6", "size": 18}], "note": "In 2022 inflation and interest rates jumped. Stocks −18.0% and Treasuries ==−17.8%== fell **side by side**, and gold, at +0.6%, hardly moved."}, {"title": "Period by period", "remove": ["q0", "l0", "q1", "l1", "q2", "l2", "unit", "zero", "y0", "b00", "v00", "b01", "v01", "b02", "v02", "y1", "b10", "v10", "b11", "v11", "b12", "v12", "y2", "b20", "v20", "b21", "v21", "b22", "v22", "y3", "b30", "v30", "b31", "v31", "b32", "v32", "y4", "b40", "v40", "b41", "v41", "b42", "v42"], "add": [{"id": "cz", "type": "line", "x": 400, "y": 66, "x2": 400, "y2": 366}, {"id": "opp", "type": "text", "x": 298.1, "y": 40, "label": "− apart", "size": 19}, {"id": "same", "type": "text", "x": 420, "y": 40, "label": "together +", "size": 19}, {"id": "rg", "type": "text", "x": 20, "y": 410, "label": "thin line: where the true value may lie", "size": 18}, {"id": "rn0", "type": "text", "x": 20, "y": 85, "label": "1972–1999", "size": 20}, {"id": "rc0", "type": "text", "x": 20, "y": 114, "label": "28 years", "size": 18}, {"id": "rb0", "type": "box", "x": 400, "y": 76, "w": 69, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "rv0", "type": "text", "x": 477, "y": 89, "label": "+0.36", "size": 20}, {"id": "rl0", "type": "line", "x": 397.8, "y": 116, "x2": 523.2, "y2": 116}, {"id": "ra0", "type": "line", "x": 397.8, "y": 110, "x2": 397.8, "y2": 122}, {"id": "rz0", "type": "line", "x": 523.2, "y": 110, "x2": 523.2, "y2": 122}, {"id": "rn1", "type": "text", "x": 20, "y": 161, "label": "2000–2021", "size": 20}, {"id": "rc1", "type": "text", "x": 20, "y": 190, "label": "22 years", "size": 18}, {"id": "rb1", "type": "box", "x": 276.2, "y": 152, "w": 123.8, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "rv1", "type": "text", "x": 410, "y": 165, "label": "−0.65", "size": 20}, {"id": "rl1", "type": "line", "x": 240, "y": 192, "x2": 339.7, "y2": 192}, {"id": "ra1", "type": "line", "x": 240, "y": 186, "x2": 240, "y2": 198}, {"id": "rz1", "type": "line", "x": 339.7, "y": 186, "x2": 339.7, "y2": 198}, {"id": "rn2", "type": "text", "x": 20, "y": 237, "label": "2020–2025", "size": 20}, {"id": "rc2", "type": "text", "x": 20, "y": 266, "label": "6 years", "size": 18}, {"id": "rb2", "type": "box", "x": 400, "y": 228, "w": 128.9, "h": 26, "tone": "red", "fill": "hachure"}, {"id": "rv2", "type": "text", "x": 536.9, "y": 241, "label": "+0.68", "tone": "red", "size": 20}, {"id": "rl2", "type": "line", "x": 343.7, "y": 268, "x2": 582.6, "y2": 268}, {"id": "ra2", "type": "line", "x": 343.7, "y": 262, "x2": 343.7, "y2": 274}, {"id": "rz2", "type": "line", "x": 582.6, "y": 262, "x2": 582.6, "y2": 274}], "note": "Measured period by period, the correlation of stocks and Treasuries is **+0.36, −0.65, +0.68**. The sign changes. But the last one rests on ==only six years==, so its range runs from −0.30 to +0.96.", "guess": {"ask": "Take only 2022 out of 2020–2025. What does +0.68 become?", "choices": ["about +0.60", "about 0", "about −0.89"], "answer": ["about −0.89"]}}, {"title": "Take one year out", "add": [{"id": "rb2", "type": "box", "x": 400, "y": 228, "w": 128.9, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "rv2", "type": "text", "x": 536.9, "y": 241, "label": "+0.68", "size": 20}, {"id": "rn3", "type": "text", "x": 20, "y": 313, "label": "without 2022", "size": 20}, {"id": "rc3", "type": "text", "x": 20, "y": 342, "label": "5 years", "size": 18}, {"id": "rb3", "type": "box", "x": 230.1, "y": 304, "w": 169.9, "h": 26, "tone": "red", "fill": "hachure"}, {"id": "rv3", "type": "text", "x": 410, "y": 317, "label": "−0.89", "tone": "red", "size": 20}, {"id": "rl3", "type": "line", "x": 211.3, "y": 344, "x2": 389.2, "y2": 344}, {"id": "ra3", "type": "line", "x": 211.3, "y": 338, "x2": 211.3, "y2": 350}, {"id": "rz3", "type": "line", "x": 389.2, "y": 338, "x2": 389.2, "y2": 350}], "note": "Take **only 2022** out of the six years and +0.68 becomes ==−0.89==. When one year can flip the sign, the number can't tell you that things have changed for good."}]}
```
:::

The first four pictures show yearly returns, the last two the correlation in each period. A bar to the right means the two moved together, a bar to the left that they moved apart.

| Year | Stocks | Treasuries | Gold | What happened |
|---|---|---|---|---|
| 2000 | −9.0% | +16.7% | −5.4% | the internet bubble burst |
| 2001 | −11.9% | +5.6% | +0.8% | the fall went on |
| 2002 | −22.0% | +15.1% | +25.6% | a third year down |
| 2008 | −36.6% | +20.1% | +4.3% | the financial crisis |
| 2022 | −18.0% | −17.8% | +0.6% | inflation jumped and rates rose fast |

## Why it works

### Fear of a slump and a jump in prices are different things

1. **When people fear a slump**: profits look likely to shrink, so stocks fall. Inflation and interest rates look likely to fall too, so a bond with fixed interest becomes more precious. The two **part ways**. That was 2008.
2. **When inflation or interest rates jump**: higher rates lower the price of bonds already issued. Costs rise and the economy looks likely to cool, so stocks fall as well. The two go **side by side**. That was 2022.

So the sign of the correlation doesn't describe the character of the two assets. It shows **which worry was bigger at the time**. A letter from the Federal Reserve Bank of San Francisco in August 2026 explains it the same way: the relation flips between shocks to demand and shocks to supply, and its sign changed in the early 2000s and again in the early 2020s. (The letter measures bonds by their interest rate and not by their price, so its signs are the reverse of those on this page.)

### Why gold goes its own way

Over the fifty-four years from 1972 to 2025, the correlation of gold and stocks is **−0.17**. The confidence interval runs from −0.42 to +0.11, so it's fairer to say there is hardly any relation. That is closer to "gold moves for other reasons" than to "gold rises when stocks fall". In 1981 both fell, stocks −4.7% and gold −32.6%. In 2025 both rose, stocks +17.8% and gold +66.2%.

Those other reasons changed with the times too. According to a 2021 letter from the Chicago Fed, gold followed worries about inflation until around 2000. Then, between 2001 and 2012, real interest rates fell by about 4 percentage points while the price of gold, after inflation, rose more than fivefold. Gold's habit has changed once as well.

### How weak is a number from six years?

| Period | How many numbers | Correlation of stocks and Treasuries | Confidence interval |
|---|---|---|---|
| 1972–1999 | 28 | +0.36 | −0.01 to +0.65 |
| 2000–2021 | 22 | **−0.65** | −0.84 to −0.32 |
| 2020–2025 | 6 | **+0.68** | −0.30 to +0.96 |
| 2020–2025 without 2022 | 5 | **−0.89** | −0.99 to −0.06 |

The third row looks like "now they move together". But its interval contains zero, and negative numbers too. The fourth row is plainer still: **take one year out and the answer is the opposite**. Take out any other single year and it stays between +0.66 and +0.81. So this +0.68 is not the habit of six years. It is the story of one year, 2022.

Measure all ninety-eight years since 1928 at once and you get +0.02, almost zero. Stocks and Treasuries both fell in the same year only **five times**: 1931, 1941, 1969, 2018 and 2022. Rare, but not never.

### In a crash, things fall together

Assets that normally differ grow alike in a sudden fall. Between 11 and 23 March 2020 everyone needed cash at once, and people sold not only stocks but also the supposedly safe government bonds and gold. In a speech, a deputy governor of the Bank of England said gold rose by about 4% in February and then fell 12% between 9 and 18 March. The Financial Stability Board, an international body, calls this the "dash for cash".

Yearly numbers don't show it. The S&P 500 fell **33.9%** from 19 February to 23 March 2020, yet the return for the whole of 2020 was +18.0% with dividends. Write down one number a year, and the frightening month inside it disappears.

### If you hold dollar assets from Korea

One more asset is mixed in: the exchange rate. Multiply the returns above by that year's change in won per dollar (no hedge, year-end rates), and you get this.

| Year | Change in the dollar | Stocks (in dollars → in won) | Treasuries (in dollars → in won) |
|---|---|---|---|
| 2002 | −9.7% | −22.0% → **−29.5%** | +15.1% → +4.0% |
| 2008 | +34.9% | −36.6% → **−14.4%** | +20.1% → +62.0% |
| 2022 | +6.0% | −18.0% → −13.1% | −17.8% → −12.9% |

In 2008 and 2022 the dollar got dearer and softened the loss. In 2002 it got cheaper too, and the loss grew. "The dollar rises in a crisis" is also a habit and not a law. Why money runs to the dollar is on [Risk-off and the dollar](/wiki/fx/risk-off-dollar).

## What this assumes

::: assume
The confidence intervals assume that one year's return doesn't affect the next and that returns scatter in a bell shape. Real markets produce values as extreme as 2008 more often than that, so the true uncertainty may be larger than these ranges. People who already knew the results also chose where to cut the periods. And 2000–2021 and 2020–2025 share two years.
:::

- **Do the data fit the explanation?** The sign did change. In the San Francisco Fed's monthly data it also changed in the early 2020s and stayed that way. That is firmer ground than one number from six years.
- **There is evidence on the inflation side too.** A 2025 paper by Federal Reserve researchers finds that when inflation comes in higher than expected, stock prices fall and interest rates rise. That is the shape of the second case.
- **There are other explanations.** The same San Francisco letter also explains the parting of ways after 2000 by the worry that interest rates can't easily go below 0%. When and how much central banks act may flip the sign as well. No single one has been shown to be the answer.
- **These are US data.** Korean stocks and government bonds may give different numbers.

## Where it breaks

- **A correlation from a short period.** First ask how many numbers it has. With six, taking out one year can flip it.
- **The name "safe asset".** With a government bond, what is safe is the promised interest and principal. The price can still fall on the way, and in 2022 the return was −17.8%.
- **A plan built on an old habit.** A correlation measures a period that is over. It promises nothing about the next one.
- **Taking "together" for "because of".** Stocks didn't necessarily drag bonds down. The same cause, inflation, may have pushed both.
- **Looking at yearly numbers only.** A year can look fine and still hide a fall of 33.9%.

This page doesn't say which mix is best. Past numbers can't settle that question.

## Compared with

:::: compare
::: col
**A year when the worry is a slump** (2008)

- Profits look likely to shrink, so stocks fall
- Inflation and rates look likely to fall too
- Treasuries rise
- They part ways and soften each other
:::
::: col
**A year when the worry is inflation** (2022)

- Costs and rates rise, so stocks fall
- Higher rates lower the price of bonds already issued
- Treasuries fall too
- They go side by side and can't soften each other
:::
::::

The same two assets, but a different kind of worry, and so a different relation.

## Check yourself

::: check
The price of oil jumps, and inflation and interest rates look set to rise. By the explanation above, how are stocks and Treasuries likely to move?

Likely down together. Companies face higher costs, and bonds already issued lose value as rates rise. It's only the likelier outcome, though. If fear of a slump grows larger at the same time, Treasuries may rise.
:::

::: check
Someone says, "The correlation over the last six years is +0.68, so bonds no longer protect you from stocks." What do you ask back?

How many numbers is that, and does it hold if one year is taken out? There are only six, and without 2022 it is −0.89. With an interval from −0.30 to +0.96, the number is close to saying "we don't know".
:::

::: check
In 2008 US stocks fell 36.55% and the dollar rose 34.86% against the won. What was the return for a Korean holder without a hedge?

1 minus 0.3655 is 0.6345; times 1.3486 that is 0.8557, or **−14.4%**. The two movements multiply; they don't add. When the dollar falls as well, as in 2002, the loss gets bigger.
:::

::: check
Without looking: the correlation of gold and stocks is close to zero. How is that different from "gold rises when stocks fall"?

Close to zero means that knowing where stocks went doesn't tell you where gold went. If they moved opposite ways, the number would be close to −1. There were years, such as 1981, when both fell.
:::
