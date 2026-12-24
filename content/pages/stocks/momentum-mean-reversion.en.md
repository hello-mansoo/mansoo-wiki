---
{
  "title": "Momentum and mean reversion",
  "summary": "One view says what rose keeps rising; the other says a stretched price snaps back. Which one holds depends on the time frame."
}
---
## Why bother?

A stock has jumped over the last few days. Will it keep going, or come back down?

Both thoughts arrive at once: "it has momentum, so it'll rise further" and "it's gone too far, so it'll fall back". The same price history leads to opposite conclusions, so you can't build a rule until you know which side has evidence over which time frame. Most trading rules quietly assume one of these two views.

## Names first

- **Momentum**: the tendency of assets that rose a lot recently to keep doing relatively better over the next period.
- **Mean reversion**: the tendency of a price or return that has drifted far from its average to move back toward it.
- **Reversal**: past losers becoming winners and past winners becoming losers. It's mean reversion showing up in the ranking between stocks.
- **Lookback and holding period**: how far back you look to make the signal, and how long you hold once you follow it.
- **Moving average**: the average of the last few days' closes. Each day the window slides forward by one.

As a picture: momentum says "a rolling ball keeps rolling", mean reversion says "a stretched rubber band snaps back". Whether the price is a ball or a rubber band depends on the time frame and the market.

## Step by step

Let's run both rules on one made-up 13-day close path: `100, 102, 104, 107, 110, 113, 115, 111, 114, 110, 113, 109, 112`. It climbs steadily at first and zigzags from day 7. Both accounts start at 100, with no costs.

- **Momentum rule**: if today's close is above the close 3 days ago, hold tomorrow.
- **Mean-reversion rule**: if today's close is below the last 3 days' average, hold tomorrow.

::: sketch
```json
{"caption": "One made-up 13-day price path run through a momentum rule and a mean-reversion rule (accounts start at 100)", "kind": "frames", "width": 900, "height": 430, "frames": [{"title": "start (days 0-3)", "add": [{"id": "dh", "type": "text", "x": 20, "y": 306, "label": "day", "tone": "mute", "size": 18}, {"id": "rlm", "type": "text", "x": 20, "y": 340, "label": "momentum", "tone": "mute", "size": 18}, {"id": "alm", "type": "text", "x": 610, "y": 60, "label": "momentum account", "tone": "mute", "size": 18}, {"id": "rlr", "type": "text", "x": 20, "y": 384, "label": "mean rev.", "tone": "mute", "size": 18}, {"id": "alr", "type": "text", "x": 610, "y": 200, "label": "mean-reversion account", "tone": "mute", "size": 18}, {"id": "d0", "type": "text", "x": 144.4, "y": 306, "label": "0", "tone": "mute", "size": 18}, {"id": "p0", "type": "circle", "x": 150, "y": 259, "r": 4, "fill": "solid"}, {"id": "d1", "type": "text", "x": 176.4, "y": 306, "label": "1", "tone": "mute", "size": 18}, {"id": "p1", "type": "circle", "x": 182, "y": 238, "r": 4, "fill": "solid"}, {"id": "pl1", "type": "line", "x": 150, "y": 259, "x2": 182, "y2": 238}, {"id": "d2", "type": "text", "x": 208.4, "y": 306, "label": "2", "tone": "mute", "size": 18}, {"id": "p2", "type": "circle", "x": 214, "y": 217, "r": 4, "fill": "solid"}, {"id": "pl2", "type": "line", "x": 182, "y": 238, "x2": 214, "y2": 217}, {"id": "d3", "type": "text", "x": 240.4, "y": 306, "label": "3", "tone": "red", "size": 18}, {"id": "p3", "type": "circle", "x": 246, "y": 185.5, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl3", "type": "line", "x": 214, "y": 217, "x2": 246, "y2": 185.5}, {"id": "ml3", "type": "line", "x": 214, "y": 238, "x2": 246, "y2": 213.5, "tone": "mute"}, {"id": "pv", "type": "text", "x": 256, "y": 165.5, "label": "107", "tone": "red", "size": 19}, {"id": "mal", "type": "text", "x": 194, "y": 264, "label": "3-day avg", "tone": "mute", "size": 18}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "100.0", "size": 28}, {"id": "asm", "type": "text", "x": 610, "y": 136, "label": "tomorrow: hold", "tone": "blue", "size": 19}, {"id": "avr", "type": "text", "x": 610, "y": 236, "label": "100.0", "size": 28}, {"id": "asr", "type": "text", "x": 610, "y": 276, "label": "tomorrow: cash", "tone": "mute", "size": 19}], "note": "Day 3 closes at ==107==, above 100 three days earlier, so momentum will **hold** tomorrow. It's above the 3-day average of 104.3, so mean reversion stays in **cash**.", "guess": {"ask": "Day 4 closes at 110. The momentum account?", "choices": ["100.0", "102.8", "107.5"], "answer": ["102.8"]}}, {"title": "days 4-6: the climb", "add": [{"id": "d3", "type": "text", "x": 240.4, "y": 306, "label": "3", "tone": "mute", "size": 18}, {"id": "p3", "type": "circle", "x": 246, "y": 185.5, "r": 4, "fill": "solid"}, {"id": "d4", "type": "text", "x": 272.4, "y": 306, "label": "4", "tone": "mute", "size": 18}, {"id": "p4", "type": "circle", "x": 278, "y": 154, "r": 4, "fill": "solid"}, {"id": "pl4", "type": "line", "x": 246, "y": 185.5, "x2": 278, "y2": 154}, {"id": "ml4", "type": "line", "x": 246, "y": 213.5, "x2": 278, "y2": 185.5, "tone": "mute"}, {"id": "hm4", "type": "box", "x": 266, "y": 328, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "d5", "type": "text", "x": 304.4, "y": 306, "label": "5", "tone": "mute", "size": 18}, {"id": "p5", "type": "circle", "x": 310, "y": 122.5, "r": 4, "fill": "solid"}, {"id": "pl5", "type": "line", "x": 278, "y": 154, "x2": 310, "y2": 122.5}, {"id": "ml5", "type": "line", "x": 278, "y": 185.5, "x2": 310, "y2": 154, "tone": "mute"}, {"id": "hm5", "type": "box", "x": 298, "y": 328, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "d6", "type": "text", "x": 336.4, "y": 306, "label": "6", "tone": "red", "size": 18}, {"id": "p6", "type": "circle", "x": 342, "y": 101.5, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl6", "type": "line", "x": 310, "y": 122.5, "x2": 342, "y2": 101.5}, {"id": "ml6", "type": "line", "x": 310, "y": 154, "x2": 342, "y2": 126, "tone": "mute"}, {"id": "hm6", "type": "box", "x": 330, "y": 328, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 352, "y": 81.5, "label": "115", "tone": "red", "size": 19}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "107.5", "tone": "red", "size": 28}], "note": "A steady climb to 115. Momentum holds all three days and reaches ==107.5==. The price is always above its average, so mean reversion sits in **cash** at 100.0.", "guess": {"ask": "Day 7 falls to 111. Who loses?", "choices": ["momentum", "mean reversion", "both"], "answer": ["momentum"]}}, {"title": "day 7: the turn", "add": [{"id": "d6", "type": "text", "x": 336.4, "y": 306, "label": "6", "tone": "mute", "size": 18}, {"id": "p6", "type": "circle", "x": 342, "y": 101.5, "r": 4, "fill": "solid"}, {"id": "d7", "type": "text", "x": 368.4, "y": 306, "label": "7", "tone": "red", "size": 18}, {"id": "p7", "type": "circle", "x": 374, "y": 143.5, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl7", "type": "line", "x": 342, "y": 101.5, "x2": 374, "y2": 143.5}, {"id": "ml7", "type": "line", "x": 342, "y": 126, "x2": 374, "y2": 122.5, "tone": "mute"}, {"id": "hm7", "type": "box", "x": 362, "y": 328, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 384, "y": 123.5, "label": "111", "tone": "red", "size": 19}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "103.7", "tone": "red", "size": 28}, {"id": "asr", "type": "text", "x": 610, "y": 276, "label": "tomorrow: hold", "tone": "blue", "size": 19}], "note": "Down 3.5% to 111. Only momentum was holding, so only it shrinks, to ==103.7==. 111 is below the 3-day average of 113, so mean reversion signals **hold** for the first time.", "guess": {"ask": "Day 8 rises to 114. The mean-reversion account?", "choices": ["100.0", "102.7", "105.5"], "answer": ["102.7"]}}, {"title": "day 8: bounce back", "add": [{"id": "d7", "type": "text", "x": 368.4, "y": 306, "label": "7", "tone": "mute", "size": 18}, {"id": "p7", "type": "circle", "x": 374, "y": 143.5, "r": 4, "fill": "solid"}, {"id": "d8", "type": "text", "x": 400.4, "y": 306, "label": "8", "tone": "red", "size": 18}, {"id": "p8", "type": "circle", "x": 406, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl8", "type": "line", "x": 374, "y": 143.5, "x2": 406, "y2": 112}, {"id": "ml8", "type": "line", "x": 374, "y": 122.5, "x2": 406, "y2": 119, "tone": "mute"}, {"id": "hm8", "type": "box", "x": 394, "y": 328, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "hr8", "type": "box", "x": 394, "y": 372, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 416, "y": 92, "label": "114", "tone": "red", "size": 19}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "106.5", "tone": "red", "size": 28}, {"id": "avr", "type": "text", "x": 610, "y": 236, "label": "102.7", "tone": "red", "size": 28}, {"id": "asr", "type": "text", "x": 610, "y": 276, "label": "tomorrow: cash", "tone": "mute", "size": 19}], "note": "Back up to 114. Both were holding: momentum 106.5, mean reversion ==102.7==. 114 is above the average (113.3), so mean reversion goes to cash tomorrow."}, {"title": "day 9", "add": [{"id": "d8", "type": "text", "x": 400.4, "y": 306, "label": "8", "tone": "mute", "size": 18}, {"id": "p8", "type": "circle", "x": 406, "y": 112, "r": 4, "fill": "solid"}, {"id": "d9", "type": "text", "x": 432.4, "y": 306, "label": "9", "tone": "red", "size": 18}, {"id": "p9", "type": "circle", "x": 438, "y": 154, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl9", "type": "line", "x": 406, "y": 112, "x2": 438, "y2": 154}, {"id": "ml9", "type": "line", "x": 406, "y": 119, "x2": 438, "y2": 136.5, "tone": "mute"}, {"id": "hm9", "type": "box", "x": 426, "y": 328, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 448, "y": 134, "label": "110", "tone": "red", "size": 19}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "102.8", "tone": "red", "size": 28}, {"id": "asm", "type": "text", "x": 610, "y": 136, "label": "tomorrow: cash", "tone": "mute", "size": 19}, {"id": "avr", "type": "text", "x": 610, "y": 236, "label": "102.7", "size": 28}, {"id": "asr", "type": "text", "x": 610, "y": 276, "label": "tomorrow: hold", "tone": "blue", "size": 19}], "note": "Down to 110. Momentum was holding and drops to ==102.8==; mean reversion was in cash and stays put. Now momentum is in cash and mean reversion will **hold**.", "guess": {"ask": "Day 10 rises to 113. Who gains?", "choices": ["momentum", "mean reversion"], "answer": ["mean reversion"]}}, {"title": "day 10", "add": [{"id": "d9", "type": "text", "x": 432.4, "y": 306, "label": "9", "tone": "mute", "size": 18}, {"id": "p9", "type": "circle", "x": 438, "y": 154, "r": 4, "fill": "solid"}, {"id": "d10", "type": "text", "x": 458.8, "y": 306, "label": "10", "tone": "red", "size": 18}, {"id": "p10", "type": "circle", "x": 470, "y": 122.5, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl10", "type": "line", "x": 438, "y": 154, "x2": 470, "y2": 122.5}, {"id": "ml10", "type": "line", "x": 438, "y": 136.5, "x2": 470, "y2": 129.5, "tone": "mute"}, {"id": "hr10", "type": "box", "x": 458, "y": 372, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 480, "y": 102.5, "label": "113", "tone": "red", "size": 19}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "102.8", "size": 28}, {"id": "asm", "type": "text", "x": 610, "y": 136, "label": "tomorrow: hold", "tone": "blue", "size": 19}, {"id": "avr", "type": "text", "x": 610, "y": 236, "label": "105.5", "tone": "red", "size": 28}, {"id": "asr", "type": "text", "x": 610, "y": 276, "label": "tomorrow: cash", "tone": "mute", "size": 19}], "note": "Up to 113. Only mean reversion was holding: ==105.5==. Momentum switches to hold only after seeing the rise. It's always **one beat late**."}, {"title": "day 11", "add": [{"id": "d10", "type": "text", "x": 458.8, "y": 306, "label": "10", "tone": "mute", "size": 18}, {"id": "p10", "type": "circle", "x": 470, "y": 122.5, "r": 4, "fill": "solid"}, {"id": "d11", "type": "text", "x": 490.8, "y": 306, "label": "11", "tone": "red", "size": 18}, {"id": "p11", "type": "circle", "x": 502, "y": 164.5, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl11", "type": "line", "x": 470, "y": 122.5, "x2": 502, "y2": 164.5}, {"id": "ml11", "type": "line", "x": 470, "y": 129.5, "x2": 502, "y2": 147, "tone": "mute"}, {"id": "hm11", "type": "box", "x": 490, "y": 328, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 512, "y": 144.5, "label": "109", "tone": "red", "size": 19}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "99.2", "tone": "red", "size": 28}, {"id": "asm", "type": "text", "x": 610, "y": 136, "label": "tomorrow: cash", "tone": "mute", "size": 19}, {"id": "avr", "type": "text", "x": 610, "y": 236, "label": "105.5", "size": 28}, {"id": "asr", "type": "text", "x": 610, "y": 276, "label": "tomorrow: hold", "tone": "blue", "size": 19}], "note": "Momentum was holding on the day it fell to 109, so it ends at ==99.2==, below the 100 it started with.", "guess": {"ask": "Day 12 rises to 112. The mean-reversion account?", "choices": ["105.5", "108.4", "99.2"], "answer": ["108.4"]}}, {"title": "day 12: end", "remove": ["asm", "asr"], "add": [{"id": "d11", "type": "text", "x": 490.8, "y": 306, "label": "11", "tone": "mute", "size": 18}, {"id": "p11", "type": "circle", "x": 502, "y": 164.5, "r": 4, "fill": "solid"}, {"id": "d12", "type": "text", "x": 522.8, "y": 306, "label": "12", "tone": "red", "size": 18}, {"id": "p12", "type": "circle", "x": 534, "y": 133, "r": 6, "tone": "red", "fill": "solid"}, {"id": "pl12", "type": "line", "x": 502, "y": 164.5, "x2": 534, "y2": 133}, {"id": "ml12", "type": "line", "x": 502, "y": 147, "x2": 534, "y2": 140, "tone": "mute"}, {"id": "hr12", "type": "box", "x": 522, "y": 372, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 544, "y": 113, "label": "112", "tone": "red", "size": 19}, {"id": "avm", "type": "text", "x": 610, "y": 96, "label": "99.2", "size": 28}, {"id": "avr", "type": "text", "x": 610, "y": 236, "label": "108.4", "tone": "red", "size": 28}], "note": "Mean reversion was holding on the rise to 112 and finishes at ==108.4==; momentum ends at 99.2. **Momentum** won the climb, **mean reversion** won the zigzag."}]}
```
:::

The black line is the price and the gray line the 3-day moving average. In the two strips below, a blue square means that rule held on that day; the accounts are on the right.

Here's the same calculation in code.

```python
prices = [100, 102, 104, 107, 110, 113, 115, 111, 114, 110, 113, 109, 112]  # 13 daily closes (example)
k = 3                                       # compare with 3 days ago; 3-day average
mom = rev = 100.0                           # both accounts start at 100
hold_mom = hold_rev = False                 # holding today? (decided by yesterday's signal)
for t in range(k, len(prices)):
    r = prices[t] / prices[t - 1] - 1       # today's return
    if hold_mom: mom *= 1 + r
    if hold_rev: rev *= 1 + r
    ma = sum(prices[t - k + 1:t + 1]) / k   # last 3 days' average
    hold_mom = prices[t] > prices[t - k]    # momentum: above 3 days ago -> hold tomorrow
    hold_rev = prices[t] < ma               # mean reversion: below the average -> hold tomorrow
    print(f"day {t:2} {prices[t]}  avg {ma:5.1f} | momentum {mom:5.1f} next {'hold' if hold_mom else 'cash'}"
          f" | mean rev {rev:5.1f} next {'hold' if hold_rev else 'cash'}")
```

Output

```text
day  3 107  avg 104.3 | momentum 100.0 next hold | mean rev 100.0 next cash
day  4 110  avg 107.0 | momentum 102.8 next hold | mean rev 100.0 next cash
day  5 113  avg 110.0 | momentum 105.6 next hold | mean rev 100.0 next cash
day  6 115  avg 112.7 | momentum 107.5 next hold | mean rev 100.0 next cash
day  7 111  avg 113.0 | momentum 103.7 next hold | mean rev 100.0 next hold
day  8 114  avg 113.3 | momentum 106.5 next hold | mean rev 102.7 next cash
day  9 110  avg 111.7 | momentum 102.8 next cash | mean rev 102.7 next hold
day 10 113  avg 112.3 | momentum 102.8 next hold | mean rev 105.5 next cash
day 11 109  avg 110.7 | momentum  99.2 next cash | mean rev 105.5 next hold
day 12 112  avg 111.3 | momentum  99.2 next hold | mean rev 108.4 next cash
```

On the climb (days 4–6) only the momentum account grows. In the zigzag (days 7–12) momentum always follows one beat late and ends at 99.2, while mean reversion buys the down days and ends at 108.4. Both calculations are right. Which one earns is decided by **the shape of the price path**.

## Why it works

1. Momentum looks at "which way it moved". While the climb lasts, the direction keeps being right.
2. Mean reversion looks at "how far from the average". When the price goes up and down, buying below the average gets paid back the next day.
3. So a rule's score depends not just on the rule but on the shape of the path in that period. Which shape is more common in real markets has to be checked with data.

::: assume
**Assumptions**: both views assume that past price moves still carry information about the next return. That collides head-on with the weak form of the efficient market hypothesis.

**Does real data agree?** Jegadeesh & Titman (1993) reported that in US stocks, buying the past 3–12 months' winners and selling the losers earned significantly positive returns over 3–12-month holding periods. They also wrote that part of the first year's excess return disappeared over the following two years. De Bondt & Thaler (1985) reported that portfolios of big losers over several years then beat portfolios of big winners over the next several years, and read this as investors overreacting. The losers' excess returns were concentrated in January. Daniel & Moskowitz (2016) reported that momentum strategies have rare but large losses, especially when the market rebounds after a big fall.

**Other explanations**: the returns could be payment for bearing more risk, a sign of investor psychology (under- and overreaction), or the product of testing many rules and picking a lucky one. These papers mostly report returns before costs, so for real trading, which trades often, look again after costs.
:::

## Where it breaks

- **Mixing time frames flips the signal**: the same stock can give a reversal signal over a short window and a momentum signal over a medium one. A rule should state both its lookback and its holding period.
- **The average itself moves**: if the company's value changes (earnings shock, delisting risk), the "average to return to" is already somewhere else. A stock that falls and keeps falling is the classic failure of mean reversion.
- **Ranking stocks isn't following one stock's trend**: momentum in the papers is mostly about **relative** rankings among stocks. That's not the same as following one stock's own price trend, as in the toy example.
- **Thirteen days is a toy**: the result shows how the rules behave; it's no evidence that one rule is better.

## Check yourself

::: check
Using day 7 (close 111), explain how momentum and mean reversion can read the same history differently.

Momentum compares 111 with 110 three days earlier, reads "up" and holds. Mean reversion compares 111 with the 3-day average of 113, reads "below average" and also holds. On day 8 at 114, momentum holds while mean reversion, now above the average (113.3), goes to cash. One looks at direction, the other at distance.
:::

::: check
Why don't Jegadeesh & Titman (1993) and De Bondt & Thaler (1985) contradict each other?

They look at different time frames. The first finds continuation with 3–12-month lookbacks and holds; the second finds reversal over several years. Prices can continue in the medium term and reverse in the long term.
:::

::: check
Rebuild it without looking: change the prices to `[100, 104, 100, 104, 100, 104, 100]`. Which rule earns? Guess first, then check with the code above.

Mean reversion. On days that close at 100, the price is below the 3-day average (101.3), so mean reversion buys and makes 4% the next day at 104. Momentum buys on days when 104 is above 100 three days earlier, so it holds through every drop back to 100. They end at 104.0 for mean reversion and 92.5 for momentum.
:::
