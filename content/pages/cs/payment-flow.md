---
{
  "title": "결제는 실제로 어떻게 만들까",
  "titleEn": "How Online Payment Is Really Built",
  "summary": "카드 번호는 결제사 창에만, 금액은 서버의 주문과 맞춰 서버가 승인하고, 재시도는 멱등키로 한 번만 처리해요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["payment","security","idempotency","webhook"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-12-22",
  "links": [
    {"to":"cs/idempotency-webhook","kind":"builds_on","reason":"결제 승인과 환불은 응답이 끊기면 다시 보내야 해요. 멱등성·재시도·웹훅을 먼저 알면 결제 서버가 같은 멱등키를 다시 붙이고 웹훅을 한 번만 처리하는 이유가 보여요."},
    {"to":"cs/http","kind":"builds_on","reason":"결제창에서 가게로 돌아오는 길은 HTTP 리다이렉트와 주소의 쿼리 문자열이고, 승인은 POST 요청이에요. HTTP 요청과 상태 코드를 알면 결제 흐름의 화살표 하나하나가 어떤 요청인지 읽혀요."},
    {"to":"cs/https-tls","kind":"builds_on","reason":"시크릿 키와 카드 번호는 길에서 보이면 안 되는 값이에요. HTTPS와 TLS가 만드는 암호 통로가 있어야 결제 승인 요청과 결제창 입력이 안전하게 오가요."},
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"결제 승인 API의 Basic 인증 헤더는 시크릿 키를 base64로 인코딩한 것일 뿐이에요. 해시·암호화·인코딩의 차이를 알면 그 헤더가 왜 서버에서만, HTTPS로만 가야 하는지 보여요."},
    {"to":"cs/login-flow","kind":"related","reason":"‘구글로 로그인’의 코드 교환처럼, 결제 승인도 브라우저가 들고 온 1회용 값을 서버가 비밀 키와 함께 상대 서버에 직접 보내 확정해요. 로그인 흐름을 보면 결제 승인이 서버의 일인 이유가 같은 논리로 읽혀요."},
    {"to":"cs/race-condition-lock","kind":"related","reason":"결제 버튼을 두 번 누르면 같은 주문의 요청 두 개가 거의 동시에 서버에 닿아요. 경쟁 상태와 락을 알면 주문 상태를 확인하고 바꾸는 일을 한 번에 묶어야 하는 이유가 보여요."}
  ],
  "sources": [
    {"title":"토스페이먼츠 개발자센터: 결제 흐름 이해하기 (요청 · 인증 · 승인, 결제 정보 검증)","url":"https://docs.tosspayments.com/guides/v2/get-started/payment-flow","publisher":"Toss Payments","kind":"official","accessed":"2026-12-22"},
    {"title":"토스페이먼츠 개발자센터: 결제창 연동하기 (requestPayment, successUrl, amount 확인, 승인)","url":"https://docs.tosspayments.com/guides/v2/payment-window/integration","publisher":"Toss Payments","kind":"official","accessed":"2026-12-22"},
    {"title":"토스페이먼츠 API 레퍼런스: 결제 승인 POST /v1/payments/confirm, 결제 취소, Payment 상태","url":"https://docs.tosspayments.com/reference","publisher":"Toss Payments","kind":"official","accessed":"2026-12-22"},
    {"title":"토스페이먼츠: 인증 및 기타 헤더 설정 (Basic 인증, 시크릿 키)","url":"https://docs.tosspayments.com/reference/using-api/authorization","publisher":"Toss Payments","kind":"official","accessed":"2026-12-22"},
    {"title":"토스페이먼츠: 멱등키 (Idempotency-Key)","url":"https://docs.tosspayments.com/reference/using-api/idempotency-key","publisher":"Toss Payments","kind":"official","accessed":"2026-12-22"},
    {"title":"토스페이먼츠: 웹훅 연결하기 (이벤트, 10초 응답, 재전송, 서명, 결제 조회로 재확인)","url":"https://docs.tosspayments.com/guides/v2/webhook","publisher":"Toss Payments","kind":"official","accessed":"2026-12-22"},
    {"title":"토스페이먼츠: LLM Quick Reference (서버만 api.tosspayments.com 호출, 금액 서버 검증)","url":"https://docs.tosspayments.com/guides/v2/get-started/llms-quick-reference","publisher":"Toss Payments","kind":"official","accessed":"2026-12-22"},
    {"title":"Stripe Docs: The Payment Intents API, and How PaymentIntents work (lifecycle)","url":"https://docs.stripe.com/payments/payment-intents","publisher":"Stripe","kind":"official","accessed":"2026-12-22"},
    {"title":"Stripe API: Idempotent requests","url":"https://docs.stripe.com/api/idempotent_requests","publisher":"Stripe","kind":"official","accessed":"2026-12-22"},
    {"title":"Stripe Docs: Receive Stripe events in your webhook endpoint","url":"https://docs.stripe.com/webhooks","publisher":"Stripe","kind":"official","accessed":"2026-12-22"},
    {"title":"PCI Security Standards Council: PCI DSS (who it applies to)","url":"https://www.pcisecuritystandards.org/standards/pci-dss/","publisher":"PCI SSC","kind":"official","accessed":"2026-12-22"},
    {"title":"PCI SSC FAQ 1292: Direct Post vs iFrame and URL redirect (SAQ A eligibility)","url":"https://www.pcisecuritystandards.org/faqs/1292/","publisher":"PCI SSC","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

39,000원짜리 운동화를 산다고 해요. 결제 버튼을 누르기 직전에 누군가 브라우저 개발자 도구로 금액을 100원으로 바꾸면 어떻게 될까요? 승인 응답이 오다가 끊겨서 가게가 다시 보내면, 돈이 두 번 빠져나갈까요? 그리고 카드 번호는 가게 서버에 저장해도 될까요?

실제 결제는 이 세 질문에 답하도록 짜여 있어요.

1. **브라우저는 손님 손에 있어요.** 거기서 온 금액은 믿지 않고, 가게 서버가 미리 적어 둔 주문 금액과 맞춰 봐요.
2. **네트워크는 끊겨요.** 같은 요청을 다시 보내도 한 번만 처리되게 멱등키를 붙여요.
3. **카드 번호는 결제사의 창에만 입력해요.** 가게 서버는 카드 번호를 만지지 않아요.

이 페이지는 국내 결제대행사인 토스페이먼츠의 공식 문서에 나온 흐름을 예로 들어요. 다른 결제사는 API 이름과 순서가 다를 수 있어요. 끝에서 해외의 Stripe와도 견줘 봐요.

## 이름부터 알고 가요

- **결제대행사(Payment Gateway, PG)**: 가게 대신 카드사·은행과 연결해 결제를 처리해 주는 회사예요. 토스페이먼츠가 한 예예요.
- **카드사(card issuer)**: 손님에게 카드를 발급한 회사예요. 토스페이먼츠 문서에 따르면 카드사가 카드 주인을 인증하고, 승인되면 카드 한도나 계좌에서 금액을 차감해요.
- **SDK(Software Development Kit)와 결제창(payment window)**: 결제사가 가게 웹 페이지에 넣으라고 주는 라이브러리와, 그 라이브러리가 여는 결제사의 화면이에요. 카드 정보는 이 화면에 입력해요.
- **인증(authentication)과 승인(approval)**: 토스페이먼츠는 결제를 요청 → 인증 → 승인으로 나눠요. 인증은 카드사가 "이 사람이 카드 주인"인지 확인하는 단계, 승인은 금액을 실제로 차감해 결제를 마무리하는 단계예요.
- **paymentKey · orderId · amount**: 결제사가 만든 결제 번호, 가게가 정한 주문 번호, 금액이에요. 인증이 끝나면 이 셋이 가게의 성공 주소(successUrl)에 붙어 돌아와요.
- **시크릿 키(secret key)**: 승인·취소·조회 API를 부를 수 있는 가게의 비밀 열쇠예요. 서버에만 두고 절대 밖에 내보내지 않아요.
- **멱등성(idempotency)과 멱등키(idempotency key)**: 같은 요청을 여러 번 보내도 한 번 보낸 것과 결과가 같은 성질, 그리고 그걸 위해 요청에 붙이는 고유한 값이에요. 멱등키는 `Idempotency-Key` 헤더에 실어 보내요.
- **웹훅(webhook)**: 결제 상태가 바뀌면 결제사가 가게 서버의 정해 둔 주소로 먼저 보내 주는 HTTP 요청이에요.
- **PCI DSS(Payment Card Industry Data Security Standard)**: 카드 정보를 저장·처리·전송하는 곳이 지켜야 하는 카드 업계의 보안 기준이에요.

승인은 **가게가 손님이 내민 영수증을 믿지 않고, 결제사에 직접 전화해 확인하는 일**과 같아요. 성공 주소로 온 값은 손님이 들고 온 영수증이고, 승인 API는 가게만 아는 번호(시크릿 키)로 거는 확인 전화예요.

## 처음엔 이렇게 생겼어요

등장인물은 넷이에요.

| 누구 | 가진 것 | 지금 |
|---|---|---|
| 손님(미나)의 브라우저 | 가게 페이지, 결제사 SDK | 39,000원짜리 운동화를 장바구니에 담음 |
| 가게 서버 | 주문 표, 시크릿 키 | 주문 표 비어 있음 |
| 결제사(PG) | 결제 기록, 카드사 연결 | 기록 없음 |
| 카드사 | 미나의 카드 한도 | 청구 0번 |

주문번호와 결제 키는 각각 order-1001, pay_001 값을 쓸게요. 진짜 결제 키(paymentKey)는 결제사가 만드는 훨씬 긴 값이지만, 여기서는 읽기 쉽게 지어낸 값을 써요. 키도 카드 번호도 예시에는 진짜 값을 쓰지 않아요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **금액은 가게 서버가 먼저 적어 둬요. 돌아온 금액을 그 값과 맞춰 본 뒤, 승인은 서버가 시크릿 키로 요청해요. 다시 보낼 땐 같은 멱등키를 붙여요.**

::: sketch
```json
{"caption": "카드 결제 한 번: 주문 저장 → 결제창 → 인증 → 성공 주소 → 금액 확인 → 서버 승인 → 카드사 차감 → 웹훅", "kind": "frames", "width": 800, "height": 700, "frames": [{"title": "처음", "add": [{"id": "hB", "type": "box", "x": 18, "y": 18, "w": 153, "h": 42, "label": "손님 브라우저", "size": 19}, {"id": "hS", "type": "box", "x": 262, "y": 18, "w": 115, "h": 42, "label": "가게 서버", "size": 19}, {"id": "hP", "type": "box", "x": 484, "y": 18, "w": 142, "h": 42, "label": "결제사 (PG)", "size": 19}, {"id": "hC", "type": "box", "x": 653, "y": 18, "w": 110, "h": 42, "label": "카드사", "size": 19}, {"id": "lB", "type": "line", "x": 95, "y": 74, "x2": 95, "y2": 516, "tone": "mute"}, {"id": "lS", "type": "line", "x": 320, "y": 74, "x2": 320, "y2": 516, "tone": "mute"}, {"id": "lP", "type": "line", "x": 555, "y": 74, "x2": 555, "y2": 516, "tone": "mute"}, {"id": "lC", "type": "line", "x": 708, "y": 74, "x2": 708, "y2": 516, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 534, "x2": 780, "y2": 534, "tone": "mute"}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "가게 주문 표: 비어 있음", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "결제사 기록: 없음", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 632, "label": "가게가 받은 값: 없음", "size": 19}, {"id": "s3", "type": "text", "x": 40, "y": 666, "label": "카드 청구: 0번", "size": 19}], "note": "미나가 39,000원짜리 운동화를 사려 해요. 가게 서버의 주문 표는 비어 있고, 결제사와 카드사에는 아무 기록이 없어요.", "guess": {"ask": "결제창을 열기 전에 가게 서버가 먼저 할 일은?", "choices": ["주문·금액 저장", "카드사에 연락", "할 일 없음"], "answer": ["주문·금액 저장"]}}, {"title": "주문 저장", "add": [{"id": "m0", "type": "arrow", "x": 101, "y": 112, "x2": 314, "y2": 112, "tone": "red"}, {"id": "t0", "type": "text", "x": 114, "y": 99, "label": "주문하기 (39,000원)", "tone": "red", "size": 18}, {"id": "t1", "type": "text", "x": 332, "y": 131, "label": "order-1001 저장", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "가게 주문 표: order-1001 · 39,000원 · 결제 전", "tone": "red", "size": 19}], "note": "미나가 ‘주문하기’를 누르면 가게 서버가 먼저 주문번호(**order-1001**)와 금액(==39,000원==)을 자기 표에 적어요. 이 값이 나중에 비교할 기준이에요."}, {"title": "결제창", "add": [{"id": "m0", "type": "arrow", "x": 101, "y": 112, "x2": 314, "y2": 112}, {"id": "t0", "type": "text", "x": 114, "y": 99, "label": "주문하기 (39,000원)", "size": 18}, {"id": "t1", "type": "text", "x": 332, "y": 131, "label": "order-1001 저장", "size": 18}, {"id": "m2", "type": "arrow", "x": 101, "y": 168, "x2": 549, "y2": 168, "tone": "red"}, {"id": "t2", "type": "text", "x": 110, "y": 155, "label": "결제창 열기 39,000원", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "가게 주문 표: order-1001 · 39,000원 · 결제 전", "size": 19}], "note": "브라우저에서 결제사의 SDK가 **결제사의 결제창**을 열어요. 카드 번호는 이 창에 입력해서 결제사로만 가요. 가게 서버는 ==카드 번호를 받지 않아요==.", "guess": {"ask": "카드사가 카드 주인을 확인하면 돈이 바로 빠져나갈까요?", "choices": ["네, 바로", "아직 아니에요"], "answer": ["아직 아니에요"]}}, {"title": "인증", "add": [{"id": "m2", "type": "arrow", "x": 101, "y": 168, "x2": 549, "y2": 168}, {"id": "t2", "type": "text", "x": 110, "y": 155, "label": "결제창 열기 39,000원", "size": 18}, {"id": "m3", "type": "arrow", "x": 561, "y": 196, "x2": 702, "y2": 196, "tone": "red"}, {"id": "t3", "type": "text", "x": 567, "y": 183, "label": "카드 주인 인증", "tone": "red", "size": 18}, {"id": "m4", "type": "arrow", "x": 702, "y": 224, "x2": 561, "y2": 224, "tone": "red"}, {"id": "t4", "type": "text", "x": 597, "y": 211, "label": "인증 OK", "tone": "red", "size": 18}, {"id": "t5", "type": "text", "x": 388, "y": 243, "label": "paymentKey 발급", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "결제사 기록: pay_001 · 39,000원 · IN_PROGRESS", "tone": "red", "size": 19}], "note": "카드사가 미나를 **카드 주인으로 인증**해요. 결제사는 결제 키(**pay_001**)를 만들고 상태를 IN_PROGRESS 값으로 적어요. 아직 돈은 빠져나가지 않았어요."}, {"title": "성공 주소", "add": [{"id": "m3", "type": "arrow", "x": 561, "y": 196, "x2": 702, "y2": 196}, {"id": "t3", "type": "text", "x": 567, "y": 183, "label": "카드 주인 인증", "size": 18}, {"id": "m4", "type": "arrow", "x": 702, "y": 224, "x2": 561, "y2": 224}, {"id": "t4", "type": "text", "x": 597, "y": 211, "label": "인증 OK", "size": 18}, {"id": "t5", "type": "text", "x": 388, "y": 243, "label": "paymentKey 발급", "size": 18}, {"id": "m6", "type": "arrow", "x": 549, "y": 280, "x2": 101, "y2": 280, "tone": "red"}, {"id": "t6", "type": "text", "x": 364, "y": 267, "label": "성공 주소로 이동", "tone": "red", "size": 18}, {"id": "m7", "type": "arrow", "x": 101, "y": 308, "x2": 314, "y2": 308, "tone": "red"}, {"id": "t7", "type": "text", "x": 132, "y": 295, "label": "성공 주소 + 쿼리", "tone": "red", "size": 18}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "결제사 기록: pay_001 · 39,000원 · IN_PROGRESS", "size": 19}, {"id": "s2", "type": "text", "x": 40, "y": 632, "label": "가게가 받은 값: paymentKey=pay_001 · amount=39000", "tone": "red", "size": 19}], "note": "결제사가 브라우저를 가게의 **성공 주소**로 보내요. 주소 뒤에 paymentKey, orderId, ==amount=39000== 값이 붙어 와요. 이 값은 손님 손을 거쳐 왔어요.", "guess": {"ask": "성공 주소로 온 금액은 누가 확인해야 할까요?", "choices": ["가게 서버", "손님 브라우저", "카드사"], "answer": ["가게 서버"]}}, {"title": "금액 확인", "add": [{"id": "m6", "type": "arrow", "x": 549, "y": 280, "x2": 101, "y2": 280}, {"id": "t6", "type": "text", "x": 364, "y": 267, "label": "성공 주소로 이동", "size": 18}, {"id": "m7", "type": "arrow", "x": 101, "y": 308, "x2": 314, "y2": 308}, {"id": "t7", "type": "text", "x": 132, "y": 295, "label": "성공 주소 + 쿼리", "size": 18}, {"id": "t8", "type": "text", "x": 332, "y": 327, "label": "39,000 = 39,000 ✓", "tone": "red", "size": 18}, {"id": "s2", "type": "text", "x": 40, "y": 632, "label": "가게가 받은 값: paymentKey=pay_001 · amount=39000", "size": 19}], "note": "가게 서버가 받은 금액(39,000)을 **자기 표의 금액**(39,000)과 비교해요. 같아서 통과! 만약 100원이 왔다면 여기서 멈추고 승인하지 않아요.", "guess": {"ask": "확인이 끝나면 승인 요청은 누가 보낼까요?", "choices": ["가게 서버", "손님 브라우저"], "answer": ["가게 서버"]}}, {"title": "승인 요청", "add": [{"id": "t8", "type": "text", "x": 332, "y": 327, "label": "39,000 = 39,000 ✓", "size": 18}, {"id": "m9", "type": "arrow", "x": 326, "y": 364, "x2": 549, "y2": 364, "tone": "red"}, {"id": "t9", "type": "text", "x": 338, "y": 351, "label": "승인 요청 + 시크릿 키", "tone": "red", "size": 18}], "note": "가게 서버가 결제사의 승인 API(`POST /v1/payments/confirm`)를 불러요. 몸통에는 paymentKey, orderId, amount, 헤더에는 **시크릿 키**와 멱등키를 실어요. 시크릿 키는 서버에만 있어요."}, {"title": "카드사 승인", "add": [{"id": "m9", "type": "arrow", "x": 326, "y": 364, "x2": 549, "y2": 364}, {"id": "t9", "type": "text", "x": 338, "y": 351, "label": "승인 요청 + 시크릿 키", "size": 18}, {"id": "m10", "type": "arrow", "x": 561, "y": 392, "x2": 702, "y2": 392, "tone": "red"}, {"id": "t10", "type": "text", "x": 567, "y": 379, "label": "승인 39,000원", "tone": "red", "size": 18}, {"id": "m11", "type": "arrow", "x": 702, "y": 420, "x2": 561, "y2": 420, "tone": "red"}, {"id": "t11", "type": "text", "x": 572, "y": 407, "label": "한도에서 차감", "tone": "red", "size": 18}, {"id": "m12", "type": "arrow", "x": 549, "y": 448, "x2": 326, "y2": 448, "tone": "red"}, {"id": "t12", "type": "text", "x": 346, "y": 435, "label": "200 · status DONE", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "가게 주문 표: order-1001 · 39,000원 · 결제 완료", "tone": "red", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "결제사 기록: pay_001 · 39,000원 · DONE", "tone": "red", "size": 19}, {"id": "s3", "type": "text", "x": 40, "y": 666, "label": "카드 청구: 1번 · 39,000원", "tone": "red", "size": 19}], "note": "결제사가 카드사에 승인을 요청하고, 카드사가 미나의 **카드 한도에서 39,000원을 차감**해요. 결제사는 ==DONE== 상태로 답하고, 가게는 주문을 ‘결제 완료’로 바꿔요.", "guess": {"ask": "나중에 결제가 취소되면 가게는 어떻게 알까요?", "choices": ["결제사의 웹훅", "손님이 알려 줘야"], "answer": ["결제사의 웹훅"]}}, {"title": "완료 · 웹훅", "add": [{"id": "m10", "type": "arrow", "x": 561, "y": 392, "x2": 702, "y2": 392}, {"id": "t10", "type": "text", "x": 567, "y": 379, "label": "승인 39,000원", "size": 18}, {"id": "m11", "type": "arrow", "x": 702, "y": 420, "x2": 561, "y2": 420}, {"id": "t11", "type": "text", "x": 572, "y": 407, "label": "한도에서 차감", "size": 18}, {"id": "m12", "type": "arrow", "x": 549, "y": 448, "x2": 326, "y2": 448}, {"id": "t12", "type": "text", "x": 346, "y": 435, "label": "200 · status DONE", "size": 18}, {"id": "m13", "type": "arrow", "x": 314, "y": 476, "x2": 101, "y2": 476, "tone": "red"}, {"id": "t13", "type": "text", "x": 143, "y": 463, "label": "결제 완료 화면", "tone": "red", "size": 18}, {"id": "m14", "type": "arrow", "x": 549, "y": 504, "x2": 326, "y2": 504, "tone": "red"}, {"id": "t14", "type": "text", "x": 367, "y": 491, "label": "웹훅: 상태 바뀜", "tone": "red", "size": 18}, {"id": "s0", "type": "text", "x": 40, "y": 564, "label": "가게 주문 표: order-1001 · 39,000원 · 결제 완료", "size": 19}, {"id": "s1", "type": "text", "x": 40, "y": 598, "label": "결제사 기록: pay_001 · 39,000원 · DONE", "size": 19}, {"id": "s3", "type": "text", "x": 40, "y": 666, "label": "카드 청구: 1번 · 39,000원", "size": 19}], "note": "가게가 완료 화면을 보여 줘요. 나중에 상태가 바뀌면(취소, 가상계좌 입금 등) 결제사가 **웹훅**으로 알려요. 가게는 10초 안에 200 응답으로 답하고, 결제 조회 API로 금액과 상태를 다시 확인해요."}]}
```
:::

네 기둥은 왼쪽부터 손님 브라우저, 가게 서버, 결제사, 카드사예요. 아래로 갈수록 나중이고, 빨간 것이 이번 단계에서 일어난 일이에요. 맨 아래 네 줄은 각자의 기록이에요.

이제 결제사를 흉내 낸 작은 프로그램으로 같은 흐름을 돌려 봐요. 진짜 결제사에는 연결하지 않고, 카드사 청구는 목록에 한 줄 적는 것으로 대신해요. 금액을 바꾼 손님, 응답이 끊겨 다시 보내는 가게, 시크릿 키 없이 승인해 보는 브라우저까지 차례로 넣었어요.

```python
import base64, uuid

SECRET_KEY = "test_sk_FAKE_DO_NOT_USE"                     # 가짜 키예요. 진짜 키는 코드에 적지 않아요.
AUTH = "Basic " + base64.b64encode((SECRET_KEY + ":").encode()).decode()

class ToyPG:
    """결제사(PG) 흉내. 카드사 청구는 charges에 한 줄 적는 것으로 대신해요."""
    def __init__(self):
        self.payments, self.answers, self.charges, self.refunds = {}, {}, [], []

    def authenticate(self, order_id, amount):              # 결제창에서 카드 인증이 끝난 순간
        key = f"pay_{len(self.payments) + 1:03d}"
        self.payments[key] = {"orderId": order_id, "amount": amount, "status": "IN_PROGRESS"}
        return {"paymentKey": key, "orderId": order_id, "amount": amount}   # 성공 주소에 붙는 값

    def confirm(self, auth, idem_key, paymentKey, orderId, amount):
        if auth != AUTH:
            return {"http": 401}
        if idem_key in self.answers:                       # 같은 멱등키: 첫 응답을 그대로 돌려줘요
            return self.answers[idem_key]
        p = self.payments[paymentKey]
        if (p["orderId"], p["amount"]) != (orderId, amount):
            answer = {"http": 400, "reason": "인증한 결제와 달라요"}
        else:
            self.charges.append((paymentKey, amount))      # 카드사에 청구
            p["status"] = "DONE"
            answer = {"http": 200, "status": "DONE", "totalAmount": amount}
        self.answers[idem_key] = answer
        return answer

    def cancel(self, auth, idem_key, paymentKey, cancelAmount):
        if auth != AUTH:
            return {"http": 401}
        if idem_key and idem_key in self.answers:
            return self.answers[idem_key]
        self.refunds.append((paymentKey, cancelAmount))
        answer = {"http": 200, "canceled": cancelAmount}
        if idem_key:
            self.answers[idem_key] = answer
        return answer

pg, orders = ToyPG(), {}                                   # orders = 가게 서버의 주문 표(DB)

def create_order(order_id, amount):                         # 결제창을 열기 전에 서버에 먼저 적어요
    orders[order_id] = {"amount": amount, "paid": False, "idem": str(uuid.uuid4())}

def on_success(query, check_amount=True):                   # 성공 주소로 돌아온 요청을 받는 가게 서버
    order = orders[query["orderId"]]
    if check_amount and query["amount"] != order["amount"]:
        return f"승인 안 함: 주문 금액 {order['amount']:,}원 ≠ 받은 금액 {query['amount']:,}원"
    answer = pg.confirm(AUTH, order["idem"], query["paymentKey"], query["orderId"], query["amount"])
    order["paid"] = answer["http"] == 200
    return f"{answer['http']} {answer.get('status', '')} {answer.get('totalAmount', 0):,}원"

create_order("order-1001", 39000)
print("① 정직한 손님:", on_success(pg.authenticate("order-1001", 39000)))

create_order("order-1002", 39000)                           # 브라우저에서 금액을 100으로 고친 손님
print("② 금액 확인 없는 가게:", on_success(pg.authenticate("order-1002", 100), check_amount=False),
      "→ 39,000원 주문이 결제 완료?", orders["order-1002"]["paid"])
create_order("order-1003", 39000)
print("③ 금액을 확인하는 가게:", on_success(pg.authenticate("order-1003", 100)))

create_order("order-1004", 39000)
query = pg.authenticate("order-1004", 39000)
first = on_success(query)                                   # 이 응답이 네트워크에서 끊겼다고 쳐요
again = on_success(query)                                   # 같은 주문 → 같은 멱등키로 다시 보내요
print("④ 같은 멱등키로 다시 승인:", first, "/", again, "· 이 결제의 청구 횟수",
      sum(1 for k, _ in pg.charges if k == query["paymentKey"]))

for label, keys in [("키 없이", [None, None]), ("같은 키로", ["refund-1"] * 2)]:
    pg.refunds.clear()
    for k in keys:                                          # 5,000원 부분 환불, 응답이 끊겨 한 번 더
        pg.cancel(AUTH, k, "pay_001", 5000)
    print(f"⑤ 부분 환불 다시 보내기({label}): 환불 {len(pg.refunds)}번, 합계 {sum(a for _, a in pg.refunds):,}원")

print("⑥ 시크릿 키 없이 브라우저가 직접 승인:", pg.confirm("", "x", "pay_003", "order-1003", 100)["http"])
print("카드사 청구 기록:", pg.charges)
```

실행 결과

```text
① 정직한 손님: 200 DONE 39,000원
② 금액 확인 없는 가게: 200 DONE 100원 → 39,000원 주문이 결제 완료? True
③ 금액을 확인하는 가게: 승인 안 함: 주문 금액 39,000원 ≠ 받은 금액 100원
④ 같은 멱등키로 다시 승인: 200 DONE 39,000원 / 200 DONE 39,000원 · 이 결제의 청구 횟수 1
⑤ 부분 환불 다시 보내기(키 없이): 환불 2번, 합계 10,000원
⑤ 부분 환불 다시 보내기(같은 키로): 환불 1번, 합계 5,000원
⑥ 시크릿 키 없이 브라우저가 직접 승인: 401
카드사 청구 기록: [('pay_001', 39000), ('pay_002', 100), ('pay_004', 39000)]
```

- ② 이 장난감 결제사도 "인증한 금액과 승인 금액이 같은지"는 봐요. 그런데 손님이 결제창을 100원으로 열었으니 인증된 금액도 100원이에요. 둘이 맞아서 통과해요. 상품이 39,000원이라는 건 **가게만 알아요**.
- ③ 가게 서버가 자기 주문 표의 금액과 비교하니 바로 잡혀요. 토스페이먼츠 문서도 금액이 다르면 결제를 취소하고 구매자에게 알리라고 해요.
- ④ 첫 승인 응답이 끊겨도 같은 멱등키로 다시 보내면, 결제사는 새로 처리하지 않고 첫 응답을 그대로 돌려줘요. 청구는 1번이에요.
- ⑤ 부분 환불처럼 보낼 때마다 새 일이 생기는 요청은 더 위험해요. 키가 없으면 5,000원이 두 번 환불돼요.
- ⑥ 시크릿 키가 없는 브라우저는 승인 API를 부를 수 없어요(401 응답).

## 왜 이렇게 돼요?

1. **브라우저에서 온 값은 손님이 바꿀 수 있어요.** 결제창에 넘기는 금액도, 성공 주소에 붙어 오는 amount 값도 손님의 브라우저를 거쳐요. 그래서 기준은 가게 서버가 결제창을 열기 **전에** 적어 둔 금액이어야 해요. 토스페이먼츠 문서도 결제를 요청하기 전에 orderId 값과 amount 값을 서버에 저장해 두고, 돌아온 값과 같은지 확인하라고 해요.
2. **결제사가 아는 건 "인증된 결제"뿐이에요.** 결제사는 손님이 장바구니에 무엇을 담았는지 몰라요. 상품 가격과 맞는지는 가게만 확인할 수 있어요.
3. **인증과 승인이 나뉘어 있어서 확인할 틈이 생겨요.** 인증까지는 돈이 움직이지 않아요. 가게가 금액을 맞춰 본 뒤 승인을 불러야 카드사가 차감해요. 토스페이먼츠 문서는 요청과 승인을 따로 하는 이유를 "데이터 정합성과 연동 편의"라고 설명해요.
4. **승인은 시크릿 키를 가진 서버만 해요.** 토스페이먼츠 문서는 시크릿 키가 없으면 paymentKey만으로는 어떤 API도 부를 수 없다고 해요. 키가 브라우저에 있으면 개발자 도구로 누구나 볼 수 있으니, 브라우저는 가게 서버의 주소를 부르고 서버만 결제사를 불러요.
5. **네트워크는 끊겨요.** 승인 요청을 보냈는데 답이 안 오면, 가게는 처리됐는지 알 수 없어요. 다시 보내야 하는데, 그때 같은 멱등키가 붙어 있으면 결제사가 "이미 한 일"임을 알아보고 첫 응답을 돌려줘요.
6. **결제 상태는 나중에도 바뀌어요.** 취소나 가상계좌 입금처럼 가게가 요청하지 않은 순간에 바뀌는 일은 결제사가 웹훅으로 먼저 알려 줘요.

::: why
결제의 규칙은 "돈이 움직이는 결정은 믿을 수 있는 서버끼리만 내린다"는 한 줄에서 나와요. 브라우저는 길 안내만 하고, 금액 확인과 승인은 가게 서버와 결제사가 해요. 그리고 서버끼리의 대화도 끊길 수 있으니, 멱등키로 "딱 한 번"을 지켜요.
:::

## 이럴 땐 조심해요

- **승인 시간 제한**: 토스페이먼츠 API 레퍼런스는 결제 인증이 유효한 10분 안에 승인 API를 부르지 않으면 결제가 만료된다고 해요. 손님이 성공 주소로 돌아오기 전에 창을 닫으면 승인이 없으니, 돈은 차감되지 않은 채 끝나요.
- **멱등키 규칙**: 토스페이먼츠는 모든 POST API에 멱등키 헤더를 붙일 수 있어요. 키는 UUID처럼 충분히 무작위인 값(최대 300자)으로 만들고, 처음 쓴 날부터 15일 동안 유효해요. 첫 요청이 아직 처리 중일 때 같은 키로 또 보내면 409 오류(IDEMPOTENT_REQUEST_PROCESSING)가 와요. Stripe는 키를 255자까지 받고, 24시간 이상 지난 키는 지워질 수 있어요. 같은 키에 다른 내용을 보내면 오류로 막아요. 키는 **시도 하나마다 한 번** 만들어 저장해 두고, 다시 보낼 때 그 값을 그대로 써요. 다시 보낼 때마다 새로 만들면 아무 소용이 없어요.
- **두 번 누른 버튼**: 버튼을 두 번 누르면 요청 두 개가 거의 동시에 서버에 닿아요. 주문 하나에 승인 하나만 이어지도록, 주문 상태를 확인하고 바꾸는 일을 한 번에 묶어요. [경쟁 상태와 락](/wiki/cs/race-condition-lock)에서 같은 문제를 다뤄요.
- **웹훅 받기**: 토스페이먼츠는 웹훅을 받으면 10초 안에 200 응답을 보내라고 해요. 답이 없으면 최대 7번(첫 전송부터 3일 19시간에 걸쳐) 다시 보내요. 서명 헤더를 검증하고, 결제 웹훅은 서명을 확인한 뒤에도 결제 조회 API로 금액과 상태를 한 번 더 확인하래요. Stripe 문서는 같은 이벤트가 두 번 올 수 있고 순서도 보장하지 않는다고 해요. 그러니 처리한 이벤트 번호를 적어 두고 같은 건 건너뛰어요. 자세한 건 [멱등성·재시도·웹훅](/wiki/cs/idempotency-webhook)에서 봐요.
- **취소·환불**: 토스페이먼츠의 취소 API(`POST /v1/payments/{paymentKey}/cancel`)는 취소 사유(cancelReason)가 꼭 있어야 하고, 취소 금액(cancelAmount)을 빼면 전액 취소예요. 전액이면 CANCELED 상태, 일부면 PARTIAL_CANCELED 상태가 돼요. 멱등키 없이 같은 부분 취소를 다시 보내면 위 실행의 ⑤처럼 두 번 처리될 수 있으니, 취소에도 키를 붙여요.
- **카드 번호는 가게 서버로 받지 않기**: PCI SSC에 따르면 PCI DSS는 카드 정보를 저장·처리·전송하는 모든 곳에 적용돼요. 결제창을 결제사가 통째로 띄우면(리다이렉트나 iframe) 가게 서버는 카드 번호를 만지지 않아서, 지켜야 할 범위가 크게 줄어요. PCI DSS v3 때 나온 PCI SSC FAQ는 결제 페이지가 모두 결제사에서 나올 때 가장 짧은 자체 점검표(SAQ A)를 쓸 수 있고, 결제 페이지의 한 요소라도 가게 웹사이트에서 나오면 쓸 수 없다고 해요. 그래도 손님을 결제창으로 보내는 가게 페이지는 지켜야 해요. 그 페이지가 변조되면 손님이 엉뚱한 곳으로 갈 수 있으니까요.
- **시크릿 키 관리**: test_sk 글자로 시작하는 키는 테스트 키, live_sk 글자로 시작하는 키는 라이브 키예요(토스페이먼츠). 키를 코드나 GitHub에 올리지 말고 서버의 비밀 저장소에 둬요. Basic 인증은 base64 인코딩일 뿐 암호화가 아니라서, 헤더가 보이면 키도 보여요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**토스페이먼츠 (결제창 → 서버 승인)**

브라우저가 금액을 넣어 결제창을 열고, 인증이 끝나면 성공 주소로 돌아와요. 가게 서버가 저장해 둔 금액과 맞춰 본 뒤 승인 API를 불러야 돈이 움직여요. 금액 확인은 **승인 직전에** 가게가 해요.
:::
::: col
**Stripe (PaymentIntent)**

가게 서버가 먼저 금액과 통화를 넣어 PaymentIntent 객체를 만들고, 그 client secret 값만 브라우저에 넘겨요. 브라우저의 Stripe.js 라이브러리가 그 값으로 결제를 확정하고, 서버는 웹훅으로 결과를 받는 게 권장 방식이에요. 금액은 **처음부터** 서버가 정해요.
:::
::::

Stripe의 PaymentIntent 객체는 결제 하나를 처음부터 끝까지 따라가요. 상태 값은 requires_payment_method(결제 수단 기다림) → requires_action(3D Secure 같은 추가 인증, 필요할 때만) → processing → succeeded 순서로 바뀌어요. Stripe는 금액을 아는 순간 PaymentIntent 객체를 만들고, 중간에 끊긴 결제는 새로 만들지 말고 같은 객체를 다시 쓰라고 해요. 만들 때는 장바구니 ID를 바탕으로 한 멱등키를 붙여 중복 생성을 막아요. 요즘 Stripe 문서는 대부분의 연동에 PaymentIntent보다 Checkout Sessions 방식을 권해요. 어느 쪽이든 비밀 키는 서버에만 두고, 웹훅으로 상태를 받고, 멱등키로 재시도를 안전하게 만드는 건 같아요.

[로그인 흐름](/wiki/cs/login-flow)의 "구글로 로그인"과도 닮았어요. 브라우저가 들고 온 1회용 값(인가 코드, paymentKey)을 가게 서버가 자기 비밀(클라이언트 비밀, 시크릿 키)과 함께 상대 서버에 직접 보내 확정해요. 둘 다 브라우저가 가져온 값만 믿고 끝내지 않아요.

::: fold
**JavaScript를 안다면**

요즘 Node.js에 들어 있는 `Request` 객체로 승인 요청의 모양만 만들어 봐요. 실제로 보내지는 않아요. Basic 인증 헤더는 "시크릿 키 + 콜론"을 base64 인코딩으로 바꾼 것뿐이라, 거꾸로 풀면 키가 그대로 나와요. 그래서 이 코드는 서버에서만 돌아야 해요.

```javascript
const secretKey = "test_sk_FAKE_DO_NOT_USE";                  // 가짜 키예요
const auth = "Basic " + Buffer.from(secretKey + ":").toString("base64");

// 보내지는 않고 요청 모양만 만들어 봐요
const request = new Request("https://api.tosspayments.com/v1/payments/confirm", {
  method: "POST",
  headers: { Authorization: auth, "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() },
  body: JSON.stringify({ paymentKey: "pay_001", orderId: "order-1001", amount: 39000 }),
});
console.log(request.method, new URL(request.url).pathname);
console.log("Authorization:", request.headers.get("authorization"));
console.log("거꾸로 풀면:", Buffer.from(auth.slice("Basic ".length), "base64").toString());
console.log("본문:", await request.text());
```

실행 결과

```text
POST /v1/payments/confirm
Authorization: Basic dGVzdF9za19GQUtFX0RPX05PVF9VU0U6
거꾸로 풀면: test_sk_FAKE_DO_NOT_USE:
본문: {"paymentKey":"pay_001","orderId":"order-1001","amount":39000}
```
:::

## 스스로 확인해 봐요

::: check
가게 서버가 성공 주소로 온 amount 값을 그대로 승인 API에 넘기면 어떤 일이 생길까요? 결제사가 그걸 막아 주지 못하는 이유도 내 말로 설명해 보세요.

손님이 결제창을 100원으로 열면 100원짜리 결제가 인증되고, 성공 주소의 금액도 100원이에요. 그대로 승인하면 결제사가 보기엔 인증된 금액과 승인 금액이 같아서 통과하고, 39,000원짜리 주문이 100원에 결제 완료가 돼요. 상품 가격은 가게만 아니까, 가게가 저장해 둔 주문 금액과 비교해야 해요.
:::

::: check
승인 요청의 답이 끊겼어요. 다시 보낼 때 새 멱등키를 만들면 어떻게 되고, 처음 키를 그대로 쓰면 어떻게 될까요?

새 키는 결제사에게 "처음 보는 요청"이라 새로 처리돼요. 부분 환불처럼 보낼 때마다 새 일이 생기는 요청이면 두 번 처리될 수 있어요. 처음 키를 그대로 쓰면 결제사가 이미 한 일임을 알아보고 첫 응답을 그대로 돌려줘서, 청구는 한 번뿐이고 가게는 결과를 알게 돼요.
:::

::: check
안 보고 다시 그려 보기: 손님 브라우저, 가게 서버, 결제사, 카드사를 세로줄로 그리고, 주문 저장부터 웹훅까지 화살표를 순서대로 그어 보세요. 시크릿 키가 실리는 화살표는 어느 것일까요?

주문하기(브라우저 → 가게) → 결제창 열기(브라우저 → 결제사) → 카드 주인 인증(결제사 ↔ 카드사) → 성공 주소로 이동(결제사 → 브라우저 → 가게) → 금액 확인(가게) → 승인 요청(가게 → 결제사) → 승인·차감(결제사 ↔ 카드사) → 결과(결제사 → 가게) → 웹훅(결제사 → 가게). 시크릿 키는 가게 서버가 결제사로 보내는 승인 요청에만 실려요.
:::

::: check
같은 결제 상태 변경 웹훅이 두 번 왔어요. 가게 서버는 어떻게 처리해야 할까요?

먼저 서명을 확인하고, 10초 안에 200 응답으로 답해요. 처리한 이벤트를 기록해 두었다가 이미 처리한 건 건너뛰어요. 웹훅 내용만 믿지 말고 결제 조회 API로 금액과 상태를 다시 확인한 뒤 주문 표를 바꿔요.
:::
