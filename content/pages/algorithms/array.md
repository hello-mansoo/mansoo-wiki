---
{
  "title": "배열과 동적 배열",
  "titleEn": "Array · Dynamic Array",
  "summary": "칸을 한 줄로 붙여 두어 i번째를 바로 찾고, 모자라면 더 큰 자리로 옮겨 늘려요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["array","list","amortized"],
  "links": [
    {"to":"algorithms/time-complexity","kind":"builds_on","reason":"배열에서 a[i]는 O(1)이고 pop(0)은 O(N)이에요. 이 차이를 시간 복잡도로 읽을 줄 알아야 반복문 안에 무엇을 넣으면 안 되는지 판단할 수 있어요."},
    {"to":"algorithms/linked-list","kind":"contrasts","reason":"배열은 칸이 붙어 있어 i번째 찾기가 O(1)이고 가운데 넣기가 O(N)이에요. 연결 리스트는 화살표로만 이어져 있어서 정반대라, 둘을 나란히 보면 장단점이 어디서 오는지 보여요."},
    {"to":"algorithms/queue-deque","kind":"then","reason":"배열 앞에서 빼면 뒤 칸이 모두 당겨져 O(N)이에요. 그래서 앞에서 꺼내는 큐는 양끝이 O(1)인 덱(deque)으로 만들어요."},
    {"to":"python/builtin-collections","kind":"related","reason":"Python list가 바로 이 동적 배열이에요. 칸에는 값이 아니라 객체를 가리키는 참조가 들어 있다는 점까지 알면 list 연산의 비용이 정확히 읽혀요."},
    {"to":"cs/memory-hierarchy","kind":"related","reason":"배열은 칸이 메모리에 붙어 있어서 CPU 캐시가 이웃 칸을 함께 가져와요. 그래서 순서대로 훑는 반복이 흩어진 구조보다 빨라요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §10.1 Simple array-based data structures; §16.4 Dynamic tables","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Design and History FAQ — How are lists implemented in CPython?","url":"https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"TimeComplexity — Python Wiki","url":"https://wiki.python.org/moin/TimeComplexity","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

답은 맞는데 "시간 초과"가 뜨는 가장 흔한 이유가 뭘까요? 리스트의 느린 연산을 반복문 안에 넣은 거예요. 어떤 연산이 빠르고 느린지 표로 외우기보다, 리스트가 메모리에 **어떻게 놓여 있는지** 알면 표가 저절로 나와요.

## 이름부터 알고 가요

- **배열(Array)**: 같은 크기의 칸을 메모리에 한 줄로 붙여 둔 자료구조. i번째 칸의 주소는 "첫 칸 주소 + i × 칸 크기"로 바로 계산돼요.
- **동적 배열(Dynamic Array)**: 칸이 모자라면 더 큰 자리를 잡아 통째로 옮기는 배열. Python의 `list` 자료형이 이거예요.
- **길이(Length)와 용량(Capacity)**: 길이는 실제로 든 값의 개수, 용량은 미리 잡아 둔 칸 수예요. 용량은 길이보다 크거나 같아요.
- **분할 상환 분석(Amortized Analysis)**: 가끔 비싼 연산이 있어도, 여러 번에 걸쳐 평균 내면 한 번에 얼마인지 보는 분석. `append` 연산이 "분할 상환 O(1)"이에요.

극장 좌석에 비유해 볼게요. 일행이 나란히 앉아 있으면 "왼쪽에서 다섯 번째"를 바로 찾죠. 그런데 일행이 늘어 자리가 모자라면, 더 넓은 줄로 다 같이 옮겨 앉아야 해요.

## 한 칸씩 따라가 봐요

빈 리스트에 1, 2, 3, …을 차례로 넣어(`append`) 볼게요. 처음엔 길이 0, 용량 0이에요. 사건은 `append` 한 번, 상태는 (길이, 용량)이에요.

::: sketch
```json
{"caption": "빈 리스트에 1부터 9까지 append: 길이와 용량", "kind": "frames", "width": 760, "height": 280, "frames": [{"title": "처음", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "길이 0 · 용량 0 · 옮긴 값 누적 0개"}, {"id": "lc", "type": "text", "x": 24, "y": 220.0, "size": 18, "label": "지금 자리"}, {"id": "none", "type": "text", "x": 130, "y": 220.0, "size": 18, "tone": "mute", "label": "(아직 칸 없음)"}], "note": "빈 리스트예요. 길이도 0, 잡아 둔 칸(용량)도 0이에요.", "guess": {"ask": "append(1)을 하면 칸을 몇 개 잡을까요?", "choices": ["1", "2", "4", "8"], "answer": ["4"]}}, {"title": "append(1): 첫 자리", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "길이 1 · 용량 4 · 옮긴 값 누적 0개"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "red", "fill": "solid"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}], "note": "칸 **4개**짜리 자리를 한꺼번에 잡고 1을 써요. 나머지 3칸은 비워 둬요.", "remove": ["none"], "guess": {"ask": "append(2)에서 자리를 새로 잡을까요?", "choices": ["잡아요", "안 잡아요"], "answer": ["안 잡아요"]}}, {"title": "append(2~4): 쓰기만", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "길이 4 · 용량 4 · 옮긴 값 누적 0개"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "blue", "fill": "hachure"}], "note": "2, 3, 4를 빈칸에 쓰기만 해요. 다른 칸은 하나도 안 움직여요. 이제 **꽉 찼어요**.", "guess": {"ask": "append(5)를 하면 용량은 몇이 될까요?", "choices": ["5", "6", "8"], "answer": ["8"]}}, {"title": "append(5): 자리 옮기기", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "길이 5 · 용량 8 · 옮긴 값 누적 4개"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5", "tone": "red", "fill": "solid"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "lo", "type": "text", "x": 24, "y": 112.0, "size": 18, "tone": "mute", "label": "옛 자리"}, {"id": "o0", "type": "box", "x": 130, "y": 92, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "done"}, {"id": "o1", "type": "box", "x": 168, "y": 92, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "done"}, {"id": "o2", "type": "box", "x": 206, "y": 92, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "done"}, {"id": "o3", "type": "box", "x": 244, "y": 92, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "done"}, {"id": "mv", "type": "text", "x": 130, "y": 166.0, "size": 18, "tone": "red", "label": "↓ 값 4개를 새 자리로 복사"}], "note": "칸이 꽉 찼어요. 칸 **8개**짜리 새 자리를 잡고, 있던 값 4개를 모두 옮긴 뒤 5를 써요. ==이번 한 번만 비싸요==.", "guess": {"ask": "append(6)에서 자리를 새로 잡을까요?", "choices": ["잡아요", "안 잡아요"], "answer": ["안 잡아요"]}}, {"title": "append(6~8): 쓰기만", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "길이 8 · 용량 8 · 옮긴 값 누적 4개"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "label": "7", "tone": "blue", "fill": "hachure"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "label": "8", "tone": "blue", "fill": "hachure"}], "note": "6, 7, 8을 빈칸에 쓰기만 해요. 다른 칸은 하나도 안 움직여요. 이제 **꽉 찼어요**.", "remove": ["o0", "o1", "o2", "o3", "lo", "mv"], "guess": {"ask": "append(9)에서 옮길 값은 몇 개일까요?", "choices": ["4", "8", "9"], "answer": ["8"]}}, {"title": "append(9): 자리 옮기기", "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "길이 9 · 용량 16 · 옮긴 값 누적 12개"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 434, "y": 200, "w": 36, "h": 40, "size": 18, "label": "9", "tone": "red", "fill": "solid"}, {"id": "c9", "type": "box", "x": 472, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c10", "type": "box", "x": 510, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c11", "type": "box", "x": 548, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c12", "type": "box", "x": 586, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c13", "type": "box", "x": 624, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c14", "type": "box", "x": 662, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c15", "type": "box", "x": 700, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "lo", "type": "text", "x": 24, "y": 112.0, "size": 18, "tone": "mute", "label": "옛 자리"}, {"id": "o0", "type": "box", "x": 130, "y": 92, "w": 36, "h": 40, "size": 18, "label": "1", "tone": "done"}, {"id": "o1", "type": "box", "x": 168, "y": 92, "w": 36, "h": 40, "size": 18, "label": "2", "tone": "done"}, {"id": "o2", "type": "box", "x": 206, "y": 92, "w": 36, "h": 40, "size": 18, "label": "3", "tone": "done"}, {"id": "o3", "type": "box", "x": 244, "y": 92, "w": 36, "h": 40, "size": 18, "label": "4", "tone": "done"}, {"id": "o4", "type": "box", "x": 282, "y": 92, "w": 36, "h": 40, "size": 18, "label": "5", "tone": "done"}, {"id": "o5", "type": "box", "x": 320, "y": 92, "w": 36, "h": 40, "size": 18, "label": "6", "tone": "done"}, {"id": "o6", "type": "box", "x": 358, "y": 92, "w": 36, "h": 40, "size": 18, "label": "7", "tone": "done"}, {"id": "o7", "type": "box", "x": 396, "y": 92, "w": 36, "h": 40, "size": 18, "label": "8", "tone": "done"}, {"id": "mv", "type": "text", "x": 130, "y": 166.0, "size": 18, "tone": "red", "label": "↓ 값 8개를 새 자리로 복사"}], "note": "칸이 꽉 찼어요. 칸 **16개**짜리 새 자리를 잡고, 있던 값 8개를 모두 옮긴 뒤 9를 써요. ==이번 한 번만 비싸요==."}, {"title": "정리", "remove": ["o0", "o1", "o2", "o3", "o4", "o5", "o6", "o7", "lo", "mv"], "add": [{"id": "st", "type": "text", "x": 24, "y": 30, "size": 20, "label": "길이 9 · 용량 16 · 옮긴 값 누적 12개"}, {"id": "c0", "type": "box", "x": 130, "y": 200, "w": 36, "h": 40, "size": 18, "label": "1"}, {"id": "c1", "type": "box", "x": 168, "y": 200, "w": 36, "h": 40, "size": 18, "label": "2"}, {"id": "c2", "type": "box", "x": 206, "y": 200, "w": 36, "h": 40, "size": 18, "label": "3"}, {"id": "c3", "type": "box", "x": 244, "y": 200, "w": 36, "h": 40, "size": 18, "label": "4"}, {"id": "c4", "type": "box", "x": 282, "y": 200, "w": 36, "h": 40, "size": 18, "label": "5"}, {"id": "c5", "type": "box", "x": 320, "y": 200, "w": 36, "h": 40, "size": 18, "label": "6"}, {"id": "c6", "type": "box", "x": 358, "y": 200, "w": 36, "h": 40, "size": 18, "label": "7"}, {"id": "c7", "type": "box", "x": 396, "y": 200, "w": 36, "h": 40, "size": 18, "label": "8"}, {"id": "c8", "type": "box", "x": 434, "y": 200, "w": 36, "h": 40, "size": 18, "label": "9"}, {"id": "c9", "type": "box", "x": 472, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c10", "type": "box", "x": 510, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c11", "type": "box", "x": 548, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c12", "type": "box", "x": 586, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c13", "type": "box", "x": 624, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c14", "type": "box", "x": 662, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "c15", "type": "box", "x": 700, "y": 200, "w": 36, "h": 40, "size": 18, "tone": "gray"}, {"id": "sum", "type": "text", "x": 130, "y": 112.0, "size": 20, "tone": "blue", "label": "append 9번 · 옮긴 값 12개"}], "note": "append 9번에 옮긴 값은 12개, 한 번에 평균 1.3개예요. 용량을 비율로 늘리니 옮기기가 점점 드물어져서 ==분할 상환 O(1)==이에요."}]}
```
:::

아래 줄이 지금 쓰는 자리, 위 줄은 옮기기 직전의 옛 자리예요. 회색 빈칸은 잡아 두었지만 아직 비어 있는 칸, 빨간 칸은 이번에 옮기거나 쓴 값이에요. 위쪽 글자가 (길이, 용량)과 지금까지 옮긴 값의 수예요.

리스트가 차지하는 바이트 수로 같은 일을 확인할 수 있어요. 칸 하나는 8바이트(참조 하나)예요.

```python
import sys

a = []
prev = sys.getsizeof(a)
print(f"len 0: {prev}바이트")
for i in range(1, 18):
    a.append(i)
    size = sys.getsizeof(a)
    if size != prev:                       # 자리를 새로 잡은 순간만 출력해요
        slots = (size - sys.getsizeof([])) // 8
        print(f"len {i:>2}: {size}바이트 → 칸 {slots}개 확보")
        prev = size

b, grows, copied = [], 0, 0
prev = sys.getsizeof(b)
for i in range(1_000_000):
    b.append(i)
    if sys.getsizeof(b) != prev:           # 자리를 새로 잡을 때마다
        grows += 1
        copied += len(b) - 1               # 그때까지 있던 값을 모두 옮긴다고 쳐요
        prev = sys.getsizeof(b)
print(f"append 100만 번: 새 자리 {grows}번, 옮긴 값 {copied:,}개")
```

실행 결과

```text
len 0: 56바이트
len  1: 88바이트 → 칸 4개 확보
len  5: 120바이트 → 칸 8개 확보
len  9: 184바이트 → 칸 16개 확보
len 17: 248바이트 → 칸 24개 확보
append 100만 번: 새 자리 86번, 옮긴 값 8,445,096개
```

100만 번 넣는 동안 자리를 새로 잡은 건 86번뿐이에요. 옮긴 값을 다 더해도 한 번에 평균 8개 남짓이라, N이 커져도 늘지 않아요. 이 기계의 CPython 3.9는 큰 리스트를 늘릴 때마다 용량을 약 1.125배로 잡았어요.

## 왜 이렇게 돼요?

1. **a[i]는 O(1)이에요.** 주소를 곱셈 하나로 계산하니 칸이 백만 개여도 한 번에 가요.
2. **끝에서 넣고 빼기(append, pop())는 분할 상환 O(1)이에요.** 끝에서는 다른 칸을 건드리지 않아요. 옮기기는 용량을 일정 비율로 늘릴 때만 일어나서, 옮긴 값의 합이 전체 원소 수의 상수배에 그쳐요.
3. **앞에서 넣고 빼기(pop(0), insert(0, x))는 O(N)이에요.** 칸이 붙어 있어야 하니 맨 앞을 빼면 뒤의 N−1칸이 한 칸씩 당겨지고, 앞에 끼우면 모두 밀려요. 가운데의 `del a[i]`, `insert(i, x)` 연산도 그 뒤를 모두 옮겨요.
4. **값으로 찾기(x in a, index, count, min, max)는 O(N)이에요.** 배열은 어떤 값이 어느 칸에 있는지 모르니 처음부터 훑어야 해요.

## 이럴 땐 조심해요

- **반복문 안의 O(N)**: N번 도는 반복문에서 `pop(0)` 호출이나 `x in a` 검사를 쓰면 O(N²)이에요. N = 10만이면 약 100억 번이죠. 큐는 deque로, 반복해서 찾는 건 set으로 바꿔요.
- **슬라이싱은 복사예요**: `a[i:j]` 표현은 구간 길이만큼 새 리스트를 만들어요. 재귀에 `a[1:]` 조각을 넘기면 호출마다 O(N)씩 쌓여요. 인덱스만 넘겨요.
- **늘리는 비율이 상수배여야 해요**: 용량을 "1칸씩" 늘리면 append마다 옮겨서 전체가 O(N²)이 돼요. 비율로 늘려야 분할 상환 O(1)이 나와요.
- **그림은 교과서 모델이에요**: CPython은 메모리를 다시 잡을 때 realloc을 써서, 바로 뒤가 비어 있으면 옮기지 않고 그 자리에서 늘리기도 해요. 옮기든 안 옮기든 분할 상환 O(1)은 같아요.
- **`[[0] * m] * n` 함정**: 같은 줄 객체를 n번 가리켜서, 한 칸을 바꾸면 모든 줄이 바뀌어요.
- **빈 리스트에서 꺼내기**: `[].pop()` 호출은 IndexError로 멈춰요. 꺼내기 전에 비었는지 확인해요.

::: fold
**JavaScript를 안다면**

JavaScript 배열도 동적 배열이라, 빠르고 느린 연산이 Python과 같아요.

| JavaScript | Python | 비용 |
|---|---|---|
| `a.push(x)` | `a.append(x)` | 분할 상환 O(1) |
| `a.shift()` | `a.pop(0)` | O(N), 큐는 deque로 |
| `a.includes(x)` | `x in a` | O(N) |
| `a.at(-1)` | `a[-1]` | O(1), 음수는 뒤에서부터 |
| `a.indexOf(x)` | `a.index(x)` | O(N), 없으면 JS는 −1, Python은 ValueError |

다른 점은 빈 배열에서 꺼낼 때예요. JavaScript `pop()` 메서드는 `undefined` 값을 조용히 돌려주지만, Python은 IndexError로 멈춰요.
:::

## 스스로 확인해 봐요

::: check
리스트 A, B가 각각 10만 개예요. 아래 코드가 느린 이유와 고치는 법은 무엇일까요?

```python
count = 0
for x in B:
    if x in A:
        count += 1
```

`x in A` 검사는 리스트를 처음부터 훑는 O(N)이고, 그게 10만 번 반복돼 약 100억 번이에요. 반복문 앞에서 `SA = set(A)` 집합을 한 번 만들고 그 집합에 물으면 전체가 약 10만 번으로 줄어요.
:::

::: check
append가 가끔 리스트 전체를 옮기는데도 왜 O(1)이라고 할까요? 내 말로 설명해 보세요.

용량을 일정 비율로 늘려서 옮기는 일이 점점 드물어지기 때문이에요. N번 append하는 동안 옮긴 값의 합이 N의 상수배라서, 한 번에 평균 상수 시간이에요.
:::

::: check
안 보고 다시 그려 보기: 용량이 4에서 시작해 꽉 차면 2배로 늘리는 배열에 값 9개를 넣어요. 옮긴 값은 모두 몇 개일까요?

4칸이 차고 다섯 번째에서 4개를 옮기고(용량 8), 아홉 번째에서 8개를 옮겨요(용량 16). 모두 12개예요.
:::
