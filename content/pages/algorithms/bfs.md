---
{
  "title": "너비 우선 탐색",
  "titleEn": "Breadth-First Search (BFS)",
  "summary": "가까운 곳부터 한 겹씩 둘러보는 방법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["graph","queue","shortest-path"],
  "links": [
    {"to":"algorithms/queue-deque","kind":"builds_on","reason":"가까운 곳부터 도는 순서는 줄(큐)이 먼저 선 칸을 먼저 내보내기 때문에 생겨요."},
    {"to":"algorithms/graph-representation","kind":"builds_on","reason":"한 칸의 이웃을 차례로 보려면 칸마다 이웃 목록(인접 리스트)이 먼저 있어야 해요."},
    {"to":"algorithms/dfs","kind":"then","reason":"둘 다 '갈 칸 목록'을 들고 다니고 꺼내는 쪽만 달라요(줄 앞 ↔ 쌓은 것 맨 위). BFS를 먼저 보면 DFS는 자료구조 하나만 바꾼 것으로 보여요."},
    {"to":"algorithms/dijkstra","kind":"then","reason":"길마다 비용이 같으면 BFS로 충분하고, 비용이 다르면 '지금 가장 가까운 칸'을 골라 꺼내는 다익스트라가 필요해요."},
    {"to":"algorithms/boj-2178","kind":"applies","reason":"한 칸 이동 비용이 모두 1이라서 BFS로 처음 닿은 거리가 곧 최단 거리예요."},
    {"to":"javascript/event-loop","kind":"related","reason":"이벤트 루프의 태스크 큐도 먼저 들어온 일을 먼저 처리해요. 같은 '먼저 온 것 먼저(FIFO)' 규칙이 순서를 정해요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §20.2 Breadth-first search","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"collections.deque — Python documentation","url":"https://docs.python.org/3/library/collections.html#collections.deque","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

미로에서 출구까지 가장 적게 움직이는 길, "친구의 친구의 친구"처럼 몇 다리 건너야 닿는지 알고 싶을 때가 있어요. 길을 전부 만들어 보고 제일 짧은 걸 고르면 경우의 수가 금방 폭발해요. BFS는 가까운 곳부터 차례로 보기 때문에 **처음 닿은 순간의 거리가 바로 가장 짧은 거리**예요. 단, 모든 길의 길이가 같을 때만요. 이건 아래에서 다시 볼게요.

## 이름부터 알고 가요

- **너비 우선 탐색(Breadth-First Search, BFS)**: 가까운 칸부터 한 겹씩 넓혀 가며 둘러보는 방법.
- **그래프(Graph)**: 점(정점, vertex)과 점을 잇는 선(간선, edge)의 모음. 지하철 노선도를 떠올리면 돼요.
- **큐(Queue)**: 먼저 선 사람이 먼저 나가는 줄. 영어로 First-In First-Out, 줄여서 FIFO라고 해요.
- **거리표(dist)**: 칸마다 출발점에서 몇 걸음인지 적어 둔 표. 여기 적힌 칸은 "이미 본 칸"이에요.

호수에 돌을 던지면 물결이 한 겹씩 퍼지죠? BFS가 칸을 보는 순서가 딱 그 모양이에요.

## 처음엔 이렇게 생겼어요

점 7개, 선 7개짜리 그래프예요. 출발은 1번이에요.

| 점 | 이웃 |
|---|---|
| 1 | 2, 3 |
| 2 | 1, 4, 5 |
| 3 | 1, 5, 6 |
| 4 | 2 |
| 5 | 2, 3, 7 |
| 6 | 3 |
| 7 | 5 |

줄에는 1번 하나만 서 있고, 거리표에는 "1번: 0걸음"만 적혀 있어요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **줄 맨 앞을 꺼내고, 그 이웃 중 처음 보는 칸에만 "거리 + 1"을 적어 줄 맨 뒤에 세워요.** 줄이 빌 때까지 반복해요.

::: sketch
```json
{"caption": "1번에서 출발하는 너비 우선 탐색", "kind": "graph", "algorithm": "bfs", "nodes": ["1", "2", "3", "4", "5", "6", "7"], "edges": [["1", "2"], ["1", "3"], ["2", "4"], ["2", "5"], ["3", "5"], ["3", "6"], ["5", "7"]], "start": "1"}
```
:::

노란 칠은 줄에 선 칸, 연한 회색은 꺼내서 다 본 칸, 빨간 동그라미는 지금 꺼낸 칸이에요. 파란 숫자는 출발점에서 몇 걸음인지, 파란 굵은 선은 그 칸에 처음 닿은 길이에요. 출발점을 바꿔 다시 돌려 보세요.

## 왜 이렇게 돼요?

1. 줄에는 늘 거리 순서대로 서 있어요. 0걸음짜리, 그다음 1걸음짜리들, 그다음 2걸음짜리들.
2. d걸음짜리 칸을 꺼낼 때 새로 세우는 칸은 모두 d+1걸음이고, 줄 맨 뒤에 서니까 순서가 꼬이지 않아요.
3. 그래서 어떤 칸을 처음 만나는 건 가장 가까운 이웃 칸을 꺼냈을 때예요. 더 짧은 길이 있었다면 그 길의 앞 칸을 먼저 꺼냈을 테니까요.

::: why
"줄에 세울 때 거리를 적는다"와 "줄은 먼저 선 순서로 나간다", 이 두 가지가 합쳐져서 처음 닿은 거리가 가장 짧은 거리가 돼요.
:::

## 이럴 땐 조심해요

- 길마다 걸리는 시간이 다르면(1분, 5분…) BFS의 답은 틀려요. 그땐 다익스트라(Dijkstra)를 써요.
- 거리표에 적는 걸 "꺼낼 때" 하면 같은 칸이 줄에 여러 번 설 수 있어요. **줄에 세울 때** 적어야 해요.
- 출발점에서 갈 수 없는 칸은 끝까지 거리표에 안 나타나요. "닿을 수 없음"이라는 뜻이에요.
- 점이 V개, 선이 E개면 점과 선을 한 번씩만 봐서 시간은 O(V+E)예요. O(…)는 입력이 커질 때 걸리는 시간이 어떻게 늘어나는지 나타내는 표기(빅오, Big-O)예요.

코드로 보면 이래요.

```python
from collections import deque

graph = {1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 7], 6: [3], 7: [5]}

def bfs(start):
    dist = {start: 0}           # 거리표 = 이미 본 칸
    line = deque([start])       # 줄(큐)
    while line:
        here = line.popleft()   # 맨 앞에서 꺼내요
        for nxt in graph[here]:
            if nxt not in dist:              # 처음 보는 칸만
                dist[nxt] = dist[here] + 1
                line.append(nxt)             # 줄 맨 뒤에 세워요
    return dist

print(bfs(1))
```

실행 결과

```text
{1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 2, 7: 3}
```

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**BFS (줄, Queue)**

먼저 선 칸을 먼저 꺼내요. 그래서 가까운 칸부터 한 겹씩 봐요. 최단 거리(모든 길의 비용이 같을 때)를 구할 때 써요.
:::
::: col
**DFS (쌓기, Stack)**

마지막에 쌓은 칸을 먼저 꺼내요. 그래서 한 길로 끝까지 들어갔다가 돌아와요. 모든 경우를 훑거나 연결된 덩어리를 찾을 때 써요.
:::
::::

다익스트라(Dijkstra)는 줄 대신 "지금까지 가장 가까운 칸"을 먼저 꺼내요. 길마다 비용이 다를 때 BFS 대신 써요.

::: fold
**JavaScript를 안다면**

JavaScript에는 deque가 없어요. 배열의 `shift()`로 맨 앞을 꺼내면 남은 칸을 매번 한 칸씩 당겨서 줄이 길수록 느려져요. 그래서 "앞" 번호만 하나씩 옮겨요.

```javascript
const graph = { 1: [2, 3], 2: [1, 4, 5], 3: [1, 5, 6], 4: [2], 5: [2, 3, 7], 6: [3], 7: [5] };

function bfs(start) {
  const dist = new Map([[start, 0]]);
  const line = [start];
  for (let head = 0; head < line.length; head++) {
    const here = line[head];
    for (const next of graph[here]) {
      if (!dist.has(next)) {
        dist.set(next, dist.get(here) + 1);
        line.push(next);
      }
    }
  }
  return dist;
}

console.log(Object.fromEntries(bfs(1)));
```

실행 결과

```text
{ '1': 0, '2': 1, '3': 1, '4': 2, '5': 2, '6': 2, '7': 3 }
```
:::

## 스스로 확인해 봐요

::: check
출발점을 4번으로 바꾸면 7번까지 몇 걸음일까요? 먼저 맞혀 보고, 위 그림에서 출발점을 4로 바꿔 확인해요.

3걸음이에요. 4 → 2 → 5 → 7 순서로 닿아요.
:::

::: check
거리를 "꺼낼 때" 적으면 왜 같은 칸이 두 번 줄을 설까요? 내 말로 설명해 보세요.

5번은 2번의 이웃이기도 하고 3번의 이웃이기도 해요. 꺼낼 때까지 거리를 안 적으면, 2번을 꺼낼 때도 3번을 꺼낼 때도 5번이 "처음 보는 칸"처럼 보여서 줄에 두 번 서요.
:::

::: check
안 보고 다시 그려 보기: 종이에 줄과 거리표만 그리고, 1번에서 출발하는 BFS를 끝까지 따라가 보세요.

줄은 [1] → [2, 3] → [3, 4, 5] → [4, 5, 6] → [5, 6] → [6, 7] → [7] → [] 순서로 바뀌어요.
:::
