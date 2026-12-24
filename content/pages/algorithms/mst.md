---
{
  "title": "최소 신장 트리",
  "titleEn": "Minimum Spanning Tree · Kruskal · Prim",
  "summary": "모든 칸을 고리 없이 잇는 가장 싼 간선 묶음이에요. 싼 간선부터 고르는 그리디로 구해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["graph","greedy","union-find","mst"],
  "links": [
    {"to":"algorithms/union-find","kind":"builds_on","reason":"크루스칼은 간선을 볼 때마다 '두 끝이 이미 같은 덩어리인가'를 물어요. 유니온 파인드의 대표 찾기(find) 한 번으로 고리가 생길 간선을 바로 걸러 낼 수 있어요."},
    {"to":"algorithms/greedy","kind":"builds_on","reason":"'두 덩어리를 잇는 가장 싼 간선은 어떤 최소 신장 트리에 들어 있다'는 교환 논증 덕분에, 최소 신장 트리를 싼 간선부터 고르는 그리디로 구해도 돼요."},
    {"to":"algorithms/dijkstra","kind":"contrasts","reason":"프림과 다익스트라는 둘 다 힙에서 가장 작은 후보를 꺼내요. 프림은 간선 하나의 비용으로, 다익스트라는 출발점부터 쌓인 거리로 비교한다는 점만 달라서 함께 보면 헷갈리지 않아요."},
    {"to":"algorithms/boj-1197","kind":"applies","reason":"백준 1197번은 간선 목록을 주고 최소 신장 트리의 비용 합을 물어요. 간선 정렬과 유니온 파인드로 짠 크루스칼이 그대로 맞아요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., Ch. 21 Minimum Spanning Trees (§21.1, §21.2)","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"J. B. Kruskal, On the shortest spanning subtree of a graph and the traveling salesman problem, Proceedings of the AMS 7(1), 1956","publisher":"American Mathematical Society","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

마을 다섯 곳을 전선으로 이어 모두 전기가 통하게 하려고 해요. 마을 쌍마다 공사비가 달라요. 어느 쌍을 이어야 가장 쌀까요? 전부 이을 필요는 없어요. **어느 마을에서든 다른 마을로 닿기만 하면** 돼요. 고리가 있으면 그중 한 줄을 빼도 여전히 다 이어지니 그 줄은 낭비예요. 그래서 답은 고리 없이 다 잇는 모양이고, 그중 비용 합이 가장 작은 것을 찾아요. 가능한 모양을 다 세면 아래의 작은 예에서도 21가지예요(직접 세어 확인했어요). 마을이 늘면 금방 셀 수 없어져요.

## 이름부터 알고 가요

- **신장 트리(spanning tree)**: 그래프의 모든 칸을 잇고 고리가 없는 간선 묶음이에요. 칸이 V개면 간선은 꼭 V − 1개예요.
- **최소 신장 트리(Minimum Spanning Tree, MST)**: 신장 트리 중 간선 비용 합이 가장 작은 것이에요.
- **크루스칼 알고리즘(Kruskal's algorithm)**: 모든 간선을 싼 순서로 보면서, 고리를 만들지 않으면 고르는 방법이에요.
- **프림 알고리즘(Prim's algorithm)**: 한 칸에서 시작해, 지금 트리와 바깥을 잇는 간선 중 가장 싼 것을 하나씩 붙이는 방법이에요.
- **유니온 파인드(Union-Find)**: 칸마다 부모를 적어 두고, 부모를 따라 올라가 닿는 대표로 "같은 덩어리인가"를 답하는 자료구조예요. 대표 찾기를 파인드(find), 두 덩어리 합치기를 유니온(union)이라고 해요.

크루스칼은 "제일 싼 공사부터 하되, 이미 이어진 마을끼리는 또 잇지 않기"예요. 프림은 "우리 마을에서 출발해 가장 가까운 이웃 마을부터 하나씩 끌어들이기"예요.

## 한 칸씩 따라가 봐요

칸 5개, 방향 없는 간선 7개예요. 크루스칼은 간선을 비용 순으로 줄 세워 두고 시작해요. 처음엔 다섯 칸이 모두 따로따로인 덩어리 다섯 개, 고른 간선은 없어요.

| 순서 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| 간선 | 1-3 | 2-3 | 4-5 | 1-2 | 2-4 | 3-4 | 3-5 |
| 비용 | 1 | 2 | 3 | 4 | 5 | 8 | 9 |

규칙은 이래요. **싼 간선부터 봐요. 두 끝의 대표가 다르면 고르고 두 덩어리를 합쳐요. 대표가 같으면 이미 이어져 있어서 고리가 생기니 버려요. 간선을 V − 1개 고르면 멈춰요.**

::: sketch
```json
{"caption": "크루스칼: 싼 간선부터 보며, 부모 표(유니온 파인드)로 고리를 걸러요", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "처음: 다섯 덩어리", "add": [{"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9}, {"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0}, {"id": "e24", "type": "line", "x": 187.6, "y": 73.2, "x2": 272.4, "y2": 136.8}, {"id": "e34", "type": "line", "x": 187.6, "y": 226.8, "x2": 272.4, "y2": 163.2}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0}, {"id": "e35", "type": "line", "x": 190.3, "y": 248.5, "x2": 269.7, "y2": 281.5}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "mute", "label": "4"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "mute", "label": "1"}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "mute", "label": "2"}, {"id": "w24", "type": "text", "x": 240, "y": 88, "size": 19, "tone": "mute", "label": "5"}, {"id": "w34", "type": "text", "x": 242, "y": 212, "size": 19, "tone": "mute", "label": "8"}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "mute", "label": "3"}, {"id": "w35", "type": "text", "x": 214, "y": 290, "size": 19, "tone": "mute", "label": "9"}, {"id": "n1", "type": "circle", "x": 60, "y": 150, "r": 22, "label": "1"}, {"id": "n2", "type": "circle", "x": 170, "y": 60, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 170, "y": 240, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 290, "y": 150, "r": 22, "label": "4"}, {"id": "n5", "type": "circle", "x": 290, "y": 290, "r": 22, "label": "5"}, {"id": "lh", "type": "text", "x": 380, "y": 40, "size": 18, "tone": "mute", "label": "싼 순서로 줄 세운 간선"}, {"id": "l0", "type": "text", "x": 380, "y": 74, "size": 20, "label": "1-3  (1)"}, {"id": "l1", "type": "text", "x": 380, "y": 108, "size": 20, "label": "2-3  (2)"}, {"id": "l2", "type": "text", "x": 380, "y": 142, "size": 20, "label": "4-5  (3)"}, {"id": "l3", "type": "text", "x": 380, "y": 176, "size": 20, "label": "1-2  (4)"}, {"id": "l4", "type": "text", "x": 380, "y": 210, "size": 20, "label": "2-4  (5)"}, {"id": "l5", "type": "text", "x": 380, "y": 244, "size": 20, "label": "3-4  (8)"}, {"id": "l6", "type": "text", "x": 380, "y": 278, "size": 20, "label": "3-5  (9)"}, {"id": "plab", "type": "text", "x": 24, "y": 372, "size": 18, "tone": "mute", "label": "부모"}, {"id": "ph1", "type": "text", "x": 134, "y": 338, "size": 18, "tone": "mute", "label": "1"}, {"id": "p1", "type": "box", "x": 120, "y": 352, "w": 40, "h": 40, "label": "1"}, {"id": "ph2", "type": "text", "x": 174, "y": 338, "size": 18, "tone": "mute", "label": "2"}, {"id": "p2", "type": "box", "x": 160, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph3", "type": "text", "x": 214, "y": 338, "size": 18, "tone": "mute", "label": "3"}, {"id": "p3", "type": "box", "x": 200, "y": 352, "w": 40, "h": 40, "label": "3"}, {"id": "ph4", "type": "text", "x": 254, "y": 338, "size": 18, "tone": "mute", "label": "4"}, {"id": "p4", "type": "box", "x": 240, "y": 352, "w": 40, "h": 40, "label": "4"}, {"id": "ph5", "type": "text", "x": 294, "y": 338, "size": 18, "tone": "mute", "label": "5"}, {"id": "p5", "type": "box", "x": 280, "y": 352, "w": 40, "h": 40, "label": "5"}, {"id": "grp", "type": "text", "x": 380, "y": 336, "size": 19, "label": "{1} {2} {3} {4} {5}"}, {"id": "tot", "type": "text", "x": 380, "y": 372, "size": 20, "label": "비용 합: 0"}], "note": "간선을 비용이 싼 순서로 줄 세웠어요. 아래 부모 표에서 칸마다 자기 자신이 부모라서, 지금은 다섯 칸이 모두 따로 된 덩어리 다섯 개예요.", "guess": {"ask": "가장 먼저 고를 간선은?", "choices": ["1-2", "1-3", "4-5"], "answer": ["1-3"]}}, {"title": "1-3 고름", "add": [{"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1, "tone": "red"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "red", "label": "1"}, {"id": "l0", "type": "text", "x": 380, "y": 74, "size": 20, "label": "1-3  (1)   고름", "tone": "red"}, {"id": "plab", "type": "text", "x": 24, "y": 372, "size": 18, "tone": "mute", "label": "부모"}, {"id": "ph1", "type": "text", "x": 134, "y": 338, "size": 18, "tone": "mute", "label": "1"}, {"id": "p1", "type": "box", "x": 120, "y": 352, "w": 40, "h": 40, "label": "1"}, {"id": "ph2", "type": "text", "x": 174, "y": 338, "size": 18, "tone": "mute", "label": "2"}, {"id": "p2", "type": "box", "x": 160, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph3", "type": "text", "x": 214, "y": 338, "size": 18, "tone": "mute", "label": "3"}, {"id": "p3", "type": "box", "x": 200, "y": 352, "w": 40, "h": 40, "label": "1", "tone": "red"}, {"id": "ph4", "type": "text", "x": 254, "y": 338, "size": 18, "tone": "mute", "label": "4"}, {"id": "p4", "type": "box", "x": 240, "y": 352, "w": 40, "h": 40, "label": "4"}, {"id": "ph5", "type": "text", "x": 294, "y": 338, "size": 18, "tone": "mute", "label": "5"}, {"id": "p5", "type": "box", "x": 280, "y": 352, "w": 40, "h": 40, "label": "5"}, {"id": "grp", "type": "text", "x": 380, "y": 336, "size": 19, "label": "{1, 3} {2} {4} {5}"}, {"id": "tot", "type": "text", "x": 380, "y": 372, "size": 20, "label": "비용 합: 1"}], "note": "1-3 간선(비용 1)을 봐요. 두 끝의 대표는 1번과 3번으로 달라요. 다른 덩어리를 잇는 간선이라 고르고, 대표 3번의 부모를 1번으로 바꿔 두 덩어리를 합쳐요. 비용 합은 1이에요.", "guess": {"ask": "다음 간선(2-3, 비용 2)은 고를까요, 버릴까요?", "choices": ["고름", "버림"], "answer": ["고름"]}}, {"title": "2-3 고름", "add": [{"id": "l0", "type": "text", "x": 380, "y": 74, "size": 20, "label": "1-3  (1)   고름", "tone": "blue"}, {"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1, "tone": "blue"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "blue", "label": "1"}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0, "tone": "red"}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "red", "label": "2"}, {"id": "l1", "type": "text", "x": 380, "y": 108, "size": 20, "label": "2-3  (2)   고름", "tone": "red"}, {"id": "plab", "type": "text", "x": 24, "y": 372, "size": 18, "tone": "mute", "label": "부모"}, {"id": "ph1", "type": "text", "x": 134, "y": 338, "size": 18, "tone": "mute", "label": "1"}, {"id": "p1", "type": "box", "x": 120, "y": 352, "w": 40, "h": 40, "label": "2", "tone": "red"}, {"id": "ph2", "type": "text", "x": 174, "y": 338, "size": 18, "tone": "mute", "label": "2"}, {"id": "p2", "type": "box", "x": 160, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph3", "type": "text", "x": 214, "y": 338, "size": 18, "tone": "mute", "label": "3"}, {"id": "p3", "type": "box", "x": 200, "y": 352, "w": 40, "h": 40, "label": "1"}, {"id": "ph4", "type": "text", "x": 254, "y": 338, "size": 18, "tone": "mute", "label": "4"}, {"id": "p4", "type": "box", "x": 240, "y": 352, "w": 40, "h": 40, "label": "4"}, {"id": "ph5", "type": "text", "x": 294, "y": 338, "size": 18, "tone": "mute", "label": "5"}, {"id": "p5", "type": "box", "x": 280, "y": 352, "w": 40, "h": 40, "label": "5"}, {"id": "grp", "type": "text", "x": 380, "y": 336, "size": 19, "label": "{1, 2, 3} {4} {5}"}, {"id": "tot", "type": "text", "x": 380, "y": 372, "size": 20, "label": "비용 합: 3"}], "note": "2-3 간선(비용 2)을 봐요. 두 끝의 대표는 2번과 1번으로 달라요. 다른 덩어리를 잇는 간선이라 고르고, 대표 1번의 부모를 2번으로 바꿔 두 덩어리를 합쳐요. 비용 합은 3이에요.", "guess": {"ask": "다음 간선(4-5, 비용 3)은 고를까요, 버릴까요?", "choices": ["고름", "버림"], "answer": ["고름"]}}, {"title": "4-5 고름", "add": [{"id": "l1", "type": "text", "x": 380, "y": 108, "size": 20, "label": "2-3  (2)   고름", "tone": "blue"}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0, "tone": "blue"}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "blue", "label": "2"}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0, "tone": "red"}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "red", "label": "3"}, {"id": "l2", "type": "text", "x": 380, "y": 142, "size": 20, "label": "4-5  (3)   고름", "tone": "red"}, {"id": "plab", "type": "text", "x": 24, "y": 372, "size": 18, "tone": "mute", "label": "부모"}, {"id": "ph1", "type": "text", "x": 134, "y": 338, "size": 18, "tone": "mute", "label": "1"}, {"id": "p1", "type": "box", "x": 120, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph2", "type": "text", "x": 174, "y": 338, "size": 18, "tone": "mute", "label": "2"}, {"id": "p2", "type": "box", "x": 160, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph3", "type": "text", "x": 214, "y": 338, "size": 18, "tone": "mute", "label": "3"}, {"id": "p3", "type": "box", "x": 200, "y": 352, "w": 40, "h": 40, "label": "1"}, {"id": "ph4", "type": "text", "x": 254, "y": 338, "size": 18, "tone": "mute", "label": "4"}, {"id": "p4", "type": "box", "x": 240, "y": 352, "w": 40, "h": 40, "label": "4"}, {"id": "ph5", "type": "text", "x": 294, "y": 338, "size": 18, "tone": "mute", "label": "5"}, {"id": "p5", "type": "box", "x": 280, "y": 352, "w": 40, "h": 40, "label": "4", "tone": "red"}, {"id": "grp", "type": "text", "x": 380, "y": 336, "size": 19, "label": "{1, 2, 3} {4, 5}"}, {"id": "tot", "type": "text", "x": 380, "y": 372, "size": 20, "label": "비용 합: 6"}], "note": "4-5 간선(비용 3)을 봐요. 두 끝의 대표는 4번과 5번으로 달라요. 다른 덩어리를 잇는 간선이라 고르고, 대표 5번의 부모를 4번으로 바꿔 두 덩어리를 합쳐요. 비용 합은 6이에요.", "guess": {"ask": "다음 간선(1-2, 비용 4)은 고를까요, 버릴까요?", "choices": ["고름", "버림"], "answer": ["버림"]}}, {"title": "1-2 버림", "add": [{"id": "l2", "type": "text", "x": 380, "y": 142, "size": 20, "label": "4-5  (3)   고름", "tone": "blue"}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0, "tone": "blue"}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "blue", "label": "3"}, {"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9, "tone": "red"}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "red", "label": "4"}, {"id": "l3", "type": "text", "x": 380, "y": 176, "size": 20, "label": "1-2  (4)   버림", "tone": "red"}, {"id": "plab", "type": "text", "x": 24, "y": 372, "size": 18, "tone": "mute", "label": "부모"}, {"id": "ph1", "type": "text", "x": 134, "y": 338, "size": 18, "tone": "mute", "label": "1"}, {"id": "p1", "type": "box", "x": 120, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph2", "type": "text", "x": 174, "y": 338, "size": 18, "tone": "mute", "label": "2"}, {"id": "p2", "type": "box", "x": 160, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph3", "type": "text", "x": 214, "y": 338, "size": 18, "tone": "mute", "label": "3"}, {"id": "p3", "type": "box", "x": 200, "y": 352, "w": 40, "h": 40, "label": "1"}, {"id": "ph4", "type": "text", "x": 254, "y": 338, "size": 18, "tone": "mute", "label": "4"}, {"id": "p4", "type": "box", "x": 240, "y": 352, "w": 40, "h": 40, "label": "4"}, {"id": "ph5", "type": "text", "x": 294, "y": 338, "size": 18, "tone": "mute", "label": "5"}, {"id": "p5", "type": "box", "x": 280, "y": 352, "w": 40, "h": 40, "label": "4"}, {"id": "grp", "type": "text", "x": 380, "y": 336, "size": 19, "label": "{1, 2, 3} {4, 5}"}, {"id": "tot", "type": "text", "x": 380, "y": 372, "size": 20, "label": "비용 합: 6"}], "note": "1-2 간선(비용 4)을 봐요. 두 끝에서 부모를 따라 올라가 보니 대표가 둘 다 2번이에요. 이미 같은 덩어리라서 이 간선을 더하면 고리가 생겨요. 버리고 넘어가요.", "guess": {"ask": "다음 간선(2-4, 비용 5)은 고를까요, 버릴까요?", "choices": ["고름", "버림"], "answer": ["고름"]}}, {"title": "2-4 고름", "add": [{"id": "l3", "type": "text", "x": 380, "y": 176, "size": 20, "label": "1-2  (4)   버림", "tone": "gray"}, {"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9, "tone": "gray"}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "gray", "label": "4"}, {"id": "e24", "type": "line", "x": 187.6, "y": 73.2, "x2": 272.4, "y2": 136.8, "tone": "red"}, {"id": "w24", "type": "text", "x": 240, "y": 88, "size": 19, "tone": "red", "label": "5"}, {"id": "l4", "type": "text", "x": 380, "y": 210, "size": 20, "label": "2-4  (5)   고름", "tone": "red"}, {"id": "plab", "type": "text", "x": 24, "y": 372, "size": 18, "tone": "mute", "label": "부모"}, {"id": "ph1", "type": "text", "x": 134, "y": 338, "size": 18, "tone": "mute", "label": "1"}, {"id": "p1", "type": "box", "x": 120, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph2", "type": "text", "x": 174, "y": 338, "size": 18, "tone": "mute", "label": "2"}, {"id": "p2", "type": "box", "x": 160, "y": 352, "w": 40, "h": 40, "label": "2"}, {"id": "ph3", "type": "text", "x": 214, "y": 338, "size": 18, "tone": "mute", "label": "3"}, {"id": "p3", "type": "box", "x": 200, "y": 352, "w": 40, "h": 40, "label": "1"}, {"id": "ph4", "type": "text", "x": 254, "y": 338, "size": 18, "tone": "mute", "label": "4"}, {"id": "p4", "type": "box", "x": 240, "y": 352, "w": 40, "h": 40, "label": "2", "tone": "red"}, {"id": "ph5", "type": "text", "x": 294, "y": 338, "size": 18, "tone": "mute", "label": "5"}, {"id": "p5", "type": "box", "x": 280, "y": 352, "w": 40, "h": 40, "label": "4"}, {"id": "grp", "type": "text", "x": 380, "y": 336, "size": 19, "label": "{1, 2, 3, 4, 5}"}, {"id": "tot", "type": "text", "x": 380, "y": 372, "size": 20, "label": "비용 합: 11"}, {"id": "l5", "type": "text", "x": 380, "y": 244, "size": 20, "label": "3-4  (8)   안 봄", "tone": "gray"}, {"id": "l6", "type": "text", "x": 380, "y": 278, "size": 20, "label": "3-5  (9)   안 봄", "tone": "gray"}, {"id": "n1", "type": "circle", "x": 60, "y": 150, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 170, "y": 60, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 170, "y": 240, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 290, "y": 150, "r": 22, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "n5", "type": "circle", "x": 290, "y": 290, "r": 22, "label": "5", "tone": "blue", "fill": "hachure"}], "note": "2-4 간선(비용 5)을 봐요. 두 끝의 대표는 2번과 4번으로 달라요. 다른 덩어리를 잇는 간선이라 고르고, 대표 4번의 부모를 2번으로 바꿔 두 덩어리를 합쳐요. 비용 합은 11이에요. 간선이 4개(칸 수 − 1)가 되어 여기서 멈춰요. 덩어리가 하나로 합쳐졌고, 남은 간선은 볼 필요가 없어요."}]}
```
:::

빨간 간선이 지금 보는 간선, 파란 간선은 고른 것, 회색은 버린 것이에요. 아래 부모 표에서 빨간 칸이 방금 바뀐 부모예요. 부모가 자기 자신인 칸이 그 덩어리의 대표예요.

프림은 같은 그래프를 다른 방향에서 풀어요. **1번 칸 하나짜리 트리에서 시작해, 트리 안과 바깥을 잇는 간선 중 가장 싼 것을 붙이는 일을 칸이 다 들어올 때까지 반복해요.**

::: sketch
```json
{"caption": "프림: 1번에서 시작해, 트리와 바깥을 잇는 가장 싼 간선을 하나씩 붙여요", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "처음: 트리 = {1}", "add": [{"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9, "tone": "yellow"}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "yellow", "label": "4"}, {"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1, "tone": "yellow"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "yellow", "label": "1"}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "mute", "label": "2"}, {"id": "e24", "type": "line", "x": 187.6, "y": 73.2, "x2": 272.4, "y2": 136.8}, {"id": "w24", "type": "text", "x": 240, "y": 88, "size": 19, "tone": "mute", "label": "5"}, {"id": "e34", "type": "line", "x": 187.6, "y": 226.8, "x2": 272.4, "y2": 163.2}, {"id": "w34", "type": "text", "x": 242, "y": 212, "size": 19, "tone": "mute", "label": "8"}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "mute", "label": "3"}, {"id": "e35", "type": "line", "x": 190.3, "y": 248.5, "x2": 269.7, "y2": 281.5}, {"id": "w35", "type": "text", "x": 214, "y": 290, "size": 19, "tone": "mute", "label": "9"}, {"id": "n1", "type": "circle", "x": 60, "y": 150, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 170, "y": 60, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 170, "y": 240, "r": 22, "label": "3"}, {"id": "n4", "type": "circle", "x": 290, "y": 150, "r": 22, "label": "4"}, {"id": "n5", "type": "circle", "x": 290, "y": 290, "r": 22, "label": "5"}, {"id": "sh", "type": "text", "x": 380, "y": 40, "size": 18, "tone": "mute", "label": "트리와 바깥을 잇는 간선"}, {"id": "s0", "type": "text", "x": 380, "y": 74, "size": 20, "label": "1-3  (1)", "tone": "yellow"}, {"id": "s1", "type": "text", "x": 380, "y": 108, "size": 20, "label": "1-2  (4)", "tone": "yellow"}, {"id": "tot", "type": "text", "x": 380, "y": 296, "size": 20, "label": "비용 합: 0"}], "note": "1번에서 시작해요. 파란 칸이 지금 트리, 노란 간선은 트리 안과 바깥을 잇는 후보예요. 후보 중 가장 싼 것 하나를 붙여요.", "guess": {"ask": "처음 붙일 간선은?", "choices": ["1-3", "1-2"], "answer": ["1-3"]}}, {"title": "1-3 붙임", "add": [{"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9, "tone": "yellow"}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "yellow", "label": "4"}, {"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1, "tone": "red"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "red", "label": "1"}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0, "tone": "yellow"}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "yellow", "label": "2"}, {"id": "e24", "type": "line", "x": 187.6, "y": 73.2, "x2": 272.4, "y2": 136.8}, {"id": "w24", "type": "text", "x": 240, "y": 88, "size": 19, "tone": "mute", "label": "5"}, {"id": "e34", "type": "line", "x": 187.6, "y": 226.8, "x2": 272.4, "y2": 163.2, "tone": "yellow"}, {"id": "w34", "type": "text", "x": 242, "y": 212, "size": 19, "tone": "yellow", "label": "8"}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "mute", "label": "3"}, {"id": "e35", "type": "line", "x": 190.3, "y": 248.5, "x2": 269.7, "y2": 281.5, "tone": "yellow"}, {"id": "w35", "type": "text", "x": 214, "y": 290, "size": 19, "tone": "yellow", "label": "9"}, {"id": "n1", "type": "circle", "x": 60, "y": 150, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 170, "y": 60, "r": 22, "label": "2"}, {"id": "n3", "type": "circle", "x": 170, "y": 240, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 290, "y": 150, "r": 22, "label": "4"}, {"id": "n5", "type": "circle", "x": 290, "y": 290, "r": 22, "label": "5"}, {"id": "s0", "type": "text", "x": 380, "y": 74, "size": 20, "label": "2-3  (2)", "tone": "yellow"}, {"id": "s1", "type": "text", "x": 380, "y": 108, "size": 20, "label": "1-2  (4)", "tone": "yellow"}, {"id": "s2", "type": "text", "x": 380, "y": 142, "size": 20, "label": "3-4  (8)", "tone": "yellow"}, {"id": "s3", "type": "text", "x": 380, "y": 176, "size": 20, "label": "3-5  (9)", "tone": "yellow"}, {"id": "tot", "type": "text", "x": 380, "y": 296, "size": 20, "label": "비용 합: 1"}], "note": "후보 중 가장 싼 1-3 간선(비용 1)을 붙여 3번이 트리에 들어와요. 비용 합은 1이에요.", "guess": {"ask": "다음에 붙일 간선은?", "choices": ["2-3", "1-2", "3-4", "3-5"], "answer": ["2-3"]}}, {"title": "2-3 붙임", "remove": ["s3"], "add": [{"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9, "tone": "gray"}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "gray", "label": "4"}, {"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1, "tone": "blue"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "blue", "label": "1"}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0, "tone": "red"}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "red", "label": "2"}, {"id": "e24", "type": "line", "x": 187.6, "y": 73.2, "x2": 272.4, "y2": 136.8, "tone": "yellow"}, {"id": "w24", "type": "text", "x": 240, "y": 88, "size": 19, "tone": "yellow", "label": "5"}, {"id": "e34", "type": "line", "x": 187.6, "y": 226.8, "x2": 272.4, "y2": 163.2, "tone": "yellow"}, {"id": "w34", "type": "text", "x": 242, "y": 212, "size": 19, "tone": "yellow", "label": "8"}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "mute", "label": "3"}, {"id": "e35", "type": "line", "x": 190.3, "y": 248.5, "x2": 269.7, "y2": 281.5, "tone": "yellow"}, {"id": "w35", "type": "text", "x": 214, "y": 290, "size": 19, "tone": "yellow", "label": "9"}, {"id": "n1", "type": "circle", "x": 60, "y": 150, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 170, "y": 60, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 170, "y": 240, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 290, "y": 150, "r": 22, "label": "4"}, {"id": "n5", "type": "circle", "x": 290, "y": 290, "r": 22, "label": "5"}, {"id": "s0", "type": "text", "x": 380, "y": 74, "size": 20, "label": "2-4  (5)", "tone": "yellow"}, {"id": "s1", "type": "text", "x": 380, "y": 108, "size": 20, "label": "3-4  (8)", "tone": "yellow"}, {"id": "s2", "type": "text", "x": 380, "y": 142, "size": 20, "label": "3-5  (9)", "tone": "yellow"}, {"id": "tot", "type": "text", "x": 380, "y": 296, "size": 20, "label": "비용 합: 3"}], "note": "후보 중 가장 싼 2-3 간선(비용 2)을 붙여 2번이 트리에 들어와요. 비용 합은 3이에요. 이제 양 끝이 다 트리 안에 있는 1-2 간선은 고리만 만들어서 회색으로 빠져요.", "guess": {"ask": "다음에 붙일 간선은?", "choices": ["2-4", "3-4", "3-5"], "answer": ["2-4"]}}, {"title": "2-4 붙임", "remove": ["s2"], "add": [{"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9, "tone": "gray"}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "gray", "label": "4"}, {"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1, "tone": "blue"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "blue", "label": "1"}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0, "tone": "blue"}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "blue", "label": "2"}, {"id": "e24", "type": "line", "x": 187.6, "y": 73.2, "x2": 272.4, "y2": 136.8, "tone": "red"}, {"id": "w24", "type": "text", "x": 240, "y": 88, "size": 19, "tone": "red", "label": "5"}, {"id": "e34", "type": "line", "x": 187.6, "y": 226.8, "x2": 272.4, "y2": 163.2, "tone": "gray"}, {"id": "w34", "type": "text", "x": 242, "y": 212, "size": 19, "tone": "gray", "label": "8"}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0, "tone": "yellow"}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "yellow", "label": "3"}, {"id": "e35", "type": "line", "x": 190.3, "y": 248.5, "x2": 269.7, "y2": 281.5, "tone": "yellow"}, {"id": "w35", "type": "text", "x": 214, "y": 290, "size": 19, "tone": "yellow", "label": "9"}, {"id": "n1", "type": "circle", "x": 60, "y": 150, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 170, "y": 60, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 170, "y": 240, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 290, "y": 150, "r": 22, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "n5", "type": "circle", "x": 290, "y": 290, "r": 22, "label": "5"}, {"id": "s0", "type": "text", "x": 380, "y": 74, "size": 20, "label": "4-5  (3)", "tone": "yellow"}, {"id": "s1", "type": "text", "x": 380, "y": 108, "size": 20, "label": "3-5  (9)", "tone": "yellow"}, {"id": "tot", "type": "text", "x": 380, "y": 296, "size": 20, "label": "비용 합: 8"}], "note": "후보 중 가장 싼 2-4 간선(비용 5)을 붙여 4번이 트리에 들어와요. 비용 합은 8이에요. 이제 양 끝이 다 트리 안에 있는 3-4 간선은 고리만 만들어서 회색으로 빠져요.", "guess": {"ask": "다음에 붙일 간선은?", "choices": ["4-5", "3-5"], "answer": ["4-5"]}}, {"title": "4-5 붙임", "remove": ["s1"], "add": [{"id": "e12", "type": "line", "x": 77.0, "y": 136.1, "x2": 153.0, "y2": 73.9, "tone": "gray"}, {"id": "w12", "type": "text", "x": 92, "y": 92, "size": 19, "tone": "gray", "label": "4"}, {"id": "e13", "type": "line", "x": 77.0, "y": 163.9, "x2": 153.0, "y2": 226.1, "tone": "blue"}, {"id": "w13", "type": "text", "x": 92, "y": 212, "size": 19, "tone": "blue", "label": "1"}, {"id": "e23", "type": "line", "x": 170.0, "y": 82.0, "x2": 170.0, "y2": 218.0, "tone": "blue"}, {"id": "w23", "type": "text", "x": 180, "y": 150, "size": 19, "tone": "blue", "label": "2"}, {"id": "e24", "type": "line", "x": 187.6, "y": 73.2, "x2": 272.4, "y2": 136.8, "tone": "blue"}, {"id": "w24", "type": "text", "x": 240, "y": 88, "size": 19, "tone": "blue", "label": "5"}, {"id": "e34", "type": "line", "x": 187.6, "y": 226.8, "x2": 272.4, "y2": 163.2, "tone": "gray"}, {"id": "w34", "type": "text", "x": 242, "y": 212, "size": 19, "tone": "gray", "label": "8"}, {"id": "e45", "type": "line", "x": 290.0, "y": 172.0, "x2": 290.0, "y2": 268.0, "tone": "red"}, {"id": "w45", "type": "text", "x": 302, "y": 220, "size": 19, "tone": "red", "label": "3"}, {"id": "e35", "type": "line", "x": 190.3, "y": 248.5, "x2": 269.7, "y2": 281.5, "tone": "gray"}, {"id": "w35", "type": "text", "x": 214, "y": 290, "size": 19, "tone": "gray", "label": "9"}, {"id": "n1", "type": "circle", "x": 60, "y": 150, "r": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 170, "y": 60, "r": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "n3", "type": "circle", "x": 170, "y": 240, "r": 22, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "n4", "type": "circle", "x": 290, "y": 150, "r": 22, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "n5", "type": "circle", "x": 290, "y": 290, "r": 22, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "tot", "type": "text", "x": 380, "y": 296, "size": 20, "label": "비용 합: 11"}, {"id": "s0", "type": "text", "x": 380, "y": 74, "size": 20, "tone": "mute", "label": "(없음)"}], "note": "4-5 간선(비용 3)을 붙이면 다섯 칸이 모두 트리에 들어와요. 비용 합은 11이에요. 고른 간선 묶음은 크루스칼과 똑같고, 붙이는 순서만 달라요."}]}
```
:::

노란 간선이 지금의 후보, 파란 칸과 파란 간선이 지금까지 만든 트리예요. 코드로 두 방법을 돌려 볼게요.

```python
import heapq

n = 5
edges = [(1, 2, 4), (1, 3, 1), (2, 3, 2), (2, 4, 5), (3, 4, 8), (4, 5, 3), (3, 5, 9)]

def kruskal():
    parent = list(range(n + 1))          # 처음엔 모두 자기 자신이 부모(대표)
    def find(x):                         # 부모를 따라 올라가 대표를 찾아요
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total, picked = 0, []
    for a, b, w in sorted(edges, key=lambda e: e[2]):    # 싼 간선부터
        ra, rb = find(a), find(b)
        if ra == rb:
            print(f"  {a}-{b} ({w}) 버림: 이미 같은 덩어리")
            continue
        parent[rb] = ra                  # 두 덩어리를 합쳐요
        total += w
        picked.append((a, b, w))
        print(f"  {a}-{b} ({w}) 고름, 합 {total}")
        if len(picked) == n - 1:
            break
    return total

def prim(start=1):
    graph = {v: [] for v in range(1, n + 1)}
    for a, b, w in edges:
        graph[a].append((w, b))
        graph[b].append((w, a))
    seen = set()
    heap = [(0, start)]                  # (붙이는 비용, 칸)
    total = 0
    while heap:
        w, u = heapq.heappop(heap)       # 가장 싼 후보부터
        if u in seen:
            continue                     # 이미 트리 안이면 건너뛰어요
        seen.add(u)
        total += w
        for e in graph[u]:
            if e[1] not in seen:
                heapq.heappush(heap, e)
    return total

print("크루스칼:")
print("  최소 비용:", kruskal())
print("프림 최소 비용:", prim())
```

실행 결과

```text
크루스칼:
  1-3 (1) 고름, 합 1
  2-3 (2) 고름, 합 3
  4-5 (3) 고름, 합 6
  1-2 (4) 버림: 이미 같은 덩어리
  2-4 (5) 고름, 합 11
  최소 비용: 11
프림 최소 비용: 11
```

두 방법 모두 11이에요. 간선 4개짜리 묶음을 모두 만들어 신장 트리 21개의 비용을 비교해 봐도 최솟값은 11이었어요.

## 왜 이렇게 돼요?

1. 칸들을 아무렇게나 두 편으로 나눴을 때, 두 편을 잇는 간선 중 가장 싼 것을 "다리 간선"이라고 불러 볼게요.
2. 어떤 최소 신장 트리가 이 다리 간선을 안 쓴다고 해 봐요. 그 트리에 다리 간선을 더하면 고리가 하나 생기고, 그 고리에는 두 편을 잇는 다른 간선이 꼭 하나 더 있어요.
3. 그 다른 간선을 빼고 다리 간선을 넣어도 여전히 신장 트리예요. 다리 간선이 더 비싸지 않으니 비용도 늘지 않아요. 이런 바꿔 끼우기 증명을 교환 논증(exchange argument)이라고 해요.
4. 그래서 "두 편을 잇는 가장 싼 간선"은 언제 골라도 손해가 없어요. 크루스칼은 덩어리 사이의 가장 싼 간선을, 프림은 트리와 바깥 사이의 가장 싼 간선을 고르니 둘 다 맞아요.

## 이럴 땐 조심해요

- **그래프가 끊겨 있으면** 간선을 다 봐도 V − 1개가 안 돼요. 신장 트리가 없고, 조각마다 하나씩 나오는 최소 신장 숲(forest)이 남아요.
- **비용이 같은 간선이 있으면** 고르는 트리는 여러 개일 수 있지만 비용 합은 같아요.
- **음수 비용**도 그대로 돼요. 최단 경로와 달리 "길이 늘어나기만 한다"는 가정이 필요 없거든요.
- **복잡도**: 간선이 E개면 크루스칼은 정렬이 대부분이라 O(E log E), 프림은 힙으로 O(E log V)예요. O(…)는 입력이 커질 때 시간이 어떻게 늘어나는지 나타내는 표기(빅오, Big-O)예요.
- **최단 경로와 헷갈리지 마세요.** 트리 위의 길이 두 칸 사이의 최단 경로라는 보장은 없어요. 위 예에서 3번에서 5번까지 트리 위 길은 3-2-4-5로 2 + 5 + 3 = 10이지만, 트리에 없는 간선 3-5 하나로 가면 9예요. 최소 신장 트리는 "전체 비용 합"을, 최단 경로는 "한 쌍의 거리"를 줄여요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**크루스칼**

간선 목록을 정렬해서 훑어요. 유니온 파인드가 필요해요. 간선 목록으로 입력이 주어지면 코드가 짧아요.
:::
::: col
**프림**

한 칸에서 트리를 키워요. 칸마다 이웃 목록과 힙이 필요해요. 모양은 다익스트라와 거의 같고, 비교하는 값만 달라요.
:::
::::

## 스스로 확인해 봐요

::: check
간선 1-2(비용 4)는 왜 버렸을까요? 골랐다면 무엇이 생기나요?

그 시점에 1, 2, 3번이 이미 1-3과 2-3으로 이어져 있었어요. 1-2를 더하면 1-2-3-1 고리가 생겨요. 고리의 간선 하나는 빼도 연결이 유지되니 비용만 늘어요.
:::

::: check
프림을 4번 칸에서 시작하면 어떤 순서로 간선을 붙일까요? 비용 합은 그대로일까요?

4-5(3), 2-4(5), 2-3(2), 1-3(1) 순서예요. 붙이는 순서만 다르고, 고른 간선 묶음과 비용 합 11은 같아요.
:::

::: check
안 보고 다시 만들어 보기: 크루스칼을 다시 써 보세요. 유니온 파인드는 어느 줄에서 쓰나요?

간선마다 두 끝의 대표를 파인드로 구해서 같으면 건너뛰고, 다르면 한 대표를 다른 대표 밑에 붙이는 유니온을 해요.
:::
