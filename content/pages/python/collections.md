---
{
  "title": "collections 모듈",
  "titleEn": "deque · defaultdict · Counter",
  "summary": "앞에서도 빨리 빼는 줄, 없는 키를 알아서 만드는 딕셔너리, 개수 세기 딕셔너리예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["deque","defaultdict","counter","queue"],
  "links": [
    {"to":"python/builtin-collections","kind":"builds_on","reason":"defaultdict와 Counter는 딕셔너리의 자식 클래스라서 해시로 키를 찾는 규칙은 내장 딕셔너리와 같고, 없는 키를 만났을 때만 다르게 움직여요."},
    {"to":"algorithms/queue-deque","kind":"related","reason":"큐는 앞에서 꺼내고 뒤에 넣는 줄이에요. 리스트의 pop(0)은 뒤 칸을 모두 당겨서 느리고, deque의 popleft는 다른 칸을 옮기지 않아서 큐에 알맞아요."},
    {"to":"algorithms/graph-representation","kind":"related","reason":"인접 리스트를 defaultdict(list)로 만들면 처음 보는 정점마다 빈 리스트를 만들어 두는 if 문이 사라져요. 그래프를 표현하는 방법과 함께 보면 쓰임새가 분명해져요."},
    {"to":"algorithms/boj-1260","kind":"applies","reason":"DFS와 BFS를 함께 돌리는 백준 1260번에서 인접 리스트용 defaultdict와 BFS 줄용 deque를 실제로 같이 써 볼 수 있어요."},
    {"to":"javascript/array-methods","kind":"contrasts","reason":"JavaScript 배열의 shift 메서드도 앞을 지울 때 나머지를 당겨서 느려요. JavaScript에는 deque가 없어서 읽는 위치만 옮기는 방식으로 줄을 흉내 내요."}
  ],
  "sources": [
    {"title":"collections — Container datatypes","url":"https://docs.python.org/3/library/collections.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"TimeComplexity","url":"https://wiki.python.org/moin/TimeComplexity","publisher":"Python Wiki","kind":"article","accessed":"2026-12-21"},
    {"title":"CPython 3.9 source, Modules/_collectionsmodule.c (deque blocks)","url":"https://github.com/python/cpython/blob/3.9/Modules/_collectionsmodule.c","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

너비 우선 탐색(BFS)을 짜다가 줄(큐)을 리스트로 만들었더니 시간 초과가 났다면, 왜 그럴까요? 코딩 테스트에서는 리스트와 딕셔너리의 약점 세 가지가 자주 걸려요.

- 리스트 맨 앞에서 빼면 느려요(BFS 줄).
- 처음 보는 키마다 `if k not in d: d[k] = []` 같은 줄을 써야 해요(그래프 만들기).
- 개수를 셀 때마다 `d.get(k, 0) + 1` 식을 써요.

표준 라이브러리의 `collections` 모듈이 세 약점을 하나씩 메워 줘요. 설치가 필요 없어서 어느 채점 사이트에서나 바로 쓸 수 있어요.

## 이름부터 알고 가요

- **빅오(Big-O)**: 원소 수 N이 늘 때 일이 얼마나 느는지 적는 표기예요. O(1)은 N과 상관없이 거의 일정하고, O(N)은 N에 비례해요.
- **덱(deque, double-ended queue)**: 양쪽 끝에서 넣고 빼는 일이 모두 O(1)인 줄이에요. 넣는 메서드는 `append`, `appendleft` 두 개, 빼는 메서드는 `pop`, `popleft` 두 개예요. `maxlen` 인자를 주면 넘칠 때 반대쪽 끝에서 버려요.
- **`defaultdict(기본값 함수)`**: 없는 키를 **읽는 순간** 기본값 함수를 불러 값을 만들고 그 키를 넣는 딕셔너리예요. 예를 들어 `defaultdict(list)` 객체는 빈 리스트를, `defaultdict(int)` 객체는 0을 만들어요.
- **`Counter`**: 원소마다 개수를 세는 딕셔너리예요. 없는 키를 읽으면 0을 돌려주지만, 키를 넣지는 않아요. `most_common(k)` 메서드는 많은 순서로 k개를 줘요.

비유하면 덱은 앞문과 뒷문이 다 열린 버스예요. defaultdict는 없는 서랍을 열면 빈 상자를 넣어 주는 서랍장이고요.

## 한 칸씩 따라가 봐요

처음엔 간선 세 개 (1, 2), (1, 3), (2, 3)과 빈 `defaultdict(list)` 하나가 있어요. 간선을 하나씩 넣어 그래프를 만든 뒤, 덱(`deque([1, 2, 3])`)의 양쪽 끝에서 넣고 빼 볼게요.

::: sketch
```json
{"caption": "defaultdict로 그래프를 만들고, deque 양쪽 끝에서 넣고 빼기", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph = defaultdict(list)", "tone": "mute", "size": 20}, {"id": "el", "type": "text", "x": 24, "y": 76, "label": "간선", "tone": "mute", "size": 18}, {"id": "e0", "type": "box", "x": 100, "y": 58, "w": 80, "h": 36, "label": "(1, 2)", "tone": "ink", "size": 19}, {"id": "e1", "type": "box", "x": 192, "y": 58, "w": 80, "h": 36, "label": "(1, 3)", "tone": "ink", "size": 19}, {"id": "e2", "type": "box", "x": 284, "y": 58, "w": 80, "h": 36, "label": "(2, 3)", "tone": "ink", "size": 19}, {"id": "empty", "type": "box", "x": 60, "y": 120, "w": 120, "h": 40, "label": "{}", "size": 20}], "note": "간선 세 개로 그래프를 만들어요. 그래프(`graph`)는 아직 빈 defaultdict 객체예요. 기본값 함수가 `list` 함수라서, 없는 키를 읽으면 빈 리스트가 생겨요.", "guess": {"ask": "간선 (1, 2)를 넣으면 graph에 키가 몇 개 생길까요?", "choices": ["0개", "1개", "2개"], "answer": ["2개"]}}, {"title": "간선 (1, 2)", "remove": ["empty"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[1].append(2); graph[2].append(1)", "tone": "red", "size": 20}, {"id": "e0", "type": "box", "x": 100, "y": 58, "w": 80, "h": 36, "label": "(1, 2)", "tone": "red", "size": 19}, {"id": "k1", "type": "box", "x": 60, "y": 120, "w": 56, "h": 40, "label": "1", "tone": "red", "size": 20}, {"id": "a1", "type": "arrow", "x": 122, "y": 140, "x2": 150, "y2": 140, "tone": "mute"}, {"id": "l1", "type": "box", "x": 156, "y": 120, "w": 200, "h": 40, "label": "[2]", "tone": "red", "size": 20}, {"id": "n1", "type": "text", "x": 370, "y": 140, "label": "새 키: [ ]부터", "tone": "red", "size": 18}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "red", "size": 20}, {"id": "a2", "type": "arrow", "x": 122, "y": 192, "x2": 150, "y2": 192, "tone": "mute"}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1]", "tone": "red", "size": 20}, {"id": "n2", "type": "text", "x": 370, "y": 192, "label": "새 키: [ ]부터", "tone": "red", "size": 18}], "note": "키 1과 키 2는 처음 보는 키라서, 읽는 순간 ==빈 리스트==가 자동으로 생기고 거기에 이웃이 붙어요. `if` 검사 한 줄이 필요 없어요."}, {"title": "간선 (1, 3)", "remove": ["n1", "n2"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[1].append(3); graph[3].append(1)", "tone": "red", "size": 20}, {"id": "e0", "type": "box", "x": 100, "y": 58, "w": 80, "h": 36, "label": "(1, 2)", "tone": "mute", "size": 19}, {"id": "e1", "type": "box", "x": 192, "y": 58, "w": 80, "h": 36, "label": "(1, 3)", "tone": "red", "size": 19}, {"id": "l1", "type": "box", "x": 156, "y": 120, "w": 200, "h": 40, "label": "[2, 3]", "tone": "red", "size": 20}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "ink", "size": 20}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1]", "tone": "ink", "size": 20}, {"id": "k3", "type": "box", "x": 60, "y": 224, "w": 56, "h": 40, "label": "3", "tone": "red", "size": 20}, {"id": "a3", "type": "arrow", "x": 122, "y": 244, "x2": 150, "y2": 244, "tone": "mute"}, {"id": "l3", "type": "box", "x": 156, "y": 224, "w": 200, "h": 40, "label": "[1]", "tone": "red", "size": 20}, {"id": "n3", "type": "text", "x": 370, "y": 244, "label": "새 키: [ ]부터", "tone": "red", "size": 18}], "note": "키 1은 이미 있어서 리스트 끝에 3만 붙어요. 키 3은 새로 생겨요.", "guess": {"ask": "간선 (2, 3)을 넣으면 새로 생기는 키는?", "choices": ["없어요", "2", "3"], "answer": ["없어요"]}}, {"title": "간선 (2, 3)", "remove": ["n3"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[2].append(3); graph[3].append(2)", "tone": "red", "size": 20}, {"id": "e1", "type": "box", "x": 192, "y": 58, "w": 80, "h": 36, "label": "(1, 3)", "tone": "mute", "size": 19}, {"id": "e2", "type": "box", "x": 284, "y": 58, "w": 80, "h": 36, "label": "(2, 3)", "tone": "red", "size": 19}, {"id": "k1", "type": "box", "x": 60, "y": 120, "w": 56, "h": 40, "label": "1", "tone": "ink", "size": 20}, {"id": "l1", "type": "box", "x": 156, "y": 120, "w": 200, "h": 40, "label": "[2, 3]", "tone": "ink", "size": 20}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "red", "size": 20}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1, 3]", "tone": "red", "size": 20}, {"id": "l3", "type": "box", "x": 156, "y": 224, "w": 200, "h": 40, "label": "[1, 2]", "tone": "red", "size": 20}], "note": "두 키 모두 이미 있어서 리스트만 길어져요. 이제 정점마다 이웃 목록이 다 찼어요.", "guess": {"ask": "graph[9]를 읽기만 하면 어떻게 될까요?", "choices": ["KeyError", "9 → [ ]가 생겨요", "아무 일 없어요"], "answer": ["9 → [ ]가 생겨요"]}}, {"title": "없는 키 읽기", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "graph[9]", "tone": "red", "size": 20}, {"id": "e2", "type": "box", "x": 284, "y": 58, "w": 80, "h": 36, "label": "(2, 3)", "tone": "mute", "size": 19}, {"id": "k2", "type": "box", "x": 60, "y": 172, "w": 56, "h": 40, "label": "2", "tone": "ink", "size": 20}, {"id": "l2", "type": "box", "x": 156, "y": 172, "w": 200, "h": 40, "label": "[1, 3]", "tone": "ink", "size": 20}, {"id": "k3", "type": "box", "x": 60, "y": 224, "w": 56, "h": 40, "label": "3", "tone": "ink", "size": 20}, {"id": "l3", "type": "box", "x": 156, "y": 224, "w": 200, "h": 40, "label": "[1, 2]", "tone": "ink", "size": 20}, {"id": "k9", "type": "box", "x": 60, "y": 276, "w": 56, "h": 40, "label": "9", "tone": "red", "size": 20}, {"id": "a9", "type": "arrow", "x": 122, "y": 296, "x2": 150, "y2": 296, "tone": "mute"}, {"id": "l9", "type": "box", "x": 156, "y": 276, "w": 200, "h": 40, "label": "[]", "tone": "red", "size": 20}, {"id": "n9", "type": "text", "x": 370, "y": 296, "label": "읽기만 했는데 생겼어요", "tone": "red", "size": 18}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "label": "Counter('abc')['z'] → 0,  키는 안 생겨요", "tone": "blue", "size": 20}], "note": "읽기만 했는데 **키 9**가 생겼어요. defaultdict는 ==읽는 순간== 기본값을 넣거든요. Counter는 달라요. 없는 키를 읽으면 0을 돌려주기만 하고 키는 만들지 않아요."}, {"title": "덱 만들기", "remove": ["el", "e0", "e1", "e2", "k1", "a1", "l1", "k2", "a2", "l2", "k3", "a3", "l3", "k9", "a9", "l9", "n9", "cnt"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q = deque([1, 2, 3])", "tone": "mute", "size": 22}, {"id": "q1", "type": "box", "x": 188, "y": 118, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "q2", "type": "box", "x": 264, "y": 118, "w": 64, "h": 56, "label": "2", "tone": "ink", "size": 24}, {"id": "q3", "type": "box", "x": 340, "y": 118, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "lend", "type": "text", "x": 186, "y": 200, "label": "◀ 왼쪽 끝", "tone": "mute", "size": 18}, {"id": "rend", "type": "text", "x": 318, "y": 200, "label": "오른쪽 끝 ▶", "tone": "mute", "size": 18}], "note": "이번엔 덱(deque)이에요. 양쪽 끝 어디서든 넣고 뺄 수 있는 줄이에요.", "guess": {"ask": "q.append(4) 뒤 오른쪽 끝 값은?", "choices": ["3", "4"], "answer": ["4"]}}, {"title": "append(4)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.append(4)", "tone": "red", "size": 22}, {"id": "q4", "type": "box", "x": 416, "y": 118, "w": 64, "h": 56, "label": "4", "tone": "red", "size": 24}, {"id": "rend", "type": "text", "x": 394, "y": 200, "label": "오른쪽 끝 ▶", "tone": "mute", "size": 18}], "note": "`append` 메서드는 ==오른쪽 끝==에 붙여요."}, {"title": "appendleft(0)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.appendleft(0)", "tone": "red", "size": 22}, {"id": "q0", "type": "box", "x": 112, "y": 118, "w": 64, "h": 56, "label": "0", "tone": "red", "size": 24}, {"id": "q4", "type": "box", "x": 416, "y": 118, "w": 64, "h": 56, "label": "4", "tone": "ink", "size": 24}, {"id": "lend", "type": "text", "x": 110, "y": 200, "label": "◀ 왼쪽 끝", "tone": "mute", "size": 18}], "note": "`appendleft` 메서드는 ==왼쪽 끝==에 붙여요. 다른 칸은 움직이지 않아요.", "guess": {"ask": "q.popleft()가 돌려주는 값은?", "choices": ["0", "1", "4"], "answer": ["0"]}}, {"title": "popleft()", "remove": ["q0"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.popleft()", "tone": "red", "size": 22}, {"id": "lend", "type": "text", "x": 186, "y": 200, "label": "◀ 왼쪽 끝", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 24, "y": 246, "label": "꺼낸 값 → 0", "tone": "red", "size": 22}, {"id": "lt", "type": "text", "x": 24, "y": 306, "label": "리스트라면:", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 150, "y": 286, "w": 50, "h": 40, "label": "1", "tone": "mute", "size": 19}, {"id": "mv0", "type": "arrow", "x": 190, "y": 340, "x2": 160, "y2": 340, "tone": "mute"}, {"id": "m1", "type": "box", "x": 212, "y": 286, "w": 50, "h": 40, "label": "2", "tone": "mute", "size": 19}, {"id": "mv1", "type": "arrow", "x": 252, "y": 340, "x2": 222, "y2": 340, "tone": "mute"}, {"id": "m2", "type": "box", "x": 274, "y": 286, "w": 50, "h": 40, "label": "3", "tone": "mute", "size": 19}, {"id": "mv2", "type": "arrow", "x": 314, "y": 340, "x2": 284, "y2": 340, "tone": "mute"}, {"id": "m3", "type": "box", "x": 336, "y": 286, "w": 50, "h": 40, "label": "4", "tone": "mute", "size": 19}, {"id": "mv3", "type": "arrow", "x": 376, "y": 340, "x2": 346, "y2": 340, "tone": "mute"}, {"id": "mt", "type": "text", "x": 404, "y": 306, "label": "모두 한 칸씩 당겨요", "tone": "mute", "size": 18}], "note": "`popleft` 메서드가 왼쪽 끝 값(**0**)을 꺼내요. 남은 칸은 제자리예요. 리스트였다면 `pop(0)` 호출 뒤 남은 네 칸이 ==모두 한 칸씩 당겨져요==.", "guess": {"ask": "q.pop()이 돌려주는 값은?", "choices": ["1", "4"], "answer": ["4"]}}, {"title": "pop()", "remove": ["q4", "lt", "m0", "mv0", "m1", "mv1", "m2", "mv2", "m3", "mv3", "mt"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "q.pop()", "tone": "red", "size": 22}, {"id": "rend", "type": "text", "x": 318, "y": 200, "label": "오른쪽 끝 ▶", "tone": "mute", "size": 18}, {"id": "out", "type": "text", "x": 24, "y": 246, "label": "꺼낸 값 → 4", "tone": "red", "size": 22}], "note": "`pop` 메서드는 오른쪽 끝 값(**4**)을 꺼내요. 덱은 양쪽 끝에서 넣고 빼는 일이 모두 O(1)이에요."}]}
```
:::

빨간색이 이번 연산으로 바뀐 곳이에요. 덱 칸은 제자리에 그대로 있고, 끝에서만 붙거나 떨어지는 걸 보세요.

```python
from collections import deque, defaultdict, Counter
graph = defaultdict(list)
for u, v in [(1, 2), (1, 3), (2, 3)]:
    graph[u].append(v)          # u가 처음이면 빈 리스트부터 만들어요
    graph[v].append(u)
print(dict(graph))
q = deque([1, 2, 3])
q.append(4)
q.appendleft(0)
print(q.popleft(), q.pop(), q)
last3 = deque(maxlen=3)         # 넘치면 반대쪽 끝에서 버려요
for x in range(5):
    last3.append(x)
print(last3)
cnt = Counter("mississippi")
print(cnt, cnt.most_common(2))
```

실행 결과

```text
{1: [2, 3], 2: [1, 3], 3: [1, 2]}
0 4 deque([1, 2, 3])
deque([2, 3, 4], maxlen=3)
Counter({'i': 4, 's': 4, 'p': 2, 'm': 1}) [('i', 4), ('s', 4)]
```

## 왜 이렇게 돼요?

1. 리스트는 칸이 메모리에 한 줄로 붙어 있어야 해요. 그래서 맨 앞을 빼면 남은 칸을 모두 한 칸씩 당겨요. N개면 O(N)이에요.
2. Python의 표준 구현인 CPython에서 덱은 64칸짜리 덩어리(block)를 양쪽으로 이어 둔 구조예요. 끝에서 빼도 다른 칸을 옮기지 않아서 O(1)이에요. 대신 가운데 칸(`q[i]` 꼴)은 덩어리를 따라가야 해서 느려요. 공식 문서도 양끝은 O(1), 가운데는 O(n)이라고 적어요.
3. 딕셔너리는 없는 키를 만나면 특수 메서드(`__missing__`)를 불러요. defaultdict는 여기서 기본값 함수를 불러 값을 **넣고**, Counter는 0을 **돌려주기만** 해요. 그래서 둘의 결과가 달라요.

## 이럴 땐 조심해요

- **defaultdict는 읽기만 해도 키가 생겨요.** `if d["kiwi"] == 0:` 검사만 해도 키가 들어가 `len(d)` 값이 바뀌어요. 있는지 볼 때는 `k in d` 꼴로 확인해요.
- **반복문으로 도는 중에 없는 키를 읽으면** 크기가 바뀌어서 RuntimeError가 나요.
- **기본값이 키마다 달라야 하면 못 써요.** 유니온 파인드의 `parent[x] = x` 대입처럼 기본값이 키 자신이어야 할 때는 기본값 함수가 키를 받지 못해요. 보통 딕셔너리에 `if x not in parent` 검사를 써요.
- **덱의 가운데 칸을 자주 읽으면 느려요.** 번호로 자주 읽어야 하면 리스트가 나아요.

```python
from collections import defaultdict, Counter
graph = defaultdict(list)
print(graph[9], 9 in graph, len(graph))   # 읽기만 했는데 키 9가 생겨요
cnt = Counter("abc")
print(cnt["z"], "z" in cnt, len(cnt))      # Counter는 0만 돌려줘요
g = defaultdict(list, {"a": ["b"]})
try:
    for k in g:
        g["c"]                             # 도는 중에 없는 키를 읽으면
except RuntimeError as e:
    print("RuntimeError:", e)
```

실행 결과

```text
[] True 1
0 False 3
RuntimeError: dictionary changed size during iteration
```

::: fold
**JavaScript를 안다면**

- JavaScript에는 deque가 없어요. 배열의 `shift()` 메서드는 남은 칸을 당겨서 느리기 때문에, 읽는 위치(`head` 번호)만 하나씩 옮겨 줄을 흉내 내요. 꺼낸 칸은 배열에 남아 메모리를 계속 차지해요.
- defaultdict가 하는 일은 `Map` 객체에서 `if (!m.has(k)) m.set(k, [])` 한 줄을 미리 쓰는 것과 같아요.
- Counter가 하는 일은 `cnt[ch] = (cnt[ch] ?? 0) + 1` 식과 같아요.
:::

## 스스로 확인해 봐요

::: check
BFS 줄을 리스트로 만들고 `pop(0)` 호출로 꺼내면, 정점이 N개일 때 꺼내는 데만 대략 몇 번 칸을 옮길까요?

한 번 꺼낼 때마다 남은 칸 수만큼 당기니까 (N-1) + (N-2) + … + 1, 약 N²/2번이에요. N이 10만이면 약 50억 번이라 시간 초과가 나요. 덱의 `popleft` 메서드로 꺼내면 옮기는 칸이 없어요.
:::

::: check
`d = defaultdict(int)` 대입 뒤에 `print(d["a"], len(d))` 줄을 실행하면 무엇이 찍힐까요? `d = Counter()` 대입으로 바꾸면 어떻게 달라질까요? 내 말로 설명해 보세요.

defaultdict는 `0 1` 두 값이 찍혀요. 읽는 순간 키 "a"를 0으로 넣었거든요. Counter는 `0 0` 두 값이에요. 0을 돌려주기만 하고 키를 넣지 않아요.
:::

::: check
안 보고 다시 해 보기: 간선 목록으로 `defaultdict(list)` 그래프를 만들고, 덱으로 정점 1에서 BFS를 해서 방문 순서를 출력해 보세요.

줄은 `q = deque([1])` 대입으로, 본 정점은 `seen = {1}` 대입으로 시작해요. 줄이 빌 때까지 `u = q.popleft()` 줄로 꺼내고, 이웃 중 처음 보는 것만 집합(`seen`)에 넣고 `q.append(v)` 호출로 줄 뒤에 세워요. 위 그래프면 순서는 1, 2, 3이에요.
:::
