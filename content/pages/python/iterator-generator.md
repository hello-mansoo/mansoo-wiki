---
{
  "title": "이터레이터와 제너레이터",
  "titleEn": "Iterator · Generator · yield",
  "summary": "달라고 할 때마다 값을 하나씩 내주는 객체와, yield에서 멈췄다가 이어 가는 함수예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["iterator","generator","yield","lazy"],
  "links": [
    {"to":"python/comprehension","kind":"builds_on","reason":"괄호로 쓴 제너레이터 표현식이 가장 짧은 제너레이터예요. 컴프리헨션과 같은 문법이지만 값을 미리 만들지 않고 하나씩 내줘요."},
    {"to":"python/itertools","kind":"then","reason":"itertools 함수들은 이 이터레이터 규약을 지키는 부품이라 for, sum, list에 그대로 꽂히고, 한 번 다 꺼내면 비어 버려요."},
    {"to":"python/dunder-methods","kind":"related","reason":"for가 실제로 부르는 것은 __iter__와 __next__ 두 특수 메서드예요. 클래스에 이 둘을 정의하면 직접 만든 객체도 for로 돌 수 있어요."},
    {"to":"python/gil-concurrency","kind":"then","reason":"asyncio의 코루틴도 await에서 멈췄다가 이어 가는 함수예요. 제너레이터의 멈춤과 재개를 알면 이벤트 루프가 코루틴을 번갈아 돌리는 방식이 보여요."},
    {"to":"javascript/callback-promise-async","kind":"related","reason":"JavaScript의 function*와 async 함수도 멈춘 자리와 지역 변수를 기억했다가 이어 가요. Python 제너레이터와 같은 '멈출 수 있는 함수'예요."}
  ],
  "sources": [
    {"title":"Built-in Types — Iterator Types","url":"https://docs.python.org/3/library/stdtypes.html#iterator-types","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference — Expressions: Yield expressions","url":"https://docs.python.org/3/reference/expressions.html#yield-expressions","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"inspect — getgeneratorstate()","url":"https://docs.python.org/3/library/inspect.html#inspect.getgeneratorstate","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 479 – Change StopIteration handling inside generators","url":"https://peps.python.org/pep-0479/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`map` 함수의 결과를 두 번 쓰면, 왜 두 번째는 비어 있을까요?

이상한 일은 더 있어요. `sum(x * x for x in a)` 한 줄은 제곱한 값들의 리스트를 만들지 않고도 합을 구해요. `for` 문은 리스트, 문자열, 딕셔너리, 파일, `range` 객체를 모두 같은 문법으로 돌아요. 이 셋을 한 번에 설명하는 게 **이터레이터 규약** 하나예요.

그리고 값을 미리 다 만들지 않고 필요할 때 하나씩 만드는 함수, **제너레이터**가 그 규약을 가장 쉽게 만드는 방법이에요. 수 100만 개를 리스트로 만들면 칸만 8MB가 넘지만, 같은 수를 내주는 제너레이터는 100바이트 남짓이에요(아래에서 직접 재요).

## 이름부터 알고 가요

- **반복 가능 객체(iterable, 이터러블)**: `iter()` 함수에 넣으면 이터레이터를 돌려주는 것이에요. 리스트, 문자열, 딕셔너리, `range`, 파일이 그래요.
- **이터레이터(iterator)**: `next()` 함수로 부를 때마다 다음 값을 하나 주는 객체예요. 어디까지 꺼냈는지 스스로 기억해요.
- **예외(exception)와 `StopIteration`**: 예외는 "정상 흐름으로는 더 갈 수 없어요"라는 신호예요. 이터레이터는 값이 다 떨어지면 값 대신 StopIteration 예외를 내서 "끝났어요"를 알려요.
- **이터레이터 규약(iterator protocol)**: `__iter__`, `__next__` 두 메서드(객체에 딸린 함수)의 약속이에요. `for` 문, `sum`, `list(…)`, 값 풀어 넣기가 모두 이 약속으로 값을 꺼내요.
- **제너레이터 함수(generator function)**: 몸통에 `yield` 키워드가 있는 함수예요. 부르면 몸통을 실행하지 않고 **제너레이터 객체(generator object)**를 돌려줘요. 제너레이터 객체는 이터레이터의 한 종류예요.
- **`yield` 표현식(yield expression)**: 값을 하나 내주고 그 자리에서 **실행을 멈춰요**. 다음 `next()` 호출이 오면 바로 다음 줄부터 이어 가요.
- **지연 계산(lazy evaluation)**: 값을 미리 다 만들지 않고, 달라고 할 때 하나씩 만드는 방식이에요.

비유하면 제너레이터는 **책갈피를 꽂아 가며 읽는 책**이에요. 한 단락 읽어 주고(yield) 책갈피를 꽂은 채 덮어 둬요. 다시 펴면 책갈피 자리부터 이어 읽죠. 끝까지 읽은 책은 저절로 첫 장으로 돌아가지 않아요. 다시 읽으려면 새 책을 펴야 해요.

## 처음엔 이렇게 생겼어요

2부터 1까지 거꾸로 세는 제너레이터 함수예요. 언제 무엇이 실행되는지 보려고 시작과 끝에 출력을 넣었어요.

```python
def countdown(n):
    print("(시작)")
    while n > 0:
        yield n
        n -= 1
    print("(끝)")

g = countdown(2)
```

`g = countdown(2)` 줄을 실행한 직후예요. **몸통은 한 줄도 실행되지 않았어요.** "(시작)"도 아직 안 나왔어요.

| 제너레이터 상태 | 멈춘 자리 | 지역 변수 |
|---|---|---|
| GEN_CREATED (만들어지기만 함) | 몸통 맨 앞 | n = 2 |

## 한 칸씩 따라가 봐요

규칙은 이래요. **`next(g)` 호출이 오면 멈춘 자리부터 다음 `yield` 줄까지 실행하고, 그 값을 내준 뒤 다시 멈춰요. `yield` 줄을 만나지 못하고 함수 끝에 닿으면 값 대신 StopIteration이 나와요.** 상태 이름은 `inspect.getgeneratorstate` 함수가 알려 주는 그대로예요.

::: sketch
```json
{"caption": "countdown(2) 제너레이터가 yield에서 멈췄다가 next()마다 이어 가는 모습", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "만들기만 해요", "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "g = countdown(2)", "size": 22, "tone": "ink"}, {"id": "l0", "type": "text", "x": 52, "y": 80, "label": "def countdown(n):", "size": 20, "tone": "red"}, {"id": "l1", "type": "text", "x": 80, "y": 120, "label": "print(\"(시작)\")", "size": 20, "tone": "ink"}, {"id": "l2", "type": "text", "x": 80, "y": 160, "label": "while n > 0:", "size": 20, "tone": "ink"}, {"id": "l3", "type": "text", "x": 108, "y": 200, "label": "yield n", "size": 20, "tone": "ink"}, {"id": "l4", "type": "text", "x": 108, "y": 240, "label": "n -= 1", "size": 20, "tone": "ink"}, {"id": "l5", "type": "text", "x": 80, "y": 280, "label": "print(\"(끝)\")", "size": 20, "tone": "ink"}, {"id": "ptr", "type": "arrow", "x": 16, "y": 80, "x2": 44, "y2": 80, "tone": "red"}, {"id": "state", "type": "box", "x": 392, "y": 58, "w": 228, "h": 44, "label": "GEN_CREATED", "size": 20, "tone": "ink"}, {"id": "n", "type": "text", "x": 392, "y": 132, "label": "n = 2", "size": 22}, {"id": "hg", "type": "text", "x": 392, "y": 182, "label": "내준 값", "size": 18, "tone": "mute"}, {"id": "hp", "type": "text", "x": 392, "y": 280, "label": "화면 출력", "size": 18, "tone": "mute"}], "note": "함수를 불렀는데 몸통은 **한 줄도** 실행되지 않았어요. 제너레이터 객체만 만들어져 맨 앞에서 기다려요. '(시작)'도 아직 안 나왔어요.", "guess": {"ask": "첫 next(g)는 무엇을 돌려줄까요?", "choices": ["2", "1", "None"], "answer": ["2"]}}, {"title": "첫 next(g)", "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "next(g) → 2", "size": 22, "tone": "ink"}, {"id": "l0", "type": "text", "x": 52, "y": 80, "label": "def countdown(n):", "size": 20, "tone": "ink"}, {"id": "l3", "type": "text", "x": 108, "y": 200, "label": "yield n", "size": 20, "tone": "red"}, {"id": "ptr", "type": "arrow", "x": 16, "y": 200, "x2": 100, "y2": 200, "tone": "red"}, {"id": "state", "type": "box", "x": 392, "y": 58, "w": 228, "h": 44, "label": "GEN_SUSPENDED", "size": 20, "tone": "yellow", "fill": "hachure"}, {"id": "v0", "type": "box", "x": 392, "y": 202, "w": 46, "h": 40, "label": "2", "size": 22, "tone": "red"}, {"id": "p0", "type": "text", "x": 392, "y": 312, "label": "(시작)", "size": 20, "tone": "red"}], "note": "next(g) 호출이 오자 맨 앞부터 실행해요. '(시작)'을 찍고, n > 0을 확인하고, **yield n**에서 값 2를 내준 뒤 그 자리에 멈춰요. n = 2가 그대로 남아 있어요.", "guess": {"ask": "둘째 next(g)는 무엇을 돌려줄까요?", "choices": ["2", "1", "StopIteration"], "answer": ["1"]}}, {"title": "둘째 next(g)", "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "next(g) → 1", "size": 22, "tone": "ink"}, {"id": "n", "type": "text", "x": 392, "y": 132, "label": "n = 1", "size": 22}, {"id": "v0", "type": "box", "x": 392, "y": 202, "w": 46, "h": 40, "label": "2", "size": 22, "tone": "ink"}, {"id": "v1", "type": "box", "x": 450, "y": 202, "w": 46, "h": 40, "label": "1", "size": 22, "tone": "red"}, {"id": "p0", "type": "text", "x": 392, "y": 312, "label": "(시작)", "size": 20, "tone": "ink"}], "note": "멈춘 자리 바로 다음 줄(n -= 1)부터 이어 가요. n이 1이 되고, 반복을 돌아 다시 **yield n**에서 1을 내주고 멈춰요.", "guess": {"ask": "셋째 next(g)는 무엇을 돌려줄까요?", "choices": ["0", "StopIteration"], "answer": ["StopIteration"]}}, {"title": "셋째 next(g)", "remove": ["ptr"], "add": [{"id": "call", "type": "text", "x": 24, "y": 30, "label": "next(g) → StopIteration", "size": 22, "tone": "red"}, {"id": "l3", "type": "text", "x": 108, "y": 200, "label": "yield n", "size": 20, "tone": "ink"}, {"id": "state", "type": "box", "x": 392, "y": 58, "w": 228, "h": 44, "label": "GEN_CLOSED", "size": 20, "tone": "gray"}, {"id": "n", "type": "text", "x": 392, "y": 132, "label": "n: 사라졌어요", "size": 20, "tone": "gray"}, {"id": "v1", "type": "box", "x": 450, "y": 202, "w": 46, "h": 40, "label": "1", "size": 22, "tone": "ink"}, {"id": "p1", "type": "text", "x": 392, "y": 344, "label": "(끝)", "size": 20, "tone": "red"}], "note": "n -= 1 줄에서 n이 0이 되면 반복이 끝나요. '(끝)'을 찍고 함수 끝에 닿아서 값 대신 ==StopIteration== 신호가 나와요. 멈춘 자리와 지역 변수도 사라졌어요.", "guess": {"ask": "넷째 next(g)는 어떻게 될까요?", "choices": ["처음부터 다시 2", "StopIteration"], "answer": ["StopIteration"]}}, {"title": "넷째 next(g)", "add": [{"id": "p1", "type": "text", "x": 392, "y": 344, "label": "(끝)", "size": 20, "tone": "ink"}], "note": "이미 끝난 제너레이터는 처음부터 다시 돌지 않아요. 아무것도 출력하지 않고 바로 **StopIteration**이에요. 다시 돌리려면 countdown(2) 호출로 새 제너레이터를 만들어요."}]}
```
:::

빨간 화살표가 멈춘 자리, 오른쪽 위 상자가 제너레이터의 상태예요. 노란 칠은 "멈춰서 기다리는 중", 회색은 "끝남"이에요. 아래쪽에는 지금까지 내준 값과 화면에 찍힌 글자가 쌓여요.

실제로 돌려서 확인해요. `g.gi_frame.f_locals` 속성은 멈춰 있는 제너레이터의 지역 변수를 보여 줘요.

```python
import inspect
def countdown(n):
    print("(시작)")
    while n > 0:
        yield n
        n -= 1
    print("(끝)")

g = countdown(2)
print(inspect.getgeneratorstate(g))
print(next(g), inspect.getgeneratorstate(g), g.gi_frame.f_locals)
print(next(g), inspect.getgeneratorstate(g), g.gi_frame.f_locals)
try:
    next(g)
except StopIteration:
    print("StopIteration", inspect.getgeneratorstate(g))
try:
    next(g)
except StopIteration:
    print("또 StopIteration")
for x in countdown(2):
    print("for가 받은 값", x)
```

실행 결과

```text
GEN_CREATED
(시작)
2 GEN_SUSPENDED {'n': 2}
1 GEN_SUSPENDED {'n': 1}
(끝)
StopIteration GEN_CLOSED
또 StopIteration
(시작)
for가 받은 값 2
for가 받은 값 1
(끝)
```

마지막 네 줄이 `for` 문이 하는 일이에요. `for x in countdown(2):` 한 줄은 그림의 단계를 자동으로 해 줘요. `iter()` 함수로 이터레이터를 얻고, `next()` 함수를 계속 부르다가, StopIteration이 나면 조용히 반복을 끝내요. 그래서 `for` 문을 쓰면 StopIteration을 볼 일이 없어요.

## 왜 이렇게 돼요?

1. **멈출 수 있으려면 상태를 어딘가에 둬야 해요.** 보통 함수는 돌아가면(return) 지역 변수가 사라져요. 제너레이터 객체는 자기 프레임, 즉 멈춘 자리와 지역 변수를 들고 있어요. 위 출력에 찍힌 지역 변수 표 `{'n': 2}`, `{'n': 1}` 두 개가 그거예요.
2. **그래서 값을 미리 만들 필요가 없어요.** 지금 값 하나와 멈춘 자리만 있으면 다음 값을 만들 수 있어요. 그래서 원소가 몇 개든 메모리가 거의 일정해요.
3. **같은 이유로 끝없는 수열도 돼요.** `while True:` 반복 안에서 끝없이 값을 내줘도, 필요한 만큼만 꺼내면 끝나요.
4. **`for` 문이 모든 그릇에서 같은 이유**: `for` 문은 그릇의 종류를 보지 않고 규약(`iter`, `next`, StopIteration)만 써요.

```python
import sys
from itertools import islice
print(sys.getsizeof([x for x in range(10**6)]), sys.getsizeof(x for x in range(10**6)))
def naturals():
    n = 1
    while True:            # 끝이 없는 수열
        yield n
        n += 1
print(list(islice(naturals(), 5)))
nums = [10, 20]
it = iter(nums)
print(next(it), next(it))
print(iter(nums) is iter(nums), iter(it) is it)
```

실행 결과

```text
8448728 112
[1, 2, 3, 4, 5]
10 20
False True
```

첫 줄 왼쪽 수(8,448,728바이트)는 리스트의 칸 크기만 센 값이에요(정수 객체들은 빼고요). 오른쪽 112바이트가 제너레이터 객체의 크기예요. `islice` 함수는 이터레이터에서 앞의 몇 개만 꺼내 줘요. 마지막 줄은 리스트에 `iter()` 함수를 부를 때마다 **새** 이터레이터가 나오고, 이터레이터에 부르면 **자기 자신**이 나온다는 뜻이에요.

::: why
제너레이터의 핵심은 "멈춘 자리를 객체 안에 보관한다"예요. 이것 하나로 지연 계산, 끝없는 수열, 작은 메모리가 한꺼번에 따라와요.
:::

## 이럴 땐 조심해요

- **한 번만 돌아요.** 이터레이터(`map`, `zip`, 제너레이터, `iter(리스트)`)는 다 꺼내면 비어 있어요. 리스트는 `for` 문마다 새 이터레이터를 만들어서 몇 번이든 돌 수 있어요.
- **길이와 번호로 꺼내기가 안 돼요.** 제너레이터에는 `len()` 함수도, `g[0]` 같은 번호 꺼내기도 안 통해요. 필요하면 `list(g)` 호출로 리스트를 만들어요.
- **제너레이터 안에서 StopIteration을 직접 내면** 3.7부터 RuntimeError로 바뀌어요(PEP 479). 끝내고 싶으면 `return` 문을 써요. `return 값` 꼴로 돌려준 값은 StopIteration의 `value` 속성에 담겨요.

```python
m = map(int, ["1", "2"])
print(list(m), list(m))
def bad():
    yield 1
    raise StopIteration
try:
    list(bad())
except RuntimeError as e:
    print("RuntimeError:", e)
def gen_ret():
    yield 1
    return "끝값"
g2 = gen_ret()
next(g2)
try:
    next(g2)
except StopIteration as e:
    print("StopIteration 값:", e.value)
```

실행 결과

```text
[1, 2] []
RuntimeError: generator raised StopIteration
StopIteration 값: 끝값
```

첫 줄이 맨 처음 질문의 답이에요. 첫 `list(m)` 호출이 값을 모두 꺼내 가서, 두 번째에는 남은 게 없어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**리스트**

- 값을 미리 다 만들어 메모리에 둬요
- 몇 번이든 다시 돌 수 있어요
- `len()`, `L[0]`, 슬라이싱이 돼요
- 원소가 많을수록 메모리를 많이 써요
:::
::: col
**제너레이터**

- 달라고 할 때 하나씩 만들어요
- 한 번 다 돌면 끝이에요
- 길이도 번호도 몰라요, 다음 값만 알아요
- 원소 수와 상관없이 객체 크기가 작아요
:::
::::

일상에 빗대면 리스트는 **미리 싸 둔 도시락 더미**, 제너레이터는 **주문이 들어올 때마다 하나씩 만드는 주방**이에요. 도시락은 몇 번이든 세어 볼 수 있지만 자리를 차지해요. 주방은 자리를 거의 안 차지하지만, 이미 내보낸 음식을 다시 보여 줄 수는 없어요.

::: fold
**JavaScript를 안다면**

JavaScript의 `function*` 문법과 `yield` 키워드도 같은 개념이에요. 다른 점은 "끝났어요"를 알리는 방법이에요.

```js
function* countdown(n) {
  console.log("(시작)");
  while (n > 0) { yield n; n -= 1; }
  console.log("(끝)");
}
const g = countdown(2);
console.log(g.next());
console.log(g.next());
console.log(g.next());
console.log(g.next());
const it = [10, 20][Symbol.iterator]();
console.log(it.next(), it.next(), it.next());
```

실행 결과

```text
(시작)
{ value: 2, done: false }
{ value: 1, done: false }
(끝)
{ value: undefined, done: true }
{ value: undefined, done: true }
{ value: 10, done: false } { value: 20, done: false } { value: undefined, done: true }
```

- **같은 점**: 부르기만 하면 몸통이 실행되지 않고, `next` 호출마다 다음 `yield`까지 가서 멈추고, 다 끝난 제너레이터는 다시 돌지 않아요.
- **끝 알림**: JavaScript는 `{ value, done }` 객체의 `done: true` 값으로, Python은 StopIteration 예외로 알려요. 그래서 Python에서 `next(g)` 함수를 직접 부를 때는 `try`/`except StopIteration` 문이나, 기본값을 주는 `next(g, None)` 꼴을 써요.
- **규약 메서드**: JavaScript는 `[Symbol.iterator]()`, `next()` 두 메서드, Python은 `__iter__`, `__next__` 두 메서드예요. 반복문은 `for (const x of g)` 꼴과 `for x in g:` 꼴이 서로 대응해요.
:::

## 스스로 확인해 봐요

::: check
`m = map(int, "4 8 15".split())` 다음에 `print(sum(m), list(m))` 줄을 실행하면 무엇이 찍힐까요? 왜 그럴까요?

`27 []` 두 값이 찍혀요. map 객체는 이터레이터라서 `sum` 함수가 값을 모두 꺼내 갔고, `list(m)` 호출에는 남은 게 없어요. 두 번 쓰려면 처음부터 `list(...)` 호출로 리스트를 받아 두세요.
:::

::: check
제너레이터 함수를 부르는 순간, 몸통 첫 줄의 print가 실행되지 않는 이유를 내 말로 설명해 보세요.

`yield` 키워드가 있는 함수는 부르면 제너레이터 객체만 만들어 돌려주고, GEN_CREATED 상태로 맨 앞에서 기다려요. 첫 `next()` 호출이 와야 몸통의 처음부터 첫 `yield`까지 실행돼요.
:::

::: check
안 보고 다시 해 보기: `for x in [1, 2]:` 반복문을 `iter`, `next`, `try`/`except StopIteration`, `while True`만으로 풀어 써 보세요.

`it = iter([1, 2])` 다음에 `while True:` 안에서 `try: x = next(it)`, `except StopIteration: break` 두 줄을 쓰고, 그 아래에 원래 몸통을 실행해요.
:::
