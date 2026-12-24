---
{
  "title": "의존성 역전과 계층 구조",
  "titleEn": "Dependency Inversion and Layered Structure",
  "summary": "약속은 규칙 쪽이 갖고 세부가 그 약속을 따르게 해서, import 화살표를 핵심 쪽으로 모아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["dependency-inversion","layers","dependency-injection","architecture","lint"],
  "asOf": "2026-12-23",
  "reviewAfter": "2027-06-23",
  "links": [
    {"to":"cs/interface-abstraction","kind":"builds_on","reason":"인터페이스로 부르는 쪽과 구현을 떼어 놓는 법을 알아야, 의존성 역전 원칙이 그 인터페이스를 높은 수준의 규칙 쪽에 두어 import 화살표를 뒤집는다는 게 보여요."},
    {"to":"cs/adapter-ports","kind":"builds_on","reason":"포트는 핵심이 갖고 어댑터가 포트를 따르는 포트·어댑터 구조가 곧 의존성 역전을 바깥 시스템마다 적용한 모양이라서, 어댑터를 알면 계층 사이 화살표가 왜 안쪽을 향하는지 읽혀요."},
    {"to":"python/modules-import","kind":"builds_on","reason":"import가 모듈을 찾아 실행하고 이름을 붙이는 일이라는 걸 알면, 계층 사이의 의존이 곧 'A 모듈이 B 모듈을 import한다'는 한 줄이고 그 방향을 검사기로 셀 수 있다는 게 보여요."},
    {"to":"cs/network-layers","kind":"related","reason":"네트워크 계층 모델도 위층이 바로 아래층의 서비스를 쓰게 나눠요. 코드의 계층 구조는 같은 '층마다 맡은 일' 생각에, 의존성 역전으로 import 방향을 호출 방향과 반대로 돌릴 수 있다는 점이 더해져요."}
  ],
  "sources": [
    {"title":"Robert C. Martin, The Dependency Inversion Principle (The C++ Report Engineering Notebook column, 1996) — bad design, the Copy program, the principle A/B, why 'inversion', Layering (Figures 3–4)","url":"https://cs.utexas.edu/~downing/papers/DIP-1996.pdf","publisher":"The C++ Report (course reading copy, UT Austin)","kind":"paper","accessed":"2026-12-23"},
    {"title":"Robert C. Martin, The Clean Architecture (2012-08-13) — The Dependency Rule, Crossing boundaries","url":"https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html","publisher":"The Clean Code Blog","kind":"article","accessed":"2026-12-23"},
    {"title":"Martin Fowler, Inversion of Control Containers and the Dependency Injection pattern (2004-01-23)","url":"https://martinfowler.com/articles/injection.html","publisher":"martinfowler.com","kind":"article","accessed":"2026-12-23"},
    {"title":"no-restricted-imports — Disallow specified modules when loaded by import","url":"https://eslint.org/docs/latest/rules/no-restricted-imports","publisher":"ESLint","kind":"official","accessed":"2026-12-23"}
  ]
}
---
## 왜 필요해요?

거래소 SDK에서 함수 이름 하나 바뀌었을 뿐인데, 왜 주문 서비스를 고치고 화면까지 다시 시험해야 할까요?

Robert C. Martin은 1996년 글에서 이런 예를 들어요. 키보드에서 글자를 읽어 프린터로 보내는 `Copy` 모듈이 있어요. 디스크 파일에도 쓰게 하려면 `Copy` 모듈 안에 "프린터면 이것, 디스크면 저것" 하는 분기가 늘어요. 장치가 늘수록 `Copy` 모듈은 아래 장치 모듈에 더 묶이고, 정작 쓸모 있는 "읽어서 옮겨 쓴다"는 정책은 다른 프로그램에서 다시 쓸 수 없게 돼요.

Martin은 나쁜 설계를 세 가지로 불러요.

- **경직성(rigidity)**: 하나를 바꾸면 너무 많은 곳이 따라 바뀌어서 바꾸기 어려워요.
- **취약성(fragility)**: 바꾸면 생각지도 못한 곳이 깨져요.
- **이동 불가(immobility)**: 얽혀 있어서 다른 프로그램에 떼어 가 쓸 수 없어요.

원인은 모듈끼리 서로 기대는 방식이에요. 이 페이지는 그 방향을 어떻게 정하고, 어떻게 지키게 하는지 봐요.

## 이름부터 알고 가요

- **계층 구조(layered architecture)**: 맡은 일이 비슷한 코드를 층(layer)으로 묶고, 층 사이에 부를 수 있는 방향을 정한 구조예요. 흔한 모양은 화면(UI) → 서비스(service, 업무 규칙과 흐름) → 저장소·어댑터(repository·adapter, SQL과 바깥 API) → 데이터베이스·바깥 서비스예요. Martin의 글은 잘 짠 객체 지향 구조에는 층이 뚜렷하고 층마다 잘 정한 인터페이스로 일을 내준다는 Grady Booch의 말을 인용해요.
- **의존(dependency)**: 모듈 A가 모듈 B의 이름을 알고 쓰는 거예요. 코드로는 A 파일에 있는 `import B` 한 줄이에요. B가 바뀌면 A도 바뀔 수 있어요.
- **높은 수준 모듈(high-level module)**: 정책(policy), 곧 "무엇을 언제 하나"를 담은 모듈이에요. 주문 규칙 같은 것이요.
- **낮은 수준 모듈(low-level module)**: 세부(detail), 곧 "어떤 SDK, 어떤 SQL로 하나"를 담은 모듈이에요.
- **의존성 역전 원칙(Dependency Inversion Principle, DIP)**: Martin이 1996년 글에서 두 줄로 적은 원칙이에요.
  - A. "High level modules should not depend upon low level modules. Both should depend upon abstractions." 높은 수준 모듈이 낮은 수준 모듈에 기대지 말고, 둘 다 추상화(인터페이스)에 기대요.
  - B. "Abstractions should not depend upon details. Details should depend upon abstractions." 약속이 세부에 맞춰지면 안 되고, 세부가 약속에 맞춰요.
- **의존성 주입(Dependency Injection, DI)**: 쓸 구현을 모듈 안에서 만들지 않고 밖에서 넣어 주는 방법이에요. Martin Fowler의 2004년 글이 이 이름으로 정리했고, 생성자로 넣기(constructor injection), 설정 메서드로 넣기(setter injection) 같은 방식을 나눠 설명해요.
- **조립 지점(composition root)**: 진짜 구현을 골라 서로 잇는 프로그램의 시작점이에요. 모두를 알아도 되는 곳이라서 방향 검사에서는 빼 줘요.
- **의존 방향 검사**: 정해 둔 방향을 어긴 import를 찾아 실패시키는 린트 규칙(lint rule)이나 테스트예요.

회사의 결재 양식을 떠올려 보세요. 사장(정책)이 "이 양식으로 올려 주세요"라고 정해 두면 부서(세부)들은 그 양식에 맞춰 올려요. 부서가 바뀌어도 사장이 일하는 방식은 그대로예요. 반대로 사장이 부서마다 다른 서류 모양을 외워야 한다면, 부서가 바뀔 때마다 사장도 바뀌어야 하죠.

## 처음엔 이렇게 생겼어요

흔한 계층 구조로 짠 작은 주문 앱이에요.

| 모듈 | 하는 일 | import하는 것 |
|---|---|---|
| 화면 `ui.order_screen` | 버튼을 누르면 주문해요 | `service.orders` |
| 주문 서비스 `service.orders` | 최소 금액(5,000원)을 확인하고 주문해요 | 거래소 SDK의 `VendorClient` 클래스 |
| 거래소 SDK `vendor_sdk` | 네트워크로 거래소 서버를 불러요 | 없음 |

위층이 아래층을 import하고, 실행 중 호출도 위에서 아래로 흘러요. 화면은 SDK를 import하지 않지만, 주문 서비스를 거쳐 SDK에 묶여 있어요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **import 화살표는 정책(핵심) 쪽을 향하게 해요. 정책이 약속을 갖고, 세부가 그 약속을 따르고, 무엇을 끼울지는 조립 지점에서만 정해요.**

::: sketch
```json
{"caption": "import 화살표를 핵심(약속) 쪽으로 뒤집고, 구현은 조립 지점에서 넣고, 방향은 검사기가 지켜요", "kind": "frames", "width": 940, "height": 600, "frames": [{"title": "흔한 계층", "add": [{"id": "ui", "type": "box", "x": 20, "y": 40, "w": 280, "h": 54, "label": "화면", "size": 20}, {"id": "t_ui", "type": "text", "x": 22, "y": 106, "label": "ui", "size": 18, "tone": "gray"}, {"id": "svc", "type": "box", "x": 20, "y": 150, "w": 280, "h": 54, "label": "주문 서비스", "size": 20}, {"id": "t_svc", "type": "text", "x": 22, "y": 216, "label": "service", "size": 18, "tone": "gray"}, {"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "거래소 SDK", "size": 20}, {"id": "t_sdk", "type": "text", "x": 22, "y": 326, "label": "바깥 코드 (SDK)", "size": 18, "tone": "gray"}, {"id": "srv", "type": "box", "x": 20, "y": 370, "w": 280, "h": 54, "label": "거래소 서버", "size": 20}, {"id": "t_srv", "type": "text", "x": 22, "y": 436, "label": "바깥", "size": 18, "tone": "gray"}, {"id": "a_ui_svc", "type": "arrow", "x": 254, "y": 94, "x2": 254, "y2": 150, "tone": "blue"}, {"id": "a_svc_sdk", "type": "arrow", "x": 254, "y": 204, "x2": 254, "y2": 260, "tone": "blue"}, {"id": "a_sdk_srv", "type": "arrow", "x": 254, "y": 314, "x2": 254, "y2": 370, "tone": "gray"}, {"id": "panel", "type": "box", "x": 20, "y": 470, "w": 900, "h": 116}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "파란 화살표 A → B: A가 B를 import해요 (A가 B를 알아요)", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "회색 화살표: 실행 중에 부르기만 해요", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "지금은 import도 호출도 위에서 아래로 흘러요", "size": 19}], "note": "흔한 계층 구조예요. 화면이 주문 서비스를, 주문 서비스가 거래소 SDK를 ==import해요==. 실행 중 호출도 같은 방향으로 위에서 아래로 흘러요.", "guess": {"ask": "SDK가 주문 함수 이름을 바꾸면 고칠 곳은?", "choices": ["SDK 쪽만", "주문 서비스도"], "answer": ["주문 서비스도"]}}, {"title": "바뀜이 위로 번져요", "add": [{"id": "svc", "type": "box", "x": 20, "y": 150, "w": 280, "h": 54, "label": "주문 서비스", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "거래소 SDK 2.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "a_ui_svc", "type": "arrow", "x": 254, "y": 94, "x2": 254, "y2": 150, "tone": "red"}, {"id": "a_svc_sdk", "type": "arrow", "x": 254, "y": 204, "x2": 254, "y2": 260, "tone": "red"}, {"id": "n_fix", "type": "text", "x": 314, "y": 177, "label": "← 고쳐야 해요", "size": 19, "tone": "red"}, {"id": "n_retest", "type": "text", "x": 314, "y": 67, "label": "← 다시 시험해요", "size": 19, "tone": "gray"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "SDK 2.0에서 place_order 이름이 create_order로 바뀌었어요", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "주문 서비스가 그 이름을 쓰니 고쳐야 하고, 화면도 다시 시험해요", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "의존은 이어져요: 화면 → 서비스 → SDK", "size": 19}], "note": "SDK 2.0에서 주문 함수 이름이 바뀌었어요. 그 이름을 쓰는 **주문 서비스**를 고쳐야 하고, 서비스에 기대는 화면도 다시 시험해요. 의존이 ==위로 번진== 거예요.", "guess": {"ask": "서비스가 SDK에 안 묶이려면 약속은 누가 가져야 할까요?", "choices": ["서비스 쪽(핵심)", "SDK 쪽"], "answer": ["서비스 쪽(핵심)"]}}, {"title": "약속을 핵심으로", "remove": ["a_svc_sdk", "n_fix", "n_retest"], "add": [{"id": "svc", "type": "box", "x": 20, "y": 150, "w": 280, "h": 54, "label": "주문 서비스", "size": 20}, {"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "거래소 SDK", "size": 20}, {"id": "portb", "type": "box", "x": 360, "y": 150, "w": 240, "h": 54, "label": "Broker 약속", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "t_portb", "type": "text", "x": 362, "y": 216, "label": "core", "size": 18, "tone": "gray"}, {"id": "vb", "type": "box", "x": 360, "y": 260, "w": 240, "h": 54, "label": "VendorBroker", "size": 20}, {"id": "t_vb", "type": "text", "x": 362, "y": 326, "label": "adapters", "size": 18, "tone": "gray"}, {"id": "a_ui_svc", "type": "arrow", "x": 254, "y": 94, "x2": 254, "y2": 150, "tone": "blue"}, {"id": "a_svc_port", "type": "arrow", "x": 300, "y": 177, "x2": 360, "y2": 177, "tone": "blue"}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "red"}, {"id": "a_vb_sdk", "type": "arrow", "x": 360, "y": 287, "x2": 300, "y2": 287, "tone": "blue"}, {"id": "a_call", "type": "arrow", "x": 300, "y": 204, "x2": 360, "y2": 274, "tone": "gray"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "주문 서비스 → Broker 약속 ← VendorBroker", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "두 import가 모두 약속을 향해요 · 빨간 화살표가 뒤집힌 것", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "실행할 땐 여전히 서비스가 VendorBroker를 불러요 (회색)", "size": 19}], "note": "주문 서비스가 쓰는 약속(**Broker**)을 핵심 층에 두고, 거래소 말은 VendorBroker 어댑터로 옮겨요. 이제 어댑터가 약속을 import해요. ==화살표가 뒤집혔어요==. 실행 중 호출은 그대로 서비스 → 어댑터예요.", "guess": {"ask": "VendorBroker 객체는 누가 만들어 서비스에 넘길까요?", "choices": ["주문 서비스", "main(조립 지점)", "화면"], "answer": ["main(조립 지점)"]}}, {"title": "조립 지점에서 넣기", "add": [{"id": "main", "type": "box", "x": 660, "y": 40, "w": 260, "h": 54, "label": "main", "tone": "red", "fill": "hachure", "size": 20}, {"id": "t_main", "type": "text", "x": 662, "y": 26, "label": "조립 지점", "size": 18, "tone": "gray"}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "blue"}, {"id": "a_main_vb", "type": "arrow", "x": 800, "y": 94, "x2": 580, "y2": 260, "tone": "red"}, {"id": "a_main_svc", "type": "arrow", "x": 660, "y": 67, "x2": 300, "y2": 150, "tone": "red"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "main:  broker = VendorBroker()", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "       service = OrderService(broker)   ← 생성자 주입", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "구현 이름을 아는 곳은 조립 지점(main) 하나예요", "size": 19}], "note": "VendorBroker 객체는 누가 만들까요? 프로그램 시작점인 **main 함수**가 만들어서 주문 서비스의 생성자에 넣어 줘요. 이게 ==의존성 주입==이고, main이 조립 지점이에요.", "guess": {"ask": "시험에서 진짜 거래소를 빼려면 어디만 바꿀까요?", "choices": ["main", "주문 서비스", "화면"], "answer": ["main"]}}, {"title": "시험용 조립", "remove": ["a_call", "a_main_vb"], "add": [{"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "거래소 SDK", "tone": "gray", "size": 20}, {"id": "srv", "type": "box", "x": 20, "y": 370, "w": 280, "h": 54, "label": "거래소 서버", "tone": "gray", "size": 20}, {"id": "vb", "type": "box", "x": 360, "y": 260, "w": 240, "h": 54, "label": "VendorBroker", "tone": "gray", "size": 20}, {"id": "fb", "type": "box", "x": 660, "y": 260, "w": 260, "h": 54, "label": "FakeBroker", "tone": "red", "fill": "hachure", "size": 20}, {"id": "t_fb", "type": "text", "x": 662, "y": 326, "label": "adapters (시험용)", "size": 18, "tone": "gray"}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "gray"}, {"id": "a_vb_sdk", "type": "arrow", "x": 360, "y": 287, "x2": 300, "y2": 287, "tone": "gray"}, {"id": "a_main_fb", "type": "arrow", "x": 790, "y": 94, "x2": 790, "y2": 260, "tone": "red"}, {"id": "a_fb_port", "type": "arrow", "x": 660, "y": 270, "x2": 600, "y2": 194, "tone": "blue"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "시험용 main:  service = OrderService(FakeBroker())", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "화면·서비스·약속 코드는 0줄 바뀌어요", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "결과: 가짜 주문 #1 (네트워크 0번)", "size": 19}], "note": "시험할 땐 다른 main이 **FakeBroker** 객체를 넣어요. 거래소 쪽은 회색으로 빠지고, 화면·서비스·약속 코드는 ==0줄== 바뀌어요. 주문 결과는 \"가짜 주문 #1\"이에요.", "guess": {"ask": "core.rules가 adapters.vendor_broker를 import하면?", "choices": ["통과", "위반"], "answer": ["위반"]}}, {"title": "지름길 잡기", "remove": ["fb", "t_fb", "a_main_fb", "a_fb_port"], "add": [{"id": "sdk", "type": "box", "x": 20, "y": 260, "w": 280, "h": 54, "label": "거래소 SDK", "size": 20}, {"id": "srv", "type": "box", "x": 20, "y": 370, "w": 280, "h": 54, "label": "거래소 서버", "size": 20}, {"id": "vb", "type": "box", "x": 360, "y": 260, "w": 240, "h": 54, "label": "VendorBroker", "size": 20}, {"id": "main", "type": "box", "x": 660, "y": 40, "w": 260, "h": 54, "label": "main", "size": 20}, {"id": "a_vb_port", "type": "arrow", "x": 480, "y": 260, "x2": 480, "y2": 204, "tone": "blue"}, {"id": "a_vb_sdk", "type": "arrow", "x": 360, "y": 287, "x2": 300, "y2": 287, "tone": "blue"}, {"id": "a_call", "type": "arrow", "x": 300, "y": 204, "x2": 360, "y2": 274, "tone": "gray"}, {"id": "a_main_vb", "type": "arrow", "x": 800, "y": 94, "x2": 580, "y2": 260, "tone": "blue"}, {"id": "a_main_svc", "type": "arrow", "x": 660, "y": 67, "x2": 300, "y2": 150, "tone": "blue"}, {"id": "a_bad", "type": "arrow", "x": 530, "y": 204, "x2": 530, "y2": 260, "tone": "red"}, {"id": "p0", "type": "text", "x": 36, "y": 494, "label": "규칙표: ui→service · service→core · adapters→core · core→core", "size": 19}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "새 import: core.rules → adapters.vendor_broker", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "검사 결과: 위반 1건 → 실패 (린트 규칙과 테스트가 막아요)", "size": 19, "tone": "red"}], "note": "누가 바쁜 날 핵심 규칙에서 어댑터를 바로 import했어요. 규칙표에 따르면 core는 core만 import할 수 있어서, 검사기가 **core.rules → adapters.vendor_broker** 줄을 ==위반==으로 잡고 실패시켜요."}, {"title": "정리", "remove": ["a_bad"], "add": [{"id": "p0", "type": "text", "x": 36, "y": 494, "label": "import 화살표는 모두 핵심(약속)을 향해요: 세부가 정책을 따라요", "size": 19, "tone": "blue"}, {"id": "p1", "type": "text", "x": 36, "y": 528, "label": "실행 중 호출은 여전히 바깥으로 흘러요", "size": 19}, {"id": "p2", "type": "text", "x": 36, "y": 562, "label": "구현을 고르는 곳은 main 한 곳, 방향은 검사기가 지켜요", "size": 19}], "note": "정리해요. import 화살표는 모두 ==핵심 쪽==을 향하고, 실행 중 호출은 바깥으로 흘러요. 구현은 main에서만 고르고, 방향은 검사기가 지켜요."}]}
```
:::

파란 화살표는 import(A → B는 A가 B를 안다는 뜻), 회색 화살표는 실행 중의 호출이에요. 빨간 것이 그 단계에서 바뀐 곳이고, 박스 아래 작은 회색 글씨가 그 모듈이 속한 층이에요.

약속을 핵심에 두고 조립 지점에서 구현을 넣어 주는 코드예요. 주문 서비스는 `VendorBroker` 클래스 이름을 한 번도 쓰지 않아요.

```python
from typing import Protocol

class Broker(Protocol):                       # core/ports.py: 약속은 핵심이 가져요
    def buy(self, symbol: str, krw: int) -> str: ...

class OrderService:                           # service/orders.py: 아래층 이름을 몰라요
    def __init__(self, broker: Broker):       # 생성자 주입: 쓸 구현을 밖에서 받아요
        self.broker = broker
    def buy(self, symbol, krw):
        if krw < 5_000:                       # 이 예시의 최소 주문 금액
            return "거절: 5,000원보다 적어요"
        return self.broker.buy(symbol, krw)

class VendorBroker:                           # adapters/vendor_broker.py
    def buy(self, symbol, krw):
        return f"거래소 주문 {symbol} {krw:,}원"

class FakeBroker:                             # adapters/fake_broker.py
    def __init__(self):
        self.orders = []
    def buy(self, symbol, krw):
        self.orders.append((symbol, krw))
        return f"가짜 주문 #{len(self.orders)}"

def main(test=False):                         # 조립 지점: 무엇을 끼울지 여기서만 정해요
    broker = FakeBroker() if test else VendorBroker()
    return OrderService(broker)

print(main().buy("BTC", 10_000))
print(main(test=True).buy("BTC", 10_000))
print(main(test=True).buy("BTC", 3_000))
```

실행 결과

```text
거래소 주문 BTC 10,000원
가짜 주문 #1
거절: 5,000원보다 적어요
```

### 방향은 검사기로 지켜요

방향을 문서에만 적어 두면, 바쁜 날 누군가 지름길 import를 하나 넣어요. 그래서 검사기가 import를 세어 봐요. 아래는 "층 → import해도 되는 층" 표와 모듈별 import 목록만으로 위반을 찾는 작은 검사기예요.

```python
ALLOWED = {                       # 이 층은 → 이 층들만 import할 수 있어요
    "ui":       {"ui", "service"},
    "service":  {"service", "core"},
    "adapters": {"adapters", "core"},
    "core":     {"core"},
}
ROOTS = {"main"}                  # 조립 지점은 검사에서 빼요

MODULES = {                       # 모듈 → 그 모듈이 import하는 모듈들
    "core.ports": [],
    "core.rules": ["core.ports"],
    "service.orders": ["core.rules", "core.ports"],
    "adapters.vendor_broker": ["core.ports"],
    "adapters.fake_broker": ["core.ports"],
    "ui.order_screen": ["service.orders"],
    "main": ["ui.order_screen", "service.orders", "adapters.vendor_broker"],
}

def layer(module):
    return module.split(".")[0]

def violations(modules):
    found = []
    for mod, imports in modules.items():
        if mod in ROOTS:
            continue
        for imp in imports:
            if layer(imp) not in ALLOWED[layer(mod)]:
                found.append(f"{mod} → {imp}")
    return found

print("① 처음:", violations(MODULES) or "위반 없음")

MODULES["core.rules"].append("adapters.vendor_broker")       # 규칙이 거래소 코드를 바로 불러요
print("② 지름길:", violations(MODULES))
MODULES["core.rules"].remove("adapters.vendor_broker")

DEBT = {"ui.order_screen → adapters.vendor_broker"}          # 예전부터 있던 위반 목록(빚)
MODULES["ui.order_screen"].append("adapters.vendor_broker")
found = set(violations(MODULES))
print("③ 새 위반:", sorted(found - DEBT) or "없음", "/ 목록에 있어 봐줌:", sorted(found & DEBT))

MODULES["ui.order_screen"].remove("adapters.vendor_broker")  # 빚을 갚았어요
found = set(violations(MODULES))
print("④ 목록에서 지울 것:", sorted(DEBT - found))
```

실행 결과

```text
① 처음: 위반 없음
② 지름길: ['core.rules → adapters.vendor_broker']
③ 새 위반: 없음 / 목록에 있어 봐줌: ['ui.order_screen → adapters.vendor_broker']
④ 목록에서 지울 것: ['ui.order_screen → adapters.vendor_broker']
```

②처럼 새 위반이 생기면 검사가 실패해요. ③은 예전부터 있던 위반이라 목록에 올려 두고 봐주는 경우예요. ④처럼 고친 뒤에도 목록에 남아 있으면 그것도 실패로 쳐서, 목록이 줄어들기만 하게 해요.

실제 저장소에서도 이렇게 할 수 있어요. 예를 들어 층 방향을 `platform` ← `shared` ← `orders` · `payments` ← `overview` 순서로 적어 두고, `orders` 층과 `payments` 층은 서로 import하지 않게 해요. 린트 규칙과 테스트가 같은 규칙 파일을 읽으면 둘이 어긋나지 않아요. 이미 있던 위반은 목록 파일에 적어 두고, 새 짝은 추가하지 말고 import를 고치거나 의존을 뒤집어요. 고친 짝을 목록에서 빼야 테스트가 통과하게 해 두면, 목록은 줄어들기만 해요.

## 왜 이렇게 돼요?

1. **의존은 이어져요.** Martin의 말로 "Dependency is transitive"예요. 정책 층(Policy)이 메커니즘 층(Mechanism)을, 메커니즘 층이 유틸리티 층(Utility)을 쓰면, 정책 층은 유틸리티 층의 변화에까지 흔들려요.
2. **정책이 앱의 정체예요.** Martin은 중요한 정책 결정과 업무 모델이 높은 수준 모듈에 있다고 해요. 그러니 세부가 정책을 따라 바뀌어야지, 정책이 세부를 따라 바뀌면 거꾸로예요.
3. **약속을 정책 쪽에 두면 화살표가 뒤집혀요.** 세부(`VendorBroker`)가 핵심의 약속(`Broker`)을 import하니, 화살표가 세부 → 정책으로 바뀌어요. Martin은 전통적인 구조적 설계에서는 높은 수준 모듈이 낮은 수준 모듈에 기대기 때문에, 그와 반대라는 뜻으로 '역전(inversion)'이라 불렀다고 설명해요.
4. **실행 흐름은 그대로예요.** 주문 서비스는 여전히 실행 중에 어댑터를 불러요. Martin의 2012년 글은 이걸 "source code dependencies that oppose the flow of control", 곧 실행 흐름과 반대로 가는 코드 의존이라고 불러요.
5. **누군가는 진짜 구현을 골라야 해요.** 그 일을 조립 지점 한 곳에 모으면(의존성 주입), 시험할 때는 거기서 가짜만 끼우면 돼요.

::: why
"약속은 정책 쪽에 두고, 구현은 밖에서 넣는다." 이 두 가지가 합쳐져서 import는 안쪽을 향하고, 실행은 바깥으로 흘러요.
:::

## 이럴 땐 조심해요

- **건너뛰는 단계가 늘어요**: 코드를 따라 읽다가 "이 `broker` 객체는 실제로 무엇이지?"를 알려면 조립 지점까지 가 봐야 해요. 약속이 많을수록 이런 건너뛰기가 늘어요.
- **작은 스크립트에는 과해요**: 백 줄짜리 스크립트에 층 넷과 약속 셋을 세우면 얻는 것보다 읽는 비용이 커요. 이 위키는 구현을 바꿔 끼우거나 가짜로 시험할 일이 생길 때 나누기를 권해요.
- **약속을 세부 쪽에 두면 역전이 아니에요**: `Broker` 약속을 `adapters` 층에 두면 주문 서비스가 `adapters` 층을 import해야 해요. 인터페이스를 썼어도 화살표는 그대로 아래를 향해요. 약속은 쓰는 쪽(핵심)이 가져야 해요.
- **조립 지점 밖에서 구현을 만들면 다시 묶여요**: 주문 서비스 안에서 `VendorBroker()` 객체를 바로 만들면, 그 한 줄 때문에 서비스가 다시 어댑터 층을 import해요.
- **검사기는 적힌 import만 봐요**: 이 페이지의 검사기는 `MODULES` 사전에 적힌 import만 세요. 실행 중에 문자열 이름으로 모듈을 불러오는 코드는 이런 검사에 안 잡힐 수 있어요.
- **목록이 쌓이면 규칙이 무너져요**: 위반 목록에 "일단 올려 두기"를 허락하면 목록이 늘기만 해요. 새 짝은 막고, 고친 짝은 빼게 해야 줄어들어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**흔한 계층**

화면 → 서비스 → SDK. import와 호출이 같은 방향(위 → 아래)이에요. 단순하고 따라 읽기 쉬워요. 대신 아래층이 바뀌면 위층이 따라 바뀌고, 아래층 없이는 위층을 시험하기 어려워요.
:::
::: col
**의존성을 역전한 계층**

서비스 → 약속 ← 어댑터 → SDK. 호출은 여전히 위 → 아래지만, import는 세부에서 정책 쪽으로 가요. 아래층을 바꾸거나 가짜로 바꿔도 위층은 그대로예요. 대신 약속과 조립 지점이 하나씩 늘어요.
:::
::::

Martin의 2012년 글은 이걸 의존 규칙(The Dependency Rule)으로 줄여 써요. "source code dependencies can only point inwards", 곧 코드 의존은 안쪽(정책)으로만 향해야 한다는 뜻이에요. 같은 글은 Cockburn의 포트와 어댑터도 같은 목적을 가진 구조로 꼽아요.

Fowler는 의존성 주입의 다른 길로 서비스 로케이터(Service Locator)를 들어요. 모듈이 필요할 때 등록부에 "Broker 하나 줘요" 하고 직접 찾아오는 방식이에요. Fowler는 둘 중 무엇을 쓸지가 근본적인 선택이라고 해요. 위 코드처럼 생성자로 받으면, 그 모듈이 무엇에 기대는지가 생성자에 드러나요.

::: fold
**JavaScript를 안다면**

ESLint의 기본 규칙(`no-restricted-imports`)으로도 방향을 막을 수 있어요. 공식 문서의 설명은 "Disallow specified modules when loaded by import"예요. 설정 묶음마다 `files` 범위를 정하면 "core 폴더 파일은 adapters를 import하지 마"처럼 층별로 걸 수 있어요. 규칙이 이보다 복잡하면, 층 방향 표를 읽는 린트 규칙을 직접 만들어 검사해도 돼요.

```js
// eslint.config.js
export default [
  {
    files: ["src/core/**/*.js"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{ group: ["**/adapters/**"], message: "core는 adapters를 import하지 않아요" }],
      }],
    },
  },
];
```

`src/core/rules.js` 파일이 `../adapters/vendorBroker.js` 파일을 import할 때의 `eslint .` 검사 결과(ESLint 9.39, 경로는 줄였어요)

```text
src/core/rules.js
  1:1  error  '../adapters/vendorBroker.js' import is restricted from being used by a pattern. core는 adapters를 import하지 않아요  no-restricted-imports
```

같은 설정에서 `adapters` 폴더 파일이 `core` 폴더를 import하는 건 막히지 않아요. 바깥에서 안으로 가는 화살표라서요.
:::

## 스스로 확인해 봐요

::: check
검사기에서 화면(`ui.order_screen`)이 `adapters.vendor_broker` 모듈을 바로 import하면 결과는 어떻게 될까요? 왜 막을까요?

`ui.order_screen → adapters.vendor_broker` 위반이 나와요. `ui` 층은 `ui` 층과 `service` 층만 import할 수 있어서예요. 화면이 거래소 어댑터를 알면, 어댑터를 바꿀 때 화면도 고쳐야 해요.
:::

::: check
`Broker` 약속을 `adapters` 층에 옮기면 무엇이 달라질까요? 검사기의 규칙표로 설명해 보세요.

주문 서비스가 `adapters` 층의 약속을 import해야 해서 `service.orders → adapters.…` 위반이 생겨요. 규칙표를 그 import가 되게 고치면, 정책이 다시 세부 층에 기대는 거예요. 약속은 쓰는 쪽인 핵심이 가져야 화살표가 안쪽을 향해요.
:::

::: check
주문 서비스 안에서 `VendorBroker()` 객체를 직접 만들면 시험할 때 무엇이 어려워질까요? 위 코드는 그걸 어떻게 풀었나요? 내 말로 설명해 보세요.

서비스를 만들 때마다 진짜 어댑터가 따라와서 가짜로 바꿀 길이 없어요. 위 코드는 생성자로 `broker` 값을 받고(생성자 주입), 무엇을 넣을지는 `main` 함수(조립 지점)에서만 정해요. 그래서 `main(test=True)` 호출처럼 가짜를 넣어 시험해요.
:::

::: check
안 보고 다시 만들어 보기: 층 네 개(ui, service, adapters, core)의 허용 표, 모듈 다섯 개의 import 사전, 위반을 찾는 함수를 써 보세요. 그리고 `core` 층에서 `adapters` 층으로 가는 import를 하나 넣어 위반이 잡히는지 확인해요.

허용 표에서 `core` 층은 자기 자신만, `adapters` 층과 `service` 층은 자기와 `core` 층, `ui` 층은 자기와 `service` 층을 import할 수 있어요. 함수는 모듈마다 import를 돌면서 "import한 모듈의 층이 내 층의 허용 목록에 없으면" 위반으로 모으면 돼요.
:::
