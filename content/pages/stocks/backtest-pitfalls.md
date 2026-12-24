---
{
  "title": "백테스트 함정",
  "titleEn": "Backtest Overfitting · Look-ahead Bias · Survivorship Bias",
  "summary": "과거 데이터로 규칙을 시험할 때 성적을 실제보다 부풀리는 세 함정과 막는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["backtest","overfitting","bias","trading"],
  "links": [
    {"to":"data-db/sampling-bias","kind":"builds_on","reason":"백테스트의 생존 편향은 표본 편향의 한 종류예요. 상장폐지된 종목이 빠지면 살아남은 종목만 표본이 돼 평균 수익이 부풀어서, 표본 편향을 먼저 알면 이 함정이 바로 보여요."},
    {"to":"ai-llm/machine-learning","kind":"related","reason":"머신러닝이 학습 데이터와 시험 데이터를 나누는 이유가 백테스트의 표본 내·표본 밖과 같아요. 고를 때 쓴 데이터로 성적을 매기면 잡음까지 외운 모델이 좋아 보여요."},
    {"to":"data-db/correlation-causation","kind":"related","reason":"백테스트로 규칙 수백 개를 뒤져 찾은 패턴은 원인 없는 상관인 경우가 많아요. 상관과 인과를 구분해야 다음 기간에도 그 패턴이 이어질지 따질 수 있어요."}
  ],
  "sources": [
    {"title":"Pseudo-Mathematics and Financial Charlatanism: The Effects of Backtest Overfitting on Out-of-Sample Performance (Bailey, Borwein, López de Prado & Zhu), Notices of the AMS 61(5), 458–471, 2014","kind":"paper","accessed":"2026-12-21"},
    {"title":"Survivorship Bias in Performance Studies (Brown, Goetzmann, Ibbotson & Ross), Review of Financial Studies 5(4), 1992","kind":"paper","accessed":"2026-12-21"},
    {"title":"Advances in Financial Machine Learning (López de Prado)","publisher":"Wiley","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"이 규칙을 10년 전부터 썼다면 두 배를 벌었어요." 믿어도 될까요?

백테스트(Backtest)는 매매 규칙을 과거 데이터에 돌려 "그때 이 규칙을 썼다면 얼마를 벌었나"를 계산하는 일이에요. 돈을 걸기 전에 규칙을 거를 수 있는 거의 유일한 방법이죠. 그런데 계산하는 방식 자체가 성적을 부풀리는 경우가 많아요. 함정을 모르면 과거에서만 좋은 규칙을 진짜 돈으로 시험하게 돼요.

## 이름부터 알고 가요

- **표본 내(In-sample)와 표본 밖(Out-of-sample)**: 규칙을 고르거나 숫자를 맞출 때 쓴 기간, 그리고 그 뒤 손대지 않고 성적만 매기는 기간이에요.
- **과최적화(Overfitting)**: 규칙을 많이 시험하거나 숫자를 잘게 맞춰 과거의 잡음까지 맞춘 상태예요. 표본 내 성적은 좋고 표본 밖 성적은 나빠져요.
- **다중 검정(Multiple Testing)**: 규칙을 여러 개 시험할수록 순전히 운으로 좋아 보이는 규칙이 나올 가능성이 커지는 문제예요.
- **미래 참조 편향(Look-ahead Bias)**: 그 시점에는 알 수 없던 정보를 결정에 쓴 실수예요.
- **생존 편향(Survivorship Bias)**: 지금까지 살아남은 종목·펀드만 데이터에 남아서 사라진 것들의 손실이 빠지는 실수예요.

비유하면 시험이 끝난 뒤 정답지를 보고 "나라면 이렇게 풀었을 거야"라고 채점하는 거예요. 점수는 높지만 다음 시험 실력과는 상관없죠.

## 한 칸씩 따라가 봐요

세 함정을 하나씩, 일부러 **예측할 정보가 전혀 없는** 가짜 시장에서 만들어 봐요. 그래도 그럴듯한 "우위"가 나온다면 그건 계산 방식이 만든 거예요.

**① 생존 편향.** 10년 전에 상장된 가상 종목 6개가 해마다 무작위로 오르내려요. 30 아래로 떨어지면 상장폐지돼 그 값에서 끝나요.

::: sketch
```json
{"caption": "생존 편향: 10년 전 가상 종목 6개 중 살아남은 것만 보면 (난수 씨앗 10)", "kind": "frames", "width": 880, "height": 420, "frames": [{"title": "10년 전", "add": [{"id": "vb", "type": "line", "x": 60, "y": 350, "x2": 820, "y2": 350}, {"id": "r100", "type": "line", "x": 60, "y": 235, "x2": 820, "y2": 235, "tone": "mute"}, {"id": "r100l", "type": "text", "x": 772, "y": 219, "label": "100(처음)", "tone": "mute", "size": 18}, {"id": "n0", "type": "text", "x": 115, "y": 378, "label": "가", "size": 20}, {"id": "n1", "type": "text", "x": 235, "y": 378, "label": "나", "size": 20}, {"id": "n2", "type": "text", "x": 355, "y": 378, "label": "다", "size": 20}, {"id": "n3", "type": "text", "x": 475, "y": 378, "label": "라", "size": 20}, {"id": "n4", "type": "text", "x": 595, "y": 378, "label": "마", "size": 20}, {"id": "n5", "type": "text", "x": 715, "y": 378, "label": "바", "size": 20}, {"id": "b0", "type": "box", "x": 90, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 107.3, "y": 221, "label": "100", "size": 19}, {"id": "b1", "type": "box", "x": 210, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 221, "label": "100", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 221, "label": "100", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 221, "label": "100", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 587.3, "y": 221, "label": "100", "size": 19}, {"id": "b5", "type": "box", "x": 690, "y": 235, "w": 70, "h": 115, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 707.3, "y": 221, "label": "100", "size": 19}], "note": "10년 전에 상장돼 있던 가상 종목 6개예요. 모두 ==100==에서 시작해요. 해마다 무작위로 오르내리고, **30 아래로** 떨어지면 상장폐지돼 그 값에서 끝나요."}, {"title": "8년째", "add": [{"id": "b0", "type": "box", "x": 90, "y": 316.9, "w": 70, "h": 33.1, "tone": "red", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 113.2, "y": 302.9, "label": "29", "tone": "red", "size": 19}, {"id": "d0", "type": "text", "x": 89, "y": 270.9, "label": "상장폐지", "tone": "red", "size": 18}, {"id": "b1", "type": "box", "x": 210, "y": 164.8, "w": 70, "h": 185.2, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 150.8, "label": "161", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 178.7, "w": 70, "h": 171.3, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 164.7, "label": "149", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 148.7, "w": 70, "h": 201.3, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 134.7, "label": "175", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 310.3, "w": 70, "h": 39.7, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 593.2, "y": 296.3, "label": "34", "size": 19}, {"id": "b5", "type": "box", "x": 690, "y": 303.6, "w": 70, "h": 46.4, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 713.2, "y": 289.6, "label": "40", "size": 19}], "note": "8년째에 **가** 종목이 29까지 떨어져 상장폐지됐어요. 거래소 목록에서 ==사라져요==.", "guess": {"ask": "상장폐지된 가 종목이 오늘 받은 목록에 있을까요?", "choices": ["있어요", "없어요"], "answer": ["없어요"]}}, {"title": "9년째", "add": [{"id": "b0", "type": "box", "x": 90, "y": 316.9, "w": 70, "h": 33.1, "tone": "mute", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 113.2, "y": 302.9, "label": "29", "size": 19}, {"id": "d0", "type": "text", "x": 89, "y": 270.9, "label": "상장폐지", "tone": "mute", "size": 18}, {"id": "b1", "type": "box", "x": 210, "y": 195.3, "w": 70, "h": 154.7, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 181.3, "label": "134", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 190, "w": 70, "h": 160, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 176, "label": "139", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 168.1, "w": 70, "h": 181.9, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 154.1, "label": "158", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 317.6, "w": 70, "h": 32.4, "tone": "red", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 593.2, "y": 303.6, "label": "28", "tone": "red", "size": 19}, {"id": "d4", "type": "text", "x": 569, "y": 271.6, "label": "상장폐지", "tone": "red", "size": 18}, {"id": "b5", "type": "box", "x": 690, "y": 309.4, "w": 70, "h": 40.6, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 713.2, "y": 295.4, "label": "35", "size": 19}], "note": "9년째에 **마** 종목도 28로 상장폐지됐어요. 둘 다 투자한 사람에겐 70% 넘는 손실이에요."}, {"title": "오늘 (10년째)", "add": [{"id": "b1", "type": "box", "x": 210, "y": 167.4, "w": 70, "h": 182.6, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 227.3, "y": 153.4, "label": "159", "size": 19}, {"id": "b2", "type": "box", "x": 330, "y": 199.2, "w": 70, "h": 150.8, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 347.3, "y": 185.2, "label": "131", "size": 19}, {"id": "b3", "type": "box", "x": 450, "y": 160.1, "w": 70, "h": 189.9, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 467.3, "y": 146.1, "label": "165", "size": 19}, {"id": "b4", "type": "box", "x": 570, "y": 317.6, "w": 70, "h": 32.4, "tone": "mute", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 593.2, "y": 303.6, "label": "28", "size": 19}, {"id": "d4", "type": "text", "x": 569, "y": 271.6, "label": "상장폐지", "tone": "mute", "size": 18}, {"id": "b5", "type": "box", "x": 690, "y": 296.7, "w": 70, "h": 53.3, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 713.2, "y": 282.7, "label": "46", "size": 19}, {"id": "avg", "type": "text", "x": 60, "y": 40, "label": "6개 평균 −6.9%", "tone": "red", "size": 20}], "note": "오늘이에요. 처음 6개를 다 샀다면 평균 ==−6.9%==예요. 이게 그때 실제로 할 수 있던 투자의 결과예요.", "guess": {"ask": "오늘 목록(남은 4개)만으로 평균을 내면?", "choices": ["−6.9%", "0%", "+25.4%"], "answer": ["+25.4%"]}}, {"title": "오늘 목록만 받으면", "remove": ["b0", "v0", "d0", "b4", "v4", "d4"], "add": [{"id": "avg", "type": "text", "x": 60, "y": 40, "label": "6개 평균 −6.9%", "size": 20}, {"id": "savg", "type": "text", "x": 60, "y": 74, "label": "오늘 목록 4개 평균 +25.4%", "tone": "red", "size": 20}, {"id": "gap", "type": "text", "x": 460, "y": 40, "label": "공짜로 생긴 차이 32.3%p", "tone": "red", "size": 20}], "note": "그런데 오늘 상장 목록만 내려받아 10년을 돌리면 남은 4개만 보여요. 평균이 **+25.4%**로 바뀌어, 아무 실력 없이 ==32.3%p==가 생겨요."}]}
```
:::

막대 높이가 종목 값이고, 가로선이 처음 값 100이에요. 오늘 목록만 받으면 사라진 두 종목이 통째로 빠져요.

**② 미래 참조 편향.** 무작위 10일 수익률에 "오른 날 종가에 산다" 규칙을 돌려요.

::: sketch
```json
{"caption": "미래 참조 편향: '오른 날 산다' 규칙을 같은 날 수익으로 계산하면 (난수 씨앗 2)", "kind": "frames", "width": 880, "height": 420, "frames": [{"title": "10일 수익률", "add": [{"id": "zero", "type": "line", "x": 50, "y": 236, "x2": 850, "y2": 236, "tone": "mute"}, {"id": "sl", "type": "text", "x": 20, "y": 100, "label": "신호", "tone": "mute", "size": 18}, {"id": "dl0", "type": "text", "x": 87.4, "y": 384, "label": "1일", "tone": "mute", "size": 18}, {"id": "dl1", "type": "text", "x": 163.4, "y": 384, "label": "2일", "tone": "mute", "size": 18}, {"id": "dl2", "type": "text", "x": 239.4, "y": 384, "label": "3일", "tone": "mute", "size": 18}, {"id": "dl3", "type": "text", "x": 315.4, "y": 384, "label": "4일", "tone": "mute", "size": 18}, {"id": "dl4", "type": "text", "x": 391.4, "y": 384, "label": "5일", "tone": "mute", "size": 18}, {"id": "dl5", "type": "text", "x": 467.4, "y": 384, "label": "6일", "tone": "mute", "size": 18}, {"id": "dl6", "type": "text", "x": 543.4, "y": 384, "label": "7일", "tone": "mute", "size": 18}, {"id": "dl7", "type": "text", "x": 619.4, "y": 384, "label": "8일", "tone": "mute", "size": 18}, {"id": "dl8", "type": "text", "x": 695.4, "y": 384, "label": "9일", "tone": "mute", "size": 18}, {"id": "dl9", "type": "text", "x": 765.8, "y": 384, "label": "10일", "tone": "mute", "size": 18}, {"id": "b0", "type": "box", "x": 80, "y": 153.2, "w": 44, "h": 82.8}, {"id": "v0", "type": "text", "x": 80.4, "y": 139.2, "label": "+2.3", "size": 19}, {"id": "b1", "type": "box", "x": 156, "y": 236, "w": 44, "h": 25.2}, {"id": "v1", "type": "text", "x": 156.4, "y": 277.2, "label": "−0.7", "size": 19}, {"id": "b2", "type": "box", "x": 232, "y": 221.6, "w": 44, "h": 14.4}, {"id": "v2", "type": "text", "x": 232.4, "y": 207.6, "label": "+0.4", "size": 19}, {"id": "b3", "type": "box", "x": 308, "y": 232, "w": 44, "h": 4}, {"id": "v3", "type": "text", "x": 308.4, "y": 218, "label": "+0.1", "size": 19}, {"id": "b4", "type": "box", "x": 384, "y": 207.2, "w": 44, "h": 28.8}, {"id": "v4", "type": "text", "x": 384.4, "y": 193.2, "label": "+0.8", "size": 19}, {"id": "b5", "type": "box", "x": 460, "y": 236, "w": 44, "h": 50.4}, {"id": "v5", "type": "text", "x": 460.4, "y": 302.4, "label": "−1.4", "size": 19}, {"id": "b6", "type": "box", "x": 536, "y": 236, "w": 44, "h": 14.4}, {"id": "v6", "type": "text", "x": 536.4, "y": 266.4, "label": "−0.4", "size": 19}, {"id": "b7", "type": "box", "x": 612, "y": 236, "w": 44, "h": 28.8}, {"id": "v7", "type": "text", "x": 612.4, "y": 280.8, "label": "−0.8", "size": 19}, {"id": "b8", "type": "box", "x": 688, "y": 236, "w": 44, "h": 39.6}, {"id": "v8", "type": "text", "x": 688.4, "y": 291.6, "label": "−1.1", "size": 19}, {"id": "b9", "type": "box", "x": 764, "y": 236, "w": 44, "h": 28.8}, {"id": "v9", "type": "text", "x": 764.4, "y": 280.8, "label": "−0.8", "size": 19}], "note": "무작위로 만든 10일치 하루 수익률(%)이에요. 예측할 정보가 없는 가짜 시장이에요."}, {"title": "신호: 오른 날", "add": [{"id": "s0", "type": "circle", "x": 102, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "s2", "type": "circle", "x": 254, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "s3", "type": "circle", "x": 330, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "s4", "type": "circle", "x": 406, "y": 100, "r": 8, "tone": "red", "fill": "solid"}], "note": "규칙은 \"오른 날 종가에 산다\"예요. 오른 날은 1, 3, 4, 5일이에요. 그런데 오른 날인지는 **그날 장이 끝나야** 알아요.", "guess": {"ask": "오른 날 '그날' 수익을 먹었다고 계산하면?", "choices": ["+3.6%", "−1.2%", "0%"], "answer": ["+3.6%"]}}, {"title": "잘못된 계산", "add": [{"id": "b0", "type": "box", "x": 80, "y": 153.2, "w": 44, "h": 82.8, "tone": "blue", "fill": "hachure"}, {"id": "v0", "type": "text", "x": 80.4, "y": 139.2, "label": "+2.3", "tone": "blue", "size": 19}, {"id": "b2", "type": "box", "x": 232, "y": 221.6, "w": 44, "h": 14.4, "tone": "blue", "fill": "hachure"}, {"id": "v2", "type": "text", "x": 232.4, "y": 207.6, "label": "+0.4", "tone": "blue", "size": 19}, {"id": "b3", "type": "box", "x": 308, "y": 232, "w": 44, "h": 4, "tone": "blue", "fill": "hachure"}, {"id": "v3", "type": "text", "x": 308.4, "y": 218, "label": "+0.1", "tone": "blue", "size": 19}, {"id": "b4", "type": "box", "x": 384, "y": 207.2, "w": 44, "h": 28.8, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "text", "x": 384.4, "y": 193.2, "label": "+0.8", "tone": "blue", "size": 19}, {"id": "tw", "type": "text", "x": 80, "y": 34, "label": "미래 참조 계산 +3.6%", "tone": "red", "size": 20}], "note": "잘못된 백테스트는 그날 수익까지 먹었다고 적어요. 오른 날만 골라 더했으니 ==+3.6%==가 나올 수밖에 없어요. 실제로는 할 수 없는 거래예요.", "guess": {"ask": "종가에 사서 '다음 날' 수익만 더하면?", "choices": ["+3.6%", "−1.2%"], "answer": ["−1.2%"]}}, {"title": "올바른 계산", "remove": ["tw"], "add": [{"id": "b0", "type": "box", "x": 80, "y": 153.2, "w": 44, "h": 82.8}, {"id": "v0", "type": "text", "x": 80.4, "y": 139.2, "label": "+2.3", "size": 19}, {"id": "a0", "type": "arrow", "x": 112, "y": 100, "x2": 170, "y2": 100, "tone": "red"}, {"id": "b1", "type": "box", "x": 156, "y": 236, "w": 44, "h": 25.2, "tone": "blue", "fill": "hachure"}, {"id": "v1", "type": "text", "x": 156.4, "y": 277.2, "label": "−0.7", "tone": "blue", "size": 19}, {"id": "b2", "type": "box", "x": 232, "y": 221.6, "w": 44, "h": 14.4}, {"id": "v2", "type": "text", "x": 232.4, "y": 207.6, "label": "+0.4", "size": 19}, {"id": "a2", "type": "arrow", "x": 264, "y": 100, "x2": 322, "y2": 100, "tone": "red"}, {"id": "a3", "type": "arrow", "x": 340, "y": 100, "x2": 398, "y2": 100, "tone": "red"}, {"id": "a4", "type": "arrow", "x": 416, "y": 100, "x2": 474, "y2": 100, "tone": "red"}, {"id": "b5", "type": "box", "x": 460, "y": 236, "w": 44, "h": 50.4, "tone": "blue", "fill": "hachure"}, {"id": "v5", "type": "text", "x": 460.4, "y": 302.4, "label": "−1.4", "tone": "blue", "size": 19}, {"id": "tr", "type": "text", "x": 80, "y": 34, "label": "올바른 계산 −1.2%", "tone": "red", "size": 20}], "note": "종가에 샀다면 먹는 건 **다음 날** 수익이에요. 2, 4, 5, 6일 수익을 더하면 ==−1.2%==예요."}, {"title": "차이", "remove": ["a0", "a2", "a3", "a4"], "add": [{"id": "b1", "type": "box", "x": 156, "y": 236, "w": 44, "h": 25.2}, {"id": "v1", "type": "text", "x": 156.4, "y": 277.2, "label": "−0.7", "size": 19}, {"id": "b3", "type": "box", "x": 308, "y": 232, "w": 44, "h": 4}, {"id": "v3", "type": "text", "x": 308.4, "y": 218, "label": "+0.1", "size": 19}, {"id": "b4", "type": "box", "x": 384, "y": 207.2, "w": 44, "h": 28.8}, {"id": "v4", "type": "text", "x": 384.4, "y": 193.2, "label": "+0.8", "size": 19}, {"id": "b5", "type": "box", "x": 460, "y": 236, "w": 44, "h": 50.4}, {"id": "v5", "type": "text", "x": 460.4, "y": 302.4, "label": "−1.4", "size": 19}, {"id": "tw", "type": "text", "x": 80, "y": 34, "label": "미래 참조 계산 +3.6%", "size": 20}, {"id": "tr", "type": "text", "x": 480, "y": 34, "label": "올바른 계산 −1.2%", "size": 20}, {"id": "tg", "type": "text", "x": 80, "y": 64, "label": "차이 4.8%p = 미래를 본 값", "tone": "red", "size": 20}], "note": "같은 규칙, 같은 데이터인데 하루를 밀었을 뿐이에요. ==4.8%p==가 미래를 본 값이에요."}]}
```
:::

빨간 점이 신호가 뜬 날, 파란 막대가 계산에 넣은 수익이에요. 같은 계산을 코드로 해 봐요.

```python
import random

rng = random.Random(2)
r = [round(rng.gauss(0, 1), 1) for _ in range(10)]   # 10일 하루 수익률(%), 무작위
wrong = sum(x for x in r if x > 0)                    # 오른 날 '그날' 수익까지 먹었다고 계산
right = sum(r[t + 1] for t in range(9) if r[t] > 0)  # 오른 날 종가에 사서 '다음 날' 수익만
print("하루 수익률:", r)
print(f"미래 참조 계산 {wrong:+.1f}%, 올바른 계산 {right:+.1f}%")
```

실행 결과

```text
하루 수익률: [2.3, -0.7, 0.4, 0.1, 0.8, -1.4, -0.4, -0.8, -1.1, -0.8]
미래 참조 계산 +3.6%, 올바른 계산 -1.2%
```

**③ 과최적화.** 하루 수익률이 평균 0인 가짜 시장에 "지난 며칠 수익률이 기준보다 크면(또는 작으면) 하루 들고 있는다"는 규칙 200개를 시험해요. 앞 240일로 가장 좋은 규칙을 고르고, 손대지 않고 뒤 240일에 돌려요. 운이 아닌지 보려고 서로 다른 가짜 시장 100개에서 반복해요.

```python
import random

def market(seed):
    rng = random.Random(seed)
    return [rng.gauss(0, 1) for _ in range(500)]   # 하루 수익률(%): 평균 0, 표준편차 1

def run(r, pre, k, th, side, days):
    total = 0.0
    for t in days:
        past = pre[t] - pre[t - k]              # 지난 k일 누적 수익률 (누적 합으로 계산)
        if side * past > th:                    # 조건이 맞은 날만 들고 있음
            total += r[t]
    return total

rules = [(k, th, side) for k in range(1, 21) for th in (0, 1, 2, 3, 4) for side in (1, -1)]
train, test = range(20, 260), range(260, 500)   # 앞 240일로 고르고 뒤 240일로 검증

ins, outs = [], []
for seed in range(100):                         # 서로 다른 가짜 시장 100개
    r = market(seed)
    pre = [0.0]
    for x in r:
        pre.append(pre[-1] + x)
    best = max(rules, key=lambda q: run(r, pre, *q, train))
    ins.append(run(r, pre, *best, train))
    outs.append(run(r, pre, *best, test))

print("시장마다 시험한 규칙 수:", len(rules))
print(f"고른 규칙의 앞 240일 평균 {sum(ins) / len(ins):+.1f}%")
print(f"같은 규칙의 뒤 240일 평균 {sum(outs) / len(outs):+.1f}%")
print("뒤 기간에 손실인 시장 수:", sum(o < 0 for o in outs), "/ 100")
```

실행 결과

```text
시장마다 시험한 규칙 수: 200
고른 규칙의 앞 240일 평균 +17.4%
같은 규칙의 뒤 240일 평균 +0.7%
뒤 기간에 손실인 시장 수: 44 / 100
```

정보가 없는 시장인데도 "가장 좋은 규칙"은 표본 내에서 평균 +17.4%를 냈어요. 표본 밖에서는 0 근처로 떨어지고, 시장 100개 중 44개에서 손실이었어요. 표본 내 성적은 규칙의 실력이 아니라 **200개 중 최댓값을 골랐다는 사실**에서 나왔어요.

## 왜 이렇게 돼요?

1. 규칙마다 표본 내 성적은 진짜 실력 + 운(잡음)이에요.
2. 여러 개 중 최댓값을 고르면 운이 가장 좋았던 규칙이 뽑혀요. 시험한 개수가 많을수록 그 운도 커요.
3. 운은 다음 기간으로 이어지지 않으니, 표본 밖 성적은 실력만큼(여기서는 0)으로 돌아와요.
4. 그래서 백테스트 숫자와 함께 **몇 개를 시험해서 골랐는지** 꼭 적어야 해요. Bailey 등(2014)도 시험한 설정의 수를 밝히지 않은 백테스트는 과최적화 위험을 판단할 수 없다고 지적했어요.

생존 편향과 미래 참조도 같은 모양이에요. 둘 다 "그때는 몰랐던 것"(누가 살아남을지, 오늘이 오른 날인지)이 계산에 슬쩍 들어가요.

## 이럴 땐 조심해요

- **미래 참조는 곳곳에 숨어요**: 재무제표는 결산일이 아니라 **공시된 날** 이후에만 쓸 수 있어요. 지금의 지수 구성 종목으로 과거를 돌리는 것도 미래 정보를 쓰는 셈이에요.
- **생존 편향은 펀드에도 있어요**: Brown 등(1992)은 펀드 성과 연구에서 살아남은 펀드만 보면 성과가 이어지는 것처럼 보일 수 있음을 보였어요. 상장폐지 종목까지 담긴 데이터로 돌려야 해요.
- **비용을 빼면 뒤집혀요**: 거래가 잦은 규칙일수록 비용을 빼면 결과가 쉽게 뒤집혀요.
- **나눠도 새요**: 표본 밖 기간을 보고 규칙을 고친 뒤 다시 시험하면 그 기간도 이미 표본 내가 돼요. 검증 기간은 한 번 쓰면 닳아요.

## 스스로 확인해 봐요

::: check
정보가 없는 가짜 시장에서 "가장 좋은 규칙"의 표본 내 수익이 +17.4%나 나온 이유를 내 말로 설명해 보세요.

규칙 200개의 성적이 운으로 흩어져 있고, 그중 가장 운 좋은 하나를 골랐기 때문이에요. 실력은 0이라 표본 밖에서는 0 근처로 돌아와요.
:::

::: check
재무제표의 순이익을 결산일(12월 31일) 기준으로 백테스트에 넣으면 어떤 편향이 생길까요?

미래 참조 편향이에요. 실제 숫자는 다음 해 공시일에야 알려지니까, 그 전 날짜의 결정에 쓰면 그때 알 수 없던 정보를 쓴 게 돼요.
:::

::: check
안 보고 다시 해 보기: 위 미래 참조 코드에서 "다음 날" 대신 "그날"을 더하는 한 줄이 왜 늘 양수만 낳는지 말해 보세요.

"오른 날"만 골라 그날 수익을 더하니 더하는 값이 모두 양수예요. 시장에 정보가 있든 없든 결과가 양수로 나오는 계산이라, 그 숫자는 규칙에 대해 아무것도 말해 주지 않아요.
:::
