---
{
  "title": "Caching: where to keep the copy",
  "summary": "How to choose where the copy of an expensive result lives: server memory, a shared cache or disk."
}
---
## Why bother?

A hundred people a second open the page of a popular product. Its details change once a day at most, yet the database works out the same answer to the same question a hundred times. That is slow and costly, and when a crowd arrives it falls over.

Make the answer once, keep **a copy close by**, and nearly all of that work disappears. That is caching. But as soon as you try, you get stuck. Server memory? Redis? Disk? Each place differs in speed, in who can share it, and in whether it survives a restart.

## Names first

- **Cache**: a copy kept closer than the original. The original holds the truth; the copy must be safe to lose at any time.
- **Hit and miss**: a hit when the value is in the cache, a miss when it is not. The share of hits is the **hit ratio**.
- **In-memory cache**: a copy that a server program keeps in its own memory. Also called a local cache.
- **Shared cache**: a cache that many servers use over the network. Redis and Memcached are the usual ones.
- **Disk cache**: a copy stored as a file.
- **Cold start**: the time when the cache is empty and every request goes to the original.

In a kitchen it would be the spice in your hand (in-memory), the fridge the family shares (shared cache), the storeroom (disk) and the market (the original). The closer, the faster, and the less it holds.

## Where we start

Two servers run the same shop, and a request may land on either. Every cache is empty. For this example, let a look take this long:

| Where you look | One look takes |
|---|---|
| The server's own memory | 1 ms |
| The shared cache, across the network | 5 ms |
| Working it out in the database | 100 ms |

## Step by step

There is one rule. **Look in the closest place first; if it is not there, go down a level; on the way back, leave a copy on every level you passed.**

::: sketch
```json
{"caption": "Two servers and a shared cache, while one product is looked up four times (made-up times)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "Start", "add": [{"id": "tA", "type": "text", "x": 24, "y": 66, "label": "server A's memory · 1 ms", "tone": "gray", "size": 17}, {"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "empty", "tone": "gray", "size": 18}, {"id": "tB", "type": "text", "x": 336, "y": 66, "label": "server B's memory · 1 ms", "tone": "gray", "size": 17}, {"id": "mB", "type": "box", "x": 336, "y": 84, "w": 280, "h": 46, "label": "empty", "tone": "gray", "size": 18}, {"id": "tS", "type": "text", "x": 24, "y": 178, "label": "shared cache · 5 ms", "tone": "gray", "size": 17}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "empty", "tone": "gray", "size": 18}, {"id": "tD", "type": "text", "x": 24, "y": 290, "label": "database · 100 ms", "tone": "gray", "size": 17}, {"id": "mD", "type": "box", "x": 24, "y": 308, "w": 592, "h": 46, "label": "sneakers, the original", "size": 18}], "note": "Every cache is empty. The real value is only in the database."}, {"title": "First request, server A", "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "copy of sneakers", "tone": "red", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "copy of sneakers", "tone": "red", "size": 18}, {"id": "mD", "type": "box", "x": 24, "y": 308, "w": 592, "h": 46, "label": "sneakers, the original", "tone": "blue", "size": 18}, {"id": "r0", "type": "arrow", "x": 270, "y": 22, "x2": 270, "y2": 80, "tone": "red"}, {"id": "rt", "type": "text", "x": 152, "y": 28, "label": "a request", "tone": "gray", "size": 17}, {"id": "r1", "type": "arrow", "x": 270, "y": 134, "x2": 270, "y2": 192, "tone": "red"}, {"id": "r2", "type": "arrow", "x": 270, "y": 246, "x2": 270, "y2": 304, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1 + 5 + 100 = 106 ms", "tone": "red", "size": 23}], "note": "It is neither in A's memory nor in the shared cache, so the request goes down to the database. 1 + 5 + 100 = **106 ms**, and on the way back it left ==copies in two places==.", "guess": {"ask": "Ask server A again. How long?", "choices": ["1 ms", "6 ms", "106 ms"], "answer": ["1 ms"]}}, {"title": "Second, server A", "remove": ["r1", "r2"], "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "copy of sneakers", "tone": "blue", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "copy of sneakers", "size": 18}, {"id": "mD", "type": "box", "x": 24, "y": 308, "w": 592, "h": 46, "label": "sneakers, the original", "size": 18}, {"id": "r0", "type": "arrow", "x": 270, "y": 22, "x2": 270, "y2": 80, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1 ms", "tone": "blue", "size": 23}], "note": "This time it is right there in server A's memory. ==1 ms== and done.", "guess": {"ask": "Now it is server B. How long?", "choices": ["1 ms", "6 ms", "106 ms"], "answer": ["6 ms"]}}, {"title": "Third, server B", "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "copy of sneakers", "size": 18}, {"id": "mB", "type": "box", "x": 336, "y": 84, "w": 280, "h": 46, "label": "copy of sneakers", "tone": "red", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "copy of sneakers", "tone": "blue", "size": 18}, {"id": "r0", "type": "arrow", "x": 582, "y": 22, "x2": 582, "y2": 80, "tone": "red"}, {"id": "rt", "type": "text", "x": 464, "y": 28, "label": "a request", "tone": "gray", "size": 17}, {"id": "r1", "type": "arrow", "x": 582, "y": 134, "x2": 582, "y2": 192, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1 + 5 = 6 ms", "tone": "blue", "size": 23}], "note": "Server B's memory is empty, but A left a copy in the shared cache. 1 + 5 = **6 ms**, and ==the database is not touched==.", "guess": {"ask": "Restart server A. Which copy is lost?", "choices": ["A's memory", "the shared cache", "both"], "answer": ["A's memory"]}}, {"title": "Server A restarts", "remove": ["r0", "rt", "r1"], "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "empty", "tone": "red", "size": 18}, {"id": "mB", "type": "box", "x": 336, "y": 84, "w": 280, "h": 46, "label": "copy of sneakers", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "copy of sneakers", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "server A was restarted", "tone": "red", "size": 21}], "note": "Server A is restarted for a new version. The copy in its own memory ==is gone==, but the shared cache still has one.", "guess": {"ask": "Ask the restarted server A.", "choices": ["1 ms", "6 ms", "106 ms"], "answer": ["6 ms"]}}, {"title": "Fourth, server A", "add": [{"id": "mA", "type": "box", "x": 24, "y": 84, "w": 280, "h": 46, "label": "copy of sneakers", "tone": "red", "size": 18}, {"id": "mS", "type": "box", "x": 24, "y": 196, "w": 592, "h": 46, "label": "copy of sneakers", "tone": "blue", "size": 18}, {"id": "r0", "type": "arrow", "x": 270, "y": 22, "x2": 270, "y2": 80, "tone": "red"}, {"id": "rt", "type": "text", "x": 152, "y": 28, "label": "a request", "tone": "gray", "size": 17}, {"id": "r1", "type": "arrow", "x": 270, "y": 134, "x2": 270, "y2": 192, "tone": "blue"}, {"id": "sum", "type": "text", "x": 24, "y": 390, "label": "1 + 5 = 6 ms", "tone": "blue", "size": 23}], "note": "The shared cache catches it: **6 ms**. Four requests took 119 ms and the database worked ==once==. Without caches it would be 400 ms and four times."}]}
```
:::

A red path went further down because nothing was there. A blue path found it and stopped. The last line is the time this request took.

```python
COST = {"memory": 1, "shared": 5, "db": 100}         # ms, made up for the example
memory = {"A": {}, "B": {}}                          # one per server
shared = {}                                          # used by all servers
db = {"item7": "sneakers, 59,000 won"}
db_visits = 0

def get(server, key):
    global db_visits
    ms = COST["memory"]
    if key in memory[server]:
        return ms, "found in own memory"
    ms += COST["shared"]
    if key in shared:
        memory[server][key] = shared[key]            # leave a copy on the way back
        return ms, "found in the shared cache"
    ms += COST["db"]
    db_visits += 1
    shared[key] = memory[server][key] = db[key]
    return ms, "worked out in the database"

total = 0
for step in ["A", "A", "B", "A restarts", "A"]:
    if step == "A restarts":
        memory["A"].clear()
        print("server A restarts: its memory is empty")
        continue
    ms, where = get(step, "item7")
    total += ms
    print(f"server {step}: {where}, {ms} ms")
print(f"{total} ms in all, {db_visits} database visit (without caches: 400 ms and 4 visits)")

for hit in (0.5, 0.9, 0.99):
    print(f"shared cache hit ratio {hit:.0%} -> {hit * 5 + (1 - hit) * 105:.0f} ms on average")
```

Output

```text
server A: worked out in the database, 106 ms
server A: found in own memory, 1 ms
server B: found in the shared cache, 6 ms
server A restarts: its memory is empty
server A: found in the shared cache, 6 ms
119 ms in all, 1 database visit (without caches: 400 ms and 4 visits)
shared cache hit ratio 50% -> 55 ms on average
shared cache hit ratio 90% -> 15 ms on average
shared cache hit ratio 99% -> 6 ms on average
```

### Choosing a place

| Where | Who shares it | After a restart | Good for | Weak spot |
|---|---|---|---|---|
| Browser, CDN | One person, or a whole region | Mostly still there | Images, fonts, pages that are the same for everyone | Copies already handed out are hard to take back |
| Server memory | That one program | Gone | Small values read very often: settings, category lists | Servers can disagree |
| Shared cache (Redis and others) | All servers | Survives a server restart | Database results, popular products | One more machine to look after |
| Disk | That computer | Still there | Large things that are costly to remake: resized images, PDFs, build results | Slower than memory |

**In memory or on disk?** For fetching single values often in a web service, start with memory: the server's own, or Redis. If the thing is large or takes long to remake, disk is better. You can mix them. Nginx keeps response bodies as files on disk and the list of keys it searches in memory.

### If this is your first time, go in this order

1. **Measure.** Which request is slow, and how often is the same answer being made?
2. If a file is the same for everyone, leave it to the browser and a CDN. The request never reaches your server.
3. If you have one server, or a small value on which servers may briefly disagree, use server memory. It takes a few lines of code.
4. If you have several servers and the original is struggling, add a shared cache.
5. Put an expiry time on every copy.

## Why it works

1. The original is expensive because of distance and computation. A copy nearby skips both.
2. Close places are small. Server memory is shared with the program itself, so only what is asked for often goes there.
3. Each server's memory is its own. With 10 servers, the original is asked for the same value 10 times. With a shared cache, once is enough.
4. The hit ratio decides the average. In the output above, 90% and 99% look alike, but the requests that reach the original drop from 10% to 1%, **a tenth**. That is what people mean when they say a cache protects the original.

## Where it breaks

- **A service that cannot live without its cache.** If you shrink the original because the cache carries the load, then on the day the cache goes down everything arrives at once and the original falls too. Amazon says it also tests with caching switched off.
- **Private data shown to the wrong person.** If the key is just `my-profile`, the next visitor sees the last one's profile. Put the user's number in the key when the value differs per person, and avoid keeping it in shared places.
- **Requests that hardly repeat.** If everybody searches for something different, the hit ratio is near zero. You spend memory and gain nothing.
- **Servers that disagree.** If server A holds the new value and B the old one, the screen flips back and forth on every reload. Where that would show, move the value to a shared cache or let it expire sooner.
- **Redis can lose things too.** Redis is a store in memory. Saving to disk (RDB, AOF) is a separate setting, and people sometimes turn it off when Redis is only a cache. It must not be the only home of a value you cannot lose.

## Compared with

:::: compare
::: col
**The app does the work (cache-aside)**

- The app looks in the cache, reads the original on a miss, and stores the result
- The most common way
- If the cache is down, the app can go to the original
:::
::: col
**The cache does the work (read-through)**

- The app asks only the cache, and the cache goes to the original
- CDNs and Nginx look like this
- The app stays simple, but if the cache is down the way is blocked
:::
::::

"Disk is always slow" is not quite true either. Linux keeps files it has read in memory, in the **page cache**, so reading a file again soon afterwards does not touch the disk.

## Check yourself

::: check
You cache only in server memory and grow from 2 servers to 20. What happens to the requests that reach the original?

They grow. Each server has its own memory, so all 20 ask the original once each for the same value. A shared cache brings it back to one.
:::

::: check
Shrinking a photo that a user uploaded takes 2 seconds. Where should the small photo live?

It is large and costly to remake, so keep it on disk (or in file storage) and let a CDN hand it out. In memory it would soon fill everything.
:::

::: check
The hit ratio drops from 95% to 90%. No big deal?

Requests to the original went from 5% to 10%: they **doubled**. If the original was close to its limit, that is serious. Read a hit ratio from the side of the misses.
:::

::: check
Without looking: write the `get` function again on paper. On how many lines does it leave a copy?

Two. When the shared cache has it, a copy goes into own memory. When the database made it, copies go into the shared cache and own memory.
:::
