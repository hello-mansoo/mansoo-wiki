---
{
  "title": "컴프리헨션",
  "titleEn": "Comprehension",
  "summary": "돌고, 거르고, 바꿔서 리스트·딕셔너리·집합을 한 줄로 만드는 문법이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["comprehension","list","generator"],
  "links": [
    {"to":"python/iterator-generator","kind":"then","reason":"컴프리헨션을 대괄호 대신 괄호로 감싸면, 리스트를 만들지 않고 값을 하나씩 내주는 제너레이터가 돼요. sum(x*x for x in a)가 그 모양이에요."},
    {"to":"python/mutable-immutable","kind":"related","reason":"컴프리헨션 [[0]*m for _ in range(n)]은 줄 리스트를 반복마다 새로 만들어서, 곱하기로 만든 표에서 한 줄을 고치면 모든 줄이 바뀌는 가변 객체 함정을 피해요."},
    {"to":"python/scope-closure","kind":"related","reason":"컴프리헨션은 자기 스코프가 있어서 반복 변수가 바깥으로 새지 않아요. 대신 안에서 만든 lambda는 클로저처럼 반복 변수를 나중에 읽어서 모두 마지막 값을 봐요."},
    {"to":"javascript/array-methods","kind":"contrasts","reason":"JavaScript의 filter·map 체인과 결과는 같지만, Python 컴프리헨션은 중간 배열 없이 한 번 돌며 거르기와 바꾸기를 함께 해요."}
  ],
  "sources": [
    {"title":"The Python Tutorial, §5.1.3 List Comprehensions","url":"https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference — Expressions: Comprehensions","url":"https://docs.python.org/3/reference/expressions.html#comprehensions","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"What's New In Python 3.0","url":"https://docs.python.org/3/whatsnew/3.0.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 709 – Inlined comprehensions","url":"https://peps.python.org/pep-0709/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-22"}
  ]
}
---
## 왜 필요해요?

"빈 리스트를 만들고, 원소를 돌면서, 조건을 보고, 바꾼 값을 붙인다." 이 네 줄이 코드마다 계속 나와요. 한 줄로 쓸 수는 없을까요? 컴프리헨션이 바로 그 한 줄이에요.

꼭 써야 하는 문법은 아니에요. 하지만 남의 풀이에는 거의 매번 나오고, 두 곳은 직접 쓸 줄 알아야 해요. 입력 한 줄을 숫자 리스트로 바꾸는 `[int(x) for x in input().split()]` 줄, 그리고 줄끼리 공유하지 않는 2차원 표를 만드는 `[[0] * m for _ in range(n)]` 줄이에요.

## 이름부터 알고 가요

- **리스트 컴프리헨션(list comprehension)**: `[값 for 이름 in 반복할 것 if 조건]` 꼴로 새 리스트를 만드는 식이에요. 이름은 수학의 조건 제시법(set-builder notation)에서 왔어요. {2x | x ∈ A, x > 0}처럼 "무엇을 모을지"를 먼저 쓰는 표기예요.
- **딕셔너리·집합 컴프리헨션**: 중괄호로 감싼 `{k: v for …}` 꼴과 `{x for …}` 꼴이에요.
- **제너레이터 표현식(generator expression)**: 괄호로 감싼 `(값 for …)` 꼴이에요. 리스트를 만들지 않고 값을 하나씩 내줘요.
- **조건 표현식(conditional expression)**: `A if 조건 else B` 꼴의 식이에요. 조건이 참이면 A, 거짓이면 B가 돼요.

비유하면 컴프리헨션은 **체 달린 깔때기**예요. 위에서 원소가 하나씩 들어오고, 체(if)를 통과한 것만 모양을 바꿔(값) 아래 그릇에 떨어져요.

## 한 칸씩 따라가 봐요

`a = [3, -1, 4, 0, 5]`에서 양수만 골라 두 배로 만들어 볼게요. 컴프리헨션 `[x * 2 for x in a if x > 0]` 한 줄은 대괄호 안을 "이 값을 모아요, a의 x마다, x > 0일 때만"으로 읽어요. 처음 결과는 빈 리스트예요.

::: sketch
```json
{"caption": "컴프리헨션이 원소를 하나씩 보며 새 리스트를 채우는 모습", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "처음", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "[x * 2 for x in a if x > 0]", "size": 22}, {"id": "la", "type": "text", "x": 24, "y": 100, "label": "a", "tone": "mute", "size": 20}, {"id": "lr", "type": "text", "x": 24, "y": 342, "label": "결과", "tone": "mute", "size": 20}, {"id": "s0", "type": "box", "x": 100, "y": 76, "w": 64, "h": 48, "label": "3", "tone": "ink"}, {"id": "s1", "type": "box", "x": 184, "y": 76, "w": 64, "h": 48, "label": "-1", "tone": "ink"}, {"id": "s2", "type": "box", "x": 268, "y": 76, "w": 64, "h": 48, "label": "4", "tone": "ink"}, {"id": "s3", "type": "box", "x": 352, "y": 76, "w": 64, "h": 48, "label": "0", "tone": "ink"}, {"id": "s4", "type": "box", "x": 436, "y": 76, "w": 64, "h": 48, "label": "5", "tone": "ink"}, {"id": "empty", "type": "text", "x": 108, "y": 342, "label": "[ ]", "tone": "mute", "size": 22}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if x > 0 ?"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "x * 2"}], "note": "a의 원소 다섯 개를 왼쪽부터 하나씩 꺼내요. 꺼낸 값마다 ==거르기(if)==를 먼저 보고, 통과하면 ==만들 값(x * 2)==을 계산해 결과 리스트 끝에 붙여요. 결과는 빈 리스트에서 시작해요.", "guess": {"ask": "x = 3일 때 결과에 무엇이 붙을까요?", "choices": ["3", "6", "아무것도"], "answer": ["6"]}}, {"title": "x = 3", "remove": ["empty"], "add": [{"id": "s0", "type": "box", "x": 100, "y": 76, "w": 64, "h": 48, "label": "3", "tone": "red"}, {"id": "r0", "type": "box", "x": 100, "y": 318, "w": 64, "h": 48, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "down", "type": "arrow", "x": 132, "y": 130, "x2": 132, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 3 > 0 → True", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "3 * 2 = 6", "tone": "blue"}, {"id": "right", "type": "arrow", "x": 348, "y": 221, "x2": 392, "y2": 221, "tone": "blue"}, {"id": "drop", "type": "arrow", "x": 440, "y": 252, "x2": 138, "y2": 310, "tone": "blue"}], "note": "이번 값은 x = **3**이에요. 조건(3 > 0)이 참(True)이라서 통과하고, 값(3 * 2 = 6)이 결과에 붙어요.", "guess": {"ask": "x = -1일 때 결과는 어떻게 될까요?", "choices": ["[6, -2]", "[6] 그대로"], "answer": ["[6] 그대로"]}}, {"title": "x = -1", "remove": ["right", "drop"], "add": [{"id": "s0", "type": "box", "x": 100, "y": 76, "w": 64, "h": 48, "label": "3", "tone": "mute"}, {"id": "s1", "type": "box", "x": 184, "y": 76, "w": 64, "h": 48, "label": "-1", "tone": "red"}, {"id": "r0", "type": "box", "x": 100, "y": 318, "w": 64, "h": 48, "label": "6", "tone": "ink"}, {"id": "down", "type": "arrow", "x": 216, "y": 130, "x2": 216, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if -1 > 0 → False", "tone": "red"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "건너뛰어요", "tone": "mute"}], "note": "이번 값은 x = **-1**이에요. 조건(-1 > 0)이 거짓(False)이라서 ==만들 값을 계산하지도 않고== 건너뛰어요. 결과는 그대로예요."}, {"title": "x = 4", "add": [{"id": "s1", "type": "box", "x": 184, "y": 76, "w": 64, "h": 48, "label": "-1", "tone": "mute"}, {"id": "s2", "type": "box", "x": 268, "y": 76, "w": 64, "h": 48, "label": "4", "tone": "red"}, {"id": "r1", "type": "box", "x": 184, "y": 318, "w": 64, "h": 48, "label": "8", "tone": "blue", "fill": "hachure"}, {"id": "down", "type": "arrow", "x": 300, "y": 130, "x2": 300, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 4 > 0 → True", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "4 * 2 = 8", "tone": "blue"}, {"id": "right", "type": "arrow", "x": 348, "y": 221, "x2": 392, "y2": 221, "tone": "blue"}, {"id": "drop", "type": "arrow", "x": 440, "y": 252, "x2": 222, "y2": 310, "tone": "blue"}], "note": "이번 값은 x = **4**예요. 통과해서 값 8이 붙어요.", "guess": {"ask": "x = 0이면 통과할까요?", "choices": ["통과해요", "건너뛰어요"], "answer": ["건너뛰어요"]}}, {"title": "x = 0", "remove": ["right", "drop"], "add": [{"id": "s2", "type": "box", "x": 268, "y": 76, "w": 64, "h": 48, "label": "4", "tone": "mute"}, {"id": "s3", "type": "box", "x": 352, "y": 76, "w": 64, "h": 48, "label": "0", "tone": "red"}, {"id": "r1", "type": "box", "x": 184, "y": 318, "w": 64, "h": 48, "label": "8", "tone": "ink"}, {"id": "down", "type": "arrow", "x": 384, "y": 130, "x2": 310, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 0 > 0 → False", "tone": "red"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "건너뛰어요", "tone": "mute"}], "note": "이번 값은 x = **0**이에요. 조건(0 > 0)이 거짓(False)이라서 건너뛰어요. 0은 양수가 아니니까요."}, {"title": "x = 5", "add": [{"id": "s3", "type": "box", "x": 352, "y": 76, "w": 64, "h": 48, "label": "0", "tone": "mute"}, {"id": "s4", "type": "box", "x": 436, "y": 76, "w": 64, "h": 48, "label": "5", "tone": "red"}, {"id": "r2", "type": "box", "x": 268, "y": 318, "w": 64, "h": 48, "label": "10", "tone": "blue", "fill": "hachure"}, {"id": "down", "type": "arrow", "x": 468, "y": 130, "x2": 310, "y2": 188, "tone": "red"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "if 5 > 0 → True", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "5 * 2 = 10", "tone": "blue"}, {"id": "right", "type": "arrow", "x": 348, "y": 221, "x2": 392, "y2": 221, "tone": "blue"}, {"id": "drop", "type": "arrow", "x": 440, "y": 252, "x2": 306, "y2": 310, "tone": "blue"}], "note": "이번 값은 x = **5**예요. 통과해서 값 10이 붙어요. 이제 꺼낼 원소가 없어요.", "guess": {"ask": "결과 리스트에는 몇 개가 남을까요?", "choices": ["2개", "3개", "5개"], "answer": ["3개"]}}, {"title": "끝", "remove": ["down", "right", "drop"], "add": [{"id": "s4", "type": "box", "x": 436, "y": 76, "w": 64, "h": 48, "label": "5", "tone": "mute"}, {"id": "r0", "type": "box", "x": 100, "y": 318, "w": 64, "h": 48, "label": "6", "tone": "blue"}, {"id": "r1", "type": "box", "x": 184, "y": 318, "w": 64, "h": 48, "label": "8", "tone": "blue"}, {"id": "r2", "type": "box", "x": 268, "y": 318, "w": 64, "h": 48, "label": "10", "tone": "blue"}, {"id": "gate", "type": "box", "x": 100, "y": 196, "w": 240, "h": 50, "label": "5개 중 3개 통과", "tone": "blue"}, {"id": "val", "type": "box", "x": 400, "y": 196, "w": 200, "h": 50, "label": "[6, 8, 10]", "tone": "blue"}], "note": "다섯 개 중 세 개만 남았어요. 뒤에 붙은 if 절은 ==개수를 줄이는 거르기==예요. 같은 일을 for 문 네 줄로 써도 결과는 같은 리스트 [6, 8, 10]이에요."}]}
```
:::

빨간 칸이 지금 꺼낸 원소, 흐린 칸이 이미 본 원소예요. 가운데 왼쪽 상자가 거르기, 오른쪽 상자가 만들 값이고, 파란 칸이 결과에 새로 붙은 값이에요.

같은 일을 for 문으로 쓰면 아래 네 줄이에요. 결과가 같아요.

```python
a = [3, -1, 4, 0, 5]
result = []
for x in a:
    if x > 0:
        result.append(x * 2)
print(result)
print([x * 2 for x in a if x > 0])
```

실행 결과

```text
[6, 8, 10]
[6, 8, 10]
```

여러 모양을 한 번에 볼게요. `for` 절이 둘이면 **바깥 반복부터** 왼쪽에 적어요.

```python
a = [3, -1, 4, 0, 5]
print([x if x > 0 else 0 for x in a])            # 바꾸기: if-else는 for 앞
print({x: x * x for x in range(4)})                # 딕셔너리
print(sorted({c for c in "banana"}))               # 집합(순서 없음 → 정렬)
grid = [[1, 2], [3, 4]]
print([v for row in grid for v in row])            # 바깥 for를 먼저 적어요
print([[r * 10 + c for c in range(3)] for r in range(2)])
```

실행 결과

```text
[3, 0, 4, 0, 5]
{0: 0, 1: 1, 2: 4, 3: 9}
['a', 'b', 'n']
[1, 2, 3, 4]
[[0, 1, 2], [10, 11, 12]]
```

## 왜 이렇게 돼요?

1. **만들 값이 맨 앞인 이유**: 조건 제시법이 "무엇을 모으는지"를 먼저 쓰기 때문이에요. 읽는 사람이 결과의 모양부터 봐요.
2. **거르는 if는 뒤, 바꾸는 if-else는 앞**: 뒤의 `if` 절은 원소를 넣을지 말지 정해서 개수가 줄어요. 앞의 조건 표현식은 넣을 값을 정할 뿐이라 개수가 그대로예요.
3. **자기 스코프**: Python 3부터 컴프리헨션은 함수처럼 따로 이름공간을 가져요. 그래서 반복 변수가 바깥 이름을 덮어쓰지 않아요. 반면 보통 `for` 문은 반복 변수를 남겨요. Python 3.12부터는 속도를 위해 함수를 따로 만들지 않고 펼쳐 넣지만(PEP 709), 반복 변수가 새지 않는 규칙은 같아요.

## 이럴 땐 조심해요

- **너무 길면 for 문으로**: for와 if가 셋 이상 겹치면 읽기 어려워요. 같은 일을 for 문으로 써도 정답이에요.
- **제너레이터 표현식은 한 번만**: 끝까지 꺼내면 비어 버려요.
- **lambda와 늦은 바인딩(late binding)**: 컴프리헨션 안에서 만든 lambda 함수는 만들 때가 아니라 **부를 때** 반복 변수를 읽어요. 그때 변수는 마지막 값이라 모두 2를 돌려줘요. 기본값 `i=i` 꼴로 그 순간 값을 붙잡아요.

```python
x = "바깥"
squares = [x * x for x in range(3)]
print(x, squares)          # 컴프리헨션의 x는 바깥 x와 다른 이름
for y in range(3):
    pass
print(y)                   # for 문의 반복 변수는 남아요
g = (x * x for x in range(4))
print(sum(g), sum(g))      # 두 번째는 이미 비어 있어요
fs = [lambda: i for i in range(3)]
print([f() for f in fs])
fs2 = [lambda i=i: i for i in range(3)]
print([f() for f in fs2])
```

실행 결과

```text
바깥 [0, 1, 4]
2
14 0
[2, 2, 2]
[0, 1, 2]
```

::: fold
**JavaScript를 안다면**

JavaScript에는 컴프리헨션이 없어서 `a.filter(x => x > 0).map(x => x * 2)`처럼 메서드를 이어 써요. 결과는 같지만, `filter` 메서드가 중간 배열을 하나 만든 뒤 `map` 메서드가 그 배열을 다시 돌아요.

- 2차원 펼치기는 JavaScript의 `flatMap` 메서드, Python은 for 두 개예요.
- JavaScript의 `for (let i …)` 반복은 돌 때마다 새 i를 만들어서, 클로저가 각자 0, 1, 2를 봐요. Python 컴프리헨션의 반복 변수는 하나라서 모두 마지막 값 2를 봐요. JavaScript 습관대로 쓰면 틀리는 곳이에요.
:::

## 스스로 확인해 봐요

::: check
두 식 `[x * x for x in range(6) if x % 2 == 0]`, `[x if x % 2 else -x for x in range(4)]` 각각의 결과는 무엇일까요?

앞은 `[0, 4, 16]`이에요(짝수 0, 2, 4만 남겨 제곱). 뒤는 `[0, 1, -2, 3]`이에요(거르지 않고 짝수만 부호를 바꿔요. -0은 0이에요).
:::

::: check
표를 만들 때 `[[0] * 3] * 3` 식 대신 `[[0] * 3 for _ in range(3)]` 식을 쓰는 이유를 "반복마다 무엇이 새로 만들어지나"로 설명해 보세요.

컴프리헨션은 반복할 때마다 `[0] * 3` 부분을 다시 계산해서 줄 리스트를 새로 만들어요. 바깥의 `* 3` 곱하기는 이미 만든 줄 하나를 세 번 가리키는 리스트를 만들 뿐이라, 한 줄을 고치면 세 줄이 모두 바뀌어요.
:::

::: check
안 보고 다시 해 보기: `[v for row in grid for v in row]` 식을 for 문 두 줄로 풀어 쓰세요. 어느 for가 바깥일까요?

`for row in grid:` 안에 `for v in row:` 줄을 두고 `result.append(v)` 호출을 해요. 컴프리헨션에서 왼쪽에 먼저 쓴 for가 바깥 반복이에요.
:::
