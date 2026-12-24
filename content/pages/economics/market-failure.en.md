---
{
  "title": "Market failure and externalities",
  "summary": "When a cost spills onto people outside the deal, the market equilibrium ends up too large for society as a whole."
}
---
## Why bother?

A riverside factory dumps waste water into the river. Who pays for the damage? Not the factory, and not the customers who bought its goods, but residents who were never part of the deal.

The supply-and-demand equilibrium is good for society as a whole only if buyers and sellers bear every cost and benefit. If the waste-water damage never shows up in the factory's books, the factory makes too much. Knowing when markets can't find the right amount on their own is how you understand why taxes, regulations and emission permits exist.

## Names first

- **Market failure**: when the market equilibrium doesn't make society's net benefit as large as it could be.
- **Externality**: a cost (negative externality) or benefit (positive externality) that passes to people outside the deal without payment.
- **Private marginal cost**: what a producer itself pays to make one more unit.
- **Social marginal cost**: the private marginal cost plus the marginal damage others bear.
- **Deadweight loss**: the net benefit to society lost because the quantity is wrong.
- **Pigouvian tax**: a tax equal to the external cost. A. C. Pigou proposed it.
- **Coase theorem**: the claim that if rights are clear and bargaining costs nothing, the parties will bargain their way to the same efficient quantity.

Besides externalities, **public goods**, **information asymmetry** and **market power** are the classic causes of market failure.

Picture a restaurant where you only get half the bill. If the next table paid the other half of your meal, anyone would order more than usual.

## Step by step

Here's the market for the riverside factory. The numbers are chosen for illustration (units left out).

- What buyers will pay for the q-th unit: **100 − q** (q is output)
- The factory's private marginal cost: **20 + q**
- Damage to residents per unit: **20** → the social marginal cost is **40 + q**

| Output | Buyers will pay | Private marginal cost | Social marginal cost | Factory decides | Society would decide |
|---|---|---|---|---|---|
| 20 | 80 | 40 | 60 | make it | make it |
| 30 | 70 | 50 | **70** | make it | **stop here** |
| 35 | 65 | 55 | 75 | make it | a loss |
| 40 | 60 | **60** | 80 | **stop here** | a loss |

::: sketch
```json
{"caption": "A riverside factory: leave out the damage and it makes 40; count it and 30 is right", "kind": "frames", "width": 640, "height": 450, "frames": [{"title": "market equilibrium", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 380, "x2": 606, "y2": 380}, {"id": "ay", "type": "arrow", "x": 70, "y": 380, "x2": 70, "y2": 80}, {"id": "yl", "type": "text", "x": 24, "y": 66, "label": "value", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 530.6, "y": 426, "label": "output", "tone": "mute", "size": 18}, {"id": "tp20", "type": "text", "x": 34, "y": 323.2, "label": "20", "tone": "mute", "size": 18}, {"id": "tp40", "type": "text", "x": 34, "y": 266.4, "label": "40", "tone": "mute", "size": 18}, {"id": "tp60", "type": "text", "x": 34, "y": 209.6, "label": "60", "tone": "mute", "size": 18}, {"id": "tp80", "type": "text", "x": 34, "y": 152.8, "label": "80", "tone": "mute", "size": 18}, {"id": "tq10", "type": "text", "x": 146.7, "y": 400, "label": "10", "tone": "mute", "size": 18}, {"id": "tq20", "type": "text", "x": 233.3, "y": 400, "label": "20", "tone": "mute", "size": 18}, {"id": "tq30", "type": "text", "x": 320, "y": 400, "label": "30", "tone": "mute", "size": 18}, {"id": "tq40", "type": "text", "x": 406.7, "y": 400, "label": "40", "tone": "mute", "size": 18}, {"id": "tq50", "type": "text", "x": 493.3, "y": 400, "label": "50", "tone": "mute", "size": 18}, {"id": "D", "type": "line", "x": 70, "y": 96, "x2": 590, "y2": 266.4}, {"id": "P", "type": "line", "x": 70, "y": 323.2, "x2": 590, "y2": 152.8}, {"id": "lD", "type": "text", "x": 450.5, "y": 292.4, "label": "value to buyers", "size": 18}, {"id": "lP", "type": "text", "x": 82, "y": 343.2, "label": "factory's cost", "size": 18}, {"id": "M", "type": "circle", "x": 416.7, "y": 209.6, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "Mv", "type": "line", "x": 416.7, "y": 217.6, "x2": 416.7, "y2": 379, "tone": "mute"}, {"id": "Mh", "type": "line", "x": 71, "y": 209.6, "x2": 408.7, "y2": 209.6, "tone": "mute"}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "market: 40 · price 60", "tone": "blue", "size": 19}], "note": "The factory sees only its own cost (**20 + q**) and what buyers will pay (**100 − q**). It makes units up to where the lines meet: ==40 units at a price of 60==.", "guess": {"ask": "Add the damage. The social cost line sits…", "choices": ["20 above", "20 below", "on top"], "answer": ["20 above"]}}, {"title": "damage of 20", "add": [{"id": "S", "type": "line", "x": 70, "y": 266.4, "x2": 590, "y2": 96, "tone": "red"}, {"id": "lS", "type": "text", "x": 386.3, "y": 82, "label": "social cost (+damage)", "tone": "red", "size": 18}, {"id": "gap", "type": "arrow", "x": 520.7, "y": 177.5, "x2": 520.7, "y2": 116.7, "tone": "red"}, {"id": "gapt", "type": "text", "x": 530.7, "y": 147.1, "label": "+20", "tone": "red", "size": 18}, {"id": "st1", "type": "text", "x": 262, "y": 28, "label": "damage 20 per unit", "tone": "red", "size": 19}], "note": "Each unit causes **20** of damage to residents. The cost to society as a whole is the red line (40 + q), 20 above the factory's cost.", "guess": {"ask": "Counting the damage, how many units are best?", "choices": ["30", "40", "50"], "answer": ["30"]}}, {"title": "best for society", "remove": ["gap", "gapt"], "add": [{"id": "M", "type": "circle", "x": 416.7, "y": 209.6, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "O", "type": "circle", "x": 330, "y": 181.2, "r": 7, "tone": "red", "fill": "solid"}, {"id": "Ov", "type": "line", "x": 330, "y": 189.2, "x2": 330, "y2": 379, "tone": "mute"}, {"id": "Oh", "type": "line", "x": 71, "y": 181.2, "x2": 322, "y2": 181.2, "tone": "mute"}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "market: 40", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 262, "y": 28, "label": "best for all: 30 · price 70", "tone": "red", "size": 19}], "note": "For society as a whole, output should stop where value meets social cost: ==30 units at a price of 70==. The factory was making 10 too many."}, {"title": "lost net benefit", "add": [{"id": "w32", "type": "line", "x": 347.3, "y": 185.9, "x2": 347.3, "y2": 176.5, "tone": "red"}, {"id": "w34", "type": "line", "x": 364.7, "y": 191.6, "x2": 364.7, "y2": 170.8, "tone": "red"}, {"id": "w36", "type": "line", "x": 382, "y": 197.2, "x2": 382, "y2": 165.2, "tone": "red"}, {"id": "w38", "type": "line", "x": 399.3, "y": 202.9, "x2": 399.3, "y2": 159.5, "tone": "red"}, {"id": "w40", "type": "line", "x": 417.7, "y": 201.6, "x2": 417.7, "y2": 153.8, "tone": "red"}, {"id": "st1", "type": "text", "x": 262, "y": 28, "label": "best for all: 30", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 480, "y": 28, "label": "lost 100", "tone": "red", "size": 19}], "note": "From the 31st to the 40th unit, social cost is above value. Adding up those gaps gives the red triangle, a ==deadweight loss of 100== (base 10 × height 20 ÷ 2).", "guess": {"ask": "With a tax of 20 per unit, the factory makes…", "choices": ["30", "35", "40"], "answer": ["30"]}}, {"title": "a tax of 20", "remove": ["M", "Mv", "Mh", "w32", "w34", "w36", "w38", "w40", "st2"], "add": [{"id": "S", "type": "line", "x": 70, "y": 266.4, "x2": 590, "y2": 96, "tone": "blue"}, {"id": "lS", "type": "text", "x": 369, "y": 82, "label": "factory's cost + tax 20", "tone": "blue", "size": 18}, {"id": "rev", "type": "box", "x": 71, "y": 181.2, "w": 259, "h": 56.8, "tone": "blue", "fill": "hachure"}, {"id": "revt", "type": "text", "x": 78, "y": 195.4, "label": "tax revenue 600", "tone": "blue", "size": 18}, {"id": "O", "type": "circle", "x": 330, "y": 181.2, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "st0", "type": "text", "x": 24, "y": 28, "label": "Pigouvian tax 20", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 262, "y": 28, "label": "factory stops at 30", "tone": "red", "size": 19}], "note": "Charge the factory a tax of **20** per unit and its cost plus tax lands on the social cost line. The factory stops at ==30 units== by itself, and the tax raises 20 × 30 = 600."}]}
```
:::

The two black lines are the value to buyers and the cost the factory sees; the red line is the cost to society, damage included. The triangle filled with red vertical lines is the net benefit that disappears.

```python
def value(q): return 100 - q          # what buyers will pay for the q-th unit
def private_mc(q): return 20 + q      # the factory's marginal cost
EXT = 20                              # damage to residents per unit
q_market = next(q for q in range(101) if value(q) <= private_mc(q))
q_social = next(q for q in range(101) if value(q) <= private_mc(q) + EXT)
print("market:", q_market, "price", value(q_market))
print("social optimum:", q_social, "price", value(q_social))
print("deadweight loss:", (q_market - q_social) * EXT / 2)
```

Output

```text
market: 40 price 60
social optimum: 30 price 70
deadweight loss: 100.0
```

1. **The market result**: the factory looks only at its own cost, so it produces up to 100 − q = 20 + q: **40 units at a price of 60**.
2. **The social optimum**: with the damage included, 100 − q = 40 + q gives **30 units at a price of 70**.
3. **The loss**: for units 31 to 40, social cost exceeds what buyers value them at. Adding up those gaps, **100** disappears (the area of a triangle with base 10 and height 20).
4. **A Pigouvian tax of 20**: charge the factory 20 per unit and its cost becomes 40 + q, so it stops at **30 units** on its own. The tax raises 20 × 30 = 600.

## Why it works

1. Everyone decides on "one more" using only the costs they pay and the benefits they get.
2. The external cost isn't in the factory's calculation, so the marginal cost it sees is lower than the real one.
3. Working with a cost that's too low, it makes units whose real cost exceeds their value.
4. A Pigouvian tax puts the missing cost back into the price, so the factory stops at the social optimum by itself. Nobody has to tell it how many to make.

## What this assumes

::: assume
We assumed the damage is a constant 20 per unit and can be measured exactly. In reality measuring the damage is the hardest part, and a wrong tax rate produces a wrong quantity too.
:::

- **Emission trading has worked in practice.** The 1990 Clean Air Act Amendments in the United States created a market for power plants' sulfur dioxide allowances. Schmalensee and Stavins (2013, Journal of Economic Perspectives) concluded it cut emissions at lower cost than uniform rules would have.
- **Coase's objection**: Coase (1960) saw the damage not as caused "by the factory" alone but as a reciprocal problem that arises because the factory and the residents use the same river. Whoever holds the rights, if bargaining is cheap the parties can reach the efficient quantity themselves. But with thousands of victims, bargaining costs are high, so it rarely works in practice.
- **Government failure**: whoever sets the tax or rule also lacks information and faces pressure from interest groups. A market failure doesn't guarantee that government action will do better.

## Where it breaks

- **Positive externalities**: vaccines and basic research pass benefits to others, so markets make too little. Then subsidies do the work that taxes do here, by the same logic.
- **Information asymmetry**: in Akerlof's (1970) used-car market, only sellers know the quality, so good cars leave the market and trade shrinks. It's a different cause from externalities, so the cure differs too (warranties, certification).
- **Damage only past a threshold**: if damage isn't proportional to output, a cap on the total can fit better than a fixed per-unit tax.

## Compared with

:::: compare
::: col
**Pigouvian tax (by price)**

Sets a price per unit and lets factories choose the quantity. If the damage is measured wrong, the quantity misses.
:::
::: col
**Emission trading (by quantity)**

Sets the total amount of emissions and lets the rights be bought and sold. The market sets the price, and whoever can cut most cheaply cuts first.
:::
::::

## Check yourself

::: check
Making 40 units is rational for the factory. Why is it a loss for society?

The factory looks only at its own marginal cost (20 + q) and produces until it equals the price of 60. For units 31 to 40, adding the residents' damage of 20 makes the cost exceed what buyers value them at, so society as a whole loses.
:::

::: check
What if the Pigouvian tax were 10 instead of 20? Work out the quantity without looking.

100 − q = 20 + q + 10 gives q = 35. That's still more than the social optimum of 30.
:::

::: check
In one sentence, why does the Coase theorem rarely work in practice?

When victims are many and scattered, the cost of getting together to bargain is too high, which breaks the assumption that bargaining is free.
:::
