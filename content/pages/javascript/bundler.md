---
{
  "title": "번들러",
  "titleEn": "Bundler · Vite · Tree Shaking",
  "summary": "진입 파일에서 import를 따라가 쓰이는 코드만 모으고, 안 쓰는 export는 지워요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["bundler","vite","tree-shaking"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"algorithms/dfs","kind":"builds_on","reason":"번들러는 진입 파일에서 import를 간선으로 삼아 모듈 그래프를 깊이 우선으로 돌아요. 한 번 본 모듈을 다시 넣지 않는 방문 표시까지 깊이 우선 탐색과 똑같아요."},
    {"to":"javascript/garbage-collection","kind":"related","reason":"트리 셰이킹은 진입점에서 닿는 코드만 남기고, 가비지 컬렉션의 표시 단계는 루트에서 닿는 객체만 남겨요. 둘 다 '닿을 수 있음'으로 살릴 것을 정하니 나란히 보면 좋아요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"번들러는 파일 이름에 내용 해시를 붙여요. 내용이 바뀌면 이름도 바뀌니 CDN과 브라우저가 파일을 오래 캐시해도 안전한 이유를 캐시와 CDN에서 이어서 보세요."},
    {"to":"cs/http","kind":"related","reason":"번들은 작은 모듈 수백 개를 요청 몇 개로 줄여요. 중첩 import마다 생기는 HTTP 왕복이 왜 첫 화면을 늦추는지 HTTP에서 확인할 수 있어요."}
  ],
  "sources": [
    {"title":"Why Vite","url":"https://vite.dev/guide/why.html","publisher":"Vite","kind":"official","accessed":"2026-12-22"},
    {"title":"Building for Production","url":"https://vite.dev/guide/build.html","publisher":"Vite","kind":"official","accessed":"2026-12-21"},
    {"title":"Features — Dynamic Import","url":"https://vite.dev/guide/features.html","publisher":"Vite","kind":"official","accessed":"2026-12-21"},
    {"title":"Rollup — Introduction (Tree-shaking)","url":"https://rollupjs.org/introduction/","publisher":"Rollup","kind":"official","accessed":"2026-12-21"},
    {"title":"Tree Shaking (sideEffects)","url":"https://webpack.js.org/guides/tree-shaking/","publisher":"webpack","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

앱 코드와 npm 패키지는 작은 모듈(module) 수백, 수천 개로 나뉘어 있어요. 브라우저가 이걸 그대로 받으면 어떻게 될까요? import 줄을 하나 읽을 때마다 다음 파일을 요청해야 해서 왕복이 쌓여요. `import React from "react"` 줄처럼 패키지 이름만 적은 import는 어디서 받아야 할지 브라우저가 몰라요. 쓰지도 않는 함수까지 내려받는 낭비도 생기고요.

번들러는 빌드할 때 이 연결을 미리 따라가서, 필요한 코드만 파일 몇 개로 묶어 줘요.

## 이름부터 알고 가요

- **번들러(bundler)**: 진입 파일에서 import를 따라가 모듈 그래프를 만들고, 브라우저가 바로 받을 파일(청크, chunk)로 합치는 도구예요. Rollup, esbuild, webpack, Rolldown 등이 있어요.
- **모듈 그래프(module graph)**: 파일을 점으로, import를 화살표로 둔 방향 그래프예요.
- **트리 셰이킹(tree shaking)**: 그래프에서 실제로 쓰는 export만 남기고 나머지를 지우는 일이에요. 나무를 흔들어 마른 잎을 떨어뜨린다는 뜻이에요. ES 모듈의 import·export가 실행 전에 정해져 있어서 가능해요.
- **부수 효과(side effect)**: import만 해도 일어나는 일이에요. 최상위 console.log 호출, 전역 변수 수정, CSS 넣기 같은 거요. 번들러는 안전하려고 이런 코드는 남겨요.
- **코드 분할(code splitting)**: `import()` 식(동적 import)이 있는 곳에서 그래프를 잘라, 따로 내려받는 청크로 만드는 일이에요.
- **Vite**: 개발할 때는 소스를 번들 없이 브라우저의 ES 모듈로 보내고, 배포 빌드 때만 번들하는 도구예요.

이사 짐 싸기와 비슷해요. 쓰는 물건만 상자에 담고(트리 셰이킹), 가끔 쓰는 물건은 따로 작은 상자에 담아 필요할 때 여는 거예요(코드 분할).

## 한 칸씩 따라가 봐요

파일이 세 개 있어요. main.js 파일은 math.js 파일의 add 함수만 쓰고, 버튼을 누를 때만 heavy.js 파일을 불러와요. math.js 파일에는 아무도 안 쓰는 mul 함수와, 불러오기만 해도 도는 console.log 줄이 있어요. 아래 코드는 이 세 파일을 메모리에 두고, 이 저장소의 Vite 6.4.3이 배포 빌드에 쓰는 Rollup 4.61.1로 묶어요. memory 플러그인은 파일 이름을 받으면 위 문자열을 내주는 작은 함수 묶음이에요.

```js
const { rollup } = require("rollup");              // rollup 4.61.1
const files = {
  "main.js": `import { add } from "./math.js";
console.log(add(1, 2));
document.querySelector("button").onclick = async () => {
  const { chart } = await import("./heavy.js");
  console.log(chart());
};`,
  "math.js": `export function add(a, b) { return a + b; }
export function mul(a, b) { return a * b; }
console.log("math.js 로드됨");`,
  "heavy.js": `export const chart = () => "차트";`,
};
const memory = { name: "memory", resolveId: (id) => id.replace("./", ""), load: (id) => files[id] };
(async () => {
  const bundle = await rollup({ input: "main.js", plugins: [memory] });
  const { output } = await bundle.generate({ format: "es" });
  for (const chunk of output) console.log(`--- ${chunk.fileName}\n${chunk.code.trim()}`);
})();
```

실행 결과 (rollup 4.61.1을 설치한 폴더에서 node로 실행)

```text
--- main.js
function add(a, b) { return a + b; }
console.log("math.js 로드됨");

console.log(add(1, 2));
document.querySelector("button").onclick = async () => {
  const { chart } = await import('./heavy-D4HSysow.js');
  console.log(chart());
};
--- heavy-D4HSysow.js
const chart = () => "차트";

export { chart };
```

::: sketch
```json
{"caption":"Rollup이 main.js에서 import를 따라가 add만 남기고 mul을 지우며, 동적 import를 따로 떼어 내는 과정","kind":"frames","width":800,"height":412,"frames":[{"title":"진입 파일","add":[{"id":"hg","type":"text","x":24,"y":32,"size":18,"tone":"mute","label":"모듈 그래프"},{"id":"main","type":"box","x":24,"y":56,"w":180,"h":48,"size":20,"label":"main.js","tone":"red"},{"id":"used","type":"text","x":24,"y":384,"size":19,"tone":"blue","label":"쓰는 이름: 아직 없음"}],"note":"번들러는 진입 파일(main.js)부터 읽어요. 아직 다른 파일은 몰라요. 읽은 파일의 import 줄이 다음에 갈 곳을 알려 줘요.","guess":{"ask":"진입 파일이 맨 위 import 줄로 바로 불러오는 파일은?","choices":["math.js","heavy.js","둘 다"],"answer":["math.js"]}},{"title":"정적 import","add":[{"id":"main","type":"box","x":24,"y":56,"w":180,"h":48,"size":20,"label":"main.js"},{"id":"math","type":"box","x":24,"y":172,"w":260,"h":170,"tone":"red"},{"id":"math_n","type":"text","x":40,"y":196,"size":19,"tone":"red","label":"math.js"},{"id":"e1","type":"arrow","x":90,"y":106,"x2":90,"y2":168,"tone":"blue"},{"id":"e1l","type":"text","x":102,"y":138,"size":18,"tone":"blue","label":"import { add }"},{"id":"r_add","type":"box","x":40,"y":214,"w":228,"h":34,"size":18,"label":"add(a, b)"},{"id":"r_mul","type":"box","x":40,"y":254,"w":228,"h":34,"size":18,"label":"mul(a, b)"},{"id":"r_side","type":"box","x":40,"y":294,"w":228,"h":34,"size":18,"label":"console.log(…) 부수 효과"},{"id":"used","type":"text","x":24,"y":384,"size":19,"tone":"blue","label":"쓰는 이름: add"}],"note":"맨 위의 import 줄을 따라 math.js 파일을 읽어요. 진입 파일이 여기서 가져오는 이름은 **add 하나**예요."},{"title":"동적 import","add":[{"id":"math","type":"box","x":24,"y":172,"w":260,"h":170},{"id":"math_n","type":"text","x":40,"y":196,"size":19,"tone":"mute","label":"math.js"},{"id":"heavy","type":"box","x":320,"y":172,"w":180,"h":80,"tone":"red"},{"id":"heavy_n","type":"text","x":336,"y":196,"size":19,"tone":"red","label":"heavy.js"},{"id":"r_chart","type":"box","x":336,"y":210,"w":148,"h":34,"size":18,"label":"chart"},{"id":"e2","type":"arrow","x":204,"y":92,"x2":370,"y2":168,"tone":"yellow"},{"id":"e2l","type":"text","x":300,"y":104,"size":18,"tone":"ink","label":"import() 분할"},{"id":"used","type":"text","x":24,"y":384,"size":19,"tone":"blue","label":"쓰는 이름: add, chart"}],"note":"버튼 핸들러 안의 `import()` 식은 ==분할 지점==이에요. heavy.js 파일도 그래프에 넣되, 따로 떼어 낼 파일로 표시해요. 여기서 쓰는 이름은 chart 하나예요.","guess":{"ask":"mul 함수는 결과 파일에 남을까요?","choices":["남아요","지워져요"],"answer":["지워져요"]}},{"title":"표시하기","add":[{"id":"r_add","type":"box","x":40,"y":214,"w":228,"h":34,"size":18,"label":"add(a, b)","tone":"blue","fill":"hachure"},{"id":"r_mul","type":"box","x":40,"y":254,"w":228,"h":34,"size":18,"label":"mul(a, b)","tone":"red","fill":"hachure"},{"id":"r_side","type":"box","x":40,"y":294,"w":228,"h":34,"size":18,"label":"console.log(…) 부수 효과","tone":"yellow","fill":"solid"},{"id":"heavy","type":"box","x":320,"y":172,"w":180,"h":80},{"id":"heavy_n","type":"text","x":336,"y":196,"size":19,"tone":"mute","label":"heavy.js"},{"id":"r_chart","type":"box","x":336,"y":210,"w":148,"h":34,"size":18,"label":"chart","tone":"blue","fill":"hachure"}],"note":"진입점에서 닿는 코드에 표시해요. add 함수와 chart 함수는 쓰여요. mul 함수는 아무도 import하지 않아요. console.log 줄은 불러오기만 해도 도는 **부수 효과**라 남겨야 해요.","guess":{"ask":"math.js 파일의 console.log 줄은?","choices":["남아요","지워져요"],"answer":["남아요"]}},{"title":"흔들어 지우기","add":[{"id":"r_mul","type":"box","x":40,"y":254,"w":228,"h":34,"size":18,"label":"mul(a, b)  ✕","tone":"gray"}],"note":"표시 안 된 mul 함수를 흔들어 떨어뜨려요. Rollup의 기록에도 math.js 파일의 남은 export는 add 하나, 지운 export는 mul 하나예요.","guess":{"ask":"결과 파일은 몇 개일까요?","choices":["1개","2개","3개"],"answer":["2개"]}},{"title":"청크 나누기","remove":["r_mul"],"add":[{"id":"ho","type":"text","x":560,"y":32,"size":18,"tone":"mute","label":"결과 파일"},{"id":"c1","type":"box","x":560,"y":56,"w":216,"h":166},{"id":"c1n","type":"text","x":574,"y":80,"size":19,"tone":"blue","label":"main.js"},{"id":"c1r0","type":"box","x":574,"y":96,"w":188,"h":34,"size":18,"label":"add(a, b)","tone":"blue","fill":"hachure"},{"id":"c1r1","type":"box","x":574,"y":136,"w":188,"h":34,"size":18,"label":"console.log(…)","tone":"yellow","fill":"solid"},{"id":"c1r2","type":"box","x":574,"y":176,"w":188,"h":34,"size":18,"label":"main.js 본문","tone":"blue","fill":"hachure"},{"id":"c2","type":"box","x":560,"y":250,"w":216,"h":92},{"id":"c2n","type":"text","x":574,"y":274,"size":18,"tone":"blue","label":"heavy-D4HSysow.js"},{"id":"c2r","type":"box","x":574,"y":292,"w":188,"h":34,"size":18,"label":"chart","tone":"blue","fill":"hachure"}],"note":"남은 코드를 파일로 묶어요. ==main.js== 파일에는 add 함수, 부수 효과 줄, main 본문이 들어가고, heavy 코드는 이름에 내용 해시가 붙은 **heavy-D4HSysow.js** 파일로 따로 나와요."}]}
```
:::

왼쪽은 번들러가 따라간 모듈 그래프, 오른쪽은 만들어진 파일이에요. 파란 칸은 남는 코드, 빨간 칸은 지워지는 코드, 노란 칸은 부수 효과라서 남기는 코드예요.

## 왜 이렇게 돼요?

1. **ES 모듈이어야 하는 이유**: import·export는 파일 맨 위에 고정된 문법이라, 실행하지 않고도 "누가 무엇을 쓰는지"를 확정할 수 있어요. CommonJS의 `require(변수)` 호출이나 `module.exports[이름] = …` 대입은 실행해 봐야 알 수 있어서 지우기 어려워요.
2. **부수 효과를 남기는 이유**: 그 줄이 전역 상태를 바꾸는지 번들러가 증명하지 못하면, 지웠을 때 동작이 달라질 수 있어요. 그래서 package.json의 `"sideEffects": false` 설정이나 `/*#__PURE__*/` 주석처럼 "순수해요"라는 표시가 있을 때만 지워요.
3. **개발 때 번들하지 않는 이유**: Vite 문서에 따르면 잘 안 바뀌는 의존 패키지만 한 번 미리 묶고, 자주 바뀌는 소스는 요청받을 때 파일 단위로 ES 모듈로 보내요. 그래서 앱이 커져도 개발 서버가 바로 떠요.
4. **그래도 배포는 묶는 이유**: 같은 문서는 중첩 import마다 생기는 네트워크 왕복 때문에, 배포용으로는 여전히 번들이 필요하다고 설명해요.

## 이럴 땐 조심해요

- **도구 버전에 따라 달라요.** 이 저장소의 Vite 6.4.3은 의존 패키지 미리 묶기에 esbuild, 배포 빌드에 Rollup을 써요(package.json 확인). 지금 Vite 공식 문서는 이 둘을 하나로 합친 Rolldown을 소개해요. 버전을 올리면 출력 모양이 달라질 수 있어요.
- **타입 검사는 안 해요.** Vite와 esbuild는 TypeScript 타입을 지우기만 해요. 오류 검사는 `tsc --noEmit` 명령을 따로 돌려야 해요.
- **배럴 파일**: index.js 파일 하나에서 수십 개를 다시 export하는 패키지는, 부수 효과를 판단하기 어려우면 하나만 import해도 나머지가 남을 수 있어요.
- **동적 import 경로**: Vite 문서에 따르면 변수가 섞인 import 경로는 점과 빗금(`./`)으로 시작하고 확장자로 끝나는 등 규칙을 지킬 때만 묶어요.
- **파일 이름의 해시**: heavy-D4HSysow.js 이름의 뒷부분은 내용에서 계산한 값이에요. 내용이 바뀌면 이름도 바뀌어서 브라우저가 옛 파일을 캐시에서 잘못 꺼내 쓰지 않아요.

::: fold
**Python을 안다면**

Python에는 번들 단계가 없어요. import 문을 만나면 sys.path에서 파일을 찾아 **모듈 전체를 실행**하고, 안 쓰는 함수도 메모리에 올려요. 서버에서 한 번 시작해 오래 도는 프로그램이라 내려받는 크기가 문제 되지 않거든요. 브라우저의 JavaScript는 사용자마다 네트워크로 내려받으니, 빌드 때 그래프를 분석해 크기를 줄이는 일이 중요해요.
:::

## 스스로 확인해 봐요

::: check
mul 함수는 지워졌는데 math.js 파일의 console.log 줄은 남은 이유는 뭘까요?

mul 함수는 아무도 import하지 않아서 진입점에서 닿지 않아요. console.log 줄은 모듈을 불러오기만 해도 도는 부수 효과라, 지우면 동작이 바뀌니까 남겨요.
:::

::: check
heavy.js 파일이 main.js 청크에 합쳐지지 않고 따로 나온 이유와, 그래서 좋은 점을 말해 보세요.

동적 `import()` 식은 "실행 중 필요할 때 불러올게요"라는 분할 지점이에요. 따로 떼어 두면 첫 화면에서는 받지 않고, 버튼을 누를 때만 내려받아요.
:::

::: check
안 보고 다시 그려 보기: 세 파일(main.js, math.js, heavy.js)을 점으로 그리고 화살표를 이은 다음, 남는 export에 동그라미를 쳐 보세요. main.js 파일이 mul 함수도 import해서 쓰면 결과 파일은 어떻게 바뀔까요?

add 함수와 chart 함수에 동그라미가 가요. mul 함수도 쓰면 main.js 청크에 mul 함수가 함께 들어가고, heavy 청크는 그대로예요.
:::
