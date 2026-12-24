---
{
  "title": "에어백은 왜 덜 아플까",
  "titleEn": "Why Airbags Hurt Less: Impulse and Stopping Time",
  "summary": "멈추는 데 필요한 운동량 변화는 같고, 에어백은 그걸 긴 시간과 거리에 나눠 평균 힘을 줄여요",
  "kind": "case",
  "difficulty": 1,
  "tags": ["impulse","momentum","safety"],
  "links": [
    {"to":"physics/momentum-impulse","kind":"builds_on","reason":"충격량 = 평균 힘 × 시간 = 운동량 변화예요. 멈추는 데 필요한 운동량 변화가 정해져 있으니, 에어백이 시간을 늘리면 평균 힘이 줄어드는 까닭을 충격량에서 바로 읽을 수 있어요."},
    {"to":"physics/work-energy","kind":"related","reason":"같은 충돌을 거리로 보면 평균 힘 × 멈추는 거리 = 운동 에너지예요. 일과 에너지의 셈법으로도 멈추는 거리를 5 cm에서 30 cm로 늘리면 평균 힘이 6분의 1이 된다는 같은 답이 나와요."},
    {"to":"physics/newton-third","kind":"related","reason":"에어백이 몸을 미는 힘의 짝은 몸이 에어백을 미는 힘이에요. 뉴턴 3법칙에 따라 짝의 크기는 같으니, 몸을 지키려면 그 힘 자체를 작게 만드는 수밖에 없어요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §9.2 Impulse and Collisions (Figure 9.9 airbag and seatbelt example)","url":"https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §3.4 Motion with Constant Acceleration","url":"https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

차가 벽에 부딪혀 멈추면 탄 사람도 결국 멈춰야 해요. 에어백이 있든 없든 "50 km/h에서 0으로"라는 결과는 같아요. 그런데 왜 에어백이 있으면 덜 다칠까요?

이 사례는 충격량과 운동량의 관계가 사람을 지키는 방식을 보여 줘요. 같은 원리가 헬멧, 운동화 밑창, 낙법, 포장재에도 쓰여요. OpenStax §9.2의 예제도 같은 눈으로 봐요. 충돌에서 운전자가 실제로 부딪히는 건 건물이 아니라 안전띠와 에어백이라는 거예요.

## 이름부터 알고 가요

- **운동량(Momentum)**: 질량 × 속도예요. 기호는 p, 단위는 kg·m/s예요.
- **충격량(Impulse)**: 평균 힘 × 힘이 작용한 시간이에요. J = F·Δt이고, 단위 N·s는 kg·m/s와 같아요. 받은 충격량은 운동량 변화와 같아요.
- **감속도(Deceleration)**: 속도가 줄어드는 가속도의 크기예요. 몸에 걸리는 평균 힘은 질량 × 감속도예요.
- **멈추는 거리(Stopping Distance)**: 몸이 속도 0이 될 때까지 앞으로 더 가는 거리예요.

갚아야 할 빚(운동량 833.3 kg·m/s)이 정해져 있다고 생각해 보세요. 한 번에 몰아 갚으면 큰돈(힘)이 한꺼번에 나가고, 길게 나눠 갚으면 한 번에 내는 돈이 작아져요.

## 한 칸씩 따라가 봐요

처음 상태예요. 몸통 질량 60 kg이 50 km/h(약 13.89 m/s)로 앞으로 가고 있어요. 운동량은 60 × 13.89 ≈ 833.3 kg·m/s예요. 멈추는 거리는 핸들에 바로 부딪히면 5 cm, 안전띠와 에어백이 받아 주면 30 cm라고 **가정**할게요(실제 값은 차와 충돌 조건마다 달라서 충돌 시험 자료로 확인해야 해요). 감속은 일정하다고 단순하게 봐요.

사건은 시간 순서대로 이렇게 흘러가요. 차가 멈추기 시작하는 순간(0 ms) 몸은 그대로 앞으로 가요. 곧 안전띠와 부푼 에어백이 몸을 받아, 몸은 30 cm를 더 가는 동안 고르게 느려져요. 10 ms(밀리초, 1000분의 1초)마다 따라가 볼게요.

::: sketch
```json
{"caption": "50 km/h로 가던 60 kg 몸통이 안전띠와 에어백에 30 cm 동안 멈추는 과정과, 핸들에 5 cm 만에 멈출 때", "kind": "frames", "width": 840, "height": 530, "frames": [{"title": "0 ms", "add": [{"id": "gax", "type": "line", "x": 140, "y": 480, "x2": 600, "y2": 480, "tone": "gray"}, {"id": "gay", "type": "line", "x": 140, "y": 480, "x2": 140, "y2": 242.5, "tone": "gray"}, {"id": "gl", "type": "text", "x": 24, "y": 360, "label": "힘 (kN)", "size": 19}, {"id": "tk0", "type": "text", "x": 134.8, "y": 500, "label": "0", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 229.6, "y": 500, "label": "10", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 329.6, "y": 500, "label": "20", "tone": "gray", "size": 18}, {"id": "tk30", "type": "text", "x": 429.6, "y": 500, "label": "30", "tone": "gray", "size": 18}, {"id": "tk40", "type": "text", "x": 529.6, "y": 500, "label": "40 ms", "tone": "gray", "size": 18}, {"id": "pN", "type": "text", "x": 24, "y": 214, "label": "운동량", "size": 19}, {"id": "wheel", "type": "line", "x": 640, "y": 64, "x2": 640, "y2": 174}, {"id": "wheelL", "type": "text", "x": 652, "y": 164, "label": "핸들", "size": 19}, {"id": "body", "type": "box", "x": 168, "y": 84, "w": 132, "h": 70, "label": "몸통 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 300, "y": 78, "w": 340, "h": 82, "label": "에어백", "fill": "hachure", "size": 19}, {"id": "start", "type": "line", "x": 300, "y": 162, "x2": 300, "y2": 180, "tone": "gray"}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "0 ms", "tone": "red", "size": 22}, {"id": "v", "type": "arrow", "x": 168, "y": 52, "x2": 334.7, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 344.7, "y": 52, "label": "13.89 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 250, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 414, "y": 214, "label": "833.3 kg·m/s", "size": 19}, {"id": "Fl", "type": "line", "x": 140, "y": 441.4, "x2": 572, "y2": 441.4, "tone": "gray"}, {"id": "FL", "type": "text", "x": 586, "y": 441.4, "label": "19.3 kN", "tone": "gray", "size": 18}], "note": "차가 멈추기 시작한 순간이에요. 몸통은 아직 **13.89 m/s**로 앞으로 가고, 운동량은 60 × 13.89 ≈ 833.3 kg·m/s예요. 빗금 친 칸이 에어백이에요.", "guess": {"ask": "10 ms 뒤 몸통의 속도는?", "choices": ["13.89 m/s", "10.67 m/s", "6.94 m/s"], "answer": ["10.67 m/s"]}}, {"title": "10 ms", "add": [{"id": "body", "type": "box", "x": 290.8, "y": 84, "w": 132, "h": 70, "label": "몸통 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 422.8, "y": 78, "w": 217.2, "h": 82, "label": "에어백", "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "10 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 422.8, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "12.3 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 290.8, "y": 52, "x2": 418.9, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 428.9, "y": 52, "label": "10.67 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 192.1, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 356.1, "y": 214, "label": "640.4 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 100, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "충격량 192.9 N·s", "tone": "red", "size": 19}], "note": "10 ms 동안 평균 19.3 kN으로 밀렸어요. 받은 충격량 19.3 kN × 10 ms ≈ **192.9 N·s**만큼 운동량이 줄어 ==640.4 kg·m/s==예요. 몸은 12.3 cm 갔어요."}, {"title": "20 ms", "add": [{"id": "body", "type": "box", "x": 381.5, "y": 84, "w": 132, "h": 70, "label": "몸통 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 513.5, "y": 78, "w": 126.5, "h": 82, "label": "에어백", "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "20 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 513.5, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "21.3 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 381.5, "y": 52, "x2": 471, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 481, "y": 52, "label": "7.46 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 134.3, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 298.3, "y": 214, "label": "447.5 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 200, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "충격량 385.8 N·s", "tone": "red", "size": 19}], "note": "20 ms에 속도 7.46 m/s, 운동량 **447.5**예요. 빨간 넓이가 같은 폭씩 늘고, 운동량 막대는 같은 길이씩 줄어요.", "guess": {"ask": "30 ms까지 받은 충격량은?", "choices": ["578.7 N·s", "640.4 N·s", "833.3 N·s"], "answer": ["578.7 N·s"]}}, {"title": "30 ms", "add": [{"id": "body", "type": "box", "x": 440, "y": 84, "w": 132, "h": 70, "label": "몸통 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 572, "y": 78, "w": 68, "h": 82, "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "30 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 572, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "27.2 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 440, "y": 52, "x2": 490.9, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 500.9, "y": 52, "label": "4.24 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 76.4, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 240.4, "y": 214, "label": "254.6 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 300, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "충격량 578.7 N·s", "tone": "red", "size": 19}], "note": "30 ms에 받은 충격량은 **578.7 N·s**, 남은 운동량 254.6이에요. 에어백이 눌리는 만큼 몸은 27.2 cm 앞으로 왔어요."}, {"title": "40 ms", "add": [{"id": "body", "type": "box", "x": 466.4, "y": 84, "w": 132, "h": 70, "label": "몸통 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 598.4, "y": 78, "w": 41.6, "h": 82, "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "40 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 598.4, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "29.8 cm", "tone": "gray", "size": 18}, {"id": "v", "type": "arrow", "x": 466.4, "y": 52, "x2": 478.7, "y2": 52, "tone": "blue"}, {"id": "vL", "type": "text", "x": 488.7, "y": 52, "label": "1.03 m/s", "tone": "blue", "size": 20}, {"id": "pB", "type": "box", "x": 152, "y": 202, "w": 18.5, "h": 24, "fill": "hachure"}, {"id": "pV", "type": "text", "x": 182.5, "y": 214, "label": "61.7 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 400, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "충격량 771.6 N·s", "tone": "red", "size": 19}], "note": "40 ms에 속도 1.03 m/s, 거의 다 멈췄어요. 받은 충격량 **771.6 N·s**, 몸은 29.8 cm 왔어요.", "guess": {"ask": "언제 완전히 멈출까요?", "choices": ["40.0 ms", "43.2 ms", "50.0 ms"], "answer": ["43.2 ms"]}}, {"title": "43.2 ms 멈춤", "remove": ["v", "pB"], "add": [{"id": "body", "type": "box", "x": 468, "y": 84, "w": 132, "h": 70, "label": "몸통 60 kg", "size": 18}, {"id": "bag", "type": "box", "x": 600, "y": 78, "w": 40, "h": 82, "fill": "hachure", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "43.2 ms", "tone": "red", "size": 22}, {"id": "moved", "type": "arrow", "x": 300, "y": 171, "x2": 600, "y2": 171, "tone": "gray"}, {"id": "movedL", "type": "text", "x": 210.4, "y": 171, "label": "30.0 cm", "tone": "gray", "size": 18}, {"id": "vL", "type": "text", "x": 468, "y": 52, "label": "멈춤 0 m/s", "tone": "blue", "size": 20}, {"id": "pV", "type": "text", "x": 164, "y": 214, "label": "0 kg·m/s", "size": 19}, {"id": "area", "type": "box", "x": 140, "y": 441.4, "w": 432, "h": 38.6, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 152, "y": 415.4, "label": "충격량 833.3 N·s", "tone": "red", "size": 19}], "note": "43.2 ms에 운동량 **0**, 멈췄어요. 받은 충격량이 처음 운동량 ==833.3 kg·m/s==와 똑같아요. 몸은 30 cm를 왔어요.", "guess": {"ask": "핸들에 5 cm 만에 멈추면 평균 힘은?", "choices": ["19.3 kN", "38.6 kN", "115.7 kN"], "answer": ["115.7 kN"]}}, {"title": "핸들", "remove": ["bag", "start", "moved", "movedL", "Fl", "FL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "에어백 없이 핸들에", "tone": "red", "size": 22}, {"id": "body", "type": "box", "x": 508, "y": 84, "w": 132, "h": 70, "label": "몸통 60 kg", "size": 18}, {"id": "vL", "type": "text", "x": 428, "y": 52, "label": "5 cm, 7.2 ms에 멈춤", "tone": "blue", "size": 20}, {"id": "soft", "type": "box", "x": 140, "y": 441.4, "w": 432, "h": 38.6, "tone": "gray", "fill": "solid"}, {"id": "area", "type": "box", "x": 140, "y": 248.5, "w": 72, "h": 231.5, "tone": "red", "fill": "solid"}, {"id": "aL", "type": "text", "x": 226, "y": 260.5, "label": "115.7 kN × 7.2 ms ≈ 833.3 N·s", "tone": "red", "size": 19}, {"id": "sL", "type": "text", "x": 236, "y": 417.4, "label": "19.3 kN × 43.2 ms ≈ 833.3 N·s", "tone": "gray", "size": 18}], "note": "에어백 없이 핸들에 5 cm 만에 멈추면 같은 833.3 N·s를 **7.2 ms**에 받아야 해서 평균 힘이 ==115.7 kN==이에요. 회색과 빨간 넓이는 같고, 높이가 6배예요."}]}
```
:::

위는 몸통과 에어백, 파란 화살표는 몸의 속도예요. 가운데 막대는 남은 운동량이고, 아래 그래프의 빨간 넓이가 지금까지 받은 충격량이에요.

```python
m = 60.0                    # 몸통 질량(kg): 가정 값
v0 = 50 / 3.6               # 50 km/h를 m/s로
for name, d in (("핸들에 부딪힘", 0.05), ("안전띠+에어백", 0.30)):   # 멈추는 거리(m): 가정 값
    a = v0 ** 2 / (2 * d)   # 일정하게 감속한다고 보면 v0² = 2·a·d
    t = v0 / a              # 멈추는 데 걸린 시간
    F = m * a               # 평균 힘 = 운동량 변화 ÷ 시간과 같아요
    print(f"{name}: 거리 {d * 100:.0f} cm, 시간 {t * 1000:.1f} ms, 평균 힘 {F / 1000:.1f} kN"
          f" (몸무게의 {F / (m * 9.8):.0f}배)")
print("운동량 변화:", round(m * v0, 1), "kg·m/s")

a = v0 ** 2 / (2 * 0.30)    # 에어백 경우를 10 ms씩 따라가요
for ms in (0, 10, 20, 30, 40):
    t = ms / 1000
    v = v0 - a * t
    x = v0 * t - a * t ** 2 / 2
    print(f"{ms:2d} ms: 속도 {v:5.2f} m/s, 운동량 {m * v:5.1f}, 간 거리 {x * 100:4.1f} cm, 받은 충격량 {m * (v0 - v):5.1f}")
```

실행 결과

```text
핸들에 부딪힘: 거리 5 cm, 시간 7.2 ms, 평균 힘 115.7 kN (몸무게의 197배)
안전띠+에어백: 거리 30 cm, 시간 43.2 ms, 평균 힘 19.3 kN (몸무게의 33배)
운동량 변화: 833.3 kg·m/s
 0 ms: 속도 13.89 m/s, 운동량 833.3, 간 거리  0.0 cm, 받은 충격량   0.0
10 ms: 속도 10.67 m/s, 운동량 640.4, 간 거리 12.3 cm, 받은 충격량 192.9
20 ms: 속도  7.46 m/s, 운동량 447.5, 간 거리 21.3 cm, 받은 충격량 385.8
30 ms: 속도  4.24 m/s, 운동량 254.6, 간 거리 27.2 cm, 받은 충격량 578.7
40 ms: 속도  1.03 m/s, 운동량  61.7, 간 거리 29.8 cm, 받은 충격량 771.6
```

운동량과 충격량의 단위는 kg·m/s예요. 운동량은 10 ms마다 192.9씩 고르게 빠져나가고, 43.2 ms에 0이 돼요. 두 경우 모두 결국 833.3 kg·m/s를 잃어요. 차이는 그걸 7.2 ms에 몰아서 잃느냐, 43.2 ms에 나눠 잃느냐예요.

## 왜 이렇게 돼요?

1. 멈춘다는 결과가 정해져 있으니 운동량 변화(833.3 kg·m/s)도 정해져 있어요. 에어백이 바꿀 수 없는 값이에요.
2. 충격량 = 평균 힘 × 시간이라서, 시간을 6배 늘리면 평균 힘은 6분의 1이에요(115.7 kN → 19.3 kN).
3. 거리로 봐도 같아요. 평균 힘 × 멈추는 거리 = 운동 에너지(½ × 60 × 13.89² ≈ 5.8 kJ)라서, 거리를 6배 늘리면 힘이 6분의 1이에요.
4. 에어백은 넓은 면으로 받아서 힘이 몸의 한 점에 몰리지 않게 해요. 같은 힘이라도 넓게 퍼지면 몸이 덜 상해요.

## 이럴 땐 조심해요

- **안전띠가 먼저예요**: 에어백은 안전띠를 맨 사람을 기준으로 설계된 보조 장치예요. 안전띠 없이 앞으로 쏠린 몸은 부풀어 오르는 에어백에 너무 가까이 닿을 수 있어요.
- **너무 가까우면 위험해요**: 에어백은 아주 짧은 시간 안에 부풀어야 해서 부푸는 순간의 힘 자체가 커요. 핸들에 바짝 붙어 앉거나 아이를 앞좌석에 태우면 이 힘에 다칠 수 있어요. 권장 거리와 나이 기준은 각국 교통안전 당국의 공식 자료에서 확인해야 해요.
- **숫자는 모형이에요**: 위 계산은 감속이 일정하다고 본 평균값이에요. 실제 힘은 처음엔 작고 중간에 크게 오르는 모양이라, 최대 힘은 평균보다 커요.
- **몸 전체가 같이 멈추지 않아요**: 머리와 목은 몸통보다 늦게 멈춰서 따로 큰 힘을 받아요. 헤드레스트가 필요한 이유예요.

## 스스로 확인해 봐요

::: check
에어백이 "충격을 흡수해서 운동량을 줄여 준다"는 설명은 어디가 부정확할까요?

에어백은 운동량 변화량을 줄이지 못해요. 멈추려면 833.3 kg·m/s를 잃는 건 같아요. 에어백이 줄이는 건 그 변화가 일어나는 동안의 평균 힘이고, 방법은 시간과 거리를 늘리는 거예요.
:::

::: check
멈추는 거리를 30 cm에서 60 cm로 늘릴 수 있다면 평균 힘과 시간은 어떻게 될까요?

거리가 두 배면 평균 힘은 절반, 약 9.6 kN이에요. 시간도 약 86 ms로 두 배가 돼요.
:::

::: check
안 보고 다시 그려 보기: 힘-시간 그래프에 "핸들"과 "에어백" 두 경우를 직사각형으로 그리고, 두 넓이가 왜 같은지 말해 보세요.

핸들은 폭 7.2 ms, 높이 115.7 kN, 에어백은 폭 43.2 ms, 높이 19.3 kN이에요. 넓이가 충격량이고, 둘 다 멈추는 데 필요한 운동량 변화 833.3 kg·m/s와 같아야 해서 넓이가 같아요.
:::
