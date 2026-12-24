---
{
  "title": "운동량 보존과 충돌",
  "titleEn": "Conservation of Linear Momentum · Elastic and Inelastic Collisions",
  "summary": "외력이 없으면 충돌 전후 운동량의 합은 같아요. 운동 에너지는 충돌 종류에 따라 줄 수 있어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["momentum","collision","conservation"],
  "links": [
    {"to":"physics/newton-third","kind":"builds_on","reason":"부딪히는 두 물체는 같은 시간 동안 같은 크기의 힘을 반대로 받아요. 그래서 운동량 변화가 반대로 같아 합이 바뀌지 않아요."},
    {"to":"physics/momentum-impulse","kind":"builds_on","reason":"충돌을 '두 물체가 주고받은 충격량'으로 적으면 A는 그만큼 운동량을 잃고 B는 그만큼 얻어요. 이 표기가 과정 그림의 기준이에요."},
    {"to":"data-db/transactions-acid","kind":"related","reason":"계좌 이체는 한쪽에서 빼고 다른 쪽에 더하는 두 쓰기가 함께 일어나야 총액이 지켜져요. 원자성은 짝 없는 힘처럼 '한쪽만 반영'되는 일을 막아요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §9.3 Conservation of Linear Momentum","url":"https://openstax.org/books/university-physics-volume-1/pages/9-3-conservation-of-linear-momentum","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §9.4 Types of Collisions","url":"https://openstax.org/books/university-physics-volume-1/pages/9-4-types-of-collisions","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

수레 두 대가 부딪힌 **직후**, 각자 얼마나 빠르게 움직일까요?

부딪히는 0.05초 동안 범퍼 사이의 힘은 순간마다 바뀌고, 그 모양을 재기도 어려워요. 당구, 교통사고 재구성, 입자 실험이 모두 같은 처지예요. 운동량 보존은 충돌 중간의 복잡한 힘을 몰라도 "전의 합 = 후의 합"이라는 식 하나를 줘요.

여기에 운동 에너지는 왜 보존되지 않을 수 있는지까지 보면, 충돌이 "튕기는지, 달라붙는지"를 그림 하나로 이해할 수 있어요.

## 이름부터 알고 가요

- **운동량(Momentum)**: 질량 × 속도예요. 기호로 p = m·v이고, 단위는 kg·m/s예요. 방향이 있어요.
- **계(System)**와 **고립계(Isolated System)**: 계는 분석하려고 묶은 물체들이에요. 바깥에서 오는 힘(외력)의 합이 0이면 고립계예요.
- **운동량 보존 법칙(Conservation of Linear Momentum)**: 고립계의 운동량 합은 바뀌지 않아요.
- **충격량(Impulse)**: 힘 × 시간을 충돌 동안 쌓은 양이에요. 기호는 J이고 단위는 운동량과 같은 kg·m/s예요. 이 페이지에서 충격량은 "A가 B에 준 충격량"이에요.
- **운동 에너지(Kinetic Energy)**: ½ × 질량 × 속도²예요. 단위는 J(줄)이에요.
- **탄성 충돌(Elastic Collision)**: 운동 에너지 합까지 보존되는 충돌이에요.
- **비탄성 충돌(Inelastic Collision)**: 운동 에너지 일부가 열, 소리, 변형으로 바뀌는 충돌이에요. 그중 두 물체가 붙어서 같이 움직이면 **완전 비탄성 충돌(Perfectly Inelastic Collision)**이에요.
- **반발 계수(Coefficient of Restitution)**: (멀어지는 상대 속력) ÷ (다가오는 상대 속력)이에요. 기호는 e이고, 탄성이면 1, 완전 비탄성이면 0이에요.

비유하자면 **두 사람 사이의 송금**이에요. 운동량은 돈처럼 한쪽에서 빠진 만큼 다른 쪽에 들어가요. 그래서 두 사람의 잔고를 합친 금액은 그대로예요. 운동 에너지는 다르죠. 송금할 때 수수료(열, 소리)가 빠져나갈 수 있어요.

## 처음엔 이렇게 생겼어요

마찰 없는 레일 위예요. 오른쪽을 +로 잡아요. B 앞에는 용수철 범퍼가 달려 있어요.

| | 질량 | 속도 | 운동량 | 운동 에너지 |
|---|---|---|---|---|
| 수레 A | 2 kg | 3 m/s | 6 kg·m/s | 9 J |
| 수레 B | 1 kg | 0 m/s | 0 | 0 J |
| **합** | | | **6 kg·m/s** | **9 J** |

사건은 "범퍼를 통해 충격량이 조금씩 오감"이에요. A가 B에 충격량을 주면, 3법칙에 따라 B도 A에 같은 크기의 충격량을 반대로 줘요. 그래서 충격량이 1 오갈 때마다 A의 속도는 1 ÷ 2 = 0.5 m/s 줄고, B의 속도는 1 ÷ 1 = 1 m/s 늘어요.

## 한 칸씩 따라가 봐요

충격량이 1씩 오갈 때마다 세 가지를 고쳐요.

1. A의 속도에서 0.5 m/s를 빼고, B의 속도에 1 m/s를 더해요.
2. 각자 운동량(질량 × 속도)과 운동 에너지(½ × 질량 × 속도²)를 다시 구해요.
3. 처음 운동 에너지 9 J에서 모자란 몫은 눌린 범퍼에 들어 있어요.

::: sketch
```json
{"caption": "2 kg 수레 A가 3 m/s로 와서 멈춰 있는 1 kg 수레 B와 부딪힐 때: 속도, 운동량, 에너지", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "① 닿기 직전", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "① 닿기 직전", "size": 22}, {"id": "jl", "type": "text", "x": 369.3, "y": 58, "label": "주고받은 충격량 0 kg·m/s", "tone": "gray", "size": 18}, {"id": "rail", "type": "line", "x": 20, "y": 170, "x2": 620, "y2": 170, "tone": "gray"}, {"id": "A", "type": "box", "x": 170, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "B", "type": "box", "x": 330, "y": 120, "w": 100, "h": 50, "label": "B 1 kg", "size": 20}, {"id": "bump", "type": "box", "x": 290, "y": 132, "w": 40, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "lv", "type": "text", "x": 24, "y": 98, "label": "속도", "size": 19}, {"id": "lp", "type": "text", "x": 24, "y": 220, "label": "운동량", "size": 19}, {"id": "le", "type": "text", "x": 24, "y": 312, "label": "에너지", "size": 19}, {"id": "vA", "type": "arrow", "x": 230, "y": 98, "x2": 320, "y2": 98, "label": "3 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 230, "y": 220, "x2": 350, "y2": 220, "label": "6", "size": 18}, {"id": "vB", "type": "text", "x": 374, "y": 84, "label": "0", "tone": "blue", "size": 18}, {"id": "pB", "type": "text", "x": 374, "y": 206, "label": "0", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "운동량 합 = 6 + 0 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 450, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eT", "type": "line", "x": 570, "y": 290, "x2": 570, "y2": 334, "tone": "gray"}, {"id": "eTl", "type": "text", "x": 578, "y": 312, "label": "9 J", "tone": "gray", "size": 18}, {"id": "k0", "type": "box", "x": 120, "y": 348, "w": 16, "h": 16, "tone": "blue", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 9 J", "size": 18}, {"id": "k1", "type": "box", "x": 270, "y": 348, "w": 16, "h": 16, "tone": "yellow", "fill": "hachure"}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 0 J", "size": 18}, {"id": "k2", "type": "box", "x": 420, "y": 348, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "범퍼 0 J", "size": 18}], "note": "A가 3 m/s로 와서 범퍼에 막 닿았어요. 운동량은 A가 **6**, B가 0이라 합 6이에요. 운동 에너지는 A 혼자 9 J이에요.", "guess": {"ask": "충격량 1이 오가면 A의 속도는?", "choices": ["2 m/s", "2.5 m/s", "3 m/s"], "answer": ["2.5 m/s"]}}, {"title": "② 충격량 1", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "② 범퍼가 눌리는 중", "size": 22}, {"id": "jl", "type": "text", "x": 369.3, "y": 58, "label": "주고받은 충격량 1 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 190.8, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "bump", "type": "box", "x": 310.8, "y": 132, "w": 19.2, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 250.8, "y": 98, "x2": 325.8, "y2": 98, "label": "2.5 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 250.8, "y": 220, "x2": 350.8, "y2": 220, "label": "5", "size": 18}, {"id": "vB", "type": "arrow", "x": 380, "y": 98, "x2": 410, "y2": 98, "label": "1 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 380, "y": 220, "x2": 400, "y2": 220, "label": "1", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "운동량 합 = 5 + 1 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 312.5, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 432.5, "y": 298, "w": 25, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "eS", "type": "box", "x": 457.5, "y": 298, "w": 112.5, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 6.25 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 0.5 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "범퍼 2.25 J", "size": 18}], "note": "충격량 1이 오갔어요. A는 운동량 1을 잃고(질량 2라 속도는 0.5 줄어) **2.5 m/s**, B는 1을 얻어 **1 m/s**예요. 운동량 합은 ==그대로 6==인데 운동 에너지 합은 6.75 J로 줄었어요. 빠진 2.25 J은 눌린 범퍼에 들어 있어요.", "guess": {"ask": "두 수레의 속도가 같아지는 건 충격량이 얼마일 때일까요?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "③ 충격량 2", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "③ 가장 많이 눌림", "size": 22}, {"id": "jl", "type": "text", "x": 369.3, "y": 58, "label": "주고받은 충격량 2 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 194, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "bump", "type": "box", "x": 314, "y": 132, "w": 16, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 254, "y": 98, "x2": 314, "y2": 98, "label": "2 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 254, "y": 220, "x2": 334, "y2": 220, "label": "4", "size": 18}, {"id": "vB", "type": "arrow", "x": 380, "y": 98, "x2": 440, "y2": 98, "label": "2 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 380, "y": 220, "x2": 420, "y2": 220, "label": "2", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "운동량 합 = 4 + 2 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 200, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 320, "y": 298, "w": 100, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "eS", "type": "box", "x": 420, "y": 298, "w": 150, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 4 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 2 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "범퍼 3 J", "size": 18}], "note": "두 수레 속도가 **2 m/s로 같아졌어요**. 더는 가까워지지 않으니 범퍼가 가장 많이 눌린 순간이고, 범퍼에 3 J이 들어 있어요. 어떤 충돌이든 이 순간을 지나요.", "guess": {"ask": "범퍼가 3 J을 모두 돌려주면, 끝날 때 B의 속도는?", "choices": ["2 m/s", "3 m/s", "4 m/s"], "answer": ["4 m/s"]}}, {"title": "④ 충격량 3", "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "④ 범퍼가 펴지는 중", "size": 22}, {"id": "jl", "type": "text", "x": 369.3, "y": 58, "label": "주고받은 충격량 3 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 190.8, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "bump", "type": "box", "x": 310.8, "y": 132, "w": 19.2, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 250.8, "y": 98, "x2": 295.8, "y2": 98, "label": "1.5 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 250.8, "y": 220, "x2": 310.8, "y2": 220, "label": "3", "size": 18}, {"id": "vB", "type": "arrow", "x": 380, "y": 98, "x2": 470, "y2": 98, "label": "3 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 380, "y": 220, "x2": 440, "y2": 220, "label": "3", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "운동량 합 = 3 + 3 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 112.5, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 232.5, "y": 298, "w": 225, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "eS", "type": "box", "x": 457.5, "y": 298, "w": 112.5, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 2.25 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 4.5 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "범퍼 2.25 J", "size": 18}], "note": "범퍼가 펴지면서 저장했던 에너지를 돌려주고 B를 더 밀어내요. A 1.5 m/s, B 3 m/s예요. 범퍼에 남은 2.25 J은 ②와 같아요. 같은 만큼 눌려 있으니까요."}, {"title": "⑤ 충격량 4, 떨어짐", "remove": ["eS"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑤ 떨어짐 (탄성 충돌 끝)", "size": 22}, {"id": "jl", "type": "text", "x": 369.3, "y": 58, "label": "주고받은 충격량 4 kg·m/s", "tone": "gray", "size": 18}, {"id": "A", "type": "box", "x": 170, "y": 120, "w": 120, "h": 50, "label": "A 2 kg", "size": 20}, {"id": "B", "type": "box", "x": 360, "y": 120, "w": 100, "h": 50, "label": "B 1 kg", "size": 20}, {"id": "bump", "type": "box", "x": 320, "y": 132, "w": 40, "h": 26, "tone": "gray", "fill": "hachure"}, {"id": "vA", "type": "arrow", "x": 230, "y": 98, "x2": 260, "y2": 98, "label": "1 m/s", "tone": "blue", "size": 18}, {"id": "pA", "type": "arrow", "x": 230, "y": 220, "x2": 270, "y2": 220, "label": "2", "size": 18}, {"id": "vB", "type": "arrow", "x": 410, "y": 98, "x2": 530, "y2": 98, "label": "4 m/s", "tone": "blue", "size": 18}, {"id": "pB", "type": "arrow", "x": 410, "y": 220, "x2": 490, "y2": 220, "label": "4", "size": 18}, {"id": "sum", "type": "text", "x": 120, "y": 262, "label": "운동량 합 = 2 + 4 = 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "eA", "type": "box", "x": 120, "y": 298, "w": 50, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "eB", "type": "box", "x": 170, "y": 298, "w": 400, "h": 28, "tone": "yellow", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 144, "y": 356, "label": "A 1 J", "size": 18}, {"id": "kt1", "type": "text", "x": 294, "y": 356, "label": "B 8 J", "size": 18}, {"id": "kt2", "type": "text", "x": 444, "y": 356, "label": "범퍼 0 J", "size": 18}], "note": "범퍼가 다 펴져 떨어졌어요. A 1 m/s, B 4 m/s이고, 운동량 합 6과 운동 에너지 합 9 J이 ==둘 다 처음과 같아요==. 다가오던 상대 속력 3 m/s가 멀어지는 상대 속력 3 m/s(4 − 1)로 바뀌었어요.", "guess": {"ask": "두 수레가 붙어 버리면(완전 비탄성) 잃는 에너지는?", "choices": ["0 J", "2.25 J", "3 J"], "answer": ["3 J"]}}, {"title": "⑥ 세 가지 끝", "remove": ["jl", "rail", "A", "B", "bump", "lv", "lp", "le", "vA", "pA", "vB", "pB", "sum", "eA", "eB", "eT", "eTl"], "add": [{"id": "title", "type": "text", "x": 24, "y": 28, "label": "⑥ 끝나는 방식 세 가지", "size": 22}, {"id": "n0", "type": "text", "x": 24, "y": 78, "label": "탄성: A 1 m/s, B 4 m/s", "size": 19}, {"id": "a0", "type": "box", "x": 24, "y": 94, "w": 50, "h": 28, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b0", "type": "box", "x": 74, "y": 94, "w": 400, "h": 28, "label": "8", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "r0", "type": "text", "x": 486, "y": 108, "label": "잃음 0 J", "tone": "gray", "size": 19}, {"id": "n1", "type": "text", "x": 24, "y": 164, "label": "반발 계수 0.5: A 1.5 m/s, B 3 m/s", "size": 19}, {"id": "a1", "type": "box", "x": 24, "y": 180, "w": 112.5, "h": 28, "label": "2.25", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b1", "type": "box", "x": 136.5, "y": 180, "w": 225, "h": 28, "label": "4.5", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "l1", "type": "box", "x": 361.5, "y": 180, "w": 112.5, "h": 28, "label": "2.25", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "r1", "type": "text", "x": 486, "y": 194, "label": "잃음 2.25 J", "tone": "gray", "size": 19}, {"id": "n2", "type": "text", "x": 24, "y": 250, "label": "완전 비탄성 (붙음): A 2 m/s, B 2 m/s", "size": 19}, {"id": "a2", "type": "box", "x": 24, "y": 266, "w": 200, "h": 28, "label": "4", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b2", "type": "box", "x": 224, "y": 266, "w": 100, "h": 28, "label": "2", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "l2", "type": "box", "x": 324, "y": 266, "w": 150, "h": 28, "label": "3", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "r2", "type": "text", "x": 486, "y": 280, "label": "잃음 3 J", "tone": "gray", "size": 19}, {"id": "p", "type": "text", "x": 24, "y": 340, "label": "운동량 합: 세 경우 모두 6 kg·m/s", "tone": "blue", "size": 19}, {"id": "k0", "type": "box", "x": 24, "y": 364, "w": 16, "h": 16, "tone": "blue", "fill": "hachure"}, {"id": "kt0", "type": "text", "x": 48, "y": 372, "label": "A", "size": 18}, {"id": "k1", "type": "box", "x": 88, "y": 364, "w": 16, "h": 16, "tone": "yellow", "fill": "hachure"}, {"id": "kt1", "type": "text", "x": 112, "y": 372, "label": "B", "size": 18}, {"id": "k2", "type": "box", "x": 152, "y": 364, "w": 16, "h": 16, "tone": "gray", "fill": "hachure"}, {"id": "kt2", "type": "text", "x": 176, "y": 372, "label": "잃음 (열·소리·변형)", "size": 18}], "note": "범퍼가 에너지를 얼마나 돌려주느냐에 따라 끝이 셋으로 갈려요. 다 돌려주면 탄성(잃음 0), 절반쯤이면 2.25 J, 하나도 안 돌려주고 붙어 버리면 3 J을 잃어요. **운동량 합은 세 경우 모두 6**이에요."}]}
```
:::

파란 화살표는 속도, 검은 화살표는 운동량이고 길이는 값에 비례해요. 아래 막대는 9 J을 A의 운동 에너지(파랑), B의 운동 에너지(노랑), 범퍼에 저장된 몫(회색)으로 나눈 거예요.

같은 계산을 코드로 돌렸어요.

```python
mA, mB = 2.0, 1.0            # 수레 질량(kg)
uA, uB = 3.0, 0.0            # 충돌 전 속도(m/s)
K0 = 0.5 * mA * uA ** 2 + 0.5 * mB * uB ** 2

def after(J):
    """A가 B에 충격량 J를 줬어요(3법칙: B도 A에 -J를 줘요)."""
    vA = uA - J / mA
    vB = uB + J / mB
    p = mA * vA + mB * vB
    K = 0.5 * mA * vA ** 2 + 0.5 * mB * vB ** 2
    return vA, vB, p, K

print(" J    vA    vB    p     K    범퍼에 저장/손실")
for J in (0, 1, 2, 3, 4):
    vA, vB, p, K = after(J)
    print(f"{J:2}  {vA:4.1f}  {vB:4.1f}  {p:4.1f}  {K:4.2f}  {K0 - K:4.2f}")

for e, name in ((1.0, "탄성"), (0.5, "반발 계수 0.5"), (0.0, "완전 비탄성")):
    J = (1 + e) * (mA * mB / (mA + mB)) * (uA - uB)   # 끝날 때까지 오간 충격량
    vA, vB, p, K = after(J)
    print(f"{name}: vA={vA:.1f}, vB={vB:.1f}, p={p:.1f}, K={K:.2f}, 잃은 K={K0 - K:.2f}")
```

실행 결과

```text
 J    vA    vB    p     K    범퍼에 저장/손실
 0   3.0   0.0   6.0  9.00  0.00
 1   2.5   1.0   6.0  6.75  2.25
 2   2.0   2.0   6.0  6.00  3.00
 3   1.5   3.0   6.0  6.75  2.25
 4   1.0   4.0   6.0  9.00  0.00
탄성: vA=1.0, vB=4.0, p=6.0, K=9.00, 잃은 K=0.00
반발 계수 0.5: vA=1.5, vB=3.0, p=6.0, K=6.75, 잃은 K=2.25
완전 비탄성: vA=2.0, vB=2.0, p=6.0, K=6.00, 잃은 K=3.00
```

운동량 칸(p)은 모든 줄에서 6.0인데, 운동 에너지 칸(K)은 줄마다 달라요. 이 차이가 이 페이지의 핵심이에요.

## 왜 이렇게 돼요?

**운동량은 왜 언제나 보존될까요?**

1. 충돌 중 A가 받는 힘과 B가 받는 힘은 3법칙에 따라 매 순간 크기가 같고 방향이 반대예요.
2. 두 힘은 **같은 시간 동안** 작용해요. 닿아 있는 시간은 하나뿐이니까요.
3. 그래서 충격량(힘 × 시간)도 크기가 같고 방향이 반대예요. A의 운동량 변화와 B의 운동량 변화를 더하면 0이에요.
4. 힘의 모양(세기가 어떻게 바뀌었는지)과 상관없이 성립해요. 그래서 충돌 중간을 몰라도 돼요.

**운동 에너지는 왜 보존되지 않을 수 있을까요?**

1. 운동 에너지를 바꾸는 건 일(힘 × **이동 거리**)이에요.
2. 두 힘은 크기가 같지만, 닿아 있는 동안 두 수레가 **움직인 거리는 달라요**. 범퍼가 눌리는 동안 A가 B보다 더 많이 나아가기 때문이에요.
3. 예를 들어 눌리는 동안 힘이 40 N으로 일정했다면 0.05초가 걸려요(40 × 0.05 = 충격량 2). A는 평균 2.5 m/s로 0.125 m, B는 평균 1 m/s로 0.05 m를 가요. A가 받은 일은 −40 × 0.125 = −5 J, B는 +40 × 0.05 = +2 J, 합은 −3 J이에요. 이 3 J이 범퍼가 눌린 길이 0.075 m 안에 저장돼요.
4. 범퍼가 펴질 때 이 에너지를 다 돌려주면 탄성, 일부만 돌려주면 비탄성이에요. 시간은 두 물체에 공통이고 거리는 공통이 아니라는 것, 이 하나가 두 보존량의 운명을 갈라요.

::: why
작용·반작용은 같은 **시간** 동안 작용하니까 충격량은 늘 서로 지워져요. 하지만 같은 **거리** 동안 작용한다는 보장은 없어서, 일은 지워지지 않을 수 있어요.
:::

## 이럴 땐 조심해요

- **외력이 있으면**: 레일 마찰이나 중력처럼 바깥 힘이 있으면 계의 운동량도 바뀌어요. 다만 충돌이 아주 짧으면 그동안 외력의 충격량이 작아서 "충돌 직전·직후"는 보존으로 어림할 수 있어요.
- **계를 잘못 잡으면**: A만 계로 잡으면 B가 주는 힘이 외력이라 A의 운동량은 바뀌어요. 보존을 쓰려면 힘을 주고받는 두 물체를 모두 계에 넣어야 해요.
- **폭발은 완전 비탄성 충돌을 거꾸로 돌린 모습이에요**: 3법칙 페이지의 두 스케이터는 운동량이 0에서 0으로 그대로였지만, 운동 에너지는 0 J에서 ½ × 50 × 1.2² + ½ × 75 × 0.8² = 36 + 24 = 60 J로 늘었어요. 근육의 화학 에너지가 들어온 거예요.
- **2차원 충돌**: 운동량은 방향이 있어서 가로 성분과 세로 성분이 **각각** 보존돼요. 당구공이 비스듬히 부딪혀도 성분별로 식을 세워요.
- **운동 에너지가 늘 수는 없을까요?** 폭약이나 미리 눌러 둔 용수철 같은 바깥 에너지원이 없으면, 충돌 뒤 운동 에너지는 처음보다 클 수 없어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**탄성 충돌**

- 운동량이 보존돼요.
- 운동 에너지도 보존돼요.
- 범퍼가 받은 에너지를 다 돌려줘요.
- 멀어지는 상대 속력 = 다가오는 상대 속력이에요.
- 예: 단단한 당구공(거의 탄성)
:::
::: col
**완전 비탄성 충돌**

- 운동량이 보존돼요.
- 운동 에너지 일부를 잃어요 (이 예에서 3 J).
- 눌린 채 돌아오지 않아요.
- 두 물체가 같은 속도로 붙어 가요.
- 예: 찰흙 덩어리, 연결되는 열차 칸
:::
::::

에너지 보존 페이지의 스케이터와도 견줘 볼 만해요. 거기서는 마찰이 없으면 역학적 에너지가 지켜졌죠. 충돌에서는 마찰이 없어도 범퍼가 에너지를 다 돌려주지 않으면 운동 에너지가 줄어요. 운동량은 어느 쪽이든 꿋꿋하게 6이고요.

::: fold
**JavaScript를 안다면**

운동량 합은 "모든 연산 뒤에도 참이어야 하는 불변식"이고, 운동 에너지 합은 "특정 연산(탄성)에서만 지켜지는 성질"이에요. 위 코드에서 `p` 값은 모든 줄에서 6.0인데 `K` 값은 줄마다 달랐죠. 은행 이체에서 총액이 지켜지는 건 빼기와 더하기가 늘 짝으로 일어나기 때문이에요. 운동량도 작용·반작용이 늘 짝이라서 지켜져요.

```javascript
// 이체 하나 = 두 계좌에 반대 부호로 두 번 적기
const balances = { A: 6, B: 0 };
function transfer(from, to, amount) {
  balances[from] -= amount;
  balances[to] += amount;
}
for (const J of [1, 1, 1, 1]) transfer("A", "B", J);  // 충격량 1씩 네 번
console.log(balances, balances.A + balances.B);
```

실행 결과

```text
{ A: 2, B: 4 } 6
```

탄성 충돌이 끝났을 때의 운동량(A 2, B 4)과 같아요.
:::

## 스스로 확인해 봐요

::: check
2 kg 수레 A가 3 m/s로 와서 멈춰 있던 1 kg 수레 B와 붙어 버렸어요. 붙은 뒤 속도와 잃은 운동 에너지를 표 없이 구해 보세요.

운동량 합 6 = (2 + 1) × 속도라서 속도는 2 m/s예요. 운동 에너지는 9 J에서 ½ × 3 × 2² = 6 J로 3 J 줄었어요.
:::

::: check
충돌 중 두 수레가 받는 힘은 늘 같은데, 왜 A의 운동 에너지 감소(5 J)와 B의 증가(2 J)는 다를까요? 내 말로 설명해 보세요.

일은 힘 × 이동 거리이고, 범퍼가 눌리는 동안 A가 B보다 더 많이 움직였기 때문이에요. 시간이 같아서 충격량은 같지만, 거리가 달라서 일은 달라요.
:::

::: check
안 보고 다시 해 보기: 같은 질량의 두 공이 탄성 충돌해요. 하나는 3 m/s, 하나는 정지. 충돌 뒤 속도를 예측하고 운동량과 운동 에너지로 검산해 보세요.

움직이던 공은 멈추고, 멈춰 있던 공이 3 m/s로 가요. 운동량은 질량 × 3 = 질량 × 3, 운동 에너지는 ½ × 질량 × 9 = ½ × 질량 × 9로 둘 다 맞아요. 뉴턴의 요람이 이 모습이에요.
:::
