---
{
  "title": "is와 ==",
  "titleEn": "Identity vs Equality",
  "summary": "==는 내용이 같은지, is는 같은 객체인지 물어요. None 확인 말고는 거의 ==를 써요",
  "kind": "note",
  "difficulty": 1,
  "tags": ["identity","equality","none"],
  "links": [
    {"to":"python/names-objects","kind":"builds_on","reason":"is는 두 이름이 같은 객체를 가리키는지, ==는 두 객체의 내용이 같은지 물어요. 이름과 객체를 나눠 그리는 그림을 먼저 보면 두 질문이 왜 갈리는지 보여요."},
    {"to":"python/dunder-methods","kind":"related","reason":"== 연산자는 __eq__ 특수 메서드를 불러서 클래스가 뜻을 바꿀 수 있지만, is 연산자는 아무 메서드도 부르지 않아 바꿀 수 없어요. 그 차이를 클래스와 특수 메서드에서 이어 볼 수 있어요."},
    {"to":"javascript/equality-coercion","kind":"contrasts","reason":"JavaScript의 ===는 객체에는 같은 객체인지, 원시값에는 값이 같은지를 봐요. Python이 그 두 질문을 is와 ==로 나눠 둔 것과 비교해 볼 수 있어요."}
  ],
  "sources": [
    {"title":"The Python Language Reference, §6.10 Comparisons (value comparisons, identity comparisons)","url":"https://docs.python.org/3/reference/expressions.html#comparisons","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Python/C API — PyLong_FromLong (small integer cache)","url":"https://docs.python.org/3/c-api/long.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"PEP 8 – Style Guide for Python Code (Programming Recommendations)","url":"https://peps.python.org/pep-0008/#programming-recommendations","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

내용이 똑같은 리스트 두 개는 "같은" 걸까요? Python은 이 질문을 둘로 나눠요. 내용이 같은지는 `==` 연산자가, 같은 객체인지는 `is` 연산자가 물어요. 둘을 바꿔 쓰면 작은 수로 테스트할 때는 맞다가 큰 수에서만 틀리는 버그가 생겨요.

## 이름부터 알고 가요

- **동등성(equality), `==` 연산자**: 두 객체의 값이 같은지 물어요. 객체의 `__eq__` 메서드가 답을 정해요.
- **정체성(identity), `is` 연산자**: 두 이름이 같은 객체를 가리키는지 물어요. `id(a) == id(b)` 비교와 같아요.
- **작은 정수 캐시(small integer cache)**: CPython(가장 널리 쓰는 Python 구현)이 −5부터 256까지의 정수 객체를 미리 만들어 두고 다시 쓰는 장치예요. 언어 규칙이 아니라 구현 세부예요(C API 문서).

비유하면 `==` 연산자는 "두 책의 내용이 같나요?", `is` 연산자는 "이게 바로 그 책인가요?"예요. 같은 판본 두 권은 내용은 같아도 다른 책이죠.

## 한 칸씩 따라가 봐요

리스트 세 줄로 시작해서, 실행 중에 만든 정수 256과 257까지 같은 두 질문으로 비교해 봐요.

::: sketch
```json
{"caption": "이름이 객체를 가리키는 모습으로 본 is와 ==, 그리고 작은 정수 캐시(CPython 구현 세부)", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "a = [1, 2]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "a = [1, 2]", "tone": "red", "size": 22}, {"id": "h1", "type": "text", "x": 40, "y": 76, "label": "이름", "tone": "mute", "size": 18}, {"id": "h2", "type": "text", "x": 330, "y": 76, "label": "객체", "tone": "mute", "size": 18}, {"id": "o0", "type": "box", "x": 330, "y": 113, "w": 200, "h": 54, "label": "① [1, 2]", "tone": "red", "size": 22}, {"id": "ta", "type": "box", "x": 40, "y": 99, "w": 64, "h": 42, "label": "a", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "aa", "type": "arrow", "x": 108, "y": 120, "x2": 324, "y2": 132, "tone": "red"}], "note": "리스트 객체 ①이 만들어지고 이름표(a)가 그걸 가리켜요."}, {"title": "b = a", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "b = a", "tone": "red", "size": 22}, {"id": "o0", "type": "box", "x": 330, "y": 113, "w": 200, "h": 54, "label": "① [1, 2]", "tone": "ink", "size": 22}, {"id": "aa", "type": "arrow", "x": 108, "y": 120, "x2": 324, "y2": 132, "tone": "ink"}, {"id": "tb", "type": "box", "x": 40, "y": 169, "w": 64, "h": 42, "label": "b", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ab", "type": "arrow", "x": 108, "y": 190, "x2": 324, "y2": 150, "tone": "red"}], "note": "복사가 아니에요. 이름표(b)가 **같은 객체 ①**을 하나 더 가리켜요.", "guess": {"ask": "c = [1, 2]를 실행하면 객체 상자는 몇 개가 될까요?", "choices": ["1개", "2개"], "answer": ["2개"]}}, {"title": "c = [1, 2]", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "c = [1, 2]", "tone": "red", "size": 22}, {"id": "ab", "type": "arrow", "x": 108, "y": 190, "x2": 324, "y2": 150, "tone": "ink"}, {"id": "o1", "type": "box", "x": 330, "y": 253, "w": 200, "h": 54, "label": "② [1, 2]", "tone": "red", "size": 22}, {"id": "tc", "type": "box", "x": 40, "y": 259, "w": 64, "h": 42, "label": "c", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ac", "type": "arrow", "x": 108, "y": 280, "x2": 324, "y2": 280, "tone": "red"}], "note": "내용이 같은 리스트를 ==새로 만들었어요==. 이름표(c)는 다른 객체 ②를 가리켜요.", "guess": {"ask": "a == c와 a is c의 답은?", "choices": ["True, True", "True, False", "False, False"], "answer": ["True, False"]}}, {"title": "비교", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "비교해 봐요", "tone": "ink", "size": 22}, {"id": "o1", "type": "box", "x": 330, "y": 253, "w": 200, "h": 54, "label": "② [1, 2]", "tone": "ink", "size": 22}, {"id": "ac", "type": "arrow", "x": 108, "y": 280, "x2": 324, "y2": 280, "tone": "ink"}, {"id": "r0", "type": "text", "x": 24, "y": 356, "label": "a == c → True", "tone": "blue", "size": 20}, {"id": "r1", "type": "text", "x": 229, "y": 356, "label": "a is c → False", "tone": "red", "size": 20}, {"id": "r2", "type": "text", "x": 434, "y": 356, "label": "a is b → True", "tone": "blue", "size": 20}], "note": "`==` 연산자는 **내용**이 같은지, `is` 연산자는 **같은 객체**인지 물어요. a와 c는 내용은 같지만 다른 객체라서 답이 갈려요.", "guess": {"ask": "int(\"256\")을 두 번 만들면 객체는 몇 개일까요?", "choices": ["1개", "2개"], "answer": ["1개"]}}, {"title": "256 두 번", "remove": ["o0", "ta", "aa", "tb", "ab", "o1", "tc", "ac", "r0", "r1", "r2"], "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "x = int(\"256\"); y = int(\"256\")", "tone": "red", "size": 22}, {"id": "cache", "type": "text", "x": 330, "y": 194, "label": "CPython이 미리 만들어 둔 256", "tone": "mute", "size": 18}, {"id": "c256", "type": "box", "x": 330, "y": 118, "w": 120, "h": 54, "label": "256", "tone": "red", "size": 22}, {"id": "tx", "type": "box", "x": 40, "y": 89, "w": 64, "h": 42, "label": "x", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ax", "type": "arrow", "x": 108, "y": 110, "x2": 324, "y2": 137, "tone": "red"}, {"id": "ty", "type": "box", "x": 40, "y": 149, "w": 64, "h": 42, "label": "y", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ay", "type": "arrow", "x": 108, "y": 170, "x2": 324, "y2": 153, "tone": "red"}, {"id": "rx", "type": "text", "x": 480, "y": 145, "label": "x is y → True", "tone": "blue", "size": 20}], "note": "실행 중에 만든 256인데도 ==같은 객체==예요. CPython은 −5부터 256까지 정수를 미리 만들어 두고 다시 써요. 이건 **구현 세부**예요.", "guess": {"ask": "int(\"257\")을 두 번 만들면 객체는 몇 개일까요?", "choices": ["1개", "2개"], "answer": ["2개"]}}, {"title": "257 두 번", "add": [{"id": "code", "type": "text", "x": 24, "y": 32, "label": "p = int(\"257\"); q = int(\"257\")", "tone": "red", "size": 22}, {"id": "c256", "type": "box", "x": 330, "y": 118, "w": 120, "h": 54, "label": "256", "tone": "ink", "size": 22}, {"id": "ax", "type": "arrow", "x": 108, "y": 110, "x2": 324, "y2": 137, "tone": "ink"}, {"id": "ay", "type": "arrow", "x": 108, "y": 170, "x2": 324, "y2": 153, "tone": "ink"}, {"id": "op", "type": "box", "x": 330, "y": 223, "w": 120, "h": 54, "label": "257", "tone": "red", "size": 22}, {"id": "tp", "type": "box", "x": 40, "y": 229, "w": 64, "h": 42, "label": "p", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "ap", "type": "arrow", "x": 108, "y": 250, "x2": 324, "y2": 250, "tone": "red"}, {"id": "oq", "type": "box", "x": 330, "y": 293, "w": 120, "h": 54, "label": "257", "tone": "red", "size": 22}, {"id": "tq", "type": "box", "x": 40, "y": 299, "w": 64, "h": 42, "label": "q", "tone": "blue", "fill": "hachure", "size": 22}, {"id": "aq", "type": "arrow", "x": 108, "y": 320, "x2": 324, "y2": 320, "tone": "red"}, {"id": "rp", "type": "text", "x": 470, "y": 270, "label": "p is q → False", "tone": "red", "size": 20}, {"id": "rq", "type": "text", "x": 470, "y": 302, "label": "p == q → True", "tone": "blue", "size": 20}], "note": "257은 캐시 밖이라 만들 때마다 **새 객체**예요. 값은 같아서 `==` 연산자는 True, 객체가 달라서 `is` 연산자는 False를 내요."}]}
```
:::

파란 칸이 이름, 오른쪽 상자가 객체예요. 빨간색이 이번 줄에서 바뀐 곳이에요. 객체 번호는 만든 순서예요.

```python
a = [1, 2]
b = a
c = [1, 2]
print(a == c, a is c, a is b)
print(int("256") is int("256"), int("257") is int("257"), int("257") == int("257"))
x = None
print(x is None)
nan = float("nan")
print(nan == nan, nan is nan, nan in [nan])
```

실행 결과

```text
True False True
True False True
True
False True True
```

둘째 줄이 함정이에요. 256은 캐시에서 같은 객체를 꺼내서 `is` 연산자가 True, 257은 매번 새 객체라 False예요. 값은 둘 다 같아요.

## 이럴 땐 조심해요

- **값 비교에 `is` 연산자를 쓰지 않아요.** 작은 수에서만 우연히 맞아요. 3.8부터는 `x is 5`처럼 리터럴과 함께 쓰면 SyntaxWarning이 나요.
- **None 확인은 `is` 연산자로 해요.** PEP 8 권고예요. None은 하나뿐인 객체(싱글턴, singleton)이고, `==` 연산자는 클래스가 `__eq__` 메서드로 뜻을 바꿀 수 있어서예요.
- **숫자가 아님(NaN)**: `nan == nan` 비교는 False인데 `nan in [nan]` 검사는 True예요. 리스트의 포함 검사는 같은 객체인지를 먼저 보기 때문이에요(비교 문서).

```python
import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    compile("x = 5\nprint(x is 5)", "<예제>", "exec")
print(w[0].category.__name__, w[0].message)
```

실행 결과

```text
SyntaxWarning "is" with a literal. Did you mean "=="?
```

::: fold
**JavaScript를 안다면**

- JavaScript의 `===` 연산자는 배열과 객체에는 Python의 `is` 연산자처럼, 숫자와 문자열에는 Python의 `==` 연산자처럼 동작해요. `[1, 2] === [1, 2]` 비교는 false예요. Python은 두 질문을 연산자 두 개로 나눴어요.
- NaN은 두 언어 모두 자기 자신과 같지 않고, `Object.is` 함수가 Python의 `is` 연산자에 가까워요.
- 포함 검사는 갈려요. `[NaN].includes(NaN)` 결과는 true, `[NaN].indexOf(NaN)` 결과는 −1이에요. Python의 `in` 연산자는 같은 객체면 찾아요.
:::

## 스스로 확인해 봐요

::: check
`a = [1]`, `b = [1]` 두 줄 뒤에 `a == b`, `a is b` 결과는 뭘까요? 그다음 `b = a` 줄을 실행하면요?

처음엔 True, False예요(내용은 같고 객체는 달라요). `b = a` 줄 뒤에는 같은 객체라 둘 다 True예요.
:::

::: check
`if x == None:` 줄 대신 `if x is None:` 줄을 쓰는 이유 두 가지를 말해 보세요.

None은 하나뿐인 객체라 정체성으로 묻는 게 정확하고, `==` 연산자는 `__eq__` 메서드를 정의한 클래스가 결과를 바꿀 수 있어서예요.
:::
