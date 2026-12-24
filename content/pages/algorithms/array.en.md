---
{
  "title": "Array and dynamic array",
  "summary": "Slots sit side by side in one row, so the i-th one is found at once; when they run out, everything moves to a bigger place."
}
---
## Why bother?

What is the most common reason a correct answer gets "Time Limit Exceeded"? A slow list operation inside a loop. Rather than memorizing a table of fast and slow operations, learn **how a list sits in memory**, and the table follows by itself.

## Names first

- **Array**: slots of the same size placed side by side in memory. The address of slot i is computed at once: "address of the first slot + i × slot size".
- **Dynamic array**: an array that, when it runs out of slots, takes a bigger place and moves everything over. Python's `list` is one.
- **Length and capacity**: length is how many values are actually in it; capacity is how many slots are reserved. Capacity is always at least the length.
- **Amortized analysis**: looking at the average cost per operation over many operations, even if a few of them are expensive. `append` is "amortized O(1)".

Think of theater seats. If your group sits together in one row, "the fifth seat from the left" is found instantly. But if the group grows and the row runs out, everyone has to move to a longer row.

## Step by step

Let's add 1, 2, 3, … to an empty list one at a time (`append`). We start at length 0 and capacity 0. Each event is one `append`; the state is (length, capacity).

::: sketch
```json
{"caption": "Appending 1 to 9 to an empty list: length and capacity", "kind": "frames", "width": 760, "height": 280, "frames": [{"title": "Start", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "length 0 · capacity 0 · moved so far: 0"}, {"id": "lc", "type": "text", "x": 24, "y": 220.0, "size": 18, "label": "in use"}, {"id": "none", "type": "text", "x": 130, "y": 220.0, "size": 18, "tone": "mute", "label": "(no slots yet)"}], "note": "An empty list. Length 0, and no slots reserved (capacity 0).", "guess": {"ask": "append(1): how many slots get reserved?", "choices": ["1", "2", "4", "8"], "answer": ["4"]}}, {"title": "append(1): first place", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "length 1 · capacity 4 · moved so far: 0"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "red", "fill": "solid"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}], "note": "Reserve a place with **4 slots** at once and write 1. The other 3 slots stay empty.", "remove": ["none"], "guess": {"ask": "append(2): does it take a new place?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "append(2–4): just write", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "length 4 · capacity 4 · moved so far: 0"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "blue", "fill": "hachure"}], "note": "2, 3, 4 just go into empty slots. No other slot moves. Now it is **full**.", "guess": {"ask": "append(5): what will the capacity become?", "choices": ["5", "6", "8"], "answer": ["8"]}}, {"title": "append(5): move", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "length 5 · capacity 8 · moved so far: 4"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5", "tone": "red", "fill": "solid"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "lo", "type": "text", "x": 24, "y": 112.0, "size": 18, "tone": "mute", "label": "old place"}, {"id": "o0", "type": "box", "x": 130, "y": 92, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "done"}, {"id": "o1", "type": "box", "x": 168, "y": 92, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "done"}, {"id": "o2", "type": "box", "x": 206, "y": 92, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "done"}, {"id": "o3", "type": "box", "x": 244, "y": 92, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "done"}, {"id": "mv", "type": "text", "x": 130, "y": 166.0, "size": 18, "tone": "red", "label": "↓ copy 4 values to the new place"}], "note": "The slots are full. Reserve a new place with **8 slots**, move all 4 values over, then write 5. ==Only this append is expensive.==", "guess": {"ask": "append(6): does it take a new place?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "append(6–8): just write", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "length 8 · capacity 8 · moved so far: 4"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "label": "8", "tone": "blue", "fill": "hachure"}], "note": "6, 7, 8 just go into empty slots. No other slot moves. Now it is **full**.", "remove": ["o0", "o1", "o2", "o3", "lo", "mv"], "guess": {"ask": "append(9): how many values get moved?", "choices": ["4", "8", "9"], "answer": ["8"]}}, {"title": "append(9): move", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "length 9 · capacity 16 · moved so far: 12"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 434, "y": 200, "w": 36, "h": 40, "size": 18, "label": "9", "tone": "red", "fill": "solid"}, {"id": "c9", "type": "box", "x": 472, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c10", "type": "box", "x": 510, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c11", "type": "box", "x": 548, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c12", "type": "box", "x": 586, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c13", "type": "box", "x": 624, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c14", "type": "box", "x": 662, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c15", "type": "box", "x": 700, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "lo", "type": "text", "x": 24, "y": 112.0, "size": 18, "tone": "mute", "label": "old place"}, {"id": "o0", "type": "box", "x": 130, "y": 92, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "done"}, {"id": "o1", "type": "box", "x": 168, "y": 92, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "done"}, {"id": "o2", "type": "box", "x": 206, "y": 92, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "done"}, {"id": "o3", "type": "box", "x": 244, "y": 92, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "done"}, {"id": "o4", "type": "box", "x": 282, "y": 92, "w": 36, "h": 40, "size": 18, "label": "5", "tone": "done"}, {"id": "o5", "type": "box", "x": 320, "y": 92, "w": 36, "h": 40, "size": 18, "label": "6", "tone": "done"}, {"id": "o6", "type": "box", "x": 358, "y": 92, "w": 36, "h": 40, "size": 18, "label": "7", "tone": "done"}, {"id": "o7", "type": "box", "x": 396, "y": 92, "w": 36, "h": 40, "size": 18, "label": "8", "tone": "done"}, {"id": "mv", "type": "text", "x": 130, "y": 166.0, "size": 18, "tone": "red", "label": "↓ copy 8 values to the new place"}], "note": "The slots are full. Reserve a new place with **16 slots**, move all 8 values over, then write 9. ==Only this append is expensive.=="}, {"title": "Summary", "remove": ["o0", "o1", "o2", "o3", "o4", "o5", "o6", "o7", "lo", "mv"], "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "length 9 · capacity 16 · moved so far: 12"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "label": "6"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "label": "7"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "label": "8"}, {"id": "c8", "type": "box", "x": 434, "y": 200, "w": 36, "h": 40, "size": 18, "label": "9"}, {"id": "c9", "type": "box", "x": 472, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c10", "type": "box", "x": 510, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c11", "type": "box", "x": 548, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c12", "type": "box", "x": 586, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c13", "type": "box", "x": 624, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c14", "type": "box", "x": 662, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c15", "type": "box", "x": 700, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "sum", "type": "text", "x": 130, "y": 112.0, "size": 20, "tone": "blue", "label": "9 appends · 12 values moved"}], "note": "9 appends moved 12 values, 1.3 per append on average. Because capacity grows by a ratio, moves get rarer: ==amortized O(1)==."}]}
```
:::

The bottom row is the place in use now; the top row is the old place, just before the move. Gray empty slots are reserved but not filled yet, and red slots were just moved or written. The text at the top shows (length, capacity) and how many values have been moved so far.

You can see the same thing in the number of bytes the list takes. One slot is 8 bytes (one reference).

```python
import sys

a = []
prev = sys.getsizeof(a)
print(f"len 0: {prev} bytes")
for i in range(1, 18):
    a.append(i)
    size = sys.getsizeof(a)
    if size != prev:                       # print only when a new place is taken
        slots = (size - sys.getsizeof([])) // 8
        print(f"len {i:>2}: {size} bytes → {slots} slots reserved")
        prev = size

b, grows, copied = [], 0, 0
prev = sys.getsizeof(b)
for i in range(1_000_000):
    b.append(i)
    if sys.getsizeof(b) != prev:           # every time a new place is taken
        grows += 1
        copied += len(b) - 1               # count every value already there as moved
        prev = sys.getsizeof(b)
print(f"1M appends: {grows} new places, {copied:,} values moved")
```

Output

```text
len 0: 56 bytes
len  1: 88 bytes → 4 slots reserved
len  5: 120 bytes → 8 slots reserved
len  9: 184 bytes → 16 slots reserved
len 17: 248 bytes → 24 slots reserved
1M appends: 86 new places, 8,445,096 values moved
```

Over a million appends, a new place was taken only 86 times. Even adding up every value moved, that is a little over 8 per append on average, and it does not grow with N. On this machine, CPython 3.9 made each new place about 1.125 times bigger for large lists.

## Why it works

1. **a[i] is O(1).** One multiplication gives the address, so a million slots are still one step away.
2. **Adding and removing at the end (append, pop()) is amortized O(1).** At the end, no other slot is touched. Moving happens only when capacity grows by a fixed ratio, so the total number of moved values stays a constant multiple of the number of elements.
3. **Adding and removing at the front (pop(0), insert(0, x)) is O(N).** The slots must stay side by side, so removing the first one pulls the other N−1 slots forward, and inserting at the front pushes them all back. `del a[i]` and `insert(i, x)` in the middle move everything after i.
4. **Finding by value (x in a, index, count, min, max) is O(N).** The array has no idea which slot holds which value, so it scans from the start.

## Where it breaks

- **O(N) inside a loop**: `pop(0)` or `x in a` inside a loop that runs N times is O(N²). At N = 100,000 that is about 10 billion steps. Use a deque for queues and a set for repeated lookups.
- **Slicing copies**: `a[i:j]` builds a new list as long as the range. Passing `a[1:]` into a recursion adds O(N) on every call. Pass indexes instead.
- **Growth must be by a ratio**: growing capacity "one slot at a time" moves everything on every append, O(N²) in total. Only growth by a ratio gives amortized O(1).
- **The picture is the textbook model**: CPython resizes with realloc, which can sometimes grow the block in place when the memory right after it is free, without moving. Either way, append stays amortized O(1).
- **The `[[0] * m] * n` trap**: it points to the same row object n times, so changing one cell changes every row.
- **Popping an empty list**: `[].pop()` stops with IndexError. Check that the list is not empty first.

::: fold
**If you know JavaScript**

JavaScript arrays are dynamic arrays too, so the fast and slow operations match Python's.

| JavaScript | Python | Cost |
|---|---|---|
| `a.push(x)` | `a.append(x)` | amortized O(1) |
| `a.shift()` | `a.pop(0)` | O(N); use a deque for queues |
| `a.includes(x)` | `x in a` | O(N) |
| `a.at(-1)` | `a[-1]` | O(1); negative counts from the end |
| `a.indexOf(x)` | `a.index(x)` | O(N); missing → JS gives −1, Python raises ValueError |

The difference is popping an empty array. JavaScript's `pop()` quietly returns `undefined`; Python stops with IndexError.
:::

## Check yourself

::: check
Lists A and B each hold 100,000 items. Why is this code slow, and how do you fix it?

```python
count = 0
for x in B:
    if x in A:
        count += 1
```

`x in A` scans the list from the start, O(N), and it runs 100,000 times: about 10 billion steps. Build `SA = set(A)` once before the loop and ask the set instead; the whole thing drops to about 100,000 steps.
:::

::: check
append sometimes moves the whole list. Why is it still called O(1)? Explain it in your own words.

Because capacity grows by a fixed ratio, moves get rarer and rarer. Over N appends the total number of moved values is a constant multiple of N, so each append costs constant time on average.
:::

::: check
Redraw it without looking: an array starts with capacity 4 and doubles when full. You append 9 values. How many values get moved in total?

After 4 slots fill up, the fifth append moves 4 values (capacity 8), and the ninth moves 8 (capacity 16). 12 in total.
:::
