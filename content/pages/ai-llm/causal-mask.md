---
{
  "title": "인과 마스크",
  "titleEn": "Causal Mask (Look-ahead Mask)",
  "summary": "어텐션 점수표에서 자기보다 뒤 칸을 −∞로 덮어, 토큰마다 앞쪽만 보게 해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["attention","mask","decoder"],
  "links": [
    {"to":"ai-llm/prefill-decode","kind":"related","reason":"프리필은 프롬프트 전체를 인과 마스크를 건 채 한 번에 계산하고, 디코드는 새 토큰 하나의 질의 행만 계산해요. 인과 마스크의 아래 삼각형 모양이 두 단계를 나눠요."},
    {"to":"stocks/backtest-pitfalls","kind":"related","reason":"백테스트에서 그때 몰랐던 미래 데이터를 쓰면 성과가 부풀려지듯(미래 참조 편향), 학습 때 뒤 토큰을 보면 정답을 베껴 손실만 낮아져요. 인과 마스크와 백테스트 규칙은 둘 다 '그때 알 수 있던 것만 쓴다'로 막아요."},
    {"to":"algorithms/prefix-sum","kind":"related","reason":"누적 합에서 앞 칸의 합은 뒤에 원소가 붙어도 안 바뀌어요. 인과 마스크를 건 위치 i의 출력도 1~i번 토큰만 모은 값이라, 뒤 토큰이 붙어도 앞 출력이 그대로예요."}
  ],
  "sources": [
    {"title":"Attention Is All You Need, §3.1 Decoder · §3.2.3 Applications of Attention in our Model (Vaswani et al., 2017)","url":"https://arxiv.org/abs/1706.03762","publisher":"arXiv:1706.03762","kind":"paper","accessed":"2026-12-21"},
    {"title":"torch.nn.functional.scaled_dot_product_attention (attn_mask, is_causal) — PyTorch documentation","url":"https://docs.pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html","publisher":"PyTorch","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

문장 하나로 다음 토큰 맞히기를 학습할 때, 위치마다 문제를 하나씩 따로 풀어야 할까요?

"나는 → 밥을", "나는 밥을 → 먹는다"처럼 위치마다 문제가 나와요. 하나씩 따로 돌리면 문장 길이만큼 계산을 되풀이해야 하죠. 그래서 트랜스포머(Transformer)는 **모든 위치를 한 번에** 계산해요. 그런데 셀프 어텐션은 원래 모든 토큰을 봐요. 그대로 두면 2번 위치가 3번 위치, 곧 자기가 맞혀야 할 정답을 보고 베껴요.

인과 마스크는 점수표에서 "자기보다 뒤" 칸을 가려서, 한 번에 계산하면서도 위치마다 앞쪽만 보게 해요. 논문은 이걸 "왼쪽으로 흐르는 정보를 막아 자기회귀 성질을 지킨다"고 설명하고, 스케일드 닷프로덕트 어텐션 안에서 소프트맥스 입력의 금지된 칸을 −∞로 바꿔 구현했어요(§3.2.3).

## 이름부터 알고 가요

- **인과 마스크(Causal Mask)**: 어텐션 점수표에서 자기보다 뒤 위치의 칸을 가리는 표시예요. 앞을 내다보지 못하게 막는다고 해서 룩어헤드 마스크(Look-ahead Mask)라고도 해요.
- **마스크(Mask)**: 점수표에서 특정 칸을 계산에서 빼는 표시예요.
- **인과(Causal)**: 원인이 결과보다 앞선다는 뜻이에요. 위치 i의 출력은 i 이하 위치에만 기대야 해요.
- **−∞(음의 무한대)**: 소프트맥스 전에 넣는 값이에요. exp(−∞) = 0이라 그 칸의 가중치가 정확히 0이 돼요.
- **아래 삼각 행렬(Lower Triangular Matrix)**: 대각선과 그 아래만 남고 위쪽이 0인 행렬이에요. 인과 마스크를 건 가중치 표가 이 모양이에요.
- **패딩 마스크(Padding Mask)**: 길이를 맞추려고 채운 빈 토큰을 가리는 마스크예요. 목적이 달라요.

시험에 빗대면, 1번 문제를 풀 때 2번 이후 문제지는 접어 두는 거예요. 모든 문제를 한 책상에서 동시에 풀되, 각자 자기 앞 문제까지만 펼쳐 볼 수 있어요.

## 한 칸씩 따라가 봐요

처음엔 2차원 토큰 4개가 있어요. 설명을 위해 Q = K = V = X로 둬요(가중치 행렬 없음).

| 위치 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 벡터 | [1, 0] | [0, 1] | [1, 1] | [2, 0] |

규칙은 이래요. 점수를 √2로 나눈 뒤, **열 번호가 행 번호보다 큰 칸을 −∞로** 바꾸고 행마다 소프트맥스를 해요. 그다음 4번 토큰만 [−1, 3]으로 바꿔 다시 계산하고, 마스크 없이도 같은 실험을 해요.

::: sketch
```json
{"caption": "점수표의 뒤쪽 칸을 −∞로 덮은 뒤 소프트맥스를 하면, 각 위치가 앞쪽 토큰만 봐요", "kind": "frames", "width": 760, "height": 440, "frames": [{"title": "처음", "add": [{"id": "tok0", "type": "box", "x": 24, "y": 52, "w": 168, "h": 40, "label": "x1 = [1, 0]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "tok1", "type": "box", "x": 204, "y": 52, "w": 168, "h": 40, "label": "x2 = [0, 1]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "tok2", "type": "box", "x": 384, "y": 52, "w": 168, "h": 40, "label": "x3 = [1, 1]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "tok3", "type": "box", "x": 564, "y": 52, "w": 168, "h": 40, "label": "x4 = [2, 0]", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "토큰 4개, 2차원, Q = K = V = X", "size": 19}], "note": "토큰 4개가 있고, 설명을 위해 질의·키·값을 모두 토큰 벡터 그대로 써요(Q = K = V = X). 위치 1이 가장 앞, 4가 가장 뒤예요."}, {"title": "점수표", "add": [{"id": "ch0", "type": "text", "x": 136, "y": 128, "label": "1", "size": 18}, {"id": "ch1", "type": "text", "x": 234, "y": 128, "label": "2", "size": 18}, {"id": "ch2", "type": "text", "x": 332, "y": 128, "label": "3", "size": 18}, {"id": "ch3", "type": "text", "x": 430, "y": 128, "label": "4", "size": 18}, {"id": "rh0", "type": "text", "x": 52, "y": 172, "label": "1", "size": 18}, {"id": "c0_0", "type": "box", "x": 96, "y": 150, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "rh1", "type": "text", "x": 52, "y": 222, "label": "2", "size": 18}, {"id": "c1_0", "type": "box", "x": 96, "y": 200, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "c1_1", "type": "box", "x": 194, "y": 200, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "rh2", "type": "text", "x": 52, "y": 272, "label": "3", "size": 18}, {"id": "c2_0", "type": "box", "x": 96, "y": 250, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c2_1", "type": "box", "x": 194, "y": 250, "w": 92, "h": 44, "label": "0.707", "size": 19}, {"id": "c2_2", "type": "box", "x": 292, "y": 250, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "rh3", "type": "text", "x": 52, "y": 322, "label": "4", "size": 18}, {"id": "c3_0", "type": "box", "x": 96, "y": 300, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "c3_1", "type": "box", "x": 194, "y": 300, "w": 92, "h": 44, "label": "0.0", "size": 19}, {"id": "c3_2", "type": "box", "x": 292, "y": 300, "w": 92, "h": 44, "label": "1.414", "size": 19}, {"id": "c3_3", "type": "box", "x": 390, "y": 300, "w": 92, "h": 44, "label": "2.828", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "점수 = (xi · xj) ÷ √2   행 = 질의, 열 = 키", "size": 19}], "note": "점수는 두 토큰의 내적을 √2로 나눈 값이에요. 예를 들어 1행 4열은 [1, 0]·[2, 0] = 2, 2 ÷ √2 ≈ **1.414**예요. 아직은 ==모든 칸==이 채워져 있어요.", "guess": {"ask": "−∞로 덮이는 칸은 몇 개일까요?", "choices": ["4개", "6개", "10개"], "answer": ["6개"]}}, {"title": "마스크", "add": [{"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "−∞", "tone": "red", "fill": "hachure", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "열 번호 > 행 번호인 칸 = −∞", "size": 19}], "note": "자기보다 뒤 칸, 곧 ==열 번호가 행 번호보다 큰 칸==을 **−∞**로 덮어요. 4 × 4 = 16칸 중 6칸이에요. 소프트맥스 **전에** 덮는 게 핵심이에요.", "guess": {"ask": "소프트맥스 뒤 1행 1열의 가중치는?", "choices": ["0.25", "0.707", "1.0"], "answer": ["1.0"]}}, {"title": "소프트맥스", "add": [{"id": "c0_0", "type": "box", "x": 96, "y": 150, "w": 92, "h": 44, "label": "1.0", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c1_0", "type": "box", "x": 96, "y": 200, "w": 92, "h": 44, "label": "0.33", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c1_1", "type": "box", "x": 194, "y": 200, "w": 92, "h": 44, "label": "0.67", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c2_0", "type": "box", "x": 96, "y": 250, "w": 92, "h": 44, "label": "0.248", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c2_1", "type": "box", "x": 194, "y": 250, "w": 92, "h": 44, "label": "0.248", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c2_2", "type": "box", "x": 292, "y": 250, "w": 92, "h": 44, "label": "0.503", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "0.0", "tone": "gray", "fill": "solid", "size": 19}, {"id": "c3_0", "type": "box", "x": 96, "y": 300, "w": 92, "h": 44, "label": "0.157", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c3_1", "type": "box", "x": 194, "y": 300, "w": 92, "h": 44, "label": "0.038", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c3_2", "type": "box", "x": 292, "y": 300, "w": 92, "h": 44, "label": "0.157", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "c3_3", "type": "box", "x": 390, "y": 300, "w": 92, "h": 44, "label": "0.647", "tone": "blue", "fill": "hachure", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "행마다 소프트맥스 → exp(−∞) = 0", "size": 19}], "note": "행마다 소프트맥스를 해요. exp(−∞) = 0이라 덮은 칸은 정확히 **0.0**이고, 남은 칸끼리 합이 1이 되게 나눠 가져요. 2행은 [0.33, 0.67]이에요. 표가 ==아래 삼각형==이 됐어요."}, {"title": "출력", "add": [{"id": "zh", "type": "text", "x": 512, "y": 128, "label": "출력 z", "size": 18}, {"id": "z0", "type": "text", "x": 512, "y": 172, "label": "[1.0, 0.0]", "tone": "red", "size": 19}, {"id": "z1", "type": "text", "x": 512, "y": 222, "label": "[0.33, 0.67]", "tone": "red", "size": 19}, {"id": "z2", "type": "text", "x": 512, "y": 272, "label": "[0.752, 0.752]", "tone": "red", "size": 19}, {"id": "z3", "type": "text", "x": 512, "y": 322, "label": "[1.609, 0.196]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "z = 가중치로 섞은 값(V)", "size": 19}], "note": "출력은 가중치로 값 벡터를 섞은 거예요. 1번은 자기만 봐서 [1.0, 0.0], 4번만 네 토큰을 다 봐서 **[1.609, 0.196]**이에요. 네 위치를 ==한 번에== 계산했어요.", "guess": {"ask": "4번 토큰만 바꾸면 출력이 바뀌는 위치는?", "choices": ["4번만", "3번과 4번", "전부"], "answer": ["4번만"]}}, {"title": "4번을 바꾸면", "add": [{"id": "tok3", "type": "box", "x": 564, "y": 52, "w": 168, "h": 40, "label": "x4 = [−1, 3]", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_0", "type": "box", "x": 96, "y": 300, "w": 92, "h": 44, "label": "0.0", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_1", "type": "box", "x": 194, "y": 300, "w": 92, "h": 44, "label": "0.007", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_2", "type": "box", "x": 292, "y": 300, "w": 92, "h": 44, "label": "0.003", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c3_3", "type": "box", "x": 390, "y": 300, "w": 92, "h": 44, "label": "0.989", "tone": "red", "fill": "hachure", "size": 19}, {"id": "z0", "type": "text", "x": 512, "y": 172, "label": "[1.0, 0.0]", "tone": "blue", "size": 19}, {"id": "z1", "type": "text", "x": 512, "y": 222, "label": "[0.33, 0.67]", "tone": "blue", "size": 19}, {"id": "z2", "type": "text", "x": 512, "y": 272, "label": "[0.752, 0.752]", "tone": "blue", "size": 19}, {"id": "z3", "type": "text", "x": 512, "y": 322, "label": "[−0.985, 2.978]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "마스크 있음: 1~3번 출력은 그대로", "size": 19}], "note": "4번 토큰만 [−1, 3]으로 바꿔 다시 계산해요. 1~3번 출력은 ==하나도 안 바뀌고== 4번만 바뀌어요. 앞 위치는 뒤 토큰을 아예 못 보니까요.", "guess": {"ask": "마스크를 빼고 같은 실험을 하면 바뀌는 출력은 몇 개?", "choices": ["1개", "2개", "4개"], "answer": ["4개"]}}, {"title": "마스크 없이", "add": [{"id": "c0_0", "type": "box", "x": 96, "y": 150, "w": 92, "h": 44, "label": "0.365", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_1", "type": "box", "x": 194, "y": 150, "w": 92, "h": 44, "label": "0.18", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_2", "type": "box", "x": 292, "y": 150, "w": 92, "h": 44, "label": "0.365", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c0_3", "type": "box", "x": 390, "y": 150, "w": 92, "h": 44, "label": "0.089", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_0", "type": "box", "x": 96, "y": 200, "w": 92, "h": 44, "label": "0.075", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_1", "type": "box", "x": 194, "y": 200, "w": 92, "h": 44, "label": "0.151", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_2", "type": "box", "x": 292, "y": 200, "w": 92, "h": 44, "label": "0.151", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c1_3", "type": "box", "x": 390, "y": 200, "w": 92, "h": 44, "label": "0.623", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_0", "type": "box", "x": 96, "y": 250, "w": 92, "h": 44, "label": "0.165", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_1", "type": "box", "x": 194, "y": 250, "w": 92, "h": 44, "label": "0.165", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_2", "type": "box", "x": 292, "y": 250, "w": 92, "h": 44, "label": "0.335", "tone": "red", "fill": "hachure", "size": 19}, {"id": "c2_3", "type": "box", "x": 390, "y": 250, "w": 92, "h": 44, "label": "0.335", "tone": "red", "fill": "hachure", "size": 19}, {"id": "z0", "type": "text", "x": 512, "y": 172, "label": "[0.642, 0.812]", "tone": "red", "size": 19}, {"id": "z1", "type": "text", "x": 512, "y": 222, "label": "[−0.397, 2.171]", "tone": "red", "size": 19}, {"id": "z2", "type": "text", "x": 512, "y": 272, "label": "[0.165, 1.505]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 410, "label": "마스크 없음: 네 출력이 모두 바뀌어요", "size": 19}], "note": "마스크를 빼고 같은 실험을 하면 4번 하나를 바꿨는데 **네 출력이 모두** 바뀌어요. 앞 위치들이 ==뒤 토큰을 보고 있었다는== 증거예요."}]}
```
:::

행은 질의 위치, 열은 키 위치예요. 빨강은 방금 바뀐 칸, 회색 칸은 가려져서 0이 된 칸이에요.

```python
import math

def softmax(s):
    m = max(s)
    e = [math.exp(v - m) for v in s]          # exp(-∞) = 0
    return [v / sum(e) for v in e]

def attend(X, causal):                       # 설명을 위해 Q = K = V = X로 둔 셀프 어텐션
    n, d = len(X), len(X[0])
    A, Z = [], []
    for i in range(n):
        s = [sum(a * b for a, b in zip(X[i], X[j])) / math.sqrt(d) for j in range(n)]
        if causal:
            s = [v if j <= i else -math.inf for j, v in enumerate(s)]   # 미래 칸 = -∞
        w = softmax(s)
        A.append([round(v, 3) for v in w])
        Z.append([round(sum(w[j] * X[j][k] for j in range(n)), 3) for k in range(d)])
    return A, Z

X = [[1, 0], [0, 1], [1, 1], [2, 0]]
A, Z = attend(X, causal=True)
for row in A:
    print("가중치", row)
print("출력 Z:", Z)

X2 = X[:3] + [[-1, 3]]                       # 마지막 토큰만 바꿔요
for causal in (True, False):
    Z1, Z2 = attend(X, causal)[1], attend(X2, causal)[1]
    print("마스크" if causal else "마스크 없음", "→ 위치별 출력이 그대로인가:", [a == b for a, b in zip(Z1, Z2)])

print("모든 칸을 가린 행:", softmax([-math.inf] * 3))
```

실행 결과

```text
가중치 [1.0, 0.0, 0.0, 0.0]
가중치 [0.33, 0.67, 0.0, 0.0]
가중치 [0.248, 0.248, 0.503, 0.0]
가중치 [0.157, 0.038, 0.157, 0.647]
출력 Z: [[1.0, 0.0], [0.33, 0.67], [0.752, 0.752], [1.609, 0.196]]
마스크 → 위치별 출력이 그대로인가: [True, True, True, False]
마스크 없음 → 위치별 출력이 그대로인가: [False, False, False, False]
모든 칸을 가린 행: [nan, nan, nan]
```

가중치 표는 대각선 위가 모두 0인 아래 삼각형이에요. 마스크가 있으면 4번을 바꿔도 1~3번 출력이 그대로고, 마스크가 없으면 네 출력이 모두 바뀌어요. 한 번의 계산으로 네 위치의 "앞쪽만 본" 출력을 모두 얻었으니, 다음 토큰 예측 손실도 네 위치에서 동시에 잴 수 있어요.

## 왜 이렇게 돼요?

1. **−∞를 쓰는 이유**: 소프트맥스는 exp를 거치니까 exp(−∞) = 0이 되고, 나머지 칸끼리 합이 1이 되게 다시 나눠 가져요. 가릴 칸의 점수를 0으로 바꾸면 exp(0) = 1이라 그 칸도 가중치를 받아요.
2. **소프트맥스 전에 가리는 이유**: 소프트맥스 뒤에 0을 곱하면 행의 합이 1보다 작아져서 다시 나눠야 해요. 전에 −∞를 넣으면 한 번에 끝나요.
3. **학습과 생성을 맞추는 이유**: 생성할 때는 뒤 토큰이 아직 없어요. 학습 때도 같은 조건이어야 배운 게 생성 때 그대로 통해요. 논문은 이 마스크와 "출력을 한 칸 밀어 넣기"를 함께 써서, 위치 i의 예측이 i보다 앞의 출력에만 기대게 했어요(§3.1).
4. **앞 출력이 고정되는 이유**: 위 실험처럼 앞 위치의 출력은 뒤에 무엇이 붙든 그대로예요. 그래서 생성하는 동안 앞 토큰들의 계산 결과(K, V)를 저장해 다시 쓸 수 있어요. 이게 KV 캐시예요.

## 이럴 땐 조심해요

- **모든 칸이 가려진 행**: 최댓값을 빼는 소프트맥스에서 −∞ − (−∞)가 nan(숫자 아님)이 되어 행 전체가 nan이에요. 인과 마스크만 쓰면 대각선(자기 자신)이 늘 열려 있어서 안 생기지만, 패딩 마스크와 겹치면 생길 수 있어요.
- **−∞ 대신 아주 작은 수**: 구현에 따라 −10⁹ 같은 큰 음수를 쓰기도 해요. exp가 사실상 0이 되어 결과는 같아요.
- **인코더에는 없어요**: 원문은 이미 다 주어졌으니까, 인코더 셀프 어텐션과 교차 어텐션에는 인과 마스크를 걸지 않아요(§3.2.3).
- **라이브러리마다 다른 True의 뜻**: PyTorch `scaled_dot_product_attention` 함수의 불리언 인자 `attn_mask`에서 True는 "참여한다"는 뜻이고, `nn.MultiheadAttention` 모듈의 인자 `key_padding_mask`에서 True는 "가린다"는 뜻이에요. 공식 문서도 옮겨 갈 때 마스크를 뒤집으라고 경고해요. `is_causal=True` 옵션을 주면 아래 삼각형 마스크를 직접 만들어 줘요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**마스크 없는 셀프 어텐션**

모든 토큰이 전부를 봐요. 점수표 16칸이 모두 살아 있어요. 인코더가 이렇게 해요.
:::
::: col
**인과 마스크를 건 셀프 어텐션**

점수표의 위쪽 삼각형만 지워요. 계산 공식은 하나도 안 바뀌어요. 디코더가 이렇게 해요.
:::
::::

::: fold
**JavaScript를 안다면**

모든 칸을 가린 행은 JavaScript에서도 똑같이 NaN이 돼요. −∞ − (−∞)를 숫자가 아닌 값으로 처리하는 건 두 언어가 같아요.

```javascript
const s = [-Infinity, -Infinity, -Infinity];   // 모든 칸을 가린 행
const m = Math.max(...s);
const e = s.map((v) => Math.exp(v - m));       // -Infinity - (-Infinity) = NaN
const t = e.reduce((a, b) => a + b, 0);
console.log(e.map((v) => v / t));
```

실행 결과

```text
[ NaN, NaN, NaN ]
```
:::

## 스스로 확인해 봐요

::: check
토큰이 5개일 때 마스크가 가리는 칸은 몇 개일까요?

대각선 위쪽 칸 수라 4 + 3 + 2 + 1 = 10개예요. 전체 25칸 중 15칸만 계산에 남아요.
:::

::: check
마스크를 건 모델에서 3번 토큰을 바꾸면 어느 위치의 출력이 바뀔 수 있을까요?

3번과 그 뒤 위치예요. 1번과 2번은 3번을 안 보니까 그대로예요.
:::

::: check
가릴 칸의 점수를 0으로 바꾸면 왜 못 가릴까요? 내 말로 설명해 보세요.

exp(0) = 1이라 그 칸도 다른 칸과 똑같이 가중치를 받아요. exp 결과가 0이 되려면 −∞(또는 아주 큰 음수)를 넣어야 해요.
:::
