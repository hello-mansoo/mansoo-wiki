---
{
  "title": "Linear momentum and impulse",
  "summary": "Momentum is mass × velocity, and it changes by the impulse: force × the time it acts."
}
---
## Why bother?

Why does catching a ball hurt less if you pull your hands back? Why does an egg survive a fall onto a cushion?

Either way the ball and the egg end up stopped. So what changed? The second law, F = ma, is awkward for collisions, where the force is brief and changes in complicated ways. Momentum and impulse let you look at "how big the force was" and "how long it lasted" as one bundle. Then you can compare different ways of getting the same result (stopping).

## Names first

- **Linear momentum**: mass m times velocity v. It is written p, with p = m·v. It is a vector, with a direction, and its unit is kg·m/s.
- **Impulse**: average force F times the time Δt it acts. It is written J, with J = F·Δt. Its unit is N·s, the same as kg·m/s.
- **Impulse–momentum theorem**: the impulse an object receives equals its change in momentum: J = Δp = (final momentum) − (initial momentum).
- **Average force**: the real force during a collision changes from moment to moment; the average force is the steady force that would give the same impulse.

Think of "paying off a stop in instalments". The total owed (the change in momentum) is fixed; the longer you spread it out, the smaller each payment (the force).

## Step by step

A 0.5 kg ball comes in at 10 m/s. Take the direction it's travelling as +.

- initial momentum p = 0.5 × 10 = 5 kg·m/s
- goal: stop the ball (p = 0), so the change needed is Δp = 0 − 5 = −5 kg·m/s

Catch it while pulling your hand back over 0.1 s, and your hand pushes on the ball with an average −50 N. Let's follow it 0.025 s at a time.

::: sketch
```json
{"caption": "Catching a 0.5 kg ball arriving at 10 m/s: velocity, the hand's force, momentum, impulse piling up", "kind": "frames", "width": 760, "height": 530, "frames": [{"title": "0 s", "add": [{"id": "pl", "type": "text", "x": 24, "y": 176, "label": "momentum p", "size": 19}, {"id": "p0", "type": "line", "x": 360, "y": 160, "x2": 360, "y2": 192, "tone": "gray"}, {"id": "gl", "type": "text", "x": 24, "y": 252, "label": "force (N)", "size": 19}, {"id": "ax", "type": "line", "x": 140, "y": 252, "x2": 560, "y2": 252, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 134.8, "y": 228, "label": "0", "tone": "gray", "size": 18}, {"id": "tk1", "type": "text", "x": 321.6, "y": 228, "label": "0.05", "tone": "gray", "size": 18}, {"id": "tk2", "type": "text", "x": 526.9, "y": 228, "label": "0.1 s", "tone": "gray", "size": 18}, {"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.000 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 340, "y": 74, "w": 60, "h": 60, "label": "hand", "size": 20}, {"id": "ball", "type": "circle", "x": 324, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 324, "y": 58, "x2": 404, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 236.6, "y": 58, "label": "10 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 308, "y": 104, "x2": 283, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 215.3, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 200, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 570, "y": 176, "label": "5 kg·m/s", "size": 19}, {"id": "Fline", "type": "line", "x": 140, "y": 277, "x2": 540, "y2": 277, "tone": "gray"}, {"id": "FL", "type": "text", "x": 554, "y": 277, "label": "−50 N", "tone": "gray", "size": 18}], "note": "The ball touches the hand. Its momentum is 0.5 × 10 = **5 kg·m/s**. The hand starts pushing back with −50 N. The graph below is still empty.", "guess": {"ask": "What is the momentum 0.025 s later?", "choices": ["4.5 kg·m/s", "3.75 kg·m/s", "2.5 kg·m/s"], "answer": ["3.75 kg·m/s"]}}, {"title": "0.025 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.025 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 427.5, "y": 74, "w": 60, "h": 60, "label": "hand", "size": 20}, {"id": "ball", "type": "circle", "x": 411.5, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 411.5, "y": 58, "x2": 471.5, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 317.6, "y": 58, "label": "7.5 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 395.5, "y": 104, "x2": 370.5, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 302.8, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "start", "type": "line", "x": 340, "y": 134, "x2": 340, "y2": 154, "tone": "gray"}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 427.5, "y2": 144, "tone": "gray"}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 150, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 520, "y": 176, "label": "3.75 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 100, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "impulse −1.25 N·s", "tone": "red", "size": 19}], "note": "0.025 s of −50 N. The impulse is −50 × 0.025 = **−1.25 N·s**, so the momentum is 5 − 1.25 = ==3.75 kg·m/s==. The red area is the impulse."}, {"title": "0.05 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.050 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 490, "y": 74, "w": 60, "h": 60, "label": "hand", "size": 20}, {"id": "ball", "type": "circle", "x": 474, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 474, "y": 58, "x2": 514, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 399.3, "y": 58, "label": "5 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 458, "y": 104, "x2": 433, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 365.3, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 490, "y2": 144, "tone": "gray"}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 100, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 470, "y": 176, "label": "2.5 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 200, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "impulse −2.5 N·s", "tone": "red", "size": 19}], "note": "Impulse −2.5 N·s, momentum **2.5 kg·m/s**, velocity 5 m/s. The area grows by the same width each step, and the momentum bar shrinks by the same length.", "guess": {"ask": "What is the momentum at 0.075 s?", "choices": ["1.25 kg·m/s", "1.875 kg·m/s", "0 kg·m/s"], "answer": ["1.25 kg·m/s"]}}, {"title": "0.075 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.075 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 527.5, "y": 74, "w": 60, "h": 60, "label": "hand", "size": 20}, {"id": "ball", "type": "circle", "x": 511.5, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 511.5, "y": 58, "x2": 531.5, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 417.6, "y": 58, "label": "2.5 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 495.5, "y": 104, "x2": 470.5, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 402.8, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 527.5, "y2": 144, "tone": "gray"}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 50, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 420, "y": 176, "label": "1.25 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 300, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "impulse −3.75 N·s", "tone": "red", "size": 19}], "note": "Impulse −3.75 N·s, momentum **1.25 kg·m/s**. The hand keeps giving way along with the ball."}, {"title": "0.1 s, stopped", "remove": ["v", "vL", "f", "fL", "pb"], "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.100 s · stopped", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 540, "y": 74, "w": 60, "h": 60, "label": "hand", "size": 20}, {"id": "ball", "type": "circle", "x": 524, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 540, "y2": 144, "tone": "gray"}, {"id": "back", "type": "text", "x": 121.3, "y": 144, "label": "hand gave way 0.5 m", "tone": "gray", "size": 18}, {"id": "pv", "type": "text", "x": 370, "y": 176, "label": "0 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 400, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "impulse −5 N·s", "tone": "red", "size": 19}], "note": "At 0.1 s the momentum is **0**: stopped. The impulse piled up, ==−5 N·s==, is exactly the change in momentum, 0 − 5. Meanwhile the hand gave way 0.5 m.", "guess": {"ask": "Hold the hand stiff and stop it in 0.01 s. Average force?", "choices": ["−50 N", "−500 N", "−5,000 N"], "answer": ["−500 N"]}}, {"title": "Stiff hand", "remove": ["start", "give", "back", "Fline", "FL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "Stiff hand: 0.01 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 360, "y": 74, "w": 60, "h": 60, "label": "hand", "size": 20}, {"id": "ball", "type": "circle", "x": 344, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "f", "type": "arrow", "x": 328, "y": 104, "x2": 78, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 78, "y": 82, "label": "−500 N", "tone": "red", "size": 19}, {"id": "soft", "type": "box", "x": 140, "y": 252, "w": 400, "h": 25, "tone": "gray", "fill": "solid"}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 40, "h": 250, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 194, "y": 402, "label": "−500 N × 0.01 s = −5 N·s", "tone": "red", "size": 19}, {"id": "sL", "type": "text", "x": 200, "y": 298, "label": "−50 N × 0.1 s = −5 N·s", "tone": "gray", "size": 18}], "note": "Hold the hand stiff and the ball stops in 0.01 s. The same −5 N·s must be delivered in a tenth of the time, so the average force is **−500 N**. The gray and red areas ==are equal==. The tall one is the one that hurts.", "guess": {"ask": "Bounce back at the same speed. Change in momentum?", "choices": ["0", "−5 kg·m/s", "−10 kg·m/s"], "answer": ["−10 kg·m/s"]}}, {"title": "Bounce back", "remove": ["soft"], "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "Bouncing back", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 340, "y": 74, "w": 60, "h": 60, "label": "hand", "size": 20}, {"id": "ball", "type": "circle", "x": 324, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 324, "y": 58, "x2": 244, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 156.6, "y": 58, "label": "10 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 308, "y": 104, "x2": 258, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 177.6, "y": 104, "label": "−100 N", "tone": "red", "size": 19}, {"id": "pb", "type": "box", "x": 160, "y": 165, "w": 200, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 370, "y": 176, "label": "−5 kg·m/s", "tone": "red", "size": 19}, {"id": "was", "type": "text", "x": 510, "y": 176, "label": "← from 5", "tone": "gray", "size": 18}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 400, "h": 50, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 328, "label": "impulse −10 N·s", "tone": "red", "size": 19}, {"id": "sL", "type": "text", "x": 554, "y": 302, "label": "−100 N, 0.1 s", "tone": "gray", "size": 18}], "note": "Bounce it back at the same speed and the momentum goes from +5 to **−5**. The change is ==−10 kg·m/s==, twice that of stopping. Over the same 0.1 s the average force doubles too, to −100 N."}]}
```
:::

At the top are the ball and the hand (1 m is 400 px). The blue arrow is the ball's velocity and the red arrow is the force from the hand on the ball. The bar in the middle is the momentum. The graph at the bottom is force against time, and the coloured area is the impulse piled up so far.

```python
m, v0 = 0.5, 10.0                     # ball mass (kg), starting velocity (m/s)
for stop_time in (0.1, 0.01):         # time taken to stop (s)
    dp = m * 0 - m * v0               # change in momentum = final - initial
    F = dp / stop_time                # average force = change in momentum ÷ time
    print(f"stopped in {stop_time} s: dp = {dp} kg·m/s, average force = {F:.0f} N")

F, dt, v = -50.0, 0.025, v0           # follow the 0.1 s case in 0.025 s steps
for k in range(5):
    print(f"t = {k * dt:.3f} s: v = {v:4.1f} m/s, p = {m * v:4.2f} kg·m/s")
    v += F / m * dt                   # momentum changes by the impulse F·dt
print("bouncing back (10 m/s the other way): dp =", m * (-v0) - m * v0, "kg·m/s")
```

Output

```text
stopped in 0.1 s: dp = -5.0 kg·m/s, average force = -50 N
stopped in 0.01 s: dp = -5.0 kg·m/s, average force = -500 N
t = 0.000 s: v = 10.0 m/s, p = 5.00 kg·m/s
t = 0.025 s: v =  7.5 m/s, p = 3.75 kg·m/s
t = 0.050 s: v =  5.0 m/s, p = 2.50 kg·m/s
t = 0.075 s: v =  2.5 m/s, p = 1.25 kg·m/s
t = 0.100 s: v =  0.0 m/s, p = 0.00 kg·m/s
bouncing back (10 m/s the other way): dp = -10.0 kg·m/s
```

| How it stops | Time taken | Change in momentum | Size of average force |
|---|---|---|---|
| Catch while pulling the hand back | 0.1 s | −5 kg·m/s | **50 N** |
| Catch with a stiff hand | 0.01 s | −5 kg·m/s | **500 N** |

Same result (stopped), same impulse. Ten times the time means a tenth of the average force. The momentum dropping by 1.25 kg·m/s (50 N × 0.025 s) every 0.025 s is the impulse piling up.

## Why it works

1. In the second law F = m·a, the acceleration is a = Δv ÷ Δt.
2. Multiply both sides by Δt: F·Δt = m·Δv = Δp. With constant mass these are the same equation.
3. So for a fixed Δp, F and Δt are inversely proportional. Injuries mostly come from the size of the force, so stretching the time means less harm.
4. The second law can also be written "force = rate of change of momentum (F = Δp ÷ Δt)". When the mass changes (a rocket), you must reason with momentum rather than F = ma, so this form is the more general one.

## Where it breaks

- **Bouncing back doubles it**: if the ball rebounds at 10 m/s, Δp = −5 − 5 = −10 kg·m/s (the last line of the code). That is twice the impulse needed to stop it, because momentum is a vector.
- **Average force is not peak force**: in a real collision the force starts small, peaks in the middle and fades. The peak is larger than the average.
- **Stretching the time has limits**: if the stopping distance is limited (like the space inside a car), so is the time you can add. Even the ball above needs the hand to give way 0.5 m to stop in 0.1 s (average 5 m/s × 0.1 s).
- **Zero momentum is not zero energy**: two objects with equal momentum in opposite directions add up to zero momentum, yet both have positive kinetic energy.

## Compared with

Add up a record of force over time and you get impulse; add it up over distance and you get work. Impulse is a vector, so it doubles for a bouncing ball; work is a scalar, so it is 0 whenever the kinetic energy ends where it started (a perfect bounce leaves the kinetic energy unchanged).

## Check yourself

::: check
A 60 kg person running at 5 m/s hits a wall and stops in 0.05 s. What is the average force? What if a mat stretches the time to 0.5 s?

Δp = 60 × 5 = 300 kg·m/s. In 0.05 s that's 6,000 N; in 0.5 s, 600 N.
:::

::: check
For the same ball, which gives the hand a larger impulse: catching it to a stop, or hitting it straight back at the same speed? By how much?

Hitting it back. The momentum goes from +5 to −5, a change of 10 kg·m/s, twice the 5 for stopping it.
:::

::: check
Explain in your own words, using the word impulse, why an airbag makes a crash hurt less.

The impulse needed to stop (the change in momentum) is the same. The airbag stretches out the stopping time, so the same impulse is delivered with a smaller average force.
:::
