---
{
  "title": "텐서 병렬화",
  "titleEn": "Tensor Parallelism (Megatron-style intra-layer model parallelism)",
  "summary": "층 안의 가중치 행렬을 열·행으로 쪼개 여러 GPU가 나눠 계산하고, 층마다 한두 번 더해 맞춰요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["llm","serving","parallelism"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"ai-llm/matrix-tensor","kind":"builds_on","reason":"행렬 곱을 열 묶음이나 행 묶음으로 나눠 계산해도, 이어 붙이거나 더하면 원래 곱과 같아요. 텐서 병렬화는 행렬 곱의 이 성질 하나에 기대요."},
    {"to":"ai-llm/multi-head-attention","kind":"builds_on","reason":"멀티헤드 어텐션의 헤드들은 서로 따로 계산돼요. 그래서 텐서 병렬화가 헤드 묶음을 GPU마다 하나씩 맡기면 어텐션 안에서는 통신이 필요 없고, 헤드 수가 GPU 수로 나누어떨어져야 해요."},
    {"to":"algorithms/divide-and-conquer","kind":"related","reason":"큰 곱셈을 조각으로 나눠 따로 풀고 마지막에 합친다는 점에서 텐서 병렬화는 분할 정복과 같아요. 합치는 단계가 GPU 사이 all-reduce라는 통신이라 비싸다는 점이 달라요."},
    {"to":"ai-llm/quantization","kind":"contrasts","reason":"모델이 GPU 한 장에 안 들어갈 때, 텐서 병렬화는 그대로의 정밀도로 여러 장에 나눠 담고, 양자화는 정밀도를 낮춰 한 장에 맞춰요."},
    {"to":"ai-llm/neocloud","kind":"related","reason":"텐서 병렬화는 층마다 GPU끼리 all-reduce를 주고받아서 GPU 사이 연결 속도가 중요해요. 네오클라우드가 GPU를 빌려줄 때 빠른 연결을 앞세우는 까닭이에요."}
  ],
  "sources": [
    {"title":"Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism (Shoeybi et al., 2019), §3","url":"https://arxiv.org/abs/1909.08053","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Efficient Memory Management for Large Language Model Serving with PagedAttention (Kwon et al., SOSP 2023), §4.6","url":"https://arxiv.org/abs/2309.06180","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Parallelism and Scaling","url":"https://docs.vllm.ai/en/latest/serving/parallelism_scaling.html","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Optimization and Tuning (Preemption)","url":"https://docs.vllm.ai/en/latest/configuration/optimization/","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

모델이 GPU 한 장의 메모리보다 크면 어떻게 할까요? 올릴 수조차 없어요. Kwon 외(2023) 표 1의 OPT-66B는 가중치만 132 GB라 A100 4장에, OPT-175B는 346 GB라 A100-80GB 8장에 나눠 올렸어요.

모델을 나누는 방법 중 **텐서 병렬화(tensor parallelism)**는 층 하나 안의 큰 행렬을 GPU 여러 장이 조각씩 맡는 방법이에요. Megatron-LM(Shoeybi 외, 2019)이 Transformer에 맞게 나누는 법을 보였고, vLLM도 이 방식을 써요(Kwon 외 4.6절).

## 이름부터 알고 가요

- **텐서 병렬화**: 한 층의 가중치 행렬을 여러 GPU에 나눠 담고 계산하는 거예요. 층 안(intra-layer) 병렬화예요.
- **파이프라인 병렬화(pipeline parallelism)**: 층들을 묶음으로 나눠 GPU마다 다른 층을 맡기는 거예요. 층 사이(inter-layer) 병렬화예요.
- **열 병렬(column parallel) / 행 병렬(row parallel)**: 가중치 행렬을 세로줄(열) 묶음 / 가로줄(행) 묶음으로 나누는 거예요.
- **all-reduce**: 모든 GPU의 값을 더해서, 그 합을 모든 GPU가 똑같이 갖게 하는 통신이에요.
- **SPMD(Single Program Multiple Data)**: 모든 GPU가 같은 프로그램을 자기 몫의 데이터로 돌리는 실행 방식이에요.

비유하면 두꺼운 장부 정리를 둘이 나눠 하는 거예요. 한 사람은 앞쪽 열을, 다른 사람은 뒤쪽 열을 맡아 계산하고, 마지막에 합계만 맞춰 보는 거죠.

## 한 칸씩 따라가 봐요

Transformer의 피드포워드는 Y = ReLU(X·A), Z = Y·B, 곱이 두 번이에요. 여기서 X는 토큰 하나의 벡터, A와 B는 가중치 행렬이에요. Megatron-LM 3절의 핵심은 **A는 열로, B는 행으로** 나누는 거예요. 각 GPU가 끝까지 계산한 뒤 마지막에 한 번만 더해요(all-reduce). 처음엔 토큰 하나(차원 4)와 두 가중치가 있어요. 활성화 함수는 손으로 따라가기 쉬운 ReLU를 썼어요(Megatron-LM은 ReLU와 비슷하지만 매끄러운 GeLU 함수를 써요).

::: sketch
```json
{"caption": "피드포워드 곱 Z = ReLU(X·A)·B를 GPU 두 장에 나눠 계산하고, all-reduce 한 번으로 합쳐요", "kind": "frames", "width": 900, "height": 480, "frames": [{"title": "GPU 한 장", "add": [{"id": "t1", "type": "text", "x": 24, "y": 40, "label": "GPU 한 장: Z = ReLU(X·A)·B", "size": 20}, {"id": "xL", "type": "text", "x": 24, "y": 94, "label": "X", "size": 18}, {"id": "x00", "type": "box", "x": 24, "y": 110, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "x01", "type": "box", "x": 64, "y": 110, "w": 40, "h": 30, "label": "−2", "size": 18}, {"id": "x02", "type": "box", "x": 104, "y": 110, "w": 40, "h": 30, "label": "0.5", "size": 18}, {"id": "x03", "type": "box", "x": 144, "y": 110, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "aL", "type": "text", "x": 240, "y": 94, "label": "A", "size": 18}, {"id": "a00", "type": "box", "x": 240, "y": 110, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a01", "type": "box", "x": 280, "y": 110, "w": 40, "h": 30, "label": "−1", "size": 18}, {"id": "a02", "type": "box", "x": 320, "y": 110, "w": 40, "h": 30, "label": "0", "size": 18}, {"id": "a03", "type": "box", "x": 360, "y": 110, "w": 40, "h": 30, "label": "2", "size": 18}, {"id": "a10", "type": "box", "x": 240, "y": 140, "w": 40, "h": 30, "label": "0", "size": 18}, {"id": "a11", "type": "box", "x": 280, "y": 140, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a12", "type": "box", "x": 320, "y": 140, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a13", "type": "box", "x": 360, "y": 140, "w": 40, "h": 30, "label": "−1", "size": 18}, {"id": "a20", "type": "box", "x": 240, "y": 170, "w": 40, "h": 30, "label": "2", "size": 18}, {"id": "a21", "type": "box", "x": 280, "y": 170, "w": 40, "h": 30, "label": "0", "size": 18}, {"id": "a22", "type": "box", "x": 320, "y": 170, "w": 40, "h": 30, "label": "−1", "size": 18}, {"id": "a23", "type": "box", "x": 360, "y": 170, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a30", "type": "box", "x": 240, "y": 200, "w": 40, "h": 30, "label": "−1", "size": 18}, {"id": "a31", "type": "box", "x": 280, "y": 200, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a32", "type": "box", "x": 320, "y": 200, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a33", "type": "box", "x": 360, "y": 200, "w": 40, "h": 30, "label": "0", "size": 18}, {"id": "bL", "type": "text", "x": 440, "y": 94, "label": "B", "size": 18}, {"id": "b00", "type": "box", "x": 440, "y": 110, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "b01", "type": "box", "x": 480, "y": 110, "w": 40, "h": 30, "label": "0", "size": 18}, {"id": "b10", "type": "box", "x": 440, "y": 140, "w": 40, "h": 30, "label": "0", "size": 18}, {"id": "b11", "type": "box", "x": 480, "y": 140, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "b20", "type": "box", "x": 440, "y": 170, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "b21", "type": "box", "x": 480, "y": 170, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "b30", "type": "box", "x": 440, "y": 200, "w": 40, "h": 30, "label": "−1", "size": 18}, {"id": "b31", "type": "box", "x": 480, "y": 200, "w": 40, "h": 30, "label": "2", "size": 18}, {"id": "o1", "type": "text", "x": 24, "y": 300, "label": "X·A = [1, −2, −1.5, 4.5]", "size": 19}, {"id": "o2", "type": "text", "x": 24, "y": 340, "label": "ReLU → [1, 0, 0, 4.5]", "size": 19}, {"id": "o3", "type": "text", "x": 24, "y": 380, "label": "× B = [−3.5, 9.0]", "tone": "red", "size": 21}], "note": "피드포워드는 곱이 두 번이에요. X·A = [1, −2, −1.5, 4.5], ReLU로 음수를 0으로 만들고, B와 곱하면 **[−3.5, 9.0]**이에요. 이걸 GPU 두 장으로 똑같이 만들어 볼게요."}, {"title": "나누기", "remove": ["t1", "xL", "x00", "x01", "x02", "x03", "aL", "a00", "a01", "a02", "a03", "a10", "a11", "a12", "a13", "a20", "a21", "a22", "a23", "a30", "a31", "a32", "a33", "bL", "b00", "b01", "b10", "b11", "b20", "b21", "b30", "b31", "o1", "o2", "o3"], "add": [{"id": "pan0", "type": "box", "x": 24, "y": 56, "w": 416, "h": 340, "tone": "blue"}, {"id": "pt0", "type": "text", "x": 38, "y": 80, "label": "GPU 0", "tone": "blue", "size": 20}, {"id": "pan1", "type": "box", "x": 460, "y": 56, "w": 416, "h": 340, "tone": "red"}, {"id": "pt1", "type": "text", "x": 474, "y": 80, "label": "GPU 1", "tone": "red", "size": 20}, {"id": "x0L", "type": "text", "x": 38, "y": 114, "label": "X", "size": 18}, {"id": "x000", "type": "box", "x": 38, "y": 130, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "x001", "type": "box", "x": 78, "y": 130, "w": 40, "h": 30, "label": "−2", "size": 18}, {"id": "x002", "type": "box", "x": 118, "y": 130, "w": 40, "h": 30, "label": "0.5", "size": 18}, {"id": "x003", "type": "box", "x": 158, "y": 130, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a0L", "type": "text", "x": 220, "y": 114, "label": "A 열 0–1", "size": 18}, {"id": "a000", "type": "box", "x": 220, "y": 130, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a001", "type": "box", "x": 260, "y": 130, "w": 40, "h": 30, "label": "−1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a010", "type": "box", "x": 220, "y": 160, "w": 40, "h": 30, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a011", "type": "box", "x": 260, "y": 160, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a020", "type": "box", "x": 220, "y": 190, "w": 40, "h": 30, "label": "2", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a021", "type": "box", "x": 260, "y": 190, "w": 40, "h": 30, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a030", "type": "box", "x": 220, "y": 220, "w": 40, "h": 30, "label": "−1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a031", "type": "box", "x": 260, "y": 220, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b0L", "type": "text", "x": 314, "y": 208, "label": "B 행 0–1", "size": 18}, {"id": "b000", "type": "box", "x": 324, "y": 130, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b001", "type": "box", "x": 364, "y": 130, "w": 40, "h": 30, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b010", "type": "box", "x": 324, "y": 160, "w": 40, "h": 30, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "b011", "type": "box", "x": 364, "y": 160, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "x1L", "type": "text", "x": 474, "y": 114, "label": "X", "size": 18}, {"id": "x100", "type": "box", "x": 474, "y": 130, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "x101", "type": "box", "x": 514, "y": 130, "w": 40, "h": 30, "label": "−2", "size": 18}, {"id": "x102", "type": "box", "x": 554, "y": 130, "w": 40, "h": 30, "label": "0.5", "size": 18}, {"id": "x103", "type": "box", "x": 594, "y": 130, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a1L", "type": "text", "x": 656, "y": 114, "label": "A 열 2–3", "size": 18}, {"id": "a100", "type": "box", "x": 656, "y": 130, "w": 40, "h": 30, "label": "0", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a101", "type": "box", "x": 696, "y": 130, "w": 40, "h": 30, "label": "2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a110", "type": "box", "x": 656, "y": 160, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a111", "type": "box", "x": 696, "y": 160, "w": 40, "h": 30, "label": "−1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a120", "type": "box", "x": 656, "y": 190, "w": 40, "h": 30, "label": "−1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a121", "type": "box", "x": 696, "y": 190, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a130", "type": "box", "x": 656, "y": 220, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a131", "type": "box", "x": 696, "y": 220, "w": 40, "h": 30, "label": "0", "tone": "red", "fill": "hachure", "size": 18}, {"id": "b1L", "type": "text", "x": 750, "y": 208, "label": "B 행 2–3", "size": 18}, {"id": "b100", "type": "box", "x": 760, "y": 130, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "b101", "type": "box", "x": 800, "y": 130, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "b110", "type": "box", "x": 760, "y": 160, "w": 40, "h": 30, "label": "−1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "b111", "type": "box", "x": 800, "y": 160, "w": 40, "h": 30, "label": "2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "X는 두 장에 똑같이 복사, A는 열로, B는 행으로 나눠요", "size": 19}], "note": "Megatron-LM의 방법이에요. **A는 열로**, **B는 행으로** 나눠요. GPU 0은 A의 열 0–1과 B의 행 0–1을, GPU 1은 나머지를 맡아요. X는 두 장 모두 ==통째로== 가져요.", "guess": {"ask": "GPU 0이 계산하는 X·A의 앞 두 칸은?", "choices": ["[1, −2]", "[−1.5, 4.5]", "[1, 0]"], "answer": ["[1, −2]"]}}, {"title": "X·A 조각", "add": [{"id": "c00", "type": "text", "x": 38, "y": 290, "label": "X·A 조각 = [1, −2]", "tone": "red", "size": 19}, {"id": "c10", "type": "text", "x": 474, "y": 290, "label": "X·A 조각 = [−1.5, 4.5]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "각자 X·A 일부 열을 완성해요 (통신 없음)", "size": 19}], "note": "각 GPU가 X·A의 일부 열을 ==완성된 값==으로 계산해요. GPU 0은 **[1, −2]**, GPU 1은 [−1.5, 4.5]예요. 붙이면 한 장의 X·A와 같아요."}, {"title": "ReLU", "add": [{"id": "c00", "type": "text", "x": 38, "y": 290, "label": "X·A 조각 = [1, −2]", "size": 19}, {"id": "c01", "type": "text", "x": 38, "y": 324, "label": "ReLU → [1, 0]", "tone": "red", "size": 19}, {"id": "c10", "type": "text", "x": 474, "y": 290, "label": "X·A 조각 = [−1.5, 4.5]", "size": 19}, {"id": "c11", "type": "text", "x": 474, "y": 324, "label": "ReLU → [0, 4.5]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "ReLU는 값마다 따로라서 각자 해도 돼요", "size": 19}], "note": "ReLU는 값 하나하나에 따로 적용돼요. 그래서 각자 해도 결과가 같아요. GPU 0은 [1, 0], GPU 1은 [0, 4.5]예요. 아직 ==통신이 한 번도 없어요==."}, {"title": "B와 곱하기", "add": [{"id": "c01", "type": "text", "x": 38, "y": 324, "label": "ReLU → [1, 0]", "size": 19}, {"id": "c02", "type": "text", "x": 38, "y": 358, "label": "× B 조각 = [1, 0]", "tone": "red", "size": 19}, {"id": "c11", "type": "text", "x": 474, "y": 324, "label": "ReLU → [0, 4.5]", "size": 19}, {"id": "c12", "type": "text", "x": 474, "y": 358, "label": "× B 조각 = [−4.5, 9]", "tone": "red", "size": 19}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "B의 자기 행과 곱하면 둘 다 '부분합'이에요", "size": 19}], "note": "각자 B의 자기 행과 곱하면 GPU 0은 [1, 0], GPU 1은 **[−4.5, 9]**예요. 둘 다 최종 답의 ==부분합==이에요.", "guess": {"ask": "두 GPU의 부분합을 더하면?", "choices": ["[−3.5, 9.0]", "[−3.0, 10.5]", "[1, 0]"], "answer": ["[−3.5, 9.0]"]}}, {"title": "all-reduce", "add": [{"id": "c02", "type": "text", "x": 38, "y": 358, "label": "× B 조각 = [1, 0]", "size": 19}, {"id": "c12", "type": "text", "x": 474, "y": 358, "label": "× B 조각 = [−4.5, 9]", "size": 19}, {"id": "ar0", "type": "arrow", "x": 330, "y": 410, "x2": 436, "y2": 410, "tone": "blue"}, {"id": "ar1", "type": "arrow", "x": 570, "y": 410, "x2": 464, "y2": 410, "tone": "red"}, {"id": "ft", "type": "text", "x": 24, "y": 440, "label": "all-reduce: [1, 0] + [−4.5, 9] = [−3.5, 9.0] = 한 장과 같아요", "tone": "red", "size": 19}], "note": "all-reduce로 두 부분합을 더하면 **[−3.5, 9.0]**, 한 장과 똑같아요. 통신은 이 ==한 번==뿐이에요.", "guess": {"ask": "A를 행으로 나누고 ReLU를 각자 먼저 하면?", "choices": ["결과가 같아요", "결과가 달라져요"], "answer": ["결과가 달라져요"]}}, {"title": "잘못 나누면", "remove": ["x002", "x003", "a020", "a021", "a030", "a031", "b0L", "b000", "b001", "b010", "b011", "x102", "x103", "a120", "a121", "a130", "a131", "b1L", "b100", "b101", "b110", "b111", "c02", "c12", "ar0", "ar1", "ft"], "add": [{"id": "x0L", "type": "text", "x": 38, "y": 114, "label": "X 0–1칸", "size": 18}, {"id": "a0L", "type": "text", "x": 144, "y": 114, "label": "A 행 0–1", "size": 18}, {"id": "a000", "type": "box", "x": 144, "y": 130, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a001", "type": "box", "x": 184, "y": 130, "w": 40, "h": 30, "label": "−1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a002", "type": "box", "x": 224, "y": 130, "w": 40, "h": 30, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a003", "type": "box", "x": 264, "y": 130, "w": 40, "h": 30, "label": "2", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a010", "type": "box", "x": 144, "y": 160, "w": 40, "h": 30, "label": "0", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a011", "type": "box", "x": 184, "y": 160, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a012", "type": "box", "x": 224, "y": 160, "w": 40, "h": 30, "label": "1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "a013", "type": "box", "x": 264, "y": 160, "w": 40, "h": 30, "label": "−1", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "c00", "type": "text", "x": 38, "y": 250, "label": "부분합 [1, −3, −2, 4]", "size": 19}, {"id": "c01", "type": "text", "x": 38, "y": 290, "label": "ReLU → [1, 0, 0, 4]", "tone": "red", "size": 19}, {"id": "x1L", "type": "text", "x": 474, "y": 114, "label": "X 2–3칸", "size": 18}, {"id": "x100", "type": "box", "x": 474, "y": 130, "w": 40, "h": 30, "label": "0.5", "size": 18}, {"id": "x101", "type": "box", "x": 514, "y": 130, "w": 40, "h": 30, "label": "1", "size": 18}, {"id": "a1L", "type": "text", "x": 580, "y": 114, "label": "A 행 2–3", "size": 18}, {"id": "a100", "type": "box", "x": 580, "y": 130, "w": 40, "h": 30, "label": "2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a101", "type": "box", "x": 620, "y": 130, "w": 40, "h": 30, "label": "0", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a102", "type": "box", "x": 660, "y": 130, "w": 40, "h": 30, "label": "−1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a103", "type": "box", "x": 700, "y": 130, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a110", "type": "box", "x": 580, "y": 160, "w": 40, "h": 30, "label": "−1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a111", "type": "box", "x": 620, "y": 160, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a112", "type": "box", "x": 660, "y": 160, "w": 40, "h": 30, "label": "1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "a113", "type": "box", "x": 700, "y": 160, "w": 40, "h": 30, "label": "0", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c10", "type": "text", "x": 474, "y": 250, "label": "부분합 [0, 1, 0.5, 0.5]", "size": 19}, {"id": "c11", "type": "text", "x": 474, "y": 290, "label": "ReLU → [0, 1, 0.5, 0.5]", "tone": "red", "size": 19}, {"id": "c2", "type": "text", "x": 24, "y": 420, "label": "더한 뒤 × B = [−3.0, 10.5] ≠ [−3.5, 9.0]", "tone": "red", "size": 20}], "note": "A를 행으로 나누면 각자 가진 건 X·A의 ==부분합==이에요. 이걸 더하기 전에 ReLU를 하면 GPU 0의 −3, −2와 GPU 1의 1, 0.5가 따로 잘려서 결과가 **[−3.0, 10.5]**로 틀려요. 그래서 행으로 나누면 ReLU 전에 한 번 더 모아야 해요."}]}
```
:::

파랑은 GPU 0이, 빨강은 GPU 1이 맡은 조각이에요. 아래 줄은 각 GPU가 계산한 중간값이에요.

```python
def matmul(A, B):
    return [[sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]

def relu(M):
    return [[max(0.0, v) for v in row] for row in M]

def cols(M, a, b):
    return [row[a:b] for row in M]

X = [[1.0, -2.0, 0.5, 1.0]]
A = [[1, -1, 0, 2], [0, 1, 1, -1], [2, 0, -1, 1], [-1, 1, 1, 0]]
Bw = [[1, 0], [0, 1], [1, 1], [-1, 2]]

full = matmul(relu(matmul(X, A)), Bw)           # GPU 한 장이면

part0 = matmul(relu(matmul(X, cols(A, 0, 2))), Bw[0:2])   # GPU 0: A의 열 0-1, Bw의 행 0-1
part1 = matmul(relu(matmul(X, cols(A, 2, 4))), Bw[2:4])   # GPU 1: A의 열 2-3, Bw의 행 2-3
allreduce = [[a + b for a, b in zip(part0[0], part1[0])]]
print("한 장:", full, "/ 두 장 + all-reduce:", allreduce)

X0, X1 = cols(X, 0, 2), cols(X, 2, 4)           # 잘못된 나누기: A를 행으로
wrong = matmul([[a + b for a, b in zip(relu(matmul(X0, A[0:2]))[0], relu(matmul(X1, A[2:4]))[0])]], Bw)
print("ReLU를 각자 먼저 하면:", wrong)
```

실행 결과

```text
한 장: [[-3.5, 9.0]] / 두 장 + all-reduce: [[-3.5, 9.0]]
ReLU를 각자 먼저 하면: [[-3.0, 10.5]]
```

어텐션도 같은 방식이에요. Q, K, V를 만드는 곱을 열로 나눠 헤드 묶음마다 한 GPU에 맡기면 어텐션 계산 자체에는 통신이 없고, 출력 선형층을 행으로 나눠 한 번 더해요. 그래서 Transformer 층 하나의 순전파는 all-reduce 두 번으로 끝나요(Megatron-LM 3절).

## 왜 이렇게 돼요?

1. A를 열로 나누면 각 GPU는 X·A의 일부 열을 **완성된 값**으로 가져요. X 전체와 A의 그 열만 있으면 계산이 끝나니까요.
2. ReLU 같은 활성화 함수는 값마다 따로 적용돼요. 그래서 완성된 값이면 각자 적용해도 돼요.
3. 다음 곱 Y·B는 Y의 각 칸이 B의 같은 번호 행과 곱해져 더해지는 꼴이에요. 그래서 Y의 열 묶음과 B의 행 묶음을 짝지어 곱하면, 결과는 전체 합을 나눠 가진 부분합이 돼요.
4. 부분합은 더하기만 하면 되니까 all-reduce 한 번으로 끝나요. 반대로 A를 행으로 나누면 X·A부터 부분합이라, 비선형 활성화 전에 한 번 더 모아야 해요(Megatron-LM 식 2).

## 이럴 땐 조심해요

- **헤드 수가 나누어떨어져야 해요**: vLLM 문서는 어텐션 헤드 수가 텐서 병렬 크기로 나누어떨어져야 하며, 헤드 32개인 모델은 GPU 3장에 텐서 병렬로 나눌 수 없다고 예를 들어요. 그럴 때는 파이프라인 병렬 3을 시도해 보라고 안내해요.
- **통신 비용**: 층마다 all-reduce가 있어서 GPU 사이 연결이 느리면 이득이 줄어요. vLLM 문서는 NVLink(GPU끼리 직접 잇는 고속 연결)가 없는 GPU에서는 텐서 병렬과 파이프라인 병렬을 목표 동시 요청 수에서 비교해 보라고 해요. 여러 노드면 노드 안은 텐서 병렬, 노드 사이는 파이프라인 병렬로 나누는 걸 기본 안내로 둬요(예: 노드 2대 × GPU 8장이면 `tensor_parallel_size=8`, `pipeline_parallel_size=2`).
- **KV 캐시도 나뉘어요**: Kwon 외 4.6절에 따르면 모든 GPU가 같은 토큰 위치를 처리하니까 vLLM은 블록 표 하나를 공유하고, 각 GPU는 자기 헤드 몫의 KV만 담아요. vLLM 문서는 선점이 잦을 때 텐서 병렬 크기를 키우면 GPU마다 KV 캐시 자리가 늘지만 동기화 부담이 커질 수 있다고 적어요.
- **설정 이름은 바뀔 수 있어요**: 위 옵션 이름과 안내는 2026-12-21 vLLM 문서 기준이에요.

## 스스로 확인해 봐요

::: check
피드포워드의 첫 행렬 A를 열이 아니라 행으로 나누면 왜 통신이 한 번 더 필요해질까요?

행으로 나누면 각 GPU의 X·A가 부분합이라서, 비선형 활성화 전에 모두 더해야 해요. 열로 나누면 각 GPU가 일부 열의 완성값을 가져서 활성화를 각자 할 수 있어요.
:::

::: check
헤드 40개 모델을 GPU 8장에 텐서 병렬로 나누면 GPU 하나가 맡는 헤드 수와 KV 캐시 몫은 얼마일까요?

40 ÷ 8 = 5개 헤드를 맡고, KV 캐시도 그 5개 헤드 몫, 곧 전체의 1/8만 담아요.
:::

::: check
안 보고 다시 계산해 보기: 위 예에서 GPU 1이 all-reduce 직전에 가진 부분합을 손으로 구해 보세요.

X·A의 열 2–3은 [−1.5, 4.5], ReLU를 하면 [0, 4.5]예요. B의 행 2–3인 [[1, 1], [−1, 2]]와 곱하면 [0 × 1 + 4.5 × (−1), 0 × 1 + 4.5 × 2] = [−4.5, 9]예요.
:::
