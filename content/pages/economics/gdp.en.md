---
{
  "title": "GDP",
  "summary": "The market value of all new final goods and services made inside a country. Take out price changes and you get real GDP."
}
---
## Why bother?

"The economy grew 2%." What exactly grew 2%?

Unless you combine the bread, chips and haircuts made by tens of millions of people into one number, you can't say whether the economy is growing or shrinking, or whether it's bigger than another country's. Gross domestic product (GDP) turns different things into one common unit, **market prices**, and adds them up. But GDP also grows when only prices rise, so you need real GDP, which keeps just the part where quantities grew.

## Names first

- **GDP**: the market value of all **new final** goods and services made **inside** a country over a period (a quarter or a year).
- **Final goods and intermediate goods**: final goods are used up by consumers or investment; intermediate goods, like flour, go into making something else.
- **Value added**: sales minus the intermediate goods bought in. Adding every stage's value added gives the value of the final good.
- **GDP by expenditure**: consumption (C) + investment (I) + government spending (G) + net exports (exports − imports).
- **Nominal GDP**: GDP computed with that year's prices.
- **Real GDP**: GDP computed with a base year's prices, which takes price changes out.
- **GDP deflator**: nominal GDP ÷ real GDP × 100. An index of the price level of the whole economy.

Think of collecting the whole country's receipts, but only the ones paid by the last customer.

## Step by step

First, "what do we add up?" A farmer sells wheat to a mill for ₩300, the mill sells flour to a bakery for ₩500, and the bakery sells bread for ₩1,000.

::: sketch
```json
{"caption": "Wheat → flour → bread: add only what each stage adds and you get the final good's ₩1,000", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "the farm", "add": [{"id": "s0", "type": "box", "x": 24, "y": 74, "w": 176, "h": 56, "label": "wheat ₩300", "tone": "red", "size": 19}, {"id": "w0", "type": "text", "x": 28, "y": 54, "label": "farm", "tone": "red", "size": 18}, {"id": "v0", "type": "box", "x": 24, "y": 200, "w": 98.3, "h": 56, "label": "300", "tone": "red", "fill": "hachure", "size": 20}, {"id": "vt", "type": "text", "x": 24, "y": 172, "label": "value added ₩300", "tone": "red", "size": 20}], "note": "The farm grows wheat without buying anything and sells it for **₩300**. What it adds (value added) is ==₩300==.", "guess": {"ask": "The mill turns ₩300 of wheat into flour sold for ₩500. It adds…", "choices": ["₩200", "₩300", "₩500"], "answer": ["₩200"]}}, {"title": "the mill", "add": [{"id": "s0", "type": "box", "x": 24, "y": 74, "w": 176, "h": 56, "label": "wheat ₩300", "size": 19}, {"id": "w0", "type": "text", "x": 28, "y": 54, "label": "farm", "size": 18}, {"id": "s1", "type": "box", "x": 232, "y": 74, "w": 176, "h": 56, "label": "flour ₩500", "tone": "red", "size": 19}, {"id": "w1", "type": "text", "x": 236, "y": 54, "label": "mill", "tone": "red", "size": 18}, {"id": "a1", "type": "arrow", "x": 204, "y": 102, "x2": 228, "y2": 102, "tone": "red"}, {"id": "v0", "type": "box", "x": 24, "y": 200, "w": 98.3, "h": 56, "label": "300", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "v1", "type": "box", "x": 122.3, "y": 200, "w": 65.6, "h": 56, "label": "+200", "tone": "red", "fill": "hachure", "size": 20}, {"id": "vt", "type": "text", "x": 24, "y": 172, "label": "value added ₩500", "tone": "red", "size": 20}], "note": "The mill buys ₩300 of wheat, turns it into flour, and sells it for ₩500. It adds 500 − 300 = ==₩200==.", "guess": {"ask": "After the bakery, total value added is…", "choices": ["₩1,000", "₩1,500", "₩1,800"], "answer": ["₩1,000"]}}, {"title": "the bakery", "add": [{"id": "s1", "type": "box", "x": 232, "y": 74, "w": 176, "h": 56, "label": "flour ₩500", "size": 19}, {"id": "w1", "type": "text", "x": 236, "y": 54, "label": "mill", "size": 18}, {"id": "a1", "type": "arrow", "x": 204, "y": 102, "x2": 228, "y2": 102}, {"id": "s2", "type": "box", "x": 440, "y": 74, "w": 176, "h": 56, "label": "bread ₩1,000", "tone": "red", "size": 19}, {"id": "w2", "type": "text", "x": 444, "y": 54, "label": "bakery", "tone": "red", "size": 18}, {"id": "a2", "type": "arrow", "x": 412, "y": 102, "x2": 436, "y2": 102, "tone": "red"}, {"id": "v1", "type": "box", "x": 122.3, "y": 200, "w": 65.6, "h": 56, "label": "+200", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "v2", "type": "box", "x": 187.9, "y": 200, "w": 163.9, "h": 56, "label": "+500", "tone": "red", "fill": "hachure", "size": 20}, {"id": "vt", "type": "text", "x": 24, "y": 172, "label": "value added ₩1,000", "tone": "red", "size": 20}], "note": "The bakery bakes bread from ₩500 of flour and sells it for ₩1,000. Add its **₩500** and total value added is ==₩1,000==, the same as the price of the final good, the bread.", "guess": {"ask": "Simply add the three sales. You get…", "choices": ["₩1,000", "₩1,500", "₩1,800"], "answer": ["₩1,800"]}}, {"title": "add up every sale", "add": [{"id": "s2", "type": "box", "x": 440, "y": 74, "w": 176, "h": 56, "label": "bread ₩1,000", "size": 19}, {"id": "w2", "type": "text", "x": 444, "y": 54, "label": "bakery", "size": 18}, {"id": "a2", "type": "arrow", "x": 412, "y": 102, "x2": 436, "y2": 102}, {"id": "v2", "type": "box", "x": 187.9, "y": 200, "w": 163.9, "h": 56, "label": "+500", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vt", "type": "text", "x": 24, "y": 172, "label": "value added ₩1,000", "tone": "blue", "size": 20}, {"id": "n0", "type": "box", "x": 24, "y": 310, "w": 98.3, "h": 56, "label": "300", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "d1", "type": "box", "x": 122.3, "y": 310, "w": 98.3, "h": 56, "label": "300", "tone": "red", "fill": "hachure", "size": 20}, {"id": "n1", "type": "box", "x": 220.7, "y": 310, "w": 65.6, "h": 56, "label": "200", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "d2", "type": "box", "x": 286.2, "y": 310, "w": 163.9, "h": 56, "label": "500", "tone": "red", "fill": "hachure", "size": 20}, {"id": "n2", "type": "box", "x": 450.1, "y": 310, "w": 163.9, "h": 56, "label": "500", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 284, "label": "sales ₩1,800 = 1,000 added + 800 recounted", "tone": "red", "size": 20}], "note": "Simply adding every sale gives 300 + 500 + 1,000 = **₩1,800**. The red parts are the wheat and flour ==counted again (₩800)==. That's why GDP counts only final goods, or value added."}]}
```
:::

The top row shows who sold what for how much; the bottom row is what each stage newly added (value added). In the last frame, the red parts are what you count twice if you simply add up sales.

Next, "how do we separate higher prices from making more?" A small country makes only bread and coffee, with 2025 as the base year.

| Item | 2025 price | 2025 quantity | 2026 price | 2026 quantity |
|---|---|---|---|---|
| Bread | ₩2,000 | 100 loaves | ₩2,200 | 110 loaves |
| Coffee | ₩4,000 | 50 cups | ₩4,400 | 50 cups |

::: sketch
```json
{"caption": "A country that makes only bread and coffee: take price rises out of nominal GDP to get real GDP", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "2025", "add": [{"id": "rn25", "type": "text", "x": 24, "y": 108, "label": "nominal 2025", "size": 19}, {"id": "n25bread", "type": "box", "x": 190, "y": 80, "w": 181.8, "h": 56, "label": "bread 200,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "n25coffee", "type": "box", "x": 371.8, "y": 80, "w": 181.8, "h": 56, "label": "coffee 200,000", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tn25", "type": "text", "x": 190, "y": 66, "label": "₩400,000", "size": 19}, {"id": "hd", "type": "text", "x": 24, "y": 26, "label": "2025 is the base year", "size": 19}], "note": "In 2025, bread is ₩2,000 × 100 = ₩200,000 and coffee is ₩4,000 × 50 = ₩200,000, so GDP is ==₩400,000==. It's the base year, so nominal and real are equal.", "guess": {"ask": "Nominal GDP in 2026?", "choices": ["₩420,000", "₩440,000", "₩462,000"], "answer": ["₩462,000"]}}, {"title": "2026 at 2026 prices", "add": [{"id": "rn26", "type": "text", "x": 24, "y": 198, "label": "nominal 2026", "size": 19}, {"id": "n26bread", "type": "box", "x": 190, "y": 170, "w": 220, "h": 56, "label": "bread 242,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "n26coffee", "type": "box", "x": 410, "y": 170, "w": 200, "h": 56, "label": "coffee 220,000", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tn26", "type": "text", "x": 190, "y": 156, "label": "₩462,000", "tone": "red", "size": 19}, {"id": "hd", "type": "text", "x": 24, "y": 26, "label": "nominal growth +15.5%", "tone": "red", "size": 19}], "note": "At 2026 prices, bread is 2,200 × 110 = ₩242,000 and coffee is 4,400 × 50 = ₩220,000. Nominal GDP is **₩462,000**: ==15.5% growth==.", "guess": {"ask": "Keep 2025 prices. GDP in 2026?", "choices": ["₩400,000", "₩420,000", "₩462,000"], "answer": ["₩420,000"]}}, {"title": "2026 at 2025 prices", "add": [{"id": "tn26", "type": "text", "x": 190, "y": 156, "label": "₩462,000", "size": 19}, {"id": "rr26", "type": "text", "x": 24, "y": 276, "label": "real 2026", "size": 19}, {"id": "rsr26", "type": "text", "x": 24, "y": 303, "label": "(2025 prices)", "size": 18}, {"id": "r26bread", "type": "box", "x": 190, "y": 260, "w": 200, "h": 56, "label": "bread 220,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "r26coffee", "type": "box", "x": 390, "y": 260, "w": 181.8, "h": 56, "label": "coffee 200,000", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "tr26", "type": "text", "x": 190, "y": 246, "label": "₩420,000", "tone": "red", "size": 19}, {"id": "hd", "type": "text", "x": 24, "y": 26, "label": "real growth +5.0%", "tone": "red", "size": 19}], "note": "Keep 2025 prices but use 2026 quantities: bread is 2,000 × 110 = ₩220,000 and coffee stays ₩200,000. Real GDP is **₩420,000**: ==5.0% growth==."}, {"title": "split price from quantity", "add": [{"id": "tr26", "type": "text", "x": 190, "y": 246, "label": "₩420,000", "size": 19}, {"id": "ri", "type": "text", "x": 24, "y": 366, "label": "rise 62,000", "tone": "red", "size": 19}, {"id": "ris", "type": "text", "x": 24, "y": 393, "label": "(zoomed in)", "size": 18}, {"id": "iq", "type": "box", "x": 190, "y": 350, "w": 135.5, "h": 56, "label": "real 20,000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "ip", "type": "box", "x": 325.5, "y": 350, "w": 284.5, "h": 56, "label": "prices 42,000", "tone": "red", "fill": "hachure", "size": 18}, {"id": "hd", "type": "text", "x": 24, "y": 26, "label": "deflator = 462,000 ÷ 420,000 × 100 = 110", "tone": "red", "size": 19}], "note": "Of the ₩62,000 nominal rise, only **₩20,000** (10 more loaves) is more stuff, and ==₩42,000 is higher prices==. Nominal ÷ real × 100 = 110 is the deflator."}]}
```
:::

Each bar is one year's GDP: blue is bread and yellow is coffee. The third bar multiplies 2026 quantities by 2025 prices.

```python
goods = {"bread": {2025: (2000, 100), 2026: (2200, 110)},   # (price, quantity)
         "coffee": {2025: (4000, 50), 2026: (4400, 50)}}

def gdp(price_year, qty_year):
    return sum(g[price_year][0] * g[qty_year][1] for g in goods.values())

nominal_25, nominal_26 = gdp(2025, 2025), gdp(2026, 2026)
real_26 = gdp(2025, 2026)                       # 2026 quantities x 2025 prices
print("nominal 2025:", nominal_25, " nominal 2026:", nominal_26)
print("real 2026 (2025 prices):", real_26)
print(f"nominal growth {nominal_26 / nominal_25 - 1:.1%}, real growth {real_26 / nominal_25 - 1:.1%}")
print("GDP deflator 2026:", round(nominal_26 / real_26 * 100, 1))
```

Output

```text
nominal 2025: 400000  nominal 2026: 462000
real 2026 (2025 prices): 420000
nominal growth 15.5%, real growth 5.0%
GDP deflator 2026: 110.0
```

Nominal GDP grew 15.5%, but the only extra output was 10 loaves of bread, so real growth is 5.0%. A deflator of 110 means prices across the economy rose 10%, and most of the nominal growth was higher prices.

## Why it works

1. Adding different things needs a common unit. Market prices show the relative value people put on things.
2. Adding intermediate goods again counts the same value several times. So only final goods (or value added) are counted.
3. Nominal GDP grows even when only prices rise. To see whether there's really more to use, you hold prices fixed, and that's real GDP.
4. Whatever is made is bought by someone (spending), and the money from selling it becomes someone's income (wages, profits). So measuring by production, spending or income gives the same total in principle.

## What this assumes

::: assume
GDP assumes market prices are a good measure of value. Things not traded in markets, such as housework, leisure and environmental damage, are left out.
:::

- **Limits of the measure**: the Stiglitz–Sen–Fitoussi commission report (2009) concluded that GDP measures production, not quality of life or sustainability. Spending to clean up pollution also raises GDP.
- **How the real statistics are made**: countries follow the international System of National Accounts (SNA). In Korea, the Bank of Korea compiles the national accounts and publishes them in its Economic Statistics System (ECOS).
- **The trouble with fixed prices**: the further you get from the base year, the more weight goods whose prices fell fast, like computers, get compared with reality. So countries use chain-linking, updating the weights every year and linking the years together.

## Where it breaks

- **Domestic vs national**: GDP counts what's made on Korean soil, so it includes what foreigners earn in Korea and leaves out what Korean companies earn in factories abroad. Re-adding by nationality gives gross national income (GNI).
- **Second-hand and financial trades**: selling a used car or trading stocks isn't new production, so it isn't in GDP. Only the brokerage fee counts, as a service produced.
- **Comparing countries**: converting at market exchange rates lets currency swings alone reshuffle the rankings. Also look at the purchasing power parity (PPP) basis, which adjusts for price-level differences.
- **Per person**: to see whether GDP grew only because the population grew, divide by population and look at GDP per person.

## Check yourself

::: check
Nominal GDP grew 15.5%. Why is real growth only 5%?

With prices held at 2025 levels, the only increase is 10 loaves of bread (₩20,000). The rest of the increase came from every price rising 10%.
:::

::: check
With trades of wheat ₩300, flour ₩500 and bread ₩1,000, why does GDP count ₩1,000 and not ₩1,800?

The wheat and flour are already inside the price of the bread, so adding everything counts the same value more than once. Counting only the final good, or adding each stage's value added (300 + 200 + 500), gives ₩1,000.
:::

::: check
Work it out without looking. In 2027, 120 loaves of bread sell at ₩2,400 and 55 cups of coffee at ₩4,800. What is real GDP at 2025 prices?

120 × 2,000 + 55 × 4,000 = 240,000 + 220,000 = ₩460,000.
:::
