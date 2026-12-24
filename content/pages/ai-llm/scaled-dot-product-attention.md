---
{
  "title": "스케일드 닷프로덕트 어텐션",
  "titleEn": "Scaled Dot-Product Attention",
  "summary": "softmax(QKᵀ/√d_k)V. 점수를 √d_k로 나눠 차원이 커져도 소프트맥스가 쏠리지 않게 해요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["attention","transformer","softmax"],
  "links": [
    {"to":"ai-llm/multi-head-attention","kind":"then","reason":"멀티헤드는 이 함수를 d_k = 64짜리로 8번 나란히 부르고 결과를 이어 붙여요(§3.2.2)."},
    {"to":"ai-llm/causal-mask","kind":"then","reason":"마스크는 이 함수 안에서, 나눈 점수에 소프트맥스를 걸기 직전에 금지된 칸을 −∞로 바꾸는 단계예요(§3.2.3)."},
    {"to":"data-db/variance-std","kind":"related","reason":"서로 독립인 항 d_k개를 더하면 분산이 d_k배, 표준편차는 √d_k배가 돼요. 그래서 √d_k로 나누면 분산이 다시 1이 돼요."},
    {"to":"ai-llm/paper-architecture","kind":"related","reason":"논문 그림 2 왼쪽이 이 함수의 블록 그림이고, 그림 1의 모든 어텐션 블록 안에서 이 계산이 돌아요."}
  ],
  "sources": [
    {"title":"Attention Is All You Need, §3.2.1 Scaled Dot-Product Attention (각주 포함) · §3.2.3 · §6.2 Table 3 (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-22"},
    {"title":"torch.nn.functional.scaled_dot_product_attention — PyTorch documentation","url":"https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html","publisher":"PyTorch","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

셀프 어텐션 페이지에서 점수를 2로 나누는 단계를 그냥 지나갔죠. 그 나눗셈을 빼면 무슨 일이 생길까요?

질의·키 벡터가 길어질수록(d_k가 클수록) 내적 점수의 폭이 커져요. 폭이 크면 소프트맥스는 가장 큰 칸 하나에 거의 1을 몰아주고 나머지에 거의 0을 줘요. 이 상태에서는 점수를 조금 바꿔도 출력이 거의 안 변해서 **기울기가 거의 0**이 되고, 학습이 멈춰요.

논문은 앞선 연구(참고문헌 [3])를 인용해 이렇게 적어요(§3.2.1). 작은 d_k에서는 덧셈 어텐션과 점곱 어텐션이 비슷하지만, d_k가 크면 나누지 않은 점곱 어텐션이 덧셈 어텐션보다 못해요. 저자들은 그 이유를 "d_k가 크면 내적이 커져서 소프트맥스를 기울기가 아주 작은 영역으로 민다"고 추정하고, 이걸 막으려고 1/√d_k를 곱했어요. 이 페이지는 그 추정을 숫자로 따라가요.

## 이름부터 알고 가요

- **스케일드 닷프로덕트 어텐션(Scaled Dot-Product Attention)**: Attention(Q, K, V) = softmax(QKᵀ / √d_k) V. 논문의 식 (1)이에요. Q, K, V는 질의·키·값 행렬, Kᵀ는 K의 행과 열을 바꾼 전치 행렬이에요(셀프 어텐션 페이지).
- **점곱 어텐션(Dot-Product Attention)**: 위 식에서 √d_k로 나누지 않은 거예요. 내적 어텐션이라고도 해요.
- **덧셈 어텐션(Additive Attention)**: 질의와 키를 은닉층 하나짜리 작은 신경망에 넣어 점수를 내는 방식이에요. 논문에 따르면 이론상 복잡도는 비슷하지만, 점곱 쪽이 행렬 곱으로 구현돼서 실제로 훨씬 빠르고 메모리도 덜 써요.
- **d_k와 d_v**: 질의·키 벡터의 길이와 값 벡터의 길이예요. 논문 기본 모델은 둘 다 64예요(§3.2.2).
- **정규분포(Normal Distribution)**: 평균 근처에 많이 모이고 멀어질수록 드물어지는 종 모양 분포예요.
- **분산(Variance)과 표준편차(Standard Deviation)**: 분산은 값이 평균에서 얼마나 퍼졌는지 재는 수예요. 그 제곱근이 표준편차고, "보통 이 정도 벗어나요"의 크기로 읽으면 돼요.
- **포화(Saturation)**: 소프트맥스 출력이 0과 1에 붙어서, 입력을 바꿔도 거의 안 변하는 상태예요.
- **최대 기울기**: 이 페이지에서 쓰는 잣대예요. "점수 하나를 조금 바꿀 때 확률 하나가 변하는 비율" 중 가장 큰 값이에요. 소프트맥스 출력이 p일 때 같은 칸끼리는 p_i × (1 − p_i), 다른 칸끼리는 p_i × p_j이고, 그중 가장 큰 값을 봐요. 0에 가까우면 학습 신호가 없어요.

비유하면 볼륨 조절이에요. 마이크(차원)가 늘수록 소리(점수)가 커져서 스피커(소프트맥스)가 찢어지는 소리만 내요. √d_k로 나누는 건 마이크 수에 맞춰 볼륨을 미리 줄여 두는 일이에요.

## 처음엔 이렇게 생겼어요

질의 q 하나와 키 4개예요. 성분은 평균 0, 분산 1인 정규분포에서 뽑아 소수 첫째 자리로 반올림했어요. 먼저 d_k = 4예요.

| 벡터 | 성분 |
|---|---|
| q | [0.0, 0.5, −0.5, 0.4] |
| 키 1 | [0.9, 0.4, 1.6, −0.9] |
| 키 2 | [0.1, −0.7, −0.8, −0.2] |
| 키 3 | [0.2, 0.4, 0.5, 2.2] |
| 키 4 | [0.9, −1.6, 0.2, −0.6] |

같은 방식으로 d_k = 64와 512인 질의·키도 뽑아서, 차원이 커질 때 점수와 소프트맥스가 어떻게 바뀌는지 봐요.

## 한 칸씩 따라가 봐요

차원마다 하는 일은 같아요. **점수(q · 키)를 재고, 그대로 소프트맥스를 건 것과 √d_k로 나눈 뒤 건 것을 견줘요.** 마지막엔 2,000번 뽑아서 평균을 재요.

::: sketch
```json
{"caption": "d_k가 커지면 점수가 커져 소프트맥스가 쏠려요. √d_k로 나누면 돌아와요", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "처음 (d_k = 4)", "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "d_k = 4: 질의 q 하나, 키 4개", "size": 22}, {"id": "src", "type": "text", "x": 20, "y": 64, "label": "성분은 평균 0, 분산 1에서 뽑아 반올림", "size": 18, "tone": "mute"}, {"id": "vq", "type": "text", "x": 20, "y": 98, "label": "q = [0.0, 0.5, −0.5, 0.4]", "size": 18, "tone": "blue"}, {"id": "vk0", "type": "text", "x": 20, "y": 134, "label": "키 1 = [0.9, 0.4, 1.6, −0.9]", "size": 18}, {"id": "vk1", "type": "text", "x": 370, "y": 134, "label": "키 2 = [0.1, −0.7, −0.8, −0.2]", "size": 18}, {"id": "vk2", "type": "text", "x": 20, "y": 168, "label": "키 3 = [0.2, 0.4, 0.5, 2.2]", "size": 18}, {"id": "vk3", "type": "text", "x": 370, "y": 168, "label": "키 4 = [0.9, −1.6, 0.2, −0.6]", "size": 18}], "note": "질의 q 하나와 키 4개예요. 성분은 평균 0, 분산 1인 정규분포에서 뽑아 소수 첫째 자리로 반올림했어요. 먼저 **d_k = 4**, 벡터마다 4칸이에요.", "guess": {"ask": "점수가 가장 큰 키는?", "choices": ["키 1", "키 2", "키 3", "키 4"], "answer": ["키 3"]}}, {"title": "점수 = q · 키", "add": [{"id": "kh0", "type": "box", "x": 140, "y": 214, "w": 96, "h": 30, "size": 18, "label": "키 1", "tone": "mute"}, {"id": "kh1", "type": "box", "x": 240, "y": 214, "w": 96, "h": 30, "size": 18, "label": "키 2", "tone": "mute"}, {"id": "kh2", "type": "box", "x": 340, "y": 214, "w": 96, "h": 30, "size": 18, "label": "키 3", "tone": "mute"}, {"id": "kh3", "type": "box", "x": 440, "y": 214, "w": 96, "h": 30, "size": 18, "label": "키 4", "tone": "mute"}, {"id": "rl0", "type": "text", "x": 20, "y": 274, "label": "점수", "size": 18}, {"id": "s0", "type": "box", "x": 140, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−0.96"}, {"id": "s1", "type": "box", "x": 240, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−0.03"}, {"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "0.83", "tone": "red"}, {"id": "s3", "type": "box", "x": 440, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−1.14"}], "note": "점수는 q와 키의 내적이에요. 예를 들어 키 1과는 0 + 0.2 − 0.8 − 0.36 = **−0.96**이에요. 네 점수 중에서는 ==키 3의 점수(0.83)==가 가장 커요.", "guess": {"ask": "그대로 소프트맥스를 걸면 키 3의 몫은?", "choices": ["약 0.25", "약 0.58", "약 1.0"], "answer": ["약 0.58"]}}, {"title": "d_k = 4: 견주기", "add": [{"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "0.83"}, {"id": "gh", "type": "text", "x": 560, "y": 229, "label": "최대 기울기", "size": 18, "tone": "mute"}, {"id": "rl1", "type": "text", "x": 20, "y": 327, "label": "그대로", "size": 18}, {"id": "p10", "type": "box", "x": 140, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.097"}, {"id": "b10", "type": "box", "x": 148, "y": 341, "w": 7.7, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p11", "type": "box", "x": 240, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.245"}, {"id": "b11", "type": "box", "x": 248, "y": 341, "w": 19.6, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p12", "type": "box", "x": 340, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.578"}, {"id": "b12", "type": "box", "x": 348, "y": 341, "w": 46.3, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p13", "type": "box", "x": 440, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.081"}, {"id": "b13", "type": "box", "x": 448, "y": 341, "w": 6.5, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g1", "type": "text", "x": 560, "y": 327, "label": "0.24", "size": 20, "tone": "blue"}, {"id": "rl2", "type": "text", "x": 20, "y": 385, "label": "÷√d_k", "size": 18}, {"id": "p20", "type": "box", "x": 140, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.168"}, {"id": "b20", "type": "box", "x": 148, "y": 399, "w": 13.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p21", "type": "box", "x": 240, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.267"}, {"id": "b21", "type": "box", "x": 248, "y": 399, "w": 21.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p22", "type": "box", "x": 340, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.411"}, {"id": "b22", "type": "box", "x": 348, "y": 399, "w": 32.9, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p23", "type": "box", "x": 440, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.154"}, {"id": "b23", "type": "box", "x": 448, "y": 399, "w": 12.3, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g2", "type": "text", "x": 560, "y": 385, "label": "0.24", "size": 20, "tone": "blue"}], "note": "두 줄로 견줘요. 그대로 건 소프트맥스(키 3에 0.578)와 2로 나눈 뒤 건 소프트맥스(키 3에 0.411) 모두 적당히 퍼져 있어요. 최대 기울기도 둘 다 **0.24**라서 학습 신호가 살아 있어요. ==차원이 작으면 차이가 작아요.==", "guess": {"ask": "d_k = 64에서 나누지 않으면 소프트맥스는?", "choices": ["적당히 퍼져요", "한 칸이 거의 1", "모두 같아요"], "answer": ["한 칸이 거의 1"]}}, {"title": "d_k = 64", "remove": ["vq", "vk0", "vk1", "vk2", "vk3", "b11", "b12", "b13"], "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "d_k = 64: 질의 q 하나, 키 4개", "size": 22}, {"id": "src", "type": "text", "x": 20, "y": 64, "label": "성분 64개짜리 q와 키 4개 (같은 방식으로 뽑음)", "size": 18, "tone": "mute"}, {"id": "spread", "type": "text", "x": 20, "y": 120, "label": "점수가 −4.64부터 18.06까지, 폭 약 23", "size": 18, "tone": "red"}, {"id": "s0", "type": "box", "x": 140, "y": 254, "w": 96, "h": 40, "size": 20, "label": "18.06"}, {"id": "s1", "type": "box", "x": 240, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−4.64"}, {"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "3.32"}, {"id": "s3", "type": "box", "x": 440, "y": 254, "w": 96, "h": 40, "size": 20, "label": "7.33"}, {"id": "p10", "type": "box", "x": 140, "y": 302, "w": 96, "h": 50, "size": 20, "label": "1.0", "tone": "red"}, {"id": "b10", "type": "box", "x": 148, "y": 341, "w": 80.0, "h": 6, "size": 18, "tone": "red", "fill": "solid"}, {"id": "p11", "type": "box", "x": 240, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.0"}, {"id": "p12", "type": "box", "x": 340, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.0"}, {"id": "p13", "type": "box", "x": 440, "y": 302, "w": 96, "h": 50, "size": 20, "label": "0.0"}, {"id": "g1", "type": "text", "x": 560, "y": 327, "label": "2.2e−05", "size": 20, "tone": "red"}, {"id": "p20", "type": "box", "x": 140, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.676"}, {"id": "b20", "type": "box", "x": 148, "y": 399, "w": 54.1, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p21", "type": "box", "x": 240, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.04"}, {"id": "b21", "type": "box", "x": 248, "y": 399, "w": 4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p22", "type": "box", "x": 340, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.107"}, {"id": "b22", "type": "box", "x": 348, "y": 399, "w": 8.6, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p23", "type": "box", "x": 440, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.177"}, {"id": "b23", "type": "box", "x": 448, "y": 399, "w": 14.2, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "g2", "type": "text", "x": 560, "y": 385, "label": "0.22", "size": 20, "tone": "blue"}], "note": "**d_k = 64**예요. 점수 폭이 약 23까지 커져서, 나누지 않은 소프트맥스는 키 1에 사실상 전부(1.0)를 줘요. 최대 기울기(==2.2e−05==)는 거의 0이에요. √64 = 8로 나누면 키 1의 몫이 다시 적당해져요(0.676).", "guess": {"ask": "d_k = 512에서 나누지 않으면 최대 기울기는?", "choices": ["더 커져요", "비슷해요", "더 작아져요"], "answer": ["더 작아져요"]}}, {"title": "d_k = 512", "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "d_k = 512: 질의 q 하나, 키 4개", "size": 22}, {"id": "src", "type": "text", "x": 20, "y": 64, "label": "성분 512개짜리 q와 키 4개 (같은 방식으로 뽑음)", "size": 18, "tone": "mute"}, {"id": "spread", "type": "text", "x": 20, "y": 120, "label": "점수가 −31.34부터 20.32까지, 폭 약 52", "size": 18, "tone": "red"}, {"id": "s0", "type": "box", "x": 140, "y": 254, "w": 96, "h": 40, "size": 20, "label": "20.32"}, {"id": "s1", "type": "box", "x": 240, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−15.42"}, {"id": "s2", "type": "box", "x": 340, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−17.21"}, {"id": "s3", "type": "box", "x": 440, "y": 254, "w": 96, "h": 40, "size": 20, "label": "−31.34"}, {"id": "g1", "type": "text", "x": 560, "y": 327, "label": "3e−16", "size": 20, "tone": "red"}, {"id": "p20", "type": "box", "x": 140, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.667"}, {"id": "b20", "type": "box", "x": 148, "y": 399, "w": 53.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p21", "type": "box", "x": 240, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.138"}, {"id": "b21", "type": "box", "x": 248, "y": 399, "w": 11.0, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p22", "type": "box", "x": 340, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.127"}, {"id": "b22", "type": "box", "x": 348, "y": 399, "w": 10.2, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}, {"id": "p23", "type": "box", "x": 440, "y": 360, "w": 96, "h": 50, "size": 20, "label": "0.068"}, {"id": "b23", "type": "box", "x": 448, "y": 399, "w": 5.4, "h": 6, "size": 18, "tone": "blue", "fill": "solid"}], "note": "**d_k = 512**예요. 나누지 않으면 최대 기울기(==3e−16==)가 부동소수점 반올림 오차 수준이에요. √512(약 22.63)로 나누면 d_k = 4일 때와 비슷한 모양으로 돌아와요(최대 기울기 0.22).", "guess": {"ask": "d_k = 64일 때 내적의 분산은 대략 얼마일까요?", "choices": ["약 8", "약 64", "약 4096"], "answer": ["약 64"]}}, {"title": "분산 재기", "remove": ["src", "spread", "kh0", "kh1", "kh2", "kh3", "rl0", "s0", "s1", "s2", "s3", "gh", "rl1", "p10", "b10", "p11", "p12", "p13", "g1", "rl2", "p20", "b20", "p21", "b21", "p22", "b22", "p23", "b23", "g2"], "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "2,000번 뽑아 잰 평균", "size": 22}, {"id": "vh0", "type": "text", "x": 20, "y": 80, "label": "d_k", "size": 18, "tone": "mute"}, {"id": "vh1", "type": "text", "x": 110, "y": 80, "label": "내적 분산", "size": 18, "tone": "mute"}, {"id": "vh2", "type": "text", "x": 290, "y": 80, "label": "÷√d_k 뒤", "size": 18, "tone": "mute"}, {"id": "vh3", "type": "text", "x": 470, "y": 80, "label": "가장 큰 가중치", "size": 18, "tone": "mute"}, {"id": "vsub", "type": "text", "x": 470, "y": 106, "label": "(그대로 → 나눔)", "size": 18, "tone": "mute"}, {"id": "v00", "type": "text", "x": 20, "y": 150, "label": "4", "size": 18}, {"id": "v01", "type": "text", "x": 110, "y": 150, "label": "4.1", "size": 18, "tone": "red"}, {"id": "v02", "type": "text", "x": 290, "y": 150, "label": "1.03", "size": 18, "tone": "blue"}, {"id": "v03", "type": "text", "x": 470, "y": 150, "label": "0.648 → 0.492", "size": 18}, {"id": "v10", "type": "text", "x": 20, "y": 194, "label": "64", "size": 18}, {"id": "v11", "type": "text", "x": 110, "y": 194, "label": "65.0", "size": 18, "tone": "red"}, {"id": "v12", "type": "text", "x": 290, "y": 194, "label": "1.02", "size": 18, "tone": "blue"}, {"id": "v13", "type": "text", "x": 470, "y": 194, "label": "0.910 → 0.517", "size": 18}, {"id": "v20", "type": "text", "x": 20, "y": 238, "label": "512", "size": 18}, {"id": "v21", "type": "text", "x": 110, "y": 238, "label": "519.0", "size": 18, "tone": "red"}, {"id": "v22", "type": "text", "x": 290, "y": 238, "label": "1.01", "size": 18, "tone": "blue"}, {"id": "v23", "type": "text", "x": 470, "y": 238, "label": "0.968 → 0.521", "size": 18}], "note": "2,000번 뽑아 평균을 봤어요. 내적의 분산이 ==d_k와 거의 같아요==(4.1, 65.0, 519.0). √d_k로 나누면 분산이 약 1로 돌아오고, 가장 큰 가중치의 평균도 0.5 근처로 맞춰져요.", "guess": {"ask": "√d_k 나눗셈은 공식의 어디에 들어갈까요?", "choices": ["소프트맥스 앞", "소프트맥스 뒤", "V를 곱한 뒤"], "answer": ["소프트맥스 앞"]}}, {"title": "행렬 한 줄", "remove": ["vh0", "vh1", "vh2", "vh3", "vsub", "v00", "v01", "v02", "v03", "v10", "v11", "v12", "v13", "v20", "v21", "v22", "v23"], "add": [{"id": "title", "type": "text", "x": 20, "y": 30, "label": "Attention(Q, K, V) = softmax(QKᵀ / √d_k) V", "size": 22}, {"id": "pp0", "type": "box", "x": 24, "y": 200, "w": 112, "h": 52, "size": 18, "label": "Q·Kᵀ"}, {"id": "ps0", "type": "text", "x": 34, "y": 278, "label": "n × n", "size": 18, "tone": "mute"}, {"id": "pp1", "type": "box", "x": 162, "y": 200, "w": 112, "h": 52, "size": 18, "label": "÷ √d_k", "tone": "red"}, {"id": "ps1", "type": "text", "x": 172, "y": 278, "label": "n × n", "size": 18, "tone": "mute"}, {"id": "pa1", "type": "arrow", "x": 139, "y": 226, "x2": 159, "y2": 226}, {"id": "pp2", "type": "box", "x": 300, "y": 200, "w": 112, "h": 52, "size": 18, "label": "마스크", "tone": "mute"}, {"id": "ps2", "type": "text", "x": 310, "y": 278, "label": "n × n (선택)", "size": 18, "tone": "mute"}, {"id": "pa2", "type": "arrow", "x": 277, "y": 226, "x2": 297, "y2": 226}, {"id": "pp3", "type": "box", "x": 438, "y": 200, "w": 112, "h": 52, "size": 18, "label": "소프트맥스"}, {"id": "ps3", "type": "text", "x": 448, "y": 278, "label": "n × n", "size": 18, "tone": "mute"}, {"id": "pa3", "type": "arrow", "x": 415, "y": 226, "x2": 435, "y2": 226}, {"id": "pp4", "type": "box", "x": 576, "y": 200, "w": 112, "h": 52, "size": 18, "label": "× V"}, {"id": "ps4", "type": "text", "x": 586, "y": 278, "label": "n × d_v", "size": 18, "tone": "mute"}, {"id": "pa4", "type": "arrow", "x": 553, "y": 226, "x2": 573, "y2": 226}, {"id": "inQK", "type": "text", "x": 24, "y": 134, "label": "Q, K: n × d_k", "size": 18, "tone": "blue"}, {"id": "aQK", "type": "arrow", "x": 64, "y": 150, "x2": 64, "y2": 196, "tone": "blue"}, {"id": "inV", "type": "text", "x": 576, "y": 134, "label": "V: n × d_v", "size": 18, "tone": "blue"}, {"id": "aV", "type": "arrow", "x": 616, "y": 150, "x2": 616, "y2": 196, "tone": "blue"}], "note": "행렬로 묶으면 한 줄이에요. 점수표는 n × n, 출력은 n × d_v예요. 나눗셈(빨간 칸)은 ==소프트맥스 바로 앞==에 들어가고, 마스크도 그 사이에 들어가요(§3.2.3)."}]}
```
:::

격자 맨 윗줄은 점수, 아래 두 줄은 소프트맥스 결과예요. 막대 길이가 각 키가 받는 몫이고, 오른쪽 숫자가 최대 기울기예요. 빨간색은 포화된 곳이에요.

같은 실험을 코드로 돌려 봐요.

```python
import math, random

def softmax(z):
    m = max(z)
    e = [math.exp(v - m) for v in z]
    return [v / sum(e) for v in e]

def max_grad(p):                          # 소프트맥스 기울기 표에서 가장 큰 값
    return max(abs(p[i] * ((i == j) - p[j])) for i in range(len(p)) for j in range(len(p)))

def dot(a, b):
    return sum(x * y for x, y in zip(a, b))

rng = random.Random(4)
def vec(d):                               # 성분: 평균 0, 분산 1 (소수 첫째 자리로 반올림)
    return [round(rng.gauss(0, 1), 1) for _ in range(d)]

for d_k in [4, 64, 512]:
    q = vec(d_k)
    keys = [vec(d_k) for _ in range(4)]
    if d_k == 4:
        print("q =", q, "키 =", keys)
    s = [dot(q, k) for k in keys]
    raw, scaled = softmax(s), softmax([v / math.sqrt(d_k) for v in s])
    print(f"d_k={d_k} 점수 {[round(v, 2) for v in s]}")
    print(f"  그대로   {[round(v, 3) for v in raw]} 최대 기울기 {max_grad(raw):.2g}")
    print(f"  ÷√d_k   {[round(v, 3) for v in scaled]} 최대 기울기 {max_grad(scaled):.2g}")

rng = random.Random(1)
for d_k in [4, 64, 512]:                  # 2,000번 뽑아 평균을 본다
    dots, top_raw, top_scaled = [], 0.0, 0.0
    for _ in range(2000):
        q = vec(d_k)
        s = [dot(q, vec(d_k)) for _ in range(4)]
        dots.append(s[0])
        top_raw += max(softmax(s)) / 2000
        top_scaled += max(softmax([v / math.sqrt(d_k) for v in s])) / 2000
    var = sum(x * x for x in dots) / len(dots) - (sum(dots) / len(dots)) ** 2
    print(f"d_k={d_k}: 내적 분산 {var:.1f} (÷√d_k 뒤 {var / d_k:.2f}), "
          f"가장 큰 가중치 평균 {top_raw:.3f} → {top_scaled:.3f}")
```

실행 결과

```text
q = [0.0, 0.5, -0.5, 0.4] 키 = [[0.9, 0.4, 1.6, -0.9], [0.1, -0.7, -0.8, -0.2], [0.2, 0.4, 0.5, 2.2], [0.9, -1.6, 0.2, -0.6]]
d_k=4 점수 [-0.96, -0.03, 0.83, -1.14]
  그대로   [0.097, 0.245, 0.578, 0.081] 최대 기울기 0.24
  ÷√d_k   [0.168, 0.267, 0.411, 0.154] 최대 기울기 0.24
d_k=64 점수 [18.06, -4.64, 3.32, 7.33]
  그대로   [1.0, 0.0, 0.0, 0.0] 최대 기울기 2.2e-05
  ÷√d_k   [0.676, 0.04, 0.107, 0.177] 최대 기울기 0.22
d_k=512 점수 [20.32, -15.42, -17.21, -31.34]
  그대로   [1.0, 0.0, 0.0, 0.0] 최대 기울기 3e-16
  ÷√d_k   [0.667, 0.138, 0.127, 0.068] 최대 기울기 0.22
d_k=4: 내적 분산 4.1 (÷√d_k 뒤 1.03), 가장 큰 가중치 평균 0.648 → 0.492
d_k=64: 내적 분산 65.0 (÷√d_k 뒤 1.02), 가장 큰 가중치 평균 0.910 → 0.517
d_k=512: 내적 분산 519.0 (÷√d_k 뒤 1.01), 가장 큰 가중치 평균 0.968 → 0.521
```

마지막 세 줄을 보면 내적의 분산이 d_k와 거의 같아요. 논문 §3.2.1 각주의 계산과 맞아요.

## 왜 이렇게 돼요?

1. **논문 각주의 가정**: q와 k의 성분이 서로 독립이고 평균 0, 분산 1이라고 해요.
2. 그러면 곱 q_i × k_i 하나는 평균 0, 분산 1이에요.
3. 내적은 이런 항 d_k개의 합이에요. 독립인 값들을 더하면 분산도 더해지니까, 내적의 분산은 **d_k**예요(위 결과의 4.1, 65.0, 519.0).
4. 표준편차는 √d_k예요. d_k = 64면 점수가 보통 ±8, 512면 ±23 정도로 퍼져요.
5. 소프트맥스는 점수의 **차이**만 봐요. 차이가 20이면 exp(20) ≈ 4.9억 배 차이라 한 칸이 전부를 가져가요(포화).
6. 포화된 소프트맥스의 기울기는 p × (1 − p) 꼴이라, p가 0이나 1에 붙으면 0이 돼요. 그래서 Q와 K를 만드는 W_Q, W_K에 학습 신호가 거의 안 가요.
7. 점수를 √d_k로 나누면 분산이 d_k ÷ d_k = 1로 돌아와요. 차원과 상관없이 소프트맥스 입력의 폭이 일정해져요.

::: why
d_k가 아니라 √d_k로 나누는 이유: 퍼진 정도(표준편차)가 √d_k배로 커지기 때문이에요. d_k로 나누면 차원이 클수록 점수가 0 쪽으로 눌려서 모든 칸이 비슷한 가중치를 받아요.
:::

## 이럴 땐 조심해요

- **가정은 출발점일 뿐이에요**: 학습이 진행되면 Q, K의 성분은 독립도 아니고 분산 1도 아니에요. √d_k는 "처음에 알맞은 크기"를 맞춰 주는 장치이고, 그 뒤의 폭은 학습이 정해요.
- **작은 d_k**: d_k = 4처럼 차원이 작으면 차이가 작아요. 논문도 작은 d_k에서는 두 방식이 비슷했다고 적어요.
- **d_k를 너무 줄이면**: 논문 표 3 (B)에서 키 크기 d_k를 줄이자 품질이 떨어졌어요. 저자들은 "호환성(점수)을 정하는 일이 쉽지 않다"는 뜻으로 해석해요(§6.2).
- **값 V에는 나눗셈이 없어요**: 나누는 건 점수뿐이에요. 출력은 V의 가중 평균이라 이미 V의 범위 안에 있어요.
- **구현 상수**: PyTorch의 `scaled_dot_product_attention` 함수는 `scale` 인자를 주지 않으면 1/√(질의의 마지막 차원 길이)를 써요. 공식 문서는 이 함수가 FlashAttention-2 같은 최적화 구현 중 하나를 입력에 따라 골라 쓴다고 설명해요.
- **소프트맥스 코드의 빼기**: 위 코드의 `softmax` 함수는 지수를 구하기 전에 가장 큰 값을 빼요. 차이만 보는 함수라 결과는 같고, 큰 점수에서 수가 넘치는 걸 막아요.

```python
import math

z = [1000.0, 999.0]                      # 점수 두 개 (차이는 1)
try:
    e = [math.exp(v) for v in z]         # 그대로 지수를 구하면
except OverflowError as err:
    print("OverflowError:", err)
m = max(z)
e = [math.exp(v - m) for v in z]         # 가장 큰 값을 빼고 구하면
print([round(v / sum(e), 3) for v in e])
```

실행 결과

```text
OverflowError: math range error
[0.731, 0.269]
```

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**나누지 않은 점곱**

- 점수 분산 = d_k
- 큰 d_k에서 소프트맥스가 포화돼요
- 기울기 ≈ 0 (위 예: 3 × 10⁻¹⁶)
:::
::: col
**스케일드 점곱**

- 점수 분산 ≈ 1
- d_k와 상관없이 고르게 퍼져요
- 기울기가 살아 있어요 (위 예: 0.22)
:::
::::

소프트맥스 페이지의 온도(temperature)와 같은 장치예요. 점수를 온도로 나누면 분포가 평평해지는데, 여기서는 온도를 √d_k로 고정해서 차원이 바뀌어도 "온도"가 일정하게 유지되게 해요. 셀프 어텐션 페이지에서 점수를 2로 나눈 게 바로 이 단계예요(d_k = 4).

::: fold
**JavaScript를 안다면**

JavaScript의 `Math.exp` 함수는 넘치면 오류 대신 `Infinity` 값을 돌려줘요. 그다음 나눗셈에서 Infinity ÷ Infinity = NaN이 되어 조용히 깨져요. 그래서 여기서도 가장 큰 값을 먼저 빼요.

```js
const z = [1000, 999];
const naive = z.map(Math.exp);
console.log(naive, naive.map((v) => v / (naive[0] + naive[1])));
const m = Math.max(...z);
const e = z.map((v) => Math.exp(v - m));
console.log(e.map((v) => Math.round((v / (e[0] + e[1])) * 1000) / 1000));
```

실행 결과

```text
[ Infinity, Infinity ] [ NaN, NaN ]
[ 0.731, 0.269 ]
```
:::

## 스스로 확인해 봐요

::: check
d_k = 4 예에서 키 3과의 점수 0.83을 손으로 다시 구해 보세요.

[0.0, 0.5, −0.5, 0.4] · [0.2, 0.4, 0.5, 2.2] = 0 + 0.2 − 0.25 + 0.88 = 0.83이에요.
:::

::: check
성분이 평균 0, 분산 1인 길이 100짜리 두 벡터의 내적은 대략 어느 범위에서 움직일까요? 무엇으로 나누면 될까요?

분산 100, 표준편차 10이라 대략 ±10(가끔 ±20) 범위예요. √100 = 10으로 나누면 표준편차가 1이 돼요.
:::

::: check
나누지 않은 d_k = 512 소프트맥스에서 기울기가 왜 0에 가까운지 "포화"라는 말을 써서 설명해 보세요.

점수 차이가 수십이라 한 칸의 확률이 1, 나머지가 0에 붙어 있어요(포화). 이 상태에서는 점수를 조금 바꿔도 확률이 거의 안 변해서, 기울기 p × (1 − p)가 0에 가까워요.
:::
