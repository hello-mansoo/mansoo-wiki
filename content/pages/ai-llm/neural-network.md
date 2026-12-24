---
{
  "title": "신경망과 퍼셉트론",
  "titleEn": "Neural Network · Perceptron",
  "summary": "가중합과 꺾는 함수를 층으로 쌓아, 직선 하나로 못 가르는 규칙까지 표현해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["neural-network","perceptron","activation"],
  "links": [
    {"to":"ai-llm/gradient-descent","kind":"then","reason":"신경망에 층을 쌓으면 퍼셉트론 규칙으로는 은닉층을 못 고쳐요. 경사 하강법은 매끄러운 활성화 함수와 손실의 기울기로 모든 가중치를 함께 옮겨요."},
    {"to":"ai-llm/backpropagation","kind":"then","reason":"신경망의 은닉층 가중치가 출력 오차에 얼마나 책임이 있는지는, 역전파가 연쇄 법칙으로 오차를 출력에서 거꾸로 전해서 알려 줘요."},
    {"to":"ai-llm/matrix-tensor","kind":"then","reason":"신경망 한 층의 가중합을 입력 여러 개에 한꺼번에 하면 행렬 곱 한 번이 돼요. 행렬 곱 페이지에서 그 모양 규칙을 봐요."},
    {"to":"ai-llm/ffn-residual-layernorm","kind":"related","reason":"Transformer의 피드포워드 층은 '선형 → ReLU → 선형'인 2층 신경망이에요. 신경망 페이지의 XOR 망과 모양이 같아요."}
  ],
  "sources": [
    {"title":"Deep Learning, §6.1 Example: Learning XOR (Goodfellow, Bengio, Courville)","url":"https://www.deeplearningbook.org/contents/mlp.html","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"The perceptron: A probabilistic model for information storage and organization in the brain (Rosenblatt, Psychological Review 65(6), 1958)","kind":"paper","accessed":"2026-12-21"},
    {"title":"Perceptrons (Minsky, Papert)","publisher":"MIT Press, 1969","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

계단 위아래에 스위치가 하나씩 있는 등을 떠올려 봐요. 두 스위치 중 하나만 올라가 있을 때 불이 켜지게 하고 싶어요. 이런 규칙을 곱하기와 더하기만으로 흉내 낼 수 있을까요?

머신러닝 페이지의 y = w × x는 입력과 출력이 직선 관계일 때만 맞아요. 실제 규칙에는 "둘 중 하나만 참이면 1"처럼 꺾인 모양이 많아요. 신경망은 **가중합 → 꺾기**라는 작은 부품을 여러 층으로 쌓아서 이런 규칙도 표현해요. 대규모 언어 모델(LLM)의 수십억 개 파라미터도 대부분 이 부품의 가중치예요.

## 이름부터 알고 가요

- **신경망(Neural Network)**: 가중합과 활성화 함수를 층층이 이은 모델이에요.
- **가중합(Weighted Sum)**: 입력마다 가중치(weight)를 곱해 더하고 편향(bias)을 더한 값이에요. 입력이 둘이면 z = w1·x1 + w2·x2 + b예요.
- **활성화 함수(Activation Function)**: 가중합을 꺾는 함수예요. 계단 함수(step)는 z가 0보다 크면 1, 아니면 0이에요. ReLU(Rectified Linear Unit)는 max(0, z), 즉 음수만 0으로 잘라요.
- **퍼셉트론(Perceptron)**: 가중합 + 계단 함수 하나짜리 모델이에요(Rosenblatt, 1958).
- **퍼셉트론 학습 규칙**: 틀리면 w ← w + (정답 − 예측) × x, b ← b + (정답 − 예측)으로 고치고, 맞으면 그대로 둬요. 화살표는 "오른쪽 값을 새 값으로 삼아요"라는 뜻이에요.
- **에폭(Epoch)**: 학습 데이터를 한 바퀴 다 도는 것이에요.
- **은닉층(Hidden Layer)**: 입력과 출력 사이의 층이에요. 은닉층이 있는 망을 다층 퍼셉트론(Multi-Layer Perceptron, MLP)이라고 해요.
- **순전파(Forward Pass)**: 입력에서 출력까지 층을 차례로 계산하는 것이에요.

퍼셉트론은 종이 위에 자를 대고 직선 하나를 긋는 일과 같아요. 은닉층은 그 전에 종이를 접어 두는 일이고요.

## 한 칸씩 따라가 봐요

입력 두 개(0 또는 1)를 받아 0이나 1을 내는 규칙 두 개를 볼게요. AND는 둘 다 1일 때만 1, XOR(배타적 논리합)는 둘 중 하나만 1일 때 1이에요. 계단 스위치 등이 XOR예요.

| 입력 (x1, x2) | (0, 0) | (0, 1) | (1, 0) | (1, 1) |
|---|---|---|---|---|
| AND | 0 | 0 | 0 | 1 |
| XOR | 0 | 1 | 1 | 0 |

퍼셉트론은 w = [0, 0], b = 0에서 시작해요. 규칙은 하나예요. **네 입력을 차례로 넣고, 틀릴 때마다 학습 규칙으로 w와 b를 고쳐요.** 판단 경계는 w1·x1 + w2·x2 + b = 0인 직선이에요.

::: sketch
```json
{"caption": "퍼셉트론의 직선이 에폭마다 움직여 AND를 가르고, XOR는 은닉층이 접은 뒤에야 갈려요", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "AND: 처음", "add": [{"id": "axx", "type": "line", "x": 40.0, "y": 322.5, "x2": 415.0, "y2": 322.5, "tone": "gray"}, {"id": "axy", "type": "line", "x": 127.5, "y": 410.0, "x2": 127.5, "y2": 47.5, "tone": "gray"}, {"id": "axxl", "type": "text", "x": 385.0, "y": 344.5, "label": "x1", "size": 18}, {"id": "axyl", "type": "text", "x": 137.5, "y": 51.5, "label": "x2", "size": 18}, {"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 252.5, "y": 197.5, "r": 15, "label": "1", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "AND", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [0, 0], b = 0", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "아직 학습 전", "size": 20}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "직선 없음 → 모두 0", "size": 18}], "note": "AND는 (1, 1)만 1이에요. w와 b가 모두 0이라 가중합이 늘 0이고, 계단 함수는 ==0보다 클 때만 1==이라 네 점 모두 0으로 예측해요. (1, 1) 하나만 틀려요.", "guess": {"ask": "에폭 1이 끝나면 w는 어떻게 될까요?", "choices": ["[0, 1]", "[1, 1]", "[2, 1]"], "answer": ["[1, 1]"]}}, {"title": "AND: 에폭 1", "remove": ["px0"], "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 252.5, "y": 197.5, "r": 15, "label": "1", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [1, 1], b = 1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "에폭 1: 틀린 수 1", "size": 20}, {"id": "bnd", "type": "line", "x": 40.0, "y": 360.0, "x2": 90.0, "y2": 410.0}, {"id": "side", "type": "arrow", "x": 87.5, "y": 407.5, "x2": 120.0, "y2": 375.0}, {"id": "sidel", "type": "text", "x": 128.0, "y": 375.0, "label": "1 쪽", "size": 18}], "note": "(1, 1)에서 틀려서 w와 b에 1씩 더했어요(**w = [1, 1], b = 1**). 이제 가중합이 모두 0보다 커서 직선이 왼쪽 아래 구석으로 밀려나고, ==네 점 모두 1==로 예측해요."}, {"title": "AND: 에폭 2", "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 1], b = 0", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "에폭 2: 틀린 수 3", "size": 20}, {"id": "bnd", "type": "line", "x": 40.0, "y": 147.5, "x2": 171.2, "y2": 410.0}, {"id": "side", "type": "arrow", "x": 46.6, "y": 160.6, "x2": 87.7, "y2": 140.0}, {"id": "sidel", "type": "text", "x": 95.7, "y": 140.0, "label": "1 쪽", "size": 18}], "note": "이번 에폭은 3번 틀리며 고쳐서 **w = [2, 1], b = 0**이 됐어요. 직선이 (0, 0)을 지나가요. 선 위의 점은 가중합이 0이라 0으로 예측해요."}, {"title": "AND: 에폭 3", "add": [{"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 1], b = −1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "에폭 3: 틀린 수 3", "size": 20}, {"id": "bnd", "type": "line", "x": 233.7, "y": 410.0, "x2": 52.5, "y2": 47.5}, {"id": "side", "type": "arrow", "x": 97.8, "y": 138.1, "x2": 138.9, "y2": 117.5}, {"id": "sidel", "type": "text", "x": 146.9, "y": 117.5, "label": "1 쪽", "size": 18}], "note": "**b = −1**로 한 칸 내려가서 직선이 오른쪽 위로 밀렸어요. (0, 1)은 선 위라 0으로 맞히고, (1, 0)은 아직 1로 틀려요."}, {"title": "AND: 에폭 4", "add": [{"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 2], b = −1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "에폭 4: 틀린 수 2", "size": 20}, {"id": "bnd", "type": "line", "x": 40.0, "y": 172.5, "x2": 277.5, "y2": 410.0}, {"id": "side", "type": "arrow", "x": 265.6, "y": 398.1, "x2": 298.1, "y2": 365.6}, {"id": "sidel", "type": "text", "x": 306.1, "y": 365.6, "label": "1 쪽", "size": 18}], "note": "**w = [2, 2], b = −1**이에요. 직선이 기울기를 바꿔서 이번엔 (0, 1)과 (1, 0)을 둘 다 틀려요. 이 에폭의 틀린 수는 2예요.", "guess": {"ask": "에폭 5가 끝나면 틀리게 예측하는 점은 몇 개일까요?", "choices": ["0개", "1개", "2개"], "answer": ["0개"]}}, {"title": "AND: 에폭 5·6", "add": [{"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [2, 1], b = −2", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "에폭 5: 틀린 수 1", "size": 20}, {"id": "bnd", "type": "line", "x": 296.2, "y": 410.0, "x2": 115.0, "y2": 47.5}, {"id": "side", "type": "arrow", "x": 154.9, "y": 127.2, "x2": 196.0, "y2": 106.6}, {"id": "sidel", "type": "text", "x": 204.0, "y": 106.6, "label": "1 쪽", "size": 18}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "에폭 6: 틀린 수 0", "tone": "blue", "size": 18}, {"id": "px1", "type": "text", "x": 440, "y": 232, "label": "→ 학습 멈춤", "tone": "blue", "size": 18}], "note": "**w = [2, 1], b = −2**에서 네 점이 ==모두 맞아요==. (1, 0)은 선 위라 0이에요. 에폭 6은 하나도 안 틀려서 학습이 멈춰요.", "guess": {"ask": "같은 규칙으로 XOR도 멈출까요?", "choices": ["멈춰요", "안 멈춰요"], "answer": ["안 멈춰요"]}}, {"title": "XOR: 에폭 4", "remove": ["px1"], "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 127.5, "y": 197.5, "r": 15, "label": "1", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 252.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "tone": "red", "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 252.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "tone": "blue", "fill": "solid"}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "XOR", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "w = [−1, 0], b = 1", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "에폭 4: 틀린 수 4", "size": 20}, {"id": "bnd", "type": "line", "x": 252.5, "y": 410.0, "x2": 252.5, "y2": 47.5}, {"id": "side", "type": "arrow", "x": 252.5, "y": 120.0, "x2": 206.5, "y2": 120.0}, {"id": "sidel", "type": "text", "x": 158.3, "y": 120.0, "label": "1 쪽", "size": 18}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "지금 직선으로 2점 틀림", "tone": "red", "size": 18}], "note": "같은 규칙을 XOR에 쓰면 에폭마다 2, 3, 4, 4번 틀려요. 지금 직선(**w = [−1, 0], b = 1**)으로도 두 점이 빨개요. 1인 점과 0인 점이 ==대각선으로 엇갈려서== 어떤 직선도 못 갈라요.", "guess": {"ask": "은닉층을 지나면 (0, 1)은 어디로 갈까요?", "choices": ["(0, 1)", "(1, 0)", "(2, 1)"], "answer": ["(1, 0)"]}}, {"title": "은닉층이 접어요", "remove": ["bnd", "side", "sidel"], "add": [{"id": "axxl", "type": "text", "x": 385.0, "y": 344.5, "label": "h1", "size": 18}, {"id": "axyl", "type": "text", "x": 137.5, "y": 51.5, "label": "h2", "size": 18}, {"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "fill": "solid"}, {"id": "pt1", "type": "circle", "x": 236.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid"}, {"id": "pt2", "type": "circle", "x": 268.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid"}, {"id": "pt3", "type": "circle", "x": 377.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "fill": "solid"}, {"id": "mv1", "type": "arrow", "x": 127.5, "y": 197.5, "x2": 224.7, "y2": 308.9, "tone": "gray"}, {"id": "mv3", "type": "arrow", "x": 252.5, "y": 197.5, "x2": 359.5, "y2": 197.5, "tone": "gray"}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "은닉층 (ReLU)", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "h1 = ReLU(x1+x2)", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "h2 = ReLU(x1+x2−1)", "size": 20}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "(0,1)·(1,0) → (1, 0)", "size": 18}, {"id": "px1", "type": "text", "x": 440, "y": 232, "label": "(1,1) → (2, 1)", "size": 18}], "note": "은닉층이 점들을 옮겨요. 가로는 h1 = ReLU(x1 + x2), 세로는 h2 = ReLU(x1 + x2 − 1)이에요. **(0, 1)과 (1, 0)이 같은 자리 (1, 0)으로 모이고**, (1, 1)은 (2, 1)로 가요. 겹친 두 점은 보이게 조금 벌려 그렸어요."}, {"title": "출력층이 갈라요", "remove": ["mv1", "mv3", "px1"], "add": [{"id": "pt0", "type": "circle", "x": 127.5, "y": 322.5, "r": 15, "label": "0", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "pt1", "type": "circle", "x": 236.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "pt2", "type": "circle", "x": 268.5, "y": 322.5, "r": 15, "label": "1", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "pt3", "type": "circle", "x": 377.5, "y": 197.5, "r": 15, "label": "0", "size": 18, "fill": "solid", "tone": "blue"}, {"id": "bnd", "type": "line", "x": 40.0, "y": 397.5, "x2": 415.0, "y2": 210.0}, {"id": "side", "type": "arrow", "x": 88.8, "y": 373.1, "x2": 109.4, "y2": 414.2}, {"id": "sidel", "type": "text", "x": 117.4, "y": 414.2, "label": "1 쪽", "size": 18}, {"id": "pn", "type": "text", "x": 440, "y": 56, "label": "출력층", "size": 24}, {"id": "pw", "type": "text", "x": 440, "y": 100, "label": "y = h1 − 2·h2", "size": 20}, {"id": "pi", "type": "text", "x": 440, "y": 140, "label": "출력 0, 1, 1, 0", "size": 20}, {"id": "px0", "type": "text", "x": 440, "y": 196, "label": "직선 하나로 갈려요", "tone": "blue", "size": 18}], "note": "출력 y = h1 − 2·h2는 네 입력에 대해 0, 1, 1, 0이에요. 0.5를 기준으로 그은 ==직선 하나가 1인 점과 0인 점을 갈라요==. 종이를 접은 뒤 자를 댄 셈이에요."}]}
```
:::

동그라미 안 숫자는 정답, 파랑은 지금 직선이 맞힌 점, 빨강은 틀린 점이에요. 화살표는 직선의 어느 쪽이 1인지 가리켜요. 선 위에 놓인 점은 z = 0이라 0으로 예측해요.

코드로 돌리면 이래요.

```python
def step(z):                     # 계단 활성화: 0보다 크면 1
    return 1 if z > 0 else 0

def train_perceptron(data, epochs):
    w, b = [0, 0], 0             # 처음: 가중치 0, 편향 0
    for epoch in range(1, epochs + 1):
        mistakes = 0
        for (x1, x2), y in data:
            pred = step(w[0] * x1 + w[1] * x2 + b)
            err = y - pred       # 맞으면 0, 틀리면 +1 또는 -1
            if err:
                mistakes += 1
                w = [w[0] + err * x1, w[1] + err * x2]
                b = b + err
        print(f"  epoch {epoch}: 틀린 수 {mistakes}, w={w}, b={b}")
        if mistakes == 0:
            break

AND = [((0, 0), 0), ((0, 1), 0), ((1, 0), 0), ((1, 1), 1)]
XOR = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]
print("AND"); train_perceptron(AND, 10)
print("XOR"); train_perceptron(XOR, 4)
```

실행 결과

```text
AND
  epoch 1: 틀린 수 1, w=[1, 1], b=1
  epoch 2: 틀린 수 3, w=[2, 1], b=0
  epoch 3: 틀린 수 3, w=[2, 1], b=-1
  epoch 4: 틀린 수 2, w=[2, 2], b=-1
  epoch 5: 틀린 수 1, w=[2, 1], b=-2
  epoch 6: 틀린 수 0, w=[2, 1], b=-2
XOR
  epoch 1: 틀린 수 2, w=[-1, 0], b=0
  epoch 2: 틀린 수 3, w=[-1, 0], b=1
  epoch 3: 틀린 수 4, w=[-1, 0], b=1
  epoch 4: 틀린 수 4, w=[-1, 0], b=1
```

AND는 에폭 6에서 멈춰요. XOR는 같은 코드를 1,000 에폭 돌려도 한 에폭의 틀린 수가 2 아래로 내려가지 않았어요.

은닉층을 하나 넣으면 XOR가 풀려요. 아래 가중치는 Deep Learning 교재 §6.1의 해를 그대로 옮긴 거예요.

```python
def relu(z):
    return max(0, z)

W = [[1, 1], [1, 1]]   # 입력 2 → 은닉 2
c = [0, -1]
w = [1, -2]            # 은닉 2 → 출력 1
b = 0

for x1, x2 in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    z = [x1 * W[0][j] + x2 * W[1][j] + c[j] for j in range(2)]  # 가중합
    h = [relu(v) for v in z]                                     # 활성화
    y = h[0] * w[0] + h[1] * w[1] + b
    print(f"입력 ({x1},{x2}) → 가중합 {z} → ReLU {h} → 출력 {y}")
```

실행 결과

```text
입력 (0,0) → 가중합 [0, -1] → ReLU [0, 0] → 출력 0
입력 (0,1) → 가중합 [1, 0] → ReLU [1, 0] → 출력 1
입력 (1,0) → 가중합 [1, 0] → ReLU [1, 0] → 출력 1
입력 (1,1) → 가중합 [2, 1] → ReLU [2, 1] → 출력 0
```

## 왜 이렇게 돼요?

1. 퍼셉트론의 판단 경계 w1·x1 + w2·x2 + b = 0은 평면 위의 **직선 하나**예요.
2. XOR에서 1인 점 (0, 1), (1, 0)과 0인 점 (0, 0), (1, 1)은 대각선으로 엇갈려 있어요. 어떤 직선으로도 두 무리로 못 나눠서, 규칙이 아무리 고쳐도 멈추지 않아요.
3. 은닉층은 점들을 새 자리로 옮겨요. (0, 1)과 (1, 0)은 같은 자리 (1, 0)으로 모이고, (1, 1)은 (2, 1)로 가요. 출력층이 둘째 칸에 −2를 곱해서 (1, 1)의 출력을 2 − 2 = 0으로 끌어내려요. 종이를 먼저 접고, 접힌 종이 위에 직선을 긋는 셈이에요.
4. 활성화 함수가 없으면 층을 쌓아도 소용없어요. 3 × (2 × x) = 6 × x처럼, 직선 함수 두 개를 이으면 다시 직선 함수 하나가 돼요.

## 이럴 땐 조심해요

- **퍼셉트론 규칙이 멈추는 조건**: 직선으로 가를 수 있는 데이터에서만 멈춰요. Minsky와 Papert(1969)가 XOR 같은 한계를 정리했어요.
- **은닉층 가중치 고르기**: 위 해는 교재가 손으로 정한 값이에요. 계단 함수는 거의 모든 곳에서 기울기가 0이라, 은닉층을 기울기로 배울 수 없어요. 실제로는 ReLU 같은 함수를 쓰고 경사 하강법과 역전파로 배워요.
- **ReLU가 0인 구간**: 가중합이 음수면 출력도 기울기도 0이에요. 어떤 입력에도 음수인 칸은 더 배우지 못해요.

::: fold
**JavaScript를 안다면**

ReLU는 `Math.max(0, z)` 한 줄이에요. 신경망 한 층은 칸마다 가중합을 내는 `map`과 곱해서 더하는 `reduce`의 조합이에요. 위 XOR 망을 줄여 쓰면 이래요.

```javascript
const relu = (z) => Math.max(0, z);
for (const [x1, x2] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
  const h = [relu(x1 + x2), relu(x1 + x2 - 1)];   // 은닉층 두 칸
  console.log(x1, x2, "→", h[0] - 2 * h[1]);
}
```

실행 결과

```text
0 0 → 0
0 1 → 1
1 0 → 1
1 1 → 0
```
:::

## 스스로 확인해 봐요

::: check
퍼셉트론이 XOR를 끝내 못 맞히는 이유를 "직선"이라는 말로 설명해 보세요.

판단 경계가 직선 하나인데, XOR의 1인 점들과 0인 점들은 대각선으로 엇갈려 있어서 어떤 직선으로도 두 무리로 나뉘지 않아요.
:::

::: check
XOR 망에서 ReLU를 빼고 가중합을 그대로 쓰면 어디가 틀릴까요?

(1, 1)은 은닉값이 [2, 1]로 같아서 출력 0이 그대로예요. 그런데 (0, 0)은 은닉값이 [0, −1]이 되어 출력이 0×1 + (−1)×(−2) = 2가 돼요. ReLU가 −1을 0으로 잘라 주지 않으면 (0, 0)이 틀려요.
:::

::: check
안 보고 AND 퍼셉트론의 에폭 1을 손으로 따라가 보세요. 어느 입력에서 처음 틀릴까요?

(0, 0), (0, 1), (1, 0)은 가중합이 0이라 0으로 예측해서 맞아요. (1, 1)에서 예측 0, 정답 1로 처음 틀려요. 그래서 w = [1, 1], b = 1이 돼요.
:::
