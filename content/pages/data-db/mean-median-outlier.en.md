---
{
  "title": "Mean, median and outliers",
  "summary": "Two ways to sum up the 'middle' of a set of values, and how differently one extreme value shakes each of them."
}
---
## Why bother?

A report says "average stay: 253 seconds". Did everyone stay over four minutes? Open the 9 records and 8 of them are 100 seconds or less; one person left a tab open for 30 minutes and that single record pulled the average up.

With many values we want one number for "how much, usually". But which number we pick changes the story completely. Knowing how the mean and the median differ, and having a rule for spotting extreme values, keeps summary numbers from fooling you.

## Names first

- **Mean (arithmetic mean)**: the sum of all values ÷ how many there are. Every value affects it.
- **Median**: the middle value once the values are lined up by size. With an even count, it's the average of the middle two.
- **Outlier**: a value far away from the others. It may be a measurement error or a genuinely rare event.
- **Quartile**: the boundaries that cut the ordered values into four. The first quartile (Q1) marks the bottom 25%, the third quartile (Q3) the top 25%.
- **Interquartile range (IQR)**: Q3 − Q1, the width of the middle half.
- **1.5×IQR rule (Tukey's fences)**: the convention of treating values below Q1 − 1.5×IQR or above Q3 + 1.5×IQR as possible outliers.

Picture a seesaw. The mean is the pivot that balances it, so one heavy person at the far end forces the pivot to shift toward them. The median is the person in the middle of the line; however heavy the person at the end gets, the middle person stays the same.

## Step by step

We start with 8 stay times: 20, 30, 50, 60, 60, 70, 90 and 100 seconds. Then one 1800-second record arrives.

::: sketch
```json
{"caption": "Eight stay times plus one extreme 1800: the mean, the median, and the 1.5×IQR fence", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "Eight values", "add": [{"id": "c0", "type": "box", "x": 20, "y": 40, "w": 70, "h": 44, "label": "20", "size": 18}, {"id": "c1", "type": "box", "x": 98, "y": 40, "w": 70, "h": 44, "label": "30", "size": 18}, {"id": "c2", "type": "box", "x": 176, "y": 40, "w": 70, "h": 44, "label": "50", "size": 18}, {"id": "c3", "type": "box", "x": 254, "y": 40, "w": 70, "h": 44, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c4", "type": "box", "x": 332, "y": 40, "w": 70, "h": 44, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c5", "type": "box", "x": 410, "y": 40, "w": 70, "h": 44, "label": "70", "size": 18}, {"id": "c6", "type": "box", "x": 488, "y": 40, "w": 70, "h": 44, "label": "90", "size": 18}, {"id": "c7", "type": "box", "x": 566, "y": 40, "w": 70, "h": 44, "label": "100", "size": 18}, {"id": "ax", "type": "line", "x": 40, "y": 196, "x2": 680, "y2": 196}, {"id": "tk0", "type": "line", "x": 40, "y": 190, "x2": 40, "y2": 202}, {"id": "tl0", "type": "text", "x": 34, "y": 222, "label": "0", "tone": "mute", "size": 18}, {"id": "tk100", "type": "line", "x": 253, "y": 190, "x2": 253, "y2": 202}, {"id": "tl100", "type": "text", "x": 239, "y": 222, "label": "100", "tone": "mute", "size": 18}, {"id": "tk200", "type": "line", "x": 467, "y": 190, "x2": 467, "y2": 202}, {"id": "tl200", "type": "text", "x": 453, "y": 222, "label": "200", "tone": "mute", "size": 18}, {"id": "tk300", "type": "line", "x": 680, "y": 190, "x2": 680, "y2": 202}, {"id": "tl300", "type": "text", "x": 666, "y": 222, "label": "300", "tone": "mute", "size": 18}, {"id": "d0", "type": "circle", "x": 83, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 104, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 147, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 168, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 168, "y": 180, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d5", "type": "circle", "x": 189, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d6", "type": "circle", "x": 232, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d7", "type": "circle", "x": 253, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "mA", "type": "arrow", "x": 168, "y": 122, "x2": 168, "y2": 166, "tone": "red"}, {"id": "mT", "type": "text", "x": 138, "y": 106, "label": "mean 60", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "median 60", "tone": "blue", "size": 18}], "note": "Eight stay times (seconds) in order. The mean (sum ÷ count) is **60**, and the median (the average of the middle two) is **60** too.", "guess": {"ask": "One 1800 s record arrives. The median becomes?", "choices": ["60", "70", "253.33"], "answer": ["60"]}}, {"title": "+1800", "add": [{"id": "c0", "type": "box", "x": 20, "y": 40, "w": 70, "h": 44, "label": "20", "size": 18}, {"id": "c1", "type": "box", "x": 98, "y": 40, "w": 70, "h": 44, "label": "30", "size": 18}, {"id": "c2", "type": "box", "x": 176, "y": 40, "w": 70, "h": 44, "label": "50", "size": 18}, {"id": "c3", "type": "box", "x": 254, "y": 40, "w": 70, "h": 44, "label": "60", "size": 18}, {"id": "c4", "type": "box", "x": 332, "y": 40, "w": 70, "h": 44, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c5", "type": "box", "x": 410, "y": 40, "w": 70, "h": 44, "label": "70", "size": 18}, {"id": "c6", "type": "box", "x": 488, "y": 40, "w": 70, "h": 44, "label": "90", "size": 18}, {"id": "c7", "type": "box", "x": 566, "y": 40, "w": 70, "h": 44, "label": "100", "size": 18}, {"id": "c8", "type": "box", "x": 644, "y": 40, "w": 70, "h": 44, "label": "1800", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d0", "type": "circle", "x": 83, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 104, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 147, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 168, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 168, "y": 180, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d5", "type": "circle", "x": 189, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d6", "type": "circle", "x": 232, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d7", "type": "circle", "x": 253, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d8", "type": "circle", "x": 728, "y": 196, "r": 7, "tone": "red", "fill": "solid"}, {"id": "mA", "type": "arrow", "x": 580, "y": 122, "x2": 580, "y2": 166, "tone": "red"}, {"id": "mT", "type": "text", "x": 550, "y": 106, "label": "mean 253.33", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "median 60", "tone": "blue", "size": 18}, {"id": "offT", "type": "text", "x": 650, "y": 166, "label": "1800 →", "tone": "red", "size": 18}], "note": "One 1800 arrives and the mean jumps **60 → 253.33**. The median is the middle (5th) of 9 values, so it **stays 60**.", "guess": {"ask": "If it were 18000 instead of 1800, the mean?", "choices": ["253.33", "2053.33", "60"], "answer": ["2053.33"]}}, {"title": "If 18000", "remove": ["mA"], "add": [{"id": "c8", "type": "box", "x": 644, "y": 40, "w": 70, "h": 44, "label": "18000", "tone": "red", "fill": "hachure", "size": 18}, {"id": "offT", "type": "text", "x": 639, "y": 166, "label": "18000 →", "tone": "red", "size": 18}, {"id": "mT", "type": "text", "x": 420, "y": 106, "label": "mean 2053.33 →", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "median 60", "tone": "blue", "size": 18}], "note": "Make the extreme value 10 times bigger and the mean is dragged to **2053.33**, off the number line. The median only looks at order, so it's still **60**."}, {"title": "Quartiles", "remove": ["mT", "dA", "dT"], "add": [{"id": "c8", "type": "box", "x": 644, "y": 40, "w": 70, "h": 44, "label": "1800", "tone": "red", "fill": "hachure", "size": 18}, {"id": "offT", "type": "text", "x": 650, "y": 166, "label": "1800 →", "tone": "red", "size": 18}, {"id": "iqr", "type": "box", "x": 125, "y": 242, "w": 118, "h": 32, "tone": "yellow", "fill": "hachure"}, {"id": "q2L", "type": "line", "x": 168, "y": 242, "x2": 168, "y2": 274, "tone": "blue"}, {"id": "iqrT", "type": "text", "x": 253, "y": 258, "label": "IQR 55", "size": 18}, {"id": "q1T", "type": "text", "x": 101, "y": 296, "label": "Q1 40", "size": 18}, {"id": "q3T", "type": "text", "x": 219, "y": 296, "label": "Q3 95", "size": 18}], "note": "Back to 1800. The bottom-25% boundary Q1 is **40** and the top-25% boundary Q3 is **95** (Python's default method). The yellow box is the middle half; its width, the IQR, is 55.", "guess": {"ask": "The upper fence, Q3 + 1.5×IQR?", "choices": ["95", "150", "177.5"], "answer": ["177.5"]}}, {"title": "1.5×IQR fence", "add": [{"id": "fence", "type": "line", "x": 419, "y": 110, "x2": 419, "y2": 274, "tone": "red"}, {"id": "fT", "type": "text", "x": 427, "y": 120, "label": "fence 177.5", "tone": "red", "size": 18}], "note": "The upper fence is 95 + 1.5 × 55 = **177.5**. Only **1800** lies beyond it, so it's flagged as a possible outlier."}, {"title": "Summary", "remove": ["iqr", "q2L", "iqrT", "q1T", "q3T", "fence", "fT"], "add": [{"id": "mA", "type": "arrow", "x": 580, "y": 122, "x2": 580, "y2": 166, "tone": "red"}, {"id": "mT", "type": "text", "x": 550, "y": 106, "label": "mean 253.33", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "median 60", "tone": "blue", "size": 18}, {"id": "sum", "type": "text", "x": 20, "y": 384, "label": "below the mean: 8/9 · median 60", "tone": "red", "size": 18}], "note": "**8 of the 9** values are below the mean of 253.33. To say what's \"typical\" here, the median, 60, fits better."}]}
```
:::

The top row is the values in order; the blue cell is where the median sits. On the number line below, the red arrow is the mean and the blue arrow is the median. The line only goes up to 300, so anything bigger is marked "→" at the right end.

Let's check in code how both change as each record arrives.

```python
import statistics as st

stays = [20, 30, 50, 60, 60, 70, 90, 100, 1800]    # stay times (s); the last one left a tab open for 30 minutes
seen = []
for x in stays:                                     # each time one more record arrives
    seen.append(x)
    print(f"+{x:>4}  n={len(seen)}  mean={st.mean(seen):7.2f}  median={st.median(seen)}")

q1, q2, q3 = st.quantiles(stays, n=4)               # the default is method='exclusive'
iqr = q3 - q1
print("quartiles (exclusive):", q1, q2, q3, "IQR:", iqr, "upper fence:", q3 + 1.5 * iqr)
print("quartiles (inclusive):", st.quantiles(stays, n=4, method="inclusive"))
print("outliers:", [x for x in stays if x > q3 + 1.5 * iqr or x < q1 - 1.5 * iqr])
```

Output

```text
+  20  n=1  mean=  20.00  median=20
+  30  n=2  mean=  25.00  median=25.0
+  50  n=3  mean=  33.33  median=30
+  60  n=4  mean=  40.00  median=40.0
+  60  n=5  mean=  44.00  median=50
+  70  n=6  mean=  48.33  median=55.0
+  90  n=7  mean=  54.29  median=60
+ 100  n=8  mean=  60.00  median=60.0
+1800  n=9  mean= 253.33  median=60
quartiles (exclusive): 40.0 60.0 95.0 IQR: 55.0 upper fence: 177.5
quartiles (inclusive): [50.0, 60.0, 90.0]
outliers: [1800]
```

After the 8 records up to 100 seconds, the mean and the median are both 60. One 1800 arrives and the mean jumps more than fourfold, **60 → 253.33**, while the median **stays 60**.

## Why it works

1. The mean uses the sum. However much one value grows (1800 − 100 = 1700) is added straight into the sum, and dividing by n doesn't remove it. One value can move the mean as far as it likes.
2. The median uses only **order**. Even if 1800 became a million, it would still be "the biggest value", so the middle value doesn't change.
3. That's why, for distributions with one long tail, such as income, house prices or response times, "typical" is often given as the median.

## Where it breaks

- **Some questions do want the mean.** When the total matters, such as "total time the server spent in a day" or "total sales", the mean (= total ÷ count) is right and the median is beside the point.
- **An outlier is something to check, not something to delete.** If it's a measurement error, fix it or drop it; if it's a real event, report it separately. The 1.5 is a convention, not a law.
- **There are several ways to compute quartiles.** On the same data, Python's default (exclusive) gave Q1 = 40 and Q3 = 95, while `method="inclusive"` gave 50 and 90. PostgreSQL 17's `percentile_cont(0.25)` and `(0.75)` also gave 50 and 90. Change tools and the fences can move.
- **Medians in SQL differ by database.** MySQL 8.4's list of aggregate functions has no median. PostgreSQL uses `percentile_cont(0.5) WITHIN GROUP (ORDER BY column)` (60 on this data). The SQLite docs say that from 3.51.0 it offers `median()` when built with `SQLITE_ENABLE_PERCENTILE`. In this machine's sqlite3 3.51.0 command-line tool, `median` gave 60, and `percentile_cont(x, 0.25)` and `(x, 0.75)` gave 50 and 90.

## Check yourself

::: check
If 1800 became 18000, what would happen to the mean and to the median? Say the direction before you look at the picture.

The mean grows to (480 + 18000) ÷ 9 ≈ 2053.33, while the median stays 60 because the order is the same.
:::

::: check
Hearing only "our app's average response time is 120 ms", what might you miss? What should you ask as well?

You can't tell whether most requests are fast and a few are very slow (a long tail). Ask for the median, high percentiles (say the 95th and 99th), and the maximum too.
:::

::: check
Rebuild it without looking: work out by hand the mean and median of [10, 20, 30, 40, 1000], and say whether 1000 is a possible outlier (with Python's default method, Q1 = 15 and Q3 = 520).

The mean is 1100 ÷ 5 = 220 and the median is 30. IQR = 520 − 15 = 505, so the upper fence is 520 + 757.5 = 1277.5, and by this method 1000 is **not** flagged. With only 5 values, Q3 itself got pulled toward 1000.
:::
