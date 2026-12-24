---
{
  "title": "데코레이터",
  "titleEn": "Decorator",
  "summary": "함수를 받아 감싼 함수를 돌려주는 함수예요. @deco 한 줄은 f = deco(f) 대입과 같아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["decorator","closure","functions"],
  "links": [
    {"to":"python/names-objects","kind":"builds_on","reason":"@deco 한 줄은 f = deco(f) 대입과 같아요. 이름 f가 원래 함수 객체에서 감싼 함수 객체로 옮겨 붙는 일이라서, 이름과 객체의 관계를 먼저 알면 데코레이터가 쉽게 보여요."},
    {"to":"python/scope-closure","kind":"builds_on","reason":"데코레이터 안의 감싼 함수는 원래 함수를 바깥 변수로 기억하는 클로저예요. 나중에 불려도 원래 함수를 부를 수 있는 이유는 스코프와 클로저에서 설명해요."},
    {"to":"python/function-arguments","kind":"builds_on","reason":"감싼 함수가 *args, **kwargs로 받아 그대로 펼쳐 넘겨서, 인자 모양이 다른 어떤 함수에도 같은 데코레이터를 붙일 수 있어요. 그 문법은 함수 인자에서 다뤄요."},
    {"to":"algorithms/memoization-tabulation","kind":"related","reason":"@lru_cache는 인자를 키로 결과를 기억해 두는 데코레이터라서, 재귀 함수 위에 한 줄만 붙이면 메모이제이션이 돼요. 메모이제이션이 왜 빨라지는지는 그 문서에서 봐요."},
    {"to":"python/dunder-methods","kind":"then","reason":"@property, @dataclass처럼 클래스에서 쓰는 장식도 '받은 것을 바꿔 돌려주고 이름을 다시 붙인다'는 데코레이터 규칙 그대로예요. 클래스와 특수 메서드로 이어서 봐요."}
  ],
  "sources": [
    {"title":"Glossary — decorator","url":"https://docs.python.org/3/glossary.html#term-decorator","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference, §8.7 Function definitions (decorators)","url":"https://docs.python.org/3/reference/compound_stmts.html#function-definitions","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"functools — wraps(), lru_cache()","url":"https://docs.python.org/3/library/functools.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 318 – Decorators for Functions and Methods","url":"https://peps.python.org/pep-0318/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

함수 열 개에 "몇 번 불렸는지 세기"를 붙이고 싶다면, 열 군데 몸통을 다 고쳐야 할까요? 그렇게 하면 같은 코드가 여기저기 퍼지고, 원래 하던 일이 잘 안 보여요.

데코레이터(decorator)는 원래 함수를 고치지 않고 **바깥에서 감싸서** 그 일을 붙여요. "결과 기억해 두기", "실행 시간 재기"도 같은 방법으로 붙여요. 코딩 테스트에서는 `@lru_cache` 한 줄로 메모이제이션을 붙일 때 가장 자주 만나요.

## 이름부터 알고 가요

- **일급 함수(first-class function)**: 함수도 객체라서 이름에 붙이고, 인자로 넘기고, 돌려줄 수 있다는 성질이에요.
- **클로저(closure)**: 바깥 함수의 변수를 기억하고 있는 안쪽 함수예요. 바깥 함수가 끝난 뒤에도 그 변수를 써요.
- **데코레이터(decorator)**: 함수를 받아 다른 함수(보통 감싼 함수)를 돌려주는 함수예요. 공식 용어집도 "다른 함수를 돌려주는 함수이고, `@wrapper` 문법으로 적용한다"고 정의해요.
- **`@deco` 문법**: `def f` 줄 바로 위에 쓰면, 함수를 만든 직후 `f = deco(f)` 대입을 한 것과 같아요.
- **감싼 함수(wrapper)**: 원래 함수를 부르기 전후에 일을 더 하는 안쪽 함수예요.
- **`functools.wraps` 함수**: 감싼 함수에 원래 함수의 이름(`__name__`)과 설명(`__doc__`)을 옮겨 붙이는 데코레이터예요.

비유하면 데코레이터는 선물 포장이에요. 상자 속 선물(원래 함수)은 그대로고, 겉에 포장(감싼 함수)이 하나 더 생겨요. 받는 사람은 포장을 먼저 만나요.

## 한 칸씩 따라가 봐요

부를 때마다 횟수를 세는 데코레이터(`count_calls`)예요. 처음에는 이 함수와, 두 수를 더하는 함수(`add`)만 있어요.

```python
def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper
```

이제 `@` 문법을 풀어 쓴 대입(`add = count_calls(add)`)과 두 번의 호출을 따라가 볼게요.

::: sketch
```json
{"caption": "add = count_calls(add): 이름이 감싼 함수로 옮겨 가고, 호출이 그 안을 지나가요", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "def add", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "def add(a, b): return a + b", "tone": "red", "size": 21}, {"id": "nl", "type": "text", "x": 24, "y": 76, "label": "이름", "tone": "mute", "size": 18}, {"id": "name", "type": "box", "x": 24, "y": 96, "w": 84, "h": 44, "label": "add", "size": 22}, {"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① 원래 add", "tone": "red", "size": 20}, {"id": "nar", "type": "arrow", "x": 112, "y": 118, "x2": 414, "y2": 118, "tone": "blue"}], "note": "함수 정의(`def`)가 함수 객체 ①을 만들고 이름 add를 붙여요. 파란 화살표가 '이름이 가리키는 것'이에요.", "guess": {"ask": "count_calls(add)는 무엇을 돌려줄까요?", "choices": ["① 그대로", "새 함수 ②", "None"], "answer": ["새 함수 ②"]}}, {"title": "count_calls(add)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "count_calls(add)", "tone": "red", "size": 21}, {"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① 원래 add", "tone": "ink", "size": 20}, {"id": "wbox", "type": "box", "x": 200, "y": 200, "w": 200, "h": 110, "tone": "red"}, {"id": "wt", "type": "text", "x": 214, "y": 222, "label": "② wrapper", "tone": "red", "size": 20}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 0", "tone": "red", "size": 20}, {"id": "wf", "type": "text", "x": 214, "y": 286, "label": "func → ①", "tone": "red", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "red"}], "note": "데코레이터 함수가 불려서 ==감싼 함수 ②==를 새로 만들어요. ②는 받은 함수 ①을 클로저로 기억하고(func), 호출 횟수(calls = 0)를 달고 있어요.", "guess": {"ask": "대입이 끝나면 이름 add는 무엇을 가리킬까요?", "choices": ["①", "②"], "answer": ["②"]}}, {"title": "대입", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "add = count_calls(add)", "tone": "red", "size": 21}, {"id": "nar", "type": "arrow", "x": 76, "y": 144, "x2": 194, "y2": 220, "tone": "red"}, {"id": "wbox", "type": "box", "x": 200, "y": 200, "w": 200, "h": 110, "tone": "ink"}, {"id": "wt", "type": "text", "x": 214, "y": 222, "label": "② wrapper", "tone": "ink", "size": 20}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 0", "tone": "ink", "size": 20}, {"id": "wf", "type": "text", "x": 214, "y": 286, "label": "func → ①", "tone": "ink", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "mute"}], "note": "대입으로 이름 add가 ==②로 옮겨 붙어요==. 원래 함수 ①은 사라지지 않아요. ②의 func가 아직 가리키고 있거든요. `@count_calls` 한 줄이 바로 이 대입이에요."}, {"title": "add(1, 2) 부르기", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "add(1, 2)", "tone": "red", "size": 21}, {"id": "nar", "type": "arrow", "x": 76, "y": 144, "x2": 194, "y2": 220, "tone": "blue"}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 1", "tone": "red", "size": 20}, {"id": "caller", "type": "text", "x": 24, "y": 340, "label": "add(1, 2)", "tone": "red", "size": 21}, {"id": "car", "type": "arrow", "x": 60, "y": 322, "x2": 194, "y2": 294, "tone": "red"}], "note": "이제 add(1, 2)를 부르면 ②가 불려요. ②는 먼저 호출 횟수를 0에서 **1로** 올려요.", "guess": {"ask": "②는 그다음 무엇을 할까요?", "choices": ["3을 직접 계산해요", "①을 불러요"], "answer": ["①을 불러요"]}}, {"title": "①에 넘기기", "add": [{"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① 원래 add", "tone": "red", "size": 20}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 1", "tone": "ink", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "red"}, {"id": "fl", "type": "text", "x": 472, "y": 250, "label": "func(1, 2)", "tone": "red", "size": 20}, {"id": "car", "type": "arrow", "x": 60, "y": 322, "x2": 194, "y2": 294, "tone": "mute"}], "note": "②가 받은 인자를 그대로 펼쳐 func(1, 2), 곧 원래 함수 ①을 불러요. `*args, **kwargs` 덕분에 인자 모양을 몰라도 돼요."}, {"title": "결과 돌려주기", "remove": ["fl"], "add": [{"id": "orig", "type": "box", "x": 420, "y": 96, "w": 196, "h": 56, "label": "① 원래 add", "tone": "ink", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "mute"}, {"id": "caller", "type": "text", "x": 24, "y": 340, "label": "add(1, 2)  → 3", "tone": "red", "size": 21}], "note": "①이 돌려준 값(**3**)을 ②가 그대로 돌려줘요. 부른 쪽에서는 원래 add와 똑같은 결과를 받아요.", "guess": {"ask": "add(3, b=4)를 부르면 calls는?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "add(3, b=4)", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "add(3, b=4)", "tone": "red", "size": 21}, {"id": "wc", "type": "text", "x": 214, "y": 254, "label": "calls = 2", "tone": "red", "size": 20}, {"id": "far", "type": "arrow", "x": 404, "y": 286, "x2": 516, "y2": 158, "tone": "red"}, {"id": "fl", "type": "text", "x": 472, "y": 250, "label": "func(3, b=4)", "tone": "red", "size": 20}, {"id": "caller", "type": "text", "x": 24, "y": 340, "label": "add(3, b=4)  → 7", "tone": "red", "size": 21}, {"id": "car", "type": "arrow", "x": 60, "y": 322, "x2": 194, "y2": 294, "tone": "red"}], "note": "키워드 인자도 kwargs로 받아 그대로 넘겨요. 결과는 **7**, 호출 횟수는 ==2번==이에요."}]}
```
:::

파란 화살표는 이름 add가 가리키는 객체, 빨간색은 이번 단계에서 바뀌거나 지나가는 곳이에요.

```python
def count_calls(func):
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

def add(a, b):
    return a + b
original = add
add = count_calls(add)               # @count_calls를 풀어 쓴 대입
print(add is original, add.__name__, add.__closure__[0].cell_contents is original)
print(add(1, 2), add(3, b=4), add.calls)

@count_calls                         # 위 대입과 같은 일
def mul(a, b):
    "두 수를 곱해요"
    return a * b
print(mul(2, 3), mul.calls, mul.__name__, mul.__doc__)
```

실행 결과

```text
False wrapper True
3 7 2
6 1 wrapper None
```

마지막 줄에서 함수(`mul`)의 이름이 wrapper, 설명이 None으로 나와요. 이름 mul이 감싼 함수로 옮겨 갔기 때문이에요. `functools.wraps` 함수가 이걸 고쳐요.

## 왜 이렇게 돼요?

1. 함수가 객체라서, 함수를 받아 함수를 돌려주는 함수를 만들 수 있어요.
2. 감싼 함수가 원래 함수를 기억하려면 클로저가 필요해요. 매개변수 이름(`func`)은 `count_calls` 호출 안의 지역 이름이고, 감싼 함수가 그걸 붙잡아 둬요.
3. 원래 함수의 인자 모양을 모르니까 `*args, **kwargs` 꼴로 받아 그대로 펼쳐 넘겨요. 그래서 어떤 함수에나 붙어요.
4. `@` 기호는 이 대입을 함수 정의 바로 위에 적게 해 줄 뿐이에요. 이 문법을 들여온 Python 개선 제안서 PEP 318도 그렇게 설명해요. 장식이 정의 옆에 있어서 읽는 사람이 바로 알아봐요.

## 이럴 땐 조심해요

- **정의할 때 실행돼요.** 데코레이터 본문은 `def` 문을 만나는 순간(모듈을 불러올 때) 돌아요. 부를 때가 아니에요.
- **여러 개를 쌓으면 아래부터 감싸요.** 아래 코드처럼 `@tag("b")` 줄 밑에 `@tag("i")` 줄이 있으면 `hello = tag("b")(tag("i")(hello))` 대입과 같아요. 그래서 "장식: i"가 먼저 찍혀요.
- **인자를 받는 데코레이터는 한 겹 더 있어요.** `@tag("b")` 줄은 `tag("b")` 호출이 돌려준 데코레이터를 적용해요.
- **`@lru_cache` 장식을 붙인 함수의 인자는 해시 가능해야 해요.** 리스트를 넘기면 TypeError가 나요. 튜플로 바꿔 넘겨요.

```python
import functools
def tag(name):                       # 인자를 받아 데코레이터를 돌려줘요
    def deco(func):
        print("장식:", name)
        @functools.wraps(func)
        def wrapper(*args):
            return f"<{name}>{func(*args)}</{name}>"
        return wrapper
    return deco

@tag("b")
@tag("i")                            # 함수에 가까운 쪽이 먼저 감싸요
def hello(who):
    return "hi " + who
print(hello("kim"), hello.__name__)

@functools.lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(90), fib.cache_info())

@functools.lru_cache(maxsize=None)
def total(nums):
    return sum(nums)
try:
    total([1, 2])
except TypeError as e:
    print("TypeError:", e)
```

실행 결과

```text
장식: i
장식: b
<b><i>hi kim</i></b> hello
2880067194370816120 CacheInfo(hits=88, misses=91, maxsize=None, currsize=91)
TypeError: unhashable type: 'list'
```

`fib(90)` 호출은 서로 다른 인자 91개(0~90)만 실제로 계산했어요(misses=91). 나머지 88번은 기억해 둔 값을 돌려줬어요(hits=88).

::: fold
**JavaScript를 안다면**

- 같은 일을 고차 함수로 해요. `@` 없이 감싼 결과를 이름에 대입해요. 함수가 객체이고, 클로저가 원래 함수를 기억하고, 나머지 인자 문법(`...args`)으로 인자를 넘기는 것까지 같아요.
- 감싼 화살표 함수의 `name` 속성도 "wrapper"로 바뀌어요. Python에는 `functools.wraps` 함수라는 표준 해결책이 있어요.
- `@dec class A {}` 같은 데코레이터 문법은 이 글을 확인한 Node 26에서 SyntaxError였어요. TypeScript 같은 변환 도구에서 클래스와 클래스 멤버에만 써요. Python은 보통 함수에도 바로 써요.
:::

## 스스로 확인해 봐요

::: check
`@d1` 줄 아래 `@d2` 줄, 그 아래 `def f` 줄이 있으면 어떤 대입과 같을까요?

`f = d1(d2(f))` 대입과 같아요. 함수에 가까운 d2가 먼저 감싸고, 그 결과를 d1이 다시 감싸요.
:::

::: check
감싼 함수를 `def wrapper(x):` 줄처럼 인자 하나로 쓰면 어떤 함수에 붙였을 때 깨질까요? 내 말로 설명해 보세요.

인자가 둘 이상이거나 키워드 인자를 받는 함수예요. 감싼 함수가 `*args, **kwargs` 꼴로 받아 `func(*args, **kwargs)` 꼴로 넘겨야 어떤 인자 모양이든 그대로 전달돼요.
:::

::: check
안 보고 다시 해 보기: `functools.wraps` 함수를 써서, 실행 전후에 "시작"과 "끝"을 찍는 데코레이터(`log`)를 만들어 보세요.

`def log(func):` 줄 안에 `@functools.wraps(func)` 줄을 붙인 `def wrapper(*args, **kwargs):` 함수를 두어요. 그 안에서 "시작" 출력, `result = func(*args, **kwargs)`, "끝" 출력, `return result` 순서로 쓰고, 마지막에 `return wrapper` 줄을 써요.
:::
