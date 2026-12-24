---
{
  "title": "재귀 한도와 RecursionError",
  "titleEn": "sys.setrecursionlimit · RecursionError",
  "summary": "호출 스택이 한도보다 깊어지면 멈추는 규칙과, 한도를 올리면 생기는 일이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["recursion","call-stack","dfs"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-12-01",
  "links": [
    {"to":"algorithms/recursion-call-stack","kind":"builds_on","reason":"재귀 호출마다 호출 스택에 프레임이 하나씩 쌓이고, 돌아올 때 하나씩 빠져요. 재귀 한도는 그 프레임 수에 건 상한이에요."},
    {"to":"algorithms/dfs","kind":"related","reason":"재귀 DFS는 경로 길이만큼 깊어져요. 한 줄로 길게 이어진 그래프나 큰 격자에서는 한도를 넘으니, 리스트를 스택으로 쓰는 반복 DFS로 써요."},
    {"to":"algorithms/union-find","kind":"related","reason":"경로 압축 find를 재귀로 쓰면 사슬 길이만큼 깊어져요. rank로 합쳐 높이를 log N 이하로 지키거나 반복문 find를 쓰면 한도에 닿지 않아요."},
    {"to":"algorithms/memoization-tabulation","kind":"related","reason":"lru_cache 메모이제이션도 재귀라 한도에 걸려요. 깊으면 작은 문제부터 표를 채우는 타뷸레이션으로 바꿔 호출 스택을 쓰지 않아요."},
    {"to":"algorithms/boj-1260","kind":"applies","reason":"정점이 최대 1,000개라, 한 줄로 이어진 입력에서 재귀 DFS 깊이가 기본 한도 1,000 근처까지 가요."}
  ],
  "sources": [
    {"title":"sys — sys.setrecursionlimit()","url":"https://docs.python.org/3/library/sys.html#sys.setrecursionlimit","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"What's New In Python 3.11 — Inlined Python function calls","url":"https://docs.python.org/3/whatsnew/3.11.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"What's New In Python 3.12 — sys (recursion limit)","url":"https://docs.python.org/3/whatsnew/3.12.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"threading — threading.stack_size()","url":"https://docs.python.org/3/library/threading.html#threading.stack_size","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"백준 1260 DFS와 BFS (입력 제한 N ≤ 1,000)","url":"https://www.acmicpc.net/problem/1260","publisher":"Baekjoon Online Judge","kind":"data","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

재귀로 짠 깊이 우선 탐색(Depth-First Search, DFS)이 왜 점 1,000개짜리 입력에서 갑자기 멈출까요? DFS는 한 길로 끝까지 들어갔다가 돌아오는 탐색이에요.

재귀로 쓴 코드는 짧고 읽기 쉬워요. 그런데 Python은 재귀가 1,000겹 가까이 깊어지면 `RecursionError` 예외를 내고 멈춰요. 이 글의 예시 함수는 Python 3.9에서 정확히는 1000이 아니라 **depth(998)에서 처음** 멈춰요. 왜 998인지는 아래에서 칸을 세어 볼게요. 점 1,000개가 한 줄로 이어진 그래프만 들어와도 닿는 깊이예요.

그래서 한도를 `sys.setrecursionlimit(10**6)` 한 줄로 확 올리면, 이번에는 오류 메시지도 없이 프로그램이 통째로 죽을 수 있어요(아래에서 직접 재현해요). 한도가 **무엇을 세는지**, **왜 있는지** 알아야 언제 올리고 언제 반복문으로 바꿀지 고를 수 있어요.

## 이름부터 알고 가요

- **재귀(recursion)**: 함수가 자기 자신을 다시 부르는 거예요. 큰 문제를 같은 모양의 작은 문제로 줄여 가며 풀 때 써요.
- **기저 사례(base case)**: 더 부르지 않고 바로 답을 돌려주는 경우예요. 이게 없으면 재귀가 끝나지 않아요.
- **호출 스택(call stack)**: 실행 중인 함수 호출들을 쌓아 둔 곳이에요. 맨 위가 지금 실행 중인 호출이에요.
- **스택 프레임(stack frame)**: 호출 하나의 기록이에요. 지역 변수와 "끝나면 돌아갈 자리"가 들어 있어요. 이 글에서는 그냥 "칸"이라고 부를게요.
- **재귀 한도(recursion limit)**: Python 인터프리터 스택이 깊어질 수 있는 최대치예요. `sys.getrecursionlimit()` 함수로 보고 `sys.setrecursionlimit(n)` 함수로 바꿔요. 기본값은 1000이에요.
- **예외(exception)와 `RecursionError`**: 예외는 "정상 흐름으로는 더 갈 수 없어요"라는 신호이고, `try`/`except` 문으로 잡아서 처리할 수 있어요. RecursionError는 깊이가 한도를 넘을 때 나는 예외로, RuntimeError의 한 종류예요.
- **C 스택(C stack)과 세그멘테이션 오류(segmentation fault)**: 가장 널리 쓰는 Python 구현인 CPython은 C 언어로 짜여 있어요. C 함수 호출도 운영체제가 준 스택 공간을 쓰는데, 그 공간을 넘으면 운영체제가 프로그램을 강제로 끝내요. 이게 세그멘테이션 오류예요.

비유하면 호출 스택은 **접시 쌓기**예요. 맨 나중에 올린 접시를 맨 먼저 내려요. 재귀 한도는 "선반 높이"이고, 접시가 와르르 무너지기 전에 Python이 먼저 "그만!" 하고 외치는 소리가 RecursionError예요.

## 처음엔 이렇게 생겼어요

단계를 눈으로 따라가려고 한도를 **8**로 줄였어요. 함수 `depth(n)` 하나는 자기 자신을 n번 불러서 n을 돌려줘요.

```python
import sys
sys.setrecursionlimit(8)          # 일부러 작게
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
```

`0 if n == 0 else 1 + depth(n - 1)` 한 줄은 "n이 0이면 0, 아니면 1 + depth(n − 1)"이라는 뜻이에요. n이 0인 경우가 기저 사례예요.

처음에는 파일 전체를 실행하는 모듈 칸(`<module>`) 하나만 있어요.

| 호출 스택 (아래 → 위) | 깊이 | 한도 |
|---|---|---|
| `<module>` | 1 | 8 |

## 한 칸씩 따라가 봐요

규칙은 이래요. **함수를 부르면 칸이 하나 쌓이고 깊이가 1 늘어나요. 돌아오면 하나 빠져요. 깊이가 한도를 넘는 순간 RecursionError가 나요.** 그리고 Python 3.9에서는 `n == 0` 같은 비교도 C 코드 안에서 잠깐 한 칸을 써요.

::: sketch
```json
{"caption": "한도 8에서 depth(6)을 부를 때 호출 스택이 쌓이다 넘치는 모습", "kind": "frames", "width": 640, "height": 440, "frames": [{"title": "처음", "add": [{"id": "lim", "type": "line", "x": 150, "y": 99, "x2": 420, "y2": 99, "tone": "red"}, {"id": "f1", "type": "box", "x": 170, "y": 382, "w": 230, "h": 34, "label": "<module>", "tone": "ink", "size": 20}, {"id": "limt", "type": "text", "x": 430, "y": 99, "label": "한도 = 8", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "깊이 1 · 한도 8", "size": 20}], "note": "한도를 일부러 **8**로 줄였어요. 지금은 파일 전체를 실행하는 모듈 칸(<module>) 하나뿐이라 깊이가 1이에요.", "guess": {"ask": "depth(6)이 depth(1)까지 부르면 깊이는 몇일까요?", "choices": ["6", "7", "8"], "answer": ["7"]}}, {"title": "depth(6)~depth(1)", "add": [{"id": "f2", "type": "box", "x": 170, "y": 342, "w": 230, "h": 34, "label": "depth(6) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f3", "type": "box", "x": 170, "y": 302, "w": 230, "h": 34, "label": "depth(5) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f4", "type": "box", "x": 170, "y": 262, "w": 230, "h": 34, "label": "depth(4) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f5", "type": "box", "x": 170, "y": 222, "w": 230, "h": 34, "label": "depth(3) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f6", "type": "box", "x": 170, "y": 182, "w": 230, "h": 34, "label": "depth(2) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f7", "type": "box", "x": 170, "y": 142, "w": 230, "h": 34, "label": "depth(1) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "depth(6) → … → depth(1): 깊이 7", "size": 20}], "note": "부를 때마다 칸(스택 프레임)이 하나씩 위로 쌓여요. 노란 칸은 모두 '1 + 아래 결과'를 계산하다 멈춰서 **기다리는** 중이에요. 깊이는 7이에요.", "guess": {"ask": "depth(0)까지 부르면 한도 8를 넘을까요?", "choices": ["넘어요", "아직 안 넘어요"], "answer": ["아직 안 넘어요"]}}, {"title": "depth(0)", "add": [{"id": "f8", "type": "box", "x": 170, "y": 102, "w": 230, "h": 34, "label": "depth(0)", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "depth(0): 깊이 8 = 한도", "size": 20}], "note": "depth(0)이 맨 위에 올라와 깊이가 **8**, 한도와 같아요. 한도는 '넘으면' 멈추는 거라 아직은 괜찮아요.", "guess": {"ask": "depth(0)이 n == 0을 비교하면 어떻게 될까요?", "choices": ["0을 돌려줘요", "RecursionError"], "answer": ["RecursionError"]}}, {"title": "n == 0 비교", "add": [{"id": "f8", "type": "box", "x": 170, "y": 102, "w": 230, "h": 34, "label": "depth(0)", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f9", "type": "box", "x": 170, "y": 62, "w": 230, "h": 34, "label": "n == 0 비교", "tone": "red", "size": 20}, {"id": "err", "type": "text", "x": 430, "y": 66, "label": "RecursionError", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "n == 0 비교: 깊이 9 > 한도 8", "size": 20}], "note": "depth(0)이 n == 0을 비교하는 순간, Python 3.9에서는 비교도 잠깐 한 칸을 써요. 깊이 **9 > 8**이라 **RecursionError** 예외가 나요."}, {"title": "예외가 모듈 칸까지", "remove": ["f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "err"], "add": [{"id": "msg1", "type": "text", "x": 40, "y": 190, "label": "RecursionError: maximum recursion depth exceeded", "tone": "red", "size": 18}, {"id": "msg2", "type": "text", "x": 40, "y": 218, "label": "in comparison", "tone": "red", "size": 18}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "except 절이 잡았어요: 깊이 1", "size": 20}], "note": "예외는 칸을 하나씩 빠져나가며 아래로 내려가 모듈 칸의 except 절에 잡혀요. 메시지 끝의 **in comparison**은 마지막 한 칸이 비교였다는 뜻이에요.", "guess": {"ask": "depth(5)를 부르면 비교 칸은 깊이 몇일까요?", "choices": ["7", "8", "9"], "answer": ["8"]}}, {"title": "depth(5)는?", "remove": ["msg1", "msg2"], "add": [{"id": "f2", "type": "box", "x": 170, "y": 342, "w": 230, "h": 34, "label": "depth(5) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f3", "type": "box", "x": 170, "y": 302, "w": 230, "h": 34, "label": "depth(4) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f4", "type": "box", "x": 170, "y": 262, "w": 230, "h": 34, "label": "depth(3) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f5", "type": "box", "x": 170, "y": 222, "w": 230, "h": 34, "label": "depth(2) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f6", "type": "box", "x": 170, "y": 182, "w": 230, "h": 34, "label": "depth(1) · 1 + ?", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f7", "type": "box", "x": 170, "y": 142, "w": 230, "h": 34, "label": "depth(0)", "tone": "yellow", "size": 20, "fill": "hachure"}, {"id": "f8", "type": "box", "x": 170, "y": 102, "w": 230, "h": 34, "label": "n == 0 비교", "tone": "red", "size": 20}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "depth(5): 비교 칸이 깊이 8 ≤ 한도 8", "size": 20}], "note": "이번엔 depth(5)를 불러요. 칸이 하나 적어서 비교 칸이 깊이 **8**, 한도와 같아요. 넘지 않았어요.", "guess": {"ask": "depth(5)는 통과할까요?", "choices": ["통과해요", "RecursionError"], "answer": ["통과해요"]}}, {"title": "되돌아오기", "remove": ["f2", "f3", "f4", "f5", "f6", "f7", "f8"], "add": [{"id": "res", "type": "text", "x": 40, "y": 200, "label": "depth(5) = 5", "tone": "red", "size": 24}, {"id": "st", "type": "text", "x": 24, "y": 28, "label": "모두 돌아왔어요: 깊이 1", "size": 20}], "note": "depth(0)이 0을 돌려주면 칸이 하나씩 빠지며 1, 2, … 를 돌려줘요. 마지막에 ==depth(5) = 5== 결과를 받고 깊이 1로 돌아와요."}]}
```
:::

노란 칸은 아래 결과를 기다리는 호출이고, 빨간 칸은 지금 막 실행 중인 곳이에요. 빨간 가로선 위로 칸이 올라가면 한도를 넘은 거예요.

실제로 돌려서 확인해요.

```python
import sys
sys.setrecursionlimit(8)
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
print(depth(3), depth(5))
try:
    depth(6)
except RecursionError as e:
    print("RecursionError:", e)
sys.setrecursionlimit(1000)            # 기본값으로 되돌려요
print(depth(997))
try:
    depth(998)
except RecursionError as e:
    print("RecursionError:", e)
```

실행 결과

```text
3 5
RecursionError: maximum recursion depth exceeded in comparison
997
RecursionError: maximum recursion depth exceeded in comparison
```

기본 한도 1000에서도 셈법은 같아요. depth(997)은 모듈 칸 1 + depth(997)~depth(0) 998칸 = 999칸, 비교 한 칸을 더해 1000칸이라 통과해요. depth(998)은 1000칸에 비교 한 칸을 더해 **1001 > 1000**이라 멈춰요.

## 왜 이렇게 돼요?

1. CPython 3.9는 Python 함수를 부를 때마다 C로 된 실행 함수를 한 번 더 불러요. 그래서 Python 재귀가 깊어지면 **C 스택**도 같이 깊어져요.
2. C 스택을 넘으면 Python이 예외를 만들 틈도 없이 운영체제가 프로그램을 끝내요.
3. 그래서 Python은 C 스택이 넘치기 **전에** 칸 수로 멈추는 안전장치를 둬요. 공식 문서도 "이 한도는 무한 재귀가 C 스택을 넘쳐 Python이 죽는 것을 막는다", "너무 높은 한도는 크래시로 이어질 수 있다"고 써요.
4. 1000은 대부분의 플랫폼에서 안전한 작은 값이에요. 얼마까지 안전한지는 플랫폼의 스택 크기에 달려 있어서 Python이 미리 알 수 없어요.

::: why
한도는 "재귀는 나빠요"라는 규칙이 아니에요. "C 스택이 넘치기 전에, 잡을 수 있는 오류로 멈춰요"라는 규칙이에요. 한도를 올리면 그 안전장치를 끄는 셈이에요.
:::

## 이럴 땐 조심해요

**한도를 올려도 C 스택은 그대로예요.** 아래는 한도를 10**6(백만)으로 올리고 깊이 3만과 4만을 각각 다른 프로세스로 돌려 본 거예요.

```python
import subprocess, sys
code = """
import sys
sys.setrecursionlimit(10**6)
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
print(depth(N))
"""
for n in (30_000, 40_000):
    r = subprocess.run([sys.executable, "-c", code.replace("N", str(n))],
                       capture_output=True, text=True)
    how = "정상 종료" if r.returncode == 0 else "운영체제가 강제 종료" if r.returncode < 0 else "오류로 종료"
    print(f"깊이 {n}: {how}, 출력 {r.stdout.strip() or '(없음)'}, "
          f"Python 오류 메시지 {'있음' if 'Traceback' in r.stderr else '없음'}")
```

실행 결과

```text
깊이 30000: 정상 종료, 출력 30000, Python 오류 메시지 없음
깊이 40000: 운영체제가 강제 종료, 출력 (없음), Python 오류 메시지 없음
```

종료 코드가 음수면 운영체제가 신호(signal)를 보내 끝냈다는 뜻이에요. 이 맥(Apple 칩, Python 3.9, 기본 스택 약 8MB)에서는 −11, 즉 신호 11(SIGSEGV, 세그멘테이션 오류)이었어요. 같은 맥에서도 x86 번역 계층(Rosetta)으로 띄운 Python은 신호 6(SIGABRT)으로 끝났어요. 어느 쪽이든 Python의 오류 메시지는 한 줄도 없어요. 몇 겹에서 죽는지도 기계와 버전마다 달라요. 이 맥에서는 3만 겹은 통과하고 3만 5천 겹부터 죽었어요.

**고치는 방법 세 가지**

- **반복문과 리스트 스택으로 바꾸기**: 가장 안전해요. 호출 스택 대신 리스트를 스택으로 쓰면 메모리가 허락하는 만큼 깊이 들어갈 수 있어요.
- **스레드 스택 키우기**: `threading.stack_size` 함수로 새 스레드(thread, 한 프로그램 안에서 따로 도는 실행 흐름)의 스택을 크게 잡고, 그 스레드에서 재귀를 돌려요. 아래에서 512MB로 깊이 20만이 통과했어요. 채점 환경이 이걸 허용하는지는 따로 확인해야 해요.
- **메모이제이션 재귀는 더 빨리 걸려요**: 3.9에서 `@lru_cache` 표시를 붙인 같은 모양의 함수는 499에서 멈췄어요. 이 표시는 데코레이터(decorator)라고 하는데, 함수를 한 겹 감싸서 이미 계산한 답을 기억하게 해 줘요. 감싼 함수를 거치면서 호출마다 칸을 더 쓰는 것으로 보여요. 깊으면 작은 문제부터 표를 채우는 타뷸레이션(tabulation)으로 바꿔요.

```python
import sys, threading
from functools import lru_cache
N = 200_000
adj = [[i + 1] for i in range(N)] + [[]]     # 0 → 1 → … → N 한 줄 그래프
seen = [False] * (N + 1)
stack, count = [0], 0                         # 1) 반복 DFS: 리스트가 스택
seen[0] = True
while stack:
    u = stack.pop(); count += 1
    for v in adj[u]:
        if not seen[v]:
            seen[v] = True; stack.append(v)
print("반복 DFS 방문", count)

sys.setrecursionlimit(10**6)                  # 2) 큰 스택의 스레드에서 재귀
threading.stack_size(512 * 1024 * 1024)
def depth(n):
    return 0 if n == 0 else 1 + depth(n - 1)
out = []
t = threading.Thread(target=lambda: out.append(depth(N)))
t.start(); t.join()
print("스레드 재귀", out)

sys.setrecursionlimit(1000)                   # 3) lru_cache는 한도의 절반쯤
@lru_cache(maxsize=None)
def chain(n):
    return 0 if n == 0 else 1 + chain(n - 1)
for n in (498, 499):
    chain.cache_clear()
    try:
        print("lru_cache", n, chain(n))
    except RecursionError as e:
        print("lru_cache", n, "RecursionError:", e)
```

실행 결과

```text
반복 DFS 방문 200001
스레드 재귀 [200000]
lru_cache 498 498
lru_cache 499 RecursionError: maximum recursion depth exceeded
```

**버전에 따라 달라요.** 공식 "새 기능" 문서에 따르면 3.11부터는 Python 함수가 Python 함수를 부를 때 대부분 C 스택을 쓰지 않아요. 3.12부터는 재귀 한도가 Python 코드에만 적용되고, 내장 함수는 다른 장치로 보호돼요. 실제로 이 맥의 3.12.0(x86 번역 계층으로 실행)에서는 한도를 백만으로 올리자 10만 겹도 통과했어요. 한도 1000에서는 depth(998)까지 되고 depth(999)에서 멈췄으며, 메시지에 "in comparison"이 붙지 않았어요. 이 글의 다른 숫자는 모두 3.9에서 잰 거예요. 채점 서버의 Python 버전을 꼭 확인하세요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**재귀로 쓴 DFS**

- 짧고 읽기 쉬워요
- 호출 스택을 써서 깊이가 한도(기본 1000)에 묶여요
- 한도를 크게 올리면 C 스택이 넘쳐 메시지 없이 죽을 수 있어요(3.9 기준)
:::
::: col
**반복문 + 리스트 스택으로 쓴 DFS**

- 코드가 몇 줄 길어요
- 리스트는 메모리가 허락하는 만큼 커져서 재귀 한도와 상관없어요
- 이웃을 넣고 꺼내는 순서 때문에 방문 순서가 재귀와 다를 수 있어요
:::
::::

일상에 빗대면 재귀는 "모르는 건 다음 사람에게 물어보고 답이 올 때까지 기다리기"예요. 기다리는 사람이 줄줄이 늘어서니 줄 길이(한도)가 문제가 돼요. 반복문은 "할 일 목록을 종이 한 장에 적어 두고 혼자 하나씩 지우기"라서 기다리는 사람이 없어요.

::: fold
**JavaScript를 안다면**

Node.js도 재귀에 상한이 있지만 세는 단위가 달라요. 칸 수가 아니라 스택 **바이트**로 막아서, 함수 크기에 따라 깊이가 달라져요.

```js
function depth(n) { return n === 0 ? 0 : 1 + depth(n - 1); }
console.log(depth(5000));             // Python 기본 한도라면 멈췄을 깊이
try { depth(1e6); } catch (e) { console.log(e.name + ":", e.message); }
```

실행 결과

```text
5000
RangeError: Maximum call stack size exceeded
```

- **한도**: Python은 칸 1000개(코드로 바꿀 수 있어요). Node는 스택 크기로 정해요. V8의 기본값은 984KB이고, 이 맥(Node 26)에서 이 함수로 여섯 번 재 보니 9,031~9,275겹까지 됐어요.
- **넘으면**: Python은 `RecursionError` 예외, Node는 `RangeError` 예외를 내요. 둘 다 잡을 수 있는 오류로 먼저 멈춰요.
- **바꾸는 법**: Python은 실행 중에 한 줄로 바꿔요. Node는 실행 중에 바꾸는 함수가 없고, 띄울 때 `--stack-size` 옵션으로 정해요.

그래서 JavaScript에서 1만 겹 가까이 돌던 재귀 DFS를 Python으로 그대로 옮기면 1,000겹 근처에서 멈춰요.
:::

## 스스로 확인해 봐요

::: check
기본 한도 1000에서 depth(998)이 실패하는 이유를 칸 수로 설명해 보세요.

모듈 칸 1 + depth(998)~depth(0) 999칸 = 1000칸이에요. 맨 위에서 `n == 0` 비교를 하는 순간 1001번째 칸이 필요해서 한도를 넘어요. 그래서 메시지가 "in comparison"으로 끝나요.
:::

::: check
`sys.setrecursionlimit(10**6)` 한 줄만 붙였는데, 제출하면 아무 메시지 없이 런타임 에러가 나요. 왜 그럴까요? 어떻게 고칠까요?

한도는 칸 수만 풀어 줄 뿐, 운영체제가 준 C 스택 크기는 그대로예요. 깊이가 수만이 되면 C 스택이 넘쳐 프로그램이 강제로 끝나요. 재귀를 리스트 스택을 쓰는 반복문으로 바꾸는 게 가장 확실해요.
:::

::: check
안 보고 다시 해 보기: 한도 8에서 depth(4)를 부를 때 매 단계의 호출 스택과 깊이를 그리고, 통과하는지 판단해 보세요.

`<module>`(1) → depth(4)(2) → depth(3)(3) → depth(2)(4) → depth(1)(5) → depth(0)(6), 비교 중에 7. 한도 8을 넘지 않으니 통과하고 4를 돌려줘요.
:::
