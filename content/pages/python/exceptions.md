---
{
  "title": "예외 처리",
  "titleEn": "try · except · else · finally",
  "summary": "오류가 나면 가장 가까운 맞는 except로 가고, finally는 어느 길로 나가든 실행돼요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["exceptions","errors","control-flow"],
  "links": [
    {"to":"python/fast-input","kind":"related","reason":"입력 줄 수를 모를 때 input()은 끝에서 EOFError를 내고 sys.stdin.readline()은 빈 문자열을 줘요. 빠른 입력에서는 끝을 if로, input()에서는 except로 잡아요."},
    {"to":"python/recursion-limit","kind":"then","reason":"재귀가 한도를 넘으면 RecursionError 예외가 나요. except로 잡을 수는 있어도 깊이라는 원인은 그대로라서, 반복문으로 바꾸는 게 해결책이에요."},
    {"to":"python/builtin-collections","kind":"related","reason":"딕셔너리에서 없는 키를 d[k]로 읽으면 KeyError 예외가 나요. d.get(k)로 미리 피할지, 일단 읽고 예외를 잡을지 고르는 문제가 여기서 생겨요."},
    {"to":"javascript/callback-promise-async","kind":"related","reason":"JavaScript async 함수의 try/catch도 Python 예외처럼 '오류가 나면 가장 가까운 잡는 곳으로 간다'는 규칙을 따라요. Promise 거부는 await를 만나는 순간 예외로 던져져요."}
  ],
  "sources": [
    {"title":"The Python Tutorial, §8 Errors and Exceptions","url":"https://docs.python.org/3/tutorial/errors.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"The Python Language Reference, §8.4 The try statement","url":"https://docs.python.org/3/reference/compound_stmts.html#the-try-statement","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Built-in Exceptions — Exception hierarchy","url":"https://docs.python.org/3/library/exceptions.html#exception-hierarchy","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Glossary — EAFP, LBYL","url":"https://docs.python.org/3/glossary.html#term-EAFP","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

함수 세 개가 서로를 부르다가 맨 안쪽에서 `int("x")` 호출이 실패하면, 프로그램은 어디서 멈추고 누가 그 오류를 처리할까요? 없는 키 읽기, 입력이 끝났는데 한 번 더 읽기도 모두 프로그램을 멈춰요.

예외 처리가 없으면 "이 경우는 건너뛰어요", "입력이 끝날 때까지 읽어요", "어떻게 끝나든 파일을 닫아요"를 쓸 방법이 없어요. 반대로 아무 오류나 다 삼키면 진짜 버그가 숨어요. 그래서 **무엇을, 어디서 잡는지** 규칙을 알아야 해요.

## 이름부터 알고 가요

- **예외(exception)**: 실행 중에 생긴 오류를 나타내는 객체예요. 모든 예외는 `BaseException` 클래스의 자손이에요.
- **`raise` 문**: 예외를 일으켜요.
- **`try` 문의 네 칸**: `try` 칸(시도할 코드), `except 클래스 as e` 칸(그 클래스나 자식 클래스의 예외를 잡아요), `else` 칸(try에서 예외가 **없을 때만**), `finally` 칸(어느 길로 나가든 **항상**)이에요.
- **호출 스택(call stack)**: 지금 실행 중인 함수들이 부른 순서대로 쌓인 더미예요. 맨 위가 지금 실행 중인 함수예요.
- **예외 계층(exception hierarchy)**: 예외 클래스의 부모·자식 관계예요. `KeyError` 예외와 `IndexError` 예외는 둘 다 `LookupError` 클래스의 자식이라, `except LookupError` 칸 하나가 둘 다 잡아요.
- **EAFP**(Easier to Ask for Forgiveness than Permission): 일단 해 보고 예외를 잡는 방식이에요. **LBYL**(Look Before You Leap)은 먼저 확인하고 하는 방식(`if k in d`)이에요. 공식 용어집에 둘 다 있어요.

비유하면 예외는 **떨어지는 공**이에요. 맨 위 층에서 떨어진 공은 받아 줄 사람(맞는 except)이 있는 층까지 한 층씩 내려가요. 지나는 층마다 finally라는 "나가기 전 정리"만 하고 가요.

## 한 칸씩 따라가 봐요

`main` 함수가 `total` 함수를 부르고, `total` 함수가 문자열마다 `parse` 함수를 불러요. 두 번째 문자열 "x"에서 오류가 나요.

```python
def parse(s):
    return int(s)                # "x"면 여기서 ValueError

def total(items):
    s = 0
    try:
        for it in items:
            s += parse(it)
    finally:
        print("total: finally")
    return s

def main():
    try:
        print(total(["4", "x", "5"]))
    except ValueError as e:
        print("main이 잡음:", type(e).__name__)
    print("main: 계속")

main()
```

실행 결과

```text
total: finally
main이 잡음: ValueError
main: 계속
```

::: sketch
```json
{"caption": "parse에서 난 ValueError가 호출 스택을 거슬러 main에서 잡히는 모습", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "total 호출", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "main() → total([\"4\", \"x\", \"5\"])", "tone": "red", "size": 20}, {"id": "ls", "type": "text", "x": 40, "y": 70, "label": "호출 스택 (위가 지금)", "tone": "mute", "size": 18}, {"id": "lo", "type": "text", "x": 316, "y": 70, "label": "출력", "tone": "mute", "size": 18}, {"id": "st0", "type": "box", "x": 40, "y": 330, "w": 256, "h": 44, "label": "<module>", "tone": "ink", "size": 19}, {"id": "st1", "type": "box", "x": 40, "y": 276, "w": 256, "h": 44, "label": "main() · try/except", "tone": "ink", "size": 19}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=0 · try/finally", "tone": "red", "size": 19}, {"id": "o_none", "type": "text", "x": 316, "y": 104, "label": "(아직 없음)", "tone": "mute", "size": 18}], "note": "main 함수가 try 안에서 total 함수를 불렀어요. 호출 스택에는 아래부터 모듈, **main**, **total**이 쌓여 있어요. 맨 위가 지금 실행 중인 함수예요.", "guess": {"ask": "parse('4') 호출은 무엇을 돌려줄까요?", "choices": ["'4'", "4", "ValueError"], "answer": ["4"]}}, {"title": "parse('4')", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "parse('4') → 4,  s = 4", "tone": "red", "size": 20}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=4 · try/finally", "tone": "red", "size": 19}, {"id": "st3", "type": "box", "x": 40, "y": 168, "w": 256, "h": 44, "label": "parse('4') → 4", "tone": "mute", "size": 19}], "note": "total 함수가 parse('4') 호출을 했고, 값 4가 돌아와 s는 4가 됐어요. 일을 마친 parse('4') 칸은 곧 스택에서 빠져요.", "guess": {"ask": "parse('x') 안의 int('x') 호출은?", "choices": ["0을 돌려줘요", "ValueError"], "answer": ["ValueError"]}}, {"title": "parse('x')에서 오류", "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "int('x') → ValueError", "tone": "red", "size": 20}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=4 · try/finally", "tone": "ink", "size": 19}, {"id": "st3", "type": "box", "x": 40, "y": 168, "w": 256, "h": 44, "label": "parse('x')", "tone": "red", "size": 19}, {"id": "err", "type": "box", "x": 316, "y": 170, "w": 150, "h": 40, "label": "ValueError", "tone": "red", "fill": "hachure", "size": 20}], "note": "다음은 parse('x') 호출이에요. 그 안의 int('x') 호출이 ==ValueError== 예외를 일으켜요. 그 줄에서 바로 멈추고, 이제 이 예외를 잡을 곳을 찾아요.", "guess": {"ask": "parse 함수에는 try 문이 없어요. 예외는 어디로 갈까요?", "choices": ["total 함수로", "프로그램이 바로 끝나요"], "answer": ["total 함수로"]}}, {"title": "parse 칸 정리", "remove": ["st3"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "parse: try 없음 → total 함수로", "tone": "red", "size": 20}, {"id": "st2", "type": "box", "x": 40, "y": 222, "w": 256, "h": 44, "label": "total() s=4 · try/finally", "tone": "red", "size": 19}, {"id": "err", "type": "box", "x": 316, "y": 224, "w": 150, "h": 40, "label": "ValueError", "tone": "red", "fill": "hachure", "size": 20}, {"id": "drop", "type": "arrow", "x": 486, "y": 190, "x2": 486, "y2": 244, "tone": "red"}], "note": "parse 함수 안에는 try 문이 없어요. 그래서 parse 칸이 ==통째로 사라지고== 예외가 parse 함수를 부른 total 함수로 넘어가요. return 문은 실행되지 않아요.", "guess": {"ask": "total 함수에는 finally 칸만 있어요. 다음에 무엇이 실행될까요?", "choices": ["finally의 print", "return s"], "answer": ["finally의 print"]}}, {"title": "total의 finally", "remove": ["drop", "o_none"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "total 함수의 finally 칸 실행", "tone": "red", "size": 20}, {"id": "o0", "type": "text", "x": 316, "y": 104, "label": "total: finally", "tone": "red", "size": 18}], "note": "total 함수에는 except 칸이 없지만 **finally 칸**이 있어요. 예외가 지나가는 길에도 finally 칸은 실행돼서 'total: finally' 줄이 찍혀요. 그다음 total 칸도 사라져요.", "guess": {"ask": "finally 칸을 지난 예외는 어디로 갈까요?", "choices": ["사라져요", "main 함수로 가요"], "answer": ["main 함수로 가요"]}}, {"title": "main이 잡음", "remove": ["st2"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "main 함수의 except ValueError 칸이 잡아요", "tone": "red", "size": 20}, {"id": "st1", "type": "box", "x": 40, "y": 276, "w": 256, "h": 44, "label": "main() · try/except", "tone": "blue", "size": 19}, {"id": "err", "type": "box", "x": 316, "y": 278, "w": 150, "h": 40, "label": "ValueError ✓", "tone": "blue", "fill": "hachure", "size": 20}, {"id": "drop", "type": "arrow", "x": 486, "y": 244, "x2": 486, "y2": 298, "tone": "red"}, {"id": "o0", "type": "text", "x": 316, "y": 104, "label": "total: finally", "tone": "ink", "size": 18}, {"id": "o1", "type": "text", "x": 316, "y": 134, "label": "main이 잡음: ValueError", "tone": "red", "size": 18}], "note": "main 함수의 except ValueError 칸이 예외 종류와 맞아서 여기서 ==잡혀요==. except 칸이 실행되고, 예외는 끝나요.", "guess": {"ask": "잡은 뒤 main 함수는 어떻게 될까요?", "choices": ["다음 줄로 이어 가요", "같이 멈춰요"], "answer": ["다음 줄로 이어 가요"]}}, {"title": "main 계속", "remove": ["err", "drop"], "add": [{"id": "head", "type": "text", "x": 24, "y": 28, "label": "main 함수가 다음 줄로 가요", "tone": "red", "size": 20}, {"id": "st1", "type": "box", "x": 40, "y": 276, "w": 256, "h": 44, "label": "main() · try/except", "tone": "red", "size": 19}, {"id": "o1", "type": "text", "x": 316, "y": 134, "label": "main이 잡음: ValueError", "tone": "ink", "size": 18}, {"id": "o2", "type": "text", "x": 316, "y": 164, "label": "main: 계속", "tone": "red", "size": 18}], "note": "잡은 뒤에는 main 함수가 try 문 다음 줄부터 평소처럼 이어서 실행해요. 프로그램은 멈추지 않았어요."}]}
```
:::

왼쪽은 호출 스택이고 맨 위가 지금 실행 중인 함수예요. 빨간 ValueError 칸이 예외가 지금 있는 층, 오른쪽이 그때까지 찍힌 출력이에요.

규칙은 이래요. 예외가 나면 그 줄에서 멈추고, **지금 함수의 except 칸을 위에서부터 보며 클래스가 맞는 첫 칸**으로 가요. 맞는 칸이 없으면 finally만 실행하고 그 함수를 끝낸 뒤, 부른 쪽에서 같은 일을 반복해요. 끝까지 못 잡으면 프로그램이 멈추고 오류 내용이 찍혀요.

한 함수 안의 네 칸이 어떤 순서로 도는지도 볼게요.

```python
def parse(s):
    try:
        print("  try 시작")
        n = int(s)
    except ValueError as e:
        print("  except ValueError:", e)
        return None
    else:
        print("  else: 오류 없음")
        return n
    finally:
        print("  finally")

for s in ["4", "x"]:
    print(repr(s), "→", parse(s))
```

실행 결과

```text
  try 시작
  else: 오류 없음
  finally
'4' → 4
  try 시작
  except ValueError: invalid literal for int() with base 10: 'x'
  finally
'x' → None
```

`return` 문으로 나갈 때도 finally가 먼저 끼어들어요.

## 왜 이렇게 돼요?

1. **클래스로 맞추는 이유**: 예외가 계층을 이루니까 "이 종류의 오류만" 정확히 고를 수 있어요. 그래서 구체적인 클래스를 먼저, 넓은 클래스를 나중에 적어요.
2. **`else` 칸을 따로 두는 이유**: 성공했을 때만 할 일을 try 안에 넣으면, 그 코드에서 난 같은 종류의 오류까지 잘못 잡아요. try는 오류가 날 수 있는 줄로 좁히고 나머지는 else로 빼요.
3. **`finally` 칸이 늘 도는 이유**: 파일 닫기, 잠금 풀기처럼 성공·실패·return 어느 길이든 꼭 해야 할 정리를 한 곳에 두려는 거예요.

## 이럴 땐 조심해요

- **입력 끝까지 읽기**: 줄 수를 모르면 `input()` 함수가 끝에서 내는 EOFError를 잡아 멈춰요. 아래 코드의 첫 두 줄은 채점기가 넣어 줄 입력을 흉내 내는 연습용이에요.
- **`except:` 칸이나 `except Exception:` 칸으로 다 잡기**: 오타로 난 NameError까지 삼켜서 버그가 숨어요. 잡을 클래스를 적어요.
- **넓은 칸을 먼저 쓰면** 뒤 칸에 닿지 못해요.
- **원인 잇기**: `raise 새예외 from e` 꼴로 쓰면 원래 예외가 `__cause__` 속성에 남아요.

```python
import io, sys
sys.stdin = io.StringIO("3\n4\n5\n")   # 연습용: 채점기가 넣어 줄 입력을 흉내 내요
total = 0
while True:
    try:
        line = input()
    except EOFError:                    # 더 읽을 줄이 없어요
        break
    total += int(line)
print(total)

try:
    [1][5]
except LookupError as e:                # IndexError의 부모로 잡기
    print(type(e).__name__, e)
try:
    try:
        {}["k"]
    except KeyError as e:
        raise ValueError("설정 없음") from e
except ValueError as e:
    print(repr(e), "원인:", repr(e.__cause__))
```

실행 결과

```text
12
IndexError list index out of range
ValueError('설정 없음') 원인: KeyError('k')
```

::: fold
**JavaScript를 안다면**

- **같은 점**: try/finally의 흐름(return 전에도 finally)과 "가장 가까운 잡는 곳으로 간다"는 규칙은 같아요.
- **잡는 방식**: JavaScript의 `catch` 블록은 무엇이든 잡고, 종류는 안에서 `instanceof` 연산자로 나눠요. Python은 `except 클래스` 칸으로 나눠요.
- **`else` 칸이 없어요**: JavaScript에서는 성공 뒤 코드를 try 안에 두거나 깃발 변수를 써요.
- **던질 수 있는 것**: JavaScript는 문자열도 던질 수 있지만, Python에서 `raise "문자열"` 문은 TypeError예요.
- **변환 실패**: JavaScript의 `Number("x")` 호출은 오류 대신 `NaN` 값을 줘요. Python의 `int("x")` 호출은 ValueError로 멈춰서 잘못된 입력이 바로 드러나요.
:::

## 스스로 확인해 봐요

::: check
`try: x = d[k]` / `except KeyError: x = 0` 방식과 `x = d[k] if k in d else 0` 방식은 결과가 같아요. 각각 EAFP와 LBYL 중 무엇일까요? 둘보다 짧은 방법은요?

앞은 일단 읽고 예외를 잡는 EAFP, 뒤는 먼저 `in` 연산자로 확인하는 LBYL이에요. 이 경우는 `x = d.get(k, 0)` 호출 한 번이 가장 짧아요.
:::

::: check
위 그림에서 total 함수에 `except ValueError` 칸이 있었다면 출력이 어떻게 달라질까요? 내 말로 설명해 보세요.

예외가 total에서 잡혀서 main까지 가지 않아요. total의 except 칸이 실행된 뒤 finally가 돌고, total은 그때까지 더한 4를 돌려주며 평소처럼 끝나요. 반복이 "x"에서 끊겨서 "5"는 더하지 않아요. main은 4를 찍고, "main이 잡음" 줄은 찍히지 않아요.
:::

::: check
안 보고 다시 해 보기: 종이에 호출 스택 세 칸(main, total, parse)을 그리고, parse('x')에서 난 예외가 어디서 멈추고 무엇이 찍히는지 순서대로 적어 보세요.

parse에서 생겨서 parse 칸이 사라지고, total에서 finally가 "total: finally"를 찍은 뒤 total 칸도 사라져요. main의 except ValueError가 잡아서 "main이 잡음: ValueError", 이어서 "main: 계속"이 찍혀요.
:::
