---
{
  "title": "Uniform circular motion and centripetal force",
  "summary": "Going round at a steady speed still changes direction, so it needs an inward acceleration v²/r and a matching force."
}
---
## Why bother?

When a car takes a bend at a steady speed, the speedometer doesn't move. Yet your body leans sideways, and on a wet road the car may slide outward. If the speed is the same, why is any force needed?

Because velocity is a vector with a **direction** as well as a size, and changing only the direction is still an acceleration. You need circular motion to work out speed limits on bends, fairground rides and satellite orbits.

## Names first

- **Uniform circular motion**: going round a circle at a constant speed. The speed stays the same, but the velocity (direction included) keeps changing.
- **Centripetal acceleration**: acceleration pointing at the centre of the circle. With speed v and radius r its size is v² ÷ r.
- **Centripetal force**: the net force needed to produce that acceleration. With mass m it is m·v² ÷ r. Real forces such as friction, gravity or the tension in a string do this job.
- **Period**: the time for one lap, written T. It equals circumference ÷ speed = 2πr ÷ v.

Think of your hand swinging a ball on a string. Your hand never pushes the ball forward; it only keeps pulling it inward. And still the ball goes round and round.

## Step by step

A 1,000 kg car drives counter-clockwise round a flat circular road of radius 50 m at 20 m/s. One lap takes 2π × 50 ÷ 20 ≈ 15.71 s. The value we track is the velocity vector.

The rule: over a short slice, measure the average acceleration as "change in velocity ÷ time taken". Then make the slice shorter and shorter.

::: sketch
```json
{"caption": "A 1,000 kg car on a 50 m-radius turn at 20 m/s: velocity change, centripetal acceleration, friction needed", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "Start", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 0 s", "tone": "red", "size": 22}, {"id": "c0", "type": "line", "x": 360, "y": 235, "x2": 358.7, "y2": 215.4, "tone": "gray"}, {"id": "c1", "type": "line", "x": 358.7, "y": 215.4, "x2": 354.9, "y2": 196.2, "tone": "gray"}, {"id": "c2", "type": "line", "x": 354.9, "y": 196.2, "x2": 348.6, "y2": 177.6, "tone": "gray"}, {"id": "c3", "type": "line", "x": 348.6, "y": 177.6, "x2": 339.9, "y2": 160, "tone": "gray"}, {"id": "c4", "type": "line", "x": 339.9, "y": 160, "x2": 329, "y2": 143.7, "tone": "gray"}, {"id": "c5", "type": "line", "x": 329, "y": 143.7, "x2": 316.1, "y2": 128.9, "tone": "gray"}, {"id": "c6", "type": "line", "x": 316.1, "y": 128.9, "x2": 301.3, "y2": 116, "tone": "gray"}, {"id": "c7", "type": "line", "x": 301.3, "y": 116, "x2": 285, "y2": 105.1, "tone": "gray"}, {"id": "c8", "type": "line", "x": 285, "y": 105.1, "x2": 267.4, "y2": 96.4, "tone": "gray"}, {"id": "c9", "type": "line", "x": 267.4, "y": 96.4, "x2": 248.8, "y2": 90.1, "tone": "gray"}, {"id": "c10", "type": "line", "x": 248.8, "y": 90.1, "x2": 229.6, "y2": 86.3, "tone": "gray"}, {"id": "c11", "type": "line", "x": 229.6, "y": 86.3, "x2": 210, "y2": 85, "tone": "gray"}, {"id": "c12", "type": "line", "x": 210, "y": 85, "x2": 190.4, "y2": 86.3, "tone": "gray"}, {"id": "c13", "type": "line", "x": 190.4, "y": 86.3, "x2": 171.2, "y2": 90.1, "tone": "gray"}, {"id": "c14", "type": "line", "x": 171.2, "y": 90.1, "x2": 152.6, "y2": 96.4, "tone": "gray"}, {"id": "c15", "type": "line", "x": 152.6, "y": 96.4, "x2": 135, "y2": 105.1, "tone": "gray"}, {"id": "c16", "type": "line", "x": 135, "y": 105.1, "x2": 118.7, "y2": 116, "tone": "gray"}, {"id": "c17", "type": "line", "x": 118.7, "y": 116, "x2": 103.9, "y2": 128.9, "tone": "gray"}, {"id": "c18", "type": "line", "x": 103.9, "y": 128.9, "x2": 91, "y2": 143.7, "tone": "gray"}, {"id": "c19", "type": "line", "x": 91, "y": 143.7, "x2": 80.1, "y2": 160, "tone": "gray"}, {"id": "c20", "type": "line", "x": 80.1, "y": 160, "x2": 71.4, "y2": 177.6, "tone": "gray"}, {"id": "c21", "type": "line", "x": 71.4, "y": 177.6, "x2": 65.1, "y2": 196.2, "tone": "gray"}, {"id": "c22", "type": "line", "x": 65.1, "y": 196.2, "x2": 61.3, "y2": 215.4, "tone": "gray"}, {"id": "c23", "type": "line", "x": 61.3, "y": 215.4, "x2": 60, "y2": 235, "tone": "gray"}, {"id": "c24", "type": "line", "x": 60, "y": 235, "x2": 61.3, "y2": 254.6, "tone": "gray"}, {"id": "c25", "type": "line", "x": 61.3, "y": 254.6, "x2": 65.1, "y2": 273.8, "tone": "gray"}, {"id": "c26", "type": "line", "x": 65.1, "y": 273.8, "x2": 71.4, "y2": 292.4, "tone": "gray"}, {"id": "c27", "type": "line", "x": 71.4, "y": 292.4, "x2": 80.1, "y2": 310, "tone": "gray"}, {"id": "c28", "type": "line", "x": 80.1, "y": 310, "x2": 91, "y2": 326.3, "tone": "gray"}, {"id": "c29", "type": "line", "x": 91, "y": 326.3, "x2": 103.9, "y2": 341.1, "tone": "gray"}, {"id": "c30", "type": "line", "x": 103.9, "y": 341.1, "x2": 118.7, "y2": 354, "tone": "gray"}, {"id": "c31", "type": "line", "x": 118.7, "y": 354, "x2": 135, "y2": 364.9, "tone": "gray"}, {"id": "c32", "type": "line", "x": 135, "y": 364.9, "x2": 152.6, "y2": 373.6, "tone": "gray"}, {"id": "c33", "type": "line", "x": 152.6, "y": 373.6, "x2": 171.2, "y2": 379.9, "tone": "gray"}, {"id": "c34", "type": "line", "x": 171.2, "y": 379.9, "x2": 190.4, "y2": 383.7, "tone": "gray"}, {"id": "c35", "type": "line", "x": 190.4, "y": 383.7, "x2": 210, "y2": 385, "tone": "gray"}, {"id": "c36", "type": "line", "x": 210, "y": 385, "x2": 229.6, "y2": 383.7, "tone": "gray"}, {"id": "c37", "type": "line", "x": 229.6, "y": 383.7, "x2": 248.8, "y2": 379.9, "tone": "gray"}, {"id": "c38", "type": "line", "x": 248.8, "y": 379.9, "x2": 267.4, "y2": 373.6, "tone": "gray"}, {"id": "c39", "type": "line", "x": 267.4, "y": 373.6, "x2": 285, "y2": 364.9, "tone": "gray"}, {"id": "c40", "type": "line", "x": 285, "y": 364.9, "x2": 301.3, "y2": 354, "tone": "gray"}, {"id": "c41", "type": "line", "x": 301.3, "y": 354, "x2": 316.1, "y2": 341.1, "tone": "gray"}, {"id": "c42", "type": "line", "x": 316.1, "y": 341.1, "x2": 329, "y2": 326.3, "tone": "gray"}, {"id": "c43", "type": "line", "x": 329, "y": 326.3, "x2": 339.9, "y2": 310, "tone": "gray"}, {"id": "c44", "type": "line", "x": 339.9, "y": 310, "x2": 348.6, "y2": 292.4, "tone": "gray"}, {"id": "c45", "type": "line", "x": 348.6, "y": 292.4, "x2": 354.9, "y2": 273.8, "tone": "gray"}, {"id": "c46", "type": "line", "x": 354.9, "y": 273.8, "x2": 358.7, "y2": 254.6, "tone": "gray"}, {"id": "c47", "type": "line", "x": 358.7, "y": 254.6, "x2": 360, "y2": 235, "tone": "gray"}, {"id": "ctr", "type": "circle", "x": 210, "y": 235, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "rl", "type": "text", "x": 220, "y": 255, "label": "r = 50 m", "tone": "gray", "size": 18}, {"id": "car", "type": "circle", "x": 360, "y": 235, "r": 9, "tone": "red", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 360, "y": 235, "x2": 360, "y2": 155, "tone": "red"}, {"id": "vL", "type": "text", "x": 272.6, "y": 195, "label": "20 m/s", "tone": "red", "size": 19}, {"id": "h", "type": "text", "x": 430, "y": 80, "label": "Given", "tone": "gray", "size": 18}, {"id": "t1", "type": "text", "x": 430, "y": 120, "label": "mass 1,000 kg", "size": 19}, {"id": "t2", "type": "text", "x": 430, "y": 155, "label": "speed 20 m/s", "size": 19}, {"id": "t3", "type": "text", "x": 430, "y": 190, "label": "radius 50 m", "size": 19}, {"id": "t4", "type": "text", "x": 430, "y": 225, "label": "one lap 15.71 s", "size": 19}], "note": "The car is at the east end of the circle, heading north at 20 m/s. One lap takes 15.71 s. The speed never changes.", "guess": {"ask": "A quarter turn later, which way is the velocity?", "choices": ["north", "west", "south"], "answer": ["west"]}}, {"title": "90° slice", "remove": ["vL", "t4"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 3.93 s, a quarter turn", "tone": "red", "size": 22}, {"id": "car", "type": "circle", "x": 210, "y": 85, "r": 9, "tone": "red", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 210, "y": 85, "x2": 130, "y2": 85, "tone": "red"}, {"id": "ghost", "type": "circle", "x": 360, "y": 235, "r": 7, "tone": "gray"}, {"id": "gv", "type": "arrow", "x": 360, "y": 235, "x2": 360, "y2": 155, "tone": "gray"}, {"id": "h", "type": "text", "x": 430, "y": 80, "label": "Velocities tail to tail", "tone": "gray", "size": 18}, {"id": "v1", "type": "arrow", "x": 560, "y": 230, "x2": 560, "y2": 150, "tone": "gray"}, {"id": "v2", "type": "arrow", "x": 560, "y": 230, "x2": 480, "y2": 230, "tone": "red"}, {"id": "dv", "type": "arrow", "x": 560, "y": 150, "x2": 480, "y2": 230, "tone": "blue"}, {"id": "t1", "type": "text", "x": 430, "y": 266, "label": "gray: before, red: after", "tone": "gray", "size": 18}, {"id": "t1b", "type": "text", "x": 430, "y": 294, "label": "blue: the change Δv", "tone": "gray", "size": 18}, {"id": "t2", "type": "text", "x": 430, "y": 335, "label": "90°: Δv 28.28 m/s, Δt 3.927 s", "size": 19}, {"id": "t3", "type": "text", "x": 430, "y": 370, "label": "average 7.203 m/s²", "tone": "blue", "size": 19}], "note": "A quarter turn later it is at the north end, heading **west**. Put the two velocities tail to tail and they differ by 28.28 m/s. Divide by 3.927 s for an average acceleration of **7.20 m/s²**.", "guess": {"ask": "Shrink the slice to 30°. The average acceleration?", "choices": ["above 7.20", "the same", "below 7.20"], "answer": ["above 7.20"]}}, {"title": "30° slice", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "A 30° slice", "tone": "red", "size": 22}, {"id": "ghost", "type": "circle", "x": 285, "y": 105.1, "r": 7, "tone": "gray"}, {"id": "gv", "type": "arrow", "x": 285, "y": 105.1, "x2": 215.7, "y2": 65.1, "tone": "gray"}, {"id": "v1", "type": "arrow", "x": 560, "y": 230, "x2": 490.7, "y2": 190, "tone": "gray"}, {"id": "dv", "type": "arrow", "x": 490.7, "y": 190, "x2": 480, "y2": 230, "tone": "blue"}, {"id": "t2", "type": "text", "x": 430, "y": 335, "label": "30°: Δv 10.35 m/s, Δt 1.309 s", "size": 19}, {"id": "t3", "type": "text", "x": 430, "y": 370, "label": "average 7.909 m/s²", "tone": "blue", "size": 19}], "note": "Shrink the slice to 30°: Δv 10.35 m/s ÷ Δt 1.309 s = **7.909 m/s²**. The blue change arrow now points almost straight ==toward the centre (down)==.", "guess": {"ask": "Shrink it to 1°. The average acceleration?", "choices": ["heads to 0", "heads to 8", "grows forever"], "answer": ["heads to 8"]}}, {"title": "1° slice", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "A 1° slice", "tone": "red", "size": 22}, {"id": "ghost", "type": "circle", "x": 212.6, "y": 85, "r": 7, "tone": "gray"}, {"id": "gv", "type": "arrow", "x": 212.6, "y": 85, "x2": 132.6, "y2": 83.6, "tone": "gray"}, {"id": "f", "type": "arrow", "x": 210, "y": 85, "x2": 210, "y2": 165, "tone": "blue"}, {"id": "fL", "type": "text", "x": 222, "y": 125, "label": "8,000 N", "tone": "blue", "size": 19}, {"id": "v1", "type": "arrow", "x": 560, "y": 230, "x2": 480, "y2": 228.6, "tone": "gray"}, {"id": "dv", "type": "arrow", "x": 480, "y": 228.6, "x2": 480, "y2": 230, "tone": "blue"}, {"id": "t2", "type": "text", "x": 430, "y": 335, "label": "1°: Δv 0.35 m/s, Δt 0.044 s", "size": 19}, {"id": "t3", "type": "text", "x": 430, "y": 370, "label": "average 8.000 m/s²", "tone": "blue", "size": 19}, {"id": "t4", "type": "text", "x": 430, "y": 405, "label": "v²/r = 400 ÷ 50 = 8 m/s²", "tone": "blue", "size": 19}], "note": "Shrink it to 1°: **8.000 m/s²**, which is v²/r = ==8 m/s²==. To hold a 1,000 kg car on the circle you need 1,000 × 8 = **8,000 N** toward the centre.", "guess": {"ask": "Dry road (μ_s 1.0). Does it hold?", "choices": ["it holds", "it slides"], "answer": ["it holds"]}}, {"title": "Dry road", "remove": ["ghost", "gv", "v1", "v2", "dv", "t1", "t1b", "t2", "t3", "t4"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Dry road", "tone": "red", "size": 22}, {"id": "h", "type": "text", "x": 430, "y": 80, "label": "Inward force (N)", "tone": "gray", "size": 18}, {"id": "need", "type": "arrow", "x": 430, "y": 140, "x2": 630, "y2": 140, "tone": "blue"}, {"id": "needL", "type": "text", "x": 430, "y": 116, "label": "needed 8,000 N", "tone": "blue", "size": 19}, {"id": "have", "type": "arrow", "x": 430, "y": 220, "x2": 675, "y2": 220}, {"id": "haveL", "type": "text", "x": 430, "y": 196, "label": "dry road, max 9,800 N", "size": 19}, {"id": "res", "type": "text", "x": 430, "y": 280, "label": "it holds", "size": 22}], "note": "On a flat road that force comes from the tyres' static friction. On a dry road (μ_s ≈ 1.0) the most it can give is 1.0 × 1,000 × 9.8 = **9,800 N**, enough for 8,000 N.", "guess": {"ask": "Wet road (μ_s 0.5). Then?", "choices": ["it holds", "it slides"], "answer": ["it slides"]}}, {"title": "Wet road", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Wet road", "tone": "red", "size": 22}, {"id": "w0", "type": "line", "x": 210, "y": 85, "x2": 188.7, "y2": 85.9, "tone": "red"}, {"id": "w1", "type": "line", "x": 188.7, "y": 85.9, "x2": 167.5, "y2": 88.7, "tone": "red"}, {"id": "w2", "type": "line", "x": 167.5, "y": 88.7, "x2": 146.6, "y2": 93.3, "tone": "red"}, {"id": "w3", "type": "line", "x": 146.6, "y": 93.3, "x2": 126.2, "y2": 99.8, "tone": "red"}, {"id": "w4", "type": "line", "x": 126.2, "y": 99.8, "x2": 106.5, "y2": 107.9, "tone": "red"}, {"id": "w5", "type": "line", "x": 106.5, "y": 107.9, "x2": 87.6, "y2": 117.8, "tone": "red"}, {"id": "w6", "type": "line", "x": 87.6, "y": 117.8, "x2": 69.5, "y2": 129.3, "tone": "red"}, {"id": "w7", "type": "line", "x": 69.5, "y": 129.3, "x2": 52.6, "y2": 142.3, "tone": "red"}, {"id": "w8", "type": "line", "x": 52.6, "y": 142.3, "x2": 36.8, "y2": 156.7, "tone": "red"}, {"id": "have", "type": "arrow", "x": 430, "y": 220, "x2": 552.5, "y2": 220, "tone": "red"}, {"id": "haveL", "type": "text", "x": 430, "y": 196, "label": "wet road, max 4,900 N", "tone": "red", "size": 19}, {"id": "res", "type": "text", "x": 430, "y": 280, "label": "it slides", "tone": "red", "size": 22}, {"id": "res2", "type": "text", "x": 430, "y": 320, "label": "top safe speed 15.65 m/s", "size": 19}, {"id": "res3", "type": "text", "x": 430, "y": 352, "label": "= 56.3 km/h", "size": 19}], "note": "On a wet road (μ_s 0.5) the most is only **4,900 N**. Not enough, so the car ==is pushed outward== onto a curve wider than 81.6 m in radius (red line). This turn must be taken below 15.65 m/s."}]}
```
:::

On the left are the circular road (1 m is 3 px) and the car. The red arrow is the velocity; the blue arrow is the force needed toward the centre. On the right, the velocities at two moments are drawn tail to tail, and the blue arrow is their difference (Δv, "delta v").

The same calculation in code:

```python
import math

v, r = 20.0, 50.0                     # speed (m/s), radius (m)
for deg in (90, 30, 10, 1):
    th = math.radians(deg)            # angle turned during this slice
    dv = 2 * v * math.sin(th / 2)     # size of the change in the velocity vector
    dt = r * th / v                   # time taken to turn that angle
    print(f"{deg:2d} deg slice: dv = {dv:5.2f} m/s, dt = {dt:5.3f} s, average acceleration = {dv / dt:.3f} m/s²")
print("v²/r =", v ** 2 / r, "m/s²")
print("force needed (1000 kg):", 1000 * v ** 2 / r, "N")
print("smallest mu_s needed:", round(v ** 2 / r / 9.8, 3))
vmax = math.sqrt(0.5 * 9.8 * r)
print("top speed with mu_s = 0.5:", round(vmax, 2), "m/s =", round(vmax * 3.6, 1), "km/h")
```

Output

```text
90 deg slice: dv = 28.28 m/s, dt = 3.927 s, average acceleration = 7.203 m/s²
30 deg slice: dv = 10.35 m/s, dt = 1.309 s, average acceleration = 7.909 m/s²
10 deg slice: dv =  3.49 m/s, dt = 0.436 s, average acceleration = 7.990 m/s²
 1 deg slice: dv =  0.35 m/s, dt = 0.044 s, average acceleration = 8.000 m/s²
v²/r = 8.0 m/s²
force needed (1000 kg): 8000.0 N
smallest mu_s needed: 0.816
top speed with mu_s = 0.5: 15.65 m/s = 56.3 km/h
```

The shorter the slice, the closer the average acceleration gets to v²/r = 400 ÷ 50 = 8 m/s². Holding this car on the circle takes 8,000 N toward the centre, and on a flat road the tyres' static friction supplies it. With g = 9.8 m/s², a dry road (μ_s ≈ 1.0) can give up to 9,800 N, but a wet road (assume μ_s = 0.5) gives only 4,900 N, so above about 15.65 m/s (56.3 km/h) the car slides.

## Why it works

1. Over a short time the velocity arrow keeps its length while its tip swings a little to the side. That "little" always points toward the centre.
2. The faster you go (v), the more you turn in a given time, and the change in velocity per turn is also proportional to v. The two effects multiply to give v².
3. A bigger radius turns the direction more slowly at the same speed, so divide by r.
4. So doubling the speed needs four times the force. That's why speed limits on bends are strict.

## Where it breaks

- **Seen from outside the car, there is no "centrifugal force"**: the outward lean you feel is your body going straight, per the first law, while the car turns inward. Centrifugal force is an apparent force added for convenience when you calculate from inside the turning car (an accelerating observer).
- **Centripetal force is not a new force**: drawing a separate "centripetal force" arrow on a force diagram counts it twice. Find which force (friction, tension, gravity) is doing the job.
- **If the string breaks**: the object doesn't fly straight outward; it goes straight along the **tangent** (the line that just touches the circle) at the moment it broke.
- **Circular motion with changing speed**: there is an extra acceleration along the tangent. v²/r is only the part pointing at the centre.

## Compared with

Projectile motion and circular motion both happen "when the force points in a different direction from the velocity". In projectile motion the force (gravity) always points down, so the speed changes too. In circular motion the force is always perpendicular to the velocity, so the speed stays put and only the direction turns, evenly.

## Check yourself

::: check
How many times more centripetal force does the same bend need at 40 m/s than at 20 m/s?

It goes with v², so (40 ÷ 20)² = 4 times: 32,000 N.
:::

::: check
You swing a ball on a string and let go as it passes the east end, moving north. Which way does it fly?

Straight north. The inward force vanishes the moment you let go, and at that moment the velocity points north.
:::

::: check
Explain in your own words how the velocity can change while the speed stays the same.

Velocity is a vector with a size and a direction. In circular motion the force is always perpendicular to the velocity, so it can't change the size (the speed), only the direction. The direction changed, so the velocity changed.
:::
