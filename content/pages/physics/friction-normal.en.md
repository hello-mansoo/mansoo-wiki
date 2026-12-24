---
{
  "title": "Friction and the normal force",
  "summary": "The normal force is a surface pushing back on an object; the largest friction a surface can give is proportional to it."
}
---
## Why bother?

Push a heavy box and at first it won't budge; then suddenly it gives, and from then on it's easier to keep it moving. Why?

If you can't explain that, you can't explain why a car can't stop on ice, or how people manage to walk. Friction is an odd force: how much it holds back depends on how hard you push, and its limit is set by the normal force.

## Names first

- **Normal force**: the force a surface exerts on an object, perpendicular to the surface. Its symbol is N. It is only as large as needed to keep the object from sinking into the surface.
- **Static friction**: the force that keeps two touching surfaces from sliding. Its size is whatever is needed, from 0 up to a maximum of μ_s·N.
- **Kinetic friction**: the force between surfaces that are already sliding. Its size is a roughly constant μ_k·N, pointing against the sliding.
- **Coefficient of friction**: a number without units set by the two materials, written μ (mu). There is one for static (μ_s) and one for kinetic (μ_k), and usually μ_s is larger.

Think of a guard at a door. The guard pushes back exactly as hard as you push, until you pass the limit (μ_s·N); then the guard gives way and from then on blocks you only with a weaker force (μ_k·N).

## Step by step

A 10 kg box sits on a level floor. As example values, take μ_s = 0.5 and μ_k = 0.4 (real values depend on the materials). Gravitational acceleration is 9.8 m/s².

- normal force N = weight = 10 × 9.8 = 98 N
- maximum static friction = 0.5 × 98 = 49 N
- kinetic friction = 0.4 × 98 = 39.2 N
- state: at rest

The event is "change the push". Raise the push from 0, then ease off once the box is moving.

::: sketch
```json
{"caption": "Pushing a 10 kg box harder, then softer: friction, net force, acceleration (μ_s 0.5, μ_k 0.4)", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "0 N", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "push 0 N", "tone": "red", "size": 22}, {"id": "floor", "type": "line", "x": 40, "y": 256, "x2": 470, "y2": 256, "tone": "gray"}, {"id": "box", "type": "box", "x": 230, "y": 196, "w": 100, "h": 60, "label": "10 kg", "size": 20}, {"id": "nf", "type": "arrow", "x": 280, "y": 196, "x2": 280, "y2": 58.8}, {"id": "nfL", "type": "text", "x": 292, "y": 127.4, "label": "normal 98 N", "size": 19}, {"id": "wt", "type": "arrow", "x": 280, "y": 256, "x2": 280, "y2": 393.2}, {"id": "wtL", "type": "text", "x": 292, "y": 324.6, "label": "weight 98 N", "size": 19}, {"id": "ps", "type": "text", "x": 500, "y": 90, "label": "state: at rest", "size": 22}, {"id": "pm", "type": "text", "x": 500, "y": 135, "label": "max static 49 N", "tone": "gray", "size": 18}, {"id": "pk", "type": "text", "x": 500, "y": 165, "label": "kinetic 39.2 N", "tone": "gray", "size": 18}, {"id": "pn", "type": "text", "x": 500, "y": 230, "label": "net force 0 N", "size": 20}, {"id": "pa", "type": "text", "x": 500, "y": 270, "label": "accel. 0 m/s²", "size": 20}], "note": "Nobody is pushing. The 98 N weight and the 98 N normal force balance, so the box sits still. Friction is **0 N** too: with no push there's nothing to hold back.", "guess": {"ask": "Push with 20 N. What is the friction?", "choices": ["0 N", "20 N", "49 N"], "answer": ["20 N"]}}, {"title": "20 N", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "push 20 N", "tone": "red", "size": 22}, {"id": "push", "type": "arrow", "x": 330, "y": 216, "x2": 358, "y2": 216, "tone": "red"}, {"id": "pushL", "type": "text", "x": 342, "y": 194, "label": "20 N", "tone": "red", "size": 19}, {"id": "fr", "type": "arrow", "x": 230, "y": 244, "x2": 202, "y2": 244, "tone": "blue"}, {"id": "frL", "type": "text", "x": 80.6, "y": 282, "label": "friction 20 N", "tone": "blue", "size": 19}], "note": "Push with 20 N and friction becomes **20 N**, not its 49 N maximum. Staying at rest needs ==zero net force==, so friction is exactly as big as the push."}, {"title": "40 N", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "push 40 N", "tone": "red", "size": 22}, {"id": "push", "type": "arrow", "x": 330, "y": 216, "x2": 386, "y2": 216, "tone": "red"}, {"id": "pushL", "type": "text", "x": 342, "y": 194, "label": "40 N", "tone": "red", "size": 19}, {"id": "fr", "type": "arrow", "x": 230, "y": 244, "x2": 174, "y2": 244, "tone": "blue"}, {"id": "frL", "type": "text", "x": 80.6, "y": 282, "label": "friction 40 N", "tone": "blue", "size": 19}], "note": "Push with 40 N and friction follows to **40 N**. See the blue arrow grow to the same length as the red one?"}, {"title": "49 N, the limit", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "push 49 N", "tone": "red", "size": 22}, {"id": "push", "type": "arrow", "x": 330, "y": 216, "x2": 398.6, "y2": 216, "tone": "red"}, {"id": "pushL", "type": "text", "x": 342, "y": 194, "label": "49 N", "tone": "red", "size": 19}, {"id": "fr", "type": "arrow", "x": 230, "y": 244, "x2": 161.4, "y2": 244, "tone": "blue"}, {"id": "frL", "type": "text", "x": 80.6, "y": 282, "label": "friction 49 N", "tone": "blue", "size": 19}], "note": "49 N equals the maximum static friction. Friction just barely holds at **49 N**. This is the limit.", "guess": {"ask": "Push with 50 N. What is the friction?", "choices": ["49 N", "50 N", "39.2 N"], "answer": ["39.2 N"]}}, {"title": "50 N, slides", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "push 50 N", "tone": "red", "size": 22}, {"id": "push", "type": "arrow", "x": 330, "y": 216, "x2": 400, "y2": 216, "tone": "red"}, {"id": "pushL", "type": "text", "x": 342, "y": 194, "label": "50 N", "tone": "red", "size": 19}, {"id": "fr", "type": "arrow", "x": 230, "y": 244, "x2": 175.1, "y2": 244, "tone": "blue"}, {"id": "frL", "type": "text", "x": 61.4, "y": 282, "label": "friction 39.2 N", "tone": "blue", "size": 19}, {"id": "ps", "type": "text", "x": 500, "y": 90, "label": "state: sliding", "tone": "red", "size": 22}, {"id": "pn", "type": "text", "x": 500, "y": 230, "label": "net force +10.8 N", "size": 20}, {"id": "pa", "type": "text", "x": 500, "y": 270, "label": "accel. +1.08 m/s²", "size": 20}], "note": "50 N is past the limit. The box slips and friction ==drops to 39.2 N==. Net force 10.8 N, acceleration **+1.08 m/s²**.", "guess": {"ask": "While it slides, ease off to 45 N. Then?", "choices": ["it stops", "keeps speeding up", "goes backward"], "answer": ["keeps speeding up"]}}, {"title": "45 N", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "push 45 N", "tone": "red", "size": 22}, {"id": "push", "type": "arrow", "x": 330, "y": 216, "x2": 393, "y2": 216, "tone": "red"}, {"id": "pushL", "type": "text", "x": 342, "y": 194, "label": "45 N", "tone": "red", "size": 19}, {"id": "pn", "type": "text", "x": 500, "y": 230, "label": "net force +5.8 N", "size": 20}, {"id": "pa", "type": "text", "x": 500, "y": 270, "label": "accel. +0.58 m/s²", "size": 20}], "note": "Back off to 45 N and friction is still 39.2 N, so the box keeps speeding up (**+0.58 m/s²**), even though 45 N couldn't move it from rest. ==Same 45 N, different state, different result.=="}, {"title": "30 N", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "push 30 N", "tone": "red", "size": 22}, {"id": "push", "type": "arrow", "x": 330, "y": 216, "x2": 372, "y2": 216, "tone": "red"}, {"id": "pushL", "type": "text", "x": 342, "y": 194, "label": "30 N", "tone": "red", "size": 19}, {"id": "pn", "type": "text", "x": 500, "y": 230, "label": "net force −9.2 N", "size": 20}, {"id": "pa", "type": "text", "x": 500, "y": 270, "label": "accel. −0.92 m/s²", "size": 20}], "note": "At 30 N the 39.2 N of friction is larger: net force −9.2 N, acceleration **−0.92 m/s²**. It keeps moving but slows. Once it stops, static friction takes over again."}]}
```
:::

Every arrow's length is proportional to the size of its force. The red arrow is the push and the blue arrow is friction. On the right are the box's state, the net force and the acceleration.

```python
m, g = 10.0, 9.8           # box mass (kg), gravitational acceleration (m/s²)
mu_s, mu_k = 0.5, 0.4      # static and kinetic coefficients (example values)
N = m * g                  # level floor: normal force = weight
max_static = mu_s * N
sliding = False
for push in [0, 20, 40, 49, 50, 45, 30]:
    if not sliding and push <= max_static:
        friction = push            # static friction: holds back exactly the push
    else:
        sliding = True
        friction = mu_k * N        # kinetic friction: fixed size
    a = (push - friction) / m
    print(f"push {push:2d} N -> friction {friction:4.1f} N, acceleration {a:+.2f} m/s²,",
          "sliding" if sliding else "at rest")
```

Output

```text
push  0 N -> friction  0.0 N, acceleration +0.00 m/s², at rest
push 20 N -> friction 20.0 N, acceleration +0.00 m/s², at rest
push 40 N -> friction 40.0 N, acceleration +0.00 m/s², at rest
push 49 N -> friction 49.0 N, acceleration +0.00 m/s², at rest
push 50 N -> friction 39.2 N, acceleration +1.08 m/s², sliding
push 45 N -> friction 39.2 N, acceleration +0.58 m/s², sliding
push 30 N -> friction 39.2 N, acceleration -0.92 m/s², sliding
```

45 N can't move the box from rest (that takes 49 N), yet a box that is already moving keeps speeding up under 45 N. The same input gives different results depending on the state (at rest or sliding). The variable `sliding` in the code holds that state.

## Why it works

1. **Why static friction is "whatever is needed"**: a box at rest has zero acceleration, so by the second law friction must exactly match the push. Friction doesn't choose its own size; the condition "at rest" does.
2. **Why the maximum is proportional to N**: two surfaces touch only at tiny bumps. The harder they are pressed together (the larger N), the more real contact area there is and the more they grip. μ is that proportion, measured by experiment.
3. **Why kinetic friction is smaller**: once sliding starts, fewer contact points stay stuck together, so less force is needed to keep things moving (OpenStax §6.2). That's why it gets easier after the box gives.
4. **Walking and wheels**: your foot pushes the ground backward, and the ground's static friction pushes your foot forward. Your foot doesn't slip, so it is static friction.

## On a slope

Put the same box on a board and slowly tilt the board. The 98 N weight doesn't change, but the share pulling down along the board (98 × sinθ) grows and the normal force (98 × cosθ) shrinks. The moment the down-slope pull exceeds the maximum static friction (μ_s × N), the box slides. That happens where tanθ = μ_s.

::: sketch
```json
{"caption": "Tilting a board with a 10 kg box on it: down-slope pull, normal force, friction", "kind": "frames", "width": 760, "height": 600, "frames": [{"title": "0°", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "tilt 0°", "tone": "red", "size": 22}, {"id": "ground", "type": "line", "x": 30, "y": 380, "x2": 440, "y2": 380, "tone": "gray"}, {"id": "board", "type": "line", "x": 60, "y": 380, "x2": 460, "y2": 380}, {"id": "blk0", "type": "line", "x": 270, "y": 380, "x2": 310, "y2": 380}, {"id": "blk1", "type": "line", "x": 310, "y": 380, "x2": 310, "y2": 340}, {"id": "blk2", "type": "line", "x": 310, "y": 340, "x2": 270, "y2": 340}, {"id": "blk3", "type": "line", "x": 270, "y": 340, "x2": 270, "y2": 380}, {"id": "w", "type": "arrow", "x": 290, "y": 360, "x2": 290, "y2": 556}, {"id": "nf", "type": "arrow", "x": 290, "y": 360, "x2": 290, "y2": 164, "tone": "blue"}, {"id": "p1", "type": "text", "x": 470, "y": 80, "label": "weight 98 N", "size": 19}, {"id": "p2", "type": "text", "x": 470, "y": 118, "label": "down-slope pull 0.0 N", "tone": "gray", "size": 19}, {"id": "p3", "type": "text", "x": 470, "y": 156, "label": "normal force 98.0 N", "tone": "blue", "size": 19}, {"id": "p4", "type": "text", "x": 470, "y": 194, "label": "max static 49.0 N", "size": 19}, {"id": "p5", "type": "text", "x": 470, "y": 250, "label": "holds, friction 0.0 N", "tone": "red", "size": 20}], "note": "The board is level. The normal force (blue) equals the 98 N weight, and nothing pulls along the board, so friction is 0.", "guess": {"ask": "Tilt to 10°. What happens to the normal force?", "choices": ["stays 98 N", "drops a little", "grows"], "answer": ["drops a little"]}}, {"title": "10°", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "tilt 10°", "tone": "red", "size": 22}, {"id": "board", "type": "line", "x": 60, "y": 380, "x2": 453.9, "y2": 310.5}, {"id": "blk0", "type": "line", "x": 266.8, "y": 343.5, "x2": 306.2, "y2": 336.6}, {"id": "blk1", "type": "line", "x": 306.2, "y": 336.6, "x2": 299.3, "y2": 297.2}, {"id": "blk2", "type": "line", "x": 299.3, "y": 297.2, "x2": 259.9, "y2": 304.1}, {"id": "blk3", "type": "line", "x": 259.9, "y": 304.1, "x2": 266.8, "y2": 343.5}, {"id": "w", "type": "arrow", "x": 283, "y": 320.4, "x2": 283, "y2": 516.4}, {"id": "nf", "type": "arrow", "x": 283, "y": 320.4, "x2": 249.5, "y2": 130.3, "tone": "blue"}, {"id": "pull", "type": "arrow", "x": 283, "y": 320.4, "x2": 249.5, "y2": 326.3, "tone": "gray"}, {"id": "fr", "type": "arrow", "x": 283, "y": 320.4, "x2": 316.6, "y2": 314.5, "tone": "red"}, {"id": "p2", "type": "text", "x": 470, "y": 118, "label": "down-slope pull 17.0 N", "tone": "gray", "size": 19}, {"id": "p3", "type": "text", "x": 470, "y": 156, "label": "normal force 96.5 N", "tone": "blue", "size": 19}, {"id": "p4", "type": "text", "x": 470, "y": 194, "label": "max static 48.3 N", "size": 19}, {"id": "p5", "type": "text", "x": 470, "y": 250, "label": "holds, friction 17.0 N", "tone": "red", "size": 20}], "note": "Tilted to 10°, **17.0 N** of the weight pulls down along the board (gray). Static friction (red) holds back up the board with the same size. The normal force has dropped a little, to 96.5 N."}, {"title": "20°", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "tilt 20°", "tone": "red", "size": 22}, {"id": "board", "type": "line", "x": 60, "y": 380, "x2": 435.9, "y2": 243.2}, {"id": "blk0", "type": "line", "x": 257.3, "y": 308.2, "x2": 294.9, "y2": 294.5}, {"id": "blk1", "type": "line", "x": 294.9, "y": 294.5, "x2": 281.2, "y2": 256.9}, {"id": "blk2", "type": "line", "x": 281.2, "y": 256.9, "x2": 243.7, "y2": 270.6}, {"id": "blk3", "type": "line", "x": 243.7, "y": 270.6, "x2": 257.3, "y2": 308.2}, {"id": "w", "type": "arrow", "x": 269.3, "y": 282.5, "x2": 269.3, "y2": 478.5}, {"id": "nf", "type": "arrow", "x": 269.3, "y": 282.5, "x2": 206.3, "y2": 109.5, "tone": "blue"}, {"id": "pull", "type": "arrow", "x": 269.3, "y": 282.5, "x2": 206.3, "y2": 305.5, "tone": "gray"}, {"id": "fr", "type": "arrow", "x": 269.3, "y": 282.5, "x2": 332.3, "y2": 259.6, "tone": "red"}, {"id": "p2", "type": "text", "x": 470, "y": 118, "label": "down-slope pull 33.5 N", "tone": "gray", "size": 19}, {"id": "p3", "type": "text", "x": 470, "y": 156, "label": "normal force 92.1 N", "tone": "blue", "size": 19}, {"id": "p4", "type": "text", "x": 470, "y": 194, "label": "max static 46.0 N", "size": 19}, {"id": "p5", "type": "text", "x": 470, "y": 250, "label": "holds, friction 33.5 N", "tone": "red", "size": 20}], "note": "20°: 33.5 N pulls down; maximum static friction is 46.0 N. Still holding. ==The pull is growing while the limit shrinks.==", "guess": {"ask": "At what angle does it reach the limit?", "choices": ["22.5°", "26.57°", "45°"], "answer": ["26.57°"]}}, {"title": "26.57°, the limit", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "tilt 26.57°", "tone": "red", "size": 22}, {"id": "board", "type": "line", "x": 60, "y": 380, "x2": 417.8, "y2": 201.1}, {"id": "blk0", "type": "line", "x": 247.8, "y": 286.1, "x2": 283.6, "y2": 268.2}, {"id": "blk1", "type": "line", "x": 283.6, "y": 268.2, "x2": 265.7, "y2": 232.4}, {"id": "blk2", "type": "line", "x": 265.7, "y": 232.4, "x2": 229.9, "y2": 250.3}, {"id": "blk3", "type": "line", "x": 229.9, "y": 250.3, "x2": 247.8, "y2": 286.1}, {"id": "w", "type": "arrow", "x": 256.8, "y": 259.3, "x2": 256.8, "y2": 455.3}, {"id": "nf", "type": "arrow", "x": 256.8, "y": 259.3, "x2": 178.4, "y2": 102.5, "tone": "blue"}, {"id": "pull", "type": "arrow", "x": 256.8, "y": 259.3, "x2": 178.4, "y2": 298.5, "tone": "gray"}, {"id": "fr", "type": "arrow", "x": 256.8, "y": 259.3, "x2": 335.2, "y2": 220.1, "tone": "red"}, {"id": "p2", "type": "text", "x": 470, "y": 118, "label": "down-slope pull 43.8 N", "tone": "gray", "size": 19}, {"id": "p3", "type": "text", "x": 470, "y": 156, "label": "normal force 87.7 N", "tone": "blue", "size": 19}, {"id": "p4", "type": "text", "x": 470, "y": 194, "label": "max static 43.8 N", "size": 19}, {"id": "p5", "type": "text", "x": 470, "y": 250, "label": "holds, friction 43.8 N", "tone": "red", "size": 20}], "note": "At **26.57°**, where tanθ = 0.5, the down-slope pull and the maximum static friction are both 43.8 N. Any steeper and it can't hold.", "guess": {"ask": "Tilt further, to 30°. Then?", "choices": ["it holds", "it slides"], "answer": ["it slides"]}}, {"title": "30°, slides", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "tilt 30°", "tone": "red", "size": 22}, {"id": "board", "type": "line", "x": 60, "y": 380, "x2": 406.4, "y2": 180}, {"id": "blk0", "type": "line", "x": 241.9, "y": 275, "x2": 276.5, "y2": 255}, {"id": "blk1", "type": "line", "x": 276.5, "y": 255, "x2": 256.5, "y2": 220.4}, {"id": "blk2", "type": "line", "x": 256.5, "y": 220.4, "x2": 221.9, "y2": 240.4}, {"id": "blk3", "type": "line", "x": 221.9, "y": 240.4, "x2": 241.9, "y2": 275}, {"id": "w", "type": "arrow", "x": 249.2, "y": 247.7, "x2": 249.2, "y2": 443.7}, {"id": "nf", "type": "arrow", "x": 249.2, "y": 247.7, "x2": 164.3, "y2": 100.7, "tone": "blue"}, {"id": "pull", "type": "arrow", "x": 249.2, "y": 247.7, "x2": 164.3, "y2": 296.7, "tone": "gray"}, {"id": "fr", "type": "arrow", "x": 249.2, "y": 247.7, "x2": 308, "y2": 213.7, "tone": "red"}, {"id": "p2", "type": "text", "x": 470, "y": 118, "label": "down-slope pull 49.0 N", "tone": "gray", "size": 19}, {"id": "p3", "type": "text", "x": 470, "y": 156, "label": "normal force 84.9 N", "tone": "blue", "size": 19}, {"id": "p4", "type": "text", "x": 470, "y": 194, "label": "max static 42.4 N", "size": 19}, {"id": "p5", "type": "text", "x": 470, "y": 250, "label": "slides, friction 33.9 N", "tone": "red", "size": 20}, {"id": "p6", "type": "text", "x": 470, "y": 286, "label": "a = 1.51 m/s²", "tone": "red", "size": 20}], "note": "30°: the 49.0 N pull beats the 42.4 N limit and the box slides. Friction drops to kinetic friction (0.4 × normal force), **33.9 N**, and the acceleration is ==1.51 m/s²==."}]}
```
:::

```python
import math

m, g, mu_s, mu_k = 10.0, 9.8, 0.5, 0.4
crit = math.degrees(math.atan(mu_s))           # the angle where tanθ = μ_s
for deg in (0, 10, 20, crit, 30):
    th = math.radians(deg)
    pull = m * g * math.sin(th)                # share pulling down along the board
    N = m * g * math.cos(th)                   # normal force
    if pull <= mu_s * N + 1e-9:
        state = "holds"
    else:
        state = f"slides, a = {(pull - mu_k * N) / m:.2f} m/s²"
    print(f"{deg:5.2f} deg: down {pull:4.1f} N, N = {N:4.1f} N, max static {mu_s * N:4.1f} N -> {state}")
```

Output

```text
 0.00 deg: down  0.0 N, N = 98.0 N, max static 49.0 N -> holds
10.00 deg: down 17.0 N, N = 96.5 N, max static 48.3 N -> holds
20.00 deg: down 33.5 N, N = 92.1 N, max static 46.0 N -> holds
26.57 deg: down 43.8 N, N = 87.7 N, max static 43.8 N -> holds
30.00 deg: down 49.0 N, N = 84.9 N, max static 42.4 N -> slides, a = 1.51 m/s²
```

The `1e-9` is there to forgive the tiny rounding errors of decimal arithmetic. At 26.57° the two forces are exactly equal.

## Where it breaks

- **N need not equal the weight**: push the box at a downward slant and N grows, so the maximum static friction grows too. Pull at an upward slant and N shrinks, which makes it easier. On a slope, as above, N is less than the weight.
- **μ is an approximate model**: it changes with speed, temperature, wetness and lubrication. Rough values from OpenStax Table 6.1: rubber on dry concrete μ_s 1.0, μ_k 0.7, dropping to 0.5–0.7 and 0.3–0.5 when wet; shoes on ice 0.1 and 0.05.
- **Anti-lock braking system (ABS)**: a locked, skidding wheel switches to kinetic friction, so it grips less and you lose steering. ABS keeps the wheels rolling so they keep static friction.
- **Friction doesn't always resist motion**: the force that moves you forward when you walk, or drives a car, is friction too. Friction only opposes *slipping*.

## Check yourself

::: check
When the box is pushed with 20 N, why is friction 20 N and not 49 N? Explain in your own words.

Static friction is only as large as needed, not its maximum. For the box to stay at rest the net force must be 0, so friction equals the push: 20 N.
:::

::: check
Stack another 10 kg box on top. How hard must you push to get it moving?

N doubles to 196 N, so the maximum static friction is 0.5 × 196 = 98 N. You must push with more than 98 N.
:::

::: check
If μ_s rises from 0.5 to 1.0, how far can you tilt the board before the box slides?

Up to 45°, where tanθ = 1.0. The slipping angle depends only on μ_s, not on the mass.
:::
