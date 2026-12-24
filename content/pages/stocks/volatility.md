---
{
  "title": "변동성",
  "titleEn": "Volatility (Standard Deviation of Returns)",
  "summary": "수익률이 평균에서 얼마나 흩어지는지 표준편차로 잰 값이에요. 흔들림의 크기일 뿐 방향은 아니에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["risk","volatility","standard-deviation"],
  "links": [
    {"to":"data-db/variance-std","kind":"builds_on","reason":"변동성은 수익률 목록에 표준편차 공식을 그대로 쓴 값이에요. 평균에서 떨어진 거리를 제곱해 평균 내고 제곱근을 씌워요."},
    {"to":"stocks/return-calculation","kind":"builds_on","reason":"변동성은 가격이 아니라 구간별 수익률의 흩어짐을 재요. 그래서 먼저 가격 목록을 수익률 목록으로 바꿔야 해요."},
    {"to":"stocks/diversification","kind":"then","reason":"여러 자산을 섞으면 묶음의 변동성이 각자의 변동성보다 작아질 수 있어요. 얼마나 작아지는지는 자산끼리의 상관이 정해요."},
    {"to":"stocks/beta-capm","kind":"then","reason":"변동성 전체 중 시장과 함께 움직이는 부분만 떼어 낸 게 베타예요. CAPM은 그 부분에만 보상이 붙는다고 봐요."}
  ],
  "sources": [
    {"title":"statistics — Mathematical statistics functions (stdev, pstdev)","url":"https://docs.python.org/3/library/statistics.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Investments (Bodie, Kane & Marcus), Ch. 5 Risk, Return, and the Historical Record","publisher":"McGraw Hill","kind":"book","accessed":"2026-12-21"},
    {"title":"Mandelbrot, B. (1963) The Variation of Certain Speculative Prices. Journal of Business 36(4): 394–419 (p. 418)","publisher":"University of Chicago Press","kind":"paper","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

평균 수익률이 똑같은 두 종목이 있어요. 한쪽은 하루에 0.5%쯤 움직이고, 다른 쪽은 3%씩 오르내려요. 둘은 같은 종목일까요?

아니에요. 뒤쪽은 같은 기간에 더 깊이 빠질 수 있고, 큰 손실을 못 견뎌 중간에 팔게 될 가능성도 커요. 이 "흔들림의 크기"를 숫자 하나로 견주려고 변동성을 써요. 위험 관리, 한 번에 얼마나 살지 정하기, 분산 투자, 레버리지 상품의 손실 계산이 모두 이 숫자에서 출발해요.

## 이름부터 알고 가요

- **변동성(Volatility)**: 구간 수익률의 표준편차예요. 그리스 문자 σ(시그마)로 써요.
- **편차(Deviation)**: 값 하나가 평균에서 얼마나 떨어져 있는지예요. 값 − 평균이죠.
- **분산(Variance)**: 편차를 제곱해 평균 낸 값이에요.
- **표준편차(Standard Deviation)**: 분산의 제곱근이에요. 값들이 평균에서 보통 얼마나 떨어져 있는지를 원래 단위(%)로 보여 줘요.
- **표본 표준편차(Sample Standard Deviation)**: 편차 제곱의 합을 "관측 개수 − 1"로 나눈 뒤 제곱근을 씌운 값이에요. 관측한 몇 개로 전체를 추정할 때 써요. Python의 `statistics.stdev` 함수가 이 계산을 해요.
- **연율화(Annualization)**: 하루 변동성에 √(1년 거래일 수)를 곱해 1년 단위로 바꾸는 거예요. 관례로 252일을 많이 쓰지만, 실제 거래일 수는 시장과 해마다 달라요.

비유하면 그네예요. 두 그네의 평균 높이가 같아도, 세게 미는 쪽은 위아래로 오가는 폭이 커요. 변동성은 "평균 높이에서 보통 얼마나 벗어나나"를 재는 자예요.

## 한 칸씩 따라가 봐요

예시용으로 지어낸 두 종목의 6일 수익률(%)이에요. 평균은 둘 다 0.20%예요.

| | 1일 | 2일 | 3일 | 4일 | 5일 | 6일 |
|---|---|---|---|---|---|---|
| A | +0.5 | −0.3 | +0.8 | −0.6 | +0.2 | +0.6 |
| B | +2.5 | −2.0 | +3.0 | −2.8 | +1.0 | −0.5 |

B 종목을 손으로 따라가 봐요. 평균을 구하고, 편차를 재고, 제곱해 더하고, 나누고, 제곱근을 씌워요.

::: sketch
```json
{"caption": "예시 B 종목의 6일 수익률로 표본 표준편차를 손으로 구하기", "kind": "frames", "width": 880, "height": 420, "frames": [{"title": "B 종목의 6일", "add": [{"id": "ax", "type": "text", "x": 24, "y": 34, "label": "하루 수익률(%)", "tone": "mute", "size": 18}, {"id": "t3", "type": "text", "x": 24, "y": 94, "label": "+3", "tone": "mute", "size": 18}, {"id": "t0", "type": "text", "x": 24, "y": 214, "label": "0", "tone": "mute", "size": 18}, {"id": "tm3", "type": "text", "x": 24, "y": 334, "label": "−3", "tone": "mute", "size": 18}, {"id": "d0", "type": "text", "x": 81.4, "y": 394, "label": "1일", "tone": "mute", "size": 18}, {"id": "d1", "type": "text", "x": 145.4, "y": 394, "label": "2일", "tone": "mute", "size": 18}, {"id": "d2", "type": "text", "x": 209.4, "y": 394, "label": "3일", "tone": "mute", "size": 18}, {"id": "d3", "type": "text", "x": 273.4, "y": 394, "label": "4일", "tone": "mute", "size": 18}, {"id": "d4", "type": "text", "x": 337.4, "y": 394, "label": "5일", "tone": "mute", "size": 18}, {"id": "d5", "type": "text", "x": 401.4, "y": 394, "label": "6일", "tone": "mute", "size": 18}, {"id": "zero", "type": "line", "x": 66, "y": 214, "x2": 446, "y2": 214, "tone": "mute"}, {"id": "b0", "type": "circle", "x": 96, "y": 114, "r": 7, "fill": "solid"}, {"id": "b1", "type": "circle", "x": 160, "y": 294, "r": 7, "fill": "solid"}, {"id": "b2", "type": "circle", "x": 224, "y": 94, "r": 7, "fill": "solid"}, {"id": "b3", "type": "circle", "x": 288, "y": 326, "r": 7, "fill": "solid"}, {"id": "b4", "type": "circle", "x": 352, "y": 174, "r": 7, "fill": "solid"}, {"id": "b5", "type": "circle", "x": 416, "y": 234, "r": 7, "fill": "solid"}, {"id": "l0", "type": "text", "x": 106, "y": 94, "label": "+2.5", "size": 18}, {"id": "l1", "type": "text", "x": 170, "y": 314, "label": "−2.0", "size": 18}, {"id": "l2", "type": "text", "x": 234, "y": 74, "label": "+3.0", "size": 18}, {"id": "l3", "type": "text", "x": 298, "y": 346, "label": "−2.8", "size": 18}, {"id": "l4", "type": "text", "x": 362, "y": 154, "label": "+1.0", "size": 18}, {"id": "l5", "type": "text", "x": 426, "y": 254, "label": "−0.5", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "6일 수익률(%)", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "+2.5, −2.0, +3.0", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "−2.8, +1.0, −0.5", "size": 20}], "note": "예시 B 종목의 6일 수익률이에요. 오른 날과 내린 날이 섞여 있고, ==0 위아래로 2~3%씩== 오가요.", "guess": {"ask": "6일 평균은?", "choices": ["0", "0.2", "1.2"], "answer": ["0.2"]}}, {"title": "평균", "remove": ["zero"], "add": [{"id": "mean", "type": "line", "x": 66, "y": 206, "x2": 446, "y2": 206, "tone": "blue"}, {"id": "meant", "type": "text", "x": 452, "y": 206, "label": "평균 0.2", "tone": "blue", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "평균", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "= 1.2 ÷ 6", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "= 0.2", "tone": "red", "size": 20}], "note": "6개를 더하면 **1.2**, 6으로 나누면 ==평균 0.2%==예요. 파란 선이 평균이에요.", "guess": {"ask": "편차(값 − 평균)를 모두 더하면?", "choices": ["0", "1.2", "28.1"], "answer": ["0"]}}, {"title": "편차", "add": [{"id": "l0", "type": "text", "x": 106, "y": 94, "label": "+2.3", "tone": "red", "size": 18}, {"id": "l1", "type": "text", "x": 170, "y": 314, "label": "−2.2", "tone": "red", "size": 18}, {"id": "l2", "type": "text", "x": 234, "y": 74, "label": "+2.8", "tone": "red", "size": 18}, {"id": "l3", "type": "text", "x": 298, "y": 346, "label": "−3.0", "tone": "red", "size": 18}, {"id": "l4", "type": "text", "x": 362, "y": 154, "label": "+0.8", "tone": "red", "size": 18}, {"id": "l5", "type": "text", "x": 426, "y": 254, "label": "−0.7", "tone": "red", "size": 18}, {"id": "dv0", "type": "line", "x": 96, "y": 206, "x2": 96, "y2": 114, "tone": "red"}, {"id": "dv1", "type": "line", "x": 160, "y": 206, "x2": 160, "y2": 294, "tone": "red"}, {"id": "dv2", "type": "line", "x": 224, "y": 206, "x2": 224, "y2": 94, "tone": "red"}, {"id": "dv3", "type": "line", "x": 288, "y": 206, "x2": 288, "y2": 326, "tone": "red"}, {"id": "dv4", "type": "line", "x": 352, "y": 206, "x2": 352, "y2": 174, "tone": "red"}, {"id": "dv5", "type": "line", "x": 416, "y": 206, "x2": 416, "y2": 234, "tone": "red"}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "편차 = 값 − 평균", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "+2.3, −2.2, +2.8", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "−3.0, +0.8, −0.7", "size": 20}, {"id": "p3", "type": "text", "x": 580, "y": 212, "label": "합 = 0", "tone": "red", "size": 20}], "note": "점마다 평균과의 거리(편차)를 재요. 빨간 선이에요. 편차를 그냥 더하면 ==+와 −가 지워져 0==이 돼요. 그래서 그대로는 흩어짐을 잴 수 없어요.", "guess": {"ask": "4일째 편차 −3.0을 제곱하면?", "choices": ["−9.00", "6.00", "9.00"], "answer": ["9.00"]}}, {"title": "제곱해 더하기", "add": [{"id": "dv0", "type": "line", "x": 96, "y": 206, "x2": 96, "y2": 114, "tone": "mute"}, {"id": "dv1", "type": "line", "x": 160, "y": 206, "x2": 160, "y2": 294, "tone": "mute"}, {"id": "dv2", "type": "line", "x": 224, "y": 206, "x2": 224, "y2": 94, "tone": "mute"}, {"id": "dv3", "type": "line", "x": 288, "y": 206, "x2": 288, "y2": 326, "tone": "mute"}, {"id": "dv4", "type": "line", "x": 352, "y": 206, "x2": 352, "y2": 174, "tone": "mute"}, {"id": "dv5", "type": "line", "x": 416, "y": 206, "x2": 416, "y2": 234, "tone": "mute"}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "편차 제곱", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "5.29 + 4.84 + 7.84", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "+ 9.00 + 0.64 + 0.49", "size": 20}, {"id": "p3", "type": "text", "x": 580, "y": 212, "label": "= 28.10", "tone": "red", "size": 20}], "note": "편차를 제곱하면 부호가 사라지고 크기만 남아요. 다 더하면 ==28.10==이에요. 가장 먼 4일째(−3.0)가 **9.00**으로 가장 크게 보태요.", "guess": {"ask": "B 종목의 표준편차는?", "choices": ["0.55", "2.37", "5.62"], "answer": ["2.37"]}}, {"title": "나누고 제곱근", "remove": ["l0", "l1", "l2", "l3", "l4", "l5", "dv0", "dv1", "dv2", "dv3", "dv4", "dv5", "p3"], "add": [{"id": "bu", "type": "line", "x": 66, "y": 111.2, "x2": 446, "y2": 111.2, "tone": "blue"}, {"id": "bd", "type": "line", "x": 66, "y": 300.8, "x2": 446, "y2": 300.8, "tone": "blue"}, {"id": "bt", "type": "text", "x": 452, "y": 111.2, "label": "평균 ± 2.37", "tone": "blue", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "28.10 ÷ (6 − 1) = 5.62", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "√5.62 = 2.37", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "B 종목 변동성 2.37%", "tone": "red", "size": 20}], "note": "6개로 전체를 추정하니 6 − 1 = 5로 나눠 분산 **5.62**, 제곱근을 씌워 ==표준편차 2.37%==예요. 위아래 파란 두 선이 평균 ± 2.37이에요.", "guess": {"ask": "A 종목의 표준편차는 B 종목보다?", "choices": ["작아요", "같아요", "커요"], "answer": ["작아요"]}}, {"title": "A 종목과 견주기", "add": [{"id": "b0", "type": "circle", "x": 96, "y": 114, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b1", "type": "circle", "x": 160, "y": 294, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b2", "type": "circle", "x": 224, "y": 94, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b3", "type": "circle", "x": 288, "y": 326, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b4", "type": "circle", "x": 352, "y": 174, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "b5", "type": "circle", "x": 416, "y": 234, "r": 7, "tone": "mute", "fill": "solid"}, {"id": "a0", "type": "circle", "x": 96, "y": 194, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a1", "type": "circle", "x": 160, "y": 226, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a2", "type": "circle", "x": 224, "y": 182, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a3", "type": "circle", "x": 288, "y": 238, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a4", "type": "circle", "x": 352, "y": 206, "r": 6, "tone": "red", "fill": "solid"}, {"id": "a5", "type": "circle", "x": 416, "y": 190, "r": 6, "tone": "red", "fill": "solid"}, {"id": "at", "type": "text", "x": 250, "y": 34, "label": "빨간 점 = A, 회색 점 = B", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 580, "y": 92, "label": "A 0.55% / B 2.37%", "size": 20}, {"id": "p1", "type": "text", "x": 580, "y": 132, "label": "1년으로(× √252)", "size": 20}, {"id": "p2", "type": "text", "x": 580, "y": 172, "label": "A 8.7% / B 37.6%", "tone": "red", "size": 20}], "note": "같은 계산을 A 종목에 하면 **0.55%**예요. 평균은 둘 다 0.2%인데 B 종목이 네 배 넘게 흔들려요. √252를 곱한 1년 값은 ==A 8.7%, B 37.6%==예요."}]}
```
:::

점은 하루 수익률, 파란 가로선은 평균이에요. 빨간 세로선이 편차, 곧 평균과의 거리예요.

```python
import math, statistics

a = [0.5, -0.3, 0.8, -0.6, 0.2, 0.6]     # 예시 종목 A의 하루 수익률(%)
b = [2.5, -2.0, 3.0, -2.8, 1.0, -0.5]    # 예시 종목 B의 하루 수익률(%)

for name, r in (("A", a), ("B", b)):
    mean = statistics.mean(r)
    sd = statistics.stdev(r)               # 표본 표준편차 (n-1로 나눔)
    print(f"{name}: 평균 {mean:.2f}%  하루 변동성 {sd:.2f}%  연율화(x√252) {sd * math.sqrt(252):.1f}%")

print("순서를 바꾼 B:", f"{statistics.stdev(sorted(b)):.2f}%")
print("모집단 공식(n으로 나눔) B:", f"{statistics.pstdev(b):.2f}%")
```

실행 결과

```text
A: 평균 0.20%  하루 변동성 0.55%  연율화(x√252) 8.7%
B: 평균 0.20%  하루 변동성 2.37%  연율화(x√252) 37.6%
순서를 바꾼 B: 2.37%
모집단 공식(n으로 나눔) B: 2.16%
```

::: fold
**JavaScript를 안다면**

JavaScript에는 `statistics.stdev` 같은 내장 함수가 없어서 직접 써요. 나누는 수가 `length - 1`인지 꼭 확인해요.

```javascript
const b = [2.5, -2.0, 3.0, -2.8, 1.0, -0.5];
const mean = b.reduce((s, x) => s + x, 0) / b.length;
const sq = b.reduce((s, x) => s + (x - mean) ** 2, 0);
const sd = Math.sqrt(sq / (b.length - 1));   // 표본 표준편차
console.log(mean.toFixed(2), sq.toFixed(2), sd.toFixed(2));
```

실행 결과

```text
0.20 28.10 2.37
```
:::

## 왜 이렇게 돼요?

1. **제곱하는 이유**: 편차를 그냥 더하면 +와 −가 상쇄되어 늘 0이에요. 제곱하면 방향이 사라지고 크기만 남아요. 마지막에 제곱근을 씌워 단위를 다시 %로 돌려요.
2. **√252를 곱하는 이유**: 날마다의 수익률이 서로 독립이고 같은 분포라면 분산은 날짜 수만큼 더해져요(252일 분산 = 252 × 하루 분산). 표준편차는 그 제곱근이라 √252배가 돼요.
3. **순서를 바꿔도 같은 이유**: 표준편차는 값들의 모음만 보고 순서는 안 봐요. 그래서 하락이 몰려 있는지 흩어져 있는지는 변동성에 안 나타나고, 최대 낙폭 같은 경로 지표가 따로 필요해요.

::: assume
**가정**: 연율화(× √252)는 날마다의 수익률이 서로 독립이고 같은 분포에서 나온다고 가정해요. 표준편차 하나로 위험을 말하는 것도 오르는 흔들림과 내리는 흔들림을 똑같이 본다는 가정이에요.

**실제 자료와 맞나요?** 만델브로(Mandelbrot, 1963)는 면화 같은 투기적 가격의 변화를 분석한 논문에서 "큰 변화 뒤에는 (방향과 상관없이) 큰 변화가, 작은 변화 뒤에는 작은 변화가 따라오는 경향이 있다"고 적었어요. 오늘날 변동성 군집(Volatility Clustering)이라 부르는 현상이에요. 이러면 날마다가 독립이라는 가정이 깨져서, √252로 늘린 값이 실제 1년 흔들림과 어긋날 수 있어요.

**다른 잣대**: 위험을 "평균에서 흩어진 정도"가 아니라 "손실 쪽 흩어짐"(하방 편차, Downside Deviation)이나 "고점에서 빠진 깊이"(최대 낙폭)로 보는 관점도 있어요. 같은 종목이라도 어떤 잣대를 쓰느냐에 따라 위험 순위가 달라질 수 있어요.
:::

## 이럴 땐 조심해요

- **위아래를 똑같이 세요**: +3%와 −3%가 같은 크기의 "위험"으로 들어가요. 손실 쪽만 보려면 하방 편차를 따로 써요.
- **표본이 작으면**: 6일치처럼 짧은 기록의 변동성은 우연에 크게 흔들려요. 큰 급락이 아직 표본에 없을 뿐일 수 있어요.
- **어느 공식인지 밝혀요**: 모집단 공식(`statistics.pstdev` 함수)으로 B 종목을 재면 2.16%로 조금 작게 나와요. 나누는 수가 다르면 견줄 수 없어요.
- **연율화의 거래일 수**: 252는 관례예요. 다른 날수를 쓴 숫자와 견줄 때는 같은 기준으로 바꿔요.

## 스스로 확인해 봐요

::: check
A 종목과 B 종목은 평균이 같은데 왜 B 종목을 "더 위험하다"고 할까요? 표준편차가 무엇을 재는지로 설명해 보세요.

표준편차는 하루 수익률이 평균에서 얼마나 멀리 흩어지는지를 재요. B 종목은 평균 0.2%에서 ±2~3%씩 벗어나서, 같은 기간에 더 큰 손실을 만날 수 있어요.
:::

::: check
하루 변동성 1%를 연율화하면 약 몇 %일까요? 그 계산이 맞으려면 어떤 가정이 필요할까요?

1% × √252 ≈ 15.9%예요. 날마다의 수익률이 서로 독립이고 같은 분포라는 가정이 있어야 분산이 날짜 수만큼 더해져요.
:::

::: check
안 보고 다시 해 보기: 수익률 +1, −1, +3, −3의 표본 표준편차를 손으로 구해 보세요.

평균은 0이에요. 편차 제곱은 1, 1, 9, 9로 합이 20이고, 4 − 1 = 3으로 나누면 분산 6.67, 제곱근을 씌우면 약 2.58%예요.
:::
