---
{
  "title": "이름과 객체",
  "titleEn": "Names · Objects · References",
  "summary": "Python 변수는 값을 담는 상자가 아니라 객체에 붙은 이름표예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["names","objects","references","binding"],
  "links": [
    {"to":"python/mutable-immutable","kind":"then","reason":"여러 이름이 한 객체를 가리킬 때, 가변 객체는 고치면 모든 이름에서 바뀐 게 보이고 불변 객체는 고칠 수 없어서 새 객체로 이름만 옮겨 가요."},
    {"to":"python/is-vs-eq","kind":"then","reason":"is는 두 이름이 같은 객체를 가리키는지, ==는 두 객체의 내용이 같은지 물어요. 이름과 객체를 나눠 봐야 두 질문이 갈려요."},
    {"to":"python/function-arguments","kind":"then","reason":"함수를 부르면 인자 객체에 매개변수 이름이 하나 더 붙어요. 대입과 같은 규칙이라 함수 안에서 고친 리스트가 바깥에서도 보여요."},
    {"to":"javascript/primitive-object","kind":"contrasts","reason":"JavaScript는 원시값과 객체를 나눠 다루지만 Python은 정수까지 모두 객체이고 모든 변수가 참조예요. 정수가 불변이라 결과가 원시값처럼 보일 뿐이에요."},
    {"to":"javascript/garbage-collection","kind":"related","reason":"어떤 이름도 가리키지 않게 된 객체는 회수돼요. CPython은 객체마다 참조 개수를 세다가 0이 되면 대부분 그 자리에서 바로 회수해요."}
  ],
  "sources": [
    {"title":"The Python Language Reference, §3.1 Objects, values and types","url":"https://docs.python.org/3/reference/datamodel.html#objects-values-and-types","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference, §4.2 Naming and binding","url":"https://docs.python.org/3/reference/executionmodel.html#naming-and-binding","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Programming FAQ — How do I write a function with output parameters (call by reference)?","url":"https://docs.python.org/3/faq/programming.html#how-do-i-write-a-function-with-output-parameters-call-by-reference","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

리스트를 다른 변수에 넣고 그쪽만 고쳤는데, 왜 원래 리스트까지 바뀌었을까요?

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
```

실행 결과

```text
[1, 2, 3, 4]
```

b만 고쳤는데 a도 바뀌었어요. 그런데 정수로 `b = a`, `b += 1` 두 줄을 실행하면 a는 그대로예요. 함수에 넘긴 리스트가 함수 안에서 바뀌는 일도 있어요. 변수를 "값을 담는 상자"로 생각하면 이 셋을 한 번에 설명할 수 없어요.

Python의 규칙은 하나예요. **변수는 상자가 아니라 객체에 붙은 이름표이고, 등호(`=`)는 복사하지 않고 이름표를 붙이기만 해요.** 이 그림 하나가 있으면 다음에 볼 가변·불변, `is` 연산자와 `==` 연산자, 함수 인자가 한 줄로 이어져요.

## 이름부터 알고 가요

- **객체(object)**: 메모리에 만들어진 값 하나예요. 정체성(identity), 자료형(type), 값(value) 세 가지를 가져요. Python에서는 정수 5, 문자열, 리스트, 함수, 모듈까지 모두 객체예요.
- **이름(name)**: 객체를 가리키는 식별자예요. 흔히 변수(variable)라고 불러요.
- **바인딩(binding)**: 이름을 객체에 붙이는 일이에요. 등호 대입, 함수 매개변수, `for` 문의 반복 변수, `def` 문, `import` 문이 모두 바인딩이에요.
- **참조(reference)**: 이름이(또는 리스트의 한 칸이) 객체를 가리키는 화살표예요.
- **정체성(identity)과 `id()` 함수**: 객체가 살아 있는 동안 바뀌지 않는 번호예요. 가장 널리 쓰는 Python 구현인 CPython에서는 메모리 주소예요.
- **별칭(aliasing)**: 한 객체에 이름이 둘 이상 붙은 상태예요.
- **이름공간(namespace)**: "이름 → 객체"를 적어 둔 표예요. 모듈마다, 함수를 부를 때마다 하나씩 생겨요.

비유하면 **이름표**예요. 객체는 창고에 놓인 물건이고, 이름은 물건에 붙인 꼬리표예요. 한 물건에 꼬리표를 여러 개 붙일 수 있고, 꼬리표를 떼어 다른 물건에 붙일 수도 있어요. 꼬리표를 하나 더 붙인다고 물건이 하나 더 생기지는 않죠.

## 처음엔 이렇게 생겼어요

아래 다섯 줄을 한 줄씩 실행해 볼게요.

```python
x = [1, 2, 3]
y = x
z = list(x)
x.append(4)
x = [9]
```

실행하기 전에는 우리가 만든 이름도 객체도 없어요(`print` 같은 내장 이름은 빼고요). 이름공간 표가 비어 있어요.

| 이름 | 가리키는 객체 |
|---|---|
| (없음) | |

## 한 칸씩 따라가 봐요

규칙은 두 가지예요.

1. **등호는 오른쪽 객체에 왼쪽 이름표를 붙여요.** 처음 보는 이름이면 새로 붙이고, 이미 어딘가에 붙어 있던 이름이면 떼어서 옮겨요.
2. **메서드 호출(`x.append(4)` 같은 것)은 이름표를 건드리지 않고 객체 자체를 고쳐요.**

::: sketch
```json
{"caption": "다섯 줄을 실행하며 이름표(이름)가 객체를 가리키는 모습", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "실행 전", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "실행 전", "tone": "mute", "size": 20}, {"id": "h1", "type": "text", "x": 40, "y": 78, "label": "이름표", "tone": "mute", "size": 18}, {"id": "h2", "type": "text", "x": 330, "y": 78, "label": "객체", "tone": "mute", "size": 18}], "note": "아직 아무 줄도 실행하지 않았어요. 왼쪽에는 **이름표**(이름)가, 오른쪽에는 **객체**가 놓일 거예요.", "guess": {"ask": "x = [1, 2, 3]을 실행하면 무엇이 생길까요?", "choices": ["리스트 객체만", "이름표 x만", "객체와 이름표 둘 다"], "answer": ["객체와 이름표 둘 다"]}}, {"title": "x = [1, 2, 3]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x = [1, 2, 3]", "tone": "red", "size": 22}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3]", "tone": "red"}, {"id": "tx", "type": "box", "x": 40, "y": 128, "w": 70, "h": 44, "label": "x", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "ax", "type": "arrow", "x": 114, "y": 150, "x2": 324, "y2": 196, "tone": "red"}], "note": "오른쪽의 리스트가 먼저 만들어져요(객체 **①**). 그다음 ①에 이름표(**x**)를 붙여요. 등호(=)는 '이 이름표를 이 객체에 붙여요'라는 뜻이에요.", "guess": {"ask": "y = x를 실행하면 객체 상자는 몇 개가 될까요?", "choices": ["1개", "2개"], "answer": ["1개"]}}, {"title": "y = x", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "y = x", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 330, "y": 32, "label": "x is y → True", "tone": "blue", "size": 20}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3]", "tone": "ink"}, {"id": "ty", "type": "box", "x": 40, "y": 218, "w": 70, "h": 44, "label": "y", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "ax", "type": "arrow", "x": 114, "y": 150, "x2": 324, "y2": 196, "tone": "ink"}, {"id": "ay", "type": "arrow", "x": 114, "y": 240, "x2": 324, "y2": 214, "tone": "red"}], "note": "복사가 아니에요. 객체 ①에 이름표(**y**)가 하나 더 붙었을 뿐이에요. 상자는 여전히 하나라서 ==x is y의 답은 True==예요.", "guess": {"ask": "z = list(x)를 실행하면 객체 상자는 몇 개가 될까요?", "choices": ["1개", "2개", "3개"], "answer": ["2개"]}}, {"title": "z = list(x)", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "z = list(x)", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 330, "y": 32, "label": "x is z → False", "tone": "blue", "size": 20}, {"id": "o1", "type": "box", "x": 330, "y": 305, "w": 230, "h": 50, "label": "② [1, 2, 3]", "tone": "red"}, {"id": "tz", "type": "box", "x": 40, "y": 308, "w": 70, "h": 44, "label": "z", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "ay", "type": "arrow", "x": 114, "y": 240, "x2": 324, "y2": 214, "tone": "ink"}, {"id": "az", "type": "arrow", "x": 114, "y": 330, "x2": 324, "y2": 330, "tone": "red"}], "note": "list(x) 호출은 ①의 내용을 보고 **새 리스트 ②**를 만들어요. 내용이 같아서 '내용이 같나요?'에는 True지만, 다른 상자라서 **x is z의 답은 False**예요.", "guess": {"ask": "x.append(4) 뒤에 y로 보이는 리스트는?", "choices": ["[1, 2, 3]", "[1, 2, 3, 4]"], "answer": ["[1, 2, 3, 4]"]}}, {"title": "x.append(4)", "remove": ["is"], "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x.append(4)", "tone": "red", "size": 22}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3, 4]", "tone": "red"}, {"id": "o1", "type": "box", "x": 330, "y": 305, "w": 230, "h": 50, "label": "② [1, 2, 3]", "tone": "ink"}, {"id": "az", "type": "arrow", "x": 114, "y": 330, "x2": 324, "y2": 330, "tone": "ink"}], "note": "이름표는 하나도 안 움직였어요. 객체 ① **자체**가 늘었어요. 그래서 x로 봐도 y로 봐도 [1, 2, 3, 4]예요. ②는 그대로예요.", "guess": {"ask": "x = [9] 뒤에 y로 보이는 리스트는?", "choices": ["[9]", "[1, 2, 3, 4]"], "answer": ["[1, 2, 3, 4]"]}}, {"title": "x = [9]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x = [9]", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 330, "y": 32, "label": "x is y → False", "tone": "blue", "size": 20}, {"id": "o0", "type": "box", "x": 330, "y": 180, "w": 230, "h": 50, "label": "① [1, 2, 3, 4]", "tone": "ink"}, {"id": "o2", "type": "box", "x": 330, "y": 100, "w": 230, "h": 50, "label": "③ [9]", "tone": "red"}, {"id": "ax", "type": "arrow", "x": 114, "y": 150, "x2": 324, "y2": 116, "tone": "red"}], "note": "새 리스트 ③이 생기고 **이름표 x만** ③으로 옮겨 갔어요. ①은 고쳐지지 않았고 y가 아직 붙어 있어요. 이제 ==x is y의 답은 False==예요."}]}
```
:::

파란 칸이 이름표, 오른쪽 상자가 객체예요. ①②③은 객체가 만들어진 순서대로 붙인 번호이고, 빨간색은 이번 줄에서 바뀐 곳이에요. 위쪽 파란 글씨는 그 순간 Python에게 직접 물어본 답이에요.

같은 과정을 실행해서 확인해 봐요.

```python
x = [1, 2, 3]
y = x
z = list(x)
print(x is y, x is z, x == z)   # 같은 객체인지, 내용이 같은지
x.append(4)
print(x, y, z)
x = [9]
print(x, y, z, x is y)
```

실행 결과

```text
True False True
[1, 2, 3, 4] [1, 2, 3, 4] [1, 2, 3]
[9] [1, 2, 3, 4] [1, 2, 3] False
```

`is` 연산자는 "두 이름이 같은 객체에 붙어 있나요?"를 묻고, `==` 연산자는 "두 객체의 내용이 같나요?"를 물어요. x와 z는 내용은 같지만 다른 상자라서 앞의 질문엔 False, 뒤의 질문엔 True예요.

## 왜 이렇게 돼요?

1. Python에서는 변수에 자료형을 적지 않아요. 한 이름이 정수를 가리키다가 리스트를 가리킬 수도 있어요.
2. 크기도 종류도 정해지지 않은 값을 "크기가 정해진 칸"에 담을 수는 없어요. 그래서 이름은 객체를 **가리키기만** 해요.
3. 그러니 대입은 화살표 하나를 다는 일이에요. 리스트가 백만 칸이어도 대입은 한 번에 끝나요. 복사가 필요하면 `list(x)`, `x[:]`, `x.copy()` 중 하나로 **직접** 요청해야 해요.
4. 함수 호출도 같은 규칙이에요. 공식 FAQ는 이를 "인자는 대입으로 전달된다(passed by assignment)"고 설명해요. 매개변수 이름표가 인자 객체에 하나 더 붙을 뿐이에요.

```python
def add_one(nums):
    nums.append(1)   # 매개변수가 가리키는 객체(바깥 data와 같은 것)를 고쳐요
    nums = [0]       # 함수 안의 이름표 nums만 새 객체로 옮겨요
    return nums

data = [5]
r = add_one(data)
print(data, r)
```

실행 결과

```text
[5, 1] [0]
```

바깥의 data에는 1이 붙었어요. 하지만 이름표 data는 원래 객체에 그대로 붙어 있어요. 함수 안의 첫 줄은 객체를 고쳤고, 둘째 줄은 함수 안의 이름표만 옮겼기 때문이에요.

::: why
"객체를 고쳤다"와 "이름표를 옮겼다"는 다른 사건이에요. 메서드 호출은 객체를 고치고, 등호는 이름표를 옮겨요. 이 둘만 구분해도 "왜 원본이 바뀌었지?"는 대부분 풀려요.
:::

## 이럴 땐 조심해요

- **얕은 복사(shallow copy)**: `list(x)` 호출은 바깥 리스트만 새로 만들고, 안에 든 객체는 같이 써요. 리스트 안의 리스트는 여전히 공유돼요. 끝까지 따로 만들려면 깊은 복사(deep copy)를 하는 `copy.deepcopy` 함수를 써요.
- **`del x` 문은 이름표만 떼요.** 객체는 다른 이름이나 칸이 가리키는 동안 살아 있어요. CPython은 객체마다 참조 개수(reference count)를 세고, 0이 되면 대부분 그 자리에서 회수해요. `sys.getrefcount` 함수는 인자로 넘기는 동안 생기는 임시 참조 1개까지 더해서 보여 줘요.
- **내장 이름도 그냥 이름이에요.** `list = [1, 2]` 한 줄을 쓰면 내장 자료형을 가리키던 이름표(`list`)가 내 리스트로 옮겨 가요. 그 뒤로는 `list("ab")` 호출이 실패해요. list, dict, str, sum, max 같은 이름은 변수 이름으로 피하세요.

```python
import copy, sys
grid = [[0], [0]]
g2 = list(grid)              # 얕은 복사
g2[0].append(1)
g3 = copy.deepcopy(grid)     # 깊은 복사
g3[1].append(7)
print(grid, g2, g3)

a = [1, 2]
print(sys.getrefcount(a))    # a + 인자로 넘긴 임시 참조
b = a
print(sys.getrefcount(a))    # b가 하나 더
del b
print(sys.getrefcount(a))

list = [1, 2]                # 내장 이름 list를 내 리스트로 옮겨요
try:
    list("ab")
except TypeError as e:
    print("TypeError:", e)
```

실행 결과

```text
[[0, 1], [0]] [[0, 1], [0]] [[0, 1], [0, 7]]
2
3
2
TypeError: 'list' object is not callable
```

첫 줄을 보면 얕은 복사본 g2에서 고친 안쪽 리스트가 원본 grid에서도 보여요. 깊은 복사본 g3에서 고친 것은 g3에만 있어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**상자 그림 (Python과 맞지 않아요)**

변수마다 상자가 있고, `y = x` 줄은 내용을 복사해요. 그렇다면 `x.append(4)` 뒤에도 y는 [1, 2, 3]이어야 해요. 실제 실행 결과와 달라요.
:::
::: col
**이름표 그림 (Python의 규칙)**

객체는 하나, 이름표가 둘이에요. `x.append(4)` 호출은 객체를 고치니까 y로 봐도 [1, 2, 3, 4]예요. 실제 실행 결과와 맞아요.
:::
::::

일상에서 가장 비슷한 것은 컴퓨터의 **바로가기(shortcut)**예요. 바탕화면의 바로가기 두 개가 같은 문서를 가리키면, 어느 쪽으로 열어 고쳐도 같은 문서가 바뀌어요. 바로가기 하나를 지워도 문서는 남아 있죠. `del` 문이 이름표만 떼는 것과 같아요.

::: fold
**JavaScript를 안다면**

JavaScript도 배열과 객체는 참조로 다뤄서, 같은 다섯 줄의 결과가 같아요.

```js
let x = [1, 2, 3];
let y = x;
let z = [...x];
x.push(4);
x = [9];
console.log(x, y, z);
```

실행 결과

```text
[ 9 ] [ 1, 2, 3, 4 ] [ 1, 2, 3 ]
```

다른 점은 세 가지예요.

- **원시값**: JavaScript는 숫자와 문자열을 객체가 아닌 원시값으로 다뤄요. Python은 정수 5도 객체이고 이름이 가리킬 뿐이에요. 정수가 불변(immutable)이라 결과가 원시값처럼 보이는 거예요(다음 장에서 봐요).
- **const가 없어요**: JavaScript의 const 선언은 "이 이름을 다른 객체로 옮기지 못한다"는 약속이에요. Python에는 이 약속이 없어서, 대문자 이름(`MAX_N`)을 상수처럼 쓰는 관례만 있어요.
- **같은 객체인지 묻기**: JavaScript는 배열끼리 `===` 연산자로 같은 객체인지 봐요. Python에서는 그 질문을 `is` 연산자가 맡고, `==` 연산자는 내용을 비교해요.
:::

## 스스로 확인해 봐요

::: check
`a = [1]`, `b = a`, `a = a + [2]` 세 줄을 실행하면 b는 무엇일까요? 마지막 줄을 `a += [2]` 꼴로 바꾸면요?

`a = a + [2]` 줄은 새 리스트를 만들고 이름표 a만 옮겨요. 그래서 b는 원래 리스트 `[1]` 그대로예요. 리스트에서 `a += [2]` 줄은 객체를 제자리에서 늘리니까 b로 봐도 늘어난 리스트 `[1, 2]` 모습이 보여요. 이 차이는 다음 장(가변과 불변)에서 자세히 봐요.
:::

::: check
함수 `def f(nums): nums = []` 하나를 불러도 바깥 리스트가 비지 않아요. 이름표 그림으로 이유를 설명해 보세요.

부르는 순간 매개변수 이름표 nums가 바깥 리스트 객체에 하나 더 붙어요. `nums = []` 줄은 함수 안의 이름표 nums만 새 빈 리스트로 옮길 뿐, 바깥 이름과 원래 객체는 건드리지 않아요. 비우려면 `nums.clear()`처럼 객체를 고쳐야 해요.
:::

::: check
안 보고 다시 해 보기: 다섯 줄을 직접 적고, 줄마다 "이름 → 객체" 그림을 손으로 그린 뒤 위 그림과 맞춰 보세요.

맞았다면 마지막 그림은 x → [9], y → [1, 2, 3, 4], z → [1, 2, 3]이에요. 틀린 곳이 있다면 그 줄이 "객체를 고친" 줄인지 "이름표를 옮긴" 줄인지부터 다시 보세요.
:::
