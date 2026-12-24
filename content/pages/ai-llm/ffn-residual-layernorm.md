---
{
  "title": "피드포워드·잔차 연결·층 정규화",
  "titleEn": "Position-wise Feed-Forward · Residual Connection · Layer Normalization",
  "summary": "어텐션 뒤에서 토큰마다 넓혔다 좁히고, 원래 입력을 더한 뒤 크기를 맞춰요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["transformer","residual","layernorm"],
  "links": [
    {"to":"ai-llm/encoder-decoder","kind":"then","reason":"인코더 층 하나는 셀프 어텐션과 피드포워드 뒤에 각각 '잔차 더하기 → 층 정규화'를 붙인 묶음이고, 인코더는 이 층을 6번 쌓아요(§3.1). 인코더·디코더를 보면 이 묶음이 어디에 몇 번 들어가는지 보여요."},
    {"to":"data-db/variance-std","kind":"related","reason":"층 정규화는 한 토큰 벡터에서 평균을 빼고 표준편차로 나누는 표준화(z-점수)예요. 분산과 표준편차를 알면 층 정규화의 계산이 그대로 읽혀요."},
    {"to":"ai-llm/paper-training","kind":"related","reason":"원 논문처럼 더한 뒤 정규화하면(Post-LN) 학습 초기에 큰 학습률이 불안정해서, 학습 설정의 워밍업 일정이 중요해져요. Xiong 등(2020)이 정규화 위치와 워밍업의 관계를 분석했어요."},
    {"to":"ai-llm/tensor-parallelism","kind":"related","reason":"피드포워드의 첫 행렬을 열로, 둘째 행렬을 행으로 나누면 텐서 병렬화에서 GPU마다 일부 칸만 계산하고 마지막에 한 번 더하면 돼요. 칸끼리 독립인 ReLU가 사이에 있어서 가능해요."}
  ],
  "sources": [
    {"title":"Attention Is All You Need, §3.1 Encoder and Decoder Stacks · §3.3 Position-wise Feed-Forward Networks · §5.4 Regularization (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-21"},
    {"title":"Layer Normalization (Ba, Kiros, Hinton, 2016)","url":"https://arxiv.org/abs/1607.06450","publisher":"arXiv:1607.06450","kind":"paper","accessed":"2026-12-21"},
    {"title":"Deep Residual Learning for Image Recognition (He, Zhang, Ren, Sun, CVPR 2016)","url":"https://arxiv.org/abs/1512.03385","publisher":"arXiv:1512.03385","kind":"paper","accessed":"2026-12-21"},
    {"title":"On Layer Normalization in the Transformer Architecture (Xiong et al., ICML 2020)","url":"https://arxiv.org/abs/2002.04745","publisher":"arXiv:2002.04745","kind":"paper","accessed":"2026-12-21"},
    {"title":"LLaMA: Open and Efficient Foundation Language Models, §2.2 Architecture (Touvron et al., 2023)","url":"https://arxiv.org/abs/2302.13971","publisher":"arXiv:2302.13971","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

어텐션으로 다른 토큰의 정보를 모아 왔어요. 그다음엔 무엇을 해야 할까요?

어텐션의 출력은 값(V) 벡터들의 가중 평균이에요. 정보를 **옮기고 섞을** 뿐, 모아 온 정보를 꺾어서 새 특징으로 바꾸는 계산은 부족해요. 게다가 이런 층을 여러 번 쌓으면 문제가 두 가지 생겨요. 깊어질수록 기울기가 아래층까지 잘 안 내려가고, 층을 지날 때마다 벡터의 크기가 커지거나 작아져서 학습이 흔들려요.

트랜스포머(Transformer)는 어텐션 뒤에 부품 세 개를 붙여서 이 문제를 풀어요(논문 §3.1, §3.3).

## 이름부터 알고 가요

- **위치별 피드포워드 네트워크(Position-wise Feed-Forward Network, FFN)**: 토큰마다 **따로, 똑같이** 적용하는 2층 신경망이에요. 식은 FFN(x) = max(0, x·W1 + b1)·W2 + b2예요(§3.3). x는 토큰 벡터, W1과 W2는 가중치 행렬, b1과 b2는 더하는 값(편향)이에요.
- **ReLU**: 식 가운데의 max(0, ·)예요. 음수는 0으로 바꾸고 양수는 그대로 둬요.
- **d_model과 d_ff**: 토큰 벡터의 길이와 FFN 가운데 층의 길이예요. 논문은 d_model = 512, d_ff = 2048이에요(§3.3).
- **잔차 연결(Residual Connection)**: 부품의 출력에 그 부품의 입력을 그대로 더하는 거예요. x + Sublayer(x)로 쓰고, Sublayer는 어텐션이나 FFN 같은 부품이에요. He 등(2016)이 깊은 이미지 신경망에서 제안했어요.
- **층 정규화(Layer Normalization, LayerNorm)**: 한 토큰 벡터 안의 값들에서 평균을 빼고 표준편차로 나눈 뒤, 학습되는 배율(γ)과 이동(β)을 적용하는 거예요(Ba 등, 2016).
- **Post-LN과 Pre-LN**: 더한 **뒤**에 정규화하는 원 논문 방식 LayerNorm(x + Sublayer(x))과, 부품에 넣기 **전**에 정규화하는 방식 x + Sublayer(LayerNorm(x))예요.

비유하면 FFN은 모아 온 재료를 각자 자기 책상에서 손질하는 시간이에요. 잔차 연결은 "원본은 버리지 말고 고친 만큼만 더해라", 층 정규화는 "다음 사람에게 넘기기 전에 크기를 맞춰라"예요.

## 한 칸씩 따라가 봐요

처음엔 어텐션을 지나온 토큰 하나 x = [1.0, −2.0, 0.5]만 있어요(d_model = 3). FFN 가운데 층은 d_ff = 6이에요. 논문의 4배(512 → 2048) 대신 손으로 따라가기 쉽게 2배로 줄였고, 가중치도 설명용으로 정한 값이에요. 층 정규화의 γ는 1, β는 0으로 둬요.

규칙은 다섯 단계예요. **넓히기 → ReLU → 좁히기 → 원래 x 더하기 → 정규화.**

::: sketch
```json
{"caption": "토큰 하나가 피드포워드(3 → 6 → 3), 잔차 더하기, 층 정규화를 차례로 지나요", "kind": "frames", "width": 720, "height": 520, "frames": [{"title": "처음", "add": [{"id": "lx", "type": "text", "x": 24, "y": 57, "label": "x", "size": 19}, {"id": "x0", "type": "box", "x": 210, "y": 34, "w": 112, "h": 46, "label": "1.0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x1", "type": "box", "x": 334, "y": 34, "w": 112, "h": 46, "label": "−2.0", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "x2", "type": "box", "x": 458, "y": 34, "w": 112, "h": 46, "label": "0.5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "토큰 하나, d_model = 3", "size": 19}], "note": "어텐션을 지나온 토큰 하나 x = **[1.0, −2.0, 0.5]**예요. 피드포워드는 이 토큰 ==하나만== 보고 계산해요. 옆 토큰은 안 봐요."}, {"title": "넓히기", "add": [{"id": "lz", "type": "text", "x": 24, "y": 137, "label": "x·W1 + b1", "size": 19}, {"id": "z0", "type": "box", "x": 210, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z1", "type": "box", "x": 286, "y": 114, "w": 70, "h": 46, "label": "−1.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z2", "type": "box", "x": 362, "y": 114, "w": 70, "h": 46, "label": "−1.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z3", "type": "box", "x": 438, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z4", "type": "box", "x": 514, "y": 114, "w": 70, "h": 46, "label": "−2.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z5", "type": "box", "x": 590, "y": 114, "w": 70, "h": 46, "label": "0.5", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "3칸 → 6칸으로 넓혀요", "size": 19}], "note": "x·W1 + b1로 3칸을 ==6칸으로 넓혀요==: **[1.5, −1.0, −1.0, 1.5, −2.5, 0.5]**. 칸마다 x의 세 값을 다른 비율로 섞은 거예요.", "guess": {"ask": "ReLU를 지나면 0.0이 되는 칸은 몇 개일까요?", "choices": ["1개", "2개", "3개", "6개"], "answer": ["3개"]}}, {"title": "ReLU", "add": [{"id": "lz", "type": "text", "x": 24, "y": 137, "label": "ReLU", "size": 19}, {"id": "z0", "type": "box", "x": 210, "y": 114, "w": 70, "h": 46, "label": "1.5", "size": 20}, {"id": "z1", "type": "box", "x": 286, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z2", "type": "box", "x": 362, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z3", "type": "box", "x": 438, "y": 114, "w": 70, "h": 46, "label": "1.5", "size": 20}, {"id": "z4", "type": "box", "x": 514, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "red", "fill": "hachure", "size": 20}, {"id": "z5", "type": "box", "x": 590, "y": 114, "w": 70, "h": 46, "label": "0.5", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "음수 3칸이 0.0이 돼요", "size": 19}], "note": "ReLU는 음수를 0으로, 양수는 그대로 둬요. 둘째, 셋째, 다섯째 칸이 **0.0**이 됐어요. 이 꺾기가 있어서 FFN이 직선이 아닌 모양을 배울 수 있어요."}, {"title": "좁히기", "add": [{"id": "z0", "type": "box", "x": 210, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z1", "type": "box", "x": 286, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z2", "type": "box", "x": 362, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z3", "type": "box", "x": 438, "y": 114, "w": 70, "h": 46, "label": "1.5", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z4", "type": "box", "x": 514, "y": 114, "w": 70, "h": 46, "label": "0.0", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "z5", "type": "box", "x": 590, "y": 114, "w": 70, "h": 46, "label": "0.5", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "lf", "type": "text", "x": 24, "y": 217, "label": "FFN(x)", "size": 19}, {"id": "f0", "type": "box", "x": 210, "y": 194, "w": 112, "h": 46, "label": "1.6", "tone": "red", "fill": "hachure", "size": 20}, {"id": "f1", "type": "box", "x": 334, "y": 194, "w": 112, "h": 46, "label": "0.2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "f2", "type": "box", "x": 458, "y": 194, "w": 112, "h": 46, "label": "−0.15", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "6칸 → 3칸으로 좁혀요 (·W2 + b2)", "size": 19}], "note": "·W2 + b2로 다시 ==3칸으로 좁혀요==. FFN(x) = **[1.6, 0.2, −0.15]**예요. 넓혔다 좁혀도 길이는 처음과 같은 3이에요.", "guess": {"ask": "x + FFN(x)의 첫 칸은 얼마일까요?", "choices": ["1.6", "2.6", "0.6"], "answer": ["2.6"]}}, {"title": "잔차 더하기", "add": [{"id": "f0", "type": "box", "x": 210, "y": 194, "w": 112, "h": 46, "label": "1.6", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "f1", "type": "box", "x": 334, "y": 194, "w": 112, "h": 46, "label": "0.2", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "f2", "type": "box", "x": 458, "y": 194, "w": 112, "h": 46, "label": "−0.15", "tone": "gray", "fill": "hachure", "size": 20}, {"id": "rs1", "type": "line", "x": 574, "y": 57, "x2": 680, "y2": 57, "tone": "blue"}, {"id": "rs2", "type": "line", "x": 680, "y": 57, "x2": 680, "y2": 297, "tone": "blue"}, {"id": "rs3", "type": "arrow", "x": 680, "y": 297, "x2": 576, "y2": 297, "tone": "blue"}, {"id": "lr", "type": "text", "x": 24, "y": 297, "label": "x + FFN(x)", "size": 19}, {"id": "r0", "type": "box", "x": 210, "y": 274, "w": 112, "h": 46, "label": "2.6", "tone": "red", "fill": "hachure", "size": 20}, {"id": "r1", "type": "box", "x": 334, "y": 274, "w": 112, "h": 46, "label": "−1.8", "tone": "red", "fill": "hachure", "size": 20}, {"id": "r2", "type": "box", "x": 458, "y": 274, "w": 112, "h": 46, "label": "0.35", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "원래 x를 그대로 더해요 (잔차 연결)", "size": 19}], "note": "잔차 연결은 원래 x를 ==그대로 더해요==. [1.0 + 1.6, −2.0 + 0.2, 0.5 − 0.15] = **[2.6, −1.8, 0.35]**. 오른쪽 파란 화살표가 x를 바로 내려보내는 지름길이에요."}, {"title": "평균 빼기", "add": [{"id": "r0", "type": "box", "x": 210, "y": 274, "w": 112, "h": 46, "label": "2.6", "size": 20}, {"id": "r1", "type": "box", "x": 334, "y": 274, "w": 112, "h": 46, "label": "−1.8", "size": 20}, {"id": "r2", "type": "box", "x": 458, "y": 274, "w": 112, "h": 46, "label": "0.35", "size": 20}, {"id": "ly", "type": "text", "x": 24, "y": 377, "label": "− 평균", "size": 19}, {"id": "y0", "type": "box", "x": 210, "y": 354, "w": 112, "h": 46, "label": "2.217", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y1", "type": "box", "x": 334, "y": 354, "w": 112, "h": 46, "label": "−2.183", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y2", "type": "box", "x": 458, "y": 354, "w": 112, "h": 46, "label": "−0.033", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "평균 = (2.6 − 1.8 + 0.35) ÷ 3 = 0.383", "size": 19}], "note": "층 정규화 첫 단계로 세 칸의 평균 **0.383**을 빼요. 그러면 [2.217, −2.183, −0.033]이 되고 ==합이 0==이에요.", "guess": {"ask": "표준편차로 나누면 첫 칸의 부호는?", "choices": ["양수", "0", "음수"], "answer": ["양수"]}}, {"title": "표준편차로 나누기", "add": [{"id": "ly", "type": "text", "x": 24, "y": 377, "label": "LayerNorm", "size": 19}, {"id": "y0", "type": "box", "x": 210, "y": 354, "w": 112, "h": 46, "label": "1.234", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y1", "type": "box", "x": 334, "y": 354, "w": 112, "h": 46, "label": "−1.215", "tone": "red", "fill": "hachure", "size": 20}, {"id": "y2", "type": "box", "x": 458, "y": 354, "w": 112, "h": 46, "label": "−0.019", "tone": "red", "fill": "hachure", "size": 20}, {"id": "ft1", "type": "text", "x": 24, "y": 452, "label": "표준편차 1.796으로 나눠요", "size": 19}, {"id": "ft2", "type": "text", "x": 24, "y": 486, "label": "→ 평균 0, 분산 1", "size": 19}], "note": "마지막으로 표준편차 **1.796**으로 나눠요. **[1.234, −1.215, −0.019]**는 평균 0, 분산 1이에요. 이 값이 다음 층으로 가요."}]}
```
:::

윗줄부터 x, 넓힌 6칸, FFN 출력, 더한 결과, 정규화한 결과예요. 빨강은 방금 바뀐 칸, 오른쪽 파란 화살표는 x를 그대로 아래로 보내는 지름길(잔차 연결)이에요.

```python
import math

def matvec(v, W):                       # 행벡터 v × 행렬 W
    return [sum(a * b for a, b in zip(v, col)) for col in zip(*W)]

def layer_norm(v, eps=1e-5):            # 한 토큰 안에서 평균 0, 분산 1로
    mean = sum(v) / len(v)
    var = sum((a - mean) ** 2 for a in v) / len(v)
    return [(a - mean) / math.sqrt(var + eps) for a in v]

x = [1.0, -2.0, 0.5]                    # 토큰 하나 (d_model = 3)
W1 = [[1, 0, -1, 0.5, 0, 1], [0, 1, 0, -0.5, 1, 0], [1, 1, 0, 0, -1, 0]]   # 3 → 6
b1 = [0, 0.5, 0, 0, 0, -0.5]
W2 = [[0.5, 0, 0], [0, 0.5, 0], [0, 0, 0.5], [0.5, 0, -0.5], [0, -0.5, 0], [0, 0, 1]]   # 6 → 3
b2 = [0.1, 0.2, 0.1]

z = [a + b for a, b in zip(matvec(x, W1), b1)]   # 넓히기
h = [max(0.0, a) for a in z]                      # ReLU
f = [a + b for a, b in zip(matvec(h, W2), b2)]   # 좁히기 = FFN(x)
r = [a + b for a, b in zip(x, f)]                 # 잔차 연결
y = layer_norm(r)
for name, v in [("넓히기", z), ("ReLU", h), ("FFN(x)", f), ("x + FFN(x)", r), ("LayerNorm", y)]:
    print(name, [round(a, 3) for a in v])
print("평균", round(sum(y) / 3, 3), "분산", round(sum(a * a for a in y) / 3, 3))
print("20층, 층마다 기울기 0.1: 잔차 없음", f"{0.1 ** 20:.0e}", "/ 잔차 있음", round(1.1 ** 20, 2))
print("논문 한 층 가중치: FFN", 2 * 512 * 2048, "/ 어텐션", 4 * 512 * 512)
```

실행 결과

```text
넓히기 [1.5, -1.0, -1.0, 1.5, -2.5, 0.5]
ReLU [1.5, 0.0, 0.0, 1.5, 0.0, 0.5]
FFN(x) [1.6, 0.2, -0.15]
x + FFN(x) [2.6, -1.8, 0.35]
LayerNorm [1.234, -1.215, -0.019]
평균 0.0 분산 1.0
20층, 층마다 기울기 0.1: 잔차 없음 1e-20 / 잔차 있음 6.73
논문 한 층 가중치: FFN 2097152 / 어텐션 1048576
```

이 토큰은 [1.234, −1.215, −0.019]가 되어 다음 층으로 가요. 원 논문에서는 이 "부품 → 더하기 → 정규화" 묶음이 어텐션 뒤에 한 번, FFN 뒤에 한 번 있어요.

## 왜 이렇게 돼요?

1. **FFN이 토큰마다 따로인 이유**: 토큰 사이의 정보 교환은 어텐션이 이미 했어요. FFN은 모인 정보를 토큰 안에서 꺾어(ReLU) 새 특징으로 바꿔요. 같은 W1, W2를 모든 위치에 쓰니까, 논문은 "커널 크기 1인 합성곱 두 개"라고도 불러요(§3.3).
2. **넓혔다가 좁히는 이유**: 가운데 층이 넓을수록 꺾을 수 있는 방향이 많아져요. 기본 모델 한 층에서 FFN 가중치는 2,097,152개로, 어텐션의 투영 가중치 1,048,576개의 2배예요(편향 빼고, 코드 마지막 줄).
3. **잔차 연결이 기울기를 살리는 이유**: x + F(x)를 x로 미분하면 1 + F'(x)예요. 잔차가 없으면 층마다 F'만 곱해져서, 층마다 0.1이면 20층 뒤엔 10⁻²⁰이 돼요. 잔차가 있으면 "1"이라는 지름길이 늘 있어서 아래층까지 신호가 닿아요. 위의 6.73은 이걸 단순하게 만든 예예요.
4. **더하기가 되려면**: 모든 부품과 임베딩의 출력 길이가 d_model = 512로 같아야 해요. 논문이 길이를 통일한 이유예요(§3.1).
5. **층 정규화**: 잔차를 계속 더하면 값이 커질 수 있어요. 토큰마다 평균 0, 분산 1로 맞추면 다음 층이 늘 비슷한 크기의 입력을 받아요. 토큰 하나 안에서만 계산하니까 배치 크기나 문장 길이와 상관없이 똑같이 동작해요.

## 이럴 땐 조심해요

- **정규화 위치**: Xiong 등(2020)은 Post-LN에서는 학습 초기에 출력층 근처 기울기가 커서, 워밍업(warmup) 없이 큰 학습률을 쓰면 불안정하다고 보였어요. Pre-LN은 초기 기울기가 안정적이라 워밍업을 없앨 수 있었어요. LLaMA도 부품의 입력을 정규화하는 방식에 RMSNorm을 써요(LLaMA §2.2).
- **ReLU 대신**: LLaMA는 FFN의 ReLU를 SwiGLU로 바꾸고, 가운데 크기를 4d 대신 (2/3)·4d로 썼다고 밝혀요(§2.2). 원 논문 구조가 그대로 쓰이는 건 아니에요.
- **드롭아웃**: 논문은 부품 출력에 드롭아웃(P_drop = 0.1)을 건 뒤에 더하고 정규화했어요(§5.4).
- **차원이 2일 때**: 서로 다른 값 두 개를 평균 0, 분산 1로 맞추면 언제나 [−1, 1]이나 [1, −1]이 돼요. 부호 말고는 정보가 안 남죠. 그래서 예시는 3차원을 썼어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**Post-LN (원 논문)**

x → 부품 → x 더하기 → LayerNorm. 더한 결과를 정규화해요. 학습 초기에 워밍업이 중요해요.
:::
::: col
**Pre-LN**

x → LayerNorm → 부품 → x 더하기. 부품의 입력만 정규화하고, 지름길로 가는 x는 손대지 않아요.
:::
::::

신경망 페이지의 XOR 망도 "넓히기 → ReLU → 좁히기"였어요. FFN은 그 모양을 토큰마다 그대로 적용한 거예요.

::: fold
**JavaScript를 안다면**

잔차 연결은 원본 배열을 버리지 않고 바뀐 만큼만 더하는 패턴이에요.

```javascript
const x = [1.0, -2.0, 0.5];
const ffn = [1.6, 0.2, -0.15];               // 위에서 구한 FFN(x)
const out = x.map((v, i) => v + ffn[i]);     // 원본 + 바뀐 만큼
console.log(out);
```

실행 결과

```text
[ 2.6, -1.8, 0.35 ]
```
:::

## 스스로 확인해 봐요

::: check
FFN이 문장 안의 다른 토큰 정보를 직접 볼 수 있을까요? 못 본다면 다른 토큰 정보는 어디서 올까요?

못 봐요. 토큰마다 따로 계산해요. 다른 토큰의 정보는 앞의 어텐션이 이미 섞어 넣은 거예요.
:::

::: check
잔차 연결이 없고 층마다 기울기에 0.5가 곱해지면, 10층 뒤 기울기는 몇 배가 될까요?

0.5¹⁰ ≈ 0.001배예요. 잔차가 있으면 층마다 1 + F'(x)가 곱해져서 1 근처의 지름길이 남아요.
:::

::: check
안 보고 다시 해 보기: [2.6, −1.8, 0.35]를 층 정규화할 때 평균은 얼마고, 첫 칸은 왜 양수가 될까요?

평균은 (2.6 − 1.8 + 0.35) ÷ 3 ≈ 0.383이에요. 첫 칸 2.6은 평균보다 커서 빼면 양수예요. 그걸 표준편차(약 1.796)로 나누면 1.234가 돼요.
:::
