---
{
  "title": "베타와 CAPM",
  "titleEn": "Beta · Capital Asset Pricing Model (CAPM)",
  "summary": "시장이 1% 움직일 때 종목이 평균 몇 % 움직이는지(베타)와, 그만큼만 보상받는다는 모델이에요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["beta","capm","risk","cost-of-equity"],
  "links": [
    {"to":"data-db/correlation-causation","kind":"builds_on","reason":"베타는 상관계수에 '종목 변동성 ÷ 시장 변동성'을 곱한 값이라 상관을 먼저 알아야 해요. 높은 베타도 함께 움직였다는 기록일 뿐 원인을 말하지 않아요."},
    {"to":"stocks/index-etf","kind":"related","reason":"CAPM 이론의 '시장 전체'는 실제로 잴 수 없어서 대표 지수로 대신해요. 어떤 지수를 시장으로 쓰느냐에 따라 베타가 달라져요."},
    {"to":"stocks/dcf","kind":"applies","reason":"CAPM으로 구한 기대 수익률이 주주가 요구하는 수익률, 곧 DCF에서 미래 현금흐름을 깎는 할인율로 쓰여요."},
    {"to":"stocks/emh","kind":"then","reason":"어떤 전략이 '초과 수익'을 냈다는 판단은 CAPM 같은 기대 수익 모델을 기준으로 해요. 모델이 틀리면 효율적 시장 가설을 검증할 때 보이는 초과 수익도 착시일 수 있어요."},
    {"to":"economics/policy-rate","kind":"related","reason":"CAPM의 무위험 수익률로 쓰는 국채 금리가 기준금리의 영향을 받아서, 기준금리가 오르면 CAPM이 말하는 요구 수익률도 함께 올라요."}
  ],
  "sources": [
    {"title":"Capital Asset Prices: A Theory of Market Equilibrium under Conditions of Risk (Sharpe), Journal of Finance 19(3), 1964","publisher":"American Finance Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"The Capital Asset Pricing Model: Theory and Evidence (Fama & French), Journal of Economic Perspectives 18(3), 2004","url":"https://www.aeaweb.org/articles?id=10.1257/0895330042162430","publisher":"American Economic Association","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

어떤 종목이 10% 올랐어요. 회사가 잘해서일까요, 시장 전체가 올라서일까요?

이걸 가르고 싶을 때가 있어요. 또 회사 가치를 계산하려면 "이 주식을 든 사람은 연 몇 %를 요구할까"라는 할인율이 필요해요. 베타는 종목이 시장과 얼마나 같이 움직이는지를 재고, 자본자산 가격결정 모델(Capital Asset Pricing Model, CAPM)은 그 베타 하나로 기대 수익률을 정하는 단순한 모델이에요. 단순해서 널리 쓰이지만, 실제 자료와 잘 안 맞는다는 증거도 많아서 **가정을 알고 써야** 해요.

## 이름부터 알고 가요

- **시장 수익률(Market Return)**: 시장 전체의 수익률이에요. 실제로는 대표 지수의 수익률로 대신해요.
- **베타(Beta)**: 종목과 시장 수익률의 공분산 ÷ 시장 수익률의 분산이에요. 시장이 1% 움직일 때 종목이 평균 몇 % 움직였는지 보여 줘요. 그리스 문자 β(베타)로 쓰고, 시장 자신의 베타는 1이에요.
- **무위험 수익률(Risk-Free Rate)**: 떼일 걱정 없이 받는 수익률이에요. 보통 국채 금리로 대신해요.
- **시장 위험 프리미엄(Market Risk Premium)**: 시장 전체의 기대 수익률 − 무위험 수익률이에요. 위험을 지는 대가로 더 바라는 몫이죠.
- **CAPM**: 기대 수익률 = 무위험 수익률 + 베타 × 시장 위험 프리미엄이에요.

비유하면 주인과 산책하는 강아지예요. 주인(시장)이 한 걸음 갈 때 강아지(종목)가 평균 1.25걸음 가면 베타가 1.25예요. 강아지가 혼자 옆으로 뛰어다니는 건 베타에 안 잡혀요.

## 한 칸씩 따라가 봐요

예시용으로 지어낸 6개월 월 수익률(%)이에요.

| 월 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 시장 | +2 | −1 | +3 | −2 | +1 | +4 |
| 종목 | +3 | 0 | +4 | −3 | −1 | +5 |

1. 시장과 종목의 평균을 구해요.
2. 달마다 (시장 − 시장 평균) × (종목 − 종목 평균)을 곱해 더하고 5로 나눠요. 이게 공분산이에요.
3. 시장 수익률의 분산으로 나누면 베타예요.
4. 가정한 무위험 수익률 3%, 시장 기대 수익률 8%를 CAPM 식에 넣어요.

::: sketch
```json
{"caption": "예시 시장·종목의 6달 수익률로 베타를 구하고, CAPM 직선에 올리기", "kind": "frames", "width": 840, "height": 440, "frames": [{"title": "6달의 점", "add": [{"id": "xax", "type": "line", "x": 94, "y": 250, "x2": 434, "y2": 250, "tone": "mute"}, {"id": "yax", "type": "line", "x": 224, "y": 384, "x2": 224, "y2": 52, "tone": "mute"}, {"id": "xat", "type": "text", "x": 314.1, "y": 412, "label": "시장 수익률(%)", "tone": "mute", "size": 18}, {"id": "yat", "type": "text", "x": 234, "y": 30, "label": "종목 수익률(%)", "tone": "mute", "size": 18}, {"id": "d0", "type": "circle", "x": 304, "y": 154, "r": 8, "fill": "solid"}, {"id": "dl0", "type": "text", "x": 316, "y": 140, "label": "1월", "tone": "mute", "size": 18}, {"id": "d1", "type": "circle", "x": 184, "y": 250, "r": 8, "fill": "solid"}, {"id": "dl1", "type": "text", "x": 196, "y": 236, "label": "2월", "tone": "mute", "size": 18}, {"id": "d2", "type": "circle", "x": 344, "y": 122, "r": 8, "fill": "solid"}, {"id": "dl2", "type": "text", "x": 356, "y": 108, "label": "3월", "tone": "mute", "size": 18}, {"id": "d3", "type": "circle", "x": 144, "y": 346, "r": 8, "fill": "solid"}, {"id": "dl3", "type": "text", "x": 156, "y": 332, "label": "4월", "tone": "mute", "size": 18}, {"id": "d4", "type": "circle", "x": 264, "y": 282, "r": 8, "fill": "solid"}, {"id": "dl4", "type": "text", "x": 276, "y": 268, "label": "5월", "tone": "mute", "size": 18}, {"id": "d5", "type": "circle", "x": 384, "y": 90, "r": 8, "fill": "solid"}, {"id": "dl5", "type": "text", "x": 396, "y": 76, "label": "6월", "tone": "mute", "size": 18}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "점 하나 = 한 달", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "(시장, 종목) 수익률", "size": 20}], "note": "달마다 (시장, 종목) 수익률을 점 하나로 찍었어요. 시장이 오른 달엔 종목도 대체로 올랐어요. 점들이 ==오른쪽 위로 늘어서== 있죠.", "guess": {"ask": "시장 수익률의 평균은?", "choices": ["1.17", "1.33", "2"], "answer": ["1.17"]}}, {"title": "두 평균", "add": [{"id": "mmx", "type": "line", "x": 270.7, "y": 384, "x2": 270.7, "y2": 52, "tone": "blue"}, {"id": "msy", "type": "line", "x": 94, "y": 207.3, "x2": 434, "y2": 207.3, "tone": "blue"}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "시장 평균 = 7 ÷ 6 = 1.17", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "종목 평균 = 8 ÷ 6 = 1.33", "tone": "red", "size": 20}], "note": "두 평균을 구해 파란 선을 그어요. 시장 평균 **1.17%**, 종목 평균 **1.33%**예요. 두 선이 만나는 곳이 점들의 한가운데예요.", "guess": {"ask": "4월(시장 −2, 종목 −3)의 곱은 공분산을?", "choices": ["키워요", "줄여요"], "answer": ["키워요"]}}, {"title": "같은 쪽으로 움직였나", "add": [{"id": "d0", "type": "circle", "x": 304, "y": 154, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 184, "y": 250, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 344, "y": 122, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 144, "y": 346, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 264, "y": 282, "r": 8, "tone": "red", "fill": "solid"}, {"id": "d5", "type": "circle", "x": 384, "y": 90, "r": 8, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "두 평균보다 함께 높거나", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "함께 낮은 달 = 6달 모두", "size": 20}, {"id": "p2", "type": "text", "x": 480, "y": 172, "label": "공분산 = 33.67 ÷ 5 = 6.733", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 480, "y": 212, "label": "시장 분산 = 5.367", "tone": "red", "size": 20}], "note": "달마다 (시장 − 시장 평균) × (종목 − 종목 평균)을 곱해요. 두 평균보다 함께 높거나 함께 낮으면 +예요. 이 예시는 ==6달 모두 +==라서 합이 33.67, 5로 나눈 공분산은 **6.733**이에요.", "guess": {"ask": "베타 = 6.733 ÷ 5.367은 약?", "choices": ["0.80", "1.255", "6.73"], "answer": ["1.255"]}}, {"title": "베타 = 기울기", "remove": ["p3"], "add": [{"id": "d0", "type": "circle", "x": 304, "y": 154, "r": 8, "fill": "solid"}, {"id": "d1", "type": "circle", "x": 184, "y": 250, "r": 8, "fill": "solid"}, {"id": "d2", "type": "circle", "x": 344, "y": 122, "r": 8, "fill": "solid"}, {"id": "d3", "type": "circle", "x": 144, "y": 346, "r": 8, "fill": "solid"}, {"id": "d4", "type": "circle", "x": 264, "y": 282, "r": 8, "fill": "solid"}, {"id": "d5", "type": "circle", "x": 384, "y": 90, "r": 8, "fill": "solid"}, {"id": "fit", "type": "line", "x": 104, "y": 374.6, "x2": 400, "y2": 77.5, "tone": "red"}, {"id": "p0", "type": "text", "x": 480, "y": 92, "label": "베타 = 6.733 ÷ 5.367", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 132, "label": "= 1.255", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 480, "y": 172, "label": "시장 1% → 종목 약 1.25%", "tone": "red", "size": 20}], "note": "공분산을 시장 분산 5.367로 나누면 ==베타 1.255==예요. 두 평균이 만나는 점을 지나고 기울기가 1.255인 빨간 선이죠. 시장이 1% 움직일 때 종목이 평균 약 1.25% 움직였다는 뜻이에요.", "guess": {"ask": "무위험 3%, 시장 8%면 이 종목의 기대 수익률은?", "choices": ["8%", "9.27%", "12.5%"], "answer": ["9.27%"]}}, {"title": "CAPM 직선", "remove": ["xax", "yax", "xat", "yat", "d0", "dl0", "d1", "dl1", "d2", "dl2", "d3", "dl3", "d4", "dl4", "d5", "dl5", "mmx", "msy", "fit"], "add": [{"id": "bxa", "type": "line", "x": 90, "y": 380, "x2": 420, "y2": 380, "tone": "mute"}, {"id": "bya", "type": "line", "x": 90, "y": 380, "x2": 90, "y2": 58, "tone": "mute"}, {"id": "bxt", "type": "text", "x": 384, "y": 404, "label": "베타", "tone": "mute", "size": 18}, {"id": "byt", "type": "text", "x": 100, "y": 50, "label": "기대 수익률(%)", "tone": "mute", "size": 18}, {"id": "sml", "type": "line", "x": 90, "y": 296, "x2": 410, "y2": 72, "tone": "blue"}, {"id": "crf", "type": "circle", "x": 90, "y": 296, "r": 8, "fill": "solid"}, {"id": "trf", "type": "text", "x": 104, "y": 316, "label": "무위험 3%", "size": 19}, {"id": "cmk", "type": "circle", "x": 290, "y": 156, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "tmk", "type": "text", "x": 304, "y": 174, "label": "시장 (베타 1) 8%", "tone": "blue", "size": 19}, {"id": "cst", "type": "circle", "x": 340.9, "y": 120.3, "r": 8, "tone": "red", "fill": "solid"}, {"id": "tst", "type": "text", "x": 113, "y": 102.3, "label": "종목 (베타 1.255) 9.27%", "tone": "red", "size": 19}, {"id": "p0", "type": "text", "x": 480, "y": 252, "label": "기대 수익률", "size": 20}, {"id": "p1", "type": "text", "x": 480, "y": 292, "label": "= 3 + 1.255 × (8 − 3)", "size": 20}, {"id": "p2", "type": "text", "x": 480, "y": 332, "label": "= 9.27%", "tone": "red", "size": 20}], "note": "CAPM은 기대 수익률을 베타에 대한 직선으로 봐요. 무위험 3%(베타 0)와 시장 8%(베타 1)를 잇는 선에 베타 1.255를 넣으면 ==9.27%==예요."}]}
```
:::

앞의 네 장에서는 점 하나가 한 달이에요. 가로가 시장, 세로가 종목 수익률이에요. 마지막 장은 가로가 베타, 세로가 기대 수익률인 CAPM 직선이에요.

```python
import statistics

m = [2.0, -1.0, 3.0, -2.0, 1.0, 4.0]    # 예시 시장 지수 월 수익률(%)
s = [3.0, 0.0, 4.0, -3.0, -1.0, 5.0]    # 예시 종목 월 수익률(%)

mm, ms = statistics.mean(m), statistics.mean(s)
cov = sum((x - mm) * (y - ms) for x, y in zip(m, s)) / (len(m) - 1)
var_m = statistics.variance(m)          # 표본 분산 (n-1)
beta = cov / var_m
corr = cov / (statistics.stdev(m) * statistics.stdev(s))
print(f"공분산 {cov:.3f}  시장 분산 {var_m:.3f}  베타 {beta:.3f}  상관 {corr:.3f}")

rf, market_expected = 3.0, 8.0          # 가정: 무위험 수익률 3%, 시장 기대 수익률 8% (연)
capm = rf + beta * (market_expected - rf)
print(f"CAPM 기대 수익률 = {rf} + {beta:.3f} x ({market_expected} - {rf}) = {capm:.2f}%")
```

실행 결과

```text
공분산 6.733  시장 분산 5.367  베타 1.255  상관 0.925
CAPM 기대 수익률 = 3.0 + 1.255 x (8.0 - 3.0) = 9.27%
```

이 종목은 시장이 1% 움직일 때 평균 약 1.25% 움직였고, CAPM은 이 종목의 기대 수익률을 연 9.27%로 봐요.

## 왜 이렇게 돼요?

1. 분산 투자에서 본 것처럼, 종목을 많이 섞으면 개별 회사의 위험은 서로 상쇄돼 사라지고 시장과 함께 움직이는 부분만 남아요.
2. 누구나 공짜로 없앨 수 있는 위험(개별 위험)을 졌다고 추가 보상을 줄 이유는 없어요.
3. 그래서 보상은 없앨 수 없는 위험, 곧 시장과 같이 움직이는 정도(베타)에만 붙는다는 게 샤프(Sharpe, 1964)의 논리예요. 그 결과 기대 수익률이 베타에 대한 직선이 돼요.

::: assume
**가정**: CAPM은 투자자 모두가 기대 수익과 분산만 보고, 같은 정보와 같은 기대를 가지며, 무위험 수익률로 얼마든지 빌리고 빌려줄 수 있고, 세금과 거래 비용이 없다고 가정해요.

**실제 자료와 맞나요?** 파마·프렌치(Fama & French, 2004)는 CAPM이 자기자본비용 추정과 펀드 성과 평가에 여전히 널리 쓰이지만, 실증 기록이 나빠서 그런 쓰임새를 흔들 정도라고 정리했어요. 초기 검증부터 베타와 평균 수익률의 관계는 양(+)이었지만, 모델이 예측하는 것보다 **기울기가 완만**했다고 소개해요. 베타가 낮은 주식은 예측보다 많이, 높은 주식은 예측보다 적게 벌었다는 뜻이에요.

**다른 설명**: 같은 논문은 문제의 원인이 모델 자체일 수도 있고, "시장 전체"를 대표 지수로 대신하는 측정의 한계일 수도 있다고 봐요. 기업 규모나 장부가 대비 주가 같은 요인을 더한 다요인 모델은 이 빈틈을 메우려는 시도예요.
:::

## 이럴 땐 조심해요

- **기간과 지수에 따라 달라져요**: 6개월치 베타는 몇 달만 바뀌어도 크게 움직여요. 어떤 지수를 시장으로 썼는지, 일별인지 월별인지도 결과를 바꿔요.
- **베타가 낮다고 안전한 건 아니에요**: 베타는 시장과 같이 움직이는 부분만 봐요. 시장과 상관없이 혼자 폭락하는 위험(개별 위험)은 베타에 안 나타나요.
- **음의 베타**: 시장과 반대로 움직이는 자산은 CAPM상 무위험 수익률보다 낮은 기대 수익률을 가져요. 보험 같은 역할을 하기 때문이에요.
- **입력이 가정이에요**: 시장 위험 프리미엄(8% − 3%) 같은 값은 관측이 아니라 추정이에요. 이 값이 1%포인트만 바뀌어도 기대 수익률이 베타만큼 바뀌어요.

## 스스로 확인해 봐요

::: check
베타 1.255, 무위험 수익률 3%, 시장 위험 프리미엄 6%라면 CAPM 기대 수익률은 몇 %일까요?

3% + 1.255 × 6% = 10.53%예요.
:::

::: check
CAPM이 개별 회사의 위험에는 보상이 없다고 보는 이유를 분산 투자로 설명해 보세요.

종목을 많이 섞으면 개별 위험은 서로 상쇄돼 거의 사라져요. 누구나 공짜로 없앨 수 있는 위험이니, 시장이 그 위험을 진 대가로 추가 수익을 줄 이유가 없다는 논리예요.
:::

::: check
안 보고 두 수익률 목록으로 베타를 구하는 함수를 써 보세요. 분자와 분모에 무엇이 들어가나요?

분자는 종목과 시장 수익률의 공분산, 분모는 시장 수익률의 분산이에요. 둘 다 같은 기준(n − 1)으로 나눠야 비율이 맞아요.
:::
