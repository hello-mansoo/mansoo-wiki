---
{
  "title": "서버를 키울까, 늘릴까",
  "titleEn": "Scaling Up · Scaling Out",
  "summary": "손님이 몰릴 때 큰 서버로 바꾸는 법과 여러 대로 늘리는 법, 그리고 자동으로 늘리고 줄이는 규칙이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["scaling","autoscaling","stateless","cloud"],
  "links": [
    {"to":"cs/caching-where","kind":"related","reason":"서버를 늘리면 서버 메모리의 사본이 서버마다 따로 생겨요. 함께 볼 것은 Redis 같은 공유 저장소로 옮겨야 해요."},
    {"to":"infra/vm-container-serverless","kind":"then","reason":"늘리는 속도는 무엇을 늘리느냐에 달려 있어요. 가상 머신, 컨테이너, 함수는 켜지는 시간과 단위가 달라요."},
    {"to":"data-db/oltp-olap","kind":"related","reason":"웹 서버를 늘려도 DB가 하나면 그쪽이 막혀요. 무거운 통계 질의를 다른 DB로 떼는 것이 DB를 돕는 첫 방법이에요."}
  ],
  "sources": [
    {"title":"What is Amazon EC2 Auto Scaling?","url":"https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Target tracking scaling policies","url":"https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scaling-target-tracking.html","publisher":"Amazon Web Services","kind":"official","accessed":"2026-12-31"},
    {"title":"Horizontal Pod Autoscaling: Algorithm details","url":"https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/","publisher":"Kubernetes","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

빵집 사이트가 방송에 나왔어요. 평소 두 대로 넉넉하던 서버가 점심에 90%까지 찼어요. 더 큰 서버로 바꿀까요, 같은 서버를 더 놓을까요? 그리고 밤 열 시에도 그대로 켜 둬야 할까요?

손님 수는 하루에도 몇 배씩 바뀌는데 서버 수가 그대로면, 바쁠 때는 넘치고 한가할 때는 돈이 새요. 확장(scaling)은 **필요한 만큼만 켜 두는 규칙**을 정하는 일이에요.

## 이름부터 알고 가요

- **스케일 업(scale up)**: 서버 한 대를 더 큰 것으로 바꿔요. 수직 확장이라고도 해요.
- **스케일 아웃(scale out)**: 같은 서버를 여러 대로 늘려요. 수평 확장이라고도 해요. 줄이는 건 스케일 인(scale in)이에요.
- **무상태(stateless)**: 서버가 손님에 대한 기억을 자기 안에 두지 않는 성질이에요. 그래야 아무 서버나 답할 수 있어요.
- **오토스케일링(autoscaling)**: 측정값을 보고 서버 수를 자동으로 바꾸는 기능이에요. 최소, 최대, 목표값을 정해 줘요.

비유하면 스케일 업은 더 힘센 요리사로 바꾸는 것, 스케일 아웃은 요리사를 더 부르는 것이에요. 요리사가 여럿이면 주문 메모를 자기 주머니가 아니라 **함께 보는 판**에 붙여야 해요.

## 한 칸씩 따라가 봐요

규칙은 이래요. CPU 사용률의 목표를 50%로 두고, 필요한 서버 수를 `지금 서버 수 × 지금 CPU ÷ 목표 CPU`로 구해 올림해요. 쿠버네티스가 문서에 밝힌 계산식과 같아요. 최소 두 대, 최대 여덟 대로 묶어요.

::: sketch
```json
{"kind": "frames", "caption": "목표 50%를 지키도록 서버 수가 따라 움직여요 (최소 2, 최대 8)", "width": 480, "height": 330, "frames": [{"title": "9시: 평소", "note": "평소예요. 목표보다 낮고, 최소가 두 대라 **그대로** 둬요.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "9시", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU 사용률", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 135, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "45%", "size": 15, "tone": "blue"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 251, "y": 106, "label": "목표 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "2 × 45 ÷ 50 = 1.8 → 2대", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "서버 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "서버 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}], "guess": {"ask": "12시에 서버 두 대가 CPU 90%예요. 몇 대로?", "choices": ["3", "4", "8"], "answer": ["4"]}}, {"title": "12시: 점심", "note": "점심에 CPU가 90%까지 찼어요. 2 × 90 ÷ 50 = 3.6이라 올림해서 **네 대**로 늘려요.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "12시", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU 사용률", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 270, "h": 24, "tone": "red", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "90%", "size": 15, "tone": "red"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 251, "y": 106, "label": "목표 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "2 × 90 ÷ 50 = 3.6 → 4대", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "서버 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "서버 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "서버 3", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "서버 4", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}], "guess": {"ask": "13시에 네 대가 CPU 80%예요. 몇 대로?", "choices": ["5", "7", "8"], "answer": ["7"]}}, {"title": "13시: 더 몰림", "note": "늘렸는데도 손님이 더 왔어요. 4 × 80 ÷ 50 = 6.4라 **일곱 대**가 돼요. 최대 여덟 대까지는 이렇게 늘어나요.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "13시", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU 사용률", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 240, "h": 24, "tone": "red", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "80%", "size": 15, "tone": "red"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 251, "y": 106, "label": "목표 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "4 × 80 ÷ 50 = 6.4 → 7대", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "서버 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "서버 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "서버 3", "size": 16, "tone": "ink"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "서버 4", "size": 16, "tone": "ink"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "서버 5", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "서버 6", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "서버 7", "size": 16, "tone": "red", "fill": "hachure"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}]}, {"title": "15시: 한가해짐", "note": "한가해지면 줄여요. 7 × 40 ÷ 50 = 5.6이라 **여섯 대**예요. 천천히 줄어드는 셈이에요.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "15시", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU 사용률", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 120, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "40%", "size": 15, "tone": "blue"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 251, "y": 106, "label": "목표 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "7 × 40 ÷ 50 = 5.6 → 6대", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "서버 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "서버 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "서버 3", "size": 16, "tone": "ink"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "서버 4", "size": 16, "tone": "ink"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "서버 5", "size": 16, "tone": "ink"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "서버 6", "size": 16, "tone": "ink"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "끔", "size": 16, "tone": "gray"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}], "guess": {"ask": "밤에 여섯 대가 CPU 10%예요. 몇 대로?", "choices": ["1", "2", "6"], "answer": ["2"]}}, {"title": "22시: 밤", "note": "밤이에요. 계산은 1.2지만 올림하면 두 대이고, 최소도 두 대예요. ==한 대까지는 줄이지 않아요==.", "add": [{"id": "h", "type": "text", "x": 16, "y": 28, "label": "22시", "size": 22}, {"id": "cpul", "type": "text", "x": 16, "y": 68, "label": "CPU 사용률", "size": 16}, {"id": "bar", "type": "box", "x": 130, "y": 56, "w": 300, "h": 24, "tone": "gray"}, {"id": "fill", "type": "box", "x": 130, "y": 56, "w": 30, "h": 24, "tone": "blue", "fill": "solid"}, {"id": "cpu", "type": "text", "x": 438, "y": 68, "label": "10%", "size": 15, "tone": "blue"}, {"id": "goal", "type": "line", "x": 280, "y": 48, "x2": 280, "y2": 90, "tone": "ink", "dash": true}, {"id": "goalt", "type": "text", "x": 251, "y": 106, "label": "목표 50%", "size": 15, "tone": "gray"}, {"id": "eq", "type": "text", "x": 16, "y": 146, "label": "6 × 10 ÷ 50 = 1.2 → 2대", "size": 20, "tone": "red"}, {"id": "s0", "type": "box", "x": 16, "y": 178, "w": 104, "h": 54, "label": "서버 1", "size": 16, "tone": "ink"}, {"id": "s1", "type": "box", "x": 130, "y": 178, "w": 104, "h": 54, "label": "서버 2", "size": 16, "tone": "ink"}, {"id": "s2", "type": "box", "x": 244, "y": 178, "w": 104, "h": 54, "label": "끔", "size": 16, "tone": "gray"}, {"id": "s3", "type": "box", "x": 358, "y": 178, "w": 104, "h": 54, "label": "끔", "size": 16, "tone": "gray"}, {"id": "s4", "type": "box", "x": 16, "y": 248, "w": 104, "h": 54, "label": "끔", "size": 16, "tone": "gray"}, {"id": "s5", "type": "box", "x": 130, "y": 248, "w": 104, "h": 54, "label": "끔", "size": 16, "tone": "gray"}, {"id": "s6", "type": "box", "x": 244, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}, {"id": "s7", "type": "box", "x": 358, "y": 248, "w": 104, "h": 54, "label": "빈자리", "size": 16, "tone": "mute"}]}]}
```
:::

같은 규칙을 코드로 돌린 결과예요. CPU 값은 예시로 정한 거예요.

```python
from math import ceil

def servers(now, cpu, target=50, low=2, high=8):
    return min(high, max(low, ceil(now * cpu / target)))

n = 2
for hour, cpu in ((9, 45), (12, 90), (13, 80), (15, 40), (22, 10)):
    new = servers(n, cpu)
    print(f"{hour}시: {n}대 · CPU {cpu}% → {new}대")
    n = new
```

실행 결과

```text
9시: 2대 · CPU 45% → 2대
12시: 2대 · CPU 90% → 4대
13시: 4대 · CPU 80% → 7대
15시: 7대 · CPU 40% → 6대
22시: 6대 · CPU 10% → 2대
```

목표를 100%가 아니라 50%로 두는 데는 이유가 있어요. 새 서버가 켜지고 상태 확인을 통과할 때까지 시간이 걸리는데, 그동안 지금 서버들이 늘어난 손님을 받아 내야 하거든요.

## 이럴 땐 조심해요

- **기억이 남은 서버는 못 줄여요.** 로그인 정보나 올린 파일이 서버 안에만 있으면, 그 서버를 끄는 순간 사라져요. DB, 공유 캐시, 파일 저장소로 먼저 옮겨요.
- **막히는 곳이 DB일 수 있어요.** 웹 서버를 늘리면 DB에 붙는 연결도 같이 늘어요. 느린 원인이 DB라면 오히려 더 느려져요.
- **최댓값을 꼭 정해요.** 공격이나 버그로 요청이 폭주하면 서버도 요금도 같이 늘어요.
- **최솟값은 둘 이상으로 해요.** 한 대까지 줄이면 그 한 대가 다시 단일 장애점이에요.
- **스케일 업은 끝이 있어요.** 가장 큰 서버보다 크게는 못 가고, 바꾸는 동안 다시 켜야 할 때가 많아요. 대신 코드를 안 고쳐도 되어서 DB에는 먼저 써 볼 만해요.

## 스스로 확인해 봐요

::: check
서버 4대의 CPU가 75%이고 목표가 50%예요. 몇 대로 늘어날까요?

4 × 75 ÷ 50 = 6이에요. 여섯 대로 늘어나요.
:::

::: check
서버를 늘리기 전에 로그인 정보를 서버 메모리에서 빼야 하는 이유는 무엇일까요?

요청이 어느 서버로 갈지 모르고, 줄일 때는 서버가 사라지기 때문이에요. 모두가 함께 보는 곳에 둬야 아무 서버나 답할 수 있어요.
:::
