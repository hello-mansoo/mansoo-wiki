---
{
  "title": "How the World Oil Price Is Set",
  "summary": "Benchmark crudes, the futures curve and slow-to-react supply and demand set the world oil price, and let one piece of news move it a lot."
}
---
## Why bother?

Brent crude averaged $70.89 a barrel in February 2026 and $103.13 in March. That is a jump of more than 45% in one month. Did half of the world's oil suddenly disappear?

No. The U.S. Energy Information Administration (EIA) estimates that when the Strait of Hormuz closed that month, six Gulf producers together could not produce 7.5 million barrels a day. That is a little over 7% of world consumption. About 7% went missing, yet the price rose 45%.

To read that gap you need three things:

- which oil, and which of its prices, the news means by "the oil price"
- how today's price connects to prices months ahead (the futures curve)
- why oil demand and supply react so little to price (elasticity)

## Names first

- **Barrel (bbl)**: the unit oil is counted in: 42 U.S. gallons, about 158.99 liters.
- **Benchmark crude**: a crude whose price other crudes are measured against. Crudes differ in density and sulfur, so each is priced at the benchmark plus or minus a quality gap (a differential).
- **Brent**: a benchmark made of light, low-sulfur North Sea crudes. It also prices light crude produced outside Europe. Brent futures trade on the Intercontinental Exchange (ICE) in contracts of 1,000 barrels.
- **West Texas Intermediate (WTI)**: crude from Texas and southern Oklahoma, priced for delivery at Cushing, Oklahoma, and traded as futures on the New York Mercantile Exchange (NYMEX).
- **Dubai/Oman**: the benchmark for Middle Eastern crude exported to Asia. Oman crude futures trade on the Dubai Mercantile Exchange (DME) as a contract that delivers real barrels.
- **Spot**: the price of oil delivered now or very soon.
- **Futures**: a contract that fixes today the price of oil to be delivered in a named future month.
- **Futures curve**: the line joining futures prices month by month. Also called the term structure.
- **Contango**: a curve where later months cost more. When nearer months cost more, it is **backwardation**.
- **Roll**: selling a futures contract that is close to delivery and buying the next month's, to keep holding a position. The gain or loss from it is the roll yield.
- **Organization of the Petroleum Exporting Countries (OPEC)**: a group of producers that sets production targets for its members to manage supply. Together with a group of big producers outside OPEC, it is called OPEC+.
- **Spare capacity**: by the EIA's definition, production that can be brought online within 30 days and sustained for at least 90 days.
- **Inventory**: crude and products held in tanks and ships. It is the buffer that absorbs the gap between production and use.
- **Price elasticity**: the % change in quantity when the price changes 1%. At 0.1, a 10% price rise moves the quantity only 1%.

A benchmark works like the day's cabbage price at a market. Cabbages differ in size, but each is priced at so much above or below the day's price. A futures contract is like booking cabbages for kimchi season three months ahead at today's price.

**Why does Korea watch Dubai?** Most of the crude Korea buys comes from the Middle East. The EIA's country analysis says over 60% of Korea's oil imports came from there in 2021. And Oman, Dubai, Saudi Arabia, Bahrain and Kuwait use the DME Oman futures price in their crude export contracts with Asian customers (DME, 2019). So much of the crude Korean refiners buy is priced at Dubai/Oman plus a differential.

## Where we start

Real prices first. These are the EIA's monthly spot averages released on December 16, 2026 ($ per barrel).

| 2026 | Jan | Feb | Mar | Apr | Jun | Oct | Nov |
|---|---|---|---|---|---|---|---|
| Brent | 66.60 | 70.89 | 103.13 | 117.29 | 85.40 | 123.93 | 95.66 |
| WTI | 60.04 | 64.51 | 91.38 | 100.32 | 84.81 | 102.07 | 89.38 |

Even on one day the benchmarks differ. For December 21, 2026, Korea National Oil Corporation's Petronet shows Brent (ICE) at $90.61, WTI (NYMEX) at $81.94 and Dubai at $83.51.

To follow these moves we build two toy markets.

1. **A toy oil market**: the price is $80 a barrel and today's volume is set to 100. Both demand and supply have an elasticity of 0.1. That is a round number close to the short-run elasticities (supply 0.11, demand −0.11) chosen by Federal Reserve Board economists Caldara, Cavallo and Iacoviello.
2. **A toy futures curve**: the nearest month is $80 and each later month is $1 dearer (contango), or $1 cheaper (backwardation).

## Step by step

One rule: **when oil is short, the price rises until buyers want less and sellers offer more, and the two match again.** Cut supply by 2 in the toy market.

::: sketch
```json
{"caption": "Cut supply by 2 in a toy oil market. With steep curves the price jumps a lot", "kind": "frames", "width": 720, "height": 460, "frames": [{"title": "start", "add": [{"id": "ax", "type": "arrow", "x": 96, "y": 384, "x2": 660, "y2": 384}, {"id": "ay", "type": "arrow", "x": 96, "y": 384, "x2": 96, "y2": 62}, {"id": "yl", "type": "text", "x": 24, "y": 30, "label": "price ($ per barrel)", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 429.5, "y": 434, "label": "volume (start = 100)", "tone": "mute", "size": 18}, {"id": "tp76", "type": "text", "x": 40, "y": 350.7, "label": "76", "tone": "mute", "size": 18}, {"id": "tp80", "type": "text", "x": 40, "y": 284, "label": "80", "tone": "mute", "size": 18}, {"id": "tp84", "type": "text", "x": 40, "y": 217.3, "label": "84", "tone": "mute", "size": 18}, {"id": "tp88", "type": "text", "x": 40, "y": 150.7, "label": "88", "tone": "mute", "size": 18}, {"id": "tp92", "type": "text", "x": 40, "y": 84, "label": "92", "tone": "mute", "size": 18}, {"id": "tq96", "type": "text", "x": 151, "y": 404, "label": "96", "tone": "mute", "size": 18}, {"id": "tq98", "type": "text", "x": 287, "y": 404, "label": "98", "tone": "mute", "size": 18}, {"id": "tq100", "type": "text", "x": 423, "y": 404, "label": "100", "tone": "mute", "size": 18}, {"id": "tq102", "type": "text", "x": 559, "y": 404, "label": "102", "tone": "mute", "size": 18}, {"id": "D", "type": "line", "x": 487, "y": 384, "x2": 334, "y2": 84, "tone": "blue"}, {"id": "S", "type": "line", "x": 385, "y": 384, "x2": 538, "y2": 84}, {"id": "lD", "type": "text", "x": 255.7, "y": 96, "label": "demand", "tone": "blue", "size": 18}, {"id": "lS", "type": "text", "x": 548, "y": 96, "label": "supply", "size": 18}, {"id": "E0", "type": "circle", "x": 436, "y": 284, "r": 7, "tone": "red", "fill": "solid"}, {"id": "le0", "type": "text", "x": 462, "y": 300, "label": "$80 · 100", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 300, "y": 30, "label": "price $80 · volume 100", "size": 19}], "note": "A toy oil market. Demand (blue) and supply (black) are both steep: a 1% higher price cuts buying by only 0.1% and adds only 0.1% of selling, so both elasticities are 0.1. The lines meet at ==$80 and volume 100==.", "guess": {"ask": "Supply falls by 2. Roughly what is the new price?", "choices": ["$80.8", "$84", "$88"], "answer": ["$88"]}}, {"title": "supply falls by 2", "add": [{"id": "S2", "type": "line", "x": 249, "y": 384, "x2": 402, "y2": 84, "tone": "red"}, {"id": "lS2", "type": "text", "x": 228.3, "y": 184, "label": "cut supply", "tone": "red", "size": 18}, {"id": "cut", "type": "arrow", "x": 396, "y": 350.7, "x2": 272, "y2": 350.7, "label": "−2", "tone": "red", "size": 18}, {"id": "short", "type": "line", "x": 304, "y": 284, "x2": 427, "y2": 284, "label": "short 2", "tone": "red", "size": 18}], "note": "One producer stops and supply falls by 2 (red line). At $80 sellers offer 98 but buyers want 100, so **2 is missing**. When something is short, buyers bid the price up."}, {"title": "new equilibrium", "remove": ["cut", "short"], "add": [{"id": "E0", "type": "circle", "x": 436, "y": 284, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "le0", "type": "text", "x": 462, "y": 300, "label": "$80 · 100", "tone": "mute", "size": 18}, {"id": "E1", "type": "circle", "x": 368, "y": 150.7, "r": 7, "tone": "red", "fill": "solid"}, {"id": "le1", "type": "text", "x": 104, "y": 132.7, "label": "$88 · 99", "tone": "red", "size": 18}, {"id": "hp", "type": "line", "x": 97, "y": 150.7, "x2": 360, "y2": 150.7, "tone": "mute"}, {"id": "vq", "type": "line", "x": 368, "y": 158.7, "x2": 368, "y2": 383, "tone": "mute"}, {"id": "st", "type": "text", "x": 300, "y": 30, "label": "price $88 (+10%) · volume 99 (−1%)", "tone": "red", "size": 19}], "note": "As the price rises, buyers want a little less and sellers offer a little more. They match again at ==$88 and 99==. Volume fell only 1%, but **the price jumped 10%**.", "guess": {"ask": "With flat curves (elasticity 1), the same cut gives…", "choices": ["$80.8", "$84", "$88"], "answer": ["$80.8"]}}, {"title": "if the market were flat", "remove": ["lD", "lS", "lS2", "le0", "E1", "le1", "hp", "vq"], "add": [{"id": "D", "type": "line", "x": 487, "y": 384, "x2": 334, "y2": 84, "tone": "mute"}, {"id": "S", "type": "line", "x": 385, "y": 384, "x2": 538, "y2": 84, "tone": "mute"}, {"id": "S2", "type": "line", "x": 249, "y": 384, "x2": 402, "y2": 84, "tone": "mute"}, {"id": "FD", "type": "line", "x": 640, "y": 324, "x2": 96, "y2": 217.3, "tone": "blue"}, {"id": "FS", "type": "line", "x": 96, "y": 350.7, "x2": 640, "y2": 244}, {"id": "FS2", "type": "line", "x": 96, "y": 324, "x2": 640, "y2": 217.3, "tone": "red"}, {"id": "lFD", "type": "text", "x": 104, "y": 195.3, "label": "demand", "tone": "blue", "size": 18}, {"id": "lFS2", "type": "text", "x": 521.3, "y": 195.3, "label": "cut supply", "tone": "red", "size": 18}, {"id": "E2", "type": "circle", "x": 368, "y": 270.7, "r": 7, "tone": "red", "fill": "solid"}, {"id": "le2", "type": "text", "x": 104, "y": 270.7, "label": "$80.8 · 99", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 300, "y": 30, "label": "price $80.8 (+1%) · volume 99 (−1%)", "tone": "red", "size": 19}], "note": "Put the same cut of 2 into flat curves (both elasticities 1). The new equilibrium is ==$80.8 and 99==. Volume falls the same 1%, but the price rises **only 1%**.", "guess": {"ask": "Which rule made 10% and 1%?", "choices": ["cut ÷ elasticity sum", "cut × elasticity sum"], "answer": ["cut ÷ elasticity sum"]}}, {"title": "summary", "remove": ["lFD", "lFS2", "st"], "add": [{"id": "FD", "type": "line", "x": 640, "y": 324, "x2": 96, "y2": 217.3, "tone": "mute"}, {"id": "FS", "type": "line", "x": 96, "y": 350.7, "x2": 640, "y2": 244, "tone": "mute"}, {"id": "FS2", "type": "line", "x": 96, "y": 324, "x2": 640, "y2": 217.3, "tone": "mute"}, {"id": "E1", "type": "circle", "x": 368, "y": 150.7, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "le1", "type": "text", "x": 104, "y": 132.7, "label": "$88 · 99", "tone": "blue", "size": 18}, {"id": "hp", "type": "line", "x": 97, "y": 150.7, "x2": 360, "y2": 150.7, "tone": "mute"}, {"id": "r1", "type": "text", "x": 300, "y": 30, "label": "steep market: 2% ÷ (0.1 + 0.1) = 10%", "tone": "blue", "size": 19}, {"id": "r2", "type": "text", "x": 300, "y": 60, "label": "flat market: 2% ÷ (1 + 1) = 1%", "tone": "red", "size": 19}], "note": "Estimate the price move as ==cut % ÷ (supply elasticity + demand elasticity)==. Steep: 2% ÷ 0.2 = **10%**. Flat: 2% ÷ 2 = 1%. In the short run, oil is the steep kind."}]}
```
:::

The black line is supply before, the red line supply after the cut, and the blue line demand. The same cut moved the steep market's price 10% and the flat market's price 1%.

Now the futures curve. Spot stays the same; watch what happens to someone who buys futures and rolls them every month.

::: sketch
```json
{"caption": "Spot stays at $80, yet a futures holder's result depends on the shape of the curve", "kind": "frames", "width": 720, "height": 480, "frames": [{"title": "contango curve", "add": [{"id": "ax", "type": "arrow", "x": 90, "y": 400, "x2": 600, "y2": 400}, {"id": "ay", "type": "arrow", "x": 90, "y": 400, "x2": 90, "y2": 144}, {"id": "yl", "type": "text", "x": 24, "y": 126, "label": "futures price ($ per barrel)", "tone": "mute", "size": 18}, {"id": "xl", "type": "text", "x": 371.3, "y": 450, "label": "months until delivery", "tone": "mute", "size": 18}, {"id": "tp76", "type": "text", "x": 40, "y": 361.7, "label": "76", "tone": "mute", "size": 18}, {"id": "tp80", "type": "text", "x": 40, "y": 285, "label": "80", "tone": "mute", "size": 18}, {"id": "tp84", "type": "text", "x": 40, "y": 208.3, "label": "84", "tone": "mute", "size": 18}, {"id": "tm1", "type": "text", "x": 142.5, "y": 420, "label": "1", "tone": "mute", "size": 18}, {"id": "tm2", "type": "text", "x": 217.5, "y": 420, "label": "2", "tone": "mute", "size": 18}, {"id": "tm3", "type": "text", "x": 292.5, "y": 420, "label": "3", "tone": "mute", "size": 18}, {"id": "tm4", "type": "text", "x": 367.5, "y": 420, "label": "4", "tone": "mute", "size": 18}, {"id": "tm5", "type": "text", "x": 442.5, "y": 420, "label": "5", "tone": "mute", "size": 18}, {"id": "tm6", "type": "text", "x": 517.5, "y": 420, "label": "6", "tone": "mute", "size": 18}, {"id": "c1", "type": "circle", "x": 147.5, "y": 285, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "c2", "type": "circle", "x": 222.5, "y": 265.8, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl2", "type": "line", "x": 147.5, "y": 285, "x2": 222.5, "y2": 265.8, "tone": "blue"}, {"id": "c3", "type": "circle", "x": 297.5, "y": 246.7, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl3", "type": "line", "x": 222.5, "y": 265.8, "x2": 297.5, "y2": 246.7, "tone": "blue"}, {"id": "c4", "type": "circle", "x": 372.5, "y": 227.5, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl4", "type": "line", "x": 297.5, "y": 246.7, "x2": 372.5, "y2": 227.5, "tone": "blue"}, {"id": "c5", "type": "circle", "x": 447.5, "y": 208.3, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl5", "type": "line", "x": 372.5, "y": 227.5, "x2": 447.5, "y2": 208.3, "tone": "blue"}, {"id": "c6", "type": "circle", "x": 522.5, "y": 189.2, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl6", "type": "line", "x": 447.5, "y": 208.3, "x2": 522.5, "y2": 189.2, "tone": "blue"}, {"id": "cname", "type": "text", "x": 536.5, "y": 189.2, "label": "contango", "tone": "blue", "size": 19}, {"id": "near", "type": "text", "x": 127.5, "y": 319, "label": "nearest month 80", "size": 18}, {"id": "buy", "type": "circle", "x": 222.5, "y": 265.8, "r": 11, "tone": "red"}, {"id": "buyl", "type": "text", "x": 240.5, "y": 287.8, "label": "bought at 81", "tone": "red", "size": 18}], "note": "A futures curve where each later month costs $1 more. That shape is ==contango==. Assume storage plus interest costs $1 a month. You buy the 2-month contract for **$81**.", "guess": {"ask": "If the curve keeps its shape, the $81 contract a month later is…", "choices": ["$79", "$80", "$81", "$82"], "answer": ["$80"]}}, {"title": "a month later", "add": [{"id": "mov", "type": "arrow", "x": 214.5, "y": 281.8, "x2": 155.5, "y2": 298, "tone": "red"}, {"id": "near", "type": "text", "x": 127.5, "y": 319, "label": "sold at 80", "tone": "red", "size": 18}, {"id": "one", "type": "text", "x": 127.5, "y": 349, "label": "−$1 per roll", "tone": "red", "size": 18}], "note": "A month later that contract is the nearest one. If the curve keeps its shape, it is worth ==$80==. The spot price never moved, yet the holder has **lost $1**."}, {"title": "roll five times", "add": [{"id": "st1", "type": "text", "x": 24, "y": 30, "label": "spot: $80 → $80 (0%)", "size": 19}, {"id": "st2", "type": "text", "x": 24, "y": 60, "label": "rolling in contango: 5 rolls, −$5 (−6.2%)", "tone": "blue", "size": 19}], "note": "Before delivery you sell it and buy the 2-month contract again at $81. That is a roll. Five rolls make **−$5**, −6.2% of the $81 you paid. Spot is ==still 0%==.", "guess": {"ask": "On a downward curve, a contract bought at $79 a month later is…", "choices": ["$78", "$79", "$80"], "answer": ["$80"]}}, {"title": "backwardation curve", "remove": ["st1", "st2"], "add": [{"id": "c1", "type": "circle", "x": 147.5, "y": 285, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "c2", "type": "circle", "x": 222.5, "y": 265.8, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "cl2", "type": "line", "x": 147.5, "y": 285, "x2": 222.5, "y2": 265.8, "tone": "mute"}, {"id": "c3", "type": "circle", "x": 297.5, "y": 246.7, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "cl3", "type": "line", "x": 222.5, "y": 265.8, "x2": 297.5, "y2": 246.7, "tone": "mute"}, {"id": "c4", "type": "circle", "x": 372.5, "y": 227.5, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "cl4", "type": "line", "x": 297.5, "y": 246.7, "x2": 372.5, "y2": 227.5, "tone": "mute"}, {"id": "c5", "type": "circle", "x": 447.5, "y": 208.3, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "cl5", "type": "line", "x": 372.5, "y": 227.5, "x2": 447.5, "y2": 208.3, "tone": "mute"}, {"id": "c6", "type": "circle", "x": 522.5, "y": 189.2, "r": 5, "tone": "mute", "fill": "solid"}, {"id": "cl6", "type": "line", "x": 447.5, "y": 208.3, "x2": 522.5, "y2": 189.2, "tone": "mute"}, {"id": "cname", "type": "text", "x": 536.5, "y": 189.2, "label": "contango", "tone": "mute", "size": 19}, {"id": "b1", "type": "circle", "x": 147.5, "y": 285, "r": 5, "tone": "red", "fill": "solid"}, {"id": "b2", "type": "circle", "x": 222.5, "y": 304.2, "r": 5, "tone": "red", "fill": "solid"}, {"id": "bl2", "type": "line", "x": 147.5, "y": 285, "x2": 222.5, "y2": 304.2, "tone": "red"}, {"id": "b3", "type": "circle", "x": 297.5, "y": 323.3, "r": 5, "tone": "red", "fill": "solid"}, {"id": "bl3", "type": "line", "x": 222.5, "y": 304.2, "x2": 297.5, "y2": 323.3, "tone": "red"}, {"id": "b4", "type": "circle", "x": 372.5, "y": 342.5, "r": 5, "tone": "red", "fill": "solid"}, {"id": "bl4", "type": "line", "x": 297.5, "y": 323.3, "x2": 372.5, "y2": 342.5, "tone": "red"}, {"id": "b5", "type": "circle", "x": 447.5, "y": 361.7, "r": 5, "tone": "red", "fill": "solid"}, {"id": "bl5", "type": "line", "x": 372.5, "y": 342.5, "x2": 447.5, "y2": 361.7, "tone": "red"}, {"id": "b6", "type": "circle", "x": 522.5, "y": 380.8, "r": 5, "tone": "red", "fill": "solid"}, {"id": "bl6", "type": "line", "x": 447.5, "y": 361.7, "x2": 522.5, "y2": 380.8, "tone": "red"}, {"id": "bname", "type": "text", "x": 536.5, "y": 380.8, "label": "backwardation", "tone": "red", "size": 19}, {"id": "buy", "type": "circle", "x": 222.5, "y": 304.2, "r": 11, "tone": "red"}, {"id": "buyl", "type": "text", "x": 240.5, "y": 282.2, "label": "bought at 79", "tone": "red", "size": 18}, {"id": "mov", "type": "arrow", "x": 214.5, "y": 288.2, "x2": 155.5, "y2": 272, "tone": "red"}, {"id": "near", "type": "text", "x": 127.5, "y": 251, "label": "sold at 80", "tone": "red", "size": 18}, {"id": "one", "type": "text", "x": 127.5, "y": 221, "label": "+$1 per roll", "tone": "red", "size": 18}], "note": "Now a curve where each later month is $1 cheaper: ==backwardation==. Buy the 2-month contract at $79; a month later it is the nearest month and worth **$80**. +$1 per roll."}, {"title": "summary", "remove": ["buy", "buyl", "mov", "near", "one"], "add": [{"id": "c1", "type": "circle", "x": 147.5, "y": 285, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "c2", "type": "circle", "x": 222.5, "y": 265.8, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl2", "type": "line", "x": 147.5, "y": 285, "x2": 222.5, "y2": 265.8, "tone": "blue"}, {"id": "c3", "type": "circle", "x": 297.5, "y": 246.7, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl3", "type": "line", "x": 222.5, "y": 265.8, "x2": 297.5, "y2": 246.7, "tone": "blue"}, {"id": "c4", "type": "circle", "x": 372.5, "y": 227.5, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl4", "type": "line", "x": 297.5, "y": 246.7, "x2": 372.5, "y2": 227.5, "tone": "blue"}, {"id": "c5", "type": "circle", "x": 447.5, "y": 208.3, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl5", "type": "line", "x": 372.5, "y": 227.5, "x2": 447.5, "y2": 208.3, "tone": "blue"}, {"id": "c6", "type": "circle", "x": 522.5, "y": 189.2, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "cl6", "type": "line", "x": 447.5, "y": 208.3, "x2": 522.5, "y2": 189.2, "tone": "blue"}, {"id": "cname", "type": "text", "x": 536.5, "y": 189.2, "label": "contango", "tone": "blue", "size": 19}, {"id": "st1", "type": "text", "x": 24, "y": 30, "label": "spot: $80 → $80 (0%)", "size": 19}, {"id": "st2", "type": "text", "x": 24, "y": 60, "label": "rolling in contango: 5 rolls, −$5 (−6.2%)", "tone": "blue", "size": 19}, {"id": "st3", "type": "text", "x": 24, "y": 90, "label": "rolling in backwardation: 5 rolls, +$5 (+6.3%)", "tone": "red", "size": 19}], "note": "Spot stayed at $80 in both cases. Yet the futures holder made ==−$5== in contango and **+$5** in backwardation. A futures position depends on the curve's shape, not just on the oil price."}]}
```
:::

The red circle is the contract bought; the red arrow shows where that contract sits a month later. In contango the arrow points down, in backwardation up.

## Why it works

1. **In the short run supply is slow.** Oil fields and shipping routes can't be expanded in a few weeks. The EIA says OPEC members hold the world's entire spare capacity. When that spare is small, the supply curve gets steeper.
2. **In the short run demand is slow too.** Commuting, freight and heating are hard to cut right away when prices rise. So the demand curve is steep as well.
3. **When both are slow, the price has to move a lot.** If supply drops 2%, each 1% price rise closes only 0.1% from buyers plus 0.1% from sellers, 0.2% in total. Closing 2% takes a 10% rise. So **price change ≈ cut % ÷ (supply elasticity + demand elasticity)**.
4. **Inventories and spare capacity are buffers.** Releasing stored oil or switching on idle capacity makes supply less steep. The EIA likewise says that a supply disruption hits prices harder when spare capacity and inventories are low.
5. **Storage ties the futures curve to spot.** If a far month costs more than spot + storage + interest, you can buy now, store, and sell the far month for a sure profit. So when inventories are ample, contango widens up to that cost. When inventories are short, a barrel in hand now is worth more and near months get dearer (backwardation). The EIA explains that the larger the gap between the 12-month and 1-month futures, the stronger the reason to build inventories.
6. **What moves demand and supply.** On the demand side, economic growth is the biggest force, and seasons matter. In the EIA's account, U.S. gasoline prices rise through spring and peak in late summer, and severe cold lifts heating oil prices. On the supply side there are OPEC+ production targets and production outside OPEC, such as U.S. shale oil, that reacts faster to prices. The EIA says 65% of the world's crude came from outside OPEC in 2024.
7. **The dollar plays a part.** Oil is priced in dollars. The EIA notes that the dollar's value and oil prices have mostly moved in opposite directions over recent decades: a weaker dollar makes oil feel cheaper outside the U.S., demand rises, and that pushes the dollar price up. Since the shale boom they have sometimes moved together.

::: why
Oil is something you can't make more of right away and can't use less of right away. So when supply slips even a little, the price must rise a lot before buyers back off.
:::

## What this assumes

::: assume
The supply-cut picture is a model. It assumes one world oil price, straight-line curves, fixed elasticities, no buffers such as inventories or idle capacity, and everything else unchanged. An elasticity of 0.1 is a rounded version of estimates that differ between studies. The meta-analysis values Caldara and colleagues collected are 0.13 for supply and −0.13 for demand, and one study puts supply elasticity as low as 0.02. The futures picture uses illustration numbers and assumes the curve keeps its shape a month later.
:::

**Does real data agree?** Put March 2026 into the toy rule. World consumption is estimated from EIA figures (20.9 million barrels a day through Hormuz is about 20% of world consumption).

```python
brent = {"Feb": 70.89, "Mar": 103.13, "Apr": 117.29}   # EIA Brent spot monthly average, $ per barrel
print(f"Feb -> Mar: {brent['Mar'] / brent['Feb'] - 1:+.1%}")
print(f"Feb -> Apr: {brent['Apr'] / brent['Feb'] - 1:+.1%}")

world = 20.9 / 0.20     # Hormuz flow (million b/d, first half of 2025) / share of world consumption
cut = 7.5 / world       # March 2026 shut-ins by six Gulf producers (million b/d)
print(f"world consumption estimate: {world:.1f} million b/d, share lost: {cut:.1%}")
print(f"price rise by the toy rule (/ 0.2): {cut / 0.2:+.0%}")
```

Output

```text
Feb -> Mar: +45.5%
Feb -> Apr: +65.5%
world consumption estimate: 104.5 million b/d, share lost: 7.2%
price rise by the toy rule (/ 0.2): +36%
```

The toy rule says +36%; the real monthly averages rose +45% (March) and +65% (April). The order of magnitude matches. But don't measure elasticity from this comparison: in the meantime inventories were released, rerouted shipping appeared, demand fell, and fear of worse to come was priced in as well. The EIA estimates that shut-ins peaked at 10.9 million barrels a day in May and fell to 3.2 million in November. Over the same months Brent came down from $123.93 in October to $95.66 in November.

**Other explanations**

- **Demand shocks**: the 2016 study by Caldara and colleagues found that supply shocks explain about half of oil price swings and world activity (demand) shocks about a third. When the economy cools, oil can fall with supply unchanged.
- **Expectations and risk premium**: futures prices already contain worry about future disruptions. The EIA explains that rising futures prices can lead producers to bring output forward, which changes today's supply, demand and spot price too.
- **The dollar and financial flows**: with the same supply and demand, the dollar's value and investor money can still move the dollar price of oil.

## Where it breaks

- **Benchmarks differ.** On Petronet's December 21, 2026 figures, Brent was $7.10 above Dubai and $8.67 above WTI. Check which benchmark an article means by "oil".
- **Spot and futures can split far apart.** The EIA says the gap between Brent spot and the nearest futures is usually small, yet in early April 2026 spot was more than $25 a barrel higher. Oil in hand right then was extremely scarce.
- **Prices can go below zero.** On April 20, 2020, WTI futures traded as low as −$40.32 a barrel, the first negative price since trading began in 1983. Cushing's tanks held 60 of 76 million barrels of working capacity on April 17, and holding to expiry meant taking real barrels. With nowhere to store them, people paid to get rid of contracts.
- **Oil can rise while a futures investment loses.** Rolling in contango loses on every roll even with spot unchanged. Products built from oil futures can perform differently from the oil price chart.
- **Elasticity grows with time.** Over years, people change cars and new fields are developed. The toy rule fits shocks lasting weeks to months.
- **Don't mix monthly averages and daily prices.** Monthly averages flatten day-to-day spikes.

Redo the pictures' arithmetic in code: three elasticity pairs and two rolls.

```python
def shock(es, ed, cut=2.0, p0=80.0, q0=100.0):
    bs = es * q0 / p0          # extra barrels offered per $1
    bd = ed * q0 / p0          # barrels no longer bought per $1
    dp = cut / (bs + bd)       # the price rises until both sides close the gap of 2
    return p0 + dp, q0 - bd * dp

for es, ed in [(0.1, 0.1), (0.1, 0.5), (1.0, 1.0)]:
    p, q = shock(es, ed)
    print(f"supply elasticity {es}, demand elasticity {ed}: ${p:.1f} ({p / 80 - 1:+.1%}), volume {q:.1f}")

def roll(curve, times):
    # assume the curve keeps its shape: buy month 2, sell a month later at month 1's price
    return sum(curve[0] - curve[1] for _ in range(times))

print("contango, 5 rolls:", roll([80, 81, 82, 83, 84, 85], 5), "dollars")
print("backwardation, 5 rolls:", roll([80, 79, 78, 77, 76, 75], 5), "dollars")
```

Output

```text
supply elasticity 0.1, demand elasticity 0.1: $88.0 (+10.0%), volume 99.0
supply elasticity 0.1, demand elasticity 0.5: $82.7 (+3.3%), volume 98.3
supply elasticity 1.0, demand elasticity 1.0: $80.8 (+1.0%), volume 99.0
contango, 5 rolls: -5 dollars
backwardation, 5 rolls: 5 dollars
```

Make demand only a little less sluggish (0.5) and the price rise drops from 10% to 3.3%. The sum of the two elasticities sets how much the price swings.

## Compared with

:::: compare
::: col
**Oil futures: a thing that costs money to store**

Buying now and holding costs storage and interest, so a far month can't easily cost more than spot + storage + interest. When inventories are short, near months can still get dearer, whatever that upper limit says.
:::
::: col
**Currency futures: money that earns interest**

Holding dollars earns dollar interest and gives up won interest, so the futures exchange rate differs from spot by the interest-rate gap (interest rate parity). Oil earns no interest while you hold it; it costs storage instead.
:::
::::

Against the tteokbokki shop (elasticity page): when tteokbokki gets dearer, customers switch to another dish. Oil has almost no such substitute in the short run, so the same 1% price change moves the quantity far less.

## Check yourself

::: check
In a market with supply elasticity 0.05 and demand elasticity 0.05, supply falls 1%. By how much does the price rise? Explain why in your own words.

About 10%. Each 1% price rise closes only 0.05% from buyers plus 0.05% from sellers, 0.1% in total. Closing the missing 1% takes a 10% rise.
:::

::: check
In April 2020 WTI fell below zero. How can the price of the same oil turn negative?

Holding WTI futures to expiry means taking real barrels at Cushing. With the tanks almost full, holders with nowhere to put the oil had to pay someone to take the contract. The price included the value of a place to store it.
:::

::: check
Rebuild it without looking: on a contango curve 80, 81, 82, …, write three lines of a table where you buy the 2nd month and roll every month. With spot staying at $80, what do three rolls make?

Bought 81 → sold 80 (−1), bought 81 → sold 80 (−1), bought 81 → sold 80 (−1): −$3 for three rolls. Spot is unchanged at 0%.
:::

::: check
In two sentences, explain why Korean news quotes Dubai crude more often than Brent.

Most of the crude Korea buys comes from the Middle East. Middle Eastern producers price their sales to Asia off Dubai/Oman, so what Korea actually pays follows the Dubai price.
:::
