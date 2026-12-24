---
{
  "title": "위치 인코딩",
  "titleEn": "Positional Encoding · Rotary Position Embedding (RoPE)",
  "summary": "순서를 모르는 어텐션에 몇 번째 토큰인지 알려 줘요. 원 논문은 사인파를 더하고, 요즘은 회전을 많이 써요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["transformer","position","rope"],
  "links": [
    {"to":"ai-llm/paper-architecture","kind":"related","reason":"논문 구조 그림 1에서 위치 인코딩은 인코더와 디코더 맨 아래, 입력 임베딩 바로 뒤에 더해져요(§3.5). 모델 구조 한 장에서 그 자리를 확인해요."},
    {"to":"ai-llm/matrix-tensor","kind":"related","reason":"RoPE의 회전은 2×2 회전 행렬을 곱하는 일이에요. 행렬 곱으로 보면 회전 두 번이 각도를 더한 회전 하나가 되어, 점수에 위치의 차이만 남는 이유가 보여요."},
    {"to":"physics/waves-doppler","kind":"related","reason":"사인파 위치 인코딩은 차원마다 파장이 다른 사인파를 써요. 파동의 파장·주파수 개념 그대로, 짧은 파장은 가까운 위치를, 긴 파장은 먼 위치를 구별해요."}
  ],
  "sources": [
    {"title":"Attention Is All You Need, §3.5 Positional Encoding · §6.2 Table 3 row (E) (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-21"},
    {"title":"RoFormer: Enhanced Transformer with Rotary Position Embedding, §3.2–3.3 (Su et al., 2021)","url":"https://arxiv.org/abs/2104.09864","publisher":"arXiv:2104.09864","kind":"paper","accessed":"2026-12-21"},
    {"title":"LLaMA: Open and Efficient Foundation Language Models, §2.2 Architecture (Touvron et al., 2023)","url":"https://arxiv.org/abs/2302.13971","publisher":"arXiv:2302.13971","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"고양이가 생선을 먹었다"와 "생선을 고양이가 먹었다", 어텐션은 두 문장을 구별할까요?

셀프 어텐션은 모든 토큰 쌍을 비교할 뿐, 누가 몇 번째에 있는지는 계산에 들어 있지 않아요. 그래서 두 문장을 넣으면 출력은 **행 순서만 바뀐 같은 벡터들**이에요. "먹었다"의 출력은 완전히 같아요(아래 코드에서 확인해요). 논문 §3.5도 "순환도 합성곱도 없으니, 순서를 쓰려면 위치 정보를 넣어 줘야 한다"고 적었어요.

## 이름부터 알고 가요

- **위치 인코딩(Positional Encoding)**: 토큰의 위치를 나타내는 벡터예요. 원 논문은 임베딩과 같은 크기(d_model)로 만들어 임베딩에 **더해요**.
- **사인파 위치 인코딩(Sinusoidal Positional Encoding)**: 논문 방식이에요. 위치 pos, 차원 쌍 번호 i에 대해 짝수 차원은 sin(pos ÷ 10000^(2i/d_model)), 홀수 차원은 같은 값의 cos예요. 학습하지 않는 고정값이에요.
- **학습되는 위치 임베딩(Learned Positional Embedding)**: 위치마다 벡터를 표로 두고 학습하는 방식이에요.
- **절대 위치·상대 위치(Absolute · Relative Position)**: "5번째"라는 정보와 "3칸 떨어짐"이라는 정보예요.
- **회전 위치 임베딩(Rotary Position Embedding, RoPE)**: 질의와 키 벡터를 위치에 비례한 각도만큼 **돌리는** 방식이에요(Su 등, 2021). 더하지 않고 곱해요.
- **θ(세타)**: 한 칸마다 돌리는 각도예요. RoPE 논문은 차원 쌍마다 θ_i = 10000^(−2(i−1)/d)를 써요.

시계에 빗대 볼게요. 사인파의 차원 한 쌍은 바늘 하나예요. 빠른 바늘(초침)은 가까운 위치를, 느린 바늘(시침)은 먼 위치를 구별해요.

## 한 칸씩 따라가 봐요

d_model = 4로 작게 잡아요. 차원 0·1은 빠른 쌍 sin(pos), cos(pos)이고, 차원 2·3은 느린 쌍 sin(pos ÷ 100), cos(pos ÷ 100)이에요. 규칙은 **위치가 한 칸 늘 때마다 빠른 바늘은 1라디안, 느린 바늘은 0.01라디안 돌아요.** 바늘 끝의 (가로, 세로) 좌표가 그 쌍의 (sin, cos) 값이에요. RoPE는 2차원 질의 q와 키 k를 각자 위치 × θ만큼 돌린 뒤 내적해요.

::: sketch
```json
{"caption": "사인파 위치 인코딩은 빠르고 느린 바늘 두 개, RoPE는 질의와 키를 위치만큼 돌려요", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "위치 0", "add": [{"id": "clf", "type": "circle", "x": 160, "y": 200, "r": 96}, {"id": "tickf", "type": "line", "x": 160, "y": 104, "x2": 160, "y2": 116, "tone": "gray"}, {"id": "h1f", "type": "text", "x": 64, "y": 44, "label": "빠른 쌍 (차원 0·1)", "size": 20}, {"id": "h2f", "type": "text", "x": 64, "y": 76, "label": "한 칸에 1라디안", "size": 18}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 160.0, "y2": 112.0, "tone": "red"}, {"id": "cls", "type": "circle", "x": 440, "y": 200, "r": 96}, {"id": "ticks", "type": "line", "x": 440, "y": 104, "x2": 440, "y2": 116, "tone": "gray"}, {"id": "h1s", "type": "text", "x": 344, "y": 44, "label": "느린 쌍 (차원 2·3)", "size": 20}, {"id": "h2s", "type": "text", "x": 344, "y": 76, "label": "한 칸에 0.01라디안", "size": 18}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 440.0, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 0", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 0 = [0.0, 1.0, 0.0, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "빠른 쌍 [0.0, 1.0] · 느린 쌍 [0.0, 1.0]", "size": 20}], "note": "위치 0에서는 두 바늘이 모두 12시를 가리켜요. 바늘 끝의 (가로, 세로)가 (sin, cos)라서 PE 0 = **[0.0, 1.0, 0.0, 1.0]**이에요.", "guess": {"ask": "위치 1에서 빠른 바늘은 몇 라디안 돌까요?", "choices": ["0.01", "1", "2"], "answer": ["1"]}}, {"title": "위치 1", "add": [{"id": "oldf0", "type": "line", "x": 160, "y": 200, "x2": 160.0, "y2": 112.0, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 234.0, "y2": 152.5, "tone": "red"}, {"id": "olds0", "type": "line", "x": 440, "y": 200, "x2": 440.0, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 440.9, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 1", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 1 = [0.841, 0.54, 0.01, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "빠른 쌍 [0.841, 0.54] · 느린 쌍 [0.01, 1.0]", "size": 20}], "note": "한 칸 가면 빠른 바늘은 **1라디안**(약 57°), 느린 바늘은 0.01라디안 돌아요. PE 1 = ==[0.841, 0.54, 0.01, 1.0]==이에요."}, {"title": "위치 2", "add": [{"id": "oldf1", "type": "line", "x": 160, "y": 200, "x2": 234.0, "y2": 152.5, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 240.0, "y2": 236.6, "tone": "red"}, {"id": "olds1", "type": "line", "x": 440, "y": 200, "x2": 440.9, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 441.8, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 2", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 2 = [0.909, −0.416, 0.02, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "빠른 쌍 [0.909, −0.416] · 느린 쌍 [0.02, 1.0]", "size": 20}], "note": "위치 2예요. 빠른 바늘은 2라디안이라 벌써 3시를 지나, cos 칸이 음수(−0.416)가 됐어요. 느린 바늘은 거의 안 움직였어요. PE 2 = ==[0.909, −0.416, 0.02, 1.0]==.", "guess": {"ask": "위치 3에서 첫 칸(빠른 sin)의 값은?", "choices": ["0.141", "0.909", "−0.99"], "answer": ["0.141"]}}, {"title": "위치 3", "add": [{"id": "oldf2", "type": "line", "x": 160, "y": 200, "x2": 240.0, "y2": 236.6, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 172.4, "y2": 287.1, "tone": "red"}, {"id": "olds2", "type": "line", "x": 440, "y": 200, "x2": 441.8, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 442.6, "y2": 112.0, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 3", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 3 = [0.141, −0.99, 0.03, 1.0]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "빠른 쌍 [0.141, −0.99] · 느린 쌍 [0.03, 1.0]", "size": 20}], "note": "위치 3이에요. PE 3 = ==[0.141, −0.99, 0.03, 1.0]==. 빠른 쌍은 위치마다 크게 달라서 ==가까운 위치를 잘 구별해요==."}, {"title": "위치 6", "add": [{"id": "oldf3", "type": "line", "x": 160, "y": 200, "x2": 172.4, "y2": 287.1, "tone": "gray"}, {"id": "handf", "type": "arrow", "x": 160, "y": 200, "x2": 135.4, "y2": 115.5, "tone": "red"}, {"id": "olds3", "type": "line", "x": 440, "y": 200, "x2": 442.6, "y2": 112.0, "tone": "gray"}, {"id": "hands", "type": "arrow", "x": 440, "y": 200, "x2": 445.3, "y2": 112.2, "tone": "red"}, {"id": "pos", "type": "text", "x": 586, "y": 160, "label": "pos = 6", "size": 28}, {"id": "pe", "type": "text", "x": 24, "y": 344, "label": "PE 6 = [−0.279, 0.96, 0.06, 0.998]", "tone": "red", "size": 22}, {"id": "pe2", "type": "text", "x": 24, "y": 388, "label": "빠른 쌍 [−0.279, 0.96] · 느린 쌍 [0.06, 0.998]", "size": 20}], "note": "위치 6이면 빠른 바늘은 6라디안, 한 바퀴(약 6.28)에 거의 닿아 **12시 근처로 돌아와요**. 빠른 쌍 [−0.279, 0.96]만 보면 위치 0과 헷갈려요. 느린 쌍 [0.06, 0.998]이 ==먼 위치를 천천히 구별해요==.", "guess": {"ask": "RoPE에서 q와 k의 점수를 정하는 건?", "choices": ["두 위치의 합", "두 위치의 차이", "q의 위치만"], "answer": ["두 위치의 차이"]}}, {"title": "RoPE: 위치 2와 5", "remove": ["clf", "tickf", "h1f", "h2f", "oldf0", "oldf1", "oldf2", "oldf3", "handf", "cls", "ticks", "h1s", "h2s", "olds0", "olds1", "olds2", "olds3", "hands", "pos", "pe", "pe2"], "add": [{"id": "axx", "type": "line", "x": 80, "y": 214, "x2": 420, "y2": 214, "tone": "gray"}, {"id": "axy", "type": "line", "x": 250, "y": 44, "x2": 250, "y2": 384, "tone": "gray"}, {"id": "vq", "type": "arrow", "x": 250, "y": 214, "x2": 231.2, "y2": 76.7, "tone": "blue"}, {"id": "lq", "type": "text", "x": 127.5, "y": 60.8, "label": "q (위치 2)", "tone": "blue", "size": 20}, {"id": "vk", "type": "arrow", "x": 250, "y": 214, "x2": 314.0, "y2": 187.5, "tone": "red"}, {"id": "lk", "type": "text", "x": 325.1, "y": 181.4, "label": "k (위치 5)", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 520, "y": 120, "label": "θ = 0.3", "size": 22}, {"id": "r2", "type": "text", "x": 520, "y": 166, "label": "q를 2θ 돌려요", "tone": "blue", "size": 20}, {"id": "r3", "type": "text", "x": 520, "y": 206, "label": "k를 5θ 돌려요", "tone": "red", "size": 20}, {"id": "r4", "type": "text", "x": 520, "y": 256, "label": "사이 각 75.3°", "size": 20}, {"id": "r5", "type": "text", "x": 520, "y": 300, "label": "점수 0.6342", "size": 22}], "note": "이번엔 RoPE예요. 질의 q = [1, 2]를 위치 2만큼(2θ), 키 k = [0.5, −1]을 위치 5만큼(5θ) 돌려요. 사이 각은 **75.3°**, 내적 점수는 ==0.6342==예요.", "guess": {"ask": "위치를 (10, 13)으로 옮기면 점수는?", "choices": ["0.6342", "1.3205", "0"], "answer": ["0.6342"]}}, {"title": "RoPE: 위치 10과 13", "add": [{"id": "vq", "type": "arrow", "x": 250, "y": 214, "x2": 171.1, "y2": 328.0, "tone": "blue"}, {"id": "lq", "type": "text", "x": 47.4, "y": 341.2, "label": "q (위치 10)", "tone": "blue", "size": 20}, {"id": "vk", "type": "arrow", "x": 250, "y": 214, "x2": 184.9, "y2": 190.3, "tone": "red"}, {"id": "lk", "type": "text", "x": 56.8, "y": 184.8, "label": "k (위치 13)", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 520, "y": 166, "label": "q를 10θ 돌려요", "tone": "blue", "size": 20}, {"id": "r3", "type": "text", "x": 520, "y": 206, "label": "k를 13θ 돌려요", "tone": "red", "size": 20}], "note": "둘 다 8칸씩 옮겨 위치 10과 13으로 해요. 두 화살표가 함께 돌아서 ==사이 각이 75.3° 그대로==, 점수도 **0.6342** 그대로예요. 거리(3)만 같으면 점수가 같아요.", "guess": {"ask": "거리가 4가 되면 점수는?", "choices": ["그대로예요", "달라져요"], "answer": ["달라져요"]}}, {"title": "RoPE: 위치 2와 6", "add": [{"id": "vq", "type": "arrow", "x": 250, "y": 214, "x2": 231.2, "y2": 76.7, "tone": "blue"}, {"id": "lq", "type": "text", "x": 127.5, "y": 60.8, "label": "q (위치 2)", "tone": "blue", "size": 20}, {"id": "vk", "type": "arrow", "x": 250, "y": 214, "x2": 303.3, "y2": 169.7, "tone": "red"}, {"id": "lk", "type": "text", "x": 312.5, "y": 159.5, "label": "k (위치 6)", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 520, "y": 166, "label": "q를 2θ 돌려요", "tone": "blue", "size": 20}, {"id": "r3", "type": "text", "x": 520, "y": 206, "label": "k를 6θ 돌려요", "tone": "red", "size": 20}, {"id": "r4", "type": "text", "x": 520, "y": 256, "label": "사이 각 58.1°", "size": 20}, {"id": "r5", "type": "text", "x": 520, "y": 300, "label": "점수 1.3205", "size": 22}], "note": "키를 위치 6으로 옮겨 거리를 4로 바꿨어요. 사이 각이 **58.1°**로 바뀌어 점수가 ==1.3205==가 됐어요. 점수에는 ==위치의 차이==만 남아요."}]}
```
:::

빨간 바늘이 지금 위치, 회색 바늘은 지나온 위치예요. 뒤의 세 장은 RoPE로, 파랑은 질의, 빨강은 키예요.

```python
import math

def matmul(A, B):
    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]

def self_attention(X, W_Q, W_K, W_V):         # 셀프 어텐션 페이지와 같은 계산
    Q, K, V = matmul(X, W_Q), matmul(X, W_K), matmul(X, W_V)
    out = []
    for q in Q:
        s = [sum(a * b for a, b in zip(q, k)) / 2 for k in K]
        e = [math.exp(v - max(s)) for v in s]
        out.append([round(sum(w / sum(e) * v[j] for w, v in zip(e, V)), 3) for j in range(len(V[0]))])
    return out

W_Q = [[0, 0, 1, 0], [0, 1, 1, 0], [1, 0, 0, 1], [0, 1, 0, 1]]
W_K = [[1, 0, 0, 1], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 1, 0]]
W_V = [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]]
cat, fish, ate = [1, 0, 1, 0], [0, 1, 0, 1], [1, 1, 0, 0]
print("고양이가 생선을 먹었다:", self_attention([cat, fish, ate], W_Q, W_K, W_V))
print("생선을 고양이가 먹었다:", self_attention([fish, cat, ate], W_Q, W_K, W_V))

def sinusoid(pos, d_model):                    # 논문 §3.5
    return [round(math.sin(pos / 10000 ** (i / d_model)) if i % 2 == 0
                  else math.cos(pos / 10000 ** ((i - 1) / d_model)), 3) for i in range(d_model)]
for pos in range(4):
    print("PE", pos, sinusoid(pos, 4))

def rotate(v, angle):                          # 2차원 벡터를 angle(라디안)만큼 회전
    c, s = math.cos(angle), math.sin(angle)
    return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]

q, k, theta = [1.0, 2.0], [0.5, -1.0], 0.3
for m, n in [(2, 5), (10, 13), (2, 6)]:
    score = sum(a * b for a, b in zip(rotate(q, m * theta), rotate(k, n * theta)))
    print(f"RoPE 질의 위치 {m}, 키 위치 {n} (거리 {n - m}): 점수 {score:.4f}")
```

실행 결과

```text
고양이가 생선을 먹었다: [[0.726, 0.274, 0.726, 0.274], [0.726, 0.452, 0.548, 0.274], [0.371, 0.14, 0.86, 0.629]]
생선을 고양이가 먹었다: [[0.726, 0.452, 0.548, 0.274], [0.726, 0.274, 0.726, 0.274], [0.371, 0.14, 0.86, 0.629]]
PE 0 [0.0, 1.0, 0.0, 1.0]
PE 1 [0.841, 0.54, 0.01, 1.0]
PE 2 [0.909, -0.416, 0.02, 1.0]
PE 3 [0.141, -0.99, 0.03, 1.0]
RoPE 질의 위치 2, 키 위치 5 (거리 3): 점수 0.6342
RoPE 질의 위치 10, 키 위치 13 (거리 3): 점수 0.6342
RoPE 질의 위치 2, 키 위치 6 (거리 4): 점수 1.3205
```

- **위치가 없으면**: 두 문장의 출력은 행 순서만 다르고, "먹었다"(셋째 행)는 소수 셋째 자리까지 같아요.
- **사인파**: 위치마다 다른 벡터가 생겨요. 이 벡터를 임베딩에 더해 넣어요.
- **RoPE**: (2, 5)와 (10, 13)은 절대 위치가 달라도 거리가 3으로 같아서 점수가 0.6342로 같아요. 거리가 4면 점수가 달라져요.

## 왜 이렇게 돼요?

1. **사인파를 고른 이유(§3.5)**: 저자들은 어떤 고정 거리 k에 대해서도 PE(pos + k)가 PE(pos)의 선형 함수로 나타나니까, 모델이 상대 위치를 쉽게 배울 거라는 가설을 세웠어요. sin과 cos 한 쌍을 한 칸 옮기는 건 그 쌍을 일정한 각도만큼 돌리는 것과 같아요.
2. **파장을 기하급수로 늘린 이유**: 파장은 2π에서 10000 × 2π까지 기하급수로 늘어나요. 짧은 파장만 있으면 몇 칸 뒤 같은 값이 되풀이되어 먼 위치를 못 구별해요.
3. **학습형과 견줘 보면**: 학습되는 위치 임베딩도 써 봤더니 결과가 거의 같았어요(표 3 (E): 번역 품질 점수 BLEU가 개발 세트에서 25.7 대 기본 25.8). 사인파를 남긴 건 학습 때보다 긴 문장으로 넓혀 쓸 수도(extrapolation) 있어서라고 적었어요. "있을 수도"는 가능성이지 보장이 아니에요.
4. **RoPE의 원리(Su 등 §3.2)**: 질의를 m·θ, 키를 n·θ만큼 돌리면 내적은 두 각도의 차이 (n − m)·θ에만 기대요. 절대 위치를 회전으로 넣었는데 점수에는 상대 위치가 나타나요. 회전은 벡터 길이를 안 바꿔요.
5. **실제 쓰임**: LLaMA는 절대 위치 임베딩을 빼고 층마다 RoPE를 썼다고 밝혀요(LLaMA 논문 §2.2).

## 이럴 땐 조심해요

- **더하기의 부작용**: 사인파를 임베딩에 더하면 위치와 뜻이 같은 벡터 안에서 섞여요. RoPE는 질의와 키에만 곱하고 값(V)은 안 건드려요.
- **긴 길이**: 학습에서 본 적 없는 먼 위치에서는 사인파도 RoPE도 잘 된다는 보장이 없어요. 컨텍스트 길이를 늘리는 기법이 따로 연구되는 이유예요.
- **거리와 점수**: RoPE 논문은 거리가 멀수록 내적이 줄어드는 성질(long-term decay)을 보여요(§3.3). 위 2차원 예처럼 차원이 작을 때는 거리 4가 거리 3보다 점수가 큰 것처럼 고르게 줄지 않을 수 있어요.

::: fold
**JavaScript를 안다면**

배열 `["고양이가", "생선을", "먹었다"]` 안에서는 인덱스 자체가 순서예요. 어텐션에게는 이게 `new Set(...)`처럼 순서 없는 모음으로 보여요. 위치 인코딩은 원소마다 인덱스 정보를 값 안에 새겨 넣는 일이에요. 사인파는 "값 + 위치 벡터", RoPE는 "질의·키를 위치만큼 회전"으로 새겨요.
:::

## 스스로 확인해 봐요

::: check
위치 정보가 없을 때 "먹었다"의 출력이 두 문장에서 똑같은 이유를 설명해 보세요.

어텐션은 Q, K, V를 토큰 내용만으로 만들고, 가중 평균은 순서와 상관없는 합이기 때문이에요. 다른 토큰의 순서가 바뀌어도 "먹었다"가 받는 가중치와 값의 짝은 그대로예요.
:::

::: check
d_model = 4 사인파에서 위치 2의 첫 칸이 0.909인 이유는 뭘까요?

짝수 차원 0에서는 sin(pos ÷ 10000⁰) = sin(2) ≈ 0.909이기 때문이에요.
:::

::: check
RoPE에서 질의 위치 7, 키 위치 10이면 위 예의 점수는 얼마일까요?

거리가 3이라서 (2, 5), (10, 13)과 같은 0.6342예요.
:::
