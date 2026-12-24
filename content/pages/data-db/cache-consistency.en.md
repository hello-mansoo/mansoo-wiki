---
{
  "title": "Caching and consistency",
  "summary": "Copy values you read often into a fast store in front of the database, and deal with the copy going stale."
}
---
## Why bother?

A product's price is read thousands of times a second but changes a few times a day. Reading it from the database every time keeps the database busy repeating the same work. Copy it into an in-memory key-value store such as Redis and it comes back much faster.

The trouble starts the moment a copy exists. Now "the source changed but the copy still has the old value" is possible. Cache design is really a choice between **how fast** and **how stale is acceptable**.

## Names first

- **Cache**: a copy kept somewhere faster than the original. The original, the source of truth, is the database.
- **Hit / miss**: the value is in the cache (a hit) or it isn't (a miss).
- **Cache-aside (look-aside)**: the app checks the cache first; on a miss it reads the database and puts the value into the cache. Facebook's memcache paper calls this a "demand-filled look-aside cache".
- **Invalidation**: deleting the cached value when the source changes. The paper says it **deletes** rather than updates after a write, because deletes are idempotent: doing them more than once gives the same result.
- **TTL (Time To Live)**: a value's expiry time. In Redis, `EXPIRE` puts a TTL on a key. It's the safety net that keeps staleness under the TTL even if an invalidation is missed.
- **Stale set**: the app putting a value that is no longer current into the cache. It happens when concurrent requests arrive out of order.
- **Lease**: a token handed out on a cache miss. If a delete happens in the meantime the token becomes invalid, so the old value can't be put in (memcache paper §3.2.1).

Picture a sticky note on your desk. Instead of walking to the storeroom to check the price list (the source) every time, you write the price on a note (the cache). When the price changes you throw the note away, but trouble starts if someone walks in with the old price and writes it on a fresh note.

## Step by step

At the start the database says the price is 100 and the cache is empty. First we watch cache-aside work through two reads and a write, then a race where one read crosses paths with a write.

::: sketch
```json
{"caption": "Cache-aside: miss, hit, invalidation, then the race where a late fill leaves a stale value, and the lease fix", "kind": "frames", "width": 760, "height": 400, "frames": [{"title": "Start", "add": [{"id": "app", "type": "box", "x": 20, "y": 46, "w": 200, "h": 250}, {"id": "tapp", "type": "text", "x": 20, "y": 24, "label": "App server", "tone": "mute", "size": 18}, {"id": "tcache", "type": "text", "x": 470, "y": 24, "label": "Cache (Redis)", "tone": "mute", "size": 18}, {"id": "tdb", "type": "text", "x": 470, "y": 178, "label": "DB (source of truth)", "tone": "mute", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "empty", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "foot", "type": "text", "x": 20, "y": 350, "label": "cache-aside · a write updates the DB, deletes the cache", "size": 18}], "note": "The source DB says the price is 100, and the cache is empty. The app reads cache-aside: check the cache first; on a miss, read the DB and put the value in the cache.", "guess": {"ask": "Where does the first read, A, get its value?", "choices": ["cache", "DB"], "answer": ["DB"]}}, {"title": "Read A", "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → miss", "tone": "red", "size": 18}, {"id": "dget", "type": "arrow", "x": 224, "y": 226, "x2": 466, "y2": 226, "label": "SELECT → 100", "tone": "blue", "size": 18}, {"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "SET 100", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 100", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "read A", "tone": "blue", "size": 20}], "note": "Not in the cache (a miss), so A reads 100 from the DB and puts 100 into the cache. Later reads come from the cache."}, {"title": "Read B", "remove": ["cset", "dget"], "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → 100", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 100", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "read B", "tone": "blue", "size": 20}], "note": "This time it's in the cache (a hit). The DB isn't touched; 100 comes straight back. This is how a cache takes load off the DB.", "guess": {"ask": "After write W1 (price 120), what's in the cache?", "choices": ["100", "120", "empty"], "answer": ["empty"]}}, {"title": "Write W1", "remove": ["cget"], "add": [{"id": "dset", "type": "arrow", "x": 224, "y": 272, "x2": 466, "y2": 272, "label": "UPDATE 120", "tone": "blue", "size": 18}, {"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "DEL", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "empty", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 120", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "write W1", "tone": "blue", "size": 20}], "note": "The write sets the DB to 120, then **deletes** the cache entry (invalidation). It deletes rather than overwrites because deleting twice gives the same result."}, {"title": "R1 reads, stalls", "remove": ["cset", "dset"], "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → miss", "tone": "red", "size": 18}, {"id": "dget", "type": "arrow", "x": 224, "y": 226, "x2": 466, "y2": 226, "label": "SELECT → 120", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "empty", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 120", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "R1", "size": 20}, {"id": "hold", "type": "box", "x": 34, "y": 110, "w": 172, "h": 44, "label": "holding 120", "tone": "yellow", "fill": "hachure", "size": 18}], "note": "Read R1 misses and reads 120 from the DB. Then it stalls **before** putting it in the cache (a network delay, a GC pause, and so on)."}, {"title": "Write W2", "remove": ["cget", "dget"], "add": [{"id": "dset", "type": "arrow", "x": 224, "y": 272, "x2": 466, "y2": 272, "label": "UPDATE 150", "tone": "blue", "size": 18}, {"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "DEL", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "empty", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "W2 (R1 waits)", "tone": "blue", "size": 20}], "note": "Meanwhile write W2 sets the DB to 150 and deletes the cache entry. The cache was already empty, so all looks fine.", "guess": {"ask": "When R1 wakes up and fills the cache, what does it hold?", "choices": ["120", "150", "empty"], "answer": ["120"]}}, {"title": "R1 fills late", "remove": ["dset"], "add": [{"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "SET 120", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 120", "tone": "red", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "R1", "tone": "red", "size": 20}, {"id": "hold", "type": "box", "x": 34, "y": 110, "w": 172, "h": 44, "label": "holding 120", "tone": "red", "fill": "hachure", "size": 18}], "note": "R1 finally puts the 120 it read earlier. Now **the DB says 150, the cache says 120**. A fill that arrived after the delete brought the old value back (a stale set)."}, {"title": "Read C", "remove": ["cset", "hold"], "add": [{"id": "cget", "type": "arrow", "x": 224, "y": 72, "x2": 466, "y2": 72, "label": "GET → 120", "tone": "red", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 120", "tone": "red", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "read C", "tone": "red", "size": 20}], "note": "The next read, C, gets 120 from the cache, while the DB says 150. Everyone sees the old value until the TTL runs out or the next write deletes it.", "guess": {"ask": "With a lease, what would read C get?", "choices": ["120", "150"], "answer": ["150"]}}, {"title": "With a lease", "remove": ["cget"], "add": [{"id": "cset", "type": "arrow", "x": 224, "y": 118, "x2": 466, "y2": 118, "label": "SET 120 → refused", "tone": "red", "size": 18}, {"id": "dget", "type": "arrow", "x": 224, "y": 226, "x2": 466, "y2": 226, "label": "SELECT → 150", "tone": "blue", "size": 18}, {"id": "cache", "type": "box", "x": 470, "y": 46, "w": 270, "h": 96, "label": "price = 150", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "db", "type": "box", "x": 470, "y": 200, "w": 270, "h": 96, "label": "price = 150", "size": 22}, {"id": "w0", "type": "text", "x": 36, "y": 86, "label": "R1 → C", "tone": "blue", "size": 20}, {"id": "w1", "type": "text", "x": 36, "y": 126, "label": "R1 fill refused", "size": 18}, {"id": "w2", "type": "text", "x": 36, "y": 166, "label": "C reads DB: 150", "size": 18}], "note": "With a lease, R1 got a token on its miss. W2's delete invalidated that token, so R1's fill is **refused**. Read C then reads 150 from the DB and fills the cache."}]}
```
:::

The box on the left is the app, top right is the cache, bottom right is the database. Arrows are the requests in that step; red marks a stale value or a miss, yellow a value not yet put into the cache.

Here is just the race, in code, with the lease off and on.

```python
def run(use_lease):
    db, cache = {"price": 120}, {}
    lease = {"price": 0}                          # one lease number per key

    def show(step):
        print(" ", step, "→ DB", db["price"], "· cache", cache.get("price", "empty"))

    def delete(key):                              # deleting also invalidates that key's lease
        cache.pop(key, None)
        lease[key] += 1

    def fill(key, value, my_lease):               # put a value we read into the cache
        if use_lease and lease[key] != my_lease:
            return "refused (lease invalid)"
        cache[key] = value
        return "ok"

    print("== lease", "on" if use_lease else "off")
    r1_lease, r1_value = lease["price"], db["price"]   # R1: cache miss, reads the DB, then stalls
    show("R1 reads 120 from the DB")
    db["price"] = 150                                  # W2: change the DB
    delete("price")                                    #     and delete the cache entry
    show("W2 sets the DB to 150, deletes cache")
    show("R1 fills 120 late: " + fill("price", r1_value, r1_lease))
    if "price" in cache:
        show("C: cache hit " + str(cache["price"]))
    else:
        fill("price", db["price"], lease["price"])
        show("C: cache miss, DB gives " + str(db["price"]))

run(False)
run(True)
```

Output

```text
== lease off
  R1 reads 120 from the DB → DB 120 · cache empty
  W2 sets the DB to 150, deletes cache → DB 150 · cache empty
  R1 fills 120 late: ok → DB 150 · cache 120
  C: cache hit 120 → DB 150 · cache 120
== lease on
  R1 reads 120 from the DB → DB 120 · cache empty
  W2 sets the DB to 150, deletes cache → DB 150 · cache empty
  R1 fills 120 late: refused (lease invalid) → DB 150 · cache empty
  C: cache miss, DB gives 150 → DB 150 · cache 150
```

With the lease off, by the third line the database says 150 while the cache says 120. With the lease on, W2's delete invalidates R1's token, the fill is refused, and C reads 150 from the database and fills the cache.

## Where it breaks

- **Delete the cache first and then update the database**, and a read slipping in between can put the old database value back into the cache. The usual order is "database first, then delete from the cache". Even then the race above remains, so you add a TTL or leases.
- **Thundering herd**: the moment a popular key is deleted, a crowd of requests all miss at once and all hit the database. The memcache paper explains that it hands out a lease token only once every 10 seconds per key and makes the other requests wait briefly and check the cache again, cutting the load on the database.
- **Some values can't rely on a TTL.** For values that must never be stale, such as balances and stock counts, don't cache them, or read the database again right before deciding.
- **A cache is not the source.** If the whole cache vanishes (a restart), you must be able to refill it from the database. The paper also says memcache is not the authoritative source of the data.

## Check yourself

::: check
With the lease off, explain in terms of R1 and W2 how the cache ended up holding 120.

R1 read 120 from the database, but before it put that into the cache, W2 set the database to 150 and deleted the cache entry. Then R1 put the 120 it had already read, so the cache after the delete holds the old value.
:::

::: check
Using the paper's reason, explain why a write "deletes" the cached value instead of "updating" it.

Deletes are idempotent: however many arrive, in whatever order, the result is the same, "empty". With updates, if two writes' updates arrive in the wrong order, the old value can end up last.
:::

::: check
Rebuild it without looking: if, after "read C" in the picture, write W3 sets the price to 170, what does the next read get? Assume no lease.

W3 sets the database to 170 and deletes the stale 120 from the cache. The next read misses, reads 170 from the database and fills the cache. The stale value disappears with the next write's invalidation.
:::
