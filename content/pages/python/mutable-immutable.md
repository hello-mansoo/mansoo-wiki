---
{
  "title": "가변과 불변",
  "titleEn": "Mutable · Immutable",
  "summary": "만든 뒤 내용을 고칠 수 있는 객체와 없는 객체예요. 같은 += 도 다르게 움직여요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["mutable","immutable","hashable"],
  "links": [
    {"to":"python/names-objects","kind":"builds_on","reason":"'바꾼다'가 객체를 고치는 일인지 이름을 새 객체로 옮기는 일인지는, 이름과 객체를 나눠 본 그림 위에서만 구분돼요."},
    {"to":"python/builtin-collections","kind":"then","reason":"list·dict·set은 가변이고 tuple·str·frozenset은 불변이에요. 좌표는 튜플로, 방문 표시는 set으로 고르는 이유가 이 성질에서 나와요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"dict와 set은 키 내용으로 해시를 계산해 칸을 정해요. 키 내용이 바뀌면 같은 칸을 다시 찾을 수 없어서 불변 키만 받아요."},
    {"to":"python/function-arguments","kind":"then","reason":"기본값 리스트는 함수를 정의할 때 한 번 만든 가변 객체라, 부를 때마다 같은 객체가 고쳐져 흔적이 쌓여요."},
    {"to":"javascript/var-let-const-hoisting","kind":"contrasts","reason":"JavaScript의 const는 이름을 다른 객체로 옮기지 못하게 할 뿐 객체를 얼리지 않아요. Python의 불변은 이름이 아니라 값의 자료형이 정해요."}
  ],
  "sources": [
    {"title":"The Python Language Reference, §3.1 Objects, values and types","url":"https://docs.python.org/3/reference/datamodel.html#objects-values-and-types","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Glossary — hashable","url":"https://docs.python.org/3/glossary.html#term-hashable","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference, §7.2.1 Augmented assignment statements","url":"https://docs.python.org/3/reference/simple_stmts.html#augmented-assignment-statements","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Programming FAQ — Why does a_tuple[i] += ['item'] raise an exception when the addition works?","url":"https://docs.python.org/3/faq/programming.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

격자 미로에서 지나온 칸을 집합(set)에 적어 두려고 `visited.add([r, c])` 꼴로 넣었더니 오류가 났어요. 왜일까요?

비슷하게 이상한 일이 두 가지 더 있어요.

- `[[0] * 3] * 3` 꼴로 만든 3×3 표는 한 칸만 고쳐도 세 줄이 같이 바뀌어요.
- 정수로 `a = 5`, `b = a`, `a += 1` 세 줄을 실행하면 b는 5 그대로예요. 그런데 리스트로 같은 일을 하면 b도 바뀌어요.

셋 다 원인이 같아요. Python의 값은 **만든 뒤 내용을 고칠 수 있는 객체(가변)**와 **고칠 수 없는 객체(불변)**로 나뉘어요. 같은 `+=` 기호도 가변 객체에서는 객체를 고치고, 불변 객체에서는 결과를 담은 다른 객체로 이름만 옮겨요.

## 이름부터 알고 가요

- **가변(mutable)**: 만든 뒤에도 내용을 고칠 수 있는 객체예요. 리스트(list), 딕셔너리(dict), 집합(set)이 그래요.
- **불변(immutable)**: 만든 뒤에는 내용을 고칠 수 없는 객체예요. 정수(int), 실수(float), 참·거짓(bool), 문자열(str), 튜플(tuple), 고정 집합(frozenset), None이 그래요.
- **컨테이너(container)**: 다른 객체를 담는 객체예요. 리스트, 튜플, 딕셔너리, 집합이 컨테이너예요.
- **해시(hash)**: 객체 내용으로 계산한 정수예요. 딕셔너리와 집합은 이 수로 값을 저장할 칸을 정해요.
- **해시 가능(hashable)**: 살아 있는 동안 해시 값이 바뀌지 않는 객체예요. 딕셔너리의 키와 집합의 원소가 될 수 있어요. 불변 내장 객체는 대부분 해시 가능하고, 가변 컨테이너는 아니에요. 튜플은 안에 든 것이 모두 해시 가능할 때만 해시 가능해요.
- **확장 대입(augmented assignment)**: `+=`, `-=` 같은 문장이에요. 공식 문서는 "가능하면 제자리(in-place)에서 연산한다"고 정해요. 제자리 연산은 새 객체를 만들지 않고 그 객체를 직접 고치는 거예요. 고칠 수 있는 가변 객체만 이렇게 할 수 있어요.

비유하면 불변 객체는 **인쇄된 책**이에요. 한 글자를 바꾸려면 새로 찍어야 하죠. 가변 객체는 **화이트보드**예요. 그 자리에서 지우고 고쳐 써요. 같은 화이트보드를 여러 사람이 보고 있으면, 한 사람이 고친 내용을 모두가 보게 돼요.

## 처음엔 이렇게 생겼어요

이름 두 쌍에 `+=` 기호를 한 번씩 써 볼게요. 한 쌍은 정수, 한 쌍은 리스트예요.

```python
n = 5; m = n
n += 1
L = [1]; M = L
L += [2]
L = L + [3]
```

세미콜론(;)은 두 문장을 한 줄에 쓰는 기호예요. 실행 전에는 아무 이름도 없어요. 각 쌍의 두 번째 이름(m, M)은 "원래 객체가 고쳐졌는지"를 지켜보는 감시자예요. 원래 객체에 붙어 있다가, 그 객체가 고쳐지면 바뀐 내용을 보여 줄 거예요.

## 한 칸씩 따라가 봐요

규칙은 이래요.

1. **가변 객체에 쓴 `+=` 기호는 객체 자체를 고쳐요.** 이름표는 그대로예요.
2. **불변 객체에 쓴 `+=` 기호는 결과를 담은 다른 객체로 왼쪽 이름표만 옮겨요.** 원래 객체는 그대로예요.
3. **리스트끼리 더하기(`+`)는 자료형이 가변이어도 언제나 새 리스트를 만들어요.**

::: sketch
```json
{"caption": "정수의 +=는 이름표를 옮기고, 리스트의 +=는 객체를 고쳐요", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "n = 5; m = n", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "n = 5; m = n", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "n is m → True", "tone": "blue", "size": 20}, {"id": "h1", "type": "text", "x": 24, "y": 76, "label": "정수: 고칠 수 없어요(불변)", "tone": "mute", "size": 18}, {"id": "div", "type": "line", "x": 24, "y": 222, "x2": 616, "y2": 222, "tone": "mute"}, {"id": "h2", "type": "text", "x": 24, "y": 246, "label": "리스트: 고칠 수 있어요(가변)", "tone": "mute", "size": 18}, {"id": "oint0", "type": "box", "x": 330, "y": 152, "w": 120, "h": 46, "label": "5", "tone": "red"}, {"id": "tn", "type": "box", "x": 40, "y": 99, "w": 70, "h": 42, "label": "n", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "tm", "type": "box", "x": 40, "y": 159, "w": 70, "h": 42, "label": "m", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "an", "type": "arrow", "x": 114, "y": 120, "x2": 324, "y2": 167, "tone": "red"}, {"id": "am", "type": "arrow", "x": 114, "y": 180, "x2": 324, "y2": 181, "tone": "red"}], "note": "정수 객체 **5** 하나에 이름표 n, m 두 개가 함께 붙었어요. 상자는 하나라서 ==n is m의 답은 True==예요.", "guess": {"ask": "n += 1 뒤에 m이 가리키는 값은?", "choices": ["5", "6"], "answer": ["5"]}}, {"title": "n += 1", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "n += 1", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "n is m → False", "tone": "blue", "size": 20}, {"id": "oint0", "type": "box", "x": 330, "y": 152, "w": 120, "h": 46, "label": "5", "tone": "ink"}, {"id": "oint1", "type": "box", "x": 330, "y": 92, "w": 120, "h": 46, "label": "6", "tone": "red"}, {"id": "an", "type": "arrow", "x": 114, "y": 120, "x2": 324, "y2": 107, "tone": "red"}, {"id": "am", "type": "arrow", "x": 114, "y": 180, "x2": 324, "y2": 181, "tone": "ink"}], "note": "정수는 **고칠 수 없어요(불변)**. 그래서 n += 1 줄은 5를 6으로 고치지 않고, 계산 결과인 **다른 객체 6**으로 이름표 n만 옮겨요. m은 그대로 5를 가리켜요."}, {"title": "L = [1]; M = L", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "L = [1]; M = L", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "L is M → True", "tone": "blue", "size": 20}, {"id": "oint1", "type": "box", "x": 330, "y": 92, "w": 120, "h": 46, "label": "6", "tone": "ink"}, {"id": "olist0", "type": "box", "x": 330, "y": 322, "w": 200, "h": 46, "label": "① [1]", "tone": "red"}, {"id": "tL", "type": "box", "x": 40, "y": 264, "w": 70, "h": 42, "label": "L", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "tM", "type": "box", "x": 40, "y": 329, "w": 70, "h": 42, "label": "M", "tone": "blue", "fill": "hachure", "size": 24}, {"id": "an", "type": "arrow", "x": 114, "y": 120, "x2": 324, "y2": 107, "tone": "ink"}, {"id": "aL", "type": "arrow", "x": 114, "y": 285, "x2": 324, "y2": 337, "tone": "red"}, {"id": "aM", "type": "arrow", "x": 114, "y": 350, "x2": 324, "y2": 351, "tone": "red"}], "note": "리스트 객체 **①**에 이름표 L, M 두 개가 붙었어요. 위의 정수 때와 똑같은 모양이에요.", "guess": {"ask": "L += [2] 뒤에 M으로 보이는 리스트는?", "choices": ["[1]", "[1, 2]"], "answer": ["[1, 2]"]}}, {"title": "L += [2]", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "L += [2]", "tone": "red", "size": 22}, {"id": "olist0", "type": "box", "x": 330, "y": 322, "w": 200, "h": 46, "label": "① [1, 2]", "tone": "red"}, {"id": "aL", "type": "arrow", "x": 114, "y": 285, "x2": 324, "y2": 337, "tone": "ink"}, {"id": "aM", "type": "arrow", "x": 114, "y": 350, "x2": 324, "y2": 351, "tone": "ink"}], "note": "리스트는 **고칠 수 있어요(가변)**. 그래서 L += [2] 줄은 새 상자를 만들지 않고 ① **자체**를 늘려요. M으로 봐도 [1, 2]이고, ==L is M의 답은 여전히 True==예요.", "guess": {"ask": "L = L + [3] 뒤에 M으로 보이는 리스트는?", "choices": ["[1, 2]", "[1, 2, 3]"], "answer": ["[1, 2]"]}}, {"title": "L = L + [3]", "add": [{"id": "code", "type": "text", "x": 24, "y": 30, "label": "L = L + [3]", "tone": "red", "size": 22}, {"id": "is", "type": "text", "x": 380, "y": 30, "label": "L is M → False", "tone": "blue", "size": 20}, {"id": "olist0", "type": "box", "x": 330, "y": 322, "w": 200, "h": 46, "label": "① [1, 2]", "tone": "ink"}, {"id": "olist1", "type": "box", "x": 330, "y": 257, "w": 200, "h": 46, "label": "② [1, 2, 3]", "tone": "red"}, {"id": "aL", "type": "arrow", "x": 114, "y": 285, "x2": 324, "y2": 272, "tone": "red"}], "note": "리스트끼리 더하기(+)는 언제나 **새 리스트**를 만들어요. 새 리스트 ②가 생기고 이름표 L만 옮겨 가요. M은 ①에 남아 [1, 2]를 보여 줘요."}]}
```
:::

파란 칸이 이름표, 오른쪽 상자가 객체예요. 빨간색은 이번 줄에서 바뀐 곳이고, 위쪽 파란 글씨는 그 순간 Python에게 물어본 답이에요. 위 칸(정수)에서는 새 상자가 생기고, 아래 칸(리스트)의 둘째 단계에서는 상자가 그대로 늘어나는 데 주목하세요.

이번엔 `id()` 함수로 확인해요. `id()` 값이 그대로면 같은 객체가 고쳐진 거고, 바뀌었으면 이름표가 다른 객체로 옮겨 간 거예요. 문자열(불변)도 같이 넣어 봤어요.

```python
n = 5; m = n; before = id(n)
n += 1
print(n, m, id(n) == before)

s = "ab"; t = s; before = id(s)
s += "c"
print(s, t, id(s) == before)

L = [1]; M = L; before = id(L)
L += [2]
print(L, M, id(L) == before)
L = L + [3]
print(L, M, L is M)
```

실행 결과

```text
6 5 False
abc ab False
[1, 2] [1, 2] True
[1, 2, 3] [1, 2] False
```

정수와 문자열은 `+=` 뒤에 `id()` 값이 달라졌고(다른 객체), 리스트는 같았어요(같은 객체를 고침). 마지막 줄의 더하기는 리스트여도 새 객체를 만들었어요.

## 왜 이렇게 돼요?

불변 객체가 왜 따로 있어야 하는지는 딕셔너리와 집합을 보면 알 수 있어요.

1. 딕셔너리는 키의 **내용**으로 해시를 계산해서 값을 저장할 칸을 정해요.
2. 찾을 때도 같은 계산을 해서 그 칸으로 바로 가요. 그래서 키가 아무리 많아도 평균적으로 한 번에 찾아요.
3. 그런데 넣은 뒤에 키 내용이 바뀌면 해시도 바뀌어서, 찾을 때 엉뚱한 칸으로 가요. 넣어 둔 값을 영영 못 찾게 돼요.
4. 그래서 Python은 바뀔 수 있는 리스트를 키로 받지 않고, 바뀌지 않는 튜플을 받아요. 나중에 새로 만든 `(0, 0)` 튜플도 내용이 같으면 해시가 같아서 그대로 찾아져요.

```python
visited = set()
try:
    visited.add([0, 0])
except TypeError as e:
    print("TypeError:", e)
visited.add((0, 0))
print((0, 0) in visited, hash((0, 0)) == hash((0, 0)))
```

실행 결과

```text
TypeError: unhashable type: 'list'
True True
```

오류 메시지에 나온 unhashable 낱말은 "해시를 계산할 수 없는"이라는 뜻이에요. 불변 객체는 여러 곳에서 함께 써도 안전하다는 장점도 있어요. `[0] * 3`의 세 칸은 모두 같은 객체 0을 가리키지만, 0은 고칠 수 없어요. 그래서 한 칸에 새 값을 넣으면 그 칸만 다른 객체를 가리키게 돼요.

::: why
딕셔너리와 집합은 "내용이 같으면 같은 칸"이라는 약속 위에서 빨라요. 그 약속은 내용이 절대 안 바뀌어야만 지켜져요. 불변이 필요한 이유가 바로 이 약속이에요.
:::

## 이럴 땐 조심해요

- **줄을 공유하는 2차원 리스트**: `[[0] * 3] * 3` 표현식은 같은 줄 리스트 하나를 세 번 가리켜요. 줄은 가변이라 한 칸을 고치면 세 줄 모두에서 보여요. 줄마다 새로 만드는 `[[0] * 3 for _ in range(3)]` 표현식을 쓰세요.
- **가변 객체를 품은 튜플**: 튜플은 "어떤 객체들을 담았는지"만 고정해요. 안에 든 리스트는 여전히 고칠 수 있고, 그래서 그런 튜플은 해시 가능하지 않아요.
- **`t[0] += [9]` 함정**: 안쪽 리스트는 제자리에서 늘어난 **뒤에**, 튜플 칸에 다시 대입하는 단계에서 TypeError가 나요. 오류가 났는데 값은 바뀌어 있어요. 공식 FAQ에 실린 사례예요.

```python
bad = [[0] * 3] * 3
bad[0][0] = 1
good = [[0] * 3 for _ in range(3)]
good[0][0] = 1
print(bad)
print(good)

t = ([1, 2], 3)
try:
    t[0] += [9]
except TypeError as e:
    print("TypeError:", e)
print(t)
```

실행 결과

```text
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
TypeError: 'tuple' object does not support item assignment
([1, 2, 9], 3)
```

- **반복문 안의 문자열 `+=`**: 문자열은 불변이라 원칙적으로 매번 새 문자열이 생겨요. CPython이 이름이 하나뿐일 때 제자리로 늘려 주기도 하지만, 언어가 약속한 동작은 아니에요. 조각은 리스트에 모았다가 `"".join(조각들)` 꼴로 한 번에 이어요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**리스트 (가변)**

- 만든 뒤 고치기: 돼요(`append`, `+=`, `L[0] = 9`)
- 딕셔너리 키, 집합 원소: 안 돼요
- 여러 이름이 함께 가리킬 때: 한 곳에서 고치면 모두에게 보여요
- 어울리는 곳: 계속 바뀌는 목록, 스택, 줄
:::
::: col
**튜플 (불변)**

- 만든 뒤 고치기: 안 돼요(TypeError)
- 딕셔너리 키, 집합 원소: 돼요(안에 든 것이 모두 해시 가능하면)
- 여러 이름이 함께 가리킬 때: 고칠 수 없으니 안전해요
- 어울리는 곳: 좌표 `(r, c)`, 함수가 돌려주는 여러 값
:::
::::

문자열과 정수도 튜플 쪽이에요. 반대로 집합(set)은 리스트 쪽이고, 그 불변판이 고정 집합(frozenset)이에요.

::: fold
**JavaScript를 안다면**

같은 일을 JavaScript로 하면 두 군데서 결과가 갈려요.

```js
let a = [1];
a += [2];                 // 배열의 +=는 문자열로 바꿔 이어 붙여요
console.log(a, typeof a);

const m = new Map();
m.set([0, 0], 1);
console.log(m.get([0, 0]));   // 새 배열은 다른 객체라 못 찾아요
m.set("0,0", 1);
console.log(m.get("0,0"));    // 그래서 JavaScript에서는 문자열 키를 만들어요

const c = [1];
c.push(2);                // const여도 객체는 고쳐져요
console.log(c);
```

실행 결과

```text
12 string
undefined
1
[ 1, 2 ]
```

- **`+=` 기호**: Python 리스트에서는 `extend` 메서드처럼 제자리에서 늘려요. JavaScript 배열에서는 둘 다 문자열로 바꿔 이어 붙인 문자열 `"12"` 하나를 만들어요.
- **키 비교**: JavaScript의 Map은 배열 키를 "같은 객체인가"로 비교해서, 좌표를 `"r,c"` 문자열로 만들어 써야 했어요. Python 튜플 키는 내용으로 비교돼서 그럴 필요가 없어요.
- **const와 불변**: JavaScript의 const 선언은 이름을 못 옮기게 할 뿐 객체는 고칠 수 있어요. Python에는 const가 없고, 불변은 튜플·문자열처럼 **자료형**이 정해요. JavaScript에서 가장 가까운 것은 `Object.freeze` 함수예요.
- **같은 점**: 두 언어 모두 문자열과 숫자는 불변이고, 배열이나 리스트를 함수에 넘겨 고치면 바깥에서도 보여요.
:::

## 스스로 확인해 봐요

::: check
`a = (1, 2)`, `b = a`, `a += (3,)` 세 줄을 실행하면 b는 무엇이고, 왜 그럴까요?

`(1, 2)` 그대로예요. 튜플은 불변이라 `+=` 기호가 새 튜플 `(1, 2, 3)` 하나를 만들고 이름표 a만 옮겨요. b는 원래 튜플을 계속 가리켜요.
:::

::: check
격자 탐색에서 방문 표시를 집합에 담을 때, 좌표를 리스트가 아니라 튜플로 넣어야 하는 이유를 해시로 설명해 보세요.

집합은 원소 내용으로 계산한 해시로 칸을 정해요. 리스트는 나중에 내용이 바뀔 수 있어 해시가 고정되지 않으니 Python이 받지 않아요(unhashable). 튜플은 내용이 고정이라 해시도 고정이고, 새로 만든 같은 좌표로도 찾을 수 있어요.
:::

::: check
안 보고 다시 해 보기: 다섯 줄의 이름표 그림을 손으로 그리고, 줄마다 "새 객체로 옮겨 갔나, 원래 객체가 고쳐졌나"를 적어 보세요.

다른 객체로 옮겨 가는 줄은 `n += 1`(정수)과 `L = L + [3]`(더하기) 두 줄이에요. 원래 객체가 고쳐지는 줄은 `L += [2]`(리스트) 하나뿐이에요. 나머지 두 줄은 처음 이름표를 붙이는 줄이에요.
:::
