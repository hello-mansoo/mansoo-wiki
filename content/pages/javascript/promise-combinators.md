---
{
  "title": "Promise 조합",
  "titleEn": "Promise.all · allSettled · race · any",
  "summary": "Promise 여러 개를 묶어 '모두', '다 끝날 때까지', '처음 처리된 것', '처음 성공한 것'을 기다려요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["promise","async","concurrency"],
  "links": [
    {"to":"javascript/callback-promise-async","kind":"builds_on","reason":"조합기는 Promise가 한 번만 처리되는 값이라는 성질 위에 서 있어요. 각 입력의 이행·거부를 받아 새 Promise 하나의 상태를 정하니, Promise 기본부터 보고 오면 좋아요."},
    {"to":"python/gil-concurrency","kind":"contrasts","reason":"asyncio.gather는 Promise.all처럼 첫 예외를 넘기고 나머지를 취소하지 않아요. Python 3.11의 TaskGroup은 하나가 실패하면 나머지를 취소한다는 점이 Promise 조합기와 달라요."},
    {"to":"cs/race-condition-lock","kind":"contrasts","reason":"Promise.race의 race는 '먼저 끝난 것을 고른다'는 뜻이에요. 두 스레드가 같은 값을 동시에 고쳐 결과가 꼬이는 경쟁 상태(race condition)와는 다른 말이라 헷갈리지 않게 견줘 보세요."}
  ],
  "sources": [
    {"title":"Promise.all()","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Promise.allSettled()","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Promise.race()","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/race","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Promise.any()","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Coroutines and Tasks — gather, TaskGroup","url":"https://docs.python.org/3/library/asyncio-task.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

API 세 개를 불러야 해요. 하나씩 기다리면 걸리는 시간이 다 더해지죠. 그래서 셋을 동시에 시작하는데, 그러면 **언제 끝났다고 볼까요?**

하나만 실패해도 포기할지, 실패한 것만 빼고 쓸지, 가장 빠른 답 하나면 될지에 따라 쓰는 함수가 달라요. 잘못 고르면 실패를 놓치거나, 필요 없이 오래 기다려요.

## 이름부터 알고 가요

- **Promise**: 나중에 정해지는 결과를 담는 객체예요. 처음엔 대기(pending)이고, 성공하면 이행(fulfilled), 실패하면 거부(rejected)가 돼요. 한 번 정해지면(처리됨, settled) 다시 바뀌지 않아요.
- **조합기(combinator)**: Promise 여러 개를 받아 Promise 하나를 돌려주는 함수예요.
- **Promise.all**: 모두 이행되면 결과 배열로 이행해요. **하나라도 거부되면 바로** 그 이유로 거부해요.
- **Promise.allSettled**: 모두 처리될 때까지 기다렸다가, 각각의 결과를 담은 배열로 **늘 이행**해요.
- **Promise.race**: 이행이든 거부든 **처음 처리된 것**을 따라가요.
- **Promise.any**: **처음 이행된 것**으로 이행해요. 모두 거부되면 오류 묶음인 AggregateError로 거부해요.

비유하면 친구 셋에게 같은 질문을 보낸 상황이에요. all은 "셋 다 답해야 하고 한 명이라도 모른다면 끝", allSettled는 "답을 셋 다 모아 보기", race는 "처음 온 답장(모른다는 답도)", any는 "처음 온 '알아' 답장"이에요.

## 한 칸씩 따라가 봐요

작업 셋을 동시에 시작해요. A는 30ms 뒤 성공, B는 10ms 뒤 실패, C는 20ms 뒤 성공이에요. `setTimeout(함수, ms)` 호출은 ms밀리초 뒤에 함수를 불러요.

```js
const job = (name, ms, ok) => new Promise((res, rej) =>
  setTimeout(() => (ok ? res(name) : rej(new Error(name))), ms));
const start = () => [job("A", 30, true), job("B", 10, false), job("C", 20, true)];
const report = (label) => [
  (v) => console.log(label, "이행", JSON.stringify(v)),
  (e) => console.log(label, "거부", e.constructor.name, e.message),
];
Promise.all(start()).then(...report("all"));
Promise.allSettled(start()).then((rs) => rs.map((r) => r.status)).then(...report("allSettled"));
Promise.race(start()).then(...report("race"));
Promise.any(start()).then(...report("any"));
```

실행 결과

```text
all 거부 Error B
race 거부 Error B
any 이행 "C"
allSettled 이행 ["fulfilled","rejected","fulfilled"]
```

::: sketch
```json
{"caption":"작업 A·B·C가 끝나는 시각에 따라 all, allSettled, race, any가 처리되는 순간","kind":"frames","width":760,"height":440,"frames":[{"title":"0ms 시작","add":[{"id":"axis","type":"line","x":220,"y":58,"x2":668,"y2":58,"tone":"gray"},{"id":"tk0","type":"text","x":202,"y":36,"size":18,"tone":"red","label":"0ms"},{"id":"tk10","type":"text","x":342,"y":36,"size":18,"tone":"mute","label":"10ms"},{"id":"tk20","type":"text","x":482,"y":36,"size":18,"tone":"mute","label":"20ms"},{"id":"tk30","type":"text","x":622,"y":36,"size":18,"tone":"mute","label":"30ms"},{"id":"now","type":"line","x":220,"y":64,"x2":220,"y2":200,"tone":"red"},{"id":"jnA","type":"text","x":24,"y":100,"size":19,"label":"A: 30ms 뒤 성공"},{"id":"jnB","type":"text","x":24,"y":140,"size":19,"label":"B: 10ms 뒤 실패"},{"id":"jnC","type":"text","x":24,"y":180,"size":19,"label":"C: 20ms 뒤 성공"},{"id":"cnall","type":"text","x":24,"y":248,"size":20,"label":"Promise.all"},{"id":"cball","type":"box","x":230,"y":229,"w":360,"h":38,"size":19,"label":"대기","tone":"yellow","fill":"hachure"},{"id":"cnallSettled","type":"text","x":24,"y":296,"size":20,"label":"Promise.allSettled"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"대기","tone":"yellow","fill":"hachure"},{"id":"cnrace","type":"text","x":24,"y":344,"size":20,"label":"Promise.race"},{"id":"cbrace","type":"box","x":230,"y":325,"w":360,"h":38,"size":19,"label":"대기","tone":"yellow","fill":"hachure"},{"id":"cnany","type":"text","x":24,"y":392,"size":20,"label":"Promise.any"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"대기","tone":"yellow","fill":"hachure"}],"note":"세 작업을 동시에 시작했어요. 노란 막대는 아직 도는 작업이에요. 네 조합기는 모두 **대기**예요. 결과가 정해지는 순간은 조합기의 규칙마다 달라요.","guess":{"ask":"10ms에 B가 실패하면 바로 끝나는 조합기는?","choices":["all","allSettled","race","any"],"answer":["all","race"]}},{"title":"10ms: B 실패","add":[{"id":"tk0","type":"text","x":202,"y":36,"size":18,"tone":"mute","label":"0ms"},{"id":"tk10","type":"text","x":342,"y":36,"size":18,"tone":"red","label":"10ms"},{"id":"now","type":"line","x":360,"y":64,"x2":360,"y2":200,"tone":"red"},{"id":"jbA","type":"box","x":220,"y":92,"w":140,"h":16,"tone":"yellow","fill":"solid"},{"id":"jbB","type":"box","x":220,"y":132,"w":140,"h":16,"tone":"red","fill":"solid"},{"id":"jmB","type":"text","x":368,"y":140,"size":19,"tone":"red","label":"✕"},{"id":"jbC","type":"box","x":220,"y":172,"w":140,"h":16,"tone":"yellow","fill":"solid"},{"id":"cball","type":"box","x":230,"y":229,"w":360,"h":38,"size":19,"label":"거부: Error B","tone":"red","fill":"hachure"},{"id":"cmall","type":"text","x":604,"y":248,"size":18,"tone":"red","label":"← 지금"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"대기 · 1/3 끝남","tone":"yellow","fill":"hachure"},{"id":"cbrace","type":"box","x":230,"y":325,"w":360,"h":38,"size":19,"label":"거부: Error B","tone":"red","fill":"hachure"},{"id":"cmrace","type":"text","x":604,"y":344,"size":18,"tone":"red","label":"← 지금"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"대기 · 실패 1개","tone":"yellow","fill":"hachure"}],"note":"B가 실패했어요. all은 하나라도 거부되면 ==바로 거부==하고, race는 처음 처리된 것을 따르니 B의 실패로 끝나요. allSettled와 any는 계속 기다려요.","guess":{"ask":"20ms에 C가 성공하면 끝나는 조합기는?","choices":["allSettled","any","없어요"],"answer":["any"]}},{"title":"20ms: C 성공","remove":["cmall","cmrace"],"add":[{"id":"tk10","type":"text","x":342,"y":36,"size":18,"tone":"mute","label":"10ms"},{"id":"tk20","type":"text","x":482,"y":36,"size":18,"tone":"red","label":"20ms"},{"id":"now","type":"line","x":500,"y":64,"x2":500,"y2":200,"tone":"red"},{"id":"jbA","type":"box","x":220,"y":92,"w":280,"h":16,"tone":"yellow","fill":"solid"},{"id":"jbC","type":"box","x":220,"y":172,"w":280,"h":16,"tone":"blue","fill":"solid"},{"id":"jmC","type":"text","x":508,"y":180,"size":19,"tone":"blue","label":"✓"},{"id":"cball","type":"box","x":230,"y":229,"w":360,"h":38,"size":19,"label":"거부: Error B"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"대기 · 2/3 끝남","tone":"yellow","fill":"hachure"},{"id":"cbrace","type":"box","x":230,"y":325,"w":360,"h":38,"size":19,"label":"거부: Error B"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"이행: \"C\"","tone":"red","fill":"hachure"},{"id":"cmany","type":"text","x":604,"y":392,"size":18,"tone":"red","label":"← 지금"}],"note":"C가 성공했어요. any는 ==처음 이행된 것==을 기다리고 있었으니 **\"C\"**로 이행해요. allSettled는 3개 중 2개만 끝나서 아직 대기예요.","guess":{"ask":"allSettled 결과의 순서는?","choices":["끝난 순서 B C A","넣은 순서 A B C"],"answer":["넣은 순서 A B C"]}},{"title":"30ms: A 성공","remove":["cmany"],"add":[{"id":"tk20","type":"text","x":482,"y":36,"size":18,"tone":"mute","label":"20ms"},{"id":"tk30","type":"text","x":622,"y":36,"size":18,"tone":"red","label":"30ms"},{"id":"now","type":"line","x":640,"y":64,"x2":640,"y2":200,"tone":"red"},{"id":"jbA","type":"box","x":220,"y":92,"w":420,"h":16,"tone":"blue","fill":"solid"},{"id":"jmA","type":"text","x":648,"y":100,"size":19,"tone":"blue","label":"✓"},{"id":"cballSettled","type":"box","x":230,"y":277,"w":360,"h":38,"size":19,"label":"이행: fulfilled, rejected, fulfilled","tone":"red","fill":"hachure"},{"id":"cmallSettled","type":"text","x":604,"y":296,"size":18,"tone":"red","label":"← 지금"},{"id":"cbany","type":"box","x":230,"y":373,"w":360,"h":38,"size":19,"label":"이행: \"C\""}],"note":"A까지 끝나 allSettled가 **세 결과를 넣은 순서대로** 담아 이행해요. all이 10ms에 거부된 뒤에도 A와 C는 ==끝까지 돌았어요==. Promise는 작업을 멈추지 못해요."}]}
```
:::

위쪽은 시간 축이에요. 빨간 세로줄이 지금 시각이고, 막대는 작업이 돈 시간이에요(노랑은 도는 중, 파랑은 성공, 빨강은 실패). 아래 상자는 조합기마다 지금 상태예요.

## 왜 이렇게 돼요?

1. **결과는 넣은 순서예요.** all과 allSettled의 결과 배열은 끝난 순서가 아니라 넣은 순서예요. 입력마다 "몇 번째 칸에 쓸지"를 붙여 두거든요. 그래서 결과를 구조 분해로 바로 받을 수 있어요.
2. **all이 바로 거부하는 이유**: 하나라도 빠지면 못 쓰는 결과라면 나머지를 기다릴 까닭이 없어요.
3. **그런데 나머지 작업은 멈추지 않아요.** Promise는 결과를 담는 값일 뿐 작업을 조종하는 손잡이가 아니에요. 멈추려면 작업 쪽에 AbortController의 signal을 넘기고, 실패했을 때 abort 메서드를 불러야 해요(fetch 함수는 signal을 받아요).

## 이럴 땐 조심해요

`await` 표시는 Promise가 처리될 때까지 기다렸다가 그 값을 꺼내요.

```js
const log = [];
const job = (name, ms, ok) => new Promise((res, rej) => setTimeout(() => {
  log.push(name);
  ok ? res(name) : rej(new Error(name));
}, ms));
try { await Promise.all([job("A", 30, true), job("B", 10, false), job("C", 20, true)]); }
catch (e) { console.log("all 거부:", e.message, "| 그때까지:", log.join(" ")); }
await new Promise((r) => setTimeout(r, 40));
console.log("40ms 뒤:", log.join(" "));
console.log(await Promise.all([]), await Promise.allSettled([]));
await Promise.any([]).catch((e) => console.log("any([]):", e.constructor.name));
const slow = new Promise(() => {});
const timeout = new Promise((r) => setTimeout(() => r("timeout"), 5));
console.log("race:", await Promise.race([slow, timeout]));
```

실행 결과

```text
all 거부: B | 그때까지: B
40ms 뒤: B C A
[] []
any([]): AggregateError
race: timeout
```

- **나머지는 끝까지 돌아요.** all이 10ms에 거부된 뒤에도 C와 A가 로그에 찍혔어요.
- **빈 배열**: all과 allSettled는 바로 빈 배열로 이행하고, any는 바로 AggregateError로 거부해요. race는 처리될 입력이 없어서 **영원히 대기**해요.
- **타임아웃 패턴**: 작업과 "시간 초과" Promise를 race로 묶으면 시간 안에 안 끝날 때 시간 초과 쪽을 따라가요. 하지만 작업 자체는 계속 돌아요. 취소까지 하려면 signal이 필요해요.
- **한꺼번에 너무 많이**: ids.map(fetchOne)을 all로 묶으면 요청을 한꺼번에 열어요. 서버에 제한이 있으면 N개씩 나눠 보내요.

::: fold
**Python을 안다면**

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
        print("gather 예외:", e, log)
    await asyncio.sleep(0.04)
    print("40ms 뒤:", log)
    print(await asyncio.gather(job("D", 0.01, False), job("E", 0.02, True), return_exceptions=True))

asyncio.run(main())
```

실행 결과

```text
gather 예외: B ['B']
40ms 뒤: ['B', 'C', 'A']
[ValueError('D'), 'E']
```

- asyncio.gather는 Promise.all처럼 첫 예외를 바로 넘기고, 나머지 작업을 **취소하지 않아요**(C와 A가 끝까지 돌았어요).
- return_exceptions=True를 주면 allSettled처럼 예외도 결과 칸에 담아요.
- 다른 점: Python 3.11의 asyncio.TaskGroup은 한 작업이 실패하면 **나머지를 취소**해요(공식 문서 기준이고, 여기 Python 3.9에는 없어서 돌려 보지 못했어요). JavaScript에는 이런 기본 조합기가 없어서 AbortController로 직접 해요.
:::

## 스스로 확인해 봐요

::: check
그림에서 any는 20ms에 이행되는데 all은 10ms에 거부돼요. 각 규칙으로 설명해 보세요.

all은 하나라도 거부되면 바로 거부하니까 B가 실패한 10ms에 끝나요. any는 거부는 모아 두고 첫 이행을 기다리니까 C가 성공한 20ms에 끝나요.
:::

::: check
서버 셋 중 가장 빨리 **성공한** 응답만 필요할 때 race와 any 중 무엇을 쓸까요? 왜 그럴까요?

any예요. race는 가장 빨리 실패한 서버가 있으면 그 실패를 따라가지만, any는 실패를 건너뛰고 첫 성공을 기다려요.
:::

::: check
안 보고 다시 그려 보기: 시간 축에 A(30ms 성공), B(10ms 실패), C(20ms 성공)를 그리고, 네 조합기가 언제 무엇으로 처리되는지 적어 보세요.

all은 10ms에 거부(B), race도 10ms에 거부(B), any는 20ms에 이행("C"), allSettled는 30ms에 이행(fulfilled, rejected, fulfilled)이에요.
:::
