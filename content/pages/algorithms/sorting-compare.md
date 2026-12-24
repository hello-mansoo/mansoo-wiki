---
{
  "title": "정렬 비교",
  "titleEn": "Insertion Sort · Merge Sort · Quick Sort",
  "summary": "삽입·병합·퀵 정렬이 같은 입력에서 몇 번 비교하는지, 어떤 입력에서 느려지는지 봐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sorting","stability","complexity"],
  "links": [
    {"to":"algorithms/divide-and-conquer","kind":"builds_on","reason":"병합 정렬은 합치는 단계에서, 퀵 정렬은 나누는 단계에서 일하는 분할 정복이라, 나누기가 반반인지가 두 정렬의 속도를 정해요."},
    {"to":"algorithms/comparison-sort-lower-bound","kind":"then","reason":"삽입·병합·퀵 정렬은 모두 두 값을 비교해서만 순서를 정해서, 최악에 약 N log N번보다 적게 비교할 수는 없어요. 비교 정렬의 하한이 그 이유를 보여 줘요."},
    {"to":"algorithms/counting-sort","kind":"then","reason":"값의 범위가 작으면 계수 정렬이 비교 대신 개수를 세어 O(N + K)에 정렬해서, 비교 정렬의 한계를 피해요."},
    {"to":"python/sorting-key","kind":"related","reason":"Python 정렬은 안정 정렬이라 정렬 기준(key)이 같으면 원래 순서를 지켜요. 그래서 여러 기준 정렬을 key 튜플이나 여러 번 정렬로 쌓을 수 있어요."},
    {"to":"javascript/array-methods","kind":"related","reason":"JavaScript 배열의 sort 메서드는 비교 함수가 없으면 원소를 문자열로 바꿔 비교해서, 숫자 10, 9, 1을 정렬하면 1, 10, 9 순서가 나와요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §2.1 Insertion sort, §2.3 Merge sort, Ch. 7 Quicksort","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Sorting Techniques — Python HOWTO","url":"https://docs.python.org/3/howto/sorting.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Getting things sorted in V8","url":"https://v8.dev/blog/array-sort","publisher":"V8 project","kind":"article","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

코딩 테스트에서는 정렬을 직접 짜지 않고 `sorted` 함수를 써요. 그런데도 대표 정렬 셋을 비교해 두면 쓸모가 많아요. "정렬 한 번 = N log N"은 어디서 나올까요? 왜 같은 정렬이 어떤 입력에서는 N²으로 무너질까요? 안정 정렬은 왜 여러 기준 정렬에 필요할까요? 답이 모두 여기 있어요. 면접에서도 단골이에요.

## 이름부터 알고 가요

- **삽입 정렬(Insertion Sort)**: 앞쪽을 정렬된 상태로 두고, 다음 원소를 왼쪽으로 밀어 넣으며 자리를 찾는 정렬이에요. 카드 손패를 정리하는 방식이에요.
- **병합 정렬(Merge Sort)**: 반으로 나눠 각각 정렬한 뒤, 맨 앞끼리 비교하며 합치는 정렬이에요.
- **퀵 정렬(Quick Sort)**: 기준값(pivot)을 하나 골라 작은 쪽·큰 쪽으로 나눈 뒤 각각 정렬하는 정렬이에요.
- **안정 정렬(Stable Sort)**: 키가 같은 원소들의 원래 순서를 지키는 정렬이에요.
- **제자리 정렬(In-place Sort)**: 원래 배열 말고는 추가 메모리를 거의 쓰지 않는 정렬이에요.

## 한 칸씩 따라가 봐요

같은 입력을 세 정렬에 넣고 **비교 횟수**를 세 볼게요. 먼저 값 8개로 일의 모양을 그림으로 보고, 그다음 코드로 500개를 재요. 퀵 정렬은 교과서처럼 첫 원소를 기준값으로 써요.

::: sketch
```json
{"caption": "값 8개로 본 세 정렬의 일의 모양: 몇 층, 몇 번 비교", "kind": "frames", "width": 640, "height": 420, "frames": [{"title": "같은 입력", "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "ink", "label": "입력: 이미 정렬된 8개"}], "note": "이미 정렬된 8개를 세 정렬에 똑같이 넣고, 두 값을 몇 번 비교하는지 세요. 값이 몇 개든 비교 횟수가 곧 정렬의 일의 양이에요.", "guess": {"ask": "삽입 정렬은 몇 번 비교할까요?", "choices": ["7", "12", "28"], "answer": ["7"]}}, {"title": "삽입 정렬", "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "kin", "type": "text", "x": 400, "y": 71.0, "size": 19, "tone": "blue", "label": "비교 7번"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "blue", "label": "삽입 정렬: 7번 (N − 1)"}], "note": "새 값마다 바로 왼쪽 하나와 비교하면 이미 자기보다 작아서 바로 멈춰요. 값 7개가 한 번씩, 모두 **7번**이에요. 거의 정렬된 입력에서 삽입 정렬이 가장 빠른 이유예요.", "guess": {"ask": "병합 정렬은 반으로 몇 층 나눌까요?", "choices": ["2", "3", "7"], "answer": ["3"]}}, {"title": "병합: 나누기", "remove": ["kin"], "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19}, {"id": "hd", "type": "text", "x": 400, "y": 24, "size": 18, "tone": "mute", "label": "그 층에서 한 비교"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "ink", "label": "병합 정렬: 반씩 나누기"}, {"id": "m1_0", "type": "box", "x": 40, "y": 94, "w": 162, "h": 30, "label": "1 2 3 4", "size": 19, "tone": "blue"}, {"id": "m1_1", "type": "box", "x": 208, "y": 94, "w": 162, "h": 30, "label": "5 6 7 8", "size": 19, "tone": "blue"}, {"id": "m2_0", "type": "box", "x": 40, "y": 132, "w": 78, "h": 30, "label": "1 2", "size": 19, "tone": "blue"}, {"id": "m2_1", "type": "box", "x": 124, "y": 132, "w": 78, "h": 30, "label": "3 4", "size": 19, "tone": "blue"}, {"id": "m2_2", "type": "box", "x": 208, "y": 132, "w": 78, "h": 30, "label": "5 6", "size": 19, "tone": "blue"}, {"id": "m2_3", "type": "box", "x": 292, "y": 132, "w": 78, "h": 30, "label": "7 8", "size": 19, "tone": "blue"}, {"id": "m3_0", "type": "box", "x": 40, "y": 170, "w": 36, "h": 30, "label": "1", "size": 19, "tone": "blue"}, {"id": "m3_1", "type": "box", "x": 82, "y": 170, "w": 36, "h": 30, "label": "2", "size": 19, "tone": "blue"}, {"id": "m3_2", "type": "box", "x": 124, "y": 170, "w": 36, "h": 30, "label": "3", "size": 19, "tone": "blue"}, {"id": "m3_3", "type": "box", "x": 166, "y": 170, "w": 36, "h": 30, "label": "4", "size": 19, "tone": "blue"}, {"id": "m3_4", "type": "box", "x": 208, "y": 170, "w": 36, "h": 30, "label": "5", "size": 19, "tone": "blue"}, {"id": "m3_5", "type": "box", "x": 250, "y": 170, "w": 36, "h": 30, "label": "6", "size": 19, "tone": "blue"}, {"id": "m3_6", "type": "box", "x": 292, "y": 170, "w": 36, "h": 30, "label": "7", "size": 19, "tone": "blue"}, {"id": "m3_7", "type": "box", "x": 334, "y": 170, "w": 36, "h": 30, "label": "8", "size": 19, "tone": "blue"}], "note": "병합 정렬은 입력이 어떻든 반으로만 나눠요. 8개 → 4개씩 → 2개씩 → 1개씩, **3층**(log₂8)이에요. 나누기에는 비교가 없어요.", "guess": {"ask": "다시 합치며 하는 비교는 모두 몇 번일까요?", "choices": ["12", "24", "28"], "answer": ["12"]}}, {"title": "병합: 합치기", "add": [{"id": "mk2", "type": "text", "x": 400, "y": 147.0, "size": 19, "tone": "blue", "label": "합치기 비교 4번"}, {"id": "mk1", "type": "text", "x": 400, "y": 109.0, "size": 19, "tone": "blue", "label": "합치기 비교 4번"}, {"id": "mk0", "type": "text", "x": 400, "y": 71.0, "size": 19, "tone": "blue", "label": "합치기 비교 4번"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "blue", "label": "병합 정렬: 4 + 4 + 4 = 12번"}], "note": "아래층부터 둘씩 합쳐 올라가요. 한 층을 합치는 데 많아야 8번쯤 비교하고, 층이 3개라서 모두 **12번**이에요. 층 수 × N, 그래서 N log N이에요.", "guess": {"ask": "첫 원소를 기준값으로 쓰는 퀵 정렬은 몇 번 비교할까요?", "choices": ["12", "20", "28"], "answer": ["28"]}}, {"title": "퀵: 정렬된 입력", "remove": ["m1_0", "m1_1", "m2_0", "m2_1", "m2_2", "m2_3", "m3_0", "m3_1", "m3_2", "m3_3", "m3_4", "m3_5", "m3_6", "m3_7", "mk2", "mk1", "mk0", "hd"], "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "1 2 3 4 5 6 7 8", "size": 19}, {"id": "q1p0", "type": "box", "x": 40, "y": 94, "w": 36, "h": 30, "label": "1", "size": 19, "tone": "red"}, {"id": "q1b0", "type": "box", "x": 82, "y": 94, "w": 288, "h": 30, "label": "2 3 4 5 6 7 8", "size": 19}, {"id": "q2p1", "type": "box", "x": 82, "y": 132, "w": 36, "h": 30, "label": "2", "size": 19, "tone": "red"}, {"id": "q2b1", "type": "box", "x": 124, "y": 132, "w": 246, "h": 30, "label": "3 4 5 6 7 8", "size": 19}, {"id": "q3p2", "type": "box", "x": 124, "y": 170, "w": 36, "h": 30, "label": "3", "size": 19, "tone": "red"}, {"id": "q3b2", "type": "box", "x": 166, "y": 170, "w": 204, "h": 30, "label": "4 5 6 7 8", "size": 19}, {"id": "q4p3", "type": "box", "x": 166, "y": 208, "w": 36, "h": 30, "label": "4", "size": 19, "tone": "red"}, {"id": "q4b3", "type": "box", "x": 208, "y": 208, "w": 162, "h": 30, "label": "5 6 7 8", "size": 19}, {"id": "q5p4", "type": "box", "x": 208, "y": 246, "w": 36, "h": 30, "label": "5", "size": 19, "tone": "red"}, {"id": "q5b4", "type": "box", "x": 250, "y": 246, "w": 120, "h": 30, "label": "6 7 8", "size": 19}, {"id": "q6p5", "type": "box", "x": 250, "y": 284, "w": 36, "h": 30, "label": "6", "size": 19, "tone": "red"}, {"id": "q6b5", "type": "box", "x": 292, "y": 284, "w": 78, "h": 30, "label": "7 8", "size": 19}, {"id": "q7p6", "type": "box", "x": 292, "y": 322, "w": 36, "h": 30, "label": "7", "size": 19, "tone": "red"}, {"id": "q7b6", "type": "box", "x": 334, "y": 322, "w": 36, "h": 30, "label": "8", "size": 19}, {"id": "qk1", "type": "text", "x": 400, "y": 109.0, "size": 19, "tone": "mute", "label": "비교 7번"}, {"id": "qk2", "type": "text", "x": 400, "y": 147.0, "size": 19, "tone": "mute", "label": "비교 6번"}, {"id": "qk3", "type": "text", "x": 400, "y": 185.0, "size": 19, "tone": "mute", "label": "비교 5번"}, {"id": "qk4", "type": "text", "x": 400, "y": 223.0, "size": 19, "tone": "mute", "label": "비교 4번"}, {"id": "qk5", "type": "text", "x": 400, "y": 261.0, "size": 19, "tone": "mute", "label": "비교 3번"}, {"id": "qk6", "type": "text", "x": 400, "y": 299.0, "size": 19, "tone": "mute", "label": "비교 2번"}, {"id": "qk7", "type": "text", "x": 400, "y": 337.0, "size": 19, "tone": "mute", "label": "비교 1번"}, {"id": "hd", "type": "text", "x": 400, "y": 24, "size": 18, "tone": "mute", "label": "그 층에서 한 비교"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "red", "label": "퀵 정렬: 7 + 6 + 5 + 4 + 3 + 2 + 1 = 28번"}], "note": "빨간 칸이 기준값이에요. 정렬된 입력에서 첫 원소는 늘 가장 작아서, 나머지가 모두 한쪽(큰 쪽)으로 가요. 한 층에 한 칸씩만 줄어 층이 7개, 비교는 **28번**(8×7÷2)이에요.", "guess": {"ask": "섞인 입력(5, 2, 7, 1, 8, 3, 6, 4)이라면 퀵 정렬은 몇 번 비교할까요?", "choices": ["7", "13", "28"], "answer": ["13"]}}, {"title": "퀵: 섞인 입력", "remove": ["q1p0", "q1b0", "q2p1", "q2b1", "q3p2", "q3b2", "q4p3", "q4b3", "q5p4", "q5b4", "q6p5", "q6b5", "q7p6", "q7b6", "qk1", "qk2", "qk3", "qk4", "qk5", "qk6", "qk7"], "add": [{"id": "in", "type": "box", "x": 40, "y": 56, "w": 330, "h": 30, "label": "5 2 7 1 8 3 6 4", "size": 19}, {"id": "z1s0", "type": "box", "x": 40, "y": 94, "w": 162, "h": 30, "label": "2 1 3 4", "size": 19}, {"id": "z1p0", "type": "box", "x": 208, "y": 94, "w": 36, "h": 30, "label": "5", "size": 19, "tone": "red"}, {"id": "z1b0", "type": "box", "x": 250, "y": 94, "w": 120, "h": 30, "label": "7 8 6", "size": 19}, {"id": "z2s0", "type": "box", "x": 40, "y": 132, "w": 36, "h": 30, "label": "1", "size": 19}, {"id": "z2p0", "type": "box", "x": 82, "y": 132, "w": 36, "h": 30, "label": "2", "size": 19, "tone": "red"}, {"id": "z2b0", "type": "box", "x": 124, "y": 132, "w": 78, "h": 30, "label": "3 4", "size": 19}, {"id": "z2s5", "type": "box", "x": 250, "y": 132, "w": 36, "h": 30, "label": "6", "size": 19}, {"id": "z2p5", "type": "box", "x": 292, "y": 132, "w": 36, "h": 30, "label": "7", "size": 19, "tone": "red"}, {"id": "z2b5", "type": "box", "x": 334, "y": 132, "w": 36, "h": 30, "label": "8", "size": 19}, {"id": "z3p2", "type": "box", "x": 124, "y": 170, "w": 36, "h": 30, "label": "3", "size": 19, "tone": "red"}, {"id": "z3b2", "type": "box", "x": 166, "y": 170, "w": 36, "h": 30, "label": "4", "size": 19}, {"id": "zk1", "type": "text", "x": 400, "y": 109.0, "size": 19, "tone": "mute", "label": "비교 7번"}, {"id": "zk2", "type": "text", "x": 400, "y": 147.0, "size": 19, "tone": "mute", "label": "비교 5번"}, {"id": "zk3", "type": "text", "x": 400, "y": 185.0, "size": 19, "tone": "mute", "label": "비교 1번"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "blue", "label": "퀵 정렬: 7 + 5 + 1 = 13번"}], "note": "섞인 입력에서는 기준값(5)이 가운데쯤이라 양쪽으로 고르게 나뉘어요. 층이 3개로 줄고 비교도 **13번**이에요. 퀵 정렬의 속도는 '기준값이 반반으로 나누나'에 달려 있어요."}, {"title": "정리", "remove": ["in", "z1s0", "z1p0", "z1b0", "z2s0", "z2p0", "z2b0", "z2s5", "z2p5", "z2b5", "z3p2", "z3b2", "zk1", "zk2", "zk3", "hd"], "add": [{"id": "s00", "type": "text", "x": 40, "y": 80, "size": 22, "label": "N = 8", "tone": "mute"}, {"id": "s01", "type": "text", "x": 250, "y": 80, "size": 22, "label": "삽입", "tone": "mute"}, {"id": "s02", "type": "text", "x": 370, "y": 80, "size": 22, "label": "병합", "tone": "mute"}, {"id": "s03", "type": "text", "x": 490, "y": 80, "size": 22, "label": "퀵", "tone": "mute"}, {"id": "s10", "type": "text", "x": 40, "y": 134, "size": 22, "label": "정렬됨"}, {"id": "s11", "type": "text", "x": 250, "y": 134, "size": 22, "label": "7", "tone": "blue"}, {"id": "s12", "type": "text", "x": 370, "y": 134, "size": 22, "label": "12"}, {"id": "s13", "type": "text", "x": 490, "y": 134, "size": 22, "label": "28", "tone": "red"}, {"id": "s20", "type": "text", "x": 40, "y": 188, "size": 22, "label": "섞임"}, {"id": "s21", "type": "text", "x": 250, "y": 188, "size": 22, "label": "18"}, {"id": "s22", "type": "text", "x": 370, "y": 188, "size": 22, "label": "17", "tone": "blue"}, {"id": "s23", "type": "text", "x": 490, "y": 188, "size": 22, "label": "13", "tone": "blue"}, {"id": "tot", "type": "text", "x": 24, "y": 392, "size": 21, "tone": "ink", "label": "같은 정렬도 입력 모양에 따라 일이 달라져요"}], "note": "8개짜리 두 입력의 비교 횟수예요. 삽입은 정렬된 입력에서 가장 적고, 병합은 입력이 바뀌어도 비슷하고, 퀵은 정렬된 입력에서 28번으로 가장 많아요. 아래 코드에서 500개로 같은 표를 만들어 봐요."}]}
```
:::

한 줄이 재귀의 한 층이에요. 상자 하나가 그 층에서 다루는 덩어리이고, 빨간 칸은 퀵 정렬의 기준값이에요. 퀵 정렬 그림에서는 값마다 정렬이 끝났을 때의 자리(열)에 놓았어요. 오른쪽 숫자가 그 층에서 한 비교 횟수예요.

```python
import random

def insertion(a):
    a, cmp = a[:], 0
    for i in range(1, len(a)):
        x, j = a[i], i - 1
        while j >= 0:
            cmp += 1
            if a[j] <= x:
                break
            a[j + 1] = a[j]          # 큰 값을 한 칸 뒤로 밀어요
            j -= 1
        a[j + 1] = x
    return a, cmp

def merge(a):
    if len(a) <= 1:
        return a, 0
    m = len(a) // 2
    (l, c1), (r, c2) = merge(a[:m]), merge(a[m:])
    out, i, j, cmp = [], 0, 0, c1 + c2
    while i < len(l) and j < len(r):
        cmp += 1
        if l[i] <= r[j]:
            out.append(l[i]); i += 1
        else:
            out.append(r[j]); j += 1
    return out + l[i:] + r[j:], cmp

def quick(a):                        # 첫 원소를 기준값으로(교과서형)
    if len(a) <= 1:
        return a, 0
    p, rest = a[0], a[1:]
    small = [x for x in rest if x < p]
    big = [x for x in rest if x >= p]
    (s, c1), (b, c2) = quick(small), quick(big)
    return s + [p] + b, c1 + c2 + len(rest)

random.seed(7)
n = 500
cases = {"정렬됨": list(range(n)), "역순": list(range(n, 0, -1)),
         "무작위": random.sample(range(n), n)}
print(f"{'N=500':<6} {'삽입':>7} {'병합':>7} {'퀵':>7}")
for name, a in cases.items():
    r = [f(a) for f in (insertion, merge, quick)]
    assert all(x[0] == sorted(a) for x in r)
    print(f"{name:<6} {r[0][1]:>7,} {r[1][1]:>7,} {r[2][1]:>7,}")
try:
    quick(list(range(1000)))
except RecursionError:
    print("정렬된 1000개 퀵 정렬: RecursionError")
```

실행 결과

```text
N=500       삽입      병합       퀵
정렬됨        499   2,216 124,750
역순     124,750   2,272 124,750
무작위     60,021   3,863   4,548
정렬된 1000개 퀵 정렬: RecursionError
```

참고로 500 × 499 ÷ 2 = 124,750이고, 500 × log₂500 ≈ 4,483이에요.

## 왜 이렇게 돼요?

| 정렬 | 좋은 경우 | 나쁜 경우 | 왜 |
|---|---|---|---|
| 삽입 | 정렬됨: 499번(N−1) | 역순: 124,750번(N²/2) | 새 원소가 앞의 몇 칸을 지나야 자리를 찾는지가 비용이에요. 정렬돼 있으면 바로 멈추고, 역순이면 맨 앞까지 가요 |
| 병합 | 늘 2천~4천 번 | 없음 | 입력과 상관없이 반반으로 나눠서 log N층 × N이에요 |
| 퀵 | 무작위: 4,548번 | 정렬·역순: 124,750번 | 기준값이 최솟값(최댓값)이면 N−1개와 0개로 나뉘어 층이 N개가 돼요 |

## 이럴 땐 조심해요

- **퀵 정렬의 깊이**: 정렬된 입력에서는 재귀가 N층이라 1,000개에서 Python 재귀 한도에 걸렸어요. 실제 구현은 기준값을 무작위나 세 값의 중앙값으로 골라 이 경우를 피해요.
- **병합 정렬의 메모리**: 합칠 때 새 리스트가 필요해서 O(N) 추가 메모리를 써요. 퀵 정렬은 제자리로 짤 수 있어요.
- **삽입 정렬의 쓸모**: 거의 정렬된 입력이나 아주 작은 N에서는 가장 빨라요. 그래서 실제 정렬 라이브러리는 작은 구간에 삽입 정렬을 섞어 써요.
- **안정성**: 위 삽입·병합 코드는 같은 값이면 왼쪽 것을 먼저 둬서(`<=` 비교) 안정 정렬이에요. 퀵 정렬은 일반적으로 안정 정렬이 아니에요.

## 비슷한 것과 견줘 봐요

Python의 `sorted` 함수와 `list.sort` 메서드는 병합 정렬과 삽입 정렬을 섞은 Timsort 계열이고, 공식 HOWTO 문서는 정렬이 **안정**하다고 보장해요. 그래서 나이로 정렬하면 같은 나이끼리는 원래 순서가 남아요.

```python
people = [("kim", 30), ("lee", 25), ("park", 30), ("choi", 25)]
print(sorted(people, key=lambda p: p[1]))
print(sorted([10, 9, 1]))
```

실행 결과

```text
[('lee', 25), ('choi', 25), ('kim', 30), ('park', 30)]
[1, 9, 10]
```

::: fold
**JavaScript를 안다면**

`Array.prototype.sort` 메서드도 V8 v7.0부터 Timsort로 바뀌어 안정 정렬이에요(V8 블로그). 다른 점은 기본 비교예요. 비교 함수 없이 부르면 원소를 문자열로 바꿔 비교해요. Python은 숫자를 숫자로 비교해요.

```javascript
const a = [10, 9, 1];
console.log([...a].sort());                  // 비교 함수 없음: 문자열로 비교
console.log([...a].sort((p, q) => p - q));   // 숫자로 비교
```

실행 결과

```text
[ 1, 10, 9 ]
[ 1, 9, 10 ]
```
:::

## 스스로 확인해 봐요

::: check
삽입 정렬이 정렬된 입력에서 N−1번만 비교하는 이유를 내 말로 설명해 보세요.

새 원소마다 바로 왼쪽 원소와 한 번 비교하면, 이미 자기보다 작아서 멈춰요. 원소 N−1개가 한 번씩만 비교해요.
:::

::: check
퀵 정렬이 정렬된 입력에서 N²/2번쯤 비교하는 과정을 N = 4로 따라가 보세요.

[1, 2, 3, 4]에서 기준값 1과 나머지 3개를 비교하면 작은 쪽이 없고 큰 쪽은 [2, 3, 4]예요. 기준값 2와 2개 비교 → [3, 4]. 기준값 3과 1개 비교. 3 + 2 + 1 = 6 = 4 × 3 ÷ 2예요.
:::

::: check
안 보고 다시 해 보기: "점수 내림차순, 같으면 이름 오름차순"을 안정 정렬 두 번으로 하려면 어떤 순서로 정렬할까요?

덜 중요한 기준부터 해요. 이름 오름차순으로 먼저 정렬하고, 그다음 점수 내림차순으로 정렬하면 같은 점수끼리는 이름 순서가 남아요.
:::
