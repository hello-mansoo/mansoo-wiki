---
{
  "title": "Marginal thinking",
  "summary": "Decide by comparing the extra benefit and extra cost of \"one more\", not by totals or averages."
}
---
## Why bother?

"Should I keep the shop open one more hour?" "Should I study one more hour?" These questions don't ask whether to do the whole thing. They ask whether to do **a little more**.

Yet people often judge by averages or totals. "On average we've made a profit so far, so let's stay open" keeps you open even when the last hour loses money. Marginal thinking is the rule that prevents this mistake, and it's the foundation for how prices and output get set.

## Names first

- **Marginal**: "one more unit". It means the small change at the edge.
- **Marginal revenue**: the extra income from one more unit. Here we use the extra sales after ingredient costs.
- **Marginal cost**: the extra cost of one more unit.
- **Marginal profit**: marginal revenue − marginal cost.
- **Sunk cost**: money already spent that you can't get back whatever you choose. It stays out of future decisions.
- **Diminishing marginal utility**: the tendency for each extra unit of the same thing to add less satisfaction.

Think of climbing stairs. What matters isn't how many steps you've gone up on average, but whether the next step goes up or down.

## Step by step

A tteokbokki shop is deciding whether to close at 9 pm. Staying open one more hour costs **₩25,000** for the part-timer's wage plus power and gas. The later it gets, the fewer customers come, so the extra sales per hour (after ingredients) shrink. Rent is already paid.

One rule. **If marginal profit is zero or more, stay open one more hour; once it turns negative, close before that hour.**

::: sketch
```json
{"caption": "Stay open one more hour? Each hour, extra sales against a cost of ₩25,000", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "9 pm: close now?", "add": [{"id": "axis", "type": "line", "x": 70, "y": 340, "x2": 610, "y2": 340, "tone": "mute"}, {"id": "cost", "type": "line", "x": 70, "y": 268.1, "x2": 610, "y2": 268.1}, {"id": "costl", "type": "text", "x": 420, "y": 252.1, "label": "hourly cost 25,000", "size": 18}, {"id": "h0", "type": "text", "x": 114.5, "y": 362, "label": "9pm", "tone": "mute", "size": 18}, {"id": "h1", "type": "text", "x": 212.9, "y": 362, "label": "10pm", "tone": "mute", "size": 18}, {"id": "h2", "type": "text", "x": 316.9, "y": 362, "label": "11pm", "tone": "mute", "size": 18}, {"id": "h3", "type": "text", "x": 420.9, "y": 362, "label": "12am", "tone": "mute", "size": 18}, {"id": "h4", "type": "text", "x": 530.5, "y": 362, "label": "1am", "tone": "mute", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "one more hour?", "size": 19}, {"id": "st1", "type": "text", "x": 250, "y": 28, "label": "total 0", "size": 19}], "note": "It's 9 pm. Staying open one more hour costs **₩25,000** (the part-timer's wage plus power and gas). The horizontal line is that cost. Rent is already paid, so it isn't in the picture.", "guess": {"ask": "Open the 9pm hour. Marginal profit?", "choices": ["+25,000", "+55,000", "+80,000"], "answer": ["+55,000"]}}, {"title": "the 9pm hour", "add": [{"id": "b0", "type": "box", "x": 88, "y": 110, "w": 84, "h": 230}, {"id": "p0", "type": "box", "x": 88, "y": 110, "w": 84, "h": 158.1, "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "text", "x": 99.1, "y": 96, "label": "80,000", "size": 18}, {"id": "m0", "type": "text", "x": 92.8, "y": 390, "label": "+55,000", "tone": "blue", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "marginal +55,000", "size": 19}, {"id": "st1", "type": "text", "x": 250, "y": 28, "label": "total +55,000", "size": 19}, {"id": "st2", "type": "text", "x": 420, "y": 28, "label": "average +55,000", "size": 19}], "note": "The 9pm hour brings ₩80,000 of extra sales. Minus the cost, the marginal profit is ==+₩55,000==, so stay open. Total and average are both ₩55,000."}, {"title": "the 10pm hour", "add": [{"id": "b1", "type": "box", "x": 192, "y": 196.2, "w": 84, "h": 143.8}, {"id": "p1", "type": "box", "x": 192, "y": 196.2, "w": 84, "h": 71.9, "tone": "blue", "fill": "hachure"}, {"id": "g1", "type": "text", "x": 203.1, "y": 182.2, "label": "50,000", "size": 18}, {"id": "m1", "type": "text", "x": 196.8, "y": 390, "label": "+25,000", "tone": "blue", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "marginal +25,000", "size": 19}, {"id": "st1", "type": "text", "x": 250, "y": 28, "label": "total +80,000", "size": 19}, {"id": "st2", "type": "text", "x": 420, "y": 28, "label": "average +40,000", "size": 19}], "note": "The 10pm hour brings ₩50,000: a marginal profit of **+₩25,000**. The total grows to ₩80,000, but the average has already dropped to ₩40,000.", "guess": {"ask": "Open the 11pm hour too. The total?", "choices": ["+80,000", "+85,000", "+110,000"], "answer": ["+85,000"]}}, {"title": "the 11pm hour", "add": [{"id": "b2", "type": "box", "x": 296, "y": 253.8, "w": 84, "h": 86.2}, {"id": "p2", "type": "box", "x": 296, "y": 253.8, "w": 84, "h": 14.4, "tone": "blue", "fill": "hachure"}, {"id": "g2", "type": "text", "x": 307.1, "y": 239.8, "label": "30,000", "size": 18}, {"id": "m2", "type": "text", "x": 306.4, "y": 390, "label": "+5,000", "tone": "blue", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "marginal +5,000", "size": 19}, {"id": "st1", "type": "text", "x": 250, "y": 28, "label": "total +85,000", "size": 19}, {"id": "st2", "type": "text", "x": 420, "y": 28, "label": "average +28,333", "size": 19}], "note": "The 11pm hour brings ₩30,000: **+₩5,000**. Small but positive, so the total grows again to ==₩85,000==.", "guess": {"ask": "Open the 12am hour too. The total…", "choices": ["rises", "falls", "stays"], "answer": ["falls"]}}, {"title": "the 12am hour", "add": [{"id": "b3", "type": "box", "x": 400, "y": 282.5, "w": 84, "h": 57.5}, {"id": "p3", "type": "box", "x": 400, "y": 268.1, "w": 84, "h": 14.4, "tone": "red", "fill": "hachure"}, {"id": "g3", "type": "text", "x": 411.1, "y": 311.2, "label": "20,000", "size": 18}, {"id": "m3", "type": "text", "x": 410.4, "y": 390, "label": "−5,000", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "marginal −5,000", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 250, "y": 28, "label": "total +80,000", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 420, "y": 28, "label": "average +20,000", "size": 19}], "note": "The 12am hour brings ₩20,000, below the cost line. Marginal profit **−₩5,000**, and the total ==falls from ₩85,000 to ₩80,000==. The average is still +₩20,000, so it looks fine."}, {"title": "the 1am hour", "add": [{"id": "b4", "type": "box", "x": 504, "y": 311.2, "w": 84, "h": 28.8}, {"id": "p4", "type": "box", "x": 504, "y": 268.1, "w": 84, "h": 43.1, "tone": "red", "fill": "hachure"}, {"id": "g4", "type": "text", "x": 515.1, "y": 325.6, "label": "10,000", "size": 18}, {"id": "m4", "type": "text", "x": 508.8, "y": 390, "label": "−15,000", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "marginal −15,000", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 250, "y": 28, "label": "total +65,000", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 420, "y": 28, "label": "average +13,000", "size": 19}], "note": "The 1am hour brings ₩10,000: **−₩15,000**. The total drops to ₩65,000. The average is still ==+₩13,000==, so judging by the average you'd keep going.", "guess": {"ask": "When should the shop close for the most total?", "choices": ["11 pm", "midnight", "2 am"], "answer": ["midnight"]}}, {"title": "summary", "remove": ["st1"], "add": [{"id": "closeL", "type": "line", "x": 390, "y": 70, "x2": 390, "y2": 344, "tone": "blue"}, {"id": "closeT", "type": "text", "x": 400, "y": 82, "label": "close here", "tone": "blue", "size": 19}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "close at midnight: total +85,000", "size": 19, "tone": "blue"}, {"id": "st2", "type": "text", "x": 24, "y": 56, "label": "average through 1am +13,000", "size": 19}], "note": "The total peaks right before marginal profit turns negative: ==closing at midnight== (₩85,000). Decide by **the next hour**, not by the average."}]}
```
:::

Each bar is that hour's extra sales, and the horizontal line is the hourly cost of ₩25,000. The blue part above the line is marginal profit earned; the red part where a bar falls short of the line is marginal profit lost.

Let's check it in code.

```python
extra = [("9pm", 80000), ("10pm", 50000), ("11pm", 30000), ("12am", 20000), ("1am", 10000)]
cost_per_hour = 25000      # part-timer's wage + power and gas
total = 0
for i, (hour, gain) in enumerate(extra, 1):
    marginal = gain - cost_per_hour
    total += marginal
    print(f"{hour} hour: marginal revenue {gain:,} marginal cost {cost_per_hour:,} marginal profit {marginal:+,} total {total:+,} average {total // i:+,}")
```

Output

```text
9pm hour: marginal revenue 80,000 marginal cost 25,000 marginal profit +55,000 total +55,000 average +55,000
10pm hour: marginal revenue 50,000 marginal cost 25,000 marginal profit +25,000 total +80,000 average +40,000
11pm hour: marginal revenue 30,000 marginal cost 25,000 marginal profit +5,000 total +85,000 average +28,333
12am hour: marginal revenue 20,000 marginal cost 25,000 marginal profit -5,000 total +80,000 average +20,000
1am hour: marginal revenue 10,000 marginal cost 25,000 marginal profit -15,000 total +65,000 average +13,000
```

1. The 9pm, 10pm and 11pm hours have positive marginal profit, so each one adds to the total, which reaches **₩85,000**.
2. The 12am hour has a marginal profit of −₩5,000. Open it and the total **drops** to ₩80,000.
3. So **closing at midnight** gives the largest total.
4. Judging by the average, even staying open until 2 am looks fine at +₩13,000 an hour. The big early profits hide the later losses.

Rent is gone whatever time you close, so it isn't in the table. That's exactly why sunk costs stay out.

## Why it works

1. The total profit is the marginal profits added up one by one.
2. While the numbers you add are positive, the total grows; from the moment they turn negative, it shrinks.
3. So the total peaks where marginal profit flips from positive to negative, that is, near **marginal revenue = marginal cost**.
4. This is clean when marginal profit keeps shrinking (diminishing returns). If it dips and then rises a lot, you mustn't stop at the first negative.

The water–diamond paradox is solved by the same rule. Water is essential but already plentiful, so one more glass adds little satisfaction (low marginal utility). Diamonds are rare, so one more adds a lot. Prices are set at the margin, not by total usefulness.

## What this assumes

::: assume
We assumed the extra sales for each hour are known in advance. In reality they're estimates. The table also leaves out customers remembering the shop as "the place open late" and coming back on other days.
:::

- **The sunk cost fallacy is real.** In Arkes and Blumer's experiment (1985), people who paid full price for theater season tickets went to more plays than those who got a discount. The future enjoyment was the same; the money already paid changed the decision.
- **There's another explanation.** Following sunk costs isn't always irrational. If a reputation for "finishing what you start" helps future deals, the value of that reputation belongs in the marginal profit.

## Where it breaks

- **Decisions you can't split**: a factory or a house can't be half done, so "one more" is a big lump and the line between marginal and average blurs. Compare total profits directly instead.
- **Marginal profit rises again**: if a nearby bar's customers pour in at 1 am, closing because of the negative 12am hour loses money. Check the shape first.
- **Not covering fixed costs at all**: an hour may be profitable, but if day after day the shop can't cover rent, the decision moves to a bigger unit: "should the shop stay in business?" Then next month's rent is a future cost that isn't sunk yet.

## Compared with

:::: compare
::: col
**Judging by the average**

- Total so far ÷ number of hours
- Even open until 2 am: +₩13,000
- Big early profits hide later losses
:::
::: col
**Judging at the margin**

- Looks only at the next unit's gain or loss
- The 12am hour: −₩5,000 → close
- Finds the peak total directly
:::
::::

Gradient descent in machine learning works the same way. If a small change to a parameter lowers the loss, move that way; when the slope is zero, stop. It's the same rule as stopping at zero marginal profit.

## Check yourself

::: check
The average profit is +₩13,000. Why not stay open until 2 am?

The last two hours have marginal profits of −₩5,000 and −₩15,000, so opening them shrinks the total from ₩85,000 to ₩65,000. The average is positive only thanks to the earlier profits.
:::

::: check
Wages rise and an hour now costs ₩35,000. When should the shop close? Work it out without looking.

Marginal profits become +₩45,000, +₩15,000, −₩5,000, so close before the 11pm hour, at 11 pm.
:::

::: check
Explain, using the words "sunk cost", why rent isn't in the table.

Rent is already paid whatever time you close, so no choice changes it. A cost that doesn't change with the choice can't separate the choices, so it stays out.
:::
