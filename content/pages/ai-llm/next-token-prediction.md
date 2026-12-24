---
{
  "title": "다음 토큰 예측",
  "titleEn": "Language Modeling · Next-Token Prediction",
  "summary": "앞 토큰들을 보고 다음 토큰의 확률을 맞혀요. 정답이 글 안에 있어 레이블이 따로 필요 없어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["language-model","probability","cross-entropy"],
  "links": [
    {"to":"ai-llm/causal-mask","kind":"then","reason":"다음 토큰 예측을 한 문장의 모든 위치에서 동시에 학습하려면, 위치 i가 i+1 이후의 정답을 미리 못 보게 인과 마스크로 가려야 해요."},
    {"to":"ai-llm/embedding","kind":"related","reason":"다음 토큰 예측을 횟수 표로 하면 본 적 없는 쌍에 확률 0을 줘요. 임베딩이 '나는'과 '너는'을 가까운 벡터로 두면, 한쪽에서 배운 것을 다른 쪽에도 나눠 줄 수 있어요."},
    {"to":"ai-llm/encoder-decoder","kind":"contrasts","reason":"다음 토큰 예측과 달리 BERT 같은 인코더 전용 모델은 가려 둔 토큰을 양쪽 문맥으로 맞혀요. 학습 목표가 다르니 볼 수 있는 범위도 달라요."},
    {"to":"data-db/sampling-bias","kind":"related","reason":"다음 토큰 예측 모델은 말뭉치에 자주 나온 표현에 높은 확률을 줘요. 그래서 표본이 치우치면 모델이 말하는 '그럴듯함'도 그대로 치우쳐요."}
  ],
  "sources": [
    {"title":"A Neural Probabilistic Language Model (Bengio, Ducharme, Vincent, Jauvin), JMLR 3:1137–1155, 2003","url":"https://www.jmlr.org/papers/v3/bengio03a.html","publisher":"Journal of Machine Learning Research","kind":"paper","accessed":"2026-12-21"},
    {"title":"Speech and Language Processing (3rd ed. draft), 'N-gram Language Models' chapter (Jurafsky, Martin)","url":"https://web.stanford.edu/~jurafsky/slp3/","publisher":"Stanford University","kind":"book","accessed":"2026-12-21"},
    {"title":"Attention Is All You Need, §3.1 Decoder · §3.4 Embeddings and Softmax (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

인터넷의 글에는 정답 표시가 없어요. 그럼 모델은 무엇을 정답 삼아 배울까요?

지도 학습에는 사람이 붙인 정답(레이블)이 필요해요. 다음 토큰 예측은 **글 자체를 정답으로** 써요. "나는 밥을 ___"에서 빈칸의 정답은 원문의 다음 토큰 "먹는다"예요. 그래서 글만 있으면 문장마다 문제가 수십, 수백 개씩 저절로 생겨요.

이 목표 하나로 학습한 모델을 언어 모델이라고 해요. 이 모델로 토큰을 하나씩 이어 붙이면 글이 만들어져요.

## 이름부터 알고 가요

- **다음 토큰 예측(Next-Token Prediction)**: 앞 토큰들을 보고 바로 다음 토큰을 맞히는 학습 목표예요.
- **언어 모델(Language Model)**: 토큰 열이 나올 확률을 주는 모델이에요. 실제로는 "앞 토큰들이 주어졌을 때 다음 토큰의 확률"을 계산해요.
- **조건부 확률(Conditional Probability)**: 앞이 주어졌을 때 다음이 나올 확률이에요. P(다음 | 앞)으로 써요.
- **확률의 연쇄 법칙(Chain Rule of Probability)**: 문장 전체의 확률은 위치마다의 조건부 확률을 모두 곱한 값이에요.
- **바이그램 모델(Bigram Model)**: 바로 앞 토큰 하나만 보고 다음을 맞히는 가장 단순한 언어 모델이에요. 앞 토큰 n−1개를 보면 n-그램(n-gram)이에요.
- **교차 엔트로피(Cross-Entropy)**: 정답 토큰에 준 확률 p의 −log를 평균 낸 값이에요. 학습에서 줄이는 손실이에요.
- **퍼플렉서티(Perplexity)**: exp(교차 엔트로피)예요. "평균 몇 개 후보 중에서 고르는 만큼 헷갈리나"로 읽어요. 1이면 확신, 클수록 헷갈려요.
- **`<s>`와 `</s>`**: 문장의 시작과 끝을 나타내는 특수 토큰이에요.

빈칸 채우기 문제집에 빗댈 수 있어요. 다만 이 문제집은 사람이 만들지 않고, 아무 글에서나 저절로 뽑혀 나와요.

## 한 칸씩 따라가 봐요

말뭉치는 문장 세 개예요. 처음엔 횟수 표가 비어 있어요.

- 나는 밥을 먹는다 / 나는 빵을 먹는다 / 너는 밥을 먹는다

문장마다 앞에 `<s>`, 뒤에 `</s>` 토큰을 붙이고 **한 칸씩 밀어** (입력, 정답) 쌍을 만들어요. "나는 밥을 먹는다" 한 문장에서 쌍이 4개 나와요.

| 입력(앞 토큰) | `<s>` | 나는 | 밥을 | 먹는다 |
|---|---|---|---|---|
| 정답(다음 토큰) | 나는 | 밥을 | 먹는다 | `</s>` |

규칙은 하나예요. **쌍마다 횟수를 세고, 확률 = 그 쌍의 횟수 ÷ 같은 앞 토큰의 전체 횟수로 둬요.**

::: sketch
```json
{"caption": "바이그램 횟수 표를 문장마다 채우고, 확률로 바꿔 두 문장에 점수를 매겨요", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "처음", "add": [{"id": "tk0", "type": "box", "x": 24, "y": 24, "w": 59, "h": 40, "label": "<s>", "size": 20}, {"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 66, "h": 40, "label": "나는", "size": 20}, {"id": "ar1", "type": "arrow", "x": 86, "y": 44, "x2": 114, "y2": 44}, {"id": "tk2", "type": "box", "x": 217, "y": 24, "w": 66, "h": 40, "label": "밥을", "size": 20}, {"id": "ar2", "type": "arrow", "x": 186, "y": 44, "x2": 214, "y2": 44}, {"id": "tk3", "type": "box", "x": 317, "y": 24, "w": 89, "h": 40, "label": "먹는다", "size": 20}, {"id": "ar3", "type": "arrow", "x": 286, "y": 44, "x2": 314, "y2": 44}, {"id": "tk4", "type": "box", "x": 440, "y": 24, "w": 72, "h": 40, "label": "</s>", "size": 20}, {"id": "ar4", "type": "arrow", "x": 409, "y": 44, "x2": 437, "y2": 44}, {"id": "pv0", "type": "box", "x": 24, "y": 120, "w": 96, "h": 34, "label": "<s>", "size": 20}, {"id": "to0", "type": "text", "x": 130, "y": 137.0, "label": "→", "size": 20}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "—", "size": 20}, {"id": "pv1", "type": "box", "x": 24, "y": 162, "w": 96, "h": 34, "label": "나는", "size": 20}, {"id": "to1", "type": "text", "x": 130, "y": 179.0, "label": "→", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "—", "size": 20}, {"id": "pv2", "type": "box", "x": 24, "y": 204, "w": 96, "h": 34, "label": "너는", "size": 20}, {"id": "to2", "type": "text", "x": 130, "y": 221.0, "label": "→", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "—", "size": 20}, {"id": "pv3", "type": "box", "x": 24, "y": 246, "w": 96, "h": 34, "label": "밥을", "size": 20}, {"id": "to3", "type": "text", "x": 130, "y": 263.0, "label": "→", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "—", "size": 20}, {"id": "pv4", "type": "box", "x": 24, "y": 288, "w": 96, "h": 34, "label": "빵을", "size": 20}, {"id": "to4", "type": "text", "x": 130, "y": 305.0, "label": "→", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "—", "size": 20}, {"id": "pv5", "type": "box", "x": 24, "y": 330, "w": 96, "h": 34, "label": "먹는다", "size": 20}, {"id": "to5", "type": "text", "x": 130, "y": 347.0, "label": "→", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "—", "size": 20}, {"id": "ch", "type": "text", "x": 480, "y": 128, "label": "말뭉치", "size": 20}, {"id": "cl0", "type": "text", "x": 480, "y": 168, "label": "① 나는 밥을 먹는다", "tone": "gray", "size": 20}, {"id": "cl1", "type": "text", "x": 480, "y": 206, "label": "② 나는 빵을 먹는다", "tone": "gray", "size": 20}, {"id": "cl2", "type": "text", "x": 480, "y": 244, "label": "③ 너는 밥을 먹는다", "tone": "gray", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "앞에 <s>, 뒤에 </s>를 붙여요", "size": 20}], "note": "말뭉치는 문장 세 개, 횟수 표는 비어 있어요. 문장마다 앞에 `<s>`, 뒤에 `</s>`를 붙이고 ==이웃한 두 토큰을 (앞, 다음) 쌍==으로 묶어요.", "guess": {"ask": "문장 하나(토큰 3개)에서 (앞, 다음) 쌍은 몇 개 나올까요?", "choices": ["3개", "4개", "5개"], "answer": ["4개"]}}, {"title": "문장 ① 세기", "add": [{"id": "ar1", "type": "arrow", "x": 86, "y": 44, "x2": 114, "y2": 44, "tone": "red"}, {"id": "ar2", "type": "arrow", "x": 186, "y": 44, "x2": 214, "y2": 44, "tone": "red"}, {"id": "ar3", "type": "arrow", "x": 286, "y": 44, "x2": 314, "y2": 44, "tone": "red"}, {"id": "ar4", "type": "arrow", "x": 409, "y": 44, "x2": 437, "y2": 44, "tone": "red"}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "나는 1", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "밥을 1", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "먹는다 1", "tone": "red", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 1", "tone": "red", "size": 20}, {"id": "cl0", "type": "text", "x": 480, "y": 168, "label": "① 나는 밥을 먹는다", "tone": "blue", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "쌍 4개 추가 · 지금까지 4개", "size": 20}], "note": "문장 ①에서 쌍 4개가 나왔어요. 앞 토큰 칸마다 다음 토큰을 하나씩 셌어요(빨강). 글 자체가 ==정답 4개짜리 문제==가 됐어요."}, {"title": "문장 ② 세기", "add": [{"id": "tk2", "type": "box", "x": 217, "y": 24, "w": 66, "h": 40, "label": "빵을", "size": 20}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "나는 2", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "밥을 1 · 빵을 1", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "먹는다 1", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "먹는다 1", "tone": "red", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 2", "tone": "red", "size": 20}, {"id": "cl0", "type": "text", "x": 480, "y": 168, "label": "① 나는 밥을 먹는다", "size": 20}, {"id": "cl1", "type": "text", "x": 480, "y": 206, "label": "② 나는 빵을 먹는다", "tone": "blue", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "쌍 4개 추가 · 지금까지 8개", "size": 20}], "note": "문장 ②예요. `<s>` 다음에 온 '나는'이 **2번**이 되고, '나는' 다음에 '빵을'이 새로 생겼어요."}, {"title": "문장 ③ 세기", "add": [{"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 66, "h": 40, "label": "너는", "size": 20}, {"id": "tk2", "type": "box", "x": 217, "y": 24, "w": 66, "h": 40, "label": "밥을", "size": 20}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "나는 2 · 너는 1", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "밥을 1 · 빵을 1", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "밥을 1", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "먹는다 2", "tone": "red", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "먹는다 1", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 3", "tone": "red", "size": 20}, {"id": "cl1", "type": "text", "x": 480, "y": 206, "label": "② 나는 빵을 먹는다", "size": 20}, {"id": "cl2", "type": "text", "x": 480, "y": 244, "label": "③ 너는 밥을 먹는다", "tone": "blue", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "쌍 4개 추가 · 지금까지 12개", "size": 20}], "note": "문장 ③까지 세면 쌍이 모두 **12개**예요. '먹는다' 다음은 세 번 다 `</s>`였어요.", "guess": {"ask": "<s> 다음이 '나는'일 확률은?", "choices": ["0.333", "0.5", "0.667"], "answer": ["0.667"]}}, {"title": "확률로 바꾸기", "add": [{"id": "ar1", "type": "arrow", "x": 86, "y": 44, "x2": 114, "y2": 44}, {"id": "ar2", "type": "arrow", "x": 186, "y": 44, "x2": 214, "y2": 44}, {"id": "ar3", "type": "arrow", "x": 286, "y": 44, "x2": 314, "y2": 44}, {"id": "ar4", "type": "arrow", "x": 409, "y": 44, "x2": 437, "y2": 44}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "나는 0.667 · 너는 0.333", "tone": "red", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "밥을 0.5 · 빵을 0.5", "tone": "red", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "밥을 1.0", "tone": "red", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "먹는다 1.0", "tone": "red", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "먹는다 1.0", "tone": "red", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 1.0", "tone": "red", "size": 20}, {"id": "cl2", "type": "text", "x": 480, "y": 244, "label": "③ 너는 밥을 먹는다", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "확률 = 쌍의 횟수 ÷ 같은 앞 토큰의 전체 횟수", "size": 20}], "note": "앞 토큰마다 횟수를 그 줄의 합으로 나눠 확률로 바꿔요. `<s>` 다음은 '나는' 2/3, '너는' 1/3이고, '나는' 다음은 '밥을'과 '빵을'이 반반이에요.", "guess": {"ask": "\"나는 밥을 먹는다\"의 확률은?", "choices": ["0.333", "0.5", "0.667"], "answer": ["0.333"]}}, {"title": "본 문장 점수", "add": [{"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 66, "h": 40, "label": "나는", "size": 20}, {"id": "pp0", "type": "text", "x": 71.2, "y": 90, "label": "0.667", "tone": "blue", "size": 20}, {"id": "pp1", "type": "text", "x": 184.0, "y": 90, "label": "0.5", "tone": "blue", "size": 20}, {"id": "pp2", "type": "text", "x": 284.0, "y": 90, "label": "1.0", "tone": "blue", "size": 20}, {"id": "pp3", "type": "text", "x": 407.0, "y": 90, "label": "1.0", "tone": "blue", "size": 20}, {"id": "ent0", "type": "text", "x": 156, "y": 137.0, "label": "나는 0.667 · 너는 0.333", "size": 20}, {"id": "ent1", "type": "text", "x": 156, "y": 179.0, "label": "밥을 0.5 · 빵을 0.5", "size": 20}, {"id": "ent2", "type": "text", "x": 156, "y": 221.0, "label": "밥을 1.0", "size": 20}, {"id": "ent3", "type": "text", "x": 156, "y": 263.0, "label": "먹는다 1.0", "size": 20}, {"id": "ent4", "type": "text", "x": 156, "y": 305.0, "label": "먹는다 1.0", "size": 20}, {"id": "ent5", "type": "text", "x": 156, "y": 347.0, "label": "</s> 1.0", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "확률 = 0.667 × 0.5 × 1.0 × 1.0 = 0.333", "tone": "blue", "size": 20}], "note": "\"나는 밥을 먹는다\"에 확률을 매겨요. 단계마다 조건부 확률을 곱하면 ==0.667 × 0.5 × 1.0 × 1.0 = 0.333==이에요. 퍼플렉서티는 **1.316**이에요.", "guess": {"ask": "\"너는 빵을 먹는다\"의 확률은?", "choices": ["0", "0.167", "0.333"], "answer": ["0"]}}, {"title": "못 본 조합", "add": [{"id": "tk1", "type": "box", "x": 117, "y": 24, "w": 66, "h": 40, "label": "너는", "size": 20}, {"id": "tk2", "type": "box", "x": 217, "y": 24, "w": 66, "h": 40, "label": "빵을", "size": 20}, {"id": "pp0", "type": "text", "x": 71.2, "y": 90, "label": "0.333", "tone": "blue", "size": 20}, {"id": "pp1", "type": "text", "x": 184.0, "y": 90, "label": "0.0", "tone": "red", "size": 20}, {"id": "foot", "type": "text", "x": 24, "y": 404, "label": "확률 = 0.333 × 0.0 × 1.0 × 1.0 = 0.0", "tone": "red", "size": 20}], "note": "\"너는 빵을 먹는다\"는 자연스러운 문장인데 **확률이 0**이에요. '너는' 다음에 '빵을'이 온 적이 없어서 ==한 단계가 0==이고, 곱 전체가 0이 돼요."}]}
```
:::

위 줄은 지금 보는 문장, 왼쪽 표는 앞 토큰마다 다음에 온 토큰의 횟수예요. 빨강은 방금 바뀐 칸이에요. 마지막 두 장은 두 문장에 확률을 매겨요.

```python
import math
from collections import Counter, defaultdict

corpus = ["나는 밥을 먹는다", "나는 빵을 먹는다", "너는 밥을 먹는다"]
counts = defaultdict(Counter)                    # 앞 토큰 → 다음 토큰 횟수
for line in corpus:
    toks = ["<s>"] + line.split() + ["</s>"]
    for prev, nxt in zip(toks, toks[1:]):        # 한 칸씩 밀어 (입력, 정답) 쌍
        counts[prev][nxt] += 1

def prob(prev, nxt):
    total = sum(counts[prev].values())
    return counts[prev][nxt] / total if total else 0.0

print("<s> 다음:", {w: round(prob("<s>", w), 3) for w in counts["<s>"]})
print("나는 다음:", {w: round(prob("나는", w), 3) for w in counts["나는"]})

def score(sentence):
    toks = ["<s>"] + sentence.split() + ["</s>"]
    ps = [prob(a, b) for a, b in zip(toks, toks[1:])]
    p = math.prod(ps)
    if p == 0:
        return ps, p, float("inf"), float("inf")
    nll = -sum(math.log(x) for x in ps) / len(ps)  # 토큰당 평균 -log p (교차 엔트로피)
    return ps, p, nll, math.exp(nll)              # 마지막은 퍼플렉서티

for s in ["나는 밥을 먹는다", "너는 빵을 먹는다"]:
    ps, p, nll, ppl = score(s)
    print(s, "| 단계별", [round(x, 3) for x in ps], "| 곱", round(p, 3),
          "| 평균 손실", round(nll, 3), "| 퍼플렉서티", round(ppl, 3))
```

실행 결과

```text
<s> 다음: {'나는': 0.667, '너는': 0.333}
나는 다음: {'밥을': 0.5, '빵을': 0.5}
나는 밥을 먹는다 | 단계별 [0.667, 0.5, 1.0, 1.0] | 곱 0.333 | 평균 손실 0.275 | 퍼플렉서티 1.316
너는 빵을 먹는다 | 단계별 [0.333, 0.0, 1.0, 1.0] | 곱 0.0 | 평균 손실 inf | 퍼플렉서티 inf
```

"나는 밥을 먹는다"의 확률은 2/3 × 1/2 × 1 × 1 = 1/3이에요. 반면 "너는 빵을 먹는다"는 자연스러운 문장인데도 확률이 0이에요. "너는" 다음에 "빵을"이 온 적이 없거든요.

## 왜 이렇게 돼요?

1. **연쇄 법칙**: 문장 확률은 정확히 "다음 토큰 확률들의 곱"으로 쪼개져요. 그래서 다음 토큰만 잘 맞히면 문장 전체의 확률을 다룰 수 있어요.
2. **로그를 쓰는 이유**: 확률을 수백 번 곱하면 0에 너무 가까워져 부동소수점에 담기 어려워요. −log를 더하면 같은 정보를 안정적으로 다뤄요. 그 평균이 교차 엔트로피예요.
3. **신경망이 필요한 이유**: 횟수 표는 본 적 없는 조합에 0을 줘요. Bengio 등(2003)은 단어마다 벡터(분산 표현)를 배워서, 본 적 없는 문장도 비슷한 단어로 이뤄졌으면 높은 확률을 받게 했어요. "너는"이 "나는"과 가까운 벡터라면 "너는 빵을"에도 확률이 가요.
4. **Transformer에서의 모양**: 마지막 층 출력을 어휘 크기만큼의 점수로 바꾸고, 소프트맥스로 다음 토큰 확률을 만들어요(논문 §3.4). 디코더 입력은 한 칸 밀려 들어가서, 위치 i의 예측은 i보다 앞의 토큰에만 기대요(§3.1).

## 이럴 땐 조심해요

- **확률 0의 문제**: 한 단계라도 0이면 손실이 무한대예요. n-그램은 스무딩(smoothing)으로 작은 확률을 나눠 주고, 신경망은 소프트맥스의 exp가 늘 양수라 정확히 0을 주지 않아요.
- **앞을 얼마나 보나**: 바이그램은 바로 앞 하나만 봐요. "어제 산 그 빵을 ___"처럼 멀리 있는 단서는 놓쳐요. Transformer는 컨텍스트 안의 앞 토큰을 모두 봐요.
- **그럴듯함 ≠ 사실**: 목표는 "말뭉치에서 다음에 올 법한 토큰"이에요. 사실인지는 목표에 없어서, 그럴듯하지만 틀린 문장도 높은 확률을 받을 수 있어요.
- **정답 엿보기**: 학습 때 위치 i가 i+1 이후를 보면 문제를 풀지 않고 베껴요. 그래서 인과 마스크가 필요해요.

::: fold
**JavaScript를 안다면**

입력창 자동 완성을 떠올려 보세요. 앞 단어를 키로, 다음 후보의 횟수를 값으로 둔 `Map` 객체가 바이그램 모델이에요. 대규모 언어 모델(LLM)도 "앞을 보고 다음 후보에 점수를 준다"는 점은 같아요. 다른 점은 키가 앞 토큰 전체이고, 횟수 표 대신 신경망이 점수를 계산해서 처음 보는 앞부분에도 답한다는 거예요.
:::

## 스스로 확인해 봐요

::: check
"너는 밥을 먹는다"의 확률을 위 횟수 표로 직접 계산해 보세요.

P(너는 | `<s>`) = 1/3, P(밥을 | 너는) = 1, P(먹는다 | 밥을) = 1, P(`</s>` | 먹는다) = 1이라서 1/3이에요.
:::

::: check
토큰이 100개인 글 한 편에서 다음 토큰 예측 문제는 몇 개 나올까요? 끝 표시는 없다고 해요.

첫 토큰은 맞힐 앞이 없으니 빼고 99개예요. 앞에 시작 토큰을 붙이면 첫 토큰도 문제가 되어 100개예요.
:::

::: check
퍼플렉서티 1.316을 말로 풀어 보세요.

이 문장에서 모델은 평균적으로 후보 약 1.3개 중 하나를 고르는 만큼만 헷갈렸다는 뜻이에요. 네 단계 중 두 단계는 확신했고(확률 1), 나머지 두 단계에서는 망설였어요(2/3, 1/2).
:::
