---
{
  "title": "메모이제이션과 타뷸레이션",
  "titleEn": "Memoization (Top-down) · Tabulation (Bottom-up)",
  "summary": "같은 점화식을 위에서 내려가며 기록하거나, 아래에서 올라가며 표로 채워요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["dp","memoization","recursion"],
  "links": [
    {"to":"algorithms/dynamic-programming","kind":"builds_on","reason":"메모이제이션과 타뷸레이션은 둘 다 동적 계획법의 점화식을 계산하는 방법이에요. 점화식과 상태 정의가 먼저 있어야 어느 쪽으로 계산할지 고를 수 있어요."},
    {"to":"algorithms/recursion-call-stack","kind":"builds_on","reason":"메모이제이션은 재귀 호출이 깊이 내려갔다가 돌아오는 길에 답을 적어요. 호출 스택이 쌓이는 모양을 알면 기록이 왜 그 순서로 생기는지 보여요."},
    {"to":"python/recursion-limit","kind":"related","reason":"메모이제이션도 처음 한 번은 n단계 깊이까지 재귀로 내려가서, n이 Python의 기본 재귀 한도 1000을 넘으면 RecursionError가 나요. 타뷸레이션은 반복문이라 이 한도와 상관없어요."},
    {"to":"javascript/closure","kind":"related","reason":"JavaScript에서 메모이제이션을 하려면 기록용 Map을 바깥 함수에 두고 안쪽 함수가 붙잡게 해요. 클로저 덕분에 호출이 끝나도 기록이 남아 다음 호출이 그대로 읽어요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., Ch. 14 Dynamic Programming (§14.1 top-down with memoization, bottom-up method)","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"functools.lru_cache — Python documentation","url":"https://docs.python.org/3/library/functools.html#functools.lru_cache","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

점화식을 세웠다면 이제 그걸 **어떤 순서로 계산할지** 정해야 해요. 점화식을 그대로 재귀 함수로 옮기면 같은 칸을 몇 번이고 다시 계산하거든요. 피보나치 수 fib(5) 하나에 함수가 15번 불려요. 해법은 두 가지예요. 재귀는 그대로 두고 답을 적어 두는 방법, 그리고 작은 칸부터 표를 채우는 방법이에요. 답은 같지만 기록 순서, 재귀 깊이, 쓰기 편함이 달라요.

## 이름부터 알고 가요

- **메모이제이션(Memoization, 하향식 Top-down)**: 큰 문제부터 재귀로 내려가고, 처음 계산한 답을 기록해 두었다가 다시 필요하면 읽는 방식이에요.
- **타뷸레이션(Tabulation, 상향식 Bottom-up)**: 기저 사례부터 작은 칸 순서로 반복문을 돌며 표를 채우는 방식이에요.
- **기저 사례(base case)**: 더 쪼개지 않고 바로 답을 아는 가장 작은 경우예요. 피보나치에선 fib(0) = 0, fib(1) = 1이에요.
- **캐시 적중(Cache Hit)**: 이미 기록된 답을 읽어서 계산을 건너뛴 경우예요. 반대는 캐시 미스(Cache Miss)예요.
- **`functools.lru_cache`**: 함수의 인자와 결과를 자동으로 기록해 주는 Python 데코레이터(함수를 감싸 기능을 더하는 도구)예요. 인자 `maxsize=None` 값을 주면 개수 제한 없이 기록해요. Python 3.9부터는 같은 일을 하는 `functools.cache` 함수도 있어요.

비유하면 메모이제이션은 "모르는 건 그때그때 찾아보고 수첩에 적어 두기", 타뷸레이션은 "교과서를 1장부터 차례로 풀어 나가기"예요.

## 한 칸씩 따라가 봐요

피보나치 수 fib(5)를 구해요. 점화식은 fib(n) = fib(n−1) + fib(n−2)예요. 처음엔 기록 사전(memo)이 비어 있고, 표(table)는 기저 사례인 0번과 1번 칸만 채워져 있어요.

::: sketch
```json
{"caption": "fib(5): 메모이제이션은 내려갔다 올라오며 적고, 타뷸레이션은 작은 칸부터 채워요", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "처음", "add": [{"id": "sh", "type": "text", "x": 24, "y": 34, "size": 19, "tone": "mute", "label": "호출 스택"}, {"id": "mh", "type": "text", "x": 236, "y": 34, "size": 19, "tone": "mute", "label": "memo: 위에서 내려가며 기록"}, {"id": "th", "type": "text", "x": 236, "y": 200, "size": 19, "tone": "mute", "label": "table: 아래에서 올라가며 채움"}, {"id": "mb", "type": "text", "x": 236, "y": 139, "size": 18, "tone": "mute", "label": "0, 1은 바로 반환"}, {"id": "tx0", "type": "text", "x": 259, "y": 228, "size": 18, "tone": "mute", "label": "0"}, {"id": "tx1", "type": "text", "x": 323, "y": 228, "size": 18, "tone": "mute", "label": "1"}, {"id": "mx2", "type": "text", "x": 387, "y": 98, "size": 18, "tone": "mute", "label": "2"}, {"id": "tx2", "type": "text", "x": 387, "y": 228, "size": 18, "tone": "mute", "label": "2"}, {"id": "mx3", "type": "text", "x": 451, "y": 98, "size": 18, "tone": "mute", "label": "3"}, {"id": "tx3", "type": "text", "x": 451, "y": 228, "size": 18, "tone": "mute", "label": "3"}, {"id": "mx4", "type": "text", "x": 515, "y": 98, "size": 18, "tone": "mute", "label": "4"}, {"id": "tx4", "type": "text", "x": 515, "y": 228, "size": 18, "tone": "mute", "label": "4"}, {"id": "mx5", "type": "text", "x": 579, "y": 98, "size": 18, "tone": "mute", "label": "5"}, {"id": "tx5", "type": "text", "x": 579, "y": 228, "size": 18, "tone": "mute", "label": "5"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "t0", "type": "box", "x": 236, "y": 246, "w": 58, "h": 46, "size": 22, "label": "0"}, {"id": "t1", "type": "box", "x": 300, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t2", "type": "box", "x": 364, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t3", "type": "box", "x": 428, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t4", "type": "box", "x": 492, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t5", "type": "box", "x": 556, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "호출 0번 · 스택 깊이 0"}], "note": "같은 점화식 fib(n) = fib(n−1) + fib(n−2)를 두 방법으로 계산해요. 위는 기록 사전(memo), 아래는 표(table)예요. 표는 기저 사례 0번과 1번 칸만 채워져 있어요.", "guess": {"ask": "fib(5)부터 부르면 memo에 맨 먼저 적히는 칸은 몇 번일까요?", "choices": ["2", "5"], "answer": ["2"]}}, {"title": "끝까지 내려가요", "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20}, {"id": "s2", "type": "box", "x": 24, "y": 220, "w": 150, "h": 34, "label": "fib(3)", "size": 20}, {"id": "s3", "type": "box", "x": 24, "y": 180, "w": 150, "h": 34, "label": "fib(2)", "size": 20}, {"id": "s4", "type": "box", "x": 24, "y": 140, "w": 150, "h": 34, "label": "fib(1)", "size": 20, "tone": "red"}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "호출 5번 · 스택 깊이 5"}], "note": "fib(5)가 fib(4)를, fib(4)가 fib(3)을… 부르며 내려가요. 스택이 5층까지 쌓였는데 memo에는 아직 아무것도 없어요. 맨 위 fib(1)은 기저 사례라 바로 1을 돌려줘요.", "guess": {"ask": "fib(2)가 계산을 마치면 memo에 몇이 적힐까요?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "memo[2] 기록", "remove": ["s4"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20}, {"id": "s2", "type": "box", "x": 24, "y": 220, "w": 150, "h": 34, "label": "fib(3)", "size": 20}, {"id": "s3", "type": "box", "x": 24, "y": 180, "w": 150, "h": 34, "label": "fib(2)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1", "tone": "red"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "호출 6번 · 스택 깊이 4"}], "note": "fib(2) = fib(1) + fib(0) = 1이에요. 처음 계산한 값이라 memo의 2번 칸에 적고, 스택에서 한 층 내려와요.", "guess": {"ask": "fib(3)을 계산할 때 fib(1)은 어떻게 얻을까요?", "choices": ["다시 계산", "memo에서 읽기"], "answer": ["다시 계산"]}}, {"title": "memo[3] 기록", "remove": ["s3"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20}, {"id": "s2", "type": "box", "x": 24, "y": 220, "w": 150, "h": 34, "label": "fib(3)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2", "tone": "red"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "호출 7번 · 스택 깊이 3"}], "note": "fib(3) = fib(2) + fib(1) = 2예요. 처음 계산한 값이라 memo의 3번 칸에 적고, 스택에서 한 층 내려와요.", "guess": {"ask": "fib(4)를 계산할 때 fib(2)는 어떻게 얻을까요?", "choices": ["다시 계산", "memo에서 읽기"], "answer": ["memo에서 읽기"]}}, {"title": "memo[4] 기록", "remove": ["s2"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20}, {"id": "s1", "type": "box", "x": 24, "y": 260, "w": 150, "h": 34, "label": "fib(4)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22, "label": "3", "tone": "red"}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "호출 8번 · 스택 깊이 2"}], "note": "fib(4) = fib(3) + fib(2)예요. fib(2)는 이미 memo에 있어서 다시 계산하지 않고 읽기만 해요(파란 칸, 캐시 적중). 4번 칸에 3을 적고 스택에서 내려와요.", "guess": {"ask": "fib(5)를 계산할 때 fib(3)은 어떻게 얻을까요?", "choices": ["다시 계산", "memo에서 읽기"], "answer": ["memo에서 읽기"]}}, {"title": "memo[5] 기록", "remove": ["s1"], "add": [{"id": "s0", "type": "box", "x": 24, "y": 300, "w": 150, "h": 34, "label": "fib(5)", "size": 20, "tone": "red"}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22, "label": "3"}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22, "label": "5", "tone": "red"}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "호출 9번 · 스택 깊이 1"}], "note": "fib(5) = fib(4) + fib(3)이에요. fib(3)은 이미 memo에 있어서 다시 계산하지 않고 읽기만 해요(파란 칸, 캐시 적중). 5번 칸에 5를 적고 스택에서 내려와요. 호출은 모두 9번이었어요(기록이 없으면 15번).", "guess": {"ask": "표로 채우면 어느 칸부터 적을까요?", "choices": ["2", "5"], "answer": ["2"]}}, {"title": "table 2~3번 칸", "remove": ["s0"], "add": [{"id": "t0", "type": "box", "x": 236, "y": 246, "w": 58, "h": 46, "size": 22, "label": "0"}, {"id": "t1", "type": "box", "x": 300, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t2", "type": "box", "x": 364, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1", "tone": "red"}, {"id": "t3", "type": "box", "x": 428, "y": 246, "w": 58, "h": 46, "size": 22, "label": "2", "tone": "red"}, {"id": "t4", "type": "box", "x": 492, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "t5", "type": "box", "x": 556, "y": 246, "w": 58, "h": 46, "size": 22}, {"id": "m2", "type": "box", "x": 364, "y": 116, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "m3", "type": "box", "x": 428, "y": 116, "w": 58, "h": 46, "size": 22, "label": "2"}, {"id": "m4", "type": "box", "x": 492, "y": 116, "w": 58, "h": 46, "size": 22, "label": "3"}, {"id": "m5", "type": "box", "x": 556, "y": 116, "w": 58, "h": 46, "size": 22, "label": "5"}, {"id": "info", "type": "text", "x": 236, "y": 356, "size": 20, "label": "반복문 · 스택 깊이 0"}], "note": "이번엔 반복문으로 작은 칸부터 채워요. table[2] = 1 + 0 = 1, table[3] = 1 + 1 = 2. 함수를 부르지 않으니 스택이 비어 있어요.", "guess": {"ask": "table[5]는 몇일까요?", "choices": ["3", "5", "8"], "answer": ["5"]}}, {"title": "table 4~5번 칸", "add": [{"id": "t0", "type": "box", "x": 236, "y": 246, "w": 58, "h": 46, "size": 22, "label": "0"}, {"id": "t1", "type": "box", "x": 300, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t2", "type": "box", "x": 364, "y": 246, "w": 58, "h": 46, "size": 22, "label": "1"}, {"id": "t3", "type": "box", "x": 428, "y": 246, "w": 58, "h": 46, "size": 22, "label": "2"}, {"id": "t4", "type": "box", "x": 492, "y": 246, "w": 58, "h": 46, "size": 22, "label": "3", "tone": "red"}, {"id": "t5", "type": "box", "x": 556, "y": 246, "w": 58, "h": 46, "size": 22, "label": "5", "tone": "red"}], "note": "table[4] = 2 + 1 = 3, table[5] = 3 + 2 = 5. 두 방법이 같은 칸을 같은 값으로 채웠어요. memo는 필요한 칸만 내려가서 찾았고, table은 처음부터 순서대로 채웠어요."}]}
```
:::

왼쪽은 메모이제이션의 호출 스택이에요. 빨간 상자가 지금 실행 중인 호출이에요. 빨간 칸은 방금 적은 값, 파란 칸은 다시 계산하지 않고 읽어 온 값(캐시 적중)이에요.

메모이제이션은 "가장 깊이 내려간 곳"에서 돌아오는 길에 적고, 타뷸레이션은 처음부터 작은 칸 순서로 적어요. 결국 같은 칸이 같은 값으로 채워져요. 코드로 세 가지를 나란히 돌려 볼게요.

```python
import sys
from functools import lru_cache

calls = {"plain": 0, "memo": 0}

def fib_plain(n):                       # 기록 없음
    calls["plain"] += 1
    if n < 2:
        return n
    return fib_plain(n - 1) + fib_plain(n - 2)

memo = {}
def fib_memo(n):                        # 위에서 내려가며 기록
    calls["memo"] += 1
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib_memo(n - 1) + fib_memo(n - 2)
        print("  기록:", n, "→", memo[n])
    return memo[n]

def fib_table(n):                       # 아래에서 올라가며 채움
    table = [0, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        table[i] = table[i - 1] + table[i - 2]
    return table

print("기록 없음:", fib_plain(5), "호출", calls["plain"], "번")
print("메모이제이션:")
print("  답", fib_memo(5), "호출", calls["memo"], "번")
print("타뷸레이션:", fib_table(5))

@lru_cache(maxsize=None)
def fib_cached(n):
    return n if n < 2 else fib_cached(n - 1) + fib_cached(n - 2)

print("lru_cache:", fib_cached(5), fib_cached.cache_info())
print("재귀 한도:", sys.getrecursionlimit())
try:
    fib_cached(1500)
except RecursionError:
    print("fib_cached(1500): RecursionError")
print("표로 구한 fib(1500)의 자릿수:", len(str(fib_table(1500)[1500])))
```

실행 결과

```text
기록 없음: 5 호출 15 번
메모이제이션:
  기록: 2 → 1
  기록: 3 → 2
  기록: 4 → 3
  기록: 5 → 5
  답 5 호출 9 번
타뷸레이션: [0, 1, 1, 2, 3, 5]
lru_cache: 5 CacheInfo(hits=3, misses=6, maxsize=None, currsize=6)
재귀 한도: 1000
fib_cached(1500): RecursionError
표로 구한 fib(1500)의 자릿수: 314
```

`lru_cache` 데코레이터는 기저 사례 0과 1까지 기록해서 미스가 6번(0~5), 적중이 3번이에요. 직접 만든 기록 사전은 2 이상만 적어서 조금 달라요.

## 왜 이렇게 돼요?

1. 메모이제이션은 **필요한 칸만** 계산해요. 큰 문제에서 출발해 실제로 부른 칸만 기록하니, 필요한 상태가 듬성듬성한 문제에서 유리해요.
2. 대신 처음 한 번은 n단계 깊이까지 재귀로 내려가야 해요. 그래서 n 값이 크면 재귀 한도에 걸려요(위의 fib(1500)).
3. 타뷸레이션은 반복문이라 깊이 걱정이 없고 함수 호출 비용도 없어요. 대신 **어떤 순서로 채워야 읽을 칸이 미리 차 있는지**를 직접 정해야 해요.

## 이럴 땐 조심해요

- **재귀 한도**: `sys.setrecursionlimit` 함수로 올릴 수 있지만, 너무 깊으면 Python 프로세스가 스택 부족으로 죽을 수 있어요. 깊이가 수만이면 타뷸레이션으로 바꾸는 편이 안전해요.
- **기록의 키**: 상태가 여러 값이면 키에도 `(i, w)` 같은 튜플로 모두 넣어야 해요. 하나라도 빠지면 다른 상태의 답을 잘못 읽어요.
- **리스트를 인자로 받는 함수**: `lru_cache` 데코레이터는 인자를 사전 키로 쓰기 때문에, 리스트처럼 해시할 수 없는 값을 넘기면 `TypeError` 오류가 나요.
- **여러 테스트 케이스**: 전역 기록 사전을 다음 입력에서 그대로 쓰면 앞 입력의 답이 섞일 수 있어요. 입력이 바뀌면 기록을 비워요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**메모이제이션**

재귀 코드에 기록 두 줄만 더하면 돼요. 필요한 칸만 계산해요. 깊이가 깊으면 재귀 한도에 걸려요.
:::
::: col
**타뷸레이션**

채우는 순서를 직접 정해야 해요. 모든 칸을 계산해요. 반복문이라 깊이 제한이 없고 보통 더 빨라요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript에는 `lru_cache` 같은 표준 데코레이터가 없어서 기록을 직접 둬요. 기록용 `Map` 객체를 바깥 함수에 두고 안쪽 함수가 붙잡게(클로저) 하면, 호출이 끝나도 기록이 남아요.

```javascript
function makeFib() {
  const memo = new Map();          // the record the closure holds on to
  return function fib(n) {
    if (n < 2) return n;
    if (!memo.has(n)) memo.set(n, fib(n - 1) + fib(n - 2));
    return memo.get(n);
  };
}
const fib = makeFib();
console.log(fib(5), fib(50));
```

실행 결과

```text
5 12586269025
```
:::

## 스스로 확인해 봐요

::: check
fib(5)에서 기록이 없으면 호출이 15번, 메모이제이션이면 9번이에요. 9번 중 계산을 건너뛴 호출은 어떤 것일까요?

fib(4) 안에서 부른 fib(2)와, fib(5) 안에서 부른 fib(3)이에요. 둘 다 이미 기록 사전에 있어서 바로 읽었어요. 나머지는 처음 계산한 호출과 기저 사례 fib(1), fib(0) 호출이에요.
:::

::: check
n = 100,000인 점화식을 풀어야 해요. 메모이제이션과 타뷸레이션 중 무엇을 고르고, 왜 그럴까요?

타뷸레이션이에요. 메모이제이션은 처음에 10만 단계 깊이의 재귀가 필요해서 기본 한도 1000을 넘고, 한도를 올려도 스택이 위험해요.
:::

::: check
안 보고 다시 만들어 보기: 표를 채우는 `fib_table` 함수를 다시 써 보세요. 표의 처음 상태와 반복 범위는 무엇일까요?

처음 상태는 `[0, 1]` 뒤에 0을 채운 길이 n + 1의 리스트예요. 그리고 번호(i)를 2부터 n까지 늘리며 앞의 두 칸을 더해 i번 칸을 채워요.
:::
