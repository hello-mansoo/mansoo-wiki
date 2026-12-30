---
{
  "title": "AZ를 두 개로 하는 이유",
  "titleEn": "Multi-AZ · Failover",
  "summary": "한 AZ가 꺼져도 다른 AZ가 이어받게 해요. 웹은 나눠 놓고, DB는 예비를 두고, 남은 쪽이 버틸 만큼 준비해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cloud","availability-zone","failover","high-availability"],
  "links": [
    {"to":"infra/load-balancer","kind":"builds_on","reason":"꺼진 AZ의 서버로 요청을 보내지 않는 일을 로드 밸런서의 상태 확인이 맡아요. 몇 번 실패해야 빼는지가 멈춘 시간을 정해요."},
    {"to":"infra/dns-ttl","kind":"related","reason":"DB가 예비로 넘어갈 때는 같은 이름의 DNS 레코드가 새 주소로 바뀌어요. 프로그램이 옛 주소를 오래 외우면 넘어가도 계속 실패해요."},
    {"to":"infra/availability-nines","kind":"then","reason":"AZ를 둘로 하는 값이 아깝지 않은지는, 한 해에 몇 분까지 멈춰도 되는지를 숫자로 정해야 판단할 수 있어요."},
    {"to":"data-db/transactions-acid","kind":"related","reason":"저장이 끝났다고 답하기 전에 예비에도 적어 두는 동기 복제가 있어야, 넘어간 뒤에도 끝난 거래가 남아 있어요."}
  ],
  "sources": [
    {"title":"Multi-AZ DB instance deployments for Amazon RDS","url":"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Failing over a Multi-AZ DB instance for Amazon RDS","url":"https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Health checks for Application Load Balancer target groups","url":"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Amazon EC2 Service Level Agreement","url":"https://aws.amazon.com/compute/sla/","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Amazon EC2 On-Demand Pricing: Data Transfer","url":"https://aws.amazon.com/ec2/pricing/on-demand/","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

"서버를 AZ 두 개에 나눠 놨어요"라는 말을 자주 들어요. 정확히 무엇이 두 개이고, 하나가 꺼지면 어떤 순서로 이어질까요? 그냥 서버 두 대와는 무엇이 다를까요?

서버 두 대가 같은 AZ에 있으면, 서버 하나가 고장 날 때는 버텨요. 하지만 그 AZ의 전기가 나가면 둘 다 꺼져요. **AZ를 두 개로 한다는 건, 데이터센터 묶음 하나가 통째로 사라져도 남은 쪽이 일을 이어받게 만든다는 뜻**이에요. 이걸 멀티 AZ(Multi-AZ)라고 해요.

## 이름부터 알고 가요

- **멀티 AZ(Multi-AZ)**: 같은 역할을 둘 이상의 AZ에 나눠 두는 배치예요.
- **장애 조치(failover)**: 일하던 쪽이 멈췄을 때 다른 쪽이 그 일을 넘겨받는 과정이에요.
- **액티브-액티브(active-active)**: 양쪽이 늘 함께 일해요. 웹 서버를 보통 이렇게 둬요.
- **액티브-스탠바이(active-standby)**: 한쪽만 일하고 다른 쪽은 따라 적으며 기다려요. DB를 보통 이렇게 둬요. 일하는 쪽이 주(primary), 기다리는 쪽이 예비(standby)예요.
- **동기 복제(synchronous replication)**: 예비에도 적힌 걸 확인한 뒤에야 "저장했어요"라고 답하는 방식이에요.

비유하면 웹 서버는 두 지점에서 함께 장사하는 **분점**이고, DB는 장부를 쓰는 사람 옆에서 똑같이 받아 적는 **부기장**이에요. 장부가 두 권인데 둘 다 마음대로 고치면 서로 달라지니, 고치는 사람은 한 명만 둬요.

## 처음엔 이렇게 생겼어요

가상의 빵집 `example.com`이 AZ 두 개를 써요.

- 웹 서버: AZ 1에 한 대, AZ 2에 한 대. 둘 다 손님을 받아요.
- DB: AZ 1에 주, AZ 2에 예비. 프로그램은 `db.example.com`이라는 이름으로 접속해요. 이 이름은 지금 AZ 1의 주를 가리켜요.
- 로드 밸런서: 30초마다 서버에 "괜찮아요?"라고 묻고, 두 번 잇달아 답이 없으면 빼요. AWS 로드 밸런서의 기본값이에요.

이제 AZ 1의 전기를 끊어 볼게요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "AZ 1이 꺼지면: 요청을 빼고, 예비 DB가 올라서고, 이름이 새 주소를 가리켜요", "width": 480, "height": 440, "frames": [{"title": "평소", "note": "웹 서버는 둘 다 손님을 받아요. 쓰기는 AZ 1의 **주 DB**가 받고, AZ 2의 예비가 바로 따라 적어요.", "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "gray", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "웹 서버 1", "size": 17}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "웹 서버 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "DB 주", "size": 17}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB 예비", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 1", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 200, "y": 116, "x2": 140, "y2": 186, "tone": "blue"}, {"id": "q1", "type": "arrow", "x": 121, "y": 234, "x2": 121, "y2": 326, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 330, "y": 234, "x2": 180, "y2": 326, "tone": "blue"}, {"id": "cp", "type": "arrow", "x": 194, "y": 362, "x2": 284, "y2": 362, "tone": "gray", "label": "따라 적기", "size": 15}], "guess": {"ask": "AZ 1의 전기가 나갔어요. 로드 밸런서는 바로 알까요?", "choices": ["바로 안다", "상태 확인이 실패해야"], "answer": ["상태 확인이 실패해야"]}}, {"title": "AZ 1 정전", "note": "아직 아무도 몰라요. 요청의 절반은 꺼진 서버로 가서 실패해요. 30초마다 묻고 두 번 실패해야 빼니까 ==길게는 1분쯤== 걸려요.", "remove": ["q1", "cp"], "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "웹 서버 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "웹 서버 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "DB 주", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB 예비", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 1", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "a1", "type": "arrow", "x": 200, "y": 116, "x2": 140, "y2": 186, "tone": "red"}, {"id": "q2", "type": "arrow", "x": 330, "y": 234, "x2": 180, "y2": 326, "tone": "red"}]}, {"title": "웹은 한쪽으로", "note": "로드 밸런서가 웹 서버 1을 **뺐어요**. 이제 손님은 모두 AZ 2로 가요. 그런데 DB 이름은 아직 꺼진 쪽을 가리켜요.", "remove": ["a1"], "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17, "tone": "red"}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "웹 서버 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "웹 서버 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "DB 주", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB 예비", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 1", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 330, "y": 234, "x2": 180, "y2": 326, "tone": "red"}], "guess": {"ask": "이제 DB는 어떻게 될까요?", "choices": ["예비가 주로 올라선다", "백업을 되돌린다", "웹 서버가 대신한다"], "answer": ["예비가 주로 올라선다"]}}, {"title": "예비가 주로", "note": "예비가 **주로 올라서고**, 같은 이름이 AZ 2를 가리키게 DNS가 바뀌어요. RDS는 보통 60~120초라고 해요.", "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "웹 서버 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "웹 서버 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "꺼진 DB", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB 새 주", "size": 17, "tone": "red"}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 2", "size": 17, "tone": "red"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 359, "y": 234, "x2": 359, "y2": 326, "tone": "blue"}], "guess": {"ask": "이제 AZ 2 혼자 받는 손님은 평소의 몇 배일까요?", "choices": ["그대로", "2배", "절반"], "answer": ["2배"]}}, {"title": "한쪽으로 버티기", "note": "다시 주문이 돼요. 대신 AZ 2가 **평소의 두 배**를 받아요. 그래서 한쪽만으로도 버틸 만큼 준비해 둬야 해요.", "add": [{"id": "user", "type": "box", "x": 180, "y": 12, "w": 120, "h": 36, "label": "손님", "size": 16}, {"id": "u", "type": "arrow", "x": 240, "y": 48, "x2": 240, "y2": 74, "tone": "blue"}, {"id": "lb", "type": "box", "x": 130, "y": 76, "w": 220, "h": 40, "label": "로드 밸런서", "size": 17}, {"id": "z1", "type": "box", "x": 12, "y": 148, "w": 218, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "z1t", "type": "text", "x": 24, "y": 168, "label": "AZ 1", "tone": "red", "size": 16}, {"id": "z2", "type": "box", "x": 250, "y": 148, "w": 218, "h": 250, "tone": "gray"}, {"id": "z2t", "type": "text", "x": 262, "y": 168, "label": "AZ 2", "tone": "gray", "size": 16}, {"id": "w1", "type": "box", "x": 50, "y": 190, "w": 142, "h": 44, "label": "웹 서버 1", "size": 17, "tone": "red"}, {"id": "w2", "type": "box", "x": 288, "y": 190, "w": 142, "h": 44, "label": "웹 서버 2", "size": 17}, {"id": "d1", "type": "box", "x": 50, "y": 330, "w": 142, "h": 44, "label": "꺼진 DB", "size": 17, "tone": "red"}, {"id": "d2", "type": "box", "x": 288, "y": 330, "w": 142, "h": 44, "label": "DB 새 주", "size": 17}, {"id": "name", "type": "text", "x": 154, "y": 420, "label": "db.example.com → AZ 2", "size": 17, "tone": "blue"}, {"id": "a2", "type": "arrow", "x": 280, "y": 116, "x2": 340, "y2": 186, "tone": "blue"}, {"id": "q2", "type": "arrow", "x": 359, "y": 234, "x2": 359, "y2": 326, "tone": "blue"}]}]}
```
:::

빨간색이 꺼졌거나 지금 바뀐 곳, 파란색이 요청이 지나는 길이에요. 웹은 로드 밸런서가 꺼진 쪽을 빼면 끝이에요. DB는 한 단계가 더 있어요. 예비가 주로 올라서고, 같은 이름이 새 주소를 가리키도록 DNS가 바뀌어야 해요. AWS의 DB 서비스(RDS)는 이 과정이 보통 60~120초 걸린다고 적어요.

## 왜 이렇게 돼요?

1. **AZ끼리는 전기와 회선을 따로 써요.** 그래서 한쪽의 정전이 다른 쪽으로 번지지 않아요. 이 전제가 없으면 둘로 나누는 뜻도 없어요.
2. **웹 서버는 기억이 없어요.** 필요한 건 DB에 있으니 아무 서버나 답할 수 있고, 그래서 양쪽이 함께 일할 수 있어요.
3. **DB는 기억 그 자체예요.** 두 곳에서 따로 고치면 내용이 갈라져요. 그래서 한쪽만 쓰기를 받고 다른 쪽은 따라 적어요.
4. **따라 적기를 기다렸다가 답해요.** 그래야 넘어간 순간에도 "저장했어요"라고 답한 주문이 남아 있어요. AZ 사이가 가까워서 할 수 있는 일이에요.
5. **이름은 그대로, 주소만 바꿔요.** 프로그램을 고치지 않아도 되게 하려고 DNS 이름을 가운데에 둬요.

### 남은 쪽이 버틸 수 있을까요?

여기서 자주 틀려요. 두 AZ에 나눠 놓았는데 한쪽이 꺼지면, 남은 쪽이 **손님 전부**를 받아야 해요. 바쁠 때 서버 6대가 필요한 사이트라면 몇 대를 준비해야 할까요?

```python
from math import ceil
need = 6                                   # 바쁠 때 꼭 살아 있어야 하는 서버 수
for zones in (1, 2, 3):
    per_zone = need if zones == 1 else ceil(need / (zones - 1))
    left = per_zone * (zones - 1)
    print(f"AZ {zones}개: AZ마다 {per_zone}대, 모두 {per_zone * zones}대, 한 곳이 꺼지면 {left}대")
```

실행 결과

```text
AZ 1개: AZ마다 6대, 모두 6대, 한 곳이 꺼지면 0대
AZ 2개: AZ마다 6대, 모두 12대, 한 곳이 꺼지면 6대
AZ 3개: AZ마다 3대, 모두 9대, 한 곳이 꺼지면 6대
```

AZ 두 개에 3대씩 놓으면 6대라 넉넉해 보이지만, 하나가 꺼지면 3대만 남아 곧 넘쳐요. 같은 안전을 더 적은 서버로 얻으려고 AZ를 세 개 쓰는 곳도 많아요.

## 이럴 땐 조심해요

- **웹만 둘로 하고 DB는 하나예요.** DB가 있는 AZ가 꺼지면 웹 서버가 살아 있어도 사이트는 멈춰요.
- **예비 DB는 쉬는 동안 일을 돕지 않아요.** RDS의 예비 인스턴스는 읽기 요청도 받지 않아요. 읽기를 나누려면 읽기 전용 복제본을 따로 둬요.
- **넘어가는 동안은 잠깐 끊겨요.** 이미 맺은 DB 연결은 끊어져요. 프로그램이 다시 연결하고 다시 시도하게 만들어 둬야 해요.
- **옛 주소를 외우는 프로그램이 있어요.** 자바 실행 환경은 설정에 따라 DNS 답을 재시작할 때까지 기억하기도 해요. AWS는 60초를 넘기지 말라고 권해요.
- **실수는 함께 복제돼요.** 표를 잘못 지우면 예비에서도 곧바로 지워져요. 멀티 AZ와 백업은 막는 사고가 달라요.
- **값이 들어요.** 서버와 DB가 늘고, AWS는 AZ 사이에 오가는 데이터에도 1 GB에 0.01달러를 방향마다 받아요.

## 비슷한 것과 견줘 봐요

| | 같은 AZ에 두 대 | AZ 두 개 | 리전 두 개 |
| --- | --- | --- | --- |
| 서버 한 대 고장 | 버텨요 | 버텨요 | 버텨요 |
| AZ 하나가 꺼짐 | 멈춰요 | 버텨요 | 버텨요 |
| 리전 전체가 멈춤 | 멈춰요 | 멈춰요 | 버텨요 |
| DB를 동시에 맞추기 | 쉬워요 | 할 만해요(몇 ms) | 느려서 보통 조금 늦게 따라가요 |
| 드는 노력 | 적어요 | 보통 | 커요 |

AWS가 약속하는 가동률도 달라요. 서버 한 대는 월 99.5%, 두 AZ 이상에 나눠 둔 배치는 월 99.99%예요. 30일로 바꾸면 216분과 4.3분이에요. 다만 이 약속은 지키지 못하면 요금을 깎아 주겠다는 뜻이지, 멈추지 않는다는 보장은 아니에요.

## 스스로 확인해 봐요

::: check
웹 서버는 양쪽이 함께 일하는데 DB는 왜 한쪽만 쓰기를 받을까요?

웹 서버는 기억을 DB에 맡겨서 누가 답해도 같아요. DB는 두 곳에서 따로 고치면 내용이 갈라져서, 고치는 곳을 하나로 두고 다른 쪽이 따라 적어요.
:::

::: check
바쁠 때 서버 4대가 필요해요. AZ 두 개를 쓰고 한쪽이 꺼져도 버티려면 모두 몇 대일까요? 세 개면요?

AZ 두 개면 한쪽만으로 4대가 돼야 하니 4대씩 8대예요. 세 개면 남은 두 곳으로 4대를 채우면 되니 2대씩 6대예요.
:::

::: check
AZ 1이 꺼진 순간부터 손님이 다시 주문할 수 있을 때까지 일어나는 일을 순서대로 말해 보세요.

상태 확인이 실패해요. 로드 밸런서가 AZ 1의 웹 서버를 빼요. 예비 DB가 주로 올라서요. DB 이름의 DNS가 새 주소로 바뀌어요. 웹 서버가 새 주소로 다시 연결해요.
:::
