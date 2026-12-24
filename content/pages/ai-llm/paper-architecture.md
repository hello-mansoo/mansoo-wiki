---
{
  "title": "모델 구조 한 장",
  "titleEn": "The Transformer Architecture (Figure 1)",
  "summary": "그림 1의 인코더 6층·디코더 6층을, 짧은 문장 하나의 모양이 바뀌는 순서로 읽어요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["transformer","paper","architecture"],
  "links": [
    {"to":"ai-llm/multi-head-attention","kind":"builds_on","reason":"그림 1의 어텐션 블록 세 종류가 모두 멀티헤드 어텐션이에요. 헤드 8개가 512차원을 64차원씩 나눠 보는 방식을 알아야 블록 안의 모양 변화가 보여요."},
    {"to":"ai-llm/ffn-residual-layernorm","kind":"builds_on","reason":"모든 블록 뒤의 'Add & Norm'은 LayerNorm(x + Sublayer(x))이에요. 잔차 연결로 입력과 출력을 더하니까 모든 부분층 출력이 512차원으로 같아야 해요."},
    {"to":"ai-llm/causal-mask","kind":"builds_on","reason":"디코더 첫 블록의 마스크가 뒤쪽 위치를 가려서, 어떤 위치의 예측도 그보다 앞의 출력만 보게 만들어요."},
    {"to":"ai-llm/encoder-decoder","kind":"then","reason":"그림 1은 인코더와 디코더를 모두 써요. 이후 언어 모델은 디코더 쪽만 남긴 구조로 갔고, 그 갈래를 다음 페이지에서 비교해요."},
    {"to":"ai-llm/autoregressive-decoding","kind":"then","reason":"그림 1의 맨 위 Softmax는 다음 토큰 하나의 확률만 내요. 문장을 끝까지 만들려면 이 출력을 다시 입력에 붙여 되풀이해야 해요."}
  ],
  "sources": [
    {"title":"Attention Is All You Need (Vaswani et al., NeurIPS 2017), §3.1–3.5, Figure 1–2, Table 3","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Language Models are Few-Shot Learners (Brown et al., 2020), §2.1 Model and Architectures","url":"https://arxiv.org/abs/2005.14165","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"OPT: Open Pre-trained Transformer Language Models (Zhang et al., 2022), Abstract","url":"https://arxiv.org/abs/2205.01068","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

논문 그림 1을 처음 보면 상자와 화살표가 잔뜩이에요. 그런데 데이터는 어디서 어디로, 어떤 모양으로 흘러갈까요?

"Attention Is All You Need" 논문의 그림 1(Figure 1)은 트랜스포머(Transformer) 전체를 한 장에 담았어요. 하지만 블록 이름만 봐서는 "무엇이 무엇으로 바뀌는지"가 안 보여요. 이 페이지는 짧은 번역 예 하나를 그림 1에 넣고, **각 블록을 지날 때 데이터의 모양(행 × 열)이 어떻게 바뀌는지** 따라가요.

모양을 따라가면 두 가지가 저절로 보여요. 어느 블록이 어느 블록의 결과를 쓰는지, 그리고 왜 모든 블록이 512차원을 지키는지요. 숫자는 기본(base) 모델 설정이고, 모두 논문 3절과 표 3에서 왔어요.

## 이름부터 알고 가요

- **인코더(encoder)**: 원문 토큰들을 읽어 연속 벡터 표현으로 바꾸는 쪽이에요. 논문은 이 결과를 z라고 불러요(3절).
- **디코더(decoder)**: 인코더 결과(z)와 지금까지 만든 출력을 보고 다음 토큰을 하나씩 만드는 쪽이에요.
- **부분층(sub-layer)**: 층 안의 블록 하나예요. 인코더 층에는 둘(셀프 어텐션, 피드포워드), 디코더 층에는 셋(마스크 셀프 어텐션, 인코더-디코더 어텐션, 피드포워드)이 있어요(3.1절).
- **질의·키·값(Query, Key, Value)**: 어텐션에서 위치마다 만드는 세 벡터예요. 줄여서 각각 Q, K, V 글자로 적어요. 질의를 키들과 비교해 가중치 표를 만들고, 그 가중치로 값들을 섞어요.
- **잔차 연결과 층 정규화(residual connection, layer normalization)**: 그림 1의 "Add & Norm" 상자예요. 부분층의 출력을 그 부분층의 입력에 더하고(잔차 연결), 층 정규화를 해요. 입력을 x, 부분층을 Sublayer라고 쓰면 LayerNorm(x + Sublayer(x))이에요.
- **모델 차원(d_model)**: 모든 부분층과 임베딩이 내놓는 벡터의 길이예요. 기본 모델은 512예요.
- **헤드(head)**: 멀티헤드 어텐션에서 따로 계산하는 어텐션 하나예요. 기본 모델은 헤드 수(h)가 8이고, 헤드 하나의 키·값 차원(d_k, d_v)이 64예요(3.2.2절).
- **피드포워드 안쪽 차원(d_ff)**: 피드포워드 망이 가운데에서 넓히는 차원이에요. 2048이에요(3.3절).
- **인코더-디코더 어텐션(encoder-decoder attention)**: 질의는 디코더에서, 키와 값은 인코더 출력에서 가져오는 어텐션이에요(3.2.3절).
- **로짓(logit)**: 확률로 바꾸기 전의 점수예요. 어휘의 단어마다 하나씩 나와요.

비유하면 **규격 트레이를 쓰는 조립 라인**이에요. 모든 작업대가 "가로 512칸짜리 트레이"를 받아 같은 규격의 트레이로 내보내요. 작업대 안에서는 트레이를 잠깐 넓히거나 쪼개도 되지만, 나갈 땐 늘 같은 규격이에요. 그래서 작업대를 6개든 더 많이든 이어 붙일 수 있어요.

## 처음엔 이렇게 생겼어요

- 원문: 토큰 3개예요. 예를 들어 "I", "love", "you"의 토큰 번호예요.
- 지금까지의 출력: 토큰 2개예요. 시작 기호(`<s>`)와 첫 번역 토큰 하나(예: "Ich")예요. 디코더 입력은 이렇게 **한 칸 오른쪽으로 민** 출력이에요(3.1절).
- 어휘: 영어-독일어(EN-DE) 실험의 공유 BPE 어휘 약 37000개예요(5.1절).
- 학습된 가중치: 임베딩 표 하나, 인코더 층 6개, 디코더 층 6개가 있어요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **모든 부분층은 (토큰 수, 512) 모양을 받아 같은 모양을 내놓아요. 어텐션 안에서만 헤드별로 64차원씩 나뉘었다가 다시 합쳐져요.**

::: sketch
```json
{"caption": "논문 그림 1을 아래에서 위로 한 블록씩 쌓으며, 블록마다 데이터 모양을 적었어요", "kind": "frames", "width": 720, "height": 720, "frames": [{"title": "처음", "add": [{"id": "te0", "type": "box", "x": 24, "y": 662, "w": 90, "h": 38, "label": "I", "size": 20}, {"id": "te1", "type": "box", "x": 124, "y": 662, "w": 90, "h": 38, "label": "love", "size": 20}, {"id": "te2", "type": "box", "x": 224, "y": 662, "w": 90, "h": 38, "label": "you", "size": 20}, {"id": "td0", "type": "box", "x": 376, "y": 662, "w": 90, "h": 38, "label": "<s>", "size": 20}, {"id": "td1", "type": "box", "x": 476, "y": 662, "w": 90, "h": 38, "label": "Ich", "size": 20}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "원문 토큰 3개는 인코더로,", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "디코더 입력 2개는 디코더로 들어가요", "size": 19}], "note": "논문 그림 1처럼 아래에서 위로 쌓아 가요. 왼쪽이 인코더, 오른쪽이 디코더예요. 디코더 입력은 시작 기호와 첫 번역 토큰, 곧 **한 칸 오른쪽으로 민 출력**이에요.", "guess": {"ask": "임베딩을 지나면 원문 표현의 모양은?", "choices": ["(3, 64)", "(3, 512)", "(3, 2048)"], "answer": ["(3, 512)"]}}, {"title": "임베딩", "add": [{"id": "benc_emb", "type": "box", "x": 24, "y": 588, "w": 320, "h": 56, "tone": "red"}, {"id": "nenc_emb", "type": "text", "x": 36, "y": 606, "label": "임베딩 + 위치 인코딩", "tone": "red", "size": 18}, {"id": "senc_emb", "type": "text", "x": 36, "y": 628, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "bdec_emb", "type": "box", "x": 376, "y": 588, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_emb", "type": "text", "x": 388, "y": 606, "label": "임베딩 + 위치 인코딩", "tone": "red", "size": 18}, {"id": "sdec_emb", "type": "text", "x": 388, "y": 628, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "aenc_emb", "type": "arrow", "x": 184, "y": 658, "x2": 184, "y2": 646, "tone": "red"}, {"id": "adec_emb", "type": "arrow", "x": 536, "y": 658, "x2": 536, "y2": 646, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "토큰마다 512차원 벡터 × √512", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "+ 같은 512차원 위치 인코딩", "size": 19}], "note": "토큰마다 임베딩 표에서 512차원 벡터를 꺼내 √512을 곱하고 위치 인코딩을 더해요. 원문은 **(3, 512)**, 디코더는 **(2, 512)** 모양이 돼요.", "guess": {"ask": "셀프 어텐션에서 헤드 하나의 Q·K·V 모양은?", "choices": ["(3, 64)", "(3, 512)", "(8, 64)"], "answer": ["(3, 64)"]}}, {"title": "인코더 셀프 어텐션", "remove": ["d2"], "add": [{"id": "benc_emb", "type": "box", "x": 24, "y": 588, "w": 320, "h": 56}, {"id": "nenc_emb", "type": "text", "x": 36, "y": 606, "label": "임베딩 + 위치 인코딩", "size": 18}, {"id": "bdec_emb", "type": "box", "x": 376, "y": 588, "w": 320, "h": 56}, {"id": "ndec_emb", "type": "text", "x": 388, "y": 606, "label": "임베딩 + 위치 인코딩", "size": 18}, {"id": "benc_attn", "type": "box", "x": 24, "y": 516, "w": 320, "h": 56, "tone": "red"}, {"id": "nenc_attn", "type": "text", "x": 36, "y": 534, "label": "셀프 어텐션", "tone": "red", "size": 18}, {"id": "senc_attn", "type": "text", "x": 36, "y": 556, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "aenc_emb", "type": "arrow", "x": 184, "y": 658, "x2": 184, "y2": 646}, {"id": "aenc_attn", "type": "arrow", "x": 184, "y": 586, "x2": 184, "y2": 574, "tone": "red"}, {"id": "adec_emb", "type": "arrow", "x": 536, "y": 658, "x2": 536, "y2": 646}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "헤드 8개, 헤드마다 Q·K·V (3, 64)", "size": 19}, {"id": "gt", "type": "text", "x": 24, "y": 96, "label": "헤드 하나의 가중치 표 (3, 3)", "size": 18}, {"id": "gc0", "type": "text", "x": 127, "y": 130, "label": "I", "size": 18}, {"id": "gc1", "type": "text", "x": 179, "y": 130, "label": "love", "size": 18}, {"id": "gc2", "type": "text", "x": 246, "y": 130, "label": "you", "size": 18}, {"id": "gr0", "type": "text", "x": 24, "y": 167, "label": "I", "size": 18}, {"id": "g0_0", "type": "box", "x": 104, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_1", "type": "box", "x": 168, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_2", "type": "box", "x": 232, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "gr1", "type": "text", "x": 24, "y": 207, "label": "love", "size": 18}, {"id": "g1_0", "type": "box", "x": 104, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "g1_1", "type": "box", "x": 168, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "g1_2", "type": "box", "x": 232, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "gr2", "type": "text", "x": 24, "y": 247, "label": "you", "size": 18}, {"id": "g2_0", "type": "box", "x": 104, "y": 230, "w": 58, "h": 34, "size": 18}, {"id": "g2_1", "type": "box", "x": 168, "y": 230, "w": 58, "h": 34, "size": 18}, {"id": "g2_2", "type": "box", "x": 232, "y": 230, "w": 58, "h": 34, "size": 18}], "note": "헤드 8개가 각자 Q·K·V 벡터를 (3, 64) 모양으로 만들고, 토큰끼리의 가중치 표 ==(3, 3)==를 계산해요. 헤드 8개의 결과를 이어 붙이면 다시 (3, 512)예요."}, {"title": "인코더 피드포워드", "remove": ["gt", "gc0", "gc1", "gc2", "gr0", "g0_0", "g0_1", "g0_2", "gr1", "g1_0", "g1_1", "g1_2", "gr2", "g2_0", "g2_1", "g2_2"], "add": [{"id": "benc_attn", "type": "box", "x": 24, "y": 516, "w": 320, "h": 56}, {"id": "nenc_attn", "type": "text", "x": 36, "y": 534, "label": "셀프 어텐션", "size": 18}, {"id": "benc_ffn", "type": "box", "x": 24, "y": 444, "w": 320, "h": 56, "tone": "red"}, {"id": "nenc_ffn", "type": "text", "x": 36, "y": 462, "label": "피드포워드", "tone": "red", "size": 18}, {"id": "senc_ffn", "type": "text", "x": 36, "y": 484, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "aenc_attn", "type": "arrow", "x": 184, "y": 586, "x2": 184, "y2": 574}, {"id": "aenc_ffn", "type": "arrow", "x": 184, "y": 514, "x2": 184, "y2": 502, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "위치마다 512 → 2048 → 512", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "가운데 모양은 (3, 2048)", "size": 19}], "note": "피드포워드는 위치마다 따로 512 → 2048 → 512로 넓혔다 줄여요. 안에서만 (3, 2048) 모양이고, 나올 땐 다시 **(3, 512)** 모양이에요."}, {"title": "인코더 6층 → z", "add": [{"id": "benc_ffn", "type": "box", "x": 24, "y": 444, "w": 320, "h": 56}, {"id": "nenc_ffn", "type": "text", "x": 36, "y": 462, "label": "피드포워드", "size": 18}, {"id": "bz", "type": "box", "x": 24, "y": 346, "w": 320, "h": 56, "tone": "red"}, {"id": "nz", "type": "text", "x": 36, "y": 364, "label": "인코더 출력 z", "tone": "red", "size": 18}, {"id": "sz", "type": "text", "x": 36, "y": 386, "label": "(3, 512)", "tone": "blue", "size": 18}, {"id": "aenc_ffn", "type": "arrow", "x": 184, "y": 514, "x2": 184, "y2": 502}, {"id": "az", "type": "arrow", "x": 184, "y": 442, "x2": 184, "y2": 404, "tone": "red"}, {"id": "fe", "type": "box", "x": 16, "y": 436, "w": 336, "h": 144}, {"id": "le", "type": "text", "x": 200, "y": 422, "label": "층 6개 반복", "tone": "red", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "두 부분층을 층 6개가 차례로 반복", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "인코더 출력(z) 모양 (3, 512)", "size": 19}], "note": "이 두 부분층을 층 6개가 차례로 되풀이하면 인코더 출력 **z**가 나와요. 모양은 (3, 512) 그대로예요. 모양이 같으니 몇 층이든 쌓을 수 있어요.", "guess": {"ask": "디코더 마스크 셀프 어텐션의 가중치 표 모양은?", "choices": ["(2, 2)", "(2, 3)", "(3, 3)"], "answer": ["(2, 2)"]}}, {"title": "디코더 마스크 어텐션", "remove": ["d2"], "add": [{"id": "bz", "type": "box", "x": 24, "y": 346, "w": 320, "h": 56}, {"id": "nz", "type": "text", "x": 36, "y": 364, "label": "인코더 출력 z", "size": 18}, {"id": "bdec_mask", "type": "box", "x": 376, "y": 516, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_mask", "type": "text", "x": 388, "y": 534, "label": "마스크 셀프 어텐션", "tone": "red", "size": 18}, {"id": "sdec_mask", "type": "text", "x": 388, "y": 556, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "az", "type": "arrow", "x": 184, "y": 442, "x2": 184, "y2": 404}, {"id": "adec_mask", "type": "arrow", "x": 536, "y": 586, "x2": 536, "y2": 574, "tone": "red"}, {"id": "le", "type": "text", "x": 200, "y": 422, "label": "층 6개 반복", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "자기보다 뒤 칸은 가려요", "size": 19}, {"id": "gt", "type": "text", "x": 24, "y": 96, "label": "가중치 표 (2, 2), 오른쪽 위가 0", "size": 18}, {"id": "gc0", "type": "text", "x": 118, "y": 130, "label": "<s>", "size": 18}, {"id": "gc1", "type": "text", "x": 181, "y": 130, "label": "Ich", "size": 18}, {"id": "gr0", "type": "text", "x": 24, "y": 167, "label": "<s>", "size": 18}, {"id": "g0_0", "type": "box", "x": 104, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_1", "type": "box", "x": 168, "y": 150, "w": 58, "h": 34, "label": "0", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "gr1", "type": "text", "x": 24, "y": 207, "label": "Ich", "size": 18}, {"id": "g1_0", "type": "box", "x": 104, "y": 190, "w": 58, "h": 34, "size": 18}, {"id": "g1_1", "type": "box", "x": 168, "y": 190, "w": 58, "h": 34, "size": 18}], "note": "디코더 첫 부분층이에요. 가중치 표는 (2, 2)인데, **자기보다 뒤 칸은 가려서** 0이 돼요. 그래서 첫 행(시작 기호)은 자기 자신만 봐요.", "guess": {"ask": "인코더-디코더 어텐션의 가중치 표 모양은?", "choices": ["(2, 2)", "(2, 3)", "(3, 2)"], "answer": ["(2, 3)"]}}, {"title": "인코더-디코더 어텐션", "add": [{"id": "bdec_mask", "type": "box", "x": 376, "y": 516, "w": 320, "h": 56}, {"id": "ndec_mask", "type": "text", "x": 388, "y": 534, "label": "마스크 셀프 어텐션", "size": 18}, {"id": "bdec_cross", "type": "box", "x": 376, "y": 444, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_cross", "type": "text", "x": 388, "y": 462, "label": "인코더-디코더 어텐션", "tone": "red", "size": 18}, {"id": "sdec_cross", "type": "text", "x": 388, "y": 484, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "adec_mask", "type": "arrow", "x": 536, "y": 586, "x2": 536, "y2": 574}, {"id": "adec_cross", "type": "arrow", "x": 536, "y": 514, "x2": 536, "y2": 502, "tone": "red"}, {"id": "zx", "type": "arrow", "x": 346, "y": 374, "x2": 372, "y2": 472, "tone": "red"}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "Q: 디코더 2개 · K·V: 인코더 3개", "size": 19}, {"id": "gt", "type": "text", "x": 24, "y": 96, "label": "가중치 표 (2, 3)", "size": 18}, {"id": "gc0", "type": "text", "x": 127, "y": 130, "label": "I", "size": 18}, {"id": "gc1", "type": "text", "x": 179, "y": 130, "label": "love", "size": 18}, {"id": "gc2", "type": "text", "x": 246, "y": 130, "label": "you", "size": 18}, {"id": "g0_1", "type": "box", "x": 168, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g0_2", "type": "box", "x": 232, "y": 150, "w": 58, "h": 34, "size": 18}, {"id": "g1_2", "type": "box", "x": 232, "y": 190, "w": 58, "h": 34, "size": 18}], "note": "질의(Q)는 디코더 2개 위치에서, 키(K)·값(V)은 인코더 출력(z)의 3개 위치에서 와요. 그래서 가중치 표가 ==(2, 3)==이고, 디코더의 각 위치가 원문 전체를 봐요."}, {"title": "디코더 피드포워드", "remove": ["gt", "gc0", "gc1", "gc2", "gr0", "g0_0", "g0_1", "g0_2", "gr1", "g1_0", "g1_1", "g1_2"], "add": [{"id": "bdec_cross", "type": "box", "x": 376, "y": 444, "w": 320, "h": 56}, {"id": "ndec_cross", "type": "text", "x": 388, "y": 462, "label": "인코더-디코더 어텐션", "size": 18}, {"id": "bdec_ffn", "type": "box", "x": 376, "y": 372, "w": 320, "h": 56, "tone": "red"}, {"id": "ndec_ffn", "type": "text", "x": 388, "y": 390, "label": "피드포워드", "tone": "red", "size": 18}, {"id": "sdec_ffn", "type": "text", "x": 388, "y": 412, "label": "(2, 512)", "tone": "blue", "size": 18}, {"id": "adec_cross", "type": "arrow", "x": 536, "y": 514, "x2": 536, "y2": 502}, {"id": "adec_ffn", "type": "arrow", "x": 536, "y": 442, "x2": 536, "y2": 430, "tone": "red"}, {"id": "zx", "type": "arrow", "x": 346, "y": 374, "x2": 372, "y2": 472}, {"id": "fd", "type": "box", "x": 368, "y": 364, "w": 336, "h": 216}, {"id": "ld", "type": "text", "x": 552, "y": 350, "label": "층 6개 반복", "tone": "red", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "디코더 층 6개를 지나도 (2, 512)", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "모든 부분층이 모양을 지켜요", "size": 19}], "note": "피드포워드까지 지나면 디코더 층 하나가 끝나요. 이 세 부분층을 층 6개가 되풀이해도 모양은 **(2, 512)** 그대로예요.", "guess": {"ask": "Linear를 지나면 모양은?", "choices": ["(2, 512)", "(2, 37000)", "(37000, 512)"], "answer": ["(2, 37000)"]}}, {"title": "Linear", "add": [{"id": "bdec_ffn", "type": "box", "x": 376, "y": 372, "w": 320, "h": 56}, {"id": "ndec_ffn", "type": "text", "x": 388, "y": 390, "label": "피드포워드", "size": 18}, {"id": "blinear", "type": "box", "x": 376, "y": 270, "w": 320, "h": 56, "tone": "red"}, {"id": "nlinear", "type": "text", "x": 388, "y": 288, "label": "Linear (로짓)", "tone": "red", "size": 18}, {"id": "slinear", "type": "text", "x": 388, "y": 310, "label": "(2, 37000)", "tone": "blue", "size": 18}, {"id": "adec_ffn", "type": "arrow", "x": 536, "y": 442, "x2": 536, "y2": 430}, {"id": "alinear", "type": "arrow", "x": 536, "y": 370, "x2": 536, "y2": 328, "tone": "red"}, {"id": "ld", "type": "text", "x": 552, "y": 350, "label": "층 6개 반복", "size": 18}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "어휘 약 37000개마다 점수 하나", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "임베딩과 가중치를 공유해요", "size": 19}], "note": "Linear가 위치마다 어휘 약 37000개 각각의 점수(로짓)를 내요. 모양이 넓어져서 **(2, 37000)** 모양이 돼요."}, {"title": "Softmax", "add": [{"id": "blinear", "type": "box", "x": 376, "y": 270, "w": 320, "h": 56}, {"id": "nlinear", "type": "text", "x": 388, "y": 288, "label": "Linear (로짓)", "size": 18}, {"id": "bsoftmax", "type": "box", "x": 376, "y": 194, "w": 320, "h": 56, "tone": "red"}, {"id": "nsoftmax", "type": "text", "x": 388, "y": 212, "label": "Softmax (확률)", "tone": "red", "size": 18}, {"id": "ssoftmax", "type": "text", "x": 388, "y": 234, "label": "(2, 37000)", "tone": "blue", "size": 18}, {"id": "alinear", "type": "arrow", "x": 536, "y": 370, "x2": 536, "y2": 328}, {"id": "asoftmax", "type": "arrow", "x": 536, "y": 268, "x2": 536, "y2": 252, "tone": "red"}, {"id": "out", "type": "text", "x": 388, "y": 166, "label": "마지막 행 → 다음 토큰 확률", "tone": "red", "size": 19}, {"id": "d1", "type": "text", "x": 24, "y": 40, "label": "행마다 Softmax → 합이 1인 확률", "size": 19}, {"id": "d2", "type": "text", "x": 24, "y": 70, "label": "마지막 행 = 다음 토큰의 분포", "size": 19}], "note": "행마다 Softmax로 확률로 바꿔요. **마지막 행이 다음(세 번째) 출력 토큰의 확률 분포**예요. 생성할 땐 여기서 고른 토큰을 디코더 입력 뒤에 붙이고 디코더 쪽만 다시 돌아요."}]}
```
:::

논문 그림처럼 아래에서 위로 쌓여요. 상자마다 첫 줄은 블록 이름, 파란 둘째 줄은 그 블록을 지난 데이터의 모양이에요. 부분층 상자에는 뒤따르는 Add & Norm까지 들어 있다고 봐요. 빨강은 이번에 새로 쌓은 블록이고, 왼쪽 위에는 그 블록 안에서 일어나는 일을 적었어요. 회색 "0" 칸은 마스크가 가린 자리예요.

같은 모양 변화와 파라미터 수 어림을 코드로 계산해 봐요. 편향과 층 정규화의 파라미터까지 넣고, 임베딩 표 하나를 세 곳(인코더 입력, 디코더 입력, 마지막 Linear)이 함께 쓴다고(3.4절) 셌어요.

```python
N, d_model, h, d_ff = 6, 512, 8, 2048
d_k = d_model // h            # 3.2.2절: d_k = d_v = d_model / h
V = 37000                     # 5.1절: 공유 BPE 어휘 "약 37000"

src_len, tgt_len = 3, 2
print("헤드 하나의 차원 d_k =", d_k)
print("인코더 입력:", (src_len, d_model))
print("헤드 하나의 Q, K, V:", (src_len, d_k), "/ 가중치 표:", (src_len, src_len))
print("FFN 안쪽:", (src_len, d_ff), "-> 바깥:", (src_len, d_model))
print("디코더 마스크 셀프 어텐션 가중치:", (tgt_len, tgt_len))
print("인코더-디코더 어텐션 가중치:", (tgt_len, src_len))
print("최종 Linear 출력(로짓):", (tgt_len, V))

mha = 4 * (d_model * d_model + d_model)            # W_Q, W_K, W_V, W_O
ffn = d_model * d_ff + d_ff + d_ff * d_model + d_model
ln = 2 * d_model
enc_layer = mha + ffn + 2 * ln
dec_layer = 2 * mha + ffn + 3 * ln
emb = V * d_model
total = N * enc_layer + N * dec_layer + emb
print(f"인코더 층 {enc_layer:,} x6 = {N*enc_layer:,}")
print(f"디코더 층 {dec_layer:,} x6 = {N*dec_layer:,}")
print(f"임베딩 {emb:,}")
print(f"합계 약 {total/1e6:.1f}M (표 3: 65M)")
```

실행 결과

```text
헤드 하나의 차원 d_k = 64
인코더 입력: (3, 512)
헤드 하나의 Q, K, V: (3, 64) / 가중치 표: (3, 3)
FFN 안쪽: (3, 2048) -> 바깥: (3, 512)
디코더 마스크 셀프 어텐션 가중치: (2, 2)
인코더-디코더 어텐션 가중치: (2, 3)
최종 Linear 출력(로짓): (2, 37000)
인코더 층 3,152,384 x6 = 18,914,304
디코더 층 4,204,032 x6 = 25,224,192
임베딩 18,944,000
합계 약 63.1M (표 3: 65M)
```

어림은 6310만(63.1M)으로, 표 3의 6500만(65M)보다 약 200만 적어요. 논문이 어휘 크기를 "약 37000"으로만 적었고 구현 세부를 모두 밝히지 않아서, 이 차이의 원인은 확인할 수 없어요. 그래도 파라미터가 어디에 몰리는지는 보여요. 층마다 피드포워드가 어텐션의 약 두 배이고, 임베딩 표 하나가 전체의 약 30%예요.

## 왜 이렇게 돼요?

1. 잔차 연결은 입력(x)과 부분층 출력을 더해요. 더하려면 모양이 같아야 해서, 3.1절은 모든 부분층과 임베딩의 출력을 512차원(d_model)으로 맞춘다고 말해요.
2. 헤드를 8개로 나누되 헤드마다 64차원으로 줄여요. 그래서 3.2.2절 말대로 전체 계산량은 512차원 헤드 하나일 때와 비슷해요.
3. 디코더는 "아직 만들지 않은 토큰"을 보면 안 돼요. 입력을 한 칸 밀고 뒤쪽을 가리면, 어떤 위치의 예측도 그보다 앞의 출력만 써요(3.1절). 그래서 학습 때 모든 위치를 한 번에 계산해도 반칙이 없어요.
4. 인코더-디코더 어텐션이 키와 값을 인코더에서 가져오니까, 원문은 인코더에서 한 번만 계산하고 디코더 층 6개가 모두 다시 써요.
5. 임베딩에 √512(√d_model)를 곱하는 이유는 논문에 적혀 있지 않아요. 이 페이지에서도 추측하지 않아요.

::: why
"잔차 연결은 더하기다" 하나 때문에 모든 부분층이 같은 모양을 지켜야 하고, 같은 모양을 지키니까 층을 마음대로 쌓을 수 있어요. 그림 1의 "× N"이 그 결과예요.
:::

## 이럴 땐 조심해요

- **정규화 위치**: 이 논문은 부분층 뒤에 정규화하는 LayerNorm(x + Sublayer(x)) 방식이에요. GPT-3 논문(2.1절)은 GPT-2를 따라 "pre-normalization"을 쓴다고 적어요. 같은 이름의 트랜스포머라도 이 위치가 다를 수 있어요.
- **디코더만 쓰는 모델**: OPT처럼 오늘날 많은 언어 모델은 "decoder-only" 구조예요(OPT 초록). 인코더와 인코더-디코더 어텐션 블록이 없고, 마스크 셀프 어텐션과 피드포워드만 쌓아요.
- **그림에 없는 것**: 드롭아웃 위치(5.4절), 어휘 크기, 학습 설정은 그림 1에 없어요.
- **긴 입력**: 가중치 표가 (토큰 수 × 토큰 수)라서 길이가 두 배면 표는 네 배가 돼요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**인코더 층 (부분층 2개)**

1. 셀프 어텐션: 원문끼리, 가림 없음
2. 피드포워드
:::
::: col
**디코더 층 (부분층 3개)**

1. 마스크 셀프 어텐션: 출력끼리, 뒤쪽 가림
2. 인코더-디코더 어텐션: 질의는 디코더, 키·값은 인코더
3. 피드포워드
:::
::::

함수 이어 붙이기로 보면 인코더 층 하나는 이런 모양이에요. 같은 모양을 받아 같은 모양을 돌려주는 함수라서, 반복문으로 몇 번이든 이어 부를 수 있어요.

```python
def encoder_layer(x):                 # x: (토큰 수, 512)
    y = add_norm(x, self_attn(x))     # LayerNorm(x + SelfAttn(x))
    return add_norm(y, ffn(y))        # LayerNorm(y + FFN(y)), 여전히 (토큰 수, 512)

for layer in range(6):
    x = encoder_layer(x)
```

일상에서는 **전원 플러그 규격**과 비슷해요. 모든 멀티탭이 같은 규격의 플러그를 받아 같은 규격의 콘센트를 내주니까, 몇 개든 이어 꽂을 수 있죠.

::: fold
**JavaScript를 안다면**

JavaScript로 쓰면 같은 모양을 받아 같은 모양을 돌려주는 함수를 `reduce` 메서드로 이어 부르는 모양이에요.

```js
const encoderLayer = (x) => {
  const y = addNorm(x, selfAttn(x));
  return addNorm(y, ffn(y));
};
const z = Array.from({ length: 6 }).reduce((x) => encoderLayer(x), input);
```
:::

## 스스로 확인해 봐요

::: check
인코더-디코더 어텐션의 가중치 표가 (2, 3)인 이유를 질의와 키가 어디서 오는지로 설명해 보세요.

질의는 디코더의 위치 2개에서, 키는 인코더 출력의 원문 위치 3개에서 와요. 가중치 표는 (질의 개수, 키 개수)예요.
:::

::: check
피드포워드의 안쪽 차원을 2048에서 4096으로 바꾸면 층 출력의 모양은 어떻게 될까요?

그대로 (토큰 수, 512)예요. 안에서만 넓어졌다가 다시 512로 줄어요. 표 3 (C)의 d_ff 4096 실험이 바로 이 경우예요.
:::

::: check
안 보고 그림 1을 다시 그려 보세요. 디코더 층의 부분층 세 개를 순서대로 말할 수 있나요?

마스크 멀티헤드 셀프 어텐션 → 인코더-디코더 어텐션 → 피드포워드예요. 각각 뒤에 Add & Norm이 붙어요.
:::
