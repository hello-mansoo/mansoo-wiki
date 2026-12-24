---
{
  "title": "스코프와 클로저",
  "titleEn": "LEGB · nonlocal · Closure",
  "summary": "이름을 지역→바깥 함수→전역→내장 순서로 찾는 규칙과, 바깥 변수를 기억하는 함수예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["scope","closure","nonlocal"],
  "links": [
    {"to":"python/names-objects","kind":"builds_on","reason":"스코프는 '이 이름을 어느 이름공간에서 찾나'의 규칙이에요. 함수를 부를 때마다 이름 → 객체 표가 하나씩 새로 생기는 이름과 객체의 그림 위에서 움직여요."},
    {"to":"javascript/closure","kind":"contrasts","reason":"JavaScript 클로저와 Python 클로저 모두 안쪽 함수가 바깥 변수를 기억해요. 다만 Python은 블록 스코프가 없고, 바깥 변수에 대입하려면 nonlocal을 적어야 해요."},
    {"to":"python/decorator","kind":"then","reason":"데코레이터는 원래 함수를 바깥 변수로 기억하는 클로저를 만들어 돌려주는 함수예요. 클로저를 알면 데코레이터가 한 줄씩 읽혀요."},
    {"to":"algorithms/dfs","kind":"related","reason":"재귀 깊이 우선 탐색 안에서 바깥 함수의 개수 변수를 늘리려면 nonlocal이 필요해요. 빠뜨리면 첫 대입에서 UnboundLocalError가 나요."},
    {"to":"python/modules-import","kind":"related","reason":"LEGB의 G(전역)는 프로그램 전체가 아니라 그 모듈의 이름공간이에요. global 선언도 import로 불러온 다른 모듈이 아니라 자기 모듈의 이름을 가리켜요."}
  ],
  "sources": [
    {"title":"The Python Language Reference, §4.2.2 Resolution of names","url":"https://docs.python.org/3/reference/executionmodel.html#resolution-of-names","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Tutorial, §9.2 Python Scopes and Namespaces","url":"https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 3104 – Access to Names in Outer Scopes","url":"https://peps.python.org/pep-3104/","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

함수 밖에 `count = 0` 한 줄을 두고, 함수 안에서 `count += 1` 한 줄을 실행했을 뿐인데 왜 프로그램이 멈출까요? 처음 Python을 쓰면 가장 자주 만나는 오류 중 하나가 바로 이 `UnboundLocalError` 오류예요. 재귀 탐색에서 개수를 세거나, 함수가 상태를 기억하게 만들 때마다 부딪혀요.

두 가지만 알면 피할 수 있어요. 이름을 **어디서 찾는지**, 그리고 이름이 **언제 지역 이름이 되는지**예요.

## 이름부터 알고 가요

- **스코프(scope)**: 한 이름이 보이는 코드 범위예요. Python에서 새 스코프를 만드는 단위는 **모듈, 함수, 클래스**뿐이에요. `if`나 `for` 블록은 스코프를 만들지 않아요.
- **LEGB 규칙**: 이름을 찾는 순서예요. Local(지금 함수) → Enclosing(감싼 바깥 함수) → Global(모듈) → Built-in(`len`, `print` 같은 내장 이름) 순서예요.
- **`global` 선언**: 이 함수에서 그 이름을 모듈의 이름으로 쓰겠다는 선언이에요.
- **`nonlocal` 선언**: 가장 가까운 바깥 함수의 이름을 쓰겠다는 선언이에요(PEP 3104, Python 3부터).
- **클로저(closure)**: 바깥 함수의 지역 이름을 기억한 채로 돌아온 안쪽 함수예요. 기억한 이름은 **셀(cell)**이라는 작은 칸에 담겨요.

비유하면 LEGB는 **양파 껍질**이에요. 가장 안쪽 껍질부터 이름을 찾고, 없으면 한 겹씩 바깥으로 나가요. 찾는 순간 멈추니까 바깥의 같은 이름은 가려져요.

## 한 칸씩 따라가 봐요

아래 코드에서 `inner` 함수가 x와 len을 읽는 순간을 따라가요. 모듈에는 x = "G", 바깥 함수 `outer` 안에는 x = "E"가 있어요. `inner` 안에는 대입한 이름이 하나도 없어요.

::: sketch
```json
{"caption": "inner()가 이름을 L → E → G → B 순서로 찾는 모습", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "네 겹의 이름공간", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "inner() 안: print(x, len)", "tone": "ink", "size": 20}, {"id": "bxB", "type": "box", "x": 14, "y": 56, "w": 612, "h": 330, "tone": "ink"}, {"id": "lbB", "type": "text", "x": 28, "y": 76, "label": "B 내장: len, print …", "tone": "ink", "size": 18}, {"id": "bxG", "type": "box", "x": 34, "y": 96, "w": 572, "h": 280, "tone": "ink"}, {"id": "lbG", "type": "text", "x": 48, "y": 116, "label": "G 모듈: x = 'G', outer", "tone": "ink", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "ink"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E outer(): x = 'E', inner", "tone": "ink", "size": 18}, {"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "ink"}, {"id": "lbL", "type": "text", "x": 88, "y": 196, "label": "L inner(): 지역 이름 없음", "tone": "ink", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "찾을 이름: x, len", "tone": "red", "size": 24}], "note": "안쪽 함수 inner()가 실행되는 순간이에요. 바깥부터 **B**(내장), **G**(모듈), **E**(감싼 함수 outer), **L**(지금 함수 inner) 네 겹의 이름표가 있어요. 이름은 ==안쪽부터 바깥으로== 찾아요.", "guess": {"ask": "이름(x)을 찾을 때 가장 먼저 보는 곳은?", "choices": ["L", "E", "G", "B"], "answer": ["L"]}}, {"title": "x: L 확인", "add": [{"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "red"}, {"id": "mkL", "type": "text", "x": 420, "y": 196, "label": "x? 없음", "tone": "mute", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "찾는 이름: x", "tone": "red", "size": 24}], "note": "이름(**x**)을 먼저 L(inner의 지역 이름)에서 찾아요. inner 안에는 x 대입이 없어서 **없어요**.", "guess": {"ask": "L에 없으면 다음에 볼 곳은?", "choices": ["E", "G", "B"], "answer": ["E"]}}, {"title": "x: E에서 찾음", "add": [{"id": "mkG", "type": "text", "x": 420, "y": 116, "label": "보지 않음", "tone": "mute", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "blue"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E outer(): x = 'E', inner", "tone": "blue", "size": 18}, {"id": "mkE", "type": "text", "x": 420, "y": 156, "label": "x = 'E' ✓", "tone": "blue", "size": 18}, {"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "ink"}, {"id": "res", "type": "text", "x": 100, "y": 306, "label": "→ 'E' (E에서 멈춤)", "tone": "blue", "size": 22}], "note": "다음 겹 E(outer)에는 x = 'E' 대입이 있어요. 찾자마자 ==멈춰요==. 그래서 G의 x = 'G' 쪽은 보지도 않아요.", "guess": {"ask": "이름(len)을 L과 E에서 찾으면?", "choices": ["있어요", "없어요"], "answer": ["없어요"]}}, {"title": "len: L, E", "remove": ["mkG", "res"], "add": [{"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "red"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E outer(): x = 'E', inner", "tone": "ink", "size": 18}, {"id": "mkE", "type": "text", "x": 420, "y": 156, "label": "len? 없음", "tone": "mute", "size": 18}, {"id": "mkL", "type": "text", "x": 420, "y": 196, "label": "len? 없음", "tone": "mute", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "찾는 이름: len", "tone": "red", "size": 24}], "note": "이름(**len**)은 L에도 E에도 없어요. 같은 순서로 한 겹씩 바깥으로 나가요."}, {"title": "len: G", "add": [{"id": "bxG", "type": "box", "x": 34, "y": 96, "w": 572, "h": 280, "tone": "red"}, {"id": "mkG", "type": "text", "x": 420, "y": 116, "label": "len? 없음", "tone": "mute", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "ink"}], "note": "G(모듈)에도 없어요. 모듈에 있는 이름은 x, outer 둘뿐이에요.", "guess": {"ask": "G에도 없으면 어디서 찾을까요?", "choices": ["B", "NameError"], "answer": ["B"]}}, {"title": "len: B에서 찾음", "add": [{"id": "bxB", "type": "box", "x": 14, "y": 56, "w": 612, "h": 330, "tone": "blue"}, {"id": "lbB", "type": "text", "x": 28, "y": 76, "label": "B 내장: len, print …", "tone": "blue", "size": 18}, {"id": "mkB", "type": "text", "x": 420, "y": 76, "label": "len ✓", "tone": "blue", "size": 18}, {"id": "bxG", "type": "box", "x": 34, "y": 96, "w": 572, "h": 280, "tone": "ink"}, {"id": "res", "type": "text", "x": 100, "y": 306, "label": "→ <built-in function len>", "tone": "blue", "size": 22}], "note": "마지막 겹 B(내장)에서 len 함수를 찾았어요. 네 겹 어디에도 없으면 NameError가 나요.", "guess": {"ask": "count += 1 줄이 있는 함수에서 이름(count)은 어느 겹에 속할까요?", "choices": ["L (지역)", "G (모듈)"], "answer": ["L (지역)"]}}, {"title": "count += 1", "remove": ["mkB", "mkE"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "visit_bad() 안: count += 1", "tone": "red", "size": 20}, {"id": "bxB", "type": "box", "x": 14, "y": 56, "w": 612, "h": 330, "tone": "ink"}, {"id": "lbB", "type": "text", "x": 28, "y": 76, "label": "B 내장: len, print …", "tone": "ink", "size": 18}, {"id": "lbG", "type": "text", "x": 48, "y": 116, "label": "G 모듈: count = 0", "tone": "ink", "size": 18}, {"id": "mkG", "type": "text", "x": 420, "y": 116, "label": "보지 않음", "tone": "mute", "size": 18}, {"id": "bxE", "type": "box", "x": 54, "y": 136, "w": 532, "h": 230, "tone": "mute"}, {"id": "lbE", "type": "text", "x": 68, "y": 156, "label": "E (감싼 함수 없음)", "tone": "mute", "size": 18}, {"id": "bxL", "type": "box", "x": 74, "y": 176, "w": 492, "h": 180, "tone": "red"}, {"id": "lbL", "type": "text", "x": 88, "y": 196, "label": "L visit_bad(): count ← 지역", "tone": "ink", "size": 18}, {"id": "mkL", "type": "text", "x": 420, "y": 196, "label": "값 없음", "tone": "red", "size": 18}, {"id": "panel", "type": "text", "x": 100, "y": 256, "label": "찾는 이름: count", "tone": "red", "size": 24}, {"id": "res", "type": "text", "x": 100, "y": 306, "label": "→ UnboundLocalError", "tone": "red", "size": 22}], "note": "이번엔 다른 함수예요. 함수 안 어디든 **이름 count 대입**이 있으면, Python은 실행 전에 그 이름을 ==함수 전체의 지역 이름==으로 정해요. 그래서 G의 count = 0 쪽은 보지 않고, 값이 아직 없는 지역 이름을 읽으려다 UnboundLocalError 예외가 나요."}]}
```
:::

빨간 테두리가 지금 살펴보는 겹, 파란색이 이름을 찾은 겹이에요. 오른쪽 작은 글씨가 그 겹에서 찾은 결과예요. 마지막 장면은 `count += 1` 한 줄이 있는 다른 함수예요.

```python
x = "G"
def outer():
    x = "E"
    def inner():
        print("inner가 찾은 x:", x, "/ len:", len)
    inner()
outer()

count = 0
def visit_bad():
    count += 1          # 대입이 있으니 count는 지역 이름
try:
    visit_bad()
except UnboundLocalError as e:
    print("UnboundLocalError:", e)
```

실행 결과

```text
inner가 찾은 x: E / len: <built-in function len>
UnboundLocalError: local variable 'count' referenced before assignment
```

오류 문구는 Python 3.9의 것이에요. Python 3.12에서는 같은 오류가 "cannot access local variable 'count' where it is not associated with a value" 문구로 나와요.

**클로저가 상태를 기억하는 모습**도 볼게요. `make_counter` 함수가 돌려준 `step` 함수는 바깥의 count를 셀에 담아 기억해요.

| 사건 | c의 셀 count | d의 셀 count | 돌려준 값 |
|---|---|---|---|
| `c = make_counter()` | **0** | | |
| `c()` | **1** | | 1 |
| `c()` | **2** | | 2 |
| `d = make_counter()` | 2 | **0 (새 셀)** | |
| `d()` | 2 | **1** | 1 |
| `c()` | **3** | 1 | 3 |

```python
def make_counter():
    count = 0
    def step():
        nonlocal count      # 바깥 함수의 count에 대입할게요
        count += 1
        return count
    return step

c = make_counter()
print(c(), c())
d = make_counter()          # 새 호출 = 새 셀
print(d(), c())
print(c.__code__.co_freevars, c.__closure__[0].cell_contents)
```

실행 결과

```text
1 2
1 3
('count',) 3
```

## 왜 이렇게 돼요?

1. Python에는 지역 변수를 선언하는 키워드가 따로 없어요. 그래서 "이 이름이 지역 이름인지"를 **함수 안에 대입이 있는지**로 정해요.
2. 이 결정을 줄마다 바꾸면 같은 줄이 어떤 때는 바깥을, 어떤 때는 안을 가리켜 예측할 수 없어요. 그래서 함수를 실행하기 전(컴파일할 때) 함수 전체에 한 번에 정해요.
3. 그 결과 바깥 이름에 대입하려면 의도를 밝혀야 해요. 그게 `global` 선언과 `nonlocal` 선언이에요. 읽기만 하거나 `lst.append(1)`처럼 객체를 고치는 건 대입이 아니라서 선언이 필요 없어요.
4. 함수를 부를 때마다 새 지역 이름공간이 생겨요. 그래서 `make_counter` 함수를 두 번 부르면 셀도 둘이고, c와 d가 따로 세요.

## 이럴 땐 조심해요

- **블록 스코프가 없어요**: `if`나 `for` 안에서 만든 이름은 블록이 끝나도 남아요. 반복 변수에도 마지막 값이 남아 있어요.
- **늦은 바인딩(late binding)**: 클로저는 셀의 **지금 값**을 읽어요. 반복문에서 만든 lambda 함수들은 모두 반복이 끝난 뒤의 값을 봐요.
- **대입 대신 객체 고치기**: 이름 count에 `[0]` 리스트를 두고 `count[0] += 1` 꼴로 늘리면 이름에는 대입하지 않으니 nonlocal 없이 돼요. 그래도 더 좋은 방법은 값을 `return` 문으로 돌려주고 바깥에서 받는 거예요.

::: fold
**JavaScript를 안다면**

- **같은 점**: 클로저가 바깥 변수를 기억하는 방식은 같아요. 함수 아래쪽에 `let x` 선언이 있으면 위쪽에서 x를 읽어도 ReferenceError가 나죠(일시적 사각지대, Temporal Dead Zone). Python의 UnboundLocalError와 같은 원리예요.
- **다른 점**: JavaScript는 `let` 키워드로 지역 이름을 선언해서, 선언 없이 대입하면 바깥 변수가 바뀌어요. Python은 대입 자체가 지역 선언이라 `nonlocal` 선언이나 `global` 선언이 필요해요.
- **블록 스코프**: JavaScript의 `let` 선언은 블록마다 스코프를 만들지만, Python은 함수 단위예요.
:::

## 스스로 확인해 봐요

::: check
모듈에 `total = 0` 한 줄이 있고, 함수 `def add_all(nums): for x in nums: total += x` 하나를 부르면 어떻게 될까요? 어떻게 고칠까요?

`total += x` 대입 때문에 total이 add_all의 지역 이름이 돼서, 첫 반복에서 UnboundLocalError가 나요. 함수 첫 줄에 `global total` 선언을 넣으면 돼요. 더 좋게는 합을 `return` 문으로 돌려주고 바깥에서 `total = add_all(...)` 꼴로 받아요.
:::

::: check
`make_counter()` 호출을 두 번 해서 만든 c와 d가 서로의 개수에 영향을 주지 않는 이유를 내 말로 설명해 보세요.

부를 때마다 make_counter의 지역 이름공간이 새로 생기고, count 셀도 새로 만들어져요. c와 d는 각자 다른 셀을 기억해요.
:::

::: check
안 보고 다시 해 보기: nonlocal을 쓰는 `make_counter` 함수를 다시 써 보고, nonlocal 줄을 지우면 어떤 오류가 왜 나는지 말해 보세요.

nonlocal이 없으면 `count += 1` 대입 때문에 count가 step의 지역 이름이 돼요. 값을 넣기 전에 읽으려 해서 UnboundLocalError가 나요.
:::
