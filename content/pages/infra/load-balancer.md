---
{
  "title": "로드 밸런서와 상태 확인",
  "titleEn": "Load Balancer · Health Check",
  "summary": "주소 하나로 요청을 받아 살아 있는 서버에 나눠 줘요. 살아 있는지는 정해진 간격으로 물어서 알아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["load-balancer","health-check","availability","network"],
  "links": [
    {"to":"infra/scaling","kind":"then","reason":"나눠 줄 부품이 생기면 서버 수를 마음대로 늘리고 줄일 수 있어요. 새 서버는 상태 확인을 통과한 뒤에 손님을 받아요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"로드 밸런서도 요청을 대신 받아 뒤로 넘기는 리버스 프록시예요. API 게이트웨이는 같은 자리에서 인증과 요금제까지 봐요."},
    {"to":"cs/cookie-session-storage","kind":"related","reason":"로그인 정보를 서버 메모리에 두면 다음 요청이 다른 서버로 갔을 때 로그아웃된 것처럼 보여요. 세션을 어디에 둘지가 함께 풀려야 해요."},
    {"to":"cs/network-layers","kind":"builds_on","reason":"IP와 포트만 보고 나누는 4계층 방식과, 주소 경로와 헤더까지 읽고 나누는 7계층 방식의 차이는 네트워크 계층을 알면 바로 보여요."}
  ],
  "sources": [
    {"title":"What is an Application Load Balancer?","url":"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Health checks for Application Load Balancer target groups","url":"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"How Elastic Load Balancing works","url":"https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

서버를 세 대로 늘렸어요. 그런데 손님에게는 어느 주소를 알려 줘야 할까요? 서버 2가 멈추면 서버 2의 주소를 받은 손님은 어떻게 될까요?

손님은 서버가 몇 대인지, 어느 쪽이 살아 있는지 알 필요가 없어야 해요. 그래서 맨 앞에 **주소 하나로 요청을 받고, 살아 있는 서버를 골라 넘겨주는 부품**을 둬요. 그게 로드 밸런서예요.

## 이름부터 알고 가요

- **로드 밸런서(load balancer)**: 들어온 요청을 여러 서버에 나눠 주는 부품이에요.
- **대상(target)**: 요청을 넘겨받는 서버예요. 대상을 모은 것이 대상 그룹(target group)이에요.
- **라운드 로빈(round robin)**: 순서대로 돌아가며 하나씩 주는 방식이에요. AWS의 애플리케이션 로드 밸런서(ALB)는 이게 기본이에요.
- **상태 확인(health check)**: 정해진 간격으로 서버에 요청을 보내 답이 오는지 보는 일이에요.
- **4계층(L4)과 7계층(L7)**: L4는 IP와 포트만 보고 나눠요. L7은 HTTP 내용을 읽어서 `/api`는 이쪽, `/images`는 저쪽으로 나눌 수 있어요.

비유하면 은행의 번호표 기계예요. 창구가 몇 개인지 몰라도 번호표만 뽑으면 되고, 직원이 자리를 비운 창구로는 부르지 않아요.

## 한 칸씩 따라가 봐요

서버 세 대에 요청을 순서대로 나눠요. 숫자는 그 서버가 받은 요청 번호예요. 중간에 서버 2가 멈춰요.

::: sketch
```json
{"kind": "frames", "caption": "서버 2가 멈추면: 잠깐 실패하고, 빠지고, 되살아나면 천천히 돌아와요", "width": 480, "height": 330, "frames": [{"title": "차례로 나누기", "note": "요청 1, 2, 3이 서버 1, 2, 3에 **차례로** 갔어요.", "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "로드 밸런서", "size": 17}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 60, "y": 212, "label": "서버 1", "size": 17}, {"id": "n1", "type": "text", "x": 79, "y": 246, "label": "1", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92}, {"id": "t2", "type": "text", "x": 216, "y": 212, "label": "서버 2", "size": 17}, {"id": "n2", "type": "text", "x": 235, "y": 246, "label": "2", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 240, "y": 118, "x2": 240, "y2": 186, "tone": "blue"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 372, "y": 212, "label": "서버 3", "size": 17}, {"id": "n3", "type": "text", "x": 391, "y": 246, "label": "3", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}], "guess": {"ask": "서버 2가 멈춘 직후, 5번 요청은 어디로 갈까요?", "choices": ["서버 2로 가서 실패", "서버 3으로"], "answer": ["서버 2로 가서 실패"]}}, {"title": "아직 몰라요", "note": "4번은 서버 1, 5번은 멈춘 서버 2, 6번은 서버 3으로 갔어요. **5번 손님은 오류를 봤어요**.", "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "로드 밸런서", "size": 17}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 60, "y": 212, "label": "서버 1", "size": 17}, {"id": "n1", "type": "text", "x": 70, "y": 246, "label": "1, 4", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92, "tone": "red", "fill": "hachure"}, {"id": "t2", "type": "text", "x": 216, "y": 212, "label": "서버 2", "size": 17, "tone": "red"}, {"id": "n2", "type": "text", "x": 235, "y": 246, "label": "2", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 240, "y": 118, "x2": 240, "y2": 186, "tone": "red"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 372, "y": 212, "label": "서버 3", "size": 17}, {"id": "n3", "type": "text", "x": 382, "y": 246, "label": "3, 6", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}, {"id": "c", "type": "text", "x": 181, "y": 308, "label": "실패한 요청: 5번", "size": 16, "tone": "red"}]}, {"title": "두 번 실패 → 빼기", "note": "상태 확인이 두 번 잇달아 실패해서 서버 2를 **뺐어요**. 7번부터는 서버 1과 3만 번갈아 받아요.", "remove": ["a2"], "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "로드 밸런서", "size": 17, "tone": "red"}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 60, "y": 212, "label": "서버 1", "size": 17}, {"id": "n1", "type": "text", "x": 51, "y": 246, "label": "1, 4, 7, 9", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92, "tone": "red", "fill": "hachure"}, {"id": "t2", "type": "text", "x": 216, "y": 212, "label": "서버 2", "size": 17, "tone": "red"}, {"id": "n2", "type": "text", "x": 235, "y": 246, "label": "2", "size": 17, "tone": "blue"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 372, "y": 212, "label": "서버 3", "size": 17}, {"id": "n3", "type": "text", "x": 358, "y": 246, "label": "3, 6, 8, 10", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}, {"id": "c", "type": "text", "x": 164, "y": 308, "label": "상태 확인: 실패, 실패", "size": 16, "tone": "red"}], "guess": {"ask": "서버 2가 되살아났어요. 확인에 한 번 성공하면 바로 돌아올까요?", "choices": ["바로 돌아온다", "여러 번 성공해야"], "answer": ["여러 번 성공해야"]}}, {"title": "다섯 번 성공 → 넣기", "note": "잇달아 **다섯 번** 성공해서 다시 넣었어요. 11, 12, 13번이 다시 세 서버에 차례로 가요.", "add": [{"id": "u", "type": "box", "x": 180, "y": 10, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "in", "type": "arrow", "x": 240, "y": 46, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 42, "label": "로드 밸런서", "size": 17}, {"id": "s1", "type": "box", "x": 14, "y": 190, "w": 140, "h": 92}, {"id": "t1", "type": "text", "x": 60, "y": 212, "label": "서버 1", "size": 17}, {"id": "n1", "type": "text", "x": 37, "y": 246, "label": "1, 4, 7, 9, 11", "size": 17, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 170, "y": 118, "x2": 84, "y2": 186, "tone": "blue"}, {"id": "s2", "type": "box", "x": 170, "y": 190, "w": 140, "h": 92, "tone": "red"}, {"id": "t2", "type": "text", "x": 216, "y": 212, "label": "서버 2", "size": 17, "tone": "red"}, {"id": "n2", "type": "text", "x": 221, "y": 246, "label": "2, 12", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 240, "y": 118, "x2": 240, "y2": 186, "tone": "blue"}, {"id": "s3", "type": "box", "x": 326, "y": 190, "w": 140, "h": 92}, {"id": "t3", "type": "text", "x": 372, "y": 212, "label": "서버 3", "size": 17}, {"id": "n3", "type": "text", "x": 344, "y": 246, "label": "3, 6, 8, 10, 13", "size": 17, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 310, "y": 118, "x2": 396, "y2": 186, "tone": "blue"}, {"id": "c", "type": "text", "x": 170, "y": 308, "label": "상태 확인: 성공 5번", "size": 16, "tone": "blue"}]}]}
```
:::

멈춘 뒤에도 로드 밸런서가 아직 모르는 동안은 요청이 그리로 가요. 그래서 **얼마나 자주 묻고, 몇 번 실패하면 빼는지**가 손님이 실패를 보는 시간을 정해요. ALB의 기본값은 이래요.

| 설정 | 기본값 | 뜻 |
| --- | --- | --- |
| 간격 | 30초 | 30초마다 한 번 물어요 |
| 빼는 기준 | 2번 | 잇달아 두 번 실패하면 빼요 |
| 넣는 기준 | 5번 | 잇달아 다섯 번 성공하면 다시 넣어요 |

빼는 건 빠르게, 다시 넣는 건 천천히예요. 되살아나다 다시 멈추는 서버에 손님을 바로 보내지 않으려고요.

## 이럴 땐 조심해요

- **상태 확인이 너무 얕아요.** 첫 화면만 물으면 DB가 끊겨도 "괜찮아요"라고 답할 수 있어요. 반대로 DB까지 깊이 물으면, DB가 잠깐 느릴 때 모든 서버가 한꺼번에 빠져요. 서버 자신이 일할 수 있는지만 묻는 게 무난해요.
- **모두 실패하면 모두에게 보내요.** ALB는 등록된 서버가 전부 비정상이면 상태를 무시하고 전부에 요청을 보내요. 확인이 잘못됐을 가능성에 거는 거예요.
- **기억을 서버에 두면 섞여요.** 장바구니를 서버 1의 메모리에 두면 다음 요청이 서버 3으로 갔을 때 비어 보여요. DB나 공유 캐시에 두면 돼요.
- **로드 밸런서의 주소는 바뀔 수 있어요.** 클라우드의 로드 밸런서는 몰리는 만큼 스스로 커지면서 IP가 바뀌어요. 그래서 IP를 적지 말고 받은 이름을 [CNAME이나 별칭](/wiki/infra/dns-records)으로 가리켜요.
- **로드 밸런서도 하나면 약점이에요.** 클라우드의 것은 AZ마다 하나씩 노드를 두게 할 수 있어요. AZ를 두 개 이상 켜 두세요.

## 스스로 확인해 봐요

::: check
간격 30초, 빼는 기준 2번이면 서버가 멈춘 뒤 요청이 그리로 가는 시간은 대략 얼마일까요?

바로 다음 확인부터 두 번 실패해야 하니 대략 30초에서 1분이에요. 줄이려면 간격을 짧게 해요. 대신 잠깐 느려진 서버도 빠질 수 있어요.
:::

::: check
로드 밸런서를 붙였더니 가끔 로그인이 풀린다고 해요. 무엇부터 의심할까요?

로그인 정보를 서버 메모리에 두고 있는지 봐요. 요청이 다른 서버로 가면 그 서버는 모르는 손님이에요. 세션을 DB나 공유 캐시로 옮기면 풀려요.
:::
