---
{
  "title": "행렬 곱과 텐서",
  "titleEn": "Matrix Multiplication · Tensor",
  "summary": "행 하나와 열 하나의 내적을 모든 칸에 되풀이해요. 신경망 한 층이 행렬 곱 한 번이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["linear-algebra","matrix","tensor"],
  "links": [
    {"to":"ai-llm/self-attention","kind":"then","reason":"셀프 어텐션의 점수표 QKᵀ는 모든 토큰 쌍의 내적을 행렬 곱 한 번으로 구한 거예요. 행렬 곱의 행·열 규칙을 알면 그 표가 바로 읽혀요."},
    {"to":"algorithms/time-complexity","kind":"related","reason":"(m×n)(n×p) 행렬 곱은 곱셈을 m·n·p번 해요. 그래서 길이 n인 문장끼리 곱한 n×n 점수표는 시간 복잡도로 보면 길이의 제곱에 비례해 커져요."},
    {"to":"javascript/array-methods","kind":"related","reason":"내적은 두 배열을 짝지어 곱한 뒤 reduce로 더한 것이고, 행렬 곱은 그 내적을 행마다 열마다 map으로 되풀이한 거예요. 배열 메서드에 익숙하면 행렬 곱을 그대로 짤 수 있어요."}
  ],
  "sources": [
    {"title":"Deep Learning, §2.1 Scalars, Vectors, Matrices and Tensors · §2.2 Multiplying Matrices and Vectors (Goodfellow, Bengio, Courville)","url":"https://www.deeplearningbook.org/contents/linear_algebra.html","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"torch.matmul — PyTorch documentation","url":"https://docs.pytorch.org/docs/stable/generated/torch.matmul.html","publisher":"PyTorch","kind":"official","accessed":"2026-12-21"},
    {"title":"Attention Is All You Need, §3.2.1 Scaled Dot-Product Attention · §4 Why Self-Attention, Table 1 (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

토큰 수천 개, 토큰마다 숫자 수천 개에 가중치를 곱하고 더하려면 반복문을 몇 겹이나 돌려야 할까요?

신경망 한 층은 "입력마다 가중치를 곱해 더하기"예요. 문장에 토큰이 수천 개, 토큰마다 숫자가 수천 개, 출력 칸도 수천 개라면 이 곱하고 더하기를 반복문 세 겹으로 돌려야 해요.

행렬 곱은 이 반복 전체를 연산 하나로 묶은 이름이에요. 묶어 두면 그래픽 처리 장치(GPU)가 수천 칸을 동시에 계산할 수 있어요. Transformer 논문이 내적(점곱) 어텐션을 고른 이유도 "고도로 최적화된 행렬 곱 코드로 구현할 수 있어 빠르고 공간 효율이 좋다"는 것이었어요(§3.2.1).

## 이름부터 알고 가요

- **스칼라(Scalar)**: 숫자 하나예요.
- **벡터(Vector)**: 숫자를 한 줄로 늘어놓은 거예요. 토큰 하나를 나타내는 숫자 묶음이 벡터예요.
- **행렬(Matrix)**: 숫자를 가로세로 표로 놓은 거예요. 가로줄이 행(row), 세로줄이 열(column)이에요.
- **텐서(Tensor)**: 축이 몇 개든 상관없는 숫자 묶음이에요. 축이 3개면 (문장 수, 토큰 수, 특징 수) 같은 상자 모양이에요.
- **모양(Shape)**: 축마다의 길이예요. 3행 4열 행렬의 모양은 (3, 4)예요.
- **내적(Dot Product)**: 길이가 같은 두 벡터를 칸끼리 곱해 모두 더한 값이에요.
- **행렬 곱(Matrix Multiplication)**: A가 (m, n), B가 (n, p)일 때, A의 i행과 B의 j열의 내적을 결과의 i행 j열에 적는 계산이에요. 결과 모양은 (m, p)예요.
- **전치(Transpose)**: 행과 열을 맞바꾼 거예요. 행렬 K의 전치는 Kᵀ로 써요.

스프레드시트로 치면, 왼쪽 표의 한 행과 오른쪽 표의 한 열을 나란히 놓고 칸끼리 곱해 더한 값을 새 표의 한 칸에 적는 일이에요.

## 한 칸씩 따라가 봐요

토큰 3개, 토큰마다 특징 4개인 X(3×4)에 W(4×2)를 곱해서 특징을 2개로 줄여 볼게요.

| X | 특징1 | 특징2 | 특징3 | 특징4 |
|---|---|---|---|---|
| 토큰1 | 1 | 0 | 2 | 1 |
| 토큰2 | 0 | 1 | 1 | 0 |
| 토큰3 | 2 | 1 | 0 | 1 |

W의 첫 열은 [1, 0, 1, 0], 둘째 열은 [0, 1, 1, 2]예요. 규칙은 하나예요. **결과의 i행 j열 = X의 i행과 W의 j열의 내적.** X의 열 수와 W의 행 수(둘 다 4)가 같아야만 곱할 수 있어요.

::: sketch
```json
{"caption": "X(3×4) × W(4×2): 결과의 i행 j열은 X의 i행과 W의 j열의 내적이에요", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "처음", "add": [{"id": "lx", "type": "text", "x": 112, "y": 70, "label": "X (3×4)", "size": 20}, {"id": "lw", "type": "text", "x": 360, "y": 50, "label": "W (4×2)", "size": 20}, {"id": "lr", "type": "text", "x": 552, "y": 70, "label": "XW (3×2)", "size": 20}, {"id": "times", "type": "text", "x": 330, "y": 156.0, "label": "×", "size": 28}, {"id": "eq", "type": "text", "x": 508, "y": 156.0, "label": "=", "size": 28}, {"id": "tk0", "type": "text", "x": 22, "y": 116.0, "label": "토큰1", "size": 18}, {"id": "x00", "type": "box", "x": 112, "y": 96, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x01", "type": "box", "x": 160, "y": 96, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "x02", "type": "box", "x": 208, "y": 96, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "x03", "type": "box", "x": 256, "y": 96, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "tk1", "type": "text", "x": 22, "y": 156.0, "label": "토큰2", "size": 18}, {"id": "x10", "type": "box", "x": 112, "y": 136, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "x11", "type": "box", "x": 160, "y": 136, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x12", "type": "box", "x": 208, "y": 136, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x13", "type": "box", "x": 256, "y": 136, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "tk2", "type": "text", "x": 22, "y": 196.0, "label": "토큰3", "size": 18}, {"id": "x20", "type": "box", "x": 112, "y": 176, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "x21", "type": "box", "x": 160, "y": 176, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "x22", "type": "box", "x": 208, "y": 176, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "x23", "type": "box", "x": 256, "y": 176, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w00", "type": "box", "x": 360, "y": 76, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w01", "type": "box", "x": 408, "y": 76, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "w10", "type": "box", "x": 360, "y": 116, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "w11", "type": "box", "x": 408, "y": 116, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w20", "type": "box", "x": 360, "y": 156, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w21", "type": "box", "x": 408, "y": 156, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "w30", "type": "box", "x": 360, "y": 196, "w": 48, "h": 40, "label": "0", "size": 20}, {"id": "w31", "type": "box", "x": 408, "y": 196, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "r00", "type": "box", "x": 552, "y": 96, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r01", "type": "box", "x": 600, "y": 96, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r10", "type": "box", "x": 552, "y": 136, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r11", "type": "box", "x": 600, "y": 136, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r20", "type": "box", "x": 552, "y": 176, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "r21", "type": "box", "x": 600, "y": 176, "w": 48, "h": 40, "label": "?", "size": 20}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "모양: (3, 4) × (4, 2) → (3, 2)", "size": 20}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "가운데 4와 4가 같아서 곱할 수 있어요", "size": 20}], "note": "X는 토큰 3개 × 특징 4개, W는 4 × 2예요. ==X의 열 수와 W의 행 수가 둘 다 4==라서 곱할 수 있고, 결과는 3 × 2예요. 결과 칸은 아직 모두 물음표예요.", "guess": {"ask": "결과 1행 1열은 X의 무엇과 W의 무엇의 내적일까요?", "choices": ["X 1행 · W 1열", "X 1열 · W 1행", "X 1행 · W 1행"], "answer": ["X 1행 · W 1열"]}}, {"title": "1행 1열", "add": [{"id": "r00", "type": "box", "x": 552, "y": 96, "w": 48, "h": 40, "label": "3", "tone": "red", "fill": "hachure", "size": 20}, {"id": "rowhl", "type": "box", "x": 108, "y": 92, "w": 200, "h": 48, "tone": "red"}, {"id": "colhl", "type": "box", "x": 356, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "1×1 + 0×0 + 2×1 + 1×0 = 3", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "1행 1열 · 곱셈 지금까지 4번", "size": 20}], "note": "결과 1행 1열은 **X의 1행**과 **W의 1열**을 칸끼리 곱해 더한 값이에요. 1×1 + 0×0 + 2×1 + 1×0 = 3.", "guess": {"ask": "결과 1행 2열의 값은?", "choices": ["2", "3", "4"], "answer": ["4"]}}, {"title": "1행 2열", "add": [{"id": "r00", "type": "box", "x": 552, "y": 96, "w": 48, "h": 40, "label": "3", "size": 20}, {"id": "r01", "type": "box", "x": 600, "y": 96, "w": 48, "h": 40, "label": "4", "tone": "red", "fill": "hachure", "size": 20}, {"id": "colhl", "type": "box", "x": 404, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "1×0 + 0×1 + 2×1 + 1×2 = 4", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "1행 2열 · 곱셈 지금까지 8번", "size": 20}], "note": "같은 1행을 이번엔 W의 2열과 짝지어요. 1×0 + 0×1 + 2×1 + 1×2 = 4. 토큰1의 새 특징 두 개가 ==[3, 4]==로 다 나왔어요."}, {"title": "2행 1열", "add": [{"id": "r01", "type": "box", "x": 600, "y": 96, "w": 48, "h": 40, "label": "4", "size": 20}, {"id": "r10", "type": "box", "x": 552, "y": 136, "w": 48, "h": 40, "label": "1", "tone": "red", "fill": "hachure", "size": 20}, {"id": "rowhl", "type": "box", "x": 108, "y": 132, "w": 200, "h": 48, "tone": "red"}, {"id": "colhl", "type": "box", "x": 356, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "0×1 + 1×0 + 1×1 + 0×0 = 1", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "2행 1열 · 곱셈 지금까지 12번", "size": 20}], "note": "2행으로 내려가요. 0×1 + 1×0 + 1×1 + 0×0 = 1. 0이 곱해진 칸은 결과에 아무것도 보태지 않아요."}, {"title": "2행 2열", "add": [{"id": "r10", "type": "box", "x": 552, "y": 136, "w": 48, "h": 40, "label": "1", "size": 20}, {"id": "r11", "type": "box", "x": 600, "y": 136, "w": 48, "h": 40, "label": "2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "colhl", "type": "box", "x": 404, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "0×0 + 1×1 + 1×1 + 0×2 = 2", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "2행 2열 · 곱셈 지금까지 16번", "size": 20}], "note": "0×0 + 1×1 + 1×1 + 0×2 = 2. 토큰2는 ==[1, 2]==예요.", "guess": {"ask": "결과 3행 1열의 값은?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "3행 1열", "add": [{"id": "r11", "type": "box", "x": 600, "y": 136, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "r20", "type": "box", "x": 552, "y": 176, "w": 48, "h": 40, "label": "2", "tone": "red", "fill": "hachure", "size": 20}, {"id": "rowhl", "type": "box", "x": 108, "y": 172, "w": 200, "h": 48, "tone": "red"}, {"id": "colhl", "type": "box", "x": 356, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "2×1 + 1×0 + 0×1 + 1×0 = 2", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "3행 1열 · 곱셈 지금까지 20번", "size": 20}], "note": "3행이에요. 2×1 + 1×0 + 0×1 + 1×0 = 2."}, {"title": "3행 2열", "add": [{"id": "r20", "type": "box", "x": 552, "y": 176, "w": 48, "h": 40, "label": "2", "size": 20}, {"id": "r21", "type": "box", "x": 600, "y": 176, "w": 48, "h": 40, "label": "3", "tone": "red", "fill": "hachure", "size": 20}, {"id": "colhl", "type": "box", "x": 404, "y": 72, "w": 56, "h": 168, "tone": "blue"}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "2×0 + 1×1 + 0×1 + 1×2 = 3", "size": 22}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "3행 2열 · 곱셈 지금까지 24번", "size": 20}], "note": "마지막 칸이에요. 2×0 + 1×1 + 0×1 + 1×2 = 3. 결과 칸 6개가 모두 찼어요.", "guess": {"ask": "곱셈은 모두 몇 번 했을까요?", "choices": ["6번", "12번", "24번"], "answer": ["24번"]}}, {"title": "정리", "remove": ["rowhl", "colhl"], "add": [{"id": "r21", "type": "box", "x": 600, "y": 176, "w": 48, "h": 40, "label": "3", "size": 20}, {"id": "calc", "type": "text", "x": 22, "y": 300, "label": "칸 6개 × 내적 길이 4 = 곱셈 24번", "size": 20}, {"id": "cnt", "type": "text", "x": 22, "y": 344, "label": "토큰마다 같은 W를 써서 특징 4개 → 2개", "tone": "blue", "size": 20}], "note": "칸 6개마다 길이 4인 내적을 했으니 곱셈은 **3 × 4 × 2 = 24번**이에요. 칸끼리는 서로 기다릴 필요가 없어서, GPU는 ==여섯 칸을 동시에== 계산해요."}]}
```
:::

빨간 테두리는 지금 쓰는 X의 행, 파란 테두리는 W의 열, 빨갛게 칠한 칸은 방금 채운 결과예요. 아래 줄에 그 칸의 내적 계산이 나와요.

```python
def matmul(A, B):
    n = len(B)                                   # A의 열 수 = B의 행 수여야 해요
    assert all(len(row) == n for row in A), "모양이 안 맞아요"
    cols = list(zip(*B))                         # B의 열들
    return [[sum(a * b for a, b in zip(row, col)) for col in cols] for row in A]

X = [[1, 0, 2, 1],                               # 토큰 3개 × 특징 4개
     [0, 1, 1, 0],
     [2, 1, 0, 1]]
W = [[1, 0],                                     # 특징 4개 → 2개
     [0, 1],
     [1, 1],
     [0, 2]]
print("XW =", matmul(X, W), "곱셈 수:", 3 * 4 * 2)

A = [[1, 2], [3, 4]]
B = [[0, 1], [1, 0]]
print("AB =", matmul(A, B), "BA =", matmul(B, A))

batch = [X, [[1, 1, 1, 1], [0, 0, 0, 1], [1, 0, 0, 0]]]   # 문장 2개 × 토큰 3개 × 특징 4개
out = [matmul(sentence, W) for sentence in batch]
print("모양", (len(batch), len(X), len(W)), "→", (len(out), len(out[0]), len(out[0][0])), out[1])

try:
    matmul(W, W)
except AssertionError as e:
    print("W × W:", e)
```

실행 결과

```text
XW = [[3, 4], [1, 2], [2, 3]] 곱셈 수: 24
AB = [[2, 1], [4, 3]] BA = [[3, 4], [1, 2]]
모양 (2, 3, 4) → (2, 3, 2) [[2, 4], [0, 2], [1, 0]]
W × W: 모양이 안 맞아요
```

- **XW**: (3, 4) × (4, 2) → (3, 2)예요. 토큰마다 같은 W를 썼어요. 곱셈은 3 × 4 × 2 = 24번이에요.
- **AB와 BA**: B는 "둘을 맞바꾸는" 행렬이에요. 오른쪽에 곱하면 A의 열이, 왼쪽에 곱하면 A의 행이 바뀌어요. 순서를 바꾸면 결과가 달라요.
- **텐서**: 문장 2개를 쌓은 (2, 3, 4) 텐서에 W를 곱하면 (2, 3, 2)가 돼요. 마지막 축만 4에서 2로 바뀌고, 앞 축(문장, 토큰)은 그대로 따라와요. PyTorch의 `torch.matmul` 함수도 앞쪽 축을 이렇게 묶음(batch)으로 다뤄요.
- **W × W**: (4, 2) × (4, 2)는 가운데 길이 2와 4가 달라서 못 곱해요.

## 왜 이렇게 돼요?

1. 결과의 한 칸은 입력 한 줄과 가중치 한 줄을 곱해 더한 내적이에요. 그래서 신경망의 가중합과 행렬 곱은 같은 계산이에요.
2. 가운데 길이가 같아야 하는 건 내적이 칸끼리 짝을 지어 곱하기 때문이에요. 짝이 안 맞으면 남는 칸이 생겨요.
3. 결과 칸 m × p개는 서로 기다릴 필요가 없어서 동시에 계산할 수 있어요. GPU가 빠른 이유예요.
4. 곱셈 수가 m × n × p인 건 결과 칸 m × p개마다 길이 n인 내적을 하나씩 하기 때문이에요.

## 이럴 땐 조심해요

- **모양 오류**: 실무 버그는 대개 축 순서가 바뀐 거예요. 전치(Kᵀ)가 필요한 곳을 빠뜨리면 모양이 안 맞고, 정사각형이면 오류 없이 틀린 값이 나와요.
- **순서**: 보통 AB와 BA는 달라요.
- **길이의 제곱**: 길이 n, 폭 d인 문장 두 개를 (n, d) × (d, n)으로 곱하면 결과가 n × n이고 곱셈은 n·d·n번이에요. 논문 표 1이 셀프 어텐션 한 층의 비용을 O(n²·d)로 적은 이유예요. O(…)는 입력이 커질 때 시간이 어떻게 늘어나는지 나타내는 표기(빅오, Big-O)예요.
- **부동소수점**: 더하는 순서가 달라지면 끝자리가 조금 달라질 수 있어요. GPU는 순서를 바꿔 나눠 더해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**손으로 쓴 Python**

위의 `matmul` 함수처럼 행마다, 열마다 내적을 돌려요. 계산이 눈에 보이지만 칸을 하나씩 차례로 채워요.
:::
::: col
**PyTorch**

```python
Y = X @ W   # X, W가 텐서일 때 같은 계산
            # 모양 규칙: (3, 4) @ (4, 2) → (3, 2)
```

같은 계산을 묶어서 GPU에서 한꺼번에 돌려요.
:::
::::

::: fold
**JavaScript를 안다면**

배열 메서드 `map`과 `reduce`만으로 똑같이 짤 수 있어요. 다른 점은 속도예요.

```javascript
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const matmul = (A, B) => A.map((row) => B[0].map((_, j) => dot(row, B.map((r) => r[j]))));
const X = [[1, 0, 2, 1], [0, 1, 1, 0], [2, 1, 0, 1]];
const W = [[1, 0], [0, 1], [1, 1], [0, 2]];
console.log(JSON.stringify(matmul(X, W)));
```

실행 결과

```text
[[3,4],[1,2],[2,3]]
```
:::

## 스스로 확인해 봐요

::: check
(5, 3) 행렬과 (3, 7) 행렬을 곱하면 결과 모양과 곱셈 수는 얼마일까요?

결과는 (5, 7)이고, 칸 35개마다 길이 3인 내적을 하니까 곱셈은 5 × 3 × 7 = 105번이에요.
:::

::: check
안 보고 X의 토큰3 행 [2, 1, 0, 1]에 W를 곱한 결과 [2, 3]을 다시 구해 보세요.

첫 열 [1, 0, 1, 0]과의 내적은 2 + 0 + 0 + 0 = 2, 둘째 열 [0, 1, 1, 2]와의 내적은 0 + 1 + 0 + 2 = 3이에요.
:::

::: check
토큰 수 n이 2배가 되면 n × n 점수표를 만드는 곱셈 수는 몇 배가 될까요?

n·d·n이라서 4배예요. 폭 d는 그대로이고 n이 두 번 곱해지기 때문이에요.
:::
