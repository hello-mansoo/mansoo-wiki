---
{
  "title": "Work and energy",
  "summary": "The kinetic energy changes by exactly the work done: how much the forces pushed the object along the way it moved."
}
---
## Why bother?

A sled slides down a hill. How fast is it going at the bottom? You don't care how many seconds it takes; you only want the speed.

Solving it with the second law means following acceleration → velocity → position step by step through time. Work and energy let you skip time and find the speed from "where it went from and to" alone. They even work on paths where the force keeps changing direction.

## Names first

- **Work**: how much a force moved an object. With force size F, distance moved d and angle θ (theta) between the force and the motion, W = F·d·cosθ. The unit is the joule (J), and 1 J = 1 N·m.
  - Push along the motion and the work is +; push against it and it is −; push at right angles and it is 0 (cos 90° = 0).
- **Kinetic energy**: the energy a moving object has. With mass m and speed v it is ½·m·v².
- **Work–energy theorem**: the total work done by all forces (the net work) equals the change in kinetic energy.
- **Gravitational potential energy**: the energy of an object at height h. It is m·g·h; the work done lifting it against gravity is stored here. This page uses g = 9.8 m/s².

Think of a bank account. Kinetic energy is the balance, and work is deposits (+) and withdrawals (−). The change in the balance always equals all the deposits and withdrawals added up.

## Step by step

We reuse the cart from the second-law page: 2 kg, starting at rest. A hand pushes with 6 N **only over the first 4 m**, and 2 N of floor friction pushes back the whole time it moves. We carry "the work each force has done so far" and "the kinetic energy". We follow **position**, not time.

::: sketch
```json
{"caption": "A 2 kg cart pushed with 6 N over the first 4 m: work piled up and kinetic energy at each position", "kind": "frames", "width": 760, "height": 450, "frames": [{"title": "x = 0 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 0 m", "tone": "red", "size": 22}, {"id": "track", "type": "line", "x": 40, "y": 112, "x2": 666, "y2": 112}, {"id": "tk0", "type": "text", "x": 54.8, "y": 134, "label": "0", "tone": "gray", "size": 18}, {"id": "tk2", "type": "text", "x": 150.8, "y": 134, "label": "2", "tone": "gray", "size": 18}, {"id": "tk4", "type": "text", "x": 246.8, "y": 134, "label": "4", "tone": "gray", "size": 18}, {"id": "tk6", "type": "text", "x": 342.8, "y": 134, "label": "6", "tone": "gray", "size": 18}, {"id": "tk8", "type": "text", "x": 438.8, "y": 134, "label": "8", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 529.6, "y": 134, "label": "10", "tone": "gray", "size": 18}, {"id": "tk12", "type": "text", "x": 625.6, "y": 134, "label": "12 m", "tone": "gray", "size": 18}, {"id": "zone", "type": "line", "x": 60, "y": 162, "x2": 252, "y2": 162, "tone": "red"}, {"id": "zoneL", "type": "text", "x": 264, "y": 162, "label": "pushed with 6 N here (0–4 m)", "tone": "red", "size": 18}, {"id": "cart", "type": "box", "x": 36, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "vL", "type": "text", "x": 70, "y": 66, "label": "0 m/s", "tone": "blue", "size": 19}, {"id": "base", "type": "line", "x": 40, "y": 330, "x2": 720, "y2": 330, "tone": "gray"}, {"id": "h0", "type": "text", "x": 63.3, "y": 200, "label": "push work", "size": 18}, {"id": "v0", "type": "text", "x": 96.3, "y": 316, "label": "0 J", "tone": "red", "size": 19}, {"id": "h1", "type": "text", "x": 212.4, "y": 200, "label": "friction work", "size": 18}, {"id": "v1", "type": "text", "x": 261.3, "y": 316, "label": "0 J", "tone": "gray", "size": 19}, {"id": "h2", "type": "text", "x": 390.6, "y": 200, "label": "total work", "size": 18}, {"id": "v2", "type": "text", "x": 426.3, "y": 316, "label": "0 J", "size": 19}, {"id": "h3", "type": "text", "x": 581.3, "y": 200, "label": "½mv²", "size": 18}, {"id": "v3", "type": "text", "x": 591.3, "y": 316, "label": "0 J", "tone": "blue", "size": 19}, {"id": "eq", "type": "text", "x": 494, "y": 360, "label": "=", "size": 26}], "note": "The start. No force has moved anything through a distance yet, so all the work is 0, and the cart is at rest, so its kinetic energy is 0 too.", "guess": {"ask": "What is the total work at 1 m?", "choices": ["4 J", "6 J", "8 J"], "answer": ["4 J"]}}, {"title": "x = 1 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 1 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 84, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 108, "y": 66, "x2": 138, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 148, "y": 66, "label": "2 m/s", "tone": "blue", "size": 19}, {"id": "b0", "type": "box", "x": 78, "y": 309, "w": 64, "h": 21, "tone": "red", "fill": "solid"}, {"id": "v0", "type": "text", "x": 96.3, "y": 295, "label": "6 J", "tone": "red", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 7, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 255.4, "y": 353, "label": "−2 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 316, "w": 64, "h": 14, "fill": "solid"}, {"id": "v2", "type": "text", "x": 426.3, "y": 302, "label": "4 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 316, "w": 64, "h": 14, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 591.3, "y": 302, "label": "4 J", "tone": "blue", "size": 19}], "note": "It has come 1 m. The hand put in 6 N × 1 m = **6 J** and friction took out 2 N × 1 m = **2 J**. The total, 4 J, equals ½ × 2 × 2² = ==4 J==.", "guess": {"ask": "What is the kinetic energy at 4 m?", "choices": ["8 J", "16 J", "24 J"], "answer": ["16 J"]}}, {"title": "x = 4 m, hand lets go", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 4 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 228, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 252, "y": 66, "x2": 312, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 322, "y": 66, "label": "4 m/s", "tone": "blue", "size": 19}, {"id": "b0", "type": "box", "x": 78, "y": 246, "w": 64, "h": 84, "tone": "red", "fill": "solid"}, {"id": "v0", "type": "text", "x": 90.8, "y": 232, "label": "24 J", "tone": "red", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 28, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 255.4, "y": 374, "label": "−8 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 274, "w": 64, "h": 56, "fill": "solid"}, {"id": "v2", "type": "text", "x": 420.8, "y": 260, "label": "16 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 274, "w": 64, "h": 56, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 585.8, "y": 260, "label": "16 J", "tone": "blue", "size": 19}], "note": "At 4 m the hand lets go. Its work stops at **24 J**; friction has taken 8 J. Total 16 J = kinetic energy 16 J, at a speed of 4 m/s.", "guess": {"ask": "What is the kinetic energy at 7.5 m?", "choices": ["9 J", "12 J", "16 J"], "answer": ["9 J"]}}, {"title": "x = 7.5 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 7.5 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 396, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 420, "y": 66, "x2": 465, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 475, "y": 66, "label": "3 m/s", "tone": "blue", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 52.5, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 249.9, "y": 398.5, "label": "−15 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 298.5, "w": 64, "h": 31.5, "fill": "solid"}, {"id": "v2", "type": "text", "x": 426.3, "y": 284.5, "label": "9 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 298.5, "w": 64, "h": 31.5, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 591.3, "y": 284.5, "label": "9 J", "tone": "blue", "size": 19}], "note": "Now only friction does work. Over 3.5 m more it takes another 7 J, so friction's work is −15 J and the total is **9 J**. Speed 3 m/s."}, {"title": "x = 10 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 10 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 516, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 540, "y": 66, "x2": 570, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 580, "y": 66, "label": "2 m/s", "tone": "blue", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 70, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 249.9, "y": 416, "label": "−20 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 316, "w": 64, "h": 14, "fill": "solid"}, {"id": "v2", "type": "text", "x": 426.3, "y": 302, "label": "4 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 316, "w": 64, "h": 14, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 591.3, "y": 302, "label": "4 J", "tone": "blue", "size": 19}], "note": "Friction's work −20 J, total **4 J**, speed 2 m/s. Every metre takes exactly 2 J of kinetic energy away.", "guess": {"ask": "Where will the cart stop?", "choices": ["11 m", "12 m", "14 m"], "answer": ["12 m"]}}, {"title": "x = 12 m, stops", "remove": ["v", "b2", "b3"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 12 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 612, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "vL", "type": "text", "x": 646, "y": 66, "label": "0 m/s", "tone": "blue", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 84, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 249.9, "y": 430, "label": "−24 J", "tone": "gray", "size": 19}, {"id": "v2", "type": "text", "x": 426.3, "y": 316, "label": "0 J", "size": 19}, {"id": "v3", "type": "text", "x": 591.3, "y": 316, "label": "0 J", "tone": "blue", "size": 19}], "note": "At 12 m the work friction has taken reaches ==24 J==, equal to what the hand put in. Total 0, kinetic energy 0: stopped. All 24 J from the hand went through friction into heat."}]}
```
:::

At the top is the cart on its track (1 m is 48 px); the arrow length is proportional to its speed. The bars below are the work piled up so far and the kinetic energy (1 J is 3.5 px). Bars standing up are +, bars hanging down are −.

```python
m = 2.0
rows = [(0, 0), (1, 2), (4, 4), (7.5, 3), (10, 2), (11.5, 1), (12, 0)]  # (position m, velocity m/s)
for x, v in rows:
    w_push = 6.0 * min(x, 4)        # the 6 N push acts only over the first 4 m
    w_fric = 0 - 2.0 * x            # 2 N of friction opposes the motion the whole way
    ke = 0.5 * m * v ** 2           # kinetic energy ½mv²
    print(f"x={x:4}  push work={w_push:5.1f}  friction work={w_fric:6.1f}  total={w_push + w_fric:5.1f}  ½mv²={ke:5.1f}")
```

Output

```text
x=   0  push work=  0.0  friction work=   0.0  total=  0.0  ½mv²=  0.0
x=   1  push work=  6.0  friction work=  -2.0  total=  4.0  ½mv²=  4.0
x=   4  push work= 24.0  friction work=  -8.0  total= 16.0  ½mv²= 16.0
x= 7.5  push work= 24.0  friction work= -15.0  total=  9.0  ½mv²=  9.0
x=  10  push work= 24.0  friction work= -20.0  total=  4.0  ½mv²=  4.0
x=11.5  push work= 24.0  friction work= -23.0  total=  1.0  ½mv²=  1.0
x=  12  push work= 24.0  friction work= -24.0  total=  0.0  ½mv²=  0.0
```

The velocities are the ones found step by step in time on the second-law page. Yet at every position the "total work" and "½mv²" are exactly equal. At 4 m, 16 J of net work became 16 J of kinetic energy; after that, friction took those 16 J away over 8 m and the cart stopped. All 24 J the hand put in ended up as heat through friction.

## Why it works

1. By the second law the acceleration is F ÷ m. Put a = F ÷ m into the constant-acceleration formula v² = v₀² + 2·a·d (v₀ is the starting speed) and multiply both sides by ½m: F·d = ½mv² − ½mv₀². The work–energy theorem is the second law rewritten along distance.
2. That's why v² shows up. The same force over the same distance raises v² by the same amount, whatever the starting speed.
3. Why a perpendicular force does no work: it has no share along the motion, so it can't change the speed, only the direction. It's the same reason the centripetal force in circular motion can't change the speed.

## Where it breaks

- **"Tiring" is not work**: hold a heavy bag still and your arm gets tired, but the bag doesn't move, so the work is 0. Carry it while walking on level ground and the lifting force is at right angles to the motion, so that force's work is 0 too.
- **Negative work**: brakes, friction and a hand catching a ball do negative work and reduce the kinetic energy.
- **Where you put zero for potential energy**: the value of potential energy depends on where you set h = 0, but the difference between two places doesn't. Physics only ever uses the difference.
- **Near the speed of light**: ½mv² only holds for speeds far below the speed of light.

## Compared with

:::: compare
::: col
**Work (piled up over distance)**

Add up force × distance moved. The result is the change in kinetic energy. It is a scalar, with no direction.
:::
::: col
**Impulse (piled up over time)**

Add up force × time taken. The result is the change in momentum. It is a vector, with a direction.
:::
::::

The same record of a force gives different information depending on whether you add it up over position or over time.

## Check yourself

::: check
What is the least work needed to lift a 1 kg ball 2 m off the floor, and where is that work stored?

m·g·h = 1 × 9.8 × 2 = 19.6 J. It is stored as gravitational potential energy, and when you let go the ball turns it back into kinetic energy as it falls.
:::

::: check
If the cart had been pushed with 10 N instead of 6 N over the same 4 m, how much farther would it go after the hand lets go?

The kinetic energy at 4 m is (10 − 2) × 4 = 32 J. For 2 N of friction to take away 32 J takes 16 m.
:::

::: check
Explain the work–energy theorem in your own words using the bank account picture. For the cart, what were the deposits and withdrawals?

Kinetic energy is the balance. The hand's 24 J of work is the deposit; friction's −24 J is the withdrawal. The balance (½mv²) always equals the deposits and withdrawals so far, and at 12 m, where they are equal, the balance is 0: the cart stops.
:::
