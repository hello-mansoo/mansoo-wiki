---
{
  "title": "역전파",
  "titleEn": "Backpropagation",
  "summary": "출력의 오차를 층을 거꾸로 거슬러 전해, 모든 가중치의 기울기를 한 번에 구해요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["gradient","chain-rule","training"],
  "links": [
    {"to":"algorithms/memoization-tabulation","kind":"related","reason":"역전파는 순전파의 중간값과 위층에서 받은 기울기를 저장해 두고 다시 써요. 중간 결과를 저장해 재사용하는 메모이제이션과 같은 원리라서, 그쪽을 보면 왜 빠른지 보여요."},
    {"to":"algorithms/recursion-call-stack","kind":"related","reason":"역전파는 순전파가 쌓은 계산을 정확히 거꾸로 되짚어요. 재귀 호출이 쌓은 스택을 반대 순서로 풀며 반환값을 넘기는 것과 같은 순서 규칙이에요."},
    {"to":"ai-llm/ffn-residual-layernorm","kind":"then","reason":"역전파에서 기울기는 층마다 곱해져 줄어들기 쉬워요. 잔차 연결 x + F(x)는 미분이 1 + F'(x)라서 깊은 층에서도 기울기가 아래까지 가는 길을 만들어 줘요."}
  ],
  "sources": [
    {"title":"Learning representations by back-propagating errors (Rumelhart, Hinton, Williams), Nature 323, 1986","url":"https://www.nature.com/articles/323533a0","publisher":"Nature","kind":"paper","accessed":"2026-12-21"},
    {"title":"Deep Learning, §6.5 Back-Propagation and Other Differentiation Algorithms (Goodfellow, Bengio, Courville)","url":"https://www.deeplearningbook.org/contents/mlp.html","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"CS231n: Backpropagation, Intuitions","url":"https://cs231n.github.io/optimization-2/","publisher":"Stanford University","kind":"course","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

가중치가 수십억 개일 때, 하나하나가 오차에 얼마나 책임이 있는지 어떻게 한꺼번에 알 수 있을까요?

경사 하강법은 파라미터마다 기울기, 곧 "손실을 이 파라미터로 미분한 값"을 요구해요. 파라미터가 하나면 손으로 미분하면 돼요. 그런데 층이 쌓인 신경망에서는 첫 층 가중치가 출력에 닿기까지 여러 층을 거쳐요.

가장 단순한 방법은 가중치를 하나씩 살짝 바꿔 손실을 다시 재는 거예요. 파라미터가 P개면 순전파를 약 2P번 돌려야 하죠. 수십억 개라면 못 해요.

역전파는 순전파 한 번, 거꾸로 계산 한 번으로 **모든** 기울기를 구해요(Rumelhart, Hinton, Williams, 1986). 비용은 순전파와 같은 정도예요(Deep Learning §6.5).

## 이름부터 알고 가요

- **역전파(Backpropagation)**: 출력의 오차를 출력 쪽에서 입력 쪽으로 거꾸로 전하며, 모든 가중치의 기울기를 구하는 방법이에요.
- **계산 그래프(Computational Graph)**: 계산을 곱하기, ReLU, 제곱 같은 작은 연산이 이어진 그림으로 본 거예요.
- **기울기 표기 dL/dw1**: "w1을 아주 조금 늘릴 때 손실 L이 늘어나는 비율"이라는 뜻이에요.
- **국소 기울기(Local Gradient)**: 연산 하나의 출력이 그 입력에 따라 변하는 비율이에요. 곱셈 y = w2 × a에서 a에 대한 국소 기울기는 w2예요.
- **연쇄 법칙(Chain Rule)**: 이어진 함수의 기울기는 단계마다의 기울기를 곱한 값이에요. L이 y를 거치고 y가 a를 거치면 dL/da = dL/dy × dy/da예요.
- **위에서 받은 기울기(Upstream Gradient)**: 출력 쪽에서 이미 계산해 넘겨준, 이 값에 대한 손실의 기울기예요.
- **수치 미분(Numerical Differentiation)**: 값을 아주 조금 바꿔 손실 변화를 직접 재는 검산 방법이에요.

릴레이로 책임을 나누는 일과 비슷해요. 결과에 대한 책임이 출력 쪽에서 한 칸씩 내려오고, 칸마다 위에서 받은 몫에 자기 몫을 곱해 아래로 넘겨요.

## 한 칸씩 따라가 봐요

입력 하나, 가중치 두 개짜리 작은 망이에요.

- 입력 x = 1.5, 정답 t = 1
- 가중치 w1 = 2.0, w2 = −0.5
- 계산 순서: h = w1 × x → a = ReLU(h) → y = w2 × a → L = (y − t)²

규칙은 두 개예요. **순전파는 왼쪽에서 오른쪽으로 값을 계산하고 중간값을 저장해요. 역전파는 오른쪽에서 왼쪽으로 "위에서 받은 기울기 × 국소 기울기"를 한 칸씩 넘겨요.**

::: sketch
```json
{"caption": "작은 망의 순전파(왼쪽→오른쪽)와 역전파(오른쪽→왼쪽), 그리고 한 걸음", "kind": "frames", "width": 840, "height": 440, "frames": [{"title": "처음", "add": [{"id": "nx", "type": "box", "x": 30, "y": 56, "w": 80, "h": 46, "label": "x"}, {"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h"}, {"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L"}, {"id": "op0", "type": "arrow", "x": 114, "y": 79, "x2": 196, "y2": 79, "label": "× w1", "size": 18}, {"id": "op1", "type": "arrow", "x": 284, "y": 79, "x2": 366, "y2": 79, "label": "ReLU", "size": 18}, {"id": "op2", "type": "arrow", "x": 454, "y": 79, "x2": 536, "y2": 79, "label": "× w2", "size": 18}, {"id": "op3", "type": "arrow", "x": 624, "y": 79, "x2": 706, "y2": 79, "label": "(y−t)²", "size": 18}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "size": 20}, {"id": "lw1", "type": "line", "x": 155.0, "y": 150, "x2": 155.0, "y2": 83, "tone": "gray"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "size": 20}, {"id": "lw2", "type": "line", "x": 495.0, "y": 150, "x2": 495.0, "y2": 83, "tone": "gray"}, {"id": "bt", "type": "box", "x": 617, "y": 150, "w": 96, "h": 42, "label": "t = 1", "size": 20}, {"id": "lt", "type": "line", "x": 665.0, "y": 150, "x2": 665.0, "y2": 83, "tone": "gray"}, {"id": "rv", "type": "text", "x": 24, "y": 304, "label": "값", "size": 20}, {"id": "rg", "type": "text", "x": 24, "y": 356, "label": "기울기", "size": 20}, {"id": "rule", "type": "line", "x": 24, "y": 274, "x2": 816, "y2": 274, "tone": "gray"}, {"id": "cx", "type": "text", "x": 154.4, "y": 252, "label": "x", "size": 20}, {"id": "vx", "type": "text", "x": 144.0, "y": 304, "label": "1.5", "size": 20}, {"id": "gx", "type": "text", "x": 154.4, "y": 356, "label": "·", "size": 20}, {"id": "cw1", "type": "text", "x": 248.0, "y": 252, "label": "w1", "size": 20}, {"id": "vw1", "type": "text", "x": 244.0, "y": 304, "label": "2.0", "size": 20}, {"id": "gw1", "type": "text", "x": 254.4, "y": 356, "label": "?", "size": 20}, {"id": "ch", "type": "text", "x": 354.4, "y": 252, "label": "h", "size": 20}, {"id": "vh", "type": "text", "x": 354.4, "y": 304, "label": "?", "size": 20}, {"id": "gh", "type": "text", "x": 354.4, "y": 356, "label": "?", "size": 20}, {"id": "ca", "type": "text", "x": 454.4, "y": 252, "label": "a", "size": 20}, {"id": "va", "type": "text", "x": 454.4, "y": 304, "label": "?", "size": 20}, {"id": "ga", "type": "text", "x": 454.4, "y": 356, "label": "?", "size": 20}, {"id": "cw2", "type": "text", "x": 548.0, "y": 252, "label": "w2", "size": 20}, {"id": "vw2", "type": "text", "x": 534.0, "y": 304, "label": "−0.5", "size": 20}, {"id": "gw2", "type": "text", "x": 554.4, "y": 356, "label": "?", "size": 20}, {"id": "cy", "type": "text", "x": 654.4, "y": 252, "label": "y", "size": 20}, {"id": "vy", "type": "text", "x": 654.4, "y": 304, "label": "?", "size": 20}, {"id": "gy", "type": "text", "x": 654.4, "y": 356, "label": "?", "size": 20}, {"id": "cL", "type": "text", "x": 753.6, "y": 252, "label": "L", "size": 20}, {"id": "vL", "type": "text", "x": 754.4, "y": 304, "label": "?", "size": 20}, {"id": "gL", "type": "text", "x": 754.4, "y": 356, "label": "?", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "아는 것: x, w1, w2, 정답 t", "size": 20}], "note": "아는 건 입력 **x = 1.5**, 가중치 w1 = 2.0, w2 = −0.5, 정답 t = 1뿐이에요. 표의 물음표를 왼쪽부터 채우고(순전파), 그다음 기울기 줄을 ==오른쪽부터== 채워요(역전파)."}, {"title": "순전파: h", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h", "tone": "blue", "fill": "hachure"}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vh", "type": "text", "x": 344.0, "y": 304, "label": "3.0", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "h = w1 × x = 2.0 × 1.5 = 3.0", "tone": "blue", "size": 20}], "note": "첫 칸은 곱셈이에요. h = w1 × x = **3.0**. 이 값은 나중에 역전파에서 다시 써서 ==저장해 둬요==.", "guess": {"ask": "다음 칸, y = w2 × a는 얼마일까요?", "choices": ["1.5", "−1.5", "−6.0"], "answer": ["−1.5"]}}, {"title": "순전파: a, y", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h"}, {"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a", "tone": "blue", "fill": "hachure"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y", "tone": "blue", "fill": "hachure"}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "size": 20}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vh", "type": "text", "x": 344.0, "y": 304, "label": "3.0", "size": 20}, {"id": "va", "type": "text", "x": 444.0, "y": 304, "label": "3.0", "tone": "blue", "size": 20}, {"id": "vy", "type": "text", "x": 634.0, "y": 304, "label": "−1.5", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "a = ReLU(3.0) = 3.0,  y = w2 × a = −1.5", "tone": "blue", "size": 20}], "note": "ReLU는 음수만 0으로 자르니까 a = **3.0** 그대로예요. 이어서 y = w2 × a = **−1.5**. 정답 1과 꽤 멀어요."}, {"title": "순전파: L", "add": [{"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L", "tone": "blue", "fill": "hachure"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "size": 20}, {"id": "bt", "type": "box", "x": 617, "y": 150, "w": 96, "h": 42, "label": "t = 1", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "va", "type": "text", "x": 444.0, "y": 304, "label": "3.0", "size": 20}, {"id": "vy", "type": "text", "x": 634.0, "y": 304, "label": "−1.5", "size": 20}, {"id": "vL", "type": "text", "x": 737.6, "y": 304, "label": "6.25", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "L = (y − t)² = (−1.5 − 1)² = 6.25", "tone": "blue", "size": 20}], "note": "손실 L = (y − t)² = **6.25**예요. 순전파는 여기서 끝이고, 표의 값 줄이 다 찼어요.", "guess": {"ask": "역전파의 첫 기울기 dL/dy는 얼마일까요?", "choices": ["−5.0", "−2.5", "6.25"], "answer": ["−5.0"]}}, {"title": "역전파: dL/dy", "add": [{"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y", "tone": "red", "fill": "hachure"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L", "tone": "red", "fill": "hachure"}, {"id": "bt", "type": "box", "x": 617, "y": 150, "w": 96, "h": 42, "label": "t = 1", "size": 20}, {"id": "gy", "type": "text", "x": 634.0, "y": 356, "label": "−5.0", "tone": "red", "size": 20}, {"id": "vL", "type": "text", "x": 737.6, "y": 304, "label": "6.25", "size": 20}, {"id": "gL", "type": "text", "x": 753.6, "y": 356, "label": "1", "tone": "red", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dy = 2 × (y − t) = 2 × (−1.5 − 1) = −5.0", "tone": "red", "size": 20}], "note": "이제 거꾸로 가요. L을 L로 미분하면 1이고, 제곱의 미분은 2 × (y − t)라서 dL/dy = **−5.0**이에요. 음수라서 y를 키우면 손실이 줄어요."}, {"title": "역전파: w2와 a", "add": [{"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a", "tone": "red", "fill": "hachure"}, {"id": "ny", "type": "box", "x": 540, "y": 56, "w": 80, "h": 46, "label": "y"}, {"id": "nL", "type": "box", "x": 710, "y": 56, "w": 80, "h": 46, "label": "L"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ga", "type": "text", "x": 444.0, "y": 356, "label": "2.5", "tone": "red", "size": 20}, {"id": "gw2", "type": "text", "x": 527.6, "y": 356, "label": "−15.0", "tone": "red", "size": 20}, {"id": "gy", "type": "text", "x": 634.0, "y": 356, "label": "−5.0", "size": 20}, {"id": "gL", "type": "text", "x": 753.6, "y": 356, "label": "1", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dw2 = −5.0 × a(3.0) = −15.0,  dL/da = −5.0 × w2 = 2.5", "tone": "red", "size": 20}], "note": "곱셈 y = w2 × a의 국소 기울기는 상대편 값이에요. 그래서 dL/dw2 = −5.0 × a = **−15.0**, dL/da = −5.0 × w2 = **2.5**예요. 두 줄이 ==같은 −5.0을 다시 써요==.", "guess": {"ask": "ReLU를 거꾸로 지나면 dL/dh는?", "choices": ["0", "2.5", "7.5"], "answer": ["2.5"]}}, {"title": "역전파: h", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h", "tone": "red", "fill": "hachure"}, {"id": "na", "type": "box", "x": 370, "y": 56, "w": 80, "h": 46, "label": "a"}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.5", "size": 20}, {"id": "gh", "type": "text", "x": 344.0, "y": 356, "label": "2.5", "tone": "red", "size": 20}, {"id": "ga", "type": "text", "x": 444.0, "y": 356, "label": "2.5", "size": 20}, {"id": "gw2", "type": "text", "x": 527.6, "y": 356, "label": "−15.0", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dh = 2.5 × (h > 0 → 1) = 2.5", "tone": "red", "size": 20}], "note": "ReLU는 h가 0보다 클 때 기울기가 1이에요. h = 3.0이니 위에서 받은 2.5를 그대로 넘겨 dL/dh = **2.5**예요."}, {"title": "역전파: w1", "add": [{"id": "nh", "type": "box", "x": 200, "y": 56, "w": 80, "h": 46, "label": "h"}, {"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 2.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "gw1", "type": "text", "x": 237.6, "y": 356, "label": "3.75", "tone": "red", "size": 20}, {"id": "gh", "type": "text", "x": 344.0, "y": 356, "label": "2.5", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "dL/dw1 = 2.5 × x(1.5) = 3.75", "tone": "red", "size": 20}], "note": "마지막 곱셈 h = w1 × x에서 dL/dw1 = 2.5 × x = **3.75**예요. 두 가중치의 기울기가 ==순전파 한 번, 역전파 한 번==으로 다 나왔어요.", "guess": {"ask": "한 걸음 옮기면 손실은 어떻게 될까요?", "choices": ["줄어요", "그대로예요", "늘어요"], "answer": ["줄어요"]}}, {"title": "한 걸음 옮기기", "add": [{"id": "bw1", "type": "box", "x": 80, "y": 150, "w": 150, "h": 42, "label": "w1 = 1.9625", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "bw2", "type": "box", "x": 420, "y": 150, "w": 150, "h": 42, "label": "w2 = −0.35", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "vw1", "type": "text", "x": 224.8, "y": 304, "label": "1.9625", "tone": "blue", "size": 20}, {"id": "gw1", "type": "text", "x": 237.6, "y": 356, "label": "3.75", "size": 20}, {"id": "vh", "type": "text", "x": 337.6, "y": 304, "label": "2.94", "size": 20}, {"id": "va", "type": "text", "x": 437.6, "y": 304, "label": "2.94", "size": 20}, {"id": "vw2", "type": "text", "x": 527.6, "y": 304, "label": "−0.35", "tone": "blue", "size": 20}, {"id": "vy", "type": "text", "x": 627.6, "y": 304, "label": "−1.03", "size": 20}, {"id": "vL", "type": "text", "x": 724.8, "y": 304, "label": "4.1222", "tone": "blue", "size": 20}, {"id": "fx", "type": "text", "x": 24, "y": 408, "label": "w ← w − 0.01 × 기울기 → 손실 6.25 → 4.1222", "tone": "blue", "size": 20}], "note": "경사 하강법으로 한 걸음(학습률 0.01) 옮기면 w1 = **1.9625**, w2 = **−0.35**가 돼요. 다시 순전파하면 손실이 6.25에서 ==4.1222==로 줄어요."}]}
```
:::

위는 계산 그래프, 아래 표는 칸마다의 값과 기울기예요. 파랑은 순전파로 방금 구한 값, 빨강은 역전파로 방금 구한 기울기예요.

역전파 다섯 줄을 표로 모으면 이래요.

| 순서 | 구하는 값 | 위에서 받은 것 × 국소 기울기 | 결과 |
|---|---|---|---|
| 1 | dL/dy | 제곱의 미분 2 × (y − t) | −5.0 |
| 2 | dL/dw2 | −5.0 × a(3.0) | **−15.0** |
| 3 | dL/da | −5.0 × w2(−0.5) | 2.5 |
| 4 | dL/dh | 2.5 × (h > 0이라 1) | 2.5 |
| 5 | dL/dw1 | 2.5 × x(1.5) | **3.75** |

2번과 3번이 같은 −5.0을 다시 써요. 계산을 되풀이하지 않는 비결이에요.

```python
def forward(w1, w2, x=1.5, t=1.0):
    h = w1 * x               # 1층 가중합
    a = max(0.0, h)          # ReLU
    y = w2 * a               # 2층 출력
    L = (y - t) ** 2         # 제곱 오차
    return h, a, y, L

w1, w2, x, t = 2.0, -0.5, 1.5, 1.0
h, a, y, L = forward(w1, w2)
print("순전파:", "h =", h, "a =", a, "y =", y, "L =", L)

dL_dy = 2 * (y - t)          # 역전파는 출력 쪽부터
dL_dw2 = dL_dy * a
dL_da = dL_dy * w2
dL_dh = dL_da * (1.0 if h > 0 else 0.0)
dL_dw1 = dL_dh * x           # 위에서 받은 기울기 × 국소 기울기
print("역전파:", "dL/dy =", dL_dy, "dL/dw2 =", dL_dw2, "dL/da =", dL_da, "dL/dw1 =", dL_dw1)

eps = 1e-6                   # 검산: w를 아주 조금 바꿔 손실 변화를 재요
num_w1 = (forward(w1 + eps, w2)[3] - forward(w1 - eps, w2)[3]) / (2 * eps)
num_w2 = (forward(w1, w2 + eps)[3] - forward(w1, w2 - eps)[3]) / (2 * eps)
print("수치 미분:", "dL/dw1 ≈", round(num_w1, 4), "dL/dw2 ≈", round(num_w2, 4))

lr = 0.01                    # 경사 하강법 한 걸음 뒤 손실
print("한 걸음 뒤 손실:", round(forward(w1 - lr * dL_dw1, w2 - lr * dL_dw2)[3], 4))
```

실행 결과

```text
순전파: h = 3.0 a = 3.0 y = -1.5 L = 6.25
역전파: dL/dy = -5.0 dL/dw2 = -15.0 dL/da = 2.5 dL/dw1 = 3.75
수치 미분: dL/dw1 ≈ 3.75 dL/dw2 ≈ -15.0
한 걸음 뒤 손실: 4.1222
```

두 기울기가 수치 미분과 맞고, 그 기울기로 한 걸음 옮기니 손실이 6.25에서 4.1222로 줄었어요. dL/dw1이 **양수**인 건 w2가 음수라서예요. w1을 키우면 y가 더 음수가 되어 정답 1에서 멀어지거든요.

## 왜 이렇게 돼요?

1. 손실은 여러 함수가 이어진 결과라서, 연쇄 법칙으로 기울기를 단계별 곱으로 쪼갤 수 있어요.
2. 곱의 앞부분(출력 쪽)은 아래층 가중치들이 함께 써요. 출력에서 시작하면 그 공통 부분을 한 번만 계산해 넘겨주면 돼요.
3. 국소 기울기에는 순전파 값이 필요해요. 곱셈의 기울기는 상대편 값이고, ReLU의 기울기는 h의 부호로 정해져요. 그래서 순전파 때 저장해 둬요.
4. 연산 하나를 지날 때마다 곱셈 몇 번만 하니까, 전체 비용이 순전파와 같은 정도예요.

## 이럴 땐 조심해요

- **기울기 소실(Vanishing Gradient)**: 시그모이드 함수의 기울기는 많아야 0.25예요. 10층을 지나면 활성화 기울기만 곱해도 많아야 0.25¹⁰ ≈ 0.00000095예요. 아래층은 거의 못 배워요. 반대로 1보다 큰 값이 계속 곱해지면 기울기 폭발(Exploding Gradient)이 나요.
- **ReLU가 0인 구간**: h가 음수면 국소 기울기가 0이라, 그 아래로는 기울기가 전혀 안 가요.
- **메모리**: 중간값을 모두 저장해야 해서, 학습은 같은 모델로 답만 내는 추론보다 메모리를 훨씬 많이 써요.
- **수치 미분은 검산용**: 바꾸는 폭(eps)이 너무 크면 근사가 틀리고, 너무 작으면 부동소수점 오차가 커져요.

## 비슷한 것과 견줘 봐요

순전파는 계산을 차례로 쌓고, 역전파는 쌓은 순서를 거꾸로 풀며 "위에서 받은 기울기"를 아래로 넘겨요. 재귀 호출이 스택을 쌓은 뒤 반환값을 역순으로 돌려받는 모습과 같아요. PyTorch 라이브러리에서는 순전파 때 계산 그래프가 저절로 기록되고, `loss.backward()` 한 줄이 위 표의 다섯 줄을 모든 파라미터에 대해 해 줘요.

::: fold
**JavaScript를 안다면**

재귀 함수 `f(n)`이 `f(n - 1)`을 부르며 호출을 쌓았다가, 가장 안쪽에서부터 `return` 값을 하나씩 돌려받는 순서를 떠올려 보세요. 순전파가 호출을 쌓는 쪽, 역전파가 `return`으로 값을 돌려주는 쪽이에요. 다른 점은 돌려주는 값이 "결과"가 아니라 "기울기"라는 것뿐이에요.
:::

## 스스로 확인해 봐요

::: check
dL/dw1을 구할 때 dL/dy를 다시 계산하지 않아도 되는 이유는 뭘까요?

dL/dy는 출력 쪽 공통 부분이라 한 번 계산해 dL/da로 넘겼고, dL/da와 dL/dh를 거쳐 그대로 곱해져 내려왔기 때문이에요.
:::

::: check
처음 상태에서 w1 = −2.0이면 dL/dw1은 얼마일까요? 이유도 말해 보세요.

h = −3.0이라 ReLU 출력이 0이고 국소 기울기도 0이에요. 그래서 dL/dh = 0, dL/dw1 = 0이에요. w1을 조금 바꿔도 출력이 계속 0이라 손실이 안 변해요.
:::

::: check
안 보고 위 망의 역전파 다섯 줄을 다시 써 보세요. 줄마다 순전파의 어떤 저장값을 쓰나요?

dL/dy는 y, dL/dw2는 a, dL/da는 w2, dL/dh는 h의 부호, dL/dw1은 x를 써요.
:::
