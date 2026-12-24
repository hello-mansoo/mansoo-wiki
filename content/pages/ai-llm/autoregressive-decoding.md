---
{
  "title": "자기회귀 생성",
  "titleEn": "Autoregressive Decoding",
  "summary": "다음 토큰 하나를 골라 입력 뒤에 붙이고 다시 넣기를 되풀이해 문장을 만들어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["llm","decoding","generation"],
  "links": [
    {"to":"ai-llm/next-token-prediction","kind":"builds_on","reason":"모델이 할 줄 아는 일은 '앞 토큰들 → 다음 토큰 확률' 하나뿐이에요. 자기회귀 생성은 이 한 가지를 되풀이해 부르는 바깥 반복문이에요."},
    {"to":"ai-llm/causal-mask","kind":"builds_on","reason":"학습 때 인과 마스크로 뒤를 가려서, 모델은 앞 토큰만 보고 다음을 맞히도록 배웠어요. 생성할 때 한 토큰씩 붙여 나가는 방식과 학습 조건이 딱 맞아요."},
    {"to":"ai-llm/kv-cache","kind":"then","reason":"이 페이지의 예에서는 순전파마다 앞 토큰 전체를 다시 읽어요. 이미 읽은 토큰의 키·값 벡터를 저장해 두고 다시 계산하지 않는 방법이 KV 캐시예요."},
    {"to":"ai-llm/sampling","kind":"then","reason":"매 단계 '어떤 토큰을 고르나'만 바꾼 것이 샘플링이에요. 이 페이지는 가장 큰 확률을 고르는 탐욕적 선택만 써요."},
    {"to":"algorithms/greedy","kind":"related","reason":"탐욕적 디코딩도 그리디 알고리즘처럼 지금 가장 좋아 보이는 것을 골라요. 그렇게 골라도 손해가 없다는 증명(교환 논증)이 없어서 문장 전체 확률이 최대라는 보장도 없어요."},
    {"to":"python/iterator-generator","kind":"related","reason":"생성기는 값을 달라고 할 때마다 하나씩 만들어 내놓아요. 토큰을 하나 만들 때마다 화면에 흘려보내는 스트리밍 응답이 같은 모양이에요."}
  ],
  "sources": [
    {"title":"Efficient Memory Management for Large Language Model Serving with PagedAttention (Kwon et al., SOSP 2023), §2.1 Eq. (1), §2.2","url":"https://arxiv.org/abs/2309.06180","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Attention Is All You Need (Vaswani et al., NeurIPS 2017), §3 (auto-regressive), §6.1 (beam size 4)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"The Curious Case of Neural Text Degeneration (Holtzman et al., 2019), Abstract","url":"https://arxiv.org/abs/1904.09751","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

챗봇의 답은 왜 한꺼번에 뜨지 않고 한 글자씩 흘러나올까요? 답이 길수록 왜 더 오래 걸릴까요?

언어 모델이 한 번 계산해서 내놓는 건 딱 하나예요. "지금까지 나온 토큰들 다음에 어떤 토큰이 올지"를 적은 확률표예요. 그런데 우리가 원하는 건 문장 하나, 답변 하나죠. 이 간격을 메우는 방법이 **자기회귀 생성(autoregressive decoding)**이에요. 토큰 하나를 고르고, 그걸 입력 뒤에 붙여 모델에 다시 넣고, 또 하나를 고르는 일을 끝날 때까지 되풀이해요.

Kwon 외(2023) 2.2절도 같은 말을 해요. 모델은 새 토큰을 한 번에 하나씩만 만들 수 있고, 각 토큰은 앞의 모든 토큰에 기대요. 이 반복문 하나를 이해하면 응답이 한 글자씩 나오는 이유, 긴 답이 오래 걸리는 이유, KV 캐시가 필요한 이유가 줄줄이 보여요.

## 이름부터 알고 가요

- **토큰(token)**: 모델이 읽고 쓰는 단위예요. 단어 하나나 단어 조각 하나쯤이에요.
- **프롬프트(prompt)**: 사용자가 처음 건넨 토큰들이에요.
- **접두사(prefix)**: 지금까지 쌓인 토큰 목록 전체예요. 모델은 늘 이걸 통째로 받아요.
- **순전파(forward pass)**: 입력을 모델에 넣어 출력(다음 토큰의 확률표)을 한 번 계산하는 일이에요.
- **자기회귀(autoregressive)**: 방금 자기가 만든 출력을 다음 입력으로 다시 쓰는 방식이에요. Vaswani 외(2017) 3절도 디코더가 "이전에 생성한 기호를 추가 입력으로 소비한다"고 설명해요.
- **연쇄 법칙 분해(chain rule)**: 문장 전체가 나올 확률을 "첫 토큰이 나올 확률 × 첫 토큰 뒤에 둘째 토큰이 나올 확률 × …"로 쪼개는 일이에요(Kwon 외, 식 1). 확률을 P, 차례로 나온 토큰을 x1, x2, …, "앞의 것이 주어졌을 때"를 세로 막대(|)로 적으면 P(x1) · P(x2 | x1) · … · P(xn | x1 … x(n−1))이에요.
- **탐욕적 디코딩(greedy decoding)**: 매 단계 확률이 가장 큰 토큰 하나를 고르는 규칙이에요.
- **종료 토큰(end-of-sequence token)**: "여기서 끝"을 뜻하는 특별한 토큰이에요. 이 페이지에서는 `<eos>` 기호로 적어요.

비유하면 **릴레이 글쓰기**예요. 다음 사람은 지금까지 쓴 글 전체를 읽고 단어 하나만 덧붙여요. 덧붙인 단어는 지울 수 없고, 그다음 사람은 그 단어까지 포함한 글을 다시 처음부터 읽어요.

## 처음엔 이렇게 생겼어요

손으로 따라갈 수 있게 장난감 모델을 표로 만들었어요. 접두사를 주면 다음 토큰의 확률을 돌려줘요. 진짜 모델은 이 표 대신 신경망으로 계산하지만, 주고받는 모양은 같아요.

| 접두사 | 다음 토큰 확률 |
|---|---|
| 나는 | 밥을 0.6, 잤다 0.3, `<eos>` 0.1 |
| 나는 밥을 | 먹었다 0.7, `<eos>` 0.2, 잤다 0.1 |
| 나는 밥을 먹었다 | `<eos>` 0.8, 밥을 0.2 |

시작할 때 상태는 이래요.

- 토큰 목록: "나는" 하나(프롬프트)
- 지금까지 고른 토큰의 확률 곱(문장 확률): 아직 아무것도 안 곱해서 1.0
- 순전파에서 읽은 토큰 수 합계: 0

## 한 칸씩 따라가 봐요

규칙은 세 줄이에요. **목록 전체를 모델에 넣어요 → 확률이 가장 큰 토큰을 골라요 → 종료 토큰이면 멈추고, 아니면 목록 뒤에 붙여요.**

::: sketch
```json
{"caption": "토큰을 하나씩 붙이며, 순전파마다 앞 토큰 전체를 다시 읽는 자기회귀 생성", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "처음", "add": [{"id": "t0", "type": "box", "x": 24, "y": 36, "w": 72, "h": 46, "label": "나는"}, {"id": "model", "type": "box", "x": 24, "y": 160, "w": 272, "h": 56, "label": "모델 (순전파)"}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "문장 확률: 1.0", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "읽은 토큰 합: 0", "size": 20}], "note": "토큰 목록에는 프롬프트 '**나는**' 하나만 있어요. 문장 확률은 아직 아무것도 안 곱해서 1.0, 읽은 토큰 수는 0이에요.", "guess": {"ask": "첫 순전파가 고를 토큰은 무엇일까요?", "choices": ["밥을", "잤다", "<eos>"], "answer": ["밥을"]}}, {"title": "순전파 1", "add": [{"id": "t1", "type": "box", "x": 106, "y": 36, "w": 72, "h": 46, "label": "밥을", "tone": "red"}, {"id": "rd", "type": "line", "x": 24, "y": 94, "x2": 96, "y2": 94, "tone": "blue"}, {"id": "ra", "type": "arrow", "x": 60, "y": 96, "x2": 60, "y2": 154, "tone": "blue"}, {"id": "rl", "type": "text", "x": 72, "y": 128, "label": "읽는 토큰 1개", "tone": "blue", "size": 18}, {"id": "ma", "type": "arrow", "x": 300, "y": 188, "x2": 328, "y2": 188}, {"id": "dh", "type": "text", "x": 336, "y": 132, "label": "다음 토큰 확률", "size": 18}, {"id": "dl0", "type": "text", "x": 336, "y": 168, "label": "밥을", "tone": "red", "size": 19}, {"id": "db0", "type": "box", "x": 414, "y": 154, "w": 124, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "dv0", "type": "text", "x": 546, "y": 168, "label": "0.6", "tone": "red", "size": 19}, {"id": "dl1", "type": "text", "x": 336, "y": 212, "label": "잤다", "size": 19}, {"id": "db1", "type": "box", "x": 414, "y": 198, "w": 62, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "dv1", "type": "text", "x": 484, "y": 212, "label": "0.3", "size": 19}, {"id": "dl2", "type": "text", "x": 336, "y": 256, "label": "<eos>", "size": 19}, {"id": "db2", "type": "box", "x": 414, "y": 242, "w": 21, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "dv2", "type": "text", "x": 443, "y": 256, "label": "0.1", "size": 19}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "문장 확률: 1.0 × 0.6 = 0.6", "tone": "red", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "읽은 토큰 합: 0 + 1 = 1", "tone": "red", "size": 20}], "note": "목록 전체(**1개**)를 모델에 넣었어요. 확률표에서 가장 큰 '밥을'(0.6)를 골라 목록 뒤에 붙였어요(빨간 칸).", "guess": {"ask": "두 번째 순전파는 토큰 몇 개를 읽을까요?", "choices": ["1개", "2개", "3개"], "answer": ["2개"]}}, {"title": "순전파 2", "add": [{"id": "t1", "type": "box", "x": 106, "y": 36, "w": 72, "h": 46, "label": "밥을"}, {"id": "t2", "type": "box", "x": 188, "y": 36, "w": 97, "h": 46, "label": "먹었다", "tone": "red"}, {"id": "rd", "type": "line", "x": 24, "y": 94, "x2": 178, "y2": 94, "tone": "blue"}, {"id": "ra", "type": "arrow", "x": 101, "y": 96, "x2": 101, "y2": 154, "tone": "blue"}, {"id": "rl", "type": "text", "x": 113, "y": 128, "label": "읽는 토큰 2개", "tone": "blue", "size": 18}, {"id": "dl0", "type": "text", "x": 336, "y": 168, "label": "먹었다", "tone": "red", "size": 19}, {"id": "db0", "type": "box", "x": 414, "y": 154, "w": 145, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "dv0", "type": "text", "x": 567, "y": 168, "label": "0.7", "tone": "red", "size": 19}, {"id": "dl1", "type": "text", "x": 336, "y": 212, "label": "<eos>", "size": 19}, {"id": "db1", "type": "box", "x": 414, "y": 198, "w": 42, "h": 28, "tone": "gray", "fill": "hachure"}, {"id": "dv1", "type": "text", "x": 464, "y": 212, "label": "0.2", "size": 19}, {"id": "dl2", "type": "text", "x": 336, "y": 256, "label": "잤다", "size": 19}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "문장 확률: 0.6 × 0.7 = 0.42", "tone": "red", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "읽은 토큰 합: 1 + 2 = 3", "tone": "red", "size": 20}], "note": "이번엔 입력이 **2개**예요. 방금 고른 '밥을'까지 입력이 됐어요. '먹었다'(0.7)를 골라 붙이고, 문장 확률은 이제 ==0.6 × 0.7 = 0.42==예요.", "guess": {"ask": "세 번째 순전파 뒤 읽은 토큰 합은?", "choices": ["4", "5", "6"], "answer": ["6"]}}, {"title": "순전파 3: 종료", "remove": ["dl2", "db2", "dv2"], "add": [{"id": "t2", "type": "box", "x": 188, "y": 36, "w": 97, "h": 46, "label": "먹었다"}, {"id": "rd", "type": "line", "x": 24, "y": 94, "x2": 285, "y2": 94, "tone": "blue"}, {"id": "ra", "type": "arrow", "x": 154, "y": 96, "x2": 154, "y2": 154, "tone": "blue"}, {"id": "rl", "type": "text", "x": 166, "y": 128, "label": "읽는 토큰 3개", "tone": "blue", "size": 18}, {"id": "dl0", "type": "text", "x": 336, "y": 168, "label": "<eos>", "tone": "red", "size": 19}, {"id": "db0", "type": "box", "x": 414, "y": 154, "w": 166, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "dv0", "type": "text", "x": 588, "y": 168, "label": "0.8", "tone": "red", "size": 19}, {"id": "dl1", "type": "text", "x": 336, "y": 212, "label": "밥을", "size": 19}, {"id": "stop", "type": "text", "x": 301, "y": 59, "label": "<eos> → 멈춤", "tone": "red", "size": 20}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "문장 확률: 0.42 × 0.8 = 0.336", "tone": "red", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "읽은 토큰 합: 3 + 3 = 6", "tone": "red", "size": 20}], "note": "입력 **3개**를 넣었더니 종료 토큰(0.8)이 가장 컸어요. 종료 토큰은 목록에 붙이지 않고 여기서 멈춰요."}, {"title": "정리", "remove": ["rd", "ra", "rl", "ma", "dh", "dl0", "db0", "dv0", "dl1", "db1", "dv1", "stop"], "add": [{"id": "s1", "type": "text", "x": 336, "y": 168, "label": "순전파 3번", "tone": "blue", "size": 20}, {"id": "s2", "type": "text", "x": 336, "y": 208, "label": "= 새 토큰 2개 + 종료 1번", "size": 19}, {"id": "cp", "type": "text", "x": 24, "y": 318, "label": "문장 확률: 0.336", "size": 20}, {"id": "cf", "type": "text", "x": 24, "y": 358, "label": "읽은 토큰 합: 1 + 2 + 3 = 6", "size": 20}], "note": "문장은 '나는 밥을 먹었다', 문장 확률은 ==0.336==이에요. 순전파는 3번인데 새 토큰은 2개예요. 마지막 한 번은 '끝'을 고르는 데 썼어요. 읽은 토큰은 **1 + 2 + 3 = 6**개예요."}]}
```
:::

파란 선은 이번 순전파가 읽는 범위, 빨간 칸은 방금 붙은 토큰이에요. 오른쪽 막대는 모델이 낸 확률이고, 빨간 막대가 고른 토큰이에요. 아래 두 줄은 문장 확률과 지금까지 읽은 토큰 수예요.

같은 반복문을 코드로 돌려 봐요.

```python
MODEL = {
    ("나는",): {"밥을": 0.6, "잤다": 0.3, "<eos>": 0.1},
    ("나는", "밥을"): {"먹었다": 0.7, "<eos>": 0.2, "잤다": 0.1},
    ("나는", "밥을", "먹었다"): {"<eos>": 0.8, "밥을": 0.2},
}

def generate(prompt, max_new=5):
    tokens, prob, fed = list(prompt), 1.0, 0
    for step in range(1, max_new + 1):        # 멈춤 조건 1: 최대 길이
        dist = MODEL[tuple(tokens)]           # 순전파 1번: 접두사 전체를 넣어요
        fed += len(tokens)                    # 캐시 없이 이번에 다시 읽은 토큰 수
        nxt = max(dist, key=dist.get)         # 탐욕적 선택: 가장 큰 확률
        prob *= dist[nxt]
        print(f"{step}번째 순전파: 입력 {len(tokens)}개 -> '{nxt}' (p={dist[nxt]})")
        if nxt == "<eos>":                    # 멈춤 조건 2: 종료 토큰
            break
        tokens.append(nxt)
    return tokens, prob, fed

tokens, prob, fed = generate(["나는"])
print("결과:", " ".join(tokens), "/ 문장 확률:", round(prob, 3), "/ 읽은 토큰 합:", fed)
```

실행 결과

```text
1번째 순전파: 입력 1개 -> '밥을' (p=0.6)
2번째 순전파: 입력 2개 -> '먹었다' (p=0.7)
3번째 순전파: 입력 3개 -> '<eos>' (p=0.8)
결과: 나는 밥을 먹었다 / 문장 확률: 0.336 / 읽은 토큰 합: 6
```

순전파가 3번 일어났어요. 앞 순전파가 끝나야 다음 입력이 정해지니까, 이 3번은 차례로만 돌 수 있어요.

## 왜 이렇게 돼요?

1. 모델은 학습 때 "앞 토큰들 → 다음 토큰"만 배웠어요. 인과 마스크가 뒤쪽을 가렸기 때문이에요.
2. 그래서 생성할 때 모델에게 물을 수 있는 것도 "지금 접두사 다음은?" 하나뿐이에요.
3. 문장 전체 확률은 연쇄 법칙으로 "다음 토큰 확률"들의 곱이에요. 곱의 항 하나하나가 순전파 한 번의 출력이에요. 위 예에서는 0.6 × 0.7 × 0.8 = 0.336이에요.
4. 다음 단계 입력에는 이번 단계에서 고른 토큰이 들어가야 해요. 그래서 단계 사이에 기다림(데이터 의존)이 생기고, 단계들을 동시에 돌릴 수 없어요(Kwon 외 2.2절).
5. 멈춤 조건이 둘(종료 토큰, 최대 길이)인 이유도 있어요. 모델이 종료 토큰을 끝내 고르지 않을 수 있어서 상한이 따로 필요해요.

::: why
"다음 입력 = 방금 고른 토큰", 이 한 줄이 핵심이에요. 이 한 줄 때문에 응답이 한 토큰씩 나오고, 단계를 동시에 돌릴 수 없고, 앞 토큰을 매번 다시 읽게 돼요.
:::

## 이럴 땐 조심해요

- **탐욕적 선택이 최선은 아니에요.** 지금 가장 큰 확률을 골라도 문장 전체 확률이 가장 크다는 보장은 없어요. 아래 코드에서 볼게요.
- **되돌리기가 없어요.** 한 번 고른 토큰은 다음 입력이 되어 끝까지 영향을 줘요. 앞에서 틀리면 뒤는 그 틀린 토큰을 전제로 이어져요.
- **확률 최대가 좋은 글은 아니에요.** Holtzman 외(2019)는 확률을 최대로 하는 디코딩이 밋밋하고 이상하게 되풀이되는 글을 만든다고 보고해요. 그래서 대화형 생성에서는 샘플링을 많이 써요.
- **다시 읽는 비용이 빠르게 커져요.** 캐시 없이 순전파를 n번 돌리면, 매번 그때까지의 토큰을 모두 읽어서 1 + 2 + … + n = n(n+1)/2개를 읽어요. 순전파 횟수(n)의 제곱에 비례해 늘어나죠. 위 예의 합 6(= 1 + 2 + 3)이 그 시작이에요. KV 캐시가 이 문제를 풀어요.

탐욕적 선택이 지는 작은 예예요. 첫 토큰 후보가 둘(A 경로, B 경로)이고, 각 경로의 둘째 토큰 최선 확률이 다를 때예요.

```python
paths = {"A": (0.5, 0.4), "B": (0.4, 0.9)}   # 경로: (첫 토큰 확률, 그 뒤 최선 토큰 확률)
for first, (p1, p2) in paths.items():
    print(f"{first}로 시작: {p1} x {p2} = {p1 * p2:.2f}")
greedy = max(paths, key=lambda k: paths[k][0])                 # 첫 단계만 보고 고르기
best = max(paths, key=lambda k: paths[k][0] * paths[k][1])     # 문장 전체 확률로 고르기
print("탐욕적 선택:", greedy, "/ 문장 전체로 본 최선:", best)
```

실행 결과

```text
A로 시작: 0.5 x 0.4 = 0.20
B로 시작: 0.4 x 0.9 = 0.36
탐욕적 선택: A / 문장 전체로 본 최선: B
```

첫 단계에서 0.5짜리 A 경로를 고르면 문장 확률이 0.20인데, 0.4짜리 B 경로로 시작했다면 0.36이에요. 후보 여러 개를 남겨 두고 함께 넓혀 가는 빔 탐색(beam search)이 이 문제를 줄여요. Vaswani 외(2017)는 번역에서 빔 크기 4를 썼어요(6.1절).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**한 번에 다 만드는 함수 (return)**

```python
def answer(prompt):
    tokens = list(prompt)
    while True:
        nxt = pick(model(tokens))
        if nxt == "<eos>":
            return tokens
        tokens.append(nxt)
```

끝까지 다 만든 뒤에야 결과를 돌려줘요. 사용자는 마지막 토큰이 나올 때까지 빈 화면을 봐요.
:::
::: col
**하나씩 내놓는 생성기 (yield)**

```python
def stream(prompt):
    tokens = list(prompt)
    while True:
        nxt = pick(model(tokens))
        if nxt == "<eos>":
            return
        tokens.append(nxt)
        yield nxt
```

토큰 하나를 만들 때마다 바로 내놓고 멈춰 있다가, 다음 값을 달라고 하면 이어서 돌아요.
:::
::::

응답이 한 토큰씩 화면에 흘러나오는 스트리밍(streaming)이 오른쪽 모양이에요. 같은 점은 둘 다 다음 토큰을 만들려면 앞의 토큰 목록이 있어야 한다는 거예요. 다른 점은 결과를 넘기는 때예요. 위 코드는 설명용이고, 실제 서버는 여러 요청의 반복문을 한 번의 순전파에 묶어 돌려요(연속 배칭).

그리디 알고리즘(greedy algorithm)과도 닮았어요. 둘 다 지금 가장 좋아 보이는 걸 골라요. 다만 그리디 알고리즘은 "이렇게 골라도 손해가 없다"는 증명이 있는 문제에만 쓰는데, 탐욕적 디코딩에는 그런 증명이 없어요.

::: fold
**JavaScript를 안다면**

JavaScript의 생성기 함수(`function*`)도 같은 모양이에요. `yield` 키워드에서 멈췄다가 `next()` 메서드를 부르면 이어서 돌아요.

```js
function* stream(prompt) {
  const tokens = [...prompt];
  while (true) {
    const nxt = pick(model(tokens));
    if (nxt === "<eos>") return;
    tokens.push(nxt);
    yield nxt;
  }
}
```
:::

## 스스로 확인해 봐요

::: check
위 예에서 순전파는 3번인데 문장에 새로 붙은 토큰은 2개뿐이에요. 왜 그럴까요?

마지막 순전파가 종료 토큰을 골랐기 때문이에요. "끝"도 순전파 한 번으로 골라야 하니까 순전파 수는 새 토큰 수 + 1이에요.
:::

::: check
탐욕적 디코딩이 문장 전체 확률을 최대로 만들지 못하는 작은 예를 직접 만들어 보세요.

첫 단계에서 A 0.5, B 0.4이고, A 뒤 최선이 0.4, B 뒤 최선이 0.9라고 해 봐요. 탐욕은 A 경로(0.5 × 0.4 = 0.20)를 고르지만 B 경로가 0.4 × 0.9 = 0.36으로 더 커요.
:::

::: check
안 보고 `generate` 함수를 다시 써 보세요. 멈춤 조건 두 가지는 어디에 들어가나요?

최대 길이(`max_new` 인자)는 for 반복문의 범위에, 종료 토큰 확인은 토큰을 고른 바로 뒤의 if 문에 들어가요.
:::
