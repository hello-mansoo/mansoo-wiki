---
{
  "title": "heapq",
  "titleEn": "heapq",
  "summary": "보통 리스트를 최소 힙으로 다뤄서, 가장 작은 값을 O(log N)에 넣고 꺼내요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["heap","priority-queue","dijkstra"],
  "links": [
    {"to":"algorithms/heap","kind":"builds_on","reason":"heapq는 힙 자료구조를 리스트 칸 번호 위에 그대로 옮긴 모듈이에요. 부모가 자식보다 작다는 규칙과 높이 log N이 왜 연산 비용을 정하는지 힙 문서에서 먼저 봐요."},
    {"to":"algorithms/dijkstra","kind":"related","reason":"다익스트라는 '지금까지 가장 가까운 정점'을 계속 꺼내야 해요. (거리, 정점) 튜플을 heapq에 넣으면 heappop이 바로 그 정점을 줘요."},
    {"to":"algorithms/boj-1753","kind":"applies","reason":"백준 1753번은 정점 2만, 간선 30만 규모라 매번 최솟값을 훑으면 느려요. heapq로 가장 가까운 정점을 꺼내야 시간 안에 풀려요."},
    {"to":"python/sorting-key","kind":"contrasts","reason":"정렬은 전체 순서를 한 번에 만들고, 힙은 가장 작은 것 하나만 늘 맨 앞에 둬요. 넣기와 빼기가 섞이면 매번 정렬하는 것보다 힙이 싸요."},
    {"to":"python/dunder-methods","kind":"related","reason":"heapq는 원소를 < 연산자로만 비교해요. 직접 만든 객체를 힙에 넣으려면 특수 메서드 __lt__를 정의하거나 (우선순위, 순번, 객체) 튜플로 감싸야 해요."}
  ],
  "sources": [
    {"title":"heapq — Heap queue algorithm","url":"https://docs.python.org/3/library/heapq.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"heapq (Python 3.14) — max-heap functions, Added in version 3.14","url":"https://docs.python.org/3.14/library/heapq.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Introduction to Algorithms, 4th ed., Ch. 6 Heapsort","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

넣고 빼기가 계속 섞이는 중에, 늘 **지금 가장 작은 것 하나**를 꺼내야 한다면 어떻게 할까요? 다익스트라의 다음 정점 고르기, 마감이 가장 이른 작업 고르기, 가장 작은 두 묶음 합치기가 다 이런 일이에요.

원소가 N개일 때 꺼낼 때마다 `min(a)` 호출이나 정렬을 하면 한 번에 N번 넘게 일해요. 그걸 N번 되풀이하면 시간 초과가 나요. 힙(heap)은 가장 작은 값만 늘 맨 앞에 두고, 넣기와 빼기를 100만 개에서도 20번 남짓의 일로 끝내요. Python에서는 `heapq` 모듈이 보통 리스트를 힙으로 다뤄요.

## 이름부터 알고 가요

- **우선순위 큐(priority queue)**: 먼저 온 순서가 아니라 우선순위가 높은(여기서는 값이 작은) 것부터 꺼내는 줄이에요. 힙이 대표적인 구현이에요.
- **최소 힙(min-heap)**: 모든 부모가 자식보다 작거나 같은 **이진 트리(binary tree, 자식이 최대 둘인 나무 모양 구조)**예요. 그래서 맨 위 칸인 **루트(root)**가 최솟값이에요.
- **힙 성질(heap invariant)**: heapq 문서는 칸 k마다 두 식이 늘 참이라고 정의해요. 바로 `heap[k] <= heap[2*k+1]` 식과 `heap[k] <= heap[2*k+2]` 식이에요. 칸 k의 자식은 2k+1번, 2k+2번 칸이고, 부모는 (k-1)//2번 칸이에요. 트리를 따로 만들지 않고 리스트 칸 번호로 나타내요.
- **로그(log₂N)**: N을 몇 번 반으로 나눠야 1이 되는지예요. 100만이면 약 20이에요. 이걸 빅오(Big-O) 표기로 O(log N) 시간이라고 해요. 데이터가 늘 때 일이 이만큼만 는다는 뜻이에요.
- **`heappush(h, x)`, `heappop(h)` 함수**: 넣기와 가장 작은 값 꺼내기예요. 둘 다 O(log N)이에요.
- **`heapify(a)` 함수**: 리스트를 제자리에서 힙으로 바꿔요. O(N)이에요.

비유하면 힙은 "팀장은 팀원보다 번호가 작다"는 규칙만 지키는 조직도예요. 가장 작은 번호는 반드시 맨 위에 있지만, 같은 층 안의 순서는 정해져 있지 않아요.

## 한 칸씩 따라가 봐요

빈 리스트(`h`)에 5, 1, 8, 3을 차례로 넣고, 두 번 꺼낼게요.

- **넣기**: 리스트 끝에 붙이고, 부모보다 작으면 자리를 바꾸며 올라가요.
- **꺼내기**: 루트를 빼고, 끝 값을 루트로 옮긴 뒤, 더 작은 자식과 자리를 바꾸며 내려가요.

::: sketch
```json
{"caption": "빈 최소 힙에 5, 1, 8, 3을 넣고 두 번 꺼내기: 트리와 리스트를 나란히", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "h = []", "tone": "mute", "size": 22}, {"id": "tl", "type": "text", "x": 24, "y": 68, "label": "트리로 보면", "tone": "mute", "size": 18}, {"id": "al", "type": "text", "x": 360, "y": 120, "label": "리스트 h", "tone": "mute", "size": 18}, {"id": "empty", "type": "box", "x": 360, "y": 150, "w": 80, "h": 50, "label": "[ ]", "size": 22}, {"id": "todo", "type": "text", "x": 24, "y": 200, "label": "넣을 값: 5, 1, 8, 3", "tone": "mute", "size": 20}], "note": "빈 리스트(`h`)에서 시작해요. 왼쪽 트리와 오른쪽 리스트는 ==같은 힙==이에요. 칸 번호 k의 자식은 2k+1번, 2k+2번 칸이에요."}, {"title": "5 넣기", "remove": ["empty", "todo"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 5)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "ti0", "type": "text", "x": 222, "y": 88, "label": "0", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "ci0", "type": "text", "x": 383, "y": 220, "label": "0", "tone": "mute", "size": 18}], "note": "5가 0번 칸에 들어가요. 혼자니까 바로 루트(맨 위)예요."}, {"title": "1을 끝에 붙이기", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 1)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "1", "tone": "red", "size": 22}, {"id": "ti1", "type": "text", "x": 70, "y": 178, "label": "1", "tone": "mute", "size": 18}, {"id": "e1", "type": "line", "x": 173, "y": 132, "x2": 129, "y2": 182, "tone": "mute"}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "1", "tone": "red", "size": 22}, {"id": "ci1", "type": "text", "x": 445, "y": 220, "label": "1", "tone": "mute", "size": 18}, {"id": "rule", "type": "text", "x": 360, "y": 300, "label": "1 < 부모 5", "tone": "red", "size": 20}], "note": "1을 리스트 ==끝(1번 칸)==에 붙여요. 부모는 (1-1)//2 = 0번 칸의 5예요. 1이 5보다 작아서 규칙(부모 ≤ 자식)이 깨졌어요.", "guess": {"ask": "1과 부모 5는 어떻게 될까요?", "choices": ["자리를 바꿔요", "그대로예요"], "answer": ["자리를 바꿔요"]}}, {"title": "1이 올라가요", "remove": ["rule"], "add": [{"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "1", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "1", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}], "note": "1과 부모 5가 ==자리를 바꿔요==. 1이 0번 칸에 왔으니 더 올라갈 곳이 없어요."}, {"title": "8 넣기", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 8)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "1", "tone": "ink", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "1", "tone": "ink", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "5", "tone": "ink", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "ink", "size": 22}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "red", "size": 22}, {"id": "ti2", "type": "text", "x": 300, "y": 178, "label": "2", "tone": "mute", "size": 18}, {"id": "e2", "type": "line", "x": 207, "y": 132, "x2": 251, "y2": 182, "tone": "mute"}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "red", "size": 22}, {"id": "ci2", "type": "text", "x": 507, "y": 220, "label": "2", "tone": "mute", "size": 18}], "note": "8을 2번 칸에 붙여요. 부모 1보다 커서 그대로 멈춰요.", "guess": {"ask": "3을 넣으면 3은 결국 몇 번 칸에 설까요?", "choices": ["0번", "1번", "3번"], "answer": ["1번"]}}, {"title": "3 넣기", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappush(h, 3)", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "3", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "3", "tone": "red", "size": 22}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "ink", "size": 22}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "ink", "size": 22}, {"id": "n3", "type": "circle", "x": 70, "y": 292, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "ti3", "type": "text", "x": 28, "y": 268, "label": "3", "tone": "mute", "size": 18}, {"id": "e3", "type": "line", "x": 101, "y": 226, "x2": 81, "y2": 268, "tone": "mute"}, {"id": "c3", "type": "box", "x": 546, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "ci3", "type": "text", "x": 569, "y": 220, "label": "3", "tone": "mute", "size": 18}], "note": "3을 3번 칸에 붙이면 부모(1번 칸) 5보다 작아서 바꿔요. 그다음 부모(0번 칸) 1보다는 커서 멈춰요. 리스트는 ==정렬돼 있지 않아도== 힙이에요."}, {"title": "1 꺼내기: 끝 값을 위로", "remove": ["n3", "ti3", "e3", "c3", "ci3"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "heappop(h)", "tone": "red", "size": 22}, {"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "3", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "3", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "yellow", "size": 22, "fill": "hachure"}, {"id": "out", "type": "text", "x": 360, "y": 262, "label": "꺼낸 값 → 1", "tone": "red", "size": 22}, {"id": "rule", "type": "text", "x": 360, "y": 300, "label": "끝 값 5 → 0번 칸", "tone": "red", "size": 20}], "note": "루트 1을 꺼내요. 빈 루트 자리에는 ==끝 값 5==를 옮겨 와요. 이제 5와 두 자식(3, 8)을 비교해요.", "guess": {"ask": "루트로 온 5는 어느 자식과 바꿀까요?", "choices": ["3", "8", "안 바꿔요"], "answer": ["3"]}}, {"title": "5가 내려가요", "remove": ["rule"], "add": [{"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "3", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "3", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "n2", "type": "circle", "x": 268, "y": 202, "r": 26, "label": "8", "tone": "ink", "size": 22}, {"id": "c2", "type": "box", "x": 484, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "ink", "size": 22}], "note": "5가 ==더 작은 자식 3==과 자리를 바꿔요. 내려간 자리에는 자식이 없어서 멈춰요.", "guess": {"ask": "한 번 더 꺼내면 나오는 값은?", "choices": ["3", "5", "8"], "answer": ["3"]}}, {"title": "3 꺼내기", "remove": ["n2", "ti2", "e2", "c2", "ci2"], "add": [{"id": "n0", "type": "circle", "x": 190, "y": 112, "r": 26, "label": "5", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 360, "y": 150, "w": 56, "h": 50, "label": "5", "tone": "red", "size": 22}, {"id": "n1", "type": "circle", "x": 112, "y": 202, "r": 26, "label": "8", "tone": "red", "size": 22}, {"id": "c1", "type": "box", "x": 422, "y": 150, "w": 56, "h": 50, "label": "8", "tone": "red", "size": 22}, {"id": "out", "type": "text", "x": 360, "y": 262, "label": "꺼낸 값 → 3", "tone": "red", "size": 22}, {"id": "rule", "type": "text", "x": 360, "y": 300, "label": "8 → 0번, 자식 5와 교환", "tone": "red", "size": 20}], "note": "다시 꺼내면 루트 3이 나와요. 끝 값 8이 루트로 왔다가 자식 5와 바꿔서 리스트가 [5, 8]이 돼요."}]}
```
:::

빨간 칸은 이번에 들어오거나 자리를 바꾼 값, 노란 칸은 비교하는 상대예요. 그림은 교과서 규칙대로 그렸어요. 실제 heapq 코드는 꺼낼 때 칸을 옮기는 순서가 조금 다르지만, 아래 실행 결과처럼 리스트는 그림과 같아요.

```python
import heapq
h = []
for x in [5, 1, 8, 3]:
    heapq.heappush(h, x)
    print("push", x, "→", h)
print("pop", heapq.heappop(h), "→", h)
print("pop", heapq.heappop(h), "→", h)
a = [9, 4, 7, 1, 8]
heapq.heapify(a)                    # 리스트를 제자리에서 힙으로
print(a, a[0])
```

실행 결과

```text
push 5 → [5]
push 1 → [1, 5]
push 8 → [1, 5, 8]
push 3 → [1, 3, 8, 5]
pop 1 → [3, 5, 8]
pop 3 → [5, 8]
[1, 4, 7, 9, 8] 1
```

## 왜 이렇게 돼요?

1. 층마다 칸 수가 두 배로 늘어서, N개짜리 힙의 높이는 약 log₂N이에요.
2. 넣기와 빼기는 루트와 맨 아래 칸 사이 **한 줄**만 따라가며 자리를 바꿔요. 그래서 100만 개여도 약 20번이면 끝나요.
3. 전체를 정렬해 두지 않아서 싸요. 최솟값 하나만 알면 되는 문제에 필요한 만큼만 정리해요.
4. 튜플을 넣으면 앞 칸부터 비교해요. 그래서 `(거리, 정점)` 튜플은 거리가 짧은 것부터 나와요. 다익스트라가 바로 이 모양이에요.

```python
import heapq
graph = {1: [(2, 2), (3, 5)], 2: [(3, 1)], 3: []}   # 정점: [(이웃, 비용)]
dist = {1: 0}
pq = [(0, 1)]                                       # (거리, 정점)
while pq:
    d, u = heapq.heappop(pq)                        # 지금 가장 가까운 정점
    if d > dist[u]:
        continue                                    # 더 짧은 길로 이미 처리했어요
    for v, w in graph[u]:
        if d + w < dist.get(v, float("inf")):
            dist[v] = d + w
            heapq.heappush(pq, (d + w, v))
print(dist)
```

실행 결과

```text
{1: 0, 2: 2, 3: 3}
```

## 이럴 땐 조심해요

- **최대 힙은 부호를 바꿔요.** Python 3.9의 heapq는 최소 힙 함수만 공개해요. 값에 마이너스를 붙여 넣고, 꺼낼 때 다시 마이너스를 붙여요. 공식 문서에 따르면 **Python 3.14부터** `heappush_max`, `heappop_max`, `heapify_max` 같은 최대 힙 함수가 생겼어요. 이 글의 예제는 3.9에서 돌려서 그 함수들은 실행해 보지 않았어요.
- **비교할 수 없는 값이 있으면 TypeError**가 나요. 우선순위가 같으면 튜플의 다음 칸을 비교하는데, 그 칸이 `<` 연산자를 모르는 객체면 멈춰요. 가운데에 늘어나는 순번을 끼워요.
- **최솟값 말고 다른 값을 찾거나 지우는 건 O(N)**이에요. 힙은 정렬돼 있지 않거든요. 다익스트라처럼 낡은 항목은 꺼낼 때 건너뛰어요.
- **k개만 필요하면** `heapq.nsmallest(k, a)` 함수나 `heapq.nlargest(k, a)` 함수를 써요.

```python
import heapq, itertools
mx = []
for x in [5, 1, 8, 3]:
    heapq.heappush(mx, -x)                 # 부호를 바꿔 넣어요
print(-heapq.heappop(mx), heapq.nlargest(2, [5, 1, 8, 3]))

class Task:
    def __init__(self, name):
        self.name = name
hq = []
try:
    heapq.heappush(hq, (1, Task("a")))
    heapq.heappush(hq, (1, Task("b")))     # 1이 같아서 Task끼리 비교해요
except TypeError as e:
    print("TypeError:", e)
order = itertools.count()                  # 0, 1, 2, … 순번
hq = []
heapq.heappush(hq, (1, next(order), Task("a")))
heapq.heappush(hq, (1, next(order), Task("b")))
print([t[2].name for t in hq])
```

실행 결과

```text
8 [8, 5]
TypeError: '<' not supported between instances of 'Task' and 'Task'
['a', 'b']
```

::: fold
**JavaScript를 안다면**

JavaScript에는 내장 힙이 없어요. 넣을 때마다 `sort()` 메서드로 정렬하고 `shift()` 메서드로 앞에서 빼면 꺼내는 순서는 같지만, 넣기 한 번에 O(N log N), 빼기 한 번에 O(N)이 들어요. 그래서 JavaScript로 코딩 테스트를 풀 때는 힙 클래스를 직접 짜 두곤 해요. Python은 `heapq` 모듈이 그 일을 대신해요.
:::

## 스스로 확인해 봐요

::: check
리스트(`[1, 3, 8, 5]`)는 정렬돼 있지 않은데 왜 올바른 힙일까요? 칸 번호로 확인해 보세요.

0번 칸(1)의 자식은 1번 칸(3)과 2번 칸(8)이고, 둘 다 1보다 커요. 1번 칸(3)의 자식은 3번 칸(5)이고, 3보다 커요. 모든 부모가 자식보다 작거나 같으니 힙이에요. 힙은 정렬까지는 요구하지 않아요.
:::

::: check
Python 3.9에서 최대 힙이 필요하면 어떻게 할까요? 꺼낸 값은 어떻게 되돌릴까요? 내 말로 설명해 보세요.

값에 마이너스를 붙여 `heappush(h, -x)` 호출로 넣어요. 가장 작은 `-x` 값이 가장 큰 x라서, 꺼낸 값에 다시 마이너스를 붙이면 최댓값이 나와요.
:::

::: check
안 보고 다시 해 보기: 빈 힙에 4, 2, 6, 1을 차례로 넣을 때마다 리스트를 손으로 적고, 한 번 꺼낸 뒤의 리스트도 적어 보세요.

넣을 때는 [4] → [2, 4] → [2, 4, 6] → [1, 2, 6, 4]예요. 꺼내면 1이 나오고, 끝 값 4가 루트로 온 뒤 더 작은 자식 2와 바꿔서 [2, 4, 6]이 돼요.
:::
