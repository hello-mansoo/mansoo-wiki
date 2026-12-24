---
{
  "title": "분할 정복",
  "titleEn": "Divide and Conquer",
  "summary": "같은 모양의 작은 문제로 나눠 각각 풀고, 답을 합쳐 원래 답을 만들어요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["design","recursion","sorting"],
  "links": [
    {"to":"algorithms/recursion-call-stack","kind":"builds_on","reason":"분할 정복은 작은 문제를 같은 함수에 다시 맡기니 재귀로 써요. 재귀가 기저 사례에서 멈추고 돌아오는 흐름을 알면 나누기와 합치기 순서가 보여요."},
    {"to":"algorithms/sorting-compare","kind":"then","reason":"병합 정렬과 퀵 정렬은 둘 다 분할 정복이에요. 나누는 쪽에서 일하느냐(퀵) 합치는 쪽에서 일하느냐(병합)만 달라서, 정렬 비교 글에서 둘을 나란히 볼 수 있어요."},
    {"to":"algorithms/binary-search","kind":"then","reason":"이분 탐색은 반으로 나눈 뒤 한쪽만 풀고 다른 쪽은 버려요. 작은 문제가 하나뿐인 분할 정복이라 O(log N)이 나와요."},
    {"to":"algorithms/dynamic-programming","kind":"contrasts","reason":"작은 문제들이 서로 겹치지 않으면 분할 정복이 맞고, 같은 작은 문제가 여러 번 나오면 답을 표에 적어 두는 동적 계획법이 맞아요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., §2.3 Designing algorithms; Ch. 4 Divide-and-Conquer","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Getting things sorted in V8","url":"https://v8.dev/blog/array-sort","publisher":"V8 project","kind":"article","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

뒤섞인 카드 8장을 빨리 정렬하려면 어떻게 할까요? 모든 카드를 서로 비교하면 O(N²)이에요. 카드가 10만 장이면 약 50억 번이죠.

그런데 **이미 정렬된 두 묶음을 합치는 일**은 쉬워요. 두 묶음의 맨 앞 카드 중 작은 것을 하나씩 내려놓으면 카드 수만큼만 일하면 돼요. 그러면 "반으로 나눠 각각 정렬하고, 합친다"를 되풀이하면 되겠죠? 큰 문제를 바로 풀기 어려울 때, 같은 모양의 작은 문제로 쪼개면 풀리는 경우가 많아요.

## 이름부터 알고 가요

- **분할 정복(Divide and Conquer)**: 세 단계로 푸는 설계 방법이에요.
  - **분할(Divide)**: 문제를 같은 모양의 작은 문제로 나눠요.
  - **정복(Conquer)**: 작은 문제를 재귀로 풀어요. 충분히 작으면(**기저 사례**, base case) 바로 답해요.
  - **결합(Combine)**: 작은 답들을 합쳐 원래 문제의 답을 만들어요.
- **병합 정렬(Merge Sort)**: 반으로 나누고, 정렬된 두 반쪽을 합치는 정렬.
- **점화식(Recurrence)**: 크기 N의 시간을 더 작은 크기의 시간으로 적은 식. 병합 정렬은 T(N) = 2T(N/2) + N이에요. T(N)은 크기 N을 푸는 시간, 2T(N/2)는 반쪽 둘을 푸는 시간, 마지막 N은 합치는 시간이에요.

반 친구 서른 명의 시험지를 점수순으로 정리한다고 해 봐요. 두 사람에게 반씩 나눠 주고, 정리돼 돌아온 두 묶음을 맨 위끼리 비교하며 합치면 돼요. 받은 사람도 똑같이 다시 나눠 맡기고요.

## 한 칸씩 따라가 봐요

처음 상태는 섞인 카드 [5, 2, 7, 1, 8, 3, 6, 4]예요. 반으로 나누기를 세 번(8 → 4 → 2 → 1장) 하면 모두 1장짜리 묶음이 되고, 1장은 이미 정렬돼 있어요. 이제 합치며 묶음을 키워요.

::: sketch
```json
{"caption": "병합 정렬: 반씩 나눈 뒤 정렬된 묶음끼리 합치기", "kind": "frames", "width": 720, "height": 440, "frames": [{"title": "처음", "add": [{"id": "r0c0_0", "type": "box", "x": 210, "y": 22, "w": 44, "h": 38, "label": "5"}, {"id": "r0c0_1", "type": "box", "x": 258, "y": 22, "w": 44, "h": 38, "label": "2"}, {"id": "r0c0_2", "type": "box", "x": 306, "y": 22, "w": 44, "h": 38, "label": "7"}, {"id": "r0c0_3", "type": "box", "x": 354, "y": 22, "w": 44, "h": 38, "label": "1"}, {"id": "r0c0_4", "type": "box", "x": 402, "y": 22, "w": 44, "h": 38, "label": "8"}, {"id": "r0c0_5", "type": "box", "x": 450, "y": 22, "w": 44, "h": 38, "label": "3"}, {"id": "r0c0_6", "type": "box", "x": 498, "y": 22, "w": 44, "h": 38, "label": "6"}, {"id": "r0c0_7", "type": "box", "x": 546, "y": 22, "w": 44, "h": 38, "label": "4"}, {"id": "lab0", "type": "text", "x": 24, "y": 41.0, "size": 18, "label": "처음"}], "note": "섞인 카드 8장이에요. 가운데에서 반으로 나눠 볼게요.", "guess": {"ask": "반으로 몇 번 나누면 모두 1장이 될까요?", "choices": ["2", "3", "4", "8"], "answer": ["3"]}}, {"title": "나누기 1", "add": [{"id": "r0c0_0", "type": "box", "x": 210, "y": 22, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r0c0_1", "type": "box", "x": 258, "y": 22, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r0c0_2", "type": "box", "x": 306, "y": 22, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r0c0_3", "type": "box", "x": 354, "y": 22, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r0c0_4", "type": "box", "x": 402, "y": 22, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r0c0_5", "type": "box", "x": 450, "y": 22, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r0c0_6", "type": "box", "x": 498, "y": 22, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r0c0_7", "type": "box", "x": 546, "y": 22, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r1c0_0", "type": "box", "x": 199, "y": 78, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r1c0_1", "type": "box", "x": 247, "y": 78, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r1c0_2", "type": "box", "x": 295, "y": 78, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r1c0_3", "type": "box", "x": 343, "y": 78, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r1c1_0", "type": "box", "x": 413, "y": 78, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r1c1_1", "type": "box", "x": 461, "y": 78, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r1c1_2", "type": "box", "x": 509, "y": 78, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r1c1_3", "type": "box", "x": 557, "y": 78, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "lab1", "type": "text", "x": 24, "y": 97.0, "size": 18, "label": "나누기 1"}], "note": "묶음마다 가운데에서 잘라요: [5, 2, 7, 1] [8, 3, 6, 4]. 아직 정렬은 하나도 안 했어요."}, {"title": "나누기 2", "add": [{"id": "r1c0_0", "type": "box", "x": 199, "y": 78, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r1c0_1", "type": "box", "x": 247, "y": 78, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r1c0_2", "type": "box", "x": 295, "y": 78, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r1c0_3", "type": "box", "x": 343, "y": 78, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r1c1_0", "type": "box", "x": 413, "y": 78, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r1c1_1", "type": "box", "x": 461, "y": 78, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r1c1_2", "type": "box", "x": 509, "y": 78, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r1c1_3", "type": "box", "x": 557, "y": 78, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r2c0_0", "type": "box", "x": 177, "y": 134, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r2c0_1", "type": "box", "x": 225, "y": 134, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r2c1_0", "type": "box", "x": 295, "y": 134, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r2c1_1", "type": "box", "x": 343, "y": 134, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r2c2_0", "type": "box", "x": 413, "y": 134, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r2c2_1", "type": "box", "x": 461, "y": 134, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r2c3_0", "type": "box", "x": 531, "y": 134, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r2c3_1", "type": "box", "x": 579, "y": 134, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "lab2", "type": "text", "x": 24, "y": 153.0, "size": 18, "label": "나누기 2"}], "note": "묶음마다 가운데에서 잘라요: [5, 2] [7, 1] [8, 3] [6, 4]. 아직 정렬은 하나도 안 했어요."}, {"title": "나누기 3: 1장씩", "add": [{"id": "r2c0_0", "type": "box", "x": 177, "y": 134, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r2c0_1", "type": "box", "x": 225, "y": 134, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r2c1_0", "type": "box", "x": 295, "y": 134, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r2c1_1", "type": "box", "x": 343, "y": 134, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r2c2_0", "type": "box", "x": 413, "y": 134, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r2c2_1", "type": "box", "x": 461, "y": 134, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r2c3_0", "type": "box", "x": 531, "y": 134, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r2c3_1", "type": "box", "x": 579, "y": 134, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r3c0_0", "type": "box", "x": 133, "y": 190, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r3c1_0", "type": "box", "x": 203, "y": 190, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r3c2_0", "type": "box", "x": 273, "y": 190, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r3c3_0", "type": "box", "x": 343, "y": 190, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r3c4_0", "type": "box", "x": 413, "y": 190, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r3c5_0", "type": "box", "x": 483, "y": 190, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r3c6_0", "type": "box", "x": 553, "y": 190, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r3c7_0", "type": "box", "x": 623, "y": 190, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "lab3", "type": "text", "x": 24, "y": 209.0, "size": 18, "label": "나누기 3"}], "note": "모두 1장짜리 묶음이 됐어요. 1장은 ==그 자체로 정렬돼 있어요==(기저 사례). 이제 합칠 차례예요.", "guess": {"ask": "[5]와 [2]를 합치면?", "choices": ["[5, 2]", "[2, 5]"], "answer": ["[2, 5]"]}}, {"title": "합치기 1", "add": [{"id": "r3c0_0", "type": "box", "x": 133, "y": 190, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r3c1_0", "type": "box", "x": 203, "y": 190, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r3c2_0", "type": "box", "x": 273, "y": 190, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r3c3_0", "type": "box", "x": 343, "y": 190, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r3c4_0", "type": "box", "x": 413, "y": 190, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r3c5_0", "type": "box", "x": 483, "y": 190, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r3c6_0", "type": "box", "x": 553, "y": 190, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r3c7_0", "type": "box", "x": 623, "y": 190, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r4c0_0", "type": "box", "x": 177, "y": 246, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r4c0_1", "type": "box", "x": 225, "y": 246, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r4c1_0", "type": "box", "x": 295, "y": 246, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r4c1_1", "type": "box", "x": 343, "y": 246, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r4c2_0", "type": "box", "x": 413, "y": 246, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r4c2_1", "type": "box", "x": 461, "y": 246, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "r4c3_0", "type": "box", "x": 531, "y": 246, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "r4c3_1", "type": "box", "x": 579, "y": 246, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "lab4", "type": "text", "x": 24, "y": 265.0, "size": 18, "label": "합치기 1"}, {"id": "cnt4", "type": "text", "x": 637, "y": 265.0, "size": 18, "tone": "blue", "label": "8장"}], "note": "이웃한 두 묶음의 맨 앞끼리 비교해 작은 것부터 내려놓아요: [2, 5] [1, 7] [3, 8] [4, 6]. 이 단계에서 **8장**, 지금까지 8장 놓았어요.", "guess": {"ask": "[2, 5]와 [1, 7]를 합칠 때 처음 내려놓는 카드는?", "choices": ["1", "2", "5", "7"], "answer": ["1"]}}, {"title": "합치기 2", "add": [{"id": "r4c0_0", "type": "box", "x": 177, "y": 246, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r4c0_1", "type": "box", "x": 225, "y": 246, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r4c1_0", "type": "box", "x": 295, "y": 246, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r4c1_1", "type": "box", "x": 343, "y": 246, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r4c2_0", "type": "box", "x": 413, "y": 246, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r4c2_1", "type": "box", "x": 461, "y": 246, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r4c3_0", "type": "box", "x": 531, "y": 246, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r4c3_1", "type": "box", "x": 579, "y": 246, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r5c0_0", "type": "box", "x": 199, "y": 302, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r5c0_1", "type": "box", "x": 247, "y": 302, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r5c0_2", "type": "box", "x": 295, "y": 302, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r5c0_3", "type": "box", "x": 343, "y": 302, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r5c1_0", "type": "box", "x": 413, "y": 302, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r5c1_1", "type": "box", "x": 461, "y": 302, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "r5c1_2", "type": "box", "x": 509, "y": 302, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r5c1_3", "type": "box", "x": 557, "y": 302, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "lab5", "type": "text", "x": 24, "y": 321.0, "size": 18, "label": "합치기 2"}, {"id": "cnt5", "type": "text", "x": 615, "y": 321.0, "size": 18, "tone": "blue", "label": "8장"}], "note": "이웃한 두 묶음의 맨 앞끼리 비교해 작은 것부터 내려놓아요: [1, 2, 5, 7] [3, 4, 6, 8]. 이 단계에서 **8장**, 지금까지 16장 놓았어요.", "guess": {"ask": "끝까지 합치면 내려놓은 카드는 모두 몇 장일까요?", "choices": ["16", "24", "64"], "answer": ["24"]}}, {"title": "합치기 3", "add": [{"id": "r5c0_0", "type": "box", "x": 199, "y": 302, "w": 44, "h": 38, "label": "1", "tone": "gray"}, {"id": "r5c0_1", "type": "box", "x": 247, "y": 302, "w": 44, "h": 38, "label": "2", "tone": "gray"}, {"id": "r5c0_2", "type": "box", "x": 295, "y": 302, "w": 44, "h": 38, "label": "5", "tone": "gray"}, {"id": "r5c0_3", "type": "box", "x": 343, "y": 302, "w": 44, "h": 38, "label": "7", "tone": "gray"}, {"id": "r5c1_0", "type": "box", "x": 413, "y": 302, "w": 44, "h": 38, "label": "3", "tone": "gray"}, {"id": "r5c1_1", "type": "box", "x": 461, "y": 302, "w": 44, "h": 38, "label": "4", "tone": "gray"}, {"id": "r5c1_2", "type": "box", "x": 509, "y": 302, "w": 44, "h": 38, "label": "6", "tone": "gray"}, {"id": "r5c1_3", "type": "box", "x": 557, "y": 302, "w": 44, "h": 38, "label": "8", "tone": "gray"}, {"id": "r6c0_0", "type": "box", "x": 210, "y": 358, "w": 44, "h": 38, "label": "1", "tone": "red", "fill": "hachure"}, {"id": "r6c0_1", "type": "box", "x": 258, "y": 358, "w": 44, "h": 38, "label": "2", "tone": "red", "fill": "hachure"}, {"id": "r6c0_2", "type": "box", "x": 306, "y": 358, "w": 44, "h": 38, "label": "3", "tone": "red", "fill": "hachure"}, {"id": "r6c0_3", "type": "box", "x": 354, "y": 358, "w": 44, "h": 38, "label": "4", "tone": "red", "fill": "hachure"}, {"id": "r6c0_4", "type": "box", "x": 402, "y": 358, "w": 44, "h": 38, "label": "5", "tone": "red", "fill": "hachure"}, {"id": "r6c0_5", "type": "box", "x": 450, "y": 358, "w": 44, "h": 38, "label": "6", "tone": "red", "fill": "hachure"}, {"id": "r6c0_6", "type": "box", "x": 498, "y": 358, "w": 44, "h": 38, "label": "7", "tone": "red", "fill": "hachure"}, {"id": "r6c0_7", "type": "box", "x": 546, "y": 358, "w": 44, "h": 38, "label": "8", "tone": "red", "fill": "hachure"}, {"id": "lab6", "type": "text", "x": 24, "y": 377.0, "size": 18, "label": "합치기 3"}, {"id": "cnt6", "type": "text", "x": 604, "y": 377.0, "size": 18, "tone": "blue", "label": "8장"}], "note": "이웃한 두 묶음의 맨 앞끼리 비교해 작은 것부터 내려놓아요: [1, 2, 3, 4, 5, 6, 7, 8]. 이 단계에서 **8장**, 지금까지 24장 놓았어요. 단계 3개 × 8장 = 24번이에요."}]}
```
:::

위 네 줄이 나누기, 아래 세 줄이 합치기예요. 빨간 줄이 이번 단계에서 만든 묶음이고, 회색 줄은 지난 단계예요. 오른쪽 숫자는 그 단계에서 카드를 내려놓은 횟수예요. 그림은 같은 깊이의 합치기를 한 줄에 모아 보여 줘요.

코드는 왼쪽 묶음부터 깊이 먼저 합쳐서 순서만 달라요. 출력의 들여쓰기가 재귀 깊이예요.

```python
placed = 0                         # 합치면서 카드를 놓은 횟수

def merge_sort(a, depth=0):
    global placed
    if len(a) <= 1:                # 기저 사례: 1장은 이미 정렬돼 있어요
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid], depth + 1)     # 나누기 + 정복
    right = merge_sort(a[mid:], depth + 1)
    merged, i, j = [], 0, 0        # 합치기: 두 묶음의 맨 앞 중 작은 것부터
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    merged += left[i:] + right[j:]
    placed += len(merged)
    print("  " * depth + f"합침 {left} + {right} → {merged}")
    return merged

print(merge_sort([5, 2, 7, 1, 8, 3, 6, 4]))
print("놓은 횟수:", placed)
```

실행 결과

```text
    합침 [5] + [2] → [2, 5]
    합침 [7] + [1] → [1, 7]
  합침 [2, 5] + [1, 7] → [1, 2, 5, 7]
    합침 [8] + [3] → [3, 8]
    합침 [6] + [4] → [4, 6]
  합침 [3, 8] + [4, 6] → [3, 4, 6, 8]
합침 [1, 2, 5, 7] + [3, 4, 6, 8] → [1, 2, 3, 4, 5, 6, 7, 8]
[1, 2, 3, 4, 5, 6, 7, 8]
놓은 횟수: 24
```

## 왜 이렇게 돼요?

1. 합치기 한 번은 두 묶음의 카드 수만큼 일해요. 맨 앞끼리만 비교해도 되는 건 두 묶음이 **이미 정렬돼 있어서**예요. 남은 카드 중 가장 작은 것은 반드시 둘 중 한쪽 맨 앞에 있거든요.
2. 같은 깊이의 묶음들을 합치면 카드 전체(N장)를 한 번씩 내려놓아요.
3. 깊이는 "반으로 몇 번 나누면 1장이 되나", 즉 log₂N이에요. 8장이면 3단계예요.
4. 그래서 전체는 N × log₂N = 8 × 3 = 24번이에요. N = 10만이면 약 166만 번이라, 모든 쌍 비교(약 50억 번)와는 비교가 안 돼요.

## 이럴 땐 조심해요

- **작은 문제가 겹치면 낭비예요.** 피보나치 재귀(`fib(n − 1) + fib(n − 2)`)도 나눠 풀지만, 같은 작은 문제를 수없이 다시 풀어요. 겹치면 답을 적어 두는 동적 계획법(DP)으로 바꿔요.
- **나누기가 한쪽으로 쏠리면 느려요.** 퀵 정렬이 기준값을 매번 최솟값으로 고르면 N−1장과 0장으로 나뉘어 깊이가 N, 전체 O(N²)이 돼요. 반씩 나뉘어야 깊이가 log N이에요.
- **결합이 비싸면 이득이 없어요.** 합치는 데 O(N²)이 들면 나눠도 전체가 O(N²) 이상이에요. 분할 정복의 속도는 결합 비용이 정해요.
- **작은 문제가 하나뿐일 수도 있어요.** 이분 탐색과 빠른 거듭제곱은 반으로 줄인 문제 하나만 풀어서 O(log N)이에요. 지수 b를 반씩 줄이는 횟수는 b의 이진 자릿수만큼이라, b = 10¹⁸이어도 60번이에요. Python의 `pow(a, b, m)` 함수도 지수를 이진수로 쪼개는 같은 아이디어로 빠르게 계산해요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**분할 정복 (병합 정렬)**

작은 문제들이 서로 겹치지 않아요. 나눠 풀고 합쳐 올라오면 끝이에요.
:::
::: col
**동적 계획법 (피보나치)**

같은 작은 문제가 여러 번 나와요. 한 번 푼 답을 표에 적어 두고 다시 꺼내 써요.
:::
::::

재귀로 쓰는 점은 깊이 우선 탐색(DFS)과 같아요. 하지만 DFS는 갈 곳을 찾아다니고, 분할 정복은 답을 합쳐 올라와요.

::: fold
**JavaScript를 안다면**

`Array.prototype.sort` 메서드는 V8에서 병합 정렬을 다듬은 TimSort를 써요(V8 블로그 "Getting things sorted in V8"). Python의 `sorted` 함수도 TimSort 계열이에요. 그래서 두 언어 모두 병합 정렬을 직접 짤 일은 드물어요. 분할 정복은 "정렬 한 번 = N log N"이 왜 나오는지 이해하고, 처음 보는 문제를 쪼개 보는 생각 도구예요.
:::

## 스스로 확인해 봐요

::: check
카드 16장을 병합 정렬하면 합치기 단계는 몇 개이고, 카드를 내려놓는 총 횟수는 얼마일까요?

log₂16 = 4단계이고, 단계마다 16장이라 16 × 4 = 64번이에요.
:::

::: check
"정렬된 두 묶음의 맨 앞만 비교하면 된다"가 깨지는 상황을 하나 말해 보세요.

두 묶음 중 하나라도 정렬돼 있지 않으면 깨져요. 그때는 남은 가장 작은 카드가 맨 앞이 아닌 곳에 있을 수 있어요. 그래서 기저 사례(1장)부터 정렬된 묶음만 위로 올려 보내요.
:::

::: check
안 보고 다시 그려 보기: [4, 1, 3, 2]를 종이에 적고 나누기와 합치기를 끝까지 해 보세요. 어느 단계에서 실제 비교가 일어나나요?

나누기: [4, 1] [3, 2] → [4] [1] [3] [2]. 합치기: [1, 4] [2, 3] → [1, 2, 3, 4]. 비교는 합치기 단계에서만 해요.
:::
