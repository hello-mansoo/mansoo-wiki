---
{
  "title": "완전 탐색",
  "titleEn": "Brute Force · Complete Search",
  "summary": "답이 될 수 있는 후보를 빠짐없이 하나씩 만들어 보고 조건을 검사하는 풀이예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["brute-force","combinations","search"],
  "links": [
    {"to":"algorithms/choose-by-input-size","kind":"builds_on","reason":"완전 탐색이 시간 안에 끝나는지는 후보 수로 정해지고, 후보 수는 입력 크기로 계산해요. 입력 크기 표를 먼저 보면 완전 탐색을 시작할지 말지 바로 정할 수 있어요."},
    {"to":"algorithms/backtracking","kind":"then","reason":"백트래킹은 후보를 한 칸씩 만들다가 조건이 이미 깨지면 그 아래 후보를 통째로 버려요. 완전 탐색에 '일찍 포기하기'를 더한 것이라 다음에 보면 좋아요."},
    {"to":"algorithms/bitmask","kind":"then","reason":"부분집합을 모두 만들어 보는 완전 탐색은, 비트마스크로 0부터 2^N − 1까지의 정수 하나를 부분집합 하나로 읽으면 반복문 하나로 끝나요."},
    {"to":"python/itertools","kind":"related","reason":"itertools의 combinations와 permutations 함수가 후보를 정해진 순서로 하나씩 만들어 줘서, 중첩 반복문 없이도 완전 탐색을 짤 수 있어요."}
  ],
  "sources": [
    {"title":"Competitive Programmer's Handbook, Ch. 5 Complete search","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen (draft, 2018)","kind":"book","accessed":"2026-12-21"},
    {"title":"itertools.combinations — Python documentation","url":"https://docs.python.org/3/library/itertools.html#itertools.combinations","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

똑똑한 규칙이 떠오르지 않을 땐 어떻게 할까요? 답이 될 수 있는 경우를 **전부** 만들어 보고, 조건에 맞는 것 중 가장 좋은 걸 고르면 답을 놓칠 수가 없어요. 완전 탐색은 가장 확실한 출발점이고, 나중에 만든 빠른 풀이가 맞는지 대조하는 검산기로도 써요. 대신 후보가 너무 많으면 끝나지 않아요. 그래서 **후보 수를 먼저 세는 일**이 이 방법의 절반이에요.

## 이름부터 알고 가요

- **완전 탐색(Brute Force, Complete Search)**: 가능한 후보를 하나도 빠뜨리지 않고 모두 만들어 검사하는 풀이예요.
- **후보(candidate)**: 답이 될 수 있는 경우 하나예요. 예를 들어 카드 세 장 묶음 하나요.
- **탐색 공간(search space)**: 후보 전체의 모음이에요. 그 크기가 곧 일의 양이에요.
- **조합(combination)**: 순서를 따지지 않고 고른 묶음이에요. 5장 중 3장이면 10가지예요. 이 수를 C(5, 3)이라고 써요.
- **순열(permutation)**: 순서까지 따져 줄 세운 것이에요. 5장 중 3장을 줄 세우면 60가지예요.
- **부분집합(subset)**: 원소마다 넣거나 빼서 만든 묶음이에요. 원소가 N개면 2를 N번 곱한 수(2^N)만큼 있어요.

열쇠 꾸러미에서 맞는 열쇠를 찾을 때 하나씩 다 꽂아 보는 것과 같아요. 꾸러미가 작으면 이게 제일 빠르고 확실해요.

## 한 칸씩 따라가 봐요

카드 5장 `[5, 6, 7, 8, 9]` 중 3장을 골라, 합이 한도 21을 넘지 않으면서 가장 크게 만들고 싶어요. 처음엔 지금까지의 최고가 0이고, 본 후보는 하나도 없어요.

규칙은 이래요. **3장 묶음을 하나씩 만들고, 합이 21 이하이면서 지금 최고보다 크면 최고를 바꿔요.**

::: sketch
```json
{"caption": "카드 5장 중 3장을 고르는 후보 10개를 하나씩 모두 확인해요", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "아직 본 후보 없음"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "최고: 0", "size": 24}, {"id": "lim", "type": "text", "x": 30, "y": 300, "size": 20, "tone": "mute", "label": "5장 중 3장, 합은 21 이하"}, {"id": "cnt", "type": "text", "x": 30, "y": 340, "size": 20, "tone": "mute", "label": "후보 수 C(5, 3) = 10"}], "note": "카드 5장에서 3장을 고르는 방법은 10가지예요. 이 후보를 작은 카드부터 차례로 하나씩 만들고, 합이 21 이하이면서 지금 최고보다 크면 최고를 바꿔요. 지금 최고는 0이에요.", "guess": {"ask": "첫 후보의 합은?", "choices": ["18", "21", "24"], "answer": ["18"]}}, {"title": "5 6 7", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  후보", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 6 + 7 = 18", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "최고: 18", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 6 + 7 = 18, 한도 안이고 지금 최고보다 커서 최고가 **18**로 바뀌어요.", "guess": {"ask": "다음 후보(5 + 6 + 8)를 보면 최고는 몇이 될까요?", "choices": ["18", "19", "20"], "answer": ["19"]}}, {"title": "5 6 8", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  후보"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  후보", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 6 + 8 = 19", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "최고: 19", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 6 + 8 = 19, 한도 안이고 지금 최고보다 커서 최고가 **19**로 바뀌어요.", "guess": {"ask": "다음 후보(5 + 6 + 9)를 보면 최고는 몇이 될까요?", "choices": ["19", "20", "21"], "answer": ["20"]}}, {"title": "5 6 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  후보"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  후보"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  후보", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 6 + 9 = 20", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "최고: 20", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 6 + 9 = 20, 한도 안이고 지금 최고보다 커서 최고가 **20**으로 바뀌어요.", "guess": {"ask": "남은 후보 2개를 다 보면 최고는 몇일까요?", "choices": ["20", "21"], "answer": ["21"]}}, {"title": "5 7 8 / 5 7 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  후보"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  후보"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  후보"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  후보", "tone": "red"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  후보", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 7 + 9 = 21", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "최고: 21", "size": 24, "tone": "blue", "fill": "hachure"}], "note": "5 + 7 + 8 = 20, 한도 안이지만 최고(20)보다 크지 않아서 그대로예요. 5 + 7 + 9 = 21, 한도 안이고 지금 최고보다 커서 최고가 **21**로 바뀌어요.", "guess": {"ask": "다음 후보(5 + 8 + 9)를 보면 최고는 몇이 될까요?", "choices": ["21", "22", "23"], "answer": ["21"]}}, {"title": "5 8 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  후보"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  후보"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  후보"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  후보"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  후보"}, {"id": "r5", "type": "text", "x": 390, "y": 196, "size": 19, "label": "5 8 9  →  22  넘침", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "5 + 8 + 9 = 22", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "최고: 21", "size": 24}], "note": "5 + 8 + 9 = 22, 한도(21)를 넘어서 버려요.", "guess": {"ask": "다음 후보(6 + 7 + 8)를 보면 최고는 몇이 될까요?", "choices": ["21", "23"], "answer": ["21"]}}, {"title": "6 7 8", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  후보"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  후보"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  후보"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  후보"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  후보"}, {"id": "r5", "type": "text", "x": 390, "y": 196, "size": 19, "label": "5 8 9  →  22  넘침", "tone": "gray"}, {"id": "r6", "type": "text", "x": 390, "y": 226, "size": 19, "label": "6 7 8  →  21  후보", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "label": "6 + 7 + 8 = 21", "tone": "red"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "최고: 21", "size": 24}], "note": "6 + 7 + 8 = 21, 한도 안이지만 최고(21)보다 크지 않아서 그대로예요.", "guess": {"ask": "남은 후보 3개를 다 보면 최고는 몇일까요?", "choices": ["21", "24"], "answer": ["21"]}}, {"title": "6 7 9 / 6 8 9 / 7 8 9", "add": [{"id": "r0", "type": "text", "x": 390, "y": 46, "size": 19, "label": "5 6 7  →  18  후보"}, {"id": "r1", "type": "text", "x": 390, "y": 76, "size": 19, "label": "5 6 8  →  19  후보"}, {"id": "r2", "type": "text", "x": 390, "y": 106, "size": 19, "label": "5 6 9  →  20  후보"}, {"id": "r3", "type": "text", "x": 390, "y": 136, "size": 19, "label": "5 7 8  →  20  후보"}, {"id": "r4", "type": "text", "x": 390, "y": 166, "size": 19, "label": "5 7 9  →  21  후보"}, {"id": "r5", "type": "text", "x": 390, "y": 196, "size": 19, "label": "5 8 9  →  22  넘침", "tone": "gray"}, {"id": "r6", "type": "text", "x": 390, "y": 226, "size": 19, "label": "6 7 8  →  21  후보"}, {"id": "r7", "type": "text", "x": 390, "y": 256, "size": 19, "label": "6 7 9  →  22  넘침", "tone": "red"}, {"id": "r8", "type": "text", "x": 390, "y": 286, "size": 19, "label": "6 8 9  →  23  넘침", "tone": "red"}, {"id": "r9", "type": "text", "x": 390, "y": 316, "size": 19, "label": "7 8 9  →  24  넘침", "tone": "red"}, {"id": "c0", "type": "box", "x": 30, "y": 50, "w": 54, "h": 64, "label": "5", "size": 26}, {"id": "c1", "type": "box", "x": 96, "y": 50, "w": 54, "h": 64, "label": "6", "size": 26}, {"id": "c2", "type": "box", "x": 162, "y": 50, "w": 54, "h": 64, "label": "7", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c3", "type": "box", "x": 228, "y": 50, "w": 54, "h": 64, "label": "8", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "c4", "type": "box", "x": 294, "y": 50, "w": 54, "h": 64, "label": "9", "size": 26, "tone": "red", "fill": "hachure"}, {"id": "best", "type": "box", "x": 30, "y": 206, "w": 180, "h": 52, "label": "답: 21", "size": 24, "tone": "blue", "fill": "hachure"}, {"id": "cur", "type": "text", "x": 30, "y": 160, "size": 24, "tone": "gray", "label": "7 + 8 + 9 = 24"}], "note": "6 + 7 + 9 = 22, 한도(21)를 넘어서 버려요. 6 + 8 + 9 = 23, 한도(21)를 넘어서 버려요. 7 + 8 + 9 = 24, 한도(21)를 넘어서 버려요. 후보 10개를 빠짐없이 다 봤으니 답은 21이에요. 9 + 8 + 7처럼 큰 카드부터 고르면 24라서 한도를 넘어요."}]}
```
:::

빨간 카드가 지금 보는 후보예요. 오른쪽 목록에서 빨간 줄은 방금 본 후보, 회색 줄은 한도를 넘은 후보예요. 최고 칸이 파랗게 칠해진 단계가 최고가 바뀐 단계예요.

코드로는 `itertools` 모듈의 `combinations` 함수가 후보를 작은 순서대로 하나씩 만들어 줘요.

```python
from itertools import combinations

cards = [5, 6, 7, 8, 9]
limit = 21

best = 0
for trio in combinations(cards, 3):      # 3장 묶음을 하나씩 만들어 줘요
    s = sum(trio)
    ok = s <= limit
    if ok and s > best:
        best = s
    print(trio, s, "후보" if ok else "넘침", "→ 최고", best)
print("답:", best)
```

실행 결과

```text
(5, 6, 7) 18 후보 → 최고 18
(5, 6, 8) 19 후보 → 최고 19
(5, 6, 9) 20 후보 → 최고 20
(5, 7, 8) 20 후보 → 최고 20
(5, 7, 9) 21 후보 → 최고 21
(5, 8, 9) 22 넘침 → 최고 21
(6, 7, 8) 21 후보 → 최고 21
(6, 7, 9) 22 넘침 → 최고 21
(6, 8, 9) 23 넘침 → 최고 21
(7, 8, 9) 24 넘침 → 최고 21
답: 21
```

## 왜 이렇게 돼요?

1. 답은 반드시 후보 중 하나예요.
2. 후보를 하나도 빠뜨리지 않고 모두 검사했으니, 답도 검사했어요.
3. 그래서 결과가 틀릴 수 없어요. 걱정할 건 **시간**뿐이에요.
4. 걸리는 시간은 "후보 수 × 후보 하나를 검사하는 비용"이에요. 그래서 코드를 쓰기 전에 후보 수부터 계산해요.

## 이럴 땐 조심해요

후보 수는 입력이 조금만 커져도 폭발해요. 아래 값은 Python의 `math.comb`, `math.factorial` 함수와 거듭제곱으로 계산했어요.

| 후보 모양 | N | 후보 수 |
|---|---|---|
| 3장 조합 | 100 | 161,700 |
| 3장 조합 | 1,000 | 166,167,000 |
| 부분집합 | 20 | 1,048,576 |
| 부분집합 | 30 | 1,073,741,824 |
| 순열 | 10 | 3,628,800 |
| 순열 | 12 | 479,001,600 |

::: edge
**순서가 상관없는데 순열로 돌면** 같은 묶음을 여러 번 봐요. 5장에서 3장이면 조합은 10개인데 순열은 60개라서, 같은 일을 6배(3장을 줄 세우는 방법 수) 해요.
:::

- 후보가 억 단위를 넘어가면 다른 방법(이분 탐색, 동적 계획법, 그리디)을 찾아요.
- 조건을 만족하는 후보가 하나도 없을 수도 있어요. 위 예에서 처음 값 0이 "답 없음"과 구별되는지 문제를 보고 확인해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**완전 탐색**

후보를 끝까지 다 만든 뒤에 검사해요. 짜기 쉽고 틀릴 일이 없지만, 후보 수만큼 일해요.
:::
::: col
**백트래킹**

후보를 한 칸씩 만들다가, 이미 조건이 깨졌으면 그 아래는 만들지 않아요. 결과는 같고 일이 줄어요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript에는 `combinations` 같은 함수가 없어서 세 번호가 `i < j < k` 순서를 지키도록 중첩 반복문을 직접 써요. 안쪽 반복이 바깥 번호 다음부터 시작해야 같은 묶음을 두 번 보지 않아요.

```javascript
const cards = [5, 6, 7, 8, 9];
const limit = 21;
let best = 0, count = 0;
for (let i = 0; i < cards.length; i++)
  for (let j = i + 1; j < cards.length; j++)
    for (let k = j + 1; k < cards.length; k++) {
      count++;
      const s = cards[i] + cards[j] + cards[k];
      if (s <= limit && s > best) best = s;
    }
console.log("candidates:", count, "answer:", best);
```

실행 결과

```text
candidates: 10 answer: 21
```

고를 장 수가 입력마다 달라지면 반복문 개수를 미리 정할 수 없어요. 그때는 재귀로 한 장씩 고르는 백트래킹으로 넘어가요.
:::

## 스스로 확인해 봐요

::: check
카드 20장 중 3장을 고르는 완전 탐색과, 20장의 모든 부분집합을 보는 완전 탐색은 후보가 각각 몇 개일까요?

3장 조합은 20 × 19 × 18 ÷ 6 = 1,140개, 부분집합은 2^20 = 1,048,576개예요. 같은 20장이라도 후보 모양에 따라 일의 양이 천 배쯤 달라요.
:::

::: check
중첩 반복문에서 안쪽 번호를 바깥 번호 다음이 아니라 처음(0)부터 시작하면 무엇이 잘못될까요? 내 말로 설명해 보세요.

같은 카드를 두 번 고르거나, 같은 묶음을 순서만 바꿔 여러 번 세요. 최댓값 문제라면 같은 카드를 두 번 쓴 합이 답으로 나올 수 있어요.
:::

::: check
안 보고 다시 만들어 보기: 위 문제를 처음부터 다시 풀어 보세요. 코드를 쓰기 전에 먼저 적어야 할 숫자는 무엇일까요?

후보 수예요. C(N, 3)을 계산해 감당할 만한지 본 다음에 반복문을 써요.
:::
