---
{
  "title": "How long is a cached value good for?",
  "summary": "The three ways a copy leaves a cache, expiry, invalidation and eviction, and how to choose the time."
}
---
## Why bother?

A sale begins and the price of a bag goes from 30 to 20 dollars. A customer's screen still says 30. The copy is holding on to the old price.

So should copies be thrown away every second? Would that make the cache pointless? Keep them forever instead, and memory fills up with wrong values. The hard part of caching is not putting things in. It is deciding **when to throw them out**.

## Names first

- **Time to live (TTL)**: how long a copy may be trusted. After that it counts as not there.
- **Invalidation**: deleting a copy on purpose because the original changed.
- **Eviction**: throwing out a copy that is still good, because there is no room.
- **LRU (least recently used)**: evict whatever has gone unused the longest. The most common rule.
- **LFU (least frequently used)**: evict whatever has been used the fewest times.
- **Stale value**: the old value left in the copy after the original has changed.

Think of a fridge. Throwing food out past its date is expiry. Throwing milk out because the shop called to say that it was bad is invalidation. Clearing out a dish nobody eats to make room is eviction.

## Where we start

- The cache has only **two places**, and both are empty.
- A copy is trusted for **60 seconds**, counted from when it was stored. Reading it does not extend the time.
- When there is no room, LRU empties one place.
- In the original, a bag costs 30 dollars, a hat 10 and shoes 50.

## Step by step

You will meet each of the three ways out once.

::: sketch
```json
{"caption": "Three ways a copy leaves a cache with two places: eviction, invalidation, expiry", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "Start", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "before we start", "tone": "blue", "size": 21}, {"id": "tc", "type": "text", "x": 24, "y": 76, "label": "Cache (two places, last used on the right)", "tone": "gray", "size": 17}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "empty", "tone": "gray", "size": 18}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "empty", "tone": "gray", "size": 18}, {"id": "l", "type": "line", "x": 24, "y": 280, "x2": 616, "y2": 280, "tone": "gray"}, {"id": "to", "type": "text", "x": 24, "y": 306, "label": "The original", "tone": "gray", "size": 17}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "bag, 30", "size": 18}, {"id": "o1", "type": "box", "x": 226, "y": 324, "w": 188, "h": 50, "label": "hat, 10", "size": 18}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "shoes, 50", "size": 18}], "note": "The cache has two places, both empty. A copy will be trusted for ==60 seconds==."}, {"title": "Look up the bag", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "0 s · look up: bag", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "bag, 30 dollars", "tone": "red", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "good until 60 s", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "a miss: off to the original", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "bag, 30", "tone": "blue", "size": 18}], "note": "Not there, so off to the original. Stored at 0 s, it is good ==until 60 s==."}, {"title": "Look up the hat", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "10 s · look up: hat", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "bag, 30 dollars", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "good until 60 s", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "hat, 10 dollars", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "good until 70 s", "tone": "red", "size": 17}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "bag, 30", "size": 18}, {"id": "o1", "type": "box", "x": 226, "y": 324, "w": 188, "h": 50, "label": "hat, 10", "tone": "blue", "size": 18}], "note": "No hat either, so it comes from the original. Now both places are taken.", "guess": {"ask": "At 20 s, look up the bag.", "choices": ["hit", "miss"], "answer": ["hit"]}}, {"title": "The bag again", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "20 s · look up: bag", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "hat, 10 dollars", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "good until 70 s", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "bag, 30 dollars", "tone": "blue", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "good until 60 s", "tone": "blue", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "hit! no trip to the original", "tone": "blue", "size": 21}, {"id": "o1", "type": "box", "x": 226, "y": 324, "w": 188, "h": 50, "label": "hat, 10", "size": 18}], "note": "The bag is in the cache: a ==hit==. It was just used, so it moves to the right, but it is still good only until 60 s.", "guess": {"ask": "No room for the shoes. Who goes?", "choices": ["the bag", "the hat"], "answer": ["the hat"]}}, {"title": "Shoes: no room", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "30 s · look up: shoes", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "bag, 30 dollars", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "good until 60 s", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "shoes, 50 dollars", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "good until 90 s", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "a miss: off to the original", "tone": "red", "size": 21}, {"id": "o", "type": "text", "x": 24, "y": 250, "label": "no room: the hat is evicted (LRU)", "tone": "red", "size": 19}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "shoes, 50", "tone": "blue", "size": 18}], "note": "No shoes, and no room. The hat has gone unused the longest, so out it goes. That is ==eviction==, even though the hat was good until 70 s.", "guess": {"ask": "The bag's original price changes. The copy…", "choices": ["changes by itself", "must be deleted"], "answer": ["must be deleted"]}}, {"title": "The bag's price changes", "remove": ["e1", "o"], "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "40 s · the price of the bag changes", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "shoes, 50 dollars", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "good until 90 s", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "empty", "tone": "gray", "size": 18}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "original changed, copy deleted", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "bag, 20", "tone": "red", "size": 18}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "shoes, 50", "size": 18}], "note": "The bag goes on sale and the original becomes 20 dollars. Whoever changed it deletes the copy at once. That is ==invalidation==."}, {"title": "Look up the bag again", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "45 s · look up: bag", "tone": "blue", "size": 21}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "bag, 20 dollars", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "good until 105 s", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "a miss: off to the original", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "bag, 20", "tone": "blue", "size": 18}], "note": "There is no copy, so the new price of **20 dollars** comes from the original. Without the deletion, customers would have seen 30 until 60 s.", "guess": {"ask": "Shoes are good until 90 s. It is 95 s.", "choices": ["hit", "expired"], "answer": ["expired"]}}, {"title": "The shoes expire", "add": [{"id": "h", "type": "text", "x": 24, "y": 30, "label": "95 s · look up: shoes", "tone": "blue", "size": 21}, {"id": "s0", "type": "box", "x": 24, "y": 94, "w": 288, "h": 58, "label": "bag, 20 dollars", "size": 21}, {"id": "e0", "type": "text", "x": 24, "y": 174, "label": "good until 105 s", "tone": "gray", "size": 17}, {"id": "s1", "type": "box", "x": 328, "y": 94, "w": 288, "h": 58, "label": "shoes, 50 dollars", "tone": "red", "size": 21}, {"id": "e1", "type": "text", "x": 328, "y": 174, "label": "good until 155 s", "tone": "red", "size": 17}, {"id": "m", "type": "text", "x": 24, "y": 216, "label": "past 90 s: expired, fetch again", "tone": "red", "size": 21}, {"id": "o0", "type": "box", "x": 24, "y": 324, "w": 188, "h": 50, "label": "bag, 20", "size": 18}, {"id": "o2", "type": "box", "x": 428, "y": 324, "w": 188, "h": 50, "label": "shoes, 50", "tone": "blue", "size": 18}], "note": "The copy of the shoes is there, but it was good only until 90 s and it is now 95 s: ==expired==. Even if the price is the same it is fetched again, good until 155 s."}]}
```
:::

The copy on the left has gone unused longer; the one on the right was used last. Under each it says how long it is trusted.

```python
from collections import OrderedDict

TTL, ROOM = 60, 2
origin = {"bag": 30, "hat": 10, "shoes": 50}         # dollars
cache = OrderedDict()                                # the front is the least recently used

def read(t, name):
    if name in cache and t < cache[name][1]:
        cache.move_to_end(name)                      # just used, so to the back
        return f"hit, {cache[name][0]} dollars ({cache[name][1] - t} s left)"
    why = "expired" if name in cache else "miss"
    cache.pop(name, None)
    out = ""
    if len(cache) == ROOM:
        out = f", no room so {cache.popitem(last=False)[0]} is evicted"
    cache[name] = (origin[name], t + TTL)
    return f"{why} -> {origin[name]} dollars from the original{out}, good until {t + TTL} s"

def change(t, name, price):
    origin[name] = price
    cache.pop(name, None)                            # change the original, then delete the copy
    return f"original now {price} dollars, copy deleted"

for t, name, price in [(0, "bag", 0), (10, "hat", 0), (20, "bag", 0), (30, "shoes", 0),
                       (40, "bag", 20), (45, "bag", 0), (95, "shoes", 0)]:
    print(f"{t} s, {name}:", change(t, name, price) if price else read(t, name))
```

Output

```text
0 s, bag: miss -> 30 dollars from the original, good until 60 s
10 s, hat: miss -> 10 dollars from the original, good until 70 s
20 s, bag: hit, 30 dollars (40 s left)
30 s, shoes: miss -> 50 dollars from the original, no room so hat is evicted, good until 90 s
40 s, bag: original now 20 dollars, copy deleted
45 s, bag: miss -> 20 dollars from the original, good until 105 s
95 s, shoes: expired -> 50 dollars from the original, good until 155 s
```

What if the copy had not been deleted at 40 seconds? The customer at 45 seconds would have seen 30 dollars, and the right price would have shown only from 60 seconds on. So the TTL is also **the longest a stale value can survive when somebody forgets to delete it**.

### How do you choose the time?

Change the question and it gets easier. Not "how many seconds?" but **"how old may this value be?"**

| What | Start from | Why |
|---|---|---|
| Image and code files with a version in the name | 1 year | New content gets a new address, so it cannot go stale |
| Product details, articles | Minutes to hours, plus deleting on change | It changes now and then, and we know when |
| Rankings, comment counts | A few seconds | Always changing, but nobody notices a few seconds |
| Failures such as "no such product" | Shorter than successes, set apart | It may exist soon, but blocking repeats for a moment spares the original |
| Balance or stock right before a payment | Do not cache | Deciding on a stale value gets the money wrong |

These are places to start, not answers. Adjust them by watching the hit ratio and the complaints about old values. And a short TTL is stronger than it looks.

```python
import math

def hit_ratio(per_second, ttl):
    reads = max(1, math.ceil(per_second * ttl))      # reads until it expires; only the first goes to the original
    return 1 - 1 / reads

for ttl in (1, 10, 60, 600):
    print(f"read 100 times a second, TTL {ttl} s: hit ratio {hit_ratio(100, ttl):.3%}")
print(f"read once an hour, TTL 60 s: hit ratio {hit_ratio(1 / 3600, 60):.0%}")
```

Output

```text
read 100 times a second, TTL 1 s: hit ratio 99.000%
read 100 times a second, TTL 10 s: hit ratio 99.900%
read 100 times a second, TTL 60 s: hit ratio 99.983%
read 100 times a second, TTL 600 s: hit ratio 99.998%
read once an hour, TTL 60 s: hit ratio 0%
```

For a popular value, caching for **just one second** cuts the requests to the original to a hundredth. For a value hardly anyone asks for, even 60 seconds gains nothing.

## Why it works

1. A cache cannot tell by itself that the original has changed. So it needs a promise: trust this only for so long.
2. If we are the ones making the change, we can say so at once. That makes invalidation more exact. But miss a single path and a stale value stays, so keep a TTL as a **safety net**.
3. What was just used is often used again soon. So when there is no room, evicting what has gone unused the longest costs the least.

## Where it breaks

- **Everything expires together.** Store ten thousand copies at once with the same hour, and an hour later they all vanish together and the original is flooded. Add a little random time to each (for example, 1 hour plus 0 to 2 minutes).
- **One popular value expires.** At that moment a hundred people head for the original. Send one and let the others wait (request coalescing). In Nginx the `proxy_cache_lock` setting does this.
- **The original is unwell.** You can keep two times. After the short one, try to refresh; if that fails, keep using the old copy until the long one. HTTP has a directive in the same spirit, `stale-while-revalidate`, which serves the old copy first and refreshes behind the scenes.
- **Python's `lru_cache` has no expiry.** It only limits how many it keeps (128 by default). Give it a value that changes and it returns the old one until that is pushed out or the program ends.
- **Check what Redis is set to do.** What happens at the memory limit is a setting. With `noeviction` it refuses new writes instead of evicting. And its LRU is an estimate: it samples a few keys and picks the oldest among them.

## Compared with

| | Expiry (TTL) | Invalidation | Eviction |
|---|---|---|---|
| When | The time is up | The original changed | There is no room |
| What it prevents | Being stale forever | Showing a stale value | Memory overflowing |
| When it goes wrong | Too long is stale, too short is wasted work | Miss one path and it is stale | Evict what you need next and it gets slow |

::: fold
**If you know JavaScript**

A `Map` remembers the order of insertion. Delete an entry when you read it and set it again, and it moves to the back, so the front is the least recently used. That is an LRU in a few lines.

```js
const ROOM = 2;
const cache = new Map();
function read(name, load) {
  const value = cache.has(name) ? cache.get(name) : load(name);
  cache.delete(name);                       // take it out
  cache.set(name, value);                   // and put it back at the end
  if (cache.size > ROOM) cache.delete(cache.keys().next().value);
  return value;
}
for (const name of ["bag", "hat", "bag", "shoes"]) read(name, (n) => "price of " + n);
console.log([...cache.keys()].join(", "));
```

Output

```text
bag, shoes
```
:::

## Check yourself

::: check
At 30 seconds the hat was evicted, not the bag, although the hat came in later. Why?

The bag was read again at 20 seconds, so it had been used more recently. LRU looks at the last use, not at the time of arrival.
:::

::: check
A screen shows exchange rates. The original changes every minute and the value is read 200 times a second. With a TTL of 5 seconds, about how often is the original asked per minute?

About 60 ÷ 5 = 12 times. Without a cache it would be 200 × 60 = 12,000. The rate on the screen is at most 5 seconds older.
:::

::: check
You carefully delete the copy on every change. Do you still need a TTL?

Better to have one. Some day there will be a path that forgets: a new admin page, or data fixed by hand. With a TTL that mistake heals by itself.
:::

::: check
Without looking: what changes in the story above if there are three places? Follow it by hand, then change `ROOM` in the code to check.

The hat is not evicted at 30 seconds. It expires at 70 instead. The other lines stay the same. More room means fewer evictions, not fewer expiries.
:::
