---
{
  "title": "모듈",
  "titleEn": "ES Modules (ESM) vs CommonJS (CJS)",
  "summary": "require 줄에서 실행해 exports 객체를 주는 CommonJS, 실행 전에 이름을 칸에 잇는 ES 모듈",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["modules","esm","commonjs"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"javascript/primitive-object","kind":"builds_on","reason":"CommonJS에서 require가 돌려주는 건 exports 객체의 참조예요. 숫자를 구조 분해로 꺼내면 그 순간의 값이 복사되어 이후 변화를 못 보니, 원시값과 참조의 차이가 바탕이에요."},
    {"to":"python/modules-import","kind":"contrasts","reason":"Python import도 모듈을 한 번 실행해 캐시하고, from-import는 그 순간의 객체를 새 이름에 묶어요. CommonJS 구조 분해와 닮았고 ES 모듈의 살아 있는 바인딩과는 달라요."},
    {"to":"algorithms/topological-sort","kind":"related","reason":"ES 모듈은 의존 모듈을 먼저 평가하고 자기 본문을 나중에 평가해요. 의존 그래프를 깊이 우선으로 돌며 후위 순서로 실행하는 게 위상 정렬과 같은 순서를 만들어요."},
    {"to":"javascript/bundler","kind":"then","reason":"ES 모듈의 import·export는 실행 전에 정적으로 읽혀요. 번들러는 그 덕분에 어떤 export가 안 쓰이는지 알고 지울 수 있으니(트리 셰이킹), 모듈 다음에 이어서 보세요."}
  ],
  "sources": [
    {"title":"Node.js — Modules: CommonJS modules (Loading ECMAScript modules using require(): no longer experimental in v25.4.0)","url":"https://nodejs.org/api/modules.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Node.js — Modules: ECMAScript modules","url":"https://nodejs.org/api/esm.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"JavaScript modules","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"ECMAScript Language Specification (draft) — §16.2.1.6.1.3.1 InnerModuleEvaluation","url":"https://tc39.es/ecma262/","publisher":"Ecma International (TC39)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

코드를 파일 하나에 다 넣으면 이름이 부딪치고, 무엇이 무엇을 쓰는지 알 수가 없어요. 모듈(module)은 파일마다 이름 공간을 나누고, 필요한 것만 주고받게 해 줘요.

그런데 Node에는 방식이 두 가지 함께 있어요. "Cannot use import statement outside a module" 오류, 바꾼 값이 안 보이는 문제, 번들러가 안 쓰는 코드를 못 지우는 문제는 모두 두 방식이 **언제 연결하고 무엇을 나누는지**가 달라서 생겨요.

## 이름부터 알고 가요

- **CommonJS(CJS)**: Node의 원래 방식이에요. require() 호출이 그 줄에서 파일을 읽어 실행하고, 그 파일의 module.exports **객체**를 돌려줘요.
- **ES 모듈(ECMAScript Modules, ESM)**: 언어 표준 방식이에요. import와 export가 정적으로 적혀 있어서, 실행 **전에** 연결이 끝나요. 늘 엄격 모드예요.
- **살아 있는 바인딩(live binding)**: ES 모듈의 import 이름은 값의 복사본이 아니라 내보낸 쪽 변수 칸 자체를 가리켜요. 내보낸 쪽이 바꾸면 가져온 쪽에서도 바뀐 값이 보여요. 가져온 쪽에서는 대입할 수 없어요.
- **모듈 캐시(module cache)**: 같은 모듈은 한 번만 실행되고, 이후 import·require는 같은 결과를 받아요.
- **판별 규칙**: Node는 .mjs는 ESM, .cjs는 CJS로 봐요. .js는 가장 가까운 package.json의 "type" 값("module" 또는 "commonjs")으로 정해요.

비유하면 ES 모듈은 **공연 전에 무대 배선을 다 끝내는 극장**이에요. 조명(이름)이 전원(칸)에 직접 이어져 있어서 전원이 바뀌면 조명도 바로 바뀌어요. CommonJS는 **공연 중에 필요할 때 소품을 가지러 가는 극장**이고, 가져온 순간의 모습을 사진(복사)으로 들고 와요.

## 한 칸씩 따라가 봐요

ES 모듈은 세 단계로 진행돼요. ① 구성(construction): import를 따라가며 파일을 모두 찾아 읽어요. ② 연결(linking): export 칸과 import 이름을 이어요. ③ 평가(evaluation): 의존 모듈부터, 자식이 끝나야 부모를 실행해요. CommonJS는 이런 단계 없이 require 줄에 닿으면 그때 읽고 실행해요. 파일 네 개로 비교해 볼게요.

```js
// counter.mjs
console.log("[counter.mjs 평가]");
export let count = 0;
export function inc() { count += 1; }
```

```js
// main.mjs
console.log("[main.mjs 본문 시작]");
import { count, inc } from "./counter.mjs";
inc(); inc();
console.log("ESM count:", count);
try { count = 10; } catch (e) { console.log(e.constructor.name + ":", e.message); }
```

실행 결과 (`node main.mjs`)

```text
[counter.mjs 평가]
[main.mjs 본문 시작]
ESM count: 2
TypeError: Assignment to constant variable.
```

```js
// counter.cjs
console.log("[counter.cjs 평가]");
let count = 0;
module.exports = { count, inc() { count += 1; module.exports.count = count; } };
```

```js
// main.cjs
console.log("[main.cjs 본문 시작]");
const { count, inc } = require("./counter.cjs");
const mod = require("./counter.cjs");
inc(); inc();
console.log("CJS count:", count, "| mod.count:", mod.count, "| 캐시:", mod === require("./counter.cjs"));
console.log("require(ESM):", require("./counter.mjs").count);
```

실행 결과 (`node main.cjs`)

```text
[main.cjs 본문 시작]
[counter.cjs 평가]
CJS count: 0 | mod.count: 2 | 캐시: true
[counter.mjs 평가]
require(ESM): 0
```

::: sketch
```json
{"caption":"ES 모듈이 파일을 찾고, 이름을 칸에 잇고, 의존 모듈부터 실행하는 과정과 CommonJS의 차이","kind":"frames","width":760,"height":440,"frames":[{"title":"① 구성","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"① 구성: 파일을 찾아 읽어요"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200,"tone":"red"},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"red","label":"main.mjs"},{"id":"ml0","type":"text","x":38,"y":132,"size":18,"tone":"mute","label":"console.log(\"[main…]\")"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"red","label":"import { count, inc } …"},{"id":"ml2","type":"text","x":38,"y":192,"size":18,"tone":"mute","label":"inc(); inc();"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"mute","label":"console.log(\"ESM count:\", count)"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200,"tone":"red"},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"red","label":"counter.mjs"},{"id":"cl0","type":"text","x":420,"y":132,"size":18,"tone":"mute","label":"console.log(\"[counter…]\")"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"mute","label":"export let count = 0;"},{"id":"cl2","type":"text","x":420,"y":192,"size":18,"tone":"mute","label":"export function inc() {…}"},{"id":"find","type":"arrow","x":358,"y":162,"x2":400,"y2":104,"tone":"red"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"출력: (아직 없음)"}],"note":"node main.mjs를 실행하면 먼저 main.mjs를 읽고 import 줄을 보고 counter.mjs도 찾아 읽어요. 아직 **아무 줄도 실행하지 않았어요**."},{"title":"② 연결","remove":["find"],"add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"② 연결: 이름을 칸에 이어요"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"ink","label":"main.mjs"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"mute","label":"import { count, inc } …"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"ink","label":"counter.mjs"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"red","fill":"hachure","label":"count: 초기화 전"},{"id":"cellh","type":"text","x":466,"y":366,"size":18,"tone":"mute","label":"counter.mjs의 count 칸"},{"id":"bind","type":"arrow","x":224,"y":298,"x2":460,"y2":326,"tone":"red","label":"같은 칸"}],"note":"counter.mjs에 count 칸을 만들고, main의 count라는 이름을 ==그 칸 자체==에 이어요. 값을 복사하지 않고 같은 칸을 가리켜요. 칸은 아직 초기화 전이에요.","guess":{"ask":"먼저 찍히는 줄은 어느 파일의 것일까요?","choices":["main.mjs","counter.mjs"],"answer":["counter.mjs"]}},{"title":"③ counter 평가","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"③ 평가: 의존 모듈부터 실행"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200,"tone":"red"},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"red","label":"counter.mjs"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"red","label":"export let count = 0;"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"count: 0"},{"id":"bind","type":"arrow","x":224,"y":298,"x2":460,"y2":326,"tone":"blue","label":"같은 칸"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"방금 출력: [counter.mjs 평가]"}],"note":"평가는 의존 모듈부터예요. counter.mjs가 먼저 실행돼 **[counter.mjs 평가]**가 찍히고 count 칸에 0이 들어가요. main의 첫 줄보다 먼저예요."},{"title":"③ main 평가","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"③ 평가: 이제 main 본문"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200,"tone":"red"},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"red","label":"main.mjs"},{"id":"ml2","type":"text","x":38,"y":192,"size":18,"tone":"red","label":"inc(); inc();"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"ink","label":"counter.mjs"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"mute","label":"export let count = 0;"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"red","fill":"hachure","label":"count: 2"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"방금 출력: [main.mjs 본문 시작]"}],"note":"이제 main.mjs 본문이에요. 첫 줄을 찍고 inc 함수를 두 번 불러 counter의 count 칸이 **2**가 돼요.","guess":{"ask":"main에서 읽은 count는?","choices":["0","2"],"answer":["2"]}},{"title":"count 읽기","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"살아 있는 바인딩"},{"id":"ml2","type":"text","x":38,"y":192,"size":18,"tone":"mute","label":"inc(); inc();"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"red","label":"console.log(\"ESM count:\", count)"},{"id":"cell","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"count: 2"},{"id":"bind","type":"arrow","x":224,"y":298,"x2":460,"y2":326,"tone":"red","label":"같은 칸"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"방금 출력: ESM count: 2"}],"note":"main에서 count를 읽으면 화살표를 따라 같은 칸을 봐서 ==2==예요. 이게 살아 있는 바인딩이에요. 가져온 쪽에서 count에 대입하면 TypeError예요.","guess":{"ask":"CommonJS에서 먼저 찍히는 줄은?","choices":["[main.cjs …]","[counter.cjs …]"],"answer":["[main.cjs …]"]}},{"title":"CJS: require","remove":["cell","cellh","bind"],"add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"CommonJS: require 줄에 닿을 때 실행"},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"red","label":"main.cjs"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"red","label":"const { count, inc } = require(…)"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"mute","label":"console.log(count, mod.count)"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200,"tone":"red"},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"red","label":"counter.cjs"},{"id":"cl1","type":"text","x":420,"y":162,"size":18,"tone":"mute","label":"let count = 0;"},{"id":"cl2","type":"text","x":420,"y":192,"size":18,"tone":"red","label":"module.exports = { count, inc }"},{"id":"req","type":"arrow","x":358,"y":162,"x2":400,"y2":104,"tone":"red"},{"id":"exp","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"exports.count: 0"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"방금 출력: [counter.cjs 평가]"}],"note":"CommonJS는 단계가 없어요. main.cjs의 첫 줄이 **먼저** 찍히고, require 줄에 닿은 그때 counter.cjs를 읽고 실행해요.","guess":{"ask":"inc() 두 번 뒤 main의 count는?","choices":["0","2"],"answer":["0"]}},{"title":"CJS: 복사","add":[{"id":"phase","type":"text","x":24,"y":30,"size":22,"tone":"red","label":"CommonJS: 구조 분해는 값을 복사"},{"id":"m","type":"box","x":24,"y":74,"w":330,"h":200},{"id":"mn","type":"text","x":38,"y":96,"size":20,"tone":"ink","label":"main.cjs"},{"id":"ml1","type":"text","x":38,"y":162,"size":18,"tone":"mute","label":"const { count, inc } = require(…)"},{"id":"ml3","type":"text","x":38,"y":222,"size":18,"tone":"red","label":"console.log(count, mod.count)"},{"id":"c","type":"box","x":406,"y":74,"w":330,"h":200},{"id":"cn","type":"text","x":420,"y":96,"size":20,"tone":"ink","label":"counter.cjs"},{"id":"cl2","type":"text","x":420,"y":192,"size":18,"tone":"mute","label":"module.exports = { count, inc }"},{"id":"req","type":"arrow","x":358,"y":162,"x2":400,"y2":104,"tone":"gray"},{"id":"exp","type":"box","x":466,"y":304,"w":220,"h":44,"size":20,"tone":"blue","fill":"hachure","label":"exports.count: 2"},{"id":"local","type":"box","x":84,"y":304,"w":220,"h":44,"size":20,"tone":"red","fill":"hachure","label":"main의 count: 0"},{"id":"copy","type":"text","x":84,"y":366,"size":18,"tone":"mute","label":"require 때 0을 복사했어요"},{"id":"out","type":"text","x":24,"y":410,"size":19,"tone":"blue","label":"방금 출력: CJS count: 0 | mod.count: 2 | 캐시: true"}],"note":"구조 분해는 그 순간 exports 객체의 count 값 0을 main의 변수에 ==복사==해요. inc 함수가 exports 객체의 count를 2로 바꿔도 main의 count는 **0**이에요."}]}
```
:::

왼쪽은 main 파일, 오른쪽은 counter 파일이에요. 빨간 줄은 이번에 하는 일이고, 아래 파란 상자는 값이 실제로 들어 있는 칸이에요. 화살표는 main의 이름이 그 칸을 가리킨다는 뜻이에요.

## 왜 이렇게 돼요?

1. **ESM이 실행 전에 연결하는 이유**: 브라우저는 파일을 네트워크로 받아야 해요. 실행하다가 import를 만날 때마다 멈춰서 받으면 너무 느려요. import가 정적이면 실행 전에 필요한 파일을 모두 찾아 **한꺼번에** 받아 둘 수 있어요.
2. **살아 있는 바인딩인 이유**: 연결 단계에서 이름을 칸에 직접 이어 두니 복사할 시점이 따로 없어요. 서로를 가져오는 순환 의존이 있어도, 나중에 채워질 칸을 미리 가리킬 수 있어요.
3. **CJS가 복사처럼 보이는 이유**: require가 돌려주는 건 평범한 객체이고, 구조 분해는 그 순간 속성 값을 지역 변수에 복사해요. mod.count처럼 객체를 거쳐 읽어야 최신 값이 보여요.

## 이럴 땐 조심해요

- **require로 ES 모듈 불러오기**: Node 공식 문서에 따르면 v25.4.0부터 실험 기능이 아니에요(위 마지막 줄). 다만 최상위 await가 있는 ES 모듈은 require로 못 불러와요. node 26에서 해 보니 ERR_REQUIRE_ASYNC_MODULE 오류가 났어요. 반대로 ES 모듈에서 CommonJS 파일은 import로 불러올 수 있어요.
- **ES 모듈에는 require와 __dirname이 없어요.** 대신 import.meta.dirname을 써요. node 26 .mjs 파일에서 셋의 typeof를 찍으니 undefined, undefined, string이었어요.
- **순환 의존**: CJS는 아직 실행이 덜 끝난 모듈의 **미완성 exports**를 돌려줘요. ESM은 아직 초기화되지 않은 let·const 이름에 닿으면 TDZ 오류가 나요.
- **확장자**: 브라우저와 Node의 ES 모듈 import는 확장자를 생략하지 않아요(./counter.mjs). 생략해도 되는 건 번들러나 TypeScript 설정 덕분이에요.

::: fold
**Python을 안다면**

Python import는 CommonJS와 닮았어요. import 문에 닿을 때 실행하고, sys.modules에 캐시해요. `from counter import count` 문장은 **그 순간의 객체**를 새 이름에 묶어서, 위 예제처럼 inc 함수를 두 번 불러도 count는 0으로 남아요. 모듈 객체를 거쳐 counter.count로 읽어야 2가 보여요. 같은 두 파일을 Python 3.9로 만들어 돌려서 0과 2를 확인했어요. ES 모듈의 살아 있는 바인딩에 해당하는 기능은 없어요.
:::

## 스스로 확인해 봐요

::: check
main.mjs에서 import가 두 번째 줄인데도 "[counter.mjs 평가]"가 먼저 찍히는 이유는 뭘까요?

ES 모듈은 구성과 연결을 끝낸 뒤 의존 모듈부터 평가해요. import는 실행되는 문장이 아니라 실행 전에 처리되는 선언이라, 파일 안 위치와 상관없이 의존 모듈이 먼저 실행돼요.
:::

::: check
CJS에서 `const { count } = require(…)` 문장 뒤 count가 0으로 남는 걸 피하려면 어떻게 읽어야 할까요?

모듈 객체를 변수에 두고 mod.count로 읽어요. 구조 분해는 그 순간 값을 복사하고, 객체 속성은 갱신된 값을 읽기 때문이에요.
:::

::: check
안 보고 다시 그려 보기: main.mjs와 counter.mjs 상자, count 칸, 화살표를 그리고 ①②③ 단계마다 무엇이 생기는지 적어 보세요. 번들러가 ESM에서 안 쓰는 export를 지울 수 있는 이유도 그 그림으로 말해 보세요.

① 파일 둘을 읽고, ② count 칸과 화살표가 생기고, ③ counter → main 순서로 실행돼요. 어떤 이름을 가져오는지가 실행 전 ① ② 단계에서 문법으로 정해지니, 번들러는 실행해 보지 않고도 안 쓰는 export를 알 수 있어요. CJS의 require와 exports는 실행 중에 계산될 수 있어서 그게 어려워요.
:::
