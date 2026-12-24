---
{
  "title": "브라우저 렌더링 과정",
  "titleEn": "Critical Rendering Path",
  "summary": "HTML과 CSS가 DOM·CSSOM, 렌더 트리, 레이아웃, 페인트, 합성을 거쳐 화면이 돼요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["browser","rendering","performance"],
  "links": [
    {"to":"cs/url-to-page","kind":"builds_on","reason":"HTTP 응답으로 HTML 바이트가 도착한 다음부터가 렌더링 과정이에요. 주소창에 URL을 넣었을 때 일어나는 일의 마지막 단계를 렌더링 과정이 하나씩 펼쳐 보여 줘요."},
    {"to":"javascript/event-loop","kind":"builds_on","reason":"화면 갱신도 이벤트 루프에 들어오는 태스크예요. 스크립트 태스크가 길면 그 뒤의 렌더링이 기다려야 해서 화면이 멈추는 이유를 이벤트 루프에서 볼 수 있어요."},
    {"to":"algorithms/tree-bst","kind":"related","reason":"DOM, CSSOM, 렌더 트리는 모두 부모와 자식으로 이뤄진 트리예요. 레이아웃이 루트부터 트리를 돌며 부모의 너비를 자식에게 물려주는 모습을 트리 순회로 이해할 수 있어요."},
    {"to":"javascript/react-rendering","kind":"contrasts","reason":"React의 렌더는 컴포넌트 함수를 불러 화면 설명을 다시 계산하는 일이고, 브라우저 렌더링은 레이아웃과 페인트로 픽셀을 그리는 일이에요. React가 DOM을 고친 뒤에야 브라우저 렌더링이 일어나니 둘을 구분해 보세요."}
  ],
  "sources": [
    {"title":"Critical rendering path","url":"https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"How browsers work","url":"https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-21"},
    {"title":"HTML Standard — §8.1.7.3 Processing model (update the rendering)","url":"https://html.spec.whatwg.org/multipage/webappapis.html#event-loops","publisher":"WHATWG","kind":"official","accessed":"2026-12-21"},
    {"title":"HTML Standard — The script element (async, defer)","url":"https://html.spec.whatwg.org/multipage/scripting.html","publisher":"WHATWG","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"첫 화면이 늦게 떠요", "스크롤이 버벅여요", "애니메이션이 끊겨요." 이런 문제는 대부분 렌더링 단계 어딘가가 막혀서 생겨요. CSS 파일 하나가 화면 전체를 기다리게 할 수 있고, JavaScript에서 높이를 읽는 한 줄이 브라우저에게 레이아웃을 그 자리에서 다시 하게 만들 수도 있어요.

어느 단계가 무엇을 기다리는지, 무엇을 바꾸면 어느 단계부터 다시 하는지 알아야 고칠 곳이 보여요.

## 이름부터 알고 가요

- **주요 렌더링 경로(critical rendering path)**: HTML, CSS, JavaScript를 받아 화면 픽셀로 바꾸는 단계들의 순서예요.
- **DOM(Document Object Model)**: HTML을 읽어(파싱) 만든 노드 트리예요. 파싱하면서 **조금씩** 자라요.
- **CSSOM(CSS Object Model)**: CSS 규칙을 읽어 만든 구조예요. 뒤 규칙이 앞 규칙을 덮을 수 있어서 **다 받아야** 쓸 수 있어요.
- **렌더 트리(render tree)**: DOM과 CSSOM을 합쳐 **화면에 나타날 노드만** 계산된 스타일과 함께 담은 트리예요.
- **레이아웃(layout)**: 렌더 트리의 상자마다 크기와 위치를 계산하는 일이에요. 처음 이후 다시 하는 걸 리플로(reflow)라고 불러요.
- **페인트(paint)**: 상자를 픽셀로 칠하는 일이에요. 여러 층(레이어, layer)으로 나눠 칠할 수 있어요.
- **합성(compositing)**: 칠한 층들을 올바른 순서로 겹쳐 최종 화면을 만드는 일이에요.
- **렌더링 차단(render-blocking)**: 이게 끝날 때까지 첫 화면을 그리지 않는다는 뜻이에요(CSS). **파서 차단(parser-blocking)**은 이게 끝날 때까지 HTML 읽기를 멈춘다는 뜻이고요(async·defer 속성 없는 script 태그).

비유하면 **인테리어 공사**예요. 도면(DOM)과 마감재 목록(CSSOM)이 다 있어야 실제로 지을 방 목록(렌더 트리)이 나오고, 치수를 재고(레이아웃), 칠하고(페인트), 사진을 찍듯 합쳐요(합성).

## 한 칸씩 따라가 봐요

아래 문서가 도착했어요. 아직 아무것도 그려지지 않았고 DOM도 비어 있어요. a.css 파일에는 두 규칙이 있어요. `display: none` 선언은 상자를 아예 만들지 말라는 뜻이고, `visibility: hidden` 선언은 상자는 두되 보이지만 않게 하라는 뜻이에요.

```html
<!doctype html>
<html>
  <head><link rel="stylesheet" href="a.css"></head>
  <body>
    <h1>제목</h1>
    <p class="hide">숨김</p>
    <p class="ghost">투명</p>
  </body>
</html>
```

```css
/* a.css */
.hide { display: none }
.ghost { visibility: hidden }
```

::: sketch
```json
{"caption":"HTML과 a.css가 DOM, CSSOM, 렌더 트리, 레이아웃, 페인트, 합성을 거쳐 첫 화면이 되는 과정","kind":"frames","width":860,"height":396,"frames":[{"title":"HTML 도착","add":[{"id":"st0","type":"box","x":24,"y":20,"w":126,"h":34,"size":18,"label":"DOM","tone":"red","fill":"hachure"},{"id":"st1","type":"box","x":162,"y":20,"w":126,"h":34,"size":18,"label":"CSSOM","tone":"gray"},{"id":"st2","type":"box","x":300,"y":20,"w":126,"h":34,"size":18,"label":"렌더 트리","tone":"gray"},{"id":"st3","type":"box","x":438,"y":20,"w":126,"h":34,"size":18,"label":"레이아웃","tone":"gray"},{"id":"st4","type":"box","x":576,"y":20,"w":126,"h":34,"size":18,"label":"페인트","tone":"gray"},{"id":"st5","type":"box","x":714,"y":20,"w":126,"h":34,"size":18,"label":"합성","tone":"gray"},{"id":"d0","type":"box","x":24,"y":80,"w":220,"h":30,"size":18,"label":"html","tone":"red"},{"id":"d1","type":"box","x":42,"y":116,"w":202,"h":30,"size":18,"label":"head","tone":"red"},{"id":"d2","type":"box","x":60,"y":152,"w":184,"h":30,"size":18,"label":"link a.css","tone":"red"},{"id":"hc","type":"text","x":268,"y":92,"size":18,"tone":"mute","label":"CSSOM"},{"id":"wait","type":"box","x":268,"y":108,"w":300,"h":32,"size":18,"label":"a.css 받는 중…","tone":"yellow","fill":"solid"},{"id":"hs","type":"text","x":592,"y":92,"size":18,"tone":"mute","label":"화면 (너비 400px)"},{"id":"scr","type":"box","x":592,"y":104,"w":244,"h":160},{"id":"blank","type":"text","x":622,"y":184,"size":18,"tone":"mute","label":"(아직 안 그려요)"}],"note":"HTML을 읽기 시작하면 DOM이 위에서부터 자라요. link 태그를 만나면 a.css 파일을 요청하고, HTML 읽기는 계속해요.","guess":{"ask":"a.css 파일이 오기 전에 h1 요소부터 그릴까요?","choices":["먼저 그려요","CSS를 기다려요"],"answer":["CSS를 기다려요"]}},{"title":"body 읽기","add":[{"id":"d0","type":"box","x":24,"y":80,"w":220,"h":30,"size":18,"label":"html"},{"id":"d1","type":"box","x":42,"y":116,"w":202,"h":30,"size":18,"label":"head"},{"id":"d2","type":"box","x":60,"y":152,"w":184,"h":30,"size":18,"label":"link a.css"},{"id":"d3","type":"box","x":42,"y":188,"w":202,"h":30,"size":18,"label":"body","tone":"red"},{"id":"d4","type":"box","x":60,"y":224,"w":184,"h":30,"size":18,"label":"h1","tone":"red"},{"id":"d5","type":"box","x":60,"y":260,"w":184,"h":30,"size":18,"label":"p.hide","tone":"red"},{"id":"d6","type":"box","x":60,"y":296,"w":184,"h":30,"size":18,"label":"p.ghost","tone":"red"}],"note":"body 안의 h1, p 요소들도 DOM에 들어왔어요. 그래도 화면은 비어 있어요. CSS가 다 와야 그릴 수 있어서 첫 화면이 ==렌더링 차단==돼 있거든요."},{"title":"a.css 도착","remove":["wait"],"add":[{"id":"st0","type":"box","x":24,"y":20,"w":126,"h":34,"size":18,"label":"DOM","tone":"blue"},{"id":"st1","type":"box","x":162,"y":20,"w":126,"h":34,"size":18,"label":"CSSOM","tone":"red","fill":"hachure"},{"id":"d3","type":"box","x":42,"y":188,"w":202,"h":30,"size":18,"label":"body"},{"id":"d4","type":"box","x":60,"y":224,"w":184,"h":30,"size":18,"label":"h1"},{"id":"d5","type":"box","x":60,"y":260,"w":184,"h":30,"size":18,"label":"p.hide"},{"id":"d6","type":"box","x":60,"y":296,"w":184,"h":30,"size":18,"label":"p.ghost"},{"id":"r0","type":"box","x":268,"y":108,"w":300,"h":32,"size":18,"label":".hide → display: none","tone":"red"},{"id":"r1","type":"box","x":268,"y":146,"w":300,"h":32,"size":18,"label":".ghost → visibility: hidden","tone":"red"}],"note":"a.css 파일이 도착해 **CSSOM**이 완성됐어요. 이제 노드마다 어떤 스타일이 붙는지 계산할 수 있어요.","guess":{"ask":"렌더 트리에 들어가는 요소를 모두 고르세요.","choices":["h1","p.hide","p.ghost"],"answer":["h1","p.ghost"]}},{"title":"렌더 트리","add":[{"id":"st1","type":"box","x":162,"y":20,"w":126,"h":34,"size":18,"label":"CSSOM","tone":"blue"},{"id":"st2","type":"box","x":300,"y":20,"w":126,"h":34,"size":18,"label":"렌더 트리","tone":"red","fill":"hachure"},{"id":"d1","type":"box","x":42,"y":116,"w":202,"h":30,"size":18,"label":"head","tone":"gray"},{"id":"d2","type":"box","x":60,"y":152,"w":184,"h":30,"size":18,"label":"link a.css","tone":"gray"},{"id":"d5","type":"box","x":60,"y":260,"w":184,"h":30,"size":18,"label":"p.hide","tone":"gray"},{"id":"r0","type":"box","x":268,"y":108,"w":300,"h":32,"size":18,"label":".hide → display: none"},{"id":"r1","type":"box","x":268,"y":146,"w":300,"h":32,"size":18,"label":".ghost → visibility: hidden"},{"id":"hr","type":"text","x":268,"y":208,"size":18,"tone":"mute","label":"렌더 트리"},{"id":"t0","type":"box","x":268,"y":224,"w":300,"h":30,"size":18,"label":"body","tone":"red"},{"id":"t1","type":"box","x":286,"y":260,"w":282,"h":30,"size":18,"label":"h1","tone":"red"},{"id":"t2","type":"box","x":286,"y":296,"w":282,"h":30,"size":18,"label":"p.ghost","tone":"red"},{"id":"tout","type":"text","x":268,"y":346,"size":18,"tone":"mute","label":"빠진 것: head, p.hide"}],"note":"DOM과 CSSOM을 합쳐 **화면에 나올 노드만** 담아요. head 요소는 그릴 게 없고, p.hide 요소는 display: none이라 빠져요. p.ghost 요소는 안 보여도 자리를 차지하니 남아요."},{"title":"레이아웃","remove":["blank"],"add":[{"id":"st2","type":"box","x":300,"y":20,"w":126,"h":34,"size":18,"label":"렌더 트리","tone":"blue"},{"id":"st3","type":"box","x":438,"y":20,"w":126,"h":34,"size":18,"label":"레이아웃","tone":"red","fill":"hachure"},{"id":"t0","type":"box","x":268,"y":224,"w":300,"h":30,"size":18,"label":"body","tone":"blue"},{"id":"t1","type":"box","x":286,"y":260,"w":282,"h":30,"size":18,"label":"h1","tone":"blue"},{"id":"t2","type":"box","x":286,"y":296,"w":282,"h":30,"size":18,"label":"p.ghost","tone":"blue"},{"id":"bh1","type":"box","x":597,"y":117,"w":234,"h":24,"tone":"red","size":18},{"id":"bgh","type":"box","x":597,"y":154,"w":234,"h":12,"tone":"red"},{"id":"n1","type":"text","x":592,"y":300,"size":18,"label":"h1: y 21, 384×39","tone":"red"},{"id":"n2","type":"text","x":592,"y":330,"size":18,"label":"p.ghost: y 82, 384×19","tone":"red"},{"id":"n3","type":"text","x":592,"y":360,"size":18,"tone":"mute","label":"p.hide: 상자 없음"}],"note":"너비 400px 화면에서 상자마다 위치와 크기를 계산해요. 화면 아래 숫자는 Chromium이 잰 값(px)이에요. h1 상자는 높이 39px, p.ghost 상자는 높이 19px이고, p.hide 요소는 ==상자가 없어요==.","guess":{"ask":"p.ghost 상자에는 무엇이 칠해질까요?","choices":["글자","아무것도 안 칠해요"],"answer":["아무것도 안 칠해요"]}},{"title":"페인트·합성","add":[{"id":"st3","type":"box","x":438,"y":20,"w":126,"h":34,"size":18,"label":"레이아웃","tone":"blue"},{"id":"st4","type":"box","x":576,"y":20,"w":126,"h":34,"size":18,"label":"페인트","tone":"red","fill":"hachure"},{"id":"st5","type":"box","x":714,"y":20,"w":126,"h":34,"size":18,"label":"합성","tone":"red","fill":"hachure"},{"id":"bh1","type":"box","x":597,"y":117,"w":234,"h":24,"tone":"blue","size":18,"label":"제목"},{"id":"bgh","type":"box","x":597,"y":154,"w":234,"h":12,"tone":"gray"},{"id":"n1","type":"text","x":592,"y":300,"size":18,"label":"h1: y 21, 384×39"},{"id":"n2","type":"text","x":592,"y":330,"size":18,"label":"p.ghost: y 82, 384×19"}],"note":"h1 상자에 글자(제목)를 칠하고, 층들을 겹쳐 첫 화면을 만들어요. p.ghost 자리는 높이 19px만큼 **비어 있어요**."}]}
```
:::

위쪽 띠는 지금 단계, 왼쪽은 DOM, 가운데는 CSSOM과 렌더 트리, 오른쪽은 너비 400px 화면이에요. 레이아웃 숫자는 이 문서를 Chromium 148에 너비 400px로 띄워 실제로 잰 값이에요.

첫 화면 뒤에는 JavaScript가 DOM이나 스타일을 바꿀 때마다 필요한 단계부터 다시 해요. HTML 표준의 이벤트 루프는 렌더링할 때가 오면(60Hz 화면이면 약 16.7ms마다) "렌더링 갱신"을 태스크로 큐에 넣어요.

| 바꾼 것 | 보통 다시 하는 단계 |
|---|---|
| 글자 색 | 스타일 → 페인트 → 합성 (크기가 그대로라 레이아웃은 건너뛰어요) |
| 너비, 글자 크기, 노드 추가 | 스타일 → **레이아웃** → 페인트 → 합성 |

## 왜 이렇게 돼요?

1. **CSS가 첫 화면을 막는 이유**: CSS는 뒤 규칙이 앞 규칙을 덮는 캐스케이드(cascade)라, 일부만 보고 그리면 잠시 뒤 모양이 바뀌어요. 스타일 없는 화면이 번쩍이는 것보다 조금 늦게 제대로 그리는 쪽을 골랐어요.
2. **script 태그가 파싱을 막는 이유**: 스크립트는 남은 HTML 자체를 바꿀 수 있고(document.write 메서드), 지금까지 만든 DOM을 읽어요. 그래서 async·defer 속성이 없으면 받아서 실행할 때까지 HTML 읽기를 멈춰요(HTML 표준).
3. **defer와 async 속성**: 둘 다 HTML을 읽는 동안 **함께** 받아요. defer는 파싱이 끝난 뒤 적힌 순서대로 실행하고, async는 받는 즉시 실행해요(순서 보장 없음). `type="module"` 속성의 스크립트는 기본이 defer처럼 동작해요.
4. **강제 동기 레이아웃(forced synchronous layout)**: 브라우저는 보통 바뀐 것을 모았다가 렌더링 갱신 때 한 번에 레이아웃해요. 그런데 스타일을 바꾼 직후 offsetHeight 속성처럼 크기를 읽으면, 정확한 값을 주려고 **그 자리에서** 레이아웃을 해야 해요.

## 이럴 땐 조심해요

- **긴 태스크**: 렌더링 갱신도 태스크라서, 이벤트 핸들러가 100ms 동안 돌면 그동안 화면은 한 번도 갱신되지 않아요. MDN은 60fps가 되려면 한 프레임의 일이 16.7ms 안에 끝나야 한다고 설명해요.
- **읽기·쓰기 번갈아 하기(layout thrashing)**: 반복문 안에서 스타일 쓰기와 크기 읽기를 번갈아 하면 레이아웃을 매번 해요. 읽기를 먼저 모두 하고 쓰기를 나중에 모아요.

```js
// 나쁜 예: 반복마다 쓰기 → 읽기라서 레이아웃을 매번 해요
for (const el of items) { el.style.width = "50%"; total += el.offsetHeight; }
// 좋은 예: 읽기를 먼저 모두, 쓰기는 나중에
const heights = items.map((el) => el.offsetHeight);
items.forEach((el) => { el.style.width = "50%"; });
```

- **크기를 모르는 이미지**: 이미지에 width·height 속성을 안 주면, 이미지가 도착한 뒤 크기가 정해지면서 리플로가 일어나 글이 밀려요(MDN How browsers work의 예). 크기를 미리 주면 막을 수 있어요.
- **레이어 남용**: 일부 요소를 따로 레이어로 올리면 그 층만 다시 합성해서 빠를 수 있지만, 레이어는 메모리를 많이 써서 남용하면 오히려 느려진다고 MDN은 경고해요. 어떤 속성이 레이아웃·페인트를 건너뛰는지는 브라우저 구현마다 달라요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**React의 렌더**

컴포넌트 함수를 다시 불러 화면 설명(요소 트리)을 새로 계산하고, 이전 설명과 비교해 바뀐 DOM만 고쳐요. 순수한 JavaScript 계산이라 픽셀과는 상관없어요.
:::
::: col
**브라우저의 렌더링**

DOM과 CSSOM으로 렌더 트리를 만들고 레이아웃, 페인트, 합성을 해요. React가 DOM을 고친 **뒤에** 일어나고, 메인 스레드에서 JavaScript와 번갈아 돌아요.
:::
::::

같은 "렌더"라는 말이지만 다른 단계예요. React 렌더가 빨라도 DOM 변경이 레이아웃을 크게 흔들면 브라우저 쪽에서 느려질 수 있어요.

## 스스로 확인해 봐요

::: check
`display: none` 선언과 `visibility: hidden` 선언이 붙은 요소는 렌더 트리에서 어떻게 다를까요? 그림의 숫자로 설명해 보세요.

display: none 요소는 자신과 자식 모두 렌더 트리에서 빠져서 상자가 없어요. visibility: hidden 요소는 안 보일 뿐 자리를 차지하니 렌더 트리에 남고, 레이아웃에서 높이 19px 상자를 받았어요(그림의 숫자).
:::

::: check
`<head>` 안에 async·defer 속성 없는 큰 script 태그가 있으면 첫 화면이 왜 늦어질까요? 단계 이름으로 설명해 보세요.

파서가 script 태그를 만나 받아서 실행할 때까지 HTML 읽기가 멈춰요. body의 DOM이 안 만들어지니 렌더 트리, 레이아웃, 페인트도 시작하지 못해요. defer 속성을 붙이면 함께 받고 파싱이 끝난 뒤에 실행해요.
:::

::: check
안 보고 다시 그려 보기: DOM 일곱 칸, CSSOM 두 줄, 렌더 트리, 화면을 그리고 단계마다 무엇이 생기는지 적어 보세요. 첫 화면 뒤에 JavaScript로 h1 요소의 글자 색만 빨갛게 바꾸면 어느 단계부터 다시 할까요?

DOM → CSSOM → 렌더 트리(body, h1, p.ghost) → 레이아웃 → 페인트 → 합성 순서예요. 색만 바뀌면 크기가 그대로라 보통 레이아웃을 건너뛰고 스타일 계산 뒤 페인트부터 다시 해요.
:::
