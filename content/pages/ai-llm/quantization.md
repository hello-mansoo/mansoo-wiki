---
{
  "title": "양자화",
  "titleEn": "Quantization (INT8 · INT4 · FP8)",
  "summary": "가중치나 KV 캐시를 16비트 대신 8·4비트 정수 같은 적은 비트로 담아 메모리와 읽기량을 줄여요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["llm","serving","memory"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"cs/floating-point","kind":"builds_on","reason":"원래 가중치는 FP16 같은 부동소수점이에요. 지수와 가수로 넓은 범위를 담던 값을 범위가 좁은 정수 몇 비트에 옮기는 게 양자화라서, 부동소수점을 먼저 알면 무엇을 잃는지 보여요."},
    {"to":"cs/binary-twos-complement","kind":"builds_on","reason":"INT8은 2의 보수로 −128~127을 담아요. 대칭 양자화가 −127~127을 쓰는 것도 이 정수 범위에서 나와요."},
    {"to":"ai-llm/prefill-decode","kind":"applies","reason":"디코드는 가중치를 읽는 속도에 막혀요. 양자화로 가중치를 16비트에서 4비트로 줄이면 한 번에 읽을 바이트가 줄어 디코드가 빨라질 여지가 생겨요."},
    {"to":"ai-llm/tensor-parallelism","kind":"contrasts","reason":"모델이 GPU 한 장에 안 들어갈 때, 양자화는 모델을 작게 만들고 텐서 병렬화는 모델을 여러 장에 나눠 담아요."}
  ],
  "sources": [
    {"title":"LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale (Dettmers et al., 2022), Abstract","url":"https://arxiv.org/abs/2208.07339","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers (Frantar et al., 2022), Abstract","url":"https://arxiv.org/abs/2210.17323","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"AWQ: Activation-aware Weight Quantization for LLM Compression and Acceleration (Lin et al., 2023), Abstract","url":"https://arxiv.org/abs/2306.00978","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Efficient Memory Management for Large Language Model Serving with PagedAttention (Kwon et al., SOSP 2023), Table 1","url":"https://arxiv.org/abs/2309.06180","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Quantization (supported formats)","url":"https://docs.vllm.ai/en/latest/features/quantization/","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"},
    {"title":"struct — Format characters ('e', IEEE 754 binary16) — Python documentation","url":"https://docs.python.org/3/library/struct.html#format-characters","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"},
    {"title":"Built-in Functions — round() (ties go to the even choice) — Python documentation","url":"https://docs.python.org/3/library/functions.html#round","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

24 GB짜리 GPU에 13B 모델을 올릴 수 있을까요? 13B 모델의 FP16 가중치만 26 GB예요(Kwon 외 표 1). 아예 안 들어가요. A100 40GB 한 장에 올려도 KV 캐시에 쓸 자리가 12 GB밖에 안 남고요. 게다가 디코드는 순전파마다 가중치 전체를 읽느라 느려요.

**양자화(quantization)**는 값 하나를 16비트 대신 8비트나 4비트로 담아서 이 두 문제를 함께 줄여요. LLM.int8() 논문(Dettmers 외, 2022)은 추론에 필요한 메모리를 절반으로 줄이면서 성능을 유지했다고 보고해요.

## 이름부터 알고 가요

- **비트 폭(bit-width)**: 값 하나를 담는 비트 수예요. FP16은 16, INT8은 8, INT4는 4예요.
- **스케일(scale)**: 실수를 정수 격자에 맞추는 배율이에요. 저장할 때 나누고, 쓸 때 곱해요.
- **absmax(절댓값 최대) 대칭 양자화**: 묶음 안에서 가장 큰 절댓값이 정수 범위의 끝(INT8이면 127)에 오도록 스케일을 정하는 방법이에요.
- **가중치 전용(weight-only, 예: W4A16)**: 가중치만 4비트로 담고 계산은 16비트로 하는 방식이에요. W는 가중치(weight), A는 활성값(activation)의 비트 수예요.
- **사후 양자화(Post-Training Quantization, PTQ)**: 학습이 끝난 모델을 다시 학습하지 않고 양자화하는 거예요. GPTQ와 AWQ가 이 방식이에요.
- **이상치(outlier)**: 다른 값보다 훨씬 큰 값이에요. 양자화를 어렵게 만드는 주범이에요.

비유하면 눈금이 촘촘한 자를 눈금 몇 개짜리 자로 바꾸는 거예요. 자는 가벼워지지만, 눈금 사이 값은 가까운 눈금으로 반올림돼요.

## 한 칸씩 따라가 봐요

처음엔 가중치 5개가 있어요. 사건은 "적은 비트로 담았다가 다시 꺼내 쓰기"이고, 규칙은 이래요. 스케일 = 최대 절댓값 ÷ 정수 끝값(8비트 127, 4비트 7), 저장값 = 반올림(값 ÷ 스케일), 복원값 = 저장값 × 스케일. 같은 일을 이상치가 하나 섞인 묶음에도 해 봐요.

::: sketch
```json
{"caption": "가중치 5개를 16 → 8 → 4비트로 담았다 꺼낼 때의 오차, 그리고 이상치 하나가 망치는 모습", "kind": "frames", "width": 800, "height": 470, "frames": [{"title": "원래 값", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "가중치 5개 (원래 값)", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "이걸 더 적은 비트로 담아 볼게요", "size": 20}, {"id": "zero", "type": "line", "x": 300, "y": 80, "x2": 300, "y2": 336, "tone": "gray"}, {"id": "nm0", "type": "text", "x": 24, "y": 104, "label": "w1", "size": 18}, {"id": "o0", "type": "box", "x": 300, "y": 88, "w": 17.4, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "0.123", "size": 18}, {"id": "nm1", "type": "text", "x": 24, "y": 156, "label": "w2", "size": 18}, {"id": "o1", "type": "box", "x": 227.4, "y": 140, "w": 72.6, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "−0.512", "size": 18}, {"id": "nm2", "type": "text", "x": 24, "y": 208, "label": "w3", "size": 18}, {"id": "o2", "type": "box", "x": 300, "y": 192, "w": 47.9, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "0.338", "size": 18}, {"id": "nm3", "type": "text", "x": 24, "y": 260, "label": "w4", "size": 18}, {"id": "o3", "type": "box", "x": 300, "y": 244, "w": 180.0, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "1.270", "size": 18}, {"id": "nm4", "type": "text", "x": 24, "y": 312, "label": "w5", "size": 18}, {"id": "o4", "type": "box", "x": 294.2, "y": 296, "w": 5.8, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "−0.041", "size": 18}, {"id": "lg", "type": "text", "x": 24, "y": 440, "label": "회색 막대: 원래 값 · 파랑 막대: 저장했다 꺼낸 값", "size": 18}], "note": "가중치 5개예요. 가장 큰 절댓값은 w4의 **1.27**이에요. 이 값들을 16비트, 8비트, 4비트로 담았다 꺼내면서 ==얼마나 달라지는지== 볼게요."}, {"title": "16비트", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "16비트(FP16)에 담았다 꺼내기", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "최대 오차 0.00047: 거의 그대로", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 17.4, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "0.123 → 0.12299", "size": 18}, {"id": "r1", "type": "box", "x": 227.4, "y": 158, "w": 72.6, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "−0.512 → −0.51221", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 47.9, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "0.338 → 0.33789", "size": 18}, {"id": "r3", "type": "box", "x": 300, "y": 262, "w": 179.9, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "1.270 → 1.26953", "size": 18}, {"id": "r4", "type": "box", "x": 294.2, "y": 314, "w": 5.8, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "−0.041 → −0.04099", "size": 18}], "note": "16비트 부동소수점(FP16)에 담았다 꺼내면 최대 오차가 **0.00047**이에요. 막대가 ==거의 겹쳐요==.", "guess": {"ask": "8비트로 담으면 1.27은 어느 정수가 될까요?", "choices": ["12", "100", "127"], "answer": ["127"]}}, {"title": "8비트", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "8비트: scale = 1.27 ÷ 127 = 0.0100", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "정수 −127~127 · 최대 오차 0.003", "tone": "blue", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 17.0, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 12 → 0.120", "size": 18}, {"id": "r1", "type": "box", "x": 227.7, "y": 158, "w": 72.3, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = −51 → −0.510", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 48.2, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 34 → 0.340", "size": 18}, {"id": "r3", "type": "box", "x": 300, "y": 262, "w": 180.0, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 127 → 1.270", "size": 18}, {"id": "r4", "type": "box", "x": 294.3, "y": 314, "w": 5.7, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "q = −4 → −0.040", "size": 18}], "note": "8비트는 정수 −127~127만 담아요. scale = 1.27 ÷ 127 = **0.0100**으로 나눠 반올림해 저장하고, 쓸 때 다시 곱해요. 최대 오차는 **0.003**이에요.", "guess": {"ask": "4비트(정수 −7~7)로 담으면 −0.041은?", "choices": ["−0.041 그대로", "0", "−7"], "answer": ["0"]}}, {"title": "4비트", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "4비트: scale = 1.27 ÷ 7 = 0.1814", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "정수 −7~7 · 최대 오차 0.058", "tone": "red", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 25.7, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 1 → 0.181", "tone": "red", "size": 18}, {"id": "r1", "type": "box", "x": 222.9, "y": 158, "w": 77.1, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = −3 → −0.544", "tone": "red", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 51.4, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 2 → 0.363", "size": 18}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 7 → 1.270", "size": 18}, {"id": "r4", "type": "box", "x": 300, "y": 314, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "q = 0 → 0.000", "tone": "red", "size": 18}], "note": "4비트는 정수 −7~7뿐이라 scale이 **0.1814**로 커요. 격자가 거칠어서 w5(−0.041)는 ==0이 돼요==. 최대 오차는 w1의 **0.058**이에요."}, {"title": "메모리", "remove": ["ft", "zero", "nm0", "o0", "r0", "tx0", "nm1", "o1", "r1", "tx1", "nm2", "o2", "r2", "tx2", "nm3", "o3", "r3", "tx3", "nm4", "o4", "r4", "tx4", "lg"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "13B 모델의 가중치 크기", "size": 20}, {"id": "mb0", "type": "text", "x": 24, "y": 130, "label": "16비트", "size": 20}, {"id": "mv0", "type": "box", "x": 140, "y": 110, "w": 480.0, "h": 40, "tone": "gray", "fill": "hachure"}, {"id": "ml0", "type": "text", "x": 632.0, "y": 130, "label": "26.0 GB", "size": 20}, {"id": "mb1", "type": "text", "x": 24, "y": 210, "label": "8비트", "size": 20}, {"id": "mv1", "type": "box", "x": 140, "y": 190, "w": 240.0, "h": 40, "tone": "blue", "fill": "hachure"}, {"id": "ml1", "type": "text", "x": 392.0, "y": 210, "label": "13.0 GB", "size": 20}, {"id": "mb2", "type": "text", "x": 24, "y": 290, "label": "4비트", "size": 20}, {"id": "mv2", "type": "box", "x": 140, "y": 270, "w": 120.0, "h": 40, "tone": "red", "fill": "hachure"}, {"id": "ml2", "type": "text", "x": 272.0, "y": 290, "label": "6.5 GB", "size": 20}, {"id": "mn", "type": "text", "x": 24, "y": 378, "label": "값 하나의 비트가 반이면 크기도 반 (scale 저장분은 뺐어요)", "size": 19}], "note": "값 하나에 드는 비트가 반이 되면 크기도 반이에요. 13B 모델의 가중치는 16비트 **26.0 GB**, 8비트 13.0 GB, 4비트 **6.5 GB**예요. 묶음마다 저장하는 scale 몫은 뺀 값이에요.", "guess": {"ask": "1.27 자리에 12.7이 끼면 8비트 scale은?", "choices": ["0.01", "0.1", "1"], "answer": ["0.1"]}}, {"title": "이상치 + 8비트", "remove": ["mb0", "mv0", "ml0", "mb1", "mv1", "ml1", "mb2", "mv2", "ml2", "mn"], "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "이상치 12.7: 8비트 scale = 0.1000", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "격자가 10배 거칠어져요 · 최대 오차 0.041", "tone": "red", "size": 20}, {"id": "zero", "type": "line", "x": 300, "y": 80, "x2": 300, "y2": 336, "tone": "gray"}, {"id": "nm0", "type": "text", "x": 24, "y": 104, "label": "w1", "size": 18}, {"id": "o0", "type": "box", "x": 300, "y": 88, "w": 4, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 4, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 1 → 0.100", "size": 18}, {"id": "nm1", "type": "text", "x": 24, "y": 156, "label": "w2", "size": 18}, {"id": "o1", "type": "box", "x": 292.7, "y": 140, "w": 7.3, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r1", "type": "box", "x": 292.9, "y": 158, "w": 7.1, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = −5 → −0.500", "size": 18}, {"id": "nm2", "type": "text", "x": 24, "y": 208, "label": "w3", "size": 18}, {"id": "o2", "type": "box", "x": 300, "y": 192, "w": 4.8, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 4.3, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 3 → 0.300", "tone": "red", "size": 18}, {"id": "nm3", "type": "text", "x": 24, "y": 260, "label": "w4", "size": 18}, {"id": "o3", "type": "box", "x": 300, "y": 244, "w": 180.0, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r3", "type": "box", "x": 300, "y": 262, "w": 180.0, "h": 14, "tone": "blue", "fill": "hachure"}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 127 → 12.700", "size": 18}, {"id": "nm4", "type": "text", "x": 24, "y": 312, "label": "w5", "size": 18}, {"id": "o4", "type": "box", "x": 296, "y": 296, "w": 4, "h": 14, "tone": "gray", "fill": "solid"}, {"id": "r4", "type": "box", "x": 300, "y": 314, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx4", "type": "text", "x": 520, "y": 312, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "lg", "type": "text", "x": 24, "y": 440, "label": "회색 막대: 원래 값 · 파랑 막대: 저장했다 꺼낸 값", "size": 18}], "note": "w4가 12.7인 ==이상치==라면 8비트 scale이 **0.1000**으로 10배 커져요. 작은 값들이 정수 몇 칸에 몰리고 w5는 0이 돼요. 최대 오차는 0.041이에요.", "guess": {"ask": "이상치가 있을 때 4비트로 담으면 0.338은?", "choices": ["0.3", "0", "1.8"], "answer": ["0"]}}, {"title": "이상치 + 4비트", "add": [{"id": "hd", "type": "text", "x": 24, "y": 40, "label": "이상치 12.7: 4비트 scale = 1.8143", "size": 20}, {"id": "ft", "type": "text", "x": 24, "y": 378, "label": "이상치 말고는 전부 0 · 최대 오차 0.512", "tone": "red", "size": 20}, {"id": "r0", "type": "box", "x": 300, "y": 106, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx0", "type": "text", "x": 520, "y": 104, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "r1", "type": "box", "x": 300, "y": 158, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx1", "type": "text", "x": 520, "y": 156, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "r2", "type": "box", "x": 300, "y": 210, "w": 4, "h": 14, "tone": "red", "fill": "hachure"}, {"id": "tx2", "type": "text", "x": 520, "y": 208, "label": "q = 0 → 0.000", "tone": "red", "size": 18}, {"id": "tx3", "type": "text", "x": 520, "y": 260, "label": "q = 7 → 12.700", "size": 18}], "note": "같은 묶음을 4비트로 담으면 scale이 **1.8143**이에요. 이상치 말고는 ==전부 0==이 돼요. w2(−0.512)의 정보가 통째로 사라져 최대 오차가 **0.512**예요."}]}
```
:::

각 줄의 회색 막대가 원래 값, 그 아래 파랑 막대가 저장했다 꺼낸 값이에요. 빨강은 오차가 0.03보다 큰 값이에요. 오른쪽 글자는 저장한 정수(q)와 복원한 값이에요.

```python
import struct

def fp16(x):                                   # 16비트 부동소수점에 담았다 꺼내기
    return struct.unpack("e", struct.pack("e", x))[0]

def absmax(xs, bits):
    qmax = 2 ** (bits - 1) - 1                 # 8비트면 127, 4비트면 7
    scale = max(abs(x) for x in xs) / qmax     # 가장 큰 절댓값이 qmax가 되게
    q = [round(x / scale) for x in xs]         # 정수로 반올림해 저장
    back = [v * scale for v in q]              # 쓸 때 다시 곱해 복원
    return scale, q, back

for name, xs in [("보통", [0.123, -0.512, 0.338, 1.27, -0.041]),
                 ("이상치", [0.123, -0.512, 0.338, 12.7, -0.041])]:
    print(f"[{name}] 16비트 최대 오차={max(abs(x - fp16(x)) for x in xs):.5f}")
    for bits in (8, 4):
        scale, q, back = absmax(xs, bits)
        err = max(abs(a - b) for a, b in zip(xs, back))
        print(f"  {bits}비트: scale={scale:.4f} q={q} 복원={[round(v, 3) for v in back]} 최대 오차={err:.3f}")

N = 13e9
for bits in (16, 8, 4):
    print(f"13B 모델 {bits}비트: {N * bits / 8 / 1e9:.1f} GB")
```

실행 결과

```text
[보통] 16비트 최대 오차=0.00047
  8비트: scale=0.0100 q=[12, -51, 34, 127, -4] 복원=[0.12, -0.51, 0.34, 1.27, -0.04] 최대 오차=0.003
  4비트: scale=0.1814 q=[1, -3, 2, 7, 0] 복원=[0.181, -0.544, 0.363, 1.27, 0.0] 최대 오차=0.058
[이상치] 16비트 최대 오차=0.00313
  8비트: scale=0.1000 q=[1, -5, 3, 127, 0] 복원=[0.1, -0.5, 0.3, 12.7, 0.0] 최대 오차=0.041
  4비트: scale=1.8143 q=[0, 0, 0, 7, 0] 복원=[0.0, 0.0, 0.0, 12.7, 0.0] 최대 오차=0.512
13B 모델 16비트: 26.0 GB
13B 모델 8비트: 13.0 GB
13B 모델 4비트: 6.5 GB
```

보통 묶음은 8비트에서 오차가 0.003 이하예요. 4비트로 가면 격자가 거칠어져 −0.041이 0이 돼요. 이상치 12.7이 끼면 스케일이 10배 커져서, 8비트에서도 −0.041이 사라지고 4비트에서는 이상치 말고 전부 0이 돼요. 13B 모델의 가중치는 8비트면 13 GB, 4비트면 6.5 GB예요(스케일 같은 부가 정보는 뺀 값).

## 왜 이렇게 돼요?

1. 정수 칸의 개수는 비트 수로 정해져요. 8비트 대칭이면 −127~127, 4비트면 −7~7이에요.
2. absmax는 그 칸들을 묶음의 가장 큰 값에 맞춰 펼쳐요. 그래서 칸 하나의 너비가 곧 스케일이에요.
3. 반올림 오차는 칸 너비의 절반을 넘지 않아요. 비트가 줄거나 최댓값이 커지면 칸이 넓어져 오차가 커져요.
4. 그래서 이상치 하나가 묶음 전체의 정밀도를 망쳐요. 묶음을 작게 나누거나 이상치를 따로 다루는 방법이 나온 이유예요.

## 이럴 땐 조심해요

- **이상치 문제와 대응**: LLM.int8()은 큰 모델에서 체계적으로 나타나는 이상치 특징을 16비트로 따로 계산하고, 나머지(99.9%가 넘는 값)만 8비트로 곱해요. AWQ는 "가중치의 1%만 보호해도 오차가 크게 준다"며, 어떤 채널이 중요한지를 가중치가 아니라 활성값 분포로 고르고 그 채널의 크기를 키워 보호해요.
- **비트를 더 줄이면**: GPTQ는 175B 모델을 GPU 약 4시간 만에 3~4비트로 줄이면서 정확도 하락이 작았다고 보고해요. 하지만 2비트나 3진수처럼 극단으로 가면 "합리적인" 정확도 수준으로 내려가요.
- **빨라진다는 보장은 없어요**: 메모리가 줄어도 속도는 그 형식을 위한 계산 커널이 있어야 올라요.
- **스케일도 메모리를 써요**: 묶음마다 스케일을 저장하니까 실제 크기는 위 계산보다 조금 커요.
- **KV 캐시도 양자화 대상이에요**: 가중치 말고 KV 캐시를 8비트 등으로 담으면 같은 메모리에 더 많은 토큰을 담아요. vLLM 문서의 지원 형식 목록에 "Quantized KV Cache"가 있어요.
- **vLLM 지원 형식(2026-12-21 문서 기준)**: AutoAWQ, BitsAndBytes, GPTQModel, LLM Compressor(FP8 W8A8, INT4 W4A16, INT8 W8A8 등), NVIDIA Model Optimizer, AMD Quark 등을 나열해요. 목록은 자주 바뀌어요.

## 스스로 확인해 봐요

::: check
이상치 하나가 묶음 전체의 양자화 오차를 키우는 이유를 스케일로 설명해 보세요.

스케일이 최대 절댓값 ÷ 정수 끝값이라서, 이상치가 스케일을 키우면 나머지 작은 값들이 정수 몇 칸에 몰리거나 0이 돼요.
:::

::: check
13B 모델을 4비트로 양자화하면 A100 40GB에서 KV 캐시에 쓸 자리는 대략 얼마나 늘어날까요?

가중치가 26 GB에서 6.5 GB로 약 19.5 GB 줄어서, 그만큼 KV 캐시 등에 쓸 수 있어요(스케일 저장분과 그 밖의 메모리는 빼고 본 어림이에요).
:::

::: check
안 보고 다시 해 보기: 값 [0.5, −1.0, 0.25]를 4비트 absmax로 담으면 저장하는 정수와 복원값은 무엇일까요?

스케일은 1.0 ÷ 7 ≈ 0.1429예요. 0.5 ÷ 0.1429 = 3.5, −1.0 ÷ 0.1429 = −7, 0.25 ÷ 0.1429 = 1.75라서 반올림하면 [4, −7, 2]이고, 복원값은 약 [0.571, −1.0, 0.286]이에요. 파이썬의 round()는 딱 절반(3.5)이면 짝수 쪽(4)으로 반올림해요.
:::
