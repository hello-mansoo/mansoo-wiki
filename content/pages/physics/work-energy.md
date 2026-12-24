---
{
  "title": "일과 에너지",
  "titleEn": "Work · Kinetic Energy · Potential Energy · Work–Energy Theorem",
  "summary": "힘이 물체를 움직인 방향으로 민 양(일)만큼 운동 에너지가 바뀌어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["energy","work","kinetic-energy"],
  "links": [
    {"to":"physics/newton-second","kind":"builds_on","reason":"일-에너지 정리는 뉴턴 2법칙 F = ma를 시간 대신 거리로 따라가며 쌓은 식이에요. 같은 수레 예시의 숫자가 두 페이지에서 똑같이 맞아요."},
    {"to":"physics/friction-normal","kind":"related","reason":"운동 마찰력은 늘 움직임과 반대라 음의 일만 해요. 그 일만큼 운동 에너지가 열로 바뀌어서, 일과 에너지 계산에서 역학적 에너지가 줄어들어요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §7.1 Work; §7.2 Kinetic Energy; §7.3 Work-Energy Theorem","url":"https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §8.1 Potential Energy of a System","url":"https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

썰매가 언덕을 내려오면 아래에서 얼마나 빠를까요? 몇 초가 걸리는지는 궁금하지 않고, 빠르기만 알고 싶어요.

2법칙으로 풀려면 시간 순서대로 가속도 → 속도 → 위치를 하나하나 따라가야 해요. 일(Work)과 에너지(Energy)는 시간을 건너뛰고 "어디서 어디까지 갔나"만으로 빠르기를 구하게 해 줘요. 힘의 방향이 계속 바뀌는 길에서도 쓸 수 있어요.

## 이름부터 알고 가요

- **일(Work)**: 힘이 물체를 움직인 양이에요. 힘의 크기 F, 움직인 거리 d, 힘과 움직인 방향 사이 각 θ(세타)로 W = F·d·cosθ예요. 단위는 줄(J)이고 1 J = 1 N·m예요.
  - 움직이는 방향으로 밀면 일은 +, 반대로 밀면 −, 수직으로 밀면 0(cos 90° = 0)이에요.
- **운동 에너지(Kinetic Energy)**: 움직이는 물체가 가진 에너지예요. 질량을 m, 빠르기를 v라고 하면 ½·m·v²예요.
- **일-에너지 정리(Work–Energy Theorem)**: 모든 힘이 한 일의 합(알짜일, Net Work)은 운동 에너지의 변화와 같아요.
- **중력 위치 에너지(Gravitational Potential Energy)**: 높이(h)에 있는 물체의 에너지예요. m·g·h이고, 들어 올릴 때 중력에 맞서 한 일이 여기에 저장돼요. 이 페이지에선 g = 9.8 m/s²를 써요.

비유하자면 통장이에요. 운동 에너지가 잔액이고, 일은 입금(+)과 출금(−)이에요. 잔액의 변화는 입출금을 모두 더한 값과 늘 같죠.

## 한 칸씩 따라가 봐요

2법칙 페이지의 수레를 그대로 써요. 질량 2 kg, 서 있다가 출발해요. 손이 6 N으로 **처음 4 m 동안만** 밀고, 바닥 마찰 2 N이 움직이는 내내 뒤로 밀어요. 들고 다니는 값은 "힘마다 지금까지 한 일"과 "운동 에너지"예요. 시간이 아니라 **위치**를 따라가요.

::: sketch
```json
{"caption": "2 kg 수레를 처음 4 m만 6 N으로 밀 때, 위치마다 쌓인 일과 운동 에너지", "kind": "frames", "width": 760, "height": 450, "frames": [{"title": "x = 0 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 0 m", "tone": "red", "size": 22}, {"id": "track", "type": "line", "x": 40, "y": 112, "x2": 666, "y2": 112}, {"id": "tk0", "type": "text", "x": 54.8, "y": 134, "label": "0", "tone": "gray", "size": 18}, {"id": "tk2", "type": "text", "x": 150.8, "y": 134, "label": "2", "tone": "gray", "size": 18}, {"id": "tk4", "type": "text", "x": 246.8, "y": 134, "label": "4", "tone": "gray", "size": 18}, {"id": "tk6", "type": "text", "x": 342.8, "y": 134, "label": "6", "tone": "gray", "size": 18}, {"id": "tk8", "type": "text", "x": 438.8, "y": 134, "label": "8", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 529.6, "y": 134, "label": "10", "tone": "gray", "size": 18}, {"id": "tk12", "type": "text", "x": 625.6, "y": 134, "label": "12 m", "tone": "gray", "size": 18}, {"id": "zone", "type": "line", "x": 60, "y": 162, "x2": 252, "y2": 162, "tone": "red"}, {"id": "zoneL", "type": "text", "x": 264, "y": 162, "label": "6 N으로 미는 구간 (0~4 m)", "tone": "red", "size": 18}, {"id": "cart", "type": "box", "x": 36, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "vL", "type": "text", "x": 70, "y": 66, "label": "0 m/s", "tone": "blue", "size": 19}, {"id": "base", "type": "line", "x": 40, "y": 330, "x2": 720, "y2": 330, "tone": "gray"}, {"id": "h0", "type": "text", "x": 60, "y": 200, "label": "미는 힘의 일", "size": 18}, {"id": "v0", "type": "text", "x": 96.3, "y": 316, "label": "0 J", "tone": "red", "size": 19}, {"id": "h1", "type": "text", "x": 236.5, "y": 200, "label": "마찰의 일", "size": 18}, {"id": "v1", "type": "text", "x": 261.3, "y": 316, "label": "0 J", "tone": "gray", "size": 19}, {"id": "h2", "type": "text", "x": 410.5, "y": 200, "label": "일의 합", "size": 18}, {"id": "v2", "type": "text", "x": 426.3, "y": 316, "label": "0 J", "size": 19}, {"id": "h3", "type": "text", "x": 581.3, "y": 200, "label": "½mv²", "size": 18}, {"id": "v3", "type": "text", "x": 591.3, "y": 316, "label": "0 J", "tone": "blue", "size": 19}, {"id": "eq", "type": "text", "x": 494, "y": 360, "label": "=", "size": 26}], "note": "출발점이에요. 아직 아무 힘도 거리를 움직이지 않았으니 모든 일이 0이고, 서 있으니 운동 에너지도 0이에요.", "guess": {"ask": "1 m 지점에서 일의 합은?", "choices": ["4 J", "6 J", "8 J"], "answer": ["4 J"]}}, {"title": "x = 1 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 1 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 84, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 108, "y": 66, "x2": 138, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 148, "y": 66, "label": "2 m/s", "tone": "blue", "size": 19}, {"id": "b0", "type": "box", "x": 78, "y": 309, "w": 64, "h": 21, "tone": "red", "fill": "solid"}, {"id": "v0", "type": "text", "x": 96.3, "y": 295, "label": "6 J", "tone": "red", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 7, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 255.4, "y": 353, "label": "−2 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 316, "w": 64, "h": 14, "fill": "solid"}, {"id": "v2", "type": "text", "x": 426.3, "y": 302, "label": "4 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 316, "w": 64, "h": 14, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 591.3, "y": 302, "label": "4 J", "tone": "blue", "size": 19}], "note": "1 m를 왔어요. 손은 6 N × 1 m = **6 J**을 넣고, 마찰은 2 N × 1 m = **2 J**을 뺐어요. 합 4 J이 ½ × 2 × 2² = ==4 J==과 같아요.", "guess": {"ask": "4 m 지점의 운동 에너지는?", "choices": ["8 J", "16 J", "24 J"], "answer": ["16 J"]}}, {"title": "x = 4 m, 손 뗌", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 4 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 228, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 252, "y": 66, "x2": 312, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 322, "y": 66, "label": "4 m/s", "tone": "blue", "size": 19}, {"id": "b0", "type": "box", "x": 78, "y": 246, "w": 64, "h": 84, "tone": "red", "fill": "solid"}, {"id": "v0", "type": "text", "x": 90.8, "y": 232, "label": "24 J", "tone": "red", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 28, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 255.4, "y": 374, "label": "−8 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 274, "w": 64, "h": 56, "fill": "solid"}, {"id": "v2", "type": "text", "x": 420.8, "y": 260, "label": "16 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 274, "w": 64, "h": 56, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 585.8, "y": 260, "label": "16 J", "tone": "blue", "size": 19}], "note": "4 m에서 손을 떼요. 손이 넣은 일은 **24 J**에서 멈추고, 마찰은 8 J을 뺐어요. 합 16 J = 운동 에너지 16 J, 빠르기 4 m/s예요.", "guess": {"ask": "7.5 m 지점의 운동 에너지는?", "choices": ["9 J", "12 J", "16 J"], "answer": ["9 J"]}}, {"title": "x = 7.5 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 7.5 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 396, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 420, "y": 66, "x2": 465, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 475, "y": 66, "label": "3 m/s", "tone": "blue", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 52.5, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 249.9, "y": 398.5, "label": "−15 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 298.5, "w": 64, "h": 31.5, "fill": "solid"}, {"id": "v2", "type": "text", "x": 426.3, "y": 284.5, "label": "9 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 298.5, "w": 64, "h": 31.5, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 591.3, "y": 284.5, "label": "9 J", "tone": "blue", "size": 19}], "note": "이제 마찰만 일을 해요. 3.5 m 더 오며 7 J을 더 빼서 마찰의 일은 −15 J, 합은 **9 J**이에요. 빠르기는 3 m/s예요."}, {"title": "x = 10 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 10 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 516, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "v", "type": "arrow", "x": 540, "y": 66, "x2": 570, "y2": 66, "tone": "blue"}, {"id": "vL", "type": "text", "x": 580, "y": 66, "label": "2 m/s", "tone": "blue", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 70, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 249.9, "y": 416, "label": "−20 J", "tone": "gray", "size": 19}, {"id": "b2", "type": "box", "x": 408, "y": 316, "w": 64, "h": 14, "fill": "solid"}, {"id": "v2", "type": "text", "x": 426.3, "y": 302, "label": "4 J", "size": 19}, {"id": "b3", "type": "box", "x": 573, "y": 316, "w": 64, "h": 14, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 591.3, "y": 302, "label": "4 J", "tone": "blue", "size": 19}], "note": "마찰의 일 −20 J, 합 **4 J**, 빠르기 2 m/s예요. 1 m 갈 때마다 운동 에너지가 정확히 2 J씩 줄어요.", "guess": {"ask": "수레는 어디서 멈출까요?", "choices": ["11 m", "12 m", "14 m"], "answer": ["12 m"]}}, {"title": "x = 12 m, 멈춤", "remove": ["v", "b2", "b3"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "x = 12 m", "tone": "red", "size": 22}, {"id": "cart", "type": "box", "x": 612, "y": 84, "w": 48, "h": 28, "label": "2 kg", "size": 18}, {"id": "vL", "type": "text", "x": 646, "y": 66, "label": "0 m/s", "tone": "blue", "size": 19}, {"id": "b1", "type": "box", "x": 243, "y": 330, "w": 64, "h": 84, "tone": "gray", "fill": "solid"}, {"id": "v1", "type": "text", "x": 249.9, "y": 430, "label": "−24 J", "tone": "gray", "size": 19}, {"id": "v2", "type": "text", "x": 426.3, "y": 316, "label": "0 J", "size": 19}, {"id": "v3", "type": "text", "x": 591.3, "y": 316, "label": "0 J", "tone": "blue", "size": 19}], "note": "12 m에서 마찰이 뺀 일이 ==24 J==로 손이 넣은 일과 같아져요. 합 0, 운동 에너지 0, 멈췄어요. 손이 넣은 24 J은 모두 마찰을 거쳐 열이 됐어요."}]}
```
:::

위는 선로 위의 수레예요(1 m가 48 px). 화살표 길이는 속도에 비례해요. 아래 막대는 그 자리까지 쌓인 일과 운동 에너지예요(1 J이 3.5 px). 위로 선 막대는 +, 아래로 내려간 막대는 −예요.

```python
m = 2.0
rows = [(0, 0), (1, 2), (4, 4), (7.5, 3), (10, 2), (11.5, 1), (12, 0)]  # (위치 m, 속도 m/s)
for x, v in rows:
    w_push = 6.0 * min(x, 4)        # 미는 힘 6 N은 처음 4 m에서만
    w_fric = 0 - 2.0 * x            # 마찰 2 N은 움직이는 내내 반대 방향
    ke = 0.5 * m * v ** 2           # 운동 에너지 ½mv²
    print(f"x={x:4}  미는 힘의 일={w_push:5.1f}  마찰의 일={w_fric:6.1f}  합={w_push + w_fric:5.1f}  ½mv²={ke:5.1f}")
```

실행 결과

```text
x=   0  미는 힘의 일=  0.0  마찰의 일=   0.0  합=  0.0  ½mv²=  0.0
x=   1  미는 힘의 일=  6.0  마찰의 일=  -2.0  합=  4.0  ½mv²=  4.0
x=   4  미는 힘의 일= 24.0  마찰의 일=  -8.0  합= 16.0  ½mv²= 16.0
x= 7.5  미는 힘의 일= 24.0  마찰의 일= -15.0  합=  9.0  ½mv²=  9.0
x=  10  미는 힘의 일= 24.0  마찰의 일= -20.0  합=  4.0  ½mv²=  4.0
x=11.5  미는 힘의 일= 24.0  마찰의 일= -23.0  합=  1.0  ½mv²=  1.0
x=  12  미는 힘의 일= 24.0  마찰의 일= -24.0  합=  0.0  ½mv²=  0.0
```

속도 칸은 2법칙 페이지에서 시간 순서로 구한 값이에요. 그런데 모든 위치에서 "일의 합"과 "½mv²"가 정확히 같아요. 4 m 지점에서 알짜일 16 J이 운동 에너지 16 J이 됐고, 그 뒤 마찰이 8 m 동안 16 J을 빼서 멈췄어요. 손이 넣은 24 J은 결국 모두 마찰을 거쳐 열로 바뀌었어요.

## 왜 이렇게 돼요?

1. 2법칙에서 가속도는 F ÷ m이에요. 가속도가 일정할 때의 식 v² = v₀² + 2·a·d(v₀: 처음 빠르기)에 a = F ÷ m 식을 넣고, 양변에 질량의 절반(½·m)을 곱하면 F·d = ½mv² − ½mv₀² 식이 나와요. 일-에너지 정리는 2법칙을 거리로 다시 쓴 거예요.
2. 그래서 빠르기의 제곱(v²)이 나와요. 같은 힘으로 같은 거리를 밀면, 처음 빠르기와 상관없이 빠르기의 제곱이 같은 양만큼 늘어요.
3. 수직인 힘이 일을 하지 않는 이유: 움직이는 방향의 몫이 없어서 빠르기를 못 바꾸고 방향만 바꿔요. 원운동의 구심력이 빠르기를 못 바꾸는 이유와 같아요.

## 이럴 땐 조심해요

- **"힘들다"와 일은 달라요**: 무거운 가방을 들고 가만히 서 있으면 팔은 지치지만 가방이 움직이지 않아 일은 0이에요. 가방을 들고 수평으로 걸어도, 들어 올리는 힘이 움직임과 수직이라 그 힘의 일은 0이에요.
- **음의 일**: 브레이크, 마찰, 공을 받는 손은 음의 일을 해서 운동 에너지를 줄여요.
- **위치 에너지의 기준점**: h = 0을 어디로 잡느냐에 따라 위치 에너지 값은 바뀌지만, 두 자리의 차이는 안 바뀌어요. 물리에서 쓰는 건 늘 차이예요.
- **빛에 가까운 속도**: 운동 에너지가 ½mv²라는 식은 빛의 속도보다 훨씬 느릴 때만 맞아요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**일 (거리로 쌓기)**

힘 × 움직인 거리를 쌓아요. 결과는 운동 에너지의 변화예요. 방향이 없는 스칼라예요.
:::
::: col
**충격량 (시간으로 쌓기)**

힘 × 걸린 시간을 쌓아요. 결과는 운동량의 변화예요. 방향이 있는 벡터예요.
:::
::::

같은 힘의 기록이라도 위치로 쌓느냐, 시간으로 쌓느냐에 따라 다른 정보가 나와요.

## 스스로 확인해 봐요

::: check
1 kg 공을 바닥에서 2 m 들어 올리는 데 필요한 최소 일은 얼마이고, 그 일은 어디에 저장될까요?

m·g·h = 1 × 9.8 × 2 = 19.6 J이에요. 중력 위치 에너지로 저장되고, 공을 놓으면 떨어지면서 다시 운동 에너지로 바뀌어요.
:::

::: check
수레를 6 N이 아니라 10 N으로 같은 4 m를 밀었다면, 손을 뗀 뒤 몇 m 더 가서 멈출까요?

4 m 지점의 운동 에너지는 (10 − 2) × 4 = 32 J이에요. 마찰 2 N이 32 J을 빼려면 16 m가 필요해요.
:::

::: check
일-에너지 정리를 통장 비유로 내 말로 설명해 보세요. 수레에서 입금과 출금은 각각 무엇이었나요?

운동 에너지가 잔액이에요. 손이 민 일 24 J이 입금, 마찰이 한 일 −24 J이 출금이에요. 잔액(½mv²)은 언제나 그때까지의 입출금 합과 같고, 둘이 같아진 12 m에서 잔액 0, 곧 멈춰요.
:::
