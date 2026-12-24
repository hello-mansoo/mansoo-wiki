---
{
  "title": "기대값·승률·손익비",
  "titleEn": "Expectancy · Win Rate · Payoff Ratio · Breakeven Win Rate",
  "summary": "거래 한 번에 평균 얼마가 남는지, 본전이 되려면 몇 %를 이겨야 하는지 계산해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["expectancy","win-rate","trading","probability"],
  "links": [
    {"to":"data-db/mean-median-outlier","kind":"builds_on","reason":"기대값은 거래 손익의 평균이에요. 평균은 큰 손실 한 건에 크게 끌려서, 이상치가 평균을 흔드는 원리를 먼저 알아야 기대값을 믿을지 판단할 수 있어요."},
    {"to":"stocks/costs-slippage","kind":"then","reason":"비용은 이긴 거래의 이익을 줄이고 진 거래의 손실을 키워요. 그래서 같은 승률이라도 손익분기 승률이 올라가 기대값이 깎여요."},
    {"to":"stocks/backtest-pitfalls","kind":"then","reason":"기대값은 과거 거래로 추정해요. 규칙을 과거에 맞춰 고르면 추정한 기대값이 부풀어서 앞으로의 기대값과 달라져요."},
    {"to":"stocks/max-drawdown","kind":"then","reason":"기대값이 양수여도 손실이 연달아 나오는 구간은 생겨요. 그 구간에서 계좌가 고점 대비 얼마나 줄어드는지를 재는 게 최대 낙폭이에요."}
  ],
  "sources": [
    {"title":"Introduction to Probability, 2nd ed., Ch. 4 Expectation (Blitzstein & Hwang)","publisher":"CRC Press","kind":"book","accessed":"2026-12-21"},
    {"title":"math — Mathematical functions (math.comb)","url":"https://docs.python.org/3/library/math.html#math.comb","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"승률 70%짜리 매매 규칙"이 있어요. 이 규칙으로 돈을 벌 수 있을까요?

이 말만으로는 알 수 없어요. 이길 때 조금 벌고 질 때 크게 잃으면, 70%를 이겨도 계좌는 줄어요. 반대로 승률 40%라도 이길 때 크게 벌면 남아요. 그래서 거래 규칙을 판단하려면 **거래 한 번에 평균 얼마가 남는지**(기대값)와 **본전이 되려면 최소 몇 %를 이겨야 하는지**(손익분기 승률)를 같이 봐야 해요. 이 둘이 없으면 "자주 이긴다"와 "돈을 번다"를 구분할 수 없어요.

## 이름부터 알고 가요

- **승률(Win Rate)**: 전체 거래 가운데 이익으로 끝난 거래의 비율이에요. 아래에서는 글자 p로 써요.
- **평균 이익(Average Win)**: 이긴 거래들의 이익 평균이에요. 글자 W로 써요.
- **평균 손실(Average Loss)**: 진 거래들의 손실 평균을 양수로 적은 값이에요. 글자 L로 써요.
- **손익비(Payoff Ratio)**: 평균 이익 ÷ 평균 손실, 곧 W/L이에요. "한 번 이기면 한 번 진 것의 몇 배를 버나"예요.
- **기대값(Expectancy, Expected Value)**: 거래 한 번의 평균 손익이에요. 식으로는 `기대값 = p × W − (1 − p) × L`이에요. 이긴 비율만큼 W를 얻고, 진 비율만큼 L을 잃어요.
- **손익분기 승률(Breakeven Win Rate)**: 기대값이 정확히 0이 되는 승률이에요. `L / (W + L)`이에요.
- **왕복 비용(Round-trip Cost)**: 한 번 사고 한 번 팔 때 드는 수수료·세금·스프레드를 합친 값이에요.

비유하면 동전 던지기 내기예요. 앞면이 나올 확률(승률)만 보면 안 되고, 앞면일 때 받는 돈과 뒷면일 때 내는 돈까지 봐야 해요. 앞면 70%라도 앞면엔 3천 원, 뒷면엔 5천 원이면 계산을 해 봐야 하죠.

## 처음엔 이렇게 생겼어요

매번 **100만 원어치**를 사고팔며 거래를 10번 해요. 거래마다 손익(만 원)은 아래와 같아요. 계산을 보이려고 만든 예시예요.

`+3, +3, −5, +3, +3, −5, +3, +3, +3, −5`

거래 전에는 아무것도 쌓이지 않았어요.

| 거래 수 | 이긴 수 | 이익 합 | 손실 합 | 누적 손익 |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |

## 한 칸씩 따라가 봐요

규칙은 이래요. **거래가 하나 끝날 때마다 이겼으면 이익 합에, 졌으면 손실 합에 더하고 누적 손익을 갱신해요.** 다 끝나면 평균을 내서 기대값과 손익분기 승률을 구해요.

::: sketch
```json
{"caption": "거래 10번의 손익을 쌓고, 이긴 것과 진 것으로 나눠 기대값과 손익분기 승률을 구해요", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "처음", "add": [{"id": "zero", "type": "line", "x": 32, "y": 156, "x2": 452, "y2": 156, "tone": "mute"}, {"id": "zl", "type": "text", "x": 20, "y": 156, "label": "0", "tone": "mute", "size": 18}, {"id": "unit", "type": "text", "x": 20, "y": 30, "label": "만 원", "tone": "mute", "size": 18}, {"id": "h0", "type": "text", "x": 488, "y": 64, "label": "거래 수 · 이긴 수", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "0 · 0", "size": 21}, {"id": "h1", "type": "text", "x": 488, "y": 134, "label": "이익 합 · 손실 합", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "0 · 0", "size": 21}, {"id": "h2", "type": "text", "x": 488, "y": 204, "label": "누적 손익", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0", "size": 21}, {"id": "h3", "type": "text", "x": 488, "y": 274, "label": "승률", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "—", "size": 21}], "note": "아직 거래가 없어요. 이긴 수, 이익 합, 손실 합, 누적 손익이 모두 **0**이에요. 위로 솟으면 이익, 아래로 내려가면 손실이에요(단위 만 원).", "guess": {"ask": "+3, +3, −5 뒤 누적 손익은?", "choices": ["+1", "+6", "−5"], "answer": ["+1"]}}, {"title": "거래 1~3", "add": [{"id": "b0", "type": "box", "x": 48, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl0", "type": "text", "x": 50.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b1", "type": "box", "x": 88, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl1", "type": "text", "x": 90.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b2", "type": "box", "x": 128, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl2", "type": "text", "x": 130.1, "y": 257, "label": "−5", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "3 · 2", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "6 · 5", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "+1", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "2/3 = 67%", "tone": "red", "size": 21}], "note": "+3, +3, −5가 끝났어요. 승률은 벌써 67%인데 누적 손익은 ==+1만 원==뿐이에요. **손실 한 번이 이익 두 번 가까이를 지워요**.", "guess": {"ask": "같은 3번이 또 나오면 누적 손익은?", "choices": ["+2", "+4", "0"], "answer": ["+2"]}}, {"title": "거래 4~6", "add": [{"id": "bl0", "type": "text", "x": 50.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl1", "type": "text", "x": 90.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl2", "type": "text", "x": 130.1, "y": 257, "label": "−5", "size": 18}, {"id": "b3", "type": "box", "x": 168, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl3", "type": "text", "x": 170.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b4", "type": "box", "x": 208, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl4", "type": "text", "x": 210.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b5", "type": "box", "x": 248, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl5", "type": "text", "x": 250.1, "y": 257, "label": "−5", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "6 · 4", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "12 · 10", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "+2", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "4/6 = 67%", "tone": "red", "size": 21}], "note": "같은 모양이 한 번 더 나왔어요. 6번 중 4번 이겼고, 이익 합 12, 손실 합 10, 누적 손익은 ==+2==예요.", "guess": {"ask": "+3, +3, +3, −5 뒤 누적 손익은?", "choices": ["+4", "+6", "+9"], "answer": ["+6"]}}, {"title": "거래 7~10", "add": [{"id": "bl3", "type": "text", "x": 170.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl4", "type": "text", "x": 210.1, "y": 91, "label": "+3", "size": 18}, {"id": "bl5", "type": "text", "x": 250.1, "y": 257, "label": "−5", "size": 18}, {"id": "b6", "type": "box", "x": 288, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl6", "type": "text", "x": 290.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b7", "type": "box", "x": 328, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl7", "type": "text", "x": 330.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b8", "type": "box", "x": 368, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl8", "type": "text", "x": 370.1, "y": 91, "label": "+3", "tone": "red", "size": 18}, {"id": "b9", "type": "box", "x": 408, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl9", "type": "text", "x": 410.1, "y": 257, "label": "−5", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "10 · 7", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "21 · 15", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "+6", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "7/10 = 70%", "tone": "red", "size": 21}], "note": "+3, +3, +3, −5까지 10번이 끝났어요. 이긴 수 7, 이익 합 21, 손실 합 15, 누적 손익 ==+6만 원==이에요.", "guess": {"ask": "거래 한 번의 평균 손익(기대값)은?", "choices": ["+0.6", "+2.1", "−1.5"], "answer": ["+0.6"]}}, {"title": "이긴 것끼리, 진 것끼리", "add": [{"id": "b2", "type": "box", "x": 348, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl2", "type": "text", "x": 350.1, "y": 257, "label": "−5", "size": 18}, {"id": "b3", "type": "box", "x": 128, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl3", "type": "text", "x": 130.1, "y": 91, "label": "+3", "size": 18}, {"id": "b4", "type": "box", "x": 168, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl4", "type": "text", "x": 170.1, "y": 91, "label": "+3", "size": 18}, {"id": "b5", "type": "box", "x": 388, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl5", "type": "text", "x": 390.1, "y": 257, "label": "−5", "size": 18}, {"id": "b6", "type": "box", "x": 208, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl6", "type": "text", "x": 210.1, "y": 91, "label": "+3", "size": 18}, {"id": "b7", "type": "box", "x": 248, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl7", "type": "text", "x": 250.1, "y": 91, "label": "+3", "size": 18}, {"id": "b8", "type": "box", "x": 288, "y": 105, "w": 28, "h": 51, "tone": "blue", "fill": "hachure"}, {"id": "bl8", "type": "text", "x": 290.1, "y": 91, "label": "+3", "size": 18}, {"id": "b9", "type": "box", "x": 428, "y": 156, "w": 28, "h": 85, "fill": "hachure"}, {"id": "bl9", "type": "text", "x": 430.1, "y": 257, "label": "−5", "size": 18}, {"id": "wg", "type": "text", "x": 48, "y": 61, "label": "이긴 7번 × 3 = 21", "tone": "blue", "size": 19}, {"id": "lg", "type": "text", "x": 315.8, "y": 287, "label": "진 3번 × 5 = 15", "size": 19}, {"id": "h0", "type": "text", "x": 488, "y": 64, "label": "승률 p", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 488, "y": 92, "label": "7/10 = 70%", "size": 21}, {"id": "h1", "type": "text", "x": 488, "y": 134, "label": "평균 이익 W · 평균 손실 L", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "3 · 5", "size": 21}, {"id": "h2", "type": "text", "x": 488, "y": 204, "label": "기대값", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0.7×3 − 0.3×5 = +0.6", "tone": "red", "size": 21}, {"id": "h3", "type": "text", "x": 488, "y": 274, "label": "손익분기 승률", "tone": "mute", "size": 18}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "?", "size": 21}], "note": "같은 거래를 이긴 것끼리, 진 것끼리 모았어요. 승률 p = 7/10, 평균 이익 W = 21/7 = 3, 평균 손실 L = 15/3 = 5예요. 기대값 = 0.7 × 3 − 0.3 × 5 = ==+0.6만 원==, 누적 6 ÷ 10과 같아요.", "guess": {"ask": "본전이 되려면 몇 %를 이겨야 할까요?", "choices": ["50%", "62.5%", "70%"], "answer": ["62.5%"]}}, {"title": "손익분기 승률", "add": [{"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0.7×3 − 0.3×5 = +0.6", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "5/8 = 62.5%", "tone": "red", "size": 21}, {"id": "rb", "type": "box", "x": 60, "y": 360, "w": 380, "h": 24}, {"id": "rbw", "type": "box", "x": 60, "y": 360, "w": 266, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r0", "type": "text", "x": 56, "y": 340, "label": "0%", "tone": "mute", "size": 18}, {"id": "r1", "type": "text", "x": 396, "y": 340, "label": "100%", "tone": "mute", "size": 18}, {"id": "act", "type": "text", "x": 334, "y": 406, "label": "실제 70%", "tone": "blue", "size": 18}, {"id": "bem", "type": "line", "x": 297.5, "y": 350, "x2": 297.5, "y2": 394, "tone": "red"}, {"id": "bel", "type": "text", "x": 164.1, "y": 340, "label": "손익분기 62.5%", "tone": "red", "size": 18}], "note": "기대값이 0이 되는 승률은 p × 3 = (1 − p) × 5를 풀어 **5/8 = 62.5%**예요. 실제 70%는 그보다 ==7.5%포인트== 높아요. 이 틈이 남는 돈의 원천이에요(0.075 × 8 = 0.6).", "guess": {"ask": "거래마다 비용 0.3을 빼면 기대값은?", "choices": ["+0.6", "+0.3", "0"], "answer": ["+0.3"]}}, {"title": "왕복 비용 0.3", "remove": ["bl0", "bl1", "bl2", "bl3", "bl4", "bl5", "bl6", "bl7", "bl8", "bl9"], "add": [{"id": "b0", "type": "box", "x": 48, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 88, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b2", "type": "box", "x": 348, "y": 156, "w": 28, "h": 90.1, "fill": "hachure"}, {"id": "b3", "type": "box", "x": 128, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b4", "type": "box", "x": 168, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b5", "type": "box", "x": 388, "y": 156, "w": 28, "h": 90.1, "fill": "hachure"}, {"id": "b6", "type": "box", "x": 208, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b7", "type": "box", "x": 248, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b8", "type": "box", "x": 288, "y": 110.1, "w": 28, "h": 45.9, "tone": "blue", "fill": "hachure"}, {"id": "b9", "type": "box", "x": 428, "y": 156, "w": 28, "h": 90.1, "fill": "hachure"}, {"id": "wg", "type": "text", "x": 48, "y": 61, "label": "이긴 7번 × 2.7 = 18.9", "tone": "blue", "size": 19}, {"id": "lg", "type": "text", "x": 279.7, "y": 287, "label": "진 3번 × 5.3 = 15.9", "size": 19}, {"id": "v1", "type": "text", "x": 488, "y": 162, "label": "2.7 · 5.3", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 488, "y": 232, "label": "0.7×2.7 − 0.3×5.3 = +0.3", "tone": "red", "size": 21}, {"id": "v3", "type": "text", "x": 488, "y": 302, "label": "66.25%", "tone": "red", "size": 21}, {"id": "bem", "type": "line", "x": 311.8, "y": 350, "x2": 311.8, "y2": 394, "tone": "red"}, {"id": "bel", "type": "text", "x": 167.2, "y": 340, "label": "손익분기 66.25%", "tone": "red", "size": 18}], "note": "거래마다 왕복 비용 0.3만 원을 빼면 이익은 2.7로 줄고 손실은 5.3으로 커져요. 승률은 그대로 70%인데 기대값은 ==+0.3==으로 절반, 손익분기 승률은 **66.25%**로 올라갔어요."}]}
```
:::

위로 솟은 파란 막대가 이긴 거래, 아래로 내려간 회색 막대가 진 거래예요. 오른쪽은 들고 다니는 값이고, 빨간색은 이번에 바뀐 곳이에요. 아래 가로 막대는 승률을 0~100%로 펼친 것이고, 빨간 눈금이 손익분기 승률이에요.

같은 계산을 코드로 돌려 봐요. 마지막 줄은 아래 "조심해요"에서 다룰 "큰 손실 한 건" 경우예요.

```python
trades = [3, 3, -5, 3, 3, -5, 3, 3, 3, -5]  # 매번 100만 원어치, 거래 하나의 손익(만 원)

def summary(rs):
    wins = [r for r in rs if r > 0]
    losses = [-r for r in rs if r <= 0]
    p = len(wins) / len(rs)
    avg_win = sum(wins) / len(wins)
    avg_loss = sum(losses) / len(losses)
    expectancy = p * avg_win - (1 - p) * avg_loss
    breakeven = avg_loss / (avg_win + avg_loss)
    return p, avg_win, avg_loss, expectancy, breakeven

def report(name, rs):
    p, w, l, e, be = summary(rs)
    print(f"[{name}] 승률 {p:.0%}, 평균 이익 {w:.2f}, 평균 손실 {l:.2f}, "
          f"기대값 {e:+.2f}만 원/거래, 손익분기 승률 {be:.2%}, 합계 {sum(rs):+.1f}")

report("비용 전", trades)
report("왕복 비용 0.3만 원", [r - 0.3 for r in trades])
report("마지막 손실이 -20", trades[:-1] + [-20])
```

실행 결과

```text
[비용 전] 승률 70%, 평균 이익 3.00, 평균 손실 5.00, 기대값 +0.60만 원/거래, 손익분기 승률 62.50%, 합계 +6.0
[왕복 비용 0.3만 원] 승률 70%, 평균 이익 2.70, 평균 손실 5.30, 기대값 +0.30만 원/거래, 손익분기 승률 66.25%, 합계 +3.0
[마지막 손실이 -20] 승률 70%, 평균 이익 3.00, 평균 손실 10.00, 기대값 -0.90만 원/거래, 손익분기 승률 76.92%, 합계 -9.0
```

비용을 넣어도 승률은 그대로 70%인데 기대값은 **절반**이 됐어요.

## 왜 이렇게 돼요?

1. 거래 결과가 "W를 얻음" 아니면 "L을 잃음" 두 가지뿐이라고 보면, 평균 손익은 각 결과에 그 비율을 곱해 더한 값이에요. 그래서 기대값은 `p × W − (1 − p) × L` 모양이에요.
2. 기대값을 0으로 놓고 p에 대해 풀면 `p = L / (W + L)`이에요. 손실이 이익보다 크면(L > W) 손익분기 승률은 50%보다 높아져요.
3. 비용 c를 거래마다 빼면 이익은 W − c, 손실은 L + c가 돼요. 분모 W + L은 그대로이고 분자만 c만큼 커져서, 손익분기 승률은 정확히 c ÷ (W + L)만큼 올라가요. 예시에서는 0.3 / 8 = 3.75%포인트예요.
4. 그러니 판단 기준은 "승률이 높은가"가 아니라 **"승률이 손익분기 승률보다 얼마나 높은가"**예요. 그 차이에 (W + L)을 곱한 값이 곧 거래당 기대값이에요(0.075 × 8 = 0.6).

::: why
승률은 규칙을 어떻게 짜느냐로 쉽게 바뀌어요. 익절을 가깝게, 손절을 멀리 두면 승률은 오르지만 W는 작고 L은 커져서 손익분기 승률도 같이 올라요.
:::

## 이 설명이 깔고 있는 가정

::: assume
이 계산은 모델이에요. 매번 같은 금액으로 거래하고, 거래 결과가 서로 독립이며, 앞으로의 거래도 지난 거래와 같은 분포에서 나온다고 가정해요.
:::

**실제 데이터와 맞나요?**

- **표본이 작으면 승률을 믿기 어려워요.** 진짜 승률이 손익분기인 62.5%인 규칙도 10번 가운데 7번 이상 이길 확률이 약 44.7%예요. 이항분포(Binomial Distribution, 이기고 지는 일이 n번 독립으로 일어날 때 이긴 횟수의 분포)로 계산했어요. 위 10번 기록만으로는 "본전 규칙"과 "버는 규칙"을 가를 수 없다는 뜻이에요.

```python
from math import comb

p, n = 0.625, 10                      # 진짜 승률이 손익분기 승률이라면
prob = sum(comb(n, k) * p**k * (1 - p)**(n - k) for k in range(7, n + 1))
print(f"10번 중 7번 이상 이길 확률: {prob:.1%}")
```

실행 결과

```text
10번 중 7번 이상 이길 확률: 44.7%
```

- **평균 손실은 드문 큰 손실에 좌우돼요.** 손절선을 정해 둬도 장이 열리자마자 가격이 건너뛰면(갭) 정한 것보다 크게 잃어요. 위 코드의 마지막 줄처럼 손실 하나가 −20이 되면 기대값이 −0.9로 뒤집혀요.

**다른 설명도 있어요.** 높은 승률은 실력이 아니라 익절·손절 위치를 고른 결과일 수 있고, 좋은 기대값은 그 기간 시장 흐름(상승장) 덕일 수 있어요. 실제 거래 기록에서는 승률과 손익분기 승률을 같은 거래들로 계산해 나란히 견줘야 해요.

## 이럴 땐 조심해요

- **승률만 보는 함정**: 승률 90%라도 W = 1, L = 10이면 기대값은 0.9 × 1 − 0.1 × 10 = −0.1이에요.
- **금액이 거래마다 다를 때**: % 손익의 평균은 돈의 평균과 달라요. 큰 금액으로 진 한 번이 작은 금액으로 이긴 여러 번을 지워요. 돈 단위로 다시 계산해요.
- **복리로 굴릴 때**: 매번 전 재산을 걸면 +50%와 −50%는 % 평균이 0이지만 재산은 1.5 × 0.5 = 0.75배, 곧 25% 줄어요. 기대값이 양수여도 거는 비율이 너무 크면 계좌가 줄 수 있어요.
- **연속 손실**: 기대값이 양수여도 손실이 몰리는 구간은 반드시 생겨요. 견딜 수 있는지는 최대 낙폭으로 따로 봐요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**그냥 평균 (평균·중앙값 페이지)**

모든 값을 더해 개수로 나눠요. 손익 목록 하나의 평균이 곧 기대값이에요. 이 예시에서는 6 ÷ 10 = 0.6이에요.
:::
::: col
**나눠서 평균 내기 (이 페이지)**

이긴 묶음과 진 묶음으로 나눠 따로 평균을 낸 뒤, 승률로 다시 합쳐요. 값은 같지만 "무엇을 고치면 좋아지나"(승률, W, L)가 보여요.
:::
::::

두 길로 구한 값이 같은 까닭은, 이긴 거래의 합과 진 거래의 합을 전체 거래 수로 나누면 각각 p × W와 (1 − p) × L이 되기 때문이에요.

::: fold
**JavaScript를 안다면**

Python의 리스트 컴프리헨션 대신 `filter` 메서드로 묶음을 나누고, `sum` 함수 대신 `reduce` 메서드로 더해요.

```javascript
const trades = [3, 3, -5, 3, 3, -5, 3, 3, 3, -5];
const wins = trades.filter((r) => r > 0);
const losses = trades.filter((r) => r <= 0).map((r) => -r);
const avg = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const p = wins.length / trades.length;
console.log(p, avg(wins), avg(losses), (p * avg(wins) - (1 - p) * avg(losses)).toFixed(2));
```

실행 결과

```text
0.7 3 5 0.60
```
:::

## 스스로 확인해 봐요

::: check
승률 70%, 평균 이익 3, 평균 손실 5인 규칙의 손익분기 승률을 내 말로 유도해 보세요.

이긴 비율 × 3과 진 비율 × 5가 같아지는 곳을 찾아요. 이긴 비율을 p라 하면 3p = 5(1 − p), 8p = 5, p = 62.5%예요.
:::

::: check
왕복 비용 c가 손익분기 승률을 정확히 c / (W + L)만큼 올리는 까닭은 무엇일까요?

비용은 이익을 c만큼 줄이고 손실을 c만큼 늘려요. 분모(이익 + 손실)는 그대로이고 분자(손실)만 c만큼 커지기 때문이에요.
:::

::: check
안 보고 다시 만들어 보기: 거래 손익 목록을 받아 승률, 평균 이익, 평균 손실, 기대값, 손익분기 승률을 돌려주는 함수를 써 보세요. 손실 하나를 −20으로 바꾸면 기대값이 어떻게 바뀔까요?

위 `summary` 함수와 같은 모양이면 돼요. 손실 하나가 −20이면 평균 손실이 10이 되어 기대값은 0.7 × 3 − 0.3 × 10 = −0.9가 돼요.
:::
