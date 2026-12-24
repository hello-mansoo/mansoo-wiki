---
{
  "title": "Reading an exchange rate: a stronger or weaker won",
  "summary": "1,300 won per dollar is the price of one dollar in won. When the number goes up, the won got weaker."
}
---
## Why bother?

The news says "the won-dollar rate went up." Did the won get stronger or weaker?

Read it backwards and every judgment flips. Whether online shopping from the US got pricier, whether your trip costs more, whether your US shares made or lost money in won: you'd get all of them the wrong way round. And for the same event, one person says "+7.69%" while another says "−7.14%". Both are right. They just measured from different sides.

This page has one rule. **An exchange rate is the price of one unit of the currency written first.** That one line answers all of the above.

## Names first

- **Exchange rate**: the ratio at which you swap one currency for another. It's the price of one unit of a currency, written in another currency.
- **Currency pair**: how markets write a rate, such as `USD/KRW 1,300`. USD is the US dollar and KRW is the Korean won; these are international currency codes (ISO 4217).
- **Base currency**: the front of the pair, the one that counts as "one unit". In `USD/KRW` it is the dollar.
- **Quote currency**: the back of the pair, the unit the price is written in. In `USD/KRW` it is the won.
- **Won-dollar rate**: the name Korean news and the Bank of Korea use. The number is the same as the market's `USD/KRW`: read it as "won per dollar". The name puts the currencies in the opposite order from the market code, which is confusing, but both mean the price of one dollar in won.
- **Direct quotation**: one unit of foreign money priced in our money, like "$1 = 1,300 won".
- **Indirect quotation**: one unit of our money priced in foreign money, like "1 won = $0.000769".
- **Depreciation (a weaker won)**: one won buys less foreign money. The won-dollar number goes **up**.
- **Appreciation (a stronger won)**: one won buys more foreign money. The won-dollar number goes **down**.
- **Cross rate**: a third rate worked out through two others, such as the yen price of a dollar from the won-dollar and won-yen rates.

Think of a **price tag in a shop**. The shelf says "one apple, 2,000 won"; the currency market says "one dollar, 1,300 won". The thing on the shelf is the dollar, and the money you pay with is the won. When the number on the tag goes up, the thing (the dollar) got dearer, which is the same as saying the money (the won) got weaker.

## Where we start

The numbers are made up for the explanation (they are not real quotes).

| Item | Value |
|---|---|
| Won-dollar rate | 1,300 won (price of $1 in won) |
| Price of 1 won in dollars (the reciprocal) | $0.000769 |
| $100 sneakers from a US shop | 130,000 won |
| Dollars my 1,000,000 won can buy | $769.23 |

There is only one kind of event: "the rate changes." We'll follow what happens to the sneakers' price and to my 1,000,000 won as the number moves 1,300 → 1,400 → 1,300 → 1,200.

## Step by step

Two lines of rules.

1. Won price of a dollar item = dollar price × rate
2. Dollars your won can buy = won ÷ rate

One multiplies and the other divides. So when the rate rises, one gets bigger and the other gets smaller.

::: sketch
```json
{"caption": "As won per dollar goes 1,300 → 1,400 → 1,300 → 1,200: the sneakers' price and my 1,000,000 won", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Start: 1,300 won", "add": [{"id": "tag", "type": "box", "x": 170, "y": 22, "w": 300, "h": 56, "label": "$1 = 1,300 won", "tone": "ink", "size": 26}, {"id": "base", "type": "line", "x": 60, "y": 330, "x2": 590, "y2": 330, "tone": "gray"}, {"id": "barL", "type": "box", "x": 100, "y": 144, "w": 150, "h": 186, "label": "130,000 won", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "barR", "type": "box", "x": 385, "y": 145, "w": 150, "h": 185, "label": "$769.23", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "capL", "type": "text", "x": 78, "y": 362, "label": "$100 sneakers, in won", "size": 19}, {"id": "capR", "type": "text", "x": 362, "y": 362, "label": "my 1,000,000 won, in $", "size": 19}], "note": "The price tag says **$1 = 1,300 won**. $100 sneakers cost 100 × 1,300 = 130,000 won, and my 1,000,000 won buys 1,000,000 ÷ 1,300 = $769.23.", "guess": {"ask": "If the rate rises to 1,400, what happens to the sneakers' price in won?", "choices": ["cheaper", "same", "dearer"], "answer": ["dearer"]}}, {"title": "1,300 → 1,400", "add": [{"id": "tag", "type": "box", "x": 170, "y": 22, "w": 300, "h": 56, "label": "$1 = 1,400 won", "tone": "red", "size": 26}, {"id": "barL", "type": "box", "x": 100, "y": 130, "w": 150, "h": 200, "label": "140,000 won", "tone": "red", "fill": "hachure", "size": 22}, {"id": "barR", "type": "box", "x": 385, "y": 159, "w": 150, "h": 171, "label": "$714.29", "tone": "red", "fill": "hachure", "size": 22}, {"id": "chgL", "type": "text", "x": 260, "y": 148, "label": "+7.69%", "tone": "red", "size": 20}, {"id": "chgR", "type": "text", "x": 545, "y": 177, "label": "−7.14%", "tone": "red", "size": 20}], "note": "The number rose to **1,400**. The sneakers now cost ==140,000 won (+7.69%)==, and 1,000,000 won buys only **$714.29 (−7.14%)**. The number went up, yet the won got weaker. That's a **weaker won** (depreciation).", "guess": {"ask": "Going from 1,400 back to 1,300, by how much does the won's value rise?", "choices": ["+7.14%", "+7.69%", "+8.33%"], "answer": ["+7.69%"]}}, {"title": "1,400 → 1,300", "add": [{"id": "tag", "type": "box", "x": 170, "y": 22, "w": 300, "h": 56, "label": "$1 = 1,300 won", "tone": "red", "size": 26}, {"id": "barL", "type": "box", "x": 100, "y": 144, "w": 150, "h": 186, "label": "130,000 won", "tone": "red", "fill": "hachure", "size": 22}, {"id": "barR", "type": "box", "x": 385, "y": 145, "w": 150, "h": 185, "label": "$769.23", "tone": "red", "fill": "hachure", "size": 22}, {"id": "chgL", "type": "text", "x": 260, "y": 162, "label": "−7.14%", "tone": "red", "size": 20}, {"id": "chgR", "type": "text", "x": 545, "y": 163, "label": "+7.69%", "tone": "red", "size": 20}], "note": "Back to 1,300. The won gains ==+7.69%==. It lost 7.14% on the way up, but needs 7.69% to get back, because the number we divide by grew to 1,400.", "guess": {"ask": "At 1,200, how many dollars does 1,000,000 won buy?", "choices": ["fewer", "the same", "more"], "answer": ["more"]}}, {"title": "1,300 → 1,200", "add": [{"id": "tag", "type": "box", "x": 170, "y": 22, "w": 300, "h": 56, "label": "$1 = 1,200 won", "tone": "red", "size": 26}, {"id": "barL", "type": "box", "x": 100, "y": 159, "w": 150, "h": 171, "label": "120,000 won", "tone": "red", "fill": "hachure", "size": 22}, {"id": "barR", "type": "box", "x": 385, "y": 130, "w": 150, "h": 200, "label": "$833.33", "tone": "red", "fill": "hachure", "size": 22}, {"id": "chgL", "type": "text", "x": 260, "y": 177, "label": "−7.69%", "tone": "red", "size": 20}, {"id": "chgR", "type": "text", "x": 545, "y": 148, "label": "+8.33%", "tone": "red", "size": 20}], "note": "The number fell to **1,200**. The sneakers cost 120,000 won (−7.69%), and 1,000,000 won buys ==$833.33 (+8.33%)==. A lower number means a stronger won (appreciation).", "guess": {"ask": "When the number goes up, is the won stronger or weaker?", "choices": ["stronger", "weaker"], "answer": ["weaker"]}}, {"title": "Summary", "remove": ["tag", "base", "barL", "barR", "capL", "capR", "chgL", "chgR"], "add": [{"id": "h0", "type": "text", "x": 30, "y": 36, "label": "rate", "tone": "mute", "size": 19}, {"id": "h1", "type": "text", "x": 140, "y": 36, "label": "$100 item", "tone": "mute", "size": 19}, {"id": "h2", "type": "text", "x": 300, "y": 36, "label": "1M won", "tone": "mute", "size": 19}, {"id": "h3", "type": "text", "x": 460, "y": 36, "label": "the won", "tone": "mute", "size": 19}, {"id": "r0c0", "type": "text", "x": 30, "y": 82, "label": "1,300", "size": 20}, {"id": "r0c1", "type": "text", "x": 140, "y": 82, "label": "130,000 won", "size": 20}, {"id": "r0c2", "type": "text", "x": 300, "y": 82, "label": "$769.23", "size": 20}, {"id": "r0c3", "type": "text", "x": 460, "y": 82, "label": "start", "size": 20}, {"id": "r1c0", "type": "text", "x": 30, "y": 126, "label": "1,400", "size": 20}, {"id": "r1c1", "type": "text", "x": 140, "y": 126, "label": "140,000 won", "size": 20}, {"id": "r1c2", "type": "text", "x": 300, "y": 126, "label": "$714.29", "size": 20}, {"id": "r1c3", "type": "text", "x": 460, "y": 126, "label": "weaker −7.14%", "size": 20}, {"id": "r2c0", "type": "text", "x": 30, "y": 170, "label": "1,300", "size": 20}, {"id": "r2c1", "type": "text", "x": 140, "y": 170, "label": "130,000 won", "size": 20}, {"id": "r2c2", "type": "text", "x": 300, "y": 170, "label": "$769.23", "size": 20}, {"id": "r2c3", "type": "text", "x": 460, "y": 170, "label": "stronger +7.69%", "size": 20}, {"id": "r3c0", "type": "text", "x": 30, "y": 214, "label": "1,200", "size": 20}, {"id": "r3c1", "type": "text", "x": 140, "y": 214, "label": "120,000 won", "size": 20}, {"id": "r3c2", "type": "text", "x": 300, "y": 214, "label": "$833.33", "size": 20}, {"id": "r3c3", "type": "text", "x": 460, "y": 214, "label": "stronger +8.33%", "size": 20}, {"id": "rule1", "type": "text", "x": 30, "y": 300, "tone": "red", "size": 22, "label": "number up = dollar dearer = weaker won"}, {"id": "rule2", "type": "text", "x": 30, "y": 350, "tone": "blue", "size": 22, "label": "number down = dollar cheaper = stronger won"}], "note": "All four states in rows. When the number goes up, the dollar got dearer and **the won got weaker**. When it goes down, the opposite."}]}
```
:::

The tag at the top is the current rate. The left bar is what the $100 sneakers cost in won; the right bar is how many dollars my 1,000,000 won buys. Bars start at zero. Red marks what changed in this step, and the number beside each bar is the change from the step before.

Here is the code behind the picture.

```python
path = [1300, 1400, 1300, 1200]   # invented won-per-dollar path (price of $1 in won)
won = 1_000_000                    # the won in my wallet
for r in path:
    print(f"$1={r:,} won  $100 sneakers={100 * r:,} won  1M won=${won / r:,.2f}")
print()
for a, b in zip(path, path[1:]):
    dollar = b / a - 1             # change in the dollar's value (measured in won)
    krw = a / b - 1                # change in the won's value (measured in dollars)
    print(f"{a:,}->{b:,}: dollar {dollar:+.2%}, won {krw:+.2%}")
```

Output

```text
$1=1,300 won  $100 sneakers=130,000 won  1M won=$769.23
$1=1,400 won  $100 sneakers=140,000 won  1M won=$714.29
$1=1,300 won  $100 sneakers=130,000 won  1M won=$769.23
$1=1,200 won  $100 sneakers=120,000 won  1M won=$833.33

1,300->1,400: dollar +7.69%, won -7.14%
1,400->1,300: dollar -7.14%, won +7.69%
1,300->1,200: dollar -7.69%, won +8.33%
```

## Why it works

1. A rate is a **price**. In "one dollar = 1,300 won", the thing is the dollar and the money is the won.
2. When a thing's price rises, the same money buys less of it. So when the number rises, the won's power (its value measured in dollars) falls.
3. The won's value is the rate flipped over: its reciprocal, 1 ÷ rate. That's why the rate and the won's value always move in opposite directions.
4. The percentages aren't symmetric because of the denominator. The dollar's change divides the new value by the old one; the won's change divides the old value by the new one. Different divisors give different sizes. Small moves look almost the same; big moves drift far apart.
5. Korea writes the won-dollar rate as "won per dollar" (direct quotation). Like a shop's price tag, it shows the price of one unit of foreign money in won, which matches everyday thinking.

::: why
Remember just "the number = the price of one unit of the first currency." If the price goes up, that currency got dearer, and the currency you pay with got weaker.
:::

## What this assumes

::: assume
"The won-dollar number tells you how strong the won is" is a simplification. The number is only **the relative price of two currencies, the won and the dollar**. It can't tell you on its own whether the won got weaker or the dollar got stronger.
:::

**Does real data agree?** Take the Bank of Korea's statistics system (ECOS) base rates on the first business day of 2022 (January 3) and the last posting of the year (December 30). The change in the won's value is worked out as "old ÷ new − 1".

| Currency | 2022-01-03 | 2022-12-30 | Change in the won's value |
|---|---|---|---|
| Won per dollar | 1,185.5 | 1,267.3 | −6.5% (dollar +6.9%) |
| Won per 100 yen | 1,029.57 | 953.18 | +8.0% |
| Won per yuan | 186.26 | 181.44 | +2.7% |
| Won per euro | 1,348.33 | 1,351.2 | −0.2% (almost flat) |

The won was weaker only against the dollar; against the yen and the yuan it got stronger. So a large part of that year's won-dollar move was "the dollar got stronger".

**Is there another way to explain it?** You can measure a currency's strength against many partners at once, weighting each rate by trade. That is the **effective exchange rate**, and the Bank for International Settlements (BIS) publishes an index for each country. An index of the dollar's side alone is on the dollar index page.

**Which number is also an assumption.** On the same day, the intraday trade price, the 3:30 p.m. close, the base rate and a bank's posted rate all differ. In ECOS, the won-dollar 3:30 p.m. close on 2026-12-21 was 1,332.4 won, while the base rate that day was 1,340.9 won. As of late 2026, the base rate is the volume-weighted average of brokered trades from 9:00 to 3:30 p.m. on the latest trading day. From 2027-01-01 it switches to a 4 p.m. time-weighted average rate (see the page on base rates and cash and wire rates).

## Where it breaks

- **"The rate went up" is not good news by default.** Who gains depends on what you hold. People holding dollars and exporters see their won amounts grow; importers and travelers who must pay in dollars pay more.
- **Some pairs read the other way.** Euros and pounds are quoted with the euro or pound first, as in `EUR/USD 1.10`. When this number rises, the euro is stronger and the dollar weaker. That's the opposite direction from the won-dollar rate, so don't mix the two.
- **Yen comes per 100.** Korea quotes the yen as won per 100 yen by custom. "950 won per 100 yen" means 1 yen is 9.5 won. Read it as per 1 yen and you're off by a factor of 100. Going through this and 1,300 won per dollar gives a cross rate: one dollar costs 1,300 ÷ 9.5 = 136.84 yen.
- **The bigger the move, the further the two percentages drift apart.** On ECOS 3:30 p.m. closes, the won-dollar rate went from 912.5 won on 1997-10-01 to 1,962 won on 12-23. That's +115.0% for the dollar but −53.5% for the won. Always say which side your percentage is from.
- **Pegged currencies or ones with capital controls** have a price the government sets. The quote looks the same, but there's no promise you can actually trade at that number.

```python
yen = 950 / 100                    # 950 won per 100 yen -> won price of 1 yen
print(f"1 yen = {yen} won, $1 = {1300 / yen:.2f} yen")
print(f"1997: dollar {1962 / 912.5 - 1:+.1%}, won {912.5 / 1962 - 1:+.1%}")
```

Output

```text
1 yen = 9.5 won, $1 = 136.84 yen
1997: dollar +115.0%, won -53.5%
```

## Compared with

:::: compare
::: col
**Won per dollar (USD/KRW)**

- Base currency: the dollar
- Number = price of $1 in won
- Number up → stronger dollar · **weaker won**
:::
::: col
**Dollars per euro (EUR/USD)**

- Base currency: the euro
- Number = price of €1 in dollars
- Number up → stronger euro · **weaker dollar**
:::
::::

It's the same idea as "+50% then −50% doesn't get you back to even" from the return calculation page. A percentage uses the starting value as its denominator, so ups and downs aren't symmetric. If you want symmetry, use the **log return**: the natural logarithm (ln) of the ratio of two values. ln(1,400 ÷ 1,300) = +0.0741 and ln(1,300 ÷ 1,400) = −0.0741: same size, opposite sign.

::: fold
**If you know JavaScript**

It's like storing a price in one variable and getting the other side with `1 / price`. There is only one piece of information; you can read it in two directions.

```javascript
const usdkrw = 1400;               // price of $1 in won
const krwusd = 1 / usdkrw;         // price of 1 won in dollars: the same fact, flipped
console.log(krwusd.toFixed(6), (1_000_000 * krwusd).toFixed(2));
console.log(Math.log(1400 / 1300).toFixed(4), Math.log(1300 / 1400).toFixed(4));
```

Output

```text
0.000714 714.29
0.0741 -0.0741
```

Python's `f"{x:.2f}"` format and JavaScript's `toFixed(2)` method both give a string rounded to two decimal places.
:::

## Check yourself

::: check
"The won-dollar rate rose from 1,380 to 1,420." Did the won get stronger or weaker? How does the number of dollars 1,000,000 won buys change?

Weaker. The won price of a dollar went up, so the same won buys fewer dollars: from 1,000,000 ÷ 1,380 ≈ $724.64 down to 1,000,000 ÷ 1,420 ≈ $704.23.
:::

::: check
When the rate goes from 1,300 to 1,400, are "the dollar rose 7.69%" and "the won fell 7.14%" both true? Explain in your own words why the numbers differ.

Both are true. The dollar side uses 1,300 as the denominator (1,400 ÷ 1,300 − 1); the won side uses 1,400 (1,300 ÷ 1,400 − 1). The won's value is the reciprocal of the rate, so the division runs the other way.
:::

::: check
EUR/USD fell from 1.10 to 1.05. Which got stronger, the euro or the dollar?

The dollar. This quote is the dollar price of one euro, so a lower number means the euro got cheaper (weaker) and the dollar got stronger.
:::

::: check
Rebuild it without looking: for the won-dollar path [1,400, 1,470, 1,400], write code that prints the dollar-side and won-side change for each leg. Then say in one sentence why the two sizes differ.

Print `b / a - 1` and `a / b - 1`. 1,400 → 1,470 is dollar +5.00%, won −4.76%; 1,470 → 1,400 is dollar −4.76%, won +5.00%. The denominators are the old value and the new value respectively, so the sizes differ.
:::
