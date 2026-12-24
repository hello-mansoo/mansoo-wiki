---
{
  "title": "이벤트 전파",
  "titleEn": "Event Propagation · Capturing · Bubbling · Delegation",
  "summary": "클릭은 바깥에서 타깃까지 내려갔다가(캡처) 다시 올라오며(버블) 리스너를 불러요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["dom","events","browser"],
  "links": [
    {"to":"algorithms/tree-bst","kind":"builds_on","reason":"DOM은 부모를 따라 올라갈 수 있는 트리예요. 이벤트 전파의 경로는 타깃에서 부모를 따라 루트까지 올라가며 모은 노드 목록이라, 트리를 알면 캡처와 버블이 그 목록을 두 방향으로 도는 일로 보여요."},
    {"to":"javascript/event-loop","kind":"related","reason":"진짜 클릭은 리스너 하나가 끝날 때마다 호출 스택이 비어서 그 사이에 마이크로태스크가 돌아요. 이벤트 루프의 체크포인트 규칙을 알면 click() 호출과 진짜 클릭의 순서가 왜 다른지 설명돼요."},
    {"to":"javascript/react-rendering","kind":"applies","reason":"React는 17부터 리스너를 루트 컨테이너 하나에 달고, 버블로 올라온 이벤트를 컴포넌트에 나눠 줘요. 이벤트 위임을 라이브러리가 대신 해 주는 셈이라, React의 onClick이 어디서 불리는지 이어서 보세요."},
    {"to":"algorithms/dfs","kind":"related","reason":"깊이 우선 탐색이 내려가며 한 번, 돌아오며 한 번 같은 노드를 지나듯, 이벤트도 경로 위 조상을 캡처 때 한 번, 버블 때 한 번 지나요. 두 그림을 겹쳐 보면 순서가 쉽게 외워져요."}
  ],
  "sources": [
    {"title":"DOM Standard — §2.9 Dispatching events (dispatch, invoke, inner invoke)","url":"https://dom.spec.whatwg.org/","publisher":"WHATWG","kind":"official","accessed":"2026-12-21"},
    {"title":"HTML Standard — clean up after running script (microtask checkpoint when the stack is empty)","url":"https://html.spec.whatwg.org/multipage/webappapis.html","publisher":"WHATWG","kind":"official","accessed":"2026-12-21"},
    {"title":"EventTarget: addEventListener()","url":"https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"Event bubbling","url":"https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"React v17.0 Release Candidate: No New Features — Changes to Event Delegation","url":"https://legacy.reactjs.org/blog/2020/08/10/react-v17-rc.html","publisher":"React team (Meta)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

목록 항목 안의 "삭제" 버튼을 눌렀는데, 항목을 여는 동작까지 같이 실행된 적 있나요? 버튼을 누르면 버튼만 눌린 게 아니라 버튼을 감싼 li, ul, document 노드도 함께 클릭 이벤트를 받기 때문이에요.

이 성질은 버그의 원인이지만 쓸모도 커요. 항목이 천 개여도 ul 하나에만 리스너를 달면 모든 항목의 클릭을 처리할 수 있거든요. 누가 어떤 순서로 불리는지, 어디서 멈출 수 있는지 알면 둘 다 다룰 수 있어요.

## 이름부터 알고 가요

- **이벤트 전파(event propagation)**: 이벤트 하나가 DOM 트리의 경로를 따라 여러 노드의 리스너를 차례로 부르는 일이에요. DOM(Document Object Model)은 브라우저가 HTML 문서를 트리 모양으로 만든 거예요.
- **리스너(listener)**: addEventListener 메서드로 노드에 달아 둔 함수예요. 이벤트가 오면 불려요.
- **타깃(target)**: 이벤트가 실제로 일어난 가장 안쪽 노드예요. 리스너 안에서는 e.target 속성으로 읽어요.
- **경로(path)**: 타깃에서 부모를 따라 window 객체까지 올라가며 모은 노드 목록이에요.
- **캡처 단계(capturing phase)**: 경로를 바깥에서 타깃 쪽으로 내려가며, `capture: true` 옵션으로 단 리스너를 불러요.
- **타깃 단계(at target)**: 타깃 자신에 달린 리스너를 불러요.
- **버블 단계(bubbling phase)**: 타깃의 부모부터 바깥쪽으로 올라가며 보통 리스너를 불러요. focus 이벤트처럼 거품이 없는(bubbles 속성이 false인) 이벤트는 이 단계를 건너뛰어요.
- **이벤트 위임(event delegation)**: 조상 하나에 리스너를 달고, e.target 속성으로 실제 대상을 가려 처리하는 방법이에요.

연못에 돌을 던지면 돌은 바닥까지 가라앉고, 거품(bubble)은 다시 수면으로 올라오죠? 캡처는 가라앉는 길, 버블은 거품이 올라오는 길이에요.

## 한 칸씩 따라가 봐요

`<ul><li data-id="7"><button>` 구조에서 버튼을 클릭해요. 경로는 button → li → ul → document(→ window)예요. document 노드와 ul 요소에는 캡처용·버블용 리스너를 하나씩, button 요소에는 둘을 달았어요. button 요소는 버블용을 **먼저** 등록했어요. ul 요소에는 위임용 리스너도 하나 더 있어요.

브라우저 대신 Node에서 DOM 표준을 구현한 라이브러리 jsdom으로 돌렸어요. e.eventPhase 속성은 지금 단계를 숫자 1(캡처), 2(타깃), 3(버블)로 알려 줘요.

```js
const { JSDOM } = require("jsdom");                 // jsdom 25.0.1
const { window } = new JSDOM(`<ul><li data-id="7"><button>삭제</button></li></ul>`);
const doc = window.document;
const ul = doc.querySelector("ul"), btn = doc.querySelector("button");
const phase = ["", "캡처", "타깃", "버블"];          // e.eventPhase: 1, 2, 3
const on = (node, name, capture) =>
  node.addEventListener("click", (e) => console.log(`${name}: ${phase[e.eventPhase]}`), { capture });

on(doc, "document", true);
on(ul, "ul", true);
on(btn, "button(버블용)", false);                    // 먼저 등록했지만…
on(btn, "button(캡처용)", true);
on(ul, "ul", false);
on(doc, "document", false);
ul.addEventListener("click", (e) => console.log("위임: li", e.target.closest("li").dataset.id));

btn.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
```

실행 결과 (jsdom 25.0.1을 설치한 폴더에서 node로 실행)

```text
document: 캡처
ul: 캡처
button(캡처용): 타깃
button(버블용): 타깃
ul: 버블
위임: li 7
document: 버블
```

::: sketch
```json
{"caption":"버튼 클릭이 document에서 button까지 내려갔다가(캡처) 다시 올라오며(버블) 리스너를 부르는 순서","kind":"frames","width":780,"height":440,"frames":[{"title":"클릭 직전","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"ink","label":"클릭 직전: 경로를 정해요"},{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"label":"document"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"label":"ul"},{"id":"li","type":"box","x":80,"y":152,"w":308,"h":216},{"id":"li_n","type":"text","x":96,"y":178,"size":19,"label":"li  data-id=7"},{"id":"button","type":"box","x":108,"y":210,"w":252,"h":130,"size":20,"label":"button  삭제"},{"id":"outh","type":"text","x":494,"y":82,"size":18,"tone":"mute","label":"출력"}],"note":"버튼을 클릭하면 브라우저는 먼저 **경로**를 정해요. button → li → ul → document 순서예요. 아직 아무 리스너도 불리지 않았어요.","guess":{"ask":"가장 먼저 불리는 리스너는 어느 노드에 달린 걸까요?","choices":["document","ul","button"],"answer":["document"]}},{"title":"캡처: document","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"첫 바퀴: 바깥 → 안 (캡처)"},{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360,"tone":"red"},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"tone":"red","label":"document"},{"id":"dir","type":"arrow","x":462,"y":84,"x2":462,"y2":330,"tone":"blue"},{"id":"o0","type":"text","x":494,"y":118,"size":18,"tone":"red","label":"document: 캡처"}],"note":"첫 바퀴는 바깥에서 안으로 내려가요. 맨 바깥 document 노드의 ==캡처용 리스너==가 먼저 불려 \"document: 캡처\" 줄이 찍혀요."},{"title":"캡처: ul","add":[{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"label":"document"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288,"tone":"red"},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"tone":"red","label":"ul"},{"id":"o0","type":"text","x":494,"y":118,"size":18,"label":"document: 캡처"},{"id":"o1","type":"text","x":494,"y":152,"size":18,"tone":"red","label":"ul: 캡처"}],"note":"한 칸 안쪽 ul 요소의 캡처용 리스너가 불려요(\"ul: 캡처\"). li 요소에는 리스너가 없어서 그냥 지나가요.","guess":{"ask":"button에서는 어느 리스너가 먼저 불릴까요?","choices":["버블용 (먼저 등록)","캡처용 (나중 등록)"],"answer":["캡처용 (나중 등록)"]}},{"title":"타깃: 캡처용","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"red","label":"타깃에 도착"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"label":"ul"},{"id":"button","type":"box","x":108,"y":210,"w":252,"h":130,"size":20,"tone":"red","fill":"hachure","label":"button  삭제"},{"id":"o1","type":"text","x":494,"y":152,"size":18,"label":"ul: 캡처"},{"id":"o2","type":"text","x":494,"y":186,"size":18,"tone":"red","label":"button(캡처용): 타깃"}],"note":"타깃(button 요소)에 왔어요. 등록은 나중이었지만 **캡처용이 먼저** 불려요(\"button(캡처용): 타깃\"). 첫 바퀴는 캡처용만 부르거든요."},{"title":"타깃: 버블용","add":[{"id":"o2","type":"text","x":494,"y":186,"size":18,"label":"button(캡처용): 타깃"},{"id":"o3","type":"text","x":494,"y":220,"size":18,"tone":"red","label":"button(버블용): 타깃"}],"note":"둘째 바퀴(안에서 바깥으로)가 시작돼요. 타깃의 보통 리스너가 불려요(\"button(버블용): 타깃\").","guess":{"ask":"타깃 다음에 리스너가 불리는 노드는?","choices":["li","ul","document"],"answer":["ul"]}},{"title":"버블: ul","add":[{"id":"phase","type":"text","x":24,"y":28,"size":20,"tone":"blue","label":"둘째 바퀴: 안 → 바깥 (버블)"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288,"tone":"red"},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"tone":"red","label":"ul"},{"id":"button","type":"box","x":108,"y":210,"w":252,"h":130,"size":20,"label":"button  삭제"},{"id":"dir","type":"arrow","x":462,"y":330,"x2":462,"y2":84,"tone":"blue"},{"id":"o3","type":"text","x":494,"y":220,"size":18,"label":"button(버블용): 타깃"},{"id":"o4","type":"text","x":494,"y":254,"size":18,"tone":"red","label":"ul: 버블"},{"id":"o5","type":"text","x":494,"y":288,"size":18,"tone":"red","label":"위임: li 7"}],"note":"거품처럼 올라가 ul 요소에 닿아요. ul 요소의 버블용 리스너, 이어서 **위임 리스너**가 불려요. 위임 리스너는 타깃(button 요소)에서 closest 메서드로 li 요소를 찾아 data-id 값(==7==)을 읽어요.","guess":{"ask":"아직 남은 리스너는 몇 개일까요?","choices":["0개","1개","2개"],"answer":["1개"]}},{"title":"버블: document","add":[{"id":"document","type":"box","x":24,"y":56,"w":420,"h":360,"tone":"red"},{"id":"document_n","type":"text","x":40,"y":82,"size":19,"tone":"red","label":"document"},{"id":"ul","type":"box","x":52,"y":104,"w":364,"h":288},{"id":"ul_n","type":"text","x":68,"y":130,"size":19,"label":"ul"},{"id":"o4","type":"text","x":494,"y":254,"size":18,"label":"ul: 버블"},{"id":"o5","type":"text","x":494,"y":288,"size":18,"label":"위임: li 7"},{"id":"o6","type":"text","x":494,"y":322,"size":18,"tone":"red","label":"document: 버블"}],"note":"마지막으로 document 노드의 버블용 리스너가 불리고 전파가 끝나요. 오른쪽 7줄이 위 실행 결과와 같아요."}]}
```
:::

빨간 상자는 지금 리스너가 불리는 노드, 파란 화살표는 이벤트가 가는 방향이에요. 오른쪽에 찍힌 줄이 하나씩 쌓여요.

## 왜 이렇게 돼요?

1. **조상도 받는 이유**: 버튼 안의 아이콘을 눌러도 사용자는 "버튼을 눌렀다"고 생각해요. 조상까지 이벤트가 가야 안쪽 구조와 상관없이 처리할 수 있어요.
2. **두 방향인 이유**: 캡처는 조상이 안쪽보다 먼저 가로채야 할 때(화면 전체 단축키 같은), 버블은 보통 처리와 위임에 써요.
3. **타깃에서 캡처용이 먼저인 이유**: DOM 표준의 dispatch 알고리즘은 경로를 두 바퀴 돌아요. 첫 바퀴(바깥 → 안)는 캡처용만, 둘째 바퀴(안 → 바깥)는 보통 리스너만 불러요. 타깃은 두 바퀴에 모두 있어서, 등록 순서와 상관없이 캡처용이 먼저예요.
4. **위임이 되는 이유**: 리스너는 항목 수와 상관없이 하나예요. 나중에 추가한 항목의 클릭도 거품처럼 ul 요소까지 올라오니 따로 달 필요가 없어요.

## 이럴 땐 조심해요

- **stopPropagation 메서드는 다음 노드로 가는 것만 막아요.** 같은 노드에 남은 리스너는 계속 불려요. 그것까지 막으려면 stopImmediatePropagation 메서드를 써요. jsdom에서 span 요소에 리스너 둘을 달고 첫째에서 stopPropagation 메서드를 부르니, 둘째는 불리고 ul 요소의 리스너는 안 불렸어요.
- **preventDefault 메서드는 전파와 상관없어요.** 링크 이동, 폼 제출 같은 기본 동작만 취소해요. `passive: true` 옵션으로 단 리스너에서는 무시돼요.
- **진짜 클릭과 click() 호출은 순서가 달라요.** 진짜 클릭은 리스너 하나가 끝날 때마다 호출 스택이 비어서, 그 사이에 마이크로태스크(Promise 콜백)가 돌아요. 스크립트가 click 메서드를 부르면 부른 코드가 스택에 남아 있어서 마이크로태스크가 모든 리스너 뒤로 밀려요. Chromium 148에서 리스너 두 개(Promise 콜백을 등록하는 L1, 그다음 L2)를 달고 확인했더니, 진짜 클릭은 L1 → L1-micro → L2, click 호출은 L1 → L2 → click 반환 → L1-micro였어요. 테스트 코드와 실제 사용이 다르게 움직일 수 있는 이유예요.
- **위임할 때 타깃이 더 안쪽일 수 있어요.** 버튼 안 아이콘(span 요소)이 타깃일 수 있으니 closest 메서드로 원하는 조상을 찾고, 그 조상이 위임한 ul 안에 있는지 contains 메서드로 확인해요.
- **React도 위임을 써요.** React 17부터 리스너를 루트 컨테이너 하나에 달아요. onClickCapture 같은 캡처 단계용 이름도 있어요.

## 스스로 확인해 봐요

::: check
타깃 노드에 버블용 리스너를 먼저, 캡처용 리스너를 나중에 등록했어요. 어느 것이 먼저 불릴까요? 이유도 말해 보세요.

캡처용이에요. 첫 바퀴(바깥 → 안)에서 타깃의 캡처용 리스너를, 둘째 바퀴(안 → 바깥)에서 보통 리스너를 부르니까 등록 순서보다 바퀴가 먼저예요.
:::

::: check
위 예제에서 li 요소에도 버블용 리스너를 하나 달면, 출력 일곱 줄 중 어디에 끼어들까요? 먼저 맞혀 보고 그림을 다시 따라가 보세요.

"button(버블용): 타깃" 바로 다음, "ul: 버블" 앞이에요. 버블은 타깃의 부모(li)부터 바깥으로 올라가니까요.
:::

::: check
할 일 1,000개에 삭제 버튼이 있어요. 위임으로 처리하는 코드의 뼈대를 쓰고, 새 항목을 추가해도 동작하는 이유를 말해 보세요.

`ul.addEventListener("click", (e) => { const b = e.target.closest("button.delete"); if (b && ul.contains(b)) remove(b.closest("li").dataset.id); })` 코드예요. 새 항목의 클릭도 버블로 ul 요소까지 올라오니 리스너를 따로 달 필요가 없어요.
:::
