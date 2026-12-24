---
{
  "title": "실행 순서 맞히기",
  "titleEn": "setTimeout 0 vs Promise.then · Execution Order",
  "summary": "동기 코드, nextTick, 마이크로태스크, 태스크 규칙 여섯 줄로 출력 순서를 맞히고 node로 확인해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["event-loop","promise","quiz"],
  "links": [
    {"to":"javascript/event-loop","kind":"builds_on","reason":"실행 순서 문제는 모두 '태스크 하나 → 마이크로태스크 전부 → 다음 태스크'라는 이벤트 루프 규칙 하나로 풀려요. 이 퀴즈는 그 규칙을 손으로 돌려 보는 연습이에요."},
    {"to":"javascript/nodejs-libuv","kind":"then","reason":"process.nextTick과 setImmediate가 끼는 문제는 Node의 nextTick 큐와 libuv 단계(poll 다음 check) 순서를 알아야 풀려요. 퀴즈를 풀다 막히면 libuv 단계 그림을 보세요."},
    {"to":"algorithms/queue-deque","kind":"related","reason":"같은 큐 안에서는 넣은 순서대로 나와요. 출력 순서를 맞히는 일은 결국 '누가 언제 어느 FIFO 큐에 들어갔나'를 적어 보는 일이라 큐의 성질이 바탕이에요."}
  ],
  "sources": [
    {"title":"Using microtasks in JavaScript with queueMicrotask()","url":"https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"The Node.js Event Loop (setImmediate() vs setTimeout(), process.nextTick())","url":"https://nodejs.org/learn/asynchronous-work/event-loop-timers-and-nexttick","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Node.js — Process: process.nextTick(), When to use queueMicrotask() vs. process.nextTick()","url":"https://nodejs.org/api/process.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Faster async functions and promises","url":"https://v8.dev/blog/fast-async","publisher":"V8 project","kind":"article","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §27.5.2.2 NewPromiseResolveThenableJob","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

setTimeout으로 0밀리초 뒤에 부르라고 한 함수와 Promise의 then 콜백, 어느 쪽이 먼저 돌까요? 면접에 단골로 나오는 문제지만, 실제로는 "값을 바꿨는데 다음 줄에서 왜 옛 값이 보이지?", "로딩 표시가 왜 안 뜨지?" 같은 버그를 읽는 힘이에요.

외운 답으로는 문제가 조금만 바뀌어도 막혀요. 여기서는 **규칙 여섯 줄로 손으로 따라가 보고**, node로 실제 출력을 확인하는 연습을 해요.

## 이름부터 알고 가요

- **동기 코드(synchronous code)**: 지금 도는 태스크 안에서 바로 실행되는 줄이에요.
- **태스크(task)**: 이벤트 루프가 한 번에 하나씩 꺼내 실행하는 일이에요. setTimeout·setInterval 콜백, 입출력(I/O) 콜백, Node의 setImmediate 콜백이 여기에 들어가요.
- **마이크로태스크(microtask)**: then·catch·finally 콜백, await 뒤 코드, queueMicrotask 함수에 넘긴 콜백이에요. 태스크 하나가 끝날 때마다 큐가 빌 때까지 전부 실행돼요.
- **process.nextTick**: Node에만 있는 별도 큐예요. CommonJS 파일에서는 지금 작업이 끝나면 **마이크로태스크보다도 먼저** 돌아요.
- **실행자(executor)**: `new Promise(함수)` 호출에 넘기는 함수예요. Promise를 만드는 순간 동기로 실행돼요.

비유하면 **은행 창구**예요. 지금 손님(동기 코드)을 끝까지 처리하고, 그 손님이 남긴 급한 메모(마이크로태스크)를 다 처리한 뒤에야 번호표를 뽑은 다음 손님(태스크)을 불러요.

## 한 칸씩 따라가 봐요

예측 규칙이에요.

1. 동기 코드를 위에서 아래로 끝까지 실행해요. new Promise의 실행자도 동기예요.
2. async 함수는 **첫 await까지** 동기로 돌아요. await 뒤는 마이크로태스크예요.
3. then 콜백은 **그 Promise가 처리될 때** 큐에 들어가요. 체인의 다음 then은 앞 then이 끝나야 들어가요.
4. 스택이 비면 마이크로태스크 큐를 **빌 때까지** 실행해요. Node의 CommonJS에서는 nextTick 큐가 그보다 먼저예요.
5. 그다음 태스크 하나를 꺼내요. 끝나면 다시 4번이에요.
6. Node에서 setTimeout과 setImmediate는 **어디서 불렀는지**에 따라 순서가 달라요(아래 "조심해요" 참고).

몸풀기 문제예요. 찍히는 순서를 먼저 맞혀 보세요.

```js
console.log(1);
setTimeout(() => console.log(2), 0);
new Promise((resolve) => { console.log(3); resolve(); })
  .then(() => console.log(4));
console.log(5);
```

실행 결과

```text
1
3
5
4
2
```

::: sketch
```json
{"caption":"1 3 5 4 2가 찍히는 과정: 동기 코드, 마이크로태스크, 태스크 순서","kind":"frames","width":720,"height":420,"frames":[{"title":"시작 직전","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"mute","label":"시작 직전"},{"id":"box_stack","type":"box","x":24,"y":64,"w":200,"h":200},{"id":"head_stack","type":"text","x":38,"y":86,"size":18,"label":"호출 스택"},{"id":"box_micro","type":"box","x":252,"y":64,"w":216,"h":200},{"id":"head_micro","type":"text","x":266,"y":86,"size":18,"label":"마이크로태스크 큐"},{"id":"box_tasks","type":"box","x":496,"y":64,"w":200,"h":200},{"id":"head_tasks","type":"text","x":510,"y":86,"size":18,"label":"태스크 큐 (타이머)"},{"id":"s_script","type":"box","x":40,"y":208,"w":168,"h":40,"size":20,"tone":"red","fill":"hachure","label":"스크립트 전체"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"출력: (아직 없음)"}],"note":"스크립트 전체가 첫 태스크로 호출 스택에 올라가 있어요. 두 큐는 비어 있어요. 노란 칸은 줄 서서 기다리는 일, 빨간 칸은 지금 도는 일이에요."},{"title":"1, 타이머","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(1); setTimeout(…, 0);"},{"id":"t_log2","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"tone":"yellow","fill":"solid","label":"log 2"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"규칙 1: 동기 코드는 위에서 아래로 끝까지"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"출력: 1"}],"note":"1을 찍어요. setTimeout은 콜백을 바로 부르지 않고 타이머에 맡겨서, 콜백(log 2)이 ==태스크 큐==에 줄을 서요.","guess":{"ask":"3은 언제 찍힐까요?","choices":["지금 바로","스크립트가 끝난 뒤"],"answer":["지금 바로"]}},{"title":"new Promise","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"new Promise((resolve) => { log(3); resolve(); }).then(…)"},{"id":"m_log4","type":"box","x":268,"y":112,"w":184,"h":40,"size":20,"tone":"yellow","fill":"solid","label":"log 4"},{"id":"t_log2","type":"box","x":512,"y":112,"w":168,"h":40,"size":20,"tone":"yellow","fill":"hachure","label":"log 2"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"규칙 1·3: 실행자는 동기, resolve된 뒤 then은 큐로"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"출력: 1 3"}],"note":"new Promise에 넘긴 실행자 함수는 **그 자리에서 동기로** 돌아서 3을 찍어요. resolve 함수가 이미 불렸으니 then 콜백(log 4)은 바로 ==마이크로태스크 큐==에 들어가요."},{"title":"5, 스크립트 끝","remove":["s_script"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(5);"},{"id":"empty","type":"text","x":74,"y":228,"size":18,"tone":"mute","label":"(비었어요)"},{"id":"m_log4","type":"box","x":268,"y":112,"w":184,"h":40,"size":20,"tone":"yellow","fill":"hachure","label":"log 4"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"규칙 4: 스택이 비면 마이크로태스크부터"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"출력: 1 3 5"}],"note":"5를 찍고 스크립트가 끝나 호출 스택이 비었어요. 이제 태스크(2)보다 **마이크로태스크(4)를 먼저** 비워요.","guess":{"ask":"스택이 빈 지금, 먼저 도는 것은?","choices":["log 2","log 4"],"answer":["log 4"]}},{"title":"마이크로태스크 4","remove":["empty","m_log4"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"마이크로태스크 실행: log 4"},{"id":"s_log4","type":"box","x":40,"y":208,"w":168,"h":40,"size":20,"tone":"red","fill":"hachure","label":"log 4"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"규칙 4: 마이크로태스크 큐를 빌 때까지"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"출력: 1 3 5 4"}],"note":"마이크로태스크 log 4를 실행해 4를 찍어요. 마이크로태스크 큐가 비었으니 이제야 태스크 차례예요.","guess":{"ask":"다음에 찍히는 숫자는?","choices":["2","끝이에요"],"answer":["2"]}},{"title":"태스크 2","remove":["s_log4","t_log2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"태스크 실행: log 2"},{"id":"s_log2","type":"box","x":40,"y":208,"w":168,"h":40,"size":20,"tone":"red","fill":"hachure","label":"log 2"},{"id":"rule","type":"text","x":24,"y":300,"size":19,"tone":"blue","label":"규칙 5: 그다음 태스크 하나"},{"id":"out","type":"text","x":24,"y":384,"size":22,"tone":"blue","label":"출력: 1 3 5 4 2"}],"note":"태스크 log 2를 실행해 2를 찍어요. 최종 출력은 ==1 3 5 4 2==예요. node로 ES 모듈과 CommonJS에서 각각 5번 돌려도 같았어요."}]}
```
:::

왼쪽은 호출 스택, 가운데는 마이크로태스크 큐, 오른쪽은 태스크 큐예요. 큐는 위가 맨 앞이고, 진한 노란 칸은 이번에 새로 줄을 선 일이에요. 파란 줄은 이번에 쓴 규칙이에요.

## 이럴 땐 조심해요

- **setTimeout 0과 setImmediate**: 메인 모듈에서 부르면 Node 문서는 둘의 순서가 **보장되지 않는다**고 해요(프로세스 성능에 따라 달라요). 이 기계에서는 20번 모두 timeout이 먼저였지만, 그걸 믿으면 안 돼요. I/O 콜백 안에서 부르면 poll 단계 바로 다음이 check 단계라 **늘 immediate가 먼저**예요(아래 세 번째 문제).
- **브라우저에는 nextTick과 setImmediate가 없어요.** 같은 문제를 브라우저에서 풀 때는 규칙 4·6에서 Node 부분을 빼요.
- **ES 모듈에서는 nextTick이 뒤로 밀려요.** Node 문서에 따르면 ES 모듈은 이미 마이크로태스크 큐를 처리하는 중에 평가돼서, 마이크로태스크가 nextTick보다 먼저 돌아요. 같은 세 줄을 .cjs와 .mjs 파일로 돌려 봤어요.

```js
const { writeFileSync } = require("node:fs");
const { execFileSync } = require("node:child_process");
const code = `Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("sync");`;
for (const ext of ["cjs", "mjs"]) {
  writeFileSync(`order.${ext}`, code);
  const out = execFileSync(process.execPath, [`order.${ext}`]).toString();
  console.log(ext + ":", out.trim().split("\n").join(" "));
}
```

실행 결과

```text
cjs: sync nextTick promise
mjs: sync promise nextTick
```

- **await 한 번의 비용은 예전과 달라요.** V8 블로그("Faster async functions and promises", 2018-11)에 따르면 Promise를 await할 때 적어도 3번이던 마이크로태스크가 명세 변경으로 1번이 됐어요. 그 전에 쓴 글의 답은 지금 node 결과와 다를 수 있어요.

## 스스로 확인해 봐요

```js
async function f() {
  console.log("f1");
  await null;
  console.log("f2");
}
console.log("s1");
f();
Promise.resolve().then(() => console.log("p1"));
console.log("s2");
```

::: check
위 코드의 출력 순서는 무엇일까요?

s1 f1 s2 f2 p1이에요(node로 20번 모두 같았어요). f는 첫 await까지 동기라 f1이 s2보다 먼저예요. await null 뒤의 재개(f2)가 p1보다 먼저 큐에 들어가서 f2가 먼저예요.
:::

```js
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
Promise.resolve().then(() => console.log("promise"));
process.nextTick(() => console.log("nextTick"));
console.log("sync");
```

::: check
CommonJS 파일(.cjs)로 돌리면 출력 순서는 무엇일까요? 어느 부분이 보장되지 않을까요?

sync nextTick promise timeout immediate예요(20번 모두 같았어요). 앞의 세 개는 규칙으로 정해지지만, 메인 모듈에서 timeout과 immediate의 순서는 Node 문서상 보장되지 않아요. .mjs로 돌리면 promise가 nextTick보다 먼저예요.
:::

```js
const fs = require("node:fs");
fs.readFile(__filename, () => {
  setTimeout(() => console.log("timeout"), 0);
  setImmediate(() => console.log("immediate"));
});
```

::: check
I/O 콜백 안에서는 순서가 어떻게 되고, 왜 늘 같을까요?

immediate timeout이에요(20번 모두). readFile 콜백은 poll 단계에서 돌고, 루프는 poll 다음에 check 단계(setImmediate)를 지나요. 타이머는 그 뒤 다음 바퀴의 timers 단계에서야 실행돼요.
:::

```js
async function returnsValue() { return 1; }
async function returnsPromise() { return Promise.resolve(1); }
returnsPromise().then(() => console.log("promise 반환"));
returnsValue().then(() => console.log("값 반환"));
Promise.resolve()
  .then(() => console.log("tick 1"))
  .then(() => console.log("tick 2"))
  .then(() => console.log("tick 3"));
```

::: check
"promise 반환"은 먼저 불렀는데도 몇 번째에 찍힐까요?

값 반환, tick 1, tick 2, promise 반환, tick 3 순서예요(node로 확인). async 함수가 Promise를 return하면 바깥 Promise를 바로 이행하지 못해요. 명세의 NewPromiseResolveThenableJob이 안쪽 Promise에 then을 거는 데 한 번, 그 then이 도는 데 한 번, 마이크로태스크를 두 번 더 써요. 그래서 값을 그대로 return하는 쪽보다 두 칸 늦어요.
:::
