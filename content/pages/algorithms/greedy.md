---
{
  "title": "그리디와 교환 논증",
  "titleEn": "Greedy Algorithm · Exchange Argument",
  "summary": "매 순간 지금 가장 좋아 보이는 걸 고르고, 그게 손해 없음을 교환 논증으로 보여요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["greedy","proof","sorting"],
  "links": [
    {"to":"algorithms/sorting-compare","kind":"builds_on","reason":"그리디는 대부분 '무엇부터 볼지' 정하는 정렬로 시작해요. 정렬 기준이 곧 그리디의 선택 규칙이라, 정렬을 알아야 그리디를 짤 수 있어요."},
    {"to":"algorithms/dynamic-programming","kind":"contrasts","reason":"그리디는 지금 가장 좋은 것 하나만 따라가고, 동적 계획법은 모든 작은 문제의 답을 표에 남겨 비교해요. 동전 1·3·4원으로 6원을 만들 때 두 방법의 답이 갈려요."},
    {"to":"algorithms/mst","kind":"applies","reason":"최소 신장 트리의 크루스칼 알고리즘은 고리를 만들지 않으면 가장 싼 간선부터 고르는 그리디예요. 교환 논증으로 더 비싼 간선을 싼 간선으로 바꿔도 손해가 없음을 보여요."},
    {"to":"algorithms/dijkstra","kind":"applies","reason":"다익스트라는 아직 확정하지 않은 칸 중 지금 가장 가까운 칸을 확정하는 그리디예요. 간선 비용이 음수가 아니어야 이 선택이 손해가 없어요."}
  ],
  "sources": [
    {"title":"Introduction to Algorithms, 4th ed., Ch. 15 Greedy Algorithms (§15.1 activity selection, §15.2 elements of the greedy strategy)","publisher":"MIT Press","kind":"book","accessed":"2026-12-21"},
    {"title":"Competitive Programmer's Handbook, Ch. 6 Greedy algorithms (6.1 Coin problem)","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen (draft, 2018)","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

회의실 하나에 회의를 최대한 많이 넣고 싶어요. 어떤 회의를 고를까요? 모든 조합을 다 보면 회의 N개에 2^N가지라 금방 끝나지 않아요. 그리디는 **정해진 기준으로 한 번 훑으면서, 매번 지금 가장 좋아 보이는 걸 고르고 되돌리지 않아요.** 아주 빠르지만, 그 선택이 정말 손해가 없는지 **증명한 뒤에** 써야 해요. 증명 없이 쓴 그리디는 그럴듯한 오답을 내거든요.

## 이름부터 알고 가요

- **그리디 알고리즘(Greedy Algorithm, 탐욕 알고리즘)**: 단계마다 기준상 가장 좋은 것 하나를 고르고, 고른 것을 다시 바꾸지 않는 방법이에요.
- **탐욕 선택 속성(Greedy-Choice Property)**: 그리디가 처음 고른 것을 포함하는 최적해가 언제나 하나는 있다는 성질이에요.
- **최적 부분 구조(Optimal Substructure)**: 하나를 고른 뒤 남은 문제의 최적해를 붙이면 전체 최적해가 된다는 성질이에요.
- **교환 논증(Exchange Argument)**: 아무 최적해나 가져와서, 점수를 잃지 않고 한 칸씩 그리디의 선택으로 바꿔 끼울 수 있음을 보이는 증명 방법이에요.
- **반례(Counterexample)**: 규칙이 틀린 답을 내는 입력 하나예요.

뷔페에서 접시가 하나뿐일 때 눈앞의 가장 맛있어 보이는 것부터 담는 게 그리디예요. 그게 정말 최선인지는 따져 봐야 알죠.

## 한 칸씩 따라가 봐요

회의 다섯 개(시작, 끝)가 있어요. 앞 회의가 끝나는 시각에 다음 회의를 바로 시작해도 돼요.

`(2, 5) (1, 3) (6, 8) (4, 7) (8, 10)`

처음엔 고른 회의가 없고, 마지막으로 고른 회의가 끝나는 시각은 0이에요. 규칙은 이래요. **끝나는 시각이 이른 순서로 보면서, 마지막 끝 시각 이후에 시작하는 회의면 골라요.**

::: sketch
```json
{"caption": "회의실 배정: 끝나는 시각이 이른 회의부터, 겹치지 않으면 골라요", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음: 끝나는 시각 순", "add": [{"id": "ax", "type": "line", "x": 60, "y": 300, "x2": 580, "y2": 300, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 55, "y": 322, "size": 18, "tone": "mute", "label": "0"}, {"id": "tk1", "type": "text", "x": 107, "y": 322, "size": 18, "tone": "mute", "label": "1"}, {"id": "tk2", "type": "text", "x": 159, "y": 322, "size": 18, "tone": "mute", "label": "2"}, {"id": "tk3", "type": "text", "x": 211, "y": 322, "size": 18, "tone": "mute", "label": "3"}, {"id": "tk4", "type": "text", "x": 263, "y": 322, "size": 18, "tone": "mute", "label": "4"}, {"id": "tk5", "type": "text", "x": 315, "y": 322, "size": 18, "tone": "mute", "label": "5"}, {"id": "tk6", "type": "text", "x": 367, "y": 322, "size": 18, "tone": "mute", "label": "6"}, {"id": "tk7", "type": "text", "x": 419, "y": 322, "size": 18, "tone": "mute", "label": "7"}, {"id": "tk8", "type": "text", "x": 471, "y": 322, "size": 18, "tone": "mute", "label": "8"}, {"id": "tk9", "type": "text", "x": 523, "y": 322, "size": 18, "tone": "mute", "label": "9"}, {"id": "tk10", "type": "text", "x": 570, "y": 322, "size": 18, "tone": "mute", "label": "10"}, {"id": "b0", "type": "box", "x": 112, "y": 40, "w": 104, "h": 34, "label": "1–3"}, {"id": "b1", "type": "box", "x": 164, "y": 90, "w": 156, "h": 34, "label": "2–5"}, {"id": "b2", "type": "box", "x": 268, "y": 140, "w": 156, "h": 34, "label": "4–7"}, {"id": "b3", "type": "box", "x": 372, "y": 190, "w": 104, "h": 34, "label": "6–8"}, {"id": "b4", "type": "box", "x": 476, "y": 240, "w": 104, "h": 34, "label": "8–10"}, {"id": "le0", "type": "line", "x": 60, "y": 28, "x2": 60, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 60, "y": 76, "x2": 60, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 60, "y": 126, "x2": 60, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 60, "y": 176, "x2": 60, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 60, "y": 226, "x2": 60, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 60, "y": 276, "x2": 60, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 200, "y": 340, "size": 19, "tone": "blue", "label": "마지막 끝 = 0"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "고른 회의: 0개"}], "note": "회의 다섯 개를 끝나는 시각이 이른 순서로 위에서부터 줄 세웠어요. 파란 세로줄은 마지막으로 고른 회의가 끝나는 시각인데, 아직 고른 게 없어서 0이에요.", "guess": {"ask": "가장 먼저 볼 회의는 고를까요?", "choices": ["고름", "버림"], "answer": ["고름"]}}, {"title": "1–3 고름", "add": [{"id": "b0", "type": "box", "x": 112, "y": 40, "w": 104, "h": 34, "label": "1–3", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 216, "y": 28, "x2": 216, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 216, "y": 76, "x2": 216, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 216, "y": 126, "x2": 216, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 216, "y": 176, "x2": 216, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 216, "y": 226, "x2": 216, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 216, "y": 276, "x2": 216, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 224, "y": 340, "size": 19, "tone": "blue", "label": "마지막 끝 = 3"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "고른 회의: 1개"}], "note": "1–3 회의는 시작(1)이 마지막 끝(0) 이상이라 겹치지 않아요. 골라요. 마지막 끝이 **3**으로 옮겨 가요.", "guess": {"ask": "다음 회의(2–5)는 고를까요?", "choices": ["고름", "버림"], "answer": ["버림"]}}, {"title": "2–5 버림", "add": [{"id": "b0", "type": "box", "x": 112, "y": 40, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "b1", "type": "box", "x": 164, "y": 90, "w": 156, "h": 34, "label": "2–5", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 216, "y": 28, "x2": 216, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 216, "y": 76, "x2": 216, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 216, "y": 126, "x2": 216, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 216, "y": 176, "x2": 216, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 216, "y": 226, "x2": 216, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 216, "y": 276, "x2": 216, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 224, "y": 340, "size": 19, "tone": "blue", "label": "마지막 끝 = 3"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "고른 회의: 1개"}], "note": "2–5 회의는 시작(2)이 마지막 끝(3)보다 일러서 이미 고른 회의와 겹쳐요. 버려요.", "guess": {"ask": "다음 회의(4–7)는 고를까요?", "choices": ["고름", "버림"], "answer": ["고름"]}}, {"title": "4–7 고름", "add": [{"id": "b1", "type": "box", "x": 164, "y": 90, "w": 156, "h": 34, "label": "2–5", "tone": "gray"}, {"id": "b2", "type": "box", "x": 268, "y": 140, "w": 156, "h": 34, "label": "4–7", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 424, "y": 28, "x2": 424, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 424, "y": 76, "x2": 424, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 424, "y": 126, "x2": 424, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 424, "y": 176, "x2": 424, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 424, "y": 226, "x2": 424, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 424, "y": 276, "x2": 424, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 432, "y": 340, "size": 19, "tone": "blue", "label": "마지막 끝 = 7"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "고른 회의: 2개"}], "note": "4–7 회의는 시작(4)이 마지막 끝(3) 이상이라 겹치지 않아요. 골라요. 마지막 끝이 **7**로 옮겨 가요.", "guess": {"ask": "다음 회의(6–8)는 고를까요?", "choices": ["고름", "버림"], "answer": ["버림"]}}, {"title": "6–8 버림", "add": [{"id": "b2", "type": "box", "x": 268, "y": 140, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "b3", "type": "box", "x": 372, "y": 190, "w": 104, "h": 34, "label": "6–8", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 424, "y": 28, "x2": 424, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 424, "y": 76, "x2": 424, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 424, "y": 126, "x2": 424, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 424, "y": 176, "x2": 424, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 424, "y": 226, "x2": 424, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 424, "y": 276, "x2": 424, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 432, "y": 340, "size": 19, "tone": "blue", "label": "마지막 끝 = 7"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "고른 회의: 2개"}], "note": "6–8 회의는 시작(6)이 마지막 끝(7)보다 일러서 이미 고른 회의와 겹쳐요. 버려요.", "guess": {"ask": "다음 회의(8–10)는 고를까요?", "choices": ["고름", "버림"], "answer": ["고름"]}}, {"title": "8–10 고름", "add": [{"id": "b3", "type": "box", "x": 372, "y": 190, "w": 104, "h": 34, "label": "6–8", "tone": "gray"}, {"id": "b4", "type": "box", "x": 476, "y": 240, "w": 104, "h": 34, "label": "8–10", "tone": "red", "fill": "hachure"}, {"id": "le0", "type": "line", "x": 580, "y": 28, "x2": 580, "y2": 38, "tone": "blue"}, {"id": "le1", "type": "line", "x": 580, "y": 76, "x2": 580, "y2": 88, "tone": "blue"}, {"id": "le2", "type": "line", "x": 580, "y": 126, "x2": 580, "y2": 138, "tone": "blue"}, {"id": "le3", "type": "line", "x": 580, "y": 176, "x2": 580, "y2": 188, "tone": "blue"}, {"id": "le4", "type": "line", "x": 580, "y": 226, "x2": 580, "y2": 238, "tone": "blue"}, {"id": "le5", "type": "line", "x": 580, "y": 276, "x2": 580, "y2": 298, "tone": "blue"}, {"id": "lel", "type": "text", "x": 470, "y": 340, "size": 19, "tone": "blue", "label": "마지막 끝 = 10"}, {"id": "cnt", "type": "text", "x": 24, "y": 340, "size": 19, "label": "고른 회의: 3개"}], "note": "8–10 회의는 시작(8)이 마지막 끝(7) 이상이라 겹치지 않아요. 골라요. 마지막 끝이 **10**으로 옮겨 가요. 끝까지 한 번 훑었더니 회의 3개(1–3, 4–7, 8–10)가 골라졌어요. 32가지 조합을 다 대 봐도 3개가 최대예요."}]}
```
:::

빨간 막대가 지금 보는 회의, 파란 막대는 고른 회의, 회색 막대는 버린 회의예요. 파란 세로줄이 마지막으로 고른 회의가 끝나는 시각이에요.

이 답이 정말 최대일까요? 교환 논증으로 확인해 봐요. 회의 3개짜리 **다른** 최적해 하나에서 출발해, 맨 앞부터 그리디의 선택으로 하나씩 바꿔 끼워요.

::: sketch
```json
{"caption": "교환 논증: 다른 최적해를 한 칸씩 그리디의 선택으로 바꿔 끼워요", "kind": "frames", "width": 640, "height": 300, "frames": [{"title": "다른 최적해에서 출발", "add": [{"id": "ax", "type": "line", "x": 60, "y": 240, "x2": 580, "y2": 240, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 55, "y": 262, "size": 18, "tone": "mute", "label": "0"}, {"id": "tk1", "type": "text", "x": 107, "y": 262, "size": 18, "tone": "mute", "label": "1"}, {"id": "tk2", "type": "text", "x": 159, "y": 262, "size": 18, "tone": "mute", "label": "2"}, {"id": "tk3", "type": "text", "x": 211, "y": 262, "size": 18, "tone": "mute", "label": "3"}, {"id": "tk4", "type": "text", "x": 263, "y": 262, "size": 18, "tone": "mute", "label": "4"}, {"id": "tk5", "type": "text", "x": 315, "y": 262, "size": 18, "tone": "mute", "label": "5"}, {"id": "tk6", "type": "text", "x": 367, "y": 262, "size": 18, "tone": "mute", "label": "6"}, {"id": "tk7", "type": "text", "x": 419, "y": 262, "size": 18, "tone": "mute", "label": "7"}, {"id": "tk8", "type": "text", "x": 471, "y": 262, "size": 18, "tone": "mute", "label": "8"}, {"id": "tk9", "type": "text", "x": 523, "y": 262, "size": 18, "tone": "mute", "label": "9"}, {"id": "tk10", "type": "text", "x": 570, "y": 262, "size": 18, "tone": "mute", "label": "10"}, {"id": "lo", "type": "text", "x": 24, "y": 48, "size": 19, "label": "어떤 최적해 (3개)"}, {"id": "lg", "type": "text", "x": 24, "y": 148, "size": 19, "tone": "mute", "label": "그리디의 답 (3개)"}, {"id": "o0", "type": "box", "x": 164, "y": 70, "w": 156, "h": 34, "label": "2–5", "tone": "red", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 372, "y": 70, "w": 104, "h": 34, "label": "6–8"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "gray"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "gray"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "gray"}], "note": "회의 3개짜리 최적해가 그리디의 답 말고도 있어요. 둘을 맨 앞부터 비교하면 첫 회의부터 달라요(빨간 칸 2–5 대 1–3).", "guess": {"ask": "2–5를 1–3으로 바꿔도 겹치지 않을까요?", "choices": ["안 겹쳐요", "겹쳐요"], "answer": ["안 겹쳐요"]}}, {"title": "첫 번째 바꿔 끼우기", "add": [{"id": "o0", "type": "box", "x": 112, "y": 70, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 372, "y": 70, "w": 104, "h": 34, "label": "6–8", "tone": "red", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "gray"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "gray"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "gray"}], "note": "2–5를 1–3으로 바꿨어요. 1–3은 모든 회의 중 가장 일찍 끝나서, 원래 회의(끝 5)보다 늦게 끝나지 않아요. 그래서 뒤 회의와 새로 겹치지 않고, 개수는 3개 그대로예요.", "guess": {"ask": "다음으로 6–8을 4–7로 바꿔도 될까요?", "choices": ["돼요", "안 돼요"], "answer": ["돼요"]}}, {"title": "두 번째 바꿔 끼우기", "add": [{"id": "o0", "type": "box", "x": 112, "y": 70, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 268, "y": 70, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "gray"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "gray"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "gray"}], "note": "6–8을 4–7로 바꿨어요. 4–7은 3 이후에 시작하는 회의 중 가장 일찍 끝나서, 원래 회의(끝 8)보다 늦게 끝나지 않아요. 그래서 뒤 회의와 새로 겹치지 않고, 개수는 3개 그대로예요.", "guess": {"ask": "이제 위 줄은 그리디의 답과 같을까요?", "choices": ["같아요", "달라요"], "answer": ["같아요"]}}, {"title": "그리디의 답이 됐어요", "add": [{"id": "o0", "type": "box", "x": 112, "y": 70, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "o1", "type": "box", "x": 268, "y": 70, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "o2", "type": "box", "x": 476, "y": 70, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "g0", "type": "box", "x": 112, "y": 170, "w": 104, "h": 34, "label": "1–3", "tone": "blue", "fill": "hachure"}, {"id": "g1", "type": "box", "x": 268, "y": 170, "w": 156, "h": 34, "label": "4–7", "tone": "blue", "fill": "hachure"}, {"id": "g2", "type": "box", "x": 476, "y": 170, "w": 104, "h": 34, "label": "8–10", "tone": "blue", "fill": "hachure"}, {"id": "lg", "type": "text", "x": 24, "y": 148, "size": 19, "label": "그리디의 답 (3개)"}], "note": "점수(회의 수)를 하나도 잃지 않고 최적해를 그리디의 답으로 바꿨어요. 그러니 그리디의 답도 최적이에요. 이게 교환 논증이에요."}]}
```
:::

위 줄이 바꿔 끼우는 중인 최적해, 아래 줄이 그리디의 답이에요. 파란 칸은 이미 그리디와 같아진 회의예요.

코드로 회의 고르기와, 그리디가 틀리는 동전 문제를 함께 돌려 볼게요.

```python
meetings = [(2, 5), (1, 3), (6, 8), (4, 7), (8, 10)]   # (시작, 끝)

def pick_meetings(ms):
    chosen = []
    last_end = 0
    for s, e in sorted(ms, key=lambda m: m[1]):     # 끝나는 시각 순
        if s >= last_end:                           # 앞 회의가 끝난 뒤 시작
            chosen.append((s, e))
            last_end = e
    return chosen

print("회의:", pick_meetings(meetings))

def greedy_coins(coins, amount):
    used = []
    for c in sorted(coins, reverse=True):           # 큰 동전부터
        while amount >= c:
            amount -= c
            used.append(c)
    return used

def best_coins(coins, amount):                      # 모든 경우 중 최소 (동적 계획법)
    INF = float("inf")
    dp = [0] + [INF] * amount
    for x in range(1, amount + 1):
        dp[x] = min((dp[x - c] + 1 for c in coins if c <= x), default=INF)
    return dp[amount]

print("동전 1,3,4 / 6원 그리디:", greedy_coins([1, 3, 4], 6))
print("동전 1,3,4 / 6원 최소 개수:", best_coins([1, 3, 4], 6))

won = [10, 50, 100, 500]
bad = [a for a in range(10, 5001, 10)
       if len(greedy_coins(won, a)) != best_coins(won, a)]
print("10·50·100·500원, 10~5000원에서 그리디가 틀린 금액 수:", len(bad))
```

실행 결과

```text
회의: [(1, 3), (4, 7), (8, 10)]
동전 1,3,4 / 6원 그리디: [4, 1, 1]
동전 1,3,4 / 6원 최소 개수: 2
10·50·100·500원, 10~5000원에서 그리디가 틀린 금액 수: 0
```

## 왜 이렇게 돼요?

1. 그리디가 처음 고른 회의(1–3)는 모든 회의 중 가장 일찍 끝나요. 그래서 어떤 최적해의 첫 회의보다도 늦게 끝나지 않아요.
2. 그러니 최적해의 첫 회의를 이것으로 바꿔도 둘째 회의와 새로 겹치지 않고, 회의 수는 그대로예요.
3. 첫 회의가 정해지면 남은 문제는 "그 회의가 끝난 뒤에 시작하는 회의들"이에요. 같은 이유가 그대로 되풀이돼요(최적 부분 구조).
4. 결국 점수를 하나도 잃지 않고 최적해가 그리디의 답으로 바뀌어요. 그러니 그리디의 답도 최적이에요.

## 이럴 땐 조심해요

::: edge
**동전 1원, 3원, 4원으로 6원 만들기.** 큰 동전부터 고르는 그리디는 4 + 1 + 1로 3개를 쓰지만, 3 + 3이면 2개예요. 4원을 고른 순간 남은 2원을 3원으로 채울 수 없어서, "첫 선택을 최적해의 선택으로 바꿔 끼우기"가 성립하지 않아요.
:::

- 우리나라 동전 10·50·100·500원은 위 코드로 10원부터 5,000원까지 모두 확인했을 때 그리디가 최소 개수와 같았어요. 확인한 범위 밖은 따로 증명이 필요해요.
- 정렬 기준을 잘못 고르면 틀려요. 회의를 **시작이 이른 순**으로 고르면 (0, 10) 하나가 (1, 2)와 (3, 4) 두 개를 막아요.
- 그리디가 실패하면 동적 계획법으로 모든 작은 금액의 답을 표에 채워요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**그리디**

고른 걸 되돌리지 않아서 한 번 훑기로 끝나요. 빠르지만, 손해가 없다는 증명이 있어야 써요.
:::
::: col
**동적 계획법**

모든 작은 문제의 답을 표에 남겨 두고, 나중에 다른 선택과 비교해요. 느리지만 그리디가 틀리는 문제도 풀어요.
:::
::::

::: fold
**JavaScript를 안다면**

JavaScript에서는 끝 시각 순으로 정렬할 때 두 회의를 비교하는 함수를 넘겨요(`ms.sort((a, b) => a[1] - b[1])`). Python은 비교 함수 대신 "무엇을 기준으로 줄 세울지"만 줘요(`key=lambda m: m[1]`).
:::

## 스스로 확인해 봐요

::: check
회의 문제에서 "가장 짧은 회의부터 고르기"가 틀리는 회의 세 개를 만들어 보세요.

예를 들어 (0, 5), (6, 10), (4, 7)이에요. 가장 짧은 (4, 7)을 먼저 고르면 나머지 둘과 모두 겹쳐서 1개뿐이지만, (0, 5)와 (6, 10)을 고르면 2개예요.
:::

::: check
교환 논증에서 "바꿔 끼운 뒤에도 회의 수가 그대로"인 이유를 내 말로 설명해 보세요.

한 칸을 하나로 바꿨으니 개수는 같아요. 새로 넣은 회의가 원래 회의보다 늦게 끝나지 않으니 뒤 회의와 새로 겹치지도 않아요.
:::

::: check
안 보고 다시 만들어 보기: 동전 1·3·4원에서 그리디가 틀리는 가장 작은 금액이 6원이라는 걸 코드로 확인하려면 무엇과 무엇을 비교하면 될까요?

금액마다 그리디 함수(`greedy_coins`)가 쓴 동전 수와 최솟값 함수(`best_coins`)의 결과를 비교해서, 처음으로 달라지는 금액을 찾아요.
:::
