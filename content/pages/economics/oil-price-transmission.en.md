---
{
  "title": "How Oil Prices Reach Inflation, Currencies and Stocks",
  "summary": "Follow a dollar oil price through the exchange rate into fuel prices, inflation, the current account, sector profits and interest rates."
}
---
## Why bother?

If the world oil price jumps 65%, do pump prices and inflation jump 65% too?

Between February and April 2026, Brent's monthly average rose 65.5%, from $70.89 to $117.29. Yet Korea's consumer price index for petroleum products rose 19.1% over the same two months, and overall inflation (against a year earlier) moved from 2.0% to 2.6%. One shock, but it looks a different size at each step.

Oil doesn't stop at one place; it spreads along several paths. It meets the exchange rate and becomes a won price, passes taxes and margins to become a pump price, and gets mixed into the consumer price basket. For the country as a whole, the import bill grows and touches the current account and the exchange rate, sector profits split, and finally the central bank answers with interest rates. Knowing these paths lets you read how an "oil price spike" headline reaches your shopping basket and your loan rate.

## Names first

- **Pass-through**: how much of a cost change moves into the next price. If costs rise 10% and the selling price rises 5%, pass-through is 50%.
- **Oil price in won**: dollar oil price × won per dollar. When both rise, the effects multiply.
- **Specific tax**: a tax on quantity rather than value. Korea's gasoline fuel tax is a fixed amount per liter. Government figures put it at ₩820 a liter including value-added tax, cut by 15% to ₩698 from December 1, 2026 to January 31, 2027.
- **Value-added tax (VAT)**: a 10% tax on the selling price.
- **Weight and contribution**: the weight is an item's share of the price basket. Petroleum products are 4.66% (2022 basis, Korea's industry ministry). The contribution is how many percentage points the item adds to overall inflation: roughly weight × the item's price change.
- **Headline and core inflation**: headline includes every item. Core leaves out items that swing a lot. The Bank of Korea's statements use the index excluding food and energy as core inflation.
- **First-round and second-round effects**: the first round is inflation rising because fuel itself got dearer. The second round is that spreading into transport costs, other prices, wage demands and the belief that "prices will keep rising".
- **Terms of trade**: how many imports one unit of exports can buy. The Bank of Korea's net barter terms of trade index divides export prices by import prices.
- **Current account**: the sum of goods, services and income traded with other countries. Crude imports sit in the goods account, on the import side.
- **Refining margin**: the price of petroleum products minus the price of crude. It sets a refiner's profit.
- **Fuel hedging**: locking in future fuel costs with contracts such as futures. The EIA gives airlines as an example.
- **Inflation target**: the Bank of Korea aims at 2% consumer price inflation and runs policy so inflation approaches it over the medium term.

Think of watering terraced rice paddies. Even if water gushes into the top paddy (the crude price), each paddy already holds water of its own (taxes and margins), so the change in water level gets smaller as you go down.

## Where we start

The start is February 2026's averages, and the event is the change to April's averages. Real numbers and assumed numbers are kept apart.

| Item | Value | Source |
|---|---|---|
| Brent monthly average | Feb $70.89 → Apr $117.29 | EIA |
| Won per dollar, monthly average | Feb ₩1,449.32 → Apr ₩1,487.39 | Bank of Korea ECOS |
| One barrel | 158.9873 L | National Institute of Standards and Technology (NIST) |
| Gasoline fuel tax | ₩820 a liter (incl. VAT, before the cut) | Korea policy briefing |
| Refining, distribution and station share | ₩300 a liter | **assumption** |
| Petroleum products' CPI weight | 4.66% (2022 basis) | Korea's industry ministry |
| Crude imports | about 2.6 million barrels a day (2021) | EIA |

The pump price is a toy model: "(crude per liter + ₩300) × 1.1 + ₩820". Real gasoline wholesale prices follow international product prices rather than crude, so the model is there to show the path.

## Step by step

Four rules: **multiply by the exchange rate, divide into liters, add the fixed shares (tax and margin), and multiply by the basket weight.**

::: sketch
```json
{"caption": "Brent from February to April 2026 (real averages), turned into won, a toy pump price, prices and the import bill", "kind": "frames", "width": 760, "height": 500, "frames": [{"title": "Feb average", "add": [{"id": "hb", "type": "text", "x": 330, "y": 40, "label": "Feb average", "tone": "mute", "size": 18}, {"id": "ha", "type": "text", "x": 516, "y": 40, "label": "Apr average", "tone": "mute", "size": 18}, {"id": "l0", "type": "text", "x": 24, "y": 106, "label": "Brent ($/barrel)", "size": 18}, {"id": "b0", "type": "box", "x": 320, "y": 86, "w": 160, "h": 40, "label": "70.89", "size": 18}, {"id": "l1", "type": "text", "x": 24, "y": 160, "label": "won per dollar", "size": 18}, {"id": "b1", "type": "box", "x": 320, "y": 140, "w": 160, "h": 40, "label": "1,449.32", "size": 18}, {"id": "l2", "type": "text", "x": 24, "y": 214, "label": "oil in won (₩/barrel)", "size": 18}, {"id": "b2", "type": "box", "x": 320, "y": 194, "w": 160, "h": 40, "label": "102,742", "size": 18}, {"id": "l3", "type": "text", "x": 24, "y": 268, "label": "crude (₩/liter)", "size": 18}, {"id": "b3", "type": "box", "x": 320, "y": 248, "w": 160, "h": 40, "label": "646", "size": 18}, {"id": "l4", "type": "text", "x": 24, "y": 322, "label": "gasoline (model, ₩/L)", "size": 18}, {"id": "b4", "type": "box", "x": 320, "y": 302, "w": 160, "h": 40, "label": "1,861", "size": 18}], "note": "Start from February 2026 averages. Brent ==$70.89== × ₩1,449.32 per dollar = ₩102,742 a barrel. Divide by one barrel (about 158.99 L): crude costs ₩646 a liter. Gasoline is worked out with a toy model.", "guess": {"ask": "Brent rises 65.5%. Oil in won rises…", "choices": ["less than 65.5%", "exactly 65.5%", "more than 65.5%"], "answer": ["more than 65.5%"]}}, {"title": "dollar price", "add": [{"id": "r0", "type": "arrow", "x": 486, "y": 106, "x2": 500, "y2": 106, "tone": "mute"}, {"id": "a0", "type": "box", "x": 506, "y": 86, "w": 240, "h": 40, "label": "117.29 (+65.5%)", "tone": "red", "fill": "hachure", "size": 18}], "note": "Brent averaged **$117.29** in April, ==65.5%== above February."}, {"title": "add the exchange rate", "add": [{"id": "a0", "type": "box", "x": 506, "y": 86, "w": 240, "h": 40, "label": "117.29 (+65.5%)", "size": 18}, {"id": "r1", "type": "arrow", "x": 486, "y": 160, "x2": 500, "y2": 160, "tone": "mute"}, {"id": "a1", "type": "box", "x": 506, "y": 140, "w": 240, "h": 40, "label": "1,487.39 (+2.6%)", "tone": "red", "fill": "hachure", "size": 18}, {"id": "r2", "type": "arrow", "x": 486, "y": 214, "x2": 500, "y2": 214, "tone": "mute"}, {"id": "a2", "type": "box", "x": 506, "y": 194, "w": 240, "h": 40, "label": "174,456 (+69.8%)", "tone": "red", "fill": "hachure", "size": 18}], "note": "Over the same two months the won fell: ₩1,487.39 per dollar, **2.6%** more. The two multiplications stack, so oil in won rose 1.655 × 1.026 − 1 = ==69.8%==."}, {"title": "per liter", "add": [{"id": "a1", "type": "box", "x": 506, "y": 140, "w": 240, "h": 40, "label": "1,487.39 (+2.6%)", "size": 18}, {"id": "a2", "type": "box", "x": 506, "y": 194, "w": 240, "h": 40, "label": "174,456 (+69.8%)", "size": 18}, {"id": "r3", "type": "arrow", "x": 486, "y": 268, "x2": 500, "y2": 268, "tone": "mute"}, {"id": "a3", "type": "box", "x": 506, "y": 248, "w": 240, "h": 40, "label": "1,097 (+451)", "tone": "red", "fill": "hachure", "size": 18}], "note": "Divide the barrel price by 158.99 L: crude goes from ₩646 to **₩1,097** a liter, ==₩451 more== per liter.", "guess": {"ask": "By how much does the model pump price rise?", "choices": ["about 27%", "about 50%", "about 70%"], "answer": ["about 27%"]}}, {"title": "pump price", "add": [{"id": "a3", "type": "box", "x": 506, "y": 248, "w": 240, "h": 40, "label": "1,097 (+451)", "size": 18}, {"id": "r4", "type": "arrow", "x": 486, "y": 322, "x2": 500, "y2": 322, "tone": "mute"}, {"id": "a4", "type": "box", "x": 506, "y": 302, "w": 240, "h": 40, "label": "2,357 (+26.7%)", "tone": "red", "fill": "hachure", "size": 18}], "note": "The gasoline model: tax (₩820 a liter incl. VAT) and the refining/distribution share (₩300, assumed) stay fixed; the extra ₩451 gets 10% VAT, so the pump price rises **₩496**: ₩1,861 → ₩2,357, ==26.7%==.", "guess": {"ask": "Weight 4.66%. The first-round effect on prices is…", "choices": ["about 0.1 pp", "about 1.2 pp", "about 27 pp"], "answer": ["about 1.2 pp"]}}, {"title": "into prices", "add": [{"id": "l5", "type": "text", "x": 24, "y": 376, "label": "first-round CPI effect", "size": 18}, {"id": "b5", "type": "box", "x": 320, "y": 356, "w": 160, "h": 40, "label": "base", "size": 18}, {"id": "a4", "type": "box", "x": 506, "y": 302, "w": 240, "h": 40, "label": "2,357 (+26.7%)", "size": 18}, {"id": "r5", "type": "arrow", "x": 486, "y": 376, "x2": 500, "y2": 376, "tone": "mute"}, {"id": "a5", "type": "box", "x": 506, "y": 356, "w": 240, "h": 40, "label": "+1.24 pp", "tone": "red", "fill": "hachure", "size": 18}], "note": "Petroleum products are ==4.66%== of the consumer price basket (2022 basis). If they rise 26.7%, all prices rise 4.66% × 26.7% = **about 1.24 percentage points**. That's the first-round effect, before anything spreads to wages or other prices."}, {"title": "the country's bill", "add": [{"id": "l6", "type": "text", "x": 24, "y": 430, "label": "crude import bill (year)", "size": 18}, {"id": "b6", "type": "box", "x": 320, "y": 410, "w": 160, "h": 40, "label": "$67.3bn", "size": 18}, {"id": "a5", "type": "box", "x": 506, "y": 356, "w": 240, "h": 40, "label": "+1.24 pp", "size": 18}, {"id": "r6", "type": "arrow", "x": 486, "y": 430, "x2": 500, "y2": 430, "tone": "mute"}, {"id": "a6", "type": "box", "x": 506, "y": 410, "w": 240, "h": 40, "label": "$111.3bn (+44.0bn)", "tone": "red", "fill": "hachure", "size": 18}], "note": "Now the country's bill. Assume 2.6 million barrels a day (2021 imports) for a whole year: the crude import bill grows by **$44bn**. That's over a third of Korea's 2025 current account surplus ($123.05bn)."}, {"title": "summary", "add": [{"id": "a0", "type": "box", "x": 506, "y": 86, "w": 240, "h": 40, "label": "117.29 (+65.5%)", "tone": "blue", "size": 18}, {"id": "a2", "type": "box", "x": 506, "y": 194, "w": 240, "h": 40, "label": "174,456 (+69.8%)", "tone": "blue", "size": 18}, {"id": "a4", "type": "box", "x": 506, "y": 302, "w": 240, "h": 40, "label": "2,357 (+26.7%)", "tone": "blue", "size": 18}, {"id": "a5", "type": "box", "x": 506, "y": 356, "w": 240, "h": 40, "label": "+1.24 pp", "tone": "blue", "size": 18}, {"id": "a6", "type": "box", "x": 506, "y": 410, "w": 240, "h": 40, "label": "$111.3bn (+44.0bn)", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 470, "label": "+65.5% → +69.8% → +26.7% → prices +1.24 pp", "tone": "blue", "size": 20}], "note": "One shock looks different at each step: ==65.5%== in dollars, 69.8% in won, 26.7% at the pump (model), and **1.24 points** on prices. Taxes and margins are fixed amounts, so the percentages shrink."}]}
```
:::

Red cells changed at this step; blue cells are the four numbers compared at the end. Watch the percentage shrink at each step.

What did 2026 actually look like? Fill in one month per row.

::: sketch
```json
{"caption": "2026 for real: oil moved petroleum prices first, all prices a little, and core prices slowly", "kind": "frames", "width": 760, "height": 470, "frames": [{"title": "February", "add": [{"id": "h0", "type": "text", "x": 24, "y": 40, "label": "2026", "tone": "mute", "size": 18}, {"id": "h1", "type": "text", "x": 140, "y": 40, "label": "Brent ($)", "tone": "mute", "size": 18}, {"id": "h2", "type": "text", "x": 262, "y": 40, "label": "petroleum", "tone": "mute", "size": 18}, {"id": "h3", "type": "text", "x": 384, "y": 40, "label": "all items", "tone": "mute", "size": 18}, {"id": "h4", "type": "text", "x": 506, "y": 40, "label": "core", "tone": "mute", "size": 18}, {"id": "h5", "type": "text", "x": 628, "y": 40, "label": "base rate", "tone": "mute", "size": 18}, {"id": "hl", "type": "line", "x": 24, "y": 64, "x2": 736, "y2": 64, "tone": "mute"}, {"id": "foot", "type": "text", "x": 24, "y": 444, "label": "vs a year earlier · core leaves out food and energy", "tone": "mute", "size": 18}, {"id": "c0_0", "type": "text", "x": 24, "y": 96, "label": "Feb", "tone": "red", "size": 19}, {"id": "c0_1", "type": "text", "x": 140, "y": 96, "label": "70.89", "tone": "red", "size": 19}, {"id": "c0_2", "type": "text", "x": 262, "y": 96, "label": "−2.4%", "tone": "red", "size": 19}, {"id": "c0_3", "type": "text", "x": 384, "y": 96, "label": "+2.0%", "tone": "red", "size": 19}, {"id": "c0_4", "type": "text", "x": 506, "y": 96, "label": "+2.3%", "tone": "red", "size": 19}, {"id": "c0_5", "type": "text", "x": 628, "y": 96, "label": "2.50%", "tone": "red", "size": 19}], "note": "February is before the shock. Brent is $70.89, petroleum prices are **2.4% lower** than a year earlier, all prices are up ==2.0%== and core prices 2.3%. The base rate is 2.50%."}, {"title": "March", "add": [{"id": "c0_0", "type": "text", "x": 24, "y": 96, "label": "Feb", "size": 19}, {"id": "c0_1", "type": "text", "x": 140, "y": 96, "label": "70.89", "size": 19}, {"id": "c0_2", "type": "text", "x": 262, "y": 96, "label": "−2.4%", "size": 19}, {"id": "c0_3", "type": "text", "x": 384, "y": 96, "label": "+2.0%", "size": 19}, {"id": "c0_4", "type": "text", "x": 506, "y": 96, "label": "+2.3%", "size": 19}, {"id": "c0_5", "type": "text", "x": 628, "y": 96, "label": "2.50%", "size": 19}, {"id": "c1_0", "type": "text", "x": 24, "y": 140, "label": "Mar", "tone": "red", "size": 19}, {"id": "c1_1", "type": "text", "x": 140, "y": 140, "label": "103.13", "tone": "red", "size": 19}, {"id": "c1_2", "type": "text", "x": 262, "y": 140, "label": "+9.9%", "tone": "red", "size": 19}, {"id": "c1_3", "type": "text", "x": 384, "y": 140, "label": "+2.2%", "tone": "red", "size": 19}, {"id": "c1_4", "type": "text", "x": 506, "y": 140, "label": "+2.2%", "tone": "red", "size": 19}, {"id": "c1_5", "type": "text", "x": 628, "y": 140, "label": "2.50%", "tone": "red", "size": 19}], "note": "In March the Strait of Hormuz closed and Brent reached $103.13. Petroleum prices flipped to **+9.9%** in a month. All prices moved only a little, to ==2.2%==."}, {"title": "April", "add": [{"id": "c1_0", "type": "text", "x": 24, "y": 140, "label": "Mar", "size": 19}, {"id": "c1_1", "type": "text", "x": 140, "y": 140, "label": "103.13", "size": 19}, {"id": "c1_2", "type": "text", "x": 262, "y": 140, "label": "+9.9%", "size": 19}, {"id": "c1_3", "type": "text", "x": 384, "y": 140, "label": "+2.2%", "size": 19}, {"id": "c1_4", "type": "text", "x": 506, "y": 140, "label": "+2.2%", "size": 19}, {"id": "c1_5", "type": "text", "x": 628, "y": 140, "label": "2.50%", "size": 19}, {"id": "c2_0", "type": "text", "x": 24, "y": 184, "label": "Apr", "tone": "red", "size": 19}, {"id": "c2_1", "type": "text", "x": 140, "y": 184, "label": "117.29", "tone": "red", "size": 19}, {"id": "c2_2", "type": "text", "x": 262, "y": 184, "label": "+21.9%", "tone": "red", "size": 19}, {"id": "c2_3", "type": "text", "x": 384, "y": 184, "label": "+2.6%", "tone": "red", "size": 19}, {"id": "c2_4", "type": "text", "x": 506, "y": 184, "label": "+2.2%", "tone": "red", "size": 19}, {"id": "c2_5", "type": "text", "x": 628, "y": 184, "label": "2.50%", "tone": "red", "size": 19}], "note": "In April petroleum is **+21.9%** yet all prices are ==2.6%==, because petroleum products weigh 4.66%. The government estimated its price cap lowered April inflation by 1.2 points. Core stays at 2.2%.", "guess": {"ask": "Will May inflation (all items) pass 3%?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "May", "add": [{"id": "c2_0", "type": "text", "x": 24, "y": 184, "label": "Apr", "size": 19}, {"id": "c2_1", "type": "text", "x": 140, "y": 184, "label": "117.29", "size": 19}, {"id": "c2_2", "type": "text", "x": 262, "y": 184, "label": "+21.9%", "size": 19}, {"id": "c2_3", "type": "text", "x": 384, "y": 184, "label": "+2.6%", "size": 19}, {"id": "c2_4", "type": "text", "x": 506, "y": 184, "label": "+2.2%", "size": 19}, {"id": "c2_5", "type": "text", "x": 628, "y": 184, "label": "2.50%", "size": 19}, {"id": "c3_0", "type": "text", "x": 24, "y": 228, "label": "May", "tone": "red", "size": 19}, {"id": "c3_1", "type": "text", "x": 140, "y": 228, "label": "107.14", "tone": "red", "size": 19}, {"id": "c3_2", "type": "text", "x": 262, "y": 228, "label": "+24.2%", "tone": "red", "size": 19}, {"id": "c3_3", "type": "text", "x": 384, "y": 228, "label": "+3.1%", "tone": "red", "size": 19}, {"id": "c3_4", "type": "text", "x": 506, "y": 228, "label": "+2.5%", "tone": "red", "size": 19}, {"id": "c3_5", "type": "text", "x": 628, "y": 228, "label": "2.50%", "tone": "red", "size": 19}], "note": "In May all prices pass 3%: **3.1%**. Core starts rising too, to 2.5%. The base rate is still ==2.50%==: the Bank of Korea waited and watched.", "guess": {"ask": "Oil falls in July. Core inflation…", "choices": ["falls", "rises further"], "answer": ["rises further"]}}, {"title": "July", "add": [{"id": "c3_0", "type": "text", "x": 24, "y": 228, "label": "May", "size": 19}, {"id": "c3_1", "type": "text", "x": 140, "y": 228, "label": "107.14", "size": 19}, {"id": "c3_2", "type": "text", "x": 262, "y": 228, "label": "+24.2%", "size": 19}, {"id": "c3_3", "type": "text", "x": 384, "y": 228, "label": "+3.1%", "size": 19}, {"id": "c3_4", "type": "text", "x": 506, "y": 228, "label": "+2.5%", "size": 19}, {"id": "c3_5", "type": "text", "x": 628, "y": 228, "label": "2.50%", "size": 19}, {"id": "c4_0", "type": "text", "x": 24, "y": 272, "label": "Jul", "tone": "red", "size": 19}, {"id": "c4_1", "type": "text", "x": 140, "y": 272, "label": "83.76", "tone": "red", "size": 19}, {"id": "c4_2", "type": "text", "x": 262, "y": 272, "label": "+15.5%", "tone": "red", "size": 19}, {"id": "c4_3", "type": "text", "x": 384, "y": 272, "label": "+2.8%", "tone": "red", "size": 19}, {"id": "c4_4", "type": "text", "x": 506, "y": 272, "label": "+2.6%", "tone": "red", "size": 19}, {"id": "c4_5", "type": "text", "x": 628, "y": 272, "label": "2.75%", "tone": "red", "size": 19}], "note": "In July Brent fell to $83.76 and petroleum inflation eased to 15.5%. But core rose further to **2.6%**. That month the Bank of Korea raised the base rate to ==2.75%==."}, {"title": "September", "add": [{"id": "c4_0", "type": "text", "x": 24, "y": 272, "label": "Jul", "size": 19}, {"id": "c4_1", "type": "text", "x": 140, "y": 272, "label": "83.76", "size": 19}, {"id": "c4_2", "type": "text", "x": 262, "y": 272, "label": "+15.5%", "size": 19}, {"id": "c4_3", "type": "text", "x": 384, "y": 272, "label": "+2.8%", "size": 19}, {"id": "c4_4", "type": "text", "x": 506, "y": 272, "label": "+2.6%", "size": 19}, {"id": "c4_5", "type": "text", "x": 628, "y": 272, "label": "2.75%", "size": 19}, {"id": "c5_0", "type": "text", "x": 24, "y": 316, "label": "Sep", "tone": "red", "size": 19}, {"id": "c5_1", "type": "text", "x": 140, "y": 316, "label": "114.16", "tone": "red", "size": 19}, {"id": "c5_2", "type": "text", "x": 262, "y": 316, "label": "+14.8%", "tone": "red", "size": 19}, {"id": "c5_3", "type": "text", "x": 384, "y": 316, "label": "+2.9%", "tone": "red", "size": 19}, {"id": "c5_4", "type": "text", "x": 506, "y": 316, "label": "+2.8%", "tone": "red", "size": 19}, {"id": "c5_5", "type": "text", "x": 628, "y": 316, "label": "3.00%", "tone": "red", "size": 19}], "note": "In September Brent is back at $114.16, yet petroleum is +14.8%. The won strengthened from ₩1,487 per dollar in April to ₩1,359, so oil in won rose less. Core is **2.8%**, the base rate ==3.00%==.", "guess": {"ask": "In November, is core above or below all items?", "choices": ["above", "below"], "answer": ["above"]}}, {"title": "November", "add": [{"id": "c5_0", "type": "text", "x": 24, "y": 316, "label": "Sep", "size": 19}, {"id": "c5_1", "type": "text", "x": 140, "y": 316, "label": "114.16", "size": 19}, {"id": "c5_2", "type": "text", "x": 262, "y": 316, "label": "+14.8%", "size": 19}, {"id": "c5_3", "type": "text", "x": 384, "y": 316, "label": "+2.9%", "size": 19}, {"id": "c5_4", "type": "text", "x": 506, "y": 316, "label": "+2.8%", "size": 19}, {"id": "c5_5", "type": "text", "x": 628, "y": 316, "label": "3.00%", "size": 19}, {"id": "c6_0", "type": "text", "x": 24, "y": 360, "label": "Nov", "tone": "red", "size": 19}, {"id": "c6_1", "type": "text", "x": 140, "y": 360, "label": "95.66", "tone": "red", "size": 19}, {"id": "c6_2", "type": "text", "x": 262, "y": 360, "label": "+11.1%", "tone": "red", "size": 19}, {"id": "c6_3", "type": "text", "x": 384, "y": 360, "label": "+2.7%", "tone": "red", "size": 19}, {"id": "c6_4", "type": "text", "x": 506, "y": 360, "label": "+2.9%", "tone": "red", "size": 19}, {"id": "c6_5", "type": "text", "x": 628, "y": 360, "label": "3.25%", "tone": "red", "size": 19}], "note": "By November core (**2.9%**) is above all items (2.7%). Oil's first-round effect is fading, but price pressure has settled underneath. The base rate is ==3.25%==."}, {"title": "summary", "add": [{"id": "c0_2", "type": "text", "x": 262, "y": 96, "label": "−2.4%", "size": 19, "tone": "red"}, {"id": "c0_4", "type": "text", "x": 506, "y": 96, "label": "+2.3%", "size": 19, "tone": "blue"}, {"id": "c1_2", "type": "text", "x": 262, "y": 140, "label": "+9.9%", "size": 19, "tone": "red"}, {"id": "c1_4", "type": "text", "x": 506, "y": 140, "label": "+2.2%", "size": 19, "tone": "blue"}, {"id": "c2_2", "type": "text", "x": 262, "y": 184, "label": "+21.9%", "size": 19, "tone": "red"}, {"id": "c2_4", "type": "text", "x": 506, "y": 184, "label": "+2.2%", "size": 19, "tone": "blue"}, {"id": "c3_2", "type": "text", "x": 262, "y": 228, "label": "+24.2%", "size": 19, "tone": "red"}, {"id": "c3_4", "type": "text", "x": 506, "y": 228, "label": "+2.5%", "size": 19, "tone": "blue"}, {"id": "c4_2", "type": "text", "x": 262, "y": 272, "label": "+15.5%", "size": 19, "tone": "red"}, {"id": "c4_4", "type": "text", "x": 506, "y": 272, "label": "+2.6%", "size": 19, "tone": "blue"}, {"id": "c5_2", "type": "text", "x": 262, "y": 316, "label": "+14.8%", "size": 19, "tone": "red"}, {"id": "c5_4", "type": "text", "x": 506, "y": 316, "label": "+2.8%", "size": 19, "tone": "blue"}, {"id": "c6_0", "type": "text", "x": 24, "y": 360, "label": "Nov", "size": 19}, {"id": "c6_1", "type": "text", "x": 140, "y": 360, "label": "95.66", "size": 19}, {"id": "c6_3", "type": "text", "x": 384, "y": 360, "label": "+2.7%", "size": 19}, {"id": "c6_4", "type": "text", "x": 506, "y": 360, "label": "+2.9%", "size": 19, "tone": "blue"}, {"id": "c6_5", "type": "text", "x": 628, "y": 360, "label": "3.25%", "size": 19}], "note": "Oil moved ==petroleum prices first== and hard, and all prices a little. Core prices rose slowly months later, and the Bank of Korea raised rates on that **second-round** side. Its decisions also cited other reasons, such as demand and wages."}]}
```
:::

Petroleum, all items and core are all changes from the same month a year earlier (computed from Bank of Korea ECOS indices). The red row is the month just added.

## Why it works

1. **Multiplications stack.** Oil in won = dollar oil price × exchange rate, so oil up 65.5% and the exchange rate up 2.6% give 1.655 × 1.026 − 1 = 69.8%. A stronger won works the other way and absorbs part of an oil rise.
2. **Fixed shares dilute the percentage.** In the toy model, crude (with its VAT) is 38.2% of February's ₩1,861 pump price. The rest (₩820 tax, ₩300 margin and its VAT) doesn't move, so the pump price rises only 69.8% × 0.382 ≈ 26.7%. The key is that the tax is a fixed amount per liter.
3. **The price basket dilutes it again.** Petroleum products are 4.66% of the basket, so a 26.7% rise adds about 1.24 percentage points to overall inflation.
4. **Second-round effects arrive slowly.** Higher transport costs lift delivery fees and restaurant prices, and if people believe prices will keep rising they raise wages and prices in advance. This shows up in core inflation over months. In 2026, core inflation climbed slowly from 2.3% in February to 2.9% in November.
5. **For the country, the import bill grows.** A country importing 2.6 million barrels a day pays about $44bn more a year when the price rises $46.40 a barrel. With other things equal, the goods and current accounts shrink, and importers must buy more dollars, which pushes the won weaker. If export prices stay put, the terms of trade worsen too: the same exports buy less oil, so part of the nation's real income leaks abroad.
6. **Sectors go different ways.** Only the general mechanics here (not stock picks).
   - **Refiners**: buy crude, sell products, and earn the gap (the refining margin). The gap between product and crude prices sets profit more than the oil price level does. When oil rises, stock bought cheaply gains value and books a gain; when oil falls, the reverse can bring a loss.
   - **Airlines and transport**: fuel is a large cost, so higher oil cuts profit. Fuel hedging delays the hit, and fuel surcharges pass part of it to customers.
   - **Petrochemicals**: use naphtha made from crude as feedstock. If they can't raise product prices as much as feedstock costs, margins shrink.
   - **Oil producers**: sell the same oil for more, so revenue rises.
7. **Central banks watch the first round and react to the second.** An oil spike raises prices while cutting output. Raising rates to stop even the first round would cut the reduced output further. And if oil stops rising, the first-round effect drops out by itself a year later as the comparison base rises. So central banks often look through the first round and move when second-round effects show up in core inflation and expectations. In 2026 the Bank of Korea kept 2.50% through March to June, then raised rates three times from July to reach 3.25% in November. Its August statement cited "the continued pass-through of the cost pressures built up so far" and demand pressure from better incomes, and expected inflation to stay above target for a considerable time.

::: why
As a crude price change moves down the steps, it mixes with fixed shares (taxes, margins, other items) and the percentage shrinks. But over time it can spread into other prices and wages and stay in core inflation, so the central bank watches that spread.
:::

## What this assumes

::: assume
The chain picture is a model. It assumes the crude cost per liter passes straight into gasoline costs (in reality international product prices and refining margins sit in between), fixed taxes and margins, no time lags, no government price controls, and fixed basket weights. "Oil up → current account down → weaker won" also needs export prices and capital flows to stay unchanged. The ₩300 refining and distribution share is an illustration assumption. "Look through the first round, react to the second" is also a principle central banks often use, not a fixed rule.
:::

**Does real data agree?** Check with numbers.

```python
oil = {"Feb": 127.28, "Apr": 151.63}       # CPI petroleum products index (2020=100), Bank of Korea ECOS
allp = {"Feb": 118.40, "Apr": 119.37}      # CPI all items
up = oil["Apr"] / oil["Feb"] - 1
print(f"petroleum Feb -> Apr: {up:+.1%}, rough contribution: 4.66% x {up:.1%} = {0.0466 * up * 100:.2f} pp")
print(f"all items Feb -> Apr: {allp['Apr'] / allp['Feb'] - 1:+.2%}")

brent, tot, ca = (70.86, 100.93), (97.24, 89.33), (83879.1, 23238.4)   # 2021 -> 2022, yearly (EIA, ECOS)
print(f"2022: Brent {brent[1] / brent[0] - 1:+.1%}, terms of trade {tot[1] / tot[0] - 1:+.1%}, "
      f"current account ${ca[0] / 1000:,.1f}bn -> ${ca[1] / 1000:,.1f}bn")
ca_2026 = [13259.1, 23192.7, 37928.4, 28292.3, 38607.4, 49730.4, 42078.0, 46113.0, 61457.5, 50359.0]
tot_2026 = {"Feb": 104.28, "Aug": 119.89}    # net barter terms of trade (2020=100)
print(f"2026 Jan-Oct current account: ${sum(ca_2026) / 1000:,.1f}bn, terms of trade Feb -> Aug {tot_2026['Aug'] / tot_2026['Feb'] - 1:+.1%}")
```

Output

```text
petroleum Feb -> Apr: +19.1%, rough contribution: 4.66% x 19.1% = 0.89 pp
all items Feb -> Apr: +0.82%
2022: Brent +42.4%, terms of trade -8.1%, current account $83.9bn -> $23.2bn
2026 Jan-Oct current account: $391.0bn, terms of trade Feb -> Aug +15.0%
```

- **On prices it mostly fits.** The real petroleum index rose 19.1%, less than the model's 26.7%. From March 2026 the government set per-liter maximum prices for gasoline, diesel and kerosene, and the ministry estimated this lowered April's consumer price inflation by 1.2 percentage points. The rough petroleum contribution of 0.89 points is close to the 0.82% rise in the all-items index over the same two months.
- **2022 went as the model says.** Brent's yearly average rose 42.4%, the terms of trade worsened 8.1%, and the current account surplus fell from $83.9bn to $23.2bn.
- **2026 went the other way.** Oil jumped, yet the terms of trade improved 15.0% from February to August, and the January–October current account surplus reached $391.0bn, more than three times 2025's full-year $123.05bn. Export prices must have risen more than import prices. The exchange rate also rose to a ₩1,527.30 June average and then fell to ₩1,337.66 in October (a stronger won). The Bank of Korea's August statement credited smaller foreign equity outflows and a weaker dollar.

**Other explanations.** Not all of 2026's rise in core inflation can be pinned on oil's second round. The Bank of Korea also named demand from better incomes and wages as uncertainties for the inflation path. And capital flows often move the exchange rate more than the current account does.

## Where it breaks

- **The year-on-year trap**: if oil simply stays high, a year later petroleum inflation returns to near zero. When the news says "inflation is tamed", check whether oil fell or the comparison base rose.
- **Policy blocks the path**: fuel tax cuts and price caps slow or shrink pass-through. When they end, the postponed part can arrive all at once later.
- **It takes time**: crude has to be bought, refined and delivered to stations, so pump prices follow crude with a delay.
- **Gasoline and diesel differ**: their taxes differ (diesel's fuel tax was cut from ₩581 to ₩436 a liter in December 2026), so the same oil move raises them by different percentages.
- **A strong won softens it**: Brent in September 2026 ($114.16) was close to April's ($117.29), but with the exchange rate down to ₩1,359 the oil price in won was lower.
- **Stock prices move first**: sector share prices price in expectations before profits change. "Oil up helps sector X" is a general structure, not a buy or sell signal.

Redo the chain in code.

```python
BARREL_L = 158.9873      # liters in one barrel of 42 U.S. gallons (NIST)
TAX = 820                # gasoline fuel tax, won per liter, incl. VAT, before the cut (policy briefing 2026-11-11)
OTHER = 300              # refining, distribution and station share, won per liter (assumption)
WEIGHT = 0.0466          # petroleum products' CPI weight, 2022 basis (Korea's industry ministry)

def chain(usd, fx):
    krw_bbl = usd * fx                       # oil in won (won per barrel)
    crude_l = krw_bbl / BARREL_L             # crude cost per liter
    pump = (crude_l + OTHER) * 1.1 + TAX     # toy pump price: 10% VAT plus the per-liter tax
    return krw_bbl, crude_l, pump

feb = chain(70.89, 1449.32)    # February 2026 averages: EIA Brent, Bank of Korea exchange rate
apr = chain(117.29, 1487.39)   # April 2026 averages
for name, a, b in zip(["oil in won", "crude per liter", "pump price (model)"], feb, apr):
    print(f"{name}: {a:,.0f} won -> {b:,.0f} won ({b / a - 1:+.1%})")
pump_up = apr[2] / feb[2] - 1
print(f"crude's share of the pump price (Feb): {feb[1] * 1.1 / feb[2]:.1%}")
print(f"first-round CPI effect: {WEIGHT:.2%} x {pump_up:.1%} = {WEIGHT * pump_up * 100:.2f} pp")
bill = 2.6e6 * 365 * (117.29 - 70.89) / 1e9    # one year at 2.6 million b/d (2021), $bn
print(f"rough rise in the yearly crude import bill: ${bill:,.1f}bn")
```

Output

```text
oil in won: 102,742 won -> 174,456 won (+69.8%)
crude per liter: 646 won -> 1,097 won (+69.8%)
pump price (model): 1,861 won -> 2,357 won (+26.7%)
crude's share of the pump price (Feb): 38.2%
first-round CPI effect: 4.66% x 26.7% = 1.24 pp
rough rise in the yearly crude import bill: $44.0bn
```

## Compared with

:::: compare
::: col
**An oil shock**

Every country that imports crude takes it together. It hits the petroleum part of the basket first and raises production costs, which cuts output (a supply shock). That is why the central bank struggles to choose between prices and output.
:::
::: col
**An exchange-rate shock**

If only the won weakens, every import Korea buys gets dearer together. But exporters earn more won, which pushes output the other way. Same "dollar price × exchange rate" multiplication, different reach.
:::
::::

Oil pulled up by demand also differs from oil pushed up by a supply cut. When a strong world economy lifts oil, exports grow too, so the current account and stocks suffer less. Oil that rises because supply was cut lowers output while raising prices, heading toward stagflation.

## Check yourself

::: check
Brent rises 10% and the won strengthens so the won-per-dollar rate falls 5%. How does the oil price in won change?

1.10 × 0.95 − 1 = +4.5%. The stronger won absorbs more than half of the oil rise.
:::

::: check
Crude per liter rose 70%, so why did the toy pump price rise only 27%? Explain it in your own words.

The pump price contains a fixed per-liter tax and a refining and distribution share. Those don't move with crude, so the rise passes through only in proportion to crude's share (about 38%): 70% × 0.38 ≈ 27%.
:::

::: check
Redo it without looking: petroleum products are 4.66% of the price basket and their prices rise 10%. By how many percentage points does overall inflation rise in the first round?

4.66% × 10% ≈ 0.47 percentage points.
:::

::: check
Oil jumped from March to June 2026, yet the Bank of Korea waited and began raising rates in July, after core inflation started rising. Explain why using the words first-round and second-round effects.

The first-round effect of oil itself drops out a year later once oil stops rising, and fighting it with higher rates would only cut output further. When core inflation rose and cost pressure began moving into other prices (the second round), the risk of inflation staying above target for long grew, so the bank moved. Its statements also cited other reasons, such as demand and wages.
:::
