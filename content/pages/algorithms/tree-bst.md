---
{
  "title": "트리와 이진 탐색 트리",
  "titleEn": "Tree · Binary Search Tree (BST)",
  "summary": "부모 하나에 자식이 달리는 나무 구조와, 왼쪽 < 부모 < 오른쪽을 지켜 반씩 내려가며 찾는 트리예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["tree","bst","recursion"],
  "links": [
    {"to":"algorithms/linked-list","kind":"builds_on","reason":"연결 리스트 노드의 다음 화살표를 왼쪽·오른쪽 둘로 늘리면 이진 트리가 돼요. 화살표로 노드를 잇는 감각을 연결 리스트에서 먼저 익히면 트리가 쉬워요."},
    {"to":"algorithms/binary-search","kind":"then","reason":"이진 탐색 트리에서 찾기는 노드마다 '작으면 왼쪽, 크면 오른쪽'으로 절반을 버려요. 이분 탐색을 화살표 위에서 하는 셈이에요."},
    {"to":"algorithms/hash-table","kind":"contrasts","reason":"해시 테이블은 순서를 버리고 평균 O(1)을 얻고, 균형 이진 탐색 트리는 O(log N)을 내고 정렬 순서와 범위 질문을 얻어요."},
    {"to":"algorithms/segment-tree","kind":"then","reason":"트리 노드마다 값 하나 대신 구간의 합을 적어 두면 세그먼트 트리가 돼요. 같은 '반씩 내려가기'로 구간 합과 값 바꾸기를 O(log N)에 해요."},
    {"to":"data-db/index-btree","kind":"related","reason":"DB 인덱스의 B+트리는 노드 하나에 키를 여러 개 넣어 높이를 낮춘 균형 탐색 트리예요. 그래서 디스크에서 읽는 노드 수가 트리 높이만큼으로 줄어요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., Ch. 12 Binary Search Trees; Ch. 13 Red-Black Trees","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"TreeMap (Java SE 21 API)","url":"https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeMap.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

값이 계속 들어오고 나가는데 "5보다 큰 것 중 가장 작은 값은?"을 수시로 물으면 무엇을 써야 할까요?

정렬된 리스트는 이분 탐색으로 O(log N)에 찾지만, 값을 넣고 뺄 때 뒤의 칸을 밀어야 해서 O(N)이에요. 해시 테이블은 넣고 찾기가 O(1)이지만 "3 이상 8 이하인 값들" 같은 **순서 질문**에는 답하지 못해요. 이럴 때 정렬 상태를 화살표로 지키는 이진 탐색 트리가 필요해요.

트리 자체는 폴더 구조, 웹 페이지의 요소 구조, 조직도처럼 "부모 하나에 자식 여럿"인 모든 데이터의 모양이기도 해요.

## 이름부터 알고 가요

- **트리(Tree)**: 노드와 간선으로 이루어지고, 사이클이 없고, 모든 노드가 이어져 있는 구조. 맨 위 노드를 **뿌리(Root)**, 자식이 없는 노드를 **잎(Leaf)**이라고 해요.
- **부모·자식(Parent·Child)**: 간선으로 이어진 위·아래 노드. 뿌리를 빼면 부모는 하나뿐이에요.
- **높이(Height)**: 뿌리에서 가장 깊은 잎까지 간선 수. 찾기 비용이 높이에 비례해요.
- **이진 트리(Binary Tree)**: 자식이 최대 둘(왼쪽, 오른쪽)인 트리.
- **이진 탐색 트리(Binary Search Tree, BST)**: 모든 노드에서 "왼쪽 부분 트리의 키 < 노드 키 < 오른쪽 부분 트리의 키"를 지키는 이진 트리.
- **중위 순회(In-order Traversal)**: 왼쪽 → 나 → 오른쪽 순서로 방문하기. BST에서는 키가 정렬된 순서로 나와요.
- **균형 트리(Balanced Tree)**: 넣고 뺄 때 모양을 고쳐 높이를 O(log N)으로 지키는 BST. 레드-블랙 트리(Red-Black Tree), AVL 트리가 대표예요.

"스무고개"를 떠올려 보세요. "50보다 커?"에 답할 때마다 후보가 절반씩 줄죠. BST는 그 질문 순서를 나무 모양으로 저장해 둔 거예요.

## 한 칸씩 따라가 봐요

빈 트리에 5, 3, 8, 1, 4, 9를 차례로 넣어요. 규칙은 하나예요. **뿌리부터 작으면 왼쪽, 크거나 같으면 오른쪽으로 내려가다가, 빈자리에 붙여요.** 다 넣은 뒤 7을 찾아보고, 중위 순회로 읽어 봐요.

::: sketch
```json
{"caption": "이진 탐색 트리에 5, 3, 8, 1, 4, 9 넣기, 7 찾기, 중위 순회", "kind": "frames", "width": 720, "height": 360, "frames": [{"title": "5 넣기: 뿌리", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "넣을 차례: 3 8 1 4 9"}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "red", "fill": "hachure"}], "note": "빈 트리라서 5가 뿌리가 돼요.", "guess": {"ask": "다음 값 3은 어디에 붙을까요?", "choices": ["5의 오른쪽", "5의 왼쪽"], "answer": ["5의 왼쪽"]}}, {"title": "3 넣기", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "넣을 차례: 8 1 4 9"}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "e200_164", "type": "line", "x": 336.9, "y": 93.9, "x2": 223.1, "y2": 152.1, "tone": "red"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3", "tone": "red", "fill": "hachure"}], "note": "뿌리 5와 비교해요. 비교마다 작으면 왼쪽, 크면 오른쪽이에요. 빈자리인 **5의 왼쪽**에 붙여요."}, {"title": "8 넣기", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "넣을 차례: 1 4 9"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3"}, {"id": "e200_164", "type": "line", "x": 336.9, "y": 93.9, "x2": 223.1, "y2": 152.1}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "e520_164", "type": "line", "x": 383.1, "y": 93.9, "x2": 496.9, "y2": 152.1, "tone": "red"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8", "tone": "red", "fill": "hachure"}], "note": "뿌리 5와 비교해요. 비교마다 작으면 왼쪽, 크면 오른쪽이에요. 빈자리인 **5의 오른쪽**에 붙여요.", "guess": {"ask": "다음 값 1은 어디에 붙을까요?", "choices": ["3의 오른쪽", "3의 왼쪽", "5의 오른쪽"], "answer": ["3의 왼쪽"]}}, {"title": "1 넣기", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "넣을 차례: 4 9"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8"}, {"id": "e520_164", "type": "line", "x": 383.1, "y": 93.9, "x2": 496.9, "y2": 152.1}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3", "tone": "blue"}, {"id": "e120_246", "type": "line", "x": 181.8, "y": 182.6, "x2": 138.2, "y2": 227.4, "tone": "red"}, {"id": "n1", "type": "circle", "x": 120.0, "y": 246, "r": 26, "label": "1", "tone": "red", "fill": "hachure"}], "note": "5 → 3 순서로 내려가요. 비교마다 작으면 왼쪽, 크면 오른쪽이에요. 빈자리인 **3의 왼쪽**에 붙여요.", "guess": {"ask": "다음 값 4는 어디에 붙을까요?", "choices": ["3의 오른쪽", "3의 왼쪽", "5의 오른쪽"], "answer": ["3의 오른쪽"]}}, {"title": "4 넣기", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "넣을 차례: 9"}, {"id": "n1", "type": "circle", "x": 120.0, "y": 246, "r": 26, "label": "1"}, {"id": "e120_246", "type": "line", "x": 181.8, "y": 182.6, "x2": 138.2, "y2": 227.4}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3", "tone": "blue"}, {"id": "e280_246", "type": "line", "x": 218.2, "y": 182.6, "x2": 261.8, "y2": 227.4, "tone": "red"}, {"id": "n4", "type": "circle", "x": 280.0, "y": 246, "r": 26, "label": "4", "tone": "red", "fill": "hachure"}], "note": "5 → 3 순서로 내려가요. 비교마다 작으면 왼쪽, 크면 오른쪽이에요. 빈자리인 **3의 오른쪽**에 붙여요."}, {"title": "9 넣기", "add": [{"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "넣을 차례: 없음"}, {"id": "n3", "type": "circle", "x": 200.0, "y": 164, "r": 26, "label": "3"}, {"id": "n4", "type": "circle", "x": 280.0, "y": 246, "r": 26, "label": "4"}, {"id": "e280_246", "type": "line", "x": 218.2, "y": 182.6, "x2": 261.8, "y2": 227.4}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8", "tone": "blue"}, {"id": "e600_246", "type": "line", "x": 538.2, "y": 182.6, "x2": 581.8, "y2": 227.4, "tone": "red"}, {"id": "n9", "type": "circle", "x": 600.0, "y": 246, "r": 26, "label": "9", "tone": "red", "fill": "hachure"}], "note": "5 → 8 순서로 내려가요. 비교마다 작으면 왼쪽, 크면 오른쪽이에요. 빈자리인 **8의 오른쪽**에 붙여요.", "guess": {"ask": "7을 찾으면 노드를 몇 개 볼까요?", "choices": ["1", "2", "3", "6"], "answer": ["2"]}}, {"title": "7 찾기", "add": [{"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8"}, {"id": "n9", "type": "circle", "x": 600.0, "y": 246, "r": 26, "label": "9"}, {"id": "e600_246", "type": "line", "x": 538.2, "y": 182.6, "x2": 581.8, "y2": 227.4}, {"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5", "tone": "blue"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8", "tone": "blue"}, {"id": "miss", "type": "circle", "x": 440.0, "y": 246, "r": 26, "label": "없음", "tone": "gray", "size": 18}, {"id": "e440_246", "type": "line", "x": 501.8, "y": 182.6, "x2": 458.2, "y2": 227.4, "tone": "gray"}, {"id": "todo", "type": "text", "x": 24, "y": 30, "size": 20, "label": "넣을 차례: 없음"}], "note": "5 → 8 순서로 내려가요. 8보다 작아 왼쪽으로 가려는데 비어 있어요. 그래서 **없음**이에요. 노드 6개 중 2개만 봤어요.", "guess": {"ask": "왼쪽 → 나 → 오른쪽 순서로 읽으면 첫 값은?", "choices": ["1", "3", "4", "5"], "answer": ["1"]}}, {"title": "중위 순회", "remove": ["miss", "e440_246", "todo"], "add": [{"id": "n5", "type": "circle", "x": 360, "y": 82, "r": 26, "label": "5"}, {"id": "n8", "type": "circle", "x": 520.0, "y": 164, "r": 26, "label": "8"}, {"id": "order", "type": "text", "x": 24, "y": 330, "size": 22, "tone": "blue", "label": "중위 순회: 1, 3, 4, 5, 8, 9"}], "note": "어느 노드에서든 왼쪽 부분을 다 읽고, 자기, 그다음 오른쪽을 읽어요. 그러면 ==작은 것부터== 1, 3, 4, 5, 8, 9 순서로 나와요."}]}
```
:::

파란 동그라미는 이번에 지나간 길, 빨간 동그라미는 방금 붙인 노드예요. 왼쪽 위 글자는 아직 넣을 차례가 남은 값이에요.

같은 일을 코드로 해 봐요. 정렬된 순서로 넣었을 때의 높이도 함께 재요.

```python
class Node:
    def __init__(self, key):
        self.key = key
        self.left = None          # 나보다 작은 쪽
        self.right = None         # 나보다 큰 쪽

def insert(root, key):
    if root is None:
        return Node(key)
    if key < root.key:
        root.left = insert(root.left, key)
    else:
        root.right = insert(root.right, key)
    return root

def search(root, key):
    path = []
    while root:
        path.append(root.key)
        if key == root.key:
            return True, path
        root = root.left if key < root.key else root.right
    return False, path

def inorder(root):                # 왼쪽 → 나 → 오른쪽
    return inorder(root.left) + [root.key] + inorder(root.right) if root else []

def height(root):                 # 뿌리에서 가장 깊은 노드까지 간선 수
    return -1 if root is None else 1 + max(height(root.left), height(root.right))

root = None
for k in [5, 3, 8, 1, 4, 9]:
    root = insert(root, k)
print("중위 순회:", inorder(root), "높이:", height(root))
print("search(4):", search(root, 4))
print("search(7):", search(root, 7))

chain = None
for k in [1, 2, 3, 4, 5, 6, 7]:   # 정렬된 순서로 넣으면
    chain = insert(chain, k)
print("정렬 순서로 넣은 높이:", height(chain))
```

실행 결과

```text
중위 순회: [1, 3, 4, 5, 8, 9] 높이: 2
search(4): (True, [5, 3, 4])
search(7): (False, [5, 8])
정렬 순서로 넣은 높이: 6
```

## 왜 이렇게 돼요?

1. 모든 노드에서 "왼쪽은 작고 오른쪽은 크다"는 약속이 있어요. 그래서 한 번 비교하면 반대쪽 부분 트리 전체를 버릴 수 있어요.
2. 그러니 찾기와 넣기 비용은 내려가는 층 수, 즉 높이예요.
3. 균형이 맞으면 층마다 노드가 두 배라 높이가 약 log₂N이에요. 한쪽으로 쏠리면 N−1까지 가요. 성능은 값이 아니라 **모양**이 정해요.

## 이럴 땐 조심해요

- **넣는 순서가 모양을 정해요.** 1~7을 정렬된 순서로 넣으면 모두 오른쪽에만 붙어 높이 6, 사실상 연결 리스트가 돼요. 찾기가 O(N)으로 무너지죠. 균형 트리는 넣을 때마다 회전(rotation)으로 모양을 고쳐 이걸 막아요.
- **Python에는 내장 BST가 없어요.** 코딩 테스트에서는 정렬된 리스트 + `bisect` 모듈(찾기 O(log N), 넣기 O(N))로 대신하고, 최솟값만 필요하면 heapq 모듈을 써요. 참고로 Java의 `TreeMap` 클래스는 공식 문서에 레드-블랙 트리 기반이라고 적혀 있어요.
- **재귀 깊이**: 한쪽으로 쏠린 트리를 재귀로 돌면 깊이가 N이라 Python 재귀 한도(기본 1,000)에 걸릴 수 있어요.
- **같은 키**: 같은 키를 오른쪽에 둘지, 개수만 셀지 정해야 해요. 안 정하면 지우기에서 버그가 나요.
- **지우기는 세 경우예요.** 자식이 없으면 그냥 떼고, 하나면 그 자식을 끌어올리고, 둘이면 오른쪽 부분 트리의 최솟값(바로 다음 키)으로 바꿔 넣어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**힙 (Heap)**

"부모 ≤ 자식"만 지켜요. 최솟값 하나만 빨리 알아요.
:::
::: col
**이진 탐색 트리**

"왼쪽 < 부모 < 오른쪽"을 지켜요. 모든 키의 순서를 알아서 범위 질문에도 답해요. 대신 균형을 지키는 비용이 들어요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript에도 내장 BST가 없어요. `Map`, `Set` 객체는 넣은 순서를 기억할 뿐, 키 크기 순서는 몰라요. 정렬 순서가 필요하면 매번 정렬하거나 트리를 직접 짜야 해요. 노드를 `{ key, left, right }` 객체로 만들면 위 Python 코드와 같은 모양이 돼요.
:::

## 스스로 확인해 봐요

::: check
위 트리(5, 3, 8, 1, 4, 9)에 6을 넣으면 어디에 붙을까요? 그림의 마지막 모양에서 직접 내려가 보세요.

5보다 크니 오른쪽 8로, 8보다 작으니 8의 왼쪽 빈자리에 붙어요. 높이는 2 그대로예요.
:::

::: check
BST를 중위 순회하면 왜 정렬된 순서가 나올까요? 내 말로 설명해 보세요.

어느 노드에서든 왼쪽 부분 트리는 모두 더 작고, 오른쪽은 모두 더 커요. 왼쪽을 다 내보낸 뒤 자기, 그다음 오른쪽을 내보내면 작은 것부터 나오죠. 이게 모든 노드에서 재귀로 성립해요.
:::

::: check
값이 10만 개 들어오는데 "지금까지 들어온 값 중 x 이상인 가장 작은 값"을 매번 물으면, Python에서 무엇을 쓸까요?

정렬된 리스트에서 `bisect_left` 함수로 찾기는 O(log N)이지만, `insort` 함수로 넣기는 뒤 칸을 밀어 O(N)이에요. 최악이면 10만 × 10만 ÷ 2 = 50억 칸을 옮겨요. 값을 모두 미리 알 수 있으면, 값을 정렬해 번호를 매긴 뒤 세그먼트 트리로 넣기와 찾기를 O(log N)씩 처리해요.
:::
