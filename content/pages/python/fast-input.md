---
{
  "title": "빠른 입력",
  "titleEn": "sys.stdin.readline",
  "summary": "입력이 수십만 줄이면 input() 대신 sys.stdin으로 읽는 이유와 줄바꿈 함정이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["input","stdin","coding-test"],
  "links": [
    {"to":"python/names-objects","kind":"related","reason":"input = sys.stdin.readline 한 줄은 이름 input을 빠른 메서드 객체로 옮겨 붙이는 대입이에요. 그 뒤로 input()이라고 써도 readline이 불려요."},
    {"to":"python/exceptions","kind":"related","reason":"입력이 끝났을 때 input()은 EOFError 예외를 던지고 readline()은 빈 문자열을 줘요. 그래서 끝을 잡는 방법이 except와 if로 갈려요."},
    {"to":"python/iterator-generator","kind":"then","reason":"iter(sys.stdin.read().split())에 next()를 부르는 방식은, 이터레이터가 어디까지 꺼냈는지 스스로 기억하기 때문에 돼요."},
    {"to":"algorithms/choose-by-input-size","kind":"related","reason":"입력이 수십만 줄이면 input()으로 읽기만 해도 제한 시간의 상당 부분을 써서, 입력 크기로 고른 알고리즘이 맞아도 시간 초과가 날 수 있어요."}
  ],
  "sources": [
    {"title":"Built-in Functions — input()","url":"https://docs.python.org/3/library/functions.html#input","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"sys — sys.stdin","url":"https://docs.python.org/3/library/sys.html#sys.stdin","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"CPython 3.9 source, Python/bltinmodule.c (builtin_input_impl)","url":"https://github.com/python/cpython/blob/3.9/Python/bltinmodule.c","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

알고리즘은 맞는데 왜 시간 초과가 날까요? 범인이 계산이 아니라 **읽기**일 때가 있어요.

채점기는 입력 파일을 프로그램의 표준 입력으로 흘려 넣어요. 그래프 간선 20만 줄 같은 입력에서 `input()` 함수를 20만 번 부르면, 계산을 시작하기도 전에 읽기만으로 0.3초 넘게 쓸 수 있어요(아래에서 직접 재요). 제한 시간이 1초면 그만큼 계산할 시간이 줄어요.

## 이름부터 알고 가요

- **표준 입력(standard input, stdin)**: 키보드로 친 것처럼 프로그램에 들어오는 글자의 흐름이에요. Python에서는 이름 `sys.stdin` 하나가 가리키는 텍스트 파일 객체예요.
- **`input()` 함수**: 다음 한 줄을 읽어, 끝의 줄바꿈 글자(`\n`)를 떼고 돌려줘요. 더 읽을 줄이 없으면 EOFError 예외가 나요.
- **`sys.stdin.readline()` 메서드**: 다음 한 줄을 읽어 줄바꿈을 **남긴 채** 돌려줘요. 끝이면 빈 문자열(`""`)을 줘요.
- **`sys.stdin.read()` 메서드**: 남은 입력 전체를 문자열 하나로 돌려줘요.
- **EOF(End Of File)**: 입력이 끝났다는 뜻이에요.

비유하면 표준 입력은 **두루마리 종이**이고, Python은 어디까지 읽었는지 **책갈피** 하나만 꽂아 둬요. 어느 방법으로 읽든 같은 책갈피가 앞으로 움직여요.

## 한 칸씩 따라가 봐요

입력이 두 줄(`9 2`, `3 5 2`)이에요. 처음 책갈피는 맨 앞이에요. 세 가지 방법으로 읽으며 책갈피와 돌려받는 값을 볼게요.

::: sketch
```json
{"caption": "표준 입력 위에서 읽을 위치가 움직이는 모습", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "읽기 전", "add": [{"id": "lb", "type": "text", "x": 24, "y": 72, "label": "표준 입력 (글자 하나 = 한 칸)", "tone": "mute", "size": 18}, {"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "ink", "size": 22}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "ink", "size": 22}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "ink", "size": 22}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "ink", "size": 22}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "ink", "size": 22}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "ink", "size": 22}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "ink", "size": 22}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "ink", "size": 22}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "ink", "size": 22}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "ink", "size": 22}, {"id": "cur", "type": "text", "x": 40, "y": 166, "label": "▲", "tone": "red", "size": 22}, {"id": "curl", "type": "text", "x": 24, "y": 200, "label": "읽을 위치: 0", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "읽기 전", "tone": "mute", "size": 22}], "note": "입력 두 줄이 글자 하나씩 칸에 들어 있어요. 빈칸은 ␣ 모양, 줄바꿈 글자는 \\n 모양으로 그렸어요. Python은 ==어디까지 읽었나==를 위치 하나로 기억해요. 처음 위치는 0이에요.", "guess": {"ask": "input() 함수는 무엇을 돌려줄까요?", "choices": ["'9 2'", "'9 2\\n'"], "answer": ["'9 2'"]}}, {"title": "input()", "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "red", "size": 22}, {"id": "cur", "type": "text", "x": 256, "y": 166, "label": "▲", "tone": "red", "size": 22}, {"id": "curl", "type": "text", "x": 24, "y": 200, "label": "읽을 위치: 4", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "input()", "tone": "red", "size": 24}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ '9 2'", "tone": "blue", "size": 26}, {"id": "cut", "type": "text", "x": 260, "y": 248, "label": "줄바꿈(\\n)은 떼요", "tone": "red", "size": 18}], "note": "input() 함수는 다음 줄을 줄바꿈 글자까지 읽고, **줄바꿈(\\n)은 떼고** 값('9 2')을 돌려줘요. 위치는 다음 줄 맨 앞(4)으로 가요.", "guess": {"ask": "이어서 readline() 메서드는 무엇을 돌려줄까요?", "choices": ["'3 5 2'", "'3 5 2\\n'"], "answer": ["'3 5 2\\n'"]}}, {"title": "readline()", "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "mute", "size": 22}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "cur", "type": "text", "x": 556, "y": 166, "label": "▲", "tone": "red", "size": 22}, {"id": "curl", "type": "text", "x": 24, "y": 200, "label": "읽을 위치: 10 (끝)", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "sys.stdin.readline()", "tone": "red", "size": 24}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ '3 5 2\\n'", "tone": "blue", "size": 26}, {"id": "cut", "type": "text", "x": 260, "y": 248, "label": "줄바꿈(\\n)까지 그대로", "tone": "red", "size": 18}], "note": "readline() 메서드는 다음 줄을 읽되 **줄바꿈(\\n)을 남긴 채** 값('3 5 2\\n')을 돌려줘요. 위치는 끝(10)이에요. input() 함수도 같은 sys.stdin 객체에서 읽어서 위치가 이어져요.", "guess": {"ask": "끝에서 readline() 메서드를 또 부르면?", "choices": ["''", "EOFError"], "answer": ["''"]}}, {"title": "readline() 끝에서", "add": [{"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "mute", "size": 22}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "mute", "size": 22}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ ''", "tone": "blue", "size": 26}, {"id": "cut", "type": "text", "x": 260, "y": 248, "label": "빈 문자열, 오류 아님", "tone": "red", "size": 18}], "note": "끝에서 readline() 메서드를 또 부르면 ==빈 문자열('')==을 돌려줘요. 오류가 아니라서, 끝을 놓치면 빈 문자열을 계속 받아요.", "guess": {"ask": "끝에서 input() 함수를 부르면?", "choices": ["''", "EOFError"], "answer": ["EOFError"]}}, {"title": "input() 끝에서", "remove": ["cut"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "label": "input()", "tone": "red", "size": 24}, {"id": "ret", "type": "text", "x": 24, "y": 248, "label": "→ EOFError", "tone": "red", "size": 26}], "note": "같은 끝에서 input() 함수를 부르면 **EOFError** 예외가 나요. 끝을 알리는 방법이 둘이 서로 달라요."}, {"title": "read().split()", "remove": ["ret"], "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "blue", "size": 22, "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "data = sys.stdin.read().split()", "tone": "red", "size": 22}, {"id": "lt", "type": "text", "x": 24, "y": 268, "label": "data (토큰 목록)", "tone": "mute", "size": 18}, {"id": "t0", "type": "box", "x": 24, "y": 290, "w": 56, "h": 44, "label": "'9'", "tone": "ink", "size": 20}, {"id": "t1", "type": "box", "x": 90, "y": 290, "w": 56, "h": 44, "label": "'2'", "tone": "ink", "size": 20}, {"id": "t2", "type": "box", "x": 156, "y": 290, "w": 56, "h": 44, "label": "'3'", "tone": "ink", "size": 20}, {"id": "t3", "type": "box", "x": 222, "y": 290, "w": 56, "h": 44, "label": "'5'", "tone": "ink", "size": 20}, {"id": "t4", "type": "box", "x": 288, "y": 290, "w": 56, "h": 44, "label": "'2'", "tone": "ink", "size": 20}], "note": "같은 입력을 처음부터 다른 방법으로 읽어요. read() 메서드는 남은 입력을 ==한 번에 전부== 읽고, split() 메서드가 빈칸과 줄바꿈을 기준으로 토큰 다섯 개로 나눠요.", "guess": {"ask": "next(it) 호출을 두 번 하면?", "choices": ["'9', '2'", "'9 2', '3 5 2'"], "answer": ["'9', '2'"]}}, {"title": "next(it) 두 번", "add": [{"id": "c0", "type": "box", "x": 24, "y": 96, "w": 48, "h": 48, "label": "9", "tone": "mute", "size": 22}, {"id": "c1", "type": "box", "x": 78, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c2", "type": "box", "x": 132, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c3", "type": "box", "x": 186, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "c4", "type": "box", "x": 240, "y": 96, "w": 48, "h": 48, "label": "3", "tone": "mute", "size": 22}, {"id": "c5", "type": "box", "x": 294, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c6", "type": "box", "x": 348, "y": 96, "w": 48, "h": 48, "label": "5", "tone": "mute", "size": 22}, {"id": "c7", "type": "box", "x": 402, "y": 96, "w": 48, "h": 48, "label": "␣", "tone": "mute", "size": 22}, {"id": "c8", "type": "box", "x": 456, "y": 96, "w": 48, "h": 48, "label": "2", "tone": "mute", "size": 22}, {"id": "c9", "type": "box", "x": 510, "y": 96, "w": 48, "h": 48, "label": "\\n", "tone": "mute", "size": 22}, {"id": "head", "type": "text", "x": 24, "y": 32, "label": "it = iter(data); next(it), next(it)", "tone": "red", "size": 22}, {"id": "t0", "type": "box", "x": 24, "y": 290, "w": 56, "h": 44, "label": "'9'", "tone": "blue", "size": 20, "fill": "hachure"}, {"id": "t1", "type": "box", "x": 90, "y": 290, "w": 56, "h": 44, "label": "'2'", "tone": "blue", "size": 20, "fill": "hachure"}, {"id": "tcur", "type": "text", "x": 176, "y": 356, "label": "▲", "tone": "red", "size": 22}, {"id": "ret", "type": "text", "x": 380, "y": 312, "label": "→ '9', '2'", "tone": "blue", "size": 24}], "note": "iter() 함수로 만든 반복자는 어디까지 꺼냈는지 스스로 기억해요. next() 호출을 두 번 하면 토큰 두 개('9', '2')가 나오고, 다음 호출은 토큰 '3' 차례예요."}]}
```
:::

파란 칸이 이번 호출이 읽은 글자, 흐린 칸이 이미 읽은 글자예요. 빨간 ▲가 다음에 읽을 위치예요.

아래 코드의 둘째 줄은 연습용이에요. 채점기가 넣어 줄 입력을 흉내 내려고 `sys.stdin` 이름을 글자 묶음으로 바꿔 둬요. 제출할 땐 지워요.

```python
import io, sys
sys.stdin = io.StringIO("9 2\n3 5 2\n")      # 연습용: 채점기가 넣어 줄 입력
first = input()
second = sys.stdin.readline()
third = sys.stdin.readline()
print(repr(first), repr(second), repr(third))   # repr: 숨은 \n까지 보여요
try:
    input()
except EOFError:
    print("input()은 끝에서 EOFError")
```

실행 결과

```text
'9 2' '3 5 2\n' ''
input()은 끝에서 EOFError
```

코딩 테스트에서 쓰는 모양은 두 가지예요. 하나는 이름 `input` 자리에 readline을 붙이는 방법, 다른 하나는 전부 읽어 토큰으로 나누는 방법이에요.

```python
import io, sys
sys.stdin = io.StringIO("2 3\nhello\n7 8\n")   # 연습용: 채점기가 넣어 줄 입력

input = sys.stdin.readline              # 1) 이름 input을 빠른 메서드로 옮겨요
n, m = map(int, input().split())        # split()과 int()는 \n을 알아서 무시
word = input().strip()                  # 문자열 그대로 쓸 땐 strip 필수

data = sys.stdin.read().split()         # 2) 남은 입력 전부를 토큰 목록으로
it = iter(data)
a, b = int(next(it)), int(next(it))     # 다음 토큰을 하나씩
print(n, m, repr(word), data, a, b)
```

실행 결과

```text
2 3 'hello' ['7', '8'] 7 8
```

## 왜 이렇게 돼요?

CPython 3.9 소스(`builtin_input_impl` 함수)를 보면 `input()` 함수는 부를 때마다 이런 일을 해요.

1. 감사 훅(audit hook)을 확인하고 **표준 오류를 비워요(flush)**.
2. `sys.stdin.fileno()` 메서드를 부르고, 운영체제에 **터미널인지(isatty)** 물어요.
3. **표준 출력을 비워요.**
4. 그제야 한 줄을 읽고, 끝의 줄바꿈 글자(`\n`)를 뗀 **새 문자열**을 만들어요.

1~3은 사람이 직접 칠 때를 위한 일이라 파일 입력에는 필요 없지만, 20만 번이면 쌓여요. `readline` 메서드는 4의 읽기만 하고, `read().split()` 호출은 읽기도 나누기도 **한 번에** C 코드 안에서 끝내요. 같은 20만 줄을 세 방법으로 읽어 합을 구해 볼게요.

```python
import os, subprocess, sys, tempfile, time   # 실행마다 시간이 조금씩 달라요

N = 200_000
path = os.path.join(tempfile.mkdtemp(), "in.txt")
with open(path, "w") as f:                     # 첫 줄 N, 그 아래 정수 N줄
    f.write(f"{N}\n" + "\n".join(str(i % 1000) for i in range(N)) + "\n")

loop = "n = int(input())\ns = 0\nfor _ in range(n): s += int(input())\nprint(s)"
readers = {
    "input()": loop,
    "sys.stdin.readline": "import sys\ninput = sys.stdin.readline\n" + loop,
    "sys.stdin.read().split()": "import sys\nd = sys.stdin.read().split()\nprint(sum(map(int, d[1:])))",
}
for name, code in readers.items():
    best = None
    for _ in range(3):                         # 세 번 재서 가장 빠른 값
        with open(path) as f:
            t = time.perf_counter()
            out = subprocess.run([sys.executable, "-c", code], stdin=f,
                                 capture_output=True, text=True).stdout.strip()
            sec = time.perf_counter() - t
        best = sec if best is None else min(best, sec)
    print(f"{name:25} 합={out}  {best:.2f}초")
```

실행 결과

```text
input()                   합=99900000  0.42초
sys.stdin.readline        합=99900000  0.12초
sys.stdin.read().split()  합=99900000  0.05초
```

Python 3.9로 다른 작업이 많이 돌던 맥에서 잰 값이에요. 인터프리터 시작 시간이 들어 있고, 실행마다 달라요. 여섯 번 재는 동안 `input()` 줄은 0.26~0.56초였고, 늘 readline보다 약 3~4배 느렸어요.

## 이럴 땐 조심해요

- **줄바꿈 글자(`\n`)가 남아요**: `readline()` 메서드로 읽은 `'hello\n'` 값은 `'hello'` 값과 같지 않아요. 문자열을 비교하거나 저장할 땐 `.strip()` 메서드를 붙여요. 줄 앞뒤 공백도 뜻이 있는 입력이면 `.rstrip("\n")` 메서드만 써요.
- **끝을 놓치면 빈 문자열이 계속 와요**: `if not line: break` 한 줄로 멈춰요.
- **`read()` 메서드는 EOF까지 기다려요**: 터미널에서 직접 칠 땐 Ctrl+D(맥·리눅스)를 눌러야 끝나요. 파일로 넣으면 문제없어요.
- **몇 줄뿐이면** `input()` 함수로 충분해요. 함수를 채우는 문제(프로그래머스)는 읽기 코드가 필요 없어요.
- **출력도 시간이에요**: `print` 함수를 수만 번 부르지 말고 `"\n".join(map(str, ans))` 꼴로 한 번에 내요.

::: fold
**JavaScript를 안다면**

Node.js로 백준을 풀 때 쓰던 `require("fs").readFileSync(0, "utf8")` 호출이 `sys.stdin.read()` 호출과 같은 전략이에요. 입력 전체를 한 번에 읽고 공백으로 나눠요.

- Python에서 인자 없는 `split()` 메서드는 공백·탭·줄바꿈이 몇 개든 한 덩어리로 보고 빈 조각을 만들지 않아요. JavaScript는 `split(/\s+/)` 뒤에 끝의 빈 문자열을 `filter(Boolean)` 호출로 지워야 해요.
- JavaScript에서 `data[i++]` 꼴로 하던 "다음 토큰"은 Python에서 반복자 하나(`it`)와 `next(it)` 호출이 맡아요.
:::

## 스스로 확인해 봐요

::: check
`input = sys.stdin.readline` 줄을 쓴 뒤 `if input() == "yes":` 조건이 늘 거짓인 이유는 무엇일까요?

readline은 줄 끝의 줄바꿈 글자(`\n`)를 남겨서, 읽은 값이 `"yes\n"` 문자열이기 때문이에요. 조건을 `input().strip() == "yes"` 꼴로 써요.
:::

::: check
`input()` 함수가 readline보다 느린 이유를 "부를 때마다 하는 일"로 내 말로 설명해 보세요.

표준 오류와 표준 출력 비우기(flush), 입력이 터미널인지 묻기(fileno, isatty), 읽은 줄에서 줄바꿈 글자(`\n`)를 뗀 새 문자열 만들기를 매번 해요. 모두 사람이 직접 칠 때를 위한 일이라 파일 입력에는 필요 없어요.
:::

::: check
안 보고 다시 해 보기: 첫 줄에 N, 다음 N줄에 "이름 점수"가 오는 입력을 `sys.stdin.read().split()` 호출과 `next` 함수로 읽어 `(이름, 점수)` 튜플 리스트를 만드세요.

`it = iter(sys.stdin.read().split())`, `n = int(next(it))`, `rows = [(next(it), int(next(it))) for _ in range(n)]` 세 줄이에요. 튜플 안의 두 next는 왼쪽부터 차례로 불려요.
:::
