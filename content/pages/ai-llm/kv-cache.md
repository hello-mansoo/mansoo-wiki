---
{
  "title": "KV 캐시",
  "titleEn": "KV Cache",
  "summary": "이미 읽은 토큰의 키·값을 저장해 두고, 새 토큰 몫만 계산해 뒤에 붙여요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["llm","inference","memory"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"ai-llm/self-attention","kind":"builds_on","reason":"새 토큰의 출력은 새 질의 하나와 지금까지 모든 토큰의 키·값으로 계산돼요. 그래서 저장할 대상이 질의가 아니라 키와 값이에요."},
    {"to":"ai-llm/causal-mask","kind":"builds_on","reason":"인과 마스크 때문에 앞 토큰의 표현은 뒤에 토큰이 붙어도 바뀌지 않아요. 바뀌지 않으니 한 번 계산한 키·값을 다시 써도 결과가 같아요."},
    {"to":"ai-llm/prefill-decode","kind":"then","reason":"프롬프트의 키·값을 한꺼번에 채우는 단계가 프리필, 한 칸씩 붙이는 단계가 디코드예요. 두 단계의 비용 구조가 다음 페이지 주제예요."},
    {"to":"ai-llm/vllm-pagedattention","kind":"then","reason":"토큰마다 수백 KB씩 늘어나는 이 캐시를 GPU 메모리에 어떻게 낭비 없이 담을지가 PagedAttention이 푸는 문제예요."},
    {"to":"algorithms/memoization-tabulation","kind":"related","reason":"같은 입력의 계산 결과를 저장해 다시 계산하지 않는다는 점에서 메모이제이션과 같아요. 다른 점은 KV 캐시가 위치 순서대로 뒤에만 붙는 목록이라는 거예요."}
  ],
  "sources": [
    {"title":"Efficient Memory Management for Large Language Model Serving with PagedAttention (Kwon et al., SOSP 2023), §2.2, §3","url":"https://arxiv.org/abs/2309.06180","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"OPT: Open Pre-trained Transformer Language Models (Zhang et al., 2022), Table 1","url":"https://arxiv.org/abs/2205.01068","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"Language Models are Few-Shot Learners (Brown et al., 2020), Table 2.1","url":"https://arxiv.org/abs/2005.14165","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints (Ainslie et al., 2023), Abstract","url":"https://arxiv.org/abs/2305.13245","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Engine Arguments (--kv-cache-dtype)","url":"https://docs.vllm.ai/en/latest/configuration/engine_args/","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

토큰 1000개짜리 질문 뒤에 답을 1000토큰 쓰려면, 같은 계산을 몇 번이나 되풀이하게 될까요?

자기회귀 생성은 토큰 하나를 만들 때마다 순전파를 한 번 해요. 그런데 순진하게 하면 순전파마다 앞 토큰 전체의 계산을 처음부터 다시 해요. 앞 토큰들은 하나도 안 바뀌었는데도요. 아래 코드로 세어 보면 위 질문의 경우 토큰 하나 몫의 키·값 계산을 약 150만 번(1,499,500번) 해요. 저장해 두고 다시 쓰면 1,999번이면 돼요.

Kwon 외(2023) 2.2절은 "기존 토큰의 키 벡터와 값 벡터를 저장해 두고 이후 토큰을 만들 때 쓰는 것"을 **KV 캐시(KV cache)**라고 불러요. 이 캐시 덕분에 매 단계 새 토큰 하나의 몫만 계산하면 돼요. 대신 캐시가 메모리를 차지하고, 이 메모리가 LLM 서빙의 가장 큰 제약이 돼요(같은 논문 3절).

## 이름부터 알고 가요

- **질의·키·값(Query, Key, Value)**: 셀프 어텐션에서 토큰마다 만드는 세 벡터예요. 줄여서 각각 Q, K, V 글자로 적어요. 새 토큰의 질의를 모든 토큰의 키와 비교해 가중치를 정하고, 그 가중치로 값들을 섞어요.
- **KV 캐시(KV cache)**: 층마다, 헤드마다 지금까지 토큰들의 키와 값을 순서대로 쌓아 둔 저장소예요.
- **층(layer)·헤드(head)·헤드 차원(head dimension)**: 모델의 층 수, 층마다 있는 어텐션 헤드 수, 헤드 하나가 다루는 벡터의 길이예요.
- **값 하나의 바이트 수**: 숫자 하나를 저장하는 크기예요. 16비트 부동소수점(FP16)이면 2바이트예요.
- **토큰당 KV 크기**: 2 × 층 수 × 헤드 수 × 헤드 차원 × 바이트 수예요. 앞의 2는 키와 값 두 벌이라는 뜻이에요.

비유하면 **회의록 바인더**예요. 회의에 새 사람이 들어올 때마다 지금까지 말한 사람 전원을 다시 불러 인터뷰하는 대신, 한 번 적은 발언 카드(키·값)를 바인더에 꽂아 두고 새 사람 것만 한 장 더 꽂아요. 이미 꽂힌 카드는 뒤에 누가 와도 바뀌지 않아요.

## 처음엔 이렇게 생겼어요

손으로 따라갈 수 있게 층 1개, 헤드 1개, 차원 2짜리 장난감 모델을 써요. 토큰 벡터 다섯 개와 가중치 행렬 세 개(질의용·키용·값용)는 아래 코드에 그대로 있어요.

- 프롬프트: 토큰 3개(x1, x2, x3)
- 그 뒤에 처리할 토큰: 2개(x4, x5)
- KV 캐시: 비어 있어요(키 목록도 값 목록도 빈 목록)
- 키·값 계산 횟수: 캐시 있는 쪽 0번, 캐시 없는 쪽 0번

## 한 칸씩 따라가 봐요

규칙은 두 줄이에요. **매 단계, 캐시에 아직 없는 토큰의 키·값만 계산해 캐시 뒤에 붙여요. 그다음 가장 최근 토큰의 질의로 캐시 전체에 어텐션해요.**

::: sketch
```json
{"caption": "캐시가 없으면 키·값을 매번 다시, 캐시가 있으면 새 토큰 몫만 계산해요", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "처음", "add": [{"id": "hn", "type": "text", "x": 24, "y": 26, "label": "캐시 없음", "size": 22}, {"id": "hc", "type": "text", "x": 340, "y": 26, "label": "캐시 있음", "size": 22}, {"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "이번 0번 · 누적 0번", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "이번 0번 · 누적 0번", "size": 18}], "note": "왼쪽은 캐시 없이, 오른쪽은 KV 캐시를 두고 같은 일을 해요. 아직 아무 토큰도 안 읽어서 키(k)·값(v) 행이 없어요.", "guess": {"ask": "프롬프트 3토큰을 처음 넣을 때 캐시 있는 쪽은 키·값을 몇 번 계산할까요?", "choices": ["0번", "1번", "3번"], "answer": ["3번"]}}, {"title": "프롬프트 x1~x3", "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "이번 3번 · 누적 3번", "tone": "red", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "이번 3번 · 누적 3번", "tone": "red", "size": 18}, {"id": "xn0", "type": "text", "x": 24, "y": 110, "label": "x1", "size": 20}, {"id": "kn0", "type": "box", "x": 66, "y": 92, "w": 64, "h": 36, "label": "k1", "tone": "red", "size": 20}, {"id": "vn0", "type": "box", "x": 138, "y": 92, "w": 64, "h": 36, "label": "v1", "tone": "red", "size": 20}, {"id": "xn1", "type": "text", "x": 24, "y": 154, "label": "x2", "size": 20}, {"id": "kn1", "type": "box", "x": 66, "y": 136, "w": 64, "h": 36, "label": "k2", "tone": "red", "size": 20}, {"id": "vn1", "type": "box", "x": 138, "y": 136, "w": 64, "h": 36, "label": "v2", "tone": "red", "size": 20}, {"id": "xn2", "type": "text", "x": 24, "y": 198, "label": "x3", "size": 20}, {"id": "kn2", "type": "box", "x": 66, "y": 180, "w": 64, "h": 36, "label": "k3", "tone": "red", "size": 20}, {"id": "vn2", "type": "box", "x": 138, "y": 180, "w": 64, "h": 36, "label": "v3", "tone": "red", "size": 20}, {"id": "qn", "type": "box", "x": 220, "y": 180, "w": 64, "h": 36, "label": "q3", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "xc0", "type": "text", "x": 340, "y": 110, "label": "x1", "size": 20}, {"id": "kc0", "type": "box", "x": 382, "y": 92, "w": 64, "h": 36, "label": "k1", "tone": "red", "size": 20}, {"id": "vc0", "type": "box", "x": 454, "y": 92, "w": 64, "h": 36, "label": "v1", "tone": "red", "size": 20}, {"id": "xc1", "type": "text", "x": 340, "y": 154, "label": "x2", "size": 20}, {"id": "kc1", "type": "box", "x": 382, "y": 136, "w": 64, "h": 36, "label": "k2", "tone": "red", "size": 20}, {"id": "vc1", "type": "box", "x": 454, "y": 136, "w": 64, "h": 36, "label": "v2", "tone": "red", "size": 20}, {"id": "xc2", "type": "text", "x": 340, "y": 198, "label": "x3", "size": 20}, {"id": "kc2", "type": "box", "x": 382, "y": 180, "w": 64, "h": 36, "label": "k3", "tone": "red", "size": 20}, {"id": "vc2", "type": "box", "x": 454, "y": 180, "w": 64, "h": 36, "label": "v3", "tone": "red", "size": 20}, {"id": "qc", "type": "box", "x": 536, "y": 180, "w": 64, "h": 36, "label": "q3", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "on", "type": "text", "x": 24, "y": 344, "label": "출력 [0.8118, 2.3554]", "size": 18}, {"id": "oc", "type": "text", "x": 340, "y": 344, "label": "출력 [0.8118, 2.3554]", "size": 18}, {"id": "same", "type": "text", "x": 24, "y": 388, "label": "두 쪽의 출력이 같아요", "tone": "blue", "size": 20}], "note": "프롬프트 3토큰을 처음 넣었어요. 저장된 게 없으니 **양쪽 다 3번** 계산해요. 그다음 마지막 토큰의 질의(**q3**, 파란 칸)로 키 3개와 비교해 값을 섞어요.", "guess": {"ask": "새 토큰(x4)이 오면 캐시 없는 쪽은 이번에 몇 번 계산할까요?", "choices": ["1번", "3번", "4번"], "answer": ["4번"]}}, {"title": "새 토큰 x4", "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "이번 4번 · 누적 7번", "tone": "red", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "이번 1번 · 누적 4번", "tone": "red", "size": 18}, {"id": "xn3", "type": "text", "x": 24, "y": 242, "label": "x4", "size": 20}, {"id": "kn3", "type": "box", "x": 66, "y": 224, "w": 64, "h": 36, "label": "k4", "tone": "red", "size": 20}, {"id": "vn3", "type": "box", "x": 138, "y": 224, "w": 64, "h": 36, "label": "v4", "tone": "red", "size": 20}, {"id": "qn", "type": "box", "x": 220, "y": 224, "w": 64, "h": 36, "label": "q4", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "kc0", "type": "box", "x": 382, "y": 92, "w": 64, "h": 36, "label": "k1", "tone": "gray", "size": 20}, {"id": "vc0", "type": "box", "x": 454, "y": 92, "w": 64, "h": 36, "label": "v1", "tone": "gray", "size": 20}, {"id": "kc1", "type": "box", "x": 382, "y": 136, "w": 64, "h": 36, "label": "k2", "tone": "gray", "size": 20}, {"id": "vc1", "type": "box", "x": 454, "y": 136, "w": 64, "h": 36, "label": "v2", "tone": "gray", "size": 20}, {"id": "kc2", "type": "box", "x": 382, "y": 180, "w": 64, "h": 36, "label": "k3", "tone": "gray", "size": 20}, {"id": "vc2", "type": "box", "x": 454, "y": 180, "w": 64, "h": 36, "label": "v3", "tone": "gray", "size": 20}, {"id": "xc3", "type": "text", "x": 340, "y": 242, "label": "x4", "size": 20}, {"id": "kc3", "type": "box", "x": 382, "y": 224, "w": 64, "h": 36, "label": "k4", "tone": "red", "size": 20}, {"id": "vc3", "type": "box", "x": 454, "y": 224, "w": 64, "h": 36, "label": "v4", "tone": "red", "size": 20}, {"id": "qc", "type": "box", "x": 536, "y": 224, "w": 64, "h": 36, "label": "q4", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "on", "type": "text", "x": 24, "y": 344, "label": "출력 [0.5003, 1.5092]", "size": 18}, {"id": "oc", "type": "text", "x": 340, "y": 344, "label": "출력 [0.5003, 1.5092]", "size": 18}], "note": "새 토큰(x4)이 왔어요. 왼쪽은 x1~x4 토큰의 키·값을 **전부 다시** 계산해요(빨강 4줄). 오른쪽은 회색 3줄을 그대로 쓰고 **k4, v4 두 줄만** 새로 계산해요. 출력은 둘 다 [0.5003, 1.5092]예요.", "guess": {"ask": "x5 토큰까지 처리한 뒤 누적 계산 수는? (없음 / 있음)", "choices": ["9 / 5", "12 / 5", "12 / 6"], "answer": ["12 / 5"]}}, {"title": "새 토큰 x5", "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "이번 5번 · 누적 12번", "tone": "red", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "이번 1번 · 누적 5번", "tone": "red", "size": 18}, {"id": "xn4", "type": "text", "x": 24, "y": 286, "label": "x5", "size": 20}, {"id": "kn4", "type": "box", "x": 66, "y": 268, "w": 64, "h": 36, "label": "k5", "tone": "red", "size": 20}, {"id": "vn4", "type": "box", "x": 138, "y": 268, "w": 64, "h": 36, "label": "v5", "tone": "red", "size": 20}, {"id": "qn", "type": "box", "x": 220, "y": 268, "w": 64, "h": 36, "label": "q5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "kc3", "type": "box", "x": 382, "y": 224, "w": 64, "h": 36, "label": "k4", "tone": "gray", "size": 20}, {"id": "vc3", "type": "box", "x": 454, "y": 224, "w": 64, "h": 36, "label": "v4", "tone": "gray", "size": 20}, {"id": "xc4", "type": "text", "x": 340, "y": 286, "label": "x5", "size": 20}, {"id": "kc4", "type": "box", "x": 382, "y": 268, "w": 64, "h": 36, "label": "k5", "tone": "red", "size": 20}, {"id": "vc4", "type": "box", "x": 454, "y": 268, "w": 64, "h": 36, "label": "v5", "tone": "red", "size": 20}, {"id": "qc", "type": "box", "x": 536, "y": 268, "w": 64, "h": 36, "label": "q5", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "on", "type": "text", "x": 24, "y": 344, "label": "출력 [1.3479, 3.3596]", "size": 18}, {"id": "oc", "type": "text", "x": 340, "y": 344, "label": "출력 [1.3479, 3.3596]", "size": 18}], "note": "x5 토큰에서도 같아요. 이번 계산은 왼쪽 **5번**, 오른쪽 **1번**이에요. 누적은 ==12번 대 5번==이고, 출력은 여전히 똑같아요."}, {"title": "정리", "remove": ["xn0", "kn0", "vn0", "xn1", "kn1", "vn1", "xn2", "kn2", "vn2", "xn3", "kn3", "vn3", "xn4", "kn4", "vn4", "qn", "qc", "on", "oc", "same"], "add": [{"id": "cntn", "type": "text", "x": 24, "y": 58, "label": "누적 12번", "size": 18}, {"id": "cntc", "type": "text", "x": 340, "y": 58, "label": "누적 5번", "size": 18}, {"id": "kc4", "type": "box", "x": 382, "y": 268, "w": 64, "h": 36, "label": "k5", "tone": "gray", "size": 20}, {"id": "vc4", "type": "box", "x": 454, "y": 268, "w": 64, "h": 36, "label": "v5", "tone": "gray", "size": 20}, {"id": "keep0", "type": "text", "x": 24, "y": 150, "label": "남겨 둔 키·값 없음", "size": 19}, {"id": "keep1", "type": "text", "x": 24, "y": 186, "label": "(다음에도 처음부터)", "size": 19}, {"id": "l1", "type": "text", "x": 24, "y": 344, "label": "프롬프트 1000토큰 뒤 순전파 1000번이면", "size": 19}, {"id": "l2", "type": "text", "x": 24, "y": 388, "label": "캐시 없음 1,499,500번 · 캐시 있음 1,999번", "tone": "blue", "size": 20}], "note": "토큰이 늘수록 차이가 커져요. 프롬프트 1000토큰 뒤에 순전파를 1000번 돌리면 캐시 없이 **1,499,500번**, 캐시로는 **1,999번**이에요. 대신 오른쪽에 남겨 둔 행들은 요청이 끝날 때까지 메모리를 차지해요."}]}
```
:::

왼쪽은 캐시 없이, 오른쪽은 캐시를 두고 같은 일을 해요. 빨간 줄은 이번 단계에 새로 계산한 키·값, 회색 줄은 저장해 둔 걸 그대로 쓴 키·값, 파란 칸은 이번에 쓰는 질의예요. 맨 위 숫자는 이번 단계와 누적 계산 횟수예요.

같은 계산을 코드로 확인해 봐요. 두 방법의 출력이 같은지, 계산 횟수가 얼마인지 출력해요.

```python
import math

X = [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0], [0.5, -1.0], [2.0, 0.5]]   # 토큰 x1~x5의 벡터
Wq = [[1.0, 0.0], [0.0, 1.0]]                                      # 질의용 가중치
Wk = [[0.5, 1.0], [1.0, 0.0]]                                      # 키용 가중치
Wv = [[1.0, 2.0], [0.0, 1.0]]                                      # 값용 가중치

def mat(x, W):
    return [sum(x[i] * W[i][j] for i in range(2)) for j in range(2)]

def attend(q, Ks, Vs):
    s = [sum(a * b for a, b in zip(q, k)) / math.sqrt(2) for k in Ks]
    m = max(s); e = [math.exp(v - m) for v in s]; z = sum(e)
    return [sum(e[i] / z * Vs[i][j] for i in range(len(Vs))) for j in range(2)]

prompt_len, steps = 3, 2
proj_nocache = proj_cache = 0
Kc, Vc = [], []                                   # KV 캐시
for t in range(prompt_len, prompt_len + steps + 1):
    Ks = [mat(x, Wk) for x in X[:t]]; Vs = [mat(x, Wv) for x in X[:t]]   # 캐시 없음: 전부 다시
    proj_nocache += t
    out_full = attend(mat(X[t - 1], Wq), Ks, Vs)
    for x in X[len(Kc):t]:                        # 캐시 있음: 아직 없는 토큰 몫만
        Kc.append(mat(x, Wk)); Vc.append(mat(x, Wv)); proj_cache += 1
    out_cache = attend(mat(X[t - 1], Wq), Kc, Vc)
    same = all(abs(a - b) < 1e-12 for a, b in zip(out_full, out_cache))
    print(f"토큰 {t}개: 출력 {[round(v, 4) for v in out_cache]} 같음={same} 캐시 길이={len(Kc)}")
print("K/V 계산 횟수 - 캐시 없음:", proj_nocache, "/ 캐시 있음:", proj_cache)

n, m = 1000, 1000                                 # 프롬프트 1000토큰 뒤에 순전파 1000번
print("긴 예 - 캐시 없음:", sum(n + i for i in range(m)), "/ 캐시 있음:", n + m - 1)
```

실행 결과

```text
토큰 3개: 출력 [0.8118, 2.3554] 같음=True 캐시 길이=3
토큰 4개: 출력 [0.5003, 1.5092] 같음=True 캐시 길이=4
토큰 5개: 출력 [1.3479, 3.3596] 같음=True 캐시 길이=5
K/V 계산 횟수 - 캐시 없음: 12 / 캐시 있음: 5
긴 예 - 캐시 없음: 1499500 / 캐시 있음: 1999
```

매 단계 "같음=True"가 나왔어요. 캐시는 결과를 바꾸지 않고 계산만 줄여요.

## 왜 이렇게 돼요?

1. 새 토큰의 출력을 만들려면 그 토큰의 질의 하나와 **지금까지 모든 토큰의 키·값**이 있어야 해요.
2. 인과 마스크 때문에 j번째 토큰의 표현은 j번째까지의 토큰만 보고 만들어져요. 뒤에 토큰이 붙어도 그 표현은 그대로고, 거기서 나온 키 벡터와 값 벡터도 그대로예요.
3. 바뀌지 않는 값을 다시 계산하는 건 낭비라서 저장해 둬요. 위 출력의 "같음=True"가 이 추론을 확인해 줘요.
4. 지난 토큰의 질의는 다시 쓸 일이 없어요. 다음 토큰을 정하는 데는 가장 최근 위치의 출력만 필요하거든요. 그래서 이름이 "QKV 캐시"가 아니라 "KV 캐시"예요.
5. 대가는 메모리예요. 캐시는 토큰 수에 비례해 자라고, 동시에 처리하는 요청 수만큼 곱해져요.

::: why
"앞 토큰의 키·값은 뒤가 붙어도 안 바뀐다"(인과 마스크)와 "다음 토큰엔 최근 질의 하나만 필요하다", 이 두 사실이 합쳐져서 키·값만 저장해 다시 쓰면 된다는 결론이 나와요.
:::

## 이럴 땐 조심해요

- **메모리 벽**: 캐시 크기는 토큰당 KV 크기 × 토큰 수예요. 아래 코드로 실제 모델 크기를 넣어 보면 OPT-13B는 요청 하나에 최대 약 1.6 GB예요. Kwon 외 3절은 GPU 메모리를 전부 KV 캐시에 줘도 요청 수십 개밖에 못 담는다고 말해요. 이 낭비를 줄이는 게 vLLM의 출발점이에요.
- **같은 토큰, 다른 캐시**: Kwon 외 2.2절이 짚듯 한 토큰의 키·값은 앞의 모든 토큰에 기대요. 같은 단어라도 앞 문맥이나 위치가 다르면 키·값이 달라요. 앞부분이 한 글자라도 바뀌면 그 뒤 캐시는 다시 계산해야 해요.
- **양방향 인코더**: 마스크 없이 모든 위치가 서로를 보는 인코더는 새 토큰이 붙으면 앞 토큰의 표현도 바뀌어요. 이런 구조에서는 이 방식으로 캐시를 다시 쓸 수 없어요.
- **줄이는 방법**: GQA 논문(Ainslie 외, 2023)은 키·값 헤드를 질의 헤드보다 적게 두는 방법을 다뤄요. 키·값 헤드가 1개면 MQA(multi-query attention), 그 중간이면 GQA(grouped-query attention)예요. 그러면 공식의 "헤드 수"가 키·값 헤드 수로 바뀌어 캐시가 줄어요. 값 하나의 바이트 수를 줄이는 방법도 있어요. vLLM은 `--kv-cache-dtype` 옵션으로 fp8 같은 저장 형식을 고를 수 있어요(2026-12-21 문서 기준).

토큰당 KV 크기를 공식대로 계산해 봐요.

```python
def kv_bytes_per_token(layers, kv_heads, head_dim, bytes_per_value):
    return 2 * layers * kv_heads * head_dim * bytes_per_value   # 2 = K와 V

tiny = kv_bytes_per_token(2, 2, 4, 2)
opt13b = kv_bytes_per_token(40, 40, 128, 2)
gpt3 = kv_bytes_per_token(96, 96, 128, 2)
print("장난감:", tiny, "바이트/토큰")
print(f"OPT-13B: {opt13b:,} 바이트/토큰 = {opt13b/1024:.0f} KiB, 2048토큰 {opt13b*2048/2**30:.2f} GiB (= {opt13b*2048/1e9:.2f} x 10^9 바이트)")
print(f"GPT-3 175B: {gpt3:,} 바이트/토큰 = {gpt3/2**20:.1f} MiB, 2048토큰 {gpt3*2048/2**30:.1f} GiB")
```

실행 결과

```text
장난감: 64 바이트/토큰
OPT-13B: 819,200 바이트/토큰 = 800 KiB, 2048토큰 1.56 GiB (= 1.68 x 10^9 바이트)
GPT-3 175B: 4,718,592 바이트/토큰 = 4.5 MiB, 2048토큰 9.0 GiB
```

단위는 KiB = 1024바이트, MiB = 1024 KiB, GiB = 1024 MiB예요. OPT-13B의 층 40개, 헤드 40개, 은닉 차원 5120은 OPT 논문 표 1에서 왔고, 헤드 차원 128은 5120 ÷ 40으로 얻었어요. Kwon 외 3절도 같은 모델로 "2 × 5120 × 40 × 2 = 800 KB"를 계산하고, 최대 2048토큰이면 요청 하나가 1.6 GB까지 쓴다고 적어요(위 결과로는 800 KiB × 2048 = 1,600 MiB). GPT-3 175B의 96층, 헤드 96개, 헤드 차원 128은 GPT-3 논문 표 2.1에서 왔고, FP16과 표준 멀티헤드 어텐션을 가정한 값이에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**메모이제이션 (memoization)**

```python
memo = {}
def fib(n):
    if n in memo:
        return memo[n]
    memo[n] = n if n < 2 else fib(n-1) + fib(n-2)
    return memo[n]
```

입력값을 열쇠로 아무 결과나 찾아 쓰는 사전이에요.
:::
::: col
**KV 캐시**

```python
K, V = [], []
def step(x):
    K.append(Wk(x)); V.append(Wv(x))  # 새 토큰 몫만
    return attend(Wq(x), K, V)
```

위치 순서대로 뒤에만 붙는 목록이에요.
:::
::::

같은 점은 한 번 계산한 결과를 저장해 다시 계산하지 않는다는 거예요. 다른 점은 셋이에요.

- 메모이제이션은 같은 입력이면 언제든 다시 쓸 수 있어요. KV 캐시는 "앞부분이 똑같을 때"만 다시 쓸 수 있어요.
- 메모 표는 보통 작아요. KV 캐시는 GPU 메모리를 수 GB씩 차지해요.
- 메모이제이션은 아무 칸이나 꺼내 써요. KV 캐시는 매 단계 처음부터 끝까지 통째로 읽어요.

## 스스로 확인해 봐요

::: check
KV 캐시에 질의(Q)는 저장하지 않는 이유를 내 말로 설명해 보세요.

다음 토큰을 정하는 데는 가장 최근 토큰의 출력만 필요하고, 그 출력은 최근 토큰의 질의 하나와 모든 토큰의 키·값으로 계산돼요. 지난 토큰의 질의는 다시 쓰이지 않아요.
:::

::: check
층 32개, 키·값 헤드 8개, 헤드 차원 128, FP16인 모델의 토큰당 KV 크기를 공식으로 계산해 보세요.

2 × 32 × 8 × 128 × 2 = 131,072바이트, 곧 128 KiB예요.
:::

::: check
안 보고 위 그림의 계산 횟수를 다시 세어 보세요. 캐시가 없을 때 누적이 3, 7, 12로 느는 이유는 뭘까요?

매 단계 그때까지의 토큰 수(3, 4, 5)만큼 다시 계산하기 때문이에요. 누적하면 3, 3 + 4, 3 + 4 + 5예요. 캐시가 있으면 3, 3 + 1, 3 + 1 + 1이라서 5에서 멈춰요.
:::
