---
{
  "title": "Prices and inflation",
  "summary": "Measure prices by what the base year's shopping basket would cost now. The rate at which that changes is inflation."
}
---
## Why bother?

Your pay went up 5%, yet money feels tighter. Why? Maybe prices rose by more than that.

Thousands of prices move up and down on their own, so we need a device that puts "how much did prices rise overall" into one number. With it you can work out real wages, real interest rates and pension increases, and a central bank can decide whether to raise or cut rates.

## Names first

- **Price index**: a number comparing today's prices with a base period set to 100.
- **Consumer price index (CPI)**: an index that fixes a basket of typical things households buy and shows how many percent the cost of that basket has changed since the base year.
- **Weight**: an item's share of spending in the basket. The more people spend on an item, the more it counts in the index.
- **Inflation**: a sustained rise in the price level. Usually quoted as the index's change from a year earlier (year-on-year).
- **Disinflation**: prices still rising, but more slowly. **Deflation** means the price level itself is falling.
- **Core inflation**: inflation without the items that swing a lot with the weather or world oil prices. In Korea people watch both the index "excluding agricultural products and oils" and the index "excluding food and energy".

Picture taking the same shopping basket to the same store every year and putting it on the checkout counter. Only the total on the receipt changes.

## Step by step

Fix what one household bought in the base year (2025) as the basket: 1 bag of rice (20 kg), 40 bus rides, 40 liters of gasoline, and 10 meals out. Only the prices change from year to year.

| Item | 2025 | 2026 | 2027 |
|---|---|---|---|
| Rice, 20 kg | 60,000 | 63,000 | 64,260 |
| One bus ride | 1,500 | 1,500 | 1,650 |
| Gasoline, 1 L | 1,700 | **2,040** | **1,734** |
| One meal out | 9,000 | 9,450 | 9,828 |

One rule. **Price the same basket at that year's prices, divide by its base-year cost, and multiply by 100.** The core index does the same without rice (farm produce) and gasoline (oil products).

::: sketch
```json
{"caption": "Reprice the same shopping basket at each year's prices", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "the 2025 basket", "add": [{"id": "yr", "type": "text", "x": 24, "y": 30, "label": "2025 prices (base year)", "size": 20}, {"id": "nrice", "type": "text", "x": 24, "y": 100, "label": "rice 20kg", "size": 19}, {"id": "qrice", "type": "text", "x": 168, "y": 100, "label": "× 1 bag", "size": 19}, {"id": "price", "type": "box", "x": 262, "y": 78, "w": 140, "h": 44, "label": "₩60,000", "size": 19}, {"id": "crice", "type": "text", "x": 440, "y": 100, "label": "= ₩60,000", "size": 19}, {"id": "nbus", "type": "text", "x": 24, "y": 154, "label": "bus ride", "size": 19}, {"id": "qbus", "type": "text", "x": 168, "y": 154, "label": "× 40", "size": 19}, {"id": "pbus", "type": "box", "x": 262, "y": 132, "w": 140, "h": 44, "label": "₩1,500", "size": 19}, {"id": "cbus", "type": "text", "x": 440, "y": 154, "label": "= ₩60,000", "size": 19}, {"id": "ngas", "type": "text", "x": 24, "y": 208, "label": "gasoline", "size": 19}, {"id": "qgas", "type": "text", "x": 168, "y": 208, "label": "× 40 L", "size": 19}, {"id": "pgas", "type": "box", "x": 262, "y": 186, "w": 140, "h": 44, "label": "₩1,700", "size": 19}, {"id": "cgas", "type": "text", "x": 440, "y": 208, "label": "= ₩68,000", "size": 19}, {"id": "nmeal", "type": "text", "x": 24, "y": 262, "label": "meal out", "size": 19}, {"id": "qmeal", "type": "text", "x": 168, "y": 262, "label": "× 10", "size": 19}, {"id": "pmeal", "type": "box", "x": 262, "y": 240, "w": 140, "h": 44, "label": "₩9,000", "size": 19}, {"id": "cmeal", "type": "text", "x": 440, "y": 262, "label": "= ₩90,000", "size": 19}, {"id": "tot", "type": "text", "x": 24, "y": 322, "label": "basket ₩278,000 · index 100.0", "size": 20}, {"id": "core", "type": "text", "x": 24, "y": 360, "label": "core (bus, meals) ₩150,000 · index 100.0", "tone": "blue", "size": 20}], "note": "The basket in the base year, 2025. Adding quantity × price gives ==₩278,000==, and that value is set to index **100**.", "guess": {"ask": "In 2026 rice, gasoline and meals rise. The index…", "choices": ["goes above 100", "stays 100", "goes below 100"], "answer": ["goes above 100"]}}, {"title": "at 2026 prices", "remove": ["core"], "add": [{"id": "yr", "type": "text", "x": 24, "y": 30, "label": "2026 prices", "size": 20}, {"id": "price", "type": "box", "x": 262, "y": 78, "w": 140, "h": 44, "label": "₩63,000", "tone": "red", "size": 19}, {"id": "crice", "type": "text", "x": 440, "y": 100, "label": "= ₩63,000", "tone": "red", "size": 19}, {"id": "pgas", "type": "box", "x": 262, "y": 186, "w": 140, "h": 44, "label": "₩2,040", "tone": "red", "size": 19}, {"id": "cgas", "type": "text", "x": 440, "y": 208, "label": "= ₩81,600", "tone": "red", "size": 19}, {"id": "pmeal", "type": "box", "x": 262, "y": 240, "w": 140, "h": 44, "label": "₩9,450", "tone": "red", "size": 19}, {"id": "cmeal", "type": "text", "x": 440, "y": 262, "label": "= ₩94,500", "tone": "red", "size": 19}, {"id": "tot", "type": "text", "x": 24, "y": 322, "label": "basket ₩299,100 · index 107.6 (+7.6%)", "tone": "red", "size": 20}], "note": "Buy the same basket at 2026 prices. Rice, gasoline (**+20%**) and meals rise, so it costs ==₩299,100==. Divided by 278,000 that's index 107.6: prices rose 7.6%."}, {"title": "2026 core", "add": [{"id": "yr", "type": "text", "x": 24, "y": 30, "label": "2026 core: no rice or gasoline", "tone": "blue", "size": 20}, {"id": "nrice", "type": "text", "x": 24, "y": 100, "label": "rice 20kg", "tone": "gray", "size": 19}, {"id": "qrice", "type": "text", "x": 168, "y": 100, "label": "× 1 bag", "tone": "gray", "size": 19}, {"id": "price", "type": "box", "x": 262, "y": 78, "w": 140, "h": 44, "label": "₩63,000", "tone": "gray", "size": 19}, {"id": "crice", "type": "text", "x": 440, "y": 100, "label": "= ₩63,000", "tone": "gray", "size": 19}, {"id": "ngas", "type": "text", "x": 24, "y": 208, "label": "gasoline", "tone": "gray", "size": 19}, {"id": "qgas", "type": "text", "x": 168, "y": 208, "label": "× 40 L", "tone": "gray", "size": 19}, {"id": "pgas", "type": "box", "x": 262, "y": 186, "w": 140, "h": 44, "label": "₩2,040", "tone": "gray", "size": 19}, {"id": "cgas", "type": "text", "x": 440, "y": 208, "label": "= ₩81,600", "tone": "gray", "size": 19}, {"id": "pmeal", "type": "box", "x": 262, "y": 240, "w": 140, "h": 44, "label": "₩9,450", "size": 19}, {"id": "cmeal", "type": "text", "x": 440, "y": 262, "label": "= ₩94,500", "size": 19}, {"id": "tot", "type": "text", "x": 24, "y": 322, "label": "basket ₩299,100 · index 107.6 (+7.6%)", "size": 20}, {"id": "core", "type": "text", "x": 24, "y": 360, "label": "core (bus, meals) ₩154,500 · index 103.0 (+3.0%)", "tone": "blue", "size": 20}], "note": "The core index leaves out rice (farm produce) and gasoline (oil products). Bus and meals alone go from ₩150,000 to ₩154,500, just ==3.0%==. Gasoline was a big part of the rise.", "guess": {"ask": "In 2027 gasoline falls 15%. Headline inflation is…", "choices": ["positive", "negative"], "answer": ["negative"]}}, {"title": "at 2027 prices", "remove": ["core"], "add": [{"id": "yr", "type": "text", "x": 24, "y": 30, "label": "2027 prices", "size": 20}, {"id": "nrice", "type": "text", "x": 24, "y": 100, "label": "rice 20kg", "size": 19}, {"id": "qrice", "type": "text", "x": 168, "y": 100, "label": "× 1 bag", "size": 19}, {"id": "price", "type": "box", "x": 262, "y": 78, "w": 140, "h": 44, "label": "₩64,260", "tone": "red", "size": 19}, {"id": "crice", "type": "text", "x": 440, "y": 100, "label": "= ₩64,260", "tone": "red", "size": 19}, {"id": "pbus", "type": "box", "x": 262, "y": 132, "w": 140, "h": 44, "label": "₩1,650", "tone": "red", "size": 19}, {"id": "cbus", "type": "text", "x": 440, "y": 154, "label": "= ₩66,000", "tone": "red", "size": 19}, {"id": "ngas", "type": "text", "x": 24, "y": 208, "label": "gasoline", "size": 19}, {"id": "qgas", "type": "text", "x": 168, "y": 208, "label": "× 40 L", "size": 19}, {"id": "pgas", "type": "box", "x": 262, "y": 186, "w": 140, "h": 44, "label": "₩1,734", "tone": "red", "size": 19}, {"id": "cgas", "type": "text", "x": 440, "y": 208, "label": "= ₩69,360", "tone": "red", "size": 19}, {"id": "pmeal", "type": "box", "x": 262, "y": 240, "w": 140, "h": 44, "label": "₩9,828", "tone": "red", "size": 19}, {"id": "cmeal", "type": "text", "x": 440, "y": 262, "label": "= ₩98,280", "tone": "red", "size": 19}, {"id": "tot", "type": "text", "x": 24, "y": 322, "label": "basket ₩297,900 · index 107.2 (−0.4%)", "tone": "red", "size": 20}], "note": "In 2027 gasoline **falls 15%** while bus fares and meals rise. The basket costs ₩297,900, index 107.2, so headline inflation is ==−0.4%==.", "guess": {"ask": "Core inflation in 2027?", "choices": ["−0.4%", "+3.0%", "+6.3%"], "answer": ["+6.3%"]}}, {"title": "2027 core", "add": [{"id": "yr", "type": "text", "x": 24, "y": 30, "label": "2027 core: no rice or gasoline", "tone": "blue", "size": 20}, {"id": "nrice", "type": "text", "x": 24, "y": 100, "label": "rice 20kg", "tone": "gray", "size": 19}, {"id": "qrice", "type": "text", "x": 168, "y": 100, "label": "× 1 bag", "tone": "gray", "size": 19}, {"id": "price", "type": "box", "x": 262, "y": 78, "w": 140, "h": 44, "label": "₩64,260", "tone": "gray", "size": 19}, {"id": "crice", "type": "text", "x": 440, "y": 100, "label": "= ₩64,260", "tone": "gray", "size": 19}, {"id": "pbus", "type": "box", "x": 262, "y": 132, "w": 140, "h": 44, "label": "₩1,650", "size": 19}, {"id": "cbus", "type": "text", "x": 440, "y": 154, "label": "= ₩66,000", "size": 19}, {"id": "ngas", "type": "text", "x": 24, "y": 208, "label": "gasoline", "tone": "gray", "size": 19}, {"id": "qgas", "type": "text", "x": 168, "y": 208, "label": "× 40 L", "tone": "gray", "size": 19}, {"id": "pgas", "type": "box", "x": 262, "y": 186, "w": 140, "h": 44, "label": "₩1,734", "tone": "gray", "size": 19}, {"id": "cgas", "type": "text", "x": 440, "y": 208, "label": "= ₩69,360", "tone": "gray", "size": 19}, {"id": "pmeal", "type": "box", "x": 262, "y": 240, "w": 140, "h": 44, "label": "₩9,828", "size": 19}, {"id": "cmeal", "type": "text", "x": 440, "y": 262, "label": "= ₩98,280", "size": 19}, {"id": "tot", "type": "text", "x": 24, "y": 322, "label": "basket ₩297,900 · index 107.2 (−0.4%)", "size": 20}, {"id": "core", "type": "text", "x": 24, "y": 360, "label": "core (bus, meals) ₩164,280 · index 109.5 (+6.3%)", "tone": "blue", "size": 20}], "note": "But the core rises, with bus (+10%) and meals (+4%): ₩164,280, index 109.5. Core inflation actually grows to ==+6.3%==."}, {"title": "summary", "add": [{"id": "yr", "type": "text", "x": 24, "y": 30, "label": "inflation, 2026 → 2027", "size": 20}, {"id": "nbus", "type": "text", "x": 24, "y": 154, "label": "bus ride", "size": 19, "tone": "gray"}, {"id": "qbus", "type": "text", "x": 168, "y": 154, "label": "× 40", "size": 19, "tone": "gray"}, {"id": "pbus", "type": "box", "x": 262, "y": 132, "w": 140, "h": 44, "label": "₩1,650", "size": 19, "tone": "gray"}, {"id": "cbus", "type": "text", "x": 440, "y": 154, "label": "= ₩66,000", "size": 19, "tone": "gray"}, {"id": "nmeal", "type": "text", "x": 24, "y": 262, "label": "meal out", "size": 19, "tone": "gray"}, {"id": "qmeal", "type": "text", "x": 168, "y": 262, "label": "× 10", "size": 19, "tone": "gray"}, {"id": "pmeal", "type": "box", "x": 262, "y": 240, "w": 140, "h": 44, "label": "₩9,828", "size": 19, "tone": "gray"}, {"id": "cmeal", "type": "text", "x": 440, "y": 262, "label": "= ₩98,280", "size": 19, "tone": "gray"}, {"id": "tot", "type": "text", "x": 24, "y": 322, "label": "headline: +7.6% → −0.4%", "tone": "red", "size": 22}, {"id": "core", "type": "text", "x": 24, "y": 360, "label": "core: +3.0% → +6.3%", "tone": "blue", "size": 22}], "note": "Headline inflation dropped from **+7.6% to −0.4%**, but core went from **+3.0% to +6.3%**. One item, gasoline, swung the headline number, while ==the underlying price pressure got stronger==."}]}
```
:::

Each row is one item: "quantity × price = amount in the basket". Red text marks a price that changed that year; gray rows are items left out of the core index.

```python
basket = {"rice(20kg)": 1, "bus(ride)": 40, "gasoline(L)": 40, "meal out": 10}   # bought in the base year
prices = {
    2025: {"rice(20kg)": 60000, "bus(ride)": 1500, "gasoline(L)": 1700, "meal out": 9000},
    2026: {"rice(20kg)": 63000, "bus(ride)": 1500, "gasoline(L)": 2040, "meal out": 9450},
    2027: {"rice(20kg)": 64260, "bus(ride)": 1650, "gasoline(L)": 1734, "meal out": 9828},
}
core_items = ["bus(ride)", "meal out"]          # items without farm produce and oil

def cost(year, items):
    return sum(basket[i] * prices[year][i] for i in items)

prev = None
for y in prices:
    allc, corec = cost(y, basket), cost(y, core_items)
    idx = allc / cost(2025, basket) * 100
    cidx = corec / cost(2025, core_items) * 100
    line = f"{y}: basket {allc:,} won index {idx:.1f} core index {cidx:.1f}"
    if prev:
        line += f"  inflation {idx / prev[0] - 1:+.1%} core {cidx / prev[1] - 1:+.1%}"
    print(line)
    prev = (idx, cidx)
```

Output

```text
2025: basket 278,000 won index 100.0 core index 100.0
2026: basket 299,100 won index 107.6 core index 103.0  inflation +7.6% core +3.0%
2027: basket 297,900 won index 107.2 core index 109.5  inflation -0.4% core +6.3%
```

1. **2025 (the start)**: the basket costs ₩278,000, which is set to index 100.
2. **2026**: gasoline jumps 20% and overall prices rise **7.6%**. Without gasoline and rice, the core rises only 3.0%. A large part of the rise came from one item, oil.
3. **2027**: gasoline falls 15%, so overall prices drop **−0.4%**. But the core rises **6.3%**, with higher bus fares and meal prices. The headline number says the worry is over, but the underlying pressure actually grew.

## Why it works

1. **Why fix the basket**: if quantities change too, you can't tell whether spending rose because of prices or because people bought more.
2. **Why use weights**: if salt doubles in price, the cost of living barely moves; if rent rises 10%, it really hurts. Counting items by their share of spending makes the index match the cost of living.
3. **Why watch the core separately**: oil and farm prices jump around with supply shocks and often bounce back. Interest rates can't do much about such temporary swings, so central banks also watch the core to see the trend that lasts.

## What this assumes

::: assume
A fixed-basket index assumes people buy the same amounts even when prices change. In reality, when gasoline gets expensive people drive less and take public transport more.
:::

- **Substitution bias**: because it misses people buying less of what got pricier, a fixed-basket index somewhat overstates the rise in the cost of living. So statistics agencies update the weights regularly. The international CPI Manual (IMF and others, 2020) covers this problem and how to handle it.
- **Quality change**: if a phone at the same price gets better every year, its price has really fallen; how much to count that relies on estimates.
- **When it doesn't match how prices feel**: if groceries you buy often rise a lot while appliances you buy rarely get cheaper, prices feel higher than the index. The index isn't wrong; your basket differs from the average one.
- **Different target measures**: the Fed states its longer-run goal as 2% inflation in the personal consumption expenditures (PCE) price index, while the Bank of Korea targets 2% consumer price inflation. Different indexes give different numbers for the same period.

## Where it breaks

- **Base effect**: year-on-year rates compare with a year earlier, so if prices jumped last year, this year's rate looks low even if nothing much happened.
- **Core isn't always more accurate**: if oil stays high for long, it spreads into transport and meal prices and drags the core up too. The items left out end up in the core anyway.
- **Mixing up level and rate**: even when the rate falls from 7.6% to −0.4%, the price level (107.2) is still over 7% above 2025. A falling inflation rate is not the same as prices going back to where they were.

## Check yourself

::: check
In 2027, headline inflation is −0.4% but core is +6.3%. Which worries a central bank more?

The core. The headline drop comes from one item, gasoline, getting cheaper, while everything except gasoline and rice is rising fast, a sign that price pressure has spread widely.
:::

::: check
Use the 2026→2027 numbers to tell disinflation from deflation.

The core index keeps rising, from 103.0 to 109.5, so it isn't deflation. The headline index's level fell from 107.6 to 107.2; when such falls continue beyond one year, that's called deflation. If the rate had dropped from 7.6% to 3% but stayed positive, that would be disinflation.
:::

::: check
Recompute without looking. How do you get the 2026 basket cost of ₩299,100?

63,000 + 40 × 1,500 + 40 × 2,040 + 10 × 9,450 = 63,000 + 60,000 + 81,600 + 94,500 = ₩299,100.
:::
