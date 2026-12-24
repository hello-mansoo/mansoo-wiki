---
{
  "title": "Laws of thermodynamics · entropy",
  "summary": "Energy is conserved (first law), but on its own it only drifts toward arrangements with more ways, so entropy grows (second law)."
}
---
## Why bother?

Could a lukewarm coffee turn hot on one side and cold on the other all by itself? The energy total would be fine with that. A cart resting on the floor could even gather the floor's heat and start rolling again, and energy would still be conserved.

Yet none of this happens. Thermodynamics fixes the **amount** of energy (first law) and also the **direction** of change (second law). The limit on engine efficiency and the reason a fridge needs electricity both come from here.

## Names first

- **System and internal energy**: the system is the lump of matter we are watching; internal energy (U) is the total energy of the molecules inside it.
- **Heat and work**: heat (Q) is energy that moves because of a temperature difference; work (W) is work the system does on the outside.
- **Zeroth law**: if A and C are in thermal equilibrium, and B and C are too, then A and B are as well. That's why we can trust a thermometer.
- **First law**: ΔU = Q − W. Internal energy changes by the heat taken in minus the work done on the outside (the sign convention of OpenStax Vol. 2 §3.3).
- **Microstate and macrostate**: a microstate is exactly how the energy sits on each molecule; a macrostate is what you see from outside, such as "A has this many units of energy".
- **Entropy**: a quantity set by the number of microstates (Ω, omega) that make one macrostate. S = k·ln Ω, where k is the Boltzmann constant, 1.380649 × 10⁻²³ J/K, and ln is the natural log. When heat Q flows in slowly at temperature T (in kelvin), ΔS = Q/T.
- **Second law**: the entropy of an isolated system never goes down. Equivalently, heat never flows by itself from cold to hot.
- **Third law**: no finite number of steps reaches absolute zero (0 K).

Picture shuffling a deck of cards. There is exactly one arrangement in order and an enormous number of jumbled ones. So a shuffle almost always lands on jumbled.

## Step by step

Start with two tiny blocks, A and B. Each has 3 energy slots (oscillators), and together they share 6 energy units (quanta). At first **A holds all 6** (hot) and B holds none (cold). Quanta hop between neighboring slots at random. This is the smallest example of the Einstein solid, a microscopic model of heat.

After a long time every microstate shows up equally often. So the chance that "A has so many quanta" is proportional to how many arrangements give it.

::: sketch
```json
{"caption": "Six energy quanta spreading from A to B: how many microstates each macrostate has", "kind": "frames", "width": 780, "height": 470, "frames": [{"title": "6 : 0", "add": [{"id": "Ah", "type": "text", "x": 40, "y": 46, "label": "A (3 oscillators)", "size": 20}, {"id": "Bh", "type": "text", "x": 460, "y": 46, "label": "B (3 oscillators)", "size": 20}, {"id": "axis", "type": "line", "x": 70, "y": 412, "x2": 740, "y2": 412, "tone": "gray"}, {"id": "a0", "type": "box", "x": 40, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "a0d0", "type": "circle", "x": 56, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a0d1", "type": "circle", "x": 72, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a0d2", "type": "circle", "x": 88, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a1", "type": "box", "x": 116, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "a1d0", "type": "circle", "x": 132, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a1d1", "type": "circle", "x": 148, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a2", "type": "box", "x": 192, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "a2d0", "type": "circle", "x": 208, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "b0", "type": "box", "x": 460, "y": 74, "w": 64, "h": 64}, {"id": "b1", "type": "box", "x": 536, "y": 74, "w": 64, "h": 64}, {"id": "b2", "type": "box", "x": 612, "y": 74, "w": 64, "h": 64}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 28 ways × B 1 way = 28 ways", "tone": "red", "size": 22}, {"id": "lab0", "type": "text", "x": 104.1, "y": 432, "label": "6:0", "size": 19}, {"id": "bar0", "type": "box", "x": 92, "y": 375.6, "w": 52, "h": 36.4, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 107, "y": 359.6, "label": "28", "size": 19}, {"id": "lab1", "type": "text", "x": 196.1, "y": 432, "label": "5:1", "size": 19}, {"id": "lab2", "type": "text", "x": 288.1, "y": 432, "label": "4:2", "size": 19}, {"id": "lab3", "type": "text", "x": 380.1, "y": 432, "label": "3:3", "size": 19}, {"id": "lab4", "type": "text", "x": 472.1, "y": 432, "label": "2:4", "size": 19}, {"id": "lab5", "type": "text", "x": 564.1, "y": 432, "label": "1:5", "size": 19}, {"id": "lab6", "type": "text", "x": 656.1, "y": 432, "label": "0:6", "size": 19}], "note": "A holds all 6 quanta. There are 28 ways to put 6 quanta into A's 3 oscillators and 1 way for B, so this macrostate has **28 microstates**. The dots show one of them.", "guess": {"ask": "One quantum moves to B (5 : 1). How many ways?", "choices": ["28", "63", "90"], "answer": ["63"]}}, {"title": "5 : 1", "remove": ["a0d2"], "add": [{"id": "b0", "type": "box", "x": 460, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "b0d0", "type": "circle", "x": 476, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "move", "type": "arrow", "x": 280, "y": 106, "x2": 446, "y2": 106, "tone": "red"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 21 ways × B 3 ways = 63 ways", "tone": "red", "size": 22}, {"id": "bar0", "type": "box", "x": 92, "y": 375.6, "w": 52, "h": 36.4, "tone": "blue", "fill": "hachure"}, {"id": "bar1", "type": "box", "x": 184, "y": 330.1, "w": 52, "h": 81.9, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 199, "y": 314.1, "label": "63", "size": 19}], "note": "One quantum moved to B. A can hold 5 in 21 ways and B can hold 1 in 3 ways: 21 × 3 = **63 ways**. More than double."}, {"title": "4 : 2", "remove": ["a1d1"], "add": [{"id": "b1", "type": "box", "x": 536, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "b1d0", "type": "circle", "x": 552, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 15 ways × B 6 ways = 90 ways", "tone": "red", "size": 22}, {"id": "bar1", "type": "box", "x": 184, "y": 330.1, "w": 52, "h": 81.9, "tone": "blue", "fill": "hachure"}, {"id": "bar2", "type": "box", "x": 276, "y": 295, "w": 52, "h": 117, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 291, "y": 279, "label": "90", "size": 19}], "note": "4 : 2 has 15 × 6 = **90 ways**. If quanta hop around at random, the system spends more time where there are more ways.", "guess": {"ask": "How many ways for 3 : 3?", "choices": ["90", "100", "120"], "answer": ["100"]}}, {"title": "3 : 3", "remove": ["a0d1"], "add": [{"id": "b2", "type": "box", "x": 612, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "b2d0", "type": "circle", "x": 628, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 10 ways × B 10 ways = 100 ways", "tone": "red", "size": 22}, {"id": "bar2", "type": "box", "x": 276, "y": 295, "w": 52, "h": 117, "tone": "blue", "fill": "hachure"}, {"id": "bar3", "type": "box", "x": 368, "y": 282, "w": 52, "h": 130, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 377.5, "y": 266, "label": "100", "size": 19}], "note": "3 : 3 has 10 × 10 = ==100 ways==, the most. Equal temperatures: thermal equilibrium.", "guess": {"ask": "How many ways for 2 : 4?", "choices": ["90", "100", "110"], "answer": ["90"]}}, {"title": "2 : 4", "remove": ["a2d0"], "add": [{"id": "a2", "type": "box", "x": 192, "y": 74, "w": 64, "h": 64}, {"id": "b0d1", "type": "circle", "x": 492, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 6 ways × B 15 ways = 90 ways", "tone": "red", "size": 22}, {"id": "bar3", "type": "box", "x": 368, "y": 282, "w": 52, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "bar4", "type": "box", "x": 460, "y": 295, "w": 52, "h": 117, "tone": "red", "fill": "hachure"}, {"id": "val4", "type": "text", "x": 475, "y": 279, "label": "90", "size": 19}], "note": "Go past it to 2 : 4 and the count drops to **90**. So the system doesn't keep going until B is hotter than A."}, {"title": "All splits", "remove": ["a0d0", "a1d0", "b0d0", "b0d1", "b1d0", "b2d0", "move"], "add": [{"id": "a0", "type": "box", "x": 40, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "b0", "type": "box", "x": 460, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "a1", "type": "box", "x": 116, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "b1", "type": "box", "x": 536, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "a2", "type": "box", "x": 192, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "b2", "type": "box", "x": 612, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "462 ways in all · 3:3 is 21.6%, 6:0 is 6.1%", "tone": "red", "size": 22}, {"id": "legend", "type": "text", "x": 40, "y": 226, "label": "number on each bar = ln(ways) = S/k", "size": 19}, {"id": "val0", "type": "text", "x": 99.6, "y": 359.6, "label": "3.33", "size": 18}, {"id": "val1", "type": "text", "x": 191.6, "y": 314.1, "label": "4.14", "size": 18}, {"id": "val2", "type": "text", "x": 283.6, "y": 279, "label": "4.50", "size": 18}, {"id": "bar3", "type": "box", "x": 368, "y": 282, "w": 52, "h": 130, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 375.6, "y": 266, "label": "4.61", "size": 18}, {"id": "bar4", "type": "box", "x": 460, "y": 295, "w": 52, "h": 117, "tone": "blue", "fill": "hachure"}, {"id": "val4", "type": "text", "x": 467.6, "y": 279, "label": "4.50", "size": 18}, {"id": "bar5", "type": "box", "x": 552, "y": 330.1, "w": 52, "h": 81.9, "tone": "blue", "fill": "hachure"}, {"id": "val5", "type": "text", "x": 559.6, "y": 314.1, "label": "4.14", "size": 18}, {"id": "bar6", "type": "box", "x": 644, "y": 375.6, "w": 52, "h": 36.4, "tone": "blue", "fill": "hachure"}, {"id": "val6", "type": "text", "x": 651.6, "y": 359.6, "label": "3.33", "size": 18}], "note": "462 ways in all. 3 : 3 is the most common at 21.6%; the starting 6 : 0 is 6.1%. In units of the Boltzmann constant, the entropy grew from ln 28 = 3.33 to ==ln 100 = 4.61==."}]}
```
:::

The red dots in the slots are the quanta. The red line is A's arrangements × B's arrangements: the number of microstates behind that macrostate. The bars below stack up that count for each macrostate.

```python
from math import comb

N_A = N_B = 3            # 3 energy slots (oscillators) in each block
q = 6                    # 6 energy quanta shared by the two blocks

def ways(n, k):          # ways to share k quanta among n slots
    return comb(k + n - 1, k)

total = sum(ways(N_A, a) * ways(N_B, q - a) for a in range(q + 1))
print("A quanta    ways A    ways B  both  prob")
for a in range(q, -1, -1):
    wa, wb = ways(N_A, a), ways(N_B, q - a)
    print(f"{a:8d}  {wa:8d}  {wb:8d}  {wa * wb:4d}  {wa * wb / total:.3f}")
print("total ways:", total)
```

Output

```text
A quanta    ways A    ways B  both  prob
       6        28         1    28  0.061
       5        21         3    63  0.136
       4        15         6    90  0.195
       3        10        10   100  0.216
       2         6        15    90  0.195
       1         3        21    63  0.136
       0         1        28    28  0.061
total ways: 462
```

The starting state (A has 6) is only 28 of 462 ways. As quanta hop around, the state drifts to where there are more ways, **near 3 : 3**. That is what "heat flows from hot to cold" looks like up close.

Now the same rule with water. Put 1 kg at 80 °C against 1 kg at 20 °C and move heat 10 °C worth (41,860 J) at a time. Water's specific heat (c) is 4,186 J/(kg·K). Adding up Q/T in small slices while the temperature changes gives one block's entropy change as m·c·ln(final temperature ÷ starting temperature).

::: sketch
```json
{"caption": "Moving 41,860 J at a time from 80 °C water to 20 °C water: the entropy changes", "kind": "frames", "width": 800, "height": 430, "frames": [{"title": "80 / 20 °C", "add": [{"id": "H", "type": "box", "x": 40, "y": 96, "w": 150, "h": 200}, {"id": "Hf", "type": "box", "x": 40, "y": 136, "w": 150, "h": 160, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "80 °C", "tone": "red", "size": 22}, {"id": "Hn", "type": "text", "x": 40, "y": 66, "label": "hot water 1 kg", "size": 19}, {"id": "C", "type": "box", "x": 290, "y": 96, "w": 150, "h": 200}, {"id": "Cf", "type": "box", "x": 290, "y": 256, "w": 150, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "20 °C", "tone": "blue", "size": 22}, {"id": "Cn", "type": "text", "x": 290, "y": 66, "label": "cold water 1 kg", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "Start", "size": 22}, {"id": "base", "type": "line", "x": 30, "y": 326, "x2": 450, "y2": 326, "tone": "gray"}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "entropy so far 0 J/K", "size": 20}, {"id": "tot0", "type": "line", "x": 340, "y": 370, "x2": 340, "y2": 402, "tone": "gray"}], "note": "Hot water at 80 °C and cold water at 20 °C, 1 kg each. Say heat moves 10 °C worth at a time: 1 × 4,186 × 10 = **41,860 J**.", "guess": {"ask": "After 41,860 J moves, the two temperatures?", "choices": ["75 °C / 25 °C", "70 °C / 30 °C", "60 °C / 40 °C"], "answer": ["70 °C / 30 °C"]}}, {"title": "70 / 30 °C", "add": [{"id": "Hf", "type": "box", "x": 40, "y": 156, "w": 150, "h": 140, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "70 °C", "tone": "red", "size": 22}, {"id": "Cf", "type": "box", "x": 290, "y": 236, "w": 150, "h": 60, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "30 °C", "tone": "blue", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "Move 1: 41,860 J", "size": 22}, {"id": "heat", "type": "arrow", "x": 200, "y": 156, "x2": 280, "y2": 156, "tone": "red"}, {"id": "heatL", "type": "text", "x": 204, "y": 192, "label": "41,860 J", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "hot side −120.2 J/K", "tone": "red", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "cold side +140.4 J/K", "tone": "blue", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "this move +20.2 J/K", "size": 22}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "entropy so far +20.2 J/K", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 141.2, "h": 24, "tone": "blue", "fill": "hachure"}], "note": "The hot water loses 120.2 J/K of entropy and the cold water gains **140.4 J/K**. Same heat, but the cold water takes it in at a lower temperature, so Q/T is bigger. Sum ==+20.2 J/K==.", "guess": {"ask": "Will the next move's sum be bigger than +20.2?", "choices": ["bigger", "smaller", "the same"], "answer": ["smaller"]}}, {"title": "60 / 40 °C", "add": [{"id": "Hf", "type": "box", "x": 40, "y": 176, "w": 150, "h": 120, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "60 °C", "tone": "red", "size": 22}, {"id": "Cf", "type": "box", "x": 290, "y": 216, "w": 150, "h": 80, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "40 °C", "tone": "blue", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "Move 2: 41,860 J", "size": 22}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "hot side −123.8 J/K", "tone": "red", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "cold side +135.9 J/K", "tone": "blue", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "this move +12.1 J/K", "size": 22}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "entropy so far +32.2 J/K", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 225.6, "h": 24, "tone": "blue", "fill": "hachure"}], "note": "The second move gives −123.8 and +135.9, a sum of **+12.1 J/K**. As the gap closes, each move adds less entropy."}, {"title": "50 / 50 °C", "add": [{"id": "Hf", "type": "box", "x": 40, "y": 196, "w": 150, "h": 100, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "50 °C", "tone": "red", "size": 22}, {"id": "Cf", "type": "box", "x": 290, "y": 196, "w": 150, "h": 100, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "50 °C", "tone": "blue", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "Move 3: 41,860 J", "size": 22}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "hot side −127.6 J/K", "tone": "red", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "cold side +131.6 J/K", "tone": "blue", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "this move +4.0 J/K", "size": 22}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "entropy so far +36.2 J/K", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 253.6, "h": 24, "tone": "blue", "fill": "hachure"}], "note": "Both are 50 °C now. This move adds +4.0, for ==+36.2 J/K== so far. It never went down once.", "guess": {"ask": "Move once more past 50 °C. The sum?", "choices": ["+4.0 J/K", "0 J/K", "−4.0 J/K"], "answer": ["−4.0 J/K"]}}, {"title": "Backwards?", "add": [{"id": "H", "type": "box", "x": 40, "y": 96, "w": 150, "h": 200, "tone": "gray"}, {"id": "Hf", "type": "box", "x": 40, "y": 216, "w": 150, "h": 80, "tone": "gray", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "40 °C", "tone": "gray", "size": 22}, {"id": "C", "type": "box", "x": 290, "y": 96, "w": 150, "h": 200, "tone": "gray"}, {"id": "Cf", "type": "box", "x": 290, "y": 176, "w": 150, "h": 120, "tone": "gray", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "60 °C", "tone": "gray", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "One more, past equal?", "tone": "gray", "size": 22}, {"id": "heat", "type": "arrow", "x": 200, "y": 156, "x2": 280, "y2": 156, "tone": "gray"}, {"id": "heatL", "type": "text", "x": 204, "y": 192, "label": "41,860 J", "tone": "gray", "size": 18}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "hot side −131.6 J/K", "tone": "gray", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "cold side +127.6 J/K", "tone": "gray", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "this move −4.0 J/K", "tone": "gray", "size": 22}, {"id": "no", "type": "text", "x": 500, "y": 232, "label": "→ never on its own", "tone": "red", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 253.6, "h": 24, "tone": "gray", "fill": "hachure"}], "note": "Move once more and split into 40 °C and 60 °C, and the sum is **−4.0 J/K**. Entropy would fall, so this never happens on its own. It stops at 50 °C."}]}
```
:::

On the left are the two temperatures, on the right the entropy changes of this move, and the bar below is the entropy added so far.

```python
from math import log

m, c = 1.0, 4186.0                 # 1 kg of water each, specific heat J/(kg·K)
hot, cold = 353.15, 293.15         # 80 °C and 20 °C in kelvin
total = 0.0
for step in range(3):              # move 10 °C worth of heat (41,860 J) at a time
    dS_hot = m * c * log((hot - 10) / hot)      # hot water: loses heat
    dS_cold = m * c * log((cold + 10) / cold)   # cold water: gains heat
    hot, cold = hot - 10, cold + 10
    total += dS_hot + dS_cold
    print(f"{hot - 273.15:.0f} °C / {cold - 273.15:.0f} °C: hot side {dS_hot:.1f}, cold side {dS_cold:+.1f}, sum {dS_hot + dS_cold:+.1f} J/K")
print(f"total entropy change {total:+.1f} J/K")
back = m * c * log((hot - 10) / hot) + m * c * log((cold + 10) / cold)
print(f"one more move (40 °C / 60 °C): {back:+.1f} J/K")
```

Output

```text
70 °C / 30 °C: hot side -120.2, cold side +140.4, sum +20.2 J/K
60 °C / 40 °C: hot side -123.8, cold side +135.9, sum +12.1 J/K
50 °C / 50 °C: hot side -127.6, cold side +131.6, sum +4.0 J/K
total entropy change +36.2 J/K
one more move (40 °C / 60 °C): -4.0 J/K
```

Every move adds up to a plus. The same heat entering at a lower temperature gives a bigger Q/T. One more move past 50 °C would give a minus, so things never go that way on their own.

## Why it works

1. The first law is mechanical energy conservation with a "heat" column added. Energy that seemed to vanish to friction goes into internal energy.
2. The second law is not a new force but **a counting problem**. The microscopic rules run equally well forwards and backwards, but if one macrostate has overwhelmingly more arrangements, the system is almost always found there.
3. The bigger the object, the more extreme the lean. With 6 quanta the chance of being back in the starting state is 6.1%; with 10²³ molecules it is effectively zero.

## Where it breaks

- **Small systems jitter**: in a tiny system like the table above, entropy really does dip for a moment now and then. The second law is about overwhelming odds in large systems.
- **Only for isolated systems**: the inside of a fridge loses entropy, but the fridge dumps more heat out the back, so the total still grows. Living things work the same way.
- **"Entropy = disorder" is an analogy**: the precise definition is the number of arrangements (or Q/T). Even orderly-looking structures such as crystals form while raising the entropy around them.
- **Sign conventions differ between books**: some write the first law as ΔU = Q + W, with W the work done **on** the system. Same content, opposite direction for work.

## Check yourself

::: check
In the table, why does 3 : 3 show up more often than A holding all 6?

If every microstate is equally likely, the macrostate with more arrangements shows up more often. 3 : 3 has 100 ways; 6 : 0 has 28.
:::

::: check
100 J of heat leaves an object at 300 K and enters one at 200 K. What happens to the total entropy?

−100/300 + 100/200 ≈ −0.333 + 0.5 = +0.167 J/K, so it rises. The reverse would lower it by the same amount, so it doesn't happen by itself.
:::

::: check
Rebuild it without looking: write the table for mixing 1 kg of 80 °C water with 1 kg of 20 °C water, 10 °C worth at a time, and say why each move's entropy sum is positive.

+20.2, +12.1 and +4.0 J/K. Each move is the same 41,860 J, but the cold side takes it in at a lower temperature, so its Q/T is bigger and it gains more entropy than the hot side loses.
:::
