---
{
  "title": "Policy rate and monetary policy",
  "summary": "A central bank pins the rate banks charge each other overnight near its target, and that moves rates and prices across the economy."
}
---
## Why bother?

When the news says "the Monetary Policy Board raised the base rate by 0.25 percentage points", what actually changes that day?

When prices rise too fast or the economy suddenly cools, the government can't set every price and every loan by hand. So a central bank pins down exactly one thing: **the rate at which banks lend to each other overnight**. That rate becomes the cost of money for banks, spreads into loan, deposit and bond rates, and eventually reaches spending, investment and prices. You need this first link before you can follow the rest of the story.

## Names first

- **Central bank**: the institution that issues money and acts as the banks' bank. Korea's is the Bank of Korea; the US has the Federal Reserve (the Fed).
- **Base rate (policy rate)**: the Bank of Korea defines it as the policy rate that serves as the reference when it trades with financial institutions in repurchase agreements (RP), standing deposit and lending facilities, and similar transactions.
- **Monetary Policy Board**: the Bank of Korea's top decision body. It sets the base rate at **eight** regular meetings a year, and can hold extra meetings when it has to.
- **Call rate**: the rate at which financial institutions lend to each other for a very short time, mostly overnight. It is the market rate the base rate aims at directly.
- **Repurchase agreement (RP, repo)**: selling or buying bonds with a promise to reverse the trade after a set time. The Bank of Korea uses 7-day RPs to soak up banks' spare cash or to supply cash they lack.
- **Standing facilities**: windows where a bank can, at the end of the day, deposit spare cash at the Bank of Korea or borrow what it lacks. The deposit rate is the base rate − 0.5 percentage point and the lending rate is the base rate + 0.5 percentage point (with an exception when the base rate is very low).
- **Inflation target**: since 2019 the Bank of Korea has targeted consumer price inflation (year on year) of **2%**, reviewed every two years.

A percentage point (pt) is a change in the rate number itself, as from 3.25% to 3.50%. As an analogy, the standing facilities are **the ceiling and floor of a corridor**. The call rate can only move up and down inside it.

## Step by step

The picture follows the Bank of Korea's official operating rules (windows at ±0.5 point, 7-day RPs). How far the call rate drifts, and the deposit and loan rates in the last frame, are made-up numbers for illustration. We start with a base rate of 3.25%, a ceiling of 3.75% and a floor of 2.75%, and the call rate sits near 3.25%.

::: sketch
```json
{"caption": "Windows at the base rate ±0.5 point set the call rate's ceiling and floor (drifts and bank rates are made up)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "start", "add": [{"id": "lc", "type": "line", "x": 30, "y": 150, "x2": 400, "y2": 150}, {"id": "tc", "type": "text", "x": 34, "y": 134, "label": "ceiling 3.75%", "size": 18}, {"id": "lb", "type": "line", "x": 30, "y": 230, "x2": 400, "y2": 230, "tone": "blue"}, {"id": "tb", "type": "text", "x": 34, "y": 214, "label": "base rate 3.25%", "tone": "blue", "size": 18}, {"id": "lf", "type": "line", "x": 30, "y": 310, "x2": 400, "y2": 310}, {"id": "tf", "type": "text", "x": 34, "y": 294, "label": "floor 2.75%", "size": 18}, {"id": "dot", "type": "circle", "x": 330, "y": 230, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "dl", "type": "text", "x": 346, "y": 208, "label": "call rate 3.25%", "tone": "blue", "size": 18}], "note": "The base rate is **3.25%**, the ceiling (lending facility) 3.75% and the floor (deposit facility) 2.75%. The circle is the call rate, sitting ==near 3.25%== for now.", "guess": {"ask": "Banks have spare cash. The call rate…", "choices": ["wants to rise", "wants to fall"], "answer": ["wants to fall"]}}, {"title": "a day with spare cash", "add": [{"id": "dot", "type": "circle", "x": 330, "y": 270, "r": 11, "tone": "red", "fill": "solid"}, {"id": "dl", "type": "text", "x": 346, "y": 270, "label": "call rate 3.00%", "tone": "red", "size": 18}, {"id": "mv", "type": "arrow", "x": 296, "y": 230, "x2": 296, "y2": 263, "tone": "red"}, {"id": "ev", "type": "box", "x": 420, "y": 30, "w": 200, "h": 44, "label": "spare cash", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "Tax refunds or government spending leave banks with plenty of reserves. Many banks want to lend, so the call rate drifts toward **3.00%**.", "guess": {"ask": "Can the call rate fall to 2.50%?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "the floor stops it", "add": [{"id": "lf", "type": "line", "x": 30, "y": 310, "x2": 400, "y2": 310, "tone": "red"}, {"id": "tf", "type": "text", "x": 34, "y": 294, "label": "floor 2.75%", "tone": "red", "size": 18}, {"id": "fn", "type": "text", "x": 34, "y": 330, "label": "below this, deposit at the BOK", "tone": "red", "size": 18}, {"id": "dot", "type": "circle", "x": 330, "y": 310, "r": 11, "tone": "red", "fill": "solid"}, {"id": "dl", "type": "text", "x": 346, "y": 288, "label": "call rate 2.75%", "tone": "red", "size": 18}, {"id": "mv", "type": "arrow", "x": 296, "y": 270, "x2": 296, "y2": 303, "tone": "red"}, {"id": "ev", "type": "box", "x": 420, "y": 30, "w": 200, "h": 44, "label": "stops at the floor", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "Pushed further, the call rate stops at ==2.75%==. Rather than lend for less, a bank can deposit at the Bank of Korea's facility at **2.75%**."}, {"title": "an RP pulls it back", "remove": ["fn"], "add": [{"id": "lf", "type": "line", "x": 30, "y": 310, "x2": 400, "y2": 310}, {"id": "tf", "type": "text", "x": 34, "y": 294, "label": "floor 2.75%", "size": 18}, {"id": "dot", "type": "circle", "x": 330, "y": 230, "r": 11, "tone": "red", "fill": "solid"}, {"id": "dl", "type": "text", "x": 346, "y": 208, "label": "call rate 3.25%", "tone": "red", "size": 18}, {"id": "mv", "type": "arrow", "x": 296, "y": 310, "x2": 296, "y2": 237, "tone": "red"}, {"id": "ev", "type": "box", "x": 420, "y": 30, "w": 200, "h": 44, "label": "7-day RP absorbs", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "The Bank of Korea sells 7-day RPs at the base rate of 3.25% to soak up the spare cash. The call rate comes back ==near 3.25%==.", "guess": {"ask": "Short of cash: how high can the call rate go?", "choices": ["up to 3.75%", "without limit"], "answer": ["up to 3.75%"]}}, {"title": "a day short of cash", "add": [{"id": "lc", "type": "line", "x": 30, "y": 150, "x2": 400, "y2": 150, "tone": "red"}, {"id": "tc", "type": "text", "x": 34, "y": 134, "label": "ceiling 3.75%", "tone": "red", "size": 18}, {"id": "cn", "type": "text", "x": 34, "y": 106, "label": "above this, borrow from the BOK", "tone": "red", "size": 18}, {"id": "dot", "type": "circle", "x": 330, "y": 174, "r": 11, "tone": "red", "fill": "solid"}, {"id": "dl", "type": "text", "x": 346, "y": 174, "label": "call rate 3.60%", "tone": "red", "size": 18}, {"id": "mv", "type": "arrow", "x": 296, "y": 230, "x2": 296, "y2": 181, "tone": "red"}, {"id": "ev", "type": "box", "x": 420, "y": 30, "w": 200, "h": 44, "label": "short of cash", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "Now a day when reserves are short. The call rate can climb to **3.60%**, but not past 3.75%: above that a bank just borrows from the ==lending facility== at 3.75%.", "guess": {"ask": "Base rate raised to 3.50%. The ceiling?", "choices": ["3.75%", "4.00%", "4.25%"], "answer": ["4.00%"]}}, {"title": "the hike", "remove": ["cn"], "add": [{"id": "lc", "type": "line", "x": 30, "y": 110, "x2": 400, "y2": 110, "tone": "red"}, {"id": "tc", "type": "text", "x": 34, "y": 94, "label": "ceiling 4.00%", "tone": "red", "size": 18}, {"id": "lb", "type": "line", "x": 30, "y": 190, "x2": 400, "y2": 190, "tone": "red"}, {"id": "tb", "type": "text", "x": 34, "y": 174, "label": "base rate 3.50%", "tone": "red", "size": 18}, {"id": "lf", "type": "line", "x": 30, "y": 270, "x2": 400, "y2": 270, "tone": "red"}, {"id": "tf", "type": "text", "x": 34, "y": 254, "label": "floor 3.00%", "tone": "red", "size": 18}, {"id": "dot", "type": "circle", "x": 330, "y": 190, "r": 11, "tone": "red", "fill": "solid"}, {"id": "dl", "type": "text", "x": 346, "y": 168, "label": "call rate 3.50%", "tone": "red", "size": 18}, {"id": "mv", "type": "arrow", "x": 296, "y": 230, "x2": 296, "y2": 197, "tone": "red"}, {"id": "ev", "type": "box", "x": 420, "y": 30, "w": 200, "h": 44, "label": "hiked to 3.50%", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "The Board raises the base rate to **3.50%**. The windows move to ==3.00%–4.00%== and the RP rate to 3.50%. The call rate follows to about 3.50%.", "guess": {"ask": "How much more does overnight money cost banks?", "choices": ["0.25 point", "0.50 point", "no change"], "answer": ["0.25 point"]}}, {"title": "on to deposit and loan rates", "remove": ["mv"], "add": [{"id": "lc", "type": "line", "x": 30, "y": 110, "x2": 400, "y2": 110}, {"id": "tc", "type": "text", "x": 34, "y": 94, "label": "ceiling 4.00%", "size": 18}, {"id": "lb", "type": "line", "x": 30, "y": 190, "x2": 400, "y2": 190, "tone": "blue"}, {"id": "tb", "type": "text", "x": 34, "y": 174, "label": "base rate 3.50%", "tone": "blue", "size": 18}, {"id": "lf", "type": "line", "x": 30, "y": 270, "x2": 400, "y2": 270}, {"id": "tf", "type": "text", "x": 34, "y": 254, "label": "floor 3.00%", "size": 18}, {"id": "dot", "type": "circle", "x": 330, "y": 190, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "dl", "type": "text", "x": 346, "y": 168, "label": "call rate 3.50%", "tone": "blue", "size": 18}, {"id": "ev", "type": "box", "x": 420, "y": 30, "w": 200, "h": 44, "label": "on to bank rates", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "dt", "type": "text", "x": 440, "y": 236, "label": "deposit rate (toy)", "size": 18}, {"id": "db", "type": "box", "x": 440, "y": 252, "w": 180, "h": 40, "label": "3.00% → 3.25%", "tone": "red", "size": 18}, {"id": "ltx", "type": "text", "x": 440, "y": 316, "label": "loan rate (toy)", "size": 18}, {"id": "lbx", "type": "box", "x": 440, "y": 332, "w": 180, "h": 40, "label": "4.75% → 5.00%", "tone": "red", "size": 18}], "note": "Banks' overnight funding now costs **0.25 point** more. If they pass it on in full, new deposits go 3.00% → ==3.25%== and new loans 4.75% → ==5.00%==. How much and how fast they pass it on comes with lags."}]}
```
:::

The three horizontal lines are the ceiling, the base rate and the floor; the circle is the call rate. Red marks what changed in this frame.

Here is just what the ceiling and floor do, in code. Wherever the call rate is pushed, it can't leave the windows.

```python
def corridor(base):
    return base - 0.50, base + 0.50              # floor (deposit facility), ceiling (lending facility)

def call_rate(base, wish):
    floor, ceiling = corridor(base)
    return min(max(wish, floor), ceiling)        # nobody trades at a rate outside the windows

for base in (3.25, 3.50):
    floor, ceiling = corridor(base)
    print(f"policy rate {base:.2f}%: floor {floor:.2f}%, ceiling {ceiling:.2f}%")
for wish in (3.00, 2.50, 3.60, 4.10):
    print(f"call rate pushed toward {wish:.2f}% → actual call rate {call_rate(3.25, wish):.2f}%")
```

Output

```text
policy rate 3.25%: floor 2.75%, ceiling 3.75%
policy rate 3.50%: floor 3.00%, ceiling 4.00%
call rate pushed toward 3.00% → actual call rate 3.00%
call rate pushed toward 2.50% → actual call rate 2.75%
call rate pushed toward 3.60% → actual call rate 3.60%
call rate pushed toward 4.10% → actual call rate 3.75%
```

**Current values (checked 2026-12-21)**: the Bank of Korea's base rate is **3.25%**. After cutting to 2.50% on 29 May 2025, it raised the rate on 16 July 2026 (2.75%), 27 August 2026 (3.00%) and 26 November 2026 (3.25%) (Bank of Korea base rate history). The Fed's target range for its policy rate became **4.00–4.25%** with its decision of 9 December 2026 (statement of the Federal Open Market Committee, FOMC).

## Why it works

1. Every day banks settle their customers' transfers, so they end up with spare reserves or short of them. That is why a market for very short loans between banks is always open.
2. The central bank is the only place that can supply or absorb any amount of reserves. So its own window rates can set a ceiling and a floor for that market.
3. Once the very short rate is pinned, longer rates follow expectations of "where will the short rate go next". So expectations about the next decision move longer rates too.
4. Central banks set a rate rather than a quantity of money because the demand for money jumps around; fixing the quantity would make the rate swing wildly.

## What this assumes

::: assume
"Change the base rate and inflation goes where you want" is a model built from several links. Banks must pass funding-cost changes into loan rates, loan rates must change spending, and spending must change prices. The first link (base rate → call rate) is guaranteed by the ceiling-and-floor system above. The later links have long lags and uncertain size; the Bank of Korea itself says the transmission lag can't be measured precisely. Whether inflation fell because of rates or because of something else, such as oil prices or the exchange rate, is hard to separate in the data. There is also the view that a central bank announcing its future path (forward guidance) moves market rates as much as actual rate changes do.
:::

The Fed announces not a single number but a **target range** 0.25 point wide, and keeps market rates inside it with the interest it pays on reserves and its reverse repo rate. The plumbing differs, but the principle is the same: the central bank's own window rates pin the overnight rate.

## Where it breaks

- **The effective lower bound**: once rates are near 0 it is hard to cut further. Then central banks use tools like quantitative easing that push long rates down directly.
- **When long rates go their own way**: even after a hike, long rates can fall if markets think "cuts are coming soon". Mortgages tied to long rates then feel the hike less.
- **Exchange rates and capital flows**: if Korea keeps rates below US rates, won assets look less attractive and the currency can come under pressure. That is why a small open economy's central bank watches other countries' rates.
- **Current values change**: the rates above are as of 2026-12-21. Check the official tables again after the next Monetary Policy Board or FOMC decision.

## Check yourself

::: check
With the base rate at 3.25%, why can't the call rate fall to 2.5%? Explain it in your own words.

A bank with spare cash can deposit it at the Bank of Korea's standing facility at 2.75% (base rate − 0.5 point). There's no reason to lend it to another bank for less.
:::

::: check
Work it out without looking: if the Board raises the base rate to 3.50%, where are the floor and the ceiling of the overnight windows?

Floor 3.00% (3.50 − 0.50) and ceiling 4.00% (3.50 + 0.50). The whole corridor moves up 0.25 point.
:::

::: check
Explain from a bank's balance sheet why a central bank targets the "price" of money (a rate) rather than its "quantity".

Banks create deposits by lending first and borrow the reserves they need afterwards. So what the central bank can control is the price of borrowing those reserves. Demand for money changes every day; fixing the quantity would make rates swing wildly and add noise to the whole economy.
:::
