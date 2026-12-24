---
{
  "title": "소프트맥스와 확률",
  "titleEn": "Softmax",
  "summary": "아무 범위의 점수 목록을, 순서는 지키면서 합이 1인 확률 목록으로 바꿔요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["softmax","probability","cross-entropy"],
  "links": [
    {"to":"ai-llm/scaled-dot-product-attention","kind":"then","reason":"어텐션은 점수표 각 행에 소프트맥스를 걸어 가중치를 만들어요. 점수 차가 커지면 소프트맥스가 한쪽으로 쏠려 기울기가 사라져서, 스케일드 닷프로덕트 어텐션은 점수를 √d_k로 나눠요."},
    {"to":"ai-llm/next-token-prediction","kind":"then","reason":"다음 토큰 예측은 모델의 마지막 점수(로짓)를 소프트맥스로 어휘 전체의 확률로 바꾸고, 정답 토큰 확률의 −log를 손실로 써요."},
    {"to":"ai-llm/causal-mask","kind":"then","reason":"소프트맥스에 −∞ 점수를 넣으면 exp(−∞) = 0이라 그 칸의 확률이 정확히 0이 돼요. 인과 마스크는 이 성질로 미래 토큰을 가려요."},
    {"to":"cs/floating-point","kind":"related","reason":"소프트맥스를 그대로 계산하면 exp(1000)이 부동소수점 최댓값(약 1.8 × 10³⁰⁸)을 넘어 넘쳐요. 부동소수점의 범위를 알면 최댓값을 먼저 빼는 이유가 보여요."}
  ],
  "sources": [
    {"title":"Deep Learning, §6.2.2.3 Softmax Units for Multinoulli Output Distributions (Goodfellow, Bengio, Courville)","url":"https://www.deeplearningbook.org/contents/mlp.html","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Deep Learning, §4.1 Overflow and Underflow (Goodfellow, Bengio, Courville)","url":"https://www.deeplearningbook.org/contents/numerical.html","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"torch.nn.Softmax — PyTorch documentation","url":"https://docs.pytorch.org/docs/stable/generated/torch.nn.Softmax.html","publisher":"PyTorch","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

모델이 다음 토큰 점수로 A 2.0, B 1.0, C 0.1을 냈어요. 그럼 A일 가능성은 몇 %일까요?

신경망의 마지막 층은 후보마다 점수를 내요. 이 점수는 음수일 수도, 아주 클 수도 있고 합도 제멋대로예요. 그런데 우리가 원하는 건 **확률**이에요. 모두 0 이상이고 합이 1이어야 "A일 가능성 66%"라고 말하고, 그 확률로 토큰을 뽑고, 틀린 정도를 잴 수 있어요.

소프트맥스는 점수의 순서를 지키면서 이 조건을 만족하는 확률로 바꿔 줘요. 어텐션에서 "어느 토큰을 얼마나 볼지" 가중치를 만들 때도 같은 함수를 써요.

## 이름부터 알고 가요

- **로짓(Logit)**: 소프트맥스에 들어가기 전의 점수예요. 범위 제한이 없어요.
- **지수 함수 exp**: 자연상수 e(약 2.718)를 거듭제곱하는 함수예요. exp(2) = e × e ≈ 7.389처럼, 어떤 수를 넣어도 양수가 나와요.
- **소프트맥스(Softmax)**: 점수 z의 칸마다 exp(z)로 바꾸고, 그 값들을 모두 더한 수로 나누는 함수예요.
- **확률분포(Probability Distribution)**: 0 이상이고 합이 1인 숫자 목록이에요.
- **온도(Temperature)**: 소프트맥스 전에 점수를 나누는 수예요. 1보다 작으면 분포가 뾰족해지고, 크면 평평해져요.
- **교차 엔트로피 손실(Cross-Entropy Loss)**: 정답 칸의 확률이 p일 때 −log p예요. 정답에 높은 확률을 줄수록 0에 가까워요.
- **argmax**: 가장 큰 값의 위치예요. 소프트맥스는 이걸 "부드럽게(soft)" 만든 거라서 이런 이름이 붙었어요.

선거에 빗대면 로짓은 후보별 인기 점수, 소프트맥스는 그 점수로 득표율을 나누는 규칙이에요. 득표율은 늘 합이 100%고, 인기 순서는 그대로예요.

## 한 칸씩 따라가 봐요

처음엔 로짓 z = [2.0, 1.0, 0.1](토큰 A, B, C)만 있어요. 합은 3.1이라 확률이 아니에요. 규칙은 두 단계예요. **칸마다 exp를 하고, 그 합으로 나눠요.**

::: sketch
```json
{"caption": "로짓 [2.0, 1.0, 0.1]이 exp와 나누기를 거쳐 확률이 되고, 온도와 손실로 이어져요", "kind": "frames", "width": 720, "height": 400, "frames": [{"title": "로짓", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "① 로짓 z (점수)", "size": 22}, {"id": "nm0", "type": "text", "x": 30, "y": 118, "label": "A", "size": 22}, {"id": "nm1", "type": "text", "x": 30, "y": 178, "label": "B", "size": 22}, {"id": "nm2", "type": "text", "x": 30, "y": 238, "label": "C", "size": 22}, {"id": "base", "type": "line", "x": 80, "y": 88, "x2": 80, "y2": 268, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 300.0, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 390.0, "y": 118, "label": "2.0", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 150.0, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 240.0, "y": 178, "label": "1.0", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 15.0, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 105.0, "y": 238, "label": "0.1", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "합 = 3.1 → 확률이 아니에요", "size": 20}], "note": "모델이 낸 점수(로짓)는 **[2.0, 1.0, 0.1]**이에요. 합이 3.1이고 음수가 나와도 이상하지 않아서 ==아직 확률이 아니에요==.", "guess": {"ask": "exp를 하면 A, B, C의 순서는 어떻게 될까요?", "choices": ["그대로예요", "뒤집혀요", "섞여요"], "answer": ["그대로예요"]}}, {"title": "exp", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "② exp(z)", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 399.0, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 489.0, "y": 118, "label": "7.389", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 146.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 236.8, "y": 178, "label": "2.718", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 59.7, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 149.7, "y": 238, "label": "1.105", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "합 = 11.213", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "모두 양수, 순서는 그대로", "size": 20}], "note": "칸마다 exp를 해요. exp(2.0) ≈ **7.389**, exp(1.0) ≈ 2.718, exp(0.1) ≈ 1.105. 모두 양수가 되고 순서는 그대로예요. 큰 점수일수록 더 크게 벌어져요.", "guess": {"ask": "합으로 나누면 A의 확률은?", "choices": ["0.5", "0.659", "0.739"], "answer": ["0.659"]}}, {"title": "합으로 나누기", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "③ exp(z) ÷ 합 = 확률", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 276.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 366.8, "y": 118, "label": "0.659", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 101.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 191.8, "y": 178, "label": "0.242", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 41.4, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 131.4, "y": 238, "label": "0.099", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "합 = 1", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "A 66% · B 24% · C 10%", "size": 20}], "note": "합 11.213으로 나누면 **[0.659, 0.242, 0.099]**예요. 모두 0 이상이고 ==합이 1==이라 확률이에요. A의 막대가 가장 긴 건 로짓 때와 같아요.", "guess": {"ask": "로짓에 모두 100을 더하면 확률은?", "choices": ["그대로예요", "A가 커져요", "평평해져요"], "answer": ["그대로예요"]}}, {"title": "모두 +100", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "④ 로짓에 모두 +100", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 276.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 366.8, "y": 118, "label": "0.659", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 101.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 191.8, "y": 178, "label": "0.242", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 41.4, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 131.4, "y": 238, "label": "0.099", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "z = [102.0, 101.0, 100.1]", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "확률은 그대로예요", "size": 20}], "note": "모든 로짓에 100을 더해 [102.0, 101.0, 100.1]로 바꿔도 확률은 **똑같아요**. 소프트맥스는 ==점수의 차이만== 봐요."}, {"title": "온도 0.5", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑤ 온도 0.5: z ÷ 0.5", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 362.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 452.8, "y": 118, "label": "0.864", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 49.1, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 139.1, "y": 178, "label": "0.117", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 8.1, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 98.1, "y": 238, "label": "0.019", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "z ÷ 0.5 = [4.0, 2.0, 0.2]", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "차이가 2배 → A로 쏠려요", "size": 20}], "note": "온도 0.5로 나누면 점수 차이가 2배가 돼요. A가 **0.864**로 쏠리고 C는 0.019까지 줄어요. ==뾰족한 분포==예요.", "guess": {"ask": "온도 2.0이면 A의 확률은?", "choices": ["0.502", "0.659", "0.864"], "answer": ["0.502"]}}, {"title": "온도 2.0", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑥ 온도 2.0: z ÷ 2", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 210.7, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 300.7, "y": 118, "label": "0.502", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 127.8, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 217.8, "y": 178, "label": "0.304", "tone": "red", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 81.5, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 171.5, "y": 238, "label": "0.194", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "z ÷ 2 = [1.0, 0.5, 0.05]", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "차이가 절반 → 평평해져요", "size": 20}], "note": "온도 2.0으로 나누면 차이가 절반이에요. A는 **0.502**, C는 0.194로 ==평평해져요==. 샘플링에서 온도를 올리면 덜 뻔한 토큰이 나오는 이유예요."}, {"title": "손실", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑦ 손실 −log p (온도 1)", "size": 22}, {"id": "bar0", "type": "box", "x": 80, "y": 99.0, "w": 276.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 366.8, "y": 118, "label": "0.659", "size": 20}, {"id": "bar1", "type": "box", "x": 80, "y": 159.0, "w": 101.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 191.8, "y": 178, "label": "0.242", "size": 20}, {"id": "bar2", "type": "box", "x": 80, "y": 219.0, "w": 41.4, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 131.4, "y": 238, "label": "0.099", "tone": "red", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "정답 A: −log 0.659 = 0.417", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "정답 C: −log 0.099 = 2.317", "size": 20}], "note": "정답이 A면 손실은 −log 0.659 = **0.417**, 정답이 C면 −log 0.099 = **2.317**이에요. 정답에 준 확률이 작을수록 ==손실이 커져요==.", "guess": {"ask": "정답이 A일 때 A 칸 기울기의 부호는?", "choices": ["−", "0", "+"], "answer": ["−"]}}, {"title": "기울기", "add": [{"id": "ttl", "type": "text", "x": 24, "y": 44, "label": "⑧ 손실의 기울기 = p − 정답(A)", "size": 22}, {"id": "base", "type": "line", "x": 320, "y": 88, "x2": 320, "y2": 268, "tone": "gray"}, {"id": "bar0", "type": "box", "x": 176.8, "y": 99.0, "w": 143.2, "h": 38, "tone": "red", "fill": "hachure"}, {"id": "val0", "type": "text", "x": 77.5, "y": 118, "label": "−0.341", "tone": "red", "size": 20}, {"id": "bar1", "type": "box", "x": 320, "y": 159.0, "w": 101.8, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val1", "type": "text", "x": 431.8, "y": 178, "label": "0.242", "size": 20}, {"id": "bar2", "type": "box", "x": 320, "y": 219.0, "w": 41.4, "h": 38, "tone": "blue", "fill": "hachure"}, {"id": "val2", "type": "text", "x": 371.4, "y": 238, "label": "0.099", "size": 20}, {"id": "f1", "type": "text", "x": 24, "y": 318, "label": "A: 올려요 · B, C: 내려요", "size": 20}, {"id": "f2", "type": "text", "x": 24, "y": 358, "label": "칸을 다 더하면 0", "size": 20}], "note": "정답이 A일 때 손실을 로짓으로 미분하면 ==확률 − 정답==이에요: [−0.341, 0.242, 0.099]. A는 음수라 점수를 올리고, B와 C는 자기 확률만큼 내리라는 뜻이에요."}]}
```
:::

막대 길이가 각 칸의 값이에요. 단계마다 눈금이 달라서, 위쪽 제목에 지금 막대가 무엇인지 적어 뒀어요. 빨간 막대는 방금 바뀐 칸이에요.

```python
import math

def softmax(z):
    m = max(z)                                  # 가장 큰 값을 빼도 결과는 같아요
    e = [math.exp(v - m) for v in z]
    s = sum(e)
    return [v / s for v in e]

z = [2.0, 1.0, 0.1]                             # 로짓: 토큰 A, B, C의 점수
e = [math.exp(v) for v in z]
print("exp:", [round(v, 3) for v in e], "합:", round(sum(e), 3))
print("softmax:", [round(p, 3) for p in softmax(z)])
print("모두 +100:", [round(p, 3) for p in softmax([v + 100 for v in z])])
for T in [0.5, 2.0]:
    print(f"온도 {T}:", [round(p, 3) for p in softmax([v / T for v in z])])
print("정답이 A일 때 손실 -log p:", round(-math.log(softmax(z)[0]), 3))
print("정답이 C일 때 손실 -log p:", round(-math.log(softmax(z)[2]), 3))
print("손실의 기울기 p - 정답(A):", [round(p - y, 3) for p, y in zip(softmax(z), [1, 0, 0])])
try:
    math.exp(1000)
except OverflowError as err:
    print("math.exp(1000):", err)
print("빼고 계산 [1000, 999]:", [round(p, 3) for p in softmax([1000.0, 999.0])])
```

실행 결과

```text
exp: [7.389, 2.718, 1.105] 합: 11.213
softmax: [0.659, 0.242, 0.099]
모두 +100: [0.659, 0.242, 0.099]
온도 0.5: [0.864, 0.117, 0.019]
온도 2.0: [0.502, 0.304, 0.194]
정답이 A일 때 손실 -log p: 0.417
정답이 C일 때 손실 -log p: 2.317
손실의 기울기 p - 정답(A): [-0.341, 0.242, 0.099]
math.exp(1000): math range error
빼고 계산 [1000, 999]: [0.731, 0.269]
```

확률은 [0.659, 0.242, 0.099]예요. 정답이 A라면 손실은 0.417, 정답이 C라면 2.317로 훨씬 커요.

## 왜 이렇게 돼요?

1. **exp를 쓰는 이유**: 어떤 실수든 양수로 만들고, 큰 점수가 더 큰 값이 되도록 순서를 지켜요.
2. **합으로 나누는 이유**: 합을 1로 맞춰 확률이 되게 해요.
3. **차이만 중요해요**: 모든 점수에 100을 더해도 결과가 같았어요. exp(z + c) = exp(z) × exp(c)라서 위아래의 exp(c)가 약분되기 때문이에요. 그래서 최댓값을 빼고 계산해도 돼요.
4. **온도**: 점수를 0.5로 나누면 차이가 2배가 되어 A 쪽으로 더 쏠리고(0.864), 2로 나누면 차이가 절반이 되어 평평해져요(0.502).
5. **교차 엔트로피와 짝인 이유**: −log(소프트맥스)를 로짓으로 미분하면 "확률 − 정답(정답 칸만 1)"이라는 단순한 값이 돼요. 위 결과 [−0.341, 0.242, 0.099]가 그거예요. 정답 칸 점수는 올리고, 나머지는 자기 확률만큼 내리라는 신호예요. 수치 미분으로도 같은 값이 나왔어요.

## 이럴 땐 조심해요

- **넘침(Overflow)**: Python에서 `math.exp(1000)`을 부르면 오류가 나요. 부동소수점 최댓값이 약 1.8 × 10³⁰⁸이라, exp에 약 709.78보다 큰 수를 넣으면 담을 수 없어요. 최댓값을 빼면 가장 큰 칸이 exp(0) = 1이 되어 넘치지 않아요.
- **쏠림(Saturation)**: 점수 차이가 크면 결과가 [1, 0, 0]에 가까워져요. 이때는 점수를 조금 바꿔도 출력이 거의 안 변해서 기울기가 0에 가까워요. Transformer 논문이 어텐션 점수를 √d_k(키 벡터 길이 d_k의 제곱근)로 나눈 이유예요(§3.2.1).
- **−∞**: exp(−∞) = 0이라 그 칸 확률은 정확히 0이에요. 모든 칸이 −∞면 0 ÷ 0이 되어 값이 정해지지 않아요.
- **확률이라는 해석**: 합이 1일 뿐이에요. 모델이 0.9라고 한 답이 실제로 90% 맞는다는 보장은 없어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**시그모이드(Sigmoid)**

점수 하나를 0~1 사이로 바꿔요. "예/아니요" 하나를 판단할 때 써요.
:::
::: col
**소프트맥스**

점수 여러 개가 합 1인 확률을 나눠 가져요. 후보가 둘뿐이면 첫 칸 확률은 1 ÷ (1 + exp(z2 − z1))로, 두 점수의 차이에 시그모이드를 건 값과 같아요.
:::
::::

::: fold
**JavaScript를 안다면**

같은 실수를 해도 Python은 바로 오류를 내고, JavaScript는 조용히 `Infinity`를 돌려준 뒤 나눗셈에서 `NaN`(숫자 아님)이 돼요.

```javascript
const e = Math.exp(1000);
console.log(e, e / (e + Math.exp(999)));
```

실행 결과

```text
Infinity NaN
```

오류가 안 나서 더 늦게 발견돼요. 그래서 JavaScript에서도 최댓값을 먼저 빼고 계산해요.
:::

## 스스로 확인해 봐요

::: check
로짓 [3, 3, 3]의 소프트맥스는 뭘까요? [103, 103, 103]이면 달라질까요?

둘 다 모두 1/3이에요. 모든 칸에 같은 수를 더해도 차이가 그대로라 결과가 같아요.
:::

::: check
최댓값을 빼는 버전이 왜 넘치지 않는지 한 문장으로 설명해 보세요.

빼고 나면 가장 큰 입력이 0이라 exp 값이 모두 1 이하가 되고, 합도 칸 수 이하가 되기 때문이에요.
:::

::: check
정답이 A일 때 손실의 기울기가 B 칸에서 +0.242인 건 무슨 뜻일까요?

B의 점수를 올리면 손실이 커진다는 뜻이에요. 경사 하강법은 기울기 반대쪽으로 가니까, B의 점수를 0.242에 비례해 내려요.
:::
