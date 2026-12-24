---
{
  "title": "PSR (주가매출비율)",
  "titleEn": "Price-to-Sales Ratio (P/S, PSR)",
  "summary": "시가총액 ÷ 매출액이에요. 매출 1원을 몇 원에 사는지 보여 줘요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["valuation","multiple","revenue"],
  "links": [
    {"to":"stocks/market-cap","kind":"builds_on","reason":"PSR의 분자가 시가총액이에요. 주가 × 주식 수로 회사 전체 값을 먼저 구해야 매출과 같은 단위로 나눌 수 있어요."},
    {"to":"stocks/per","kind":"contrasts","reason":"PSR과 PER은 분자가 같고 분모만 매출과 순이익으로 달라요. 그래서 PSR = PER × 순이익률이라는 식으로 두 지표가 이어져요."},
    {"to":"stocks/financial-statements","kind":"builds_on","reason":"매출액은 손익계산서 맨 윗줄이고 순이익은 맨 아랫줄이에요. 두 줄 사이에서 비용이 얼마나 빠지는지가 PSR을 읽는 열쇠라서 손익계산서를 먼저 알아야 해요."},
    {"to":"stocks/ev-ebitda","kind":"then","reason":"매출은 주주 돈과 빌린 돈이 함께 만들어요. 분자를 시가총액 대신 기업가치(EV)로 바꾸면 빚이 많고 적은 차이를 걸러 낼 수 있어요."}
  ],
  "sources": [
    {"title":"Investment Valuation, 3rd ed. (Aswath Damodaran) — Revenue Multiples","publisher":"Wiley","kind":"book","accessed":"2026-12-21"},
    {"title":"IFRS 15 Revenue from Contracts with Customers","url":"https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/","publisher":"IFRS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Price and Value to Sales Ratios and Margins by Industry Sector (US), data as of January 2026","url":"https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/psdata.html","publisher":"Aswath Damodaran, NYU Stern","kind":"data","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

올해도 적자인 회사예요. PER은 계산조차 안 되는데, 이 회사 주가는 비싼 걸까요?

PER은 순이익으로 나눠요. 적자 회사는 순이익이 음수라 PER이 의미가 없고, 이익이 해마다 크게 흔들리는 회사는 PER도 같이 흔들려요. 매출은 거의 언제나 양수이고, 일회성 이익이나 감가상각 방식 같은 회계 선택의 영향을 덜 받아요. 그래서 "매출 1원어치를 지금 몇 원에 사고 있나"를 보는 주가매출비율(PSR)을 써요. 대신 매출이 이익으로 얼마나 바뀌는지(순이익률)를 함께 보지 않으면 잘못 읽어요.

## 이름부터 알고 가요

- **매출액(Revenue, Sales)**: 회사가 물건·서비스를 팔고 받은 돈의 합계예요. 손익계산서 맨 윗줄이죠.
- **시가총액(Market Capitalization)**: 주가 × 주식 수예요. 시장이 매긴 주주 몫 전체의 값이에요.
- **주당매출액(Sales Per Share, SPS)**: 매출액 ÷ 주식 수예요.
- **주가매출비율(Price-to-Sales Ratio, PSR)**: 시가총액 ÷ 매출액이에요. 같은 값을 주가 ÷ 주당매출액으로도 구해요. 영어권에서는 P/S라고 써요.
- **순이익률(Net Profit Margin)**: 순이익 ÷ 매출액이에요. 매출 1원 중 주주에게 남는 몫이에요.

비유하면 PSR은 **가게 값을 1년 매상으로 나눈 것**이에요. 매상이 커도 남는 게 없으면 그 가게는 비싸게 산 셈이 돼요.

## 한 칸씩 따라가 봐요

**가상의 예시 회사 가나전자**예요(실제 회사가 아니에요). 주가 30,000원, 주식 1,000만 주, 매출액 2,500억 원, 순이익 250억 원이에요. 먼저 PSR을 구하고, 같은 PSR에서 순이익률만 바꿔 보면 PER이 어떻게 달라지는지 봐요.

::: sketch
```json
{"caption": "가나전자(가상): 시가총액과 매출, 그리고 매출 안의 순이익 조각 (억 원)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "PSR", "add": [{"id": "lc", "type": "text", "x": 24, "y": 86, "label": "시가총액", "size": 20}, {"id": "bc", "type": "box", "x": 150, "y": 60, "w": 450, "h": 52, "label": "3,000억", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ls", "type": "text", "x": 24, "y": 166, "label": "매출", "size": 20}, {"id": "bs", "type": "box", "x": 150, "y": 140, "w": 375, "h": 52, "label": "2,500억", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "psr", "type": "text", "x": 24, "y": 258, "label": "PSR = 3,000 ÷ 2,500 = 1.2", "tone": "red", "size": 24}], "note": "시가총액은 주가 30,000원 × 1,000만 주 = 3,000억 원, 매출은 2,500억 원이에요. 시가총액을 매출로 나누면 ==PSR 1.2==예요. 매출 1원을 1.2원에 사는 셈이에요.", "guess": {"ask": "순이익이 매출의 10%라면 PER은?", "choices": ["1.2", "12", "120"], "answer": ["12"]}}, {"title": "순이익 조각과 PER", "add": [{"id": "psr", "type": "text", "x": 24, "y": 258, "label": "PSR = 3,000 ÷ 2,500 = 1.2", "tone": "blue", "size": 24}, {"id": "bn", "type": "box", "x": 150, "y": 140, "w": 37.5, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "순이익 250억 = 매출의 10%", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "PER = 3,000 ÷ 250 = 12", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "PSR 1.2 = PER 12 × 10%", "size": 22}], "note": "매출 2,500억 중 비용을 다 빼고 남는 순이익은 250억, 매출의 10%예요(빨간 조각). 시가총액을 이 조각으로 나누면 **PER 12**예요. 그래서 ==PSR 1.2 = PER 12 × 10%==예요.", "guess": {"ask": "순이익률이 5%로 줄면 PER은?", "choices": ["6", "12", "24"], "answer": ["24"]}}, {"title": "순이익률 5%라면", "add": [{"id": "bn", "type": "box", "x": 150, "y": 140, "w": 18.8, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "순이익 125억 = 매출의 5%", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "PER = 3,000 ÷ 125 = 24", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "PSR 1.2 = PER 24 × 5%", "size": 22}], "note": "가격과 매출은 그대로인데 같은 매출에서 5%만 남긴다면 순이익은 125억이에요. 빨간 조각이 반으로 줄고 ==PER은 24==가 돼요. PSR은 여전히 1.2예요.", "guess": {"ask": "순이익률이 15%라면 PER은?", "choices": ["8", "18", "36"], "answer": ["8"]}}, {"title": "순이익률 15%라면", "add": [{"id": "bn", "type": "box", "x": 150, "y": 140, "w": 56.2, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "순이익 375억 = 매출의 15%", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "PER = 3,000 ÷ 375 = 8", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "PSR 1.2 = PER 8 × 15%", "size": 22}], "note": "반대로 15%를 남긴다면 순이익은 375억, ==PER은 8==이에요. 같은 PSR 1.2라도 매출을 이익으로 바꾸는 힘에 따라 이익 기준 값은 세 배까지 달라져요.", "guess": {"ask": "일회성 이익을 빼면 PSR은?", "choices": ["올라가요", "그대로예요", "내려가요"], "answer": ["그대로예요"]}}, {"title": "일회성 이익을 빼면", "add": [{"id": "bn", "type": "box", "x": 150, "y": 140, "w": 31.5, "h": 52, "tone": "red", "fill": "solid"}, {"id": "ln", "type": "text", "x": 150, "y": 214, "label": "순이익 210억 = 매출의 8.4%", "tone": "red", "size": 20}, {"id": "per", "type": "text", "x": 24, "y": 304, "label": "PER = 3,000 ÷ 210 = 14.29", "tone": "red", "size": 24}, {"id": "link", "type": "text", "x": 24, "y": 350, "label": "PSR 1.2 = PER 14.29 × 8.4%", "size": 22}], "note": "다시 가나전자로 돌아와서, 한 번뿐인 토지 처분 이익(세후 40억)을 빼면 순이익은 210억이에요. **PER은 12 → 14.29**로 바뀌지만 매출은 그대로라 ==PSR은 1.2 그대로==예요."}]}
```
:::

위 막대가 시가총액, 아래 막대가 매출이고, 매출 막대 왼쪽의 빨간 조각이 그중 남는 순이익이에요. 두 막대는 같은 눈금이에요.

```python
EOK = 100_000_000                 # 1억 원
price, shares = 30_000, 10_000_000
sales, net_income = 2500, 250     # 단위: 억 원

mcap = price * shares / EOK       # 시가총액(억 원)
sps = sales * EOK / shares        # 주당매출액(원)
print("시가총액:", mcap, "억 원")
print("PSR (시총÷매출):", mcap / sales)
print("PSR (주가÷주당매출):", price / sps, "/ 주당매출", sps, "원")
margin = net_income / sales
print("순이익률:", margin, "→ PER × 순이익률 =", round(12 * margin, 2))
for m in (0.05, 0.10, 0.15):
    print(f"PSR 1.2, 순이익률 {m:.0%} → PER {1.2 / m:.1f}")
```

실행 결과

```text
시가총액: 3000.0 억 원
PSR (시총÷매출): 1.2
PSR (주가÷주당매출): 1.2 / 주당매출 25000.0 원
순이익률: 0.1 → PER × 순이익률 = 1.2
PSR 1.2, 순이익률 5% → PER 24.0
PSR 1.2, 순이익률 10% → PER 12.0
PSR 1.2, 순이익률 15% → PER 8.0
```

## 왜 이렇게 돼요?

1. 시가총액 ÷ 매출 = (시가총액 ÷ 순이익) × (순이익 ÷ 매출)이에요. 가운데 순이익이 약분되니까요.
2. 그래서 **PSR = PER × 순이익률**이에요.
3. 같은 PSR 1.2라도 순이익률이 5%면 PER은 24, 15%면 PER은 8이에요. PSR이 낮다는 사실만으로 싸다고 할 수 없고, "매출을 이익으로 바꾸는 힘이 약해서 낮은지"를 따로 봐야 해요.

::: assume
PSR로 싸다, 비싸다를 말하려면 지금이나 앞으로의 순이익률이 견주는 회사끼리 비슷하다고 가정해야 해요. 실제 자료도 이 식과 맞는 쪽이에요. 다모다란(Damodaran)의 2026년 1월 미국 업종 자료에서 시스템·응용 소프트웨어는 PSR 11.01배·순이익률 25.49%, 식료품 소매는 PSR 0.34배·순이익률 1.32%, 시장 전체는 3.07배·9.74%였어요. 순이익률이 두꺼운 업종일수록 PSR이 높았죠. 다른 설명이 필요한 곳도 있어요. 같은 자료에서 자동차·트럭 업종은 순이익률이 1.29%로 얇은데 PSR은 3.34배였어요. 지금의 이익률이 아니라 앞으로의 성장이나 이익률 개선에 대한 기대가 값에 들어 있다는 뜻으로 읽혀요.
:::

## 이럴 땐 조심해요

- **적자 회사**: PSR은 계산되지만, 그 매출이 언젠가 이익이 된다는 보장은 없어요. PSR은 "이익률이 앞으로 얼마가 될지"라는 가정을 숨기고 있어요.
- **업종이 다르면**: 유통처럼 순이익률이 얇은 업종과 소프트웨어처럼 두꺼운 업종의 PSR을 나란히 놓으면 안 돼요. 위 식대로 이익률 차이가 PSR 차이로 그대로 나와요.
- **부채 차이**: 분자인 시가총액은 주주 몫인데, 매출은 빌린 돈으로 산 설비로도 만들어요. 빚이 많은 회사는 PSR이 낮아 보여요. 기업가치(EV) ÷ 매출을 쓰면 이 차이를 줄여요.
- **매출을 잡는 방식**: 중개만 하는 회사가 거래 총액을 매출로 잡는지, 수수료만 잡는지에 따라 매출 크기가 달라져요. 이 판단은 IFRS 15의 본인·대리인 구분을 따르니 주석을 확인해야 해요.
- **일회성 이익에는 덜 흔들려요**: 가나전자의 토지 처분 이익 50억 원은 매출이 아니라 기타수익이에요. 그래서 일회성을 빼면 PER은 12에서 약 14.3으로 바뀌지만 PSR은 1.2 그대로예요.

## 스스로 확인해 봐요

::: check
PSR이 1.2로 같은 두 회사가 있어요. 한 곳은 순이익률 5%, 다른 곳은 15%예요. 각각의 PER은 얼마이고, 왜 다를까요?

PER = PSR ÷ 순이익률이라서 24와 8이에요. 같은 매출에서 남기는 이익이 세 배 차이 나니까, 같은 가격이라도 이익 기준으로는 세 배 비싸요.
:::

::: check
가나전자의 주가가 36,000원으로 오르면 PSR은 얼마일까요? 안 보고 계산해 보세요.

시가총액이 3,600억 원이 되니까 3,600 ÷ 2,500 = 1.44예요.
:::

::: check
빚이 아주 많은 회사의 PSR이 낮게 나오는 까닭을 분자와 분모로 내 말로 설명해 보세요.

분모인 매출은 주주 돈과 빌린 돈이 함께 만든 결과인데, 분자인 시가총액에는 주주 몫만 들어 있어요. 빌린 돈만큼 분자가 작게 잡혀서 PSR이 낮아 보여요.
:::
