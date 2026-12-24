---
{
  "title": "Exchange rates and exporters",
  "summary": "How a weaker won changes an exporter's sales, costs and profit in won, and why hedging and pricing decide how much it gains."
}
---
## Why bother?

"A weak won is good news for exporters." Is that always true?

Only half. How much profit grows depends on which of sales and costs are in dollars, whether the firm hedged in advance, and whether it chose to cut its dollar price to sell more. With this structure in mind you can read exchange rate news, exporters' results, and how the timing of their dollar sales feeds back into the exchange rate, all together.

## Names first

- **Invoicing currency**: the currency an export contract states its price in. In 2025, 84.2% of Korea's exports were invoiced in dollars, 3.4% in won and 5.9% in euros (Bank of Korea ECOS, exports by settlement currency).
- **Natural hedge**: paying some costs in the same foreign currency, so part of the exchange rate effect cancels by itself. An exporter that buys parts in dollars has one.
- **Selling forward**: promising today to sell dollars you will receive later at a rate fixed now. Whatever the rate does afterwards, sales in won are locked.
- **Pricing-to-market**: adjusting the export price (in foreign currency) to each market when the exchange rate moves.

Think of someone paid a salary in dollars from abroad. When the rate rises, the salary in won grows, but so do their overseas online purchases. And if they had promised to convert the salary at a fixed rate, the higher rate wouldn't help them at all.

## Step by step

An invented exporter (not a real company). It sells one unit for $1,000, buys $400 of parts in dollars and pays 500,000 won of wages and the like in won. The rate starts at 1,300 won per dollar.

::: sketch
```json
{"caption": "An invented exporter: won sales, costs and profit at 1,300 and 1,430 won per dollar, with a forward sale or a price cut", "kind": "frames", "width": 720, "height": 410, "frames": [{"title": "Start", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Start: rate 1,300", "size": 21}, {"id": "t0", "type": "text", "x": 24, "y": 70, "label": "rate 1,300", "size": 18}, {"id": "rv0", "type": "box", "x": 24, "y": 86, "w": 469.1, "h": 32, "label": "sales 1,300,000 won", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pa0", "type": "box", "x": 24, "y": 124, "w": 187.6, "h": 32, "label": "parts 520,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "lo0", "type": "box", "x": 211.6, "y": 124, "w": 180.4, "h": 32, "label": "wages 500,000", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "pg0", "type": "box", "x": 392.1, "y": 124, "w": 101, "h": 32, "tone": "blue", "fill": "solid"}, {"id": "pt0", "type": "text", "x": 503.1, "y": 140, "label": "profit 280,000", "tone": "blue", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 368, "label": "$1,000 × 1,300 − ($400 × 1,300 + 500,000) = 280,000 won", "size": 19}], "note": "An invented exporter. It sells its product for **$1,000**, buys $400 of parts in dollars and pays 500,000 won of wages and the like in won. At 1,300 won per dollar its profit is ==280,000 won== (amounts in won).", "guess": {"ask": "The rate goes to 1,430 (+10%). Won sales become…", "choices": ["1,300,000", "1,430,000", "1,573,000"], "answer": ["1,430,000"]}}, {"title": "Sales", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "The rate goes to 1,430 (+10%)", "tone": "red", "size": 21}, {"id": "t1", "type": "text", "x": 24, "y": 200, "label": "rate 1,430", "tone": "red", "size": 18}, {"id": "rv1", "type": "box", "x": 24, "y": 216, "w": 516, "h": 32, "label": "sales 1,430,000 won", "tone": "red", "fill": "hachure", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 368, "label": "sales $1,000 × 1,430 = 1,430,000 won (+10%)", "tone": "red", "size": 19}], "note": "The won weakens and the rate goes to 1,430. The same $1,000 becomes **1,430,000 won**, so won sales rise ==10%==.", "guess": {"ask": "And costs become…", "choices": ["1,020,000", "1,072,000", "1,122,000"], "answer": ["1,072,000"]}}, {"title": "Costs", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Costs change too", "tone": "red", "size": 21}, {"id": "t1", "type": "text", "x": 24, "y": 200, "label": "rate 1,430", "size": 18}, {"id": "rv1", "type": "box", "x": 24, "y": 216, "w": 516, "h": 32, "label": "sales 1,430,000 won", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pa1", "type": "box", "x": 24, "y": 254, "w": 206.4, "h": 32, "label": "parts 572,000", "tone": "red", "fill": "hachure", "size": 18}, {"id": "lo1", "type": "box", "x": 230.4, "y": 254, "w": 180.4, "h": 32, "label": "wages 500,000", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 368, "label": "parts $400 × 1,430 = 572,000 won (+52,000); wages unchanged", "tone": "red", "size": 19}], "note": "Parts bought in dollars also cost **52,000 won** more, 572,000 won. The 500,000 won of wages ==doesn't move==. Costs are 1,072,000 won.", "guess": {"ask": "By how much does profit grow?", "choices": ["+10.0%", "+27.9%", "+46.4%"], "answer": ["+27.9%"]}}, {"title": "Profit", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "And profit?", "tone": "red", "size": 21}, {"id": "pa1", "type": "box", "x": 24, "y": 254, "w": 206.4, "h": 32, "label": "parts 572,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pg1", "type": "box", "x": 410.8, "y": 254, "w": 129.2, "h": 32, "tone": "red", "fill": "solid"}, {"id": "pt1", "type": "text", "x": 550, "y": 270, "label": "profit 358,000", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 368, "label": "1,430,000 − 1,072,000 = 358,000 won: profit +27.9%", "tone": "red", "size": 19}], "note": "Profit is 358,000 won, **+27.9%**. It grows faster than sales because ==the won costs are fixed==. The dollar parts trim the gain a little (a natural hedge).", "guess": {"ask": "Had dollars been sold forward at 1,320, profit is…", "choices": ["358,000", "280,000", "248,000"], "answer": ["248,000"]}}, {"title": "Forward sale", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "If dollars were sold forward", "tone": "red", "size": 21}, {"id": "t1", "type": "text", "x": 24, "y": 200, "label": "rate 1,430, dollars sold forward at 1,320", "tone": "red", "size": 18}, {"id": "rv1", "type": "box", "x": 24, "y": 216, "w": 476.3, "h": 32, "label": "sales 1,320,000 won", "tone": "red", "fill": "hachure", "size": 18}, {"id": "pg1", "type": "box", "x": 410.8, "y": 254, "w": 89.5, "h": 32, "tone": "red", "fill": "solid"}, {"id": "pt1", "type": "text", "x": 510.3, "y": 270, "label": "profit 248,000", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 368, "label": "sales locked at $1,000 × 1,320; only parts get dearer", "tone": "red", "size": 19}], "note": "Had the firm sold its dollars forward at **1,320**, sales would be locked at 1,320,000 won. But parts are paid at the new rate, so profit actually falls to ==248,000 won==.", "guess": {"ask": "Cut the price to $950. Profit is…", "choices": ["248,000", "286,500", "358,000"], "answer": ["286,500"]}}, {"title": "Price cut", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "If the dollar price were cut", "tone": "red", "size": 21}, {"id": "t1", "type": "text", "x": 24, "y": 200, "label": "rate 1,430, dollar price cut to $950", "tone": "red", "size": 18}, {"id": "rv1", "type": "box", "x": 24, "y": 216, "w": 490.2, "h": 32, "label": "sales 1,358,500 won", "tone": "red", "fill": "hachure", "size": 18}, {"id": "pg1", "type": "box", "x": 410.8, "y": 254, "w": 103.4, "h": 32, "tone": "red", "fill": "solid"}, {"id": "pt1", "type": "text", "x": 524.2, "y": 270, "label": "profit 286,500", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 368, "label": "$950 × 1,430 = 1,358,500 won", "tone": "red", "size": 19}], "note": "Cut the dollar price to **$950** and won sales are 1,358,500, profit ==286,500 won==. The firm gives up some won profit to sell cheaper abroad and go after volume."}, {"title": "Summary", "remove": ["t0", "rv0", "pa0", "lo0", "pg0", "pt0", "t1", "rv1", "pa1", "lo1", "pg1", "pt1"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Summary: profit in four cases", "tone": "red", "size": 21}, {"id": "sl0", "type": "text", "x": 24, "y": 97, "label": "rate 1,300", "size": 18}, {"id": "sb0", "type": "box", "x": 270, "y": 80, "w": 238, "h": 34, "tone": "gray", "fill": "hachure"}, {"id": "sv0", "type": "text", "x": 518, "y": 97, "label": "280,000", "tone": "gray", "size": 19}, {"id": "sl1", "type": "text", "x": 24, "y": 159, "label": "rate 1,430", "size": 18}, {"id": "sb1", "type": "box", "x": 270, "y": 142, "w": 304.3, "h": 34, "tone": "blue", "fill": "hachure"}, {"id": "sv1", "type": "text", "x": 584.3, "y": 159, "label": "358,000", "tone": "blue", "size": 19}, {"id": "sl2", "type": "text", "x": 24, "y": 221, "label": "1,430, forward 1,320", "size": 18}, {"id": "sb2", "type": "box", "x": 270, "y": 204, "w": 210.8, "h": 34, "tone": "blue", "fill": "hachure"}, {"id": "sv2", "type": "text", "x": 490.8, "y": 221, "label": "248,000", "tone": "blue", "size": 19}, {"id": "sl3", "type": "text", "x": 24, "y": 283, "label": "1,430, price $950", "size": 18}, {"id": "sb3", "type": "box", "x": 270, "y": 266, "w": 243.5, "h": 34, "tone": "blue", "fill": "hachure"}, {"id": "sv3", "type": "text", "x": 523.5, "y": 283, "label": "286,500", "tone": "blue", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 368, "label": "the rate's effect depends on hedging and pricing", "tone": "red", "size": 19}], "note": "Same rate of 1,430, yet profit ranges from **248,000 to 358,000 won**. \"A weak won is good for exporters\" can only be said ==after looking at hedging and pricing==."}]}
```
:::

The upper bar of each pair is sales in won, the lower one is costs (parts + wages), and the box from the end of costs to the end of sales is profit. The top pair is always the 1,300 case; the bottom pair is the case that changes. Red marks what changed in this step.

| Case | Sales | Costs | Profit |
|---|---|---|---|
| Rate 1,300 | 1,300,000 won | 1,020,000 won | 280,000 won |
| Rate 1,430 (+10%) | 1,430,000 won | 1,072,000 won | 358,000 won (+27.9%) |
| 1,430, but dollars sold forward at 1,320 | 1,320,000 won | 1,072,000 won | 248,000 won |
| 1,430, dollar price cut to $950 | 1,358,500 won | 1,072,000 won | 286,500 won |

Here is the same calculation in code.

```python
# An invented exporter: one unit sells for $1,000
price_usd = 1_000
parts_usd = 400           # parts bought in dollars
local_won = 500_000       # wages and the like, paid in won

def profit(fx, price=price_usd, locked=None):
    sell_fx = locked if locked else fx          # the forward rate, if dollars were sold forward
    revenue = price * sell_fx
    cost = parts_usd * fx + local_won
    return revenue, cost, revenue - cost

for fx in (1300, 1430):
    r, c, p = profit(fx)
    print(f"rate {fx}: sales {r:,} won, costs {c:,} won, profit {p:,} won")
r0, c0, p0 = profit(1300); r1, c1, p1 = profit(1430)
print(f"rate +{1430/1300-1:.0%} -> sales {r1/r0-1:+.1%}, profit {p1/p0-1:+.1%}")
r, c, p = profit(1430, locked=1320)
print(f"sold forward at 1,320: sales {r:,} won, costs {c:,} won, profit {p:,} won")
r, c, p = profit(1430, price=950)
print(f"dollar price cut to 950: sales {r:,} won, profit {p:,} won")
```

Output

```text
rate 1300: sales 1,300,000 won, costs 1,020,000 won, profit 280,000 won
rate 1430: sales 1,430,000 won, costs 1,072,000 won, profit 358,000 won
rate +10% -> sales +10.0%, profit +27.9%
sold forward at 1,320: sales 1,320,000 won, costs 1,072,000 won, profit 248,000 won
dollar price cut to 950: sales 1,358,500 won, profit 286,500 won
```

## Why it works

1. Sales rise as much as the rate (+10%), but profit rises more, +27.9%. The 500,000 won of won costs stays fixed, so most of the extra sales become profit.
2. The $400 of parts is a natural hedge that trims the gain. Of the extra 130,000 won of sales, 52,000 goes to dearer parts and 78,000 is left.
3. With a forward sale there's no gain from the higher rate, only the dearer parts, so profit actually falls.
4. Cutting the dollar price gives up some won profit in exchange for selling cheaper abroad and chasing volume.

## What this assumes

::: assume
The common model is "weaker won → Korean goods get cheaper abroad → export volumes rise". It assumes exporters cut their dollar prices. If they keep them, buyers abroad see the same price and volumes don't change much.
:::

- **Data (Bank of Korea ECOS)**: from December 2021 to October 2022, the export price index (2020=100) in contract currency went from 120.46 to 118.54 (−1.6%), almost flat, while in won it rose from 120.78 to 140.12 (+16.0%). That fits a picture in which firms kept most of the extra won sales rather than cutting dollar prices much.
- **Research**: the dominant currency paradigm of Gopinath et al. (2020) says that when export prices are set in dollars and rarely change, a weaker won moves exporters' **margins** before it moves export **volumes**, in the short run.
- **Another explanation**: slowing demand abroad or commodity price swings at the same time may have moved both volumes and prices. Two indexes can't settle every cause.

## Where it breaks

- **Mostly imported parts**: when dollar costs are a large share, the gain from a weaker won almost cancels out.
- **Over-hedging**: an exporter that sold forward more dollars than it will receive takes a big loss on the excess when the won plunges. The hedge has become a bet.
- **Exports invoiced in won**: if the contract is in won, sales in won don't change and the importer carries the currency risk.
- **When to sell the dollars**: if exporters expect the won to weaken further, they hold on to the dollars they receive. That shrinks supply on the currency market and can deepen the won's fall.

## Check yourself

::: check
The rate rose 10% but this exporter's profit rose 27.9%. Explain why, using its two kinds of cost.

The won costs (500,000) didn't move, so of the extra 130,000 won of sales only the dearer parts ($400 × 130 won = 52,000 won) came off, leaving 78,000 won of extra profit. Fixed won costs make profit grow faster than sales.
:::

::: check
Why can an exporter that sold forward in advance see its profit fall when the won weakens?

Its sales are locked at the forward rate and don't grow, while the parts it buys in dollars are paid at the new, higher rate.
:::

::: check
Rebuild it without looking: write a function that takes the dollar price, dollar costs, won costs and the rate and returns profit in won. Compare 1,300 and 1,430.

Profit is `price * fx - (parts_usd * fx + local_won)`: 280,000 won at 1,300 and 358,000 won at 1,430.
:::
