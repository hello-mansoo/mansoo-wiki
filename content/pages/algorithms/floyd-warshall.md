---
{
  "title": "플로이드-워셜",
  "titleEn": "Floyd-Warshall Algorithm",
  "summary": "거쳐도 되는 칸을 하나씩 늘리며 표를 고쳐, 모든 쌍의 최단 거리를 한 번에 구해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["graph","shortest-path","dp","matrix"],
  "links": [
    {"to":"algorithms/graph-representation","kind":"builds_on","reason":"플로이드-워셜의 거리 표는 인접 행렬 그대로예요. 행은 출발, 열은 도착인 칸에 지금까지의 최단 거리를 적고 그 표를 고쳐 나가니, 인접 행렬을 먼저 알면 표가 바로 읽혀요."},
    {"to":"algorithms/dynamic-programming","kind":"builds_on","reason":"플로이드-워셜은 '1번부터 k번 칸까지만 거쳐도 될 때의 최단 거리'를 바로 앞 단계의 표로 계산하는 동적 계획법이에요. 거쳐 가느냐 마느냐가 점화식이 돼요."},
    {"to":"algorithms/dijkstra","kind":"contrasts","reason":"다익스트라는 출발점 하나의 최단 거리를 힙으로 빠르게 구하고, 플로이드-워셜은 세 겹 반복 하나로 모든 출발점의 답을 한꺼번에 구해요. 필요한 답이 몇 개인지 보고 둘 중에 골라요."},
    {"to":"algorithms/choose-by-input-size","kind":"builds_on","reason":"플로이드-워셜은 칸 수의 세제곱만큼 일해서 칸이 수백 개일 때만 쓸 수 있어요. 입력 크기로 방법을 고르는 표를 보면 써도 될지 바로 판단할 수 있어요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §23.2 The Floyd-Warshall algorithm","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"R. W. Floyd, Algorithm 97: Shortest path, Communications of the ACM 5(6), 1962","publisher":"ACM","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

도시 네 곳이 있어요. "어느 도시에서 어느 도시로 가든" 가장 싼 비용을 표 하나로 알고 싶다면 어떻게 할까요? 출발점이 하나라면 다익스트라(Dijkstra)로 충분해요. 하지만 질문이 **모든 출발점에서 모든 도착점까지**라면, 표를 통째로 채우는 플로이드-워셜이 세 겹 반복문 몇 줄로 끝내 줘요. 비용이 음수인 길이 섞여 있어도 괜찮아요. 한 바퀴 돌면 비용이 줄어드는 고리만 없다면요.

## 이름부터 알고 가요

- **플로이드-워셜 알고리즘(Floyd-Warshall algorithm)**: 중간에 거쳐도 되는 칸을 하나씩 늘려 가며 거리 표를 고쳐서, 모든 칸 쌍의 최단 거리를 구하는 방법이에요.
- **거리 행렬(distance matrix)**: 행은 출발, 열은 도착인 표예요. 칸마다 "지금까지 아는 가장 싼 비용"을 적어요. 처음엔 화살표 하나로 바로 가는 비용을 적고, 자기 자신은 0, 바로 가는 길이 없으면 무한대(∞, 아직 길을 모름)를 적어요.
- **중간 칸(intermediate vertex)**: 길 가운데에서 지나는 칸이에요. 출발과 도착은 중간 칸이 아니에요.
- **음수 사이클(negative cycle)**: 한 바퀴 돌면 비용 합이 0보다 작아지는 고리예요. 돌수록 싸지니 최단 거리가 정해지지 않아요.

비유하면 환승 허락을 하나씩 늘리는 일이에요. 처음엔 직항만, 다음엔 "1번 도시 환승 가능", 그다음엔 "1번과 2번 환승 가능"… 허락이 늘 때마다 더 싼 길이 나타날 수 있어요.

## 한 칸씩 따라가 봐요

칸 4개, 한쪽 방향 화살표 7개짜리 그래프예요. 처음 표는 이래요.

| 출발\도착 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 0 | 3 | ∞ | 7 |
| 2 | 8 | 0 | 2 | ∞ |
| 3 | 5 | ∞ | 0 | 1 |
| 4 | 2 | ∞ | ∞ | 0 |

규칙은 하나예요. **중간 칸 번호를 1, 2, 3, 4 차례로 늘리면서, 모든 칸에 대해 "출발 → 중간 칸 → 도착"이 지금 값보다 싸면 고쳐요.** 식으로는 `d[i][j] = min(d[i][j], d[i][k] + d[k][j])` 한 줄이에요. 식에서 i 자리는 출발, j 자리는 도착, k 자리는 이번에 새로 허락한 중간 칸이고, `min` 함수는 둘 중 작은 값을 골라요.

::: sketch
```json
{"caption": "플로이드-워셜: 중간에 거쳐도 되는 칸을 하나씩 늘리며 거리 표 고치기", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음: 직접 가는 길만", "add": [{"id": "e12", "type": "arrow", "x": 94.0, "y": 82.0, "x2": 194.0, "y2": 82.0}, {"id": "e14", "type": "arrow", "x": 62.0, "y": 114.0, "x2": 62.0, "y2": 224.0}, {"id": "e21", "type": "arrow", "x": 196.0, "y": 98.0, "x2": 96.0, "y2": 98.0}, {"id": "e23", "type": "arrow", "x": 220.0, "y": 114.0, "x2": 220.0, "y2": 224.0}, {"id": "e31", "type": "arrow", "x": 203.6, "y": 232.5, "x2": 87.8, "y2": 109.0}, {"id": "e34", "type": "arrow", "x": 196.0, "y": 250.0, "x2": 96.0, "y2": 250.0}, {"id": "e41", "type": "arrow", "x": 78.0, "y": 226.0, "x2": 78.0, "y2": 116.0}, {"id": "w12", "type": "text", "x": 137, "y": 62, "size": 18, "tone": "mute", "label": "3"}, {"id": "w14", "type": "text", "x": 28, "y": 170, "size": 18, "tone": "mute", "label": "7"}, {"id": "w21", "type": "text", "x": 137, "y": 118, "size": 18, "tone": "mute", "label": "8"}, {"id": "w23", "type": "text", "x": 232, "y": 170, "size": 18, "tone": "mute", "label": "2"}, {"id": "w31", "type": "text", "x": 158, "y": 150, "size": 18, "tone": "mute", "label": "5"}, {"id": "w34", "type": "text", "x": 137, "y": 272, "size": 18, "tone": "mute", "label": "1"}, {"id": "w41", "type": "text", "x": 90, "y": 170, "size": 18, "tone": "mute", "label": "2"}, {"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "hcap", "type": "text", "x": 300, "y": 22, "size": 18, "tone": "mute", "label": "행 = 출발, 열 = 도착"}, {"id": "hc1", "type": "text", "x": 371, "y": 70, "size": 20, "tone": "mute", "label": "1"}, {"id": "hc2", "type": "text", "x": 437, "y": 70, "size": 20, "tone": "mute", "label": "2"}, {"id": "hc3", "type": "text", "x": 503, "y": 70, "size": 20, "tone": "mute", "label": "3"}, {"id": "hc4", "type": "text", "x": 569, "y": 70, "size": 20, "tone": "mute", "label": "4"}, {"id": "hr1", "type": "text", "x": 316, "y": 114, "size": 20, "tone": "mute", "label": "1"}, {"id": "hr2", "type": "text", "x": 316, "y": 158, "size": 20, "tone": "mute", "label": "2"}, {"id": "hr3", "type": "text", "x": 316, "y": 202, "size": 20, "tone": "mute", "label": "3"}, {"id": "hr4", "type": "text", "x": 316, "y": 246, "size": 20, "tone": "mute", "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "∞"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "7"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "8"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "∞"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "∞"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "∞"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "∞"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "mute", "label": "중간에 거쳐도 되는 칸: 아직 없음"}], "note": "표에는 화살표 하나로 바로 가는 비용만 적혀 있어요. 자기 자신은 0, 바로 가는 화살표가 없으면 ∞(아직 길을 모름)예요. 이제 중간에 거쳐도 되는 칸을 1번부터 하나씩 허락해요.", "guess": {"ask": "1번을 거쳐도 된다면 2→4 칸은 몇이 될까요?", "choices": ["∞", "15", "10"], "answer": ["15"]}}, {"title": "1번을 거쳐도 돼요", "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "∞", "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "15", "tone": "red"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "8", "tone": "red"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5", "tone": "red"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "∞"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "2→4: 8 + 7 = 15 < ∞"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "3→2: 5 + 3 = 8 < ∞"}, {"id": "t2", "type": "text", "x": 24, "y": 358, "size": 19, "tone": "red", "label": "4→2: 2 + 3 = 5 < ∞"}], "note": "이제 1번을 거쳐도 돼요. 파란 줄(1번 행과 1번 열)만 읽어서, 모든 칸에 대해 '출발 → 1 → 도착'이 지금 값보다 짧은지 봐요. 바뀐 칸: 2→4: ∞ → **15**, 3→2: ∞ → **8**, 4→2: ∞ → **5**.", "guess": {"ask": "2번까지 거쳐도 된다면 1→3 칸은 몇이 될까요?", "choices": ["5", "7", "∞"], "answer": ["5"]}}, {"title": "2번을 거쳐도 돼요", "remove": ["t2"], "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5", "tone": "red"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "7"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "15", "tone": "blue", "fill": "hachure"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7", "tone": "red"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "1→3: 3 + 2 = 5 < ∞"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "4→3: 5 + 2 = 7 < ∞"}], "note": "이제 2번을 거쳐도 돼요. 파란 줄(2번 행과 2번 열)만 읽어서, 모든 칸에 대해 '출발 → 2 → 도착'이 지금 값보다 짧은지 봐요. 바뀐 칸: 1→3: ∞ → **5**, 4→3: ∞ → **7**.", "guess": {"ask": "3번까지 거쳐도 된다면 1→4 칸은 몇이 될까요?", "choices": ["6", "7", "8"], "answer": ["6"]}}, {"title": "3번을 거쳐도 돼요", "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "6", "tone": "red"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "7", "tone": "red"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "3", "tone": "red"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "1→4: 5 + 1 = 6 < 7"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "2→1: 2 + 5 = 7 < 8"}, {"id": "t2", "type": "text", "x": 24, "y": 358, "size": 19, "tone": "red", "label": "2→4: 2 + 1 = 3 < 15"}], "note": "이제 3번을 거쳐도 돼요. 파란 줄(3번 행과 3번 열)만 읽어서, 모든 칸에 대해 '출발 → 3 → 도착'이 지금 값보다 짧은지 봐요. 바뀐 칸: 1→4: 7 → **6**, 2→1: 8 → **7**, 2→4: 15 → **3**.", "guess": {"ask": "4번까지 거쳐도 된다면 2→1 칸은 몇이 될까요?", "choices": ["5", "7", "8"], "answer": ["5"]}}, {"title": "4번을 거쳐도 돼요", "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "5", "tone": "red"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "3", "tone": "red"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "6", "tone": "red"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "red", "label": "2→1: 3 + 2 = 5 < 7"}, {"id": "t1", "type": "text", "x": 24, "y": 332, "size": 19, "tone": "red", "label": "3→1: 1 + 2 = 3 < 5"}, {"id": "t2", "type": "text", "x": 24, "y": 358, "size": 19, "tone": "red", "label": "3→2: 1 + 5 = 6 < 8"}], "note": "이제 4번을 거쳐도 돼요. 파란 줄(4번 행과 4번 열)만 읽어서, 모든 칸에 대해 '출발 → 4 → 도착'이 지금 값보다 짧은지 봐요. 바뀐 칸: 2→1: 7 → **5**, 3→1: 5 → **3**, 3→2: 8 → **6**.", "guess": {"ask": "2→1이 5가 된 길은 어느 칸들을 거칠까요?", "choices": ["2→1", "2→3→1", "2→3→4→1"], "answer": ["2→3→4→1"]}}, {"title": "최종: 모든 쌍의 최단 거리", "remove": ["t1", "t2"], "add": [{"id": "n1", "type": "circle", "x": 70, "y": 90, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 220, "y": 90, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 220, "y": 250, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 70, "y": 250, "r": 22, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "e12", "type": "arrow", "x": 94.0, "y": 82.0, "x2": 194.0, "y2": 82.0}, {"id": "e14", "type": "arrow", "x": 62.0, "y": 114.0, "x2": 62.0, "y2": 224.0}, {"id": "e21", "type": "arrow", "x": 196.0, "y": 98.0, "x2": 96.0, "y2": 98.0}, {"id": "e23", "type": "arrow", "x": 220.0, "y": 114.0, "x2": 220.0, "y2": 224.0, "tone": "blue"}, {"id": "e31", "type": "arrow", "x": 203.6, "y": 232.5, "x2": 87.8, "y2": 109.0}, {"id": "e34", "type": "arrow", "x": 196.0, "y": 250.0, "x2": 96.0, "y2": 250.0, "tone": "blue"}, {"id": "e41", "type": "arrow", "x": 78.0, "y": 226.0, "x2": 78.0, "y2": 116.0, "tone": "blue"}, {"id": "w12", "type": "text", "x": 137, "y": 62, "size": 18, "tone": "mute", "label": "3"}, {"id": "w14", "type": "text", "x": 28, "y": 170, "size": 18, "tone": "mute", "label": "7"}, {"id": "w21", "type": "text", "x": 137, "y": 118, "size": 18, "tone": "mute", "label": "8"}, {"id": "w23", "type": "text", "x": 232, "y": 170, "size": 18, "tone": "blue", "label": "2"}, {"id": "w31", "type": "text", "x": 158, "y": 150, "size": 18, "tone": "mute", "label": "5"}, {"id": "w34", "type": "text", "x": 137, "y": 272, "size": 18, "tone": "blue", "label": "1"}, {"id": "w41", "type": "text", "x": 90, "y": 170, "size": 18, "tone": "blue", "label": "2"}, {"id": "c11", "type": "box", "x": 344, "y": 92, "w": 66, "h": 44, "label": "0"}, {"id": "c12", "type": "box", "x": 410, "y": 92, "w": 66, "h": 44, "label": "3"}, {"id": "c13", "type": "box", "x": 476, "y": 92, "w": 66, "h": 44, "label": "5"}, {"id": "c14", "type": "box", "x": 542, "y": 92, "w": 66, "h": 44, "label": "6"}, {"id": "c21", "type": "box", "x": 344, "y": 136, "w": 66, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "c22", "type": "box", "x": 410, "y": 136, "w": 66, "h": 44, "label": "0"}, {"id": "c23", "type": "box", "x": 476, "y": 136, "w": 66, "h": 44, "label": "2"}, {"id": "c24", "type": "box", "x": 542, "y": 136, "w": 66, "h": 44, "label": "3"}, {"id": "c31", "type": "box", "x": 344, "y": 180, "w": 66, "h": 44, "label": "3"}, {"id": "c32", "type": "box", "x": 410, "y": 180, "w": 66, "h": 44, "label": "6"}, {"id": "c33", "type": "box", "x": 476, "y": 180, "w": 66, "h": 44, "label": "0"}, {"id": "c34", "type": "box", "x": 542, "y": 180, "w": 66, "h": 44, "label": "1"}, {"id": "c41", "type": "box", "x": 344, "y": 224, "w": 66, "h": 44, "label": "2"}, {"id": "c42", "type": "box", "x": 410, "y": 224, "w": 66, "h": 44, "label": "5"}, {"id": "c43", "type": "box", "x": 476, "y": 224, "w": 66, "h": 44, "label": "7"}, {"id": "c44", "type": "box", "x": 542, "y": 224, "w": 66, "h": 44, "label": "0"}, {"id": "t0", "type": "text", "x": 24, "y": 306, "size": 19, "tone": "blue", "label": "2→3→4→1: 2 + 1 + 2 = 5"}], "note": "네 칸을 모두 허락하면 표가 완성돼요. 예를 들어 2→1 칸의 값(**5**)은 2 → 3 → 4 → 1 길(2 + 1 + 2)이에요. 중간 칸이 둘(3과 4)이라 4번까지 허락한 뒤에야 나왔어요. 모든 경로를 직접 다 대 본 값과도 같아요."}]}
```
:::

파란 칸은 이번 중간 칸의 행과 열이에요. 이번 단계에서 읽는 칸은 이것뿐이에요. 빨간 칸은 값이 줄어든 곳이고, 왼쪽 아래 빨간 줄이 그 계산이에요.

코드로 돌리면 단계마다 표가 이렇게 바뀌어요.

```python
INF = float("inf")
n = 4
edges = [(1, 2, 3), (1, 4, 7), (2, 1, 8), (2, 3, 2), (3, 1, 5), (3, 4, 1), (4, 1, 2)]

d = [[INF] * (n + 1) for _ in range(n + 1)]   # 0번 칸은 비워 두고 1~4번만 써요
for i in range(1, n + 1):
    d[i][i] = 0
for a, b, w in edges:
    d[a][b] = w

def show(title):
    print(title)
    for i in range(1, n + 1):
        print("  ", " ".join(f"{d[i][j]:>3}" if d[i][j] != INF else "  ∞" for j in range(1, n + 1)))

show("처음")
for k in range(1, n + 1):          # 중간 칸 k를 새로 허락해요
    for i in range(1, n + 1):      # 출발
        for j in range(1, n + 1):  # 도착
            if d[i][k] + d[k][j] < d[i][j]:
                d[i][j] = d[i][k] + d[k][j]
    show(f"k = {k} 뒤")
```

실행 결과

```text
처음
     0   3   ∞   7
     8   0   2   ∞
     5   ∞   0   1
     2   ∞   ∞   0
k = 1 뒤
     0   3   ∞   7
     8   0   2  15
     5   8   0   1
     2   5   ∞   0
k = 2 뒤
     0   3   5   7
     8   0   2  15
     5   8   0   1
     2   5   7   0
k = 3 뒤
     0   3   5   6
     7   0   2   3
     5   8   0   1
     2   5   7   0
k = 4 뒤
     0   3   5   6
     5   0   2   3
     3   6   0   1
     2   5   7   0
```

## 왜 이렇게 돼요?

1. "1번부터 k번 칸까지만 거쳐도 될 때" 출발에서 도착까지 가장 싼 길은 둘 중 하나예요. k번 칸을 안 지나거나, 한 번 지나요.
2. 안 지나면 답은 바로 앞 단계(1번부터 k−1번까지 허락) 값 그대로예요. 지나면 길이 "출발 → k번"과 "k번 → 도착" 두 토막으로 나뉘고, 두 토막은 각각 1번부터 k−1번까지만 거쳐요.
3. 그래서 이번 단계 표는 바로 앞 단계 표만 있으면 계산돼요. 이게 동적 계획법(Dynamic Programming)의 점화식이에요.
4. k번 단계에서 k번 행과 k번 열은 바뀌지 않아요. k번을 거쳐 k번으로 가 봐야 0을 더할 뿐이니까요. 그래서 표 하나를 덮어써도 안전해요.

::: why
중간 칸 반복을 가장 바깥에 둬야 "앞 단계 표가 모든 칸에서 이미 완성돼 있다"가 지켜져요.
:::

## 이럴 땐 조심해요

- **중간 칸 반복은 꼭 맨 바깥에 둬요.** 맨 안쪽에 두면 같은 그래프에서 2→1이 5가 아니라 7로 남아요(직접 돌려 확인했어요). 2→1을 계산하는 순간, 중간 칸이 둘 필요한 길 2 → 3 → 4 → 1의 토막들이 아직 표에 없었거든요.
- **음수 사이클 찾기**: 다 끝난 뒤 대각선 칸(자기 자신으로 가는 칸) 중 0보다 작은 값이 있으면, 그 칸을 지나는 음수 사이클이 있어요.
- **크기**: 칸이 V개면 반복이 세 겹이라 시간은 O(V³)이에요. O(…)는 입력이 커질 때 시간이 어떻게 늘어나는지 나타내는 표기(빅오, Big-O)예요. 칸이 400개면 6,400만 번, 500개면 1억 2,500만 번이에요. 칸이 두 배가 되면 일은 여덟 배가 돼요. 표에는 V²칸이 필요해요.
- **무한대 더하기**: 큰 정수를 무한대 대신 쓰는 언어(C++, Java)에서는 둘을 더하다 넘칠 수 있어요. Python의 무한대 값(`float("inf")`)은 더해도 그대로 무한대라 괜찮아요.

## 비슷한 것과 견줘 봐요

간선(화살표)이 E개라고 할게요.

:::: compare
::: col
**플로이드-워셜**

모든 쌍을 한 번에 구해요. 시간은 O(V³)이에요. 음수 간선도 다뤄요(음수 사이클만 없으면). 코드가 아주 짧아요.
:::
::: col
**출발점마다 다익스트라**

출발점 하나에 힙으로 O((V+E) log V)라서, V번 돌리면 그 V배예요. 간선이 적고 칸이 많으면 이쪽이 빨라요. 음수 간선이 있으면 쓸 수 없어요.
:::
::::

## 스스로 확인해 봐요

::: check
왜 중간 칸 반복을 가장 바깥에 둬야 할까요? "k번 단계의 표는 무엇을 뜻하나"로 설명해 보세요.

k번 단계의 표는 "1번부터 k번까지만 거쳐도 될 때의 최단 거리"예요. 중간 칸 반복이 바깥에 있어야, k번 단계를 계산할 때 k−1번 단계 표가 모든 칸에서 완성돼 있어요.
:::

::: check
3번을 허락했을 때 2→4가 15에서 3으로 줄었어요. 어떤 길일까요? 그림의 그래프에서 손으로 찾아보세요.

2 → 3(비용 2) → 4(비용 1)로 합이 3이에요. 그 전의 15는 1번만 허락됐을 때의 길 2 → 1 → 4(8 + 7)였어요.
:::

::: check
안 보고 다시 만들어 보기: 처음 표와 세 겹 반복을 종이에 써 보세요. 처음 표의 대각선은 왜 0일까요?

제자리에서 제자리로 가는 데는 화살표를 하나도 안 쓰니 비용이 0이에요. 이 0이 있어야 출발이나 도착이 중간 칸 자신일 때 "중간 칸을 거쳐 가기"가 값을 망치지 않아요.
:::
