---
{
  "title": "Exchange rate pass-through",
  "summary": "When the won weakens, how much do import prices and consumer prices rise, and why do they rise less than the exchange rate?"
}
---
## Why bother?

If the won/dollar rate rises 10%, do prices rise 10% too?

People say a weaker won makes petrol, imported food and foreign parts dearer. Yet consumer prices don't rise as much as the exchange rate. To answer "how much will the exchange rate push up prices?", you need to know how much passes through, and how fast. That is also one reason central banks keep an eye on the exchange rate.

## Names first

- **Exchange rate pass-through**: a change in the exchange rate moving into import prices, and from there into consumer prices.
- **Pass-through rate**: how many percent a price moves when the exchange rate moves 1%. 100% is full pass-through; 0% is none.
- **Import price index**: the average change in the prices of imports, as an index. The Bank of Korea publishes it **in won** and **in contract currency** (measured in the currency written in the contract).
- **Invoicing currency**: the currency a trade contract states the price in. In 2025, 79.3% of Korea's imports were invoiced in dollars and 6.6% in won (ECOS, imports by settlement currency).
- **Dominant currency paradigm**: a model in which much trade is priced in a third currency, mostly the dollar, so import prices react strongly to the **exchange rate against the dollar** rather than to the trading partner's currency.

Picture water running through several layers of sponge. The shock that enters at the border gets a little thinner each time it passes the shop, the shop's choice and the price basket.

## Step by step

One invented import. It's priced in dollars at $10, and the shop adds 7,000 won of local costs such as shipping, wages, rent and its own margin. The rate starts at 1,300 won per dollar.

::: sketch
```json
{"caption": "One invented import: how much of a 10% rise in the exchange rate reaches its shop price and prices overall (example)", "kind": "frames", "width": 720, "height": 430, "frames": [{"title": "Start", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Start: rate 1,300", "size": 21}, {"id": "base", "type": "line", "x": 170, "y": 330, "x2": 540, "y2": 330}, {"id": "lgi", "type": "text", "x": 24, "y": 261.8, "label": "import cost", "size": 18}, {"id": "lgl", "type": "text", "x": 24, "y": 156.8, "label": "local part", "size": 18}, {"id": "unit", "type": "text", "x": 24, "y": 72, "label": "unit price $10 (unchanged)", "size": 18}, {"id": "oi", "type": "box", "x": 190, "y": 193.5, "w": 140, "h": 136.5, "label": "13,000 won", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "ol", "type": "box", "x": 190, "y": 120, "w": 140, "h": 73.5, "label": "7,000 won", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "ot", "type": "text", "x": 208.9, "y": 100, "label": "20,000 won", "size": 19}, {"id": "or", "type": "text", "x": 209.6, "y": 352, "label": "rate 1,300", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 398, "label": "13,000 + 7,000 = 20,000 won", "size": 19}], "note": "One invented import. It costs $10, and at 1,300 won per dollar the import cost is **13,000 won**. Add 7,000 won of local costs (shipping, wages) and it sells for ==20,000 won==.", "guess": {"ask": "The rate goes to 1,430 (+10%). The import cost becomes…", "choices": ["13,000 won", "14,300 won", "20,000 won"], "answer": ["14,300 won"]}}, {"title": "Border", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "① Border: rate goes to 1,430 (+10%)", "tone": "red", "size": 21}, {"id": "ni", "type": "box", "x": 380, "y": 179.8, "w": 140, "h": 150.2, "label": "14,300 won", "tone": "red", "fill": "hachure", "size": 18}, {"id": "nr", "type": "text", "x": 399.6, "y": 352, "label": "rate 1,430", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 398, "label": "$10 × 1,430 = 14,300 won: import cost +10.0%", "tone": "red", "size": 19}], "note": "The rate rises 10% to 1,430. The price is set in dollars, so the won import cost rises to **14,300 won**, ==the same 10%==. At the border everything passes through.", "guess": {"ask": "The 7,000 won local part stays. The shop price rises by…", "choices": ["+10.0%", "+6.5%", "+3.25%"], "answer": ["+6.5%"]}}, {"title": "Shop", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "② Shop: local part unchanged", "tone": "red", "size": 21}, {"id": "ni", "type": "box", "x": 380, "y": 179.8, "w": 140, "h": 150.2, "label": "14,300 won", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "nl", "type": "box", "x": 380, "y": 106.3, "w": 140, "h": 73.5, "label": "7,000 won", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "nt", "type": "text", "x": 361.6, "y": 86.3, "label": "21,300 won (+6.5%)", "tone": "red", "size": 19}, {"id": "nr", "type": "text", "x": 399.6, "y": 352, "label": "rate 1,430", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 398, "label": "14,300 + 7,000 = 21,300 won: shop price +6.5%", "tone": "red", "size": 19}], "note": "The 7,000 won local part doesn't care about the rate. Even passing on the whole cost rise, the shop price is 21,300 won, only ==+6.5%==. The import cost is **65%** of the price, so 10% × 0.65.", "guess": {"ask": "The shop passes on half of the 1,300 won rise. Price?", "choices": ["20,000 won", "20,650 won", "21,300 won"], "answer": ["20,650 won"]}}, {"title": "Half passed", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "③ Shop passes on only half", "tone": "red", "size": 21}, {"id": "nl", "type": "box", "x": 380, "y": 113.2, "w": 140, "h": 66.7, "label": "6,350 won", "tone": "red", "fill": "hachure", "size": 18}, {"id": "nt", "type": "text", "x": 355.7, "y": 93.2, "label": "20,650 won (+3.25%)", "tone": "red", "size": 19}, {"id": "abs", "type": "text", "x": 530, "y": 146.5, "label": "absorbed: 650", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 398, "label": "20,000 + 1,300 ÷ 2 = 20,650 won: +3.25%", "tone": "red", "size": 19}], "note": "Competition makes the shop pass on only half of the 1,300 won rise; it absorbs the other 650 won from its margin. The shop price is **20,650 won**, ==+3.25%==.", "guess": {"ask": "If this item weighs 10% of the basket, the index moves…", "choices": ["+3.25%", "+0.325%", "+10%"], "answer": ["+0.325%"]}}, {"title": "Basket", "remove": ["base", "lgi", "lgl", "unit", "oi", "ol", "ot", "or", "ni", "nl", "nt", "nr", "abs"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "④ Price basket (invented 10% weight)", "tone": "red", "size": 21}, {"id": "bk", "type": "text", "x": 24, "y": 110, "label": "a consumer price basket: 10 items, equal weights (invented)", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 40, "y": 170, "w": 58, "h": 70, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 104, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c2", "type": "box", "x": 168, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c3", "type": "box", "x": 232, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c4", "type": "box", "x": 296, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c5", "type": "box", "x": 360, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c6", "type": "box", "x": 424, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c7", "type": "box", "x": 488, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c8", "type": "box", "x": 552, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "c9", "type": "box", "x": 616, "y": 170, "w": 58, "h": 70, "tone": "gray"}, {"id": "it", "type": "text", "x": 40, "y": 140, "label": "this item +3.25%", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 398, "label": "+3.25% × 10% = price index +0.325%", "tone": "red", "size": 19}], "note": "A price index averages a basket of many items. If this item weighs **10%** (invented), its +3.25% adds only ==+0.325%== to the whole basket."}, {"title": "Summary", "remove": ["bk", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "it"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Summary: pass-through shrinks at each step", "tone": "red", "size": 21}, {"id": "ll0", "type": "text", "x": 24, "y": 100, "label": "exchange rate", "size": 18}, {"id": "lb0", "type": "box", "x": 240, "y": 84, "w": 360, "h": 32, "tone": "blue", "fill": "hachure"}, {"id": "lv0", "type": "text", "x": 610, "y": 100, "label": "+10.0%", "tone": "blue", "size": 19}, {"id": "ll1", "type": "text", "x": 24, "y": 156, "label": "import cost (border)", "size": 18}, {"id": "lb1", "type": "box", "x": 240, "y": 140, "w": 360, "h": 32, "tone": "blue", "fill": "hachure"}, {"id": "lv1", "type": "text", "x": 610, "y": 156, "label": "+10.0%", "tone": "blue", "size": 19}, {"id": "ll2", "type": "text", "x": 24, "y": 212, "label": "price, all passed", "size": 18}, {"id": "lb2", "type": "box", "x": 240, "y": 196, "w": 234, "h": 32, "tone": "blue", "fill": "hachure"}, {"id": "lv2", "type": "text", "x": 484, "y": 212, "label": "+6.5%", "tone": "blue", "size": 19}, {"id": "ll3", "type": "text", "x": 24, "y": 268, "label": "price, half passed", "size": 18}, {"id": "lb3", "type": "box", "x": 240, "y": 252, "w": 117, "h": 32, "tone": "blue", "fill": "hachure"}, {"id": "lv3", "type": "text", "x": 367, "y": 268, "label": "+3.25%", "tone": "blue", "size": 19}, {"id": "ll4", "type": "text", "x": 24, "y": 324, "label": "index (10% weight)", "size": 18}, {"id": "lb4", "type": "box", "x": 240, "y": 308, "w": 11.7, "h": 32, "tone": "red", "fill": "hachure"}, {"id": "lv4", "type": "text", "x": 261.7, "y": 324, "label": "+0.325%", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 398, "label": "10% in the rate became 0.325% in prices", "tone": "red", "size": 19}], "note": "**+10%** in the rate became +10.0% at the border, +6.5% at the shop, +3.25% when the shop absorbs half, and ==+0.325%== in the price index. The numbers are invented; the shrinking order is the point."}]}
```
:::

The left bar is the shop price at 1,300, the right bar at 1,430. Blue is the import cost, gray the local part, and red marks what changed in this step. The 10% basket weight in the fourth picture is invented for the illustration.

| Step | Rate 1,300 | Rate 1,430 (+10%) | Change |
|---|---|---|---|
| Unit price | $10 | $10 | 0% |
| Import cost in won at the border | 13,000 won | 14,300 won | +10.0% |
| Local part | 7,000 won | 7,000 won | 0% |
| Shop price (whole cost rise passed on) | 20,000 won | 21,300 won | +6.5% |
| Shop price (half passed on) | 20,000 won | 20,650 won | +3.25% |

Here is the same calculation in code.

```python
# One invented import: priced in dollars, sold with a local part added
usd_price = 10            # unit price in dollars (unchanged)
local_cost = 7_000        # local part: shipping, wages, rent, margin (won)
for fx in (1300, 1430):
    border = usd_price * fx              # import cost in won at the border
    retail = border + local_cost         # shop price passing the whole cost on
    print(f"rate {fx}: import cost {border:,} won, shop price {retail:,} won")
print(f"rate {1430/1300-1:+.1%} -> import cost {14300/13000-1:+.1%} -> shop price {21300/20000-1:+.1%}")
# if the shop passes on only half of the cost rise
retail_half = 20_000 + (14_300 - 13_000) / 2
print(f"half passed on: shop price {retail_half:,.0f} won ({retail_half/20000-1:+.2%})")
```

Output

```text
rate 1300: import cost 13,000 won, shop price 20,000 won
rate 1430: import cost 14,300 won, shop price 21,300 won
rate +10.0% -> import cost +10.0% -> shop price +6.5%
half passed on: shop price 20,650 won (+3.25%)
```

## Why it works

Pass-through gets one layer thinner at each step.

1. **Border**: if the price is set in dollars, the won cost rises exactly as much as the rate. Pass-through here is 100%.
2. **Shop**: the local part ignores the exchange rate. The import cost is 65% of the price, so only 10% × 0.65 = 6.5% gets through.
3. **The shop's choice**: if competition makes the shop absorb some of it from its margin, even less gets through. Absorbing half leaves 3.25%.
4. **Price basket**: the consumer price index averages many items, so imports affect overall prices only in proportion to their weight.

## What this assumes

::: assume
This chain assumes the import is priced in dollars, the local part doesn't depend on the exchange rate, and the price set abroad (the contract-currency price) stays put. In reality commodity prices move at the same time, so the exchange rate's share is hard to separate cleanly.
:::

- **Korea, 2022 (ECOS)**: from December 2021 to October 2022, the import price index (2020=100) rose from 127.23 to 156.5 in won (+23.0%) and from 126.94 to 133.41 in contract currency (+5.1%). The won/dollar monthly average went from 1,183.7 to 1,426.66 won, +20.5%. The ratio of the two indexes moved +17.0%, close to the rise in the rate. That fits a model where most imports are priced in dollars and border pass-through is large. That year the won fell less against the yen and the euro than against the dollar (see the 2022 comparison on the exchange-rate quotes page), so yen- and euro-invoiced imports probably narrowed the gap.
- **Research**: Burstein & Gopinath (2014) gathered findings from many countries: exchange rate changes pass only partly into import prices, and far less into consumer prices. Gopinath et al. (2020) found that because so much trade is priced in dollars, import prices react more to the dollar exchange rate than to the bilateral one.
- **Another explanation**: import prices also moved with commodity prices themselves (+5.1% in contract currency). Separating the exchange rate effect from world commodity prices takes both indexes together; the ratio above only gives a rough split.

## Where it breaks

- **Imports paid in won**: if the contract is in won, the exchange rate doesn't pass through at the border. The foreign exporter carries the currency risk instead.
- **Delays**: contracts are signed months ahead, so a rate rise today shows up in import costs later. With stock on the shelves, shop prices change later still.
- **Up versus down**: it's often claimed that prices fall more slowly than they rise, but results differ by product and period.
- **Government-set prices**: tariffs the government sets, like electricity and gas, may not reflect a rate rise right away.

## Check yourself

::: check
In the example, the rate rose 10% but the shop price only 6.5%. Where did the other 3.5% go?

The local part of the price (7,000 won) doesn't depend on the rate, so it didn't rise. The import cost is 65% of the price, so only 10% × 0.65 = 6.5% showed up.
:::

::: check
Why does the Bank of Korea publish an import price index both in won and in contract currency?

The gap between them shows the exchange rate's share. The contract-currency index is the change in prices set abroad; the won index adds the exchange rate change on top.
:::

::: check
Rebuild it without looking: write a function that takes a unit price in dollars, a local part in won and a pass-through share (0 to 1), and returns the shop price before and after a rate change.

New price = old price + (new cost − old cost) × share, where cost = dollar price × rate and old price = old cost + local part.
:::
