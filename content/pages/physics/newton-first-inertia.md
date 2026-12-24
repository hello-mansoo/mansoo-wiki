---
{
  "title": "뉴턴 1법칙: 관성",
  "titleEn": "Newton's First Law · Inertia",
  "summary": "알짜힘이 0이면 서 있던 물체는 그대로 서 있고, 움직이던 물체는 같은 속도로 계속 가요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["newton","inertia","force","frame"],
  "links": [
    {"to":"physics/kinematics","kind":"builds_on","reason":"뉴턴 1법칙은 '속도가 바뀌지 않는다', 곧 가속도가 0이라는 말이에요. 운동학에서 속도와 가속도를 먼저 정의해 둬야 이 말을 숫자로 확인할 수 있어요."},
    {"to":"physics/friction-normal","kind":"related","reason":"밀던 상자가 서는 건 운동이 저절로 닳아서가 아니라 바닥의 마찰력이 반대로 밀기 때문이에요. 마찰이 작을수록 뉴턴 1법칙이 그대로 보여요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §5.2 Newton's First Law","url":"https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §5.1 Forces","url":"https://openstax.org/books/university-physics-volume-1/pages/5-1-forces","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

밀던 상자는 손을 떼면 곧 서요. 그럼 물체가 계속 움직이려면 힘이 계속 필요할까요?

오랫동안 사람들은 그렇다고 생각했어요. 하지만 이 생각으로는 얼음 위 퍽이 왜 한참 미끄러지는지, 우주선이 연료 없이도 왜 계속 날아가는지 설명할 수 없어요. 1법칙은 기준을 바꿔요. **힘은 움직임을 유지하는 게 아니라 움직임을 바꾸는 거예요.** 이 기준이 서야 2법칙(얼마나 바꾸나)과 3법칙(힘은 어디서 오나)을 쓸 수 있어요.

## 이름부터 알고 가요

- **힘(Force)**: 물체의 운동 상태를 바꾸는 밀기나 당기기예요. 크기와 방향이 있는 벡터이고, 단위는 뉴턴(N)이에요.
- **알짜힘(Net Force)**: 한 물체가 받는 모든 힘을 방향까지 따져 더한 합이에요. 오른쪽 5 N과 왼쪽 5 N이면 알짜힘은 0이에요.
- **뉴턴 1법칙(Newton's First Law)**: 바깥에서 오는 알짜힘이 0이면, 서 있던 물체는 계속 서 있고 움직이던 물체는 같은 속도(빠르기와 방향 모두)로 계속 움직여요.
- **관성(Inertia)**: 지금 운동 상태를 그대로 유지하려는 성질이에요. 질량(Mass)이 클수록 관성이 커요.
- **관성 기준틀(Inertial Reference Frame)**: 1법칙이 성립하는 관찰자의 자리예요. 가속하지 않는 관찰자예요.

비유하자면 컴퓨터의 "기본값"이에요. 아무도 값을 바꾸지 않으면 그대로 남죠. 속도의 기본값은 "그대로"이고, 힘은 그 값을 바꾸는 유일한 손이에요.

## 한 칸씩 따라가 봐요

들고 다니는 값은 "속도"이고, 사건은 "힘이 생기거나 사라짐"이에요.

**장면 1, 얼음 위 퍽**: 2 m/s로 미끄러지는 퍽에 수평 힘이 없다고 해 봐요.

| t (s) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 속도 (m/s) | 2 | 2 | 2 | 2 |
| 위치 (m) | 0 | 2 | 4 | 6 |

알짜힘 0 → 가속도 0 → 속도 그대로예요. 마찰이라는 힘이 생기는 사건이 있어야 비로소 속도가 줄어요.

**장면 2, 브레이크 밟는 버스**: 버스가 10 m/s로 가다가 1초에 2 m/s씩 느려져요(감속 2 m/s²). 바닥에는 0.5 kg 공이 놓여 있고, 바닥과 공 사이에 마찰이 없다고 해요. 그러면 공은 수평으로 아무 힘도 받지 않아요. 같은 순간을 길가에 선 사람과 버스 안 승객이 함께 봐요.

::: sketch
```json
{"caption": "감속하는 버스와 바닥의 공: 길가에서 본 모습과 버스 안에서 본 모습", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "t = 0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 0 s", "tone": "red", "size": 22}, {"id": "h1", "type": "text", "x": 24, "y": 64, "label": "길가에서 본 모습", "tone": "gray", "size": 18}, {"id": "road", "type": "line", "x": 30, "y": 212, "x2": 700, "y2": 212}, {"id": "tk0", "type": "text", "x": 34.8, "y": 234, "label": "0", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 209.6, "y": 234, "label": "10", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 389.6, "y": 234, "label": "20", "tone": "gray", "size": 18}, {"id": "tk30", "type": "text", "x": 569.6, "y": 234, "label": "30 m", "tone": "gray", "size": 18}, {"id": "bus", "type": "box", "x": 40, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 50, "y": 132, "label": "버스 10 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 256, "y": 132, "x2": 316, "y2": 132}, {"id": "ball", "type": "circle", "x": 76, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 76, "y": 184, "x2": 136, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 50, "y": 166, "label": "공 10 m/s", "tone": "red", "size": 19}, {"id": "h2", "type": "text", "x": 24, "y": 280, "label": "버스 안에서 본 모습", "tone": "gray", "size": 18}, {"id": "ibus", "type": "box", "x": 40, "y": 300, "w": 432, "h": 90}, {"id": "front", "type": "text", "x": 486, "y": 345, "label": "앞 →", "tone": "gray", "size": 18}, {"id": "start", "type": "circle", "x": 112, "y": 378, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "iball", "type": "circle", "x": 112, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "fh", "type": "text", "x": 556, "y": 280, "label": "공이 받는 힘", "tone": "gray", "size": 18}, {"id": "fb", "type": "circle", "x": 610, "y": 345, "r": 12}, {"id": "fw", "type": "arrow", "x": 610, "y": 357, "x2": 610, "y2": 396.2}, {"id": "fn", "type": "arrow", "x": 610, "y": 333, "x2": 610, "y2": 293.8}, {"id": "fwL", "type": "text", "x": 626, "y": 376.6, "label": "4.9 N", "size": 18}, {"id": "fnL", "type": "text", "x": 626, "y": 313.4, "label": "4.9 N", "size": 18}, {"id": "f0", "type": "text", "x": 556, "y": 420, "label": "수평 힘 0 N", "tone": "red", "size": 18}], "note": "브레이크를 밟는 순간이에요. 버스도 공도 **10 m/s**예요. 공이 받는 힘은 무게(아래 4.9 N)와 바닥이 받치는 힘(위 4.9 N)뿐이라 ==수평 힘은 0==이에요.", "guess": {"ask": "1초 뒤 길가에서 본 공은 몇 m 갔을까요?", "choices": ["8 m", "9 m", "10 m"], "answer": ["10 m"]}}, {"title": "t = 1 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 1 s", "tone": "red", "size": 22}, {"id": "bus", "type": "box", "x": 202, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 212, "y": 132, "label": "버스 8 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 418, "y": 132, "x2": 466, "y2": 132}, {"id": "ball", "type": "circle", "x": 256, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 256, "y": 184, "x2": 316, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 212, "y": 166, "label": "공 10 m/s", "tone": "red", "size": 19}, {"id": "iball", "type": "circle", "x": 148, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "rel", "type": "arrow", "x": 112, "y": 340, "x2": 148, "y2": 340, "tone": "blue"}, {"id": "relL", "type": "text", "x": 112, "y": 318, "label": "앞으로 1 m", "tone": "blue", "size": 19}], "note": "버스는 8 m/s로 느려지며 9 m를 갔어요. 공은 힘을 안 받으니 10 m/s 그대로 **10 m**를 갔어요. 승객 눈에는 공이 **앞으로 1 m** 굴러갔어요.", "guess": {"ask": "2초 때 승객이 본 공은 처음 자리보다 몇 m 앞일까요?", "choices": ["2 m", "4 m", "8 m"], "answer": ["4 m"]}}, {"title": "t = 2 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 2 s", "tone": "red", "size": 22}, {"id": "bus", "type": "box", "x": 328, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 338, "y": 132, "label": "버스 6 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 544, "y": 132, "x2": 580, "y2": 132}, {"id": "ball", "type": "circle", "x": 436, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 436, "y": 184, "x2": 496, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 338, "y": 166, "label": "공 10 m/s", "tone": "red", "size": 19}, {"id": "tr1", "type": "circle", "x": 148, "y": 378, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "iball", "type": "circle", "x": 256, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "rel", "type": "arrow", "x": 112, "y": 340, "x2": 256, "y2": 340, "tone": "blue"}, {"id": "relL", "type": "text", "x": 112, "y": 318, "label": "앞으로 4 m", "tone": "blue", "size": 19}], "note": "버스 16 m, 공 20 m예요. 승객 눈엔 공이 **4 m** 앞에 있어요. 공의 속도 화살표는 길이가 그대로예요.", "guess": {"ask": "3초 때 공이 받는 수평 힘은?", "choices": ["앞으로", "0", "뒤로"], "answer": ["0"]}}, {"title": "t = 3 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "t = 3 s", "tone": "red", "size": 22}, {"id": "bus", "type": "box", "x": 418, "y": 150, "w": 216, "h": 56}, {"id": "busL", "type": "text", "x": 428, "y": 132, "label": "버스 4 m/s", "size": 19}, {"id": "busV", "type": "arrow", "x": 634, "y": 132, "x2": 658, "y2": 132}, {"id": "ball", "type": "circle", "x": 616, "y": 197, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ballV", "type": "arrow", "x": 616, "y": 184, "x2": 676, "y2": 184, "tone": "red"}, {"id": "ballL", "type": "text", "x": 428, "y": 166, "label": "공 10 m/s", "tone": "red", "size": 19}, {"id": "tr2", "type": "circle", "x": 256, "y": 378, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "iball", "type": "circle", "x": 436, "y": 378, "r": 10, "tone": "red", "fill": "solid"}, {"id": "rel", "type": "arrow", "x": 112, "y": 340, "x2": 436, "y2": 340, "tone": "blue"}, {"id": "relL", "type": "text", "x": 112, "y": 318, "label": "앞으로 9 m", "tone": "blue", "size": 19}], "note": "버스는 4 m/s, 공은 여전히 10 m/s예요. 승객 눈엔 공이 **9 m** 앞이에요. 길가에서 보면 ==공은 아무것도 안 했고, 버스가 느려졌을 뿐==이에요."}, {"title": "정리", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "정리", "size": 22}, {"id": "trL1", "type": "text", "x": 142.8, "y": 360, "label": "1", "tone": "gray", "size": 18}, {"id": "trL2", "type": "text", "x": 250.8, "y": 360, "label": "4", "tone": "gray", "size": 18}], "note": "승객 눈엔 공이 1 → 4 → 9 m로, 1초마다 1, 3, 5 m씩 더 멀어져요. 힘 없이 앞으로 가속하는 것처럼 보이죠. 가속한 건 공이 아니라 **승객이 탄 버스**예요. 그래서 버스 안은 관성 기준틀이 아니에요."}]}
```
:::

위는 길가에서 본 모습, 아래는 버스 안에서 본 모습이에요. 화살표 길이는 속도와 힘의 크기에 비례해요. 오른쪽 아래는 공이 받는 힘이에요. 위아래 두 힘이 같아서 알짜힘은 0이에요.

숫자로 따라가면 이래요.

```python
v_bus, v_ball, a_bus = 10.0, 10.0, -2.0   # m/s, m/s, m/s²
x_bus = x_ball = 0.0
print("t  버스 속도  버스 위치  공 위치  버스 안에서 본 공")
for t in range(4):
    print(f"{t}  {v_bus:6.1f}  {x_bus:8.1f}  {x_ball:6.1f}  {x_ball - x_bus:8.1f}")
    x_bus += v_bus * 1 + 0.5 * a_bus * 1 ** 2   # 버스: 1초에 2 m/s씩 느려져요
    v_bus += a_bus * 1
    x_ball += v_ball * 1                        # 공: 수평 힘 0 → 속도 그대로
```

실행 결과

```text
t  버스 속도  버스 위치  공 위치  버스 안에서 본 공
0    10.0       0.0     0.0       0.0
1     8.0       9.0    10.0       1.0
2     6.0      16.0    20.0       4.0
3     4.0      21.0    30.0       9.0
```

길가의 사람이 보면 공은 1법칙대로 10 m/s를 지켰을 뿐이에요. 느려진 건 버스예요. 승객이 보면 아무 힘도 없는데 공이 앞으로 굴러가요. 승객의 자리(감속하는 버스)는 관성 기준틀이 아니에요.

## 왜 이렇게 돼요?

1. 힘이 없을 때 물체가 "선다"고 하면, 어느 속도에서 서야 하는지 정할 기준이 없어요. 서 있는 것도 그저 속도 0일 뿐이에요.
2. 실험에서 마찰을 줄일수록(얼음, 에어 테이블) 물체는 더 오래, 더 고르게 가요. 마찰을 0으로 줄인 끝이 1법칙이에요. 갈릴레이가 경사면 사고 실험으로 보인 요지예요.
3. 그래서 "속도가 바뀌었다"를 보면 "어떤 알짜힘이 있었다"고 거꾸로 추론할 수 있어요. 힘을 찾는 출발점이 가속도예요.

## 이럴 땐 조심해요

- **"힘이 없다"와 "알짜힘이 0"은 달라요**: 책상 위 책은 중력과 책상이 떠받치는 힘을 둘 다 받아요. 둘의 합이 0이라 서 있을 뿐이에요.
- **가속하는 관찰자**: 버스나 회전하는 놀이기구 안에서는 1법칙이 겉보기에 깨져요. 이때 느끼는 "앞으로 쏠림"은 공이 받는 진짜 힘이 아니라, 관찰자가 감속한 결과예요.
- **방향만 바뀌어도 속도가 바뀐 거예요**: 같은 빠르기로 원을 돌면 방향이 바뀌니 1법칙의 "같은 속도"가 아니에요. 힘이 필요해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**1법칙 (관성)**

알짜힘이 0일 때만 말해요. 답은 "속도 그대로"예요. 서 있는 퍽과 2 m/s로 미끄러지는 퍽이 같은 경우예요.
:::
::: col
**2법칙 (F = ma)**

알짜힘이 0이 아닐 때 속도가 1초에 얼마나 바뀌는지 숫자로 정해요. 알짜힘에 0을 넣으면 1법칙과 같은 답이 나와요.
:::
::::

::: fold
**JavaScript를 안다면**

게임 루프에 속도를 바꾸는 줄(`vx += ax * dt`)이 있어도, 가속도 `ax`의 값이 0이면 속도는 영원히 그대로예요. 1법칙은 이 기본값을 정하고, 2법칙은 `ax` 자리에 "알짜힘 ÷ 질량"이 온다고 정해요.

```javascript
let x = 0, vx = 2;        // 퍽: 위치(m), 속도(m/s)
const ax = 0;             // 수평 힘이 없으니 가속도 0
for (let t = 1; t <= 3; t++) {
  vx += ax * 1;           // 속도를 바꾸는 줄: 가속도가 0이면 그대로
  x += vx * 1;
  console.log(t, x, vx);
}
```

실행 결과

```text
1 2 2
2 4 2
3 6 2
```
:::

## 스스로 확인해 봐요

::: check
"공을 위로 던지면 손의 힘이 다 떨어질 때까지 올라간다"는 설명에서 틀린 곳은 어디일까요?

손을 떠난 공은 손의 힘을 받지 않아요. 공이 올라가는 건 관성 때문이고, 중력이라는 힘이 속도를 계속 줄여서 결국 멈췄다가 내려와요.
:::

::: check
같은 빠르기로 달리는 기차 안에서 공을 가만히 떨어뜨리면 어디에 떨어질까요? 버스 장면과 무엇이 다른지 내 말로 설명해 보세요.

발밑 바로 아래에 떨어져요. 같은 빠르기로 달리는 기차는 관성 기준틀이라 공과 기차가 같은 수평 속도를 지켜요. 버스는 감속하는 중이라 공과 속도가 어긋났어요.
:::

::: check
승객이 보면 공은 1초마다 1, 3, 5 m씩 더 앞으로 가요. 승객 눈에 공의 가속도는 얼마로 보이고, 그 값은 무엇과 같을까요?

1초마다 2 m/s씩 빨라지는 모양이라 앞쪽으로 2 m/s²로 보여요. 버스가 느려지는 가속도(뒤쪽으로 2 m/s²)와 크기는 같고 방향만 반대예요. 공이 아니라 승객 쪽이 가속한 거예요.
:::
