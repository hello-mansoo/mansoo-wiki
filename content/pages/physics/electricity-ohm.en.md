---
{
  "title": "Current · voltage · resistance · Ohm's law",
  "summary": "Voltage is energy per coulomb, current is charge per second, resistance is how much the flow is held back, and V = IR ties them together."
}
---
## Why bother?

A phone charger says "5 V 2 A". What does that mean? Why do two bulbs get dimmer when you wire them in one line, but stay bright side by side? Why is it risky to plug lots of devices into one power strip?

Know three quantities, voltage, current and resistance, and the rule that links them (Ohm's law), and you can answer all of these. Computer circuits deal with the same three quantities in the end.

## Names first

- **Electric charge**: how much electricity something carries. Its symbol is q and its unit is the coulomb (C).
- **Current**: how much charge passes one cross-section of a wire each second. Its symbol is I and its unit is the ampere (A = C/s). By convention it flows out of the + terminal and into the − terminal (the electrons actually move the other way).
- **Voltage**: the energy one coulomb of charge gains or loses between two points; also called potential difference. Its symbol is V and its unit is the volt (V = J/C). The potential at one point is its voltage measured from a reference point (0 V).
- **Resistance**: how hard it is for current to flow. Its symbol is R and its unit is the ohm (Ω).
- **Ohm's law**: in many conductors, V = I·R. At the same voltage, more resistance means less current.
- **Power**: electrical energy used each second. P = V·I, in watts (W = J/s). A "5 V 2 A" charger is 5 × 2 = 10 W.
- **Series and parallel**: connect things one after another in a single line and they are in series; connect both ends to the same two points, side by side, and they are in parallel.

Compared with water, voltage is a "height difference", current is "how much water flows", and resistance is "a narrow pipe". We'll see below where this picture breaks.

## Step by step

We start with one 12 V battery and two resistors, 2 Ω and 4 Ω. Call the − terminal 0 V and the + terminal 12 V. The event is "charge passes through one resistor", and the rule is **each resistor drops the potential by current × resistance**. First we go around once in series, then we rewire in parallel.

::: sketch
```json
{"caption": "A 12 V battery with 2 Ω and 4 Ω: follow the potential around in series, then rewire in parallel", "kind": "frames", "width": 900, "height": 440, "frames": [{"title": "Series circuit", "add": [{"id": "wl1", "type": "line", "x": 90, "y": 100, "x2": 90, "y2": 200}, {"id": "wl2", "type": "line", "x": 90, "y": 216, "x2": 90, "y2": 330}, {"id": "plus", "type": "line", "x": 64, "y": 200, "x2": 116, "y2": 200}, {"id": "minus", "type": "line", "x": 77, "y": 216, "x2": 103, "y2": 216}, {"id": "batL", "type": "text", "x": 124, "y": 212, "label": "battery 12 V", "size": 20}, {"id": "plusL", "type": "text", "x": 38, "y": 190, "label": "+", "size": 20}, {"id": "bot", "type": "line", "x": 520, "y": 330, "x2": 90, "y2": 330}, {"id": "title", "type": "text", "x": 24, "y": 30, "label": "Series: one path", "size": 22}, {"id": "t1", "type": "line", "x": 90, "y": 100, "x2": 240, "y2": 100}, {"id": "R1", "type": "box", "x": 240, "y": 82, "w": 80, "h": 36, "label": "2 Ω", "size": 22}, {"id": "t2", "type": "line", "x": 320, "y": 100, "x2": 520, "y2": 100}, {"id": "r1", "type": "line", "x": 520, "y": 100, "x2": 520, "y2": 180}, {"id": "R2", "type": "box", "x": 498, "y": 180, "w": 44, "h": 80, "label": "4 Ω", "size": 20}, {"id": "r2", "type": "line", "x": 520, "y": 260, "x2": 520, "y2": 330}, {"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "battery 12 V", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "2 Ω and 4 Ω in one line", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "+ is 12 V, − is 0 V", "tone": "gray", "size": 20}], "note": "A 12 V battery with 2 Ω and 4 Ω in one line. The wire on the + terminal is at **12 V**; the wire on the − terminal is at 0 V.", "guess": {"ask": "What current flows?", "choices": ["2 A", "3 A", "6 A"], "answer": ["2 A"]}}, {"title": "Current", "add": [{"id": "cT", "type": "arrow", "x": 360, "y": 66, "x2": 450, "y2": 66, "tone": "blue"}, {"id": "cTL", "type": "text", "x": 300, "y": 66, "label": "2 A", "tone": "blue", "size": 20}, {"id": "cR", "type": "arrow", "x": 546, "y": 120, "x2": 546, "y2": 170, "tone": "blue"}, {"id": "cB", "type": "arrow", "x": 450, "y": 362, "x2": 360, "y2": 362, "tone": "blue"}, {"id": "cBL", "type": "text", "x": 462, "y": 362, "label": "2 A", "tone": "blue", "size": 20}, {"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "gray", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "total resistance", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "2 + 4 = 6 Ω", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "current", "size": 20}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "12 ÷ 6 = 2 A", "tone": "red", "size": 22}], "note": "There is only one path, so the total resistance is 2 + 4 = 6 Ω. The current is 12 ÷ 6 = **2 A**, and it is ==the same 2 A== in every wire.", "guess": {"ask": "Potential after the 2 Ω?", "choices": ["10 V", "8 V", "4 V"], "answer": ["8 V"]}}, {"title": "Through 2 Ω", "add": [{"id": "v1", "type": "text", "x": 400, "y": 132, "label": "8 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "through 2 Ω", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "2 A × 2 Ω = 4 V ↓", "tone": "red", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "12 − 4 = 8 V", "size": 22}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "power 4 × 2 = 8 W", "tone": "gray", "size": 20}], "note": "Through 2 Ω the potential drops 2 A × 2 Ω = 4 V, to **8 V**. This resistor turns 8 J into heat every second (8 W).", "guess": {"ask": "Voltage dropped across the 4 Ω?", "choices": ["4 V", "6 V", "8 V"], "answer": ["8 V"]}}, {"title": "Through 4 Ω", "add": [{"id": "v1", "type": "text", "x": 400, "y": 132, "label": "8 V", "tone": "gray", "size": 22}, {"id": "v2", "type": "text", "x": 240, "y": 300, "label": "0 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "through 4 Ω", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "2 A × 4 Ω = 8 V ↓", "tone": "red", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "8 − 8 = 0 V", "size": 22}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "power 8 × 2 = 16 W", "tone": "gray", "size": 20}, {"id": "p4", "type": "text", "x": 580, "y": 272, "label": "drops add up: 4 + 8 = 12 V", "size": 20}], "note": "Another 8 V drops across 4 Ω: **0 V**, back at the − terminal. The drops add to 4 + 8 = ==12 V==, the battery's voltage. Power here is 16 W."}, {"title": "Parallel", "remove": ["cT", "cTL", "cR", "cB", "cBL", "v1", "p3", "p4"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Parallel: side by side", "size": 22}, {"id": "t1", "type": "line", "x": 90, "y": 100, "x2": 300, "y2": 100}, {"id": "t2", "type": "line", "x": 300, "y": 100, "x2": 520, "y2": 100}, {"id": "a1", "type": "line", "x": 300, "y": 100, "x2": 300, "y2": 180}, {"id": "R1", "type": "box", "x": 278, "y": 180, "w": 44, "h": 80, "label": "2 Ω", "size": 20}, {"id": "a2", "type": "line", "x": 300, "y": 260, "x2": 300, "y2": 330}, {"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "red", "size": 22}, {"id": "v2", "type": "text", "x": 140, "y": 300, "label": "0 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "both resistors sit", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "on the same two wires", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "each gets 12 V", "tone": "red", "size": 22}], "note": "Now the two resistors sit side by side. Both span the top wire (12 V) and the bottom wire (0 V), so **each gets 12 V**.", "guess": {"ask": "In parallel, current through the 2 Ω?", "choices": ["2 A", "4 A", "6 A"], "answer": ["6 A"]}}, {"title": "Branch currents", "add": [{"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "gray", "size": 22}, {"id": "v2", "type": "text", "x": 140, "y": 300, "label": "0 V", "tone": "gray", "size": 22}, {"id": "cA", "type": "arrow", "x": 266, "y": 120, "x2": 266, "y2": 170, "tone": "blue"}, {"id": "cAL", "type": "text", "x": 222.9, "y": 145, "label": "6 A", "tone": "blue", "size": 20}, {"id": "cR", "type": "arrow", "x": 486, "y": 120, "x2": 486, "y2": 170, "tone": "blue"}, {"id": "cRL", "type": "text", "x": 442.9, "y": 145, "label": "3 A", "tone": "blue", "size": 20}, {"id": "cT", "type": "arrow", "x": 150, "y": 66, "x2": 240, "y2": 66, "tone": "blue"}, {"id": "cTL", "type": "text", "x": 252, "y": 66, "label": "9 A", "tone": "blue", "size": 20}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "2 Ω: 12 ÷ 2 = 6 A", "size": 22}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "4 Ω: 12 ÷ 4 = 3 A", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "total 9 A", "tone": "red", "size": 22}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "combined 12 ÷ 9 ≈ 1.333 Ω", "size": 20}], "note": "12 ÷ 2 = **6 A** flows through 2 Ω and 3 A through 4 Ω. The battery sends out ==9 A==, and the combined resistance is 12 ÷ 9 ≈ 1.333 Ω, less than even 2 Ω."}, {"title": "Power", "remove": ["p3"], "add": [{"id": "p0", "type": "text", "x": 580, "y": 96, "label": "power 72 + 36 = 108 W", "tone": "red", "size": 22}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "in series 8 + 16 = 24 W", "tone": "gray", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "108 ÷ 24 = 4.5×", "size": 22}], "note": "Power is 12 × 6 + 12 × 3 = **108 W**, ==4.5 times== the 24 W in series. Plug many devices into one power strip and current and power pile up like this."}]}
```
:::

Red numbers are the potential of that wire, blue arrows are current. The right side shows this step's arithmetic.

The same calculation in code:

```python
V = 12.0                       # battery voltage (V)
R1, R2 = 2.0, 4.0              # resistances (Ω)

I = V / (R1 + R2)              # series: the same current passes both resistors in turn
print("series current:", I, "A")
potential = V                  # potential (V) of the point we're at, starting from the + terminal
for name, R in (("R1", R1), ("R2", R2)):
    drop = I * R               # Ohm's law: voltage drop = current × resistance
    potential -= drop
    print(f"after {name}: potential {potential:.1f} V (drop {drop:.1f} V, power {drop * I:.1f} W)")

I1, I2 = V / R1, V / R2        # parallel: each resistor gets the full 12 V
print("parallel currents:", I1, "+", I2, "=", I1 + I2, "A, combined resistance", round(V / (I1 + I2), 3), "Ω")
print("parallel power:", V * I1, "+", V * I2, "=", V * (I1 + I2), "W")
```

Output

```text
series current: 2.0 A
after R1: potential 8.0 V (drop 4.0 V, power 8.0 W)
after R2: potential 0.0 V (drop 8.0 V, power 16.0 W)
parallel currents: 6.0 + 3.0 = 9.0 A, combined resistance 1.333 Ω
parallel power: 72.0 + 36.0 = 108.0 W
```

In series there is one current (2 A), and the voltage splits in proportion to resistance: 4 V and 8 V. In parallel there is one voltage (12 V), and the current splits in inverse proportion: 6 A and 3 A. The parallel circuit draws 4.5 times the current and 4.5 times the power.

## Why it works

1. Go around once and come back to where you started, and the potential must be back where it started too. So the voltage drops across the resistors add up to the battery voltage (Kirchhoff's voltage law). It is energy conservation in other words.
2. In a single line there is nowhere for charge to pile up, so the same current flows everywhere. That's why the bigger resistor gets the bigger voltage.
3. Parallel branches have their ends on the same two points, so they get the same voltage. An extra path means more total current, and the combined resistance is smaller than any one resistor: 1/R = 1/R₁ + 1/R₂.
4. Plugging devices into a power strip connects them in parallel. Each device adds its current, so the strip's cable carries more and more current; past what the cable can handle, it heats up.

## Where it breaks

- **Ohm's law isn't a law for every part**: diodes and incandescent bulb filaments change their resistance with the current, so voltage and current are not proportional (OpenStax Vol. 2 §9.4).
- **Batteries have resistance too**: a real battery has internal resistance, so its terminal voltage sags as the current grows. The calculation above uses an ideal battery.
- **Where the water picture breaks**: water pours out of a cut pipe, but current simply stops when a circuit is cut. The charge is already everywhere in the circuit; the battery only pushes it around.
- **AC is a separate story**: household electricity is alternating current (AC), whose direction keeps flipping, and is described with RMS (effective) values. This page covers direct current (DC) only.

## Compared with

:::: compare
::: col
**Series (one line)**

One current. The voltage splits. Combined resistance adds up (2 + 4 = 6 Ω), so it grows. If one part breaks, everything goes dark.
:::
::: col
**Parallel (side by side)**

One voltage. The current splits. Combined resistance adds as reciprocals (1.333 Ω), so it shrinks. If one part breaks, the rest stay on.
:::
::::

::: fold
**If you know JavaScript**

Combining resistors is a single fold (`reduce`) over an array. Series just adds; parallel adds the reciprocals and takes the reciprocal of the sum.

```javascript
const series = (...rs) => rs.reduce((a, r) => a + r, 0);
const parallel = (...rs) => 1 / rs.reduce((a, r) => a + 1 / r, 0);
console.log(series(2, 4), parallel(2, 4).toFixed(3));
```

Output

```text
6 1.333
```
:::

## Check yourself

::: check
Connect a single 6 Ω resistor to a 12 V battery. What are the current and the power?

Current 12 ÷ 6 = 2 A, power 12 × 2 = 24 W. Exactly the same as the series circuit above (2 Ω + 4 Ω = 6 Ω).
:::

::: check
Explain with voltage why two identical bulbs in series are dimmer than one bulb alone.

In series the battery's voltage is split between the two bulbs, so each gets half. The current drops too, so each bulb's power (V × I) drops.
:::

::: check
Redraw it without looking: draw the 12 V, 2 Ω, 4 Ω series circuit and write the potential on every wire.

From the + terminal up to the 2 Ω: 12 V. Between the 2 Ω and the 4 Ω: 8 V. After the 4 Ω back to the − terminal: 0 V. The current is 2 A everywhere.
:::
