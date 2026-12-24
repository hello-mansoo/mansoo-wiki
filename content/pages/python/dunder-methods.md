---
{
  "title": "클래스와 특수 메서드",
  "titleEn": "Class · Dunder Methods",
  "summary": "+, ==, <, len, for 같은 문법이 객체의 __이름__ 메서드 호출로 바뀌는 규칙이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["class","dunder","operator-overloading"],
  "links": [
    {"to":"javascript/prototype-class","kind":"contrasts","reason":"JavaScript 클래스도 메서드를 클래스에 두고 인스턴스가 찾아 써요. 다만 Python은 self를 첫 매개변수로 직접 받고, 특수 메서드로 연산자의 뜻까지 정할 수 있어요. 두 언어의 클래스를 나란히 보면 차이가 분명해져요."},
    {"to":"python/is-vs-eq","kind":"related","reason":"== 연산자는 특수 메서드 __eq__를 부르고, 정의하지 않으면 같은 객체인지로 비교해요. is와 == 차이를 알면 __eq__만 정의했을 때 집합에 못 넣는 이유도 보여요."},
    {"to":"python/heapq","kind":"related","reason":"heapq와 sorted는 원소를 < 연산자로 비교해요. 특수 메서드 __lt__를 정의한 객체는 튜플로 감싸지 않아도 힙에 넣고 정렬할 수 있어요."},
    {"to":"python/iterator-generator","kind":"related","reason":"for 문은 특수 메서드 __iter__로 이터레이터를 얻고 __next__로 값을 꺼내요. 이 규칙을 이터레이터와 제너레이터에서 보면 직접 만든 객체도 for로 돌릴 수 있어요."},
    {"to":"python/mutable-immutable","kind":"related","reason":"해시 가능한 객체를 만들려면 __hash__와 __eq__가 같은 필드를 쓰고 그 필드가 바뀌지 않아야 해요. 가변과 불변의 차이가 바로 그 약속의 바탕이에요."}
  ],
  "sources": [
    {"title":"The Python Language Reference, §3.3 Special method names","url":"https://docs.python.org/3/reference/datamodel.html#special-method-names","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference — object.__hash__","url":"https://docs.python.org/3/reference/datamodel.html#object.__hash__","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Tutorial, §9 Classes","url":"https://docs.python.org/3/tutorial/classes.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"dataclasses — Data Classes","url":"https://docs.python.org/3/library/dataclasses.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

내가 만든 점(Point) 객체를 더하고, 정렬하고, 집합에 넣으려면 어떻게 해야 할까요? Python에서 `x + y`, `x == y`, `x < y`, `len(x)`, `for v in x`, `print(x)` 같은 식은 모두 **정해진 이름의 메서드 호출**로 바뀌어요.

이 규칙을 알면 내 객체도 정렬하고, 힙과 집합에 넣고, 보기 좋게 출력할 수 있어요. 모르면 "객체를 집합에 넣었더니 TypeError", "출력했더니 `<__main__.Point object at 0x…>`" 같은 일을 만나요.

## 이름부터 알고 가요

- **클래스(class)**: 객체를 찍어 내는 틀이에요. **인스턴스(instance)**는 그 틀로 만든 객체 하나예요.
- **`self`**: 메서드가 받는 첫 매개변수예요. 메서드를 부른 인스턴스가 여기에 들어와요.
- **특수 메서드(special method)**: 이름 앞뒤에 밑줄 두 개가 붙은 메서드예요. 밑줄 두 개(double underscore)를 줄여 **던더(dunder) 메서드**라고도 불러요.
- **`__init__` 메서드**: 새 인스턴스의 속성을 채워요. **`__repr__` 메서드**: 개발자가 보는 표시 문자열을 돌려줘요.
- **연산자 오버로딩(operator overloading)**: `+`, `<` 같은 연산자의 뜻을 내 클래스에 맞게 정하는 거예요.
- **해시 가능(hashable)**: 해시 값을 줄 수 있고 그 값이 바뀌지 않는 객체예요. 딕셔너리 키와 집합 원소가 될 수 있어요.

비유하면 특수 메서드는 **콘센트 규격**이에요. 내 가전에 규격에 맞는 플러그(`__lt__` 같은 이름)만 달면, 정렬이나 집합 같은 벽 콘센트에 그대로 꽂혀요.

## 한 칸씩 따라가 봐요

처음에는 특수 메서드 다섯 개를 정의한 클래스(Point) 하나가 있어요. 여기서 점을 만들고, 더하고, 비교하고, 정렬하고, 출력하고, 집합에 넣어 볼게요. 문법 하나가 사건 하나예요.

::: sketch
```json
{"caption": "문법 하나가 특수 메서드 호출 하나로 바뀌는 모습: Point(1, 2), +, ==, sorted, print, 집합", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "class Point", "add": [{"id": "l1", "type": "text", "x": 24, "y": 24, "label": "내가 쓴 것", "tone": "mute", "size": 18}, {"id": "l2", "type": "text", "x": 24, "y": 100, "label": "Python이 부르는 것", "tone": "mute", "size": 18}, {"id": "l3", "type": "text", "x": 24, "y": 176, "label": "결과", "tone": "mute", "size": 18}, {"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "—", "tone": "mute", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "—", "tone": "mute", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "—", "tone": "mute", "size": 19}, {"id": "lt", "type": "text", "x": 24, "y": 254, "label": "Point 클래스의 특수 메서드", "tone": "mute", "size": 18}, {"id": "m0", "type": "box", "x": 24, "y": 280, "w": 186, "h": 38, "label": "__init__", "tone": "ink", "size": 18}, {"id": "m1", "type": "box", "x": 222, "y": 280, "w": 186, "h": 38, "label": "__repr__", "tone": "ink", "size": 18}, {"id": "m2", "type": "box", "x": 420, "y": 280, "w": 186, "h": 38, "label": "__eq__", "tone": "ink", "size": 18}, {"id": "m3", "type": "box", "x": 24, "y": 326, "w": 186, "h": 38, "label": "__add__", "tone": "ink", "size": 18}, {"id": "m4", "type": "box", "x": 222, "y": 326, "w": 186, "h": 38, "label": "__lt__", "tone": "ink", "size": 18}, {"id": "m5", "type": "box", "x": 420, "y": 326, "w": 186, "h": 38, "label": "__hash__ = None", "tone": "mute", "size": 18}], "note": "클래스(Point)에 특수 메서드 다섯 개를 정의했어요. 그중 `__eq__` 메서드를 정의했기 때문에 ==해시는 꺼져 있어요==(`__hash__ = None`, 흐린 칸).", "guess": {"ask": "Point(1, 2)를 쓰면 Python이 부르는 메서드는?", "choices": ["__init__", "__repr__", "__add__"], "answer": ["__init__"]}}, {"title": "Point(1, 2)", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "p = Point(1, 2)", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "Point.__init__(p, 1, 2)", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "p.__dict__ → {'x': 1, 'y': 2}", "tone": "blue", "size": 19}, {"id": "m0", "type": "box", "x": 24, "y": 280, "w": 186, "h": 38, "label": "__init__", "tone": "red", "size": 18}], "note": "괄호로 부르면 새 객체를 만든 뒤 `__init__` 메서드를 불러요. 첫 인자(self)가 방금 만든 객체 p예요. 속성 표(`p.__dict__`)가 채워져요.", "guess": {"ask": "p + q는 어떤 메서드로 바뀔까요?", "choices": ["__add__", "__eq__", "__lt__"], "answer": ["__add__"]}}, {"title": "p + q", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "p + q", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "type(p).__add__(p, q)", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "Point(4, 6)", "tone": "blue", "size": 19}, {"id": "m0", "type": "box", "x": 24, "y": 280, "w": 186, "h": 38, "label": "__init__", "tone": "ink", "size": 18}, {"id": "m3", "type": "box", "x": 24, "y": 326, "w": 186, "h": 38, "label": "__add__", "tone": "red", "size": 18}], "note": "`+` 연산자는 왼쪽 객체의 ==자료형에서== `__add__` 메서드를 찾아 불러요. 결과로 새 Point가 하나 생겨요."}, {"title": "==", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "p == Point(1, 2)", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "p.__eq__(Point(1, 2))", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "True", "tone": "blue", "size": 19}, {"id": "m2", "type": "box", "x": 420, "y": 280, "w": 186, "h": 38, "label": "__eq__", "tone": "red", "size": 18}, {"id": "m3", "type": "box", "x": 24, "y": 326, "w": 186, "h": 38, "label": "__add__", "tone": "ink", "size": 18}], "note": "`==` 연산자는 `__eq__` 메서드를 불러요. 내용(x, y)이 같아서 결과는 참(**True**)이에요. 같은 객체인지 묻는 `is` 연산자는 여전히 False예요.", "guess": {"ask": "sorted([q, p])가 원소를 비교할 때 부르는 메서드는?", "choices": ["__eq__", "__lt__", "__add__"], "answer": ["__lt__"]}}, {"title": "sorted", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "sorted([q, p])", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "p.__lt__(q) → True", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "[Point(1, 2), Point(3, 4)]", "tone": "blue", "size": 19}, {"id": "m2", "type": "box", "x": 420, "y": 280, "w": 186, "h": 38, "label": "__eq__", "tone": "ink", "size": 18}, {"id": "m4", "type": "box", "x": 222, "y": 326, "w": 186, "h": 38, "label": "__lt__", "tone": "red", "size": 18}], "note": "sorted 함수는 원소를 `<` 연산자로만 비교해요. 그래서 `__lt__` 메서드가 불려요. 이 둘을 정렬할 때 CPython은 '뒤 원소(p) < 앞 원소(q)?'를 물었어요."}, {"title": "print(p)", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "print(p)", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "__str__ 없음 → p.__repr__()", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "Point(1, 2)", "tone": "blue", "size": 19}, {"id": "m1", "type": "box", "x": 222, "y": 280, "w": 186, "h": 38, "label": "__repr__", "tone": "red", "size": 18}, {"id": "m4", "type": "box", "x": 222, "y": 326, "w": 186, "h": 38, "label": "__lt__", "tone": "ink", "size": 18}], "note": "print 함수는 문자열이 필요해서 `__str__` 메서드를 찾는데, 없으면 `__repr__` 메서드를 ==대신== 써요. 그래서 Point(1, 2)가 찍혀요.", "guess": {"ask": "{p}처럼 집합에 넣으면 어떻게 될까요?", "choices": ["잘 들어가요", "TypeError"], "answer": ["TypeError"]}}, {"title": "{p}", "add": [{"id": "b1", "type": "box", "x": 24, "y": 38, "w": 300, "h": 44, "label": "{p}", "tone": "red", "size": 22}, {"id": "b2", "type": "box", "x": 24, "y": 114, "w": 400, "h": 44, "label": "hash(p): __hash__ = None", "tone": "red", "size": 20}, {"id": "b3", "type": "box", "x": 24, "y": 190, "w": 420, "h": 44, "label": "TypeError: unhashable type: 'Point'", "tone": "blue", "size": 19}, {"id": "m1", "type": "box", "x": 222, "y": 280, "w": 186, "h": 38, "label": "__repr__", "tone": "ink", "size": 18}, {"id": "m5", "type": "box", "x": 420, "y": 326, "w": 186, "h": 38, "label": "__hash__ = None", "tone": "red", "size": 18}], "note": "집합에 넣으려면 해시가 필요해요. 그런데 `__eq__` 메서드를 정의하면서 해시가 꺼져서(None) 오류(**TypeError**)가 나요."}]}
```
:::

빨간 칸이 내가 쓴 식과 그 식이 바뀐 메서드 호출이에요. 아래 줄에서 같은 빨간색 메서드가 실제로 불린 메서드예요.

```python
class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def __repr__(self):
        return f"Point({self.x}, {self.y})"
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)
    def __add__(self, other):
        return Point(self.x + other.x, self.y + other.y)
    def __lt__(self, other):
        return (self.x, self.y) < (other.x, other.y)

p, q = Point(1, 2), Point(3, 4)
print(p.__dict__)
print(p + q, p == Point(1, 2), p is Point(1, 2), p < q)
print(sorted([q, p]), Point.__add__(p, q))
```

실행 결과

```text
{'x': 1, 'y': 2}
Point(4, 6) True False True
[Point(1, 2), Point(3, 4)] Point(4, 6)
```

자주 만나는 짝은 이래요.

| 내가 쓴 것 | Python이 부르는 것 | 정의하지 않으면 |
|---|---|---|
| `p + q` | `__add__` | TypeError |
| `p == r` | `__eq__` | 같은 객체인지(`is`)로 비교 |
| `p < q`, `sorted`, `heappush` | `__lt__` | TypeError |
| `print(p)`, `str(p)` | `__str__`, 없으면 `__repr__` | `<… object at 0x…>` |
| `len(b)`, `b[0]`, `for x in b` | `__len__`, `__getitem__`, `__iter__` | TypeError |
| `{p}`, `d[p]` | `__hash__` | 같은 객체인지로 해시 |

## 왜 이렇게 돼요?

1. `+` 기호가 정수에서는 덧셈, 문자열에서는 이어 붙이기인 것도 자료형마다 `__add__` 메서드가 달라서예요. 같은 규칙을 내 클래스에도 열어 두면 sorted, heapq, 집합, for 같은 도구가 내 객체를 내장 자료형과 똑같이 다뤄요.
2. 메서드는 클래스에 붙은 보통 함수이고, `p.f()` 호출은 `Point.f(p)` 호출의 줄임말이에요. 그래서 첫 매개변수(`self`)를 직접 적어요. 위 출력의 `Point.__add__(p, q)` 호출이 그 증거예요.
3. 공식 문서에는 "같다고 판정되는 두 객체는 해시도 같아야 한다"는 약속이 있어요. 내용으로 같다고 정해 놓고 해시는 객체 주소로 두면 이 약속이 깨지니까, `__eq__` 메서드를 정의하면 Python이 해시를 아예 꺼요.

## 이럴 땐 조심해요

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)
print(Point.__hash__)                  # __eq__만 정의하면 None이 돼요
try:
    {Point(1, 2)}
except TypeError as e:
    print("TypeError:", e)

class Plain:
    def __init__(self, v):
        self.v = v
a = Plain(1)
print(a == Plain(1), a == a, repr(a).startswith("<__main__.Plain object at 0x"))

from dataclasses import dataclass
@dataclass(frozen=True, order=True)    # __init__, __repr__, __eq__, __lt__, __hash__를 만들어 줘요
class P2:
    x: int
    y: int
print(P2(1, 2), {P2(1, 2), P2(1, 2)}, sorted([P2(3, 0), P2(1, 9)]))
try:
    P2(1, 2).x = 5
except Exception as e:
    print(type(e).__name__, e)
```

실행 결과

```text
None
TypeError: unhashable type: 'Point'
False True True
P2(x=1, y=2) {P2(x=1, y=2)} [P2(x=1, y=9), P2(x=3, y=0)]
FrozenInstanceError cannot assign to field 'x'
```

- **`__eq__` 메서드만 정의한 클래스는 집합이나 딕셔너리 키에 못 넣어요.** 바뀌지 않는 필드로 `__hash__` 메서드도 정의하거나, `@dataclass(frozen=True)` 장식을 써요.
- **`__eq__` 메서드가 없으면** 내용이 같아도 다른 객체면 False예요. 셋째 줄의 첫 값이 그거예요.
- **`__repr__` 메서드가 없으면** 출력에 메모리 주소가 나와요. 디버깅할 때 이것부터 정의해요.
- **코딩 테스트에서는** 튜플 `(x, y)` 하나가 더 짧고, 같음 비교와 크기 비교와 해시가 이미 다 돼요.

::: fold
**JavaScript를 안다면**

- JavaScript에는 연산자 오버로딩이 없어요. `toString()` 메서드를 둔 두 객체를 `p + q` 식으로 더하면 문자열로 바뀌어 "Point(1, 2)Point(3, 4)"가 돼요.
- `===` 연산자는 같은 객체인지만 봐요. 내용 비교는 함수를 직접 써요. Python의 `==` 연산자는 `__eq__` 메서드로 내용 비교를 정할 수 있어요.
- `Set` 객체는 내용이 같아도 다른 객체면 따로 세요(크기 2). Python 집합은 `__eq__`, `__hash__` 두 메서드로 같음을 정해요.
- 키워드 `this` 값은 자동으로 들어오지만, Python은 첫 매개변수(`self`)로 직접 적어요.
:::

## 스스로 확인해 봐요

::: check
Point 객체 리스트를 `sorted(points)` 호출로 TypeError 없이 정렬하려면 최소한 무엇을 정의해야 할까요?

`__lt__` 메서드 하나예요. 정렬은 원소를 `<` 연산자로만 비교하거든요. 클래스를 고치기 싫으면 `key=lambda p: (p.x, p.y)` 인자를 넘겨도 돼요.
:::

::: check
`__eq__` 메서드를 정의했더니 `visited.add(point)` 호출에서 TypeError가 나요. 이유와 해결 방법을 내 말로 설명해 보세요.

같다고 판정되는 객체는 해시도 같아야 한다는 약속을 지키려고, Python이 해시를 꺼 버렸기 때문이에요(`__hash__ = None`). x, y로 해시를 돌려주는 `__hash__` 메서드를 정의하고 x, y를 바꾸지 않거나, `@dataclass(frozen=True)` 장식을 써요.
:::

::: check
안 보고 다시 해 보기: `__init__`, `__len__`, `__iter__` 메서드를 가진 클래스(`Bag`)를 만들어서 `len(b)` 호출과 `list(b)` 호출이 되게 해 보세요.

`__init__` 메서드에서 `self.items = list(items)` 대입을 하고, `__len__` 메서드는 `len(self.items)` 값을, `__iter__` 메서드는 `iter(self.items)` 값을 돌려줘요.
:::
