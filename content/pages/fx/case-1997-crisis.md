---
{
  "title": "1997 외환위기",
  "titleEn": "1997 Asian Financial Crisis (Korea)",
  "summary": "짧은 달러 빚을 갚을 달러가 바닥나 원/달러가 두 배로 뛴 1997년 말을 따라가요",
  "kind": "case",
  "difficulty": 2,
  "tags": ["fx","crisis","imf","reserves"],
  "links": [
    {"to":"fx/current-account-fx","kind":"builds_on","reason":"1997 외환위기의 바탕은 1996년 큰 경상수지 적자를 짧은 만기의 외화 빚으로 메운 구조예요. 경상수지와 그 적자를 메우는 금융계정의 관계를 먼저 알면 위기의 출발점이 보여요."},
    {"to":"fx/fx-reserves-intervention","kind":"builds_on","reason":"1997 외환위기에서는 장부상 외환보유액과 실제로 쓸 수 있는 가용 보유액의 차이가 결정적이었어요. 개입이 보유액을 줄이는 구조를 먼저 보면 왜 달러가 바닥났는지 이해돼요."},
    {"to":"fx/risk-off-dollar","kind":"related","reason":"1997년 해외 은행들이 한국 은행에 빌려준 단기 달러를 연장해 주지 않자 달러 수요가 폭발했어요. 위험 회피 때 달러 조달이 막히는 경로가 한 나라에 몰린 사례예요."},
    {"to":"fx/case-2008-krw","kind":"then","reason":"11년 뒤 2008년에도 비슷한 달러 부족이 왔지만 보유액이 훨씬 컸고 미국과 통화스와프를 맺었어요. 1997 외환위기와 견주면 같은 구조에서 무엇이 달라 결과가 달랐는지 볼 수 있어요."}
  ],
  "sources": [
    {"title":"IEO (2003). The IMF and Recent Capital Account Crises — Annex 2: Korea (usable reserves, coordinated rollover, timeline)","url":"https://www.imf.org/external/np/ieo/2003/cac/pdf/Kor.pdf","publisher":"International Monetary Fund, Independent Evaluation Office","kind":"official","accessed":"2026-12-21"},
    {"title":"IMF Approves SDR 15.5 Billion Stand-by Credit for Korea (Press Release No. 97/55, 1997-12-04)","url":"https://www.imf.org/en/news/articles/2015/09/14/01/49/pr9755","publisher":"International Monetary Fund","kind":"official","accessed":"2026-12-21"},
    {"title":"IMF Survey, 1 December 1997 (Korea's request for IMF support)","url":"https://www.imf.org/external/pubs/ft/survey/pdf/120197.pdf","publisher":"International Monetary Fund","kind":"official","accessed":"2026-12-21"},
    {"title":"Exchange Rate System — Change of Exchange Rate Bands","url":"https://www.bok.or.kr/eng/main/contents.do?menuNo=400186","publisher":"Bank of Korea","kind":"official","accessed":"2026-12-21"},
    {"title":"한국은행 경제통계시스템 ECOS — 원/달러 종가 15:30(731Y003), 월평균(731Y004), 외환보유액(732Y001), 경상수지(301Y013)","url":"https://ecos.bok.or.kr/","publisher":"한국은행","kind":"data","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

환율이 두 달 만에 두 배가 될 수도 있을까요?

1997년 말 원/달러는 두 달여 만에 두 배 넘게 올랐고, 한국은 IMF에 긴급 자금을 요청했어요. "환율은 경상수지나 금리에 따라 천천히 움직인다"는 평소의 모델이 **달러를 구할 수 없는 순간**에는 통하지 않는다는 걸 보여 주는 사례예요. 외화 빚의 만기, 쓸 수 있는 보유액, 환율 제도가 한꺼번에 맞물린 과정을 순서대로 보면, 그 뒤 한국이 왜 보유액을 크게 쌓고 통화스와프를 중시하게 됐는지 이해할 수 있어요.

## 이름부터 알고 가요

- **단기 외채(Short-term External Debt)**: 1년 안에 갚아야 하는 외화 빚이에요. 만기마다 빌려준 쪽이 연장(롤오버, rollover)해 줘야 유지돼요.
- **가용 외환보유액(Usable Reserves)**: IMF 독립평가실(Independent Evaluation Office, IEO) 보고서의 정의로는, 공식 보유액에서 국내 은행의 해외 지점에 맡겨 단기 빚 상환에 쓰던 돈을 뺀 거예요.
- **변동 폭 제한(Exchange Rate Band)**: 하루 동안 은행 간 환율이 기준 환율에서 움직일 수 있는 범위예요. 1995년 12월에 ±2.25%였어요(한국은행).
- **대기성 차관(Stand-By Arrangement, SBA)**: IMF가 정책 조건을 붙여 단계적으로 빌려주는 자금이에요. 금액은 IMF의 회계 단위인 특별인출권(Special Drawing Rights, SDR)으로 적어요.
- **협조 융자 연장(Coordinated Rollover)**: 해외 채권 은행들이 함께 단기 대출 만기를 연장해 주기로 합의하는 거예요.

비유하면 장부상 잔고는 넉넉해 보이는데 실제로 꺼내 쓸 돈은 얼마 없는 가게에, 마이너스 통장 한도까지 한꺼번에 회수 통보가 온 상황이에요.

## 한 칸씩 따라가 봐요

환율은 한국은행 ECOS의 원/달러 15시 30분 종가예요. 1997년 10월부터 시간 순서대로 따라가요.

::: sketch
```json
{"caption": "1997년 10~12월 원/달러 종가와 가용 외환보유액: 두 달여 만에 두 배, 빚 연장 합의 뒤 되돌림", "kind": "frames", "width": 800, "height": 450, "frames": [{"title": "바탕", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "바탕: 적자와 짧은 달러 빚", "size": 20}, {"id": "ref", "type": "line", "x": 303.5, "y": 58, "x2": 303.5, "y2": 378, "tone": "gray"}, {"id": "r0d", "type": "text", "x": 24, "y": 74, "label": "1997-10-01", "tone": "red", "size": 18}, {"id": "r0b", "type": "box", "x": 150, "y": 62, "w": 153.5, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r0v", "type": "text", "x": 311.5, "y": 74, "label": "912.5원", "tone": "red", "size": 18}, {"id": "p0", "type": "text", "x": 590, "y": 90, "label": "1996 경상수지", "size": 18}, {"id": "p1", "type": "text", "x": 590, "y": 120, "label": "−244.6억 달러", "tone": "red", "size": 19}, {"id": "p2", "type": "text", "x": 590, "y": 172, "label": "통계 밖 은행 빚", "size": 18}, {"id": "p3", "type": "text", "x": 590, "y": 202, "label": "약 220억 달러", "tone": "red", "size": 19}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "10월 1일 912.5원", "size": 19}], "note": "1996년 경상수지는 **244.6억 달러 적자**였어요. 은행들은 짧은 만기의 달러 빚으로 이를 메웠고, 국내 은행 해외 지점의 빚 약 220억 달러는 ==외채 통계에 잡히지 않았어요==. 10월 1일 종가는 912.5원이에요.", "guess": {"ask": "11월 20일 변동 폭을 ±10%로 넓히면 그날 종가는?", "choices": ["912.5원 근처", "1,139원", "1,962원"], "answer": ["1,139원"]}}, {"title": "변동 폭 확대", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "11-20 변동 폭 ±10%, 11-21 IMF에 요청", "tone": "red", "size": 20}, {"id": "r0d", "type": "text", "x": 24, "y": 74, "label": "1997-10-01", "size": 18}, {"id": "r0b", "type": "box", "x": 150, "y": 62, "w": 153.5, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r0v", "type": "text", "x": 311.5, "y": 74, "label": "912.5원", "tone": "blue", "size": 18}, {"id": "r1d", "type": "text", "x": 24, "y": 110, "label": "11-20", "tone": "red", "size": 18}, {"id": "r1b", "type": "box", "x": 150, "y": 98, "w": 191.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r1v", "type": "text", "x": 349.6, "y": 110, "label": "1,139원", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "하루 변동 폭이 ±2.25%에서 ±10%로", "tone": "red", "size": 19}], "note": "11월 20일 하루 변동 폭이 ±2.25%에서 ±10%로 넓어졌고 종가는 **1,139원**이었어요. 다음 날 정부는 ==IMF에 지원을 요청==한다고 발표했어요.", "guess": {"ask": "IEO가 적은 11월 말 가용 보유액은?", "choices": ["약 110억 달러", "약 204억 달러", "약 550억 달러"], "answer": ["약 110억 달러"]}}, {"title": "가용 보유액", "remove": ["p0", "p1", "p2", "p3"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "11월 말 쓸 수 있는 달러", "tone": "red", "size": 20}, {"id": "r1d", "type": "text", "x": 24, "y": 110, "label": "11-20", "size": 18}, {"id": "r1b", "type": "box", "x": 150, "y": 98, "w": 191.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r1v", "type": "text", "x": 349.6, "y": 110, "label": "1,139원", "tone": "blue", "size": 18}, {"id": "rh", "type": "text", "x": 590, "y": 90, "label": "가용 보유액", "size": 18}, {"id": "rbnov", "type": "box", "x": 590, "y": 116, "w": 143, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rvnov", "type": "text", "x": 590, "y": 154, "label": "약 110억 달러", "tone": "red", "size": 18}, {"id": "rtnov", "type": "text", "x": 590, "y": 182, "label": "11월 말", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "장부상 합계(12월 말 204.1억)보다 훨씬 작아요", "tone": "red", "size": 19}], "note": "IEO에 따르면 11월 말 실제로 쓸 수 있는 보유액은 **약 110억 달러**였고 빠르게 줄고 있었어요. 해외 은행들이 단기 대출을 연장해 주지 않아 ==만기 빚을 갚는 데== 달러가 빠져나갔어요."}, {"title": "IMF 승인", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "12-04 IMF 대기성 차관 승인", "tone": "red", "size": 20}, {"id": "r2d", "type": "text", "x": 24, "y": 146, "label": "12월 초", "tone": "red", "size": 18}, {"id": "r2b", "type": "box", "x": 346.8, "y": 134, "w": 10.1, "h": 24, "tone": "red", "fill": "solid"}, {"id": "r2v", "type": "text", "x": 364.9, "y": 146, "label": "1,170~1,230원대", "tone": "red", "size": 18}, {"id": "rbnov", "type": "box", "x": 590, "y": 116, "w": 143, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rvnov", "type": "text", "x": 590, "y": 154, "label": "약 110억 달러", "tone": "blue", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "155억 SDR(약 210억 달러), 전체 지원 550억 달러", "tone": "red", "size": 19}], "note": "12월 4일 IMF가 **155억 SDR(약 210억 달러)**의 대기성 차관을 승인했어요. 그래도 12월 초 환율은 1,170~1,230원대에서 계속 올랐어요. 들어온 달러가 ==빚 상환으로 바로 나갔기== 때문이에요.", "guess": {"ask": "지원이 승인된 뒤 12월 중순 가용 보유액은?", "choices": ["늘었어요", "줄었어요"], "answer": ["줄었어요"]}}, {"title": "고갈 전망", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "12-14 보유액 고갈 전망, 12-16 변동 폭 폐지", "tone": "red", "size": 20}, {"id": "r2d", "type": "text", "x": 24, "y": 146, "label": "12월 초", "size": 18}, {"id": "r2b", "type": "box", "x": 346.8, "y": 134, "w": 10.1, "h": 24, "tone": "gray", "fill": "solid"}, {"id": "r2v", "type": "text", "x": 364.9, "y": 146, "label": "1,170~1,230원대", "tone": "gray", "size": 18}, {"id": "rbd14", "type": "box", "x": 590, "y": 200, "w": 110.5, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rvd14", "type": "text", "x": 590, "y": 238, "label": "약 85억 달러", "tone": "blue", "size": 18}, {"id": "rtd14", "type": "text", "x": 590, "y": 266, "label": "12월 14일", "size": 18}, {"id": "rbye", "type": "box", "x": 590, "y": 284, "w": 58.5, "h": 22, "tone": "red", "fill": "hachure"}, {"id": "rvye", "type": "text", "x": 590, "y": 322, "label": "약 45억 달러", "tone": "red", "size": 18}, {"id": "rtye", "type": "text", "x": 590, "y": 350, "label": "연말 전망", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "하루 변동 폭 제한이 없어졌어요", "tone": "red", "size": 19}], "note": "IEO는 가용 보유액이 12월 14일 **85억 달러**에서 연말 ==45억 달러==로 줄 것으로 전망됐다고 적어요. 12월 16일에는 하루 변동 폭 제한이 아예 없어졌어요.", "guess": {"ask": "변동 폭 제한이 없어진 뒤 일주일, 종가는?", "choices": ["1,139원 근처", "1,500원 근처", "1,962원까지"], "answer": ["1,962원까지"]}}, {"title": "정점", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "12-23 정점", "tone": "red", "size": 20}, {"id": "r3d", "type": "text", "x": 24, "y": 182, "label": "12-23", "tone": "red", "size": 18}, {"id": "r3b", "type": "box", "x": 150, "y": 170, "w": 330, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r3v", "type": "text", "x": 488, "y": 182, "label": "1,962원", "tone": "red", "size": 18}, {"id": "rbye", "type": "box", "x": 590, "y": 284, "w": 58.5, "h": 22, "tone": "blue", "fill": "hachure"}, {"id": "rvye", "type": "text", "x": 590, "y": 322, "label": "약 45억 달러", "tone": "blue", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "1,962 ÷ 912.5 = 2.15배: 달러 +115.0%, 원화 −53.5%", "tone": "red", "size": 19}], "note": "12월 23일 종가 **1,962원**, 10월 1일의 2.15배예요. 달러 값으로 +115.0%, 원화 값으로 ==−53.5%==예요.", "guess": {"ask": "12월 24일 채권 은행들이 만기 연장에 합의하면?", "choices": ["더 올라요", "크게 내려요", "그대로예요"], "answer": ["크게 내려요"]}}, {"title": "만기 연장", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "12-24 만기 연장 합의 발표", "tone": "red", "size": 20}, {"id": "r3d", "type": "text", "x": 24, "y": 182, "label": "12-23", "size": 18}, {"id": "r3b", "type": "box", "x": 150, "y": 170, "w": 330, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r3v", "type": "text", "x": 488, "y": 182, "label": "1,962원", "tone": "blue", "size": 18}, {"id": "r4d", "type": "text", "x": 24, "y": 218, "label": "12-24", "tone": "red", "size": 18}, {"id": "r4b", "type": "box", "x": 150, "y": 206, "w": 308.8, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r4v", "type": "text", "x": 466.8, "y": 218, "label": "1,836원", "tone": "red", "size": 18}, {"id": "r5d", "type": "text", "x": 24, "y": 254, "label": "12-26", "tone": "red", "size": 18}, {"id": "r5b", "type": "box", "x": 150, "y": 242, "w": 252, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r5v", "type": "text", "x": 410, "y": 254, "label": "1,498원", "tone": "red", "size": 18}, {"id": "r6d", "type": "text", "x": 24, "y": 290, "label": "12-29", "tone": "red", "size": 18}, {"id": "r6b", "type": "box", "x": 150, "y": 278, "w": 234.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r6v", "type": "text", "x": 392.6, "y": 290, "label": "1,395원", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "12-29 1,395원: 정점보다 567원 낮아요", "tone": "red", "size": 19}], "note": "12월 24일 강화된 프로그램과 채권 은행들의 **만기 연장 합의**가 발표됐어요. 당장 갚을 달러 수요가 줄자 종가는 1,836원, 1,498원, ==1,395원==으로 내려왔어요."}, {"title": "정리", "add": [{"id": "ev", "type": "text", "x": 24, "y": 34, "label": "정리: 되돌림은 1년", "tone": "red", "size": 20}, {"id": "r4d", "type": "text", "x": 24, "y": 218, "label": "12-24", "size": 18}, {"id": "r4b", "type": "box", "x": 150, "y": 206, "w": 308.8, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r4v", "type": "text", "x": 466.8, "y": 218, "label": "1,836원", "tone": "blue", "size": 18}, {"id": "r5d", "type": "text", "x": 24, "y": 254, "label": "12-26", "size": 18}, {"id": "r5b", "type": "box", "x": 150, "y": 242, "w": 252, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r5v", "type": "text", "x": 410, "y": 254, "label": "1,498원", "tone": "blue", "size": 18}, {"id": "r6d", "type": "text", "x": 24, "y": 290, "label": "12-29", "size": 18}, {"id": "r6b", "type": "box", "x": 150, "y": 278, "w": 234.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "r6v", "type": "text", "x": 392.6, "y": 290, "label": "1,395원", "tone": "blue", "size": 18}, {"id": "r7d", "type": "text", "x": 24, "y": 326, "label": "1998-01 평균", "tone": "red", "size": 18}, {"id": "r7b", "type": "box", "x": 150, "y": 314, "w": 287.1, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r7v", "type": "text", "x": 445.1, "y": 326, "label": "1,706.8원", "tone": "red", "size": 18}, {"id": "r8d", "type": "text", "x": 24, "y": 362, "label": "1998-12 평균", "tone": "red", "size": 18}, {"id": "r8b", "type": "box", "x": 150, "y": 350, "w": 204.1, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "r8v", "type": "text", "x": 362.1, "y": 362, "label": "1,213.65원", "tone": "red", "size": 18}, {"id": "calc", "type": "text", "x": 24, "y": 420, "label": "1998년 1월 평균 1,706.8원 → 12월 평균 1,213.65원", "tone": "red", "size": 19}], "note": "그래도 1998년 1월 평균은 **1,706.8원**으로 높았어요. 12월 평균 1,213.65원이 되기까지 ==1년==이 걸렸어요. 위기 직전 912.5원 근처로는 돌아가지 않았어요."}]}
```
:::

막대 길이는 그날 종가에 비례해요(0원부터). 세로 회색 선은 10월 1일 912.5원 자리라서, 선을 넘어선 만큼이 오른 몫이에요. 오른쪽은 그때 쓸 수 있던 달러(가용 보유액, IEO)이고, 빨간색이 이번 단계의 사건이에요.

| 날짜 | 종가 | 일어난 일 |
|---|---|---|
| 1996년 | | 경상수지 244.6억 달러 적자(ECOS, BPM6 기준). 국내 은행 해외 지점의 역외 차입 약 220억 달러가 IMF가 쓰던 외채 통계에 없었음(IEO) |
| 1997-10-01 | 912.5원 | |
| 11-20 | 1,139원 | 하루 변동 폭 ±2.25% → ±10%(한국은행) |
| 11-21 | | 정부가 IMF 지원 요청을 발표(IMF Survey). 11월 말 가용 보유액 약 110억 달러, 빠르게 줄어듦(IEO) |
| 12-04 | 12월 초 1,170~1,230원대 | IMF 이사회가 155억 SDR(약 210억 달러) 3년 대기성 차관 승인. 세계은행·아시아개발은행·각국 지원을 합친 전체 550억 달러(IEO) |
| 12-14~16 | | 가용 보유액이 14일 85억에서 연말 45억 달러로 줄 것으로 전망(IEO). 16일 변동 폭 폐지, 자유변동환율제(한국은행) |
| 12-23 | **1,962원** | 정점. 10월 1일의 2.15배(달러 +115%, 원화 −53%) |
| 12-24 | 1,836원 | 강화된 프로그램과 채권 은행들의 협조 융자 연장 발표(IEO) |
| 12-26 · 12-29 | 1,498원 · 1,395원 | |
| 1998-01 · 1998-12 | 월평균 1,706.8원 · 1,213.65원 | 되돌아오는 데 1년 |

## 왜 이렇게 돼요?

1. 은행들이 짧은 만기로 빌린 달러를 길게 빌려주거나 투자해 뒀어요. 평소에는 만기마다 연장되니 문제가 드러나지 않아요.
2. 아시아 다른 나라의 위기로 해외 은행들이 연장을 멈추자, 만기가 온 빚을 갚을 달러 수요가 한꺼번에 생겼어요. IEO는 자본 유출의 주된 통로가 주식·채권 투자의 회수보다 **은행 빚 상환**이었을 가능성이 컸다고 적어요.
3. 쓸 수 있는 보유액이 장부상 숫자보다 훨씬 작아서 당국이 그 수요를 메울 수 없었어요. ECOS의 1997년 12월 말 보유액 합계는 204.1억 달러였어요.
4. 변동 폭을 넓히고 없애자 미뤄진 움직임이 한꺼번에 가격에 나왔어요.
5. 빚 연장 합의로 "당장 갚을 달러" 수요가 줄자 환율이 크게 되돌았어요. 수요를 만든 원인이 사라진 거예요.

## 이 설명이 깔고 있는 가정

::: assume
"달러를 구할 수 없어서 환율이 뛰었다"는 유동성 위기 모델이에요. 같은 시기 기업 부채나 금융 감독 같은 구조 문제도 함께 있어서, 각각의 몫을 깔끔하게 나눌 수는 없어요.
:::

- **데이터와 맞는 점**: IMF 자금이 승인된 뒤에도 환율이 올랐고, 빚 연장 합의가 발표된 뒤에야 크게 되돌았어요(12-23 1,962원 → 12-29 1,395원). 달러가 들어와도 빚 상환으로 빠져나가면 소용없다는 모델과 맞아요.
- **다른 설명**: 기업 부채·금융 감독 같은 구조 문제를 강조하는 해석과, 연장 중단이라는 유동성 공황을 강조하는 해석이 함께 있어요. IEO 보고서는 당시 고금리 정책과 IMF의 초기 가정(빚 연장률)이 적절했는지를 따로 평가해요.

## 이럴 땐 조심해요

- **적자 자체보다 조달 구조를 봐요.** 1998년에 경상수지가 401.1억 달러 흑자로 돌아섰지만(ECOS), 수입이 급감한 결과이기도 해요. 흑자 전환이 곧 회복을 뜻하지는 않아요.
- **숫자의 출처를 확인해요.** 경상수지는 BPM6 기준으로 다시 작성된 값이라 당시 보도 숫자와 다를 수 있어요. 보유액 합계와 가용 보유액은 정의가 달라서 직접 견주면 안 돼요.
- **종가만 봤어요.** 그림과 표는 15시 30분 종가와 월평균이라 장중 최고·최저와는 달라요.

## 스스로 확인해 봐요

::: check
IMF 지원이 승인된(12-04) 뒤에도 환율이 계속 오른 이유를 "가용 보유액"과 "롤오버"라는 말로 설명해 보세요.

해외 은행들이 단기 대출 연장을 계속 거부해서, 들어온 달러가 만기 빚 상환으로 빠져나갔어요. 가용 보유액이 줄어드는 속도가 지원 자금이 들어오는 속도보다 빨랐어요.
:::

::: check
12월 23일 1,962원에서 29일 1,395원으로 되돌아온 직접적인 사건은 뭐였을까요?

12월 24일 강화된 프로그램과 채권 은행들의 협조 융자 연장 발표예요. 당장 갚아야 할 달러 수요가 줄었어요.
:::

::: check
1997년 10월 1일 912.5원에서 12월 23일 1,962원이 됐을 때 원화 값은 몇 % 떨어졌을까요? 달러 값은 몇 % 올랐을까요?

원화 값은 912.5 ÷ 1,962 − 1 ≈ −53.5%, 달러 값은 1,962 ÷ 912.5 − 1 ≈ +115.0%예요.
:::
