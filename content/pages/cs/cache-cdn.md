---
{
  "title": "캐시와 CDN",
  "titleEn": "HTTP Cache · CDN",
  "summary": "받은 응답을 정한 시간 동안 다시 쓰고, 지나면 바뀌었는지만 묻는 HTTP 캐시와 그 공유판 CDN이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["http","cache","cdn","web"],
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"캐시 규칙은 Cache-Control·ETag 같은 HTTP 응답 헤더와 304 상태 코드로 전해져서, HTTP 요청·응답의 모양을 먼저 알면 캐시가 읽혀요."},
    {"to":"cs/memory-hierarchy","kind":"related","reason":"느린 원본의 사본을 가까이 두고 적중하면 원본에 가지 않는다는 원리가 CPU 캐시와 HTTP 캐시에 똑같아요. 거리가 칩 안에서 지구 반대편으로 바뀌었을 뿐이에요."},
    {"to":"cs/dns","kind":"related","reason":"DNS 답도 TTL 초 동안 저장했다가 다시 물어요. 유효 시간이 끝나기 전엔 바뀐 원본을 모르는 같은 문제가 HTTP 캐시와 DNS 캐시에 함께 있어요."},
    {"to":"data-db/cache-consistency","kind":"then","reason":"유효 시간 안에는 낡은 값을 줄 수 있다는 HTTP 캐시의 약점이, 서버 안 캐시와 데이터베이스 사이의 일관성 문제로 그대로 이어져요."},
    {"to":"cs/hash-encrypt-encode","kind":"related","reason":"ETag는 내용의 해시로 만들 수 있고(RFC 9110 §8.8.3.1), 파일 이름에 내용 해시를 넣으면 내용이 바뀔 때 주소도 바뀌어 캐시가 저절로 새로워져요."}
  ],
  "sources": [
    {"title":"RFC 9111 HTTP Caching, §1, §3.5, §4 (Age), §4.2 Freshness, §4.3 Validation, §5.2.2 Response Directives","url":"https://www.rfc-editor.org/rfc/rfc9111","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 9110 HTTP Semantics, §8.8.3 ETag, §13.1.2 If-None-Match, §15.4.5 304 Not Modified","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-21"},
    {"title":"HTTP caching — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching","publisher":"Mozilla","kind":"official","accessed":"2026-12-21"},
    {"title":"CDN — MDN Web Docs Glossary","url":"https://developer.mozilla.org/en-US/docs/Glossary/CDN","publisher":"Mozilla","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

같은 로고 이미지를 페이지를 열 때마다 지구 반대편 서버에서 다시 받아야 할까요? 그렇다고 한 번 받은 걸 영원히 쓰면, 서버가 로고를 바꿨을 땐 어떻게 알까요?

매번 다시 받으면 시간과 회선이 낭비되고, 서버는 같은 일을 수없이 반복해요. 영원히 쓰면 바뀐 내용을 못 봐요. HTTP 캐시(HTTP cache)는 **"얼마 동안은 묻지 말고 다시 쓰세요, 그 뒤에는 바뀌었는지만 물어보세요"**라는 규칙으로 둘 사이를 정해요. CDN은 같은 규칙을 여러 사용자가 함께 쓰는 캐시에 적용한 거예요.

## 이름부터 알고 가요

- **캐시(cache)**: 응답을 저장해 뒀다가 같은 요청에 다시 쓰는 저장소예요(RFC 9111 §1). 한 사용자용은 **개인 캐시(private cache)**(브라우저 캐시), 여러 사용자가 함께 쓰면 **공유 캐시(shared cache)**예요.
- **CDN(Content Delivery Network, 콘텐츠 전송 네트워크)**: 여러 지역에 공유 캐시 서버를 두고 사용자에게 가까운 곳에서 답하는 네트워크예요. 지역마다 있는 그 서버를 **엣지(edge)**라고 불러요.
- **신선함(freshness)**: 저장된 응답의 나이(age)가 유효 기간보다 작은 상태예요. RFC 9111 §4.2는 `response_is_fresh = (freshness_lifetime > current_age)` 식으로 적어요.
- **`Cache-Control: max-age=N`**: 나이가 N초를 넘으면 낡은(stale) 것으로 보라는 응답 지시예요(§5.2.2.1).
- **검증(validation)**: 낡은 사본이 아직 맞는지 원본 서버에 묻는 일이에요(§4.3).
- **ETag(entity tag)**: 응답 내용의 버전 표시예요(RFC 9110 §8.8.3). 캐시는 `If-None-Match` 헤더에 담아 물어요.
- **304 Not Modified**: "가진 것 그대로 쓰세요"라는 본문 없는 답이에요(RFC 9110 §15.4.5).
- **적중(hit)과 실패(miss)**: 캐시에 쓸 만한 사본이 있으면 적중, 없어서 원본까지 가면 실패예요.

비유하면 캐시는 **냉장고**예요. 유통기한(max-age) 안이면 그냥 꺼내 먹고, 지나면 가게에 "그거 아직 같은 거죠?"라고 전화해서(검증) 같다면 그대로 먹어요(304). CDN은 동네마다 있는 **공용 냉장고**예요.

## 한 칸씩 따라가 봐요

원본 서버에는 내용 v1과 `"v1"` ETag가 있고, 응답에 `Cache-Control: max-age=60` 헤더를 붙여 보내요. CDN 엣지는 처음엔 비어 있어요. 같은 동네의 사용자 A와 B가 번갈아 같은 파일을 요청해요.

::: sketch
```json
{"caption": "CDN 엣지(공유 캐시) 하나를 두 사용자가 140초 동안 함께 쓸 때: MISS → HIT → 304 → HIT → 낡은 v1 → 200 v2", "kind": "frames", "width": 880, "height": 470, "frames": [{"title": "처음", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "사용자 A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "사용자 B", "size": 19}, {"id": "edge", "type": "box", "x": 300, "y": 36, "w": 280, "h": 114, "tone": "mute"}, {"id": "orig", "type": "box", "x": 700, "y": 36, "w": 160, "h": 114, "tone": "mute"}, {"id": "eh", "type": "text", "x": 314, "y": 56, "label": "CDN 엣지 (공유 캐시)", "size": 19}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "사본 없음", "tone": "mute", "size": 19}, {"id": "oh", "type": "text", "x": 714, "y": 56, "label": "원본 서버", "size": 19}, {"id": "o1", "type": "text", "x": 714, "y": 92, "label": "내용 v1", "size": 19}, {"id": "o2", "type": "text", "x": 714, "y": 126, "label": "ETag \"v1\"", "size": 19}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "아직 아무도 요청하지 않았어요", "tone": "mute", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "원본까지 간 횟수 0 / 요청 0", "tone": "mute", "size": 18}, {"id": "ah", "type": "text", "x": 20, "y": 262, "label": "시간(초) · 파란 막대 = 묻지 않고 다시 쓰는 60초", "tone": "mute", "size": 18}, {"id": "axis", "type": "line", "x": 60, "y": 376, "x2": 830, "y2": 376, "tone": "mute"}, {"id": "tk0", "type": "text", "x": 55, "y": 404, "label": "0", "tone": "mute", "size": 18}, {"id": "tk30", "type": "text", "x": 204, "y": 404, "label": "30", "tone": "mute", "size": 18}, {"id": "tk60", "type": "text", "x": 358, "y": 404, "label": "60", "tone": "mute", "size": 18}, {"id": "tk90", "type": "text", "x": 512, "y": 404, "label": "90", "tone": "mute", "size": 18}, {"id": "tk120", "type": "text", "x": 661, "y": 404, "label": "120", "tone": "mute", "size": 18}, {"id": "tk150", "type": "text", "x": 815, "y": 404, "label": "150", "tone": "mute", "size": 18}], "note": "CDN 엣지는 비어 있고, 원본 서버엔 v1이 있어요. 원본은 응답에 `max-age=60` 지시를 붙여서 '**60초** 동안은 묻지 말고 다시 쓰세요'라고 알려요.", "guess": {"ask": "A의 첫 요청은 어떻게 될까요?", "choices": ["HIT", "MISS"], "answer": ["MISS"]}}, {"title": "t=0 A: MISS", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "사용자 A", "size": 19, "tone": "red"}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "사본 v1 · ETag \"v1\"", "tone": "red", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "나이 0초 · max-age 60초", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 60, "x2": 296, "y2": 93, "tone": "red"}, {"id": "up", "type": "arrow", "x": 584, "y": 70, "x2": 696, "y2": 70, "tone": "red"}, {"id": "down", "type": "arrow", "x": 696, "y": 118, "x2": 584, "y2": 118, "label": "200 v1", "tone": "red", "size": 18}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=0 · 사용자 A: 사본 없음(MISS) → 원본 200 → 저장", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "원본까지 간 횟수 1 / 요청 1", "tone": "mute", "size": 18}, {"id": "w0", "type": "box", "x": 60, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "solid"}, {"id": "m0", "type": "circle", "x": 60, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml0", "type": "text", "x": 40, "y": 346, "label": "MISS", "tone": "red", "size": 18}], "note": "A의 첫 요청은 엣지에 사본이 없어서 결과는 **MISS**, 곧 실패예요. 엣지가 원본에서 200과 v1을 받아 저장하고 A에게 줘요. 이때부터 ==60초 동안 신선==해요.", "guess": {"ask": "t=30에 B가 같은 걸 물으면?", "choices": ["HIT", "MISS"], "answer": ["HIT"]}}, {"title": "t=30 B: HIT", "remove": ["up", "down"], "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "사용자 A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "사용자 B", "size": 19, "tone": "red"}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "사본 v1 · ETag \"v1\"", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "나이 30초 · max-age 60초", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 126, "x2": 296, "y2": 93, "tone": "red"}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=30 · 사용자 B: 나이 30 < 60 → 적중(HIT), 원본에 안 가요 → v1", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "원본까지 간 횟수 1 / 요청 2", "tone": "mute", "size": 18}, {"id": "w0", "type": "box", "x": 60, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "m0", "type": "circle", "x": 60, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml0", "type": "text", "x": 40, "y": 346, "label": "MISS", "size": 18}, {"id": "m1", "type": "circle", "x": 214, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml1", "type": "text", "x": 199, "y": 346, "label": "HIT", "tone": "red", "size": 18}], "note": "B가 같은 파일을 물어요. 사본 나이 30초 < 60초라 **HIT**, 원본에 안 가요. B는 A가 받아 둔 사본을 받았어요. 이게 ==공유 캐시==의 힘이에요.", "guess": {"ask": "t=70, 사본 나이 70초. 엣지는 어떻게 할까요?", "choices": ["그냥 줘요", "원본에 확인해요"], "answer": ["원본에 확인해요"]}}, {"title": "t=70 A: 304", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "사용자 A", "size": 19, "tone": "red"}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "사용자 B", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "나이 0초 · max-age 60초", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 60, "x2": 296, "y2": 93, "tone": "red"}, {"id": "up", "type": "arrow", "x": 584, "y": 70, "x2": 696, "y2": 70, "tone": "red"}, {"id": "down", "type": "arrow", "x": 696, "y": 118, "x2": 584, "y2": 118, "label": "304", "tone": "red", "size": 18}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=70 · 사용자 A: 나이 70 ≥ 60 → If-None-Match \"v1\" → 304", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "원본까지 간 횟수 2 / 요청 3", "tone": "mute", "size": 18}, {"id": "w1", "type": "box", "x": 419, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "solid"}, {"id": "m1", "type": "circle", "x": 214, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml1", "type": "text", "x": 199, "y": 346, "label": "HIT", "size": 18}, {"id": "m2", "type": "circle", "x": 419, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml2", "type": "text", "x": 404, "y": 346, "label": "304", "tone": "red", "size": 18}], "note": "t=70, 나이 70초라 낡았어요. 엣지는 ETag를 들고 '아직 v1이죠?'라고 원본에 물어요. 그대로라서 본문 없는 답(**304**)이 오고, 사본은 ==다시 신선==해져요."}, {"title": "t=100 B: HIT", "remove": ["up", "down"], "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "사용자 A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "사용자 B", "size": 19, "tone": "red"}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "나이 30초 · max-age 60초", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 126, "x2": 296, "y2": 93, "tone": "red"}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=100 · 사용자 B: 나이 30 < 60 → 적중(HIT), 원본에 안 가요 → v1", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "원본까지 간 횟수 2 / 요청 4", "tone": "mute", "size": 18}, {"id": "w1", "type": "box", "x": 419, "y": 290, "w": 308, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "m2", "type": "circle", "x": 419, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml2", "type": "text", "x": 404, "y": 346, "label": "304", "size": 18}, {"id": "m3", "type": "circle", "x": 573, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml3", "type": "text", "x": 558, "y": 346, "label": "HIT", "tone": "red", "size": 18}], "note": "t=100, 304로 시계가 t=70에 다시 맞춰져서 나이는 30초예요. 결과는 **HIT**, 적중이에요."}, {"title": "t=120 원본 변경", "remove": ["req"], "add": [{"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "사용자 B", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "나이 50초 · max-age 60초", "size": 19}, {"id": "o1", "type": "text", "x": 714, "y": 92, "label": "내용 v2", "tone": "red", "size": 19}, {"id": "o2", "type": "text", "x": 714, "y": 126, "label": "ETag \"v2\"", "tone": "red", "size": 19}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=120 · 원본 내용이 v2로 바뀌었어요 (엣지는 몰라요)", "tone": "red", "size": 19}, {"id": "m3", "type": "circle", "x": 573, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml3", "type": "text", "x": 558, "y": 346, "label": "HIT", "size": 18}, {"id": "chg", "type": "line", "x": 676, "y": 282, "x2": 676, "y2": 384, "tone": "red"}, {"id": "chgl", "type": "text", "x": 646, "y": 438, "label": "원본 v2", "tone": "red", "size": 18}], "note": "t=120, 원본 내용이 새 버전(**v2**)으로 바뀌었어요. 하지만 엣지는 묻지 않는 동안이라 이 사실을 몰라요.", "guess": {"ask": "t=125에 A가 받는 건?", "choices": ["v1", "v2"], "answer": ["v1"]}}, {"title": "t=125 A: 낡은 v1", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "사용자 A", "size": 19, "tone": "red"}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "나이 55초 · max-age 60초", "tone": "red", "size": 19}, {"id": "o1", "type": "text", "x": 714, "y": 92, "label": "내용 v2", "size": 19}, {"id": "o2", "type": "text", "x": 714, "y": 126, "label": "ETag \"v2\"", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 60, "x2": 296, "y2": 93, "tone": "red"}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=125 · 사용자 A: 나이 55 < 60 → 적중(HIT), 원본에 안 가요 → v1", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "원본까지 간 횟수 2 / 요청 5", "tone": "mute", "size": 18}, {"id": "m5", "type": "circle", "x": 702, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml5", "type": "text", "x": 687, "y": 346, "label": "HIT", "tone": "red", "size": 18}], "note": "t=125, A에게 ==옛 버전(v1)==이 나가요. 나이 55초 < 60초라 규칙상 신선하거든요. max-age는 '이만큼은 낡아도 괜찮아요'라는 약속이에요.", "guess": {"ask": "t=140에 B는 무엇을 받을까요?", "choices": ["HIT v1", "304 v1", "200 v2"], "answer": ["200 v2"]}}, {"title": "t=140 B: 200 v2", "add": [{"id": "uA", "type": "box", "x": 20, "y": 36, "w": 120, "h": 48, "label": "사용자 A", "size": 19}, {"id": "uB", "type": "box", "x": 20, "y": 102, "w": 120, "h": 48, "label": "사용자 B", "size": 19, "tone": "red"}, {"id": "e1", "type": "text", "x": 314, "y": 92, "label": "사본 v2 · ETag \"v2\"", "tone": "red", "size": 19}, {"id": "e2", "type": "text", "x": 314, "y": 126, "label": "나이 0초 · max-age 60초", "tone": "red", "size": 19}, {"id": "req", "type": "arrow", "x": 144, "y": 126, "x2": 296, "y2": 93, "tone": "red"}, {"id": "up", "type": "arrow", "x": 584, "y": 70, "x2": 696, "y2": 70, "tone": "red"}, {"id": "down", "type": "arrow", "x": 696, "y": 118, "x2": 584, "y2": 118, "label": "200 v2", "tone": "red", "size": 18}, {"id": "status", "type": "text", "x": 20, "y": 182, "label": "t=140 · 사용자 B: 나이 70 ≥ 60 → If-None-Match \"v1\" → 200 v2", "tone": "red", "size": 19}, {"id": "count", "type": "text", "x": 20, "y": 216, "label": "원본까지 간 횟수 3 / 요청 6", "tone": "mute", "size": 18}, {"id": "w2", "type": "box", "x": 779, "y": 290, "w": 51, "h": 28, "tone": "blue", "fill": "solid"}, {"id": "m5", "type": "circle", "x": 702, "y": 376, "r": 6, "tone": "blue", "fill": "solid"}, {"id": "ml5", "type": "text", "x": 687, "y": 346, "label": "HIT", "size": 18}, {"id": "m6", "type": "circle", "x": 779, "y": 376, "r": 6, "tone": "red", "fill": "solid"}, {"id": "ml6", "type": "text", "x": 764, "y": 346, "label": "200", "tone": "red", "size": 18}], "note": "t=140, 나이 70초라 다시 물어요. 이번엔 ETag가 달라서 코드(**200**)와 새 본문(v2)이 와요. 요청 6번에 원본까지 간 건 **3번**뿐이에요."}]}
```
:::

위는 사용자, CDN 엣지, 원본 서버예요. 아래 시간 축의 파란 막대가 "묻지 않고 다시 쓰는 60초"이고, 막대 위 글자가 그때의 결과예요. 나이는 "지금 − 저장(또는 마지막 검증) 시각"으로 간단히 했어요. 실제 계산은 `Age`, `Date` 헤더까지 쓰는 RFC 9111 §4.2.3의 식이에요.

```python
MAX_AGE = 60                                  # 응답 헤더 Cache-Control: max-age=60
origin = {"body": "v1", "etag": '"v1"'}       # 원본 서버의 지금 내용과 ETag
edge = None                                   # CDN 엣지의 사본: 본문, ETag, 저장 시각
trips = 0                                     # 원본 서버까지 간 횟수

def get(user, now):
    global edge, trips
    if edge and MAX_AGE > now - edge["saved"]:          # 신선함: max-age > 나이
        return f"{user}: 나이 {now - edge['saved']} → 적중(HIT), 원본에 안 감 → {edge['body']}"
    trips += 1
    if edge:                                            # 낡음: ETag를 들고 원본에 확인
        note = f"{user}: 낡음 → If-None-Match: {edge['etag']}"
        if edge["etag"] == origin["etag"]:
            edge["saved"] = now                         # 304: 본문 없이 '그대로 써요'
            return f"{note} → 304, 사본 재사용 → {edge['body']}"
    else:
        note = f"{user}: 사본 없음(MISS)"
    edge = {"body": origin["body"], "etag": origin["etag"], "saved": now}
    return f"{note} → 200, 새 본문 저장 → {edge['body']}"

for now, who in [(0, "A"), (30, "B"), (70, "A"), (100, "B"), (120, None), (125, "A"), (140, "B")]:
    if who is None:
        origin.update(body="v2", etag='"v2"')
        print(f"t={now}: (원본 내용이 v2로 바뀜)")
    else:
        print(f"t={now}: {get(who, now)}")
print("원본까지 간 횟수:", trips, "/ 요청 6번")
```

실행 결과

```text
t=0: A: 사본 없음(MISS) → 200, 새 본문 저장 → v1
t=30: B: 나이 30 → 적중(HIT), 원본에 안 감 → v1
t=70: A: 낡음 → If-None-Match: "v1" → 304, 사본 재사용 → v1
t=100: B: 나이 30 → 적중(HIT), 원본에 안 감 → v1
t=120: (원본 내용이 v2로 바뀜)
t=125: A: 나이 55 → 적중(HIT), 원본에 안 감 → v1
t=140: B: 낡음 → If-None-Match: "v1" → 200, 새 본문 저장 → v2
원본까지 간 횟수: 3 / 요청 6번
```

B는 t=30에 원본에 한 번도 안 가고 A가 받아 둔 사본을 받았어요. 이게 공유 캐시의 힘이에요. t=70의 304 덕분에 사본의 나이가 0으로 돌아가서(RFC 9111 §4.3.4), t=100에는 나이가 30이에요. 그리고 **t=125에는 원본이 이미 v2인데도 v1을 줘요.** 신선한 동안엔 묻지 않으니까요.

## 왜 이렇게 돼요?

1. 묻지 않고 다시 쓰면 왕복 자체가 사라져서 가장 빨라요. 대신 그동안 바뀐 내용을 몰라요. `max-age` 값은 "이만큼은 낡아도 괜찮아요"라는 원본 서버의 약속이에요.
2. 기간이 지나도 내용은 그대로인 경우가 많아요. 그래서 본문 전체 대신 ETag만 비교하는 304로 전송량을 줄여요.
3. 공유 캐시는 여러 사람에게 같은 사본을 줘서, 사람마다 다른 응답이 섞이면 안 돼요. 그래서 `private` 지시(§5.2.2.7)는 공유 캐시 저장을 막고, `s-maxage` 지시(§5.2.2.10)는 공유 캐시에만 다른 기간을 줘요.

## 이럴 땐 조심해요

- **`no-cache` 지시는 "저장 금지"가 아니에요**: 저장은 하되 쓰기 전에 매번 검증하라는 뜻이에요(§5.2.2.4). 아예 저장하지 말라는 건 `no-store` 지시예요(§5.2.2.5).
- **바뀐 파일을 바로 보이게 하려면**: `max-age` 값을 길게 주면 t=125처럼 낡은 내용이 남아요. MDN은 내용이 바뀔 때마다 주소를 바꾸는 방법(cache busting)을 권해요. 파일 이름에 내용 해시를 넣는 식이에요.
- **로그인한 사람의 응답**: `Authorization` 헤더가 붙은 요청의 응답은 `public` 같은 지시가 없으면 공유 캐시가 다른 요청에 쓰면 안 돼요(RFC 9111 §3.5).
- **CDN 즉시 삭제(purge)**: HTTP 표준이 아니라 CDN 회사마다 다른 기능이에요.

::: fold
**JavaScript를 안다면**

`Map` 객체에 함수 결과를 저장해 두는 메모이제이션과 같은 생각이에요. 다만 메모이제이션은 입력이 같으면 결과가 영원히 같다고 보지만, HTTP 캐시는 원본이 바뀔 수 있어서 유효 시간과 검증이 필요해요.
:::

## 스스로 확인해 봐요

::: check
t=70에 304를 받은 뒤 t=100 요청이 원본에 가지 않는 이유는 뭘까요?

304로 검증하면서 사본이 다시 신선해졌어요(나이 0). 그래서 t=100에는 나이가 30이고, 30은 60보다 작아요.
:::

::: check
`max-age=60` 설정이면 원본 내용이 바뀐 뒤 사용자가 최대 얼마 동안 옛 내용을 볼 수 있을까요?

마지막으로 받거나 검증한 시각부터 60초가 다 될 때까지예요. 위 예에서는 t=120에 바뀌었지만 t=130이 되기 전까지 v1이 나갈 수 있었어요.
:::

::: check
안 보고 `get` 함수의 세 갈래(적중, 304, 200)를 다시 써 보세요. 어느 갈래에서 저장 시각을 바꿀까요?

304와 200 갈래에서 저장 시각을 지금으로 바꿔요. 적중 갈래는 사본을 그대로 돌려줄 뿐 아무것도 바꾸지 않아요.
:::
