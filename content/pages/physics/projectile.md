---
{
  "title": "포물선 운동",
  "titleEn": "Projectile Motion",
  "summary": "던진 물체는 가로로는 같은 속도로, 세로로는 자유 낙하로 따로 움직여요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["kinematics","vector","projectile"],
  "links": [
    {"to":"physics/free-fall","kind":"builds_on","reason":"포물선 운동의 세로 성분은 자유 낙하 표와 똑같아요. 옆으로 얼마나 빠르게 던졌든 같은 시간에 같은 높이만큼 떨어져요."},
    {"to":"physics/newton-first-inertia","kind":"related","reason":"가로 방향으로는 힘이 없어서 관성(뉴턴 1법칙) 때문에 가로 속도가 끝까지 그대로예요. 그래서 포물선 운동의 가로 거리는 속도 × 시간으로 끝나요."},
    {"to":"physics/gravitation","kind":"then","reason":"옆으로 충분히 빠르게 던지면 떨어지는 만큼 둥근 지면도 휘어 멀어져서 땅에 닿지 않아요. 포물선 운동을 끝까지 밀면 만유인력이 붙잡는 궤도 운동이 돼요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §4.3 Projectile Motion","url":"https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

옥상에서 공 하나는 옆으로 던지고, 하나는 그냥 놓아요. 어느 공이 먼저 땅에 닿을까요?

농구공, 물줄기, 대포알은 휘어진 길로 날아가요. 이 곡선을 한 번에 다루려면 어려워요. 그런데 움직임을 **가로**와 **세로** 두 방향으로 나누면, 각 방향은 이미 아는 쉬운 운동(같은 속도, 자유 낙하)이 돼요. "어려운 2차원 운동 = 쉬운 1차원 운동 두 개"라는 생각을 처음 배우는 자리예요.

## 이름부터 알고 가요

- **포물선 운동(Projectile Motion)**: 던져진 뒤 중력만 받으며 날아가는 운동이에요. 이 페이지에선 공기 저항을 무시해요.
- **포물체(Projectile)**: 그렇게 날아가는 물체예요.
- **궤적(Trajectory)**: 물체가 지나간 길이에요. 공기 저항이 없으면 포물선(Parabola) 모양이에요.
- **수평 성분과 수직 성분**: 속도를 가로와 세로로 나눈 몫이에요. 기호로 vₓ(브이 엑스), v_y(브이 와이)라고 써요.
- **수평 도달 거리(Range)**: 같은 높이로 다시 내려올 때까지 가로로 간 거리예요.
- **발사각(Launch Angle)**: 처음 속도가 수평선과 이루는 각도예요. 기호는 θ(세타)예요.
- **중력 가속도(g)**: 이 페이지에선 g = 9.8 m/s²를 써요.

비유하자면 그림자 두 개예요. 한낮 바닥에 비친 공의 그림자는 같은 빠르기로 미끄러지고, 옆 벽에 비친 그림자는 그냥 떨어지는 공처럼 움직여요.

## 한 칸씩 따라가 봐요

높이 19.6 m 옥상에서 공을 **수평으로 5 m/s**로 던져요. 아래쪽을 +로 잡아요. 처음 상태는 이래요.

- 가로 위치 0 m, 떨어진 거리 0 m
- vₓ = 5 m/s, v_y = 0 m/s
- 가로 가속도 0, 세로 가속도 9.8 m/s²(아래)

0.5초마다 두 방향에 따로 규칙을 써요. 가로는 "5 × 0.5 = 2.5 m씩 앞으로", 세로는 자유 낙하와 똑같아요. 비교하려고 옆에서 공 하나를 그냥 놓았어요.

::: sketch
```json
{"caption": "19.6 m 옥상에서 5 m/s로 옆으로 던진 공과 그냥 놓은 공, 0.5초 간격", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "t = 0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 0.0 s", "tone": "red", "size": 22}, {"id": "bld", "type": "box", "x": 40, "y": 80, "w": 77, "h": 313.6, "label": "19.6 m", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "ground", "type": "line", "x": 30, "y": 393.6, "x2": 360, "y2": 393.6}, {"id": "tk0", "type": "text", "x": 134.8, "y": 415.6, "label": "0", "tone": "gray", "size": 18}, {"id": "tk5", "type": "text", "x": 214.8, "y": 415.6, "label": "5", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 289.6, "y": 415.6, "label": "10 m", "tone": "gray", "size": 18}, {"id": "b0", "type": "circle", "x": 140, "y": 73, "r": 7, "tone": "red", "fill": "solid"}, {"id": "vh", "type": "text", "x": 410, "y": 80, "label": "속도 (m/s)", "tone": "gray", "size": 18}, {"id": "vx", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 132}, {"id": "vxl", "type": "text", "x": 490, "y": 132, "label": "vₓ 5", "size": 19}, {"id": "vyl", "type": "text", "x": 410, "y": 166, "label": "v_y 0", "tone": "red", "size": 19}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "빠르기 5.00 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "가로 0 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "떨어짐 0 m", "size": 19}], "note": "공이 손을 떠난 순간이에요. 가로 속도는 **5 m/s**, 세로 속도는 0이에요. 세로 가속도는 아래로 9.8 m/s²로 늘 같아요.", "guess": {"ask": "0.5초 뒤 가로로 간 거리는?", "choices": ["1.225 m", "2.5 m", "5 m"], "answer": ["2.5 m"]}}, {"title": "t = 0.5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 0.5 s", "tone": "red", "size": 22}, {"id": "b0", "type": "circle", "x": 140, "y": 73, "r": 7, "tone": "gray"}, {"id": "b1", "type": "circle", "x": 180, "y": 92.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 140, "y": 92.6, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 92.6, "x2": 170, "y2": 92.6, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 161.4, "tone": "red"}, {"id": "vyl", "type": "text", "x": 360, "y": 146.7, "label": "v_y 4.9", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 161.4, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "빠르기 7.00 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "가로 2.5 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "떨어짐 1.225 m", "size": 19}], "note": "가로로 5 × 0.5 = **2.5 m** 갔고, 세로로는 1.225 m 떨어졌어요. 그냥 놓은 공도 ==정확히 같은 높이==예요. 세로 속도만 4.9 m/s로 자랐어요.", "guess": {"ask": "1초일 때 vₓ는?", "choices": ["5 m/s", "9.8 m/s", "10 m/s"], "answer": ["5 m/s"]}}, {"title": "t = 1.0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.0 s", "tone": "red", "size": 22}, {"id": "b1", "type": "circle", "x": 180, "y": 92.6, "r": 7, "tone": "gray"}, {"id": "d1", "type": "circle", "x": 140, "y": 92.6, "r": 5, "tone": "gray"}, {"id": "b2", "type": "circle", "x": 220, "y": 151.4, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 140, "y": 151.4, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 151.4, "x2": 210, "y2": 151.4, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 190.8, "tone": "red"}, {"id": "vyl", "type": "text", "x": 360, "y": 161.4, "label": "v_y 9.8", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 190.8, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "빠르기 11.00 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "가로 5 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "떨어짐 4.9 m", "size": 19}], "note": "가로 **5 m**, 떨어짐 **4.9 m**예요. vₓ 화살표는 처음 그대로이고, v_y 화살표만 9.8 m/s로 길어졌어요. 그래서 합친 속도(파랑)가 점점 아래로 꺾여요.", "guess": {"ask": "1.5초일 때 두 공의 높이는?", "choices": ["던진 공이 높아요", "같아요", "놓은 공이 높아요"], "answer": ["같아요"]}}, {"title": "t = 1.5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.5 s", "tone": "red", "size": 22}, {"id": "b2", "type": "circle", "x": 220, "y": 151.4, "r": 7, "tone": "gray"}, {"id": "d2", "type": "circle", "x": 140, "y": 151.4, "r": 5, "tone": "gray"}, {"id": "b3", "type": "circle", "x": 260, "y": 249.4, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 140, "y": 249.4, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 249.4, "x2": 250, "y2": 249.4, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 220.2, "tone": "red"}, {"id": "vyl", "type": "text", "x": 347.3, "y": 176.1, "label": "v_y 14.7", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 220.2, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "빠르기 15.53 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "가로 7.5 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "떨어짐 11.025 m", "size": 19}], "note": "가로 7.5 m, 떨어짐 **11.025 m**예요. 0.5초마다 가로 간격은 2.5 m로 같은데, 세로 간격은 1.225 → 3.675 → 6.125 m로 벌어져요.", "guess": {"ask": "땅에 닿는 곳은 건물에서 몇 m?", "choices": ["7.5 m", "10 m", "19.6 m"], "answer": ["10 m"]}}, {"title": "t = 2.0 s, 땅", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 2.0 s", "tone": "red", "size": 22}, {"id": "b3", "type": "circle", "x": 260, "y": 249.4, "r": 7, "tone": "gray"}, {"id": "d3", "type": "circle", "x": 140, "y": 249.4, "r": 5, "tone": "gray"}, {"id": "b4", "type": "circle", "x": 300, "y": 386.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 140, "y": 386.6, "r": 5, "fill": "solid"}, {"id": "same", "type": "line", "x": 148, "y": 386.6, "x2": 290, "y2": 386.6, "tone": "gray"}, {"id": "vy", "type": "arrow", "x": 450, "y": 132, "x2": 450, "y2": 249.6, "tone": "red"}, {"id": "vyl", "type": "text", "x": 347.3, "y": 190.8, "label": "v_y 19.6", "tone": "red", "size": 19}, {"id": "vr", "type": "arrow", "x": 450, "y": 132, "x2": 480, "y2": 249.6, "tone": "blue"}, {"id": "sp", "type": "text", "x": 410, "y": 300, "label": "빠르기 20.23 m/s", "tone": "blue", "size": 19}, {"id": "px", "type": "text", "x": 410, "y": 340, "label": "가로 10 m", "size": 19}, {"id": "pf", "type": "text", "x": 410, "y": 372, "label": "떨어짐 19.6 m", "size": 19}], "note": "2초에 땅에 닿아요. 가로로 ==10 m== 간 자리예요. 그냥 놓은 공도 같은 순간에 닿아요. 빠르기는 √(5² + 19.6²) = **20.23 m/s**예요."}]}
```
:::

왼쪽은 실제 비율로 그린 공의 자리예요(빨강이 지금, 회색이 지난 자리). 건물 옆 공은 그냥 놓은 공이에요. 오른쪽은 지금 속도를 가로(vₓ)와 세로(v_y)로 나눈 화살표이고, 파란 화살표가 둘을 합친 실제 속도예요.

코드로 돌리면 이래요. 뒤쪽 세 줄은 평지에서 20 m/s로 비스듬히 던진 경우예요.

```python
import math

g, vx = 9.8, 5.0  # 중력 가속도(m/s²), 수평 속도(m/s)
for i in range(5):
    t = 0.5 * i
    x = vx * t                 # 수평: 속도 일정
    vy = g * t                 # 수직: 자유 낙하와 같음
    fall = 0.5 * g * t ** 2
    speed = math.hypot(vx, vy)
    print(f"t={t:.1f}  x={x:4.1f}  떨어짐={fall:6.3f}  vy={vy:5.2f}  빠르기={speed:5.2f}")

v0 = 20.0
for deg in (30, 45, 60):
    th = math.radians(deg)
    flight = 2 * v0 * math.sin(th) / g          # 올라갔다 내려오는 시간
    peak = (v0 * math.sin(th)) ** 2 / (2 * g)   # 꼭대기 높이
    reach = v0 * math.cos(th) * flight          # 그동안 수평으로 간 거리
    print(f"{deg}도: 비행 {flight:.2f} s, 꼭대기 {peak:.2f} m, 수평 거리 {reach:.2f} m")
```

실행 결과

```text
t=0.0  x= 0.0  떨어짐= 0.000  vy= 0.00  빠르기= 5.00
t=0.5  x= 2.5  떨어짐= 1.225  vy= 4.90  빠르기= 7.00
t=1.0  x= 5.0  떨어짐= 4.900  vy= 9.80  빠르기=11.00
t=1.5  x= 7.5  떨어짐=11.025  vy=14.70  빠르기=15.53
t=2.0  x=10.0  떨어짐=19.600  vy=19.60  빠르기=20.23
30도: 비행 2.04 s, 꼭대기 5.10 m, 수평 거리 35.35 m
45도: 비행 2.89 s, 꼭대기 10.20 m, 수평 거리 40.82 m
60도: 비행 3.53 s, 꼭대기 15.31 m, 수평 거리 35.35 m
```

2초에 땅에 닿고, 건물에서 10 m 떨어진 곳에 떨어져요. 가로 속도(vₓ)는 한 번도 바뀌지 않았어요.

비스듬히 위로 던지면 세로 속도가 위쪽에서 시작해요. 처음 빠르기를 v₀(브이 제로)라고 하면 세로 성분은 v₀·sinθ, 가로 성분은 v₀·cosθ예요. 세로 속도가 0이 되는 꼭대기까지 v₀·sinθ ÷ g초가 걸리고, 내려오는 데 같은 시간이 걸려요.

::: sketch
```json
{"caption": "평지에서 20 m/s로 45°, 30°, 60°로 던진 궤적과 꼭대기 높이, 수평 거리", "kind": "frames", "width": 720, "height": 400, "frames": [{"title": "45°로 던지기", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "45°, 20 m/s로 던지기", "tone": "red", "size": 22}, {"id": "ground", "type": "line", "x": 30, "y": 330, "x2": 690, "y2": 330}, {"id": "tk0", "type": "text", "x": 44.8, "y": 352, "label": "0", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 169.6, "y": 352, "label": "10", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 299.6, "y": 352, "label": "20", "tone": "gray", "size": 18}, {"id": "tk30", "type": "text", "x": 429.6, "y": 352, "label": "30", "tone": "gray", "size": 18}, {"id": "tk40", "type": "text", "x": 559.6, "y": 352, "label": "40 m", "tone": "gray", "size": 18}, {"id": "ap0", "type": "circle", "x": 50, "y": 330, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "v0", "type": "arrow", "x": 50, "y": 330, "x2": 134.9, "y2": 245.1, "tone": "red"}, {"id": "v0l", "type": "text", "x": 144.9, "y": 245.1, "label": "20 m/s", "tone": "red", "size": 19}, {"id": "c1", "type": "text", "x": 300, "y": 120, "label": "vₓ = 20 × cos45° = 14.14 m/s", "size": 19}, {"id": "c2", "type": "text", "x": 300, "y": 152, "label": "v_y = 20 × sin45° = 14.14 m/s", "size": 19}], "note": "처음 속도 20 m/s를 가로와 세로로 나눠요. 45°라서 둘 다 **14.14 m/s**예요. 이번엔 세로 속도가 위쪽으로 시작해요.", "guess": {"ask": "꼭대기에 닿는 시각은?", "choices": ["1.02 s", "1.44 s", "2.04 s"], "answer": ["1.44 s"]}}, {"title": "올라가는 중", "remove": ["v0", "v0l"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.0 s, 올라가는 중", "tone": "red", "size": 22}, {"id": "ap1", "type": "circle", "x": 96, "y": 288, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al1", "type": "line", "x": 50, "y": 330, "x2": 96, "y2": 288, "tone": "blue"}, {"id": "ap2", "type": "circle", "x": 141.9, "y": 254, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al2", "type": "line", "x": 96, "y": 288, "x2": 141.9, "y2": 254, "tone": "blue"}, {"id": "ap3", "type": "circle", "x": 187.9, "y": 227.9, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al3", "type": "line", "x": 141.9, "y": 254, "x2": 187.9, "y2": 227.9, "tone": "blue"}, {"id": "ap4", "type": "circle", "x": 233.8, "y": 209.9, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al4", "type": "line", "x": 187.9, "y": 227.9, "x2": 233.8, "y2": 209.9, "tone": "blue"}, {"id": "now", "type": "circle", "x": 233.8, "y": 209.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "c1", "type": "text", "x": 300, "y": 120, "label": "높이 9.24 m", "size": 19}, {"id": "c2", "type": "text", "x": 300, "y": 152, "label": "v_y = 14.14 − 9.8 × 1 = 4.34 m/s", "size": 19}], "note": "1초 뒤 세로 속도는 9.8 m/s만큼 줄어 **4.34 m/s**예요. 아직 올라가지만 점 사이가 점점 좁아져요.", "guess": {"ask": "꼭대기에서 세로 속도는?", "choices": ["0 m/s", "9.8 m/s", "14.14 m/s"], "answer": ["0 m/s"]}}, {"title": "꼭대기", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 1.44 s, 꼭대기", "tone": "red", "size": 22}, {"id": "ap5", "type": "circle", "x": 279.8, "y": 199.7, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al5", "type": "line", "x": 233.8, "y": 209.9, "x2": 279.8, "y2": 199.7, "tone": "blue"}, {"id": "toTop", "type": "line", "x": 279.8, "y": 199.7, "x2": 315.3, "y2": 197.3, "tone": "blue"}, {"id": "now", "type": "circle", "x": 315.3, "y": 197.3, "r": 7, "tone": "red", "fill": "solid"}, {"id": "vt", "type": "arrow", "x": 325.3, "y": 197.3, "x2": 367.7, "y2": 197.3, "tone": "red"}, {"id": "c1", "type": "text", "x": 300, "y": 120, "label": "꼭대기 10.20 m  (v_y = 0)", "size": 19}, {"id": "c2", "type": "text", "x": 300, "y": 152, "label": "가로 속도 14.14 m/s 그대로", "size": 19}], "note": "세로 속도가 0이 되는 **1.44초**에 꼭대기예요. 높이는 14.14² ÷ (2 × 9.8) = ==10.20 m==예요. 가로 속도만 남아 수평으로 움직여요."}, {"title": "땅에 닿음", "remove": ["toTop", "now", "vt", "c1", "c2"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "t = 2.89 s, 땅", "tone": "red", "size": 22}, {"id": "ap6", "type": "circle", "x": 325.8, "y": 197.6, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al6", "type": "line", "x": 279.8, "y": 199.7, "x2": 325.8, "y2": 197.6, "tone": "blue"}, {"id": "ap7", "type": "circle", "x": 371.7, "y": 203.3, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al7", "type": "line", "x": 325.8, "y": 197.6, "x2": 371.7, "y2": 203.3, "tone": "blue"}, {"id": "ap8", "type": "circle", "x": 417.7, "y": 217.1, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al8", "type": "line", "x": 371.7, "y": 203.3, "x2": 417.7, "y2": 217.1, "tone": "blue"}, {"id": "ap9", "type": "circle", "x": 463.7, "y": 238.8, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al9", "type": "line", "x": 417.7, "y": 217.1, "x2": 463.7, "y2": 238.8, "tone": "blue"}, {"id": "ap10", "type": "circle", "x": 509.6, "y": 268.5, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al10", "type": "line", "x": 463.7, "y": 238.8, "x2": 509.6, "y2": 268.5, "tone": "blue"}, {"id": "ap11", "type": "circle", "x": 555.6, "y": 306.1, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al11", "type": "line", "x": 509.6, "y": 268.5, "x2": 555.6, "y2": 306.1, "tone": "blue"}, {"id": "ap12", "type": "circle", "x": 580.6, "y": 330, "r": 3, "tone": "blue", "fill": "solid"}, {"id": "al12", "type": "line", "x": 555.6, "y": 306.1, "x2": 580.6, "y2": 330, "tone": "blue"}, {"id": "r45", "type": "text", "x": 350, "y": 64, "label": "45°: 꼭대기 10.20 m, 거리 40.82 m", "tone": "blue", "size": 19}, {"id": "land", "type": "circle", "x": 580.6, "y": 330, "r": 7, "tone": "red", "fill": "solid"}], "note": "올라간 시간만큼 내려와서 **2.89초**에 땅에 닿아요. 그동안 가로로 14.14 × 2.89 = ==40.82 m==를 갔어요.", "guess": {"ask": "30°로 던지면 45°보다?", "choices": ["멀리 가요", "같아요", "짧게 가요"], "answer": ["짧게 가요"]}}, {"title": "30°", "remove": ["land"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "30°로 던지면", "size": 22}, {"id": "bp0", "type": "circle", "x": 50, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bp1", "type": "circle", "x": 106.3, "y": 301.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl1", "type": "line", "x": 50, "y": 330, "x2": 106.3, "y2": 301.5, "tone": "red"}, {"id": "bp2", "type": "circle", "x": 162.6, "y": 280.9, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl2", "type": "line", "x": 106.3, "y": 301.5, "x2": 162.6, "y2": 280.9, "tone": "red"}, {"id": "bp3", "type": "circle", "x": 218.9, "y": 268.3, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl3", "type": "line", "x": 162.6, "y": 280.9, "x2": 218.9, "y2": 268.3, "tone": "red"}, {"id": "bp4", "type": "circle", "x": 275.2, "y": 263.7, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl4", "type": "line", "x": 218.9, "y": 268.3, "x2": 275.2, "y2": 263.7, "tone": "red"}, {"id": "bp5", "type": "circle", "x": 331.5, "y": 267, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl5", "type": "line", "x": 275.2, "y": 263.7, "x2": 331.5, "y2": 267, "tone": "red"}, {"id": "bp6", "type": "circle", "x": 387.7, "y": 278.3, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl6", "type": "line", "x": 331.5, "y": 267, "x2": 387.7, "y2": 278.3, "tone": "red"}, {"id": "bp7", "type": "circle", "x": 444, "y": 297.6, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl7", "type": "line", "x": 387.7, "y": 278.3, "x2": 444, "y2": 297.6, "tone": "red"}, {"id": "bp8", "type": "circle", "x": 500.3, "y": 324.8, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl8", "type": "line", "x": 444, "y": 297.6, "x2": 500.3, "y2": 324.8, "tone": "red"}, {"id": "bp9", "type": "circle", "x": 509.5, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "bl9", "type": "line", "x": 500.3, "y": 324.8, "x2": 509.5, "y2": 330, "tone": "red"}, {"id": "r30", "type": "text", "x": 350, "y": 94, "label": "30°: 꼭대기 5.10 m, 거리 35.35 m", "tone": "red", "size": 19}], "note": "30°는 세로 몫이 작아 꼭대기가 **5.10 m**, 나는 시간이 2.04초로 짧아요. 가로는 빠르지만 거리는 35.35 m로 45°보다 짧아요.", "guess": {"ask": "60°로 던지면 30°와 비교해 거리는?", "choices": ["더 멀리", "같아요", "더 짧게"], "answer": ["같아요"]}}, {"title": "60°", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "60°로 던지면", "size": 22}, {"id": "bp0", "type": "circle", "x": 50, "y": 330, "r": 3, "fill": "solid"}, {"id": "bp1", "type": "circle", "x": 106.3, "y": 301.5, "r": 3, "fill": "solid"}, {"id": "bl1", "type": "line", "x": 50, "y": 330, "x2": 106.3, "y2": 301.5}, {"id": "bp2", "type": "circle", "x": 162.6, "y": 280.9, "r": 3, "fill": "solid"}, {"id": "bl2", "type": "line", "x": 106.3, "y": 301.5, "x2": 162.6, "y2": 280.9}, {"id": "bp3", "type": "circle", "x": 218.9, "y": 268.3, "r": 3, "fill": "solid"}, {"id": "bl3", "type": "line", "x": 162.6, "y": 280.9, "x2": 218.9, "y2": 268.3}, {"id": "bp4", "type": "circle", "x": 275.2, "y": 263.7, "r": 3, "fill": "solid"}, {"id": "bl4", "type": "line", "x": 218.9, "y": 268.3, "x2": 275.2, "y2": 263.7}, {"id": "bp5", "type": "circle", "x": 331.5, "y": 267, "r": 3, "fill": "solid"}, {"id": "bl5", "type": "line", "x": 275.2, "y": 263.7, "x2": 331.5, "y2": 267}, {"id": "bp6", "type": "circle", "x": 387.7, "y": 278.3, "r": 3, "fill": "solid"}, {"id": "bl6", "type": "line", "x": 331.5, "y": 267, "x2": 387.7, "y2": 278.3}, {"id": "bp7", "type": "circle", "x": 444, "y": 297.6, "r": 3, "fill": "solid"}, {"id": "bl7", "type": "line", "x": 387.7, "y": 278.3, "x2": 444, "y2": 297.6}, {"id": "bp8", "type": "circle", "x": 500.3, "y": 324.8, "r": 3, "fill": "solid"}, {"id": "bl8", "type": "line", "x": 444, "y": 297.6, "x2": 500.3, "y2": 324.8}, {"id": "bp9", "type": "circle", "x": 509.5, "y": 330, "r": 3, "fill": "solid"}, {"id": "bl9", "type": "line", "x": 500.3, "y": 324.8, "x2": 509.5, "y2": 330}, {"id": "r30", "type": "text", "x": 350, "y": 94, "label": "30°: 꼭대기 5.10 m, 거리 35.35 m", "size": 19}, {"id": "cp0", "type": "circle", "x": 50, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cp1", "type": "circle", "x": 82.5, "y": 277.7, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl1", "type": "line", "x": 50, "y": 330, "x2": 82.5, "y2": 277.7, "tone": "red"}, {"id": "cp2", "type": "circle", "x": 115, "y": 233.3, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl2", "type": "line", "x": 82.5, "y": 277.7, "x2": 115, "y2": 233.3, "tone": "red"}, {"id": "cp3", "type": "circle", "x": 147.5, "y": 197, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl3", "type": "line", "x": 115, "y": 233.3, "x2": 147.5, "y2": 197, "tone": "red"}, {"id": "cp4", "type": "circle", "x": 180, "y": 168.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl4", "type": "line", "x": 147.5, "y": 197, "x2": 180, "y2": 168.5, "tone": "red"}, {"id": "cp5", "type": "circle", "x": 212.5, "y": 148.1, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl5", "type": "line", "x": 180, "y": 168.5, "x2": 212.5, "y2": 148.1, "tone": "red"}, {"id": "cp6", "type": "circle", "x": 245, "y": 135.6, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl6", "type": "line", "x": 212.5, "y": 148.1, "x2": 245, "y2": 135.6, "tone": "red"}, {"id": "cp7", "type": "circle", "x": 277.5, "y": 131, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl7", "type": "line", "x": 245, "y": 135.6, "x2": 277.5, "y2": 131, "tone": "red"}, {"id": "cp8", "type": "circle", "x": 310, "y": 134.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl8", "type": "line", "x": 277.5, "y": 131, "x2": 310, "y2": 134.5, "tone": "red"}, {"id": "cp9", "type": "circle", "x": 342.5, "y": 145.9, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl9", "type": "line", "x": 310, "y": 134.5, "x2": 342.5, "y2": 145.9, "tone": "red"}, {"id": "cp10", "type": "circle", "x": 375, "y": 165.2, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl10", "type": "line", "x": 342.5, "y": 145.9, "x2": 375, "y2": 165.2, "tone": "red"}, {"id": "cp11", "type": "circle", "x": 407.5, "y": 192.5, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl11", "type": "line", "x": 375, "y": 165.2, "x2": 407.5, "y2": 192.5, "tone": "red"}, {"id": "cp12", "type": "circle", "x": 440, "y": 227.8, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl12", "type": "line", "x": 407.5, "y": 192.5, "x2": 440, "y2": 227.8, "tone": "red"}, {"id": "cp13", "type": "circle", "x": 472.5, "y": 271, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl13", "type": "line", "x": 440, "y": 227.8, "x2": 472.5, "y2": 271, "tone": "red"}, {"id": "cp14", "type": "circle", "x": 505, "y": 322.2, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl14", "type": "line", "x": 472.5, "y": 271, "x2": 505, "y2": 322.2, "tone": "red"}, {"id": "cp15", "type": "circle", "x": 509.5, "y": 330, "r": 3, "tone": "red", "fill": "solid"}, {"id": "cl15", "type": "line", "x": 505, "y": 322.2, "x2": 509.5, "y2": 330, "tone": "red"}, {"id": "r60", "type": "text", "x": 350, "y": 124, "label": "60°: 꼭대기 15.31 m, 거리 35.35 m", "tone": "red", "size": 19}], "note": "60°는 높이 올라가(꼭대기 **15.31 m**) 오래 날지만 가로 속도가 느려요. 거리는 ==35.35 m==로 30°와 똑같아요. 45°가 가장 멀리 가요."}]}
```
:::

세 궤적 모두 같은 비율(가로와 세로 1 m가 같은 길이)로 그렸어요. 점은 0.25초 간격이에요.

## 왜 이렇게 돼요?

1. 중력은 아래로만 당겨요. 가로 방향엔 힘이 없으니 가로 속도는 그대로예요(관성).
2. 세로 운동은 가로 속도를 몰라요. 그래서 옆으로 던진 공과 그냥 놓은 공은 **같은 순간에 같은 높이**에 있어요.
3. 두 방향을 잇는 건 같은 시간 t 하나뿐이에요. "얼마나 오래 나는가"는 세로가 정하고, "그동안 얼마나 가는가"는 가로가 정해요.
4. 각도를 키우면 오래 날지만 가로 속도가 줄어요. 둘의 곱이 가장 큰 곳이 45°예요. 30°와 60°처럼 45°에서 같은 만큼 떨어진 두 각은 sin 2θ 값이 같아서 같은 거리를 가요.

## 이럴 땐 조심해요

- **공기 저항**: 실제 공은 가로 속도도 줄고, 궤적이 뒤쪽에서 짧게 꺾여요. 가장 멀리 가는 각도도 45°보다 작아지는 경우가 많아요.
- **출발 높이와 도착 높이가 다르면**: 45° 규칙과 "30° = 60°" 대칭은 같은 높이로 내려올 때만 맞아요. 옥상 예처럼 높이가 다르면 시간부터 다시 구해요.
- **아주 먼 거리**: 지구가 둥글고 중력의 방향이 바뀌어서 포물선 근사가 깨져요. 충분히 빠르면 떨어지면서도 땅에 닿지 않는 궤도가 돼요.

## 비슷한 것과 견줘 봐요

자유 낙하 페이지의 표와 위 표의 "떨어짐" 칸이 똑같아요. 바뀐 건 가로 위치 칸이 하나 더 생긴 것뿐이에요. 2차원 계산은 1차원 계산을 축마다 한 번씩 하는 거예요.

::: fold
**JavaScript를 안다면**

게임 루프에서도 축을 나눠 고쳐요. 0.5초 간격으로 돌려도 위 표와 같은 값이 나와요. 세로에 "평균 속도 × 시간"을 쓰도록 ½·g·dt²를 더했기 때문이에요.

```javascript
const g = 9.8, vx = 5, dt = 0.5;
let t = 0, x = 0, y = 0, vy = 0;           // y: 떨어진 거리(아래가 +)
while (t < 2) {
  x += vx * dt;                            // 가로: 속도 그대로
  y += vy * dt + 0.5 * g * dt * dt;        // 세로: 자유 낙하
  vy += g * dt;
  t += dt;
  console.log(t.toFixed(1), x.toFixed(1), y.toFixed(3), vy.toFixed(1));
}
```

실행 결과

```text
0.5 2.5 1.225 4.9
1.0 5.0 4.900 9.8
1.5 7.5 11.025 14.7
2.0 10.0 19.600 19.6
```
:::

## 스스로 확인해 봐요

::: check
옥상에서 공 하나는 수평으로 10 m/s로 던지고, 하나는 그냥 놓았어요. 어느 쪽이 먼저 땅에 닿을까요?

동시에 닿아요. 세로 운동은 가로 속도와 상관없고, 둘 다 처음 세로 속도가 0이기 때문이에요.
:::

::: check
옥상 예에서 가로 속도를 10 m/s로 바꾸면 나는 시간과 떨어지는 지점은 어떻게 바뀔까요?

나는 시간은 그대로 2초예요(높이가 같으니까요). 떨어지는 지점은 10 × 2 = 20 m로 두 배가 돼요.
:::

::: check
평지에서 같은 빠르기로 던질 때, 20°와 같은 거리를 가는 각도는 몇 도일까요? 꼭대기 높이도 같을까요?

70°예요. sin(2 × 20°) = sin 40°와 sin(2 × 70°) = sin 140°가 같아요. 꼭대기 높이는 달라요. 70°가 훨씬 높이 올라가요.
:::
