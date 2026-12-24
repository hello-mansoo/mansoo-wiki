---
{
  "title": "Variance and standard deviation",
  "summary": "How spread out values are around their mean: the average squared distance from the mean, and its square root."
}
---
## Why bother?

Two classes both average 60 points. Are they similar classes, then? Class A is bunched between 58 and 62, while class B is scattered from 20 to 100. By the mean alone they look the same, yet they need very different teaching.

In investing, too, two products with the same average return can swing very differently. So "the middle" isn't enough; we need a number for **how spread out** things are.

## Names first

- **Deviation**: value − mean. Positive above the mean, negative below it.
- **Variance**: the mean of the squared deviations. Its unit is the original unit squared (points²).
- **Standard deviation**: the square root of the variance. It's back in the original unit (points), so it's easier to read.
- **Population variance**: when you have the whole group you care about (the population), divide the sum of squared deviations by **n**. Python `statistics.pvariance`, SQL `VAR_POP`.
- **Sample variance**: when you estimate the population's variance from part of it (a sample), divide by **n − 1**. Python `statistics.variance`, SQL `VAR_SAMP`. Dividing by n − 1 is called Bessel's correction.

Think of archery. The mean is the centre of where the arrows landed, and the standard deviation is how far from that centre an arrow typically landed.

## Step by step

We start with B = [20, 40, 60, 80, 100]. Its mean is 60. In the picture we build the variance and standard deviation in order: deviations, squares, divide, square root. At the end we compare with A = [58, 59, 60, 61, 62].

::: sketch
```json
{"caption": "Building B's variance and sd from deviations, squares, division and a square root, then comparing with A", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "B's values", "add": [{"id": "Lv", "type": "text", "x": 20, "y": 44, "label": "value", "tone": "mute", "size": 18}, {"id": "v0", "type": "box", "x": 140, "y": 24, "w": 90, "h": 40, "label": "20", "size": 18}, {"id": "v1", "type": "box", "x": 240, "y": 24, "w": 90, "h": 40, "label": "40", "size": 18}, {"id": "v2", "type": "box", "x": 340, "y": 24, "w": 90, "h": 40, "label": "60", "size": 18}, {"id": "v3", "type": "box", "x": 440, "y": 24, "w": 90, "h": 40, "label": "80", "size": 18}, {"id": "v4", "type": "box", "x": 540, "y": 24, "w": 90, "h": 40, "label": "100", "size": 18}, {"id": "ax", "type": "line", "x": 140, "y": 236, "x2": 720, "y2": 236}, {"id": "tk0", "type": "line", "x": 140, "y": 230, "x2": 140, "y2": 242}, {"id": "tl0", "type": "text", "x": 134, "y": 260, "label": "0", "tone": "mute", "size": 18}, {"id": "tk20", "type": "line", "x": 256, "y": 230, "x2": 256, "y2": 242}, {"id": "tl20", "type": "text", "x": 246, "y": 260, "label": "20", "tone": "mute", "size": 18}, {"id": "tk40", "type": "line", "x": 372, "y": 230, "x2": 372, "y2": 242}, {"id": "tl40", "type": "text", "x": 362, "y": 260, "label": "40", "tone": "mute", "size": 18}, {"id": "tk60", "type": "line", "x": 488, "y": 230, "x2": 488, "y2": 242}, {"id": "tk80", "type": "line", "x": 604, "y": 230, "x2": 604, "y2": 242}, {"id": "tl80", "type": "text", "x": 594, "y": 260, "label": "80", "tone": "mute", "size": 18}, {"id": "tk100", "type": "line", "x": 720, "y": 230, "x2": 720, "y2": 242}, {"id": "tl100", "type": "text", "x": 704, "y": 260, "label": "100", "tone": "mute", "size": 18}, {"id": "p0", "type": "circle", "x": 256, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p1", "type": "circle", "x": 372, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 488, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 604, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p4", "type": "circle", "x": 720, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "mL", "type": "line", "x": 488, "y": 180, "x2": 488, "y2": 356, "tone": "red"}, {"id": "mT", "type": "text", "x": 496, "y": 190, "label": "mean 60", "tone": "red", "size": 18}], "note": "B = 20, 40, 60, 80, 100. The mean (red line) is **60**. Let's measure how far the values sit from that line.", "guess": {"ask": "Add up all deviations (value − mean). The total?", "choices": ["0", "60", "300"], "answer": ["0"]}}, {"title": "Deviations", "add": [{"id": "Ld", "type": "text", "x": 20, "y": 94, "label": "deviation", "tone": "mute", "size": 18}, {"id": "d0", "type": "box", "x": 140, "y": 74, "w": 90, "h": 40, "label": "−40", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "box", "x": 240, "y": 74, "w": 90, "h": 40, "label": "−20", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d2", "type": "box", "x": 340, "y": 74, "w": 90, "h": 40, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d3", "type": "box", "x": 440, "y": 74, "w": 90, "h": 40, "label": "+20", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d4", "type": "box", "x": 540, "y": 74, "w": 90, "h": 40, "label": "+40", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "dsum", "type": "box", "x": 650, "y": 74, "w": 104, "h": 40, "label": "sum 0", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a0", "type": "arrow", "x": 488, "y": 342, "x2": 256, "y2": 342, "label": "−40", "tone": "blue", "size": 18}, {"id": "a1", "type": "arrow", "x": 488, "y": 292, "x2": 372, "y2": 292, "label": "−20", "tone": "blue", "size": 18}, {"id": "a3", "type": "arrow", "x": 488, "y": 292, "x2": 604, "y2": 292, "label": "+20", "tone": "blue", "size": 18}, {"id": "a4", "type": "arrow", "x": 488, "y": 342, "x2": 720, "y2": 342, "label": "+40", "tone": "blue", "size": 18}], "note": "A deviation is value − mean: −40, −20, 0, +20, +40. They add up to **0**. Pluses and minuses cancel, so a plain sum can't measure spread.", "guess": {"ask": "Square the deviations and add them. The total?", "choices": ["120", "2000", "4000"], "answer": ["4000"]}}, {"title": "Squares", "add": [{"id": "Ls", "type": "text", "x": 20, "y": 144, "label": "square", "tone": "mute", "size": 18}, {"id": "d0", "type": "box", "x": 140, "y": 74, "w": 90, "h": 40, "label": "−40", "size": 18}, {"id": "d1", "type": "box", "x": 240, "y": 74, "w": 90, "h": 40, "label": "−20", "size": 18}, {"id": "d2", "type": "box", "x": 340, "y": 74, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "d3", "type": "box", "x": 440, "y": 74, "w": 90, "h": 40, "label": "+20", "size": 18}, {"id": "d4", "type": "box", "x": 540, "y": 74, "w": 90, "h": 40, "label": "+40", "size": 18}, {"id": "dsum", "type": "box", "x": 650, "y": 74, "w": 104, "h": 40, "label": "sum 0", "size": 18}, {"id": "s0", "type": "box", "x": 140, "y": 124, "w": 90, "h": 40, "label": "1600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s1", "type": "box", "x": 240, "y": 124, "w": 90, "h": 40, "label": "400", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s2", "type": "box", "x": 340, "y": 124, "w": 90, "h": 40, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s3", "type": "box", "x": 440, "y": 124, "w": 90, "h": 40, "label": "400", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s4", "type": "box", "x": 540, "y": 124, "w": 90, "h": 40, "label": "1600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "ssum", "type": "box", "x": 650, "y": 124, "w": 104, "h": 40, "label": "sum 4000", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a0", "type": "arrow", "x": 488, "y": 342, "x2": 256, "y2": 342, "label": "−40", "size": 18}, {"id": "a1", "type": "arrow", "x": 488, "y": 292, "x2": 372, "y2": 292, "label": "−20", "size": 18}, {"id": "a3", "type": "arrow", "x": 488, "y": 292, "x2": 604, "y2": 292, "label": "+20", "size": 18}, {"id": "a4", "type": "arrow", "x": 488, "y": 342, "x2": 720, "y2": 342, "label": "+40", "size": 18}], "note": "Squaring makes every term positive and makes far values count much more (40 → 1600, 20 → 400). The sum of squares is **4000**.", "guess": {"ask": "Divided by n = 5, the population variance?", "choices": ["800", "1000", "4000"], "answer": ["800"]}}, {"title": "Divide", "remove": ["a0", "a1", "a3", "a4"], "add": [{"id": "s0", "type": "box", "x": 140, "y": 124, "w": 90, "h": 40, "label": "1600", "size": 18}, {"id": "s1", "type": "box", "x": 240, "y": 124, "w": 90, "h": 40, "label": "400", "size": 18}, {"id": "s2", "type": "box", "x": 340, "y": 124, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "s3", "type": "box", "x": 440, "y": 124, "w": 90, "h": 40, "label": "400", "size": 18}, {"id": "s4", "type": "box", "x": 540, "y": 124, "w": 90, "h": 40, "label": "1600", "size": 18}, {"id": "ssum", "type": "box", "x": 650, "y": 124, "w": 104, "h": 40, "label": "sum 4000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "calc", "type": "text", "x": 20, "y": 396, "label": "4000 ÷ 5 = 800 (population) · 4000 ÷ 4 = 1000 (sample)", "tone": "blue", "size": 18}], "note": "Divide the sum of squares by n = 5 for the population variance, **800**, or by n − 1 = 4 for the sample variance, **1000**. The unit is 'points²', which is hard to picture.", "guess": {"ask": "The population standard deviation, √800, is about?", "choices": ["28.28", "40", "400"], "answer": ["28.28"]}}, {"title": "Square root", "add": [{"id": "band", "type": "box", "x": 324, "y": 280, "w": 328, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "bandT", "type": "text", "x": 662, "y": 300, "label": "± 28.28", "size": 18}, {"id": "calc", "type": "text", "x": 20, "y": 396, "label": "√800 ≈ 28.28 · √1000 ≈ 31.62", "tone": "blue", "size": 18}], "note": "A square root brings back the original unit. Population sd √800 ≈ **28.28**, sample sd √1000 ≈ 31.62. The yellow band is the mean ± population sd (31.72 to 88.28).", "guess": {"ask": "A = 58 to 62: its population sd?", "choices": ["1.41", "2", "28.28"], "answer": ["1.41"]}}, {"title": "Compare with A", "add": [{"id": "v0", "type": "box", "x": 140, "y": 24, "w": 90, "h": 40, "label": "58", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v1", "type": "box", "x": 240, "y": 24, "w": 90, "h": 40, "label": "59", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v2", "type": "box", "x": 340, "y": 24, "w": 90, "h": 40, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v3", "type": "box", "x": 440, "y": 24, "w": 90, "h": 40, "label": "61", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v4", "type": "box", "x": 540, "y": 24, "w": 90, "h": 40, "label": "62", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d0", "type": "box", "x": 140, "y": 74, "w": 90, "h": 40, "label": "−2", "size": 18}, {"id": "d1", "type": "box", "x": 240, "y": 74, "w": 90, "h": 40, "label": "−1", "size": 18}, {"id": "d2", "type": "box", "x": 340, "y": 74, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "d3", "type": "box", "x": 440, "y": 74, "w": 90, "h": 40, "label": "+1", "size": 18}, {"id": "d4", "type": "box", "x": 540, "y": 74, "w": 90, "h": 40, "label": "+2", "size": 18}, {"id": "dsum", "type": "box", "x": 650, "y": 74, "w": 104, "h": 40, "label": "sum 0", "size": 18}, {"id": "s0", "type": "box", "x": 140, "y": 124, "w": 90, "h": 40, "label": "4", "size": 18}, {"id": "s1", "type": "box", "x": 240, "y": 124, "w": 90, "h": 40, "label": "1", "size": 18}, {"id": "s2", "type": "box", "x": 340, "y": 124, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "s3", "type": "box", "x": 440, "y": 124, "w": 90, "h": 40, "label": "1", "size": 18}, {"id": "s4", "type": "box", "x": 540, "y": 124, "w": 90, "h": 40, "label": "4", "size": 18}, {"id": "ssum", "type": "box", "x": 650, "y": 124, "w": 104, "h": 40, "label": "sum 10", "size": 18}, {"id": "p0", "type": "circle", "x": 476, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p1", "type": "circle", "x": 482, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 488, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 494, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p4", "type": "circle", "x": 500, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "band", "type": "box", "x": 480, "y": 280, "w": 16, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "bandT", "type": "text", "x": 506, "y": 300, "label": "± 1.41", "size": 18}, {"id": "calc", "type": "text", "x": 20, "y": 396, "label": "A: √2 ≈ 1.41   B: √800 ≈ 28.28", "tone": "blue", "size": 18}], "note": "A = 58 to 62 also has mean 60. Deviations −2 to +2, sum of squares 10, population variance 2, population sd **1.41**. Same mean, but more than 20 times less spread."}]}
```
:::

The table at the top holds the values, deviations and squares, with the sum in the right-most cell. On the number line below, the red line is the mean and the blue arrows are the deviations.

Now both classes in code, plus an experiment on why we divide by n − 1.

```python
import statistics as st, random

A = [58, 59, 60, 61, 62]
B = [20, 40, 60, 80, 100]
for name, xs in (("A", A), ("B", B)):
    m = st.mean(xs)
    sq = [(x - m) ** 2 for x in xs]                  # squared distance from the mean
    print(name, "squared deviations:", sq, "sum:", sum(sq),
          "| population var:", st.pvariance(xs), "sample var:", st.variance(xs),
          "| population sd:", round(st.pstdev(xs), 3), "sample sd:", round(st.stdev(xs), 3))

# Why n-1? Draw 5 at a time, 10,000 times, from a population whose variance we know exactly
random.seed(7)
population = list(range(1, 101))                    # 1 to 100: we know its variance exactly
true_var = st.pvariance(population)
by_n, by_n1 = [], []
for _ in range(10000):
    s = random.choices(population, k=5)             # 5 values, with replacement
    by_n.append(st.pvariance(s))                    # divide by n
    by_n1.append(st.variance(s))                    # divide by n-1
print("true variance:", true_var, "| average dividing by n:", round(st.mean(by_n), 1), "| average dividing by n-1:", round(st.mean(by_n1), 1))
```

Output (Python 3.9)

```text
A squared deviations: [4, 1, 0, 1, 4] sum: 10 | population var: 2 sample var: 2.5 | population sd: 1.414 sample sd: 1.581
B squared deviations: [1600, 400, 0, 400, 1600] sum: 4000 | population var: 800 sample var: 1000 | population sd: 28.284 sample sd: 31.623
true variance: 833.25 | average dividing by n: 665.3 | average dividing by n-1: 831.6
```

The means are equal, but the population sd is about 1.4 points for A and about 28.3 for B: roughly "how far from the mean a value usually is". Estimating the variance 10,000 times from samples of 5 and averaging, dividing by n gives 665.3, always short of the true 833.25, while dividing by n − 1 gives 831.6, nearly spot on.

## Why it works

1. **Why square?** Plain deviations cancel out and always sum to 0 (frame (b)). Squaring makes everything positive and gives far-away values more weight. Also, when you add two independent values their variances add, which keeps the math tidy.
2. **Why n − 1?** A sample's deviations are measured from **the sample's own mean**, not the true mean. The sample mean is the point closest to that sample, so the sum of squared deviations comes out smaller than it would from the true mean.
3. Shrinking the divisor by one makes up for that. In the experiment above, 665.3 ≈ 833.25 × 4/5 is exactly that shortfall.

## Where it breaks

- **Same name, different meaning.** The MySQL manual says `STD()` and `STDDEV()` are the population sd (`STDDEV_POP`), and the PostgreSQL manual says `stddev` is an alias for `stddev_samp` (sample). Checked on PostgreSQL 17 with B: `stddev_pop` gave 28.284…, while `stddev_samp` and `stddev` both gave 31.622…. Write `_POP` or `_SAMP` explicitly instead of trusting the name. SQLite has no built-in standard deviation aggregate.
- **It's sensitive to outliers.** Because of the squaring, one extreme value inflates the variance a lot. For long-tailed data, look at the interquartile range (IQR) too.
- **"How far values usually stray" is a rough reading.** If the distribution isn't bell-shaped, rules like "about 68% within one sd of the mean" don't hold.

## Check yourself

::: check
Work out by hand the population variance and the sample variance of [2, 4, 6].

Mean 4, deviations −2, 0, 2, squares 4, 0, 4, sum 8. Population variance 8 ÷ 3 ≈ 2.67; sample variance 8 ÷ 2 = 4.
:::

::: check
`STDDEV(x)` in MySQL and `stddev(x)` in PostgreSQL give different numbers. Why?

MySQL's STDDEV is the population sd, dividing by n; PostgreSQL's stddev is an alias for the sample sd, dividing by n − 1.
:::

::: check
Rebuild it without looking: following the picture (values, deviations, squares, divide, square root), find the population sd of [10, 20, 30].

Mean 20, deviations −10, 0, 10, squares 100, 0, 100, sum 200. 200 ÷ 3 ≈ 66.67 is the population variance, and √66.67 ≈ 8.16 is the population sd.
:::
