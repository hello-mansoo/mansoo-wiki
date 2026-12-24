---
{
  "title": "평균·중앙값·이상치",
  "titleEn": "Mean · Median · Outlier",
  "summary": "값들의 '가운데'를 하나로 말하는 두 방법과, 극단값 하나가 둘을 얼마나 다르게 흔드는지예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["statistics","mean","median","outlier"],
  "links": [
    {"to":"data-db/group-by-aggregation","kind":"related","reason":"SQL의 AVG 함수는 그룹마다 합계 ÷ 개수로 평균을 내고, 중앙값은 정렬이 필요해서 PostgreSQL에서는 percentile_cont 같은 따로 된 집계 함수를 써요."},
    {"to":"data-db/variance-std","kind":"then","reason":"평균으로 가운데를 정하고 나면, 다음 질문은 값들이 그 가운데에서 얼마나 퍼져 있느냐예요. 분산은 평균에서 떨어진 거리로 그걸 재요."},
    {"to":"data-db/sampling-bias","kind":"then","reason":"평균을 아무리 정확히 계산해도, 표본이 한쪽으로 뽑혔으면 모집단의 가운데와 달라져요."},
    {"to":"stocks/expectancy","kind":"related","reason":"매매의 기대값은 결과들의 평균이라서, 드문 큰 손실 하나가 평균을 크게 끌어내리는 이상치 효과가 그대로 나타나요."}
  ],
  "sources": [
    {"title":"OpenIntro Statistics, 4th ed., §2.1 Examining numerical data","url":"https://www.openintro.org/book/os/","publisher":"OpenIntro","kind":"book","accessed":"2026-12-21"},
    {"title":"statistics — Mathematical statistics functions (mean, median, quantiles)","url":"https://docs.python.org/3/library/statistics.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Aggregate Functions (percentile_cont)","url":"https://www.postgresql.org/docs/current/functions-aggregate.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — The Percentile Extension (median, percentile_cont)","url":"https://www.sqlite.org/percentile.html","publisher":"SQLite","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"평균 체류 시간 253초"라는 보고를 받았어요. 다들 4분 넘게 머문 걸까요? 기록 9개를 열어 보니 8개는 100초 이하였고, 한 명이 탭을 30분 열어 둔 기록 하나가 평균을 끌어올린 거였어요.

값이 많으면 "보통 얼마인가"를 숫자 하나로 말하고 싶어지죠. 그런데 그 숫자를 무엇으로 고르느냐에 따라 이야기가 완전히 달라져요. 평균과 중앙값의 차이, 그리고 극단값을 찾는 규칙을 알면 요약 숫자에 덜 속아요.

## 이름부터 알고 가요

- **평균(Mean, 산술평균)**: 모든 값의 합 ÷ 개수예요. 모든 값이 결과에 영향을 줘요.
- **중앙값(Median)**: 크기순으로 줄 세웠을 때 가운데 값이에요. 개수가 짝수면 가운데 두 값의 평균이에요.
- **이상치(Outlier)**: 다른 값들과 동떨어진 값이에요. 측정 오류일 수도, 진짜 드문 사건일 수도 있어요.
- **사분위수(Quartile)**: 줄 세운 값을 4등분하는 경계예요. 1사분위수(Q1)는 아래 25% 경계, 3사분위수(Q3)는 위 25% 경계예요.
- **사분위 범위(IQR, Interquartile Range)**: Q3 − Q1, 곧 가운데 절반의 폭이에요.
- **1.5×IQR 규칙(Tukey's fences)**: Q1 − 1.5×IQR보다 작거나 Q3 + 1.5×IQR보다 큰 값을 이상치 후보로 보는 관례예요.

시소를 떠올려 보세요. 평균은 시소가 균형을 잡는 받침점이라, 한쪽 끝에 무거운 사람 한 명이 앉으면 받침점이 그쪽으로 확 옮겨 가야 해요. 중앙값은 줄의 가운데 사람이라, 끝사람이 아무리 무거워져도 가운데 사람은 그대로예요.

## 한 칸씩 따라가 봐요

처음엔 체류 시간 기록 8개가 있어요: 20, 30, 50, 60, 60, 70, 90, 100초. 여기에 1800초짜리 기록 하나가 들어와요.

::: sketch
```json
{"caption": "체류 시간 8개에 극단값 1800이 들어올 때 평균과 중앙값, 그리고 1.5×IQR 울타리", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "8개", "add": [{"id": "c0", "type": "box", "x": 20, "y": 40, "w": 70, "h": 44, "label": "20", "size": 18}, {"id": "c1", "type": "box", "x": 98, "y": 40, "w": 70, "h": 44, "label": "30", "size": 18}, {"id": "c2", "type": "box", "x": 176, "y": 40, "w": 70, "h": 44, "label": "50", "size": 18}, {"id": "c3", "type": "box", "x": 254, "y": 40, "w": 70, "h": 44, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c4", "type": "box", "x": 332, "y": 40, "w": 70, "h": 44, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c5", "type": "box", "x": 410, "y": 40, "w": 70, "h": 44, "label": "70", "size": 18}, {"id": "c6", "type": "box", "x": 488, "y": 40, "w": 70, "h": 44, "label": "90", "size": 18}, {"id": "c7", "type": "box", "x": 566, "y": 40, "w": 70, "h": 44, "label": "100", "size": 18}, {"id": "ax", "type": "line", "x": 40, "y": 196, "x2": 680, "y2": 196}, {"id": "tk0", "type": "line", "x": 40, "y": 190, "x2": 40, "y2": 202}, {"id": "tl0", "type": "text", "x": 34, "y": 222, "label": "0", "tone": "mute", "size": 18}, {"id": "tk100", "type": "line", "x": 253, "y": 190, "x2": 253, "y2": 202}, {"id": "tl100", "type": "text", "x": 239, "y": 222, "label": "100", "tone": "mute", "size": 18}, {"id": "tk200", "type": "line", "x": 467, "y": 190, "x2": 467, "y2": 202}, {"id": "tl200", "type": "text", "x": 453, "y": 222, "label": "200", "tone": "mute", "size": 18}, {"id": "tk300", "type": "line", "x": 680, "y": 190, "x2": 680, "y2": 202}, {"id": "tl300", "type": "text", "x": 666, "y": 222, "label": "300", "tone": "mute", "size": 18}, {"id": "d0", "type": "circle", "x": 83, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 104, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 147, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 168, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 168, "y": 180, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d5", "type": "circle", "x": 189, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d6", "type": "circle", "x": 232, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d7", "type": "circle", "x": 253, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "mA", "type": "arrow", "x": 168, "y": 122, "x2": 168, "y2": 166, "tone": "red"}, {"id": "mT", "type": "text", "x": 138, "y": 106, "label": "평균 60", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "중앙값 60", "tone": "blue", "size": 18}], "note": "체류 시간(초) 8개를 크기순으로 세웠어요. 평균(합 ÷ 개수)은 **60**, 중앙값(가운데 두 값의 평균)도 **60**이에요.", "guess": {"ask": "1800초 기록이 하나 들어오면 중앙값은?", "choices": ["60", "70", "253.33"], "answer": ["60"]}}, {"title": "+1800", "add": [{"id": "c0", "type": "box", "x": 20, "y": 40, "w": 70, "h": 44, "label": "20", "size": 18}, {"id": "c1", "type": "box", "x": 98, "y": 40, "w": 70, "h": 44, "label": "30", "size": 18}, {"id": "c2", "type": "box", "x": 176, "y": 40, "w": 70, "h": 44, "label": "50", "size": 18}, {"id": "c3", "type": "box", "x": 254, "y": 40, "w": 70, "h": 44, "label": "60", "size": 18}, {"id": "c4", "type": "box", "x": 332, "y": 40, "w": 70, "h": 44, "label": "60", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c5", "type": "box", "x": 410, "y": 40, "w": 70, "h": 44, "label": "70", "size": 18}, {"id": "c6", "type": "box", "x": 488, "y": 40, "w": 70, "h": 44, "label": "90", "size": 18}, {"id": "c7", "type": "box", "x": 566, "y": 40, "w": 70, "h": 44, "label": "100", "size": 18}, {"id": "c8", "type": "box", "x": 644, "y": 40, "w": 70, "h": 44, "label": "1800", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d0", "type": "circle", "x": 83, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d1", "type": "circle", "x": 104, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d2", "type": "circle", "x": 147, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d3", "type": "circle", "x": 168, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d4", "type": "circle", "x": 168, "y": 180, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d5", "type": "circle", "x": 189, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d6", "type": "circle", "x": 232, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d7", "type": "circle", "x": 253, "y": 196, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "d8", "type": "circle", "x": 728, "y": 196, "r": 7, "tone": "red", "fill": "solid"}, {"id": "mA", "type": "arrow", "x": 580, "y": 122, "x2": 580, "y2": 166, "tone": "red"}, {"id": "mT", "type": "text", "x": 550, "y": 106, "label": "평균 253.33", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "중앙값 60", "tone": "blue", "size": 18}, {"id": "offT", "type": "text", "x": 650, "y": 166, "label": "1800 →", "tone": "red", "size": 18}], "note": "1800 하나가 들어오자 평균이 확 뛰었어요(**60 → 253.33**). 중앙값은 9개의 가운데(5번째) 값이라 **60 그대로**예요.", "guess": {"ask": "1800이 아니라 18000이었다면 평균은?", "choices": ["253.33", "2053.33", "60"], "answer": ["2053.33"]}}, {"title": "18000이라면", "remove": ["mA"], "add": [{"id": "c8", "type": "box", "x": 644, "y": 40, "w": 70, "h": 44, "label": "18000", "tone": "red", "fill": "hachure", "size": 18}, {"id": "offT", "type": "text", "x": 639, "y": 166, "label": "18000 →", "tone": "red", "size": 18}, {"id": "mT", "type": "text", "x": 420, "y": 106, "label": "평균 2053.33 →", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "중앙값 60", "tone": "blue", "size": 18}], "note": "극단값을 10배로 키우면 평균은 수직선 밖까지 끌려가요(**2053.33**). 중앙값은 순서만 보니까 여전히 **60**이에요."}, {"title": "사분위수", "remove": ["mT", "dA", "dT"], "add": [{"id": "c8", "type": "box", "x": 644, "y": 40, "w": 70, "h": 44, "label": "1800", "tone": "red", "fill": "hachure", "size": 18}, {"id": "offT", "type": "text", "x": 650, "y": 166, "label": "1800 →", "tone": "red", "size": 18}, {"id": "iqr", "type": "box", "x": 125, "y": 242, "w": 118, "h": 32, "tone": "yellow", "fill": "hachure"}, {"id": "q2L", "type": "line", "x": 168, "y": 242, "x2": 168, "y2": 274, "tone": "blue"}, {"id": "iqrT", "type": "text", "x": 253, "y": 258, "label": "IQR 55", "size": 18}, {"id": "q1T", "type": "text", "x": 101, "y": 296, "label": "Q1 40", "size": 18}, {"id": "q3T", "type": "text", "x": 219, "y": 296, "label": "Q3 95", "size": 18}], "note": "다시 1800으로 돌아와요. 아래 25% 경계 Q1 = **40**, 위 25% 경계 Q3 = **95**예요(Python 기본 방법). 노란 상자가 가운데 절반이고, 그 폭 IQR은 55이에요.", "guess": {"ask": "위 울타리 Q3 + 1.5×IQR은?", "choices": ["95", "150", "177.5"], "answer": ["177.5"]}}, {"title": "1.5×IQR 울타리", "add": [{"id": "fence", "type": "line", "x": 419, "y": 110, "x2": 419, "y2": 274, "tone": "red"}, {"id": "fT", "type": "text", "x": 427, "y": 120, "label": "울타리 177.5", "tone": "red", "size": 18}], "note": "위 울타리는 95 + 1.5 × 55 = **177.5**예요. 이걸 넘는 값은 **1800** 하나라서 이상치 후보로 표시해요."}, {"title": "정리", "remove": ["iqr", "q2L", "iqrT", "q1T", "q3T", "fence", "fT"], "add": [{"id": "mA", "type": "arrow", "x": 580, "y": 122, "x2": 580, "y2": 166, "tone": "red"}, {"id": "mT", "type": "text", "x": 550, "y": 106, "label": "평균 253.33", "tone": "red", "size": 18}, {"id": "dA", "type": "arrow", "x": 168, "y": 280, "x2": 168, "y2": 240, "tone": "blue"}, {"id": "dT", "type": "text", "x": 138, "y": 300, "label": "중앙값 60", "tone": "blue", "size": 18}, {"id": "sum", "type": "text", "x": 20, "y": 384, "label": "평균보다 작은 값 8/9 · 중앙값 60", "tone": "red", "size": 18}], "note": "평균 253.33보다 작은 값이 9개 중 **8개**예요. 이런 데이터에서 \"보통\"을 말하려면 중앙값 60이 더 잘 맞아요."}]}
```
:::

위 칸은 크기순으로 선 값들이고, 파란 칸이 중앙값 자리예요. 아래 수직선에서 빨간 화살표가 평균, 파란 화살표가 중앙값이에요. 수직선은 300까지만 그려서, 그보다 큰 값은 오른쪽 끝에 "→"로 표시했어요.

기록이 하나씩 들어올 때마다 두 값이 어떻게 바뀌는지 코드로 확인해요.

```python
import statistics as st

stays = [20, 30, 50, 60, 60, 70, 90, 100, 1800]    # 체류 시간(초), 마지막은 탭을 30분 열어 둔 기록
seen = []
for x in stays:                                     # 기록이 하나씩 들어올 때마다
    seen.append(x)
    print(f"+{x:>4}  n={len(seen)}  평균={st.mean(seen):7.2f}  중앙값={st.median(seen)}")

q1, q2, q3 = st.quantiles(stays, n=4)               # 기본 방법은 method='exclusive'
iqr = q3 - q1
print("사분위(exclusive):", q1, q2, q3, "IQR:", iqr, "위 울타리:", q3 + 1.5 * iqr)
print("사분위(inclusive):", st.quantiles(stays, n=4, method="inclusive"))
print("이상치:", [x for x in stays if x > q3 + 1.5 * iqr or x < q1 - 1.5 * iqr])
```

실행 결과

```text
+  20  n=1  평균=  20.00  중앙값=20
+  30  n=2  평균=  25.00  중앙값=25.0
+  50  n=3  평균=  33.33  중앙값=30
+  60  n=4  평균=  40.00  중앙값=40.0
+  60  n=5  평균=  44.00  중앙값=50
+  70  n=6  평균=  48.33  중앙값=55.0
+  90  n=7  평균=  54.29  중앙값=60
+ 100  n=8  평균=  60.00  중앙값=60.0
+1800  n=9  평균= 253.33  중앙값=60
사분위(exclusive): 40.0 60.0 95.0 IQR: 55.0 위 울타리: 177.5
사분위(inclusive): [50.0, 60.0, 90.0]
이상치: [1800]
```

100초까지 8개가 들어왔을 때는 평균과 중앙값이 둘 다 60이에요. 1800 하나가 들어오자 평균은 네 배 넘게 뛰었고(**60 → 253.33**), 중앙값은 **60 그대로**예요.

## 왜 이렇게 돼요?

1. 평균은 합계를 써요. 값 하나가 커진 만큼(1800 − 100 = 1700) 그대로 합계에 더해지고, n으로 나눠도 영향이 남아요. 값 하나가 평균을 원하는 만큼 움직일 수 있어요.
2. 중앙값은 **순서**만 써요. 1800이 100만이 되어도 "가장 큰 값"이라는 자리는 같아서, 가운데 값은 바뀌지 않아요.
3. 그래서 소득, 집값, 응답 시간처럼 한쪽 꼬리가 긴 분포는 중앙값으로 "보통"을 말하는 경우가 많아요.

## 이럴 땐 조심해요

- **평균이 맞는 질문도 있어요.** "서버가 하루에 쓴 총 시간"이나 "총 매출"처럼 합계가 중요하면 평균(= 합계 ÷ 개수)이 맞고, 중앙값은 엉뚱해요.
- **이상치는 지울 대상이 아니라 확인할 대상이에요.** 측정 오류면 고치거나 빼고, 진짜 사건이면 따로 보고해요. 1.5배라는 숫자는 관례이지 법칙이 아니에요.
- **사분위수 계산법이 여럿이에요.** 같은 데이터에서 Python 기본 방법(exclusive)은 Q1 = 40, Q3 = 95였고, `method="inclusive"` 옵션은 50과 90이었어요. PostgreSQL 17의 `percentile_cont(0.25)`, `percentile_cont(0.75)` 결과도 50과 90이 나왔어요. 도구를 바꾸면 경계가 달라질 수 있어요.
- **SQL의 중앙값은 DB마다 달라요.** MySQL 8.4 집계 함수 목록에는 중앙값 함수가 없어요. PostgreSQL은 `percentile_cont(0.5) WITHIN GROUP (ORDER BY 열)` 식을 써요(위 데이터에서 60). SQLite 문서는 3.51.0부터 컴파일 옵션(`SQLITE_ENABLE_PERCENTILE`)이 켜져 있으면 `median()` 함수를 준다고 적어요. 이 환경의 sqlite3 3.51.0 명령줄 도구에서는 `median` 결과가 60, `percentile_cont(x, 0.25)`, `percentile_cont(x, 0.75)` 결과가 50과 90이었어요.

## 스스로 확인해 봐요

::: check
1800을 18000으로 바꾸면 평균과 중앙값은 각각 어떻게 될까요? 그림을 보기 전에 방향부터 말해 보세요.

평균은 (480 + 18000) ÷ 9 ≈ 2053.33으로 훨씬 커지고, 중앙값은 순서가 그대로라 60으로 같아요.
:::

::: check
"우리 앱의 평균 응답 시간은 120ms"라는 말만 듣고 놓칠 수 있는 정보는 뭘까요? 무엇을 함께 물어야 할까요?

대부분은 빠르고 일부가 아주 느린지(긴 꼬리) 알 수 없어요. 중앙값과 상위 백분위수(예: 95번째, 99번째), 최댓값을 함께 물어야 해요.
:::

::: check
안 보고 다시 해 보기: 값 [10, 20, 30, 40, 1000]의 평균과 중앙값을 손으로 구하고, 1000이 이상치 후보인지 말해 보세요(Python 기본 방법 기준 Q1 = 15, Q3 = 520).

평균은 1100 ÷ 5 = 220, 중앙값은 30이에요. IQR = 520 − 15 = 505, 위 울타리는 520 + 757.5 = 1277.5라서, 이 방법으로는 1000이 이상치 후보가 **아니에요**. 값이 5개뿐이라 Q3가 1000에 끌려갔기 때문이에요.
:::
