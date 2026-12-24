---
{
  "title": "Price elasticity",
  "summary": "Measure how many percent the quantity moves when the price moves 1%, then use it to read revenue and who really pays a tax."
}
---
## Why bother?

Raise the price of tteokbokki from ₩6,000 to ₩7,000. Does revenue go up or down?

Each bowl brings in more, but fewer bowls sell. Elasticity is the ruler that tells you which effect wins. The demand curve alone won't answer it. The same ruler tells you who really pays a tax, and why people don't cut their driving right away when fuel prices jump.

## Names first

- **Price elasticity of demand**: how many percent the quantity demanded changes when the price changes 1%. People buy less when prices rise, so it's usually negative, and we talk about its size (absolute value).
- **Elastic / inelastic**: a size above 1 is elastic, below 1 is inelastic, and exactly 1 is unit elastic.
- **Point elasticity**: elasticity measured at one point on the curve. It's "how much the quantity changes per 1 of price × price ÷ quantity".
- **Midpoint method**: measuring a percentage change by dividing by the average of the start and end values instead of the start value. Going up and going down then give the same answer.
- **Total revenue**: price × quantity sold, the seller's takings.
- **Tax incidence**: who actually bears a tax after prices adjust, not who is legally told to pay it.

Think of a rubber band. Pull with the same force (a 1% price change): if it stretches a lot, it's elastic; if it barely moves, it's inelastic.

## Step by step

We reuse the tteokbokki demand from "Supply and demand": **quantity demanded = 120 − 10 × price** (price in thousands of won). At today's price of 6, 60 bowls sell a day and revenue is 360 (thousand won).

Let's raise the price from 4 to 8, one step at a time. The area of the rectangle in the picture is revenue (price × quantity).

::: sketch
```json
{"caption": "Raise the tteokbokki price from ₩4,000 to ₩8,000. The rectangle's area is revenue", "kind": "frames", "width": 640, "height": 460, "frames": [{"title": "price 4", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 396, "x2": 616, "y2": 396}, {"id": "ay", "type": "arrow", "x": 70, "y": 396, "x2": 70, "y2": 78}, {"id": "yl", "type": "text", "x": 24, "y": 58, "label": "price (₩1,000)", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 480, "y": 440, "label": "bowls/day", "tone": "mute", "size": 18}, {"id": "tp2", "type": "text", "x": 40, "y": 335.2, "label": "2", "tone": "mute", "size": 18}, {"id": "tp4", "type": "text", "x": 40, "y": 274.4, "label": "4", "tone": "mute", "size": 18}, {"id": "tp6", "type": "text", "x": 40, "y": 213.6, "label": "6", "tone": "mute", "size": 18}, {"id": "tp8", "type": "text", "x": 40, "y": 152.8, "label": "8", "tone": "mute", "size": 18}, {"id": "tq20", "type": "text", "x": 166, "y": 416, "label": "20", "tone": "mute", "size": 18}, {"id": "tq40", "type": "text", "x": 272, "y": 416, "label": "40", "tone": "mute", "size": 18}, {"id": "tq60", "type": "text", "x": 378, "y": 416, "label": "60", "tone": "mute", "size": 18}, {"id": "tq80", "type": "text", "x": 484, "y": 416, "label": "80", "tone": "mute", "size": 18}, {"id": "D", "type": "line", "x": 176, "y": 92, "x2": 600, "y2": 335.2}, {"id": "R", "type": "box", "x": 70, "y": 274.4, "w": 424, "h": 121.6, "label": "revenue 320", "size": 20}, {"id": "pt", "type": "circle", "x": 494, "y": 274.4, "r": 7, "tone": "red", "fill": "solid"}, {"id": "st0", "type": "text", "x": 24, "y": 24, "label": "price 4", "size": 19}, {"id": "st1", "type": "text", "x": 140, "y": 24, "label": "bowls 80", "size": 19}, {"id": "st2", "type": "text", "x": 270, "y": 24, "label": "revenue 320", "size": 19}, {"id": "st3", "type": "text", "x": 420, "y": 24, "label": "elasticity −0.50", "size": 19}], "note": "At ₩4,000, 80 bowls sell. The rectangle's height is the price and its width the quantity, so its area is ==revenue 320==. Elasticity at this point is −10 × 4 ÷ 80 = **−0.5**.", "guess": {"ask": "Raise the price to 5. Revenue…", "choices": ["rises", "falls", "stays"], "answer": ["rises"]}}, {"title": "to price 5", "add": [{"id": "R", "type": "box", "x": 70, "y": 244, "w": 371, "h": 152, "label": "revenue 350", "size": 20}, {"id": "pt", "type": "circle", "x": 441, "y": 244, "r": 7, "tone": "red", "fill": "solid"}, {"id": "G", "type": "box", "x": 70, "y": 244, "w": 371, "h": 30.4, "label": "+70", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "L", "type": "box", "x": 441, "y": 274.4, "w": 53, "h": 121.6, "tone": "red", "fill": "hachure"}, {"id": "Lt", "type": "text", "x": 504, "y": 335.2, "label": "−40", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 24, "label": "price 5", "size": 19}, {"id": "st1", "type": "text", "x": 140, "y": 24, "label": "bowls 70", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 270, "y": 24, "label": "revenue 350", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 420, "y": 24, "label": "elasticity −0.71", "tone": "red", "size": 19}], "note": "Raise it to 5: the 70 bowls still sold bring 1 more each, **+70** (blue strip); the 10 bowls lost took 4 each, **−40** (red strip). Revenue goes ==320 → 350==.", "guess": {"ask": "Revenue at price 6?", "choices": ["340", "360", "380"], "answer": ["360"]}}, {"title": "to price 6", "add": [{"id": "R", "type": "box", "x": 70, "y": 213.6, "w": 318, "h": 182.4, "label": "revenue 360", "size": 20}, {"id": "pt", "type": "circle", "x": 388, "y": 213.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "G", "type": "box", "x": 70, "y": 213.6, "w": 318, "h": 30.4, "label": "+60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "L", "type": "box", "x": 388, "y": 244, "w": 53, "h": 152, "tone": "red", "fill": "hachure"}, {"id": "Lt", "type": "text", "x": 451, "y": 320, "label": "−50", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 24, "label": "price 6", "size": 19}, {"id": "st1", "type": "text", "x": 140, "y": 24, "label": "bowls 60", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 270, "y": 24, "label": "revenue 360", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 420, "y": 24, "label": "elasticity −1.00", "tone": "red", "size": 19}], "note": "At 6 it's +60 and −50, so revenue reaches ==360==. Elasticity is exactly **−1**: the extra money and the lost money are almost equal.", "guess": {"ask": "Raise the price to 7. Revenue…", "choices": ["rises", "falls", "stays"], "answer": ["falls"]}}, {"title": "to price 7", "add": [{"id": "R", "type": "box", "x": 70, "y": 183.2, "w": 265, "h": 212.8, "label": "revenue 350", "size": 20}, {"id": "pt", "type": "circle", "x": 335, "y": 183.2, "r": 7, "tone": "red", "fill": "solid"}, {"id": "G", "type": "box", "x": 70, "y": 183.2, "w": 265, "h": 30.4, "label": "+50", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "L", "type": "box", "x": 335, "y": 213.6, "w": 53, "h": 182.4, "tone": "red", "fill": "hachure"}, {"id": "Lt", "type": "text", "x": 398, "y": 304.8, "label": "−60", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 24, "label": "price 7", "size": 19}, {"id": "st1", "type": "text", "x": 140, "y": 24, "label": "bowls 50", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 270, "y": 24, "label": "revenue 350", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 420, "y": 24, "label": "elasticity −1.40", "tone": "red", "size": 19}], "note": "At 7 it's +50 and **−60**, the first time the loss is bigger. Revenue falls ==360 → 350==, because the size of the elasticity (1.4) is now above 1.", "guess": {"ask": "Size of the elasticity at price 8?", "choices": ["0.5", "1.4", "2.0"], "answer": ["2.0"]}}, {"title": "to price 8", "add": [{"id": "R", "type": "box", "x": 70, "y": 152.8, "w": 212, "h": 243.2, "label": "revenue 320", "size": 20}, {"id": "pt", "type": "circle", "x": 282, "y": 152.8, "r": 7, "tone": "red", "fill": "solid"}, {"id": "G", "type": "box", "x": 70, "y": 152.8, "w": 212, "h": 30.4, "label": "+40", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "L", "type": "box", "x": 282, "y": 183.2, "w": 53, "h": 212.8, "tone": "red", "fill": "hachure"}, {"id": "Lt", "type": "text", "x": 345, "y": 289.6, "label": "−70", "tone": "red", "size": 18}, {"id": "st0", "type": "text", "x": 24, "y": 24, "label": "price 8", "size": 19}, {"id": "st1", "type": "text", "x": 140, "y": 24, "label": "bowls 40", "tone": "red", "size": 19}, {"id": "st2", "type": "text", "x": 270, "y": 24, "label": "revenue 320", "tone": "red", "size": 19}, {"id": "st3", "type": "text", "x": 420, "y": 24, "label": "elasticity −2.00", "tone": "red", "size": 19}], "note": "At 8 it's +40 and **−70**. Revenue drops to ==320== and elasticity is −2.0. Higher up, losing customers matters more and more."}, {"title": "summary", "remove": ["R", "G", "L", "Lt"], "add": [{"id": "Dlo", "type": "line", "x": 600, "y": 335.2, "x2": 388, "y2": 213.6, "tone": "blue"}, {"id": "Dhi", "type": "line", "x": 388, "y": 213.6, "x2": 176, "y2": 92, "tone": "red"}, {"id": "pt", "type": "circle", "x": 388, "y": 213.6, "r": 7, "tone": "ink", "fill": "solid"}, {"id": "lab6", "type": "text", "x": 112.6, "y": 225.6, "label": "elasticity −1, top revenue", "size": 19}, {"id": "labhi", "type": "text", "x": 272.2, "y": 132.6, "label": "elastic: price↑ revenue↓", "tone": "red", "size": 19}, {"id": "lablo", "type": "text", "x": 263.9, "y": 310.9, "label": "inelastic: price↑ revenue↑", "tone": "blue", "size": 19}, {"id": "st0", "type": "text", "x": 24, "y": 24, "label": "price 6", "size": 19}, {"id": "st1", "type": "text", "x": 140, "y": 24, "label": "bowls 60", "size": 19}, {"id": "st2", "type": "text", "x": 270, "y": 24, "label": "revenue 360", "size": 19}, {"id": "st3", "type": "text", "x": 420, "y": 24, "label": "elasticity −1.00", "size": 19}], "note": "The same straight line splits in two at price 6. Below it, ==raising the price raises revenue==; above it, **raising the price lowers revenue**. Revenue peaks at price 6, where elasticity is −1."}]}
```
:::

The blue strip is the extra money from the higher price; the red strip is the money lost to customers who left. If blue is wider, revenue rises; if red is wider, it falls.

The code computes revenue and elasticity at each point. The last line measures the 6→7 step with the midpoint method.

```python
def demand(p):
    return 120 - 10 * p

for p in [4, 5, 6, 7, 8]:
    q = demand(p)
    print(f"price {p}: quantity {q}, revenue {p * q}, elasticity {-10 * p / q:.2f}")

q0, q1 = demand(6), demand(7)                       # 6 -> 7, midpoint method
pct_q = (q1 - q0) / ((q0 + q1) / 2)
pct_p = (7 - 6) / ((6 + 7) / 2)
print(f"6->7: quantity {pct_q:.2%}, price {pct_p:.2%}, elasticity {pct_q / pct_p:.2f}")
```

Output

```text
price 4: quantity 80, revenue 320, elasticity -0.50
price 5: quantity 70, revenue 350, elasticity -0.71
price 6: quantity 60, revenue 360, elasticity -1.00
price 7: quantity 50, revenue 350, elasticity -1.40
price 8: quantity 40, revenue 320, elasticity -2.00
6->7: quantity -18.18%, price 15.38%, elasticity -1.18
```

On the very same straight line, elasticity grows as you go up. The slope never changes, but where the price is high the same ₩1,000 is a smaller percentage, and where few bowls sell the same 10 bowls is a bigger percentage.

Now a tax. Supply is **quantity supplied = 20 × (price the shop keeps) − 60**. Charge the shop a tax of 1.5 (thousand won) per bowl. Who ends up carrying how much?

::: sketch
```json
{"caption": "A ₩1,500 tax per bowl is charged to the shop. Who ends up paying how much?", "kind": "frames", "width": 640, "height": 460, "frames": [{"title": "before the tax", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 400, "x2": 590, "y2": 400}, {"id": "ay", "type": "arrow", "x": 70, "y": 400, "x2": 70, "y2": 96}, {"id": "yl", "type": "text", "x": 24, "y": 84, "label": "price (₩1,000)", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 470, "y": 440, "label": "bowls/day", "tone": "mute", "size": 18}, {"id": "tp4", "type": "text", "x": 40, "y": 355.4, "label": "4", "tone": "mute", "size": 18}, {"id": "tp5", "type": "text", "x": 40, "y": 310.8, "label": "5", "tone": "mute", "size": 18}, {"id": "tp6", "type": "text", "x": 40, "y": 266.2, "label": "6", "tone": "mute", "size": 18}, {"id": "tp7", "type": "text", "x": 40, "y": 221.5, "label": "7", "tone": "mute", "size": 18}, {"id": "tp8", "type": "text", "x": 40, "y": 176.9, "label": "8", "tone": "mute", "size": 18}, {"id": "tp9", "type": "text", "x": 40, "y": 132.3, "label": "9", "tone": "mute", "size": 18}, {"id": "tq40", "type": "text", "x": 182.5, "y": 420, "label": "40", "tone": "mute", "size": 18}, {"id": "tq60", "type": "text", "x": 305, "y": 420, "label": "60", "tone": "mute", "size": 18}, {"id": "tq80", "type": "text", "x": 427.5, "y": 420, "label": "80", "tone": "mute", "size": 18}, {"id": "D", "type": "line", "x": 498.8, "y": 400, "x2": 100.6, "y2": 110}, {"id": "S", "type": "line", "x": 70.9, "y": 355, "x2": 559.3, "y2": 177.2}, {"id": "lD", "type": "text", "x": 140.6, "y": 118, "label": "demand", "size": 18}, {"id": "lS", "type": "text", "x": 489.9, "y": 161.2, "label": "supply", "size": 18}, {"id": "E0", "type": "circle", "x": 315, "y": 266.2, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "le0", "type": "text", "x": 363, "y": 266.2, "label": "₩6,000 · 60 bowls", "tone": "blue", "size": 18}], "note": "Before the tax, demand and supply meet at ==₩6,000 and 60 bowls==.", "guess": {"ask": "With a 1.5 tax, what do buyers pay?", "choices": ["₩6,500", "₩7,000", "₩7,500"], "answer": ["₩7,000"]}}, {"title": "add a 1.5 tax", "add": [{"id": "St", "type": "line", "x": 70.3, "y": 288.4, "x2": 560, "y2": 110, "tone": "blue"}, {"id": "lSt", "type": "text", "x": 435.5, "y": 96, "label": "supply + tax", "tone": "blue", "size": 18}, {"id": "up", "type": "arrow", "x": 437.5, "y": 215.5, "x2": 437.5, "y2": 160.6, "tone": "blue"}], "note": "The shop pays 1.5 on every bowl, so to sell the same amount it needs **1.5 more** per bowl. The whole supply curve moves up by 1.5 (blue line)."}, {"title": "new equilibrium", "remove": ["le0", "up"], "add": [{"id": "E0", "type": "circle", "x": 315, "y": 266.2, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "EB", "type": "circle", "x": 253.8, "y": 221.5, "r": 7, "tone": "red", "fill": "solid"}, {"id": "ES", "type": "circle", "x": 253.8, "y": 288.5, "r": 7, "tone": "red", "fill": "solid"}, {"id": "wedge", "type": "line", "x": 253.8, "y": 229.5, "x2": 253.8, "y2": 280.5, "tone": "red"}, {"id": "hb", "type": "line", "x": 71, "y": 221.5, "x2": 245.8, "y2": 221.5, "tone": "mute"}, {"id": "hs", "type": "line", "x": 71, "y": 288.5, "x2": 245.8, "y2": 288.5, "tone": "mute"}, {"id": "lpb", "type": "text", "x": 84, "y": 207.5, "label": "buyer 7", "tone": "red", "size": 18}, {"id": "lps", "type": "text", "x": 84, "y": 302.5, "label": "shop 5.5", "tone": "red", "size": 18}, {"id": "lw", "type": "text", "x": 223.8, "y": 322.5, "label": "tax 1.5", "tone": "red", "size": 18}], "note": "At the new equilibrium buyers pay ==₩7,000== for 50 bowls. The shop hands 1.5 of that to the tax office and keeps **5.5**. The gap between the two is the tax wedge.", "guess": {"ask": "How much of the 1.5 do buyers carry?", "choices": ["0.5", "0.75", "1.0"], "answer": ["1.0"]}}, {"title": "who carries it", "add": [{"id": "sb", "type": "text", "x": 24, "y": 24, "label": "buyer +1.0 (6 → 7)", "tone": "red", "size": 19}, {"id": "ss", "type": "text", "x": 330, "y": 24, "label": "shop −0.5 (6 → 5.5)", "tone": "red", "size": 19}, {"id": "sh", "type": "text", "x": 24, "y": 54, "label": "buyer share = 20 ÷ (20 + 10) = 2/3", "size": 19}], "note": "The buyer's price rose 1.0 and the shop's take fell 0.5. The tax was charged to the shop, yet ==buyers carry two thirds==. Demand reacts less to price (10 bowls per ₩1,000), so it bears more."}]}
```
:::

Call the buyer's price P. Then 120 − 10P = 20(P − 1.5) − 60, so P = 7. Buyers **pay 1.0 more** (6→7) and the shop **keeps 0.5 less** (6→5.5). The tax was charged to the shop, yet buyers paid two thirds of it.

## Why it works

1. Revenue = price × quantity, so a 1% price rise changes revenue by roughly "1% − the percentage drop in quantity".
2. If quantity falls by less than 1% (inelastic), revenue rises; by more (elastic), revenue falls. So the top of revenue is where elasticity is 1.
3. A tax drives a wedge between what buyers pay and what sellers keep. The side that reacts less to price has fewer ways out, so it carries more. Here, a ₩1,000 change moves demand by 10 bowls and supply by 20. Demand is less responsive, so buyers carry 20 ÷ (20 + 10) = two thirds.

## What this assumes

::: assume
These numbers rest on a straight-line demand formula and "other things equal". Real elasticities are estimates that depend on the price range, the time span, and whether substitutes exist.
:::

- **The longer the time, the more elastic.** For goods that are hard to replace, like gasoline, a price rise doesn't let you cut your commute right away. Over time people change cars or move, and the response grows. Textbooks and empirical studies mostly agree on the direction, but the numbers differ by study and period, so don't trust any single value.
- **It's hard to measure.** Price and quantity data mix shifts in demand and supply. To measure elasticity you need an event that moved only one side (a tax change, a weather shock).
- **There's another explanation.** If revenue rose after a price increase, demand isn't necessarily inelastic. Demand itself may have grown at the same time (a shift of the curve).

## Where it breaks

- **Confusing it with slope**: the slope was the same everywhere, yet elasticity ran from −0.5 to −2.0 depending on where you stood. "Steep means inelastic" only holds when you compare at the same point.
- **Dividing by the starting value**: 6→7 gives quantity −16.7%, price +16.7%, so −1.0; but 7→6 gives quantity +20%, price −14.3%, so −1.4. The answer depends on the direction, which is why we use the midpoint method.
- **No response at all (perfectly inelastic)**: if the quantity doesn't fall at all, like a medicine you must take, the whole tax passes to the buyer.
- **Big price changes**: elasticity is an approximation for small changes, so it may not fit a decision to double the price.

## Compared with

In marginal thinking, the point where a small price rise adds zero revenue (marginal revenue is zero) is exactly where elasticity is −1. It's also the same idea as sensitivity analysis in programming: "change the input 1%, how many percent does the output change?" Because it has no units, you can compare goods with different units side by side, such as tteokbokki and gasoline.

## Check yourself

::: check
Raising the price from 7 to 8 lowers revenue. Explain why using elasticity.

In that range the size of the elasticity is above 1 (−1.4, −2.0), so the quantity falls by a larger percentage than the price rises. In the picture the red strip (−70) is wider than the blue one (+40), and revenue falls from 350 to 320.
:::

::: check
The tax was charged to the shop. Why did buyers carry two thirds of it?

A ₩1,000 price change moves demand by 10 bowls and supply by 20, so demand is less responsive. The less responsive side cuts back less when the price rises, so it absorbs more of the rise.
:::

::: check
Without looking: with quantity demanded = 120 − 10P, which price gives the most revenue?

Where elasticity is −1. Solving −10 × P ÷ (120 − 10P) = −1 gives P = 6, and revenue is 6 × 60 = 360.
:::
