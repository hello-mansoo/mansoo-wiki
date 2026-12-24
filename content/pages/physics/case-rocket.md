---
{
  "title": "로켓은 무엇을 밀고 나아가나",
  "titleEn": "How a Rocket Moves: Action–Reaction and the Rocket Equation",
  "summary": "로켓은 공기가 아니라 자기가 뿜는 가스를 밀고, 가스가 같은 크기의 힘으로 로켓을 밀어요",
  "kind": "case",
  "difficulty": 2,
  "tags": ["rocket","momentum","newton","history"],
  "links": [
    {"to":"physics/newton-third","kind":"builds_on","reason":"로켓이 가스를 뒤로 미는 힘의 짝이 가스가 로켓을 앞으로 미는 힘이에요. 뉴턴 3법칙의 짝은 늘 두 물체 사이에서 생겨서, 로켓에는 바깥 공기가 필요 없다는 걸 알 수 있어요."},
    {"to":"physics/momentum-conservation","kind":"builds_on","reason":"로켓과 가스를 한 덩어리로 보면 외력이 없을 때 운동량 합이 그대로예요. 운동량 보존 식 하나로 가스 덩어리를 던질 때마다 로켓의 새 속도가 나와요."},
    {"to":"physics/momentum-impulse","kind":"related","reason":"로켓은 질량이 계속 줄어서 F = ma를 그대로 쓸 수 없어요. 그래서 운동량과 충격량에서 본 '힘 = 운동량이 바뀌는 빠르기' 꼴이 필요한 대표적인 경우예요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §9.7 Rocket Propulsion","url":"https://openstax.org/books/university-physics-volume-1/pages/9-7-rocket-propulsion","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §5.5 Newton's Third Law (rocket thrust listed among third-law examples)","url":"https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"The New York Times, 'Topics of the Times' editorial (1920-01-13) and 'A Correction' (1969-07-17)","publisher":"The New York Times","kind":"article","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

걷는 사람은 땅을 밀고, 헤엄치는 사람은 물을 밀어요. 그럼 우주의 로켓은 무엇을 밀까요?

"밀 게 없으니 우주에서는 로켓이 못 간다"고 답한 사람들이 실제로 있었어요. 이 사례는 뉴턴 3법칙의 짝을 **어디서** 찾아야 하는지 보여 줘요. 답을 알면 연료를 더 실어도 속도가 그만큼 늘지 않는 이유까지 이어서 풀 수 있어요.

## 이름부터 알고 가요

- **추력(Thrust)**: 가스가 로켓을 앞으로 미는 힘이에요. 로켓이 가스를 뒤로 미는 힘의 짝이에요.
- **배기 속도(Exhaust Speed)**: 로켓에서 본 가스가 뒤로 나가는 빠르기예요. 기호는 u예요.
- **운동량(Momentum)**: 질량 × 속도예요. 단위는 kg·m/s이고, 방향이 있어요.
- **로켓 방정식(Rocket Equation)**: 치올콥스키 방정식(Tsiolkovsky Equation)이라고도 해요. 외력이 없을 때 속도 변화는 Δv = u·ln(M₀/M)이에요. 처음 질량(M₀)을 나중 질량(M)으로 나눈 값에 자연로그(ln)를 취하고 배기 속도를 곱해요(OpenStax §9.7).

스케이트장에서 무거운 공을 뒤로 던지면 내 몸이 앞으로 밀려나죠? 로켓은 그 공 대신 가스를 아주 많이, 아주 빨리 던지는 장치예요.

## 한 칸씩 따라가 봐요

먼저 사건을 시간 순서대로 볼게요.

| 때 | 일 |
|---|---|
| 1920-01-13 | 뉴욕타임스 사설이 액체 로켓을 연구하던 로버트 고다드(Robert Goddard)를 두고, 진공에서는 밀어낼 것이 없어 로켓이 작동할 수 없다는 취지로 비판했어요. |
| 1969-07-16 | 아폴로 11호가 발사됐어요. |
| 1969-07-17 | 같은 신문이 "A Correction"이라는 글에서 로켓이 대기에서처럼 진공에서도 작동한다고 정정했어요. |

이제 진공에서 정말 되는지 계산으로 따라가 봐요. 처음 상태는 우주에 멈춰 있는 100 kg 로켓이에요. 그중 40 kg이 연료예요. 연료를 4 kg 덩어리 10개로 나눠, 하나씩 로켓에서 본 빠르기 1,000 m/s로 뒤로 던진다고 생각해요. 규칙은 하나예요. **던지기 전 운동량 = 던진 뒤 로켓의 운동량 + 덩어리의 운동량.**

::: sketch
```json
{"caption": "100 kg 로켓이 4 kg 연료 덩어리를 1,000 m/s로 하나씩 뒤로 던질 때 질량, 속도, 운동량 장부", "kind": "frames", "width": 860, "height": 450, "frames": [{"title": "처음", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "처음: 우주에 멈춰 있어요", "size": 22}, {"id": "body", "type": "box", "x": 300, "y": 92, "w": 260, "h": 66}, {"id": "nose1", "type": "line", "x": 560, "y": 92, "x2": 600, "y2": 125}, {"id": "nose2", "type": "line", "x": 600, "y": 125, "x2": 560, "y2": 158}, {"id": "f0", "type": "box", "x": 310, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f1", "type": "box", "x": 328, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f2", "type": "box", "x": 346, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f3", "type": "box", "x": 364, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f4", "type": "box", "x": 382, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f5", "type": "box", "x": 400, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f6", "type": "box", "x": 418, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f7", "type": "box", "x": 436, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f8", "type": "box", "x": 454, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "f9", "type": "box", "x": 472, "y": 105, "w": 14, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "pay", "type": "text", "x": 494, "y": 125, "label": "60 kg", "size": 18}, {"id": "vaL", "type": "text", "x": 610, "y": 125, "label": "정지", "tone": "blue", "size": 20}, {"id": "mN", "type": "text", "x": 40, "y": 222, "label": "질량", "size": 20}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 300, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 452, "y": 222, "label": "100 kg", "size": 20}, {"id": "vN", "type": "text", "x": 40, "y": 272, "label": "속도", "size": 20}, {"id": "vV", "type": "text", "x": 152, "y": 272, "label": "0.0 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "운동량: 합 0 kg·m/s", "size": 20}], "note": "우주에 멈춰 있는 100 kg 로켓이에요. 노란 칸 10개가 4 kg씩 나눈 연료 40 kg이에요. 운동량 합은 **0**이에요.", "guess": {"ask": "첫 덩어리를 던진 뒤 로켓의 속도는?", "choices": ["4.0 m/s", "40.0 m/s", "41.7 m/s"], "answer": ["40.0 m/s"]}}, {"title": "1번째", "remove": ["f9"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "1번째 덩어리를 던졌어요", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 624.4, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "40.0 m/s", "tone": "blue", "size": 20}, {"id": "pk", "type": "circle", "x": 260, "y": 125, "r": 9, "tone": "yellow", "fill": "solid"}, {"id": "pkA", "type": "arrow", "x": 238, "y": 125, "x2": 88, "y2": 125}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −960.0 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 288, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 440, "y": 222, "label": "96 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 24, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 176, "y": 272, "label": "40.0 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "운동량: 로켓 +3,840 · 던진 가스 −3,840 · 합 0 kg·m/s", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "이번에 +40.0 m/s = 4 × 1,000 ÷ 100", "tone": "red", "size": 20}], "note": "첫 덩어리를 로켓에서 본 1,000 m/s로 던졌어요. 로켓은 96 kg, **40.0 m/s**가 됐어요. 덩어리는 땅에서 보면 −960 m/s로 가요. 운동량은 +3,840과 −3,840이라 ==합은 그대로 0==이에요.", "guess": {"ask": "두 번째 덩어리는 속도를 40보다 많이 올릴까요?", "choices": ["더 많이", "똑같이 40", "더 적게"], "answer": ["더 많이"]}}, {"title": "2번째", "remove": ["f8"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "2번째 덩어리를 던졌어요", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 639.4, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "81.7 m/s", "tone": "blue", "size": 20}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −918.3 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 276, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 428, "y": 222, "label": "92 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 49, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 201, "y": 272, "label": "81.7 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "운동량: 로켓 +7,513 · 던진 가스 −7,513 · 합 0 kg·m/s", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "이번에 +41.7 m/s = 4 × 1,000 ÷ 96", "tone": "red", "size": 20}], "note": "두 번째 덩어리 뒤 92 kg, **81.7 m/s**예요. 이번에는 4,000 ÷ 96 ≈ 41.7 m/s 늘어서 첫 번째(40.0)보다 많이 늘었어요."}, {"title": "3번째", "remove": ["f7"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "3번째 덩어리를 던졌어요", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 655.1, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "125.1 m/s", "tone": "blue", "size": 20}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −874.9 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 264, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 416, "y": 222, "label": "88 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 75.1, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 227.1, "y": 272, "label": "125.1 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "운동량: 로켓 +11,013 · 던진 가스 −11,013 · 합 0 kg·m/s", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "이번에 +43.5 m/s = 4 × 1,000 ÷ 92", "tone": "red", "size": 20}], "note": "세 번째 뒤 88 kg, **125.1 m/s**예요. 이번 증가는 43.5 m/s예요. 로켓이 가벼워질수록 ==같은 4 kg이 더 많이 밀어요==."}, {"title": "10번째", "remove": ["f0", "f1", "f2", "f3", "f4", "f5", "f6"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "10번째 덩어리를 던졌어요", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 789.2, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "497.7 m/s", "tone": "blue", "size": 20}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "4 kg · −502.3 m/s", "size": 18}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 180, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 332, "y": 222, "label": "60 kg", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 298.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 450.6, "y": 272, "label": "497.7 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "운동량: 로켓 +29,864 · 던진 가스 −29,864 · 합 0 kg·m/s", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "이번에 +62.5 m/s = 4 × 1,000 ÷ 64", "tone": "red", "size": 20}], "note": "열 번째까지 던지면 60 kg, **497.7 m/s**예요. 마지막 한 번은 4,000 ÷ 64 = 62.5 m/s나 늘었어요. 운동량 합은 끝까지 0이에요.", "guess": {"ask": "1,000개로 잘게 나누면 마지막 속도는?", "choices": ["497.7 m/s", "510.7 m/s", "1,000 m/s"], "answer": ["510.7 m/s"]}}, {"title": "더 잘게", "remove": ["pk", "pkA", "pkL", "mB", "mV", "vB", "vV"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "더 잘게 나누면", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 793.9, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "510.8 m/s", "tone": "blue", "size": 20}, {"id": "mN", "type": "text", "x": 40, "y": 222, "label": "10개: 497.7 m/s", "size": 20}, {"id": "vN", "type": "text", "x": 40, "y": 262, "label": "100개: 509.5 m/s", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 302, "label": "1,000개: 510.7 m/s", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 350, "label": "로켓 방정식 1,000 × ln(100 ÷ 60) = 510.8 m/s", "tone": "red", "size": 20}], "note": "연료를 100개로 나누면 509.5, 1,000개로 나누면 510.7 m/s예요. 끝없이 잘게 나누면 로켓 방정식의 ==510.8 m/s==에 닿아요.", "guess": {"ask": "40 kg을 한 번에 던지면?", "choices": ["400 m/s", "497.7 m/s", "510.8 m/s"], "answer": ["400 m/s"]}}, {"title": "한 번에", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "40 kg을 한 번에 던지면", "size": 22}, {"id": "va", "type": "arrow", "x": 610, "y": 125, "x2": 754, "y2": 125, "tone": "blue"}, {"id": "vaL", "type": "text", "x": 610, "y": 78, "label": "400.0 m/s", "tone": "blue", "size": 20}, {"id": "pk", "type": "circle", "x": 260, "y": 125, "r": 16, "tone": "yellow", "fill": "solid"}, {"id": "pkA", "type": "arrow", "x": 238, "y": 125, "x2": 88, "y2": 125}, {"id": "pkL", "type": "text", "x": 88, "y": 155, "label": "40 kg · −600.0 m/s", "size": 18}, {"id": "mN", "type": "text", "x": 40, "y": 222, "label": "질량", "size": 20}, {"id": "mB", "type": "box", "x": 140, "y": 210, "w": 180, "h": 24, "fill": "hachure"}, {"id": "mV", "type": "text", "x": 332, "y": 222, "label": "60 kg", "size": 20}, {"id": "vN", "type": "text", "x": 40, "y": 272, "label": "속도", "size": 20}, {"id": "vB", "type": "box", "x": 140, "y": 260, "w": 240, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vV", "type": "text", "x": 392, "y": 272, "label": "400.0 m/s", "tone": "red", "size": 20}, {"id": "led", "type": "text", "x": 40, "y": 330, "label": "운동량: 로켓 +24,000 · 던진 가스 −24,000 · 합 0 kg·m/s", "size": 20}, {"id": "ext", "type": "text", "x": 40, "y": 376, "label": "40 × 1,000 ÷ 100 = 400.0 m/s, 나눠 던질 때 497.7보다 작아요", "tone": "red", "size": 20}], "note": "40 kg을 한 번에 던지면 **400 m/s**뿐이에요. 연료 전부가 무거운 100 kg짜리 로켓을 미는 데 쓰였기 때문이에요. 덩어리는 −600 m/s로 날아가 운동량 합은 여전히 0이에요."}]}
```
:::

노란 칸이 남은 연료, 왼쪽 노란 점이 방금 던진 덩어리예요. 파란 화살표는 로켓의 속도이고, 아래에는 질량, 속도, 운동량 장부를 적었어요.

```python
import math

def burn(packets, total_fuel=40.0, M0=100.0, u=1000.0, show=False):
    """연료를 같은 크기 덩어리로 나눠 하나씩 뒤로 던져요."""
    M, v = M0, 0.0                 # 지금 질량(kg), 속도(m/s)
    dm = total_fuel / packets
    for k in range(1, packets + 1):
        # 던지기 전 운동량 M·v = 던진 뒤 (M-dm)·v' + dm·(v'-u)  →  v' = v + dm·u/M
        v += dm * u / M
        M -= dm
        if show:
            print(f"{k:2d}번째 덩어리 뒤: 질량 {M:5.1f} kg, 속도 {v:6.1f} m/s")
    return v

burn(10, show=True)
for n in (10, 100, 1000):
    print(f"{n:4d}개로 나눔: {burn(n):.1f} m/s")
print("로켓 방정식 u·ln(M0/M):", round(1000 * math.log(100 / 60), 1), "m/s")
print("한 번에 다 던지면:", burn(1), "m/s")
```

실행 결과

```text
 1번째 덩어리 뒤: 질량  96.0 kg, 속도   40.0 m/s
 2번째 덩어리 뒤: 질량  92.0 kg, 속도   81.7 m/s
 3번째 덩어리 뒤: 질량  88.0 kg, 속도  125.1 m/s
 4번째 덩어리 뒤: 질량  84.0 kg, 속도  170.6 m/s
 5번째 덩어리 뒤: 질량  80.0 kg, 속도  218.2 m/s
 6번째 덩어리 뒤: 질량  76.0 kg, 속도  268.2 m/s
 7번째 덩어리 뒤: 질량  72.0 kg, 속도  320.9 m/s
 8번째 덩어리 뒤: 질량  68.0 kg, 속도  376.4 m/s
 9번째 덩어리 뒤: 질량  64.0 kg, 속도  435.2 m/s
10번째 덩어리 뒤: 질량  60.0 kg, 속도  497.7 m/s
  10개로 나눔: 497.7 m/s
 100개로 나눔: 509.5 m/s
1000개로 나눔: 510.7 m/s
로켓 방정식 u·ln(M0/M): 510.8 m/s
한 번에 다 던지면: 400.0 m/s
```

덩어리를 던질 때마다 속도가 느는 폭이 커져요. 4,000 ÷ 100 = 40.0, 4,000 ÷ 96 ≈ 41.7, 4,000 ÷ 92 ≈ 43.5 m/s… 마지막엔 4,000 ÷ 64 = 62.5 m/s예요. 같은 4 kg을 던져도 로켓이 가벼울수록 많이 빨라지기 때문이에요. 덩어리를 잘게 나눌수록(연속 분사) 로켓 방정식의 510.8 m/s에 다가가요.

## 왜 이렇게 돼요?

1. 짝을 찾으면 "로켓이 가스를 뒤로 민다"의 짝은 "가스가 로켓을 앞으로 민다"예요. 두 힘 모두 로켓과 가스 사이에서 생겨요. 공기는 등장하지 않아요.
2. 로켓과 가스를 한 덩어리로 보면 처음 운동량 0이 끝까지 그대로예요. 가스가 뒤로 가져간 운동량만큼 로켓이 앞으로 얻어요.
3. 로그가 나오는 이유: 같은 연료를 써도 남은 질량이 작을수록 속도가 더 늘어요(dm·u ÷ M). 1/M을 잘게 계속 더하면 자연로그가 돼요.

## 이럴 땐 조심해요

- **공기는 오히려 방해예요**: 대기 중에서는 공기 저항과 바깥 기압이 있어서, 같은 엔진도 진공에서 추력이 조금 더 커요.
- **연료를 늘려도 끝이 있어요**: 속도가 질량비의 로그로만 늘어서, 연료를 두 배로 실어도 속도 변화는 두 배가 되지 않아요. 다 쓴 탱크를 버리는 다단 로켓을 쓰는 이유예요.
- **중력이 있으면 달라요**: 발사 직후에는 중력이 외력이라 운동량이 그대로가 아니에요. 위 계산은 외력이 없는 우주 공간이에요.
- **역사 서술의 출처**: 1920년 사설과 1969년 정정은 신문 원문을 직접 확인하지 못했어요. 여러 2차 자료가 일치하는 설명에 기댔어요.

## 스스로 확인해 봐요

::: check
"로켓은 뒤로 뿜은 가스가 공기를 밀어서 나아간다." 이 설명에서 틀린 곳을 3법칙의 말로 고쳐 보세요.

로켓을 미는 힘은 "가스가 로켓을 미는 힘"이고, 그 짝은 "로켓이 가스를 미는 힘"이에요. 둘 다 로켓과 가스 사이에서 생기는 힘이라 공기가 없어도 생겨요.
:::

::: check
연료 40 kg을 한 덩어리로 한 번에 던지면 속도는 얼마일까요? 왜 나눠 던질 때보다 작을까요?

40 × 1,000 ÷ 100 = 400 m/s예요. 한 번에 던지면 모든 연료가 무거운 로켓(100 kg)을 미는 데 쓰여요. 나눠 던지면 뒤쪽 연료는 이미 가벼워진 로켓을 밀어서 더 큰 속도 변화를 만들어요.
:::

::: check
안 보고 다시 만들어 보기: 첫 세 덩어리를 던진 뒤의 질량과 속도를 종이에 적어 보세요.

96 kg 40.0 m/s, 92 kg 81.7 m/s, 88 kg 125.1 m/s예요. 매번 "4 × 1,000 ÷ 던지기 전 질량"만큼 늘어요.
:::
