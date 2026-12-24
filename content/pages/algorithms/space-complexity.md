---
{
  "title": "공간 복잡도",
  "titleEn": "Space Complexity",
  "summary": "입력이 커질 때 한꺼번에 들고 있어야 하는 메모리가 어떻게 늘어나는지 봐요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["complexity","memory","analysis"],
  "links": [
    {"to":"algorithms/time-complexity","kind":"builds_on","reason":"공간 복잡도는 시간 복잡도와 같은 빅오 표기를 써요. 세는 것만 '일한 횟수'에서 '동시에 들고 있는 값의 수'로 바뀌어서, 빅오를 먼저 알면 바로 읽혀요."},
    {"to":"algorithms/recursion-call-stack","kind":"then","reason":"재귀 호출은 끝나지 않은 호출마다 프레임을 콜 스택에 쌓아요. 그래서 깊이가 N인 재귀는 변수 하나 없어도 공간 복잡도가 O(N)이 돼요."},
    {"to":"algorithms/memoization-tabulation","kind":"then","reason":"타뷸레이션의 DP 표는 공간을 써서 시간을 벌어요. 바로 앞 몇 줄만 읽는 점화식이면 표를 굴려 공간 복잡도를 줄일 수 있어요."},
    {"to":"python/names-objects","kind":"related","reason":"Python 리스트 칸에는 값이 아니라 객체를 가리키는 참조가 들어 있어요. 그래서 [0] * N은 가볍고 list(range(N))은 정수 객체 N개를 새로 만들어 공간 복잡도의 상수가 크게 달라져요."}
  ],
  "sources": [
    {"title":"sys.getsizeof — Python documentation","url":"https://docs.python.org/3/library/sys.html#sys.getsizeof","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"tracemalloc — Trace memory allocations","url":"https://docs.python.org/3/library/tracemalloc.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

답은 맞았는데 "메모리 초과"로 떨어지면 무엇을 고쳐야 할까요? 코딩 테스트 문제에는 시간 제한 옆에 **메모리 제한**(예: 256MB)이 적혀 있어요. 이걸 넘으면 답이 맞아도 틀린 것으로 쳐요.

게다가 Python은 값 하나가 생각보다 무거워요. 다른 언어에서는 넉넉한 표가 Python에서는 넘치기도 하죠. 그래서 풀이를 고를 때 "이 표를 통째로 들고 있어야 할까, 몇 칸만 있으면 될까?"를 먼저 따져 봐요.

## 이름부터 알고 가요

- **공간 복잡도(Space Complexity)**: 입력 크기 N이 커질 때 필요한 메모리가 늘어나는 모양. 시간 복잡도와 같은 빅오(Big-O) 표기로 적어요. O(N)은 "N에 비례해 늘어요", O(1)은 "N이 커져도 그대로예요"라는 뜻이에요.
- **보조 공간(Auxiliary Space)**: 입력을 담는 공간을 빼고, 풀이가 **더** 쓰는 공간. 보통 이걸 따져요.
- **참조(Reference)**: Python 리스트 한 칸에 든 것. 값 자체가 아니라 값이 있는 곳을 가리키는 주소예요. 64비트 기계에서 한 칸에 8바이트예요.
- **메모리 초과(Memory Limit Exceeded)**: 프로그램이 제한보다 많은 메모리를 써서 받는 채점 결과.

책상에 비유하면, 공간 복잡도는 "계산하는 동안 책상에 한꺼번에 펼쳐 둔 종이 수"예요. 다 본 종이를 치우면 책상이 넓어지죠.

## 한 칸씩 따라가 봐요

피보나치 수(Fibonacci number)는 앞 두 수를 더해 다음 수를 만드는 수열이에요. 0, 1, 1, 2, 3, 5, … 이렇게 가죠. 다섯 번째 값을 두 방법으로 구해 볼게요.

- **표 방식**: 길이 6짜리 표(`dp`)에 값을 모두 적어요. 처음엔 [0, 1, 0, 0, 0, 0]이에요.
- **두 변수 방식**: 변수 두 개(`prev`, `cur`)만 써요. 처음엔 (0, 1)이에요.

사건은 "다음 값 하나 계산하기"예요. 그때마다 두 방식이 무엇을 들고 있는지 봐요.

::: sketch
```json
{"caption": "피보나치 5번째 값: 표 방식과 두 변수 방식이 들고 있는 값", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "처음", "add": [{"id": "l1", "type": "text", "x": 24, "y": 84.0, "label": "표 dp"}, {"id": "l2", "type": "text", "x": 24, "y": 238.0, "label": "두 변수"}, {"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 0"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 1"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "표: 값 6개 · 다시 안 읽을 값 0개"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "두 변수: 값 2개"}, {"id": "i0", "type": "text", "x": 157.0, "y": 126, "size": 18, "tone": "mute", "label": "0"}, {"id": "i1", "type": "text", "x": 235.0, "y": 126, "size": 18, "tone": "mute", "label": "1"}, {"id": "i2", "type": "text", "x": 313.0, "y": 126, "size": 18, "tone": "mute", "label": "2"}, {"id": "i3", "type": "text", "x": 391.0, "y": 126, "size": 18, "tone": "mute", "label": "3"}, {"id": "i4", "type": "text", "x": 469.0, "y": 126, "size": 18, "tone": "mute", "label": "4"}, {"id": "i5", "type": "text", "x": 547.0, "y": 126, "size": 18, "tone": "mute", "label": "5"}], "note": "표는 처음부터 6칸을 모두 잡아 둬요. 두 변수는 (prev, cur) = (0, 1)에서 시작해요.", "guess": {"ask": "dp[2]에는 어떤 값을 적을까요?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "i = 2: dp[2] 계산", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "blue", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 1", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 1", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "표: 값 6개 · 다시 안 읽을 값 0개"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "두 변수: 값 2개"}], "note": "dp[2] = dp[1] + dp[0] = 1 + 0 = **1**. 두 변수는 (prev, cur) = (1, 1)로 덮어써요.", "guess": {"ask": "다음에 (prev, cur)는 어떻게 될까요?", "choices": ["(2, 1)", "(1, 2)", "(1, 1)"], "answer": ["(1, 2)"]}}, {"title": "i = 3: dp[3] 계산", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 1", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 2", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "표: 값 6개 · 다시 안 읽을 값 1개"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "두 변수: 값 2개"}], "note": "dp[3] = dp[2] + dp[1] = 1 + 1 = **2**. 두 변수는 (prev, cur) = (1, 2)로 덮어써요. 흐린 칸 1개는 다시 읽을 일이 없는데도 ==표에 남아 있어요==.", "guess": {"ask": "i = 4이 끝나면 다시 안 읽을 칸은 몇 개일까요?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "i = 4: dp[4] 계산", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "0"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 2", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 3", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "표: 값 6개 · 다시 안 읽을 값 2개"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "두 변수: 값 2개"}], "note": "dp[4] = dp[3] + dp[2] = 2 + 1 = **3**. 두 변수는 (prev, cur) = (2, 3)로 덮어써요. 흐린 칸 2개는 다시 읽을 일이 없는데도 ==표에 남아 있어요==.", "guess": {"ask": "dp[5]는 얼마일까요?", "choices": ["4", "5", "6"], "answer": ["5"]}}, {"title": "i = 5: dp[5] 계산", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 3", "tone": "red", "fill": "hachure"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 5", "tone": "red", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "표: 값 6개 · 다시 안 읽을 값 3개"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "두 변수: 값 2개"}], "note": "dp[5] = dp[4] + dp[3] = 3 + 2 = **5**. 두 변수는 (prev, cur) = (3, 5)로 덮어써요. 흐린 칸 3개는 다시 읽을 일이 없는데도 ==표에 남아 있어요==."}, {"title": "n이 커지면", "add": [{"id": "c0", "type": "box", "x": 130, "y": 60, "w": 64, "h": 48, "label": "0", "tone": "done"}, {"id": "c1", "type": "box", "x": 208, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c2", "type": "box", "x": 286, "y": 60, "w": 64, "h": 48, "label": "1", "tone": "done"}, {"id": "c3", "type": "box", "x": 364, "y": 60, "w": 64, "h": 48, "label": "2", "tone": "done"}, {"id": "c4", "type": "box", "x": 442, "y": 60, "w": 64, "h": 48, "label": "3", "tone": "done"}, {"id": "c5", "type": "box", "x": 520, "y": 60, "w": 64, "h": 48, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "vprev", "type": "box", "x": 130, "y": 214, "w": 150, "h": 48, "label": "prev = 3"}, {"id": "vcur", "type": "box", "x": 300, "y": 214, "w": 150, "h": 48, "label": "cur = 5", "tone": "blue", "fill": "hachure"}, {"id": "n1", "type": "text", "x": 130, "y": 160, "size": 19, "label": "n = 1,000,000이면 표는 1,000,001칸", "tone": "red"}, {"id": "n2", "type": "text", "x": 130, "y": 294, "size": 19, "label": "n = 1,000,000이어도 두 변수는 2칸", "tone": "red"}], "note": "답은 5이에요. 표는 n + 1칸으로 늘어서 **O(N)**, 두 변수는 n과 상관없이 2칸이라 **O(1)** 공간이에요."}]}
```
:::

위 줄이 표, 아래 두 칸이 두 변수예요. 빨간 칸은 이번에 새로 적은 값, 파란 칸은 이번에 읽은 값, 흐린 칸은 다시 읽을 일이 없는데도 자리를 차지하고 있는 값이에요.

코드로 돌려 보면 답은 같고, 들고 있는 값의 개수만 달라요.

```python
def fib_table(n):
    dp = [0] * (n + 1)           # 값 n + 1개를 모두 들고 있어요: O(N) 공간
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n], len(dp)

def fib_two(n):
    prev, cur = 0, 1             # 값 2개만 들고 있어요: O(1) 공간
    for _ in range(n - 1):
        prev, cur = cur, prev + cur
    return cur, 2

print(fib_table(5), fib_two(5))
print(fib_table(10), fib_two(10))
print(fib_table(90)[0] == fib_two(90)[0])
```

실행 결과

```text
(5, 6) (5, 2)
(55, 11) (55, 2)
True
```

괄호 안 앞의 수가 답, 뒤의 수가 들고 있던 값의 개수예요. n이 커지면 표는 n + 1개로 늘고, 두 변수는 계속 2개예요.

## 왜 이렇게 돼요?

1. 메모리는 "지금 이 순간 살아 있는 값"만 차지해요. 다 쓴 값을 덮어쓰거나 버리면 그 자리를 다시 써요.
2. 그래서 공간 복잡도는 한 시점에 **동시에** 들고 있는 값의 최대 개수로 세요. 표 방식은 n + 1개, 두 변수 방식은 언제나 2개예요.
3. 무엇을 버려도 되는지는 다음 계산이 무엇을 읽는지가 정해요. 피보나치는 바로 앞 두 값만 읽으니 나머지를 버려도 돼요. 아무 앞 값이나 다시 읽어야 하는 문제라면 표를 들고 있어야 하고요.

## 이럴 땐 조심해요

- **재귀도 공간을 써요.** 깊이 N까지 들어가는 재귀는 끝나지 않은 호출 N개의 기록(프레임)을 동시에 들고 있어요. 변수가 하나도 없어도 O(N)이에요.
- **Python 값은 무거워요.** 정수 객체 하나가 28바이트, 리스트 한 칸이 8바이트예요. 같은 100만 칸이라도 무엇을 담느냐에 따라 4배 넘게 차이 나요.

```python
import sys, tracemalloc

print(sys.getsizeof(7), sys.getsizeof(10**20))   # 정수 객체 하나의 바이트 수
print(sys.getsizeof([0] * 1_000_000))            # 칸 100만 개짜리 리스트 자체

def measure(make):
    tracemalloc.start()
    data = make()
    size, peak = tracemalloc.get_traced_memory()
    tracemalloc.stop()
    return round(peak / 1_000_000, 1)

n = 1_000_000
print("[0] * N        :", measure(lambda: [0] * n), "MB")
print("list(range(N)) :", measure(lambda: list(range(n))), "MB")
print("1000 x 1000 표 :", measure(lambda: [[0] * 1000 for _ in range(1000)]), "MB")
```

실행 결과

```text
28 36
8000056
[0] * N        : 8.0 MB
list(range(N)) : 36.0 MB
1000 x 1000 표 : 8.1 MB
```

`[0] * N` 리스트는 100만 칸이 모두 같은 정수 객체 0 하나를 가리켜서 칸 값(8바이트 × 100만)만 들어요. `list(range(N))` 리스트는 서로 다른 정수 객체 100만 개(하나에 28바이트)를 새로 만들어서 36MB예요. 1000 × 1000 표도 칸이 100만 개라 8MB 남짓이에요. Python 3.9, 64비트 macOS에서 잰 값이에요.

- **2차원 표 함정**: `[[0] * m] * n` 표현은 같은 줄 하나를 n번 가리켜요. 한 칸을 바꾸면 모든 줄이 함께 바뀌죠. 줄마다 새로 만드는 `[[0] * m for _ in range(n)]` 형태를 써요.
- **시간과 맞바꾸기**: 메모이제이션과 누적 합은 공간을 써서 시간을 버는 방법이에요. 메모리 제한이 빠듯하면 거꾸로 다시 계산하는 쪽을 고르기도 해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**표를 통째로 (O(N) 공간)**

지나간 값을 아무 때나 다시 볼 수 있어요. "세 번째 값이 뭐였지?" 같은 질문에도 바로 답해요.
:::
::: col
**두 칸만 굴리기 (O(1) 공간)**

가볍지만 지나간 값은 사라져요. 마지막 답 하나만 필요할 때 써요.
:::
::::

::: fold
**JavaScript를 안다면**

빅오는 같고 상수가 달라요. V8 엔진은 작은 정수만 든 배열을 객체 없이 촘촘하게 담아요. 그래서 같은 100만 개라도 Python `list(range(N))` 리스트(36MB)보다 훨씬 가벼워요.

```javascript
// node --expose-gc
globalThis.gc();
const before = process.memoryUsage().heapUsed;
const a = Array.from({ length: 1_000_000 }, (_, i) => i);   // 작은 정수 100만 개
const after = process.memoryUsage().heapUsed;
console.log(a.length, "칸,", Math.round((after - before) / 1e6), "MB");
```

실행 결과

```text
1000000 칸, 8 MB
```

`node --expose-gc` 옵션으로 Node v26에서 잰 값이에요. 재귀 호출이 프레임을 쌓는 원리는 두 언어가 같아요.
:::

## 스스로 확인해 봐요

::: check
`fib_two` 함수는 n이 100만이어도 왜 값 2개만으로 충분할까요? 내 말로 설명해 보세요.

다음 값을 만들 때 바로 앞 두 값만 읽기 때문이에요. 그보다 앞의 값은 다시 읽히지 않으니 덮어써도 돼요.
:::

::: check
깊이 N까지 들어가는 재귀 DFS의 보조 공간은 얼마일까요? 방문 표시는 빼고 답해 보세요.

O(N)이에요. 끝나지 않은 호출마다 프레임(지역 변수, 돌아갈 자리)이 스택에 남아서 동시에 N개까지 쌓여요.
:::

::: check
N × M 크기의 DP 표에서 i번째 줄이 (i − 1)번째 줄만 읽는다면, 공간을 얼마로 줄일 수 있을까요?

O(M)이에요. 줄 두 개(이전 줄, 지금 줄)만 번갈아 쓰면 돼요.
:::
