---
{
  "title": "Hash collisions and the birthday problem",
  "summary": "Even with far more slots than keys, collisions become a coin flip once the keys reach about the square root of the slot count."
}
---
## Why bother?

Put 100 keys into a hash table with 1,000 slots and only 10% of the slots are used, so collisions should be rare, right? In fact a collision is almost certain. That gap between intuition and reality is the birthday problem, and it's why hash tables treat collisions as "routine work", not "rare accidents".

## Names first

- **Hash collision**: two different keys getting the same hash value (slot).
- **Birthday problem**: the chance that among n people, two share a birthday. With 365 days it passes 50% at 23 people. That's far fewer than intuition says, so it's also called the birthday paradox.
- Below, m is the number of slots (or days) and n is the number of keys (or people).

## Step by step

Put keys one by one into 10 slots and carry "the chance nothing has collided yet" as the state. It starts at 1. The rule: **with i keys already in, the next key must land in one of the (m − i) free slots, so multiply the chance by (m − i)/m.**

::: sketch
```json
{"caption": "Keys into 10 slots, one by one: the 'no collision yet' chance shrinks by multiplication", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "Start: 10 empty slots", "add": [{"id": "h", "type": "text", "x": 40, "y": 34, "size": 18, "tone": "mute", "label": "10 hash slots"}, {"id": "s0", "type": "box", "x": 40, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s1", "type": "box", "x": 94, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s2", "type": "box", "x": 148, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s3", "type": "box", "x": 202, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s4", "type": "box", "x": 256, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s5", "type": "box", "x": 310, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s6", "type": "box", "x": 364, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s7", "type": "box", "x": 418, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s8", "type": "box", "x": 472, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s9", "type": "box", "x": 526, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "calc", "type": "text", "x": 40, "y": 170, "size": 22, "label": "0 keys: chance of no collision = 1"}, {"id": "bar0", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "gray"}, {"id": "bar", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 40, "y": 288, "size": 20, "tone": "blue", "label": "no collision yet: 1.0000"}, {"id": "pc", "type": "text", "x": 340, "y": 288, "size": 20, "tone": "red", "label": "at least one: 0.0000"}], "note": "We put keys one by one into a hash table with 10 slots, assuming each key is equally likely to land in any slot. The value we carry is 'the chance nothing has collided yet', which is 1 for now.", "guess": {"ask": "What is the chance the first key collides with nothing?", "choices": ["1/10", "9/10", "1"], "answer": ["1"]}}, {"title": "key 1", "add": [{"id": "s0", "type": "box", "x": 40, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s1", "type": "box", "x": 94, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s2", "type": "box", "x": 148, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s3", "type": "box", "x": 202, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s4", "type": "box", "x": 256, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s5", "type": "box", "x": 310, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "red", "fill": "hachure", "label": "k1"}, {"id": "s6", "type": "box", "x": 364, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s7", "type": "box", "x": 418, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s8", "type": "box", "x": 472, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s9", "type": "box", "x": 526, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "calc", "type": "text", "x": 40, "y": 170, "size": 22, "label": "1 × 10/10 = 1"}, {"id": "bar0", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "gray"}, {"id": "bar", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 40, "y": 288, "size": 20, "tone": "blue", "label": "no collision yet: 1.0000"}, {"id": "pc", "type": "text", "x": 340, "y": 288, "size": 20, "tone": "red", "label": "at least one: 0.0000"}, {"id": "pairs", "type": "text", "x": 370, "y": 34, "size": 18, "tone": "mute", "label": "1 key · 0 pairs"}], "note": "The first key finds only empty slots, so anywhere is fine (10/10). The chance stays 1.", "guess": {"ask": "After key 2, what is the chance of no collision yet?", "choices": ["1.0000", "0.9000"], "answer": ["0.9000"]}}, {"title": "key 2", "add": [{"id": "s0", "type": "box", "x": 40, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s1", "type": "box", "x": 94, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s2", "type": "box", "x": 148, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "red", "fill": "hachure", "label": "k2"}, {"id": "s3", "type": "box", "x": 202, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s4", "type": "box", "x": 256, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s5", "type": "box", "x": 310, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k1"}, {"id": "s6", "type": "box", "x": 364, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s7", "type": "box", "x": 418, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s8", "type": "box", "x": 472, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s9", "type": "box", "x": 526, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "calc", "type": "text", "x": 40, "y": 170, "size": 22, "label": "1 × 9/10 = 9/10"}, {"id": "bar0", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "gray"}, {"id": "bar", "type": "box", "x": 40, "y": 230, "w": 468, "h": 34, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 40, "y": 288, "size": 20, "tone": "blue", "label": "no collision yet: 0.9000"}, {"id": "pc", "type": "text", "x": 340, "y": 288, "size": 20, "tone": "red", "label": "at least one: 0.1000"}, {"id": "pairs", "type": "text", "x": 370, "y": 34, "size": 18, "tone": "mute", "label": "2 keys · 1 pair"}], "note": "Key 2 must miss the 1 taken slot and land in one of the 9 free ones, so we multiply by 9/10. No collision yet: 0.9000; at least one collision: 0.1000.", "guess": {"ask": "After key 3, what is the chance of no collision yet?", "choices": ["0.9000", "0.8000", "0.7200"], "answer": ["0.7200"]}}, {"title": "key 3", "add": [{"id": "s0", "type": "box", "x": 40, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s1", "type": "box", "x": 94, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s2", "type": "box", "x": 148, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k2"}, {"id": "s3", "type": "box", "x": 202, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s4", "type": "box", "x": 256, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s5", "type": "box", "x": 310, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k1"}, {"id": "s6", "type": "box", "x": 364, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "red", "fill": "hachure", "label": "k3"}, {"id": "s7", "type": "box", "x": 418, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s8", "type": "box", "x": 472, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s9", "type": "box", "x": 526, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "calc", "type": "text", "x": 40, "y": 170, "size": 22, "label": "9/10 × 8/10 = 18/25"}, {"id": "bar0", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "gray"}, {"id": "bar", "type": "box", "x": 40, "y": 230, "w": 374, "h": 34, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 40, "y": 288, "size": 20, "tone": "blue", "label": "no collision yet: 0.7200"}, {"id": "pc", "type": "text", "x": 340, "y": 288, "size": 20, "tone": "red", "label": "at least one: 0.2800"}, {"id": "pairs", "type": "text", "x": 370, "y": 34, "size": 18, "tone": "mute", "label": "3 keys · 3 pairs"}], "note": "Key 3 must miss the 2 taken slots and land in one of the 8 free ones, so we multiply by 8/10. No collision yet: 0.7200; at least one collision: 0.2800.", "guess": {"ask": "After key 4, what is the chance of no collision yet?", "choices": ["0.7200", "0.6200", "0.5040"], "answer": ["0.5040"]}}, {"title": "key 4", "add": [{"id": "s0", "type": "box", "x": 40, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s1", "type": "box", "x": 94, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s2", "type": "box", "x": 148, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k2"}, {"id": "s3", "type": "box", "x": 202, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s4", "type": "box", "x": 256, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s5", "type": "box", "x": 310, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k1"}, {"id": "s6", "type": "box", "x": 364, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k3"}, {"id": "s7", "type": "box", "x": 418, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s8", "type": "box", "x": 472, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s9", "type": "box", "x": 526, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "red", "fill": "hachure", "label": "k4"}, {"id": "calc", "type": "text", "x": 40, "y": 170, "size": 22, "label": "18/25 × 7/10 = 63/125"}, {"id": "bar0", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "gray"}, {"id": "bar", "type": "box", "x": 40, "y": 230, "w": 262, "h": 34, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 40, "y": 288, "size": 20, "tone": "blue", "label": "no collision yet: 0.5040"}, {"id": "pc", "type": "text", "x": 340, "y": 288, "size": 20, "tone": "red", "label": "at least one: 0.4960"}, {"id": "pairs", "type": "text", "x": 370, "y": 34, "size": 18, "tone": "mute", "label": "4 keys · 6 pairs"}], "note": "Key 4 must miss the 3 taken slots and land in one of the 7 free ones, so we multiply by 7/10. No collision yet: 0.5040; at least one collision: 0.4960.", "guess": {"ask": "After key 5, what is the chance of no collision yet?", "choices": ["0.5040", "0.4040", "0.3024"], "answer": ["0.3024"]}}, {"title": "key 5", "add": [{"id": "s0", "type": "box", "x": 40, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "red", "fill": "hachure", "label": "k5"}, {"id": "s1", "type": "box", "x": 94, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s2", "type": "box", "x": 148, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k2"}, {"id": "s3", "type": "box", "x": 202, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s4", "type": "box", "x": 256, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s5", "type": "box", "x": 310, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k1"}, {"id": "s6", "type": "box", "x": 364, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k3"}, {"id": "s7", "type": "box", "x": 418, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s8", "type": "box", "x": 472, "y": 70, "w": 48, "h": 50, "size": 20}, {"id": "s9", "type": "box", "x": 526, "y": 70, "w": 48, "h": 50, "size": 20, "tone": "gray", "fill": "solid", "label": "k4"}, {"id": "calc", "type": "text", "x": 40, "y": 170, "size": 22, "label": "63/125 × 6/10 = 189/625"}, {"id": "bar0", "type": "box", "x": 40, "y": 230, "w": 520, "h": 34, "tone": "gray"}, {"id": "bar", "type": "box", "x": 40, "y": 230, "w": 157, "h": 34, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 40, "y": 288, "size": 20, "tone": "blue", "label": "no collision yet: 0.3024"}, {"id": "pc", "type": "text", "x": 340, "y": 288, "size": 20, "tone": "red", "label": "at least one: 0.6976"}, {"id": "pairs", "type": "text", "x": 370, "y": 34, "size": 18, "tone": "mute", "label": "5 keys · 10 pairs"}], "note": "Key 5 must miss the 4 taken slots and land in one of the 6 free ones, so we multiply by 6/10. No collision yet: 0.3024; at least one collision: 0.6976. Only half the slots are used, yet a collision is about 70% likely. 5 keys form 10 pairs, and each pair has a 1/10 chance."}]}
```
:::

Gray slots are taken; the red slot is the key that just arrived (the positions are only an example; all that matters is how many are taken). The blue bar is the "no collision yet" chance.

Now the same calculation for big numbers.

```python
import math

def p_collision(n, m):                 # chance of at least one collision, n keys spread evenly over m slots
    p_none = 1.0
    for i in range(n):
        p_none *= (m - i) / m          # key i lands away from the i keys before it
    return 1 - p_none

def first_half(m):                     # first number of keys with a collision chance over 50%
    p_none, n = 1.0, 0
    while p_none > 0.5:
        p_none *= (m - n) / m
        n += 1
    return n

print(f"10 slots, 5 keys: {p_collision(5, 10):.4f}")
print(f"23 birthdays, 365 days: {p_collision(23, 365):.4f}")
print(f"100 keys, 1,000 slots (load 0.1): {p_collision(100, 1000):.4f}")
for m in [365, 10**6, 2**32]:
    print(f"slots {m:>13,}: over 50% at {first_half(m):>6,} keys, 1.1774·√m = {1.1774 * math.sqrt(m):>8,.0f}")
print(f"10^6 strings, hash range 10^12: {1 - math.exp(-(10**6) ** 2 / (2 * 10**12)):.6f} (approximation)")
```

Output

```text
10 slots, 5 keys: 0.6976
23 birthdays, 365 days: 0.5073
100 keys, 1,000 slots (load 0.1): 0.9940
slots           365: over 50% at     23 keys, 1.1774·√m =       22
slots     1,000,000: over 50% at  1,178 keys, 1.1774·√m =    1,177
slots 4,294,967,296: over 50% at 77,164 keys, 1.1774·√m =   77,162
10^6 strings, hash range 10^12: 0.393469 (approximation)
```

## Why it works

n keys form n(n−1)/2 **pairs**, and each pair collides with chance 1/m. The number of pairs grows like n², so once n nears √m there are about m/2 pairs and collisions become common. Solving this approximation for 50% gives n = √(2·ln2·m) ≈ 1.1774√m (ln is the natural logarithm), almost exactly the computed values above.

## Where it breaks

- **The "spread evenly" assumption**: the calculation assumes hash values land in slots evenly at random. A bad hash function, or keys chosen on purpose, collide far more.
- **Comparing strings by hash**: treating equal hashes as equal strings is risky. The contest handbook (CPH §26.3) says that comparing 10⁶ strings with each other using a hash range of about 10⁹ makes a collision almost certain, and suggests using two hashes to widen the range. By the approximation above, even a range of 10¹² leaves about 39%.
- **Collision count and speed are different things**: the chance of "at least one" collision quickly nears 1, but the average number of keys per slot stays around the load factor, so average O(1) lookups still hold.

## Check yourself

::: check
Put 100 keys into a 1,000-slot hash table. Roughly what is the chance of at least one collision, and why is it higher than intuition says?

About 99.4%. There are only 100 keys, but 100 × 99 ÷ 2 = 4,950 pairs could collide, so even at 1/1000 per pair one collision is likely.
:::

::: check
If a 32-bit hash (about 4.3 billion values) tells things apart, about how many things give a 50% chance of a collision?

About 77,000 (77,164 exactly). That's about 1.18 times the square root of 4.3 billion (65,536), far fewer than the number of slots.
:::

::: check
Rebuild it without looking: write the "no collision yet" chance for 4 keys in 10 slots as one multiplication.

10/10 × 9/10 × 8/10 × 7/10 = 0.504. So just 4 keys give a 49.6% chance of a collision.
:::
