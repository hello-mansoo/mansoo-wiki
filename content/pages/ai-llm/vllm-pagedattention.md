---
{
  "title": "vLLM과 PagedAttention",
  "titleEn": "vLLM · PagedAttention (paged KV cache)",
  "summary": "KV 캐시를 고정 크기 블록으로 나눠 필요할 때만 잡고, 블록 표로 찾고, 참조 수로 공유해요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["llm","serving","memory"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"ai-llm/kv-cache","kind":"builds_on","reason":"관리 대상이 KV 캐시예요. 토큰마다 수백 KB씩 자라고 끝날 길이를 모른다는 성질 때문에, 연속 메모리를 미리 잡아 두면 낭비가 생겨요."},
    {"to":"cs/virtual-memory","kind":"builds_on","reason":"논문이 직접 운영체제의 페이징에서 왔다고 밝혀요. 블록은 페이지, 토큰은 바이트, 요청은 프로세스, 블록 표는 페이지 표에 해당해요."},
    {"to":"ai-llm/continuous-batching","kind":"then","reason":"블록 덕분에 아낀 메모리가 실제 처리량이 되려면, 매 반복마다 끝난 요청을 빼고 새 요청을 넣는 스케줄러가 그 자리를 채워야 해요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"vLLM의 자동 접두사 캐싱은 '앞 블록의 해시 + 이 블록의 토큰'으로 블록 해시를 만들어, 같은 접두사의 블록을 해시 표에서 찾아 다시 써요."},
    {"to":"algorithms/linked-list","kind":"related","reason":"vLLM은 빈 블록 대기열을 블록 객체 안의 앞·뒤 포인터로 이은 이중 연결 리스트로 만들어요. 그래서 가운데 블록도 O(1)에 빼고, 가장 오래 안 쓴 블록부터 내보내요."},
    {"to":"ai-llm/tensor-parallelism","kind":"then","reason":"GPU 여러 장에 헤드를 나눠도 모든 GPU가 같은 토큰 위치를 처리해요. 그래서 vLLM은 블록 표 하나를 모든 GPU가 함께 쓰고, 각 GPU는 자기 헤드 몫의 키·값만 담아요."}
  ],
  "sources": [
    {"title":"Efficient Memory Management for Large Language Model Serving with PagedAttention (Kwon et al., SOSP 2023), Abstract, §1, §3, §4.1–4.6, §6.2–6.3, §7.1–7.3, §8","url":"https://arxiv.org/abs/2309.06180","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Paged Attention (design, marked historical)","url":"https://docs.vllm.ai/en/latest/design/paged_attention.html","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Automatic Prefix Caching (design)","url":"https://docs.vllm.ai/en/latest/design/prefix_caching.html","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Optimization and Tuning (Preemption)","url":"https://docs.vllm.ai/en/latest/configuration/optimization/","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

GPU 메모리가 아직 남아 보이는데, 왜 LLM 서버는 요청을 더 받지 못할까요?

LLM 서버의 처리량은 한 번에 몇 개의 요청을 묶어 돌릴 수 있느냐로 정해져요. 그 수를 정하는 건 KV 캐시를 담을 GPU 메모리예요. Kwon 외(2023)는 당시 서빙 시스템이 요청 하나의 KV 캐시를 **연속된 메모리 한 덩어리**로, 그것도 **최대 길이(예: 2048토큰)만큼 미리** 잡았다고 짚어요(1절, 3.1절). 그러면 낭비가 세 가지 생겨요.

- **예약(reserved)**: 나중에 쓸 칸을 요청이 끝날 때까지 잡아 둬요.
- **내부 단편화(internal fragmentation)**: 실제 길이가 최대보다 짧아서 끝내 안 쓰는 칸이에요.
- **외부 단편화(external fragmentation)**: 덩어리 크기가 요청마다 달라서 사이사이에 남는 빈틈이에요.

논문의 측정(그림 2)에서 기존 시스템은 KV 캐시 메모리의 **20.4%~38.2%만** 실제 토큰 상태를 담았어요. 같은 프롬프트로 답을 여러 개 뽑을 때도 덩어리가 따로라서 프롬프트 부분을 나눠 쓸 수 없었고요.

**PagedAttention**은 운영체제의 가상 메모리와 페이징에서 아이디어를 가져와 이 문제를 풀어요. 그 위에 만든 서빙 엔진이 **vLLM**이에요. 논문은 같은 지연 수준에서 FasterTransformer와 Orca보다 처리량이 2~4배 높았다고 보고해요(초록).

## 이름부터 알고 가요

- **KV 블록(KV block)**: 정해진 수의 토큰의 키·값을 담는 칸 묶음이에요. 블록 하나에 담는 토큰 수가 **블록 크기(block size)**예요.
- **논리 블록(logical block)과 물리 블록(physical block)**: 시퀀스 입장에서 본 0번, 1번, 2번 … 블록과, GPU 메모리에 실제로 있는 블록이에요.
- **블록 표(block table)**: 시퀀스마다 "논리 블록 몇 번은 물리 블록 몇 번이고, 몇 칸 찼는지"를 적은 표예요(4.2절).
- **PagedAttention**: 키·값이 떨어진 블록들에 흩어져 있어도 블록 단위로 읽어 어텐션을 계산하는 알고리즘이에요(4.1절).
- **참조 수(reference count)**: 물리 블록 하나를 몇 개의 시퀀스가 가리키는지 센 값이에요.
- **복사 후 쓰기(copy-on-write)**: 함께 쓰는 블록에 써야 할 때만 새 블록에 복사한 뒤 쓰는 방법이에요(4.4절). 운영체제가 프로세스를 복제(fork)할 때 쓰는 기법과 같아요.
- **선점(preemption)**: 블록이 모자라면 일부 요청의 블록을 비우고 나중에 되살리는 일이에요. CPU 메모리로 옮겨 두는 **스와핑(swapping)**과 다시 계산하는 **재계산(recomputation)**이 있어요(4.5절).

비유하면 **주차장**이에요. 단체 손님 차 열 대를 위해 나란히 붙은 열 칸을 미리 비워 두는 대신, 차가 올 때마다 빈자리 아무 데나 세우고 "1호차는 B3, 2호차는 A7"처럼 위치표에 적어 둬요. 위치표만 있으면 차들이 흩어져 있어도 순서대로 찾을 수 있어요.

## 처음엔 이렇게 생겼어요

논문 그림 6처럼 블록 크기 4, GPU 물리 블록 9개(0~8번)인 작은 풀을 둬요. 모든 블록이 비어 있고, 시퀀스는 하나도 없어요. 단어 하나를 토큰 하나로 쳐요.

- 요청 A: 프롬프트 "Four score and seven years ago our"(7토큰). 그 뒤에 "fathers", "brought"를 만들어요(그림 6).
- 요청 B: 프롬프트 "It was the best of times"(6토큰)(그림 7).
- 요청 C: 7토큰 프롬프트 하나로 답을 2개(C1, C2) 뽑아요. 병렬 샘플링(parallel sampling)이에요(그림 8).

빈 블록은 7, 1, 3, 5, 2, 0, 4, 6, 8 순서로 꺼내 쓰게 했어요. 그림 6과 같은 번호(7, 1, 3)가 나오게 하려고 정한 순서이고, 실제로는 어느 빈 블록이든 돼요.

## 한 칸씩 따라가 봐요

규칙은 세 가지예요.

1. **토큰의 키·값을 쓸 때 마지막 블록이 꽉 차 있으면, 빈 블록을 하나 받아 블록 표에 적어요.**
2. **그 블록을 함께 쓰는 중이면(참조 수가 1보다 크면), 먼저 새 블록에 복사하고 거기에 써요.**
3. **시퀀스가 끝나면 블록마다 참조 수를 줄이고, 0이 된 블록을 빈 블록으로 돌려줘요.**

::: sketch
```json
{"caption": "블록 표가 논리 블록을 흩어진 물리 블록에 이어 주고, 공유 블록은 복사 후 쓰기로 나눠요", "kind": "frames", "width": 720, "height": 600, "frames": [{"title": "처음", "add": [{"id": "th", "type": "text", "x": 24, "y": 70, "label": "블록 표", "size": 20}, {"id": "ph", "type": "text", "x": 410, "y": 70, "label": "GPU 물리 블록", "size": 20}, {"id": "lh0", "type": "text", "x": 70, "y": 100, "label": "논리 0", "size": 18}, {"id": "lh1", "type": "text", "x": 170, "y": 100, "label": "논리 1", "size": 18}, {"id": "lh2", "type": "text", "x": 270, "y": 100, "label": "논리 2", "size": 18}, {"id": "pn0", "type": "text", "x": 410, "y": 112, "label": "0", "size": 20}, {"id": "pn1", "type": "text", "x": 410, "y": 162, "label": "1", "size": 20}, {"id": "pn2", "type": "text", "x": 410, "y": 212, "label": "2", "size": 20}, {"id": "pn3", "type": "text", "x": 410, "y": 262, "label": "3", "size": 20}, {"id": "pn4", "type": "text", "x": 410, "y": 312, "label": "4", "size": 20}, {"id": "pn5", "type": "text", "x": 410, "y": 362, "label": "5", "size": 20}, {"id": "pn6", "type": "text", "x": 410, "y": 412, "label": "6", "size": 20}, {"id": "pn7", "type": "text", "x": 410, "y": 462, "label": "7", "size": 20}, {"id": "pn8", "type": "text", "x": 410, "y": 512, "label": "8", "size": 20}, {"id": "ev", "type": "text", "x": 24, "y": 30, "label": "처음: 빈 물리 블록 9개, 블록 하나에 토큰 4개", "tone": "red", "size": 20}, {"id": "c0_0", "type": "box", "x": 436, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c0_1", "type": "box", "x": 480, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c0_2", "type": "box", "x": 524, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c0_3", "type": "box", "x": 568, "y": 92, "w": 40, "h": 40, "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c2_0", "type": "box", "x": 436, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c2_1", "type": "box", "x": 480, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c2_2", "type": "box", "x": 524, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c2_3", "type": "box", "x": 568, "y": 192, "w": 40, "h": 40, "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c3_1", "type": "box", "x": 480, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c3_2", "type": "box", "x": 524, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c3_3", "type": "box", "x": 568, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c4_0", "type": "box", "x": 436, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c4_1", "type": "box", "x": 480, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c4_2", "type": "box", "x": 524, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c4_3", "type": "box", "x": 568, "y": 292, "w": 40, "h": 40, "size": 18}, {"id": "c5_0", "type": "box", "x": 436, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c5_1", "type": "box", "x": 480, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c5_2", "type": "box", "x": 524, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c5_3", "type": "box", "x": 568, "y": 342, "w": 40, "h": 40, "size": 18}, {"id": "c6_0", "type": "box", "x": 436, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c6_1", "type": "box", "x": 480, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c6_2", "type": "box", "x": 524, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c6_3", "type": "box", "x": 568, "y": 392, "w": 40, "h": 40, "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c8_0", "type": "box", "x": 436, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "c8_1", "type": "box", "x": 480, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "c8_2", "type": "box", "x": 524, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "c8_3", "type": "box", "x": 568, "y": 492, "w": 40, "h": 40, "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "빈 블록: 7, 1, 3, 5, 2, 0, 4, 6, 8", "size": 19}], "note": "GPU에 물리 블록 9개(0~8번)가 있고, 블록 하나에 토큰 4개의 키·값이 들어가요. 아직 시퀀스가 없어서 블록 표도 비어 있어요. 빈 블록은 아래 순서대로 꺼내 써요.", "guess": {"ask": "A 요청의 프롬프트 7토큰은 블록 몇 개를 받을까요?", "choices": ["1개", "2개", "7개"], "answer": ["2개"]}}, {"title": "A 프리필", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A 프리필: 프롬프트 7토큰", "tone": "red", "size": 20}, {"id": "slA", "type": "text", "x": 24, "y": 141, "label": "A", "size": 20}, {"id": "eA0", "type": "box", "x": 70, "y": 122, "w": 92, "h": 38, "label": "7번 4칸", "tone": "red", "size": 18}, {"id": "eA1", "type": "box", "x": 170, "y": 122, "w": 92, "h": 38, "label": "1번 3칸", "tone": "red", "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "빈 블록: 3, 5, 2, 0, 4, 6, 8", "size": 19}], "note": "A 요청의 프롬프트 7토큰은 블록 2개가 필요해요. 빈 블록 앞에서 **7번과 1번**을 받아 블록 표에 적었어요. 논리 0, 1이 물리 7, 1로 ==떨어져 있어도 괜찮아요==. 블록 1에는 빈 칸이 하나 남았어요.", "guess": {"ask": "다음 토큰 'fathers'를 쓰려면 새 블록이 필요할까요?", "choices": ["필요해요", "필요 없어요"], "answer": ["필요 없어요"]}}, {"title": "A 디코드 1", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A 디코드 1: 'fathers'", "tone": "red", "size": 20}, {"id": "eA0", "type": "box", "x": 70, "y": 122, "w": 92, "h": 38, "label": "7번 4칸", "size": 18}, {"id": "eA1", "type": "box", "x": 170, "y": 122, "w": 92, "h": 38, "label": "1번 4칸", "tone": "red", "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "label": "A", "size": 18}], "note": "'fathers'는 블록 1의 남은 칸에 써요. **새 블록을 받지 않았어요.** 블록 표에서는 칸 수만 3에서 4로 바뀌었어요.", "guess": {"ask": "'brought'는 어느 물리 블록에 들어갈까요?", "choices": ["1번", "3번", "5번"], "answer": ["3번"]}}, {"title": "A 디코드 2", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A 디코드 2: 'brought'", "tone": "red", "size": 20}, {"id": "eA1", "type": "box", "x": 170, "y": 122, "w": 92, "h": 38, "label": "1번 4칸", "size": 18}, {"id": "eA2", "type": "box", "x": 270, "y": 122, "w": 92, "h": 38, "label": "3번 1칸", "tone": "red", "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "label": "A", "tone": "red", "fill": "hachure", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "빈 블록: 5, 2, 0, 4, 6, 8", "size": 19}], "note": "블록 1이 꽉 찼으니 'brought'는 새 블록을 받아요. 빈 블록 맨 앞인 **3번**이에요. A 요청은 물리 7, 1, 3에 흩어져 있지만 블록 표가 순서를 기억해요."}, {"title": "B 프리필", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "B 프리필: 6토큰", "tone": "red", "size": 20}, {"id": "eA2", "type": "box", "x": 270, "y": 122, "w": 92, "h": 38, "label": "3번 1칸", "size": 18}, {"id": "slB", "type": "text", "x": 24, "y": 191, "label": "B", "size": 20}, {"id": "eB0", "type": "box", "x": 70, "y": 172, "w": 92, "h": 38, "label": "5번 4칸", "tone": "red", "size": 18}, {"id": "eB1", "type": "box", "x": 170, "y": 172, "w": 92, "h": 38, "label": "2번 2칸", "tone": "red", "size": 18}, {"id": "c2_0", "type": "box", "x": 436, "y": 192, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c2_1", "type": "box", "x": 480, "y": 192, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "label": "A", "size": 18}, {"id": "c5_0", "type": "box", "x": 436, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c5_1", "type": "box", "x": 480, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c5_2", "type": "box", "x": 524, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c5_3", "type": "box", "x": 568, "y": 342, "w": 40, "h": 40, "label": "B", "tone": "red", "fill": "hachure", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "빈 블록: 0, 4, 6, 8", "size": 19}], "note": "새 요청(B)이 같은 풀을 나눠 써요. 6토큰이라 블록 2개(5번 4칸, 2번 2칸)를 받았어요. 두 요청의 블록이 섞여 있어도 서로 상관없어요."}, {"title": "C 공유", "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "C 프리필 7토큰 → 답 2개(C1, C2)가 공유", "tone": "red", "size": 20}, {"id": "eB0", "type": "box", "x": 70, "y": 172, "w": 92, "h": 38, "label": "5번 4칸", "size": 18}, {"id": "eB1", "type": "box", "x": 170, "y": 172, "w": 92, "h": 38, "label": "2번 2칸", "size": 18}, {"id": "slC1", "type": "text", "x": 24, "y": 241, "label": "C1", "size": 20}, {"id": "eC10", "type": "box", "x": 70, "y": 222, "w": 92, "h": 38, "label": "0번 4칸", "tone": "red", "size": 18}, {"id": "eC11", "type": "box", "x": 170, "y": 222, "w": 92, "h": 38, "label": "4번 3칸", "tone": "red", "size": 18}, {"id": "slC2", "type": "text", "x": 24, "y": 291, "label": "C2", "size": 20}, {"id": "eC20", "type": "box", "x": 70, "y": 272, "w": 92, "h": 38, "label": "0번 4칸", "tone": "red", "size": 18}, {"id": "eC21", "type": "box", "x": 170, "y": 272, "w": 92, "h": 38, "label": "4번 3칸", "tone": "red", "size": 18}, {"id": "c0_0", "type": "box", "x": 436, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c0_1", "type": "box", "x": 480, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c0_2", "type": "box", "x": 524, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c0_3", "type": "box", "x": 568, "y": 92, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rf0", "type": "text", "x": 620, "y": 112, "label": "×2", "tone": "blue", "size": 20}, {"id": "c2_0", "type": "box", "x": 436, "y": 192, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c2_1", "type": "box", "x": 480, "y": 192, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c4_0", "type": "box", "x": 436, "y": 292, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c4_1", "type": "box", "x": 480, "y": 292, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c4_2", "type": "box", "x": 524, "y": 292, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "rf4", "type": "text", "x": 620, "y": 312, "label": "×2", "tone": "blue", "size": 20}, {"id": "c5_0", "type": "box", "x": 436, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c5_1", "type": "box", "x": 480, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c5_2", "type": "box", "x": 524, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "c5_3", "type": "box", "x": 568, "y": 342, "w": 40, "h": 40, "label": "B", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "빈 블록: 6, 8", "size": 19}], "note": "C 요청은 같은 프롬프트로 답을 2개 뽑아요. 프롬프트 키·값은 **한 번만** 계산해 블록 0, 4에 두고, 두 답(C1, C2)의 블록 표가 같은 물리 블록을 가리켜요. 파란 ==×2==가 참조 수예요.", "guess": {"ask": "C1 답이 공유 블록 4에 쓰려 하면 어떻게 될까요?", "choices": ["그냥 써요", "새 블록에 복사 후 써요"], "answer": ["새 블록에 복사 후 써요"]}}, {"title": "복사 후 쓰기", "remove": ["rf4"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "두 답(C1, C2)이 각자 첫 토큰을 써요", "tone": "red", "size": 20}, {"id": "eC10", "type": "box", "x": 70, "y": 222, "w": 92, "h": 38, "label": "0번 4칸", "size": 18}, {"id": "eC11", "type": "box", "x": 170, "y": 222, "w": 92, "h": 38, "label": "6번 4칸", "tone": "red", "size": 18}, {"id": "eC20", "type": "box", "x": 70, "y": 272, "w": 92, "h": 38, "label": "0번 4칸", "size": 18}, {"id": "eC21", "type": "box", "x": 170, "y": 272, "w": 92, "h": 38, "label": "4번 4칸", "tone": "red", "size": 18}, {"id": "c0_0", "type": "box", "x": 436, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c0_1", "type": "box", "x": 480, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c0_2", "type": "box", "x": 524, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c0_3", "type": "box", "x": 568, "y": 92, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_0", "type": "box", "x": 436, "y": 292, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_1", "type": "box", "x": 480, "y": 292, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_2", "type": "box", "x": 524, "y": 292, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c4_3", "type": "box", "x": 568, "y": 292, "w": 40, "h": 40, "label": "C2", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_0", "type": "box", "x": 436, "y": 392, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_1", "type": "box", "x": 480, "y": 392, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_2", "type": "box", "x": 524, "y": 392, "w": 40, "h": 40, "label": "C", "tone": "red", "fill": "hachure", "size": 18}, {"id": "c6_3", "type": "box", "x": 568, "y": 392, "w": 40, "h": 40, "label": "C1", "tone": "red", "fill": "hachure", "size": 18}, {"id": "cow", "type": "arrow", "x": 644, "y": 312, "x2": 644, "y2": 396, "tone": "red"}, {"id": "cowt", "type": "text", "x": 654, "y": 362, "label": "복사", "tone": "red", "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "빈 블록: 8", "size": 19}], "note": "C1 답이 블록 4(참조 2)에 쓰려 하자 **복사 후 쓰기**가 일어나요. 블록 4의 내용을 새 블록 6에 복사하고 거기에 써요. 블록 4의 참조 수는 1이 되어 C2 답은 복사 없이 바로 써요. 블록 0은 여전히 공유해요.", "guess": {"ask": "A 요청이 끝나면 빈 블록은 몇 개가 될까요?", "choices": ["1개", "3개", "4개"], "answer": ["4개"]}}, {"title": "A 끝", "remove": ["slA", "eA0", "eA1", "eA2", "cow", "cowt"], "add": [{"id": "ev", "type": "text", "x": 24, "y": 30, "label": "A 끝: 블록 반납", "tone": "red", "size": 20}, {"id": "eC11", "type": "box", "x": 170, "y": 222, "w": 92, "h": 38, "label": "6번 4칸", "size": 18}, {"id": "eC21", "type": "box", "x": 170, "y": 272, "w": 92, "h": 38, "label": "4번 4칸", "size": 18}, {"id": "c1_0", "type": "box", "x": 436, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_1", "type": "box", "x": 480, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_2", "type": "box", "x": 524, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c1_3", "type": "box", "x": 568, "y": 142, "w": 40, "h": 40, "size": 18}, {"id": "c3_0", "type": "box", "x": 436, "y": 242, "w": 40, "h": 40, "size": 18}, {"id": "c4_3", "type": "box", "x": 568, "y": 292, "w": 40, "h": 40, "label": "C2", "size": 18}, {"id": "c6_0", "type": "box", "x": 436, "y": 392, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c6_1", "type": "box", "x": 480, "y": 392, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c6_2", "type": "box", "x": 524, "y": 392, "w": 40, "h": 40, "label": "C", "size": 18}, {"id": "c6_3", "type": "box", "x": 568, "y": 392, "w": 40, "h": 40, "label": "C1", "size": 18}, {"id": "c7_0", "type": "box", "x": 436, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_1", "type": "box", "x": 480, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_2", "type": "box", "x": 524, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "c7_3", "type": "box", "x": 568, "y": 442, "w": 40, "h": 40, "size": 18}, {"id": "free", "type": "text", "x": 24, "y": 566, "label": "빈 블록: 8, 7, 1, 3", "size": 19}, {"id": "sum1", "type": "text", "x": 24, "y": 370, "label": "채운 칸 18 / 잡은 칸 20", "tone": "blue", "size": 20}, {"id": "sum2", "type": "text", "x": 24, "y": 410, "label": "낭비는 마지막 블록의 빈 칸뿐", "size": 18}], "note": "A 요청이 끝나서 블록 7, 1, 3의 참조 수가 0이 됐어요. 세 블록이 빈 블록 뒤로 돌아갔어요. 지금 물리 블록 5개(20칸)에 ==18칸==이 차 있어요. 낭비는 마지막 블록의 빈 칸뿐이에요."}]}
```
:::

왼쪽 블록 표의 "7번 4칸"은 "이 논리 블록은 물리 블록 7번에 있고 4칸이 찼어요"라는 뜻이에요. 오른쪽 칸 안의 글자는 그 칸에 키·값을 쓴 시퀀스예요. C 칸은 두 답(C1, C2)이 함께 쓰는 프롬프트예요. 빨강은 이번에 바뀐 곳, 파란 ×2는 참조 수예요.

같은 과정을 블록 관리자 코드로 돌려 봐요.

```python
B = 4                                     # 블록 크기: 블록 하나에 토큰 4개
free = [7, 1, 3, 5, 2, 0, 4, 6, 8]        # 물리 블록 9개. 그림 6과 같은 번호가 나오게 순서를 정했어요
ref = {}                                  # 물리 블록 -> 참조 수
tables = {}                               # 시퀀스 -> 블록 표 [[물리 블록, 채운 칸], ...]

def alloc():
    b = free.pop(0); ref[b] = 1; return b

def append(seq, n=1):
    """토큰 n개의 K, V를 시퀀스 끝에 써요."""
    t = tables.setdefault(seq, [])
    for _ in range(n):
        if not t or t[-1][1] == B:            # 마지막 블록이 가득 차면 새 블록
            t.append([alloc(), 0])
        last = t[-1]
        if ref[last[0]] > 1:                  # 공유 중인 블록에 쓰려면 복사 후 쓰기
            ref[last[0]] -= 1
            new = alloc()
            print(f"  복사 후 쓰기: 블록 {last[0]}의 내용을 새 블록 {new}에 복사")
            last[0] = new
        last[1] += 1

def fork(src, dst):                        # 블록은 복사하지 않고 참조 수만 올려요
    tables[dst] = [list(e) for e in tables[src]]
    for b, _ in tables[dst]:
        ref[b] += 1

def finish(seq):
    for b, _ in tables.pop(seq):
        ref[b] -= 1
        if ref[b] == 0:
            del ref[b]; free.append(b)

def show(title):
    print(title)
    for s, t in tables.items():
        print(f"  {s}: {t}")
    print(f"  참조 수 {dict(sorted(ref.items()))} / 빈 블록 {free}")

show("1. 처음")
append("A", 7); show("2. A 프리필: 프롬프트 7토큰")
append("A", 1); show("3. A 디코드 1: 'fathers'")
append("A", 1); show("4. A 디코드 2: 'brought'")
append("B", 6); show("5. B 프리필: 6토큰")
append("C1", 7); fork("C1", "C2"); show("6. C 프리필 7토큰, 샘플 2개가 공유")
append("C1", 1); append("C2", 1); show("7. C1, C2가 각자 첫 토큰을 씀")
finish("A"); show("8. A 끝: 블록 반납")

phys = {}
for t in tables.values():
    for b, c in t:
        phys[b] = max(phys.get(b, 0), c)
print(f"채운 칸 {sum(phys.values())} / 잡은 칸 {len(phys) * B}")
MAX_LEN, POOL = 16, 9 * B
print(f"미리 잡기: 시퀀스 {len(tables)}개 x {MAX_LEN}칸 = {len(tables) * MAX_LEN}칸 필요, 풀은 {POOL}칸 -> {POOL // MAX_LEN}개만 들어감")
```

실행 결과

```text
1. 처음
  참조 수 {} / 빈 블록 [7, 1, 3, 5, 2, 0, 4, 6, 8]
2. A 프리필: 프롬프트 7토큰
  A: [[7, 4], [1, 3]]
  참조 수 {1: 1, 7: 1} / 빈 블록 [3, 5, 2, 0, 4, 6, 8]
3. A 디코드 1: 'fathers'
  A: [[7, 4], [1, 4]]
  참조 수 {1: 1, 7: 1} / 빈 블록 [3, 5, 2, 0, 4, 6, 8]
4. A 디코드 2: 'brought'
  A: [[7, 4], [1, 4], [3, 1]]
  참조 수 {1: 1, 3: 1, 7: 1} / 빈 블록 [5, 2, 0, 4, 6, 8]
5. B 프리필: 6토큰
  A: [[7, 4], [1, 4], [3, 1]]
  B: [[5, 4], [2, 2]]
  참조 수 {1: 1, 2: 1, 3: 1, 5: 1, 7: 1} / 빈 블록 [0, 4, 6, 8]
6. C 프리필 7토큰, 샘플 2개가 공유
  A: [[7, 4], [1, 4], [3, 1]]
  B: [[5, 4], [2, 2]]
  C1: [[0, 4], [4, 3]]
  C2: [[0, 4], [4, 3]]
  참조 수 {0: 2, 1: 1, 2: 1, 3: 1, 4: 2, 5: 1, 7: 1} / 빈 블록 [6, 8]
  복사 후 쓰기: 블록 4의 내용을 새 블록 6에 복사
7. C1, C2가 각자 첫 토큰을 씀
  A: [[7, 4], [1, 4], [3, 1]]
  B: [[5, 4], [2, 2]]
  C1: [[0, 4], [6, 4]]
  C2: [[0, 4], [4, 4]]
  참조 수 {0: 2, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1} / 빈 블록 [8]
8. A 끝: 블록 반납
  B: [[5, 4], [2, 2]]
  C1: [[0, 4], [6, 4]]
  C2: [[0, 4], [4, 4]]
  참조 수 {0: 2, 2: 1, 4: 1, 5: 1, 6: 1} / 빈 블록 [8, 7, 1, 3]
채운 칸 18 / 잡은 칸 20
미리 잡기: 시퀀스 3개 x 16칸 = 48칸 필요, 풀은 36칸 -> 2개만 들어감
```

마지막 줄은 비교예요. 시퀀스마다 최대 길이 16칸을 연속으로 미리 잡는 방식이라면, 같은 36칸 풀에 시퀀스 2개밖에 못 넣어요. 두 답(C1, C2)의 프롬프트도 따로 저장해야 하고요.

## 왜 이렇게 돼요?

1. **블록 크기가 모두 같으면** 어떤 빈 블록이든 어떤 시퀀스에나 들어맞아요. 그래서 외부 단편화가 없어요(1절).
2. **필요할 때 한 블록씩** 받으니까 미리 잡는 칸이 없어요. 낭비는 시퀀스마다 마지막 블록의 빈 칸뿐이에요. 4.3절은 이를 "요청 하나의 낭비를 블록 하나 안으로 제한한다"고 표현해요.
3. 블록이 흩어져 있어도 되는 건 **블록 표가 논리 순서를 기억**하기 때문이에요. 어텐션은 블록별 점수를 따로 계산해 합칠 수 있어서(4.1절 식 4), 커널이 블록 표를 따라 블록 단위로 읽으면 돼요.
4. 블록 표라는 **한 단계 거치는 층(간접층)**이 있으니 두 시퀀스가 같은 물리 블록을 가리킬 수 있어요. 참조 수와 복사 후 쓰기로 안전하게 나눠 쓰고요. 4.4절은 모델과 커널이 시퀀스마다 물리 블록 번호 목록만 보니까 공유 방식을 몰라도 된다고 말해요.
5. 아낀 메모리만큼 더 많은 요청을 한 묶음에 넣을 수 있고, 그게 처리량이 돼요. 6.2절에서 OPT-13B를 ShareGPT(ChatGPT 대화를 사용자들이 공유한 모음) 기반 요청으로 서빙할 때, vLLM은 Orca(Oracle)보다 2.2배, Orca(Max)보다 4.3배 많은 요청을 동시에 처리했어요. 두 비교 대상은 논문이 직접 구현한 Orca 변형이에요. Oracle은 실제 출력 길이를 미리 안다고 가정한 상한선이고, Max는 늘 최대 길이 2048까지 잡는 경우예요(6.1절).

::: why
"같은 크기 블록"이 외부 단편화를, "필요할 때 할당"이 예약과 내부 단편화를, "블록 표"가 흩어짐과 공유를 맡아요. 세 장치가 각자 낭비 하나씩을 지워요.
:::

## 이럴 땐 조심해요

- **블록 크기 줄다리기(7.2절)**: 너무 작으면 GPU 병렬성을 다 못 쓰고, 너무 크면 내부 단편화가 늘고 공유될 확률이 줄어요. ShareGPT에서는 16~128, 짧은 지시 데이터인 Alpaca에서는 16과 32가 좋았고, 논문은 기본값을 16으로 정했어요.
- **간접 참조의 비용(7.1절)**: 블록 표를 거치고 길이가 다른 시퀀스를 다루느라 어텐션 커널 지연이 FasterTransformer(지연에 맞춰 최적화된 NVIDIA 추론 엔진)보다 20~26% 높았어요. 논문은 이게 어텐션 연산에만 해당해서 전체로는 작다고 봐요.
- **블록이 바닥나면(4.5절)**: 먼저 온 요청을 먼저 처리하고(first-come-first-serve, FCFS), 가장 늦게 온 요청부터 선점해요. 한 시퀀스의 블록은 전부 함께 내보내거나 전부 남겨요(all-or-nothing). 빔 탐색 후보처럼 블록을 나눠 쓰는 시퀀스들은 한 그룹으로 함께 다뤄요. 되살릴 때는 CPU로 옮겼던 블록을 가져오거나(스와핑) 다시 계산해요. 7.3절에서는 블록이 작으면 스와핑의 작은 전송이 많아져 불리했어요.
- **모든 GPU 작업에 맞지는 않아요(8절)**: 텐서 모양이 고정된 학습이나, 계산이 병목인 서빙에서는 간접 참조의 부담만 생길 수 있어요.
- **공유가 주는 효과의 크기(6.3절)**: Alpaca에서 병렬 샘플링은 메모리를 6.1%~9.8%, 빔 탐색은 37.6%~55.2% 아꼈어요.

**지금의 vLLM(2026-12-21 문서 기준).** 문서의 Paged Attention 설계 글은 "원 논문에 기반한 역사적 문서이며 오늘의 코드를 설명하지 않는다"고 표시돼 있어요. 지금은 어텐션 백엔드가 스케줄러의 KV 캐시 관리자가 만든 블록 표를 써서 페이징을 처리해요. 자동 접두사 캐싱(automatic prefix caching)은 블록마다 "부모 블록 해시 + 블록 안 토큰 + 추가 정보(LoRA ID 등)"로 해시를 만들고, **꽉 찬 블록만** 캐시해요. 참조 수가 0인 블록은 빈 블록 대기열(이중 연결 리스트)에 두었다가 가장 오래 안 쓴 것부터 내보내요. V1 버전의 기본 선점 방식은 스와핑이 아니라 재계산(RECOMPUTE)이에요. 세부는 버전마다 바뀌니까 문서를 다시 확인해야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**운영체제 가상 메모리**

- 페이지(고정 크기)
- 바이트
- 프로세스
- 페이지 표: 가상 주소 → 물리 주소
- 프로세스 복제(fork) 뒤 복사 후 쓰기
- 모자라면 디스크로 스왑
:::
::: col
**PagedAttention**

- KV 블록(토큰 몇 개)
- 토큰
- 요청(시퀀스)
- 블록 표: 논리 블록 → 물리 블록, 채운 칸 수
- 병렬 샘플링·빔 탐색에서 복사 후 쓰기
- 모자라면 CPU로 스왑 또는 재계산
:::
::::

같은 점은 고정 크기 단위와 표 한 장으로 "연속돼 보이지만 실제로는 흩어진" 메모리를 만든다는 거예요(4.2절). 다른 점은 둘이에요.

- 운영체제는 지운 페이지를 다시 계산할 수 없어요. vLLM은 키·값을 프롬프트와 이미 만든 토큰으로 다시 계산할 수 있어요.
- 한 시퀀스의 블록은 매 단계 전부 함께 읽혀요. 그래서 운영체제처럼 페이지 하나씩 골라 내보내지 않고, 시퀀스 단위로 통째로 내보내요(8절).

## 스스로 확인해 봐요

::: check
연속 미리 잡기 방식의 세 가지 낭비 가운데, "같은 크기 블록"이 없애는 것과 "필요할 때 할당"이 줄이는 것을 나눠 보세요.

같은 크기 블록은 외부 단편화를 없애요. 필요할 때 할당은 예약과 내부 단편화를 줄여서, 남는 낭비를 마지막 블록의 빈 칸으로 제한해요.
:::

::: check
그림의 "복사 후 쓰기" 단계에서 C2 답은 복사 없이 블록 4에 바로 쓸 수 있었어요. 왜 그럴까요?

C1 답이 먼저 복사 후 쓰기를 하면서 블록 4의 참조 수를 2에서 1로 줄였기 때문이에요. 참조 수가 1이면 C2 답만 쓰는 블록이라 바로 써도 돼요.
:::

::: check
안 보고 `append` 함수 안의 if 문 두 개를 다시 써 보세요. 각각 무엇을 검사하나요?

첫째는 마지막 블록이 없거나 꽉 찼는지(그러면 새 블록 할당), 둘째는 마지막 블록의 참조 수가 1보다 큰지(그러면 새 블록에 복사 후 쓰기)예요.
:::
