---
{
  "title": "재귀와 호출 스택",
  "titleEn": "Recursion · Call Stack",
  "summary": "함수가 자기 자신을 부르면, 안 끝난 호출이 스택에 쌓였다가 거꾸로 풀려요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["recursion","stack","python"],
  "links": [
    {"to":"algorithms/stack","kind":"builds_on","reason":"끝나지 않은 호출은 나중에 부른 것부터 끝나요. 그래서 호출 기록은 마지막에 넣은 것을 먼저 꺼내는 스택에 쌓여요."},
    {"to":"algorithms/divide-and-conquer","kind":"then","reason":"문제를 같은 모양의 작은 문제로 나눠 재귀로 풀고 합치는 설계가 분할 정복이에요."},
    {"to":"algorithms/dfs","kind":"then","reason":"재귀 DFS는 호출 스택을 '갈 칸 목록'으로 써요. 그래서 경로가 1,000칸을 넘으면 재귀 한도에 걸리고, 반복문과 직접 만든 스택으로 바꿔야 해요."},
    {"to":"python/recursion-limit","kind":"related","reason":"RecursionError는 호출 스택이 sys.getrecursionlimit() 깊이를 넘을 때 Python이 C 스택을 지키려고 내는 오류예요."},
    {"to":"javascript/event-loop","kind":"related","reason":"JavaScript도 같은 호출 스택을 쓰고, 이벤트 루프는 이 스택이 비었을 때만 다음 작업을 올려요."}
  ],
  "sources": [
    {"title":"Structure and Interpretation of Computer Programs, 2nd ed., §1.2.1 Linear Recursion and Iteration","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"sys.setrecursionlimit — Python documentation","url":"https://docs.python.org/3/library/sys.html#sys.setrecursionlimit","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Call stack — MDN Web Docs Glossary","url":"https://developer.mozilla.org/en-US/docs/Glossary/Call_stack","publisher":"Mozilla","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

함수가 실행 도중에 자기 자신을 또 부르면, 컴퓨터는 아직 안 끝난 일을 어디에 기억해 둘까요?

트리 탐색, 깊이 우선 탐색, 분할 정복, 유니온 파인드의 대표 찾기처럼 "같은 질문을 더 작은 대상에게 넘기는" 풀이가 많아요. 이런 풀이는 자기 자신을 부르는 함수로 쓰면 짧고 읽기 쉬워요.

그런데 Python에서는 이런 호출이 약 1,000겹을 넘으면 `RecursionError` 오류를 내고 멈춰요. 예를 들어 유니온 파인드(Union-Find)의 대표 찾기도, 단어 2,000개가 한 줄로 이어진 나쁜 입력을 넣으면 이 오류로 멈춰요. 호출이 **어디에 무엇을 쌓는지** 알아야 언제 안전하고 언제 반복문으로 바꿔야 할지 판단할 수 있어요.

## 이름부터 알고 가요

- **재귀(Recursion)**: 함수가 실행 도중 자기 자신을 다시 부르는 것.
- **기저 사례(Base Case)**: 더 부르지 않고 바로 답을 돌려주는 조건. 없으면 끝없이 불러요.
- **재귀 단계(Recursive Case)**: 더 작은 입력으로 자기 자신을 부르고, 돌아온 답으로 자기 답을 만드는 부분.
- **스택(Stack)**: 마지막에 넣은 것을 먼저 꺼내는 자료구조. 영어로 Last-In First-Out, 줄여서 LIFO라고 해요.
- **호출 스택(Call Stack)**: 아직 끝나지 않은 함수 호출들의 기록. 마지막에 부른 호출이 먼저 끝나니까 스택 모양이에요.
- **스택 프레임(Stack Frame)**: 호출 하나의 기록. 그 호출의 지역 변수와 "끝나면 돌아갈 자리"가 들어 있어요.
- **재귀 한도(Recursion Limit)**: Python이 허용하는 호출 스택의 최대 깊이. `sys.getrecursionlimit()` 함수로 볼 수 있고 기본값은 1000이에요.

영화관에서 "내 앞에 몇 명 있지?"가 궁금하다고 해 볼까요? 앞사람에게 같은 질문을 넘기고, 그 사람도 또 앞사람에게 넘겨요. 맨 앞사람은 "0명"이라고 바로 답해요(기저 사례). 그 답이 한 사람씩 거꾸로 돌아오면서 1씩 더해지죠. 질문을 넘긴 사람들이 답을 기다리며 줄지어 서 있는 모습이 바로 호출 스택이에요.

## 처음엔 이렇게 생겼어요

팩토리얼(1부터 n까지 곱한 값)을 재귀로 써 볼게요. 3의 팩토리얼은 3 × 2 × 1 = 6이에요.

```python
def fact(n):
    if n <= 1:                 # 기저 사례
        return 1
    return n * fact(n - 1)     # 재귀 단계: 작은 문제의 답을 받아 곱해요
```

`fact(3)` 호출 직전에는 호출 스택에 이 함수의 프레임이 하나도 없어요. 스택은 비어 있고, 돌려준 값도 아직 없어요.

## 한 칸씩 따라가 봐요

사건은 두 가지예요. **호출하면 프레임이 맨 위에 쌓이고, 값을 돌려주면 맨 위 프레임이 사라져요.**

::: sketch
```json
{"caption": "fact(3)을 부를 때 호출 스택이 쌓였다가 풀리는 과정", "kind": "frames", "width": 640, "height": 340, "frames": [{"title": "처음", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "size": 20, "label": "호출 스택 (아래 → 위)"}, {"id": "floor", "type": "line", "x": 130, "y": 322, "x2": 490, "y2": 322}, {"id": "empty", "type": "text", "x": 240, "y": 280.0, "tone": "mute", "label": "(비어 있음)"}], "note": "fact(3)을 부르기 직전이에요. 호출 스택은 비어 있어요.", "guess": {"ask": "fact(3)을 부르면 바로 답을 돌려줄 수 있을까요?", "choices": ["바로 돌려줘요", "기다려야 해요"], "answer": ["기다려야 해요"]}}, {"title": "fact(3) 호출", "add": [{"id": "f3", "type": "box", "x": 150, "y": 250, "w": 320, "h": 60, "label": "fact(3): 3 × ?", "tone": "yellow", "fill": "hachure"}], "note": "fact(3)이 스택에 올라가요. n = 3은 기저 사례가 아니라 **3 × fact(2)** 값을 계산해야 해요. 곱셈은 fact(2)의 답이 올 때까지 멈춰 있어요.", "remove": ["empty"], "guess": {"ask": "다음에 스택에 올라갈 프레임은 무엇일까요?", "choices": ["fact(3)", "fact(2)", "fact(1)", "없음"], "answer": ["fact(2)"]}}, {"title": "fact(2) 호출", "add": [{"id": "f2", "type": "box", "x": 150, "y": 182, "w": 320, "h": 60, "label": "fact(2): 2 × ?", "tone": "yellow", "fill": "hachure"}], "note": "fact(2)가 스택에 올라가요. n = 2는 기저 사례가 아니라 **2 × fact(1)** 값을 계산해야 해요. 곱셈은 fact(1)의 답이 올 때까지 멈춰 있어요.", "guess": {"ask": "다음에 스택에 올라갈 프레임은 무엇일까요?", "choices": ["fact(3)", "fact(2)", "fact(1)", "없음"], "answer": ["fact(1)"]}}, {"title": "fact(1) 호출", "add": [{"id": "f1", "type": "box", "x": 150, "y": 114, "w": 320, "h": 60, "label": "fact(1): 기저 사례 → 1", "tone": "red"}, {"id": "depth", "type": "text", "x": 490, "y": 144.0, "tone": "red", "label": "깊이 3"}], "note": "fact(1)은 n ≤ 1이라 **기저 사례**예요. 더 부르지 않고 바로 1을 돌려줄 수 있어요. 스택 높이 3이 이 계산의 가장 깊은 곳이에요.", "guess": {"ask": "다음에 스택에서 사라질 프레임은 무엇일까요?", "choices": ["fact(3)", "fact(2)", "fact(1)"], "answer": ["fact(1)"]}}, {"title": "fact(1) → 1 돌려줌", "remove": ["depth"], "add": [{"id": "f1", "type": "box", "x": 150, "y": 114, "w": 320, "h": 60, "label": "fact(1) 끝남", "tone": "done"}, {"id": "ret", "type": "arrow", "x": 494, "y": 144.0, "x2": 494, "y2": 206.0, "tone": "blue"}, {"id": "rettext", "type": "text", "x": 506, "y": 178.0, "tone": "blue", "label": "1 돌려줌"}, {"id": "f2", "type": "box", "x": 150, "y": 182, "w": 320, "h": 60, "label": "fact(2): 2 × 1 = 2", "tone": "blue"}], "note": "fact(1)이 값(**1**)을 돌려주고 스택에서 사라져요(흐린 칸). 기다리던 fact(2)가 곱셈을 마쳐요: 2 × 1 = 2.", "guess": {"ask": "다음에 스택에서 사라질 프레임은 무엇일까요?", "choices": ["fact(3)", "fact(2)", "fact(1)"], "answer": ["fact(2)"]}}, {"title": "fact(2) → 2 돌려줌", "remove": ["f1"], "add": [{"id": "f2", "type": "box", "x": 150, "y": 182, "w": 320, "h": 60, "label": "fact(2) 끝남", "tone": "done"}, {"id": "ret", "type": "arrow", "x": 494, "y": 212.0, "x2": 494, "y2": 274.0, "tone": "blue"}, {"id": "rettext", "type": "text", "x": 506, "y": 246.0, "tone": "blue", "label": "2 돌려줌"}, {"id": "f3", "type": "box", "x": 150, "y": 250, "w": 320, "h": 60, "label": "fact(3): 3 × 2 = 6", "tone": "blue"}], "note": "fact(2)가 값(**2**)을 돌려주고 스택에서 사라져요(흐린 칸). 기다리던 fact(3)이 곱셈을 마쳐요: 3 × 2 = 6.", "guess": {"ask": "그다음엔 스택에 프레임이 몇 개 남을까요?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "fact(3) → 6 돌려줌", "remove": ["f2", "ret", "rettext", "f3"], "add": [{"id": "empty", "type": "text", "x": 240, "y": 280.0, "tone": "mute", "label": "(비어 있음)"}, {"id": "answer", "type": "text", "x": 220, "y": 144.0, "size": 30, "tone": "blue", "label": "답: 6"}], "note": "가장 먼저 시작한 fact(3)이 가장 늦게 끝나요. 값(**6**)을 돌려주면 스택이 다시 비어요. 답은 6이에요."}]}
```
:::

아래가 먼저 쌓인 호출이에요. 노란 칸은 안쪽 호출의 답을 기다리는 프레임, 빨간 칸은 기저 사례, 파란 칸과 화살표는 돌려받은 값이에요. 쌓을 때는 위로, 풀 때는 위에서부터 내려와요.

같은 흐름을 출력으로 확인해 봐요. 들여쓰기 한 칸이 스택 한 층이에요.

```python
def fact(n, depth=0):
    pad = "  " * depth
    print(f"{pad}fact({n}) 시작")
    if n <= 1:                      # 기저 사례: 더 부르지 않아요
        print(f"{pad}fact({n}) → 1 돌려줌")
        return 1
    result = n * fact(n - 1, depth + 1)
    print(f"{pad}fact({n}) → {result} 돌려줌")
    return result

print("답:", fact(3))
```

실행 결과

```text
fact(3) 시작
  fact(2) 시작
    fact(1) 시작
    fact(1) → 1 돌려줌
  fact(2) → 2 돌려줌
fact(3) → 6 돌려줌
답: 6
```

## 왜 이렇게 돼요?

1. `n * fact(n - 1)` 식은 안쪽 호출의 답을 받아야 곱할 수 있어요. 그래서 바깥 호출은 끝나지 못하고, 자기 n과 돌아갈 자리를 기억한 채 기다려요.
2. 기다리는 호출은 안쪽 호출이 모두 끝난 뒤에야 끝나요. 나중에 시작한 것이 먼저 끝나니까 기록은 스택 모양이 돼요.
3. 그래서 재귀의 **깊이 = 동시에 살아 있는 프레임 수 = 쓰는 메모리**예요. n의 팩토리얼은 깊이가 n이라 메모리도 n에 비례해요.
4. 프레임은 유한한 메모리(C 스택)를 써요. Python은 그 메모리가 넘쳐 프로그램이 통째로 죽기 전에, 한도에서 `RecursionError` 오류를 내요.

::: why
재귀는 "작은 문제의 답을 받아 내 답을 만든다"는 생각을 그대로 코드로 옮긴 거예요. 그 대가로 기다리는 호출마다 프레임이 하나씩 쌓여요.
:::

## 이럴 땐 조심해요

깊이 900은 괜찮지만 2,000은 한도에 걸려요. 같은 계산을 반복문으로 하면 프레임이 쌓이지 않아요.

```python
import sys

def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print("재귀 한도:", sys.getrecursionlimit())
print(len(str(fact(900))), "자리")       # 900겹은 괜찮아요
try:
    fact(2000)
except RecursionError as e:
    print("RecursionError:", e)

def fact_loop(n):                       # 반복문: 프레임이 쌓이지 않아요
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
print(len(str(fact_loop(2000))), "자리")
```

실행 결과

```text
재귀 한도: 1000
2270 자리
RecursionError: maximum recursion depth exceeded in comparison
5736 자리
```

- **기저 사례가 없거나 닿지 않아요.** 기저 사례를 `n == 1` 조건으로만 썼다면, `fact(-1)` 호출은 끝없이 내려가다 한도에 걸려요. 기저 사례는 모든 입력이 결국 닿도록 써요.
- **깊이가 입력 크기에 비례해요.** 연결 리스트나 한 줄로 이어진 그래프를 재귀로 따라가면 깊이가 N이에요. N이 1,000을 넘을 수 있으면 반복문과 직접 만든 스택으로 바꿔요.
- **`sys.setrecursionlimit` 함수로 한도를 올릴 수는 있어요.** 하지만 공식 문서는 한도가 너무 높으면 프로그램이 크래시할 수 있다고 경고해요. 임시방편으로만 써요.
- **같은 호출이 반복돼요.** `fib(n - 1) + fib(n - 2)` 같은 재귀는 같은 인자를 지수적으로 많이 불러요. 깊이와는 별개로 시간이 폭발하고, 메모이제이션(한 번 구한 답을 적어 두기)으로 고쳐요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**재귀**

```python
def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)
```

생각한 그대로 써서 읽기 쉬워요. 깊이만큼 프레임이 쌓이고, Python에서는 약 1,000겹이 한계예요.
:::
::: col
**반복문**

```python
def fact_loop(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
```

중간 결과를 변수 하나에 들고 가요. 프레임이 하나뿐이라 깊이 걱정이 없어요.
:::
::::

재귀는 접시를 쌓듯 기다리는 일을 쌓고, 반복문은 들고 있는 값 하나를 계속 고쳐 써요. 트리처럼 가지가 갈라지는 문제는 재귀가 자연스럽고, 한 줄로 길게 이어지는 문제는 반복문이 안전해요.

::: fold
**JavaScript를 안다면**

호출 스택의 원리는 같아요. 다른 건 한도를 정하는 방식이에요. Python은 깊이 숫자(기본 1000)로 막고, JavaScript 엔진은 스택 메모리 크기로 막아요. 넘치면 `RangeError` 오류가 나요.

```javascript
let depth = 0;
function dive() { depth++; dive(); }
try { dive(); } catch (e) { console.log(`${e.constructor.name}: ${e.message}, depth ≈ ${Math.round(depth / 1000) * 1000}`); }
```

실행 결과

```text
RangeError: Maximum call stack size exceeded, depth ≈ 10000
```

이 기계의 Node v26에서는 약 1만 겹까지 들어갔어요. 프레임이 크면(지역 변수가 많으면) 더 얕아져요. 그래서 Node에서 되던 재귀 DFS가 Python에서는 그대로 안 될 수 있어요.
:::

## 스스로 확인해 봐요

::: check
`fact(4)` 함수를 부르면 호출 스택이 가장 높을 때 프레임이 몇 개일까요? 가장 먼저 끝나는 호출은 무엇일까요?

4개(fact(4), fact(3), fact(2), fact(1))예요. 가장 늦게 시작한 fact(1)이 가장 먼저 끝나요.
:::

::: check
재귀 DFS가 정점 10만 개가 한 줄로 이어진 그래프에서 멈췄어요. 이유와 고치는 방법 두 가지를 내 말로 설명해 보세요.

깊이가 약 10만이라 기본 한도 1000을 넘었어요. ① 반복문과 리스트로 만든 스택으로 바꾸기(권장), ② `sys.setrecursionlimit` 함수로 한도 올리기(크래시 위험이 있어 임시방편).
:::

::: check
안 보고 써 보세요. 리스트의 합을 재귀로 구하는 `total(a, i)` 함수의 기저 사례와 재귀 단계는 무엇일까요?

```python
def total(a, i=0):
    if i == len(a):          # 기저 사례: 더할 게 없어요
        return 0
    return a[i] + total(a, i + 1)

print(total([4, 7, 1]))
```

실행 결과

```text
12
```

기저 사례는 `i == len(a)`일 때 0을 돌려주는 것, 재귀 단계는 `a[i] + total(a, i + 1)` 값을 돌려주는 것이에요. 깊이가 리스트 길이와 같아서 원소가 1,000개쯤 되면 한도에 걸려요.
:::
