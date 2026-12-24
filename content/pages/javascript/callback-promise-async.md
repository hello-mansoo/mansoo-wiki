---
{
  "title": "콜백에서 Promise, async/await까지",
  "titleEn": "Callback · Promise · async/await",
  "summary": "나중에 올 결과를 한 번만 정해지는 값(Promise)으로 받고, await로 함수만 잠깐 멈춰요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["promise","async","callback"],
  "links": [
    {"to":"javascript/event-loop","kind":"builds_on","reason":"then 콜백과 await 뒤 코드는 마이크로태스크로 실행돼요. 언제 이어지는지는 이벤트 루프의 '태스크 하나 뒤 마이크로태스크 전부' 규칙이 정해요."},
    {"to":"javascript/promise-combinators","kind":"then","reason":"Promise가 값이라서 여러 개를 배열에 담아 한꺼번에 기다릴 수 있어요. Promise.all 같은 조합기는 이 '결과를 담은 값' 성질 위에서만 가능해요."},
    {"to":"javascript/execution-order-quiz","kind":"applies","reason":"await 앞은 동기, 뒤는 마이크로태스크라는 규칙 하나로 실행 순서 문제를 대부분 풀 수 있어요."},
    {"to":"python/iterator-generator","kind":"related","reason":"async 함수는 await에서 멈췄다가 나중에 그 자리에서 이어 가요. 제너레이터가 yield에서 멈췄다 next로 이어 가는 것과 같은 장치예요."},
    {"to":"python/gil-concurrency","kind":"contrasts","reason":"Python의 async 함수는 불러도 코루틴 객체만 생기고, 이벤트 루프가 돌려야 실행돼요. JavaScript async 함수는 부르는 즉시 첫 await까지 실행돼요."}
  ],
  "sources": [
    {"title":"Using promises","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"async function","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §27.5 Promise Objects, §27.10.5.3 Await","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"},
    {"title":"Node.js CLI — --unhandled-rejections (default throw since v15.0.0)","url":"https://nodejs.org/api/cli.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Coroutines and Tasks","url":"https://docs.python.org/3/library/asyncio-task.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

서버에 데이터를 달라고 요청했는데 답이 1초 뒤에 와요. 그동안 프로그램은 무엇을 하고, 답이 오면 어떻게 이어서 처리할까요?

파일 읽기, 네트워크 요청, 타이머처럼 결과가 **나중에** 오는 일은 "끝나면 이걸 해 줘"를 미리 맡겨 둬야 해요. 처음에는 함수(콜백)를 넘겼어요. 그런데 단계가 이어지면 콜백 안에 콜백이 점점 깊어지고, 단계마다 오류를 직접 검사해야 했어요. 넘긴 함수가 **두 번 불리거나, 아예 안 불리거나, 기다림 없이 바로 불리는** 일도 생겼고요.

Promise는 "나중에 한 번만 정해지는 결과"를 **값**으로 만들어서 이 문제를 풀어요. async/await는 그 값을 기다리는 코드를 위에서 아래로 읽히게 해 주고요.

## 이름부터 알고 가요

- **동기(synchronous)와 비동기(asynchronous)**: 동기는 한 줄이 끝나야 다음 줄로 가는 실행이에요. 비동기는 일을 맡겨 두고 먼저 다음 줄로 갔다가, 결과가 오면 나중에 이어서 처리하는 실행이에요.
- **콜백(callback)**: 일이 끝나면 불러 달라고 넘기는 함수예요. Node의 전통 방식은 첫 인자가 오류인 오류 우선 콜백(error-first callback)이에요. `(err, value)` 모양으로 받아서 err가 있으면 실패, 없으면 value가 결과예요.
- **프로미스(Promise)**: 나중에 정해질 결과를 담는 객체예요. 상태는 **대기(pending)**, **이행(fulfilled)**, **거부(rejected)** 셋이고, 이행과 거부를 합쳐 **처리됨(settled)**이라고 해요. 한 번 처리되면 다시 바뀌지 않아요.
- **실행자(executor)**: `new Promise((resolve, reject) => { … })`에 넘기는 함수예요. 만들자마자 **즉시, 동기로** 실행돼요. 안에서 resolve 함수를 부르면 이행, reject 함수를 부르면 거부예요.
- **반응(reaction)**: then, catch, finally 메서드로 등록한 콜백이에요. Promise가 처리되면 마이크로태스크로 실행돼요. then은 늘 **새 Promise**를 돌려줘서 줄줄이 이을 수 있어요(체인).
- **async 함수(async function)**: 앞에 async를 붙인 함수예요. 항상 Promise를 돌려줘요. 본문에서 return한 값으로 그 Promise가 이행되고, 오류를 던지면(throw) 거부돼요.
- **await**: async 함수 안에서 Promise가 처리될 때까지 **이 함수만** 멈추는 말이에요. 스레드(코드를 실행하는 일꾼)는 멈추지 않고 다른 일을 해요. 다시 이어 가는 일은 마이크로태스크로 일어나요.

비유하면 카페의 **진동벨**이에요. 주문하면 음료 대신 벨(Promise)을 받아요. 벨을 들고 자리에서 다른 일을 하다가, 음료가 나오면(이행) 벨이 울려요. 품절이면(거부) 다른 신호가 오고요. 한 번 울린 벨은 다시 "대기"로 돌아가지 않아요.

## 처음엔 이렇게 생겼어요

```js
function wait(ms, v) { return new Promise((resolve) => setTimeout(() => resolve(v), ms)); }
async function main() {
  console.log("1 main 시작");
  const a = await wait(10, "A");
  console.log("4 a =", a);
  const b = await Promise.resolve("B");
  console.log("5 b =", b);
  return a + b;
}
const p = main();
console.log("2 main 호출 직후 p:", p);
p.then((v) => console.log("6 결과:", v, "| p:", p));
console.log("3 동기 코드 끝");
```

한 줄씩 풀어 볼게요.

- 함수 wait는 Promise를 하나 만들어 돌려줘요. 그 실행자는 `setTimeout(…, ms)` 호출로 타이머를 걸고, ms밀리초 뒤에 `resolve(v)` 호출로 Promise를 값(v)으로 이행시켜요.
- `async function main()` 줄은 async 함수를 만들어요. 그래서 main을 부르면 늘 Promise가 돌아와요.
- `const a = await wait(10, "A");` 줄은 wait가 돌려준 Promise가 처리될 때까지 main을 멈추고, 이행되면 그 값("A")을 a에 담아요.
- `Promise.resolve("B")` 호출은 처음부터 "B"로 이행된 Promise를 만들어요.
- `p.then(함수)` 호출은 p가 이행되면 그 값을 받아 함수를 부르도록 걸어 둬요.
- `console.log` 함수는 Promise를 찍을 때 상태도 함께 보여 줘요. 대기면 `Promise { <pending> }`, 이행이면 `Promise { 'AB' }`처럼요.

줄 앞 번호는 찍히는 순서예요. 코드에 적힌 순서와 왜 다른지 먼저 생각해 보고 상자를 열어 보세요.

::: fold
**실행 결과 (생각해 본 뒤에 열어 보세요)**

```text
1 main 시작
2 main 호출 직후 p: Promise { <pending> }
3 동기 코드 끝
4 a = A
5 b = B
6 결과: AB | p: Promise { 'AB' }
```
:::

시작 전에는 Promise가 하나도 없어요. 지켜볼 것은 네 가지예요. main이 어디서 멈춰 있는지, 각 Promise의 상태, 마이크로태스크 큐, 타이머요.

| main | Promise | 마이크로태스크 큐 | 타이머 | 출력 |
|---|---|---|---|---|
| 아직 안 불림 | 없음 | 비어 있음 | 없음 | 없음 |

## 한 칸씩 따라가 봐요

규칙은 네 가지예요.

1. async 함수는 부르자마자 **첫 await까지 동기로** 돌아요.
2. await를 만나면 함수는 멈추고, 부른 쪽으로 돌아가요.
3. 기다리던 Promise가 처리되면 "이어서 실행"이 **마이크로태스크 큐**에 들어가요.
4. return하면 그 함수의 Promise가 이행되고, 거기 걸린 then 콜백이 큐에 들어가요.

::: sketch
```json
{"caption":"async 함수 main이 await에서 멈췄다 이어 가고, Promise 상태와 마이크로태스크 큐가 바뀌는 과정","kind":"frames","width":720,"height":440,"frames":[{"title":"실행 전","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"label":"실행 전"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130},{"id":"mainh","type":"text","x":38,"y":88,"size":18,"label":"async 함수 main"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"label":"아직 안 불렸어요"},{"id":"mq","type":"box","x":500,"y":64,"w":196,"h":160},{"id":"mqh","type":"text","x":514,"y":86,"size":18,"label":"마이크로태스크 큐"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"찍힌 줄: 없음"}],"note":"아직 아무 줄도 실행하지 않았어요. Promise도 없고 큐도 비어 있어요.","guess":{"ask":"main()을 부르면 '1 main 시작'은 '2 …'보다 먼저 찍힐까요?","choices":["먼저 찍혀요","나중에 찍혀요"],"answer":["먼저 찍혀요"]}},{"title":"main() 호출","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const p = main();"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130,"tone":"red"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"tone":"red","label":"멈춤: 첫 await"},{"id":"pr_P1","type":"box","x":280,"y":76,"w":196,"h":48,"size":20,"tone":"yellow","fill":"hachure","label":"P1: 대기"},{"id":"pr_p","type":"box","x":280,"y":150,"w":196,"h":48,"size":20,"tone":"yellow","fill":"hachure","label":"p: 대기"},{"id":"plegend","type":"text","x":280,"y":52,"size":18,"label":"Promise"},{"id":"timer","type":"box","x":500,"y":244,"w":196,"h":48,"size":18,"tone":"yellow","fill":"hachure","label":"타이머 10ms 뒤"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"찍힌 줄: 1"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"방금: 1 main 시작"}],"note":"main을 부르면 **첫 await까지는 보통 함수처럼 바로** 돌아서 1번 줄을 찍어요. wait()가 만든 P1은 대기 상태라 main은 거기서 멈추고, 결과 Promise인 ==p(대기)==를 돌려줘요."},{"title":"2번 줄, then 등록","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"2 …\", p); p.then(…)"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130},{"id":"mains","type":"text","x":38,"y":130,"size":20,"label":"멈춤: 첫 await"},{"id":"react","type":"text","x":280,"y":222,"size":18,"label":"p에 걸린 then 1개"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"찍힌 줄: 1 2"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"방금: 2 main 호출 직후 p: Promise { <pending> }"}],"note":"p는 아직 대기라 'Promise { <pending> }' 모양으로 찍혀요. p.then(…)은 p에 반응을 **걸어 두기만** 하고, 아직 큐에 넣지 않아요.","guess":{"ask":"3번 줄 뒤에 바로 '4 a = A'가 찍힐까요?","choices":["바로 찍혀요","타이머를 기다려요"],"answer":["타이머를 기다려요"]}},{"title":"3번 줄, 스택 빔","add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"console.log(\"3 …\")"},{"id":"idle","type":"text","x":24,"y":280,"size":18,"label":"스택 빔 · 큐 빔 → 타이머까지 쉬어요"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"찍힌 줄: 1 2 3"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"방금: 3 동기 코드 끝"}],"note":"3번 줄까지 찍고 동기 코드가 끝났어요. 스택도 큐도 비어서 ==타이머가 울릴 때까지 아무 JavaScript도 돌지 않아요==. main은 멈춘 채 기다려요."},{"title":"타이머: P1 이행","remove":["timer","idle"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"10ms 뒤 타이머: resolve(\"A\")"},{"id":"pr_P1","type":"box","x":280,"y":76,"w":196,"h":48,"size":20,"tone":"red","fill":"hachure","label":"P1: 이행 'A'"},{"id":"mc_resume","type":"box","x":516,"y":108,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"main 이어서"}],"note":"10ms 뒤 타이머 태스크가 resolve(\"A\")를 불러 **P1이 이행**돼요. 그 순간 'main 이어서 실행'이 마이크로태스크 큐에 들어가요. p는 아직 대기예요.","guess":{"ask":"await Promise.resolve(\"B\")에서 main은 멈출까요?","choices":["안 멈춰요","한 번 멈춰요"],"answer":["한 번 멈춰요"]}},{"title":"main 재개 → 다시 멈춤","remove":["mc_resume"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"const b = await Promise.resolve(\"B\");"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130,"tone":"red"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"tone":"red","label":"멈춤: 두 번째 await"},{"id":"mainv","type":"text","x":38,"y":168,"size":18,"label":"a = \"A\""},{"id":"pr_P1","type":"box","x":280,"y":76,"w":196,"h":48,"size":20,"tone":"blue","fill":"hachure","label":"P1: 이행 'A'"},{"id":"mc_resume2","type":"box","x":516,"y":108,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"main 이어서"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"찍힌 줄: 1 2 3 4"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"방금: 4 a = A"}],"note":"main이 a = \"A\"를 받고 4번 줄을 찍어요. 다음 await는 **이미 이행된** Promise를 기다리지만, 그래도 ==한 번 멈추고== 재개를 다시 큐에 넣어요.","guess":{"ask":"return a + b 뒤 p의 상태는?","choices":["대기","이행 'AB'","거부"],"answer":["이행 'AB'"]}},{"title":"main 재개 → return","remove":["react","mc_resume2"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"return a + b;"},{"id":"mains","type":"text","x":38,"y":130,"size":20,"tone":"red","label":"끝남"},{"id":"mainv","type":"text","x":38,"y":168,"size":18,"label":"a = \"A\", b = \"B\""},{"id":"pr_p","type":"box","x":280,"y":150,"w":196,"h":48,"size":20,"tone":"red","fill":"hachure","label":"p: 이행 'AB'"},{"id":"mc_then","type":"box","x":516,"y":108,"w":164,"h":40,"size":18,"tone":"yellow","fill":"solid","label":"p의 then 콜백"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"찍힌 줄: 1 2 3 4 5"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"방금: 5 b = B"}],"note":"main이 이어서 5번 줄을 찍고 \"AB\"를 return해요. 그래서 p는 **이행('AB')** 상태가 되고, 걸려 있던 then 콜백이 큐에 들어가요."},{"title":"then 콜백","remove":["mc_then"],"add":[{"id":"code","type":"text","x":24,"y":30,"size":20,"tone":"red","label":"then 콜백 실행"},{"id":"main","type":"box","x":24,"y":64,"w":230,"h":130},{"id":"mains","type":"text","x":38,"y":130,"size":20,"label":"끝남"},{"id":"pr_p","type":"box","x":280,"y":150,"w":196,"h":48,"size":20,"tone":"blue","fill":"hachure","label":"p: 이행 'AB'"},{"id":"thenrun","type":"text","x":24,"y":280,"size":18,"tone":"red","label":"실행 중: p의 then 콜백"},{"id":"outn","type":"text","x":24,"y":340,"size":20,"tone":"blue","label":"찍힌 줄: 1 2 3 4 5 6"},{"id":"outl","type":"text","x":24,"y":384,"size":18,"label":"방금: 6 결과: AB | p: Promise { 'AB' }"}],"note":"then 콜백이 6번 줄을 찍어요. 이제 p는 'Promise { 'AB' }' 모양으로 보여요. 큐가 비었고 할 일이 모두 끝났어요."}]}
```
:::

노란 칸은 대기 중인 Promise와 큐·타이머에서 기다리는 일, 파란 칸은 이행된 Promise예요. 빨간색은 이번 단계에서 바뀌었거나 지금 실행 중인 곳이에요. 아래 "방금" 줄은 그때 막 찍힌 출력이에요.

## 왜 이렇게 돼요?

1. **제어권 문제(inversion of control)**: 콜백을 넘기면 "언제, 몇 번, 어떤 인자로 부를지"를 남이 정해요. Promise는 결과를 **내가 들고 있는 값**으로 바꿔요. 한 번 처리되면 바뀌지 않고(아래에서 `resolve(2)` 호출은 무시돼요), 반응은 **늘 비동기로** 한 번씩만 불려요.
2. **늘 비동기인 이유**: 결과가 이미 있을 때는 바로 부르고 없을 때는 나중에 부르면, 같은 코드의 실행 순서가 상황마다 달라져요. 그래서 이미 이행된 Promise의 then도, 이미 이행된 값의 await도 마이크로태스크로 미뤄요.
3. **오류가 체인을 따라 흐르는 이유**: then은 새 Promise를 돌려주고, 콜백에서 오류를 던지면 그 새 Promise가 거부돼요. 그래서 중간 단계를 건너뛰어 가장 가까운 catch로 가요. 동기 코드의 try/catch(오류를 잡는 문법)와 같은 모양이고, async/await에서는 실제로 try/catch로 써요.
4. **await가 스레드를 멈추지 않는 이유**: 멈추는 건 이 함수의 실행 상태뿐이에요. 명세의 Await 단계는 함수 상태를 저장하고 스택에서 내린 뒤, Promise에 "이어서 실행" 반응을 걸어요. 제너레이터가 yield에서 멈추는 것과 같은 장치예요.

같은 흐름을 콜백과 Promise로 각각 써 봐요. 콜백 쪽은 단계마다 오류를 직접 검사하지만, async 쪽은 try/catch 하나로 끝나요.

```js
// 같은 흐름: 콜백 버전과 Promise 버전
function readCb(name, cb) { setTimeout(() => (name === "bad" ? cb(new Error("없음: " + name)) : cb(null, name.toUpperCase())), 5); }
readCb("a", (err, x) => {
  if (err) return console.log("cb 오류", err.message);
  readCb("bad", (err2, y) => {
    if (err2) return console.log("cb 오류:", err2.message, "(단계마다 직접 검사)");
    console.log(x, y);
  });
});
const read = (name) => new Promise((res, rej) => readCb(name, (e, v) => (e ? rej(e) : res(v))));
(async () => {
  try {
    const x = await read("a");
    const y = await read("bad");
    console.log(x, y);
  } catch (e) {
    console.log("async 오류:", e.message, "(try/catch 하나로)");
  }
})();
```

실행 결과

```text
cb 오류: 없음: bad (단계마다 직접 검사)
async 오류: 없음: bad (try/catch 하나로)
```

실행자는 바로 돌고, 결과는 한 번만 정해져요.

```js
const p = new Promise((resolve, reject) => {
  console.log("executor는 동기로 실행");
  resolve(1);
  resolve(2);      // 무시
  reject(new Error("무시"));
});
p.then((v) => console.log("then:", v));
console.log("then 등록 직후");
```

실행 결과

```text
executor는 동기로 실행
then 등록 직후
then: 1
```

::: why
"한 번만 정해지는 값"과 "반응은 늘 나중에(마이크로태스크로)", 이 두 약속 덕분에 결과가 언제 오든 코드의 순서가 하나로 정해져요.
:::

## 이럴 땐 조심해요

**반복문 안의 await는 순서대로 기다려요.** 서로 상관없는 일을 `for … of` 반복문에서 하나씩 await하면 시간이 더해져요. 동시에 시작하고 한꺼번에 기다리려면 `Promise.all` 함수를 써요. `performance.now()` 호출은 지금 시각을 밀리초로 돌려주고, 아래 시간은 100ms 단위로 반올림했어요.

```js
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const round = (ms) => Math.round(ms / 100) * 100;
(async () => {
  let t = performance.now();
  for (const ms of [100, 100, 100]) await wait(ms);
  console.log("순차 await: 약", round(performance.now() - t), "ms");
  t = performance.now();
  await Promise.all([wait(100), wait(100), wait(100)]);
  console.log("Promise.all: 약", round(performance.now() - t), "ms");
})();
```

실행 결과

```text
순차 await: 약 300 ms
Promise.all: 약 100 ms
```

**forEach는 기다려 주지 않아요.** 배열의 forEach 메서드는 async 콜백이 돌려준 Promise를 버려요. 그래서 forEach가 끝난 직후에는 아무것도 끝나 있지 않아요. 순서대로 하려면 `for … of` 반복문 안에서 await하고, 동시에 하려면 `Promise.all(arr.map(…))` 모양으로 써요.

```js
const done = [];
[1, 2, 3].forEach(async (x) => {
  await new Promise((r) => setTimeout(r, 10));
  done.push(x);
});
console.log("forEach 직후:", done);
setTimeout(() => console.log("30ms 뒤:", done), 30);
```

실행 결과

```text
forEach 직후: []
30ms 뒤: [ 1, 2, 3 ]
```

**아무도 받지 않은 거부는 프로세스를 끝내요.** Node는 v15부터 처리되지 않은 거부(unhandled rejection)를 잡히지 않은 예외로 바꿔서 프로세스를 끝내요. 아래 코드는 그런 파일을 자식 프로세스(child process, 따로 띄운 Node)로 돌리고 결과를 읽어요. 10ms 타이머는 끝내 실행되지 않았어요.

```js
import { spawnSync } from "node:child_process";
const child = `
Promise.reject(new Error("아무도 안 받음"));
setTimeout(() => console.log("여기까지 안 옴"), 10);
`;
const r = spawnSync(process.execPath, ["-e", child], { encoding: "utf8" });
console.log("종료 코드:", r.status);
console.log("표준 출력:", JSON.stringify(r.stdout));
console.log("오류 줄:", r.stderr.split("\n").find((line) => line.startsWith("Error")));
```

실행 결과

```text
종료 코드: 1
표준 출력: ""
오류 줄: Error: 아무도 안 받음
```

- **실행자 안의 비동기 throw**: 실행자에서 바로 오류를 던지면 거부로 바뀌어요. 하지만 실행자 안의 setTimeout 콜백에서 던지면 Promise와 상관없는 예외가 되고, Promise는 영영 대기로 남아요(Node 26에서 확인). 콜백 API를 감쌀 때는 위의 read 함수처럼 콜백 안에서 reject를 불러야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**콜백 넘기기**

"끝나면 이 함수를 불러 줘"라고 **함수를 남에게 줘요**. 언제, 몇 번 부를지는 받은 쪽이 정해요. 단계가 이어지면 콜백 안에 콜백이 들어가고, 오류는 단계마다 직접 검사해요.
:::
::: col
**Promise 받기**

"결과가 정해지면 알려 줄게"라는 **값을 내가 받아요**. 결과는 한 번만 정해지고, 반응은 늘 나중에 한 번씩 불려요. 체인이나 await로 이어 쓰고, 오류는 catch 하나로 모아 받아요.
:::
::::

async/await는 Promise 위에 얹은 문법이에요. await 한 줄은 "이 Promise에 then을 걸고, 이행되면 이 함수의 남은 부분을 이어서 실행해요"와 같아요.

::: fold
**Python을 안다면**

Python asyncio와 가장 크게 다른 점은 **시작 시점**이에요.

```python
import asyncio, gc, warnings

async def main():
    print("main 시작")
    await asyncio.sleep(0.01)
    return "AB"

coro = main()                      # 아직 아무것도 실행되지 않음
print("호출 직후:", type(coro).__name__)
print("결과:", asyncio.run(coro))  # 이벤트 루프가 돌려야 실행됨

async def f():
    print("f 실행됨")
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    f()                            # await하지 않고 버림 → 본문은 끝내 실행 안 됨
    gc.collect()
print("경고:", w[0].message)
```

실행 결과

```text
호출 직후: coroutine
main 시작
결과: AB
경고: coroutine 'f' was never awaited
```

JavaScript에서는 부르기만 해도 본문이 바로 돌아요.

```js
async function f() { console.log("f 실행됨"); }
const r = f();                      // await하지 않아도 본문이 바로 돈다
console.log("호출 직후:", r);
```

실행 결과

```text
f 실행됨
호출 직후: Promise { undefined }
```

- Python에서 `main()` 모양으로 부르면 코루틴 객체만 생기고 본문은 전혀 실행되지 않아요. `asyncio.run`, `await`, `create_task` 중 하나로 이벤트 루프에 넘겨야 돌고, 버리면 본문은 영영 실행되지 않은 채 경고만 나요. JavaScript async 함수는 부르는 순간 첫 await까지 실행되고, 결과 Promise를 버려도 일은 진행돼요.
- Python은 루프를 직접 시작해야 await를 쓸 수 있어요. JavaScript는 실행 환경이 루프를 이미 돌리고 있고, ES 모듈에서는 함수 밖 최상위에서도 await를 쓸 수 있어요.
- 둘 다 await에서 함수만 멈추고 스레드는 다른 일을 해요. `asyncio.gather` 함수가 `Promise.all` 함수에 해당해요.
:::

## 스스로 확인해 봐요

::: check
처음 예제에서 "2 main 호출 직후"가 "4 a = A"보다 먼저 찍히는 이유를, main이 멈추는 자리로 설명해 보세요.

main은 첫 await(대기 중인 P1)에서 멈추고 결과 Promise p를 부른 쪽에 돌려줘요. 부른 쪽은 동기 코드를 끝까지 실행하고, main은 10ms 뒤 P1이 이행돼야 마이크로태스크로 다시 이어져요.
:::

::: check
`await Promise.resolve("B")`처럼 이미 결과가 있는 값을 기다려도 함수가 한 번 멈추는 이유는 뭘까요?

결과가 있든 없든 이어서 실행하는 일을 늘 마이크로태스크로 미뤄야, 실행 순서가 상황마다 달라지지 않기 때문이에요.
:::

::: check
안 보고 오류 우선 콜백 함수(`readCb(name, cb)`)를 Promise를 돌려주는 함수(`read(name)`)로 감싸 보세요.

`const read = (name) => new Promise((res, rej) => readCb(name, (e, v) => (e ? rej(e) : res(v))));` 모양이에요. 콜백 안에서 오류가 있으면 reject를, 없으면 resolve를 불러요.
:::

::: check
함수(`async function f() { console.log("f1"); await Promise.resolve(); console.log("f2"); }`)를 만들고 두 줄(`f(); console.log("after f");`)을 실행하면 무엇이 어떤 순서로 찍힐까요?

f1, after f, f2 순서예요. f는 첫 await까지 바로 돌아 f1을 찍고, await에서 멈춰 부른 쪽으로 돌아가요. 부른 쪽이 after f를 찍고 끝나면 마이크로태스크로 f가 이어져 f2를 찍어요.
:::
