---
{
  "title": "Scarcity and opportunity cost",
  "summary": "Choosing one thing means giving up others. The value of the best thing you gave up is the real cost."
}
---
## Why bother?

Is a free seminar really free? The ticket costs nothing, but the money you'd have earned at a part-time job in those two hours is gone.

Time, money, land and hands are never as plentiful as we'd like. So whatever you do, there's something else you can't do. Leave that out and a "free" choice can turn out to be an expensive one. Every cost calculation in economics starts here.

## Names first

- **Scarcity**: having less of a resource than people want. Lionel Robbins defined economics as the study of the relationship between ends and scarce means that have alternative uses.
- **Trade-off**: getting more of one thing means getting less of another.
- **Opportunity cost**: the value of **the single best alternative** you gave up by making a choice.
- **Explicit cost**: money that actually leaves your pocket, such as tuition or ingredients.
- **Implicit cost**: income you give up without paying anything, such as the salary you could have earned in that time.
- **Production possibilities frontier (PPF)**: the edge of every combination you can make by using all your resources.

Think of a menu. If you can eat only one dish, the price of choosing jajangmyeon isn't the whole menu. It's the jjamppong you'd have picked next.

## Step by step

You have 4 free hours on Saturday. There are three things you could do, and you can pick only one.

| Option | What you gain |
|---|---|
| Convenience store job, 4 hours (₩12,000 an hour) | ₩48,000 |
| Tutoring 2 hours (₩30,000 an hour) + 2 hours of travel | ₩60,000 |
| Coding study (your own estimate of its future value) | ₩45,000 |

One rule. **The opportunity cost of a pick is the largest value among the options you didn't pick.** You don't add the others up. You could only have done one of them anyway.

::: sketch
```json
{"caption": "Where should four free Saturday hours go? Each pick costs the best option it gives up", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "three options", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "Saturday, 4 hours · pick just one", "size": 20}, {"id": "bjob", "type": "box", "x": 24, "y": 76, "w": 270, "h": 60, "label": "store job, 4 h", "size": 20}, {"id": "vjob", "type": "text", "x": 316, "y": 106, "label": "₩48,000", "size": 22}, {"id": "btutor", "type": "box", "x": 24, "y": 160, "w": 270, "h": 60, "label": "tutoring 2 h + travel", "size": 20}, {"id": "vtutor", "type": "text", "x": 316, "y": 190, "label": "₩60,000", "size": 22}, {"id": "bstudy", "type": "box", "x": 24, "y": 244, "w": 270, "h": 60, "label": "coding study (est.)", "size": 20}, {"id": "vstudy", "type": "text", "x": 316, "y": 274, "label": "₩45,000", "size": 22}, {"id": "foot", "type": "text", "x": 24, "y": 340, "label": "opportunity cost = the best option not picked", "tone": "mute", "size": 20}], "note": "Four free Saturday hours, three things to do, and only one can be picked. So the cost of a pick is ==the single best option given up==.", "guess": {"ask": "Pick the store job. Its opportunity cost?", "choices": ["₩45,000", "₩60,000", "₩105,000"], "answer": ["₩60,000"]}}, {"title": "pick the store job", "add": [{"id": "bjob", "type": "box", "x": 24, "y": 76, "w": 270, "h": 60, "label": "store job, 4 h", "tone": "blue", "fill": "solid", "size": 20}, {"id": "vjob", "type": "text", "x": 316, "y": 106, "label": "₩48,000", "tone": "blue", "size": 22}, {"id": "tjob", "type": "text", "x": 450, "y": 106, "label": "picked", "tone": "blue", "size": 19}, {"id": "btutor", "type": "box", "x": 24, "y": 160, "w": 270, "h": 60, "label": "tutoring 2 h + travel", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ttutor", "type": "text", "x": 450, "y": 190, "label": "best given up", "tone": "red", "size": 19}, {"id": "bstudy", "type": "box", "x": 24, "y": 244, "w": 270, "h": 60, "label": "coding study (est.)", "tone": "gray", "size": 20}, {"id": "vstudy", "type": "text", "x": 316, "y": 274, "label": "₩45,000", "tone": "gray", "size": 22}, {"id": "tstudy", "type": "text", "x": 450, "y": 274, "label": "given up", "tone": "gray", "size": 19}, {"id": "foot", "type": "text", "x": 24, "y": 340, "label": "gain ₩48,000 < cost ₩60,000 → a loss", "tone": "red", "size": 20}], "note": "Pick the store job (**₩48,000**) and you give up tutoring and study. The best of those is tutoring, so the opportunity cost is ==₩60,000==. That's more than you gain: a losing choice.", "guess": {"ask": "Pick tutoring. Its opportunity cost?", "choices": ["₩45,000", "₩48,000", "₩93,000"], "answer": ["₩48,000"]}}, {"title": "pick tutoring", "add": [{"id": "bjob", "type": "box", "x": 24, "y": 76, "w": 270, "h": 60, "label": "store job, 4 h", "tone": "red", "fill": "hachure", "size": 20}, {"id": "vjob", "type": "text", "x": 316, "y": 106, "label": "₩48,000", "size": 22}, {"id": "tjob", "type": "text", "x": 450, "y": 106, "label": "best given up", "tone": "red", "size": 19}, {"id": "btutor", "type": "box", "x": 24, "y": 160, "w": 270, "h": 60, "label": "tutoring 2 h + travel", "tone": "blue", "fill": "solid", "size": 20}, {"id": "vtutor", "type": "text", "x": 316, "y": 190, "label": "₩60,000", "tone": "blue", "size": 22}, {"id": "ttutor", "type": "text", "x": 450, "y": 190, "label": "picked", "tone": "blue", "size": 19}, {"id": "foot", "type": "text", "x": 24, "y": 340, "label": "gain ₩60,000 > cost ₩48,000 → worth it", "tone": "blue", "size": 20}], "note": "Pick tutoring (**₩60,000**) and the best option given up is the store job. You gain more than its ==₩48,000== cost, so it's worth it."}, {"title": "pick coding study", "add": [{"id": "bjob", "type": "box", "x": 24, "y": 76, "w": 270, "h": 60, "label": "store job, 4 h", "tone": "gray", "size": 20}, {"id": "vjob", "type": "text", "x": 316, "y": 106, "label": "₩48,000", "tone": "gray", "size": 22}, {"id": "tjob", "type": "text", "x": 450, "y": 106, "label": "given up", "tone": "gray", "size": 19}, {"id": "btutor", "type": "box", "x": 24, "y": 160, "w": 270, "h": 60, "label": "tutoring 2 h + travel", "tone": "red", "fill": "hachure", "size": 20}, {"id": "vtutor", "type": "text", "x": 316, "y": 190, "label": "₩60,000", "size": 22}, {"id": "ttutor", "type": "text", "x": 450, "y": 190, "label": "best given up", "tone": "red", "size": 19}, {"id": "bstudy", "type": "box", "x": 24, "y": 244, "w": 270, "h": 60, "label": "coding study (est.)", "tone": "blue", "fill": "solid", "size": 20}, {"id": "vstudy", "type": "text", "x": 316, "y": 274, "label": "₩45,000", "tone": "blue", "size": 22}, {"id": "tstudy", "type": "text", "x": 450, "y": 274, "label": "picked", "tone": "blue", "size": 19}, {"id": "foot", "type": "text", "x": 24, "y": 340, "label": "gain ₩45,000 < cost ₩60,000 → a loss", "tone": "red", "size": 20}], "note": "Pick coding study (**₩45,000**, your own estimate) and the best option given up is tutoring again: an opportunity cost of ==₩60,000==.", "guess": {"ask": "How many of the three options are worth it?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "summary", "add": [{"id": "tjob", "type": "text", "x": 450, "y": 106, "label": "cost ₩60,000", "tone": "gray", "size": 19}, {"id": "btutor", "type": "box", "x": 24, "y": 160, "w": 270, "h": 60, "label": "tutoring 2 h + travel", "tone": "blue", "fill": "solid", "size": 20}, {"id": "vtutor", "type": "text", "x": 316, "y": 190, "label": "₩60,000", "tone": "blue", "size": 22}, {"id": "ttutor", "type": "text", "x": 450, "y": 190, "label": "cost ₩48,000", "tone": "blue", "size": 19}, {"id": "bstudy", "type": "box", "x": 24, "y": 244, "w": 270, "h": 60, "label": "coding study (est.)", "tone": "gray", "size": 20}, {"id": "vstudy", "type": "text", "x": 316, "y": 274, "label": "₩45,000", "tone": "gray", "size": 22}, {"id": "tstudy", "type": "text", "x": 450, "y": 274, "label": "cost ₩60,000", "tone": "gray", "size": 19}, {"id": "foot", "type": "text", "x": 24, "y": 340, "label": "Only tutoring earns more than it costs", "tone": "blue", "size": 20}], "note": "After checking all three, only tutoring has ==gain > opportunity cost==. That's what a \"rational choice\" means here.", "guess": {"ask": "No tutoring slot. The store job's cost becomes…", "choices": ["₩0", "₩45,000", "₩60,000"], "answer": ["₩45,000"]}}, {"title": "the tutoring slot is gone", "add": [{"id": "bjob", "type": "box", "x": 24, "y": 76, "w": 270, "h": 60, "label": "store job, 4 h", "tone": "blue", "fill": "solid", "size": 20}, {"id": "vjob", "type": "text", "x": 316, "y": 106, "label": "₩48,000", "tone": "blue", "size": 22}, {"id": "tjob", "type": "text", "x": 450, "y": 106, "label": "picked", "tone": "blue", "size": 19}, {"id": "btutor", "type": "box", "x": 24, "y": 160, "w": 270, "h": 60, "label": "tutoring (no slot)", "tone": "gray", "size": 20}, {"id": "vtutor", "type": "text", "x": 316, "y": 190, "label": "—", "tone": "gray", "size": 22}, {"id": "ttutor", "type": "text", "x": 450, "y": 190, "label": "not available", "tone": "gray", "size": 19}, {"id": "bstudy", "type": "box", "x": 24, "y": 244, "w": 270, "h": 60, "label": "coding study (est.)", "tone": "red", "fill": "hachure", "size": 20}, {"id": "vstudy", "type": "text", "x": 316, "y": 274, "label": "₩45,000", "size": 22}, {"id": "tstudy", "type": "text", "x": 450, "y": 274, "label": "best given up", "tone": "red", "size": 19}, {"id": "foot", "type": "text", "x": 24, "y": 340, "label": "gain ₩48,000 > cost ₩45,000 → worth it", "tone": "blue", "size": 20}], "note": "Now the tutoring slot is gone. Pick the store job and the best option given up is coding study, so its cost drops to **₩45,000**. When the alternatives change, ==the same choice costs something different==."}]}
```
:::

Blue is the pick, red is the best option it gave up, and gray is an option given up that wasn't the best. The bottom line compares what you gain with the opportunity cost.

Here's the same calculation in code.

```python
options = {"store job": 48000, "tutoring": 60000, "coding study": 45000}

for pick, gain in options.items():
    others = {k: v for k, v in options.items() if k != pick}
    best = max(others, key=others.get)          # the best option given up
    cost = others[best]                         # its value is the opportunity cost
    verdict = "worth it" if gain > cost else "a loss"
    print(f"{pick}: gain {gain:,} / opportunity cost {cost:,} ({best}) -> {verdict}")
```

Output

```text
store job: gain 48,000 / opportunity cost 60,000 (tutoring) -> a loss
tutoring: gain 60,000 / opportunity cost 48,000 (store job) -> worth it
coding study: gain 45,000 / opportunity cost 60,000 (tutoring) -> a loss
```

The second example is a year of graduate school. Tuition of ₩10 million (explicit cost) plus the ₩30 million salary you don't earn (implicit cost) makes **an opportunity cost of ₩40 million**. Living costs of ₩12 million don't count. You'd spend that money even without graduate school, so it isn't something this choice made you give up.

The third example is a bakery's production possibilities frontier. One oven runs 8 hours, and each hour it bakes either 10 loaves of bread or 2 cakes.

| Hours spent on cakes | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Bread | 80 | 60 | 40 | 20 | 0 |
| Cakes | 0 | 4 | 8 | 12 | 16 |

Every 4 extra cakes cost 20 loaves of bread. So **the opportunity cost of one cake is 5 loaves**. With a single oven this ratio stays fixed. In real life you'd have to pull in resources that are less suited to the job, so the opportunity cost grows the more you make, and the frontier bows outward.

## Why it works

1. Resources are scarce, so the options exclude each other.
2. Once you pick one, only **one** of the rest is "what you could have done instead".
3. Losing the best of those is the real loss. So the cost is the value of the single best alternative.
4. Something that's the same whichever way you choose, like money already paid, can't separate the choices. So it comes out of the cost.

## What this assumes

::: assume
This calculation assumes three things: you know every alternative, you can measure them all in the same unit (won), and you can do only one at a time. When a value is an estimate, like the ₩45,000 for coding study, the conclusion is an estimate too.
:::

- **What do people actually do?** They often forget opportunity costs. In an experiment by Frederick and colleagues (2009), just rewording "don't buy it" as "keep the money for other purchases" reduced buying. Putting the forgone alternative in front of people changes their judgment.
- **There's another explanation.** People aren't always miscalculating; finding every alternative takes time and effort too. Searching has its own opportunity cost, so stopping at a good-enough choice can be rational.

## Where it breaks

- **No alternatives**: if there's truly only one thing you can do in those 4 hours, the opportunity cost is close to zero. That's why the time of someone without a job is "cheaper" than an office worker's.
- **Alternatives change**: as in the picture's last frame, if the tutoring slot disappears, the store job's opportunity cost falls from ₩60,000 to ₩45,000. The same choice costs different amounts depending on what's left.
- **Values you can't price**: rest, health and time with family are hard to turn into won. Force a number on them and the conclusion follows that number.
- **Confusing it with sunk cost**: the graduate school entrance fee you've already paid isn't a cost when you decide whether to keep going. You can't get it back, so it's the same either way.
- **Adding everything up**: counting the store job's opportunity cost as 60,000 + 45,000 assumes you could have tutored and studied at the same time.

## Compared with

:::: compare
::: col
**Accounting cost**

- Records only money actually spent
- A year of graduate school = ₩10 million
- Can be checked in the books
:::
::: col
**Opportunity cost**

- Also counts the best alternative given up
- A year of graduate school = ₩40 million
- The alternative's value may be an estimate
:::
::::

The knapsack problem in algorithms has the same shape. The weight limit is the scarcity, and the moment you pack one item you lose room for another. When the recurrence picks the larger of "with the item" and "without it", it's comparing the value of packing the item with its opportunity cost.

## Check yourself

::: check
If you pick tutoring, why is the opportunity cost ₩48,000 and not 48,000 + 45,000 = ₩93,000? Explain in your own words.

You can do only one thing in 4 hours, so what you could have done instead is either the store job or coding study, not both. The larger of the two (₩48,000) is what you actually lost.
:::

::: check
Why do living costs stay out of the graduate school opportunity cost?

You pay them whether or not you go. A cost that doesn't change with the choice isn't something the choice made you give up, so it stays out.
:::

::: check
Rebuild the bakery table without looking. How many loaves is one cake worth?

One hour makes 10 loaves or 2 cakes, so the 30 minutes spent baking one cake could have made 5 loaves. The opportunity cost is 5 loaves.
:::
