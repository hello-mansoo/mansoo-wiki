---
{
  "title": "Why airbags hurt less: impulse and stopping time",
  "summary": "Stopping takes the same change in momentum either way; an airbag spreads it over more time and distance, so the average force is smaller."
}
---
## Why bother?

When a car hits a wall and stops, the people inside must stop too. With or without an airbag, the result is the same: "from 50 km/h to 0". So why does an airbag mean fewer injuries?

This case shows how the link between impulse and momentum protects people. The same idea is in helmets, shoe soles, judo falls and packing material. The OpenStax §9.2 example takes the same view: in a crash the driver really collides with the seat belt and airbag rather than with the building.

## Names first

- **Momentum**: mass × velocity. Its symbol is p and its unit is kg·m/s.
- **Impulse**: average force × the time the force acts. J = F·Δt, in N·s, which is the same as kg·m/s. The impulse received equals the change in momentum.
- **Deceleration**: the size of an acceleration that slows something down. The average force on the body is mass × deceleration.
- **Stopping distance**: how much farther the body travels before its speed reaches 0.

Think of a debt of fixed size (833.3 kg·m/s of momentum). Pay it off all at once and a big sum (force) goes out in one go; spread it over many installments and each payment is small.

## Step by step

The starting state: a 60 kg torso moving forward at 50 km/h (about 13.89 m/s). Its momentum is 60 × 13.89 ≈ 833.3 kg·m/s. Assume the stopping distance is 5 cm if it hits the steering wheel directly, and 30 cm if the seat belt and airbag catch it (real values depend on the car and the crash, and should be checked against crash-test data). For simplicity, the deceleration is steady.

In time order, the event goes like this. The moment the car starts to stop (0 ms), the body keeps going forward. Right away the belt and the inflated airbag catch it, and the body slows evenly over the next 30 cm. Let's follow it every 10 ms (milliseconds, thousandths of a second).

::: sketch
```json
{"caption": "A 60 kg torso at 50 km/h stopped by belt and airbag over 30 cm, and by the steering wheel in 5 cm", "kind": "frames", "width": 840, "height": 530, "frames": [{"title": "0 ms", "add": [{"id": "gax", "type": "line", "x": 140, "y": 480, "x2": 600, "y2": 480, "tone": "gray"}, {"id": "gay", "type": "line", "x": 140, "y": 480, "x2": 140, "y2": 242.5, "tone": "gray"}, {"id": "gl", "type": "text", "x": 24, "y": 360, "label": "force (kN)", "size": 19}, {"id": "tk0", "type": "text", "x": 134.8, "y": 500, "label": "0", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 229.6, "y": 500, "label": "10", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 329.6, "y": 500, "label": "20", "tone": "gray", "size": 18}, {"id": "tk30", "type": "text", "x": 429.6, "y": 500, "label": "30", "tone": "gray", "size": 18}, {"id": "tk40", "type": "text", "x": 529.6, "y": 500, "label": "40 ms", "tone": "gray", "size": 18}, {"id": "pN", "type": "text", "x": 24, "y": 214, "label": "momentum", "size": 19}, {"id": "wheel", "type": "line", "x": 640, "y": 64, "x2": 640, "y2": 174}, {"id": "wheelL", "type": "text", "x": 652, "y": 164, "label": "wheel", "size": 19}, {"id": "body", "type": "box", "x": 168, "y": 84, "w": 132, "h": 70, "label": "torso 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 300, "y": 78, "w": 340, "h": 82, "label": "airbag", "fill": "hachure", "size": 19}, {"id": "start", "type": "line", "x": 300, "y": 162, "x2": 300, "y2": 180, "tone": "gray"}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "0 ms", "tone": "red", "size": 22}, {"id": "v", "type": "arrow", "x": 168, "y": 52, "x2": 334.7, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 344.7, "y": 52, "label": "13.89 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 250, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 414, "y": 214, "label": "833.3 kg·m/s", "size": 19}, {"id": "Fl", "type": "line", "x": 140, "y": 441.4, "x2": 572, "y2": 441.4, "tone": "gray"}, {"id": "FL", "type": "text", "x": 586, "y": 441.4, "label": "19.3 kN", "tone": "gray", "size": 18}], "note": "The car has just started to stop. The torso still moves forward at **13.89 m/s**; its momentum is 60 × 13.89 ≈ 833.3 kg·m/s. The hatched block is the airbag.", "guess": {"ask": "Torso speed 10 ms later?", "choices": ["13.89 m/s", "10.67 m/s", "6.94 m/s"], "answer": ["10.67 m/s"]}}, {"title": "10 ms", "add": [{"id": "body", "type": "box", "x": 290.8, "y": 84, "w": 132, "h": 70, "label": "torso 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 422.8, "y": 78, "w": 217.2, "h": 82, "label": "airbag", "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "10 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 422.8, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "12.3 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 290.8, "y": 52, "x2": 418.9, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 428.9, "y": 52, "label": "10.67 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 192.1, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 356.1, "y": 214, "label": "640.4 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 100, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "impulse 192.9 N·s", "tone": "red", "size": 19}], "note": "10 ms of an average 19.3 kN push. The impulse, 19.3 kN × 10 ms ≈ **192.9 N·s**, takes that much momentum away: ==640.4 kg·m/s== left. The torso has moved 12.3 cm."}, {"title": "20 ms", "add": [{"id": "body", "type": "box", "x": 381.5, "y": 84, "w": 132, "h": 70, "label": "torso 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 513.5, "y": 78, "w": 126.5, "h": 82, "label": "airbag", "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "20 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 513.5, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "21.3 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 381.5, "y": 52, "x2": 471, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 481, "y": 52, "label": "7.46 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 134.3, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 298.3, "y": 214, "label": "447.5 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 200, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "impulse 385.8 N·s", "tone": "red", "size": 19}], "note": "At 20 ms: speed 7.46 m/s, momentum **447.5**. The red area grows by the same width each step and the momentum bar shrinks by the same length.", "guess": {"ask": "Impulse received by 30 ms?", "choices": ["578.7 N·s", "640.4 N·s", "833.3 N·s"], "answer": ["578.7 N·s"]}}, {"title": "30 ms", "add": [{"id": "body", "type": "box", "x": 440, "y": 84, "w": 132, "h": 70, "label": "torso 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 572, "y": 78, "w": 68, "h": 82, "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "30 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 572, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "27.2 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 440, "y": 52, "x2": 490.9, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 500.9, "y": 52, "label": "4.24 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 76.4, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 240.4, "y": 214, "label": "254.6 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 300, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "impulse 578.7 N·s", "tone": "red", "size": 19}], "note": "By 30 ms the impulse received is **578.7 N·s**, with 254.6 left. As the airbag gives way, the torso has come 27.2 cm forward."}, {"title": "40 ms", "add": [{"id": "body", "type": "box", "x": 466.4, "y": 84, "w": 132, "h": 70, "label": "torso 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 598.4, "y": 78, "w": 41.6, "h": 82, "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "40 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 598.4, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "29.8 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 466.4, "y": 52, "x2": 478.7, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 488.7, "y": 52, "label": "1.03 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 18.5, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 182.5, "y": 214, "label": "61.7 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 400, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "impulse 771.6 N·s", "tone": "red", "size": 19}], "note": "At 40 ms the speed is 1.03 m/s, nearly stopped. Impulse received **771.6 N·s**; the torso has moved 29.8 cm.", "guess": {"ask": "When does it stop completely?", "choices": ["40.0 ms", "43.2 ms", "50.0 ms"], "answer": ["43.2 ms"]}}, {"title": "43.2 ms, stopped", "remove": ["v", "pB"], "add": [{"id": "body", "type": "box", "x": 468, "y": 84, "w": 132, "h": 70, "label": "torso 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 600, "y": 78, "w": 40, "h": 82, "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "43.2 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 600, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "30.0 cm", "tone": "gray", "size": 18}, {"id": "vL", "type": "text", "x": 468, "y": 52, "label": "stopped 0 m/s", "tone": "blue", "size": 20}, {"id": "pV", "type": "text", "x": 164, "y": 214, "label": "0 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 432, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "impulse 833.3 N·s", "tone": "red", "size": 19}], "note": "At 43.2 ms the momentum is **0**: stopped. The impulse received equals the starting momentum, ==833.3 kg·m/s==. The torso moved 30 cm.", "guess": {"ask": "Stopped by the wheel in 5 cm. Average force?", "choices": ["19.3 kN", "38.6 kN", "115.7 kN"], "answer": ["115.7 kN"]}}, {"title": "Steering wheel", "remove": ["bag", "start", "moved", "movedL", "Fl", "FL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "No airbag: into the wheel", "tone": "red", "size": 22}, {"id": "body", "type": "box", "x": 508, "y": 84, "w": 132, "h": 70, "label": "torso 60 kg", "size": 18}, {"id": "vL", "type": "text", "x": 428, "y": 52, "label": "stopped in 5 cm, 7.2 ms", "tone": "blue", "size": 20}, {"id": "soft", "type": "box", "x": 140, "y": 441.4, "w": 432, "h": 38.6, "tone": "gray", "fill": "solid"}, {"id": "area", "type": "box", "x": 140, "y": 248.5, "w": 72, "h": 231.5, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 226, "y": 260.5, "label": "115.7 kN × 7.2 ms ≈ 833.3 N·s", "tone": "red", "size": 19}, {"id": "sL", "type": "text", "x": 236, "y": 417.4, "label": "19.3 kN × 43.2 ms ≈ 833.3 N·s", "tone": "gray", "size": 18}], "note": "No airbag, stopped by the wheel in 5 cm: the same 833.3 N·s must arrive in **7.2 ms**, so the average force is ==115.7 kN==. The gray and red areas are equal; the red one is 6 times taller."}]}
```
:::

At the top are the torso and the airbag; the blue arrow is the body's velocity. The middle bar is the momentum left, and the red area in the graph below is the impulse received so far.

```python
m = 60.0                    # torso mass (kg): assumed
v0 = 50 / 3.6               # 50 km/h in m/s
for name, d in (("hits the wheel", 0.05), ("belt + airbag", 0.30)):   # stopping distance (m): assumed
    a = v0 ** 2 / (2 * d)   # with steady deceleration, v0² = 2·a·d
    t = v0 / a              # time to stop
    F = m * a               # average force, same as change in momentum ÷ time
    print(f"{name}: distance {d * 100:.0f} cm, time {t * 1000:.1f} ms, average force {F / 1000:.1f} kN"
          f" ({F / (m * 9.8):.0f} times body weight)")
print("change in momentum:", round(m * v0, 1), "kg·m/s")

a = v0 ** 2 / (2 * 0.30)    # follow the airbag case 10 ms at a time
for ms in (0, 10, 20, 30, 40):
    t = ms / 1000
    v = v0 - a * t
    x = v0 * t - a * t ** 2 / 2
    print(f"{ms:2d} ms: speed {v:5.2f} m/s, momentum {m * v:5.1f}, moved {x * 100:4.1f} cm, impulse so far {m * (v0 - v):5.1f}")
```

Output

```text
hits the wheel: distance 5 cm, time 7.2 ms, average force 115.7 kN (197 times body weight)
belt + airbag: distance 30 cm, time 43.2 ms, average force 19.3 kN (33 times body weight)
change in momentum: 833.3 kg·m/s
 0 ms: speed 13.89 m/s, momentum 833.3, moved  0.0 cm, impulse so far   0.0
10 ms: speed 10.67 m/s, momentum 640.4, moved 12.3 cm, impulse so far 192.9
20 ms: speed  7.46 m/s, momentum 447.5, moved 21.3 cm, impulse so far 385.8
30 ms: speed  4.24 m/s, momentum 254.6, moved 27.2 cm, impulse so far 578.7
40 ms: speed  1.03 m/s, momentum  61.7, moved 29.8 cm, impulse so far 771.6
```

Momentum and impulse are in kg·m/s. The momentum drains evenly, 192.9 every 10 ms, and reaches 0 at 43.2 ms. Both cases lose the same 833.3 kg·m/s in the end. The only difference is whether it goes in 7.2 ms or is spread over 43.2 ms.

## Why it works

1. The outcome, stopping, is fixed, so the change in momentum (833.3 kg·m/s) is fixed too. An airbag can't change it.
2. Impulse = average force × time, so making the time 6 times longer makes the average force 6 times smaller (115.7 kN → 19.3 kN).
3. Distance tells the same story. Average force × stopping distance = kinetic energy (½ × 60 × 13.89² ≈ 5.8 kJ), so 6 times the distance means a sixth of the force.
4. An airbag catches the body over a wide surface, so the force isn't concentrated at one point. The same force spread wide does less damage.

## Where it breaks

- **The seat belt comes first**: an airbag is a supplement designed around a belted occupant. An unbelted body thrown forward can meet the inflating airbag too close.
- **Too close is dangerous**: an airbag has to inflate in a very short time, so the force of inflating is itself large. Sitting right up against the wheel, or putting a child in the front seat, can lead to injury from it. Check recommended distances and age rules in your country's official road-safety guidance.
- **The numbers are a model**: the calculation assumes steady deceleration and gives averages. Real forces start small and rise sharply in the middle, so the peak force is higher than the average.
- **The whole body doesn't stop together**: the head and neck stop later than the torso and take large forces of their own. That's what head restraints are for.

## Check yourself

::: check
What's inaccurate about "an airbag absorbs the impact and reduces your momentum"?

An airbag can't reduce the change in momentum: stopping still means losing 833.3 kg·m/s. What it reduces is the average force while that change happens, and it does so by stretching the time and distance.
:::

::: check
If the stopping distance could go from 30 cm to 60 cm, what happens to the average force and the time?

Twice the distance halves the average force, to about 9.6 kN. The time doubles too, to about 86 ms.
:::

::: check
Redraw it without looking: on a force–time graph, draw the "wheel" and "airbag" cases as rectangles and say why their areas are equal.

The wheel is 7.2 ms wide and 115.7 kN tall; the airbag is 43.2 ms wide and 19.3 kN tall. The area is the impulse, and both must equal the change in momentum needed to stop, 833.3 kg·m/s, so the areas match.
:::
