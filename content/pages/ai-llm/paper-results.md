---
{
  "title": "결과와 의미",
  "titleEn": "Results · BLEU · Impact (§6–7, Tables 2–4)",
  "summary": "표 2의 BLEU와 학습 비용, 표 3의 부품 실험, 표 4의 구문 분석을 숫자로 다시 읽어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["transformer","paper","evaluation"],
  "links": [
    {"to":"ai-llm/paper-training","kind":"builds_on","reason":"결과 표 2의 학습 비용은 학습 설정 5.2절의 학습 시간과 GPU 수로 계산한 추정치예요. 학습 설정을 알아야 그 숫자를 검산할 수 있어요."},
    {"to":"ai-llm/multi-head-attention","kind":"applies","reason":"표 3 (A)는 계산량을 고정한 채 헤드 수만 바꾼 실험이에요. 헤드 1개가 0.9 BLEU 낮다는 결과가 멀티헤드 어텐션을 쓰는 근거예요."},
    {"to":"ai-llm/scaling-laws","kind":"then","reason":"표 3 (C)는 '모델이 클수록 좋다'를 보여 줘요. 이 관찰을 크기·데이터·계산량의 거듭제곱 법칙으로 정리한 게 스케일링 법칙이에요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"BLEU는 n-gram 개수를 세어 참조 번역의 개수와 맞춰요. BLEU 코드의 Counter가 해시 테이블이라 n-gram별 개수를 O(1)에 찾아요."}
  ],
  "sources": [
    {"title":"Attention Is All You Need (Vaswani et al., NeurIPS 2017), §6.1–6.3, §7, Tables 2–4, footnote 5","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"BLEU: a Method for Automatic Evaluation of Machine Translation (Papineni et al., ACL 2002)","url":"https://aclanthology.org/P02-1040/","publisher":"ACL Anthology","kind":"paper","accessed":"2026-12-21"},
    {"title":"Training Compute-Optimal Large Language Models (Hoffmann et al., 2022), §1 Introduction","url":"https://arxiv.org/abs/2203.15556","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"28.4 BLEU"라는 숫자를 보면 얼마나 잘했다는 걸까요?

초록의 주장, 곧 "더 좋고 더 싸다"는 6절의 표로만 확인돼요. 표를 읽을 줄 모르면 28.4가 이전보다 얼마나 큰 차이인지, 학습 비용 숫자가 어떻게 나왔는지, 어떤 부품이 성능을 만드는지 알 수 없어요. 이 페이지는 표 2·3·4를 차례로 읽고 숫자 몇 개를 직접 검산해요.

## 이름부터 알고 가요

- **BLEU**: 기계 번역 결과의 n-gram(연속 단어 n개)이 참조 번역에 얼마나 들어 있는지를 1~4-gram 정밀도의 기하 평균으로 재고, 너무 짧으면 벌점(brevity penalty)을 곱한 점수예요(Papineni 외, 2002). 0~100으로 적어요.
- **빔 탐색(Beam Search)**: 매 단계 확률이 높은 후보 문장 몇 개(빔 크기)만 남기며 생성하는 방법이에요.
- **앙상블(Ensemble)**: 여러 모델의 예측을 합쳐 쓰는 거예요. 표 2에서도 앙상블은 같은 모델 하나보다 점수와 비용이 모두 커요.
- **체크포인트 평균(Checkpoint Averaging)**: 학습 끝 무렵 저장한 여러 시점의 가중치를 평균해 모델 하나로 쓰는 거예요.
- **FLOPs**: 부동소수점 연산 횟수예요. 표 2의 학습 비용 단위예요.
- **F1**: 정밀도와 재현율의 조화 평균이에요. 표 4의 구문 분석 점수예요.

BLEU는 받아쓰기 채점과 비슷해요. 모범 답안에 있는 단어와 단어 묶음을 얼마나 맞게 썼는지 세고, 너무 짧게 써서 점수를 따려는 꼼수에는 감점을 줘요.

## 한 칸씩 따라가 봐요

처음엔 논문의 표 세 개가 있어요. 먼저 표 2를 숫자 그대로 옮겨요.

**표 2 · 번역 품질과 비용(newstest2014).**

| 모델 | EN-DE | EN-FR | 학습 FLOPs |
|---|---|---|---|
| ConvS2S 앙상블(이전 EN-DE 최고) | 26.36 | 41.29 | EN-DE 7.7·10¹⁹, EN-FR 1.2·10²¹ |
| Transformer 기본 | 27.3 | 38.1 | 3.3·10¹⁸ |
| Transformer 큰 모델 | 28.4 | 41.8 | 2.3·10¹⁹ |

Transformer 두 줄은 표 2에 비용이 하나씩만 적혀 있어서 그대로 옮겼어요. 이제 EN-DE 점수를 한 눈금 위에 하나씩 올려 봐요.

::: sketch
```json
{"caption": "표 2의 EN-DE 점수를 한 눈금에 놓고, 학습 비용을 검산하고, 표 3 (A)의 헤드 수 실험을 봐요", "kind": "frames", "width": 760, "height": 480, "frames": [{"title": "처음", "add": [{"id": "tt", "type": "text", "x": 24, "y": 40, "label": "표 2 · EN-DE BLEU (newstest2014)", "size": 22}, {"id": "sax", "type": "line", "x": 330, "y": 430, "x2": 700, "y2": 430, "tone": "gray"}, {"id": "st230", "type": "line", "x": 330.0, "y": 424, "x2": 330.0, "y2": 436, "tone": "gray"}, {"id": "sl230", "type": "text", "x": 318, "y": 456, "label": "23", "size": 18}, {"id": "st240", "type": "line", "x": 391.7, "y": 424, "x2": 391.7, "y2": 436, "tone": "gray"}, {"id": "sl240", "type": "text", "x": 380, "y": 456, "label": "24", "size": 18}, {"id": "st250", "type": "line", "x": 453.3, "y": 424, "x2": 453.3, "y2": 436, "tone": "gray"}, {"id": "sl250", "type": "text", "x": 442, "y": 456, "label": "25", "size": 18}, {"id": "st260", "type": "line", "x": 515.0, "y": 424, "x2": 515.0, "y2": 436, "tone": "gray"}, {"id": "sl260", "type": "text", "x": 503, "y": 456, "label": "26", "size": 18}, {"id": "st270", "type": "line", "x": 576.7, "y": 424, "x2": 576.7, "y2": 436, "tone": "gray"}, {"id": "sl270", "type": "text", "x": 565, "y": 456, "label": "27", "size": 18}, {"id": "st280", "type": "line", "x": 638.3, "y": 424, "x2": 638.3, "y2": 436, "tone": "gray"}, {"id": "sl280", "type": "text", "x": 627, "y": 456, "label": "28", "size": 18}, {"id": "st290", "type": "line", "x": 700.0, "y": 424, "x2": 700.0, "y2": 436, "tone": "gray"}, {"id": "sl290", "type": "text", "x": 688, "y": 456, "label": "29", "size": 18}], "note": "표 2의 영어→독일어(EN-DE) BLEU를 한 눈금 위에 놓아 봐요. 가로축은 ==23부터 29까지==만 보여 줘요. 점수 차가 몇 점이라 0부터 그리면 안 보이거든요."}, {"title": "이전 단일 모델", "add": [{"id": "n0", "type": "text", "x": 24, "y": 92, "label": "ByteNet", "size": 18}, {"id": "g0", "type": "line", "x": 330, "y": 92, "x2": 367.2, "y2": 92, "tone": "gray"}, {"id": "d0", "type": "box", "x": 368.2, "y": 84, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v0", "type": "text", "x": 262, "y": 92, "label": "23.75", "tone": "blue", "size": 18}, {"id": "n1", "type": "text", "x": 24, "y": 134, "label": "GNMT + RL", "size": 18}, {"id": "g1", "type": "line", "x": 330, "y": 134, "x2": 419.7, "y2": 134, "tone": "gray"}, {"id": "d1", "type": "box", "x": 420.7, "y": 126, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v1", "type": "text", "x": 262, "y": 134, "label": "24.6", "tone": "blue", "size": 18}, {"id": "n2", "type": "text", "x": 24, "y": 176, "label": "ConvS2S", "size": 18}, {"id": "g2", "type": "line", "x": 330, "y": 176, "x2": 454.2, "y2": 176, "tone": "gray"}, {"id": "d2", "type": "box", "x": 455.2, "y": 168, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v2", "type": "text", "x": 262, "y": 176, "label": "25.16", "tone": "blue", "size": 18}, {"id": "n3", "type": "text", "x": 24, "y": 218, "label": "MoE", "size": 18}, {"id": "g3", "type": "line", "x": 330, "y": 218, "x2": 507.9, "y2": 218, "tone": "gray"}, {"id": "d3", "type": "box", "x": 508.9, "y": 210, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v3", "type": "text", "x": 262, "y": 218, "label": "26.03", "tone": "blue", "size": 18}], "note": "이전 단일 모델 4개예요. ByteNet 23.75부터 MoE **26.03**까지예요.", "guess": {"ask": "앙상블 두 개 중 더 높은 점수는?", "choices": ["26.30", "26.36"], "answer": ["26.36"]}}, {"title": "이전 앙상블", "add": [{"id": "n4", "type": "text", "x": 24, "y": 260, "label": "GNMT + RL 앙상블", "size": 18}, {"id": "g4", "type": "line", "x": 330, "y": 260, "x2": 524.5, "y2": 260, "tone": "gray"}, {"id": "d4", "type": "box", "x": 525.5, "y": 252, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v4", "type": "text", "x": 262, "y": 260, "label": "26.30", "tone": "blue", "size": 18}, {"id": "n5", "type": "text", "x": 24, "y": 302, "label": "ConvS2S 앙상블", "size": 18}, {"id": "g5", "type": "line", "x": 330, "y": 302, "x2": 528.2, "y2": 302, "tone": "gray"}, {"id": "d5", "type": "box", "x": 529.2, "y": 294, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v5", "type": "text", "x": 262, "y": 302, "label": "26.36", "tone": "blue", "size": 18}, {"id": "best", "type": "line", "x": 537.2, "y": 70, "x2": 537.2, "y2": 416, "tone": "red"}, {"id": "bestl", "type": "text", "x": 372, "y": 70, "label": "이전 최고 26.36", "tone": "red", "size": 18}], "note": "여러 모델을 합친 앙상블 2개를 더해요. ConvS2S 앙상블 **26.36**이 ==이전 최고==예요. 빨간 세로선이에요.", "guess": {"ask": "Transformer 기본은 이전 최고보다 얼마나 높을까요?", "choices": ["−0.5", "+0.94", "+2.04"], "answer": ["+0.94"]}}, {"title": "Transformer 기본", "add": [{"id": "n6", "type": "text", "x": 24, "y": 344, "label": "Transformer 기본", "tone": "red", "size": 18}, {"id": "g6", "type": "line", "x": 330, "y": 344, "x2": 586.2, "y2": 344, "tone": "gray"}, {"id": "d6", "type": "box", "x": 587.2, "y": 336, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "v6", "type": "text", "x": 262, "y": 344, "label": "27.3", "tone": "red", "size": 18}], "note": "Transformer 기본 모델은 **27.3**으로, 이전 최고보다 0.94 높아요. 6.1절 말대로 기본 모델도 ==앙상블까지 포함해== 이전 모델을 모두 넘었어요."}, {"title": "Transformer 큰 모델", "add": [{"id": "n6", "type": "text", "x": 24, "y": 344, "label": "Transformer 기본", "size": 18}, {"id": "d6", "type": "box", "x": 587.2, "y": 336, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v6", "type": "text", "x": 262, "y": 344, "label": "27.3", "tone": "blue", "size": 18}, {"id": "n7", "type": "text", "x": 24, "y": 386, "label": "Transformer 큰 모델", "tone": "red", "size": 18}, {"id": "g7", "type": "line", "x": 330, "y": 386, "x2": 654.0, "y2": 386, "tone": "gray"}, {"id": "d7", "type": "box", "x": 655.0, "y": 378, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "v7", "type": "text", "x": 262, "y": 386, "label": "28.4", "tone": "red", "size": 18}], "note": "큰 모델은 **28.4**로, 이전 최고보다 **2.04** 높아요. 초록과 6.1절의 =='2 BLEU 넘게'==가 이 숫자예요.", "guess": {"ask": "12시간 × GPU 8장 × 9.5 TFLOPS는?", "choices": ["3.3e+18", "2.3e+19", "7.7e+19"], "answer": ["3.3e+18"]}}, {"title": "학습 비용 검산", "remove": ["tt", "sax", "st230", "sl230", "st240", "sl240", "st250", "sl250", "st260", "sl260", "st270", "sl270", "st280", "sl280", "st290", "sl290", "n0", "g0", "d0", "v0", "n1", "g1", "d1", "v1", "n2", "g2", "d2", "v2", "n3", "g3", "d3", "v3", "n4", "g4", "d4", "v4", "n5", "g5", "d5", "v5", "best", "bestl", "n6", "g6", "d6", "v6", "n7", "g7", "d7", "v7"], "add": [{"id": "ct", "type": "text", "x": 24, "y": 40, "label": "학습 비용 = 시간 × GPU 8장 × 9.5 TFLOPS", "size": 22}, {"id": "ch1", "type": "text", "x": 300, "y": 100, "label": "계산", "size": 18}, {"id": "ch2", "type": "text", "x": 520, "y": 100, "label": "표 2", "size": 18}, {"id": "ca0", "type": "text", "x": 24, "y": 150, "label": "기본: 12시간", "size": 20}, {"id": "cb0", "type": "text", "x": 300, "y": 150, "label": "3.28e+18", "tone": "red", "size": 20}, {"id": "cc0", "type": "text", "x": 520, "y": 150, "label": "3.3e+18", "size": 20}, {"id": "ca1", "type": "text", "x": 24, "y": 202, "label": "큰 모델: 3.5일", "size": 20}, {"id": "cb1", "type": "text", "x": 300, "y": 202, "label": "2.30e+19", "tone": "red", "size": 20}, {"id": "cc1", "type": "text", "x": 520, "y": 202, "label": "2.3e+19", "size": 20}, {"id": "ce", "type": "text", "x": 24, "y": 290, "label": "ConvS2S 앙상블: 7.7e+19", "size": 20}, {"id": "cr1", "type": "text", "x": 24, "y": 340, "label": "기본 모델은 약 23분의 1", "tone": "blue", "size": 20}, {"id": "cr2", "type": "text", "x": 24, "y": 384, "label": "큰 모델은 약 3.3분의 1", "tone": "blue", "size": 20}], "note": "학습 비용은 시간 × GPU 수 × GPU 하나의 성능 추정치예요(6.1절, 각주 5). 12시간 × 8장 × 9.5 TFLOPS = **3.28e+18**로 표 2의 3.3e+18과 맞아요. ConvS2S 앙상블의 ==약 23분의 1==이에요.", "guess": {"ask": "헤드 1개는 최고 설정보다 몇 BLEU 낮을까요?", "choices": ["0.4", "0.9", "1.5"], "answer": ["0.9"]}}, {"title": "표 3 (A) 헤드 수", "remove": ["ct", "ch1", "ch2", "ca0", "cb0", "cc0", "ca1", "cb1", "cc1", "ce", "cr1", "cr2"], "add": [{"id": "tt", "type": "text", "x": 24, "y": 40, "label": "표 3 (A) · 헤드 수 (개발 세트 newstest2013)", "size": 22}, {"id": "hax", "type": "line", "x": 330, "y": 430, "x2": 700, "y2": 430, "tone": "gray"}, {"id": "ht245", "type": "line", "x": 330.0, "y": 424, "x2": 330.0, "y2": 436, "tone": "gray"}, {"id": "hl245", "type": "text", "x": 310, "y": 456, "label": "24.5", "size": 18}, {"id": "ht250", "type": "line", "x": 453.3, "y": 424, "x2": 453.3, "y2": 436, "tone": "gray"}, {"id": "hl250", "type": "text", "x": 442, "y": 456, "label": "25", "size": 18}, {"id": "ht255", "type": "line", "x": 576.7, "y": 424, "x2": 576.7, "y2": 436, "tone": "gray"}, {"id": "hl255", "type": "text", "x": 557, "y": 456, "label": "25.5", "size": 18}, {"id": "ht260", "type": "line", "x": 700.0, "y": 424, "x2": 700.0, "y2": 436, "tone": "gray"}, {"id": "hl260", "type": "text", "x": 688, "y": 456, "label": "26", "size": 18}, {"id": "n10", "type": "text", "x": 24, "y": 110, "label": "헤드 1개", "tone": "red", "size": 18}, {"id": "g10", "type": "line", "x": 330, "y": 110, "x2": 419.7, "y2": 110, "tone": "gray"}, {"id": "d10", "type": "box", "x": 420.7, "y": 102, "w": 16, "h": 16, "tone": "red", "fill": "solid"}, {"id": "v10", "type": "text", "x": 262, "y": 110, "label": "24.9", "tone": "red", "size": 18}, {"id": "n11", "type": "text", "x": 24, "y": 166, "label": "헤드 4개", "size": 18}, {"id": "g11", "type": "line", "x": 330, "y": 166, "x2": 567.7, "y2": 166, "tone": "gray"}, {"id": "d11", "type": "box", "x": 568.7, "y": 158, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v11", "type": "text", "x": 262, "y": 166, "label": "25.5", "tone": "blue", "size": 18}, {"id": "n12", "type": "text", "x": 24, "y": 222, "label": "헤드 8개 (기본)", "size": 18}, {"id": "g12", "type": "line", "x": 330, "y": 222, "x2": 641.7, "y2": 222, "tone": "gray"}, {"id": "d12", "type": "box", "x": 642.7, "y": 214, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v12", "type": "text", "x": 262, "y": 222, "label": "25.8", "tone": "blue", "size": 18}, {"id": "n13", "type": "text", "x": 24, "y": 278, "label": "헤드 16개", "size": 18}, {"id": "g13", "type": "line", "x": 330, "y": 278, "x2": 641.7, "y2": 278, "tone": "gray"}, {"id": "d13", "type": "box", "x": 642.7, "y": 270, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v13", "type": "text", "x": 262, "y": 278, "label": "25.8", "tone": "blue", "size": 18}, {"id": "n14", "type": "text", "x": 24, "y": 334, "label": "헤드 32개", "size": 18}, {"id": "g14", "type": "line", "x": 330, "y": 334, "x2": 543.0, "y2": 334, "tone": "gray"}, {"id": "d14", "type": "box", "x": 544.0, "y": 326, "w": 16, "h": 16, "tone": "blue", "fill": "solid"}, {"id": "v14", "type": "text", "x": 262, "y": 334, "label": "25.4", "tone": "blue", "size": 18}], "note": "표 3 (A)는 계산량을 고정하고 헤드 수만 바꿨어요. 헤드 1개는 24.9로 최고 25.8보다 **0.9** 낮고, 32개도 25.4로 떨어져요. ==개발 세트 점수==라 표 2와 섞으면 안 돼요."}]}
```
:::

점 하나가 모델 하나예요. 파랑은 이미 놓은 점, 빨강은 이번에 놓은 점이에요. 가로축이 23부터 시작한다는 걸 기억해 둬요.

6.1절은 큰 모델이 앙상블을 포함한 이전 최고보다 EN-DE에서 2.0 BLEU 넘게 높고, 기본 모델도 이전 모든 모델을 넘었다고 말해요. 생성 설정은 빔 크기 4, 길이 벌점 α = 0.6, 최대 출력 길이는 입력 길이 + 50이에요. 기본 모델은 마지막 체크포인트 5개(10분 간격), 큰 모델은 20개를 평균했어요. 학습 비용은 "학습 시간 × GPU 수 × GPU 하나의 지속 성능 추정치"로 만든 숫자이고, P100은 9.5 TFLOPS(초당 9.5조 번 연산)로 놓았어요(각주 5).

**표 3 · 부품 실험(newstest2013 개발 세트, 기본 모델 25.8 기준).** (A) 계산량을 고정하고 헤드 수를 바꾸면 헤드 1개가 최고 설정보다 0.9 BLEU 낮고, 헤드가 너무 많아도 떨어져요. (B) 키 차원 d_k 값을 줄이면 나빠져요. (C) 모델이 클수록 좋아요. (D) 드롭아웃이 과적합을 크게 막아요. (E) 사인 위치 인코딩 대신 학습형 위치 임베딩을 써도 거의 같아요.

**표 4 · 영어 구문 분석(WSJ 23절).** 층 4개, d_model = 1024인 모델로 WSJ 약 4만 문장만 학습해 F1 91.3, 약 1700만 문장을 더한 준지도 학습에서 92.7이에요. 6.3절은 과제별 조정 없이도 RNN 문법(Recurrent Neural Network Grammar)을 빼면 이전 모델보다 좋았다고 적어요.

아래 코드는 "2.0 BLEU 넘게"와 학습 비용을 검산하고, BLEU 계산의 모양을 1·2-gram까지만 써서 보여 줘요.

```python
import math
from collections import Counter

prev_best_de = max(23.75, 24.6, 25.16, 26.03, 26.30, 26.36)   # 표 2의 이전 모델들
print("이전 최고 EN-DE:", prev_best_de, "/ big 차이:", round(28.4 - prev_best_de, 2),
      "/ base 차이:", round(27.3 - prev_best_de, 2))
p100 = 9.5e12                                                  # 각주 5: P100 9.5 TFLOPS
print("학습 비용 추정 base:", f"{12 * 3600 * 8 * p100:.2e}", "/ big:", f"{3.5 * 24 * 3600 * 8 * p100:.2e}")

def ngrams(words, n):
    return Counter(tuple(words[i:i + n]) for i in range(len(words) - n + 1))

def bleu2(cand, ref):
    c, r = cand.split(), ref.split()
    precs = []
    for n in (1, 2):
        cn, rn = ngrams(c, n), ngrams(r, n)
        match = sum(min(k, rn[g]) for g, k in cn.items())   # 참조에 있는 만큼만 인정(clip)
        precs.append(match / sum(cn.values()))
    bp = 1.0 if len(c) > len(r) else math.exp(1 - len(r) / len(c))  # 짧으면 벌점
    return precs, bp, bp * math.exp(sum(math.log(p) for p in precs) / 2)

precs, bp, score = bleu2("the cat on the mat", "the cat is on the mat")
print("정밀도(1,2-gram):", [round(p, 3) for p in precs], "짧음 벌점:", round(bp, 4), "BLEU-2:", round(score * 100, 1))
```

실행 결과

```text
이전 최고 EN-DE: 26.36 / big 차이: 2.04 / base 차이: 0.94
학습 비용 추정 base: 3.28e+18 / big: 2.30e+19
정밀도(1,2-gram): [1.0, 0.75] 짧음 벌점: 0.8187 BLEU-2: 70.9
```

계산한 비용(3.28e+18, 2.30e+19)은 표 2의 값과 맞아요. 후보 문장은 단어가 모두 참조에 있어서 1-gram 정밀도가 1.0이지만, "is"를 빠뜨려서 2-gram "cat on"이 틀리고 길이도 짧아 벌점을 받았어요.

**의미.** 7절은 어텐션만으로 된 첫 변환 모델이 두 번역 과제에서 새 최고 기록을 냈다고 정리하고, 텍스트가 아닌 입력과 출력(이미지·오디오·비디오)과 덜 순차적인 생성을 다음 과제로 둬요. 이후 대규모 언어 모델은 이 구조를 바탕으로 삼았어요. 예를 들어 Chinchilla 논문(2022) 서론은 대규모 언어 모델들을 "large autoregressive transformers (Vaswani et al., 2017)"라고 불러요.

## 이럴 땐 조심해요

- **논문 안의 불일치**: 초록과 표 2는 EN-FR 큰 모델을 41.8, 6.1절 본문은 41.0으로 적어요. 어느 쪽이 맞는지는 논문만으로 확인할 수 없어요.
- **세트를 섞지 마요**: 표 3(개발 세트)의 25.8과 표 2(시험 세트)의 27.3은 다른 데이터의 점수예요. 표 3에서는 체크포인트 평균도 하지 않았어요(6.2절).
- **잘린 눈금**: 위 그림의 가로축은 23부터 시작해요. 점 사이가 멀어 보여도 실제 차이는 몇 BLEU예요.
- **BLEU의 한계**: 단어 겹침만 세요. 뜻이 같아도 표현이 다르면 점수가 낮아요. 실제 BLEU는 4-gram까지 쓰니까 위 BLEU-2 숫자는 모양을 보여 주는 용도예요.
- **비용은 추정치**: 표 2의 FLOPs는 시간과 GPU 성능 가정으로 계산한 값이지, 연산을 직접 센 값이 아니에요.

## 스스로 확인해 봐요

::: check
"큰 모델이 앙상블 포함 이전 최고보다 2 BLEU 넘게 높다"를 표 2 숫자로 확인해 보세요.

이전 EN-DE 최고는 ConvS2S 앙상블 26.36이에요. 28.4 − 26.36 = 2.04로 2.0보다 커요.
:::

::: check
표 3 (A)가 "헤드 수만 바꾸고 계산량은 고정"할 수 있는 이유는 뭘까요?

헤드 수를 늘릴 때 헤드당 차원(d_k = d_v = 512/h)을 줄이니까, 전체 계산량이 거의 그대로예요(3.2.2절).
:::

::: check
안 보고 검산해 보기: 큰 모델은 P100 8장으로 3.5일 학습했어요. 표 2의 학습 비용 2.3·10¹⁹ 값이 어떻게 나오는지 계산 순서를 말해 보세요.

3.5일 × 24시간 × 3600초 = 302,400초예요. 여기에 GPU 8장과 9.5 TFLOPS(9.5 × 10¹²)를 곱하면 약 2.30 × 10¹⁹, 표 2의 값과 같아요.
:::
