---
{
  "title": "Action–reaction pairs vs force equilibrium",
  "summary": "Two equal and opposite forces on one body are equilibrium; on two different bodies they are an action–reaction pair."
}
---
## Why bother?

Picture a book on a table. The Earth pulls it down with 9.8 N, and the table holds it up with 9.8 N. Same size, opposite directions. So are those two an action–reaction pair?

"Two forces of the same size in opposite directions" turns up in two places.

- A book on a table: the Earth pulling the book down, and the table holding the book up.
- A horse and cart: the horse pulling the cart forward, and the cart pulling the horse back.

They look alike, but the first is **equilibrium** and the second is **action and reaction**. Mixing them up leads to two big misconceptions: "the book's weight and the table's support are action and reaction", and "the horse and cart pull each other equally, so they cancel and can never start". Both are wrong.

On this page we set off events one at a time and watch how the two kinds of "equal" behave differently. One breaks as soon as an event arrives; the other never breaks.

## Names first

- **Equilibrium (translational equilibrium)**: the state where the forces on **one body** add to zero (zero net force). By the second law its acceleration is zero.
- **Static equilibrium**: in equilibrium and at rest. **Dynamic equilibrium**: in equilibrium and moving at a constant velocity.
- **Action–reaction pair**: the two forces one interaction between two bodies leaves behind. They act on different bodies.
- **Normal force**: the contact force a surface uses to push an object straight out from the surface. "Normal" is the maths word for "perpendicular".
- **Weight**: the Earth's gravitational pull on an object: its mass × 9.8 m/s².
- **Tension**: the pull a rope or shaft exerts on the objects at its two ends.
- **System**, **internal force**, **external force**: the bodies you choose to analyse together, the forces they exchange among themselves, and the forces from outside.
- **F(A→B) notation**: "the force A exerts on B". The pictures shorten it to labels like "book→table".

Think of household accounts. Equilibrium is **one person's ledger** where money in and money out balance. Action and reaction is the record of money passing **between two people**: minus in my ledger, plus in yours. They are never in the same ledger, so they never get the chance to cancel.

## Where we start

A 1 kg book rests on a table. We call up positive. Four forces are involved, forming two pairs.

| No. | Force | Kind | Direction | Size | **Acts on** | Pair |
|---|---|---|---|---|---|---|
| ① | Earth→book (weight) | gravity | down | 9.8 N | book | ② |
| ② | book→Earth | gravity | up | 9.8 N | Earth | ① |
| ③ | table→book (normal force) | contact | up | 9.8 N | book | ④ |
| ④ | book→table | contact | down | 9.8 N | table | ③ |

The book's free-body diagram gets **only the rows that act on the book**: ① and ③. They add to zero, so the book is in equilibrium. ① and ③ are equal and opposite but **not a pair**: they are different kinds (gravity and contact), and the book receives both.

## Step by step

Two rules. **Equilibrium is the result you get from "sum of forces on one body = mass × acceleration" when the acceleration is zero. A pair is the third law, so it is always equal.** We set off events one at a time and watch equilibrium's equality (① and ③) next to the pairs' equality (① and ②, ③ and ④).

::: sketch
```json
{"caption": "Events reach a 1 kg book one by one: the forces on the book (left) and their pairs (right)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "① at rest on the table", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "① resting on the table", "tone": "red", "size": 22}, {"id": "h1", "type": "text", "x": 24, "y": 64, "label": "forces on the book", "tone": "gray", "size": 18}, {"id": "h2", "type": "text", "x": 380, "y": 64, "label": "pairs: forces on others", "tone": "gray", "size": 18}, {"id": "book", "type": "box", "x": 150, "y": 200, "w": 120, "h": 40, "label": "book 1 kg", "size": 20}, {"id": "W", "type": "arrow", "x": 210, "y": 240, "x2": 210, "y2": 298.8}, {"id": "Wl", "type": "text", "x": 222, "y": 273.4, "label": "weight 9.8 N", "size": 18}, {"id": "N", "type": "arrow", "x": 180, "y": 200, "x2": 180, "y2": 141.2, "tone": "red"}, {"id": "Nl", "type": "text", "x": 125.4, "y": 127.2, "label": "normal 9.8 N", "tone": "red", "size": 18}, {"id": "table", "type": "box", "x": 390, "y": 200, "w": 110, "h": 40, "label": "table", "size": 20}, {"id": "T", "type": "arrow", "x": 420, "y": 240, "x2": 420, "y2": 298.8, "tone": "red"}, {"id": "Tl", "type": "text", "x": 432, "y": 269.4, "label": "book→table 9.8 N", "tone": "red", "size": 18}, {"id": "earth", "type": "box", "x": 380, "y": 372, "w": 240, "h": 34, "label": "Earth", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "E", "type": "arrow", "x": 590, "y": 372, "x2": 590, "y2": 313.2}, {"id": "El", "type": "text", "x": 405.3, "y": 342.6, "label": "book→Earth 9.8 N", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 338, "label": "net = 9.8 − 9.8 = 0 N", "tone": "blue", "size": 19}, {"id": "acc", "type": "text", "x": 24, "y": 372, "label": "acceleration 0 (balanced)", "tone": "blue", "size": 19}], "note": "The book receives two forces, its weight (down) and the normal force (up). They add to zero, so the book is in **equilibrium**. On the right are their pairs: the book pressing on the table and the book pulling on the Earth. Right now all four forces are 9.8 N, so you can't tell them apart.", "guess": {"ask": "A hand presses the book down with 5 N. What is the normal force?", "choices": ["4.8 N", "9.8 N", "14.8 N"], "answer": ["14.8 N"]}}, {"title": "② a hand presses 5 N", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "② a hand presses 5 N", "tone": "red", "size": 22}, {"id": "N", "type": "arrow", "x": 180, "y": 200, "x2": 180, "y2": 111.2, "tone": "red"}, {"id": "Nl", "type": "text", "x": 120.2, "y": 97.2, "label": "normal 14.8 N", "tone": "red", "size": 18}, {"id": "P", "type": "arrow", "x": 245, "y": 170, "x2": 245, "y2": 200}, {"id": "Pl", "type": "text", "x": 226.6, "y": 156, "label": "hand 5 N", "size": 18}, {"id": "T", "type": "arrow", "x": 420, "y": 240, "x2": 420, "y2": 328.8, "tone": "red"}, {"id": "Tl", "type": "text", "x": 432, "y": 284.4, "label": "book→table 14.8 N", "tone": "red", "size": 18}, {"id": "hand", "type": "box", "x": 540, "y": 112, "w": 70, "h": 36, "label": "hand", "size": 20}, {"id": "H", "type": "arrow", "x": 575, "y": 112, "x2": 575, "y2": 82}, {"id": "Hl", "type": "text", "x": 420.5, "y": 98, "label": "book→hand 5 N", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 338, "label": "net = 14.8 − 9.8 − 5 = 0 N", "tone": "blue", "size": 19}], "note": "A hand presses down with 5 N. The book still doesn't move, so the upward support must match the total downward force (9.8 + 5). The normal force is **14.8 N**; the weight stays 9.8 N. Now ==normal force ≠ weight==. The pairs (book→table 14.8 N, book→hand 5 N) are still equal.", "guess": {"ask": "Hand removed; the elevator speeds up at 2 m/s². What is the normal force?", "choices": ["7.8 N", "9.8 N", "11.8 N"], "answer": ["11.8 N"]}}, {"title": "③ accelerating up at 2 m/s²", "remove": ["P", "Pl", "hand", "H", "Hl"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "③ elevator speeds up at 2 m/s²", "tone": "red", "size": 22}, {"id": "N", "type": "arrow", "x": 180, "y": 200, "x2": 180, "y2": 129.2, "tone": "red"}, {"id": "Nl", "type": "text", "x": 120.2, "y": 115.2, "label": "normal 11.8 N", "tone": "red", "size": 18}, {"id": "T", "type": "arrow", "x": 420, "y": 240, "x2": 420, "y2": 310.8, "tone": "red"}, {"id": "Tl", "type": "text", "x": 432, "y": 275.4, "label": "book→table 11.8 N", "tone": "red", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 338, "label": "net = 11.8 − 9.8 = +2 N", "tone": "blue", "size": 19}, {"id": "acc", "type": "text", "x": 24, "y": 372, "label": "acceleration +2 m/s²", "tone": "blue", "size": 19}], "note": "The table rides in an elevator now, and the hand is gone. To speed up upward the net force must be 1 kg × 2 m/s² = +2 N, so the normal force is **11.8 N**. The book is ==no longer in equilibrium==. That is why a bathroom scale reads more as an elevator starts up.", "guess": {"ask": "In free fall, what is the normal force?", "choices": ["0 N", "9.8 N", "19.6 N"], "answer": ["0 N"]}}, {"title": "④ free fall", "remove": ["N", "Nl", "T", "Tl"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "④ free fall", "tone": "red", "size": 22}, {"id": "sum", "type": "text", "x": 24, "y": 338, "label": "net = 0 − 9.8 = −9.8 N", "tone": "blue", "size": 19}, {"id": "acc", "type": "text", "x": 24, "y": 372, "label": "acceleration −9.8 m/s²", "tone": "blue", "size": 19}], "note": "The cable snaps and book and table fall together, so nothing needs holding up: the normal force is **0**. Its pair (book→table) dropped to 0 **at the same time**. The 9.8 N weight and its pair (book→Earth 9.8 N) are unchanged.", "guess": {"ask": "What stayed equal in all four scenes?", "choices": ["normal force and weight", "each pair's two forces"], "answer": ["each pair's two forces"]}}, {"title": "all together", "remove": ["h1", "h2", "book", "W", "Wl", "table", "earth", "E", "El", "sum", "acc"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "all four scenes", "tone": "red", "size": 22}, {"id": "hdr", "type": "text", "x": 24, "y": 74, "label": "scene", "tone": "gray", "size": 19}, {"id": "hc0", "type": "text", "x": 222, "y": 74, "label": "①", "tone": "gray", "size": 20}, {"id": "hc1", "type": "text", "x": 306, "y": 74, "label": "②", "tone": "gray", "size": 20}, {"id": "hc2", "type": "text", "x": 390, "y": 74, "label": "③", "tone": "gray", "size": 20}, {"id": "hc3", "type": "text", "x": 474, "y": 74, "label": "④", "tone": "gray", "size": 20}, {"id": "rn0", "type": "text", "x": 24, "y": 122, "label": "normal force", "tone": "red", "size": 20}, {"id": "rv00", "type": "text", "x": 208.8, "y": 122, "label": "9.8 N", "tone": "red", "size": 20}, {"id": "rv01", "type": "text", "x": 287, "y": 122, "label": "14.8 N", "tone": "red", "size": 20}, {"id": "rv02", "type": "text", "x": 371, "y": 122, "label": "11.8 N", "tone": "red", "size": 20}, {"id": "rv03", "type": "text", "x": 469.6, "y": 122, "label": "0 N", "tone": "red", "size": 20}, {"id": "rn1", "type": "text", "x": 24, "y": 172, "label": "weight", "size": 20}, {"id": "rv10", "type": "text", "x": 208.8, "y": 172, "label": "9.8 N", "size": 20}, {"id": "rv11", "type": "text", "x": 292.8, "y": 172, "label": "9.8 N", "size": 20}, {"id": "rv12", "type": "text", "x": 376.8, "y": 172, "label": "9.8 N", "size": 20}, {"id": "rv13", "type": "text", "x": 460.8, "y": 172, "label": "9.8 N", "size": 20}, {"id": "rn2", "type": "text", "x": 24, "y": 222, "label": "book→table", "tone": "blue", "size": 20}, {"id": "rv20", "type": "text", "x": 208.8, "y": 222, "label": "9.8 N", "tone": "blue", "size": 20}, {"id": "rv21", "type": "text", "x": 287, "y": 222, "label": "14.8 N", "tone": "blue", "size": 20}, {"id": "rv22", "type": "text", "x": 371, "y": 222, "label": "11.8 N", "tone": "blue", "size": 20}, {"id": "rv23", "type": "text", "x": 469.6, "y": 222, "label": "0 N", "tone": "blue", "size": 20}, {"id": "rn3", "type": "text", "x": 24, "y": 272, "label": "book→Earth", "tone": "blue", "size": 20}, {"id": "rv30", "type": "text", "x": 208.8, "y": 272, "label": "9.8 N", "tone": "blue", "size": 20}, {"id": "rv31", "type": "text", "x": 292.8, "y": 272, "label": "9.8 N", "tone": "blue", "size": 20}, {"id": "rv32", "type": "text", "x": 376.8, "y": 272, "label": "9.8 N", "tone": "blue", "size": 20}, {"id": "rv33", "type": "text", "x": 460.8, "y": 272, "label": "9.8 N", "tone": "blue", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 330, "label": "normal force vs weight: equal, then not…", "tone": "red", "size": 19}, {"id": "s2", "type": "text", "x": 24, "y": 366, "label": "the two forces of each pair: equal every time", "tone": "blue", "size": 19}], "note": "Normal force vs weight went 9.8 = 9.8 → 14.8 ≠ 9.8 → 11.8 ≠ 9.8 → 0 ≠ 9.8. The two forces of each pair ==never differed once==. Equilibrium's equality breaks with one event; a pair's equality is a law, so it never breaks."}]}
```
:::

On the left are the forces the book receives; on the right, the bodies that receive their pairs (table, Earth, hand). The two red arrows are the normal force and its pair, and every arrow's length is proportional to the force.

Next, a horse and cart. A 500 kg horse and a 300 kg cart, joined by a shaft, start from rest. We call forward positive.

::: sketch
```json
{"caption": "A horse (500 kg) pulls a cart (300 kg): seen as one system, and one body at a time", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "⑤ start", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑤ horse and cart start", "tone": "red", "size": 22}, {"id": "road", "type": "line", "x": 20, "y": 210, "x2": 620, "y2": 210, "tone": "gray"}, {"id": "cart", "type": "box", "x": 100, "y": 150, "w": 140, "h": 60, "label": "cart 300 kg", "size": 19}, {"id": "horse", "type": "box", "x": 380, "y": 150, "w": 140, "h": 60, "label": "horse 500 kg", "size": 19}, {"id": "shaft", "type": "line", "x": 240, "y": 180, "x2": 380, "y2": 180, "label": "shaft", "size": 18}, {"id": "G", "type": "arrow", "x": 450, "y": 252, "x2": 594, "y2": 252}, {"id": "Gl", "type": "text", "x": 405.5, "y": 236, "label": "ground→horse 1200 N", "size": 18}, {"id": "R", "type": "arrow", "x": 170, "y": 252, "x2": 122, "y2": 252}, {"id": "Rl", "type": "text", "x": 184, "y": 250, "label": "road→cart 400 N", "size": 18}, {"id": "q", "type": "text", "x": 235.9, "y": 125, "label": "shaft force = ?", "tone": "red", "size": 19}], "note": "The hooves push the ground backward, and the pair of that is **the ground pushing the horse forward with 1200 N**. The road holds the cart's wheels back with 400 N (rolling resistance). We don't know the shaft force yet.", "guess": {"ask": "What is the acceleration of horse and cart together?", "choices": ["0.5 m/s²", "1 m/s²", "1.5 m/s²"], "answer": ["1 m/s²"]}}, {"title": "⑥ one system", "remove": ["q"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑥ horse + cart as one system", "tone": "red", "size": 22}, {"id": "sys", "type": "box", "x": 92, "y": 138, "w": 448, "h": 84, "tone": "gray"}, {"id": "sysl", "type": "text", "x": 98, "y": 122, "label": "horse + cart system (800 kg)", "tone": "gray", "size": 18}, {"id": "n1", "type": "text", "x": 24, "y": 300, "label": "external forces = 1200 − 400 = +800 N", "tone": "blue", "size": 19}, {"id": "n2", "type": "text", "x": 24, "y": 334, "label": "acceleration = 800 ÷ 800 = 1 m/s²", "tone": "blue", "size": 19}], "note": "Treat horse and cart as **one system**. The two shaft forces are internal, so they drop out of the sum, leaving the external forces: 1200 − 400 = +800 N over 800 kg gives ==1 m/s²==. We got it without knowing the shaft force.", "guess": {"ask": "How hard does the shaft pull the cart?", "choices": ["400 N", "700 N", "1200 N"], "answer": ["700 N"]}}, {"title": "⑦ one by one", "remove": ["sys", "sysl"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑦ one body at a time", "tone": "red", "size": 22}, {"id": "TC", "type": "arrow", "x": 170, "y": 125, "x2": 254, "y2": 125, "label": "horse→cart 700 N", "tone": "red", "size": 18}, {"id": "TH", "type": "arrow", "x": 450, "y": 125, "x2": 366, "y2": 125, "label": "cart→horse 700 N", "tone": "red", "size": 18}, {"id": "n1", "type": "text", "x": 24, "y": 300, "label": "cart net +300 N", "tone": "blue", "size": 19}, {"id": "n1b", "type": "text", "x": 24, "y": 334, "label": "→ 300 ÷ 300 = 1 m/s²", "tone": "blue", "size": 19}, {"id": "n2", "type": "text", "x": 340, "y": 300, "label": "horse net +500 N", "tone": "blue", "size": 19}, {"id": "n2b", "type": "text", "x": 340, "y": 334, "label": "→ 500 ÷ 500 = 1 m/s²", "tone": "blue", "size": 19}], "note": "Now take them apart. For the cart to speed up at 1 m/s², shaft force − 400 = 300 × 1, so the shaft force is **700 N**. Horse→cart 700 N and cart→horse 700 N are a pair, but they sit in ==different tables==. In the horse's table, what beats the 700 N backward pull is not its pair but **the ground's 1200 N push**.", "guess": {"ask": "If the ground→horse force drops to 400 N, what is the shaft force?", "choices": ["0 N", "400 N", "700 N"], "answer": ["400 N"]}}, {"title": "⑧ steady speed", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑧ cruising at a steady speed", "tone": "red", "size": 22}, {"id": "G", "type": "arrow", "x": 450, "y": 252, "x2": 498, "y2": 252}, {"id": "Gl", "type": "text", "x": 385.1, "y": 236, "label": "ground→horse 400 N", "size": 18}, {"id": "TC", "type": "arrow", "x": 170, "y": 125, "x2": 218, "y2": 125, "label": "horse→cart 400 N", "tone": "red", "size": 18}, {"id": "TH", "type": "arrow", "x": 450, "y": 125, "x2": 402, "y2": 125, "label": "cart→horse 400 N", "tone": "red", "size": 18}, {"id": "n1", "type": "text", "x": 24, "y": 300, "label": "cart net 0 N", "tone": "blue", "size": 19}, {"id": "n1b", "type": "text", "x": 24, "y": 334, "label": "→ 0 ÷ 300 = 0 m/s²", "tone": "blue", "size": 19}, {"id": "n2", "type": "text", "x": 340, "y": 300, "label": "horse net 0 N", "tone": "blue", "size": 19}, {"id": "n2b", "type": "text", "x": 340, "y": 334, "label": "→ 0 ÷ 500 = 0 m/s²", "tone": "blue", "size": 19}], "note": "After 3 s, at 3 m/s, the horse eases off and the ground→horse force drops to **400 N**. The system's external forces are 400 − 400 = 0, so the acceleration is 0 and the speed stays 3 m/s. Horse and cart are **each** in equilibrium, and the shaft pair (400 N) is equal too. Both hold, for different reasons."}]}
```
:::

Each arrow is a force **received** by the body it is drawn on. The red arrows are the pair across the shaft, and every arrow's length is proportional to the force.

Both scenes checked in code:

```python
g = 9.8          # acceleration due to gravity (m/s²)
m = 1.0          # mass of the book (kg)
W = m * g        # weight: the Earth pulling the book

cases = [("resting on the table", 0.0, 0.0), ("hand presses 5 N", 0.0, 5.0),
         ("speeding up at 2 m/s²", 2.0, 0.0), ("free fall", -g, 0.0)]
for name, a_up, press in cases:
    N = m * a_up + W + press   # book's free-body diagram: N - W - press = m * a_up
    print(f"{name}: weight {W:.1f}, normal {N:.1f} | pairs: book→Earth {W:.1f}, book→table {N:.1f}")

m_horse, m_cart = 500.0, 300.0
for ground, label in [(1200.0, "start"), (400.0, "steady")]:
    resist = 400.0                                  # road pushing the cart backward (N)
    a = (ground - resist) / (m_horse + m_cart)      # horse + cart system: external forces only
    T = m_cart * a + resist                         # cart's table: T - resist = m_cart * a
    print(f"{label}: acceleration {a:.1f} m/s², horse→cart = {T:.0f} N, cart→horse = {-T:.0f} N, "
          f"horse net = {ground - T:.0f} N, cart net = {T - resist:.0f} N")
```

Output

```text
resting on the table: weight 9.8, normal 9.8 | pairs: book→Earth 9.8, book→table 9.8
hand presses 5 N: weight 9.8, normal 14.8 | pairs: book→Earth 9.8, book→table 14.8
speeding up at 2 m/s²: weight 9.8, normal 11.8 | pairs: book→Earth 9.8, book→table 11.8
free fall: weight 9.8, normal 0.0 | pairs: book→Earth 9.8, book→table 0.0
start: acceleration 1.0 m/s², horse→cart = 700 N, cart→horse = -700 N, horse net = 500 N, cart net = 300 N
steady: acceleration 0.0 m/s², horse→cart = 400 N, cart→horse = -400 N, horse net = 0 N, cart net = 0 N
```

At the start both speed up at 1 m/s², so after 3 s they are moving at 3 m/s and have gone 4.5 m. The last scene of Figure 2 picks up from that moment.

## Why it works

Why don't action and reaction cancel each other? A short chain of reasons.

1. "Cancel" means that **when you work out one body's net force**, the two forces add to zero.
2. One body's net force includes only the forces that body **receives**. That is the free-body diagram rule.
3. The two forces of an action–reaction pair act on different bodies. One goes in the horse's table, the other in the cart's.
4. So the two never meet in the same sum, and never get the chance to cancel. OpenStax §5.5 says it too: the two forces look as if they would cancel, but they act on different systems, so they don't.
5. One case looks like an exception. Treat horse and cart as **one system**, and the two forces of the pair land in the same sum (the system's external total) and really do give zero. That is why, in ⑥ of Figure 2, we found the acceleration without knowing the shaft force. What cancels there is only the effect on **the system as a whole**; each body's own motion is still affected (⑦).

And why can equilibrium's equality break? Because equilibrium is not a law but a **result**. In "net force = mass × acceleration", the forces add to zero only when the acceleration is zero. When an event changes the acceleration (a hand, an elevator, a fall), the normal force resets to match. A pair's equality, on the other hand, is the third law itself, so it survives every event.

::: why
One question is enough to tell them apart: **"Do the two forces act on the same body?"** If yes, they are candidates for equilibrium; if no, candidates for an action–reaction pair. Then "is it the same kind of force with subject and object swapped?" settles whether it is a pair.
:::

## Where it breaks

- **"Normal force = weight" is not a law.** It differs when you press (14.8 N), when you accelerate upward (11.8 N) and when you fall (0 N). On a slope it is smaller still. The normal force is "whatever it takes to keep the object from sinking into the surface".
- **A scale measures the normal force, not your weight.** OpenStax §5.5 Example 5.9 (a package on a scale) also explains that the scale reads the force on its surface. That is why the number changes in an elevator.
- **Tug of war**: if the rope is light, both teams receive the same force from it. The winner is decided not by the rope but by the difference in **friction from the ground on each team**. It is the same set-up as the horse pulling the cart.
- **The mass of a rope or shaft**: equal tension at both ends holds only when the rope's mass is negligible. When a heavy rope accelerates, the tension at its two ends differs.
- **The Earth gets a reaction too.** The horse's backward push on the ground is received by the whole Earth. The Earth is just so massive that its acceleration can't be felt.

## Compared with

We solved the same horse and cart in two ways. Here they are side by side.

:::: compare
::: col
**One body at a time**

- Write the horse's table and the cart's table separately.
- The shaft pair, 700 N, shows up in **both** tables.
- There is an unknown (the shaft force), so you need two equations.
- You see why each body accelerates.
:::
::: col
**Horse + cart as one system**

- One table.
- The shaft pair is internal, so it **drops out**.
- Add the external forces and get the acceleration at once.
- The force exchanged inside (the shaft force) stays hidden.
:::
::::

Both give the same answer (1 m/s²). Draw the system big and the inner pairs disappear, making the arithmetic easy; draw it small and the inner forces show. Remember it together with the comparison on the third-law page: a pair is "two bodies, two tables", equilibrium is "one body, one table".

## Check yourself

::: check
"A book's weight and the table's normal force are action and reaction." Give two reasons this is wrong.

First, the book receives both forces, but a pair must act on different bodies. Second, they are different kinds (gravity and contact). On top of that, pressing on the book or accelerating the elevator makes the two sizes differ, which a pair could never do. The weight's pair is the book pulling the Earth.
:::

::: check
The horse and cart pull each other with equal force. How can they start moving? Explain with the numbers from Figure 2.

The cart receives the horse's 700 N pull and the road's 400 N hold, a net of +300 N. The horse receives the ground's 1200 N push and the cart's 700 N pull, a net of +500 N. The pair (700 N) sits in different tables, so it doesn't cancel, and each body accelerates by its own table's net force.
:::

::: check
When the elevator speeds up downward at 2 m/s², what normal force does the 1 kg book receive? And how hard does the book push on the table?

With up as positive, the acceleration is −2 m/s². Normal force − 9.8 = 1 × (−2), so the normal force is 7.8 N. The book's push on the table is its pair: the same 7.8 N, downward.
:::

::: check
Rebuild it without looking: write the four-force table from "Where we start" (force, kind, direction, body it acts on, pair). Which rows go into the book's free-body diagram?

① and ③ (weight and normal force): only the rows that act on the book. ② goes in the Earth's diagram and ④ in the table's.
:::
