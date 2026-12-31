---
{
  "title": "신용등급과 가산금리",
  "titleEn": "Credit Ratings and Spreads",
  "summary": "못 갚을 위험이 큰 쪽은 국채보다 이자를 더 줘요. 그 차이가 가산금리이고, 시장의 겁을 재는 온도계예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["bond","credit-rating","credit-spread","default"],
  "asOf": "2026-12-31",
  "reviewAfter": "2027-06-30",
  "links": [
    {"to":"economics/bond-price-yield","kind":"builds_on","reason":"채권 가격은 받을 돈을 금리로 할인한 값이에요. 가산금리가 벌어지면 할인하는 금리가 올라가서, 국채 금리가 그대로여도 그 회사의 채권 가격이 내려요."},
    {"to":"economics/bond-basics","kind":"builds_on","reason":"채권은 빌린 쪽이 약속을 지킬 때만 다 받는 돈이에요. 그 약속이 깨질 위험에 값을 매긴 것이 가산금리예요."},
    {"to":"economics/case-2008-crisis","kind":"applies","reason":"2008년 금융위기에서는 최고 등급을 받은 주택담보대출 증권이 무더기로 하향됐고, 회사채 가산금리는 1953년 이후 가장 높이 올랐어요. 등급이 늦고 가산금리가 겁을 먼저 보여 준 사례예요."},
    {"to":"fx/risk-off-dollar","kind":"related","reason":"세계가 겁을 먹으면 돈이 위험한 곳에서 안전한 곳으로 옮겨 가요. 그 움직임이 외환 시장에서는 달러 강세로, 채권 시장에서는 가산금리 확대로 나타나요."},
    {"to":"stocks/diversification","kind":"related","reason":"한 회사의 부도는 여러 채권에 나눠 담으면 평균으로 다룰 수 있어요. 그러나 불황에는 부도가 한꺼번에 늘어서, 분산 투자로 없앨 수 없는 위험이 남고 가산금리가 그 값을 쳐줘요."}
  ],
  "sources": [
    {"title":"Moody's Seasoned Baa Corporate Bond Yield Relative to Yield on 10-Year Treasury Constant Maturity (BAA10YM)","url":"https://fred.stlouisfed.org/series/BAA10YM","publisher":"Moody's, FRED(세인트루이스 연방준비은행)에서 봄","kind":"data","accessed":"2026-12-31"},
    {"title":"ECOS 시장금리(월평균): 국고채 3년, 회사채 3년 AA-, BBB-","url":"https://ecos.bok.or.kr/","publisher":"한국은행","kind":"data","accessed":"2026-12-31"},
    {"title":"신용등급 정의","url":"https://www.korearatings.com/cms/frCmnCon/index.do?MENU_ID=240","publisher":"한국기업평가","kind":"official","accessed":"2026-12-31"},
    {"title":"평균누적부도율 (1998~2025)","url":"https://www.korearatings.com/cms/frCmnCon/index.do?MENU_ID=480","publisher":"한국기업평가","kind":"data","accessed":"2026-12-31"},
    {"title":"Updated Investor Bulletin: The ABCs of Credit Ratings","url":"https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-8","publisher":"U.S. Securities and Exchange Commission","kind":"official","accessed":"2026-12-31"},
    {"title":"The price impact of rating announcements: evidence from the credit default swap market (Micu, Remolona, Wooldridge, BIS Quarterly Review, June 2004)","url":"https://www.bis.org/publ/qtrpdf/r_qt0406e.htm","publisher":"Bank for International Settlements","kind":"paper","accessed":"2026-12-31"},
    {"title":"BIS Quarterly Review, December 2003: The credit spread puzzle (press release)","url":"https://www.bis.org/press/p031208.htm","publisher":"Bank for International Settlements","kind":"official","accessed":"2026-12-31"},
    {"title":"Credit Spreads and Business Cycle Fluctuations (Gilchrist, Zakrajšek)","url":"https://www.nber.org/papers/w17021","publisher":"National Bureau of Economic Research","kind":"paper","accessed":"2026-12-31"},
    {"title":"The Financial Crisis Inquiry Report (2011)","url":"https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf","publisher":"Financial Crisis Inquiry Commission","kind":"official","accessed":"2026-12-31"},
    {"title":"금융안정보고서 (2022년 12월)","url":"https://www.bok.or.kr/portal/bbs/P0000593/view.do?nttId=10074512&menuNo=200449","publisher":"한국은행","kind":"official","accessed":"2026-12-31"},
    {"title":"Federal Reserve announces extensive new measures to support the economy (2020-03-23)","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323b.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-31"}
  ]
}
---
## 왜 필요해요?

2026년 11월 한국에서 3년 동안 돈을 빌리는 값은 이랬어요. 모두 한 달 평균이에요.

| 빌리는 쪽 | 1년 이자율 | 국채와의 차이 |
|---|---|---|
| 나라(국고채) | 3.68% | |
| 신용등급 AA− 회사 | 4.36% | 0.68%포인트 |
| 신용등급 BBB− 회사 | 10.19% | 6.51%포인트 |

기간도 같고 돈도 같은 원화예요. 그런데 이자가 세 배 가까이 차이 나요. 이 차이가 무엇의 값인지 알면, 이자가 높은 채권을 봤을 때 "좋다"보다 "왜 이렇게 많이 주지?"를 먼저 묻게 돼요.

## 이름부터 알고 가요

- **신용위험(Credit Risk)**: 돈을 빌린 쪽이 약속한 이자나 원금을 못 줄 위험이에요. 실제로 못 주면 **부도(Default)**라고 해요.
- **신용등급(Credit Rating)**: 갚을 능력을 글자로 줄 세운 의견이에요.
- **신용평가회사(Credit Rating Agency)**: 등급을 매기는 회사예요. 세계에서는 S&P, 무디스(Moody's), 피치(Fitch), 한국에서는 한국기업평가, 한국신용평가, NICE신용평가가 잘 알려져 있어요.
- **가산금리(Credit Spread)**: 어떤 채권의 금리에서 만기가 같은 국채의 금리를 뺀 값이에요. 신용 스프레드라고도 해요.
- **bp(Basis Point, 베이시스포인트)**: 0.01%포인트예요. 100bp가 1%포인트예요.
- **회수율(Recovery Rate)**: 부도가 났을 때 원금 가운데 돌려받는 비율이에요.
- **예상 손실(Expected Loss)**: 부도 확률에, 부도 때 잃는 비율을 곱한 값이에요.

등급은 AAA가 가장 높고 D가 가장 낮아요. AA부터 B까지는 같은 글자 안에서도 +와 −로 나눠요.

| 등급 | 묶음 | 뜻을 짧게 하면 |
|---|---|---|
| AAA, AA, A | 투자등급(Investment Grade) | 갚을 능력이 충분해요 |
| BBB | 투자등급 | 지금은 괜찮지만 상황이 나빠지면 흔들릴 수 있어요 |
| BB, B | 투기등급(Speculative Grade) | 못 갚을 가능성을 함께 봐야 해요 |
| CCC, CC, C | 투기등급 | 못 갚을 가능성이 커요 |
| D | | 이미 못 갚고 있어요 |

무디스는 글자를 다르게 써요. BBB와 같은 칸이 Baa예요. BBB−(Baa3)까지가 투자등급이고, 그 아래 BB+부터 투기등급이에요.

## 처음엔 이렇게 생겼어요

지어낸 가구 회사 '물결가구'가 있어요.

- 3년 국채 금리는 3.0%예요. 끝까지 안 바뀐다고 할게요.
- 물결가구의 등급은 A+이고, 3년 채권을 3.6%에 발행했어요. 가산금리는 60bp예요.
- 이 채권 한 장은 1만 원이고, 지금 시장에서도 1만 원에 팔려요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **회사가 내야 하는 금리 = 같은 만기의 국채 금리 + 가산금리.** 나쁜 소식이 오면 가산금리가 벌어지고, 새로 빌리는 이자는 늘고, 이미 나온 채권 값은 내려요.

::: sketch
```json
{"caption": "지어낸 회사 '물결가구'에 나쁜 소식이 이어질 때: 등급, 가산금리, 새 이자, 옛 채권 값", "kind": "frames", "width": 640, "height": 480, "frames": [{"title": "조용한 날", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "조용한 날", "tone": "red", "size": 22}, {"id": "rAAA", "type": "box", "x": 24, "y": 66, "w": 104, "h": 34, "label": "AAA", "tone": "mute", "size": 18}, {"id": "rAA", "type": "box", "x": 24, "y": 104, "w": 104, "h": 34, "label": "AA", "tone": "mute", "size": 18}, {"id": "rA", "type": "box", "x": 24, "y": 142, "w": 104, "h": 34, "label": "A+", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "rBBB", "type": "box", "x": 24, "y": 180, "w": 104, "h": 34, "label": "BBB", "tone": "mute", "size": 18}, {"id": "rBB", "type": "box", "x": 24, "y": 218, "w": 104, "h": 34, "label": "BB", "tone": "mute", "size": 18}, {"id": "rB", "type": "box", "x": 24, "y": 256, "w": 104, "h": 34, "label": "B", "tone": "mute", "size": 18}, {"id": "rCCC", "type": "box", "x": 24, "y": 294, "w": 104, "h": 34, "label": "CCC", "tone": "mute", "size": 18}, {"id": "rCC", "type": "box", "x": 24, "y": 332, "w": 104, "h": 34, "label": "CC", "tone": "mute", "size": 18}, {"id": "rC", "type": "box", "x": 24, "y": 370, "w": 104, "h": 34, "label": "C", "tone": "mute", "size": 18}, {"id": "rD", "type": "box", "x": 24, "y": 408, "w": 104, "h": 34, "label": "D", "tone": "mute", "size": 18}, {"id": "cut", "type": "line", "x": 14, "y": 216, "x2": 150, "y2": 216, "tone": "ink"}, {"id": "h1", "type": "text", "x": 196, "y": 84, "label": "새로 빌릴 때 내는 이자", "tone": "mute", "size": 18}, {"id": "gov", "type": "box", "x": 196, "y": 102, "w": 138, "h": 46, "label": "국채 3.0%", "size": 18}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 27.6, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 60bp = 3.6%", "tone": "blue", "size": 22}, {"id": "s1", "type": "line", "x": 196, "y": 208, "x2": 616, "y2": 208, "tone": "mute"}, {"id": "h2", "type": "text", "x": 196, "y": 238, "label": "100억 원을 1년 빌리면 이자", "tone": "mute", "size": 18}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "3.6억 원", "tone": "blue", "size": 24}, {"id": "s2", "type": "line", "x": 196, "y": 306, "x2": 616, "y2": 306, "tone": "mute"}, {"id": "h3", "type": "text", "x": 196, "y": 336, "label": "옛 채권(1만 원짜리)의 값", "tone": "mute", "size": 18}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "10,000원", "tone": "blue", "size": 24}], "note": "지어낸 회사 **물결가구**예요. 등급은 A+이고, 3년 국채가 3.0%일 때 3.6%로 돈을 빌려요. 가산금리는 ==60bp==예요. 왼쪽 사다리의 검은 선 위가 투자등급, 아래가 투기등급이에요.", "guess": {"ask": "나쁜 소식이 나온 날, 가장 먼저 움직이는 건?", "choices": ["신용등급", "가산금리", "국채 금리"], "answer": ["가산금리"]}}, {"title": "나쁜 소식", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "매출이 크게 줄었다는 소식", "tone": "red", "size": 22}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 55.2, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 120bp = 4.2%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "4.2억 원", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "9,834원", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 312, "y": 370, "label": "← 10,000원", "tone": "mute", "size": 18}], "note": "매출이 크게 줄었다는 소식이 나왔어요. 등급은 **그대로 A+**인데, 채권을 사고파는 사람들은 벌써 이자를 더 달라고 해요. 가산금리가 ==120bp==로 벌어지고 옛 채권은 싸졌어요.", "guess": {"ask": "가산금리가 더 벌어지면 옛 채권 값은?", "choices": ["올라요", "내려요"], "answer": ["내려요"]}}, {"title": "전망 하향", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "신용평가회사가 전망을 낮춰요", "tone": "red", "size": 22}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 92, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 200bp = 5.0%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "5.0억 원", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "9,619원", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 312, "y": 370, "label": "← 9,834원", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 196, "y": 424, "label": "등급은 A+ 그대로, 전망만 '부정적'", "tone": "red", "size": 20}], "note": "이제야 신용평가회사가 움직여요. 등급은 놔두고 전망만 '부정적'으로 바꿔요. 앞으로 1~2년 안에 내릴 수도 있다는 의견이에요. 꼭 내린다는 예고는 아니에요. 가산금리는 이미 ==200bp==예요."}, {"title": "등급 하향", "remove": ["out"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "등급이 내려가요: A+ → BBB+", "tone": "red", "size": 22}, {"id": "rA", "type": "box", "x": 24, "y": 142, "w": 104, "h": 34, "label": "A", "tone": "mute", "size": 18}, {"id": "rBBB", "type": "box", "x": 24, "y": 180, "w": 104, "h": 34, "label": "BBB+", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 119.6, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 260bp = 5.6%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "5.6억 원", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "9,461원", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 312, "y": 370, "label": "← 9,619원", "tone": "mute", "size": 18}], "note": "등급이 A+에서 **BBB+**로 세 칸 내려갔어요(A+, A, A−, BBB+). 가산금리는 260bp예요. 앞에서 많이 벌어져 있어서, 정작 하향한 날에는 ==60bp==만 더 움직였어요.", "guess": {"ask": "BB+로 한 번 더 내려가면 새 이자는?", "choices": ["5.6% 근처", "크게 뛰어요", "내려가요"], "answer": ["크게 뛰어요"]}}, {"title": "투기등급", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "한 번 더 내려가요: BB+", "tone": "red", "size": 22}, {"id": "rBBB", "type": "box", "x": 24, "y": 180, "w": 104, "h": 34, "label": "BBB", "tone": "mute", "size": 18}, {"id": "rBB", "type": "box", "x": 24, "y": 218, "w": 104, "h": 34, "label": "BB+", "tone": "red", "fill": "hachure", "size": 20}, {"id": "sp", "type": "box", "x": 334, "y": 102, "w": 230, "h": 46, "tone": "red", "fill": "hachure"}, {"id": "spv", "type": "text", "x": 196, "y": 176, "label": "3.0% + 500bp = 8.0%", "tone": "red", "size": 22}, {"id": "cost", "type": "text", "x": 196, "y": 272, "label": "8.0억 원", "tone": "red", "size": 24}, {"id": "pr", "type": "text", "x": 196, "y": 370, "label": "8,866원", "tone": "red", "size": 24}, {"id": "was", "type": "text", "x": 312, "y": 370, "label": "← 9,461원", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 196, "y": 424, "label": "선을 넘어 투기등급이 됐어요", "tone": "red", "size": 20}], "note": "**BB+**가 돼서 투기등급으로 넘어갔어요. 투자등급만 담기로 정해 둔 곳들은 이 채권을 팔아야 해요. 가산금리가 ==500bp==로 뛰고, 100억 원을 빌리는 값이 1년에 3.6억에서 8억 원이 됐어요."}, {"title": "두 갈래", "remove": ["h1", "gov", "sp", "spv", "s1", "h2", "cost", "s2", "h3", "pr", "was", "out"], "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "이 채권의 두 갈래 끝", "tone": "red", "size": 22}, {"id": "rBB", "type": "box", "x": 24, "y": 218, "w": 104, "h": 34, "label": "BB+", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "a", "type": "box", "x": 196, "y": 84, "w": 420, "h": 150, "tone": "blue"}, {"id": "a1", "type": "text", "x": 214, "y": 112, "label": "약속을 지키면", "tone": "blue", "size": 20}, {"id": "a2", "type": "text", "x": 214, "y": 152, "label": "10,000원 + 이자", "size": 24}, {"id": "a3", "type": "text", "x": 214, "y": 198, "label": "값은 만기에 1만 원으로 돌아와요", "tone": "mute", "size": 18}, {"id": "b", "type": "box", "x": 196, "y": 262, "w": 420, "h": 150, "tone": "red"}, {"id": "b1", "type": "text", "x": 214, "y": 290, "label": "약속을 못 지키면", "tone": "red", "size": 20}, {"id": "b2", "type": "text", "x": 214, "y": 330, "label": "4,000원쯤", "size": 24}, {"id": "b3", "type": "text", "x": 214, "y": 376, "label": "원금의 40%만 돌려받는다고 하면", "tone": "mute", "size": 18}], "note": "8,866원에 산 사람의 끝은 둘 중 하나예요. 회사가 버티면 **1만 원과 이자**를 다 받아요. 무너지면 일부만 받아요. 가산금리 500bp는 이 ==두 갈래를 함께 지는 값==이에요."}]}
```
:::

국채 금리는 한 번도 안 움직였어요. 그래도 채권 값은 1만 원에서 8,866원이 됐어요. 값을 계산하는 방법은 [채권 가격과 금리](/wiki/economics/bond-price-yield)에 있어요.

### 가산금리는 얼마가 맞을까

지어낸 예시로 계산해 봐요. 비슷한 회사 100곳에 100만 원씩, 모두 1억 원을 1년 빌려줘요. 국채는 3%를 줘요. 100곳 가운데 2곳이 부도가 나고, 부도 난 곳은 40만 원씩만 돌려줘요.

1. 국채를 샀다면 1년 뒤 1억 300만 원이에요. 이게 본전의 기준이에요.
2. 부도 난 2곳에서는 80만 원을 받아요.
3. 그러면 남은 98곳이 1억 220만 원을 줘야 해요. 한 곳에 104만 2,857원이에요.
4. 그래서 이자는 약 4.29%여야 해요. 가산금리로는 **약 129bp**예요.

예상 손실은 2% × 60% = 1.2%, 곧 120bp예요. 129bp가 조금 더 큰 건, 부도 난 곳에서는 이자도 못 받기 때문이에요.

이제 회사들이 5%를 준다고 해 봐요. 가산금리는 200bp예요. 부도가 몇 곳이냐에 따라 결과가 이렇게 달라요.

| 100곳 중 부도 | 1년 수익률 | 국채 3%와 견주면 |
|---|---|---|
| 0곳 | 5.00% | 이겨요 |
| 2곳 | 3.70% | 이겨요 |
| 5곳 | 1.75% | 져요 |
| 10곳 | −1.50% | 원금도 줄어요 |

129bp를 넘는 71bp는 **걱정값**이에요. 2곳이라던 부도가 5곳이나 10곳이 될 수도 있는데, 그걸 떠안는 대가예요. 공식 이름은 **위험 프리미엄(Risk Premium)**이에요.

### 시장 전체의 온도계

회사 하나의 사정이 나빠지면 그 회사의 가산금리만 벌어져요. 모두의 가산금리가 한꺼번에 벌어지면 시장이 겁을 먹었다는 신호예요. 미국의 실제 숫자를 볼게요.

::: sketch
```json
{"caption": "미국 Baa 회사채 금리 − 10년 국채 금리, 고른 달의 평균(%포인트). 자료: 무디스(Moody's) Baa 회사채 수익률, FRED에서 봄", "kind": "frames", "width": 640, "height": 430, "frames": [{"title": "보통 때", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "보통 때 (%포인트)", "tone": "red", "size": 22}, {"id": "base", "type": "line", "x": 34, "y": 356, "x2": 620, "y2": 356, "tone": "ink"}, {"id": "med", "type": "line", "x": 34, "y": 271.4, "x2": 620, "y2": 271.4, "tone": "mute"}, {"id": "medl", "type": "text", "x": 196, "y": 255.4, "label": "가로선: 1953년부터 모든 달의 가운데값 1.84", "tone": "mute", "size": 18}, {"id": "b2007-06", "type": "box", "x": 50, "y": 282.4, "w": 56, "h": 73.6, "tone": "red", "fill": "hachure"}, {"id": "v2007-06", "type": "text", "x": 56, "y": 302.4, "label": "1.60", "tone": "red", "size": 20}, {"id": "m2007-06", "type": "text", "x": 58, "y": 376, "label": "2007", "size": 18}, {"id": "n2007-06", "type": "text", "x": 64, "y": 403, "label": "6월", "tone": "mute", "size": 18}], "note": "2007년 6월, Baa 등급(BBB와 같은 칸) 회사채는 10년 국채보다 ==1.60%포인트== 더 줬어요. 1953년부터 있는 모든 달을 줄 세웠을 때 한가운데인 1.84와 비슷한, 평범한 때예요.", "guess": {"ask": "리먼이 무너지기 한 달 전 온도계는?", "choices": ["1.60 그대로", "3.26", "6.01"], "answer": ["3.26"]}}, {"title": "2008년 8월", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "리먼이 무너지기 한 달 전", "tone": "red", "size": 22}, {"id": "medl", "type": "text", "x": 582, "y": 257.4, "label": "1.84", "tone": "mute", "size": 18}, {"id": "b2007-06", "type": "box", "x": 50, "y": 282.4, "w": 56, "h": 73.6, "tone": "blue", "fill": "hachure"}, {"id": "v2007-06", "type": "text", "x": 56, "y": 302.4, "label": "1.60", "tone": "blue", "size": 20}, {"id": "b2008-08", "type": "box", "x": 134, "y": 206, "w": 56, "h": 150, "tone": "red", "fill": "hachure"}, {"id": "v2008-08", "type": "text", "x": 140, "y": 226, "label": "3.26", "tone": "red", "size": 20}, {"id": "m2008-08", "type": "text", "x": 142, "y": 376, "label": "2008", "size": 18}, {"id": "n2008-08", "type": "text", "x": 148, "y": 403, "label": "8월", "tone": "mute", "size": 18}], "note": "2008년 8월에는 ==3.26==이에요. 리먼브러더스는 아직 무너지지 않았어요(9월 15일). 온도계는 **이미 두 배로** 올라 있었어요."}, {"title": "2008년 12월", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "2008년 12월: 가장 높았던 달", "tone": "red", "size": 22}, {"id": "b2008-08", "type": "box", "x": 134, "y": 206, "w": 56, "h": 150, "tone": "blue", "fill": "hachure"}, {"id": "v2008-08", "type": "text", "x": 140, "y": 226, "label": "3.26", "tone": "blue", "size": 20}, {"id": "b2008-12", "type": "box", "x": 218, "y": 79.5, "w": 56, "h": 276.5, "tone": "red", "fill": "hachure"}, {"id": "v2008-12", "type": "text", "x": 224, "y": 99.5, "label": "6.01", "tone": "red", "size": 20}, {"id": "m2008-12", "type": "text", "x": 226, "y": 376, "label": "2008", "size": 18}, {"id": "n2008-12", "type": "text", "x": 232, "y": 403, "label": "12월", "tone": "mute", "size": 18}, {"id": "b2009-09", "type": "box", "x": 302, "y": 222.1, "w": 56, "h": 133.9, "tone": "blue", "fill": "hachure"}, {"id": "v2009-09", "type": "text", "x": 308, "y": 242.1, "label": "2.91", "tone": "blue", "size": 20}, {"id": "m2009-09", "type": "text", "x": 310, "y": 376, "label": "2009", "size": 18}, {"id": "n2009-09", "type": "text", "x": 316, "y": 403, "label": "9월", "tone": "mute", "size": 18}], "note": "2008년 12월에는 ==6.01==, 1953년 이후 가장 높은 달이에요. 회사채를 들고 있는 게 그만큼 무서웠다는 뜻이에요. 아홉 달 뒤에는 2.91까지 내려왔어요.", "guess": {"ask": "2020년 2월 2.11이던 것이 4월에는?", "choices": ["1.5쯤", "2.1쯤", "3.5쯤"], "answer": ["3.5쯤"]}}, {"title": "2020년 봄", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "2020년: 두 달 만에", "tone": "red", "size": 22}, {"id": "b2008-12", "type": "box", "x": 218, "y": 79.5, "w": 56, "h": 276.5, "tone": "blue", "fill": "hachure"}, {"id": "v2008-12", "type": "text", "x": 224, "y": 99.5, "label": "6.01", "tone": "blue", "size": 20}, {"id": "b2020-02", "type": "box", "x": 386, "y": 258.9, "w": 56, "h": 97.1, "tone": "blue", "fill": "hachure"}, {"id": "v2020-02", "type": "text", "x": 392, "y": 244.9, "label": "2.11", "tone": "blue", "size": 20}, {"id": "m2020-02", "type": "text", "x": 394, "y": 376, "label": "2020", "size": 18}, {"id": "n2020-02", "type": "text", "x": 400, "y": 403, "label": "2월", "tone": "mute", "size": 18}, {"id": "b2020-04", "type": "box", "x": 470, "y": 196.4, "w": 56, "h": 159.6, "tone": "red", "fill": "hachure"}, {"id": "v2020-04", "type": "text", "x": 476, "y": 216.4, "label": "3.47", "tone": "red", "size": 20}, {"id": "m2020-04", "type": "text", "x": 478, "y": 376, "label": "2020", "size": 18}, {"id": "n2020-04", "type": "text", "x": 484, "y": 403, "label": "4월", "tone": "mute", "size": 18}], "note": "2020년 2월 2.11에서 4월 ==3.47==로 뛰었어요. 하루 단위로는 3월 23일의 4.31이 가장 높았어요. 이날 연준이 **회사채 시장 지원**을 발표했어요."}, {"title": "2026년 11월", "add": [{"id": "ev", "type": "text", "x": 20, "y": 28, "label": "가장 최근", "tone": "red", "size": 22}, {"id": "b2020-04", "type": "box", "x": 470, "y": 196.4, "w": 56, "h": 159.6, "tone": "blue", "fill": "hachure"}, {"id": "v2020-04", "type": "text", "x": 476, "y": 216.4, "label": "3.47", "tone": "blue", "size": 20}, {"id": "b2026-11", "type": "box", "x": 554, "y": 285.2, "w": 56, "h": 70.8, "tone": "red", "fill": "hachure"}, {"id": "v2026-11", "type": "text", "x": 560, "y": 305.2, "label": "1.54", "tone": "red", "size": 20}, {"id": "m2026-11", "type": "text", "x": 562, "y": 376, "label": "2026", "size": 18}, {"id": "n2026-11", "type": "text", "x": 568, "y": 403, "label": "11월", "tone": "mute", "size": 18}], "note": "2026년 11월은 ==1.54==예요. 가운데값 1.84보다 낮은, 조용한 쪽이에요. 낮다는 건 지금 덜 무서워한다는 뜻이지, **앞으로 안전하다는 보증은 아니에요**."}]}
```
:::

## 왜 이렇게 돼요?

1. 국채와 똑같은 이자를 주면서 부도 위험이 있는 채권은 아무도 안 사요. 그래서 위험한 쪽이 이자를 더 줘야 해요.
2. 더 주는 몫의 첫 부분은 예상 손실이에요. 평균해서 잃을 만큼은 받아야 본전이에요.
3. 나머지는 걱정값이에요. 부도는 불황에 몰려서 나요. 내 월급도 불안한 때에 손해가 겹치니, 사람들은 평균보다 더 받으려고 해요. 팔기 어려운 채권이라는 점도 값에 들어가요.
4. 소식이 나오면 사고파는 사람들은 그날 바로 값을 바꿔요. 신용평가회사는 자료를 모아 검토한 뒤에 등급을 바꿔요. 그래서 가산금리가 먼저, 등급이 나중에 움직일 때가 많아요.
5. 가산금리가 벌어지면 회사가 내야 할 이자가 늘어요. 이자가 늘면 갚기가 더 어려워져요. 겁이 정말로 회사를 약하게 만들 수도 있어요.

::: why
투자등급과 투기등급 사이의 선이 특별한 이유가 있어요. 큰돈을 굴리는 곳 가운데는 규칙 때문에 투기등급 채권을 가질 수 없는 곳이 많아요. 그래서 BBB−에서 BB+로 한 칸 내려가면, 다른 한 칸보다 팔 사람이 많아질 수 있어요.
:::

## 이 설명이 깔고 있는 가정

::: assume
물결가구의 가산금리와 등급은 지어냈어요. 국채 금리는 안 변하고, 단계마다 남은 만기가 똑같이 3년이라고 했어요. 100곳 예시는 부도 확률과 회수율을 안다고 했지만, 실제로는 아무도 미리 몰라요.
:::

**실제 데이터와 맞나요?**

- **등급의 순서는 대체로 맞았어요.** 한국기업평가가 등급을 준 회사들의 1998~2025년 기록이에요. 3년 안에 부도가 난 비율은 A 0.21%, BBB 1.38%, BB 7.97%, B 13.96%였어요. AA와 AAA는 0%였어요.
- **가산금리는 예상 손실보다 훨씬 커요.** 국제결제은행(BIS)이 2003년에 소개한 연구에서는 BBB 채권의 가산금리가 예상 손실의 여덟 배쯤이었어요. 왜 이렇게 큰지는 '가산금리 퍼즐(Credit Spread Puzzle)'이라고 불러요.
- **가산금리는 먼저 움직이곤 해요.** BIS의 2004년 연구를 보면, 나쁜 등급 소식이 나오기 전 거래일로 60일(석 달 가까이) 동안, 부도에 대비하는 보험(CDS)의 값이 이미 오르고 있던 때가 많았어요. 그래도 발표가 나면 또 움직였어요. 등급에도 새 정보가 있다는 뜻이에요.
- **걱정값이 경기를 먼저 말해 주기도 해요.** 길크리스트와 자크라이셰크의 연구를 보면, 가산금리가 미국 경기를 내다보는 힘은 대부분 예상 부도로 설명되지 않는 몫에서 나왔어요.

**2022년 한국에서도 봤어요.** 강원도가 갚겠다고 약속한 2,050억 원짜리 단기 증권이 9월 29일에 상환되지 못했어요. 이 증권은 단기 등급 가운데 가장 높은 A1을 받고 있었는데, 그날 C로, 10월 5일에는 부도를 뜻하는 D로 떨어졌어요. 레고랜드 사태로 알려진 일이에요. 겁은 상관없는 회사로도 번졌어요.

| 달 | 3년 AA− 회사채의 가산금리 |
|---|---|
| 2022년 8월 | 0.98%포인트 |
| 2022년 10월 | 1.20%포인트 |
| 2022년 12월 | 1.67%포인트 |
| 2023년 6월 | 0.81%포인트 |
| 2026년 11월 | 0.68%포인트 |

**다르게 설명할 수도 있어요.** 2022년에는 한국은행이 기준금리도 빠르게 올리고 있어서, 벌어진 몫이 모두 이 사건 때문이라고 할 수는 없어요. 가산금리에는 세금 차이나 팔기 어려운 정도도 섞여 있어요. 가산금리가 올랐다고 부도가 꼭 늘어나는 것도 아니에요.

## 이럴 땐 조심해요

- **등급은 의견이에요.** 보증도 아니고 사라는 권유도 아니에요. AAA도 드물게 부도가 나요. 값이 얼마나 흔들릴지, 쉽게 팔 수 있을지도 알려 주지 않아요.
- **등급은 늦을 수 있어요.** 2006년에 무디스가 최고 등급을 준 주택담보대출 증권은 83%가 나중에 하향됐어요. [2008년 금융위기](/wiki/economics/case-2008-crisis)의 한 장면이에요.
- **등급 값은 누가 낼까요?** 많은 신용평가회사는 채권을 발행하는 쪽에서 돈을 받아요. 시험 보는 학생이 채점비를 내는 셈이라, 이해가 부딪힐 수 있어요.
- **높은 이자는 덤이 아니에요.** 2026년 11월 BBB− 회사채의 10.19%는 시장이 그만큼 걱정한다는 뜻이에요. 게다가 한 곳만 샀다면 결과는 평균이 아니라 '다 받거나, 일부만 받거나'예요.
- **만기를 맞춰서 견주세요.** 3년 회사채에서 10년 국채를 빼면 기간의 차이까지 섞여요. 위의 미국 자료도 완전히 맞지는 않아요. Baa 채권은 만기가 20년 이상인데 10년 국채를 빼거든요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**신용등급**

회사가 매기는 의견이에요. 글자로 나오고, 가끔 바뀌어요. 회사의 힘을 길게 봐요.
:::
::: col
**가산금리**

사고파는 사람들이 매기는 값이에요. 숫자로 나오고, 날마다 바뀌어요. 회사의 힘에 그날의 겁까지 섞여 있어요.
:::
::::

[수익률 곡선](/wiki/economics/yield-curve)도 금리의 차이를 봐요. 거기서는 빌린 쪽이 같고 **기간**이 달라요. 가산금리는 기간이 같고 **빌린 쪽**이 달라요.

## 스스로 확인해 봐요

::: check
등급이 그대로인데 채권 값이 내렸어요. 국채 금리도 안 움직였어요. 무슨 일이 있었을까요?

그 회사의 가산금리가 벌어진 거예요. 시장이 나쁜 소식을 듣고 이자를 더 요구하면, 이미 나온 채권은 싸져야 팔려요. 등급은 나중에 따라올 수 있어요.
:::

::: check
100곳 가운데 4곳이 부도가 나고 회수율이 50%라면 예상 손실은 몇 bp일까요?

부도 확률 4% × 잃는 비율 50% = 2%, 곧 200bp예요. 본전이 되려면 부도 난 곳에서 못 받는 이자까지 생각해서 이보다 조금 더 받아야 해요.
:::

::: check
"가산금리가 예상 손실보다 크니까 회사채를 사면 늘 이긴다." 왜 틀렸을까요?

예상 손실은 평균이에요. 불황에는 부도가 평균보다 훨씬 많이, 한꺼번에 나요. 더 받는 몫은 그런 해를 견디는 대가예요. 위 표에서도 5곳이 부도 나면 국채에 졌어요.
:::

::: check
안 보고 설명해 보세요. 가산금리를 왜 '온도계'라고 부를까요?

회사들이 실제로 무너지기 전에, 사람들이 얼마나 걱정하는지를 숫자로 보여 주기 때문이에요. 다만 온도계는 열이 있다는 것만 알려 줘요. 무슨 병인지, 정말 쓰러질지는 알려 주지 않아요.
:::
