---
{
  "title": "Combining promises: all, allSettled, race, any",
  "summary": "Bundle several promises and wait for all of them, for every one to finish, for the first to settle, or for the first to succeed."
}
---
## Why bother?

You need to call three APIs. Waiting for them one at a time adds up all their times. So you start all three at once, but then **when do you call it done?**

Give up if even one fails, use whatever succeeded, or take the single fastest answer: each needs a different function. Pick the wrong one and you either miss a failure or wait longer than you need to.

## Names first

- **Promise**: an object holding a result that is decided later. It starts pending; success makes it fulfilled, failure makes it rejected. Once decided (settled), it never changes.
- **Combinator**: a function that takes several promises and returns one promise.
- **Promise.all**: fulfills with an array of results once all fulfill. **As soon as any one rejects**, it rejects with that reason.
- **Promise.allSettled**: waits until every one has settled, then **always fulfills** with an array describing each result.
- **Promise.race**: follows **whichever settles first**, fulfilled or rejected.
- **Promise.any**: fulfills with **the first one to fulfill**. If all reject, it rejects with an AggregateError, a bundle of errors.

Picture sending the same question to three friends. all is "everyone must answer, and one 'I don't know' ends it"; allSettled is "collect all three answers"; race is "the first reply, even 'I don't know'"; any is "the first reply that says 'I know'".

## Step by step

Three jobs start at once. A succeeds after 30ms, B fails after 10ms, C succeeds after 20ms. A call `setTimeout(fn, ms)` calls fn after ms milliseconds.

```js
const job = (name, ms, ok) => new Promise((res, rej) =>
  setTimeout(() => (ok ? res(name) : rej(new Error(name))), ms));
const start = () => [job("A", 30, true), job("B", 10, false), job("C", 20, true)];
const report = (label) => [
  (v) => console.log(label, "fulfilled", JSON.stringify(v)),
  (e) => console.log(label, "rejected", e.constructor.name, e.message),
];
Promise.all(start()).then(...report("all"));
Promise.allSettled(start()).then((rs) => rs.map((r) => r.status)).then(...report("allSettled"));
Promise.race(start()).then(...report("race"));
Promise.any(start()).then(...report("any"));
```

Output

```text
all rejected Error B
race rejected Error B
any fulfilled "C"
allSettled fulfilled ["fulfilled","rejected","fulfilled"]
```

::: sketch
```json
{"caption":"When all, allSettled, race and any settle, depending on when jobs A, B and C finish","kind":"frames","width":760,"height":440,"frames":[{"title":"0ms: start","add":[{"id":"axis","type":"line","x":220,"y":58,"x2":668,"y2":58,"tone":"gray"},{"id":"tk0","type":"text","x":202,"y":36,"size":18,"tone":"red","label":"0ms"},{"id":"tk10","type":"text","x":342,"y":36,"size":18,"tone":"mute","label":"10ms"},{"id":"tk20","type":"text","x":482,"y":36,"size":18,"tone":"mute","label":"20ms"},{"id":"tk30","type":"text","x":622,"y":36,"size":18,"tone":"mute","label":"30ms"},{"id":"now","type":"line","x":220,"y":64,"x2":220,"y2":200,"tone":"red"},{"id":"jnA","type":"text","x":24,"y":100,"size":19,"label":"A: ok at 30ms"},{"id":"jnB","type":"text","x":24,"y":140,"size":19,"label":"B: fails at 10ms"},{"id":"jnC","type":"text","x":24,"y":180,"size":19,"label":"C: ok at 20ms"},{"id":"cnall","type":"text","x":24,"y":248,"size":20,"label":"Promise.all"},{"id":"cball","type":"box","x":230,"y":229,"w":360,"h":38,"size":19,"label":"pending","tone":"yellow","fill":"hachure"},{"id":"cnallSettled","type":"text","x":24,"y":296,"size":20,"label":"Promise.allSettled"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"pending","tone":"yellow","fill":"hachure"},{"id":"cnrace","type":"text","x":24,"y":344,"size":20,"label":"Promise.race"},{"id":"cbrace","type":"box","x":230,"y":325,"w":360,"h":38,"size":19,"label":"pending","tone":"yellow","fill":"hachure"},{"id":"cnany","type":"text","x":24,"y":392,"size":20,"label":"Promise.any"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"pending","tone":"yellow","fill":"hachure"}],"note":"All three jobs start together. A yellow bar is a job still running. All four combinators are **pending**. The moment each one settles depends on its rule.","guess":{"ask":"When B fails at 10ms, which combinators finish right away?","choices":["all","allSettled","race","any"],"answer":["all","race"]}},{"title":"10ms: B fails","add":[{"id":"tk0","type":"text","x":202,"y":36,"size":18,"tone":"mute","label":"0ms"},{"id":"tk10","type":"text","x":342,"y":36,"size":18,"tone":"red","label":"10ms"},{"id":"now","type":"line","x":360,"y":64,"x2":360,"y2":200,"tone":"red"},{"id":"jbA","type":"box","x":220,"y":92,"w":140,"h":16,"tone":"yellow","fill":"solid"},{"id":"jbB","type":"box","x":220,"y":132,"w":140,"h":16,"tone":"red","fill":"solid"},{"id":"jmB","type":"text","x":368,"y":140,"size":19,"tone":"red","label":"✕"},{"id":"jbC","type":"box","x":220,"y":172,"w":140,"h":16,"tone":"yellow","fill":"solid"},{"id":"cball","type":"box","x":230,"y":229,"w":360,"h":38,"size":19,"label":"rejected: Error B","tone":"red","fill":"hachure"},{"id":"cmall","type":"text","x":604,"y":248,"size":18,"tone":"red","label":"← now"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"pending · 1 of 3 done","tone":"yellow","fill":"hachure"},{"id":"cbrace","type":"box","x":230,"y":325,"w":360,"h":38,"size":19,"label":"rejected: Error B","tone":"red","fill":"hachure"},{"id":"cmrace","type":"text","x":604,"y":344,"size":18,"tone":"red","label":"← now"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"pending · 1 failed","tone":"yellow","fill":"hachure"}],"note":"B failed. all rejects ==as soon as one input rejects==, and race follows whichever settles first, so both end with B's failure. allSettled and any keep waiting.","guess":{"ask":"When C succeeds at 20ms, which one finishes?","choices":["allSettled","any","none"],"answer":["any"]}},{"title":"20ms: C succeeds","remove":["cmall","cmrace"],"add":[{"id":"tk10","type":"text","x":342,"y":36,"size":18,"tone":"mute","label":"10ms"},{"id":"tk20","type":"text","x":482,"y":36,"size":18,"tone":"red","label":"20ms"},{"id":"now","type":"line","x":500,"y":64,"x2":500,"y2":200,"tone":"red"},{"id":"jbA","type":"box","x":220,"y":92,"w":280,"h":16,"tone":"yellow","fill":"solid"},{"id":"jbC","type":"box","x":220,"y":172,"w":280,"h":16,"tone":"blue","fill":"solid"},{"id":"jmC","type":"text","x":508,"y":180,"size":19,"tone":"blue","label":"✓"},{"id":"cball","type":"box","x":230,"y":229,"w":360,"h":38,"size":19,"label":"rejected: Error B"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"pending · 2 of 3 done","tone":"yellow","fill":"hachure"},{"id":"cbrace","type":"box","x":230,"y":325,"w":360,"h":38,"size":19,"label":"rejected: Error B"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"fulfilled: \"C\"","tone":"red","fill":"hachure"},{"id":"cmany","type":"text","x":604,"y":392,"size":18,"tone":"red","label":"← now"}],"note":"C succeeded. any was waiting for ==the first fulfillment==, so it fulfills with **\"C\"**. allSettled has only 2 of 3 done, so it's still pending.","guess":{"ask":"In what order are allSettled's results?","choices":["finish order B C A","input order A B C"],"answer":["input order A B C"]}},{"title":"30ms: A succeeds","remove":["cmany"],"add":[{"id":"tk20","type":"text","x":482,"y":36,"size":18,"tone":"mute","label":"20ms"},{"id":"tk30","type":"text","x":622,"y":36,"size":18,"tone":"red","label":"30ms"},{"id":"now","type":"line","x":640,"y":64,"x2":640,"y2":200,"tone":"red"},{"id":"jbA","type":"box","x":220,"y":92,"w":420,"h":16,"tone":"blue","fill":"solid"},{"id":"jmA","type":"text","x":648,"y":100,"size":19,"tone":"blue","label":"✓"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"fulfilled: fulfilled, rejected, fulfilled","tone":"red","fill":"hachure"},{"id":"cmallSettled","type":"text","x":604,"y":296,"size":18,"tone":"red","label":"← now"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"fulfilled: \"C\""}],"note":"A finishes too, and allSettled fulfills with **the three results in input order**. Even after all rejected at 10ms, A and C ==ran to the end==. A Promise can't stop the work."}]}
```
:::

The top is a time axis. The red vertical line is now, and each bar is how long a job has run (yellow running, blue succeeded, red failed). The boxes below show each combinator's state at that moment.

## Why it works

1. **Results come in input order.** The result arrays of all and allSettled follow the order you passed the promises in, not the order they finished. Each input carries "which slot to write to", so you can destructure the result directly.
2. **Why all rejects at once**: if the result is useless with even one piece missing, there's no reason to wait for the rest.
3. **But the other jobs don't stop.** A Promise is only a value holding a result, not a handle that controls the work. To stop the work, pass an AbortController's signal to it and call abort() when something fails (the fetch function accepts a signal).

## Where it breaks

`await` waits until a promise settles and takes out its value.

```js
const log = [];
const job = (name, ms, ok) => new Promise((res, rej) => setTimeout(() => {
  log.push(name);
  ok ? res(name) : rej(new Error(name));
}, ms));
try { await Promise.all([job("A", 30, true), job("B", 10, false), job("C", 20, true)]); }
catch (e) { console.log("all rejected:", e.message, "| so far:", log.join(" ")); }
await new Promise((r) => setTimeout(r, 40));
console.log("40ms later:", log.join(" "));
console.log(await Promise.all([]), await Promise.allSettled([]));
await Promise.any([]).catch((e) => console.log("any([]):", e.constructor.name));
const slow = new Promise(() => {});
const timeout = new Promise((r) => setTimeout(() => r("timeout"), 5));
console.log("race:", await Promise.race([slow, timeout]));
```

Output

```text
all rejected: B | so far: B
40ms later: B C A
[] []
any([]): AggregateError
race: timeout
```

- **The rest run to the end.** Even after all rejected at 10ms, C and A still appeared in the log.
- **Empty arrays**: all and allSettled fulfill at once with an empty array, and any rejects at once with an AggregateError. race has no input that could settle, so it **waits forever**.
- **The timeout pattern**: racing a job against a "timed out" promise follows the timeout if the job is too slow. But the job itself keeps running. To cancel it too, you need a signal.
- **Too many at once**: wrapping ids.map(fetchOne) in all opens every request at the same time. If the server has limits, send them N at a time.

::: fold
**If you know Python**

```python
import asyncio
log = []
async def job(name, sec, ok):
    await asyncio.sleep(sec)
    log.append(name)
    if not ok:
        raise ValueError(name)
    return name

async def main():
    try:
        await asyncio.gather(job("A", 0.03, True), job("B", 0.01, False), job("C", 0.02, True))
    except ValueError as e:
        print("gather raised:", e, log)
    await asyncio.sleep(0.04)
    print("40ms later:", log)
    print(await asyncio.gather(job("D", 0.01, False), job("E", 0.02, True), return_exceptions=True))

asyncio.run(main())
```

Output

```text
gather raised: B ['B']
40ms later: ['B', 'C', 'A']
[ValueError('D'), 'E']
```

- asyncio.gather, like Promise.all, passes on the first exception right away and **doesn't cancel** the other jobs (C and A ran to the end).
- With return_exceptions=True it puts exceptions into the result slots too, like allSettled.
- Different: Python 3.11's asyncio.TaskGroup **cancels the rest** when one job fails (per the official docs; Python 3.9 here doesn't have it, so it wasn't run). JavaScript has no built-in combinator like that, so you do it yourself with AbortController.
:::

## Check yourself

::: check
In the picture, any fulfills at 20ms while all rejects at 10ms. Explain each with its rule.

all rejects as soon as one input rejects, so it ends at 10ms when B fails. any sets rejections aside and waits for the first fulfillment, so it ends at 20ms when C succeeds.
:::

::: check
You need only the fastest **successful** response from three servers. race or any? Why?

any. race follows the fastest server even if that one failed, while any skips failures and waits for the first success.
:::

::: check
Redraw it without looking: put A (succeeds at 30ms), B (fails at 10ms) and C (succeeds at 20ms) on a time axis, and write when each of the four combinators settles and with what.

all rejects at 10ms (B), race rejects at 10ms (B), any fulfills at 20ms ("C"), and allSettled fulfills at 30ms (fulfilled, rejected, fulfilled).
:::
