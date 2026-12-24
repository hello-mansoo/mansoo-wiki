---
{
  "title": "2008 원화 급락",
  "titleEn": "2008 KRW Depreciation (Global Financial Crisis)",
  "summary": "리먼 파산 뒤 달러를 빌릴 수 없어 원/달러가 1,500원대로 뛰고 되돌기까지를 따라가요",
  "kind": "case",
  "difficulty": 2,
  "tags": ["fx","crisis","dollar-funding","swap-line"],
  "asOf": "2026-12-22",
  "reviewAfter": "2027-06-30",
  "links": [
    {"to":"fx/risk-off-dollar","kind":"builds_on","reason":"위기 때 만기가 온 달러 빚을 갚으려는 수요가 몰려 원화가 약해지는 경로를 위험 회피와 안전자산 달러에서 먼저 보면 좋아요. 2008년 원화 급락은 그 경로가 은행 차입을 통해 한꺼번에 작동한 경우예요."},
    {"to":"fx/fx-reserves-intervention","kind":"builds_on","reason":"당국이 외환보유액에서 달러를 풀면 급한 수요는 메우지만 보유액이 줄어요. 2008년에 그 감소가 오히려 불안을 키운 이유를 보려면 개입과 보유액의 관계가 먼저 필요해요."},
    {"to":"fx/fx-exporters","kind":"builds_on","reason":"조선사 같은 수출 기업이 미래 달러를 선물환으로 미리 판 것이 2008년 은행의 단기 달러 차입으로 이어졌어요. 수출 기업의 선물환 매도가 무엇인지 알아야 이 고리가 보여요."},
    {"to":"fx/interest-rate-parity","kind":"then","reason":"BIS 분석은 2008년 달러 부족을 이자율 평가가 깨진 폭으로 재요. 선물환율이 금리 차로 정해지는 규칙을 보면 그 괴리가 왜 달러 부족의 가격인지 이해돼요."},
    {"to":"fx/case-2022-strong-dollar","kind":"contrasts","reason":"2008년과 2022년 모두 원/달러가 1,400원을 넘었지만, 2008년은 달러를 빌릴 수 없는 위기였고 2022년 고환율은 금리 차와 에너지 수입, 달러 전체 강세가 겹친 경우예요. 엔화가 반대로 움직인 점이 차이를 보여 줘요."}
  ],
  "sources": [
    {"title":"Baba, N. & Shim, I. (2010). Policy responses to dislocations in the FX swap market: the experience of Korea. BIS Quarterly Review, June 2010, pp. 29–39 (Table 1, Table 2, Graph 3)","url":"https://www.bis.org/publ/qtrpdf/r_qt1006e.htm","publisher":"Bank for International Settlements","kind":"paper","accessed":"2026-12-22"},
    {"title":"Federal Reserve press release, 2008-10-29: swap lines with Banco Central do Brasil, Banco de Mexico, Bank of Korea, Monetary Authority of Singapore (up to $30 billion each, through 2009-04-30)","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20081029b.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-22"},
    {"title":"Federal Reserve press release, 2009-02-03: swap lines extended to 2009-10-30","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20090203a.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-22"},
    {"title":"Federal Reserve press release, 2009-06-25: swap lines extended to 2010-02-01","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20090625a.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-22"},
    {"title":"Federal Reserve press release, 2010-01-27: temporary liquidity swap arrangements expire on 2010-02-01","url":"https://www.federalreserve.gov/newsevents/pressreleases/monetary20100127a.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-22"},
    {"title":"Open Market Operations — federal funds target rate changes, 2008","url":"https://www.federalreserve.gov/monetarypolicy/openmarket.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-22"},
    {"title":"한국은행 기준금리 추이 (2008~2009년 변경일)","url":"https://www.bok.or.kr/portal/singl/baseRate/list.do?dataSeCd=01&menuNo=200643","publisher":"한국은행","kind":"data","accessed":"2026-12-22"},
    {"title":"한국은행 경제통계시스템 ECOS — 원/달러 종가 15:30(731Y003), 외환보유액(732Y001), 대외채무 단기(311Y004), 경상수지(301Y013)","url":"https://ecos.bok.or.kr/","publisher":"한국은행","kind":"data","accessed":"2026-12-22"},
    {"title":"H.10 Foreign Exchange Rates — Historical rates for the Japanese yen","url":"https://www.federalreserve.gov/releases/h10/hist/dat00_ja.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"data","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

보유액이 2,000억 달러가 넘었는데, 왜 원/달러가 두 달여 만에 1,100원대에서 1,500원대로 뛰었을까요?

2008년 9월 미국 투자은행 리먼 브러더스가 파산한 뒤의 일이에요. 한국 은행들이 부실해서라기보다 **달러를 빌릴 수 없게 돼서**였다는 설명이 유력해요. 위기 때 달러 조달이 환율을 움직이는 경로, 보유액이 많아도 불안했던 이유, 한미 통화스와프 발표 다음 날 177원이 내린 이유를 날짜 순서로 볼게요.

## 이름부터 알고 가요

- **리먼 브러더스 파산(Lehman Brothers Bankruptcy)**: 2008년 9월 15일의 파산보호 신청이에요. 세계 은행 간 달러 대출이 얼어붙은 기점이에요.
- **디레버리징(Deleveraging)**: 빚을 줄이려고 빌려준 돈을 거둬들이는 거예요.
- **외환스와프(FX Swap)**: 오늘 원화를 주고 달러를 받은 뒤 만기에 되돌리는 거래예요. 원화를 담보로 달러를 빌리는 것과 같아요.
- **이자율 평가 괴리(CIP Deviation)**: 외환스와프로 빌린 달러의 금리에서 달러 시장 금리를 뺀 값이에요. 달러가 모자랄수록 커지는 "달러 부족의 가격"이에요.
- **단기 외채(Short-term External Debt)**: 1년 안에 갚아야 하는 외화 빚이에요. 만기마다 연장(롤오버, rollover)해야 유지돼요.
- **통화스와프(Central Bank Swap Line)**: 중앙은행끼리 자국 통화를 맡기고 상대 통화를 빌리는 약정이에요.

비유하면 월급날마다 마이너스 통장을 연장하며 살던 가게에, 은행들이 한꺼번에 "이번엔 연장 안 해요"라고 한 상황이에요. 가게 금고(보유액)가 꽤 커도, 금고를 열 때마다 남은 돈을 모두가 지켜봐요.

## 한 칸씩 따라가 봐요

환율은 ECOS 15시 30분 종가, 보유액은 월말 값, 금리는 한국은행 기준금리와 미국 연방기금금리 목표예요. 2008년 1월부터 시간 순서대로 따라가요.

::: sketch
```json
{"caption": "2008~2009년 원/달러 종가, 월말 외환보유액, 두 나라 정책금리: 리먼 파산부터 통화스와프 종료까지", "kind": "frames", "width": 800, "height": 480, "frames": [{"title": "처음", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "처음 (2008년 1~8월)", "size": 20}, {"id": "ref", "type": "line", "x": 329, "y": 62, "x2": 329, "y2": 420, "tone": "gray"}, {"id": "d0", "type": "text", "x": 24, "y": 76, "label": "2008-01-02", "tone": "red", "size": 18}, {"id": "b0", "type": "box", "x": 150, "y": 66, "w": 179, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 337, "y": 76, "label": "936.9원", "tone": "red", "size": 18}, {"id": "rh", "type": "text", "x": 562, "y": 84, "label": "외환보유액(월말)", "size": 18}, {"id": "rb", "type": "box", "x": 562, "y": 100, "w": 150, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rv", "type": "text", "x": 562, "y": 146, "label": "2,642.5억 달러", "tone": "blue", "size": 19}, {"id": "rd", "type": "text", "x": 562, "y": 174, "label": "3월 말", "size": 18}, {"id": "rd2", "type": "text", "x": 562, "y": 200, "label": "이해 최대", "tone": "blue", "size": 18}, {"id": "qh", "type": "text", "x": 562, "y": 240, "label": "기준금리 한 / 미", "size": 18}, {"id": "qv", "type": "text", "x": 562, "y": 268, "label": "5.00% / 2.00%", "tone": "blue", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 454, "label": "단기 외채 2007년 말 1,631.9억 → 2008년 9월 말 1,878.5억 달러", "size": 18}], "note": "2008년 1월 2일 종가는 **936.9원**이에요. BIS에 따르면 조선사 같은 수출 기업이 은행에 달러 선물환을 대거 팔았고, 은행은 그 위험을 덮으려고 ==짧은 만기로 달러를 빌렸어요==. 보유액은 3월 말 2,642.5억 달러로 이해 최대였어요.", "guess": {"ask": "9월 15일 리먼 파산 다음 날(16일) 종가는?", "choices": ["1,109.1원 그대로", "50.9원 올라요", "177원 내려요"], "answer": ["50.9원 올라요"]}}, {"title": "리먼 파산", "remove": ["rd2"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "9-15 리먼 파산 → 9월 말", "tone": "red", "size": 20}, {"id": "d0", "type": "text", "x": 24, "y": 76, "label": "2008-01-02", "size": 18}, {"id": "b0", "type": "box", "x": 150, "y": 66, "w": 179, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 337, "y": 76, "label": "936.9원", "tone": "blue", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 106, "label": "09-12", "tone": "red", "size": 18}, {"id": "b1", "type": "box", "x": 150, "y": 96, "w": 211.9, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 369.9, "y": 106, "label": "1,109.1원", "tone": "red", "size": 18}, {"id": "d2", "type": "text", "x": 24, "y": 136, "label": "09-16", "tone": "red", "size": 18}, {"id": "b2", "type": "box", "x": 150, "y": 126, "w": 221.6, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 379.6, "y": 136, "label": "1,160.0원", "tone": "red", "size": 18}, {"id": "d3", "type": "text", "x": 24, "y": 166, "label": "09-30", "tone": "red", "size": 18}, {"id": "b3", "type": "box", "x": 150, "y": 156, "w": 230.6, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 388.6, "y": 166, "label": "1,207.0원", "tone": "red", "size": 18}, {"id": "rb", "type": "box", "x": 562, "y": 100, "w": 136, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rv", "type": "text", "x": 562, "y": 146, "label": "2,396.7억 달러", "tone": "red", "size": 19}, {"id": "rd", "type": "text", "x": 562, "y": 174, "label": "9월 말", "size": 18}, {"id": "qv", "type": "text", "x": 562, "y": 268, "label": "5.25% / 2.00%", "tone": "red", "size": 19}, {"id": "sh", "type": "text", "x": 562, "y": 308, "label": "단기 외채 ÷ 보유액", "size": 18}, {"id": "sv", "type": "text", "x": 562, "y": 336, "label": "78.4% (9월 말)", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 454, "label": "9-16 하루 +50.9원 (15일은 서울 종가가 없어요)", "tone": "red", "size": 18}], "note": "9월 15일 리먼 브러더스가 파산했어요. 서울 시장은 16일 하루에 **50.9원** 올랐고, BIS는 한국 은행들이 국제 달러 차입 시장에서 완전히 막혔다고 적어요. 9월 말 단기 외채는 보유액의 ==78.4%==였어요.", "guess": {"ask": "10월에 금리 인하와 달러 공급 대책이 이어지면?", "choices": ["환율이 내려요", "계속 올라요"], "answer": ["계속 올라요"]}}, {"title": "10월 대책", "remove": ["sh", "sv"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "10월: 대책이 이어져도 오름", "tone": "red", "size": 20}, {"id": "d1", "type": "text", "x": 24, "y": 106, "label": "09-12", "size": 18}, {"id": "b1", "type": "box", "x": 150, "y": 96, "w": 211.9, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 369.9, "y": 106, "label": "1,109.1원", "tone": "blue", "size": 18}, {"id": "d2", "type": "text", "x": 24, "y": 136, "label": "09-16", "size": 18}, {"id": "b2", "type": "box", "x": 150, "y": 126, "w": 221.6, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 379.6, "y": 136, "label": "1,160.0원", "tone": "blue", "size": 18}, {"id": "d3", "type": "text", "x": 24, "y": 166, "label": "09-30", "size": 18}, {"id": "b3", "type": "box", "x": 150, "y": 156, "w": 230.6, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 388.6, "y": 166, "label": "1,207.0원", "tone": "blue", "size": 18}, {"id": "d4", "type": "text", "x": 24, "y": 196, "label": "10-08", "tone": "red", "size": 18}, {"id": "b4", "type": "box", "x": 150, "y": 186, "w": 266.5, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 424.5, "y": 196, "label": "1,395.0원", "tone": "red", "size": 18}, {"id": "d5", "type": "text", "x": 24, "y": 226, "label": "10-28", "tone": "red", "size": 18}, {"id": "b5", "type": "box", "x": 150, "y": 216, "w": 280.4, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 438.4, "y": 226, "label": "1,467.8원", "tone": "red", "size": 18}, {"id": "rb", "type": "box", "x": 562, "y": 100, "w": 120.5, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rv", "type": "text", "x": 562, "y": 146, "label": "2,122.5억 달러", "tone": "red", "size": 19}, {"id": "rd", "type": "text", "x": 562, "y": 174, "label": "10월 말", "size": 18}, {"id": "rd2", "type": "text", "x": 562, "y": 200, "label": "한 달 −274.2억", "tone": "red", "size": 18}, {"id": "qv", "type": "text", "x": 562, "y": 268, "label": "4.25% / 1.50%", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 454, "label": "17일 보유액 100억 달러 스와프 입찰, 19일 200억 추가 공급 발표", "tone": "red", "size": 18}], "note": "10월엔 두 나라가 금리를 내리고, 한국은행은 보유액 100억 달러를 경쟁입찰 스와프로, 정부는 은행 외화 빚 지급보증과 200억 달러 추가 공급을 발표했어요. 그래도 종가는 **1,467.8원**까지 올랐고 보유액은 한 달에 ==274.2억 달러== 줄었어요.", "guess": {"ask": "30일 새벽 300억 달러 통화스와프 발표, 그날 종가는?", "choices": ["1,467.8원 위", "1,250.0원", "1,427.0원 그대로"], "answer": ["1,250.0원"]}}, {"title": "스와프 발표", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "10-30 한미 통화스와프 발표", "tone": "red", "size": 20}, {"id": "d4", "type": "text", "x": 24, "y": 196, "label": "10-08", "size": 18}, {"id": "b4", "type": "box", "x": 150, "y": 186, "w": 266.5, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 424.5, "y": 196, "label": "1,395.0원", "tone": "blue", "size": 18}, {"id": "d5", "type": "text", "x": 24, "y": 226, "label": "10-28", "size": 18}, {"id": "b5", "type": "box", "x": 150, "y": 216, "w": 280.4, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 438.4, "y": 226, "label": "1,467.8원", "tone": "blue", "size": 18}, {"id": "d6", "type": "text", "x": 24, "y": 256, "label": "10-29", "tone": "red", "size": 18}, {"id": "b6", "type": "box", "x": 150, "y": 246, "w": 272.6, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 430.6, "y": 256, "label": "1,427.0원", "tone": "red", "size": 18}, {"id": "d7", "type": "text", "x": 24, "y": 286, "label": "10-30", "tone": "red", "size": 18}, {"id": "b7", "type": "box", "x": 150, "y": 276, "w": 238.8, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 396.8, "y": 286, "label": "1,250.0원", "tone": "red", "size": 18}, {"id": "rb", "type": "box", "x": 562, "y": 100, "w": 120.5, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rv", "type": "text", "x": 562, "y": 146, "label": "2,122.5억 달러", "tone": "blue", "size": 19}, {"id": "rd2", "type": "text", "x": 562, "y": 200, "label": "한 달 −274.2억", "tone": "blue", "size": 18}, {"id": "qv", "type": "text", "x": 562, "y": 268, "label": "4.25% / 1.00%", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 454, "label": "10-29 1,427.0원 → 10-30 1,250.0원: −177.0원, −12.4%", "tone": "red", "size": 18}], "note": "미국 시각 10월 29일 오후, 한국 시각 30일 새벽 4시 30분에 연준이 한국은행과 **300억 달러** 통화스와프를 발표했어요. 30일 종가는 ==1,250.0원==, 하루에 177.0원 내렸어요. 같은 날 연준은 금리를 1.00%로 내렸어요.", "guess": {"ask": "발표만 있고 달러는 아직이에요. 11월엔?", "choices": ["더 내려요", "다시 올라요"], "answer": ["다시 올라요"]}}, {"title": "최고 종가", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "11-24 2008년 최고 종가", "tone": "red", "size": 20}, {"id": "d6", "type": "text", "x": 24, "y": 256, "label": "10-29", "size": 18}, {"id": "b6", "type": "box", "x": 150, "y": 246, "w": 272.6, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v6", "type": "text", "x": 430.6, "y": 256, "label": "1,427.0원", "tone": "blue", "size": 18}, {"id": "d7", "type": "text", "x": 24, "y": 286, "label": "10-30", "size": 18}, {"id": "b7", "type": "box", "x": 150, "y": 276, "w": 238.8, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v7", "type": "text", "x": 396.8, "y": 286, "label": "1,250.0원", "tone": "blue", "size": 18}, {"id": "d8", "type": "text", "x": 24, "y": 316, "label": "11-24", "tone": "red", "size": 18}, {"id": "b8", "type": "box", "x": 150, "y": 306, "w": 289.1, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v8", "type": "text", "x": 447.1, "y": 316, "label": "1,513.0원", "tone": "red", "size": 18}, {"id": "rb", "type": "box", "x": 562, "y": 100, "w": 113.8, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rv", "type": "text", "x": 562, "y": 146, "label": "2,005.1억 달러", "tone": "red", "size": 19}, {"id": "rd", "type": "text", "x": 562, "y": 174, "label": "11월 말", "size": 18}, {"id": "rd2", "type": "text", "x": 562, "y": 200, "label": "3월 말보다 −637.4억", "tone": "red", "size": 18}, {"id": "qv", "type": "text", "x": 562, "y": 268, "label": "4.00% / 1.00%", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 454, "label": "936.9 → 1,513.0원: 달러 +61.5%, 원화 −38.1%", "tone": "red", "size": 18}], "note": "발표만으로 달러가 은행에 들어간 건 아니었어요. 11월 24일 종가는 **1,513.0원**으로 2008년 최고였고, 보유액은 3월 말보다 ==637.4억 달러== 줄었어요. 27일 한국은행이 스와프 달러를 은행에 빌려주는 경매 계획을 발표했어요."}, {"title": "실제 공급", "remove": ["rd2"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "12월 실제 달러 공급 → 연말", "tone": "red", "size": 20}, {"id": "d8", "type": "text", "x": 24, "y": 316, "label": "11-24", "size": 18}, {"id": "b8", "type": "box", "x": 150, "y": 306, "w": 289.1, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v8", "type": "text", "x": 447.1, "y": 316, "label": "1,513.0원", "tone": "blue", "size": 18}, {"id": "d9", "type": "text", "x": 24, "y": 346, "label": "12-30", "tone": "red", "size": 18}, {"id": "b9", "type": "box", "x": 150, "y": 336, "w": 240.6, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v9", "type": "text", "x": 398.6, "y": 346, "label": "1,259.5원", "tone": "red", "size": 18}, {"id": "rb", "type": "box", "x": 562, "y": 100, "w": 114.2, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rv", "type": "text", "x": 562, "y": 146, "label": "2,012.2억 달러", "tone": "red", "size": 19}, {"id": "rd", "type": "text", "x": 562, "y": 174, "label": "12월 말", "size": 18}, {"id": "qv", "type": "text", "x": 562, "y": 268, "label": "3.00% / 0~0.25%", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 454, "label": "연준 스와프 달러 첫 경매 12월 초, 1년간 최대 163.5억 달러", "tone": "red", "size": 18}], "note": "12월 초 연준 스와프 달러의 첫 경매가 열렸어요. BIS에 따르면 1년 동안 최대 **163.5억 달러**를 공급했어요. 연말 종가는 ==1,259.5원==이었고, 두 나라 금리는 3.00%와 0~0.25%까지 내려왔어요.", "guess": {"ask": "2009년 3월 2일 종가는 2008년 최고 1,513.0원보다?", "choices": ["낮아요", "높아요"], "answer": ["높아요"]}}, {"title": "2009년", "remove": ["qh", "qv"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "2009년: 한 번 더 오르고 스와프 종료", "tone": "red", "size": 20}, {"id": "d9", "type": "text", "x": 24, "y": 346, "label": "12-30", "size": 18}, {"id": "b9", "type": "box", "x": 150, "y": 336, "w": 240.6, "h": 20, "tone": "blue", "fill": "hachure"}, {"id": "v9", "type": "text", "x": 398.6, "y": 346, "label": "1,259.5원", "tone": "blue", "size": 18}, {"id": "d10", "type": "text", "x": 24, "y": 376, "label": "2009-03-02", "tone": "red", "size": 18}, {"id": "b10", "type": "box", "x": 150, "y": 366, "w": 300, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v10", "type": "text", "x": 458, "y": 376, "label": "1,570.3원", "tone": "red", "size": 18}, {"id": "d11", "type": "text", "x": 24, "y": 406, "label": "2009-12-30", "tone": "red", "size": 18}, {"id": "b11", "type": "box", "x": 150, "y": 396, "w": 222.5, "h": 20, "tone": "red", "fill": "hachure"}, {"id": "v11", "type": "text", "x": 380.5, "y": 406, "label": "1,164.5원", "tone": "red", "size": 18}, {"id": "rb", "type": "box", "x": 562, "y": 100, "w": 114.2, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rv", "type": "text", "x": 562, "y": 146, "label": "2,012.2억 달러", "tone": "blue", "size": 19}, {"id": "wh", "type": "text", "x": 562, "y": 240, "label": "연준–한국은행 스와프", "size": 18}, {"id": "w0", "type": "text", "x": 562, "y": 268, "label": "만기 2009-04-30", "size": 18}, {"id": "w1", "type": "text", "x": 562, "y": 296, "label": "→ 2009-10-30", "size": 18}, {"id": "w2", "type": "text", "x": 562, "y": 324, "label": "→ 2010-02-01 종료", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 454, "label": "2009-03-02 1,570.3원 → 2009-12-30 1,164.5원", "tone": "red", "size": 18}], "note": "2009년 3월 2일 종가는 **1,570.3원**으로 2008년 정점보다 높았어요. 스와프는 2009-10-30, 다시 2010-02-01까지 연장된 뒤 끝났고, 2009년 12월 30일 종가는 ==1,164.5원==이었어요."}]}
```
:::

막대 길이는 종가에 비례하고(0원부터), 세로 회색 선은 1월 2일 936.9원 자리예요. 오른쪽은 그 무렵의 월말 보유액과 두 나라 금리예요. 빨간색이 이번 단계에서 바뀐 곳이에요.

| 때 | 종가 | 일어난 일 |
|---|---|---|
| 1~8월 | 936.9원(1-02) | 보유액 3월 말 2,642.5억 달러(이해 최대). 금리 5.00% / 연준이 1~4월 네 번 내려 2.00%. 단기 외채 2007년 말 1,631.9억 → 2008년 9월 말 1,878.5억 달러 |
| 9월 | 1,109.1원(9-12) → 1,160.0원(9-16) → 1,207.0원(9-30) | 15일 리먼 파산, 서울은 15일 종가 없음. 9월 말 보유액 2,396.7억, 단기 외채는 그 78.4%. 금리 5.25% / 2.00% |
| 10월 | 1,395.0원(10-08) → 1,467.8원(10-28) | 8일 연준 인하, 9일·27일 한국은행 인하(27일 0.75%p). 17일 보유액 100억 달러 경쟁입찰 스와프, 19일 은행 외화 빚 지급보증과 200억 달러 추가 공급 발표(BIS 표 1). 10월 말 보유액 2,122.5억(한 달 −274.2억). 금리 4.25% / 1.50% |
| 10-30 | 1,427.0원(10-29) → **1,250.0원** | 연준–한국은행 300억 달러 스와프(2009-04-30까지) 발표. 미국 동부 29일 15시 30분, 한국 30일 새벽 4시 30분. 같은 날 연준 1.00%로 인하 |
| 11월 | 1,262.0원(11-03) → **1,513.0원(11-24)** | 2008년 최고 종가. 11월 말 보유액 2,005.1억(3월 말보다 −637.4억). 27일 스와프 달러 경쟁입찰 계획 발표. 금리 4.00% / 1.00% |
| 12월 | 1,259.5원(12-30) | 첫 경매 12월 초, 1년 동안 최대 163.5억 달러 공급(BIS). 11일 한국은행 인하, 12일 중국과 스와프·일본과 확대 발표, 16일 연준 인하. 금리 3.00% / 0~0.25%. 보유액 2,012.2억 |
| 2009년 | 1,570.3원(3-02) → 1,164.5원(12-30) | 스와프를 2009-10-30, 다시 2010-02-01까지 연장한 뒤 그날 끝남 |

## 왜 이렇게 돼요?

1. 2006~07년 수출 기업과 해외 주식 투자자가 은행에 달러 선물환을 대거 팔았고, 은행은 그 위험을 덮으려고 외국은행 국내 지점에서 짧은 만기로 달러를 빌렸어요(BIS). 이 빚은 계속 연장해야 유지돼요.
2. 세계 은행들이 디레버리징하자 연장이 막혔고, 만기 빚을 갚을 달러를 현물·스와프 시장에서 구해야 했어요. 그래서 환율과 이자율 평가 괴리가 함께 뛰었어요. BIS는 그 괴리가 신흥국 중 한국에서 가장 컸다고 적어요.
3. 보유액으로 빌려주면 보유액이 줄어 "단기 외채를 덮을 수 있나"라는 의심이 남아요. BIS는 경매 당시 보유액이 단기 외채를 겨우 덮는 수준이었다고 적어요.
4. 연준 스와프 달러는 보유액을 줄이지 않고 더해 줘요. BIS 회귀에서 연준 자금 경매는 괴리를 유의하게 줄였고(첫 경매부터 마지막 경매까지 줄어든 9.32%p 중 2.83%p, 30%), 보유액 경매는 유의하지 않았어요.

## 이 설명이 깔고 있는 가정

::: assume
"급락의 주된 원인은 은행의 달러 조달"이라는 모델이에요. 같은 날 겹친 사건들의 효과를 완전히 떼어 내지는 못해요.
:::

- **경상수지 설명과 견주면**: 1~8월 경상수지 합계는 −133.3억 달러였어요(ECOS, 유가 상승기). 그런데 9월 +14.7억, 10월 +39.0억으로 흑자가 된 뒤에도 환율은 11월까지 올랐어요. 적자만으로는 시점이 맞지 않아요.
- **달러 전체 강세 설명과 견주면**: 연준 H.10 기준 1월 2일 109.70엔에서 12월 31일 90.79엔으로, 달러는 엔에 17.2% 약해졌어요. 원화에는(12월 30일 종가) 34.4% 강해졌어요. "달러가 다 강했다"보다 "달러를 빌린 쪽이 약했다"에 가까워요.
- **스와프의 한계**: 11월 24일과 2009년 3월 2일의 고점은 발표 뒤였어요. 실제 공급과 세계 시장 회복이 함께 필요했다고 보는 게 데이터와 맞아요. BIS도 보유액이 더 많았다면 추정 결과가 달랐을지는 모른다고 밝혀요.

## 이럴 땐 조심해요

- **하루를 한 원인에 돌리지 마요.** 10월 30일 하락에는 연준의 금리 인하(1.00%)도 섞여 있어요.
- **금액보다 믿음이에요.** 한도 300억 달러는 11월 말 보유액(2,005.1억)의 약 15%였어요. 효과는 "보유액을 줄이지 않는 달러 공급원"이 생긴 데서 왔다는 해석이 BIS와 맞아요.
- **숫자를 조심해요.** ECOS 외채·경상수지는 나중에 개정된 값이라 당시 발표와 다를 수 있어요. 환율은 종가라 장중 고가와 달라요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**1997**

단기 외채 583.7억, 보유액 204.1억 달러(12월 말, 286%). 정점 1,962원(12-23). IMF 지원과 채권 은행의 만기 연장으로 되돌림(1997 외환위기 페이지).
:::
::: col
**2008**

단기 외채 1,878.5억, 보유액 2,396.7억 달러(9월 말, 78.4%). 정점 1,513.0원(11-24). 연준 통화스와프와 보유액 공급으로 되돌림.
:::
::::

## 스스로 확인해 봐요

::: check
스와프 발표 다음 날 환율이 177원 내린 이유를 "단기 외채"와 "보유액"이라는 말로 설명해 보세요.

단기 외채가 보유액의 78.4%까지 와 있어서 "만기 빚을 갚을 달러가 바닥날 수 있다"는 공포가 컸어요. 연준 스와프는 보유액을 줄이지 않고 달러를 더해 주는 공급원이라 그 공포를 줄였어요.
:::

::: check
보유액으로 한 경매는 효과가 작고 연준 자금 경매는 컸던 이유를 BIS의 해석으로 말해 보세요.

보유액으로 빌려주면 보유액이 줄어 단기 외채를 덮을 수 있냐는 의심이 남아요. 연준 자금은 보유액을 줄이지 않고 더해 줘서 시장의 믿음을 높였어요.
:::

::: check
1월 2일 936.9원에서 11월 24일 1,513.0원이 됐을 때 달러 값과 원화 값은 각각 몇 % 변했을까요?

달러 값은 1,513.0 ÷ 936.9 − 1 ≈ +61.5%, 원화 값은 936.9 ÷ 1,513.0 − 1 ≈ −38.1%예요.
:::
