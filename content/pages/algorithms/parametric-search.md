---
{
  "title": "매개 변수 탐색",
  "titleEn": "Parametric Search · Binary Search on the Answer",
  "summary": "\"답이 x면 되나?\"를 확인할 수 있으면, 답의 범위를 반씩 좁혀 경계를 찾아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["binary-search","optimization","greedy"],
  "links": [
    {"to":"algorithms/binary-search","kind":"builds_on","reason":"매개 변수 탐색은 배열 칸 대신 답 후보 위에서, 이분 탐색과 똑같이 양끝(lo·hi)으로 '안 됨'과 '됨'의 경계를 좁혀요."},
    {"to":"algorithms/greedy","kind":"then","reason":"매개 변수 탐색의 확인 함수('하루 용량이 이만큼이면 기한 안에 되나?')는 대개 앞에서부터 욕심껏 채워 보는 그리디로 O(N)에 짜요."},
    {"to":"algorithms/boj-2805","kind":"applies","reason":"나무 자르기(백준 2805)는 절단기 높이가 낮을수록 얻는 나무가 많아지는 단조 관계라서, 매개 변수 탐색으로 '나무 M 이상'이 되는 가장 높은 높이를 찾아요."},
    {"to":"algorithms/choose-by-input-size","kind":"related","reason":"답의 범위가 10억처럼 커서 하나씩 해 볼 수 없다는 입력 크기 신호가, O(log 범위)번만 확인하는 매개 변수 탐색을 떠올리게 해요."}
  ],
  "sources": [
    {"title":"Competitive Programmer's Handbook, §3.3 Binary search (Finding the smallest solution)","url":"https://cses.fi/book/book.pdf","publisher":"Antti Laaksonen","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"일 6개를 순서대로 3일 안에 끝내려면 하루에 최소 얼마만큼 일할 수 있어야 할까요?" 이런 문제는 답을 바로 계산하기 어려워요. 그런데 거꾸로 **"하루 6만큼이면 3일 안에 될까요?"는 쉽게 확인**돼요. 앞에서부터 채워 보면 되니까요. 답 후보가 10억 개라면 하나씩 확인할 수는 없지만, "되나?"의 답이 후보를 따라 한 번만 바뀐다면 이분 탐색으로 약 30번만 확인하면 돼요. "가장 작은 값은?"이라는 질문을 "이 값으로 되나?"라는 질문으로 바꿔 푸는 방법이에요.

## 이름부터 알고 가요

- **매개 변수 탐색(Parametric Search)**: 답 후보 하나(x)를 놓고 "이 값으로 되나?"의 경계를 이분 탐색으로 찾는 방법이에요. 코딩 테스트에서는 "답에 대한 이분 탐색(Binary Search on the Answer)"이라고도 해요.
- **최적화 문제(Optimization Problem)**: "가장 작은(큰) 값은?"을 묻는 문제예요.
- **결정 문제(Decision Problem)**: "이 값으로 되나?"처럼 예·아니오로 답하는 문제예요. 아래 코드의 `ok(C)` 함수가 결정 문제를 풀어요.
- **단조성(Monotonicity)**: 후보가 커지면 답이 "안 됨 → 됨"으로 한 번만 바뀌고 다시 돌아오지 않는 성질이에요. 이게 있어야 절반을 버릴 수 있어요.

비유하면 신발 가게에서 치수를 찾는 일이에요. 250이 크면 255, 260은 볼 필요가 없죠. 한 번 신어 보고 후보의 절반을 버려요.

## 한 칸씩 따라가 봐요

일 `[3, 2, 2, 4, 1, 4]`, 기한은 3일이에요. 답(하루 용량 C)은 가장 큰 일(4) 이상이어야 하고, 전체 합(16)이면 하루에 다 끝나요. 그래서 처음엔 왼쪽 끝 lo = 4, 오른쪽 끝 hi = 16이에요. 한 번의 사건은 "가운데 값 mid 하나를 확인하기"예요.

::: sketch
```json
{"caption": "일 6개를 3일 안에: 하루 용량의 후보를 반씩 좁혀 찾기", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "lj", "type": "text", "x": 24, "y": 85.0, "size": 20, "tone": "mute", "label": "일"}, {"id": "lc", "type": "text", "x": 24, "y": 270.0, "size": 20, "tone": "mute", "label": "C"}, {"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j2", "type": "box", "x": 180, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j3", "type": "box", "x": 230, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 280, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "j5", "type": "box", "x": 330, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "label": "기한 3일, 하루 용량 C는 최소 얼마?"}, {"id": "plo", "type": "text", "x": 84.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 566.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "rng", "type": "text", "x": 80, "y": 210, "size": 19, "tone": "mute", "label": "후보 4~16: 가장 큰 일 4 이상, 전체 합 16 이하"}], "note": "일 6개를 순서대로, 하루에 C 이하씩 3일 안에 끝내야 해요. 답은 가장 큰 일(4) 이상, 전체 합(16) 이하라서 후보는 4~16이에요.", "guess": {"ask": "처음 확인할 가운데 값(mid)은?", "choices": ["8", "10", "12"], "answer": ["10"]}}, {"title": "mid = 10", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j2", "type": "box", "x": 180, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 122.0, "y": 128, "size": 18, "tone": "mute", "label": "1일: 7"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 300, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "j5", "type": "box", "x": 350, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d1", "type": "text", "x": 292.0, "y": 128, "size": 18, "tone": "mute", "label": "2일: 9"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "red"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 320.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 84.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 326.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "C = 10: 2일 → 됨"}], "note": "mid = 10. 앞에서부터 채우면 하루 합이 7 / 9, 2일이라 ==됨==이에요. 그러면 10보다 큰 용량도 다 돼요. 답은 10 이하라서 오른쪽 끝(hi)을 10으로 내려요.", "remove": ["rng"], "guess": {"ask": "lo = 4, hi = 10. 다음 가운데 값(mid)은?", "choices": ["6", "7", "8"], "answer": ["7"]}}, {"title": "mid = 7", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j2", "type": "box", "x": 180, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 122.0, "y": 128, "size": 18, "tone": "mute", "label": "1일: 7"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 300, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "d1", "type": "text", "x": 267.0, "y": 128, "size": 18, "tone": "mute", "label": "2일: 5"}, {"id": "j5", "type": "box", "x": 370, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d2", "type": "text", "x": 362.0, "y": 128, "size": 18, "tone": "mute", "label": "3일: 4"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "red"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 200.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 84.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 206.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "C = 7: 3일 → 됨"}], "note": "mid = 7. 앞에서부터 채우면 하루 합이 7 / 5 / 4, 3일이라 ==됨==이에요. 그러면 7보다 큰 용량도 다 돼요. 답은 7 이하라서 오른쪽 끝(hi)을 7로 내려요.", "guess": {"ask": "lo = 4, hi = 7. 다음 가운데 값(mid)은?", "choices": ["4", "5", "6"], "answer": ["5"]}}, {"title": "mid = 5", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 97.0, "y": 128, "size": 18, "tone": "mute", "label": "1일: 5"}, {"id": "j2", "type": "box", "x": 200, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d1", "type": "text", "x": 192.0, "y": 128, "size": 18, "tone": "mute", "label": "2일: 2"}, {"id": "j3", "type": "box", "x": 270, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "j4", "type": "box", "x": 320, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "d2", "type": "text", "x": 287.0, "y": 128, "size": 18, "tone": "mute", "label": "3일: 5"}, {"id": "j5", "type": "box", "x": 390, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d3", "type": "text", "x": 382.0, "y": 128, "size": 18, "tone": "mute", "label": "4일: 4"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19, "tone": "gray"}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19, "tone": "red"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 120.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 164.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 206.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "red", "label": "C = 5: 4일 → 안 됨"}], "note": "mid = 5. 하루 합이 5 / 2 / 5 / 4, 4일이 걸려서 **안 돼요**. 그러면 5 이하는 다 안 돼요. 답은 5보다 커서 왼쪽 끝(lo)을 6으로 올려요.", "guess": {"ask": "다음 mid = 6. 될까요?", "choices": ["됨", "안 됨"], "answer": ["됨"]}}, {"title": "mid = 6", "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "d0", "type": "text", "x": 97.0, "y": 128, "size": 18, "tone": "mute", "label": "1일: 5"}, {"id": "j2", "type": "box", "x": 200, "y": 64, "w": 44, "h": 42, "label": "2"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d1", "type": "text", "x": 217.0, "y": 128, "size": 18, "tone": "mute", "label": "2일: 6"}, {"id": "j4", "type": "box", "x": 320, "y": 64, "w": 44, "h": 42, "label": "1"}, {"id": "j5", "type": "box", "x": 370, "y": 64, "w": 44, "h": 42, "label": "4"}, {"id": "d2", "type": "text", "x": 337.0, "y": 128, "size": 18, "tone": "mute", "label": "3일: 5"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19, "tone": "gray"}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19, "tone": "gray"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19, "tone": "red"}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "pmid", "type": "text", "x": 160.0, "y": 232, "size": 19, "tone": "red", "label": "mid"}, {"id": "plo", "type": "text", "x": 164.0, "y": 310, "size": 19, "tone": "blue", "label": "lo"}, {"id": "phi", "type": "text", "x": 166.0, "y": 334, "size": 19, "tone": "blue", "label": "hi"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "C = 6: 3일 → 됨"}], "note": "mid = 6. 앞에서부터 채우면 하루 합이 5 / 6 / 5, 3일이라 ==됨==이에요. 그러면 6보다 큰 용량도 다 돼요. 답은 6 이하라서 오른쪽 끝(hi)을 6으로 내려요.", "remove": ["d3"], "guess": {"ask": "양끝(lo, hi)이 만났어요. 답은?", "choices": ["5", "6", "7"], "answer": ["6"]}}, {"title": "답 6", "remove": ["pmid"], "add": [{"id": "j0", "type": "box", "x": 80, "y": 64, "w": 44, "h": 42, "label": "3", "tone": "blue"}, {"id": "j1", "type": "box", "x": 130, "y": 64, "w": 44, "h": 42, "label": "2", "tone": "blue"}, {"id": "d0", "type": "text", "x": 97.0, "y": 128, "size": 18, "tone": "mute", "label": "1일: 5"}, {"id": "j2", "type": "box", "x": 200, "y": 64, "w": 44, "h": 42, "label": "2", "tone": "blue"}, {"id": "j3", "type": "box", "x": 250, "y": 64, "w": 44, "h": 42, "label": "4", "tone": "blue"}, {"id": "d1", "type": "text", "x": 217.0, "y": 128, "size": 18, "tone": "mute", "label": "2일: 6"}, {"id": "j4", "type": "box", "x": 320, "y": 64, "w": 44, "h": 42, "label": "1", "tone": "blue"}, {"id": "j5", "type": "box", "x": 370, "y": 64, "w": 44, "h": 42, "label": "4", "tone": "blue"}, {"id": "d2", "type": "text", "x": 337.0, "y": 128, "size": 18, "tone": "mute", "label": "3일: 5"}, {"id": "c4", "type": "box", "x": 80, "y": 250, "w": 36, "h": 40, "label": "4", "size": 19, "tone": "gray"}, {"id": "c5", "type": "box", "x": 120, "y": 250, "w": 36, "h": 40, "label": "5", "size": 19, "tone": "gray"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c7", "type": "box", "x": 200, "y": 250, "w": 36, "h": 40, "label": "7", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c8", "type": "box", "x": 240, "y": 250, "w": 36, "h": 40, "label": "8", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c9", "type": "box", "x": 280, "y": 250, "w": 36, "h": 40, "label": "9", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c10", "type": "box", "x": 320, "y": 250, "w": 36, "h": 40, "label": "10", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c11", "type": "box", "x": 360, "y": 250, "w": 36, "h": 40, "label": "11", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c12", "type": "box", "x": 400, "y": 250, "w": 36, "h": 40, "label": "12", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c13", "type": "box", "x": 440, "y": 250, "w": 36, "h": 40, "label": "13", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c14", "type": "box", "x": 480, "y": 250, "w": 36, "h": 40, "label": "14", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c15", "type": "box", "x": 520, "y": 250, "w": 36, "h": 40, "label": "15", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c16", "type": "box", "x": 560, "y": 250, "w": 36, "h": 40, "label": "16", "size": 19, "tone": "blue", "fill": "hachure"}, {"id": "c6", "type": "box", "x": 160, "y": 250, "w": 36, "h": 40, "label": "6", "size": 19, "tone": "blue", "fill": "solid"}, {"id": "res", "type": "text", "x": 80, "y": 176, "size": 21, "tone": "blue", "label": "가장 작은 하루 용량 = 6  (확인 4번)"}], "note": "lo = hi = 6에서 멈춰요. 후보 13개를 다 해 보지 않고 4번만 확인했어요. 줄이 '안 됨 … | 됨 …'으로 딱 한 번 갈라지기 때문이에요."}]}
```
:::

위쪽은 그 용량으로 일을 날짜별로 나눈 모습이고, 아래쪽은 후보 줄이에요. 파란 칸은 "된다"고 밝혀진 후보, 회색 칸은 "안 된다"고 밝혀진 후보, 빨간 칸은 지금 확인하는 가운데 값(mid)이에요.

```python
works = [3, 2, 2, 4, 1, 4]        # 일을 순서대로, 하루 용량 C 이하씩 D일 안에
D = 3

def ok(C):                        # 용량 C로 D일 안에 끝나나?
    days, cur = 1, 0
    for w in works:
        if cur + w > C:           # 오늘 못 넣으면 다음 날로
            days += 1
            cur = 0
        cur += w
    return days <= D

print([(C, ok(C)) for C in range(4, 9)])
lo, hi = max(works), sum(works)   # 답은 반드시 이 안: 4 ~ 16
while lo < hi:
    mid = (lo + hi) // 2
    print(f"lo={lo:>2} hi={hi:>2} mid={mid:>2} ok={ok(mid)}")
    if ok(mid):
        hi = mid                  # 되면 답은 mid 이하
    else:
        lo = mid + 1              # 안 되면 mid보다 큼
print("가장 작은 하루 용량:", lo)
```

실행 결과

```text
[(4, False), (5, False), (6, True), (7, True), (8, True)]
lo= 4 hi=16 mid=10 ok=True
lo= 4 hi=10 mid= 7 ok=True
lo= 4 hi= 7 mid= 5 ok=False
lo= 6 hi= 7 mid= 6 ok=True
가장 작은 하루 용량: 6
```

첫 줄이 단조성이에요. 용량 4, 5는 안 되고 6부터는 계속 돼요. 용량 6이면 [3, 2] / [2, 4] / [1, 4], 이렇게 3일이에요. 용량 5면 [3, 2] / [2] / [4, 1] / [4], 이렇게 4일이라서 경계가 6이에요.

반대 방향도 있어요. 막대 10, 15, 20을 같은 길이(L)로 잘라 7조각 이상 만들 때, 길이가 짧을수록 조각이 많아져요. 이번엔 "되는 가장 긴 길이"를 찾으니, 되면 lo = mid, 안 되면 hi = mid − 1로 옮기고, 가운데 값(mid)은 올림으로 구해요.

```python
sticks, K = [10, 15, 20], 7       # 같은 길이 L로 잘라 K조각 이상
lo, hi = 1, max(sticks)
while lo < hi:
    mid = (lo + hi + 1) // 2      # 큰 값을 찾으니 올림
    if sum(s // mid for s in sticks) >= K:
        lo = mid                  # 되면 답은 mid 이상
    else:
        hi = mid - 1
print("가장 긴 L:", lo, "조각 수:", sum(s // lo for s in sticks))
```

실행 결과

```text
가장 긴 L: 5 조각 수: 9
```

## 왜 이렇게 돼요?

1. 확인 함수가 단조이면 후보 줄이 "안 됨 … 안 됨 | 됨 … 됨"으로 딱 한 번 나뉘어요.
2. 가운데 값(mid)이 되면 그보다 큰 후보도 모두 되니까 답은 그 값 이하예요. 가운데 값이 안 되면 그 이하도 모두 안 되니까 답은 그보다 커요. 어느 쪽이든 절반을 버려요.
3. 그래서 확인 횟수는 log₂(범위)번이에요. 범위가 10억이어도 log₂(10억) ≈ 29.9라서 약 30번이에요.

## 이럴 땐 조심해요

- **단조성이 없으면 못 써요**: 5는 되고 6은 안 되고 7은 다시 되는 문제라면 절반을 버릴 근거가 없어요. 쓰기 전에 "후보가 커지면 더 쉬워지나(어려워지나)?"를 말로 확인해요.
- **범위를 넉넉히 잡아요**: 오른쪽 끝(hi)은 확실히 되는 값이어야 하고, 왼쪽 끝(lo)은 답일 수 있는 가장 작은 값이어야 해요. 위에서 왼쪽 끝을 가장 큰 일(4)로 잡은 건, 그보다 작으면 그 일 하나도 못 넣기 때문이에요.
- **가장 큰 값을 찾을 땐 올림**: `lo = mid` 대입을 쓰는데 가운데 값을 내림으로 구하면, 양끝(lo, hi)이 1 차이일 때 가운데 값이 계속 왼쪽 끝과 같아서 멈추지 않아요. 올림 `(lo + hi + 1) // 2` 식이 필요해요.
- **비용**: 확인 함수가 O(N)이면 전체 O(N log 범위)예요. N = 100만, 범위 10억이면 약 100만 × 30 = 3,000만 번이라 Python에서는 빠듯해요. 확인 함수 안을 가볍게 써요.
- **답이 실수면**: lo < hi 조건 대신 정해진 횟수(예: 100번)만 반복해요.

## 비슷한 것과 견줘 봐요

이분 탐색은 "정렬된 배열의 칸"에서 경계를 찾고, 매개 변수 탐색은 "답 후보의 줄"에서 경계를 찾아요. 배열이 없을 뿐 lo, hi, mid 세 변수가 움직이는 방식은 똑같아요. 그리디와는 짝꿍이에요. 확인 함수 안에서 "앞에서부터 꽉꽉 채워 보기"가 그리디예요.

::: fold
**JavaScript를 안다면**

- 절차는 같아요. 다만 답 범위가 크면 `(lo + hi) >> 1` 식이 32비트로 잘려 틀릴 수 있어서 `Math.floor((lo + hi) / 2)` 식을 써요.
- 정수 나눗셈 `//` 연산자가 없어서 `Math.floor(s / mid)` 호출로 조각 수를 세요.
:::

## 스스로 확인해 봐요

::: check
같은 일 목록에서 기한이 2일이면 가장 작은 하루 용량은 얼마일까요? 확인 함수로 직접 따져 보세요.

9예요. 용량 8이면 [3, 2, 2](합 7), [4, 1](합 5)까지 채우고 마지막 4를 넣으면 9 > 8이라 3일째가 필요해서 안 돼요. 용량 9면 [3, 2, 2] / [4, 1, 4], 이렇게 2일이라 돼요. 4~11을 모두 확인해 봐도 8까지는 안 되고 9부터 돼요.
:::

::: check
"가장 바쁜 날의 일을 최소로"(최소의 최대)라는 말이 왜 매개 변수 탐색의 신호일까요? 내 말로 설명해 보세요.

"가장 바쁜 날이 C 이하가 되게 할 수 있나?"라는 결정 문제로 바꾸면, 기준(C)이 커질수록 쉬워지는 단조성이 생기기 때문이에요.
:::

::: check
안 보고 다시 만들어 보기: 위 그림을 덮고, lo = 4, hi = 16에서 시작해 가운데 값(mid)이 10 → 7 → 5 → 6으로 움직이는 과정을 종이에 다시 그려 보세요.

10과 7은 돼서 오른쪽 끝(hi)이 10, 7로 내려가고, 5는 안 돼서 왼쪽 끝(lo)이 6으로 올라가요. 6도 되니까 오른쪽 끝이 6으로 내려와서 lo = hi = 6에서 멈춰요.
:::
