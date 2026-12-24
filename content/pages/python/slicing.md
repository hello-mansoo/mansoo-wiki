---
{
  "title": "슬라이싱",
  "titleEn": "Slicing",
  "summary": "a[시작:끝:간격]으로 순서 있는 그릇의 한 구간을 잘라 새 객체를 만들어요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["slicing","sequence","list","string"],
  "links": [
    {"to":"python/builtin-collections","kind":"builds_on","reason":"슬라이싱은 리스트·튜플·문자열처럼 위치로 원소를 찾는 그릇에서만 돼요. i번째 칸을 바로 찾을 수 있어야 구간을 자를 수 있거든요."},
    {"to":"python/names-objects","kind":"related","reason":"슬라이스 a[:]는 바깥 리스트만 새로 만드는 얕은 복사라서, 안에 든 리스트는 이름과 객체 규칙대로 원본과 같은 객체를 가리켜요."},
    {"to":"algorithms/prefix-sum","kind":"related","reason":"구간 합을 sum(a[i:j])로 매번 구하면 자를 때마다 칸을 복사해요. 누적 합 배열을 두면 두 칸의 차이 한 번으로 구간 합이 나와요."},
    {"to":"algorithms/sliding-window","kind":"related","reason":"슬라이딩 윈도를 a[i:i+k]로 매번 자르면 창마다 k칸을 복사해 O(N·k)예요. 들어오는 칸과 나가는 칸만 더하고 빼면 O(N)이 돼요."},
    {"to":"javascript/array-methods","kind":"contrasts","reason":"JavaScript의 slice 메서드도 Python 슬라이싱처럼 끝을 빼는 규칙이지만, 간격이 없고 대괄호 음수 번호 a[-1]은 undefined를 줘요."}
  ],
  "sources": [
    {"title":"The Python Language Reference — Expressions: Slicings","url":"https://docs.python.org/3/reference/expressions.html#slicings","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Built-in Types — Common Sequence Operations","url":"https://docs.python.org/3/library/stdtypes.html#common-sequence-operations","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"E. W. Dijkstra, Why numbering should start at zero (EWD831), 1982","url":"https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD831.html","publisher":"University of Texas at Austin, E. W. Dijkstra Archive","kind":"paper","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"앞에서 세 개만", "마지막 두 개", "거꾸로 뒤집기", "i번부터 j번 전까지"는 문제마다 나와요. 반복문으로 새 리스트를 만들면 다섯 줄쯤 되고, 경계에서 한 칸씩 틀리기 쉬워요. 슬라이싱은 이 일을 식 하나로 해요. 게다가 범위를 넘겨도 오류 없이 있는 만큼만 돌려줘요.

## 이름부터 알고 가요

- **인덱스(index)**: 칸 번호예요. 앞에서 셀 땐 0부터 시작해요.
- **음수 인덱스(negative index)**: 뒤에서 센 번호예요. `a[-1]` 칸이 마지막이고, `a[-k]` 칸은 `a[len(a) - k]` 칸과 같아요.
- **슬라이스(slice)**: `a[시작:끝:간격]` 꼴로 쓰는 구간이에요. 영어로는 start, stop, step이에요. 시작 칸부터 **끝 칸 직전까지**, 간격만큼 건너뛰며 고른 원소로 **새 객체**를 만들어요.
- **반열린 구간(half-open interval)**: 시작은 넣고 끝은 빼는 범위예요. `range(시작, 끝)` 함수도 같은 규칙이에요.
- **얕은 복사(shallow copy)**: 바깥 그릇만 새로 만들고, 안에 든 객체는 원본과 같이 쓰는 복사예요. `a[:]` 꼴이 바로 얕은 복사예요.

비유하면 슬라이스는 줄자 위에 대는 **창틀**이에요. 시작 눈금에 창의 왼쪽을 대고, 끝 눈금 바로 앞까지 창을 넓혀요.

## 한 칸씩 따라가 봐요

리스트 `a = [10, 20, 30, 40, 50]` 하나로 다섯 가지 슬라이스를 해 볼게요. 칸 번호는 앞에서 0~4, 뒤에서 -5~-1이에요.

Python은 자르기 전에 시작, 끝, 간격을 **정리**해요. 빈 칸은 기본값으로 채우고(간격이 양수면 시작 0, 끝은 길이), 음수에는 길이를 더하고, 범위를 넘는 값은 0~길이 안으로 잘라 내요. `slice(...).indices(5)` 호출이 그 정리 결과를 보여 줘요.

::: sketch
```json
{"caption": "리스트 a 위에서 슬라이스 창이 고르는 칸들", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "c0", "type": "box", "x": 108, "y": 114, "w": 72, "h": 56, "label": "10"}, {"id": "p0", "type": "text", "x": 138, "y": 96, "label": "0", "tone": "mute", "size": 18}, {"id": "n0", "type": "text", "x": 133, "y": 194, "label": "-5", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20"}, {"id": "p1", "type": "text", "x": 222, "y": 96, "label": "1", "tone": "mute", "size": 18}, {"id": "n1", "type": "text", "x": 217, "y": 194, "label": "-4", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30"}, {"id": "p2", "type": "text", "x": 306, "y": 96, "label": "2", "tone": "mute", "size": 18}, {"id": "n2", "type": "text", "x": 301, "y": 194, "label": "-3", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40"}, {"id": "p3", "type": "text", "x": 390, "y": 96, "label": "3", "tone": "mute", "size": 18}, {"id": "n3", "type": "text", "x": 385, "y": 194, "label": "-2", "tone": "mute", "size": 18}, {"id": "c4", "type": "box", "x": 444, "y": 114, "w": 72, "h": 56, "label": "50"}, {"id": "p4", "type": "text", "x": 474, "y": 96, "label": "4", "tone": "mute", "size": 18}, {"id": "n4", "type": "text", "x": 469, "y": 194, "label": "-1", "tone": "mute", "size": 18}, {"id": "lp", "type": "text", "x": 24, "y": 96, "label": "앞", "tone": "mute", "size": 18}, {"id": "ln", "type": "text", "x": 24, "y": 194, "label": "뒤", "tone": "mute", "size": 18}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a = [10, 20, 30, 40, 50]", "tone": "red", "size": 24}], "note": "칸 위의 숫자는 앞에서 센 번호(0부터), 아래 숫자는 뒤에서 센 번호(-1부터)예요. 슬라이스는 이 번호로 ==시작, 끝, 간격==을 정해요.", "guess": {"ask": "슬라이스 a[1:4]는 몇 칸을 고를까요?", "choices": ["2칸", "3칸", "4칸"], "answer": ["3칸"]}}, {"title": "a[1:4]", "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[1:4]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "정리 → (1, 4, 1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 238, "y": 232, "x2": 302, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 322, "y": 232, "x2": 386, "y2": 232, "tone": "blue"}, {"id": "ps", "type": "text", "x": 212, "y": 270, "label": "▲시작", "tone": "red", "size": 18}, {"id": "pe", "type": "text", "x": 469, "y": 270, "label": "▲끝", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [20, 30, 40]", "tone": "blue", "size": 24}], "note": "시작(**1**)부터 끝(**4**) 직전까지 고르니까 1, 2, 3번 칸이에요. 끝 칸은 ==들어가지 않아요==. 개수는 4 - 1 = 3개예요.", "guess": {"ask": "슬라이스 a[-2:]를 정리하면 시작 번호는 몇일까요?", "choices": ["-2", "2", "3"], "answer": ["3"]}}, {"title": "a[-2:]", "remove": ["h1"], "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20"}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30"}, {"id": "c4", "type": "box", "x": 444, "y": 114, "w": 72, "h": 56, "label": "50", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[-2:]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "정리 → (3, 5, 1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 406, "y": 232, "x2": 470, "y2": 232, "tone": "blue"}, {"id": "ghost", "type": "box", "x": 528, "y": 114, "w": 72, "h": 56, "tone": "mute"}, {"id": "ps", "type": "text", "x": 380, "y": 270, "label": "▲시작", "tone": "red", "size": 18}, {"id": "pe", "type": "text", "x": 553, "y": 270, "label": "▲끝", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [40, 50]", "tone": "blue", "size": 24}], "note": "음수는 먼저 길이를 더해 정리해요. 시작은 -2 + 5 = **3**이에요. 끝을 비우면 길이(**5**)로 채워져서, 마지막 두 칸을 골라요.", "guess": {"ask": "슬라이스 a[:100]의 결과는?", "choices": ["IndexError", "다섯 칸 전부"], "answer": ["다섯 칸 전부"]}}, {"title": "a[:100]", "add": [{"id": "c0", "type": "box", "x": 108, "y": 114, "w": 72, "h": 56, "label": "10", "tone": "blue", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[:100]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "정리 → (0, 5, 1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 154, "y": 232, "x2": 218, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 238, "y": 232, "x2": 302, "y2": 232, "tone": "blue"}, {"id": "h2", "type": "arrow", "x": 322, "y": 232, "x2": 386, "y2": 232, "tone": "blue"}, {"id": "h3", "type": "arrow", "x": 406, "y": 232, "x2": 470, "y2": 232, "tone": "blue"}, {"id": "ps", "type": "text", "x": 128, "y": 270, "label": "▲시작", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [10, 20, 30, 40, 50]", "tone": "blue", "size": 24}], "note": "끝 값(**100**)이 길이보다 크면 길이(**5**)로 잘라 정리해요. 그래서 오류 없이 있는 만큼만 돌려줘요.", "guess": {"ask": "슬라이스 a[::2]의 결과는?", "choices": ["[10, 30, 50]", "[20, 40]"], "answer": ["[10, 30, 50]"]}}, {"title": "a[::2]", "remove": ["h2", "h3"], "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[::2]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "정리 → (0, 5, 2)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 154, "y": 232, "x2": 302, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 322, "y": 232, "x2": 470, "y2": 232, "tone": "blue"}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [10, 30, 50]", "tone": "blue", "size": 24}], "note": "간격(**step**)이 2라서 0번에서 시작해 한 칸씩 건너뛰어요. 0, 2, 4번 칸이에요.", "guess": {"ask": "슬라이스 a[::-1]은 몇 번 칸부터 고를까요?", "choices": ["0번", "4번"], "answer": ["4번"]}}, {"title": "a[::-1]", "add": [{"id": "c1", "type": "box", "x": 192, "y": 114, "w": 72, "h": 56, "label": "20", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40", "tone": "blue", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[::-1]", "tone": "red", "size": 26}, {"id": "norm", "type": "text", "x": 230, "y": 34, "label": "정리 → (4, -1, -1)", "tone": "blue", "size": 20}, {"id": "h0", "type": "arrow", "x": 470, "y": 232, "x2": 406, "y2": 232, "tone": "blue"}, {"id": "h1", "type": "arrow", "x": 386, "y": 232, "x2": 322, "y2": 232, "tone": "blue"}, {"id": "h2", "type": "arrow", "x": 302, "y": 232, "x2": 238, "y2": 232, "tone": "blue"}, {"id": "h3", "type": "arrow", "x": 218, "y": 232, "x2": 154, "y2": 232, "tone": "blue"}, {"id": "ghost", "type": "box", "x": 24, "y": 114, "w": 72, "h": 56, "tone": "mute"}, {"id": "ps", "type": "text", "x": 464, "y": 270, "label": "▲시작", "tone": "red", "size": 18}, {"id": "pe", "type": "text", "x": 39, "y": 270, "label": "▲0 앞", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "→ [50, 40, 30, 20, 10]", "tone": "blue", "size": 24}], "note": "간격(**step**)이 -1이면 시작은 맨 끝(4번), 끝은 '0번 앞'이에요. 정리 결과에 나온 -1 값은 '마지막 칸'이 아니라 ==0번 앞==이라는 표시예요.", "guess": {"ask": "a[:2] + a[2:] 식의 결과는?", "choices": ["a 그대로", "30이 두 번 나와요", "30이 빠져요"], "answer": ["a 그대로"]}}, {"title": "a[:2] + a[2:]", "remove": ["norm", "h0", "h1", "h2", "h3", "ghost", "ps", "pe"], "add": [{"id": "c2", "type": "box", "x": 276, "y": 114, "w": 72, "h": 56, "label": "30", "tone": "yellow", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 360, "y": 114, "w": 72, "h": 56, "label": "40", "tone": "yellow", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 444, "y": 114, "w": 72, "h": 56, "label": "50", "tone": "yellow", "fill": "hachure"}, {"id": "head", "type": "text", "x": 24, "y": 34, "label": "a[:2] + a[2:]", "tone": "red", "size": 26}, {"id": "split", "type": "line", "x": 270, "y": 108, "x2": 270, "y2": 176, "tone": "red"}, {"id": "pk", "type": "text", "x": 281, "y": 270, "label": "▲k = 2", "tone": "red", "size": 18}, {"id": "res", "type": "text", "x": 24, "y": 330, "label": "[10, 20] + [30, 40, 50] == a → True", "tone": "blue", "size": 22}], "note": "같은 번호 k에서 나누면 앞 조각은 k 직전까지, 뒤 조각은 k부터예요. 겹치는 칸도 빠지는 칸도 없어서 ==다시 붙이면 a 그대로==예요."}]}
```
:::

파란 칸이 고른 칸이고, 아래 파란 화살표가 고르는 순서예요. 빨간 ▲는 정리한 뒤의 시작과 끝이에요. 회색 빈칸은 리스트 바깥 자리라서 끝 표시로만 쓰여요.

```python
a = [10, 20, 30, 40, 50]
print(a[1:4], a[-2:], a[:100], a[::2], a[::-1])
print(slice(1, 4).indices(5), slice(-2, None).indices(5),
      slice(None, 100).indices(5), slice(None, None, -1).indices(5))
print(a[:2] + a[2:] == a)
```

실행 결과

```text
[20, 30, 40] [40, 50] [10, 20, 30, 40, 50] [10, 30, 50] [50, 40, 30, 20, 10]
(1, 4, 1) (3, 5, 1) (0, 5, 1) (4, -1, -1)
True
```

## 왜 이렇게 돼요?

1. 끝을 빼면 **개수가 `끝 - 시작`**이에요. `a[1:4]` 슬라이스는 4 - 1 = 3개예요.
2. 같은 칸 k에서 나누면 `a[:k] + a[k:]` 결과가 a와 같아요. k번 칸은 뒤 조각에만 들어가서 겹치지도 빠지지도 않아요.
3. 그래서 "앞에서 m개"는 `a[:m]`, "나머지"는 `a[m:]`처럼 +1, -1 보정 없이 써요. 다익스트라(E. W. Dijkstra)가 0부터 세고 끝을 빼는 범위를 권한 이유(EWD831)와 같아요.
4. 슬라이스는 **새 객체**를 만들어요. 그래서 잘라 낸 쪽을 고쳐도 원본은 그대로예요.

## 이럴 땐 조심해요

- **칸 하나는 범위를 넘으면 오류, 슬라이스는 괜찮아요**: `a[5]` 읽기는 IndexError, `a[3:100]` 슬라이스는 있는 만큼 줘요.
- **음수 범위를 거꾸로 쓰면 빈 리스트**: `a[-1:-3]` 슬라이스는 간격이 +1이라 오른쪽으로 가다가 바로 멈춰요. 거꾸로 가려면 `a[-1:-3:-1]`처럼 간격도 음수로 써요.
- **간격 0은 ValueError**예요.
- **복사 비용**: 슬라이스는 자른 칸 수만큼 복사해요. 반복문 안에서 `a[1:]` 슬라이스나 `sum(a[i:j])` 호출을 거듭하면 O(N²)이 될 수 있어요. O(N²)은 데이터가 2배면 일이 4배가 된다는 뜻이에요.
- **슬라이스 대입**: `a[1:3] = [7, 7, 7]` 대입은 두 칸을 세 칸으로 바꿔서 길이가 달라져요. 간격이 있는 슬라이스에 대입할 때는 개수가 정확히 맞아야 해요.

```python
a = [10, 20, 30, 40, 50]
try:
    a[5]
except IndexError as e:
    print("IndexError:", e)
print(a[3:100], a[-1:-3], a[-1:-3:-1])
b = a[:]                    # 바깥 리스트만 새로 만들어요
b[0] = 99
print(a[0], b[0])
a[1:3] = [7, 7, 7]          # 두 칸 자리에 세 칸
print(a)
try:
    a[::2] = [1]
except ValueError as e:
    print("ValueError:", e)
```

실행 결과

```text
IndexError: list index out of range
[40, 50] [] [50, 40]
10 99
[10, 7, 7, 7, 40, 50]
ValueError: attempt to assign sequence of size 1 to extended slice of size 3
```

마지막 줄은 간격 2인 슬라이스가 세 칸을 가리키는데 값을 하나만 줘서 난 오류예요.

::: fold
**JavaScript를 안다면**

`slice(start, end)` 메서드도 끝을 빼는 같은 규칙이고, 음수와 범위 초과도 같게 다뤄요. 다른 점은 이래요.

- 대괄호 음수 번호가 없어요. `a[-1]` 읽기는 `undefined` 값을 주고, 마지막 칸은 `a.at(-1)` 호출로 읽어요.
- 간격이 없어요. `a[::-1]` 대신 `a.slice().reverse()` 두 단계를 써요. `reverse()` 메서드만 쓰면 원본이 뒤집혀요.
- 슬라이스 대입 문법이 없어요. `splice` 메서드가 원본을 고쳐요.
- 문자열도 같아요. Python의 `"hello"[1:3]` 결과와 JavaScript의 `"hello".slice(1, 3)` 결과는 둘 다 `"el"` 문자열이에요.
:::

## 스스로 확인해 봐요

::: check
리스트 `a = [1, 2, 3, 4, 5, 6]`에서 `a[1:5:2]`, `a[-3:]`, `a[4:1:-1]` 슬라이스는 각각 무엇일까요?

`[2, 4]`(1번, 3번 칸), `[4, 5, 6]`(마지막 세 개), `[5, 4, 3]`(4번부터 거꾸로, 1번 칸 앞에서 멈춤)이에요.
:::

::: check
점수를 큰 순서로 정렬한 리스트(`top`)에서 `top[:m]` 슬라이스로 앞의 m개를 고를 때, 점수가 m개보다 적어도 왜 오류가 안 날까요? 내 말로 설명해 보세요.

슬라이스는 끝 값을 길이 안으로 잘라서 정리하기 때문이에요. 끝이 길이보다 크면 길이로 바뀌어서, 있는 원소만 돌려줘요.
:::

::: check
안 보고 다시 해 보기: 종이에 다섯 칸과 번호 두 줄을 그리고, `a[::-1]` 슬라이스가 고르는 순서와 끝 표시를 직접 그려 보세요.

시작은 4번, 간격은 -1, 끝은 "0번 앞"이에요. 4, 3, 2, 1, 0번 순서로 골라서 결과는 `[50, 40, 30, 20, 10]` 리스트예요. 정리 결과 `(4, -1, -1)`의 가운데 -1은 마지막 칸이 아니라 "0번 앞"이라는 표시예요.
:::
