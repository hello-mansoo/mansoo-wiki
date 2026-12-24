---
{
  "title": "Projectile motion",
  "summary": "A thrown object moves sideways at a constant speed and falls freely up and down, and the two motions run independently."
}
---
## Why bother?

From a rooftop you throw one ball sideways and simply let go of another. Which one hits the ground first?

Basketballs, jets of water and cannonballs fly along curved paths. Handling the curve all at once is hard. But split the motion into **sideways** and **up-down**, and each direction becomes a simple motion you already know (constant speed, free fall). This is where you first meet the idea "a hard 2D motion = two easy 1D motions".

## Names first

- **Projectile motion**: motion after something is thrown, with gravity as the only force. This page ignores air resistance.
- **Projectile**: the thing flying that way.
- **Trajectory**: the path it takes. Without air resistance it is a parabola.
- **Horizontal and vertical components**: the sideways and up-down parts of the velocity, written vₓ ("v x") and v_y ("v y").
- **Range**: how far it goes sideways before coming back down to the height it started from.
- **Launch angle**: the angle between the starting velocity and the horizontal, written θ (theta).
- **Gravitational acceleration (g)**: this page uses g = 9.8 m/s².

Think of two shadows. At noon the ball's shadow on the ground glides along at a steady speed, while its shadow on a side wall moves just like a dropped ball.

## Step by step

From a 19.6 m roof, throw a ball **sideways at 5 m/s**. Take down as +. The starting state:

- 0 m across, 0 m fallen
- vₓ = 5 m/s, v_y = 0 m/s
- sideways acceleration 0, downward acceleration 9.8 m/s²

Every 0.5 s, apply each direction's rule separately. Sideways: "2.5 m (= 5 × 0.5) further across". Downward: exactly free fall. For comparison, a second ball is simply dropped beside the building.

::: sketch
```json
{"caption": "A ball thrown sideways at 5 m/s from a 19.6 m roof, and one just dropped, every 0.5 s", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "t = 0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 0.0 s", "tone": "red", "size": 22}, {"id": "bld", "type": "box", "x": 40, "y": 80, "w": 77, "h": 313.6, "label": "19.6 m", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "ground", "type": "line", "x": 30, "y": 393.6, "x2": 360, "y2": 393.6}, {"id": "tk0", "type": "text", "x": 134.8, "y": 415.6, "label": "0", "tone": "gray", "size": 18}, {"id": "tk5", "type": "text", "x": 214.8, "y": 415.6, "label": "5", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 289.6, "y": 415.6, "label": "10 m", "tone": "gray", "size": 18}, {"id": "b0", "type": "circle", "x": 140, "y": 73, "r": 7, "tone": "red", "fill": "solid"}, {"id": "vh", "type": "text", "x": 410, "y": 80, "label": "velocity (m/s)", "tone": "gray", "size": 18}, {"id": "vx", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 132}, {"id": "vxl", "type": "text", "x": 490, "y": 132, "label": "vₓ 5", "size": 19}, {"id": "vyl", "type": "text", "x": 410, "y": 166, "label": "v_y 0", "tone": "red", "size": 19}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "speed 5.00 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "across 0 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "fallen 0 m", "size": 19}], "note": "The moment the ball leaves the hand. Sideways velocity **5 m/s**, downward velocity 0. The downward acceleration is always 9.8 m/s².", "guess": {"ask": "How far across after 0.5 s?", "choices": ["1.225 m", "2.5 m", "5 m"], "answer": ["2.5 m"]}}, {"title": "t = 0.5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 0.5 s", "tone": "red", "size": 22}, {"id": "b0", "type": "circle", "x": 140, "y": 73, "r": 7, "tone": "gray"}, {"id": "b1", "type": "circle", "x": 180, "y": 92.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 140, "y": 92.6, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 92.6, "x2": 170, "y2": 92.6, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 161.4, "tone": "red"}, {"id": "vyl", "type": "text", "x": 360, "y": 146.7, "label": "v_y 4.9", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 161.4, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "speed 7.00 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "across 2.5 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "fallen 1.225 m", "size": 19}], "note": "It went 5 × 0.5 = **2.5 m** across and fell 1.225 m. The dropped ball is at ==exactly the same height==. Only the downward velocity grew, to 4.9 m/s.", "guess": {"ask": "What is vₓ at 1 s?", "choices": ["5 m/s", "9.8 m/s", "10 m/s"], "answer": ["5 m/s"]}}, {"title": "t = 1.0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.0 s", "tone": "red", "size": 22}, {"id": "b1", "type": "circle", "x": 180, "y": 92.6, "r": 7, "tone": "gray"}, {"id": "d1", "type": "circle", "x": 140, "y": 92.6, "r": 5, "tone": "gray"}, {"id": "b2", "type": "circle", "x": 220, "y": 151.4, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 140, "y": 151.4, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 151.4, "x2": 210, "y2": 151.4, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 190.8, "tone": "red"}, {"id": "vyl", "type": "text", "x": 360, "y": 161.4, "label": "v_y 9.8", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 190.8, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "speed 11.00 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "across 5 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "fallen 4.9 m", "size": 19}], "note": "**5 m** across, **4.9 m** fallen. The vₓ arrow hasn't changed; only the v_y arrow grew, to 9.8 m/s. That's why the combined velocity (blue) tips further down.", "guess": {"ask": "At 1.5 s, how do the two balls' heights compare?", "choices": ["thrown one higher", "the same", "dropped one higher"], "answer": ["the same"]}}, {"title": "t = 1.5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.5 s", "tone": "red", "size": 22}, {"id": "b2", "type": "circle", "x": 220, "y": 151.4, "r": 7, "tone": "gray"}, {"id": "d2", "type": "circle", "x": 140, "y": 151.4, "r": 5, "tone": "gray"}, {"id": "b3", "type": "circle", "x": 260, "y": 249.4, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 140, "y": 249.4, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 249.4, "x2": 250, "y2": 249.4, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 220.2, "tone": "red"}, {"id": "vyl", "type": "text", "x": 347.3, "y": 176.1, "label": "v_y 14.7", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 220.2, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "speed 15.53 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "across 7.5 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "fallen 11.025 m", "size": 19}], "note": "7.5 m across, **11.025 m** fallen. Every 0.5 s the sideways gap is the same 2.5 m, but the drop per step grows: 1.225 → 3.675 → 6.125 m.", "guess": {"ask": "How far from the building does it land?", "choices": ["7.5 m", "10 m", "19.6 m"], "answer": ["10 m"]}}, {"title": "t = 2.0 s, ground", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 2.0 s", "tone": "red", "size": 22}, {"id": "b3", "type": "circle", "x": 260, "y": 249.4, "r": 7, "tone": "gray"}, {"id": "d3", "type": "circle", "x": 140, "y": 249.4, "r": 5, "tone": "gray"}, {"id": "b4", "type": "circle", "x": 300, "y": 386.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 140, "y": 386.6, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 386.6, "x2": 290, "y2": 386.6, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 249.6, "tone": "red"}, {"id": "vyl", "type": "text", "x": 347.3, "y": 190.8, "label": "v_y 19.6", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 249.6, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "speed 20.23 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "across 10 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "fallen 19.6 m", "size": 19}], "note": "At 2 s it hits the ground, ==10 m== from the building. The dropped ball lands at the same moment. Its speed is √(5² + 19.6²) = **20.23 m/s**."}]}
```
:::

On the left are the ball's positions to true scale (red is now, gray is earlier). The ball beside the building is the dropped one. On the right is the current velocity split into sideways (vₓ) and downward (v_y) arrows; the blue arrow is the two combined, the actual velocity.

Here it is in code. The last three lines are throws at 20 m/s at a slant on flat ground.

```python
import math

g, vx = 9.8, 5.0  # gravitational acceleration (m/s²), sideways speed (m/s)
for i in range(5):
    t = 0.5 * i
    x = vx * t                 # sideways: constant speed
    vy = g * t                 # up-down: same as free fall
    fall = 0.5 * g * t ** 2
    speed = math.hypot(vx, vy)
    print(f"t={t:.1f}  x={x:4.1f}  fallen={fall:6.3f}  vy={vy:5.2f}  speed={speed:5.2f}")

v0 = 20.0
for deg in (30, 45, 60):
    th = math.radians(deg)
    flight = 2 * v0 * math.sin(th) / g          # time to go up and come back down
    peak = (v0 * math.sin(th)) ** 2 / (2 * g)   # height of the top
    reach = v0 * math.cos(th) * flight          # sideways distance in that time
    print(f"{deg} degrees: flight {flight:.2f} s, top {peak:.2f} m, range {reach:.2f} m")
```

Output

```text
t=0.0  x= 0.0  fallen= 0.000  vy= 0.00  speed= 5.00
t=0.5  x= 2.5  fallen= 1.225  vy= 4.90  speed= 7.00
t=1.0  x= 5.0  fallen= 4.900  vy= 9.80  speed=11.00
t=1.5  x= 7.5  fallen=11.025  vy=14.70  speed=15.53
t=2.0  x=10.0  fallen=19.600  vy=19.60  speed=20.23
30 degrees: flight 2.04 s, top 5.10 m, range 35.35 m
45 degrees: flight 2.89 s, top 10.20 m, range 40.82 m
60 degrees: flight 3.53 s, top 15.31 m, range 35.35 m
```

It lands after 2 s, 10 m from the building. vₓ never changed once.

Throw upward at a slant and the vertical velocity starts out pointing up. Call the starting speed v₀ ("v zero"): the upward part is v₀·sinθ and the sideways part is v₀·cosθ. It takes v₀·sinθ ÷ g seconds to reach the top, where the vertical velocity is 0, and the same time again to come down.

::: sketch
```json
{"caption": "Throws at 20 m/s on flat ground at 45°, 30° and 60°: arcs, peak heights and ranges", "kind": "frames", "width": 720, "height": 400, "frames": [{"title": "Thrown at 45°", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Thrown at 45°, 20 m/s", "tone": "red", "size": 22}, {"id": "ground", "type": "line", "x": 30, "y": 330, "x2": 690, "y2": 330}, {"id": "tk0", "type": "text", "x": 44.8, "y": 352, "label": "0", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 169.6, "y": 352, "label": "10", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 299.6, "y": 352, "label": "20", "tone": "gray", "size": 18}, {"id": "tk30", "type": "text", "x": 429.6, "y": 352, "label": "30", "tone": "gray", "size": 18}, {"id": "tk40", "type": "text", "x": 559.6, "y": 352, "label": "40 m", "tone": "gray", "size": 18}, {"id": "ap0", "type": "circle", "x": 50, "y": 330, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "v0", "type": "arrow", "x": 50, "y": 330, "x2": 134.9, "y2": 245.1, "tone": "red"}, {"id": "v0l", "type": "text", "x": 144.9, "y": 245.1, "label": "20 m/s", "tone": "red", "size": 19}, {"id": "c1", "type": "text", "x": 300, "y": 120, "label": "vₓ = 20 × cos45° = 14.14 m/s", "size": 19}, {"id": "c2", "type": "text", "x": 300, "y": 152, "label": "v_y = 20 × sin45° = 14.14 m/s", "size": 19}], "note": "Split the 20 m/s starting velocity into sideways and upward parts. At 45° both are **14.14 m/s**. This time the vertical velocity starts upward.", "guess": {"ask": "When does it reach the top?", "choices": ["1.02 s", "1.44 s", "2.04 s"], "answer": ["1.44 s"]}}, {"title": "Rising", "remove": ["v0", "v0l"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.0 s, rising", "tone": "red", "size": 22}, {"id": "ap1", "type": "circle", "x": 96, "y": 288, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al1", "type": "line", "x": 50, "y": 330, "x2": 96, "y2": 288, "tone": "blue"}, {"id": "ap2", "type": "circle", "x": 141.9, "y": 254, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al2", "type": "line", "x": 96, "y": 288, "x2": 141.9, "y2": 254, "tone": "blue"}, {"id": "ap3", "type": "circle", "x": 187.9, "y": 227.9, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al3", "type": "line", "x": 141.9, "y": 254, "x2": 187.9, "y2": 227.9, "tone": "blue"}, {"id": "ap4", "type": "circle", "x": 233.8, "y": 209.9, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al4", "type": "line", "x": 187.9, "y": 227.9, "x2": 233.8, "y2": 209.9, "tone": "blue"}, {"id": "now", "type": "circle", "x": 233.8, "y": 209.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "c1", "type": "text", "x": 300, "y": 120, "label": "height 9.24 m", "size": 19}, {"id": "c2", "type": "text", "x": 300, "y": 152, "label": "v_y = 14.14 − 9.8 × 1 = 4.34 m/s", "size": 19}], "note": "After 1 s the vertical velocity has dropped by 9.8 m/s to **4.34 m/s**. Still rising, but the dots are getting closer together.", "guess": {"ask": "What is the vertical velocity at the top?", "choices": ["0 m/s", "9.8 m/s", "14.14 m/s"], "answer": ["0 m/s"]}}, {"title": "The top", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.44 s, the top", "tone": "red", "size": 22}, {"id": "ap5", "type": "circle", "x": 279.8, "y": 199.7, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al5", "type": "line", "x": 233.8, "y": 209.9, "x2": 279.8, "y2": 199.7, "tone": "blue"}, {"id": "toTop", "type": "line", "x": 279.8, "y": 199.7, "x2": 315.3, "y2": 197.3, "tone": "blue"}, {"id": "now", "type": "circle", "x": 315.3, "y": 197.3, "r": 7, "tone": "red", "fill": "solid"}, {"id": "vt", "type": "arrow", "x": 325.3, "y": 197.3, "x2": 367.7, "y2": 197.3, "tone": "red"}, {"id": "c1", "type": "text", "x": 300, "y": 120, "label": "top 10.20 m  (v_y = 0)", "size": 19}, {"id": "c2", "type": "text", "x": 300, "y": 152, "label": "sideways 14.14 m/s unchanged", "size": 19}], "note": "At **1.44 s** the vertical velocity reaches 0: the top. Its height is 14.14² ÷ (2 × 9.8) = ==10.20 m==. Only the sideways velocity is left, so it moves level."}, {"title": "Landed", "remove": ["toTop", "now", "vt", "c1", "c2"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 2.89 s, landed", "tone": "red", "size": 22}, {"id": "ap6", "type": "circle", "x": 325.8, "y": 197.6, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al6", "type": "line", "x": 279.8, "y": 199.7, "x2": 325.8, "y2": 197.6, "tone": "blue"}, {"id": "ap7", "type": "circle", "x": 371.7, "y": 203.3, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al7", "type": "line", "x": 325.8, "y": 197.6, "x2": 371.7, "y2": 203.3, "tone": "blue"}, {"id": "ap8", "type": "circle", "x": 417.7, "y": 217.1, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al8", "type": "line", "x": 371.7, "y": 203.3, "x2": 417.7, "y2": 217.1, "tone": "blue"}, {"id": "ap9", "type": "circle", "x": 463.7, "y": 238.8, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al9", "type": "line", "x": 417.7, "y": 217.1, "x2": 463.7, "y2": 238.8, "tone": "blue"}, {"id": "ap10", "type": "circle", "x": 509.6, "y": 268.5, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al10", "type": "line", "x": 463.7, "y": 238.8, "x2": 509.6, "y2": 268.5, "tone": "blue"}, {"id": "ap11", "type": "circle", "x": 555.6, "y": 306.1, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al11", "type": "line", "x": 509.6, "y": 268.5, "x2": 555.6, "y2": 306.1, "tone": "blue"}, {"id": "ap12", "type": "circle", "x": 580.6, "y": 330, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al12", "type": "line", "x": 555.6, "y": 306.1, "x2": 580.6, "y2": 330, "tone": "blue"}, {"id": "r45", "type": "text", "x": 350, "y": 64, "label": "45°: top 10.20 m, range 40.82 m", "tone": "blue", "size": 19}, {"id": "land", "type": "circle", "x": 580.6, "y": 330, "r": 7, "tone": "red", "fill": "solid"}], "note": "It takes as long to come down as to go up, landing at **2.89 s**. Meanwhile it went 14.14 × 2.89 = ==40.82 m== across.", "guess": {"ask": "Thrown at 30° instead, compared with 45° it goes?", "choices": ["farther", "the same", "shorter"], "answer": ["shorter"]}}, {"title": "30°", "remove": ["land"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Thrown at 30°", "size": 22}, {"id": "bp0", "type": "circle", "x": 50, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bp1", "type": "circle", "x": 106.3, "y": 301.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl1", "type": "line", "x": 50, "y": 330, "x2": 106.3, "y2": 301.5, "tone": "red"}, {"id": "bp2", "type": "circle", "x": 162.6, "y": 280.9, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl2", "type": "line", "x": 106.3, "y": 301.5, "x2": 162.6, "y2": 280.9, "tone": "red"}, {"id": "bp3", "type": "circle", "x": 218.9, "y": 268.3, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl3", "type": "line", "x": 162.6, "y": 280.9, "x2": 218.9, "y2": 268.3, "tone": "red"}, {"id": "bp4", "type": "circle", "x": 275.2, "y": 263.7, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl4", "type": "line", "x": 218.9, "y": 268.3, "x2": 275.2, "y2": 263.7, "tone": "red"}, {"id": "bp5", "type": "circle", "x": 331.5, "y": 267, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl5", "type": "line", "x": 275.2, "y": 263.7, "x2": 331.5, "y2": 267, "tone": "red"}, {"id": "bp6", "type": "circle", "x": 387.7, "y": 278.3, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl6", "type": "line", "x": 331.5, "y": 267, "x2": 387.7, "y2": 278.3, "tone": "red"}, {"id": "bp7", "type": "circle", "x": 444, "y": 297.6, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl7", "type": "line", "x": 387.7, "y": 278.3, "x2": 444, "y2": 297.6, "tone": "red"}, {"id": "bp8", "type": "circle", "x": 500.3, "y": 324.8, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl8", "type": "line", "x": 444, "y": 297.6, "x2": 500.3, "y2": 324.8, "tone": "red"}, {"id": "bp9", "type": "circle", "x": 509.5, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl9", "type": "line", "x": 500.3, "y": 324.8, "x2": 509.5, "y2": 330, "tone": "red"}, {"id": "r30", "type": "text", "x": 350, "y": 94, "label": "30°: top 5.10 m, range 35.35 m", "tone": "red", "size": 19}], "note": "At 30° the upward part is small: the top is only **5.10 m** and the flight lasts 2.04 s. It moves across faster, but the range, 35.35 m, is shorter than at 45°.", "guess": {"ask": "At 60°, compared with 30°, the range is?", "choices": ["longer", "the same", "shorter"], "answer": ["the same"]}}, {"title": "60°", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Thrown at 60°", "size": 22}, {"id": "bp0", "type": "circle", "x": 50, "y": 330, "r": 3, "fill": "solid"}, {"id": "bp1", "type": "circle", "x": 106.3, "y": 301.5, "r": 3, "fill": "solid"}, {"id": "bl1", "type": "line", "x": 50, "y": 330, "x2": 106.3, "y2": 301.5}, {"id": "bp2", "type": "circle", "x": 162.6, "y": 280.9, "r": 3, "fill": "solid"}, {"id": "bl2", "type": "line", "x": 106.3, "y": 301.5, "x2": 162.6, "y2": 280.9}, {"id": "bp3", "type": "circle", "x": 218.9, "y": 268.3, "r": 3, "fill": "solid"}, {"id": "bl3", "type": "line", "x": 162.6, "y": 280.9, "x2": 218.9, "y2": 268.3}, {"id": "bp4", "type": "circle", "x": 275.2, "y": 263.7, "r": 3, "fill": "solid"}, {"id": "bl4", "type": "line", "x": 218.9, "y": 268.3, "x2": 275.2, "y2": 263.7}, {"id": "bp5", "type": "circle", "x": 331.5, "y": 267, "r": 3, "fill": "solid"}, {"id": "bl5", "type": "line", "x": 275.2, "y": 263.7, "x2": 331.5, "y2": 267}, {"id": "bp6", "type": "circle", "x": 387.7, "y": 278.3, "r": 3, "fill": "solid"}, {"id": "bl6", "type": "line", "x": 331.5, "y": 267, "x2": 387.7, "y2": 278.3}, {"id": "bp7", "type": "circle", "x": 444, "y": 297.6, "r": 3, "fill": "solid"}, {"id": "bl7", "type": "line", "x": 387.7, "y": 278.3, "x2": 444, "y2": 297.6}, {"id": "bp8", "type": "circle", "x": 500.3, "y": 324.8, "r": 3, "fill": "solid"}, {"id": "bl8", "type": "line", "x": 444, "y": 297.6, "x2": 500.3, "y2": 324.8}, {"id": "bp9", "type": "circle", "x": 509.5, "y": 330, "r": 3, "fill": "solid"}, {"id": "bl9", "type": "line", "x": 500.3, "y": 324.8, "x2": 509.5, "y2": 330}, {"id": "r30", "type": "text", "x": 350, "y": 94, "label": "30°: top 5.10 m, range 35.35 m", "size": 19}, {"id": "cp0", "type": "circle", "x": 50, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cp1", "type": "circle", "x": 82.5, "y": 277.7, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl1", "type": "line", "x": 50, "y": 330, "x2": 82.5, "y2": 277.7, "tone": "red"}, {"id": "cp2", "type": "circle", "x": 115, "y": 233.3, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl2", "type": "line", "x": 82.5, "y": 277.7, "x2": 115, "y2": 233.3, "tone": "red"}, {"id": "cp3", "type": "circle", "x": 147.5, "y": 197, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl3", "type": "line", "x": 115, "y": 233.3, "x2": 147.5, "y2": 197, "tone": "red"}, {"id": "cp4", "type": "circle", "x": 180, "y": 168.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl4", "type": "line", "x": 147.5, "y": 197, "x2": 180, "y2": 168.5, "tone": "red"}, {"id": "cp5", "type": "circle", "x": 212.5, "y": 148.1, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl5", "type": "line", "x": 180, "y": 168.5, "x2": 212.5, "y2": 148.1, "tone": "red"}, {"id": "cp6", "type": "circle", "x": 245, "y": 135.6, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl6", "type": "line", "x": 212.5, "y": 148.1, "x2": 245, "y2": 135.6, "tone": "red"}, {"id": "cp7", "type": "circle", "x": 277.5, "y": 131, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl7", "type": "line", "x": 245, "y": 135.6, "x2": 277.5, "y2": 131, "tone": "red"}, {"id": "cp8", "type": "circle", "x": 310, "y": 134.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl8", "type": "line", "x": 277.5, "y": 131, "x2": 310, "y2": 134.5, "tone": "red"}, {"id": "cp9", "type": "circle", "x": 342.5, "y": 145.9, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl9", "type": "line", "x": 310, "y": 134.5, "x2": 342.5, "y2": 145.9, "tone": "red"}, {"id": "cp10", "type": "circle", "x": 375, "y": 165.2, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl10", "type": "line", "x": 342.5, "y": 145.9, "x2": 375, "y2": 165.2, "tone": "red"}, {"id": "cp11", "type": "circle", "x": 407.5, "y": 192.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl11", "type": "line", "x": 375, "y": 165.2, "x2": 407.5, "y2": 192.5, "tone": "red"}, {"id": "cp12", "type": "circle", "x": 440, "y": 227.8, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl12", "type": "line", "x": 407.5, "y": 192.5, "x2": 440, "y2": 227.8, "tone": "red"}, {"id": "cp13", "type": "circle", "x": 472.5, "y": 271, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl13", "type": "line", "x": 440, "y": 227.8, "x2": 472.5, "y2": 271, "tone": "red"}, {"id": "cp14", "type": "circle", "x": 505, "y": 322.2, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl14", "type": "line", "x": 472.5, "y": 271, "x2": 505, "y2": 322.2, "tone": "red"}, {"id": "cp15", "type": "circle", "x": 509.5, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl15", "type": "line", "x": 505, "y": 322.2, "x2": 509.5, "y2": 330, "tone": "red"}, {"id": "r60", "type": "text", "x": 350, "y": 124, "label": "60°: top 15.31 m, range 35.35 m", "tone": "red", "size": 19}], "note": "At 60° it climbs high (top **15.31 m**) and flies longer, but moves across slowly. The range is ==35.35 m==, exactly the same as 30°. 45° goes farthest."}]}
```
:::

All three paths are drawn to the same scale (1 m across and 1 m up are the same length). The dots are 0.25 s apart.

## Why it works

1. Gravity pulls only downward. There's no sideways force, so the sideways velocity stays the same (inertia).
2. The up-down motion knows nothing about the sideways velocity. So a ball thrown sideways and a ball just dropped are **at the same height at the same moment**.
3. The only link between the two directions is the shared time t. The up-down motion decides "how long it flies"; the sideways motion decides "how far it goes meanwhile".
4. A steeper angle flies longer but moves across more slowly. Their product is largest at 45°. Two angles equally far from 45°, like 30° and 60°, have the same sin 2θ and so the same range.

## Where it breaks

- **Air resistance**: a real ball also loses sideways speed, and its path drops off more steeply at the end. The angle that goes farthest is often below 45°.
- **Different launch and landing heights**: the 45° rule and the "30° = 60°" symmetry only hold when it lands at the height it started from. When the heights differ, as on the roof, work out the time first.
- **Very long distances**: Earth is round and the direction of gravity changes, so the parabola stops being a good approximation. Fast enough, and it keeps falling without ever reaching the ground: an orbit.

## Compared with

The "fallen" column above is identical to the free-fall page's table. The only new thing is a column for the sideways position. A 2D calculation is just the 1D calculation done once per axis.

::: fold
**If you know JavaScript**

A game loop also updates each axis separately. Even with 0.5 s steps it reproduces the table above, because the vertical update adds ½·g·dt², which amounts to using the average velocity over the step.

```javascript
const g = 9.8, vx = 5, dt = 0.5;
let t = 0, x = 0, y = 0, vy = 0;           // y: distance fallen (down is +)
while (t < 2) {
  x += vx * dt;                            // sideways: velocity unchanged
  y += vy * dt + 0.5 * g * dt * dt;        // up-down: free fall
  vy += g * dt;
  t += dt;
  console.log(t.toFixed(1), x.toFixed(1), y.toFixed(3), vy.toFixed(1));
}
```

Output

```text
0.5 2.5 1.225 4.9
1.0 5.0 4.900 9.8
1.5 7.5 11.025 14.7
2.0 10.0 19.600 19.6
```
:::

## Check yourself

::: check
From the roof, one ball is thrown sideways at 10 m/s and another is simply dropped. Which lands first?

They land together. The up-down motion doesn't depend on the sideways velocity, and both start with zero vertical velocity.
:::

::: check
In the roof example, change the sideways speed to 10 m/s. What happens to the flight time and the landing spot?

The flight time stays 2 s (same height). The landing spot doubles to 10 × 2 = 20 m.
:::

::: check
On flat ground at the same speed, which angle gives the same range as 20°? Is the top just as high?

70°. sin(2 × 20°) = sin 40° equals sin(2 × 70°) = sin 140°. The tops differ, though: at 70° it climbs much higher.
:::
