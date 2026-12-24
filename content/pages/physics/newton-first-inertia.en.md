---
{
  "title": "Newton's first law: inertia",
  "summary": "With zero net force, a resting object stays at rest and a moving object keeps the same velocity."
}
---
## Why bother?

A box you were pushing soon stops once you let go. So does an object need a force all the time to keep moving?

For a long time people thought so. But that idea can't explain why a puck slides so far on ice, or why a spacecraft keeps flying without burning fuel. The first law changes the baseline. **Force doesn't keep motion going; force changes motion.** With that baseline in place you can use the second law (how much it changes) and the third law (where forces come from).

## Names first

- **Force**: a push or pull that changes how an object moves. It is a vector, with size and direction, measured in newtons (N).
- **Net force**: all the forces on one object added up, directions included. 5 N to the right plus 5 N to the left is a net force of 0.
- **Newton's first law**: if the net force from outside is 0, an object at rest stays at rest and a moving object keeps moving at the same velocity (same speed, same direction).
- **Inertia**: the tendency to keep the current state of motion. The larger the mass, the larger the inertia.
- **Inertial reference frame**: an observer's point of view in which the first law holds, meaning an observer who isn't accelerating.

Think of a "default value" on a computer. If nobody changes it, it stays. The default for velocity is "unchanged", and force is the only hand that changes it.

## Step by step

The value we carry is "velocity", and the events are "a force appears or disappears".

**Scene 1, a puck on ice**: a puck slides at 2 m/s with no sideways force on it.

| t (s) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| velocity (m/s) | 2 | 2 | 2 | 2 |
| position (m) | 0 | 2 | 4 | 6 |

Net force 0 → acceleration 0 → velocity unchanged. Only when an event adds a force, such as friction, does the velocity drop.

**Scene 2, a bus braking**: a bus moving at 10 m/s slows by 2 m/s every second (a deceleration of 2 m/s²). A 0.5 kg ball sits on the floor, and there is no friction between floor and ball. So the ball feels no sideways force at all. Someone standing by the road and a passenger on the bus watch the same moments.

::: sketch
```json
{"caption": "A braking bus and a ball on its floor, seen from the road and from inside the bus", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "t = 0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 0 s", "tone": "red", "size": 22}, {"id": "h1", "type": "text", "x": 24, "y": 64, "label": "Seen from the road", "tone": "gray", "size": 18}, {"id": "road", "type": "line", "x": 30, "y": 212, "x2": 700, "y2": 212}, {"id": "tk0", "type": "text", "x": 34.8, "y": 234, "label": "0", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 209.6, "y": 234, "label": "10", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 389.6, "y": 234, "label": "20", "tone": "gray", "size": 18}, {"id": "tk30", "type": "text", "x": 569.6, "y": 234, "label": "30 m", "tone": "gray", "size": 18}, {"id": "bus", "type": "box", "x": 40, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 50, "y": 132, "label": "bus 10 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 256, "y": 132, "x2": 316, "y2": 132}, {"id": "ball", "type": "circle", "x": 76, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 76, "y": 184, "x2": 136, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 50, "y": 166, "label": "ball 10 m/s", "tone": "red", "size": 19}, {"id": "h2", "type": "text", "x": 24, "y": 280, "label": "Seen from inside the bus", "tone": "gray", "size": 18}, {"id": "ibus", "type": "box", "x": 40, "y": 300, "w": 432, "h": 90}, {"id": "front", "type": "text", "x": 486, "y": 345, "label": "front →", "tone": "gray", "size": 18}, {"id": "start", "type": "circle", "x": 112, "y": 378, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "iball", "type": "circle", "x": 112, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "fh", "type": "text", "x": 556, "y": 280, "label": "Forces on ball", "tone": "gray", "size": 18}, {"id": "fb", "type": "circle", "x": 610, "y": 345, "r": 12}, {"id": "fw", "type": "arrow", "x": 610, "y": 357, "x2": 610, "y2": 396.2}, {"id": "fn", "type": "arrow", "x": 610, "y": 333, "x2": 610, "y2": 293.8}, {"id": "fwL", "type": "text", "x": 626, "y": 376.6, "label": "4.9 N", "size": 18}, {"id": "fnL", "type": "text", "x": 626, "y": 313.4, "label": "4.9 N", "size": 18}, {"id": "f0", "type": "text", "x": 556, "y": 420, "label": "sideways 0 N", "tone": "red", "size": 18}], "note": "The moment the brakes go on. Bus and ball are both at **10 m/s**. The only forces on the ball are its weight (4.9 N down) and the floor's support (4.9 N up), so ==the sideways force is 0==.", "guess": {"ask": "Seen from the road, how far does the ball go in 1 s?", "choices": ["8 m", "9 m", "10 m"], "answer": ["10 m"]}}, {"title": "t = 1 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 1 s", "tone": "red", "size": 22}, {"id": "bus", "type": "box", "x": 202, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 212, "y": 132, "label": "bus 8 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 418, "y": 132, "x2": 466, "y2": 132}, {"id": "ball", "type": "circle", "x": 256, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 256, "y": 184, "x2": 316, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 212, "y": 166, "label": "ball 10 m/s", "tone": "red", "size": 19}, {"id": "iball", "type": "circle", "x": 148, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "rel", "type": "arrow", "x": 112, "y": 340, "x2": 148, "y2": 340, "tone": "blue"}, {"id": "relL", "type": "text", "x": 112, "y": 318, "label": "1 m forward", "tone": "blue", "size": 19}], "note": "The bus slowed to 8 m/s and covered 9 m. The ball feels no force, so it kept 10 m/s and covered **10 m**. To a passenger the ball rolled **1 m forward**.", "guess": {"ask": "At 2 s, how far ahead of its start is the ball, to a passenger?", "choices": ["2 m", "4 m", "8 m"], "answer": ["4 m"]}}, {"title": "t = 2 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 2 s", "tone": "red", "size": 22}, {"id": "bus", "type": "box", "x": 328, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 338, "y": 132, "label": "bus 6 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 544, "y": 132, "x2": 580, "y2": 132}, {"id": "ball", "type": "circle", "x": 436, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 436, "y": 184, "x2": 496, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 338, "y": 166, "label": "ball 10 m/s", "tone": "red", "size": 19}, {"id": "tr1", "type": "circle", "x": 148, "y": 378, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "iball", "type": "circle", "x": 256, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "rel", "type": "arrow", "x": 112, "y": 340, "x2": 256, "y2": 340, "tone": "blue"}, {"id": "relL", "type": "text", "x": 112, "y": 318, "label": "4 m forward", "tone": "blue", "size": 19}], "note": "Bus 16 m, ball 20 m. To a passenger the ball is **4 m** ahead. The ball's velocity arrow hasn't changed length.", "guess": {"ask": "At 3 s, what sideways force acts on the ball?", "choices": ["forward", "zero", "backward"], "answer": ["zero"]}}, {"title": "t = 3 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 3 s", "tone": "red", "size": 22}, {"id": "bus", "type": "box", "x": 418, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 428, "y": 132, "label": "bus 4 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 634, "y": 132, "x2": 658, "y2": 132}, {"id": "ball", "type": "circle", "x": 616, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 616, "y": 184, "x2": 676, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 428, "y": 166, "label": "ball 10 m/s", "tone": "red", "size": 19}, {"id": "tr2", "type": "circle", "x": 256, "y": 378, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "iball", "type": "circle", "x": 436, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "rel", "type": "arrow", "x": 112, "y": 340, "x2": 436, "y2": 340, "tone": "blue"}, {"id": "relL", "type": "text", "x": 112, "y": 318, "label": "9 m forward", "tone": "blue", "size": 19}], "note": "The bus is at 4 m/s; the ball is still at 10 m/s. To a passenger the ball is **9 m** ahead. From the road, ==the ball did nothing; the bus just slowed down==."}, {"title": "Summary", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "Summary", "size": 22}, {"id": "trL1", "type": "text", "x": 142.8, "y": 360, "label": "1", "tone": "gray", "size": 18}, {"id": "trL2", "type": "text", "x": 250.8, "y": 360, "label": "4", "tone": "gray", "size": 18}], "note": "To a passenger the ball goes 1 → 4 → 9 m, pulling ahead by 1, 3, 5 m each second. It looks like it speeds up forward with no force. What sped up (backward) was **the bus with the passenger in it**, not the ball. That's why the inside of the bus is not an inertial frame."}]}
```
:::

The top shows the view from the road; the bottom shows the view from inside the bus. Arrow lengths are proportional to speeds and to force sizes. Bottom right are the forces on the ball: the up and down forces are equal, so the net force is 0.

Following it in numbers:

```python
v_bus, v_ball, a_bus = 10.0, 10.0, -2.0   # m/s, m/s, m/s²
x_bus = x_ball = 0.0
print("t  bus v  bus x  ball x  ball seen from bus")
for t in range(4):
    print(f"{t}  {v_bus:5.1f}  {x_bus:5.1f}  {x_ball:6.1f}  {x_ball - x_bus:8.1f}")
    x_bus += v_bus * 1 + 0.5 * a_bus * 1 ** 2   # bus: 2 m/s slower every second
    v_bus += a_bus * 1
    x_ball += v_ball * 1                        # ball: no sideways force, same velocity
```

Output

```text
t  bus v  bus x  ball x  ball seen from bus
0   10.0    0.0     0.0       0.0
1    8.0    9.0    10.0       1.0
2    6.0   16.0    20.0       4.0
3    4.0   21.0    30.0       9.0
```

To the person by the road, the ball simply kept its 10 m/s, as the first law says. It was the bus that slowed down. To the passenger, the ball rolls forward with no force on it. The passenger's point of view (a decelerating bus) is not an inertial frame.

## Why it works

1. If objects "stopped" when there's no force, there would be no rule for which speed to stop at. Being at rest is just velocity 0.
2. In experiments, the less friction there is (ice, an air table), the longer and more steadily things keep going. The first law is the limit where friction goes all the way to 0. That is the gist of Galileo's inclined-plane thought experiment.
3. So when you see "the velocity changed", you can reason backwards: "some net force acted". Acceleration is where the search for a force starts.

## Where it breaks

- **"No force" is not the same as "zero net force"**: a book on a table feels gravity and the table's support. They add up to 0, which is why it stays put.
- **Accelerating observers**: inside a bus or a spinning ride, the first law seems to fail. The "lurch forward" you feel is not a real force on the ball; it is the result of the observer slowing down.
- **A change of direction is a change of velocity**: going round a circle at a steady speed changes the direction, so it is not the "same velocity" of the first law. It needs a force.

## Compared with

:::: compare
::: col
**First law (inertia)**

Speaks only about zero net force. Its answer is "velocity unchanged". A resting puck and a puck sliding at 2 m/s are the same case.
:::
::: col
**Second law (F = ma)**

When the net force isn't 0, it says in numbers how much the velocity changes per second. Put in a net force of 0 and you get the first law's answer.
:::
::::

::: fold
**If you know JavaScript**

Even if a game loop has a line that changes velocity (`vx += ax * dt`), the velocity stays the same forever while the acceleration `ax` is 0. The first law sets that default; the second law says what goes in the `ax` slot: net force ÷ mass.

```javascript
let x = 0, vx = 2;        // puck: position (m), velocity (m/s)
const ax = 0;             // no sideways force, so zero acceleration
for (let t = 1; t <= 3; t++) {
  vx += ax * 1;           // the line that changes velocity: no change if ax is 0
  x += vx * 1;
  console.log(t, x, vx);
}
```

Output

```text
1 2 2
2 4 2
3 6 2
```
:::

## Check yourself

::: check
"Throw a ball up and it rises until the force from your hand runs out." What's wrong with this explanation?

Once the ball leaves your hand, your hand exerts no force on it. The ball rises because of inertia, and the force of gravity keeps reducing its velocity until it stops and comes back down.
:::

::: check
On a train moving at a steady speed, you drop a ball. Where does it land? Explain in your own words how this differs from the bus.

Right below where you let go. A train at steady speed is an inertial frame, so the ball and the train keep the same sideways velocity. The bus was slowing down, so the ball's velocity and the bus's drifted apart.
:::

::: check
To the passenger, the ball pulls ahead by 1, 3, 5 m in successive seconds. What acceleration does the ball seem to have, and what does it match?

Its speed seems to grow by 2 m/s each second, so it looks like 2 m/s² forward. That matches the size of the bus's deceleration (2 m/s² backward), with the direction flipped. It was the passenger, not the ball, that accelerated.
:::
