---
{
  "title": "유니온 파인드",
  "titleEn": "Union-Find · Disjoint Set Union (DSU)",
  "summary": "그룹마다 대표를 하나 두고, 합치기와 같은 그룹인지 확인을 거의 O(1)에 해요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["union-find","dsu","tree"],
  "links": [
    {"to":"algorithms/hash-table","kind":"builds_on","reason":"원소가 단어면 parent를 dict로 두고, 단어 하나의 부모를 평균 O(1)에 읽고 고쳐요."},
    {"to":"algorithms/recursion-call-stack","kind":"builds_on","reason":"재귀 find는 뿌리까지의 높이만큼 프레임을 쌓아요. 그래서 나무가 한 줄로 길어지면 약 1,000칸에서 RecursionError가 나요."},
    {"to":"algorithms/bfs","kind":"contrasts","reason":"관계가 처음에 다 주어지면 BFS로 연결된 덩어리마다 번호를 매겨도 같은 그룹을 얻어요. 관계와 질문이 섞여 들어오면 유니온 파인드가 맞아요."},
    {"to":"algorithms/mst","kind":"then","reason":"크루스칼은 싼 간선부터 보면서 두 끝이 이미 같은 그룹이면(find가 같으면) 사이클이라 버려요. 그 판정이 유니온 파인드예요."},
    {"to":"algorithms/boj-1717","kind":"applies","reason":"합치기와 '같은 집합인가' 질문이 섞여 최대 10만 번 들어와서, 연산마다 거의 O(1)인 유니온 파인드가 필요해요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., Ch. 19 Data Structures for Disjoint Sets (§19.3 Disjoint-set forests, §19.4 Analysis of union by rank with path compression)","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Competitive Programmer's Handbook, §15.2 Union-find structure","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"x와 y가 비슷하고, y와 z가 비슷하면 x와 z도 비슷하다." 이런 관계가 20만 개 쏟아질 때, 두 단어가 같은 무리인지 어떻게 바로 알까요?

비슷한 단어를 같은 단어로 치고 두 글을 견준다고 해 봐요. 글마다 단어가 최대 10만 개이고, "이 두 단어는 비슷해요"라는 관계가 최대 20만 개예요. 물결표(~)를 "비슷해요"로 읽으면, x~y이고 y~z면 x~z예요. 필요한 일은 두 가지예요. 관계가 오면 두 무리를 **합치기**, 비교할 때 **같은 무리인지 확인하기**. 둘 다 거의 한 번에 끝나야 해요.

1. **무리마다 단어 목록을 들고 있으면** "hi는 어느 무리?"를 알려고 목록을 뒤져야 하고, 합칠 때 목록을 통째로 옮겨야 해요.
2. **단어마다 대표 이름을 직접 적으면** 확인은 빠르지만, 합칠 때 한쪽 무리 단어 전부의 대표를 고쳐 써야 해요.
3. **"바로 위 한 명"만 적으면** 대표는 위로 끝까지 따라가면 나오고, 합칠 때는 한쪽 대표의 위만 다른 대표로 바꾸면 끝이에요. 이게 유니온 파인드예요.

## 이름부터 알고 가요

- **서로소 집합(Disjoint Set)**: 서로 겹치지 않는 무리들. 한 원소는 한 무리에만 속해요.
- **유니온 파인드(Union-Find, Disjoint Set Union, DSU)**: 서로소 집합을 합치기(union)와 대표 찾기(find) 두 연산으로 관리하는 자료구조.
- **부모(parent)**: 원소마다 적은 "바로 위 원소". 자기 자신이 부모면 꼭대기예요. 무리 하나는 꼭대기를 뿌리로 하는 나무(tree)예요.
- **대표(Representative) = 뿌리(Root)**: 나무 꼭대기 원소. 부모와 다를 수 있어요(hi → hello → my면 hi의 부모는 hello, 대표는 my).
- **find(x)**: x에서 부모를 따라 올라가 대표를 돌려주는 연산. 비용은 올라간 높이예요.
- **union(x, y)**: 두 원소의 대표를 find로 찾아서, 다르면 한쪽 대표를 다른 대표 밑에 붙이는 연산.
- **rank로 합치기(Union by Rank)**: 대표마다 나무 높이의 상한(rank)을 적어 두고, 낮은 나무를 높은 나무 밑에 붙이는 기법.
- **경로 압축(Path Compression)**: find가 지나온 원소들의 부모를 대표로 바로 고쳐서, 다음 find를 한 번에 끝내는 기법.

회사 조직도를 떠올려 보세요. 사원마다 직속 상사 한 명만 적어 두면, 위로 따라 올라가 대표이사가 같은지로 같은 회사인지 알 수 있어요. 두 회사가 합치면 한쪽 대표이사 위에 다른 대표이사를 적으면 끝이에요.

## 처음엔 이렇게 생겼어요

A의 글은 `hello my name is mina`, B의 글은 `hi mina is my name`이에요. 관계는 hello~hi, my~mina, my~name, name~is 네 줄이에요.

| 단어 | hello | my | name | is | mina | hi |
|---|---|---|---|---|---|---|
| 부모 | hello | my | name | is | mina | hi |
| rank | 0 | 0 | 0 | 0 | 0 | 0 |

단어 6개가 모두 자기 자신이 부모예요. 나무 6그루, 무리 6개에서 시작해요.

## 한 칸씩 따라가 봐요

규칙은 이래요. **관계마다 두 대표를 find로 찾고, 다르면 rank가 낮은 대표를 높은 대표 밑에 붙여요. rank가 같으면 두 번째 대표를 첫 번째 밑에 붙이고 첫 번째의 rank를 1 올려요.**

::: sketch
```json
{"caption": "단어 여섯 개를 rank로 합치고 경로를 압축하기", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "note": "단어 6개가 모두 혼자인 무리예요. 자기 자신이 부모이고, rank는 모두 0이에요. 관계 hello~hi가 들어와요.", "add": [{"id": "whello", "type": "circle", "x": 476, "y": 92, "r": 36, "label": "hello"}, {"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my"}, {"id": "wname", "type": "circle", "x": 164, "y": 92, "r": 36, "label": "name"}, {"id": "wis", "type": "circle", "x": 372, "y": 92, "r": 36, "label": "is"}, {"id": "wmina", "type": "circle", "x": 60, "y": 92, "r": 36, "label": "mina"}, {"id": "whi", "type": "circle", "x": 580, "y": 92, "r": 36, "label": "hi"}, {"id": "rhello", "type": "text", "x": 448, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rname", "type": "text", "x": 136, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "ris", "type": "text", "x": 344, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rmina", "type": "text", "x": 32, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}, {"id": "rhi", "type": "text", "x": 552, "y": 40, "size": 18, "tone": "mute", "label": "rank 0"}], "guess": {"ask": "hello~hi: 누가 누구 밑으로 갈까요?", "choices": ["hi → hello", "hello → hi"], "answer": ["hi → hello"]}}, {"title": "hello~hi", "note": "hello~hi. find(hello) = hello, find(hi) = hi. rank가 같아서 두 번째 대표(**hi**)를 첫 번째 대표 hello 밑에 붙이고, hello의 rank를 **1**로 올려요. 무리 5개.", "add": [{"id": "whi", "type": "circle", "x": 580, "y": 212, "r": 36, "label": "hi", "tone": "red"}, {"id": "rhello", "type": "text", "x": 448, "y": 40, "size": 18, "tone": "red", "label": "rank 1"}, {"id": "phi", "type": "arrow", "x": 556, "y": 185, "x2": 501, "y2": 121, "tone": "red"}], "remove": ["rhi"], "guess": {"ask": "다음 관계 my~mina: 누가 누구 밑으로 갈까요?", "choices": ["mina → my", "my → mina"], "answer": ["mina → my"]}}, {"title": "my~mina", "note": "my~mina. find(my) = my, find(mina) = mina. rank가 같아서 두 번째 대표(**mina**)를 첫 번째 대표 my 밑에 붙이고, my의 rank를 **1**로 올려요. 무리 4개.", "add": [{"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina", "tone": "red"}, {"id": "whi", "type": "circle", "x": 580, "y": 212, "r": 36, "label": "hi"}, {"id": "rhello", "type": "text", "x": 448, "y": 40, "size": 18, "tone": "mute", "label": "rank 1"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "red", "label": "rank 1"}, {"id": "pmina", "type": "arrow", "x": 91, "y": 194, "x2": 235, "y2": 111, "tone": "red"}, {"id": "phi", "type": "arrow", "x": 556, "y": 185, "x2": 501, "y2": 121}], "remove": ["rmina"], "guess": {"ask": "다음 관계 my~name: 누가 누구 밑으로 갈까요?", "choices": ["name → my", "my → name"], "answer": ["name → my"]}}, {"title": "my~name", "note": "my~name. find(my) = my, find(name) = name. rank가 낮은 대표(**name**)를 높은 my 밑에 붙여요. 높은 나무의 높이는 그대로라 rank도 그대로예요. 무리 3개.", "add": [{"id": "wname", "type": "circle", "x": 164, "y": 212, "r": 36, "label": "name", "tone": "red"}, {"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "mute", "label": "rank 1"}, {"id": "pname", "type": "arrow", "x": 188, "y": 185, "x2": 243, "y2": 121, "tone": "red"}, {"id": "pmina", "type": "arrow", "x": 91, "y": 194, "x2": 235, "y2": 111}], "remove": ["rname"], "guess": {"ask": "다음 관계 name~is에서 is는 누구 밑으로 갈까요?", "choices": ["name", "my"], "answer": ["my"]}}, {"title": "name~is", "note": "name~is. find(name) = my, find(is) = is. name의 대표는 자기 자신이 아니라 위에 있는 대표(my)예요. rank가 낮은 대표(**is**)를 높은 my 밑에 붙여요. 높은 나무의 높이는 그대로라 rank도 그대로예요. 무리 2개.", "add": [{"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my", "tone": "blue"}, {"id": "wname", "type": "circle", "x": 164, "y": 212, "r": 36, "label": "name", "tone": "blue"}, {"id": "wis", "type": "circle", "x": 372, "y": 212, "r": 36, "label": "is", "tone": "red"}, {"id": "pname", "type": "arrow", "x": 188, "y": 185, "x2": 243, "y2": 121}, {"id": "pis", "type": "arrow", "x": 348, "y": 185, "x2": 293, "y2": 121, "tone": "red"}], "remove": ["ris"], "guess": {"ask": "같은 자리 두 단어의 대표가 같은 쌍은 몇 개일까요?", "choices": ["3", "4", "5"], "answer": ["5"]}}, {"title": "점수 세기", "note": "A와 B의 같은 자리 단어끼리 find를 비교해요. hello/hi는 둘 다 hello, 나머지 네 쌍은 모두 my라서 점수는 **5**예요.", "add": [{"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my"}, {"id": "wname", "type": "circle", "x": 164, "y": 212, "r": 36, "label": "name"}, {"id": "wis", "type": "circle", "x": 372, "y": 212, "r": 36, "label": "is"}, {"id": "pis", "type": "arrow", "x": 348, "y": 185, "x2": 293, "y2": 121}, {"id": "score", "type": "text", "x": 40, "y": 332, "size": 22, "tone": "blue", "label": "같은 자리 5쌍 중 대표가 같은 쌍 5개 → 점수 5"}], "guess": {"ask": "덤: mina~hi가 오면 누가 누구 밑으로 갈까요?", "choices": ["hello → my", "my → hello"], "answer": ["hello → my"]}}, {"title": "mina~hi", "note": "덤으로 관계 하나 더: mina~hi. find(mina) = my, find(hi) = hello. mina의 대표는 자기 자신이 아니라 위에 있는 대표(my)예요. rank가 같아서 두 번째 대표(**hello**)를 첫 번째 대표 my 밑에 붙이고, my의 rank를 **2**로 올려요. 무리 1개.", "add": [{"id": "whello", "type": "circle", "x": 476, "y": 212, "r": 36, "label": "hello", "tone": "red"}, {"id": "wmy", "type": "circle", "x": 268, "y": 92, "r": 36, "label": "my", "tone": "blue"}, {"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina", "tone": "blue"}, {"id": "whi", "type": "circle", "x": 580, "y": 332, "r": 36, "label": "hi"}, {"id": "phello", "type": "arrow", "x": 445, "y": 194, "x2": 301, "y2": 111, "tone": "red"}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "red", "label": "rank 2"}, {"id": "phi", "type": "arrow", "x": 556, "y": 305, "x2": 501, "y2": 241}], "remove": ["rhello", "score"], "guess": {"ask": "find(hi) 호출 뒤에 hi의 부모는 누가 될까요?", "choices": ["hello", "my"], "answer": ["my"]}}, {"title": "find(hi): 경로 압축", "note": "find(hi)는 hi → hello → my로 올라가요. 돌아오는 길에 hi의 부모를 hello에서 대표 **my**로 바로 고쳐요(경로 압축). 다음 find(hi)는 한 칸이면 끝나요.", "add": [{"id": "whello", "type": "circle", "x": 476, "y": 212, "r": 36, "label": "hello"}, {"id": "wmina", "type": "circle", "x": 60, "y": 212, "r": 36, "label": "mina"}, {"id": "whi", "type": "circle", "x": 268, "y": 212, "r": 36, "label": "hi", "tone": "blue"}, {"id": "phello", "type": "arrow", "x": 445, "y": 194, "x2": 301, "y2": 111}, {"id": "rmy", "type": "text", "x": 240, "y": 40, "size": 18, "tone": "mute", "label": "rank 2"}, {"id": "phi", "type": "arrow", "x": 268, "y": 176, "x2": 268, "y2": 130, "tone": "blue"}]}]}
```
:::

화살표는 "내 부모는 저기"라는 뜻이고, 위에 rank가 적힌 원이 대표예요. 빨간색은 방금 붙인 것, 파란색은 find가 지나간 길이에요. 마지막 두 그림은 덤으로 관계 하나를 더 넣어 경로 압축을 보여 줘요.

이 규칙대로 쓴 find와 union을 그대로 돌리면 그림과 같은 결과가 나와요.

```python
from collections import defaultdict

def find(parent, word):
    if parent[word] != word:
        parent[word] = find(parent, parent[word])   # 경로 압축
    return parent[word]

def union(parent, rank, word1, word2):
    root1 = find(parent, word1)
    root2 = find(parent, word2)
    if root1 != root2:
        if rank[root1] < rank[root2]:
            parent[root1] = root2
        elif rank[root1] > rank[root2]:
            parent[root2] = root1
        else:                                       # 높이가 같으면
            parent[root2] = root1                   # 두 번째를 첫 번째 밑에
            rank[root1] += 1

A = "hello my name is mina".split()
B = "hi mina is my name".split()
parent = {w: w for w in A + B}                      # 모두 혼자인 무리
rank = defaultdict(int)
for w1, w2 in [("hello", "hi"), ("my", "mina"), ("my", "name"), ("name", "is")]:
    union(parent, rank, w1, w2)

print({w: p for w, p in parent.items() if w != p})  # 대표가 아닌 단어 → 부모
print("점수:", sum(find(parent, a) == find(parent, b) for a, b in zip(A, B)))
```

실행 결과

```text
{'name': 'my', 'is': 'my', 'mina': 'my', 'hi': 'hello'}
점수: 5
```

## 왜 이렇게 돼요?

**왜 대표끼리 이어요?** 대표가 아닌 단어의 화살표를 고치면 원래 길이 지워져요. 예를 들어 name의 부모를 is로 바꾸면 name이 my 무리에서 떨어져 나가요. 대표는 위로 가는 길이 원래 없어서 바꿔도 안전해요.

**왜 낮은 나무를 밑에 붙여요?** find 비용은 올라간 높이예요. 대표 X를 대표 Y 밑에 붙이면 X 나무의 원소가 모두 한 칸씩 멀어져요. 그래서 낮은 나무를 밑에 붙여야 손해가 적고, rank는 그 판단을 위한 "내 나무 높이 상한" 메모예요.

**왜 rank를 쓰면 높이가 log₂N 이하예요?** 짧은 추론 사슬이에요. N은 원소 수, 2ʳ은 2를 r번 곱한 수, log₂N은 N을 반으로 몇 번 자르면 1이 되는지예요.

1. rank r인 대표의 나무에는 원소가 최소 2ʳ개 있어요.
2. 처음엔 rank 0, 원소 1개 = 2⁰개라서 맞아요.
3. rank가 다른 두 나무를 합치면 큰 rank는 그대로고 원소만 늘어서 여전히 맞아요.
4. rank는 **같은** rank r 나무 둘을 합칠 때만 r + 1이 돼요. 두 나무가 각각 2ʳ개 이상이니 합치면 2ʳ⁺¹개 이상이에요.
5. 높이는 rank를 넘지 않아요. 그래서 2^높이 ≤ 2^rank ≤ N, 곧 **높이 ≤ log₂N**이에요. 단어 10만 개면 높이 16 이하예요.

이 상한은 실제로 닿아요. 원소 2ᵏ개를 늘 높이가 같은 나무끼리만 합치면 높이가 정확히 k가 돼요(원소 65,536개로 돌려 보니 높이 16이었어요). 여기에 경로 압축까지 더하면 연산 한 번의 평균 비용은 역 아커만 함수 α(N) 수준으로, 현실의 N에서는 상수예요(CLRS §19.4). 그래서 "거의 O(1)", 곧 연산 한 번이 거의 일정한 시간에 끝나요.

::: why
대표끼리만 잇고, 낮은 나무를 밑에 붙이고, 지나간 길은 대표로 바로 이어요. 이 세 가지가 나무를 늘 낮게 유지해서 find가 빨라요.
:::

## 이럴 땐 조심해요

**긴 사슬 + 재귀 find.** 관계가 `w1 w0`, `w2 w1`, `w3 w2`처럼 줄마다 새 단어가 앞에 오면, rank 없이 "두 번째를 첫 번째 밑에"만 하는 코드는 지금까지의 나무 전체를 새 단어 밑으로 내려요. 나무가 한 줄이 되고, 재귀 find는 칸마다 자기를 다시 불러 Python 재귀 한도에 걸려요.

```python
from collections import defaultdict

def solve(rels, use_rank):
    parent, rank = {}, defaultdict(int)
    def find(x):                          # 위와 같은 재귀 find(경로 압축)
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    for a, b in rels:
        parent.setdefault(a, a)
        parent.setdefault(b, b)
        r1, r2 = find(a), find(b)
        if r1 == r2:
            continue
        if use_rank and rank[r1] < rank[r2]:
            parent[r1] = r2
        elif use_rank and rank[r1] > rank[r2]:
            parent[r2] = r1
        else:                             # rank가 같거나, rank를 안 쓰면
            parent[r2] = r1               # 두 번째를 첫 번째 밑에
            if use_rank:
                rank[r1] += 1
    return find("w0")                     # 사슬 맨 끝 단어의 대표 찾기

n = 2000
bad = [(f"w{i+1}", f"w{i}") for i in range(n - 1)]    # 새 단어가 앞
good = [(b, a) for a, b in bad]                        # 같은 사슬, 순서만 반대
for name, rels, use_rank in [("나쁜 순서, rank 없음", bad, False),
                             ("좋은 순서, rank 없음", good, False),
                             ("나쁜 순서, rank 사용", bad, True)]:
    try:
        print(f"{name} → 대표 {solve(rels, use_rank)}")
    except RecursionError:
        print(f"{name} → RecursionError")
```

실행 결과

```text
나쁜 순서, rank 없음 → RecursionError
좋은 순서, rank 없음 → 대표 w0
나쁜 순서, rank 사용 → 대표 w1
```

이 코드에서 단어 수만 바꿔 보니 998개부터 `RecursionError` 오류가 났어요. 방향을 하나로 고정한 규칙에는 늘 그 규칙에 나쁜 입력 순서가 있어요. rank는 입력 순서가 아니라 높이를 보고 정해서 피해 가요.

- **비교는 언제나 find로 해요.** `parent[x] == parent[y]` 비교는 부모가 아직 대표가 아닐 때(3층 나무) 틀려요.
- **대표가 같으면 아무것도 안 해요.** 확인 없이 합치면 rank만 엉뚱하게 올라가요.
- **나누기는 못 해요.** 유니온 파인드는 합치기만 해요. 관계를 지우는 문제는 다른 방법이 필요해요.
- **외워 둘 모양:** 재귀 대신 반복문 find를 쓰면 깊이 걱정이 없어요.

```python
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # 한 칸 건너뛰게 고치고(경로 절반)
        x = parent[x]                   # 한 칸 위로
    return x
```

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**유니온 파인드**

관계가 올 때마다 union, 질문마다 find. 관계와 질문이 섞여 들어와도 그대로 돼요. 메모리는 원소 수만큼의 parent 하나예요.
:::
::: col
**BFS로 무리 번호 매기기**

관계를 모두 읽어 이웃 목록을 만든 뒤, 번호 없는 점에서 BFS를 시작해 닿는 점에 같은 번호를 적어요. 관계가 처음에 다 주어질 때만 돼요.
:::
::::

::: fold
**JavaScript를 안다면**

코드는 같아요. 원소가 번호면 `Int32Array` 배열, 단어면 `Map` 객체에 parent를 둬요. Node는 재귀가 약 1만 겹까지 들어가서 재귀 find가 더 오래 버티지만, 원소 10만 개짜리 사슬에서는 같은 이유로 `RangeError` 오류가 나요. 그래서 두 언어 모두 rank와 반복문 find가 안전한 기본값이에요.
:::

## 스스로 확인해 봐요

::: check
예시의 관계 4줄 뒤에 `hi my` 한 줄이 더 오면 부모와 rank는 어떻게 바뀔까요? 그 뒤 find("mina")는 무엇을 고칠까요? 그림의 덤과 비교해 보세요.

find(hi) = hello, find(my) = my이고 rank가 둘 다 1이라서, 두 번째 대표 my가 hello 밑으로 가고 hello의 rank가 2가 돼요. find("mina")는 mina → my → hello로 올라가며 mina의 부모를 hello로 바로 고쳐요.
:::

::: check
rank로 합치면 높이가 왜 log₂N을 넘지 못하는지 세 문장으로 설명해 보세요.

rank r 나무는 원소가 2ʳ개 이상이에요. rank는 같은 rank 둘을 합칠 때만 오르고, 그때 원소 수도 두 배 이상이 돼요. 원소가 N개뿐이니 2^rank ≤ N, 곧 높이 ≤ rank ≤ log₂N이에요.
:::

::: check
안 보고 반복문 find와 rank로 합치는 union을 써 보세요. union이 False를 돌려줄 때는 언제이고, 크루스칼에서 그 뜻은 뭘까요?

두 원소의 대표가 이미 같을 때 False를 돌려줘요. 크루스칼에서는 그 간선을 넣으면 사이클이 생긴다는 뜻이라 버려요.
:::
