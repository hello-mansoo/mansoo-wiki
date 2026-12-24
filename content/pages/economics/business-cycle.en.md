---
{
  "title": "The business cycle",
  "summary": "Economic activity repeats expansion → peak → contraction → trough, but each cycle's length and size differ."
}
---
## Why bother?

Economies don't grow at the same pace every year. There are times when jobs are plentiful and shops are busy, and times when firms cut staff and spending freezes. Which one are we in now? And **why does an economy rise and fall on its own?**

Without a feel for these swings, it's easy to act as if good times will last forever, or bad times will never end. Central bank rates, government budgets, company investment and hiring, and your own job and investment choices all lean on the question "where are we in the cycle?" This page runs a tiny toy economy one period at a time, and watches a peak and a trough appear with no bad event at all.

## Names first

- **Business cycle**: the way economic activity, such as output, income, employment and sales, rises and falls together.
- **Expansion and contraction**: the stretches where activity grows and where it shrinks. A marked contraction is called a **recession**.
- **Peak and trough**: the top where an expansion ends and the bottom where a contraction ends. Their dates are called **reference dates**.
- **NBER**: the US National Bureau of Economic Research. Its Business Cycle Dating Committee sets US peaks and troughs. It defines a recession as a significant decline in economic activity that is spread across the economy and lasts more than a few months, judged by three criteria: depth, diffusion and duration.
- **Multiplier**: the chain in which one person's spending becomes someone else's income and is spent again.
- **Accelerator principle**: the idea that firms add equipment in line with how much demand is **growing**, not how high it is. So investment follows the increase in consumption.

Think of a **playground swing**. Give it one push (more government spending) and it doesn't simply stop at its new position; it swings past and comes back. With nobody pushing, it rocks back and forth and slowly settles.

## Where we start

A tiny toy economy built from Paul Samuelson's multiplier-accelerator model (1939). Values are unitless index numbers, and time moves in periods t0, t1, t2 and so on. Below, C stands for consumption, I for investment and G for government spending.

- This period's consumption (C) = 0.5 × last period's income
- This period's investment (I) = 1.0 × (this period's consumption − last period's consumption)
- This period's income = consumption + investment + government spending (G)

At the start (t0): government spending 100, consumption 100, investment 0, income 200. Consumption is half of last income 200, so 100; consumption didn't grow, so investment is 0. The same values repeat every period: an equilibrium.

## Step by step

There's just one event: **at t1, government spending rises from 100 to 110 and stays there.** Everything else comes from the three rules above.

::: sketch
```json
{"caption": "A multiplier-accelerator toy economy: one rise in government spending, and income expands, peaks, contracts, bottoms", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "t0: equilibrium", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 366, "x2": 614, "y2": 366}, {"id": "ay", "type": "arrow", "x": 70, "y": 366, "x2": 70, "y2": 54}, {"id": "yl", "type": "text", "x": 82, "y": 56, "label": "income", "tone": "mute", "size": 18}, {"id": "tv200", "type": "text", "x": 28, "y": 333.1, "label": "200", "tone": "mute", "size": 18}, {"id": "tv210", "type": "text", "x": 28, "y": 238.6, "label": "210", "tone": "mute", "size": 18}, {"id": "tv220", "type": "text", "x": 28, "y": 144.1, "label": "220", "tone": "mute", "size": 18}, {"id": "tt0", "type": "text", "x": 76, "y": 388, "label": "t0", "tone": "mute", "size": 18}, {"id": "tt2", "type": "text", "x": 176, "y": 388, "label": "t2", "tone": "mute", "size": 18}, {"id": "tt4", "type": "text", "x": 276, "y": 388, "label": "t4", "tone": "mute", "size": 18}, {"id": "tt6", "type": "text", "x": 376, "y": 388, "label": "t6", "tone": "mute", "size": 18}, {"id": "tt8", "type": "text", "x": 476, "y": 388, "label": "t8", "tone": "mute", "size": 18}, {"id": "tt10", "type": "text", "x": 570, "y": 388, "label": "t10", "tone": "mute", "size": 18}, {"id": "old", "type": "line", "x": 71, "y": 333.1, "x2": 604, "y2": 333.1, "tone": "mute"}, {"id": "oldt", "type": "text", "x": 354, "y": 319.1, "label": "first equilibrium 200", "tone": "mute", "size": 18}, {"id": "p0", "type": "circle", "x": 84, "y": 333.1, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t0", "tone": "red", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 100", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I 0", "size": 20}, {"id": "f2", "type": "text", "x": 330, "y": 24, "label": "G 100", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 200", "size": 20}], "note": "Income 200, consumption 100, investment 0, government spending 100. Consumption is half of last period's income, so 100 every period; investment equals the rise in consumption, so 0. The same values repeat: ==an equilibrium==.", "guess": {"ask": "Government spending rises to 110 at t1. Income?", "choices": ["200", "210", "220"], "answer": ["210"]}}, {"title": "t1: government +10", "add": [{"id": "neq", "type": "line", "x": 71, "y": 144.1, "x2": 604, "y2": 144.1, "tone": "blue"}, {"id": "neqt", "type": "text", "x": 387.7, "y": 94.1, "label": "new equilibrium 220", "tone": "blue", "size": 18}, {"id": "s1", "type": "line", "x": 84, "y": 333.1, "x2": 134, "y2": 238.6, "tone": "red"}, {"id": "p0", "type": "circle", "x": 84, "y": 333.1, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p1", "type": "circle", "x": 134, "y": 238.6, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t1", "tone": "red", "size": 20}, {"id": "f2", "type": "text", "x": 330, "y": 24, "label": "G 110", "tone": "red", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 210", "tone": "red", "size": 20}], "note": "This is the only event: **government spending rises to 110** and stays there. Consumption is still half of last income 200, so 100, investment is 0, and income is ==210==. The new equilibrium is 110 ÷ (1 − 0.5) = 220.", "guess": {"ask": "Investment at t2? (equals the rise in C)", "choices": ["0", "+5", "+10"], "answer": ["+5"]}}, {"title": "t2: investment joins", "add": [{"id": "s1", "type": "line", "x": 84, "y": 333.1, "x2": 134, "y2": 238.6, "tone": "blue"}, {"id": "s2", "type": "line", "x": 134, "y": 238.6, "x2": 184, "y2": 144.1, "tone": "red"}, {"id": "p1", "type": "circle", "x": 134, "y": 238.6, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 184, "y": 144.1, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t2", "tone": "red", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 105", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I +5", "tone": "red", "size": 20}, {"id": "f2", "type": "text", "x": 330, "y": 24, "label": "G 110", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 220", "tone": "red", "size": 20}], "note": "Consumption rises to half of 210, **105** (the multiplier). Consumption grew by 5, so firms add 5 of equipment (the accelerator). Income is 105 + 5 + 110 = ==220==."}, {"title": "t3: overshooting", "add": [{"id": "s2", "type": "line", "x": 134, "y": 238.6, "x2": 184, "y2": 144.1, "tone": "blue"}, {"id": "s3", "type": "line", "x": 184, "y": 144.1, "x2": 234, "y2": 96.9, "tone": "red"}, {"id": "p2", "type": "circle", "x": 184, "y": 144.1, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 234, "y": 96.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t3", "tone": "red", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 110", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I +5", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 225", "tone": "red", "size": 20}], "note": "Consumption 110 and investment +5 lift income to **225**. It has ==overshot== the new equilibrium of 220: investment pushed income past the target.", "guess": {"ask": "Income at t4?", "choices": ["rises more", "stays at 225", "falls"], "answer": ["stays at 225"]}}, {"title": "t4: the peak", "add": [{"id": "s3", "type": "line", "x": 184, "y": 144.1, "x2": 234, "y2": 96.9, "tone": "blue"}, {"id": "s4", "type": "line", "x": 234, "y": 96.9, "x2": 284, "y2": 96.9, "tone": "red"}, {"id": "p3", "type": "circle", "x": 234, "y": 96.9, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p4", "type": "circle", "x": 284, "y": 96.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t4", "tone": "red", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 112.5", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I +2.5", "tone": "red", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 225", "size": 20}], "note": "Consumption still rose, to 112.5, but by **2.5 instead of 5**. Investment falls to 2.5, so income stops at 225. With no bad event at all, ==a peak== arrived."}, {"title": "t5: contraction begins", "add": [{"id": "s4", "type": "line", "x": 234, "y": 96.9, "x2": 284, "y2": 96.9, "tone": "blue"}, {"id": "s5", "type": "line", "x": 284, "y": 96.9, "x2": 334, "y2": 120.5, "tone": "red"}, {"id": "p4", "type": "circle", "x": 284, "y": 96.9, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p5", "type": "circle", "x": 334, "y": 120.5, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t5", "tone": "red", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 112.5", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I 0", "tone": "red", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 222.5", "tone": "red", "size": 20}], "note": "Consumption stays at 112.5, so investment drops to **0**. Income is 112.5 + 0 + 110 = ==222.5== and starts falling. That's a contraction.", "guess": {"ask": "At t7, is income above or below 220?", "choices": ["above", "equal", "below"], "answer": ["below"]}}, {"title": "t6–t7: below equilibrium", "add": [{"id": "s5", "type": "line", "x": 284, "y": 96.9, "x2": 334, "y2": 120.5, "tone": "blue"}, {"id": "s6", "type": "line", "x": 334, "y": 120.5, "x2": 384, "y2": 144.1, "tone": "red"}, {"id": "s7", "type": "line", "x": 384, "y": 144.1, "x2": 434, "y2": 155.9, "tone": "red"}, {"id": "p5", "type": "circle", "x": 334, "y": 120.5, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p6", "type": "circle", "x": 384, "y": 144.1, "r": 5, "tone": "red", "fill": "solid"}, {"id": "p7", "type": "circle", "x": 434, "y": 155.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t7", "tone": "red", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 110", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I -1.25", "tone": "red", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 218.75", "tone": "red", "size": 20}], "note": "Lower income means lower consumption next period, and falling consumption makes investment **−1.25**. Income passes 220 and sinks to ==218.75==. This time it overshot below."}, {"title": "t8–t10: trough and recovery", "add": [{"id": "s6", "type": "line", "x": 334, "y": 120.5, "x2": 384, "y2": 144.1, "tone": "blue"}, {"id": "s7", "type": "line", "x": 384, "y": 144.1, "x2": 434, "y2": 155.9, "tone": "blue"}, {"id": "s8", "type": "line", "x": 434, "y": 155.9, "x2": 484, "y2": 155.9, "tone": "red"}, {"id": "s9", "type": "line", "x": 484, "y": 155.9, "x2": 534, "y2": 150, "tone": "red"}, {"id": "s10", "type": "line", "x": 534, "y": 150, "x2": 584, "y2": 144.1, "tone": "red"}, {"id": "p6", "type": "circle", "x": 384, "y": 144.1, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p7", "type": "circle", "x": 434, "y": 155.9, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p8", "type": "circle", "x": 484, "y": 155.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "p9", "type": "circle", "x": 534, "y": 150, "r": 5, "tone": "red", "fill": "solid"}, {"id": "p10", "type": "circle", "x": 584, "y": 144.1, "r": 5, "tone": "red", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t10", "tone": "red", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 109.688", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I +0.312", "tone": "red", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 220", "tone": "red", "size": 20}], "note": "At t8 investment is less negative, −0.625, so income stays at 218.75 (**the trough**). Then investment turns to 0 and back to plus (+0.312), and income climbs 219.375 → ==220==. The swings keep shrinking."}, {"title": "summary: naming the phases", "add": [{"id": "s8", "type": "line", "x": 434, "y": 155.9, "x2": 484, "y2": 155.9, "tone": "blue"}, {"id": "s9", "type": "line", "x": 484, "y": 155.9, "x2": 534, "y2": 150, "tone": "blue"}, {"id": "s10", "type": "line", "x": 534, "y": 150, "x2": 584, "y2": 144.1, "tone": "blue"}, {"id": "p8", "type": "circle", "x": 484, "y": 155.9, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p9", "type": "circle", "x": 534, "y": 150, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "p10", "type": "circle", "x": 584, "y": 144.1, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "tnow", "type": "text", "x": 24, "y": 24, "label": "t10", "size": 20}, {"id": "f0", "type": "text", "x": 70, "y": 24, "label": "C 109.688", "size": 20}, {"id": "f1", "type": "text", "x": 205, "y": 24, "label": "I +0.312", "size": 20}, {"id": "f3", "type": "text", "x": 440, "y": 24, "label": "income 220", "size": 20}, {"id": "ph0", "type": "text", "x": 164, "y": 257.5, "label": "expansion", "size": 20}, {"id": "ph1", "type": "text", "x": 244, "y": 74.9, "label": "peak", "tone": "red", "size": 20}, {"id": "ph2", "type": "text", "x": 304, "y": 174.4, "label": "contraction", "size": 20}, {"id": "ph3", "type": "text", "x": 439, "y": 177.9, "label": "trough", "tone": "red", "size": 20}, {"id": "ph4", "type": "text", "x": 519, "y": 169.9, "label": "recovery", "size": 20}], "note": "One rise in government spending produced **expansion → peak → contraction → trough → recovery**. Income swung between a peak of 225 and a trough of 218.75 while closing in on the new equilibrium of 220."}]}
```
:::

The blue line joins each period's income, and the red dots and red segments are the newest periods. The top row shows that period's C, I, G and income. The blue horizontal line is the new equilibrium, 220; the gray one is the first equilibrium, 200.

Let's run the same rules in code.

```python
MPC, ACCEL = 0.5, 1.0          # consumption = 0.5 x last period's income, investment = 1.0 x rise in consumption
G = 110                         # government spending: raised once, 100 -> 110
Y_prev, C_prev = 200.0, 100.0   # the first equilibrium (G = 100)
for t in range(1, 11):
    C = MPC * Y_prev
    I = ACCEL * (C - C_prev)
    Y = C + I + G
    phase = "expansion" if Y > Y_prev else ("contraction" if Y < Y_prev else "flat")
    print(f"t{t}: consumption {C:.3f} investment {I:+.3f} -> income {Y:.3f} ({phase})")
    Y_prev, C_prev = Y, C
```

Output

```text
t1: consumption 100.000 investment +0.000 -> income 210.000 (expansion)
t2: consumption 105.000 investment +5.000 -> income 220.000 (expansion)
t3: consumption 110.000 investment +5.000 -> income 225.000 (expansion)
t4: consumption 112.500 investment +2.500 -> income 225.000 (flat)
t5: consumption 112.500 investment +0.000 -> income 222.500 (contraction)
t6: consumption 111.250 investment -1.250 -> income 220.000 (contraction)
t7: consumption 110.000 investment -1.250 -> income 218.750 (contraction)
t8: consumption 109.375 investment -0.625 -> income 218.750 (flat)
t9: consumption 109.375 investment +0.000 -> income 219.375 (expansion)
t10: consumption 109.688 investment +0.312 -> income 220.000 (expansion)
```

The swings keep shrinking as income closes in on the new equilibrium of 220 (= 110 ÷ (1 − 0.5)). One rise in government spending produced a small cycle with a peak of 225 and a trough of 218.75.

## Why it works

1. **The multiplier**: spending is someone else's income, and part of that income is spent again. So one shock spreads over several periods.
2. **The accelerator**: investment follows the increase in demand. So investment falls when demand merely **grows more slowly**, even without falling. That's how a peak arrives with no bad event from outside.
3. **Overshooting**: in the expansion, investment pushes income above equilibrium; in the contraction, negative investment drags it below. It's an oscillation that keeps overshooting the target and coming back.
4. **Settling down**: with these coefficients (consumption 0.5, accelerator 1.0) each overshoot is smaller, so income approaches equilibrium. A bigger accelerator can keep the swings from shrinking, or even make them grow (we check this below).

::: why
A peak comes not because things got worse but because they got better more slowly. Investment reacts to the change in consumption, not its level.
:::

## What this assumes

::: assume
The toy model assumes consumption is half of last period's income and investment equals the rise in consumption, and it leaves out interest rates, prices, inventories and credit. It doesn't claim that two rules explain real cycles. It shows that peaks and troughs can appear without a stream of outside shocks.
:::

**Does real data agree? Cycles exist, but they aren't regular.**

- **The US**: in the NBER chronology (checked 2026-12-21), the three most recent US recessions ran March–November 2001 (8 months), December 2007–June 2009 (18 months) and February–April 2020 (2 months). The expansion before the February 2020 peak lasted 128 months. The 1945–2020 averages are 10.3 months of contraction and 64.2 months of expansion. With lengths this uneven, you can't say "one comes every so many years". The latest peak and trough in the NBER chronology are still February and April 2020.
- **Korea**: in March 2023, Korea's national statistics agency (then called Statistics Korea, since reorganized) set the 11th cycle as a trough in March 2013 → a peak in September 2017 (provisional) → a trough in May 2020 (provisional); the 12th cycle began in May 2020. It has not yet set the 12th cycle's peak, saying the judgment needs a longer data series, and noted that past turning points took 19 to 55 months to confirm. Peaks and troughs are verdicts reached years afterwards.
- So don't expect real cycles to settle smoothly after a single shock as the toy model does. New shocks keep arriving in real economies.

**Other explanations**

- **Real business cycle theory**: Kydland and Prescott (1982) saw cycles as people's rational responses to shocks to technology and productivity. From this view, a cycle isn't necessarily a failure that needs fixing.
- **Demand shocks and sticky prices (New Keynesian)**: prices and wages adjust slowly, so demand shocks shake output and jobs. On this view interest rates and fiscal policy can soften cycles.
- **Credit cycles**: debt growing and shrinking amplifies cycles (see the debt cycle page).
- Modern macroeconomics mostly uses models with several shocks and propagation channels together, and doesn't expect any single one to explain every cycle.

## Where it breaks

- **"Two quarters of negative growth = recession" is only a rule of thumb.** The NBER doesn't use it. A downturn as short as two months, like 2020's, counts if it's deep and broad; and two quarters of falling GDP may not count if jobs and incomes hold up.
- **The verdict comes late.** Peaks are announced months or years afterwards. To judge the current phase you have to lean on leading and coincident indicators.
- **Trend versus cycle**: at the time, it's hard to tell whether slower growth is a temporary contraction or a lower trend, such as from a shrinking population. Get the trend wrong and the cycle call is wrong too.
- **The model is sensitive to its coefficients.** Change only the accelerator and run 24 periods, and the result changes completely.

```python
def path(accel, periods=24, mpc=0.5, g=110):
    y_prev, c_prev, out = 200.0, 100.0, []
    for t in range(1, periods + 1):
        c = mpc * y_prev
        i = accel * (c - c_prev)
        y = c + i + g
        out.append(y)
        y_prev, c_prev = y, c
    return out

for accel in (1.0, 2.0, 3.0):
    ys = path(accel)
    early = max(abs(y - 220) for y in ys[:8])     # furthest from the new equilibrium in t1-t8
    late = max(abs(y - 220) for y in ys[16:])     # furthest in t17-t24
    print(f"accelerator {accel}: first 8 max {early:.2f}, last 8 max {late:.2f}")
```

Output

```text
accelerator 1.0: first 8 max 10.00, last 8 max 0.04
accelerator 2.0: first 8 max 21.25, last 8 max 21.31
accelerator 3.0: first 8 max 91.25, last 8 max 3015.82
```

At 1.0 the swings almost vanish; at 2.0 they keep the same size forever; at 3.0 they grow without end. When the consumption share 0.5 times the accelerator is below 1 the swings die out, at exactly 1 they persist, and above 1 they grow. That the toy model's conclusion hangs on one coefficient is a real limitation.

## Compared with

:::: compare
::: col
**The US NBER approach**

A committee weighs many monthly indicators together, looking at depth, diffusion and duration, and announces the month of each peak and trough.
:::
::: col
**Korea's statistics agency approach**

Reference dates are set from several indicators, such as the cyclical component of the coincident composite index. They're set provisionally first and confirmed once more data arrive, and cycles are numbered (the 11th, the 12th).
:::
::::

In programming or engineering terms, the accelerator is a control rule that reacts to the change in a value rather than the value itself. Controllers that react strongly to change tend to overshoot the target and swing back. The peak of 225 and trough of 218.75 on this page are exactly that overshoot.

## Check yourself

::: check
From t3 to t4 consumption rose from 110 to 112.5. Why didn't income rise too?

Investment follows the increase in consumption, and that increase shrank from 5 to 2.5, so investment fell from 5 to 2.5. The rise in consumption (+2.5) and the fall in investment (−2.5) cancelled out, so income stayed at 225.
:::

::: check
In this model the peak came with no bad event. What does that teach about reading the real economy?

Growth merely slowing can cut investment and start a contraction. So even while indicators are still positive, you need to watch whether their growth is slowing.
:::

::: check
Recalculate without looking: if government spending had risen to 120 instead of 110, what would the new equilibrium income be, and what is income at t1?

The new equilibrium is 120 ÷ (1 − 0.5) = 240. At t1, consumption is 100, investment 0 and government 120, so income is 220.
:::

::: check
Explain how "two quarters of negative growth means recession" differs from the NBER's standard.

The NBER looks not at GDP alone but at the depth, diffusion and duration of many indicators, such as employment, income and sales. So it can call a two-month decline like 2020's a recession, and might not call two quarters of falling GDP one.
:::
