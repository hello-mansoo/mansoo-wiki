---
{
  "title": "어댑터 패턴과 포트·어댑터 구조",
  "titleEn": "The Adapter Pattern and Ports and Adapters",
  "summary": "모양이 다른 바깥 API를 내 약속에 맞게 감싸고, 바깥 시스템마다 어댑터를 따로 둬요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["adapter","hexagonal","ports-and-adapters","testing","design"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"cs/interface-abstraction","kind":"builds_on","reason":"인터페이스가 '무엇을 해 주나'만 적은 약속이라는 걸 알아야, 포트는 핵심이 정한 인터페이스이고 어댑터는 그 약속을 지키는 구현이라는 게 보여요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"API 게이트웨이와 SDK도 바깥 서비스 앞에서 열쇠를 붙이고 요청 모양을 바꿔 주는 자리라서, 네트워크 가장자리의 게이트웨이와 코드 안의 어댑터가 같은 일을 어디서 나눠 맡는지 견줘 볼 수 있어요."},
    {"to":"cs/dependency-inversion-layers","kind":"then","reason":"포트를 핵심이 갖고 어댑터가 그 포트를 따르게 두면 import 방향이 바깥에서 안쪽으로 뒤집혀요. 의존성 역전 원칙과 계층 구조가 그 방향에 이름을 붙이고 검사기로 지키는 방법을 이어서 보여 줘요."},
    {"to":"cs/idempotency-webhook","kind":"related","reason":"어댑터가 실패한 주문을 다시 보내면 같은 주문이 두 번 들어갈 수 있어서, 멱등성 키로 같은 요청을 한 번만 처리하게 하는 방법이 어댑터의 재시도를 안전하게 만들어 줘요."}
  ],
  "sources": [
    {"title":"Alistair Cockburn, Hexagonal (Ports & Adapters) Architecture — HaT Technical Report 2005.02, 2005-09-04 (Intent, Nature of the Solution, Primary and secondary actors, Sample code with a mock rate repository)","url":"https://alistair.cockburn.us/hexagonal-architecture/","publisher":"Alistair Cockburn","kind":"article","accessed":"2026-12-23"},
    {"title":"Design Patterns: Elements of Reusable Object-Oriented Software (Gamma, Helm, Johnson, Vlissides), ch. 4 Adapter — Intent, Also Known As, Participants, Collaborations, Consequences, Related Patterns","publisher":"Addison-Wesley, 1994","kind":"book","accessed":"2026-12-23"},
    {"title":"Robert C. Martin, The Dependency Inversion Principle (The C++ Report Engineering Notebook column, 1996) — Figure 7: Lamp Adapter","url":"https://cs.utexas.edu/~downing/papers/DIP-1996.pdf","publisher":"The C++ Report (course reading copy, UT Austin)","kind":"paper","accessed":"2026-12-23"},
    {"title":"RFC 6585 Additional HTTP Status Codes — §4 429 Too Many Requests","url":"https://www.rfc-editor.org/rfc/rfc6585","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"RFC 9110 HTTP Semantics — §15.6.4 503 Service Unavailable","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-23"},
    {"title":"Window: fetch() method — return value (HTTP error statuses do not reject)","url":"https://developer.mozilla.org/en-US/docs/Web/API/Window/fetch","publisher":"MDN Web Docs","kind":"official","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

앞 페이지에서 규칙은 약속(인터페이스)만 보면 된다는 걸 봤어요. 그런데 진짜 바깥 서비스는 우리 약속을 모르죠. 거래소 SDK가 내 규칙이 원하는 모양과 다르게 생겼다면, 규칙을 SDK에 맞춰 고쳐야 할까요?

예를 들어 어떤 거래소 SDK는 가격을 `ticker("KRW-BTC")` 함수로 묻고 `[{"trade_price": 95000.0}]` 목록으로 답해요. 실패하면 HTTP 상태 코드(429, 503)를 담은 자기만의 예외를 던져요. 결제, 메일, 데이터베이스도 저마다 말이 달라요.

- 규칙 안에서 SDK를 바로 부르면 SDK 말투가 규칙 곳곳에 스며들어요. "KRW-BTC" 같은 종목 코드, 소수로 온 가격, 429 처리 같은 것들이요.
- 거래소를 바꾸거나 SDK 버전이 바뀌면 규칙을 고쳐야 해요.
- 규칙을 시험하려면 진짜 거래소에 주문을 넣어야 해요. 돈이 드는 시험이죠.

그래서 통역사를 둬요. 규칙의 말을 거래소의 말로 바꾸고, 거래소의 대답과 실패를 규칙의 말로 바꿔 주는 얇은 층이에요.

## 이름부터 알고 가요

- **어댑터 패턴(Adapter pattern)**: 디자인 패턴 책(Gamma, Helm, Johnson, Vlissides, 1994)에 실린 구조 패턴이에요. 책이 적은 목적(Intent)은 "Convert the interface of a class into another interface clients expect", 곧 어떤 클래스의 인터페이스를 부르는 쪽이 기대하는 인터페이스로 바꿔 주는 거예요. 다른 이름은 래퍼(Wrapper)예요. 등장인물은 넷이에요.
  - **타깃(Target)**: 부르는 쪽이 쓰는 인터페이스. 여기서는 `Broker` 약속이에요.
  - **클라이언트(Client)**: 타깃을 부르는 쪽. 여기서는 매수 규칙이에요.
  - **어댑티(Adaptee)**: 이미 있지만 모양이 안 맞는 쪽. 여기서는 거래소 SDK예요.
  - **어댑터(Adapter)**: 어댑티를 타깃 모양으로 바꿔 주는 쪽. 클라이언트가 어댑터를 부르면, 어댑터가 어댑티를 불러 일을 시켜요.
- **포트와 어댑터(Ports and Adapters)**: Alistair Cockburn이 2005년 글에서 정리한 구조예요. 육각형 아키텍처(Hexagonal Architecture)라고도 불러요. 글이 밝힌 목적은 "Allow an application to equally be driven by users, programs, automated test or batch scripts"이고, 실제 장치와 데이터베이스 없이 따로 개발하고 시험할 수 있게 하는 것도 목적이에요.
  - **핵심(application, core)**: 업무 규칙이 사는 안쪽이에요.
  - **포트(port)**: 핵심이 바깥과 나누는 대화 하나예요. 글은 "A port identifies a purposeful conversation"이라고 써요. 운영체제의 포트처럼 규약만 맞으면 어떤 장치든 꽂을 수 있다는 뜻으로 고른 이름이에요. 코드로는 핵심이 정한 인터페이스예요.
  - **어댑터(adapter)**: 바깥 장치마다 하나씩 둬요. 포트의 말을 그 장치가 알아듣는 신호로 바꿔요.
  - **주도하는 쪽(primary, driving actor)**: 핵심을 부르는 쪽이에요. 화면, 자동 테스트, 배치 스크립트 같은 것이요.
  - **주도당하는 쪽(secondary, driven actor)**: 핵심이 부르는 쪽이에요. 데이터베이스, 알림 서비스, 이 페이지의 거래소가 여기에 들어요.
- **오류 정규화(error normalization)**: 바깥의 여러 실패(429, 503, 연결 끊김…)를 핵심이 아는 몇 가지 오류로 바꾸는 일이에요.
- **가리기(redaction)**: 기록(로그)에 API 열쇠나 토큰 같은 비밀이 남지 않게 지우는 일이에요.

육각형에는 특별한 뜻이 없어요. Cockburn은 "The hexagon is not a hexagon because the number six is important"라고 썼고, 포트를 그릴 자리를 넉넉히 두려고 고른 모양이에요.

해외여행용 플러그 어댑터를 떠올려 보세요. 내 충전기(핵심)도, 그 나라 벽 콘센트(바깥 서비스)도 그대로예요. 사이에 끼우는 어댑터만 나라마다 바꿔요.

## 처음엔 이렇게 생겼어요

핵심 쪽은 이래요.

| 무엇 | 처음 상태 |
|---|---|
| 매수 규칙 `buy_the_dip` 함수 | 기준가 100,000원. 지금 가격이 5% 이상 낮으면(지금 × 100 ≤ 기준 × 95) 10,000원어치 사요 |
| 포트 `Broker` (핵심이 가짐) | `price(symbol) -> int`, `buy(symbol, krw) -> str`(주문 번호) |
| 핵심의 오류 `BrokerError` | 종류 셋: `rate_limited`, `unavailable`, `rejected` |

바깥 거래소 SDK는 같은 일을 다른 말로 해요. 이 SDK와 값은 이 페이지가 지어낸 연습용이에요.

| 포트의 말 | 가상 거래소 SDK의 말 |
|---|---|
| `price("BTC")` → `95000` | `ticker("KRW-BTC")` → `[{"market": "KRW-BTC", "trade_price": 95000.0}]` |
| `buy("BTC", 10000)` → 주문 번호 | `place_order(market="KRW-BTC", side="bid", ord_type="price", price="10000", headers=…)` → `{"uuid": "v-7f3a", …}` |
| 실패는 `BrokerError` 예외 하나 | 실패는 `VendorHTTPError` 예외에 상태 코드 429(요청이 너무 많음) 또는 503(지금은 처리 못 함) |
| 열쇠를 몰라요 | `Authorization` 헤더에 API 열쇠가 있어야 해요 |

이 연습용 거래소는 첫 주문 요청에 429, 다시 보내면 201(주문 접수)로 답하게 정해 뒀어요. 429일 때는 주문을 받지 않았다고도 정해 뒀어요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **핵심은 포트에 대고만 말해요. 바깥 말로 바꾸기, 열쇠 붙이기, 다시 시도하기, 실패를 핵심의 오류로 바꾸기, 비밀 가리기는 모두 어댑터가 해요.**

::: sketch
```json
{"caption": "매수 규칙은 포트(Broker)에만 말해요. 번역·열쇠·다시 시도·오류 바꾸기는 어댑터가 하고, 가짜로 바꿔 끼워도 규칙은 그대로예요", "kind": "frames", "width": 940, "height": 560, "frames": [{"title": "처음", "add": [{"id": "core", "type": "box", "x": 20, "y": 40, "w": 500, "h": 240}, {"id": "core_t", "type": "text", "x": 36, "y": 60, "label": "핵심", "size": 20}, {"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100}, {"id": "rule0", "type": "text", "x": 56, "y": 110, "label": "매수 규칙", "size": 20}, {"id": "rule1", "type": "text", "x": 56, "y": 148, "label": "buy_the_dip", "size": 18}, {"id": "err", "type": "text", "x": 36, "y": 212, "label": "오류는 BrokerError 하나", "size": 18}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "결과: 아직 없음", "size": 19, "tone": "gray"}, {"id": "port", "type": "box", "x": 320, "y": 70, "w": 200, "h": 170, "tone": "blue", "fill": "hachure"}, {"id": "port0", "type": "text", "x": 334, "y": 98, "label": "포트 Broker", "size": 19}, {"id": "port1", "type": "text", "x": 334, "y": 152, "label": "price → 정수", "size": 18}, {"id": "port2", "type": "text", "x": 334, "y": 198, "label": "buy → 주문 번호", "size": 18}, {"id": "h_ad", "type": "text", "x": 560, "y": 54, "label": "어댑터", "size": 18, "tone": "gray"}, {"id": "h_out", "type": "text", "x": 780, "y": 54, "label": "바깥", "size": 18, "tone": "gray"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "거래소 SDK", "size": 19}, {"id": "fa", "type": "box", "x": 560, "y": 180, "w": 190, "h": 64, "label": "FakeBroker", "size": 19}, {"id": "mem", "type": "box", "x": 780, "y": 180, "w": 140, "h": 64, "label": "주문 목록", "size": 19}, {"id": "a_pv", "type": "arrow", "x": 520, "y": 112, "x2": 560, "y2": 112, "tone": "blue"}, {"id": "a_vs", "type": "arrow", "x": 750, "y": 112, "x2": 780, "y2": 112}, {"id": "card", "type": "box", "x": 20, "y": 300, "w": 900, "h": 245}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "포트의 말", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "  price(\"BTC\") → 정수   ·   buy(\"BTC\", 10000) → 주문 번호", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "거래소 SDK의 말", "size": 19}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "  ticker(\"KRW-BTC\") → [{\"trade_price\": 95000.0}]", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "  place_order(…, headers) · 실패하면 VendorHTTPError(429·503)", "size": 18}], "note": "왼쪽 ==핵심== 안에 매수 규칙이 있고, 가장자리에 핵심이 정한 **포트**가 붙어 있어요. 지금 포트에는 VendorBroker 어댑터가 꽂혀 있고, 그 뒤에 말이 전혀 다른 거래소 SDK가 있어요.", "guess": {"ask": "규칙이 price(\"BTC\")를 부르면 SDK에는 어떤 이름이 갈까요?", "choices": ["BTC", "KRW-BTC"], "answer": ["KRW-BTC"]}}, {"title": "시세 묻기", "add": [{"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100, "tone": "red", "fill": "hachure"}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "지금 95,000 · 기준 100,000", "size": 19, "tone": "red"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "tone": "red", "fill": "hachure", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "거래소 SDK", "tone": "red", "fill": "hachure", "size": 19}, {"id": "a_rp", "type": "arrow", "x": 290, "y": 130, "x2": 320, "y2": 130, "tone": "red"}, {"id": "a_pv", "type": "arrow", "x": 520, "y": 112, "x2": 560, "y2": 112, "tone": "red"}, {"id": "a_vs", "type": "arrow", "x": 750, "y": 112, "x2": 780, "y2": 112, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "규칙 → 포트:  price(\"BTC\")", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "어댑터 → SDK:  ticker(\"KRW-BTC\")", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "SDK → 어댑터:  [{\"trade_price\": 95000.0}]", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "어댑터 → 규칙:  95000  (소수 → 정수)", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "규칙 판단:  95,000 × 100 ≤ 100,000 × 95 → 사요", "size": 18, "tone": "red"}], "note": "규칙이 포트에 `price(\"BTC\")` 메서드를 불러요. 어댑터가 종목 이름을 `KRW-BTC` 코드로 바꿔 SDK에 묻고, 소수로 온 가격(**95000.0**)을 ==정수로 바꿔== 돌려줘요. 규칙은 5% 이상 빠졌으니 사기로 해요.", "guess": {"ask": "주문을 보낼 때 API 열쇠는 누가 붙일까요?", "choices": ["매수 규칙", "어댑터", "포트"], "answer": ["어댑터"]}}, {"title": "주문과 429", "add": [{"id": "res", "type": "text", "x": 36, "y": 254, "label": "지금 95,000 · 주문 보내는 중", "size": 19, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "규칙 → 포트:  buy(\"BTC\", 10000)", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "어댑터 → SDK:  place_order(\"KRW-BTC\", \"bid\", \"price\", \"10000\")", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "              + 열쇠 헤더 Authorization: Bearer …", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "SDK → 어댑터:  429 요청이 너무 많음", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "로그:  [log] 429 rate_limited 1번째 key=sk-***", "size": 18, "tone": "gray"}], "note": "규칙이 `buy(\"BTC\", 10000)` 메서드를 불러요. 어댑터가 SDK 말로 바꾸고 ==API 열쇠를 헤더에 붙여요==. 규칙은 열쇠를 몰라요. 거래소가 **429**(요청이 너무 많음)로 답했고, 로그에는 열쇠 앞 세 글자만 남겨요.", "guess": {"ask": "429를 받은 어댑터는 무엇을 할까요?", "choices": ["한 번 더 보내요", "규칙에 429를 넘겨요"], "answer": ["한 번 더 보내요"]}}, {"title": "다시 시도", "remove": ["a_rp", "k4"], "add": [{"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "→ 샀어요: v-7f3a", "size": 19, "tone": "blue"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "어댑터 → SDK:  같은 주문을 한 번 더 (429는 다시 해 볼 만해요)", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "SDK → 어댑터:  201 {\"uuid\": \"v-7f3a\"}", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "어댑터 → 규칙:  \"v-7f3a\"", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "규칙은 429가 있었는지 몰라요", "size": 18}], "note": "429는 다시 해 볼 만한 실패라서 어댑터가 ==한 번 더== 보내요. 이번엔 201과 주문 번호(**v-7f3a**)가 와요. 규칙은 중간에 429가 있었는지도 몰라요.", "guess": {"ask": "다른 날 거래소가 503(점검 중)이면 규칙이 받는 건?", "choices": ["VendorHTTPError(503)", "BrokerError"], "answer": ["BrokerError"]}}, {"title": "점검 중(503)", "add": [{"id": "res", "type": "text", "x": 36, "y": 254, "label": "→ 건너뛰어요: unavailable", "size": 19, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "다른 날: 거래소가 점검 중이에요", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "SDK → 어댑터:  503 지금은 처리 못 함", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "어댑터:  unavailable → 다시 안 해요", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "어댑터 → 규칙:  BrokerError(\"unavailable\")", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "로그:  [log] 503 unavailable 1번째 key=sk-***", "size": 18, "tone": "gray"}], "note": "다른 날, 거래소가 점검 중이라 상태 코드(**503**)로 답해요. 다시 해도 나아지지 않으니 어댑터는 멈추고, SDK의 예외를 ==핵심의 오류== `BrokerError(\"unavailable\")` 예외로 바꿔 던져요. 규칙은 그 예외 하나만 잡아서 건너뛰어요.", "guess": {"ask": "가짜 어댑터로 바꿔 끼우면 매수 규칙은 몇 줄 바뀔까요?", "choices": ["0줄", "몇 줄", "거의 다"], "answer": ["0줄"]}}, {"title": "가짜로 바꿔 끼우기", "remove": ["a_pv", "a_vs"], "add": [{"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100, "tone": "red", "fill": "hachure"}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "→ 샀어요: fake-1", "size": 19, "tone": "blue"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "tone": "gray", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "거래소 SDK", "tone": "gray", "size": 19}, {"id": "fa", "type": "box", "x": 560, "y": 180, "w": 190, "h": 64, "label": "FakeBroker", "tone": "red", "fill": "hachure", "size": 19}, {"id": "mem", "type": "box", "x": 780, "y": 180, "w": 140, "h": 64, "label": "주문 목록", "tone": "red", "fill": "hachure", "size": 19}, {"id": "a_rp", "type": "arrow", "x": 290, "y": 130, "x2": 320, "y2": 130, "tone": "red"}, {"id": "a_pf", "type": "arrow", "x": 520, "y": 212, "x2": 560, "y2": 212, "tone": "red"}, {"id": "a_fm", "type": "arrow", "x": 750, "y": 212, "x2": 780, "y2": 212, "tone": "red"}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "포트에 FakeBroker를 꽂았어요 (VendorBroker는 빠짐)", "size": 19}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "규칙 → 포트:  price(\"BTC\") → 94000", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "규칙 → 포트:  buy(\"BTC\", 10000) → \"fake-1\"", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "가짜 안:  orders = [('BTC', 10000)]", "size": 18}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "네트워크 0번 · 열쇠 없음 · 돈 안 듦", "size": 19}], "note": "이번엔 포트에 **FakeBroker** 어댑터를 꽂아요. 가격 94,000원을 주자 규칙이 사고, 가짜는 주문을 목록에 적어 둬요. 매수 규칙은 ==한 줄도 안 바뀌었어요==."}, {"title": "정리", "remove": ["a_rp", "a_pf", "a_fm"], "add": [{"id": "core", "type": "box", "x": 20, "y": 40, "w": 500, "h": 240, "tone": "blue", "fill": "hachure"}, {"id": "ruleb", "type": "box", "x": 40, "y": 80, "w": 250, "h": 100}, {"id": "res", "type": "text", "x": 36, "y": 254, "label": "규칙은 0줄 바뀌었어요", "size": 19, "tone": "blue"}, {"id": "va", "type": "box", "x": 560, "y": 80, "w": 190, "h": 64, "label": "VendorBroker", "size": 19}, {"id": "vs", "type": "box", "x": 780, "y": 80, "w": 140, "h": 64, "label": "거래소 SDK", "size": 19}, {"id": "fa", "type": "box", "x": 560, "y": 180, "w": 190, "h": 64, "label": "FakeBroker", "size": 19}, {"id": "mem", "type": "box", "x": 780, "y": 180, "w": 140, "h": 64, "label": "주문 목록", "size": 19}, {"id": "k0", "type": "text", "x": 36, "y": 330, "label": "핵심:  매수 규칙 · 포트 Broker · BrokerError", "size": 18}, {"id": "k1", "type": "text", "x": 36, "y": 376, "label": "어댑터:  이름 바꾸기 · 열쇠 · 다시 시도 · 오류 바꾸기 · 가리기", "size": 18}, {"id": "k2", "type": "text", "x": 36, "y": 422, "label": "바깥:  거래소 SDK (진짜) · 주문 목록 (가짜)", "size": 18}, {"id": "k3", "type": "text", "x": 36, "y": 468, "label": "바깥 말이 바뀌면 → 어댑터만 고쳐요", "size": 18, "tone": "blue"}, {"id": "k4", "type": "text", "x": 36, "y": 514, "label": "매수 기준이 바뀌면 → 핵심만 고쳐요", "size": 18, "tone": "blue"}], "note": "정리해요. 핵심은 규칙과 포트와 자기 오류만 알아요. 바깥 말로 바꾸기, 열쇠, 다시 시도, 오류 바꾸기, 가리기는 ==어댑터의 일==이에요. 그래서 바깥이 바뀌면 어댑터만 고쳐요."}]}
```
:::

왼쪽 큰 상자가 핵심이고, 그 오른쪽 가장자리에 붙은 칸이 포트예요. 가운데 열이 어댑터, 오른쪽 열이 바깥 시스템이에요. 아래 카드는 그 단계에서 오간 말을 포트의 말과 거래소의 말로 나란히 보여 줘요.

같은 이야기를 코드로 돌려 볼게요. 한 파일에 담았지만, 주석의 파일 이름대로 나누면 `core.py` 파일은 바깥 파일을 하나도 import하지 않아요.

```python
from typing import Protocol

# ── core.py: 핵심 규칙, 포트(약속), 핵심의 오류 ──
class BrokerError(Exception):              # 핵심이 아는 거래소 오류는 이것 하나예요
    def __init__(self, kind):              # kind: rate_limited | unavailable | rejected
        super().__init__(kind)
        self.kind = kind

class Broker(Protocol):                    # 포트: 핵심이 필요한 만큼만 적어요
    def price(self, symbol: str) -> int: ...
    def buy(self, symbol: str, krw: int) -> str: ...

def buy_the_dip(broker: Broker, symbol: str, ref: int, krw: int) -> str:
    try:
        now = broker.price(symbol)
        if now * 100 > ref * 95:           # 5% 이상 빠지지 않았으면 쉬어요
            return f"쉬어요: {now:,}원"
        return "샀어요: " + broker.buy(symbol, krw)
    except BrokerError as e:
        return "건너뛰어요: " + e.kind

# ── vendor_sdk.py: 가상의 거래소 SDK. 이름도 모양도 핵심과 달라요 ──
class VendorHTTPError(Exception):
    def __init__(self, status):
        super().__init__(status)
        self.status = status

class VendorClient:
    def __init__(self, replies):           # replies: 주문 요청에 돌려줄 상태 코드 차례
        self.replies = list(replies)
    def ticker(self, market):
        return [{"market": market, "trade_price": 95000.0}]
    def place_order(self, market, side, ord_type, price, headers):
        status = self.replies.pop(0)
        if status != 201:
            raise VendorHTTPError(status)
        return {"uuid": "v-7f3a", "market": market, "side": side}

# ── vendor_broker.py: 어댑터. 포트 모양 ↔ 거래소 모양 ──
class VendorBroker:
    KINDS = {429: "rate_limited", 503: "unavailable"}
    def __init__(self, client, api_key, retries=1):
        self.client, self.key, self.retries = client, api_key, retries
    def price(self, symbol):
        rows = self.client.ticker("KRW-" + symbol)       # BTC → KRW-BTC
        return int(rows[0]["trade_price"])               # 95000.0 → 95000
    def buy(self, symbol, krw):
        for attempt in range(1 + self.retries):
            try:
                r = self.client.place_order("KRW-" + symbol, side="bid", ord_type="price",
                                            price=str(krw), headers={"Authorization": "Bearer " + self.key})
                return r["uuid"]
            except VendorHTTPError as e:
                kind = self.KINDS.get(e.status, "rejected")
                print(f"  [log] {e.status} {kind} {attempt + 1}번째 key={self.key[:3]}***")
                if kind != "rate_limited":             # 다시 해서 나아질 때만 다시 해요
                    break
        raise BrokerError(kind)

# ── fake_broker.py: 테스트용 어댑터. 네트워크도 열쇠도 없어요 ──
class FakeBroker:
    def __init__(self, prices):
        self.prices, self.orders = prices, []
    def price(self, symbol):
        return self.prices[symbol]
    def buy(self, symbol, krw):
        self.orders.append((symbol, krw))
        return f"fake-{len(self.orders)}"

fake = FakeBroker({"BTC": 94_000})
print("가짜 ①", buy_the_dip(fake, "BTC", 100_000, 10_000), fake.orders)
print("가짜 ②", buy_the_dip(FakeBroker({"BTC": 97_000}), "BTC", 100_000, 10_000))
print("진짜 ①", buy_the_dip(VendorBroker(VendorClient([429, 201]), "sk-demo-123"), "BTC", 100_000, 10_000))
print("진짜 ②", buy_the_dip(VendorBroker(VendorClient([503]), "sk-demo-123"), "BTC", 100_000, 10_000))
```

실행 결과

```text
가짜 ① 샀어요: fake-1 [('BTC', 10000)]
가짜 ② 쉬어요: 97,000원
  [log] 429 rate_limited 1번째 key=sk-***
진짜 ① 샀어요: v-7f3a
  [log] 503 unavailable 1번째 key=sk-***
진짜 ② 건너뛰어요: unavailable
```

`[log]` 줄이 결과 줄보다 먼저 찍힌 건, 어댑터가 일하는 동안 로그를 남기고 규칙이 그 뒤에 답을 돌려줬기 때문이에요.

## 왜 이렇게 돼요?

1. 포트 모양은 핵심이 정해요. 규칙에 필요한 만큼(가격 하나, 주문 하나)만 적으니 거래소마다 다른 말이 규칙에 들어오지 않아요.
2. 바깥 말을 아는 곳은 그 거래소의 어댑터 하나뿐이에요. SDK가 바뀌면 그 어댑터 파일만 고쳐요.
3. 실패도 번역해요. 규칙은 `BrokerError` 예외 하나만 잡으면 되고, 어떤 상태 코드가 다시 해 볼 만한지는 어댑터가 알아요.
4. 같은 포트에 어댑터를 여러 개 꽂을 수 있어요. Cockburn의 글도 자동 테스트를 먼저 메모리 속 고정 값을 돌려주는 가짜 저장소(mock)로 돌리고, 진짜 데이터베이스는 나중에 꽂는 예를 들어요.
5. 그래서 목적이 이뤄져요. 핵심을 진짜 거래소 없이 개발하고 시험할 수 있고, 테스트든 스케줄러든 같은 핵심을 부를 수 있어요.

::: why
"핵심이 포트를 갖고, 어댑터가 포트를 따른다." 이 한 줄이 전부예요. 그래서 바깥이 바뀌면 바깥쪽 어댑터만 바뀌어요.
:::

실제 서비스 코드에서도 이렇게 나눠요. 예를 들어 서버의 `*Adapter.ts` 파일이 바깥 제공자를 모두 감싸고, 인증과 재시도, 오류 정규화, 가리기를 맡게 해요. 그리고 어댑터 밖에서는 제공자 SDK를 부르지 않기로 정해요. 거래소 주문은 거래소 어댑터 파일이, 증권사 주문은 증권사 어댑터 파일이 맡는 식이에요.

## 이럴 땐 조심해요

- **포트가 바깥 모양을 닮을 때**: 포트에 `ticker(market)` 함수나 `trade_price` 필드 같은 거래소의 이름이 들어가면, 어댑터는 그냥 통과만 시키고 바깥 말이 핵심으로 새요. 포트 이름은 핵심이 쓰는 말로 지어요.
- **다시 시도는 안전할 때만**: 이 연습용 거래소는 429일 때 주문을 받지 않았다고 정해 뒀어요. 실제 거래소라면 그 회사 문서가 무엇을 약속하는지 먼저 봐야 해요. 응답이 끊겨서 주문이 들어갔는지 모를 때 그냥 다시 보내면 두 번 살 수 있어요. 같은 요청을 한 번만 처리하게 하는 멱등성 키(idempotency key)가 필요한 자리예요.
- **어댑터가 규칙을 품을 때**: "5% 빠지면 산다" 같은 판단이 어댑터로 내려가면, 거래소를 바꿀 때 규칙까지 다시 써야 해요. 디자인 패턴 책도 어댑터가 하는 일의 폭이 "simple interface conversion"부터 "supporting an entirely different set of operations"까지 넓다고 해요. 그러니 어댑터에 어디까지 맡길지 정해 둬야 해요. 이 페이지의 기준은 번역, 열쇠, 다시 시도, 오류 바꾸기, 가리기까지예요.
- **가짜가 진짜와 달라질 때**: `FakeBroker` 객체는 늘 성공해요. 진짜는 429와 503을 던지죠. 가짜만 믿으면 실패하는 길을 한 번도 시험하지 않게 돼요. 가짜도 실패를 꾸밀 수 있게 만들거나, 같은 시험을 진짜 어댑터에도 돌려서 두 어댑터가 같은 약속을 지키는지 확인해요.
- **로그에 비밀이 샐 때**: 어댑터는 열쇠를 만지는 유일한 곳이라 가리기도 여기서 해요. 예시는 열쇠의 앞 세 글자만 남기고 `***` 표시로 지웠어요.
- **작은 스크립트**: 한 번 돌리고 버릴 스크립트에 포트와 어댑터를 다 세우면 배보다 배꼽이 커져요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**어댑터 패턴 (Gamma 외, 1994)**

클래스 하나의 모양을 바꾸는 작은 설계예요. 이미 있는 클래스를 고치지 않고, 부르는 쪽이 원하는 인터페이스로 감싸요. 어디에 두라는 말은 없어요.
:::
::: col
**포트와 어댑터 (Cockburn, 2005)**

애플리케이션 전체의 가장자리를 정하는 구조예요. 핵심이 포트를 갖고, 바깥 시스템마다 어댑터를 하나씩 둬요. 부르는 쪽(테스트, 화면)과 불리는 쪽(데이터베이스, 거래소) 모두 어댑터를 거쳐요.
:::
::::

디자인 패턴 책은 이웃 패턴과도 견줘요. 데코레이터(Decorator)는 인터페이스를 그대로 둔 채 기능을 더하고, 프록시(Proxy)는 대리인 노릇을 하지만 인터페이스를 바꾸지 않아요. 인터페이스를 바꾸는 건 어댑터예요. Robert C. Martin도 1996년 의존성 역전 글에서 고칠 수 없는 바깥 라이브러리의 `Lamp` 클래스를 자기 약속에 잇는 데 어댑터를 썼어요.

API 게이트웨이와도 닮았어요. 게이트웨이는 네트워크 위 별도 서버에서 열쇠를 바꿔 끼우고 기록을 남기고, 어댑터는 내 프로그램 안의 코드예요. "바깥과 이야기하는 일을 한곳에 모은다"는 생각은 같아요.

::: fold
**JavaScript를 안다면**

`fetch()` 함수는 서버가 503으로 답해도 예외를 던지지 않아요. MDN 문서도 HTTP 오류 상태로는 프라미스가 거부되지 않는다고 적어 둬요. 그래서 어댑터가 `res.ok` 값을 보고 핵심의 오류로 바꿔 줘야 해요. 아래 코드는 내 컴퓨터 안에 연습용 서버를 띄워 확인해요.

```js
import http from "node:http";

// 연습용 거래소: 주문을 받으면 늘 503(점검 중)으로 답해요
const server = http.createServer((req, res) => { res.statusCode = 503; res.end('{"error":"maintenance"}'); });
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const url = `http://127.0.0.1:${server.address().port}/orders`;

class BrokerError extends Error {}

async function buy() {                       // 어댑터 안쪽
  const res = await fetch(url, { method: "POST" });
  console.log("fetch 결과:", res.status, "ok =", res.ok);   // 503인데 throw하지 않아요
  if (!res.ok) throw new BrokerError(res.status === 503 ? "unavailable" : "rejected");
  return res.json();
}

try {
  await buy();
} catch (e) {
  console.log("핵심이 받는 오류:", e.constructor.name, e.message);
}
server.close();
```

실행 결과

```text
fetch 결과: 503 ok = false
핵심이 받는 오류: BrokerError unavailable
```
:::

## 스스로 확인해 봐요

::: check
거래소 SDK가 새 버전에서 `trade_price` 필드 이름을 `last` 이름으로 바꿨어요. 어느 파일의 어디를 고쳐야 할까요? 매수 규칙과 `FakeBroker` 클래스는요?

`vendor_broker.py` 파일의 `price` 메서드 한 줄(`rows[0]["trade_price"]`)만 고쳐요. 매수 규칙과 `FakeBroker` 클래스는 포트만 따르니 그대로예요.
:::

::: check
연습용 거래소의 답이 `[503]` 대신 `[429, 429]`였다면 결과 줄은 무엇일까요? 로그는 몇 줄 찍힐까요?

`retries=1` 값이라 두 번 시도해요. 로그는 `429 rate_limited 1번째`, `429 rate_limited 2번째` 두 줄이 찍히고, 어댑터가 `BrokerError("rate_limited")` 예외를 던져서 결과는 "건너뛰어요: rate_limited"예요.
:::

::: check
포트를 `ticker(market) -> list[dict]` 모양처럼 거래소 SDK와 같은 모양으로 정했다면 무엇이 나빠질까요? 내 말로 설명해 보세요.

규칙이 "KRW-BTC" 같은 거래소 종목 코드와 `trade_price` 필드, 소수 가격을 알아야 해요. 그러면 거래소를 바꿀 때 규칙도 고쳐야 하고, 가짜 어댑터도 거래소 응답 모양을 흉내 내야 해요. 어댑터가 하던 번역이 핵심으로 새는 거예요.
:::

::: check
안 보고 다시 그려 보기: 핵심, 포트, 어댑터, 바깥 시스템 네 칸을 그리고 메일 보내기 포트(`send(to, subject)`)를 붙여 보세요. 진짜 메일 어댑터와 가짜 어댑터를 바꿔 끼울 때 그대로인 칸과 바뀌는 칸을 표시해요.

핵심과 포트는 그대로예요. 어댑터 칸이 '진짜 메일 어댑터'에서 '보낸 편지를 목록에 쌓는 가짜 어댑터'로 바뀌고, 바깥 메일 서비스 칸은 테스트에서 아예 빠져요.
:::
