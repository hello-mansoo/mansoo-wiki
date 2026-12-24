---
{
  "title": "Why Python ints don't overflow",
  "summary": "A Python int chains as many 30-bit digits as it needs, so it stays exact with no size limit."
}
---
## Why bother?

What happens when you multiply 10 to the 18th by itself? C++'s int type goes wrong past about 2.1 billion, which is why coding tests often ask for "the answer modulo 1,000,000,007". Python ints, in the official docs' words, "have unlimited precision", so that product, and even 100 factorial (100!), come out exact to the last digit. How?

## Names first

- **Bit**: the smallest unit, holding a single 0 or 1. With 30 bits you can hold 0 up to 2 to the 30th minus 1 (1,073,741,823).
- **Arbitrary-precision integer**: an integer that grows its storage as the value grows, so it stays exact. Often called a bignum.
- **Digit**: the unit CPython (the most widely used Python implementation) stores an int in. Each digit holds 30 bits.

As an analogy, think of an abacus. When you run out of rods, you add one more beside it. Only here a rod carries over at 2 to the 30th instead of at 10.

## Step by step

Start from `x = 10 ** 20` (a 1 followed by 20 zeros). In binary it's a 67-bit number.

::: sketch
```json
{"caption": "10 to the 20th split into 30-bit digits, and a new digit appearing when one fills up", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "start", "add": [{"id": "x", "type": "text", "x": 24, "y": 34, "label": "x = 10 ** 20", "size": 22}, {"id": "unit", "type": "text", "x": 330, "y": 34, "label": "one digit = 30 bits", "tone": "mute", "size": 20}, {"id": "q", "type": "text", "x": 24, "y": 78, "label": "left to split: 100000000000000000000", "size": 20, "tone": "ink"}], "note": "x is a 67-bit number. CPython stores it as several **30-bit digits**. Each digit is a remainder after dividing by 2 to the 30th (1073741824).", "guess": {"ask": "Which place gets filled first?", "choices": ["the lowest place", "the highest place"], "answer": ["the lowest place"]}}, {"title": "digit 0", "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "left to split: 93132257461", "size": 20, "tone": "ink"}, {"id": "d0", "type": "box", "x": 24, "y": 120, "w": 170, "h": 60, "label": "588251136", "tone": "red", "fill": "hachure", "size": 22}, {"id": "w0", "type": "text", "x": 32, "y": 204, "label": "digit 0 (× 1)", "size": 18}, {"id": "step", "type": "text", "x": 24, "y": 254, "label": "100000000000000000000 ÷ 2**30", "size": 20}, {"id": "step2", "type": "text", "x": 24, "y": 290, "label": "→ remainder 588251136, quotient 93132257461", "size": 20, "tone": "red"}], "note": "The **remainder** after dividing by 2 to the 30th goes into the lowest place, ==digit 0==. The quotient moves on to the next step."}, {"title": "digit 1", "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "left to split: 86", "size": 20, "tone": "ink"}, {"id": "d0", "type": "box", "x": 24, "y": 120, "w": 170, "h": 60, "label": "588251136", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "d1", "type": "box", "x": 234, "y": 120, "w": 170, "h": 60, "label": "790460597", "tone": "red", "fill": "hachure", "size": 22}, {"id": "w1", "type": "text", "x": 242, "y": 204, "label": "digit 1 (× 2**30)", "size": 18}, {"id": "step", "type": "text", "x": 24, "y": 254, "label": "93132257461 ÷ 2**30", "size": 20}, {"id": "step2", "type": "text", "x": 24, "y": 290, "label": "→ remainder 790460597, quotient 86", "size": 20, "tone": "red"}], "note": "Divide what's left by 2 to the 30th again. The remainder is ==digit 1==. What's left (86) is small enough to fit in 30 bits.", "guess": {"ask": "What happens to the 86 that's left?", "choices": ["goes into digit 2, done", "needs more splitting"], "answer": ["goes into digit 2, done"]}}, {"title": "digit 2", "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "left to split: 0", "size": 20, "tone": "red"}, {"id": "d1", "type": "box", "x": 234, "y": 120, "w": 170, "h": 60, "label": "790460597", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "d2", "type": "box", "x": 444, "y": 120, "w": 170, "h": 60, "label": "86", "tone": "red", "fill": "hachure", "size": 22}, {"id": "w2", "type": "text", "x": 452, "y": 204, "label": "digit 2 (× 2**60)", "size": 18}, {"id": "step", "type": "text", "x": 24, "y": 254, "label": "86 ÷ 2**30", "size": 20}, {"id": "step2", "type": "text", "x": 24, "y": 290, "label": "→ remainder 86, quotient 0", "size": 20, "tone": "red"}, {"id": "size", "type": "text", "x": 24, "y": 326, "label": "Quotient 0, stop. 3 digits → 36 bytes", "size": 20, "tone": "blue"}], "note": "86 goes into ==digit 2== and the quotient is 0. Three digits and done. Each digit takes 4 bytes, so the size grows with the digit count."}, {"title": "put it back", "remove": ["step", "step2", "size"], "add": [{"id": "q", "type": "text", "x": 24, "y": 78, "label": "left to split: 0", "size": 20, "tone": "ink"}, {"id": "d2", "type": "box", "x": 444, "y": 120, "w": 170, "h": 60, "label": "86", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "sum", "type": "text", "x": 24, "y": 254, "label": "588251136 + 790460597 × 2**30 + 86 × 2**60", "size": 20}, {"id": "sum2", "type": "text", "x": 24, "y": 290, "label": "= 100000000000000000000  ✓", "size": 20, "tone": "blue"}], "note": "Multiply each digit by its place weight (1, 2 to the 30th, 2 to the 60th) and add: you get **the original number** exactly. No place was lost.", "guess": {"ask": "Add 1 to one full digit (1073741823). How many digits?", "choices": ["still 1", "it grows to 2"], "answer": ["it grows to 2"]}}, {"title": "when a digit fills", "remove": ["x", "unit", "q", "d0", "w0", "d1", "w1", "d2", "w2", "sum", "sum2"], "add": [{"id": "y", "type": "text", "x": 24, "y": 34, "label": "y = 2**30 - 1 = 1073741823", "size": 22}, {"id": "yb", "type": "box", "x": 24, "y": 64, "w": 170, "h": 60, "label": "1073741823", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ys", "type": "text", "x": 214, "y": 94, "label": "1 digit, full, 28 bytes", "size": 20}, {"id": "plus", "type": "arrow", "x": 109, "y": 130, "x2": 109, "y2": 196, "tone": "red"}, {"id": "plust", "type": "text", "x": 124, "y": 163, "label": "+ 1", "tone": "red", "size": 22}, {"id": "z0", "type": "box", "x": 24, "y": 206, "w": 170, "h": 60, "label": "0", "tone": "red", "fill": "hachure", "size": 22}, {"id": "zw0", "type": "text", "x": 32, "y": 290, "label": "digit 0 (× 1)", "size": 18}, {"id": "z1", "type": "box", "x": 234, "y": 206, "w": 170, "h": 60, "label": "1", "tone": "red", "fill": "hachure", "size": 22}, {"id": "zw1", "type": "text", "x": 242, "y": 290, "label": "digit 1 (× 2**30)", "size": 18}, {"id": "zs", "type": "text", "x": 24, "y": 326, "label": "Digit 0 wraps to 0, carry 1 to digit 1. 32 bytes", "size": 20, "tone": "blue"}], "note": "Add 1 to a number whose one digit is full: digit 0 wraps to 0 and the carry 1 goes into a **new digit**. Instead of overflowing, it grows, so ==it never overflows==."}]}
```
:::

Blue digits are filled; the red one was filled in this step. Digit 0 is the lowest place.

```python
import sys
print(2 ** 53 + 1, 2 ** 100)
print(sys.int_info)
x, digits = 10 ** 20, []
q = x
while q:                          # each remainder by 2 to the 30th is one digit
    q, r = divmod(q, 2 ** 30)
    digits.append(r)
print(digits, sum(d * 2 ** (30 * i) for i, d in enumerate(digits)) == x)
for v in [1, 2 ** 30 - 1, 2 ** 30, 2 ** 60, x]:
    print(v.bit_length(), "bits →", sys.getsizeof(v), "bytes")
```

Output

```text
9007199254740993 1267650600228229401496703205376
sys.int_info(bits_per_digit=30, sizeof_digit=4)
[588251136, 790460597, 86] True
1 bits → 28 bytes
30 bits → 28 bytes
31 bits → 32 bytes
61 bits → 36 bytes
67 bits → 36 bytes
```

Up to 30 bits it's 28 bytes, from 31 bits 32 bytes, from 61 bits 36 bytes. Each extra digit adds 4 bytes. With no fixed number of digits, there is nowhere to overflow. The sizes are for 3.9.

## Where it breaks

- **Exact, but not free.** More digits make multiplication and division slower too.
- **`/` brings floats back.** `10**20 / 3` gives a float, so the last digits go wrong. Use `//` for an integer result.
- **Too big for a float**: `float(10**400)` raises OverflowError.
- **A limit on string conversion**: from 3.11 (also added in 3.10.7 and 3.9.14), converting to a decimal string is limited to 4,300 digits by default (official docs, against denial-of-service attacks). The 3.9.6 used on this page doesn't have it yet.

```python
import sys
print(10 ** 20 // 3, 10 ** 20 / 3, int(10 ** 20 / 3), -7 // 2)
try:
    float(10 ** 400)
except OverflowError as e:
    print("OverflowError:", e)
print(len(str(2 ** 20000)), hasattr(sys, "set_int_max_str_digits"))
```

Output

```text
33333333333333333333 3.333333333333333e+19 33333333333333331968 -4
OverflowError: int too large to convert to float
6021 False
```

::: fold
**If you know JavaScript**

- A JavaScript number is a 64-bit floating-point value, so `2 ** 53 + 1` comes out wrong as 9007199254740992.
- Big integers use a different type, BigInt (written with an `n`), and mixing it with numbers raises TypeError. In Python, one int handles small and big numbers alike.
- BigInt division also gives an integer, but it truncates toward 0 for negatives: `-7n / 2n` is −3, while Python's `-7 // 2` rounds down to −4.
:::

## Check yourself

::: check
Explain with the digit picture why `2 ** 53 + 1` is exact in Python.

A Python int grows as many 30-bit digits as it needs. This is a 54-bit number, so it fits exactly in 2 digits and stays 9007199254740993.
:::

::: check
Why do `10**20 / 3` and `10**20 // 3` give different results?

`/` makes a float, exact only to about 16 digits; `//` stays with integers and is exact to the last digit.
:::
