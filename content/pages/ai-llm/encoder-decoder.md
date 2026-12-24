---
{
  "title": "인코더·디코더·디코더 전용",
  "titleEn": "Encoder · Decoder · Decoder-only",
  "summary": "입력을 한꺼번에 읽는 인코더, 하나씩 쓰는 디코더. 어텐션이 볼 수 있는 범위만 달라요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["transformer","encoder","decoder"],
  "links": [
    {"to":"ai-llm/self-attention","kind":"builds_on","reason":"인코더와 디코더의 차이는 셀프 어텐션에서 '누가 누구를 볼 수 있느냐'(전부 / 앞쪽만 / 다른 문장)를 바꾼 것뿐이에요. 셀프 어텐션을 먼저 알면 세 가지 어텐션이 한 계산으로 보여요."},
    {"to":"ai-llm/causal-mask","kind":"then","reason":"디코더의 셀프 어텐션이 앞쪽만 보게 만드는 장치가 인과 마스크예요(§3.2.3). 인과 마스크를 보면 가려진 칸이 실제로 어떻게 0이 되는지 알 수 있어요."},
    {"to":"ai-llm/autoregressive-decoding","kind":"then","reason":"디코더는 출력을 한 번에 하나씩 만들고, 방금 만든 토큰을 다음 입력 뒤에 붙여요(§3). 자기회귀 생성은 디코더의 이 반복을 단계별로 따라가요."},
    {"to":"ai-llm/prefill-decode","kind":"related","reason":"디코더 전용 모델은 프롬프트 전체를 한 번에 처리(프리필)한 뒤 토큰을 하나씩 만들어요(디코드). 인코더·디코더의 '한꺼번에 읽기'와 '하나씩 쓰기' 차이가 서빙 비용의 두 단계가 돼요."}
  ],
  "sources": [
    {"title":"Attention Is All You Need, §3 Model Architecture · §3.1 · §3.2.3 Applications of Attention (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-21"},
    {"title":"BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding, §1 · §3 (Devlin et al., 2019)","url":"https://arxiv.org/abs/1810.04805","publisher":"arXiv:1810.04805","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"I like cats"를 "나는 고양이를 좋아한다"로 옮기려면 어떤 일을 해야 할까요?

두 가지 일이 섞여 있어요. 원문은 **처음부터 끝까지 다 읽어도** 돼요. 반면 번역문은 **한 토큰씩** 써야 하고, 아직 안 쓴 뒷부분은 볼 수 없어요. 트랜스포머(Transformer) 논문은 이 두 일을 나눠서, 원문을 읽는 인코더와 번역문을 쓰는 디코더를 두었어요(§3). 이후 모델들은 둘 중 하나만 떼어 쓰기도 해요.

## 이름부터 알고 가요

- **인코더(Encoder)**: 입력 토큰열 (x1, …, xn)을 같은 길이의 벡터열 z = (z1, …, zn)로 바꾸는 부분이에요(§3).
- **디코더(Decoder)**: z를 참고하며 출력 토큰을 한 번에 하나씩 만드는 부분이에요. 앞서 만든 토큰을 다음 입력으로 다시 써요. 이런 방식을 자기회귀(Auto-regressive)라고 해요(§3).
- **셀프 어텐션(Self-Attention)**: 한 문장 안의 토큰끼리 서로 보는 어텐션이에요. 질의(Query, Q), 키(Key, K), 값(Value, V)이 모두 같은 문장에서 와요.
- **교차 어텐션(Cross-Attention)**: 질의는 디코더에서, 키와 값은 인코더 출력에서 오는 어텐션이에요. 논문은 encoder-decoder attention이라고 불러요(§3.2.3).
- **인코더 전용(Encoder-only)**: 인코더만 쌓은 모델이에요. BERT는 "다층 양방향 트랜스포머 인코더"예요(BERT §3).
- **디코더 전용(Decoder-only)**: 교차 어텐션 없이, 앞쪽만 보는 셀프 어텐션 층만 쌓은 모델이에요. 프롬프트와 지금까지 만든 토큰을 한 줄로 이어 입력으로 써요. BERT 논문은 OpenAI GPT를 "모든 토큰이 이전 토큰만 볼 수 있는 왼쪽→오른쪽 구조"로 설명해요(BERT §1).

통역사에 빗대 볼까요? 인코더는 연설문 전체를 먼저 읽어 두는 눈이고, 디코더는 한 마디씩 말하는 입이에요. 입은 이미 말한 것만 기억하고, 필요할 때마다 연설문을 다시 들춰 봐요. 그 들춰 보기가 교차 어텐션이에요.

## 한 칸씩 따라가 봐요

처음엔 원문 토큰 3개와 번역문 토큰 3개가 있어요. 학습 때 디코더 입력은 정답 번역문을 **한 칸 밀고** 맨 앞에 시작 토큰(`<s>`)을 붙인 거예요. 논문 §3.1이 말하는 "출력 임베딩을 한 위치 밀어 넣기"예요.

규칙은 하나예요. 논문의 세 가지 어텐션(§3.2.3)은 계산 방식이 같고, **볼 수 있는 범위**만 달라요.

::: sketch
```json
{"caption": "인코더·디코더·교차 어텐션, 그리고 디코더 전용에서 '누가 누구를 볼 수 있는지'", "kind": "frames", "width": 720, "height": 480, "frames": [{"title": "처음", "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "학습 때 넣는 세 줄", "size": 20}, {"id": "rl0", "type": "text", "x": 24, "y": 110, "label": "원문", "size": 18}, {"id": "tk0_0", "type": "box", "x": 190, "y": 88, "w": 116, "h": 44, "label": "I", "size": 18}, {"id": "tk0_1", "type": "box", "x": 318, "y": 88, "w": 116, "h": 44, "label": "like", "size": 18}, {"id": "tk0_2", "type": "box", "x": 446, "y": 88, "w": 116, "h": 44, "label": "cats", "size": 18}, {"id": "rl1", "type": "text", "x": 24, "y": 240, "label": "디코더 입력", "size": 18}, {"id": "tk1_0", "type": "box", "x": 190, "y": 218, "w": 116, "h": 44, "label": "<s>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tk1_1", "type": "box", "x": 318, "y": 218, "w": 116, "h": 44, "label": "나는", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tk1_2", "type": "box", "x": 446, "y": 218, "w": 116, "h": 44, "label": "고양이를", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "tk1_3", "type": "box", "x": 574, "y": 218, "w": 116, "h": 44, "label": "좋아한다", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rl2", "type": "text", "x": 24, "y": 350, "label": "맞힐 정답", "size": 18}, {"id": "tk2_0", "type": "box", "x": 190, "y": 328, "w": 116, "h": 44, "label": "나는", "size": 18}, {"id": "tk2_1", "type": "box", "x": 318, "y": 328, "w": 116, "h": 44, "label": "고양이를", "size": 18}, {"id": "tk2_2", "type": "box", "x": 446, "y": 328, "w": 116, "h": 44, "label": "좋아한다", "size": 18}, {"id": "tk2_3", "type": "box", "x": 574, "y": 328, "w": 116, "h": 44, "label": "</s>", "size": 18}, {"id": "sh0", "type": "arrow", "x": 248, "y": 264, "x2": 248, "y2": 326, "tone": "red"}, {"id": "sh1", "type": "arrow", "x": 376, "y": 264, "x2": 376, "y2": 326, "tone": "red"}, {"id": "sh2", "type": "arrow", "x": 504, "y": 264, "x2": 504, "y2": 326, "tone": "red"}, {"id": "sh3", "type": "arrow", "x": 632, "y": 264, "x2": 632, "y2": 326, "tone": "red"}], "note": "원문은 I like cats예요. 디코더 입력은 정답 번역문을 ==한 칸 밀고== 맨 앞에 시작 토큰(`<s>`)을 붙인 거예요. 빨간 화살표처럼 위치마다 **바로 다음 토큰**이 정답이에요(§3.1)."}, {"title": "인코더 셀프 어텐션", "remove": ["rl0", "tk0_0", "tk0_1", "tk0_2", "rl1", "tk1_0", "tk1_1", "tk1_2", "tk1_3", "rl2", "tk2_0", "tk2_1", "tk2_2", "tk2_3", "sh0", "sh1", "sh2", "sh3"], "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "① 인코더 셀프 어텐션: 원문끼리", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "9칸 중 9칸이 보여요", "size": 19}, {"id": "hc0", "type": "text", "x": 166, "y": 90, "label": "I", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "like", "size": 18}, {"id": "hc2", "type": "text", "x": 332, "y": 90, "label": "cats", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 132, "label": "I", "size": 18}, {"id": "g0_0", "type": "box", "x": 130, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "hr1", "type": "text", "x": 24, "y": 178, "label": "like", "size": 18}, {"id": "g1_0", "type": "box", "x": 130, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g1_1", "type": "box", "x": 220, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "hr2", "type": "text", "x": 24, "y": 224, "label": "cats", "size": 18}, {"id": "g2_0", "type": "box", "x": 130, "y": 204, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g2_1", "type": "box", "x": 220, "y": 204, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g2_2", "type": "box", "x": 310, "y": 204, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "인코더에서는 원문의 모든 토큰이 원문 전체를 봐요. 9칸이 ==모두 파래요==. 원문은 이미 다 주어졌으니까 뒤를 봐도 반칙이 아니에요.", "guess": {"ask": "디코더 셀프 어텐션 4 × 4 표에서 보이는 칸은 몇 개일까요?", "choices": ["4개", "10개", "16개"], "answer": ["10개"]}}, {"title": "디코더 셀프 어텐션", "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "② 디코더 셀프 어텐션: 앞쪽만", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "16칸 중 10칸이 보여요", "size": 19}, {"id": "hc0", "type": "text", "x": 157, "y": 90, "label": "<s>", "size": 18}, {"id": "hc1", "type": "text", "x": 244, "y": 90, "label": "나는", "size": 18}, {"id": "hc2", "type": "text", "x": 316, "y": 90, "label": "고양이를", "size": 18}, {"id": "hc3", "type": "text", "x": 406, "y": 90, "label": "좋아한다", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 132, "label": "<s>", "size": 18}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_3", "type": "box", "x": 400, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr1", "type": "text", "x": 24, "y": 178, "label": "나는", "size": 18}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_3", "type": "box", "x": 400, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr2", "type": "text", "x": 24, "y": 224, "label": "고양이를", "size": 18}, {"id": "g2_3", "type": "box", "x": 400, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr3", "type": "text", "x": 24, "y": 270, "label": "좋아한다", "size": 18}, {"id": "g3_0", "type": "box", "x": 130, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g3_1", "type": "box", "x": 220, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g3_2", "type": "box", "x": 310, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g3_3", "type": "box", "x": 400, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "디코더 셀프 어텐션은 ==자기와 그 앞만== 봐요. 대각선 위 6칸이 가려져서 16칸 중 **10칸**만 보여요. 가리는 장치가 인과 마스크예요.", "guess": {"ask": "교차 어텐션 표의 모양(행 × 열)은?", "choices": ["4 × 4", "4 × 3", "3 × 4"], "answer": ["4 × 3"]}}, {"title": "교차 어텐션", "remove": ["hc3", "g0_3", "g1_3", "g2_3", "g3_3"], "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "③ 교차 어텐션: 행은 디코더, 열은 원문", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "12칸 중 12칸이 보여요", "size": 19}, {"id": "hc0", "type": "text", "x": 166, "y": 90, "label": "I", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "like", "size": 18}, {"id": "hc2", "type": "text", "x": 332, "y": 90, "label": "cats", "size": 18}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "교차 어텐션은 질의(행)를 디코더에서, 키와 값(열)을 인코더 출력에서 가져와요. 모양은 **4 × 3**이고 ==12칸 모두== 보여요(§3.2.3)."}, {"title": "위치마다 정답", "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "② 그대로, 행마다 맞힐 다음 토큰", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "네 위치의 문제를 한 번에 풀어요", "size": 19}, {"id": "hc0", "type": "text", "x": 157, "y": 90, "label": "<s>", "size": 18}, {"id": "hc1", "type": "text", "x": 244, "y": 90, "label": "나는", "size": 18}, {"id": "hc2", "type": "text", "x": 316, "y": 90, "label": "고양이를", "size": 18}, {"id": "hc3", "type": "text", "x": 406, "y": 90, "label": "좋아한다", "size": 18}, {"id": "g0_1", "type": "box", "x": 220, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_2", "type": "box", "x": 310, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_3", "type": "box", "x": 400, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_2", "type": "box", "x": 310, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_3", "type": "box", "x": 400, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g2_3", "type": "box", "x": 400, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g3_3", "type": "box", "x": 400, "y": 250, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "pd0", "type": "text", "x": 504, "y": 132, "label": "→ 나는", "tone": "red", "size": 18}, {"id": "pd1", "type": "text", "x": 504, "y": 178, "label": "→ 고양이를", "tone": "red", "size": 18}, {"id": "pd2", "type": "text", "x": 504, "y": 224, "label": "→ 좋아한다", "tone": "red", "size": 18}, {"id": "pd3", "type": "text", "x": 504, "y": 270, "label": "→ </s>", "tone": "red", "size": 18}], "note": "행마다 오른쪽의 빨간 토큰을 맞혀요. `<s>` 행은 '나는', '나는' 행은 '고양이를'… 뒤를 못 보니까 ==베낄 수가 없어서==, 네 위치를 한 번에 학습해도 반칙이 없어요.", "guess": {"ask": "원문과 번역문을 한 줄로 이으면 '나는' 행은 몇 칸을 볼까요?", "choices": ["1칸", "4칸", "6칸"], "answer": ["4칸"]}}, {"title": "디코더 전용", "remove": ["pd0", "pd1", "pd2", "pd3"], "add": [{"id": "t1", "type": "text", "x": 24, "y": 36, "label": "디코더 전용: 원문과 번역문을 한 줄로", "size": 20}, {"id": "t2", "type": "text", "x": 24, "y": 440, "label": "36칸 중 21칸이 보여요", "size": 19}, {"id": "hc0", "type": "text", "x": 166, "y": 90, "label": "I", "size": 18}, {"id": "hc1", "type": "text", "x": 246, "y": 90, "label": "like", "size": 18}, {"id": "hc2", "type": "text", "x": 332, "y": 90, "label": "cats", "size": 18}, {"id": "hc3", "type": "text", "x": 424, "y": 90, "label": "나는", "size": 18}, {"id": "hc4", "type": "text", "x": 496, "y": 90, "label": "고양이를", "size": 18}, {"id": "hc5", "type": "text", "x": 586, "y": 90, "label": "좋아한다", "size": 18}, {"id": "hr0", "type": "text", "x": 24, "y": 132, "label": "I", "size": 18}, {"id": "g0_4", "type": "box", "x": 490, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g0_5", "type": "box", "x": 580, "y": 112, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr1", "type": "text", "x": 24, "y": 178, "label": "like", "size": 18}, {"id": "g1_4", "type": "box", "x": 490, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g1_5", "type": "box", "x": 580, "y": 158, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr2", "type": "text", "x": 24, "y": 224, "label": "cats", "size": 18}, {"id": "g2_4", "type": "box", "x": 490, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g2_5", "type": "box", "x": 580, "y": 204, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr3", "type": "text", "x": 24, "y": 270, "label": "나는", "tone": "red", "size": 18}, {"id": "g3_0", "type": "box", "x": 130, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_1", "type": "box", "x": 220, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_2", "type": "box", "x": 310, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_3", "type": "box", "x": 400, "y": 250, "w": 84, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "g3_4", "type": "box", "x": 490, "y": 250, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "g3_5", "type": "box", "x": 580, "y": 250, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr4", "type": "text", "x": 24, "y": 316, "label": "고양이를", "size": 18}, {"id": "g4_0", "type": "box", "x": 130, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_1", "type": "box", "x": 220, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_2", "type": "box", "x": 310, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_3", "type": "box", "x": 400, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_4", "type": "box", "x": 490, "y": 296, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g4_5", "type": "box", "x": 580, "y": 296, "w": 84, "h": 40, "label": "×", "tone": "gray", "fill": "solid", "size": 18}, {"id": "hr5", "type": "text", "x": 24, "y": 362, "label": "좋아한다", "size": 18}, {"id": "g5_0", "type": "box", "x": 130, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_1", "type": "box", "x": 220, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_2", "type": "box", "x": 310, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_3", "type": "box", "x": 400, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_4", "type": "box", "x": 490, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "g5_5", "type": "box", "x": 580, "y": 342, "w": 84, "h": 40, "tone": "blue", "fill": "hachure"}], "note": "디코더 전용 모델은 원문 뒤에 번역문을 이어 붙여 한 줄로 읽어요. 빨간 '나는' 행은 ==원문 3개와 자기 자신==까지 4칸을 봐요. 교차 어텐션 없이도 원문을 볼 수 있는 거예요. 36칸 중 **21칸**이 보여요."}]}
```
:::

행이 질의, 열이 키예요. 파란 칸은 그 행의 토큰이 그 열의 토큰을 볼 수 있다는 뜻이고, 회색 × 칸은 가려진 자리예요.

```python
src = ["I", "like", "cats"]                        # 인코더 입력 (원문)
tgt_in = ["<s>", "나는", "고양이를", "좋아한다"]     # 디코더 입력 (한 칸 민 번역문)
tgt_out = ["나는", "고양이를", "좋아한다", "</s>"]   # 디코더가 맞힐 정답

def show(title, rows, cols, can_see):
    print(title)
    for i, r in enumerate(rows):
        print(" ", r, "→", [c for j, c in enumerate(cols) if can_see(i, j)])

show("① 인코더 셀프 어텐션 (Q, K, V 모두 원문)", src, src, lambda i, j: True)
show("② 디코더 셀프 어텐션 (앞쪽만)", tgt_in, tgt_in, lambda i, j: j <= i)
show("③ 교차 어텐션 (Q는 디코더, K·V는 인코더 출력)", tgt_in, src, lambda i, j: True)
print("위치별 정답:", list(zip(tgt_in, tgt_out)))
```

실행 결과

```text
① 인코더 셀프 어텐션 (Q, K, V 모두 원문)
  I → ['I', 'like', 'cats']
  like → ['I', 'like', 'cats']
  cats → ['I', 'like', 'cats']
② 디코더 셀프 어텐션 (앞쪽만)
  <s> → ['<s>']
  나는 → ['<s>', '나는']
  고양이를 → ['<s>', '나는', '고양이를']
  좋아한다 → ['<s>', '나는', '고양이를', '좋아한다']
③ 교차 어텐션 (Q는 디코더, K·V는 인코더 출력)
  <s> → ['I', 'like', 'cats']
  나는 → ['I', 'like', 'cats']
  고양이를 → ['I', 'like', 'cats']
  좋아한다 → ['I', 'like', 'cats']
위치별 정답: [('<s>', '나는'), ('나는', '고양이를'), ('고양이를', '좋아한다'), ('좋아한다', '</s>')]
```

디코더의 위치 i는 "번역문의 i번째까지 + 원문 전체"를 보고 i+1번째 토큰을 맞혀요. 학습 때는 네 위치를 한꺼번에 계산하고, 실제로 번역할 때는 `<s>`부터 한 토큰씩 만들어 붙여요.

인코더와 디코더는 각각 같은 층을 N = 6번 쌓고, 블록마다 잔차 연결과 층 정규화가 붙어요(§3.1). 인코더 마지막 층의 출력이 디코더 **모든 층**의 교차 어텐션에 K, V로 들어가요.

## 왜 이렇게 돼요?

1. **인코더가 전부 보는 이유**: 원문은 이미 다 주어져 있어요. "like"의 뜻을 정할 때 뒤의 "cats"를 봐도 반칙이 아니에요.
2. **디코더가 앞쪽만 보는 이유**: 실제로 번역할 때는 뒤 토큰이 아직 없어요. 학습 때 뒤를 보게 하면 정답을 베끼는 법만 배워요. 그래서 학습과 사용의 조건을 맞춰요(§3.1).
3. **교차 어텐션이 있는 이유**: 디코더가 "고양이를"을 쓸 차례에 원문의 "cats"를 찾아봐야 해요. 지금 무엇을 쓸 차례인지 아는 디코더가 질의를 내고, 원문을 아는 인코더가 키와 값을 내요.
4. **하나만 떼어 쓰는 이유**: 문장 분류처럼 출력이 짧으면 인코더만으로 충분해요(BERT). 글을 이어 쓰는 일이면 입력과 출력을 한 줄로 이어 붙이고 디코더만 써도 돼요. 원문도 "앞쪽 토큰"이 되니까, 교차 어텐션 대신 셀프 어텐션이 원문을 봐요.

## 이럴 땐 조심해요

- **디코더 전용의 대가**: 프롬프트도 앞쪽만 보는 어텐션으로 처리해서, 프롬프트 앞쪽 토큰은 뒤쪽 토큰을 못 봐요. 인코더는 양방향으로 봐요.
- **인코더 전용의 한계**: BERT는 가려 둔 토큰을 양쪽 문맥으로 맞히도록 학습해요(masked language model, BERT §1). 다음 토큰을 하나씩 이어 쓰도록 학습한 모델이 아니라서 긴 글 생성에는 맞지 않아요.
- **생성은 차례대로**: 학습 때는 정답을 알아서 모든 위치를 한꺼번에 계산하지만, 생성할 때는 토큰마다 한 번씩 돌아야 해요. 이 비용을 줄이는 게 KV 캐시예요.
- **교차 어텐션 비용**: 디코더 토큰 m개 × 인코더 토큰 n개짜리 표가 층마다 생겨요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**인코더**

- 볼 수 있는 범위: 전부(양방향)
- 입력을 한 번에 처리
- 예: BERT
:::
::: col
**디코더 (전용)**

- 볼 수 있는 범위: 앞쪽만
- 출력을 하나씩 생성
- 예: GPT 계열
:::
::::

::: fold
**JavaScript를 안다면**

인코더는 배열 전체를 받아 `map` 메서드로 한 번에 바꾸는 함수와 닮았어요. 디코더는 `for` 반복문 안에서 지금까지 만든 결과 배열을 다시 입력으로 넣고, 다음 원소를 하나씩 붙이는 함수와 닮았어요.
:::

## 스스로 확인해 봐요

::: check
번역을 학습할 때 디코더 입력이 정답 번역문을 "한 칸 민" 것이어야 하는 이유는 뭘까요?

위치 i의 출력이 i+1번째 정답을 맞혀야 하니까, 입력 위치 i에는 i번째까지의 정답만 있어야 해요. 밀지 않으면 맞힐 토큰이 이미 입력에 들어 있어요.
:::

::: check
교차 어텐션에서 Q, K, V는 각각 어디서 올까요?

Q는 디코더 이전 층의 출력, K와 V는 인코더의 출력에서 와요(§3.2.3).
:::

::: check
디코더 전용 모델로 번역하려면 원문을 어떻게 넣으면 될까요? 위 그림의 마지막 장면을 안 보고 설명해 보세요.

원문 뒤에 번역문을 이어 붙인 한 줄을 입력으로 써요. 번역문 토큰은 앞쪽에 있는 원문을 셀프 어텐션으로 볼 수 있어서, 교차 어텐션의 역할을 대신해요.
:::
