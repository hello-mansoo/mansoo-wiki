---
{
  "title": "Sampling bias and survivorship bias",
  "summary": "How the data reached you can decide the conclusion in advance, especially when you only see what survived."
}
---
## Why bother?

A report says "funds that have run for more than 5 years average 7% a year". The arithmetic is right. But are the funds that closed after losing money in that report? No. Only the survivors were collected, so of course the average comes out high.

Data isn't the whole world; it's **the part that reached you by some route**. If that route is related to the result, no amount of careful calculation will make the conclusion right.

## Names first

- **Population**: everything you want to know about. For example: every fund that has ever run.
- **Sample**: the part you actually observed.
- **Sampling bias (selection bias)**: the sample differs from the population in one direction because of how it was picked. A bigger sample doesn't make it go away.
- **Survivorship bias**: the bias of observing **only what passed** some process. Closed funds, failed companies and delisted stocks drop out.
- **Nonresponse bias**: the bias when people who answer a survey differ from those who don't.
- **Random sampling**: giving every member of the population the same chance of being picked. The basic defence against bias.

Think of restaurant reviews. Collect reviews only for places still open and you'll conclude "every restaurant on this street is good". The bad ones that closed aren't on the list.

## Step by step

We create funds with no difference in skill at all. Each year luck gives every fund a return with mean 5% and standard deviation 15%. A fund that loses more than 20% in total (its value falls below 0.8) closes and vanishes from the database. The picture follows the first 10 of them, year by year.

::: sketch
```json
{"caption": "Ten equally skilled funds over five years; any that fall below 0.8 disappear from the database", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "Start", "add": [{"id": "ax", "type": "line", "x": 80, "y": 370, "x2": 540, "y2": 370}, {"id": "ay", "type": "line", "x": 80, "y": 40, "x2": 80, "y2": 370}, {"id": "v8", "type": "text", "x": 22, "y": 307, "label": "0.8", "tone": "mute", "size": 18}, {"id": "v10", "type": "text", "x": 22, "y": 253, "label": "1.0", "tone": "mute", "size": 18}, {"id": "v14", "type": "text", "x": 22, "y": 147, "label": "1.4", "tone": "mute", "size": 18}, {"id": "v18", "type": "text", "x": 22, "y": 40, "label": "1.8", "tone": "mute", "size": 18}, {"id": "t0", "type": "text", "x": 76, "y": 394, "label": "yr 0", "tone": "mute", "size": 18}, {"id": "t1", "type": "text", "x": 164, "y": 394, "label": "yr 1", "tone": "mute", "size": 18}, {"id": "t2", "type": "text", "x": 252, "y": 394, "label": "yr 2", "tone": "mute", "size": 18}, {"id": "t3", "type": "text", "x": 340, "y": 394, "label": "yr 3", "tone": "mute", "size": 18}, {"id": "t4", "type": "text", "x": 428, "y": 394, "label": "yr 4", "tone": "mute", "size": 18}, {"id": "t5", "type": "text", "x": 516, "y": 394, "label": "yr 5", "tone": "mute", "size": 18}, {"id": "floor", "type": "line", "x": 80, "y": 307, "x2": 540, "y2": 307, "tone": "red"}, {"id": "floorT", "type": "text", "x": 552, "y": 307, "label": "← closing line 0.8", "tone": "red", "size": 18}, {"id": "start", "type": "circle", "x": 90, "y": 253, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "in the DB: 10/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "closed: 0", "size": 18}], "note": "10 funds with identical skill all start at 1.0. Each year luck hands them a return with mean 5% and standard deviation 15%. Fall below 0.8 overall and the fund closes and vanishes from the database.", "guess": {"ask": "How many funds close after year 1?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "Year 1", "add": [{"id": "f0y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 236, "tone": "blue"}, {"id": "f1y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 250, "tone": "blue"}, {"id": "f2y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 195, "tone": "blue"}, {"id": "f3y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 258, "tone": "blue"}, {"id": "f4y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 305, "tone": "blue"}, {"id": "f5y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 293, "tone": "blue"}, {"id": "f6y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 256, "tone": "blue"}, {"id": "f7y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 260, "tone": "blue"}, {"id": "f8y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 297, "tone": "blue"}, {"id": "f9y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 208, "tone": "blue"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "in the DB: 10/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "closed: 0", "size": 18}], "note": "After year 1. No fund closed this year. Blue lines are the funds still in the database.", "guess": {"ask": "How many close after year 2?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "Year 2", "add": [{"id": "f0y2", "type": "line", "x": 178, "y": 236, "x2": 266, "y2": 169, "tone": "blue"}, {"id": "f1y2", "type": "line", "x": 178, "y": 250, "x2": 266, "y2": 160, "tone": "blue"}, {"id": "f2y2", "type": "line", "x": 178, "y": 195, "x2": 266, "y2": 180, "tone": "blue"}, {"id": "f3y2", "type": "line", "x": 178, "y": 258, "x2": 266, "y2": 297, "tone": "blue"}, {"id": "f4y2", "type": "line", "x": 178, "y": 305, "x2": 266, "y2": 302, "tone": "blue"}, {"id": "f5y2", "type": "line", "x": 178, "y": 293, "x2": 266, "y2": 285, "tone": "blue"}, {"id": "f6y2", "type": "line", "x": 178, "y": 256, "x2": 266, "y2": 323, "tone": "red"}, {"id": "f7y2", "type": "line", "x": 178, "y": 260, "x2": 266, "y2": 333, "tone": "red"}, {"id": "f8y2", "type": "line", "x": 178, "y": 297, "x2": 266, "y2": 249, "tone": "blue"}, {"id": "f9y2", "type": "line", "x": 178, "y": 208, "x2": 266, "y2": 177, "tone": "blue"}, {"id": "x6", "type": "circle", "x": 266, "y": 323, "r": 6, "tone": "red", "fill": "solid"}, {"id": "x7", "type": "circle", "x": 266, "y": 333, "r": 6, "tone": "red", "fill": "solid"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "in the DB: 8/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "closed: 2", "tone": "red", "size": 18}], "note": "After year 2. **2 funds** fell below 0.8 and closed (red end points). From next year the database no longer has them."}, {"title": "Year 3", "add": [{"id": "f0y3", "type": "line", "x": 266, "y": 169, "x2": 354, "y2": 200, "tone": "blue"}, {"id": "f1y3", "type": "line", "x": 266, "y": 160, "x2": 354, "y2": 134, "tone": "blue"}, {"id": "f2y3", "type": "line", "x": 266, "y": 180, "x2": 354, "y2": 133, "tone": "blue"}, {"id": "f3y3", "type": "line", "x": 266, "y": 297, "x2": 354, "y2": 336, "tone": "red"}, {"id": "f4y3", "type": "line", "x": 266, "y": 302, "x2": 354, "y2": 297, "tone": "blue"}, {"id": "f5y3", "type": "line", "x": 266, "y": 285, "x2": 354, "y2": 265, "tone": "blue"}, {"id": "f6y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 256, "tone": "gray"}, {"id": "f6y2", "type": "line", "x": 178, "y": 256, "x2": 266, "y2": 323, "tone": "gray"}, {"id": "x6", "type": "circle", "x": 266, "y": 323, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f7y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 260, "tone": "gray"}, {"id": "f7y2", "type": "line", "x": 178, "y": 260, "x2": 266, "y2": 333, "tone": "gray"}, {"id": "x7", "type": "circle", "x": 266, "y": 333, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f8y3", "type": "line", "x": 266, "y": 249, "x2": 354, "y2": 325, "tone": "red"}, {"id": "f9y3", "type": "line", "x": 266, "y": 177, "x2": 354, "y2": 176, "tone": "blue"}, {"id": "x3", "type": "circle", "x": 354, "y": 336, "r": 6, "tone": "red", "fill": "solid"}, {"id": "x8", "type": "circle", "x": 354, "y": 325, "r": 6, "tone": "red", "fill": "solid"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "in the DB: 6/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "closed: 4", "tone": "red", "size": 18}], "note": "After year 3. **2 funds** fell below 0.8 and closed (red end points). From next year the database no longer has them."}, {"title": "Year 4", "add": [{"id": "f0y4", "type": "line", "x": 354, "y": 200, "x2": 442, "y2": 137, "tone": "blue"}, {"id": "f1y4", "type": "line", "x": 354, "y": 134, "x2": 442, "y2": 117, "tone": "blue"}, {"id": "f2y4", "type": "line", "x": 354, "y": 133, "x2": 442, "y2": 170, "tone": "blue"}, {"id": "f3y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 258, "tone": "gray"}, {"id": "f3y2", "type": "line", "x": 178, "y": 258, "x2": 266, "y2": 297, "tone": "gray"}, {"id": "f3y3", "type": "line", "x": 266, "y": 297, "x2": 354, "y2": 336, "tone": "gray"}, {"id": "x3", "type": "circle", "x": 354, "y": 336, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f4y4", "type": "line", "x": 354, "y": 297, "x2": 442, "y2": 296, "tone": "blue"}, {"id": "f5y4", "type": "line", "x": 354, "y": 265, "x2": 442, "y2": 223, "tone": "blue"}, {"id": "f8y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 297, "tone": "gray"}, {"id": "f8y2", "type": "line", "x": 178, "y": 297, "x2": 266, "y2": 249, "tone": "gray"}, {"id": "f8y3", "type": "line", "x": 266, "y": 249, "x2": 354, "y2": 325, "tone": "gray"}, {"id": "x8", "type": "circle", "x": 354, "y": 325, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f9y4", "type": "line", "x": 354, "y": 176, "x2": 442, "y2": 135, "tone": "blue"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "in the DB: 6/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "closed: 4", "tone": "red", "size": 18}], "note": "After year 4. No fund closed this year. Blue lines are the funds still in the database."}, {"title": "Year 5", "add": [{"id": "f0y5", "type": "line", "x": 442, "y": 137, "x2": 530, "y2": 132, "tone": "blue"}, {"id": "f1y5", "type": "line", "x": 442, "y": 117, "x2": 530, "y2": 53, "tone": "blue"}, {"id": "f2y5", "type": "line", "x": 442, "y": 170, "x2": 530, "y2": 172, "tone": "blue"}, {"id": "f4y5", "type": "line", "x": 442, "y": 296, "x2": 530, "y2": 283, "tone": "blue"}, {"id": "f5y5", "type": "line", "x": 442, "y": 223, "x2": 530, "y2": 246, "tone": "blue"}, {"id": "f9y5", "type": "line", "x": 442, "y": 135, "x2": 530, "y2": 85, "tone": "blue"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "in the DB: 6/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "closed: 4", "tone": "red", "size": 18}], "note": "After year 5. No fund closed this year. Blue lines are the funds still in the database.", "guess": {"ask": "The survivors' average yearly return, versus all funds'?", "choices": ["higher", "the same", "lower"], "answer": ["higher"]}}, {"title": "Compare means", "add": [{"id": "cA", "type": "text", "x": 556, "y": 80, "label": "all 10: 1.74%", "size": 20}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "survivors 6: 6.11%", "tone": "blue", "size": 20}], "note": "Over every year of all 10 funds the mean is **1.74%**; the 6 left in the database average **6.11%**. Same skill, but funds with bad years dropped out. (With only 10 funds chance is large; the 1000-fund code gives 5.12% vs 7.09%.)"}]}
```
:::

Blue lines are funds still in the database, a red end point is a fund that closed that year, and gray is a fund already gone.

Now scale up to 1,000 funds and average only what's left in the database after 5 years.

```python
import random, statistics as st

random.seed(3)
all_years, survivor_years, closed = [], [], 0
for _ in range(1000):                               # 1000 funds: same skill, only luck differs
    value, yearly = 1.0, []
    for year in range(5):
        r = random.gauss(0.05, 0.15)                # each year: mean 5%, standard deviation 15%
        value *= 1 + r
        yearly.append(r)
        if value < 0.8:                             # lose more than 20% and the fund closes
            break
    all_years += yearly
    if value < 0.8:
        closed += 1                                 # closed funds vanish from the database
    else:
        survivor_years += yearly

print("closed funds:", closed, "/ 1000")
print("mean yearly return, all funds:", round(st.mean(all_years) * 100, 2), "%")
print("mean, only funds left in the DB:", round(st.mean(survivor_years) * 100, 2), "%")
```

Output (Python 3.9)

```text
closed funds: 196 / 1000
mean yearly return, all funds: 5.12 %
mean, only funds left in the DB: 7.09 %
```

Across every year of every fund the mean is 5.12%, close to the rule we built in (5%). 196 funds disappeared along the way, and the 804 left average 7.09%. With no difference in skill, **about 2 percentage points were added**. The only reason is the rule "funds with bad years drop out".

## Why it works

1. The condition for disappearing (total loss) is tied directly to the value being measured (returns).
2. So what remains leans toward the funds whose results were good.
3. Grow the sample to 10,000 or a million and, filtered by the same rule, it's wrong in the same direction. Size shrinks random error; it doesn't fix bias.

## Where it breaks

- **Bullet holes in aircraft**: an example known from Abraham Wald's analysis in World War II. Looking only at the holes in planes that came back, you'd want to "armour where the holes are". But that may mean planes hit there still made it back, and planes hit where there are no holes may not have returned. Mangel and Samaniego (1984) wrote up Wald's original work.
- **The 1936 Literary Digest poll**: it gathered a huge number of responses yet badly mispredicted the election. Squire (1988) argued that **both** the sample itself and the people who answered were skewed. The classic case for how you collect mattering more than how much.
- **It happens inside databases too.** An INNER JOIN that keeps only rows with records, or querying the past from "today's list of listed stocks", silently drops whatever is missing. First ask which rows are absent, and why.
- **Correcting for bias is hard.** If there's no information at all about what's missing, no calculation can bring it back. The surest fix is data that includes the vanished from the start (for example, historical lists that include delisted stocks).

## Check yourself

::: check
In the simulation, if the closing rule changed from a 20% total loss to a 50% loss, would the gap between the survivors' mean and 5% grow or shrink? Why?

It shrinks. Funds now close only after losing 50%, so fewer disappear and more funds with bad years stay, bringing the sample closer to the population. Running the same code with only the rule changed gave 9 closed funds and a survivors' mean of 5.19%.
:::

::: check
"Users who have used our app for over a year are 90% satisfied." What bias should you suspect?

Survivorship bias. Unhappy users likely left within the year and never made it into the sample. To speak about the whole app's satisfaction you have to include the users who left.
:::

::: check
Rebuild it without looking: why do "the mean over all years" and "the survivors' mean" for the 10 funds in the picture differ from the 1,000-fund results (5.12%, 7.09%)?

Ten funds are too few, so luck plays a big part. The direction is still the same, survivors higher, because the filtering rule is the same.
:::
