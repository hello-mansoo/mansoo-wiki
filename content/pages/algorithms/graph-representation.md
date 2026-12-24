---
{
  "title": "그래프 표현",
  "titleEn": "Graph Representation · Adjacency List · Adjacency Matrix",
  "summary": "정점과 간선을 이웃 목록, 2차원 표, 간선 목록 중 무엇으로 담을지와 그 비용을 봐요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["graph","adjacency-list","matrix"],
  "links": [
    {"to":"algorithms/hash-table","kind":"builds_on","reason":"정점이 번호가 아니라 단어나 좌표면, 그래프의 이웃 목록을 해시 테이블(dict)에 '정점 → 이웃 목록'으로 담아 이웃 찾기를 평균 O(1)로 해요."},
    {"to":"algorithms/bfs","kind":"then","reason":"너비 우선 탐색은 꺼낸 정점의 이웃만 차례로 봐요. 그래서 그래프를 인접 리스트로 담아 두면 전체가 O(V + E)에 끝나요."},
    {"to":"algorithms/floyd-warshall","kind":"then","reason":"플로이드-워셜은 모든 쌍의 거리를 dist[i][j] 표로 고쳐 가는 알고리즘이라, 그래프를 처음부터 인접 행렬 모양으로 담는 게 자연스러워요."},
    {"to":"algorithms/mst","kind":"then","reason":"최소 신장 트리의 크루스칼 알고리즘은 간선을 비용순으로 정렬해 하나씩 봐요. 그래서 정점별 목록이 아니라 (비용, u, v) 간선 목록이 필요해요."},
    {"to":"data-db/cte-recursive","kind":"related","reason":"간선을 (u, v) 행으로 둔 표에서 재귀 CTE가 한 단계씩 이웃을 붙여 가는 건, 간선 목록 위에서 그래프를 탐색하는 것과 같은 모양이에요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §20.1 Representations of graphs","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Competitive Programmer's Handbook, §11.2 Graph representation","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"도시와 도로", "친구 관계", "미로의 칸"은 모두 점과 선이에요. 그런데 문제 입력은 `1 2`, `1 3` 같은 줄들로 와요. 이 줄들을 어떻게 담아야 "정점 u의 이웃은 누구?"에 빨리 답할 수 있을까요?

어떤 모양으로 담느냐에 따라 메모리가 수만 배 차이 나고, 같은 알고리즘이 빨라지거나 느려져요.

## 이름부터 알고 가요

- **그래프(Graph)**: 정점(Vertex, 노드)과 정점을 잇는 간선(Edge)의 모음. 정점 수를 V, 간선 수를 E라고 적어요.
- **무방향·방향 그래프(Undirected·Directed Graph)**: 간선에 방향이 없으면 무방향(친구 관계), 있으면 방향(일방통행, 선수 과목).
- **가중치(Weight)**: 간선마다 붙은 비용(거리, 시간).
- **인접 리스트(Adjacency List)**: 정점마다 이웃 목록을 적어 둔 것. 공간 O(V + E).
- **인접 행렬(Adjacency Matrix)**: V × V 표의 (u, v) 칸에 연결 여부나 가중치를 적은 것. 공간 O(V²).
- **간선 목록(Edge List)**: `(u, v)` 또는 `(비용, u, v)` 묶음을 모아 둔 리스트.

전화번호부에 빗대 볼게요. 인접 리스트는 "사람마다 친구 연락처만 적은 수첩", 인접 행렬은 "전교생 × 전교생 칸에 친구면 1을 적은 큰 표"예요. 표는 아무 두 사람이 친구인지 바로 보이지만, 빈칸까지 종이가 들죠.

## 한 칸씩 따라가 봐요

입력으로 간선 7줄이 와요(정점 1~7, 무방향). 처음엔 인접 리스트의 줄 7개가 모두 비어 있고, 7 × 7 행렬은 모두 0이에요. 한 줄씩 읽으며 두 모양에 같이 적어 봐요.

::: sketch
```json
{"caption": "간선 7줄을 읽어 인접 리스트와 인접 행렬에 적기", "kind": "frames", "width": 760, "height": 380, "frames": [{"title": "처음", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: 없음"}, {"id": "hc1", "type": "text", "x": 433.0, "y": 64, "size": 18, "tone": "mute", "label": "1"}, {"id": "hc2", "type": "text", "x": 473.0, "y": 64, "size": 18, "tone": "mute", "label": "2"}, {"id": "hc3", "type": "text", "x": 513.0, "y": 64, "size": 18, "tone": "mute", "label": "3"}, {"id": "hc4", "type": "text", "x": 553.0, "y": 64, "size": 18, "tone": "mute", "label": "4"}, {"id": "hc5", "type": "text", "x": 593.0, "y": 64, "size": 18, "tone": "mute", "label": "5"}, {"id": "hc6", "type": "text", "x": 633.0, "y": 64, "size": 18, "tone": "mute", "label": "6"}, {"id": "hc7", "type": "text", "x": 673.0, "y": 64, "size": 18, "tone": "mute", "label": "7"}, {"id": "hr1", "type": "text", "x": 396, "y": 98.0, "size": 18, "tone": "mute", "label": "1"}, {"id": "hr2", "type": "text", "x": 396, "y": 138.0, "size": 18, "tone": "mute", "label": "2"}, {"id": "hr3", "type": "text", "x": 396, "y": 178.0, "size": 18, "tone": "mute", "label": "3"}, {"id": "hr4", "type": "text", "x": 396, "y": 218.0, "size": 18, "tone": "mute", "label": "4"}, {"id": "hr5", "type": "text", "x": 396, "y": 258.0, "size": 18, "tone": "mute", "label": "5"}, {"id": "hr6", "type": "text", "x": 396, "y": 298.0, "size": 18, "tone": "mute", "label": "6"}, {"id": "hr7", "type": "text", "x": 396, "y": 338.0, "size": 18, "tone": "mute", "label": "7"}, {"id": "tl", "type": "text", "x": 24, "y": 64, "size": 18, "tone": "mute", "label": "인접 리스트"}, {"id": "tm", "type": "text", "x": 290, "y": 64, "size": 18, "tone": "mute", "label": "인접 행렬"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: []"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: []"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: []"}, {"id": "L4", "type": "text", "x": 24, "y": 218.0, "size": 20, "label": "4: []"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: []"}, {"id": "L6", "type": "text", "x": 24, "y": 298.0, "size": 20, "label": "6: []"}, {"id": "L7", "type": "text", "x": 24, "y": 338.0, "size": 20, "label": "7: []"}, {"id": "m1_1", "type": "box", "x": 420, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_2", "type": "box", "x": 460, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_3", "type": "box", "x": 500, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_4", "type": "box", "x": 540, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_5", "type": "box", "x": 580, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_6", "type": "box", "x": 620, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m1_7", "type": "box", "x": 660, "y": 80, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_2", "type": "box", "x": 460, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_3", "type": "box", "x": 500, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_6", "type": "box", "x": 620, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m2_7", "type": "box", "x": 660, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_1", "type": "box", "x": 420, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_2", "type": "box", "x": 460, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_3", "type": "box", "x": 500, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_4", "type": "box", "x": 540, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_5", "type": "box", "x": 580, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_6", "type": "box", "x": 620, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m3_7", "type": "box", "x": 660, "y": 160, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_1", "type": "box", "x": 420, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_2", "type": "box", "x": 460, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_3", "type": "box", "x": 500, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_4", "type": "box", "x": 540, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_5", "type": "box", "x": 580, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_6", "type": "box", "x": 620, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m4_7", "type": "box", "x": 660, "y": 200, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_1", "type": "box", "x": 420, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_2", "type": "box", "x": 460, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_3", "type": "box", "x": 500, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_4", "type": "box", "x": 540, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_5", "type": "box", "x": 580, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_6", "type": "box", "x": 620, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m5_7", "type": "box", "x": 660, "y": 240, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_1", "type": "box", "x": 420, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_2", "type": "box", "x": 460, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_3", "type": "box", "x": 500, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_4", "type": "box", "x": 540, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_5", "type": "box", "x": 580, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_6", "type": "box", "x": 620, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m6_7", "type": "box", "x": 660, "y": 280, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_1", "type": "box", "x": 420, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_2", "type": "box", "x": 460, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_3", "type": "box", "x": 500, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_4", "type": "box", "x": 540, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_5", "type": "box", "x": 580, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_6", "type": "box", "x": 620, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}, {"id": "m7_7", "type": "box", "x": 660, "y": 320, "w": 36, "h": 36, "size": 18, "tone": "gray"}], "note": "왼쪽은 인접 리스트(정점마다 이웃 목록), 오른쪽은 7 × 7 인접 행렬이에요. 아직 아무것도 안 읽었어요.", "guess": {"ask": "(1, 2) 한 줄을 읽으면 행렬에서 몇 칸이 1이 될까요?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "1번째 줄 (1, 2)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: (1, 2)"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2]", "tone": "red"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1]", "tone": "red"}, {"id": "m1_2", "type": "box", "x": 460, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "(1, 2)를 읽어요. 리스트는 1번 줄에 2, 2번 줄에 1을 붙여요. 행렬은 (1, 2)와 (2, 1) 두 칸에 1을 적어요.", "guess": {"ask": "다음 줄 (1, 3)을 읽으면 리스트에서 바뀌는 줄은 몇 개일까요?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "2번째 줄 (1, 3)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: (1, 3)"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2, 3]"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1]"}, {"id": "m1_2", "type": "box", "x": 460, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2, 3]", "tone": "red"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1]", "tone": "red"}, {"id": "m1_3", "type": "box", "x": 500, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m3_1", "type": "box", "x": 420, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "(1, 3)을 읽어요. 리스트는 1번 줄에 3, 3번 줄에 1을 붙여요. 행렬은 (1, 3)과 (3, 1) 두 칸에 1을 적어요."}, {"title": "3번째 줄 (2, 4)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: (2, 4)"}, {"id": "L1", "type": "text", "x": 24, "y": 98.0, "size": 20, "label": "1: [2, 3]"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1]"}, {"id": "m1_3", "type": "box", "x": 500, "y": 80, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m3_1", "type": "box", "x": 420, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4]", "tone": "red"}, {"id": "L4", "type": "text", "x": 24, "y": 218.0, "size": 20, "label": "4: [2]", "tone": "red"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m4_2", "type": "box", "x": 460, "y": 200, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "(2, 4)를 읽어요. 리스트는 2번 줄에 4, 4번 줄에 2를 붙여요. 행렬은 (2, 4)와 (4, 2) 두 칸에 1을 적어요.", "guess": {"ask": "(2, 5)를 읽은 뒤 2번 줄은?", "choices": ["2: [1, 4, 5]", "2: [5]", "2: [1, 5]"], "answer": ["2: [1, 4, 5]"]}}, {"title": "4번째 줄 (2, 5)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: (2, 5)"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]"}, {"id": "L4", "type": "text", "x": 24, "y": 218.0, "size": 20, "label": "4: [2]"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m4_2", "type": "box", "x": 460, "y": 200, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]", "tone": "red"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2]", "tone": "red"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m5_2", "type": "box", "x": 460, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "(2, 5)를 읽어요. 리스트는 2번 줄에 5, 5번 줄에 2를 붙여요. 행렬은 (2, 5)와 (5, 2) 두 칸에 1을 적어요."}, {"title": "5번째 줄 (3, 5)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: (3, 5)"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3]"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m5_2", "type": "box", "x": 460, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5]", "tone": "red"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3]", "tone": "red"}, {"id": "m3_5", "type": "box", "x": 580, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m5_3", "type": "box", "x": 500, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "(3, 5)를 읽어요. 리스트는 3번 줄에 5, 5번 줄에 3을 붙여요. 행렬은 (3, 5)와 (5, 3) 두 칸에 1을 적어요."}, {"title": "6번째 줄 (3, 6)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: (3, 6)"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5, 6]"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3]"}, {"id": "m3_5", "type": "box", "x": 580, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m5_3", "type": "box", "x": 500, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5, 6]", "tone": "red"}, {"id": "L6", "type": "text", "x": 24, "y": 298.0, "size": 20, "label": "6: [3]", "tone": "red"}, {"id": "m3_6", "type": "box", "x": 620, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m6_3", "type": "box", "x": 500, "y": 280, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "(3, 6)을 읽어요. 리스트는 3번 줄에 6, 6번 줄에 3을 붙여요. 행렬은 (3, 6)과 (6, 3) 두 칸에 1을 적어요.", "guess": {"ask": "다 읽으면 리스트 칸 수와 행렬 칸 수는?", "choices": ["14 / 49", "7 / 49", "14 / 14"], "answer": ["14 / 49"]}}, {"title": "7번째 줄 (5, 7)", "add": [{"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "읽은 줄: (5, 7)"}, {"id": "L3", "type": "text", "x": 24, "y": 178.0, "size": 20, "label": "3: [1, 5, 6]"}, {"id": "L6", "type": "text", "x": 24, "y": 298.0, "size": 20, "label": "6: [3]"}, {"id": "m3_6", "type": "box", "x": 620, "y": 160, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m6_3", "type": "box", "x": 500, "y": 280, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3, 7]", "tone": "red"}, {"id": "L7", "type": "text", "x": 24, "y": 338.0, "size": 20, "label": "7: [5]", "tone": "red"}, {"id": "m5_7", "type": "box", "x": 660, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m7_5", "type": "box", "x": 580, "y": 320, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}], "note": "(5, 7)을 읽어요. 리스트는 5번 줄에 7, 7번 줄에 5를 붙여요. 행렬은 (5, 7)과 (7, 5) 두 칸에 1을 적어요. 다 읽었어요. 리스트는 **14칸**, 행렬은 1이든 0이든 **49칸**이에요."}, {"title": "두 가지 질문", "add": [{"id": "L5", "type": "text", "x": 24, "y": 258.0, "size": 20, "label": "5: [2, 3, 7]"}, {"id": "L7", "type": "text", "x": 24, "y": 338.0, "size": 20, "label": "7: [5]"}, {"id": "m5_7", "type": "box", "x": 660, "y": 240, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "m7_5", "type": "box", "x": 580, "y": 320, "w": 36, "h": 36, "size": 18, "label": "1"}, {"id": "L2", "type": "text", "x": 24, "y": 138.0, "size": 20, "label": "2: [1, 4, 5]", "tone": "blue"}, {"id": "m2_1", "type": "box", "x": 420, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "m2_2", "type": "box", "x": 460, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m2_3", "type": "box", "x": 500, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m2_4", "type": "box", "x": 540, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "m2_5", "type": "box", "x": 580, "y": 120, "w": 36, "h": 36, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "m2_6", "type": "box", "x": 620, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "m2_7", "type": "box", "x": 660, "y": 120, "w": 36, "h": 36, "size": 18, "tone": "blue", "fill": "hachure"}, {"id": "read", "type": "text", "x": 24, "y": 30, "size": 20, "label": "2의 이웃은? · 2와 5가 이어졌나?"}], "note": "2의 이웃을 보려면 리스트는 그 줄 3칸만 읽고, 행렬은 2행 7칸을 다 훑어요(0인 칸까지). 대신 '2와 5가 이어졌나?'는 행렬이 빨간 칸 하나(2, 5)로 바로 답해요."}]}
```
:::

빨간 글자와 칸은 방금 읽은 줄 때문에 바뀐 곳이에요. 행렬의 빈칸은 0, 칸에 적힌 1은 "두 정점이 이어져 있음"이에요. 무방향이라 한 줄에 두 군데씩 적어요.

코드로 같은 그래프를 세 모양으로 담고, 격자도 그래프로 봐요.

```python
edges = [(1, 2), (1, 3), (2, 4), (2, 5), (3, 5), (3, 6), (5, 7)]   # 간선 목록
V = 7

adj = [[] for _ in range(V + 1)]          # 인접 리스트 (0번 칸은 안 써요)
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)                      # 방향이 없으니 양쪽에 넣어요
print("인접 리스트:", {i: adj[i] for i in range(1, V + 1)})

mat = [[0] * (V + 1) for _ in range(V + 1)]   # 인접 행렬
for u, v in edges:
    mat[u][v] = mat[v][u] = 1
print("행렬 2행:", mat[2][1:])
print("2와 5가 이어졌나:", mat[2][5] == 1, "| 리스트로:", 5 in adj[2])

cells_list = sum(len(a) for a in adj)
cells_mat = V * V
print("저장 칸 수 → 리스트", cells_list, "/ 행렬", cells_mat)
V2, E2 = 100_000, 200_000
print(f"V=10만, E=20만이면 → 리스트 {2 * E2:,} / 행렬 {V2 * V2:,}")

grid = ["..#",
        "...",
        "#.."]
r, c = 1, 1                               # 격자는 칸이 정점, 상하좌우가 간선이에요
nbrs = [(r + dr, c + dc) for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1))
        if 0 <= r + dr < 3 and 0 <= c + dc < 3 and grid[r + dr][c + dc] == "."]
print("(1,1)의 이웃:", nbrs)
```

실행 결과

```text
인접 리스트: {1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 7], 6: [3], 7: [5]}
행렬 2행: [1, 0, 0, 1, 1, 0, 0]
2와 5가 이어졌나: True | 리스트로: True
저장 칸 수 → 리스트 14 / 행렬 49
V=10만, E=20만이면 → 리스트 400,000 / 행렬 10,000,000,000
(1,1)의 이웃: [(0, 1), (2, 1), (1, 0), (1, 2)]
```

격자는 따로 담지 않고, 칸을 정점으로 보고 상하좌우 이웃을 그때그때 계산해요.

## 왜 이렇게 돼요?

1. 알고리즘마다 그래프에 묻는 질문이 달라요. BFS·DFS는 "u의 이웃 모두", 플로이드-워셜은 "i에서 j로 바로 가는 비용", 크루스칼은 "다음으로 싼 간선"이에요.
2. 표현은 그 질문 하나를 빠르게 하려고 골라요. 이웃 목록은 첫 질문을 이웃 수만큼에, 행렬은 둘째를 O(1)에, 정렬한 간선 목록은 셋째를 차례로 답해요.
3. 코딩 테스트의 그래프는 대부분 간선이 V²보다 훨씬 적어요(희소 그래프, sparse graph). 그래서 이웃 목록이 메모리도 적게 써요.

## 이럴 땐 조심해요

| 하고 싶은 일 | 인접 리스트 | 인접 행렬 |
|---|---|---|
| u의 이웃 모두 보기 | 이웃 수만큼 | V칸 (0인 칸도 훑어요) |
| u, v가 이어졌나 | 이웃 수만큼 | O(1) (칸 하나) |
| 메모리 | V + E | V² (없는 간선 자리도 잡아요) |

- **V가 크면 행렬은 못 써요.** V = 10만이면 100억 칸이라 메모리부터 안 돼요. 기본은 인접 리스트이고, 행렬은 V가 수백 이하(플로이드-워셜)일 때 써요.
- **한쪽만 넣는 실수**: 무방향인데 `adj[u].append(v)` 한 줄만 쓰면 v에서 u로 못 가요. 방향 그래프는 반대로 한쪽만 넣어야 해요.
- **중복 간선·자기 자신 간선**: 같은 줄이 두 번 오거나 `x x` 같은 줄이 오면 리스트에 그대로 들어가요. 간선 수를 세는 문제라면 걸러야 해요.
- **정점이 단어일 때**: `defaultdict(list)` 딕셔너리로 "정점 → 이웃 목록"을 만들어요. 한 번도 안 나온 정점은 키가 없으니 따로 챙겨요.

::: fold
**JavaScript를 안다면**

`Array.from({ length: V + 1 }, () => [])` 형태로 같은 인접 리스트를 만들고, 정점이 문자열이면 `Map` 객체에 배열을 담아요. 함정도 같아요. `new Array(V + 1).fill([])` 형태는 모든 칸이 같은 배열 하나를 가리켜요.

```javascript
const V = 3;
const bad = new Array(V + 1).fill([]);                     // 모든 칸이 같은 배열 하나
const good = Array.from({ length: V + 1 }, () => []);      // 칸마다 새 배열
bad[1].push(2);
good[1].push(2);
console.log(bad[3], good[3]);
```

실행 결과

```text
[ 2 ] []
```

1번 정점에 넣은 이웃이 3번 정점에도 보여요. Python의 `[[]] * (V + 1)` 함정과 똑같아요.
:::

## 스스로 확인해 봐요

::: check
정점 5만 개, 간선 10만 개인 방향 그래프를 담을 때 인접 리스트와 인접 행렬의 칸 수는 각각 얼마일까요?

인접 리스트는 정점 목록 5만 개 + 간선 10만 칸(방향이라 한쪽만), 행렬은 5만 × 5만 = 25억 칸이에요.
:::

::: check
V가 10만인데 "두 정점이 직접 이어졌나"만 10만 번 묻는다면 어떻게 담을까요?

행렬은 100억 칸이라 못 써요. 간선을 `(u, v)` 튜플로 집합에 넣으면(무방향이면 반대 방향 튜플까지) 질문마다 평균 O(1)이에요.
:::

::: check
안 보고 다시 만들어 보기: 간선 (1, 2), (2, 3), (3, 1)을 무방향으로 읽어 인접 리스트와 행렬을 종이에 적어 보세요. 1이 적힌 행렬 칸은 몇 개일까요?

리스트는 1: [2, 3], 2: [1, 3], 3: [2, 1]이에요. 행렬은 간선마다 두 칸이라 6칸에 1이 적혀요.
:::
