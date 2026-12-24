---
{
  "title": "Backtest pitfalls: overfitting, look-ahead bias, survivorship bias",
  "summary": "Three traps that make a rule tested on past data look better than it really is, and how to avoid them."
}
---
## Why bother?

"Had you used this rule for the past 10 years, you'd have doubled your money." Should you believe it?

A backtest runs a trading rule over past data to work out "how much would this rule have made back then". It's nearly the only way to filter out rules before real money is at stake. But the way it's computed often inflates the score by itself. Miss the traps and you end up testing, with real money, a rule that was only ever good in the past.

## Names first

- **In-sample and out-of-sample**: the period you used to pick the rule or tune its numbers, and a later period you leave untouched and only use for scoring.
- **Overfitting**: testing so many rules, or tuning numbers so finely, that you've fitted the past's noise too. In-sample results look good; out-of-sample results get worse.
- **Multiple testing**: the more rules you try, the more likely one looks good by pure luck.
- **Look-ahead bias**: using information in a decision that wasn't available at that moment.
- **Survivorship bias**: only the stocks or funds that survived until today remain in the data, so the losses of the ones that vanished go missing.

It's like grading yourself after seeing the answer sheet: "this is how I would have solved it". The score is high, but it says nothing about how you'll do on the next exam.

## Step by step

Let's build each trap on purpose, in a fake market with **nothing to predict**. If a convincing "edge" still shows up, the calculation made it.

**① Survivorship bias.** Six made-up stocks listed 10 years ago move up or down at random each year. One that falls below 30 is delisted and ends there.

::: sketch
```json
{"caption": "Survivorship bias: looking only at the survivors of 6 made-up stocks listed 10 years ago (seed 10)", "kind": "frames", "width": 880, "height": 420, "frames": [{"title": "10 years ago", "add": [{"id": "vb", "type": "line", "x": 60, "y": 350, "x2": 820, "y2": 350}, {"id": "r100", "type": "line", "x": 60, "y": 235, "x2": 820, "y2": 235, "tone": "mute"}, {"id": "r100l", "type": "text", "x": 772, "y": 219, "label": "start", "tone": "mute", "size": 18}, {"id": "n0", "type": "text", "x": 118.8, "y": 378, "label": "A", "size": 20}, {"id": "n1", "type": "text", "x": 238.8, "y": 378, "label": "B", "size": 20}, {"id": "n2", "type": "text", "x": 358.8, "y": 378, "label": "C", "size": 20}, {"id": "n3", "type": "text", "x": 478.8, "y": 378, "label": "D", "size": 20}, {"id": "n4", "type": "text", "x": 598.8, "y": 378, "label": "E", "size": 20}, {"id": "n5", "type": "text", "x": 718.8, "y": 378, "label": "F", "size": 20}, {"id": "b0", "type": "box", "x": 90, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 107.3, "y": 221, "label": "100", "size": 19}, {"id": "b1", "type": "box", "x": 210, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 221, "label": "100", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 221, "label": "100", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 221, "label": "100", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 587.3, "y": 221, "label": "100", "size": 19}, {"id": "b5", "type": "box", "x": 690, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 707.3, "y": 221, "label": "100", "size": 19}], "note": "Six made-up stocks listed 10 years ago, all starting at ==100==. Each year they move up or down at random; one that falls **below 30** is delisted and ends there."}, {"title": "year 8", "add": [{"id": "b0", "type": "box", "x": 90, "y": 316.9, "w": 70, "h": 33.1, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 113.2, "y": 302.9, "label": "29", "tone": "red", "size": 19}, {"id": "d0", "type": "text", "x": 85.4, "y": 270.9, "label": "delisted", "tone": "red", "size": 18}, {"id": "b1", "type": "box", "x": 210, "y": 164.8, "w": 70, "h": 185.2, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 150.8, "label": "161", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 178.7, "w": 70, "h": 171.3, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 164.7, "label": "149", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 148.7, "w": 70, "h": 201.3, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 134.7, "label": "175", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 310.3, "w": 70, "h": 39.7, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 593.2, "y": 296.3, "label": "34", "size": 19}, {"id": "b5", "type": "box", "x": 690, "y": 303.6, "w": 70, "h": 46.4, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 713.2, "y": 289.6, "label": "40", "size": 19}], "note": "In year 8, stock **A** falls to 29 and is delisted. It ==disappears== from the exchange's list.", "guess": {"ask": "Is delisted stock A in a list downloaded today?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "year 9", "add": [{"id": "b0", "type": "box", "x": 90, "y": 316.9, "w": 70, "h": 33.1, "tone": "mute", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 113.2, "y": 302.9, "label": "29", "size": 19}, {"id": "d0", "type": "text", "x": 85.4, "y": 270.9, "label": "delisted", "tone": "mute", "size": 18}, {"id": "b1", "type": "box", "x": 210, "y": 195.3, "w": 70, "h": 154.7, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 181.3, "label": "134", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 190, "w": 70, "h": 160, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 176, "label": "139", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 168.1, "w": 70, "h": 181.9, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 154.1, "label": "158", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 317.6, "w": 70, "h": 32.4, "tone": "red", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 593.2, "y": 303.6, "label": "28", "tone": "red", "size": 19}, {"id": "d4", "type": "text", "x": 565.4, "y": 271.6, "label": "delisted", "tone": "red", "size": 18}, {"id": "b5", "type": "box", "x": 690, "y": 309.4, "w": 70, "h": 40.6, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 713.2, "y": 295.4, "label": "35", "size": 19}], "note": "In year 9, stock **E** is delisted too, at 28. For anyone holding them, that's a loss of more than 70%."}, {"title": "today (year 10)", "add": [{"id": "b1", "type": "box", "x": 210, "y": 167.4, "w": 70, "h": 182.6, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 153.4, "label": "159", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 199.2, "w": 70, "h": 150.8, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 185.2, "label": "131", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 160.1, "w": 70, "h": 189.9, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 146.1, "label": "165", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 317.6, "w": 70, "h": 32.4, "tone": "mute", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 593.2, "y": 303.6, "label": "28", "size": 19}, {"id": "d4", "type": "text", "x": 565.4, "y": 271.6, "label": "delisted", "tone": "mute", "size": 18}, {"id": "b5", "type": "box", "x": 690, "y": 296.7, "w": 70, "h": 53.3, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 713.2, "y": 282.7, "label": "46", "size": 19}, {"id": "avg", "type": "text", "x": 60, "y": 40, "label": "all 6: average −6.9%", "tone": "red", "size": 20}], "note": "Today. Buying all six at the start would have averaged ==−6.9%==. That's what an investor could really have done back then.", "guess": {"ask": "Averaging only today's list (4 stocks)?", "choices": ["−6.9%", "0%", "+25.4%"], "answer": ["+25.4%"]}}, {"title": "only today's list", "remove": ["b0", "v0", "d0", "b4", "v4", "d4"], "add": [{"id": "avg", "type": "text", "x": 60, "y": 40, "label": "all 6: average −6.9%", "size": 20}, {"id": "savg", "type": "text", "x": 60, "y": 74, "label": "today's list of 4: +25.4%", "tone": "red", "size": 20}, {"id": "gap", "type": "text", "x": 460, "y": 40, "label": "free difference 32.3 pp", "tone": "red", "size": 20}], "note": "But download today's listings and run 10 years back, and you only see the four survivors. The average turns into **+25.4%**: ==32.3 pp== appears from nowhere."}]}
```
:::

Bar height is the stock's value and the horizontal line is the starting value of 100. Download only today's list and the two vanished stocks drop out entirely.

**② Look-ahead bias.** Run the rule "buy at the close of an up day" over 10 random daily returns.

::: sketch
```json
{"caption": "Look-ahead bias: a 'buy on an up day' rule credited with that same day's return (seed 2)", "kind": "frames", "width": 880, "height": 420, "frames": [{"title": "10 daily returns", "add": [{"id": "zero", "type": "line", "x": 50, "y": 236, "x2": 850, "y2": 236, "tone": "mute"}, {"id": "sl", "type": "text", "x": 20, "y": 100, "label": "signal", "tone": "mute", "size": 18}, {"id": "dl0", "type": "text", "x": 91.5, "y": 384, "label": "d1", "tone": "mute", "size": 18}, {"id": "dl1", "type": "text", "x": 167.5, "y": 384, "label": "d2", "tone": "mute", "size": 18}, {"id": "dl2", "type": "text", "x": 243.5, "y": 384, "label": "d3", "tone": "mute", "size": 18}, {"id": "dl3", "type": "text", "x": 319.5, "y": 384, "label": "d4", "tone": "mute", "size": 18}, {"id": "dl4", "type": "text", "x": 395.5, "y": 384, "label": "d5", "tone": "mute", "size": 18}, {"id": "dl5", "type": "text", "x": 471.5, "y": 384, "label": "d6", "tone": "mute", "size": 18}, {"id": "dl6", "type": "text", "x": 547.5, "y": 384, "label": "d7", "tone": "mute", "size": 18}, {"id": "dl7", "type": "text", "x": 623.5, "y": 384, "label": "d8", "tone": "mute", "size": 18}, {"id": "dl8", "type": "text", "x": 699.5, "y": 384, "label": "d9", "tone": "mute", "size": 18}, {"id": "dl9", "type": "text", "x": 769.9, "y": 384, "label": "d10", "tone": "mute", "size": 18}, {"id": "b0", "type": "box", "x": 80, "y": 153.2, "w": 44, "h": 82.8}, {"id": "v0", "type": "text", "x": 80.4, "y": 139.2, "label": "+2.3", "size": 19}, {"id": "b1", "type": "box", "x": 156, "y": 236, "w": 44, "h": 25.2}, {"id": "v1", "type": "text", "x": 156.4, "y": 277.2, "label": "−0.7", "size": 19}, {"id": "b2", "type": "box", "x": 232, "y": 221.6, "w": 44, "h": 14.4}, {"id": "v2", "type": "text", "x": 232.4, "y": 207.6, "label": "+0.4", "size": 19}, {"id": "b3", "type": "box", "x": 308, "y": 232, "w": 44, "h": 4}, {"id": "v3", "type": "text", "x": 308.4, "y": 218, "label": "+0.1", "size": 19}, {"id": "b4", "type": "box", "x": 384, "y": 207.2, "w": 44, "h": 28.8}, {"id": "v4", "type": "text", "x": 384.4, "y": 193.2, "label": "+0.8", "size": 19}, {"id": "b5", "type": "box", "x": 460, "y": 236, "w": 44, "h": 50.4}, {"id": "v5", "type": "text", "x": 460.4, "y": 302.4, "label": "−1.4", "size": 19}, {"id": "b6", "type": "box", "x": 536, "y": 236, "w": 44, "h": 14.4}, {"id": "v6", "type": "text", "x": 536.4, "y": 266.4, "label": "−0.4", "size": 19}, {"id": "b7", "type": "box", "x": 612, "y": 236, "w": 44, "h": 28.8}, {"id": "v7", "type": "text", "x": 612.4, "y": 280.8, "label": "−0.8", "size": 19}, {"id": "b8", "type": "box", "x": 688, "y": 236, "w": 44, "h": 39.6}, {"id": "v8", "type": "text", "x": 688.4, "y": 291.6, "label": "−1.1", "size": 19}, {"id": "b9", "type": "box", "x": 764, "y": 236, "w": 44, "h": 28.8}, {"id": "v9", "type": "text", "x": 764.4, "y": 280.8, "label": "−0.8", "size": 19}], "note": "Ten random daily returns (%). It's a fake market with nothing to predict."}, {"title": "signal: up days", "add": [{"id": "s0", "type": "circle", "x": 102, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "s2", "type": "circle", "x": 254, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "s3", "type": "circle", "x": 330, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "s4", "type": "circle", "x": 406, "y": 100, "r": 8, "tone": "red", "fill": "solid"}], "note": "The rule is \"buy at the close of an up day\". The up days are days 1, 3, 4 and 5. But you only know a day was up **once it closes**.", "guess": {"ask": "Credit each up day with its own return. Total?", "choices": ["+3.6%", "−1.2%", "0%"], "answer": ["+3.6%"]}}, {"title": "wrong calculation", "add": [{"id": "b0", "type": "box", "x": 80, "y": 153.2, "w": 44, "h": 82.8, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 80.4, "y": 139.2, "label": "+2.3", "tone": "blue", "size": 19}, {"id": "b2", "type": "box", "x": 232, "y": 221.6, "w": 44, "h": 14.4, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 232.4, "y": 207.6, "label": "+0.4", "tone": "blue", "size": 19}, {"id": "b3", "type": "box", "x": 308, "y": 232, "w": 44, "h": 4, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 308.4, "y": 218, "label": "+0.1", "tone": "blue", "size": 19}, {"id": "b4", "type": "box", "x": 384, "y": 207.2, "w": 44, "h": 28.8, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 384.4, "y": 193.2, "label": "+0.8", "tone": "blue", "size": 19}, {"id": "tw", "type": "text", "x": 80, "y": 34, "label": "look-ahead calc +3.6%", "tone": "red", "size": 20}], "note": "A wrong backtest credits the same day's return. Adding only the up days can only give a positive number: ==+3.6%==. No one could actually make these trades.", "guess": {"ask": "Buy at the close, add only the next day. Total?", "choices": ["+3.6%", "−1.2%"], "answer": ["−1.2%"]}}, {"title": "right calculation", "remove": ["tw"], "add": [{"id": "b0", "type": "box", "x": 80, "y": 153.2, "w": 44, "h": 82.8}, {"id": "v0", "type": "text", "x": 80.4, "y": 139.2, "label": "+2.3", "size": 19}, {"id": "a0", "type": "arrow", "x": 112, "y": 100, "x2": 170, "y2": 100, "tone": "red"}, {"id": "b1", "type": "box", "x": 156, "y": 236, "w": 44, "h": 25.2, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 156.4, "y": 277.2, "label": "−0.7", "tone": "blue", "size": 19}, {"id": "b2", "type": "box", "x": 232, "y": 221.6, "w": 44, "h": 14.4}, {"id": "v2", "type": "text", "x": 232.4, "y": 207.6, "label": "+0.4", "size": 19}, {"id": "a2", "type": "arrow", "x": 264, "y": 100, "x2": 322, "y2": 100, "tone": "red"}, {"id": "a3", "type": "arrow", "x": 340, "y": 100, "x2": 398, "y2": 100, "tone": "red"}, {"id": "a4", "type": "arrow", "x": 416, "y": 100, "x2": 474, "y2": 100, "tone": "red"}, {"id": "b5", "type": "box", "x": 460, "y": 236, "w": 44, "h": 50.4, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 460.4, "y": 302.4, "label": "−1.4", "tone": "blue", "size": 19}, {"id": "tr", "type": "text", "x": 80, "y": 34, "label": "honest calc −1.2%", "tone": "red", "size": 20}], "note": "Buying at the close earns **the next day's** return. Days 2, 4, 5 and 6 add up to ==−1.2%==."}, {"title": "the gap", "remove": ["a0", "a2", "a3", "a4"], "add": [{"id": "b1", "type": "box", "x": 156, "y": 236, "w": 44, "h": 25.2}, {"id": "v1", "type": "text", "x": 156.4, "y": 277.2, "label": "−0.7", "size": 19}, {"id": "b3", "type": "box", "x": 308, "y": 232, "w": 44, "h": 4}, {"id": "v3", "type": "text", "x": 308.4, "y": 218, "label": "+0.1", "size": 19}, {"id": "b4", "type": "box", "x": 384, "y": 207.2, "w": 44, "h": 28.8}, {"id": "v4", "type": "text", "x": 384.4, "y": 193.2, "label": "+0.8", "size": 19}, {"id": "b5", "type": "box", "x": 460, "y": 236, "w": 44, "h": 50.4}, {"id": "v5", "type": "text", "x": 460.4, "y": 302.4, "label": "−1.4", "size": 19}, {"id": "tw", "type": "text", "x": 80, "y": 34, "label": "look-ahead calc +3.6%", "size": 20}, {"id": "tr", "type": "text", "x": 480, "y": 34, "label": "honest calc −1.2%", "size": 20}, {"id": "tg", "type": "text", "x": 80, "y": 64, "label": "gap 4.8 pp = peeking ahead", "tone": "red", "size": 20}], "note": "Same rule, same data, shifted by one day. The ==4.8 pp== is the value of peeking at the future."}]}
```
:::

Red dots mark the signal days; blue bars are the returns the calculation counted. Here's the same thing in code.

```python
import random

rng = random.Random(2)
r = [round(rng.gauss(0, 1), 1) for _ in range(10)]   # 10 daily returns (%), random
wrong = sum(x for x in r if x > 0)                    # credits each up day with its own return
right = sum(r[t + 1] for t in range(9) if r[t] > 0)  # buys at an up day's close, earns only the next day
print("daily returns:", r)
print(f"look-ahead calc {wrong:+.1f}%, honest calc {right:+.1f}%")
```

Output

```text
daily returns: [2.3, -0.7, 0.4, 0.1, 0.8, -1.4, -0.4, -0.8, -1.1, -0.8]
look-ahead calc +3.6%, honest calc -1.2%
```

**③ Overfitting.** In a fake market whose daily returns average zero, test 200 rules of the form "if the return over the last few days is above (or below) a threshold, hold for one day". Pick the best rule on the first 240 days, then run it untouched on the last 240. To rule out luck, repeat in 100 different fake markets.

```python
import random

def market(seed):
    rng = random.Random(seed)
    return [rng.gauss(0, 1) for _ in range(500)]   # daily returns (%): mean 0, standard deviation 1

def run(r, pre, k, th, side, days):
    total = 0.0
    for t in days:
        past = pre[t] - pre[t - k]              # return over the last k days (from a running sum)
        if side * past > th:                    # hold only on days the condition is met
            total += r[t]
    return total

rules = [(k, th, side) for k in range(1, 21) for th in (0, 1, 2, 3, 4) for side in (1, -1)]
train, test = range(20, 260), range(260, 500)   # pick on the first 240 days, check on the last 240

ins, outs = [], []
for seed in range(100):                         # 100 different fake markets
    r = market(seed)
    pre = [0.0]
    for x in r:
        pre.append(pre[-1] + x)
    best = max(rules, key=lambda q: run(r, pre, *q, train))
    ins.append(run(r, pre, *best, train))
    outs.append(run(r, pre, *best, test))

print("rules tested per market:", len(rules))
print(f"chosen rule, first 240 days, average {sum(ins) / len(ins):+.1f}%")
print(f"same rule, last 240 days, average {sum(outs) / len(outs):+.1f}%")
print("markets losing money in the later period:", sum(o < 0 for o in outs), "/ 100")
```

Output

```text
rules tested per market: 200
chosen rule, first 240 days, average +17.4%
same rule, last 240 days, average +0.7%
markets losing money in the later period: 44 / 100
```

In a market with no information, the "best rule" still averaged +17.4% in-sample. Out-of-sample it fell to about zero and lost money in 44 of the 100 markets. The in-sample score didn't come from skill; it came from **picking the maximum of 200**.

## Why it works

1. Each rule's in-sample score is true skill plus luck (noise).
2. Pick the maximum of many and you pick the luckiest rule. The more you test, the bigger that luck.
3. Luck doesn't carry into the next period, so the out-of-sample score falls back to the skill level (zero here).
4. That's why a backtest number must come with **how many things were tried before picking it**. Bailey et al. (2014) also point out that without the number of configurations tried, you can't judge a backtest's risk of overfitting.

Survivorship and look-ahead have the same shape. Both quietly slip "what wasn't known then" (who would survive, whether today was an up day) into the calculation.

## Where it breaks

- **Look-ahead hides everywhere**: financial statements can be used only after the day they're **published**, not from the fiscal year-end. Running the past with today's index members also uses future information.
- **Funds have survivorship bias too**: Brown et al. (1992) showed in fund performance studies that looking only at surviving funds can make performance seem persistent. Use data that still includes delisted stocks.
- **Costs can flip the result**: the more often a rule trades, the more easily the result flips once costs come out.
- **Splitting can still leak**: if you look at the out-of-sample period, change the rule and test again, that period has become in-sample. A test period wears out once used.

## Check yourself

::: check
In a fake market with no information, why did the "best rule" score as much as +17.4% in-sample? Say it in your own words.

The 200 rules' scores are scattered by luck, and we picked the luckiest one. Its skill is zero, so out-of-sample it falls back to about zero.
:::

::: check
If you feed a company's net income into a backtest as of its fiscal year-end (December 31), which bias do you get?

Look-ahead bias. The real figure only becomes known on the publication date the next year, so using it for decisions before then uses information nobody had at the time.
:::

::: check
Rebuild it without looking: in the look-ahead code above, why does adding "that day" instead of "the next day" always give a positive number?

It picks only the up days and adds their own returns, so every number added is positive. The result is positive whether or not the market holds any information, so it tells you nothing about the rule.
:::
