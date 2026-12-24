---
{
  "title": "표본과 편향",
  "titleEn": "Sampling Bias · Survivorship Bias",
  "summary": "어떤 데이터가 내 손에 들어왔는지가 결론을 미리 정해 버리는 문제예요. 특히 살아남은 것만 보는 생존 편향",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["statistics","sampling","bias","survivorship"],
  "links": [
    {"to":"data-db/mean-median-outlier","kind":"builds_on","reason":"평균은 받은 값들로만 계산되어서, 어떤 값이 빠졌느냐에 따라 계산이 정확해도 결과가 모집단과 달라져요."},
    {"to":"stocks/backtest-pitfalls","kind":"applies","reason":"지금 상장된 종목만으로 과거를 돌리면 상장 폐지된 종목이 빠져 성과가 부풀어요. 생존 편향이 백테스트의 대표 함정인 까닭이에요."},
    {"to":"data-db/correlation-causation","kind":"related","reason":"표본이 두 변수를 함께 걸러 뽑히면 모집단에 없는 상관이 생겨서, 상관을 읽기 전에 표본이 어떻게 모였는지부터 봐야 해요."},
    {"to":"data-db/joins","kind":"related","reason":"내부 조인(INNER JOIN)은 짝이 없는 행을 조용히 지워서, 집계 결과가 '기록이 남은 대상'만의 표본이 되는 생존 편향을 만들어요."}
  ],
  "sources": [
    {"title":"Why the 1936 Literary Digest Poll Failed (P. Squire), Public Opinion Quarterly 52(1), 1988","url":"https://doi.org/10.1086/269085","publisher":"Oxford University Press","kind":"paper","accessed":"2026-12-21"},
    {"title":"Abraham Wald's Work on Aircraft Survivability (M. Mangel, F. Samaniego), JASA 79, 1984","url":"https://doi.org/10.1080/01621459.1984.10478038","publisher":"American Statistical Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"OpenIntro Statistics, 4th ed., Ch. 1 Introduction to data (sampling principles)","url":"https://www.openintro.org/book/os/","publisher":"OpenIntro","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"5년 넘게 운용된 펀드들의 평균 수익률은 연 7%"라는 자료가 있어요. 계산은 정확해요. 그런데 그동안 손실로 문을 닫은 펀드는 이 자료에 있을까요? 없어요. 살아남은 펀드만 모았으니 평균이 높게 나오는 게 당연하죠.

데이터는 세상 전체가 아니라 **어떤 경로로 내 손에 들어온 일부**예요. 그 경로가 결과와 관련이 있으면, 아무리 정교하게 계산해도 결론이 틀려요.

## 이름부터 알고 가요

- **모집단(Population)**: 알고 싶은 대상 전체예요. 예: 그동안 운용된 모든 펀드.
- **표본(Sample)**: 실제로 관찰한 일부예요.
- **표본 편향(Sampling Bias, Selection Bias)**: 표본이 뽑히는 방식 때문에 표본이 모집단과 한쪽으로 다른 거예요. 표본을 늘려도 사라지지 않아요.
- **생존 편향(Survivorship Bias)**: 어떤 과정을 **통과한 것만** 남아 관찰되는 편향이에요. 닫힌 펀드, 망한 회사, 상장 폐지 종목이 빠져요.
- **무응답 편향(Nonresponse Bias)**: 설문에 답한 사람과 답하지 않은 사람이 다를 때 생기는 편향이에요.
- **무작위 추출(Random Sampling)**: 모집단의 모든 대상이 같은 확률로 뽑히게 하는 방법이에요. 편향을 막는 기본 수단이에요.

맛집 후기를 떠올려 보세요. 지금 영업 중인 가게의 후기만 모으면 "이 골목 식당은 다 맛있다"는 결론이 나와요. 맛없어서 문 닫은 가게는 후기 목록에 없으니까요.

## 한 칸씩 따라가 봐요

실력 차이가 전혀 없는 펀드를 만들어요. 모두 해마다 평균 5%, 표준편차 15%의 수익률을 운으로 받아요. 누적 20% 넘게 잃으면(가치가 0.8 아래) 문을 닫고 DB에서 사라져요. 그림은 그중 처음 10개를 해마다 따라가요.

::: sketch
```json
{"caption": "실력이 같은 펀드 10개가 5년 동안 운에 따라 움직이다 0.8 아래로 떨어지면 DB에서 사라지는 모습", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "시작", "add": [{"id": "ax", "type": "line", "x": 80, "y": 370, "x2": 540, "y2": 370}, {"id": "ay", "type": "line", "x": 80, "y": 40, "x2": 80, "y2": 370}, {"id": "v8", "type": "text", "x": 22, "y": 307, "label": "0.8", "tone": "mute", "size": 18}, {"id": "v10", "type": "text", "x": 22, "y": 253, "label": "1.0", "tone": "mute", "size": 18}, {"id": "v14", "type": "text", "x": 22, "y": 147, "label": "1.4", "tone": "mute", "size": 18}, {"id": "v18", "type": "text", "x": 22, "y": 40, "label": "1.8", "tone": "mute", "size": 18}, {"id": "t0", "type": "text", "x": 76, "y": 394, "label": "0년", "tone": "mute", "size": 18}, {"id": "t1", "type": "text", "x": 164, "y": 394, "label": "1년", "tone": "mute", "size": 18}, {"id": "t2", "type": "text", "x": 252, "y": 394, "label": "2년", "tone": "mute", "size": 18}, {"id": "t3", "type": "text", "x": 340, "y": 394, "label": "3년", "tone": "mute", "size": 18}, {"id": "t4", "type": "text", "x": 428, "y": 394, "label": "4년", "tone": "mute", "size": 18}, {"id": "t5", "type": "text", "x": 516, "y": 394, "label": "5년", "tone": "mute", "size": 18}, {"id": "floor", "type": "line", "x": 80, "y": 307, "x2": 540, "y2": 307, "tone": "red"}, {"id": "floorT", "type": "text", "x": 552, "y": 307, "label": "← 문 닫는 선 0.8", "tone": "red", "size": 18}, {"id": "start", "type": "circle", "x": 90, "y": 253, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "DB에 남은 펀드 10/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "문 닫은 펀드 0", "size": 18}], "note": "실력이 똑같은 펀드 10개가 모두 1.0에서 출발해요. 해마다 평균 5%, 표준편차 15%의 수익률을 운으로 받아요. 누적 0.8 아래로 떨어지면 문을 닫고 DB에서 사라져요.", "guess": {"ask": "1년 뒤 문을 닫는 펀드는 몇 개?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "1년", "add": [{"id": "f0y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 236, "tone": "blue"}, {"id": "f1y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 250, "tone": "blue"}, {"id": "f2y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 195, "tone": "blue"}, {"id": "f3y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 258, "tone": "blue"}, {"id": "f4y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 305, "tone": "blue"}, {"id": "f5y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 293, "tone": "blue"}, {"id": "f6y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 256, "tone": "blue"}, {"id": "f7y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 260, "tone": "blue"}, {"id": "f8y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 297, "tone": "blue"}, {"id": "f9y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 208, "tone": "blue"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "DB에 남은 펀드 10/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "문 닫은 펀드 0", "size": 18}], "note": "1년 뒤예요. 이번 해엔 문 닫은 펀드가 없어요. 파란 선은 아직 DB에 남은 펀드예요.", "guess": {"ask": "2년 뒤 문을 닫는 펀드는 몇 개?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "2년", "add": [{"id": "f0y2", "type": "line", "x": 178, "y": 236, "x2": 266, "y2": 169, "tone": "blue"}, {"id": "f1y2", "type": "line", "x": 178, "y": 250, "x2": 266, "y2": 160, "tone": "blue"}, {"id": "f2y2", "type": "line", "x": 178, "y": 195, "x2": 266, "y2": 180, "tone": "blue"}, {"id": "f3y2", "type": "line", "x": 178, "y": 258, "x2": 266, "y2": 297, "tone": "blue"}, {"id": "f4y2", "type": "line", "x": 178, "y": 305, "x2": 266, "y2": 302, "tone": "blue"}, {"id": "f5y2", "type": "line", "x": 178, "y": 293, "x2": 266, "y2": 285, "tone": "blue"}, {"id": "f6y2", "type": "line", "x": 178, "y": 256, "x2": 266, "y2": 323, "tone": "red"}, {"id": "f7y2", "type": "line", "x": 178, "y": 260, "x2": 266, "y2": 333, "tone": "red"}, {"id": "f8y2", "type": "line", "x": 178, "y": 297, "x2": 266, "y2": 249, "tone": "blue"}, {"id": "f9y2", "type": "line", "x": 178, "y": 208, "x2": 266, "y2": 177, "tone": "blue"}, {"id": "x6", "type": "circle", "x": 266, "y": 323, "r": 6, "tone": "red", "fill": "solid"}, {"id": "x7", "type": "circle", "x": 266, "y": 333, "r": 6, "tone": "red", "fill": "solid"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "DB에 남은 펀드 8/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "문 닫은 펀드 2", "tone": "red", "size": 18}], "note": "2년 뒤예요. 펀드 **2개**가 0.8 아래로 떨어져 문을 닫았어요(빨간 끝점). 다음 해부터 DB에 이 펀드들은 없어요."}, {"title": "3년", "add": [{"id": "f0y3", "type": "line", "x": 266, "y": 169, "x2": 354, "y2": 200, "tone": "blue"}, {"id": "f1y3", "type": "line", "x": 266, "y": 160, "x2": 354, "y2": 134, "tone": "blue"}, {"id": "f2y3", "type": "line", "x": 266, "y": 180, "x2": 354, "y2": 133, "tone": "blue"}, {"id": "f3y3", "type": "line", "x": 266, "y": 297, "x2": 354, "y2": 336, "tone": "red"}, {"id": "f4y3", "type": "line", "x": 266, "y": 302, "x2": 354, "y2": 297, "tone": "blue"}, {"id": "f5y3", "type": "line", "x": 266, "y": 285, "x2": 354, "y2": 265, "tone": "blue"}, {"id": "f6y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 256, "tone": "gray"}, {"id": "f6y2", "type": "line", "x": 178, "y": 256, "x2": 266, "y2": 323, "tone": "gray"}, {"id": "x6", "type": "circle", "x": 266, "y": 323, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f7y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 260, "tone": "gray"}, {"id": "f7y2", "type": "line", "x": 178, "y": 260, "x2": 266, "y2": 333, "tone": "gray"}, {"id": "x7", "type": "circle", "x": 266, "y": 333, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f8y3", "type": "line", "x": 266, "y": 249, "x2": 354, "y2": 325, "tone": "red"}, {"id": "f9y3", "type": "line", "x": 266, "y": 177, "x2": 354, "y2": 176, "tone": "blue"}, {"id": "x3", "type": "circle", "x": 354, "y": 336, "r": 6, "tone": "red", "fill": "solid"}, {"id": "x8", "type": "circle", "x": 354, "y": 325, "r": 6, "tone": "red", "fill": "solid"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "DB에 남은 펀드 6/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "문 닫은 펀드 4", "tone": "red", "size": 18}], "note": "3년 뒤예요. 펀드 **2개**가 0.8 아래로 떨어져 문을 닫았어요(빨간 끝점). 다음 해부터 DB에 이 펀드들은 없어요."}, {"title": "4년", "add": [{"id": "f0y4", "type": "line", "x": 354, "y": 200, "x2": 442, "y2": 137, "tone": "blue"}, {"id": "f1y4", "type": "line", "x": 354, "y": 134, "x2": 442, "y2": 117, "tone": "blue"}, {"id": "f2y4", "type": "line", "x": 354, "y": 133, "x2": 442, "y2": 170, "tone": "blue"}, {"id": "f3y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 258, "tone": "gray"}, {"id": "f3y2", "type": "line", "x": 178, "y": 258, "x2": 266, "y2": 297, "tone": "gray"}, {"id": "f3y3", "type": "line", "x": 266, "y": 297, "x2": 354, "y2": 336, "tone": "gray"}, {"id": "x3", "type": "circle", "x": 354, "y": 336, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f4y4", "type": "line", "x": 354, "y": 297, "x2": 442, "y2": 296, "tone": "blue"}, {"id": "f5y4", "type": "line", "x": 354, "y": 265, "x2": 442, "y2": 223, "tone": "blue"}, {"id": "f8y1", "type": "line", "x": 90, "y": 253, "x2": 178, "y2": 297, "tone": "gray"}, {"id": "f8y2", "type": "line", "x": 178, "y": 297, "x2": 266, "y2": 249, "tone": "gray"}, {"id": "f8y3", "type": "line", "x": 266, "y": 249, "x2": 354, "y2": 325, "tone": "gray"}, {"id": "x8", "type": "circle", "x": 354, "y": 325, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "f9y4", "type": "line", "x": 354, "y": 176, "x2": 442, "y2": 135, "tone": "blue"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "DB에 남은 펀드 6/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "문 닫은 펀드 4", "tone": "red", "size": 18}], "note": "4년 뒤예요. 이번 해엔 문 닫은 펀드가 없어요. 파란 선은 아직 DB에 남은 펀드예요."}, {"title": "5년", "add": [{"id": "f0y5", "type": "line", "x": 442, "y": 137, "x2": 530, "y2": 132, "tone": "blue"}, {"id": "f1y5", "type": "line", "x": 442, "y": 117, "x2": 530, "y2": 53, "tone": "blue"}, {"id": "f2y5", "type": "line", "x": 442, "y": 170, "x2": 530, "y2": 172, "tone": "blue"}, {"id": "f4y5", "type": "line", "x": 442, "y": 296, "x2": 530, "y2": 283, "tone": "blue"}, {"id": "f5y5", "type": "line", "x": 442, "y": 223, "x2": 530, "y2": 246, "tone": "blue"}, {"id": "f9y5", "type": "line", "x": 442, "y": 135, "x2": 530, "y2": 85, "tone": "blue"}, {"id": "cA", "type": "text", "x": 556, "y": 80, "label": "DB에 남은 펀드 6/10", "size": 18}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "문 닫은 펀드 4", "tone": "red", "size": 18}], "note": "5년 뒤예요. 이번 해엔 문 닫은 펀드가 없어요. 파란 선은 아직 DB에 남은 펀드예요.", "guess": {"ask": "남은 펀드만의 연수익률 평균은 전체 평균보다?", "choices": ["높아요", "같아요", "낮아요"], "answer": ["높아요"]}}, {"title": "평균 견주기", "add": [{"id": "cA", "type": "text", "x": 556, "y": 80, "label": "전체 10개: 1.74%", "size": 20}, {"id": "cC", "type": "text", "x": 556, "y": 116, "label": "남은 6개: 6.11%", "tone": "blue", "size": 20}], "note": "10개 펀드의 모든 해 평균은 **1.74%**, DB에 남은 6개만 보면 **6.11%**예요. 실력은 같은데 나쁜 해를 겪은 펀드가 빠져서 부풀었어요. (10개뿐이라 우연이 커요. 1000개로 돌린 코드는 5.12% 대 7.09%예요.)"}]}
```
:::

파란 선은 아직 DB에 있는 펀드, 빨간 끝점은 그해 문을 닫은 펀드, 회색은 이미 사라진 펀드예요.

이제 1,000개로 늘려 5년 뒤 DB만 보고 평균을 내 봐요.

```python
import random, statistics as st

random.seed(3)
all_years, survivor_years, closed = [], [], 0
for _ in range(1000):                               # 펀드 1000개, 실력 차이 없이 운만 달라요
    value, yearly = 1.0, []
    for year in range(5):
        r = random.gauss(0.05, 0.15)                # 해마다 평균 5%, 표준편차 15%
        value *= 1 + r
        yearly.append(r)
        if value < 0.8:                             # 20% 넘게 잃으면 문을 닫아요
            break
    all_years += yearly
    if value < 0.8:
        closed += 1                                 # 닫은 펀드는 DB에서 사라져요
    else:
        survivor_years += yearly

print("닫은 펀드:", closed, "/ 1000")
print("모든 펀드의 연수익률 평균:", round(st.mean(all_years) * 100, 2), "%")
print("DB에 남은 펀드만의 평균:", round(st.mean(survivor_years) * 100, 2), "%")
```

실행 결과 (Python 3.9)

```text
닫은 펀드: 196 / 1000
모든 펀드의 연수익률 평균: 5.12 %
DB에 남은 펀드만의 평균: 7.09 %
```

모든 펀드의 모든 해를 보면 평균은 5.12%로, 만든 규칙(5%)과 거의 같아요. 196개가 중간에 사라졌고, 남은 804개만 보면 7.09%예요. 실력 차이가 없는데도 **약 2%포인트가 부풀었어요**. 까닭은 단 하나, "나쁜 해를 겪은 펀드가 빠지는 규칙"이에요.

## 왜 이렇게 돼요?

1. 사라지는 조건(누적 손실)이 재려는 값(수익률)과 바로 이어져 있어요.
2. 그래서 남은 것들은 결과가 좋았던 쪽으로 기울어요.
3. 표본을 1만 개, 100만 개로 늘려도 같은 규칙으로 걸러지면 같은 방향으로 틀려요. 크기는 우연한 오차를 줄일 뿐, 편향을 고치지 못해요.

## 이럴 땐 조심해요

- **비행기 탄흔**: 2차 세계대전 중 Abraham Wald의 분석으로 알려진 예예요. 돌아온 비행기의 탄흔만 보면 "구멍이 많은 곳을 보강"하고 싶지만, 그곳에 맞고도 돌아왔다는 뜻일 수 있어요. 구멍이 없는 곳에 맞은 비행기는 돌아오지 못했을 수 있죠. Mangel과 Samaniego(1984)가 Wald의 원래 작업을 정리했어요.
- **1936년 Literary Digest 여론조사**: 응답을 아주 많이 모았지만 선거 결과 예측이 크게 틀렸어요. Squire(1988)는 표본 자체와 응답한 사람들이 **둘 다 치우쳤다**고 분석했어요. 많이 모으는 것보다 어떻게 모으느냐가 중요하다는 대표 사례예요.
- **DB 안에서도 생겨요.** INNER JOIN으로 기록이 있는 대상만 남기거나, "지금 상장된 종목 목록"으로 과거를 조회하면 빠진 대상이 조용히 사라져요. 어떤 행이 왜 없는지를 먼저 물어야 해요.
- **편향 보정은 어려워요.** 빠진 대상의 정보가 아예 없으면 계산으로 되살릴 수 없어요. 처음부터 사라진 대상까지 담은 데이터(예: 상장 폐지 종목을 포함한 과거 명단)를 구하는 게 가장 확실해요.

## 스스로 확인해 봐요

::: check
시뮬레이션에서 "닫는 기준"을 누적 20% 손실에서 50% 손실로 바꾸면, 남은 펀드만의 평균과 5%의 차이는 커질까요, 작아질까요? 까닭도 말해 보세요.

작아져요. 50%까지 잃어야 닫히니까 사라지는 펀드가 줄고, 나쁜 해를 겪은 펀드도 더 많이 남아서 표본이 모집단에 가까워져요. 같은 코드에서 기준만 바꿔 돌리니 닫은 펀드는 9개, 남은 펀드의 평균은 5.19%였어요.
:::

::: check
"우리 앱을 1년 넘게 쓴 사용자의 만족도가 90%"라는 결과에서 어떤 편향을 의심해야 할까요?

생존 편향이에요. 불만족한 사용자는 1년 안에 떠나서 표본에 들어오지 못했을 가능성이 커요. 떠난 사용자까지 넣어야 앱 전체의 만족도를 말할 수 있어요.
:::

::: check
안 보고 다시 해 보기: 그림의 펀드 10개에서 "모든 해 평균"과 "남은 펀드의 평균"이 1,000개 결과(5.12%, 7.09%)와 다른 까닭은 뭘까요?

10개는 너무 적어서 운의 몫이 커요. 그래도 남은 펀드 쪽이 더 높다는 방향은 같아요. 걸러지는 규칙이 같으니까요.
:::
