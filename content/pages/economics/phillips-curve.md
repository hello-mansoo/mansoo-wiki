---
{
  "title": "필립스 곡선: 모델과 증거",
  "titleEn": "Phillips Curve — Model and Evidence",
  "summary": "실업이 낮으면 물가가 빨리 오른다는 관계예요. 기대를 넣어 고쳐졌고, 기울기는 지금도 논쟁 중이에요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["phillips-curve","inflation","unemployment","expectations"],
  "links": [
    {"to":"economics/inflation-cpi","kind":"builds_on","reason":"필립스 곡선의 세로축은 물가(또는 임금) 상승률이에요. 근원물가를 쓰느냐 전체 물가를 쓰느냐에 따라 기울기 추정이 달라져서, 소비자물가 읽는 법이 먼저 필요해요."},
    {"to":"economics/stagflation","kind":"contrasts","reason":"1960년대 필립스 곡선은 실업과 물가가 반대로 움직인다고 했지만, 1970년대 스태그플레이션에서는 둘이 함께 올랐어요. 그 실패가 기대를 넣은 새 모델을 낳았어요."},
    {"to":"economics/transmission","kind":"related","reason":"금리 인상이 물가를 낮추는 파급 경로의 마지막 고리가 '지출과 고용이 식으면 물가 상승이 꺾인다'는 필립스 곡선이에요. 곡선이 평평하면 같은 물가 하락에 더 큰 경기 희생이 필요해요."},
    {"to":"economics/case-2022-hikes","kind":"applies","reason":"2021~2022년 물가 급등과 그 뒤의 하락은, 평평하다던 필립스 곡선이 노동시장이 아주 빡빡할 때 가팔라진다는 비선형 해석을 다시 불러냈어요."}
  ],
  "sources": [
    {"title":"The Relation between Unemployment and the Rate of Change of Money Wage Rates in the United Kingdom, 1861–1957 (A. W. Phillips), Economica 25(100), 1958","url":"https://doi.org/10.1111/j.1468-0335.1958.tb00003.x","publisher":"Wiley","kind":"paper","accessed":"2026-12-21"},
    {"title":"Phillips Curves, Expectations of Inflation and Optimal Unemployment over Time (Edmund Phelps), Economica 34(135), 1967","url":"https://doi.org/10.2307/2552025","publisher":"Wiley","kind":"paper","accessed":"2026-12-21"},
    {"title":"The Role of Monetary Policy (Milton Friedman), American Economic Review 58(1), 1968","publisher":"American Economic Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"World Economic Outlook April 2013, Ch. 3 The Dog That Didn't Bark: Has Inflation Been Muzzled or Was It Just Sleeping?","url":"https://www.elibrary.imf.org/display/book/9781616355555/ch003.xml","publisher":"International Monetary Fund","kind":"official","accessed":"2026-12-21"},
    {"title":"The Slope of the Phillips Curve: Evidence from U.S. States (Hazell, Herreño, Nakamura, Steinsson), Quarterly Journal of Economics 137(3), 2022","url":"https://doi.org/10.1093/qje/qjac010","publisher":"Oxford University Press","kind":"paper","accessed":"2026-12-21"},
    {"title":"Optimal Inflation and the Identification of the Phillips Curve (Michael McLeay, Silvana Tenreyro), NBER Macroeconomics Annual 34, 2020","publisher":"University of Chicago Press / NBER","kind":"paper","accessed":"2026-12-21"},
    {"title":"It's Baaack: The Surge in Inflation in the 2020s and the Return of the Non-Linear Phillips Curve (Benigno, Eggertsson), NBER Working Paper 31197, 2023","url":"https://www.nber.org/papers/w31197","publisher":"National Bureau of Economic Research","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

중앙은행이 금리를 올려 경기를 식히면 왜 물가가 내려갈까요? 그 밑에는 "일자리가 넉넉하면(실업이 낮으면) 임금과 물가가 빨리 오르고, 일자리가 모자라면 천천히 오른다"는 관계가 깔려 있어요. 이 관계를 그래프로 그린 게 필립스 곡선이에요.

"연착륙이 가능할까?", "물가를 잡으려면 실업이 얼마나 늘어야 할까?" 같은 논쟁은 모두 이 곡선의 모양과 기울기를 두고 벌어져요. 경제학에서 가장 여러 번 고쳐 쓴 모델이라서, 모델과 증거가 서로를 어떻게 바꾸는지 보기에도 좋아요.

## 이름부터 알고 가요

- **필립스 곡선(Phillips Curve)**: 가로축에 실업률, 세로축에 임금 또는 물가 상승률을 놓고 그린 관계예요. 필립스(A. W. Phillips, 1958)는 영국의 1861~1957년 자료에서 실업률이 낮을수록 명목 임금 상승률이 높다는 관계를 보고했어요.
- **기울기(Slope)**: 실업률이 1%포인트 바뀔 때 물가 상승률이 몇 %포인트 바뀌는지예요.
- **기대 인플레이션(Expected Inflation)**: 사람들이 예상하는 앞으로의 물가 상승률이에요. 임금 협상과 가격 결정에 들어가요.
- **자연 실업률(Natural Rate of Unemployment)**: 물가 상승률을 높이지도 낮추지도 않는 실업률이에요. 물가를 가속하지 않는 실업률(Non-Accelerating Inflation Rate of Unemployment, NAIRU)이라고도 불러요. 직접 보이지 않아서 추정해요.
- **기대가 반영된 필립스 곡선(Expectations-augmented Phillips Curve)**: 물가 상승률 = 기대 인플레이션 − 기울기 × (실업률 − 자연 실업률)이에요.
- **적응적 기대(Adaptive Expectations)**: 작년에 본 물가 상승률을 올해의 기대로 삼는다는 단순한 가정이에요.

비유하면 기대가 반영된 곡선은 **엘리베이터 안의 계단**이에요. 실업을 줄이면 계단 위쪽(높은 물가)으로 올라가고, 기대가 오르면 엘리베이터 자체가 올라가서 같은 계단 칸도 더 높은 층이 돼요.

## 한 칸씩 따라가 봐요

기대가 반영된 곡선으로 세 가지 실험을 해요. 자연 실업률은 4%, 기대는 적응적이라고 놓아요. 처음엔 실업 4%, 기대 2%, 물가 2%라서 아무것도 움직이지 않아요.

- **실험 1**: 기울기 0.5에서 실업률을 3%로 계속 묶어요.
- **실험 2**: 물가 4%에서 출발해, 실업을 6%로 2년 두어 물가를 낮춰요.
- **실험 3**: 실험 2와 같은 긴축을 기울기 0.1(평평한 곡선)에서 해요.

::: sketch
```json
{"caption": "기대가 반영된 필립스 곡선: 실업을 억지로 낮추면 곡선이 올라가고, 평평한 곡선에선 물가가 더디게 내려와요", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "처음", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 384, "x2": 614, "y2": 384}, {"id": "ay", "type": "arrow", "x": 70, "y": 384, "x2": 70, "y2": 82}, {"id": "axl", "type": "text", "x": 536, "y": 410, "label": "실업률(%)", "size": 18}, {"id": "ayl", "type": "text", "x": 80, "y": 80, "label": "물가 상승률(%)", "size": 18}, {"id": "xt3", "type": "text", "x": 122.9, "y": 410, "label": "3", "tone": "gray", "size": 18}, {"id": "xt4", "type": "text", "x": 240.7, "y": 410, "label": "4", "tone": "gray", "size": 18}, {"id": "xt5", "type": "text", "x": 358.4, "y": 410, "label": "5", "tone": "gray", "size": 18}, {"id": "xt6", "type": "text", "x": 476.2, "y": 410, "label": "6", "tone": "gray", "size": 18}, {"id": "yt1", "type": "text", "x": 38, "y": 329.6, "label": "1", "tone": "gray", "size": 18}, {"id": "yt2", "type": "text", "x": 38, "y": 275.2, "label": "2", "tone": "gray", "size": 18}, {"id": "yt3", "type": "text", "x": 38, "y": 220.8, "label": "3", "tone": "gray", "size": 18}, {"id": "yt4", "type": "text", "x": 38, "y": 166.4, "label": "4", "tone": "gray", "size": 18}, {"id": "yt5", "type": "text", "x": 38, "y": 112, "label": "5", "tone": "gray", "size": 18}, {"id": "nat", "type": "line", "x": 246.7, "y": 384, "x2": 246.7, "y2": 104, "tone": "gray"}, {"id": "natl", "type": "text", "x": 254.7, "y": 110, "label": "자연 실업률 4%", "tone": "gray", "size": 18}, {"id": "c20", "type": "line", "x": 70, "y": 234.4, "x2": 600, "y2": 356.8, "tone": "blue"}, {"id": "d0", "type": "circle", "x": 246.7, "y": 275.2, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "기대 2.0%", "size": 20}, {"id": "p1", "type": "text", "x": 170, "y": 36, "label": "실업 4%", "size": 20}, {"id": "p2", "type": "text", "x": 310, "y": 36, "label": "물가 2.0%", "size": 20}, {"id": "p3", "type": "text", "x": 460, "y": 36, "label": "기울기 0.5", "size": 20}], "note": "자연 실업률 4%, 기대 2%예요. 그해의 곡선(파랑)은 ==실업 4%에서 물가 2%==를 지나요. 실업 갭이 0이라 물가가 기대와 같고, 아무것도 움직이지 않아요.", "guess": {"ask": "실업을 3%로 낮추면 첫해 물가는?", "choices": ["2.0%", "2.5%", "3.0%"], "answer": ["2.5%"]}}, {"title": "실험 1 · 1년차", "add": [{"id": "d0", "type": "circle", "x": 246.7, "y": 275.2, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 128.9, "y": 248, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p1", "type": "text", "x": 170, "y": 36, "label": "실업 3%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 310, "y": 36, "label": "물가 2.5%", "tone": "red", "size": 20}], "note": "정부와 중앙은행이 실업을 **3%로** 낮춰요. 같은 곡선을 따라 왼쪽 위로 움직여서 물가가 2 − 0.5 × (3 − 4) = ==2.5%==가 돼요. \"물가 조금 더, 실업 조금 덜\"이에요.", "guess": {"ask": "다음 해 기대가 2.5%가 되면, 같은 실업 3%에서 물가는?", "choices": ["2.5%", "3.0%", "3.5%"], "answer": ["3.0%"]}}, {"title": "실험 1 · 2년차", "add": [{"id": "c20", "type": "line", "x": 70, "y": 234.4, "x2": 600, "y2": 356.8, "tone": "gray"}, {"id": "c25", "type": "line", "x": 70, "y": 207.2, "x2": 600, "y2": 329.6, "tone": "blue"}, {"id": "d1", "type": "circle", "x": 128.9, "y": 248, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 128.9, "y": 220.8, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "기대 2.5%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 170, "y": 36, "label": "실업 3%", "size": 20}, {"id": "p2", "type": "text", "x": 310, "y": 36, "label": "물가 3.0%", "tone": "red", "size": 20}], "note": "사람들이 작년 물가 2.5%를 **기대**로 삼아요. 곡선 전체가 0.5만큼 위로 옮겨 가서, 같은 실업 3%에서 물가는 ==3.0%==예요."}, {"title": "실험 1 · 3~4년차", "add": [{"id": "c25", "type": "line", "x": 70, "y": 207.2, "x2": 600, "y2": 329.6, "tone": "gray"}, {"id": "c30", "type": "line", "x": 70, "y": 180, "x2": 600, "y2": 302.4, "tone": "gray"}, {"id": "c35", "type": "line", "x": 70, "y": 152.8, "x2": 600, "y2": 275.2, "tone": "blue"}, {"id": "d2", "type": "circle", "x": 128.9, "y": 220.8, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 128.9, "y": 193.6, "r": 6, "tone": "red", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 128.9, "y": 166.4, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "기대 3.5%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 310, "y": 36, "label": "물가 4.0%", "tone": "red", "size": 20}], "note": "기대가 3.0%, 3.5%로 따라 올라가면서 곡선이 해마다 올라가고 물가는 ==3.5%, 4.0%==가 돼요. 실업은 3%에 그대로인데 물가만 **계속 빨라져요**. 길게 보면 곡선은 자연 실업률 4%에 선 세로선이에요."}, {"title": "실험 2 · 출발", "remove": ["c20", "c25", "c30", "c35", "d0", "d1", "d2", "d3", "d4"], "add": [{"id": "c40", "type": "line", "x": 70, "y": 125.6, "x2": 600, "y2": 248, "tone": "blue"}, {"id": "f0", "type": "circle", "x": 246.7, "y": 166.4, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "기대 4.0%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 170, "y": 36, "label": "실업 4%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 310, "y": 36, "label": "물가 4.0%", "size": 20}], "note": "이번엔 반대예요. 기대 4%, 물가 4%에서 출발해서 물가를 2%로 내리고 싶어요. 지금 곡선은 ==실업 4%, 물가 4%==를 지나요.", "guess": {"ask": "실업을 6%로 2년 두면 2년 뒤 물가는?", "choices": ["3.6%", "3.0%", "2.0%"], "answer": ["2.0%"]}}, {"title": "실험 2 · 기울기 0.5로 2년", "add": [{"id": "c40", "type": "line", "x": 70, "y": 125.6, "x2": 600, "y2": 248, "tone": "gray"}, {"id": "c30b", "type": "line", "x": 70, "y": 180, "x2": 600, "y2": 302.4, "tone": "blue"}, {"id": "f0", "type": "circle", "x": 246.7, "y": 166.4, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f1", "type": "circle", "x": 482.2, "y": 220.8, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f2", "type": "circle", "x": 482.2, "y": 275.2, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "기대 3.0%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 170, "y": 36, "label": "실업 6%", "tone": "red", "size": 20}, {"id": "p2", "type": "text", "x": 310, "y": 36, "label": "물가 2.0%", "tone": "red", "size": 20}], "note": "실업을 **6%로** 2년 둬요. 첫해 물가는 4 − 0.5 × 2 = 3.0%, 기대가 3%로 내려가 곡선이 내려온 둘째 해엔 ==2.0%==예요. 실업 2%포인트 초과 × 2년이 물가 2%포인트의 값이었어요.", "guess": {"ask": "기울기가 0.1이면, 같은 긴축 2년 뒤 물가는?", "choices": ["2.0%", "3.0%", "3.6%"], "answer": ["3.6%"]}}, {"title": "실험 3 · 기울기 0.1로 2년", "remove": ["f1"], "add": [{"id": "c30b", "type": "line", "x": 70, "y": 180, "x2": 600, "y2": 302.4, "tone": "gray"}, {"id": "k40", "type": "line", "x": 70, "y": 158.2, "x2": 600, "y2": 182.7, "tone": "blue"}, {"id": "k38", "type": "line", "x": 70, "y": 169.1, "x2": 600, "y2": 193.6, "tone": "blue"}, {"id": "f2", "type": "circle", "x": 482.2, "y": 275.2, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "g1", "type": "circle", "x": 482.2, "y": 177.3, "r": 6, "tone": "red", "fill": "solid"}, {"id": "g2", "type": "circle", "x": 482.2, "y": 188.2, "r": 6, "tone": "red", "fill": "solid"}, {"id": "p0", "type": "text", "x": 24, "y": 36, "label": "기대 3.8%", "tone": "red", "size": 20}, {"id": "p1", "type": "text", "x": 170, "y": 36, "label": "실업 6%", "size": 20}, {"id": "p2", "type": "text", "x": 310, "y": 36, "label": "물가 3.6%", "tone": "red", "size": 20}, {"id": "p3", "type": "text", "x": 460, "y": 36, "label": "기울기 0.1", "tone": "red", "size": 20}], "note": "같은 긴축을 **평평한 곡선(기울기 0.1)**에서 하면 물가는 3.8%, 3.6%로 ==조금밖에 안 내려와요==. 회색 점(기울기 0.5의 2.0%)과 견줘 보세요. 기대가 목표로 곧장 옮겨 가지 않는 한, 평평할수록 실업의 희생이 길어져요."}]}
```
:::

파란 선이 그해의 단기 필립스 곡선이고, 회색 선은 지난 곡선이에요. 세로 회색 선이 자연 실업률 4%, 빨간 점이 그해의 실업률과 물가예요.

같은 계산을 코드로 돌려 봐요.

```python
U_STAR = 4.0                                  # 자연 실업률(가정)

def year_path(slope, u_path, pi_expected):
    rows = []
    for year, u in enumerate(u_path, 1):
        pi = pi_expected - slope * (u - U_STAR)   # 기대 + 실업 갭의 효과
        rows.append((year, u, pi_expected, round(pi, 2)))
        pi_expected = pi                          # 작년 물가를 올해 기대로
    return rows

print("기울기 0.5, 실업률을 3%로 계속 묶어요")
for r in year_path(0.5, [3, 3, 3, 3], 2.0):
    print("  {}년차 실업 {}% 기대 {}% → 물가 {}%".format(*r))
print("기울기 0.5, 물가 4%에서 실업 6%로 2년 긴축")
for r in year_path(0.5, [6, 6], 4.0):
    print("  {}년차 실업 {}% 기대 {}% → 물가 {}%".format(*r))
print("기울기 0.1, 같은 긴축")
for r in year_path(0.1, [6, 6], 4.0):
    print("  {}년차 실업 {}% 기대 {}% → 물가 {}%".format(*r))
```

실행 결과

```text
기울기 0.5, 실업률을 3%로 계속 묶어요
  1년차 실업 3% 기대 2.0% → 물가 2.5%
  2년차 실업 3% 기대 2.5% → 물가 3.0%
  3년차 실업 3% 기대 3.0% → 물가 3.5%
  4년차 실업 3% 기대 3.5% → 물가 4.0%
기울기 0.5, 물가 4%에서 실업 6%로 2년 긴축
  1년차 실업 6% 기대 4.0% → 물가 3.0%
  2년차 실업 6% 기대 3.0% → 물가 2.0%
기울기 0.1, 같은 긴축
  1년차 실업 6% 기대 4.0% → 물가 3.8%
  2년차 실업 6% 기대 3.8% → 물가 3.6%
```

- **실험 1**: 첫해 물가는 2.5%로 올라요(1960년대식 "물가 조금 더, 실업 조금 덜"). 그런데 다음 해 사람들이 2.5%를 기대하고 임금과 값을 올리니, 실업 3%를 지키려면 물가가 3.0, 3.5, 4.0%로 **계속 빨라져요.** 자연 실업률 아래로 실업을 영구히 묶을 수 없다는 프리드먼(1968)·펠프스(1967)의 결론이에요.
- **실험 2**: 물가 2%포인트를 낮추는 데 "실업 2%포인트 초과 × 2년"이 들었어요.
- **실험 3**: 곡선이 평평하면 2년 뒤에도 3.6%예요. 2%까지 내리려면 훨씬 긴 실업의 희생이 필요해요. 다만 사람들의 기대가 중앙은행 목표(2%)로 곧바로 옮겨 가면, 이 계산과 달리 큰 희생 없이 내려올 수도 있어요.

## 왜 이렇게 돼요?

1. 일자리가 넉넉하면 기업은 사람을 구하려고 임금을 더 주고, 오른 인건비를 가격에 얹어요. 그래서 실업이 낮을수록 물가가 빨리 올라요.
2. 그런데 노동자와 기업은 물가가 오를 걸 알면 협상 때 미리 반영해요. 같은 실업률에서도 기대가 높으면 물가가 더 빨리 오르고, 곡선 전체가 기대만큼 위아래로 옮겨 가요.
3. 결국 물가를 움직이는 손잡이는 "실업 갭(실업률 − 자연 실업률)"과 "기대" 두 개예요. 기울기가 작을수록 실업 갭의 힘은 약하고 기대의 힘이 상대적으로 커요.

## 이 설명이 깔고 있는 가정

::: assume
위 계산은 자연 실업률 4%, 기울기 0.5와 0.1, 적응적 기대를 놓은 설명용 모델이에요. 자연 실업률과 기울기는 보이지 않아서 추정하고, 추정치는 시기와 방법에 따라 크게 달라요. 데이터를 보면 1960년대 미국은 실업과 물가가 반대로 움직이는 안정된 곡선처럼 보였지만, 1970년대에는 둘이 함께 올랐어요(스태그플레이션 페이지의 그림 2). 고정된 곡선을 정책 메뉴로 쓰려던 시도가 기대를 바꿔 곡선 자체를 옮긴 거라는 해석이 기대 모델의 근거예요. 다른 설명으로는 같은 시기의 유가 같은 공급 충격이 있어요. 실업과 상관없이 물가를 올리니까요.
:::

이 모델의 기울기를 두고는 지금도 증거가 갈려요.

- **평평해졌다**: IMF 세계경제전망(2013년 4월) 3장은 선진국 물가가 경기 여유(실업 갭)의 변화에 덜 반응하게 됐고, 장기 기대 인플레이션이 더 단단히 고정됐다고 분석했어요. 금융위기 뒤 실업이 크게 늘었는데도 물가가 예상만큼 떨어지지 않은 현상("짖지 않은 개")을 이렇게 설명해요.
- **원래부터 평평했다**: Hazell, Herreño, Nakamura, Steinsson(2022)은 미국 주별 자료로 기울기가 작고 1980년대 초에도 작았다고 보고했어요. 1980년대 초 근원물가 하락은 주로 장기 통화정책에 대한 기대가 바뀐 덕분이고, 1990~2020년 물가 안정도 기대가 단단히 고정된 덕분이라는 해석이에요.
- **다시 가팔라졌다**: Benigno와 Eggertsson(2023)은 노동시장의 빡빡함을 "빈 일자리 수 ÷ 실업자 수"로 재면, 아주 빡빡할 때 곡선이 가팔라지는 비선형 관계가 2020년대 물가 급등을 잘 설명한다고 주장했어요. 같은 시기를 공급망 충격과 에너지 값으로 설명하는 연구도 많아서, 아직 합의된 결론은 없어요.

## 이럴 땐 조심해요

- **찍힌 점들은 곡선이 아니에요**: 실제 실업·물가 점들은 수요 충격(곡선 위의 이동)과 공급 충격·기대 변화(곡선의 이동)가 섞인 결과예요. 점들에 선을 그으면 기울기가 실제보다 평평하게 나오기 쉽고, 중앙은행이 물가를 잘 잡을수록 이 편향이 커진다는 지적도 있어요(McLeay·Tenreyro).
- **공급 충격**: 유가가 뛰면 실업과 상관없이 물가가 올라요. 필립스 곡선은 이 부분을 따로 설명하지 못해요.
- **자연 실업률이 움직여요**: 인구 구조, 산업 변화, 구직 방식이 바뀌면 자연 실업률도 바뀌어요. 틀린 추정을 기준으로 삼으면 정책이 계속 한쪽으로 틀려요.
- **나라마다 달라요**: 한국처럼 자영업 비중이 크고 비경제활동인구로 빠지는 사람이 많은 노동시장에서는, 공식 실업률이 노동시장의 빡빡함을 덜 정확하게 보여 줄 수 있어요.

## 스스로 확인해 봐요

::: check
실험 1에서 실업률을 3%로 계속 묶으면 물가가 왜 해마다 더 빨리 오를까요? 내 말로 설명해 보세요.

자연 실업률보다 낮은 실업은 물가를 기대보다 0.5%포인트 높이고, 다음 해 사람들은 그 높아진 물가를 기대로 삼아요. 기대가 계속 올라가니 같은 실업률을 지키려면 물가가 계속 빨라져야 해요.
:::

::: check
기울기가 0.5에서 0.1로 평평해지면 금리 인상으로 물가를 낮추기가 쉬워질까요, 어려워질까요? 기대를 함께 넣어 답해 보세요.

실업 갭의 힘만 보면 같은 물가 하락에 더 큰 실업 희생이 필요해서 어려워져요. 하지만 중앙은행을 믿어서 기대가 목표 근처에 고정돼 있으면 처음부터 물가가 덜 오르고 덜 흔들려서, 큰 희생 없이 안정될 수도 있어요.
:::

::: check
1970년대에 실업과 물가가 함께 오른 건 필립스 곡선이 틀렸다는 뜻일까요?

처음의 고정된 곡선이 틀렸다는 뜻이에요. 기대 인플레이션이 오르면 곡선 전체가 위로 옮겨 간다는 기대 반영 모델로 고치면, 실업과 물가가 함께 오르는 것도 설명돼요. 유가 같은 공급 충격도 같은 방향으로 작용했어요.
:::

::: check
안 보고 다시 계산해 보세요. 자연 실업률 4%, 기울기 0.5, 기대 3%에서 실업률이 5%면 그해 물가는 얼마이고, 곡선 위로 움직인 걸까요, 곡선이 옮겨 간 걸까요?

3 − 0.5 × (5 − 4) = 2.5%예요. 기대는 그대로고 실업만 바뀌었으니 같은 곡선 위에서 오른쪽 아래로 움직인 거예요.
:::
