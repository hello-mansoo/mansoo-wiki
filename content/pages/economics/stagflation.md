---
{
  "title": "스태그플레이션",
  "titleEn": "Stagflation",
  "summary": "경기는 가라앉는데 물가는 뛰는 상태예요. 공급 충격이 생산을 줄이면서 값을 올릴 때 생겨요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["stagflation","supply-shock","inflation"],
  "links": [
    {"to":"economics/inflation-cpi","kind":"builds_on","reason":"스태그플레이션의 '높은 물가'는 소비자물가 상승률로 재요. 유가처럼 한 품목에서 시작한 오름세가 근원물가까지 번지는지 보려면 소비자물가 읽는 법부터 알아야 해요."},
    {"to":"economics/supply-demand","kind":"builds_on","reason":"원가가 오르면 공급 곡선이 위로 옮겨 가서 값은 오르고 거래량은 줄어요. 수요와 공급의 이 규칙을 경제 전체에 쓴 것이 스태그플레이션의 총수요·총공급 그림이에요."},
    {"to":"economics/phillips-curve","kind":"then","reason":"1970년대에 실업과 물가가 함께 오르면서 '실업이 낮으면 물가가 높다'는 단순한 필립스 곡선이 깨졌어요. 기대 인플레이션을 넣어 곡선을 고친 이야기가 필립스 곡선에서 이어져요."},
    {"to":"fx/pass-through","kind":"related","reason":"원유는 달러로 사고팔아서 유가 상승과 원화 약세가 겹치면 수입 원가가 두 번 올라요. 환율 전가를 알면 스태그플레이션이 한국 물가로 왜 더 크게 번지는지 보여요."}
  ],
  "sources": [
    {"title":"Oil Shock of 1973–74 (Michael Corbett)","url":"https://www.federalreservehistory.org/essays/oil-shock-of-1973-74","publisher":"Federal Reserve History","kind":"article","accessed":"2026-12-21"},
    {"title":"The Great Inflation: 1965–1982 (Michael Bryan)","url":"https://www.federalreservehistory.org/essays/great-inflation","publisher":"Federal Reserve History","kind":"article","accessed":"2026-12-21"},
    {"title":"Volcker's Announcement of Anti-Inflation Measures (Bill Medley)","url":"https://www.federalreservehistory.org/essays/anti-inflation-measures","publisher":"Federal Reserve History","kind":"article","accessed":"2026-12-21"},
    {"title":"Oil Embargo, 1973–1974","url":"https://history.state.gov/milestones/1969-1976/oil-embargo","publisher":"U.S. Department of State, Office of the Historian","kind":"official","accessed":"2026-12-21"},
    {"title":"BLS public data API: CPI-U all items SA (CUSR0000SA0), unemployment rate (LNS14000000); Fed H.15 monthly effective federal funds rate (RIFSPFF_N.M)","publisher":"U.S. Bureau of Labor Statistics; Board of Governors of the Federal Reserve System","kind":"data","accessed":"2026-12-21"},
    {"title":"FRED: CPIAUCSL, UNRATE, FEDFUNDS (the same BLS and Federal Reserve monthly series), 1960–1983, used for the years the table leaves out","url":"https://fred.stlouisfed.org/series/CPIAUCSL","publisher":"Federal Reserve Bank of St. Louis","kind":"data","accessed":"2026-12-22"},
    {"title":"The Supply-Shock Explanation of the Great Stagflation Revisited (Alan Blinder, Jeremy Rudd), in The Great Inflation (Bordo, Orphanides eds.), 2013","publisher":"University of Chicago Press / NBER","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

기름값이 크게 뛸 때마다 뉴스에 "스태그플레이션 우려"라는 말이 나와요. 무엇이 그렇게 무서운 걸까요?

보통은 경기가 나쁘면 물건이 덜 팔려서 물가가 덜 오르고, 경기가 뜨거우면 물가가 뛰어요. 그래서 중앙은행은 "경기가 나쁘면 금리를 내리고, 물가가 높으면 올린다"는 규칙으로 움직여요. 그런데 **경기는 나쁜데 물가도 높으면** 두 규칙이 서로 반대쪽을 가리켜요. 금리를 내리면 물가가 더 뛰고, 올리면 일자리가 더 줄죠. 정책을 맡은 사람에게 가장 어려운 상황이고, 1970년대 미국이 대표적인 예예요.

## 이름부터 알고 가요

- **스태그플레이션(Stagflation)**: 경기 침체(Stagnation)와 인플레이션(Inflation)을 합친 말이에요. 생산이 줄고 실업이 늘면서 물가 상승률도 높은 상태예요.
- **총수요(Aggregate Demand)**: 경제 전체가 물가 수준마다 사려는 생산물의 양이에요. 물가가 높을수록 덜 사요.
- **총공급(Aggregate Supply)**: 경제 전체가 물가 수준마다 만들려는 양이에요. 짧게 보면 값을 더 받을수록 더 만들어요.
- **공급 충격(Supply Shock)**: 원유 값 급등, 흉작, 공급망 마비처럼 만드는 비용을 갑자기 올리거나 생산을 막는 사건이에요.
- **수요 충격(Demand Shock)**: 소비·투자·정부 지출이 갑자기 바뀌는 사건이에요. 이때는 생산과 물가가 같은 방향으로 움직여요.
- **2차 효과(Second-round Effect)**: 처음 오른 유가가 임금 인상 요구와 다른 물건값 인상으로 번지는 거예요.

동네 빵집을 떠올려 보세요. 밀가루 값이 갑자기 뛰면 빵값을 올리고, 비싸진 빵이 덜 팔리니 덜 구워요. 나라 안 가게들이 한꺼번에 이런 처지가 되면 스태그플레이션이에요.

## 한 칸씩 따라가 봐요

경제 전체를 선 두 개로 줄인 장난감 모형이에요. 물가 수준과 생산량은 둘 다 처음 값을 100으로 놓은 지수예요.

- 총수요: 물가 = 200 − 생산 (물가가 오르면 덜 사요)
- 총공급(충격 전): 물가 = 생산 (값을 더 받으면 더 만들어요)

처음엔 두 선이 생산 100, 물가 100에서 만나요. 사건은 하나예요. **유가가 뛰어서 같은 양을 만드는 비용이 10 올라요.** 그다음 중앙은행이 긴축과 완화 중 하나를 골라요.

::: sketch
```json
{"caption": "장난감 경제의 유가 충격: 총공급 선이 위로 옮겨 가고, 정책은 생산과 물가 중 하나만 고를 수 있어요", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "처음", "add": [{"id": "ax", "type": "arrow", "x": 70, "y": 390, "x2": 490, "y2": 390}, {"id": "ay", "type": "arrow", "x": 70, "y": 390, "x2": 70, "y2": 70}, {"id": "axl", "type": "text", "x": 440, "y": 414, "label": "생산", "size": 18}, {"id": "ayl", "type": "text", "x": 80, "y": 70, "label": "물가", "size": 18}, {"id": "xt90", "type": "text", "x": 165.1, "y": 414, "label": "90", "tone": "gray", "size": 18}, {"id": "xt100", "type": "text", "x": 346.9, "y": 414, "label": "100", "tone": "gray", "size": 18}, {"id": "yt100", "type": "text", "x": 24, "y": 269.2, "label": "100", "tone": "gray", "size": 18}, {"id": "yt110", "type": "text", "x": 24, "y": 148.3, "label": "110", "tone": "gray", "size": 18}, {"id": "ad", "type": "line", "x": 106.4, "y": 100, "x2": 470, "y2": 341.7, "tone": "blue"}, {"id": "adl", "type": "text", "x": 478, "y": 337.7, "label": "총수요", "tone": "blue", "size": 18}, {"id": "as", "type": "line", "x": 179.1, "y": 390, "x2": 470, "y2": 196.7}, {"id": "asl", "type": "text", "x": 478, "y": 196.7, "label": "총공급", "size": 18}, {"id": "e0", "type": "circle", "x": 360.9, "y": 269.2, "r": 7, "tone": "red", "fill": "solid"}, {"id": "po", "type": "text", "x": 300, "y": 40, "label": "생산 100", "size": 22}, {"id": "pp", "type": "text", "x": 470, "y": 40, "label": "물가 100", "size": 22}], "note": "파란 총수요 선(물가 = 200 − 생산)과 검은 총공급 선(물가 = 생산)이 ==생산 100, 물가 100==에서 만나요. 사고 싶은 양과 만들고 싶은 양이 같은 점이에요.", "guess": {"ask": "원가가 10 오르면, 같은 생산량에 기업이 받아야 하는 값은?", "choices": ["10 낮아져요", "그대로예요", "10 높아져요"], "answer": ["10 높아져요"]}}, {"title": "유가 충격", "add": [{"id": "as", "type": "line", "x": 179.1, "y": 390, "x2": 470, "y2": 196.7, "tone": "gray"}, {"id": "asl", "type": "text", "x": 478, "y": 196.7, "label": "총공급", "tone": "gray", "size": 18}, {"id": "as1", "type": "line", "x": 70, "y": 341.7, "x2": 433.6, "y2": 100, "tone": "red"}, {"id": "as1l", "type": "text", "x": 393.1, "y": 140.2, "label": "충격 뒤 총공급", "tone": "red", "size": 18}, {"id": "e0", "type": "circle", "x": 360.9, "y": 269.2, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "e1", "type": "circle", "x": 270, "y": 208.8, "r": 7, "tone": "red", "fill": "solid"}, {"id": "po", "type": "text", "x": 300, "y": 40, "label": "생산 95", "tone": "red", "size": 22}, {"id": "pp", "type": "text", "x": 470, "y": 40, "label": "물가 105", "tone": "red", "size": 22}], "note": "같은 양을 만드는 비용이 10 올라서 총공급 선이 **10만큼 위로** 옮겨 가요(물가 = 생산 + 10). 새로 만나는 점은 ==생산 95, 물가 105==예요. 생산은 줄고 물가는 올랐어요.", "guess": {"ask": "금리를 올려 총수요를 6 줄이면 물가는?", "choices": ["102", "105", "108"], "answer": ["102"]}}, {"title": "선택 A: 긴축", "remove": ["as", "asl", "e0"], "add": [{"id": "ad", "type": "line", "x": 106.4, "y": 100, "x2": 470, "y2": 341.7, "tone": "gray"}, {"id": "adl", "type": "text", "x": 478, "y": 337.7, "label": "총수요", "tone": "gray", "size": 18}, {"id": "as1", "type": "line", "x": 70, "y": 341.7, "x2": 433.6, "y2": 100}, {"id": "as1l", "type": "text", "x": 393.1, "y": 140.2, "label": "충격 뒤 총공급", "size": 18}, {"id": "adT", "type": "line", "x": 70, "y": 148.3, "x2": 433.6, "y2": 390, "tone": "blue"}, {"id": "adTl", "type": "text", "x": 441.6, "y": 376, "label": "긴축", "tone": "blue", "size": 18}, {"id": "e1", "type": "circle", "x": 270, "y": 208.8, "r": 7, "tone": "gray", "fill": "solid"}, {"id": "e2", "type": "circle", "x": 215.5, "y": 245, "r": 7, "tone": "red", "fill": "solid"}, {"id": "po", "type": "text", "x": 300, "y": 40, "label": "생산 92", "tone": "red", "size": 22}, {"id": "pp", "type": "text", "x": 470, "y": 40, "label": "물가 102", "tone": "red", "size": 22}], "note": "중앙은행이 금리를 올려 총수요를 6 줄이면(물가 = 194 − 생산) ==생산 92, 물가 102==예요. 물가는 덜 올랐지만 생산이 **더 줄었어요**.", "guess": {"ask": "대신 총수요를 6 늘리면 생산은?", "choices": ["92", "95", "98"], "answer": ["98"]}}, {"title": "선택 B: 완화", "remove": ["adT", "adTl", "e2"], "add": [{"id": "adE", "type": "line", "x": 215.5, "y": 100, "x2": 470, "y2": 269.2, "tone": "blue"}, {"id": "adEl", "type": "text", "x": 478, "y": 269.2, "label": "완화", "tone": "blue", "size": 18}, {"id": "e3", "type": "circle", "x": 324.5, "y": 172.5, "r": 7, "tone": "red", "fill": "solid"}, {"id": "po", "type": "text", "x": 300, "y": 40, "label": "생산 98", "tone": "red", "size": 22}, {"id": "pp", "type": "text", "x": 470, "y": 40, "label": "물가 108", "tone": "red", "size": 22}], "note": "반대로 금리를 내려 총수요를 6 늘리면(물가 = 206 − 생산) ==생산 98, 물가 108==이에요. 생산은 덜 줄었지만 물가가 **더 올랐어요**."}, {"title": "정리", "remove": ["adl", "adE", "adEl", "po", "pp"], "add": [{"id": "as", "type": "line", "x": 179.1, "y": 390, "x2": 470, "y2": 196.7, "tone": "gray"}, {"id": "e0", "type": "circle", "x": 360.9, "y": 269.2, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "e0t", "type": "text", "x": 342.9, "y": 297.2, "label": "처음", "tone": "blue", "size": 18}, {"id": "e1", "type": "circle", "x": 270, "y": 208.8, "r": 7, "tone": "ink", "fill": "solid"}, {"id": "e1t", "type": "text", "x": 252, "y": 236.8, "label": "충격", "tone": "ink", "size": 18}, {"id": "e2", "type": "circle", "x": 215.5, "y": 245, "r": 7, "tone": "red", "fill": "solid"}, {"id": "e2t", "type": "text", "x": 155.5, "y": 247, "label": "긴축", "tone": "red", "size": 18}, {"id": "e3t", "type": "text", "x": 260.5, "y": 172.5, "label": "완화", "tone": "red", "size": 18}], "note": "네 점을 모아 보면 충격 뒤 어느 점도 ==처음 점(100, 100)으로 못 돌아가요==. 수요 쪽 도구는 공급 충격의 비용을 생산과 물가 사이에서 **나눌 뿐**이에요."}]}
```
:::

파란 선이 총수요, 검은 선이 총공급이고, 빨간 점이 그 칸의 결과예요. 위쪽 숫자가 생산과 물가이고, 회색은 지나간 선과 점이에요.

| 상황 | 생산 | 물가 |
|---|---|---|
| 충격 전 | 100 | 100 |
| 충격, 대응 없음 | 95 | 105 |
| 충격 + 긴축(총수요 6 줄임) | **92** | **102** |
| 충격 + 완화(총수요 6 늘림) | **98** | **108** |

어느 쪽을 골라도 처음 점으로는 못 돌아가요. 금리는 수요 쪽 도구라서 공급 충격이 만든 비용을 없애지 못하고, 그 손실을 생산과 물가 중 어디에 더 지울지만 고르게 해요.

**실제로는: 1970년대 미국** (BLS 소비자물가·실업률과 연준 H.15 정책금리 월별 자료로 연평균을 냈어요. 실질 금리는 정책금리 − 물가 상승률로 어림한 값이에요.)

| 해 | 물가 상승률 | 정책금리 | 실질 금리(어림) | 실업률 |
|---|---|---|---|---|
| 1973 | 6.2% | 8.7% | +2.5 | 4.9% |
| 1974 | 11.0% | 10.5% | −0.5 | 5.6% |
| 1975 | 9.2% | 5.8% | **−3.4** | **8.5%** |
| 1979 | 11.2% | 11.2% | 0.0 | 5.9% |
| 1980 | 13.5% | 13.4% | −0.2 | 7.2% |
| 1981 | 10.4% | 16.4% | **+6.0** | 7.6% |
| 1982 | 6.2% | 12.3% | +6.1 | **9.7%** |
| 1983 | 3.2% | 9.1% | +5.9 | 9.6% |

- **1973년 10월 19일**: 아랍 석유수출국기구(OAPEC)가 미국에 석유 금수 조치를 시작했어요. 감산이 겹치면서 유가가 금수 전 배럴당 2.90달러에서 1974년 1월 11.65달러로 약 4배가 됐고, 금수는 1974년 3월 공식 해제됐어요(Federal Reserve History).
- **1974~1975년**: 물가 상승률이 10% 안팎인데 실업률이 8.5%까지 올랐어요. 정책금리가 물가보다 낮아서 실질 금리는 음수였어요.
- **1979년 10월 6일**: 그해 여름 취임한 폴 볼커(Paul Volcker) 의장 아래 연준은 임시 회의를 열고, 정책금리를 좁은 범위에 묶던 방식을 지급준비금의 양을 관리하는 방식으로 바꿨어요. 금리가 크게 오를 수 있게 된 거예요.
- **정점**: 물가 상승률(계절조정, 전년동월비)은 1980년 3월 14.59%, 정책금리(월평균)는 1981년 6월 19.10%, 실업률은 1982년 11~12월 10.8%로 꼭대기를 찍었어요. 그 뒤 1983년 물가 상승률이 3%대로 내려왔어요.

그림 2는 같은 계산으로 1961~1983년을 해마다 점 하나씩 찍은 거예요. 표에 없는 해는 FRED에 실린 같은 BLS·연준 월별 자료로 계산했어요. 1960년대 점들은 "실업이 낮으면 물가가 높다"는 단순한 필립스 곡선(Phillips Curve)처럼 줄을 서 있었어요.

::: sketch
```json
{"caption": "미국 실업률과 물가 상승률, 1961~1983년: 1960년대의 단순한 줄에서 1970년대의 고리로", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "1960년대", "add": [{"id": "ax", "type": "arrow", "x": 76, "y": 392, "x2": 620, "y2": 392}, {"id": "ay", "type": "arrow", "x": 76, "y": 392, "x2": 76, "y2": 60}, {"id": "axl", "type": "text", "x": 500, "y": 420, "label": "실업률(%)", "size": 18}, {"id": "ayl", "type": "text", "x": 86, "y": 62, "label": "물가 상승률(%)", "size": 18}, {"id": "xt4", "type": "text", "x": 139.9, "y": 420, "label": "4", "tone": "gray", "size": 18}, {"id": "xt6", "type": "text", "x": 279.6, "y": 420, "label": "6", "tone": "gray", "size": 18}, {"id": "xt8", "type": "text", "x": 419.3, "y": 420, "label": "8", "tone": "gray", "size": 18}, {"id": "yt0", "type": "text", "x": 30, "y": 392, "label": "0", "tone": "gray", "size": 18}, {"id": "yt4", "type": "text", "x": 30, "y": 304.6, "label": "4", "tone": "gray", "size": 18}, {"id": "yt8", "type": "text", "x": 30, "y": 217.1, "label": "8", "tone": "gray", "size": 18}, {"id": "yt12", "type": "text", "x": 24, "y": 129.7, "label": "12", "tone": "gray", "size": 18}, {"id": "p1961", "type": "circle", "x": 334.5, "y": 368, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "l1961", "type": "text", "x": 346.5, "y": 354, "label": "1961", "tone": "blue", "size": 18}, {"id": "s1962", "type": "line", "x": 334.5, "y": 368, "x2": 257.7, "y2": 365.8, "tone": "blue"}, {"id": "p1962", "type": "circle", "x": 257.7, "y": 365.8, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1963", "type": "line", "x": 257.7, "y": 365.8, "x2": 257.7, "y2": 363.6, "tone": "blue"}, {"id": "p1963", "type": "circle", "x": 257.7, "y": 363.6, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1964", "type": "line", "x": 257.7, "y": 363.6, "x2": 229.7, "y2": 363.6, "tone": "blue"}, {"id": "p1964", "type": "circle", "x": 229.7, "y": 363.6, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1965", "type": "line", "x": 229.7, "y": 363.6, "x2": 180.8, "y2": 357, "tone": "blue"}, {"id": "p1965", "type": "circle", "x": 180.8, "y": 357, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1966", "type": "line", "x": 180.8, "y": 357, "x2": 131.9, "y2": 326.4, "tone": "blue"}, {"id": "p1966", "type": "circle", "x": 131.9, "y": 326.4, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1967", "type": "line", "x": 131.9, "y": 326.4, "x2": 131.9, "y2": 330.8, "tone": "blue"}, {"id": "p1967", "type": "circle", "x": 131.9, "y": 330.8, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1968", "type": "line", "x": 131.9, "y": 330.8, "x2": 117.9, "y2": 300.2, "tone": "blue"}, {"id": "p1968", "type": "circle", "x": 117.9, "y": 300.2, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "s1969", "type": "line", "x": 117.9, "y": 300.2, "x2": 110.9, "y2": 274, "tone": "blue"}, {"id": "p1969", "type": "circle", "x": 110.9, "y": 274, "r": 5, "tone": "blue", "fill": "solid"}, {"id": "l1969", "type": "text", "x": 88, "y": 254, "label": "1969", "tone": "blue", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 30, "label": "1961→1969 · 실업 6.7→3.5% · 물가 1.1→5.4%", "tone": "red", "size": 20}], "note": "1961년에서 1969년으로 가면서 실업률은 6.7%에서 3.5%로 내려가고 물가 상승률은 1.1%에서 5.4%로 올라가요. 점들이 ==왼쪽 위로 비스듬히 줄을 서요==. \"실업이 낮으면 물가가 높다\"는 **단순한 필립스 곡선**이에요.", "guess": {"ask": "1970~73년 점들은 1960년대 줄과 견줘 어디에 찍힐까요?", "choices": ["줄 위에", "줄보다 위쪽", "줄보다 아래쪽"], "answer": ["줄보다 위쪽"]}}, {"title": "1970~1973", "add": [{"id": "s1970", "type": "line", "x": 110.9, "y": 274, "x2": 215.7, "y2": 263, "tone": "red"}, {"id": "p1970", "type": "circle", "x": 215.7, "y": 263, "r": 5, "tone": "red", "fill": "solid"}, {"id": "s1971", "type": "line", "x": 215.7, "y": 263, "x2": 285.6, "y2": 300.2, "tone": "red"}, {"id": "p1971", "type": "circle", "x": 285.6, "y": 300.2, "r": 5, "tone": "red", "fill": "solid"}, {"id": "s1972", "type": "line", "x": 285.6, "y": 300.2, "x2": 257.7, "y2": 319.9, "tone": "red"}, {"id": "p1972", "type": "circle", "x": 257.7, "y": 319.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "s1973", "type": "line", "x": 257.7, "y": 319.9, "x2": 208.7, "y2": 256.5, "tone": "red"}, {"id": "p1973", "type": "circle", "x": 208.7, "y": 256.5, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1973", "type": "text", "x": 150.7, "y": 252.5, "label": "1973", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 30, "label": "1973년 · 실업 4.9% · 물가 6.2%", "tone": "red", "size": 20}], "note": "1973년 실업률 4.9%는 1965년(4.5%)과 비슷한데, 물가 상승률은 1.6%가 아니라 **6.2%**예요. 점이 1960년대 줄보다 ==위쪽에== 찍혀요.", "guess": {"ask": "1975년 실업률은 8.5%예요. 물가 상승률은?", "choices": ["1% 안팎", "5% 안팎", "9% 안팎"], "answer": ["9% 안팎"]}}, {"title": "1974~1975: 1차 석유 파동", "add": [{"id": "s1970", "type": "line", "x": 110.9, "y": 274, "x2": 215.7, "y2": 263, "tone": "ink"}, {"id": "p1970", "type": "circle", "x": 215.7, "y": 263, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "s1971", "type": "line", "x": 215.7, "y": 263, "x2": 285.6, "y2": 300.2, "tone": "ink"}, {"id": "p1971", "type": "circle", "x": 285.6, "y": 300.2, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "s1972", "type": "line", "x": 285.6, "y": 300.2, "x2": 257.7, "y2": 319.9, "tone": "ink"}, {"id": "p1972", "type": "circle", "x": 257.7, "y": 319.9, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "s1973", "type": "line", "x": 257.7, "y": 319.9, "x2": 208.7, "y2": 256.5, "tone": "ink"}, {"id": "p1973", "type": "circle", "x": 208.7, "y": 256.5, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "l1973", "type": "text", "x": 150.7, "y": 252.5, "label": "1973", "tone": "ink", "size": 18}, {"id": "s1974", "type": "line", "x": 208.7, "y": 256.5, "x2": 257.7, "y2": 151.6, "tone": "red"}, {"id": "p1974", "type": "circle", "x": 257.7, "y": 151.6, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1974", "type": "text", "x": 193.7, "y": 145.6, "label": "1974", "tone": "red", "size": 18}, {"id": "s1975", "type": "line", "x": 257.7, "y": 151.6, "x2": 460.3, "y2": 190.9, "tone": "red"}, {"id": "p1975", "type": "circle", "x": 460.3, "y": 190.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1975", "type": "text", "x": 472.3, "y": 176.9, "label": "1975", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 30, "label": "1975년 · 실업 8.5% · 물가 9.2%", "tone": "red", "size": 20}], "note": "1974년 물가 11.0%, 1975년엔 실업 **8.5%**에 물가 **9.2%**예요. 실업이 6.7%였던 1961년 물가가 1.1%였던 걸 떠올리면, ==둘 다 높은== 스태그플레이션이에요."}, {"title": "1976~1978", "add": [{"id": "s1974", "type": "line", "x": 208.7, "y": 256.5, "x2": 257.7, "y2": 151.6, "tone": "ink"}, {"id": "p1974", "type": "circle", "x": 257.7, "y": 151.6, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "l1974", "type": "text", "x": 193.7, "y": 145.6, "label": "1974", "tone": "ink", "size": 18}, {"id": "s1975", "type": "line", "x": 257.7, "y": 151.6, "x2": 460.3, "y2": 190.9, "tone": "ink"}, {"id": "p1975", "type": "circle", "x": 460.3, "y": 190.9, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "l1975", "type": "text", "x": 472.3, "y": 176.9, "label": "1975", "tone": "ink", "size": 18}, {"id": "s1976", "type": "line", "x": 460.3, "y": 190.9, "x2": 404.4, "y2": 265.2, "tone": "red"}, {"id": "p1976", "type": "circle", "x": 404.4, "y": 265.2, "r": 5, "tone": "red", "fill": "solid"}, {"id": "s1977", "type": "line", "x": 404.4, "y": 265.2, "x2": 362.5, "y2": 249.9, "tone": "red"}, {"id": "p1977", "type": "circle", "x": 362.5, "y": 249.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "s1978", "type": "line", "x": 362.5, "y": 249.9, "x2": 292.6, "y2": 225.9, "tone": "red"}, {"id": "p1978", "type": "circle", "x": 292.6, "y": 225.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "st", "type": "text", "x": 24, "y": 30, "label": "1978년 · 실업 6.1% · 물가 7.6%", "tone": "red", "size": 20}], "note": "1976~78년에는 실업이 7.7% → 6.1%로 내려가는 동안 물가가 5.8% → 7.6%로 다시 올라가요. 내려가는 모양은 비슷하지만 ==훨씬 높은 곳에서== 움직여요.", "guess": {"ask": "1979~80년 물가 상승률은?", "choices": ["내려가요", "더 올라가요"], "answer": ["더 올라가요"]}}, {"title": "1979~1980: 2차 석유 파동", "add": [{"id": "s1976", "type": "line", "x": 460.3, "y": 190.9, "x2": 404.4, "y2": 265.2, "tone": "ink"}, {"id": "p1976", "type": "circle", "x": 404.4, "y": 265.2, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "s1977", "type": "line", "x": 404.4, "y": 265.2, "x2": 362.5, "y2": 249.9, "tone": "ink"}, {"id": "p1977", "type": "circle", "x": 362.5, "y": 249.9, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "s1978", "type": "line", "x": 362.5, "y": 249.9, "x2": 292.6, "y2": 225.9, "tone": "ink"}, {"id": "p1978", "type": "circle", "x": 292.6, "y": 225.9, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "s1979", "type": "line", "x": 292.6, "y": 225.9, "x2": 278.6, "y2": 147.2, "tone": "red"}, {"id": "p1979", "type": "circle", "x": 278.6, "y": 147.2, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1979", "type": "text", "x": 250.6, "y": 121.2, "label": "1979", "tone": "red", "size": 18}, {"id": "s1980", "type": "line", "x": 278.6, "y": 147.2, "x2": 369.4, "y2": 96.9, "tone": "red"}, {"id": "p1980", "type": "circle", "x": 369.4, "y": 96.9, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1980", "type": "text", "x": 381.4, "y": 92.9, "label": "1980", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 30, "label": "1980년 · 실업 7.2% · 물가 13.5%", "tone": "red", "size": 20}], "note": "1979년 물가 11.2%, 1980년엔 **13.5%**예요. 실업도 7.2%로 올라요. 두 번째 고리가 ==첫 번째보다 더 높이== 올라가요.", "guess": {"ask": "실질 금리를 +6%로 올린 1981~83년, 점은 어느 쪽으로?", "choices": ["왼쪽 위", "오른쪽 아래", "제자리"], "answer": ["오른쪽 아래"]}}, {"title": "1981~1983: 볼커의 긴축", "add": [{"id": "s1979", "type": "line", "x": 292.6, "y": 225.9, "x2": 278.6, "y2": 147.2, "tone": "ink"}, {"id": "p1979", "type": "circle", "x": 278.6, "y": 147.2, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "l1979", "type": "text", "x": 250.6, "y": 121.2, "label": "1979", "tone": "ink", "size": 18}, {"id": "s1980", "type": "line", "x": 278.6, "y": 147.2, "x2": 369.4, "y2": 96.9, "tone": "ink"}, {"id": "p1980", "type": "circle", "x": 369.4, "y": 96.9, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "l1980", "type": "text", "x": 381.4, "y": 92.9, "label": "1980", "tone": "ink", "size": 18}, {"id": "s1981", "type": "line", "x": 369.4, "y": 96.9, "x2": 397.4, "y2": 164.7, "tone": "red"}, {"id": "p1981", "type": "circle", "x": 397.4, "y": 164.7, "r": 5, "tone": "red", "fill": "solid"}, {"id": "s1982", "type": "line", "x": 397.4, "y": 164.7, "x2": 544.1, "y2": 256.5, "tone": "red"}, {"id": "p1982", "type": "circle", "x": 544.1, "y": 256.5, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1982", "type": "text", "x": 556.1, "y": 244.5, "label": "1982", "tone": "red", "size": 18}, {"id": "s1983", "type": "line", "x": 544.1, "y": 256.5, "x2": 537.1, "y2": 322.1, "tone": "red"}, {"id": "p1983", "type": "circle", "x": 537.1, "y": 322.1, "r": 5, "tone": "red", "fill": "solid"}, {"id": "l1983", "type": "text", "x": 479.1, "y": 326.1, "label": "1983", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 30, "label": "1983년 · 실업 9.6% · 물가 3.2%", "tone": "red", "size": 20}], "note": "볼커의 연준이 실질 금리를 +6% 안팎으로 올리자 1982년 실업이 **9.7%**까지 오르고, 1983년 물가는 ==3.2%==로 내려와요. 점이 오른쪽 아래로 크게 움직였어요."}, {"title": "정리", "add": [{"id": "s1981", "type": "line", "x": 369.4, "y": 96.9, "x2": 397.4, "y2": 164.7, "tone": "ink"}, {"id": "p1981", "type": "circle", "x": 397.4, "y": 164.7, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "s1982", "type": "line", "x": 397.4, "y": 164.7, "x2": 544.1, "y2": 256.5, "tone": "ink"}, {"id": "p1982", "type": "circle", "x": 544.1, "y": 256.5, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "l1982", "type": "text", "x": 556.1, "y": 244.5, "label": "1982", "tone": "ink", "size": 18}, {"id": "s1983", "type": "line", "x": 544.1, "y": 256.5, "x2": 537.1, "y2": 322.1, "tone": "ink"}, {"id": "p1983", "type": "circle", "x": 537.1, "y": 322.1, "r": 5, "tone": "ink", "fill": "solid"}, {"id": "l1983", "type": "text", "x": 479.1, "y": 326.1, "label": "1983", "tone": "ink", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 30, "label": "1960년대(파랑)와 1970~83년(검정)", "size": 20}], "note": "1960년대 점들은 한 줄 위에 있었지만, 1970년대 점들은 그 줄에 머물지 않고 ==고리를 그리며 위로 올라갔다가== 큰 실업을 치르고서야 내려왔어요. 기대 인플레이션이 곡선 자체를 옮긴다는 설명이 필립스 곡선 페이지로 이어져요."}]}
```
:::

## 왜 이렇게 돼요?

1. 공급 충격은 같은 양을 만드는 비용을 올려요. 기업은 값을 올리고, 비싸진 값에 덜 팔리니 생산을 줄여요. 그래서 물가와 실업이 **함께** 나빠져요.
2. 금리는 수요를 움직이는 도구예요. 수요를 줄이면 물가는 내려가지만 생산도 더 줄고, 늘리면 반대예요. 공급 쪽 원인은 직접 없애지 못해요.
3. 그래서 핵심은 2차 효과예요. 사람들이 "물가가 계속 오를 거야"라고 믿고 임금과 값을 미리 올리기 시작하면, 유가가 가라앉아도 물가가 스스로 굴러가요. 1970년대 후반의 높은 물가를 이렇게 굳어진 기대로 설명하는 해석이 많아요.

## 이 설명이 깔고 있는 가정

::: assume
- **가정**: 장난감 모형은 수요와 공급을 직선 두 개로 줄였고, 충격 크기 10과 정책 크기 6은 설명용이에요. 실제로는 기대 물가가 총공급 선을 계속 옮겨서 한 번 움직이고 끝나지 않아요.
- **데이터와 맞나요?**: 1974~75년과 1979~80년에 실업과 물가가 함께 높았던 건 공급 충격 그림과 맞아요. Blinder와 Rudd(2013)는 1970년대 두 번의 큰 물가 상승이 유가·식료품 값 충격과 가격 통제 해제 같은 사건으로 상당 부분 설명된다고 다시 주장했어요.
- **다른 설명**: 연준 역사 자료 "The Great Inflation: 1965–1982"는 돈이 지나치게 늘도록 둔 정책을 뿌리로 꼽아요. 물가를 조금 더 받아들이면 실업을 영구히 낮출 수 있다고 잘못 믿었고, 유가 충격에도 돈을 더 풀어 물가만 올렸다는 해석이에요. 그림 2에서도 석유 파동 전인 1969~1970년에 이미 물가가 5%를 넘었고, 표에서는 정책금리가 물가보다 낮은 해가 많아요.
- 두 설명은 함께 갈 수 있어요. 충격이 방아쇠를 당기고, 느슨한 정책과 풀린 기대가 그걸 오래가는 인플레이션으로 바꿨다는 거죠. 볼커 시기 높은 실질 금리 뒤에 물가가 내려간 건 기대 설명과 맞지만, 같은 시기 유가 하락도 있었어요.
:::

## 이럴 땐 조심해요

- **모든 고물가·저성장이 같은 원인은 아니에요**: 2021~2022년 세계 물가 상승에는 에너지 값 급등과 공급망 차질에 더해 강한 수요(재정 지출, 억눌렸던 소비)도 있었어요. 수요 쪽 몫이 클수록 금리 인상의 대가는 작아져요.
- **잠깐 지나가는 충격**: 유가 급등이 짧게 끝나고 기대가 안정돼 있으면 물가가 스스로 돌아올 수 있어요. 이때 급하게 죄면 실업만 괜히 늘 수 있어요.
- **말을 느슨하게 쓰는 경우**: 성장률이 조금 낮고 물가가 조금 높을 때도 스태그플레이션이라 부르는 기사가 많아요. 1970년대처럼 실업 급증과 두 자릿수 물가가 함께 온 경우와 구분해야 해요.

## 스스로 확인해 봐요

::: check
장난감 모형에서 공급 충격 뒤 금리를 올리면 생산 92, 물가 102가 돼요. 이게 왜 "물가는 잡았지만 대가를 치렀다"는 뜻인지 내 말로 설명해 보세요.

물가는 105가 아니라 102로 덜 올랐지만, 생산이 95에서 92로 더 줄어 실업이 늘었어요. 수요를 줄이는 도구로는 공급 충격의 비용을 없애지 못하고 물가와 생산 사이에서 나눌 뿐이에요.
:::

::: check
수요 충격과 공급 충격을 생산과 물가가 움직이는 방향으로 구분해 보세요.

수요 충격은 생산과 물가를 같은 방향으로 움직여요(수요가 늘면 둘 다 늘어요). 공급 충격은 반대 방향이에요(비용이 오르면 생산은 줄고 물가는 올라요).
:::

::: check
1975년 표를 보면 정책금리 5.8%, 물가 상승률 9.2%예요. 이때 정책은 긴축이었을까요?

실질 금리가 약 −3.4%포인트로 음수라서, 돈을 빌려 쓰는 게 실질적으로 이득인 완화 상태였어요. 명목 금리만 보면 높아 보여도 물가를 빼면 긴축이 아니었어요.
:::

::: check
안 보고 다시 그려 보기: 종이에 총수요 선과 총공급 선을 하나씩 긋고, 유가 충격 뒤 총공급 선을 옮겨 보세요. 만나는 점이 어느 쪽으로 움직이나요?

총공급 선이 위로(같은 생산에 더 높은 값) 옮겨 가서, 만나는 점은 왼쪽 위로 가요. 생산은 줄고 물가는 올라요.
:::
