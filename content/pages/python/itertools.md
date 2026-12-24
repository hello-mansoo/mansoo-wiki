---
{
  "title": "itertools",
  "titleEn": "permutations · combinations · product",
  "summary": "순열·조합·곱·누적을 하나씩 만들어 주는 도구예요. 쓰기 전에 개수부터 세요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["itertools","brute-force","combinatorics"],
  "links": [
    {"to":"python/iterator-generator","kind":"builds_on","reason":"permutations 같은 itertools 함수는 경우를 미리 다 만들지 않고 달라고 할 때 하나씩 만드는 이터레이터예요. 그래서 한 번 다 꺼내면 비는 이유를 이터레이터와 제너레이터에서 먼저 봐요."},
    {"to":"algorithms/brute-force","kind":"related","reason":"완전 탐색은 가능한 경우를 전부 만들어 확인하는 방법이고, itertools는 그 '전부 만들기'를 한 줄로 해 줘요. 언제 완전 탐색이 통하는지는 완전 탐색 문서에서 봐요."},
    {"to":"algorithms/backtracking","kind":"contrasts","reason":"itertools는 경우를 끝까지 다 만든 뒤 거르고, 백트래킹은 만드는 도중에 가망 없는 가지를 잘라요. 가지치기가 필요하면 itertools 대신 백트래킹 재귀를 써요."},
    {"to":"algorithms/prefix-sum","kind":"related","reason":"accumulate 함수에 initial=0을 주면 맨 앞에 0이 붙은 누적 합 배열이 바로 나와요. 누적 합으로 구간 합을 두 칸의 차이로 구하는 방법과 이어져요."},
    {"to":"algorithms/time-complexity","kind":"related","reason":"만드는 경우의 수가 곧 실행 시간이에요. N!과 2^N이 얼마나 빨리 커지는지 시간 복잡도에서 보고, 돌리기 전에 math.perm, math.comb로 개수부터 세요."}
  ],
  "sources": [
    {"title":"itertools — Functions creating iterators for efficient looping","url":"https://docs.python.org/3/library/itertools.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"math — math.comb(), math.perm()","url":"https://docs.python.org/3/library/math.html#math.comb","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

카드 네 장 중 세 장을 골라 합이 20을 넘지 않는 가장 큰 합을 구하려면 어떻게 할까요? 원소 수 N이 작으면(대략 10 안팎) "가능한 경우를 전부 해 보기"가 가장 확실한 풀이예요. 그런데 순열과 조합을 재귀로 직접 만들면 코드가 길어지고, 칸 번호 실수가 잦아요.

`itertools` 모듈은 순열, 조합, 곱을 한 줄로 만들어 줘요. 다만 경우의 수는 금방 폭발해요. 그래서 **몇 개를 만들게 되는지 먼저 세는 습관**이 함께 필요해요.

## 이름부터 알고 가요

- **이터레이터(iterator)**: 값을 달라고 할 때마다 하나씩 만들어 주는 객체예요. `next()` 함수로 하나를 받고, 더 없으면 StopIteration 예외가 나요. itertools 함수는 모두 이터레이터를 돌려줘요.
- **순열(permutation)**: n개 중 r개를 골라 **순서까지** 다르게 보는 경우예요. `permutations(a, r)` 함수가 만들고, 개수는 n!/(n-r)!예요. 느낌표(!)는 1부터 n까지 곱한 값(계승, factorial)이에요.
- **조합(combination)**: r개를 고르되 순서는 무시해요. `combinations(a, r)` 함수가 만들고, 개수는 n!/(r!(n-r)!)예요.
- **곱(Cartesian product)**: 자리마다 아무거나 고르는 모든 배치예요. `product(a, repeat=r)` 함수가 만들고, 개수는 n의 r제곱이에요.
- **중복 조합(combinations with replacement)**: 같은 원소를 여러 번 골라도 되는 조합이에요.
- **누적(accumulate)**: 앞에서부터 차곡차곡 쌓은 값이에요. 기본은 합이에요.

비유하면 이터레이터는 주문을 받을 때마다 한 접시씩 내는 주방이에요. 미리 전부 만들어 쌓아 두지 않아요.

## 한 칸씩 따라가 봐요

`combinations("ABCD", 2)` 호출이 속에서 무엇을 기억하며 다음 조합을 만드는지 볼게요. 기억하는 건 **고른 칸 번호 두 개**뿐이에요. 규칙은 공식 문서에 실린 "대략 같은 코드"를 따라요. **오른쪽부터 보며 아직 올릴 수 있는 칸 하나를 1 올리고, 그 오른쪽 칸들은 바로 다음 번호로 다시 채워요.** 둘째 칸은 3까지, 첫째 칸은 2까지 갈 수 있어요.

::: sketch
```json
{"caption": "combinations(\"ABCD\", 2)가 next 호출마다 조합을 하나씩 내주는 모습", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "만들기만", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "c = combinations(\"ABCD\", 2)", "tone": "mute", "size": 22}, {"id": "c0", "type": "box", "x": 100, "y": 84, "w": 64, "h": 56, "label": "A", "tone": "ink", "size": 26}, {"id": "ci0", "type": "text", "x": 127, "y": 66, "label": "0", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "ink", "size": 26}, {"id": "ci1", "type": "text", "x": 211, "y": 66, "label": "1", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "ci2", "type": "text", "x": 295, "y": 66, "label": "2", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "ink", "size": 26}, {"id": "ci3", "type": "text", "x": 379, "y": 66, "label": "3", "tone": "mute", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "아직 아무 조합도 안 만들었어요", "tone": "mute", "size": 20}, {"id": "ol", "type": "text", "x": 24, "y": 288, "label": "꺼낸 것", "tone": "mute", "size": 18}], "note": "조합 이터레이터를 만들기만 했어요. ==아직 아무 조합도 만들지 않았어요==. 달라고 할 때(`next` 호출) 비로소 하나를 만들어요.", "guess": {"ask": "next(c)를 처음 부르면 무엇이 나올까요?", "choices": ["('A', 'B')", "('A', 'C')", "6개 전부"], "answer": ["('A', 'B')"]}}, {"title": "AB", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "next(c)", "tone": "red", "size": 22}, {"id": "c0", "type": "box", "x": 100, "y": 84, "w": 64, "h": 56, "label": "A", "tone": "red", "size": 26}, {"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "red", "size": 26}, {"id": "p0", "type": "text", "x": 104, "y": 164, "label": "▲ 첫째", "tone": "red", "size": 18}, {"id": "p1", "type": "text", "x": 188, "y": 164, "label": "▲ 둘째", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "기억하는 것: 칸 번호 (0, 1)", "tone": "red", "size": 20}, {"id": "o0", "type": "box", "x": 120, "y": 268, "w": 58, "h": 40, "label": "AB", "tone": "red", "size": 20}], "note": "첫 조합(**AB**)을 내줘요. 이터레이터가 기억하는 건 고른 칸 번호 두 개 (0, 1)뿐이에요."}, {"title": "AC", "add": [{"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "ink", "size": 26}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "red", "size": 26}, {"id": "p1", "type": "text", "x": 272, "y": 164, "label": "▲ 둘째", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "기억하는 것: 칸 번호 (0, 2)", "tone": "red", "size": 20}, {"id": "o0", "type": "box", "x": 120, "y": 268, "w": 58, "h": 40, "label": "AB", "tone": "ink", "size": 20}, {"id": "o1", "type": "box", "x": 190, "y": 268, "w": 58, "h": 40, "label": "AC", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "둘째 칸 1 → 2", "tone": "mute", "size": 19}], "note": "오른쪽부터 보며 올릴 수 있는 칸을 1 올려요. 둘째 칸이 1 → 2가 돼서 **AC** 조합이에요."}, {"title": "AD", "add": [{"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "red", "size": 26}, {"id": "p1", "type": "text", "x": 356, "y": 164, "label": "▲ 둘째", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "기억하는 것: 칸 번호 (0, 3)", "tone": "red", "size": 20}, {"id": "o1", "type": "box", "x": 190, "y": 268, "w": 58, "h": 40, "label": "AC", "tone": "ink", "size": 20}, {"id": "o2", "type": "box", "x": 260, "y": 268, "w": 58, "h": 40, "label": "AD", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "둘째 칸 2 → 3", "tone": "mute", "size": 19}], "note": "둘째 칸을 또 올려 3이 됐어요. **AD** 조합이에요. 둘째 칸이 가질 수 있는 최댓값이 3이에요.", "guess": {"ask": "AD 다음 조합은?", "choices": ["BC", "BD", "AA"], "answer": ["BC"]}}, {"title": "BC", "add": [{"id": "c0", "type": "box", "x": 100, "y": 84, "w": 64, "h": 56, "label": "A", "tone": "ink", "size": 26}, {"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "red", "size": 26}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "red", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "ink", "size": 26}, {"id": "p0", "type": "text", "x": 188, "y": 164, "label": "▲ 첫째", "tone": "red", "size": 18}, {"id": "p1", "type": "text", "x": 272, "y": 164, "label": "▲ 둘째", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "기억하는 것: 칸 번호 (1, 2)", "tone": "red", "size": 20}, {"id": "o2", "type": "box", "x": 260, "y": 268, "w": 58, "h": 40, "label": "AD", "tone": "ink", "size": 20}, {"id": "o3", "type": "box", "x": 330, "y": 268, "w": 58, "h": 40, "label": "BC", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "둘째 칸이 최대(3) → 첫째 칸 0 → 1, 둘째는 바로 다음 2", "tone": "mute", "size": 19}], "note": "둘째 칸이 최대라서 ==첫째 칸==을 0 → 1로 올리고, 둘째 칸은 그 바로 다음(2)으로 다시 채워요. **BC** 조합이에요."}, {"title": "BD", "add": [{"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "red", "size": 26}, {"id": "p1", "type": "text", "x": 356, "y": 164, "label": "▲ 둘째", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "기억하는 것: 칸 번호 (1, 3)", "tone": "red", "size": 20}, {"id": "o3", "type": "box", "x": 330, "y": 268, "w": 58, "h": 40, "label": "BC", "tone": "ink", "size": 20}, {"id": "o4", "type": "box", "x": 400, "y": 268, "w": 58, "h": 40, "label": "BD", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "둘째 칸 2 → 3", "tone": "mute", "size": 19}], "note": "다시 둘째 칸만 올려요. **BD** 조합이에요."}, {"title": "CD", "add": [{"id": "c1", "type": "box", "x": 184, "y": 84, "w": 64, "h": 56, "label": "B", "tone": "ink", "size": 26}, {"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "red", "size": 26}, {"id": "p0", "type": "text", "x": 272, "y": 164, "label": "▲ 첫째", "tone": "red", "size": 18}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "기억하는 것: 칸 번호 (2, 3)", "tone": "red", "size": 20}, {"id": "o4", "type": "box", "x": 400, "y": 268, "w": 58, "h": 40, "label": "BD", "tone": "ink", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 268, "w": 58, "h": 40, "label": "CD", "tone": "red", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "둘째 칸이 최대(3) → 첫째 칸 1 → 2, 둘째는 바로 다음 3", "tone": "mute", "size": 19}], "note": "둘째 칸이 최대라서 첫째 칸을 2로 올리고 둘째는 3이에요. **CD** 조합이에요. 지금까지 만든 조합은 여섯 개예요.", "guess": {"ask": "여기서 next(c)를 또 부르면?", "choices": ["('D', 'D')", "StopIteration", "('A', 'B') 다시"], "answer": ["StopIteration"]}}, {"title": "끝", "remove": ["p0", "p1", "rule"], "add": [{"id": "c2", "type": "box", "x": 268, "y": 84, "w": 64, "h": 56, "label": "C", "tone": "ink", "size": 26}, {"id": "c3", "type": "box", "x": 352, "y": 84, "w": 64, "h": 56, "label": "D", "tone": "ink", "size": 26}, {"id": "mem", "type": "text", "x": 24, "y": 210, "label": "모든 칸이 최대 (2, 3) → 끝", "tone": "red", "size": 20}, {"id": "o5", "type": "box", "x": 470, "y": 268, "w": 58, "h": 40, "label": "CD", "tone": "ink", "size": 20}, {"id": "stop", "type": "text", "x": 24, "y": 340, "label": "→ StopIteration (다 꺼냈어요)", "tone": "red", "size": 22}], "note": "두 칸 모두 최댓값(2, 3)이라 더 올릴 칸이 없어요. 그래서 `next` 호출은 StopIteration 예외를 내요. 이제 `list(c)` 호출은 빈 리스트예요."}]}
```
:::

빨간 글자 칸이 지금 고른 두 칸이에요. 아래 "꺼낸 것" 줄은 `next` 호출마다 한 칸씩 늘어요. 여섯 개를 미리 만들어 두지 않는다는 점을 보세요.

```python
from itertools import combinations, permutations, product, accumulate
import math
c = combinations("ABCD", 2)          # 아직 아무것도 만들지 않았어요
print(next(c), next(c))              # 달라고 할 때마다 하나씩
print(list(c))                       # 남은 것 전부
print(list(c))                       # 다 꺼낸 뒤에는 비어 있어요
print(list(permutations([1, 2, 3], 2)))
print(list(product([0, 1], repeat=3)))
print(list(accumulate([3, 1, 4, 1])), list(accumulate([3, 1, 4, 1], initial=0)))
print(math.perm(3, 2), math.comb(4, 2), 2 ** 3)
print(max(sum(t) for t in combinations([5, 8, 2, 9], 3) if sum(t) <= 20))
```

실행 결과

```text
('A', 'B') ('A', 'C')
[('A', 'D'), ('B', 'C'), ('B', 'D'), ('C', 'D')]
[]
[(1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2)]
[(0, 0, 0), (0, 0, 1), (0, 1, 0), (0, 1, 1), (1, 0, 0), (1, 0, 1), (1, 1, 0), (1, 1, 1)]
[3, 4, 8, 9] [0, 3, 4, 8, 9]
6 6 8
19
```

마지막 줄이 처음 질문의 답이에요. 카드 5, 8, 2, 9 중 세 장의 합 가운데 20 이하에서 가장 큰 값은 19(8 + 2 + 9)예요.

## 왜 이렇게 돼요?

1. 경우를 리스트로 미리 다 만들면 메모리를 그만큼 써요. 10개의 순열만 해도 362만 개가 넘어요. 하나씩 만들면 지금 칸 번호만 기억하면 돼요.
2. 규칙이 **칸 번호**만 다루기 때문에, 입력에 같은 값이 있어도 다른 칸이면 다른 원소로 봐요. 그래서 `[1, 1, 2]` 리스트의 순열에는 같은 튜플이 두 번씩 나와요.
3. 칸 번호가 늘 오름차순으로 바뀌어서, 결과는 입력 순서 기준 사전 순으로 나와요.

## 이럴 땐 조심해요

- **경우의 수 폭발**: 10!은 약 363만, 11!은 약 4천만, 12!은 약 4억 8천만이에요. 이 글을 쓴 맥(Python 3.9)에서는 10!개를 **꺼내기만** 해도 0.3~0.5초가 걸렸어요(실행마다 달라요). 경우마다 계산까지 하면 10!이 대략 경계예요.
- **중복 입력**: 같은 값이 섞이면 결과도 중복돼요. 필요하면 `set(...)` 호출로 걸러요.
- **한 번만 써요**: 다 꺼낸 이터레이터는 비어 있어요. 두 번 쓰려면 다시 만들거나 `list(...)` 호출로 받아 둬요.
- **중간에 포기를 못 해요**: "이미 합이 넘었으면 더 고르지 않기" 같은 가지치기를 넣을 곳이 없어요. 그때는 백트래킹을 직접 써요.

```python
import math
from itertools import permutations, combinations_with_replacement
print(sum(1 for _ in permutations(range(10))), math.factorial(11), math.factorial(12))
print(list(permutations([1, 1, 2])), len(set(permutations([1, 1, 2]))))
print(list(combinations_with_replacement("AB", 2)))
```

실행 결과

```text
3628800 39916800 479001600
[(1, 1, 2), (1, 2, 1), (1, 1, 2), (1, 2, 1), (2, 1, 1), (2, 1, 1)] 3
[('A', 'A'), ('A', 'B'), ('B', 'B')]
```

::: fold
**JavaScript를 안다면**

JavaScript에는 itertools가 없어서 `function*` 문법과 `yield` 키워드로 재귀 제너레이터를 직접 써요. 이 둘은 Python 제너레이터와 같은 개념이에요. 직접 쓴 재귀에는 `if (합이 넘으면) return` 한 줄로 가지치기를 넣을 수 있어요. 가지치기가 필요 없으면 Python의 itertools 한 줄이 더 짧고, 속이 C로 짜여 있어 빨라요.
:::

## 스스로 확인해 봐요

::: check
원소 8개에서 순서 있게 3개를 고르는 경우와, 순서 없이 3개를 고르는 경우는 각각 몇 개일까요?

순열은 8 × 7 × 6 = 336개, 조합은 336 ÷ 3! = 56개예요. `math.perm(8, 3)` 호출과 `math.comb(8, 3)` 호출로 확인할 수 있어요.
:::

::: check
`product([0, 1], repeat=n)` 호출로 물건 n개의 "넣는다/안 넣는다"를 모두 만들면, n이 20일 때와 30일 때 경우는 몇 개일까요? 돌려도 될지 내 말로 판단해 보세요.

2의 20제곱은 1,048,576개(약 105만)라 돌릴 수 있어요. 2의 30제곱은 1,073,741,824개(약 10억 7천만)라 Python으로는 시간 초과예요. 이때는 DP나 반으로 나눠 푸는 방법을 생각해요.
:::

::: check
안 보고 다시 해 보기: `combinations(range(5), 3)` 호출이 내주는 처음 네 개와 마지막 하나를 칸 번호 규칙으로 적어 보세요.

(0, 1, 2), (0, 1, 3), (0, 1, 4), (0, 2, 3), …, 마지막은 (2, 3, 4)예요. 오른쪽 칸이 최대(4)가 되면 그 왼쪽 칸을 올리고, 오른쪽은 바로 다음 번호로 다시 채워요.
:::
