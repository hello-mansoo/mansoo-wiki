---
{
  "title": "분산과 표준편차",
  "titleEn": "Variance · Standard Deviation",
  "summary": "값들이 평균에서 얼마나 퍼져 있는지를, 평균과의 거리 제곱의 평균(과 그 제곱근)으로 재요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["statistics","variance","standard-deviation"],
  "links": [
    {"to":"data-db/mean-median-outlier","kind":"builds_on","reason":"분산은 평균을 기준점으로 삼아 거리를 재서, 평균이 먼저 정해져야 하고 평균처럼 이상치에 함께 흔들려요."},
    {"to":"data-db/correlation-causation","kind":"then","reason":"피어슨 상관계수는 두 변수의 편차를 곱해 더한 값(공분산)을 두 표준편차로 나눈 거라, 분산을 알면 상관 계산이 바로 읽혀요."},
    {"to":"stocks/volatility","kind":"applies","reason":"주가 변동성은 수익률의 표준편차라서, 평균 수익률 주변으로 얼마나 출렁이는지를 분산과 같은 공식으로 재요."},
    {"to":"data-db/group-by-aggregation","kind":"related","reason":"SQL에서도 STDDEV_POP·STDDEV_SAMP 같은 집계 함수로 그룹마다 표준편차를 구하는데, 이름이 같아도 DB마다 나누는 수가 달라요."}
  ],
  "sources": [
    {"title":"OpenIntro Statistics, 4th ed., §2.1 Examining numerical data (variance and standard deviation)","url":"https://www.openintro.org/book/os/","publisher":"OpenIntro","kind":"book","accessed":"2026-12-21"},
    {"title":"statistics — pvariance, variance, pstdev, stdev","url":"https://docs.python.org/3/library/statistics.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Aggregate Function Descriptions (STD, STDDEV_POP, STDDEV_SAMP)","url":"https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Aggregate Functions for Statistics (stddev)","url":"https://www.postgresql.org/docs/current/functions-aggregate.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

두 반의 평균 점수가 똑같이 60점이에요. 그럼 두 반은 비슷한 반일까요? A반은 58~62점에 몰려 있고, B반은 20점부터 100점까지 흩어져 있어요. 평균만 보면 같아 보이지만, 수업 방식은 완전히 달라야 하죠.

투자에서도 평균 수익률이 같은 두 상품의 출렁임은 다를 수 있어요. 그래서 "가운데"만으로는 부족하고, **얼마나 퍼져 있는지**를 숫자로 말해야 해요.

## 이름부터 알고 가요

- **편차(Deviation)**: 값 − 평균이에요. 평균보다 크면 양수, 작으면 음수예요.
- **분산(Variance)**: 편차 제곱의 평균이에요. 단위가 원래 단위의 제곱(점수²)이에요.
- **표준편차(Standard Deviation)**: 분산의 제곱근이에요. 원래 단위(점수)로 돌아와서 읽기 쉬워요.
- **모분산(Population Variance)**: 관심 대상 전체(모집단)를 다 가졌을 때, 편차 제곱의 합을 개수(**n**)로 나눠요. Python `statistics.pvariance`, SQL `VAR_POP`이에요.
- **표본분산(Sample Variance)**: 일부(표본)로 모집단의 분산을 짐작할 때, 개수에서 1을 뺀 수(**n − 1**)로 나눠요. Python `statistics.variance`, SQL `VAR_SAMP`이에요. n − 1로 나누는 걸 베셀 보정(Bessel's Correction)이라고 불러요.

과녁 맞히기를 떠올려 보세요. 평균은 화살들이 모인 한가운데이고, 표준편차는 화살들이 그 가운데에서 보통 얼마나 떨어져 꽂혔는지예요.

## 한 칸씩 따라가 봐요

처음엔 B반 점수 [20, 40, 60, 80, 100]이 있어요. 평균은 60이에요. 그림에서 편차 → 제곱 → 나누기 → 제곱근 순서로 분산과 표준편차를 만들고, 마지막에 A반 점수 [58, 59, 60, 61, 62]와 견줘요.

::: sketch
```json
{"caption": "편차 → 제곱 → 나누기 → 제곱근으로 B반(20~100)의 분산과 표준편차를 만들고 A반(58~62)과 견주기", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "B반 점수", "add": [{"id": "Lv", "type": "text", "x": 20, "y": 44, "label": "값", "tone": "mute", "size": 18}, {"id": "v0", "type": "box", "x": 140, "y": 24, "w": 90, "h": 40, "label": "20", "size": 18}, {"id": "v1", "type": "box", "x": 240, "y": 24, "w": 90, "h": 40, "label": "40", "size": 18}, {"id": "v2", "type": "box", "x": 340, "y": 24, "w": 90, "h": 40, "label": "60", "size": 18}, {"id": "v3", "type": "box", "x": 440, "y": 24, "w": 90, "h": 40, "label": "80", "size": 18}, {"id": "v4", "type": "box", "x": 540, "y": 24, "w": 90, "h": 40, "label": "100", "size": 18}, {"id": "ax", "type": "line", "x": 140, "y": 236, "x2": 720, "y2": 236}, {"id": "tk0", "type": "line", "x": 140, "y": 230, "x2": 140, "y2": 242}, {"id": "tl0", "type": "text", "x": 134, "y": 260, "label": "0", "tone": "mute", "size": 18}, {"id": "tk20", "type": "line", "x": 256, "y": 230, "x2": 256, "y2": 242}, {"id": "tl20", "type": "text", "x": 246, "y": 260, "label": "20", "tone": "mute", "size": 18}, {"id": "tk40", "type": "line", "x": 372, "y": 230, "x2": 372, "y2": 242}, {"id": "tl40", "type": "text", "x": 362, "y": 260, "label": "40", "tone": "mute", "size": 18}, {"id": "tk60", "type": "line", "x": 488, "y": 230, "x2": 488, "y2": 242}, {"id": "tk80", "type": "line", "x": 604, "y": 230, "x2": 604, "y2": 242}, {"id": "tl80", "type": "text", "x": 594, "y": 260, "label": "80", "tone": "mute", "size": 18}, {"id": "tk100", "type": "line", "x": 720, "y": 230, "x2": 720, "y2": 242}, {"id": "tl100", "type": "text", "x": 704, "y": 260, "label": "100", "tone": "mute", "size": 18}, {"id": "p0", "type": "circle", "x": 256, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p1", "type": "circle", "x": 372, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 488, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 604, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p4", "type": "circle", "x": 720, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "mL", "type": "line", "x": 488, "y": 180, "x2": 488, "y2": 356, "tone": "red"}, {"id": "mT", "type": "text", "x": 496, "y": 190, "label": "평균 60", "tone": "red", "size": 18}], "note": "B반 점수는 20, 40, 60, 80, 100이에요. 평균(빨간 선)은 **60**이에요. 값들이 이 선에서 얼마나 떨어져 있는지 재 볼게요.", "guess": {"ask": "편차(값 − 평균)를 모두 더하면?", "choices": ["0", "60", "300"], "answer": ["0"]}}, {"title": "편차", "add": [{"id": "Ld", "type": "text", "x": 20, "y": 94, "label": "편차", "tone": "mute", "size": 18}, {"id": "d0", "type": "box", "x": 140, "y": 74, "w": 90, "h": 40, "label": "−40", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d1", "type": "box", "x": 240, "y": 74, "w": 90, "h": 40, "label": "−20", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d2", "type": "box", "x": 340, "y": 74, "w": 90, "h": 40, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d3", "type": "box", "x": 440, "y": 74, "w": 90, "h": 40, "label": "+20", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d4", "type": "box", "x": 540, "y": 74, "w": 90, "h": 40, "label": "+40", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "dsum", "type": "box", "x": 650, "y": 74, "w": 104, "h": 40, "label": "합 0", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a0", "type": "arrow", "x": 488, "y": 342, "x2": 256, "y2": 342, "label": "−40", "tone": "blue", "size": 18}, {"id": "a1", "type": "arrow", "x": 488, "y": 292, "x2": 372, "y2": 292, "label": "−20", "tone": "blue", "size": 18}, {"id": "a3", "type": "arrow", "x": 488, "y": 292, "x2": 604, "y2": 292, "label": "+20", "tone": "blue", "size": 18}, {"id": "a4", "type": "arrow", "x": 488, "y": 342, "x2": 720, "y2": 342, "label": "+40", "tone": "blue", "size": 18}], "note": "편차는 값 − 평균이에요: −40, −20, 0, +20, +40. 더하면 **0**이에요. 양수와 음수가 서로 지워져서, 그냥 더해서는 퍼짐을 잴 수 없어요.", "guess": {"ask": "편차를 제곱해서 더하면?", "choices": ["120", "2000", "4000"], "answer": ["4000"]}}, {"title": "제곱", "add": [{"id": "Ls", "type": "text", "x": 20, "y": 144, "label": "제곱", "tone": "mute", "size": 18}, {"id": "d0", "type": "box", "x": 140, "y": 74, "w": 90, "h": 40, "label": "−40", "size": 18}, {"id": "d1", "type": "box", "x": 240, "y": 74, "w": 90, "h": 40, "label": "−20", "size": 18}, {"id": "d2", "type": "box", "x": 340, "y": 74, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "d3", "type": "box", "x": 440, "y": 74, "w": 90, "h": 40, "label": "+20", "size": 18}, {"id": "d4", "type": "box", "x": 540, "y": 74, "w": 90, "h": 40, "label": "+40", "size": 18}, {"id": "dsum", "type": "box", "x": 650, "y": 74, "w": 104, "h": 40, "label": "합 0", "size": 18}, {"id": "s0", "type": "box", "x": 140, "y": 124, "w": 90, "h": 40, "label": "1600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s1", "type": "box", "x": 240, "y": 124, "w": 90, "h": 40, "label": "400", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s2", "type": "box", "x": 340, "y": 124, "w": 90, "h": 40, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s3", "type": "box", "x": 440, "y": 124, "w": 90, "h": 40, "label": "400", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s4", "type": "box", "x": 540, "y": 124, "w": 90, "h": 40, "label": "1600", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "ssum", "type": "box", "x": 650, "y": 124, "w": 104, "h": 40, "label": "합 4000", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a0", "type": "arrow", "x": 488, "y": 342, "x2": 256, "y2": 342, "label": "−40", "size": 18}, {"id": "a1", "type": "arrow", "x": 488, "y": 292, "x2": 372, "y2": 292, "label": "−20", "size": 18}, {"id": "a3", "type": "arrow", "x": 488, "y": 292, "x2": 604, "y2": 292, "label": "+20", "size": 18}, {"id": "a4", "type": "arrow", "x": 488, "y": 342, "x2": 720, "y2": 342, "label": "+40", "size": 18}], "note": "제곱하면 모두 양수가 되고, 멀리 떨어진 값일수록 훨씬 커져요(40 → 1600, 20 → 400). 제곱의 합은 **4000**이에요.", "guess": {"ask": "n = 5로 나눈 모분산은?", "choices": ["800", "1000", "4000"], "answer": ["800"]}}, {"title": "나누기", "remove": ["a0", "a1", "a3", "a4"], "add": [{"id": "s0", "type": "box", "x": 140, "y": 124, "w": 90, "h": 40, "label": "1600", "size": 18}, {"id": "s1", "type": "box", "x": 240, "y": 124, "w": 90, "h": 40, "label": "400", "size": 18}, {"id": "s2", "type": "box", "x": 340, "y": 124, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "s3", "type": "box", "x": 440, "y": 124, "w": 90, "h": 40, "label": "400", "size": 18}, {"id": "s4", "type": "box", "x": 540, "y": 124, "w": 90, "h": 40, "label": "1600", "size": 18}, {"id": "ssum", "type": "box", "x": 650, "y": 124, "w": 104, "h": 40, "label": "합 4000", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "calc", "type": "text", "x": 20, "y": 396, "label": "4000 ÷ 5 = 800 (모분산) · 4000 ÷ 4 = 1000 (표본분산)", "tone": "blue", "size": 18}], "note": "제곱의 합을 n = 5로 나누면 모분산 **800**, n − 1 = 4로 나누면 표본분산 **1000**이에요. 단위는 '점수²'라서 아직 감이 안 와요.", "guess": {"ask": "모표준편차 √800은 약?", "choices": ["28.28", "40", "400"], "answer": ["28.28"]}}, {"title": "제곱근", "add": [{"id": "band", "type": "box", "x": 324, "y": 280, "w": 328, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "bandT", "type": "text", "x": 662, "y": 300, "label": "± 28.28", "size": 18}, {"id": "calc", "type": "text", "x": 20, "y": 396, "label": "√800 ≈ 28.28 · √1000 ≈ 31.62", "tone": "blue", "size": 18}], "note": "제곱근을 씌우면 원래 단위로 돌아와요. 모표준편차 √800 ≈ **28.28**, 표본표준편차 √1000 ≈ 31.62예요. 노란 띠가 평균 ± 모표준편차(31.72~88.28)예요.", "guess": {"ask": "A반(58~62)의 모표준편차는?", "choices": ["1.41", "2", "28.28"], "answer": ["1.41"]}}, {"title": "A반과 견주기", "add": [{"id": "v0", "type": "box", "x": 140, "y": 24, "w": 90, "h": 40, "label": "58", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v1", "type": "box", "x": 240, "y": 24, "w": 90, "h": 40, "label": "59", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v2", "type": "box", "x": 340, "y": 24, "w": 90, "h": 40, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v3", "type": "box", "x": 440, "y": 24, "w": 90, "h": 40, "label": "61", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "v4", "type": "box", "x": 540, "y": 24, "w": 90, "h": 40, "label": "62", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "d0", "type": "box", "x": 140, "y": 74, "w": 90, "h": 40, "label": "−2", "size": 18}, {"id": "d1", "type": "box", "x": 240, "y": 74, "w": 90, "h": 40, "label": "−1", "size": 18}, {"id": "d2", "type": "box", "x": 340, "y": 74, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "d3", "type": "box", "x": 440, "y": 74, "w": 90, "h": 40, "label": "+1", "size": 18}, {"id": "d4", "type": "box", "x": 540, "y": 74, "w": 90, "h": 40, "label": "+2", "size": 18}, {"id": "dsum", "type": "box", "x": 650, "y": 74, "w": 104, "h": 40, "label": "합 0", "size": 18}, {"id": "s0", "type": "box", "x": 140, "y": 124, "w": 90, "h": 40, "label": "4", "size": 18}, {"id": "s1", "type": "box", "x": 240, "y": 124, "w": 90, "h": 40, "label": "1", "size": 18}, {"id": "s2", "type": "box", "x": 340, "y": 124, "w": 90, "h": 40, "label": "0", "size": 18}, {"id": "s3", "type": "box", "x": 440, "y": 124, "w": 90, "h": 40, "label": "1", "size": 18}, {"id": "s4", "type": "box", "x": 540, "y": 124, "w": 90, "h": 40, "label": "4", "size": 18}, {"id": "ssum", "type": "box", "x": 650, "y": 124, "w": 104, "h": 40, "label": "합 10", "size": 18}, {"id": "p0", "type": "circle", "x": 476, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p1", "type": "circle", "x": 482, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 488, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 494, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "p4", "type": "circle", "x": 500, "y": 236, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "band", "type": "box", "x": 480, "y": 280, "w": 16, "h": 40, "tone": "yellow", "fill": "hachure"}, {"id": "bandT", "type": "text", "x": 506, "y": 300, "label": "± 1.41", "size": 18}, {"id": "calc", "type": "text", "x": 20, "y": 396, "label": "A: √2 ≈ 1.41   B: √800 ≈ 28.28", "tone": "blue", "size": 18}], "note": "A반 점수(58~62)도 평균은 60이에요. 편차는 −2~+2, 제곱의 합 10, 모분산 2, 모표준편차 **1.41**예요. 평균은 같아도 퍼짐은 20배 넘게 달라요."}]}
```
:::

윗줄 표는 값, 편차, 제곱이고 오른쪽 끝 칸이 합이에요. 아래 수직선의 빨간 선이 평균, 파란 화살표가 편차예요.

두 반을 코드로 계산하고, n − 1로 나누는 까닭도 실험해 봐요.

```python
import statistics as st, random

A = [58, 59, 60, 61, 62]
B = [20, 40, 60, 80, 100]
for name, xs in (("A", A), ("B", B)):
    m = st.mean(xs)
    sq = [(x - m) ** 2 for x in xs]                  # 평균에서 떨어진 거리의 제곱
    print(name, "편차 제곱:", sq, "합:", sum(sq),
          "| 모분산:", st.pvariance(xs), "표본분산:", st.variance(xs),
          "| 모표준편차:", round(st.pstdev(xs), 3), "표본표준편차:", round(st.stdev(xs), 3))

# 왜 n-1일까요: 분산을 정확히 아는 모집단에서 5개씩 뽑아 1만 번 계산해 봐요
random.seed(7)
population = list(range(1, 101))                    # 1~100, 모분산을 정확히 알아요
true_var = st.pvariance(population)
by_n, by_n1 = [], []
for _ in range(10000):
    s = random.choices(population, k=5)             # 복원 추출로 5개
    by_n.append(st.pvariance(s))                    # n으로 나눠요
    by_n1.append(st.variance(s))                    # n-1로 나눠요
print("진짜 분산:", true_var, "| n으로 나눈 평균:", round(st.mean(by_n), 1), "| n-1로 나눈 평균:", round(st.mean(by_n1), 1))
```

실행 결과 (Python 3.9)

```text
A 편차 제곱: [4, 1, 0, 1, 4] 합: 10 | 모분산: 2 표본분산: 2.5 | 모표준편차: 1.414 표본표준편차: 1.581
B 편차 제곱: [1600, 400, 0, 400, 1600] 합: 4000 | 모분산: 800 표본분산: 1000 | 모표준편차: 28.284 표본표준편차: 31.623
진짜 분산: 833.25 | n으로 나눈 평균: 665.3 | n-1로 나눈 평균: 831.6
```

평균은 같지만 모표준편차는 A반이 약 1.4점, B반이 약 28.3점이에요. "보통 평균에서 이만큼 벗어난다"는 감각이에요. 표본 5개로 분산을 1만 번 짐작해 평균 내 보니, n으로 나누면 665.3으로 진짜 값 833.25보다 늘 작고, n − 1로 나누면 831.6으로 거의 맞아요.

## 왜 이렇게 돼요?

1. **왜 제곱일까요?** 편차를 그냥 더하면 양수와 음수가 지워져 늘 0이에요(그림 (b)). 제곱하면 모두 양수가 되고, 멀리 떨어진 값에 더 큰 무게가 실려요. 또 서로 독립인 두 값을 더하면 분산도 더해지는 성질이 있어서 계산이 깔끔해요.
2. **왜 n − 1일까요?** 표본의 편차는 진짜 평균이 아니라 **표본 자신의 평균**에서 재요. 표본 평균은 그 표본에 가장 가까운 점이라서, 편차 제곱의 합이 진짜 평균에서 잴 때보다 작게 나와요.
3. 그만큼을 채우려고 분모를 하나 줄여요. 위 실험의 665.3 ≈ 833.25 × 4/5가 바로 그 크기예요.

## 이럴 땐 조심해요

- **같은 이름, 다른 뜻이에요.** MySQL 문서는 `STD()` 함수와 `STDDEV()` 함수를 모표준편차(`STDDEV_POP`)라고 적고, PostgreSQL 문서는 `stddev` 함수를 `stddev_samp`(표본)의 별칭이라고 적어요. PostgreSQL 17에서 B반 점수로 확인하니 `stddev_pop` 결과는 28.284…, `stddev_samp`, `stddev` 결과는 둘 다 31.622…였어요. 이름만 믿지 말고 `_POP`, `_SAMP` 꼬리를 밝혀 써요. SQLite에는 표준편차 집계 함수가 기본으로 없어요.
- **이상치에 약해요.** 제곱 때문에 극단값 하나가 분산을 크게 키워요. 꼬리가 긴 데이터는 사분위 범위(IQR)를 함께 봐요.
- **"보통 벗어나는 정도"는 대략적인 해석이에요.** 분포가 종 모양이 아니면 "평균 ± 표준편차 1개 안에 약 68%" 같은 규칙이 맞지 않아요.

## 스스로 확인해 봐요

::: check
[2, 4, 6]의 모분산과 표본분산을 손으로 구해 보세요.

평균 4, 편차 −2, 0, 2, 제곱 4, 0, 4, 합 8이에요. 모분산은 8 ÷ 3 ≈ 2.67, 표본분산은 8 ÷ 2 = 4예요.
:::

::: check
MySQL에서 `STDDEV(x)` 함수로 구한 값과 PostgreSQL에서 `stddev(x)` 함수로 구한 값이 달라요. 왜 그럴까요?

MySQL의 STDDEV는 n으로 나누는 모표준편차이고, PostgreSQL의 stddev는 n − 1로 나누는 표본표준편차의 별칭이기 때문이에요.
:::

::: check
안 보고 다시 해 보기: 그림처럼 값 → 편차 → 제곱 → 나누기 → 제곱근 순서로 [10, 20, 30]의 모표준편차를 구해 보세요.

평균 20, 편차 −10, 0, 10, 제곱 100, 0, 100, 합 200이에요. 200 ÷ 3 ≈ 66.67이 모분산이고, √66.67 ≈ 8.16이 모표준편차예요.
:::
