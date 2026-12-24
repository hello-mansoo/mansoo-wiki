---
{
  "title": "PBR (주가순자산비율)",
  "titleEn": "Price-to-Book Ratio (P/B, PBR)",
  "summary": "주가 ÷ BPS예요. 장부상 주주 몫 1원에 시장이 몇 원을 매기는지 보여 줘요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["valuation","pbr","book-value"],
  "links": [
    {"to":"stocks/bps","kind":"builds_on","reason":"PBR의 분모가 BPS라서, 이익 유보·자사주 매입·손상차손처럼 자본을 바꾸는 사건이 주가 변화 없이도 PBR을 움직여요."},
    {"to":"stocks/roe","kind":"then","reason":"PBR이 1보다 큰지 작은지는 그 자본으로 버는 수익률(ROE)이 주주가 요구하는 수익률보다 큰지에 달려 있어요."},
    {"to":"stocks/per-pbr-roe","kind":"then","reason":"PBR을 EPS로 나누고 곱해 쪼개면 PER × ROE가 돼요. PBR이 낮은 원인이 낮은 PER인지 낮은 ROE인지 가를 수 있어요."},
    {"to":"stocks/per","kind":"contrasts","reason":"PER은 1년 이익(흐름)과, PBR은 쌓인 자본(잔액)과 가격을 견줘요. 적자 회사는 PER이 사라져도 PBR은 남아요."},
    {"to":"stocks/backtest-pitfalls","kind":"related","reason":"낮은 PBR 종목의 과거 성과를 검증할 때는 상장폐지된 회사가 빠진 자료나 그때는 몰랐던 재무 숫자를 쓰는 함정이 결과를 부풀려요."}
  ],
  "sources": [
    {"title":"Fama & French (1992), The Cross-Section of Expected Stock Returns, Journal of Finance 47(2): 427–465","publisher":"American Finance Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"Lakonishok, Shleifer & Vishny (1994), Contrarian Investment, Extrapolation, and Risk, Journal of Finance 49(5): 1541–1578","publisher":"American Finance Association","kind":"paper","accessed":"2026-12-21"},
    {"title":"Penman (1996), The Articulation of Price-Earnings Ratios and Market-to-Book Ratios and the Evaluation of Growth, Journal of Accounting Research 34(2): 235–259","url":"https://business.columbia.edu/faculty/research/articulation-price-earnings-ratios-and-market-book-ratios-and-evaluation-growth","publisher":"Columbia Business School (초록)","kind":"paper","accessed":"2026-12-21"},
    {"title":"CFA Digest 27(2), 1997 — Penman (1996) 요약: P/B와 장래 ROE","url":"https://rpc.cfainstitute.org/research/cfa-digest/1997/05/the-articulation-of-priceearnings-ratios-and-market-to-book-ratios-and-the-evaluation-of-growt","publisher":"CFA Institute","kind":"article","accessed":"2026-12-22"},
    {"title":"한국 증시 도약을 위한 기업 밸류업 지원방안 (별첨2, 표1·표4, 출처 Bloomberg)","url":"https://www.fsc.go.kr/no010101/81780","publisher":"금융위원회 등 유관기관 합동 (2024-02-26)","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

뉴스에서 "장부가치보다 싸게 거래되는 저평가 종목"이라는 말을 들어요. 장부보다 싸다는 건 무슨 뜻이고, 정말 싸다는 뜻일까요?

주가수익비율(PER)은 이익으로 가격을 재요. 그런데 이익은 해마다 출렁이고, 적자면 아예 쓸 수 없어요. 그럴 때 다른 질문을 할 수 있어요. "회사가 장부상 가진 주주 몫에 비해 시장 가격이 몇 배인가?" 이렇게 물으면 적자 회사도, 이익이 들쭉날쭉한 회사도 같은 잣대에 올릴 수 있어요.

주가순자산비율(PBR)이 이 질문에 답하는 배수예요. 특히 은행이나 보험처럼 자산 대부분이 금융자산이라 장부 금액이 시장 가치에 가까운 업종에서 많이 써요.

## 이름부터 알고 가요

- **주가순자산비율(Price-to-Book Ratio, PBR)**: 주가 ÷ 주당순자산(BPS)이에요. 회사 전체로는 시가총액 ÷ 자본(순자산)이고, 영어권에서는 P/B라고 써요.
- **장부가치(Book Value)**: 재무상태표의 자본 금액이에요. 자산에서 부채를 뺀 값이죠.
- **주당순자산(Book Value Per Share, BPS)**: 자본 ÷ 주식 수예요. 장부상 한 주의 몫이에요.
- **장부가 대비 시가(Book-to-Market, B/M)**: PBR의 역수예요. 학술 연구에서 자주 쓰는 모양이에요.
- **손상차손(Impairment Loss)**: 자산으로 앞으로 회수할 수 있는 가치가 장부 금액보다 낮아졌을 때, 장부를 깎으면서 잡는 손실이에요. 자본도 그만큼 줄어요.
- **자기자본이익률(Return on Equity, ROE)**: 순이익 ÷ 자본이에요. 주주 몫 1원이 1년에 얼마를 버는지 보여 줘요.
- **요구수익률(Required Return, Cost of Equity)**: 주주가 이 회사에 돈을 맡기는 대가로 기대하는 연 수익률이에요. 예시에서는 9%로 가정해요.

비유하면 **중고 가게를 장부와 함께 사는 일**이에요. 장부에는 "가게 안의 물건과 현금에서 빚을 빼면 2억"이라고 적혀 있어요. 그 가게를 3억에 산다면 장부의 1.5배를 내는 거죠. 그 차이는 앞으로 이 가게가 장부 금액으로 얼마나 잘 벌지에 대한 값이에요.

## 처음엔 이렇게 생겼어요

**가상의 예시 회사 가나전자**의 기말 숫자예요.

| 항목 | 값 |
|---|---|
| 주가 | 30,000원 |
| 자본 / 주식 수 | 2,000억 원 / 1,000만 주 |
| BPS | 2,000억 ÷ 1,000만 = 20,000원 |
| PBR | 30,000 ÷ 20,000 = 1.5배 |

## 한 칸씩 따라가 봐요

규칙은 **PBR = 주가 ÷ BPS, BPS = 자본 ÷ 주식 수**예요. 그래서 PBR은 가격 쪽 사건에도, 장부 쪽 사건에도 반응해요. 가상의 사건 다섯 개를 차례로 쌓아 적용해 봐요.

::: sketch
```json
{"caption": "가나전자(가상)의 장부상 1주 몫(BPS)과 주가를 같은 눈금에 나란히 세우기", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "처음", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "PBR = 30,000 ÷ 20,000 = 1.500", "tone": "blue", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "자본 2,000억 원", "size": 21}, {"id": "sh", "type": "text", "x": 30, "y": 190, "label": "주식 1,000만 주", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 20,000원", "size": 21}, {"id": "base", "type": "line", "x": 366, "y": 366, "x2": 626, "y2": 366, "tone": "gray"}, {"id": "bbar", "type": "box", "x": 384, "y": 212.7, "w": 108, "h": 153.3, "label": "20,000", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "pbar", "type": "box", "x": 508, "y": 136, "w": 108, "h": 230, "label": "30,000", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 212.7, "x2": 616, "y2": 212.7, "tone": "gray"}, {"id": "cb", "type": "text", "x": 378, "y": 392, "label": "BPS(장부 몫)", "size": 18}, {"id": "cp", "type": "text", "x": 536, "y": 392, "label": "주가", "size": 18}], "note": "왼쪽 파란 막대는 장부상 1주 몫(**BPS**)이에요. 자본 2,000억 원을 1,000만 주로 나눈 20,000원이죠. 오른쪽 막대가 주가 30,000원이에요. 주가를 BPS로 나누면 ==PBR 1.5배==예요. 회색 가로선은 BPS 높이예요.", "guess": {"ask": "이익 250억 중 100억만 배당하면(주가 그대로) PBR은?", "choices": ["올라가요", "그대로예요", "내려가요"], "answer": ["내려가요"]}}, {"title": "1년 이익을 쌓음", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "PBR = 30,000 ÷ 21,500 = 1.395", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "자본 2,150억 원", "tone": "red", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 21,500원", "tone": "red", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "이익 250억 − 배당 100억 → 자본 +150억", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 201.2, "w": 108, "h": 164.8, "label": "21,500", "tone": "red", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 201.2, "x2": 616, "y2": 201.2, "tone": "gray"}], "note": "1년 동안 250억을 벌어 100억을 배당했어요. 남은 150억이 자본에 쌓여 BPS가 **21,500원**으로 올랐어요. 주가는 그대로인데 ==PBR은 1.395로 내려가요==.", "guess": {"ask": "자사주 50만 주를 30,000원에 사서 없애면 PBR은?", "choices": ["올라가요", "내려가요"], "answer": ["올라가요"]}}, {"title": "자사주 매입", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "PBR = 30,000 ÷ 21,052.6 = 1.425", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "자본 2,000억 원", "tone": "red", "size": 21}, {"id": "sh", "type": "text", "x": 30, "y": 190, "label": "주식 950만 주", "tone": "red", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 21,052.6원", "tone": "red", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "자사주 50만 주 × 30,000원 → 자본 −150억", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 204.6, "w": 108, "h": 161.4, "label": "21,052.6", "tone": "red", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 204.6, "x2": 616, "y2": 204.6, "tone": "gray"}], "note": "자사주 50만 주를 30,000원에 사서 없앴어요. 자본이 150억 줄고 주식도 950만 주로 줄어 BPS는 **21,052.6원**이에요. BPS(21,500)보다 비싸게 사들였으니 1주 몫이 줄고 ==PBR은 1.425로 올라가요==.", "guess": {"ask": "손상차손 300억을 인식하면(주가 그대로) PBR은?", "choices": ["올라가요", "내려가요"], "answer": ["올라가요"]}}, {"title": "손상차손", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "PBR = 30,000 ÷ 17,894.7 = 1.676", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "자본 1,700억 원", "tone": "red", "size": 21}, {"id": "sh", "type": "text", "x": 30, "y": 190, "label": "주식 950만 주", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 17,894.7원", "tone": "red", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "손상차손 300억 → 자본 −300억", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 228.8, "w": 108, "h": 137.2, "label": "17,894.7", "tone": "red", "fill": "hachure", "size": 20}, {"id": "one", "type": "line", "x": 384, "y": 228.8, "x2": 616, "y2": 228.8, "tone": "gray"}], "note": "공장 가치가 떨어져 장부에서 **300억 원**을 깎았어요(손상차손). 현금은 그대로인데 BPS가 17,894.7원으로 줄어 ==PBR이 1.676==이 돼요. 회계 사건 하나로 \"비싸진\" 것처럼 보여요.", "guess": {"ask": "주가가 40% 떨어지면 PBR은 대략?", "choices": ["약 0.6", "약 1.0", "약 1.7"], "answer": ["약 1.0"]}}, {"title": "시장 급락", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "PBR = 18,000 ÷ 17,894.7 = 1.006", "tone": "red", "size": 26}, {"id": "eqv", "type": "text", "x": 30, "y": 150, "label": "자본 1,700억 원", "size": 21}, {"id": "bpsl", "type": "text", "x": 30, "y": 230, "label": "BPS = 17,894.7원", "size": 21}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "시장 급락: 주가 30,000 → 18,000원", "tone": "red", "size": 20}, {"id": "bbar", "type": "box", "x": 384, "y": 228.8, "w": 108, "h": 137.2, "label": "17,894.7", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "pbar", "type": "box", "x": 508, "y": 228, "w": 108, "h": 138, "label": "18,000", "tone": "red", "fill": "hachure", "size": 20}], "note": "시장 급락으로 주가가 40% 떨어져 18,000원이 됐어요. 장부는 그대로라 ==PBR은 1.006==, 거의 1이에요. 주가 막대 꼭대기가 회색 선(BPS 높이)에 거의 닿았죠.", "guess": {"ask": "주가가 15,000원이 되면 PBR은 1보다?", "choices": ["커요", "작아요"], "answer": ["작아요"]}}, {"title": "주가 15,000원", "add": [{"id": "eq", "type": "text", "x": 30, "y": 40, "label": "PBR = 15,000 ÷ 17,894.7 = 0.838", "tone": "red", "size": 26}, {"id": "ev", "type": "text", "x": 30, "y": 88, "label": "주가 15,000원", "tone": "red", "size": 20}, {"id": "pbar", "type": "box", "x": 508, "y": 251, "w": 108, "h": 115, "label": "15,000", "tone": "red", "fill": "hachure", "size": 20}, {"id": "below", "type": "text", "x": 30, "y": 290, "label": "주가가 장부상 1주 몫보다 낮아요", "tone": "red", "size": 20}], "note": "주가가 15,000원까지 내렸어요. ==PBR 0.838==로 1 아래예요. 장부대로라면 자산을 팔아 빚을 갚고 나눠 줄 몫이 주가보다 커요. 그런데도 시장이 이 값을 매기는 까닭은 본문 \"왜 이렇게 돼요?\"에서 봐요."}]}
```
:::

두 막대는 같은 눈금이에요. 왼쪽이 장부상 1주 몫(BPS), 오른쪽이 주가이고, 회색 가로선이 BPS 높이예요. 주가 막대가 이 선보다 높으면 PBR이 1보다 커요. 빨간색이 이번 사건으로 바뀐 숫자예요.

같은 과정을 코드로 돌려 봐요.

```python
EOK = 100_000_000
price, equity, shares = 30_000, 2000, 10_000_000      # 가나전자(가상): 원, 억 원, 주

def show(step):
    bps = equity * EOK / shares
    print(f"{step:26s} 주가 {price:>6} BPS {bps:>9.1f} PBR {price / bps:.3f}")

show("1 처음")
equity += 250 - 100; show("2 1년 뒤(이익 250, 배당 100)")
equity -= 150; shares -= 500_000; show("3 자사주 50만 주 매입")
equity -= 300; show("4 손상차손 300억 인식")
price = int(price * 0.6); show("5 시장 급락 -40%")
price = 15_000; show("6 주가 15,000원")
```

실행 결과

```text
1 처음                       주가  30000 BPS   20000.0 PBR 1.500
2 1년 뒤(이익 250, 배당 100)     주가  30000 BPS   21500.0 PBR 1.395
3 자사주 50만 주 매입             주가  30000 BPS   21052.6 PBR 1.425
4 손상차손 300억 인식             주가  30000 BPS   17894.7 PBR 1.676
5 시장 급락 -40%               주가  18000 BPS   17894.7 PBR 1.006
6 주가 15,000원               주가  15000 BPS   17894.7 PBR 0.838
```

## 왜 이렇게 돼요?

PBR이 1보다 큰지 작은지는 "장부 1원이 앞으로 얼마를 벌어 줄까"에 대한 시장의 판단이에요.

1. 주주는 자본 1원에 연 9%(요구수익률)를 기대한다고 해요.
2. 회사가 그 1원으로 딱 9%를 번다면(ROE 9%), 그 1원은 정확히 1원어치예요. 그래서 PBR은 1이에요.
3. 12.5%를 번다면 요구보다 3.5%포인트를 더 벌어 주니까, 시장은 1원보다 더 낼 마음이 생겨요. PBR이 1보다 커요. 가나전자의 처음 PBR 1.5가 이 경우예요.
4. 6%밖에 못 번다면 그 1원은 1원어치가 못 돼요. PBR이 1보다 작아요.
5. 그래서 마지막 장면의 PBR 0.838은 "시장은 앞으로 이 회사의 ROE가 요구수익률보다 낮거나, 장부 1,700억 원 자체를 믿지 못한다"는 뜻으로 읽혀요. 이 관계를 식으로 끌어내는 것은 PER·PBR·ROE의 관계 페이지에서 해요.

::: why
PBR은 "장부 1원이 시장에서 얼마로 팔리나"예요. 장부 1원이 요구수익률보다 많이 벌면 1원보다 비싸게, 적게 벌면 1원보다 싸게 팔려요.
:::

## 이 설명이 깔고 있는 가정

::: assume
PBR로 가치를 말하려면 두 가지를 가정해요. 첫째, 장부 금액이 실제 자산 가치를 대략 반영해요. 둘째, 회사끼리 회계 처리가 비슷해요. 브랜드나 연구 성과처럼 장부에 잘 안 잡히는 무형자산이 큰 회사일수록 첫째 가정이 약해져요. 가나전자와 사건들은 설명을 위해 지어낸 거예요.
:::

**실제 데이터와 맞나요?**

- **PBR은 앞으로의 ROE를 담아요.** 펜먼(Penman, 1996)은 ROE의 차이가 PBR의 차이에는 반영되지만 PER의 차이에는 (극단을 빼면) 반영되지 않는다고 보고했어요. CFA Institute의 요약도 지금 이익에 휘둘리지 않는 PBR이 PER보다 장래 ROE를 더 잘 잰다고 정리해요. 위 "왜 이렇게 돼요?"의 설명과 맞아요.
- **낮은 PBR과 이후 수익**: 파마와 프렌치(Fama & French, 1992)는 1963~1990년 미국 주식에서 장부가 대비 시가(B/M)가 높은, 곧 PBR이 낮은 주식의 평균 수익률이 높았다고 보고했어요. 규모와 B/M 두 변수가 평균 수익률의 차이를 잘 설명한다고 했어요.
- **한국 자료**: 금융위원회 자료(2024-02-26, Bloomberg 인용)에서 한국 시장 PBR은 2023년 말 1.05배, 2014~2023년 평균 1.04배였어요(같은 기간 선진국 평균 2.50배). 2023년 말 코스피 상장사의 65.8%(526개)가 PBR 1 미만이었고요. 같은 자료는 낮은 자본 효율(10년 평균 ROE 7.98%)을 저평가의 주된 요인 중 하나로 봤어요.

**다른 설명도 있어요.**

- **위험의 보상인가, 가격의 실수인가**: 파마와 프렌치는 낮은 PBR 주식의 높은 수익을 위험에 대한 보상으로 보는 쪽이에요. 라코니쇼크, 슐라이퍼, 비슈니(Lakonishok, Shleifer & Vishny, 1994)는 투자자가 과거 성장을 미래로 지나치게 늘려 잡아 생긴 가격 오류라는 쪽이고, 가치주가 더 위험하다는 증거는 약하다고 주장했어요.
- **한국의 낮은 PBR**: 낮은 ROE 말고도 지배구조, 낮은 배당 같은 설명이 함께 거론돼요. 어느 것이 얼마나 큰지는 한 숫자로 가를 수 없어요.

## 이럴 땐 조심해요

- **자본이 음수**: 빚이 자산보다 많은 완전 자본잠식이면 BPS가 음수라 PBR이 뜻을 잃어요.
- **무형자산 중심 회사**: 연구개발비와 브랜드가 장부에 거의 없는 회사는 PBR이 높게 나오는 게 정상이에요. 은행과 같은 잣대로 견주면 틀려요.
- **자사주 매입이 많은 회사**: 그림의 셋째 장면처럼 BPS보다 비싸게 사들이면 BPS가 줄어 PBR이 높아져요. 이런 일이 오래 쌓이면 자본이 아주 작아져 PBR이 극단값이 돼요.
- **회계 사건**: 손상차손이나 재평가는 현금이 움직이지 않아도 BPS를 바꿔요(넷째 장면).
- **낮은 PBR이면 무조건 싸다?**: 시장이 앞으로 ROE가 낮을 거라고 본다면 낮은 PBR이 정당한 가격일 수 있어요. 이런 경우를 흔히 가치 함정(Value Trap)이라고 불러요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**PER**

가격 ÷ 1년 이익이에요. 적자면 계산할 수 없고, 성장 기대를 많이 담아요.
:::
::: col
**PBR**

가격 ÷ 쌓인 자본이에요. 적자여도 계산되고, 자본으로 버는 힘(ROE)을 많이 담아요.
:::
::::

같은 회사의 두 지표가 다른 이야기를 하면(예: PER은 높은데 PBR은 낮음), 둘을 잇는 ROE가 낮다는 신호예요. 둘의 정확한 관계는 PBR = PER × ROE예요.

## 스스로 확인해 봐요

::: check
주가가 한 번도 안 움직였는데 PBR이 1.5에서 1.395로 내려갔어요. 무슨 일이 있었을까요?

이익 중 배당하지 않은 부분(250 − 100 = 150억)이 자본에 쌓여 BPS가 20,000원에서 21,500원으로 올랐어요. 분모가 커져서 PBR이 내려갔어요.
:::

::: check
PBR 0.8인 회사를 보고 "장부보다 싸니 무조건 이득"이라고 말하면 무엇을 놓친 걸까요? 내 말로 설명해 보세요.

시장이 앞으로 ROE가 요구수익률보다 낮을 거라고 보거나, 장부에 적힌 자산 가치(재고, 외상, 설비)를 믿지 않을 가능성이에요. 그렇다면 낮은 PBR은 정당한 가격일 수 있어요.
:::

::: check
안 보고 다시 계산해 보세요. 자본 2,000억, 주식 1,000만 주, 주가 24,000원이면 PBR은 얼마일까요?

BPS는 2,000억 ÷ 1,000만 = 20,000원이에요. PBR은 24,000 ÷ 20,000 = 1.2배예요.
:::
