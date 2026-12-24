---
{
  "title": "Phillips curve: model and evidence",
  "summary": "Low unemployment, faster inflation. The idea was repaired by adding expectations, and its slope is still argued over."
}
---
## Why bother?

When a central bank raises rates to cool the economy, why does inflation come down? Underneath sits a relationship: "when jobs are plentiful (unemployment is low), wages and prices rise fast; when jobs are scarce, they rise slowly." Draw that as a graph and you get the Phillips curve.

Debates like "is a soft landing possible?" or "how much must unemployment rise to tame inflation?" are all arguments about this curve's shape and slope. It is also one of the most rewritten models in economics, which makes it a good place to watch models and evidence reshape each other.

## Names first

- **Phillips curve**: unemployment on the horizontal axis, wage or price inflation on the vertical axis. A. W. Phillips (1958) reported, from UK data for 1861–1957, that money wages grew faster when unemployment was lower.
- **Slope**: how many points inflation changes when unemployment changes by one point.
- **Expected inflation**: the inflation people expect ahead. It goes into wage bargaining and price setting.
- **Natural rate of unemployment**: the unemployment rate that neither speeds inflation up nor slows it down. It is also called the non-accelerating inflation rate of unemployment (NAIRU). It cannot be seen directly, so it is estimated.
- **Expectations-augmented Phillips curve**: inflation = expected inflation − slope × (unemployment − natural rate).
- **Adaptive expectations**: the simple assumption that people expect this year whatever inflation they saw last year.

Picture the expectations-augmented curve as **a staircase inside an elevator**. Cutting unemployment walks you up the stairs (higher inflation); higher expectations move the whole elevator up, so the same step ends up on a higher floor.

## Step by step

We run three experiments on the expectations-augmented curve. The natural rate is 4% and expectations are adaptive. At the start, unemployment is 4%, expected inflation 2% and inflation 2%, so nothing moves.

- **Experiment 1**: with slope 0.5, hold unemployment at 3% year after year.
- **Experiment 2**: starting from 4% inflation, keep unemployment at 6% for two years to bring inflation down.
- **Experiment 3**: the same tightening as experiment 2, but with slope 0.1 (a flat curve).

::: sketch
```json
{"caption": "Hold unemployment down and the Phillips curve climbs; on a flat curve, inflation falls slowly", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "Start", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 384, "x2": 614, "y2": 384}, {"id": "ay", "type": "arrow", "x": 70, "y": 384, "x2": 70, "y2": 82}, {"id": "axl", "type": "text", "x": 430, "y": 410, "label": "unemployment (%)", "size": 18}, {"id": "ayl", "type": "text", "x": 80, "y": 80, "label": "inflation (%)", "size": 18}, {"id": "xt3", "type": "text", "x": 122.9, "y": 410, "label": "3", "tone": "gray", "size": 18}, {"id": "xt4", "type": "text", "x": 240.7, "y": 410, "label": "4", "tone": "gray", "size": 18}, {"id": "xt5", "type": "text", "x": 358.4, "y": 410, "label": "5", "tone": "gray", "size": 18}, {"id": "yt1", "type": "text", "x": 38, "y": 329.6, "label": "1", "tone": "gray", "size": 18}, {"id": "yt2", "type": "text", "x": 38, "y": 275.2, "label": "2", "tone": "gray", "size": 18}, {"id": "yt3", "type": "text", "x": 38, "y": 220.8, "label": "3", "tone": "gray", "size": 18}, {"id": "yt4", "type": "text", "x": 38, "y": 166.4, "label": "4", "tone": "gray", "size": 18}, {"id": "yt5", "type": "text", "x": 38, "y": 112, "label": "5", "tone": "gray", "size": 18}, {"id": "nat", "type": "line", "x": 246.7, "y": 384, "x2": 246.7, "y2": 104, "tone": "gray"}, {"id": "natl", "type": "text", "x": 254.7, "y": 110, "label": "natural rate 4%", "tone": "gray", "size": 18}, {"id": "c20", "type": "line", "x": 70, "y": 234.4, "x2": 600, "y2": 356.8, "tone": "blue"}, {"id": "d0", "type": "circle", "x": 246.7, "y": 275.2, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "expected 2.0%", "size": 20}, {"id": "p1", "type": "text", "x": 196, "y": 36, "label": "unemp. 4%", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 36, "label": "infl. 2.0%", "size": 20}, {"id": "p3", "type": "text", "x": 480, "y": 36, "label": "slope 0.5", "size": 20}], "note": "The natural rate is 4% and expected inflation 2%. This year's curve (blue) passes through ==4% unemployment, 2% inflation==. The unemployment gap is zero, so inflation equals expectations and nothing moves.", "guess": {"ask": "Unemployment cut to 3%. Inflation in year 1?", "choices": ["2.0%", "2.5%", "3.0%"], "answer": ["2.5%"]}}, {"title": "Exp. 1 · year 1", "add": [{"id": "d0", "type": "circle", "x": 246.7, "y": 275.2, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 128.9, "y": 248, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p1", "type": "text", "x": 196, "y": 36, "label": "unemp. 3%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 36, "label": "infl. 2.5%", "tone": "red", "size": 20}], "note": "Policy pushes unemployment down **to 3%**. We slide up and to the left along the same curve: inflation is 2 − 0.5 × (3 − 4) = ==2.5%==. \"A little more inflation, a little less unemployment.\"", "guess": {"ask": "Next year expectations are 2.5%. Inflation at the same 3%?", "choices": ["2.5%", "3.0%", "3.5%"], "answer": ["3.0%"]}}, {"title": "Exp. 1 · year 2", "add": [{"id": "c20", "type": "line", "x": 70, "y": 234.4, "x2": 600, "y2": 356.8, "tone": "gray"}, {"id": "c25", "type": "line", "x": 70, "y": 207.2, "x2": 600, "y2": 329.6, "tone": "blue"}, {"id": "d1", "type": "circle", "x": 128.9, "y": 248, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 128.9, "y": 220.8, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "expected 2.5%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 196, "y": 36, "label": "unemp. 3%", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 36, "label": "infl. 3.0%", "tone": "red", "size": 20}], "note": "People take last year's 2.5% as their **expectation**. The whole curve shifts up by 0.5, so at the same 3% unemployment inflation is ==3.0%==."}, {"title": "Exp. 1 · years 3–4", "add": [{"id": "c25", "type": "line", "x": 70, "y": 207.2, "x2": 600, "y2": 329.6, "tone": "gray"}, {"id": "c30", "type": "line", "x": 70, "y": 180, "x2": 600, "y2": 302.4, "tone": "gray"}, {"id": "c35", "type": "line", "x": 70, "y": 152.8, "x2": 600, "y2": 275.2, "tone": "blue"}, {"id": "d2", "type": "circle", "x": 128.9, "y": 220.8, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 128.9, "y": 193.6, "r": 6, "tone": "red", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 128.9, "y": 166.4, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "expected 3.5%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 36, "label": "infl. 4.0%", "tone": "red", "size": 20}], "note": "As expectations follow to 3.0% and 3.5%, the curve climbs each year and inflation becomes ==3.5%, then 4.0%==. Unemployment stays at 3% while inflation **keeps speeding up**. In the long run the curve is the vertical line at the 4% natural rate."}, {"title": "Exp. 2 · start", "remove": ["c20", "c25", "c30", "c35", "d0", "d1", "d2", "d3", "d4"], "add": [{"id": "c40", "type": "line", "x": 70, "y": 125.6, "x2": 600, "y2": 248, "tone": "blue"}, {"id": "f0", "type": "circle", "x": 246.7, "y": 166.4, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "expected 4.0%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 196, "y": 36, "label": "unemp. 4%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 36, "label": "infl. 4.0%", "size": 20}], "note": "Now the other way. We start at 4% expected and 4% actual inflation and want 2%. Today's curve passes through ==4% unemployment, 4% inflation==.", "guess": {"ask": "Unemployment at 6% for two years. Inflation after two years?", "choices": ["3.6%", "3.0%", "2.0%"], "answer": ["2.0%"]}}, {"title": "Exp. 2 · slope 0.5, two years", "add": [{"id": "c40", "type": "line", "x": 70, "y": 125.6, "x2": 600, "y2": 248, "tone": "gray"}, {"id": "c30b", "type": "line", "x": 70, "y": 180, "x2": 600, "y2": 302.4, "tone": "blue"}, {"id": "f0", "type": "circle", "x": 246.7, "y": 166.4, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f1", "type": "circle", "x": 482.2, "y": 220.8, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f2", "type": "circle", "x": 482.2, "y": 275.2, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "expected 3.0%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 196, "y": 36, "label": "unemp. 6%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 36, "label": "infl. 2.0%", "tone": "red", "size": 20}], "note": "Unemployment is held **at 6%** for two years. Year 1 inflation is 4 − 0.5 × 2 = 3.0%; expectations drop to 3%, the curve comes down, and year 2 gives ==2.0%==. Two years of 2 extra points of unemployment bought 2 points less inflation.", "guess": {"ask": "With slope 0.1, the same tightening gives, after two years…", "choices": ["2.0%", "3.0%", "3.6%"], "answer": ["3.6%"]}}, {"title": "Exp. 3 · slope 0.1, two years", "remove": ["f1"], "add": [{"id": "c30b", "type": "line", "x": 70, "y": 180, "x2": 600, "y2": 302.4, "tone": "gray"}, {"id": "k40", "type": "line", "x": 70, "y": 158.2, "x2": 600, "y2": 182.7, "tone": "blue"}, {"id": "k38", "type": "line", "x": 70, "y": 169.1, "x2": 600, "y2": 193.6, "tone": "blue"}, {"id": "f2", "type": "circle", "x": 482.2, "y": 275.2, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "g1", "type": "circle", "x": 482.2, "y": 177.3, "r": 6, "tone": "red", "fill": "solid"}, {"id": "g2", "type": "circle", "x": 482.2, "y": 188.2, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "expected 3.8%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 196, "y": 36, "label": "unemp. 6%", "size": 20}, {"id": "p2", "type": "text", "x": 340, "y": 36, "label": "infl. 3.6%", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 480, "y": 36, "label": "slope 0.1", "tone": "red", "size": 20}], "note": "Do the same on a **flat curve (slope 0.1)** and inflation goes 3.8%, then 3.6%: ==it barely falls==. Compare the gray dot (2.0% with slope 0.5). Unless expectations jump straight to the target, a flatter curve means a longer stretch of unemployment."}]}
```
:::

The blue line is that year's short-run Phillips curve, and gray lines are earlier curves. The vertical gray line is the 4% natural rate, and the red dot is that year's unemployment and inflation.

Here is the same calculation in code.

```python
U_STAR = 4.0                                  # natural rate of unemployment (assumed)

def year_path(slope, u_path, pi_expected):
    rows = []
    for year, u in enumerate(u_path, 1):
        pi = pi_expected - slope * (u - U_STAR)   # expectations + effect of the unemployment gap
        rows.append((year, u, pi_expected, round(pi, 2)))
        pi_expected = pi                          # last year's inflation becomes this year's expectation
    return rows

print("Slope 0.5, unemployment held at 3%")
for r in year_path(0.5, [3, 3, 3, 3], 2.0):
    print("  year {}: unemployment {}%, expected {}% -> inflation {}%".format(*r))
print("Slope 0.5, from 4% inflation, unemployment at 6% for 2 years")
for r in year_path(0.5, [6, 6], 4.0):
    print("  year {}: unemployment {}%, expected {}% -> inflation {}%".format(*r))
print("Slope 0.1, the same tightening")
for r in year_path(0.1, [6, 6], 4.0):
    print("  year {}: unemployment {}%, expected {}% -> inflation {}%".format(*r))
```

Output

```text
Slope 0.5, unemployment held at 3%
  year 1: unemployment 3%, expected 2.0% -> inflation 2.5%
  year 2: unemployment 3%, expected 2.5% -> inflation 3.0%
  year 3: unemployment 3%, expected 3.0% -> inflation 3.5%
  year 4: unemployment 3%, expected 3.5% -> inflation 4.0%
Slope 0.5, from 4% inflation, unemployment at 6% for 2 years
  year 1: unemployment 6%, expected 4.0% -> inflation 3.0%
  year 2: unemployment 6%, expected 3.0% -> inflation 2.0%
Slope 0.1, the same tightening
  year 1: unemployment 6%, expected 4.0% -> inflation 3.8%
  year 2: unemployment 6%, expected 3.8% -> inflation 3.6%
```

- **Experiment 1**: in the first year inflation rises to 2.5% (the 1960s deal: "a little more inflation, a little less unemployment"). But the next year people expect 2.5% and raise wages and prices, so holding unemployment at 3% makes inflation **keep speeding up**: 3.0, 3.5, 4.0%. You cannot hold unemployment below the natural rate for good; that was the conclusion of Friedman (1968) and Phelps (1967).
- **Experiment 2**: lowering inflation by 2 points cost "2 points of extra unemployment × 2 years".
- **Experiment 3**: with a flat curve, inflation is still 3.6% after two years. Getting to 2% needs a much longer stretch of unemployment. But if people's expectations jump straight to the central bank's 2% target, inflation can come down without a big sacrifice, unlike this calculation.

## Why it works

1. When jobs are plentiful, firms pay more to hire and pass the higher labor costs into prices. So the lower the unemployment, the faster prices rise.
2. But workers and firms who expect inflation build it into their bargains ahead of time. At the same unemployment rate, higher expectations mean faster inflation: the whole curve moves up or down with expectations.
3. So inflation has two handles: the unemployment gap (unemployment minus the natural rate) and expectations. The flatter the slope, the weaker the gap and the relatively stronger expectations.

## What this assumes

::: assume
The calculation assumes a 4% natural rate, slopes of 0.5 and 0.1, and adaptive expectations, for illustration. The natural rate and the slope cannot be seen; they are estimated, and estimates vary a lot by period and method. In the data, the 1960s United States looked like a stable curve with unemployment and inflation moving opposite ways, but in the 1970s both rose together (Figure 2 on the stagflation page). Reading that as an attempt to use a fixed curve as a policy menu, which changed expectations and moved the curve itself, is the case for the expectations model. Another explanation for the same years is supply shocks such as oil, which raise prices regardless of unemployment.
:::

The evidence on this model's slope is still split.

- **It got flatter**: the IMF's World Economic Outlook (April 2013), chapter 3, found that inflation in advanced economies reacts less to slack (the unemployment gap) than before, and that long-run inflation expectations became more firmly anchored. That is how it explains why inflation did not fall as much as expected after unemployment surged in the financial crisis ("the dog that didn't bark").
- **It was always flat**: Hazell, Herreño, Nakamura and Steinsson (2022), using US state data, reported a small slope, small even in the early 1980s. On their reading, the early-1980s fall in core inflation came mainly from changed expectations about long-run monetary policy, and the stable inflation of 1990–2020 from firmly anchored expectations.
- **It got steep again**: Benigno and Eggertsson (2023) argued that if labor-market tightness is measured as "job vacancies ÷ unemployed people", a non-linear curve that steepens when the market is very tight explains the 2020s inflation surge well. Many studies explain the same period with supply-chain shocks and energy prices, so there is no agreed answer yet.

## Where it breaks

- **The dots are not the curve**: real unemployment-inflation dots mix demand shocks (moves along the curve) with supply shocks and changing expectations (moves of the curve). A line drawn through them tends to come out flatter than the true slope, and the better a central bank controls inflation, the bigger this bias gets (McLeay and Tenreyro).
- **Supply shocks**: when oil jumps, prices rise whatever unemployment is doing. The Phillips curve does not account for that part.
- **The natural rate moves**: demographics, changes in industry, and how people look for work all shift it. Policy anchored to a wrong estimate keeps erring in the same direction.
- **Countries differ**: in a labor market like Korea's, with many self-employed people and many who leave the labor force altogether, the official unemployment rate can show tightness less accurately.

## Check yourself

::: check
In experiment 1, why does holding unemployment at 3% make inflation rise faster every year? Explain in your own words.

Unemployment below the natural rate pushes inflation 0.5 points above expectations, and the next year people take that higher inflation as their expectation. Expectations keep climbing, so holding the same unemployment rate needs ever-faster inflation.
:::

::: check
If the slope flattens from 0.5 to 0.1, does raising rates to lower inflation get easier or harder? Answer with expectations included.

Looking only at the unemployment gap, it gets harder: the same fall in inflation needs more unemployment. But if trust in the central bank keeps expectations near the target, inflation rises less and wobbles less to begin with, and can settle without a big sacrifice.
:::

::: check
Unemployment and inflation rose together in the 1970s. Does that mean the Phillips curve was wrong?

It means the original fixed curve was wrong. Fix it with expectations, so the whole curve shifts up when expected inflation rises, and unemployment and inflation rising together is explained. Supply shocks such as oil pushed the same way.
:::

::: check
Recompute without looking: natural rate 4%, slope 0.5, expected inflation 3%, and unemployment 5%. What is inflation that year, and is this a move along the curve or a shift of the curve?

3 − 0.5 × (5 − 4) = 2.5%. Expectations did not change and only unemployment did, so it is a move down and to the right along the same curve.
:::
