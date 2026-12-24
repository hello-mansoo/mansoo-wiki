---
{
  "title": "샘플링",
  "titleEn": "Sampling · Temperature · Top-k · Top-p (Nucleus)",
  "summary": "다음 토큰 분포를 온도로 펴거나 좁히고, top-k·top-p로 꼬리를 자른 뒤 무작위로 하나 뽑아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["llm","decoding","probability"],
  "links": [
    {"to":"ai-llm/softmax","kind":"builds_on","reason":"샘플링의 온도는 소프트맥스에 넣기 전 로짓을 T로 나누는 거예요. 소프트맥스의 지수 함수 때문에 나누는 값이 작을수록 큰 로짓의 몫이 더 커져요."},
    {"to":"ai-llm/autoregressive-decoding","kind":"builds_on","reason":"자기회귀 생성의 반복문에서 '토큰 하나 고르기' 한 줄만 바꾼 게 샘플링이에요. 탐욕적 선택은 온도를 0에 가깝게 한 극단과 같아요."},
    {"to":"algorithms/heap","kind":"related","reason":"top-k 샘플링은 어휘 수만 개 중 확률이 큰 k개만 고르는 일이에요. 힙으로 k개만 유지하면 전체를 정렬하지 않고도 고를 수 있어요."},
    {"to":"data-db/sampling-bias","kind":"contrasts","reason":"둘 다 '샘플링'이라 부르지만, 통계의 표본 추출은 모집단을 추정하려고 행을 뽑고, 토큰 샘플링은 모델이 준 분포에서 다음 토큰 하나를 뽑아요. 이름이 같아서 헷갈리기 쉬워요."},
    {"to":"ai-llm/speculative-decoding","kind":"then","reason":"투기적 디코딩은 작은 모델이 뽑은 토큰을 큰 모델의 분포로 받아들이거나 거절해서, 결과가 큰 모델에서 직접 샘플링한 것과 같은 분포가 되게 해요."}
  ],
  "sources": [
    {"title":"The Curious Case of Neural Text Degeneration (Holtzman et al., 2019), §3.1 Nucleus Sampling","url":"https://arxiv.org/abs/1904.09751","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"random.choices — Python documentation","url":"https://docs.python.org/3/library/random.html#random.choices","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

같은 질문을 두 번 했는데 챗봇이 다른 답을 하는 건 왜일까요?

자기회귀 생성에서 매번 가장 큰 확률의 토큰만 고르면 같은 입력에 늘 같은 답이 나와요. Holtzman 외(2019)가 보고했듯 글이 밋밋해지고 같은 말을 되풀이하기도 쉬워요. 반대로 분포 전체에서 그냥 뽑으면 확률이 아주 낮은 엉뚱한 토큰도 가끔 뽑혀서 문장이 무너져요.

샘플링 규칙은 이 둘 사이를 조절해요. **온도(temperature)**로 분포를 좁히거나 펴고, **top-k**나 **top-p**로 믿기 어려운 꼬리를 잘라 낸 뒤, 남은 분포에서 무작위로 하나를 뽑아요.

## 이름부터 알고 가요

- **샘플링(Sampling)**: 모델이 준 다음 토큰 확률분포에서 토큰 하나를 무작위로 뽑는 거예요.
- **로짓(Logit)**: 소프트맥스에 넣기 전의 점수예요. 클수록 그 토큰이 그럴듯하다는 뜻이에요.
- **탐욕적 선택(Greedy Decoding)**: 무작위 없이 늘 확률이 가장 큰 토큰을 고르는 거예요.
- **온도(Temperature, T)**: 로짓을 T로 나눈 뒤 소프트맥스를 해요. T가 1보다 작으면 분포가 뾰족해지고, 크면 평평해져요.
- **top-k 샘플링**: 확률이 큰 k개만 남기고 나머지를 0으로 만든 뒤, 남은 확률의 합이 1이 되게 다시 나눠요. 이걸 재정규화(Renormalization)라고 해요.
- **top-p 샘플링(Nucleus Sampling)**: 확률이 큰 순서로 더해서 누적 확률이 p 이상이 되는 **가장 작은 집합**만 남겨요(Holtzman 외 3.1절). 남는 개수가 분포 모양에 따라 매번 달라요.
- **시드(Seed)**: 난수 생성기의 출발값이에요. 같은 시드면 같은 "무작위" 수열이 나와요.

비유하면 온도는 제비뽑기 통에서 인기 후보의 제비를 얼마나 더 넣을지 정하는 손잡이예요. top-k와 top-p는 통에 넣기 전에 가망 없는 후보의 제비를 빼는 규칙이고요.

## 한 칸씩 따라가 봐요

처음엔 토큰 4개(A, B, C, D)의 로짓 [2.0, 1.0, 0.5, −1.0]만 있어요. 여기에 온도 세 가지, top-k = 2, top-p = 0.9를 차례로 적용하고, 마지막엔 시드를 고정해 실제로 뽑아요.

::: sketch
```json
{"caption": "로짓 [2.0, 1.0, 0.5, −1.0]에서 온도, top-k, top-p를 거쳐 시드 0으로 토큰을 뽑아요", "kind": "frames", "width": 760, "height": 460, "frames": [{"title": "로짓", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "① 로짓 (점수)", "size": 22}, {"id": "nm0", "type": "text", "x": 30, "y": 96, "label": "A", "size": 22}, {"id": "nm1", "type": "text", "x": 30, "y": 150, "label": "B", "size": 22}, {"id": "nm2", "type": "text", "x": 30, "y": 204, "label": "C", "size": 22}, {"id": "nm3", "type": "text", "x": 30, "y": 258, "label": "D", "size": 22}, {"id": "base", "type": "line", "x": 200, "y": 70, "x2": 200, "y2": 284, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 200, "y": 78.0, "w": 200.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 410.0, "y": 96, "label": "2.0", "size": 20}, {"id": "bar1", "type": "box", "x": 200, "y": 132.0, "w": 100.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 310.0, "y": 150, "label": "1.0", "size": 20}, {"id": "bar2", "type": "box", "x": 200, "y": 186.0, "w": 50.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 260.0, "y": 204, "label": "0.5", "size": 20}, {"id": "bar3", "type": "box", "x": 100.0, "y": 240.0, "w": 100.0, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 210, "y": 258, "label": "−1.0", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "음수도 있고 합도 1이 아니에요", "size": 19}], "note": "토큰 A, B, C, D의 로짓은 **[2.0, 1.0, 0.5, −1.0]**이에요. D는 음수라 왼쪽으로 뻗어요. 아직 확률이 아니에요."}, {"title": "온도 1", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "② 온도 1: 소프트맥스", "size": 22}, {"id": "base", "type": "line", "x": 100, "y": 70, "x2": 100, "y2": 284, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 268.2, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 378.2, "y": 96, "label": "0.609", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 98.7, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 208.7, "y": 150, "label": "0.224", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 59.8, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 169.8, "y": 204, "label": "0.136", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 13.4, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 123.4, "y": 258, "label": "0.030", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "탐욕적 선택은 늘 A", "size": 19}], "note": "소프트맥스로 바꾸면 **[0.609, 0.224, 0.136, 0.030]**이에요. 늘 가장 큰 걸 고르는 ==탐욕적 선택==은 매번 A만 내요.", "guess": {"ask": "온도 0.5에서 A의 확률은?", "choices": ["0.434", "0.609", "0.842"], "answer": ["0.842"]}}, {"title": "온도 0.5", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "③ 온도 0.5: 로짓 ÷ 0.5", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 370.5, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 480.5, "y": 96, "label": "0.842", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 50.1, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 160.1, "y": 150, "label": "0.114", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 18.4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 128.4, "y": 204, "label": "0.042", "tone": "red", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 114, "y": 258, "label": "0.002", "tone": "red", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "차이가 2배 → A로 쏠려요", "size": 19}], "note": "로짓을 0.5로 나누면 차이가 2배가 돼요. A가 **0.842**로 커지고 D는 0.002까지 줄어요. ==뾰족해졌어요==."}, {"title": "온도 2.0", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "④ 온도 2.0: 로짓 ÷ 2", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 191.1, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 301.1, "y": 96, "label": "0.434", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 115.9, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 225.9, "y": 150, "label": "0.263", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 90.3, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 200.3, "y": 204, "label": "0.205", "tone": "red", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 42.6, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 152.6, "y": 258, "label": "0.097", "tone": "red", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "차이가 절반 → 평평해져요", "size": 19}], "note": "로짓을 2로 나누면 차이가 절반이에요. A는 **0.434**, D는 0.097로 ==평평해져요==. 덜 뻔한 토큰이 더 자주 나와요.", "guess": {"ask": "top-k = 2로 남는 토큰은?", "choices": ["A만", "A, B", "A, B, C"], "answer": ["A, B"]}}, {"title": "top-k", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑤ top-k = 2 (온도 1에서)", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 321.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 431.7, "y": 96, "label": "0.731", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 118.3, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 228.3, "y": 150, "label": "0.269", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 4, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 114, "y": 204, "label": "0.000", "tone": "gray", "size": 20}, {"id": "bar3", "type": "box", "x": 100, "y": 240.0, "w": 4, "h": 36, "tone": "gray", "fill": "hachure"}, {"id": "val3", "type": "text", "x": 114, "y": 258, "label": "0.000", "tone": "gray", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "큰 2개만 남기고 다시 나눠요", "size": 19}], "note": "top-k = 2는 큰 두 개(A, B)만 남기고 C, D를 0으로 만들어요. 남은 둘을 0.609 : 0.224 비율 그대로 다시 나누면 **[0.731, 0.269]**예요.", "guess": {"ask": "top-p = 0.9로 남는 토큰은?", "choices": ["A, B", "A, B, C", "전부"], "answer": ["A, B, C"]}}, {"title": "top-p", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑥ top-p = 0.9 (온도 1에서)", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 276.6, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 386.6, "y": 96, "label": "0.629", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 101.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 211.7, "y": 150, "label": "0.231", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 61.7, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 171.7, "y": 204, "label": "0.140", "tone": "red", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "누적이 0.9를 넘을 때까지 남겨요", "size": 19}, {"id": "run0", "type": "text", "x": 560, "y": 96, "label": "누적 0.609", "size": 19}, {"id": "run1", "type": "text", "x": 560, "y": 150, "label": "누적 0.834", "size": 19}, {"id": "run2", "type": "text", "x": 560, "y": 204, "label": "누적 0.970", "tone": "red", "size": 19}], "note": "top-p = 0.9는 큰 순서로 더해요. A까지 0.609, B까지 0.834는 ==아직 0.9 미만==이고, C까지 **0.970**이 되어 멈춰요. D만 지우고 다시 나누면 [0.629, 0.231, 0.140]이에요.", "guess": {"ask": "u = 0.844면 어느 토큰이 뽑힐까요?", "choices": ["A", "B", "C"], "answer": ["B"]}}, {"title": "한 번 뽑기", "remove": ["run0", "run1", "run2"], "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑦ 시드 0으로 한 번 뽑기", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 276.6, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 386.6, "y": 96, "label": "0.629", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 61.7, "h": 36, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 171.7, "y": 204, "label": "0.140", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "u가 B 구간에 떨어져요", "size": 19}, {"id": "st0", "type": "box", "x": 100.0, "y": 336, "w": 377.1, "h": 34, "label": "A", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "st1", "type": "box", "x": 477.1, "y": 336, "w": 138.7, "h": 34, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "st2", "type": "box", "x": 615.9, "y": 336, "w": 84.1, "h": 34, "label": "C", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "s0", "type": "text", "x": 94, "y": 388, "label": "0", "size": 18}, {"id": "s1", "type": "text", "x": 694, "y": 388, "label": "1", "size": 18}, {"id": "ua", "type": "arrow", "x": 606.7, "y": 306, "x2": 606.7, "y2": 334, "tone": "red"}, {"id": "ul", "type": "text", "x": 456.7, "y": 296, "label": "u = 0.844", "tone": "red", "size": 19}], "note": "이제 진짜로 뽑아요. 0~1 막대를 확률만큼 나누고, 시드 0의 난수 u = **0.844**가 떨어진 구간을 골라요. u가 0.629와 0.860 사이라서 **B**가 뽑혀요. 1등이 아니어도 뽑힐 수 있어요."}, {"title": "1000번 뽑기", "remove": ["st0", "st1", "st2", "s0", "s1", "ua", "ul"], "add": [{"id": "ttl", "type": "text", "x": 24, "y": 40, "label": "⑧ 같은 시드로 1000번 더", "size": 22}, {"id": "bar0", "type": "box", "x": 100, "y": 78.0, "w": 275.4, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 385.4, "y": 96, "label": "626번 (기대 629)", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 100, "y": 132.0, "w": 102.1, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 212.1, "y": 150, "label": "232번 (기대 231)", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 100, "y": 186.0, "w": 62.5, "h": 36, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 172.5, "y": 204, "label": "142번 (기대 140)", "tone": "red", "size": 20}, {"id": "val3", "type": "text", "x": 114, "y": 258, "label": "0번 (기대 0)", "tone": "gray", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 434, "label": "많이 뽑으면 확률에 가까워져요", "size": 19}], "note": "같은 난수 생성기로 1000번 더 뽑으면 A 626번, B 232번, C 142번, D 0번이에요. 기대값 629, 231, 140에 ==가까워요==. 시드가 같으면 몇 번 돌려도 이 숫자가 그대로 나와요."}]}
```
:::

막대 길이가 확률이에요. 빨강은 이번 단계에서 바뀌었거나 남은 칸, 회색은 잘려 나간 칸이에요. 아래 막대는 0~1을 확률만큼 나눈 구간이고, 빨간 화살표가 난수가 떨어진 자리예요.

```python
import math, random
from collections import Counter

tokens = ["A", "B", "C", "D"]
logits = [2.0, 1.0, 0.5, -1.0]

def softmax(xs, T=1.0):
    exps = [math.exp(x / T) for x in xs]
    s = sum(exps)
    return [e / s for e in exps]

def show(name, probs):
    print(f"{name:10s}", " ".join(f"{t}:{p:.3f}" for t, p in zip(tokens, probs)))

for T in (0.5, 1.0, 2.0):
    show(f"T={T}", softmax(logits, T))

p = softmax(logits)
order = sorted(range(len(p)), key=lambda i: -p[i])        # 확률 큰 순서
print("탐욕적 선택:", tokens[order[0]])

keep = order[:2]                                          # top-k = 2
s = sum(p[i] for i in keep)
show("top-k=2", [p[i] / s if i in keep else 0.0 for i in range(len(p))])

acc, keep = 0.0, []                                       # top-p = 0.9
for i in order:
    keep.append(i)
    acc += p[i]
    if acc >= 0.9:
        break
s = sum(p[i] for i in keep)
top_p = [p[i] / s if i in keep else 0.0 for i in range(len(p))]
print("누적:", round(acc, 3), "남긴 토큰:", [tokens[i] for i in keep])
show("top-p=0.9", top_p)

rng = random.Random(0)                                    # 시드를 고정하면 매번 같은 결과
print("한 번 뽑기:", rng.choices(tokens, weights=top_p)[0])
print("1000번 뽑기:", sorted(Counter(rng.choices(tokens, weights=top_p, k=1000)).items()))
```

실행 결과

```text
T=0.5      A:0.842 B:0.114 C:0.042 D:0.002
T=1.0      A:0.609 B:0.224 C:0.136 D:0.030
T=2.0      A:0.434 B:0.263 C:0.205 D:0.097
탐욕적 선택: A
top-k=2    A:0.731 B:0.269 C:0.000 D:0.000
누적: 0.97 남긴 토큰: ['A', 'B', 'C']
top-p=0.9  A:0.629 B:0.231 C:0.140 D:0.000
한 번 뽑기: B
1000번 뽑기: [('A', 626), ('B', 232), ('C', 142)]
```

T = 0.5에서 A의 몫이 0.609에서 0.842로 커졌어요. top-k = 2는 C, D를 지우고 A, B를 0.609 : 0.224 비율 그대로 다시 나눴어요. top-p = 0.9는 A와 B까지의 누적 약 0.834가 아직 0.9에 못 미쳐서 C까지 넣었고(누적 0.97), D만 지웠어요. 시드 0으로 한 번 뽑으니 1등 A가 아니라 B가 나왔고, 1000번 뽑은 횟수는 확률에 가까웠어요.

## 왜 이렇게 돼요?

1. 소프트맥스는 exp(로짓)에 비례하니까, 두 토큰의 확률 비는 exp(로짓 차이)예요.
2. 로짓을 T로 나누면 이 비가 exp(로짓 차이 ÷ T)가 돼요. T가 작으면 차이가 커져 1등이 독차지하고, T가 크면 차이가 줄어 고르게 돼요. T가 0에 가까워지면 탐욕적 선택과 같아져요.
3. top-k는 개수를 고정해요. 그래서 분포가 한 토큰에 몰려 있을 때도 억지로 k개를 남기고, 넓게 퍼져 있을 때는 괜찮은 후보를 잘라 낼 수 있어요.
4. top-p는 "확률 질량"을 기준으로 잘라요. 분포가 뾰족하면 적게, 평평하면 많이 남기죠. Holtzman 외가 고정된 k 대신 이 "동적 핵(dynamic nucleus)"을 제안한 이유예요.

## 이럴 땐 조심해요

- **T = 0**: 0으로는 나눌 수 없어서, 구현은 보통 이 경우를 탐욕적 선택으로 따로 처리해요.
- **top-k = 1이나 아주 작은 top-p**: 1등 하나만 남아서 탐욕적 선택과 같아요.
- **적용 순서**: 온도, top-k, top-p를 함께 쓰면 어느 것을 먼저 적용하느냐에 따라 결과가 달라질 수 있어요. 순서는 쓰는 라이브러리의 문서에서 확인해요.
- **무작위성**: 같은 설정이어도 뽑을 때마다 결과가 달라요. 재현하려면 위 코드처럼 난수 시드를 고정해야 해요.
- **품질 보장은 아니에요**: 꼬리를 자르면 엉뚱한 토큰이 줄 뿐, 내용이 사실인지는 보장하지 않아요.

## 스스로 확인해 봐요

::: check
위 예에서 top-p를 0.8로 바꾸면 남는 토큰은 뭘까요?

A 0.609만으로는 0.8에 못 미치고, B를 더하면 약 0.834로 0.8 이상이 돼요. A와 B만 남아요.
:::

::: check
온도를 2.0으로 올리면 D의 확률이 0.030에서 0.097로 커져요. 이유를 로짓 차이로 설명해 보세요.

A와 D의 로짓 차이 3.0이 T = 2에서 1.5로 줄어서, 확률 비 exp(차이)가 약 20배에서 약 4.5배로 줄기 때문이에요.
:::

::: check
안 보고 다시 해 보기: top-p 분포 [0.629, 0.231, 0.140]에서 난수 u = 0.844가 나오면 어느 토큰이 뽑힐까요? 0~1 막대를 그려서 답해 보세요.

구간은 A가 0~0.629, B가 0.629~0.860, C가 0.860~1이에요. 0.844는 B 구간이라 B가 뽑혀요.
:::
