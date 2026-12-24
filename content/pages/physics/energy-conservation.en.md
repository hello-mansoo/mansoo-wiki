---
{
  "title": "Conservation of mechanical energy",
  "summary": "Without friction, kinetic and potential energy only trade places; their sum stays the same."
}
---
## Why bother?

Start from the top of a 5 m skateboard ramp. How fast will you be going at the bottom?

To solve it with the second law, you would split the forces according to a slope that changes every moment and build the motion up step by step in time. On a curved ramp that is nearly impossible by hand. But without friction, the answer depends **only on height**, thanks to the rule "energy only changes form; the total stays the same".

That one rule handles roller coasters, pendulums, hydroelectric dams and satellite orbits the same way. And where the rule breaks (friction), it shows you where the energy leaks out.

## Names first

- **Kinetic energy**: the energy stored in motion. ½ × mass × speed², in symbols K = ½·m·v², with mass in kg and speed in m/s.
- **Gravitational potential energy**: the energy stored in height. Mass × the acceleration due to gravity (9.8 m/s²) × height, in symbols U = m·g·h, with height in metres above a chosen reference level.
- **Joule (symbol J)**: the unit of energy. 1 J = 1 kg·m²/s².
- **Mechanical energy**: kinetic + potential, in symbols E = K + U.
- **Conservative force**: a force whose work depends only on where you start and end, not on the path. Gravity and an ideal spring are like this. Only such forces get a potential energy.
- **Non-conservative force**: a force whose work depends on the path. Friction and air resistance are like this. They turn mechanical energy into other forms such as heat.
- **Conservation of mechanical energy**: if only conservative forces do work, the mechanical energy stays constant. If a non-conservative force does work, it changes by exactly that work.

Think of **money moving between two pockets**. Whatever leaves the potential-energy pocket lands in the kinetic-energy pocket, and the two pockets together hold the same amount. Friction is a hole in the pocket. The money that leaks out doesn't disappear; it piles up in a third pocket called "heat".

## Where we start

A 50 kg skater stands still at the top of a 5 m ramp. The ramp dips through the bottom (height 0) and rises again on the far side. Assume no friction and no air resistance; the rough patch at the bottom is an event that happens at the end.

| Height | Potential | Kinetic | Total | Speed |
|---|---|---|---|---|
| 5 m | 2,450 J | 0 J | 2,450 J | 0 m/s |

Here is the rule. **The total is fixed at 2,450 J.** The height sets the potential energy, and what's left (total − potential) is the kinetic energy. The speed comes back out of the kinetic energy: speed = √(2 × kinetic energy ÷ mass).

## Step by step

Each time the skater moves along the ramp, update three things in order.

1. Get the potential energy from the current height (50 × 9.8 × height).
2. Kinetic energy = total − potential energy.
3. Speed = √(2 × kinetic energy ÷ 50).

::: sketch
```json
{"caption": "A 50 kg skater starting 5 m up: potential and kinetic energy trading places along the ramp", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "① start, 5 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "① height 5 m", "size": 22}, {"id": "speed", "type": "text", "x": 468.9, "y": 28, "label": "speed 0 m/s", "size": 22}, {"id": "r0", "type": "line", "x": 60, "y": 60, "x2": 92.5, "y2": 104.5}, {"id": "r1", "type": "line", "x": 92.5, "y": 104.5, "x2": 125, "y2": 143.1}, {"id": "r2", "type": "line", "x": 125, "y": 143.1, "x2": 157.5, "y2": 175.8}, {"id": "r3", "type": "line", "x": 157.5, "y": 175.8, "x2": 190, "y2": 202.5}, {"id": "r4", "type": "line", "x": 190, "y": 202.5, "x2": 222.5, "y2": 223.3}, {"id": "r5", "type": "line", "x": 222.5, "y": 223.3, "x2": 255, "y2": 238.1}, {"id": "r6", "type": "line", "x": 255, "y": 238.1, "x2": 287.5, "y2": 247}, {"id": "r7", "type": "line", "x": 287.5, "y": 247, "x2": 320, "y2": 250}, {"id": "r8", "type": "line", "x": 320, "y": 250, "x2": 352.5, "y2": 247}, {"id": "r9", "type": "line", "x": 352.5, "y": 247, "x2": 385, "y2": 238.1}, {"id": "r10", "type": "line", "x": 385, "y": 238.1, "x2": 417.5, "y2": 223.3}, {"id": "r11", "type": "line", "x": 417.5, "y": 223.3, "x2": 450, "y2": 202.5}, {"id": "r12", "type": "line", "x": 450, "y": 202.5, "x2": 482.5, "y2": 175.8}, {"id": "r13", "type": "line", "x": 482.5, "y": 175.8, "x2": 515, "y2": 143.1}, {"id": "r14", "type": "line", "x": 515, "y": 143.1, "x2": 547.5, "y2": 104.5}, {"id": "r15", "type": "line", "x": 547.5, "y": 104.5, "x2": 580, "y2": 60}, {"id": "top", "type": "line", "x": 60, "y": 60, "x2": 580, "y2": 60, "tone": "gray"}, {"id": "topl", "type": "text", "x": 14.6, "y": 60, "label": "5 m", "tone": "gray", "size": 18}, {"id": "botl", "type": "text", "x": 14.6, "y": 250, "label": "0 m", "tone": "gray", "size": 18}, {"id": "floor", "type": "line", "x": 60, "y": 250, "x2": 580, "y2": 250, "tone": "gray"}, {"id": "ball", "type": "circle", "x": 69.1, "y": 53.8, "r": 11, "fill": "solid"}, {"id": "hline", "type": "line", "x": 60, "y": 62, "x2": 60, "y2": 250, "tone": "gray"}, {"id": "nU", "type": "text", "x": 24, "y": 308, "label": "potential", "tone": "blue", "size": 19}, {"id": "bU", "type": "box", "x": 170, "y": 296, "w": 360, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "2450 J", "tone": "blue", "size": 19}, {"id": "nK", "type": "text", "x": 24, "y": 342, "label": "kinetic", "size": 19}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "0 J", "size": 19}, {"id": "nE", "type": "text", "x": 24, "y": 376, "label": "total", "size": 19}, {"id": "bE", "type": "box", "x": 170, "y": 364, "w": 360, "h": 24}, {"id": "vE", "type": "text", "x": 542, "y": 376, "label": "2450 J", "size": 19}, {"id": "full", "type": "line", "x": 530, "y": 290, "x2": 530, "y2": 394, "tone": "gray"}], "note": "Resting at the top. The energy is **all potential** (2450 J) and the kinetic energy is 0. The vertical line at the right marks the total, 2450 J.", "guess": {"ask": "What is the kinetic energy at 4 m?", "choices": ["490 J", "1960 J", "2450 J"], "answer": ["490 J"]}}, {"title": "② 4 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "② height 4 m", "size": 22}, {"id": "speed", "type": "text", "x": 432, "y": 28, "label": "speed 4.43 m/s", "size": 22}, {"id": "ball", "type": "circle", "x": 96.2, "y": 91.3, "r": 11, "fill": "solid"}, {"id": "hline", "type": "line", "x": 87.4, "y": 100, "x2": 87.4, "y2": 250, "tone": "gray"}, {"id": "bU", "type": "box", "x": 170, "y": 296, "w": 288, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "1960 J", "tone": "blue", "size": 19}, {"id": "bK", "type": "box", "x": 170, "y": 330, "w": 72, "h": 24, "tone": "yellow", "fill": "hachure"}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "490 J", "size": 19}], "note": "Coming down 1 m, the potential energy fell by 50 × 9.8 × 1 = 490 J. The total must stay put, so that much became kinetic energy: **490 J**, speed 4.43 m/s."}, {"title": "③ 2 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "③ height 2 m", "size": 22}, {"id": "speed", "type": "text", "x": 432, "y": 28, "label": "speed 7.67 m/s", "size": 22}, {"id": "ball", "type": "circle", "x": 163, "y": 165.9, "r": 11, "fill": "solid"}, {"id": "hline", "type": "line", "x": 155.6, "y": 176, "x2": 155.6, "y2": 250, "tone": "gray"}, {"id": "bU", "type": "box", "x": 170, "y": 296, "w": 144, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "980 J", "tone": "blue", "size": 19}, {"id": "bK", "type": "box", "x": 170, "y": 330, "w": 216, "h": 24, "tone": "yellow", "fill": "hachure"}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "1470 J", "size": 19}], "note": "At 2 m the kinetic energy is **1470 J**, three times 490 J. But the speed (7.67 m/s) is not three times bigger, because kinetic energy goes with ==the speed squared==.", "guess": {"ask": "Roughly how fast at the bottom?", "choices": ["7.67 m/s", "9.9 m/s", "11.5 m/s"], "answer": ["9.9 m/s"]}}, {"title": "④ bottom", "remove": ["hline", "bU"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "④ height 0 m", "size": 22}, {"id": "speed", "type": "text", "x": 446.7, "y": 28, "label": "speed 9.9 m/s", "size": 22}, {"id": "ball", "type": "circle", "x": 320, "y": 239, "r": 11, "fill": "solid"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "0 J", "tone": "blue", "size": 19}, {"id": "bK", "type": "box", "x": 170, "y": 330, "w": 360, "h": 24, "tone": "yellow", "fill": "hachure"}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "2450 J", "size": 19}], "note": "At the bottom it is **all kinetic** (2450 J). This is the fastest point: √98 ≈ 9.9 m/s."}, {"title": "⑤ far side, 3 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑤ height 3 m", "size": 22}, {"id": "speed", "type": "text", "x": 432, "y": 28, "label": "speed 6.26 m/s", "size": 22}, {"id": "ball", "type": "circle", "x": 513.2, "y": 128.7, "r": 11, "fill": "solid"}, {"id": "hline", "type": "line", "x": 521.4, "y": 138, "x2": 521.4, "y2": 250, "tone": "gray"}, {"id": "bU", "type": "box", "x": 170, "y": 296, "w": 216, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "1470 J", "tone": "blue", "size": 19}, {"id": "bK", "type": "box", "x": 170, "y": 330, "w": 144, "h": 24, "tone": "yellow", "fill": "hachure"}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "980 J", "size": 19}], "note": "Climbing the other side, kinetic energy turns back into potential. At 3 m: kinetic 980 J, speed 6.26 m/s. ==The same height means the same speed==, going down or up.", "guess": {"ask": "How high will it climb on the far side?", "choices": ["4 m", "5 m", "6 m"], "answer": ["5 m"]}}, {"title": "⑥ far side, 5 m", "remove": ["bK"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑥ height 5 m", "size": 22}, {"id": "speed", "type": "text", "x": 468.9, "y": 28, "label": "speed 0 m/s", "size": 22}, {"id": "ball", "type": "circle", "x": 570.9, "y": 53.8, "r": 11, "fill": "solid"}, {"id": "hline", "type": "line", "x": 580, "y": 62, "x2": 580, "y2": 250, "tone": "gray"}, {"id": "bU", "type": "box", "x": 170, "y": 296, "w": 360, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "2450 J", "tone": "blue", "size": 19}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "0 J", "size": 19}], "note": "It stops at 5 m on the far side, exactly the starting state. Nothing lost, nothing gained, so without friction this back-and-forth would repeat forever.", "guess": {"ask": "If friction does −400 J of work at the bottom, what is the total?", "choices": ["2450 J", "2050 J", "400 J"], "answer": ["2050 J"]}}, {"title": "⑦ rough patch", "remove": ["hline", "bU"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑦ height 0 m", "size": 22}, {"id": "speed", "type": "text", "x": 432, "y": 28, "label": "speed 9.06 m/s", "size": 22}, {"id": "rough", "type": "box", "x": 280, "y": 246, "w": 80, "h": 12, "tone": "gray", "fill": "hachure"}, {"id": "roughl", "type": "text", "x": 228.4, "y": 272, "label": "rough patch (−400 J)", "tone": "gray", "size": 18}, {"id": "ball", "type": "circle", "x": 320, "y": 239, "r": 11, "fill": "solid"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "0 J", "tone": "blue", "size": 19}, {"id": "bK", "type": "box", "x": 170, "y": 330, "w": 301.2, "h": 24, "tone": "yellow", "fill": "hachure"}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "2050 J", "size": 19}, {"id": "bE", "type": "box", "x": 170, "y": 364, "w": 301.2, "h": 24}, {"id": "vE", "type": "text", "x": 542, "y": 376, "label": "2050 J", "size": 19}, {"id": "nQ", "type": "text", "x": 24, "y": 410, "label": "heat", "tone": "gray", "size": 19}, {"id": "bQ", "type": "box", "x": 170, "y": 398, "w": 58.8, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "vQ", "type": "text", "x": 542, "y": 410, "label": "400 J", "tone": "gray", "size": 19}, {"id": "full", "type": "line", "x": 530, "y": 290, "x2": 530, "y2": 430, "tone": "gray"}], "note": "Now a rough patch appears at the bottom. Friction does −400 J of work, so the total drops to **2050 J**. The speed at the bottom is 9.06 m/s. The missing 400 J stays behind as ==heat== in the floor and wheels."}, {"title": "⑧ next top", "remove": ["bK"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑧ height 4.18 m", "size": 22}, {"id": "speed", "type": "text", "x": 468.9, "y": 28, "label": "speed 0 m/s", "size": 22}, {"id": "ball", "type": "circle", "x": 91, "y": 84.4, "r": 11, "fill": "solid"}, {"id": "hline", "type": "line", "x": 82.2, "y": 93, "x2": 82.2, "y2": 250, "tone": "gray"}, {"id": "bU", "type": "box", "x": 170, "y": 296, "w": 301.2, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vU", "type": "text", "x": 542, "y": 308, "label": "2050 J", "tone": "blue", "size": 19}, {"id": "vK", "type": "text", "x": 542, "y": 342, "label": "0 J", "size": 19}], "note": "The next highest point is 2050 ÷ (50 × 9.8) ≈ **4.18 m**, short of the starting 5 m (gray line). Mechanical energy went down, but add the heat and it is still 2450 J."}]}
```
:::

At the top is the skater (the circle) on the ramp; below are the energy bars at that moment. Bar length is proportional to energy, and the gray vertical line on the right marks the starting total (2,450 J).

The same calculation in code:

```python
import math

m, g = 50.0, 9.8           # skater mass (kg), acceleration due to gravity (m/s²)
E = m * g * 5.0            # start: at rest 5 m up → total energy (J)

def state(h, E):
    U = m * g * h          # potential energy mgh
    K = E - U              # whatever is left is kinetic energy
    v = math.sqrt(2 * K / m)
    return U, K, v

for h in (5, 4, 2, 0, 3, 5):
    U, K, v = state(h, E)
    print(f"h={h} m  U={U:6.1f} J  K={K:6.1f} J  sum={U + K:6.1f} J  v={v:5.2f} m/s")

E -= 400.0                 # the rough patch at the bottom: friction does -400 J of work
print("sum after friction:", round(E, 1), "J, speed at the bottom:", round(math.sqrt(2 * E / m), 2),
      "m/s, next highest point:", round(E / (m * g), 2), "m")
print("starting sum before rounding:", m * g * 5.0)
```

Output

```text
h=5 m  U=2450.0 J  K=   0.0 J  sum=2450.0 J  v= 0.00 m/s
h=4 m  U=1960.0 J  K= 490.0 J  sum=2450.0 J  v= 4.43 m/s
h=2 m  U= 980.0 J  K=1470.0 J  sum=2450.0 J  v= 7.67 m/s
h=0 m  U=   0.0 J  K=2450.0 J  sum=2450.0 J  v= 9.90 m/s
h=3 m  U=1470.0 J  K= 980.0 J  sum=2450.0 J  v= 6.26 m/s
h=5 m  U=2450.0 J  K=   0.0 J  sum=2450.0 J  v= 0.00 m/s
sum after friction: 2050.0 J, speed at the bottom: 9.06 m/s, next highest point: 4.18 m
starting sum before rounding: 2450.0000000000005
```

We'll come back to that last line in "Where it breaks".

## Why it works

1. **Gravity's work depends only on the change in height.** Whether you slide down at an angle or drop straight, only the part of gravity (mass × 9.8, downward) along the motion does work. The result is "weight × drop in height", so a curved path makes no difference.
2. **Write that work down in advance as "potential energy lost".** The work–energy theorem says "work done by gravity = kinetic energy gained". The work done by gravity is exactly the potential energy lost, so "potential lost = kinetic gained", which means their sum stays constant.
3. **The normal force does no work.** The ramp's push is always perpendicular to the motion, so its work is zero. That is why the ramp's shape never enters the answer.
4. **The mass cancels.** In "mass × 9.8 × height = ½ × mass × speed²" the mass drops out of both sides, leaving speed = √(2 × 9.8 × drop). A 50 kg skater and a 25 kg one reach the same speed at the same height. It is the same equation as "speed² = 2 × acceleration due to gravity × distance fallen" on the free-fall page.
5. **Friction does more work on a longer path.** So its effect can't be written as a function of position alone; it is handled separately, as an amount taken out of the mechanical energy.

::: why
The power of a conservation law is that you can skip the middle. You only match the total at the start and at the end. The price: it never tells you **time**, that is, when you get there.
:::

## Where it breaks

- **With a lot of friction or air resistance**, mechanical energy is not conserved. The total energy, heat included, still is (the first law of thermodynamics).
- **Spinning wheels**: real skateboard wheels also carry rotational kinetic energy. This page ignores that share. That is why a rolling ball is a little slower than a sliding block at the same height.
- **Where you put zero height**: put the zero anywhere and the height differences and speeds come out the same. Just don't move it in the middle of a problem.
- **Simulation errors**: on the free-fall page, stepping 0.5 s at a time and moving with the speed at the start of each step drops the ball only 14.7 m in 2 s. Per kilogram, the potential energy lost (144.06 J) is then smaller than the kinetic energy (192.08 J): energy was "created". Moving with the ending speed gives 24.5 m (240.1 J), and energy "vanishes". A conserved quantity is a great check on a simulation.
- **Floating point**: the code's starting total came out as 2450.0000000000005, because 9.8 has no exact binary form. When checking, ask "is it within a tiny tolerance?" instead of "is it exactly equal?".

## Compared with

:::: compare
::: col
**Solving with the second law**

- Build up force → acceleration → velocity → position in time order.
- You need the slope and the shape of the path.
- You can also find **when** you arrive.
- You compute quantities with directions (vectors).
:::
::: col
**Solving with energy conservation**

- Compare only two states, start and end.
- The change in height is enough.
- It can't tell you **when**.
- You compute a single number (a scalar).
:::
::::

It plays the role of an **invariant** in programming. However the values change inside the loop, "potential + kinetic = 2,450" must always hold. If it breaks, either a non-conservative force (friction) is at work or the code has a bug.

::: fold
**If you know JavaScript**

JavaScript numbers are the same binary floating point, so the same thing happens. That is why tests use approximate checks like `toBeCloseTo` instead of `toBe`.

```javascript
const m = 50, g = 9.8;
const E0 = m * g * 5;             // starting total
const U = m * g * 2, K = E0 - U;  // at h = 2 m
console.log(E0, U + K === 2450, Math.abs(U + K - 2450) < 1e-9);
```

Output

```text
2450.0000000000005 false true
```
:::

## Check yourself

::: check
On the same ramp, a 25 kg child starts from 5 m. How fast at the bottom, and why?

The same 9.90 m/s. In "mass × 9.8 × height = ½ × mass × speed²" the mass cancels, leaving √(2 × 9.8 × 5).
:::

::: check
If you push off from the top at 2 m/s, how fast will you be at the bottom?

The total is ½ × 50 × 2² + 2,450 = 100 + 2,450 = 2,550 J. At the bottom the speed is √(2 × 2,550 ÷ 50) = √102 ≈ 10.10 m/s.
:::

::: check
Fill it in again without looking: make the skater table (height, potential, kinetic, total) for heights 5, 4, 2 and 0 m. Which column never changes?

Potential is 490 × height J, and kinetic is 2,450 − potential. The total column is always 2,450 J.
:::
