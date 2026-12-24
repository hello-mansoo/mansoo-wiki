---
{
  "title": "React 렌더링과 상태",
  "titleEn": "Re-render · State · Hooks",
  "summary": "렌더는 컴포넌트 함수를 다시 부르는 일이고, 실제 DOM은 바뀐 곳만 고쳐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["react","state","hooks"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"javascript/equality-coercion","kind":"builds_on","reason":"React는 새 state가 이전과 같은지 Object.is로 판정해요. 같은 객체를 고쳐 다시 넣으면 Object.is 결과가 true라 렌더를 건너뛰니, 동등 비교 규칙이 바탕이에요."},
    {"to":"algorithms/tree-bst","kind":"builds_on","reason":"렌더 결과는 요소 트리이고, React는 이전 트리와 새 트리를 같은 자리끼리 비교해 바뀐 DOM만 고쳐요. 트리를 알면 재조정이 어떤 순서로 도는지 보여요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"목록 자식의 key는 이전 렌더의 같은 항목을 찾는 이름표예요. React가 남은 자식을 key로 찾는 맵에 넣어 순서가 바뀐 항목도 맞춰 찾는 방법을 해시 테이블에서 볼 수 있어요."},
    {"to":"javascript/event-loop","kind":"related","reason":"이벤트 핸들러 안의 set 호출은 바로 렌더하지 않고 모아 둬요. 핸들러가 끝난 뒤 한 번에 처리하는 시점을 이벤트 루프의 태스크 규칙으로 이어서 이해할 수 있어요."}
  ],
  "sources": [
    {"title":"Render and Commit","url":"https://react.dev/learn/render-and-commit","publisher":"React (Meta)","kind":"official","accessed":"2026-12-21"},
    {"title":"State as a Snapshot","url":"https://react.dev/learn/state-as-a-snapshot","publisher":"React (Meta)","kind":"official","accessed":"2026-12-21"},
    {"title":"Queueing a Series of State Updates","url":"https://react.dev/learn/queueing-a-series-of-state-updates","publisher":"React (Meta)","kind":"official","accessed":"2026-12-21"},
    {"title":"Updating Objects in State","url":"https://react.dev/learn/updating-objects-in-state","publisher":"React (Meta)","kind":"official","accessed":"2026-12-21"},
    {"title":"useState — Caveats (Object.is bail-out, may still call your component)","url":"https://react.dev/reference/react/useState","publisher":"React (Meta)","kind":"official","accessed":"2026-12-21"},
    {"title":"memo — skipping re-rendering when props are unchanged","url":"https://react.dev/reference/react/memo","publisher":"React (Meta)","kind":"official","accessed":"2026-12-22"},
    {"title":"React v18.0 — New Feature: Automatic Batching","url":"https://react.dev/blog/2022/03/29/react-v18","publisher":"React (Meta)","kind":"official","accessed":"2026-12-21"},
    {"title":"Rules of Hooks","url":"https://react.dev/reference/rules/rules-of-hooks","publisher":"React (Meta)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`setCount(count + 1)` 호출을 세 번 했는데 숫자가 1만 늘어요. 객체를 고쳐서 넣었는데 화면이 그대로예요. 부모가 다시 그려지면 아무것도 안 바뀐 자식 함수까지 다시 불려요. 왜 그럴까요?

모두 두 규칙에서 나와요. state는 **렌더마다 고정된 사진**이고, set 함수는 **다음 렌더를 예약**할 뿐이에요. 그리고 렌더는 화면 설명을 처음부터 다시 계산하지만, 실제 DOM은 **바뀐 곳만** 고쳐요.

## 이름부터 알고 가요

- **React**: 화면을 컴포넌트(component)라는 함수로 나눠 만드는 라이브러리예요. 컴포넌트는 "지금 화면이 어떻게 생겨야 하는지"를 돌려주는 함수예요.
- **렌더(render)**: React가 컴포넌트 함수를 호출해 화면 설명(요소 트리, element tree)을 얻는 일이에요. 픽셀을 그리는 브라우저 렌더링과는 다른 단계예요.
- **재조정(reconciliation)**: 새 요소 트리와 이전 트리를 같은 자리끼리 비교해 다른 곳을 찾는 일이에요.
- **커밋(commit)**: 찾은 차이만 실제 DOM에 반영하는 일이에요.
- **상태(state)**: React가 컴포넌트 밖에 보관했다가 렌더마다 넘겨주는 값이에요. useState 훅이 "이번 렌더의 값"과 "다음 값을 예약하는 set 함수"를 돌려줘요.
- **스냅숏(snapshot)**: 한 렌더 안에서 state 값은 바뀌지 않아요. 그 렌더에서 만든 이벤트 핸들러도 그 값을 기억해요(클로저).
- **업데이트 큐(update queue)**: set 호출이 쌓이는 줄이에요. 다음 렌더에서 차례로 적용돼요. 한 이벤트 안의 set 호출을 모아 렌더를 한 번만 하는 걸 일괄 처리(batching)라고 해요.
- **훅(hook)**: use로 시작하는 함수예요. React는 훅을 **호출 순서**로 구분해요.

비유하면 렌더는 **설계도를 새로 그리는 일**, 커밋은 **바뀐 벽만 고치는 공사**예요. 설계도는 매번 처음부터 그려도 싸지만, 공사는 비싸니까 다른 곳만 해요.

## 한 칸씩 따라가 봐요

Counter 컴포넌트는 Title 자식 컴포넌트, 숫자를 보여 주는 p 요소, 버튼 둘을 그려요. plus3 버튼은 `setCount(count + 1)` 호출을 세 번, fn3 버튼은 `setCount((c) => c + 1)` 호출을 세 번 해요. h 함수는 React.createElement 함수를 줄여 쓴 이름이에요. 브라우저 대신 jsdom 위에서 돌리고, MutationObserver 객체로 실제 DOM에서 바뀐 곳을 기록했어요.

```js
const { JSDOM } = require("jsdom");                      // jsdom 25.0.1
const dom = new JSDOM("<div id=root></div>");
Object.assign(globalThis, { window: dom.window, document: dom.window.document, IS_REACT_ACT_ENVIRONMENT: true });
const React = require("react");                         // react 19.2.7
const { createRoot } = require("react-dom/client");
const h = React.createElement;

function Title() {
  console.log("  렌더 Title");
  return h("h1", null, "카운터");
}
function Counter() {
  const [count, setCount] = React.useState(0);
  console.log("  렌더 Counter: count =", count);
  const plus3 = () => { setCount(count + 1); setCount(count + 1); setCount(count + 1); };
  const fn3 = () => { setCount((c) => c + 1); setCount((c) => c + 1); setCount((c) => c + 1); };
  return h("div", null, h(Title), h("p", null, count),
    h("button", { id: "plus3", onClick: plus3 }), h("button", { id: "fn3", onClick: fn3 }));
}

const watch = new window.MutationObserver(() => {});
watch.observe(document.body, { subtree: true, childList: true, characterData: true });
React.act(() => createRoot(document.getElementById("root")).render(h(Counter)));
watch.takeRecords();
for (const id of ["plus3", "fn3"]) {
  console.log("클릭", id);
  React.act(() => document.getElementById(id).click());
  const where = watch.takeRecords().map((m) => m.target.parentNode.nodeName);
  console.log("  DOM에서 바뀐 곳:", where.join(", "), "→", document.querySelector("p").textContent);
}
```

실행 결과 (jsdom 25.0.1과 react 19.2.7을 설치한 폴더에서 node로 실행)

```text
  렌더 Counter: count = 0
  렌더 Title
클릭 plus3
  렌더 Counter: count = 1
  렌더 Title
  DOM에서 바뀐 곳: P → 1
클릭 fn3
  렌더 Counter: count = 4
  렌더 Title
  DOM에서 바뀐 곳: P → 4
```

::: sketch
```json
{"caption":"클릭할 때마다 Counter가 트리 전체를 다시 렌더하고, 이전 트리와 비교해 p의 글자만 DOM에 고치는 과정","kind":"frames","width":800,"height":420,"frames":[{"title":"첫 렌더","add":[{"id":"hl","type":"text","x":24,"y":36,"size":18,"tone":"mute","label":"지금 화면의 트리"},{"id":"L0","type":"box","x":24,"y":64,"w":330,"h":36,"size":19,"label":"Counter  count = 0"},{"id":"L1","type":"box","x":46,"y":108,"w":308,"h":36,"size":19,"label":"div"},{"id":"L2","type":"box","x":68,"y":152,"w":286,"h":36,"size":19,"label":"Title → h1  카운터"},{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  0"},{"id":"L4","type":"box","x":68,"y":240,"w":286,"h":36,"size":19,"label":"button  plus3"},{"id":"L5","type":"box","x":68,"y":284,"w":286,"h":36,"size":19,"label":"button  fn3"},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"mute","label":"업데이트 큐: (비었어요)"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"mute","label":"DOM 변경: 없음"}],"note":"처음 렌더에서 Counter 함수가 불려 count = 0인 트리를 만들고, 그대로 DOM이 생겼어요. Title 함수도 한 번 불렸어요.","guess":{"ask":"plus3 버튼을 누르면 다음 렌더의 count는?","choices":["1","3"],"answer":["1"]}},{"title":"plus3 클릭","add":[{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"red","label":"업데이트 큐: 1로 바꿔 × 3 (스냅숏 count = 0)"}],"note":"plus3 버튼의 핸들러는 첫 렌더에서 만들어져서 그 렌더의 count 값(==0==)을 기억해요. \"0 + 1로 바꿔\"를 세 번 큐에 넣을 뿐, 아직 아무것도 다시 그리지 않아요."},{"title":"다시 렌더","add":[{"id":"hr","type":"text","x":430,"y":36,"size":18,"tone":"mute","label":"새로 렌더한 트리"},{"id":"R0","type":"box","x":430,"y":64,"w":346,"h":36,"size":19,"label":"Counter  count = 1","tone":"blue"},{"id":"R1","type":"box","x":452,"y":108,"w":324,"h":36,"size":19,"label":"div","tone":"blue"},{"id":"R2","type":"box","x":474,"y":152,"w":302,"h":36,"size":19,"label":"Title → h1  카운터","tone":"blue"},{"id":"R3","type":"box","x":474,"y":196,"w":302,"h":36,"size":19,"label":"p  1","tone":"blue"},{"id":"R4","type":"box","x":474,"y":240,"w":302,"h":36,"size":19,"label":"button  plus3","tone":"blue"},{"id":"R5","type":"box","x":474,"y":284,"w":302,"h":36,"size":19,"label":"button  fn3","tone":"blue"},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"ink","label":"업데이트 큐: 1로 바꿔 × 3 (스냅숏 count = 0)"}],"note":"핸들러가 끝나면 큐를 처리해요. 세 번 모두 \"1로 바꿔\"라서 새 count 값(**1**)이 나와요. React가 Counter 함수를 다시 불러 오른쪽 새 트리를 만들어요. 바뀐 게 없는 Title 함수도 다시 불려요.","guess":{"ask":"실제 DOM에서 바뀌는 곳은?","choices":["div 전체","h1과 p","p의 글자만"],"answer":["p의 글자만"]}},{"title":"같은 자리 비교","add":[{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  0","tone":"red","fill":"hachure"},{"id":"R0","type":"box","x":430,"y":64,"w":346,"h":36,"size":19,"label":"Counter  count = 1"},{"id":"R1","type":"box","x":452,"y":108,"w":324,"h":36,"size":19,"label":"div"},{"id":"R2","type":"box","x":474,"y":152,"w":302,"h":36,"size":19,"label":"Title → h1  카운터"},{"id":"R3","type":"box","x":474,"y":196,"w":302,"h":36,"size":19,"label":"p  1","tone":"red","fill":"hachure"},{"id":"R4","type":"box","x":474,"y":240,"w":302,"h":36,"size":19,"label":"button  plus3"},{"id":"R5","type":"box","x":474,"y":284,"w":302,"h":36,"size":19,"label":"button  fn3"},{"id":"c0","type":"text","x":384,"y":82,"size":22,"tone":"gray","label":"="},{"id":"c1","type":"text","x":384,"y":126,"size":22,"tone":"gray","label":"="},{"id":"c2","type":"text","x":384,"y":170,"size":22,"tone":"gray","label":"="},{"id":"c3","type":"text","x":384,"y":214,"size":22,"tone":"red","label":"≠"},{"id":"c4","type":"text","x":384,"y":258,"size":22,"tone":"gray","label":"="},{"id":"c5","type":"text","x":384,"y":302,"size":22,"tone":"gray","label":"="},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"mute","label":"업데이트 큐: (비었어요)"}],"note":"두 트리를 같은 자리끼리 비교해요. 요소 종류와 글자가 모두 같고, **p의 글자만** 달라요."},{"title":"커밋","remove":["hr","R0","R1","R2","R3","R4","R5","c0","c1","c2","c3","c4","c5"],"add":[{"id":"L0","type":"box","x":24,"y":64,"w":330,"h":36,"size":19,"label":"Counter  count = 1"},{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  1","tone":"red","fill":"hachure"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"blue","label":"DOM 변경: p의 글자 0 → 1 (한 곳)"}],"note":"커밋은 다른 곳만 DOM에 반영해요. MutationObserver가 기록한 변경도 ==p 한 곳==이에요. 이제 이 트리가 지금 화면이에요.","guess":{"ask":"이번엔 fn3 버튼이에요. 다음 렌더의 count는?","choices":["2","4"],"answer":["4"]}},{"title":"fn3 클릭","add":[{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  1"},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"red","label":"업데이트 큐: c → c + 1 × 3: 1 → 2 → 3 → 4"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"mute","label":"DOM 변경: 없음"}],"note":"fn3 버튼은 \"앞 값에 1 더해\"라는 함수를 세 번 넣어요. 큐를 처리할 때 앞 결과를 이어받아 1 → 2 → 3 → 4 순서로 바뀌어요."},{"title":"렌더하고 커밋","add":[{"id":"L3","type":"box","x":68,"y":196,"w":286,"h":36,"size":19,"label":"p  1","tone":"red","fill":"hachure"},{"id":"hr","type":"text","x":430,"y":36,"size":18,"tone":"mute","label":"새로 렌더한 트리"},{"id":"R0","type":"box","x":430,"y":64,"w":346,"h":36,"size":19,"label":"Counter  count = 4"},{"id":"R1","type":"box","x":452,"y":108,"w":324,"h":36,"size":19,"label":"div"},{"id":"R2","type":"box","x":474,"y":152,"w":302,"h":36,"size":19,"label":"Title → h1  카운터"},{"id":"R3","type":"box","x":474,"y":196,"w":302,"h":36,"size":19,"label":"p  4","tone":"red","fill":"hachure"},{"id":"R4","type":"box","x":474,"y":240,"w":302,"h":36,"size":19,"label":"button  plus3"},{"id":"R5","type":"box","x":474,"y":284,"w":302,"h":36,"size":19,"label":"button  fn3"},{"id":"c0","type":"text","x":384,"y":82,"size":22,"tone":"gray","label":"="},{"id":"c1","type":"text","x":384,"y":126,"size":22,"tone":"gray","label":"="},{"id":"c2","type":"text","x":384,"y":170,"size":22,"tone":"gray","label":"="},{"id":"c3","type":"text","x":384,"y":214,"size":22,"tone":"red","label":"≠"},{"id":"c4","type":"text","x":384,"y":258,"size":22,"tone":"gray","label":"="},{"id":"c5","type":"text","x":384,"y":302,"size":22,"tone":"gray","label":"="},{"id":"q","type":"text","x":24,"y":350,"size":19,"tone":"mute","label":"업데이트 큐: (비었어요)"},{"id":"dom","type":"text","x":24,"y":392,"size":19,"tone":"blue","label":"DOM 변경: p의 글자 1 → 4 (한 곳)"}],"note":"새 트리(count = 4)를 만들고 비교해 이번에도 p의 글자만 고쳐요. Title 함수는 세 번 불렸지만 h1 요소는 한 번도 바뀌지 않았어요."}]}
```
:::

왼쪽은 지금 화면에 있는 트리, 오른쪽은 새로 렌더한 트리예요. 빨간 칸은 두 트리에서 다른 곳, 아래 줄은 업데이트 큐와 실제 DOM 변경이에요.

## 왜 이렇게 돼요?

1. **렌더가 함수 호출인 이유**: 화면을 state의 함수로 두면 어떤 state에서든 화면을 처음부터 다시 계산할 수 있어요. "어디를 고칠지"를 개발자가 추적하지 않아도 돼요.
2. **바뀐 곳만 커밋하는 이유**: DOM을 고치면 브라우저가 레이아웃과 페인트를 다시 해야 해서 비싸요. 그래서 이전 트리와 비교해 다른 곳만 고쳐요. 위에서 Title 함수는 매번 불렸지만 h1 요소는 한 번도 안 바뀌었어요.
3. **스냅숏인 이유**: 한 렌더 안에서 값이 중간에 바뀌면, 같은 렌더에서 만든 화면과 핸들러가 서로 다른 값을 보게 돼요(react.dev "State as a Snapshot").
4. **모아서 처리하는 이유**: set 호출마다 렌더하면 중간 상태가 보이고 일도 늘어요. 그래서 핸들러가 끝난 뒤 큐를 한꺼번에 적용해요. plus3 버튼의 큐는 "1로 바꿔" 세 번이라 결과가 1이고, fn3 버튼의 큐는 "앞 값에 1 더해" 세 번이라 1 → 2 → 3 → 4가 돼요.

## 이럴 땐 조심해요

- **같은 객체를 고쳐 넣으면 안 바뀌어요.** React는 새 state를 Object.is 함수로 이전 값과 비교해요. `user.name = "lee"; setUser(user)` 코드는 같은 참조라 렌더를 건너뛰어요. 같은 환경에서 돌려 보니 렌더 횟수는 1 그대로, 화면은 kim 그대로였어요. `setUser({ ...user, name: "park" })` 코드처럼 새 객체를 넣으니 렌더가 한 번 더 돌고 화면도 바뀌었어요(park).
- **오래된 클로저(stale closure)**: 의존성 배열이 빈 useEffect 훅 안의 setInterval 콜백은 첫 렌더의 count 값을 계속 봐요. `c => c + 1` 같은 함수를 넘기면 돼요.
- **훅 순서**: if 문 안에서 훅을 부르면 렌더마다 호출 순서가 달라져 엉뚱한 state가 연결돼요(Rules of Hooks).
- **key**: 목록에서 인덱스를 key로 쓰면, 앞에 항목을 끼워 넣을 때 key가 밀려 다른 항목의 state가 엉뚱한 줄에 붙어요. 항목 고유의 id 값을 써요.
- **자식도 다시 불려요.** 부모가 렌더되면 자식 함수도 기본으로 다시 불려요(위의 Title). props가 같을 때 건너뛰려면 React.memo 함수로 감싸요.

## 스스로 확인해 봐요

::: check
plus3 버튼이 숫자를 1만 올리는 이유를 "스냅숏"과 "큐"라는 말로 설명해 보세요.

세 줄 모두 같은 렌더의 스냅숏 count 값(0)을 읽어 "1로 바꿔"를 세 번 큐에 넣어요. 큐를 처리하면 1, 1, 1이라 결과는 1이에요.
:::

::: check
`user.name = "lee"; setUser(user)` 코드가 화면을 못 바꾼 이유와, 고친 코드를 써 보세요.

같은 객체 참조라 Object.is 결과가 true여서 React가 렌더를 건너뛰어요. `setUser({ ...user, name: "lee" })` 코드처럼 새 객체를 넣어요.
:::

::: check
안 보고 다시 그려 보기: 이전 트리와 새 트리를 나란히 그리고 같은 자리끼리 비교해 보세요. 그다음 fn3 버튼을 한 번 더 누르면 숫자는 몇이 되고, DOM에서는 어디가 바뀔까요?

숫자는 4에서 7이 돼요. 트리에서 다른 곳은 p 요소의 글자뿐이라, 실제 DOM도 그 글자 하나만 바뀌어요.
:::
