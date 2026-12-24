---
{
  "title": "Splitting conversions and expected value",
  "summary": "Splitting a currency conversion over several days leaves the average outcome where it was. It only narrows how far the result can land from it."
}
---
## Why bother?

You need to turn 10 million won into dollars sometime in the next few months. All at once, or a bit at a time?

This comes up with overseas stocks or tuition abroad. Nobody knows which day will be cheap. "What if I convert everything and the rate drops next month?" is the worry that makes people split. But unless you separate **what splitting changes and what it can't**, you end up believing "splitting buys dollars cheaper". The short answer: splitting leaves the average outcome where it was and only narrows how far the result can stray.

## Names first

- **KRW/USD rate**: how many won one dollar costs. At 1,450, a dollar costs 1,450 won.
- **Lump-sum conversion**: converting everything on one day.
- **Split conversion**: converting the same won amount in parts on several days. It's the currency version of dollar-cost averaging (DCA), buying a stock with the same sum every month.
- **Average rate paid**: won spent divided by dollars received. If you put in the same won each time, this is the **harmonic mean** of the rates: "flip each rate, average them, flip back".
- **Expected value**: the probability-weighted average of all possible outcomes.
- **Standard deviation**: how far results scatter around their average.

Think of archery. Bet everything on one arrow and it can land far from the center. Average four arrows and they gather closer to it. But your aim, the expected value, is no better.

## Step by step

The four-month path below is **invented** (not real quotes). You start with 10 million won and convert 2.5 million each month.

| Month | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Rate (won) | 1,450 | 1,500 | 1,400 | 1,480 |

::: sketch
```json
{"caption": "An invented four months, 10 million won in four parts: dollars received, all-at-once, and 10,000 random paths", "kind": "frames", "width": 720, "height": 410, "frames": [{"title": "Start", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Start: nobody knows the rates yet", "size": 21}, {"id": "base", "type": "line", "x": 60, "y": 282, "x2": 620, "y2": 282, "tone": "mute"}, {"id": "m0", "type": "text", "x": 97, "y": 302, "label": "month 0", "tone": "mute", "size": 18}, {"id": "r0", "type": "text", "x": 123.4, "y": 222, "label": "?", "tone": "mute", "size": 24}, {"id": "m1", "type": "text", "x": 237, "y": 302, "label": "month 1", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 263.4, "y": 222, "label": "?", "tone": "mute", "size": 24}, {"id": "m2", "type": "text", "x": 377, "y": 302, "label": "month 2", "tone": "mute", "size": 18}, {"id": "r2", "type": "text", "x": 403.4, "y": 222, "label": "?", "tone": "mute", "size": 24}, {"id": "m3", "type": "text", "x": 517, "y": 302, "label": "month 3", "tone": "mute", "size": 18}, {"id": "r3", "type": "text", "x": 543.4, "y": 222, "label": "?", "tone": "mute", "size": 24}, {"id": "cum", "type": "text", "x": 24, "y": 346, "label": "dollars so far: $0.00", "size": 20}, {"id": "left", "type": "text", "x": 24, "y": 380, "label": "won left: 10,000,000", "size": 20}], "note": "You have **10 million won** and will convert 2.5 million each month for four months. You only learn each rate on the day.", "guess": {"ask": "At 1,450 won, how many dollars does 2.5M won buy?", "choices": ["$1,666.67", "$1,724.14", "$1,785.71"], "answer": ["$1,724.14"]}}, {"title": "Month 0", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Month 0: 2.5M won at 1,450", "tone": "red", "size": 21}, {"id": "r0", "type": "text", "x": 84.8, "y": 87.6, "label": "1,450 won", "tone": "red", "size": 19}, {"id": "b0", "type": "box", "x": 73, "y": 109.6, "w": 114, "h": 172.4, "label": "$1,724.14", "tone": "red", "fill": "hachure", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 346, "label": "dollars so far: $1,724.14", "tone": "red", "size": 20}, {"id": "left", "type": "text", "x": 24, "y": 380, "label": "won left: 7,500,000", "size": 20}], "note": "Month 0's rate is 1,450 won. 2.5 million ÷ 1,450 = ==$1,724.14==. 7.5 million won is left.", "guess": {"ask": "Month 1 is 1,500. Compared with month 0 you get…", "choices": ["more", "the same", "fewer"], "answer": ["fewer"]}}, {"title": "Month 1", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Month 1: 2.5M won at 1,500", "tone": "red", "size": 21}, {"id": "r0", "type": "text", "x": 84.8, "y": 87.6, "label": "1,450 won", "size": 19}, {"id": "b0", "type": "box", "x": 73, "y": 109.6, "w": 114, "h": 172.4, "label": "$1,724.14", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "r1", "type": "text", "x": 224.8, "y": 93.3, "label": "1,500 won", "tone": "red", "size": 19}, {"id": "b1", "type": "box", "x": 213, "y": 115.3, "w": 114, "h": 166.7, "label": "$1,666.67", "tone": "red", "fill": "hachure", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 346, "label": "dollars so far: $3,390.80", "tone": "red", "size": 20}, {"id": "left", "type": "text", "x": 24, "y": 380, "label": "won left: 5,000,000", "size": 20}], "note": "In month 1 the won is weaker: 1,500. The same 2.5 million buys only **$1,666.67**. The total is ==$3,390.80==."}, {"title": "Month 2", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Month 2: 2.5M won at 1,400", "tone": "red", "size": 21}, {"id": "r1", "type": "text", "x": 224.8, "y": 93.3, "label": "1,500 won", "size": 19}, {"id": "b1", "type": "box", "x": 213, "y": 115.3, "w": 114, "h": 166.7, "label": "$1,666.67", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "r2", "type": "text", "x": 364.8, "y": 81.4, "label": "1,400 won", "tone": "red", "size": 19}, {"id": "b2", "type": "box", "x": 353, "y": 103.4, "w": 114, "h": 178.6, "label": "$1,785.71", "tone": "red", "fill": "hachure", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 346, "label": "dollars so far: $5,176.52", "tone": "red", "size": 20}, {"id": "left", "type": "text", "x": 24, "y": 380, "label": "won left: 2,500,000", "size": 20}], "note": "In month 2 the won is stronger: 1,400. Now you get **$1,785.71**. On cheap days you ==automatically buy more==.", "guess": {"ask": "The average rate vs the simple average of 1,457.50?", "choices": ["lower", "equal", "higher"], "answer": ["lower"]}}, {"title": "Month 3", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "Month 3: 2.5M won at 1,480", "tone": "red", "size": 21}, {"id": "r2", "type": "text", "x": 364.8, "y": 81.4, "label": "1,400 won", "size": 19}, {"id": "b2", "type": "box", "x": 353, "y": 103.4, "w": 114, "h": 178.6, "label": "$1,785.71", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "r3", "type": "text", "x": 504.8, "y": 91.1, "label": "1,480 won", "tone": "red", "size": 19}, {"id": "b3", "type": "box", "x": 493, "y": 113.1, "w": 114, "h": 168.9, "label": "$1,689.19", "tone": "red", "fill": "hachure", "size": 18}, {"id": "cum", "type": "text", "x": 24, "y": 346, "label": "dollars so far: $6,865.71", "tone": "red", "size": 20}, {"id": "left", "type": "text", "x": 24, "y": 380, "label": "average rate 1,456.51 < simple average 1,457.50", "tone": "blue", "size": 20}], "note": "Month 3 at 1,480 adds $1,689.19, for **$6,865.71** in all. The average rate is ==1,456.51 won==, a little below the simple average of the four rates."}, {"title": "All at once?", "remove": ["base", "m0", "r0", "b0", "m1", "r1", "b1", "m2", "r2", "b2", "m3", "r3", "b3", "cum", "left"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "All at once instead (same path)", "size": 21}, {"id": "nl", "type": "line", "x": 56, "y": 170, "x2": 664, "y2": 170, "tone": "mute"}, {"id": "axh", "type": "text", "x": 24, "y": 228, "label": "dollars received", "tone": "mute", "size": 18}, {"id": "tk6600", "type": "text", "x": 30.7, "y": 196, "label": "6,600", "tone": "mute", "size": 18}, {"id": "tk7200", "type": "text", "x": 638.7, "y": 196, "label": "7,200", "tone": "mute", "size": 18}, {"id": "d0", "type": "circle", "x": 356.5, "y": 170, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "dl0", "type": "text", "x": 323.5, "y": 110, "label": "month 0", "size": 18}, {"id": "dv0", "type": "text", "x": 317.1, "y": 140, "label": "6,896.55", "size": 18}, {"id": "d1", "type": "circle", "x": 123.6, "y": 170, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "dl1", "type": "text", "x": 90.5, "y": 110, "label": "month 1", "size": 18}, {"id": "dv1", "type": "text", "x": 84.1, "y": 140, "label": "6,666.67", "size": 18}, {"id": "d2", "type": "circle", "x": 606.1, "y": 170, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "dl2", "type": "text", "x": 573.1, "y": 110, "label": "month 2", "size": 18}, {"id": "dv2", "type": "text", "x": 566.7, "y": 140, "label": "7,142.86", "size": 18}, {"id": "d3", "type": "circle", "x": 214.8, "y": 170, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "dl3", "type": "text", "x": 181.8, "y": 66, "label": "month 3", "size": 18}, {"id": "dv3", "type": "text", "x": 175.4, "y": 96, "label": "6,756.76", "size": 18}, {"id": "sp", "type": "circle", "x": 325.3, "y": 170, "r": 9, "tone": "blue", "fill": "solid"}, {"id": "spl", "type": "text", "x": 249.4, "y": 232, "label": "split $6,865.71", "tone": "blue", "size": 19}], "note": "Converting everything on one day of the same path would give anything from $6,666.67 to $7,142.86. The split result, **$6,865.71**, is ==exactly the average== of the four.", "guess": {"ask": "Over 10,000 random paths, the split's mean result is…", "choices": ["much higher", "about equal", "much lower"], "answer": ["about equal"]}}, {"title": "10,000 paths", "remove": ["d0", "dl0", "dv0", "d1", "dl1", "dv1", "d2", "dl2", "dv2", "d3", "dl3", "dv3", "sp", "spl"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "10,000 invented random paths", "size": 21}, {"id": "sn0", "type": "text", "x": 24, "y": 262, "label": "at once", "size": 18}, {"id": "sr0", "type": "line", "x": 113, "y": 262, "x2": 624.4, "y2": 262, "tone": "gray"}, {"id": "sm0", "type": "circle", "x": 368.7, "y": 262, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "sv0", "type": "text", "x": 253.5, "y": 238, "label": "mean $6,909, std dev $252", "size": 18}, {"id": "sn1", "type": "text", "x": 24, "y": 336, "label": "split", "size": 18}, {"id": "sr1", "type": "line", "x": 170.8, "y": 336, "x2": 563.3, "y2": 336, "tone": "blue"}, {"id": "sm1", "type": "circle", "x": 367.1, "y": 336, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "sv1", "type": "text", "x": 251.9, "y": 312, "label": "mean $6,907, std dev $194", "tone": "blue", "size": 18}, {"id": "end", "type": "text", "x": 24, "y": 112, "label": "same mean, less spread", "tone": "blue", "size": 19}], "note": "Now 10,000 invented random paths, moving with a 3% standard deviation a month and no direction. The means are **$6,909 and $6,907**, nearly equal; only the spread (standard deviation) shrinks, ==from $252 to $194==."}]}
```
:::

Each bar's height is the dollars bought that month, and red marks what just changed. The last two pictures show converting all at once on the same path, and 10,000 invented random paths.

Here is the same calculation in code.

```python
import random, statistics as st

won = 10_000_000
path = [1450, 1500, 1400, 1480]          # an invented four-month path (won per dollar)

parts = [won / 4 / s for s in path]       # 2.5 million won each month
split = sum(parts)
for i, (s, d) in enumerate(zip(path, parts)):
    print(f"month {i}: 2.5M won at {s} -> ${d:,.2f}, total ${sum(parts[:i+1]):,.2f}")
print(f"split: ${split:,.2f}, average rate paid {won/split:,.2f} won (simple average of the path {st.mean(path):,.2f})")
for i, s in enumerate(path):
    print(f"all at once in month {i}: ${won/s:,.2f}")

# 10,000 invented random paths: each month moves with a 3% standard deviation and no average direction
random.seed(7)
one, spl = [], []
for _ in range(10_000):
    s, p = 1450.0, [1450.0]
    for _ in range(3):
        s *= 1 + random.gauss(0, 0.03)
        p.append(s)
    one.append(won / random.choice(p))    # all at once on one of the four days (the day is luck)
    spl.append(sum(won / 4 / x for x in p))
for name, xs in (("all at once (day by luck)", one), ("split", spl)):
    print(f"{name}: mean ${st.mean(xs):,.0f}, std dev ${st.pstdev(xs):,.0f}")
```

Output

```text
month 0: 2.5M won at 1450 -> $1,724.14, total $1,724.14
month 1: 2.5M won at 1500 -> $1,666.67, total $3,390.80
month 2: 2.5M won at 1400 -> $1,785.71, total $5,176.52
month 3: 2.5M won at 1480 -> $1,689.19, total $6,865.71
split: $6,865.71, average rate paid 1,456.51 won (simple average of the path 1,457.50)
all at once in month 0: $6,896.55
all at once in month 1: $6,666.67
all at once in month 2: $7,142.86
all at once in month 3: $6,756.76
all at once (day by luck): mean $6,909, std dev $252
split: mean $6,907, std dev $194
```

## Why it works

1. The split result is a quarter of each day's all-at-once result, added up: (6,896.55 + 6,666.67 + 7,142.86 + 6,756.76) ÷ 4 = $6,865.71.
2. With no information to pick the cheap day, the all-at-once expected value is also the average of the four days. So both have the same expected value.
3. Averaging lets very good days and very bad days cancel out, so only the spread shrinks.
4. Putting in the same won each time buys more dollars on cheap days. So the average rate paid (1,456.51) is always at or below the simple average of the path (1,457.50). A harmonic mean never exceeds the ordinary (arithmetic) mean.

## What this assumes

::: assume
"Same expected value, less spread" rests on not knowing which way the rate will go: no average direction. The 3% monthly wobble in the simulation is also invented.
:::

- **Data**: Meese & Rogoff (1983) showed that, for 1970s exchange rates, economic models forecast out of sample no better than a simple random walk (today's rate is the best guess for tomorrow). That short-run direction is hard to call is the basis for the "no direction" assumption.
- **Another view**: if you believe the rate has a predictable direction, the expected values differ, and then you should pick days to match that direction rather than split. The study above, though, found such forecasts did poorly over short horizons.

## Where it breaks

- **A trend changes things.** While the won keeps weakening, converting early and all at once wins; while it strengthens, splitting wins. If you knew the trend you wouldn't split. Not knowing is the premise.
- **"Cheaper than the path average" isn't "cheaper than day one".** The average rate paid is always at or below the simple average. But nothing says it beats the first day's rate. If the path keeps rising, converting on day one is better.
- **Money you need today can't be split.** Splitting only applies to money you could convert any time.
- **Check the fee structure.** A percentage spread costs about the same however often you convert, but a fixed fee per conversion or per transfer grows with the count.
- **Waiting earns interest too.** If won you haven't converted yet earns a different rate than dollars would, that gap adds to the result (see the rate-differential page).

## Check yourself

::: check
How far is "splitting buys cheaper on average" true?

With the same won each time, the average rate paid is at or below the simple average of the period's rates. But it isn't guaranteed to beat converting on day one, and if the direction is unknown the expected value is the same. What shrinks is the spread of results.
:::

::: check
On the path [1,400, 1,500], you convert 1 million won twice. What's the average rate paid? Compare it with the simple average, 1,450.

2,000,000 ÷ (1,000,000/1,400 + 1,000,000/1,500) ≈ 1,448.28 won, below the simple average, because the cheap day bought more dollars.
:::

::: check
Rebuild it without looking: write code that takes a list of rates and prints "dollars received when splitting the same won evenly" and "dollars received converting everything on each day".

`sum(won / n / s for s in path)` and `[won / s for s in path]`, where n is the number of parts.
:::
