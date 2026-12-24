---
{
  "title": "Binary and two's complement",
  "summary": "How a fixed row of bits holds negative numbers. Flip the bits and add 1, and one adder handles subtraction too."
}
---
## Why bother?

A computer can only write 0s and 1s. So how does it write a negative number like −5?

Memory and registers are rows of cells, each holding a 0 or a 1. The number of cells is fixed: 8, 16, 32 or 64. Positive numbers are just written in binary, but there's no cell for a "−" sign. If you used the first cell only as a sign, you'd get both a +0 and a −0, and you'd need a separate subtraction circuit next to the adder.

Two's complement defines a negative number as "the bit pattern that adds up to 0". Then **one adder handles addition and subtraction of positive and negative numbers alike**.

## Names first

- **Bit**: one cell holding 0 or 1.
- **Width**: how many cells one integer uses. To keep things small enough to follow by hand, we use 4 bits here.
- **Place value**: what each cell is worth. With 4 bits it's 8, 4, 2, 1 from the left; add up the place values of the cells holding 1 to get the value.
- **Unsigned integer**: the bits read as plain binary. With 4 bits that's 0 to 15.
- **Two's complement**: reading the first cell as worth **−8** instead of +8. With 4 bits that holds −8 to 7.
- **Sign bit**: the first bit. In two's complement, if it's 1 the number is negative.
- **Overflow**: when a result goes past what the cells can hold. The digit that spills over is simply thrown away.

Think of a car's odometer. A four-digit odometer turned back one notch from 0000 shows 9999. Four binary cells work the same way: 0000 minus 1 is 1111, and two's complement is the agreement to read that 1111 as −1.

## Step by step

A 4-bit cell holds 5. The cells worth 4 and 1 are on, so it looks like `0101`. There's one rule: **−x is x with every bit flipped, plus 1.** Let's follow it with 5, and also see what happens when the cells overflow.

::: sketch
```json
{"caption": "In a 4-bit cell: turn 5 into −5, add 5 + (−5), then two cases that overflow", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "start: 5", "add": [{"id": "hd", "type": "text", "x": 24, "y": 30, "label": "place", "tone": "mute", "size": 18}, {"id": "h0", "type": "text", "x": 248, "y": 30, "label": "−8", "tone": "blue", "size": 20}, {"id": "h1", "type": "text", "x": 324, "y": 30, "label": "4", "tone": "mute", "size": 20}, {"id": "h2", "type": "text", "x": 394, "y": 30, "label": "2", "tone": "mute", "size": 20}, {"id": "h3", "type": "text", "x": 464, "y": 30, "label": "1", "tone": "mute", "size": 20}, {"id": "l0", "type": "text", "x": 24, "y": 87, "label": "5", "tone": "mute", "size": 20}, {"id": "b00", "type": "box", "x": 230, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b01", "type": "box", "x": 300, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b02", "type": "box", "x": 370, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b03", "type": "box", "x": 440, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "v0", "type": "text", "x": 522, "y": 87, "label": "= 5", "size": 22}, {"id": "bottom", "type": "text", "x": 24, "y": 312, "label": "4 + 1 = 5", "size": 21}], "note": "A 4-bit cell holds 5. The cells worth 4 and 1 are on, so it's **0101**. The first cell is worth **−8**, not +8.", "guess": {"ask": "Flip every bit of 0101. What do you get?", "choices": ["1010", "1011", "0110"], "answer": ["1010"]}}, {"title": "flip the bits", "add": [{"id": "l0", "type": "text", "x": 24, "y": 87, "label": "flip", "tone": "mute", "size": 20}, {"id": "b00", "type": "box", "x": 230, "y": 62, "w": 60, "h": 50, "label": "1", "tone": "red", "size": 24}, {"id": "b01", "type": "box", "x": 300, "y": 62, "w": 60, "h": 50, "label": "0", "tone": "red", "size": 24}, {"id": "b02", "type": "box", "x": 370, "y": 62, "w": 60, "h": 50, "label": "1", "tone": "red", "size": 24}, {"id": "b03", "type": "box", "x": 440, "y": 62, "w": 60, "h": 50, "label": "0", "tone": "red", "size": 24}, {"id": "v0", "type": "text", "x": 522, "y": 87, "label": "= −6", "tone": "gray", "size": 22}, {"id": "bottom", "type": "text", "x": 24, "y": 312, "label": "−8 + 2 = −6: still 1 short", "size": 21}], "note": "First step toward −5: flip all four cells. 0 becomes 1 and 1 becomes 0, giving **1010**. That reads as −6, one less than −5.", "guess": {"ask": "Add 1 to 1010. What do you get?", "choices": ["1011", "1001", "0000"], "answer": ["1011"]}}, {"title": "add 1", "add": [{"id": "l0", "type": "text", "x": 24, "y": 87, "label": "+ 1", "tone": "mute", "size": 20}, {"id": "b00", "type": "box", "x": 230, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b01", "type": "box", "x": 300, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b02", "type": "box", "x": 370, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b03", "type": "box", "x": 440, "y": 62, "w": 60, "h": 50, "label": "1", "tone": "red", "size": 24}, {"id": "v0", "type": "text", "x": 522, "y": 87, "label": "= −5", "tone": "blue", "size": 22}, {"id": "bottom", "type": "text", "x": 24, "y": 312, "label": "−8 + 2 + 1 = −5", "tone": "blue", "size": 21}], "note": "Add 1 at the right end and you get **1011**. By place values that's −8 + 2 + 1 = ==−5==. Flip and add 1 is how you change the sign.", "guess": {"ask": "Add 0101 + 1011 in binary. What comes out?", "choices": ["0000", "10000", "1111"], "answer": ["10000"]}}, {"title": "5 + (−5)", "add": [{"id": "l0", "type": "text", "x": 24, "y": 87, "label": "5", "tone": "mute", "size": 20}, {"id": "b00", "type": "box", "x": 230, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b01", "type": "box", "x": 300, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b02", "type": "box", "x": 370, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b03", "type": "box", "x": 440, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "v0", "type": "text", "x": 522, "y": 87, "label": "= 5", "size": 22}, {"id": "l1", "type": "text", "x": 24, "y": 157, "label": "−5", "tone": "mute", "size": 20}, {"id": "b10", "type": "box", "x": 230, "y": 132, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b11", "type": "box", "x": 300, "y": 132, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b12", "type": "box", "x": 370, "y": 132, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b13", "type": "box", "x": 440, "y": 132, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "v1", "type": "text", "x": 522, "y": 157, "label": "= −5", "size": 22}, {"id": "plus", "type": "text", "x": 180, "y": 157, "label": "+", "size": 26}, {"id": "bar", "type": "line", "x": 160, "y": 198, "x2": 500, "y2": 198}, {"id": "l2", "type": "text", "x": 24, "y": 237, "label": "sum", "tone": "mute", "size": 20}, {"id": "b20", "type": "box", "x": 230, "y": 212, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b21", "type": "box", "x": 300, "y": 212, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b22", "type": "box", "x": 370, "y": 212, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b23", "type": "box", "x": 440, "y": 212, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "ov", "type": "box", "x": 160, "y": 212, "w": 60, "h": 50, "label": "1", "tone": "red", "size": 24}, {"id": "bottom", "type": "text", "x": 24, "y": 312, "label": "0101 + 1011 = 10000: five digits now", "size": 21}], "note": "Now let the adder add 5 (0101) and −5 (1011) as plain binary. It doesn't know either one is negative. The result has five digits: **10000**.", "guess": {"ask": "What value is left in the 4-bit cell?", "choices": ["0", "16", "−16"], "answer": ["0"]}}, {"title": "drop the overflow", "add": [{"id": "v2", "type": "text", "x": 522, "y": 237, "label": "= 0", "tone": "blue", "size": 22}, {"id": "ov", "type": "box", "x": 160, "y": 212, "w": 60, "h": 50, "label": "1", "tone": "gray", "size": 24}, {"id": "drop", "type": "text", "x": 162, "y": 282, "label": "dropped", "tone": "gray", "size": 18}, {"id": "bottom", "type": "text", "x": 24, "y": 312, "label": "Only 0000 fits in 4 cells → 0", "tone": "blue", "size": 21}], "note": "There are only 4 cells, so the 1 that spilled out on the left is dropped. What's left is **0000**, which is 0. 5 + (−5) = 0 came out right ==with just one adder==.", "guess": {"ask": "Add 1 to 0111 (7). What is it in 4 bits?", "choices": ["8", "−8", "0"], "answer": ["−8"]}}, {"title": "7 + 1", "remove": ["ov", "drop"], "add": [{"id": "l0", "type": "text", "x": 24, "y": 87, "label": "7", "tone": "mute", "size": 20}, {"id": "b02", "type": "box", "x": 370, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "v0", "type": "text", "x": 522, "y": 87, "label": "= 7", "size": 22}, {"id": "l1", "type": "text", "x": 24, "y": 157, "label": "1", "tone": "mute", "size": 20}, {"id": "b10", "type": "box", "x": 230, "y": 132, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b12", "type": "box", "x": 370, "y": 132, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "v1", "type": "text", "x": 522, "y": 157, "label": "= 1", "size": 22}, {"id": "b20", "type": "box", "x": 230, "y": 212, "w": 60, "h": 50, "label": "1", "tone": "red", "size": 24}, {"id": "b21", "type": "box", "x": 300, "y": 212, "w": 60, "h": 50, "label": "0", "tone": "red", "size": 24}, {"id": "b22", "type": "box", "x": 370, "y": 212, "w": 60, "h": 50, "label": "0", "tone": "red", "size": 24}, {"id": "b23", "type": "box", "x": 440, "y": 212, "w": 60, "h": 50, "label": "0", "tone": "red", "size": 24}, {"id": "v2", "type": "text", "x": 522, "y": 237, "label": "= −8", "tone": "red", "size": 22}, {"id": "bottom", "type": "text", "x": 24, "y": 312, "label": "7 + 1 became −8 (overflow)", "tone": "red", "size": 21}], "note": "Now add 1 to 7 (0111). The result **1000** has its first cell on, so it reads as ==−8==. Go past the largest number and you wrap around to the other end.", "guess": {"ask": "Flip −8 (1000) and add 1. What do you get?", "choices": ["8", "−8", "0"], "answer": ["−8"]}}, {"title": "negate −8", "remove": ["plus", "bar"], "add": [{"id": "l0", "type": "text", "x": 24, "y": 87, "label": "−8", "tone": "mute", "size": 20}, {"id": "b00", "type": "box", "x": 230, "y": 62, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b01", "type": "box", "x": 300, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b02", "type": "box", "x": 370, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "b03", "type": "box", "x": 440, "y": 62, "w": 60, "h": 50, "label": "0", "size": 24}, {"id": "v0", "type": "text", "x": 522, "y": 87, "label": "= −8", "size": 22}, {"id": "l1", "type": "text", "x": 24, "y": 157, "label": "flip", "tone": "mute", "size": 20}, {"id": "b11", "type": "box", "x": 300, "y": 132, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "b12", "type": "box", "x": 370, "y": 132, "w": 60, "h": 50, "label": "1", "size": 24}, {"id": "v1", "type": "text", "x": 522, "y": 157, "label": "= 7", "size": 22}, {"id": "l2", "type": "text", "x": 24, "y": 237, "label": "+ 1", "tone": "mute", "size": 20}, {"id": "bottom", "type": "text", "x": 24, "y": 312, "label": "+8 doesn't fit, so −8 is its own negative", "tone": "red", "size": 21}], "note": "Flip −8 (1000) to get 0111, add 1, and it's **1000** again. +8 can't be stored in 4 cells, so the smallest negative is its own negative."}]}
```
:::

The numbers on top are each cell's place value (only the first is −8). Red cells are bits that just changed, and the number on the right is that row read as two's complement. The extra cell on the far left is a digit that spilled out of the 4 bits.

Let's check the same steps in Python. Python integers have no fixed number of cells, so a mask (`MASK`) and the `&` operation keep only the low 4 bits to imitate a 4-bit cell.

```python
MASK = 0b1111                        # keeps only the low 4 bits (15)

def show(x):                         # the bits of x in a 4-bit cell
    return format(x & MASK, "04b")

def signed(bits):                    # read 4 bits as two's complement
    u = int(bits, 2)                 # unsigned value 0..15
    return u - 16 if bits[0] == "1" else u

print("5          ", show(5))
print("flip       ", show(~5))
print("flip + 1   ", show(~5 + 1), "→", signed(show(~5 + 1)))
print("0101 + 1011 =", format(0b0101 + 0b1011, "05b"), "→ 4 bits only", show(0b0101 + 0b1011))
for b in ["0111", "1000", "1111"]:
    print(b, "unsigned", int(b, 2), "/ two's complement", signed(b))
print("7 + 1  →", show(7 + 1), signed(show(7 + 1)))
print("-(-8)  →", show(~0b1000 + 1), signed(show(~0b1000 + 1)))
print("Python:", 7 + 1, ~5, -5 >> 1, int.from_bytes(b"\xfb", "big", signed=True))
```

Output

```text
5           0101
flip        1010
flip + 1    1011 → -5
0101 + 1011 = 10000 → 4 bits only 0000
0111 unsigned 7 / two's complement 7
1000 unsigned 8 / two's complement -8
1111 unsigned 15 / two's complement -1
7 + 1  → 1000 -8
-(-8)  → 1000 -8
Python: 8 -6 -3 -5
```

The `signed` function is the definition itself. If the first bit is 1, it subtracts 16 (2 to the 4th) from the unsigned value. That's the same as reading the first cell as −8 instead of +8.

## Why it works

1. Adding in a 4-bit cell throws away whatever goes past 16. So every calculation is really "the remainder after dividing by 16".
2. In that world, x + (16 − x) = 16 = 0. So if you use the pattern of 16 − x as −x, addition just works.
3. 16 − x = (15 − x) + 1. Subtracting x from 15 (`1111`) is the same as flipping each bit of x. Hence "flip and add 1".
4. Only one pattern means 0: `0000`. Flip 0 and add 1 and you get `1 0000`; drop the spilled digit and it's `0000` again.

## Where it breaks

- **The minimum has no partner**: in 4 bits, −8 (`1000`) stays the same after flipping and adding 1. There's no +8 to hold. The same goes for −2,147,483,648 in 32 bits.
- **Overflow wraps to the other end**: 7 + 1 becomes −8, and in an 8-bit cell 127 + 1 becomes −128. No error, just a quietly wrong answer, which makes it more dangerous.
- **Python ints don't overflow**: they grow as many cells as needed, so 7 + 1 is just 8. Only bitwise operations act like two's complement with the sign bit repeated forever to the left. So `~5` gives −6 and `-5 >> 1` gives −3: a right shift fills in the sign bit while halving, then rounds down.
- **Same byte, different value**: one byte (`0xfb`) is −5 read as signed and 251 read as unsigned. When you read files or network data, decide which one it is first.

## Compared with

:::: compare
::: col
**Sign-magnitude**

The first cell is the sign and the other three are the size. −5 looks like `1101`. Easy on human eyes, but there's a +0 (`0000`) and a −0 (`1000`), and the circuit has to check the signs to decide whether to add or subtract.
:::
::: col
**Two's complement**

The first cell is worth −8. −5 looks like `1011`. There's only one zero, and plain binary addition that ignores signs gives the right answer.
:::
::::

::: fold
**If you know JavaScript**

Ordinary JavaScript numbers are floating point, not fixed integer cells, so 127 + 1 is simply 128. But typed arrays like `Int8Array` really are fixed-width cells, so they overflow. Bitwise operators (`|`, `&`, `~`, `>>`) **convert their operands to 32-bit two's complement integers first**. That's why 2 to the 31st `| 0` turns the sign bit on and comes out negative. Only `>>>` reads the result as an unsigned 32-bit number.

```js
const a = new Int8Array(1);      // one signed 8-bit cell
a[0] = 127; a[0] += 1;
console.log("Int8 127 + 1 =", a[0]);
console.log("2**31 | 0   =", 2 ** 31 | 0);
console.log("-1 >>> 0    =", -1 >>> 0);
console.log("(-5).toString(2) =", (-5).toString(2));
console.log("(-5 >>> 0).toString(2) =", (-5 >>> 0).toString(2));
```

Output

```text
Int8 127 + 1 = -128
2**31 | 0   = -2147483648
-1 >>> 0    = 4294967295
(-5).toString(2) = -101
(-5 >>> 0).toString(2) = 11111111111111111111111111111011
```

`toString(2)` shows binary with a "−" in front, not the actual bits. To see the bits, convert to unsigned with `>>> 0` first.
:::

## Check yourself

::: check
Work out −3 in 4 bits by hand, then check that adding it to 3 gives 0.

3 is `0011`. Flipped it's `1100`; add 1 and it's `1101`. Adding them gives `1 0000`; drop the spilled digit and it's `0000`, which is 0.
:::

::: check
What range does 8-bit two's complement hold? Why is there one more negative number than positive?

−128 to 127. Of the 256 patterns, zero takes one, the 128 with a first bit of 1 are negative, and the remaining 127 are positive.
:::

::: check
In Python, why is `-5 >> 1` −3 and not −2? Explain it in your own words.

A right shift fills the left with the sign bit (1), halves, and **rounds down**. −2.5 rounded down is −3. That's different from `int(-5 / 2)`, which cuts toward 0 and gives −2.
:::
