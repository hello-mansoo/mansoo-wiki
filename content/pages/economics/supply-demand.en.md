---
{
  "title": "Supply and demand",
  "summary": "When the amount people want to buy and the amount on offer don't match, the price moves until they do."
}
---
## Why bother?

A bowl of tteokbokki (spicy rice cakes) at the corner shop costs ₩6,000. Who decided that?

Not the government, and not really the owner either. Charge more and customers drift away; charge less and the line gets long and the pot is empty by noon. Snack prices, apartment rents and exchange rates all get set this way every day, "by themselves". Setting every price by hand would mean knowing the tastes of millions of people and the costs of every shop, which nobody can.

The supply and demand model explains this with one rule: **when the amount people want to buy and the amount on offer differ, the gap moves the price, and when the gap reaches zero the price stops.** You need this rule before you can really read headlines like "prices jumped on strong demand" or "a supply shortage pushed prices up".

## Names first

- **Quantity demanded**: how much people want to buy at a given price.
- **Demand curve**: the line through the quantity demanded at each price. Usually a higher price means less demanded, so it slopes down to the right. That's the law of demand.
- **Quantity supplied**: how much sellers want to sell at a given price.
- **Supply curve**: the line through the quantity supplied at each price. Usually it slopes up to the right.
- **Equilibrium**: the point where quantity demanded equals quantity supplied. The price there is the equilibrium price; the amount is the equilibrium quantity.
- **Excess demand**: quantity demanded minus quantity supplied is above zero, so there isn't enough. Also called a shortage. Below zero is excess supply, or a surplus.
- **Movement along a curve vs. a shift**: a price change slides you along the same curve; a change in income, taste or costs moves the whole curve. This distinction matters more than anything else on this page.
- **Ceteris paribus** ("other things equal"): the model's promise to change one cause and hold everything else still.

Below, P stands for price and Q for quantity.

Think of a **tug of war**. Buyers pull toward "cheaper", sellers toward "dearer", and the rope stops where the two pulls balance. Where it stops is the equilibrium.

## Where we start

A neighborhood tteokbokki market. Prices are in thousands of won; quantities are bowls per day.

- Demand: **quantity demanded = 120 − 10 × price**. Each ₩1,000 more, people buy 10 bowls fewer.
- Supply: **quantity supplied = 20 × price − 60**. Each ₩1,000 more, shops offer 20 bowls more.

| Price (₩1,000) | 5 | 6 | 7 | 8 |
|---|---|---|---|---|
| Quantity demanded | 70 | **60** | 50 | 40 |
| Quantity supplied | 40 | **60** | 80 | 100 |

At price 6 (₩6,000) both are 60 bowls. That's the first equilibrium. Now two events hit this market, one after the other.

## Step by step

One rule: **if the shortage (quantity demanded − quantity supplied) is above zero the price goes up; below zero, it goes down. Here we say it moves ₩1,000 for every 60 bowls of shortage.** The adjustment speed of 60 is a number picked for the explanation.

::: sketch
```json
{"caption": "A tteokbokki market: demand rises, the price finds the new equilibrium step by step, then supply falls", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "first equilibrium", "add": [{"id": "ax", "type": "arrow", "x": 74, "y": 340, "x2": 616, "y2": 340}, {"id": "ay", "type": "arrow", "x": 74, "y": 340, "x2": 74, "y2": 78}, {"id": "yl", "type": "text", "x": 24, "y": 56, "label": "price (₩1,000)", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 470, "y": 386, "label": "bowls/day", "tone": "mute", "size": 18}, {"id": "tp5", "type": "text", "x": 40, "y": 315.2, "label": "5", "tone": "mute", "size": 18}, {"id": "tp6", "type": "text", "x": 40, "y": 265.6, "label": "6", "tone": "mute", "size": 18}, {"id": "tp7", "type": "text", "x": 40, "y": 216, "label": "7", "tone": "mute", "size": 18}, {"id": "tp8", "type": "text", "x": 40, "y": 166.4, "label": "8", "tone": "mute", "size": 18}, {"id": "tp9", "type": "text", "x": 40, "y": 116.8, "label": "9", "tone": "mute", "size": 18}, {"id": "tq40", "type": "text", "x": 129.8, "y": 360, "label": "40", "tone": "mute", "size": 18}, {"id": "tq60", "type": "text", "x": 261.2, "y": 360, "label": "60", "tone": "mute", "size": 18}, {"id": "tq80", "type": "text", "x": 392.8, "y": 360, "label": "80", "tone": "mute", "size": 18}, {"id": "tq100", "type": "text", "x": 519.2, "y": 360, "label": "100", "tone": "mute", "size": 18}, {"id": "D", "type": "line", "x": 369.9, "y": 340, "x2": 74, "y2": 116.8}, {"id": "S", "type": "line", "x": 74, "y": 340, "x2": 600, "y2": 141.6}, {"id": "lD", "type": "text", "x": 90, "y": 102.8, "label": "demand D", "size": 18}, {"id": "lS", "type": "text", "x": 508, "y": 125.6, "label": "supply S", "size": 18}, {"id": "E0", "type": "circle", "x": 271.2, "y": 265.6, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "E0v", "type": "line", "x": 271.2, "y": 273.6, "x2": 271.2, "y2": 339, "tone": "mute"}, {"id": "E0h", "type": "line", "x": 75, "y": 265.6, "x2": 263.2, "y2": 265.6, "tone": "mute"}, {"id": "st0", "type": "text", "x": 24, "y": 26, "label": "price 6", "size": 19}, {"id": "st1", "type": "text", "x": 170, "y": 26, "label": "wanted 60", "size": 19}, {"id": "st2", "type": "text", "x": 330, "y": 26, "label": "offered 60", "size": 19}, {"id": "st3", "type": "text", "x": 486, "y": 26, "label": "short 0", "size": 19}], "note": "The demand curve (**D**) and the supply curve (**S**) cross at ==₩6,000 and 60 bowls==. That is the first equilibrium. Buyers want exactly what sellers offer, so the price has no reason to move.", "guess": {"ask": "A festival: 30 more bowls wanted at every price. The demand curve moves…", "choices": ["right", "left", "nowhere"], "answer": ["right"]}}, {"title": "event 1: festival, demand +30", "add": [{"id": "D", "type": "line", "x": 369.9, "y": 340, "x2": 74, "y2": 116.8, "tone": "mute"}, {"id": "lD", "type": "text", "x": 90, "y": 102.8, "label": "demand D", "tone": "mute", "size": 18}, {"id": "E0", "type": "circle", "x": 271.2, "y": 265.6, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "D2", "type": "line", "x": 567.1, "y": 340, "x2": 238.4, "y2": 92, "tone": "blue"}, {"id": "lD2", "type": "text", "x": 262.4, "y": 96, "label": "demand D′", "tone": "blue", "size": 18}, {"id": "gap", "type": "line", "x": 271.2, "y": 265.6, "x2": 468.5, "y2": 265.6, "label": "short 30", "tone": "red", "size": 18}, {"id": "st1", "type": "text", "x": 170, "y": 26, "label": "wanted 90", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 486, "y": 26, "label": "short 30", "tone": "red", "size": 19}], "note": "A festival makes people want 30 more bowls at every price. The whole demand curve moves **30 to the right** (D′). The price is still ₩6,000, so 90 are wanted, 60 offered: ==30 bowls short==.", "guess": {"ask": "30 bowls short. Next price? (₩1,000 per 60 short)", "choices": ["₩5,500", "₩6,500", "₩7,000"], "answer": ["₩6,500"]}}, {"title": "price to 6.5", "add": [{"id": "gap", "type": "line", "x": 337, "y": 240.8, "x2": 435.6, "y2": 240.8, "tone": "red", "size": 18}, {"id": "gapt", "type": "text", "x": 451.6, "y": 242.8, "label": "short 15", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 26, "label": "price 6.5", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 170, "y": 26, "label": "wanted 85", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 330, "y": 26, "label": "offered 70", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 486, "y": 26, "label": "short 15", "tone": "red", "size": 19}], "note": "Our rule: every 60 bowls short raises the price by ₩1,000. 30 short means **₩500** up, to ₩6,500. Buyers now want 85, sellers offer 70, and the shortage shrinks to ==15==.", "guess": {"ask": "Keep applying the rule. Where does the price stop?", "choices": ["₩7,000", "₩8,000", "it never stops"], "answer": ["₩7,000"]}}, {"title": "shortage halves", "remove": ["gapt"], "add": [{"id": "gap", "type": "line", "x": 369.9, "y": 228.4, "x2": 419.2, "y2": 228.4, "tone": "red", "size": 18}, {"id": "gap2", "type": "line", "x": 386.3, "y": 222.2, "x2": 411, "y2": 222.2, "tone": "red", "size": 18}, {"id": "gapn", "type": "text", "x": 445.2, "y": 244.4, "label": "7.5 → 3.75 → …", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 26, "label": "price 6.875", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 170, "y": 26, "label": "wanted 81.25", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 330, "y": 26, "label": "offered 77.5", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 486, "y": 26, "label": "short 3.75", "tone": "red", "size": 19}], "note": "Repeat the rule: at 6.75 the shortage is **7.5**, at 6.875 it is **3.75**. It halves every round, so the price creeps toward one point in smaller and smaller steps."}, {"title": "new equilibrium 7", "remove": ["gap", "gap2", "gapn"], "add": [{"id": "E1", "type": "circle", "x": 402.8, "y": 216, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "E1v", "type": "line", "x": 402.8, "y": 224, "x2": 402.8, "y2": 339, "tone": "mute"}, {"id": "E1h", "type": "line", "x": 75, "y": 216, "x2": 394.8, "y2": 216, "tone": "mute"}, {"id": "st0", "type": "text", "x": 24, "y": 26, "label": "price 7", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 170, "y": 26, "label": "wanted 80", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 330, "y": 26, "label": "offered 80", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 486, "y": 26, "label": "short 0", "tone": "red", "size": 19}], "note": "The shortage hits zero at **₩7,000 and 80 bowls**. Solving 150 − 10P = 20P − 60 gives P = 7 too. More demand pushed ==both price and quantity up==."}, {"title": "event 2: costs, supply −30", "add": [{"id": "E1", "type": "circle", "x": 402.8, "y": 216, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "S", "type": "line", "x": 74, "y": 340, "x2": 600, "y2": 141.6, "tone": "mute"}, {"id": "lS", "type": "text", "x": 508, "y": 125.6, "label": "supply S", "tone": "mute", "size": 18}, {"id": "S2", "type": "line", "x": 74, "y": 265.6, "x2": 534.2, "y2": 92, "tone": "blue"}, {"id": "lS2", "type": "text", "x": 434.2, "y": 96, "label": "supply S′", "tone": "blue", "size": 18}, {"id": "gap", "type": "line", "x": 205.5, "y": 216, "x2": 402.8, "y2": 216, "label": "short 30", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 26, "label": "price 7", "size": 19}, {"id": "st1", "type": "text", "x": 170, "y": 26, "label": "wanted 80", "size": 19}, {"id": "st2", "type": "text", "x": 330, "y": 26, "label": "offered 50", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 486, "y": 26, "label": "short 30", "tone": "red", "size": 19}], "note": "Now ingredient costs rise, so shops offer 30 fewer bowls at every price. The supply curve moves **30 to the left** (S′). At ₩7,000, 80 are wanted but only 50 offered: ==30 short== again.", "guess": {"ask": "At the new equilibrium, is quantity above or below 80?", "choices": ["above", "below", "equal"], "answer": ["below"]}}, {"title": "new equilibrium 8", "remove": ["gap"], "add": [{"id": "E2", "type": "circle", "x": 337, "y": 166.4, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "E2v", "type": "line", "x": 337, "y": 174.4, "x2": 337, "y2": 339, "tone": "mute"}, {"id": "E2h", "type": "line", "x": 75, "y": 166.4, "x2": 329, "y2": 166.4, "tone": "mute"}, {"id": "st0", "type": "text", "x": 24, "y": 26, "label": "price 8", "tone": "red", "size": 19}, {"id": "st1", "type": "text", "x": 170, "y": 26, "label": "wanted 70", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 330, "y": 26, "label": "offered 70", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 486, "y": 26, "label": "short 0", "tone": "red", "size": 19}], "note": "The same rule lifts the price until it stops at **₩8,000 and 70 bowls**. Solving 150 − 10P = 20P − 90 gives P = 8. This time the price rose but ==quantity fell from 80 to 70==."}, {"title": "summary", "remove": ["st1", "st3"], "add": [{"id": "m1", "type": "arrow", "x": 281.2, "y": 261.6, "x2": 392.8, "y2": 220, "tone": "red"}, {"id": "m2", "type": "arrow", "x": 398.8, "y": 206, "x2": 341, "y2": 176.4, "tone": "red"}, {"id": "st0", "type": "text", "x": 24, "y": 26, "label": "demand↑: price↑ qty↑", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 330, "y": 26, "label": "supply↓: price↑ qty↓", "tone": "red", "size": 19}], "note": "Both events raised the price. Quantity tells them apart: **more demand moves price and quantity the same way**, **less supply moves them opposite ways**. Read price and volume together in the news and you can guess which side moved."}]}
```
:::

Black lines are the starting curves, blue ones are curves after a shift, and gray marks curves and equilibria we've left behind. The red horizontal line is how much is missing at that price; the top row shows that moment's price, quantity wanted, quantity offered and shortage.

Now the same process in code. The first part applies the adjustment rule four times; the second part finds the price with zero shortage directly, by binary search.

```python
def demand(p, shift=0):    # bowls people want at price p (thousand won)
    return 120 - 10 * p + shift

def supply(p, shift=0):    # bowls shops offer at price p
    return 20 * p - 60 + shift

p = 6.0                                      # event 1: festival, demand +30
for rnd in range(4):
    gap = demand(p, 30) - supply(p)          # shortage (excess demand)
    print(f"round {rnd}: price {p:.4f} demand {demand(p, 30):.2f} supply {supply(p):.2f} short {gap:.2f}")
    p += gap / 60                            # +1 (thousand won) per 60 bowls short

def equilibrium(d_shift, s_shift):           # binary search for the price where the shortage is 0
    lo, hi = 0.0, 20.0
    for _ in range(50):
        mid = (lo + hi) / 2
        if demand(mid, d_shift) - supply(mid, s_shift) > 0:
            lo = mid
        else:
            hi = mid
    return round(lo, 4), round(demand(lo, d_shift), 2)

print("equilibrium after demand +30:", equilibrium(30, 0))
print("after supply -30 as well:", equilibrium(30, -30))
```

Output

```text
round 0: price 6.0000 demand 90.00 supply 60.00 short 30.00
round 1: price 6.5000 demand 85.00 supply 70.00 short 15.00
round 2: price 6.7500 demand 82.50 supply 75.00 short 7.50
round 3: price 6.8750 demand 81.25 supply 77.50 short 3.75
equilibrium after demand +30: (7.0, 80.0)
after supply -30 as well: (8.0, 70.0)
```

## Why it works

1. **Why demand slopes down**: when the price rises, what else you could buy with that money (the opportunity cost) grows. So some people buy less, or switch to gimbap.
2. **Why supply slopes up**: selling more means hiring help and buying ingredients at higher cost. Only a higher price lets more shops cover that cost.
3. **Why a shortage raises the price**: customers who missed out offer more, and shops see the line and know they'll still sell out at a higher price. With a surplus it's the reverse: prices must fall to sell.
4. **Where it stops**: at zero shortage both pressures vanish. So the equilibrium is not a price anyone set; it's "the state with no reason to move".
5. **Which way things move**: a demand shift moves price and quantity the same way; a supply shift moves them opposite ways. The last frame of the picture shows this.

::: why
Equilibrium is the end point of an adjustment process before it's the answer to an equation. If the adjustment is blocked (price controls, a cartel), the equation still has an answer but the market never gets there.
:::

## What this assumes

::: assume
The model assumes: so many buyers and sellers that nobody sets the price alone (price takers); identical goods; prices visible to everyone; prices free to change; and other things equal. The straight-line formulas and the adjustment speed of 60 are illustration numbers.
:::

**Does real data agree?**

- **In experiments, yes.** Vernon Smith (1962) privately gave students a number each, "I'll buy up to this price" or "I'll sell at this price or more", and let them trade. There weren't many traders and nobody knew the full curves, yet within a few rounds trade prices gathered near the theoretical equilibrium.
- **With real-world data, drawing the curves is hard.** Real prices and quantities come from both curves moving. Fit a line through the points and you can't tell whether it's a demand curve or a supply curve. This is the identification problem. You have to find events that move just one side, like weather, to estimate a curve.

**Other explanations**

- **Fairness**: in a survey by Kahneman, Knetsch and Thaler (1986), many people called it unfair for a store to raise the price of snow shovels after a snowstorm. That's why popular concert tickets often aren't priced up to clear the shortage, and get rationed by queues or lotteries instead.
- **Market power**: with one seller (a monopoly) or just a few, the price is set where profit is highest, not by the shortage. The idea of a "supply curve" doesn't even fit then.

## Where it breaks

- **Price ceiling**: in the picture's final state, suppose the government says "no more than ₩7,000". At price 7, 80 bowls are wanted and 50 offered, so 30 stay missing. Queues, black markets and smaller portions ration the shortage instead.
- **Price floor**: a minimum price above equilibrium leaves a surplus. Minimum wage debates don't end with this model, because the "other explanations" above matter in real labor markets.
- **Both curves move at once**: when demand and supply change together, the price direction may be clear while the quantity direction depends on sizes. In our example quantity went 60 → 80 → 70, up and then down.
- **Expectations shift demand**: "house prices will keep rising" can raise demand even as prices rise. A move along the curve (from price) mixes with a shift of the curve (from expectations).
- **Too strong an adjustment**: the adjustment rule is an assumption too. Move the price a lot for a small shortage and it overshoots the equilibrium, swinging back and forth, or flies off entirely.

```python
def gap(p):                       # shortage after the festival: (150 - 10p) - (20p - 60)
    return 210 - 30 * p

for speed in (60, 20, 15, 10):    # how many bowls short move the price by 1 (thousand won)
    p, path = 6.0, []
    for _ in range(5):
        path.append(round(p, 3))
        p += gap(p) / speed
    print(f"1 per {speed:>2} bowls:", path)
```

Output

```text
1 per 60 bowls: [6.0, 6.5, 6.75, 6.875, 6.938]
1 per 20 bowls: [6.0, 7.5, 6.75, 7.125, 6.938]
1 per 15 bowls: [6.0, 8.0, 6.0, 8.0, 6.0]
1 per 10 bowls: [6.0, 9.0, 3.0, 15.0, -9.0]
```

At 60 the price approaches from one side; at 20 it overshoots 7 and comes back. At 15 it swings between 6 and 8 forever, and at 10 it shoots to −₩9,000. Why? Each ₩1,000 rise cuts the shortage by 30 bowls (10 fewer wanted + 20 more offered). So each move removes "30 ÷ speed" of the shortage. Above 1 it overshoots; above 2 each overshoot lands further away.

## Compared with

:::: compare
::: col
**Supply and demand curves (the model)**

Prices move smoothly and continuously. You draw whole curves and find where they cross, assuming everyone's wants are known.
:::
::: col
**An order book (a real exchange)**

Prices come in tick steps. The resting orders at each price form a staircase-shaped curve, and trades happen where buy and sell orders overlap, with each side seeing only the orders.
:::
::::

As an algorithm, finding the equilibrium is binary search. The shortage only falls as the price rises, so you try the middle price, keep the upper half if there's a shortage and the lower half if there's a surplus. A real market reaches the same point by a slower adjustment, the shortage halving each round.

## Check yourself

::: check
More demand and less supply both raised the price. How can quantity tell the two events apart?

More demand raises quantity (60 → 80); less supply lowers it (80 → 70). If price and quantity move the same way, it's probably a demand event; opposite ways, probably supply.
:::

::: check
After the last equilibrium (₩8,000, 70 bowls), a ₩7,000 price ceiling arrives. What happens? Use numbers.

At price 7, demand is 150 − 70 = 80 and supply is 20 × 7 − 90 = 50, so 30 bowls are missing. The price can't rise, so the shortage stays and gets split by queues or black markets.
:::

::: check
Without looking, find the first equilibrium again. Quantity demanded = 120 − 10P, quantity supplied = 20P − 60.

120 − 10P = 20P − 60 gives 30P = 180, so P = 6 (thousand won), and the quantity is 120 − 60 = 60 bowls.
:::

::: check
"Higher prices mean people buy less", yet sometimes more people want houses the more house prices rise. Is the model wrong?

That change doesn't come from the price alone. The expectation "it'll go higher" shifted the demand curve itself to the right. It's a case where "other things equal" broke.
:::
