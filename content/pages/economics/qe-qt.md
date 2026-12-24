---
{
  "title": "양적 완화와 긴축",
  "titleEn": "Quantitative Easing · Quantitative Tightening (QE · QT)",
  "summary": "중앙은행이 채권을 대량으로 사서 장기 금리를 낮추고(QE), 보유를 줄여 되돌려요(QT)",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["qe","central-bank","balance-sheet","bond"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"economics/policy-rate","kind":"builds_on","reason":"기준금리가 0 근처까지 내려가 더 내릴 수 없을 때 양적 완화를 꺼내요. 초단기 금리 대신 장기 금리를 직접 겨냥하는 수단이에요."},
    {"to":"economics/case-2020-pandemic","kind":"applies","reason":"2020년 3월 연준은 금리를 0~0.25%로 내린 뒤 국채와 주택저당증권을 '필요한 만큼' 사겠다고 발표했고, 양적 완화로 총자산이 몇 달 만에 크게 늘었어요."},
    {"to":"economics/yield-curve","kind":"related","reason":"중앙은행이 양적 완화로 장기 채권을 사면 기간 프리미엄이 눌려 장기 금리가 내려가요. 그래서 경기 예상과 별개로 수익률 곡선이 평평해질 수 있어요."}
  ],
  "sources": [
    {"title":"Federal Reserve announces it will initiate a program to purchase the direct obligations of housing-related GSEs and MBS (November 25, 2008)","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20081125b.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-21"},
    {"title":"Plans for Reducing the Size of the Federal Reserve's Balance Sheet (May 4, 2022)","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20220504b.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-21"},
    {"title":"FOMC statement (October 29, 2025)","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20251029a.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-21"},
    {"title":"Statement Regarding Reserve Management Purchases Operations (December 10, 2025)","url":"https://www.newyorkfed.org/markets/opolicy/operating_policy_251210a","publisher":"Federal Reserve Bank of New York","kind":"official","accessed":"2026-12-21"},
    {"title":"H.4.1 Factors Affecting Reserve Balances — Total assets (Wednesday level)","url":"https://www.federalreserve.gov/releases/h41/","publisher":"Board of Governors of the Federal Reserve System","kind":"data","accessed":"2026-12-21"},
    {"title":"Money creation in the modern economy (McLeay, Radia, Thomas), Bank of England Quarterly Bulletin 2014 Q1","url":"https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy","publisher":"Bank of England","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

기준금리를 0까지 내렸는데도 경기가 계속 나쁘면, 중앙은행은 무엇을 더 할 수 있을까요?

2008년 말 미국이 딱 그 상황이었어요. 금리를 0 아래로 크게 내리기는 어려워요. 이자를 내느니 사람들이 현금을 쥐고 있을 수 있거든요. 초단기 금리라는 손잡이가 바닥에 닿자, 중앙은행은 **장기 채권을 직접 사서 장기 금리를 낮추는** 방법을 꺼냈어요. 중앙은행 장부가 수조 달러씩 커졌다 줄어드는 일이 무엇을 바꾸는지 알아야 2020년 이후 금융 뉴스를 읽을 수 있어요.

## 이름부터 알고 가요

- **중앙은행 대차대조표(Central Bank Balance Sheet)**: 중앙은행의 자산(보유 국채, 주택저당증권, 대출)과 부채(현금, 은행 준비금, 정부 예금)를 적은 장부예요.
- **양적 완화(Quantitative Easing, QE)**: 중앙은행이 새 준비금을 만들어 국채나 주택저당증권(Mortgage-Backed Securities, MBS)을 대량으로 사는 정책이에요.
- **양적 긴축(Quantitative Tightening, QT)**: 보유 채권을 팔거나, 만기가 와도 다시 사지 않아 장부를 줄이는 정책이에요. 연준은 2022년부터 "만기 상환분 중 한도를 넘는 부분만 재투자"하는 방식으로 줄였어요.
- **재투자(Reinvestment)**: 보유 채권이 만기가 되어 받은 원금으로 다시 채권을 사는 거예요.
- **포트폴리오 재조정 경로(Portfolio Balance Channel)**: 채권을 판 투자자가 받은 돈으로 회사채·주식 같은 다른 자산을 사면서, 그쪽 값도 오르고 금리도 내려간다는 설명이에요.
- **지급준비금 관리 매입(Reserve Management Purchases)**: 금리 정책이 아니라 은행 준비금이 너무 줄지 않게 단기 국채를 사는 거예요. 뉴욕 연준이 2025년 12월부터 이 이름으로 단기 국채를 사고 있어요.

비유하면 QE는 **중앙은행이 시장에서 장기 채권이라는 물건을 대량으로 사 가는 큰손**이 되는 거예요. 큰손이 사 가면 값이 오르죠.

## 한 칸씩 따라가 봐요

중앙은행이 연금 기금에게서 10년 국채 100을 사고, 나중에 그만큼 되돌리는 장면을 장부로 따라가요(단위 억 원, 숫자는 설명용). 처음엔 중앙은행 장부가 국채 500, 준비금 500이에요. 마지막 두 칸은 미국 연준의 실제 총자산이에요.

::: sketch
```json
{"caption": "양적 완화로 중앙은행 장부가 커지고, 양적 긴축으로 줄어요 (장부는 설명용, 마지막 두 칸은 연준 실제 값)", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "처음", "add": [{"id": "cbt", "type": "text", "x": 20, "y": 30, "label": "중앙은행 장부", "size": 20}, {"id": "ah", "type": "text", "x": 24, "y": 64, "label": "자산", "tone": "gray", "size": 18}, {"id": "lh", "type": "text", "x": 182, "y": 64, "label": "부채", "tone": "gray", "size": 18}, {"id": "ab", "type": "box", "x": 20, "y": 140, "w": 150, "h": 250, "label": "국채 500", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "lb", "type": "box", "x": 178, "y": 140, "w": 150, "h": 250, "label": "준비금 500", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "r1", "type": "text", "x": 356, "y": 100, "label": "상업은행", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "준비금 500", "size": 18}, {"id": "r3", "type": "text", "x": 356, "y": 204, "label": "연금 기금", "size": 20}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "10년 국채 100", "size": 18}], "note": "중앙은행 장부는 자산 **국채 500**, 부채 **준비금 500**이에요. 연금 기금은 10년 국채 100을 들고 있어요(단위 억 원, 설명용).", "guess": {"ask": "중앙은행이 국채 100을 사면 준비금은?", "choices": ["500 그대로", "600", "400"], "answer": ["600"]}}, {"title": "QE: 국채 매입", "add": [{"id": "ax", "type": "box", "x": 20, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "red", "fill": "hachure", "size": 20}, {"id": "lx", "type": "box", "x": 178, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "red", "fill": "hachure", "size": 20}, {"id": "hd", "type": "text", "x": 356, "y": 30, "label": "QE: 국채 100 매입", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "준비금 +100", "tone": "red", "size": 18}, {"id": "r2b", "type": "text", "x": 356, "y": 158, "label": "예금 +100", "tone": "red", "size": 18}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "국채 0", "tone": "red", "size": 18}, {"id": "r4b", "type": "text", "x": 356, "y": 262, "label": "예금 +100", "tone": "red", "size": 18}], "note": "중앙은행이 연금 기금의 국채 100을 사고, 대금으로 ==준비금 100을 새로 만들어== 연금 기금의 거래 은행에 넣어요. 은행은 연금 통장에 **예금 100**을 적어요. 대출 없이도 준비금과 예금이 함께 늘었어요."}, {"title": "가격 효과", "add": [{"id": "ax", "type": "box", "x": 20, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "lx", "type": "box", "x": 178, "y": 90, "w": 150, "h": 50, "label": "+100", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "hd", "type": "text", "x": 356, "y": 30, "label": "가격 효과", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "준비금 +100", "size": 18}, {"id": "r2b", "type": "text", "x": 356, "y": 158, "label": "예금 +100", "size": 18}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "국채 0", "size": 18}, {"id": "r4b", "type": "text", "x": 356, "y": 262, "label": "예금 +100", "size": 18}, {"id": "p1", "type": "text", "x": 356, "y": 304, "label": "10년 국채 값(원)", "size": 18}, {"id": "p2", "type": "box", "x": 356, "y": 322, "w": 264, "h": 44, "label": "10,000.00 → 10,437.60", "tone": "red", "size": 19}, {"id": "p3", "type": "text", "x": 356, "y": 390, "label": "시장 금리 3.0% → 2.5%", "size": 18}], "note": "큰손이 장기 채권을 사들이면 값이 오르고 수익률이 내려가요. 표면 이자 3%, 10년, 액면 10,000원 채권은 시장 금리가 3.0%에서 2.5%로 내리면 값이 ==10,437.60원==이 돼요(+4.38%). 장기 대출 금리도 따라 내려가요.", "guess": {"ask": "만기 국채를 다시 사지 않으면 장부는?", "choices": ["커져요", "줄어요", "그대로예요"], "answer": ["줄어요"]}}, {"title": "QT: 만기 재투자 안 함", "remove": ["p1", "p2", "p3"], "add": [{"id": "ax", "type": "box", "x": 20, "y": 90, "w": 150, "h": 50, "label": "−100", "tone": "gray", "size": 20}, {"id": "lx", "type": "box", "x": 178, "y": 90, "w": 150, "h": 50, "label": "−100", "tone": "gray", "size": 20}, {"id": "hd", "type": "text", "x": 356, "y": 30, "label": "QT: 재투자 안 함", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 356, "y": 130, "label": "준비금 −100", "tone": "red", "size": 18}, {"id": "r2b", "type": "text", "x": 356, "y": 158, "label": "투자자 예금 −100", "tone": "red", "size": 18}, {"id": "r3", "type": "text", "x": 356, "y": 204, "label": "정부", "size": 20}, {"id": "r4", "type": "text", "x": 356, "y": 234, "label": "새 국채를 팔아", "tone": "red", "size": 18}, {"id": "r4b", "type": "text", "x": 356, "y": 262, "label": "만기 100을 갚아요", "tone": "red", "size": 18}], "note": "국채 100이 만기가 됐는데 중앙은행이 다시 사지 않아요. 정부는 새 국채를 민간에 팔아 갚고, 투자자의 **예금 100과 준비금 100**이 함께 빠져나가요. 장부가 ==500으로 줄었어요==. QE를 거꾸로 돌린 거예요.", "guess": {"ask": "2020년 3월 → 2022년 4월, 연준 총자산은 몇 배?", "choices": ["약 1.2배", "약 2배", "약 5배"], "answer": ["약 2배"]}}, {"title": "연준: QE", "remove": ["cbt", "ah", "lh", "ab", "lb", "ax", "lx", "hd", "r1", "r2", "r2b", "r3", "r4", "r4b"], "add": [{"id": "ft", "type": "text", "x": 20, "y": 30, "label": "연준 총자산(조 달러, 수요일, H.4.1)", "size": 20}, {"id": "fx", "type": "line", "x": 40, "y": 390, "x2": 620, "y2": 390}, {"id": "fb0", "type": "box", "x": 70, "y": 246.3, "w": 110, "h": 143.7, "label": "4.31", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "fd0", "type": "text", "x": 68, "y": 408, "label": "2020-03-11", "size": 18}, {"id": "fb1", "type": "box", "x": 210, "y": 91.1, "w": 110, "h": 298.9, "label": "8.97", "tone": "red", "fill": "hachure", "size": 20}, {"id": "fd1", "type": "text", "x": 208, "y": 408, "label": "2022-04-13", "size": 18}, {"id": "fr", "type": "text", "x": 90, "y": 101.1, "label": "약 2.08배", "tone": "red", "size": 18}], "note": "이제 실제 연준이에요. 2020년 3월 11일 약 **4.31조** 달러였던 총자산이 2022년 4월 13일 ==약 8.97조== 달러로 사상 최대가 됐어요. 약 2.08배예요."}, {"title": "연준: QT 뒤", "remove": ["fr"], "add": [{"id": "fb1", "type": "box", "x": 210, "y": 91.1, "w": 110, "h": 298.9, "label": "8.97", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "fb2", "type": "box", "x": 350, "y": 172.1, "w": 110, "h": 217.9, "label": "6.54", "tone": "red", "fill": "hachure", "size": 20}, {"id": "fd2", "type": "text", "x": 348, "y": 408, "label": "2025-12-03", "size": 18}, {"id": "fb3", "type": "box", "x": 490, "y": 165, "w": 110, "h": 225, "label": "6.75", "tone": "red", "fill": "hachure", "size": 20}, {"id": "fd3", "type": "text", "x": 488, "y": 408, "label": "2026-12-16", "size": 18}, {"id": "fq", "type": "text", "x": 344, "y": 101.1, "label": "QT −2.43조", "tone": "red", "size": 18}], "note": "2022년 6월 QT를 시작해 2025년 12월 1일 축소를 끝냈어요. 12월 3일 저점은 ==약 6.54조== 달러였어요(−2.43조). 12월 12일부터 준비금 관리용 단기 국채를 사면서 2026년 12월 16일 **약 6.75조** 달러예요."}]}
```
:::

왼쪽 막대가 중앙은행 장부예요. 자산(국채)과 부채(준비금)는 늘 같은 만큼 함께 늘고 줄어요. 빨간색이 이번 칸에 바뀐 곳이에요.

가격 효과와 연준 숫자는 코드로 확인해요.

```python
def price(face, coupon, years, y):
    pv_coupons = sum(face * coupon / (1 + y) ** t for t in range(1, years + 1))
    return pv_coupons + face / (1 + y) ** years

before, after = price(10_000, 0.03, 10, 0.030), price(10_000, 0.03, 10, 0.025)
print(f"시장 금리 3.0% → 2.5%: 값 {before:,.2f}원 → {after:,.2f}원 ({after / before - 1:+.2%})")

fed = {"2020-03-11": 4.3119, "2022-04-13": 8.9655, "2025-12-03": 6.5358, "2026-12-16": 6.7497}   # 조 달러, H.4.1
print(f"2020-03 → 2022-04: {fed['2022-04-13'] / fed['2020-03-11']:.2f}배")
print(f"2022-04 → 2025-12: {fed['2025-12-03'] - fed['2022-04-13']:+.4f}조 달러")
print(f"2025-12-03 → 2026-12-16: {fed['2026-12-16'] - fed['2025-12-03']:+.4f}조 달러")
```

실행 결과

```text
시장 금리 3.0% → 2.5%: 값 10,000.00원 → 10,437.60원 (+4.38%)
2020-03 → 2022-04: 2.08배
2022-04 → 2025-12: -2.4297조 달러
2025-12-03 → 2026-12-16: +0.2139조 달러
```

연금 기금은 받은 예금 100을 그냥 두지 않고 회사채나 주식을 사요. 그쪽 값도 오르고 기업이 돈을 구하는 비용이 내려가요(포트폴리오 재조정).

**미국 연준의 실제 기록**(총자산, 수요일 기준, H.4.1)

| 날짜 | 총자산 | 무슨 일이 있었나 |
|---|---|---|
| 2008-11-25 | — | 주택 관련 정부지원기관(GSE) 채권 최대 1,000억 달러, MBS 최대 5,000억 달러 매입 발표 |
| 2020-03-11 | 약 4조 3,119억 달러 | 팬데믹 대응 직전 |
| 2022-04-13 | 약 8조 9,655억 달러 | 사상 최대(2020년 3월의 약 2.08배) |
| 2022-06-01 | — | QT 시작: 국채 월 300억·MBS 월 175억 달러 한도를 넘는 상환분만 재투자, 3개월 뒤 600억·350억 달러로 확대 |
| 2025-12-01 | — | 2025-10-29 연방공개시장위원회(FOMC) 결정에 따라 보유 증권 축소 종료 |
| 2025-12-03 | 약 6조 5,358억 달러 | QT 뒤 저점 |
| 2025-12-12 | — | 뉴욕 연준, 지급준비금 관리용 단기 국채 매입 시작(첫 일정 약 400억 달러) |
| 2026-12-16 | 약 6조 7,497억 달러 | 이 페이지 작성 시점의 최신 값 |

## 이 설명이 깔고 있는 가정

::: assume
QE가 장기 금리를 낮춘다는 설명은 "채권 투자자들이 아무 만기나 똑같이 여기지 않는다"는 가정 위에 있어요. 만기를 완벽하게 바꿔 탈 수 있다면 중앙은행이 장기 채권만 사도 값이 거의 안 움직였을 거예요. 여러 연구가 QE 발표일 전후로 장기 금리가 내려간 걸 보고해요. 다만 발표에는 "금리를 오래 낮게 두겠다"는 신호도 섞여 있어서, 채권 매입 자체의 효과와 신호 효과를 나누기 어려워요. 다른 설명도 있어요. QE의 주된 효과가 금리 수준보다 시장이 마비됐을 때 "사 줄 사람이 있다"는 보증(시장 기능 회복)이라는 시각이에요. 2020년 3월 연준 발표가 "원활한 시장 기능을 위해 필요한 만큼"이라고 쓴 게 이 목적을 보여 줘요.
:::

**돈의 양과 물가는요?** 화폐 승수 이야기대로라면 준비금이 두 배가 되면 대출과 돈도 크게 늘어야 해요. 하지만 영란은행(2014)이 설명하듯 준비금은 대출을 묶는 조건이 아니라서, 2008년 이후 준비금이 크게 늘어난 시기에도 대출이 그만큼 늘지 않았어요. 반면 2020~2021년에는 QE와 대규모 재정 지출이 함께 일어나 예금이 빠르게 늘었고, 그 뒤 물가가 크게 올랐어요. 이 물가 상승에서 QE, 재정, 공급망 충격의 몫이 각각 얼마인지는 아직 논쟁 중이에요.

## 이럴 땐 조심해요

- **나올 때가 더 어려워요**: QT는 준비금을 줄이는데, 은행들에 필요한 준비금이 얼마인지 아무도 정확히 몰라요. 너무 줄이면 초단기 자금 시장 금리가 튈 수 있어서, 연준은 QT를 멈춘 뒤 단기 국채를 다시 사며 준비금 수준을 관리하고 있어요.
- **QE는 정부에 돈을 주는 게 아니에요**: 중앙은행은 시장에서 이미 발행된 채권을 사고, 만기에 원금을 돌려받아요. 정부가 발행하는 채권을 중앙은행이 직접 인수해 재정을 대 주는 것과는 법과 구조가 달라요. 다만 둘의 경계가 흐려진다는 비판이 있어요.
- **분배 효과**: 채권·주식·집값이 오르면 자산을 가진 사람이 더 이익을 봐요. 경기 회복과 자산 격차 확대가 함께 일어날 수 있어요.
- **숫자는 바뀌어요**: 연준 총자산 최신 값은 2026-12-16 기준이고, 매주 새로 발표돼요.

## 스스로 확인해 봐요

::: check
중앙은행이 연금 기금에게서 국채 100을 사면, 은행 대출이 없는데도 예금이 늘어나는 이유를 장부로 설명해 보세요.

중앙은행은 준비금 100을 새로 만들어 연금 기금의 거래 은행에 넣어 줘요. 그 은행은 연금 기금 통장에 예금 100을 적어요. 은행의 자산(준비금)과 부채(예금)가 함께 늘어나요.
:::

::: check
QE가 장기 금리를 낮추는 길을 채권 가격으로 내 말로 설명해 보세요.

중앙은행이 큰 규모로 장기 채권을 사면 수요가 늘어 값이 올라요. 받을 현금흐름은 그대로인데 값이 오르면 수익률은 내려가요. 그 장기 금리에 묶인 대출 금리도 따라 내려가요.
:::

::: check
연준이 2025년 12월 QT를 끝낸 뒤 곧 단기 국채를 다시 사기 시작한 건 QE를 다시 시작한 걸까요?

연준과 뉴욕 연준은 이를 지급준비금이 너무 줄지 않게 관리하는 매입이라고 설명해요. 장기 금리를 낮추려는 장기 채권 대량 매입(QE)과는 목적과 대상 만기가 달라요. 다만 장부가 다시 커진다는 점은 같아서, 이름보다 목적과 규모를 함께 봐야 해요.
:::
