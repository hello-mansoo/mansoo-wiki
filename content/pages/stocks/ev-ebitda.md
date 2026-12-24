---
{
  "title": "EV/EBITDA",
  "titleEn": "Enterprise Value / EBITDA (EV/EBITDA)",
  "summary": "빚까지 포함한 회사 전체 값을, 빚과 상관없는 영업 성과로 나눈 배수예요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["valuation","multiple","enterprise-value"],
  "links": [
    {"to":"stocks/market-cap","kind":"builds_on","reason":"EV는 시가총액에서 출발해 차입금을 더하고 현금을 빼요. 주주 몫의 값에 채권자 몫을 얹어 회사 전체 값을 만드는 순서라서 시가총액을 먼저 알아야 해요."},
    {"to":"stocks/financial-statements","kind":"builds_on","reason":"EBITDA의 재료인 영업이익은 손익계산서에, 감가상각비와 설비투자는 현금흐름표에 있어요. 재무제표 세 장을 오가야 EV/EBITDA의 분자와 분모를 채울 수 있어요."},
    {"to":"stocks/per","kind":"contrasts","reason":"빚을 내 자사주를 사면 PER은 바뀌지만 EV/EBITDA는 그대로예요. EV/EBITDA는 분자와 분모를 모두 빚 이전 단계에서 재기 때문이라, 둘을 견주면 자본 구조의 영향이 보여요."},
    {"to":"stocks/dcf","kind":"then","reason":"EBITDA는 설비투자를 빼지 않아요. 설비투자까지 뺀 잉여현금흐름을 할인하는 DCF로 가면 설비를 많이 쓰는 회사에 실제로 남는 몫이 보여요."}
  ],
  "sources": [
    {"title":"Investment Valuation, 3rd ed. (Aswath Damodaran) — Enterprise Value Multiples","publisher":"Wiley","kind":"book","accessed":"2026-12-21"},
    {"title":"Valuation: Measuring and Managing the Value of Companies, 7th ed. (Koller, Goedhart & Wessels) — Using Multiples","publisher":"Wiley","kind":"book","accessed":"2026-12-21"},
    {"title":"IFRS 16 Leases","url":"https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/","publisher":"IFRS Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Loughran & Wellman (2011), New Evidence on the Relation between the Enterprise Multiple and Average Stock Returns, Journal of Financial and Quantitative Analysis 46(6): 1629–1650 (초록)","url":"https://ideas.repec.org/a/cup/jfinqa/v46y2012i06p1629-1650_00.html","publisher":"Cambridge University Press","kind":"paper","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

회사를 통째로 사려면 얼마를 내야 할까요? 주식값(시가총액)만 내면 될까요?

아니에요. 회사를 통째로 사는 사람은 주식만 사는 게 아니라 빚도 떠안고, 회사 금고의 현금도 함께 받아요. 그런데 PER은 주주 몫(시가총액)을 주주 몫 이익(순이익)으로 나눠서, 빚을 얼마나 졌느냐에 따라 이자비용이 달라지고 PER도 달라져요. "통째 가격"을 빚과 상관없는 영업 성과로 나누면 빚 구조가 다른 회사도 같은 잣대로 견줄 수 있어요. 그게 EV/EBITDA예요.

## 이름부터 알고 가요

- **기업가치(Enterprise Value, EV)**: 시가총액 + 차입금 − 현금이에요. 회사를 통째로 살 때 실제로 치르는 값을 어림한 거예요.
- **차입금(Interest-bearing Debt)**: 이자가 붙는 빚이에요. 매입채무처럼 영업 중에 생기는 빚은 보통 넣지 않아요.
- **EBITDA(Earnings Before Interest, Taxes, Depreciation and Amortization)**: 이자·세금·감가상각비·무형자산상각비를 빼기 전 이익이에요. 여기서는 영업이익 + 감가상각비로 구해요.
- **설비투자(Capital Expenditure, capex)**: 공장·장비를 사는 데 쓴 돈이에요. EBITDA에는 빠져 있지 않아요.

비유하면 EV는 **대출이 낀 집을 사는 값**이에요. 집주인에게 주는 돈(시가총액)에 남은 대출(차입금)까지 갚아야 하고, 집에 두고 간 현금은 내 몫이 되니 빼요.

## 한 칸씩 따라가 봐요

**가상의 예시 회사 가나전자**(실제 회사가 아니에요)의 숫자예요. 시가총액 3,000억, 차입금 800억, 현금 300억, 영업이익 300억, 감가상각비 100억, 설비투자 150억 원이에요. EV를 쌓아 올리고, EBITDA로 몇 번 나뉘는지 세어 봐요.

::: sketch
```json
{"caption": "가나전자(가상)의 기업가치(EV)를 쌓고, 그 안에 EBITDA가 몇 번 들어가는지 세기 (억 원)", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "시가총액", "add": [{"id": "mc", "type": "box", "x": 24, "y": 74, "w": 375, "h": 50, "label": "시가총액 3,000", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 300, "label": "주주 몫만 센 값이에요", "size": 20}], "note": "주식을 전부 사는 값, 시가총액은 3,000억 원이에요. 그런데 이건 ==주주 몫만== 센 값이에요.", "guess": {"ask": "빚 800억을 떠안으면 통째 가격은?", "choices": ["2,200억", "3,000억", "3,800억"], "answer": ["3,800억"]}}, {"title": "+ 차입금", "remove": ["f1"], "add": [{"id": "db", "type": "box", "x": 399, "y": 74, "w": 100, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 399, "y": 58, "label": "+ 차입금 800", "tone": "red", "size": 19}], "note": "회사를 통째로 사면 빚 800억도 떠안아요. 채권자 몫(노란 칸)을 얹으면 **3,800억**이에요.", "guess": {"ask": "현금 300억을 빼면 EV는?", "choices": ["3,300억", "3,500억", "4,100억"], "answer": ["3,500억"]}}, {"title": "− 현금 = EV", "add": [{"id": "dbl", "type": "text", "x": 399, "y": 58, "label": "+ 차입금 800", "size": 19}, {"id": "cs", "type": "box", "x": 461.5, "y": 136, "w": 37.5, "h": 30, "fill": "hachure"}, {"id": "csl", "type": "text", "x": 509, "y": 151, "label": "− 현금 300", "tone": "red", "size": 19}, {"id": "evl", "type": "line", "x": 24, "y": 196, "x2": 461.5, "y2": 196, "label": "EV = 3,500", "tone": "red", "size": 21}], "note": "회사 금고에 있던 현금 300억은 산 사람이 바로 빚을 갚는 데 쓸 수 있으니 빼요. 3,000 + 800 − 300 = ==EV 3,500억==이에요.", "guess": {"ask": "EBITDA 400으로 나누면 EV/EBITDA는?", "choices": ["7.5", "8.75", "11.67"], "answer": ["8.75"]}}, {"title": "EBITDA로 나누기", "add": [{"id": "csl", "type": "text", "x": 509, "y": 151, "label": "− 현금 300", "size": 19}, {"id": "evl", "type": "line", "x": 24, "y": 196, "x2": 461.5, "y2": 196, "label": "EV = 3,500", "tone": "blue", "size": 21}, {"id": "evb", "type": "box", "x": 24, "y": 222, "w": 437.5, "h": 44, "tone": "blue", "fill": "hachure"}, {"id": "t1", "type": "line", "x": 74, "y": 226, "x2": 74, "y2": 262}, {"id": "t2", "type": "line", "x": 124, "y": 226, "x2": 124, "y2": 262}, {"id": "t3", "type": "line", "x": 174, "y": 226, "x2": 174, "y2": 262}, {"id": "t4", "type": "line", "x": 224, "y": 226, "x2": 224, "y2": 262}, {"id": "t5", "type": "line", "x": 274, "y": 226, "x2": 274, "y2": 262}, {"id": "t6", "type": "line", "x": 324, "y": 226, "x2": 324, "y2": 262}, {"id": "t7", "type": "line", "x": 374, "y": 226, "x2": 374, "y2": 262}, {"id": "t8", "type": "line", "x": 424, "y": 226, "x2": 424, "y2": 262}, {"id": "cnt", "type": "text", "x": 471.5, "y": 244, "label": "8.75칸", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 300, "label": "EBITDA = 영업이익 300 + 감가상각 100 = 400", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 340, "label": "EV/EBITDA = 3,500 ÷ 400 = 8.75", "tone": "red", "size": 22}], "note": "EBITDA는 영업이익 300 + 감가상각 100 = 400이에요. EV 막대를 400짜리 칸으로 자르면 ==8.75칸==이 나와요. 이게 EV/EBITDA 8.75배예요.", "guess": {"ask": "빚 600억으로 자사주를 사면 EV는?", "choices": ["커져요", "그대로예요", "작아져요"], "answer": ["그대로예요"]}}, {"title": "빚으로 자사주 매입", "add": [{"id": "mc", "type": "box", "x": 24, "y": 74, "w": 300, "h": 50, "label": "시가총액 2,400", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "mcl", "type": "text", "x": 24, "y": 58, "label": "시가총액 3,000 → 2,400", "tone": "red", "size": 19}, {"id": "db", "type": "box", "x": 324, "y": 74, "w": 175, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 324, "y": 58, "label": "+ 차입금 1,400", "tone": "red", "size": 19}, {"id": "cnt", "type": "text", "x": 471.5, "y": 244, "label": "8.75칸", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 340, "label": "EV/EBITDA = 3,500 ÷ 400 = 8.75", "tone": "blue", "size": 22}, {"id": "f3", "type": "text", "x": 24, "y": 380, "label": "PER은 12 → 10.91로 바뀌어요", "tone": "red", "size": 21}], "note": "600억을 빌려 자사주 200만 주를 30,000원에 사서 없애면 시가총액은 2,400억으로 줄고 차입금은 1,400억으로 늘어요. 파란 칸이 줄어든 만큼 노란 칸이 늘어 ==EV는 3,500 그대로==예요. 반면 PER은 **12 → 10.91**로 바뀌어요.", "guess": {"ask": "설비투자가 350이면 EV ÷ (EBITDA − 설비투자)는?", "choices": ["8.75배", "14배", "70배"], "answer": ["70배"]}}, {"title": "설비투자가 크다면", "remove": ["mcl", "evb", "t1", "t2", "t3", "t4", "t5", "t6", "t7", "t8", "cnt"], "add": [{"id": "mc", "type": "box", "x": 24, "y": 74, "w": 375, "h": 50, "label": "시가총액 3,000", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "db", "type": "box", "x": 399, "y": 74, "w": 100, "h": 50, "tone": "yellow", "fill": "hachure"}, {"id": "dbl", "type": "text", "x": 399, "y": 58, "label": "+ 차입금 800", "size": 19}, {"id": "fcf", "type": "box", "x": 24, "y": 222, "w": 6.2, "h": 44, "tone": "red", "fill": "solid"}, {"id": "fcl", "type": "text", "x": 40.2, "y": 244, "label": "EBITDA − 설비투자 350 = 50억", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 300, "label": "설비투자 150이면 3,500 ÷ 250 = 14배", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 340, "label": "설비투자 350이면 3,500 ÷ 50 = 70배", "tone": "red", "size": 22}, {"id": "f3", "type": "text", "x": 24, "y": 380, "label": "EV/EBITDA는 둘 다 8.75", "size": 21}], "note": "EBITDA는 설비투자를 빼지 않아요. 가나전자의 설비투자가 150이 아니라 350이라면, 손에 남는 건 50(빨간 칸)뿐이에요. EV/EBITDA는 같은 8.75배인데 남는 현금 기준으로는 ==70배==예요."}]}
```
:::

막대 하나는 같은 눈금(억 원)이에요. 파란 칸이 주주 몫, 노란 칸이 채권자 몫, 아래 작은 칸이 빼는 현금이에요.

```python
mcap, debt, cash = 3000, 800, 300           # 억 원
op_income, da, capex = 300, 100, 150

ev = mcap + debt - cash
ebitda = op_income + da
print("EV:", ev, "억 원 / EBITDA:", ebitda, "억 원")
print("EV/EBITDA:", ev / ebitda)
print("EV/EBIT:", round(ev / op_income, 2))
print("EV/(EBITDA-설비투자):", ev / (ebitda - capex))

buyback = 600   # 600억 원을 빌려 주당 30,000원에 자사주 200만 주를 사서 소각
new_mcap = (10_000_000 - 2_000_000) * 30_000 / 100_000_000
new_ev = new_mcap + (debt + buyback) - cash
print("자사주 매입 뒤 시총:", new_mcap, "/ EV:", new_ev, "/ EV/EBITDA:", new_ev / ebitda)
new_ni = 250 - buyback * 0.05                   # 이자 30억 원 증가, 세금 효과는 무시
new_eps = new_ni * 100_000_000 / 8_000_000
print("자사주 매입 뒤 EPS:", new_eps, "/ PER:", round(30_000 / new_eps, 2))
```

실행 결과

```text
EV: 3500 억 원 / EBITDA: 400 억 원
EV/EBITDA: 8.75
EV/EBIT: 11.67
EV/(EBITDA-설비투자): 14.0
자사주 매입 뒤 시총: 2400.0 / EV: 3500.0 / EV/EBITDA: 8.75
자사주 매입 뒤 EPS: 2750.0 / PER: 10.91
```

## 왜 이렇게 돼요?

1. 분자와 분모는 **같은 사람의 몫**이어야 해요. EV는 주주와 채권자 모두의 몫이에요.
2. 그러니 분모도 채권자에게 이자를 나눠 주기 전의 이익이어야 해요. 순이익은 이자를 낸 뒤라 주주 몫뿐이라서 시가총액과 짝을 지어 PER을 만들어요.
3. 감가상각비를 더하는 까닭은 회사마다 다른 상각 방법의 차이를 지우기 위해서예요. 일회성 토지 처분 이익 50억 원도 영업이익 아래에 있어서 EBITDA에 들어가지 않아요.

::: assume
EV/EBITDA로 싸다, 비싸다를 말하려면 EBITDA가 회사가 버는 현금을 대표하고, 견주는 회사들의 설비투자 부담과 성장 전망이 비슷하다고 가정해요. 러프런과 웰먼(Loughran & Wellman, 2011)은 이 배수(기업 배수, Enterprise Multiple)가 주식 수익률을 강하게 가른다고 보고했어요. 이 배수로 만든 팩터가 연 5.28%의 수익률 차이를 냈어요. 다른 설명도 있어요. 저자들은 배수가 낮은 회사의 높은 수익을 더 높은 할인율(위험)의 대가로 해석했지만, 시장이 값을 잘못 매긴 결과로 보는 설명도 있어요.
:::

## 이럴 땐 조심해요

- **설비를 많이 쓰는 회사**: EBITDA는 설비투자를 무시해요. 가나전자의 설비투자가 350억 원이라면 EBITDA − 설비투자는 50억 원뿐이고, EV ÷ 그 값은 70배예요. 같은 8.75배라도 설비를 계속 사야 하는 회사는 주주에게 남는 현금이 훨씬 적어요.
- **EBITDA가 음수이거나 아주 작을 때**: 배수가 음수나 수백 배가 돼서 견주는 게 의미가 없어요.
- **은행·보험**: 예금과 보험 부채가 "원재료"라서 차입금과 영업을 나눌 수 없어요. EV 자체가 잘 정의되지 않아 보통 PBR로 봐요.
- **리스**: IFRS 16(2019년부터 적용)에서는 대부분의 리스를 사용권자산과 리스부채로 잡아서, 리스료가 감가상각비와 이자로 바뀌어요. 그래서 EBITDA가 커져요. 분자에도 리스부채를 넣어야 짝이 맞아요.
- **정의가 회사마다 달라요**: EBITDA는 회계 기준이 정한 줄이 아니에요. 회사가 "조정 EBITDA"라며 무엇을 뺐는지 확인해야 해요.

## 스스로 확인해 봐요

::: check
가나전자가 현금 300억 원으로 빚 300억 원을 갚으면 EV는 어떻게 될까요?

시가총액 3,000 + 차입금 500 − 현금 0 = 3,500억 원으로 그대로예요. 현금과 빚이 같은 금액만큼 함께 줄었으니까요.
:::

::: check
EV/EBITDA가 둘 다 8.75인 두 회사 중, 해마다 설비투자가 350억 원 드는 쪽이 왜 더 비싸다고 볼 수 있을까요?

EBITDA에서 설비투자를 빼면 남는 현금이 250억 원 대 50억 원으로 다섯 배 차이 나요. 같은 값을 내고 사지만 손에 남는 현금이 적어요.
:::

::: check
시가총액을 EBITDA로 나눈 배수를 만들면 무엇이 어긋날까요? 내 말로 설명해 보세요.

시가총액은 주주 몫인데 EBITDA는 이자 전이라 주주와 채권자 몫이 섞여 있어요. 짝이 안 맞아서 빚이 많은 회사일수록 배수가 싸 보여요.
:::
