---
{
  "title": "Node.js와 libuv",
  "titleEn": "Node.js Event Loop · libuv Thread Pool",
  "summary": "JS는 스레드 하나에서 돌고, 기다리는 일은 운영체제와 libuv 스레드 풀이 맡아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["nodejs","libuv","threads"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"javascript/event-loop","kind":"builds_on","reason":"Node도 콜백 하나가 끝나면 마이크로태스크를 모두 비우는 이벤트 루프 규칙을 따라요. 브라우저의 이벤트 루프를 먼저 보면, libuv는 그 '다음 일'이 어느 단계의 어느 줄에서 오는지만 더한 거예요."},
    {"to":"cs/process-thread","kind":"builds_on","reason":"JS 코드는 스레드 하나에서만 돌지만 Node 프로세스 안에는 스레드 풀의 스레드가 따로 있어요. 프로세스와 스레드를 알면 막히는 파일 작업을 왜 다른 스레드에 맡기는지 보여요."},
    {"to":"python/gil-concurrency","kind":"contrasts","reason":"Python asyncio도 소켓은 운영체제 알림으로 기다리고, 막히는 파일 작업은 to_thread로 스레드 풀에 넘겨요. libuv가 fs를 스레드 풀로 보내는 것과 같은 설계라 나란히 보면 좋아요."},
    {"to":"algorithms/heap","kind":"related","reason":"timers 단계는 만료 시각이 가장 이른 타이머부터 꺼내야 해요. libuv가 타이머를 최소 힙에 담는 이유를 힙에서 확인할 수 있어요."}
  ],
  "sources": [
    {"title":"The Node.js Event Loop","url":"https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Node.js CLI — UV_THREADPOOL_SIZE (APIs that use the threadpool; default 4)","url":"https://nodejs.org/api/cli.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"libuv — Design overview","url":"https://docs.libuv.org/en/v1.x/design.html","publisher":"libuv project","kind":"official","accessed":"2026-12-22"},
    {"title":"libuv — Thread pool work scheduling","url":"https://docs.libuv.org/en/v1.x/threadpool.html","publisher":"libuv project","kind":"official","accessed":"2026-12-22"},
    {"title":"libuv source — src/timer.c (timer_heap, heap_min)","url":"https://github.com/libuv/libuv/blob/v1.x/src/timer.c","publisher":"libuv project","kind":"official","accessed":"2026-12-21"},
    {"title":"asyncio — Coroutines and Tasks (to_thread)","url":"https://docs.python.org/3/library/asyncio-task.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

Node 서버는 JavaScript를 스레드 하나에서 돌리는데도 요청 수천 개를 동시에 받아요. 어떻게 그럴까요? 그런데 비밀번호 해시 요청이 몰리면, 상관없어 보이는 파일 읽기까지 느려져요. 이건 또 왜일까요?

일의 종류마다 **누가 대신 기다리고 누가 대신 하는지**가 달라서예요. 이 구조를 알면 무엇이 이벤트 루프를 막고, 무엇이 스레드 풀을 막는지 구분할 수 있어요.

## 이름부터 알고 가요

- **Node.js**: 브라우저 밖에서 JavaScript를 돌리는 실행 환경(runtime)이에요.
- **libuv**: Node가 쓰는 C 라이브러리예요. 이벤트 루프, 비동기 입출력(I/O), 타이머, 스레드 풀을 운영체제마다 같은 모양으로 제공해요.
- **논블로킹 I/O(non-blocking I/O)**: 네트워크 소켓을 "준비되면 알려 줘" 하고 운영체제에 맡겨 두는 방식이에요. 리눅스는 epoll, macOS는 kqueue라는 장치를 써요. libuv 문서에 따르면 네트워크 I/O는 늘 루프 스레드 하나에서 처리해요.
- **스레드 풀(thread pool)**: 운영체제에 "알려 줘" 장치가 없는 일을 대신 붙잡고 해 주는 작업 스레드 묶음이에요. 기본 4개이고, 환경 변수(UV_THREADPOOL_SIZE)로 바꿔요(libuv 기준 최대 1024). Node 문서에 따르면 fs 모듈의 비동기 함수, crypto.pbkdf2 같은 비동기 암호화, dns.lookup, zlib 모듈이 여기서 돌아요.
- **단계(phase)**: 이벤트 루프 한 바퀴를 나눈 구간이에요. timers(setTimeout 콜백), pending callbacks, poll(입출력 콜백), check(setImmediate 콜백), close callbacks 단계가 있고, 단계마다 자기 콜백 줄이 있어요.
- **nextTick 큐**: process.nextTick 함수로 넣은 콜백 줄이에요. 단계와 상관없이 지금 콜백이 끝나자마자 비우고, 그다음 Promise 마이크로태스크를 비워요.

비유하면 Node는 **직원 한 명과 주방 보조 넷**이 있는 식당이에요. 직원(JS 스레드)은 주문만 받고, 오래 걸리는 요리(파일 읽기, 해시)는 보조(스레드 풀)에게 넘겨요. 손님 호출벨(네트워크)은 벨 시스템(운영체제)이 모아서 알려 줘요.

## 한 칸씩 따라가 봐요

파일을 하나 읽고, 읽기 콜백 안에서 네 가지 일을 예약해요. fs.readFile 함수는 읽기를 스레드 풀에 맡기고, 다 읽으면 poll 단계에서 콜백을 불러요. setTimeout 함수는 timers 단계에, setImmediate 함수는 check 단계에 콜백을 줄 세워요.

```js
const fs = require("node:fs");
console.log("main: 스크립트 시작");
fs.readFile(__filename, () => {
  console.log("poll: 파일 읽기 콜백");
  setTimeout(() => console.log("timers: setTimeout"), 0);
  setImmediate(() => console.log("check: setImmediate"));
  Promise.resolve().then(() => console.log("마이크로태스크: Promise"));
  process.nextTick(() => console.log("nextTick"));
});
console.log("main: 스크립트 끝");
```

실행 결과 (5번 실행해 모두 같았어요)

```text
main: 스크립트 시작
main: 스크립트 끝
poll: 파일 읽기 콜백
nextTick
마이크로태스크: Promise
check: setImmediate
timers: setTimeout
```

::: sketch
```json
{"caption":"파일 읽기가 스레드 풀을 거쳐 poll 단계 콜백이 되고, 그 안에서 예약한 일이 단계 순서대로 도는 과정","kind":"frames","width":800,"height":540,"frames":[{"title":"스크립트 실행","add":[{"id":"h_loop","type":"text","x":44,"y":38,"size":18,"tone":"mute","label":"이벤트 루프 단계"},{"id":"ph0","type":"box","x":44,"y":64,"w":186,"h":40,"size":19,"label":"timers"},{"id":"ph1","type":"box","x":44,"y":114,"w":186,"h":40,"size":19,"label":"pending callbacks"},{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll"},{"id":"ph3","type":"box","x":44,"y":214,"w":186,"h":40,"size":19,"label":"check"},{"id":"ph4","type":"box","x":44,"y":264,"w":186,"h":40,"size":19,"label":"close callbacks"},{"id":"back1","type":"line","x":44,"y":284,"x2":28,"y2":284,"tone":"gray"},{"id":"back2","type":"line","x":28,"y":284,"x2":28,"y2":84,"tone":"gray"},{"id":"back3","type":"arrow","x":28,"y":84,"x2":44,"y2":84,"tone":"gray"},{"id":"h_js","type":"text","x":420,"y":38,"size":18,"tone":"mute","label":"JS 스레드 (지금)"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"메인 스크립트","tone":"red","fill":"hachure"},{"id":"h_tick","type":"text","x":420,"y":152,"size":18,"tone":"mute","label":"nextTick 큐"},{"id":"tick","type":"box","x":420,"y":168,"w":180,"h":40,"size":18,"label":"(비었어요)","tone":"gray"},{"id":"h_micro","type":"text","x":420,"y":238,"size":18,"tone":"mute","label":"마이크로태스크 큐"},{"id":"micro","type":"box","x":420,"y":254,"w":180,"h":40,"size":18,"label":"(비었어요)","tone":"gray"},{"id":"h_pool","type":"text","x":624,"y":38,"size":18,"tone":"mute","label":"스레드 풀 (4개)"},{"id":"th0","type":"box","x":624,"y":64,"w":152,"h":40,"size":18,"label":"파일 읽기","tone":"yellow","fill":"solid"},{"id":"th1","type":"box","x":624,"y":114,"w":152,"h":40,"size":18,"label":"쉬는 중","tone":"gray"},{"id":"th2","type":"box","x":624,"y":164,"w":152,"h":40,"size":18,"label":"쉬는 중","tone":"gray"},{"id":"th3","type":"box","x":624,"y":214,"w":152,"h":40,"size":18,"label":"쉬는 중","tone":"gray"},{"id":"h_out","type":"text","x":44,"y":340,"size":18,"tone":"mute","label":"출력"},{"id":"o0","type":"text","x":44,"y":368,"size":18,"tone":"red","label":"main: 스크립트 시작"}],"note":"메인 스크립트가 JS 스레드에서 돌며 \"main: 스크립트 시작\"을 찍어요. fs.readFile 함수는 읽기를 **스레드 풀**에 맡기고 바로 돌아와요."},{"title":"스크립트 끝","add":[{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll","tone":"yellow","fill":"hachure"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"(비었어요)","tone":"gray"},{"id":"o0","type":"text","x":44,"y":368,"size":18,"label":"main: 스크립트 시작"},{"id":"o1","type":"text","x":44,"y":392,"size":18,"tone":"red","label":"main: 스크립트 끝"}],"note":"\"main: 스크립트 끝\"을 찍고 스크립트가 끝났어요. JS 스레드가 비었으니 이벤트 루프가 돌기 시작하고, 할 일이 없어 ==poll 단계에서 기다려요==.","guess":{"ask":"파일을 다 읽으면 콜백은 어느 단계에서 돌까요?","choices":["timers","poll","check"],"answer":["poll"]}},{"title":"poll: 읽기 콜백","add":[{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll","tone":"red","fill":"hachure"},{"id":"w_timers","type":"box","x":242,"y":64,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"setTimeout"},{"id":"w_check","type":"box","x":242,"y":214,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"setImmediate"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"읽기 콜백","tone":"red","fill":"hachure"},{"id":"tick","type":"box","x":420,"y":168,"w":180,"h":40,"size":18,"label":"nextTick 콜백","tone":"yellow","fill":"solid"},{"id":"micro","type":"box","x":420,"y":254,"w":180,"h":40,"size":18,"label":"Promise 콜백","tone":"yellow","fill":"solid"},{"id":"th0","type":"box","x":624,"y":64,"w":152,"h":40,"size":18,"label":"쉬는 중","tone":"gray"},{"id":"o1","type":"text","x":44,"y":392,"size":18,"label":"main: 스크립트 끝"},{"id":"o2","type":"text","x":44,"y":416,"size":18,"tone":"red","label":"poll: 파일 읽기 콜백"}],"note":"스레드가 읽기를 끝내면 poll 단계가 **읽기 콜백**을 불러요(\"poll: 파일 읽기 콜백\"). 콜백은 네 가지를 예약해요. setTimeout 콜백은 timers 단계, setImmediate 콜백은 check 단계, Promise 콜백은 마이크로태스크 큐, nextTick 콜백은 nextTick 큐로 가요.","guess":{"ask":"콜백이 끝나면 다음에 찍히는 줄은?","choices":["nextTick","Promise","setImmediate","setTimeout"],"answer":["nextTick"]}},{"title":"nextTick","add":[{"id":"ph2","type":"box","x":44,"y":164,"w":186,"h":40,"size":19,"label":"poll"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"nextTick 콜백","tone":"red","fill":"hachure"},{"id":"tick","type":"box","x":420,"y":168,"w":180,"h":40,"size":18,"label":"(비었어요)","tone":"gray"},{"id":"o2","type":"text","x":44,"y":416,"size":18,"label":"poll: 파일 읽기 콜백"},{"id":"o3","type":"text","x":44,"y":440,"size":18,"tone":"red","label":"nextTick"}],"note":"콜백이 끝나자마자 단계와 상관없이 ==nextTick 큐==부터 비워요(\"nextTick\")."},{"title":"마이크로태스크","add":[{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"Promise 콜백","tone":"red","fill":"hachure"},{"id":"micro","type":"box","x":420,"y":254,"w":180,"h":40,"size":18,"label":"(비었어요)","tone":"gray"},{"id":"o3","type":"text","x":44,"y":440,"size":18,"label":"nextTick"},{"id":"o4","type":"text","x":44,"y":464,"size":18,"tone":"red","label":"마이크로태스크: Promise"}],"note":"이어서 마이크로태스크 큐를 비워요(\"마이크로태스크: Promise\"). 두 큐가 비어야 루프가 다음 단계로 가요.","guess":{"ask":"두 큐가 빈 뒤 루프가 가는 단계는?","choices":["check","timers"],"answer":["check"]}},{"title":"check","remove":["w_check"],"add":[{"id":"ph3","type":"box","x":44,"y":214,"w":186,"h":40,"size":19,"label":"check","tone":"red","fill":"hachure"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"setImmediate 콜백","tone":"red","fill":"hachure"},{"id":"o4","type":"text","x":44,"y":464,"size":18,"label":"마이크로태스크: Promise"},{"id":"o5","type":"text","x":44,"y":488,"size":18,"tone":"red","label":"check: setImmediate"}],"note":"poll 다음은 check 단계예요. **setImmediate 콜백**이 돌아요(\"check: setImmediate\"). 입출력 콜백 안에서 예약했으니 타이머보다 늘 먼저예요."},{"title":"timers","remove":["w_timers"],"add":[{"id":"ph0","type":"box","x":44,"y":64,"w":186,"h":40,"size":19,"label":"timers","tone":"red","fill":"hachure"},{"id":"ph3","type":"box","x":44,"y":214,"w":186,"h":40,"size":19,"label":"check"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"setTimeout 콜백","tone":"red","fill":"hachure"},{"id":"o5","type":"text","x":44,"y":488,"size":18,"label":"check: setImmediate"},{"id":"o6","type":"text","x":44,"y":512,"size":18,"tone":"red","label":"timers: setTimeout"}],"note":"close callbacks를 지나 timers 단계에서 0ms 타이머가 돌아요(\"timers: setTimeout\").","guess":{"ask":"이제 루프에 할 일이 남았을까요?","choices":["남았어요","없어요"],"answer":["없어요"]}},{"title":"끝","add":[{"id":"ph0","type":"box","x":44,"y":64,"w":186,"h":40,"size":19,"label":"timers"},{"id":"js","type":"box","x":420,"y":64,"w":180,"h":56,"size":19,"label":"(비었어요)","tone":"gray"},{"id":"o6","type":"text","x":44,"y":512,"size":18,"label":"timers: setTimeout"}],"note":"타이머도, 읽는 중인 파일도, 열린 소켓도 없어요. 할 일이 하나도 없으니 Node 프로세스가 끝나요. 출력 7줄이 위 실행 결과와 같아요."}]}
```
:::

왼쪽은 루프의 단계(위에서 아래로 돌고 다시 위로), 가운데는 JS 스레드와 두 줄, 오른쪽은 스레드 풀이에요. 빨간 곳이 지금 실행 중이고, 노란 칸은 기다리는 일이에요.

## 왜 이렇게 돼요?

1. **네트워크는 스레드 없이 돼요.** 운영체제가 "이 소켓에 데이터가 왔어요"를 알려 주니까, 루프 스레드 하나가 소켓 수천 개를 한꺼번에 기다릴 수 있어요.
2. **파일은 스레드 풀로 가요.** libuv 문서에 따르면 믿고 쓸 만한 비동기 파일 I/O가 플랫폼마다 없어서, 막히는 파일 함수를 다른 스레드에서 불러요. CPU를 오래 쓰는 암호화도 같은 이유로 풀에 보내요.
3. **setImmediate 콜백이 먼저예요.** 읽기 콜백은 poll 단계에서 돌고, 루프는 poll 다음에 check 단계를 지나 timers 단계로 가요. Node 문서도 입출력 콜백 안에서 예약하면 setImmediate 콜백이 늘 먼저라고 해요. Node 20(libuv 1.45)부터 timers 단계는 각 바퀴에서 poll 다음에 돌아요.
4. **nextTick 큐는 단계가 아니에요.** Node 문서는 nextTick 큐를 단계와 상관없이 지금 작업이 끝난 직후에 처리한다고 설명해요. 그래서 다음 단계로 가기 전에 먼저 돌아요.

## 이럴 땐 조심해요

**스레드 풀이 막히면 상관없는 일도 기다려요.** 아래 코드는 같은 파일을 스레드 풀 크기만 바꿔 두 번 다시 실행해요. 무거운 해시(pbkdf2)를 먼저 맡기고 파일 읽기를 맡겨요.

```js
const { execFileSync } = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");

if (process.env.ROLE === "child") {
  const done = [];
  crypto.pbkdf2("pw", "salt", 1000000, 32, "sha256", () => done.push("해시"));
  fs.readFile(__filename, () => done.push("파일 읽기"));
  process.on("exit", () => console.log(`스레드 ${process.env.UV_THREADPOOL_SIZE}개: ${done.join(" → ")}`));
} else {
  for (const n of ["1", "4"]) {
    const env = { ...process.env, ROLE: "child", UV_THREADPOOL_SIZE: n };
    process.stdout.write(execFileSync(process.execPath, [__filename], { env }));
  }
}
```

실행 결과

```text
스레드 1개: 해시 → 파일 읽기
스레드 4개: 파일 읽기 → 해시
```

- 스레드가 하나면 파일 읽기는 해시가 끝날 때까지 줄을 서요. 해시 요청이 스레드 4개를 다 차지하면 기본 설정에서도 똑같은 일이 생겨요. Node 문서는 프로세스 안에서 process.env 객체로 크기를 바꾸는 건 보장되지 않는다고 하니, 시작할 때 환경 변수로 줘요.
- **JS 스레드를 막는 일**: fs.readFileSync 함수, 큰 JSON.parse 호출, 무거운 반복문은 스레드 풀이 아니라 JS 스레드에서 돌아요. 그동안 모든 요청이 멈춰요.
- **nextTick 굶김**: nextTick 콜백 안에서 계속 process.nextTick 함수를 부르면 루프가 poll 단계로 못 가요(Node 문서). 보통은 setImmediate 함수가 안전해요.

::: fold
**Python을 안다면**

asyncio도 소켓은 운영체제 알림으로 기다리고, 막히는 일은 asyncio.to_thread 함수(3.9+)로 스레드 풀에 넘겨요. 다른 점은, Node는 fs 작업을 **알아서** 풀에 보내지만 Python의 파일 함수는 막히는 함수라 직접 넘겨야 한다는 거예요.

```python
import asyncio, time

def blocking_read(i):
    time.sleep(0.1)          # 파일 읽기처럼 스레드를 막는 일
    return i

async def main():
    t = time.perf_counter()
    await asyncio.gather(*(asyncio.to_thread(blocking_read, i) for i in range(8)))
    print("to_thread로 8개, 0.4초 미만:", time.perf_counter() - t < 0.4)
    t = time.perf_counter()
    for i in range(8):
        blocking_read(i)     # 루프 스레드에서 바로 부르면 하나씩
    print("루프에서 직접 8개, 0.8초 이상:", time.perf_counter() - t >= 0.8)

asyncio.run(main())
```

실행 결과

```text
to_thread로 8개, 0.4초 미만: True
루프에서 직접 8개, 0.8초 이상: True
```
:::

## 스스로 확인해 봐요

::: check
JS 스레드가 하나인데 HTTP 요청 1,000개를 동시에 기다릴 수 있는 이유는 뭘까요?

소켓은 스레드가 아니라 운영체제 알림(epoll, kqueue)으로 기다려요. 루프 스레드는 poll 단계에서 준비된 소켓의 콜백만 실행해요.
:::

::: check
pbkdf2 요청이 몰린 서버에서 fs.readFile 함수가 느려지는 이유를 그림의 스레드 풀 칸으로 설명해 보세요.

둘 다 크기 4인 같은 스레드 풀을 써요. 해시가 스레드 넷을 모두 차지하면 파일 읽기는 풀의 줄에서 차례를 기다려요.
:::

::: check
안 보고 다시 그려 보기: 단계 다섯 칸과 nextTick 큐, 마이크로태스크 큐를 그리고, 읽기 콜백 안에서 예약한 네 가지가 찍히는 순서를 맞혀 보세요.

nextTick → Promise(콜백이 끝난 직후) → setImmediate(poll 다음 check) → setTimeout(close 다음 timers) 순서예요.
:::
