---
{
  "title": "Bitmask: a subset as an integer",
  "summary": "Read each binary digit of an integer as whether one element is in the set, and handle the whole set as one integer."
}
---
## Why bother?

"Which of these few elements did I pick?" or "which switches are on?" is one yes/no per element. Carrying that around as a list or a set makes copying, comparing and using it as a dict key clumsy. Could one integer hold it all? A bitmask **gives each binary digit of an integer to one element**, so a whole set becomes one integer. Adding, removing and checking take one operation each, and listing every subset is just counting up from 0.

## Names first

- **Bitmask**: a technique that reads each bit of an integer as "in (1) / out (0)" for one element, so a set is handled as one integer.
- **Bit**: one binary digit, 0 or 1.
- **Bit k**: the k-th place counting from the right end as 0. Its value is 2 to the power k; in code it's written `1 << k`.
- **Left shift (`<<`)**: pushes bits to the left. `1 << 2` gives binary 100, which is 4.
- **AND (`&`)**: 1 only where both numbers have 1. Used to check "is this bit on?".
- **OR (`|`)**: 1 where either has 1. Used to turn a bit on.
- **XOR (`^`)**: 1 where the two places differ. Used to flip a bit.
- **NOT (`~`)**: flips every bit. Used as `& ~(1 << k)` to turn bit k off.

Picture a panel of light switches in a row. Read on as 1 and off as 0, and the whole panel is one binary number.

## Step by step

Give a, b and c bits 0, 1 and 2. Their weights are a = 2, b = 3, c = 5. At first the integer `mask` is 0 (binary 000): nothing picked, the empty set.

Now do five things in turn: add a, add c, check for b, flip a, remove c.

::: sketch
```json
{"caption": "A set as one integer: add, check, flip and remove, worked out bit by bit", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "Start: empty set", "add": [{"id": "hn0", "type": "text", "x": 419, "y": 24, "size": 20, "label": "a"}, {"id": "hd0", "type": "text", "x": 405, "y": 50, "size": 18, "tone": "mute", "label": "bit 0"}, {"id": "hn1", "type": "text", "x": 347, "y": 24, "size": 20, "label": "b"}, {"id": "hd1", "type": "text", "x": 333, "y": 50, "size": 18, "tone": "mute", "label": "bit 1"}, {"id": "hn2", "type": "text", "x": 275, "y": 24, "size": 20, "label": "c"}, {"id": "hd2", "type": "text", "x": 261, "y": 50, "size": 18, "tone": "mute", "label": "bit 2"}, {"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 0"}], "note": "Elements a, b and c get bits 0, 1 and 2, counting from the right end. A 1 bit means 'in the set'. The integer mask is 0, binary 000: the empty set.", "guess": {"ask": "After adding a, what is mask?", "choices": ["1", "2", "4"], "answer": ["1"]}}, {"title": "add a", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "| 1 << 0"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "result"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 0"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 1"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask |= 1 << 0"}], "note": "OR (|) with a number whose only 1 is a's place (bit 0). A place is 1 if either is 1, so only bit 0 turns on. 000 | 001 = 001, value **1**.", "guess": {"ask": "After 'add c', what is mask?", "choices": ["1", "5", "6"], "answer": ["5"]}}, {"title": "add c", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "| 1 << 2"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "result"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 1"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 5"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask |= 1 << 2"}], "note": "OR (|) with a number whose only 1 is c's place (bit 2). A place is 1 if either is 1, so only bit 2 turns on. 001 | 100 = 101, value **5**.", "guess": {"ask": "With mask = 5, is b in the set?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "has b?", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "& 1 << 1"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "result"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 5"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 0"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask & (1 << 1)"}], "note": "To check for b, AND (&) with a number whose only 1 is bit 1. Only places that are 1 in both stay 1. 101 & 010 = 000; the result is **0**, so b is absent. It was only a check, so mask stays 5.", "guess": {"ask": "After 'flip a', what is mask?", "choices": ["2", "4", "5"], "answer": ["4"]}}, {"title": "flip a", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "^ 1 << 0"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "result"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 5"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 4"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask ^= 1 << 0"}], "note": "XOR (^) is 1 where the two places differ. XOR with a number whose only 1 is bit 0 flips just bit 0: a was on and is now off. 101 ^ 001 = 100, value **4**.", "guess": {"ask": "After 'remove c', what is mask?", "choices": ["0", "3", "4"], "answer": ["0"]}}, {"title": "remove c", "add": [{"id": "l1", "type": "text", "x": 24, "y": 93, "size": 20, "label": "mask"}, {"id": "m0", "type": "box", "x": 394, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m1", "type": "box", "x": 322, "y": 70, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "m2", "type": "box", "x": 250, "y": 70, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "l2", "type": "text", "x": 24, "y": 155, "size": 20, "label": "& ~(1 << 2)"}, {"id": "o0", "type": "box", "x": 394, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "o1", "type": "box", "x": 322, "y": 132, "w": 62, "h": 46, "label": "1", "size": 24}, {"id": "o2", "type": "box", "x": 250, "y": 132, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "bar", "type": "line", "x": 244, "y": 196, "x2": 462, "y2": 196}, {"id": "l3", "type": "text", "x": 24, "y": 233, "size": 20, "label": "result"}, {"id": "r0", "type": "box", "x": 394, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r1", "type": "box", "x": 322, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24}, {"id": "r2", "type": "box", "x": 250, "y": 210, "w": 62, "h": 46, "label": "0", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "mv", "type": "text", "x": 490, "y": 93, "size": 24, "label": "= 4"}, {"id": "rv", "type": "text", "x": 490, "y": 233, "size": 24, "tone": "red", "label": "= 0"}, {"id": "code", "type": "text", "x": 24, "y": 300, "size": 20, "tone": "blue", "label": "mask &= ~(1 << 2)"}], "note": "To remove c, AND with ~(1 << 2), a number that is 0 only at bit 2 and 1 everywhere else. Bit 2 becomes 0 and the rest stay (the picture shows only the low three bits). 100 & 011 = 000, value **0**."}]}
```
:::

The top row is the current value, the middle row is the number used in the operation, and the bottom row is the result. Blue marks the place the operation aims at; red marks what changed in the result.

Next, count from 0 to 7 and read each number as a set.

::: sketch
```json
{"caption": "Counting 0 to 7 lists the 8 subsets of {a, b, c}, one each", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "m = 0, 1", "add": [{"id": "hm", "type": "text", "x": 30, "y": 34, "size": 18, "tone": "mute", "label": "m"}, {"id": "hb", "type": "text", "x": 90, "y": 34, "size": 18, "tone": "mute", "label": "bits c b a"}, {"id": "hs", "type": "text", "x": 250, "y": 34, "size": 18, "tone": "mute", "label": "set"}, {"id": "hw", "type": "text", "x": 470, "y": 34, "size": 18, "tone": "mute", "label": "weight sum"}, {"id": "m0", "type": "text", "x": 30, "y": 80, "size": 20, "label": "0", "tone": "red"}, {"id": "b0_2", "type": "box", "x": 90, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_1", "type": "box", "x": 130, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_0", "type": "box", "x": 170, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s0", "type": "text", "x": 250, "y": 80, "size": 20, "label": "{ } empty", "tone": "red"}, {"id": "w0", "type": "text", "x": 470, "y": 80, "size": 20, "label": "0", "tone": "red"}, {"id": "m1", "type": "text", "x": 30, "y": 120, "size": 20, "label": "1", "tone": "red"}, {"id": "b1_2", "type": "box", "x": 90, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_1", "type": "box", "x": 130, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_0", "type": "box", "x": 170, "y": 104, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s1", "type": "text", "x": 250, "y": 120, "size": 20, "label": "{a}", "tone": "red"}, {"id": "w1", "type": "text", "x": 470, "y": 120, "size": 20, "label": "2", "tone": "red"}], "note": "Count from 0 to 7 and read each number's bits as 'in (1) / out (0)'. 0 is 000, the empty set; 1 is 001, {a}. The weights are a = 2, b = 3, c = 5.", "guess": {"ask": "Which set is m = 3?", "choices": ["{a, b}", "{a, c}", "{b, c}", "{a, b, c}"], "answer": ["{a, b}"]}}, {"title": "m = 2, 3", "add": [{"id": "m0", "type": "text", "x": 30, "y": 80, "size": 20, "label": "0"}, {"id": "b0_2", "type": "box", "x": 90, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_1", "type": "box", "x": 130, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_0", "type": "box", "x": 170, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s0", "type": "text", "x": 250, "y": 80, "size": 20, "label": "{ } empty"}, {"id": "w0", "type": "text", "x": 470, "y": 80, "size": 20, "label": "0"}, {"id": "m1", "type": "text", "x": 30, "y": 120, "size": 20, "label": "1"}, {"id": "b1_2", "type": "box", "x": 90, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_1", "type": "box", "x": 130, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_0", "type": "box", "x": 170, "y": 104, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s1", "type": "text", "x": 250, "y": 120, "size": 20, "label": "{a}"}, {"id": "w1", "type": "text", "x": 470, "y": 120, "size": 20, "label": "2"}, {"id": "m2", "type": "text", "x": 30, "y": 160, "size": 20, "label": "2", "tone": "red"}, {"id": "b2_2", "type": "box", "x": 90, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b2_1", "type": "box", "x": 130, "y": 144, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b2_0", "type": "box", "x": 170, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s2", "type": "text", "x": 250, "y": 160, "size": 20, "label": "{b}", "tone": "red"}, {"id": "w2", "type": "text", "x": 470, "y": 160, "size": 20, "label": "3", "tone": "red"}, {"id": "m3", "type": "text", "x": 30, "y": 200, "size": 20, "label": "3", "tone": "red"}, {"id": "b3_2", "type": "box", "x": 90, "y": 184, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b3_1", "type": "box", "x": 130, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b3_0", "type": "box", "x": 170, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s3", "type": "text", "x": 250, "y": 200, "size": 20, "label": "{a, b}", "tone": "red"}, {"id": "w3", "type": "text", "x": 470, "y": 200, "size": 20, "label": "5", "tone": "red"}], "note": "2 = 010 → {b}, 3 = 011 → {a, b}. The rightmost bit is a, the middle is b, the leftmost is c.", "guess": {"ask": "Which set is m = 5?", "choices": ["{a, b}", "{a, c}", "{b, c}", "{a, b, c}"], "answer": ["{a, c}"]}}, {"title": "m = 4, 5", "add": [{"id": "m2", "type": "text", "x": 30, "y": 160, "size": 20, "label": "2"}, {"id": "b2_2", "type": "box", "x": 90, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b2_1", "type": "box", "x": 130, "y": 144, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b2_0", "type": "box", "x": 170, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s2", "type": "text", "x": 250, "y": 160, "size": 20, "label": "{b}"}, {"id": "w2", "type": "text", "x": 470, "y": 160, "size": 20, "label": "3"}, {"id": "m3", "type": "text", "x": 30, "y": 200, "size": 20, "label": "3"}, {"id": "b3_2", "type": "box", "x": 90, "y": 184, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b3_1", "type": "box", "x": 130, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b3_0", "type": "box", "x": 170, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s3", "type": "text", "x": 250, "y": 200, "size": 20, "label": "{a, b}"}, {"id": "w3", "type": "text", "x": 470, "y": 200, "size": 20, "label": "5"}, {"id": "m4", "type": "text", "x": 30, "y": 240, "size": 20, "label": "4", "tone": "red"}, {"id": "b4_2", "type": "box", "x": 90, "y": 224, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b4_1", "type": "box", "x": 130, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b4_0", "type": "box", "x": 170, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s4", "type": "text", "x": 250, "y": 240, "size": 20, "label": "{c}", "tone": "red"}, {"id": "w4", "type": "text", "x": 470, "y": 240, "size": 20, "label": "5", "tone": "red"}, {"id": "m5", "type": "text", "x": 30, "y": 280, "size": 20, "label": "5", "tone": "red"}, {"id": "b5_2", "type": "box", "x": 90, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b5_1", "type": "box", "x": 130, "y": 264, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b5_0", "type": "box", "x": 170, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s5", "type": "text", "x": 250, "y": 280, "size": 20, "label": "{a, c}", "tone": "red"}, {"id": "w5", "type": "text", "x": 470, "y": 280, "size": 20, "label": "7", "tone": "red"}], "note": "4 = 100 → {c}, 5 = 101 → {a, c}. The rightmost bit is a, the middle is b, the leftmost is c.", "guess": {"ask": "Which set is m = 7?", "choices": ["{a, b}", "{a, c}", "{b, c}", "{a, b, c}"], "answer": ["{a, b, c}"]}}, {"title": "m = 6, 7", "add": [{"id": "m4", "type": "text", "x": 30, "y": 240, "size": 20, "label": "4"}, {"id": "b4_2", "type": "box", "x": 90, "y": 224, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b4_1", "type": "box", "x": 130, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b4_0", "type": "box", "x": 170, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s4", "type": "text", "x": 250, "y": 240, "size": 20, "label": "{c}"}, {"id": "w4", "type": "text", "x": 470, "y": 240, "size": 20, "label": "5"}, {"id": "m5", "type": "text", "x": 30, "y": 280, "size": 20, "label": "5"}, {"id": "b5_2", "type": "box", "x": 90, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b5_1", "type": "box", "x": 130, "y": 264, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b5_0", "type": "box", "x": 170, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s5", "type": "text", "x": 250, "y": 280, "size": 20, "label": "{a, c}"}, {"id": "w5", "type": "text", "x": 470, "y": 280, "size": 20, "label": "7"}, {"id": "m6", "type": "text", "x": 30, "y": 320, "size": 20, "label": "6", "tone": "red"}, {"id": "b6_2", "type": "box", "x": 90, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_1", "type": "box", "x": 130, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_0", "type": "box", "x": 170, "y": 304, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s6", "type": "text", "x": 250, "y": 320, "size": 20, "label": "{b, c}", "tone": "red"}, {"id": "w6", "type": "text", "x": 470, "y": 320, "size": 20, "label": "8", "tone": "red"}, {"id": "m7", "type": "text", "x": 30, "y": 360, "size": 20, "label": "7", "tone": "red"}, {"id": "b7_2", "type": "box", "x": 90, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_1", "type": "box", "x": 130, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_0", "type": "box", "x": 170, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s7", "type": "text", "x": 250, "y": 360, "size": 20, "label": "{a, b, c}", "tone": "red"}, {"id": "w7", "type": "text", "x": 470, "y": 360, "size": 20, "label": "10", "tone": "red"}], "note": "6 = 110 → {b, c}, 7 = 111 → {a, b, c}. The rightmost bit is a, the middle is b, the leftmost is c. Counting up to 7 (111) produced all 2³ = 8 subsets of three elements, each exactly once.", "guess": {"ask": "How many subsets weigh exactly 5?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "Find weight 5", "add": [{"id": "m0", "type": "text", "x": 30, "y": 80, "size": 20, "label": "0", "tone": "gray"}, {"id": "b0_2", "type": "box", "x": 90, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_1", "type": "box", "x": 130, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b0_0", "type": "box", "x": 170, "y": 64, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s0", "type": "text", "x": 250, "y": 80, "size": 20, "label": "{ } empty", "tone": "gray"}, {"id": "w0", "type": "text", "x": 470, "y": 80, "size": 20, "label": "0", "tone": "gray"}, {"id": "m1", "type": "text", "x": 30, "y": 120, "size": 20, "label": "1", "tone": "gray"}, {"id": "b1_2", "type": "box", "x": 90, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_1", "type": "box", "x": 130, "y": 104, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b1_0", "type": "box", "x": 170, "y": 104, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s1", "type": "text", "x": 250, "y": 120, "size": 20, "label": "{a}", "tone": "gray"}, {"id": "w1", "type": "text", "x": 470, "y": 120, "size": 20, "label": "2", "tone": "gray"}, {"id": "m2", "type": "text", "x": 30, "y": 160, "size": 20, "label": "2", "tone": "gray"}, {"id": "b2_2", "type": "box", "x": 90, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b2_1", "type": "box", "x": 130, "y": 144, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b2_0", "type": "box", "x": 170, "y": 144, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s2", "type": "text", "x": 250, "y": 160, "size": 20, "label": "{b}", "tone": "gray"}, {"id": "w2", "type": "text", "x": 470, "y": 160, "size": 20, "label": "3", "tone": "gray"}, {"id": "m3", "type": "text", "x": 30, "y": 200, "size": 20, "label": "3", "tone": "red"}, {"id": "b3_2", "type": "box", "x": 90, "y": 184, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b3_1", "type": "box", "x": 130, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "b3_0", "type": "box", "x": 170, "y": 184, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "s3", "type": "text", "x": 250, "y": 200, "size": 20, "label": "{a, b}", "tone": "red"}, {"id": "w3", "type": "text", "x": 470, "y": 200, "size": 20, "label": "5", "tone": "red"}, {"id": "m4", "type": "text", "x": 30, "y": 240, "size": 20, "label": "4", "tone": "red"}, {"id": "b4_2", "type": "box", "x": 90, "y": 224, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "red", "fill": "hachure"}, {"id": "b4_1", "type": "box", "x": 130, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b4_0", "type": "box", "x": 170, "y": 224, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s4", "type": "text", "x": 250, "y": 240, "size": 20, "label": "{c}", "tone": "red"}, {"id": "w4", "type": "text", "x": 470, "y": 240, "size": 20, "label": "5", "tone": "red"}, {"id": "m5", "type": "text", "x": 30, "y": 280, "size": 20, "label": "5", "tone": "gray"}, {"id": "b5_2", "type": "box", "x": 90, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b5_1", "type": "box", "x": 130, "y": 264, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "b5_0", "type": "box", "x": 170, "y": 264, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s5", "type": "text", "x": 250, "y": 280, "size": 20, "label": "{a, c}", "tone": "gray"}, {"id": "w5", "type": "text", "x": 470, "y": 280, "size": 20, "label": "7", "tone": "gray"}, {"id": "m6", "type": "text", "x": 30, "y": 320, "size": 20, "label": "6", "tone": "gray"}, {"id": "b6_2", "type": "box", "x": 90, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_1", "type": "box", "x": 130, "y": 304, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b6_0", "type": "box", "x": 170, "y": 304, "w": 36, "h": 32, "label": "0", "size": 19}, {"id": "s6", "type": "text", "x": 250, "y": 320, "size": 20, "label": "{b, c}", "tone": "gray"}, {"id": "w6", "type": "text", "x": 470, "y": 320, "size": 20, "label": "8", "tone": "gray"}, {"id": "m7", "type": "text", "x": 30, "y": 360, "size": 20, "label": "7", "tone": "gray"}, {"id": "b7_2", "type": "box", "x": 90, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_1", "type": "box", "x": 130, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "b7_0", "type": "box", "x": 170, "y": 344, "w": 36, "h": 32, "label": "1", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "s7", "type": "text", "x": 250, "y": 360, "size": 20, "label": "{a, b, c}", "tone": "gray"}, {"id": "w7", "type": "text", "x": 470, "y": 360, "size": 20, "label": "10", "tone": "gray"}], "note": "This one loop is a complete search. Checking the weight of all 8 subsets, two weigh 5: m = 3 ({a, b}) and m = 4 ({c})."}]}
```
:::

Bits that are 1 (blue cells) are the elements in the set. The last picture finds the subsets whose weights add up to 5.

Here are both pictures run in code.

```python
names = ["a", "b", "c"]          # a is bit 0, b is bit 1, c is bit 2
weights = [2, 3, 5]

mask = 0
def show(event):
    print(f"{event}: mask={mask}, binary {mask:03b}")

show("start")
mask |= 1 << 0;  show("add a")
mask |= 1 << 2;  show("add c")
print("has b?", mask & (1 << 1) != 0)
mask ^= 1 << 0;  show("flip a")
mask &= ~(1 << 2); show("remove c")

print("all subsets:")
for m in range(1 << len(names)):
    members = [names[i] for i in range(len(names)) if m & (1 << i)]
    total = sum(weights[i] for i in range(len(names)) if m & (1 << i))
    print(f"  {m} {m:03b} {members} sum={total} count={bin(m).count('1')}")

print("~5 =", ~5, "| 5 & ~(1 << 2) =", 5 & ~(1 << 2))
```

Output

```text
start: mask=0, binary 000
add a: mask=1, binary 001
add c: mask=5, binary 101
has b? False
flip a: mask=4, binary 100
remove c: mask=0, binary 000
all subsets:
  0 000 [] sum=0 count=0
  1 001 ['a'] sum=2 count=1
  2 010 ['b'] sum=3 count=1
  3 011 ['a', 'b'] sum=5 count=2
  4 100 ['c'] sum=5 count=1
  5 101 ['a', 'c'] sum=7 count=2
  6 110 ['b', 'c'] sum=8 count=2
  7 111 ['a', 'b', 'c'] sum=10 count=3
~5 = -6 | 5 & ~(1 << 2) = 1
```

## Why it works

1. A subset decides "in / out" for each element; an N-digit binary number decides 1 / 0 for each place.
2. The integers from 0 to 2^N − 1 produce every N-digit binary number exactly once, none missed and none repeated.
3. So integers and subsets pair up one to one, and a single loop over `range(1 << N)` visits every subset.
4. Set operations are place-by-place operations, so union is OR and intersection is AND, one operation each.

## Where it breaks

- **Size**: there are 2^N subsets: 1,048,576 for N = 20 and about a billion for N = 30. It's usually used with N around 20.
- **The result of NOT**: in Python, `~5` gives -6. Python integers have no fixed width, so the result reads as a negative number with endless 1s on the left. Used as `& ~(1 << k)` to turn a bit off, the result is right.
- **Counting the 1 bits**: Python 3.10 added the `bit_count` method; on 3.9, count the 1s in the binary string as above (`bin(m).count("1")`).
- **Operator precedence**: it differs between languages. In Python, `&` binds before `==`, so the two lines below mean the same. When in doubt, always add parentheses.

```python
mask = 5
print(mask & 1 << 1 == 0)      # groups as (5 & 2) == 0
print(mask & (1 << 1) == 0)    # same with parentheses
```

Output

```text
True
True
```

## Compared with

:::: compare
::: col
**Bitmask**

One integer, so copying, comparing and dict keys come free. Good when there are at most a few dozen elements with fixed numbers.
:::
::: col
**Python set**

No limit on elements and easy to read. But to use one as a dict key you need an unchangeable set (frozenset), and it's heavier.
:::
::::

::: fold
**If you know JavaScript**

In JavaScript, `==` binds before `&`, so the same expression means something else. Bitwise operations also cut numbers to 32-bit integers, so bits 32 and up are unusable.

```javascript
const mask = 5;
console.log(mask & 1 << 1 == 0);    // groups as 5 & ((1 << 1) == 0)
console.log((mask & (1 << 1)) == 0);
console.log(1 << 31, 1 << 32);
```

Output

```text
0
true
-2147483648 1
```

The first line computes `5 & false`, which gives 0. Python integers have no fixed width, so nothing gets cut off like this.
:::

## Check yourself

::: check
If the variable `mask` is 6 (binary 110), which elements are in the set? What is the value after adding a?

Bits 1 and 2 are on, so b and c. Adding a (bit 0) gives 6 | 1 = 7 (111).
:::

::: check
To visit every subset of 4 elements, how do you write the loop range, and how many times does it run?

Loop over `range(1 << 4)`: 0 to 15, 16 times.
:::

::: check
Rebuild it without looking: write the four lines "turn bit k on, turn it off, flip it, check it".

On `mask |= 1 << k`, off `mask &= ~(1 << k)`, flip `mask ^= 1 << k`, check `mask & (1 << k) != 0`.
:::
