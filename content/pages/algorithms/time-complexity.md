---
{
  "title": "시간 복잡도",
  "titleEn": "Time Complexity · Big-O Notation",
  "summary": "입력이 커질 때 일하는 횟수가 늘어나는 모양을 보고, 돌려 보기 전에 시간을 가늠해요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["complexity","big-o","analysis"],
  "links": [
    {"to":"algorithms/choose-by-input-size","kind":"then","reason":"복잡도 식에 문제의 N 최댓값을 넣어 예산(약 2천만 번) 안인지 보면, 쓸 수 있는 풀이를 거꾸로 고를 수 있어요."},
    {"to":"algorithms/space-complexity","kind":"then","reason":"같은 '늘어나는 모양' 표기를 일하는 횟수 대신 차지하는 메모리 칸 수에 쓴 거예요."},
    {"to":"algorithms/binary-search","kind":"then","reason":"O(log N)은 한 번 볼 때마다 후보를 반씩 버리는 과정에서 나와요. 이분 탐색이 바로 그 과정이에요."},
    {"to":"algorithms/hash-table","kind":"then","reason":"반복문 안의 'x in 리스트'(O(N))를 집합의 해시 조회(평균 O(1))로 바꾸면 전체가 O(N²)에서 O(N)이 돼요."},
    {"to":"python/builtin-collections","kind":"related","reason":"한 줄짜리 연산이 O(1)인지 O(N)인지는 list·dict·set이 안에서 데이터를 어떻게 놓는지가 정해요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., Ch. 3 Characterizing Running Times","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Competitive Programmer's Handbook, Ch. 2 Time complexity","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"},
    {"title":"TimeComplexity — Python Wiki","url":"https://wiki.python.org/moin/TimeComplexity","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

예시 입력에선 0.01초 만에 끝났는데, 왜 채점에선 시간 초과가 날까요?

코딩 테스트의 숨은 테스트에는 제한에 적힌 **가장 큰 입력**이 들어 있어요. 그것도 보통 1~2초 안에 끝나야 해요. 단어 5개에서 순식간이던 코드가 단어 10만 개에서는 몇 분씩 걸리기도 해요.

가장 큰 입력을 매번 만들어 돌려 볼 수는 없죠. 그래서 **코드를 읽기만 하고** "입력이 커지면 일이 얼마나 늘어날까"를 가늠하는 도구가 필요해요. 그 도구가 시간 복잡도이고, 늘어나는 모양을 짧게 적는 방법이 빅오 표기법이에요.

## 이름부터 알고 가요

- **시간 복잡도(Time Complexity)**: 입력 크기에 따라 기본 연산(비교 한 번, 더하기 한 번, 칸 하나 읽기)을 몇 번 하는지 나타낸 것.
- **입력 크기(N)**: 원소 개수, 단어 수처럼 문제의 크기를 나타내는 수. 보통 글자 N으로 줄여 써요.
- **빅오 표기법(Big-O Notation)**: 일하는 횟수가 N에 따라 늘어나는 **모양**만 적는 표기. 정확히 3N + 5번이면 O(N)이라고 쓰고 "오 엔"이라고 읽어요. 정식 정의는 "N이 충분히 크면, 어떤 상수를 곱한 함수가 위에서 눌러 준다"예요. 그래서 상한(upper bound)이라고도 불러요.
- **N²(N 제곱)**: N에 N을 곱한 수. N이 4면 16이에요.
- **log N(로그 N)**: N을 반으로 몇 번 자르면 1이 되는지 나타내는 수. N이 16이면 16 → 8 → 4 → 2 → 1, 네 번이에요.
- **최악의 경우(Worst Case)**: 크기가 같은 입력 중 가장 오래 걸리는 입력. 숨은 테스트에 이런 입력이 들어 있으니 보통 최악을 기준으로 세요.
- **평균 O(1)**: 대부분은 한 번에 끝나지만, 드물게 더 걸리는 경우(해시 충돌)도 있다는 뜻이에요.

반 학생 N명이 모두 서로 한 번씩 악수한다고 해 볼까요? 한 명을 부르는 건 몇 명이든 한 번(O(1)), 출석을 부르는 건 N번(O(N)), 모두 서로 악수하는 건 N × (N − 1) ÷ 2번(O(N²))이에요. 학생이 두 배가 되면 출석은 두 배, 악수는 약 네 배로 늘어요.

## 처음엔 이렇게 생겼어요

리스트 [3, 1, 4, 2] 안에서 **합이 5인 두 수의 쌍**을 세 볼게요. 모든 쌍을 하나씩 더해 보는 코드에, 비교한 횟수를 세는 `ops` 변수를 붙였어요.

```python
def count_pairs(a, k):
    ops = 0                      # 비교한 횟수
    cnt = 0                      # 찾은 쌍의 수
    n = len(a)
    for i in range(n):
        for j in range(i + 1, n):
            ops += 1
            if a[i] + a[j] == k:
                cnt += 1
    return cnt, ops

print(count_pairs([3, 1, 4, 2], 5))   # (찾은 쌍, 비교 횟수)
```

실행 결과

```text
(2, 6)
```

호출 직전에는 비교 횟수도, 찾은 쌍도 0이에요. 이 두 숫자가 (2, 6)까지 어떻게 쌓이는지 아래 그림에서 따라가 봐요.

## 한 칸씩 따라가 봐요

규칙은 하나예요. **바깥 반복은 칸을 하나씩 고르고(i), 안쪽 반복은 그 칸 뒤에 있는 칸들과 하나씩 더해 봐요.**

::: sketch
```json
{"caption": "리스트 [3, 1, 4, 2]에서 모든 쌍을 비교하기", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "처음", "add": [{"id": "c0", "type": "box", "x": 120, "y": 56, "w": 74, "h": 60, "label": "3", "size": 28}, {"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28}, {"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28}, {"id": "c3", "type": "box", "x": 432, "y": 56, "w": 74, "h": 60, "label": "2", "size": 28}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "비교 0번 · 찾은 쌍 0개"}], "note": "리스트 [3, 1, 4, 2]에서 합이 5인 쌍을 셀 거예요. 아직 아무것도 비교하지 않았어요.", "guess": {"ask": "첫 칸(값 3)은 몇 번 비교할까요?", "choices": ["1", "2", "3", "4"], "answer": ["3"]}}, {"title": "i = 0", "add": [{"id": "c0", "type": "box", "x": 120, "y": 56, "w": 74, "h": 60, "label": "3", "size": 28, "tone": "red"}, {"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28, "tone": "blue"}, {"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28, "tone": "blue"}, {"id": "c3", "type": "box", "x": 432, "y": 56, "w": 74, "h": 60, "label": "2", "size": 28, "tone": "blue"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "red", "label": "3+1=4 · 3+4=7 · 3+2=5 ✓"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "비교 3번 · 찾은 쌍 1개"}], "note": "i = 0(값 3): 뒤에 있는 3칸과 하나씩 더해 봐요. **3+2 = 5** 하나를 찾았어요.", "guess": {"ask": "다음 칸(값 1)은 몇 번 비교할까요?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "i = 1", "add": [{"id": "c0", "type": "box", "x": 120, "y": 56, "w": 74, "h": 60, "label": "3", "size": 28, "tone": "gray"}, {"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28, "tone": "red"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "red", "label": "1+4=5 ✓ · 1+2=3"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "비교 5번 · 찾은 쌍 2개"}], "note": "i = 1(값 1): 뒤에 있는 2칸과 하나씩 더해 봐요. **1+4 = 5** 하나를 찾았어요.", "guess": {"ask": "다음 칸(값 4)은 몇 번 비교할까요?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "i = 2", "add": [{"id": "c1", "type": "box", "x": 224, "y": 56, "w": 74, "h": 60, "label": "1", "size": 28, "tone": "gray"}, {"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28, "tone": "red"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "red", "label": "4+2=6"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "ink", "label": "비교 6번 · 찾은 쌍 2개"}], "note": "i = 2(값 4): 뒤에 있는 1칸과 하나씩 더해 봐요.", "guess": {"ask": "다음 칸(값 2)은 몇 번 비교할까요?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "i = 3", "add": [{"id": "c2", "type": "box", "x": 328, "y": 56, "w": 74, "h": 60, "label": "4", "size": 28, "tone": "gray"}, {"id": "c3", "type": "box", "x": 432, "y": 56, "w": 74, "h": 60, "label": "2", "size": 28, "tone": "red"}, {"id": "say", "type": "text", "x": 40, "y": 190, "tone": "ink", "label": "뒤에 남은 칸이 없어 비교 0번"}, {"id": "count", "type": "text", "x": 40, "y": 250, "size": 24, "tone": "blue", "label": "비교 6번 = 3 + 2 + 1 + 0"}, {"id": "count2", "type": "text", "x": 40, "y": 296, "size": 22, "tone": "blue", "label": "찾은 쌍 2개"}], "note": "i = 3(값 2): 뒤에 남은 칸이 없어요. 끝났어요. 비교는 모두 **6번**이고, 이건 4 × 3 ÷ 2와 같아요."}]}
```
:::

빨간 칸은 지금 고른 칸(i), 파란 칸은 이번에 더해 보는 짝, 회색 칸은 이미 끝난 칸이에요. 고른 칸 뒤에 남은 칸이 하나씩 줄어서 비교는 3 + 2 + 1 + 0 = 6번이에요.

이제 리스트 길이(N)만 바꿔 볼게요. 같은 방식으로 세면 일의 횟수는 이렇게 늘어나요.

::: sketch
```json
{"caption": "입력이 두 배가 될 때 네 가지 일의 횟수", "kind": "frames", "width": 640, "height": 330, "frames": [{"title": "N = 4", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "ink", "label": "입력 크기 N = 4"}, {"id": "o90", "type": "text", "x": 24, "y": 77, "size": 20, "label": "O(1)"}, {"id": "d90", "type": "text", "x": 24, "y": 104, "size": 18, "tone": "mute", "label": "첫 칸 읽기"}, {"id": "o158", "type": "text", "x": 24, "y": 145, "size": 20, "label": "O(log N)"}, {"id": "d158", "type": "text", "x": 24, "y": 172, "size": 18, "tone": "mute", "label": "반씩 버리기"}, {"id": "o226", "type": "text", "x": 24, "y": 213, "size": 20, "label": "O(N)"}, {"id": "d226", "type": "text", "x": 24, "y": 240, "size": 18, "tone": "mute", "label": "하나씩 훑기"}, {"id": "o294", "type": "text", "x": 24, "y": 281, "size": 20, "label": "O(N²)"}, {"id": "d294", "type": "text", "x": 24, "y": 308, "size": 18, "tone": "mute", "label": "모든 쌍 비교"}, {"id": "bar90", "type": "box", "x": 200, "y": 76, "w": 4, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n90", "type": "text", "x": 214, "y": 90, "label": "1번"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 6, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 216, "y": 158, "label": "2번"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 11, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 221, "y": 226, "label": "4번"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 17, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 227, "y": 294, "label": "6번"}], "note": "N = 4일 때 네 가지 일의 횟수예요: 1, 2, 4, 6번. 모든 그림이 같은 눈금이에요.", "guess": {"ask": "N이 8로 두 배가 되면 '모든 쌍 비교'는 몇 번일까요?", "choices": ["12", "16", "28", "64"], "answer": ["28"]}}, {"title": "N = 8", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "입력 크기 N = 8"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 8, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 218, "y": 158, "label": "3번"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 22, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 232, "y": 226, "label": "8번"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 78, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 288, "y": 294, "label": "28번"}], "note": "N이 4 → 8, 두 배예요. 하나씩 훑기 4 → 8번(2배), 반씩 버리기 2 → 3번(**한 번 더**), 모든 쌍 6 → 28번(**약 4.7배**).", "guess": {"ask": "N = 16이면 '반씩 버리기'는 몇 번일까요?", "choices": ["3", "4", "8", "16"], "answer": ["4"]}}, {"title": "N = 16", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "입력 크기 N = 16"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 11, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 221, "y": 158, "label": "4번"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 45, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 255, "y": 226, "label": "16번"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 336, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 546, "y": 294, "label": "120번"}], "note": "N이 8 → 16, 두 배예요. 하나씩 훑기 8 → 16번(2배), 반씩 버리기 3 → 4번(**한 번 더**), 모든 쌍 28 → 120번(**약 4.3배**).", "guess": {"ask": "N = 32이면 '모든 쌍 비교' 막대는 그림 안에 들어갈까요?", "choices": ["들어가요", "밖으로 나가요"], "answer": ["밖으로 나가요"]}}, {"title": "N = 32", "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "입력 크기 N = 32"}, {"id": "bar158", "type": "box", "x": 200, "y": 144, "w": 14, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n158", "type": "text", "x": 224, "y": 158, "label": "5번"}, {"id": "bar226", "type": "box", "x": 200, "y": 212, "w": 90, "h": 28, "tone": "blue", "fill": "hachure"}, {"id": "n226", "type": "text", "x": 300, "y": 226, "label": "32번"}, {"id": "bar294", "type": "box", "x": 200, "y": 280, "w": 340, "h": 28, "tone": "red", "fill": "hachure"}, {"id": "n294", "type": "text", "x": 550, "y": 294, "label": "496번", "tone": "red"}], "note": "N이 16 → 32, 두 배예요. 하나씩 훑기 16 → 32번(2배), 반씩 버리기 4 → 5번(**한 번 더**), 모든 쌍 120 → 496번(**약 4.1배**). N이 커질수록 4배에 가까워져요. 막대가 그림 밖으로 나가요(같은 눈금이면 1,389px)."}, {"title": "실제 크기", "remove": ["bar90", "n90", "bar158", "n158", "bar226", "n226", "bar294", "n294"], "add": [{"id": "head", "type": "text", "x": 24, "y": 32, "size": 24, "tone": "red", "label": "입력 크기 N = 100,000"}, {"id": "big90", "type": "text", "x": 200, "y": 90, "size": 24, "tone": "blue", "label": "1번"}, {"id": "big158", "type": "text", "x": 200, "y": 158, "size": 24, "tone": "blue", "label": "17번"}, {"id": "big226", "type": "text", "x": 200, "y": 226, "size": 24, "tone": "blue", "label": "100,000번"}, {"id": "big294", "type": "text", "x": 200, "y": 294, "size": 24, "tone": "red", "label": "4,999,950,000번"}], "note": "N = 100,000이면 모든 쌍 비교는 **4,999,950,000번**이에요. 1초에 약 2천만 번으로 어림하면 250초, 4분이 넘어요."}]}
```
:::

막대 길이가 일의 양이고, 모든 그림이 같은 눈금이에요. 입력이 두 배가 될 때 어떤 막대가 얼마나 길어지는지 보세요. 빨간 막대는 그림 밖으로 넘친 거예요.

마지막 그림처럼 N이 10만이면 모든 쌍 비교는 약 50억 번이에요. Python이 단순한 일을 1초에 대략 2천만 번 한다고 어림하면(기계마다 달라요) 4분이 넘어요. 원소마다 짝(5 − x)을 집합에 한 번씩 묻는 풀이는 10만 번이라 금방 끝나요.

## 왜 이렇게 돼요?

1. 정확한 횟수(3N + 5 같은)는 언어, 기계, 코드 모양에 따라 달라져요. 반면 "N이 두 배가 되면 일이 몇 배가 되나"는 코드 구조만 보고 정해져요.
2. N이 커지면 상수배 차이(3배)보다 모양 차이(N 대 N², 10만 배)가 훨씬 커요. 그래서 상수와 작은 항은 버리고 모양만 남겨요.
3. 코드를 보고 셀 때 쓰는 규칙은 넷이에요.
   - **차례로 있으면 더하고**, 가장 큰 항만 남겨요. O(N) 다음에 O(N log N)이 오면 O(N log N)이에요.
   - **곱해진 상수는 버려요.** 리스트를 두 번 훑으면 2N번이지만 O(N)이에요.
   - **겹치면 곱해요.** N번 도는 반복 안에서 N번 돌면 O(N²)이에요. 안쪽이 절반만 돌아도 N²/2라서 여전히 O(N²)이에요.
   - **반복문 안에서 부르는 함수의 비용도 곱해요.** 한 줄짜리 `x in 리스트` 검사도 리스트를 훑으니 O(N)이에요.
4. log N은 "반으로 몇 번 자르면 1이 되나"예요. 매번 일정한 비율로 줄기만 하면 로그 모양이에요. 반 대신 10분의 1로 줄여도 마찬가지예요.

```python
def halvings(n):
    count = 0
    while n > 1:
        n = (n + 1) // 2   # 반으로 잘라요(홀수면 큰 쪽이 남는 나쁜 경우)
        count += 1
    return count

for n in [16, 1000, 100_000, 1_000_000, 10**9]:
    print(f"N = {n:>13,}: 반으로 {halvings(n):>2}번")
```

실행 결과

```text
N =            16: 반으로  4번
N =         1,000: 반으로 10번
N =       100,000: 반으로 17번
N =     1,000,000: 반으로 20번
N = 1,000,000,000: 반으로 30번
```

입력이 10억 개여도 30번이면 끝나요. 이분 탐색이 빠른 이유가 이거예요.

::: why
빅오는 "N이 두 배가 되면 시간이 몇 배가 되나"라는 질문 하나로 구분돼요. 그대로면 O(1), 한 번만 더 하면 O(log N), 두 배면 O(N), 두 배를 조금 넘으면 O(N log N), 네 배면 O(N²)이에요. 2를 N번 곱하는 모양(O(2ᴺ))이라면 N이 하나만 늘어도 두 배가 돼요.
:::

## 이럴 땐 조심해요

- **빅오가 같아도 실제 시간은 달라요.** 내장 `sum(a)` 함수는 C로 짜여 있어서, 같은 O(N)인 for 반복으로 더하기보다 빨라요. 이 기계에서 원소 100만 개로 재 보니 5배쯤 빨랐어요. N이 작으면 O(N²)인 삽입 정렬이 O(N log N) 정렬보다 빠르기도 해요.
- **평균과 최악이 다를 수 있어요.** 해시 조회는 평균 O(1)이지만 키가 한 칸에 몰리면 O(N)이에요. 퀵 정렬도 평균 O(N log N), 최악 O(N²)이에요.
- **한 줄인데 O(N)인 것들이 숨어 있어요.** 리스트의 `pop(0)`, `insert(0, x)` 메서드, 슬라이싱 `a[i:]`, 문자열 이어 붙이기 `+=` 연산은 원소 수만큼 일해요. 반복문 안에 있으면 전체가 O(N²)이 돼요.
- **입력과 출력도 시간이에요.** 줄이 수십만 개면 O(N) 풀이라도 줄마다 `input()` 함수를 부르는 비용이 커요.
- **입력이 둘이면 둘 다 적어요.** 질문 Q개마다 이분 탐색을 하면 O(N log N + Q log N)처럼 N과 Q를 따로 둬요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**리스트로 확인: O(N²)**

```python
seen = []
for x in a:
    if x not in seen:   # 리스트를 처음부터 훑어요
        seen.append(x)
```

`x not in seen` 한 줄이 매번 리스트를 훑어요. N번 도는 반복 안에 있으니 곱해서 O(N²)이에요.
:::
::: col
**집합으로 확인: O(N)**

```python
seen = set()
for x in a:
    if x not in seen:   # 평균 한 번에 찾아요
        seen.add(x)
```

집합은 해시로 칸을 바로 찾아서 평균 O(1)이에요. N번 반복해도 O(N)이에요.
:::
::::

두 코드는 겉모양이 거의 같은데, 자료구조 하나만 바꿔서 N²이 N이 됐어요. 그래서 "이 한 줄이 실제로 몇 번 일하나"를 꼭 따져야 해요.

::: fold
**JavaScript를 안다면**

빅오는 언어와 상관없는 모양이에요. JavaScript의 `Set` 객체도 평균 O(1)이라 아래 코드는 O(N)이에요. `seen` 변수를 배열로 두고 `includes` 메서드로 확인하면 O(N²)이에요.

```javascript
const seen = new Set();
for (const x of [3, 1, 3, 2, 1]) {
  if (!seen.has(x)) seen.add(x);   // 평균 O(1)
}
console.log([...seen]);
```

실행 결과

```text
[ 3, 1, 2 ]
```

다른 점은 상수예요. V8 같은 JIT 엔진은 자주 도는 반복을 기계어로 바꿔 CPython보다 훨씬 빨리 돌아요. 그래서 같은 O(N²) 풀이가 JavaScript에서는 통과하고 Python에서는 시간 초과가 나기도 해요.
:::

## 스스로 확인해 봐요

::: check
N이 1,000에서 2,000으로 두 배가 되면, 모든 쌍 비교는 몇 배가 될까요? 먼저 어림해 보고, N × (N − 1) ÷ 2로 계산해 보세요.

499,500번에서 1,999,000번으로 약 4배예요. N² 모양이라 입력이 두 배면 일은 네 배예요. 하나씩 훑기라면 1,000번에서 2,000번, 두 배였을 거예요.
:::

::: check
`while n > 0: n //= 10` 반복은 왜 O(log N)일까요? 반이 아니라 10분의 1로 줄이는데요. 내 말로 설명해 보세요.

매번 일정한 비율로 줄어서예요. 줄어드는 비율은 로그의 밑만 바꾸고, 밑이 다른 로그끼리는 상수배 차이라 빅오에서는 같아요. n이 10억이어도 10번이면 끝나요.
:::

::: check
안 보고 계산해 보세요. 정렬을 한 번 한 뒤, 질문 Q개마다 이분 탐색 `bisect_left` 함수를 부르면 전체 복잡도는 얼마일까요?

O(N log N + Q log N)이에요. 정렬 O(N log N)은 한 번이라 더하고, 이분 탐색 O(log N)은 Q번 반복 안에 있어서 곱해요.
:::
