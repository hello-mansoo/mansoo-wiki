---
{
  "title": "멱등성·재시도·웹훅",
  "titleEn": "Idempotency, Retries and Webhooks",
  "summary": "같은 요청을 두 번 받아도 한 번만 처리되게 해서, 끊긴 요청을 안심하고 다시 보내요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["idempotency","retry","webhook","http","payment"],
  "links": [
    {"to":"cs/http","kind":"builds_on","reason":"HTTP 규격(RFC 9110)은 GET·PUT·DELETE를 멱등 메서드로 정하고 POST는 빼요. HTTP 메서드의 뜻을 알면 결제 요청(POST)에 멱등 키를 따로 붙여야 하는 이유가 보여요."},
    {"to":"data-db/transactions-acid","kind":"builds_on","reason":"결제 기록과 멱등 키 저장은 둘 다 되거나 둘 다 안 돼야 해요. 트랜잭션의 원자성을 알면 서버가 결제와 키를 한 트랜잭션에 함께 적는 이유가 보여요."},
    {"to":"cs/hash-encrypt-encode","kind":"builds_on","reason":"웹훅 서명은 비밀 키로 만든 HMAC 태그예요. 해시와 HMAC의 차이를 알면 웹훅을 받은 서버가 본문이 바뀌지 않았고 결제사가 보냈다는 걸 어떻게 확인하는지 보여요."},
    {"to":"cs/race-condition-lock","kind":"related","reason":"같은 멱등 키를 단 요청 두 개가 동시에 오면 둘 다 '처음 보는 키'로 판단하는 경쟁 상태가 생겨요. 경쟁 상태와 락을 알면 멱등 키 저장에 유일 제약이나 락이 필요한 이유가 보여요."},
    {"to":"cs/payment-flow","kind":"then","reason":"실제 결제는 결제 요청에 멱등 키를 붙이고 결과를 웹훅으로 받아 확인해요. 멱등성·재시도·웹훅을 알고 나면 결제 흐름이 주문부터 승인 확인까지 어떻게 이어지는지 읽혀요."}
  ],
  "sources": [
    {"title":"RFC 9110 HTTP Semantics — §9.2.1 Safe Methods, §9.2.2 Idempotent Methods, §9.3.3 POST","url":"https://www.rfc-editor.org/rfc/rfc9110","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"RFC 5789 PATCH Method for HTTP — §2 The PATCH Method","url":"https://www.rfc-editor.org/rfc/rfc5789","publisher":"IETF","kind":"official","accessed":"2026-12-22"},
    {"title":"The Idempotency-Key HTTP Header Field, draft-ietf-httpapi-idempotency-key-header-09 (Internet-Draft, work in progress, 2026-11-21) — §1, §2.2–§2.7","url":"https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/","publisher":"IETF HTTPAPI Working Group","kind":"official","accessed":"2026-12-22"},
    {"title":"Stripe API Reference — Idempotent requests","url":"https://docs.stripe.com/api/idempotent_requests","publisher":"Stripe","kind":"official","accessed":"2026-12-22"},
    {"title":"Receive Stripe events in your webhook endpoint — event delivery behaviors, best practices, verify webhook signatures manually, preventing replay attacks","url":"https://docs.stripe.com/webhooks","publisher":"Stripe","kind":"official","accessed":"2026-12-22"},
    {"title":"Exponential Backoff and Jitter (Marc Brooker, 2015, updated 2023)","url":"https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/","publisher":"AWS Architecture Blog","kind":"article","accessed":"2026-12-22"},
    {"title":"Timeouts, retries, and backoff with jitter","url":"https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/","publisher":"Amazon Builders' Library","kind":"article","accessed":"2026-12-22"},
    {"title":"hmac — Keyed-Hashing for Message Authentication, Python documentation","url":"https://docs.python.org/3/library/hmac.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

온라인 가게에서 결제 버튼을 눌렀는데 화면이 한참 돌다가 "시간 초과"가 떴어요. 다시 누르면 돈이 두 번 나갈까요, 아니면 아직 한 번도 안 나간 걸까요?

네트워크에서 **시간 초과(timeout)는 "실패"가 아니라 "모름"**이에요. 요청이 서버에 아예 안 닿았을 수도 있고, 서버는 결제를 끝냈는데 답만 오는 길에 사라졌을 수도 있어요. 다시 보내지 않으면 결제가 안 될 수 있고, 그냥 다시 보내면 두 번 될 수 있어요.

멱등성은 이 갈림길을 없애요. **같은 요청을 몇 번 보내도 한 번 보낸 것과 같게** 만들면, 모를 때는 마음 놓고 다시 보내면 되거든요. 결제처럼 돈이 오가는 일에서는 꼭 필요한 성질이에요. 같은 문제가 반대 방향에서도 생겨요. 결제사가 "결제가 끝났어요"라고 내 서버를 부르는 웹훅도 두 번 오거나 순서가 뒤바뀌어 올 수 있어요.

## 이름부터 알고 가요

- **멱등성(idempotency)**: 같은 요청을 여러 번 보내도 서버에 생기는 결과가 한 번 보냈을 때와 같은 성질이에요. HTTP 규격의 말로는 "같은 요청 여러 개가 서버에 의도한 효과가 요청 하나의 효과와 같다"예요(RFC 9110 §9.2.2).
- **멱등 메서드(idempotent methods)**: RFC 9110이 정한 메서드 중 PUT, DELETE, 그리고 안전한 메서드(GET, HEAD, OPTIONS, TRACE)예요. **POST 메서드는 멱등이 아니에요.** PATCH 메서드도 아니에요(RFC 5789 §2).
- **안전한 메서드(safe methods)**: 읽기만 하고 서버 상태를 바꾸라고 요청하지 않는 메서드예요(RFC 9110 §9.2.1).
- **시간 초과(timeout)와 재시도(retry)**: 정해 둔 시간 안에 답이 안 오면 기다리기를 그만두는 게 시간 초과, 같은 요청을 다시 보내는 게 재시도예요.
- **멱등 키(idempotency key)**: 클라이언트가 요청마다 만드는 고유한 값이에요. 서버는 이 값으로 "아까 그 요청의 재시도"를 알아봐요. `Idempotency-Key` 헤더에 실어 보내자는 IETF 문서가 있지만, 아직 **표준(RFC)이 아니라 초안(Internet-Draft)**이에요. Stripe 같은 결제사는 이미 이 이름의 헤더를 써요.
- **지수 백오프(exponential backoff)**: 재시도할 때마다 기다리는 시간을 일정한 수만큼 곱해 늘리는 방법이에요. 너무 길어지지 않게 상한(cap)을 둬요.
- **지터(jitter)**: 기다리는 시간에 무작위를 섞어서, 여러 클라이언트가 같은 순간에 몰리지 않게 하는 방법이에요.
- **웹훅(webhook)**: 어떤 일이 생겼을 때 다른 서비스가 **내 서버의 주소로 HTTP 요청을 보내** 알려 주는 방식이에요. 결제사가 "결제 완료"를 알려 줄 때 많이 써요.
- **HMAC 서명**: 비밀 키와 해시 함수로 만든 확인값이에요. 키를 가진 쪽만 맞는 값을 만들 수 있어요.

비유하면 멱등한 요청은 **엘리베이터 호출 버튼**이에요. 불이 이미 들어온 버튼을 다섯 번 더 눌러도 엘리베이터는 한 대만 와요. 멱등하지 않은 POST 요청은 **자판기 버튼**에 가까워요. 누를 때마다 음료가 하나씩 더 나오죠. 멱등 키는 자판기에 "이 주문 번호는 이미 받았어요"라는 기억을 달아 주는 일이에요.

## 처음엔 이렇게 생겼어요

가게 서버(이 그림의 "앱")가 결제사 서버에 "손님 카드에서 5,000원 결제"를 요청하려고 해요.

| 무엇 | 처음 값 |
|---|---|
| 결제 기록 | 0건, 빠져나간 돈 0원 |
| 키 보관함(서버) | 비어 있음 |
| 앱이 아는 것 | 아직 없음 |
| 네트워크 | 첫 답이 돌아오는 길에 사라져요(일부러 그렇게 정했어요) |

같은 일을 두 번 해 볼 거예요. 한 번은 키 없이, 한 번은 멱등 키 `order-42` 값을 붙여서요.

## 한 칸씩 따라가 봐요

서버의 규칙은 하나예요. **처음 보는 키면 일을 하고 그 답을 키와 함께 적어 둬요. 본 적 있는 키면 일을 하지 않고 적어 둔 답을 그대로 다시 보내요.**

::: sketch
```json
{"caption": "같은 5,000원 결제, 첫 답이 시간 초과로 사라진 뒤 다시 보내기: 키가 없으면 두 번, 멱등 키가 있으면 한 번", "kind": "frames", "width": 800, "height": 560, "frames": [{"title": "처음", "add": [{"id": "div", "type": "line", "x": 400, "y": 16, "x2": 400, "y2": 544, "tone": "mute"}, {"id": "sep", "type": "line", "x": 20, "y": 348, "x2": 780, "y2": 348, "tone": "mute"}, {"id": "tiL", "type": "text", "x": 164, "y": 26, "label": "키 없이", "size": 20}, {"id": "bL0", "type": "box", "x": 20, "y": 48, "w": 110, "h": 40, "label": "앱", "size": 19, "fill": "solid"}, {"id": "lL0", "type": "line", "x": 75, "y": 96, "x2": 75, "y2": 324, "tone": "mute"}, {"id": "bL1", "type": "box", "x": 270, "y": 48, "w": 110, "h": 40, "label": "결제 서버", "size": 19, "fill": "solid"}, {"id": "lL1", "type": "line", "x": 325, "y": 96, "x2": 325, "y2": 324, "tone": "mute"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "앱이 아는 것: 아직 없음", "size": 18}, {"id": "gL", "type": "text", "x": 20, "y": 430, "label": "결제 기록:", "size": 18}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "빠져나간 돈: 0원", "size": 18}, {"id": "tiR", "type": "text", "x": 529, "y": 26, "label": "멱등 키와 함께", "size": 20}, {"id": "bR0", "type": "box", "x": 420, "y": 48, "w": 110, "h": 40, "label": "앱", "size": 19, "fill": "solid"}, {"id": "lR0", "type": "line", "x": 475, "y": 96, "x2": 475, "y2": 324, "tone": "mute"}, {"id": "bR1", "type": "box", "x": 670, "y": 48, "w": 110, "h": 40, "label": "결제 서버", "size": 19, "fill": "solid"}, {"id": "lR1", "type": "line", "x": 725, "y": 96, "x2": 725, "y2": 324, "tone": "mute"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "앱이 아는 것: 아직 없음", "size": 18}, {"id": "gR", "type": "text", "x": 420, "y": 430, "label": "결제 기록:", "size": 18}, {"id": "ttR", "type": "text", "x": 420, "y": 484, "label": "빠져나간 돈: 0원", "size": 18}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "키 보관함: 비어 있음", "size": 18}], "note": "두 쪽 모두 목표는 같아요. 5,000원 결제 **한 번**이에요. 왼쪽은 키 없이, 오른쪽은 멱등 키(Idempotency-Key)를 붙여 보내요. 두 쪽 다 첫 답이 돌아오는 길에 사라지게 해 볼게요.", "guess": {"ask": "왼쪽 첫 요청이 서버에 닿으면 결제 기록은 몇 건일까요?", "choices": ["0건", "1건"], "answer": ["1건"]}}, {"title": "왼쪽: 요청", "add": [{"id": "mL0", "type": "arrow", "x": 81, "y": 134, "x2": 319, "y2": 134, "label": "POST 5,000원", "size": 18, "tone": "red"}, {"id": "cL0", "type": "circle", "x": 164, "y": 430, "r": 32, "label": "5,000", "size": 18, "tone": "yellow", "fill": "solid"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "빠져나간 돈: 5,000원", "size": 18, "tone": "red"}], "note": "왼쪽 앱이 결제를 요청해요. 요청은 서버에 ==잘 닿았고==, 서버는 5,000원을 결제해요. 결제 기록에 동전 하나가 생겼어요."}, {"title": "왼쪽: 답이 사라짐", "add": [{"id": "mL0", "type": "arrow", "x": 81, "y": 134, "x2": 319, "y2": 134, "label": "POST 5,000원", "size": 18}, {"id": "mL1", "type": "arrow", "x": 319, "y": 186, "x2": 160, "y2": 186, "label": "200 ch_1", "size": 18, "tone": "red"}, {"id": "xL", "type": "text", "x": 137, "y": 186, "label": "✕", "size": 22, "tone": "red"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "앱이 아는 것: 몰라요 (시간 초과)", "size": 18, "tone": "red"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "빠져나간 돈: 5,000원", "size": 18}], "note": "그런데 서버의 답(**200 ch_1**)이 돌아오는 길에 사라져요. 앱은 정해 둔 시간만큼 기다리다 포기해요(시간 초과). 앱은 결제가 됐는지 **알 수 없어요**.", "guess": {"ask": "앱이 같은 요청을 다시 보내면 왼쪽 결제 기록은?", "choices": ["1건 그대로", "2건"], "answer": ["2건"]}}, {"title": "왼쪽: 다시 보냄", "add": [{"id": "mL1", "type": "arrow", "x": 319, "y": 186, "x2": 160, "y2": 186, "label": "200 ch_1", "size": 18}, {"id": "mL2", "type": "arrow", "x": 81, "y": 238, "x2": 319, "y2": 238, "label": "다시 POST 5,000원", "size": 18, "tone": "red"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "앱이 아는 것: 몰라요 (시간 초과)", "size": 18}, {"id": "cL1", "type": "circle", "x": 246, "y": 430, "r": 32, "label": "5,000", "size": 18, "tone": "yellow", "fill": "solid"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "빠져나간 돈: 10,000원 (두 번!)", "size": 18, "tone": "red"}], "note": "앱이 0.5초 기다렸다가 같은 요청을 다시 보내요. 서버에게 이건 그냥 **새 결제 요청**이에요. 결제 기록에 동전이 ==하나 더== 생겨요."}, {"title": "왼쪽: 답 도착", "add": [{"id": "mL2", "type": "arrow", "x": 81, "y": 238, "x2": 319, "y2": 238, "label": "다시 POST 5,000원", "size": 18}, {"id": "mL3", "type": "arrow", "x": 319, "y": 290, "x2": 81, "y2": 290, "label": "200 ch_2", "size": 18, "tone": "red"}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "앱이 아는 것: ch_2 하나뿐인 줄 알아요", "size": 18, "tone": "red"}, {"id": "ttL", "type": "text", "x": 20, "y": 484, "label": "빠져나간 돈: 10,000원 (두 번!)", "size": 18}], "note": "이번엔 답(**200 ch_2**)이 잘 와요. 앱은 결제가 하나라고 믿지만, 실제로는 ==두 번 결제==됐어요. 손님 카드에서 10,000원이 빠져나갔어요.", "guess": {"ask": "오른쪽 첫 요청에서 서버가 하는 일은?", "choices": ["결제만", "결제 + 키와 답 저장", "키만 저장"], "answer": ["결제 + 키와 답 저장"]}}, {"title": "오른쪽: 키 붙여 요청", "add": [{"id": "mL3", "type": "arrow", "x": 319, "y": 290, "x2": 81, "y2": 290, "label": "200 ch_2", "size": 18}, {"id": "kL", "type": "text", "x": 20, "y": 378, "label": "앱이 아는 것: ch_2 하나뿐인 줄 알아요", "size": 18}, {"id": "mR0", "type": "arrow", "x": 481, "y": 134, "x2": 719, "y2": 134, "label": "POST 5,000원 + 키", "size": 18, "tone": "red"}, {"id": "cR0", "type": "circle", "x": 564, "y": 430, "r": 32, "label": "5,000", "size": 18, "tone": "yellow", "fill": "solid"}, {"id": "ttR", "type": "text", "x": 420, "y": 484, "label": "빠져나간 돈: 5,000원", "size": 18, "tone": "red"}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "키 보관함: order-42 → 200 ch_1", "size": 18, "tone": "red"}], "note": "이제 오른쪽이에요. 앱이 결제마다 고유한 키(**order-42**)를 만들어 요청에 붙여요. 서버는 결제하고, 키와 함께 ==처음 보낸 답==을 키 보관함에 적어 둬요."}, {"title": "오른쪽: 답이 사라짐", "add": [{"id": "mR0", "type": "arrow", "x": 481, "y": 134, "x2": 719, "y2": 134, "label": "POST 5,000원 + 키", "size": 18}, {"id": "mR1", "type": "arrow", "x": 719, "y": 186, "x2": 560, "y2": 186, "label": "200 ch_1", "size": 18, "tone": "red"}, {"id": "xR", "type": "text", "x": 537, "y": 186, "label": "✕", "size": 22, "tone": "red"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "앱이 아는 것: 몰라요 (시간 초과)", "size": 18, "tone": "red"}, {"id": "ttR", "type": "text", "x": 420, "y": 484, "label": "빠져나간 돈: 5,000원", "size": 18}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "키 보관함: order-42 → 200 ch_1", "size": 18}], "note": "오른쪽도 첫 답(**200 ch_1**)이 사라져요. 앱은 역시 결제가 됐는지 몰라요. 하지만 이번엔 같은 키를 들고 있어요.", "guess": {"ask": "같은 키로 다시 보내면 오른쪽 결제 기록은?", "choices": ["1건 그대로", "2건"], "answer": ["1건 그대로"]}}, {"title": "오른쪽: 같은 키로 다시", "add": [{"id": "mR1", "type": "arrow", "x": 719, "y": 186, "x2": 560, "y2": 186, "label": "200 ch_1", "size": 18}, {"id": "mR2", "type": "arrow", "x": 481, "y": 238, "x2": 719, "y2": 238, "label": "다시 POST 5,000원 + 키", "size": 18, "tone": "red"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "앱이 아는 것: 몰라요 (시간 초과)", "size": 18}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "키 보관함: order-42 찾음 → 같은 답", "size": 18, "tone": "red"}], "note": "앱이 0.5초 뒤 **같은 키**로 다시 보내요. 서버가 키 보관함에서 order-42 키를 찾아요. 금액도 처음과 같으니 ==결제하지 않고== 적어 둔 답을 꺼내요."}, {"title": "오른쪽: 저장한 답", "add": [{"id": "mR2", "type": "arrow", "x": 481, "y": 238, "x2": 719, "y2": 238, "label": "다시 POST 5,000원 + 키", "size": 18}, {"id": "mR3", "type": "arrow", "x": 719, "y": 290, "x2": 481, "y2": 290, "label": "200 ch_1 (저장한 답)", "size": 18, "tone": "red"}, {"id": "kR", "type": "text", "x": 420, "y": 378, "label": "앱이 아는 것: ch_1 (실제와 같아요)", "size": 18, "tone": "red"}, {"id": "kyR", "type": "text", "x": 420, "y": 524, "label": "키 보관함: order-42 → 200 ch_1", "size": 18}], "note": "서버가 처음과 같은 답(**200 ch_1**)을 다시 보내요. 결제 기록은 그대로 하나예요. 몇 번을 다시 보내도 ==한 번 보낸 것과 같아요==. 이게 멱등성이에요."}]}
```
:::

왼쪽 절반은 키 없이, 오른쪽 절반은 멱등 키를 붙여 같은 일을 해요. 위에서 아래로 시간이 흘러요. 빨간 ✕는 돌아오다 사라진 답이고, 노란 동전 하나가 실제로 빠져나간 결제 한 건이에요.

그림의 서버를 코드로 만들어 볼게요. 첫 답을 일부러 잃어버리고, 앱이 한 번 다시 보내요.

```python
class PaymentServer:
    def __init__(self):
        self.charges = []   # 실제로 돈이 빠져나간 기록
        self.saved = {}     # 멱등 키 → (요청 내용, 처음 보낸 답)

    def post_charge(self, amount, key=None):
        if key in self.saved:
            first_amount, first_answer = self.saved[key]
            if amount != first_amount:
                return "422: 같은 키에 다른 내용이에요"
            return first_answer + " (저장해 둔 답을 다시 보냄)"
        self.charges.append(amount)                  # 돈이 빠져나가요
        answer = f"200 ch_{len(self.charges)}"
        if key is not None:
            self.saved[key] = (amount, answer)
        return answer

def pay(server, amount, key):
    """요청은 서버에 닿지만 첫 답은 돌아오는 길에 사라진다고 쳐요."""
    for attempt in (1, 2):
        answer = server.post_charge(amount, key)
        if attempt == 1:
            print("  1번째: 답이 안 와요 → 시간 초과, 다시 보내요")
            continue
        print("  2번째:", answer)

for key in (None, "order-42"):
    server = PaymentServer()
    print("멱등 키:", key)
    pay(server, 5000, key)
    print("  결제 기록:", server.charges, "→ 합계", sum(server.charges), "원")
print("같은 키로 금액만 바꾸면:", server.post_charge(9000, "order-42"))
```

실행 결과

```text
멱등 키: None
  1번째: 답이 안 와요 → 시간 초과, 다시 보내요
  2번째: 200 ch_2
  결제 기록: [5000, 5000] → 합계 10000 원
멱등 키: order-42
  1번째: 답이 안 와요 → 시간 초과, 다시 보내요
  2번째: 200 ch_1 (저장해 둔 답을 다시 보냄)
  결제 기록: [5000] → 합계 5000 원
같은 키로 금액만 바꾸면: 422: 같은 키에 다른 내용이에요
```

키가 없으면 결제 기록이 두 건(10,000원)이고, 키가 있으면 한 건(5,000원)이에요. 두 번째 답(`200 ch_1`)은 처음 결제의 답을 그대로 다시 보낸 거예요. 마지막 줄은 같은 키로 금액만 바꾼 실수예요. 서버가 첫 요청의 내용을 함께 적어 둬서 이런 실수를 잡아요. 초안은 이때 422 응답으로 답하라고 해요(SHOULD, §2.7).

### 언제 다시 보낼까: 백오프와 지터

서버가 바빠서 늦는 거라면, 곧바로 다시 보내는 건 짐을 더 얹는 일이에요. 그래서 기다리는 시간을 늘려 가요. AWS 아키텍처 블로그의 식은 이래요. 기다리는 시간을 `min(cap, base * 2 ** attempt)` 식으로 정하는 게 상한 있는 지수 백오프이고, 0부터 그 값 사이에서 무작위로 고르는 게 풀 지터(Full Jitter)예요.

```python
import random

BASE, CAP = 0.5, 8.0        # 첫 대기 0.5초, 아무리 길어도 8초
rng = random.Random(7)      # 씨앗을 고정해서 매번 같은 숫자가 나와요

print("시도  지수 백오프  풀 지터(0~백오프 사이 무작위)")
for attempt in range(6):
    backoff = min(CAP, BASE * 2 ** attempt)
    jitter = rng.uniform(0, backoff)
    print(f"{attempt:>3}   {backoff:>7.1f}초   {jitter:>7.2f}초")

# 클라이언트 4개가 같은 순간에 실패했어요. 첫 재시도는 언제 몰릴까요?
plain = [min(CAP, BASE * 2 ** 0) for _ in range(4)]
spread = [round(rng.uniform(0, min(CAP, BASE * 2 ** 0)), 2) for _ in range(4)]
print("지터 없음:", plain)
print("지터 있음:", spread)
```

실행 결과

```text
시도  지수 백오프  풀 지터(0~백오프 사이 무작위)
  0       0.5초      0.16초
  1       1.0초      0.15초
  2       2.0초      1.30초
  3       4.0초      0.29초
  4       8.0초      4.29초
  5       8.0초      2.93초
지터 없음: [0.5, 0.5, 0.5, 0.5]
지터 있음: [0.03, 0.25, 0.02, 0.22]
```

지터 없이는 네 클라이언트가 똑같이 0.5초 뒤에 다시 몰려와요. 지터를 넣으면 0~0.5초 사이로 흩어져요. 씨앗(seed)을 고정해서 이 숫자들은 매번 같게 나와요. 실제로는 씨앗을 고정하지 않아요.

### 반대 방향: 웹훅

이번엔 결제사가 내 서버를 불러요. 결제가 끝나면 결제사가 내 웹훅 주소로 POST 요청을 보내요. 그런데 이 요청도 네트워크를 지나니까, 같은 일이 생겨요. Stripe 문서에 따르면 내 서버가 2xx 응답으로 답하지 않으면 실제 운영 모드에서 최대 3일 동안 지수 백오프로 다시 보내고, 같은 이벤트가 두 번 올 수 있고, 생긴 순서대로 온다는 보장도 없어요.

그래서 웹훅을 받는 쪽은 네 가지를 해요. ① 서명을 확인하고 ② 서명 시각이 너무 오래되지 않았는지 보고 ③ 이미 처리한 이벤트 번호(id)면 건너뛰고 ④ 늦게 온 옛 소식이 상태를 뒤로 돌리지 못하게 해요. 서명은 Stripe가 설명하는 방식을 본떴어요. 서명 시각과 본문을 `시각.본문` 모양으로 이어 붙여 HMAC-SHA256 값을 계산해요. 비밀값은 가짜예요.

```python
import hashlib, hmac, json

SECRET = b"whsec_fake_secret_for_docs"   # 가짜 서명 비밀값(결제사와 나만 알아요)
NOW, TOLERANCE = 1_800_000_000, 300      # 지금 시각(초)과 허용 오차 5분

def sign(t, body):                       # 결제사가 보낼 때 하는 계산
    return hmac.new(SECRET, f"{t}.{body}".encode(), hashlib.sha256).hexdigest()

def verify(header, body):                # 내가 받을 때 하는 계산
    items = [part.split("=", 1) for part in header.split(",")]
    t = int(next(v for k, v in items if k == "t"))
    sigs = [v for k, v in items if k == "v1"]
    if not any(hmac.compare_digest(sign(t, body), s) for s in sigs):
        return "400 서명이 안 맞아요"
    if abs(NOW - t) > TOLERANCE:
        return "400 너무 오래된 서명이에요"
    return None

seen, status = set(), {}                 # 처리한 이벤트 id, 결제별 현재 상태
ORDER = ["created", "succeeded", "refunded"]

def webhook(header, body):
    problem = verify(header, body)
    if problem:
        return problem
    event = json.loads(body)
    if event["id"] in seen:
        return "200 이미 처리한 이벤트라 건너뛰어요"
    seen.add(event["id"])
    pay, new, old = event["payment"], event["status"], status.get(event["payment"])
    if old is not None and ORDER.index(new) <= ORDER.index(old):
        return f"200 늦게 온 옛 소식({new}), 상태는 {old} 그대로"
    status[pay] = new
    return f"200 {pay}: {old} → {new}"

def deliver(event, t=NOW):               # 결제사가 이벤트 하나를 보내는 모양
    body = json.dumps(event)
    return f"t={t},v1={sign(t, body)}", body

succeeded = deliver({"id": "evt_2", "payment": "pay_7", "status": "succeeded"})
created = deliver({"id": "evt_1", "payment": "pay_7", "status": "created"})
header, body = deliver({"id": "evt_3", "payment": "pay_8", "status": "succeeded"})
old = deliver({"id": "evt_4", "payment": "pay_8", "status": "succeeded"}, NOW - 600)
print("1)", webhook(*succeeded))                           # 성공 소식이 먼저 도착
print("2)", webhook(*created))                             # 생성 소식이 늦게 도착
print("3)", webhook(*succeeded))                           # 같은 이벤트를 또 받음
print("4)", webhook(header, body.replace("pay_8", "pay_9")))  # 본문을 바꿔치기
print("5)", webhook(*old))                                 # 10분 전에 서명된 요청
```

실행 결과

```text
1) 200 pay_7: None → succeeded
2) 200 늦게 온 옛 소식(created), 상태는 succeeded 그대로
3) 200 이미 처리한 이벤트라 건너뛰어요
4) 400 서명이 안 맞아요
5) 400 너무 오래된 서명이에요
```

1)과 2)는 순서가 뒤바뀌어 온 경우예요. 이 예시는 결제 상태가 한 방향(생성 → 성공 → 환불)으로만 간다고 정해 두고, 뒤로 가는 소식은 기록만 하고 상태는 그대로 둬요. 결제사 API로 지금 상태를 다시 읽어 오는 방법도 있어요(Stripe 문서). 3)은 같은 이벤트를 두 번 받았지만 한 번만 처리했어요. 웹훅 처리도 멱등해야 한다는 뜻이에요.

## 왜 이렇게 돼요?

1. **시간 초과는 "모름"이에요.** 서버가 일을 했는지 클라이언트는 알 수 없어요. 그래서 안전하게 다시 보낼 수 있는지가 중요해요.
2. **GET·PUT·DELETE 요청은 뜻 자체가 멱등해요.** "이 자료를 읽어 줘", "주소를 서울로 바꿔 줘", "이 글을 지워 줘"는 두 번 해도 결과가 같아요. 그래서 RFC 9110은 답을 읽기 전에 연결이 끊기면 이 요청들은 자동으로 다시 보내도 된다고 해요.
3. **POST 요청은 "새로 하나 처리해 줘"예요.** 두 번 보내면 두 번 처리돼요. RFC 9110은 멱등하지 않은 요청을 자동으로 재시도하지 말라고 해요(SHOULD NOT). 단, 실제로 멱등하다는 걸 알 수단이 있으면 예외예요.
4. **멱등 키가 바로 그 수단이에요.** 요청에 이름표를 달아 주면 서버가 "아까 그 요청"을 알아보고 처음 결과를 다시 돌려줘요. 그러면 POST 요청도 엘리베이터 버튼처럼 다시 눌러도 되는 요청이 돼요.
5. **다시 보낼 때는 천천히, 흩어서 보내요.** 재시도는 서버의 시간을 더 쓰는 "이기적인" 일이라서, 서버가 과부하일 때 모두가 바로 다시 보내면 회복이 늦어져요(Amazon Builders' Library). 지수 백오프가 간격을 벌리고, 지터가 몰림을 흩어요.

::: why
"모르면 다시 보낸다"를 안전하게 만드는 게 멱등성이에요. 보내는 쪽은 같은 키로 천천히 다시 보내고, 받는 쪽은 키나 이벤트 번호(id)로 이미 한 일을 알아봐요. 요청과 웹훅 모두 같은 원리예요.
:::

## 이럴 땐 조심해요

- **결제와 키 저장은 한 덩어리로 해요.** 결제는 했는데 키를 적기 전에 서버가 멈추면, 다음 재시도가 다시 결제해요. 결제 기록과 키를 한 트랜잭션에 함께 적어야 이 틈이 사라져요.
- **같은 키가 동시에 두 번 오면** 두 요청이 모두 "처음 보는 키"로 판단할 수 있어요. 키 칸에 유일 제약(unique)을 걸거나 락을 잡아요. 초안은 첫 요청이 아직 처리 중일 때 온 재시도에 409 Conflict 응답으로 답하라고 해요(SHOULD, §2.6~§2.7).
- **키는 무작위로, 개인정보 없이 만들어요.** 초안은 UUID 같은 무작위 값을 권하고(RECOMMENDED), Stripe는 V4 UUID를 제안하면서 이메일 같은 개인정보를 키로 쓰지 말라고 해요.
- **키에는 수명이 있어요.** Stripe(API v1)는 최소 24시간이 지난 키를 지우고, 그 뒤에 같은 키가 오면 새 요청으로 봐요. 며칠 뒤의 재시도는 키로 막히지 않아요.
- **처음 답이 오류여도 그대로 돌아와요.** Stripe(API v1)는 처리가 시작된 뒤 첫 답을 저장해서, 그 답이 500 오류여도 같은 키에는 같은 500 오류를 돌려줘요. 같은 키로 다시 보내도 결과가 바뀌지 않으니, 결제가 실제로 됐는지는 결제사 API로 따로 확인해요.
- **다시 보낼 오류를 골라요.** 4xx 같은 클라이언트 오류는 대체로 같은 요청으로 다시 해도 성공하지 않고, 서버 오류는 다음에 될 수도 있어요(Amazon Builders' Library). 위의 409 응답은 예외라서, 고칠 것 없이 조금 뒤 다시 보내면 돼요(초안 §2.7). 재시도 횟수에도 상한을 둬요.
- **웹훅은 먼저 2xx 응답으로 답해요.** 무거운 일(장부 반영 등)을 하다 시간 초과가 나면 결제사는 실패로 보고 다시 보내요. Stripe는 복잡한 일 전에 바로 2xx 응답으로 답하고, 처리는 비동기 큐로 넘기라고 해요.
- **웹훅 서명은 원래 본문 그대로 확인해요.** 프레임워크가 JSON을 다시 정렬하거나 공백을 바꾸면 서명이 안 맞아요. 비교는 `hmac.compare_digest` 함수처럼 시간이 일정한 비교를 써요. Stripe 라이브러리의 기본 허용 오차는 5분이고, 0초로 두면 시각 검사가 아예 꺼져요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**멱등 키 (보내는 쪽이 붙여요)**

- 방향: 내 서버 → 결제사
- 같은 요청을 알아보는 값: 내가 만든 키
- 두 번째 요청에 대한 답: 처음 답을 다시 보냄
:::
::: col
**웹훅 이벤트 id (받는 쪽이 기억해요)**

- 방향: 결제사 → 내 서버
- 같은 요청을 알아보는 값: 결제사가 준 이벤트 id
- 두 번째 요청에 대한 답: 처리 없이 2xx
:::
::::

트랜잭션과도 견줘 볼 만해요. 트랜잭션은 한 요청 안의 여러 변경을 "전부 아니면 전무"로 묶고, 멱등성은 같은 요청이 여러 번 와도 결과를 한 번으로 묶어요. 실제 결제 서버에는 둘 다 필요해요.

::: fold
**JavaScript를 안다면**

`fetch()` 함수에는 재시도 기능이 없어서 직접 만들어야 해요. 시간 초과는 `AbortSignal.timeout(ms)` 함수로 걸고, 다시 보낼 때 **같은 키**를 쓰는 게 핵심이에요. 아래는 첫 시도에 끊기는 가짜 `fetch` 함수로 돌려 본 코드예요.

```javascript
const charges = [];
const saved = new Map();   // 멱등 키 → 처음 보낸 답
let calls = 0;

// 가짜 fetch: 서버 일은 하지만, 첫 번째 답은 시간 초과로 잃어버려요
async function fakeFetch(url, { headers, body }) {
  const key = headers["Idempotency-Key"];
  let answer = saved.get(key);
  if (!answer) {
    charges.push(JSON.parse(body).amount);
    answer = `200 ch_${charges.length}`;
    saved.set(key, answer);
  }
  if (++calls === 1) throw new DOMException("timed out", "TimeoutError");
  return answer;
}

async function pay(amount) {
  const key = crypto.randomUUID();   // 시도마다가 아니라 결제마다 한 번 만들어요
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await fakeFetch("/charges", {
        headers: { "Idempotency-Key": key },
        body: JSON.stringify({ amount }),
        signal: AbortSignal.timeout(5000),   // 진짜 fetch라면 5초 뒤 요청을 끊어요
      });
    } catch (err) {
      if (err.name !== "TimeoutError") throw err;
      console.log(`시도 ${attempt + 1}: 시간 초과, 같은 키로 다시 보내요`);
      await new Promise((r) => setTimeout(r, Math.random() * Math.min(8000, 100 * 2 ** attempt)));
    }
  }
}

console.log(await pay(5000), "· 결제 기록:", charges);
```

실행 결과

```text
시도 1: 시간 초과, 같은 키로 다시 보내요
200 ch_1 · 결제 기록: [ 5000 ]
```
:::

## 스스로 확인해 봐요

::: check
결제 요청이 시간 초과로 끝났어요. "실패했으니 다시 보내면 된다"는 말은 왜 위험할까요? 내 말로 설명해 보세요.

시간 초과는 서버가 일을 했는지 모른다는 뜻이에요. 서버가 결제를 끝내고 답만 잃었을 수 있어요. 멱등 키 없이 POST 요청을 다시 보내면 서버는 새 결제로 보고 한 번 더 결제해요.
:::

::: check
PUT 요청으로 "내 주소를 서울로 바꿔 줘"를 세 번 보냈어요. POST 요청으로 "5,000원 결제해 줘"를 세 번 보냈어요. 각각 서버에는 어떤 결과가 남을까요?

PUT 요청은 세 번 보내도 주소가 서울인 상태 하나가 남아요(멱등). POST 요청은 키가 없으면 결제가 세 건 생겨요. 같은 멱등 키를 붙였다면 한 건만 생기고, 두 번째와 세 번째에는 첫 답이 그대로 돌아와요.
:::

::: check
안 보고 다시 만들어 보기: 멱등 키를 처리하는 서버 함수를 종이에 적어 보세요. 무엇을 저장하고, 언제 저장된 답을 돌려주나요?

키마다 (요청 내용, 첫 답)을 저장해요. 처음 보는 키면 일을 하고 둘 다 적어요. 본 적 있는 키에 내용까지 같으면 일을 하지 않고 적어 둔 답을 돌려주고, 내용이 다르면 오류(초안은 422 응답)로 답해요.
:::

::: check
웹훅으로 "결제 성공" 이벤트가 같은 번호(id)로 두 번 왔고, "결제 생성" 이벤트는 그보다 늦게 왔어요. 받는 서버는 어떻게 처리해야 할까요?

먼저 서명과 서명 시각을 확인해요. 이벤트 번호(id)를 적어 둬서 두 번째 "결제 성공"은 처리하지 않고 2xx 응답으로만 답해요. 늦게 온 "결제 생성"은 상태를 뒤로 돌리지 못하게 해요. 필요하면 결제사 API로 지금 상태를 다시 읽어요.
:::
