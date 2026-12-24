---
{
  "title": "이벤트 루프",
  "titleEn": "Event Loop · Task · Microtask",
  "summary": "태스크 하나를 끝낼 때마다 마이크로태스크 큐를 다 비우고 다음 태스크로 넘어가요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["event-loop","async","queue"],
  "links": [
    {"to":"algorithms/queue-deque","kind":"builds_on","reason":"태스크 큐와 마이크로태스크 큐는 모두 먼저 넣은 것을 먼저 꺼내는 FIFO 큐예요. 이벤트 루프는 이 두 큐 중 어느 쪽을 먼저 비우는지에 대한 규칙이에요."},
    {"to":"algorithms/recursion-call-stack","kind":"builds_on","reason":"이벤트 루프는 호출 스택이 완전히 비었을 때만 큐에서 다음 일을 꺼내요. 스택이 언제 비는지 알아야 콜백이 언제 도는지 보여요."},
    {"to":"javascript/callback-promise-async","kind":"then","reason":"Promise의 then 콜백과 await 뒤 코드는 마이크로태스크로 실행돼요. 이 페이지의 두 큐 규칙이 async 함수의 실행 순서를 정해요."},
    {"to":"javascript/nodejs-libuv","kind":"then","reason":"Node는 같은 마이크로태스크 규칙 위에 libuv의 단계(timers, poll, check)를 더해요. 브라우저의 '태스크 큐' 그림을 단계별 큐로 나눈 거예요."},
    {"to":"javascript/browser-rendering","kind":"related","reason":"브라우저는 화면 갱신도 이벤트 루프의 태스크로 끼워 넣어요. 긴 태스크가 스택을 붙잡으면 그동안 렌더링이 돌 수 없어 화면이 멈춰요."},
    {"to":"python/gil-concurrency","kind":"contrasts","reason":"asyncio도 스레드 하나로 이벤트 루프를 돌리지만, 준비된 콜백을 FIFO 큐 하나에 넣어요. JavaScript처럼 마이크로태스크가 앞질러 가는 두 단계 우선순위는 없어요."}
  ],
  "sources": [
    {"title":"HTML Standard — §8.1.7 Event loops (8.1.7.3 Processing model, perform a microtask checkpoint)","url":"https://html.spec.whatwg.org/multipage/webappapis.html#event-loops","publisher":"WHATWG","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §9.5 Jobs and Host Operations to Enqueue Jobs","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"},
    {"title":"JavaScript execution model","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Using microtasks in JavaScript with queueMicrotask()","url":"https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Node.js Timers — setTimeout (delay less than 1 is set to 1)","url":"https://nodejs.org/api/timers.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"asyncio — Event Loop","url":"https://docs.python.org/3/library/asyncio-eventloop.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`setTimeout(f, 0)` 호출은 "0밀리초 뒤에 f를 불러 줘"라는 뜻이에요. 그런데 왜 그 뒤에 적은 Promise 콜백이 f보다 먼저 돌까요?

브라우저의 JavaScript는 일꾼 하나(스레드 하나)로 돌아요. 클릭 처리, 타이머, 네트워크 응답, 화면 그리기가 모두 이 일꾼 하나를 나눠 써야 해요. 응답을 기다리는 동안 일꾼이 멈춰 서 있으면 화면도 멈추죠. 그래서 "기다리는 일"은 브라우저나 운영체제에 맡기고, 끝나면 **할 일(콜백)을 줄에 세워 뒀다가** 일꾼이 비면 하나씩 꺼내 실행해요. 이 꺼내는 규칙이 이벤트 루프예요.

규칙을 알면 `setTimeout(f, 0)` 호출이 왜 Promise보다 늦는지, 무거운 반복문 하나가 왜 클릭과 화면을 함께 얼리는지 설명할 수 있어요.

## 이름부터 알고 가요

- **스레드(thread)**: 코드를 한 줄씩 실행하는 일꾼이에요. 웹 페이지의 JavaScript는 이 일꾼 하나(메인 스레드)에서 돌아서, 한 순간에 한 가지 일만 해요.
- **콜백(callback)**: "나중에 이걸 불러 줘" 하고 넘기는 함수예요.
- **호출 스택(call stack)**: 지금 실행 중인 함수들이 쌓인 곳이에요. 명세 이름은 실행 컨텍스트 스택(execution context stack)이에요.
- **태스크(task)**: 이벤트 루프가 한 번에 하나씩 꺼내 실행하는 일이에요. 스크립트 전체 실행, 타이머 콜백, 클릭 같은 이벤트 처리가 태스크예요. 흔히 매크로태스크(macrotask)라고도 부르지만 표준 용어는 task예요.
- **태스크 큐(task queue)**: 태스크가 기다리는 줄이에요. 큐(queue)는 먼저 선 것이 먼저 나가는 줄(FIFO)이고요. 브라우저는 출처(타이머, 사용자 입력 등)마다 큐를 여러 개 두고, 어느 큐에서 꺼낼지는 브라우저가 정해요.
- **마이크로태스크(microtask)**: Promise의 then 콜백, `queueMicrotask` 함수에 넘긴 콜백, await 뒤 코드가 여기에 들어가요. JavaScript 명세(ECMAScript)는 잡(Job)이라고 불러요.
- **마이크로태스크 체크포인트(microtask checkpoint)**: 마이크로태스크 큐가 빌 때까지 하나씩 꺼내 실행하는 단계예요. **실행하는 도중에 새로 들어온 것까지** 다 처리해요.
- **끝까지 실행(run-to-completion)**: 태스크나 마이크로태스크 하나가 시작되면, 중간에 다른 JavaScript가 끼어들지 않고 끝까지 돌아요.
- **이벤트 루프(event loop)**: "태스크 하나 실행 → 마이크로태스크 전부 실행 → 다음 태스크"를 끝없이 되풀이하는 규칙이에요.

비유하면 **직원이 한 명뿐인 가게**예요. 손님(태스크) 한 명을 끝까지 응대하고, 그 손님이 남긴 "바로 이어서 할 일" 메모(마이크로태스크)를 전부 처리한 뒤에야 다음 손님을 불러요. 메모가 메모를 낳아도 다 처리할 때까지 다음 손님은 기다려요.

## 처음엔 이렇게 생겼어요

```js
console.log("A");
setTimeout(() => {
  console.log("T1");
  Promise.resolve().then(() => console.log("T1-micro"));
}, 0);
setTimeout(() => console.log("T2"), 0);
Promise.resolve()
  .then(() => console.log("M1"))
  .then(() => console.log("M3"));
queueMicrotask(() => console.log("M2"));
console.log("B");
```

처음 보는 문법을 풀어 볼게요.

- `console.log("A")` 호출은 A를 한 줄 찍어요.
- `() => { … }` 모양은 화살표 함수(arrow function)예요. 이름 없는 함수를 짧게 쓰는 방법이에요.
- `setTimeout(함수, 0)` 호출은 타이머를 걸어요. 함수를 지금 부르지 않고, 0밀리초가 지나면 태스크로 실행하라고 맡겨요.
- `Promise.resolve()` 호출은 이미 결과가 정해진(이행된) Promise를 만들어요. Promise는 "나중에 정해지는 결과"를 담는 객체예요(다음 페이지에서 자세히 봐요).
- `.then(함수)` 호출은 "이 Promise의 결과가 정해지면 이 함수를 불러 줘"라고 등록해요. then은 새 Promise를 돌려줘서 `.then(…).then(…)`처럼 이어 붙일 수 있어요.
- `queueMicrotask(함수)` 호출은 함수를 마이크로태스크 큐에 바로 넣어요.

찍히는 순서를 먼저 맞혀 보세요. 그다음에 상자를 열어 확인해요.

::: fold
**실행 결과 (맞혀 본 뒤에 열어 보세요)**

```text
A
B
M1
M2
M3
T1
T1-micro
T2
```

Node 26.3.0에서 3번 실행해 모두 같았어요.
:::

시작 직전에는 스크립트 전체가 첫 번째 태스크로 스택에 올라가 있고, 두 큐는 비어 있어요.

| 호출 스택 | 태스크 큐 | 마이크로태스크 큐 | 출력 |
|---|---|---|---|
| 스크립트 전체 | 비어 있음 | 비어 있음 | 없음 |

## 한 칸씩 따라가 봐요

규칙은 하나예요. **태스크 하나를 끝까지 실행해요 → 스택이 비면 마이크로태스크 큐를 완전히 비워요 → 다음 태스크 하나를 꺼내요.** 마이크로태스크가 남아 있는 한 다음 태스크는 시작하지 않아요.

::: sketch
```json
{"caption":"스크립트, 마이크로태스크, 태스크가 차례로 실행되며 A B M1 M2 M3 T1 T1-micro T2가 찍히는 과정","kind":"frames","width":720,"height":420,"frames":[{"title":"시작 직전","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"label":"스크립트 시작 직전"},{"id":"box_stack","type":"box","x":24,"y":64,"w":200,"h":238},{"id":"head_stack","type":"text","x":38,"y":86,"size":18,"label":"호출 스택"},{"id":"box_micro","type":"box","x":252,"y":64,"w":216,"h":238},{"id":"head_micro","type":"text","x":266,"y":86,"size":18,"label":"마이크로태스크 큐"},{"id":"box_tasks","type":"box","x":496,"y":64,"w":200,"h":238},{"id":"head_tasks","type":"text","x":510,"y":86,"size":18,"label":"태스크 큐 (타이머)"},{"id":"j_script","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"스크립트 전체","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: (아직 없음)"}],"note":"스크립트 전체가 첫 번째 태스크로 호출 스택에 올라가 있어요. 두 큐는 비어 있고, 아직 아무것도 찍히지 않았어요.","guess":{"ask":"setTimeout(…, 0)을 부르면 콜백은 언제 실행될까요?","choices":["그 자리에서 바로","나중에 태스크로"],"answer":["나중에 태스크로"]}},{"title":"A, 타이머 둘","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"A\"); setTimeout(…, 0) ×2"},{"id":"j_T1","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"label":"T1","tone":"yellow","fill":"solid"},{"id":"j_T2","type":"box","x":512,"y":162,"w":168,"h":40,"size":20,"label":"T2","tone":"yellow","fill":"solid"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A"}],"note":"A를 찍어요. setTimeout 두 번은 콜백을 바로 부르지 않고 **타이머에 맡겨요**(오른쪽 칸). 시간이 되면 T1, T2가 태스크로 실행될 차례를 기다려요."},{"title":"then 체인","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"Promise.resolve().then(M1).then(M3)"},{"id":"j_M1","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M1","tone":"yellow","fill":"solid"},{"id":"j_T1","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"label":"T1","tone":"yellow","fill":"hachure"},{"id":"j_T2","type":"box","x":512,"y":162,"w":168,"h":40,"size":20,"label":"T2","tone":"yellow","fill":"hachure"},{"id":"wait_M3","type":"text","x":252,"y":326,"size":18,"label":"기다림: M3 (M1 끝나면 줄 서요)"}],"note":"Promise.resolve()는 이미 이행된 Promise라 **M1은 바로 마이크로태스크 큐**에 들어가요. M3는 M1이 끝나야 정해지는 Promise에 걸려 있어서 아직 큐에 없어요.","guess":{"ask":"스크립트가 끝나면 다음에 실행되는 것은?","choices":["T1","M1","M2"],"answer":["M1"]}},{"title":"스크립트 끝","remove":["j_script"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"queueMicrotask(M2); console.log(\"B\")"},{"id":"j_M1","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M1","tone":"yellow","fill":"hachure"},{"id":"j_M2","type":"box","x":276,"y":162,"w":168,"h":40,"size":20,"label":"M2","tone":"yellow","fill":"solid"},{"id":"empty_stack","type":"text","x":74,"y":266,"size":18,"label":"(비었어요)"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A B"}],"note":"M2가 큐 뒤에 서고, B를 찍고, 스크립트가 끝나 ==호출 스택이 비었어요==. 이제 다음 태스크(T1)보다 마이크로태스크 큐를 먼저 비워요.","guess":{"ask":"M1이 끝난 뒤 마이크로태스크 큐는?","choices":["[M2]","[M2, M3]","[M3, M2]"],"answer":["[M2, M3]"]}},{"title":"M1","remove":["empty_stack","wait_M3"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"마이크로태스크 M1 실행"},{"id":"j_M1","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"M1","tone":"red","fill":"hachure"},{"id":"j_M2","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M2","tone":"yellow","fill":"hachure"},{"id":"j_M3","type":"box","x":276,"y":162,"w":168,"h":40,"size":20,"label":"M3","tone":"yellow","fill":"solid"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A B M1"}],"note":"M1이 스택에 올라가 M1을 찍어요. M1이 끝나면 그 then이 돌려준 Promise가 이행돼서 **M3가 큐 맨 뒤**에 들어와요."},{"title":"M2","remove":["j_M1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"마이크로태스크 M2 실행"},{"id":"j_M2","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"M2","tone":"red","fill":"hachure"},{"id":"j_M3","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"M3","tone":"yellow","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A B M1 M2"}],"note":"M2를 실행해요. 큐는 먼저 선 것부터 나가니까 M2가 M3보다 먼저예요."},{"title":"M3","remove":["j_M2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"마이크로태스크 M3 실행"},{"id":"j_M3","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"M3","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A B M1 M2 M3"}],"note":"도중에 들어온 M3까지 실행해요. 체크포인트는 ==큐가 완전히 빌 때까지== 돌아요. 이제야 태스크 차례예요.","guess":{"ask":"T1이 실행되는 동안 새로 줄 서는 것은?","choices":["T1-micro","T2","없어요"],"answer":["T1-micro"]}},{"title":"T1","remove":["j_M3"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"태스크 T1 실행"},{"id":"j_T1","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"T1","tone":"red","fill":"hachure"},{"id":"j_T1-micro","type":"box","x":276,"y":112,"w":168,"h":40,"size":20,"label":"T1-micro","tone":"yellow","fill":"solid"},{"id":"j_T2","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"label":"T2","tone":"yellow","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A B M1 M2 M3 T1"}],"note":"태스크 T1을 실행해요. T1이 Promise를 만들어 **T1-micro가 마이크로태스크 큐**에 들어와요. T2는 아직 태스크 큐에서 기다려요.","guess":{"ask":"T1이 끝나면 다음은?","choices":["T2","T1-micro"],"answer":["T1-micro"]}},{"title":"T1-micro","remove":["j_T1"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"마이크로태스크 T1-micro 실행"},{"id":"j_T1-micro","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"T1-micro","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A B M1 M2 M3 T1 T1-micro"}],"note":"T1이 끝나 스택이 비었으니, T2보다 먼저 ==마이크로태스크 T1-micro==를 실행해요. 태스크 하나가 끝날 때마다 체크포인트가 있어요."},{"title":"T2","remove":["j_T1-micro"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"태스크 T2 실행"},{"id":"j_T2","type":"box","x":40,"y":246,"w":168,"h":40,"size":20,"label":"T2","tone":"red","fill":"hachure"},{"id":"out","type":"text","x":24,"y":392,"size":20,"tone":"blue","label":"출력: A B M1 M2 M3 T1 T1-micro T2"}],"note":"마지막 태스크 T2를 실행해요. 할 일이 모두 없어서 Node 프로세스는 끝나요. 브라우저라면 다음 이벤트를 기다려요."}]}
```
:::

빨간 칸은 지금 스택에서 실행 중인 일, 노란 칸은 큐에서 기다리는 일이에요. 노란 칸이 진하게 칠해져 있으면 이번에 새로 줄을 선 거예요. 큐는 위가 맨 앞이에요. 마지막 그림의 출력 줄이 위 접힌 상자의 실행 결과와 같아요.

## 왜 이렇게 돼요?

1. **스레드가 하나인 이유**: 화면을 이루는 문서 구조(DOM)는 여러 스레드가 동시에 고치도록 만들어지지 않았어요. 한 스레드에서 한 번에 한 일만 하면, 잠금(lock) 없이도 "내 함수가 도는 동안 아무도 객체를 바꾸지 않아요"가 보장돼요.
2. **콜백을 줄 세우는 이유**: 지금 도는 코드가 끝나기 전에 콜백이 끼어들면 그 보장이 깨져요. 그래서 콜백은 늘 큐에서 기다렸다가 스택이 빌 때 실행돼요.
3. **마이크로태스크 큐가 따로 있는 이유**: Promise 결과를 받는 쪽은 "지금 일이 끝나자마자, 다른 이벤트나 화면 갱신보다 먼저" 이어서 처리되기를 원해요. 태스크 큐 뒤에 줄 세우면 그 사이에 클릭 처리나 렌더링이 끼어들어, 상태가 반쯤 바뀐 화면이 보일 수 있어요. 그래서 HTML 표준은 태스크가 끝날 때마다 마이크로태스크 체크포인트를 돌아요(§8.1.7.3).
4. **새로 들어온 것까지 비우는 이유**: then 체인(M1 → M3)은 앞 단계가 끝나야 다음 단계가 큐에 들어가요. 체인 전체를 다른 태스크보다 먼저 끝내려면 "빌 때까지" 돌아야 해요.

```mermaid
flowchart LR
  T["태스크 하나 꺼내 실행"] --> E{"호출 스택이 비었나"}
  E --> M["마이크로태스크 큐를 빌 때까지 실행"]
  M --> R{"렌더링할 때인가 (브라우저)"}
  R -->|"예"| D["렌더링 갱신이 태스크로 들어옴"]
  R -->|"아니오"| T
  D --> T
```

::: why
"태스크는 하나씩, 마이크로태스크는 빌 때까지", 이 비대칭 하나가 순서를 정해요. 그래서 0ms 타이머(태스크)는 이미 줄 선 Promise 콜백(마이크로태스크)을 절대 앞지르지 못해요.
:::

## 이럴 땐 조심해요

**긴 동기 코드는 모든 것을 막아요.** 아래에서 0ms 타이머는 200ms짜리 반복이 끝날 때까지 기다렸어요. `Date.now()` 호출은 지금 시각을 밀리초로 돌려주고, `while (조건) {}` 반복문은 조건이 참인 동안 아무것도 안 하며 돌아요.

```js
const start = Date.now();
setTimeout(() => {
  const waited = Date.now() - start;
  console.log("setTimeout 0이 실제로 기다린 시간 >= 200ms:", waited >= 200);
}, 0);
while (Date.now() - start < 200) {}   // 200ms 동안 호출 스택을 붙잡음
console.log("동기 반복 끝");
```

실행 결과

```text
동기 반복 끝
setTimeout 0이 실제로 기다린 시간 >= 200ms: true
```

**마이크로태스크는 태스크를 굶길 수 있어요.** 마이크로태스크가 계속 다음 마이크로태스크를 넣으면, 그 줄이 끝날 때까지 타이머는 실행되지 않아요. 끝없이 넣으면 페이지가 영영 멈춰요.

```js
let n = 0;
setTimeout(() => console.log("타이머 실행, 그때까지 처리한 마이크로태스크:", n), 0);
function again() { if (++n < 100000) queueMicrotask(again); }
queueMicrotask(again);
```

실행 결과

```text
타이머 실행, 그때까지 처리한 마이크로태스크: 100000
```

- **0ms는 0ms가 아니에요**: HTML 표준은 setTimeout이 5단계보다 깊게 중첩되면 4ms 미만을 4ms로 올려요. Node도 1보다 작은 지연을 1ms로 바꿔요.
- **브라우저 렌더링**: 현재 HTML 표준은 렌더링할 때가 오면 "렌더링 갱신"을 태스크로 큐에 넣어요. 그래서 긴 태스크가 끝나기 전에는 화면이 그려지지 않고, 렌더링 전에는 마이크로태스크가 늘 먼저 끝나요.
- **명세와 실행 환경의 분담**: JavaScript 명세는 Promise 잡을 큐에 넣는 것(HostEnqueuePromiseJob)까지만 정해요. 태스크와 루프 자체는 실행 환경(호스트, host: 브라우저의 HTML 표준, Node)이 정해요. 그래서 Node에는 `process.nextTick`, `setImmediate` 같은 추가 규칙이 있어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**태스크 (가게의 손님)**

타이머 콜백, 클릭 처리, 스크립트 전체가 여기에 들어가요. 루프가 한 바퀴에 **하나만** 꺼내요. 하나가 끝나면 다음으로 넘어가기 전에 마이크로태스크를 먼저 챙겨요.
:::
::: col
**마이크로태스크 (손님이 남긴 메모)**

then 콜백, await 뒤 코드, queueMicrotask 콜백이 여기에 들어가요. 스택이 빌 때마다 **빌 때까지 전부** 실행해요. 그래서 먼저 등록된 타이머도 앞질러요.
:::
::::

일상에서는 엘리베이터와 비슷해요. 한 층(태스크)에서 문이 열리면 그 층에서 탈 사람(마이크로태스크)은 줄이 끝날 때까지 다 태우고, 그다음에야 다음 층으로 가요.

::: fold
**Python을 안다면**

Python asyncio도 스레드 하나로 이벤트 루프를 돌려요. 다만 준비된 콜백 큐가 하나뿐이에요.

```python
import asyncio

async def main():
    loop = asyncio.get_running_loop()
    print("A")
    loop.call_later(0, lambda: print("T1 (call_later 0)"))
    loop.call_soon(lambda: print("S1 (call_soon)"))
    fut = loop.create_future()
    fut.add_done_callback(lambda f: print("F1 (future 콜백)"))
    loop.call_soon(lambda: print("S2 (call_soon)"))
    fut.set_result(None)            # 콜백은 이 순간 ready 큐 '뒤'에 붙는다
    print("B")
    await asyncio.sleep(0.01)

asyncio.run(main())
```

실행 결과

```text
A
B
S1 (call_soon)
S2 (call_soon)
F1 (future 콜백)
T1 (call_later 0)
```

- Future가 끝나면 콜백을 `call_soon` 방식으로 **같은 FIFO 큐 뒤에** 넣어요. 그래서 먼저 줄 선 S2가 F1보다 먼저 돌아요. JavaScript라면 Promise 콜백(F1에 해당)이 마이크로태스크라서 앞질렀을 거예요.
- 타이머(`call_later`)는 따로 시간 순서로 모아 두었다가, 시간이 되면 같은 큐로 옮겨요.
- 이벤트 루프가 눈에 보이는 객체예요(`asyncio.run`, `get_running_loop`). JavaScript의 루프는 실행 환경에 숨어 있어요.
- 두 언어 모두 "한 번에 하나, 콜백은 끝까지 실행"이라, 공유 객체에 잠금이 필요 없는 점은 같아요.
:::

## 스스로 확인해 봐요

::: check
처음 예제에서 M2가 M3보다 먼저 찍히는 이유를 "언제 큐에 들어갔나"로 설명해 보세요.

M2는 스크립트가 도는 중에 바로 큐에 들어갔고, M3는 M1이 실행되어 앞 Promise가 이행된 뒤에야 들어갔어요. 큐는 먼저 선 것이 먼저 나가니까 M2가 먼저예요.
:::

::: check
T1 안에서 만든 T1-micro가 T2보다 먼저인 이유는 뭘까요?

태스크 하나(T1)가 끝나 스택이 비면, 다음 태스크(T2)로 가기 전에 마이크로태스크 체크포인트를 돌기 때문이에요.
:::

::: check
안 보고 "스택 / 마이크로태스크 큐 / 태스크 큐" 세 칸을 그려서 `setTimeout(a); queueMicrotask(b); Promise.resolve().then(c); console.log("d")` 코드의 출력 순서를 맞혀 보세요(a, b, c는 자기 이름을 찍는 함수예요).

d(동기 코드) → b → c(마이크로태스크, 들어간 순서대로) → a(태스크) 순서예요. 답은 d b c a예요.
:::

::: check
버튼 클릭 핸들러 안에서 0부터 10억까지 더하는 반복문을 돌리면, 그동안 화면 갱신이 왜 멈출까요?

클릭 처리 태스크가 끝날 때까지 스택이 비지 않고, 렌더링 갱신도 큐에서 기다리는 태스크라서 그 뒤에야 실행되기 때문이에요.
:::
