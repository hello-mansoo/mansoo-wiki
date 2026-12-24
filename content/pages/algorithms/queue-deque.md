---
{
  "title": "큐와 덱",
  "titleEn": "Queue (FIFO) · Deque",
  "summary": "먼저 넣은 것을 먼저 꺼내는 큐와, 양끝 모두에서 O(1)로 넣고 빼는 덱이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["queue","deque","fifo"],
  "links": [
    {"to":"algorithms/array","kind":"builds_on","reason":"배열에서 앞을 빼면 뒤 칸이 모두 당겨져 O(N)이에요. 이 비용 때문에 Python에서 큐를 list가 아니라 덱(deque)으로 만들어요."},
    {"to":"algorithms/stack","kind":"contrasts","reason":"큐와 스택은 넣는 쪽이 같고 꺼내는 쪽만 달라요. 큐는 가장 오래 기다린 것을, 스택은 가장 최근 것을 꺼내요."},
    {"to":"algorithms/bfs","kind":"then","reason":"큐가 먼저 찾은 칸을 먼저 꺼내 줘서, 너비 우선 탐색은 거리 d인 칸을 모두 본 뒤에야 거리 d+1인 칸을 봐요. 그래서 처음 닿은 거리가 최단 거리가 돼요."},
    {"to":"javascript/event-loop","kind":"related","reason":"이벤트 루프의 태스크 큐도 먼저 들어온 작업을 먼저 꺼내 실행해요. 큐의 FIFO 규칙이 콜백 순서를 정하는 셈이에요."},
    {"to":"python/collections","kind":"related","reason":"덱(deque)은 collections 모듈에 들어 있어요. 같은 모듈의 Counter, defaultdict와 함께 코딩 테스트에서 가장 자주 꺼내 쓰는 도구예요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §10.1 Simple array-based data structures (stacks and queues)","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"collections.deque — Python documentation","url":"https://docs.python.org/3/library/collections.html#collections.deque","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"CPython Modules/_collectionsmodule.c (deque: doubly-linked list of fixed length blocks)","url":"https://github.com/python/cpython/blob/main/Modules/_collectionsmodule.c","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Array.prototype.shift() — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift","publisher":"Mozilla","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

은행 번호표, 프린터 대기열, 너비 우선 탐색(BFS)의 "갈 칸 목록"에는 공통점이 있어요. **먼저 온 것을 먼저 처리**해야 하죠.

Python 리스트로 하면 `append` 메서드로 넣고 `pop(0)` 호출로 꺼내면 될 것 같아요. 그런데 `pop(0)` 호출은 꺼낼 때마다 남은 칸을 모두 앞으로 당겨서 O(N)이에요. 칸이 10만 개인 BFS라면 이것만으로 시간 초과가 나요. 그래서 앞에서도 O(1)로 꺼낼 수 있는 자료구조가 필요해요.

## 이름부터 알고 가요

- **큐(Queue)**: 먼저 넣은 것을 먼저 꺼내는 자료구조. 영어로 First-In First-Out, 줄여서 FIFO라고 해요. 뒤(rear)에 넣고 앞(front)에서 꺼내요.
- **덱(Deque, Double-Ended Queue)**: 양쪽 끝 모두에서 넣고 꺼낼 수 있는 큐. Python에서는 `collections.deque` 자료형이에요.
- **enqueue / dequeue**: 큐에 넣기 / 큐에서 꺼내기. deque로는 `append(x)`, `popleft()` 메서드예요.
- **원형 큐(Circular Queue)**: 고정 크기 배열에서 앞과 뒤 위치만 한 칸씩 돌려 가며 쓰는 큐. 덱이 없는 언어에서 써요.

놀이공원 줄을 떠올려 보세요. 새로 온 사람은 줄 끝에 서고, 놀이기구는 맨 앞사람부터 태워요. 덱은 앞으로도 뒤로도 사람을 넣고 뺄 수 있는 특별한 줄이에요.

## 한 칸씩 따라가 봐요

deque에 사건을 하나씩 넣으며 상태를 봐요. 처음엔 [1, 2, 3]이 들어 있어요. 그다음 list와 deque에서 앞을 하나씩 꺼내 무엇이 움직이는지 견줘 봐요.

::: sketch
```json
{"caption": "deque의 양끝 넣고 빼기, 그리고 list의 pop(0)과 견주기", "kind": "frames", "width": 720, "height": 300, "frames": [{"title": "처음", "add": [{"id": "ld", "type": "text", "x": 24, "y": 125.0, "size": 20, "label": "deque"}, {"id": "d1", "type": "box", "x": 226, "y": 100, "w": 62, "h": 50, "label": "1"}, {"id": "d2", "type": "box", "x": 302, "y": 100, "w": 62, "h": 50, "label": "2"}, {"id": "d3", "type": "box", "x": 378, "y": 100, "w": 62, "h": 50, "label": "3"}, {"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "앞"}, {"id": "back", "type": "text", "x": 386, "y": 78, "size": 19, "tone": "blue", "label": "뒤"}], "note": "deque에 [1, 2, 3]이 들어 있어요. 맨 왼쪽이 앞, 맨 오른쪽이 뒤예요.", "guess": {"ask": "append(4)는 어느 끝에 붙을까요?", "choices": ["앞", "뒤"], "answer": ["뒤"]}}, {"title": "append(4)", "add": [{"id": "d4", "type": "box", "x": 454, "y": 100, "w": 62, "h": 50, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "앞"}, {"id": "back", "type": "text", "x": 462, "y": 78, "size": 19, "tone": "blue", "label": "뒤"}], "note": "뒤에 4를 붙여요. 다른 칸은 그대로예요. 지금: [1, 2, 3, 4].", "guess": {"ask": "appendleft(0) 뒤 맨 앞 값은?", "choices": ["0", "1", "4"], "answer": ["0"]}}, {"title": "appendleft(0)", "add": [{"id": "d4", "type": "box", "x": 454, "y": 100, "w": 62, "h": 50, "label": "4"}, {"id": "d0", "type": "box", "x": 150, "y": 100, "w": 62, "h": 50, "label": "0", "tone": "red", "fill": "hachure"}, {"id": "front", "type": "text", "x": 158, "y": 78, "size": 19, "tone": "blue", "label": "앞"}, {"id": "back", "type": "text", "x": 462, "y": 78, "size": 19, "tone": "blue", "label": "뒤"}], "note": "앞에 0을 붙여요. 이번에도 1, 2, 3, 4는 한 칸도 안 움직여요. 지금: [0, 1, 2, 3, 4].", "guess": {"ask": "popleft()가 돌려주는 값은?", "choices": ["0", "1", "4"], "answer": ["0"]}}, {"title": "popleft()", "remove": ["d0"], "add": [{"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "앞"}, {"id": "back", "type": "text", "x": 462, "y": 78, "size": 19, "tone": "blue", "label": "뒤"}, {"id": "out", "type": "text", "x": 150, "y": 180, "size": 20, "tone": "red", "label": "꺼낸 값: 0"}], "note": "앞에서 0을 꺼내요. 남은 칸은 그대로 있고 '앞' 표시만 옮겨요. 지금: [1, 2, 3, 4].", "guess": {"ask": "pop()이 돌려주는 값은?", "choices": ["1", "3", "4"], "answer": ["4"]}}, {"title": "pop()", "remove": ["d4"], "add": [{"id": "front", "type": "text", "x": 234, "y": 78, "size": 19, "tone": "blue", "label": "앞"}, {"id": "back", "type": "text", "x": 386, "y": 78, "size": 19, "tone": "blue", "label": "뒤"}, {"id": "out", "type": "text", "x": 454, "y": 180, "size": 20, "tone": "red", "label": "꺼낸 값: 4"}], "note": "뒤에서 4를 꺼내요. 양끝 어디서 넣고 빼도 ==다른 칸을 옮기지 않아서== O(1)이에요. 지금: [1, 2, 3].", "guess": {"ask": "list [1, 2, 3]에서 pop(0)하면 몇 칸이 움직일까요?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "list와 견주기", "remove": ["out", "front", "back"], "add": [{"id": "ll", "type": "text", "x": 24, "y": 245.0, "size": 20, "label": "list"}, {"id": "l1", "type": "box", "x": 226, "y": 220, "w": 62, "h": 50, "label": "1"}, {"id": "l2", "type": "box", "x": 302, "y": 220, "w": 62, "h": 50, "label": "2"}, {"id": "l3", "type": "box", "x": 378, "y": 220, "w": 62, "h": 50, "label": "3"}], "note": "아래에 같은 값을 담은 list [1, 2, 3]을 놓았어요. 둘 다 앞에서 하나를 꺼내 볼게요(deque는 popleft(), list는 pop(0)).", "guess": {"ask": "deque에서 popleft()하면 몇 칸이 움직일까요?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "앞에서 하나 꺼낸 뒤", "remove": ["d1", "l1"], "add": [{"id": "l2", "type": "box", "x": 226, "y": 220, "w": 62, "h": 50, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "l3", "type": "box", "x": 302, "y": 220, "w": 62, "h": 50, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "mv_d", "type": "text", "x": 464, "y": 125.0, "size": 20, "tone": "blue", "label": "움직인 칸 0개"}, {"id": "mv_l", "type": "text", "x": 464, "y": 245.0, "size": 20, "tone": "red", "label": "← 당긴 칸 2개"}], "note": "deque는 [2, 3]이 제자리에 있어요. list는 남은 2칸이 모두 한 칸씩 앞으로 당겨졌어요. 칸이 N개면 ==N−1칸==을 옮기니 O(N)이에요."}]}
```
:::

빨간 칸은 방금 넣은 값, 빨간 글씨는 꺼낸 값이에요. deque에서는 넣고 빼도 다른 칸이 제자리에 있어요. 마지막 두 그림의 아래 줄(list)만 칸이 당겨져요.

코드로 같은 사건을 돌려 봐요.

```python
from collections import deque

q = deque([1, 2, 3])
q.append(4);      print("append(4)     ", list(q))
q.appendleft(0);  print("appendleft(0) ", list(q))
x = q.popleft();  print("popleft() →", x, list(q))
y = q.pop();      print("pop()     →", y, list(q))

last3 = deque(maxlen=3)        # 최근 3개만 지켜요
for t in range(6):
    last3.append(t)
print("maxlen=3:", list(last3))
```

실행 결과

```text
append(4)      [1, 2, 3, 4]
appendleft(0)  [0, 1, 2, 3, 4]
popleft() → 0 [1, 2, 3, 4]
pop()     → 4 [1, 2, 3]
maxlen=3: [3, 4, 5]
```

큐로만 쓰려면 `append`(뒤에 넣기)와 `popleft`(앞에서 꺼내기) 두 메서드만 쓰면 돼요. `maxlen` 옵션을 주면, 가득 찬 상태에서 새로 넣을 때 반대쪽 끝이 저절로 빠져요. "최근 k개만 기억하기"에 편해요.

같은 2만 개를 앞에서 꺼낼 때 list와 deque를 견줘 봐요.

```python
import time
from collections import deque

N = 20_000
a = list(range(N))
t = time.perf_counter()
while a:
    a.pop(0)                 # 앞에서 꺼낼 때마다 남은 칸을 당겨요
slow = time.perf_counter() - t

q = deque(range(N))
t = time.perf_counter()
while q:
    q.popleft()              # 앞에서 꺼내도 다른 칸을 옮기지 않아요
fast = time.perf_counter() - t

print("pop(0)이 popleft()보다 10배 넘게 느린가:", slow > 10 * fast)
print("pop(0)이 옮긴 칸 수:", sum(range(N)))
```

실행 결과

```text
pop(0)이 popleft()보다 10배 넘게 느린가: True
pop(0)이 옮긴 칸 수: 199990000
```

남은 칸이 k개일 때 앞을 빼면 k−1칸이 당겨져요. 그래서 모두 0 + 1 + … + (N−1) = N(N−1)/2칸, 약 2억 칸을 옮겨요. N = 5만으로 따로 재 보니 `pop(0)` 쪽은 0.4~0.5초, `popleft` 쪽은 0.003초 안쪽이었어요. 기계 상태에 따라 달라져요.

## 왜 이렇게 돼요?

1. 큐는 넣는 끝과 꺼내는 끝이 달라요. 배열은 뒤쪽 끝만 싸게 바꿀 수 있어서, 앞에서 꺼낼 때마다 나머지를 당겨야 해요.
2. CPython의 deque는 칸을 한 줄로 붙여 두지 않고, 고정 크기 블록들을 양방향 화살표로 이어 둬요. 그래서 어느 끝에서 넣고 빼도 다른 칸을 옮기지 않아요.
3. 대가는 가운데 접근이에요. 주소를 곱셈 하나로 계산할 수 없어 블록을 따라가야 하니, 가운데로 갈수록 느려져요.

## 이럴 땐 조심해요

- **deque의 가운데는 느려요.** 공식 문서는 양끝 인덱스 접근은 O(1)이지만 가운데로 갈수록 O(n)으로 느려진다고 설명해요. 인덱스로 자주 읽어야 하면 list를 써요.
- **빈 큐에서 꺼내기**: `popleft()` 호출은 IndexError로 멈춰요. `while q:` 조건으로 비었는지 먼저 봐요.
- **스레드끼리 주고받는 작업 큐**는 기다리기 기능이 있는 `queue.Queue` 클래스를 써요. 코딩 테스트에서는 deque면 충분해요.
- **우선순위가 있으면 큐가 아니에요.** "들어온 순서"가 아니라 "가장 작은 것"을 꺼내야 하면 힙(우선순위 큐)을 써요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**큐 (FIFO)**

가장 오래 기다린 것을 꺼내요. 너비 우선 탐색, 작업 대기열에 써요.
:::
::: col
**스택 (LIFO)**

가장 최근에 넣은 것을 꺼내요. 괄호 짝 맞추기, 깊이 우선 탐색에 써요. deque 하나로 둘 다 만들 수 있어요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript 배열의 `shift()` 메서드도 Python의 `pop(0)` 호출처럼 남은 원소를 한 칸씩 당겨요. 내장 덱이 없어서, 코딩 테스트에서는 지우지 않고 읽는 위치(`head` 변수)만 옮기는 방식을 써요. 메모리는 끝까지 남지만 꺼내기는 O(1)이에요.

```javascript
const q = [1, 2, 3];
let head = 0;
q.push(4);
const first = q[head++];      // 앞을 지우지 않고 읽는 위치만 옮겨요
console.log(first, q.slice(head));
```

실행 결과

```text
1 [ 2, 3, 4 ]
```
:::

## 스스로 확인해 봐요

::: check
BFS 코드에서 큐를 deque 대신 list로, 꺼내기를 `popleft()` 대신 `pop(0)` 호출로 바꾸면 답이 달라질까요, 시간이 달라질까요?

답은 같고 시간이 달라져요. 꺼내는 순서(FIFO)는 같지만 꺼낼 때마다 O(N)이라, 전체가 O(V²)까지 느려질 수 있어요.
:::

::: check
deque 하나로 스택도 만들 수 있을까요? 어떤 두 메서드를 쓰면 될까요?

네. `append` 메서드로 넣고 `pop` 메서드로 같은 끝(오른쪽)에서 꺼내면 LIFO 스택이에요. 왼쪽 끝의 `appendleft`, `popleft` 두 메서드로 해도 돼요.
:::

::: check
안 보고 다시 그려 보기: 빈 deque에 `append(1)`, `append(2)`, `appendleft(0)`, `popleft()`, `append(3)` 순서로 하면 마지막 상태는 무엇일까요?

[1] → [1, 2] → [0, 1, 2] → [1, 2] (0을 꺼냄) → [1, 2, 3]이에요.
:::
