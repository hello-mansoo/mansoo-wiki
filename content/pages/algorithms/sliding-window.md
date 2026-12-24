---
{
  "title": "슬라이딩 윈도우",
  "titleEn": "Sliding Window",
  "summary": "연속 구간을 창으로 들고 다니며 한쪽에서 넣고 다른 쪽에서 빼요. 구간마다 처음부터 다시 세지 않아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["sliding-window","two-pointers","subarray"],
  "links": [
    {"to":"algorithms/two-pointers","kind":"builds_on","reason":"슬라이딩 윈도우의 왼쪽 끝과 오른쪽 끝이 투 포인터예요. 둘 다 오른쪽으로만 가기 때문에 전체가 O(N)이에요."},
    {"to":"algorithms/hash-table","kind":"builds_on","reason":"창 안에 어떤 글자가 어디 있는지를 해시 테이블(dict)로 들고 있어야, 슬라이딩 윈도우를 밀 때마다 겹침을 O(1)에 판단해요."},
    {"to":"data-db/window-functions","kind":"related","reason":"SQL 윈도 함수의 ROWS BETWEEN 2 PRECEDING AND CURRENT ROW는 행마다 길이 3인 고정 창을 한 칸씩 밀며 합·평균을 내는, 슬라이딩 윈도우와 같은 계산이에요."},
    {"to":"stocks/momentum-mean-reversion","kind":"related","reason":"주가의 20일 이동 평균은 길이 20인 슬라이딩 윈도우를 하루씩 밀며 새 날을 넣고 가장 오래된 날을 빼는 고정 창 평균이에요."}
  ],
  "sources": [
    {"title":"Competitive Programmer's Handbook, §8.1 Two pointers method; §8.3 Sliding window minimum","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"길이 3인 연속 구간 중 합이 가장 큰 것", "합이 12 이상인 가장 짧은 연속 구간", "같은 글자가 없는 가장 긴 부분 문자열". 셋 다 **연속 구간**을 물어요. 시작과 끝을 모두 바꿔 보면 구간이 N²/2개쯤이고, 구간마다 다시 더하면 일이 더 늘어나요. 그런데 옆 구간은 지금 구간과 거의 같지 않나요? 한쪽 끝 하나가 들어오고 다른 쪽 끝 하나가 나갈 뿐이에요. 그 **차이만 반영하면** 구간마다 처음부터 계산할 필요가 없어요.

## 이름부터 알고 가요

- **슬라이딩 윈도우(Sliding Window)**: 배열 위의 연속 구간(창)을 한 칸씩 옮기면서, 들어온 원소와 나간 원소만으로 창의 값(합, 개수)을 고치는 방법이에요.
- **고정 창(Fixed-size Window)**: 길이(k)가 정해진 창이에요. 오른쪽에서 하나 넣으면 왼쪽에서 하나 빼요.
- **가변 창(Variable-size Window)**: 조건에 따라 길이가 바뀌는 창이에요. 오른쪽 끝은 하나씩 넓히고, 조건을 만족하는(또는 어기는) 동안 왼쪽 끝을 줄여요.
- **창 상태(Window State)**: 창 안의 합, 글자별 위치처럼 창과 함께 들고 다니는 값이에요.

비유하면 기차 창밖 풍경이에요. 기차가 한 칸 움직이면 앞쪽에 새 나무 하나가 보이고 뒤쪽 나무 하나가 사라져요. 나머지 풍경은 그대로죠.

## 한 칸씩 따라가 봐요

처음엔 수열 `[1, 3, 2, 5, 1, 1, 2, 3]` 하나와 길이 3인 창이 있어요. 첫 창 `[1, 3, 2]`만 다 더하면(합 6) 그다음부터 규칙은 하나예요. **창을 한 칸 밀 때, 들어온 값을 더하고 나간 값을 빼요.**

::: sketch
```json
{"caption": "길이 3인 창을 [1, 3, 2, 5, 1, 1, 2, 3] 위로 한 칸씩 밀기", "kind": "frames", "width": 640, "height": 360, "frames": [{"title": "첫 창", "add": [{"id": "ix0", "type": "text", "x": 83.0, "y": 82, "size": 18, "tone": "mute", "label": "0"}, {"id": "ix1", "type": "text", "x": 149.0, "y": 82, "size": 18, "tone": "mute", "label": "1"}, {"id": "ix2", "type": "text", "x": 215.0, "y": 82, "size": 18, "tone": "mute", "label": "2"}, {"id": "ix3", "type": "text", "x": 281.0, "y": 82, "size": 18, "tone": "mute", "label": "3"}, {"id": "ix4", "type": "text", "x": 347.0, "y": 82, "size": 18, "tone": "mute", "label": "4"}, {"id": "ix5", "type": "text", "x": 413.0, "y": 82, "size": 18, "tone": "mute", "label": "5"}, {"id": "ix6", "type": "text", "x": 479.0, "y": 82, "size": 18, "tone": "mute", "label": "6"}, {"id": "ix7", "type": "text", "x": 545.0, "y": 82, "size": 18, "tone": "mute", "label": "7"}, {"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a7", "type": "box", "x": 522, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "win", "type": "box", "x": 53, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "ink", "label": "창의 합: 1 + 3 + 2 = 6"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "지금까지 최대: 6"}], "note": "길이 3인 첫 창은 처음 한 번만 다 더해요. 1 + 3 + 2 = 6이에요. 지금까지 최대도 6이에요.", "guess": {"ask": "창을 한 칸 밀면 합은 얼마일까요? (들어옴 5, 나감 1)", "choices": ["9", "10", "11"], "answer": ["10"]}}, {"title": "1~3번 창", "add": [{"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "gray"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 119, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "창의 합: 6 + 5 − 1 = 10"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "지금까지 최대: 10"}, {"id": "inl", "type": "text", "x": 272.0, "y": 188, "size": 19, "tone": "red", "label": "+5"}, {"id": "outl", "type": "text", "x": 74.0, "y": 188, "size": 19, "tone": "mute", "label": "−1"}], "note": "창을 한 칸 밀어요. 들어온 5를 더하고 나간 1을 빼면 6 + 5 − 1 = 10. 최대가 ==**10**==으로 바뀌어요.", "guess": {"ask": "창을 한 칸 밀면 합은 얼마일까요? (들어옴 1, 나감 3)", "choices": ["7", "8", "11"], "answer": ["8"]}}, {"title": "2~4번 창", "add": [{"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "gray"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "gray"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 185, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "창의 합: 10 + 1 − 3 = 8"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "지금까지 최대: 10"}, {"id": "inl", "type": "text", "x": 338.0, "y": 188, "size": 19, "tone": "red", "label": "+1"}, {"id": "outl", "type": "text", "x": 140.0, "y": 188, "size": 19, "tone": "mute", "label": "−3"}], "note": "들어온 1을 더하고 나간 3을 빼요. 10 + 1 − 3 = 8. 가운데 칸은 다시 더하지 않아요. 최대는 그대로 10이에요."}, {"title": "3~5번 창", "add": [{"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "gray"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "gray"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 251, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "창의 합: 8 + 1 − 2 = 7"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "지금까지 최대: 10"}, {"id": "inl", "type": "text", "x": 404.0, "y": 188, "size": 19, "tone": "red", "label": "+1"}, {"id": "outl", "type": "text", "x": 206.0, "y": 188, "size": 19, "tone": "mute", "label": "−2"}], "note": "들어온 1을 더하고 나간 2를 빼요. 8 + 1 − 2 = 7. 가운데 칸은 다시 더하지 않아요. 최대는 그대로 10이에요.", "guess": {"ask": "창을 한 칸 밀면 합은 얼마일까요? (들어옴 2, 나감 5)", "choices": ["3", "4", "9"], "answer": ["4"]}}, {"title": "4~6번 창", "add": [{"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "gray"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "gray"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 317, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "창의 합: 7 + 2 − 5 = 4"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "지금까지 최대: 10"}, {"id": "inl", "type": "text", "x": 470.0, "y": 188, "size": 19, "tone": "red", "label": "+2"}, {"id": "outl", "type": "text", "x": 272.0, "y": 188, "size": 19, "tone": "mute", "label": "−5"}], "note": "들어온 2를 더하고 나간 5를 빼요. 7 + 2 − 5 = 4. 가운데 칸은 다시 더하지 않아요. 최대는 그대로 10이에요.", "guess": {"ask": "마지막 창까지 보면 최대 합은?", "choices": ["6", "10", "11"], "answer": ["10"]}}, {"title": "5~7번 창", "add": [{"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "gray"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1", "tone": "gray"}, {"id": "a7", "type": "box", "x": 522, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "win", "type": "box", "x": 383, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "tone": "red", "label": "창의 합: 4 + 3 − 1 = 6"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "지금까지 최대: 10"}, {"id": "inl", "type": "text", "x": 536.0, "y": 188, "size": 19, "tone": "red", "label": "+3"}, {"id": "outl", "type": "text", "x": 338.0, "y": 188, "size": 19, "tone": "mute", "label": "−1"}], "note": "들어온 3을 더하고 나간 1을 빼요. 4 + 3 − 1 = 6. 가운데 칸은 다시 더하지 않아요. 최대는 그대로 10이에요."}, {"title": "정리", "remove": ["inl", "outl"], "add": [{"id": "a0", "type": "box", "x": 60, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5"}, {"id": "a4", "type": "box", "x": 324, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a5", "type": "box", "x": 390, "y": 110, "w": 56, "h": 52, "label": "1"}, {"id": "a6", "type": "box", "x": 456, "y": 110, "w": 56, "h": 52, "label": "2"}, {"id": "a7", "type": "box", "x": 522, "y": 110, "w": 56, "h": 52, "label": "3"}, {"id": "a1", "type": "box", "x": 126, "y": 110, "w": 56, "h": 52, "label": "3", "tone": "blue", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 192, "y": 110, "w": 56, "h": 52, "label": "2", "tone": "blue", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 258, "y": 110, "w": 56, "h": 52, "label": "5", "tone": "blue", "fill": "hachure"}, {"id": "win", "type": "box", "x": 119, "y": 101, "w": 202, "h": 70, "tone": "blue"}, {"id": "calc", "type": "text", "x": 60, "y": 236, "size": 22, "label": "창 6개, 덧셈·뺄셈은 창마다 한 번씩"}, {"id": "best", "type": "text", "x": 60, "y": 280, "size": 22, "tone": "blue", "label": "가장 큰 합: 3 + 2 + 5 = 10"}], "note": "가장 큰 창은 1~3번, 합 ==**10**==이에요. 창마다 처음부터 더하면 3번씩이지만, 밀면서 고치면 창마다 2번이라 전체 O(N)이에요."}]}
```
:::

파란 테두리가 지금 창이에요. 빨간 칸은 방금 들어온 값, 회색 칸은 나간 값이에요. 마지막 그림의 파란 칸이 합이 가장 큰 창이에요.

```python
a, k = [1, 3, 2, 5, 1, 1, 2, 3], 3
s = sum(a[:k])                        # 첫 창 [1, 3, 2]
best = s
for i in range(k, len(a)):
    s += a[i] - a[i - k]              # 오른쪽 하나 넣고 왼쪽 하나 빼기
    best = max(best, s)
print("길이 3 창의 최대 합:", best)
```

실행 결과

```text
길이 3 창의 최대 합: 10
```

**가변 창**은 오른쪽 끝을 하나씩 넓히다가 조건(합 12 이상)을 만족하면, 만족하는 동안 왼쪽을 빼며 길이를 기록해요. **글자 창**은 dict에 글자마다 마지막으로 본 위치를 적고, 창 안에서 같은 글자가 다시 나오면 왼쪽 끝을 그 다음 칸으로 당겨요.

```python
b, S = [2, 3, 1, 2, 4, 3, 7, 1], 12   # 합이 S 이상인 가장 짧은 구간
best, total, left = len(b) + 1, 0, 0
for right in range(len(b)):
    total += b[right]                 # 창을 오른쪽으로 넓히고
    while total >= S:                 # 조건을 만족하는 동안 왼쪽을 줄여 봄
        best = min(best, right - left + 1)
        print(f"  창 {b[left:right + 1]} 합 {total} 길이 {right - left + 1}")
        total -= b[left]
        left += 1
print("가장 짧은 길이:", best if best <= len(b) else 0)

text = "abcabcbb"                     # 같은 글자가 없는 가장 긴 부분 문자열
last, left, longest = {}, 0, 0
for right, ch in enumerate(text):
    if ch in last and last[ch] >= left:
        left = last[ch] + 1           # 겹친 글자 바로 다음으로 왼쪽을 당김
    last[ch] = right
    longest = max(longest, right - left + 1)
print("겹치지 않는 가장 긴 길이:", longest)
```

실행 결과

```text
  창 [2, 3, 1, 2, 4] 합 12 길이 5
  창 [3, 1, 2, 4, 3] 합 13 길이 5
  창 [1, 2, 4, 3, 7] 합 17 길이 5
  창 [2, 4, 3, 7] 합 16 길이 4
  창 [4, 3, 7] 합 14 길이 3
가장 짧은 길이: 3
겹치지 않는 가장 긴 길이: 3
```

출력의 다섯 창이 조건을 만족한 순간들이고, 가장 짧은 것은 [4, 3, 7]이에요.

## 왜 이렇게 돼요?

1. 이웃한 두 창은 양끝 원소 하나씩만 달라요. 그래서 창의 합은 들어온 값을 더하고 나간 값을 빼면 돼요.
2. 가변 창에서 왼쪽 끝을 되돌리지 않아도 되는 이유가 있어요. 원소가 모두 양수면, 어떤 왼쪽 끝에서 조건을 만족하는 가장 가까운 오른쪽 끝을 찾은 뒤에는 더 먼 오른쪽 끝과 짝지어 봐야 창만 길어져요.
3. 오른쪽 끝은 N번, 왼쪽 끝은 되돌아가지 않아 N번 이하로 움직여요. 안쪽 while 반복이 있어도 합쳐 2N 이하라서 O(N)이에요.

## 이럴 땐 조심해요

- **음수가 있으면 가변 창이 깨져요**: 왼쪽을 빼면 합이 줄어든다는 보장이 없어요(음수를 빼면 커져요). 그땐 누적 합과 dict 객체로 바꿔요.
- **창의 최댓값·최솟값은 빼기로 못 고쳐요**: 합은 빼서 되돌릴 수 있지만, 최댓값은 나간 값이 최대였는지 알 수 없어요. 후보를 순서대로 유지하는 단조 덱(monotonic deque)이 필요해요.
- **답이 없을 때**: 조건을 만족하는 창이 하나도 없으면 돌려줄 값(위에서는 0)을 따로 정해요. "아직 없음"을 N+1로 두는 이유예요.
- **`last[ch] >= left` 확인을 빼먹지 마요**: 창 밖(왼쪽)에서 본 글자까지 겹침으로 치면 왼쪽 끝이 뒤로 돌아가서 틀려요.

## 비슷한 것과 견줘 봐요

양끝에서 모이는 투 포인터는 "짝"을 찾고, 같은 방향으로 가는 슬라이딩 윈도우는 두 포인터 **사이의 구간 전체**를 상태로 들고 다녀요. 누적 합과 비교하면, 고정 창의 합은 `pre[i + k] - pre[i]` 식으로도 구해지지만, 창 방식은 누적 표 없이 변수 하나로 돼요.

::: fold
**JavaScript를 안다면**

- 오른쪽 끝을 `for` 반복으로 한 칸씩 옮기는 같은 코드를 써요.
- 글자 창의 dict 객체는 `Map` 객체로 바꿔요. `last.has(ch) && last.get(ch) >= left` 조건이 같은 일을 해요.
- 문자열 슬라이스는 `text.slice(left, right + 1)` 호출이에요.
:::

## 스스로 확인해 봐요

::: check
배열 `[4, 2, 7, 1, 8]` 위에서 길이 2 창의 합을 차례로 말하고 최댓값을 골라 보세요. 창을 밀 때마다 무엇을 더하고 빼나요?

[4, 2] 6 → 7을 넣고 4를 빼서 [2, 7] 9 → 1을 넣고 2를 빼서 [7, 1] 8 → 8을 넣고 7을 빼서 [1, 8] 9. 최댓값은 9예요.
:::

::: check
"abba"에서 겹치지 않는 가장 긴 길이를 구할 때 `last[ch] >= left` 조건이 왜 필요한지 내 말로 설명해 보세요.

마지막 글자 a(위치 3)를 볼 때, 그 글자를 마지막으로 본 위치는 0인데, 왼쪽 끝은 이미 b 때문에 2로 옮겨져 있어요. 조건 없이 left = 0 + 1로 당기면 왼쪽 끝이 뒤로 돌아가 길이를 3으로 잘못 세요. 답은 2예요.
:::

::: check
안 보고 다시 해 보기: 그림을 덮고, 같은 수열에서 창이 [5, 1, 1]일 때 합과, 다음 창으로 밀 때 더하고 빼는 값을 말해 보세요.

[5, 1, 1]의 합은 7이에요. 다음 창으로 가면 2를 더하고 5를 빼서 4가 돼요.
:::
