---
{
  "title": "투기적 디코딩",
  "titleEn": "Speculative Decoding (draft-then-verify)",
  "summary": "작은 모델이 토큰 몇 개를 먼저 추측하고 큰 모델이 한 번에 검증해서, 분포는 그대로 두고 빨라져요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["llm","decoding","serving"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"ai-llm/prefill-decode","kind":"builds_on","reason":"디코드는 가중치 읽기에 막혀 계산이 남아요. 그래서 투기적 디코딩에서 큰 모델이 추측 토큰 여러 개를 한 번에 검증해도 토큰 하나를 만들 때와 시간이 비슷해요."},
    {"to":"ai-llm/sampling","kind":"builds_on","reason":"투기적 디코딩의 받아들이기·거절 규칙은 큰 모델의 샘플링 분포 p와 작은 모델의 분포 q를 비교해요. 온도나 top-p를 쓰면 그 조정이 반영된 p와 q로 비교해요."},
    {"to":"ai-llm/autoregressive-decoding","kind":"builds_on","reason":"자기회귀 생성은 토큰 K개에 큰 모델을 K번 차례로 돌려야 해요. 투기적 디코딩은 이 순차 호출 횟수를 줄이는 방법이에요."},
    {"to":"algorithms/backtracking","kind":"related","reason":"투기적 디코딩은 앞서 추측해 나가다 틀린 지점을 만나면 그 뒤를 버리고 거기서부터 다시 가요. 백트래킹이 유망하지 않은 가지를 버리고 되돌아가는 것과 같은 모양이에요."}
  ],
  "sources": [
    {"title":"Fast Inference from Transformers via Speculative Decoding (Leviathan et al., ICML 2023), Abstract, §2.3 Algorithm 1, §3.1 Eq. (1)","url":"https://arxiv.org/abs/2211.17192","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Accelerating Large Language Model Decoding with Speculative Sampling (Chen et al., 2023), Abstract","url":"https://arxiv.org/abs/2302.01318","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Speculative Decoding","url":"https://docs.vllm.ai/en/latest/features/speculative_decoding/","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

큰 모델로 토큰 100개를 만들려면 모델을 100번 차례로 돌려야 해요. Leviathan 외(2023) 초록의 첫 문장도 이 점을 짚어요. 그런데 디코드 한 번은 가중치를 읽느라 시간이 걸릴 뿐, 계산 능력은 남아요. 게다가 쉬운 토큰(조사, 이어지는 단어)은 작은 모델도 잘 맞혀요. 이 남는 힘을 쓸 수는 없을까요?

**투기적 디코딩(speculative decoding)**은 작은 모델이 토큰 몇 개를 먼저 추측하고, 큰 모델이 그 추측 전체를 **한 번의 실행으로** 검증하게 해요. 특별한 받아들이기 규칙 덕분에 결과는 큰 모델만으로 뽑은 것과 **같은 분포**예요. 논문은 구글의 큰 언어 모델 T5-XXL에서 출력이 같은 채 2~3배 빨라졌다고 보고해요.

## 이름부터 알고 가요

- **목표 모델(target model, M_p)**: 결과의 품질을 책임지는 큰 모델이에요. 다음 토큰 분포 p를 내요.
- **초안 모델(draft model, M_q)**: 추측을 빠르게 내는 작은 모델이에요. 분포 q를 내요.
- **γ(감마)**: 한 번에 추측하는 토큰 수예요.
- **받아들이기 규칙**: 추측 토큰 x를 확률 min(1, p(x)/q(x))로 받아들여요. 거절하면 분포 norm(max(0, p − q))에서 다시 뽑아요. norm은 합이 1이 되게 나누는 거예요(2.3절).
- **α(알파)**: 추측 하나가 받아들여질 확률의 평균이에요. q가 p와 비슷할수록 커요.

비유하면 신입이 초안을 여러 줄 써 오고, 선배가 한 번에 훑어보며 앞에서부터 맞는 줄까지 통과시키는 거예요. 처음 틀린 줄은 선배가 고쳐 쓰고, 그 뒤 초안은 버려요.

## 한 칸씩 따라가 봐요

알고리즘 1의 한 단계는 이래요. ① 초안 모델이 γ개를 차례로 추측해요. ② 목표 모델이 접두사 + 추측들에 대해 γ + 1개 위치의 분포를 **한 번에** 계산해요. ③ 앞에서부터 받아들이기 규칙을 적용해, 처음 거절된 곳에서 멈추고 그 자리는 고친 분포에서 다시 뽑아요. ④ 모두 받아들였으면 목표 모델의 마지막 분포에서 하나를 더 뽑아요. 그래서 한 단계에 1개에서 γ + 1개까지 토큰이 생겨요.

처음엔 토큰이 a, b, c뿐인 장난감과, 서로 다른 두 분포 p, q가 있어요. γ = 3으로 두 단계를 돌려 봐요.

::: sketch
```json
{"caption": "초안 모델의 추측 3개를 목표 모델이 한 번에 검사해 받아들이거나 거절하는 두 단계", "kind": "frames", "width": 820, "height": 470, "frames": [{"title": "준비", "add": [{"id": "dh", "type": "text", "x": 24, "y": 40, "label": "토큰", "size": 18}, {"id": "dn0", "type": "text", "x": 24, "y": 72, "label": "p 목표", "size": 18}, {"id": "dv00", "type": "text", "x": 170, "y": 72, "label": "0.6", "size": 18}, {"id": "dv01", "type": "text", "x": 240, "y": 72, "label": "0.3", "size": 18}, {"id": "dv02", "type": "text", "x": 310, "y": 72, "label": "0.1", "size": 18}, {"id": "dn1", "type": "text", "x": 24, "y": 102, "label": "q 초안", "size": 18}, {"id": "dv10", "type": "text", "x": 170, "y": 102, "label": "0.3", "size": 18}, {"id": "dv11", "type": "text", "x": 240, "y": 102, "label": "0.6", "size": 18}, {"id": "dv12", "type": "text", "x": 310, "y": 102, "label": "0.1", "size": 18}, {"id": "dn2", "type": "text", "x": 24, "y": 132, "label": "받을 확률", "size": 18}, {"id": "dv20", "type": "text", "x": 170, "y": 132, "label": "1", "size": 18}, {"id": "dv21", "type": "text", "x": 240, "y": 132, "label": "0.5", "size": 18}, {"id": "dv22", "type": "text", "x": 310, "y": 132, "label": "1", "size": 18}, {"id": "dt0", "type": "text", "x": 170, "y": 40, "label": "a", "size": 18}, {"id": "dt1", "type": "text", "x": 240, "y": 40, "label": "b", "size": 18}, {"id": "dt2", "type": "text", "x": 310, "y": 40, "label": "c", "size": 18}, {"id": "hint", "type": "text", "x": 420, "y": 72, "label": "받을 확률 = min(1, p ÷ q)", "size": 18}, {"id": "hint2", "type": "text", "x": 420, "y": 102, "label": "q가 p보다 자주 내는 b는 절반만 받아요", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "한 번에 초안 3개(γ = 3)를 추측하게 할게요", "size": 19}], "note": "토큰이 a, b, c뿐인 장난감이에요. 큰 목표 모델의 분포 p와 작은 초안 모델의 분포 q가 달라요. 초안 토큰 x는 확률 ==min(1, p(x) ÷ q(x))==로 받아들여요. a는 1, b는 **0.5**, c는 1이에요."}, {"title": "초안 3개", "remove": ["hint", "hint2"], "add": [{"id": "drl", "type": "text", "x": 24, "y": 206, "label": "초안", "size": 19}, {"id": "dr0", "type": "box", "x": 140, "y": 186, "w": 72, "h": 40, "label": "a", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "dr1", "type": "box", "x": 242, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "dr2", "type": "box", "x": 344, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "yellow", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "1단계: 초안이 a, b, b를 추측 → 목표 모델은 한 번에 검사", "size": 19}], "note": "초안 모델이 q에서 세 개를 차례로 뽑아 **a, b, b**를 추측해요. 목표 모델은 이 세 자리를 ==한 번의 실행==으로 함께 계산해요.", "guess": {"ask": "a의 받을 확률은 1이에요. u = 0.479면?", "choices": ["받아요", "거절해요"], "answer": ["받아요"]}}, {"title": "검사 1: a", "add": [{"id": "dn2", "type": "text", "x": 24, "y": 132, "label": "받을 확률", "tone": "red", "size": 18}, {"id": "dv20", "type": "text", "x": 170, "y": 132, "label": "1", "tone": "red", "size": 18}, {"id": "dr0", "type": "box", "x": 140, "y": 186, "w": 72, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ul", "type": "text", "x": 140, "y": 246, "label": "u = 0.479", "tone": "red", "size": 18}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "a: 1.00 > u 0.479 → 받음", "tone": "blue", "size": 19}, {"id": "orl", "type": "text", "x": 24, "y": 352, "label": "출력", "size": 19}, {"id": "o0", "type": "box", "x": 140, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "목표 모델 실행 1번 · 토큰 1개", "size": 19}], "note": "첫 토큰 a는 받을 확률이 1이라 난수 u = 0.479와 상관없이 **받아요**. 출력에 a가 들어가요."}, {"title": "검사 2: b", "add": [{"id": "dv20", "type": "text", "x": 170, "y": 132, "label": "1", "size": 18}, {"id": "dv21", "type": "text", "x": 240, "y": 132, "label": "0.5", "tone": "red", "size": 18}, {"id": "dr1", "type": "box", "x": 242, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ul", "type": "text", "x": 242, "y": 246, "label": "u = 0.216", "tone": "red", "size": 18}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "b: 0.50 > u 0.216 → 받음", "tone": "blue", "size": 19}, {"id": "o0", "type": "box", "x": 140, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o1", "type": "box", "x": 206, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "목표 모델 실행 1번 · 토큰 2개", "size": 19}], "note": "둘째 토큰 b는 받을 확률 0.5예요. u = **0.216**이 0.5보다 작아서 받아요.", "guess": {"ask": "b의 받을 확률은 0.5예요. u = 0.793이면?", "choices": ["받아요", "거절해요"], "answer": ["거절해요"]}}, {"title": "검사 3: b", "add": [{"id": "dr2", "type": "box", "x": 344, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ul", "type": "text", "x": 344, "y": 246, "label": "u = 0.793", "tone": "red", "size": 18}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "b: 0.50 ≤ u 0.793 → 거절", "tone": "red", "size": 19}, {"id": "rs", "type": "text", "x": 420, "y": 302, "label": "max(0, p − q) = a 0.3 · b 0 · c 0 → a", "tone": "red", "size": 18}, {"id": "o1", "type": "box", "x": 206, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o2", "type": "box", "x": 272, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "목표 모델 실행 1번 · 토큰 3개", "tone": "red", "size": 19}], "note": "셋째 b는 u = **0.793**이 0.5 이상이라 ==거절==해요. 그 뒤 초안은 버리고, 고친 분포 max(0, p − q)에서 다시 뽑아요. a만 0.3이 남아서 **a**가 나와요. 1단계에서 토큰 3개를 얻었어요.", "guess": {"ask": "초안 3개를 모두 받으면 그 단계의 토큰은 몇 개?", "choices": ["3개", "4개"], "answer": ["4개"]}}, {"title": "2단계", "remove": ["ul"], "add": [{"id": "dn2", "type": "text", "x": 24, "y": 132, "label": "받을 확률", "size": 18}, {"id": "dv21", "type": "text", "x": 240, "y": 132, "label": "0.5", "size": 18}, {"id": "dr0", "type": "box", "x": 140, "y": 186, "w": 72, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "dr2", "type": "box", "x": 344, "y": 186, "w": 72, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vd", "type": "text", "x": 420, "y": 274, "label": "u = 0.003, 0.371, 0.585: 모두 받음", "tone": "blue", "size": 18}, {"id": "rs", "type": "text", "x": 420, "y": 302, "label": "덤: 목표 분포 p에서 하나 더 → a", "tone": "red", "size": 18}, {"id": "o2", "type": "box", "x": 272, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o3", "type": "box", "x": 338, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o4", "type": "box", "x": 404, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "o6", "type": "box", "x": 536, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "목표 모델 실행 2번 · 토큰 7개", "tone": "red", "size": 19}], "note": "2단계 초안은 b, b, a예요. 셋 다 받아들여져서, 목표 모델이 이미 계산해 둔 다음 자리의 분포 p에서 ==덤으로 하나 더== 뽑아요. 이번엔 **4개**를 얻었어요."}, {"title": "정리", "remove": ["drl", "dr0", "dr1", "dr2", "vd", "rs"], "add": [{"id": "o3", "type": "box", "x": 338, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o4", "type": "box", "x": 404, "y": 332, "w": 60, "h": 40, "label": "b", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "o6", "type": "box", "x": 536, "y": 332, "w": 60, "h": 40, "label": "a", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "s1", "type": "text", "x": 24, "y": 206, "label": "α = Σ min(p, q) = 0.3 + 0.3 + 0.1 = 0.7", "size": 19}, {"id": "s2", "type": "text", "x": 24, "y": 246, "label": "γ = 3이면 실행 한 번에 평균 (1 − α⁴) ÷ (1 − α) = 2.53개", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 430, "label": "보통 생성이면 토큰 7개에 목표 모델 7번이에요", "size": 19}], "note": "목표 모델을 2번만 돌려 토큰 **7개**를 만들었어요. 초안이 받아들여질 확률은 α = 0.7이고, 논문 식 (1)로 γ = 3이면 실행 한 번에 평균 **2.53개**예요."}]}
```
:::

노랑은 아직 검사 전인 초안, 파랑은 받아들인 토큰, 빨강은 지금 검사하거나 거절·새로 뽑은 토큰이에요.

```python
import random

p = {"a": 0.6, "b": 0.3, "c": 0.1}      # 큰 모델(목표) 분포
q = {"a": 0.3, "b": 0.6, "c": 0.1}      # 작은 모델(초안) 분포
tokens = list(p)

def pick(rng, dist):
    return rng.choices(tokens, weights=[dist[t] for t in tokens])[0]

def one_step(rng, gamma=3):
    draft = [pick(rng, q) for _ in range(gamma)]          # ① 초안이 γ개를 추측
    print("초안", draft)
    out = []
    for x in draft:                                       # ③ 앞에서부터 검사
        keep = min(1, p[x] / q[x])
        u = rng.random()
        if u < keep:
            print(f"  {x}: 받을 확률 {keep:.2f}, u={u:.3f} -> 받음")
            out.append(x)
            continue
        residual = {t: max(0, p[t] - q[t]) for t in tokens}
        fix = pick(rng, residual)                         # 거절: 고친 분포에서 다시 뽑고 멈춰요
        print(f"  {x}: 받을 확률 {keep:.2f}, u={u:.3f} -> 거절, 고친 분포에서 {fix}")
        return out + [fix]
    bonus = pick(rng, p)                                  # ④ 다 받으면 목표 분포에서 하나 더
    print(f"  모두 받음, 덤으로 {bonus}")
    return out + [bonus]

rng = random.Random(21)
made = []
for step in (1, 2):                                       # ② 단계마다 목표 모델은 한 번만 실행
    made += one_step(rng)
    print(f"{step}단계 뒤 토큰 {made}")
```

실행 결과

```text
초안 ['a', 'b', 'b']
  a: 받을 확률 1.00, u=0.479 -> 받음
  b: 받을 확률 0.50, u=0.216 -> 받음
  b: 받을 확률 0.50, u=0.793 -> 거절, 고친 분포에서 a
1단계 뒤 토큰 ['a', 'b', 'a']
초안 ['b', 'b', 'a']
  b: 받을 확률 0.50, u=0.003 -> 받음
  b: 받을 확률 0.50, u=0.371 -> 받음
  a: 받을 확률 1.00, u=0.585 -> 받음
  모두 받음, 덤으로 a
2단계 뒤 토큰 ['a', 'b', 'a', 'b', 'b', 'a', 'a']
```

이 장난감의 p와 q는 앞 토큰과 상관없이 늘 같아요. 실제 모델은 위치마다 분포가 달라지지만 규칙은 같아요.

## 왜 이렇게 돼요?

규칙이 분포를 바꾸지 않는지 같은 p, q로 정확히 계산해 봐요. 분수(Fraction)로 계산해서 반올림 오차가 없어요.

```python
from fractions import Fraction as F

p = {"a": F(6, 10), "b": F(3, 10), "c": F(1, 10)}   # 큰 모델(목표) 분포
q = {"a": F(3, 10), "b": F(6, 10), "c": F(1, 10)}   # 작은 모델(초안) 분포

accept = {x: min(F(1), p[x] / q[x]) for x in p}
reject_total = sum(q[x] * (1 - accept[x]) for x in p)
residual = {x: max(F(0), p[x] - q[x]) for x in p}
z = sum(residual.values())
final = {x: q[x] * accept[x] + reject_total * residual[x] / z for x in p}
print("받아들일 확률:", {x: str(v) for x, v in accept.items()})
print("최종 분포    :", {x: str(v) for x, v in final.items()}, "== p ?", final == p)
alpha = sum(q[x] * accept[x] for x in p)
print("초안이 받아들여질 확률 alpha =", alpha)

for a in (0.6, 0.8):
    print(a, [round((1 - a ** (g + 1)) / (1 - a), 2) for g in (1, 3, 5)])
```

실행 결과

```text
받아들일 확률: {'a': '1', 'b': '1/2', 'c': '1'}
최종 분포    : {'a': '3/5', 'b': '3/10', 'c': '1/10'} == p ? True
초안이 받아들여질 확률 alpha = 7/10
0.6 [1.6, 2.18, 2.38]
0.8 [1.8, 2.95, 3.69]
```

1. 초안이 b를 너무 자주 내요(q = 0.6 > p = 0.3). 그래서 b는 절반만 받아들여요.
2. 거절된 확률 0.3은 p가 q보다 큰 a에 몰아줘요. max(0, p − q)가 바로 "모자란 몫"이에요.
3. 그 결과 최종 분포가 정확히 p와 같아요. 큰 모델로 직접 뽑은 것과 구별할 수 없어요.
4. 마지막 두 줄은 논문 식 (1), 곧 목표 모델 한 번 실행당 기대 토큰 수 (1 − α^(γ+1)) / (1 − α)예요. α = 0.8, γ = 5면 한 번에 평균 3.69개를 얻어요. 이 식은 받아들여질 확률이 위치마다 독립이고 같다는 단순화 가정 위에 있어요(3.1절).

## 이럴 땐 조심해요

- **빨라지는 조건**: 초안 모델이 충분히 싸고 α가 높아야 해요. α가 낮으면 추측 대부분이 버려지고 초안 계산만 늘어요.
- **계산은 오히려 늘어요**: 버려지는 추측까지 계산하니까 총 연산량은 늘어요. 남는 계산이 있는 메모리 한계 상황에서만 이득이에요. vLLM 문서도 중간~낮은 요청률(QPS)의 메모리 한계 작업에서 토큰 사이 지연을 줄이는 용도로 설명해요.
- **분포 보존의 범위**: vLLM 문서는 표준 거절 샘플러에서 투기적 디코딩이 하드웨어 수치 정밀도 한도 안에서 이론적으로 손실이 없다고 하며, 부동소수점 오차로 출력 분포가 아주 조금 달라질 수 있다고 적어요. 일부러 검증을 느슨하게 하는 방식(FLy)은 분포를 보존하지 않는다고 따로 밝혀요.
- **방법이 여럿이에요(2026-12-21 문서 기준)**: vLLM은 별도 초안 모델 말고도 EAGLE 같은 모델 기반 방법, MTP(다중 토큰 예측), 앞서 나온 단어열을 찾아 추측하는 n-gram, 접미사 디코딩(suffix decoding) 등을 지원해요. Chen 외(2023)는 같은 아이디어를 "speculative sampling"이라 부르고 Chinchilla 70B에서 2~2.5배 빨라졌다고 보고했어요.

## 스스로 확인해 봐요

::: check
위 예에서 초안 토큰이 받아들여질 확률 α가 7/10인 이유를 계산으로 보여 주세요.

Σ q(x) · min(1, p(x)/q(x)) = Σ min(q(x), p(x)) = 0.3 + 0.3 + 0.1 = 0.7이에요.
:::

::: check
큰 모델이 추측 5개를 한 번에 검증하는 데 걸리는 시간이 토큰 1개를 만들 때와 비슷한 이유는 뭘까요?

디코드는 가중치를 읽는 시간이 대부분이고, 토큰 6개 위치를 계산해도 가중치는 한 번만 읽기 때문이에요. 남는 계산 능력을 검증에 써요.
:::

::: check
안 보고 다시 해 보기: 1단계의 셋째 초안 b가 u = 0.3을 받았다면 어떻게 됐을까요?

0.3은 받을 확률 0.5보다 작아서 b도 받아들여요. 셋 다 받았으니 목표 분포 p에서 덤으로 하나를 더 뽑고, 1단계에서 토큰 4개를 얻어요.
:::
