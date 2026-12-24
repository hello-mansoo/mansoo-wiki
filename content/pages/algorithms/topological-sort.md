---
{
  "title": "위상 정렬",
  "titleEn": "Topological Sort",
  "summary": "\"A를 B보다 먼저\"라는 선후 관계를 모두 지키도록 방향 그래프의 칸을 한 줄로 세워요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["graph","dag","queue"],
  "links": [
    {"to":"algorithms/queue-deque","kind":"builds_on","reason":"위상 정렬(Kahn)은 앞선 일이 모두 끝난 칸을 큐에 넣고 넣은 순서대로 꺼내요. 큐가 '지금 시작할 수 있는 일' 목록이에요."},
    {"to":"algorithms/graph-representation","kind":"builds_on","reason":"칸마다 '내 뒤에 오는 칸' 목록(인접 리스트)이 있어야, 위상 정렬에서 한 칸을 처리할 때 뒤 칸들의 남은 진입 차수를 줄일 수 있어요."},
    {"to":"algorithms/dynamic-programming","kind":"then","reason":"동적 계획법은 작은 문제의 답이 먼저 있어야 큰 문제를 풀어요. 문제 사이 의존을 그래프로 보면, 푸는 순서가 곧 위상 정렬 순서예요."},
    {"to":"algorithms/boj-2252","kind":"applies","reason":"줄 세우기(백준 2252)에서 'A 학생이 B 학생 앞에 서야 한다'는 비교 결과가 간선(A→B)이고, 위상 정렬로 진입 차수 0인 학생부터 세우면 조건을 지키는 줄이 나와요."},
    {"to":"javascript/modules-esm-cjs","kind":"related","reason":"ES 모듈은 import한 모듈을 먼저 실행해요. 의존받는 모듈을 의존하는 모듈보다 앞에 두는 일이라 위상 정렬과 같은 문제예요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §20.4 Topological sort","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"A. B. Kahn, Topological sorting of large networks, Communications of the ACM 5(11), 1962","publisher":"ACM","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

수강 신청에서 "자료구조를 들어야 알고리즘을 들을 수 있어요", 빌드에서 "이 파일을 먼저 컴파일해야 저 파일을 컴파일할 수 있어요" 같은 **선후 관계**가 여러 개 있을 때, 모두를 지키는 순서 하나는 어떻게 찾을까요? 관계를 하나씩 보며 손으로 끼워 넣으면 앞에서 정한 자리를 계속 바꿔야 해요. 위상 정렬은 "지금 막힌 게 없는 일"부터 하나씩 꺼내서 이 문제를 한 번에 풀어요.

## 이름부터 알고 가요

- **위상 정렬(Topological Sort)**: 방향 그래프의 칸들을, 모든 간선(A→B)에서 앞 칸(A)이 뒤 칸(B)보다 먼저 오도록 한 줄로 늘어놓는 것이에요.
- **방향 그래프(Directed Graph)**: 간선에 방향이 있는 그래프예요. 간선(A→B)은 "A 다음에 B"라는 뜻이에요.
- **방향 비순환 그래프(Directed Acyclic Graph, DAG)**: 방향을 따라가도 제자리로 돌아오는 고리(사이클)가 없는 방향 그래프예요. 위상 정렬은 DAG에서만 돼요.
- **진입 차수(In-degree)**: 한 칸으로 들어오는 간선 수예요. "아직 안 끝난 앞 일의 수"로 읽으면 돼요.
- **Kahn 알고리즘(Kahn's Algorithm)**: 진입 차수가 0인 칸을 큐에 넣고 꺼내며 정렬하는 방법이에요. 1962년에 칸(A. B. Kahn)이 발표했어요.

비유하면 옷 입는 순서예요. 양말을 신어야 신발을 신고, 셔츠를 입어야 넥타이를 매죠. 지금 막힌 게 없는 옷부터 하나씩 입으면 돼요.

## 한 칸씩 따라가 봐요

일 6개와 선후 관계 6개(1→2, 1→3, 6→3, 2→4, 3→4, 4→5)가 있어요. 처음 진입 차수는 이래요.

| 칸 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 진입 차수 | 0 | 1 | 2 | 2 | 1 | 0 |

규칙은 하나예요. **큐 맨 앞 칸을 꺼내 결과에 붙이고, 그 칸 뒤에 오는 칸들의 진입 차수를 1씩 줄여요. 0이 된 칸은 큐 뒤에 넣어요.** 처음 큐에는 진입 차수 0인 1과 6이 번호 순으로 서 있어요.

::: sketch
```json
{"caption": "칸 6개의 위상 정렬: 진입 0인 칸부터 큐로 꺼내기 (Kahn)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "처음", "add": [{"id": "e12", "type": "arrow", "x": 106.0, "y": 70.0, "x2": 201.0, "y2": 70.0}, {"id": "e13", "type": "arrow", "x": 100.3, "y": 86.2, "x2": 207.4, "y2": 171.9}, {"id": "e63", "type": "arrow", "x": 106.0, "y": 190.0, "x2": 201.0, "y2": 190.0}, {"id": "e24", "type": "arrow", "x": 254.1, "y": 79.7, "x2": 353.1, "y2": 119.2}, {"id": "e34", "type": "arrow", "x": 254.1, "y": 180.3, "x2": 353.1, "y2": 140.8}, {"id": "e45", "type": "arrow", "x": 406.0, "y": 130.0, "x2": 501.0, "y2": 130.0}, {"id": "n1", "type": "circle", "x": 80, "y": 70, "r": 26, "label": "1", "tone": "yellow", "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4"}, {"id": "n5", "type": "circle", "x": 530, "y": 130, "r": 26, "label": "5"}, {"id": "n6", "type": "circle", "x": 80, "y": 190, "r": 26, "label": "6", "tone": "yellow", "fill": "hachure"}, {"id": "d1", "type": "text", "x": 54, "y": 114, "size": 18, "tone": "mute", "label": "진입 0"}, {"id": "d2", "type": "text", "x": 204, "y": 114, "size": 18, "tone": "mute", "label": "진입 1"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "mute", "label": "진입 2"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "mute", "label": "진입 2"}, {"id": "d5", "type": "text", "x": 504, "y": 174, "size": 18, "tone": "mute", "label": "진입 1"}, {"id": "d6", "type": "text", "x": 54, "y": 234, "size": 18, "tone": "mute", "label": "진입 0"}, {"id": "lq", "type": "text", "x": 24, "y": 296, "size": 20, "tone": "mute", "label": "큐"}, {"id": "lo", "type": "text", "x": 24, "y": 354, "size": 20, "tone": "mute", "label": "결과"}, {"id": "q1", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "1", "tone": "yellow", "fill": "hachure"}, {"id": "q6", "type": "box", "x": 152, "y": 276, "w": 44, "h": 40, "label": "6", "tone": "yellow", "fill": "hachure"}], "note": "화살표(A → B)는 'A 다음에 B'라는 뜻이에요. 칸 아래 '진입'은 아직 기다리는 앞 일의 수예요. 기다릴 게 없는 칸(1, 6)만 큐에 넣고 시작해요.", "guess": {"ask": "가장 먼저 꺼낼 칸은?", "choices": ["1", "6"], "answer": ["1"]}}, {"title": "1 꺼내기", "add": [{"id": "e12", "type": "arrow", "x": 106.0, "y": 70.0, "x2": 201.0, "y2": 70.0, "tone": "red"}, {"id": "e13", "type": "arrow", "x": 100.3, "y": 86.2, "x2": 207.4, "y2": 171.9, "tone": "red"}, {"id": "n1", "type": "circle", "x": 80, "y": 70, "r": 26, "label": "1", "tone": "red"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "d2", "type": "text", "x": 204, "y": 114, "size": 18, "tone": "red", "label": "진입 0"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "red", "label": "진입 1"}, {"id": "q6", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "6", "tone": "yellow", "fill": "hachure"}, {"id": "q2", "type": "box", "x": 152, "y": 276, "w": 44, "h": 40, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 100, "y": 334, "w": 44, "h": 40, "label": "1", "tone": "blue"}], "note": "큐 맨 앞의 1번을 꺼내 결과에 붙여요. 1번이 끝났으니 뒤에 오는 칸의 진입을 하나씩 줄여요(2번 1→0, 3번 2→1). 0이 된 2번은 ==큐 뒤에 서요==.", "remove": ["q1"], "guess": {"ask": "다음에 6번을 꺼내면 3번은 큐에 들어갈까요?", "choices": ["들어가요", "아직 못 들어가요"], "answer": ["들어가요"]}}, {"title": "6 꺼내기", "add": [{"id": "e12", "type": "arrow", "x": 106.0, "y": 70.0, "x2": 201.0, "y2": 70.0, "tone": "gray"}, {"id": "e13", "type": "arrow", "x": 100.3, "y": 86.2, "x2": 207.4, "y2": 171.9, "tone": "gray"}, {"id": "e63", "type": "arrow", "x": 106.0, "y": 190.0, "x2": 201.0, "y2": 190.0, "tone": "red"}, {"id": "n1", "type": "circle", "x": 80, "y": 70, "r": 26, "label": "1", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "n6", "type": "circle", "x": 80, "y": 190, "r": 26, "label": "6", "tone": "red"}, {"id": "d2", "type": "text", "x": 204, "y": 114, "size": 18, "tone": "mute", "label": "진입 0"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "red", "label": "진입 0"}, {"id": "q2", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "q3", "type": "box", "x": 152, "y": 276, "w": 44, "h": 40, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "o6", "type": "box", "x": 152, "y": 334, "w": 44, "h": 40, "label": "6", "tone": "blue"}], "note": "큐 맨 앞의 6번을 꺼내 결과에 붙여요. 6번이 끝났으니 뒤에 오는 칸의 진입을 하나씩 줄여요(3번 1→0). 0이 된 3번은 ==큐 뒤에 서요==.", "remove": ["q6"], "guess": {"ask": "다음에 2번을 꺼내면 4번은 큐에 들어갈까요?", "choices": ["들어가요", "아직 못 들어가요"], "answer": ["아직 못 들어가요"]}}, {"title": "2 꺼내기", "add": [{"id": "e63", "type": "arrow", "x": 106.0, "y": 190.0, "x2": 201.0, "y2": 190.0, "tone": "gray"}, {"id": "e24", "type": "arrow", "x": 254.1, "y": 79.7, "x2": 353.1, "y2": 119.2, "tone": "red"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2", "tone": "red"}, {"id": "n6", "type": "circle", "x": 80, "y": 190, "r": 26, "label": "6", "tone": "blue"}, {"id": "d3", "type": "text", "x": 204, "y": 234, "size": 18, "tone": "mute", "label": "진입 0"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "red", "label": "진입 1"}, {"id": "q3", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 204, "y": 334, "w": 44, "h": 40, "label": "2", "tone": "blue"}], "note": "큐 맨 앞의 2번을 꺼내 결과에 붙여요. 2번이 끝났으니 뒤에 오는 칸의 진입을 하나씩 줄여요(4번 2→1). 4번은 아직 **1**이 남아서 큐에 못 들어가요.", "remove": ["q2"], "guess": {"ask": "다음에 3번을 꺼내면 4번은 큐에 들어갈까요?", "choices": ["들어가요", "아직 못 들어가요"], "answer": ["들어가요"]}}, {"title": "3 꺼내기", "add": [{"id": "e24", "type": "arrow", "x": 254.1, "y": 79.7, "x2": 353.1, "y2": 119.2, "tone": "gray"}, {"id": "e34", "type": "arrow", "x": 254.1, "y": 180.3, "x2": 353.1, "y2": 140.8, "tone": "red"}, {"id": "n2", "type": "circle", "x": 230, "y": 70, "r": 26, "label": "2", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3", "tone": "red"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "red", "label": "진입 0"}, {"id": "q4", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "o3", "type": "box", "x": 256, "y": 334, "w": 44, "h": 40, "label": "3", "tone": "blue"}], "note": "큐 맨 앞의 3번을 꺼내 결과에 붙여요. 3번이 끝났으니 뒤에 오는 칸의 진입을 하나씩 줄여요(4번 1→0). 0이 된 4번은 ==큐 뒤에 서요==.", "remove": ["q3"]}, {"title": "4 꺼내기", "add": [{"id": "e34", "type": "arrow", "x": 254.1, "y": 180.3, "x2": 353.1, "y2": 140.8, "tone": "gray"}, {"id": "e45", "type": "arrow", "x": 406.0, "y": 130.0, "x2": 501.0, "y2": 130.0, "tone": "red"}, {"id": "n3", "type": "circle", "x": 230, "y": 190, "r": 26, "label": "3", "tone": "blue"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4", "tone": "red"}, {"id": "n5", "type": "circle", "x": 530, "y": 130, "r": 26, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "d4", "type": "text", "x": 354, "y": 174, "size": 18, "tone": "mute", "label": "진입 0"}, {"id": "d5", "type": "text", "x": 504, "y": 174, "size": 18, "tone": "red", "label": "진입 0"}, {"id": "q5", "type": "box", "x": 100, "y": 276, "w": 44, "h": 40, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "o4", "type": "box", "x": 308, "y": 334, "w": 44, "h": 40, "label": "4", "tone": "blue"}], "note": "큐 맨 앞의 4번을 꺼내 결과에 붙여요. 4번이 끝났으니 뒤에 오는 칸의 진입을 하나씩 줄여요(5번 1→0). 0이 된 5번은 ==큐 뒤에 서요==.", "remove": ["q4"]}, {"title": "5 꺼내기", "add": [{"id": "e45", "type": "arrow", "x": 406.0, "y": 130.0, "x2": 501.0, "y2": 130.0, "tone": "gray"}, {"id": "n4", "type": "circle", "x": 380, "y": 130, "r": 26, "label": "4", "tone": "blue"}, {"id": "n5", "type": "circle", "x": 530, "y": 130, "r": 26, "label": "5", "tone": "red"}, {"id": "d5", "type": "text", "x": 504, "y": 174, "size": 18, "tone": "mute", "label": "진입 0"}, {"id": "o5", "type": "box", "x": 360, "y": 334, "w": 44, "h": 40, "label": "5", "tone": "blue"}, {"id": "qe", "type": "text", "x": 100, "y": 296, "size": 20, "tone": "mute", "label": "(비어 있음)"}], "note": "5번을 꺼내 결과에 붙여요. 뒤에 오는 칸이 없고 큐도 비어서 끝나요. 결과 순서(1, 6, 2, 3, 4, 5)는 모든 화살표 방향을 지켜요.", "remove": ["q5"]}]}
```
:::

노란 칸은 큐에서 기다리는 칸, 빨간 칸은 방금 꺼낸 칸, 파란 칸은 결과에 붙은 칸이에요. 칸 아래 숫자가 남은 진입 차수예요. 4번은 2와 3이 **둘 다** 끝난 뒤에야 0이 돼서 큐에 들어가요.

```python
from collections import deque

def kahn(n, edges):
    graph = {v: [] for v in range(1, n + 1)}
    indeg = {v: 0 for v in range(1, n + 1)}
    for a, b in edges:
        graph[a].append(b)
        indeg[b] += 1                # b가 기다리는 앞 일의 수
    q = deque(v for v in range(1, n + 1) if indeg[v] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indeg[v] -= 1
            if indeg[v] == 0:        # 기다릴 게 없어지면 줄 뒤에
                q.append(v)
    return order

edges = [(1, 2), (1, 3), (6, 3), (2, 4), (3, 4), (4, 5)]
print("순서:", kahn(6, edges))
print("고리 추가:", kahn(6, edges + [(5, 2)]))
```

실행 결과

```text
순서: [1, 6, 2, 3, 4, 5]
고리 추가: [1, 6, 3]
```

## 왜 이렇게 돼요?

1. 어떤 칸이 큐에 들어가는 때는 진입 차수가 0이 된 때, 즉 그 칸 앞의 칸이 **모두 결과에 붙은 뒤**예요.
2. 그래서 결과에서 어떤 칸도 자기 앞 칸보다 먼저 나오지 않아요. 모든 간선(A→B)에서 앞 칸(A)이 뒤 칸(B)보다 앞이에요.
3. 칸마다 한 번 꺼내고 간선마다 한 번 줄이니까 시간은 O(V + E)예요. 여기서 V는 칸 수, E는 간선 수를 뜻해요.

## 이럴 땐 조심해요

- **고리가 있으면 멈춰요**: 위에 간선 5→2를 더하면 2, 4, 5가 서로를 기다려서 진입 차수가 영영 0이 안 돼요. 결과가 `[1, 6, 3]` 세 칸에서 멈춰요. **결과 길이가 칸 수보다 짧으면 고리가 있다**는 판정에 그대로 써요.
- **답이 하나가 아니에요**: 1과 6은 서로 관계가 없어서 6을 먼저 꺼내도 맞아요. 문제가 "번호가 작은 것부터" 같은 규칙을 주면 큐 대신 힙(우선순위 큐)을 써요.
- **깊이 우선 탐색(DFS)으로도 돼요**: DFS에서 칸이 끝나는 순서를 뒤집어도 위상 정렬이에요. 같은 그래프에서 Kahn 알고리즘과 다른 줄이 나오지만, 모든 간선의 방향을 지켜요.

```python
edges = [(1, 2), (1, 3), (6, 3), (2, 4), (3, 4), (4, 5)]
graph = {v: [] for v in range(1, 7)}
for a, b in edges:
    graph[a].append(b)
seen, finished = set(), []

def dfs(u):
    seen.add(u)
    for v in graph[u]:
        if v not in seen:
            dfs(v)
    finished.append(u)               # 뒤에 오는 칸을 모두 끝낸 뒤에 끝나요

for v in range(1, 7):
    if v not in seen:
        dfs(v)
print("끝난 순서:", finished)
print("뒤집으면:", finished[::-1])
```

실행 결과

```text
끝난 순서: [5, 4, 2, 3, 1, 6]
뒤집으면: [6, 1, 3, 2, 4, 5]
```

## 비슷한 것과 견줘 봐요

너비 우선 탐색(BFS)과 코드 모양이 거의 같아요. 다른 점은 큐에 넣는 조건이에요. BFS는 "처음 본 칸"을 넣고, 위상 정렬은 "기다리는 일이 0이 된 칸"을 넣어요.

::: fold
**JavaScript를 안다면**

- ES 모듈은 import한 모듈을 먼저 실행해요. 모듈 의존 관계에서 같은 순서 문제를 푸는 셈이에요.
- 큐는 배열과 "앞" 번호 하나로 만들어요. `shift()` 메서드는 남은 칸을 매번 당겨서 느려요.
:::

## 스스로 확인해 봐요

::: check
왜 진입 차수가 0인 칸만 큐에 넣을까요? 진입 차수가 1인 칸을 넣으면 무엇이 깨지는지 내 말로 설명해 보세요.

진입 차수 1은 아직 끝나지 않은 앞 칸이 하나 있다는 뜻이에요. 그 칸을 먼저 결과에 붙이면 간선 하나의 방향(앞 칸이 먼저)을 어기게 돼요.
:::

::: check
고리가 있는지 Kahn 알고리즘만으로 어떻게 알 수 있을까요?

결과에 붙은 칸 수를 세요. 칸 수보다 적으면 남은 칸들이 서로를 기다리는 고리 안에 있거나, 고리 뒤에 있어요.
:::

::: check
안 보고 다시 해 보기: 진입 차수 표를 다시 만들고, 6을 1보다 먼저 꺼낼 때의 결과를 구해 보세요.

6을 꺼내면 3이 1이 되고, 1을 꺼내면 2가 0, 3이 0이 돼서 큐는 2, 3이에요. 이어서 2, 3, 4, 5라 결과는 6, 1, 2, 3, 4, 5예요.
:::
