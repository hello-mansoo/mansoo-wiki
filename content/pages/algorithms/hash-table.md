---
{
  "title": "해시 테이블",
  "titleEn": "Hash Table",
  "summary": "키로 칸 번호를 계산해 바로 그 칸에 넣고 찾아요. 평균 O(1)이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["hash","dict","set"],
  "links": [
    {"to":"algorithms/array","kind":"builds_on","reason":"칸 번호만 알면 배열의 i번째 칸에는 O(1)에 가요. 해시 테이블은 키를 그 번호로 바꾸는 함수를 배열 앞에 붙인 거예요."},
    {"to":"algorithms/hash-collision-birthday","kind":"then","reason":"칸이 키보다 훨씬 많아도 두 키가 같은 칸을 받을 확률은 빠르게 커져요. 그래서 충돌 처리는 선택이 아니라 필수예요."},
    {"to":"algorithms/tree-bst","kind":"contrasts","reason":"해시는 순서를 버리고 평균 O(1)을 얻고, 균형 이진 탐색 트리는 O(log N)을 내고 정렬 순서와 범위 질문을 얻어요."},
    {"to":"python/mutable-immutable","kind":"related","reason":"키의 내용이 바뀌면 계산되는 칸 번호도 바뀌어서 넣어 둔 칸을 다시 못 찾아요. 그래서 dict 키와 set 원소는 바뀌지 않는 값이어야 해요."},
    {"to":"cs/hash-encrypt-encode","kind":"related","reason":"같은 '해시 함수'라는 이름이지만, 테이블용은 빠르고 고르게 퍼지면 되고 보안용은 거꾸로 찾기와 충돌 만들기가 어려워야 해요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., Ch. 11 Hash Tables (§11.2 chaining, §11.4 open addressing)","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Design and History FAQ — How are dictionaries implemented in CPython?","url":"https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented-in-cpython","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"CPython Objects/dictobject.c (comment: open addressing is preferred over chaining)","url":"https://github.com/python/cpython/blob/main/Objects/dictobject.c","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Data model — object.__hash__","url":"https://docs.python.org/3/reference/datamodel.html#object.__hash__","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Map — MDN Web Docs","url":"https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map","publisher":"Mozilla","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

단어 10만 개 중에 "이 단어, 아까 나왔었나?"를 어떻게 바로 알 수 있을까요?

"이미 본 것인가", "몇 번 나왔나", "이 이름의 값은?"은 코딩 테스트에서 가장 자주 하는 일이에요. 리스트에서 찾으면 처음부터 훑어야 해서 한 번에 N번(N은 원소 개수)이 들고, 이걸 N번 하면 N × N번이 들어요. **키만 보고 칸 번호를 계산할 수 있다면** 훑지 않아도 되죠. 그 방법이 해시 테이블이고, Python의 `dict`(딕셔너리)와 `set`(집합)이 바로 해시 테이블이에요.

## 이름부터 알고 가요

- **해시 테이블(Hash Table)**: 키를 칸 번호로 바꿔 배열의 그 칸에 저장하는 자료구조.
- **빅오 표기(Big-O Notation)**: 입력이 커질 때 일이 늘어나는 모양. O(1)은 입력 크기와 상관없이 일정하고, O(N)은 원소 수에 비례한다는 뜻이에요.
- **해시 함수(Hash Function)**: 키를 정수로 바꾸는 함수. 같은 키는 언제나 같은 값을 줘야 해요. Python에서는 `hash(키)` 함수예요.
- **버킷(Bucket)**: 배열의 칸 하나. 칸 번호는 보통 "해시 값을 칸 수로 나눈 나머지"예요.
- **충돌(Collision)**: 서로 다른 키가 같은 칸 번호를 받는 것. 피할 수 없어서 처리 규칙이 꼭 있어야 해요.
- **체이닝(Separate Chaining)**: 칸마다 목록을 두고, 충돌한 키를 그 목록 뒤에 붙이는 방법.
- **열린 주소(Open Addressing)**: 칸이 차 있으면 정해진 규칙으로 다른 빈 칸을 찾아 넣는 방법.
- **적재율(Load Factor)**: 들어 있는 키 수 ÷ 칸 수. 커지면 충돌이 늘어서 표를 키워요.
- **재해시(Rehashing)**: 표를 키운 뒤 모든 키의 칸 번호를 새 칸 수로 다시 계산해 옮기는 일.

학교 사물함을 떠올려 보세요. 출석 번호만 알면 사물함이 몇 개든 바로 그 칸을 열죠. 해시 함수는 이름을 보고 사물함 번호를 정해 주는 규칙이에요.

## 처음엔 이렇게 생겼어요

이해하기 쉬운 장난감 모델로 볼게요.

- 키는 정수예요.
- 해시 함수는 "키 % 칸 수"예요. %는 나눈 나머지를 구하는 연산이에요(7 % 4 = 3).
- 충돌은 체이닝으로 처리해요.
- 적재율이 0.75를 넘으면 칸 수를 두 배로 늘려요.

칸 4개(0~3번)가 모두 비어 있고, 여기에 7, 3, 12, 15를 차례로 넣을 거예요. 키 0개, 적재율 0에서 시작해요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **키를 칸 수로 나눈 나머지 칸에 넣고, 이미 키가 있으면 그 칸 목록 뒤에 붙여요.** 넣은 뒤 적재율이 0.75를 넘으면 칸을 두 배로 늘리고 전부 다시 놓아요.

::: sketch
```json
{"caption": "칸 4개짜리 해시 테이블에 7, 3, 12, 15 넣기 (체이닝)", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "처음", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "칸 4개 · 키 0개 · 적재율 0.0"}, {"id": "h0", "type": "box", "x": 30, "y": 58, "w": 62, "h": 34, "label": "0", "size": 20, "tone": "gray"}, {"id": "h1", "type": "box", "x": 104, "y": 58, "w": 62, "h": 34, "label": "1", "size": 20, "tone": "gray"}, {"id": "h2", "type": "box", "x": 178, "y": 58, "w": 62, "h": 34, "label": "2", "size": 20, "tone": "gray"}, {"id": "h3", "type": "box", "x": 252, "y": 58, "w": 62, "h": 34, "label": "3", "size": 20, "tone": "gray"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "칸 번호 = 키 % 칸 수 (나머지)"}], "note": "빈 칸 4개로 시작해요. 키를 칸 수(4)로 나눈 **나머지**가 칸 번호예요.", "guess": {"ask": "7은 몇 번 칸에 들어갈까요?", "choices": ["0", "1", "2", "3"], "answer": ["3"]}}, {"title": "7 넣기", "add": [{"id": "k7", "type": "box", "x": 252, "y": 104, "w": 62, "h": 40, "label": "7", "tone": "red"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "칸 4개 · 키 1개 · 적재율 0.25"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "7 % 4 = 3 → 칸 3", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "빈 칸이라 그냥 넣어요"}], "note": "키 7: 7 % 4 = 3, 칸 3으로 가요. 키 1개 ÷ 칸 4개 = 적재율 **0.25**.", "guess": {"ask": "3은 몇 번 칸에 들어갈까요?", "choices": ["0", "1", "2", "3"], "answer": ["3"]}}, {"title": "3 넣기", "add": [{"id": "k3", "type": "box", "x": 252, "y": 150, "w": 62, "h": 40, "label": "3", "tone": "red"}, {"id": "k7", "type": "box", "x": 252, "y": 104, "w": 62, "h": 40, "label": "7"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "칸 4개 · 키 2개 · 적재율 0.5"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "3 % 4 = 3 → 칸 3, 충돌!", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "칸 3에 이미 [7] → 그 목록 뒤에 붙여요"}], "note": "키 3: 3 % 4 = 3, 칸 3으로 가요. 칸 3에는 이미 7이 있어요. **충돌**이라 그 칸 목록 뒤에 붙여요. 키 2개 ÷ 칸 4개 = 적재율 **0.5**.", "guess": {"ask": "12는 몇 번 칸에 들어갈까요?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "12 넣기", "add": [{"id": "k12", "type": "box", "x": 30, "y": 104, "w": 62, "h": 40, "label": "12", "tone": "red"}, {"id": "k3", "type": "box", "x": 252, "y": 150, "w": 62, "h": 40, "label": "3"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "칸 4개 · 키 3개 · 적재율 0.75"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "12 % 4 = 0 → 칸 0", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "빈 칸이라 그냥 넣어요"}], "note": "키 12: 12 % 4 = 0, 칸 0으로 가요. 키 3개 ÷ 칸 4개 = 적재율 **0.75**. 아직 0.75를 넘지 않았어요.", "guess": {"ask": "15를 넣으면 적재율이 0.75를 넘을까요?", "choices": ["넘어요", "안 넘어요"], "answer": ["넘어요"]}}, {"title": "15 넣기", "add": [{"id": "k15", "type": "box", "x": 252, "y": 196, "w": 62, "h": 40, "label": "15", "tone": "red"}, {"id": "k12", "type": "box", "x": 30, "y": 104, "w": 62, "h": 40, "label": "12"}, {"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "칸 4개 · 키 4개 · 적재율 1.0", "tone": "red"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "15 % 4 = 3 → 칸 3, 충돌!", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "적재율 1.0 > 0.75 → 칸을 8개로 늘려요", "tone": "red"}], "note": "키 15: 15 % 4 = 3, 칸 3으로 가요. 칸 3에는 이미 7, 3이 있어요. **충돌**이라 그 칸 목록 뒤에 붙여요. 키 4개 ÷ 칸 4개 = 적재율 **1.0**. 0.75를 넘었으니 표를 키워요.", "guess": {"ask": "칸 8개로 다시 계산하면 15는 몇 번 칸에 갈까요?", "choices": ["3", "5", "7"], "answer": ["7"]}}, {"title": "칸 8개로 다시 놓기", "add": [{"id": "st", "type": "text", "x": 24, "y": 28, "size": 20, "label": "칸 8개 · 키 4개 · 적재율 0.5"}, {"id": "h4", "type": "box", "x": 326, "y": 58, "w": 62, "h": 34, "label": "4", "size": 20, "tone": "blue"}, {"id": "h5", "type": "box", "x": 400, "y": 58, "w": 62, "h": 34, "label": "5", "size": 20, "tone": "blue"}, {"id": "h6", "type": "box", "x": 474, "y": 58, "w": 62, "h": 34, "label": "6", "size": 20, "tone": "blue"}, {"id": "h7", "type": "box", "x": 548, "y": 58, "w": 62, "h": 34, "label": "7", "size": 20, "tone": "blue"}, {"id": "k3", "type": "box", "x": 252, "y": 104, "w": 62, "h": 40, "label": "3"}, {"id": "k12", "type": "box", "x": 326, "y": 104, "w": 62, "h": 40, "label": "12"}, {"id": "k7", "type": "box", "x": 548, "y": 104, "w": 62, "h": 40, "label": "7"}, {"id": "k15", "type": "box", "x": 548, "y": 150, "w": 62, "h": 40, "label": "15"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "다시 계산: 7%8=7 · 3%8=3 · 12%8=4 · 15%8=7"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "가장 긴 목록: 3개 → 2개", "tone": "blue"}], "note": "칸을 8개로 늘리고 **모든 키의 칸 번호를 다시 계산**해요(재해시). 적재율은 0.5, 가장 긴 목록은 3개에서 2개로 줄었어요.", "guess": {"ask": "find(15)는 칸 안에서 키를 몇 개 볼까요?", "choices": ["1", "2", "4"], "answer": ["2"]}}, {"title": "find(15)", "add": [{"id": "h7", "type": "box", "x": 548, "y": 58, "w": 62, "h": 34, "label": "7", "size": 20, "tone": "red"}, {"id": "k7", "type": "box", "x": 548, "y": 104, "w": 62, "h": 40, "label": "7", "tone": "blue"}, {"id": "k15", "type": "box", "x": 548, "y": 150, "w": 62, "h": 40, "label": "15", "tone": "blue"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "find(15): 15 % 8 = 7 → 칸 7", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "키 2개를 보고 찾았어요", "tone": "blue"}], "note": "15 % 8 = 7. 칸 7의 목록만 보면 돼요. **2개**를 보고 찾았어요. 표 전체를 훑지 않았어요.", "guess": {"ask": "find(5)는 키를 몇 개 볼까요?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "find(5)", "add": [{"id": "h5", "type": "box", "x": 400, "y": 58, "w": 62, "h": 34, "label": "5", "size": 20, "tone": "red"}, {"id": "h7", "type": "box", "x": 548, "y": 58, "w": 62, "h": 34, "label": "7", "size": 20, "tone": "blue"}, {"id": "k7", "type": "box", "x": 548, "y": 104, "w": 62, "h": 40, "label": "7"}, {"id": "k15", "type": "box", "x": 548, "y": 150, "w": 62, "h": 40, "label": "15"}, {"id": "i0", "type": "text", "x": 24, "y": 282, "label": "find(5): 5 % 8 = 5 → 칸 5", "tone": "red"}, {"id": "i1", "type": "text", "x": 24, "y": 322, "label": "빈 칸 → 0개 보고 '없음'", "tone": "blue"}], "note": "5 % 8 = 5. 칸 5가 비어 있으니 **0개**를 보고 바로 '없음'이에요."}]}
```
:::

맨 위 네모가 칸 번호, 그 아래로 쌓인 네모가 그 칸의 목록이에요. 빨간 것은 방금 넣은 키, 파란 칸 번호는 표를 키우며 새로 생긴 칸이에요. 찾을 때는 칸 하나의 목록만 봐요.

같은 과정을 코드로 확인해 봐요.

```python
class ChainHash:
    def __init__(self, size):
        self.slots = [[] for _ in range(size)]
        self.count = 0

    def put(self, key):
        i = key % len(self.slots)          # 해시 함수: 칸 번호 계산
        if key not in self.slots[i]:
            self.slots[i].append(key)      # 같은 칸이면 그 칸 목록 뒤에 붙여요
            self.count += 1
        if self.count / len(self.slots) > 0.75:   # 적재율이 0.75를 넘으면
            self.resize(len(self.slots) * 2)
        return i

    def resize(self, size):
        old = [k for slot in self.slots for k in slot]
        self.slots = [[] for _ in range(size)]
        self.count = 0
        for k in old:                      # 칸 수가 바뀌었으니 전부 다시 계산
            self.slots[k % size].append(k)
            self.count += 1

    def find(self, key):
        slot = self.slots[key % len(self.slots)]
        return key in slot, len(slot)      # 찾았나, 그 칸에서 몇 개를 봤나

t = ChainHash(4)
for k in [7, 3, 12, 15]:
    i = t.put(k)
    print(f"put({k:>2}) → 칸 {i}, 표 {t.slots}")
print("find(15):", t.find(15), "| find(5):", t.find(5))
```

실행 결과

```text
put( 7) → 칸 3, 표 [[], [], [], [7]]
put( 3) → 칸 3, 표 [[], [], [], [7, 3]]
put(12) → 칸 0, 표 [[12], [], [], [7, 3]]
put(15) → 칸 3, 표 [[], [], [], [3], [12], [], [], [7, 15]]
find(15): (True, 2) | find(5): (False, 0)
```

## 왜 이렇게 돼요?

1. 해시 함수는 키 하나만 보고 칸 번호를 계산해요. 배열의 i번째 칸에는 바로 가니까, 충돌이 없으면 넣기·찾기·지우기가 모두 한 번에 끝나요(O(1)).
2. 충돌은 피할 수 없어요. 가능한 키(모든 문자열)가 칸 수보다 훨씬 많거든요.
3. 그래서 비용은 "칸 하나에 몇 개가 몰리나"예요. 해시 값이 고르게 퍼지면 칸 하나의 평균 개수는 적재율과 같아요.
4. 적재율을 일정한 값 이하로 묶어 두면(표를 비율로 키우면) 칸당 평균 개수도 일정해서, 평균 O(1)이 유지돼요.
5. 재해시는 모든 키를 옮기니 O(N)이지만, 두 배씩 키우면 아주 드물게 일어나요. 그래서 넣기 한 번의 평균 비용은 여전히 O(1)이에요(분할 상환, amortized).

::: why
"평균 O(1)"의 '평균'은 해시 값이 고르게 퍼진다는 가정에서 나와요. 가정이 깨져서 모든 키가 한 칸에 몰리면, 찾기는 그 칸 목록을 다 훑는 O(N)이 돼요.
:::

실제 CPython의 dict는 공식 FAQ의 말로 "크기를 바꾸는 해시 테이블(resizable hash tables)"이에요. 소스 코드(Objects/dictobject.c) 주석에는 체이닝의 연결 비용이 커서 열린 주소 방식을 골랐다고 적혀 있어요. 칸 계산 → 충돌 처리 → 차면 키우기라는 흐름은 같아요.

## 이럴 땐 조심해요

```python
print(hash(15), hash(15) % 8)          # 작은 정수의 해시는 자기 자신
d = {1: "정수 키"}
print(1 in d, "1" in d)                # 자료형이 다르면 다른 키
print(d.get("kiwi", 0))                # 없으면 기본값
try:
    {[1, 2]: "리스트 키"}
except TypeError as e:
    print("TypeError:", e)
print({(1, 2): "튜플 키"}[(1, 2)])     # 바뀌지 않는 튜플은 키가 돼요
```

실행 결과

```text
15 7
True False
0
TypeError: unhashable type: 'list'
튜플 키
```

- **바뀌는 값은 키가 될 수 없어요.** 리스트를 키로 넣으면 `TypeError: unhashable type` 오류가 나요. 내용이 바뀌면 칸 번호도 바뀌어서 다시 못 찾기 때문이에요. 좌표는 튜플 `(r, c)` 모양으로 써요.
- **최악은 O(N)이에요.** 일부러 같은 칸으로 가는 키만 골라 넣으면 한 칸 목록이 길어져요. Python 문서는 이런 공격을 막으려고 문자열의 해시에 실행마다 다른 무작위 값을 섞는다고 설명해요. 실제로 `hash("apple")` 값은 이 기계에서 두 번 실행할 때 서로 달랐어요.
- **순서 질문은 못 해요.** "x보다 큰 가장 작은 키", "범위 안의 키"는 해시로 답할 수 없어요. 정렬된 리스트와 이분 탐색, 또는 균형 트리를 써요.
- **도는 중에 고치면 안 돼요.** dict를 for로 도는 중에 키를 넣거나 지우면 `RuntimeError` 오류가 나요. `for k in list(d)` 모양으로 키 목록을 복사해서 돌아요.
- **키가 0~N 정수뿐이면** `[0] * (N + 1)` 리스트가 더 빠르고 단순해요. 해시 계산도 필요 없어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**리스트에서 찾기**

처음부터 하나씩 비교해요. 원소 N개면 최악 N번. 대신 순서가 그대로 남아요.
:::
::: col
**해시 테이블에서 찾기**

칸 번호를 계산해 그 칸만 봐요. 평균 한 번. 대신 순서와 범위 질문을 포기해요.
:::
::::

단어 세기는 해시 테이블의 대표 쓰임이에요. dict에 직접 세도 되고, `Counter` 클래스를 써도 돼요.

```python
from collections import Counter
words = "the cat and the dog and the bird".split()
count = {}
for w in words:
    count[w] = count.get(w, 0) + 1
print(count)
print(Counter(words).most_common(2))
```

실행 결과

```text
{'the': 3, 'cat': 1, 'and': 2, 'dog': 1, 'bird': 1}
[('the', 3), ('and', 2)]
```

::: fold
**JavaScript를 안다면**

JavaScript 객체는 키를 문자열로 바꿔 저장해서 `obj[1]`, `obj["1"]` 두 표현이 같은 칸을 가리켜요. `Map` 객체는 자료형을 구분해서 Python dict와 같아요.

```javascript
const obj = {};
obj[1] = "a";
console.log(obj["1"], Object.keys(obj));   // 키 1이 문자열 "1"로 바뀌어요
const m = new Map([[1, "a"]]);
console.log(m.get("1"), m.get(1));         // Map은 자료형을 구분해요
```

실행 결과

```text
a [ '1' ]
undefined a
```

그래서 입력에서 읽은 문자열 "1"을 정수로 바꾸지 않고 Python dict 키로 쓰면 "분명 넣었는데 못 찾는" 버그가 나요. 없는 키를 읽으면 JavaScript는 `undefined` 값을 주지만 Python은 `KeyError` 오류로 멈춰요.
:::

## 스스로 확인해 봐요

::: check
그림의 마지막 표(칸 8개)에 23을 넣으면 어느 칸에 들어가고, 그 칸의 목록은 어떻게 될까요?

23 % 8 = 7이라 칸 7에 들어가서 [7, 15, 23]이 돼요. 키 5개 ÷ 칸 8개 = 0.625라서 아직 키우지 않아요.
:::

::: check
dict 조회가 "평균" O(1)인 이유와, O(N)이 되는 경우를 내 말로 설명해 보세요.

해시 값이 고르게 퍼지고 적재율을 일정 이하로 유지하면 칸당 평균 키 수가 일정해서예요. 많은 키가 같은 칸에 몰리면 그 칸 목록을 다 훑어야 해서 O(N)이 돼요.
:::

::: check
안 보고 단어 개수 세기를 세 가지(if 검사, get, Counter)로 써 보세요. 셋의 결과는 같을까요?

`if w in count` 검사로 처음인지 확인하기, `count[w] = count.get(w, 0) + 1` 대입, `Counter(words)` 호출이에요. 세는 결과는 같고, Counter는 없는 키를 읽으면 `KeyError` 대신 0을 줘요.
:::
