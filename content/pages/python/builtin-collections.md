---
{
  "title": "내장 자료형",
  "titleEn": "list · tuple · dict · set",
  "summary": "값 여러 개를 담는 네 가지 기본 그릇과, 연산마다 빠르고 느린 이유예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["list","tuple","dict","set"],
  "links": [
    {"to":"python/mutable-immutable","kind":"builds_on","reason":"튜플과 frozenset만 딕셔너리 키나 집합 원소가 될 수 있어요. 내용이 고정된 불변 객체라서 해시 값이 바뀌지 않기 때문이에요."},
    {"to":"algorithms/array","kind":"related","reason":"리스트는 참조를 한 줄로 붙여 둔 동적 배열이에요. 그래서 i번째 칸은 바로 찾지만, 맨 앞을 빼면 뒤 칸이 모두 한 칸씩 당겨져요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"딕셔너리와 집합은 키 내용으로 칸 번호를 계산하는 해시 테이블이라서, 몇 개가 들어 있든 찾기와 넣기가 평균 O(1)이에요."},
    {"to":"python/collections","kind":"then","reason":"collections 모듈의 defaultdict, Counter, deque가 네 가지 기본 그릇의 약점(없는 키, 개수 세기, 앞에서 빼기)을 메워 줘요."},
    {"to":"javascript/array-methods","kind":"related","reason":"JavaScript 배열 메서드는 대부분 Python 리스트 메서드와 짝이 있어요. 다만 shift는 pop(0)처럼 뒤 칸을 당겨서 큐로 쓰면 느려요."}
  ],
  "sources": [
    {"title":"The Python Tutorial, §5 Data Structures","url":"https://docs.python.org/3/tutorial/datastructures.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Built-in Types","url":"https://docs.python.org/3/library/stdtypes.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"TimeComplexity","url":"https://wiki.python.org/moin/TimeComplexity","publisher":"Python Wiki","kind":"article","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"이 값, 전에 본 적 있나요?"를 10만 번 물어야 한다고 해 볼게요. 값을 리스트에 모아 두고 물으면, 한 번 물을 때마다 처음부터 끝까지 훑어요. 최악이면 10만 × 10만, 약 100억 번 비교예요. 같은 값을 집합에 모아 두면 한 번에 바로 찾아가서 10만 번 남짓으로 끝나요.

코딩 테스트의 일은 대부분 "순서대로 모으기", "봤는지 확인하기", "이름으로 값 찾기", "작은 묶음 만들기"예요. 맞는 풀이도 그릇을 잘못 고르면 시간 초과가 나요. 그래서 그릇마다 **무엇을 기억하고 어떻게 찾는지**를 알아 두면 좋아요.

## 이름부터 알고 가요

- **리스트(list)**: 순서가 있고 고칠 수 있는 목록이에요. 칸마다 객체를 가리키는 참조가 한 줄로 붙어 있는 **동적 배열(dynamic array)**이에요.
- **튜플(tuple)**: 순서가 있지만 고칠 수 없는 묶음이에요. 좌표 `(r, c)`처럼 자리마다 뜻이 정해진 작은 값에 써요.
- **딕셔너리(dict)**: 키 → 값 표예요. **해시 테이블(hash table)**로 만들어져 있고, Python 3.7부터는 넣은 순서를 기억하는 것이 언어 규칙이에요.
- **집합(set)**: 값 없이 키만 있는 해시 테이블이에요. 같은 값을 두 번 담지 않고, 순서를 약속하지 않아요.
- **해시(hash)**: 값의 내용으로 계산한 정수예요. 이 정수로 "몇 번 칸에 둘지"를 정해요.
- **빅오(Big-O)**: 데이터 개수 N이 늘 때 일이 얼마나 느는지 나타내는 표기예요. O(1)은 N과 상관없이 한 번, O(N)은 N에 비례해요.

비유하면 리스트는 번호가 붙은 사물함 줄이에요. 번호를 알면 바로 열지만, "사과 든 칸"을 찾으려면 하나씩 열어 봐야 해요. 딕셔너리는 물건 이름으로 칸 번호를 계산해 주는 사물함이라서, 이름만 알면 바로 가요.

## 한 칸씩 따라가 봐요

문장(`"to be or not to be"`)을 단어로 쪼개 리스트(`words`)에 담고, 한 단어씩 읽으며 두 그릇을 채울게요. 집합(`seen`)에는 본 단어를, 딕셔너리(`count`)에는 단어마다 나온 횟수를 적어요. 처음엔 둘 다 비어 있어요.

::: sketch
```json
{"caption": "단어 여섯 개를 읽으며 리스트·집합·딕셔너리가 채워지는 모습", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "읽기 전", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "읽기 전", "tone": "mute", "size": 20}, {"id": "lw", "type": "text", "x": 24, "y": 68, "label": "words (list)", "tone": "mute", "size": 18}, {"id": "w0", "type": "box", "x": 24, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "ink"}, {"id": "i0", "type": "text", "x": 58, "y": 148, "label": "0", "tone": "mute", "size": 18}, {"id": "w1", "type": "box", "x": 120, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "ink"}, {"id": "i1", "type": "text", "x": 154, "y": 148, "label": "1", "tone": "mute", "size": 18}, {"id": "w2", "type": "box", "x": 216, "y": 86, "w": 80, "h": 44, "label": "or", "tone": "ink"}, {"id": "i2", "type": "text", "x": 250, "y": 148, "label": "2", "tone": "mute", "size": 18}, {"id": "w3", "type": "box", "x": 312, "y": 86, "w": 80, "h": 44, "label": "not", "tone": "ink"}, {"id": "i3", "type": "text", "x": 346, "y": 148, "label": "3", "tone": "mute", "size": 18}, {"id": "w4", "type": "box", "x": 408, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "ink"}, {"id": "i4", "type": "text", "x": 442, "y": 148, "label": "4", "tone": "mute", "size": 18}, {"id": "w5", "type": "box", "x": 504, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "ink"}, {"id": "i5", "type": "text", "x": 538, "y": 148, "label": "5", "tone": "mute", "size": 18}, {"id": "ls", "type": "text", "x": 24, "y": 186, "label": "seen (set)", "tone": "mute", "size": 18}, {"id": "ld", "type": "text", "x": 340, "y": 186, "label": "count (dict)", "tone": "mute", "size": 18}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "set()", "tone": "ink", "size": 20}, {"id": "d_empty", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "{}", "size": 20}], "note": "단어 여섯 개가 **리스트**에 순서대로 들어 있어요. 아래 숫자가 칸 번호예요. 집합 `seen`과 딕셔너리 `count`는 아직 비어 있어요.", "guess": {"ask": "첫 단어(to)를 읽으면 count에는 무엇이 적힐까요?", "choices": ["'to' → 0", "'to' → 1"], "answer": ["'to' → 1"]}}, {"title": "0번 'to'", "remove": ["d_empty"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'to'", "tone": "red", "size": 22}, {"id": "w0", "type": "box", "x": 24, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{to}", "tone": "red", "size": 20}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 1", "tone": "red", "size": 20}], "note": "첫 단어(**to**)를 읽었어요. 집합에 단어 to가 들어가고, 딕셔너리에는 to 칸이 새로 생겨 1이 적혀요. `count.get(w, 0)` 호출이 '없으면 0'을 돌려준 덕분이에요."}, {"title": "1번 'be'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'be'", "tone": "red", "size": 22}, {"id": "w0", "type": "box", "x": 24, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "gray"}, {"id": "w1", "type": "box", "x": 120, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, to}", "tone": "red", "size": 20}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 1", "tone": "ink", "size": 20}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 1", "tone": "red", "size": 20}], "note": "단어 be도 처음 보는 단어라 집합과 딕셔너리 둘 다 한 칸씩 늘어요. 그림에서는 집합을 정렬해서 보여 줘요. 실제 집합에는 순서가 없어요."}, {"title": "2번 'or'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'or'", "tone": "red", "size": 22}, {"id": "w1", "type": "box", "x": 120, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "gray"}, {"id": "w2", "type": "box", "x": 216, "y": 86, "w": 80, "h": 44, "label": "or", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, or, to}", "tone": "red", "size": 20}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 1", "tone": "ink", "size": 20}, {"id": "dor", "type": "box", "x": 340, "y": 282, "w": 210, "h": 32, "label": "'or' → 1", "tone": "red", "size": 20}], "note": "단어 or도 새 단어예요. 같은 규칙으로 들어가요."}, {"title": "3번 'not'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'not'", "tone": "red", "size": 22}, {"id": "w2", "type": "box", "x": 216, "y": 86, "w": 80, "h": 44, "label": "or", "tone": "gray"}, {"id": "w3", "type": "box", "x": 312, "y": 86, "w": 80, "h": 44, "label": "not", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, not, or, to}", "tone": "red", "size": 20}, {"id": "dor", "type": "box", "x": 340, "y": 282, "w": 210, "h": 32, "label": "'or' → 1", "tone": "ink", "size": 20}, {"id": "dnot", "type": "box", "x": 340, "y": 320, "w": 210, "h": 32, "label": "'not' → 1", "tone": "red", "size": 20}], "note": "not까지 읽으면 서로 다른 단어 네 개를 모두 봤어요.", "guess": {"ask": "단어 to를 두 번째로 읽으면 집합 seen 쪽은 어떻게 될까요?", "choices": ["그대로예요", "to 하나가 더 들어가요"], "answer": ["그대로예요"]}}, {"title": "4번 'to'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'to'", "tone": "red", "size": 22}, {"id": "w3", "type": "box", "x": 312, "y": 86, "w": 80, "h": 44, "label": "not", "tone": "gray"}, {"id": "w4", "type": "box", "x": 408, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "red"}, {"id": "set", "type": "box", "x": 24, "y": 206, "w": 280, "h": 50, "label": "{be, not, or, to}", "tone": "ink", "size": 20}, {"id": "same", "type": "text", "x": 154, "y": 186, "label": "그대로", "tone": "red", "size": 18}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 2", "tone": "red", "size": 20}, {"id": "dnot", "type": "box", "x": 340, "y": 320, "w": 210, "h": 32, "label": "'not' → 1", "tone": "ink", "size": 20}], "note": "단어 to를 ==두 번째로== 읽었어요. 집합은 **그대로**예요. 집합은 같은 값을 두 번 담지 않거든요. 딕셔너리는 to 칸을 찾아가 1을 **2로** 고쳐요.", "guess": {"ask": "마지막 be까지 읽으면 count['be'] 값은?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "5번 'be'", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "w = 'be'", "tone": "red", "size": 22}, {"id": "w4", "type": "box", "x": 408, "y": 86, "w": 80, "h": 44, "label": "to", "tone": "gray"}, {"id": "w5", "type": "box", "x": 504, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "red"}, {"id": "dto", "type": "box", "x": 340, "y": 206, "w": 210, "h": 32, "label": "'to' → 2", "tone": "ink", "size": 20}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 2", "tone": "red", "size": 20}], "note": "단어 be도 이미 있는 단어예요. 집합은 그대로, be 칸만 2가 돼요. 찾아가는 데 걸리는 시간은 칸이 몇 개든 거의 같아요.", "guess": {"ask": "max(pairs) 호출의 결과는 무엇일까요?", "choices": ["(2, 'to')", "(2, 'be')", "(1, 'not')"], "answer": ["(2, 'to')"]}}, {"title": "가장 큰 튜플", "remove": ["same"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "pairs = [(c, w) for w, c in count.items()]", "tone": "red", "size": 20}, {"id": "w5", "type": "box", "x": 504, "y": 86, "w": 80, "h": 44, "label": "be", "tone": "gray"}, {"id": "dbe", "type": "box", "x": 340, "y": 244, "w": 210, "h": 32, "label": "'be' → 2", "tone": "ink", "size": 20}, {"id": "max", "type": "text", "x": 24, "y": 296, "label": "max(pairs) → (2, 'to')", "tone": "blue", "size": 22}, {"id": "tie", "type": "text", "x": 24, "y": 336, "label": "같은 2면 'to' > 'be'", "tone": "mute", "size": 18}], "note": "(개수, 단어) **튜플**을 만들어 가장 큰 것을 골라요. 튜플은 앞 칸부터 비교해서, 개수가 같은 2이면 단어끼리 비교해요. 단어 'to'가 단어 'be'보다 사전 순서로 뒤라서 튜플 ==(2, 'to')== 쪽이 이겨요."}]}
```
:::

빨간색은 이번 단어에서 바뀐 곳, 회색 칸은 이미 읽은 단어예요. 두 번째 to와 be에서 집합은 그대로이고 딕셔너리의 숫자만 바뀌는 걸 보세요.

```python
words = "to be or not to be".split()      # 리스트: 순서대로 6개
seen = set()                               # 집합: 본 단어
count = {}                                 # 딕셔너리: 단어 → 개수
for w in words:
    seen.add(w)
    count[w] = count.get(w, 0) + 1         # 없으면 0에서 시작
pairs = [(c, w) for w, c in count.items()] # 튜플: (개수, 단어)
print(words)
print(sorted(seen), len(seen))
print(count)
print(max(pairs))
```

실행 결과

```text
['to', 'be', 'or', 'not', 'to', 'be']
['be', 'not', 'or', 'to'] 4
{'to': 2, 'be': 2, 'or': 1, 'not': 1}
(2, 'to')
```

## 왜 이렇게 돼요?

1. 리스트의 칸은 메모리에 붙어 있어요. 그래서 i번째 칸 위치는 "첫 칸 + i"로 바로 계산돼요(O(1)). 대신 "이 값이 어디 있나"는 알 길이 없어 처음부터 훑어요(O(N)).
2. 맨 앞을 빼면(`pop(0)` 메서드) 뒤의 칸을 모두 한 칸씩 당겨야 해서 O(N)이에요. 맨 뒤에 붙이고 빼는 건 O(1)이에요.
3. 딕셔너리와 집합은 키의 해시로 칸 번호를 계산해 그 칸으로 바로 가요. 그래서 찾기, 넣기, 빼기가 평균 O(1)이에요. "평균"인 까닭은 드물게 두 키가 같은 칸 번호를 받으면 몇 칸 더 살펴보기 때문이에요.
4. 해시로 칸을 정하니까, 키의 내용이 나중에 바뀌면 칸을 다시 못 찾아요. 그래서 키는 튜플처럼 바뀌지 않는 값만 될 수 있어요.

고르는 질문은 하나예요. **위치로 찾나요(리스트), 내용으로 찾나요(딕셔너리, 집합), 고정된 작은 묶음인가요(튜플)?**

## 이럴 땐 조심해요

- **없는 키를 읽으면 KeyError**: 없을 수도 있으면 `d.get(k, 0)` 호출이나 `k in d` 검사를 먼저 써요.
- **빈 집합은 `set()` 호출로**: 빈 중괄호(`{}`) 하나는 빈 딕셔너리예요.
- **집합 순서는 약속이 없어요**: 문자열의 해시는 실행할 때마다 다르게 섞여서(PYTHONHASHSEED) 출력 순서가 바뀔 수 있어요. 순서가 필요하면 `sorted(s)` 호출로 정렬해요.
- **돌면서 딕셔너리 크기를 바꾸면 RuntimeError**: `for k in list(d):`처럼 키 목록을 복사해서 돌아요.
- **정수 1과 문자열 "1"은 다른 키예요**: 입력에서 읽은 글자를 `int` 변환 없이 키로 쓰면 "넣었는데 못 찾는" 버그가 나요.
- **키가 0~N 정수뿐이면** 딕셔너리보다 `[0] * (N + 1)` 리스트가 더 빠르고 단순해요.

```python
d = {1: "a"}
print(1 in d, "1" in d)          # 정수 1과 문자열 "1"은 다른 키
try:
    d["kiwi"]
except KeyError as e:
    print("KeyError:", e)
print(d.get("kiwi", 0))          # 없으면 기본값
print(type({}), type(set()))     # 빈 중괄호는 딕셔너리
print(len({(0, 0), (0, 0)}))     # 튜플은 내용으로 비교
try:
    {(0, 0): 1, [0, 0]: 2}
except TypeError as e:
    print("TypeError:", e)       # 리스트는 키가 못 돼요
```

실행 결과

```text
True False
KeyError: 'kiwi'
0
<class 'dict'> <class 'set'>
1
TypeError: unhashable type: 'list'
```

::: fold
**JavaScript를 안다면**

짝은 Array ↔ 리스트, 객체·Map ↔ 딕셔너리, Set ↔ 집합이에요. 튜플의 짝은 없어요. 차이는 키를 다루는 방식에서 나와요.

- JavaScript 객체는 키를 문자열로 바꿔서 `obj[1]` 칸과 `obj["1"]` 칸이 같은 칸이에요. Python 딕셔너리는 자료형까지 구분해요.
- JavaScript의 `Set` 객체는 배열 `[0, 0]` 두 개를 "같은 객체인가"로 비교해서, 좌표를 `"r,c"` 문자열로 바꿔 넣곤 했어요. Python은 튜플 `(0, 0)` 그대로 넣어도 내용으로 비교돼요.
- 없는 키를 읽으면 JavaScript는 `undefined` 값을 주고, Python은 KeyError로 멈춰요.
:::

## 스스로 확인해 봐요

::: check
리스트 A와 B에 값이 각각 10만 개 있어요. `for x in B: if x in A` 두 줄로 겹치는 개수를 세면 왜 느릴까요? 어떻게 고칠까요?

검사(`x in A`)가 리스트를 처음부터 훑는 O(N)이라 최악이면 10만 × 10만, 약 100억 번이에요. 반복 전에 집합 하나(`SA = set(A)`)를 만들고 검사를 `x in SA` 꼴로 바꾸면 찾기가 평균 O(1)이라 10만 번 남짓이 돼요.
:::

::: check
점수 큰 순, 같으면 이름 순으로 한 명을 고를 때 `(-점수, 이름)` 튜플을 쓰면 왜 편할까요? 내 말로 설명해 보세요.

튜플은 앞 칸부터 비교하고, 같을 때만 다음 칸을 봐요. 점수에 마이너스를 붙이면 큰 점수가 작은 값이 되니까, `min` 함수 하나로 "점수 큰 순, 같으면 이름 순"이 돼요.
:::

::: check
안 보고 다시 해 보기: 종이에 집합과 딕셔너리 칸만 그리고 여섯 단어를 직접 넣어 보세요. 그다음 딕셔너리로 센 부분을 `Counter` 한 줄로 바꿔 보세요.

`from collections import Counter` 한 줄 뒤에 `Counter(words)` 호출을 하면 결과는 `Counter({'to': 2, 'be': 2, 'or': 1, 'not': 1})` 모양이에요. 개수는 딕셔너리로 센 것과 같아요.
:::
