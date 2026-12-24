---
{
  "title": "Foreign exchange reserves and intervention",
  "summary": "How a central bank sells or buys the foreign currency it has stored to soften sharp moves in the exchange rate, and where that stops working."
}
---
## Why bother?

What happens when the exchange rate jumps by tens of won in a single day?

Importers can't work out what their payments will cost, and exporters can't work out what they'll receive. Companies and banks with dollar debts suddenly need far more won to repay. So many central banks, Korea's included, keep a store of foreign currency and buy or sell it in the market when moves get lopsided. You need to know how that works, and why it can't go on forever, to judge the hope that "the authorities will stop it" realistically.

## Names first

- **Official reserve assets (foreign exchange reserves)**: foreign assets the central bank and government keep ready to use at any time. The Bank of Korea splits them into foreign currency (deposits and securities), Special Drawing Rights (SDR, a reserve asset created by the International Monetary Fund), the IMF reserve position and gold. On ECOS, the total at the end of November 2026 was $449.26 billion, of which foreign currency was $424.92 billion.
- **FX intervention**: the authorities buying or selling foreign currency on the currency market. To soften a weakening won, they sell dollars (selling intervention).
- **Authorities' net transactions**: foreign currency bought minus foreign currency sold by the authorities over a period. A negative number means net selling. The Bank of Korea publishes it each quarter, about one quarter later.
- **Valuation effect**: reserves rising or falling without any trading, because non-dollar assets such as euros or yen change value when converted into dollars.
- **Usable reserves**: the part of the reserves on the books that can actually be used right away.

Think of a reservoir behind a dam. In a drought (a dollar shortage), water (dollars) is let out to hold the river level (the rate). But if it never rains, the reservoir only shrinks.

## Step by step

All numbers are made up. The slope is the same as the straight-line model on the supply and demand page (each 1 won rise closes the gap between demand and supply by $20 million). We start with reserves of $400.0 billion and a rate of 1,450 won, and at 1,450 won daily dollar demand exceeds supply by $2.0 billion.

::: sketch
```json
{"caption": "While the authorities sell reserves to hold 1,450, reserves shrink; when they stop, the rate jumps at once", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Start", "add": [{"id": "sep", "type": "line", "x": 20, "y": 352, "x2": 620, "y2": 352, "tone": "mute"}, {"id": "rh", "type": "text", "x": 40, "y": 36, "label": "reserves", "tone": "mute", "size": 19}, {"id": "sh", "type": "text", "x": 40, "y": 322, "label": "dollars sold", "tone": "mute", "size": 18}, {"id": "ax", "type": "line", "x": 400, "y": 330, "x2": 400, "y2": 90, "tone": "mute"}, {"id": "axh", "type": "text", "x": 370, "y": 36, "label": "rate", "tone": "mute", "size": 19}, {"id": "tk1450", "type": "text", "x": 314, "y": 280, "label": "1,450", "tone": "mute", "size": 18}, {"id": "tk1550", "type": "text", "x": 314, "y": 180, "label": "1,550", "tone": "mute", "size": 18}, {"id": "rv", "type": "text", "x": 40, "y": 76, "label": "$400.0bn", "size": 30}, {"id": "mk", "type": "circle", "x": 400, "y": 280, "r": 9, "tone": "blue", "fill": "solid"}, {"id": "mkt", "type": "text", "x": 420, "y": 280, "label": "1,450 won", "tone": "blue", "size": 20}, {"id": "pa", "type": "arrow", "x": 490, "y": 266, "x2": 490, "y2": 184, "tone": "mute"}, {"id": "pat", "type": "text", "x": 504, "y": 180, "label": "unchecked", "tone": "mute", "size": 18}, {"id": "push", "type": "text", "x": 420, "y": 310, "label": "$2.0bn short a day", "tone": "red", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 386, "label": "at 1,450, daily demand beats supply by $2.0bn", "size": 19}], "note": "Reserves are **$400.0 billion** and the rate is 1,450 won. But at 1,450, daily dollar demand exceeds supply by ==$2.0 billion==. Left alone, the rate would climb to 1,550.", "guess": {"ask": "If the authorities sell the missing $2.0bn, the rate…", "choices": ["stays at 1,450", "goes to 1,500", "goes to 1,550"], "answer": ["stays at 1,450"]}}, {"title": "Day 1 sale", "remove": ["push"], "add": [{"id": "rv", "type": "text", "x": 40, "y": 76, "label": "$398.0bn", "tone": "red", "size": 30}, {"id": "bl1", "type": "box", "x": 40, "y": 266, "w": 170, "h": 30, "label": "day 1: $2.0bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 386, "label": "they sell the missing $2.0bn: rate unchanged", "tone": "red", "size": 19}], "note": "The authorities **sell the missing $2.0 billion** to fill in supply. Demand and supply match at 1,450, so the rate ==stays put==, and reserves drop to $398.0 billion.", "guess": {"ask": "The same pressure for 5 days. Reserves on day 5?", "choices": ["$398.0bn", "$390.0bn", "$380.0bn"], "answer": ["$390.0bn"]}}, {"title": "Through day 5", "add": [{"id": "rv", "type": "text", "x": 40, "y": 76, "label": "$390.0bn", "tone": "red", "size": 30}, {"id": "bl1", "type": "box", "x": 40, "y": 266, "w": 170, "h": 30, "label": "day 1: $2.0bn", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bl2", "type": "box", "x": 40, "y": 232, "w": 170, "h": 30, "label": "day 2: $2.0bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "bl3", "type": "box", "x": 40, "y": 198, "w": 170, "h": 30, "label": "day 3: $2.0bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "bl4", "type": "box", "x": 40, "y": 164, "w": 170, "h": 30, "label": "day 4: $2.0bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "bl5", "type": "box", "x": 40, "y": 130, "w": 170, "h": 30, "label": "day 5: $2.0bn", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 386, "label": "$10.0bn sold over 5 days: $400.0bn → $390.0bn", "tone": "red", "size": 19}], "note": "The pressure is the same all five days, so they sell $2.0 billion each day. The rate stays at 1,450, but reserves have shrunk to **$390.0 billion**. The cause ==is still there==.", "guess": {"ask": "25% non-dollar assets weaken 4%. Reserves become…", "choices": ["$390.0bn", "$386.1bn", "$374.4bn"], "answer": ["$386.1bn"]}}, {"title": "Valuation effect", "add": [{"id": "rv", "type": "text", "x": 40, "y": 76, "label": "$386.1bn", "tone": "red", "size": 30}, {"id": "bl2", "type": "box", "x": 40, "y": 232, "w": 170, "h": 30, "label": "day 2: $2.0bn", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bl3", "type": "box", "x": 40, "y": 198, "w": 170, "h": 30, "label": "day 3: $2.0bn", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bl4", "type": "box", "x": 40, "y": 164, "w": 170, "h": 30, "label": "day 4: $2.0bn", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "bl5", "type": "box", "x": 40, "y": 130, "w": 170, "h": 30, "label": "day 5: $2.0bn", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "val", "type": "text", "x": 40, "y": 116, "label": "valuation −$3.9bn", "tone": "red", "size": 19}, {"id": "c1", "type": "text", "x": 30, "y": 386, "label": "non-dollar 25%, 4% weaker: 390.0 × 0.99 = $386.1bn", "tone": "red", "size": 19}], "note": "Reserves can shrink without any selling. If the 25% held in euros, yen and the like weakens 4% against the dollar, **$3.9 billion** disappears, leaving ==$386.1 billion==.", "guess": {"ask": "Now intervention stops. The rate goes to…", "choices": ["1,450", "1,500", "1,550"], "answer": ["1,550"]}}, {"title": "Intervention stops", "remove": ["pa", "pat"], "add": [{"id": "rv", "type": "text", "x": 40, "y": 76, "label": "$386.1bn", "size": 30}, {"id": "mk", "type": "circle", "x": 400, "y": 180, "r": 9, "tone": "red", "fill": "solid"}, {"id": "mkt", "type": "text", "x": 420, "y": 180, "label": "1,550 won", "tone": "red", "size": 20}, {"id": "jump", "type": "arrow", "x": 376, "y": 276, "x2": 376, "y2": 190, "tone": "red"}, {"id": "val", "type": "text", "x": 40, "y": 116, "label": "valuation −$3.9bn", "tone": "mute", "size": 19}, {"id": "c1", "type": "text", "x": 30, "y": 386, "label": "2,000 ÷ 20 = 100 won: 1,450 → 1,550", "tone": "red", "size": 19}], "note": "The authorities stop. The $2.0 billion a day of pressure is still there, so the rate jumps by it divided by the slope, **100 won**, to ==1,550== at once. The postponed move arrives all together."}, {"title": "2022, for real", "remove": ["rh", "sh", "ax", "axh", "tk1450", "tk1550", "rv", "bl1", "bl2", "bl3", "bl4", "bl5", "mk", "mkt", "jump", "val"], "add": [{"id": "h22", "type": "text", "x": 30, "y": 36, "label": "Bank of Korea net transactions · ECOS reserves", "tone": "mute", "size": 18}, {"id": "l1", "type": "text", "x": 30, "y": 90, "label": "Q2+Q3 2022 net sales by the authorities", "size": 19}, {"id": "r1", "type": "box", "x": 30, "y": 110, "w": 395.4, "h": 44, "label": "$32.95bn", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "l2", "type": "text", "x": 30, "y": 196, "label": "fall in reserves, end-March → end-Sept 2022", "size": 19}, {"id": "r2", "type": "box", "x": 30, "y": 216, "w": 492.5, "h": 44, "label": "$41.04bn", "tone": "red", "fill": "hachure", "size": 20}, {"id": "gapl", "type": "line", "x": 425.4, "y": 210, "x2": 425.4, "y2": 272, "tone": "mute"}, {"id": "gapt", "type": "text", "x": 433.4, "y": 300, "label": "≈ $8.1bn", "tone": "red", "size": 20}, {"id": "c1", "type": "text", "x": 30, "y": 386, "label": "reserves fell about $8.1bn more than the sales", "tone": "red", "size": 19}], "note": "In 2022, the authorities net sold **$32.95 billion** over two quarters, while reserves fell ==$41.04 billion==. The gap of about $8.1 billion came from other factors, such as the strong dollar shrinking non-dollar assets."}]}
```
:::

On the left are the reserves and the dollars the authorities sold (one block is one day's $2.0 billion). The vertical line on the right is the rate, and the gray arrow shows where the rate would go if nobody stopped it. The last frame is the Bank of Korea's published data for 2022.

```python
reserves, fx = 4000.0, 1450.0       # invented reserves ($100 million) and rate
gap = 20.0                          # how much daily dollar demand exceeds supply at 1,450 ($100 million)
slope = 0.2                         # the supply and demand page's line: $20 million closed per won

for day in range(1, 6):             # the authorities sell the shortfall every day for 5 days
    reserves -= gap
    print(f"day {day}: authorities sell {gap:.0f}, rate held at {fx:,.0f} won, reserves {reserves:,.0f}")

non_usd = 0.25                      # share of reserves not in dollars (assumed)
reserves *= 1 - non_usd * 0.04      # those currencies weaken 4% against the dollar (valuation effect)
print(f"reserves after the valuation effect: {reserves:,.0f}")

fx_free = fx + gap / slope          # where demand and supply meet once intervention stops
print(f"rate if intervention stops: {fx_free:,.0f} won")
```

Output

```text
day 1: authorities sell 20, rate held at 1,450 won, reserves 3,980
day 2: authorities sell 20, rate held at 1,450 won, reserves 3,960
day 3: authorities sell 20, rate held at 1,450 won, reserves 3,940
day 4: authorities sell 20, rate held at 1,450 won, reserves 3,920
day 5: authorities sell 20, rate held at 1,450 won, reserves 3,900
reserves after the valuation effect: 3,861
rate if intervention stops: 1,550 won
```

The code counts in units of $100 million, so 4,000 means $400.0 billion.

How to read it: intervention doesn't change the price; it holds the price by **filling in the missing supply**. If the cause of the pressure stays, only the reserves shrink, and the moment it stops, the postponed move arrives all at once.

## What this assumes

::: assume
The steps above assume the market pressure is the same every day and that the authorities' selling doesn't change what other participants expect. In reality the intervention itself can signal "the authorities will defend this level" and calm the rush, or, if reserves fall fast, feed the belief that "they can't hold out much longer".
:::

- **Data (Bank of Korea publications)**: the authorities' net transactions were −$15.409 billion in Q2 2022 (published 2022-09-30) and −$17.543 billion in Q3 (2023 Annual Report), net selling of $32.95 billion over the two quarters. On ECOS, reserves fell from $457.81 billion at the end of March 2022 to $416.77 billion at the end of September, a drop of $41.04 billion. That's about $8.1 billion more than the net selling, which means other factors, such as the strong dollar shrinking the value of non-dollar assets, were mixed in.
- **Another explanation**: rather than intervening, ways that **keep dollar demand from reaching the market**, such as central bank swap lines or a currency swap with the National Pension Service, can have the same effect. The Bank of Korea's 2023 Annual Report says it signed a currency swap of up to $10 billion with the National Pension Service in September 2022.

## Where it breaks

- **Reserves on the books aren't reserves you can use.** The IMF's Independent Evaluation Office (IEO, 2003) writes that Korea's usable reserves at the end of November 1997 were about $11 billion and falling fast. The same report says they were on track to fall from $8.5 billion on December 14 to $4.5 billion by year end. That's far below the ECOS total for the end of December 1997 ($20.41 billion).
- **The amount of won changes too.** Selling dollars soaks up won from the economy. Measures that offset this are called sterilization.
- **It can't beat a trend.** If the underlying cause, such as an interest rate gap or capital flows, keeps going, intervention only slows the move.
- **Disclosure comes late.** Net transactions are published quarterly, about three months later, so you can't tell right away whether there was intervention today.

## Check yourself

::: check
The authorities sold dollars, yet reserves fell by more than they sold. Give two possible reasons.

The strong dollar may have shrunk the dollar value of non-dollar assets such as euros and yen (the valuation effect). And there are changes that aren't trades, such as financial institutions withdrawing foreign-currency deposits they had placed.
:::

::: check
In the steps above, why does the rate jump 100 won at once when intervention stops after five days?

Because the cause of the pressure (an extra $2.0 billion of demand a day) is still there. Each won closes $20 million, so the rate must rise 2,000 ÷ 20 = 100 won before demand and supply meet.
:::

::: check
In your own words, explain why the 1997 case needs "reserves on the books" kept apart from "usable reserves".

Some money on the books is already tied up or placed elsewhere and can't be sold on the market right away. Only the usable part can go to intervention and debt repayment, so the size of a crisis has to be judged by that number.
:::
