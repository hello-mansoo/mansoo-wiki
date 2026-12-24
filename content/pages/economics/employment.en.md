---
{
  "title": "Employment indicators",
  "summary": "Split everyone aged 15 and over into employed, unemployed and not in the labor force, then compute the unemployment, employment and participation rates."
}
---
## Why bother?

"The unemployment rate fell." Is that good news?

It may have fallen because job seekers found work, or because they gave up looking. One number makes both look the same. Central banks set interest rates partly by how tight the labor market is, and governments judge job policies by these indicators. Knowing each indicator's numerator and denominator is how you read why the numbers for the same month tell different stories.

## Names first

In Korea, the national statistics agency (국가데이터처, upgraded from Statistics Korea in October 2025) publishes these indicators every month from the **Economically Active Population Survey**. It surveys about 36,000 households, using the week that contains the 15th of each month (the survey week).

- **Working-age population**: the starting point, everyone aged 15 and over. In the United States it's 16 and over.
- **Employed**: anyone who worked **at least 1 hour** for pay during the survey week. Unpaid family workers count as employed at 18 or more hours a week (15 in the United States), and people temporarily absent from a job count as employed too.
- **Unemployed**: anyone who did no paid work in the survey week, **actively looked for work in the past 4 weeks**, and **could start right away** if offered a job.
- **Labor force (LF)**: the employed + the unemployed.
- **Not in the labor force**: everyone who is neither. Students, homemakers, retirees and people who have given up looking are here.
- **Unemployment rate** = unemployed ÷ labor force × 100
- **Employment rate** = employed ÷ population aged 15+ × 100
- **Participation rate** = labor force ÷ population aged 15+ × 100
- **Labor underutilization indicators**: broader measures that add "part-timers who want more hours" and "people who want to work but aren't looking (the potential labor force)" to the unemployed. The U.S. U-6 is a similar idea.

Think of a classroom. The unemployment rate is "the share of raised hands that haven't been answered yet". When some students lower their hands, the number improves without a single question being answered.

## Step by step

A village has 100 people aged 15 and over. At the start, 60 are employed, 3 unemployed and 37 not in the labor force. Let's watch the three indicators as events happen one at a time.

::: sketch
```json
{"caption": "A village of 100 people aged 15+: as people change boxes, the three labor rates change", "kind": "frames", "width": 640, "height": 390, "frames": [{"title": "the start", "add": [{"id": "E", "type": "box", "x": 24, "y": 64, "w": 355.2, "h": 60, "label": "employed 60", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "N", "type": "box", "x": 397, "y": 64, "w": 219, "h": 60, "label": "not in LF 37", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "U", "type": "box", "x": 379.2, "y": 64, "w": 17.8, "h": 60, "tone": "red", "fill": "hachure"}, {"id": "Ut", "type": "text", "x": 327.1, "y": 144, "label": "unemployed 3", "tone": "red", "size": 19}, {"id": "lf", "type": "line", "x": 24, "y": 54, "x2": 397, "y2": 54, "label": "labor force 63", "size": 18}, {"id": "r0", "type": "text", "x": 24, "y": 250, "label": "unemployment = 3 ÷ 63 in labor force = 4.76%", "size": 20}, {"id": "r1", "type": "text", "x": 24, "y": 292, "label": "employment = 60 employed ÷ 100 = 60.00%", "size": 20}, {"id": "r2", "type": "text", "x": 24, "y": 334, "label": "participation = 63 ÷ 100 = 63.00%", "size": 20}], "note": "Of 100 people aged 15 and over, 60 are employed, 3 unemployed and 37 not in the labor force. The unemployment rate is 3 unemployed ÷ 63 in the labor force = ==4.76%==.", "guess": {"ask": "2 unemployed people stop looking. Unemployment…", "choices": ["rises", "falls", "stays"], "answer": ["falls"]}}, {"title": "2 unemployed stop looking", "add": [{"id": "N", "type": "box", "x": 385.1, "y": 64, "w": 230.9, "h": 60, "label": "not in LF 39", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "U", "type": "box", "x": 379.2, "y": 64, "w": 5.9, "h": 60, "tone": "red", "fill": "hachure"}, {"id": "Ut", "type": "text", "x": 321.2, "y": 144, "label": "unemployed 1", "tone": "red", "size": 19}, {"id": "lf", "type": "line", "x": 24, "y": 54, "x2": 385.1, "y2": 54, "label": "labor force 61", "size": 18}, {"id": "mv", "type": "arrow", "x": 388.1, "y": 186, "x2": 492.6, "y2": 186, "tone": "red"}, {"id": "mvt", "type": "text", "x": 375.3, "y": 208, "label": "2 stop looking", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 24, "y": 250, "label": "unemployment = 1 ÷ 61 in labor force = 1.64%", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 24, "y": 334, "label": "participation = 61 ÷ 100 = 61.00%", "tone": "red", "size": 20}], "note": "2 unemployed people give up looking and move to **not in the labor force**. No job changed hands, yet unemployment ==falls to 1.64%==. The employment rate stays at 60%.", "guess": {"ask": "5 students start looking. Unemployment…", "choices": ["rises", "falls", "stays"], "answer": ["rises"]}}, {"title": "5 students start looking", "add": [{"id": "N", "type": "box", "x": 414.7, "y": 64, "w": 201.3, "h": 60, "label": "not in LF 34", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "U", "type": "box", "x": 379.2, "y": 64, "w": 35.5, "h": 60, "tone": "red", "fill": "hachure"}, {"id": "Ut", "type": "text", "x": 336, "y": 144, "label": "unemployed 6", "tone": "red", "size": 19}, {"id": "lf", "type": "line", "x": 24, "y": 54, "x2": 414.7, "y2": 54, "label": "labor force 66", "size": 18}, {"id": "mv", "type": "arrow", "x": 500.6, "y": 186, "x2": 405, "y2": 186, "tone": "red"}, {"id": "mvt", "type": "text", "x": 329.8, "y": 208, "label": "5 students start looking", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 24, "y": 250, "label": "unemployment = 6 ÷ 66 in labor force = 9.09%", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 24, "y": 334, "label": "participation = 66 ÷ 100 = 66.00%", "tone": "red", "size": 20}], "note": "5 students about to graduate start looking for work and become **unemployed**. Nobody lost a job, yet unemployment ==jumps to 9.09%==. Participation rises to 66%.", "guess": {"ask": "All 6 unemployed get jobs. The employment rate?", "choices": ["60%", "63%", "66%"], "answer": ["66%"]}}, {"title": "all 6 get jobs", "remove": ["U"], "add": [{"id": "E", "type": "box", "x": 24, "y": 64, "w": 390.7, "h": 60, "label": "employed 66", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "Ut", "type": "text", "x": 353.7, "y": 144, "label": "unemployed 0", "tone": "red", "size": 19}, {"id": "mv", "type": "arrow", "x": 397, "y": 186, "x2": 227.4, "y2": 186, "tone": "red"}, {"id": "mvt", "type": "text", "x": 260, "y": 208, "label": "6 get jobs", "tone": "red", "size": 19}, {"id": "r0", "type": "text", "x": 24, "y": 250, "label": "unemployment = 0 ÷ 66 in labor force = 0.00%", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 24, "y": 292, "label": "employment = 66 employed ÷ 100 = 66.00%", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 24, "y": 334, "label": "participation = 66 ÷ 100 = 66.00%", "size": 20}], "note": "All 6 unemployed people get jobs. Unemployment is ==0%== and employment **66%**. This time both rates improved together."}, {"title": "summary", "remove": ["mv", "mvt"], "add": [{"id": "r0", "type": "text", "x": 24, "y": 250, "label": "unemployment: 4.76% → 1.64% → 9.09% → 0%", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 24, "y": 292, "label": "employment: 60% → 60% → 60% → 66%", "tone": "blue", "size": 20}, {"id": "r2", "type": "text", "x": 24, "y": 334, "label": "employment moved only when real jobs appeared", "size": 20}], "note": "The unemployment rate moved all four times, but the employment rate moved ==only the last time, when real jobs appeared==. The unemployment rate's denominator (the labor force) shifts with people's decisions to look for work."}]}
```
:::

The long bar is the village's 100 people. Blue is employed, red is unemployed, gray is not in the labor force, and the bracket above is the labor force. The three lines below are the three indicators at that moment; red text marks values that changed.

```python
def rates(employed, unemployed, not_in_lf):
    pop15 = employed + unemployed + not_in_lf
    lf = employed + unemployed
    return (f"employed {employed} unemployed {unemployed} not in LF {not_in_lf} | "
            f"unemployment {unemployed / lf:.2%} employment {employed / pop15:.2%} participation {lf / pop15:.2%}")

print("start          ", rates(60, 3, 37))
print("2 stop looking ", rates(60, 1, 39))
print("5 start looking", rates(60, 6, 34))
print("6 get jobs     ", rates(66, 0, 34))
```

Output

```text
start           employed 60 unemployed 3 not in LF 37 | unemployment 4.76% employment 60.00% participation 63.00%
2 stop looking  employed 60 unemployed 1 not in LF 39 | unemployment 1.64% employment 60.00% participation 61.00%
5 start looking employed 60 unemployed 6 not in LF 34 | unemployment 9.09% employment 60.00% participation 66.00%
6 get jobs      employed 66 unemployed 0 not in LF 34 | unemployment 0.00% employment 66.00% participation 66.00%
```

1. **The start**: 3 unemployed ÷ a labor force of 63 = an unemployment rate of 4.76%.
2. **2 unemployed people stop looking**: not one job was added, yet unemployment **falls to 1.64%**. People who give up don't count as unemployed; they move to not in the labor force. The employment rate stays at 60%, showing that nothing really improved.
3. **5 students about to graduate start looking**: nobody lost a job, yet unemployment **jumps to 9.09%**, because they moved from not in the labor force to unemployed. Participation rises to 66%, a sign that people have entered the labor market.
4. **All 6 get jobs**: unemployment 0%, employment **66%**. This time both rates improve together.

## Why it works

1. The definition of unemployed includes "looking for work" so that it counts only people who want to work. The price is that people who give up drop out of the unemployment rate.
2. So the unemployment rate's denominator (the labor force) moves with people's decisions to look for work. Reading an indicator whose denominator moves by its numerator alone goes wrong.
3. The employment rate's denominator is everyone aged 15 and over, so giving up doesn't move it. That's why you read unemployment and employment together.

## What this assumes

::: assume
Reading the unemployment rate as "how tight the labor market is" assumes the unemployed all search in a similar way and that people outside the labor force have nothing to do with labor supply.
:::

- **International standard**: Korea and the United States both use the International Labour Organization (ILO) style definition, "looked in the past 4 weeks + can start right away". But the age cutoff (15 vs 16) and the hours rule for unpaid family workers (18 vs 15) differ, so don't compare the numbers directly.
- **Why broader measures exist**: the U.S. Bureau of Labor Statistics publishes U-6, which adds discouraged workers and people working part-time against their will, alongside the official rate (U-3). Korea's labor underutilization indicators were made for the same reason: the official rate alone understates the lack of jobs.
- **Another explanation**: if unemployment is low but wages barely rise, rival readings compete: the market isn't as tight as it looks (hidden unemployment), or workers have lost bargaining power. That's why other tightness measures, like job openings ÷ unemployed, are watched too.

## Where it breaks

- **Sampling error**: it's a sample survey, not a full count, so a small change from one month to the next may sit within the margin of error. Look at the trend over several months.
- **The 1-hour rule**: one hour of work a week makes you employed, so if short jobs multiply, the number employed can rise while total hours worked fall.
- **Seasons**: graduation season, farming season and year-end temporary jobs mean you compare the same month a year earlier (year-on-year) or use seasonally adjusted figures.
- **Population structure**: as the population ages and retirees make up more of those aged 15+, participation and employment rates can fall whatever the economy does.

## Check yourself

::: check
Not one job was added, yet unemployment fell from 4.76% to 1.64%. Explain how.

When 2 unemployed people stop looking, they're classed as not in the labor force, so the numerator and the denominator both shrink. The employment rate stays at 60%, so nothing really improved.
:::

::: check
Without looking: 200 people aged 15+, 120 employed and 6 unemployed. What are the unemployment, employment and participation rates?

The labor force is 126, so unemployment is 6 ÷ 126 ≈ 4.76%, employment is 120 ÷ 200 = 60%, and participation is 126 ÷ 200 = 63%.
:::

::: check
In one sentence, why read the unemployment rate and the employment rate together?

The unemployment rate swings when people start or stop looking because its denominator changes, while the employment rate's denominator is everyone aged 15+, so it steadily shows the share of people actually working.
:::
