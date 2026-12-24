---
{
  "title": "함수 인자",
  "titleEn": "*args · **kwargs · Default Arguments",
  "summary": "넘긴 인자가 매개변수 칸에 채워지는 순서와, 기본값이 한 번만 만들어지는 규칙이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["functions","arguments","defaults"],
  "links": [
    {"to":"python/names-objects","kind":"builds_on","reason":"인자를 넘기면 매개변수 이름이 인자 객체에 하나 더 붙어요. 이름과 객체의 대입 규칙과 같아서, 함수 안에서 고친 리스트가 바깥에서도 보여요."},
    {"to":"python/mutable-immutable","kind":"builds_on","reason":"함수 기본값은 def를 실행할 때 한 번만 만들어져요. 그 값이 가변 리스트면 호출마다 같은 객체가 고쳐져서 앞선 호출의 흔적이 남아요."},
    {"to":"python/decorator","kind":"then","reason":"데코레이터의 감싸는 함수는 *args, **kwargs로 받은 인자를 그대로 펼쳐 원래 함수에 넘겨요. 그래서 인자 모양이 다른 어떤 함수든 감쌀 수 있어요."},
    {"to":"python/sorting-key","kind":"related","reason":"sorted 함수의 key와 reverse는 이름으로만 넘길 수 있는 키워드 전용 인자예요. 위치로 넘기면 TypeError가 나요."},
    {"to":"javascript/destructuring-spread","kind":"contrasts","reason":"JavaScript의 ...rest는 배열이고 기본값을 호출마다 새로 계산해요. Python의 *args는 튜플이고 기본값을 정의할 때 한 번만 계산해요."}
  ],
  "sources": [
    {"title":"The Python Tutorial — More on Defining Functions","url":"https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference — Expressions: Calls","url":"https://docs.python.org/3/reference/expressions.html#calls","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference, §8.7 Function definitions","url":"https://docs.python.org/3/reference/compound_stmts.html#function-definitions","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 570 – Python Positional-Only Parameters","url":"https://peps.python.org/pep-0570/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`print(*ans)`, `sorted(a, key=len, reverse=True)`, `def solve(*args):` 같은 줄을 처음 보면 별표와 등호가 무슨 뜻인지 헷갈려요. 넘긴 값이 함수 안의 어느 이름으로 들어가는지 규칙을 알면 한 번에 읽혀요.

함정도 하나 있어요. `def add(x, box=[])`처럼 쓰면 앞선 호출에서 넣은 값이 다음 호출에 남아요. 왜 그런지는 "기본값이 언제 만들어지나"로 설명돼요.

## 이름부터 알고 가요

- **매개변수(parameter)**: 함수 정의에 적은 이름이에요. **인자(argument)**는 호출할 때 넘기는 값이에요.
- **위치 인자(positional argument)**: 순서대로 칸을 채우는 인자예요. **키워드 인자(keyword argument)**는 `key=len`처럼 이름으로 칸을 채우는 인자예요.
- **기본값(default value)**: 인자가 안 오면 쓰는 값이에요. `def` 문을 실행하는 순간 **한 번** 계산돼요.
- **`*args` 매개변수**: 남는 위치 인자를 모으는 튜플이에요. **`**kwargs` 매개변수**는 남는 키워드 인자를 모으는 딕셔너리예요. args, kwargs는 관례일 뿐이고 핵심은 별표예요.
- **키워드 전용(keyword-only)**: `*` 뒤에 적은 매개변수예요. 이름으로만 넘길 수 있어요.
- **위치 전용(positional-only)**: `/` 앞에 적은 매개변수예요(Python 3.8부터). 위치로만 넘길 수 있어요.

비유하면 매개변수는 **이름표 붙은 의자**, 인자는 **들어오는 손님**이에요. 순서대로 온 손님은 앞 의자부터 앉고, 이름을 부르며 온 손님은 자기 이름 의자에 앉아요.

## 한 칸씩 따라가 봐요

함수 `def f(a, b=2, *args, c, d=4, **kw)` 하나를 `f(1, 10, 20, 30, c=3, e=5)` 꼴로 불러 볼게요. 처음엔 매개변수 칸 여섯 개가 모두 비어 있어요. 공식 문서(언어 레퍼런스의 Calls 절)의 규칙대로 하나씩 채워요.

::: sketch
```json
{"caption": "f(1, 10, 20, 30, c=3, e=5) 호출이 매개변수 칸을 채우는 순서", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "def", "type": "text", "x": 24, "y": 32, "label": "def f(a, b=2, *args, c, d=4, **kw)", "size": 22}, {"id": "lc", "type": "text", "x": 24, "y": 112, "label": "인자", "tone": "mute", "size": 18}, {"id": "ch0", "type": "box", "x": 110, "y": 92, "w": 56, "h": 40, "label": "1", "tone": "ink", "size": 20}, {"id": "ch1", "type": "box", "x": 178, "y": 92, "w": 56, "h": 40, "label": "10", "tone": "ink", "size": 20}, {"id": "ch2", "type": "box", "x": 246, "y": 92, "w": 56, "h": 40, "label": "20", "tone": "ink", "size": 20}, {"id": "ch3", "type": "box", "x": 314, "y": 92, "w": 56, "h": 40, "label": "30", "tone": "ink", "size": 20}, {"id": "ch4", "type": "box", "x": 382, "y": 92, "w": 76, "h": 40, "label": "c=3", "tone": "ink", "size": 20}, {"id": "ch5", "type": "box", "x": 470, "y": 92, "w": 76, "h": 40, "label": "e=5", "tone": "ink", "size": 20}, {"id": "na", "type": "text", "x": 48, "y": 220, "label": "a", "tone": "mute", "size": 18}, {"id": "sa", "type": "box", "x": 40, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nb", "type": "text", "x": 128, "y": 220, "label": "b", "tone": "mute", "size": 18}, {"id": "sb", "type": "box", "x": 120, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nargs", "type": "text", "x": 208, "y": 220, "label": "*args", "tone": "mute", "size": 18}, {"id": "sargs", "type": "box", "x": 200, "y": 236, "w": 118, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nc", "type": "text", "x": 336, "y": 220, "label": "c", "tone": "mute", "size": 18}, {"id": "sc", "type": "box", "x": 328, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nd", "type": "text", "x": 416, "y": 220, "label": "d", "tone": "mute", "size": 18}, {"id": "sd", "type": "box", "x": 408, "y": 236, "w": 70, "h": 52, "label": "·", "tone": "ink", "size": 20}, {"id": "nkw", "type": "text", "x": 496, "y": 220, "label": "**kw", "tone": "mute", "size": 18}, {"id": "skw", "type": "box", "x": 488, "y": 236, "w": 118, "h": 52, "label": "·", "tone": "ink", "size": 20}], "note": "위는 호출할 때 넘긴 인자 여섯 개, 아래는 함수 정의가 만든 매개변수 칸 여섯 개예요. 처음엔 칸이 모두 비어 있어요(·).", "guess": {"ask": "인자 1, 10은 어느 칸으로 갈까요?", "choices": ["a, b", "*args", "a, c"], "answer": ["a, b"]}}, {"title": "위치 인자", "add": [{"id": "ch0", "type": "box", "x": 110, "y": 92, "w": 56, "h": 40, "label": "1", "tone": "red", "size": 20}, {"id": "ch1", "type": "box", "x": 178, "y": 92, "w": 56, "h": 40, "label": "10", "tone": "red", "size": 20}, {"id": "sa", "type": "box", "x": 40, "y": 236, "w": 70, "h": 52, "label": "1", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "sb", "type": "box", "x": 120, "y": 236, "w": 70, "h": 52, "label": "10", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 138, "y": 138, "x2": 75, "y2": 200, "tone": "red"}, {"id": "ar1", "type": "arrow", "x": 206, "y": 138, "x2": 155, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "① 위치 인자는 앞 칸부터 채워요", "tone": "blue", "size": 22}], "note": "위치 인자 두 개(**1**, **10**)가 앞 칸 두 개(a, b)를 차례로 채워요. b에는 기본값 2가 있지만, 값이 들어왔으니 10이에요.", "guess": {"ask": "남은 20, 30은 어디로 갈까요?", "choices": ["c, d", "*args", "**kw"], "answer": ["*args"]}}, {"title": "*args", "add": [{"id": "ch0", "type": "box", "x": 110, "y": 92, "w": 56, "h": 40, "label": "1", "tone": "mute", "size": 20}, {"id": "ch1", "type": "box", "x": 178, "y": 92, "w": 56, "h": 40, "label": "10", "tone": "mute", "size": 20}, {"id": "ch2", "type": "box", "x": 246, "y": 92, "w": 56, "h": 40, "label": "20", "tone": "red", "size": 20}, {"id": "ch3", "type": "box", "x": 314, "y": 92, "w": 56, "h": 40, "label": "30", "tone": "red", "size": 20}, {"id": "sa", "type": "box", "x": 40, "y": 236, "w": 70, "h": 52, "label": "1", "tone": "ink", "size": 20}, {"id": "sb", "type": "box", "x": 120, "y": 236, "w": 70, "h": 52, "label": "10", "tone": "ink", "size": 20}, {"id": "sargs", "type": "box", "x": 200, "y": 236, "w": 118, "h": 52, "label": "(20, 30)", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 274, "y": 138, "x2": 247, "y2": 200, "tone": "red"}, {"id": "ar1", "type": "arrow", "x": 342, "y": 138, "x2": 271, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "② 남은 위치 인자는 *args 튜플로", "tone": "blue", "size": 22}], "note": "이름 있는 위치 칸은 a, b 둘뿐이에요. 남은 위치 인자 두 개(**20**, **30**)는 ==*args 칸에 튜플로== 모여요.", "guess": {"ask": "키워드 인자 c=3은 어느 칸으로 갈까요?", "choices": ["c", "**kw", "*args"], "answer": ["c"]}}, {"title": "키워드 c=3", "remove": ["ar1"], "add": [{"id": "ch2", "type": "box", "x": 246, "y": 92, "w": 56, "h": 40, "label": "20", "tone": "mute", "size": 20}, {"id": "ch3", "type": "box", "x": 314, "y": 92, "w": 56, "h": 40, "label": "30", "tone": "mute", "size": 20}, {"id": "ch4", "type": "box", "x": 382, "y": 92, "w": 76, "h": 40, "label": "c=3", "tone": "red", "size": 20}, {"id": "sargs", "type": "box", "x": 200, "y": 236, "w": 118, "h": 52, "label": "(20, 30)", "tone": "ink", "size": 20}, {"id": "sc", "type": "box", "x": 328, "y": 236, "w": 70, "h": 52, "label": "3", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 420, "y": 138, "x2": 363, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "③ 이름이 맞는 키워드 인자는 그 칸으로", "tone": "blue", "size": 22}], "note": "키워드 인자(**c=3**)는 이름이 같은 칸(c)으로 가요. 이 칸은 *args 뒤에 있어서 ==이름으로만== 채울 수 있는 칸이에요.", "guess": {"ask": "키워드 인자 e=5는 어디로 갈까요?", "choices": ["d", "**kw", "TypeError"], "answer": ["**kw"]}}, {"title": "**kw", "add": [{"id": "ch4", "type": "box", "x": 382, "y": 92, "w": 76, "h": 40, "label": "c=3", "tone": "mute", "size": 20}, {"id": "ch5", "type": "box", "x": 470, "y": 92, "w": 76, "h": 40, "label": "e=5", "tone": "red", "size": 20}, {"id": "sc", "type": "box", "x": 328, "y": 236, "w": 70, "h": 52, "label": "3", "tone": "ink", "size": 20}, {"id": "skw", "type": "box", "x": 488, "y": 236, "w": 118, "h": 52, "label": "{'e': 5}", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "ar0", "type": "arrow", "x": 508, "y": 138, "x2": 547, "y2": 200, "tone": "red"}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "④ 맞는 칸이 없는 키워드 인자는 **kw로", "tone": "blue", "size": 22}], "note": "키워드 인자(**e=5**)는 이름이 e인 칸이 없어요. 그래서 ==**kw 칸에 딕셔너리로== 모여요.", "guess": {"ask": "빈 칸 d의 값은?", "choices": ["None", "4", "TypeError"], "answer": ["4"]}}, {"title": "기본값", "remove": ["ar0"], "add": [{"id": "ch5", "type": "box", "x": 470, "y": 92, "w": 76, "h": 40, "label": "e=5", "tone": "mute", "size": 20}, {"id": "sd", "type": "box", "x": 408, "y": 236, "w": 70, "h": 52, "label": "4", "tone": "red", "size": 20, "fill": "hachure"}, {"id": "skw", "type": "box", "x": 488, "y": 236, "w": 118, "h": 52, "label": "{'e': 5}", "tone": "ink", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "⑤ 빈 칸은 기본값으로", "tone": "blue", "size": 22}], "note": "아직 빈 칸은 d뿐이에요. d에는 기본값(**4**)이 있어서 그 값을 써요. 기본값도 없는 빈 칸이 남으면 TypeError예요."}, {"title": "다 채움", "add": [{"id": "sd", "type": "box", "x": 408, "y": 236, "w": 70, "h": 52, "label": "4", "tone": "ink", "size": 20}, {"id": "rule", "type": "text", "x": 24, "y": 334, "label": "빈 칸이 없으니 몸통을 실행해요", "tone": "blue", "size": 22}], "note": "모든 칸이 찼어요. 이제 함수 몸통이 이 값들로 실행돼요. print 함수로 찍으면 a=1 b=10 args=(20, 30) c=3 d=4 kw={'e': 5} 꼴이에요."}]}
```
:::

빨간 화살표가 이번 규칙으로 옮겨 간 인자, 흐린 칸이 이미 자리를 찾은 인자예요. 맨 아래 파란 글씨가 지금 쓰는 규칙이에요.

기본값도 없는 빈 칸이 남거나, 한 칸에 값이 두 번 들어오려 하면 TypeError가 나요.

```python
def f(a, b=2, *args, c, d=4, **kw):
    print(f"a={a} b={b} args={args} c={c} d={d} kw={kw}")

f(1, 10, 20, 30, c=3, e=5)
f(1, c=3)
for call in (lambda: f(1), lambda: f(1, a=2, c=3)):
    try:
        call()
    except TypeError as e:
        print("TypeError:", e)
nums, opts = [4, 8, 6], {"c": 3, "e": 5}
f(*nums, **opts)            # 부를 때의 *, **는 거꾸로 "펼치기"
print(*nums, sep=", ")
```

실행 결과

```text
a=1 b=10 args=(20, 30) c=3 d=4 kw={'e': 5}
a=1 b=2 args=() c=3 d=4 kw={}
TypeError: f() missing 1 required keyword-only argument: 'c'
TypeError: f() got multiple values for argument 'a'
a=4 b=8 args=(6,) c=3 d=4 kw={'e': 5}
4, 8, 6
```

## 왜 이렇게 돼요?

1. **기본값이 한 번만 만들어지는 이유**: 공식 문서는 "기본값은 함수 정의를 실행할 때 왼쪽부터 계산된다"고 정해 둬요. 그 객체는 함수 객체에 붙어 있고(`f.__defaults__` 속성), 모든 호출이 같은 객체를 가리켜요.
2. 정수나 문자열 기본값은 고칠 수 없는 불변 객체라 문제가 없어요. 리스트나 딕셔너리 기본값만 고쳐지면서 흔적이 쌓여요.
3. **별표가 모으기와 펼치기 둘 다인 이유**: 정의의 `*args` 매개변수는 "남는 위치 인자를 튜플로 모아요", 호출의 `*nums` 인자는 "이 목록을 위치 인자로 펼쳐요"라는 뜻이에요. 같은 기호가 방향만 반대예요.
4. **키워드 전용을 두는 이유**: 옵션을 이름으로만 받으면, 나중에 옵션 순서를 바꿔도 부르는 쪽 코드가 깨지지 않아요.

## 이럴 땐 조심해요

- **가변 기본값**: 기본값을 `None` 값으로 두고, 호출마다 새 리스트를 만들어요.
- **`sorted` 함수의 `key`, `reverse` 인자는 키워드 전용**이라 이름을 꼭 붙여요.
- **위치 전용**: `def g(a, b, /)`의 a, b는 위치로만 넘겨요. 이름으로 넘기면 TypeError예요.

```python
def add(x, box=[]):          # 기본값 리스트는 def를 실행할 때 한 번 만들어져요
    box.append(x)
    return box
print(add(1), add(2), add.__defaults__)

def add2(x, box=None):       # None으로 두고 호출마다 새로 만들어요
    if box is None:
        box = []
    box.append(x)
    return box
print(add2(1), add2(2))

try:
    sorted([3, 1], lambda x: -x)     # key를 위치로 넘겼어요
except TypeError as e:
    print("TypeError:", e)

def g(a, b, /):              # / 앞은 위치로만 (3.8부터)
    return a + b
try:
    g(a=1, b=2)
except TypeError as e:
    print("TypeError:", e)
```

실행 결과

```text
[1, 2] [1, 2] ([1, 2],)
[1] [2]
TypeError: sorted expected 1 argument, got 2
TypeError: g() got some positional-only arguments passed as keyword arguments: 'a, b'
```

첫 줄에서 `add(1)` 호출과 `add(2)` 호출이 같은 리스트를 돌려줘서 둘 다 [1, 2]로 찍혀요. 출력은 세 값을 다 계산한 뒤에 한꺼번에 하거든요.

::: fold
**JavaScript를 안다면**

- **기본값**: JavaScript는 `function add(x, box = [])` 꼴의 기본값을 호출할 때마다 새로 계산해요. 그래서 두 번 불러도 [1], [2]예요. Python은 같은 리스트를 써요. 가장 크게 다른 곳이에요.
- **개수 검사**: JavaScript는 인자가 모자라면 `undefined` 값을 넣고, 남으면 조용히 버려요. Python은 TypeError로 멈춰요.
- **나머지 인자**: JavaScript의 `...rest` 매개변수는 배열, Python의 `*args` 매개변수는 튜플이에요.
- **키워드 인자**: JavaScript에는 없어서 `{ w, h }` 객체를 넘겨 구조 분해했어요. Python은 `area(h=2, w=5)`처럼 이름을 그대로 붙여요.
:::

## 스스로 확인해 봐요

::: check
함수 `def g(a, *rest, k=0)` 하나를 `g(1, 2, 3, 4)` 꼴로 부르면 a, rest, k는 각각 무엇일까요?

a는 1, rest는 (2, 3, 4), k는 0이에요. k는 별표 매개변수 뒤라 키워드 전용이고, 남은 위치 인자는 전부 rest가 가져가요.
:::

::: check
`def add(x, box=[])` 함수가 두 번째 호출에서 [1, 2]를 돌려주는 이유를 "언제 만들어지나"로 설명해 보세요.

빈 리스트는 `def` 문을 실행할 때 한 번 만들어져 함수 객체에 저장돼요. 호출마다 매개변수 box가 그 같은 리스트를 가리키고, append가 그 객체를 고치니까 첫 호출의 1이 남아 있어요.
:::

::: check
안 보고 다시 해 보기: 위 그림의 칸 여섯 개를 종이에 그리고, `f(5, c=1, d=9, z=0)` 호출로 다시 채워 보세요.

a=5, b=2(기본값), args=(), c=1, d=9, kw={'z': 0}이에요. 위치 인자가 하나뿐이라 b와 args는 기본값과 빈 튜플이에요.
:::
