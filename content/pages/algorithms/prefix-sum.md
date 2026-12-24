---
{
  "title": "누적 합",
  "titleEn": "Prefix Sum",
  "summary": "앞에서부터의 합을 미리 쌓아 두면 어떤 구간의 합도 뺄셈 한 번에 나와요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["prefix-sum","range-query","array"],
  "links": [
    {"to":"algorithms/time-complexity","kind":"builds_on","reason":"질문마다 구간을 더하면 질문 Q개에 O(NQ)인데, 누적 합을 한 번 O(N)으로 쌓아 두면 전체가 O(N + Q)로 줄어요. 시간 복잡도로 재야 이 차이가 보여요."},
    {"to":"algorithms/sliding-window","kind":"then","reason":"길이 k인 구간 합을 모두 구할 때는 누적 합의 차 대신, 슬라이딩 윈도우처럼 창을 밀며 하나 더하고 하나 빼도 같은 값이 나와요."},
    {"to":"algorithms/segment-tree","kind":"contrasts","reason":"누적 합은 값 하나가 바뀌면 뒤의 누적값을 모두 고쳐야 해서 O(N)이에요. 바꾸기가 섞이면 둘 다 O(log N)인 세그먼트 트리로 가요."},
    {"to":"data-db/window-functions","kind":"related","reason":"SQL 윈도 함수 SUM(...) OVER (ORDER BY ...)가 행마다 앞에서부터의 합을 붙여 주는 누적 합이에요. 두 누적값의 차로 구간 합을 내는 것도 같아요."}
  ],
  "sources": [
    {"title":"Competitive Programmer's Handbook, §9.1 Static array queries","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"},
    {"title":"itertools.accumulate — Python documentation","url":"https://docs.python.org/3/library/itertools.html#itertools.accumulate","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

길이 10만인 수열에 "l번째부터 r번째까지 더하면 얼마예요?"라는 질문이 10만 번 온다고 해 볼게요. 질문마다 그 구간을 하나씩 더하면 최악에 10만 × 10만 = 100억 번 더해야 해요. 그런데 잘 보면 수열은 그대로이고 질문만 바뀌어요. 그렇다면 **합을 미리 쌓아 두고** 질문이 올 때 꺼내 쓰면 되지 않을까요? 누적 합을 쓰면 어떤 구간이든 뺄셈 한 번으로 답이 나와요.

## 이름부터 알고 가요

- **누적 합(Prefix Sum)**: 앞에서부터 i개를 더한 값을 칸마다 적어 둔 표예요. 이 페이지에서는 표 이름으로 `pre` 변수를 써요. 맨 앞 칸에는 "아무것도 안 더한 합"인 0을 둬요.
- **구간 합(Range Sum)**: l번째부터 r번째까지(양끝 포함)의 합이에요. 1부터 세면 `pre[r] - pre[l - 1]` 식 하나로 구해요.
- **2차원 누적 합(2D Prefix Sum)**: 표의 왼쪽 위 모서리부터 어떤 칸까지의 직사각형 합을 칸마다 적어 둔 것이에요.
- **포함-배제(Inclusion-Exclusion)**: 두 영역을 더하고 두 번 센 부분을 한 번 빼는 계산이에요. 2차원 누적 합에서 써요.

비유하면 누적 합은 자동차 주행 거리계예요. 서울에서 120km, 대전에서 280km가 찍혀 있으면 서울에서 대전까지는 280 − 120 = 160km죠. 구간마다 다시 달려 볼 필요가 없어요.

## 한 칸씩 따라가 봐요

처음엔 수열 `a = [5, 4, 3, 2, 1]` 하나와, 0 한 칸만 든 표 `pre = [0]` 하나가 있어요. 원소를 하나 읽을 때마다 규칙은 하나예요. **바로 앞 누적값에 이번 원소를 더해 표 끝에 붙여요.** 다 쌓은 뒤에는 "2번째~4번째 합"을 물어볼게요.

::: sketch
```json
{"caption": "a = [5, 4, 3, 2, 1]로 누적 합 표를 쌓고 2~4번째 합 구하기", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "처음", "add": [{"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5"}, {"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4"}, {"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3"}, {"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2"}, {"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1"}, {"id": "la", "type": "text", "x": 30, "y": 88.0, "label": "a"}, {"id": "lp", "type": "text", "x": 24, "y": 204.0, "label": "pre"}, {"id": "ai0", "type": "text", "x": 147.0, "y": 40, "size": 18, "tone": "mute", "label": "1"}, {"id": "ai1", "type": "text", "x": 223.0, "y": 40, "size": 18, "tone": "mute", "label": "2"}, {"id": "ai2", "type": "text", "x": 299.0, "y": 40, "size": 18, "tone": "mute", "label": "3"}, {"id": "ai3", "type": "text", "x": 375.0, "y": 40, "size": 18, "tone": "mute", "label": "4"}, {"id": "ai4", "type": "text", "x": 451.0, "y": 40, "size": 18, "tone": "mute", "label": "5"}, {"id": "pi0", "type": "text", "x": 109.0, "y": 248, "size": 18, "tone": "mute", "label": "0"}, {"id": "pi1", "type": "text", "x": 185.0, "y": 248, "size": 18, "tone": "mute", "label": "1"}, {"id": "pi2", "type": "text", "x": 261.0, "y": 248, "size": 18, "tone": "mute", "label": "2"}, {"id": "pi3", "type": "text", "x": 337.0, "y": 248, "size": 18, "tone": "mute", "label": "3"}, {"id": "pi4", "type": "text", "x": 413.0, "y": 248, "size": 18, "tone": "mute", "label": "4"}, {"id": "pi5", "type": "text", "x": 489.0, "y": 248, "size": 18, "tone": "mute", "label": "5"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0", "tone": "blue"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[0] = 0 (아무것도 안 더한 합)"}], "note": "수열(a)은 5, 4, 3, 2, 1이에요. 누적 합 표(pre)에는 맨 앞에 ==0== 한 칸만 있어요. 앞에서 0개를 더한 합이라는 뜻이에요.", "guess": {"ask": "첫 원소(5)를 읽으면 pre[1] 칸에는 얼마가 들어갈까요?", "choices": ["4", "5", "10"], "answer": ["5"]}}, {"title": "5 읽기", "add": [{"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5", "tone": "red"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0", "tone": "blue"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "ar1", "type": "arrow", "x": 152.0, "y": 116, "x2": 190.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[1] = pre[0] + 5 = 0 + 5 = 5", "tone": "red"}], "note": "1번째 원소(**5**)를 읽고, 바로 앞 누적값 0에 더해 pre[1] = ==**5**==를 적어요. 앞에서 1개를 더한 합이에요.", "guess": {"ask": "다음 원소(4)를 읽으면 pre[2] 칸에는 얼마가 들어갈까요?", "choices": ["4", "9", "10"], "answer": ["9"]}}, {"title": "4 읽기", "add": [{"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0"}, {"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4", "tone": "red"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5", "tone": "blue"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9", "tone": "red", "fill": "hachure"}, {"id": "ar2", "type": "arrow", "x": 228.0, "y": 116, "x2": 266.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[2] = pre[1] + 4 = 5 + 4 = 9", "tone": "red"}], "note": "2번째 원소(**4**)를 읽고, 바로 앞 누적값 5에 더해 pre[2] = ==**9**==를 적어요. 앞에서 2개를 더한 합이에요.", "remove": ["ar1"]}, {"title": "3 읽기", "add": [{"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5"}, {"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3", "tone": "red"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9", "tone": "blue"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12", "tone": "red", "fill": "hachure"}, {"id": "ar3", "type": "arrow", "x": 304.0, "y": 116, "x2": 342.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[3] = pre[2] + 3 = 9 + 3 = 12", "tone": "red"}], "note": "3번째 원소(**3**)를 읽고, 바로 앞 누적값 9에 더해 pre[3] = ==**12**==를 적어요. 앞에서 3개를 더한 합이에요.", "remove": ["ar2"], "guess": {"ask": "다음 원소(2)를 읽으면 pre[4] 칸에는 얼마가 들어갈까요?", "choices": ["2", "14", "15"], "answer": ["14"]}}, {"title": "2 읽기", "add": [{"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9"}, {"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2", "tone": "red"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12", "tone": "blue"}, {"id": "p4", "type": "box", "x": 390, "y": 180, "w": 56, "h": 48, "label": "14", "tone": "red", "fill": "hachure"}, {"id": "ar4", "type": "arrow", "x": 380.0, "y": 116, "x2": 418.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[4] = pre[3] + 2 = 12 + 2 = 14", "tone": "red"}], "note": "4번째 원소(**2**)를 읽고, 바로 앞 누적값 12에 더해 pre[4] = ==**14**==를 적어요. 앞에서 4개를 더한 합이에요.", "remove": ["ar3"]}, {"title": "1 읽기", "add": [{"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12"}, {"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1", "tone": "red"}, {"id": "p4", "type": "box", "x": 390, "y": 180, "w": 56, "h": 48, "label": "14", "tone": "blue"}, {"id": "p5", "type": "box", "x": 466, "y": 180, "w": 56, "h": 48, "label": "15", "tone": "red", "fill": "hachure"}, {"id": "ar5", "type": "arrow", "x": 456.0, "y": 116, "x2": 494.0, "y2": 176, "tone": "red"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[5] = pre[4] + 1 = 14 + 1 = 15", "tone": "red"}], "note": "5번째 원소(**1**)를 읽고, 바로 앞 누적값 14에 더해 pre[5] = ==**15**==를 적어요. 앞에서 5개를 더한 합이에요.", "remove": ["ar4"], "guess": {"ask": "2번째~4번째 합은 어떤 뺄셈일까요?", "choices": ["pre[4] − pre[1]", "pre[4] − pre[2]", "pre[3] − pre[1]"], "answer": ["pre[4] − pre[1]"]}}, {"title": "2~4번째 합", "remove": ["ar5"], "add": [{"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1"}, {"id": "a0", "type": "box", "x": 120, "y": 64, "w": 64, "h": 48, "label": "5", "tone": "gray"}, {"id": "a1", "type": "box", "x": 196, "y": 64, "w": 64, "h": 48, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 272, "y": 64, "w": 64, "h": 48, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 348, "y": 64, "w": 64, "h": 48, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "a4", "type": "box", "x": 424, "y": 64, "w": 64, "h": 48, "label": "1", "tone": "gray"}, {"id": "p0", "type": "box", "x": 86, "y": 180, "w": 56, "h": 48, "label": "0", "tone": "gray"}, {"id": "p1", "type": "box", "x": 162, "y": 180, "w": 56, "h": 48, "label": "5", "tone": "red"}, {"id": "p2", "type": "box", "x": 238, "y": 180, "w": 56, "h": 48, "label": "9", "tone": "gray"}, {"id": "p3", "type": "box", "x": 314, "y": 180, "w": 56, "h": 48, "label": "12", "tone": "gray"}, {"id": "p4", "type": "box", "x": 390, "y": 180, "w": 56, "h": 48, "label": "14", "tone": "blue"}, {"id": "p5", "type": "box", "x": 466, "y": 180, "w": 56, "h": 48, "label": "15", "tone": "gray"}, {"id": "c0", "type": "text", "x": 40, "y": 292, "size": 21, "label": "pre[4] = 앞 4개 = 14,  pre[1] = 앞 1개 = 5"}, {"id": "c1", "type": "text", "x": 40, "y": 326, "size": 21, "label": "2~4번째 합 = 14 − 5 = 9", "tone": "blue"}], "note": "노란 칸 4+3+2의 합을 물어요. 앞 4개의 합(14)에서 앞 1개의 합(5)을 빼면 겹친 앞부분이 사라져서 ==**9**==가 남아요. 뺄셈 한 번이에요."}]}
```
:::

빨간 칸은 지금 읽은 원소와 새로 적은 누적값이고, 파란 칸은 더할 때 쓴 바로 앞 누적값이에요. 마지막 그림의 노란 칸이 물어본 구간이에요. `a` 위 숫자는 몇 번째 원소인지, `pre` 아래 숫자는 표의 칸 번호예요.

코드로 쓰면 이래요. Python 3.8부터는 `itertools.accumulate` 함수에 `initial=0` 인자를 주면 같은 표가 한 줄로 나와요.

```python
from itertools import accumulate

a = [5, 4, 3, 2, 1]
pre = [0]
for x in a:
    pre.append(pre[-1] + x)          # pre[i] = 앞에서 i개의 합
print(pre)
l, r = 2, 4                          # 2번째~4번째 (1부터 셈)
print(pre[r] - pre[l - 1])           # 4 + 3 + 2
print(list(accumulate(a, initial=0)))   # 같은 표를 한 줄로 (Python 3.8+)
```

실행 결과

```text
[0, 5, 9, 12, 14, 15]
9
[0, 5, 9, 12, 14, 15]
```

## 왜 이렇게 돼요?

1. 앞에서 4개의 합(14)에는 1번째 원소(5)가 들어 있어요. 앞에서 1개의 합(5)에도 똑같이 들어 있어요.
2. 그래서 큰 쪽에서 작은 쪽을 빼면 겹친 앞부분이 사라지고 2~4번째만 남아요.
3. 표를 만드는 건 "앞 칸 + 이번 원소"를 한 번 훑으면 끝나서 O(N)이에요.
4. 그 뒤로는 질문마다 뺄셈 하나라서, 질문이 Q개면 전체가 O(N + Q)예요. 처음 예로 치면 100억 번이 약 20만 번으로 줄어요.

## 이럴 땐 조심해요

- **0번 칸을 꼭 둬요**: 표를 원소 수보다 한 칸 길게(N+1) 만들고 맨 앞을 0으로 두면 "1번째부터"인 구간도 `pre[r] - pre[0]` 식으로 같은 규칙이 돼요. 0번 칸이 없으면 l = 1일 때 따로 처리해야 해요.
- **1부터 세는 위치와 0부터 세는 번호를 섞지 마요**: 가장 흔한 실수예요. 문제의 위치(l, r)가 1부터인지 먼저 확인해요.
- **값이 바뀌면 표를 다시 만들어야 해요**: 원소 하나를 바꾸면 그 뒤 누적값이 모두 바뀌어서 O(N)이에요. 바꾸기가 섞이면 세그먼트 트리를 써요.
- **2차원은 빼고 다시 더해요**: 큰 직사각형에서 위쪽 띠와 왼쪽 띠를 빼면 왼쪽 위 모서리를 두 번 뺀 셈이라 한 번 더해 줘요.
- **음수가 있어도 괜찮아요**: "합이 K인 연속 구간의 수"는 "지금 누적 합 − K"가 앞에 몇 번 나왔는지 세면 돼요. 음수가 있어도 맞아요.

```python
g = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]  # 2차원: S[i][j] = (0,0)~(i-1,j-1) 직사각형 합
S = [[0] * 4 for _ in range(4)]
for i in range(3):
    for j in range(3):
        S[i + 1][j + 1] = g[i][j] + S[i][j + 1] + S[i + 1][j] - S[i][j]
r1, c1, r2, c2 = 1, 1, 2, 2          # (1,1)~(2,2), 0부터 셈
print(S[r2 + 1][c2 + 1] - S[r1][c2 + 1] - S[r2 + 1][c1] + S[r1][c1])   # 5+6+8+9

from collections import Counter
b, K = [1, 2, -1, 3, -2, 2], 3       # 합이 K인 연속 구간의 수 (음수 있음)
seen = Counter({0: 1})               # 지금까지 나온 누적 합의 개수
cur = count = 0
for x in b:
    cur += x
    count += seen[cur - K]           # 앞의 누적 합 중 cur - K인 것마다 구간 하나
    seen[cur] += 1
print(count)
brute = [b[i:j] for i in range(len(b)) for j in range(i + 1, len(b) + 1) if sum(b[i:j]) == K]
print(brute)
```

실행 결과

```text
28
4
[[1, 2], [1, 2, -1, 3, -2], [3], [3, -2, 2]]
```

마지막 줄은 모든 구간을 직접 더해 본 확인이에요. 누적 합으로 센 4개와 같아요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**누적 합**

한 번 O(N)으로 쌓고, 질문은 O(1)이에요. 값이 바뀌지 않을 때 가장 간단해요.
:::
::: col
**세그먼트 트리**

질문도 바꾸기도 O(log N)이에요. 값이 자주 바뀔 때 써요.
:::
::::

길이가 정해진 구간 합만 차례로 필요하면, 표 없이 창을 밀며 더하고 빼는 슬라이딩 윈도우로도 돼요. SQL에서는 `SUM(값) OVER (ORDER BY 순서)` 윈도 함수가 행마다 같은 누적 합을 붙여 줘요.

::: fold
**JavaScript를 안다면**

- 표는 `const pre = [0]; for (const x of a) pre.push(pre.at(-1) + x);` 두 줄로 같게 만들어요.
- `accumulate` 같은 내장 함수는 없어요. `reduce` 메서드로 흉내 낼 수는 있지만 반복문이 더 읽기 쉬워요.
- 합이 2⁵³을 넘으면 Number 자료형은 정확도를 잃어요. Python 정수는 넘치지 않아요.
:::

## 스스로 확인해 봐요

::: check
수열 `a = [5, 4, 3, 2, 1]`의 3번째~5번째 합을 누적 합 표로 구해 보세요.

`pre[5] - pre[2]`, 즉 15 − 9 = 6이에요. 3 + 2 + 1 = 6과 같아요.
:::

::: check
음수가 섞인 수열에서 "합이 K인 연속 구간의 수"를 셀 때, 투 포인터 대신 누적 합과 Counter 객체를 쓰는 이유를 내 말로 설명해 보세요.

음수가 있으면 구간을 넓혀도 합이 커진다는 보장이 없어서, 투 포인터의 "한 방향으로만 민다"가 깨져요. 누적 합 방식은 순서와 상관없이 "앞에 (cur − K) 값이 몇 번 나왔나"만 세니까 O(N)에 정확해요.
:::

::: check
안 보고 다시 만들어 보기: 종이에 수열 `a = [2, 7, 1, 8]` 하나를 적고 누적 합 표를 한 칸씩 쌓은 뒤, 2번째~3번째 합을 뺄셈 하나로 구해 보세요.

표는 [0, 2, 9, 10, 18]이에요. 2~3번째 합은 `pre[3] - pre[1]` = 10 − 2 = 8이고, 7 + 1 = 8과 같아요.
:::
