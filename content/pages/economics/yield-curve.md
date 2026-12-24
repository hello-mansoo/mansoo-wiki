---
{
  "title": "수익률 곡선",
  "titleEn": "Yield Curve · Term Spread",
  "summary": "만기별 국채 금리를 이은 선이에요. 그 모양에 시장이 예상하는 앞날의 금리와 경기가 담겨요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["yield-curve","bond","recession"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-12-21",
  "links": [
    {"to":"economics/bond-price-yield","kind":"builds_on","reason":"수익률 곡선의 점 하나하나가 만기가 다른 채권의 만기수익률이에요. 채권 가격과 수익률이 반대로 움직이는 걸 알아야 곡선이 왜 움직이는지 보여요."},
    {"to":"economics/policy-rate","kind":"builds_on","reason":"수익률 곡선의 왼쪽 끝(초단기 금리)은 기준금리가 묶고, 오른쪽은 앞으로의 기준금리에 대한 기대가 정해요. 그래서 금리 결정과 예고가 곡선 모양을 바꿔요."},
    {"to":"economics/business-cycle","kind":"applies","reason":"수익률 곡선이 뒤집히면 시장이 앞으로 금리 인하, 곧 경기 둔화를 예상한다는 뜻이라서 경기 순환의 전환을 미리 읽는 데 써요."}
  ],
  "sources": [
    {"title":"The Yield Curve as a Leading Indicator","url":"https://www.newyorkfed.org/research/capital_markets/ycfaq.html","publisher":"Federal Reserve Bank of New York","kind":"official","accessed":"2026-12-21"},
    {"title":"The Yield Curve as a Predictor of U.S. Recessions (Arturo Estrella, Frederic S. Mishkin), Current Issues in Economics and Finance 2(7), 1996","url":"https://www.newyorkfed.org/research/current_issues/ci2-7.html","publisher":"Federal Reserve Bank of New York","kind":"paper","accessed":"2026-12-21"},
    {"title":"H.15 Selected Interest Rates — Treasury constant maturities (daily)","url":"https://www.federalreserve.gov/releases/h15/","publisher":"Board of Governors of the Federal Reserve System","kind":"data","accessed":"2026-12-21"},
    {"title":"US Business Cycle Expansions and Contractions","url":"https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions","publisher":"National Bureau of Economic Research","kind":"data","accessed":"2026-12-21"},
    {"title":"Investments (Bodie, Kane, Marcus), Ch. 15 The Term Structure of Interest Rates","publisher":"McGraw-Hill","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"장단기 금리 역전, 경기 침체 신호"라는 기사를 보면, 무엇이 뒤집혔고 그게 왜 신호인지 궁금해지죠?

돈을 1년 빌려줄 때와 10년 빌려줄 때 받는 금리는 달라요. 그 차이에는 시장이 예상하는 앞으로의 금리, 곧 앞날의 경기와 물가가 담겨 있어요. 만기별 금리를 한 줄로 이어 보면, 수많은 투자자가 돈을 걸고 낸 "앞날 예상"을 한눈에 읽을 수 있어요.

## 이름부터 알고 가요

- **수익률 곡선(Yield Curve)**: 같은 발행자(보통 국채)의 만기별 금리를 가로축 만기, 세로축 금리로 이은 선이에요. **금리의 기간 구조(Term Structure of Interest Rates)**라고도 해요.
- **정상 곡선(Normal)**: 만기가 길수록 금리가 높은, 오른쪽 위로 오르는 모양이에요.
- **평탄(Flat)·역전(Inverted)**: 만기와 상관없이 금리가 비슷하면 평탄, 짧은 만기 금리가 더 높으면 역전이에요.
- **장단기 금리차(Term Spread)**: 장기 금리 − 단기 금리예요. 미국에서는 10년 − 3개월, 10년 − 2년을 많이 봐요.
- **기대 가설(Expectations Hypothesis)**: 장기 금리는 앞으로 이어질 단기 금리들을 복리로 평균한 값과 같다는 설명이에요.
- **기간 프리미엄(Term Premium)**: 돈이 오래 묶이는 위험(그사이 금리가 바뀔 위험)에 붙는 추가 보상이에요. 보통 만기가 길수록 커진다고 봐요.

비유하면 장기 금리는 **앞으로 탈 1년짜리 버스들의 요금을 미리 한꺼번에 낸 정기권**이에요. 앞으로 요금이 내릴 거라 보면 정기권이 지금 요금보다 싸지죠.

## 한 칸씩 따라가 봐요

기대 가설로 1·2·3년 금리를 만들어 봐요. 규칙은 이래요. **긴 만기 금리로 한 번에 굴린 결과 = 앞으로의 1년 금리들로 같은 햇수만큼 이어서 굴린 결과.** 예를 들어 (1 + 2년 금리)² = (1 + 올해 1년 금리) × (1 + 내년 1년 금리)예요. 여기에 기간 프리미엄을 만기 1년당 0.2%포인트(설명용 값) 더해요.

처음엔 시장이 1년 금리가 3%로 계속 갈 거라 봐요. 그 뒤 예상이 바뀌면 곡선이 어떻게 변하는지 따라가요.

::: sketch
```json
{"caption": "기대가 바뀌면 1·2·3년 금리 곡선이 평평해지다가 뒤집혀요 (기간 프리미엄 만기 1년당 0.2%p)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "정상 곡선", "add": [{"id": "ax", "type": "line", "x": 90, "y": 380, "x2": 560, "y2": 380}, {"id": "ay", "type": "line", "x": 90, "y": 380, "x2": 90, "y2": 120}, {"id": "m0", "type": "text", "x": 158, "y": 404, "label": "1년", "size": 18}, {"id": "m1", "type": "text", "x": 318, "y": 404, "label": "2년", "size": 18}, {"id": "m2", "type": "text", "x": 478, "y": 404, "label": "3년", "size": 18}, {"id": "mt", "type": "text", "x": 20, "y": 404, "label": "만기", "tone": "gray", "size": 18}, {"id": "r0", "type": "text", "x": 22, "y": 334.3, "label": "3.0%", "size": 18}, {"id": "r1", "type": "text", "x": 22, "y": 245, "label": "3.5%", "size": 18}, {"id": "r2", "type": "text", "x": 22, "y": 155.7, "label": "4.0%", "size": 18}, {"id": "tk0", "type": "line", "x": 84, "y": 334.3, "x2": 90, "y2": 334.3}, {"id": "tk1", "type": "line", "x": 84, "y": 245, "x2": 90, "y2": 245}, {"id": "tk2", "type": "line", "x": 84, "y": 155.7, "x2": 90, "y2": 155.7}, {"id": "head", "type": "text", "x": 20, "y": 30, "label": "동결 예상: 3% → 3% → 3%", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3년 − 1년 = +0.4%p", "tone": "red", "size": 20}, {"id": "np0", "type": "circle", "x": 170, "y": 334.3, "r": 7, "tone": "red", "fill": "solid"}, {"id": "nv0", "type": "text", "x": 182, "y": 316.3, "label": "3.0%", "tone": "red", "size": 18}, {"id": "np1", "type": "circle", "x": 330, "y": 298.6, "r": 7, "tone": "red", "fill": "solid"}, {"id": "nv1", "type": "text", "x": 342, "y": 280.6, "label": "3.2%", "tone": "red", "size": 18}, {"id": "np2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "nv2", "type": "text", "x": 502, "y": 244.9, "label": "3.4%", "tone": "red", "size": 18}, {"id": "ns0", "type": "line", "x": 170, "y": 334.3, "x2": 330, "y2": 298.6, "tone": "red"}, {"id": "ns1", "type": "line", "x": 330, "y": 298.6, "x2": 490, "y2": 262.9, "tone": "red"}], "note": "시장이 1년 금리가 3%로 계속 갈 거라 봐요. 기대만으로는 평평한데, 기간 프리미엄이 붙어 1·2·3년 금리가 **3.0 → 3.2 → 3.4%**로 올라가요. 오른쪽 위로 오르는 ==정상 곡선==이에요.", "guess": {"ask": "지금 올리고 나중엔 조금 내릴 거라 보면 곡선은?", "choices": ["더 가팔라져요", "평평해져요", "뒤집혀요"], "answer": ["평평해져요"]}}, {"title": "평탄해져요", "remove": ["nv0", "nv1", "nv2"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "올렸다가 조금 내림: 3.4 → 3.2 → 3.0%", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3년 − 1년 = +0.2%p", "tone": "red", "size": 20}, {"id": "np0", "type": "circle", "x": 170, "y": 334.3, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "np1", "type": "circle", "x": 330, "y": 298.6, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "np2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "ns0", "type": "line", "x": 170, "y": 334.3, "x2": 330, "y2": 298.6, "tone": "gray"}, {"id": "ns1", "type": "line", "x": 330, "y": 298.6, "x2": 490, "y2": 262.9, "tone": "gray"}, {"id": "fp0", "type": "circle", "x": 170, "y": 262.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "fv0", "type": "text", "x": 182, "y": 244.9, "label": "3.4%", "tone": "red", "size": 18}, {"id": "fp1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "red", "fill": "solid"}, {"id": "fv1", "type": "text", "x": 342, "y": 227, "label": "3.5%", "tone": "red", "size": 18}, {"id": "fp2", "type": "circle", "x": 490, "y": 227.1, "r": 7, "tone": "red", "fill": "solid"}, {"id": "fv2", "type": "text", "x": 502, "y": 209.1, "label": "3.6%", "tone": "red", "size": 18}, {"id": "fs0", "type": "line", "x": 170, "y": 262.9, "x2": 330, "y2": 245, "tone": "red"}, {"id": "fs1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 227.1, "tone": "red"}], "note": "중앙은행이 지금 금리를 올리고, 나중엔 조금 내릴 거라 봐요. 1년 금리가 3.4%로 뛰고 3년 금리는 3.6%예요. 3년 − 1년이 **+0.4 → +0.2%p**로 줄어 ==곡선이 평평해져요==.", "guess": {"ask": "4% → 3% → 2%로 크게 내릴 거라 보면?", "choices": ["정상", "평탄", "역전"], "answer": ["역전"]}}, {"title": "뒤집혀요", "remove": ["fv0", "fv1", "fv2"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "크게 내림: 4% → 3% → 2%", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3년 − 1년 = −0.6%p", "tone": "red", "size": 20}, {"id": "fp0", "type": "circle", "x": 170, "y": 262.9, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp2", "type": "circle", "x": 490, "y": 227.1, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fs0", "type": "line", "x": 170, "y": 262.9, "x2": 330, "y2": 245, "tone": "gray"}, {"id": "fs1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 227.1, "tone": "gray"}, {"id": "ip0", "type": "circle", "x": 170, "y": 155.7, "r": 7, "tone": "red", "fill": "solid"}, {"id": "iv0", "type": "text", "x": 182, "y": 137.7, "label": "4.0%", "tone": "red", "size": 18}, {"id": "ip1", "type": "circle", "x": 330, "y": 209.3, "r": 7, "tone": "red", "fill": "solid"}, {"id": "iv1", "type": "text", "x": 342, "y": 191.3, "label": "3.7%", "tone": "red", "size": 18}, {"id": "ip2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "iv2", "type": "text", "x": 502, "y": 244.9, "label": "3.4%", "tone": "red", "size": 18}, {"id": "is0", "type": "line", "x": 170, "y": 155.7, "x2": 330, "y2": 209.3, "tone": "red"}, {"id": "is1", "type": "line", "x": 330, "y": 209.3, "x2": 490, "y2": 262.9, "tone": "red"}], "note": "경기가 식어 1년 금리가 4% → 3% → 2%로 내릴 거라 봐요. 3년 금리(3.4%)가 1년 금리(4.0%)보다 낮아요. 3년 − 1년 **−0.6%p**, ==곡선이 뒤집혔어요==.", "guess": {"ask": "프리미엄을 빼면 3년 금리는?", "choices": ["3.0%", "3.4%", "3.8%"], "answer": ["3.0%"]}}, {"title": "프리미엄을 빼면", "remove": ["np0", "np1", "np2", "ns0", "ns1", "fp0", "fp1", "fp2", "fs0", "fs1", "iv0", "iv1", "iv2"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "크게 내림, 프리미엄을 빼면", "size": 20}, {"id": "spr", "type": "text", "x": 20, "y": 62, "label": "3년 − 1년 = −1.0%p", "tone": "blue", "size": 20}, {"id": "ep0", "type": "circle", "x": 170, "y": 155.7, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ev0", "type": "text", "x": 182, "y": 137.7, "label": "4.0%", "tone": "blue", "size": 18}, {"id": "ep1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ev1", "type": "text", "x": 272, "y": 265, "label": "3.5%", "tone": "blue", "size": 18}, {"id": "ep2", "type": "circle", "x": 490, "y": 334.3, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ev2", "type": "text", "x": 432, "y": 354.3, "label": "3.0%", "tone": "blue", "size": 18}, {"id": "es0", "type": "line", "x": 170, "y": 155.7, "x2": 330, "y2": 245, "tone": "blue"}, {"id": "es1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 334.3, "tone": "blue"}, {"id": "pa1", "type": "arrow", "x": 314, "y": 241, "x2": 314, "y2": 215.3, "tone": "red"}, {"id": "pa2", "type": "arrow", "x": 474, "y": 330.3, "x2": 474, "y2": 268.9, "tone": "red"}, {"id": "pt", "type": "text", "x": 20, "y": 94, "label": "빨간 선 = 파란 선 + 프리미엄(2년 +0.2, 3년 +0.4%p)", "tone": "red", "size": 18}], "note": "파란 선이 기대만으로 만든 곡선이에요(4.0 → 3.5 → 3.0%). 프리미엄 **+0.2, +0.4%p**를 얹어도 여전히 역전이에요. 역전은 ==프리미엄을 이길 만큼 큰 인하==를 예상한다는 뜻이에요."}, {"title": "세 곡선", "remove": ["spr", "ep0", "ev0", "ep1", "ev1", "ep2", "ev2", "es0", "es1", "pa1", "pa2", "pt"], "add": [{"id": "head", "type": "text", "x": 20, "y": 30, "label": "세 곡선 견주기", "size": 20}, {"id": "np0", "type": "circle", "x": 170, "y": 334.3, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "np1", "type": "circle", "x": 330, "y": 298.6, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "np2", "type": "circle", "x": 490, "y": 262.9, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "ns0", "type": "line", "x": 170, "y": 334.3, "x2": 330, "y2": 298.6, "tone": "blue"}, {"id": "ns1", "type": "line", "x": 330, "y": 298.6, "x2": 490, "y2": 262.9, "tone": "blue"}, {"id": "fp0", "type": "circle", "x": 170, "y": 262.9, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp1", "type": "circle", "x": 330, "y": 245, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fp2", "type": "circle", "x": 490, "y": 227.1, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "fs0", "type": "line", "x": 170, "y": 262.9, "x2": 330, "y2": 245, "tone": "gray"}, {"id": "fs1", "type": "line", "x": 330, "y": 245, "x2": 490, "y2": 227.1, "tone": "gray"}, {"id": "lg0", "type": "text", "x": 400, "y": 34, "label": "정상 +0.4%p", "tone": "blue", "size": 18}, {"id": "lg1", "type": "text", "x": 400, "y": 62, "label": "평탄 +0.2%p", "tone": "gray", "size": 18}, {"id": "lg2", "type": "text", "x": 400, "y": 90, "label": "역전 −0.6%p", "tone": "red", "size": 18}], "note": "같은 원리로 기대만 바꿨더니 정상 → 평탄 → 역전이 됐어요. 3년 − 1년이 ==+0.4 → +0.2 → −0.6%p==로 줄어들다 음수가 됐죠. 금리를 계속 올릴 거라 보면 반대로 가팔라져요(+1.4%p)."}]}
```
:::

빨간 선이 지금의 곡선, 회색 선이 앞 단계의 곡선이에요. 3년 금리 − 1년 금리가 양수면 정상, 0 근처면 평탄, 음수면 역전이에요.

```python
def curve(expected_1y, premium=0.2):
    out, growth = [], 1.0
    for n, r in enumerate(expected_1y, 1):
        growth *= 1 + r / 100                    # 1년짜리를 n번 이어 굴린 값
        y = (growth ** (1 / n) - 1) * 100        # 같은 결과를 내는 n년 금리(연)
        out.append(round(y + premium * (n - 1), 2))
    return out

for name, expected in [("동결 예상", [3, 3, 3]), ("올렸다가 조금 내림", [3.4, 3.2, 3.0]),
                       ("크게 내림", [4, 3, 2]), ("계속 올림", [2, 3, 4])]:
    c = curve(expected)
    print(f"{name} {expected}: {c}, 3년 - 1년 = {c[2] - c[0]:+.1f}%p")
print("크게 내림, 프리미엄 없이:", curve([4, 3, 2], premium=0))
```

실행 결과

```text
동결 예상 [3, 3, 3]: [3.0, 3.2, 3.4], 3년 - 1년 = +0.4%p
올렸다가 조금 내림 [3.4, 3.2, 3.0]: [3.4, 3.5, 3.6], 3년 - 1년 = +0.2%p
크게 내림 [4, 3, 2]: [4.0, 3.7, 3.4], 3년 - 1년 = -0.6%p
계속 올림 [2, 3, 4]: [2.0, 2.7, 3.4], 3년 - 1년 = +1.4%p
크게 내림, 프리미엄 없이: [4.0, 3.5, 3.0]
```

금리를 계속 올릴 거라 보면 곡선은 반대로 가팔라져요(+1.4%포인트). 역전은 "프리미엄을 이길 만큼 큰 인하를 예상한다"는 신호예요.

## 왜 이렇게 돼요?

1. 2년 동안 돈을 굴리는 방법은 "2년짜리 한 번"과 "1년짜리 두 번"이에요. 한쪽이 확실히 더 벌면 모두 그쪽으로 몰려 값이 조정되니까, 기대 수익이 같아지는 쪽으로 금리가 맞춰져요.
2. 그래서 장기 금리에는 앞으로의 단기 금리 예상이 들어 있어요.
3. 중앙은행은 경기가 나빠질 때 금리를 내려요. 시장이 큰 인하를 예상한다는 건 경기 둔화를 예상한다는 뜻이 돼요. 역전이 침체 신호로 읽히는 이유예요.

## 이 설명이 깔고 있는 가정

::: assume
기대 가설은 투자자가 만기와 상관없이 기대 수익만 보고, 기간 프리미엄이 작거나 일정하다고 가정해요. 실제 기간 프리미엄은 시기마다 크게 바뀌고 직접 보이지 않아서 모형으로 추정해요. 데이터는 예측력을 꽤 지지해요. Estrella와 Mishkin(1996)은 미국 10년 − 3개월 금리차가 2~6분기 뒤 경기 침체를 다른 금융·거시 지표보다 뚜렷하게 잘 예측했다고 보고했고, 뉴욕 연준은 지금도 이 금리차로 **12개월 뒤 미국 경기 침체 확률**을 계산해 공개해요. 다른 설명도 있어요. 중앙은행이 장기 채권을 대량으로 사거나(양적 완화) 연금·보험사가 장기 채권을 많이 사면 기간 프리미엄이 눌려 장기 금리가 낮아져요. 그러면 역전은 침체 예상보다 수급의 결과일 수 있어요.
:::

**2022~2024년 역전**: 연준 H.15 일별 국채 금리로 계산하면, 미국 10년 − 2년 금리차는 2022년 7월 6일부터 2024년 8월 26일까지, 10년 − 3개월 금리차는 2022년 10월 25일부터 2024년 12월 12일까지 이어서 음수였어요. 10년 − 3개월은 그 뒤 2025년 2월~10월에도 여러 번 다시 음수가 됐고, 2025년 10월 17일부터 양수예요. 역사적으로 긴 역전이었지만, 미국 경기 순환을 판정하는 전미경제연구소(NBER) 연표의 가장 최근 정점은 여전히 2020년 2월이에요(2026-12-21 확인). 아직 판정된 침체가 없어서 "역전이 늘 침체로 이어지진 않는다"는 반례 후보가 됐어요. 판정은 늦게 나오니 다시 확인해야 해요.

## 이럴 땐 조심해요

- **시점이 들쭉날쭉해요**: 역전과 침체 사이 간격이 일정하지 않아요. "역전되면 몇 달 뒤 침체" 같은 날짜 예측은 못 해요.
- **표본이 적어요**: 미국 침체는 수십 년에 몇 번뿐이라, 예측력 통계가 적은 사건에서 나왔어요.
- **나라마다 달라요**: 한국처럼 대외 요인이 큰 경제에서는 국내 금리차의 신호가 미국만큼 분명하다는 보장이 없어요. 한국 선행종합지수에는 장단기금리차가 구성 지표 하나로만 들어 있어요.
- **어느 두 만기를 쓰나요?**: 10년 − 2년과 10년 − 3개월은 역전의 시작과 끝이 달랐어요. 어떤 만기 조합인지 꼭 밝혀야 해요.

## 스스로 확인해 봐요

::: check
안 보고 계산해 보세요. 올해 1년 금리 5%, 내년 1년 금리 예상 3%면 기대 가설로 2년 금리는 대략 얼마이고, 곡선은 어떤 모양일까요?

(1.05 × 1.03)의 제곱근 − 1 ≈ 3.995%예요. 1년 금리 5%보다 낮으니 역전 곡선이에요.
:::

::: check
장단기 금리 역전이 경기 침체 신호로 읽히는 이유를 중앙은행의 행동과 이어서 내 말로 설명해 보세요.

장기 금리에는 앞으로의 단기 금리 예상이 들어 있어요. 장기 금리가 단기보다 낮다는 건 시장이 금리 인하를 예상한다는 뜻이고, 중앙은행은 보통 경기가 나빠질 때 금리를 내리니까 경기 둔화 예상으로 읽혀요.
:::

::: check
역전이 침체 예상이 아닌 다른 이유로 생길 수 있는 경우를 하나 대 보세요.

중앙은행의 양적 완화나 연금·보험사의 장기 채권 수요로 장기 채권 값이 올라(수익률이 내려) 기간 프리미엄이 작아지면, 경기 예상과 상관없이 곡선이 평평해지거나 뒤집힐 수 있어요.
:::
