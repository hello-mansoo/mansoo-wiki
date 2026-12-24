---
{
  "title": "CPU·메모리·캐시 계층",
  "titleEn": "Memory Hierarchy · Cache · Locality",
  "summary": "작고 빠른 캐시가 큰 메모리의 일부를 줄 단위로 복사해 둬요. 순서대로 읽는 코드가 빠른 이유예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["cache","locality","memory","performance"],
  "links": [
    {"to":"algorithms/array","kind":"builds_on","reason":"배열은 원소가 메모리에 붙어 있어서, 캐시가 한 줄을 가져올 때 다음 원소들도 함께 들어와요. 캐시의 공간 지역성이 바로 배열의 이 배치에서 나와요."},
    {"to":"algorithms/linked-list","kind":"contrasts","reason":"연결 리스트의 노드는 메모리 여기저기에 흩어져 있어서 다음 노드로 갈 때마다 캐시가 새 줄을 가져와야 할 수 있어요. 같은 O(N) 순회라도 배열보다 느린 이유예요."},
    {"to":"cs/virtual-memory","kind":"then","reason":"가상 메모리의 페이지도 '자주 쓰는 일부만 빠른 곳에 둔다'는 캐시 규칙을 한 층 아래(주메모리와 디스크)에서 쓰는 거예요."},
    {"to":"data-db/index-btree","kind":"related","reason":"B+트리는 노드 하나를 디스크 페이지 크기에 맞춰서 한 번 읽을 때 키를 많이 가져와요. 캐시 라인과 같은 '덩어리째 가져오기' 규칙이에요."},
    {"to":"cs/cache-cdn","kind":"related","reason":"HTTP 캐시와 CDN도 CPU 캐시처럼 가까운 곳에 사본을 두고, 적중하면 먼 곳까지 가지 않아요. 적중·실패와 내보내기 규칙이 같은 모양이에요."}
  ],
  "sources": [
    {"title":"Computer Systems: A Programmer's Perspective, 3rd ed., Ch. 6 The Memory Hierarchy (§6.2 Locality, §6.4 Cache Memories)","publisher":"Pearson","kind":"book","accessed":"2026-12-21"},
    {"title":"Computer Architecture: A Quantitative Approach, 6th ed., Ch. 2 Memory Hierarchy Design","publisher":"Morgan Kaufmann","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

같은 칸을 같은 횟수만큼 더하는데, 반복 순서만 바꿨더니 몇 배 느려질 수 있을까요? 네, 정말 그래요.

CPU는 계산을 아주 빨리 하지만, 주메모리(RAM)에서 값을 가져오는 데는 그보다 훨씬 오래 걸려요. 대략적인 자릿수로만 말하면, 주메모리에 한 번 다녀오는 시간은 덧셈 한 번의 수백 배쯤이에요(칩마다 달라요). 크고 빠른 메모리는 너무 비싸서 만들 수 없어요. 그래서 컴퓨터는 **작고 빠른 저장소를 여러 층으로 두고, 곧 쓸 것 같은 데이터를 위층에 복사**해 둬요. 이 구조를 알면 "순서만 바꿨는데 느려졌다"를 설명할 수 있어요.

## 이름부터 알고 가요

- **메모리 계층(memory hierarchy)**: 위에서부터 레지스터(register) → 캐시(cache, L1·L2·L3) → 주메모리(main memory, DRAM) → 저장 장치(SSD·디스크)로 쌓인 구조예요. 위로 갈수록 작고 빠르고 비싸요.
- **캐시 라인(cache line)**: 캐시가 아래층에서 가져오는 최소 단위예요. 값 하나만 필요해도 그 값이 든 줄 전체를 가져와요. 이 페이지를 쓴 Apple M1 맥에서 `sysctl hw.cachelinesize` 명령은 128바이트라고 보고했어요(8바이트 실수 16개).
- **적중(hit)과 실패(miss)**: 찾는 데이터가 캐시에 있으면 적중, 없어서 아래층에 다녀와야 하면 실패예요.
- **내보내기(eviction)**: 캐시가 꽉 찼을 때 한 줄을 버리는 일이에요. 여기서는 가장 오래 안 쓴 줄을 버리는 LRU(Least Recently Used) 규칙을 써요.
- **지역성(locality)**: 방금 쓴 데이터를 곧 다시 쓰는 경향(시간 지역성, temporal)과 방금 쓴 주소 옆을 곧 쓰는 경향(공간 지역성, spatial)이에요. 캐시가 통하는 이유예요.
- **행 우선(row-major)**: 2차원 표를 메모리에 한 행씩 이어 붙여 놓는 방식이에요. r행 c열은 r × 4 + c번 칸에 있어요(열이 4개일 때).

비유하면 도서관이에요. 책상(캐시)은 좁고 서가(주메모리)는 멀어요. 서가에 갈 때 책 한 권만 들고 오지 않고 그 칸의 책 한 묶음을 통째로 가져오죠. 다음에 펼칠 책이 그 묶음 안에 있으면 일어날 필요가 없어요.

## 한 칸씩 따라가 봐요

손으로 따라갈 수 있게 아주 작은 기계를 가정해요. 4×4 행렬의 원소 16개가 주메모리 0~15번 칸에 행 우선으로 놓여 있어요. 캐시 한 줄은 칸 4개라서, 행렬의 한 행이 곧 한 줄이에요. 캐시는 두 줄까지 담고 처음엔 비어 있어요. 이 16칸을 행 우선과 열 우선, 두 순서로 읽어 봐요.

::: sketch
```json
{"caption": "4×4 행렬을 행 우선으로, 그다음 열 우선으로 읽을 때: 캐시는 2줄, 한 줄은 칸 4개", "kind": "frames", "width": 760, "height": 420, "frames": [{"title": "처음 (행 우선)", "add": [{"id": "mode", "type": "text", "x": 500, "y": 46, "label": "행 우선 순서", "tone": "blue", "size": 22}, {"id": "order", "type": "text", "x": 500, "y": 80, "label": "칸 0, 1, 2, 3, 4, …", "tone": "mute", "size": 18}, {"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 16칸을 차례로 읽어요", "size": 20}, {"id": "lc", "type": "text", "x": 24, "y": 158, "label": "캐시", "tone": "mute", "size": 20}, {"id": "lm", "type": "text", "x": 24, "y": 254, "label": "주메모리", "tone": "mute", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "비어 있음", "tone": "gray", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "비어 있음", "tone": "gray", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "줄 0", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "줄 1", "tone": "mute", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "size": 19}, {"id": "ml2", "type": "text", "x": 372, "y": 342, "label": "줄 2", "tone": "mute", "size": 18}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "size": 19}, {"id": "ml3", "type": "text", "x": 372, "y": 386, "label": "줄 3", "tone": "mute", "size": 18}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "size": 19}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 0 · 적중 0", "size": 22}, {"id": "logl", "type": "text", "x": 500, "y": 242, "label": "기록 (M 실패 · H 적중)", "tone": "mute", "size": 18}], "note": "16칸짜리 행렬이 주메모리에 행 우선으로 놓여 있어요. 칸 4개가 한 줄이라 행렬의 한 행이 곧 캐시 한 줄이에요. 캐시는 비어 있고, 두 줄까지 담아요.", "guess": {"ask": "칸 0을 읽어요. 캐시에 있을까요?", "choices": ["있어요", "없어요"], "answer": ["없어요"]}}, {"title": "칸 0: 실패", "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 칸 0 읽기", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 0 (칸 0~3)", "tone": "red", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "줄 0", "tone": "red", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "red", "size": 19}, {"id": "down0", "type": "arrow", "x": 190, "y": 230, "x2": 190, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 202, "y": 208, "label": "실패 → 줄째 복사", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 1 · 적중 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M", "size": 20}], "note": "칸 0을 찾는데 캐시가 비어 있어요. **실패**예요. 아래층(주메모리)까지 내려가서 칸 0 하나가 아니라 ==줄 0 전체(칸 0~3)==를 복사해 올려요.", "guess": {"ask": "다음 칸 1, 2, 3은 적중일까요, 실패일까요?", "choices": ["적중", "실패"], "answer": ["적중"]}}, {"title": "칸 1~3: 적중", "remove": ["down0", "downt"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 칸 1, 2, 3 읽기", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 0 (칸 0~3)", "tone": "blue", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "줄 0", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "done", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "red", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "tone": "red", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "tone": "red", "size": 19}, {"id": "up", "type": "arrow", "x": 190, "y": 132, "x2": 190, "y2": 72, "tone": "blue"}, {"id": "upt", "type": "text", "x": 202, "y": 102, "label": "적중", "tone": "blue", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 1 · 적중 3", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M H H H", "size": 20}], "note": "칸 1, 2, 3은 방금 가져온 줄 0에 이미 들어 있어요. 아래층까지 갈 필요 없이 세 번 모두 **적중**이에요."}, {"title": "칸 4: 실패", "remove": ["up", "upt"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 칸 4 읽기", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 0 (칸 0~3)", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "줄 1 (칸 4~7)", "tone": "red", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "done", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "tone": "done", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "tone": "done", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "줄 1", "tone": "red", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "red", "size": 19}, {"id": "down0", "type": "arrow", "x": 360, "y": 230, "x2": 360, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 372, "y": 208, "label": "실패 → 줄째 복사", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 2 · 적중 3", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M H H H M", "size": 20}], "note": "칸 4는 줄 1에 있어서 다시 **실패**예요. 줄 1을 통째로 가져와 빈 자리에 둬요. 이제 캐시가 꽉 찼어요.", "guess": {"ask": "16칸을 다 읽으면 실패는 몇 번일까요?", "choices": ["4번", "8번", "16번"], "answer": ["4번"]}}, {"title": "행 우선 끝", "remove": ["down0", "downt"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 16칸을 다 읽었어요", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 2 (칸 8~11)", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "줄 3 (칸 12~15)", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "줄 1", "tone": "mute", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "done", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "tone": "done", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "tone": "done", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "tone": "done", "size": 19}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "tone": "done", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "tone": "done", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "tone": "done", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "tone": "done", "size": 19}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "tone": "done", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "tone": "done", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "tone": "done", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "tone": "done", "size": 19}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 4 · 적중 12", "tone": "blue", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M H H H M H H H", "size": 20}, {"id": "log2", "type": "text", "x": 500, "y": 304, "label": "M H H H M H H H", "size": 20}], "note": "같은 식으로 줄마다 첫 칸에서 한 번만 실패해요. 16칸을 읽는 동안 실패 **4**번, 적중 **12**번이에요. 가져온 줄을 ==끝까지 다 썼어요==."}, {"title": "열 우선: 칸 0, 4", "remove": ["log2"], "add": [{"id": "mode", "type": "text", "x": 500, "y": 46, "label": "열 우선 순서", "tone": "blue", "size": 22}, {"id": "order", "type": "text", "x": 500, "y": 80, "label": "칸 0, 4, 8, 12, 1, …", "tone": "mute", "size": 18}, {"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 칸 0, 4 읽기", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 0 (칸 0~3)", "tone": "red", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "줄 1 (칸 4~7)", "tone": "red", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "줄 0", "tone": "red", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "red", "size": 19}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "줄 1", "tone": "red", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "red", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "size": 19}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "size": 19}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "size": 19}, {"id": "down0", "type": "arrow", "x": 190, "y": 230, "x2": 190, "y2": 184, "tone": "red"}, {"id": "down1", "type": "arrow", "x": 360, "y": 230, "x2": 360, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 372, "y": 208, "label": "실패 → 줄째 복사", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 2 · 적중 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M", "size": 20}], "note": "이번엔 캐시를 비우고 열 우선으로 읽어요. 칸 0(줄 0)도, 바로 다음 칸 4(줄 1)도 **실패**예요. 줄마다 한 칸만 쓰고 다음 줄로 건너뛰어요.", "guess": {"ask": "칸 8(줄 2)을 넣으려면 어느 줄을 내보낼까요?", "choices": ["줄 0", "줄 1"], "answer": ["줄 0"]}}, {"title": "칸 8: 줄 0 내보냄", "remove": ["down1"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 칸 8 읽기", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 2 (칸 8~11)", "tone": "red", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "줄 1 (칸 4~7)", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "줄 0", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 110, "y": 236, "w": 56, "h": 36, "label": "0", "tone": "done", "size": 19}, {"id": "ml1", "type": "text", "x": 372, "y": 298, "label": "줄 1", "tone": "mute", "size": 18}, {"id": "m4", "type": "box", "x": 110, "y": 280, "w": 56, "h": 36, "label": "4", "tone": "done", "size": 19}, {"id": "ml2", "type": "text", "x": 372, "y": 342, "label": "줄 2", "tone": "red", "size": 18}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "tone": "red", "size": 19}, {"id": "downt", "type": "text", "x": 202, "y": 208, "label": "실패 → 줄째 복사", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 3 · 적중 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M", "size": 20}, {"id": "evict", "type": "text", "x": 500, "y": 350, "label": "내보낸 줄: 0", "tone": "gray", "size": 20}], "note": "칸 8은 줄 2에 있어요. 캐시가 꽉 차서 한 줄을 내보내야 해요. 가장 오래 안 쓴 **줄 0**을 내보내고(LRU) 그 자리에 줄 2를 둬요."}, {"title": "칸 12: 줄 1 내보냄", "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 칸 12 읽기", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 2 (칸 8~11)", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "줄 3 (칸 12~15)", "tone": "red", "size": 19}, {"id": "ml2", "type": "text", "x": 372, "y": 342, "label": "줄 2", "tone": "mute", "size": 18}, {"id": "m8", "type": "box", "x": 110, "y": 324, "w": 56, "h": 36, "label": "8", "tone": "done", "size": 19}, {"id": "ml3", "type": "text", "x": 372, "y": 386, "label": "줄 3", "tone": "red", "size": 18}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "tone": "red", "size": 19}, {"id": "down0", "type": "arrow", "x": 360, "y": 230, "x2": 360, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 372, "y": 208, "label": "실패 → 줄째 복사", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 4 · 적중 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M M", "size": 20}, {"id": "evict", "type": "text", "x": 500, "y": 350, "label": "내보낸 줄: 1", "tone": "gray", "size": 20}], "note": "칸 12(줄 3)도 실패예요. 이번엔 **줄 1**을 내보내요. 줄 0과 줄 1의 나머지 칸은 한 번도 못 쓰고 쫓겨났어요.", "guess": {"ask": "다음은 칸 1이에요. 적중할까요?", "choices": ["적중", "실패"], "answer": ["실패"]}}, {"title": "칸 1: 또 실패", "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 칸 1 읽기", "tone": "red", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 0 (칸 0~3)", "tone": "red", "size": 19}, {"id": "s1", "type": "box", "x": 280, "y": 136, "w": 160, "h": 44, "label": "줄 3 (칸 12~15)", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "줄 0", "tone": "red", "size": 18}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "red", "size": 19}, {"id": "ml3", "type": "text", "x": 372, "y": 386, "label": "줄 3", "tone": "mute", "size": 18}, {"id": "m12", "type": "box", "x": 110, "y": 368, "w": 56, "h": 36, "label": "12", "tone": "done", "size": 19}, {"id": "down0", "type": "arrow", "x": 190, "y": 230, "x2": 190, "y2": 184, "tone": "red"}, {"id": "downt", "type": "text", "x": 202, "y": 208, "label": "실패 → 줄째 복사", "tone": "red", "size": 18}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 5 · 적중 0", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M M M", "size": 20}, {"id": "evict", "type": "text", "x": 500, "y": 350, "label": "내보낸 줄: 2", "tone": "gray", "size": 20}], "note": "두 번째 열의 첫 칸(**1**)은 줄 0에 있는데, 줄 0은 방금 내보냈어요. 그래서 ==또 아래층까지== 가야 해요.", "guess": {"ask": "열 우선으로 16칸을 다 읽으면 적중은 몇 번일까요?", "choices": ["0번", "4번", "12번"], "answer": ["0번"]}}, {"title": "열 우선 끝", "remove": ["down0", "downt", "evict"], "add": [{"id": "cpu", "type": "box", "x": 110, "y": 24, "w": 330, "h": 44, "label": "CPU: 16칸을 다 읽었어요", "size": 20}, {"id": "s0", "type": "box", "x": 110, "y": 136, "w": 160, "h": 44, "label": "줄 2 (칸 8~11)", "size": 19}, {"id": "ml0", "type": "text", "x": 372, "y": 254, "label": "줄 0", "tone": "mute", "size": 18}, {"id": "m1", "type": "box", "x": 174, "y": 236, "w": 56, "h": 36, "label": "1", "tone": "done", "size": 19}, {"id": "m2", "type": "box", "x": 238, "y": 236, "w": 56, "h": 36, "label": "2", "tone": "done", "size": 19}, {"id": "m3", "type": "box", "x": 302, "y": 236, "w": 56, "h": 36, "label": "3", "tone": "done", "size": 19}, {"id": "m5", "type": "box", "x": 174, "y": 280, "w": 56, "h": 36, "label": "5", "tone": "done", "size": 19}, {"id": "m6", "type": "box", "x": 238, "y": 280, "w": 56, "h": 36, "label": "6", "tone": "done", "size": 19}, {"id": "m7", "type": "box", "x": 302, "y": 280, "w": 56, "h": 36, "label": "7", "tone": "done", "size": 19}, {"id": "m9", "type": "box", "x": 174, "y": 324, "w": 56, "h": 36, "label": "9", "tone": "done", "size": 19}, {"id": "m10", "type": "box", "x": 238, "y": 324, "w": 56, "h": 36, "label": "10", "tone": "done", "size": 19}, {"id": "m11", "type": "box", "x": 302, "y": 324, "w": 56, "h": 36, "label": "11", "tone": "done", "size": 19}, {"id": "m13", "type": "box", "x": 174, "y": 368, "w": 56, "h": 36, "label": "13", "tone": "done", "size": 19}, {"id": "m14", "type": "box", "x": 238, "y": 368, "w": 56, "h": 36, "label": "14", "tone": "done", "size": 19}, {"id": "m15", "type": "box", "x": 302, "y": 368, "w": 56, "h": 36, "label": "15", "tone": "done", "size": 19}, {"id": "count", "type": "text", "x": 500, "y": 150, "label": "실패 16 · 적중 0", "tone": "red", "size": 22}, {"id": "log1", "type": "text", "x": 500, "y": 274, "label": "M M M M M M M M", "size": 20}, {"id": "log2", "type": "text", "x": 500, "y": 304, "label": "M M M M M M M M", "size": 20}], "note": "열 우선은 16번 읽는 동안 **16번 모두 실패**예요. 더한 칸과 횟수는 행 우선과 똑같은데, 아래층에 다녀온 횟수가 4배예요."}]}
```
:::

위에서 아래로 CPU, 캐시, 주메모리 순이에요. 빨간 화살표는 실패해서 아래층에서 줄을 복사해 오는 길이고, 파란 화살표는 캐시에서 바로 꺼낸 적중이에요. 흐린 칸은 이미 읽은 칸이에요.

같은 일을 코드로 세어 봐요.

```python
from collections import OrderedDict

N = 4            # 4×4 행렬, 원소는 행 우선으로 0..15번 칸에 놓여요
LINE = 4         # 캐시 한 줄 = 칸 4개
CAP = 2          # 캐시에 줄 2개까지

def run(order):
    cache = OrderedDict()            # 줄 번호, 오래 안 쓴 것이 앞
    log = ""
    for r, c in order:
        line = (r * N + c) // LINE   # 이 칸이 든 줄 번호
        if line in cache:
            cache.move_to_end(line)  # 방금 썼으니 맨 뒤로
            log += "H"
        else:
            log += "M"
            cache[line] = True
            if len(cache) > CAP:
                cache.popitem(last=False)   # 가장 오래 안 쓴 줄을 내보내요
    return log

row = [(r, c) for r in range(N) for c in range(N)]
col = [(r, c) for c in range(N) for r in range(N)]
for name, order in [("행 우선", row), ("열 우선", col)]:
    log = run(order)
    print(f"{name}: {log}  실패 {log.count('M')} / 적중 {log.count('H')}")
```

실행 결과

```text
행 우선: MHHHMHHHMHHHMHHH  실패 4 / 적중 12
열 우선: MMMMMMMMMMMMMMMM  실패 16 / 적중 0
```

M은 실패, H는 적중이에요. 그림과 똑같죠. 진짜 기계에서 128 MiB짜리 큰 행렬로 재 봐도 열 우선이 여러 배 느렸어요(아래 접힌 상자).

## 왜 이렇게 돼요?

1. 아래층에서 값을 가져오는 비용은 "값 하나"보다 "한 번 다녀오기"에 대부분 들어요. 그래서 한 번 갈 때 줄 전체를 가져와요.
2. 줄을 통째로 가져오면 바로 옆 원소는 공짜로 들어와요. 행 우선 순회는 그 공짜 원소를 다 쓰고(공간 지역성), 열 우선은 버려요.
3. 캐시는 작아서 줄을 계속 내보내요. 같은 줄을 다시 쓰는 때가 가까울수록(시간 지역성) 내보내기 전에 다시 쓸 수 있어요.
4. 결국 빠른 코드는 연산 수뿐 아니라 **아래층에 다녀오는 횟수**도 적은 코드예요.

## 이럴 땐 조심해요

- **데이터가 캐시에 다 들어가면** 순서 차이가 거의 사라져요. 위 그림에서 캐시가 네 줄을 담으면 열 우선도 실패가 4번뿐이에요.
- **Python list**는 원소 값이 아니라 객체를 가리키는 주소를 붙여 저장해요. 객체 자체는 흩어져 있을 수 있고 인터프리터 비용도 커서, 이 차이가 잘 드러나지 않아요.
- **무작위 접근**(해시 테이블, 연결 리스트, 큰 그래프)은 공간 지역성이 거의 없어 실패가 많아요.
- **나노초 숫자를 외우지 마세요.** 칩마다 달라요. 그 기계에서 직접 재는 게 가장 정확해요.

## 비슷한 것과 견줘 봐요

알고리즘의 시간 복잡도(Big-O)는 연산 횟수만 세요. 그래서 같은 O(N²)인 두 순회의 차이는 Big-O에 안 보이고, 캐시가 그 앞의 상수 배를 정해요. 가상 메모리도 같은 규칙을 한 층 아래에서 써요. 주메모리가 디스크의 페이지를 캐시처럼 들고 있는 거예요.

::: fold
**JavaScript를 안다면**

일반 배열에 객체를 담으면 Python list처럼 주소를 담는 것과 비슷해요. `Float64Array` 같은 타입 배열은 숫자를 붙여 담는 진짜 연속 배열이라, 캐시 효과가 그대로 보여요.

```js
const N = 4096;                                   // 4096×4096 실수 = 128 MiB, 캐시보다 훨씬 커요
const a = new Float64Array(N * N).fill(1);
const rowMajor = () => { let s = 0; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) s += a[r * N + c]; return s; };
const colMajor = () => { let s = 0; for (let c = 0; c < N; c++) for (let r = 0; r < N; r++) s += a[r * N + c]; return s; };
const best = { row: Infinity, col: Infinity };
for (let k = 0; k < 3; k++) {                     // 번갈아 세 번씩 재고 가장 빠른 값만 남겨요
  for (const [name, f] of [["row", rowMajor], ["col", colMajor]]) {
    const t = performance.now(); f(); best[name] = Math.min(best[name], performance.now() - t);
  }
}
console.log("합:", rowMajor(), colMajor());
console.log("열 우선이 더 느렸나요?", best.col > best.row);
```

실행 결과

```text
합: 16777216 16777216
열 우선이 더 느렸나요? true
```

시간은 실행마다 달라서 출력에서 뺐어요. 이 맥(Node 26)에서 세 번 돌렸을 때 가장 빠른 값이 행 우선 19~24 ms, 열 우선 163~261 ms였어요. 더한 원소와 횟수는 똑같아요.
:::

## 스스로 확인해 봐요

::: check
행 우선 순회가 4번 실패하고 12번 적중하는 이유를 캐시 라인으로 설명해 보세요.

한 줄에 칸 4개가 들어 있어서, 줄마다 첫 칸에서 한 번 실패하고 나머지 3칸은 이미 가져온 줄에서 적중해요. 줄이 4개니 실패 4번, 적중 12번이에요.
:::

::: check
캐시가 네 줄을 담을 수 있다면 열 우선 순회의 실패는 몇 번일까요? 코드의 `CAP` 값을 바꾸기 전에 먼저 맞혀 보세요.

4번이에요. 첫 열을 읽으며 줄 0~3을 모두 가져오고, 그 뒤로는 내보내지 않으니 나머지 12번은 모두 적중이에요. `CAP = 4`로 돌리면 열 우선 기록이 `MMMMHHHHHHHHHHHH` 모양이 돼요.
:::

::: check
2차원 격자를 도는 코드에서 `grid[r][c]` 칸을 볼 때, 바깥 반복을 행과 열 중 무엇으로 두는 게 캐시에 유리할까요?

행이에요. 같은 행의 원소가 메모리에 붙어 있으니, 바깥 반복을 행, 안쪽 반복을 열로 두면 가져온 줄을 끝까지 써요.
:::
