---
{
  "title": "계수 정렬",
  "titleEn": "Counting Sort",
  "summary": "값의 범위가 작으면 비교 없이 값마다 개수만 세어 O(N + K)에 정렬해요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["sorting","counting","linear-time"],
  "links": [
    {"to":"algorithms/sorting-compare","kind":"builds_on","reason":"비교 정렬(삽입·병합·퀵)이 N log N 근처에서 멈춘다는 걸 알아야, 비교를 아예 하지 않는 계수 정렬이 언제 이기는지 보여요."},
    {"to":"algorithms/comparison-sort-lower-bound","kind":"contrasts","reason":"비교 정렬의 N log N 하한은 '두 값을 비교해서만 정보를 얻는다'는 가정에서 나와요. 계수 정렬은 값을 칸 번호로 바로 써서 그 가정 밖에 있어요."},
    {"to":"algorithms/prefix-sum","kind":"then","reason":"계수 정렬의 개수 배열을 앞에서부터 누적 합으로 쌓으면 값마다 결과의 시작 자리가 나와서, 같은 값의 원래 순서를 지키는 안정 정렬이 돼요."},
    {"to":"algorithms/hash-table","kind":"related","reason":"값이 크거나 흩어져 있으면 계수 정렬의 리스트 칸 대신 해시 테이블(Counter)로 개수를 세고, 키만 정렬해서 같은 아이디어를 써요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §8.2 Counting sort","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

시험 점수 100만 개(0~100점)를 정렬한다고 해 볼게요. 비교 정렬은 약 100만 × 20번 비교해요(log₂100만 ≈ 19.9). 그런데 점수가 101가지뿐이라면, "0점이 몇 명, 1점이 몇 명, …"만 세면 정렬이 끝나지 않을까요? 100만 번 세고 101칸을 읽으면 돼요. 값의 범위가 작을 때는 **비교하지 않고 세는 쪽**이 훨씬 빨라요.

## 이름부터 알고 가요

- **계수 정렬(Counting Sort)**: 값마다 몇 번 나왔는지 세고, 작은 값부터 그 횟수만큼 내놓는 정렬이에요.
- **K**: 값이 가질 수 있는 종류의 수(값의 범위)예요. 값이 0~9면 K = 10이에요.
- **개수 배열(count array)**: 칸 번호가 값이고, 칸 내용이 그 값의 등장 횟수인 길이 K짜리 리스트예요.
- **안정 정렬(Stable Sort)**: 키가 같은 원소들의 원래 순서를 지키는 정렬이에요. 점수 말고 이름처럼 다른 정보가 붙어 있을 때 중요해요.

비유하면 투표함 개표예요. 표를 서로 비교해서 줄 세우지 않고, 후보마다 바구니를 하나씩 두고 표를 던져 넣은 뒤 바구니에 든 표 수만 읽어요.

## 한 칸씩 따라가 봐요

처음엔 리스트 `a = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]` 하나가 있고, 값의 범위는 0~9예요. 개수 배열 10칸은 모두 0이에요. 한 번의 사건은 "원소 하나 읽기", 규칙은 "그 값의 칸을 1 올리기"예요.

::: sketch
```json
{"caption": "a = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]의 개수를 세고 작은 값부터 꺼내기", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "la", "type": "text", "x": 24, "y": 74.0, "size": 20, "tone": "mute", "label": "a"}, {"id": "lc", "type": "text", "x": 24, "y": 172.0, "size": 20, "tone": "mute", "label": "개수"}, {"id": "lv", "type": "text", "x": 24, "y": 216, "size": 18, "tone": "mute", "label": "값"}, {"id": "v0", "type": "text", "x": 113.0, "y": 216, "size": 18, "tone": "mute", "label": "0"}, {"id": "v1", "type": "text", "x": 165.0, "y": 216, "size": 18, "tone": "mute", "label": "1"}, {"id": "v2", "type": "text", "x": 217.0, "y": 216, "size": 18, "tone": "mute", "label": "2"}, {"id": "v3", "type": "text", "x": 269.0, "y": 216, "size": 18, "tone": "mute", "label": "3"}, {"id": "v4", "type": "text", "x": 321.0, "y": 216, "size": 18, "tone": "mute", "label": "4"}, {"id": "v5", "type": "text", "x": 373.0, "y": 216, "size": 18, "tone": "mute", "label": "5"}, {"id": "v6", "type": "text", "x": 425.0, "y": 216, "size": 18, "tone": "mute", "label": "6"}, {"id": "v7", "type": "text", "x": 477.0, "y": 216, "size": 18, "tone": "mute", "label": "7"}, {"id": "v8", "type": "text", "x": 529.0, "y": 216, "size": 18, "tone": "mute", "label": "8"}, {"id": "v9", "type": "text", "x": 581.0, "y": 216, "size": 18, "tone": "mute", "label": "9"}, {"id": "a0", "type": "box", "x": 96, "y": 52, "w": 44, "h": 44, "label": "3"}, {"id": "a1", "type": "box", "x": 148, "y": 52, "w": 44, "h": 44, "label": "1"}, {"id": "a2", "type": "box", "x": 200, "y": 52, "w": 44, "h": 44, "label": "4"}, {"id": "a3", "type": "box", "x": 252, "y": 52, "w": 44, "h": 44, "label": "1"}, {"id": "a4", "type": "box", "x": 304, "y": 52, "w": 44, "h": 44, "label": "5"}, {"id": "a5", "type": "box", "x": 356, "y": 52, "w": 44, "h": 44, "label": "9"}, {"id": "a6", "type": "box", "x": 408, "y": 52, "w": 44, "h": 44, "label": "2"}, {"id": "a7", "type": "box", "x": 460, "y": 52, "w": 44, "h": 44, "label": "6"}, {"id": "a8", "type": "box", "x": 512, "y": 52, "w": 44, "h": 44, "label": "5"}, {"id": "a9", "type": "box", "x": 564, "y": 52, "w": 44, "h": 44, "label": "3"}, {"id": "c0", "type": "box", "x": 96, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c2", "type": "box", "x": 200, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c5", "type": "box", "x": 356, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c6", "type": "box", "x": 408, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c7", "type": "box", "x": 460, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c8", "type": "box", "x": 512, "y": 150, "w": 44, "h": 44, "label": "0"}, {"id": "c9", "type": "box", "x": 564, "y": 150, "w": 44, "h": 44, "label": "0"}], "note": "값의 범위가 0~9이라 개수 칸을 10개 만들어요. 칸 번호가 곧 값이에요. 아직 아무것도 안 읽어서 모두 0이에요.", "guess": {"ask": "첫 값(3)을 읽으면 몇 번 칸이 1이 될까요?", "choices": ["0", "1", "3"], "answer": ["3"]}}, {"title": "3 읽기", "add": [{"id": "a0", "type": "box", "x": 96, "y": 52, "w": 44, "h": 44, "label": "3", "tone": "red"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "값 3을 읽었어요. 비교는 하지 않고 3번 칸을 1 올려요. 이제 3번 칸은 **1**이에요.", "guess": {"ask": "다음 값(1)을 읽으면 몇 번 칸이 바뀔까요?", "choices": ["1", "2", "3"], "answer": ["1"]}}, {"title": "1 읽기", "add": [{"id": "a0", "type": "box", "x": 96, "y": 52, "w": 44, "h": 44, "label": "3", "tone": "gray"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "1"}, {"id": "a1", "type": "box", "x": 148, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "red"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "값 1을 읽었어요. 비교는 하지 않고 1번 칸을 1 올려요. 이제 1번 칸은 **1**이에요."}, {"title": "4 읽기", "add": [{"id": "a1", "type": "box", "x": 148, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "gray"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "1"}, {"id": "a2", "type": "box", "x": 200, "y": 52, "w": 44, "h": 44, "label": "4", "tone": "red"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "값 4를 읽었어요. 비교는 하지 않고 4번 칸을 1 올려요. 이제 4번 칸은 **1**이에요.", "guess": {"ask": "다음 값(1)을 읽으면 1번 칸은 얼마가 될까요?", "choices": ["1", "2", "3"], "answer": ["2"]}}, {"title": "1 읽기", "add": [{"id": "a2", "type": "box", "x": 200, "y": 52, "w": 44, "h": 44, "label": "4", "tone": "gray"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "1"}, {"id": "a3", "type": "box", "x": 252, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "red"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "red", "fill": "hachure"}], "note": "값 1을 또 읽었어요. 1번 칸을 하나 더 올려서 **2**가 돼요. 같은 값이 몇 번 나왔는지가 그대로 남아요."}, {"title": "나머지 읽기", "add": [{"id": "a3", "type": "box", "x": 252, "y": 52, "w": 44, "h": 44, "label": "1", "tone": "gray"}, {"id": "a4", "type": "box", "x": 304, "y": 52, "w": 44, "h": 44, "label": "5", "tone": "gray"}, {"id": "a5", "type": "box", "x": 356, "y": 52, "w": 44, "h": 44, "label": "9", "tone": "gray"}, {"id": "a6", "type": "box", "x": 408, "y": 52, "w": 44, "h": 44, "label": "2", "tone": "gray"}, {"id": "a7", "type": "box", "x": 460, "y": 52, "w": 44, "h": 44, "label": "6", "tone": "gray"}, {"id": "a8", "type": "box", "x": 512, "y": 52, "w": 44, "h": 44, "label": "5", "tone": "gray"}, {"id": "a9", "type": "box", "x": 564, "y": 52, "w": 44, "h": 44, "label": "3", "tone": "gray"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "2"}, {"id": "c2", "type": "box", "x": 200, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c5", "type": "box", "x": 356, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 408, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 564, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "red", "fill": "hachure"}], "note": "나머지 5, 9, 2, 6, 5, 3도 같은 규칙으로 세요. 빨간 칸이 이번에 올라간 칸이에요. 값 10개를 한 번씩 읽어서 O(N)이에요.", "guess": {"ask": "결과의 맨 앞 세 칸은 무엇일까요?", "choices": ["1, 1, 2", "1, 2, 3", "0, 1, 1"], "answer": ["1, 1, 2"]}}, {"title": "꺼내 쓰기", "add": [{"id": "c0", "type": "box", "x": 96, "y": 150, "w": 44, "h": 44, "label": "0", "tone": "gray"}, {"id": "c1", "type": "box", "x": 148, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "blue"}, {"id": "c2", "type": "box", "x": 200, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "c3", "type": "box", "x": 252, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "blue"}, {"id": "c4", "type": "box", "x": 304, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "c5", "type": "box", "x": 356, "y": 150, "w": 44, "h": 44, "label": "2", "tone": "blue"}, {"id": "c6", "type": "box", "x": 408, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "c7", "type": "box", "x": 460, "y": 150, "w": 44, "h": 44, "label": "0", "tone": "gray"}, {"id": "c8", "type": "box", "x": 512, "y": 150, "w": 44, "h": 44, "label": "0", "tone": "gray"}, {"id": "c9", "type": "box", "x": 564, "y": 150, "w": 44, "h": 44, "label": "1", "tone": "blue"}, {"id": "lo", "type": "text", "x": 24, "y": 312.0, "size": 20, "tone": "mute", "label": "결과"}, {"id": "o0", "type": "box", "x": 96, "y": 290, "w": 44, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 148, "y": 290, "w": 44, "h": 44, "label": "1", "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 200, "y": 290, "w": 44, "h": 44, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "o3", "type": "box", "x": 252, "y": 290, "w": 44, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "o4", "type": "box", "x": 304, "y": 290, "w": 44, "h": 44, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "o5", "type": "box", "x": 356, "y": 290, "w": 44, "h": 44, "label": "4", "tone": "blue", "fill": "hachure"}, {"id": "o6", "type": "box", "x": 408, "y": 290, "w": 44, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "o7", "type": "box", "x": 460, "y": 290, "w": 44, "h": 44, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "o8", "type": "box", "x": 512, "y": 290, "w": 44, "h": 44, "label": "6", "tone": "blue", "fill": "hachure"}, {"id": "o9", "type": "box", "x": 564, "y": 290, "w": 44, "h": 44, "label": "9", "tone": "blue", "fill": "hachure"}], "note": "0번 칸부터 차례로, 적힌 개수만큼 그 값을 써요. 1을 2번, 2를 1번, 3을 2번… 칸 10개를 한 번 훑으니 O(K)이고, 모두 합쳐 ==O(N + K)==예요. 비교는 한 번도 안 했어요."}]}
```
:::

빨간 칸은 방금 읽은 원소와 그때 올라간 개수 칸이에요. 회색 칸은 이미 읽은 원소예요. 개수 칸 아래 숫자가 그 칸이 맡은 값이에요.

```python
a = [3, 1, 4, 1, 5, 9, 2, 6, 5, 3]
K = 10                                   # 값의 범위: 0 ~ 9

count = [0] * K
for x in a:
    count[x] += 1                        # 값마다 몇 번 나왔나
print("개수:", count)

out = []
for v in range(K):
    out.extend([v] * count[v])           # 작은 값부터 개수만큼 꺼냄
print("정렬:", out)
```

실행 결과

```text
개수: [0, 2, 1, 2, 1, 2, 1, 0, 0, 1]
정렬: [1, 1, 2, 3, 3, 4, 5, 5, 6, 9]
```

값만 정렬하면 개수만큼 다시 쓰면 끝이에요. 그런데 이름처럼 다른 정보가 붙어 있으면 원소 자체를 옮겨야 해요. 그때는 개수를 앞에서부터 누적해서 "그 점수가 들어갈 첫 자리"를 구해요. 0점이 1명이니 1점은 1번 자리부터, 1점이 2명이니 2점은 3번 자리부터예요.

```python
people = [(2, "kim"), (1, "lee"), (2, "park"), (0, "choi"), (1, "jung")]
cnt = [0] * 3
for score, _ in people:
    cnt[score] += 1
pos = [0] * 3                            # 점수 v가 들어갈 첫 자리 = 더 작은 점수의 개수 합
for v in range(1, 3):
    pos[v] = pos[v - 1] + cnt[v - 1]
print("시작 자리:", pos)
res = [None] * len(people)
for score, name in people:               # 앞에서부터 놓으니 같은 점수는 원래 순서 유지
    res[pos[score]] = (score, name)
    pos[score] += 1
print(res)
```

실행 결과

```text
시작 자리: [0, 1, 3]
[(0, 'choi'), (1, 'lee'), (1, 'jung'), (2, 'kim'), (2, 'park')]
```

원소를 앞에서부터 읽어 제자리에 놓고 자리를 한 칸 옮기니까, 같은 점수의 lee와 jung, kim과 park가 원래 순서대로 남아요.

## 왜 이렇게 돼요?

1. 값의 종류가 K개뿐이면, 정렬된 결과는 "값마다 몇 개인가"만으로 완전히 정해져요. 같은 값끼리는 구별할 필요가 없으니까요.
2. 세기는 원소마다 칸 하나를 1 올리는 일이라 전체 O(N)이고, 결과를 쓰려고 K칸을 훑는 데 O(K)예요. 합쳐서 O(N + K)예요.
3. 다른 정보가 붙어 있으면 누적한 개수가 "그 값이 들어갈 첫 자리"가 되고, 원소를 앞에서부터 놓으면 같은 값의 원래 순서가 지켜져요.

## 이럴 땐 조심해요

- **값의 범위(K)가 크면 손해예요**: 값이 0~10억이면 개수 배열이 10억 칸이라 메모리부터 모자라요. 값의 범위가 원소 수(N)보다 훨씬 크면 비교 정렬이 나아요.
- **음수는 옮겨서 써요**: 칸 번호는 0부터라서 최솟값을 빼서 옮겨요(`count[x - min_value]` 꼴).
- **실수나 문자열은 그대로 못 써요**: 정수로 바꿀 수 있을 때만 써요. 예를 들어 소수 둘째 자리까지인 값은 100배 해요.
- **흩어진 큰 값은 Counter로**: `Counter(a)` 호출로 세고 키만 정렬하면, 서로 다른 값이 D개일 때 O(N + D log D)예요.

## 비슷한 것과 견줘 봐요

비교 정렬은 "a < b인가?"라는 예·아니오 질문으로만 순서를 알아내서 N log N이라는 하한이 있어요. 계수 정렬은 값을 칸 번호로 바로 써서 그 하한에 묶이지 않아요. 대신 "값의 범위가 작다"는 추가 정보가 필요해요. 공짜 점심은 없죠.

::: fold
**JavaScript를 안다면**

- 개수 배열은 `new Array(K).fill(0)` 배열로 똑같이 만들어요.
- 값 범위가 작으면 `Uint32Array` 같은 타입 배열이 더 가벼워요. 처음부터 0으로 채워져 있어요.
- Counter 대신 `Map` 객체로 세고, 키를 꺼내 숫자 비교 함수로 정렬해요.
:::

## 스스로 확인해 봐요

::: check
`[2, 0, 2, 1]` 리스트를 계수 정렬할 때 개수 배열과 결과는 무엇일까요?

개수 배열은 [1, 1, 2](0이 1개, 1이 1개, 2가 2개)이고, 결과는 [0, 1, 2, 2]예요.
:::

::: check
N = 100만, 값 범위 0~10억인 정수를 정렬할 때 계수 정렬을 쓰면 안 되는 이유와 대안을 내 말로 말해 보세요.

개수 배열이 10억 칸 필요해서 메모리와 시간이 원소 수(N)가 아니라 값의 범위(K)에 끌려가요. 비교 정렬(`sorted` 함수, O(N log N))을 쓰거나, 서로 다른 값이 적으면 Counter 객체로 세고 키만 정렬해요.
:::

::: check
안 보고 다시 해 보기: 그림을 덮고 `[3, 1, 4, 1]`까지 읽었을 때의 개수 배열 0~4번 칸을 적어 보세요.

0, 2, 0, 1, 1이에요. 1이 두 번, 3과 4가 한 번씩 나왔어요.
:::
