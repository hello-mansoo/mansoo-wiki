---
{
  "title": "타입 힌트",
  "titleEn": "Type Hints",
  "summary": "기대하는 자료형을 적어 두는 표시예요. Python은 실행할 때 검사하지 않고, 검사 도구가 읽어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["typing","annotations","mypy"],
  "asOf": "2026-12-21",
  "reviewAfter": "2027-12-01",
  "links": [
    {"to":"javascript/typescript-structural","kind":"contrasts","reason":"TypeScript는 모양만 맞으면 같은 타입으로 보는 구조적 타입이 기본이고, Python 타입 힌트 검사기는 클래스 이름을 따지는 쪽이 기본이에요. 두 언어의 타입 검사가 어디서 갈리는지 비교해 볼 수 있어요."},
    {"to":"python/function-arguments","kind":"related","reason":"타입 힌트는 함수 인자의 매개변수 이름 뒤와 화살표(->) 뒤에 붙어요. 인자가 칸에 채워지는 규칙은 힌트가 있어도 그대로라서, 그 규칙을 먼저 보면 힌트가 어디에 붙는지 바로 보여요."},
    {"to":"python/dunder-methods","kind":"related","reason":"@dataclass는 클래스의 타입 힌트를 필드 목록으로 읽어 __init__ 같은 특수 메서드를 만들어 줘요. 힌트가 실행 중에 데이터로 쓰이는 예를 클래스와 특수 메서드에서 볼 수 있어요."},
    {"to":"python/venv-packages","kind":"then","reason":"타입 힌트를 검사하는 mypy는 표준 라이브러리에 없어서 따로 설치해야 해요. 프로젝트마다 가상 환경을 만들어 설치하는 방법을 이어서 보면 검사기를 바로 써 볼 수 있어요."}
  ],
  "sources": [
    {"title":"typing — Support for type hints","url":"https://docs.python.org/3/library/typing.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 484 – Type Hints","url":"https://peps.python.org/pep-0484/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 604 – Allow writing union types as X | Y","url":"https://peps.python.org/pep-0604/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"What's New In Python 3.14 — PEP 649 & PEP 749: Deferred evaluation of annotations","url":"https://docs.python.org/3/whatsnew/3.14.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"mypy documentation","url":"https://mypy.readthedocs.io/","publisher":"mypy project","kind":"official","accessed":"2026-12-21"},
    {"title":"Node.js — Modules: TypeScript (type stripping)","url":"https://nodejs.org/api/typescript.html","publisher":"OpenJS Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

`def solve(graph, start):` 한 줄만 보고 graph가 dict인지 리스트인지, start가 문자열인지 정수인지 알 수 있을까요? 코드가 길어지면 "여기에 문자열(`"1"`)을 넣었나, 정수(1)를 넣었나" 같은 실수가 실행해 봐야 드러나요.

타입 힌트는 기대하는 자료형을 코드에 적어 두는 표시예요. 사람과 편집기와 검사 도구가 이걸 읽고 **실행하기 전에** 실수를 찾아 줘요. 그런데 꼭 알아야 할 사실이 하나 있어요. **Python 자신은 실행할 때 힌트를 검사하지 않아요.** 이 페이지는 그 한 가지를 그림으로 확인해요.

## 이름부터 알고 가요

- **자료형(type)**: 값의 종류예요. 정수(`int`), 문자열(`str`), 리스트(`list`), 딕셔너리(`dict`) 같은 것이요.
- **타입 힌트(type hint), 어노테이션(annotation)**: 이름 옆에 적는 자료형이에요. `x: int`, `def f(a: str) -> int:`처럼 써요. 화살표(`->`) 뒤는 돌려주는 값의 자료형이에요.
- **`__annotations__` 속성**: 함수나 모듈이 힌트를 저장해 두는 dict예요.
- **정적 타입 검사기(static type checker)**: 코드를 실행하지 않고 읽기만 해서 힌트와 어긋난 곳을 찾는 도구예요. mypy, pyright가 있고 따로 설치해요.
- **제네릭(generic)**: `list[int]`처럼 안에 든 자료형까지 적는 힌트예요. 내장 자료형(`list`, `dict`)에 바로 대괄호를 붙이는 건 3.9부터예요(PEP 585). 그 전에는 `typing.List[int]` 꼴로 썼어요.
- **유니언(union)**: "둘 중 하나"라는 힌트예요. `Optional[int]` 힌트는 int 또는 None이고, 3.10부터는 `int | None` 꼴로도 써요(PEP 604).

PEP는 Python 개선 제안서(Python Enhancement Proposal)예요. 비유하면 타입 힌트는 택배 상자에 붙인 "깨지기 쉬움" 스티커예요. 상자 속 물건을 바꾸지는 않고, 읽어 주는 사람(검사기)이 있어야 쓸모가 생겨요.

## 한 칸씩 따라가 봐요

여덟 줄짜리 파일(`hint.py`)을 두 번 다뤄요. 한 번은 Python으로 실행하고, 한 번은 mypy로 검사해요. 6번 줄과 7번 줄에는 일부러 힌트와 다른 값을 넣었어요.

```python
def shortest(dist: dict[str, int], start: str) -> int:
    return dist[start]

n: int = 0
print(shortest({"a": 3}, "a"))
print(shortest({7: 3}, 7))          # 힌트와 다른 자료형
n = "열"                             # 힌트와 다른 값
print(n, shortest.__annotations__)
```

실행 결과

```text
3
3
열 {'dist': dict[str, int], 'start': <class 'str'>, 'return': <class 'int'>}
```

::: sketch
```json
{"caption": "같은 파일을 Python은 실행하고, 타입 검사기(mypy)는 읽기만 해요", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "준비", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "같은 hint.py를 두 도구에 줘요", "tone": "ink", "size": 20}, {"id": "hl", "type": "text", "x": 24, "y": 72, "label": "Python으로 실행", "size": 20}, {"id": "hr", "type": "text", "x": 336, "y": 72, "label": "mypy로 검사 (실행 안 함)", "size": 20}, {"id": "div", "type": "line", "x": 320, "y": 56, "x2": 320, "y2": 400, "tone": "gray"}], "note": "왼쪽은 Python이 파일을 **실행**하는 모습, 오른쪽은 mypy가 같은 파일을 **읽기만** 하는 모습이에요. 같은 줄을 나란히 따라가 볼게요.", "guess": {"ask": "1번 줄(def)에서 Python은 힌트로 무엇을 할까요?", "choices": ["자료형을 검사해요", "적어 두기만 해요"], "answer": ["적어 두기만 해요"]}}, {"title": "1번 줄(def)", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "1: def shortest(dist: dict[str, int], start: str) -> int:", "tone": "red", "size": 18}, {"id": "ann", "type": "box", "x": 24, "y": 92, "w": 280, "h": 46, "label": "힌트 저장만: dist, start, return", "tone": "red", "size": 18}, {"id": "sig1", "type": "text", "x": 336, "y": 104, "label": "dist: dict[str, int]", "tone": "red", "size": 18}, {"id": "sig2", "type": "text", "x": 336, "y": 130, "label": "start: str   → int", "tone": "red", "size": 18}], "note": "함수를 만들 때 Python은 힌트를 계산해서 `__annotations__`라는 dict에 ==저장만== 해요. mypy는 힌트를 읽고 '첫째 인자는 str 키 dict, 둘째는 str'이라고 기억해요."}, {"title": "4번 줄", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "4: n: int = 0", "tone": "red", "size": 18}, {"id": "ann", "type": "box", "x": 24, "y": 92, "w": 280, "h": 46, "label": "힌트 저장만: dist, start, return", "tone": "ink", "size": 18}, {"id": "sig1", "type": "text", "x": 336, "y": 104, "label": "dist: dict[str, int]", "tone": "ink", "size": 18}, {"id": "sig2", "type": "text", "x": 336, "y": 130, "label": "start: str   → int", "tone": "ink", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → 0", "tone": "red", "size": 18}, {"id": "nt", "type": "box", "x": 336, "y": 152, "w": 280, "h": 46, "label": "n은 int라고 기억", "tone": "red", "size": 18}], "note": "Python은 0에 이름표(n)를 붙여요. mypy는 '이 이름(n)에는 정수(int)만 와야 해요'라고 기억해요."}, {"title": "5번 줄", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "5: print(shortest({\"a\": 3}, \"a\"))", "tone": "red", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → 0", "tone": "ink", "size": 18}, {"id": "nt", "type": "box", "x": 336, "y": 152, "w": 280, "h": 46, "label": "n은 int라고 기억", "tone": "ink", "size": 18}, {"id": "o5", "type": "text", "x": 32, "y": 228, "label": "출력: 3", "tone": "red", "size": 18}, {"id": "r5", "type": "text", "x": 344, "y": 228, "label": "5번 줄: 통과", "tone": "blue", "size": 18}], "note": "힌트대로 불렀어요. Python은 3을 찍고, mypy도 **통과**시켜요.", "guess": {"ask": "6번 줄 shortest({7: 3}, 7)을 Python은 어떻게 할까요?", "choices": ["TypeError로 멈춰요", "그대로 3을 찍어요"], "answer": ["그대로 3을 찍어요"]}}, {"title": "6번 줄", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "6: print(shortest({7: 3}, 7))", "tone": "red", "size": 18}, {"id": "o5", "type": "text", "x": 32, "y": 228, "label": "출력: 3", "tone": "ink", "size": 18}, {"id": "o6", "type": "text", "x": 32, "y": 264, "label": "출력: 3", "tone": "red", "size": 18}, {"id": "r6", "type": "text", "x": 344, "y": 264, "label": "6번 줄: 오류 2개 (dict 키, 인자)", "tone": "red", "size": 18}], "note": "키도 인자도 정수예요. Python은 힌트를 보지 않으니 ==그대로 3을 찍어요==. mypy는 실행하지 않고도 **오류 2개**를 짚어요.", "guess": {"ask": "7번 줄 n = \"열\"을 mypy는 어떻게 볼까요?", "choices": ["통과", "오류"], "answer": ["오류"]}}, {"title": "7번 줄", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "7: n = \"열\"", "tone": "red", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → '열'", "tone": "red", "size": 18}, {"id": "o6", "type": "text", "x": 32, "y": 264, "label": "출력: 3", "tone": "ink", "size": 18}, {"id": "r6", "type": "text", "x": 344, "y": 264, "label": "6번 줄: 오류 2개 (dict 키, 인자)", "tone": "ink", "size": 18}, {"id": "r7", "type": "text", "x": 344, "y": 300, "label": "7번 줄: 오류 1개 (대입)", "tone": "red", "size": 18}], "note": "int라고 적은 이름에 문자열을 붙였어요. Python은 그냥 옮겨 붙이고, mypy는 **대입 오류**를 짚어요."}, {"title": "8번 줄, 끝", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "8: print(n, shortest.__annotations__)", "tone": "red", "size": 18}, {"id": "nv", "type": "box", "x": 24, "y": 152, "w": 280, "h": 46, "label": "n → '열'", "tone": "ink", "size": 18}, {"id": "o8", "type": "text", "x": 32, "y": 300, "label": "출력: 열 + 힌트 dict", "tone": "red", "size": 18}, {"id": "r7", "type": "text", "x": 344, "y": 300, "label": "7번 줄: 오류 1개 (대입)", "tone": "ink", "size": 18}, {"id": "ls", "type": "box", "x": 24, "y": 340, "w": 280, "h": 50, "label": "끝까지 실행, 멈춤 0번", "tone": "blue", "fill": "hachure", "size": 18}, {"id": "rs", "type": "box", "x": 336, "y": 340, "w": 280, "h": 50, "label": "실행 0번, 오류 3개", "tone": "red", "fill": "hachure", "size": 18}], "note": "Python은 끝까지 실행했어요. 힌트 때문에 멈춘 적이 ==한 번도 없어요==. mypy는 한 줄도 실행하지 않고 **오류 3개**를 찾았어요."}]}
```
:::

왼쪽은 실행, 오른쪽은 검사예요. 빨간색이 이번 줄에서 바뀐 곳이에요.

같은 파일을 mypy로 검사한 결과예요. Python 3.9 가상 환경에 설치한 mypy 1.19.1로 돌렸어요.

```text
$ python -m mypy hint.py
hint.py:6: error: Dict entry 0 has incompatible type "int": "int"; expected "str": "int"  [dict-item]
hint.py:6: error: Argument 2 to "shortest" has incompatible type "int"; expected "str"  [arg-type]
hint.py:7: error: Incompatible types in assignment (expression has type "str", variable has type "int")  [assignment]
Found 3 errors in 1 file (checked 1 source file)
```

Python은 끝까지 실행했고, mypy는 한 줄도 실행하지 않고 세 곳(6번 줄 두 곳, 7번 줄 한 곳)을 짚었어요.

## 왜 이렇게 돼요?

1. Python은 동적 타입(dynamic typing) 언어예요. 이름에는 아무 객체나 붙을 수 있고, 자료형은 이름이 아니라 객체 쪽에 있어요.
2. 실행 중에 힌트를 검사하면 호출할 때마다 비용이 들고, 힌트 없이 짠 수많은 코드가 깨져요. 그래서 PEP 484는 힌트를 **선택 사항이고 실행 중에는 강제하지 않는 것**으로 정했어요.
3. 대신 힌트를 객체로 남겨 둬서 도구가 쓰게 했어요. mypy는 소스를 읽어 검사하고, `@dataclass` 장식은 실행 중에 저장된 힌트를 읽어 필드를 만들어요.

## 이럴 땐 조심해요

- **버전마다 쓸 수 있는 문법이 달라요.** 유니언을 세로 막대로 쓰는 `int | None` 꼴은 3.10부터예요. 3.9에서 그대로 쓰면 `def` 문을 실행하는 순간 힌트를 계산하다가 TypeError가 나요.

```python
try:
    exec("def f(x: int | None) -> int:\n    return 0 if x is None else x")
except TypeError as e:
    print("3.9에서 TypeError:", e)
```

실행 결과

```text
3.9에서 TypeError: unsupported operand type(s) for |: 'type' and 'NoneType'
```

- 파일 맨 위에 `from __future__ import annotations` 한 줄을 두면 힌트를 계산하지 않고 문자열로 저장해요. 그래서 3.9에서도 돌아가요.

```python
from __future__ import annotations
def f(x: int | None) -> int:
    return 0 if x is None else x
print(f(None), f.__annotations__)
```

실행 결과

```text
0 {'x': 'int | None', 'return': 'int'}
```

- **3.14부터는 힌트를 늦게 계산해요.** 공식 문서(What's New 3.14)에 따르면 PEP 649와 PEP 749로 힌트를 필요할 때 계산해요. 이 페이지의 예제는 3.9에서만 돌렸어요.
- **코딩 테스트 채점 사이트에서는 득도 실도 거의 없어요.** 실행 속도와 결과는 같고, 채점 서버의 Python 버전이 낮으면 새 문법이 오히려 오류를 내요. 프로그래머스의 `solution` 함수에 힌트가 미리 적혀 있을 때가 있는데, 지켜도 되고 무시해도 실행은 돼요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**Python 실행**

파일을 위에서부터 실제로 돌려요. 힌트는 계산해서 저장만 하고 따지지 않아요. 힌트와 다른 값이 들어와도 그 값으로 할 수 있는 일이면 그대로 해요.
:::
::: col
**타입 검사기(mypy)**

파일을 한 줄도 돌리지 않고 읽기만 해요. 힌트끼리 맞는지 따져서 어긋난 줄 번호를 알려 줘요. 실행해야만 아는 값(입력, 파일 내용)은 모르고 힌트만 믿어요.
:::
::::

::: fold
**JavaScript를 안다면**

TypeScript도 실행할 때 타입을 버려요. Node 26은 `.ts` 파일의 타입만 지우고 바로 실행해서, 위와 같은 실수를 넣은 TypeScript 파일도 3, 3, 열을 찍었어요. 검사는 `tsc` 같은 별도 도구가 해요.

- 같은 점: 둘 다 실행 중에는 타입을 검사하지 않고, 검사는 별도 도구(mypy ↔ tsc)가 해요.
- 다른 점 1: TypeScript 타입은 실행 전에 지워져 흔적이 없어요. Python 힌트는 `__annotations__` 속성에 남아 실행 중에 읽을 수 있어요.
- 다른 점 2: TypeScript는 모양(속성)이 맞으면 같은 타입으로 보는 구조적 타입이 기본이에요. Python 검사기는 클래스 이름으로 따지는 게 기본이고, `typing.Protocol` 클래스로 "이 메서드만 있으면 돼요"를 적을 때만 모양으로 봐요.
:::

## 스스로 확인해 봐요

::: check
`def f(x: int) -> int: return x * 2` 함수에 `f("ab")` 호출을 하면 Python은 어떻게 할까요?

힌트를 검사하지 않으니 그대로 실행해서 `'abab'` 문자열을 돌려줘요. int 자리에 문자열을 넘긴 실수는 mypy 같은 검사기를 돌려야 잡혀요.
:::

::: check
3.9 채점 서버에서 `def f(x: list[int] | None):` 줄이 오류를 내는 이유와, 고치는 방법 두 가지를 말해 보세요.

세로 막대 유니언은 3.10부터라서 3.9에서는 힌트를 계산하는 순간 TypeError가 나요. `typing` 모듈에서 가져온 `Optional[list[int]]` 꼴로 쓰거나, 파일 맨 위에 `from __future__ import annotations` 줄을 두면 돼요.
:::

::: check
안 보고 다시 해 보기: 그래프(`dict[int, list[int]]`)와 시작 정점(int)을 받아 방문 순서(`list[int]`)를 돌려주는 너비 우선 탐색 함수의 첫 줄을 힌트와 함께 써 보세요.

`def bfs(graph: dict[int, list[int]], start: int) -> list[int]:` 줄이에요. 3.9부터는 내장 자료형(`list`, `dict`)에 바로 대괄호를 붙일 수 있어요.
:::
