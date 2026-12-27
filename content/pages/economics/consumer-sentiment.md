---
{
  "title": "소비자심리지수",
  "titleEn": "Consumer Sentiment Index · CCSI",
  "summary": "가계에 살림과 경기를 물어 만든 숫자예요. 지갑이 열리기 전에 마음이 먼저 움직이는지 봐요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["consumer-sentiment","survey","indicators"],
  "asOf": "2026-12-28",
  "reviewAfter": "2027-06-30",
  "links": [
    {"to":"economics/inflation-cpi","kind":"contrasts","reason":"이름이 비슷해서 헷갈리기 쉬워요. 소비자물가지수는 실제 가격표를 모아 재고, 소비자심리지수는 사람들의 생각을 물어서 재요."},
    {"to":"economics/leading-indicators","kind":"builds_on","reason":"소비를 줄이기로 마음먹는 일은 실제 매출이 줄기 전에 일어나요. 그래서 심리 지표를 경기보다 먼저 움직이는 지표 쪽에 둬요."},
    {"to":"economics/data-releases","kind":"then","reason":"심리지수도 매달 정해진 날 발표되는 지표예요. 시장이 숫자 자체가 아니라 예상과의 차이에 움직이는 규칙이 여기에도 똑같이 적용돼요."},
    {"to":"stocks/behavioral-finance","kind":"related","reason":"사람들의 느낌은 최근에 겪은 일에 크게 끌려가요. 주가가 내린 달에 살림 전망까지 어둡게 답하는 것도 같은 버릇이에요."}
  ],
  "sources": [
    {"title":"2026년 9월 소비자동향조사 결과 (부록: 소비자동향지수 산식, 소비자심리지수 개요)","url":"https://eiec.kdi.re.kr/policy/materialView.do?num=287364","publisher":"한국은행 (KDI 경제정보센터 게시)","kind":"official","accessed":"2026-12-28"},
    {"title":"12월 소비자동향조사 결과 보도 (2026-12-24)","url":"https://www.khan.co.kr/article/202612240814001","publisher":"경향신문","kind":"article","accessed":"2026-12-28"},
    {"title":"James A. Wilcox, Consumer Sentiment and Consumer Spending (FRBSF Economic Letter, 2008)","url":"https://www.frbsf.org/research-and-insights/publications/economic-letter/2008/06/consumer-sentiment-spending/","publisher":"Federal Reserve Bank of San Francisco","kind":"article","accessed":"2026-12-28"},
    {"title":"Index Calculations: Index of Consumer Sentiment","url":"https://www.fedprimerate.com/docs/Consumer-Sentiment/Index-of-Consumer-Sentiment-Five-Survey-Questions.pdf","publisher":"Surveys of Consumers, University of Michigan","kind":"official","accessed":"2026-12-28"}
  ]
}
---
## 왜 필요해요?

"소비심리 석 달째 하락." 뉴스에서 자주 보는 말이에요. 그런데 마음을 어떻게 숫자로 재고, 그게 왜 뉴스가 될까요?

가게 매출은 사람들이 돈을 **쓴 다음에** 나와요. 하지만 사람들은 돈을 줄이기 전에 먼저 걱정해요. "내년엔 월급이 안 오를 것 같아"라고 느끼면 냉장고 바꾸는 걸 미루죠. 그 마음을 미리 물어보면 앞으로의 소비를 조금 일찍 짐작할 수 있어요. 미국에서는 가계의 소비가 경제 전체의 3분의 2쯤이라, 소비를 짐작하면 경제의 큰 부분을 짐작하는 셈이에요.

## 이름부터 알고 가요

- **소비자동향조사(Consumer Survey)**: 한국은행이 매달 전국 도시 2,500가구에 살림과 경기에 대한 생각을 묻는 조사예요.
- **소비자동향지수(Consumer Survey Index, CSI)**: 질문 하나의 답을 숫자 하나로 만든 거예요. 100이면 좋다는 답과 나쁘다는 답이 팽팽해요.
- **소비자심리지수(Composite Consumer Sentiment Index, CCSI)**: 그중 여섯 개를 묶은 대표 숫자예요. 100이면 2003년부터 지난해까지의 **장기 평균**과 같아요.
- **소비자물가지수(CPI)**: 이름은 비슷하지만 전혀 다른 숫자예요. 이쪽은 물건값을 재요.

CSI가 "이 질문에 손 든 사람 세기"라면, CCSI는 "평소의 우리 반과 견준 오늘 분위기"예요.

## 한 칸씩 따라가 봐요

100가구에 "지금 경기가 6개월 전보다 어떤가요?"라고 물었다고 해요(설명용 숫자). 답은 다섯 가지예요.

규칙은 이래요. **아주 좋다는 답은 1점, 조금 좋다는 0.5점, 비슷하다는 0점으로 세고, 나쁘다는 쪽도 똑같이 세어 빼요. 그 차이를 전체에서 차지하는 비율(%)로 바꿔 100을 더해요.**

::: sketch
```json
{"caption": "100가구의 답이 지수 하나가 되는 과정 (설명용 숫자)", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "답을 모아요", "add": [{"id": "q", "type": "text", "x": 24, "y": 28, "label": "지금 경기는 6개월 전보다? (100가구)", "tone": "gray", "size": 18}, {"id": "base", "type": "line", "x": 24, "y": 250, "x2": 616, "y2": 250, "tone": "gray"}, {"id": "b0", "type": "box", "x": 34, "y": 232, "w": 90, "h": 18, "tone": "blue", "fill": "hachure"}, {"id": "c0", "type": "text", "x": 67, "y": 218, "label": "5", "size": 18}, {"id": "n0", "type": "text", "x": 34, "y": 272, "label": "아주 좋다", "size": 16}, {"id": "b1", "type": "box", "x": 152, "y": 178, "w": 90, "h": 72, "tone": "blue", "fill": "hachure"}, {"id": "c1", "type": "text", "x": 185, "y": 164, "label": "20", "size": 18}, {"id": "n1", "type": "text", "x": 152, "y": 272, "label": "조금 좋다", "size": 16}, {"id": "b2", "type": "box", "x": 270, "y": 88, "w": 90, "h": 162, "tone": "gray", "fill": "hachure"}, {"id": "c2", "type": "text", "x": 303, "y": 74, "label": "45", "size": 18}, {"id": "n2", "type": "text", "x": 270, "y": 272, "label": "비슷하다", "size": 16}, {"id": "b3", "type": "box", "x": 388, "y": 160, "w": 90, "h": 90, "tone": "gray", "fill": "hachure"}, {"id": "c3", "type": "text", "x": 421, "y": 146, "label": "25", "size": 18}, {"id": "n3", "type": "text", "x": 388, "y": 272, "label": "조금 나쁘다", "size": 16}, {"id": "b4", "type": "box", "x": 506, "y": 232, "w": 90, "h": 18, "tone": "gray", "fill": "hachure"}, {"id": "c4", "type": "text", "x": 539, "y": 218, "label": "5", "size": 18}, {"id": "n4", "type": "text", "x": 506, "y": 272, "label": "아주 나쁘다", "size": 16}], "note": "100가구가 다섯 답 가운데 하나를 골랐어요. ==비슷하다==가 45가구로 가장 많아요.", "guess": {"ask": "좋은 쪽은 몇 점일까요? (아주 1점, 조금 0.5점)", "choices": ["25점", "15점", "12.5점"], "answer": ["15점"]}}, {"title": "좋은 쪽을 세요", "add": [{"id": "b0", "type": "box", "x": 34, "y": 232, "w": 90, "h": 18, "tone": "red", "fill": "hachure"}, {"id": "w0", "type": "text", "x": 58, "y": 300, "label": "×1", "tone": "red", "size": 17}, {"id": "b1", "type": "box", "x": 152, "y": 178, "w": 90, "h": 72, "tone": "red", "fill": "hachure"}, {"id": "w1", "type": "text", "x": 176, "y": 300, "label": "×0.5", "tone": "red", "size": 17}, {"id": "g", "type": "text", "x": 24, "y": 334, "label": "좋음 15점", "tone": "red", "size": 21}], "note": "좋은 쪽부터 세요. 아주 좋다 5 × 1 + 조금 좋다 20 × 0.5 = **15점**이에요."}, {"title": "나쁜 쪽을 세요", "add": [{"id": "b0", "type": "box", "x": 34, "y": 232, "w": 90, "h": 18, "tone": "blue", "fill": "hachure"}, {"id": "w0", "type": "text", "x": 58, "y": 300, "label": "×1", "tone": "gray", "size": 17}, {"id": "b1", "type": "box", "x": 152, "y": 178, "w": 90, "h": 72, "tone": "blue", "fill": "hachure"}, {"id": "w1", "type": "text", "x": 176, "y": 300, "label": "×0.5", "tone": "gray", "size": 17}, {"id": "w2", "type": "text", "x": 294, "y": 300, "label": "×0", "tone": "red", "size": 17}, {"id": "b3", "type": "box", "x": 388, "y": 160, "w": 90, "h": 90, "tone": "red", "fill": "hachure"}, {"id": "w3", "type": "text", "x": 412, "y": 300, "label": "×0.5", "tone": "red", "size": 17}, {"id": "b4", "type": "box", "x": 506, "y": 232, "w": 90, "h": 18, "tone": "red", "fill": "hachure"}, {"id": "w4", "type": "text", "x": 530, "y": 300, "label": "×1", "tone": "red", "size": 17}, {"id": "g", "type": "text", "x": 24, "y": 334, "label": "좋음 15점", "tone": "blue", "size": 21}, {"id": "bd", "type": "text", "x": 220, "y": 334, "label": "나쁨 17.5점", "tone": "red", "size": 21}], "note": "나쁜 쪽도 똑같이 세요. 조금 나쁘다 25 × 0.5 + 아주 나쁘다 5 × 1 = **17.5점**이에요. 비슷하다는 0점이에요.", "guess": {"ask": "좋음 15점, 나쁨 17.5점. 지수는 100보다?", "choices": ["커요", "작아요"], "answer": ["작아요"]}}, {"title": "빼고 100을 더해요", "add": [{"id": "w2", "type": "text", "x": 294, "y": 300, "label": "×0", "tone": "gray", "size": 17}, {"id": "b3", "type": "box", "x": 388, "y": 160, "w": 90, "h": 90, "tone": "gray", "fill": "hachure"}, {"id": "w3", "type": "text", "x": 412, "y": 300, "label": "×0.5", "tone": "gray", "size": 17}, {"id": "b4", "type": "box", "x": 506, "y": 232, "w": 90, "h": 18, "tone": "gray", "fill": "hachure"}, {"id": "w4", "type": "text", "x": 530, "y": 300, "label": "×1", "tone": "gray", "size": 17}, {"id": "bd", "type": "text", "x": 220, "y": 334, "label": "나쁨 17.5점", "size": 21}, {"id": "r", "type": "text", "x": 24, "y": 384, "label": "차이 −2.5 → 100가구 중 −2.5% → 지수 97.5", "tone": "red", "size": 22}], "note": "15 − 17.5 = −2.5점이고, 100가구의 −2.5%예요. 100을 더하면 ==97.5==예요. 100보다 작으니 나쁘다는 쪽이 조금 더 세요.", "guess": {"ask": "다섯 가구가 '조금 나쁘다'에서 '비슷하다'로 가면?", "choices": ["지수가 올라요", "그대로예요", "내려요"], "answer": ["지수가 올라요"]}}, {"title": "다음 달", "add": [{"id": "q", "type": "text", "x": 24, "y": 28, "label": "다음 달, 같은 질문 (100가구)", "tone": "gray", "size": 18}, {"id": "b2", "type": "box", "x": 270, "y": 70, "w": 90, "h": 180, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "text", "x": 303, "y": 56, "label": "50", "size": 18}, {"id": "b3", "type": "box", "x": 388, "y": 178, "w": 90, "h": 72, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "text", "x": 421, "y": 164, "label": "20", "size": 18}, {"id": "bd", "type": "text", "x": 220, "y": 334, "label": "나쁨 15점", "tone": "red", "size": 21}, {"id": "r", "type": "text", "x": 24, "y": 384, "label": "차이 0 → 100가구 중 0% → 지수 100", "tone": "red", "size": 22}], "note": "다음 달엔 '조금 나쁘다'던 다섯 가구가 '비슷하다'로 옮겨 갔어요. 나쁨이 15점으로 줄어 지수는 ==100==, 딱 반반이에요. 좋다는 사람이 늘지 않아도 지수는 올라요."}]}
```
:::

막대의 높이가 그 답을 고른 가구 수예요. 가운데 회색 막대(비슷해요)는 0점이라 아무리 높아도 결과를 움직이지 않아요.

```python
def csi(much_better, better, same, worse, much_worse):
    total = much_better + better + same + worse + much_worse
    good = much_better * 1.0 + better * 0.5
    bad = worse * 0.5 + much_worse * 1.0
    return good, bad, (good - bad) / total * 100 + 100

for month, answers in [("이번 달", (5, 20, 45, 25, 5)), ("다음 달", (5, 20, 50, 20, 5))]:
    good, bad, value = csi(*answers)
    print(f"{month}: 좋음 {good}점, 나쁨 {bad}점, CSI {value:.1f}")

ccsi = 102.0                                 # 2026년 12월 발표값
print(f"CCSI {ccsi}: 장기 평균보다 표준편차의 {(ccsi - 100) / 10:.1f}배 위")
```

실행 결과

```text
이번 달: 좋음 15.0점, 나쁨 17.5점, CSI 97.5
다음 달: 좋음 15.0점, 나쁨 15.0점, CSI 100.0
CCSI 102.0: 장기 평균보다 표준편차의 0.2배 위
```

이제 여섯 질문을 하나로 묶어요. 현재생활형편, 생활형편전망, 가계수입전망, 소비지출전망, 현재경기판단, 향후경기전망이에요. 질문마다 평소 수준과 흔들리는 폭이 다르니, **평소 평균에서 얼마나 벗어났는지**로 바꾼 뒤 더하고, 장기 평균이 100, 흔들리는 폭(표준편차)이 10이 되도록 맞춰요.

### 진짜 숫자로 읽어 보기

2026년 12월의 소비자심리지수는 **102.0**으로 전달보다 1.1 내렸고, 석 달 연속 하락이에요. 이달의 현재경기판단은 75, 현재생활형편은 90이었어요. 이상하지 않나요? 75와 90이 들어갔는데 묶은 값은 100이 넘어요.

두 100의 뜻이 달라서 그래요. 개별 지수의 100은 "좋다와 나쁘다가 반반"이고, 묶은 지수의 100은 "평소만큼"이에요. 묶은 값이 100을 넘었다는 건 여섯 답을 합치면 평소보다 조금 밝다는 뜻이에요. 뒤집으면, 평소에도 100보다 낮은 답이 흔했다는 걸 알 수 있어요.

## 왜 이렇게 돼요?

1. **아주 좋다와 조금 좋다를 다르게 세는 이유**: 마음의 세기를 담으려고요. 모두가 "조금"이라고 답한 달과 "아주"라고 답한 달은 달라요.
2. **평균에서 벗어난 정도로 바꾸는 이유**: 늘 크게 흔들리는 질문 하나가 전체를 끌고 가지 않게 하려고요.
3. **왜 중요하냐면**: 소비가 줄면 가게 매출, 기업 이익, 일자리가 차례로 영향을 받아요. 그래서 중앙은행과 기업, 투자자가 함께 봐요.

정말 앞을 내다보는 데 도움이 될까요? 샌프란시스코 연방준비은행에 실린 윌콕스(Wilcox, 2008)의 글은 미국 자료(1960~2006년)로 소득, 재산, 금리에 심리 질문을 더하면 소비 예측이 나아졌다고 해요. 특히 **경기가 약할 때** 도움이 컸고, 경기가 뜨거울 때는 오히려 빼는 편이 정확했어요. 묶은 지수보다 "지금 큰 물건을 사기 좋은 때인가요?" 같은 질문 하나가 더 잘 맞히기도 했어요.

## 이럴 땐 조심해요

- **마음과 지갑은 달라요.** 걱정하면서도 쓸 건 써요. 심리지수가 내렸다고 소비가 꼭 줄지는 않으니 소매판매 같은 실제 숫자와 함께 봐요.
- **한 달 숫자는 흔들려요.** 전체가 아니라 일부 가구에 묻는 조사라 우연으로도 조금씩 움직여요. 석 달쯤 이어지는 방향을 봐요.
- **뉴스가 마음을 바꿔요.** 주가 급락이나 큰 사건이 있는 주에 물으면 답이 어두워져요. 원인과 결과가 거꾸로일 때도 있어요. 경기가 마음을 만들기도 하니까요.
- **나라끼리 숫자를 바로 견주지 마세요.** 미국 미시간대의 소비자심리지수는 다섯 질문으로 만들고 1966년을 기준으로 삼아요. 미국이 70이고 한국이 102라고 한국 사람이 더 낙관적인 건 아니에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**소비자심리지수(CCSI)**

- 사람들의 **생각**을 물어요
- 100은 장기 평균
- 오르면 마음이 밝아진 거예요
- 앞으로의 소비를 짐작할 때 봐요
:::
::: col
**소비자물가지수(CPI)**

- 가게의 **가격**을 모아요
- 100은 기준 연도의 물가
- 오르면 물건값이 비싸진 거예요
- 금리와 실질 소득을 따질 때 봐요
:::
::::

기업에 묻는 지표도 있어요. 구매관리자지수(PMI)는 기업의 구매 담당자에게 물어요. 그쪽은 50이 "지난달과 같음"이에요.

## 스스로 확인해 봐요

::: check
200가구 중 아주 좋다 10, 조금 좋다 60, 비슷하다 80, 조금 나쁘다 40, 아주 나쁘다 10이면 이 질문의 지수는 얼마일까요?

좋은 쪽은 10 + 30 = 40점, 나쁜 쪽은 20 + 10 = 30점이에요. 차이 10점을 200가구로 나누면 5%라서 지수는 105예요.
:::

::: check
현재경기판단은 75인데 소비자심리지수는 102일 수 있는 이유를 친구에게 설명해 보세요.

75의 기준은 "좋다와 나쁘다가 반반"이고, 102의 기준은 "평소만큼"이에요. 사람들이 평소에도 경기를 어둡게 답한다면 75도 평소와 크게 다르지 않은 값일 수 있어요.
:::

::: check
안 보고 해 보기: 이번 달 소비자심리지수를 찾아서 지난 석 달의 방향, 100과의 거리, 가장 많이 움직인 질문을 한 줄씩 적어 보세요.

한국은행이 매달 하순에 내는 "소비자동향조사 결과" 첫 쪽에 모두 있어요. 세 줄을 적었다면 "그래서 소매판매는 어땠지?"까지 이어 보세요.
:::
