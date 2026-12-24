---
{
  "title": "Caches and CDNs",
  "summary": "An HTTP cache reuses a response for a set time and afterwards only asks whether it changed; a CDN is the shared version."
}
---
## Why bother?

Should the same logo image be fetched again from a server on the other side of the world every time you open a page? But if you keep the first copy forever, how would you ever notice when the server changes the logo?

Fetching every time wastes time and bandwidth, and the server repeats the same work over and over. Keeping copies forever means missing changes. An HTTP cache settles this with one rule: **"reuse it without asking for a while; after that, just ask whether it changed"**. A CDN applies the same rule to a cache many users share.

## Names first

- **Cache**: storage that keeps responses and reuses them for the same request (RFC 9111 §1). One used by a single user is a **private cache** (the browser cache); one shared by many users is a **shared cache**.
- **CDN (Content Delivery Network)**: a network of shared cache servers in many regions that answers from somewhere close to the user. The server in each region is called an **edge**.
- **Freshness**: a stored response whose age is still below its lifetime. RFC 9111 §4.2 writes it as `response_is_fresh = (freshness_lifetime > current_age)`.
- **`Cache-Control: max-age=N`**: a response directive saying "once older than N seconds, treat it as stale" (§5.2.2.1).
- **Validation**: asking the origin server whether a stale copy is still right (§4.3).
- **ETag (entity tag)**: a version marker for a response's content (RFC 9110 §8.8.3). The cache sends it in an `If-None-Match` header when asking.
- **304 Not Modified**: a bodyless answer meaning "keep using what you have" (RFC 9110 §15.4.5).
- **Hit and miss**: a hit is when the cache has a usable copy; a miss is when it doesn't and has to go to the origin.

Think of a cache as **a fridge**. Within the use-by time (max-age) you just take it out and eat; after that you phone the shop, "is this still the same?" (validation), and if so you keep eating it (304). A CDN is **a shared fridge** in every neighborhood.

## Step by step

The origin server holds content v1 with ETag `"v1"`, and its responses carry `Cache-Control: max-age=60`. The CDN edge starts empty. Users A and B in the same neighborhood take turns asking for the same file.

::: sketch
```json
{"caption": "Two users sharing one CDN edge (a shared cache) for 140 s: MISS → HIT → 304 → HIT → stale v1 → 200 v2", "kind": "frames", "width": 880, "height": 470, "frames": [{"title": "start", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "user A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "user B", "size": 19}, {"id": "edge", "type": "box", "x": 300, "y": 36, "w": 280, "h": 114, "tone": "mute"}, {"id": "orig", "type": "box", "x": 700, "y": 36, "w": 160, "h": 114, "tone": "mute"}, {"id": "eh", "type": "text", "x": 314, "y": 56, "label": "CDN edge (shared cache)", "size": 19}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "no copy", "tone": "mute", "size": 19}, {"id": "oh", "type": "text", "x": 714, "y": 56, "label": "origin server", "size": 19}, {"id": "o1", "type": "text", "x": 714, "y": 92, "label": "content v1", "size": 19}, {"id": "o2", "type": "text", "x": 714, "y": 126, "label": "ETag \"v1\"", "size": 19}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "Nobody has asked yet", "tone": "mute", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "trips to the origin 0 / requests 0", "tone": "mute", "size": 18}, {"id": "ah", "type": "text", "x": 20, "y": 262, "label": "time (s) · blue bar = 60 s of reuse without asking", "tone": "mute", "size": 18}, {"id": "axis", "type": "line", "x": 60, "y": 376, "x2": 830, "y2": 376, "tone": "mute"}, {"id": "tk0", "type": "text", "x": 55, "y": 404, "label": "0", "tone": "mute", "size": 18}, {"id": "tk30", "type": "text", "x": 204, "y": 404, "label": "30", "tone": "mute", "size": 18}, {"id": "tk60", "type": "text", "x": 358, "y": 404, "label": "60", "tone": "mute", "size": 18}, {"id": "tk90", "type": "text", "x": 512, "y": 404, "label": "90", "tone": "mute", "size": 18}, {"id": "tk120", "type": "text", "x": 661, "y": 404, "label": "120", "tone": "mute", "size": 18}, {"id": "tk150", "type": "text", "x": 815, "y": 404, "label": "150", "tone": "mute", "size": 18}], "note": "The CDN edge is empty, and the origin server has v1. The origin adds `max-age=60` to its responses: 'reuse this for **60 seconds** without asking'.", "guess": {"ask": "What happens to A's first request?", "choices": ["HIT", "MISS"], "answer": ["MISS"]}}, {"title": "t=0 A: MISS", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "user A", "size": 19, "tone": "red"}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "copy v1 · ETag \"v1\"", "tone": "red", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "age 0 s · max-age 60 s", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 60, "x2": 296, "y2": 93, "tone": "red"}, {"id": "up", "type": "arrow", "x": 584, "y": 70, "x2": 696, "y2": 70, "tone": "red"}, {"id": "down", "type": "arrow", "x": 696, "y": 118, "x2": 584, "y2": 118, "label": "200 v1", "tone": "red", "size": 18}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=0 · user A: no copy (MISS) → origin 200 → stored", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "trips to the origin 1 / requests 1", "tone": "mute", "size": 18}, {"id": "w0", "type": "box", "x": 60, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "solid"}, {"id": "m0", "type": "circle", "x": 60, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml0", "type": "text", "x": 40, "y": 346, "label": "MISS", "tone": "red", "size": 18}], "note": "A's first request finds no copy at the edge: **MISS**. The edge gets 200 and v1 from the origin, stores it and hands it to A. From now on it's ==fresh for 60 seconds==.", "guess": {"ask": "B asks for the same file at t=30. Result?", "choices": ["HIT", "MISS"], "answer": ["HIT"]}}, {"title": "t=30 B: HIT", "remove": ["up", "down"], "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "user A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "user B", "size": 19, "tone": "red"}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "copy v1 · ETag \"v1\"", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "age 30 s · max-age 60 s", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 126, "x2": 296, "y2": 93, "tone": "red"}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=30 · user B: age 30 < 60 → HIT, origin not asked → v1", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "trips to the origin 1 / requests 2", "tone": "mute", "size": 18}, {"id": "w0", "type": "box", "x": 60, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "m0", "type": "circle", "x": 60, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml0", "type": "text", "x": 40, "y": 346, "label": "MISS", "size": 18}, {"id": "m1", "type": "circle", "x": 214, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml1", "type": "text", "x": 199, "y": 346, "label": "HIT", "tone": "red", "size": 18}], "note": "B asks for the same file. The copy is 30 s old, under 60, so it's a **HIT** and the origin isn't asked. B gets the copy A fetched. That's the power of a ==shared cache==.", "guess": {"ask": "t=70, the copy is 70 s old. What does the edge do?", "choices": ["just serve it", "check with the origin"], "answer": ["check with the origin"]}}, {"title": "t=70 A: 304", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "user A", "size": 19, "tone": "red"}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "user B", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "age 0 s · max-age 60 s", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 60, "x2": 296, "y2": 93, "tone": "red"}, {"id": "up", "type": "arrow", "x": 584, "y": 70, "x2": 696, "y2": 70, "tone": "red"}, {"id": "down", "type": "arrow", "x": 696, "y": 118, "x2": 584, "y2": 118, "label": "304", "tone": "red", "size": 18}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=70 · user A: age 70 ≥ 60 → If-None-Match \"v1\" → 304", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "trips to the origin 2 / requests 3", "tone": "mute", "size": 18}, {"id": "w1", "type": "box", "x": 419, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "solid"}, {"id": "m1", "type": "circle", "x": 214, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml1", "type": "text", "x": 199, "y": 346, "label": "HIT", "size": 18}, {"id": "m2", "type": "circle", "x": 419, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml2", "type": "text", "x": 404, "y": 346, "label": "304", "tone": "red", "size": 18}], "note": "At t=70 the copy is 70 s old, so it's stale. The edge asks the origin 'still v1?' with the ETag. It is, so a bodyless **304** comes back and the copy is ==fresh again==."}, {"title": "t=100 B: HIT", "remove": ["up", "down"], "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "user A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "user B", "size": 19, "tone": "red"}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "age 30 s · max-age 60 s", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 126, "x2": 296, "y2": 93, "tone": "red"}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=100 · user B: age 30 < 60 → HIT, origin not asked → v1", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "trips to the origin 2 / requests 4", "tone": "mute", "size": 18}, {"id": "w1", "type": "box", "x": 419, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "m2", "type": "circle", "x": 419, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml2", "type": "text", "x": 404, "y": 346, "label": "304", "size": 18}, {"id": "m3", "type": "circle", "x": 573, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml3", "type": "text", "x": 558, "y": 346, "label": "HIT", "tone": "red", "size": 18}], "note": "At t=100, the 304 reset the clock to t=70, so the age is 30 s. **HIT**."}, {"title": "t=120 origin changes", "remove": ["req"], "add": [{"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "user B", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "age 50 s · max-age 60 s", "size": 19}, {"id": "o1", "type": "text", "x": 714, "y": 92, "label": "content v2", "tone": "red", "size": 19}, {"id": "o2", "type": "text", "x": 714, "y": 126, "label": "ETag \"v2\"", "tone": "red", "size": 19}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=120 · origin now has v2 (the edge doesn't know)", "tone": "red", "size": 19}, {"id": "m3", "type": "circle", "x": 573, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml3", "type": "text", "x": 558, "y": 346, "label": "HIT", "size": 18}, {"id": "chg", "type": "line", "x": 676, "y": 282, "x2": 676, "y2": 384, "tone": "red"}, {"id": "chgl", "type": "text", "x": 646, "y": 438, "label": "origin v2", "tone": "red", "size": 18}], "note": "At t=120 the origin's content changes to **v2**. But the edge is in its no-asking window, so it doesn't know.", "guess": {"ask": "What does A get at t=125?", "choices": ["v1", "v2"], "answer": ["v1"]}}, {"title": "t=125 A: stale v1", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "user A", "size": 19, "tone": "red"}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "age 55 s · max-age 60 s", "tone": "red", "size": 19}, {"id": "o1", "type": "text", "x": 714, "y": 92, "label": "content v2", "size": 19}, {"id": "o2", "type": "text", "x": 714, "y": 126, "label": "ETag \"v2\"", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 60, "x2": 296, "y2": 93, "tone": "red"}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=125 · user A: age 55 < 60 → HIT, origin not asked → v1", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "trips to the origin 2 / requests 5", "tone": "mute", "size": 18}, {"id": "m5", "type": "circle", "x": 702, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml5", "type": "text", "x": 687, "y": 346, "label": "HIT", "tone": "red", "size": 18}], "note": "At t=125, A gets ==the old v1==. It's 55 s old, under 60, so by the rules it's fresh. max-age is a promise that 'this much staleness is fine'.", "guess": {"ask": "What does B get at t=140?", "choices": ["HIT v1", "304 v1", "200 v2"], "answer": ["200 v2"]}}, {"title": "t=140 B: 200 v2", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "user A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "user B", "size": 19, "tone": "red"}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "copy v2 · ETag \"v2\"", "tone": "red", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "age 0 s · max-age 60 s", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 126, "x2": 296, "y2": 93, "tone": "red"}, {"id": "up", "type": "arrow", "x": 584, "y": 70, "x2": 696, "y2": 70, "tone": "red"}, {"id": "down", "type": "arrow", "x": 696, "y": 118, "x2": 584, "y2": 118, "label": "200 v2", "tone": "red", "size": 18}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=140 · user B: age 70 ≥ 60 → If-None-Match \"v1\" → 200 v2", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "trips to the origin 3 / requests 6", "tone": "mute", "size": 18}, {"id": "w2", "type": "box", "x": 779, "y": 290, "w": 51, "h": 28, "tone": "blue", "fill": "solid"}, {"id": "m5", "type": "circle", "x": 702, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml5", "type": "text", "x": 687, "y": 346, "label": "HIT", "size": 18}, {"id": "m6", "type": "circle", "x": 779, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml6", "type": "text", "x": 764, "y": 346, "label": "200", "tone": "red", "size": 18}], "note": "At t=140 the copy is 70 s old, so the edge asks again. This time the ETag differs, so **200** comes with the new body, v2. Six requests, only **3** trips to the origin."}]}
```
:::

At the top are the users, the CDN edge and the origin server. On the time axis below, the blue bars are "60 seconds of reuse without asking", and the words above the axis are what happened at each moment. Age is simplified to "now − time stored (or last validated)". The real formula in RFC 9111 §4.2.3 also uses the `Age` and `Date` headers.

```python
MAX_AGE = 60                                  # response header Cache-Control: max-age=60
origin = {"body": "v1", "etag": '"v1"'}       # the origin server's current content and ETag
edge = None                                   # the CDN edge's copy: body, ETag, time stored
trips = 0                                     # trips all the way to the origin

def get(user, now):
    global edge, trips
    if edge and MAX_AGE > now - edge["saved"]:          # fresh: max-age > age
        return f"{user}: age {now - edge['saved']} → HIT, origin not asked → {edge['body']}"
    trips += 1
    if edge:                                            # stale: check with the origin using the ETag
        note = f"{user}: stale → If-None-Match: {edge['etag']}"
        if edge["etag"] == origin["etag"]:
            edge["saved"] = now                         # 304: no body, 'keep using it'
            return f"{note} → 304, copy reused → {edge['body']}"
    else:
        note = f"{user}: no copy (MISS)"
    edge = {"body": origin["body"], "etag": origin["etag"], "saved": now}
    return f"{note} → 200, new body stored → {edge['body']}"

for now, who in [(0, "A"), (30, "B"), (70, "A"), (100, "B"), (120, None), (125, "A"), (140, "B")]:
    if who is None:
        origin.update(body="v2", etag='"v2"')
        print(f"t={now}: (origin content changed to v2)")
    else:
        print(f"t={now}: {get(who, now)}")
print("trips to the origin:", trips, "/ 6 requests")
```

Output

```text
t=0: A: no copy (MISS) → 200, new body stored → v1
t=30: B: age 30 → HIT, origin not asked → v1
t=70: A: stale → If-None-Match: "v1" → 304, copy reused → v1
t=100: B: age 30 → HIT, origin not asked → v1
t=120: (origin content changed to v2)
t=125: A: age 55 → HIT, origin not asked → v1
t=140: B: stale → If-None-Match: "v1" → 200, new body stored → v2
trips to the origin: 3 / 6 requests
```

At t=30, B got the copy A had fetched without the origin being asked at all. That's the power of a shared cache. The 304 at t=70 reset the copy's age to 0 (RFC 9111 §4.3.4), so at t=100 its age is 30. And **at t=125 it still serves v1, though the origin already has v2**, because nobody asks while the copy is fresh.

## Why it works

1. Reusing without asking removes the round trip entirely, so it's fastest. The price is not knowing what changed meanwhile. `max-age` is the origin's promise that "this much staleness is fine".
2. Often the content is unchanged even after the time is up. So instead of the whole body, a 304 compares just the ETag and saves the transfer.
3. A shared cache gives the same copy to many people, so responses meant for one person must not get mixed in. That's why the `private` directive (§5.2.2.7) keeps a response out of shared caches, and `s-maxage` (§5.2.2.10) gives shared caches their own lifetime.

## Where it breaks

- **`no-cache` doesn't mean "don't store"**: it means store, but validate every time before use (§5.2.2.4). The directive that forbids storing is `no-store` (§5.2.2.5).
- **Making a changed file show up at once**: a long `max-age` leaves stale content around, as at t=125. MDN recommends changing the URL whenever the content changes (cache busting), for example by putting a hash of the content in the file name.
- **Responses for logged-in users**: a shared cache must not reuse the response to a request with an `Authorization` header for other requests, unless a directive such as `public` allows it (RFC 9111 §3.5).
- **Instant CDN purge**: not part of the HTTP standard; each CDN company has its own way.

::: fold
**If you know JavaScript**

It's the same idea as memoization, where you keep function results in a `Map`. But memoization assumes the same input always gives the same result, while an HTTP cache's origin can change, so it needs a lifetime and validation.
:::

## Check yourself

::: check
After the 304 at t=70, why doesn't the t=100 request go to the origin?

Validating with the 304 made the copy fresh again (age 0). So at t=100 its age is 30, and 30 is less than 60.
:::

::: check
With `max-age=60`, for how long at most can users see the old content after the origin changes?

Until nearly 60 seconds after the copy was last fetched or validated. In the example the content changed at t=120, but v1 could still go out until just before t=130.
:::

::: check
Without looking, rewrite the three branches of `get` (hit, 304, 200). In which branches does the stored time change?

In the 304 and 200 branches the stored time becomes now. The hit branch only hands back the copy and changes nothing.
:::
