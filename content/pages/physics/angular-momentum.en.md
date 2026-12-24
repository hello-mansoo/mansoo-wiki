---
{
  "title": "Angular momentum and its conservation",
  "summary": "With no outside twist, moment of inertia × angular velocity stays fixed, so pulling in makes you spin faster."
}
---
## Why bother?

A figure skater spinning in place pulls her arms in and suddenly spins faster. Nobody pushed her. So where did the speed come from?

The rule for straight-line motion (no force, no change in velocity) can't explain it. Rotation has its own quantity that stays put. Once you know it, the same words explain why planets speed up near the Sun and why a spinning top doesn't fall over easily.

## Names first

- **Angular velocity**: the angle turned per second. Its symbol is ω (omega) and its unit is rad/s (radians per second). A radian is a unit of angle; one full turn is 2π radians (about 6.28).
- **Moment of inertia**: how hard it is to change a rotation. Its symbol is I and its unit is kg·m². It grows when mass sits far from the axis. For a single point it is mass × (distance to the axis)², that is I = m·r².
- **Angular momentum**: the momentum of rotation. Its symbol is L, with L = I·ω, in kg·m²/s. For one point going around a circle, L = m·v·r (v is its speed).
- **Torque**: the turning effect of a force. Its symbol is τ (tau): force × perpendicular distance to the axis.
- **Conservation of angular momentum**: if the outside torques add up to zero, angular momentum stays the same.

Think of the moment of inertia as the "mass" of rotation. A heavy cart is hard to speed up; a body with its mass spread out by open arms is hard to spin.

## Step by step

Start with the opening state. The skater spins with her arms out, one turn per second. Assume her moment of inertia is 4.0 kg·m² with arms out and 1.6 kg·m² with arms all the way in (real values depend on the body). Ignore friction with the ice.

- moment of inertia 4.0 kg·m², angular velocity 2π ≈ 6.28 rad/s
- angular momentum 4.0 × 2π ≈ 25.13 kg·m²/s

The event is "pull the arms in a bit more". The moment of inertia drops 4.0 → 3.2 → 2.4 → 1.6. One rule: **keep the angular momentum fixed and recompute the angular velocity as ω = L ÷ I.**

::: sketch
```json
{"caption": "A skater pulling her arms in: the moment of inertia falls, angular momentum stays, spin and energy rise", "kind": "frames", "width": 800, "height": 470, "frames": [{"title": "4.0 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "Arms out · I = 4.0 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 360, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 60, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 360, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 60, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 234.3, "y": 232.4, "x2": 331.4, "y2": 161.8, "tone": "blue"}, {"id": "a2", "type": "line", "x": 185.7, "y": 267.6, "x2": 88.6, "y2": 338.2, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 331.4, "y": 161.8, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 88.6, "y": 338.2, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "body", "type": "circle", "x": 210, "y": 250, "r": 30, "fill": "solid"}, {"id": "arc0", "type": "line", "x": 386, "y": 250, "x2": 382.2, "y2": 213.4, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 382.2, "y": 213.4, "x2": 370.8, "y2": 178.4, "tone": "blue"}, {"id": "arc2", "type": "arrow", "x": 370.8, "y": 178.4, "x2": 352.4, "y2": 146.5, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "turns 36° in 0.1 s", "tone": "blue", "size": 20}, {"id": "nL", "type": "text", "x": 440, "y": 76, "label": "angular momentum L", "size": 19}, {"id": "bL", "type": "box", "x": 440, "y": 98, "w": 251.3, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vL", "type": "text", "x": 440, "y": 144, "label": "25.13 kg·m²/s", "size": 19}, {"id": "nw", "type": "text", "x": 440, "y": 191, "label": "angular velocity ω", "size": 19}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 125.7, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "6.28 rad/s · 1.00 turns/s", "size": 19}, {"id": "nK", "type": "text", "x": 440, "y": 306, "label": "rotational energy ½·I·ω²", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "79.0 J", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 126.3, "h": 24, "fill": "hachure"}], "note": "Arms out, one turn per second. Angular velocity 6.28 rad/s, so the angular momentum is 4.0 × 2π ≈ **25.13 kg·m²/s**. In 0.1 s she turns 36°.", "guess": {"ask": "Pull in to a moment of inertia of 3.2. Angular velocity?", "choices": ["5.03 rad/s", "6.28 rad/s", "7.85 rad/s"], "answer": ["7.85 rad/s"]}}, {"title": "3.2 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "A little in · 3.2 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 336.8, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 83.2, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 336.8, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 83.2, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 231.2, "y": 228.8, "x2": 299.6, "y2": 160.4, "tone": "blue"}, {"id": "a2", "type": "line", "x": 188.8, "y": 271.2, "x2": 120.4, "y2": 339.6, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 299.6, "y": 160.4, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 120.4, "y": 339.6, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 362.8, "y": 250, "x2": 359.8, "y2": 220.2, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 359.8, "y": 220.2, "x2": 351.1, "y2": 191.5, "tone": "blue"}, {"id": "arc2", "type": "line", "x": 351.1, "y": 191.5, "x2": 337, "y2": 165.1, "tone": "blue"}, {"id": "arc3", "type": "arrow", "x": 337, "y": 165.1, "x2": 318, "y2": 142, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "turns 45° in 0.1 s", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 157.1, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "7.85 rad/s · 1.25 turns/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "98.7 J", "tone": "red", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 157.9, "h": 24, "fill": "hachure"}], "note": "The moment of inertia drops to 3.2. Angular momentum stays 25.13, so the angular velocity is 25.13 ÷ 3.2 = **7.85 rad/s** (1.25 turns/s). 45° in 0.1 s."}, {"title": "2.4 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "Further in · 2.4 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 308.2, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 111.8, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 308.2, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 111.8, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 225, "y": 224, "x2": 259.1, "y2": 165, "tone": "blue"}, {"id": "a2", "type": "line", "x": 195, "y": 276, "x2": 160.9, "y2": 335, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 259.1, "y": 165, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 160.9, "y": 335, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 334.2, "y": 250, "x2": 332.3, "y2": 228.4, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 332.3, "y": 228.4, "x2": 326.7, "y2": 207.5, "tone": "blue"}, {"id": "arc2", "type": "line", "x": 326.7, "y": 207.5, "x2": 317.6, "y2": 187.9, "tone": "blue"}, {"id": "arc3", "type": "line", "x": 317.6, "y": 187.9, "x2": 305.1, "y2": 170.2, "tone": "blue"}, {"id": "arc4", "type": "line", "x": 305.1, "y": 170.2, "x2": 289.8, "y2": 154.9, "tone": "blue"}, {"id": "arc5", "type": "arrow", "x": 289.8, "y": 154.9, "x2": 272.1, "y2": 142.4, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "turns 60° in 0.1 s", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 209.4, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "10.47 rad/s · 1.67 turns/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "131.6 J", "tone": "red", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 210.6, "h": 24, "fill": "hachure"}], "note": "Pull in to 2.4 and the angular velocity is **10.47 rad/s** (1.67 turns/s). The blue angular momentum bar ==has not changed once==.", "guess": {"ask": "At a moment of inertia of 1.6, turns per second?", "choices": ["1.6", "2.5", "4"], "answer": ["2.5"]}}, {"title": "1.6 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "All the way in · 1.6 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 266.7, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 153.3, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 266.7, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 153.3, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 210, "y": 220, "x2": 210, "y2": 193.3, "tone": "blue"}, {"id": "a2", "type": "line", "x": 210, "y": 280, "x2": 210, "y2": 306.7, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 210, "y": 193.3, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 210, "y": 306.7, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 292.7, "y": 250, "x2": 291.1, "y2": 233.9, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 291.1, "y": 233.9, "x2": 286.4, "y2": 218.4, "tone": "blue"}, {"id": "arc2", "type": "line", "x": 286.4, "y": 218.4, "x2": 278.8, "y2": 204.1, "tone": "blue"}, {"id": "arc3", "type": "line", "x": 278.8, "y": 204.1, "x2": 268.5, "y2": 191.5, "tone": "blue"}, {"id": "arc4", "type": "line", "x": 268.5, "y": 191.5, "x2": 255.9, "y2": 181.2, "tone": "blue"}, {"id": "arc5", "type": "line", "x": 255.9, "y": 181.2, "x2": 241.6, "y2": 173.6, "tone": "blue"}, {"id": "arc6", "type": "line", "x": 241.6, "y": 173.6, "x2": 226.1, "y2": 168.9, "tone": "blue"}, {"id": "arc7", "type": "arrow", "x": 226.1, "y": 168.9, "x2": 210, "y2": 167.3, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "turns 90° in 0.1 s", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 314.2, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "15.71 rad/s · 2.50 turns/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "197.4 J", "tone": "red", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 315.8, "h": 24, "fill": "hachure"}], "note": "All the way in: moment of inertia 1.6, angular velocity **15.71 rad/s**, 2.5 turns per second. 90° in 0.1 s, 2.5 times the start.", "guess": {"ask": "Where did the extra rotational energy come from?", "choices": ["the ice", "work by her arm muscles", "angular momentum"], "answer": ["work by her arm muscles"]}}, {"title": "Energy ledger", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "The energy went up", "size": 22}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "15.71 rad/s · 2.50 turns/s", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 126.3, "h": 24, "fill": "hachure"}, {"id": "bG", "type": "box", "x": 566.3, "y": 328, "w": 189.5, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "gL", "type": "text", "x": 440, "y": 406, "label": "+118.4 J = work by the muscles", "tone": "red", "size": 19}], "note": "Rotational energy went from 79.0 J to 197.4 J, up **118.4 J**. That is ==the work her muscles did== pulling the arms in.", "guess": {"ask": "Arms out again. Turns per second?", "choices": ["1", "2.5", "6.25"], "answer": ["1"]}}, {"title": "Arms out again", "remove": ["arc3", "arc4", "arc5", "arc6", "arc7", "bG", "gL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "Arms out again · 4.0 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 360, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 60, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 360, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 60, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 234.3, "y": 232.4, "x2": 331.4, "y2": 161.8, "tone": "blue"}, {"id": "a2", "type": "line", "x": 185.7, "y": 267.6, "x2": 88.6, "y2": 338.2, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 331.4, "y": 161.8, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 88.6, "y": 338.2, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 386, "y": 250, "x2": 382.2, "y2": 213.4, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 382.2, "y": 213.4, "x2": 370.8, "y2": 178.4, "tone": "blue"}, {"id": "arc2", "type": "arrow", "x": 370.8, "y": 178.4, "x2": 352.4, "y2": 146.5, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "turns 36° in 0.1 s", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 125.7, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "6.28 rad/s · 1.00 turns/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "79.0 J", "tone": "red", "size": 19}], "note": "Open the arms back to 4.0 and the spin returns to 6.28 rad/s, one turn per second. **118.4 J** of rotational energy leaves, back to 79.0 J."}]}
```
:::

This is the skater seen from above. The gray arms are the starting pose and the blue arms are the pose 0.1 s later, so the angle between them shows how fast she spins. The bars on the right are, from the top, angular momentum, angular velocity and rotational energy.

The same calculation in code:

```python
import math

L = 4.0 * (2 * math.pi * 1.0)      # start: I = 4.0 kg·m², 1 turn per second → L = I·ω
for I in (4.0, 3.2, 2.4, 1.6):      # moment of inertia shrinking as the arms come in (assumed)
    w = L / I                       # conservation of angular momentum: ω = L ÷ I
    K = 0.5 * I * w ** 2            # rotational kinetic energy ½·I·ω²
    print(f"I={I:.1f}  ω={w:5.2f} rad/s = {w / (2 * math.pi):.2f} turns/s  L={I * w:5.2f}  K={K:6.1f} J")
```

Output

```text
I=4.0  ω= 6.28 rad/s = 1.00 turns/s  L=25.13  K=  79.0 J
I=3.2  ω= 7.85 rad/s = 1.25 turns/s  L=25.13  K=  98.7 J
I=2.4  ω=10.47 rad/s = 1.67 turns/s  L=25.13  K= 131.6 J
I=1.6  ω=15.71 rad/s = 2.50 turns/s  L=25.13  K= 197.4 J
```

The moment of inertia fell to a 2.5th, and the spin got 2.5 times faster. The angular momentum is 25.13 all the way through. But the rotational kinetic energy (½·I·ω²) **went up**, from 79.0 J to 197.4 J.

## Why it works

1. The force pulling the arms in acts between parts of her own body and points toward the axis. So there is no outside torque to change the rotation, and the angular momentum stays.
2. If the product L = I·ω stays fixed and the moment of inertia shrinks, the angular velocity has to grow.
3. Energy does not stay fixed. To drag the arms inward she must pull harder than what merely keeps them circling, and her muscles do work while she does it. The extra 118.4 J is that work.
4. Planets work the same way. Gravity always points at the Sun, so it has no torque, and m·v·r stays fixed. As the planet gets closer and the distance shrinks, it speeds up. Kepler's second law ("equal areas in equal times") is this conservation in other words (OpenStax §13.5).

## Where it breaks

- **Outside torques drain it**: ice friction and air resistance slowly take angular momentum away, and the spin eventually stops.
- **The moment of inertia depends on the axis**: the same body has different values spinning upright and flipping head over heels. This calculation only looks at the upright axis.
- **Angular momentum has a direction too**: a top or a bicycle wheel resists falling over because changing the direction of its angular momentum also takes a torque. The slow turning of that direction, precession, is beyond this page (OpenStax §11.4).
- **Don't mix it up with energy conservation**: the angular momentum stayed put while the kinetic energy grew 2.5 times. Track the two separately.

## Compared with

Straight-line motion and rotation pair up one to one.

| Straight line | Rotation |
|---|---|
| mass m | moment of inertia I |
| velocity v | angular velocity ω |
| momentum p = m·v | angular momentum L = I·ω |
| force F | torque τ |
| no outside force: momentum conserved | no outside torque: angular momentum conserved |

One difference stands out. In a straight line an object can't change its own mass, but in rotation just pulling the arms in changes the moment of inertia. That's why "faster with nobody pushing" only shows up in rotation.

## Check yourself

::: check
The skater opens her arms again, so the moment of inertia goes from 1.6 back to 4.0. What happens to the spin? And the energy?

Angular momentum stays the same, so the angular velocity drops to a 2.5th: one turn per second again. Of the 197.4 J of rotational energy, 118.4 J leaves. Her muscles absorb that much while the arms are pulled outward.
:::

::: check
A ball on a string circles at radius 1 m and 2 m/s. You pull the string through a hole in the middle until the radius is 0.5 m. How fast does the ball go?

The string pulls toward the center, so it has no torque, and m·v·r stays the same. From 2 × 1 = v × 0.5, the speed is 4 m/s.
:::

::: check
Rebuild it without looking: for moments of inertia 4.0, 3.2, 2.4 and 1.6, write the angular velocity and the rotational energy in a table.

Divide the angular momentum 25.13 by the moment of inertia: 6.28, 7.85, 10.47 and 15.71 rad/s. ½·I·ω² gives 79.0, 98.7, 131.6 and 197.4 J.
:::
