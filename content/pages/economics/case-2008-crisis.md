---
{
  "title": "2008 금융위기",
  "titleEn": "2008 Global Financial Crisis",
  "summary": "미국 주택 대출 손실이 단기 자금 시장의 뱅크런으로 번져 세계 침체와 제로 금리·양적 완화를 부른 위기예요",
  "kind": "case",
  "difficulty": 2,
  "tags": ["financial-crisis","case","central-bank"],
  "links": [
    {"to":"economics/money-creation","kind":"builds_on","reason":"은행과 비은행 금융회사가 단기로 빌린 돈으로 장기 대출을 들고 있어서, 빌려준 쪽이 연장을 거부하자 예금 인출과 같은 뱅크런이 일어났어요. 돈이 만들어지고 사라지는 장부 규칙을 알면 2008년의 마비가 왜 그렇게 빨랐는지 보여요."},
    {"to":"economics/qe-qt","kind":"then","reason":"기준금리를 0~0.25%까지 내린 뒤에도 부족하자 연준은 2008년 11월 주택저당증권 매입을 발표했어요. 2008년 금융위기는 양적 완화가 본격적으로 등장한 계기예요."},
    {"to":"fx/case-2008-krw","kind":"related","reason":"세계 금융회사가 달러를 급히 거둬들이면서 한국은 국내 은행 부실이 아니라 달러 부족으로 충격을 받았어요. 2008년 원화 사례에서 한미 통화스와프가 그 대응이었던 과정을 볼 수 있어요."},
    {"to":"economics/case-2020-pandemic","kind":"contrasts","reason":"2008년은 금융 안에서 시작된 손실이 실물로 번졌고, 2020년 팬데믹은 감염병이 실물을 먼저 멈춘 뒤 금융시장이 흔들렸어요. 원인이 달라서 정책의 순서와 속도도 달랐어요."}
  ],
  "sources": [
    {"title":"The Financial Crisis: A Timeline of Events and Policy Actions","url":"https://fraser.stlouisfed.org/timeline/financial-crisis","publisher":"Federal Reserve Bank of St. Louis (FRASER)","kind":"official","accessed":"2026-12-21"},
    {"title":"Federal Reserve press releases (2008-03-16, 2008-09-16, 2008-10-08, 2008-10-29, 2008-11-25, 2008-12-16)","url":"https://www.federalreserve.gov/newsevents/pressreleases.htm","publisher":"Board of Governors of the Federal Reserve System","kind":"official","accessed":"2026-12-21"},
    {"title":"Federal funds target rate (DFEDTAR), daily, 2007–2008 — used for the rate shown in each step of the picture","url":"https://fred.stlouisfed.org/series/DFEDTAR","publisher":"Federal Reserve Bank of St. Louis (FRED), from the Board of Governors","kind":"data","accessed":"2026-12-22"},
    {"title":"Emergency Economic Stabilization Act of 2008, Public Law 110-343","url":"https://www.govinfo.gov/content/pkg/PLAW-110publ343/html/PLAW-110publ343.htm","publisher":"U.S. Government Publishing Office","kind":"official","accessed":"2026-12-21"},
    {"title":"한국은행 기준금리 추이","url":"https://www.bok.or.kr/portal/singl/baseRate/list.do?dataSeCd=01&menuNo=200643","publisher":"한국은행","kind":"data","accessed":"2026-12-22"},
    {"title":"US Business Cycle Expansions and Contractions","url":"https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions","publisher":"National Bureau of Economic Research","kind":"data","accessed":"2026-12-21"},
    {"title":"The Financial Crisis Inquiry Report (January 2011)","publisher":"Financial Crisis Inquiry Commission","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

오늘의 제로 금리, 양적 완화, 은행 자본 규제, 통화스와프는 왜 지금 모양일까요? 모두 2008년 위기 때 본격적으로 등장하거나 커졌어요.

이 사례는 "미국 집값 하락"이라는 한 나라 한 시장의 손실이 어떻게 세계 침체로 번지는지를 날짜 단위로 보여 줘요. 사건의 순서를 알아야 원인을 두고 갈리는 설명들도 견줘 볼 수 있어요.

## 이름부터 알고 가요

- **서브프라임 모기지(Subprime Mortgage)**: 신용도가 낮은 사람에게 내준 주택담보대출이에요.
- **유동화(Securitization)**: 많은 대출을 묶어 증권으로 만들어 투자자에게 파는 거예요. 주택담보대출을 묶은 게 주택저당증권(Mortgage-Backed Securities, MBS)이에요.
- **단기 자금 시장(Short-term Funding Market)**: 금융회사가 하루~몇 달짜리로 돈을 빌리는 시장이에요. 환매조건부채권(레포, Repo)과 기업어음(Commercial Paper, CP)이 대표적이에요.
- **머니마켓펀드(Money Market Fund, MMF)**: 단기 증권에 투자하며 1좌당 1달러를 지키는 펀드예요. 1달러 아래로 떨어지는 걸 "원금 손실(Breaking the Buck)"이라고 불러요.
- **정부후원기업(Government-Sponsored Enterprise, GSE)**: 패니메이·프레디맥처럼 미국 주택 금융을 떠받치는 회사예요. **보수적 관리(Conservatorship)**는 정부 기관이 이런 회사를 넘겨받아 운영하는 거예요.
- **TARP(Troubled Asset Relief Program)**: 2008년 긴급경제안정법으로 만든 부실자산 구제 프로그램이에요.
- **통화스와프(Currency Swap Line)**: 두 중앙은행이 자기 나라 돈을 맡기고 상대 나라 돈을 빌리는 약정이에요. 한국은행은 이걸로 달러를 받았어요.
- **NBER**: 미국 전미경제연구소(National Bureau of Economic Research)예요. 미국 경기의 정점과 저점을 정해요.

뱅크런(Bank Run)은 예금자들이 한꺼번에 은행으로 달려가 돈을 찾는 일이에요. 2008년에는 같은 일이 은행 창구가 아니라 단기 자금 시장에서 벌어졌어요.

## 한 칸씩 따라가 봐요

**처음 상태(2007년 초)**: 집값이 오르는 동안 대출이 유동화돼서 전 세계 금융회사가 MBS를 들고 있었어요. 많은 회사가 그걸 단기로 빌린 돈으로 샀어요. 날짜는 미국 현지 기준이에요.

::: sketch
```json
{"caption": "2008 금융위기를 날짜순으로: 방아쇠 → 뱅크런 → 전염 → 대응 → 회복", "kind": "frames", "width": 640, "height": 650, "frames": [{"title": "2007년 8월: 방아쇠", "add": [{"id": "spine", "type": "line", "x": 156, "y": 134, "x2": 156, "y2": 614, "tone": "gray"}, {"id": "sg0", "type": "box", "x": 24, "y": 18, "w": 110, "h": 40, "label": "방아쇠", "tone": "red", "fill": "hachure", "size": 18}, {"id": "sg1", "type": "box", "x": 144, "y": 18, "w": 110, "h": 40, "label": "뱅크런", "size": 18}, {"id": "sg2", "type": "box", "x": 264, "y": 18, "w": 110, "h": 40, "label": "전염", "size": 18}, {"id": "sg3", "type": "box", "x": 384, "y": 18, "w": 110, "h": 40, "label": "대응", "size": 18}, {"id": "sg4", "type": "box", "x": 504, "y": 18, "w": 110, "h": 40, "label": "회복", "size": 18}, {"id": "r0", "type": "text", "x": 24, "y": 92, "label": "연준 목표 금리 5.25%", "size": 20}, {"id": "r1", "type": "text", "x": 300, "y": 92, "label": "한국은행 기준금리 5.00%", "size": 20}, {"id": "d0", "type": "circle", "x": 156, "y": 150, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t0", "type": "text", "x": 24, "y": 150, "label": "2007-08-09", "tone": "red", "size": 18}, {"id": "e0", "type": "text", "x": 172, "y": 150, "label": "BNP파리바 펀드 환매 중단", "tone": "red", "size": 18}], "note": "BNP파리바가 펀드 3개의 환매를 멈췄어요. 주택 대출 증권의 값을 아무도 매길 수 없다는 공포가 ==단기 자금 시장==으로 번지기 시작해요. 한국은행은 같은 날 금리를 **5.00%**로 올렸어요.", "guess": {"ask": "단기로 돈을 빌려주던 쪽은 어떻게 할까요?", "choices": ["더 빌려줘요", "연장을 거부해요"], "answer": ["연장을 거부해요"]}}, {"title": "~2008년 3월: 뱅크런 시작", "add": [{"id": "sg0", "type": "box", "x": 24, "y": 18, "w": 110, "h": 40, "label": "방아쇠", "tone": "gray", "size": 18}, {"id": "sg1", "type": "box", "x": 144, "y": 18, "w": 110, "h": 40, "label": "뱅크런", "tone": "red", "fill": "hachure", "size": 18}, {"id": "r0", "type": "text", "x": 24, "y": 92, "label": "연준 목표 금리 3.00%", "tone": "red", "size": 20}, {"id": "d0", "type": "circle", "x": 156, "y": 150, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t0", "type": "text", "x": 24, "y": 150, "label": "2007-08-09", "tone": "gray", "size": 18}, {"id": "e0", "type": "text", "x": 172, "y": 150, "label": "BNP파리바 펀드 환매 중단", "size": 18}, {"id": "d1", "type": "circle", "x": 156, "y": 180, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t1", "type": "text", "x": 24, "y": 180, "label": "2007-12", "tone": "red", "size": 18}, {"id": "e1", "type": "text", "x": 172, "y": 180, "label": "미국 경기 정점(NBER)", "tone": "red", "size": 18}, {"id": "d2", "type": "circle", "x": 156, "y": 210, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t2", "type": "text", "x": 24, "y": 210, "label": "2008-03-16", "tone": "red", "size": 18}, {"id": "e2", "type": "text", "x": 172, "y": 210, "label": "베어스턴스 인수, 증권사 대출 창구", "tone": "red", "size": 18}], "note": "미국 경기는 2007년 12월에 이미 정점을 지났어요(나중에 판정). 2008년 3월 단기 자금이 끊긴 ==베어스턴스==가 JP모건에 팔리고, 증권사도 중앙은행 대출을 받게 됐어요. 연준은 금리를 **3.00%**까지 내린 상태예요."}, {"title": "2008년 8월: 한국은 물가 걱정", "add": [{"id": "r0", "type": "text", "x": 24, "y": 92, "label": "연준 목표 금리 2.00%", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 300, "y": 92, "label": "한국은행 기준금리 5.25%", "tone": "red", "size": 20}, {"id": "d1", "type": "circle", "x": 156, "y": 180, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t1", "type": "text", "x": 24, "y": 180, "label": "2007-12", "tone": "gray", "size": 18}, {"id": "e1", "type": "text", "x": 172, "y": 180, "label": "미국 경기 정점(NBER)", "size": 18}, {"id": "d2", "type": "circle", "x": 156, "y": 210, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t2", "type": "text", "x": 24, "y": 210, "label": "2008-03-16", "tone": "gray", "size": 18}, {"id": "e2", "type": "text", "x": 172, "y": 210, "label": "베어스턴스 인수, 증권사 대출 창구", "size": 18}, {"id": "d3", "type": "circle", "x": 156, "y": 240, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t3", "type": "text", "x": 24, "y": 240, "label": "2008-08-07", "tone": "red", "size": 18}, {"id": "e3", "type": "text", "x": 172, "y": 240, "label": "한국은행 5.25%로 인상", "tone": "red", "size": 18}], "note": "한국은행은 아직 물가를 걱정해서 금리를 ==5.25%로 올려요==. 연준 2.00%와 방향이 반대예요. 지나고 보면 이상하지만, 그때는 합리적으로 보였어요.", "guess": {"ask": "9월 15일 리먼브러더스는?", "choices": ["구제돼요", "파산해요"], "answer": ["파산해요"]}}, {"title": "2008년 9월 초: 리먼", "add": [{"id": "r0", "type": "text", "x": 24, "y": 92, "label": "연준 목표 금리 2.00%", "size": 20}, {"id": "r1", "type": "text", "x": 300, "y": 92, "label": "한국은행 기준금리 5.25%", "size": 20}, {"id": "d3", "type": "circle", "x": 156, "y": 240, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t3", "type": "text", "x": 24, "y": 240, "label": "2008-08-07", "tone": "gray", "size": 18}, {"id": "e3", "type": "text", "x": 172, "y": 240, "label": "한국은행 5.25%로 인상", "size": 18}, {"id": "d4", "type": "circle", "x": 156, "y": 270, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t4", "type": "text", "x": 24, "y": 270, "label": "2008-09-07", "tone": "red", "size": 18}, {"id": "e4", "type": "text", "x": 172, "y": 270, "label": "패니메이·프레디맥 정부 관리", "tone": "red", "size": 18}, {"id": "d5", "type": "circle", "x": 156, "y": 300, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t5", "type": "text", "x": 24, "y": 300, "label": "2008-09-15", "tone": "red", "size": 18}, {"id": "e5", "type": "text", "x": 172, "y": 300, "label": "리먼브러더스 파산 신청", "tone": "red", "size": 18}], "note": "9월 7일 패니메이·프레디맥이 정부 관리로 들어가고, 15일 ==리먼브러더스==가 구제 없이 파산을 신청해요. 단기로 돈을 빌려주던 쪽이 일제히 연장을 거부해요.", "guess": {"ask": "리먼 다음 날, 현금처럼 안전하다던 MMF는?", "choices": ["1달러 그대로", "1달러 아래로"], "answer": ["1달러 아래로"]}}, {"title": "9월 16일: 전염", "add": [{"id": "sg1", "type": "box", "x": 144, "y": 18, "w": 110, "h": 40, "label": "뱅크런", "tone": "gray", "size": 18}, {"id": "sg2", "type": "box", "x": 264, "y": 18, "w": 110, "h": 40, "label": "전염", "tone": "red", "fill": "hachure", "size": 18}, {"id": "d4", "type": "circle", "x": 156, "y": 270, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t4", "type": "text", "x": 24, "y": 270, "label": "2008-09-07", "tone": "gray", "size": 18}, {"id": "e4", "type": "text", "x": 172, "y": 270, "label": "패니메이·프레디맥 정부 관리", "size": 18}, {"id": "d5", "type": "circle", "x": 156, "y": 300, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t5", "type": "text", "x": 24, "y": 300, "label": "2008-09-15", "tone": "gray", "size": 18}, {"id": "e5", "type": "text", "x": 172, "y": 300, "label": "리먼브러더스 파산 신청", "size": 18}, {"id": "d6", "type": "circle", "x": 156, "y": 330, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t6", "type": "text", "x": 24, "y": 330, "label": "2008-09-16", "tone": "red", "size": 18}, {"id": "e6", "type": "text", "x": 172, "y": 330, "label": "AIG 850억 달러, MMF 1달러 아래로", "tone": "red", "size": 18}], "note": "다음 날 연준이 AIG에 최대 850억 달러를 빌려주기로 했고, 안전하다던 MMF가 ==1달러 아래로== 떨어졌어요. 기업의 단기 자금 조달까지 막혀 위기가 **실물 경제로** 넘어가요."}, {"title": "10월: 대응 1", "add": [{"id": "sg2", "type": "box", "x": 264, "y": 18, "w": 110, "h": 40, "label": "전염", "tone": "gray", "size": 18}, {"id": "sg3", "type": "box", "x": 384, "y": 18, "w": 110, "h": 40, "label": "대응", "tone": "red", "fill": "hachure", "size": 18}, {"id": "r0", "type": "text", "x": 24, "y": 92, "label": "연준 목표 금리 1.00%", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 300, "y": 92, "label": "한국은행 기준금리 4.25%", "tone": "red", "size": 20}, {"id": "d6", "type": "circle", "x": 156, "y": 330, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t6", "type": "text", "x": 24, "y": 330, "label": "2008-09-16", "tone": "gray", "size": 18}, {"id": "e6", "type": "text", "x": 172, "y": 330, "label": "AIG 850억 달러, MMF 1달러 아래로", "size": 18}, {"id": "d7", "type": "circle", "x": 156, "y": 360, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t7", "type": "text", "x": 24, "y": 360, "label": "2008-10-03", "tone": "red", "size": 18}, {"id": "e7", "type": "text", "x": 172, "y": 360, "label": "TARP 최대 7,000억 달러", "tone": "red", "size": 18}, {"id": "d8", "type": "circle", "x": 156, "y": 390, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t8", "type": "text", "x": 24, "y": 390, "label": "2008-10-08", "tone": "red", "size": 18}, {"id": "e8", "type": "text", "x": 172, "y": 390, "label": "여러 중앙은행 동시 인하, 연준 1.50%", "tone": "red", "size": 18}, {"id": "d9", "type": "circle", "x": 156, "y": 420, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t9", "type": "text", "x": 24, "y": 420, "label": "2008-10-27", "tone": "red", "size": 18}, {"id": "e9", "type": "text", "x": 172, "y": 420, "label": "한국은행 4.25%로 인하(두 차례)", "tone": "red", "size": 18}, {"id": "d10", "type": "circle", "x": 156, "y": 450, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t10", "type": "text", "x": 24, "y": 450, "label": "2008-10-29", "tone": "red", "size": 18}, {"id": "e10", "type": "text", "x": 172, "y": 450, "label": "한미 통화스와프 300억 달러", "tone": "red", "size": 18}], "note": "TARP(최대 7,000억 달러), 여러 중앙은행의 동시 인하, 한국은행의 두 차례 인하(**4.25%**), 한미 통화스와프 300억 달러가 이어져요. 연준 금리는 10월 29일 ==1.00%==예요.", "guess": {"ask": "12월에 연준 금리는?", "choices": ["1.00% 그대로", "0~0.25%"], "answer": ["0~0.25%"]}}, {"title": "11월~2009년 2월: 대응 2", "add": [{"id": "r0", "type": "text", "x": 24, "y": 92, "label": "연준 목표 금리 0~0.25%", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 300, "y": 92, "label": "한국은행 기준금리 2.00%", "tone": "red", "size": 20}, {"id": "d7", "type": "circle", "x": 156, "y": 360, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t7", "type": "text", "x": 24, "y": 360, "label": "2008-10-03", "tone": "gray", "size": 18}, {"id": "e7", "type": "text", "x": 172, "y": 360, "label": "TARP 최대 7,000억 달러", "size": 18}, {"id": "d8", "type": "circle", "x": 156, "y": 390, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t8", "type": "text", "x": 24, "y": 390, "label": "2008-10-08", "tone": "gray", "size": 18}, {"id": "e8", "type": "text", "x": 172, "y": 390, "label": "여러 중앙은행 동시 인하, 연준 1.50%", "size": 18}, {"id": "d9", "type": "circle", "x": 156, "y": 420, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t9", "type": "text", "x": 24, "y": 420, "label": "2008-10-27", "tone": "gray", "size": 18}, {"id": "e9", "type": "text", "x": 172, "y": 420, "label": "한국은행 4.25%로 인하(두 차례)", "size": 18}, {"id": "d10", "type": "circle", "x": 156, "y": 450, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t10", "type": "text", "x": 24, "y": 450, "label": "2008-10-29", "tone": "gray", "size": 18}, {"id": "e10", "type": "text", "x": 172, "y": 450, "label": "한미 통화스와프 300억 달러", "size": 18}, {"id": "d11", "type": "circle", "x": 156, "y": 480, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t11", "type": "text", "x": 24, "y": 480, "label": "2008-11-25", "tone": "red", "size": 18}, {"id": "e11", "type": "text", "x": 172, "y": 480, "label": "MBS·GSE 채권 매입 발표(QE)", "tone": "red", "size": 18}, {"id": "d12", "type": "circle", "x": 156, "y": 510, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t12", "type": "text", "x": 24, "y": 510, "label": "2008-12-16", "tone": "red", "size": 18}, {"id": "e12", "type": "text", "x": 172, "y": 510, "label": "연준 0~0.25%(제로 금리)", "tone": "red", "size": 18}, {"id": "d13", "type": "circle", "x": 156, "y": 540, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t13", "type": "text", "x": 24, "y": 540, "label": "2009-02-12", "tone": "red", "size": 18}, {"id": "e13", "type": "text", "x": 172, "y": 540, "label": "한국은행 2.00%", "tone": "red", "size": 18}], "note": "연준이 MBS·GSE 채권 매입을 발표하고(양적 완화의 시작) 12월 16일 ==제로 금리==에 닿아요. 한국은행은 2009년 2월 **2.00%**까지, 넉 달 만에 3.25%포인트를 내렸어요."}, {"title": "2009년: 바닥과 늦은 고용", "add": [{"id": "sg3", "type": "box", "x": 384, "y": 18, "w": 110, "h": 40, "label": "대응", "tone": "gray", "size": 18}, {"id": "sg4", "type": "box", "x": 504, "y": 18, "w": 110, "h": 40, "label": "회복", "tone": "red", "fill": "hachure", "size": 18}, {"id": "r0", "type": "text", "x": 24, "y": 92, "label": "연준 목표 금리 0~0.25%", "size": 20}, {"id": "r1", "type": "text", "x": 300, "y": 92, "label": "한국은행 기준금리 2.00%", "size": 20}, {"id": "d11", "type": "circle", "x": 156, "y": 480, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t11", "type": "text", "x": 24, "y": 480, "label": "2008-11-25", "tone": "gray", "size": 18}, {"id": "e11", "type": "text", "x": 172, "y": 480, "label": "MBS·GSE 채권 매입 발표(QE)", "size": 18}, {"id": "d12", "type": "circle", "x": 156, "y": 510, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t12", "type": "text", "x": 24, "y": 510, "label": "2008-12-16", "tone": "gray", "size": 18}, {"id": "e12", "type": "text", "x": 172, "y": 510, "label": "연준 0~0.25%(제로 금리)", "size": 18}, {"id": "d13", "type": "circle", "x": 156, "y": 540, "r": 5, "tone": "gray", "fill": "solid"}, {"id": "t13", "type": "text", "x": 24, "y": 540, "label": "2009-02-12", "tone": "gray", "size": 18}, {"id": "e13", "type": "text", "x": 172, "y": 540, "label": "한국은행 2.00%", "size": 18}, {"id": "d14", "type": "circle", "x": 156, "y": 570, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t14", "type": "text", "x": 24, "y": 570, "label": "2009-06", "tone": "red", "size": 18}, {"id": "e14", "type": "text", "x": 172, "y": 570, "label": "미국 경기 저점(NBER)", "tone": "red", "size": 18}, {"id": "d15", "type": "circle", "x": 156, "y": 600, "r": 5, "tone": "red", "fill": "solid"}, {"id": "t15", "type": "text", "x": 24, "y": 600, "label": "2009-10", "tone": "red", "size": 18}, {"id": "e15", "type": "text", "x": 172, "y": 600, "label": "미국 실업률 10.0%", "tone": "red", "size": 18}], "note": "NBER 기준 침체는 2009년 6월에 끝났어요(18개월). 그런데 실업률은 그 뒤에도 올라 10월 **10.0%**였어요. 고용은 ==경기보다 늦게== 돌아와요."}]}
```
:::

위쪽 칸이 위기의 단계이고, 그 아래 숫자가 그때의 연준 목표 금리(FRED)와 한국은행 기준금리예요. 빨간 줄이 이번 칸에 일어난 일, 검은 줄은 이미 지난 일이에요.

| 날짜 | 사건 | 무엇이 바뀌었나 |
|---|---|---|
| 2007-08-09 | 프랑스 BNP파리바, 펀드 3개의 환매 중단 | 주택 대출 증권의 값을 아무도 매길 수 없다는 공포가 단기 자금 시장으로 번짐 |
| 2007-12 | 미국 경기 정점(NBER) | 침체 시작(나중에 판정) |
| 2008-03-14~16 | 연준이 JP모건을 통해 베어스턴스에 긴급 자금, 16일 JP모건 인수 발표와 연준 금융 지원 승인, 증권사용 대출 창구(Primary Dealer Credit Facility, PDCF) 신설 | 은행이 아닌 증권사도 중앙은행 대출 대상이 됨 |
| 2008-08-07 | 한국은행 기준금리 5.25%로 인상 | 이때까지 한국은 물가를 걱정하고 있었음 |
| 2008-09-07 | 패니메이·프레디맥을 연방주택금융청(FHFA)이 보수적 관리 | 미국 주택 금융의 중심 기관이 정부 관리로 |
| 2008-09-15 | 리먼브러더스 파산보호 신청 | 대형 증권사가 구제 없이 무너짐 |
| 2008-09-16 | 연준, AIG에 최대 850억 달러 대출 승인. 같은 날 리저브 프라이머리 펀드(MMF) 순자산가치 1달러 아래로 | 안전하다던 MMF까지 손실, 단기 자금 시장 마비 |
| 2008-10-03 | 긴급경제안정법 서명, TARP 최대 7,000억 달러(단계적 집행) | 정부 재정으로 금융회사를 떠받치기 시작 |
| 2008-10-08 | 연준 등 여러 중앙은행 동시 금리 인하, 연준 정책금리 1.50% | 국제 공조 |
| 2008-10-09, 10-27 | 한국은행 5.00% → 4.25%(한 번에 0.75%포인트) | 한국도 방향을 바꿔 급격히 인하 |
| 2008-10-29 | 연준, 한국은행 등과 각 300억 달러 통화스와프(한국 시각 10월 30일) | 달러 부족에 시달리던 한국에 달러 공급 통로 |
| 2008-11-25 | 연준, GSE 채권 최대 1,000억·MBS 최대 5,000억 달러 매입 발표 | 양적 완화의 시작 |
| 2008-12-16 | 연준 정책금리 목표 범위 0~0.25% | 제로 금리 |
| 2009-02-12 | 한국은행 2.00%까지 인하 | 첫 인하(2008-10-09) 뒤 약 4개월 만에 5.25%에서 3.25%포인트 낮아짐 |
| 2009-06 | 미국 경기 저점(NBER) | 18개월 침체 끝 |
| 2009-10 | 미국 실업률 10.0% | 고용은 저점 뒤에도 몇 달 더 나빠짐 |

1. **방아쇠**: 집값이 꺾이며 연체가 늘자, 누가 얼마나 손실을 볼지 모르는 상태가 됐어요(2007년 8월).
2. **뱅크런**: 단기로 돈을 빌려주던 쪽이 연장을 거부했어요. 예금자가 은행에서 돈을 빼는 것과 같은 일이 시장에서 일어났어요(2008년 3월 베어스턴스, 9월 리먼).
3. **전염**: 리먼 파산 다음 날 MMF가 원금 손실을 내자 기업들의 단기 자금 조달까지 막혀 실물 경제로 번졌어요.
4. **대응**: 중앙은행은 최종 대부자(Lender of Last Resort)로 돈을 풀고(대출 창구, 스와프), 금리를 0까지 내리고, 채권을 샀어요. 정부는 재정으로 금융회사 자본을 채웠어요.

## 이 설명이 깔고 있는 가정

::: assume
위 단계는 사건 순서와 기록에서 추론한 해석이에요. 같은 사실을 두고 어디에 무게를 두느냐가 갈려요. 미국 금융위기조사위원회(FCIC, 2011) 다수 의견은 위기를 피할 수 있었고, 금융 규제와 감독의 광범위한 실패, 금융회사 지배구조와 위험 관리의 실패, 과도한 차입과 불투명성이 핵심 원인이라고 결론지었어요. 같은 위원회 안에서도 일부 위원은 세계적인 신용·주택 거품이라는 더 넓은 요인을, 한 위원은 정부의 주택 정책(공적 주택금융기관의 역할)을 주된 원인으로 봤어요. 단기 자금 뱅크런 설명은 손실 크기보다 단기 자금에 기대던 구조가 공포를 순식간에 전염시켰다고 봐요. 손실이 드러난 때(2007년)와 무너진 때(2008년 9월) 사이의 간격, MMF 사건 뒤의 급격한 마비가 이 설명과 맞아요.
:::

## 이럴 땐 조심해요

- **한국의 경험은 달라요**: 한국 은행들은 미국 주택 대출 손실이 크지 않았지만, 세계 금융회사가 달러를 거둬들이면서 달러 조달이 막혔어요. 같은 위기도 나라마다 들어오는 길이 달라요.
- **지나고 나서 보는 함정**: 연표를 보면 위기가 필연처럼 보이지만, 당시에는 2008년 8월 한국은행처럼 물가를 더 걱정하는 판단도 합리적으로 보였어요.
- **구제의 대가**: 금융회사를 살린 결정은 위기를 막았지만 "크면 구해 준다"는 기대(도덕적 해이)를 남겼다는 비판이 있고, 그 뒤 자본·유동성 규제가 강화됐어요.

## 스스로 확인해 봐요

::: check
리먼 파산(9월 15일) 다음 날 MMF가 1달러 아래로 떨어진 일이 왜 결정적이었는지 내 말로 설명해 보세요.

MMF는 현금처럼 안전하다고 여겨져서 기업들이 단기 자금을 맡기고 빌리던 곳이었어요. 여기서 손실이 나자 돈을 빼려는 움직임이 번져 기업의 단기 자금 조달까지 막혔고, 금융 위기가 실물 경제로 넘어갔어요.
:::

::: check
한국은행이 2008년 8월 금리를 올렸다가 10월부터 약 4개월 만에 3.25%포인트를 내린 이유를 연표로 설명해 보세요.

8월에는 물가가 주된 걱정이었지만, 9월 리먼 파산 뒤 세계 금융시장이 마비되면서 경기 급락과 달러 부족이 더 큰 위험이 됐기 때문이에요.
:::

::: check
안 보고 순서대로 말해 보세요. 베어스턴스, 리먼, AIG, TARP, 제로 금리는 어떤 순서였나요?

베어스턴스 인수(3월) → 리먼 파산(9월 15일) → AIG 지원(9월 16일) → TARP 법 서명(10월 3일) → 제로 금리(12월 16일)예요.
:::
