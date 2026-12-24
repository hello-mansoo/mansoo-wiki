---
{
  "title": "Physical quantities, SI units, vectors and scalars",
  "summary": "A physical quantity is a number paired with a unit; quantities with a direction (vectors) add component by component."
}
---
## Why bother?

"I went 5." From that alone, can you tell where I am now?

You can't. Was it 5 m or 5 km (the unit)? East or north (the direction)? Every law of physics is a relation between "number + unit (+ direction)". Mix up units and the answer is off by a factor of 1,000. Drop the direction and you can't answer questions like this one: "I walked 3 m east and then 4 m north, so why am I only 5 m from where I started?"

## Names first

- **Physical quantity**: something you can measure. It always pairs a number with a unit, like 3 m.
- **International System of Units (SI)**: the unit system the whole world shares. It has 7 base units: the second (s, time), metre (m, length), kilogram (kg, mass), ampere (A, electric current), kelvin (K, temperature), mole (mol, amount of substance) and candela (cd, luminous intensity). Since 2019 all seven are defined by fixing the values of constants of nature such as the speed of light (BIPM SI Brochure, 9th edition).
- **Derived unit**: a unit built by multiplying and dividing base units. Speed in m/s and the newton, the unit of force (N = kg·m/s²), are examples.
- **Scalar**: a quantity with size only. Mass, time, distance walked and energy are scalars.
- **Vector**: a quantity with both size and direction. Displacement, velocity, acceleration and force are vectors.
- **Displacement**: the arrow from where you started to where you ended up. It ignores the route and looks only at the two end points.
- **Component**: the share of a vector along each of two perpendicular axes. On this page east is called x and north is called y. Components let you write a vector as a pair of numbers (x, y).

Think of directions like "3 blocks east, 4 blocks north". You need how many blocks (size) and which way (direction) for the directions to work.

## Step by step

Let's apply a walk one leg at a time. We carry two values: the current position (x, y) and the distance walked so far. Both start at 0.

Two rules, too.

1. Add each move to the position (a vector) **component by component**.
2. Add only each move's **size** to the distance walked (a scalar).

::: sketch
```json
{"caption": "Walking 3 m east, 4 m north, 3 m west, 4 m south: position, distance walked, displacement", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Start", "size": 22}, {"id": "d00", "type": "circle", "x": 80, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d01", "type": "circle", "x": 80, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d02", "type": "circle", "x": 80, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d03", "type": "circle", "x": 80, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d04", "type": "circle", "x": 80, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d10", "type": "circle", "x": 140, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d11", "type": "circle", "x": 140, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d12", "type": "circle", "x": 140, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d13", "type": "circle", "x": 140, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d14", "type": "circle", "x": 140, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d20", "type": "circle", "x": 200, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d21", "type": "circle", "x": 200, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d22", "type": "circle", "x": 200, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d23", "type": "circle", "x": 200, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d24", "type": "circle", "x": 200, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d30", "type": "circle", "x": 260, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d31", "type": "circle", "x": 260, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d32", "type": "circle", "x": 260, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d33", "type": "circle", "x": 260, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d34", "type": "circle", "x": 260, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "start", "type": "text", "x": 28, "y": 356, "label": "start", "tone": "gray", "size": 18}, {"id": "north", "type": "text", "x": 29.4, "y": 90, "label": "N ↑", "tone": "gray", "size": 18}, {"id": "east", "type": "text", "x": 280, "y": 356, "label": "E →", "tone": "gray", "size": 18}, {"id": "ph", "type": "text", "x": 400, "y": 80, "label": "Current state", "tone": "gray", "size": 18}, {"id": "pl1", "type": "text", "x": 400, "y": 125, "label": "position (x, y)", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(0, 0) m", "size": 22}, {"id": "pl2", "type": "text", "x": 400, "y": 205, "label": "distance walked", "size": 19}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "0 m", "size": 22}, {"id": "pl3", "type": "text", "x": 400, "y": 285, "label": "displacement size", "size": 19}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "0 m", "tone": "blue", "size": 22}], "note": "The starting point. Position (0, 0), distance walked 0 m. East is x, north is y.", "guess": {"ask": "After 3 m east, where are you?", "choices": ["(3, 0)", "(0, 3)", "(3, 3)"], "answer": ["(3, 0)"]}}, {"title": "3 m east", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "① 3 m east", "tone": "red", "size": 22}, {"id": "leg0", "type": "arrow", "x": 80, "y": 330, "x2": 260, "y2": 330, "tone": "red"}, {"id": "ll0", "type": "text", "x": 129.1, "y": 356, "label": "east 3 m", "tone": "red", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(3, 0) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "3 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "3 m", "tone": "blue", "size": 22}], "note": "Adding the move (3, 0) component by component gives position **(3, 0)**. The distance walked gets the size, 3 m. Only one direction so far, so the two still agree.", "guess": {"ask": "After 4 m more to the north: distance walked and displacement?", "choices": ["7 m and 7 m", "7 m and 5 m", "5 m and 5 m"], "answer": ["7 m and 5 m"]}}, {"title": "4 m north", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "② 4 m north", "tone": "red", "size": 22}, {"id": "leg0", "type": "arrow", "x": 80, "y": 330, "x2": 260, "y2": 330, "tone": "gray"}, {"id": "ll0", "type": "text", "x": 129.1, "y": 356, "label": "east 3 m", "tone": "gray", "size": 19}, {"id": "leg1", "type": "arrow", "x": 260, "y": 330, "x2": 260, "y2": 90, "tone": "red"}, {"id": "ll1", "type": "text", "x": 274, "y": 210, "label": "north 4 m", "tone": "red", "size": 19}, {"id": "disp", "type": "arrow", "x": 80, "y": 330, "x2": 260, "y2": 90, "tone": "blue"}, {"id": "dispL", "type": "text", "x": 24, "y": 120, "label": "displacement", "tone": "blue", "size": 19}, {"id": "dispV", "type": "text", "x": 24, "y": 146, "label": "5 m", "tone": "blue", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(3, 4) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "7 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "5 m", "tone": "blue", "size": 22}], "note": "Adding (0, 4) gives position **(3, 4)**. The distance walked is 3 + 4 = **7 m**, but how far you are from the start (the displacement's size) is ==5 m==."}, {"title": "Direction", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "Direction of the displacement", "size": 22}, {"id": "leg1", "type": "arrow", "x": 260, "y": 330, "x2": 260, "y2": 90, "tone": "gray"}, {"id": "ll1", "type": "text", "x": 274, "y": 210, "label": "north 4 m", "tone": "gray", "size": 19}, {"id": "ang", "type": "text", "x": 130, "y": 308, "label": "53.13°", "tone": "blue", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(3, 4) m", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "7 m", "size": 22}, {"id": "calc", "type": "text", "x": 410, "y": 352, "label": "√(3² + 4²) = 5", "tone": "blue", "size": 19}], "note": "By Pythagoras, the displacement's size is √(3² + 4²) = **5 m**. Its direction is **53.13°** from east toward north. You need both size and direction to pin down a displacement.", "guess": {"ask": "After 3 m west, what is the displacement's size?", "choices": ["2 m", "4 m", "8 m"], "answer": ["4 m"]}}, {"title": "3 m west", "remove": ["ang", "calc"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "③ 3 m west", "tone": "red", "size": 22}, {"id": "leg2", "type": "arrow", "x": 260, "y": 90, "x2": 80, "y2": 90, "tone": "red"}, {"id": "ll2", "type": "text", "x": 126.5, "y": 66, "label": "west 3 m", "tone": "red", "size": 19}, {"id": "disp", "type": "arrow", "x": 80, "y": 330, "x2": 80, "y2": 90, "tone": "blue"}, {"id": "dispL", "type": "text", "x": 94, "y": 196, "label": "displacement", "tone": "blue", "size": 19}, {"id": "dispV", "type": "text", "x": 94, "y": 222, "label": "4 m", "tone": "blue", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(0, 4) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "10 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "4 m", "tone": "blue", "size": 22}], "note": "Adding (−3, 0) gives position **(0, 4)**. The distance walked grows to 10 m, but the displacement ==shrinks to 4 m==. The westward move cancelled the eastward one.", "guess": {"ask": "After 4 m south, what is the displacement's size?", "choices": ["0 m", "4 m", "14 m"], "answer": ["0 m"]}}, {"title": "4 m south, back home", "remove": ["disp", "dispL", "dispV"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "④ 4 m south", "tone": "red", "size": 22}, {"id": "leg2", "type": "arrow", "x": 260, "y": 90, "x2": 80, "y2": 90, "tone": "gray"}, {"id": "ll2", "type": "text", "x": 126.5, "y": 66, "label": "west 3 m", "tone": "gray", "size": 19}, {"id": "leg3", "type": "arrow", "x": 80, "y": 90, "x2": 80, "y2": 330, "tone": "red"}, {"id": "ll3", "type": "text", "x": 94, "y": 250, "label": "south 4 m", "tone": "red", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(0, 0) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "14 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "0 m", "tone": "blue", "size": 22}], "note": "Adding (0, −4) gives **(0, 0)**: back at the start. The distance walked is **14 m**, but the displacement is ==0 m==. A scalar only piles up; vectors can cancel."}]}
```
:::

The grid dots are 1 m apart. The red arrow is the move just made, gray arrows are earlier moves, and the blue arrow is the displacement from the start to where you are now. Every arrow's length is proportional to the distance.

Here are the first two legs in code.

```python
import math

moves = [(3, 0), (0, 4)]  # (east part, north part), in m

x, y, distance = 0, 0, 0
for dx, dy in moves:
    x, y = x + dx, y + dy          # displacement: add part by part
    distance += math.hypot(dx, dy)  # distance walked: add sizes only
    print("position", (x, y), "distance walked", distance)

print("displacement size", math.hypot(x, y))
print("direction (from east toward north)", round(math.degrees(math.atan2(y, x)), 2), "degrees")
print("72 km/h =", 72 * 1000 / 3600, "m/s")
```

Output

```text
position (3, 0) distance walked 3.0
position (3, 4) distance walked 7.0
displacement size 5.0
direction (from east toward north) 53.13 degrees
72 km/h = 20.0 m/s
```

`math.hypot(x, y)` is √(x² + y²): the arrow's length by Pythagoras. The last line is a unit conversion. Multiply 72 km/h by fractions worth exactly 1, "1 km = 1,000 m" and "1 h = 3,600 s", and you get 20 m/s. Units cancel just like numbers.

## Why it works

1. Two moves in different directions partly cancel (3 m east then 3 m west puts you back where you were) or combine at a slant. Adding sizes alone loses that.
2. Perpendicular axes don't affect each other. However far you go east, your north coordinate stays put. So you can add along each axis separately.
3. Carrying units through a formula catches wrong formulas. If you were computing a distance and the unit comes out as m/s, the formula is wrong. This is called dimensional analysis.

## Where it breaks

- **Same size, different vector**: 5 m/s east and 5 m/s north are different velocities. The speed (a scalar) is the same, but the velocity (a vector) is not.
- **Come back and the displacement is 0**: one lap of a running track is 400 m walked but zero displacement. So the average velocity over a lap is 0 too.
- **You can't add different units**: 3 m + 4 s means nothing. Only quantities of the same kind (the same dimension) add.
- **Mass and weight**: mass (kg) is a scalar; weight is the force with which Earth pulls (N), so it is a vector. Everyday speech mixes them up, but in physics they are different quantities.

## Compared with

:::: compare
::: col
**Scalar (distance walked)**

Add sizes only: 3 m + 4 m = 7 m. Walking back never makes it smaller, just like a step counter.
:::
::: col
**Vector (displacement)**

Add component by component: (3, 0) + (0, 4) = (3, 4), with size 5 m. Walking back makes it shrink, and back at the start it is 0.
:::
::::

::: fold
**If you know JavaScript**

Adding two arrays with `+` doesn't add vectors; it glues strings together. You have to add matching positions yourself, just as the Python code wrote `x + dx` and `y + dy` separately.

```javascript
console.log([3, 0] + [0, 4]);
console.log([3, 0].map((v, i) => v + [0, 4][i]));
```

Output

```text
3,00,4
[ 3, 4 ]
```

Numbers carry no units in code either. Putting the unit in the variable name, like `speedMps` or `delayMs`, cuts down on unit mistakes.
:::

## Check yourself

::: check
You walk 6 m west and then 8 m south. What are the distance walked and the size of the displacement?

The distance walked is 6 + 8 = 14 m. The position is (−6, −8), so the displacement's size is √(36 + 64) = 10 m.
:::

::: check
Explain in your own words how speed differs from velocity, using one lap of a circular track.

Throughout the lap the speed is above 0, but the direction keeps changing. Back at the start the displacement is 0, so the average velocity over the lap is 0. The average speed is not 0.
:::

::: check
Convert 108 km/h to m/s. Which fractions did you multiply by?

Multiply by 1,000 m / 1 km and by 1 h / 3,600 s: 108 × 1000 ÷ 3600 = 30 m/s.
:::
