---
{
  "title": "운동량과 충격량",
  "titleEn": "Linear Momentum · Impulse",
  "summary": "운동량은 질량 × 속도이고, 힘 × 작용 시간(충격량)만큼 운동량이 바뀌어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["momentum","impulse","collision"],
  "links": [
    {"to":"physics/newton-second","kind":"builds_on","reason":"뉴턴 2법칙 F = ma에 a = Δv/Δt를 넣고 양변에 Δt를 곱하면 F·Δt = m·Δv, 곧 충격량 = 운동량 변화가 돼요."},
    {"to":"physics/work-energy","kind":"contrasts","reason":"같은 힘을 시간으로 쌓으면 충격량(운동량 변화), 거리로 쌓으면 일(운동 에너지 변화)이에요. 운동량은 방향이 있어서 튕겨 나가는 공에서 변화가 두 배가 돼요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §9.1 Linear Momentum; §9.2 Impulse and Collisions","url":"https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

공을 받을 때 손을 뒤로 빼면 왜 덜 아플까요? 계란은 왜 쿠션 위에 떨어지면 안 깨질까요?

어느 경우든 공과 계란은 결국 멈춰요. 그럼 무엇이 달라졌을까요? 2법칙 F = ma로는 충돌 순간처럼 힘이 아주 짧고 복잡하게 변하는 상황을 다루기 어려워요. 운동량과 충격량은 "힘이 얼마나 컸나"와 "얼마나 오래 걸렸나"를 한 묶음으로 보게 해 줘요. 그러면 같은 결과(멈춤)를 내는 서로 다른 방법을 비교할 수 있어요.

## 이름부터 알고 가요

- **운동량(Linear Momentum)**: 질량(m)과 속도(v)의 곱이에요. 기호는 p이고 p = m·v예요. 방향이 있는 벡터이고, 단위는 kg·m/s예요.
- **충격량(Impulse)**: 평균 힘(F)과 힘이 작용한 시간(Δt)의 곱이에요. 기호는 J이고 J = F·Δt예요. 단위는 N·s이고, kg·m/s와 같아요.
- **충격량-운동량 정리(Impulse–Momentum Theorem)**: 물체가 받은 충격량은 운동량의 변화와 같아요. J = Δp = (나중 운동량) − (처음 운동량)이에요.
- **평균 힘(Average Force)**: 충돌 중 실제 힘은 순간마다 다르지만, 같은 충격량을 주는 일정한 힘으로 바꿔 생각한 값이에요.

비유하자면 "멈추기 위한 할부"예요. 갚아야 할 총액(운동량 변화)은 정해져 있고, 길게 나눠 낼수록 한 번에 내는 금액(힘)이 작아져요.

## 한 칸씩 따라가 봐요

0.5 kg 공이 10 m/s로 날아와요. 날아오는 방향을 +로 잡아요.

- 처음 운동량 p = 0.5 × 10 = 5 kg·m/s
- 목표: 공을 멈추기(p = 0). 필요한 운동량 변화 Δp = 0 − 5 = −5 kg·m/s

손을 뒤로 빼며 0.1초 동안 받으면 손은 평균 −50 N으로 공을 밀어요. 0.025초씩 끊어서 따라가 봐요.

::: sketch
```json
{"caption": "10 m/s로 날아온 0.5 kg 공 받기: 속도, 손의 힘, 운동량, 쌓이는 충격량", "kind": "frames", "width": 760, "height": 530, "frames": [{"title": "0 s", "add": [{"id": "pl", "type": "text", "x": 24, "y": 176, "label": "운동량 p", "size": 19}, {"id": "p0", "type": "line", "x": 360, "y": 160, "x2": 360, "y2": 192, "tone": "gray"}, {"id": "gl", "type": "text", "x": 24, "y": 252, "label": "힘 F (N)", "size": 19}, {"id": "ax", "type": "line", "x": 140, "y": 252, "x2": 560, "y2": 252, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 134.8, "y": 228, "label": "0", "tone": "gray", "size": 18}, {"id": "tk1", "type": "text", "x": 321.6, "y": 228, "label": "0.05", "tone": "gray", "size": 18}, {"id": "tk2", "type": "text", "x": 526.9, "y": 228, "label": "0.1 s", "tone": "gray", "size": 18}, {"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.000 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 340, "y": 74, "w": 60, "h": 60, "label": "손", "size": 20}, {"id": "ball", "type": "circle", "x": 324, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 324, "y": 58, "x2": 404, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 236.6, "y": 58, "label": "10 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 308, "y": 104, "x2": 283, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 215.3, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 200, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 570, "y": 176, "label": "5 kg·m/s", "size": 19}, {"id": "Fline", "type": "line", "x": 140, "y": 277, "x2": 540, "y2": 277, "tone": "gray"}, {"id": "FL", "type": "text", "x": 554, "y": 277, "label": "−50 N", "tone": "gray", "size": 18}], "note": "공이 손에 닿는 순간이에요. 운동량은 0.5 × 10 = **5 kg·m/s**예요. 손이 −50 N으로 밀기 시작해요. 아래 그래프는 아직 비어 있어요.", "guess": {"ask": "0.025초 뒤 운동량은?", "choices": ["4.5 kg·m/s", "3.75 kg·m/s", "2.5 kg·m/s"], "answer": ["3.75 kg·m/s"]}}, {"title": "0.025 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.025 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 427.5, "y": 74, "w": 60, "h": 60, "label": "손", "size": 20}, {"id": "ball", "type": "circle", "x": 411.5, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 411.5, "y": 58, "x2": 471.5, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 317.6, "y": 58, "label": "7.5 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 395.5, "y": 104, "x2": 370.5, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 302.8, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "start", "type": "line", "x": 340, "y": 134, "x2": 340, "y2": 154, "tone": "gray"}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 427.5, "y2": 144, "tone": "gray"}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 150, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 520, "y": 176, "label": "3.75 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 100, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "충격량 −1.25 N·s", "tone": "red", "size": 19}], "note": "0.025초 동안 −50 N을 받았어요. 충격량은 −50 × 0.025 = **−1.25 N·s**, 운동량은 5 − 1.25 = ==3.75 kg·m/s==예요. 빨간 넓이가 충격량이에요."}, {"title": "0.05 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.050 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 490, "y": 74, "w": 60, "h": 60, "label": "손", "size": 20}, {"id": "ball", "type": "circle", "x": 474, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 474, "y": 58, "x2": 514, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 399.3, "y": 58, "label": "5 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 458, "y": 104, "x2": 433, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 365.3, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 490, "y2": 144, "tone": "gray"}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 100, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 470, "y": 176, "label": "2.5 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 200, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "충격량 −2.5 N·s", "tone": "red", "size": 19}], "note": "충격량 −2.5 N·s, 운동량 **2.5 kg·m/s**, 속도 5 m/s예요. 넓이가 같은 폭씩 늘고, 운동량 막대가 같은 길이씩 줄어요.", "guess": {"ask": "0.075초의 운동량은?", "choices": ["1.25 kg·m/s", "1.875 kg·m/s", "0 kg·m/s"], "answer": ["1.25 kg·m/s"]}}, {"title": "0.075 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.075 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 527.5, "y": 74, "w": 60, "h": 60, "label": "손", "size": 20}, {"id": "ball", "type": "circle", "x": 511.5, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 511.5, "y": 58, "x2": 531.5, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 417.6, "y": 58, "label": "2.5 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 495.5, "y": 104, "x2": 470.5, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 402.8, "y": 104, "label": "−50 N", "tone": "red", "size": 19}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 527.5, "y2": 144, "tone": "gray"}, {"id": "pb", "type": "box", "x": 360, "y": 165, "w": 50, "h": 22, "fill": "hachure"}, {"id": "pv", "type": "text", "x": 420, "y": 176, "label": "1.25 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 300, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "충격량 −3.75 N·s", "tone": "red", "size": 19}], "note": "충격량 −3.75 N·s, 운동량 **1.25 kg·m/s**예요. 손은 공과 함께 계속 뒤로 물러나고 있어요."}, {"title": "0.1 s, 멈춤", "remove": ["v", "vL", "f", "fL", "pb"], "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "t = 0.100 s · 멈춤", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 540, "y": 74, "w": 60, "h": 60, "label": "손", "size": 20}, {"id": "ball", "type": "circle", "x": 524, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "give", "type": "arrow", "x": 340, "y": 144, "x2": 540, "y2": 144, "tone": "gray"}, {"id": "back", "type": "text", "x": 161.3, "y": 144, "label": "손이 0.5 m 물러남", "tone": "gray", "size": 18}, {"id": "pv", "type": "text", "x": 370, "y": 176, "label": "0 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 400, "h": 25, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 304, "label": "충격량 −5 N·s", "tone": "red", "size": 19}], "note": "0.1초에 운동량 **0**, 멈췄어요. 쌓인 충격량 ==−5 N·s==가 운동량 변화 0 − 5와 똑같아요. 그동안 손은 0.5 m 물러났어요.", "guess": {"ask": "손을 고정해 0.01초 만에 멈추면 평균 힘은?", "choices": ["−50 N", "−500 N", "−5,000 N"], "answer": ["−500 N"]}}, {"title": "손 고정", "remove": ["start", "give", "back", "Fline", "FL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "손을 고정하면: 0.01 s", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 360, "y": 74, "w": 60, "h": 60, "label": "손", "size": 20}, {"id": "ball", "type": "circle", "x": 344, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "f", "type": "arrow", "x": 328, "y": 104, "x2": 78, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 78, "y": 82, "label": "−500 N", "tone": "red", "size": 19}, {"id": "soft", "type": "box", "x": 140, "y": 252, "w": 400, "h": 25, "tone": "gray", "fill": "solid"}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 40, "h": 250, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 194, "y": 402, "label": "−500 N × 0.01 s = −5 N·s", "tone": "red", "size": 19}, {"id": "sL", "type": "text", "x": 200, "y": 298, "label": "−50 N × 0.1 s = −5 N·s", "tone": "gray", "size": 18}], "note": "손을 딱 고정하면 0.01초 만에 멈춰요. 같은 −5 N·s를 10분의 1 시간에 내야 해서 평균 힘이 **−500 N**이에요. 회색과 빨간 넓이가 ==같아요==. 키 큰 쪽이 아파요.", "guess": {"ask": "같은 빠르기로 튕겨 나가면 운동량 변화는?", "choices": ["0", "−5 kg·m/s", "−10 kg·m/s"], "answer": ["−10 kg·m/s"]}}, {"title": "튕겨 나가기", "remove": ["soft"], "add": [{"id": "title", "type": "text", "x": 24, "y": 26, "label": "튕겨 나가면", "tone": "red", "size": 22}, {"id": "hand", "type": "box", "x": 340, "y": 74, "w": 60, "h": 60, "label": "손", "size": 20}, {"id": "ball", "type": "circle", "x": 324, "y": 104, "r": 16, "tone": "blue", "fill": "solid"}, {"id": "v", "type": "arrow", "x": 324, "y": 58, "x2": 244, "y2": 58, "tone": "blue"}, {"id": "vL", "type": "text", "x": 156.6, "y": 58, "label": "10 m/s", "tone": "blue", "size": 19}, {"id": "f", "type": "arrow", "x": 308, "y": 104, "x2": 258, "y2": 104, "tone": "red"}, {"id": "fL", "type": "text", "x": 177.6, "y": 104, "label": "−100 N", "tone": "red", "size": 19}, {"id": "pb", "type": "box", "x": 160, "y": 165, "w": 200, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "pv", "type": "text", "x": 370, "y": 176, "label": "−5 kg·m/s", "tone": "red", "size": 19}, {"id": "was", "type": "text", "x": 510, "y": 176, "label": "← 5에서", "tone": "gray", "size": 18}, {"id": "area", "type": "box", "x": 140, "y": 252, "w": 400, "h": 50, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 150, "y": 328, "label": "충격량 −10 N·s", "tone": "red", "size": 19}, {"id": "sL", "type": "text", "x": 554, "y": 302, "label": "−100 N, 0.1 s", "tone": "gray", "size": 18}], "note": "같은 빠르기로 튕겨 나가면 운동량이 +5에서 **−5 kg·m/s**로 바뀌어요. 운동량 변화 ==−10 kg·m/s==, 멈추기의 두 배예요. 같은 0.1초라면 평균 힘도 −100 N으로 두 배예요."}]}
```
:::

위는 공과 손이에요(1 m가 400 px). 파란 화살표는 공의 속도, 빨간 화살표는 손이 공에 주는 힘이에요. 가운데 막대는 운동량이에요. 아래 그래프는 시간에 따른 힘이고, 색칠한 넓이가 지금까지 쌓인 충격량이에요.

```python
m, v0 = 0.5, 10.0                     # 공 질량(kg), 처음 속도(m/s)
for stop_time in (0.1, 0.01):         # 멈추는 데 걸린 시간(s)
    dp = m * 0 - m * v0               # 운동량 변화 = 나중 - 처음
    F = dp / stop_time                # 평균 힘 = 운동량 변화 ÷ 시간
    print(f"{stop_time} s 동안 멈춤: Δp = {dp} kg·m/s, 평균 힘 = {F:.0f} N")

F, dt, v = -50.0, 0.025, v0           # 0.1 s짜리 경우를 0.025 s씩 따라가기
for k in range(5):
    print(f"t = {k * dt:.3f} s: v = {v:4.1f} m/s, p = {m * v:4.2f} kg·m/s")
    v += F / m * dt                   # 충격량 F·dt 만큼 운동량이 바뀌어요
print("튕겨 나갈 때(10 m/s 반대로) Δp =", m * (-v0) - m * v0, "kg·m/s")
```

실행 결과

```text
0.1 s 동안 멈춤: Δp = -5.0 kg·m/s, 평균 힘 = -50 N
0.01 s 동안 멈춤: Δp = -5.0 kg·m/s, 평균 힘 = -500 N
t = 0.000 s: v = 10.0 m/s, p = 5.00 kg·m/s
t = 0.025 s: v =  7.5 m/s, p = 3.75 kg·m/s
t = 0.050 s: v =  5.0 m/s, p = 2.50 kg·m/s
t = 0.075 s: v =  2.5 m/s, p = 1.25 kg·m/s
t = 0.100 s: v =  0.0 m/s, p = 0.00 kg·m/s
튕겨 나갈 때(10 m/s 반대로) Δp = -10.0 kg·m/s
```

| 멈추는 방법 | 걸린 시간 | 운동량 변화 | 평균 힘의 크기 |
|---|---|---|---|
| 손을 뒤로 빼며 받기 | 0.1 s | −5 kg·m/s | **50 N** |
| 손을 딱 고정하고 받기 | 0.01 s | −5 kg·m/s | **500 N** |

결과(멈춤)도 충격량도 같아요. 시간이 10배 길면 평균 힘은 10분의 1이에요. 0.025초마다 운동량이 1.25 kg·m/s씩(50 N × 0.025 s) 줄어드는 게 충격량이 쌓이는 모습이에요.

## 왜 이렇게 돼요?

1. 2법칙 F = m·a에서 가속도는 a = Δv ÷ Δt예요.
2. 양변에 시간(Δt)을 곱하면 F·Δt = m·Δv = Δp예요. 질량이 일정하면 같은 식이에요.
3. 그래서 정해진 운동량 변화를 만들 때 힘과 시간은 반비례해요. 다치는 건 대개 힘의 크기 때문이라, 시간을 늘리면 덜 다쳐요.
4. 2법칙은 "힘 = 운동량이 바뀌는 빠르기(F = Δp ÷ Δt)"로도 쓸 수 있어요. 질량이 바뀌는 경우(로켓)는 F = ma 식이 아니라 운동량으로 따져야 해서, 이 꼴이 더 일반적이에요.

## 이럴 땐 조심해요

- **튕겨 나가면 두 배예요**: 공이 10 m/s로 반대로 튕겨 나가면 Δp = −5 − 5 = −10 kg·m/s예요(코드 마지막 줄). 멈추는 것보다 두 배의 충격량이 필요해요. 운동량이 벡터라서 생기는 일이에요.
- **평균 힘은 최대 힘이 아니에요**: 실제 충돌의 힘은 처음엔 작고 가운데서 가장 컸다가 줄어요. 최대 힘은 평균보다 커요.
- **시간만 늘린다고 다 되진 않아요**: 멈출 수 있는 거리가 정해져 있으면(차 안의 공간처럼) 늘릴 수 있는 시간에도 한계가 있어요. 위 공도 0.1초에 멈추려면 손이 0.5 m를 물러나야 해요(평균 5 m/s × 0.1 s).
- **운동량 0이 에너지 0은 아니에요**: 반대 방향으로 같은 운동량을 가진 두 물체의 합은 0이지만, 운동 에너지는 둘 다 양수예요.

## 비슷한 것과 견줘 봐요

같은 힘의 기록을 시간으로 쌓으면 충격량, 거리로 쌓으면 일이에요. 충격량은 방향을 가진 벡터라 튕기는 공에서 두 배가 되고, 일은 스칼라라서 운동 에너지가 처음과 같으면 0이에요(완전히 튕겨 나가면 운동 에너지 변화는 0).

## 스스로 확인해 봐요

::: check
60 kg 사람이 5 m/s로 달리다 벽에 부딪혀 0.05초 만에 멈췄어요. 평균 힘은 얼마일까요? 매트가 시간을 0.5초로 늘려 주면요?

Δp = 60 × 5 = 300 kg·m/s예요. 0.05초면 6,000 N, 0.5초면 600 N이에요.
:::

::: check
같은 공을 "받아서 멈추기"와 "같은 빠르기로 되받아치기" 중 손이 받는 충격량이 큰 쪽은 어디이고, 몇 배일까요?

되받아치기예요. 운동량이 +5에서 −5로 바뀌어 변화가 10 kg·m/s라서, 멈추기(5)의 두 배예요.
:::

::: check
에어백이 왜 덜 아프게 하는지, 충격량이라는 말을 써서 내 말로 설명해 보세요.

멈추는 데 필요한 충격량(운동량 변화)은 같아요. 에어백은 멈추는 시간을 늘려서, 같은 충격량을 더 작은 평균 힘으로 나눠 받게 해요.
:::
