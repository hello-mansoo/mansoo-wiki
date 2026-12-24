---
{
  "title": "Special relativity: postulates · time dilation · length contraction",
  "summary": "Start from light having the same speed for everyone, and moving clocks run slow and moving rods get shorter."
}
---
## Why bother?

Walk forward at 10 km/h inside a train doing 100 km/h, and from the ground you move at 110 km/h. So if you shine a light forward from that train, does the light go at "the speed of light + 100 km/h"?

Experiments in the late 19th century showed that light alone refuses this addition. However you moved while measuring it, light had the same speed. That fact can't live together with "time flows the same for everyone". Einstein changed time and distance instead. The result is not science fiction: it explains particles from the upper atmosphere reaching the ground, and GPS clocks are corrected for it.

## Names first

- **Inertial reference frame**: the viewpoint of an observer who is not accelerating.
- **The two postulates**: ① the laws of physics are the same in every inertial frame (the principle of relativity); ② the speed of light in a vacuum is the same in every inertial frame. Its symbol is c, and it is 299,792,458 m/s (exact by definition).
- **Proper time**: the time between two ticks measured by an observer moving with the clock. Its symbol is Δτ (delta tau).
- **Lorentz factor**: γ (gamma) = 1 / √(1 − v²/c²), where v is the relative speed of the two observers. When v is much smaller than c, it is almost exactly 1.
- **Time dilation**: an observer at rest measures a moving clock's interval as Δt = γ·Δτ, longer. In other words, a moving clock runs slow.
- **Length contraction**: a moving rod measures 1/γ of its length at rest, and only along the direction of motion.

We'll use a **light clock**: light bounces between two mirrors, and each round trip is one "tick". The speed of light is the clock's gearwork.

## Step by step

We start with a light clock on a rocket. Timed inside the rocket, one tick is 4 ns (nanoseconds, billionths of a second). So the mirrors must be as far apart as light travels in 2 ns, about 0.60 m. The rocket moves at 0.6 times the speed of light (0.6c) relative to the ground. We look at the same clock from inside the rocket, then from the ground.

::: sketch
```json
{"caption": "A light clock on a rocket at 0.6c: one tick timed inside and from the ground, then γ by speed and the muon", "kind": "frames", "width": 880, "height": 470, "frames": [{"title": "Inside the rocket", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "The light clock, seen inside the rocket", "size": 22}, {"id": "m0t", "type": "line", "x": 192, "y": 100, "x2": 248, "y2": 100}, {"id": "m0b", "type": "line", "x": 192, "y": 219.9, "x2": 248, "y2": 219.9}, {"id": "up", "type": "arrow", "x": 208, "y": 219.9, "x2": 208, "y2": 102, "tone": "red"}, {"id": "dn", "type": "arrow", "x": 232, "y": 100, "x2": 232, "y2": 217.9, "tone": "red"}, {"id": "gap", "type": "text", "x": 105.1, "y": 160, "label": "0.60 m", "tone": "gray", "size": 20}, {"id": "p0", "type": "text", "x": 40, "y": 300, "label": "round trip 2 × 0.60 = 1.20 m", "size": 22}, {"id": "p1", "type": "text", "x": 40, "y": 340, "label": "1.20 m ÷ c = 4 ns", "size": 22}, {"id": "p2", "type": "text", "x": 40, "y": 380, "label": "one tick = 4 ns", "tone": "red", "size": 22}], "note": "Inside the rocket the light runs straight up and down the 0.60 m between the mirrors. A 1.20 m round trip at the speed of light takes **4 ns**: one tick.", "guess": {"ask": "Seen from the ground, the light's path is…", "choices": ["the same straight path", "a longer slanted path", "a shorter path"], "answer": ["a longer slanted path"]}}, {"title": "Ground: half a tick", "remove": ["up", "dn"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Seen from the ground · rocket at 0.6c", "size": 22}, {"id": "m0t", "type": "line", "x": 42, "y": 100, "x2": 98, "y2": 100, "tone": "gray"}, {"id": "m0b", "type": "line", "x": 42, "y": 219.9, "x2": 98, "y2": 219.9, "tone": "gray"}, {"id": "m1t", "type": "line", "x": 131.9, "y": 100, "x2": 187.9, "y2": 100}, {"id": "m1b", "type": "line", "x": 131.9, "y": 219.9, "x2": 187.9, "y2": 219.9}, {"id": "L0", "type": "arrow", "x": 70, "y": 219.9, "x2": 159.9, "y2": 100, "tone": "red"}, {"id": "dim", "type": "line", "x": 70, "y": 245.9, "x2": 159.9, "y2": 245.9, "tone": "gray"}, {"id": "dimL", "type": "text", "x": 171.9, "y": 245.9, "label": "0.45 m", "tone": "gray", "size": 20}, {"id": "slL", "type": "text", "x": 26.1, "y": 148, "label": "0.75 m", "tone": "red", "size": 20}, {"id": "gap", "type": "text", "x": 201.9, "y": 160, "label": "0.60 m", "tone": "gray", "size": 20}, {"id": "p0", "type": "text", "x": 40, "y": 300, "label": "sideways 0.6c × 2.5 ns ≈ 0.45 m", "size": 22}, {"id": "p1", "type": "text", "x": 40, "y": 340, "label": "up 0.60 m", "size": 22}, {"id": "p2", "type": "text", "x": 40, "y": 380, "label": "slanted √(0.45² + 0.60²) = 0.75 m = c × 2.5 ns", "tone": "red", "size": 22}], "note": "From the ground, the rocket moves **0.45 m** sideways in the 2.5 ns the light takes to reach the top mirror. So the light runs a ==slanted path== 0.75 m long, still at speed c.", "guess": {"ask": "One tick timed from the ground?", "choices": ["4 ns", "5 ns", "6.25 ns"], "answer": ["5 ns"]}}, {"title": "Ground: one tick", "remove": ["dim", "dimL", "slL", "gap"], "add": [{"id": "m1t", "type": "line", "x": 131.9, "y": 100, "x2": 187.9, "y2": 100, "tone": "gray"}, {"id": "m1b", "type": "line", "x": 131.9, "y": 219.9, "x2": 187.9, "y2": 219.9, "tone": "gray"}, {"id": "m2t", "type": "line", "x": 221.9, "y": 100, "x2": 277.9, "y2": 100}, {"id": "m2b", "type": "line", "x": 221.9, "y": 219.9, "x2": 277.9, "y2": 219.9}, {"id": "L1", "type": "arrow", "x": 159.9, "y": 100, "x2": 249.9, "y2": 219.9, "tone": "red"}, {"id": "p0", "type": "text", "x": 40, "y": 300, "label": "light path 0.75 + 0.75 = 1.50 m", "size": 22}, {"id": "p1", "type": "text", "x": 40, "y": 340, "label": "1.50 m ÷ c = 5 ns", "size": 22}, {"id": "p2", "type": "text", "x": 40, "y": 380, "label": "one tick = 5 ns (4 ns inside the rocket)", "tone": "red", "size": 22}, {"id": "p3", "type": "text", "x": 40, "y": 420, "label": "γ = 5 ÷ 4 = 1.25", "size": 22}], "note": "The way down is 0.75 m too, so the light covers 1.50 m and one tick takes **5 ns**, longer than the 4 ns timed inside. 5 ÷ 4 = ==1.25== is the Lorentz factor.", "guess": {"ask": "20 ns on the ground clock. The rocket clock?", "choices": ["16 ns", "20 ns", "25 ns"], "answer": ["16 ns"]}}, {"title": "Ground: 20 ns", "remove": ["p3"], "add": [{"id": "m2t", "type": "line", "x": 221.9, "y": 100, "x2": 277.9, "y2": 100, "tone": "gray"}, {"id": "m2b", "type": "line", "x": 221.9, "y": 219.9, "x2": 277.9, "y2": 219.9, "tone": "gray"}, {"id": "m3t", "type": "line", "x": 311.8, "y": 100, "x2": 367.8, "y2": 100, "tone": "gray"}, {"id": "m3b", "type": "line", "x": 311.8, "y": 219.9, "x2": 367.8, "y2": 219.9, "tone": "gray"}, {"id": "m4t", "type": "line", "x": 401.8, "y": 100, "x2": 457.8, "y2": 100, "tone": "gray"}, {"id": "m4b", "type": "line", "x": 401.8, "y": 219.9, "x2": 457.8, "y2": 219.9, "tone": "gray"}, {"id": "m5t", "type": "line", "x": 491.7, "y": 100, "x2": 547.7, "y2": 100, "tone": "gray"}, {"id": "m5b", "type": "line", "x": 491.7, "y": 219.9, "x2": 547.7, "y2": 219.9, "tone": "gray"}, {"id": "m6t", "type": "line", "x": 581.6, "y": 100, "x2": 637.6, "y2": 100, "tone": "gray"}, {"id": "m6b", "type": "line", "x": 581.6, "y": 219.9, "x2": 637.6, "y2": 219.9, "tone": "gray"}, {"id": "m7t", "type": "line", "x": 671.6, "y": 100, "x2": 727.6, "y2": 100, "tone": "gray"}, {"id": "m7b", "type": "line", "x": 671.6, "y": 219.9, "x2": 727.6, "y2": 219.9, "tone": "gray"}, {"id": "m8t", "type": "line", "x": 761.5, "y": 100, "x2": 817.5, "y2": 100}, {"id": "m8b", "type": "line", "x": 761.5, "y": 219.9, "x2": 817.5, "y2": 219.9}, {"id": "L2", "type": "arrow", "x": 249.9, "y": 219.9, "x2": 339.8, "y2": 100, "tone": "red"}, {"id": "L3", "type": "arrow", "x": 339.8, "y": 100, "x2": 429.8, "y2": 219.9, "tone": "red"}, {"id": "L4", "type": "arrow", "x": 429.8, "y": 219.9, "x2": 519.7, "y2": 100, "tone": "red"}, {"id": "L5", "type": "arrow", "x": 519.7, "y": 100, "x2": 609.6, "y2": 219.9, "tone": "red"}, {"id": "L6", "type": "arrow", "x": 609.6, "y": 219.9, "x2": 699.6, "y2": 100, "tone": "red"}, {"id": "L7", "type": "arrow", "x": 699.6, "y": 100, "x2": 789.5, "y2": 219.9, "tone": "red"}, {"id": "gt0", "type": "text", "x": 64.5, "y": 247.9, "label": "0", "tone": "gray", "size": 19}, {"id": "rt0", "type": "text", "x": 64.5, "y": 76, "label": "0", "tone": "red", "size": 19}, {"id": "gt1", "type": "text", "x": 244.4, "y": 247.9, "label": "5", "tone": "gray", "size": 19}, {"id": "rt1", "type": "text", "x": 244.4, "y": 76, "label": "4", "tone": "red", "size": 19}, {"id": "gt2", "type": "text", "x": 418.7, "y": 247.9, "label": "10", "tone": "gray", "size": 19}, {"id": "rt2", "type": "text", "x": 424.2, "y": 76, "label": "8", "tone": "red", "size": 19}, {"id": "gt3", "type": "text", "x": 598.6, "y": 247.9, "label": "15", "tone": "gray", "size": 19}, {"id": "rt3", "type": "text", "x": 598.6, "y": 76, "label": "12", "tone": "red", "size": 19}, {"id": "gt4", "type": "text", "x": 778.5, "y": 247.9, "label": "20 ns", "tone": "gray", "size": 19}, {"id": "rt4", "type": "text", "x": 778.5, "y": 76, "label": "16 ns", "tone": "red", "size": 19}, {"id": "p0", "type": "text", "x": 40, "y": 300, "label": "ground clock 20 ns", "size": 22}, {"id": "p1", "type": "text", "x": 40, "y": 340, "label": "rocket clock 16 ns (4 ticks)", "tone": "red", "size": 22}, {"id": "p2", "type": "text", "x": 40, "y": 380, "label": "20 ÷ 1.25 = 16 ns", "size": 22}], "note": "During 20 ns on the ground clock, the rocket clock ticks 4 times: only **16 ns**. Red numbers are the rocket clock, gray ones the ground clock.", "guess": {"ask": "Roughly what is γ at 0.99c?", "choices": ["1.01", "2.29", "7.09"], "answer": ["7.09"]}}, {"title": "γ and speed", "remove": ["m0t", "m0b", "m1t", "m1b", "m2t", "m2b", "m3t", "m3b", "m4t", "m4b", "m5t", "m5b", "m6t", "m6b", "m7t", "m7b", "m8t", "m8b", "L0", "L1", "L2", "L3", "L4", "L5", "L6", "L7", "gt0", "rt0", "gt1", "rt1", "gt2", "rt2", "gt3", "rt3", "gt4", "rt4", "p0", "p1", "p2"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Lorentz factor γ by speed", "size": 22}, {"id": "bl0", "type": "text", "x": 40, "y": 90, "label": "0.10c", "size": 20}, {"id": "bb0", "type": "box", "x": 130, "y": 77, "w": 85.4, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 227.4, "y": 90, "label": "1.005", "tone": "blue", "size": 20}, {"id": "bl1", "type": "text", "x": 40, "y": 148, "label": "0.50c", "size": 20}, {"id": "bb1", "type": "box", "x": 130, "y": 135, "w": 98.1, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 240.1, "y": 148, "label": "1.155", "tone": "blue", "size": 20}, {"id": "bl2", "type": "text", "x": 40, "y": 206, "label": "0.60c", "size": 20}, {"id": "bb2", "type": "box", "x": 130, "y": 193, "w": 106.2, "h": 26, "tone": "red", "fill": "hachure"}, {"id": "bv2", "type": "text", "x": 248.2, "y": 206, "label": "1.250", "tone": "red", "size": 20}, {"id": "bl3", "type": "text", "x": 40, "y": 264, "label": "0.90c", "size": 20}, {"id": "bb3", "type": "box", "x": 130, "y": 251, "w": 195, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "bv3", "type": "text", "x": 337, "y": 264, "label": "2.294", "tone": "blue", "size": 20}, {"id": "bl4", "type": "text", "x": 40, "y": 322, "label": "0.95c", "size": 20}, {"id": "bb4", "type": "box", "x": 130, "y": 309, "w": 272.2, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "bv4", "type": "text", "x": 414.2, "y": 322, "label": "3.203", "tone": "blue", "size": 20}, {"id": "bl5", "type": "text", "x": 40, "y": 380, "label": "0.99c", "size": 20}, {"id": "bb5", "type": "box", "x": 130, "y": 367, "w": 602.5, "h": 26, "tone": "blue", "fill": "hachure"}, {"id": "bv5", "type": "text", "x": 744.5, "y": 380, "label": "7.089", "tone": "blue", "size": 20}, {"id": "one", "type": "line", "x": 215, "y": 64, "x2": 215, "y2": 410, "tone": "gray"}, {"id": "oneL", "type": "text", "x": 223, "y": 432, "label": "γ = 1 (Newton)", "tone": "gray", "size": 19}], "note": "The Lorentz factor by speed. At 0.1c it is 1.005, almost 1; at 0.6c, 1.25; at 0.99c it reaches ==7.089==. The gray vertical line is Newton's γ = 1.", "guess": {"ask": "How far does the 0.950c muon really go?", "choices": ["627 m", "about 2 km", "about 7 km"], "answer": ["about 2 km"]}}, {"title": "The muon", "remove": ["bl0", "bb0", "bv0", "bl1", "bb1", "bv1", "bl2", "bb2", "bv2", "bl3", "bb3", "bv3", "bl4", "bb4", "bv4", "bl5", "bb5", "bv5", "one", "oneL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "A muon at 0.950c", "size": 22}, {"id": "m0", "type": "text", "x": 40, "y": 90, "label": "lifetime on its own clock 2.20 μs", "size": 22}, {"id": "m1", "type": "text", "x": 40, "y": 130, "label": "lifetime measured on Earth 2.20 × 3.203 = 7.05 μs", "tone": "red", "size": 22}, {"id": "dn", "type": "text", "x": 40, "y": 220, "label": "ignoring dilation: 627 m", "tone": "gray", "size": 20}, {"id": "dnB", "type": "box", "x": 40, "y": 244, "w": 188, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "dr", "type": "text", "x": 40, "y": 310, "label": "actual: 2,007 m", "tone": "red", "size": 20}, {"id": "drB", "type": "box", "x": 40, "y": 334, "w": 602, "h": 26, "tone": "red", "fill": "hachure"}], "note": "The muon lives 2.20 μs on its own clock, but at 0.950c it lives **7.05 μs** as measured on Earth. So it travels about ==2,007 m==, not 627 m, and reaches detectors on the ground."}]}
```
:::

The two horizontal lines are the mirrors and the arrows are the light. In the ground view, gray mirrors show where the rocket was a moment ago.

While 20 ns pass on the ground clock, the rocket clock ticks 4 times: only 16 ns. To the people on the rocket everything (heartbeats, wristwatches) is normal, because everything has slowed by the same ratio.

This effect is really observed. As in the OpenStax §5.3 example, take a muon (a short-lived subatomic particle) made high in the atmosphere that lives 2.20 μs (microseconds, millionths of a second) on its own clock before decaying, moving at 0.950c.

```python
import math

c = 299_792_458.0                       # speed of light (m/s), exact by definition
for beta in (0.1, 0.5, 0.6, 0.9, 0.95, 0.99):
    gamma = 1 / math.sqrt(1 - beta ** 2)  # Lorentz factor
    print(f"v = {beta:.2f}c  →  γ = {gamma:.3f}")

tau = 2.20e-6                           # muon lifetime on its own clock (s)
v = 0.950 * c
gamma = 1 / math.sqrt(1 - 0.950 ** 2)
print(f"lifetime measured on Earth: {gamma * tau * 1e6:.2f} μs")
print(f"distance ignoring dilation: {v * tau:.0f} m, actual distance: {v * gamma * tau:.0f} m")
```

Output

```text
v = 0.10c  →  γ = 1.005
v = 0.50c  →  γ = 1.155
v = 0.60c  →  γ = 1.250
v = 0.90c  →  γ = 2.294
v = 0.95c  →  γ = 3.203
v = 0.99c  →  γ = 7.089
lifetime measured on Earth: 7.05 μs
distance ignoring dilation: 627 m, actual distance: 2007 m
```

By Newton's rules the muon could go only 627 m, yet it goes about 2 km. That so many muons made high in the atmosphere reach detectors on the ground is evidence of time dilation. From the muon's side, the same event is explained as "the atmosphere is 1/γ as thick" (length contraction). The two explanations are the same event seen from different frames.

## Why it works

1. Inside the rocket, the light goes straight up and down between the mirrors. Call the gap L: the distance is 2L and the time Δτ = 2L/c.
2. From the ground, the rocket moves sideways meanwhile, so the light takes a slanted path (the hypotenuse of a triangle). That path is longer.
3. But by the second postulate the light's speed is c from the ground too. A longer path at the same speed must take more time.
4. Pythagoras gives (c·Δt/2)² = L² + (v·Δt/2)², which rearranges to Δt = Δτ / √(1 − v²/c²) = γ·Δτ.
5. At everyday speeds the Lorentz factor is almost exactly 1. Even at 0.1c (about 30,000 km per second) it is only 0.5% above 1. That's why Newton's mechanics works so well day to day.

## Where it breaks

- **"Who is slow" is mutual**: from the rocket, the ground clock is the slow one. The symmetry breaks only when one side accelerates (turns around). That is the twin paradox.
- **Nothing with mass reaches c**: as the speed approaches c, the Lorentz factor grows without limit, so accelerating a massive object to c would take infinite energy.
- **Gravity is not included**: time near gravity is the business of general relativity. GPS satellite clocks must be corrected for both the speed effect (special relativity) and the gravity effect (general relativity) for positions to come out right (Ashby, 2003).
- **What you see is not what you measure**: length contraction is a measurement with the light's travel time to your eye taken out. A photograph can look different.

## Compared with

Newton's velocity addition (the Galilean transformation) is like assuming "every computer reads one shared clock". In a distributed system where each computer has its own clock that assumption breaks, and "at the same time" can differ from computer to computer, so events are ordered with extra rules such as logical clocks. In relativity too, whether two distant events are simultaneous depends on the frame (OpenStax Vol. 3 §5.2).

## Check yourself

::: check
The rocket travels at 0.6c. While the clock inside it runs 1 hour, how much time passes on the ground?

The Lorentz factor is 1.25, so 1.25 hours, that is 75 minutes, pass on the ground.
:::

::: check
Using only the light-clock picture, explain "moving clocks run slow" in three sentences.

Seen from the ground, the light in a moving light clock follows a longer, slanted path. Light has the same speed for everyone, so the longer path takes more time. So the tick interval timed from the ground is longer than the one timed inside the rocket.
:::

::: check
Recompute it without looking: at 0.6c, with mirrors 0.60 m apart, how far does the rocket move sideways in half a tick, and how long is the light's slanted path?

Half a tick is 2.5 ns on the ground. Sideways: 0.6c × 2.5 ns ≈ 0.45 m. The light covers c × 2.5 ns ≈ 0.75 m. 0.45 : 0.60 : 0.75 is a 3 : 4 : 5 right triangle.
:::
