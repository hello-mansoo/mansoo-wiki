---
{
  "title": "Floating point (IEEE 754): why 0.1 + 0.2 ≠ 0.3",
  "summary": "Every time a real number goes into 64 bits, it is rounded to the nearest value that fits. That is why 0.1 + 0.2 is not 0.3."
}
---
## Why bother?

Is 0.1 + 0.2 equal to 0.3? Ask Python and it answers like this.

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
```

Output

```text
0.30000000000000004
False
```

This isn't a bug; it's the rule at work. A computer stores one real number in 64 bits (64 zeros and ones). To cover everything from tiny numbers to huge ones, it has to write each number as "some digits × 2 to some power". The number of digits is fixed, so **most decimals can't be stored exactly and are rounded to the nearest value that fits.**

If you don't know this rule, money sums drift by a cent, and a check like "if the total is 0.3" fails without any warning. Here we'll follow, bit by bit, how 0.1 goes into 64 bits and why 0.1 + 0.2 becomes 0.30000000000000004.

## Names first

- **Floating point**: writing a number as "significand × 2 to the power of an exponent". The point floats left or right depending on the exponent, hence the name.
- **IEEE 754 double precision (binary64)**: the 64-bit format set by the IEEE 754 standard. Python's `float` type uses it. The 64 bits are split into **a sign of 1 bit, an exponent of 11 bits and a fraction (significand) of 52 bits**.
- **Normalization**: rewriting a binary number as "1.xxxx × 2 to the power e". The leading digit is always 1, so it isn't stored. The fraction field has 52 bits, but the precision is really 53 bits.
- **Exponent bias**: to store the exponent without a minus sign, 1023 is added to it. An exponent of −4 is stored as 1019.
- **Round to nearest, ties to even**: a value that doesn't fit becomes the nearest float. If it sits exactly halfway, pick the side whose last fraction bit is 0 (even). This is IEEE 754's default rule.
- **ULP (unit in the last place)**: the gap between two neighbouring floats, the size of one step in the last fraction bit.

Think of **a calculator with a fixed number of digits**. If you can keep only five decimal places, 1/3 becomes 0.33333, and adding it three times gives 0.99999, not 1. A computer runs into the same thing in binary. The only difference is that in binary, 1/10 never ends either.

## Where we start

Three empty fields making up 64 bits, and the value to store is decimal 0.1.

| Sign (1 bit) | Exponent (11 bits) | Fraction (52 bits) |
|---|---|---|
| ? | ? | ? |

To turn a decimal fraction into binary: **double it, write the whole part (0 or 1) as the next digit, and keep only the part after the point.** You stop when what's left is 0. Will 0.1 ever stop?

## Step by step

There are two rules.

1. **A tail that doesn't fit in 52 bits is rounded to the nearest side.** Once when the number is stored, and again each time a result is stored.
2. **If the tail is exactly half, pick the side whose last fraction bit is 0 (even).**

::: sketch
```json
{"caption": "0.1 stored as sign, exponent and fraction bits, then 0.1 + 0.2 rounded back into 64 bits", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "start", "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "Store 0.1 in 64 bits", "size": 22}, {"id": "hs", "type": "text", "x": 40, "y": 82, "label": "sign", "tone": "mute", "size": 18}, {"id": "ns", "type": "text", "x": 40, "y": 168, "label": "1 bit", "tone": "mute", "size": 18}, {"id": "he", "type": "text", "x": 124, "y": 82, "label": "exponent", "tone": "mute", "size": 18}, {"id": "ne", "type": "text", "x": 124, "y": 168, "label": "11 bits", "tone": "mute", "size": 18}, {"id": "hf", "type": "text", "x": 338, "y": 82, "label": "fraction", "tone": "mute", "size": 18}, {"id": "nf", "type": "text", "x": 338, "y": 168, "label": "52 bits", "tone": "mute", "size": 18}, {"id": "bs", "type": "box", "x": 40, "y": 100, "w": 70, "h": 50, "label": "?", "tone": "ink", "size": 20}, {"id": "be", "type": "box", "x": 124, "y": 100, "w": 200, "h": 50, "label": "?", "tone": "ink", "size": 20}, {"id": "bf", "type": "box", "x": 338, "y": 100, "w": 382, "h": 50, "label": "?", "tone": "ink", "size": 20}, {"id": "goal", "type": "text", "x": 40, "y": 206, "label": "Value to store: decimal 0.1", "size": 22}], "note": "64 bits are split into three fields: a **sign** of 1 bit, an **exponent** of 11 bits and a **fraction** of 52 bits. Let's store decimal 0.1.", "guess": {"ask": "Does 0.1 written in binary ever end?", "choices": ["after a few digits", "never"], "answer": ["never"]}}, {"title": "into binary", "remove": ["goal"], "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "① Write 0.1 in binary", "size": 22}, {"id": "d0", "type": "text", "x": 40, "y": 196, "label": "0.1 × 2 = 0.2 → 0", "size": 20}, {"id": "d1", "type": "text", "x": 40, "y": 230, "label": "0.2 × 2 = 0.4 → 0", "size": 20}, {"id": "d2", "type": "text", "x": 40, "y": 264, "label": "0.4 × 2 = 0.8 → 0", "size": 20}, {"id": "d3", "type": "text", "x": 40, "y": 298, "label": "0.8 × 2 = 1.6 → 1", "tone": "red", "size": 20}, {"id": "d4", "type": "text", "x": 40, "y": 332, "label": "0.6 × 2 = 1.2 → 1", "tone": "red", "size": 20}, {"id": "d5", "type": "text", "x": 40, "y": 366, "label": "0.2 again → repeats from line 2", "tone": "mute", "size": 18}, {"id": "bin", "type": "text", "x": 400, "y": 230, "label": "0.1 = 0.0 0011 0011 0011 … (binary)", "tone": "blue", "size": 20}, {"id": "bin2", "type": "text", "x": 400, "y": 264, "label": "0011 repeats forever", "tone": "mute", "size": 18}], "note": "Double it, write the whole part (0 or 1) as the next digit, keep only the part after the point. Lines 4 and 5 give a 1, and then **0.2** comes back. So ==0011 repeats forever==.", "guess": {"ask": "To move the point just past the first 1 in 0.0001 1001…, how many places?", "choices": ["1", "3", "4"], "answer": ["4"]}}, {"title": "normalize", "remove": ["d0", "d1", "d2", "d3", "d4", "d5", "bin", "bin2"], "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "② Make it 1.xxx × 2 to a power", "size": 22}, {"id": "bs", "type": "box", "x": 40, "y": 100, "w": 70, "h": 50, "label": "0", "tone": "blue", "size": 20}, {"id": "be", "type": "box", "x": 124, "y": 100, "w": 200, "h": 50, "label": "01111111011", "tone": "blue", "size": 20}, {"id": "bf", "type": "box", "x": 338, "y": 100, "w": 382, "h": 50, "label": "1001 1001 1001 1001 … (no end)", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "n1", "type": "text", "x": 40, "y": 206, "label": "0.0001 1001 1001 … = 1.1001 1001 … × 2⁻⁴", "size": 20}, {"id": "n2", "type": "text", "x": 40, "y": 250, "label": "The leading 1 is always 1, so it is not stored", "tone": "mute", "size": 18}, {"id": "n3", "type": "text", "x": 40, "y": 290, "label": "Exponent −4 is stored as −4 + 1023 = 1019 = 01111111011", "tone": "mute", "size": 18}], "note": "Move the point 4 places, just past the first 1: 1.1001… × 2⁻⁴ (2 to the power −4). The leading 1 is not stored, and the exponent is stored as **1019** (−4 plus 1023). The fraction still has no end.", "guess": {"ask": "What happens to the tail beyond 52 fraction bits?", "choices": ["just dropped", "rounded to nearest"], "answer": ["rounded to nearest"]}}, {"title": "round", "remove": ["n1", "n2", "n3"], "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "③ Cut at 52 bits and round", "size": 22}, {"id": "bf", "type": "box", "x": 338, "y": 100, "w": 382, "h": 50, "label": "1001 1001 … 1001 1010", "tone": "red", "size": 20}, {"id": "c1", "type": "text", "x": 40, "y": 206, "label": "52 places = 1001 thirteen times; the tail = 1001 1001 …", "size": 19}, {"id": "c2", "type": "text", "x": 40, "y": 246, "label": "tail = 0.6 of the last place → more than half → round up", "size": 19}, {"id": "c3", "type": "text", "x": 40, "y": 286, "label": "last 4 bits 1001 → 1010", "size": 19}, {"id": "c4", "type": "text", "x": 40, "y": 346, "label": "stored 0.1 = 0.1000000000000000055…", "tone": "red", "size": 22}], "note": "After 1001 thirteen times, 52 places are full and a tail is left. The tail is **0.6** of one last place, more than half, so we round up. ==Stored 0.1 is a hair above the real 0.1==.", "guess": {"ask": "How does 0.2's fraction compare with 0.1's?", "choices": ["the same", "totally different"], "answer": ["the same"]}}, {"title": "0.2 and 0.3", "remove": ["hs", "ns", "he", "ne", "hf", "nf", "bs", "be", "bf", "c1", "c2", "c3", "c4"], "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "④ 0.2 and 0.3 follow the same rule", "size": 22}, {"id": "th0", "type": "text", "x": 40, "y": 96, "label": "value", "tone": "mute", "size": 18}, {"id": "th1", "type": "text", "x": 100, "y": 96, "label": "exp.", "tone": "mute", "size": 18}, {"id": "th2", "type": "text", "x": 170, "y": 96, "label": "last 4 bits", "tone": "mute", "size": 18}, {"id": "th3", "type": "text", "x": 290, "y": 96, "label": "tail → rounding", "tone": "mute", "size": 18}, {"id": "th4", "type": "text", "x": 470, "y": 96, "label": "stored value", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 40, "y": 144, "label": "0.1", "size": 20}, {"id": "e0", "type": "text", "x": 100, "y": 144, "label": "−4", "size": 20}, {"id": "f0", "type": "text", "x": 170, "y": 144, "label": "…1010", "size": 20}, {"id": "l0", "type": "text", "x": 290, "y": 144, "label": "0.6 → up", "tone": "red", "size": 20}, {"id": "k0", "type": "text", "x": 470, "y": 144, "label": "0.1000000000000000055…", "tone": "red", "size": 18}, {"id": "v1", "type": "text", "x": 40, "y": 190, "label": "0.2", "size": 20}, {"id": "e1", "type": "text", "x": 100, "y": 190, "label": "−3", "size": 20}, {"id": "f1", "type": "text", "x": 170, "y": 190, "label": "…1010", "size": 20}, {"id": "l1", "type": "text", "x": 290, "y": 190, "label": "0.6 → up", "tone": "red", "size": 20}, {"id": "k1", "type": "text", "x": 470, "y": 190, "label": "0.2000000000000000111…", "tone": "red", "size": 18}, {"id": "v2", "type": "text", "x": 40, "y": 236, "label": "0.3", "size": 20}, {"id": "e2", "type": "text", "x": 100, "y": 236, "label": "−2", "size": 20}, {"id": "f2", "type": "text", "x": 170, "y": 236, "label": "…0011", "size": 20}, {"id": "l2", "type": "text", "x": 290, "y": 236, "label": "0.2 → down", "tone": "blue", "size": 20}, {"id": "k2", "type": "text", "x": 470, "y": 236, "label": "0.2999999999999999888…", "tone": "blue", "size": 18}, {"id": "same", "type": "text", "x": 40, "y": 304, "label": "0.2 = 0.1 × 2: same fraction, exponent one higher", "tone": "mute", "size": 18}, {"id": "big", "type": "text", "x": 40, "y": 344, "label": "0.1 and 0.2 are stored a bit high, 0.3 a bit low", "size": 20}], "note": "0.2 is exactly twice 0.1, so its fraction is the same. 0.3 has a tail of **0.2** of a place, so it rounds down. From the start, 0.1 and 0.2 went up and 0.3 went down.", "guess": {"ask": "Adding stored 0.1 and 0.2 exactly: where does the sum land near 0.3?", "choices": ["on the left mark", "exactly in the middle", "on the right mark"], "answer": ["exactly in the middle"]}}, {"title": "exact sum", "remove": ["th0", "th1", "th2", "th3", "th4", "v0", "e0", "f0", "l0", "k0", "v1", "e1", "f1", "l1", "k1", "v2", "e2", "f2", "l2", "k2", "same", "big"], "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "⑤ stored 0.1 + stored 0.2", "size": 22}, {"id": "nl", "type": "line", "x": 50, "y": 262, "x2": 710, "y2": 262, "tone": "mute"}, {"id": "ta", "type": "line", "x": 220, "y": 250, "x2": 220, "y2": 274}, {"id": "tb", "type": "line", "x": 540, "y": 250, "x2": 540, "y2": 274}, {"id": "la1", "type": "text", "x": 120, "y": 298, "label": "0.2999999999999999888…", "size": 18}, {"id": "la2", "type": "text", "x": 120, "y": 324, "label": "(what 0.3 becomes)", "tone": "mute", "size": 18}, {"id": "lb1", "type": "text", "x": 440, "y": 298, "label": "0.3000000000000000444…", "size": 18}, {"id": "lb2", "type": "text", "x": 440, "y": 324, "label": "(0.30000000000000004)", "tone": "mute", "size": 18}, {"id": "r03", "type": "circle", "x": 284, "y": 262, "r": 6, "tone": "mute", "fill": "solid"}, {"id": "r03t", "type": "text", "x": 250, "y": 226, "label": "real 0.3", "tone": "mute", "size": 18}, {"id": "info", "type": "text", "x": 40, "y": 96, "label": "The sum needs 55 bits; keeping 53 drops the last two: 10", "size": 19}, {"id": "sumt", "type": "text", "x": 320, "y": 170, "label": "exact sum = 0.3000000000000000166…", "tone": "red", "size": 19}, {"id": "sumln", "type": "line", "x": 380, "y": 184, "x2": 380, "y2": 248, "tone": "red"}, {"id": "sum", "type": "circle", "x": 380, "y": 262, "r": 9, "tone": "red", "fill": "solid"}], "note": "Add the two stored values exactly and the sum sits between two neighbouring doubles near 0.3, **exactly in the middle**, because the 2 dropped bits are 10, exactly half. The gray dot is the real 0.3.", "guess": {"ask": "Exactly in the middle: which mark wins?", "choices": ["left", "right"], "answer": ["right"]}}, {"title": "even side", "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "⑥ A tie goes to the even side", "size": 22}, {"id": "sumt", "type": "text", "x": 320, "y": 170, "label": "exact sum = 0.3000000000000000166…", "size": 19}, {"id": "sumln", "type": "line", "x": 380, "y": 184, "x2": 380, "y2": 248}, {"id": "sum", "type": "circle", "x": 380, "y": 262, "r": 9, "fill": "solid"}, {"id": "la3", "type": "text", "x": 120, "y": 352, "label": "last bit 1 (odd)", "size": 18}, {"id": "lb3", "type": "text", "x": 440, "y": 352, "label": "last bit 0 (even)", "tone": "blue", "size": 18}, {"id": "toeven", "type": "arrow", "x": 394, "y": 242, "x2": 532, "y2": 242, "tone": "blue", "label": "to the even side", "size": 18}, {"id": "hit", "type": "circle", "x": 540, "y": 262, "r": 9, "tone": "blue", "fill": "solid"}, {"id": "info", "type": "text", "x": 40, "y": 96, "label": "10 is exactly half → take the side whose last bit is 0", "size": 19}, {"id": "res", "type": "text", "x": 40, "y": 396, "label": "0.1 + 0.2 → 0.30000000000000004", "tone": "blue", "size": 22}], "note": "In the middle, neither side is closer. Then the rule picks ==the side whose last fraction bit is 0 (even)==. The right mark is even, so the result is **0.30000000000000004**.", "guess": {"ask": "What does 0.1 + 0.2 == 0.3 give?", "choices": ["True", "False"], "answer": ["False"]}}, {"title": "final", "add": [{"id": "head", "type": "text", "x": 40, "y": 36, "label": "⑦ Compare", "size": 22}, {"id": "info", "type": "text", "x": 40, "y": 96, "label": "0.3 lands on the left mark, 0.1 + 0.2 on the right", "size": 19}, {"id": "res", "type": "text", "x": 40, "y": 396, "label": "0.1 + 0.2 == 0.3 → False", "tone": "red", "size": 24}, {"id": "lahit", "type": "circle", "x": 220, "y": 262, "r": 9, "tone": "red", "fill": "solid"}], "note": "Storing 0.3 lands on the left mark; 0.1 + 0.2 lands on the right one. One step apart (1 ULP), so **the == comparison is False**. Not a bug: it is the rule doing its job."}]}
```
:::

Steps ① to ④ store 0.1; ⑤ to ⑦ store the result of 0.1 + 0.2. Red means "look here" or "rounded up"; blue means "settled" or "rounded down". The two marks on the number line at the bottom are two neighbouring floats near 0.3.

Let's check the same thing in code. The `struct` module pulls the 8 bytes of a float out as bits, and the `decimal` module spells out the stored value in full. Take 0.1's fraction, put the leading 1 back in front, and read it as a 53-bit whole number; call that number M. Then 0.1 = M × 2⁻⁵⁶ (2 to the power −56) and 0.2 = 2M × 2⁻⁵⁶, so the exact sum is 3M × 2⁻⁵⁶.

```python
import struct
from decimal import Decimal

def parts(x):
    """Split one float into IEEE 754 binary64 bits (sign 1 · exponent 11 · fraction 52)."""
    (u,) = struct.unpack(">Q", struct.pack(">d", x))
    b = format(u, "064b")
    return b[0], b[1:12], b[12:], format(u, "016x")

for name, x in [("0.1", 0.1), ("0.2", 0.2), ("0.3", 0.3), ("0.1+0.2", 0.1 + 0.2)]:
    s, e, f, h = parts(x)
    print(f"{name:8} sign {s} exp {int(e, 2) - 1023:3} last 12 fraction bits {f[-12:]} hex {h}")
    print(f"{'':8} stored value {Decimal(x)}")

M = 0x1999999999999A                 # 0.1's significand (leading 1 included, 53 bits)
print("bits in M:", M.bit_length(), "/ bits in 3M:", (3 * M).bit_length())
print("last 4 bits of 3M:", format(3 * M, "b")[-4:], "→ 2 bits to drop:", format(3 * M, "b")[-2:])
print("round down:", hex(3 * M >> 2), "/ round up:", hex((3 * M >> 2) + 1))
print("0.1 + 0.2 == 0.3 :", 0.1 + 0.2 == 0.3)
```

Output

```text
0.1      sign 0 exp  -4 last 12 fraction bits 100110011010 hex 3fb999999999999a
         stored value 0.1000000000000000055511151231257827021181583404541015625
0.2      sign 0 exp  -3 last 12 fraction bits 100110011010 hex 3fc999999999999a
         stored value 0.200000000000000011102230246251565404236316680908203125
0.3      sign 0 exp  -2 last 12 fraction bits 001100110011 hex 3fd3333333333333
         stored value 0.299999999999999988897769753748434595763683319091796875
0.1+0.2  sign 0 exp  -2 last 12 fraction bits 001100110100 hex 3fd3333333333334
         stored value 0.3000000000000000444089209850062616169452667236328125
bits in M: 53 / bits in 3M: 55
last 4 bits of 3M: 1110 → 2 bits to drop: 10
round down: 0x13333333333333 / round up: 0x13333333333334
0.1 + 0.2 == 0.3 : False
```

The hex for 0.3 ends in 3 (binary 0011, odd) and the one for 0.1 + 0.2 ends in 4 (0100, even). That's step ⑥ of the picture, picking the even side.

**Change the values and run it again.** Try other numbers in the function below. Numbers whose denominator is a power of two, like 0.5 or 0.25, are stored exactly.

```python
from decimal import Decimal

def try_sum(a, b, c):
    s = a + b
    print(f"{a} + {b} = {s!r}  == {c}? {s == c}")
    print("   a+b stored:", Decimal(s))
    print("   c   stored:", Decimal(c))

try_sum(0.5, 0.25, 0.75)
try_sum(0.1, 0.7, 0.8)
```

Output

```text
0.5 + 0.25 = 0.75  == 0.75? True
   a+b stored: 0.75
   c   stored: 0.75
0.1 + 0.7 = 0.7999999999999999  == 0.8? False
   a+b stored: 0.79999999999999993338661852249060757458209991455078125
   c   stored: 0.8000000000000000444089209850062616169452667236328125
```

## Why it works

1. In binary, the places after the point are worth 1/2, 1/4, 1/8 and so on. So the only numbers that end are "a whole number ÷ a power of two".
2. 1/10 has a 5 in its denominator, so it can't take that form. It's the same reason 1/3 never ends in decimal (0.333…).
3. There are only 53 bits, so a number is rounded once when stored and again when a result is stored. 0.1 rounded up and 0.3 rounded down, so they were pulling apart from the start.
4. Ties go to the even side for a reason. If ties always went up, the errors would pile up on one side. Sending them to the even side splits ties half up and half down, so long calculations don't drift one way.

::: why
Every operation is defined as "the exact result, rounded to the nearest float". So this error isn't random. The same inputs give the same value on any machine.
:::

## Where it breaks

```python
import math
from decimal import Decimal
print(math.isclose(0.1 + 0.2, 0.3))
print(Decimal("0.1") + Decimal("0.2"))
print(float(2**53) == float(2**53 + 1))
print((0.1 + 0.2) + 0.3, 0.1 + (0.2 + 0.3))
print(sum([0.1] * 10), math.fsum([0.1] * 10))
print(round(2.675, 2))
nan = float("nan"); print(nan == nan, -0.0 == 0.0, 1e308 * 10)
```

Output

```text
True
0.3
True
0.6000000000000001 0.6
0.9999999999999999 1.0
2.67
False True inf
```

- **Checking for equality**: instead of the double equals sign (`==`), ask "is it within a tolerance?" The `math.isclose` function does that.
- **Money**: count in whole cents (or won), or use a Decimal built from a string (`Decimal("0.1")`). Passing a float, as in `Decimal(0.1)`, hands over a value that has already been rounded, so the error comes along.
- **Big whole numbers**: past 2⁵³ (2 to the power 53), neighbouring floats are 2 or more apart, so 2⁵³ + 1 can't be stored.
- **Order of addition**: the associative law breaks, so the order changes the result. To add many numbers, the `math.fsum` function keeps the small errors aside and rounds only once at the end.
- **The round function**: `round(2.675, 2)` gives 2.67 because the stored value of 2.675 is 2.67499999…. The function has no bug.
- **Special values**: NaN (Not a Number) isn't even equal to itself. Past the range you get infinity (inf). Zero comes as +0 and −0, but the equality check says they're equal.

## Compared with

:::: compare
::: col
**float (binary floating point)**

Fast, with a huge range. But decimal fractions like 0.1 are approximations. Use it where tiny errors are fine and speed matters: science, graphics, machine learning.
:::
::: col
**Decimal (decimal fractions)**

Keeps decimal digits as they are, so a Decimal built from a string (`Decimal("0.1")`) is exactly 0.1. Slower, though. Use it where amounts must add up in decimal, like money. Decimal also rounds numbers that never end in decimal, like 1/3 (28 digits by default).
:::
::::

Whole numbers (`int`) are different again. Python's whole numbers are separate from floats and exact however big they get. So carrying amounts as whole won or whole cents is the simplest safe choice.

::: fold
**If you know JavaScript**

JavaScript's `number` type is the same binary64, so the results match bit for bit.

```js
console.log(0.1 + 0.2, 0.1 + 0.2 === 0.3);
console.log(Number.EPSILON, Number.MAX_SAFE_INTEGER);
console.log(2 ** 53 + 1 === 2 ** 53);
console.log((1.005).toFixed(2), (0.1).toFixed(20));
console.log(NaN === NaN, Object.is(-0, 0), 10n + 20n);
```

Output

```text
0.30000000000000004 false
2.220446049250313e-16 9007199254740991
true
1.00 0.10000000000000000555
false false 30n
```

- The `Number.EPSILON` constant is the gap between 1 and the next float (2⁻⁵²), and the `Number.MAX_SAFE_INTEGER` constant is 2⁵³ − 1.
- The difference is whole numbers. Python's `int` type is separate from floats and always exact. In JavaScript, exact big whole numbers need a separate type (`BigInt`, as in `10n`).
- The `toFixed(2)` method turning 1.005 into "1.00" has the same cause as `round(2.675, 2)` giving 2.67.
- The `Object.is` function, unlike the `===` operator, tells −0 from +0.
:::

## Check yourself

::: check
Why is 0.5 + 0.25 == 0.75 true? Explain it in your own words.

All three have a power of two as denominator (1/2, 1/4, 3/4), so they end in binary. Nothing is rounded, neither when stored nor when added.
:::

::: check
In step ⑤ of the picture, if the 2 dropped bits had been `11`, which way would it go? What about `01`?

The `11` pattern is more than half (the `10` pattern), so it rounds up; the `01` pattern is less than half, so it rounds down. The even-side rule is used only for exactly `10`.
:::

::: check
Rebuild the `parts` function without looking. What do you use to turn a float into one whole number?

Call `struct.pack(">d", x)` to get 8 bytes, then `struct.unpack(">Q", …)` to read them as an unsigned 64-bit whole number. Then cut the 64-character binary string into 1, 11 and 52 characters.
:::

::: check
What can go wrong if a budgeting app adds amounts as floats, and what should it use instead?

Like 0.1 + 0.2, a total can become 0.30000000000000004, so comparisons and displays go off. Store whole won or cents, or use Decimal built from strings.
:::
