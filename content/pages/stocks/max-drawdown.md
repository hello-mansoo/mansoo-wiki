---
{
  "title": "최대 낙폭",
  "titleEn": "Maximum Drawdown (MDD)",
  "summary": "지금까지의 최고점에서 그 뒤 바닥까지 가장 크게 떨어진 비율이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["risk","drawdown","running-max"],
  "links": [
    {"to":"stocks/return-calculation","kind":"builds_on","reason":"낙폭은 '최고점 대비' 단순 수익률이에요. 회복에 필요한 상승률이 낙폭보다 큰 까닭은 수익률이 곱셈으로 쌓이기 때문이에요."},
    {"to":"algorithms/prefix-sum","kind":"related","reason":"누적 합을 한 번 훑으며 만들듯, 최고점도 '지금까지의 최댓값'을 들고 한 번 훑으면 O(n)에 구해요. 더하기가 max로 바뀌었을 뿐이에요."},
    {"to":"stocks/volatility","kind":"contrasts","reason":"변동성은 오르내림 크기의 평균이라 순서를 섞어도 같지만, 낙폭은 하락이 연달아 이어지는 순서에 따라 달라져요."},
    {"to":"stocks/leveraged-etf-decay","kind":"applies","reason":"매일 2배로 움직이면 고점 대비 하락도 커지고, 회복에 필요한 상승률은 낙폭보다 더 빠르게 커져요."},
    {"to":"stocks/backtest-pitfalls","kind":"then","reason":"백테스트가 보여 주는 MDD는 역사의 경로 하나에서 나온 값이라, 다음 경로의 최악을 보장하지 않아요."}
  ],
  "sources": [
    {"title":"On the Maximum Drawdown of a Brownian Motion (Magdon-Ismail, Atiya, Pratap & Abu-Mostafa), Journal of Applied Probability 41(1), 2004","publisher":"Applied Probability Trust","kind":"paper","accessed":"2026-12-21"},
    {"title":"random — Generate pseudo-random numbers (random.gauss, random.seed)","url":"https://docs.python.org/3/library/random.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

두 펀드가 3년 동안 똑같이 연 8%를 벌었어요. 둘은 똑같이 좋은 펀드일까요?

하나는 조금씩 흔들리며 올랐고, 다른 하나는 중간에 반토막이 났다가 돌아왔을 수 있어요. 수익률은 처음과 끝만 봐서 이 차이를 지워요. 그런데 실제로 돈을 넣은 사람은 **중간의 바닥**을 겪어요. 그때 겁이 나서 팔면 끝의 수익률은 내 것이 아니에요.

최대 낙폭은 "이 기간에 운 나쁘게 고점에서 사서 그 뒤 바닥까지 버텼다면, 가장 나쁜 경우 얼마나 잃었나"를 숫자 하나로 보여 줘요. 그 구멍을 메우려면 얼마나 올라야 하는지도 바로 계산하게 해 줘요.

## 이름부터 알고 가요

- **고점(Running Peak)**: 처음부터 지금까지 나온 가격 가운데 가장 높은 값이에요. 누적 최고가라고도 해요.
- **낙폭(Drawdown)**: `지금 가격 ÷ 고점 − 1`이에요. 고점에 있으면 0%, 그 아래면 음수예요.
- **최대 낙폭(Maximum Drawdown, MDD)**: 기간 전체에서 가장 깊었던 낙폭이에요.
- **회복 필요 상승률(Recovery Return)**: 바닥에서 원래 고점까지 돌아가는 데 필요한 상승률이에요. 식은 `1 ÷ (1 − 낙폭의 크기) − 1`이에요.
- **낙폭 기간(Drawdown Duration)**: 고점을 찍은 뒤 그 고점을 다시 넘을 때까지 걸린 시간이에요.

등산으로 비유해 볼게요. 고점은 "지금까지 올라가 본 가장 높은 곳"이고, 낙폭은 거기서 지금 몇 % 내려와 있는지예요. 최대 낙폭은 산행 전체에서 가장 깊이 내려갔던 골짜기예요.

## 처음엔 이렇게 생겼어요

예시용으로 지어낸 9일치 종가예요(실제 종목이 아니에요).

| 일차 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| 가격 | 100 | 110 | 105 | 120 | 90 | 96 | 84 | 108 | 126 |

들고 다닐 값은 세 개예요. 고점은 첫날 가격인 100, 오늘 낙폭은 0%, 최대 낙폭도 0%에서 시작해요.

## 한 칸씩 따라가 봐요

규칙은 하루에 한 번이에요. **오늘 가격이 고점보다 크면 고점을 바꿔요. 낙폭 = 가격 ÷ 고점 − 1을 구하고, 지금까지 가장 깊은 낙폭이면 MDD를 바꿔요.**

::: sketch
```json
{"caption": "9일 동안 고점(파란 계단)을 들고 다니며 오늘 낙폭과 최대 낙폭을 갱신해요", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "1~2일차: 오르기만", "add": [{"id": "axis", "type": "line", "x": 40, "y": 344, "x2": 482, "y2": 344, "tone": "mute"}, {"id": "dl", "type": "text", "x": 14, "y": 362, "label": "일차", "tone": "mute", "size": 18}, {"id": "pl", "type": "text", "x": 14, "y": 392, "label": "가격", "tone": "mute", "size": 18}, {"id": "dn0", "type": "text", "x": 82, "y": 362, "label": "1", "tone": "mute", "size": 18}, {"id": "pv0", "type": "text", "x": 72, "y": 392, "label": "100", "tone": "red", "size": 18}, {"id": "p0", "type": "circle", "x": 88, "y": 226, "r": 5, "tone": "red", "fill": "solid"}, {"id": "k0", "type": "line", "x": 74, "y": 226, "x2": 111, "y2": 226, "tone": "blue"}, {"id": "dn1", "type": "text", "x": 128, "y": 362, "label": "2", "tone": "mute", "size": 18}, {"id": "pv1", "type": "text", "x": 118, "y": 392, "label": "110", "tone": "red", "size": 18}, {"id": "p1", "type": "circle", "x": 134, "y": 174, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1", "type": "line", "x": 88, "y": 226, "x2": 134, "y2": 174}, {"id": "k1", "type": "line", "x": 111, "y": 174, "x2": 148, "y2": 174, "tone": "blue"}, {"id": "kr1", "type": "line", "x": 111, "y": 226, "x2": 111, "y2": 174, "tone": "blue"}, {"id": "h0", "type": "text", "x": 516, "y": 96, "label": "고점", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "110", "tone": "blue", "size": 24}, {"id": "h1", "type": "text", "x": 516, "y": 180, "label": "오늘 낙폭", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "0%", "size": 24}, {"id": "h2", "type": "text", "x": 516, "y": 264, "label": "최대 낙폭 MDD", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "0%", "size": 24}], "note": "1일차 100, 2일차 110으로 계속 올랐어요. 가격이 고점을 넘을 때마다 **고점이 따라 올라가고** 낙폭은 0%예요.", "guess": {"ask": "3일차 105의 낙폭은?", "choices": ["+5%", "−4.55%", "−5%"], "answer": ["−4.55%"]}}, {"title": "3일차: 첫 낙폭", "add": [{"id": "pv0", "type": "text", "x": 72, "y": 392, "label": "100", "size": 18}, {"id": "p0", "type": "circle", "x": 88, "y": 226, "r": 5, "fill": "solid"}, {"id": "pv1", "type": "text", "x": 118, "y": 392, "label": "110", "size": 18}, {"id": "p1", "type": "circle", "x": 134, "y": 174, "r": 5, "fill": "solid"}, {"id": "k1", "type": "line", "x": 111, "y": 174, "x2": 157, "y2": 174, "tone": "blue"}, {"id": "dn2", "type": "text", "x": 174, "y": 362, "label": "3", "tone": "mute", "size": 18}, {"id": "pv2", "type": "text", "x": 164, "y": 392, "label": "105", "tone": "red", "size": 18}, {"id": "p2", "type": "circle", "x": 180, "y": 200, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l2", "type": "line", "x": 134, "y": 174, "x2": 180, "y2": 200}, {"id": "k2", "type": "line", "x": 157, "y": 174, "x2": 194, "y2": 174, "tone": "blue"}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "−4.55%", "tone": "red", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−4.55%", "tone": "red", "size": 24}, {"id": "dd", "type": "line", "x": 180, "y": 176, "x2": 180, "y2": 194, "tone": "red"}], "note": "3일차 105는 고점 110 아래예요. 낙폭은 105 ÷ 110 − 1 = **−4.55%**, 처음 생긴 낙폭이라 MDD도 ==−4.55%==가 돼요.", "guess": {"ask": "4일차 120이면 MDD는 어떻게 될까요?", "choices": ["0%로 돌아가요", "−4.55% 그대로"], "answer": ["−4.55% 그대로"]}}, {"title": "4일차: 새 고점", "remove": ["dd"], "add": [{"id": "pv2", "type": "text", "x": 164, "y": 392, "label": "105", "size": 18}, {"id": "p2", "type": "circle", "x": 180, "y": 200, "r": 5, "fill": "solid"}, {"id": "k2", "type": "line", "x": 157, "y": 174, "x2": 203, "y2": 174, "tone": "blue"}, {"id": "dn3", "type": "text", "x": 220, "y": 362, "label": "4", "tone": "mute", "size": 18}, {"id": "pv3", "type": "text", "x": 210, "y": 392, "label": "120", "tone": "red", "size": 18}, {"id": "p3", "type": "circle", "x": 226, "y": 122, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l3", "type": "line", "x": 180, "y": 200, "x2": 226, "y2": 122}, {"id": "k3", "type": "line", "x": 203, "y": 122, "x2": 240, "y2": 122, "tone": "blue"}, {"id": "kr3", "type": "line", "x": 203, "y": 174, "x2": 203, "y2": 122, "tone": "blue"}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "120", "tone": "blue", "size": 24}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "0%", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−4.55%", "size": 24}], "note": "4일차 120이 고점을 넘어서 **고점이 120**으로 올라가고 오늘 낙폭은 0%예요. 그래도 MDD는 ==−4.55%==로 남아요. 지금까지 가장 깊었던 값이라 회복해도 지워지지 않거든요.", "guess": {"ask": "5일차 90의 낙폭은 무엇을 기준으로 잴까요?", "choices": ["처음 가격 100", "고점 120", "어제 가격"], "answer": ["고점 120"]}}, {"title": "5일차: 120에서 90", "add": [{"id": "pv3", "type": "text", "x": 210, "y": 392, "label": "120", "size": 18}, {"id": "p3", "type": "circle", "x": 226, "y": 122, "r": 5, "fill": "solid"}, {"id": "k3", "type": "line", "x": 203, "y": 122, "x2": 249, "y2": 122, "tone": "blue"}, {"id": "dn4", "type": "text", "x": 266, "y": 362, "label": "5", "tone": "mute", "size": 18}, {"id": "pv4", "type": "text", "x": 261, "y": 392, "label": "90", "tone": "red", "size": 18}, {"id": "p4", "type": "circle", "x": 272, "y": 278, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l4", "type": "line", "x": 226, "y": 122, "x2": 272, "y2": 278}, {"id": "k4", "type": "line", "x": 249, "y": 122, "x2": 286, "y2": 122, "tone": "blue"}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "−25%", "tone": "red", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−25%", "tone": "red", "size": 24}, {"id": "dd", "type": "line", "x": 272, "y": 124, "x2": 272, "y2": 272, "tone": "red"}], "note": "5일차 90은 새 고점 120을 기준으로 재요. 90 ÷ 120 − 1 = **−25%**, MDD도 ==−25%==로 깊어져요.", "guess": {"ask": "7일차에 84가 되면 MDD는?", "choices": ["−25% 그대로", "−30%", "−36%"], "answer": ["−30%"]}}, {"title": "6~7일차: 새 바닥", "add": [{"id": "pv4", "type": "text", "x": 261, "y": 392, "label": "90", "size": 18}, {"id": "p4", "type": "circle", "x": 272, "y": 278, "r": 5, "fill": "solid"}, {"id": "k4", "type": "line", "x": 249, "y": 122, "x2": 295, "y2": 122, "tone": "blue"}, {"id": "dn5", "type": "text", "x": 312, "y": 362, "label": "6", "tone": "mute", "size": 18}, {"id": "pv5", "type": "text", "x": 307, "y": 392, "label": "96", "tone": "red", "size": 18}, {"id": "p5", "type": "circle", "x": 318, "y": 246.8, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l5", "type": "line", "x": 272, "y": 278, "x2": 318, "y2": 246.8}, {"id": "k5", "type": "line", "x": 295, "y": 122, "x2": 341, "y2": 122, "tone": "blue"}, {"id": "dn6", "type": "text", "x": 358, "y": 362, "label": "7", "tone": "mute", "size": 18}, {"id": "pv6", "type": "text", "x": 353, "y": 392, "label": "84", "tone": "red", "size": 18}, {"id": "p6", "type": "circle", "x": 364, "y": 309.2, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l6", "type": "line", "x": 318, "y": 246.8, "x2": 364, "y2": 309.2}, {"id": "k6", "type": "line", "x": 341, "y": 122, "x2": 378, "y2": 122, "tone": "blue"}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "−30%", "tone": "red", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−30%", "tone": "red", "size": 24}, {"id": "dd", "type": "line", "x": 364, "y": 124, "x2": 364, "y2": 303.2, "tone": "red"}], "note": "6일차 96은 조금 올랐지만 고점 아래라 낙폭 −20%, MDD는 그대로예요. 7일차 84는 84 ÷ 120 − 1 = **−30%**로 새 바닥이고, MDD가 ==−30%==가 돼요.", "guess": {"ask": "9일차 126에서 낙폭이 0%가 되면 MDD는?", "choices": ["0%", "−30%"], "answer": ["−30%"]}}, {"title": "8~9일차: 회복", "remove": ["dd"], "add": [{"id": "pv5", "type": "text", "x": 307, "y": 392, "label": "96", "size": 18}, {"id": "p5", "type": "circle", "x": 318, "y": 246.8, "r": 5, "fill": "solid"}, {"id": "pv6", "type": "text", "x": 353, "y": 392, "label": "84", "size": 18}, {"id": "p6", "type": "circle", "x": 364, "y": 309.2, "r": 5, "fill": "solid"}, {"id": "k6", "type": "line", "x": 341, "y": 122, "x2": 387, "y2": 122, "tone": "blue"}, {"id": "dn7", "type": "text", "x": 404, "y": 362, "label": "8", "tone": "mute", "size": 18}, {"id": "pv7", "type": "text", "x": 394, "y": 392, "label": "108", "tone": "red", "size": 18}, {"id": "p7", "type": "circle", "x": 410, "y": 184.4, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l7", "type": "line", "x": 364, "y": 309.2, "x2": 410, "y2": 184.4}, {"id": "k7", "type": "line", "x": 387, "y": 122, "x2": 433, "y2": 122, "tone": "blue"}, {"id": "dn8", "type": "text", "x": 450, "y": 362, "label": "9", "tone": "mute", "size": 18}, {"id": "pv8", "type": "text", "x": 440, "y": 392, "label": "126", "tone": "red", "size": 18}, {"id": "p8", "type": "circle", "x": 456, "y": 90.8, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l8", "type": "line", "x": 410, "y": 184.4, "x2": 456, "y2": 90.8}, {"id": "k8", "type": "line", "x": 433, "y": 90.8, "x2": 470, "y2": 90.8, "tone": "blue"}, {"id": "kr8", "type": "line", "x": 433, "y": 122, "x2": 433, "y2": 90.8, "tone": "blue"}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "126", "tone": "blue", "size": 24}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "0%", "size": 24}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "−30%", "size": 24}], "note": "8일차 108은 아직 고점 아래(−10%)예요. 9일차 126이 120을 넘어 **고점을 갱신**하고 낙폭이 0%로 돌아왔어요. MDD는 ==−30%== 그대로예요.", "guess": {"ask": "84에서 고점 120까지 필요한 상승은?", "choices": ["+30%", "+36%", "+42.86%"], "answer": ["+42.86%"]}}, {"title": "정리: MDD −30%", "add": [{"id": "pv7", "type": "text", "x": 394, "y": 392, "label": "108", "size": 18}, {"id": "p7", "type": "circle", "x": 410, "y": 184.4, "r": 5, "fill": "solid"}, {"id": "pv8", "type": "text", "x": 440, "y": 392, "label": "126", "size": 18}, {"id": "p8", "type": "circle", "x": 456, "y": 90.8, "r": 5, "fill": "solid"}, {"id": "mddtop", "type": "line", "x": 226, "y": 122, "x2": 364, "y2": 122, "tone": "red"}, {"id": "mdd", "type": "arrow", "x": 364, "y": 124, "x2": 364, "y2": 302.2, "tone": "red"}, {"id": "mddl", "type": "text", "x": 268, "y": 201.6, "label": "MDD −30%", "tone": "red", "size": 19}, {"id": "h0", "type": "text", "x": 516, "y": 96, "label": "MDD (120 → 84)", "tone": "mute", "size": 18}, {"id": "v0", "type": "text", "x": 516, "y": 126, "label": "−30%", "tone": "red", "size": 24}, {"id": "h1", "type": "text", "x": 516, "y": 180, "label": "회복에 필요한 상승", "tone": "mute", "size": 18}, {"id": "v1", "type": "text", "x": 516, "y": 210, "label": "+42.86%", "tone": "red", "size": 24}, {"id": "h2", "type": "text", "x": 516, "y": 264, "label": "낙폭 기간", "tone": "mute", "size": 18}, {"id": "v2", "type": "text", "x": 516, "y": 294, "label": "4 → 9일차, 5일", "tone": "blue", "size": 20}], "note": "MDD는 4일차 고점 120에서 7일차 바닥 84까지 **−30%**예요. 84에서 120으로 돌아가려면 120 ÷ 84 − 1 = ==+42.86%==가 필요해요. 고점을 다시 넘기까지 5일 걸렸어요."}]}
```
:::

검은 점과 선이 가격, 파란 계단이 고점이에요. 빨간 세로선은 오늘 가격이 고점에서 얼마나 내려와 있는지(오늘 낙폭)예요. 오른쪽 세 줄이 들고 다니는 값이고, 마지막 그림의 빨간 화살표가 MDD예요.

같은 과정을 코드로 돌려 봐요.

```python
prices = [100, 110, 105, 120, 90, 96, 84, 108, 126]   # 예시 가격 (1일차~9일차)

peak = prices[0]
mdd = 0.0
for day, p in enumerate(prices, 1):
    peak = max(peak, p)            # 지금까지의 최고가
    dd = p / peak - 1              # 고점 대비 낙폭
    mdd = min(mdd, dd)             # 가장 깊었던 낙폭
    print(f"{day}일차 가격 {p:>3}  고점 {peak:>3}  낙폭 {dd:+.2%}  MDD {mdd:+.2%}")

need = 1 / (1 + mdd) - 1           # 바닥에서 고점까지 필요한 상승률
print(f"회복에 필요한 상승률: {need:+.2%}")
```

실행 결과

```text
1일차 가격 100  고점 100  낙폭 +0.00%  MDD +0.00%
2일차 가격 110  고점 110  낙폭 +0.00%  MDD +0.00%
3일차 가격 105  고점 110  낙폭 -4.55%  MDD -4.55%
4일차 가격 120  고점 120  낙폭 +0.00%  MDD -4.55%
5일차 가격  90  고점 120  낙폭 -25.00%  MDD -25.00%
6일차 가격  96  고점 120  낙폭 -20.00%  MDD -25.00%
7일차 가격  84  고점 120  낙폭 -30.00%  MDD -30.00%
8일차 가격 108  고점 120  낙폭 -10.00%  MDD -30.00%
9일차 가격 126  고점 126  낙폭 +0.00%  MDD -30.00%
회복에 필요한 상승률: +42.86%
```

최종 상태는 MDD −30%(4일차 120 → 7일차 84)예요. 낙폭 기간은 4일차에서 고점을 다시 넘은 9일차까지 5일이에요. 처음 100에서 끝 126으로 +26%를 벌었지만, 중간에 −30%를 지나왔어요.

## 왜 이렇게 돼요?

1. 낙폭의 기준이 "처음 가격"이 아니라 "지금까지의 고점"이에요. 투자자가 실제로 느끼는 손실은 가장 좋았던 순간과의 차이이고, 고점 근처에서 들어온 사람이 겪는 최악이기도 하거든요.
2. 고점은 한 번 훑으면서 max로만 갱신하면 돼요. 어떤 날의 바닥 후보는 그날 이전의 최고가 하나와만 비교하면 되니까, 모든 (고점, 바닥) 짝을 볼 필요가 없어요.
3. 회복 필요 상승률은 낙폭보다 커요. 줄어든 금액에서 다시 올라가야 하기 때문이에요. 남은 비율이 1 − 30% = 0.7이면 1 ÷ 0.7 ≈ 1.4286배가 필요해요. −10%는 +11.11%, −50%는 +100%, −90%는 +900%예요. 깊을수록 필요한 상승률이 급하게 커져요.

::: why
MDD가 끝의 수익률과 따로 필요한 까닭은, 출발과 도착이 같아도 중간 경로가 다르면 겪는 손실이 다르기 때문이에요. 그리고 MDD는 "지금까지 가장 깊었던 값"이라 가격이 회복해도 지워지지 않아요.
:::

## 이 설명이 깔고 있는 가정

::: assume
MDD는 "그 기간, 그 경로"에서 나온 숫자 하나예요. 같은 성질의 상품이라도 다른 경로를 만나면 다른 값이 나와요. 아래 시뮬레이션은 하루 로그 수익률이 평균 0.03%, 표준편차 1.2%인 정규분포를 따른다고 가정해요. 예시용 가정이고, 실제 시장을 추정한 값이 아니에요.
:::

**실제 데이터와 맞나요?**

- **모델이 말하는 것**: Magdon-Ismail 외(2004)는 가격이 브라운 운동(Brownian Motion, 연속 시간에서 무작위로 걷는 움직임)을 따른다는 모델에서 MDD의 기대값이 기간 길이, 추세, 변동성에 따라 정해진다는 걸 유도했어요. MDD는 상품의 성질만이 아니라 **얼마나 오래 봤는지**에도 달려 있다는 뜻이에요.
- **직접 돌려 본 시뮬레이션**: 위 가정으로 경로 2,000개를 만들어 MDD의 중앙값을 재 봤어요.

```python
import math, random, statistics

random.seed(42)

def mdd(path):
    peak, worst = path[0], 0.0
    for p in path:
        peak = max(peak, p)
        worst = min(worst, p / peak - 1)
    return worst

def one_path(days):
    p, path = 1.0, [1.0]
    for _ in range(days):
        p *= math.exp(random.gauss(0.0003, 0.012))   # 가정: 하루 로그 수익률 평균 0.03%, 표준편차 1.2%
        path.append(p)
    return path

for days in (250, 1000):
    daily, monthly = [], []
    for _ in range(2000):
        path = one_path(days)
        daily.append(mdd(path))
        monthly.append(mdd(path[::21]))   # 21거래일마다 한 번만 본 경우
    print(f"{days}일 경로 2000개  MDD 중앙값 일별 {statistics.median(daily):+.1%}  월별 {statistics.median(monthly):+.1%}")
```

실행 결과

```text
250일 경로 2000개  MDD 중앙값 일별 -16.1%  월별 -11.7%
1000일 경로 2000개  MDD 중앙값 일별 -28.3%  월별 -24.6%
```

같은 규칙의 경로라도 기간이 4배 길면 MDD 중앙값이 더 깊어요. 21거래일마다 한 번만 보면(월별) 일별보다 얕게 나와요. 그래서 MDD를 견줄 때는 **기간과 측정 간격이 같은지** 먼저 봐야 해요.

**다른 설명도 있어요.** 실제 시장은 정규분포보다 큰 하락이 자주 나오고(꼬리가 두꺼워요), 하락이 몰려서 와요. 위 시뮬레이션에는 이 성질이 없어서, 실제 MDD는 더 깊을 수 있어요.

## 이럴 땐 조심해요

- **기간이 짧으면**: 큰 하락을 아직 안 만났을 뿐인데 MDD가 작아 보여요. 짧은 기록의 작은 MDD는 안전하다는 증거가 아니에요.
- **측정 간격**: 일별 종가로 재면 장중 최저가가 빠져요. 월말 값으로 재면 한 달 안의 급락도 빠져요.
- **현금 흐름**: 중간에 돈을 넣거나 뺀 계좌 잔고로 재면 입출금이 낙폭처럼 보여요. 펀드의 기준가처럼 단위 가격으로 재야 해요.
- **아직 회복 안 됨**: 기간 끝까지 고점을 못 넘었다면 낙폭 기간은 "진행 중"이에요. 끝난 숫자처럼 쓰면 안 돼요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**변동성 (Volatility)**

오르내림 크기의 평균이에요. 수익률 순서를 섞어도 값이 같아요. "보통 얼마나 흔들리나"를 말해요.
:::
::: col
**최대 낙폭 (MDD)**

가장 나빴던 한 구간이에요. 같은 수익률들이라도 하락이 몰려 있으면 깊어지고 흩어져 있으면 얕아져요. "최악에 얼마나 아팠나"를 말해요.
:::
::::

구조는 누적 합(Prefix Sum)과 같아요. 누적 합은 "지금까지 더한 값" 하나를, 고점은 "지금까지의 최댓값" 하나를 들고 한 번만 훑어요. 들고 다니는 셈이 더하기에서 max로 바뀌었을 뿐이에요.

::: fold
**JavaScript를 안다면**

`Math.max` 함수와 `Math.min` 함수가 Python의 `max`, `min` 함수와 같은 일을 해요. 상태 두 개(`peak`, `mdd`)를 들고 한 번 훑는 모양도 같아요.

```javascript
const prices = [100, 110, 105, 120, 90, 96, 84, 108, 126];
let peak = prices[0];
let mdd = 0;
for (const p of prices) {
  peak = Math.max(peak, p);
  mdd = Math.min(mdd, p / peak - 1);
}
console.log((mdd * 100).toFixed(2) + "%", ((1 / (1 + mdd) - 1) * 100).toFixed(2) + "%");
```

실행 결과

```text
-30.00% 42.86%
```
:::

## 스스로 확인해 봐요

::: check
가격이 100 → 80 → 120 → 90으로 움직였어요. 각 시점의 고점, 낙폭, 마지막 MDD를 말해 보세요.

고점은 100, 100, 120, 120이에요. 낙폭은 0%, −20%, 0%, −25%예요. MDD는 −25%(120 → 90)예요. 처음의 −20%보다 뒤의 하락이 더 깊어요.
:::

::: check
MDD −40%를 메우려면 몇 % 올라야 할까요? 왜 +40%가 아닌지 내 말로 설명해 보세요.

1 ÷ 0.6 − 1 ≈ +66.67%예요. 남은 60%의 금액에서 올라가야 해서, 같은 40%로는 원래 크기에 못 미쳐요.
:::

::: check
안 보고 다시 만들어 보기: MDD 함수를 써 보세요. 모든 고점·바닥 짝을 보는 이중 반복문이 왜 필요 없을까요?

어떤 날의 최악을 재는 데 필요한 건 그날 이전의 최고가 하나뿐이에요. 그 최고가를 상태로 들고 다니면 한 번 훑기로 끝나요.
:::
