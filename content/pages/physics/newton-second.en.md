---
{
  "title": "Newton's second law (F_net = ma)",
  "summary": "An object's acceleration is proportional to the net force on it and inversely proportional to its mass."
}
---
## Why bother?

Push a 2 kg cart with 6 N for 2 seconds and let go. How fast does it get, and where does it stop?

The first law only says "if the net force is zero, the velocity stays the same". It doesn't say **how much** the velocity changes when there is a force. Without a number for that, you can't work out a car's braking distance or the pull on an elevator cable.

The second law is the rule that links force to motion. Know the forces and you can predict the motion; measure the motion and you can work the force out backward.

## Names first

- **Force**: a push or a pull on an object. It has a size and a direction.
- **Net force**: all the forces on one object added up, directions included. Books write it F_net or ΣF ("sigma F", meaning "all the F's added").
- **Mass**: an object's inertia, that is, how hard it is to change its velocity. Measured in kg.
- **Acceleration**: how much the velocity changes in one second. Measured in m/s².
- **Newton's second law**: net force = mass × acceleration, or in symbols F_net = m·a. The acceleration points the same way as the net force, grows with the net force, and shrinks as the mass grows.
- **Newton (symbol N)**: the unit of force. 1 N is the force that gives 1 kg an acceleration of 1 m/s². So 1 N = 1 kg·m/s².
- **Weight**: the Earth's pull on an object. It is mass × the acceleration due to gravity (9.8 m/s²), or W = m·g.
- **Normal force**: the push of a surface such as a floor, straight out from the surface.
- **Free-body diagram**: a drawing of **one** object on its own, with arrows for only the forces it **receives**.

Think of a shopping cart. Push an empty one and it shoots off; push a full one with the same force and it picks up speed slowly. Push harder and it speeds up faster; load it up and it speeds up slower. The second law turns that feeling into one exact division.

## Where we start

A 2 kg cart stands on a flat floor. We call right positive. The cart's free-body diagram, the forces the cart receives, has four forces.

| Force | From | Direction | Size |
|---|---|---|---|
| Weight | Earth | down | 2 × 9.8 = 19.6 N |
| Normal force | floor | up | 19.6 N |
| Push | hand | right (+) | 6 N, **first 2 s only** |
| Friction | floor | against the motion | 2 N (only while moving or pushed) |

The up and down forces add to zero, so the cart never moves up or down. We only need the sideways direction. The starting velocity is 0, and so is the starting position.

## Step by step

Every second, the same four moves.

1. Add up the sideways forces to get the net force.
2. Acceleration = net force ÷ mass.
3. Add "acceleration × 1 s" to the velocity.
4. Add "(starting velocity + ending velocity) ÷ 2 × 1 s" to the position.

::: sketch
```json
{"caption": "A 2 kg cart pushed with 6 N for 2 s: forces, net force, acceleration, velocity", "kind": "frames", "width": 640, "height": 372, "frames": [{"title": "t = 0 s, push starts", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 0 s · push starts", "tone": "red", "size": 22}, {"id": "mass", "type": "text", "x": 520.8, "y": 28, "label": "mass 2 kg", "tone": "gray", "size": 18}, {"id": "fhead", "type": "text", "x": 24, "y": 62, "label": "sideways forces on the cart", "tone": "gray", "size": 18}, {"id": "blk", "type": "box", "x": 290, "y": 83, "w": 80, "h": 44, "label": "cart", "size": 20}, {"id": "push", "type": "arrow", "x": 370, "y": 105, "x2": 478, "y2": 105, "label": "push 6 N", "size": 19}, {"id": "fric", "type": "arrow", "x": 290, "y": 119, "x2": 254, "y2": 119}, {"id": "fricl", "type": "text", "x": 119.3, "y": 119, "label": "friction 2 N", "size": 19}, {"id": "netl", "type": "text", "x": 24, "y": 170, "label": "net force", "size": 20}, {"id": "accl", "type": "text", "x": 24, "y": 215, "label": "acceleration", "size": 20}, {"id": "net", "type": "arrow", "x": 330, "y": 170, "x2": 402, "y2": 170, "tone": "blue"}, {"id": "acc", "type": "arrow", "x": 330, "y": 215, "x2": 390, "y2": 215, "tone": "blue"}, {"id": "netv", "type": "text", "x": 430, "y": 170, "label": "6 − 2 = +4 N", "tone": "blue", "size": 19}, {"id": "accv", "type": "text", "x": 430, "y": 215, "label": "+4 ÷ 2 = +2 m/s²", "tone": "blue", "size": 19}, {"id": "origin", "type": "line", "x": 330, "y": 154, "x2": 330, "y2": 231, "tone": "gray"}, {"id": "track", "type": "line", "x": 30, "y": 324, "x2": 610, "y2": 324}, {"id": "tk0", "type": "text", "x": 54.8, "y": 346, "label": "0", "tone": "gray", "size": 18}, {"id": "tk2", "type": "text", "x": 134.8, "y": 346, "label": "2", "tone": "gray", "size": 18}, {"id": "tk4", "type": "text", "x": 214.8, "y": 346, "label": "4", "tone": "gray", "size": 18}, {"id": "tk6", "type": "text", "x": 294.8, "y": 346, "label": "6", "tone": "gray", "size": 18}, {"id": "tk8", "type": "text", "x": 374.8, "y": 346, "label": "8", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 449.6, "y": 346, "label": "10", "tone": "gray", "size": 18}, {"id": "tk12", "type": "text", "x": 519.4, "y": 346, "label": "12 m", "tone": "gray", "size": 18}, {"id": "cart", "type": "box", "x": 30, "y": 290, "w": 60, "h": 34, "label": "2 kg", "size": 18}, {"id": "vel0", "type": "text", "x": 18, "y": 264, "label": "velocity 0 m/s", "size": 19}], "note": "The hand pushes with 6 N and floor friction resists with 2 N. The net force is **+4 N**, so the acceleration is 4 ÷ 2 = **+2 m/s²**. The velocity is still 0, but the acceleration is already there. The up and down forces (weight and the floor's support, 19.6 N each) cancel, so they are left out of the picture.", "guess": {"ask": "What is the velocity 1 s later?", "choices": ["1 m/s", "2 m/s", "4 m/s"], "answer": ["2 m/s"]}}, {"title": "t = 1 s", "remove": ["vel0"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 1 s", "tone": "red", "size": 22}, {"id": "tr0", "type": "circle", "x": 60, "y": 324, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "cart", "type": "box", "x": 70, "y": 290, "w": 60, "h": 34, "label": "2 kg", "size": 18}, {"id": "vel", "type": "arrow", "x": 100, "y": 274, "x2": 132, "y2": 274, "label": "velocity 2 m/s", "size": 19}], "note": "Over 1 s the cart sped up evenly from 0 to 2 m/s. At an average of 1 m/s for 1 s, it is now at **1 m**. Same forces, so the same acceleration.", "guess": {"ask": "The hand lets go at t = 2 s. Which way will the net force point?", "choices": ["right", "left", "zero"], "answer": ["left"]}}, {"title": "t = 2 s, hand lets go", "remove": ["push"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 2 s · hand lets go", "tone": "red", "size": 22}, {"id": "off", "type": "text", "x": 384, "y": 105, "label": "no push (0 N)", "tone": "gray", "size": 18}, {"id": "net", "type": "arrow", "x": 330, "y": 170, "x2": 294, "y2": 170, "tone": "blue"}, {"id": "acc", "type": "arrow", "x": 330, "y": 215, "x2": 300, "y2": 215, "tone": "blue"}, {"id": "netv", "type": "text", "x": 430, "y": 170, "label": "0 − 2 = −2 N", "tone": "blue", "size": 19}, {"id": "accv", "type": "text", "x": 430, "y": 215, "label": "−2 ÷ 2 = −1 m/s²", "tone": "blue", "size": 19}, {"id": "tr1", "type": "circle", "x": 100, "y": 324, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "cart", "type": "box", "x": 190, "y": 290, "w": 60, "h": 34, "label": "2 kg", "size": 18}, {"id": "vel", "type": "arrow", "x": 220, "y": 274, "x2": 284, "y2": 274, "label": "velocity 4 m/s", "size": 19}], "note": "Event: the hand lets go. Only the 2 N of friction is left, so the net force is **−2 N** and the acceleration **−1 m/s²**. The cart is still moving right at 4 m/s. ==Acceleration follows the net force, not the velocity.==", "guess": {"ask": "When will the cart stop?", "choices": ["t = 4 s", "t = 6 s", "t = 8 s"], "answer": ["t = 6 s"]}}, {"title": "t = 3 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 3 s", "tone": "red", "size": 22}, {"id": "tr2", "type": "circle", "x": 220, "y": 324, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "cart", "type": "box", "x": 330, "y": 290, "w": 60, "h": 34, "label": "2 kg", "size": 18}, {"id": "vel", "type": "arrow", "x": 360, "y": 274, "x2": 408, "y2": 274, "label": "velocity 3 m/s", "size": 19}], "note": "Slowing down, but still moving forward. In this second it averaged 3.5 m/s and covered 3.5 m, reaching **7.5 m**."}, {"title": "t = 4 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 4 s", "tone": "red", "size": 22}, {"id": "tr3", "type": "circle", "x": 360, "y": 324, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "cart", "type": "box", "x": 430, "y": 290, "w": 60, "h": 34, "label": "2 kg", "size": 18}, {"id": "vel", "type": "arrow", "x": 460, "y": 274, "x2": 492, "y2": 274, "label": "velocity 2 m/s", "size": 19}], "note": "The velocity drops by 1 m/s every second: **2 m/s** now, at 10 m."}, {"title": "t = 5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 5 s", "tone": "red", "size": 22}, {"id": "tr4", "type": "circle", "x": 460, "y": 324, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "cart", "type": "box", "x": 490, "y": 290, "w": 60, "h": 34, "label": "2 kg", "size": 18}, {"id": "vel", "type": "arrow", "x": 520, "y": 274, "x2": 536, "y2": 274, "label": "velocity 1 m/s", "size": 19}], "note": "Velocity **1 m/s**, position 11.5 m. See the gray dots getting closer together? The cart covers less ground each second.", "guess": {"ask": "What happens to friction when the velocity hits 0?", "choices": ["stays 2 N left", "becomes 0", "2 N right"], "answer": ["becomes 0"]}}, {"title": "t = 6 s, stops", "remove": ["fric", "fricl", "net", "acc", "vel"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 6 s · stops", "tone": "red", "size": 22}, {"id": "netv", "type": "text", "x": 430, "y": 170, "label": "0 N", "tone": "blue", "size": 19}, {"id": "accv", "type": "text", "x": 430, "y": 215, "label": "0 m/s²", "tone": "blue", "size": 19}, {"id": "tr5", "type": "circle", "x": 520, "y": 324, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "cart", "type": "box", "x": 510, "y": 290, "w": 60, "h": 34, "label": "2 kg", "size": 18}, {"id": "vel0", "type": "text", "x": 464, "y": 264, "label": "velocity 0 m/s", "size": 19}], "note": "The moment the velocity reaches 0, **friction vanishes too**. Friction opposes sliding; with no sliding it does not push the cart backward. The net force is 0, so by the first law the cart ==stays put at 12 m==."}]}
```
:::

At the top are the sideways forces on the cart; the blue arrows in the middle are the net force and the acceleration; at the bottom is the cart on its track with its velocity arrow. Gray dots are where it was each second before, and every arrow's length is proportional to its value.

The same process in code:

```python
m = 2.0                      # mass of the cart (kg)
t, v, x = 0, 0.0, 0.0        # time (s), velocity (m/s), position (m)
print("t   push  fric    net     a     v     x")
while t <= 6:
    push = 6.0 if t < 2 else 0.0                      # push only for the first 2 s
    friction = -2.0 if (v > 0 or push > 0) else 0.0   # 2 N backward only while moving or pushed
    f_net = push + friction
    a = f_net / m                                     # second law: a = F_net / m
    print(f"{t}  {push:5.1f}  {friction:4.1f}  {f_net:5.1f}  {a:4.1f}  {v:4.1f}  {x:4.1f}")
    v_new = v + a * 1                                 # velocity 1 s later
    x += (v + v_new) / 2 * 1                          # distance covered in that 1 s
    v, t = v_new, t + 1
```

Output

```text
t   push  fric    net     a     v     x
0    6.0  -2.0    4.0   2.0   0.0   0.0
1    6.0  -2.0    4.0   2.0   2.0   1.0
2    0.0  -2.0   -2.0  -1.0   4.0   4.0
3    0.0  -2.0   -2.0  -1.0   3.0   7.5
4    0.0  -2.0   -2.0  -1.0   2.0  10.0
5    0.0  -2.0   -2.0  -1.0   1.0  11.5
6    0.0   0.0    0.0   0.0   0.0  12.0
```

The forces and acceleration on each row act from that moment through the next second. Only 2 seconds of pushing, and the cart travelled 12 m in all.

## Why it works

1. **Proportional to force.** Push the same cart twice as hard and its velocity grows twice as fast. That is an experimental fact.
2. **Inversely proportional to mass.** Push a cart twice as heavy with the same force and the acceleration halves. Mass measures "how hard it is to change the velocity", so it sits in the denominator.
3. **Only the net force matters.** The acceleration responds to the sum, not to each force separately. That is why the two 19.6 N vertical forces do nothing to the sideways motion. Forces have directions, so you add them direction by direction.
4. **The constant is 1.** The newton was defined as "the force that accelerates 1 kg at 1 m/s²". Defining the unit this way leaves no constant in the equation.
5. **Direction follows the force.** As at t = 2 s, you can move forward while accelerating backward. The second law sets the **change** in velocity, not the velocity itself.

::: why
The second law only takes you from force to acceleration. To get the position you need the kinematics rules once more (acceleration → velocity → position). That is why physics simulations loop "force → acceleration → velocity → position" every step.
:::

## Where it breaks

- **Mixing in forces that act on another object.** The hand's 6 N push on the cart goes in the cart's table; the cart's 6 N push back on the hand goes in the hand's table. Put both in one table and the net force is always zero, which is nonsense (more on the third-law page).
- **Zero net force does not mean standing still.** A car cruising at a steady speed also has zero net force; the engine's force just matches the air and road resistance.
- **Friction never reverses the motion.** Friction only resists sliding. That is why the cart does not start rolling backward at t = 6 s. Static friction, which holds a resting object, has its own maximum (see the friction page).
- **Objects whose mass changes**: a rocket burning fuel keeps losing mass. There you use "force × time = change in momentum".
- **Where it applies**: at speeds near the speed of light, at the size of atoms, or from the seat of an accelerating observer (inside a bus pulling away), F = ma cannot be used as it is.

## Compared with

:::: compare
::: col
**First law (inertia)**

Speaks only when the net force is zero. Its answer: "the velocity stays the same". A cart at rest and a cart gliding at a steady speed are the same case.
:::
::: col
**Second law (F = ma)**

Gives a number for **how much** the velocity changes per second when the net force is not zero. Put zero in for the net force and you get zero acceleration, the same answer as the first law.
:::
::::

**Mass and weight** get mixed up a lot too. Mass, in kg, is "how hard it is to change the velocity"; weight, in N, is "how hard the Earth pulls". On the Moon the pull is weaker, so the weight drops, but how hard it is to shove the cart sideways and speed it up (the mass) stays the same.

::: fold
**If you know JavaScript**

The `v += a * dt` line in a game loop is where the second law goes in. The first law is the default "no line changing the velocity, no change"; the second law says that line's acceleration is "net force ÷ mass". Here is the same cart in the usual game-loop order:

```javascript
const m = 2, dt = 1;
let v = 0, x = 0;
const xs = [];
for (let t = 0; t < 6; t++) {
  const push = t < 2 ? 6 : 0;
  const friction = v > 0 || push > 0 ? -2 : 0;
  const a = (push + friction) / m;  // second law: acceleration = net force ÷ mass
  v += a * dt;                      // velocity first
  x += v * dt;                      // then position with the new velocity
  xs.push(x);
}
console.log(xs.join(", "));
```

Output

```text
2, 6, 9, 11, 12, 12
```

With 1 s steps the position runs ahead. Compare the Python table's 1, 4, 7.5, 10, 11.5 and 12 m: each step drives the whole second at the ending velocity. This time the start and end velocities are both zero, so the stopping point (12 m) happens to match. Games use steps of about 1/60 s, so even the middle differences are hard to see.
:::

## Check yourself

::: check
What if you push the cart for 3 seconds instead of 2? What is the top speed, and when does it stop?

Three seconds at 2 m/s² gives a top speed of 6 m/s. It then slows at 1 m/s², which takes 6 more seconds, so it stops at t = 9 s.
:::

::: check
At t = 2 s the velocity is positive but the acceleration is negative. How can that be? Explain it in your own words.

Acceleration follows the direction of the net force. Once the hand lets go, the only force left is friction pushing backward, so the net force points backward (−). The cart keeps going forward by inertia while its speed drops.
:::

::: check
Write it again without looking: fill in the cart's free-body table (force, from, direction, size). Why do the two vertical forces add to zero?

Weight (Earth, down, 19.6 N), normal force (floor, up, 19.6 N), push (hand, right, 6 N), friction (floor, against the motion, 2 N). The cart doesn't accelerate up or down, so by the second law the vertical net force must be zero. That is why the floor pushes up with exactly 19.6 N.
:::
