---
{
  "title": "Leading, coincident and lagging indicators",
  "summary": "Group indicators that move before, with and after the economy to judge where the cycle is now and where it may turn."
}
---
## Why bother?

When can you tell that the economy has turned? Surprisingly, only much later. Korea's national statistics office (국가데이터처) says that confirming past turning points took 19 to 55 months.

But interest rates, budgets and business investment have to be decided **now**. So we split indicators into those that move before the economy, with it, and after it, and use them to judge "where are we now, and where are we heading?" A news line like "the cyclical component of the leading index fell for a third month" only makes sense once you know this split.

## Names first

- **Leading indicator**: moves before the economy. Orders, inventories, share prices and rate spreads show future production ahead of time.
- **Coincident indicator**: moves with the economy. Production, sales and employment are current economic activity itself.
- **Lagging indicator**: moves after the economy. Things like piled-up inventories and corporate bond yields show results that have built up.
- **Composite index (CI)**: an index that bundles several indicators into one. In Korea the statistics office publishes it every month with the industrial activity report.
- **Cyclical component**: the composite index with its long-run trend removed. In the statistics office's description, the coincident index's cyclical component is for identifying the current phase and turning points, and the leading index's is for forecasting future phases and turning points. Above 100 means above trend; below 100, below trend.

As an analogy, a leading indicator is **the lightning you see before the thunder**. But sometimes lightning comes with no thunder.

**What goes into Korea's composite indexes** (national statistics office, checked 2026-12-21)

| Group | Components | Why that group |
|---|---|---|
| 7 leading | inventory cycle indicator, economic sentiment index, domestic shipments of machinery (excluding ships), value of construction orders received, export-to-import price ratio, KOSPI, term spread | orders, sentiment, share prices and rate spreads move before production is decided |
| 7 coincident | mining and manufacturing production index, services production index (excluding wholesale and retail), value of construction completed, retail sales index, domestic shipments index, value of imports, non-farm employment | the amount being made, sold and worked right now |
| 5 lagging | number of employed persons, producers' finished-goods inventory index, change in the consumer price index, value of consumer goods imports, commercial paper yield | hiring, inventories, prices and rates react after changes in the economy build up |

For example, the inventory cycle indicator is "shipment growth − inventory growth". If goods leave faster than inventories build, firms will soon raise production, so it shows future production first.

## Step by step

Say the cyclical components of the leading and coincident indexes moved like this over 12 months (illustrative numbers). At the start we have seen no months at all. The rule: **look at one new month at a time, and mark a month higher than both neighbors as a peak and one lower than both as a trough.** You only know a month was a peak once the next month's value is out.

::: sketch
```json
{"caption": "Finding the leading and coincident indexes' peaks and troughs one month at a time (made-up numbers)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "months 1–3", "add": [{"id": "lgl", "type": "text", "x": 20, "y": 24, "label": "● leading, cyclical", "tone": "blue", "size": 18}, {"id": "lgc", "type": "text", "x": 240, "y": 24, "label": "● coincident, cyclical", "size": 18}, {"id": "trend", "type": "line", "x": 70, "y": 215.7, "x2": 620, "y2": 215.7, "tone": "gray"}, {"id": "y101", "type": "text", "x": 20, "y": 113.5, "label": "101", "tone": "gray", "size": 18}, {"id": "y100", "type": "text", "x": 20, "y": 215.7, "label": "100", "tone": "gray", "size": 18}, {"id": "y99", "type": "text", "x": 20, "y": 318, "label": "99", "tone": "gray", "size": 18}, {"id": "mx1", "type": "text", "x": 75, "y": 394, "label": "1", "tone": "gray", "size": 18}, {"id": "mx2", "type": "text", "x": 123, "y": 394, "label": "2", "tone": "gray", "size": 18}, {"id": "mx3", "type": "text", "x": 171, "y": 394, "label": "3", "tone": "gray", "size": 18}, {"id": "mx4", "type": "text", "x": 219, "y": 394, "label": "4", "tone": "gray", "size": 18}, {"id": "mx5", "type": "text", "x": 267, "y": 394, "label": "5", "tone": "gray", "size": 18}, {"id": "mx6", "type": "text", "x": 315, "y": 394, "label": "6", "tone": "gray", "size": 18}, {"id": "mx7", "type": "text", "x": 363, "y": 394, "label": "7", "tone": "gray", "size": 18}, {"id": "mx8", "type": "text", "x": 411, "y": 394, "label": "8", "tone": "gray", "size": 18}, {"id": "mx9", "type": "text", "x": 459, "y": 394, "label": "9", "tone": "gray", "size": 18}, {"id": "mx10", "type": "text", "x": 502, "y": 394, "label": "10", "tone": "gray", "size": 18}, {"id": "mx11", "type": "text", "x": 550, "y": 394, "label": "11", "tone": "gray", "size": 18}, {"id": "mx12", "type": "text", "x": 598, "y": 394, "label": "12", "tone": "gray", "size": 18}, {"id": "L1", "type": "circle", "x": 80, "y": 174.8, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "L2", "type": "circle", "x": 128, "y": 133.9, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls2", "type": "line", "x": 80, "y": 174.8, "x2": 128, "y2": 133.9, "tone": "blue"}, {"id": "L3", "type": "circle", "x": 176, "y": 113.5, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls3", "type": "line", "x": 128, "y": 133.9, "x2": 176, "y2": 113.5, "tone": "blue"}, {"id": "C1", "type": "circle", "x": 80, "y": 215.7, "r": 5, "fill": "solid"}, {"id": "C2", "type": "circle", "x": 128, "y": 195.3, "r": 5, "fill": "solid"}, {"id": "Cs2", "type": "line", "x": 80, "y": 215.7, "x2": 128, "y2": 195.3}, {"id": "C3", "type": "circle", "x": 176, "y": 164.6, "r": 5, "fill": "solid"}, {"id": "Cs3", "type": "line", "x": 128, "y": 195.3, "x2": 176, "y2": 164.6}], "note": "Months 1 to 3. The leading index (blue) and the coincident index (black) are both rising. Both are above 100 (the trend): ==an expansion==.", "guess": {"ask": "If the leading index dips in month 4, has the economy turned?", "choices": ["yes", "too early to say"], "answer": ["too early to say"]}}, {"title": "month 4", "add": [{"id": "L4", "type": "circle", "x": 224, "y": 123.7, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls4", "type": "line", "x": 176, "y": 113.5, "x2": 224, "y2": 123.7, "tone": "blue"}, {"id": "C4", "type": "circle", "x": 224, "y": 144.1, "r": 5, "fill": "solid"}, {"id": "Cs4", "type": "line", "x": 176, "y": 164.6, "x2": 224, "y2": 144.1}, {"id": "rL3", "type": "circle", "x": 176, "y": 113.5, "r": 11, "tone": "red"}, {"id": "tL3", "type": "text", "x": 158, "y": 89.5, "label": "peak?", "tone": "red", "size": 18}], "note": "In month 4 the leading index slips from 101.0 to **100.9**. Month 3 might be a peak, but a one-month drop can be noise, so for now it's only ==a candidate peak==. The coincident index keeps rising."}, {"title": "months 5–6", "add": [{"id": "L5", "type": "circle", "x": 272, "y": 164.6, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls5", "type": "line", "x": 224, "y": 123.7, "x2": 272, "y2": 164.6, "tone": "blue"}, {"id": "L6", "type": "circle", "x": 320, "y": 215.7, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls6", "type": "line", "x": 272, "y": 164.6, "x2": 320, "y2": 215.7, "tone": "blue"}, {"id": "C5", "type": "circle", "x": 272, "y": 133.9, "r": 5, "fill": "solid"}, {"id": "Cs5", "type": "line", "x": 224, "y": 144.1, "x2": 272, "y2": 133.9}, {"id": "C6", "type": "circle", "x": 320, "y": 144.1, "r": 5, "fill": "solid"}, {"id": "Cs6", "type": "line", "x": 272, "y": 133.9, "x2": 320, "y2": 144.1}, {"id": "tL3", "type": "text", "x": 158, "y": 89.5, "label": "peak", "tone": "red", "size": 18}, {"id": "rC5", "type": "circle", "x": 272, "y": 133.9, "r": 11, "tone": "red"}, {"id": "tC5", "type": "text", "x": 254, "y": 109.9, "label": "peak", "tone": "red", "size": 18}, {"id": "ap", "type": "arrow", "x": 176, "y": 68, "x2": 272, "y2": 68, "label": "2 months ahead", "tone": "red", "size": 18}], "note": "The leading index keeps falling, to 100.5 and 100.0, so the month-3 peak firms up. In month 6 the coincident index turns too, from 100.8 to **100.7**, so month 5 is its peak. The leading index turned ==2 months earlier==.", "guess": {"ask": "Months 7–9: the coincident index…", "choices": ["keeps falling", "rises again"], "answer": ["keeps falling"]}}, {"title": "months 7–9", "add": [{"id": "L7", "type": "circle", "x": 368, "y": 256.6, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls7", "type": "line", "x": 320, "y": 215.7, "x2": 368, "y2": 256.6, "tone": "blue"}, {"id": "L8", "type": "circle", "x": 416, "y": 287.3, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls8", "type": "line", "x": 368, "y": 256.6, "x2": 416, "y2": 287.3, "tone": "blue"}, {"id": "L9", "type": "circle", "x": 464, "y": 297.5, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls9", "type": "line", "x": 416, "y": 287.3, "x2": 464, "y2": 297.5, "tone": "blue"}, {"id": "C7", "type": "circle", "x": 368, "y": 174.8, "r": 5, "fill": "solid"}, {"id": "Cs7", "type": "line", "x": 320, "y": 144.1, "x2": 368, "y2": 174.8}, {"id": "C8", "type": "circle", "x": 416, "y": 215.7, "r": 5, "fill": "solid"}, {"id": "Cs8", "type": "line", "x": 368, "y": 174.8, "x2": 416, "y2": 215.7}, {"id": "C9", "type": "circle", "x": 464, "y": 256.6, "r": 5, "fill": "solid"}, {"id": "Cs9", "type": "line", "x": 416, "y": 215.7, "x2": 464, "y2": 256.6}], "note": "In months 7 to 9 both fall. The leading index reaches **99.2** in month 9. Nobody knows yet whether that's the bottom."}, {"title": "month 10", "add": [{"id": "L10", "type": "circle", "x": 512, "y": 277.1, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls10", "type": "line", "x": 464, "y": 297.5, "x2": 512, "y2": 277.1, "tone": "blue"}, {"id": "C10", "type": "circle", "x": 512, "y": 287.3, "r": 5, "fill": "solid"}, {"id": "Cs10", "type": "line", "x": 464, "y": 256.6, "x2": 512, "y2": 287.3}, {"id": "rL9", "type": "circle", "x": 464, "y": 297.5, "r": 11, "tone": "red"}, {"id": "tL9", "type": "text", "x": 446, "y": 323.5, "label": "trough", "tone": "red", "size": 18}], "note": "In month 10 the leading index rises to 99.4. So ==month 9 is the leading index's trough==. The coincident index is still falling.", "guess": {"ask": "Which month is the coincident index's trough?", "choices": ["9", "10", "11"], "answer": ["11"]}}, {"title": "months 11–12", "add": [{"id": "L11", "type": "circle", "x": 560, "y": 236.2, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls11", "type": "line", "x": 512, "y": 277.1, "x2": 560, "y2": 236.2, "tone": "blue"}, {"id": "L12", "type": "circle", "x": 608, "y": 195.3, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "Ls12", "type": "line", "x": 560, "y": 236.2, "x2": 608, "y2": 195.3, "tone": "blue"}, {"id": "C11", "type": "circle", "x": 560, "y": 297.5, "r": 5, "fill": "solid"}, {"id": "Cs11", "type": "line", "x": 512, "y": 287.3, "x2": 560, "y2": 297.5}, {"id": "C12", "type": "circle", "x": 608, "y": 277.1, "r": 5, "fill": "solid"}, {"id": "Cs12", "type": "line", "x": 560, "y": 297.5, "x2": 608, "y2": 277.1}, {"id": "rC11", "type": "circle", "x": 560, "y": 297.5, "r": 11, "tone": "red"}, {"id": "tC11", "type": "text", "x": 542, "y": 323.5, "label": "trough", "tone": "red", "size": 18}, {"id": "at", "type": "arrow", "x": 464, "y": 374, "x2": 560, "y2": 374, "label": "2 months ahead", "tone": "red", "size": 18}], "note": "Once month 12's value (99.4) arrives, the coincident trough is fixed at **month 11**. Again the leading index turned ==2 months earlier==. In the real economy, though, the lead differs from cycle to cycle."}]}
```
:::

The blue line is the leading index and the black line the coincident index. Red circles are the turning points found so far, and the gray horizontal line is the trend (100).

```python
leading    = [100.4, 100.8, 101.0, 100.9, 100.5, 100.0, 99.6, 99.3, 99.2, 99.4, 99.8, 100.2]
coincident = [100.0, 100.2, 100.5, 100.7, 100.8, 100.7, 100.4, 100.0, 99.6, 99.3, 99.2, 99.4]

def turns(series):
    out = []
    for m in range(1, len(series) - 1):
        a, b, c = series[m - 1], series[m], series[m + 1]
        if b > a and b > c:
            out.append(("peak", m + 1))          # people count months from 1
        if b < a and b < c:
            out.append(("trough", m + 1))
    return out

lead_turns, co_turns = turns(leading), turns(coincident)
print("leading:", lead_turns)
print("coincident:", co_turns)
for (kind, ml), (_, mc) in zip(lead_turns, co_turns):
    print(f"{kind}: leading month {ml} → coincident month {mc}, {mc - ml} months ahead")
```

Output

```text
leading: [('peak', 3), ('trough', 9)]
coincident: [('peak', 5), ('trough', 11)]
peak: leading month 3 → coincident month 5, 2 months ahead
trough: leading month 9 → coincident month 11, 2 months ahead
```

The code marks the turns after seeing all 12 months. In real time you don't know next month's value, so you have to wait for a few months in the same direction, and the signal arrives that much later.

## What this assumes

::: assume
That leading indicators move ahead of the economy is a pattern found in past data. There is no guarantee the same order holds when the economy's structure changes. Measured on real data, it gets weaker. Diebold and Rudebusch (1991) reported that when the US composite leading index's forecasting power is re-measured with the values published at the time (real-time data), it falls well below what the later revised values suggest. Charts drawn after the fact easily exaggerate forecasting power. There is another explanation too: leading indicators don't lead because they are "causes". Share prices and rate spreads are prices set by many people forecasting the future, so they lead only when the forecast is right. When the forecast is wrong, so is the indicator.
:::

## Where it breaks

- **False signals**: the leading index sometimes falls for a couple of months and then rises again, while the coincident index never turns. Because it includes market prices like the KOSPI and the term spread, a passing wobble in financial markets can look like a signal.
- **The lead isn't steady**: in the example it was 2 months each time, but in reality it varies from cycle to cycle, from a few months to over a year. You can't pin a date like "the leading index turned, so a recession comes in so many months".
- **Data get revised**: first releases are corrected later, and removing the trend changes past values whenever new data arrive. The past chart you see today differs from the one people saw back then.
- **The components change**: the statistics office has reorganized the components as the economy changed (the current system follows the 10th revision of September 2019). Older data or explanations may use an old set, so check the date.

## Check yourself

::: check
Explain in your own words why the inventory cycle indicator (shipment growth − inventory growth) is a leading indicator.

If goods sell faster than inventories build, warehouses empty and firms soon raise production; in the opposite case they cut production to work off inventory. It's a signal that appears before production is decided, so it's used as a leading indicator.
:::

::: check
When the leading index first turned down in month 4, why couldn't you say "the economy has turned"?

A one-month drop may be noise or a false signal, and next month's value isn't known yet. You can talk about a turn only after several months of decline and the coincident index following.
:::

::: check
Sort these without looking: value of construction orders received, value of construction completed, commercial paper yield. Leading, coincident or lagging?

Construction orders are orders for future work, so leading; construction completed is work actually done, so coincident; the commercial paper yield rises after firms' funding conditions worsen, so lagging.
:::
