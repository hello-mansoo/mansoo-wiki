---
{
  "title": "Conservation of linear momentum · Elastic and inelastic collisions",
  "summary": "With no outside force, the total momentum is the same before and after a collision. Kinetic energy may drop, depending on the kind of collision."
}
---
## Why bother?

Right **after** two carts collide, how fast is each one moving?

During the 0.05 s of contact, the force between the bumpers changes every instant, and its shape is hard to measure. Billiards, crash reconstruction and particle experiments are all in the same position. Conservation of momentum gives one equation, "total before = total after", without knowing the messy force in the middle.

Add why kinetic energy may *not* be conserved, and a single picture explains whether a collision bounces or sticks.

## Names first

- **Momentum**: mass × velocity. In symbols p = m·v, measured in kg·m/s. It has a direction.
- **System** and **isolated system**: a system is the group of objects you choose to analyse. If the outside forces (external forces) add to zero, it is isolated.
- **Conservation of linear momentum**: the total momentum of an isolated system does not change.
- **Impulse**: force × time, accumulated over the collision. Its symbol is J, and its unit is the same as momentum's, kg·m/s. On this page the impulse means "the impulse A gave to B".
- **Kinetic energy**: ½ × mass × speed², measured in J (joules).
- **Elastic collision**: a collision in which total kinetic energy is conserved too.
- **Inelastic collision**: a collision in which some kinetic energy turns into heat, sound or deformation. If the two objects stick and move together, it is a **perfectly inelastic collision**.
- **Coefficient of restitution**: (separating relative speed) ÷ (approaching relative speed). Its symbol is e: 1 for elastic, 0 for perfectly inelastic.

Think of **a money transfer between two people**. Momentum is like money: whatever leaves one account arrives in the other, so the two balances together stay the same. Kinetic energy is different: a transfer can lose a fee (heat, sound) along the way.

## Where we start

A frictionless track. We call right positive. B has a spring bumper on its front.

| | Mass | Velocity | Momentum | Kinetic energy |
|---|---|---|---|---|
| Cart A | 2 kg | 3 m/s | 6 kg·m/s | 9 J |
| Cart B | 1 kg | 0 m/s | 0 | 0 J |
| **Total** | | | **6 kg·m/s** | **9 J** |

The event is "impulse passes through the bumper, a little at a time". When A gives B an impulse, the third law says B gives A an impulse of the same size the other way. So each unit of impulse lowers A's velocity by 1 ÷ 2 = 0.5 m/s and raises B's by 1 ÷ 1 = 1 m/s.

## Step by step

Each time 1 unit of impulse passes, update three things.

1. Subtract 0.5 m/s from A's velocity and add 1 m/s to B's.
2. Recompute each cart's momentum (mass × velocity) and kinetic energy (½ × mass × speed²).
3. Whatever is missing from the starting 9 J of kinetic energy is in the squeezed bumper.

::: sketch
```json
{"caption": "Cart A (2 kg, 3 m/s) hits cart B (1 kg, at rest): velocity, momentum and energy", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "① just touching", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "① just touching", "size": 22}, {"id": "jl", "type": "text", "x": 370.3, "y": 58, "label": "impulse so far 0 kg·m/s", "tone": "gray", "size": 18}, {"id": "rail", "type": "line", "x": 20, "y": 170, "x2": 620, "y2": 170, "tone": "gray"}, {"id": "A", "type": "box", "x": 170, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "B", "type": "box", "x": 330, "y": 120, "w": 100, "h": 50, "label": "B 1 kg", "size": 20}, {"id": "bump", "type": "box", "x": 290, "y": 132, "w": 40, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "lv", "type": "text", "x": 24, "y": 98, "label": "velocity", "size": 19}, {"id": "lp", "type": "text", "x": 24, "y": 220, "label": "momentum", "size": 19}, {"id": "le", "type": "text", "x": 24, "y": 312, "label": "energy", "size": 19}, {"id": "vA", "type": "arrow", "x": 230, "y": 98, "x2": 320, "y2": 98, "label": "3 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 230, "y": 220, "x2": 350, "y2": 220, "label": "6", "size": 18}, {"id": "vB", "type": "text", "x": 374, "y": 84, "label": "0", "tone": "blue", "size": 18}, {"id": "pB", "type": "text", "x": 374, "y": 206, "label": "0", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "total momentum = 6 + 0 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 450, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eT", "type": "line", "x": 570, "y": 290, "x2": 570, "y2": 334, "tone": "gray"}, {"id": "eTl", "type": "text", "x": 578, "y": 312, "label": "9 J", "tone": "gray", "size": 18}, {"id": "k0", "type": "box", "x": 120, "y": 348, "w": 16, "h": 16, "tone": "blue", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 9 J", "size": 18}, {"id": "k1", "type": "box", "x": 270, "y": 348, "w": 16, "h": 16, "tone": "yellow", "fill": "hachure"}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 0 J", "size": 18}, {"id": "k2", "type": "box", "x": 420, "y": 348, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "bumper 0 J", "size": 18}], "note": "A arrives at 3 m/s and just touches the bumper. Momentum is **6** for A and 0 for B, a total of 6. All the kinetic energy, 9 J, is A's.", "guess": {"ask": "After an impulse of 1, what is A's velocity?", "choices": ["2 m/s", "2.5 m/s", "3 m/s"], "answer": ["2.5 m/s"]}}, {"title": "② impulse 1", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "② bumper squeezing", "size": 22}, {"id": "jl", "type": "text", "x": 370.3, "y": 58, "label": "impulse so far 1 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 190.8, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "bump", "type": "box", "x": 310.8, "y": 132, "w": 19.2, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 250.8, "y": 98, "x2": 325.8, "y2": 98, "label": "2.5 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 250.8, "y": 220, "x2": 350.8, "y2": 220, "label": "5", "size": 18}, {"id": "vB", "type": "arrow", "x": 380, "y": 98, "x2": 410, "y2": 98, "label": "1 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 380, "y": 220, "x2": 400, "y2": 220, "label": "1", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "total momentum = 5 + 1 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 312.5, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 432.5, "y": 298, "w": 25, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "eS", "type": "box", "x": 457.5, "y": 298, "w": 112.5, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 6.25 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 0.5 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "bumper 2.25 J", "size": 18}], "note": "An impulse of 1 has passed. A lost 1 unit of momentum (mass 2, so its velocity drops by 0.5) to **2.5 m/s**; B gained 1 to **1 m/s**. Total momentum is ==still 6==, but total kinetic energy fell to 6.75 J. The missing 2.25 J is in the squeezed bumper.", "guess": {"ask": "At what impulse do the two carts reach the same velocity?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "③ impulse 2", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "③ squeezed the most", "size": 22}, {"id": "jl", "type": "text", "x": 370.3, "y": 58, "label": "impulse so far 2 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 194, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "bump", "type": "box", "x": 314, "y": 132, "w": 16, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 254, "y": 98, "x2": 314, "y2": 98, "label": "2 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 254, "y": 220, "x2": 334, "y2": 220, "label": "4", "size": 18}, {"id": "vB", "type": "arrow", "x": 380, "y": 98, "x2": 440, "y2": 98, "label": "2 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 380, "y": 220, "x2": 420, "y2": 220, "label": "2", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "total momentum = 4 + 2 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 200, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 320, "y": 298, "w": 100, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "eS", "type": "box", "x": 420, "y": 298, "w": 150, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 4 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 2 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "bumper 3 J", "size": 18}], "note": "Both carts now move at **the same 2 m/s**. They are no longer closing in, so this is when the bumper is squeezed the most, holding 3 J. Every collision passes through this moment.", "guess": {"ask": "If the bumper gives back all 3 J, what is B's final velocity?", "choices": ["2 m/s", "3 m/s", "4 m/s"], "answer": ["4 m/s"]}}, {"title": "④ impulse 3", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "④ bumper springing back", "size": 22}, {"id": "jl", "type": "text", "x": 370.3, "y": 58, "label": "impulse so far 3 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 190.8, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "bump", "type": "box", "x": 310.8, "y": 132, "w": 19.2, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 250.8, "y": 98, "x2": 295.8, "y2": 98, "label": "1.5 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 250.8, "y": 220, "x2": 310.8, "y2": 220, "label": "3", "size": 18}, {"id": "vB", "type": "arrow", "x": 380, "y": 98, "x2": 470, "y2": 98, "label": "3 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 380, "y": 220, "x2": 440, "y2": 220, "label": "3", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "total momentum = 3 + 3 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 112.5, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 232.5, "y": 298, "w": 225, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "eS", "type": "box", "x": 457.5, "y": 298, "w": 112.5, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 2.25 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 4.5 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "bumper 2.25 J", "size": 18}], "note": "As the bumper springs back, it returns its energy and pushes B further: A 1.5 m/s, B 3 m/s. The 2.25 J left in the bumper matches ②, because it is squeezed by the same amount."}, {"title": "⑤ impulse 4, apart", "remove": ["eS"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑤ apart (elastic, done)", "size": 22}, {"id": "jl", "type": "text", "x": 370.3, "y": 58, "label": "impulse so far 4 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 170, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "B", "type": "box", "x": 360, "y": 120, "w": 100, "h": 50, "label": "B 1 kg", "size": 20}, {"id": "bump", "type": "box", "x": 320, "y": 132, "w": 40, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 230, "y": 98, "x2": 260, "y2": 98, "label": "1 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 230, "y": 220, "x2": 270, "y2": 220, "label": "2", "size": 18}, {"id": "vB", "type": "arrow", "x": 410, "y": 98, "x2": 530, "y2": 98, "label": "4 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 410, "y": 220, "x2": 490, "y2": 220, "label": "4", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "total momentum = 2 + 4 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 50, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 170, "y": 298, "w": 400, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 1 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 8 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "bumper 0 J", "size": 18}], "note": "The bumper is fully back and the carts part: A 1 m/s, B 4 m/s. Total momentum 6 and total kinetic energy 9 J ==are both back to the start==. The closing speed of 3 m/s became a separating speed of 3 m/s (4 − 1).", "guess": {"ask": "If the carts stick together (perfectly inelastic), how much energy is lost?", "choices": ["0 J", "2.25 J", "3 J"], "answer": ["3 J"]}}, {"title": "⑥ three endings", "remove": ["jl", "rail", "A", "B", "bump", "lv", "lp", "le", "vA", "pA", "vB", "pB", "sum", "eA", "eB", "eT", "eTl"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑥ three ways to end", "size": 22}, {"id": "n0", "type": "text", "x": 24, "y": 78, "label": "elastic: A 1 m/s, B 4 m/s", "size": 19}, {"id": "a0", "type": "box", "x": 24, "y": 94, "w": 50, "h": 28, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b0", "type": "box", "x": 74, "y": 94, "w": 400, "h": 28, "label": "8", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "r0", "type": "text", "x": 486, "y": 108, "label": "lost 0 J", "tone": "gray", "size": 19}, {"id": "n1", "type": "text", "x": 24, "y": 164, "label": "restitution 0.5: A 1.5 m/s, B 3 m/s", "size": 19}, {"id": "a1", "type": "box", "x": 24, "y": 180, "w": 112.5, "h": 28, "label": "2.25", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b1", "type": "box", "x": 136.5, "y": 180, "w": 225, "h": 28, "label": "4.5", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "l1", "type": "box", "x": 361.5, "y": 180, "w": 112.5, "h": 28, "label": "2.25", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "r1", "type": "text", "x": 486, "y": 194, "label": "lost 2.25 J", "tone": "gray", "size": 19}, {"id": "n2", "type": "text", "x": 24, "y": 250, "label": "perfectly inelastic (stuck): A 2 m/s, B 2 m/s", "size": 19}, {"id": "a2", "type": "box", "x": 24, "y": 266, "w": 200, "h": 28, "label": "4", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b2", "type": "box", "x": 224, "y": 266, "w": 100, "h": 28, "label": "2", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "l2", "type": "box", "x": 324, "y": 266, "w": 150, "h": 28, "label": "3", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "r2", "type": "text", "x": 486, "y": 280, "label": "lost 3 J", "tone": "gray", "size": 19}, {"id": "p", "type": "text", "x": 24, "y": 340, "label": "total momentum: 6 kg·m/s in all three", "tone": "blue", "size": 19}, {"id": "k0", "type": "box", "x": 24, "y": 364, "w": 16, "h": 16, "tone": "blue", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 48, "y": 372, "label": "A", "size": 18}, {"id": "k1", "type": "box", "x": 88, "y": 364, "w": 16, "h": 16, "tone": "yellow", "fill": "hachure"}, {"id": "kt1", "type": "text", "x": 112, "y": 372, "label": "B", "size": 18}, {"id": "k2", "type": "box", "x": 152, "y": 364, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "kt2", "type": "text", "x": 176, "y": 372, "label": "lost (heat, sound, dents)", "size": 18}], "note": "How much energy the bumper gives back splits the ending three ways: all of it (elastic, nothing lost), about half (2.25 J lost), or none, with the carts stuck together (3 J lost). **Total momentum is 6 in all three.**"}]}
```
:::

Blue arrows are velocity and black arrows are momentum, each length proportional to its value. The bar below splits the 9 J into A's kinetic energy (blue), B's kinetic energy (yellow) and the share stored in the bumper (gray).

The same calculation in code:

```python
mA, mB = 2.0, 1.0            # cart masses (kg)
uA, uB = 3.0, 0.0            # velocities before the collision (m/s)
K0 = 0.5 * mA * uA ** 2 + 0.5 * mB * uB ** 2

def after(J):
    """A gave B an impulse J (third law: B gave A -J)."""
    vA = uA - J / mA
    vB = uB + J / mB
    p = mA * vA + mB * vB
    K = 0.5 * mA * vA ** 2 + 0.5 * mB * vB ** 2
    return vA, vB, p, K

print(" J    vA    vB    p     K    stored/lost")
for J in (0, 1, 2, 3, 4):
    vA, vB, p, K = after(J)
    print(f"{J:2}  {vA:4.1f}  {vB:4.1f}  {p:4.1f}  {K:4.2f}  {K0 - K:4.2f}")

for e, name in ((1.0, "elastic"), (0.5, "restitution 0.5"), (0.0, "perfectly inelastic")):
    J = (1 + e) * (mA * mB / (mA + mB)) * (uA - uB)   # total impulse by the end
    vA, vB, p, K = after(J)
    print(f"{name}: vA={vA:.1f}, vB={vB:.1f}, p={p:.1f}, K={K:.2f}, lost K={K0 - K:.2f}")
```

Output

```text
 J    vA    vB    p     K    stored/lost
 0   3.0   0.0   6.0  9.00  0.00
 1   2.5   1.0   6.0  6.75  2.25
 2   2.0   2.0   6.0  6.00  3.00
 3   1.5   3.0   6.0  6.75  2.25
 4   1.0   4.0   6.0  9.00  0.00
elastic: vA=1.0, vB=4.0, p=6.0, K=9.00, lost K=0.00
restitution 0.5: vA=1.5, vB=3.0, p=6.0, K=6.75, lost K=2.25
perfectly inelastic: vA=2.0, vB=2.0, p=6.0, K=6.00, lost K=3.00
```

The momentum column (p) reads 6.0 on every line, while the kinetic energy column (K) changes from line to line. That difference is the heart of this page.

## Why it works

**Why is momentum always conserved?**

1. During the collision, by the third law, the force on A and the force on B are equal and opposite at every instant.
2. The two forces act **for the same time**. There is only one contact time.
3. So the impulses (force × time) are equal and opposite too. A's change in momentum plus B's change adds to 0.
4. This holds whatever the force's shape (however its strength varied). That is why you don't need to know the middle of the collision.

**Why may kinetic energy not be conserved?**

1. What changes kinetic energy is work (force × **distance moved**).
2. The two forces are the same size, but while touching, the two carts **move different distances**. While the bumper is squeezed, A moves further than B.
3. Suppose, for example, the force were a steady 40 N while squeezing. That takes 0.05 s (40 × 0.05 = an impulse of 2). A averages 2.5 m/s and moves 0.125 m; B averages 1 m/s and moves 0.05 m. Work on A is −40 × 0.125 = −5 J, on B +40 × 0.05 = +2 J, a total of −3 J. Those 3 J are stored in the bumper's 0.075 m of squeeze.
4. If the bumper gives all of it back as it springs out, the collision is elastic; if only part, inelastic. Time is shared by both carts, distance is not, and that alone decides the fate of the two conserved quantities.

::: why
Action and reaction act for the same **time**, so their impulses always cancel. Nothing guarantees they act over the same **distance**, so their work may not cancel.
:::

## Where it breaks

- **With external forces**: track friction or gravity from outside changes the system's momentum. But if the collision is very short, the external impulse during it is small, so "just before and just after" can be treated as conserved.
- **With the wrong system**: take A alone as the system and B's force is external, so A's momentum changes. To use conservation, put both bodies that exchange the force inside the system.
- **An explosion is a perfectly inelastic collision run backward**: the two skaters on the third-law page kept their momentum at 0, but their kinetic energy rose from 0 J to ½ × 50 × 1.2² + ½ × 75 × 0.8² = 36 + 24 = 60 J. Chemical energy from muscles came in.
- **Collisions in two dimensions**: momentum has a direction, so the sideways and the up-down parts are **each** conserved. Even when billiard balls hit at an angle, you write one equation per direction.
- **Can kinetic energy go up?** Not without an outside energy source such as explosives or a spring squeezed in advance. Otherwise the kinetic energy after a collision can't exceed the energy before.

## Compared with

:::: compare
::: col
**Elastic collision**

- Momentum is conserved.
- Kinetic energy is conserved too.
- The bumper gives back everything it took.
- Separating relative speed = approaching relative speed.
- Example: hard billiard balls (nearly elastic)
:::
::: col
**Perfectly inelastic collision**

- Momentum is conserved.
- Some kinetic energy is lost (3 J here).
- The bumper stays squeezed.
- The two objects move off together at one velocity.
- Example: lumps of clay, coupling railway cars
:::
::::

Compare it with the skater on the energy-conservation page too. There, with no friction, mechanical energy was kept. In a collision, even with no friction, kinetic energy drops if the bumper doesn't give it all back. Momentum stubbornly stays at 6 either way.

::: fold
**If you know JavaScript**

Total momentum is "an invariant that must hold after every operation"; total kinetic energy is "a property kept only by some operations (elastic ones)". In the code above, `p` was 6.0 on every line while `K` changed. A bank transfer keeps the total because the subtraction and the addition always happen as a pair. Momentum is kept because action and reaction always come as a pair.

```javascript
// one transfer = writing twice, with opposite signs, in two accounts
const balances = { A: 6, B: 0 };
function transfer(from, to, amount) {
  balances[from] -= amount;
  balances[to] += amount;
}
for (const J of [1, 1, 1, 1]) transfer("A", "B", J);  // four impulses of 1
console.log(balances, balances.A + balances.B);
```

Output

```text
{ A: 2, B: 4 } 6
```

That matches the momenta at the end of the elastic collision (A 2, B 4).
:::

## Check yourself

::: check
2 kg cart A arrives at 3 m/s and sticks to 1 kg cart B, which was at rest. Without the table, find the velocity after they stick and the kinetic energy lost.

Total momentum 6 = (2 + 1) × velocity, so the velocity is 2 m/s. Kinetic energy went from 9 J to ½ × 3 × 2² = 6 J, a loss of 3 J.
:::

::: check
The two carts always receive equal forces during the collision. Why, then, are A's loss of kinetic energy (5 J) and B's gain (2 J) different? Explain in your own words.

Work is force × distance, and while the bumper was squeezed, A moved further than B. Same time, so the same impulse; different distances, so different work.
:::

::: check
Try it again without looking: two balls of equal mass collide elastically, one at 3 m/s and one at rest. Predict the velocities after, and check with momentum and kinetic energy.

The moving ball stops and the resting ball leaves at 3 m/s. Momentum: mass × 3 = mass × 3. Kinetic energy: ½ × mass × 9 = ½ × mass × 9. Both match. That is what a Newton's cradle shows.
:::
