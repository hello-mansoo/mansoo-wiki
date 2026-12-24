---
{
  "title": "전기 기초",
  "titleEn": "Current · Voltage · Resistance · Ohm's Law",
  "summary": "전압은 1 C당 에너지 차, 전류는 1초에 흐르는 전하, 저항은 막는 정도이고 V = IR로 이어져요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["electricity","circuit","ohm"],
  "links": [
    {"to":"physics/energy-conservation","kind":"builds_on","reason":"전압은 전하 1 C가 얻거나 잃는 에너지예요. 회로를 한 바퀴 돌면 전지가 준 에너지를 저항들이 모두 써서 전위가 처음으로 돌아오는데, 이게 에너지 보존을 회로에 쓴 모습이에요."},
    {"to":"physics/work-energy","kind":"related","reason":"전력 P = V·I는 1초에 전하가 받는 일의 양이에요. 역학의 일률(일 ÷ 시간)과 같은 단위 와트(W = J/s)를 써서, 일과 에너지에서 배운 셈법이 회로에서도 그대로 통해요."},
    {"to":"physics/thermodynamics-entropy","kind":"related","reason":"저항에서 전기 에너지는 열로 바뀌고, 그 열은 저절로 다시 전류가 되지 않아요. 마찰처럼 되돌릴 수 없는 과정이라 엔트로피가 느는 방향을 회로에서도 볼 수 있어요."}
  ],
  "sources": [
    {"title":"University Physics Volume 2, §9.1 Electrical Current; §9.3 Resistivity and Resistance; §9.4 Ohm's Law; §9.5 Electrical Energy and Power","url":"https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 2, §10.2 Resistors in Series and Parallel","url":"https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

휴대폰 충전기에 "5 V 2 A"라고 적혀 있어요. 무슨 뜻일까요? 전구 두 개를 한 줄로 이으면 왜 어두워지고, 나란히 이으면 왜 그대로일까요? 멀티탭에 기기를 많이 꽂으면 왜 위험할까요?

전압, 전류, 저항 세 값과 그 사이의 관계(옴의 법칙)를 알면 이 질문에 모두 답할 수 있어요. 컴퓨터 회로도 결국 이 세 값을 다뤄요.

## 이름부터 알고 가요

- **전하(Electric Charge)**: 전기를 띤 정도예요. 기호는 q, 단위는 쿨롱(C)이에요.
- **전류(Current)**: 도선의 한 단면을 1초에 지나가는 전하량이에요. 기호는 I, 단위는 암페어(A = C/s)예요. 관례상 + 극에서 나와 − 극으로 들어가는 방향으로 잡아요(실제 전자는 반대로 움직여요).
- **전압(Voltage)**: 두 지점 사이에서 전하 1 C가 얻거나 잃는 에너지예요. 전위차(Potential Difference)라고도 해요. 기호는 V, 단위는 볼트(V = J/C)예요. 한 지점의 전위(Potential)는 기준점(0 V)에서 잰 전압이에요.
- **저항(Resistance)**: 전류가 흐르기 어려운 정도예요. 기호는 R, 단위는 옴(Ω)이에요.
- **옴의 법칙(Ohm's Law)**: 많은 도체에서 V = I·R이에요. 같은 전압이면 저항이 클수록 전류가 작아요.
- **전력(Power)**: 1초에 쓰는 전기 에너지예요. P = V·I이고, 단위는 와트(W = J/s)예요. "5 V 2 A" 충전기는 5 × 2 = 10 W예요.
- **직렬(Series)과 병렬(Parallel)**: 한 줄로 차례차례 이으면 직렬, 양 끝을 같은 두 점에 나란히 이으면 병렬이에요.

물에 견주면 전압은 "높이 차", 전류는 "흐르는 물의 양", 저항은 "좁은 관"이에요. 이 비유가 어디서 깨지는지는 아래에서 볼게요.

## 한 칸씩 따라가 봐요

처음 상태는 12 V 전지 하나와 저항 두 개(2 Ω, 4 Ω)예요. 전지 − 극을 0 V, + 극을 12 V로 잡아요. 사건은 "전하가 저항 하나를 지남"이고, 규칙은 **저항을 지날 때마다 전위가 전류 × 저항만큼 떨어진다**예요. 먼저 직렬로 이어 한 바퀴 돌고, 다음엔 병렬로 바꿔 봐요.

::: sketch
```json
{"caption": "12 V 전지에 2 Ω과 4 Ω: 직렬로 한 바퀴 돌며 전위 따라가기, 그다음 병렬로 바꾸기", "kind": "frames", "width": 900, "height": 440, "frames": [{"title": "직렬 회로", "add": [{"id": "wl1", "type": "line", "x": 90, "y": 100, "x2": 90, "y2": 200}, {"id": "wl2", "type": "line", "x": 90, "y": 216, "x2": 90, "y2": 330}, {"id": "plus", "type": "line", "x": 64, "y": 200, "x2": 116, "y2": 200}, {"id": "minus", "type": "line", "x": 77, "y": 216, "x2": 103, "y2": 216}, {"id": "batL", "type": "text", "x": 124, "y": 212, "label": "전지 12 V", "size": 20}, {"id": "plusL", "type": "text", "x": 38, "y": 190, "label": "+", "size": 20}, {"id": "bot", "type": "line", "x": 520, "y": 330, "x2": 90, "y2": 330}, {"id": "title", "type": "text", "x": 24, "y": 30, "label": "직렬: 한 줄로", "size": 22}, {"id": "t1", "type": "line", "x": 90, "y": 100, "x2": 240, "y2": 100}, {"id": "R1", "type": "box", "x": 240, "y": 82, "w": 80, "h": 36, "label": "2 Ω", "size": 22}, {"id": "t2", "type": "line", "x": 320, "y": 100, "x2": 520, "y2": 100}, {"id": "r1", "type": "line", "x": 520, "y": 100, "x2": 520, "y2": 180}, {"id": "R2", "type": "box", "x": 498, "y": 180, "w": 44, "h": 80, "label": "4 Ω", "size": 20}, {"id": "r2", "type": "line", "x": 520, "y": 260, "x2": 520, "y2": 330}, {"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "전지 12 V", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "저항 2 Ω, 4 Ω을 한 줄로", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "+ 극 = 12 V, − 극 = 0 V", "tone": "gray", "size": 20}], "note": "12 V 전지에 2 Ω과 4 Ω을 한 줄로 이었어요. + 극에 붙은 도선은 **12 V**, − 극에 붙은 도선은 0 V예요.", "guess": {"ask": "회로에 흐르는 전류는?", "choices": ["2 A", "3 A", "6 A"], "answer": ["2 A"]}}, {"title": "전류", "add": [{"id": "cT", "type": "arrow", "x": 360, "y": 66, "x2": 450, "y2": 66, "tone": "blue"}, {"id": "cTL", "type": "text", "x": 300, "y": 66, "label": "2 A", "tone": "blue", "size": 20}, {"id": "cR", "type": "arrow", "x": 546, "y": 120, "x2": 546, "y2": 170, "tone": "blue"}, {"id": "cB", "type": "arrow", "x": 450, "y": 362, "x2": 360, "y2": 362, "tone": "blue"}, {"id": "cBL", "type": "text", "x": 462, "y": 362, "label": "2 A", "tone": "blue", "size": 20}, {"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "gray", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "전체 저항", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "2 + 4 = 6 Ω", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "전류", "size": 20}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "12 ÷ 6 = 2 A", "tone": "red", "size": 22}], "note": "길이 하나뿐이라 전체 저항은 2 + 4 = 6 Ω이에요. 전류는 12 ÷ 6 = **2 A**이고, 도선 어디서나 ==같은 2 A==예요.", "guess": {"ask": "2 Ω을 지나면 전위는?", "choices": ["10 V", "8 V", "4 V"], "answer": ["8 V"]}}, {"title": "2 Ω 지남", "add": [{"id": "v1", "type": "text", "x": 400, "y": 132, "label": "8 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "2 Ω 지남", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "2 A × 2 Ω = 4 V ↓", "tone": "red", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "12 − 4 = 8 V", "size": 22}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "전력 4 × 2 = 8 W", "tone": "gray", "size": 20}], "note": "2 Ω을 지나면 2 A × 2 Ω = 4 V가 떨어져서 전위가 **8 V**예요. 이 저항은 1초에 8 J(8 W)을 열로 바꿔요.", "guess": {"ask": "4 Ω에서 떨어지는 전압은?", "choices": ["4 V", "6 V", "8 V"], "answer": ["8 V"]}}, {"title": "4 Ω 지남", "add": [{"id": "v1", "type": "text", "x": 400, "y": 132, "label": "8 V", "tone": "gray", "size": 22}, {"id": "v2", "type": "text", "x": 240, "y": 300, "label": "0 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "4 Ω 지남", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "2 A × 4 Ω = 8 V ↓", "tone": "red", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "8 − 8 = 0 V", "size": 22}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "전력 8 × 2 = 16 W", "tone": "gray", "size": 20}, {"id": "p4", "type": "text", "x": 580, "y": 272, "label": "강하 합 4 + 8 = 12 V", "size": 20}], "note": "4 Ω에서 8 V가 더 떨어져 **0 V**, − 극에 닿았어요. 강하를 더하면 4 + 8 = ==12 V==, 전지 전압과 같아요. 전력은 16 W예요."}, {"title": "병렬로", "remove": ["cT", "cTL", "cR", "cB", "cBL", "v1", "p3", "p4"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "병렬: 나란히", "size": 22}, {"id": "t1", "type": "line", "x": 90, "y": 100, "x2": 300, "y2": 100}, {"id": "t2", "type": "line", "x": 300, "y": 100, "x2": 520, "y2": 100}, {"id": "a1", "type": "line", "x": 300, "y": 100, "x2": 300, "y2": 180}, {"id": "R1", "type": "box", "x": 278, "y": 180, "w": 44, "h": 80, "label": "2 Ω", "size": 20}, {"id": "a2", "type": "line", "x": 300, "y": 260, "x2": 300, "y2": 330}, {"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "red", "size": 22}, {"id": "v2", "type": "text", "x": 140, "y": 300, "label": "0 V", "tone": "red", "size": 22}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "두 저항의 양 끝이", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "같은 두 도선에 붙어요", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "저마다 12 V", "tone": "red", "size": 22}], "note": "이번엔 두 저항을 나란히 이었어요. 둘 다 위 도선(12 V)과 아래 도선(0 V) 사이에 걸려서 **저마다 12 V**를 받아요.", "guess": {"ask": "병렬에서 2 Ω에 흐르는 전류는?", "choices": ["2 A", "4 A", "6 A"], "answer": ["6 A"]}}, {"title": "갈래 전류", "add": [{"id": "v0", "type": "text", "x": 112, "y": 132, "label": "12 V", "tone": "gray", "size": 22}, {"id": "v2", "type": "text", "x": 140, "y": 300, "label": "0 V", "tone": "gray", "size": 22}, {"id": "cA", "type": "arrow", "x": 266, "y": 120, "x2": 266, "y2": 170, "tone": "blue"}, {"id": "cAL", "type": "text", "x": 222.9, "y": 145, "label": "6 A", "tone": "blue", "size": 20}, {"id": "cR", "type": "arrow", "x": 486, "y": 120, "x2": 486, "y2": 170, "tone": "blue"}, {"id": "cRL", "type": "text", "x": 442.9, "y": 145, "label": "3 A", "tone": "blue", "size": 20}, {"id": "cT", "type": "arrow", "x": 150, "y": 66, "x2": 240, "y2": 66, "tone": "blue"}, {"id": "cTL", "type": "text", "x": 252, "y": 66, "label": "9 A", "tone": "blue", "size": 20}, {"id": "p0", "type": "text", "x": 580, "y": 96, "label": "2 Ω: 12 ÷ 2 = 6 A", "size": 22}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "4 Ω: 12 ÷ 4 = 3 A", "size": 22}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "합 9 A", "tone": "red", "size": 22}, {"id": "p3", "type": "text", "x": 580, "y": 228, "label": "합성 저항 12 ÷ 9 ≈ 1.333 Ω", "size": 20}], "note": "2 Ω에는 12 ÷ 2 = **6 A**, 4 Ω에는 3 A가 흘러요. 전지에서 나가는 전류는 ==9 A==이고, 합성 저항은 12 ÷ 9 ≈ 1.333 Ω로 2 Ω보다도 작아요."}, {"title": "전력", "remove": ["p3"], "add": [{"id": "p0", "type": "text", "x": 580, "y": 96, "label": "전력 72 + 36 = 108 W", "tone": "red", "size": 22}, {"id": "p1", "type": "text", "x": 580, "y": 140, "label": "직렬일 때 8 + 16 = 24 W", "tone": "gray", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 184, "label": "108 ÷ 24 = 4.5배", "size": 22}], "note": "전력은 12 × 6 + 12 × 3 = **108 W**예요. 직렬일 때 24 W의 ==4.5배==예요. 멀티탭에 기기를 많이 꽂으면 이렇게 전류와 전력이 쌓여요."}]}
```
:::

빨간 숫자는 그 도선의 전위, 파란 화살표는 전류예요. 오른쪽에는 이번 단계의 계산을 적었어요.

같은 계산을 코드로 해 봐요.

```python
V = 12.0                       # 전지 전압(V)
R1, R2 = 2.0, 4.0              # 저항(Ω)

I = V / (R1 + R2)              # 직렬: 같은 전류가 두 저항을 차례로 지나요
print("직렬 전류:", I, "A")
potential = V                  # 전지 + 극에서 출발한 지점의 전위(V)
for name, R in (("R1", R1), ("R2", R2)):
    drop = I * R               # 옴의 법칙: 전압 강하 = 전류 × 저항
    potential -= drop
    print(f"{name} 지난 뒤 전위 {potential:.1f} V (강하 {drop:.1f} V, 전력 {drop * I:.1f} W)")

I1, I2 = V / R1, V / R2        # 병렬: 두 저항이 각각 12 V를 받아요
print("병렬 전류:", I1, "+", I2, "=", I1 + I2, "A, 합성 저항", round(V / (I1 + I2), 3), "Ω")
print("병렬 전력:", V * I1, "+", V * I2, "=", V * (I1 + I2), "W")
```

실행 결과

```text
직렬 전류: 2.0 A
R1 지난 뒤 전위 8.0 V (강하 4.0 V, 전력 8.0 W)
R2 지난 뒤 전위 0.0 V (강하 8.0 V, 전력 16.0 W)
병렬 전류: 6.0 + 3.0 = 9.0 A, 합성 저항 1.333 Ω
병렬 전력: 72.0 + 36.0 = 108.0 W
```

직렬에서는 전류가 하나(2 A)이고, 전압이 저항 크기에 비례해 4 V와 8 V로 나뉘어요. 병렬에서는 전압이 하나(12 V)이고, 전류가 저항에 반비례해 6 A와 3 A로 나뉘어요. 병렬 쪽이 전류도 전력도 4.5배예요.

## 왜 이렇게 돼요?

1. 한 바퀴 돌아 제자리에 오면 전위도 제자리여야 해요. 그래서 저항들의 전압 강하를 다 더하면 전지 전압이에요(키르히호프 전압 법칙, Kirchhoff's Voltage Law). 에너지 보존의 다른 말이에요.
2. 직렬로 이어진 길에는 전하가 쌓일 곳이 없으니 어디서나 같은 전류가 흘러요. 그래서 큰 저항에 큰 전압이 걸려요.
3. 병렬 갈래는 양 끝이 같은 두 점에 붙어 있으니 같은 전압을 받아요. 길이 하나 더 생기니 전체 전류가 늘고, 합성 저항은 어느 한 저항보다도 작아져요. 식으로는 1/R = 1/R₁ + 1/R₂예요.
4. 멀티탭에 기기를 꽂는 건 병렬 연결이에요. 기기마다 전류가 더해져 멀티탭 전선의 전류가 커지고, 전선이 견디는 한도를 넘으면 뜨거워져요.

## 이럴 땐 조심해요

- **옴의 법칙이 모든 소자의 법칙은 아니에요**: 다이오드나 백열전구 필라멘트처럼 전류에 따라 저항이 바뀌는 소자는 전압과 전류가 비례하지 않아요(OpenStax Vol. 2 §9.4).
- **전지에도 저항이 있어요**: 실제 전지는 안에도 저항(내부 저항)이 있어서 전류가 클수록 단자 전압이 떨어져요. 위 계산은 이상적인 전지예요.
- **물 비유가 깨지는 곳**: 물은 관이 끊기면 쏟아지지만, 전류는 회로가 끊기면 그냥 멈춰요. 전하는 회로 전체에 이미 차 있고, 전지는 그걸 밀어 돌릴 뿐이에요.
- **교류는 따로 다뤄요**: 가정용 전기는 방향이 계속 바뀌는 교류(AC)라 실효값으로 다뤄요. 이 페이지는 직류(DC)만 봐요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**직렬 (한 줄)**

전류가 하나예요. 전압이 나뉘어요. 합성 저항은 더하기(2 + 4 = 6 Ω)라서 커져요. 하나가 끊기면 전부 꺼져요.
:::
::: col
**병렬 (나란히)**

전압이 하나예요. 전류가 나뉘어요. 합성 저항은 역수의 더하기(1.333 Ω)라서 작아져요. 하나가 끊겨도 나머지는 켜져요.
:::
::::

::: fold
**JavaScript를 안다면**

직렬과 병렬의 합성 저항은 배열을 한 번 접는(`reduce`) 계산이에요. 직렬은 그냥 더하고, 병렬은 역수를 더한 뒤 다시 역수를 취해요.

```javascript
const series = (...rs) => rs.reduce((a, r) => a + r, 0);
const parallel = (...rs) => 1 / rs.reduce((a, r) => a + 1 / r, 0);
console.log(series(2, 4), parallel(2, 4).toFixed(3));
```

실행 결과

```text
6 1.333
```
:::

## 스스로 확인해 봐요

::: check
12 V 전지에 6 Ω 저항 하나를 이으면 전류와 전력은 얼마일까요?

전류 12 ÷ 6 = 2 A, 전력 12 × 2 = 24 W예요. 위 직렬 회로(2 Ω + 4 Ω = 6 Ω)와 똑같아요.
:::

::: check
같은 전구 두 개를 직렬로 이으면 하나만 있을 때보다 어두워지는 이유를 전압으로 설명해 보세요.

직렬에서는 전지 전압이 두 전구에 나뉘어 각 전구가 절반만 받아요. 전류도 줄어서 각 전구의 전력(V × I)이 줄어요.
:::

::: check
안 보고 다시 그려 보기: 12 V, 2 Ω, 4 Ω 직렬 회로를 그리고 도선마다 전위를 적어 보세요.

+ 극에서 2 Ω 앞까지 12 V, 2 Ω과 4 Ω 사이 8 V, 4 Ω 뒤에서 − 극까지 0 V예요. 전류는 어디서나 2 A예요.
:::
