---
{
  "title": "사전 학습",
  "titleEn": "Pretraining (self-supervised next-token prediction)",
  "summary": "정답 표시 없는 많은 글로 다음 토큰을 맞히는 연습을 시켜 모델의 바탕을 만들어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["llm","training","loss"],
  "links": [
    {"to":"ai-llm/next-token-prediction","kind":"builds_on","reason":"사전 학습의 과제가 바로 다음 토큰 예측이에요. 글 자체가 정답을 품고 있어서 사람이 표시를 붙이지 않아도 돼요."},
    {"to":"ai-llm/causal-mask","kind":"builds_on","reason":"인과 마스크가 있어서 사전 학습은 한 문장의 모든 위치를 한 번의 순전파로 함께 채점할 수 있어요. 위치마다 자기 뒤를 못 보니까요."},
    {"to":"ai-llm/sft","kind":"then","reason":"사전 학습만 한 모델은 글을 이어 쓸 뿐 지시를 따르는 법은 배운 적이 없어요. 같은 손실을 질문-답 예시에 쓰는 게 지도 미세조정이에요."},
    {"to":"ai-llm/scaling-laws","kind":"builds_on","reason":"사전 학습에서 모델 크기와 학습 토큰 수를 정하는 근거가 스케일링 법칙이에요. GPT-3와 Chinchilla의 토큰 수 차이가 여기서 나와요."},
    {"to":"data-db/sampling-bias","kind":"related","reason":"사전 학습 말뭉치는 세상 글의 표본이에요. 표본에 많이 실린 관점과 오류가 모델에도 그대로 실리는 건 표본 편향과 같은 원리예요."}
  ],
  "sources": [
    {"title":"Language Models are Few-Shot Learners (Brown et al., 2020), Table 2.1, §2.2, Appendix B","url":"https://arxiv.org/abs/2005.14165","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Training Compute-Optimal Large Language Models (Hoffmann et al., 2022), Table 1","url":"https://arxiv.org/abs/2203.15556","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

언어 과제마다 사람이 정답을 붙인 데이터를 수만 개씩 만들 수 있을까요? 너무 비싸요. 그런데 글 자체에는 이미 정답이 들어 있어요. "나는 밥을 ___"의 정답은 원문의 다음 단어죠.

**사전 학습(pretraining)**은 이 성질을 이용해요. 웹과 책 같은 많은 글에서 다음 토큰을 맞히는 연습을 시켜요. 이 단계에서 모델은 문법, 사실, 글의 흐름을 가중치에 담아요. 그 뒤의 미세조정이나 프롬프트 활용은 모두 이 바탕 위에서 일어나요.

## 이름부터 알고 가요

- **자기 지도 학습(self-supervised learning)**: 사람이 정답을 붙이지 않고 데이터 자체에서 정답을 만드는 학습이에요. 여기서는 "다음 토큰"이 정답이에요.
- **말뭉치(corpus)**: 학습에 쓰는 글 모음이에요.
- **교차 엔트로피(cross-entropy) 손실**: 모델이 정답 토큰에 준 확률이 p일 때 log(1/p), 곧 −log p예요. 정답에 확률을 많이 줄수록 작아져요.
- **퍼플렉서티(perplexity)**: 평균 손실에 exp를 씌운 값이에요. "평균적으로 몇 개 후보 사이에서 헷갈리는가"로 읽어요.
- **에폭(epoch)**: 데이터 전체를 한 번 다 보는 거예요.

비유하면 빈칸 채우기 문제집인데, 문제와 답안지를 책 한 권에서 저절로 만들어 내는 셈이에요.

## 한 칸씩 따라가 봐요

처음엔 문장 3개짜리 말뭉치와, 아무것도 모르는 모델이 있어요. 글을 한 칸 밀어 (앞 토큰 → 정답) 쌍을 만들고, 모델이 정답에 준 확률로 위치마다 손실을 매겨요. 학습은 이 평균 손실을 줄이는 방향으로 가중치를 움직이는 거예요.

::: sketch
```json
{"caption": "문장 3개짜리 말뭉치에서 다음 토큰 손실을 학습 전, 앞 1토큰, 앞 2토큰으로 채점해요", "kind": "frames", "width": 800, "height": 450, "frames": [{"title": "말뭉치", "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "나는", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "밥을", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "먹었다", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "t1_0", "type": "box", "x": 24, "y": 84.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t1_1", "type": "box", "x": 114, "y": 84.0, "w": 84, "h": 36, "label": "나는", "size": 18}, {"id": "t1_2", "type": "box", "x": 204, "y": 84.0, "w": 84, "h": 36, "label": "빵을", "size": 18}, {"id": "t1_3", "type": "box", "x": 294, "y": 84.0, "w": 84, "h": 36, "label": "먹었다", "size": 18}, {"id": "t1_4", "type": "box", "x": 384, "y": 84.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "t2_0", "type": "box", "x": 24, "y": 128.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t2_1", "type": "box", "x": 114, "y": 128.0, "w": 84, "h": 36, "label": "너는", "size": 18}, {"id": "t2_2", "type": "box", "x": 204, "y": 128.0, "w": 84, "h": 36, "label": "밥을", "size": 18}, {"id": "t2_3", "type": "box", "x": 294, "y": 128.0, "w": 84, "h": 36, "label": "샀다", "size": 18}, {"id": "t2_4", "type": "box", "x": 384, "y": 128.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "h0", "type": "text", "x": 500, "y": 58, "label": "말뭉치 3문장", "size": 20}, {"id": "h1", "type": "text", "x": 500, "y": 96, "label": "<s> = 문장 시작", "tone": "gray", "size": 18}, {"id": "h2", "type": "text", "x": 500, "y": 128, "label": "<eos> = 문장 끝", "tone": "gray", "size": 18}, {"id": "q", "type": "text", "x": 24, "y": 236, "label": "정답 표시는 없어요. 글 자체가 정답이에요.", "size": 20}], "note": "아주 작은 말뭉치예요. 문장 3개에 시작 표시 `<s>`와 끝 표시 `<eos>`를 붙였어요. 사람이 붙인 정답은 ==하나도 없어요==."}, {"title": "한 칸 밀기", "remove": ["q"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "나는", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "밥을", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "먹었다", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr0", "type": "box", "x": 24, "y": 214, "w": 178, "h": 44, "label": "<s> → 나는", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr1", "type": "box", "x": 210, "y": 214, "w": 178, "h": 44, "label": "나는 → 밥을", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr2", "type": "box", "x": 396, "y": 214, "w": 178, "h": 44, "label": "밥을 → 먹었다", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr3", "type": "box", "x": 582, "y": 214, "w": 178, "h": 44, "label": "먹었다 → <eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pt", "type": "text", "x": 24, "y": 188, "label": "한 칸씩 밀어 (앞 토큰 → 정답) 쌍을 만들어요", "size": 19}, {"id": "cnt", "type": "text", "x": 24, "y": 300, "label": "문장 3개 × 4쌍 = 학습 쌍 12개", "size": 20}], "note": "글을 한 칸 밀면 (앞 토큰 → 정답) 쌍이 저절로 생겨요. 1번 문장에서 4쌍, 모두 **12쌍**이에요. 이게 사전 학습의 문제지예요.", "guess": {"ask": "후보 7개에 똑같이 1/7을 주면 한 자리의 손실은?", "choices": ["0", "1.946", "7"], "answer": ["1.946"]}}, {"title": "학습 전", "remove": ["pr0", "pr1", "pr2", "pr3", "pt", "cnt"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "나는", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "밥을", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "먹었다", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "u0", "type": "box", "x": 24, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul0", "type": "text", "x": 24, "y": 322, "label": "나는", "size": 18}, {"id": "u1", "type": "box", "x": 132, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul1", "type": "text", "x": 132, "y": 322, "label": "밥을", "size": 18}, {"id": "u2", "type": "box", "x": 240, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul2", "type": "text", "x": 240, "y": 322, "label": "먹었다", "size": 18}, {"id": "u3", "type": "box", "x": 348, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul3", "type": "text", "x": 348, "y": 322, "label": "<eos>", "size": 18}, {"id": "u4", "type": "box", "x": 456, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul4", "type": "text", "x": 456, "y": 322, "label": "빵을", "size": 18}, {"id": "u5", "type": "box", "x": 564, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul5", "type": "text", "x": 564, "y": 322, "label": "너는", "size": 18}, {"id": "u6", "type": "box", "x": 672, "y": 240, "w": 64, "h": 60, "tone": "gray", "fill": "hachure"}, {"id": "ul6", "type": "text", "x": 672, "y": 322, "label": "샀다", "size": 18}, {"id": "ut", "type": "text", "x": 24, "y": 200, "label": "학습 전: 후보 7개에 똑같이 1/7", "size": 20}, {"id": "ul", "type": "text", "x": 24, "y": 372, "label": "어느 위치든 손실 = log 7 = 1.946", "tone": "red", "size": 20}, {"id": "up", "type": "text", "x": 24, "y": 410, "label": "퍼플렉서티 = 7.00 (7개 중에서 헤매는 셈)", "size": 19}], "note": "학습 전 모델은 아무것도 몰라서 후보 7개에 똑같이 1/7을 준다고 해 봐요. 그러면 어느 자리든 손실은 log 7 = **1.946**, 퍼플렉서티는 ==7.00==이에요."}, {"title": "확률표", "remove": ["u0", "ul0", "u1", "ul1", "u2", "ul2", "u3", "ul3", "u4", "ul4", "u5", "ul5", "u6", "ul6", "ut", "ul", "up"], "add": [{"id": "tt", "type": "text", "x": 24, "y": 196, "label": "앞 토큰 하나를 보고 센 확률표", "size": 20}, {"id": "r0", "type": "text", "x": 24, "y": 238, "label": "<s> → 나는 2/3 · 너는 1/3", "size": 19}, {"id": "r1", "type": "text", "x": 24, "y": 278, "label": "나는 → 밥을 1/2 · 빵을 1/2", "size": 19}, {"id": "r2", "type": "text", "x": 24, "y": 318, "label": "밥을 → 먹었다 1/2 · 샀다 1/2", "tone": "red", "size": 19}, {"id": "r3", "type": "text", "x": 24, "y": 358, "label": "먹었다 → <eos> 1", "size": 19}, {"id": "r4", "type": "text", "x": 424, "y": 238, "label": "빵을 → 먹었다 1", "size": 19}, {"id": "r5", "type": "text", "x": 424, "y": 278, "label": "너는 → 밥을 1", "size": 19}, {"id": "r6", "type": "text", "x": 424, "y": 318, "label": "샀다 → <eos> 1", "size": 19}], "note": "앞 토큰 하나만 보는 모델이 낼 수 있는 가장 좋은 확률표는 ==세어 본 비율==이에요. 이 표가 12쌍의 평균 손실을 가장 작게 만들어요. **밥을** 다음은 두 가지가 한 번씩 나와서 반반이에요.", "guess": {"ask": "'밥을 → 먹었다' 자리의 손실은?", "choices": ["0", "0.693", "1.946"], "answer": ["0.693"]}}, {"title": "1번 문장 손실", "remove": ["tt", "r0", "r1", "r2", "r3", "r4", "r5", "r6"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "나는", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "밥을", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "먹었다", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr0", "type": "box", "x": 24, "y": 214, "w": 178, "h": 44, "label": "<s> → 나는", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr1", "type": "box", "x": 210, "y": 214, "w": 178, "h": 44, "label": "나는 → 밥을", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr2", "type": "box", "x": 396, "y": 214, "w": 178, "h": 44, "label": "밥을 → 먹었다", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pr3", "type": "box", "x": 582, "y": 214, "w": 178, "h": 44, "label": "먹었다 → <eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "pp0", "type": "text", "x": 30, "y": 284, "label": "p = 0.667", "size": 18}, {"id": "pl0", "type": "text", "x": 30, "y": 316, "label": "손실 0.405", "size": 18}, {"id": "pp1", "type": "text", "x": 216, "y": 284, "label": "p = 0.500", "size": 18}, {"id": "pl1", "type": "text", "x": 216, "y": 316, "label": "손실 0.693", "tone": "red", "size": 18}, {"id": "pp2", "type": "text", "x": 402, "y": 284, "label": "p = 0.500", "size": 18}, {"id": "pl2", "type": "text", "x": 402, "y": 316, "label": "손실 0.693", "tone": "red", "size": 18}, {"id": "pp3", "type": "text", "x": 588, "y": 284, "label": "p = 1.000", "size": 18}, {"id": "pl3", "type": "text", "x": 588, "y": 316, "label": "손실 0.000", "size": 18}, {"id": "pt", "type": "text", "x": 24, "y": 188, "label": "1번 문장의 위치별 손실 = log(1/p)", "size": 19}, {"id": "sum", "type": "text", "x": 24, "y": 372, "label": "합 1.792: 헷갈린 자리에서 손실이 커요", "size": 19}], "note": "이 표로 1번 문장을 채점해요. 손실은 log(1/p)라서 p = 1이면 0, p = 0.5면 **0.693**이에요. 헷갈린 자리(나는 → ?, 밥을 → ?)에서 손실이 커요."}, {"title": "평균 손실", "remove": ["pr0", "pr1", "pr2", "pr3", "pp0", "pl0", "pp1", "pl1", "pp2", "pl2", "pp3", "pl3", "pt", "sum"], "add": [{"id": "t0_0", "type": "box", "x": 24, "y": 40.0, "w": 84, "h": 36, "label": "<s>", "size": 18}, {"id": "t0_1", "type": "box", "x": 114, "y": 40.0, "w": 84, "h": 36, "label": "나는", "size": 18}, {"id": "t0_2", "type": "box", "x": 204, "y": 40.0, "w": 84, "h": 36, "label": "밥을", "size": 18}, {"id": "t0_3", "type": "box", "x": 294, "y": 40.0, "w": 84, "h": 36, "label": "먹었다", "size": 18}, {"id": "t0_4", "type": "box", "x": 384, "y": 40.0, "w": 84, "h": 36, "label": "<eos>", "size": 18}, {"id": "at", "type": "text", "x": 24, "y": 196, "label": "12쌍의 평균 손실", "size": 20}, {"id": "an0", "type": "text", "x": 24, "y": 248, "label": "학습 전", "size": 19}, {"id": "ab0", "type": "box", "x": 190, "y": 230, "w": 300.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "av0", "type": "text", "x": 502.0, "y": 248, "label": "1.946 (퍼플렉서티 7.00)", "tone": "gray", "size": 19}, {"id": "an1", "type": "text", "x": 24, "y": 302, "label": "앞 1토큰", "size": 19}, {"id": "ab1", "type": "box", "x": 190, "y": 284, "w": 60.2, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "av1", "type": "text", "x": 262.2, "y": 302, "label": "0.390 (퍼플렉서티 1.48)", "size": 19}, {"id": "an", "type": "text", "x": 24, "y": 410, "label": "'밥을' 다음은 여전히 반반이에요", "tone": "red", "size": 19}], "note": "12쌍을 모두 채점하면 평균 손실이 1.946에서 **0.390**으로, 퍼플렉서티는 7.00에서 1.48로 줄어요. 그래도 0은 안 돼요. 앞 토큰 하나만으로는 ==밥을 다음을 정할 수 없으니까요==.", "guess": {"ask": "앞 두 토큰을 보면 평균 손실은?", "choices": ["더 커져요", "그대로예요", "더 작아져요"], "answer": ["더 작아져요"]}}, {"title": "앞 2토큰", "add": [{"id": "an2", "type": "text", "x": 24, "y": 356, "label": "앞 2토큰", "size": 19}, {"id": "ab2", "type": "box", "x": 190, "y": 338, "w": 42.3, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "av2", "type": "text", "x": 244.3, "y": 356, "label": "0.275 (퍼플렉서티 1.32)", "tone": "red", "size": 19}, {"id": "an", "type": "text", "x": 24, "y": 410, "label": "나는 밥을 → 먹었다 · 너는 밥을 → 샀다 (확률 1)", "tone": "red", "size": 19}], "note": "앞 두 토큰을 보면 '나는 밥을' 다음은 먹었다, '너는 밥을' 다음은 샀다로 갈려요. 평균 손실이 **0.275**까지 내려가요. ==맥락을 더 볼수록== 다음 토큰을 더 잘 맞혀요."}]}
```
:::

파란 칸은 지금 채점하는 문장이나 쌍이고, 빨강은 손실이 큰 곳이에요. 막대 길이는 평균 손실이에요.

그림의 숫자는 아래 코드로 계산했어요. 앞 토큰 k개만 보는 모델에게 가장 좋은 확률표는 말뭉치에서 센 비율이에요. 그 표가 이 말뭉치의 평균 손실을 가장 작게 만들거든요. 실제 모델은 이 표를 세지 않고, 경사 하강법으로 훨씬 긴 맥락을 보며 같은 손실을 줄여요.

```python
import math
from collections import Counter, defaultdict

corpus = ["나는 밥을 먹었다", "나는 빵을 먹었다", "너는 밥을 샀다"]
sents = [["<s>"] + s.split() + ["<eos>"] for s in corpus]

def examples(k):                     # (앞 k개 토큰, 정답인 다음 토큰) 쌍
    return [(tuple(w[max(0, i - k):i]), w[i]) for w in sents for i in range(1, len(w))]

def train(k):                        # 앞 k개만 보는 모델이 낼 수 있는 최선의 확률표
    counts = defaultdict(Counter)
    for ctx, nxt in examples(k):
        counts[ctx][nxt] += 1
    return lambda ctx, nxt: counts[ctx][nxt] / sum(counts[ctx].values())

def avg_loss(k, prob):               # 위치마다 log(1/p)의 평균
    pairs = examples(k)
    return sum(math.log(1 / prob(ctx, nxt)) for ctx, nxt in pairs) / len(pairs)

vocab = {nxt for _, nxt in examples(1)}
print("학습 쌍", len(examples(1)), "개, 다음 토큰 후보", len(vocab), "개")
for name, k, prob in [("학습 전(모두 1/7)", 1, lambda c, n: 1 / len(vocab)),
                      ("앞 1토큰", 1, train(1)), ("앞 2토큰", 2, train(2))]:
    loss = avg_loss(k, prob)
    print(f"{name}: 평균 손실 {loss:.3f}, 퍼플렉서티 {math.exp(loss):.2f}")

p1 = train(1)
for ctx, nxt in examples(1)[:4]:
    print(f"  {ctx[0]} -> {nxt}: p={p1(ctx, nxt):.3f}, 손실 {math.log(1 / p1(ctx, nxt)):.3f}")
```

실행 결과

```text
학습 쌍 12 개, 다음 토큰 후보 7 개
학습 전(모두 1/7): 평균 손실 1.946, 퍼플렉서티 7.00
앞 1토큰: 평균 손실 0.390, 퍼플렉서티 1.48
앞 2토큰: 평균 손실 0.275, 퍼플렉서티 1.32
  <s> -> 나는: p=0.667, 손실 0.405
  나는 -> 밥을: p=0.500, 손실 0.693
  밥을 -> 먹었다: p=0.500, 손실 0.693
  먹었다 -> <eos>: p=1.000, 손실 0.000
```

실제 규모는 이래요. GPT-3 논문은 1억 2500만~1750억 파라미터의 8개 모델을 **모두 3000억 토큰**으로 학습했고, 컨텍스트 2048토큰을 꽉 채운 시퀀스로 학습했다고 적어요(표 2.1, 부록 B). 데이터 묶음마다 뽑는 비율을 달리해서, 3000억 토큰 동안 어떤 데이터는 최대 3.4번 보고 어떤 데이터는 한 번도 다 보지 않았어요(2.2절). Chinchilla는 70B 파라미터를 1.4조 토큰으로 학습했어요(Hoffmann 외 표 1).

## 왜 이렇게 돼요?

1. 손실이 log(1/p)라서 정답에 확률을 거의 다 주면 0에 가깝고, 조금만 주면 크게 벌을 받아요.
2. 그래서 평균 손실을 줄이려면 자주 나오는 이어짐에 확률을 몰아줘야 해요. 셈한 비율이 바로 그 답이에요.
3. 말뭉치 자체에 갈림길이 있으면("밥을" 다음이 먹었다일 수도, 샀다일 수도) 손실은 0이 될 수 없어요. 맥락을 더 보면 갈림길이 줄어서 손실이 더 내려가요.
4. 위치마다 따로 채점하니까, 인과 마스크를 쓰면 한 문장의 모든 위치를 한 번의 순전파로 함께 학습할 수 있어요.

## 이럴 땐 조심해요

- **지시를 따르는 법은 배우지 않아요**: 사전 학습 모델은 "그럴듯한 다음 글"을 써요. 질문을 받으면 답 대신 비슷한 질문을 이어 쓸 수도 있어요. 이걸 고치는 게 SFT와 선호 학습이에요.
- **데이터의 한계가 곧 모델의 한계예요**: 말뭉치에 없는 최신 사실은 모르고, 말뭉치의 편향과 오류도 함께 배워요.
- **평가 오염**: 웹에서 모은 데이터에 시험 문제가 섞여 있으면 점수가 부풀 수 있어요. GPT-3 논문 초록도 대규모 웹 말뭉치 학습에 따른 방법론적 문제가 있는 데이터셋을 따로 짚어요.
- **손실이 낮아도 사실과 다를 수 있어요**: 손실은 "원문과 얼마나 비슷하게 이어 쓰나"만 재요.

## 스스로 확인해 봐요

::: check
정답 토큰의 확률이 0.2에서 0.4로 오르면 그 자리의 손실은 얼마나 줄어들까요?

log(1/0.2) ≈ 1.609에서 log(1/0.4) ≈ 0.916으로 약 0.693(= log 2) 줄어요. 확률이 두 배가 되면 손실은 log 2만큼 줄어요.
:::

::: check
사람이 정답을 붙이지 않았는데 "지도"가 되는 이유를 내 말로 설명해 보세요.

원문의 다음 토큰이 곧 정답이라서요. 글을 한 칸 밀면 입력과 정답 쌍이 저절로 생겨요.
:::

::: check
안 보고 다시 해 보기: 위 말뭉치의 3번 문장(너는 밥을 샀다)을 앞 1토큰 확률표로 채점하면 손실 합은 얼마일까요?

'<s> → 너는' 자리는 확률이 1/3이라 1.099, '너는 → 밥을' 자리는 1이라 0, '밥을 → 샀다' 자리는 1/2이라 0.693, '샀다 → <eos>' 자리는 1이라 0이에요. 합은 약 1.792예요.
:::
