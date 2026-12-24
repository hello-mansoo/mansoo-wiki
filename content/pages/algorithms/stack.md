---
{
  "title": "스택",
  "titleEn": "Stack (LIFO)",
  "summary": "마지막에 넣은 것을 먼저 꺼내요. 아직 짝이나 답이 정해지지 않은 것을 쌓아 둬요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["stack","lifo","monotonic-stack"],
  "links": [
    {"to":"algorithms/array","kind":"builds_on","reason":"동적 배열은 끝에서 넣고 빼기가 O(1)이에요. 그래서 Python list의 append와 pop()만 쓰면 그대로 스택이 돼요."},
    {"to":"algorithms/queue-deque","kind":"contrasts","reason":"스택과 큐는 둘 다 넣고 꺼내는 자료구조이고 꺼내는 쪽만 달라요. 스택은 마지막에 넣은 것을, 큐는 처음 넣은 것을 꺼내서 쓰임새가 갈려요."},
    {"to":"algorithms/recursion-call-stack","kind":"then","reason":"끝나지 않은 함수 호출은 나중에 부른 것부터 끝나요. 그래서 런타임이 호출 기록을 스택(콜 스택)으로 관리해요."},
    {"to":"algorithms/dfs","kind":"then","reason":"깊이 우선 탐색이 갈 칸 목록을 스택에 두면, 가장 최근에 찾은 길부터 깊이 들어가는 순서가 생겨요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §10.1 Simple array-based data structures (stacks and queues)","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Competitive Programmer's Handbook, §8.2 Nearest smaller elements","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"},
    {"title":"Python Tutorial §5.1.1 Using Lists as Stacks","url":"https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

괄호가 여러 겹 섞인 글이 올바르게 닫혔는지 어떻게 알 수 있을까요? 예를 들어 `([]){}` 문자열은 올바르고, `([)]` 문자열은 틀렸어요. 닫는 괄호가 나올 때마다 "가장 최근에 열렸고 아직 안 닫힌 괄호"와 짝이 맞는지 보면 돼요.

이렇게 **가장 최근 것부터 처리해야 하는 일**은 많아요. 되돌리기(undo), 함수 호출, "오른쪽에서 처음 나오는 더 큰 수" 찾기가 모두 그래요. 스택은 아직 답이 정해지지 않은 것을 쌓아 두고, 새로 온 값이 맨 위부터 답을 정해 주는 자료구조예요.

## 이름부터 알고 가요

- **스택(Stack)**: 마지막에 넣은 것을 먼저 꺼내는 자료구조. 영어로 Last-In First-Out, 줄여서 LIFO라고 해요.
- **push / pop**: 맨 위에 넣기 / 맨 위에서 꺼내기. Python에서는 리스트의 `append(x)`, `pop()` 메서드이고 둘 다 O(1)이에요.
- **top(peek)**: 꺼내지 않고 맨 위만 보기. Python에서는 `st[-1]` 인덱스예요.
- **단조 스택(Monotonic Stack)**: 스택 안을 늘 한 방향으로 정렬된 상태로 지키는 스택. 예를 들어 아래에서 위로 갈수록 작아지게요. 새 값이 이 순서를 깨면, 깨는 원소들을 꺼내며 그들의 답을 정해요.

식당의 접시 더미를 떠올려 보세요. 씻은 접시는 맨 위에 올리고, 쓸 접시도 맨 위에서 가져가죠. 맨 아래 접시는 위의 접시가 다 빠져야 나와요.

## 한 칸씩 따라가 봐요

**괄호 검사**부터 볼게요. 규칙은 이래요. 여는 괄호는 쌓고, 닫는 괄호가 오면 맨 위를 꺼내 짝인지 봐요. 다 읽었을 때 스택이 비어 있어야 해요. 처음엔 스택이 비어 있고, 읽을 글은 `([]){}` 여섯 글자예요.

::: sketch
```json
{"caption": "괄호 검사: 여는 괄호는 쌓고, 닫는 괄호는 맨 위와 짝 맞추기", "kind": "frames", "width": 640, "height": 280, "frames": [{"title": "처음", "add": [{"id": "l1", "type": "text", "x": 24, "y": 52.0, "size": 20, "label": "읽을 글"}, {"id": "l2", "type": "text", "x": 24, "y": 238.0, "size": 20, "label": "스택"}, {"id": "ch0", "type": "box", "x": 150, "y": 30, "w": 48, "h": 44, "label": "(", "size": 24}, {"id": "ch1", "type": "box", "x": 208, "y": 30, "w": 48, "h": 44, "label": "[", "size": 24}, {"id": "ch2", "type": "box", "x": 266, "y": 30, "w": 48, "h": 44, "label": "]", "size": 24}, {"id": "ch3", "type": "box", "x": 324, "y": 30, "w": 48, "h": 44, "label": ")", "size": 24}, {"id": "ch4", "type": "box", "x": 382, "y": 30, "w": 48, "h": 44, "label": "{", "size": 24}, {"id": "ch5", "type": "box", "x": 440, "y": 30, "w": 48, "h": 44, "label": "}", "size": 24}, {"id": "empty", "type": "text", "x": 158, "y": 238.0, "size": 18, "tone": "mute", "label": "(비어 있음)"}], "note": "읽을 글은 6글자이고 스택은 비어 있어요. 왼쪽부터 한 글자씩 읽어요.", "guess": {"ask": "첫 글자는 여는 괄호예요. 어떻게 할까요?", "choices": ["쌓아요", "꺼내요"], "answer": ["쌓아요"]}}, {"title": "1번째 글자: 쌓기", "add": [{"id": "ch0", "type": "box", "x": 150, "y": 30, "w": 48, "h": 44, "label": "(", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "(", "size": 22, "tone": "red", "fill": "hachure"}], "note": "여는 괄호 ( 차례예요. 맨 위에 쌓아요. 스택 높이는 1이에요.", "remove": ["empty"]}, {"title": "2번째 글자: 쌓기", "add": [{"id": "ch1", "type": "box", "x": 208, "y": 30, "w": 48, "h": 44, "label": "[", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch0", "type": "box", "x": 150, "y": 30, "w": 48, "h": 44, "label": "(", "size": 24, "tone": "done"}, {"id": "s1", "type": "box", "x": 150, "y": 166, "w": 120, "h": 44, "label": "[", "size": 22, "tone": "red", "fill": "hachure"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "(", "size": 22}], "note": "여는 괄호 [ 차례예요. 맨 위에 쌓아요. 스택 높이는 2예요.", "guess": {"ask": "다음 글자는 ]. 맨 위와 짝이 맞을까요?", "choices": ["맞아요", "틀려요"], "answer": ["맞아요"]}}, {"title": "3번째 글자: 꺼내 비교", "add": [{"id": "ch2", "type": "box", "x": 266, "y": 30, "w": 48, "h": 44, "label": "]", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch1", "type": "box", "x": 208, "y": 30, "w": 48, "h": 44, "label": "[", "size": 24, "tone": "done"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "(", "size": 22}, {"id": "res", "type": "text", "x": 330, "y": 186, "size": 22, "tone": "blue", "label": "꺼낸 것 [  ·  짝 맞음"}], "note": "닫는 괄호 ] 차례예요. 맨 위를 꺼내요. 꺼낸 것은 [, ==짝이 맞아요==. 남은 높이는 1이에요.", "remove": ["s1"]}, {"title": "4번째 글자: 꺼내 비교", "add": [{"id": "ch3", "type": "box", "x": 324, "y": 30, "w": 48, "h": 44, "label": ")", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch2", "type": "box", "x": 266, "y": 30, "w": 48, "h": 44, "label": "]", "size": 24, "tone": "done"}, {"id": "empty", "type": "text", "x": 158, "y": 238.0, "size": 18, "tone": "mute", "label": "(비어 있음)"}, {"id": "res", "type": "text", "x": 330, "y": 186, "size": 22, "tone": "blue", "label": "꺼낸 것 (  ·  짝 맞음"}], "note": "닫는 괄호 ) 차례예요. 맨 위를 꺼내요. 꺼낸 것은 (, ==짝이 맞아요==. 스택이 비었어요.", "remove": ["s0"]}, {"title": "5번째 글자: 쌓기", "add": [{"id": "ch4", "type": "box", "x": 382, "y": 30, "w": 48, "h": 44, "label": "{", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch3", "type": "box", "x": 324, "y": 30, "w": 48, "h": 44, "label": ")", "size": 24, "tone": "done"}, {"id": "s0", "type": "box", "x": 150, "y": 216, "w": 120, "h": 44, "label": "{", "size": 22, "tone": "red", "fill": "hachure"}], "note": "여는 괄호 { 차례예요. 맨 위에 쌓아요. 스택 높이는 1이에요.", "remove": ["empty", "res"]}, {"title": "6번째 글자: 꺼내 비교", "add": [{"id": "ch5", "type": "box", "x": 440, "y": 30, "w": 48, "h": 44, "label": "}", "size": 24, "tone": "red", "fill": "hachure"}, {"id": "ch4", "type": "box", "x": 382, "y": 30, "w": 48, "h": 44, "label": "{", "size": 24, "tone": "done"}, {"id": "empty", "type": "text", "x": 158, "y": 238.0, "size": 18, "tone": "mute", "label": "(비어 있음)"}, {"id": "res", "type": "text", "x": 330, "y": 186, "size": 22, "tone": "blue", "label": "꺼낸 것 {  ·  짝 맞음"}], "note": "닫는 괄호 } 차례예요. 맨 위를 꺼내요. 꺼낸 것은 {, ==짝이 맞아요==. 스택이 비었어요.", "remove": ["s0"], "guess": {"ask": "끝까지 읽었어요. 답은?", "choices": ["YES", "NO"], "answer": ["YES"]}}, {"title": "판정", "remove": ["res"], "add": [{"id": "ch5", "type": "box", "x": 440, "y": 30, "w": 48, "h": 44, "label": "}", "size": 24, "tone": "done"}, {"id": "verdict", "type": "text", "x": 330, "y": 186, "size": 30, "tone": "blue", "label": "YES"}], "note": "다 읽었고 스택이 비었어요. 모든 괄호가 짝을 찾았으니 **YES**예요."}]}
```
:::

위 줄은 읽을 글자, 아래는 스택이에요. 빨간 칸은 지금 읽는 글자나 방금 쌓은 괄호, 파란 글씨는 짝이 맞아 꺼낸 결과예요.

다음은 **단조 스택으로 "오른쪽에서 처음 나오는 더 큰 수" 찾기**예요. 아직 답을 못 찾은 위치를 쌓아 두고, 새 값 x가 맨 위 값보다 크면 꺼내며 그 위치의 답을 x로 적어요. 처음엔 배열 [3, 5, 2, 7, 4], 답은 모두 −1(없음), 스택은 비어 있어요.

::: sketch
```json
{"caption": "단조 스택: 오른쪽에서 처음 나오는 더 큰 수", "kind": "frames", "width": 680, "height": 330, "frames": [{"title": "처음", "add": [{"id": "la", "type": "text", "x": 24, "y": 52.0, "size": 20, "label": "배열 a"}, {"id": "lr", "type": "text", "x": 24, "y": 142.0, "size": 20, "label": "답 ans"}, {"id": "ls", "type": "text", "x": 24, "y": 288.0, "size": 20, "label": "스택"}, {"id": "a0", "type": "box", "x": 170, "y": 30, "w": 60, "h": 44, "label": "3"}, {"id": "a1", "type": "box", "x": 244, "y": 30, "w": 60, "h": 44, "label": "5"}, {"id": "a2", "type": "box", "x": 318, "y": 30, "w": 60, "h": 44, "label": "2"}, {"id": "a3", "type": "box", "x": 392, "y": 30, "w": 60, "h": 44, "label": "7"}, {"id": "a4", "type": "box", "x": 466, "y": 30, "w": 60, "h": 44, "label": "4"}, {"id": "r0", "type": "box", "x": 170, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r1", "type": "box", "x": 244, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r2", "type": "box", "x": 318, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r3", "type": "box", "x": 392, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "r4", "type": "box", "x": 466, "y": 120, "w": 60, "h": 44, "label": "-1"}, {"id": "ix0", "type": "text", "x": 195.0, "y": 90, "size": 18, "tone": "mute", "label": "0"}, {"id": "ix1", "type": "text", "x": 269.0, "y": 90, "size": 18, "tone": "mute", "label": "1"}, {"id": "ix2", "type": "text", "x": 343.0, "y": 90, "size": 18, "tone": "mute", "label": "2"}, {"id": "ix3", "type": "text", "x": 417.0, "y": 90, "size": 18, "tone": "mute", "label": "3"}, {"id": "ix4", "type": "text", "x": 491.0, "y": 90, "size": 18, "tone": "mute", "label": "4"}, {"id": "mempty", "type": "text", "x": 178, "y": 288.0, "size": 18, "tone": "mute", "label": "(비어 있음)"}], "note": "답은 모두 −1(오른쪽에 더 큰 수 없음)로 시작해요. 스택에는 아직 답을 못 찾은 위치를 쌓아요.", "guess": {"ask": "x = 3(위치 0)을 보면 스택은 어떻게 될까요?", "choices": ["[0]", "빈 채로"], "answer": ["[0]"]}}, {"title": "x = 3 (위치 0)", "add": [{"id": "a0", "type": "box", "x": 170, "y": 30, "w": 60, "h": 44, "label": "3", "tone": "yellow", "fill": "hachure"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "0 (3)", "tone": "blue", "fill": "hachure"}], "note": "x = 3. 스택이 비어서 꺼낼 게 없어요. 위치 0을 쌓아요.", "remove": ["mempty"], "guess": {"ask": "x = 5가 오면 몇 개를 꺼낼까요?", "choices": ["0", "1", "2", "3"], "answer": ["1"]}}, {"title": "x = 5 (위치 1)", "add": [{"id": "a1", "type": "box", "x": 244, "y": 30, "w": 60, "h": 44, "label": "5", "tone": "yellow", "fill": "hachure"}, {"id": "a0", "type": "box", "x": 170, "y": 30, "w": 60, "h": 44, "label": "3"}, {"id": "r0", "type": "box", "x": 170, "y": 120, "w": 60, "h": 44, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "1 (5)", "tone": "blue", "fill": "hachure"}], "note": "x = 5. 맨 위 값이 5보다 작은 동안 꺼내요: 0 (3). 꺼낸 위치의 답은 **5**예요. 그다음 위치 1을 쌓아요.", "guess": {"ask": "x = 2가 오면 몇 개를 꺼낼까요?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "x = 2 (위치 2)", "add": [{"id": "a2", "type": "box", "x": 318, "y": 30, "w": 60, "h": 44, "label": "2", "tone": "yellow", "fill": "hachure"}, {"id": "a1", "type": "box", "x": 244, "y": 30, "w": 60, "h": 44, "label": "5"}, {"id": "r0", "type": "box", "x": 170, "y": 120, "w": 60, "h": 44, "label": "5"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "1 (5)"}, {"id": "m1", "type": "box", "x": 170, "y": 216, "w": 120, "h": 44, "label": "2 (2)", "tone": "blue", "fill": "hachure"}], "note": "x = 2. 맨 위 값(5)이 2보다 커서 꺼낼 게 없어요. 위치 2를 쌓아요.", "guess": {"ask": "x = 7이 오면 몇 개를 꺼낼까요?", "choices": ["0", "1", "2", "3"], "answer": ["2"]}}, {"title": "x = 7 (위치 3)", "add": [{"id": "a3", "type": "box", "x": 392, "y": 30, "w": 60, "h": 44, "label": "7", "tone": "yellow", "fill": "hachure"}, {"id": "a2", "type": "box", "x": 318, "y": 30, "w": 60, "h": 44, "label": "2"}, {"id": "r2", "type": "box", "x": 318, "y": 120, "w": 60, "h": 44, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r1", "type": "box", "x": 244, "y": 120, "w": 60, "h": 44, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "3 (7)", "tone": "blue", "fill": "hachure"}], "note": "x = 7. 맨 위 값이 7보다 작은 동안 꺼내요: 2 (2), 1 (5). 꺼낸 위치의 답은 **7**예요. 그다음 위치 3을 쌓아요.", "remove": ["m1"], "guess": {"ask": "x = 4가 오면 몇 개를 꺼낼까요?", "choices": ["0", "1", "2", "3"], "answer": ["0"]}}, {"title": "x = 4 (위치 4)", "add": [{"id": "a4", "type": "box", "x": 466, "y": 30, "w": 60, "h": 44, "label": "4", "tone": "yellow", "fill": "hachure"}, {"id": "a3", "type": "box", "x": 392, "y": 30, "w": 60, "h": 44, "label": "7"}, {"id": "r2", "type": "box", "x": 318, "y": 120, "w": 60, "h": 44, "label": "7"}, {"id": "r1", "type": "box", "x": 244, "y": 120, "w": 60, "h": 44, "label": "7"}, {"id": "m0", "type": "box", "x": 170, "y": 266, "w": 120, "h": 44, "label": "3 (7)"}, {"id": "m1", "type": "box", "x": 170, "y": 216, "w": 120, "h": 44, "label": "4 (4)", "tone": "blue", "fill": "hachure"}], "note": "x = 4. 맨 위 값(7)이 4보다 커서 꺼낼 게 없어요. 위치 4를 쌓아요.", "guess": {"ask": "끝까지 남은 위치 3, 4의 답은?", "choices": ["-1", "4", "7"], "answer": ["-1"]}}, {"title": "끝", "add": [{"id": "a4", "type": "box", "x": 466, "y": 30, "w": 60, "h": 44, "label": "4"}, {"id": "r3", "type": "box", "x": 392, "y": 120, "w": 60, "h": 44, "label": "-1", "tone": "blue", "fill": "hachure"}, {"id": "r4", "type": "box", "x": 466, "y": 120, "w": 60, "h": 44, "label": "-1", "tone": "blue", "fill": "hachure"}, {"id": "final", "type": "text", "x": 330, "y": 246, "size": 20, "label": "답 = [5, 7, 7, -1, -1]"}], "note": "다 봤어요. 스택에 남은 위치 3, 4는 오른쪽에 더 큰 수가 없어서 −1 그대로예요. 원소마다 한 번 넣고 한 번 꺼내서 O(N)이에요."}]}
```
:::

스택 칸의 "1 (5)"는 "위치 1, 값 5"라는 뜻이에요. 빨간 칸은 이번에 정해진 답이에요. 스택 안의 값은 늘 아래에서 위로 작아져요.

두 가지를 코드로 돌려 봐요.

```python
pair = {")": "(", "]": "[", "}": "{"}      # 닫는 괄호 → 짝이 되는 여는 괄호

def check(s):
    st = []
    for c in s:
        if c in "([{":
            st.append(c)                   # 여는 괄호는 쌓아요
        elif not st or st.pop() != pair[c]:
            return "NO"                    # 비었거나 맨 위가 짝이 아니에요
    return "YES" if not st else "NO"       # 남은 여는 괄호가 있으면 실패예요

for s in ["([]){}", "([)]", "((", "}{"]:
    print(s, check(s))

a = [3, 5, 2, 7, 4]                        # 오른쪽에서 처음 나오는 더 큰 수
ans = [-1] * len(a)
st = []                                    # 아직 답을 못 찾은 위치들
for i, x in enumerate(a):
    while st and a[st[-1]] < x:
        ans[st.pop()] = x                  # x가 그 위치들의 답이에요
    st.append(i)
    print(f"x={x}: 스택(위치) {st}, 답 {ans}")
```

실행 결과

```text
([]){} YES
([)] NO
(( NO
}{ NO
x=3: 스택(위치) [0], 답 [-1, -1, -1, -1, -1]
x=5: 스택(위치) [1], 답 [5, -1, -1, -1, -1]
x=2: 스택(위치) [1, 2], 답 [5, -1, -1, -1, -1]
x=7: 스택(위치) [3], 답 [5, 7, 7, -1, -1]
x=4: 스택(위치) [3, 4], 답 [5, 7, 7, -1, -1]
```

## 왜 이렇게 돼요?

1. 괄호는 안쪽부터 닫혀야 해요. 가장 나중에 연 괄호가 가장 먼저 닫히니, LIFO와 정확히 같은 모양이에요.
2. 단조 스택에 남은 값들은 아래에서 위로 작아져요. 위의 값이 더 컸다면 이미 꺼졌을 테니까요. 그래서 새 값 x보다 작은 것들은 반드시 맨 위에 모여 있고, 위에서부터 꺼내면 돼요.
3. 원소마다 한 번 넣고 최대 한 번 꺼내요. 반복문 안에 while이 있어도 전체 꺼내기 횟수가 N 이하라 O(N)이에요. 모든 쌍을 보는 O(N²)보다 훨씬 빠르죠.

## 이럴 땐 조심해요

- **빈 스택에서 pop**: Python은 IndexError로 멈춰요. 꺼내기 전에 `if st` 조건으로 확인해요. 괄호 검사의 `}{` 입력이 바로 이 경우예요.
- **다 읽었는데 남아 있을 때**: `((` 입력은 짝이 틀린 적은 없지만 스택이 남아서 NO예요. 마지막 확인을 빼먹기 쉬워요.
- **값 대신 위치를 쌓기**: 답을 적을 자리가 필요하면 값이 아니라 인덱스를 쌓아요. 위 코드는 `a[st[-1]]` 표현으로 값을 읽어요.
- **같은 값 처리**: "더 큰"인지 "크거나 같은"인지에 따라 비교를 `<` 기호로 할지 `<=` 기호로 할지 달라져요. 같은 값이 섞인 예로 꼭 확인해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**스택 (LIFO)**

마지막에 넣은 것을 먼저 꺼내요. 괄호 짝 맞추기, 되돌리기, 깊이 우선 탐색에 써요.
:::
::: col
**큐 (FIFO)**

처음 넣은 것을 먼저 꺼내요. 줄 서기, 너비 우선 탐색에 써요.
:::
::::

::: fold
**JavaScript를 안다면**

두 언어 모두 배열의 끝을 스택 맨 위로 써요. JavaScript의 `push`, `pop`, `at(-1)` 세 가지가 Python의 `append`, `pop`, `[-1]` 세 가지와 같아요. 차이는 빈 스택에서 꺼낼 때뿐이에요.

```javascript
const st = [];
st.push(1);
console.log(st.pop(), st.pop());   // 두 번째는 빈 스택에서 꺼내요
```

실행 결과

```text
1 undefined
```

JavaScript는 `undefined` 값이 조용히 나와서 버그가 뒤늦게 드러나요. Python은 바로 IndexError로 멈춰요. JavaScript 엔진의 호출 스택도 같은 LIFO 구조예요.
:::

## 스스로 확인해 봐요

::: check
`([)]` 문자열을 검사하면 몇 번째 글자에서, 왜 NO가 나올까요? 첫 번째 그림처럼 스택을 그려 보세요.

세 번째 글자(`)`)에서 NO예요. 그때 스택에는 여는 소괄호 위에 여는 대괄호가 쌓여 있어요. 맨 위를 꺼내면 대괄호인데, 닫는 소괄호의 짝은 여는 소괄호예요.
:::

::: check
단조 스택 코드에서 while이 for 안에 있는데 왜 O(N²)이 아니라 O(N)일까요?

각 위치는 스택에 한 번만 들어가고 한 번만 나올 수 있어요. while이 도는 횟수를 모두 더해도 꺼낸 횟수, 즉 N 이하예요.
:::

::: check
안 보고 "왼쪽에서 가장 가까운 더 작은 수"를 구하는 방법을 말해 보세요. 스택에서 무엇을 언제 꺼내나요?

왼쪽부터 보며, 맨 위 값이 x 이상이면 꺼내요(x보다 오른쪽 원소에게 그 값은 더 이상 답이 될 수 없어요). 꺼낸 뒤 남은 맨 위가 답이고, 비었으면 답이 없어요. 그다음 x를 넣어요.
:::
