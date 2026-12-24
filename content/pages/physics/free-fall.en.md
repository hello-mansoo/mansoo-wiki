---
{
  "title": "Motion with constant acceleration · Free fall",
  "summary": "When acceleration is constant, speed grows in step with time and the distance fallen grows with time squared."
}
---
## Why bother?

Let go of a ball from a 19.6 m rooftop. How many seconds until it hits the ground, and how fast is it going then?

You'd like to use "distance = speed × time", but a falling ball gets faster every moment. Which moment's speed would you multiply by? If the speed changes **at a steady rate**, though, the story changes: a few rules give the exact speed and position at every moment.

A fall with no air resistance is exactly that case. Projectiles, braking distances and a game character's jump all use the same rules.

## Names first

- **Acceleration**: how much the speed changes in one second. Its unit is m/s² (metres per second squared); read it as "the speed changes by this many m/s each second".
- **Motion with constant acceleration**: motion whose acceleration does not change over time.
- **Free fall**: falling under gravity alone, with no air resistance or friction (the definition in OpenStax §3.5).
- **Acceleration due to gravity (symbol g)**: the size of a freely falling object's acceleration. This page uses 9.8 m/s², meaning "1 second of falling adds 9.8 m/s of downward speed".
- **Standard acceleration of gravity**: the agreed value 9.80665 m/s² (NIST CODATA, an exact defined value). The real value at a given place differs a little.

Symbols, too: elapsed time t, starting speed v₀ ("v-nought"), speed after t seconds v, distance covered in those t seconds d, and acceleration a. Constant-acceleration motion is solved by three equations.

- v = v₀ + a·t: the speed changes by the acceleration every second.
- d = v₀·t + ½·a·t²: distance is "average speed × time".
- v² = v₀² + 2·a·d: the first two with time eliminated.

Think of a car with the accelerator held perfectly steady. The speedometer needle climbs the same amount every second. Because it climbs evenly, the distance covered equals driving the whole time at the speed halfway between the start and the end.

## Where we start

We let go of a ball from a 19.6 m rooftop. We call **downward positive**, so speed and distance both come out positive and easy to read.

| Time | Speed | Distance fallen | Height left |
|---|---|---|---|
| 0 s | 0 m/s | 0 m | 19.6 m |

The one thing that never changes is the acceleration: 9.8 m/s², the acceleration due to gravity. The event is "0.5 s passes", and it happens four times.

## Step by step

Every 0.5 s, two rules update the state.

1. **Speed**: add the increase (9.8 × 0.5 = 4.9 m/s) to the current speed.
2. **Distance**: the distance covered in this half second is (speed at the start + speed at the end) ÷ 2 × 0.5.

::: sketch
```json
{"caption": "A ball dropped from 19.6 m, photographed every 0.5 s, with its velocity arrow", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "t = 0.0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 0.0 s", "tone": "red", "size": 22}, {"id": "gnote", "type": "text", "x": 309.4, "y": 30, "label": "acceleration 9.8 m/s², always", "tone": "mute", "size": 18}, {"id": "bld", "type": "box", "x": 40, "y": 80, "w": 80, "h": 294, "label": "19.6 m", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "ground", "type": "line", "x": 30, "y": 374, "x2": 312, "y2": 374}, {"id": "ledge", "type": "line", "x": 120, "y": 80, "x2": 139, "y2": 80, "tone": "gray"}, {"id": "vhead", "type": "text", "x": 330, "y": 58, "label": "speed (m/s, downward)", "tone": "mute", "size": 18}, {"id": "vbase", "type": "line", "x": 330, "y": 104, "x2": 620, "y2": 104, "tone": "gray"}, {"id": "b0", "type": "circle", "x": 150, "y": 71, "r": 9, "tone": "red", "fill": "solid"}, {"id": "tl0", "type": "text", "x": 345.1, "y": 86, "label": "0.0 s", "size": 18}, {"id": "vl0", "type": "text", "x": 360.8, "y": 122, "label": "0", "tone": "red", "size": 18}, {"id": "ground_t", "type": "text", "x": 250, "y": 396, "label": "ground", "tone": "mute", "size": 18}], "note": "The moment you let go. The speed is **0**, but the acceleration is already 9.8 m/s²: the speed will grow by 9.8 m/s every second.", "guess": {"ask": "What is the speed 0.5 s later?", "choices": ["2.45 m/s", "4.9 m/s", "9.8 m/s"], "answer": ["4.9 m/s"]}}, {"title": "t = 0.5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 0.5 s", "tone": "red", "size": 22}, {"id": "b0", "type": "circle", "x": 150, "y": 71, "r": 9, "tone": "gray"}, {"id": "tl0", "type": "text", "x": 345.1, "y": 86, "label": "0.0 s", "tone": "gray", "size": 18}, {"id": "vl0", "type": "text", "x": 360.8, "y": 122, "label": "0", "tone": "gray", "size": 18}, {"id": "b1", "type": "circle", "x": 150, "y": 89.4, "r": 9, "tone": "red", "fill": "solid"}, {"id": "tl1", "type": "text", "x": 400.1, "y": 86, "label": "0.5 s", "size": 18}, {"id": "v1", "type": "arrow", "x": 421, "y": 104, "x2": 421, "y2": 162.8, "tone": "red"}, {"id": "vl1", "type": "text", "x": 407.9, "y": 180.8, "label": "4.9", "tone": "red", "size": 18}, {"id": "g1", "type": "line", "x": 184, "y": 81.5, "x2": 184, "y2": 96.9, "tone": "red"}, {"id": "gl1", "type": "text", "x": 194, "y": 89.2, "label": "1.225 m", "tone": "red", "size": 18}], "note": "The speed is now 0 + 9.8 × 0.5 = **4.9 m/s**. The average speed over this half second was (0 + 4.9) ÷ 2 = 2.45 m/s, so the ball fell ==1.225 m==.", "guess": {"ask": "How many times 1.225 m does it fall in the next 0.5 s?", "choices": ["2×", "3×", "4×"], "answer": ["3×"]}}, {"title": "t = 1.0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.0 s", "tone": "red", "size": 22}, {"id": "b1", "type": "circle", "x": 150, "y": 89.4, "r": 9, "tone": "gray"}, {"id": "tl1", "type": "text", "x": 400.1, "y": 86, "label": "0.5 s", "tone": "gray", "size": 18}, {"id": "v1", "type": "arrow", "x": 421, "y": 104, "x2": 421, "y2": 162.8, "tone": "gray"}, {"id": "vl1", "type": "text", "x": 407.9, "y": 180.8, "label": "4.9", "tone": "gray", "size": 18}, {"id": "g1", "type": "line", "x": 184, "y": 81.5, "x2": 184, "y2": 96.9, "tone": "gray"}, {"id": "gl1", "type": "text", "x": 194, "y": 89.2, "label": "1.225 m", "tone": "gray", "size": 18}, {"id": "b2", "type": "circle", "x": 150, "y": 144.5, "r": 9, "tone": "red", "fill": "solid"}, {"id": "tl2", "type": "text", "x": 455.1, "y": 86, "label": "1.0 s", "size": 18}, {"id": "v2", "type": "arrow", "x": 476, "y": 104, "x2": 476, "y2": 221.6, "tone": "red"}, {"id": "vl2", "type": "text", "x": 462.9, "y": 239.6, "label": "9.8", "tone": "red", "size": 18}, {"id": "g2", "type": "line", "x": 184, "y": 99.9, "x2": 184, "y2": 152, "tone": "red"}, {"id": "gl2", "type": "text", "x": 194, "y": 125.9, "label": "3.675 m", "tone": "red", "size": 18}], "note": "The speed is 9.8 m/s. This interval's average speed (7.35 m/s) is three times the last one, so the ball fell **3.675 m**. Twice the time, but ==four times== the distance (4.9 m).", "guess": {"ask": "How far has it fallen in total by t = 1.5 s?", "choices": ["7.35 m", "9.8 m", "11.025 m"], "answer": ["11.025 m"]}}, {"title": "t = 1.5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.5 s", "tone": "red", "size": 22}, {"id": "b2", "type": "circle", "x": 150, "y": 144.5, "r": 9, "tone": "gray"}, {"id": "tl2", "type": "text", "x": 455.1, "y": 86, "label": "1.0 s", "tone": "gray", "size": 18}, {"id": "v2", "type": "arrow", "x": 476, "y": 104, "x2": 476, "y2": 221.6, "tone": "gray"}, {"id": "vl2", "type": "text", "x": 462.9, "y": 239.6, "label": "9.8", "tone": "gray", "size": 18}, {"id": "g2", "type": "line", "x": 184, "y": 99.9, "x2": 184, "y2": 152, "tone": "gray"}, {"id": "gl2", "type": "text", "x": 194, "y": 125.9, "label": "3.675 m", "tone": "gray", "size": 18}, {"id": "b3", "type": "circle", "x": 150, "y": 236.4, "r": 9, "tone": "red", "fill": "solid"}, {"id": "tl3", "type": "text", "x": 510.1, "y": 86, "label": "1.5 s", "size": 18}, {"id": "v3", "type": "arrow", "x": 531, "y": 104, "x2": 531, "y2": 280.4, "tone": "red"}, {"id": "vl3", "type": "text", "x": 512.6, "y": 298.4, "label": "14.7", "tone": "red", "size": 18}, {"id": "g3", "type": "line", "x": 184, "y": 155, "x2": 184, "y2": 243.9, "tone": "red"}, {"id": "gl3", "type": "text", "x": 194, "y": 199.4, "label": "6.125 m", "tone": "red", "size": 18}], "note": "Speed 14.7 m/s, distance fallen 1.225 × 9 = **11.025 m**. Three times the time gives 3² = 9 times the distance. The interval distances grew 1.225 → 3.675 → 6.125 m.", "guess": {"ask": "How fast is it going when it hits the ground?", "choices": ["14.7 m/s", "19.6 m/s", "24.5 m/s"], "answer": ["19.6 m/s"]}}, {"title": "t = 2.0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 2.0 s", "tone": "red", "size": 22}, {"id": "b3", "type": "circle", "x": 150, "y": 236.4, "r": 9, "tone": "gray"}, {"id": "tl3", "type": "text", "x": 510.1, "y": 86, "label": "1.5 s", "tone": "gray", "size": 18}, {"id": "v3", "type": "arrow", "x": 531, "y": 104, "x2": 531, "y2": 280.4, "tone": "gray"}, {"id": "vl3", "type": "text", "x": 512.6, "y": 298.4, "label": "14.7", "tone": "gray", "size": 18}, {"id": "g3", "type": "line", "x": 184, "y": 155, "x2": 184, "y2": 243.9, "tone": "gray"}, {"id": "gl3", "type": "text", "x": 194, "y": 199.4, "label": "6.125 m", "tone": "gray", "size": 18}, {"id": "b4", "type": "circle", "x": 150, "y": 365, "r": 9, "tone": "red", "fill": "solid"}, {"id": "tl4", "type": "text", "x": 565.1, "y": 86, "label": "2.0 s", "size": 18}, {"id": "v4", "type": "arrow", "x": 586, "y": 104, "x2": 586, "y2": 339.2, "tone": "red"}, {"id": "vl4", "type": "text", "x": 567.6, "y": 357.2, "label": "19.6", "tone": "red", "size": 18}, {"id": "g4", "type": "line", "x": 184, "y": 246.9, "x2": 184, "y2": 372.5, "tone": "red"}, {"id": "gl4", "type": "text", "x": 194, "y": 309.7, "label": "8.575 m", "tone": "red", "size": 18}], "note": "The ball has fallen **19.6 m** and hits the ground at 19.6 m/s, about 70.6 km/h. The formula ½ × 9.8 × 2² = 19.6 m agrees.", "guess": {"ask": "What is the ratio of the four interval distances?", "choices": ["1 : 2 : 3 : 4", "1 : 3 : 5 : 7", "1 : 4 : 9 : 16"], "answer": ["1 : 3 : 5 : 7"]}}, {"title": "all at once", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "All at once", "size": 22}, {"id": "b0", "type": "circle", "x": 150, "y": 71, "r": 9}, {"id": "tl0", "type": "text", "x": 345.1, "y": 86, "label": "0.0 s", "size": 18}, {"id": "vl0", "type": "text", "x": 360.8, "y": 122, "label": "0", "size": 18}, {"id": "b1", "type": "circle", "x": 150, "y": 89.4, "r": 9}, {"id": "tl1", "type": "text", "x": 400.1, "y": 86, "label": "0.5 s", "size": 18}, {"id": "v1", "type": "arrow", "x": 421, "y": 104, "x2": 421, "y2": 162.8}, {"id": "vl1", "type": "text", "x": 407.9, "y": 180.8, "label": "4.9", "size": 18}, {"id": "g1", "type": "line", "x": 184, "y": 81.5, "x2": 184, "y2": 96.9, "tone": "blue"}, {"id": "gl1", "type": "text", "x": 194, "y": 89.2, "label": "1.225 m  ×1", "tone": "blue", "size": 18}, {"id": "b2", "type": "circle", "x": 150, "y": 144.5, "r": 9}, {"id": "tl2", "type": "text", "x": 455.1, "y": 86, "label": "1.0 s", "size": 18}, {"id": "v2", "type": "arrow", "x": 476, "y": 104, "x2": 476, "y2": 221.6}, {"id": "vl2", "type": "text", "x": 462.9, "y": 239.6, "label": "9.8", "size": 18}, {"id": "g2", "type": "line", "x": 184, "y": 99.9, "x2": 184, "y2": 152, "tone": "blue"}, {"id": "gl2", "type": "text", "x": 194, "y": 125.9, "label": "3.675 m  ×3", "tone": "blue", "size": 18}, {"id": "b3", "type": "circle", "x": 150, "y": 236.4, "r": 9}, {"id": "tl3", "type": "text", "x": 510.1, "y": 86, "label": "1.5 s", "size": 18}, {"id": "v3", "type": "arrow", "x": 531, "y": 104, "x2": 531, "y2": 280.4}, {"id": "vl3", "type": "text", "x": 512.6, "y": 298.4, "label": "14.7", "size": 18}, {"id": "g3", "type": "line", "x": 184, "y": 155, "x2": 184, "y2": 243.9, "tone": "blue"}, {"id": "gl3", "type": "text", "x": 194, "y": 199.4, "label": "6.125 m  ×5", "tone": "blue", "size": 18}, {"id": "b4", "type": "circle", "x": 150, "y": 365, "r": 9}, {"id": "v4", "type": "arrow", "x": 586, "y": 104, "x2": 586, "y2": 339.2}, {"id": "vl4", "type": "text", "x": 567.6, "y": 357.2, "label": "19.6", "size": 18}, {"id": "g4", "type": "line", "x": 184, "y": 246.9, "x2": 184, "y2": 372.5, "tone": "blue"}, {"id": "gl4", "type": "text", "x": 194, "y": 309.7, "label": "8.575 m  ×7", "tone": "blue", "size": 18}], "note": "The velocity arrow grew by **the same length (4.9 m/s)** each time, while the gaps between the balls opened up as ==1 : 3 : 5 : 7==. Speed is proportional to time; distance to time squared."}]}
```
:::

On the left are the ball's positions every 0.5 s (earlier ones in gray); on the right, the velocity arrow at each moment. Arrow length is proportional to speed, and the gap between balls to the distance fallen in that half second.

Here is the same process in code, next to a wrong rule that uses only the speed at the start of each step.

```python
g = 9.8   # acceleration due to gravity (m/s²)
dt = 0.5  # time step (s)

t, v, d = 0.0, 0.0, 0.0     # time, downward speed, distance fallen
naive = 0.0                 # wrong rule: uses only the speed at the start of each step
print("t     v      d       this step  naive d")
for _ in range(4):
    v_new = v + g * dt                 # speed rule: +4.9 m/s every 0.5 s
    step = (v + v_new) / 2 * dt        # distance rule: average speed × time
    naive += v * dt
    t, v, d = t + dt, v_new, d + step
    print(f"{t:.1f}  {v:5.2f}  {d:6.3f}  {step:6.3f}     {naive:6.3f}")
print("formula ½gt² (t=2):", round(0.5 * g * 2 ** 2, 3))
```

Output

```text
t     v      d       this step  naive d
0.5   4.90   1.225   1.225      0.000
1.0   9.80   4.900   3.675      2.450
1.5  14.70  11.025   6.125      7.350
2.0  19.60  19.600   8.575     14.700
formula ½gt² (t=2): 19.6
```

The correct rule reaches exactly 19.6 m at 2 s, which is the ground. The wrong rule stops at 14.7 m and claims the ball is still in the air.

## Why it works

1. With constant acceleration, speed grows by the same amount in each equal stretch of time. Plotted against time, speed is a straight line.
2. The average of something growing in a straight line is halfway between its start and end. So "(start speed + end speed) ÷ 2 × time" is **exact, not an estimate**.
3. Starting from rest, the average speed from 0 to t seconds is ½gt. Multiply by the time and you get the distance fallen: d = ½gt². That is why distance grows with the square of time.
4. The interval average speeds are 2.45, 7.35, 12.25 and 17.15 m/s, rising by 4.9 each time. Times 0.5, the interval distances are in the odd ratio 1 : 3 : 5 : 7.
5. The code's "naive d" uses only the starting speed of each step, so it misses the speed gained along the way. That is why it always falls short.

::: why
Why do a heavy ball and a light one fall with the same acceleration? Weight (the pull) is proportional to mass, and so is how hard it is to change the speed (inertia). Divide force by mass and the mass cancels, leaving only the acceleration due to gravity.
:::

## Where it breaks

- **Air resistance**: in reality, the faster you go, the harder the air pushes back, so the acceleration shrinks. Eventually you reach a speed that no longer grows, the terminal velocity. Feathers and paper feel this strongly. In 1971 on the Moon, astronaut David R. Scott dropped a hammer and a feather together to show that without air they fall together (OpenStax §3.5, figure caption).
- **The acceleration due to gravity varies by place**: about 9.78 to 9.83 m/s² depending on latitude, altitude and local geology (OpenStax §3.5). Far above the Earth it shrinks with the square of the distance from the Earth's centre.
- **Signs when you throw upward**: with up as positive, the acceleration is −9.8 m/s². Throw a ball up at 9.8 m/s and after 1 s its speed is 0; it stops at 4.9 m and falls back. At the top the speed is 0, but the acceleration is still −9.8 m/s². "At the top the acceleration is zero too" is a classic exam mistake.
- **Simulations with big steps**: using only the start speed undershoots, using only the end speed overshoots (see below). The averaging formula is exact only while the acceleration is constant.

## Compared with

When a computer imitates motion, it cuts time into small steps and updates one step at a time. Which moment's speed you move the position with changes the answer.

:::: compare
::: col
**Move with the starting speed**

This is the explicit Euler method. Move the position with the old speed first, then update the speed. Four steps of 0.5 s give 14.7 m at 2 s: too short.
:::
::: col
**Move with the ending speed**

This is the semi-implicit Euler method. Update the speed first, then move the position with the new speed. Same steps: 24.5 m at 2 s, too far.
:::
::::

The exact 19.6 m is the average of the two. Games use tiny steps like 1/60 s, so the error is just too small to notice. It is the same kind of error as a large learning rate in gradient descent overshooting in one jump.

::: fold
**If you know JavaScript**

The "speed first, then position" order you see in game loops is semi-implicit Euler. Running both orders with the same 0.5 s step:

```javascript
const g = 9.8, dt = 0.5;
let v1 = 0, y1 = 0;   // move with the ending speed (the usual game-loop order)
let v2 = 0, y2 = 0;   // move with the starting speed
for (let i = 0; i < 4; i++) {
  v1 += g * dt;  y1 += v1 * dt;   // speed first, then position with the new speed
  y2 += v2 * dt; v2 += g * dt;    // position first, with the old speed
}
console.log(y1.toFixed(3), y2.toFixed(3), ((y1 + y2) / 2).toFixed(3));
```

Output

```text
24.500 14.700 19.600
```
:::

## Check yourself

::: check
Drop a ball from 4.9 m. After how many seconds does it land, and how fast is it going then?

Solving 4.9 = ½ × 9.8 × t² gives t² = 1, so 1 second. The speed is 9.8 × 1 = 9.8 m/s.
:::

::: check
If the time doubles, how many times bigger do the speed and the distance fallen get? Explain why in your own words.

Speed is proportional to time, so 2 times. Distance is average speed (2 times) × time (2 times), so 4 times.
:::

::: check
Rebuild it without looking: fill in the falling table (time, speed, distance fallen) every 0.5 s up to 2 s. What rule fills the distance column?

Add 4.9 to the speed each step, and add "interval average speed × 0.5" to the distance. The distances are 0, 1.225, 4.9, 11.025 and 19.6 m.
:::
