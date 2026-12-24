---
{
  "title": "이분 탐색",
  "titleEn": "Binary Search · Lower Bound",
  "summary": "정렬된 목록의 가운데를 보고 절반을 버리기를 되풀이해서 빨리 찾는 방법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["binary-search","bisect","sorted"],
  "links": [
    {"to":"algorithms/time-complexity","kind":"builds_on","reason":"후보가 한 번에 절반씩 줄어서 '반으로 몇 번 자르면 1이 되나', 곧 log₂N번에 끝나요. 이게 O(log N)의 뜻이에요."},
    {"to":"algorithms/parametric-search","kind":"then","reason":"목록 대신 '답이 x면 되나?'의 참·거짓이 x를 따라 한 번만 바뀌면, 같은 lo·hi 좁히기로 답 자체를 찾아요."},
    {"to":"algorithms/hash-table","kind":"contrasts","reason":"있나 없나만 물으면 집합이 평균 O(1)로 더 빨라요. 이분 탐색은 '어디에 들어가나, 몇 개인가, x 이상 중 가장 작은 것' 같은 순서 질문에 답해요."},
    {"to":"python/bisect","kind":"related","reason":"bisect_left와 bisect_right가 이 페이지의 하한·상한 위치를 C로 구현한 것이라, 직접 짜지 않고 경계 규칙만 고르면 돼요."},
    {"to":"algorithms/boj-2805","kind":"applies","reason":"높이 H로 자를 때 나무가 M 이상 나오는지가 H를 따라 한 번만 바뀌어서, 높이 0~10억을 약 30번 확인으로 좁혀요."}
  ],
  "sources": [
    {"title":"bisect — Array bisection algorithm","url":"https://docs.python.org/3/library/bisect.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Competitive Programmer's Handbook, §3.3 Binary search","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"},
    {"title":"The Art of Computer Programming, Vol. 3, §6.2.1 Searching an Ordered Table","publisher":"Addison-Wesley","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

친구가 1부터 16 사이 숫자 하나를 생각했어요. 몇 번 물어야 맞힐 수 있을까요? "1이야? 2야?" 하고 하나씩 물으면 최악엔 16번이에요. "8보다 커?"처럼 가운데를 물으면 답이 무엇이든 후보가 절반으로 줄어요. 16 → 8 → 4 → 2 → 1, 네 번이면 하나만 남아요.

정렬된 목록에서도 비슷한 질문이 자주 나와요. 이 값은 어디 있나요? 어떤 값 이상인 첫 칸은 어디죠? 이 값은 몇 개 있나요? 100만 칸을 앞에서부터 보면 최대 100만 번이지만, 반씩 버리면 20번이에요. 이런 질문이 10만 개라면 1,000억 번과 200만 번의 차이가 돼요.

## 이름부터 알고 가요

- **이분 탐색(Binary Search)**: 정렬된 범위의 가운데 값을 보고, 답이 있을 수 없는 절반을 버리기를 되풀이하는 방법.
- **정렬(sorted)**: 값이 작은 것부터 큰 것 순서로 놓인 상태. 이분 탐색은 이게 없으면 쓸 수 없어요.
- **lo, hi**: 아직 답일 수 있는 칸 범위의 왼쪽 끝(low)과 오른쪽 끝(high).
- **가운데(mid)**: 왼쪽 끝과 오른쪽 끝 사이 한가운데 칸. 두 칸 번호를 더해 2로 나눈 몫이에요.
- **불변식(Invariant)**: 되풀이하는 동안 늘 참으로 지키는 약속. 이 약속 덕분에 답을 놓치지 않아요.
- **하한 위치(Lower Bound)**: 어떤 값 이상이 처음 나오는 칸. Python에서는 `bisect_left` 함수가 알려 줘요.
- **상한 위치(Upper Bound)**: 어떤 값보다 큰 값이 처음 나오는 칸. Python에서는 `bisect_right` 함수예요.
- **로그(log₂N)**: 어떤 수(N)를 반으로 몇 번 잘라야 1이 되는지. 16이면 4, 100만이면 약 20이에요.
- **빅오 표기(Big-O)**: O(…)처럼 써서, 입력이 커질 때 걸리는 시간이 어떻게 늘어나는지 나타내요. O(log N)은 칸 수(N)가 두 배가 돼도 한 번만 더 늘어난다는 뜻이에요.

종이 사전에서 단어를 찾을 때를 떠올려 보세요. 한가운데를 펼쳐 보고 "더 뒤에 있네" 하면 앞 절반은 다시 안 보죠. 이분 탐색이 딱 그 방법이에요.

## 처음엔 이렇게 생겼어요

정렬된 목록 하나예요. 칸 번호는 0부터 세요.

| 칸 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| 값 | 1 | 3 | 3 | 3 | 7 | 9 | 12 | 15 |

두 가지를 물어볼게요.

1. 값 7은 몇 번 칸에 있나요?
2. 3 이상이 처음 나오는 칸은 몇 번인가요? 3이 여러 개라서 "아무 3"이 아니라 가장 왼쪽 3을 찾아야 해요.

아직 아무것도 안 봤으니 모든 칸이 후보예요.

## 한 칸씩 따라가 봐요

첫 질문부터요. 규칙은 이래요. **가운데 칸을 보고, 찾는 값과 같으면 끝이에요. 가운데 값이 더 작으면 왼쪽 끝을 가운데 바로 오른쪽으로, 더 크면 오른쪽 끝을 가운데 바로 왼쪽으로 옮겨요.** 가운데 칸은 이미 봤으니 후보에서 빠져요.

::: sketch
```json
{"caption": "정렬된 8칸에서 값 7 찾기", "kind": "array", "algorithm": "binary-search", "values": [1, 3, 3, 3, 7, 9, 12, 15], "target": 7}
```
:::

빨간 mid 표시가 지금 보는 가운데 칸, 파란 lo·hi 표시가 후보 범위의 양 끝이에요. 연한 회색 칸은 버린 칸이에요. 목록과 찾는 값을 바꿔 다시 돌려 보세요.

이제 두 번째 질문이에요. 그림 1에서 찾는 값을 3으로 바꾸면 첫 가운데인 3번 칸에서 바로 "찾았어요"로 끝나요. 그런데 1번, 2번 칸에도 3이 있죠. 가장 왼쪽을 찾으려면 규칙을 조금 바꿔야 해요.

- 오른쪽 끝(hi)의 처음 값은 끝 다음 자리인 8이에요. 3 이상이 하나도 없으면 "끝 다음"을 돌려주려고요.
- **가운데 값이 3보다 작으면 왼쪽 끝을 가운데 바로 오른쪽(mid + 1)으로, 아니면 오른쪽 끝을 가운데(mid)로 옮겨요.** 3 이상인 가운데 칸은 답일 수도 있어서 버리지 않아요.
- 두 끝이 같아지면 멈춰요. 그 칸이 답이에요.

::: sketch
```json
{"caption": "같은 값이 여러 개일 때: 3 이상이 처음 나오는 칸 찾기(하한 위치)", "kind": "frames", "width": 480, "height": 230, "frames": [{"title": "처음", "add": [{"id": "head", "type": "text", "x": 20, "y": 28, "label": "3 이상이 처음 나오는 칸 찾기", "size": 20}, {"id": "c0", "type": "box", "x": 17, "y": 84, "w": 46, "h": 52, "label": "1", "size": 24}, {"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "c2", "type": "box", "x": 117, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "c3", "type": "box", "x": 167, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "c4", "type": "box", "x": 217, "y": 84, "w": 46, "h": 52, "label": "7", "size": 24}, {"id": "c5", "type": "box", "x": 267, "y": 84, "w": 46, "h": 52, "label": "9", "size": 24}, {"id": "c6", "type": "box", "x": 317, "y": 84, "w": 46, "h": 52, "label": "12", "size": 24}, {"id": "c7", "type": "box", "x": 367, "y": 84, "w": 46, "h": 52, "label": "15", "size": 24}, {"id": "c8", "type": "box", "x": 417, "y": 84, "w": 46, "h": 52, "label": "끝", "size": 18}, {"id": "ix0", "type": "text", "x": 35, "y": 154, "label": "0", "size": 18, "tone": "mute"}, {"id": "ix1", "type": "text", "x": 85, "y": 154, "label": "1", "size": 18, "tone": "mute"}, {"id": "ix2", "type": "text", "x": 135, "y": 154, "label": "2", "size": 18, "tone": "mute"}, {"id": "ix3", "type": "text", "x": 185, "y": 154, "label": "3", "size": 18, "tone": "mute"}, {"id": "ix4", "type": "text", "x": 235, "y": 154, "label": "4", "size": 18, "tone": "mute"}, {"id": "ix5", "type": "text", "x": 285, "y": 154, "label": "5", "size": 18, "tone": "mute"}, {"id": "ix6", "type": "text", "x": 335, "y": 154, "label": "6", "size": 18, "tone": "mute"}, {"id": "ix7", "type": "text", "x": 385, "y": 154, "label": "7", "size": 18, "tone": "mute"}, {"id": "ix8", "type": "text", "x": 435, "y": 154, "label": "8", "size": 18, "tone": "mute"}, {"id": "plo0", "type": "text", "x": 30, "y": 190, "label": "lo", "size": 20, "tone": "blue"}, {"id": "phi8", "type": "text", "x": 430, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "3 이상인 값이 ==처음 나오는 칸==을 찾아요. 3 이상이 하나도 없을 수도 있으니 끝 다음 자리(**8번**)까지 후보에 넣어요.", "guess": {"ask": "다음 가운데는 4번 칸(7)이에요. 어떻게 될까요?", "choices": ["lo → 5", "hi → 4", "hi → 3"], "answer": ["hi → 4"]}}, {"title": "mid = 4", "add": [{"id": "c4", "type": "box", "x": 217, "y": 84, "w": 46, "h": 52, "label": "7", "size": 24, "tone": "red"}, {"id": "c5", "type": "box", "x": 267, "y": 84, "w": 46, "h": 52, "label": "9", "size": 24, "tone": "done"}, {"id": "c6", "type": "box", "x": 317, "y": 84, "w": 46, "h": 52, "label": "12", "size": 24, "tone": "done"}, {"id": "c7", "type": "box", "x": 367, "y": 84, "w": 46, "h": 52, "label": "15", "size": 24, "tone": "done"}, {"id": "c8", "type": "box", "x": 417, "y": 84, "w": 46, "h": 52, "label": "끝", "size": 18, "tone": "done"}, {"id": "m4", "type": "text", "x": 222, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "phi4", "type": "text", "x": 230, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "가운데 **4번 칸(7)**은 3 이상이에요. 이 칸이 답일 수도 있으니 남기고, ==hi 자리를 4로== 옮겨 오른쪽만 버려요.", "remove": ["phi8"], "guess": {"ask": "다음 가운데는 2번 칸(3)이에요. 어떻게 될까요?", "choices": ["lo → 3", "hi → 2", "hi → 1", "여기서 멈춰요"], "answer": ["hi → 2"]}}, {"title": "mid = 2", "add": [{"id": "c2", "type": "box", "x": 117, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "red"}, {"id": "c3", "type": "box", "x": 167, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "done"}, {"id": "c4", "type": "box", "x": 217, "y": 84, "w": 46, "h": 52, "label": "7", "size": 24, "tone": "done"}, {"id": "m2", "type": "text", "x": 122, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "phi2", "type": "text", "x": 130, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "가운데 **2번 칸(3)**은 3 이상이에요. 찾았지만 멈추지 않아요. 왼쪽에 더 있을 수 있으니까요. 이 칸이 답일 수도 있으니 남기고, ==hi 자리를 2로== 옮겨 오른쪽만 버려요.", "remove": ["phi4", "m4"], "guess": {"ask": "다음 가운데는 1번 칸(3)이에요. 어떻게 될까요?", "choices": ["lo → 2", "hi → 1", "hi → 0", "여기서 멈춰요"], "answer": ["hi → 1"]}}, {"title": "mid = 1", "add": [{"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "red"}, {"id": "c2", "type": "box", "x": 117, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "done"}, {"id": "m1", "type": "text", "x": 72, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "phi1", "type": "text", "x": 80, "y": 190, "label": "hi", "size": 20, "tone": "blue"}], "note": "가운데 **1번 칸(3)**은 3 이상이에요. 이 칸이 답일 수도 있으니 남기고, ==hi 자리를 1로== 옮겨 오른쪽만 버려요.", "remove": ["phi2", "m2"], "guess": {"ask": "다음 가운데는 0번 칸(1)이에요. 어떻게 될까요?", "choices": ["lo → 1", "hi → 0"], "answer": ["lo → 1"]}}, {"title": "mid = 0", "add": [{"id": "c0", "type": "box", "x": 17, "y": 84, "w": 46, "h": 52, "label": "1", "size": 24, "tone": "red"}, {"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24}, {"id": "m0", "type": "text", "x": 22, "y": 62, "label": "mid", "size": 20, "tone": "red"}, {"id": "pboth1", "type": "text", "x": 60, "y": 190, "label": "lo = hi", "size": 20, "tone": "blue"}], "note": "가운데 **0번 칸(1)**은 3보다 작아요. 이 칸과 그 왼쪽은 답이 아니니 ==lo 자리를 1로== 옮겨요.", "remove": ["plo0", "phi1", "m1"], "guess": {"ask": "두 끝(lo, hi)이 같아졌어요. 답은 몇 번 칸일까요?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "만남", "remove": ["m0"], "add": [{"id": "c0", "type": "box", "x": 17, "y": 84, "w": 46, "h": 52, "label": "1", "size": 24, "tone": "done"}, {"id": "c1", "type": "box", "x": 67, "y": 84, "w": 46, "h": 52, "label": "3", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "두 끝(lo, hi)이 ==**1번 칸**==에서 만났어요. 3 이상이 처음 나오는 칸은 1번이에요. 9자리를 4번 비교로 좁혔어요."}]}
```
:::

이번엔 3을 만나도 멈추지 않고, 후보가 한 칸이 될 때까지 좁혀요. 빨간 칸이 지금 보는 가운데, 파란 칸이 마지막 답이에요.

같은 과정을 코드로 돌려 보고, Python의 `bisect` 모듈과도 견줘 볼게요.

```python
from bisect import bisect_left, bisect_right

def lower_bound(a, x):              # x 이상이 처음 나오는 칸
    lo, hi = 0, len(a)              # 답은 언제나 lo 이상 hi 이하 칸에 있어요
    while lo < hi:
        mid = (lo + hi) // 2
        print(f"  lo={lo} hi={hi} mid={mid} a[mid]={a[mid]}", end=" → ")
        if a[mid] < x:
            lo = mid + 1            # mid와 그 왼쪽은 답이 아니에요
            print("lo 이동")
        else:
            hi = mid                # mid가 답일 수 있어요. 오른쪽만 버려요
            print("hi 이동")
    return lo

a = [1, 3, 3, 3, 7, 9, 12, 15]
print("lower_bound(3) =", lower_bound(a, 3))
print("bisect_left:", bisect_left(a, 3), "bisect_right:", bisect_right(a, 3))
print("3의 개수:", bisect_right(a, 3) - bisect_left(a, 3))
print("4 이상 10 미만의 개수:", bisect_left(a, 10) - bisect_left(a, 4))
print("없는 값 8이 들어갈 자리:", bisect_left(a, 8), "| 모두보다 큰 20:", bisect_left(a, 20))
```

실행 결과

```text
  lo=0 hi=8 mid=4 a[mid]=7 → hi 이동
  lo=0 hi=4 mid=2 a[mid]=3 → hi 이동
  lo=0 hi=2 mid=1 a[mid]=3 → hi 이동
  lo=0 hi=1 mid=0 a[mid]=1 → lo 이동
lower_bound(3) = 1
bisect_left: 1 bisect_right: 4
3의 개수: 3
4 이상 10 미만의 개수: 2
없는 값 8이 들어갈 자리: 5 | 모두보다 큰 20: 8
```

## 왜 이렇게 돼요?

1. **정렬이 전제예요.** 가운데 값이 찾는 값보다 작으면, 정렬돼 있으니 그 왼쪽도 모두 작아요. 그래서 한 번 비교로 절반을 통째로 버릴 수 있어요.
2. **약속(불변식)이 답을 지켜요.** 하한 위치를 찾을 때는 "왼쪽 끝보다 왼쪽은 모두 찾는 값보다 작고, 오른쪽 끝과 그 오른쪽은 모두 찾는 값 이상"이 매 단계 참이에요. 두 끝이 만나는 순간 그 자리가 경계, 곧 찾는 값 이상이 처음 나오는 칸이에요.
3. **두 끝을 옮기는 방식은 일부러 달라요.** 가운데 값이 찾는 값 이상이면 그 칸 자신이 답일 수 있어서 남기고(hi = mid), 더 작으면 확실히 답이 아니라 버려요(lo = mid + 1). 둘을 바꾸면 답을 놓치거나 끝없이 돌아요.
4. **횟수는 로그예요.** 후보가 매번 절반 이하로 줄어서, 칸이 N개면 ⌈log₂(N+1)⌉번 안에 끝나요. ⌈ ⌉는 올림이에요. 그림 2는 8칸(끝 다음 자리까지 9자리)에서 4번, 100만 칸이면 20번, 10억 칸이면 30번이에요.

::: why
이분 탐색은 "값을 찾는 법"이라기보다 "참·거짓이 한 번만 바뀌는 경계를 찾는 법"이에요. 여기서는 "이 칸의 값이 3 이상인가?"가 칸 번호를 따라 거짓, 거짓 … 참, 참으로 딱 한 번 바뀌어요.
:::

## 이럴 땐 조심해요

- **정렬 안 된 목록**: 오류 없이 틀린 답을 줘요. 먼저 정렬해요. 정렬은 한 번에 O(N log N)이에요.
- **찾는 값이 없을 때**: 하한 위치는 "들어갈 자리"를 돌려줘요. 정말 있는지는 `i < len(a) and a[i] == x` 조건으로 따로 확인해요. 모든 값보다 크면 `len(a)` 값이 나와서, 확인 없이 그 칸을 읽으면 IndexError가 나요.
- **같은 값이 여럿**: `bisect_left` 함수는 가장 왼쪽 칸, `bisect_right` 함수는 가장 오른쪽 칸의 다음 자리를 줘요. 개수는 둘의 차예요.
- **끝없는 반복**: "조건을 만족하는 가장 큰 값"을 찾느라 `lo = mid`처럼 쓰면, 두 끝이 1 차이일 때 가운데가 계속 왼쪽 끝이라 멈추지 않아요. 그땐 가운데를 올림으로 구해요. `(lo + hi + 1) // 2`처럼요.
- **끼워 넣기는 느려요**: `insort` 함수는 자리를 O(log N)에 찾지만, 목록에 끼우면서 뒤 칸을 한 칸씩 밀어서 O(N)이에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**앞에서부터 하나씩 (선형 탐색, Linear Search)**

정렬이 필요 없어요. 대신 N칸이면 최악엔 N번 봐요. 한두 번만 찾을 거라면 이쪽이 간단해요.
:::
::: col
**가운데부터 (이분 탐색, Binary Search)**

정렬이 꼭 필요해요. 대신 log₂N번이면 돼요. 같은 목록에서 여러 번 찾을수록 이득이 커져요.
:::
::::

있나 없나만 궁금하면 집합(set) 같은 해시 테이블(hash table)이 평균 O(1)로 더 빨라요. 하지만 해시 테이블은 값을 순서 없이 흩어 담아서 "8보다 큰 값 중 가장 작은 건?" 같은 질문엔 답하지 못해요. 이분 탐색은 "어디에 들어가나", "몇 개인가"처럼 순서가 걸린 질문에서 힘을 써요.

::: fold
**JavaScript를 안다면**

JavaScript에는 `bisect` 같은 내장 함수가 없어서 하한 위치를 직접 짜요. 가운데를 구할 때 `(lo + hi) >> 1`이라고 쓰는 코드를 자주 보는데, `>>` 연산자는 값을 32비트 정수로 바꿔 계산해서 합이 2³¹ 이상이면 깨져요.

```javascript
const lo = 2 ** 31 - 10;
const hi = 2 ** 31 + 10;
console.log((lo + hi) >> 1);
console.log(Math.floor((lo + hi) / 2));
```

실행 결과

```text
0
2147483648
```

배열 칸 번호에선 드물지만, 답의 범위가 수십억인 매개 변수 탐색에선 실제로 걸려요. Python 정수는 크기 제한이 없어서 `(lo + hi) // 2` 식을 걱정 없이 써요.
:::

## 스스로 확인해 봐요

::: check
그림 1에서 찾는 값을 8로 바꾸면 어떻게 될까요? 먼저 맞혀 보고 그림으로 확인해요. 왼쪽 끝(lo)은 몇 번 칸에서 멈추나요?

후보가 다 사라져서 "없어요"로 끝나요. 이때 왼쪽 끝은 5번 칸에 있어요. 8이 들어갈 자리예요. `bisect_left(a, 8)` 호출도 5를 돌려줘요.
:::

::: check
같은 목록에서 `bisect_left(a, 10)` 호출의 값과, 그동안 보는 가운데 칸을 차례로 말해 보세요.

4번 칸(7 < 10, 왼쪽 끝 → 5), 6번 칸(12 ≥ 10, 오른쪽 끝 → 6), 5번 칸(9 < 10, 왼쪽 끝 → 6) 순서예요. 답은 6이에요. 6번 칸의 12가 10 이상인 첫 값이에요.
:::

::: check
`hi = mid` 대신 `hi = mid - 1`이라고 쓰면 무엇이 깨질까요? 위 목록에서 3을 찾는다고 생각해 보세요.

가운데 값이 3 이상일 때 그 칸 자신이 답일 수 있는데 버리게 돼요. 4번 칸(7)을 보고 오른쪽 끝이 3, 1번 칸(3)을 보고 오른쪽 끝이 0이 돼서, 답이 1이 아니라 0으로 나와요.
:::

::: check
안 보고 `lower_bound` 함수를 다시 써 보고, 약속(불변식)을 한 문장으로 말해 보세요.

`lo, hi = 0, len(a)` 줄로 시작해서 `lo < hi`인 동안 가운데를 봐요. 가운데 값이 작으면 `lo = mid + 1`, 아니면 `hi = mid`예요. 약속: 왼쪽 끝보다 왼쪽은 모두 찾는 값보다 작고, 오른쪽 끝과 그 오른쪽은 모두 찾는 값 이상이에요.
:::
