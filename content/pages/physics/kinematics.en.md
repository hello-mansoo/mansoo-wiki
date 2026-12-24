---
{
  "title": "Kinematics: position, velocity, acceleration",
  "summary": "Velocity is how fast the position changes; acceleration is how fast the velocity changes."
}
---
## Why bother?

You photographed a car once a second and wrote down only where it was. From that record alone, can you tell when it was fastest, or when it was speeding up?

You can. First you need an agreed way to write motion down as numbers. Kinematics doesn't ask **why** things move (that's forces); it only records **how** they move, using three values: position, velocity and acceleration. Once those three are pinned down, you can say what changes when a force shows up later.

## Names first

- **Kinematics**: the part of physics that describes how things move using position, velocity and acceleration.
- **Position**: where something is, measured from a reference point (the origin). Its symbol is x and its unit is m. On a line, right is + and left is −, which is how a sign carries the direction.
- **Displacement**: final position minus initial position, written Δx. Δ (delta) is the symbol for "final value minus initial value".
- **Average velocity**: how much the position changed over the time taken (Δt). It is Δx ÷ Δt, in m/s.
- **Instantaneous velocity**: the average velocity when Δt shrinks almost to 0. That is the number on a car's speedometer.
- **Acceleration**: how much the velocity (v) changes per second. Its symbol is a; it is Δv ÷ Δt, in m/s².

Think of a car's odometer, speedometer and accelerator. How fast the odometer number changes shows up on the speedometer, and how fast the speedometer needle moves is the acceleration.

## Step by step

A car starts at rest and is photographed every second. At first all we know is its position.

| t (s) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| x (m) | 0 | 1 | 4 | 9 | 15 | 21 |

One rule: **take the difference of neighbouring values and divide by the time step.** Do it once to positions and you get velocities; do it once more to velocities and you get accelerations. The step is 1 s, so the difference is the rate.

::: sketch
```json
{"caption": "From a car's position every second to its velocity and acceleration", "kind": "frames", "width": 720, "height": 400, "frames": [{"title": "t = 0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 0 s", "tone": "red", "size": 22}, {"id": "track", "type": "line", "x": 40, "y": 112, "x2": 684, "y2": 112, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 64.8, "y": 134, "label": "0", "tone": "gray", "size": 18}, {"id": "tk5", "type": "text", "x": 204.8, "y": 134, "label": "5", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 339.6, "y": 134, "label": "10", "tone": "gray", "size": 18}, {"id": "tk15", "type": "text", "x": 479.6, "y": 134, "label": "15", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 619.6, "y": 134, "label": "20 m", "tone": "gray", "size": 18}, {"id": "car0", "type": "circle", "x": 70, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "hT", "type": "text", "x": 24, "y": 182, "label": "t (s)", "tone": "gray", "size": 19}, {"id": "hX", "type": "text", "x": 24, "y": 222, "label": "position x (m)", "size": 19}, {"id": "hV", "type": "text", "x": 24, "y": 262, "label": "velocity v (m/s)", "size": 19}, {"id": "hA", "type": "text", "x": 24, "y": 302, "label": "accel. a (m/s²)", "size": 19}, {"id": "t0", "type": "text", "x": 224.5, "y": 182, "label": "0", "tone": "gray", "size": 19}, {"id": "t1", "type": "text", "x": 314.5, "y": 182, "label": "1", "tone": "gray", "size": 19}, {"id": "t2", "type": "text", "x": 404.5, "y": 182, "label": "2", "tone": "gray", "size": 19}, {"id": "t3", "type": "text", "x": 494.5, "y": 182, "label": "3", "tone": "gray", "size": 19}, {"id": "t4", "type": "text", "x": 584.5, "y": 182, "label": "4", "tone": "gray", "size": 19}, {"id": "t5", "type": "text", "x": 674.5, "y": 182, "label": "5", "tone": "gray", "size": 19}, {"id": "x0", "type": "text", "x": 224.2, "y": 222, "label": "0", "tone": "red", "size": 20}], "note": "The car starts at rest at the origin (0 m). All we know is one position, so there is no velocity or acceleration yet. You need at least two photos to take a difference.", "guess": {"ask": "If it is at 1 m after 1 s, what is that second's average velocity?", "choices": ["0.5 m/s", "1 m/s", "2 m/s"], "answer": ["1 m/s"]}}, {"title": "t = 1 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 1 s", "tone": "red", "size": 22}, {"id": "car0", "type": "circle", "x": 70, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car1", "type": "circle", "x": 98, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 70, "y": 94, "x2": 98, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 70, "y": 72, "label": "+1 m", "tone": "blue", "size": 18}, {"id": "x0", "type": "text", "x": 224.2, "y": 222, "label": "0", "size": 20}, {"id": "x1", "type": "text", "x": 314.2, "y": 222, "label": "1", "tone": "red", "size": 20}, {"id": "v0", "type": "text", "x": 269.2, "y": 262, "label": "1", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (1 − 0) ÷ 1 s = 1 m/s", "tone": "red", "size": 19}], "note": "One second later it is at **1 m**. It covered 1 m in 1 s, so the average velocity over this second is (1 − 0) ÷ 1 = **1 m/s**. A velocity sits between two positions."}, {"title": "t = 2 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 2 s", "tone": "red", "size": 22}, {"id": "car1", "type": "circle", "x": 98, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car2", "type": "circle", "x": 182, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 98, "y": 94, "x2": 182, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 98, "y": 72, "label": "+3 m", "tone": "blue", "size": 18}, {"id": "x1", "type": "text", "x": 314.2, "y": 222, "label": "1", "size": 20}, {"id": "x2", "type": "text", "x": 404.2, "y": 222, "label": "4", "tone": "red", "size": 20}, {"id": "v0", "type": "text", "x": 269.2, "y": 262, "label": "1", "size": 20}, {"id": "v1", "type": "text", "x": 359.2, "y": 262, "label": "3", "tone": "red", "size": 20}, {"id": "a0", "type": "text", "x": 314.2, "y": 302, "label": "2", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (4 − 1) ÷ 1 s = 3 m/s,   a = (3 − 1) ÷ 1 s = 2 m/s²", "tone": "red", "size": 19}], "note": "Position **4 m**; average velocity over this second **3 m/s**. With two velocities we can get one acceleration: (3 − 1) ÷ 1 = ==2 m/s²==.", "guess": {"ask": "Average velocity from 2 s to 3 s? (it is at 9 m at 3 s)", "choices": ["4 m/s", "5 m/s", "9 m/s"], "answer": ["5 m/s"]}}, {"title": "t = 3 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 3 s", "tone": "red", "size": 22}, {"id": "car2", "type": "circle", "x": 182, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car3", "type": "circle", "x": 322, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 182, "y": 94, "x2": 322, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 182, "y": 72, "label": "+5 m", "tone": "blue", "size": 18}, {"id": "x2", "type": "text", "x": 404.2, "y": 222, "label": "4", "size": 20}, {"id": "x3", "type": "text", "x": 494.2, "y": 222, "label": "9", "tone": "red", "size": 20}, {"id": "v1", "type": "text", "x": 359.2, "y": 262, "label": "3", "size": 20}, {"id": "v2", "type": "text", "x": 449.2, "y": 262, "label": "5", "tone": "red", "size": 20}, {"id": "a0", "type": "text", "x": 314.2, "y": 302, "label": "2", "size": 20}, {"id": "a1", "type": "text", "x": 404.2, "y": 302, "label": "2", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (9 − 4) ÷ 1 s = 5 m/s,   a = (5 − 3) ÷ 1 s = 2 m/s²", "tone": "red", "size": 19}], "note": "Position 9 m, velocity **5 m/s**, acceleration **2 m/s²**. See the blue arrow grow by 2 m every second? The velocity is rising by 2 m/s each second."}, {"title": "t = 4 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 4 s", "tone": "red", "size": 22}, {"id": "car3", "type": "circle", "x": 322, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car4", "type": "circle", "x": 490, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 322, "y": 94, "x2": 490, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 322, "y": 72, "label": "+6 m", "tone": "blue", "size": 18}, {"id": "x3", "type": "text", "x": 494.2, "y": 222, "label": "9", "size": 20}, {"id": "x4", "type": "text", "x": 578.4, "y": 222, "label": "15", "tone": "red", "size": 20}, {"id": "v2", "type": "text", "x": 449.2, "y": 262, "label": "5", "size": 20}, {"id": "v3", "type": "text", "x": 539.2, "y": 262, "label": "6", "tone": "red", "size": 20}, {"id": "a1", "type": "text", "x": 404.2, "y": 302, "label": "2", "size": 20}, {"id": "a2", "type": "text", "x": 494.2, "y": 302, "label": "1", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (15 − 9) ÷ 1 s = 6 m/s,   a = (6 − 5) ÷ 1 s = 1 m/s²", "tone": "red", "size": 19}], "note": "Position 15 m, velocity **6 m/s**. The acceleration comes out as **1 m/s²**. That 1 is the average over a window that straddles the moment the car stopped speeding up at 3 s. ==It was really 2, then 0.==", "guess": {"ask": "If it covers another 6 m from 4 s to 5 s, the acceleration is?", "choices": ["0 m/s²", "1 m/s²", "6 m/s²"], "answer": ["0 m/s²"]}}, {"title": "t = 5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 5 s", "tone": "red", "size": 22}, {"id": "car4", "type": "circle", "x": 490, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car5", "type": "circle", "x": 658, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 490, "y": 94, "x2": 658, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 490, "y": 72, "label": "+6 m", "tone": "blue", "size": 18}, {"id": "x4", "type": "text", "x": 578.4, "y": 222, "label": "15", "size": 20}, {"id": "x5", "type": "text", "x": 668.4, "y": 222, "label": "21", "tone": "red", "size": 20}, {"id": "v3", "type": "text", "x": 539.2, "y": 262, "label": "6", "size": 20}, {"id": "v4", "type": "text", "x": 629.2, "y": 262, "label": "6", "tone": "red", "size": 20}, {"id": "a2", "type": "text", "x": 494.2, "y": 302, "label": "1", "size": 20}, {"id": "a3", "type": "text", "x": 584.2, "y": 302, "label": "0", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (21 − 15) ÷ 1 s = 6 m/s,   a = (6 − 6) ÷ 1 s = 0 m/s²", "tone": "red", "size": 19}], "note": "Position 21 m, velocity still **6 m/s**. The arrow is the same length as before and the acceleration is **0**. Constant velocity means zero acceleration."}, {"title": "Summing back", "remove": ["step", "stepL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "Backwards: sum the velocities", "size": 22}, {"id": "car5", "type": "circle", "x": 658, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "x0", "type": "text", "x": 224.2, "y": 222, "label": "0", "tone": "blue", "size": 20}, {"id": "x1", "type": "text", "x": 314.2, "y": 222, "label": "1", "tone": "blue", "size": 20}, {"id": "x2", "type": "text", "x": 404.2, "y": 222, "label": "4", "tone": "blue", "size": 20}, {"id": "x3", "type": "text", "x": 494.2, "y": 222, "label": "9", "tone": "blue", "size": 20}, {"id": "x4", "type": "text", "x": 578.4, "y": 222, "label": "15", "tone": "blue", "size": 20}, {"id": "x5", "type": "text", "x": 668.4, "y": 222, "label": "21", "tone": "blue", "size": 20}, {"id": "v4", "type": "text", "x": 629.2, "y": 262, "label": "6", "size": 20}, {"id": "a3", "type": "text", "x": 584.2, "y": 302, "label": "0", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "x = previous x + v × 1 s → 0, 1, 4, 9, 15, 21", "tone": "blue", "size": 19}], "note": "It works backwards too. Start at 0 m and add the velocities 1, 3, 5, 6, 6 m/s one second at a time, and the positions ==0, 1, 4, 9, 15, 21 m== come back exactly. Differencing and summing undo each other."}]}
```
:::

At the top is the car on its track: the red dot is where it is now, and the blue arrow is how far it went in the last second. The distance covered in one second is that second's average velocity, so the arrow's length is proportional to the velocity. In the table below, a velocity appears between each pair of positions, and an acceleration between each pair of velocities.

Here is the same calculation in code. At the end it runs backwards, adding velocities one second at a time to rebuild the positions.

```python
x = [0, 1, 4, 9, 15, 21]  # position (m) measured every second, t = 0..5 s

v = [x[i + 1] - x[i] for i in range(len(x) - 1)]  # average velocity over each 1 s (m/s)
a = [v[i + 1] - v[i] for i in range(len(v) - 1)]  # change between neighbouring velocities (m/s²)
print("average velocity:", v)
print("acceleration:", a)

back = [0]
for vi in v:
    back.append(back[-1] + vi * 1)  # position = previous position + velocity × 1 s
print("positions rebuilt from velocity:", back)
```

Output

```text
average velocity: [1, 3, 5, 6, 6]
acceleration: [2, 2, 1, 0]
positions rebuilt from velocity: [0, 1, 4, 9, 15, 21]
```

Reading it: for the first 3 seconds the velocity rose by 2 m/s every second (speeding up). After 3 s it holds at 6 m/s (zero acceleration).

## Why it works

1. Velocity is the rate of change of position; acceleration is the rate of change of velocity. It's the same operation (difference divided by time) done twice.
2. It runs the other way too. Position is the starting position plus the accumulated "velocity × time", and velocity is the starting velocity plus the accumulated "acceleration × time".
3. So the starting position, the starting velocity and the acceleration at every moment fix every later position. That's why the whole motion is solved once a force law tells you the acceleration.

## Where it breaks

- **The 1 m/s² in the middle isn't real**: the true acceleration is 2 until 3 s and 0 after. The 1 comes from the window from 2.5 s to 3.5 s, which straddles the change and averages the two. Wide steps smear out sudden changes.
- **Zero velocity can still have acceleration**: at the top of a ball's flight the velocity is 0, but the acceleration is still 9.8 m/s² downward (the gravitational acceleration at Earth's surface).
- **Negative acceleration doesn't mean slowing down**: a car moving left (−) and speeding up to the left has a negative acceleration but goes faster. Whether it slows down depends on whether velocity and acceleration have opposite signs.

## Compared with

This has the same shape as the prefix sums from coding tests. Add up an array A from the front to get the prefix-sum array S; take neighbouring differences of S and A comes back unchanged. Position plays S and velocity plays A. In the code above, `back` is the prefix sum and `v` is the difference.

::: fold
**If you know JavaScript**

`slice(1)` gives the array shifted by one place; subtract the original array position by position and you get the neighbouring differences. It's the same result as the velocity calculation in Python.

```javascript
const x = [0, 1, 4, 9, 15, 21];
console.log(x.slice(1).map((xi, i) => xi - x[i]));
```

Output

```text
[ 1, 3, 5, 6, 6 ]
```
:::

## Check yourself

::: check
The positions are 0, 2, 4, 6, 8 m, one second apart. What are the velocity and the acceleration?

The average velocity is 2 m/s in every interval. The velocity never changes, so the acceleration is 0.
:::

::: check
If the car keeps going the same way, where is it at 6 s? Give your reasoning.

After 3 s the velocity stays at 6 m/s, so the position grows by 6 m each second. At 6 s it is at 21 + 6 = 27 m.
:::

::: check
What happens to the "fake 1 m/s²" if you measure every 0.1 s instead?

The window that straddles the change shrinks to about 0.1 s, so only one entry shows an in-between value. Every other entry is 2 or 0. The finer the step, the closer you get to the instantaneous acceleration.
:::
