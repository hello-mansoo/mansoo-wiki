---
{
  "title": "구매력 평가와 빅맥 지수",
  "titleEn": "Purchasing Power Parity · Big Mac Index",
  "summary": "같은 물건은 어디서나 같은 값이어야 한다는 규칙으로 '적정 환율'을 구해 봐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["fx","ppp","big-mac","inflation"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-08-31",
  "links": [
    {"to":"fx/fx-quote","kind":"builds_on","reason":"구매력 평가 환율도 '1달러의 원화 가격'으로 적어요. 실제 환율이 그보다 높으면 원화가 저평가됐다고 읽는 방향이 환율 표기에서 나와요."},
    {"to":"economics/inflation-cpi","kind":"builds_on","reason":"상대 구매력 평가는 두 나라 물가 상승률의 차이만큼 환율이 움직인다고 봐요. 소비자물가지수로 물가 상승률을 재는 법을 알아야 그 예측을 계산할 수 있어요."},
    {"to":"fx/rate-differential","kind":"contrasts","reason":"금리 차와 자본 이동은 며칠·몇 달 단위로 움직이는 투자 자금을 보고, 구매력 평가는 수년에 걸친 물건 값의 차이를 봐요. 둘이 반대 방향을 가리킬 때가 많아요."},
    {"to":"data-db/sampling-bias","kind":"related","reason":"햄버거 한 가지로 나라 전체 물가를 대표하게 하면 표본 편향이 생겨요. 빅맥 값에는 교역되지 않는 임대료·인건비가 크게 섞여 있기 때문이에요."}
  ],
  "sources": [
    {"title":"The Economist Big Mac index — source data (output-data/big-mac-raw-index.csv, July 2026 update)","url":"https://github.com/TheEconomist/big-mac-data","publisher":"The Economist","kind":"data","accessed":"2026-12-21"},
    {"title":"Rogoff, K. (1996). The Purchasing Power Parity Puzzle. Journal of Economic Literature, 34(2), 647–668","kind":"paper","accessed":"2026-12-21"},
    {"title":"Cashin, P., & McDermott, C. J. (2003). An Unbiased Appraisal of Purchasing Power Parity. IMF Staff Papers, 50(3)","url":"https://imf.org/external/pubs/ft/staffp/2003/03/pdf/cashin.pdf","publisher":"International Monetary Fund","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"원화가 싸다(저평가)", "비싸다(고평가)"는 말, 무엇과 견줘서 하는 걸까요?

그렇게 말하려면 비교할 기준 환율이 있어야 해요. 구매력 평가는 그 기준을 **물건 값**에서 찾아요. 같은 물건이 두 나라에서 같은 값이 되게 하는 환율을 '적정' 값으로 보는 거예요. 빅맥 지수는 이 생각을 햄버거 하나로 쉽게 보여 줘요. 다만 이 기준이 몇 달 단위의 환율은 거의 설명하지 못한다는 것도 함께 알아야 잘못 쓰지 않아요.

## 이름부터 알고 가요

- **일물일가 법칙(Law of One Price)**: 운송비와 관세가 없으면 같은 물건은 어느 나라에서나 같은 값(같은 통화로 쟀을 때)이어야 한다는 규칙이에요. 싸게 사서 비싸게 파는 거래가 차이를 메운다는 논리예요.
- **절대 구매력 평가(Absolute Purchasing Power Parity, PPP)**: 물가 수준 전체에 일물일가를 적용하는 모델이에요. PPP 환율 = 한국 물가 ÷ 미국 물가로 봐요.
- **상대 구매력 평가(Relative PPP)**: 수준이 아니라 **변화**에 적용해요. 환율 변화율 ≈ 두 나라 물가 상승률의 차이로 봐요.
- **빅맥 지수(Big Mac Index)**: The Economist가 해마다 두 번(1월·7월 자료) 내는 지수예요. 맥도날드 빅맥 하나의 나라별 가격으로 PPP 환율을 계산해요.
- **반감기(Half-life)**: PPP에서 벗어난 차이가 절반으로 줄어드는 데 걸리는 시간이에요.

비유하면 해외 직구 비교예요. 같은 운동화가 한국에서 훨씬 싸다면 누군가 한국에서 사서 미국에 팔 거고, 그러면 값 차이가 줄어들겠죠? 일물일가는 이 '차익 거래'가 값을 맞춘다고 봐요.

## 한 칸씩 따라가 봐요

The Economist 원자료의 2026-07-01 한국·미국 행을 써요. 처음 상태는 한국 빅맥 5,700원, 미국 빅맥 6.22달러, 실제 환율 1,485.9원이에요. 마지막 예측에 쓰는 물가 상승률(한국 2%, 미국 3%)은 지어낸 값이에요.

::: sketch
```json
{"caption": "빅맥 하나를 달러로 바꿔 견주고, PPP 환율과 실제 환율, 그리고 실제 기록까지", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "두 나라의 빅맥", "add": [{"id": "rate", "type": "text", "x": 30, "y": 30, "label": "실제 환율: 1달러 = 1,485.9원", "tone": "mute", "size": 19}, {"id": "bK", "type": "box", "x": 120, "y": 150, "w": 150, "h": 70, "label": "5,700원", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "bU", "type": "box", "x": 360, "y": 150, "w": 150, "h": 70, "label": "6.22달러", "tone": "yellow", "fill": "hachure", "size": 22}, {"id": "qq", "type": "text", "x": 304, "y": 186, "label": "≠", "tone": "red", "size": 30}, {"id": "qt", "type": "text", "x": 255.2, "y": 250, "label": "단위가 달라요", "tone": "red", "size": 19}, {"id": "sep", "type": "line", "x": 20, "y": 352, "x2": 620, "y2": 352, "tone": "mute"}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "한국 5,700원, 미국 6.22달러", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "원과 달러는 그대로 견줄 수 없어요", "size": 19}], "note": "2026년 7월 한국 빅맥은 **5,700원**, 미국 빅맥은 **6.22달러**예요. 원과 달러는 단위가 달라서 이대로는 어느 쪽이 싼지 알 수 없어요.", "guess": {"ask": "실제 환율로 바꾸면 한국 빅맥은 몇 달러일까요?", "choices": ["3.84달러", "5.70달러", "6.22달러"], "answer": ["3.84달러"]}}, {"title": "달러로 바꾸기", "remove": ["qq", "qt"], "add": [{"id": "base", "type": "line", "x": 60, "y": 320, "x2": 580, "y2": 320, "tone": "mute"}, {"id": "bK", "type": "box", "x": 120, "y": 184.3, "w": 150, "h": 135.7, "label": "3.84달러", "tone": "red", "fill": "hachure", "size": 22}, {"id": "bU", "type": "box", "x": 360, "y": 100, "w": 150, "h": 220, "label": "6.22달러", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "capK", "type": "text", "x": 154.2, "y": 338, "label": "한국 빅맥", "size": 19}, {"id": "capU", "type": "text", "x": 394.1, "y": 338, "label": "미국 빅맥", "size": 19}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "5,700 ÷ 1,485.9 = 3.84달러", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "이제 둘 다 달러예요", "tone": "red", "size": 19}], "note": "실제 환율 1,485.9원으로 한국 빅맥을 달러로 바꾸면 5,700 ÷ 1,485.9 = ==3.84달러==예요. 막대 높이는 달러 값에 비례해요.", "guess": {"ask": "빅맥 기준으로 원화는?", "choices": ["고평가", "딱 맞음", "저평가"], "answer": ["저평가"]}}, {"title": "얼마나 싼가", "add": [{"id": "gl", "type": "line", "x": 183, "y": 100, "x2": 360, "y2": 100, "tone": "red"}, {"id": "ga", "type": "arrow", "x": 195, "y": 100, "x2": 195, "y2": 180.3, "tone": "red"}, {"id": "gt", "type": "text", "x": 205, "y": 142.2, "label": "−38.3%", "tone": "red", "size": 22}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "3.84 ÷ 6.22 − 1 = −38.3%", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "빅맥 기준 원화 저평가", "tone": "red", "size": 19}], "note": "한국 빅맥이 미국보다 3.84 ÷ 6.22 − 1 = **−38.3%** 싸요. 빅맥 기준으로 보면 ==원화가 저평가==돼 있다는 뜻이에요.", "guess": {"ask": "두 빅맥 값을 같게 만드는 환율은?", "choices": ["916.4원", "1,485.9원", "5,700원"], "answer": ["916.4원"]}}, {"title": "PPP 환율", "remove": ["base", "bK", "bU", "capK", "capU", "gl", "ga", "gt"], "add": [{"id": "nl", "type": "arrow", "x": 50, "y": 220, "x2": 596, "y2": 220, "tone": "mute"}, {"id": "nt800", "type": "text", "x": 40, "y": 248, "label": "800", "tone": "mute", "size": 18}, {"id": "nt1200", "type": "text", "x": 300, "y": 248, "label": "1,200", "tone": "mute", "size": 18}, {"id": "nt1600", "type": "text", "x": 560, "y": 248, "label": "1,600", "tone": "mute", "size": 18}, {"id": "nk800", "type": "line", "x": 60, "y": 212, "x2": 60, "y2": 228, "tone": "mute"}, {"id": "nk1200", "type": "line", "x": 320, "y": 212, "x2": 320, "y2": 228, "tone": "mute"}, {"id": "nk1600", "type": "line", "x": 580, "y": 212, "x2": 580, "y2": 228, "tone": "mute"}, {"id": "np", "type": "circle", "x": 135.7, "y": 220, "r": 8, "tone": "blue", "fill": "solid"}, {"id": "npt", "type": "text", "x": 95.7, "y": 180, "label": "빅맥 PPP 916.4원", "tone": "blue", "size": 20}, {"id": "nf", "type": "circle", "x": 505.8, "y": 220, "r": 8, "tone": "red", "fill": "solid"}, {"id": "nft", "type": "text", "x": 355.8, "y": 180, "label": "실제 1,485.9원", "tone": "red", "size": 20}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "5,700 ÷ 6.22 = 916.4원", "tone": "blue", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "빅맥 값을 같게 만드는 환율", "tone": "blue", "size": 19}], "note": "두 빅맥 값을 같게 만드는 환율은 5,700 ÷ 6.22 = **916.4원**이에요. 이게 빅맥 PPP 환율이고, 실제 환율 1,485.9원은 ==그보다 훨씬 위==에 있어요.", "guess": {"ask": "한국 물가 2%, 미국 3% 상승이면 상대 PPP 환율은?", "choices": ["올라요", "그대로예요", "내려요"], "answer": ["내려요"]}}, {"title": "상대 PPP 3년", "remove": ["nl", "nt800", "nt1200", "nt1600", "nk800", "nk1200", "nk1600", "np", "npt", "nf", "nft"], "add": [{"id": "pax", "type": "arrow", "x": 70, "y": 300, "x2": 590, "y2": 300, "tone": "mute"}, {"id": "pp0", "type": "circle", "x": 110, "y": 128, "r": 7, "fill": "solid"}, {"id": "pv0", "type": "text", "x": 76, "y": 102, "label": "1,485.9", "size": 19}, {"id": "py0", "type": "text", "x": 86, "y": 322, "label": "지금", "tone": "mute", "size": 18}, {"id": "pp1", "type": "circle", "x": 250, "y": 172.4, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "pv1", "type": "text", "x": 216, "y": 146.4, "label": "1,471.5", "tone": "blue", "size": 19}, {"id": "py1", "type": "text", "x": 226, "y": 322, "label": "1년 뒤", "tone": "mute", "size": 18}, {"id": "ps1", "type": "line", "x": 118, "y": 128, "x2": 242, "y2": 172.4, "tone": "blue"}, {"id": "pp2", "type": "circle", "x": 390, "y": 216.3, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "pv2", "type": "text", "x": 356, "y": 190.3, "label": "1,457.2", "tone": "blue", "size": 19}, {"id": "py2", "type": "text", "x": 366, "y": 322, "label": "2년 뒤", "tone": "mute", "size": 18}, {"id": "ps2", "type": "line", "x": 258, "y": 172.4, "x2": 382, "y2": 216.3, "tone": "blue"}, {"id": "pp3", "type": "circle", "x": 530, "y": 259.9, "r": 7, "tone": "red", "fill": "solid"}, {"id": "pv3", "type": "text", "x": 496, "y": 233.9, "label": "1,443.0", "tone": "red", "size": 19}, {"id": "py3", "type": "text", "x": 506, "y": 322, "label": "3년 뒤", "tone": "mute", "size": 18}, {"id": "ps3", "type": "line", "x": 398, "y": 216.3, "x2": 522, "y2": 259.9, "tone": "blue"}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "해마다 × 1.02 ÷ 1.03 (물가: 한국 2%, 미국 3%, 지어낸 값)", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "3년 뒤 예측 1,443.0원", "tone": "red", "size": 19}], "note": "상대 PPP로 예측하면, 한국 물가가 덜 오르는 만큼 환율이 해마다 내려가요. 1,471.5 → 1,457.2 → ==1,443.0원==이에요. 예측일 뿐이에요.", "guess": {"ask": "실제로 2021~2026년 저평가는 어땠을까요?", "choices": ["줄었어요", "그대로였어요", "커졌어요"], "answer": ["커졌어요"]}}, {"title": "실제 기록", "remove": ["rate", "pax", "pp0", "pv0", "py0", "pp1", "pv1", "py1", "ps1", "pp2", "pv2", "py2", "ps2", "pp3", "pv3", "py3", "ps3"], "add": [{"id": "hh", "type": "text", "x": 30, "y": 34, "label": "원화 평가(달러 기준, %)", "tone": "mute", "size": 18}, {"id": "h0", "type": "line", "x": 60, "y": 100, "x2": 590, "y2": 100, "tone": "mute"}, {"id": "hb0", "type": "box", "x": 90, "y": 100, "w": 90, "h": 80.5, "tone": "blue", "fill": "hachure"}, {"id": "hv0", "type": "text", "x": 102, "y": 200.5, "label": "−16.1", "tone": "blue", "size": 20}, {"id": "hd0", "type": "text", "x": 96, "y": 80, "label": "2021-01", "tone": "mute", "size": 18}, {"id": "hb1", "type": "box", "x": 220, "y": 100, "w": 90, "h": 134.5, "tone": "blue", "fill": "hachure"}, {"id": "hv1", "type": "text", "x": 232, "y": 254.5, "label": "−26.9", "tone": "blue", "size": 20}, {"id": "hd1", "type": "text", "x": 226, "y": 80, "label": "2023-07", "tone": "mute", "size": 18}, {"id": "hb2", "type": "box", "x": 350, "y": 100, "w": 90, "h": 168.5, "tone": "blue", "fill": "hachure"}, {"id": "hv2", "type": "text", "x": 362, "y": 288.5, "label": "−33.7", "tone": "blue", "size": 20}, {"id": "hd2", "type": "text", "x": 356, "y": 80, "label": "2025-07", "tone": "mute", "size": 18}, {"id": "hb3", "type": "box", "x": 480, "y": 100, "w": 90, "h": 191.5, "tone": "red", "fill": "hachure"}, {"id": "hv3", "type": "text", "x": 492, "y": 311.5, "label": "−38.3", "tone": "red", "size": 20}, {"id": "hd3", "type": "text", "x": 486, "y": 80, "label": "2026-07", "tone": "mute", "size": 18}, {"id": "c1", "type": "text", "x": 30, "y": 382, "label": "The Economist 원자료: 저평가가 5년 넘게 커졌어요", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 30, "y": 418, "label": "PPP 쪽으로 빨리 돌아오지 않아요", "tone": "red", "size": 19}], "note": "실제 기록은 반대였어요. 한국의 빅맥 평가는 −16.1% → −26.9% → −33.7% → **−38.3%**. 저평가가 5년 넘게 ==오히려 커졌어요==. PPP는 짧은 기간의 환율을 거의 설명하지 못해요."}]}
```
:::

앞의 세 장은 두 빅맥을 같은 단위(달러)로 바꿔 견줘요. 넷째 장은 PPP 환율과 실제 환율을 한 줄 위에, 다섯째 장은 상대 PPP의 3년 예측을, 마지막 장은 The Economist 원자료의 실제 기록을 보여 줘요.

```python
# The Economist 빅맥 지수 원자료 2026-07-01 행(한국·미국)
kr_won, us_usd, fx = 5700, 6.22, 1485.9      # 한국 가격(원), 미국 가격(달러), 실제 환율

ppp = kr_won / us_usd                        # 빅맥 값을 같게 만드는 환율
kr_in_usd = kr_won / fx                      # 실제 환율로 바꾼 한국 빅맥 값
print(f"빅맥 PPP 환율: {ppp:,.1f}원")
print(f"한국 빅맥의 달러 값: {kr_in_usd:.2f}달러")
print(f"원화 고평가(+)/저평가(-): {kr_in_usd / us_usd - 1:+.1%}")

# 상대 PPP: 물가 상승률 차이만큼 환율이 움직인다는 모델 (지어낸 물가 상승률)
pi_kr, pi_us = 0.02, 0.03
s = fx
for year in range(1, 4):
    s *= (1 + pi_kr) / (1 + pi_us)
    print(f"{year}년 뒤 상대 PPP 예측 환율: {s:,.1f}원")
```

실행 결과

```text
빅맥 PPP 환율: 916.4원
한국 빅맥의 달러 값: 3.84달러
원화 고평가(+)/저평가(-): -38.3%
1년 뒤 상대 PPP 예측 환율: 1,471.5원
2년 뒤 상대 PPP 예측 환율: 1,457.2원
3년 뒤 상대 PPP 예측 환율: 1,443.0원
```

읽는 법: 실제 환율(1,485.9원)이 PPP 환율(916.4원)보다 훨씬 높아요. 1달러로 한국에서 빅맥을 더 많이 살 수 있으니, 빅맥 기준으로 원화는 싸게 평가돼 있어요. 상대 PPP는 물가가 덜 오르는 나라의 통화가 서서히 강해진다고 예측해요.

## 이 설명이 깔고 있는 가정

::: assume
구매력 평가는 물건을 나라 사이에 마음대로 옮겨 팔 수 있고(운송비·관세·규제가 작고), 차익 거래가 값 차이를 메운다고 가정해요. 빅맥처럼 임대료와 인건비가 크게 섞인 물건에는 이 가정이 약해요.
:::

- **데이터: 차이가 몇 년째 줄지 않아요.** 같은 원자료에서 한국의 달러 기준 평가는 2021-01 −16.1%, 2023-07 −26.9%, 2025-07 −33.7%, 2026-07 −38.3%였어요. 빅맥 기준 저평가가 5년 넘게 오히려 커졌어요. PPP가 짧은 기간 환율을 끌어당긴다면 보기 어려운 모습이에요.
- **연구**: Rogoff(1996)는 PPP에서 벗어난 실질 환율이 되돌아오는 속도가 매우 느리다는 '구매력 평가 퍼즐'을 정리했어요. IMF Staff Papers의 Cashin & McDermott(2003)는 그 합의된 반감기를 "3~5년"으로 요약해요. 길게 보면 어느 정도 되돌아오지만, 몇 달·몇 년 안의 환율 예측 도구로는 약하다는 뜻이에요.
- **다른 설명**: ① 빅맥 값에는 교역되지 않는 임대료·인건비가 크게 들어 있어서 일물일가가 성립할 이유가 약해요. ② 소득이 낮은 나라일수록 이런 비교역재가 싸서 통화가 '저평가'로 보이는 경향이 있어요(발라사-새뮤얼슨 효과, Balassa–Samuelson Effect). The Economist도 이 점을 고려해 1인당 GDP로 조정한 지수를 따로 내요. ③ 짧은 기간의 환율은 자본 이동과 위험 회피가 크게 움직여요.

## 이럴 땐 조심해요

- **물건 하나는 물가 전체가 아니에요.** 빅맥 가격 정책이나 세금이 바뀌면 지수가 움직여요. 2026년 7월 한국 가격이 5,500원에서 5,700원으로 오른 것도 그런 예예요.
- **교역되지 않는 서비스가 있어요.** 미용실, 집세처럼 나라 사이에 옮길 수 없는 것은 차익 거래로 값이 맞춰지지 않아요.
- **관세·운송비·규제가 막아요.** 일물일가의 '차이를 메우는 거래'를 막는 마찰이 클수록 PPP는 덜 맞아요.
- **저평가가 곧 오른다는 뜻은 아니에요.** 반감기가 몇 년이라, 저평가 신호로 환율 방향에 거는 건 위험해요.

## 스스로 확인해 봐요

::: check
한국 빅맥이 6,000원, 미국이 6달러, 실제 환율이 1,400원이면 빅맥 PPP 환율과 원화 평가는 어떻게 될까요?

PPP 환율은 1,000원이에요. 한국 빅맥의 달러 값은 6,000 ÷ 1,400 ≈ 4.29달러로 미국보다 약 28.6% 싸니까 원화 저평가예요.
:::

::: check
상대 PPP에서 한국 물가가 미국보다 빨리 오르면, 원/달러 숫자는 어느 쪽으로 움직인다고 예측할까요?

오른다고(원화 약세) 예측해요. 원화의 구매력이 더 빨리 줄기 때문이에요.
:::

::: check
빅맥 기준 저평가가 5년 넘게 커진 사실을 PPP 모델 안에서 하나, 모델 밖에서 하나 설명해 보세요.

모델 안: 되돌아오는 반감기가 3~5년이라 5년이 충분히 긴 시간이 아닐 수 있어요. 모델 밖: 빅맥 값의 상당 부분이 비교역 서비스 비용이라 일물일가가 성립할 이유가 약하고, 짧은 기간의 환율은 자본 이동이 주로 움직여요.
:::
