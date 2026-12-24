---
{
  "title": "배당과 총수익",
  "titleEn": "Total Return · Price Return · Dividend Reinvestment",
  "summary": "가격 변화에 배당과 그 재투자까지 더한, 주주가 실제로 얻은 수익률이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["return","dividend","reinvestment"],
  "links": [
    {"to":"stocks/return-calculation","kind":"builds_on","reason":"총수익률도 '끝 가치 ÷ 처음 가치 − 1'로 구해요. 다만 끝 가치에 배당으로 늘어난 주식 수가 들어가요."},
    {"to":"stocks/dividend-yield-payout","kind":"builds_on","reason":"주당배당금이 주가의 몇 %인지(배당수익률)가 가격 수익률과 총수익률 사이 차이의 크기를 정해요."},
    {"to":"stocks/index-etf","kind":"then","reason":"지수에는 배당을 뺀 가격 지수와 배당을 재투자한 총수익 지수가 따로 있어서, 어느 지수와 견줬는지에 따라 펀드 성과 평가가 달라져요."},
    {"to":"stocks/stock-tax","kind":"then","reason":"배당에는 세금이 붙어 다시 투자할 수 있는 돈이 줄어요. 세후 총수익률을 계산하려면 주식 세금 규칙이 필요해요."},
    {"to":"economics/compound-present-value","kind":"related","reason":"받은 배당을 다시 투자하면 배당이 다음 배당을 낳는 복리 구조가 돼서, 기간이 길수록 가격 수익률과 총수익률의 차이가 벌어져요."}
  ],
  "sources": [
    {"title":"Index Mathematics Methodology (price return, total return, net total return indices)","url":"https://www.spglobal.com/spdji/en/methodology/article/index-mathematics-methodology","publisher":"S&P Dow Jones Indices","kind":"official","accessed":"2026-12-21"},
    {"title":"Investments (Bodie, Kane & Marcus), Ch. 5 Risk, Return, and the Historical Record","publisher":"McGraw Hill","kind":"book","accessed":"2026-12-21"},
    {"title":"Elton, Gruber & Blake, Marginal Stockholder Tax Effects and Ex-Dividend-Day Price Behavior: Evidence from Taxable versus Non-taxable Closed-End Funds (working paper, 2004) — abstract and introduction","url":"https://pages.stern.nyu.edu/~eelton/working_papers/tax_effects.pdf","publisher":"NYU Stern School of Business","kind":"paper","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

주가 그래프가 1년 동안 5% 올랐어요. 이 주식을 든 사람은 5%를 번 걸까요?

배당을 받았다면 더 벌었어요. 회사가 배당을 주면 그 돈만큼 회사 재산이 밖으로 나가서, 배당받을 권리가 사라지는 날(배당락) 주가는 대개 내려가요. 그래서 **가격만 보면 배당을 많이 주는 회사일수록 성과가 실제보다 나빠 보여요.** 주주가 실제로 얻은 건 가격 변화 + 받은 배당 + 그 배당을 다시 투자해 생긴 몫이에요. 이걸 따로 계산하지 않으면 배당주와 성장주, 가격 지수와 펀드 성과를 공정하게 견줄 수 없어요.

## 이름부터 알고 가요

- **가격 수익률(Price Return)**: 가격 변화만 본 수익률이에요.
- **총수익률(Total Return)**: 가격 변화에 배당과 그 재투자까지 더한 수익률이에요.
- **배당락(Ex-Dividend)**: 이날부터 산 사람은 이번 배당을 받지 못하는 기준이에요. 이론상 그만큼 주가가 내려가요.
- **배당 재투자(Dividend Reinvestment)**: 받은 배당으로 같은 주식을 다시 사는 거예요.
- **총수익 지수(Total Return Index)**: 지수에 든 종목의 배당을 재투자했다고 보고 계산한 지수예요. S&P 다우존스 지수의 계산 방법 문서는 가격 지수, 총수익 지수, 원천징수세(배당에서 미리 떼는 세금)를 뺀 순총수익 지수(Net Total Return)를 구분해요.

비유하면 사과나무예요. 나무 값이 조금 올랐고 해마다 사과도 땄어요. 나무 값만 보면 사과를 빼먹은 셈이죠. 딴 사과를 팔아 묘목을 더 사 두면 다음 해엔 사과가 더 열려요.

## 한 칸씩 따라가 봐요

예시용으로 지어낸 숫자예요(실제 종목이 아니에요). 30,000원에 100주를 샀어요. 주당 1,000원을 배당하고, 배당락 뒤 가격은 배당만큼 내려 29,000원이 된다고 **가정**해요. 1년 뒤 가격은 31,500원이에요.

::: sketch
```json
{"caption": "30,000원에 산 100주(가상): 배당락, 배당 재투자, 1년 뒤의 계좌", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "처음", "add": [{"id": "base", "type": "line", "x": 48, "y": 370, "x2": 200, "y2": 370}, {"id": "acl", "type": "text", "x": 106, "y": 394, "label": "계좌", "size": 18}, {"id": "stk", "type": "box", "x": 64, "y": 142.7, "w": 120, "h": 227.3, "tone": "blue", "fill": "hachure"}, {"id": "h0", "type": "text", "x": 260, "y": 70, "label": "주식 수", "size": 18}, {"id": "v0", "type": "text", "x": 420, "y": 70, "label": "100주", "size": 21}, {"id": "h1", "type": "text", "x": 260, "y": 114, "label": "가격", "size": 18}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "30,000원", "size": 21}, {"id": "h2", "type": "text", "x": 260, "y": 158, "label": "현금", "size": 18}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "0원", "size": 21}, {"id": "h3", "type": "text", "x": 260, "y": 202, "label": "계좌 가치", "size": 18}, {"id": "v3", "type": "text", "x": 420, "y": 202, "label": "3,000,000원", "size": 21}], "note": "30,000원에 100주를 샀어요. 계좌 가치는 **3,000,000원**이고 전부 주식이에요.", "guess": {"ask": "배당락 뒤 계좌 가치는?", "choices": ["2,900,000원", "3,000,000원", "3,100,000원"], "answer": ["3,000,000원"]}}, {"title": "배당락", "add": [{"id": "stk", "type": "box", "x": 64, "y": 150.3, "w": 120, "h": 219.7, "tone": "blue", "fill": "hachure"}, {"id": "cash", "type": "box", "x": 64, "y": 142.7, "w": 120, "h": 7.6, "tone": "yellow", "fill": "solid"}, {"id": "capl", "type": "text", "x": 106, "y": 126.7, "label": "현금", "size": 18}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "29,000원", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "100,000원", "tone": "red", "size": 21}], "note": "배당락일이에요. 주가가 배당만큼 내려 **29,000원**이 됐지만 1주에 1,000원씩, ==현금 100,000원==이 들어와요. 계좌 가치는 그대로 3,000,000원이에요.", "guess": {"ask": "100,000원으로 29,000원짜리를 사면 몇 주?", "choices": ["3.333주", "3.448주", "4주"], "answer": ["3.448주"]}}, {"title": "배당 재투자", "add": [{"id": "cash", "type": "box", "x": 64, "y": 142.7, "w": 120, "h": 7.6, "tone": "red", "fill": "solid"}, {"id": "capl", "type": "text", "x": 73.6, "y": 126.7, "label": "새로 산 주식", "tone": "red", "size": 18}, {"id": "v0", "type": "text", "x": 420, "y": 70, "label": "103.448주", "tone": "red", "size": 21}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "29,000원", "size": 21}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "0원", "tone": "red", "size": 21}], "note": "현금 100,000원으로 29,000원짜리를 다시 사면 **3.448주**가 늘어요. 주식은 ==103.448주==, 현금은 0이에요.", "guess": {"ask": "1년 뒤 31,500원이면 재투자한 총수익률은?", "choices": ["+5.00%", "+8.33%", "+8.62%"], "answer": ["+8.62%"]}}, {"title": "1년 뒤", "remove": ["cash", "capl"], "add": [{"id": "stk", "type": "box", "x": 64, "y": 123.1, "w": 120, "h": 246.9, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 420, "y": 70, "label": "103.448주", "size": 21}, {"id": "v1", "type": "text", "x": 420, "y": 114, "label": "31,500원", "tone": "red", "size": 21}, {"id": "v2", "type": "text", "x": 420, "y": 158, "label": "0원", "size": 21}, {"id": "v3", "type": "text", "x": 420, "y": 202, "label": "3,258,621원", "tone": "red", "size": 21}, {"id": "r0", "type": "text", "x": 260, "y": 268, "label": "가격 수익률 +5.00%", "size": 20}, {"id": "r1", "type": "text", "x": 260, "y": 306, "label": "배당 포함(재투자 X) +8.33%", "size": 20}, {"id": "r2", "type": "text", "x": 260, "y": 344, "label": "총수익률(재투자) +8.62%", "tone": "red", "size": 20}], "note": "1년 뒤 가격이 **31,500원**이에요. 가격만 보면 +5.00%, 배당을 현금으로 들고 있었다면 +8.33%, 재투자했다면 ==+8.62%==예요.", "guess": {"ask": "10년 뒤 총수익은 가격만보다 얼마나 클까요?", "choices": ["거의 같아요", "조금 커요", "훨씬 커요"], "answer": ["훨씬 커요"]}}, {"title": "10년이면", "remove": ["acl", "stk", "h0", "v0", "h1", "v1", "h2", "v2", "h3", "v3", "r0", "r1", "r2"], "add": [{"id": "base", "type": "line", "x": 40, "y": 370, "x2": 360, "y2": 370, "tone": "mute"}, {"id": "tenh", "type": "text", "x": 40, "y": 44, "label": "10년 뒤 (가격 +5%, 배당 3% 재투자 가정)", "size": 19}, {"id": "tb0", "type": "box", "x": 70, "y": 184, "w": 110, "h": 186, "tone": "blue", "fill": "hachure"}, {"id": "tv0", "type": "text", "x": 80.8, "y": 166, "label": "+62.89%", "tone": "blue", "size": 21}, {"id": "tl0", "type": "text", "x": 98, "y": 394, "label": "가격만", "size": 18}, {"id": "tb1", "type": "box", "x": 220, "y": 120, "w": 110, "h": 250, "tone": "red", "fill": "hachure"}, {"id": "tv1", "type": "text", "x": 224.3, "y": 102, "label": "+118.91%", "tone": "red", "size": 21}, {"id": "tl1", "type": "text", "x": 248, "y": 394, "label": "총수익", "size": 18}, {"id": "one", "type": "line", "x": 50, "y": 255.8, "x2": 350, "y2": 255.8, "tone": "mute"}, {"id": "onel", "type": "text", "x": 372, "y": 255.8, "label": "처음 = 1", "tone": "mute", "size": 18}], "note": "가격이 해마다 5% 오르고 배당 3%를 해마다 재투자한다고 가정하면, 10년 뒤 가격만은 **+62.89%**, 총수익은 ==+118.91%==예요. 배당이 다음 배당을 낳아서 차이가 벌어져요."}]}
```
:::

왼쪽 막대는 계좌 전체 가치예요. 파란색은 주식, 노란색은 손에 든 현금이고, 빨간색이 이번 단계에서 바뀐 곳이에요.

```python
shares = 100.0          # 처음 산 주식 수
buy = 30_000            # 매수 가격 (원)
dps = 1_000             # 주당 배당금 (원, 세전)
ex_price = 29_000       # 배당락 뒤 가격 (가정: 배당만큼 내려감)
end = 31_500            # 1년 뒤 가격

start_value = shares * buy
cash = shares * dps                       # 받은 배당금
price_ret = end / buy - 1
no_reinvest = (shares * end + cash) / start_value - 1
shares_after = shares + cash / ex_price   # 배당으로 배당락 가격에 다시 삼 (소수 주 허용)
reinvest = shares_after * end / start_value - 1
print(f"가격 수익률            {price_ret:+.2%}")
print(f"배당 포함 (재투자 없음) {no_reinvest:+.2%}")
print(f"배당 재투자 후 주식 수   {shares_after:.3f}")
print(f"총수익률 (재투자)       {reinvest:+.2%}")
```

실행 결과

```text
가격 수익률            +5.00%
배당 포함 (재투자 없음) +8.33%
배당 재투자 후 주식 수   103.448
총수익률 (재투자)       +8.62%
```

재투자한 쪽이 0.29%포인트 높아요. 배당으로 산 3.448주도 29,000원에서 31,500원으로 올랐기 때문이에요. 한 해엔 작아도 해마다 되풀이되면 커져요. 가격이 해마다 5% 오르고, 배당 3%를 해마다 재투자한다고 가정해 10년을 돌려 봐요.

```python
price_only, total = 1.0, 1.0
for year in range(10):
    price_only *= 1.05            # 가격만 5%
    total *= 1.05 * 1.03          # 가격 5%에 재투자한 배당 3%
print(f"10년 가격 수익률 {price_only - 1:+.2%}")
print(f"10년 총수익률   {total - 1:+.2%}")
```

실행 결과

```text
10년 가격 수익률 +62.89%
10년 총수익률   +118.91%
```

## 왜 이렇게 돼요?

1. 배당락에 주가가 1,000원 내려가도 100,000원이 현금으로 들어와서 계좌 가치는 그대로예요.
2. 그 현금으로 주식을 더 사면, 늘어난 주식도 다음 가격 변화를 함께 받아요.
3. 그래서 배당이 다음 배당과 다음 상승을 낳는 복리가 되고, 기간이 길수록 가격 수익률과의 차이가 벌어져요.

::: assume
**가정**: 배당락에 주가가 배당만큼 정확히 내려가고, 세금과 수수료는 0이며, 3.448주처럼 소수 주도 살 수 있다고 뒀어요. 10년 계산은 가격 5%, 배당 3%가 해마다 똑같다고 둔 장난감 경로예요.

**실제 자료와 맞나요?** 엘턴·그루버·블레이크(Elton, Gruber & Blake)의 논문은 배당락일 주가를 다룬 연구가 거의 모두 "주가가 배당보다 덜 내려간다"는 결과를 얻었다고 정리해요. 이 차이는 재투자 단가를 조금 바꿀 뿐이고, "가격만 보면 배당을 빠뜨린다"는 결론은 그대로예요.

**다른 설명**: 같은 논문은 덜 내려가는 이유를 두고, 배당에 붙는 세금 때문이라는 설명과 거래가 이뤄지는 방식(시장 미시구조, market microstructure) 때문이라는 설명이 맞서 있다고 소개해요.
:::

## 이럴 땐 조심해요

- **세금**: 배당에는 세금이 붙어 재투자할 돈이 줄어요. 세율은 바뀌니 주식 세금 페이지에서 기준일을 확인해요. 원천징수세를 뺀 순총수익 지수가 따로 있는 이유예요.
- **소수 주**: 위 계산은 3.448주처럼 소수 주를 허용했어요. 실제로는 정수 주만 살 수 있는 경우가 많아 남는 현금이 생겨요.
- **견주는 대상 맞추기**: 배당을 재투자하는 펀드를 가격 지수와 견주면 펀드가 유리해 보여요. 총수익률은 총수익 지수와 견줘야 해요.
- **배당락 하루의 가격**: 그날 주가는 배당 말고도 수많은 이유로 움직여요. "배당만큼 내려간다"는 평균적인 기대일 뿐이에요.

## 스스로 확인해 봐요

::: check
배당을 많이 주는 회사의 주가 차트가 오랫동안 옆으로 기었어요. "이 회사 주주는 돈을 못 벌었다"는 결론이 왜 성급할까요?

배당락 때마다 배당만큼 가격이 내려가서 가격 차트에는 배당이 보이지 않아요. 받은 배당과 재투자 효과를 더한 총수익률은 플러스일 수 있어요.
:::

::: check
안 보고 위 예시의 총수익률(재투자)을 다시 계산해 보세요. 어떤 순서로 상태가 바뀌나요?

배당락에 현금 100,000원이 생기고 → 29,000원에 3.448주를 더 사 주식이 103.448주가 되고 → 1년 뒤 31,500원을 곱한 약 3,258,621원을 처음 3,000,000원으로 나누면 약 +8.62%예요.
:::

::: check
가격 수익률과 총수익률의 차이가 기간이 길수록 벌어지는 까닭을 내 말로 설명해 보세요.

재투자한 배당으로 늘어난 주식이 그다음 배당과 가격 상승까지 받아요. 이 효과가 해마다 곱해져서, 10년 예시에서는 +62.89%와 +118.91%로 벌어져요.
:::
