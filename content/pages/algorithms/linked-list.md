---
{
  "title": "연결 리스트",
  "titleEn": "Linked List",
  "summary": "노드마다 다음 노드를 가리키는 화살표를 두어, 위치만 알면 화살표만 바꿔 넣고 빼요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["linked-list","pointer"],
  "links": [
    {"to":"algorithms/array","kind":"contrasts","reason":"배열은 칸이 붙어 있어 i번째 찾기가 O(1), 가운데 넣기가 O(N)이에요. 연결 리스트는 화살표로만 이어져 있어 정반대라, 둘을 견주면 장단점이 같은 선택에서 나온다는 게 보여요."},
    {"to":"algorithms/queue-deque","kind":"then","reason":"양끝에서만 넣고 빼면 연결 리스트의 약점(i번째 찾기)을 쓸 일이 없어요. 그래서 덱(deque)은 블록을 양방향 화살표로 이어 양끝을 O(1)로 만들어요."},
    {"to":"algorithms/tree-bst","kind":"then","reason":"연결 리스트 노드의 다음 화살표를 왼쪽·오른쪽 둘로 늘리면 이진 트리가 돼요. 정렬된 순서로 넣은 이진 탐색 트리는 한쪽 화살표만 이어져 연결 리스트처럼 길어져요."},
    {"to":"javascript/garbage-collection","kind":"related","reason":"연결 리스트에서 노드를 지울 때는 화살표로 건너뛰기만 해요. 아무도 가리키지 않게 된 노드는 가비지 컬렉션이 알아서 회수해요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §10.2 Linked lists","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"collections.deque — Python documentation","url":"https://docs.python.org/3/library/collections.html#collections.deque","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

줄 한가운데에 누가 끼어들 때마다 뒤에 선 사람이 모두 한 칸씩 물러나야 한다면 얼마나 번거로울까요? 배열이 딱 그래요. 가운데에 하나를 끼우면 뒤의 칸을 모두 밀어야 해요(O(N)).

연결 리스트는 칸을 붙여 두지 않고 **"내 다음은 누구"라는 화살표**로만 순서를 기억해요. 그래서 위치만 알면 화살표 두 개를 바꾸는 것으로 끼우기가 끝나요.

코딩 테스트에서 Python으로 직접 만들 일은 드물어요. 그래도 덱, 트리, 그래프의 이웃 목록, Union-Find가 모두 "화살표로 잇기"라서 이 모양을 알아 두면 나머지가 쉬워져요. 면접 단골 문제인 "연결 리스트 뒤집기"도 여기서 나와요.

## 이름부터 알고 가요

- **연결 리스트(Linked List)**: 노드들이 화살표로 한 줄로 이어진 자료구조.
- **노드(Node)**: 값(`val`)과 다음 노드를 가리키는 화살표(`next`)를 가진 칸.
- **머리(Head)**: 첫 노드. 리스트 전체는 머리 하나로 붙잡고 있어요.
- **None**: 마지막 노드의 화살표가 가리키는 "아무것도 없음". 여기서 리스트가 끝나요.
- **단일 연결 리스트(Singly Linked List)**: 화살표가 다음 방향 하나뿐인 것. **이중 연결 리스트(Doubly Linked List)**는 이전 방향 화살표도 둬요.
- **포인터(Pointer)**: 다른 객체를 가리키는 값. Python에서는 변수와 속성이 모두 객체를 가리키는 참조라 따로 문법이 없어요.

보물찾기 쪽지를 떠올려 보세요. 쪽지마다 "다음 쪽지는 신발장 안"처럼 다음 자리만 적혀 있어요. 쪽지들이 어디 흩어져 있든 첫 쪽지만 있으면 끝까지 따라갈 수 있죠.

## 한 칸씩 따라가 봐요

처음 상태는 1 → 2 → 3이에요. 여기에 사건 세 가지가 일어나요. ① 2 뒤에 9 끼우기, ② 2 지우기, ③ 전체 뒤집기. 화살표가 어떻게 바뀌는지 봐요.

::: sketch
```json
{"caption": "연결 리스트: 9 끼우기, 2 지우기, 뒤집기", "kind": "frames", "width": 720, "height": 320, "frames": [{"title": "처음", "add": [{"id": "none_right", "type": "text", "x": 568, "y": 155.0, "size": 20, "tone": "mute", "label": "None"}, {"id": "n1", "type": "box", "x": 100, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "n2", "type": "box", "x": 260, "y": 130, "w": 70, "h": 50, "label": "2"}, {"id": "n3", "type": "box", "x": 420, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "a1", "type": "arrow", "x": 170.0, "y": 155.0, "x2": 260.0, "y2": 155.0}, {"id": "a2", "type": "arrow", "x": 330.0, "y": 155.0, "x2": 420.0, "y2": 155.0}, {"id": "a3", "type": "arrow", "x": 490.0, "y": 155.0, "x2": 566.0, "y2": 155.0}, {"id": "p_head", "type": "text", "x": 108, "y": 104, "size": 20, "tone": "blue", "label": "head"}], "note": "리스트는 1 → 2 → 3예요. 변수 `head`가 첫 노드를 붙잡고, 3의 화살표는 None을 가리켜요.", "guess": {"ask": "9를 2 뒤에 끼울 때 먼저 걸 화살표는?", "choices": ["9 → 3", "2 → 9"], "answer": ["9 → 3"]}}, {"title": "끼우기 ①: 9가 3을 잡기", "add": [{"id": "n9", "type": "box", "x": 340, "y": 236, "w": 70, "h": 50, "label": "9", "tone": "yellow", "fill": "hachure"}, {"id": "a9", "type": "arrow", "x": 393.9, "y": 236.0, "x2": 436.1, "y2": 180.0, "tone": "red"}], "note": "새 노드 9를 만들고, 9의 화살표를 3에 걸어요. 아직 리스트를 따라가면 1 → 2 → 3이라 9는 안 보여요.", "guess": {"ask": "이제 2의 화살표는 어디를 가리켜야 할까요?", "choices": ["1", "9", "3"], "answer": ["9"]}}, {"title": "끼우기 ②: 2가 9를 가리키기", "add": [{"id": "n2", "type": "box", "x": 260, "y": 130, "w": 70, "h": 50, "label": "2"}, {"id": "n9", "type": "box", "x": 340, "y": 236, "w": 70, "h": 50, "label": "9"}, {"id": "a2", "type": "arrow", "x": 313.9, "y": 180.0, "x2": 356.1, "y2": 236.0, "tone": "red"}, {"id": "a9", "type": "arrow", "x": 393.9, "y": 236.0, "x2": 436.1, "y2": 180.0}], "note": "2의 화살표를 9 쪽으로 돌려요. 이제 1 → 2 → 9 → 3예요. 바꾼 화살표는 두 개뿐, 다른 노드는 그대로예요.", "guess": {"ask": "2를 지우려면 누구의 화살표를 바꿀까요?", "choices": ["1", "9", "3"], "answer": ["1"]}}, {"title": "2 지우기", "add": [{"id": "n1", "type": "box", "x": 100, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "a1", "type": "arrow", "x": 170.0, "y": 170.5, "x2": 340.0, "y2": 245.5, "tone": "red"}, {"id": "n2", "type": "box", "x": 260, "y": 130, "w": 70, "h": 50, "label": "2", "tone": "gray"}, {"id": "a2", "type": "arrow", "x": 313.9, "y": 180.0, "x2": 356.1, "y2": 236.0, "tone": "gray"}], "note": "1의 화살표가 2를 건너뛰어 9를 가리켜요. 이제 1 → 9 → 3예요. 2는 아무도 가리키지 않아서 Python이 회수해요."}, {"title": "뒤집기 준비", "remove": ["n2", "a2", "p_head", "none_right"], "add": [{"id": "none_left", "type": "text", "x": 24, "y": 155.0, "size": 20, "tone": "mute", "label": "None"}, {"id": "none_right", "type": "text", "x": 622, "y": 155.0, "size": 20, "tone": "mute", "label": "None"}, {"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "n3", "type": "box", "x": 470, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "a1", "type": "arrow", "x": 200.0, "y": 155.0, "x2": 300.0, "y2": 155.0}, {"id": "a9", "type": "arrow", "x": 370.0, "y": 155.0, "x2": 470.0, "y2": 155.0}, {"id": "a3", "type": "arrow", "x": 540.0, "y": 155.0, "x2": 620.0, "y2": 155.0}, {"id": "p_cur", "type": "text", "x": 138, "y": 104, "size": 20, "tone": "blue", "label": "cur"}, {"id": "p_prev", "type": "text", "x": 24, "y": 104, "size": 20, "tone": "blue", "label": "prev"}], "note": "지금 리스트는 1 → 9 → 3예요. 뒤집기는 `prev` = None, `cur` = 1에서 시작해요. 왼쪽 None은 뒤집힌 쪽의 끝이 될 자리예요.", "guess": {"ask": "첫 바퀴에서 1의 화살표는 어디를 가리킬까요?", "choices": ["9", "None", "3"], "answer": ["None"]}}, {"title": "뒤집기 1바퀴", "add": [{"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "a1", "type": "arrow", "x": 130.0, "y": 155.0, "x2": 74.0, "y2": 155.0, "tone": "red"}, {"id": "p_prev", "type": "text", "x": 138, "y": 104, "size": 20, "tone": "blue", "label": "prev"}, {"id": "p_cur", "type": "text", "x": 308, "y": 104, "size": 20, "tone": "blue", "label": "cur"}], "note": "`nxt` 변수로 9를 먼저 잡고, 1의 화살표를 **None** 쪽으로 돌린 뒤 한 칸 나아가요. 뒤집힌 앞부분: 1, 남은 뒷부분: 9 → 3.", "guess": {"ask": "다음 바퀴가 끝나면 cur는 어디일까요?", "choices": ["1", "9", "3", "None"], "answer": ["3"]}}, {"title": "뒤집기 2바퀴", "add": [{"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "a9", "type": "arrow", "x": 300.0, "y": 155.0, "x2": 200.0, "y2": 155.0, "tone": "red"}, {"id": "a1", "type": "arrow", "x": 130.0, "y": 155.0, "x2": 74.0, "y2": 155.0}, {"id": "p_prev", "type": "text", "x": 308, "y": 104, "size": 20, "tone": "blue", "label": "prev"}, {"id": "p_cur", "type": "text", "x": 478, "y": 104, "size": 20, "tone": "blue", "label": "cur"}], "note": "`nxt` 변수로 3을 먼저 잡고, 9의 화살표를 **1** 쪽으로 돌린 뒤 한 칸 나아가요. 뒤집힌 앞부분: 9 → 1, 남은 뒷부분: 3.", "guess": {"ask": "마지막 바퀴가 끝나면 새 머리(head)는?", "choices": ["1", "9", "3"], "answer": ["3"]}}, {"title": "뒤집기 3바퀴", "add": [{"id": "n3", "type": "box", "x": 470, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "a3", "type": "arrow", "x": 470.0, "y": 155.0, "x2": 370.0, "y2": 155.0, "tone": "red"}, {"id": "a9", "type": "arrow", "x": 300.0, "y": 155.0, "x2": 200.0, "y2": 155.0}, {"id": "p_prev", "type": "text", "x": 478, "y": 104, "size": 20, "tone": "blue", "label": "prev"}, {"id": "p_cur", "type": "text", "x": 626, "y": 104, "size": 20, "tone": "blue", "label": "cur"}], "note": "`nxt` 변수로 None을 먼저 잡고, 3의 화살표를 **9** 쪽으로 돌린 뒤 한 칸 나아가요. 뒤집힌 앞부분: 3 → 9 → 1, 남은 뒷부분: None."}, {"title": "결과", "remove": ["p_cur", "p_prev", "none_right"], "add": [{"id": "n1", "type": "box", "x": 130, "y": 130, "w": 70, "h": 50, "label": "1"}, {"id": "n9", "type": "box", "x": 300, "y": 130, "w": 70, "h": 50, "label": "9"}, {"id": "n3", "type": "box", "x": 470, "y": 130, "w": 70, "h": 50, "label": "3"}, {"id": "a1", "type": "arrow", "x": 130.0, "y": 155.0, "x2": 74.0, "y2": 155.0, "tone": "blue"}, {"id": "a9", "type": "arrow", "x": 300.0, "y": 155.0, "x2": 200.0, "y2": 155.0, "tone": "blue"}, {"id": "a3", "type": "arrow", "x": 470.0, "y": 155.0, "x2": 370.0, "y2": 155.0, "tone": "blue"}, {"id": "p_head", "type": "text", "x": 478, "y": 104, "size": 20, "tone": "blue", "label": "head"}], "note": "`prev`가 새 머리예요. 따라가면 **3 → 9 → 1**. 노드는 한 칸도 안 움직였고 화살표 방향만 바뀌었어요."}]}
```
:::

빨간 화살표는 이번에 바꾼 화살표, 회색은 떨어져 나간 노드예요. 파란 글자는 노드를 붙잡고 있는 변수(`head`, `prev`, `cur`)예요. 뒤집기에서는 세 변수 `prev`(뒤집힌 앞부분), `cur`(지금 노드), `nxt`(아직 남은 뒷부분)가 한 칸씩 함께 나아가요.

같은 사건을 코드로 돌려 봐요.

```python
class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next            # 다음 노드를 가리키는 화살표

def show(head):
    out = []
    while head:
        out.append(str(head.val))
        head = head.next
    return " → ".join(out) or "(빈 리스트)"

head = Node(1, Node(2, Node(3)))
print("처음:", show(head))

second = head.next
second.next = Node(9, second.next)  # 2 뒤에 9 끼우기: 9가 3을 먼저 잡고, 2가 9를 가리켜요
print("끼움:", show(head))

head.next = head.next.next          # 2 지우기: 1의 화살표가 2를 건너뛰어요
print("지움:", show(head))

def reverse(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next              # 뒷부분을 잃지 않게 먼저 잡아 두고
        cur.next = prev             # 화살표를 뒤로 돌린 다음
        prev, cur = cur, nxt        # 한 칸 나아가요
        print("  prev:", show(prev), "| cur:", show(cur))
    return prev

print("뒤집기:", show(reverse(head)))
```

실행 결과

```text
처음: 1 → 2 → 3
끼움: 1 → 2 → 9 → 3
지움: 1 → 9 → 3
  prev: 1 | cur: 9 → 3
  prev: 9 → 1 | cur: 3
  prev: 3 → 9 → 1 | cur: (빈 리스트)
뒤집기: 3 → 9 → 1
```

## 왜 이렇게 돼요?

1. 배열의 가운데 넣기가 O(N)인 건 "칸이 붙어 있어야 한다"는 약속 때문이에요. 연결 리스트는 이 약속을 버리고 순서를 화살표로만 기억해요.
2. 그래서 끼우고 빼기는 이웃의 화살표 몇 개만 바꾸면 되고, 다른 노드는 움직이지 않아요.
3. 대신 i번째 주소를 곱셈으로 계산할 근거도 함께 사라져요. 찾기는 머리부터 화살표를 따라가는 O(N)이 되죠. 장점과 단점이 같은 선택에서 나와요.

## 이럴 땐 조심해요

- **i번째 찾기는 O(N)이에요.** 머리부터 화살표를 i번 따라가야 해요. "위치를 이미 알 때만" O(1)로 넣고 빼요. 위치를 찾느라 O(N)을 쓰면 배열과 다를 게 없어요.
- **빈 리스트와 끝을 따로 생각해요.** `head` 변수가 비어 있을 때(`None`), 마지막 노드의 `next` 속성이 비어 있을 때(`None`)를 챙겨야 해요. 머리를 지울 때는 `head = head.next` 대입으로 머리 자체를 바꿔요.
- **화살표 순서를 틀리면 리스트를 잃어요.** 끼울 때 `second.next = 새 노드` 대입을 먼저 하면 원래 다음 노드(3)를 가리키던 화살표가 사라져요. 새 노드가 먼저 3을 잡아야 해요. 뒤집기에서 `nxt` 변수로 뒷부분을 먼저 잡는 것도 같은 이유예요.
- **메모리가 더 들어요.** 노드마다 화살표와 객체 비용이 붙어 같은 값을 담는 배열보다 무겁고, 노드가 흩어져 있어 순서대로 훑기도 느려요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**배열 (Python list)**

칸이 붙어 있어요. i번째 찾기 O(1), 가운데 넣고 빼기 O(N).
:::
::: col
**연결 리스트**

화살표로 이어져 있어요. i번째 찾기 O(N), 위치를 알면 넣고 빼기 O(1).
:::
::::

Python에는 연결 리스트 자료형이 따로 없어요. 양끝에서만 넣고 빼면 `collections.deque` 자료형을 써요. 공식 문서는 deque의 양끝 append·pop이 어느 쪽이든 대략 O(1)이고, 가운데로 갈수록 인덱스 접근이 O(n)으로 느려진다고 설명해요. 연결 구조의 장단점이 그대로 보이죠.

::: fold
**JavaScript를 안다면**

JavaScript에도 연결 리스트가 내장돼 있지 않아요. 노드를 `{ val, next }` 객체로 만들어 같은 방식으로 써요. 끊긴 노드를 런타임이 회수하는 것도 Python과 같아요.

```javascript
let head = { val: 1, next: { val: 2, next: { val: 3, next: null } } };
let prev = null, cur = head;
while (cur) {
  const nxt = cur.next;
  cur.next = prev;
  prev = cur;
  cur = nxt;
}
const out = [];
for (let n = prev; n; n = n.next) out.push(n.val);
console.log(out.join(" → "));
```

실행 결과

```text
3 → 2 → 1
```
:::

## 스스로 확인해 봐요

::: check
연결 리스트에서 5번째 노드 뒤에 끼우는 비용과, 5번째 노드를 이미 변수로 들고 있을 때의 비용은 각각 얼마일까요?

찾는 데 화살표를 5번 따라가야 해요(O(i)). 이미 들고 있으면 화살표 두 개만 바꿔서 O(1)이에요. "O(1) 삽입"은 위치를 알 때의 이야기예요.
:::

::: check
안 보고 `reverse` 함수를 다시 써 보세요. 반복문 한 바퀴에서 무엇을 어떤 순서로 바꾸나요?

① `nxt = cur.next` 대입으로 뒷부분을 잡고, ② `cur.next = prev` 대입으로 화살표를 돌리고, ③ `prev, cur = cur, nxt` 대입으로 한 칸 나아가요. ①을 빼면 뒷부분을 잃어요.
:::

::: check
머리 노드(1)를 지우려면 무엇을 바꿔야 할까요? 그림의 1 → 9 → 3에서 답해 보세요.

`head` 변수가 9를 가리키게 해요(`head = head.next`). 1은 아무도 가리키지 않게 되어 회수돼요.
:::
