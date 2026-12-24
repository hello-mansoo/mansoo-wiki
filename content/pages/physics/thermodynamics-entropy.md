---
{
  "title": "열역학 법칙과 엔트로피",
  "titleEn": "Laws of Thermodynamics · Entropy",
  "summary": "에너지는 보존되지만(1법칙), 저절로는 배치 수가 많은 쪽으로만 흘러 엔트로피가 늘어요(2법칙)",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["thermodynamics","entropy","heat","probability"],
  "links": [
    {"to":"physics/energy-conservation","kind":"builds_on","reason":"마찰로 역학적 에너지가 사라진 것처럼 보일 때 실제로는 열이 돼요. 열역학 1법칙은 그 열까지 장부에 넣은 에너지 보존이라서, 역학적 에너지 보존을 먼저 보면 무엇이 더해졌는지 보여요."},
    {"to":"physics/momentum-conservation","kind":"related","reason":"완전 비탄성 충돌에서 잃은 운동 에너지는 수많은 분자의 무작위 운동(열)으로 흩어져요. 그 열이 다시 모여 수레를 밀어 주지 않는 이유가 엔트로피가 느는 방향, 곧 열역학 2법칙이에요."},
    {"to":"ai-llm/softmax","kind":"related","reason":"열평형에서 에너지 E인 상태의 확률은 exp(−E/kT)에 비례해요(볼츠만 분포). 소프트맥스도 온도로 나눈 뒤 지수를 취해 정규화하고, 온도가 높을수록 확률이 고르게 퍼지는 것까지 같아요."}
  ],
  "sources": [
    {"title":"University Physics Volume 2, §3.3 First Law of Thermodynamics","url":"https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 2, §4.4 Statements of the Second Law of Thermodynamics; §4.6 Entropy; §4.7 Entropy on a Microscopic Scale","url":"https://openstax.org/books/university-physics-volume-2/pages/4-7-entropy-on-a-microscopic-scale","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 2, §1.4 Heat Transfer, Specific Heat, and Calorimetry (Table 1.3, water 4186 J/(kg·°C))","url":"https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

미지근한 커피가 저절로 한쪽은 뜨거워지고 한쪽은 차가워질 수 있을까요? 에너지 합만 보면 아무 문제가 없어요. 바닥에 멈춘 수레가 바닥의 열을 모아 다시 굴러가도 에너지는 보존돼요.

그런데 이런 일은 일어나지 않아요. 열역학(Thermodynamics)은 에너지의 **양**(1법칙)과 함께 변화의 **방향**(2법칙)을 정해요. 엔진 효율에 한계가 있는 이유, 냉장고에 전기가 드는 이유가 여기서 나와요.

## 이름부터 알고 가요

- **계(System)와 내부 에너지(Internal Energy)**: 계는 우리가 지켜보는 물질 덩어리, 내부 에너지(U)는 그 안 분자들이 가진 에너지의 합이에요.
- **열(Heat)과 일(Work)**: 열(Q)은 온도 차 때문에 오가는 에너지, 일(W)은 계가 바깥에 한 일이에요.
- **0법칙(Zeroth Law)**: 두 물체가 각각 세 번째 물체와 열평형이면, 그 두 물체끼리도 열평형이에요. 세 번째 물체가 온도계라고 보면, 온도계를 믿고 쓸 수 있는 근거예요.
- **1법칙(First Law)**: ΔU = Q − W. 받은 열에서 바깥에 한 일을 뺀 만큼 내부 에너지가 바뀌어요(OpenStax Vol. 2 §3.3의 부호 약속).
- **미시 상태(Microstate)와 거시 상태(Macrostate)**: 에너지가 분자 하나하나에 어떻게 놓였는지가 미시 상태, "A 덩어리에 에너지 몇 개"처럼 겉으로 보이는 모습이 거시 상태예요.
- **엔트로피(Entropy)**: 한 거시 상태를 만드는 미시 상태의 수(Ω, 오메가)로 정한 양이에요. 식으로는 S = k·ln Ω예요. 앞의 상수는 볼츠만 상수(Boltzmann constant, k) 1.380649 × 10⁻²³ J/K이고, 뒤는 미시 상태 수의 자연로그(ln)예요. 온도(T, 켈빈)에서 열(Q)이 천천히 들어오면 ΔS = Q/T예요.
- **2법칙(Second Law)**: 고립계의 엔트로피는 줄지 않아요. 같은 말로, 열은 저절로 찬 곳에서 뜨거운 곳으로 가지 않아요.
- **3법칙(Third Law)**: 유한한 횟수의 과정으로는 절대 영도(0 K)에 닿을 수 없어요.

카드 한 벌을 섞는 장면을 떠올려 보세요. 순서대로 놓인 배치는 단 하나, 뒤섞인 배치는 셀 수 없이 많아요. 그래서 섞으면 거의 언제나 뒤섞인 쪽으로 가요.

## 한 칸씩 따라가 봐요

아주 작은 두 덩어리, A 덩어리와 B 덩어리로 시작해요. 각각 에너지 칸(진동자, Oscillator)이 3개이고, 둘이 합쳐 에너지 묶음(양자, Quantum) 6개를 나눠 가져요. 처음에는 **A 덩어리가 6개를 다 갖고**(뜨거움) B 덩어리는 0개(차가움)예요. 묶음은 이웃 칸으로 무작위로 옮겨 다녀요. 열의 미시 모형인 아인슈타인 고체(Einstein Solid)의 가장 작은 예예요.

오래 지나면 모든 미시 상태가 같은 확률로 나타나요. 그러니 "A 덩어리가 묶음 몇 개를 가졌나"의 확률은 그 경우의 배치 수에 비례해요.

::: sketch
```json
{"caption": "에너지 묶음 6개가 A 쪽에서 B 쪽으로 퍼질 때 거시 상태마다 미시 상태의 수", "kind": "frames", "width": 780, "height": 470, "frames": [{"title": "6 : 0", "add": [{"id": "Ah", "type": "text", "x": 40, "y": 46, "label": "A (칸 3개)", "size": 20}, {"id": "Bh", "type": "text", "x": 460, "y": 46, "label": "B (칸 3개)", "size": 20}, {"id": "axis", "type": "line", "x": 70, "y": 412, "x2": 740, "y2": 412, "tone": "gray"}, {"id": "a0", "type": "box", "x": 40, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "a0d0", "type": "circle", "x": 56, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a0d1", "type": "circle", "x": 72, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a0d2", "type": "circle", "x": 88, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a1", "type": "box", "x": 116, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "a1d0", "type": "circle", "x": 132, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a1d1", "type": "circle", "x": 148, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a2", "type": "box", "x": 192, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "a2d0", "type": "circle", "x": 208, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "b0", "type": "box", "x": 460, "y": 74, "w": 64, "h": 64}, {"id": "b1", "type": "box", "x": 536, "y": 74, "w": 64, "h": 64}, {"id": "b2", "type": "box", "x": 612, "y": 74, "w": 64, "h": 64}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 28가지 × B 1가지 = 28가지", "tone": "red", "size": 22}, {"id": "lab0", "type": "text", "x": 104.1, "y": 432, "label": "6:0", "size": 19}, {"id": "bar0", "type": "box", "x": 92, "y": 375.6, "w": 52, "h": 36.4, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 107, "y": 359.6, "label": "28", "size": 19}, {"id": "lab1", "type": "text", "x": 196.1, "y": 432, "label": "5:1", "size": 19}, {"id": "lab2", "type": "text", "x": 288.1, "y": 432, "label": "4:2", "size": 19}, {"id": "lab3", "type": "text", "x": 380.1, "y": 432, "label": "3:3", "size": 19}, {"id": "lab4", "type": "text", "x": 472.1, "y": 432, "label": "2:4", "size": 19}, {"id": "lab5", "type": "text", "x": 564.1, "y": 432, "label": "1:5", "size": 19}, {"id": "lab6", "type": "text", "x": 656.1, "y": 432, "label": "0:6", "size": 19}], "note": "A 쪽이 묶음 6개를 다 가졌어요. A 쪽 칸 3개에 6개를 나누는 방법은 28가지, B 쪽은 1가지라서 이 거시 상태의 미시 상태는 **28가지**예요. 그림의 점 배치는 그 가운데 하나예요.", "guess": {"ask": "묶음 하나가 B 쪽으로 가면(5 : 1) 방법 수는?", "choices": ["28가지", "63가지", "90가지"], "answer": ["63가지"]}}, {"title": "5 : 1", "remove": ["a0d2"], "add": [{"id": "b0", "type": "box", "x": 460, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "b0d0", "type": "circle", "x": 476, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "move", "type": "arrow", "x": 280, "y": 106, "x2": 446, "y2": 106, "tone": "red"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 21가지 × B 3가지 = 63가지", "tone": "red", "size": 22}, {"id": "bar0", "type": "box", "x": 92, "y": 375.6, "w": 52, "h": 36.4, "tone": "blue", "fill": "hachure"}, {"id": "bar1", "type": "box", "x": 184, "y": 330.1, "w": 52, "h": 81.9, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 199, "y": 314.1, "label": "63", "size": 19}], "note": "묶음 하나가 B 쪽으로 갔어요. A 쪽은 5개를 21가지로, B 쪽은 1개를 3가지로 놓을 수 있어서 21 × 3 = **63가지**예요. 2배가 넘게 늘었어요."}, {"title": "4 : 2", "remove": ["a1d1"], "add": [{"id": "b1", "type": "box", "x": 536, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "b1d0", "type": "circle", "x": 552, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 15가지 × B 6가지 = 90가지", "tone": "red", "size": 22}, {"id": "bar1", "type": "box", "x": 184, "y": 330.1, "w": 52, "h": 81.9, "tone": "blue", "fill": "hachure"}, {"id": "bar2", "type": "box", "x": 276, "y": 295, "w": 52, "h": 117, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 291, "y": 279, "label": "90", "size": 19}], "note": "4 : 2는 15 × 6 = **90가지**예요. 묶음이 무작위로 옮겨 다니면 계는 방법이 많은 쪽에 더 자주 머물러요.", "guess": {"ask": "3 : 3이면 방법 수는?", "choices": ["90가지", "100가지", "120가지"], "answer": ["100가지"]}}, {"title": "3 : 3", "remove": ["a0d1"], "add": [{"id": "b2", "type": "box", "x": 612, "y": 74, "w": 64, "h": 64, "fill": "hachure"}, {"id": "b2d0", "type": "circle", "x": 628, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 10가지 × B 10가지 = 100가지", "tone": "red", "size": 22}, {"id": "bar2", "type": "box", "x": 276, "y": 295, "w": 52, "h": 117, "tone": "blue", "fill": "hachure"}, {"id": "bar3", "type": "box", "x": 368, "y": 282, "w": 52, "h": 130, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 377.5, "y": 266, "label": "100", "size": 19}], "note": "3 : 3은 10 × 10 = ==100가지==로 가장 많아요. 온도가 같아진 상태, 곧 열평형이에요.", "guess": {"ask": "2 : 4가 되면 방법 수는?", "choices": ["90가지", "100가지", "110가지"], "answer": ["90가지"]}}, {"title": "2 : 4", "remove": ["a2d0"], "add": [{"id": "a2", "type": "box", "x": 192, "y": 74, "w": 64, "h": 64}, {"id": "b0d1", "type": "circle", "x": 492, "y": 106, "r": 6, "tone": "red", "fill": "solid"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "A 6가지 × B 15가지 = 90가지", "tone": "red", "size": 22}, {"id": "bar3", "type": "box", "x": 368, "y": 282, "w": 52, "h": 130, "tone": "blue", "fill": "hachure"}, {"id": "bar4", "type": "box", "x": 460, "y": 295, "w": 52, "h": 117, "tone": "red", "fill": "hachure"}, {"id": "val4", "type": "text", "x": 475, "y": 279, "label": "90", "size": 19}], "note": "더 넘어가 2 : 4가 되면 오히려 **90가지**로 줄어요. 그래서 B 쪽이 A 쪽보다 뜨거워지는 방향으로 계속 가지는 않아요."}, {"title": "전체", "remove": ["a0d0", "a1d0", "b0d0", "b0d1", "b1d0", "b2d0", "move"], "add": [{"id": "a0", "type": "box", "x": 40, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "b0", "type": "box", "x": 460, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "a1", "type": "box", "x": 116, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "b1", "type": "box", "x": 536, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "a2", "type": "box", "x": 192, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "b2", "type": "box", "x": 612, "y": 74, "w": 64, "h": 64, "tone": "gray"}, {"id": "count", "type": "text", "x": 40, "y": 186, "label": "모두 462가지 · 3:3이 21.6%, 6:0은 6.1%", "tone": "red", "size": 22}, {"id": "legend", "type": "text", "x": 40, "y": 226, "label": "막대 위 숫자 = ln(가짓수) = S/k", "size": 19}, {"id": "val0", "type": "text", "x": 99.6, "y": 359.6, "label": "3.33", "size": 18}, {"id": "val1", "type": "text", "x": 191.6, "y": 314.1, "label": "4.14", "size": 18}, {"id": "val2", "type": "text", "x": 283.6, "y": 279, "label": "4.50", "size": 18}, {"id": "bar3", "type": "box", "x": 368, "y": 282, "w": 52, "h": 130, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 375.6, "y": 266, "label": "4.61", "size": 18}, {"id": "bar4", "type": "box", "x": 460, "y": 295, "w": 52, "h": 117, "tone": "blue", "fill": "hachure"}, {"id": "val4", "type": "text", "x": 467.6, "y": 279, "label": "4.50", "size": 18}, {"id": "bar5", "type": "box", "x": 552, "y": 330.1, "w": 52, "h": 81.9, "tone": "blue", "fill": "hachure"}, {"id": "val5", "type": "text", "x": 559.6, "y": 314.1, "label": "4.14", "size": 18}, {"id": "bar6", "type": "box", "x": 644, "y": 375.6, "w": 52, "h": 36.4, "tone": "blue", "fill": "hachure"}, {"id": "val6", "type": "text", "x": 651.6, "y": 359.6, "label": "3.33", "size": 18}], "note": "모두 462가지예요. 3 : 3이 21.6%로 가장 흔하고, 처음의 6 : 0은 6.1%예요. 엔트로피를 볼츠만 상수 단위로 쓰면 ln 28 = 3.33에서 ==ln 100 = 4.61==로 커졌어요."}]}
```
:::

칸 안의 빨간 점이 에너지 묶음이에요. 빨간 글씨는 A 쪽 배치 수 × B 쪽 배치 수, 곧 그 거시 상태를 만드는 미시 상태의 수예요. 아래 막대는 거시 상태마다 그 수를 쌓아 둔 거예요.

```python
from math import comb

N_A = N_B = 3            # 덩어리마다 에너지 칸(진동자) 3개
q = 6                    # 둘이 나눠 가질 에너지 묶음 6개

def ways(n, k):          # 칸 n개에 묶음 k개를 나누는 방법 수
    return comb(k + n - 1, k)

total = sum(ways(N_A, a) * ways(N_B, q - a) for a in range(q + 1))
print("A의 묶음  A의 방법  B의 방법  함께  확률")
for a in range(q, -1, -1):
    wa, wb = ways(N_A, a), ways(N_B, q - a)
    print(f"{a:6d}  {wa:8d}  {wb:8d}  {wa * wb:4d}  {wa * wb / total:.3f}")
print("전체 방법 수:", total)
```

실행 결과

```text
A의 묶음  A의 방법  B의 방법  함께  확률
     6        28         1    28  0.061
     5        21         3    63  0.136
     4        15         6    90  0.195
     3        10        10   100  0.216
     2         6        15    90  0.195
     1         3        21    63  0.136
     0         1        28    28  0.061
전체 방법 수: 462
```

처음 상태(A 6개)는 462가지 중 28가지뿐이에요. 묶음이 옮겨 다니면 상태는 배치 수가 많은 **3 : 3 근처**로 흘러가요. 이게 "열이 뜨거운 쪽에서 찬 쪽으로 흐른다"의 미시적 모습이에요.

같은 규칙을 물에 써 볼게요. 80 °C 물 1 kg과 20 °C 물 1 kg을 맞대 열을 10 °C어치(41,860 J)씩 옮겨요. 물의 비열(c)은 4,186 J/(kg·K)예요. 온도가 바뀌는 동안 Q/T를 잘게 더하면 한 덩어리의 엔트로피 변화는 m·c·ln(나중 온도 ÷ 처음 온도)예요.

::: sketch
```json
{"caption": "80 °C 물과 20 °C 물 사이로 열 41,860 J씩 옮길 때 엔트로피 변화", "kind": "frames", "width": 800, "height": 430, "frames": [{"title": "80 / 20 °C", "add": [{"id": "H", "type": "box", "x": 40, "y": 96, "w": 150, "h": 200}, {"id": "Hf", "type": "box", "x": 40, "y": 136, "w": 150, "h": 160, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "80 °C", "tone": "red", "size": 22}, {"id": "Hn", "type": "text", "x": 40, "y": 66, "label": "뜨거운 물 1 kg", "size": 19}, {"id": "C", "type": "box", "x": 290, "y": 96, "w": 150, "h": 200}, {"id": "Cf", "type": "box", "x": 290, "y": 256, "w": 150, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "20 °C", "tone": "blue", "size": 22}, {"id": "Cn", "type": "text", "x": 290, "y": 66, "label": "찬물 1 kg", "size": 19}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "처음", "size": 22}, {"id": "base", "type": "line", "x": 30, "y": 326, "x2": 450, "y2": 326, "tone": "gray"}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "엔트로피 누적 0 J/K", "size": 20}, {"id": "tot0", "type": "line", "x": 340, "y": 370, "x2": 340, "y2": 402, "tone": "gray"}], "note": "뜨거운 물 80 °C, 찬물 20 °C, 각 1 kg이에요. 열이 10 °C어치, 곧 1 × 4,186 × 10 = **41,860 J**씩 옮겨 간다고 볼게요.", "guess": {"ask": "41,860 J이 옮겨 가면 두 물의 온도는?", "choices": ["75 °C / 25 °C", "70 °C / 30 °C", "60 °C / 40 °C"], "answer": ["70 °C / 30 °C"]}}, {"title": "70 / 30 °C", "add": [{"id": "Hf", "type": "box", "x": 40, "y": 156, "w": 150, "h": 140, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "70 °C", "tone": "red", "size": 22}, {"id": "Cf", "type": "box", "x": 290, "y": 236, "w": 150, "h": 60, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "30 °C", "tone": "blue", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "1번째로 41,860 J 옮김", "size": 22}, {"id": "heat", "type": "arrow", "x": 200, "y": 156, "x2": 280, "y2": 156, "tone": "red"}, {"id": "heatL", "type": "text", "x": 204, "y": 192, "label": "41,860 J", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "뜨거운 쪽 −120.2 J/K", "tone": "red", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "찬 쪽 +140.4 J/K", "tone": "blue", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "이번 합 +20.2 J/K", "size": 22}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "엔트로피 누적 +20.2 J/K", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 141.2, "h": 24, "tone": "blue", "fill": "hachure"}], "note": "뜨거운 물은 엔트로피를 120.2 J/K 잃고, 찬물은 **140.4 J/K** 얻어요. 같은 열이라도 찬물은 낮은 온도에서 받아서 Q/T가 커요. 합 ==+20.2 J/K==예요.", "guess": {"ask": "다음 단계의 엔트로피 합은 +20.2보다?", "choices": ["커요", "작아요", "같아요"], "answer": ["작아요"]}}, {"title": "60 / 40 °C", "add": [{"id": "Hf", "type": "box", "x": 40, "y": 176, "w": 150, "h": 120, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "60 °C", "tone": "red", "size": 22}, {"id": "Cf", "type": "box", "x": 290, "y": 216, "w": 150, "h": 80, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "40 °C", "tone": "blue", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "2번째로 41,860 J 옮김", "size": 22}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "뜨거운 쪽 −123.8 J/K", "tone": "red", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "찬 쪽 +135.9 J/K", "tone": "blue", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "이번 합 +12.1 J/K", "size": 22}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "엔트로피 누적 +32.2 J/K", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 225.6, "h": 24, "tone": "blue", "fill": "hachure"}], "note": "두 번째에는 −123.8과 +135.9로 합 **+12.1 J/K**예요. 온도 차가 줄수록 한 번에 늘어나는 엔트로피도 작아져요."}, {"title": "50 / 50 °C", "add": [{"id": "Hf", "type": "box", "x": 40, "y": 196, "w": 150, "h": 100, "tone": "red", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "50 °C", "tone": "red", "size": 22}, {"id": "Cf", "type": "box", "x": 290, "y": 196, "w": 150, "h": 100, "tone": "blue", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "50 °C", "tone": "blue", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "3번째로 41,860 J 옮김", "size": 22}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "뜨거운 쪽 −127.6 J/K", "tone": "red", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "찬 쪽 +131.6 J/K", "tone": "blue", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "이번 합 +4.0 J/K", "size": 22}, {"id": "totN", "type": "text", "x": 40, "y": 386, "label": "엔트로피 누적 +36.2 J/K", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 253.6, "h": 24, "tone": "blue", "fill": "hachure"}], "note": "50 °C로 같아졌어요. 이번 합은 +4.0, 지금까지 ==+36.2 J/K==예요. 처음부터 끝까지 한 번도 줄지 않았어요.", "guess": {"ask": "50 °C에서 한 번 더 옮기면 합은?", "choices": ["+4.0 J/K", "0 J/K", "−4.0 J/K"], "answer": ["−4.0 J/K"]}}, {"title": "거꾸로?", "add": [{"id": "H", "type": "box", "x": 40, "y": 96, "w": 150, "h": 200, "tone": "gray"}, {"id": "Hf", "type": "box", "x": 40, "y": 216, "w": 150, "h": 80, "tone": "gray", "fill": "hachure"}, {"id": "Ht", "type": "text", "x": 86.4, "y": 118, "label": "40 °C", "tone": "gray", "size": 22}, {"id": "C", "type": "box", "x": 290, "y": 96, "w": 150, "h": 200, "tone": "gray"}, {"id": "Cf", "type": "box", "x": 290, "y": 176, "w": 150, "h": 120, "tone": "gray", "fill": "hachure"}, {"id": "Ct", "type": "text", "x": 336.4, "y": 118, "label": "60 °C", "tone": "gray", "size": 22}, {"id": "title", "type": "text", "x": 24, "y": 28, "label": "거꾸로 한 번 더?", "tone": "gray", "size": 22}, {"id": "heat", "type": "arrow", "x": 200, "y": 156, "x2": 280, "y2": 156, "tone": "gray"}, {"id": "heatL", "type": "text", "x": 204, "y": 192, "label": "41,860 J", "tone": "gray", "size": 18}, {"id": "l1", "type": "text", "x": 500, "y": 110, "label": "뜨거운 쪽 −131.6 J/K", "tone": "gray", "size": 20}, {"id": "l2", "type": "text", "x": 500, "y": 150, "label": "찬 쪽 +127.6 J/K", "tone": "gray", "size": 20}, {"id": "l3", "type": "text", "x": 500, "y": 190, "label": "이번 합 −4.0 J/K", "tone": "gray", "size": 22}, {"id": "no", "type": "text", "x": 500, "y": 232, "label": "→ 저절로는 안 일어나요", "tone": "red", "size": 20}, {"id": "totB", "type": "box", "x": 340, "y": 374, "w": 253.6, "h": 24, "tone": "gray", "fill": "hachure"}], "note": "한 번 더 옮겨 40 °C와 60 °C로 갈라지면 합이 **−4.0 J/K**예요. 엔트로피가 줄어드는 방향이라 저절로는 일어나지 않아요. 50 °C에서 멈춰요."}]}
```
:::

왼쪽은 두 물의 온도, 오른쪽은 이번에 바뀐 엔트로피, 아래 막대는 지금까지 늘어난 엔트로피의 합이에요.

```python
from math import log

m, c = 1.0, 4186.0                 # 물 1 kg씩, 비열 J/(kg·K)
hot, cold = 353.15, 293.15         # 80 °C와 20 °C를 켈빈으로
total = 0.0
for step in range(3):              # 열을 10 °C어치(41,860 J)씩 옮겨요
    dS_hot = m * c * log((hot - 10) / hot)      # 뜨거운 물: 열을 잃어요
    dS_cold = m * c * log((cold + 10) / cold)   # 찬물: 열을 얻어요
    hot, cold = hot - 10, cold + 10
    total += dS_hot + dS_cold
    print(f"{hot - 273.15:.0f} °C / {cold - 273.15:.0f} °C: 뜨거운 쪽 {dS_hot:.1f}, 찬 쪽 {dS_cold:+.1f}, 합 {dS_hot + dS_cold:+.1f} J/K")
print(f"전체 엔트로피 변화 {total:+.1f} J/K")
back = m * c * log((hot - 10) / hot) + m * c * log((cold + 10) / cold)
print(f"한 번 더 옮기면(40 °C / 60 °C): {back:+.1f} J/K")
```

실행 결과

```text
70 °C / 30 °C: 뜨거운 쪽 -120.2, 찬 쪽 +140.4, 합 +20.2 J/K
60 °C / 40 °C: 뜨거운 쪽 -123.8, 찬 쪽 +135.9, 합 +12.1 J/K
50 °C / 50 °C: 뜨거운 쪽 -127.6, 찬 쪽 +131.6, 합 +4.0 J/K
전체 엔트로피 변화 +36.2 J/K
한 번 더 옮기면(40 °C / 60 °C): -4.0 J/K
```

옮길 때마다 합이 +예요. 같은 열이 낮은 온도에서 들어오면 Q/T 값이 더 크기 때문이에요. 50 °C에서 한 번 더 옮기면 합이 −가 돼서, 그 방향으로는 저절로 가지 않아요.

## 왜 이렇게 돼요?

1. 1법칙은 역학적 에너지 보존에 "열"이라는 칸을 더한 거예요. 마찰로 사라진 것처럼 보이던 에너지가 내부 에너지로 들어가요.
2. 2법칙은 새 힘이 아니라 **세는 문제**예요. 미시 규칙은 앞뒤가 대칭이지만, 배치 수가 압도적으로 많은 거시 상태가 있으면 계는 거의 언제나 그쪽에 있어요.
3. 물체가 클수록 이 쏠림이 극단적이 돼요. 묶음 6개에서는 처음 상태로 돌아갈 확률이 6.1%지만, 분자 10²³개 규모에서는 사실상 0이에요.

## 이럴 땐 조심해요

- **작은 계는 흔들려요**: 위 표처럼 아주 작은 계에서는 엔트로피가 잠깐 줄어드는 요동이 실제로 보여요. 2법칙은 큰 계에서의 압도적인 확률에 대한 말이에요.
- **고립계에서만이에요**: 냉장고 안은 엔트로피가 줄지만, 그보다 많은 열을 뒤쪽 방열판으로 내보내 전체는 늘어요. 생명체도 같아요.
- **엔트로피 = 무질서는 비유예요**: 정확한 정의는 배치의 수(또는 Q/T)예요. 결정처럼 질서 있어 보이는 구조도 주변의 엔트로피를 늘리며 생겨요.
- **부호 약속이 책마다 달라요**: 1법칙을 ΔU = Q + W로 쓰는 책도 있어요. 이때 일(W)은 계가 **받은** 일이에요. 내용은 같고 일의 방향만 달라요.

## 스스로 확인해 봐요

::: check
표에서 A 덩어리가 6개를 다 가진 상태보다 3 : 3 상태가 왜 더 자주 나타날까요?

모든 미시 상태가 같은 확률이면 배치 수가 많은 거시 상태가 더 자주 보여요. 3 : 3은 100가지, 6 : 0은 28가지예요.
:::

::: check
같은 열 100 J이 300 K인 물체에서 빠져나와 200 K인 물체로 들어가면 전체 엔트로피는 어떻게 바뀔까요?

−100/300 + 100/200 ≈ −0.333 + 0.5 = +0.167 J/K로 늘어요. 반대 방향이면 같은 크기만큼 줄어서 저절로 일어나지 않아요.
:::

::: check
안 보고 다시 만들어 보기: 80 °C와 20 °C 물 1 kg씩을 10 °C어치씩 섞는 표를 적고, 각 단계의 엔트로피 합이 왜 +인지 말해 보세요.

+20.2, +12.1, +4.0 J/K예요. 같은 41,860 J이라도 차가운 쪽은 낮은 온도에서 받아서 Q/T 값이 크고, 그래서 얻는 엔트로피가 잃는 엔트로피보다 커요.
:::
