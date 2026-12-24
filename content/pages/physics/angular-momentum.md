---
{
  "title": "각운동량",
  "titleEn": "Angular Momentum and Its Conservation",
  "summary": "바깥 돌림힘이 없으면 회전 관성 × 각속도가 그대로라서, 몸을 움츠리면 더 빨리 돌아요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["rotation","angular-momentum","conservation"],
  "links": [
    {"to":"physics/momentum-conservation","kind":"builds_on","reason":"직선 운동량이 외력 없이 보존되듯 각운동량은 바깥 돌림힘 없이 보존돼요. 안에서 주고받는 힘이 짝으로 상쇄된다는 운동량 보존의 논리를 회전에 그대로 써요."},
    {"to":"physics/circular-centripetal","kind":"builds_on","reason":"원을 도는 점 하나의 각운동량은 질량 × 빠르기 × 반지름이에요. 원운동에서 배운 빠르기와 반지름이 각운동량 계산에 그대로 들어가요."},
    {"to":"physics/work-energy","kind":"related","reason":"스케이터가 팔을 당기면 회전 운동 에너지가 늘어나요. 늘어난 몫은 근육이 팔을 안쪽으로 당기며 한 일이라서, 일이 에너지를 바꾸는 장면을 회전에서 다시 볼 수 있어요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §11.2 Angular Momentum; §11.3 Conservation of Angular Momentum","url":"https://openstax.org/books/university-physics-volume-1/pages/11-3-conservation-of-angular-momentum","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §13.5 Kepler's Laws of Planetary Motion","url":"https://openstax.org/books/university-physics-volume-1/pages/13-5-keplers-laws-of-planetary-motion","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

피겨 스케이터가 제자리에서 돌다가 팔을 몸 쪽으로 당기면 갑자기 빨라져요. 아무도 밀어 주지 않았는데 왜 빨라질까요?

직선 운동의 규칙(힘이 없으면 속도 그대로)만으로는 설명이 안 돼요. 회전에는 회전만의 "그대로 남는 양"이 따로 있거든요. 이걸 알면 행성이 태양 가까이에서 빨라지는 이유, 팽이가 잘 안 쓰러지는 이유도 같은 말로 설명할 수 있어요.

## 이름부터 알고 가요

- **각속도(Angular Velocity)**: 1초에 도는 각도예요. 기호는 ω(오메가), 단위는 rad/s(라디안 매 초)예요. 라디안(radian)은 각도를 재는 단위이고, 한 바퀴가 2π 라디안(약 6.28)이에요.
- **회전 관성(Moment of Inertia)**: 회전을 바꾸기 어려운 정도예요. 기호는 I, 단위는 kg·m²예요. 질량이 회전축에서 멀리 퍼져 있을수록 커요. 점 하나라면 질량 × (축까지 거리)², 곧 I = m·r²예요.
- **각운동량(Angular Momentum)**: 회전 운동의 운동량이에요. 기호는 L이고 L = I·ω, 단위는 kg·m²/s예요. 원을 도는 점 하나라면 질량 × 빠르기 × 반지름, 곧 L = m·v·r이에요.
- **돌림힘(Torque)**: 회전을 바꾸는 힘의 효과예요. 기호는 τ(타우)이고, 힘 × 축까지의 수직 거리예요.
- **각운동량 보존(Conservation of Angular Momentum)**: 바깥에서 오는 돌림힘의 합이 0이면 각운동량이 그대로예요.

회전 관성은 회전판의 "질량"이라고 생각하면 쉬워요. 무거운 수레가 잘 안 빨라지듯, 팔을 벌려 질량이 멀리 퍼진 몸은 잘 안 돌아요.

## 한 칸씩 따라가 봐요

처음 상태부터 볼게요. 스케이터가 팔을 벌리고 1초에 1바퀴 돌아요. 회전 관성은 팔을 벌렸을 때 4.0 kg·m², 다 당겼을 때 1.6 kg·m²라고 **가정**할게요(실제 값은 체격마다 달라요). 얼음 마찰은 무시해요.

- 회전 관성 4.0 kg·m², 각속도 2π ≈ 6.28 rad/s
- 각운동량 4.0 × 2π ≈ 25.13 kg·m²/s

사건은 "팔을 조금 더 당김"이에요. 회전 관성이 4.0 → 3.2 → 2.4 → 1.6으로 줄어요. 규칙은 하나예요. **각운동량은 그대로 두고, 각속도를 각운동량 ÷ 회전 관성(ω = L ÷ I)으로 다시 구해요.**

::: sketch
```json
{"caption": "팔을 당기는 스케이터: 회전 관성이 줄어도 각운동량은 그대로, 각속도와 회전 에너지는 커져요", "kind": "frames", "width": 800, "height": 470, "frames": [{"title": "4.0 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "팔 벌림 · 회전 관성 4.0 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 360, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 60, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 360, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 60, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 234.3, "y": 232.4, "x2": 331.4, "y2": 161.8, "tone": "blue"}, {"id": "a2", "type": "line", "x": 185.7, "y": 267.6, "x2": 88.6, "y2": 338.2, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 331.4, "y": 161.8, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 88.6, "y": 338.2, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "body", "type": "circle", "x": 210, "y": 250, "r": 30, "fill": "solid"}, {"id": "arc0", "type": "line", "x": 386, "y": 250, "x2": 382.2, "y2": 213.4, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 382.2, "y": 213.4, "x2": 370.8, "y2": 178.4, "tone": "blue"}, {"id": "arc2", "type": "arrow", "x": 370.8, "y": 178.4, "x2": 352.4, "y2": 146.5, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "0.1초 동안 36° 돌아요", "tone": "blue", "size": 20}, {"id": "nL", "type": "text", "x": 440, "y": 76, "label": "각운동량 L", "size": 19}, {"id": "bL", "type": "box", "x": 440, "y": 98, "w": 251.3, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "vL", "type": "text", "x": 440, "y": 144, "label": "25.13 kg·m²/s", "size": 19}, {"id": "nw", "type": "text", "x": 440, "y": 191, "label": "각속도 ω", "size": 19}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 125.7, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "6.28 rad/s · 1.00 바퀴/s", "size": 19}, {"id": "nK", "type": "text", "x": 440, "y": 306, "label": "회전 운동 에너지 ½·I·ω²", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "79.0 J", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 126.3, "h": 24, "fill": "hachure"}], "note": "팔을 벌리고 1초에 1바퀴 돌아요. 각속도 6.28 rad/s, 각운동량은 4.0 × 2π ≈ **25.13 kg·m²/s**예요. 0.1초 동안 36° 돌아요.", "guess": {"ask": "팔을 당겨 회전 관성이 3.2가 되면 각속도는?", "choices": ["5.03 rad/s", "6.28 rad/s", "7.85 rad/s"], "answer": ["7.85 rad/s"]}}, {"title": "3.2 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "조금 당김 · 3.2 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 336.8, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 83.2, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 336.8, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 83.2, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 231.2, "y": 228.8, "x2": 299.6, "y2": 160.4, "tone": "blue"}, {"id": "a2", "type": "line", "x": 188.8, "y": 271.2, "x2": 120.4, "y2": 339.6, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 299.6, "y": 160.4, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 120.4, "y": 339.6, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 362.8, "y": 250, "x2": 359.8, "y2": 220.2, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 359.8, "y": 220.2, "x2": 351.1, "y2": 191.5, "tone": "blue"}, {"id": "arc2", "type": "line", "x": 351.1, "y": 191.5, "x2": 337, "y2": 165.1, "tone": "blue"}, {"id": "arc3", "type": "arrow", "x": 337, "y": 165.1, "x2": 318, "y2": 142, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "0.1초 동안 45° 돌아요", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 157.1, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "7.85 rad/s · 1.25 바퀴/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "98.7 J", "tone": "red", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 157.9, "h": 24, "fill": "hachure"}], "note": "회전 관성이 3.2로 줄었어요. 각운동량은 그대로 25.13이라 각속도는 25.13 ÷ 3.2 = **7.85 rad/s**(1.25바퀴/s)예요. 0.1초에 45°를 돌아요."}, {"title": "2.4 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "더 당김 · 2.4 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 308.2, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 111.8, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 308.2, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 111.8, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 225, "y": 224, "x2": 259.1, "y2": 165, "tone": "blue"}, {"id": "a2", "type": "line", "x": 195, "y": 276, "x2": 160.9, "y2": 335, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 259.1, "y": 165, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 160.9, "y": 335, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 334.2, "y": 250, "x2": 332.3, "y2": 228.4, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 332.3, "y": 228.4, "x2": 326.7, "y2": 207.5, "tone": "blue"}, {"id": "arc2", "type": "line", "x": 326.7, "y": 207.5, "x2": 317.6, "y2": 187.9, "tone": "blue"}, {"id": "arc3", "type": "line", "x": 317.6, "y": 187.9, "x2": 305.1, "y2": 170.2, "tone": "blue"}, {"id": "arc4", "type": "line", "x": 305.1, "y": 170.2, "x2": 289.8, "y2": 154.9, "tone": "blue"}, {"id": "arc5", "type": "arrow", "x": 289.8, "y": 154.9, "x2": 272.1, "y2": 142.4, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "0.1초 동안 60° 돌아요", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 209.4, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "10.47 rad/s · 1.67 바퀴/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "131.6 J", "tone": "red", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 210.6, "h": 24, "fill": "hachure"}], "note": "2.4로 더 당기면 각속도 **10.47 rad/s**(1.67바퀴/s)예요. 파란 각운동량 막대는 ==한 번도 안 바뀌었어요==.", "guess": {"ask": "회전 관성 1.6이면 1초에 몇 바퀴?", "choices": ["1.6바퀴", "2.5바퀴", "4바퀴"], "answer": ["2.5바퀴"]}}, {"title": "1.6 kg·m²", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "다 당김 · 1.6 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 266.7, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 153.3, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 266.7, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 153.3, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 210, "y": 220, "x2": 210, "y2": 193.3, "tone": "blue"}, {"id": "a2", "type": "line", "x": 210, "y": 280, "x2": 210, "y2": 306.7, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 210, "y": 193.3, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 210, "y": 306.7, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 292.7, "y": 250, "x2": 291.1, "y2": 233.9, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 291.1, "y": 233.9, "x2": 286.4, "y2": 218.4, "tone": "blue"}, {"id": "arc2", "type": "line", "x": 286.4, "y": 218.4, "x2": 278.8, "y2": 204.1, "tone": "blue"}, {"id": "arc3", "type": "line", "x": 278.8, "y": 204.1, "x2": 268.5, "y2": 191.5, "tone": "blue"}, {"id": "arc4", "type": "line", "x": 268.5, "y": 191.5, "x2": 255.9, "y2": 181.2, "tone": "blue"}, {"id": "arc5", "type": "line", "x": 255.9, "y": 181.2, "x2": 241.6, "y2": 173.6, "tone": "blue"}, {"id": "arc6", "type": "line", "x": 241.6, "y": 173.6, "x2": 226.1, "y2": 168.9, "tone": "blue"}, {"id": "arc7", "type": "arrow", "x": 226.1, "y": 168.9, "x2": 210, "y2": 167.3, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "0.1초 동안 90° 돌아요", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 314.2, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "15.71 rad/s · 2.50 바퀴/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "197.4 J", "tone": "red", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 315.8, "h": 24, "fill": "hachure"}], "note": "다 당기면 회전 관성 1.6, 각속도 **15.71 rad/s**, 1초에 2.5바퀴예요. 0.1초에 90°, 처음의 2.5배예요.", "guess": {"ask": "늘어난 회전 에너지는 어디서 왔을까요?", "choices": ["얼음", "팔 근육의 일", "각운동량"], "answer": ["팔 근육의 일"]}}, {"title": "에너지 장부", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "에너지는 늘었어요", "size": 22}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "15.71 rad/s · 2.50 바퀴/s", "size": 19}, {"id": "bK", "type": "box", "x": 440, "y": 328, "w": 126.3, "h": 24, "fill": "hachure"}, {"id": "bG", "type": "box", "x": 566.3, "y": 328, "w": 189.5, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "gL", "type": "text", "x": 440, "y": 406, "label": "+118.4 J = 근육이 한 일", "tone": "red", "size": 19}], "note": "회전 운동 에너지는 79.0 J에서 197.4 J로 **118.4 J** 늘었어요. 팔을 안쪽으로 끌어오는 동안 ==근육이 한 일==이 그만큼이에요.", "guess": {"ask": "다시 팔을 벌리면 1초에 몇 바퀴?", "choices": ["1바퀴", "2.5바퀴", "6.25바퀴"], "answer": ["1바퀴"]}}, {"title": "다시 벌림", "remove": ["arc3", "arc4", "arc5", "arc6", "arc7", "bG", "gL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "다시 팔 벌림 · 4.0 kg·m²", "size": 22}, {"id": "g1", "type": "line", "x": 240, "y": 250, "x2": 360, "y2": 250, "tone": "gray"}, {"id": "g2", "type": "line", "x": 180, "y": 250, "x2": 60, "y2": 250, "tone": "gray"}, {"id": "gh1", "type": "circle", "x": 360, "y": 250, "r": 10, "tone": "gray"}, {"id": "gh2", "type": "circle", "x": 60, "y": 250, "r": 10, "tone": "gray"}, {"id": "a1", "type": "line", "x": 234.3, "y": 232.4, "x2": 331.4, "y2": 161.8, "tone": "blue"}, {"id": "a2", "type": "line", "x": 185.7, "y": 267.6, "x2": 88.6, "y2": 338.2, "tone": "blue"}, {"id": "h1", "type": "circle", "x": 331.4, "y": 161.8, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "h2", "type": "circle", "x": 88.6, "y": 338.2, "r": 11, "tone": "blue", "fill": "solid"}, {"id": "arc0", "type": "line", "x": 386, "y": 250, "x2": 382.2, "y2": 213.4, "tone": "blue"}, {"id": "arc1", "type": "line", "x": 382.2, "y": 213.4, "x2": 370.8, "y2": 178.4, "tone": "blue"}, {"id": "arc2", "type": "arrow", "x": 370.8, "y": 178.4, "x2": 352.4, "y2": 146.5, "tone": "blue"}, {"id": "arcL", "type": "text", "x": 40, "y": 440, "label": "0.1초 동안 36° 돌아요", "tone": "blue", "size": 20}, {"id": "bw", "type": "box", "x": 440, "y": 213, "w": 125.7, "h": 24, "fill": "hachure"}, {"id": "vw", "type": "text", "x": 440, "y": 259, "label": "6.28 rad/s · 1.00 바퀴/s", "tone": "red", "size": 19}, {"id": "vK", "type": "text", "x": 440, "y": 374, "label": "79.0 J", "tone": "red", "size": 19}], "note": "다시 팔을 벌려 4.0으로 돌아가면 각속도도 6.28 rad/s, 1초에 1바퀴로 돌아와요. 회전 에너지 **118.4 J**이 빠져나가 79.0 J이 돼요."}]}
```
:::

위에서 내려다본 스케이터예요. 회색 팔은 출발 자세, 파란 팔은 0.1초 뒤 자세라서, 그 사이 벌어진 각도가 빠르기를 보여 줘요. 오른쪽 막대는 위에서부터 각운동량, 각속도, 회전 운동 에너지예요.

같은 계산을 코드로 해 봐요.

```python
import math

L = 4.0 * (2 * math.pi * 1.0)      # 처음: I = 4.0 kg·m², 1초에 1바퀴 → L = I·ω
for I in (4.0, 3.2, 2.4, 1.6):      # 팔을 당기며 줄어드는 회전 관성(가정 값)
    w = L / I                       # 각운동량 보존: ω = L ÷ I
    K = 0.5 * I * w ** 2            # 회전 운동 에너지 ½·I·ω²
    print(f"I={I:.1f}  ω={w:5.2f} rad/s = {w / (2 * math.pi):.2f} 바퀴/s  L={I * w:5.2f}  K={K:6.1f} J")
```

실행 결과

```text
I=4.0  ω= 6.28 rad/s = 1.00 바퀴/s  L=25.13  K=  79.0 J
I=3.2  ω= 7.85 rad/s = 1.25 바퀴/s  L=25.13  K=  98.7 J
I=2.4  ω=10.47 rad/s = 1.67 바퀴/s  L=25.13  K= 131.6 J
I=1.6  ω=15.71 rad/s = 2.50 바퀴/s  L=25.13  K= 197.4 J
```

회전 관성이 2.5분의 1이 되자 회전은 2.5배 빨라졌어요. 각운동량은 끝까지 25.13이에요. 그런데 회전 운동 에너지(½·I·ω²)는 79.0 J에서 197.4 J로 **늘었어요**.

## 왜 이렇게 돼요?

1. 팔을 당기는 힘은 몸 안에서 주고받는 힘이고, 축 쪽을 향해요. 그래서 회전을 바꾸는 바깥 돌림힘이 없고 각운동량이 유지돼요.
2. 곱(L = I·ω)이 그대로인데 회전 관성이 줄면 각속도가 커질 수밖에 없어요.
3. 에너지는 그대로가 아니에요. 팔을 안쪽으로 끌어오려면 원을 도는 데 필요한 힘보다 세게 당겨야 하고, 그동안 근육이 일을 해요. 늘어난 118.4 J이 바로 그 일이에요.
4. 행성도 같아요. 중력은 늘 태양 쪽을 향해서 돌림힘이 없으니 m·v·r이 그대로예요. 태양에 가까워져 거리가 줄면 빨라져요. 케플러 2법칙("같은 시간에 같은 넓이를 쓸고 지나가요")이 이 보존의 다른 표현이에요(OpenStax §13.5).

## 이럴 땐 조심해요

- **바깥 돌림힘이 있으면 줄어요**: 얼음 마찰과 공기 저항이 조금씩 각운동량을 빼 가서, 결국 회전이 멈춰요.
- **회전 관성은 축마다 달라요**: 같은 몸도 세로축으로 돌 때와 공중제비를 돌 때 값이 달라요. 이 계산은 세로축 하나만 봐요.
- **각운동량에도 방향이 있어요**: 팽이와 자전거 바퀴가 잘 안 쓰러지는 건, 각운동량의 방향을 바꾸는 데도 돌림힘이 필요해서예요. 방향이 천천히 도는 세차 운동(Precession)은 이 페이지 범위를 넘어요(OpenStax §11.4).
- **에너지 보존과 헷갈리지 마세요**: 각운동량은 그대로인데 운동 에너지는 2.5배가 됐어요. 두 양은 따로 따져야 해요.

## 비슷한 것과 견줘 봐요

직선 운동과 회전은 하나씩 짝이 맞아요.

| 직선 운동 | 회전 운동 |
|---|---|
| 질량 m | 회전 관성 I |
| 속도 v | 각속도 ω |
| 운동량 p = m·v | 각운동량 L = I·ω |
| 힘 F | 돌림힘 τ |
| 외력이 0이면 운동량 보존 | 바깥 돌림힘이 0이면 각운동량 보존 |

다른 점이 하나 있어요. 직선에서는 물체가 스스로 질량을 바꾸지 못하지만, 회전에서는 팔만 당겨도 회전 관성이 바뀌어요. 그래서 "아무도 안 밀었는데 빨라지는" 일이 회전에서만 보여요.

## 스스로 확인해 봐요

::: check
스케이터가 다시 팔을 벌려 회전 관성이 1.6에서 4.0으로 돌아가면 회전은 어떻게 될까요? 에너지는요?

각운동량이 그대로라서 각속도가 2.5분의 1로 줄어 다시 1초에 1바퀴가 돼요. 회전 운동 에너지 197.4 J 가운데 118.4 J이 빠져나가요. 팔이 바깥으로 끌려 나가는 동안 근육이 그만큼을 받아 내요.
:::

::: check
줄에 매단 공이 반지름 1 m에서 2 m/s로 돌아요. 줄을 가운데 구멍으로 당겨 반지름을 0.5 m로 줄이면 빠르기는 얼마일까요?

줄의 힘은 중심을 향해서 돌림힘이 없어요. 그래서 m·v·r이 그대로예요. 2 × 1 = v × 0.5에서 4 m/s예요.
:::

::: check
안 보고 다시 만들어 보기: 회전 관성 4.0, 3.2, 2.4, 1.6마다 각속도와 회전 운동 에너지를 표로 적어 보세요.

각운동량 25.13을 회전 관성으로 나누면 각속도가 6.28, 7.85, 10.47, 15.71 rad/s예요. ½·I·ω²는 79.0, 98.7, 131.6, 197.4 J이에요.
:::
