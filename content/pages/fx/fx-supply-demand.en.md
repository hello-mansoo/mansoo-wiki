---
{
  "title": "Exchange rates through supply and demand",
  "summary": "Read the won-dollar rate as the price where orders to buy dollars meet orders to sell them."
}
---
## Why bother?

"Why did the won-dollar rate go up 10 won today?"

Korea doesn't let the government fix the won-dollar rate; it lets the market set it, a floating exchange rate system. So to answer that question you have to look at the **orders** that made the price. Other explanations, such as interest rates, the current account or risk-off moods, all come back to "what made someone buy more dollars, or sell fewer?" This page sets up that shared frame.

## Names first

- **Demand for dollars**: orders that pay won to buy dollars. Paying for imports, residents buying foreign stocks and bonds, foreigners selling Korean stocks and taking the money out, and repaying foreign-currency debt all go here.
- **Supply of dollars**: orders that pay dollars to buy won. Exporters converting their earnings, foreigners investing in Korea, and converting dollars borrowed abroad go here.
- **Equilibrium rate**: the price at which the amount people want to buy equals the amount people want to sell.
- **Order flow**: buy orders minus sell orders over some period, the net buying. It measures how lopsided supply and demand are in a real market.

Think of a market where the thing for sale is the dollar. The won-dollar number is its price tag, and when more people want to buy, the tag goes up.

## Step by step

All numbers are an invented straight-line model. At first, at 1,450 won, daily demand and supply for dollars are both $4.0 billion. Each 1 won rise in the rate cuts the dollars people want to buy by $0.01 billion and raises the dollars people want to sell by $0.01 billion. Then two events happen, one after the other.

::: sketch
```json
{"caption": "An invented dollar market: foreign stock buying lifts demand, then exporters' dollar sales lift supply", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "First equilibrium", "add": [{"id": "ax", "type": "arrow", "x": 96, "y": 350, "x2": 576, "y2": 350}, {"id": "ay", "type": "arrow", "x": 96, "y": 350, "x2": 96, "y2": 76}, {"id": "yl", "type": "text", "x": 24, "y": 62, "label": "rate (won per $)", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 380, "y": 396, "label": "dollar orders ($bn/day)", "tone": "mute", "size": 18}, {"id": "tp1400", "type": "text", "x": 24, "y": 350, "label": "1,400", "tone": "mute", "size": 18}, {"id": "tp1450", "type": "text", "x": 24, "y": 270.6, "label": "1,450", "tone": "mute", "size": 18}, {"id": "tp1500", "type": "text", "x": 24, "y": 191.2, "label": "1,500", "tone": "mute", "size": 18}, {"id": "tp1550", "type": "text", "x": 24, "y": 111.9, "label": "1,550", "tone": "mute", "size": 18}, {"id": "tq30", "type": "text", "x": 84, "y": 370, "label": "3.0", "tone": "mute", "size": 18}, {"id": "tq40", "type": "text", "x": 238.7, "y": 370, "label": "4.0", "tone": "mute", "size": 18}, {"id": "tq50", "type": "text", "x": 393.3, "y": 370, "label": "5.0", "tone": "mute", "size": 18}, {"id": "D", "type": "line", "x": 328, "y": 350, "x2": 96, "y2": 111.9}, {"id": "lD", "type": "text", "x": 110, "y": 95.9, "label": "demand D", "size": 18}, {"id": "S", "type": "line", "x": 173.3, "y": 350, "x2": 420.8, "y2": 96}, {"id": "lS", "type": "text", "x": 380.8, "y": 74, "label": "supply S", "size": 18}, {"id": "E0", "type": "circle", "x": 250.7, "y": 270.6, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "E0v", "type": "line", "x": 250.7, "y": 278.6, "x2": 250.7, "y2": 349, "tone": "mute"}, {"id": "E0h", "type": "line", "x": 97, "y": 270.6, "x2": 242.7, "y2": 270.6, "tone": "mute"}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "rate 1,450 · demand 4.0 · supply 4.0", "size": 20}], "note": "The demand curve (**D**) and the supply curve (**S**) cross at ==1,450 won and $4.0 billion==. Buyers want exactly the dollars sellers offer, so the rate has no reason to move.", "guess": {"ask": "People want more dollars to buy foreign stocks. The demand curve moves…", "choices": ["right", "left", "nowhere"], "answer": ["right"]}}, {"title": "Event 1: demand +$1.0bn", "add": [{"id": "D", "type": "line", "x": 328, "y": 350, "x2": 96, "y2": 111.9, "tone": "mute"}, {"id": "lD", "type": "text", "x": 110, "y": 95.9, "label": "demand D", "tone": "mute", "size": 18}, {"id": "D2", "type": "line", "x": 482.7, "y": 350, "x2": 235.2, "y2": 96, "tone": "blue"}, {"id": "lD2", "type": "text", "x": 245.2, "y": 84, "label": "demand D′", "tone": "blue", "size": 18}, {"id": "E0", "type": "circle", "x": 250.7, "y": 270.6, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "gap", "type": "line", "x": 250.7, "y": 270.6, "x2": 405.3, "y2": 270.6, "tone": "red"}, {"id": "gapt", "type": "text", "x": 419.3, "y": 270.6, "label": "short 1.0", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "rate 1,450 · demand 5.0 · supply 4.0", "tone": "red", "size": 20}], "note": "Residents want to buy foreign stocks, so at every rate they want $1.0 billion more. The whole demand curve moves **1.0 to the right** (D′). At 1,450 won, demand is 5.0 and supply 4.0: ==$1.0 billion short==.", "guess": {"ask": "At what rate is the $1.0bn shortfall filled?", "choices": ["1,450", "1,500", "1,550"], "answer": ["1,500"]}}, {"title": "New equilibrium 1,500", "remove": ["gap", "gapt"], "add": [{"id": "E1", "type": "circle", "x": 328, "y": 191.2, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "E1v", "type": "line", "x": 328, "y": 199.2, "x2": 328, "y2": 349, "tone": "mute"}, {"id": "E1h", "type": "line", "x": 97, "y": 191.2, "x2": 320, "y2": 191.2, "tone": "mute"}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "rate 1,500 · demand 4.5 · supply 4.5", "tone": "red", "size": 20}], "note": "Divide the shortfall of 10 (in $100 million) by the combined slope 0.2 and you get 50 won. The rate climbs to **1,500 won**, where demand and supply meet again at ==$4.5 billion==. Some people buy fewer of the dearer dollars, others sell more.", "guess": {"ask": "Exporters sell more dollars. The supply curve moves…", "choices": ["right", "left", "nowhere"], "answer": ["right"]}}, {"title": "Event 2: supply +$0.6bn", "remove": ["E0", "E0v", "E0h"], "add": [{"id": "S", "type": "line", "x": 173.3, "y": 350, "x2": 420.8, "y2": 96, "tone": "mute"}, {"id": "lS", "type": "text", "x": 380.8, "y": 74, "label": "supply S", "tone": "mute", "size": 18}, {"id": "D2", "type": "line", "x": 482.7, "y": 350, "x2": 235.2, "y2": 96}, {"id": "lD2", "type": "text", "x": 245.2, "y": 84, "label": "demand D′", "size": 18}, {"id": "S2", "type": "line", "x": 266.1, "y": 350, "x2": 513.6, "y2": 96, "tone": "blue"}, {"id": "lS2", "type": "text", "x": 473.6, "y": 74, "label": "supply S′", "tone": "blue", "size": 18}, {"id": "E1", "type": "circle", "x": 328, "y": 191.2, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "gap", "type": "line", "x": 328, "y": 191.2, "x2": 420.8, "y2": 191.2, "tone": "red"}, {"id": "gapt", "type": "text", "x": 434.8, "y": 191.2, "label": "left over 0.6", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "rate 1,500 · demand 4.5 · supply 5.1", "tone": "red", "size": 20}], "note": "Now exporters sell $0.6 billion more. The supply curve moves **0.6 to the right** (S′). At 1,500 won, supply is 5.1 and demand 4.5: ==$0.6 billion left over==.", "guess": {"ask": "Does the rate get back to 1,450?", "choices": ["yes", "it stops at 1,470", "it falls below"], "answer": ["it stops at 1,470"]}}, {"title": "New equilibrium 1,470", "remove": ["gap", "gapt"], "add": [{"id": "E2", "type": "circle", "x": 374.4, "y": 238.9, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "E2v", "type": "line", "x": 374.4, "y": 246.9, "x2": 374.4, "y2": 349, "tone": "mute"}, {"id": "E2h", "type": "line", "x": 97, "y": 238.9, "x2": 366.4, "y2": 238.9, "tone": "mute"}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "rate 1,470 · demand 4.8 · supply 4.8", "tone": "red", "size": 20}], "note": "6 divided by 0.2 is 30 won. The rate falls to **1,470 won** and the sides meet at ==$4.8 billion==. Supply grew less (0.6) than demand did (1.0), so the rate can't get all the way back to 1,450."}, {"title": "Summary", "remove": ["E1", "E1v", "E1h"], "add": [{"id": "S2", "type": "line", "x": 266.1, "y": 350, "x2": 513.6, "y2": 96}, {"id": "lS2", "type": "text", "x": 473.6, "y": 74, "label": "supply S′", "size": 18}, {"id": "E0", "type": "circle", "x": 250.7, "y": 270.6, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "E0v", "type": "line", "x": 250.7, "y": 278.6, "x2": 250.7, "y2": 349, "tone": "mute"}, {"id": "E0h", "type": "line", "x": 97, "y": 270.6, "x2": 242.7, "y2": 270.6, "tone": "mute"}, {"id": "E2", "type": "circle", "x": 374.4, "y": 238.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "mv", "type": "arrow", "x": 220.7, "y": 266.6, "x2": 220.7, "y2": 246.9, "tone": "red"}, {"id": "mvt", "type": "text", "x": 122.7, "y": 256.8, "label": "+20", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "rate 1,470 · demand 4.8 · supply 4.8", "size": 20}], "note": "Compared with the start, demand rose by 1.0 and supply by 0.6. The gap of **$0.4 billion** divided by 0.2 (per $100 million) is 20 won, so the rate went from 1,450 to ==1,470==. The rate responds to the **gap** between orders, not their size."}]}
```
:::

The horizontal axis is daily dollar orders, the vertical axis the rate (won per dollar). Blue lines are curves that just moved after an event; the red horizontal segment is the dollars missing or left over at the old rate. The top row shows the numbers at that moment.

```python
# Invented straight-line model: daily dollar orders (in $100 million) at rate S (won per dollar)
def demand(S, extra=0):  return 40 + extra - 0.1 * (S - 1450)   # dearer -> buy less
def supply(S, extra=0):  return 40 + extra + 0.1 * (S - 1450)   # dearer -> sell more

def clear(d_extra=0, s_extra=0):
    # 40 + d - 0.1x = 40 + s + 0.1x  ->  x = (d - s) / 0.2
    x = (d_extra - s_extra) / 0.2
    S = 1450 + x
    return S, demand(S, d_extra)

for name, d, s in [("start", 0, 0), ("foreign stock buying +10", 10, 0), ("export dollars sold, +6 more", 10, 6)]:
    S, Q = clear(d, s)
    print(f"{name}: rate {S:,.0f} won, volume {Q:.0f}, demand-supply at 1,450 {demand(1450, d) - supply(1450, s):+.0f}")
```

Output

```text
start: rate 1,450 won, volume 40, demand-supply at 1,450 +0
foreign stock buying +10: rate 1,500 won, volume 45, demand-supply at 1,450 +10
export dollars sold, +6 more: rate 1,470 won, volume 48, demand-supply at 1,450 +4
```

The code counts in units of $100 million, so 40 means $4.0 billion.

1. **Start**: at 1,450 won, demand is $4.0 billion and so is supply. Equilibrium.
2. **Residents buy foreign stocks (demand +$1.0 billion)**: at 1,450 won, $1.0 billion is missing. Buyers bid the price up until the two sides meet again at **1,500 won and $4.5 billion**.
3. **Exporters sell $0.6 billion more (supply +$0.6 billion)**: now $0.6 billion is left over at 1,500 won. The rate falls and stops at **1,470 won and $4.8 billion**. The extra supply ($0.6 billion) is smaller than the extra demand ($1.0 billion), so it can't get all the way back to 1,450.

## Why it works

1. Every completed trade has a buyer and a seller swapping the same amount. So "the rate rose because of dollar demand" really means that **at that price** more people wanted to buy, and the price had to rise before the trades matched.
2. The curves slope because price changes behavior on both sides. When dollars get dearer, importers delay payments and exporters sell their dollars sooner.
3. So the rate moves by the shortfall divided by the two slopes added together. Above, that's 10 ÷ 0.2 = 50 won.

## What this assumes

::: assume
The model assumes the curves are set only by today's orders and that their slopes stay fixed. A real exchange rate is an **asset price**, like a stock: when expectations about the future change, quotes move at once, even with no trades.
:::

- **What does the data say?** Evans & Lyons (2002), using order-flow data between currency dealers, showed that a large share of daily exchange rate changes is explained by net buying orders, while macro variables such as interest rates alone explain them poorly. That's evidence that orders (supply and demand) are the direct short-run cause of rate moves. What creates the order flow in the first place remains a separate question.
- **Another explanation**: the textbook asset approach sees the exchange rate as an asset price set by comparing expected future returns. In that view, when one piece of news shifts expectations, the price moves before any orders pile up.

## Where it breaks

- **Expectations move the curves.** If people expect the won to weaken further, importers buy dollars early and exporters hold off selling. Demand and supply shift at the same time, and the swing can grow.
- **The central bank can step in.** When the authorities sell dollars, supply rises. It's a market price, but market participants alone may not set it.
- **Volume isn't net demand.** A big daily volume says nothing about direction. Direction comes from the gap between buyers and sellers (net buying).
- **Nobody knows the real slope.** The 0.1 above is made up. Real slopes change with market conditions and can't be observed directly.

## Check yourself

::: check
Foreigners sell a lot of Korean stocks and send the money abroad. Which changes, dollar demand or supply, and which way does the rate go?

They must turn the won they received into dollars, so dollar demand rises. The rate (won per dollar) goes up, toward a weaker won.
:::

::: check
In the model above, if demand and supply both rise by $1.0 billion at once, what happens to the rate and the volume?

The rate stays at 1,450 won and only the volume grows, to $5.0 billion. The rate responds to the **gap** between demand and supply.
:::

::: check
Rebuild it without looking: solve for the rate S where demand `a - b(S - base)` equals supply `c + d(S - base)`.

`S = base + (a - c) / (b + d)`. Above, a − c = 10 and b + d = 0.2, so the rate rises 50 won.
:::
