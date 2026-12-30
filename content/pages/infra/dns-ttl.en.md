---
{
  "title": "DNS TTL",
  "summary": "TTL is how long an answer may be remembered. Change an address and the old answer lives on for that long, so shorten it before you move."
}
---
## Why bother?

You moved the server and changed its address in DNS. Your screen shows the new site, but a friend still sees the old one. Whose fault is it?

Nobody's. Whoever receives a DNS answer **remembers it** for a while and doesn't ask again. TTL is the number that says how long. Once you know it, you can work out when everyone will have switched, and you can move a site without a gap.

## Names first

- **TTL (Time To Live)**: the longest an answer may stay in a cache, in seconds. 300 is five minutes, 3600 is an hour, 86400 is a day.
- **Resolver**: a server that asks DNS on behalf of visitors and remembers the answers. Internet providers, companies and public DNS services run them.
- **Cache**: where remembered answers are kept. Resolvers have one, and so do a visitor's computer and browser.
- **Propagation**: people say "DNS is still propagating". It sounds as if the new answer were spreading. What really happens is that **old answers remembered here and there expire one by one**.

Think of the date on a carton of milk. The store may have fresh milk, but the carton in your fridge gets used until its date. The store can't come and empty everyone's fridge.

## Where we start

Our made-up bakery moves its server from 192.0.2.10 (old) to 203.0.113.9 (new). The TTL of the A record is 3600 seconds, one hour.

Three resolvers remember the old answer. They asked at different times.

- Resolver A asked 50 minutes before the change, so its answer expires 10 minutes after.
- Resolver B asked 20 minutes before; it expires after 40.
- Resolver C asked 5 minutes before; it expires after 55.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "With a TTL of 3600 s it takes up to an hour; shortened to 300 s beforehand, five minutes", "width": 480, "height": 332, "frames": [{"title": "just before", "note": "Three resolvers asked at different times and remember the old address. The left end of a bar is when it asked. **The TTL is 3600 seconds, one hour**.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "mute", "dash": true}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "minutes", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "resolver A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 152, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "resolver B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 59, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "resolver C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 13, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "all of them remember the old 192.0.2.10", "size": 16, "tone": "ink"}], "guess": {"ask": "You change the address now. How many resolvers see it at once?", "choices": ["0", "1", "3"], "answer": ["0"]}}, {"title": "the moment of change", "note": "**Nobody knows**. The name server can't tell who remembers its answer. Each goes on with the old address until its time is up.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 224, "y": 24, "label": "address changed", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "minutes", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "resolver A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 155, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "resolver B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 62, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "resolver C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 16, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "resolvers that know 203.0.113.9: 0", "size": 16, "tone": "ink"}], "guess": {"ask": "30 minutes on, how many know? (A asked 50, B 20 and C 5 minutes before)", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "30 minutes later", "note": "Only A's time ran out, so it asked again. ==At one moment some people see the old site and some the new==. That is why your friend's screen differs.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 224, "y": 24, "label": "address changed", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "minutes", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "resolver A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nA", "type": "box", "x": 313, "y": 62, "w": 62, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wA", "type": "text", "x": 315, "y": 100, "label": "asks again at +10", "size": 14, "tone": "blue"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "resolver B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 155, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "resolver C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 109, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "now", "type": "line", "x": 375, "y": 48, "x2": 375, "y2": 262, "tone": "ink"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "resolvers that know 203.0.113.9: 1", "size": 16, "tone": "blue"}]}, {"title": "60 minutes later", "note": "Even C has changed. At the latest it is over at **the change + the TTL**. Keep the old server running until then.", "remove": ["now"], "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 224, "y": 24, "label": "address changed", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "minutes", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "resolver A", "size": 15}, {"id": "oA", "type": "box", "x": 127, "y": 62, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nA", "type": "box", "x": 313, "y": 62, "w": 153, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wA", "type": "text", "x": 315, "y": 100, "label": "asks again at +10", "size": 14, "tone": "blue"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "resolver B", "size": 15}, {"id": "oB", "type": "box", "x": 220, "y": 128, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nB", "type": "box", "x": 406, "y": 128, "w": 60, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wB", "type": "text", "x": 357, "y": 166, "label": "asks again at +40", "size": 14, "tone": "blue"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "resolver C", "size": 15}, {"id": "oC", "type": "box", "x": 266, "y": 194, "w": 186, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nC", "type": "box", "x": 452, "y": 194, "w": 14, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wC", "type": "text", "x": 357, "y": 232, "label": "asks again at +55", "size": 14, "tone": "blue"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "resolvers that know 203.0.113.9: 3", "size": 16, "tone": "blue"}], "guess": {"ask": "What if the TTL had been cut to 300 seconds a day earlier? How long would it take?", "choices": ["about 5 minutes", "an hour", "a day"], "answer": ["about 5 minutes"]}}, {"title": "if you had shortened it", "note": "Everyone was asking every five minutes, so all have changed **within five minutes**. The shortening has to happen ==one old TTL ahead== of the change.", "add": [{"id": "chg", "type": "line", "x": 282, "y": 40, "x2": 282, "y2": 262, "tone": "red", "dash": true}, {"id": "chgt", "type": "text", "x": 224, "y": 24, "label": "address changed", "size": 15, "tone": "red"}, {"id": "ax", "type": "arrow", "x": 90, "y": 262, "x2": 472, "y2": 262, "tone": "gray"}, {"id": "tk-60", "type": "text", "x": 84, "y": 284, "label": "-60", "size": 15, "tone": "gray"}, {"id": "tk-30", "type": "text", "x": 177, "y": 284, "label": "-30", "size": 15, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 278, "y": 284, "label": "0", "size": 15, "tone": "gray"}, {"id": "tk30", "type": "text", "x": 363, "y": 284, "label": "+30", "size": 15, "tone": "gray"}, {"id": "tk60", "type": "text", "x": 434, "y": 284, "label": "+60", "size": 15, "tone": "gray"}, {"id": "unit", "type": "text", "x": 14, "y": 284, "label": "minutes", "size": 15, "tone": "gray"}, {"id": "rA", "type": "text", "x": 14, "y": 74, "label": "resolver A", "size": 15}, {"id": "oA", "type": "box", "x": 96, "y": 62, "w": 189, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nA", "type": "box", "x": 285, "y": 62, "w": 181, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wA", "type": "text", "x": 287, "y": 100, "label": "asks again at +1", "size": 14, "tone": "blue"}, {"id": "rB", "type": "text", "x": 14, "y": 140, "label": "resolver B", "size": 15}, {"id": "oB", "type": "box", "x": 96, "y": 128, "w": 192, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nB", "type": "box", "x": 288, "y": 128, "w": 178, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wB", "type": "text", "x": 290, "y": 166, "label": "asks again at +2", "size": 14, "tone": "blue"}, {"id": "rC", "type": "text", "x": 14, "y": 206, "label": "resolver C", "size": 15}, {"id": "oC", "type": "box", "x": 96, "y": 194, "w": 198, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "nC", "type": "box", "x": 294, "y": 194, "w": 172, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "wC", "type": "text", "x": 296, "y": 232, "label": "asks again at +4", "size": 14, "tone": "blue"}, {"id": "sum", "type": "text", "x": 14, "y": 313, "label": "resolvers that know 203.0.113.9: 3", "size": 16, "tone": "blue"}]}]}
```
:::

Time runs from left to right, and the upright line is the moment the address changed. A gray bar means the resolver remembers the old address, a blue bar the new one.

So how many resolvers still hold the old answer some time after the change? If they asked at scattered times and are in constant use, the share falls like this.

```python
def still_old(ttl, after):                 # share of resolvers with the old answer, `after` seconds on
    return max(0, 1 - after / ttl)

for ttl in (86400, 3600, 300):
    row = [f"{still_old(ttl, after):6.1%}" for after in (60, 300, 3600, 86400)]
    print(f"TTL {ttl:>5} s | 1 min {row[0]} | 5 min {row[1]} | 1 hour {row[2]} | 1 day {row[3]}")
```

Output

```text
TTL 86400 s | 1 min  99.9% | 5 min  99.7% | 1 hour  95.8% | 1 day   0.0%
TTL  3600 s | 1 min  98.3% | 5 min  91.7% | 1 hour   0.0% | 1 day   0.0%
TTL   300 s | 1 min  80.0% | 5 min   0.0% | 1 hour   0.0% | 1 day   0.0%
```

### Moving without a gap

1. Look at the TTL now. Say it is a day (86400 seconds).
2. Shorten it to 300 seconds. Leave the address alone for now.
3. **Wait a day.** The 300 seconds only count once every answer remembered for a day is gone.
4. Start the new server and check that it works. Keep the old one running.
5. Change the address. In about five minutes nearly everyone arrives at the new server.
6. Turn the old server off once you see its requests die down. Put the TTL back.

## Why it works

1. **Asking every time would be slow and heavy.** You can't ask a name server on the other side of the world each time a page opens. So answers are remembered.
2. **Whoever remembers doesn't know the original changed.** The name server has no idea who holds its answers, so it can't tell them either.
3. **So the answer carries a date.** "After this long, throw it away and ask again." With nobody contacting anybody, things still come right in the end.
4. **The length is a balance.** Long means fewer questions and quick answers, but changes are hard. Short means easy changes and more questions. At 300 seconds one resolver asks at most 288 times a day (86400 ÷ 300); at 86400, once.
5. **The TTL from before the change decides the wait.** An answer already remembered carries the old number. Shortening the TTL at the moment of the change is too late.

## Where it breaks

- **Shortening the TTL on moving day does nothing.** Do it at least one old TTL earlier.
- **"No such name" is remembered too.** Open a name before you create its record, and that answer gets cached. The record stays invisible for a while even after you add it. The domain's SOA record decides for how long (RFC 2308).
- **Some things remember longer than the TTL.** Programs, browsers and connections that are already open may go on using the old address. Don't turn the old server off right away.
- **Changing name servers takes longer.** The TTL of NS records is usually two days, so let both places give the same answers for two days.
- **How to check**: type `dig example.com` and the seconds left appear beside the answer. Run it again and watch them go down.

## Compared with

You will meet "TTL" elsewhere. The name is the same, but it counts something else.

| Whose TTL | What it counts | At zero |
| --- | --- | --- |
| A DNS record | seconds an answer may be remembered | forget it and ask again |
| CDN and HTTP caches (`max-age`) | seconds a copy of a file may be used | ask the origin whether it changed |
| A key in a cache such as Redis | seconds to keep the value | the key is deleted |
| An IP packet | routers it may still pass | the packet is dropped (so it can't circle forever) |

::: fold
**If you know JavaScript**

It is like a cache of your own that deletes keys with `setTimeout`. The difference is that in DNS the one deleting isn't your code but countless resolvers all over the world. There is no `clear()` you can call.
:::

## Check yourself

::: check
An A record has a TTL of 86400. You change it to 300 and change the address at the same moment. At worst, how long until everyone sees the new address?

A day. A resolver that asked just before holds an answer good for 86400 seconds. The shorter TTL applies only to answers fetched from then on.
:::

::: check
Say "DNS is propagating" more exactly.

Nothing is spreading. Caches that remember the old answer drop it as their TTL runs out, and then ask again.
:::

::: check
Should you just keep the TTL at 60 seconds all the time?

For a name you change often or use for failover, yes. For one that hardly ever changes you only get more questions, and if the name server stops for a moment, there is less time to get by on remembered answers.
:::
