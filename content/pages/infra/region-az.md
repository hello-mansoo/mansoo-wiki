---
{
  "title": "리전과 가용 영역(AZ)",
  "titleEn": "Region · Availability Zone",
  "summary": "리전은 도시쯤 되는 지역, AZ는 그 안에서 전기와 회선을 따로 쓰는 데이터센터 묶음이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["cloud","region","availability-zone","latency"],
  "links": [
    {"to":"infra/multi-az","kind":"then","reason":"AZ가 서로 떨어져 있다는 사실은, 서버와 DB를 두 AZ에 나눠 놓을 때 비로소 쓸모가 생겨요."},
    {"to":"infra/vpc-subnet","kind":"then","reason":"클라우드에서 AZ를 고르는 실제 자리는 서브넷이에요. 서브넷 하나는 AZ 하나에만 속해요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"리전이 멀면 빛의 속도 때문에 느려요. CDN은 사본을 손님 가까이에 둬서 그 왕복을 줄여요."}
  ],
  "sources": [
    {"title":"AWS Global Infrastructure: Regions and Availability Zones","url":"https://aws.amazon.com/about-aws/global-infrastructure/regions_az/","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"AWS Fault Isolation Boundaries: Availability Zones","url":"https://docs.aws.amazon.com/whitepapers/latest/aws-fault-isolation-boundaries/availability-zones.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"AWS Regions (서울 ap-northeast-2, AZ 4개)","url":"https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Availability Zone IDs for your AWS resources","url":"https://docs.aws.amazon.com/ram/latest/userguide/working-with-az-ids.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"What are availability zones?","url":"https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview","publisher":"Microsoft","kind":"official","accessed":"2026-12-31"},
    {"title":"Regions and zones","url":"https://cloud.google.com/compute/docs/regions-zones","publisher":"Google Cloud","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

클라우드에서 서버를 만들면 꼭 물어봐요. "리전은요? AZ는요?" 구름 위에 있는 줄 알았는데 왜 자리를 고르라고 할까요?

클라우드의 서버도 결국 **어딘가의 건물 안에 있는 진짜 컴퓨터**예요. 그래서 자리가 두 가지를 정해요. 첫째, 손님과 멀면 느려요. 둘째, 그 건물에 불이 나거나 전기가 끊기면 함께 꺼져요. 리전은 첫째 문제를, AZ는 둘째 문제를 다루려고 나눠 둔 단위예요.

## 이름부터 알고 가요

- **데이터센터(data center)**: 서버를 많이 모아 두고 전기, 냉각, 회선을 대는 건물이에요.
- **가용 영역(Availability Zone, AZ)**: 전기와 네트워크를 따로 갖춘 데이터센터 하나 또는 여러 개의 묶음이에요. 줄여서 AZ라고 써요.
- **리전(Region)**: AZ 여러 개가 모인 지역이에요. AWS는 리전마다 서로 떨어진 AZ를 적어도 세 개 둔다고 밝혀요. 서울 리전(`ap-northeast-2`)에는 네 개가 있어요.
- **지연 시간(latency)**: 신호가 갔다가 돌아오는 데 걸리는 시간이에요.

비유하면 리전은 **도시**, AZ는 그 도시에서 **서로 다른 변전소를 쓰는 건물 단지**예요. 한 단지가 정전돼도 옆 단지는 불이 켜져 있고, 두 단지를 오가는 데는 얼마 안 걸려요.

"AZ zone"이라고도 많이 말하는데, Z가 이미 zone이라 "존"을 두 번 말한 셈이에요. 뜻은 다 통해요.

## 처음엔 이렇게 생겼어요

이름의 모양부터 볼게요. 서울 리전의 코드는 `ap-northeast-2`예요. AZ 이름은 여기에 글자 하나를 붙여요. `ap-northeast-2a`, `ap-northeast-2c`처럼요. 그러니 이름만 봐도 어느 리전의 AZ인지 알 수 있어요.

이제 서울 손님을 위한 서버를 놓을 자리를 골라 볼게요. 먼저 도시를, 그다음 건물 단지를 골라요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "리전은 거리로 고르고, AZ는 사고를 나눠 겪으려고 골라요", "width": 480, "height": 380, "frames": [{"title": "먼 리전", "note": "서버를 버지니아에 뒀어요. 요청이 한 번 오갈 때마다 적어도 **111.4 ms**가 걸려요. 페이지 하나에 왕복이 여러 번이라 금방 느껴져요.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "서울 손님", "size": 16}, {"id": "reg", "type": "box", "x": 90, "y": 230, "w": 300, "h": 120, "tone": "gray"}, {"id": "regt", "type": "text", "x": 104, "y": 250, "label": "버지니아 리전 us-east-1", "tone": "gray", "size": 16}, {"id": "s1", "type": "box", "x": 184, "y": 284, "w": 112, "h": 40, "label": "서버 1", "size": 16}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 226, "tone": "red"}, {"id": "ms", "type": "text", "x": 252, "y": 140, "label": "≥ 111.4 ms", "tone": "red", "size": 18}], "guess": {"ask": "서울 손님에게 빠르게 하려면 무엇을 바꿀까요?", "choices": ["리전", "AZ", "서버 수"], "answer": ["리전"]}}, {"title": "가까운 리전", "note": "**서울 리전**으로 옮겼어요. 리전 안에는 떨어진 데이터센터 묶음인 AZ가 여럿 있어요. 그림에는 네 개 중 세 개만 그렸어요.", "remove": ["s1", "ms"], "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "서울 손님", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "red"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "서울 리전 ap-northeast-2", "tone": "red", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "gray", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "gray", "size": 15}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 108}]}, {"title": "한 AZ에 몰기", "note": "서버 두 대를 모두 `2a`에 놨어요. 전기도 회선도 ==같은 것==을 써요.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "서울 손님", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "blue"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "서울 리전 ap-northeast-2", "tone": "blue", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "ink"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "ink", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "gray", "size": 15}, {"id": "s1", "type": "box", "x": 36, "y": 204, "w": 112, "h": 40, "label": "서버 1", "size": 16}, {"id": "s2", "type": "box", "x": 36, "y": 270, "w": 112, "h": 40, "label": "서버 2", "size": 16}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 108}], "guess": {"ask": "2a가 정전되면 살아 있는 서버는 몇 대일까요?", "choices": ["0대", "1대", "2대"], "answer": ["0대"]}}, {"title": "2a 정전", "note": "**둘 다** 꺼졌어요. 서버 수를 늘려도 자리가 같으면 소용이 없어요.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "서울 손님", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "blue"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "서울 리전 ap-northeast-2", "tone": "blue", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "red", "fill": "hachure"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "red", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "gray", "size": 15}, {"id": "s1", "type": "box", "x": 36, "y": 204, "w": 112, "h": 40, "label": "서버 1", "size": 16, "tone": "red"}, {"id": "s2", "type": "box", "x": 36, "y": 270, "w": 112, "h": 40, "label": "서버 2", "size": 16, "tone": "red"}, {"id": "go", "type": "arrow", "x": 240, "y": 54, "x2": 240, "y2": 108}], "guess": {"ask": "서버 2를 어디에 두면 좋을까요?", "choices": ["2a에 그대로", "2c", "다른 나라 리전"], "answer": ["2c"]}}, {"title": "나눠 놓기", "note": "서버 2를 `2c`로 옮겼어요. 두 AZ는 멀어야 약 100 km라 왕복이 1.0 ms쯤이에요. ==따로 꺼지고, 같이 일해요==.", "add": [{"id": "user", "type": "box", "x": 170, "y": 14, "w": 140, "h": 40, "label": "서울 손님", "size": 16}, {"id": "reg", "type": "box", "x": 12, "y": 112, "w": 456, "h": 250, "tone": "blue"}, {"id": "regt", "type": "text", "x": 26, "y": 132, "label": "서울 리전 ap-northeast-2", "tone": "blue", "size": 16}, {"id": "z0", "type": "box", "x": 24, "y": 154, "w": 136, "h": 190, "tone": "red", "fill": "hachure"}, {"id": "zt0", "type": "text", "x": 34, "y": 174, "label": "2a", "tone": "red", "size": 15}, {"id": "z1", "type": "box", "x": 172, "y": 154, "w": 136, "h": 190, "tone": "gray"}, {"id": "zt1", "type": "text", "x": 182, "y": 174, "label": "2b", "tone": "gray", "size": 15}, {"id": "z2", "type": "box", "x": 320, "y": 154, "w": 136, "h": 190, "tone": "blue"}, {"id": "zt2", "type": "text", "x": 330, "y": 174, "label": "2c", "tone": "blue", "size": 15}, {"id": "s1", "type": "box", "x": 36, "y": 204, "w": 112, "h": 40, "label": "서버 1", "size": 16, "tone": "red"}, {"id": "s2", "type": "box", "x": 332, "y": 270, "w": 112, "h": 40, "label": "서버 2", "size": 16, "tone": "blue"}, {"id": "go", "type": "arrow", "x": 280, "y": 54, "x2": 388, "y2": 150, "tone": "blue"}]}]}
```
:::

바깥 상자가 리전, 안쪽 상자가 AZ예요. 아래 시간은 광섬유 속 빛이 직선으로 갔다고 볼 때의 최소 왕복 시간이에요. 실제 길은 구불구불하고 중간 장비도 거쳐서 더 걸려요. 계산은 이렇게 했어요.

```python
from math import radians, sin, cos, asin, sqrt

def km(a, b):                              # 지구를 공으로 본 최단 거리
    (la, lo), (lb, lp) = [(radians(x), radians(y)) for x, y in (a, b)]
    h = sin((lb - la) / 2) ** 2 + cos(la) * cos(lb) * sin((lp - lo) / 2) ** 2
    return 2 * 6371 * asin(sqrt(h))

seoul = (37.57, 126.98)
places = {"같은 리전의 다른 AZ": 100, "도쿄": km(seoul, (35.68, 139.69)), "버지니아 북부": km(seoul, (39.04, -77.49))}
for name, d in places.items():             # 광섬유 속 빛은 1초에 약 20만 km
    print(f"{name}: {d:,.0f} km, 왕복 최소 {2 * d / 200_000 * 1000:.1f} ms")
```

실행 결과

```text
같은 리전의 다른 AZ: 100 km, 왕복 최소 1.0 ms
도쿄: 1,153 km, 왕복 최소 11.5 ms
버지니아 북부: 11,137 km, 왕복 최소 111.4 ms
```

100 km는 AWS가 밝힌 AZ 사이의 가장 먼 거리(약 60마일)예요.

## 왜 이렇게 돼요?

1. **너무 가까우면 함께 꺼져요.** 같은 건물이면 정전, 화재, 침수를 같이 겪어요. 그래서 AZ끼리는 전기와 회선을 나누고 거리도 벌려요.
2. **너무 멀면 함께 일하지 못해요.** DB는 "두 곳에 다 적었어요"를 확인하고 답할 때가 있어요. 왕복이 1 ms면 티가 안 나지만 111 ms면 저장할 때마다 0.1초를 기다려요.
3. **그래서 중간 거리를 골랐어요.** AZ 사이는 최대 약 100 km이고, 오가는 시간은 한 자릿수 밀리초예요. 재난은 나눠 겪고 일은 같이 하는 거리예요.
4. **리전끼리는 일부러 남남이에요.** 한 리전의 큰 사고가 다른 리전으로 번지지 않게요. 그래서 리전 사이의 복사는 내가 따로 설정해야 해요.

## 이럴 땐 조심해요

- **AZ를 고르지 않으면 한 곳에 몰릴 수 있어요.** 서버 세 대를 만들었는데 세 대 모두 같은 AZ일 수 있어요. 만들 때 서브넷의 AZ를 확인해요.
- **내 `2a`와 남의 `2a`는 다른 곳일 수 있어요.** 같은 이름이 계정마다 다른 실제 장소에 이어질 수 있어요. 계정이 여럿이면 어느 계정에서나 같은 장소를 뜻하는 AZ ID(예: `use1-az1`)로 맞춰요.
- **리전을 나중에 옮기는 건 이사예요.** 서버, DB, 저장소를 새로 만들고 데이터를 옮겨야 해요. 손님이 있는 곳과 데이터를 둬도 되는 나라부터 확인하고 골라요.
- **AZ가 없는 리전도 있어요.** Azure는 "많은 리전"이 AZ를 제공한다고 적어요. 모든 리전이 같지는 않으니 쓰려는 리전의 문서를 봐요.

## 비슷한 것과 견줘 봐요

| | 데이터센터 | AZ | 리전 | 엣지(CDN 지점) |
| --- | --- | --- | --- | --- |
| 크기 | 건물 하나 | 건물 하나 또는 여러 개 | AZ 여러 개 | 도시마다 있는 작은 지점 |
| 함께 꺼지는 범위 | 그 건물 | 그 AZ | 드물게 리전 전체 | 그 지점 |
| 내가 하는 일 | 고르지 않아요 | 서버를 나눠 놓아요 | 손님과 가까운 곳을 골라요 | CDN이 알아서 골라요 |

구글 클라우드는 AZ를 **존(zone)**이라고 부르고, Azure는 똑같이 **가용성 영역(availability zone)**이라고 불러요. 이름은 조금 달라도 "전기와 냉각과 네트워크를 따로 쓰는 묶음"이라는 뜻은 같아요.

## 스스로 확인해 봐요

::: check
리전과 AZ는 각각 어떤 문제 때문에 고르나요? 한 문장씩 말해 보세요.

리전은 손님과의 거리(속도)와 데이터를 둘 나라 때문에 골라요. AZ는 정전 같은 사고를 함께 겪지 않으려고 나눠 골라요.
:::

::: check
AZ를 서로 1,000 km씩 떨어뜨리면 더 안전할 텐데 왜 그러지 않을까요?

왕복이 적어도 10 ms가 돼요. 두 곳에 다 적고 답하는 DB는 저장할 때마다 그만큼 기다려야 해요. 그 정도 거리가 필요하면 리전을 하나 더 써요.
:::

::: check
`ap-northeast-2c`에서 리전은 어디까지이고 AZ를 뜻하는 글자는 무엇일까요?

`ap-northeast-2`까지가 서울 리전이고, 끝의 `c` 한 글자가 그 안의 AZ를 가리켜요.
:::
