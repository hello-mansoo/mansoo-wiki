---
{
  "title": "연속 배칭",
  "titleEn": "Continuous Batching (iteration-level scheduling)",
  "summary": "묶음 전체를 기다리지 않고, 모델을 한 번 돌릴 때마다 끝난 요청은 빼고 새 요청은 넣어요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["llm","serving","scheduling"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-06-21",
  "links": [
    {"to":"ai-llm/prefill-decode","kind":"builds_on","reason":"디코드는 요청 하나로는 GPU가 놀 만큼 가벼워서 여러 요청을 묶어야 해요. 묶음 안에 프리필과 디코드가 섞이는 것도 이 페이지의 스케줄링이 다루는 문제예요."},
    {"to":"ai-llm/vllm-pagedattention","kind":"builds_on","reason":"매 반복 요청이 들고 나려면 KV 메모리를 작은 단위로 잡고 돌려줄 수 있어야 해요. 아래 시뮬레이션의 '블록 풀'이 PagedAttention의 블록이에요."},
    {"to":"cs/cpu-scheduling","kind":"related","reason":"운영체제가 CPU 시간을 조각내 여러 프로세스에 돌려 쓰고 필요하면 선점하듯, 연속 배칭은 GPU의 반복 한 번을 단위로 요청들을 넣고 빼고 선점해요."},
    {"to":"javascript/event-loop","kind":"related","reason":"이벤트 루프는 한 바퀴마다 큐에서 일을 꺼내고, 새 일은 언제든 큐에 들어와요. 연속 배칭도 반복 한 번이 끝날 때마다 새 요청이 끼어들 수 있어요."},
    {"to":"ai-llm/speculative-decoding","kind":"contrasts","reason":"둘 다 디코드에서 노는 GPU 계산을 채워요. 연속 배칭은 다른 요청의 토큰으로 채워 처리량을 올리고, 투기적 디코딩은 같은 요청의 미래 토큰 후보로 채워 한 요청의 지연을 줄여요."}
  ],
  "sources": [
    {"title":"Orca: A Distributed Serving System for Transformer-Based Generative Models (Yu et al., OSDI 2022), Abstract","url":"https://www.usenix.org/conference/osdi22/presentation/yu","publisher":"USENIX","kind":"paper","accessed":"2026-12-21"},
    {"title":"Efficient Memory Management for Large Language Model Serving with PagedAttention (Kwon et al., SOSP 2023), §2.3, §4.3, §4.5, §9","url":"https://arxiv.org/abs/2309.06180","publisher":"arXiv","kind":"paper","accessed":"2026-12-21"},
    {"title":"vLLM documentation — Optimization and Tuning (Preemption, Chunked Prefill)","url":"https://docs.vllm.ai/en/latest/configuration/optimization/","publisher":"vLLM project","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

한 요청은 답이 3토큰이고, 같이 묶인 다른 요청은 300토큰이라면, 짧은 쪽은 언제 답을 받아야 할까요? 그리고 그 사이에 새로 온 요청은 언제 시작해야 할까요?

디코드는 요청 하나만 돌리면 GPU가 대부분 놀아요. 그래서 여러 요청을 묶어(batch) 한 번에 돌려요. 그런데 LLM 요청은 도착 시각도, 입력 길이도, 출력 길이도 제각각이에요. 묶음을 **요청 단위로 고정**하면 문제가 생겨요. Orca 논문(Yu 외, OSDI 2022) 초록의 말로는, 묶음 안에서 먼저 끝난 요청은 클라이언트에게 돌아가지 못하고, 새로 도착한 요청은 지금 묶음이 완전히 끝날 때까지 기다려야 해요. Kwon 외(2023) 2.3절은 여기에 길이를 맞추려고 채우는 패딩(padding)의 계산·메모리 낭비를 더해요.

Orca는 **반복 단위 스케줄링(iteration-level scheduling)**을 내놨어요. 모델을 한 번(토큰 하나만큼) 돌릴 때마다 묶음을 다시 짜요. 끝난 요청은 바로 빼고, 새 요청은 바로 넣어요. 이 방식을 흔히 **연속 배칭(continuous batching)**이라고 불러요. Orca는 GPT-3 175B에서 같은 지연 수준일 때 NVIDIA FasterTransformer(추론 엔진)보다 처리량이 36.9배 높았다고 보고해요(초록).

## 이름부터 알고 가요

- **반복(iteration)**: 묶음 전체에 대해 모델 순전파를 한 번 하는 일이에요. 요청마다 출력 토큰이 하나씩 생겨요.
- **정적 배칭(static batching)**: 묶음을 요청 단위로 한 번 정하면, 그 안의 모든 요청이 끝날 때까지 바꾸지 않는 방식이에요.
- **반복 단위 스케줄링(iteration-level scheduling)과 연속 배칭(continuous batching)**: 반복마다 묶음을 다시 정하는 방식이에요. 같은 것을 가리키는 두 이름이에요.
- **선택적 배칭(selective batching)**: Orca의 기법이에요. 길이가 다른 요청을 한 묶음에 넣으려고, 일부 연산(예: 어텐션)만 요청별로 나눠 계산하고 나머지는 묶어서 계산해요.
- **선착순(First-Come-First-Serve, FCFS)**: 먼저 온 요청을 먼저 처리해요. vLLM이 쓰는 정책이에요(Kwon 외 4.5절).
- **선점(preemption)**: 메모리가 모자랄 때 실행 중인 요청을 잠시 빼는 일이에요. vLLM은 가장 늦게 온 요청부터 선점해요.

비유하면 **엘리베이터**예요. 층마다 서서 내릴 사람은 내리고 탈 사람은 타요. 정적 배칭은 모두 같이 탔다가 가장 높은 층 손님이 내릴 때까지 아무도 못 내리고, 1층에서 기다리는 사람도 못 타는 엘리베이터예요. 여기서 "층"이 반복 한 번이에요.

## 처음엔 이렇게 생겼어요

KV 메모리는 블록 6개(블록 하나에 토큰 4개)짜리 풀이에요. 요청이 세 개 있어요.

| 요청 | 도착 반복 | 프롬프트 | 출력 길이 |
|---|---|---|---|
| A | 1 | 5토큰 | 3토큰 |
| B | 1 | 3토큰 | 6토큰 |
| C | 2 | 6토큰 | 2토큰 |

반복마다 지키는 규칙이에요(Kwon 외 4.3절, 4.5절을 단순화했어요).

1. 실행 중인 요청(디코드)부터 챙겨요. 이번에 쓸 KV 1칸을 확보하고, 블록이 모자라면 가장 늦게 온 요청을 선점해요.
2. 남은 블록으로 대기 요청을 도착 순서대로 프리필해요. 프롬프트 전체의 블록이 있어야 들어가요.
3. 모델을 한 번 돌려요. 실행 중인 요청마다 출력 토큰 1개가 생겨요(프리필한 요청은 첫 토큰이에요).
4. 출력 길이를 다 채운 요청은 응답을 돌려받고 블록을 반납해요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"caption": "반복마다 요청이 들고 나는 연속 배칭과, 가장 긴 요청이 끝나야 풀리는 정적 배칭", "kind": "frames", "width": 720, "height": 510, "frames": [{"title": "처음", "add": [{"id": "lg", "type": "text", "x": 330, "y": 30, "label": "P 프리필 · D 디코드", "size": 18}, {"id": "ptc", "type": "text", "x": 24, "y": 30, "label": "연속 배칭", "size": 21}, {"id": "rhc", "type": "text", "x": 608, "y": 60, "label": "응답", "size": 18}, {"id": "chc1", "type": "text", "x": 121, "y": 60, "label": "1", "size": 18}, {"id": "chc2", "type": "text", "x": 183, "y": 60, "label": "2", "size": 18}, {"id": "chc3", "type": "text", "x": 245, "y": 60, "label": "3", "size": 18}, {"id": "chc4", "type": "text", "x": 307, "y": 60, "label": "4", "size": 18}, {"id": "chc5", "type": "text", "x": 369, "y": 60, "label": "5", "size": 18}, {"id": "chc6", "type": "text", "x": 431, "y": 60, "label": "6", "size": 18}, {"id": "chc7", "type": "text", "x": 493, "y": 60, "label": "7", "size": 18}, {"id": "chc8", "type": "text", "x": 555, "y": 60, "label": "8", "size": 18}, {"id": "rlcA", "type": "text", "x": 24, "y": 95, "label": "A", "size": 21}, {"id": "rlcB", "type": "text", "x": 24, "y": 137, "label": "B", "size": 21}, {"id": "rlcC", "type": "text", "x": 24, "y": 179, "label": "C", "size": 21}, {"id": "pts", "type": "text", "x": 24, "y": 266, "label": "정적 배칭", "size": 21}, {"id": "rhs", "type": "text", "x": 608, "y": 296, "label": "응답", "size": 18}, {"id": "chs1", "type": "text", "x": 121, "y": 296, "label": "1", "size": 18}, {"id": "chs2", "type": "text", "x": 183, "y": 296, "label": "2", "size": 18}, {"id": "chs3", "type": "text", "x": 245, "y": 296, "label": "3", "size": 18}, {"id": "chs4", "type": "text", "x": 307, "y": 296, "label": "4", "size": 18}, {"id": "chs5", "type": "text", "x": 369, "y": 296, "label": "5", "size": 18}, {"id": "chs6", "type": "text", "x": 431, "y": 296, "label": "6", "size": 18}, {"id": "chs7", "type": "text", "x": 493, "y": 296, "label": "7", "size": 18}, {"id": "chs8", "type": "text", "x": 555, "y": 296, "label": "8", "size": 18}, {"id": "rlsA", "type": "text", "x": 24, "y": 331, "label": "A", "size": 21}, {"id": "rlsB", "type": "text", "x": 24, "y": 373, "label": "B", "size": 21}, {"id": "rlsC", "type": "text", "x": 24, "y": 415, "label": "C", "size": 21}], "note": "위는 연속 배칭, 아래는 정적 배칭이에요. A, B 요청은 반복 1에, C 요청은 반복 2에 도착해요. KV 메모리는 블록 6개(블록 하나에 토큰 4개)예요.", "guess": {"ask": "반복 1에 연속 배칭으로 함께 도는 요청은?", "choices": ["A 하나", "A, B", "A, B, C"], "answer": ["A, B"]}}, {"title": "반복 1", "add": [{"id": "chc1", "type": "text", "x": 121, "y": 60, "label": "1", "tone": "red", "size": 18}, {"id": "gcA1", "type": "box", "x": 99, "y": 78, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "gcB1", "type": "box", "x": 99, "y": 120, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "chs1", "type": "text", "x": 121, "y": 296, "label": "1", "tone": "red", "size": 18}, {"id": "gsA1", "type": "box", "x": 99, "y": 314, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "gsB1", "type": "box", "x": 99, "y": 356, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "bu", "type": "text", "x": 104, "y": 216, "label": "3/6", "tone": "red", "size": 18}, {"id": "bl", "type": "text", "x": 24, "y": 216, "label": "블록", "size": 18}], "note": "두 방식 모두 A, B 요청을 **프리필(P)**해요. 반복 한 번에 요청마다 출력 토큰이 하나씩 생겨요. 연속 배칭은 블록 3개를 써요(A 5토큰 → 2개, B 3토큰 → 1개).", "guess": {"ask": "반복 2에 온 C 요청은 연속 배칭에서 언제 시작할까요?", "choices": ["반복 2", "반복 7"], "answer": ["반복 2"]}}, {"title": "반복 2", "add": [{"id": "chc1", "type": "text", "x": 121, "y": 60, "label": "1", "size": 18}, {"id": "chc2", "type": "text", "x": 183, "y": 60, "label": "2", "tone": "red", "size": 18}, {"id": "gcA1", "type": "box", "x": 99, "y": 78, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gcA2", "type": "box", "x": 161, "y": 78, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcB1", "type": "box", "x": 99, "y": 120, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gcB2", "type": "box", "x": 161, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcC2", "type": "box", "x": 161, "y": 162, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}, {"id": "chs1", "type": "text", "x": 121, "y": 296, "label": "1", "size": 18}, {"id": "chs2", "type": "text", "x": 183, "y": 296, "label": "2", "tone": "red", "size": 18}, {"id": "gsA1", "type": "box", "x": 99, "y": 314, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gsA2", "type": "box", "x": 161, "y": 314, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsB1", "type": "box", "x": 99, "y": 356, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gsB2", "type": "box", "x": 161, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC2", "type": "box", "x": 161, "y": 398, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 166, "y": 216, "label": "5/6", "tone": "red", "size": 18}], "note": "C 요청이 도착했어요. 연속 배칭은 남은 블록으로 **C 요청을 바로 프리필**해요. 정적 배칭은 A, B 묶음이 다 끝날 때까지 C 요청을 ==대기==시켜요.", "guess": {"ask": "반복 3에 연속 배칭이 쓰는 블록은?", "choices": ["5/6", "6/6"], "answer": ["6/6"]}}, {"title": "반복 3", "add": [{"id": "chc2", "type": "text", "x": 183, "y": 60, "label": "2", "size": 18}, {"id": "chc3", "type": "text", "x": 245, "y": 60, "label": "3", "tone": "red", "size": 18}, {"id": "gcA2", "type": "box", "x": 161, "y": 78, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcA3", "type": "box", "x": 223, "y": 78, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdcA", "type": "text", "x": 614, "y": 95, "label": "3", "tone": "blue", "size": 21}, {"id": "gcB2", "type": "box", "x": 161, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB3", "type": "box", "x": 223, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcC2", "type": "box", "x": 161, "y": 162, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gcC3", "type": "box", "x": 223, "y": 162, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdcC", "type": "text", "x": 614, "y": 179, "label": "3", "tone": "blue", "size": 21}, {"id": "chs2", "type": "text", "x": 183, "y": 296, "label": "2", "size": 18}, {"id": "chs3", "type": "text", "x": 245, "y": 296, "label": "3", "tone": "red", "size": 18}, {"id": "gsA2", "type": "box", "x": 161, "y": 314, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsA3", "type": "box", "x": 223, "y": 314, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsB2", "type": "box", "x": 161, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB3", "type": "box", "x": 223, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC3", "type": "box", "x": 223, "y": 398, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 228, "y": 216, "label": "6/6", "tone": "red", "size": 18}], "note": "연속 배칭에서 블록이 **6/6**으로 꽉 찼어요(B 요청이 5토큰째에 블록을 하나 더 받았어요). A, C 요청이 출력을 다 채워서 **이번 반복이 끝나자마자 응답**을 돌려받고 블록을 반납해요.", "guess": {"ask": "정적 배칭에서 A 요청의 응답은 언제 돌아갈까요?", "choices": ["반복 3", "반복 6"], "answer": ["반복 6"]}}, {"title": "반복 4", "add": [{"id": "chc3", "type": "text", "x": 245, "y": 60, "label": "3", "size": 18}, {"id": "chc4", "type": "text", "x": 307, "y": 60, "label": "4", "tone": "red", "size": 18}, {"id": "gcA3", "type": "box", "x": 223, "y": 78, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB3", "type": "box", "x": 223, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB4", "type": "box", "x": 285, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gcC3", "type": "box", "x": 223, "y": 162, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "chs3", "type": "text", "x": 245, "y": 296, "label": "3", "size": 18}, {"id": "chs4", "type": "text", "x": 307, "y": 296, "label": "4", "tone": "red", "size": 18}, {"id": "gsA3", "type": "box", "x": 223, "y": 314, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsA4", "type": "box", "x": 285, "y": 314, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "gsB3", "type": "box", "x": 223, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB4", "type": "box", "x": 285, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC4", "type": "box", "x": 285, "y": 398, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 290, "y": 216, "label": "2/6", "tone": "red", "size": 18}], "note": "연속 배칭은 B 요청 혼자 남았고, 비운 블록 4개는 새 요청이 오면 바로 쓸 수 있어요. 정적 배칭에서는 A 요청이 이미 끝났는데도 묶음에 묶여 ==대기==해요."}, {"title": "반복 5", "add": [{"id": "chc4", "type": "text", "x": 307, "y": 60, "label": "4", "size": 18}, {"id": "chc5", "type": "text", "x": 369, "y": 60, "label": "5", "tone": "red", "size": 18}, {"id": "gcB4", "type": "box", "x": 285, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB5", "type": "box", "x": 347, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "chs4", "type": "text", "x": 307, "y": 296, "label": "4", "size": 18}, {"id": "chs5", "type": "text", "x": 369, "y": 296, "label": "5", "tone": "red", "size": 18}, {"id": "gsA5", "type": "box", "x": 347, "y": 314, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "gsB4", "type": "box", "x": 285, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB5", "type": "box", "x": 347, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "gsC5", "type": "box", "x": 347, "y": 398, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 352, "y": 216, "label": "2/6", "tone": "red", "size": 18}], "note": "B 요청이 계속 디코드해요. 정적 배칭의 A, C 요청은 여전히 기다려요."}, {"title": "반복 6", "add": [{"id": "chc5", "type": "text", "x": 369, "y": 60, "label": "5", "size": 18}, {"id": "chc6", "type": "text", "x": 431, "y": 60, "label": "6", "tone": "red", "size": 18}, {"id": "gcB5", "type": "box", "x": 347, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gcB6", "type": "box", "x": 409, "y": 120, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdcB", "type": "text", "x": 614, "y": 137, "label": "6", "tone": "blue", "size": 21}, {"id": "chs5", "type": "text", "x": 369, "y": 296, "label": "5", "size": 18}, {"id": "chs6", "type": "text", "x": 431, "y": 296, "label": "6", "tone": "red", "size": 18}, {"id": "gsA6", "type": "box", "x": 409, "y": 314, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "rdsA", "type": "text", "x": 614, "y": 331, "label": "6", "tone": "blue", "size": 21}, {"id": "gsB5", "type": "box", "x": 347, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsB6", "type": "box", "x": 409, "y": 356, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdsB", "type": "text", "x": 614, "y": 373, "label": "6", "tone": "blue", "size": 21}, {"id": "gsC6", "type": "box", "x": 409, "y": 398, "w": 56, "h": 34, "label": "대기", "tone": "yellow", "fill": "hachure", "size": 18}, {"id": "bu", "type": "text", "x": 414, "y": 216, "label": "2/6", "tone": "red", "size": 18}], "note": "B 요청이 출력 6개를 다 채웠어요. 연속 배칭은 모든 요청이 끝났어요. 정적 배칭은 이제야 묶음이 끝나서 **A, B 요청이 함께 응답**을 받아요.", "guess": {"ask": "정적 배칭에서 C 요청은 언제 끝날까요?", "choices": ["반복 7", "반복 8"], "answer": ["반복 8"]}}, {"title": "반복 7", "remove": ["bu", "bl"], "add": [{"id": "chc6", "type": "text", "x": 431, "y": 60, "label": "6", "size": 18}, {"id": "chc7", "type": "text", "x": 493, "y": 60, "label": "7", "tone": "red", "size": 18}, {"id": "gcB6", "type": "box", "x": 409, "y": 120, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "chs6", "type": "text", "x": 431, "y": 296, "label": "6", "size": 18}, {"id": "chs7", "type": "text", "x": 493, "y": 296, "label": "7", "tone": "red", "size": 18}, {"id": "gsB6", "type": "box", "x": 409, "y": 356, "w": 56, "h": 34, "label": "D", "size": 19}, {"id": "gsC7", "type": "box", "x": 471, "y": 398, "w": 56, "h": 34, "label": "P", "tone": "red", "size": 19}], "note": "정적 배칭은 묶음이 끝났으니 이제야 C 요청을 새 묶음으로 **프리필**해요. C 요청은 반복 2에 왔는데 반복 7에 시작했어요."}, {"title": "반복 8", "add": [{"id": "chc7", "type": "text", "x": 493, "y": 60, "label": "7", "size": 18}, {"id": "chc8", "type": "text", "x": 555, "y": 60, "label": "8", "tone": "red", "size": 18}, {"id": "chs7", "type": "text", "x": 493, "y": 296, "label": "7", "size": 18}, {"id": "chs8", "type": "text", "x": 555, "y": 296, "label": "8", "tone": "red", "size": 18}, {"id": "gsC7", "type": "box", "x": 471, "y": 398, "w": 56, "h": 34, "label": "P", "size": 19}, {"id": "gsC8", "type": "box", "x": 533, "y": 398, "w": 56, "h": 34, "label": "D", "tone": "red", "size": 19}, {"id": "rdsC", "type": "text", "x": 614, "y": 415, "label": "8", "tone": "blue", "size": 21}, {"id": "sum0", "type": "text", "x": 24, "y": 458, "label": "도착부터 응답까지 걸린 반복 (연속 vs 정적)", "size": 18}, {"id": "sum", "type": "text", "x": 24, "y": 486, "label": "A 3 vs 6 · B 6 vs 6 · C 2 vs 7", "tone": "blue", "size": 19}], "note": "정적 배칭도 끝났어요. 도착부터 응답까지 걸린 반복은 A 3 대 6, B 6 대 6, C ==2 대 7==예요. 가장 긴 B 요청만 같아요."}]}
```
:::

가로가 반복 번호, 세로가 요청이에요. P 칸은 프리필, D 칸은 디코드, 노란 "대기" 칸은 일하지 않고 기다리는 칸이에요. 빨강은 이번 반복, 오른쪽 파란 숫자는 응답을 돌려받은 반복이에요. 위쪽 "블록" 줄은 연속 배칭이 그 반복에 쓴 KV 블록 수예요.

같은 규칙을 코드로 돌려 봐요. 마지막 부분은 블록을 5개로 줄였을 때예요.

```python
import math

B = 4                                                    # 블록 크기(토큰 4개)
REQS = {"A": (1, 5, 3), "B": (1, 3, 6), "C": (2, 6, 2)}  # 이름: (도착 반복, 프롬프트, 출력 길이)

def blocks(kv):
    return math.ceil(kv / B)

def simulate(pool):
    waiting, running, made, done, t = list(REQS), {}, {}, {}, 0
    used = lambda: sum(blocks(kv) for kv in running.values())
    while len(done) < len(REQS):
        t += 1
        log = []
        # 1) 실행 중인 요청(디코드)부터: 이번 반복에 KV 1칸씩 더 써요
        for name in sorted(running, key=lambda n: REQS[n][0]):
            if name not in running:
                continue
            while blocks(running[name] + 1) > blocks(running[name]) and used() + 1 > pool:
                victim = max(running, key=lambda n: (REQS[n][0], n))  # 가장 늦게 온 요청을 선점
                del running[victim]
                waiting.insert(0, victim)
                log.append(f"{victim} 선점")
                if victim == name:
                    break
            if name in running:
                running[name] += 1
        # 2) 남은 블록으로 대기 요청을 도착 순서대로 프리필. 선점된 요청은 만든 출력까지 다시 계산
        for name in list(waiting):
            arrive, prompt, _ = REQS[name]
            if arrive > t:
                continue
            need = prompt + made.get(name, 0)
            if used() + blocks(need) > pool:
                break
            waiting.remove(name)
            running[name] = need
            log.append(f"{name} 프리필 {need}토큰")
        # 3) 모델을 한 번 실행: 실행 중인 요청마다 출력 토큰 1개
        for name in running:
            made[name] = made.get(name, 0) + 1
        state = ", ".join(f"{n}(KV {kv}, 블록 {blocks(kv)}, 출력 {made[n]})" for n, kv in running.items())
        print(f"반복 {t}: {' / '.join(log) or '-'} | {state} | 블록 {used()}/{pool}")
        for name in [n for n in running if made[n] == REQS[n][2]]:
            del running[name]
            done[name] = t
    return done

done = simulate(pool=6)
print("끝난 반복:", done, "/ 도착부터 걸린 반복:", {n: done[n] - REQS[n][0] + 1 for n in sorted(done)})

ab = max(REQS["A"][2], REQS["B"][2])
print("정적 배칭 끝난 반복:", {"A": ab, "B": ab, "C": ab + REQS["C"][2]})

print("--- 블록 5개일 때 ---")
simulate(pool=5)
```

실행 결과

```text
반복 1: A 프리필 5토큰 / B 프리필 3토큰 | A(KV 5, 블록 2, 출력 1), B(KV 3, 블록 1, 출력 1) | 블록 3/6
반복 2: C 프리필 6토큰 | A(KV 6, 블록 2, 출력 2), B(KV 4, 블록 1, 출력 2), C(KV 6, 블록 2, 출력 1) | 블록 5/6
반복 3: - | A(KV 7, 블록 2, 출력 3), B(KV 5, 블록 2, 출력 3), C(KV 7, 블록 2, 출력 2) | 블록 6/6
반복 4: - | B(KV 6, 블록 2, 출력 4) | 블록 2/6
반복 5: - | B(KV 7, 블록 2, 출력 5) | 블록 2/6
반복 6: - | B(KV 8, 블록 2, 출력 6) | 블록 2/6
끝난 반복: {'A': 3, 'C': 3, 'B': 6} / 도착부터 걸린 반복: {'A': 3, 'B': 6, 'C': 2}
정적 배칭 끝난 반복: {'A': 6, 'B': 6, 'C': 8}
--- 블록 5개일 때 ---
반복 1: A 프리필 5토큰 / B 프리필 3토큰 | A(KV 5, 블록 2, 출력 1), B(KV 3, 블록 1, 출력 1) | 블록 3/5
반복 2: C 프리필 6토큰 | A(KV 6, 블록 2, 출력 2), B(KV 4, 블록 1, 출력 2), C(KV 6, 블록 2, 출력 1) | 블록 5/5
반복 3: C 선점 | A(KV 7, 블록 2, 출력 3), B(KV 5, 블록 2, 출력 3) | 블록 4/5
반복 4: C 프리필 7토큰 | B(KV 6, 블록 2, 출력 4), C(KV 7, 블록 2, 출력 2) | 블록 4/5
반복 5: - | B(KV 7, 블록 2, 출력 5) | 블록 2/5
반복 6: - | B(KV 8, 블록 2, 출력 6) | 블록 2/5
```

블록이 5개면 반복 3에서 B 요청이 새 블록을 받지 못해요. 그래서 가장 늦게 온 C 요청을 선점해 블록을 비우고, 반복 4에 C 요청의 프롬프트 6토큰과 이미 만든 출력 1토큰을 합친 7토큰을 다시 프리필해요. Kwon 외 4.5절의 재계산 방식이 이거예요. 생성된 토큰을 프롬프트 뒤에 이어 붙여, 프롬프트 단계 한 번으로 키·값을 다시 만들어요.

## 왜 이렇게 돼요?

1. 출력 길이는 미리 알 수 없어요. 요청 단위로 묶으면 묶음의 수명이 가장 긴 요청에 맞춰져요.
2. 반복 한 번은 요청마다 토큰 하나를 만드는 독립된 일이에요. 그러니 반복과 반복 사이는 묶음을 바꿔도 되는 자연스러운 경계예요.
3. 경계마다 끝난 요청을 빼면 그 요청은 바로 응답을 받고, 빈자리(메모리)는 새 요청이 바로 써요. 새 요청은 묶음 전체가 아니라 반복 한 번만 기다리면 돼요(Kwon 외 2.3절).
4. 이렇게 하려면 KV 메모리도 작은 단위로 잡고 돌려줄 수 있어야 해요. Kwon 외 9절은 Orca의 반복 단위 스케줄링과 PagedAttention이 서로 보완하는 기법이고, 잦은 넣고 빼기가 메모리 관리를 더 어렵게 만들어서 PagedAttention이 더 중요해진다고 말해요.

::: why
"반복 한 번 = 요청마다 토큰 하나"라서 반복 사이마다 묶음을 바꿀 수 있어요. 바꿀 수 있으니 끝난 요청은 바로 나가고, 새 요청은 바로 들어와요.
:::

## 이럴 땐 조심해요

- **메모리가 모자랄 때**: 위 블록 5개 예처럼 선점이 일어나고, 선점된 요청은 재계산 비용과 지연을 떠안아요. vLLM 문서는 선점이 잦으면 `gpu_memory_utilization` 값을 기본값으로 두거나 올리고, `max_num_seqs` 값이나 `max_num_batched_tokens` 값을 줄여 한 묶음의 요청 수를 줄이라고 안내해요.
- **프리필이 디코드를 막아요**: 긴 프롬프트의 프리필이 한 반복을 오래 잡으면, 그동안 다른 요청의 다음 토큰이 늦어져요.
- **길이가 다른 요청 묶기**: 같은 묶음에 길이가 제각각인 요청을 넣으려면, 패딩 없이 처리하는 커널이나 Orca의 선택적 배칭 같은 장치가 필요해요.
- **위 시뮬레이션의 단순화**: 반복마다 걸리는 시간이 같다고 봤고, 프리필을 한 반복에 통째로 넣었어요. 정적 배칭 쪽은 메모리를 따지지 않았어요. 실제 반복 시간은 묶음 안의 토큰 수에 따라 달라요.

**지금의 vLLM(2026-12-21 문서 기준).** V1 버전에서는 청크 프리필이 가능하면 기본으로 켜져 있어요. 스케줄러는 대기 중인 디코드 요청을 먼저 모두 묶고, `max_num_batched_tokens` 예산이 남으면 프리필을 넣어요. 예산에 안 들어가는 프리필은 조각으로 나눠요. 선점의 기본 방식은 재계산(RECOMPUTE)이에요. 설정 이름과 기본값은 버전마다 바뀌니까 문서에서 다시 확인해야 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**정적 배칭: 묶음째로**

```python
for batch in batches:
    run_until_all_done(batch)   # 가장 긴 요청까지 기다려요
```

빨리 끝난 요청도 묶음이 끝날 때 함께 결과를 넘겨요. 새 요청은 다음 묶음까지 기다려요.
:::
::: col
**연속 배칭: 반복마다**

```python
while active or queue:
    admit(queue, active)     # 자리 나면 합류
    step_all(active)         # 모두 한 토큰씩
    retire_finished(active)  # 끝난 것은 바로 응답
```

한 바퀴(반복)마다 끝난 요청을 빼고 새 요청을 넣어요.
:::
::::

운영체제의 CPU 스케줄링과도 닮았어요. 운영체제는 CPU 시간을 짧게 조각내 여러 프로세스에 돌려 쓰고, 필요하면 선점해요. 연속 배칭은 GPU의 반복 한 번을 단위로 요청들을 넣고 빼고 선점해요. 다른 점은, CPU는 한 조각에 프로세스 하나를 돌리지만, 연속 배칭은 한 반복에 실행 중인 요청 모두를 한 번의 순전파로 함께 처리한다는 거예요.

::: fold
**JavaScript를 안다면**

정적 배칭은 묶음마다 `Promise.all` 메서드를 기다리는 모양이에요. 가장 늦은 약속이 끝나야 다음으로 넘어가요. 연속 배칭은 이벤트 루프(event loop)처럼 한 바퀴마다 끝난 것을 빼고 새것을 넣어요.

```js
// 정적 배칭: 묶음 전체가 끝나야 다음 묶음
for (const batch of batches) {
  await Promise.all(batch.map(run));
}

// 연속 배칭: 한 바퀴마다 끝난 것 빼고 새것 넣기
while (active.length || queue.length) {
  admit(queue, active);
  stepAll(active);
  retireFinished(active);
}
```

다른 점도 있어요. 이벤트 루프는 일을 하나씩 처리하지만, 연속 배칭은 한 바퀴에 실행 중인 요청 모두를 함께 처리해요.
:::

## 스스로 확인해 봐요

::: check
정적 배칭에서 A 요청의 응답이 반복 3이 아니라 6에 돌아가는 이유를 설명해 보세요.

A, B 두 요청이 한 묶음이라서, 묶음은 가장 긴 B 요청(출력 6토큰)이 끝나는 반복 6에야 끝나요. 그때 A 요청의 결과도 함께 돌려줘요.
:::

::: check
블록 5개 예에서 B 요청 대신 C 요청이 선점된 이유는 무엇일까요?

vLLM의 정책이 선착순(FCFS)이라서, 블록이 모자라면 가장 늦게 도착한 요청부터 선점해요. C 요청이 반복 2에 도착해서 가장 늦어요.
:::

::: check
안 보고 연속 배칭의 반복 2와 3을 다시 그려 보세요. 반복 3에서 B 요청만 새 블록이 필요한 이유는 뭘까요?

B 요청의 KV가 4토큰에서 5토큰이 되며 블록 경계(4)를 넘기 때문이에요. A 요청은 6 → 7, C 요청은 6 → 7이라서 둘 다 블록 2개(8칸) 안에 있어요.
:::
