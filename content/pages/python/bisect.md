---
{
  "title": "bisect",
  "titleEn": "bisect",
  "summary": "정렬된 리스트에서 x가 들어갈 자리를 반씩 줄여 O(log N)에 찾아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["binary-search","bisect","sorted"],
  "links": [
    {"to":"algorithms/binary-search","kind":"builds_on","reason":"bisect_left는 '왼쪽은 모두 x보다 작고 오른쪽은 모두 x 이상'인 경계를 구간을 반씩 줄여 찾는 이분 탐색 그 자체예요. 반을 버려도 되는 이유는 이분 탐색 문서에서 먼저 봐요."},
    {"to":"python/sorting-key","kind":"builds_on","reason":"bisect가 반을 버려도 되는 근거는 '정렬돼 있다'는 사실 하나예요. 그래서 정렬과 key로 먼저 줄을 세우거나 insort로 정렬 상태를 지켜야 답이 맞아요."},
    {"to":"algorithms/parametric-search","kind":"then","reason":"매개 변수 탐색은 리스트 대신 '조건이 처음 참이 되는 값'을 같은 lo, hi 반 줄이기로 찾아요. bisect의 경계 찾기를 답의 범위로 옮긴 거예요."},
    {"to":"algorithms/classic-dp","kind":"related","reason":"가장 긴 증가 부분 수열(LIS)을 O(N log N)에 구할 때, 길이별 가장 작은 끝값 목록에서 bisect_left로 바꿀 칸을 찾아요. 고전 DP 문서에서 그 문제를 다뤄요."},
    {"to":"python/heapq","kind":"contrasts","reason":"heapq는 최솟값 하나만 빨리 주고, 정렬 리스트와 bisect는 '몇 번째인가, 몇 개인가'에 빨리 답해요. 대신 insort로 넣는 건 O(N)이라 넣기가 잦으면 힙이 나아요."}
  ],
  "sources": [
    {"title":"bisect — Array bisection algorithm","url":"https://docs.python.org/3/library/bisect.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"CPython 3.9 source, Lib/bisect.py","url":"https://github.com/python/cpython/blob/3.9/Lib/bisect.py","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

정렬된 점수 목록에 "70점 미만은 몇 명이에요?", "이 점수는 몇 번 나왔어요?" 같은 질문이 10만 개 들어온다면 어떻게 할까요? 점수가 N개일 때 질문마다 처음부터 세면 한 번에 N번, 전부 N × 10만 번이에요.

목록이 정렬돼 있으면 가운데 하나만 보고 **절반을 통째로 버릴 수 있어요**. 그러면 점수가 100만 개여도 질문 하나가 20번쯤 보고 끝나요. `bisect` 모듈은 이 이분 탐색을 경계 실수 없이 한 줄로 해 줘요.

## 이름부터 알고 가요

- **이분 탐색(binary search)**: 정렬된 구간의 가운데를 보고 절반을 버리기를 되풀이하는 찾기 방법이에요.
- **빅오(Big-O)**: 원소 수 N이 늘 때 일이 얼마나 느는지 적는 표기예요. O(N)은 N에 비례하고, O(log N)은 N을 반씩 나눠 1이 될 때까지의 횟수(100만이면 약 20)에 비례해요.
- **`bisect_left(a, x)` 함수**: 정렬된 리스트 a에 x를 넣어도 정렬이 유지되는 **가장 왼쪽** 자리를 줘요. 그 값은 "x보다 작은 원소의 개수"와 같아요.
- **`bisect_right(a, x)` 함수**: 가장 **오른쪽** 자리를 줘요. "x 이하인 원소의 개수"와 같아요. `bisect` 함수는 이 함수의 다른 이름이에요.
- **`insort(a, x)` 함수**: 그 자리에 x를 실제로 끼워 넣어요.
- **불변식(invariant)**: 반복하는 내내 참으로 지켜지는 조건이에요. 여기서는 "lo 왼쪽은 모두 x보다 작고, hi부터는 모두 x 이상"이에요.

비유하면 사전에서 단어를 찾을 때 가운데를 펼쳐 보고 앞뒤 절반을 덮는 것과 같아요. 사전이 가나다순이 아니라면 이 방법은 통하지 않죠.

## 한 칸씩 따라가 봐요

리스트(`a = [1, 3, 3, 5, 8]`)에 3을 넣을 가장 왼쪽 자리를 찾아요. 처음엔 아무것도 모르니 lo = 0, hi = 5예요. 규칙은 하나예요. **가운데 값이 x보다 작으면 왼쪽 반을 버리고(lo = mid + 1), 아니면 오른쪽 반을 버려요(hi = mid).** lo와 hi가 만나면 끝이에요.

::: sketch
```json
{"caption": "정렬된 리스트에서 bisect_left가 3을 넣을 자리를 좁혀 가는 모습", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "bisect_left(a, 3)", "tone": "mute", "size": 22}, {"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "i0", "type": "text", "x": 107, "y": 102, "label": "0", "tone": "mute", "size": 18}, {"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "i1", "type": "text", "x": 187, "y": 102, "label": "1", "tone": "mute", "size": 18}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "i2", "type": "text", "x": 267, "y": 102, "label": "2", "tone": "mute", "size": 18}, {"id": "c3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "ink", "size": 24}, {"id": "i3", "type": "text", "x": 347, "y": 102, "label": "3", "tone": "mute", "size": 18}, {"id": "c4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "ink", "size": 24}, {"id": "i4", "type": "text", "x": 427, "y": 102, "label": "4", "tone": "mute", "size": 18}, {"id": "ghost", "type": "box", "x": 480, "y": 120, "w": 64, "h": 56, "tone": "mute"}, {"id": "i5", "type": "text", "x": 507, "y": 102, "label": "5", "tone": "mute", "size": 18}, {"id": "plo", "type": "text", "x": 88, "y": 206, "label": "▲ lo", "tone": "red", "size": 20}, {"id": "phi", "type": "text", "x": 488, "y": 206, "label": "▲ hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "넣을 자리 후보: 0~5번", "tone": "mute", "size": 20}], "note": "정렬된 리스트(`a`)에 3을 넣을 ==가장 왼쪽 자리==를 찾아요. 리스트 끝 다음(5번)도 자리 후보예요. 처음엔 lo = 0, hi = 5라서 0~5번이 모두 후보예요.", "guess": {"ask": "처음 볼 가운데 칸 mid는 몇 번일까요?", "choices": ["1번", "2번", "3번"], "answer": ["2번"]}}, {"title": "mid = 2", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "bisect_left(a, 3)", "tone": "red", "size": 22}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "red", "size": 24}, {"id": "c3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "mute", "size": 24}, {"id": "c4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "mute", "size": 24}, {"id": "phi", "type": "text", "x": 248, "y": 206, "label": "▲ hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "mid = (0 + 5) // 2 = 2", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "a[2] = 3 ≥ 3  →  hi = mid", "tone": "red", "size": 20}], "note": "가운데 칸(**2번**) 값은 3이에요. '3보다 작다'가 아니니까 답은 2번이거나 그 왼쪽이에요. 오른쪽 반을 버려요: ==hi = 2==.", "guess": {"ask": "다음 가운데 칸 mid는?", "choices": ["0번", "1번"], "answer": ["1번"]}}, {"title": "mid = 1", "add": [{"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "red", "size": 24}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "mute", "size": 24}, {"id": "phi", "type": "text", "x": 168, "y": 206, "label": "▲ hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "mid = (0 + 2) // 2 = 1", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "a[1] = 3 ≥ 3  →  hi = mid", "tone": "red", "size": 20}], "note": "가운데 칸(**1번**) 값도 3이라 또 오른쪽을 버려요: ==hi = 1==. 흐린 칸은 '3 이상'으로 확인된 칸이에요."}, {"title": "mid = 0", "remove": ["phi"], "add": [{"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "red", "size": 24}, {"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "mute", "size": 24}, {"id": "plo", "type": "text", "x": 156, "y": 206, "label": "▲ lo = hi", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "mid = (0 + 1) // 2 = 0", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "a[0] = 1 < 3  →  lo = mid + 1", "tone": "red", "size": 20}], "note": "가운데 칸(**0번**) 값은 1이고 3보다 작아요. 그러면 0번까지는 다 3보다 작으니 왼쪽을 버려요: ==lo = 1==.", "guess": {"ask": "bisect_left(a, 3)의 답은?", "choices": ["0", "1", "2"], "answer": ["1"]}}, {"title": "답: 1", "remove": ["go"], "add": [{"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "blue", "size": 24, "fill": "hachure"}, {"id": "bar", "type": "line", "x": 152, "y": 114, "x2": 152, "y2": 182, "tone": "red"}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "답 1: 3보다 작은 원소가 1개", "tone": "red", "size": 22}], "note": "lo와 hi가 만났어요. 답은 **1번 자리**예요. 파란 칸은 모두 3보다 작고, 흐린 칸은 모두 3 이상이에요. 그 사이 ==경계==가 답이에요. 아직 모르는 칸(hi - lo)이 5 → 2 → 1 → 0개로 줄었어요.", "guess": {"ask": "bisect_right(a, 3)의 답은?", "choices": ["2", "3", "4"], "answer": ["3"]}}, {"title": "bisect_right", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "bisect_left(a, 3) = 1,  bisect_right(a, 3) = 3", "tone": "red", "size": 20}, {"id": "c0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "c1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "yellow", "size": 24, "fill": "hachure"}, {"id": "c2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "yellow", "size": 24, "fill": "hachure"}, {"id": "c3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "ink", "size": 24}, {"id": "c4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "ink", "size": 24}, {"id": "bar2", "type": "line", "x": 312, "y": 114, "x2": 312, "y2": 182, "tone": "red"}, {"id": "plo", "type": "text", "x": 140, "y": 206, "label": "▲ left", "tone": "red", "size": 20}, {"id": "phi", "type": "text", "x": 300, "y": 206, "label": "▲ right", "tone": "red", "size": 20}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "3의 개수 = 3 - 1 = 2", "tone": "red", "size": 22}], "note": "bisect_right 함수는 같은 값의 ==오른쪽 끝== 경계(**3**)를 줘요. 두 경계 사이가 바로 3들이라서, 빼면 3의 개수(**2**)가 나와요.", "guess": {"ask": "insort(a, 4)를 하면 4는 몇 번 칸에 들어갈까요?", "choices": ["2번", "3번", "4번"], "answer": ["3번"]}}, {"title": "insort(a, 4)", "remove": ["c0", "c1", "c2", "c3", "c4", "ghost", "bar", "bar2", "plo", "phi"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "insort(a, 4)", "tone": "red", "size": 22}, {"id": "n0", "type": "box", "x": 80, "y": 120, "w": 64, "h": 56, "label": "1", "tone": "ink", "size": 24}, {"id": "n1", "type": "box", "x": 160, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "n2", "type": "box", "x": 240, "y": 120, "w": 64, "h": 56, "label": "3", "tone": "ink", "size": 24}, {"id": "n3", "type": "box", "x": 320, "y": 120, "w": 64, "h": 56, "label": "4", "tone": "red", "size": 24}, {"id": "n4", "type": "box", "x": 400, "y": 120, "w": 64, "h": 56, "label": "5", "tone": "mute", "size": 24}, {"id": "sh4", "type": "arrow", "x": 358, "y": 198, "x2": 426, "y2": 198, "tone": "mute"}, {"id": "n5", "type": "box", "x": 480, "y": 120, "w": 64, "h": 56, "label": "8", "tone": "mute", "size": 24}, {"id": "sh5", "type": "arrow", "x": 438, "y": 198, "x2": 506, "y2": 198, "tone": "mute"}, {"id": "why", "type": "text", "x": 24, "y": 262, "label": "자리 찾기: bisect_right(a, 4) = 3", "tone": "mute", "size": 20}, {"id": "go", "type": "text", "x": 24, "y": 300, "label": "끼우기: 뒤 칸을 한 칸씩 밀어요 (O(N))", "tone": "red", "size": 20}], "note": "insort 함수는 자리를 찾아 실제로 끼워요. 4는 3번 칸에 들어가고, 뒤의 5와 8이 한 칸씩 밀려요. 자리 찾기는 빠르지만 ==밀기는 O(N)==이에요."}]}
```
:::

빨간 칸이 이번에 본 가운데 칸이에요. 파란 칸은 "x보다 작다"로, 흐린 칸은 "x 이상"으로 확인된 칸이에요. 빨간 세로선이 x를 넣을 자리예요.

```python
from bisect import bisect_left, bisect_right, insort

def trace_left(a, x):                    # bisect_left와 같은 반복
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid
        print(f"mid={mid} a[mid]={a[mid]} → lo={lo} hi={hi}")
    return lo

a = [1, 3, 3, 5, 8]
print("답", trace_left(a, 3), bisect_left(a, 3), bisect_right(a, 3))
print("3의 개수", bisect_right(a, 3) - bisect_left(a, 3))
print("2 이상 5 이하", bisect_right(a, 5) - bisect_left(a, 2))
print(bisect_left(a, 0), bisect_left(a, 9))
insort(a, 4)
print(a)
```

실행 결과

```text
mid=2 a[mid]=3 → lo=0 hi=2
mid=1 a[mid]=3 → lo=0 hi=1
mid=0 a[mid]=1 → lo=1 hi=1
답 1 1 3
3의 개수 2
2 이상 5 이하 3
0 5
[1, 3, 3, 4, 5, 8]
```

## 왜 이렇게 돼요?

1. 반복마다 불변식이 지켜져요. 가운데 값이 x보다 작으면, 정렬돼 있으니 mid까지는 모두 x보다 작아요. 그래서 lo를 mid + 1로 옮겨도 돼요. 아니면 mid부터는 모두 x 이상이니 hi를 mid로 옮겨요.
2. 후보 구간이 매번 절반 이하로 줄어서, 약 log₂N번이면 lo와 hi가 만나요. 그 만난 곳이 곧 경계예요. 100만 개여도 약 20번이에요.
3. "x보다 작은 개수"(left)와 "x 이하인 개수"(right)를 알면 둘의 차이가 x의 개수예요. 같은 식으로 `bisect_right(a, hi) - bisect_left(a, lo)` 식이 구간 [lo, hi]에 든 개수예요.

## 이럴 땐 조심해요

- **정렬돼 있지 않으면 틀린 답을 조용히 줘요.** 오류도 나지 않아요.
- **insort 함수는 O(N)이에요.** 자리 찾기는 빠르지만, 끼울 때 뒤 칸을 밀어야 해요. 공식 문서도 같은 말을 해요.
- **`key=` 인자는 Python 3.10부터** 생겼어요. 3.9에서는 TypeError가 나서, 기준값 목록을 따로 만들어 그 목록에서 찾아요. 3.10 이상에서도 key는 리스트 원소에만 적용되고, 찾는 값 x에는 적용되지 않아요(공식 문서). 3.12에서 같은 호출이 1을 돌려주는 걸 확인했어요.
- **내림차순 리스트**에는 그대로 못 써요. 부호를 바꾼 리스트에서 찾아요.

```python
from bisect import bisect_left
print(bisect_left([5, 1, 4], 4))       # 정렬 안 된 리스트: 틀린 답을 조용히 줘요
people = [("lee", 25), ("kim", 30), ("park", 41)]
ages = [p[1] for p in people]          # 3.9: 기준값 목록을 따로 만들어요
print(bisect_left(ages, 30))
try:
    bisect_left(people, 30, key=lambda p: p[1])
except TypeError as e:
    print("TypeError:", e)             # key 인자는 3.10부터
tails = []                             # 길이별 가장 작은 끝값
for x in [3, 1, 4, 1, 5, 9, 2, 6]:
    i = bisect_left(tails, x)
    if i == len(tails):
        tails.append(x)
    else:
        tails[i] = x
print("LIS 길이", len(tails), tails)
```

실행 결과

```text
2
1
TypeError: 'key' is an invalid keyword argument for bisect_left()
LIS 길이 4 [1, 2, 5, 6]
```

첫 줄의 2는 틀린 답이에요. 4보다 작은 값은 1 하나뿐이에요. 마지막 부분은 가장 긴 증가 부분 수열(Longest Increasing Subsequence, LIS)의 길이를 구하는 풀이예요. 목록(`tails`)은 늘 정렬돼 있어서 bisect를 쓸 수 있어요. 다만 끝난 뒤의 목록은 **길이만** 맞고 실제 부분 수열은 아닐 수 있어요. 결과의 2는 원래 5보다 뒤에 있었거든요.

::: fold
**JavaScript를 안다면**

JavaScript에는 bisect가 없어서 위의 `trace_left` 반복을 직접 써요. `indexOf`, `findIndex` 메서드는 앞에서부터 훑는 O(N)이에요. 가운데를 `(lo + hi) >> 1` 식으로 구하면 값을 32비트 정수로 바꿔서, 합이 2³¹(약 21억)에 닿으면 음수가 돼요. Python의 `//` 연산은 정수 크기 제한이 없어요.
:::

## 스스로 확인해 봐요

::: check
정렬된 리스트 a에 x가 있는지 O(log N)에 확인하는 식을 써 보세요.

`i = bisect_left(a, x)` 줄 뒤에 `i < len(a) and a[i] == x` 식을 써요. bisect_left는 x 이상인 첫 칸을 가리키니까, 그 칸이 x면 있는 거예요. 끝을 넘었는지 먼저 봐야 IndexError가 안 나요.
:::

::: check
리스트(`a = [1, 3, 3, 5, 8]`)에서 `bisect_right(a, 3)` 호출이 3을 돌려주는 이유를 "x 이하인 원소의 개수"로 설명해 보세요.

3 이하인 원소는 1, 3, 3 세 개예요. 그래서 3을 넣어도 정렬이 유지되는 가장 오른쪽 자리는 3번 칸, 곧 5 앞이에요.
:::

::: check
안 보고 다시 해 보기: `bisect_left([2, 4, 4, 4, 7], 4)` 호출의 lo, hi 변화를 표로 적어 보세요.

처음 lo=0, hi=5예요. mid=2(값 4)라서 hi=2, mid=1(값 4)라서 hi=1, mid=0(값 2)라서 lo=1이 돼요. lo와 hi가 만나서 답은 1이에요.
:::
