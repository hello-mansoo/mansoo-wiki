---
{
  "title": "How a rocket moves: action–reaction and the rocket equation",
  "summary": "A rocket doesn't push on the air; it pushes on the gas it throws out, and the gas pushes back on it just as hard."
}
---
## Why bother?

A walker pushes on the ground and a swimmer pushes on the water. So what does a rocket in space push on?

Some people really answered "there's nothing to push on, so a rocket can't work in space". This case shows **where** to look for the partner force in Newton's third law. Once you see it, you can also work out why loading more fuel doesn't add speed in proportion.

## Names first

- **Thrust**: the force of the gas pushing the rocket forward. It is the partner of the rocket pushing the gas backward.
- **Exhaust speed**: how fast the gas leaves backward, as seen from the rocket. Its symbol is u.
- **Momentum**: mass × velocity, in kg·m/s, with a direction.
- **Rocket equation**: also called the Tsiolkovsky equation. With no outside force, the change in speed is Δv = u·ln(M₀/M), where M₀ is the starting mass, M the final mass and ln the natural log (OpenStax §9.7).

On an ice rink, throw a heavy ball backward and your body slides forward, doesn't it? A rocket is a machine that throws gas instead of a ball, a lot of it and very fast.

## Step by step

First, the events in time order.

| When | What happened |
|---|---|
| 1920-01-13 | A New York Times editorial criticized Robert Goddard, who was working on liquid-fuel rockets, arguing in effect that in a vacuum a rocket has nothing to push against and cannot work. |
| 1969-07-16 | Apollo 11 launched. |
| 1969-07-17 | The same paper ran "A Correction", stating that a rocket works in a vacuum as well as in the atmosphere. |

Now let's check with arithmetic that it really works in a vacuum. We start with a 100 kg rocket at rest in space, 40 kg of which is fuel. Picture the fuel split into ten 4 kg packets, thrown backward one at a time at 1,000 m/s as seen from the rocket. One rule: **momentum before the throw = the rocket's momentum after + the packet's momentum.**

::: sketch
```json
{"caption": "A 100 kg rocket throwing 4 kg packets of fuel backwards at 1,000 m/s: mass, speed and the momentum ledger", "kind": "frames", "width": 860, "height": 450, "frames": [{"title": "Start", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Start: at rest in space", "size": 22}, {"id": "body", "type": "box", "x": 300, "y": 92, "w": 260, "h": 66}, {"id": "nose1", "type": "line", "x": 560, "y": 92, "x2": 600, "y2": 125}, {"id": "nose2", "type": "line", "x": 600, "y": 125, "x2": 560, "y2": 158}, {"id": "f0", "type": "box", "x": 310, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f1", "type": "box", "x": 328, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f2", "type": "box", "x": 346, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f3", "type": "box", "x": 364, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f4", "type": "box", "x": 382, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f5", "type": "box", "x": 400, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f6", "type": "box", "x": 418, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f7", "type": "box", "x": 436, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f8", "type": "box", "x": 454, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f9", "type": "box", "x": 472, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "pay", "type": "text", "x": 494, "y": 125, "label": "60 kg", "size": 18}, {"id": "vaL", "type": "text", "x": 610, "y": 125, "label": "at rest", "tone": "blue", "size": 20}, {"id": "mN", "type": "text", "x": 40, "y": 222, "label": "mass", "size": 20}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 300, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 452, "y": 222, "label": "100 kg", "size": 20}, {"id": "vN", "type": "text", "x": 40, "y": 272, "label": "speed", "size": 20}, {"id": "vV", "type": "text", "x": 152, "y": 272, "label": "0.0 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "momentum: total 0 kg·m/s", "size": 20}], "note": "A 100 kg rocket at rest in space. The ten yellow slots are its 40 kg of fuel in 4 kg packets. Total momentum: **0**.", "guess": {"ask": "Rocket speed after the first packet?", "choices": ["4.0 m/s", "40.0 m/s", "41.7 m/s"], "answer": ["40.0 m/s"]}}, {"title": "Packet 1", "remove": ["f9"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Packet 1 thrown", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 624.4, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "40.0 m/s", "tone": "blue", "size": 20}, {"id": "pk", "type": "circle", "x": 260, "y": 125, "r": 9, "tone": "yellow", "fill": "solid"}, {"id": "pkA", "type": "arrow", "x": 238, "y": 125, "x2": 88, "y2": 125}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −960.0 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 288, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 440, "y": 222, "label": "96 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 176, "y": 272, "label": "40.0 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "momentum: rocket +3,840 · gas thrown −3,840 · total 0", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "this throw +40.0 m/s = 4 × 1,000 ÷ 100", "tone": "red", "size": 20}], "note": "The first packet goes backwards at 1,000 m/s relative to the rocket. The rocket is now 96 kg at **40.0 m/s**; from the ground the packet moves at −960 m/s. Momentum +3,840 and −3,840: ==the total is still 0==.", "guess": {"ask": "Will the second packet add more than 40 m/s?", "choices": ["more", "exactly 40", "less"], "answer": ["more"]}}, {"title": "Packet 2", "remove": ["f8"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Packet 2 thrown", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 639.4, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "81.7 m/s", "tone": "blue", "size": 20}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −918.3 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 276, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 428, "y": 222, "label": "92 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 49, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 201, "y": 272, "label": "81.7 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "momentum: rocket +7,513 · gas thrown −7,513 · total 0", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "this throw +41.7 m/s = 4 × 1,000 ÷ 96", "tone": "red", "size": 20}], "note": "After the second packet: 92 kg, **81.7 m/s**. This time the speed rose by 4,000 ÷ 96 ≈ 41.7 m/s, more than the first 40.0."}, {"title": "Packet 3", "remove": ["f7"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Packet 3 thrown", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 655.1, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "125.1 m/s", "tone": "blue", "size": 20}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −874.9 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 264, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 416, "y": 222, "label": "88 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 75.1, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 227.1, "y": 272, "label": "125.1 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "momentum: rocket +11,013 · gas thrown −11,013 · total 0", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "this throw +43.5 m/s = 4 × 1,000 ÷ 92", "tone": "red", "size": 20}], "note": "After the third: 88 kg, **125.1 m/s**, up 43.5 m/s. The lighter the rocket, ==the more the same 4 kg pushes it==."}, {"title": "Packet 10", "remove": ["f0", "f1", "f2", "f3", "f4", "f5", "f6"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Packet 10 thrown", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 789.2, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "497.7 m/s", "tone": "blue", "size": 20}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −502.3 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 180, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 332, "y": 222, "label": "60 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 298.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 450.6, "y": 272, "label": "497.7 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "momentum: rocket +29,864 · gas thrown −29,864 · total 0", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "this throw +62.5 m/s = 4 × 1,000 ÷ 64", "tone": "red", "size": 20}], "note": "Throw all ten: 60 kg at **497.7 m/s**. The last throw alone added 4,000 ÷ 64 = 62.5 m/s. The momentum total stayed 0 throughout.", "guess": {"ask": "Split into 1,000 packets. Final speed?", "choices": ["497.7 m/s", "510.7 m/s", "1,000 m/s"], "answer": ["510.7 m/s"]}}, {"title": "Finer", "remove": ["pk", "pkA", "pkL", "mB", "mV", "vB", "vV"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Smaller and smaller packets", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 793.9, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "510.8 m/s", "tone": "blue", "size": 20}, {"id": "mN", "type": "text", "x": 40, "y": 222, "label": "10 packets: 497.7 m/s", "size": 20}, {"id": "vN", "type": "text", "x": 40, "y": 262, "label": "100 packets: 509.5 m/s", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 302, "label": "1,000 packets: 510.7 m/s", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 350, "label": "rocket equation 1,000 × ln(100 ÷ 60) = 510.8 m/s", "tone": "red", "size": 20}], "note": "Split the fuel into 100 packets and you get 509.5; into 1,000, 510.7 m/s. Split it ever finer and you reach the rocket equation's ==510.8 m/s==.", "guess": {"ask": "Throw all 40 kg at once?", "choices": ["400 m/s", "497.7 m/s", "510.8 m/s"], "answer": ["400 m/s"]}}, {"title": "All at once", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "All 40 kg in one throw", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 754, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "400.0 m/s", "tone": "blue", "size": 20}, {"id": "pk", "type": "circle", "x": 260, "y": 125, "r": 16, "tone": "yellow", "fill": "solid"}, {"id": "pkA", "type": "arrow", "x": 238, "y": 125, "x2": 88, "y2": 125}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "40 kg · −600.0 m/s", "size": 18}, {"id": "mN", "type": "text", "x": 40, "y": 222, "label": "mass", "size": 20}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 180, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 332, "y": 222, "label": "60 kg", "size": 20}, {"id": "vN", "type": "text", "x": 40, "y": 272, "label": "speed", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 240, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 392, "y": 272, "label": "400.0 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "momentum: rocket +24,000 · gas thrown −24,000 · total 0", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "40 × 1,000 ÷ 100 = 400.0 m/s, less than 497.7 in ten throws", "tone": "red", "size": 20}], "note": "Throw all 40 kg at once and you get only **400 m/s**, because all of the fuel pushed the heavy 100 kg rocket. The lump flies off at −600 m/s, and the momentum total is still 0."}]}
```
:::

Yellow slots are the fuel left and the yellow dot on the left is the packet just thrown. The blue arrow is the rocket's velocity; below it is the ledger of mass, speed and momentum.

```python
import math

def burn(packets, total_fuel=40.0, M0=100.0, u=1000.0, show=False):
    """Split the fuel into equal packets and throw them backwards one at a time."""
    M, v = M0, 0.0                 # current mass (kg) and speed (m/s)
    dm = total_fuel / packets
    for k in range(1, packets + 1):
        # momentum before M·v = after (M-dm)·v' + dm·(v'-u)  →  v' = v + dm·u/M
        v += dm * u / M
        M -= dm
        if show:
            print(f"after packet {k:2d}: mass {M:5.1f} kg, speed {v:6.1f} m/s")
    return v

burn(10, show=True)
for n in (10, 100, 1000):
    print(f"{n:4d} packets: {burn(n):.1f} m/s")
print("rocket equation u·ln(M0/M):", round(1000 * math.log(100 / 60), 1), "m/s")
print("all at once:", burn(1), "m/s")
```

Output

```text
after packet  1: mass  96.0 kg, speed   40.0 m/s
after packet  2: mass  92.0 kg, speed   81.7 m/s
after packet  3: mass  88.0 kg, speed  125.1 m/s
after packet  4: mass  84.0 kg, speed  170.6 m/s
after packet  5: mass  80.0 kg, speed  218.2 m/s
after packet  6: mass  76.0 kg, speed  268.2 m/s
after packet  7: mass  72.0 kg, speed  320.9 m/s
after packet  8: mass  68.0 kg, speed  376.4 m/s
after packet  9: mass  64.0 kg, speed  435.2 m/s
after packet 10: mass  60.0 kg, speed  497.7 m/s
  10 packets: 497.7 m/s
 100 packets: 509.5 m/s
1000 packets: 510.7 m/s
rocket equation u·ln(M0/M): 510.8 m/s
all at once: 400.0 m/s
```

Each throw adds a little more speed than the last: 4,000 ÷ 100 = 40.0, 4,000 ÷ 96 ≈ 41.7, 4,000 ÷ 92 ≈ 43.5 m/s… and the last one 4,000 ÷ 64 = 62.5 m/s. The same 4 kg speeds up a lighter rocket more. The finer you split the fuel (continuous burning), the closer you get to the rocket equation's 510.8 m/s.

## Why it works

1. Find the partner: the partner of "the rocket pushes the gas backward" is "the gas pushes the rocket forward". Both forces act between the rocket and the gas. Air never appears.
2. Treat the rocket and gas as one lump, and the starting momentum, 0, stays 0 to the end. Whatever momentum the gas carries backward, the rocket gains forward.
3. Why a logarithm: the same fuel adds more speed when the remaining mass is smaller (dm·u ÷ M). Keep adding 1/M in tiny slices and you get the natural log.

## Where it breaks

- **Air actually gets in the way**: in the atmosphere there is air resistance and outside pressure, so the same engine gives slightly more thrust in a vacuum.
- **More fuel has diminishing returns**: speed grows only with the log of the mass ratio, so doubling the fuel doesn't double the change in speed. That's why multistage rockets drop their empty tanks.
- **Gravity changes things**: right after launch, gravity is an outside force, so momentum isn't conserved. The calculation above is for empty space with no outside force.
- **Sources for the history**: the 1920 editorial and the 1969 correction were not checked against the original newspaper pages; the account relies on several secondary sources that agree.

## Check yourself

::: check
"A rocket moves because the gas it shoots out pushes on the air." Fix this explanation using the words of the third law.

What pushes the rocket is "the gas pushing the rocket", and its partner is "the rocket pushing the gas". Both act between the rocket and the gas, so they exist without any air.
:::

::: check
Throw all 40 kg of fuel as one lump. What speed do you get, and why is it less than throwing it in pieces?

40 × 1,000 ÷ 100 = 400 m/s. Thrown at once, all of the fuel pushes the heavy 100 kg rocket. Thrown in pieces, the later fuel pushes a rocket that is already lighter, so it makes a bigger change in speed.
:::

::: check
Rebuild it without looking: write down the mass and speed after each of the first three packets.

96 kg at 40.0 m/s, 92 kg at 81.7 m/s, 88 kg at 125.1 m/s. Each throw adds "4 × 1,000 ÷ the mass just before the throw".
:::
