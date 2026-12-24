---
{
  "title": "Newton's third law · Action–reaction pairs",
  "summary": "When A pushes on B, B pushes back on A at the same moment with a force of the same size in the opposite direction. The two forces act on different bodies."
}
---
## Why bother?

Push a friend while you both stand on ice. Why do you slide backward too?

The second law tells you to add up "the forces this object receives". But **where** do those forces come from? A force never appears on its own. It always comes from an interaction between two objects, and that interaction leaves a force on **both** of them. Without that idea you can't answer questions like these.

- How does a person walk forward? You can't push yourself.
- In space, with no air, what does a rocket push against?
- When a truck and a small car collide, which one gets the bigger force?

The third law is the rule "forces always come in pairs". It is what lets the second law, which looks at one object, grow into systems of many objects, and it is where conservation of momentum comes from.

## Names first

- **Interaction**: two objects exerting forces on each other. Pushing, pulling, friction and gravity are all interactions.
- **Newton's third law**: when one object exerts a force on another, the first object receives a force of the same size in the opposite direction (paraphrasing OpenStax §5.5).
- **Action–reaction pair (third-law pair)**: the two forces one interaction leaves on two objects. Which one you call the "action" is not fixed.
- **F(A→B) notation**: "the force A exerts on B". In symbols the third law reads F(A→B) = −F(B→A). The minus sign means "same size, opposite direction".
- **Free-body diagram**: a drawing of one object on its own, showing only the forces it **receives**.
- **System**: the group of objects you choose to analyse together. Forces between objects inside it are **internal forces**; forces from outside are **external forces**.
- **Momentum**: mass × velocity, measured in kg·m/s. It has a direction.

Think of a **handshake**. The moment I grip your hand, you are gripping mine. You can't split it into "the one who gripped" and "the one who was gripped". Forces work the same way.

**The rule for finding the pair** is simple. State any force as "X pushes/pulls Y (in some way)". Its pair is the same sentence with **subject and object swapped**: "Y pushes/pulls X in the same way". Five checks confirm a pair.

| Check | For an action–reaction pair |
|---|---|
| Objects involved | the same two, roles swapped (A→B, B→A) |
| Kind of force | the same (both contact, or both gravity) |
| Size and direction | same size, opposite directions |
| Timing | appear together, vanish together |
| Receiving object | **different** → they go in different free-body diagrams |

## Where we start

Two skaters stand face to face, touching, on frictionless ice. We call right positive.

| | Skater A | Skater B |
|---|---|---|
| Mass | 50 kg | 75 kg |
| Position (from where each started) | 0 m | 0 m |
| Velocity | 0 m/s | 0 m/s |
| Momentum | 0 | 0 |

One event happens: A pushes B with both hands at 150 N for 0.4 s, then the hands part. The vertical forces (weight and the ice holding each skater up) cancel within each skater, so we only look sideways.

## Step by step

Two rules. **One interaction makes two forces at once, and each body accelerates by the force it receives divided by its own mass.**

::: sketch
```json
{"caption": "Skater A (50 kg) pushes B (75 kg) with 150 N for 0.4 s: the force each one receives, and how they move", "kind": "frames", "width": 640, "height": 384, "frames": [{"title": "just before", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "just before (t = 0 s)", "tone": "red", "size": 22}, {"id": "ice", "type": "line", "x": 20, "y": 168, "x2": 620, "y2": 168, "tone": "gray"}, {"id": "zero", "type": "line", "x": 320, "y": 168, "x2": 320, "y2": 176, "tone": "gray"}, {"id": "A", "type": "box", "x": 220, "y": 112, "w": 100, "h": 56, "label": "A 50 kg", "size": 20}, {"id": "B", "type": "box", "x": 320, "y": 112, "w": 100, "h": 56, "label": "B 75 kg", "size": 20}, {"id": "dA", "type": "text", "x": 254.6, "y": 188, "label": "0 m", "tone": "gray", "size": 18}, {"id": "dB", "type": "text", "x": 354.6, "y": 188, "label": "0 m", "tone": "gray", "size": 18}, {"id": "kA", "type": "text", "x": 273.4, "y": 230, "label": "v = 0 and 0", "tone": "blue", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 340, "label": "total momentum = 0 + 0 = 0 kg·m/s", "tone": "blue", "size": 19}], "note": "Two skaters stand touching on the ice. Both have velocity 0 and momentum 0. The up and down forces (weight and the ice holding them up) cancel within each skater, so we only look sideways.", "guess": {"ask": "A pushes B with 150 N. What force does A receive?", "choices": ["none", "150 N to the left", "150 N to the right"], "answer": ["150 N to the left"]}}, {"title": "hands touch", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "hands touch (t = 0 s)", "tone": "red", "size": 22}, {"id": "fA", "type": "arrow", "x": 270, "y": 95, "x2": 165, "y2": 95, "label": "force on A, 150 N", "tone": "red", "size": 18}, {"id": "fB", "type": "arrow", "x": 370, "y": 95, "x2": 475, "y2": 95, "label": "force on B, 150 N", "tone": "red", "size": 18}, {"id": "kA", "type": "arrow", "x": 270, "y": 230, "x2": 180, "y2": 230, "label": "a = −3 m/s²", "tone": "blue", "size": 18}, {"id": "kB", "type": "arrow", "x": 370, "y": 230, "x2": 430, "y2": 230, "label": "a = +2 m/s²", "tone": "blue", "size": 18}], "note": "**One contact**, palms on a back, leaves two forces. B gets 150 N to the right from A; A gets 150 N to the left from B. Same force, but the accelerations are ==A −3 m/s², B +2 m/s²==, because each divides by **its own** mass.", "guess": {"ask": "Who is faster 0.2 s later?", "choices": ["A", "B", "the same"], "answer": ["A"]}}, {"title": "t = 0.2 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "pushing (t = 0.2 s)", "tone": "red", "size": 22}, {"id": "A", "type": "box", "x": 216.4, "y": 112, "w": 100, "h": 56, "label": "A 50 kg", "size": 20}, {"id": "B", "type": "box", "x": 322.4, "y": 112, "w": 100, "h": 56, "label": "B 75 kg", "size": 20}, {"id": "dA", "type": "text", "x": 232.3, "y": 188, "label": "−0.06 m", "tone": "gray", "size": 18}, {"id": "dB", "type": "text", "x": 338.6, "y": 188, "label": "+0.04 m", "tone": "gray", "size": 18}, {"id": "fA", "type": "arrow", "x": 266.4, "y": 95, "x2": 161.4, "y2": 95, "label": "force on A, 150 N", "tone": "red", "size": 18}, {"id": "fB", "type": "arrow", "x": 372.4, "y": 95, "x2": 477.4, "y2": 95, "label": "force on B, 150 N", "tone": "red", "size": 18}, {"id": "kA", "type": "arrow", "x": 266.4, "y": 230, "x2": 221.4, "y2": 230, "label": "v = −0.6 m/s", "tone": "blue", "size": 18}, {"id": "kB", "type": "arrow", "x": 372.4, "y": 230, "x2": 402.4, "y2": 230, "label": "v = +0.4 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 266.4, "y": 290, "x2": 212.4, "y2": 290, "label": "p = −30", "size": 18}, {"id": "pB", "type": "arrow", "x": 372.4, "y": 290, "x2": 426.4, "y2": 290, "label": "p = +30", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 340, "label": "total momentum = (−30) + (+30) = 0 kg·m/s", "tone": "blue", "size": 19}], "note": "In 0.2 s each speeds up by acceleration × 0.2 s: A to −0.6 m/s, B to +0.4 m/s. Momentum is 50 × (−0.6) = **−30** and 75 × 0.4 = **+30**, adding to ==0==.", "guess": {"ask": "What happens to the two forces when the hands part?", "choices": ["only A's stays", "only B's stays", "both vanish"], "answer": ["both vanish"]}}, {"title": "t = 0.4 s, hands part", "remove": ["fA", "fB"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "hands part (t = 0.4 s)", "tone": "red", "size": 22}, {"id": "A", "type": "box", "x": 205.6, "y": 112, "w": 100, "h": 56, "label": "A 50 kg", "size": 20}, {"id": "B", "type": "box", "x": 329.6, "y": 112, "w": 100, "h": 56, "label": "B 75 kg", "size": 20}, {"id": "dA", "type": "text", "x": 221.5, "y": 188, "label": "−0.24 m", "tone": "gray", "size": 18}, {"id": "dB", "type": "text", "x": 345.9, "y": 188, "label": "+0.16 m", "tone": "gray", "size": 18}, {"id": "kA", "type": "arrow", "x": 255.6, "y": 230, "x2": 165.6, "y2": 230, "label": "v = −1.2 m/s", "tone": "blue", "size": 18}, {"id": "kB", "type": "arrow", "x": 379.6, "y": 230, "x2": 439.6, "y2": 230, "label": "v = +0.8 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 255.6, "y": 290, "x2": 147.6, "y2": 290, "label": "p = −60", "size": 18}, {"id": "pB", "type": "arrow", "x": 379.6, "y": 290, "x2": 487.6, "y2": 290, "label": "p = +60", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 340, "label": "total momentum = (−60) + (+60) = 0 kg·m/s", "tone": "blue", "size": 19}], "note": "When the contact ends, **both forces vanish together**. One is never left behind. Velocities are −1.2 and +0.8 m/s, momenta −60 and +60.", "guess": {"ask": "What are their velocities 1 s later?", "choices": ["smaller", "the same", "bigger"], "answer": ["the same"]}}, {"title": "t = 1.4 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "gliding (t = 1.4 s)", "tone": "red", "size": 22}, {"id": "A", "type": "box", "x": 133.6, "y": 112, "w": 100, "h": 56, "label": "A 50 kg", "size": 20}, {"id": "B", "type": "box", "x": 377.6, "y": 112, "w": 100, "h": 56, "label": "B 75 kg", "size": 20}, {"id": "dA", "type": "text", "x": 149.5, "y": 188, "label": "−1.44 m", "tone": "gray", "size": 18}, {"id": "dB", "type": "text", "x": 393.9, "y": 188, "label": "+0.96 m", "tone": "gray", "size": 18}, {"id": "kA", "type": "arrow", "x": 183.6, "y": 230, "x2": 93.6, "y2": 230, "label": "v = −1.2 m/s", "tone": "blue", "size": 18}, {"id": "kB", "type": "arrow", "x": 427.6, "y": 230, "x2": 487.6, "y2": 230, "label": "v = +0.8 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 183.6, "y": 290, "x2": 75.6, "y2": 290, "label": "p = −60", "size": 18}, {"id": "pB", "type": "arrow", "x": 427.6, "y": 290, "x2": 535.6, "y2": 290, "label": "p = +60", "size": 18}], "note": "No sideways force, so by the first law the velocities stay the same. Lighter A drifts away 1.5 times faster: A is at −1.44 m and B at +0.96 m. Total momentum was ==0== from start to finish."}]}
```
:::

Red arrows are forces, drawn on the skater who **receives** each one. Blue arrows are acceleration (a) or velocity (v), and black arrows are momentum (p). The gray numbers are how far each skater has moved from where they started, and every arrow's length is proportional to its value.

The same process in code. The interaction function handing back both forces **at once** is the third law.

```python
def interaction(step):
    """One interaction between A and B. Returns (force on A, force on B) together."""
    f = 150.0 if step < 4 else 0.0   # 150 N only while the hands touch: the first 0.4 s (4 steps)
    return -f, +f                    # same size, opposite directions, two different bodies

mA, mB = 50.0, 75.0                  # masses (kg)
vA = vB = xA = xB = 0.0              # velocity (m/s), position (m), right is +
dt = 0.1                             # advance 0.1 s at a time
for step in range(15):
    if step in (0, 2, 4, 14):
        pA, pB = mA * vA, mB * vB    # momentum = mass × velocity
        print(f"t={step * dt:.1f}  vA={vA:+.2f} vB={vB:+.2f}  "
              f"xA={xA:+.2f} xB={xB:+.2f}  pA={pA:+.1f} pB={pB:+.1f}")
    fA, fB = interaction(step)
    aA, aB = fA / mA, fB / mB        # each divides by its own mass
    nA, nB = vA + aA * dt, vB + aB * dt
    xA += (vA + nA) / 2 * dt
    xB += (vB + nB) / 2 * dt
    vA, vB = nA, nB
```

Output

```text
t=0.0  vA=+0.00 vB=+0.00  xA=+0.00 xB=+0.00  pA=+0.0 pB=+0.0
t=0.2  vA=-0.60 vB=+0.40  xA=-0.06 xB=+0.04  pA=-30.0 pB=+30.0
t=0.4  vA=-1.20 vB=+0.80  xA=-0.24 xB=+0.16  pA=-60.0 pB=+60.0
t=1.4  vA=-1.20 vB=+0.80  xA=-1.44 xB=+0.96  pA=-60.0 pB=+60.0
```

Now suppose A stays still and **B pushes A** with the same 150 N for 0.4 s. The interaction is identical: A receives 150 N to the left and B receives 150 N to the right, so the result is exactly the same. Physics doesn't know "who pushed". It only knows what size of force passed across the contact. That is why neither force is officially "the action".

## Why it works

1. **A force is one end of an interaction.** Palm and back meet at one surface. There, A's hand presses B to the right and B's back presses A to the left. One contact makes two forces.
2. **Unequal sizes would let a system speed itself up.** If A's push on B were bigger than B's push on A, the pair together would receive no outside force yet keep speeding up in one direction, like lifting yourself into the air by your own bootstraps. Nothing like that is ever seen. Newton used the same argument in the Scholium after the laws of motion in the *Principia*: if two bodies attracting each other pulled unequally, the pair would accelerate forever, against the first law.
3. **Same force for the same time means equal and opposite momentum changes.** Force × time = change in momentum, so 150 × 0.4 = 60 kg·m/s goes to A as minus and to B as plus. The sum is always 0. This is how conservation of momentum comes out of the third law.
4. **They move differently because of mass.** Equal forces, but acceleration is force ÷ mass. "The forces are equal" and "they move the same" are different statements.

::: why
Action and reaction don't cancel for one reason only: **different bodies receive them**. A net force adds up only the forces one body receives. A's table holds just −150 N; B's holds just +150 N. OpenStax §5.5 says it too: the two forces look as if they would cancel, but they act on different systems, so they don't.
:::

## Where it breaks

Common misconceptions, one by one.

| Misconception | What's true | Why |
|---|---|---|
| In a truck-vs-car crash the truck pushes harder | Both get forces of the same size | They are a pair at one contact. If each gets 50,000 N, the 10,000 kg truck's velocity changes at 5 m/s² and the 1,000 kg car's at 50 m/s². The difference in damage is a difference in acceleration. |
| The reaction comes after the action | They appear and vanish together | As at t = 0.4 s in the picture, both drop to 0 when the contact ends. |
| A book's weight and the table's support are action and reaction | Both act on the **book**, so they are not a pair | The pair of the weight is "the book pulling the Earth". The next page lays it out in a table. |
| Action and reaction cancel, so nothing can ever start moving | Each body moves by the forces it receives | The horse-and-cart puzzle, worked out in numbers on the next page. |
| Something rigid like a wall exerts no force | The wall pushes back just as hard | A swimmer pushing off a wall is pushed by the wall (OpenStax §5.5, Figure 5.16). |
| The Earth pulls the apple but the apple doesn't pull the Earth | The apple pulls the Earth just as hard | For a 0.1 kg apple both forces are 0.98 N. The Earth's acceleration is 0.98 ÷ (5.9722 × 10²⁴) ≈ 1.6 × 10⁻²⁵ m/s², just far too small to feel. |

Everyday pairs follow the same rule.

| Scene | The force I give | Its pair (the force that moves me) |
|---|---|---|
| Walking | my foot pushes the ground backward | the ground pushes my foot forward (friction) |
| Swimming | my hand pushes the water backward | the water pushes my hand forward |
| Rocket | the rocket pushes gas backward | the gas pushes the rocket forward |
| Hammering | the hammer pushes the nail | the nail pushes back and stops the hammer |

There are places where the rule breaks. When a force travels through a field with a delay, like the magnetic force between fast-moving charges, the simple "same size at the same instant" form may fail. Then the field itself carries momentum, and conservation of the total momentum, field included, holds instead. For everyday contact forces and gravity you can use the rule as it is.

## Compared with

:::: compare
::: col
**Action–reaction pair**

- Two bodies, A and B, are involved.
- One force on A, one force on B.
- The same kind of force.
- **Always** the same size whenever they interact.
- They go in different free-body diagrams.
:::
::: col
**Balanced forces (equilibrium)**

- Only **one** body is involved.
- Several forces on that body.
- They can be different kinds (gravity + normal force).
- They add to zero **only** when the acceleration is zero.
- They go in the same free-body diagram.
:::
::::

It also resembles double-entry bookkeeping. Each transaction is written twice, as a debit and a credit with opposite signs; each interaction is recorded twice, on two bodies with opposite signs. Individual accounts change, but the total always balances to zero.

::: fold
**If you know JavaScript**

When you add an edge to an undirected graph, `graph[a].push(b)` must be followed by `graph[b].push(a)`. Interactions are the same. Just as the Python function returns both forces at once, code that records only one side is a bug that breaks the third law.

```javascript
const forces = { A: [], B: [] };     // each body's list of received forces
function interact(from, to, f) {     // one interaction = two records
  forces[to].push(+f);               // force received by `to`
  forces[from].push(-f);             // force received by `from` (the pair)
}
interact("A", "B", 150);             // A pushes B to the right with 150 N
console.log(forces, forces.A[0] + forces.B[0]);
```

Output

```text
{ A: [ -150 ], B: [ 150 ] } 0
```
:::

## Check yourself

::: check
Put the pair of "the force A exerts on B" into words. Whose free-body diagram does that pair go into?

"The force B exerts on A". Same size, opposite direction, and since A receives it, it goes into A's free-body diagram.
:::

::: check
If skater A weighed 25 kg, what would A's velocity be after 0.4 s? Does B's velocity change?

A still receives 150 N to the left, so the acceleration is −150 ÷ 25 = −6 m/s², giving −2.4 m/s after 0.4 s. B still receives 150 N to the right, so B still ends at +0.8 m/s. The momenta are −60 and +60, adding to 0.
:::

::: check
When an apple falls to the ground, does the Earth move toward the apple? Why can't we feel it?

It does. The apple pulls the Earth with a force the same size as the Earth's pull on the apple. But the Earth's mass is so huge that its acceleration is around 10⁻²⁵ m/s², far too small to measure.
:::

::: check
Rewrite it without looking: list the five checks from "the rule for finding the pair". Which one most clearly separates a pair from equilibrium?

Same two bodies with roles swapped; same kind; same size, opposite direction; appear and vanish together; received by different bodies. The last one is the key: in equilibrium, both forces act on the same body.
:::
