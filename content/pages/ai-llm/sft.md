---
{
  "title": "지도 미세조정",
  "titleEn": "Supervised Fine-Tuning (SFT)",
  "summary": "사람이 쓴 '지시 → 좋은 답' 예시로 더 학습시켜, 지시를 따르는 답의 형식을 익혀요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["llm","training","fine-tuning"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"ai-llm/pretraining","kind":"builds_on","reason":"지도 미세조정은 사전 학습과 같은 다음 토큰 교차 엔트로피를 써요. 바뀌는 건 데이터(지시-답 쌍)와 손실을 셀 위치뿐이라, 사전 학습을 먼저 알면 차이만 보면 돼요."},
    {"to":"ai-llm/rlhf-dpo","kind":"then","reason":"지도 미세조정은 '좋은 답 하나'를 흉내 내요. 두 답 중 어느 쪽이 나은지라는 비교 정보까지 쓰는 게 RLHF와 DPO이고, InstructGPT에서는 SFT 모델이 그 출발점이에요."},
    {"to":"ai-llm/in-context-learning","kind":"contrasts","reason":"지도 미세조정과 인컨텍스트 학습은 둘 다 예시로 원하는 행동을 알려 줘요. 지도 미세조정은 예시로 가중치를 바꾸고, 인컨텍스트 학습은 가중치를 그대로 두고 예시를 프롬프트에만 넣어요."}
  ],
  "sources": [
    {"title":"Training language models to follow instructions with human feedback (Ouyang et al., 2022), Abstract, §3.1, §3.2, §3.5, Figure 2","url":"https://arxiv.org/abs/2203.02155","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"TRL documentation v1.20.0 — SFT Trainer (Train on completion only, completion_only_loss)","url":"https://huggingface.co/docs/trl/sft_trainer","publisher":"Hugging Face","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

사전 학습만 한 모델에게 "한국의 수도는?"이라고 물으면 어떻게 될까요? 답 대신 비슷한 질문을 줄줄이 이어 쓸 수도 있어요. 글을 그럴듯하게 이어 쓰는 법만 배웠지, "질문에 답한다"는 약속은 배운 적이 없거든요.

InstructGPT 논문(Ouyang 외, 2022)도 모델을 키우는 것만으로는 사용자의 의도를 잘 따르게 되지 않고, 사실과 다르거나 해롭거나 도움이 안 되는 답을 낼 수 있다는 데서 출발해요. **지도 미세조정(Supervised Fine-Tuning, SFT)**은 사람이 직접 쓴 "지시 → 좋은 답" 예시를 보여 주며 사전 학습 모델을 조금 더 학습시켜요. 그러면 모델이 지시를 받았을 때 답의 형식으로 응답하게 돼요.

## 이름부터 알고 가요

- **시연 데이터(demonstration data)**: 프롬프트마다 사람이 쓴 모범 답이에요. InstructGPT의 SFT 데이터에는 학습 프롬프트가 약 1만 3천 개 있어요(3.2절).
- **프롬프트-완성(prompt-completion) 형식**: 예시 하나를 "프롬프트"와 "완성(답)" 두 부분으로 나눠 저장하는 형식이에요.
- **손실 마스크(loss mask)**: 손실을 셀 위치만 고르는 표시예요. 프롬프트 위치를 빼고 답 위치만 세는 데 써요.
- **음의 로그 우도(negative log-likelihood, NLL)**: 모델이 정답 토큰에 준 확률이 p일 때 −log p예요. 교차 엔트로피와 같아요.

비유하면 사전 학습은 책을 많이 읽은 상태이고, SFT는 모범 답안지를 보며 "질문이 오면 이렇게 답한다"는 형식을 익히는 연습이에요.

## 한 칸씩 따라가 봐요

InstructGPT의 3단계 중 1단계가 SFT예요. 라벨러가 프롬프트에 모범 답을 쓰고, 그걸로 GPT-3를 지도 학습해 SFT 모델을 만들어요(3.1절, 그림 2). 학습 규칙은 사전 학습과 같아요. 위치마다 다음 정답 토큰의 −log p를 줄여요. 다른 점은 **어느 위치를 셀지**예요.

처음엔 예시 한 쌍과, 모델이 정답 토큰마다 준 확률(설명용으로 정한 값)이 있어요.

::: sketch
```json
{"caption": "SFT 예시 한 쌍을 한 줄로 잇고, 프롬프트 자리를 손실에서 빼면 평균이 1.291에서 0.415가 돼요", "kind": "frames", "width": 800, "height": 440, "frames": [{"title": "예시 한 쌍", "add": [{"id": "lp", "type": "text", "x": 24, "y": 70, "label": "학습 예시 하나", "size": 20}, {"id": "bp", "type": "box", "x": 24, "y": 100, "w": 360, "h": 64, "label": "프롬프트: 질문: 수도는? 답:", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "br", "type": "box", "x": 410, "y": 100, "w": 360, "h": 64, "label": "완성(답): 서울 이에요", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "n1", "type": "text", "x": 24, "y": 220, "label": "사람(라벨러)이 쓴 모범 답이에요", "size": 19}, {"id": "n2", "type": "text", "x": 24, "y": 260, "label": "SFT는 이 둘을 한 줄로 이어 붙여 학습해요", "size": 19}], "note": "SFT의 학습 예시는 ==프롬프트와 모범 답의 쌍==이에요. \"질문: 수도는? 답:\" 뒤에 사람이 쓴 \"서울이에요\"가 와요."}, {"title": "한 칸 밀기", "remove": ["lp", "bp", "br"], "add": [{"id": "li", "type": "text", "x": 24, "y": 118.0, "label": "입력", "size": 19}, {"id": "lt", "type": "text", "x": 24, "y": 198.0, "label": "정답", "size": 19}, {"id": "i0", "type": "box", "x": 120, "y": 96, "w": 100, "h": 44, "label": "<s>", "size": 18}, {"id": "t0", "type": "box", "x": 120, "y": 176, "w": 100, "h": 44, "label": "질문:", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "a0", "type": "arrow", "x": 170.0, "y": 144, "x2": 170.0, "y2": 172, "tone": "gray"}, {"id": "i1", "type": "box", "x": 228, "y": 96, "w": 100, "h": 44, "label": "질문:", "size": 18}, {"id": "t1", "type": "box", "x": 228, "y": 176, "w": 100, "h": 44, "label": "수도는?", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "a1", "type": "arrow", "x": 278.0, "y": 144, "x2": 278.0, "y2": 172, "tone": "gray"}, {"id": "i2", "type": "box", "x": 336, "y": 96, "w": 100, "h": 44, "label": "수도는?", "size": 18}, {"id": "t2", "type": "box", "x": 336, "y": 176, "w": 100, "h": 44, "label": "답:", "tone": "gray", "fill": "hachure", "size": 18}, {"id": "a2", "type": "arrow", "x": 386.0, "y": 144, "x2": 386.0, "y2": 172, "tone": "gray"}, {"id": "i3", "type": "box", "x": 444, "y": 96, "w": 100, "h": 44, "label": "답:", "size": 18}, {"id": "t3", "type": "box", "x": 444, "y": 176, "w": 100, "h": 44, "label": "서울", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a3", "type": "arrow", "x": 494.0, "y": 144, "x2": 494.0, "y2": 172, "tone": "gray"}, {"id": "i4", "type": "box", "x": 552, "y": 96, "w": 100, "h": 44, "label": "서울", "size": 18}, {"id": "t4", "type": "box", "x": 552, "y": 176, "w": 100, "h": 44, "label": "이에요", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a4", "type": "arrow", "x": 602.0, "y": 144, "x2": 602.0, "y2": 172, "tone": "gray"}, {"id": "i5", "type": "box", "x": 660, "y": 96, "w": 100, "h": 44, "label": "이에요", "size": 18}, {"id": "t5", "type": "box", "x": 660, "y": 176, "w": 100, "h": 44, "label": "<eos>", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a5", "type": "arrow", "x": 710.0, "y": 144, "x2": 710.0, "y2": 172, "tone": "gray"}, {"id": "n1", "type": "text", "x": 24, "y": 270, "label": "위치마다 바로 다음 토큰이 정답이에요", "size": 19}, {"id": "n2", "type": "text", "x": 24, "y": 310, "label": "회색: 프롬프트 몫 · 파랑: 답 몫", "size": 19}], "note": "둘을 한 줄로 잇고 한 칸 밀면, 위치마다 바로 다음 토큰이 정답이 돼요. 사전 학습과 ==똑같은 모양==이에요. 다른 건 정답의 앞 절반이 프롬프트라는 점이에요."}, {"title": "확률", "remove": ["n1", "n2"], "add": [{"id": "v0", "type": "box", "x": 150, "y": 334.5, "w": 40, "h": 5.5, "tone": "gray", "fill": "hachure"}, {"id": "vl0", "type": "text", "x": 138, "y": 362, "label": "0.05", "size": 18}, {"id": "v1", "type": "box", "x": 258, "y": 329.0, "w": 40, "h": 11.0, "tone": "gray", "fill": "hachure"}, {"id": "vl1", "type": "text", "x": 246, "y": 362, "label": "0.10", "size": 18}, {"id": "v2", "type": "box", "x": 366, "y": 307.0, "w": 40, "h": 33.0, "tone": "gray", "fill": "hachure"}, {"id": "vl2", "type": "text", "x": 354, "y": 362, "label": "0.30", "size": 18}, {"id": "v3", "type": "box", "x": 474, "y": 296.0, "w": 40, "h": 44.0, "tone": "blue", "fill": "hachure"}, {"id": "vl3", "type": "text", "x": 462, "y": 362, "label": "0.40", "size": 18}, {"id": "v4", "type": "box", "x": 582, "y": 252.0, "w": 40, "h": 88.0, "tone": "blue", "fill": "hachure"}, {"id": "vl4", "type": "text", "x": 570, "y": 362, "label": "0.80", "size": 18}, {"id": "v5", "type": "box", "x": 690, "y": 241.0, "w": 40, "h": 99.0, "tone": "blue", "fill": "hachure"}, {"id": "vl5", "type": "text", "x": 678, "y": 362, "label": "0.90", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 300, "label": "p", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "모델이 정답 토큰에 준 확률 p", "size": 19}], "note": "모델이 각 정답 토큰에 준 확률이에요. 질문 쪽 토큰(**0.05**, 0.10)은 맞히기 어렵고, 답 쪽은 0.40~0.90이에요.", "guess": {"ask": "손실이 가장 큰 정답 토큰은?", "choices": ["질문:", "답:", "서울"], "answer": ["질문:"]}}, {"title": "토큰별 손실", "add": [{"id": "v0", "type": "box", "x": 150, "y": 244.1365672462723, "w": 40, "h": 95.9, "tone": "red", "fill": "hachure"}, {"id": "vl0", "type": "text", "x": 138, "y": 362, "label": "2.996", "tone": "red", "size": 18}, {"id": "v1", "type": "box", "x": 258, "y": 266.31727702419056, "w": 40, "h": 73.7, "tone": "red", "fill": "hachure"}, {"id": "vl1", "type": "text", "x": 246, "y": 362, "label": "2.303", "tone": "red", "size": 18}, {"id": "v2", "type": "box", "x": 366, "y": 301.47287026157005, "w": 40, "h": 38.5, "tone": "gray", "fill": "hachure"}, {"id": "vl2", "type": "text", "x": 354, "y": 362, "label": "1.204", "size": 18}, {"id": "v3", "type": "box", "x": 474, "y": 310.67869658002707, "w": 40, "h": 29.3, "tone": "blue", "fill": "hachure"}, {"id": "vl3", "type": "text", "x": 462, "y": 362, "label": "0.916", "size": 18}, {"id": "v4", "type": "box", "x": 582, "y": 332.8594063579453, "w": 40, "h": 7.1, "tone": "blue", "fill": "hachure"}, {"id": "vl4", "type": "text", "x": 570, "y": 362, "label": "0.223", "size": 18}, {"id": "v5", "type": "box", "x": 690, "y": 336, "w": 40, "h": 4, "tone": "blue", "fill": "hachure"}, {"id": "vl5", "type": "text", "x": 678, "y": 362, "label": "0.105", "size": 18}, {"id": "bt", "type": "text", "x": 24, "y": 300, "label": "−log p", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "손실 = −log p: 확률이 작을수록 커요", "size": 19}], "note": "손실은 −log p예요. 확률이 0.05인 첫 정답 자리의 손실이 **2.996**으로 가장 커요. 사용자가 무엇을 물을지는 ==원래 맞히기 어려우니까요==.", "guess": {"ask": "6개를 모두 세면 평균 손실은?", "choices": ["0.415", "1.291", "2.996"], "answer": ["1.291"]}}, {"title": "모두 세면", "add": [{"id": "ft", "type": "text", "x": 24, "y": 410, "label": "6개 모두 세면 평균 1.291 · 그중 84%가 프롬프트 몫", "tone": "red", "size": 19}], "note": "6개를 모두 세면 평균 손실은 **1.291**이고, 그중 **84%**가 프롬프트 토큰에서 나와요. 학습이 ==질문을 맞히는 데== 힘을 쓰게 돼요.", "guess": {"ask": "답 토큰 3개만 세면 평균 손실은?", "choices": ["0.415", "1.291"], "answer": ["0.415"]}}, {"title": "답만 세면", "remove": ["v0", "v1", "v2"], "add": [{"id": "t0", "type": "box", "x": 120, "y": 176, "w": 100, "h": 44, "label": "(빼요)", "tone": "gray", "size": 18}, {"id": "t1", "type": "box", "x": 228, "y": 176, "w": 100, "h": 44, "label": "(빼요)", "tone": "gray", "size": 18}, {"id": "t2", "type": "box", "x": 336, "y": 176, "w": 100, "h": 44, "label": "(빼요)", "tone": "gray", "size": 18}, {"id": "vl0", "type": "text", "x": 138, "y": 362, "label": "안 셈", "tone": "gray", "size": 18}, {"id": "vl1", "type": "text", "x": 246, "y": 362, "label": "안 셈", "tone": "gray", "size": 18}, {"id": "vl2", "type": "text", "x": 354, "y": 362, "label": "안 셈", "tone": "gray", "size": 18}, {"id": "v3", "type": "box", "x": 474, "y": 310.7, "w": 40, "h": 29.3, "tone": "blue", "fill": "hachure"}, {"id": "v4", "type": "box", "x": 582, "y": 332.9, "w": 40, "h": 7.1, "tone": "blue", "fill": "hachure"}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "답 3개만 세면 평균 0.415", "tone": "blue", "size": 19}], "note": "프롬프트 자리를 손실에서 빼면(손실 마스크) 답 3개만 남아 평균이 **0.415**예요. 이제 기울기는 ==좋은 답을 쓰는 쪽으로만== 가중치를 움직여요."}]}
```
:::

윗줄은 모델에 들어가는 입력, 아랫줄은 그 자리의 정답이에요. 회색은 프롬프트 몫, 파랑은 답 몫, 빨강은 손실이 특히 큰 자리예요.

```python
import math

tokens = [("질문:", 0.05, "prompt"), ("수도는?", 0.10, "prompt"), ("답:", 0.30, "prompt"),
          ("서울", 0.40, "response"), ("이에요", 0.80, "response"), ("<eos>", 0.90, "response")]

def total_nll(rows):                 # 각 토큰의 -log p를 더해요
    return sum(-math.log(p) for _, p, _ in rows)

resp = [r for r in tokens if r[2] == "response"]
print(f"전체 토큰 손실 평균   : {total_nll(tokens) / len(tokens):.3f}  ({len(tokens)}개)")
print(f"응답 토큰만 손실 평균 : {total_nll(resp) / len(resp):.3f}  ({len(resp)}개)")
print(f"전체를 셀 때 프롬프트 몫: {1 - total_nll(resp) / total_nll(tokens):.0%}")
```

실행 결과

```text
전체 토큰 손실 평균   : 1.291  (6개)
응답 토큰만 손실 평균 : 0.415  (3개)
전체를 셀 때 프롬프트 몫: 84%
```

전체를 세면 손실의 84%가 질문 토큰에서 나와요. 그러면 학습이 "사용자 질문을 잘 맞히기"에 힘을 쓰게 돼요. 답만 세면 손실이 오롯이 "좋은 답을 쓰기"에 모여요.

라이브러리도 이렇게 해요. Hugging Face의 TRL 라이브러리(v1.20.0 문서)는 프롬프트-완성 형식 데이터에서 기본으로 완성 토큰에만 손실을 계산하고, `completion_only_loss=False` 설정으로 바꾸면 전체 시퀀스를 세요. 대화 형식이면 `assistant_only_loss=True` 설정으로 어시스턴트 답에만 손실을 걸 수 있어요.

## 이럴 땐 조심해요

- **흉내에는 한계가 있어요**: SFT는 예시의 답을 그대로 따라 쓰도록 배워요. 두 답 중 무엇이 더 나은지 같은 비교 정보는 쓰지 않아요. 그래서 InstructGPT는 2·3단계(보상 모델, 강화 학습)를 더해요.
- **데이터 품질이 곧 상한이에요**: 1만 개 남짓의 예시가 말투와 형식을 정해요. 예시가 틀리면 틀린 형식을 배워요.
- **잊어버릴 수 있어요**: 좁은 데이터로 오래 학습하면 사전 학습에서 익힌 일반 능력이 줄 수 있어요. InstructGPT도 이후 단계에서 공개 자연어 처리(NLP) 데이터셋의 성능 하락을 다루려고 사전 학습 데이터를 섞어요(3.5절의 PPO-ptx).
- **라이브러리 기본값은 바뀌어요**: 위 손실 마스크 기본값은 2026-12-21에 본 TRL v1.20.0 문서 기준이에요.

## 스스로 확인해 봐요

::: check
SFT의 손실 공식은 사전 학습과 같아요. 그런데도 모델의 행동이 바뀌는 이유는 뭘까요?

데이터가 "지시 → 모범 답" 쌍으로 바뀌고, 보통 답 토큰에만 손실을 세기 때문이에요. 같은 공식이 다른 분포의 글을 흉내 내게 해요.
:::

::: check
프롬프트 토큰까지 손실에 넣으면 위 예에서 무슨 일이 생길까요?

평균 손실이 0.415에서 1.291로 커지는데, 그 84%가 질문 토큰을 맞히지 못한 데서 와요. 학습이 답보다 질문 예측에 힘을 나눠 쓰게 돼요.
:::

::: check
안 보고 다시 그려 보기: 예시 한 쌍을 입력 줄과 정답 줄로 나누고, 손실을 셀 칸에만 동그라미를 쳐 보세요.

입력은 <s>부터 마지막 답 토큰 바로 앞까지, 정답은 한 칸 민 줄이에요. 동그라미는 정답 줄의 답 토큰 3칸(서울, 이에요, <eos>)에만 쳐요.
:::
