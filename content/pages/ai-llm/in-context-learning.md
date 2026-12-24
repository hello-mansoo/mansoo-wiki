---
{
  "title": "프롬프트와 인컨텍스트 학습",
  "titleEn": "Prompting · In-Context Learning (zero-/one-/few-shot)",
  "summary": "가중치는 그대로 두고, 과제 설명과 예시를 프롬프트에 넣어 모델이 그 패턴을 따르게 해요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["llm","prompting","few-shot"],
  "links": [
    {"to":"ai-llm/next-token-prediction","kind":"builds_on","reason":"모델은 프롬프트 뒤에 올 가장 그럴듯한 글을 이어 써요. 인컨텍스트 학습의 예시가 '입력 => 출력' 패턴을 보여 주면, 그 패턴을 잇는 것이 가장 그럴듯한 다음 토큰이 돼요."},
    {"to":"ai-llm/context-window","kind":"builds_on","reason":"인컨텍스트 학습의 예시는 모두 컨텍스트 창 안에 들어가야 해요. GPT-3가 few-shot 예시를 10~100개로 잡은 것도 2048토큰 창에 들어가는 만큼이었기 때문이에요."},
    {"to":"ai-llm/sft","kind":"contrasts","reason":"인컨텍스트 학습과 지도 미세조정은 둘 다 예시로 원하는 행동을 알려 줘요. 지도 미세조정은 예시로 가중치를 바꿔 다음 요청에도 남고, 인컨텍스트 학습은 이번 프롬프트에만 있어서 끝나면 사라져요."},
    {"to":"ai-llm/rag","kind":"then","reason":"프롬프트에 예시 대신 질문과 관련된 문서 조각을 넣으면 검색 증강 생성이 돼요. 인컨텍스트 학습처럼 가중치 대신 컨텍스트로 모델을 이끌어요."},
    {"to":"ai-llm/ai-agent","kind":"then","reason":"AI 에이전트의 지시문, 도구 설명, 지난 도구 결과는 모두 프롬프트에 들어가요. 가중치를 바꾸지 않고 프롬프트로 행동을 이끄는 인컨텍스트 학습 위에서 에이전트가 돌아가요."}
  ],
  "sources": [
    {"title":"Language Models are Few-Shot Learners (Brown et al., 2020), Abstract, §1, §2 Figure 2.1","url":"https://arxiv.org/abs/2005.14165","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Calibrate Before Use: Improving Few-Shot Performance of Language Models (Zhao et al., 2021), Abstract","url":"https://arxiv.org/abs/2102.09690","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

챗봇에게 "이런 형식으로 답해 줘"라며 예시 두세 개를 붙여 본 적 있나요? 모델을 다시 학습시킨 것도 아닌데, 답이 예시를 따라와요. 어떻게 그럴까요?

새 과제마다 데이터를 모아 미세조정하면 시간도 비용도 들어요. GPT-3 논문(Brown 외, 2020)은 사람이 몇 개의 예시나 간단한 지시만으로 새 언어 과제를 해내듯, 충분히 큰 언어 모델도 **가중치를 전혀 바꾸지 않고** 프롬프트 안의 과제 설명과 예시만으로 과제를 해낼 수 있음을 보였어요. 이걸 **인컨텍스트 학습(in-context learning)**이라고 불러요.

## 이름부터 알고 가요

- **프롬프트(prompt)**: 모델에 넣는 입력 글 전체예요. 과제 설명, 예시, 실제 질문을 담아요.
- **예시(demonstration)**: "입력 => 출력" 꼴의 보기예요. GPT-3 논문 그림 2.1에는 "sea otter => loutre de mer"처럼 영어를 프랑스어로 옮기는 예시가 나와요.
- **zero-shot**: 예시 없이 과제 설명만 줘요.
- **one-shot**: 과제 설명과 예시 1개를 줘요.
- **few-shot**: 예시 여러 개를 줘요. GPT-3 논문은 컨텍스트(2048토큰)에 들어가는 만큼, 보통 10~100개로 잡았어요(2절).
- **기울기 갱신 없음(no gradient updates)**: 학습처럼 가중치를 고치지 않는다는 뜻이에요. GPT-3는 모든 과제를 이렇게 평가했어요(초록).

비유하면 시험지 첫머리에 실린 "풀이 예시"예요. 수험생의 실력(가중치)은 그대로인데, 예시를 보고 이번 문제를 어떤 형식으로 풀지 알아채는 거죠.

## 한 칸씩 따라가 봐요

진짜 모델 안에서 일어나는 일은 훨씬 복잡해요. 그래서 규칙이 단 두 개인 장난감 모델로 핵심만 봐요. ① 가중치에는 "긍정 0.6 : 부정 0.4"라는 쏠림이 굳어 있어요. ② 프롬프트의 예시 중 질문과 겹치는 단어가 있는 예시는 자기 답 쪽으로 점수를 +1 끌어당겨요. 두 규칙은 끝까지 고정이고, 바뀌는 건 프롬프트에 붙인 예시뿐이에요.

::: sketch
```json
{"caption": "가중치는 그대로 두고 프롬프트에 예시만 하나씩 붙였더니 장난감 모델의 답이 바뀌어요", "kind": "frames", "width": 800, "height": 430, "frames": [{"title": "0-shot", "add": [{"id": "ph", "type": "text", "x": 24, "y": 40, "label": "프롬프트", "size": 20}, {"id": "l0", "type": "text", "x": 24, "y": 84, "label": "리뷰의 감정을 고르세요.", "tone": "gray", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 124, "label": "맛이 별로예요 =>", "tone": "red", "size": 20}, {"id": "bh", "type": "text", "x": 450, "y": 40, "label": "모델의 답", "size": 20}, {"id": "bn0", "type": "text", "x": 450, "y": 102, "label": "긍정", "size": 19}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 90.0, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 668.0, "y": 102, "label": "0.600", "tone": "red", "size": 19}, {"id": "bn1", "type": "text", "x": 450, "y": 162, "label": "부정", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 60.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 638.0, "y": 162, "label": "0.400", "size": 19}, {"id": "ans", "type": "text", "x": 450, "y": 236, "label": "→ 긍정 (틀림)", "tone": "red", "size": 20}, {"id": "sep", "type": "line", "x": 24, "y": 300, "x2": 776, "y2": 300, "tone": "gray"}, {"id": "w1", "type": "text", "x": 24, "y": 330, "label": "가중치(고정): 쏠림 0.6 : 0.4 · 비슷한 예시 하나에 +1", "tone": "gray", "size": 18}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "이번 요청의 예시 0개", "size": 19}], "note": "장난감 모델이에요. 가중치에는 '긍정 0.6 : 부정 0.4'라는 쏠림이 굳어 있어요. 예시 없이 \"맛이 별로예요\"를 물으면 **긍정 0.600**으로 ==틀린 답==을 내요.", "guess": {"ask": "'맛이 최고예요 => 긍정' 예시를 붙이면 긍정 확률은?", "choices": ["올라요", "그대로예요", "내려가요"], "answer": ["올라요"]}}, {"title": "1-shot", "add": [{"id": "d0", "type": "text", "x": 24, "y": 124, "label": "맛이 최고예요 => 긍정", "tone": "blue", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 164, "label": "맛이 별로예요 =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 120.5, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 698.5, "y": 102, "label": "0.803", "tone": "red", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 29.5, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 607.5, "y": 162, "label": "0.197", "size": 19}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "이번 요청의 예시 1개", "size": 19}], "note": "예시 \"맛이 최고예요 => 긍정\"을 붙였어요. 질문과 \"맛이\"가 겹쳐서 긍정 쪽으로 +1 끌려요. 긍정이 **0.803**까지 올라 ==더 틀려요==. 어떤 예시를 고르느냐가 중요해요."}, {"title": "2-shot", "add": [{"id": "d1", "type": "text", "x": 24, "y": 164, "label": "서비스가 별로예요 => 부정", "tone": "blue", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 204, "label": "맛이 별로예요 =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 90.0, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 668.0, "y": 102, "label": "0.600", "tone": "red", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 60.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 638.0, "y": 162, "label": "0.400", "size": 19}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "이번 요청의 예시 2개", "size": 19}], "note": "\"서비스가 별로예요 => 부정\"을 더 붙였어요. \"별로예요\"가 겹쳐 부정 쪽으로 +1이에요. 양쪽이 비겨서 다시 **0.600**이에요.", "guess": {"ask": "'가격도 별로예요 => 부정'까지 붙이면 답은?", "choices": ["긍정", "부정"], "answer": ["부정"]}}, {"title": "3-shot", "add": [{"id": "d2", "type": "text", "x": 24, "y": 204, "label": "가격도 별로예요 => 부정", "tone": "blue", "size": 19}, {"id": "q", "type": "text", "x": 24, "y": 244, "label": "맛이 별로예요 =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 53.3, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 631.3, "y": 102, "label": "0.356", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 96.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 674.7, "y": 162, "label": "0.644", "tone": "red", "size": 19}, {"id": "ans", "type": "text", "x": 450, "y": 236, "label": "→ 부정 (맞음)", "tone": "red", "size": 20}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "이번 요청의 예시 3개", "size": 19}], "note": "\"가격도 별로예요 => 부정\"까지 붙이면 부정 쪽이 +2가 돼요. 부정 **0.644**로 ==답이 바뀌었어요==. 그동안 가중치는 한 번도 안 바뀌었어요.", "guess": {"ask": "다음 요청에서 예시를 모두 빼면?", "choices": ["부정 그대로", "긍정으로 돌아가요"], "answer": ["긍정으로 돌아가요"]}}, {"title": "다음 요청", "remove": ["d0", "d1", "d2"], "add": [{"id": "q", "type": "text", "x": 24, "y": 124, "label": "맛이 별로예요 =>", "tone": "red", "size": 20}, {"id": "bb0", "type": "box", "x": 570, "y": 84, "w": 90.0, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "bv0", "type": "text", "x": 668.0, "y": 102, "label": "0.600", "tone": "red", "size": 19}, {"id": "bb1", "type": "box", "x": 570, "y": 144, "w": 60.0, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "bv1", "type": "text", "x": 638.0, "y": 162, "label": "0.400", "size": 19}, {"id": "ans", "type": "text", "x": 450, "y": 236, "label": "→ 긍정 (틀림)", "tone": "red", "size": 20}, {"id": "w2", "type": "text", "x": 24, "y": 370, "label": "이번 요청의 예시 0개", "size": 19}], "note": "다음 요청에서 예시를 빼면 다시 긍정 **0.600**이에요. 예시는 그 요청의 프롬프트에만 있었으니 ==남는 게 없어요==."}]}
```
:::

빨간 줄이 실제 질문, 파란 줄이 질문과 단어가 겹치는 예시예요. 오른쪽 막대가 모델이 두 답에 준 확률이에요.

```python
import math

PRIOR = {"긍정": 0.6, "부정": 0.4}     # 사전 학습에서 굳은 쏠림 (가중치, 고정)
PULL = 1.0                             # 비슷한 예시 하나가 끌어당기는 힘 (고정)

def predict(demos, query):
    words = set(query.split())
    score = {lab: math.log(p) for lab, p in PRIOR.items()}
    for text, lab in demos:
        if words & set(text.split()):        # 질문과 겹치는 단어가 있는 예시만
            score[lab] += PULL
    total = sum(math.exp(v) for v in score.values())
    return {lab: math.exp(v) / total for lab, v in score.items()}

def build_prompt(demos, query):
    lines = ["리뷰의 감정을 고르세요."] + [f"{t} => {l}" for t, l in demos] + [f"{query} =>"]
    return "\n".join(lines)

demos = [("맛이 최고예요", "긍정"), ("서비스가 별로예요", "부정"), ("가격도 별로예요", "부정")]
query = "맛이 별로예요"
for k in range(4):                     # 예시 0개, 1개, 2개, 3개
    p = predict(demos[:k], query)
    print(f"{k}-shot: 긍정 {p['긍정']:.3f}, 부정 {p['부정']:.3f} -> {max(p, key=p.get)}")
print(build_prompt(demos, query))
```

실행 결과

```text
0-shot: 긍정 0.600, 부정 0.400 -> 긍정
1-shot: 긍정 0.803, 부정 0.197 -> 긍정
2-shot: 긍정 0.600, 부정 0.400 -> 긍정
3-shot: 긍정 0.356, 부정 0.644 -> 부정
리뷰의 감정을 고르세요.
맛이 최고예요 => 긍정
서비스가 별로예요 => 부정
가격도 별로예요 => 부정
맛이 별로예요 =>
```

`PRIOR` 값과 `PULL` 값은 한 번도 안 바뀌었는데 답이 긍정에서 부정으로 바뀌었어요. 진짜 모델에서도 예시가 늘면 결과가 좋아지는 경우가 많아요. GPT-3 175B는 퀴즈형 질의응답 데이터셋 TriviaQA에서 zero-shot 64.3%, one-shot 68.0%, few-shot 71.2%의 정확도를 냈어요(1절).

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**인컨텍스트 학습**

예시를 프롬프트에 넣어요. 가중치는 그대로라 요청이 끝나면 효과도 사라져요. 준비가 빠르지만 매 요청마다 예시가 컨텍스트 자리와 처리 비용을 써요.
:::
::: col
**지도 미세조정(SFT)**

예시로 가중치를 고쳐요. 다음 요청에도 효과가 남아요. 데이터를 모으고 학습시키는 비용이 들지만, 요청마다 예시를 넣을 필요는 없어요.
:::
::::

## 이럴 땐 조심해요

- **예시 배치에 민감해요**: Zhao 외(2021)는 프롬프트 형식, 고른 예시, **예시의 순서**만 바꿔도 GPT-3의 few-shot 정확도가 우연 수준에서 최고 수준까지 오갈 수 있다고 보고했어요. 원인으로 프롬프트 끝 쪽 답이나 학습 데이터에 흔한 답을 고르는 쏠림을 들어요. 위 장난감에서도 첫 예시 하나가 답을 더 틀리게 만들었죠.
- **컨텍스트를 써요**: 예시가 길수록 실제 입력이 쓸 자리가 줄고, 처리 비용(프리필)이 늘어요.
- **남지 않아요**: 요청이 끝나면 예시의 효과도 사라져요. 매 요청마다 다시 넣어야 해요.
- **모든 과제에 통하지는 않아요**: GPT-3 논문도 few-shot이 여전히 어려운 데이터셋이 있다고 적어요(초록).

## 스스로 확인해 봐요

::: check
few-shot 프롬프트로 성능이 오른 뒤, 다음 요청에서 예시를 빼면 어떻게 될까요? 왜 그런가요?

예시의 효과가 사라져요. 가중치는 바뀌지 않았고, 예시는 그 요청의 프롬프트에만 있었기 때문이에요.
:::

::: check
예시 두 개의 순서만 바꿨는데 답이 달라졌어요. 어떤 연구가 이 현상을 다뤘고, 원인을 무엇으로 봤을까요?

Zhao 외(2021) "Calibrate Before Use"예요. 프롬프트 끝 쪽 답이나 사전 학습 데이터에 흔한 답으로 쏠리는 모델의 편향을 원인으로 봤어요.
:::

::: check
안 보고 다시 해 보기: 장난감 모델에 예시 "서비스가 별로예요 => 부정" 하나만 붙이면 답은 무엇일까요?

부정 쪽만 +1이라 점수는 긍정 log 0.6, 부정 log 0.4 + 1이에요. 자연로그의 밑 e(약 2.718)를 쓰면 부정 확률은 0.4 × e ÷ (0.6 + 0.4 × e) ≈ 0.644라서 답은 부정이에요. 같은 예시라도 무엇을 먼저 고르느냐에 따라 1-shot 답이 달라져요.
:::
