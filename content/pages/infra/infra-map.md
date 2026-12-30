---
{
  "title": "서버 한 대에서 시작하는 인프라 지도",
  "titleEn": "Infrastructure, One Part at a Time",
  "summary": "인프라 부품은 하나하나가 앞 모습의 고장 하나를 막으려고 붙어요. 서버 한 대에서 시작해 순서대로 봐요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["infrastructure","cloud","spof","architecture"],
  "links": [
    {"to":"cs/url-to-page","kind":"builds_on","reason":"주소창에 친 이름이 서버까지 가는 길(DNS, TCP, TLS, HTTP)을 알면, 여기서 붙는 부품이 그 길의 어느 자리에 끼어드는지 보여요."},
    {"to":"infra/region-az","kind":"then","reason":"서버를 둘로 늘려도 같은 건물에 있으면 함께 꺼져요. 그래서 떨어진 자리인 AZ가 다음 부품이에요."},
    {"to":"infra/domain-to-site","kind":"then","reason":"숫자 주소 대신 이름을 쓰려면 도메인을 사고, 네임서버를 정하고, 레코드를 적는 세 단계를 거쳐야 해요."},
    {"to":"cs/gateway-proxy-bff-sdk","kind":"related","reason":"로드 밸런서와 CDN은 둘 다 요청을 받아 뒤로 넘기는 리버스 프록시예요. 무엇을 보고 넘기는지가 달라요."}
  ],
  "sources": [
    {"title":"AWS Fault Isolation Boundaries: Availability Zones","url":"https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"What is an Application Load Balancer?","url":"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"How Cloudflare works","url":"https://developers.cloudflare.com/fundamentals/concepts/how-cloudflare-works/","publisher":"Cloudflare","kind":"official","accessed":"2026-12-31"},
    {"title":"RFC 5737 IPv4 Address Blocks Reserved for Documentation","url":"https://www.rfc-editor.org/rfc/rfc5737","publisher":"IETF","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

내 컴퓨터에서 잘 돌던 사이트를 세상에 내놓으려고 클라우드 화면을 열었어요. 리전, AZ, VPC, 로드 밸런서, 네임서버, CDN이 한꺼번에 쏟아져요. 이걸 다 알아야 할까요?

이름부터 외우면 늘 헷갈려요. 이 부품들은 처음부터 한 세트였던 게 아니라, **앞 모습에서 난 고장 하나를 막으려고 하나씩 붙은 것**이거든요. 그래서 여기서는 서버 한 대에서 시작해, 무엇이 망가질 때 무엇이 붙는지를 순서대로 봐요. 순서를 알면 "우리는 아직 이 부품이 필요 없어요"라는 말도 할 수 있어요.

## 이름부터 알고 가요

- **인프라(infrastructure)**: 내 코드가 돌고 손님이 거기까지 닿는 데 필요한 바탕이에요. 컴퓨터, 네트워크, 이름, 저장 공간이 들어가요.
- **클라우드(cloud)**: 컴퓨터를 사는 대신 남의 데이터센터에서 빌려 쓰고, 쓴 만큼 내는 방식이에요.
- **인스턴스(instance)**: 클라우드에서 빌린 서버 한 대예요.
- **단일 장애점(Single Point of Failure, SPOF)**: 그것 하나가 멈추면 전체가 멈추는 부품이에요. 이 문서의 진짜 주인공이에요.
- **원본 서버(origin)**: 앞에 선 캐시나 프록시 뒤에서 진짜 답을 만드는 서버예요.

비유하면 작은 식당이 커지는 과정이에요. 혼자 주문받고 요리하다가, 요리사를 따로 두고, 둘로 늘리고, 자리를 안내할 사람을 두고, 옆 동네에 같은 주방을 하나 더 내요. 안내하는 사람부터 뽑는 식당은 없어요.

## 처음엔 이렇게 생겼어요

가상의 빵집 사이트 `example.com`이 있어요. 서버 한 대(192.0.2.10)에 웹 프로그램과 데이터베이스(DB)가 같이 살아요. 손님은 아직 숫자 주소로 들어와요. 이 주소는 문서 예시용으로 떼어 둔 주소예요(RFC 5737).

이대로도 사이트는 떠요. 대신 약점이 네 가지예요. 숫자 주소를 외워야 하고, 웹과 DB가 서로 자리를 빼앗고, 서버가 멈추면 전부 멈추고, 먼 손님에게는 느려요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "부품은 앞 모습의 고장 하나를 막으려고 하나씩 붙어요", "width": 480, "height": 470, "frames": [{"title": "서버 한 대", "note": "손님이 숫자 주소로 들어와요. 웹과 DB가 **한 컴퓨터**에 같이 살아요. 이대로도 사이트는 떠요.", "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "손님", "size": 17}, {"id": "toweb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 262}, {"id": "web", "type": "box", "x": 160, "y": 266, "w": 160, "h": 100}, {"id": "webt", "type": "text", "x": 201, "y": 298, "label": "서버 한 대", "size": 17}, {"id": "webu", "type": "text", "x": 211, "y": 332, "label": "웹 + DB", "size": 17, "tone": "blue"}, {"id": "ip", "type": "text", "x": 252, "y": 160, "label": "192.0.2.10", "tone": "blue", "size": 16}], "guess": {"ask": "숫자를 외우지 않고 example.com으로 들어오게 하려면?", "choices": ["DNS", "로드 밸런서", "CDN"], "answer": ["DNS"]}}, {"title": "이름 붙이기", "note": "**DNS**가 이름을 숫자 주소로 바꿔 줘요. 서버를 옮겨도 손님은 같은 이름을 써요.", "remove": ["ip"], "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "손님", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17, "tone": "red"}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34, "tone": "red"}, {"id": "toweb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 262}, {"id": "web", "type": "box", "x": 160, "y": 266, "w": 160, "h": 100}, {"id": "webt", "type": "text", "x": 201, "y": 298, "label": "서버 한 대", "size": 17}, {"id": "webu", "type": "text", "x": 211, "y": 332, "label": "웹 + DB", "size": 17, "tone": "blue"}]}, {"title": "DB를 따로", "note": "웹과 DB를 나눴어요. 서로 메모리를 다투지 않고, 이제 웹 서버만 따로 ==늘릴 수 있어요==.", "remove": ["webt", "webu"], "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "손님", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "toweb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 262}, {"id": "web", "type": "box", "x": 175, "y": 266, "w": 130, "h": 46, "label": "웹 서버", "size": 17}, {"id": "db", "type": "box", "x": 175, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17, "tone": "red"}, {"id": "w1", "type": "arrow", "x": 240, "y": 312, "x2": 240, "y2": 386, "tone": "red"}], "guess": {"ask": "웹 서버를 둘로 늘려요. 요청을 나눠 줄 부품은?", "choices": ["DNS", "로드 밸런서", "DB"], "answer": ["로드 밸런서"]}}, {"title": "웹 서버 둘", "note": "**로드 밸런서**가 살아 있는 서버에만 요청을 줘요. 하나가 멈춰도 사이트는 살아 있어요.", "remove": ["toweb"], "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "손님", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "tolb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 166}, {"id": "lb", "type": "box", "x": 130, "y": 168, "w": 220, "h": 42, "label": "로드 밸런서", "size": 17, "tone": "red"}, {"id": "l1", "type": "arrow", "x": 210, "y": 210, "x2": 130, "y2": 262}, {"id": "l2", "type": "arrow", "x": 270, "y": 210, "x2": 350, "y2": 262}, {"id": "web", "type": "box", "x": 60, "y": 266, "w": 130, "h": 46, "label": "웹 서버 1", "size": 17}, {"id": "web2", "type": "box", "x": 290, "y": 266, "w": 130, "h": 46, "label": "웹 서버 2", "size": 17, "tone": "red"}, {"id": "db", "type": "box", "x": 175, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17}, {"id": "w1", "type": "arrow", "x": 125, "y": 312, "x2": 210, "y2": 386}, {"id": "w2", "type": "arrow", "x": 355, "y": 312, "x2": 270, "y2": 386}], "guess": {"ask": "그런데 두 서버가 있는 건물이 정전됐어요. 사이트는?", "choices": ["계속 살아 있다", "전부 멈춘다"], "answer": ["전부 멈춘다"]}}, {"title": "AZ 둘로 나누기", "note": "떨어진 두 곳(**AZ**)에 나눠 놓고, DB도 예비를 둬요. 한 곳이 꺼져도 다른 곳이 이어받아요.", "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "손님", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "tolb", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 166}, {"id": "lb", "type": "box", "x": 130, "y": 168, "w": 220, "h": 42, "label": "로드 밸런서", "size": 17}, {"id": "l1", "type": "arrow", "x": 210, "y": 210, "x2": 130, "y2": 262}, {"id": "l2", "type": "arrow", "x": 270, "y": 210, "x2": 350, "y2": 262}, {"id": "za", "type": "box", "x": 14, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zb", "type": "box", "x": 248, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zat", "type": "text", "x": 24, "y": 250, "label": "AZ 1", "tone": "red", "size": 15}, {"id": "zbt", "type": "text", "x": 424, "y": 250, "label": "AZ 2", "tone": "red", "size": 15}, {"id": "web", "type": "box", "x": 60, "y": 266, "w": 130, "h": 46, "label": "웹 서버 1", "size": 17}, {"id": "web2", "type": "box", "x": 290, "y": 266, "w": 130, "h": 46, "label": "웹 서버 2", "size": 17}, {"id": "db", "type": "box", "x": 60, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17}, {"id": "db2", "type": "box", "x": 290, "y": 390, "w": 130, "h": 46, "label": "DB 예비", "size": 17, "tone": "red"}, {"id": "w1", "type": "arrow", "x": 125, "y": 312, "x2": 125, "y2": 386}, {"id": "w2", "type": "arrow", "x": 310, "y": 312, "x2": 180, "y2": 388}, {"id": "copy", "type": "arrow", "x": 192, "y": 420, "x2": 286, "y2": 420, "tone": "red", "label": "복제", "size": 15}], "guess": {"ask": "이제 먼 나라 손님이 느리다고 해요. 앞에 무엇을 둘까요?", "choices": ["DB", "CDN", "DNS"], "answer": ["CDN"]}}, {"title": "앞단 붙이기", "note": "**CDN·프록시**가 손님 가까이에서 받아요. 그림 같은 파일은 여기서 바로 주고, 나쁜 요청도 여기서 걸러요.", "add": [{"id": "user", "type": "box", "x": 180, "y": 14, "w": 120, "h": 40, "label": "손님", "size": 17}, {"id": "dns", "type": "box", "x": 350, "y": 14, "w": 116, "h": 40, "label": "DNS", "size": 17}, {"id": "askdns", "type": "arrow", "x": 300, "y": 34, "x2": 346, "y2": 34}, {"id": "tocdn", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 90, "tone": "red"}, {"id": "cdn", "type": "box", "x": 130, "y": 92, "w": 220, "h": 42, "label": "CDN · 프록시", "size": 17, "tone": "red"}, {"id": "tolb", "type": "arrow", "x": 240, "y": 134, "x2": 240, "y2": 166}, {"id": "lb", "type": "box", "x": 130, "y": 168, "w": 220, "h": 42, "label": "로드 밸런서", "size": 17}, {"id": "l1", "type": "arrow", "x": 210, "y": 210, "x2": 130, "y2": 262}, {"id": "l2", "type": "arrow", "x": 270, "y": 210, "x2": 350, "y2": 262}, {"id": "za", "type": "box", "x": 14, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zb", "type": "box", "x": 248, "y": 232, "w": 218, "h": 226, "tone": "gray"}, {"id": "zat", "type": "text", "x": 24, "y": 250, "label": "AZ 1", "tone": "gray", "size": 15}, {"id": "zbt", "type": "text", "x": 424, "y": 250, "label": "AZ 2", "tone": "gray", "size": 15}, {"id": "web", "type": "box", "x": 60, "y": 266, "w": 130, "h": 46, "label": "웹 서버 1", "size": 17}, {"id": "web2", "type": "box", "x": 290, "y": 266, "w": 130, "h": 46, "label": "웹 서버 2", "size": 17}, {"id": "db", "type": "box", "x": 60, "y": 390, "w": 130, "h": 46, "label": "DB", "size": 17}, {"id": "db2", "type": "box", "x": 290, "y": 390, "w": 130, "h": 46, "label": "DB 예비", "size": 17}, {"id": "w1", "type": "arrow", "x": 125, "y": 312, "x2": 125, "y2": 386}, {"id": "w2", "type": "arrow", "x": 310, "y": 312, "x2": 180, "y2": 388}, {"id": "copy", "type": "arrow", "x": 192, "y": 420, "x2": 286, "y2": 420, "tone": "blue", "label": "복제", "size": 15}]}]}
```
:::

위에서 아래로 요청이 내려가요. 빨간색이 그 단계에서 새로 붙은 부품이에요. 붙은 부품과 그 부품이 막는 고장을 나란히 적으면 이래요.

| 붙은 부품 | 막아 주는 일 | 자세히 |
| --- | --- | --- |
| DNS | 숫자 주소를 외우고, 서버를 옮길 때마다 새로 알려 줘야 하는 일 | [도메인을 사서 사이트에 잇기까지](/wiki/infra/domain-to-site) |
| 따로 둔 DB | 웹과 DB가 한 컴퓨터에서 메모리와 CPU를 다투는 일 | [VPC와 서브넷](/wiki/infra/vpc-subnet) |
| 웹 서버 둘 + 로드 밸런서 | 웹 서버 한 대가 멈추면 끝나는 일 | [로드 밸런서와 상태 확인](/wiki/infra/load-balancer) |
| 두 번째 AZ | 데이터센터 한 곳의 정전으로 전부 꺼지는 일 | [AZ를 두 개로 하는 이유](/wiki/infra/multi-az) |
| CDN·프록시 | 먼 손님에게 느리고, 몰려드는 요청을 원본이 다 맞는 일 | [Cloudflare는 무엇을 해 주나요](/wiki/infra/cloudflare) |

## 왜 이렇게 돼요?

1. **부품은 언젠가 멈춰요.** 디스크가 고장 나고, 전기가 나가고, 새 버전에 버그가 있어요.
2. **하나뿐인 부품이 멈추면 전체가 멈춰요.** 그게 단일 장애점이에요. 그래서 하나뿐인 것부터 둘로 늘려요.
3. **둘이 되면 나눠 줄 부품이 필요해요.** 손님은 어느 서버가 살아 있는지 몰라요. 그 일을 로드 밸런서가 맡아요.
4. **둘이 되면 기억을 한곳에 모아야 해요.** 장바구니를 서버 1에만 적어 두면, 다음 요청이 서버 2로 갔을 때 사라져요. 그래서 DB를 먼저 따로 뺐어요.
5. **부품마다 값이 있어요.** 돈도 들고, 설정할 것과 고장 날 곳도 늘어요. 그래서 막고 싶은 고장이 정해졌을 때만 붙여요.

## 이럴 땐 조심해요

- **처음부터 전부 붙이지 마요.** 하루에 백 명이 오는 사이트라면 서버 한 대와 매일 하는 백업이 더 나은 선택일 수 있어요. 멈춰도 되는 시간이 얼마인지부터 정해요.
- **둘로 늘렸는데 같은 자리에 있어요.** 서버가 두 대여도 같은 AZ에 있으면 그 AZ가 꺼질 때 함께 꺼져요.
- **늘린 뒤에도 하나로 남은 걸 찾아요.** 웹 서버는 둘인데 DB는 하나, 도메인 만료 알림을 받는 사람도 하나, 결제 카드도 하나일 수 있어요.
- **복제는 백업이 아니에요.** 실수로 지운 데이터는 복제본에서도 지워져요. 되돌릴 사본은 따로 둬요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**부품을 직접 조립하기 (AWS, Google Cloud, Azure)**

- AZ, 서브넷, 로드 밸런서를 하나하나 골라요
- 원하는 모양을 만들 수 있어요
- 설정과 관리도 내 몫이에요
:::
::: col
**조립된 걸 빌리기 (Vercel 같은 배포 서비스)**

- 코드를 올리면 서버, 나눠 주기, CDN을 그 회사가 맡아요
- 고를 수 있는 것이 적어요
- 도메인과 DNS 레코드는 여전히 내가 챙겨요
:::
::::

## 스스로 확인해 봐요

::: check
웹 서버를 두 대로 늘렸더니 로드 밸런서도 필요해졌어요. 왜일까요?

손님은 어느 서버가 살아 있고 덜 바쁜지 알 수 없어요. 주소 하나로 요청을 받아 살아 있는 서버에 나눠 줄 부품이 있어야 해요.
:::

::: check
마지막 그림에서 아직 하나로 남은 부품은 무엇일까요? 하나라도 찾아보세요.

예를 들면 DNS를 맡긴 회사, CDN 회사, 리전이 하나씩이에요. DB도 쓰기를 받는 쪽은 한 번에 하나예요. 어디까지 둘로 늘릴지는 멈춰도 되는 시간과 비용으로 정해요.
:::

::: check
안 보고 그려 보세요. 손님, DNS, CDN, 로드 밸런서, 웹 서버 둘, DB 둘을 위에서 아래로 놓고, 부품마다 "이게 없으면 무엇이 안 되나"를 한 줄씩 적어 봐요.

위의 표와 맞춰 보면 돼요. 이유를 못 적은 부품이 다음에 읽을 문서예요.
:::
