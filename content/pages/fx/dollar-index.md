---
{
  "title": "달러 인덱스",
  "titleEn": "U.S. Dollar Index (DXY)",
  "summary": "달러 값을 여섯 선진국 통화에 대해 가중 기하 평균한 지수예요. 원화는 없어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["fx","dxy","index","usd"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-12-01",
  "links": [
    {"to":"fx/fx-quote","kind":"builds_on","reason":"원/달러 숫자 하나로는 달러가 강해진 건지 원화가 약해진 건지 가를 수 없어요. 달러 인덱스는 달러 쪽 움직임만 따로 재서 그 둘을 나눌 단서를 줘요."},
    {"to":"stocks/index-etf","kind":"builds_on","reason":"주가 지수처럼 달러 인덱스도 여러 가격을 정해진 가중치로 묶어 한 숫자로 만들어요. 다만 더하는 대신 가중치만큼 거듭제곱해 곱하는 기하 평균을 써요."},
    {"to":"fx/risk-off-dollar","kind":"then","reason":"위기 때 달러 인덱스가 오르는 현상이 안전자산 달러 이야기의 주된 증거로 쓰여요. 무엇이 달러를 한꺼번에 끌어올리는지 위험 회피 페이지에서 봐요."},
    {"to":"data-db/correlation-causation","kind":"related","reason":"달러 인덱스와 원/달러가 함께 오르는 날이 많다는 상관만으로는 무엇이 무엇을 움직였는지 알 수 없어요. 상관과 인과를 가르는 눈으로 원화만의 요인을 따로 봐야 해요."}
  ],
  "sources": [
    {"title":"ICE FX Indexes Methodology (v3.0) — §5 Calculation, §6.2 Currency selections and weightings","url":"https://www.nyse.com/publicdocs/nyse/indices/ICE_FX_Indexes_Methodology.pdf","publisher":"ICE Data Indices","kind":"official","accessed":"2026-12-21"},
    {"title":"Foreign Exchange Rates (H.10) — Currency weights for the broad dollar index","url":"https://www.federalreserve.gov/releases/h10/weights/","publisher":"Board of Governors of the Federal Reserve System","kind":"data","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

원/달러가 1,400원에서 1,470원이 됐어요. 이 5%는 "원화만 약해진 것"일까요, "달러가 모든 통화에 대해 강해진 것"일까요?

답에 따라 해석이 달라져요. 원화만의 문제라면 한국 쪽 원인을 찾아야 하고, 달러 전반의 강세라면 미국 금리나 세계적인 위험 회피를 봐야 해요. 달러 인덱스는 달러 쪽 움직임을 숫자 하나로 보여 줘서 이 구분의 출발점이 돼요.

## 이름부터 알고 가요

- **달러 인덱스(ICE U.S. Dollar Index, DXY)**: 미국 달러의 값을 유로·엔·파운드·캐나다 달러·스웨덴 크로나·스위스 프랑, 여섯 통화에 대해 **가중 기하 평균**한 지수예요. 1973년 3월을 100으로 둬요. 숫자가 오르면 달러 강세예요.
- **가중치(Weight)**: 유로 57.6%, 엔 13.6%, 파운드 11.9%, 캐나다 달러 9.1%, 크로나 4.2%, 스위스 프랑 3.6%예요. ICE 문서는 이 가중치가 처음 만든 뒤로 바뀌지 않았다고 적어요.
- **기하 평균(Geometric Mean)**: 값들을 더하지 않고 곱해서 내는 평균이에요. 여기서는 각 환율을 가중치만큼 거듭제곱해 곱하고, 상수 50.14348112를 곱해요.
- **광의 달러 지수(Nominal Broad Dollar Index)**: 미국 연방준비제도(Federal Reserve, 연준)가 교역 비중으로 만든 더 넓은 달러 지수예요. 원화도 들어 있고, 2026년 원화 가중치는 3.621%예요(연준 H.10 가중치 표).

비유하면 달러의 '반 평균 점수'예요. 다만 반에 학생이 여섯 명뿐이고, 유로라는 학생 한 명의 점수가 절반 넘게 반영돼요.

## 한 칸씩 따라가 봐요

여섯 환율은 모두 **지어낸 값**이에요. 각 환율은 "1달러로 그 통화를 몇 단위 사나"로 적어요. 처음엔 유로 1/1.10, 엔 150, 파운드 1/1.30, 캐나다 달러 1.38, 크로나 10.5, 스위스 프랑 0.88이에요. 여기서 한 통화씩 달러에 대해 5% 약해지게 해 볼게요.

::: sketch
```json
{"caption": "달러 인덱스의 여섯 가중치는 합이 100%예요. 한 통화씩 5% 약해지게 하면 지수가 얼마나 움직일까요?", "kind": "frames", "width": 640, "height": 410, "frames": [{"title": "가중치 쌓기", "add": [{"id": "h0", "type": "text", "x": 30, "y": 44, "label": "통화", "tone": "mute", "size": 18}, {"id": "h1", "type": "text", "x": 170, "y": 44, "label": "가중치", "tone": "mute", "size": 18}, {"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "유로", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "엔", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "size": 18}, {"id": "nGBP", "type": "text", "x": 30, "y": 170, "label": "파운드", "size": 19}, {"id": "bGBP", "type": "box", "x": 170, "y": 158, "w": 54.7, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wGBP", "type": "text", "x": 232.7, "y": 170, "label": "11.9%", "size": 18}, {"id": "nCAD", "type": "text", "x": 30, "y": 208, "label": "캐나다 달러", "size": 19}, {"id": "bCAD", "type": "box", "x": 170, "y": 196, "w": 41.9, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wCAD", "type": "text", "x": 219.9, "y": 208, "label": "9.1%", "size": 18}, {"id": "nSEK", "type": "text", "x": 30, "y": 246, "label": "크로나", "size": 19}, {"id": "bSEK", "type": "box", "x": 170, "y": 234, "w": 19.3, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wSEK", "type": "text", "x": 197.3, "y": 246, "label": "4.2%", "size": 18}, {"id": "nCHF", "type": "text", "x": 30, "y": 284, "label": "스위스 프랑", "size": 19}, {"id": "bCHF", "type": "box", "x": 170, "y": 272, "w": 16.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wCHF", "type": "text", "x": 194.6, "y": 284, "label": "3.6%", "size": 18}, {"id": "sep", "type": "line", "x": 20, "y": 320, "x2": 620, "y2": 320, "tone": "mute"}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "가중치를 다 더하면 100.0%", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "유로 하나가 절반이 넘어요", "size": 22}], "note": "DXY는 여섯 통화로 만들어요. 가중치는 유로 57.6, 엔 13.6, 파운드 11.9, 캐나다 달러 9.1, 크로나 4.2, 스위스 프랑 3.6%이고, 더하면 ==100.0%==예요. **유로 하나가 절반이 넘어요.**"}, {"title": "출발: DXY 102.89", "add": [{"id": "h2", "type": "text", "x": 520, "y": 44, "label": "1달러당", "tone": "mute", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9091", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "150.00", "size": 18}, {"id": "rGBP", "type": "text", "x": 520, "y": 170, "label": "0.7692", "size": 18}, {"id": "rCAD", "type": "text", "x": 520, "y": 208, "label": "1.3800", "size": 18}, {"id": "rSEK", "type": "text", "x": 520, "y": 246, "label": "10.50", "size": 18}, {"id": "rCHF", "type": "text", "x": 520, "y": 284, "label": "0.8800", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "DXY = 50.14348112 × (환율 ^ 가중치)의 곱", "tone": "blue", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "= 102.89", "tone": "blue", "size": 22}], "note": "오른쪽 숫자는 지어낸 '1달러당 그 통화' 환율이에요. 상수에 각 환율의 가중치 제곱을 모두 곱하면 출발점 ==DXY 102.89==가 나와요.", "guess": {"ask": "유로만 달러에 5% 약해지면 DXY는?", "choices": ["+0.18%", "+2.85%", "+5.00%"], "answer": ["+2.85%"]}}, {"title": "유로만 5% 약세", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "유로", "tone": "red", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "tone": "red", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9545", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "1.05 ^ 0.576 = 1.0285", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 105.82 (+2.85%)", "tone": "red", "size": 22}], "note": "유로만 달러에 대해 5% 약해져요. 1달러로 유로를 5% 더 사니까 **0.9091 → 0.9545**예요. 지수는 1.05의 0.576제곱만큼, ==+2.85%== 올라요.", "guess": {"ask": "같은 5%가 엔에서만 일어나면?", "choices": ["+0.67%", "+2.85%", "+5.00%"], "answer": ["+0.67%"]}}, {"title": "엔만 5% 약세", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "유로", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9091", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "엔", "tone": "red", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "tone": "red", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "157.50", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "1.05 ^ 0.136 = 1.0067", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 103.58 (+0.67%)", "tone": "red", "size": 22}], "note": "이번엔 엔만 5% 약해져요(150 → 157.5). 가중치가 13.6%라 지수는 ==+0.67%==만 올라요. 같은 5%인데 유로의 4분의 1도 안 돼요."}, {"title": "스위스 프랑만 5% 약세", "add": [{"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "엔", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "blue", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "150.00", "size": 18}, {"id": "nCHF", "type": "text", "x": 30, "y": 284, "label": "스위스 프랑", "tone": "red", "size": 19}, {"id": "bCHF", "type": "box", "x": 170, "y": 272, "w": 16.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wCHF", "type": "text", "x": 194.6, "y": 284, "label": "3.6%", "tone": "red", "size": 18}, {"id": "rCHF", "type": "text", "x": 520, "y": 284, "label": "0.9240", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "1.05 ^ 0.036 = 1.0018", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 103.07 (+0.18%)", "tone": "red", "size": 22}], "note": "스위스 프랑만 5% 약해지면 가중치 3.6%라 **+0.18%**예요. 가중치가 곧 그 통화에 대한 지수의 민감도예요.", "guess": {"ask": "여섯 통화가 모두 5% 약해지면?", "choices": ["+2.85%", "+5.00%", "+30.00%"], "answer": ["+5.00%"]}}, {"title": "여섯 통화 모두 5%", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "유로", "tone": "red", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "tone": "red", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9545", "tone": "red", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "엔", "tone": "red", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "tone": "red", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "157.50", "tone": "red", "size": 18}, {"id": "nGBP", "type": "text", "x": 30, "y": 170, "label": "파운드", "tone": "red", "size": 19}, {"id": "bGBP", "type": "box", "x": 170, "y": 158, "w": 54.7, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wGBP", "type": "text", "x": 232.7, "y": 170, "label": "11.9%", "tone": "red", "size": 18}, {"id": "rGBP", "type": "text", "x": 520, "y": 170, "label": "0.8077", "tone": "red", "size": 18}, {"id": "nCAD", "type": "text", "x": 30, "y": 208, "label": "캐나다 달러", "tone": "red", "size": 19}, {"id": "bCAD", "type": "box", "x": 170, "y": 196, "w": 41.9, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wCAD", "type": "text", "x": 219.9, "y": 208, "label": "9.1%", "tone": "red", "size": 18}, {"id": "rCAD", "type": "text", "x": 520, "y": 208, "label": "1.4490", "tone": "red", "size": 18}, {"id": "nSEK", "type": "text", "x": 30, "y": 246, "label": "크로나", "tone": "red", "size": 19}, {"id": "bSEK", "type": "box", "x": 170, "y": 234, "w": 19.3, "h": 24, "tone": "red", "fill": "hachure"}, {"id": "wSEK", "type": "text", "x": 197.3, "y": 246, "label": "4.2%", "tone": "red", "size": 18}, {"id": "rSEK", "type": "text", "x": 520, "y": 246, "label": "11.03", "tone": "red", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "가중치 합이 1이라 1.05 ^ 1 = 1.05", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "DXY 108.04 (+5.00%)", "tone": "red", "size": 22}], "note": "여섯 통화가 모두 5% 약해지면 가중치 합이 100%라서 지수도 정확히 ==+5.00%==예요. 달러가 '전반적으로' 강해진 경우예요.", "guess": {"ask": "원/달러 +5%, DXY +3%면 원화만의 몫은 약?", "choices": ["+1.94%", "+5.00%", "+8.15%"], "answer": ["+1.94%"]}}, {"title": "원화 고유 몫", "add": [{"id": "nEUR", "type": "text", "x": 30, "y": 94, "label": "유로", "tone": "gray", "size": 19}, {"id": "bEUR", "type": "box", "x": 170, "y": 82, "w": 265, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wEUR", "type": "text", "x": 443, "y": 94, "label": "57.6%", "tone": "gray", "size": 18}, {"id": "rEUR", "type": "text", "x": 520, "y": 94, "label": "0.9091", "tone": "gray", "size": 18}, {"id": "nJPY", "type": "text", "x": 30, "y": 132, "label": "엔", "tone": "gray", "size": 19}, {"id": "bJPY", "type": "box", "x": 170, "y": 120, "w": 62.6, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wJPY", "type": "text", "x": 240.6, "y": 132, "label": "13.6%", "tone": "gray", "size": 18}, {"id": "rJPY", "type": "text", "x": 520, "y": 132, "label": "150.00", "tone": "gray", "size": 18}, {"id": "nGBP", "type": "text", "x": 30, "y": 170, "label": "파운드", "tone": "gray", "size": 19}, {"id": "bGBP", "type": "box", "x": 170, "y": 158, "w": 54.7, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wGBP", "type": "text", "x": 232.7, "y": 170, "label": "11.9%", "tone": "gray", "size": 18}, {"id": "rGBP", "type": "text", "x": 520, "y": 170, "label": "0.7692", "tone": "gray", "size": 18}, {"id": "nCAD", "type": "text", "x": 30, "y": 208, "label": "캐나다 달러", "tone": "gray", "size": 19}, {"id": "bCAD", "type": "box", "x": 170, "y": 196, "w": 41.9, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wCAD", "type": "text", "x": 219.9, "y": 208, "label": "9.1%", "tone": "gray", "size": 18}, {"id": "rCAD", "type": "text", "x": 520, "y": 208, "label": "1.3800", "tone": "gray", "size": 18}, {"id": "nSEK", "type": "text", "x": 30, "y": 246, "label": "크로나", "tone": "gray", "size": 19}, {"id": "bSEK", "type": "box", "x": 170, "y": 234, "w": 19.3, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wSEK", "type": "text", "x": 197.3, "y": 246, "label": "4.2%", "tone": "gray", "size": 18}, {"id": "rSEK", "type": "text", "x": 520, "y": 246, "label": "10.50", "tone": "gray", "size": 18}, {"id": "nCHF", "type": "text", "x": 30, "y": 284, "label": "스위스 프랑", "tone": "gray", "size": 19}, {"id": "bCHF", "type": "box", "x": 170, "y": 272, "w": 16.6, "h": 24, "tone": "gray", "fill": "hachure"}, {"id": "wCHF", "type": "text", "x": 194.6, "y": 284, "label": "3.6%", "tone": "gray", "size": 18}, {"id": "rCHF", "type": "text", "x": 520, "y": 284, "label": "0.8800", "tone": "gray", "size": 18}, {"id": "bt1", "type": "text", "x": 30, "y": 348, "label": "원/달러 +5%, 같은 기간 DXY +3%(지어낸 값)", "tone": "red", "size": 19}, {"id": "bt2", "type": "text", "x": 30, "y": 386, "label": "원화 고유 몫 ≈ 1.05 ÷ 1.03 − 1 = +1.94%", "tone": "red", "size": 22}], "note": "원화는 여섯 통화에 없어요. 같은 기간 원/달러가 5%, DXY가 3% 올랐다면 '원화 쪽 요인'의 후보는 1.05 ÷ 1.03 − 1 ≈ **+1.94%**. 어디까지나 근사예요."}]}
```
:::

막대 길이가 가중치이고, 오른쪽 숫자가 "1달러당 그 통화" 환율이에요. 빨간 줄이 이번 단계에서 바뀐 통화이고, 맨 아래가 그때의 DXY예요.

```python
C = 50.14348112                      # ICE가 공개한 상수
W = {"EUR": 0.576, "JPY": 0.136, "GBP": 0.119, "CAD": 0.091, "SEK": 0.042, "CHF": 0.036}
# 1달러가 외국 돈 몇 단위인가(외화/달러). 모두 지어낸 값
per_usd = {"EUR": 1 / 1.10, "JPY": 150.0, "GBP": 1 / 1.30, "CAD": 1.38, "SEK": 10.5, "CHF": 0.88}

def dxy(r):
    v = C
    for k, w in W.items():
        v *= r[k] ** w                 # 가중 기하 평균
    return v

base = dxy(per_usd)
print(f"처음 DXY: {base:.2f}")
for k in ("EUR", "JPY", "CHF"):
    r = dict(per_usd); r[k] *= 1.05      # 그 통화만 달러에 대해 5% 약해짐(1달러로 5% 더 삼)
    print(f"{k}만 5% 약세: DXY {dxy(r):.2f} ({dxy(r)/base-1:+.2%})")
r = {k: v * 1.05 for k, v in per_usd.items()}
print(f"여섯 통화 모두 5% 약세: DXY {dxy(r):.2f} ({dxy(r)/base-1:+.2%})")
# 원/달러 변화를 '달러 전반'과 '원화 고유'로 나눠 보기 (지어낸 값)
dxy_chg, usdkrw_chg = 0.03, 0.05
print(f"원화 고유 몫 ≈ {(1+usdkrw_chg)/(1+dxy_chg)-1:+.2%}")
```

실행 결과

```text
처음 DXY: 102.89
EUR만 5% 약세: DXY 105.82 (+2.85%)
JPY만 5% 약세: DXY 103.58 (+0.67%)
CHF만 5% 약세: DXY 103.07 (+0.18%)
여섯 통화 모두 5% 약세: DXY 108.04 (+5.00%)
원화 고유 몫 ≈ +1.94%
```

같은 5% 약세인데 유로는 +2.85%, 스위스 프랑은 +0.18%만 움직였어요. 가중치가 그대로 지수의 민감도가 되기 때문이에요.

## 왜 이렇게 돼요?

1. 기하 평균에서는 환율이 1.05배가 되면 지수는 1.05의 '가중치 제곱'배가 돼요. 유로는 1.05^0.576 ≈ 1.0285라서 +2.85%예요.
2. 곱으로 묶으니 환율의 단위 크기(엔은 150, 프랑은 0.88)가 결과를 흔들지 않아요. 각 통화의 **변화율**만 가중치만큼 반영돼요.
3. 가중치를 다 더하면 100%라서, 여섯 통화가 똑같이 5% 움직이면 지수도 정확히 5% 움직여요.

## 이 설명이 깔고 있는 가정

::: assume
원/달러 변화를 DXY로 나눠 '원화 고유 몫'을 구하는 건, DXY가 '달러 전반'을 대표한다고 가정하는 거예요. 실제로는 원화가 위안화나 다른 아시아 통화와 함께 움직이는 몫도 남은 부분에 섞여요.
:::

- **데이터로 확인하려면**: 이 페이지는 실제 기간으로 나눗셈을 검증하지 않았어요. 원화가 들어 있는 연준 광의 달러 지수(원화 가중치 3.621%)나 국제결제은행(BIS) 실효환율로 다시 견줘 보는 편이 나아요.
- **다른 설명**: 원/달러가 DXY보다 많이 올랐다면 원화만의 약점일 수도 있지만, 원화와 함께 움직이는 아시아 통화 전체가 약해진 결과일 수도 있어요. DXY에는 그 통화들이 없어서 둘을 가를 수 없어요.

## 이럴 땐 조심해요

- **사실상 '유로 대비 달러'에 가까워요.** 유로 비중이 57.6%라 유로가 흔들리면 지수가 크게 움직여요. 원화, 위안화, 멕시코 페소 같은 지금의 주요 교역 통화는 들어 있지 않아요.
- **1973년 가중치예요.** ICE 문서에 따르면 DXY 가중치는 만든 뒤 바뀌지 않았어요. 오늘의 미국 교역 구조와는 차이가 커요.
- **지수 값 자체는 의미가 없어요.** 100, 105 같은 숫자는 1973년 3월 대비 비율일 뿐이에요. 변화율로 읽어야 해요.

## 스스로 확인해 봐요

::: check
유로가 달러에 대해 10% 약해지고 나머지는 그대로면, DXY는 대략 몇 % 오를까요?

1.10의 0.576제곱 ≈ 1.0564라서 약 5.6% 올라요.
:::

::: check
원/달러가 3% 올랐는데 같은 기간 DXY가 6% 올랐다면, 원화는 다른 통화들보다 강했을까요, 약했을까요?

상대적으로 강했어요. 달러가 여섯 통화에 6% 강해지는 동안 원화에는 3%만 강해졌으니, 원화는 그 통화들보다 덜 약해졌어요.
:::

::: check
안 보고 다시 만들어 보기: 가중치 사전과 '1달러당 외화' 사전을 받아 DXY를 계산하는 함수를 써 보세요. 왜 더하지 않고 곱할까요?

상수 50.14348112에, 각 통화의 환율을 가중치만큼 거듭제곱한 값(`환율 ** 가중치`)을 모두 곱하면 돼요. 곱으로 만들면 각 통화의 변화율이 가중치만큼 지수 변화율에 반영돼서, 환율 단위의 크기(엔은 150, 프랑은 0.88)가 결과를 왜곡하지 않아요.
:::
