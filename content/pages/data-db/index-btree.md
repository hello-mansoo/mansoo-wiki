---
{
  "title": "인덱스와 B+트리",
  "titleEn": "Index · B+Tree",
  "summary": "키를 정렬해 넓고 낮은 트리로 묶어서, 표를 다 훑지 않고 몇 페이지만 읽고 행을 찾아요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["index","btree","database","performance"],
  "links": [
    {"to":"algorithms/binary-search","kind":"builds_on","reason":"정렬된 키에서 범위를 반씩 줄이는 생각을, 노드마다 여러 갈래로 넓힌 게 B+트리 탐색이에요."},
    {"to":"algorithms/tree-bst","kind":"contrasts","reason":"이진 탐색 트리는 노드마다 갈래가 2개라 깊어지지만, B+트리는 한 페이지에 키를 수백 개 담아 갈래를 넓히고 높이를 낮춰요."},
    {"to":"cs/memory-hierarchy","kind":"builds_on","reason":"디스크와 메모리는 페이지 단위로 읽고, 페이지 하나 읽는 비용이 비교 수백 번보다 커요. 그래서 '몇 페이지를 읽나'가 인덱스 설계의 기준이 돼요."},
    {"to":"algorithms/hash-table","kind":"contrasts","reason":"해시 인덱스는 같은 값 찾기만 빠르고 순서가 없어요. B+트리는 정렬돼 있어서 범위 검색과 ORDER BY에도 쓰여요."},
    {"to":"data-db/explain","kind":"then","reason":"인덱스를 만들었다고 꼭 쓰이지는 않아요. 실제로 쓰였는지는 실행 계획의 Index Scan이나 SEARCH 줄로 확인해요."},
    {"to":"data-db/keys","kind":"related","reason":"기본 키와 UNIQUE는 중복 검사를 위해 인덱스를 저절로 만들어요. InnoDB에서는 기본 키 인덱스가 곧 표의 저장 순서예요."}
  ],
  "sources": [
    {"title":"The Ubiquitous B-Tree (D. Comer), ACM Computing Surveys 11(2), 1979","url":"https://doi.org/10.1145/356770.356776","publisher":"ACM","kind":"paper","accessed":"2026-12-21"},
    {"title":"Organization and Maintenance of Large Ordered Indexes (R. Bayer, E. McCreight), Acta Informatica 1, 1972","url":"https://doi.org/10.1007/BF00288683","publisher":"Springer","kind":"paper","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Multicolumn Indexes","url":"https://www.postgresql.org/docs/current/indexes-multicolumn.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"PostgreSQL Documentation — Database Page Layout","url":"https://www.postgresql.org/docs/current/storage-page-layout.html","publisher":"PostgreSQL Global Development Group","kind":"official","accessed":"2026-12-21"},
    {"title":"MySQL 8.4 Reference Manual — Clustered and Secondary Indexes","url":"https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html","publisher":"Oracle","kind":"official","accessed":"2026-12-21"},
    {"title":"SQLite — Query Planning","url":"https://www.sqlite.org/queryplanner.html","publisher":"SQLite","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

열람 기록 10만 행에서 번호가 54321인 행 하나를 찾으려면 몇 페이지를 읽어야 할까요? 행이 아무 순서 없이 쌓여 있다면 **전부 읽어 봐야** 해요. 아래 실험에서 이 표는 541페이지였어요. 행 하나 때문에 541페이지를 읽는 셈이죠. 같은 질의가 인덱스를 만든 뒤에는 3페이지로 끝났어요.

## 이름부터 알고 가요

- **페이지(Page)**: 데이터베이스가 디스크와 메모리 사이에서 한 번에 옮기는 고정 크기 덩어리예요. PostgreSQL은 보통 8 kB예요.
- **인덱스(Index)**: 열 값(키)과 그 행의 위치를 정렬해 둔 보조 구조예요. 표와 따로 저장돼요.
- **B+트리(B+Tree)**: 노드 하나가 페이지 하나이고, 노드마다 키를 여러 개 담는 균형 트리예요. 실제 키와 행 위치는 맨 아래 **잎(Leaf)**에만 있어요. 위쪽 **내부 노드(Internal Node)**에는 "어느 쪽으로 내려갈지" 알려 주는 길잡이 키만 있어요. 잎끼리는 옆으로 이어져 있어서 범위를 차례로 읽을 수 있어요.
- **분할(Split)**: 노드가 넘치면 둘로 나누고 경계 키를 부모에 올리는 일이에요.
- **높이(Height)**: 뿌리에서 잎까지의 층 수예요. 찾기 한 번에 읽는 인덱스 페이지 수와 같아요.
- **복합 인덱스(Composite Index)**: 여러 열을 순서대로 묶은 인덱스예요. `(CATEGORY, DAY)`는 분류로 먼저, 같은 분류 안에서 날짜로 정렬돼요.
- **클러스터형 인덱스(Clustered Index)**: 표의 행 자체가 인덱스 순서로 저장된 거예요. MySQL의 기본 저장 엔진인 InnoDB는 기본 키가 클러스터형 인덱스이고, 보조 인덱스는 행 대신 기본 키 값을 담아요. PostgreSQL은 표(힙)와 인덱스를 따로 둬요.

두꺼운 국어사전을 떠올려 보세요. 책등의 "ㄱ ㄴ ㄷ" 표시로 몇 권째인지 고르고, 쪽 위의 머리말로 쪽을 고르고, 그 쪽에서 단어를 찾죠. 세 번 고르면 끝나요. 그게 높이 3인 B+트리예요.

## 처음엔 이렇게 생겼어요

손으로 따라갈 수 있게 **노드 하나에 키 3개까지만** 들어가는 작은 B+트리를 써요. 실제 데이터베이스는 한 페이지에 수백 개를 담아요. 처음에는 빈 잎 하나뿐이고, 키 10, 20, 30, …, 100을 차례로 넣어요.

규칙은 셋이에요.

1. 키는 정렬 순서를 지켜 알맞은 잎에 넣어요.
2. 잎의 키가 4개가 되면 반으로 나누고, 오른쪽 첫 키를 **복사해서** 부모에 올려요.
3. 내부 노드의 키가 4개가 되면 가운데 키를 **옮겨서** 부모에 올려요. 뿌리가 나뉘면 새 뿌리가 생겨요.

## 한 칸씩 따라가 봐요

넣을 때는 **잎까지 내려가 키를 넣고, 넘치면 나눠서 위로 올려요.** 찾을 때는 **뿌리에서 길잡이 키와 비교하며 한 갈래로만 내려가요.**

::: sketch
```json
{"caption": "키 3개짜리 B+트리: 10~100을 넣으며 나뉘고 위로 자란 뒤, 70을 찾아 세 노드만 읽어요", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "10, 20, 30", "add": [{"id": "n0", "type": "box", "x": 250, "y": 246, "w": 140, "h": 40, "label": "10 · 20 · 30", "size": 20}, {"id": "h", "type": "text", "x": 16, "y": 24, "label": "높이 1", "tone": "blue", "size": 20}], "note": "빈 잎 하나에 10, 20, 30을 넣었어요. 키는 정렬된 채로 들어가고, 이 잎은 **꽉 찼어요**(키 3개까지).", "guess": {"ask": "40을 넣으면 어떻게 될까요?", "choices": ["잎에 그냥 들어가요", "잎이 둘로 나뉘어요"], "answer": ["잎이 둘로 나뉘어요"]}}, {"title": "+40", "add": [{"id": "n0", "type": "box", "x": 207, "y": 246, "w": 102, "h": 40, "label": "10 · 20", "size": 20}, {"id": "n1", "type": "box", "x": 331, "y": 246, "w": 102, "h": 40, "label": "30 · 40", "size": 20}, {"id": "n2", "type": "box", "x": 288, "y": 146, "w": 64, "h": 40, "label": "30", "tone": "blue", "size": 20}, {"id": "en2n0", "type": "line", "x": 304, "y": 186, "x2": 258, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 336, "y": 186, "x2": 382, "y2": 246, "tone": "gray"}, {"id": "h", "type": "text", "x": 16, "y": 24, "label": "높이 2", "tone": "blue", "size": 20}], "note": "잎이 넘쳐 둘로 나뉘고, 오른쪽 첫 키 **30을 복사해** 새 뿌리에 올렸어요. 뿌리의 30은 '30 미만은 왼쪽, 30 이상은 오른쪽'이라는 길잡이예요."}, {"title": "+50 … +90", "add": [{"id": "n0", "type": "box", "x": 64, "y": 246, "w": 102, "h": 40, "label": "10 · 20", "size": 20}, {"id": "n1", "type": "box", "x": 188, "y": 246, "w": 102, "h": 40, "label": "30 · 40", "size": 20}, {"id": "n3", "type": "box", "x": 312, "y": 246, "w": 102, "h": 40, "label": "50 · 60", "size": 20}, {"id": "n4", "type": "box", "x": 436, "y": 246, "w": 140, "h": 40, "label": "70 · 80 · 90", "tone": "blue", "size": 20}, {"id": "n2", "type": "box", "x": 250, "y": 146, "w": 140, "h": 40, "label": "30 · 50 · 70", "tone": "blue", "size": 20}, {"id": "en2n0", "type": "line", "x": 268, "y": 186, "x2": 115, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 302, "y": 186, "x2": 239, "y2": 246, "tone": "gray"}, {"id": "en2n3", "type": "line", "x": 338, "y": 186, "x2": 363, "y2": 246, "tone": "gray"}, {"id": "en2n4", "type": "line", "x": 372, "y": 186, "x2": 506, "y2": 246, "tone": "gray"}], "note": "60과 80에서 잎이 또 나뉘어 50, 70이 뿌리에 더해졌어요. 높이는 2 그대로예요. 이제 **뿌리도 마지막 잎도 꽉 찼어요**.", "guess": {"ask": "100을 넣으면 높이는 몇이 될까요?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "+100", "add": [{"id": "n0", "type": "box", "x": 21, "y": 246, "w": 102, "h": 40, "label": "10 · 20", "size": 20}, {"id": "n1", "type": "box", "x": 145, "y": 246, "w": 102, "h": 40, "label": "30 · 40", "size": 20}, {"id": "n3", "type": "box", "x": 269, "y": 246, "w": 102, "h": 40, "label": "50 · 60", "size": 20}, {"id": "n4", "type": "box", "x": 393, "y": 246, "w": 102, "h": 40, "label": "70 · 80", "size": 20}, {"id": "n5", "type": "box", "x": 517, "y": 246, "w": 102, "h": 40, "label": "90 · 100", "size": 20}, {"id": "n2", "type": "box", "x": 231, "y": 146, "w": 178, "h": 40, "label": "30 · 50 · 70 · 90", "tone": "red", "size": 20}, {"id": "en2n0", "type": "line", "x": 249, "y": 186, "x2": 72, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 284, "y": 186, "x2": 196, "y2": 246, "tone": "gray"}, {"id": "en2n3", "type": "line", "x": 320, "y": 186, "x2": 320, "y2": 246, "tone": "gray"}, {"id": "en2n4", "type": "line", "x": 356, "y": 186, "x2": 444, "y2": 246, "tone": "gray"}, {"id": "en2n5", "type": "line", "x": 391, "y": 186, "x2": 568, "y2": 246, "tone": "gray"}], "note": "마지막 잎이 [70 · 80]과 [90 · 100]으로 나뉘고 90이 올라갔어요. 그러자 **뿌리에 키가 4개**가 되어 뿌리도 넘쳤어요.", "guess": {"ask": "넘친 뿌리에서 위로 올라갈 키는?", "choices": ["30", "50", "70", "90"], "answer": ["70"]}}, {"title": "뿌리 분할", "remove": ["en2n4", "en2n5"], "add": [{"id": "n2", "type": "box", "x": 145, "y": 146, "w": 102, "h": 40, "label": "30 · 50", "size": 20}, {"id": "n6", "type": "box", "x": 474, "y": 146, "w": 64, "h": 40, "label": "90", "size": 20}, {"id": "n7", "type": "box", "x": 310, "y": 46, "w": 64, "h": 40, "label": "70", "tone": "blue", "size": 20}, {"id": "en7n2", "type": "line", "x": 326, "y": 86, "x2": 196, "y2": 146, "tone": "gray"}, {"id": "en2n0", "type": "line", "x": 162, "y": 186, "x2": 72, "y2": 246, "tone": "gray"}, {"id": "en2n1", "type": "line", "x": 196, "y": 186, "x2": 196, "y2": 246, "tone": "gray"}, {"id": "en2n3", "type": "line", "x": 230, "y": 186, "x2": 320, "y2": 246, "tone": "gray"}, {"id": "en7n6", "type": "line", "x": 358, "y": 86, "x2": 506, "y2": 146, "tone": "gray"}, {"id": "en6n4", "type": "line", "x": 490, "y": 186, "x2": 444, "y2": 246, "tone": "gray"}, {"id": "en6n5", "type": "line", "x": 522, "y": 186, "x2": 568, "y2": 246, "tone": "gray"}, {"id": "h", "type": "text", "x": 16, "y": 24, "label": "높이 3", "tone": "blue", "size": 20}], "note": "가운데 키 **70이 새 뿌리로 옮겨 갔어요**(길잡이는 복사하지 않고 옮겨요). 새 층은 뿌리가 나뉠 때만 생겨서 모든 잎의 깊이가 늘 같아요.", "guess": {"ask": "70을 찾을 때 읽는 노드는 몇 개일까요?", "choices": ["1개", "3개", "6개", "10개"], "answer": ["3개"]}}, {"title": "70 찾기 1/3", "add": [{"id": "n7", "type": "box", "x": 310, "y": 46, "w": 64, "h": 40, "label": "70", "tone": "red", "size": 20}, {"id": "m", "type": "text", "x": 16, "y": 318, "label": "70 ≥ 70 → 오른쪽", "tone": "red", "size": 20}], "note": "70을 찾아요. 뿌리 [70]에서 **70 ≥ 70**이니 오른쪽 자식으로 내려가요.", "guess": {"ask": "다음에 읽을 노드는?", "choices": ["[30 · 50]", "[90]"], "answer": ["[90]"]}}, {"title": "70 찾기 2/3", "add": [{"id": "n6", "type": "box", "x": 474, "y": 146, "w": 64, "h": 40, "label": "90", "tone": "red", "size": 20}, {"id": "n7", "type": "box", "x": 310, "y": 46, "w": 64, "h": 40, "label": "70", "tone": "blue", "size": 20}, {"id": "en7n6", "type": "line", "x": 358, "y": 86, "x2": 506, "y2": 146, "tone": "blue"}, {"id": "m", "type": "text", "x": 16, "y": 318, "label": "70 < 90 → 왼쪽", "tone": "red", "size": 20}], "note": "[90]에서 **70 < 90**이니 왼쪽으로 내려가요. 다른 가지는 읽지 않아요.", "guess": {"ask": "70은 어느 잎에 있을까요?", "choices": ["[50 · 60]", "[70 · 80]", "[90 · 100]"], "answer": ["[70 · 80]"]}}, {"title": "70 찾기 3/3", "add": [{"id": "n4", "type": "box", "x": 393, "y": 246, "w": 102, "h": 40, "label": "70 · 80", "tone": "red", "size": 20}, {"id": "n6", "type": "box", "x": 474, "y": 146, "w": 64, "h": 40, "label": "90", "tone": "blue", "size": 20}, {"id": "en6n4", "type": "line", "x": 490, "y": 186, "x2": 444, "y2": 246, "tone": "blue"}, {"id": "m", "type": "text", "x": 16, "y": 318, "label": "잎 [70 · 80]에서 70 찾음", "tone": "red", "size": 20}], "note": "잎 [70 · 80]에서 70을 찾았어요. **노드 3개**만 읽었어요. 읽는 노드 수는 늘 높이와 같아요."}]}
```
:::

빨간 노드는 지금 넘쳤거나 지금 읽는 노드예요. 파란 노드와 파란 선은 방금 바뀐 곳이나 찾기에서 지나온 길이에요. 잎은 늘 맨 아래 줄에 있고, 트리는 위로 자라요.

그림의 규칙을 그대로 옮긴 코드예요. 그림을 만든 스크립트도 같은 함수를 써요.

```python
MAX = 3  # 노드 하나에 넣을 수 있는 키 수


class Node:
    def __init__(self, leaf):
        self.leaf, self.keys, self.kids = leaf, [], []


def insert(node, key):
    """키를 넣고, 이 노드가 넘쳐서 나뉘면 (위로 올릴 키, 새 오른쪽 노드)를 돌려줘요."""
    if node.leaf:
        node.keys = sorted(node.keys + [key])
    else:
        i = sum(k <= key for k in node.keys)       # 내려갈 자식 고르기
        split = insert(node.kids[i], key)
        if split:
            node.keys.insert(i, split[0])
            node.kids.insert(i + 1, split[1])
    if len(node.keys) <= MAX:
        return None
    mid = len(node.keys) // 2
    right = Node(node.leaf)
    if node.leaf:                                  # 잎: 오른쪽 첫 키를 '복사'해서 올려요
        right.keys, node.keys = node.keys[mid:], node.keys[:mid]
        return right.keys[0], right
    up = node.keys[mid]                            # 길잡이: 가운데 키를 '옮겨서' 올려요
    right.keys, right.kids = node.keys[mid + 1:], node.kids[mid + 1:]
    node.keys, node.kids = node.keys[:mid], node.kids[:mid + 1]
    return up, right


root = Node(True)
for key in range(10, 101, 10):
    split = insert(root, key)
    if split:                                      # 뿌리가 나뉘면 새 뿌리 → 높이 +1
        new = Node(False)
        new.keys, new.kids = [split[0]], [root, split[1]]
        root = new


def show(node, depth=0):
    print("  " * depth + ("잎" if node.leaf else "길잡이"), node.keys)
    for kid in node.kids:
        show(kid, depth + 1)


show(root)
node, path = root, []
while True:                                        # 70 찾기: 뿌리에서 잎까지 내려가요
    path.append(node.keys)
    if node.leaf:
        break
    node = node.kids[sum(k <= 70 for k in node.keys)]
print("70 찾기:", 70 in node.keys, "| 거쳐 간 노드:", path)
```

실행 결과

```text
길잡이 [70]
  길잡이 [30, 50]
    잎 [10, 20]
    잎 [30, 40]
    잎 [50, 60]
  길잡이 [90]
    잎 [70, 80]
    잎 [90, 100]
70 찾기: True | 거쳐 간 노드: [[70], [90], [70, 80]]
```

## 왜 이렇게 돼요?

1. 페이지 하나를 읽는 비용이 그 안의 키 수백 개를 비교하는 비용보다 훨씬 커요. 그래서 노드 하나를 페이지 하나로 만들고 키를 꽉 채워요.
2. 노드마다 갈래가 수백 개면, 높이 3만으로도 수백 × 수백 × 수백 개의 키를 담아요. 찾기 비용은 높이(읽는 페이지 수)라서, 데이터가 커져도 아주 천천히 늘어요.
3. 새 층은 **뿌리가 나뉠 때만** 생기고, 그때 모든 잎이 함께 한 층 내려가요. 그래서 모든 잎의 깊이가 늘 같고(균형), 가장 나쁜 찾기도 높이만큼이에요.
4. 잎에 키가 정렬돼 이어져 있어서, `BETWEEN`이나 `ORDER BY`도 시작 잎을 찾은 뒤 옆으로 읽기만 하면 돼요.

::: why
인덱스의 이득은 "비교 횟수"가 아니라 "읽는 페이지 수"를 줄이는 데서 나와요.
:::

실제 데이터베이스에서도 그런지 볼까요? PostgreSQL 17에 10만 행 표를 만들고, 같은 질의를 인덱스 전후로 실행해 읽은 페이지 수(Buffers)를 봤어요.

```sql
CREATE TABLE LOGS (LOG_ID integer, ARTICLE_ID integer, STAY integer);
INSERT INTO LOGS SELECT g, g % 1000, g % 300 FROM generate_series(1, 100000) AS g;
VACUUM ANALYZE LOGS;
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF, TIMING OFF, SUMMARY OFF)
SELECT * FROM LOGS WHERE LOG_ID = 54321;
CREATE INDEX LOGS_LOG_ID ON LOGS (LOG_ID);
EXPLAIN (ANALYZE, BUFFERS, COSTS OFF, TIMING OFF, SUMMARY OFF)
SELECT * FROM LOGS WHERE LOG_ID = 54321;
```

실행 결과 (PostgreSQL 17, 머리줄과 Planning 줄은 줄였어요)

```text
 Seq Scan on logs (actual rows=1 loops=1)
   Filter: (log_id = 54321)
   Rows Removed by Filter: 99999
   Buffers: shared hit=541
 Index Scan using logs_log_id on logs (actual rows=1 loops=1)
   Index Cond: (log_id = 54321)
   Buffers: shared hit=1 read=2
```

인덱스 없이 541페이지, 인덱스로 3페이지예요. `pageinspect` 확장의 `bt_metap`으로 본 이 인덱스의 뿌리 층 번호는 1이었어요. 뿌리와 잎 두 층에 표 페이지 하나를 더해 3페이지예요.

## 이럴 땐 조심해요

**복합 인덱스는 왼쪽 열부터 써요.** `(CATEGORY, DAY)` 인덱스는 분류로 먼저 정렬돼 있어서, 날짜만으로는 시작 위치를 찾을 수 없어요. SQLite의 실행 계획이에요.

```sql
CREATE TABLE V (LOG_ID INTEGER PRIMARY KEY, CATEGORY TEXT, DAY INTEGER, STAY INTEGER);
CREATE INDEX V_CAT_DAY ON V (CATEGORY, DAY);
EXPLAIN QUERY PLAN SELECT STAY FROM V WHERE CATEGORY = 'account' AND DAY = 3;
EXPLAIN QUERY PLAN SELECT STAY FROM V WHERE DAY = 3;
EXPLAIN QUERY PLAN SELECT DAY FROM V WHERE CATEGORY = 'account';
EXPLAIN QUERY PLAN SELECT STAY FROM V WHERE substr(CATEGORY, 1, 3) = 'acc';
```

실행 결과 (sqlite3)

```text
QUERY PLAN
`--SEARCH V USING INDEX V_CAT_DAY (CATEGORY=? AND DAY=?)
QUERY PLAN
`--SCAN V
QUERY PLAN
`--SEARCH V USING COVERING INDEX V_CAT_DAY (CATEGORY=?)
QUERY PLAN
`--SCAN V
```

- `SCAN`은 표 전체를 훑는다는 뜻이고, `SEARCH`는 인덱스로 시작 위치를 찾아간다는 뜻이에요.
- 셋째 줄은 필요한 열(DAY)이 인덱스에 다 있어서 표를 아예 읽지 않는 **커버링 인덱스(Covering Index)**예요.
- 넷째 줄처럼 열에 함수를 씌우면 정렬 순서를 쓸 수 없어 전체를 훑어요.
- PostgreSQL 18 문서는 앞 열 조건이 없을 때도 인덱스를 쓰는 skip scan을 설명하지만, 17 문서에는 없어요.

**쓰기는 비싸져요.** 행을 넣거나 키를 바꿀 때마다 그 표의 모든 인덱스도 고쳐야 하고, 분할도 일어나요. 인덱스가 많을수록 쓰기가 느려지고 공간을 차지해요. 위 실험에서 인덱스 하나가 276페이지였어요(표는 541페이지).

**많이 고르는 조건에는 안 쓰일 수 있어요.** 표의 절반을 고르는 조건이라면, 인덱스로 한 행씩 표를 오가는 것보다 그냥 다 읽는 편이 빨라요. 플래너가 인덱스를 안 쓰는 게 정상일 때가 있어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**정렬된 배열 + 이진 탐색**

찾기는 빨라요. 하지만 가운데에 하나 넣으려면 뒤의 원소를 전부 한 칸씩 밀어야 해요. 원소가 N개면 N에 비례해 느려져요.
:::
::: col
**B+트리**

찾기는 높이만큼 페이지를 읽어요. 넣기는 잎 하나를 고치고, 넘칠 때만 나눠요. 범위는 시작 잎부터 옆으로 읽어요.
:::
::::

B+트리는 정렬을 **잎 단위로 나눠서** 지켜요. 그래서 넣을 때 고치는 범위가 잎 하나, 가끔 그 위 몇 개로 줄어들어요. 해시 인덱스는 같은 값 찾기에는 빠르지만 순서가 없어서 범위 검색과 정렬에는 못 써요.

::: fold
**JavaScript를 안다면**

정렬된 배열에 `splice`로 끼워 넣으면 뒤의 원소가 모두 밀려요. 왼쪽 칸의 "정렬된 배열"이 바로 이 경우예요. `Map`과 `Set`은 해시 기반이라 값 하나 찾기는 빠르지만 "20 이상 50 미만" 같은 범위를 정렬 순서로 꺼내 주지는 않아요. 해시 인덱스와 같은 한계예요.
:::

## 스스로 확인해 봐요

::: check
그림의 마지막 트리에 110을 넣으면 어떤 모양이 될까요? 분할이 일어날까요?

110은 오른쪽 아래 잎 [90, 100]에 들어가 [90, 100, 110]이 돼요. 키가 3개라 넘치지 않으니 분할이 없고, 높이도 3 그대로예요. 위 코드의 `range(10, 101, 10)` 뒤에 110을 더해 돌려 보면 확인할 수 있어요.
:::

::: check
노드 하나에 키가 300개 들어간다면, 높이 3인 B+트리는 대략 몇 개의 키를 담을까요? 찾기에 몇 페이지를 읽을까요?

갈래가 약 300개씩이니 잎은 300 × 300 = 9만 개, 잎마다 300개면 약 2,700만 개예요. 찾기는 높이만큼 3페이지이고, 행을 읽으려면 표 페이지 하나를 더 읽어요.
:::

::: check
`(CATEGORY, DAY)` 인덱스가 `WHERE DAY = 3`에 쓰이지 않는 이유를 정렬 순서로 설명해 보세요.

인덱스는 분류로 먼저 정렬되고, 같은 분류 안에서만 날짜순이에요. DAY가 3인 행은 분류마다 흩어져 있어서, 한곳에서 시작해 이어 읽을 수 없어요.
:::
