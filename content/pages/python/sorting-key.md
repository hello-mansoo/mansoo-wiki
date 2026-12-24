---
{
  "title": "정렬과 key",
  "titleEn": "sorted · key · Stable Sort",
  "summary": "원소마다 기준값(key)을 한 번 만들어 줄 세우고, 같으면 원래 순서를 지켜요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["sorting","key","stable-sort"],
  "links": [
    {"to":"python/builtin-collections","kind":"builds_on","reason":"정렬 key가 튜플을 돌려주면 튜플끼리 앞 칸부터 비교하는 규칙 덕분에 여러 기준 정렬이 한 줄로 끝나요. 튜플 비교 규칙은 내장 자료형에서 먼저 익혀요."},
    {"to":"algorithms/sorting-compare","kind":"related","reason":"Python 정렬은 병합 정렬 계열의 안정 정렬(Timsort)이에요. 여러 정렬 방법을 견줘 보면 key가 같은 원소가 왜 제자리 순서를 지키는지 보여요."},
    {"to":"algorithms/comparison-sort-lower-bound","kind":"related","reason":"key는 비교할 값을 바꿀 뿐 비교 횟수는 줄이지 않아요. 비교로 줄 세우는 정렬이 O(N log N)보다 빨라질 수 없는 이유는 비교 정렬의 하한에서 확인해요."},
    {"to":"algorithms/boj-1197","kind":"applies","reason":"크루스칼 풀이는 간선을 비용 key로 정렬하는 한 줄에서 시작해요. 최소 신장 트리 문제에서 정렬과 key를 실제로 써 볼 수 있어요."},
    {"to":"javascript/array-methods","kind":"contrasts","reason":"JavaScript 배열의 sort 메서드는 두 원소를 받는 비교 함수와 문자열 기본 비교를 쓰고, Python 정렬은 원소 하나를 받는 key를 써요. 둘을 나란히 보면 옮겨 쓸 때 실수가 줄어요."}
  ],
  "sources": [
    {"title":"Sorting Techniques (HOWTO)","url":"https://docs.python.org/3/howto/sorting.html","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"Built-in Functions — sorted()","url":"https://docs.python.org/3/library/functions.html#sorted","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"},
    {"title":"functools — cmp_to_key()","url":"https://docs.python.org/3/library/functools.html#functools.cmp_to_key","publisher":"Python Software Foundation","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

학생 넷을 "나이 많은 순으로, 나이가 같으면 이름 순으로" 세우려면 어떻게 할까요? 이런 줄 세우기는 그리디 문제나 그래프 문제의 첫 줄에 자주 나와요. "끝나는 시간 순", "간선을 비용 순"도 같은 일이에요.

Python에서는 **원소 하나를 기준값 하나로 바꾸는 함수**만 넘기면 돼요. 규칙 두 가지만 알면 여러 기준 정렬이 한 줄로 끝나고, 기준값이 같은 원소가 어떤 순서로 설지도 미리 알 수 있어요.

## 이름부터 알고 가요

- **정렬(sorting)**: 원소들을 정해진 순서로 다시 늘어놓는 일이에요.
- **`sorted()` 함수**: 정렬된 **새 리스트**를 돌려줘요. 원본은 그대로예요.
- **`list.sort()` 메서드**: 리스트를 **제자리에서** 정렬하고, 돌려주는 값은 없음(`None`)이에요.
- **key 함수(key function)**: 원소 하나를 받아 "이 값으로 줄 세워 주세요"라는 기준값(key)을 돌려주는 함수예요. 원소마다 **한 번씩만** 불려요.
- **사전식 비교(lexicographic comparison)**: 튜플끼리 앞 칸부터 비교하고, 같을 때만 다음 칸을 보는 규칙이에요.
- **안정 정렬(stable sort)**: 기준값이 같은 원소끼리는 원래 순서를 지키는 정렬이에요. Python 공식 문서가 이걸 보장해요.
- **`functools.cmp_to_key()` 함수**: 두 원소를 받아 음수·0·양수를 돌려주는 비교 함수를 key로 바꿔 줘요.

비유하면 key는 **번호표**예요. 원소마다 번호표를 하나씩 나눠 주고, 번호표만 보고 줄을 세워요. 번호표가 같으면 먼저 와 있던 사람이 앞에 서요.

## 한 칸씩 따라가 봐요

리스트(`people`)에 네 사람이 `(이름, 나이)` 튜플로 들어 있어요. 원래 자리는 0~3번이에요. key는 `(-나이, 이름)` 튜플로 할게요. 나이에 마이너스를 붙이면 큰 나이가 작은 수가 되어서, 작은 것부터 세우는 정렬에서 앞으로 와요.

::: sketch
```json
{"caption": "네 사람을 key로 줄 세우기: 튜플 key, 나이만 key(안정 정렬), 두 번 정렬", "kind": "frames", "width": 640, "height": 380, "frames": [{"title": "처음", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "people = [...]  (원래 자리 0~3)", "tone": "mute", "size": 19}, {"id": "hl", "type": "text", "x": 44, "y": 70, "label": "people", "tone": "mute", "size": 18}, {"id": "ix0", "type": "text", "x": 24, "y": 117, "label": "0", "tone": "mute", "size": 18}, {"id": "in0", "type": "box", "x": 44, "y": 96, "w": 140, "h": 42, "label": "('kim', 30)", "size": 19}, {"id": "ix1", "type": "text", "x": 24, "y": 175, "label": "1", "tone": "mute", "size": 18}, {"id": "in1", "type": "box", "x": 44, "y": 154, "w": 140, "h": 42, "label": "('lee', 25)", "size": 19}, {"id": "ix2", "type": "text", "x": 24, "y": 233, "label": "2", "tone": "mute", "size": 18}, {"id": "in2", "type": "box", "x": 44, "y": 212, "w": 140, "h": 42, "label": "('park', 30)", "size": 19}, {"id": "ix3", "type": "text", "x": 24, "y": 291, "label": "3", "tone": "mute", "size": 18}, {"id": "in3", "type": "box", "x": 44, "y": 270, "w": 140, "h": 42, "label": "('choi', 25)", "size": 19}], "note": "네 사람이 원래 자리(**0~3번**)에 서 있어요. 나이 많은 순으로, 나이가 같으면 이름 순으로 세우려고 해요.", "guess": {"ask": "kim의 key (-p[1], p[0])는 무엇일까요?", "choices": ["(30, 'kim')", "(-30, 'kim')", "('kim', -30)"], "answer": ["(-30, 'kim')"]}}, {"title": "key 계산", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "sorted(people, key=lambda p: (-p[1], p[0]))", "tone": "red", "size": 19}, {"id": "hk", "type": "text", "x": 228, "y": 70, "label": "key", "tone": "mute", "size": 18}, {"id": "ar0", "type": "arrow", "x": 190, "y": 117, "x2": 222, "y2": 117, "tone": "mute"}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "(-30, 'kim')", "tone": "red", "size": 19}, {"id": "ar1", "type": "arrow", "x": 190, "y": 175, "x2": 222, "y2": 175, "tone": "mute"}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "(-25, 'lee')", "tone": "red", "size": 19}, {"id": "ar2", "type": "arrow", "x": 190, "y": 233, "x2": 222, "y2": 233, "tone": "mute"}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "(-30, 'park')", "tone": "red", "size": 19}, {"id": "ar3", "type": "arrow", "x": 190, "y": 291, "x2": 222, "y2": 291, "tone": "mute"}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "(-25, 'choi')", "tone": "red", "size": 19}, {"id": "calls", "type": "text", "x": 24, "y": 340, "label": "key 호출: 4번", "tone": "red", "size": 20}], "note": "key 함수가 원소마다 ==한 번씩==, 모두 **4번** 불려서 기준값을 만들어요. 나이에 마이너스를 붙여서 30살은 -30, 25살은 -25가 됐어요.", "guess": {"ask": "첫 칸만 비교하면 앞에 서는 쪽은?", "choices": ["-30 묶음", "-25 묶음"], "answer": ["-30 묶음"]}}, {"title": "첫 칸으로 가르기", "remove": ["calls"], "add": [{"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "(-30, 'kim')", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "(-25, 'lee')", "tone": "ink", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "(-30, 'park')", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "(-25, 'choi')", "tone": "ink", "size": 19}, {"id": "hr", "type": "text", "x": 422, "y": 70, "label": "결과", "tone": "mute", "size": 18}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "(-30, ?)", "tone": "blue", "size": 19}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "(-30, ?)", "tone": "blue", "size": 19}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "(-25, ?)", "tone": "blue", "size": 19}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "(-25, ?)", "tone": "blue", "size": 19}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "첫 칸: -30 < -25", "tone": "red", "size": 20}], "note": "튜플은 ==첫 칸부터== 비교해요. -30이 -25보다 작으니까 30살 둘이 앞 두 자리, 25살 둘이 뒤 두 자리예요. 같은 묶음 안의 순서는 아직 몰라요.", "guess": {"ask": "25살 묶음에서 앞에 서는 사람은?", "choices": ["lee", "choi"], "answer": ["choi"]}}, {"title": "둘째 칸으로 가르기", "add": [{"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "blue", "size": 19}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('park', 30)", "tone": "blue", "size": 19}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "blue", "size": 19}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "blue", "size": 19}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "둘째 칸: 'kim' < 'park', 'choi' < 'lee'", "tone": "red", "size": 20}], "note": "첫 칸이 같을 때만 ==둘째 칸(이름)==을 봐요. 정렬은 key끼리만 비교하고, 결과 자리에는 **원래 원소**를 놓아요. 그래서 kim, park, choi, lee 순서가 돼요.", "guess": {"ask": "key를 나이만(p[1])으로 바꾸면 25살 둘 중 누가 앞일까요?", "choices": ["lee", "choi"], "answer": ["lee"]}}, {"title": "나이만 key", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "sorted(people, key=lambda p: p[1])", "tone": "red", "size": 19}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "30", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "25", "tone": "red", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "30", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "25", "tone": "red", "size": 19}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "red", "size": 19}, {"id": "ro0", "type": "text", "x": 572, "y": 117, "label": "← 1", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "red", "size": 19}, {"id": "ro1", "type": "text", "x": 572, "y": 175, "label": "← 3", "tone": "mute", "size": 18}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "blue", "size": 19}, {"id": "ro2", "type": "text", "x": 572, "y": 233, "label": "← 0", "tone": "mute", "size": 18}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "('park', 30)", "tone": "blue", "size": 19}, {"id": "ro3", "type": "text", "x": 572, "y": 291, "label": "← 2", "tone": "mute", "size": 18}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "key가 같은 25 → 원래 자리 1번, 3번 순서", "tone": "red", "size": 20}], "note": "이번 key는 나이 하나예요. lee와 choi는 key가 똑같이 25라서 원래 자리(**1번, 3번**) 순서를 그대로 지켜요. 이게 ==안정 정렬==이에요. 오른쪽 숫자가 원래 자리예요."}, {"title": "1단계: 이름순", "remove": ["rule"], "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "s = sorted(people, key=lambda p: p[0])", "tone": "red", "size": 19}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "'kim'", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "'lee'", "tone": "ink", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "'park'", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "'choi'", "tone": "ink", "size": 19}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "blue", "size": 19}, {"id": "ro0", "type": "text", "x": 572, "y": 117, "label": "← 3", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "blue", "size": 19}, {"id": "ro1", "type": "text", "x": 572, "y": 175, "label": "← 0", "tone": "mute", "size": 18}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "blue", "size": 19}, {"id": "ro2", "type": "text", "x": 572, "y": 233, "label": "← 1", "tone": "mute", "size": 18}], "note": "튜플 대신 두 번 나눠 정렬해도 돼요. 먼저 **보조 기준**인 이름으로 정렬해요.", "guess": {"ask": "이걸 나이 내림차순으로 다시 정렬하면 30살 둘의 순서는?", "choices": ["kim, park", "park, kim"], "answer": ["kim, park"]}}, {"title": "2단계: 나이순", "add": [{"id": "head", "type": "text", "x": 24, "y": 30, "label": "sorted(s, key=lambda p: p[1], reverse=True)", "tone": "red", "size": 19}, {"id": "hl", "type": "text", "x": 44, "y": 70, "label": "s (이름순)", "tone": "mute", "size": 18}, {"id": "ix0", "type": "text", "x": 24, "y": 117, "label": "3", "tone": "mute", "size": 18}, {"id": "in0", "type": "box", "x": 44, "y": 96, "w": 140, "h": 42, "label": "('choi', 25)", "size": 19}, {"id": "ix1", "type": "text", "x": 24, "y": 175, "label": "0", "tone": "mute", "size": 18}, {"id": "in1", "type": "box", "x": 44, "y": 154, "w": 140, "h": 42, "label": "('kim', 30)", "size": 19}, {"id": "ix2", "type": "text", "x": 24, "y": 233, "label": "1", "tone": "mute", "size": 18}, {"id": "in2", "type": "box", "x": 44, "y": 212, "w": 140, "h": 42, "label": "('lee', 25)", "size": 19}, {"id": "ix3", "type": "text", "x": 24, "y": 291, "label": "2", "tone": "mute", "size": 18}, {"id": "in3", "type": "box", "x": 44, "y": 270, "w": 140, "h": 42, "label": "('park', 30)", "size": 19}, {"id": "k0", "type": "box", "x": 228, "y": 96, "w": 150, "h": 42, "label": "25", "tone": "ink", "size": 19}, {"id": "k1", "type": "box", "x": 228, "y": 154, "w": 150, "h": 42, "label": "30", "tone": "red", "size": 19}, {"id": "k2", "type": "box", "x": 228, "y": 212, "w": 150, "h": 42, "label": "25", "tone": "ink", "size": 19}, {"id": "k3", "type": "box", "x": 228, "y": 270, "w": 150, "h": 42, "label": "30", "tone": "red", "size": 19}, {"id": "r0", "type": "box", "x": 422, "y": 96, "w": 140, "h": 42, "label": "('kim', 30)", "tone": "red", "size": 19}, {"id": "ro0", "type": "text", "x": 572, "y": 117, "label": "← 0", "tone": "mute", "size": 18}, {"id": "r1", "type": "box", "x": 422, "y": 154, "w": 140, "h": 42, "label": "('park', 30)", "tone": "red", "size": 19}, {"id": "ro1", "type": "text", "x": 572, "y": 175, "label": "← 2", "tone": "mute", "size": 18}, {"id": "r2", "type": "box", "x": 422, "y": 212, "w": 140, "h": 42, "label": "('choi', 25)", "tone": "blue", "size": 19}, {"id": "ro2", "type": "text", "x": 572, "y": 233, "label": "← 3", "tone": "mute", "size": 18}, {"id": "r3", "type": "box", "x": 422, "y": 270, "w": 140, "h": 42, "label": "('lee', 25)", "tone": "blue", "size": 19}, {"id": "ro3", "type": "text", "x": 572, "y": 291, "label": "← 1", "tone": "mute", "size": 18}, {"id": "rule", "type": "text", "x": 24, "y": 340, "label": "같은 30 → kim, park 순서가 살아 있어요", "tone": "red", "size": 20}], "note": "그다음 **주 기준**인 나이로 `reverse=True` 정렬해요. 나이가 같은 사람끼리는 앞 정렬의 이름 순서가 살아 있어서, 튜플 key와 ==같은 결과==가 나와요."}]}
```
:::

빨간색은 이번 단계에서 눈여겨볼 곳, 파란 칸은 정렬 결과예요. 결과 오른쪽의 `← 숫자` 표시는 그 사람의 원래 자리예요.

```python
people = [("kim", 30), ("lee", 25), ("park", 30), ("choi", 25)]
calls = 0
def by_age_then_name(p):
    global calls
    calls += 1
    return (-p[1], p[0])            # 나이는 마이너스로, 이름은 그대로
print(sorted(people, key=by_age_then_name), "key 호출:", calls)
print(sorted(people, key=lambda p: p[1]))         # 나이만: 같은 나이는 원래 순서
s = sorted(people, key=lambda p: p[0])            # 1단계: 보조 기준(이름)
s = sorted(s, key=lambda p: p[1], reverse=True)   # 2단계: 주 기준(나이)
print(s)
print(people)                                     # 원본은 그대로
```

실행 결과

```text
[('kim', 30), ('park', 30), ('choi', 25), ('lee', 25)] key 호출: 4
[('lee', 25), ('choi', 25), ('kim', 30), ('park', 30)]
[('kim', 30), ('park', 30), ('choi', 25), ('lee', 25)]
[('kim', 30), ('lee', 25), ('park', 30), ('choi', 25)]
```

## 왜 이렇게 돼요?

1. 원소가 N개면 정렬은 비교를 대략 N × log₂N번 해요. log₂N은 N을 몇 번 반으로 나눠야 1이 되는지예요. 비교할 때마다 기준을 새로 계산하면 그만큼 계산하지만, key를 먼저 N번 만들어 두면 비교는 준비된 값끼리만 해요. 출력의 "key 호출: 4"가 그 증거예요.
2. 안정 정렬이라서 "보조 기준으로 먼저, 주 기준으로 나중에" 두 번 정렬하면 여러 기준 정렬이 돼요. 공식 문서에 따르면 `reverse=True` 인자를 줘도 안정성을 지켜요.
3. `reverse` 인자는 모든 기준을 한꺼번에 뒤집어요. 하나만 내림차순으로 하려면 그 값에만 마이너스를 붙여요. 문자열은 마이너스를 붙일 수 없으니 두 번 정렬을 써요.

## 이럴 땐 조심해요

- **`a = a.sort()` 대입은 a를 없음(`None`)으로 만들어요.** 메서드 `a.sort()` 한 줄만 쓰거나, 대입 `a = sorted(a)` 꼴로 써요.
- **대문자가 소문자보다 앞에 와요.** 글자 번호가 더 작거든요. 대소문자를 무시하려면 `key=str.lower` 인자를 줘요.
- **입력에서 읽은 숫자는 문자열이라 사전 순이에요.** 그래서 문자열 "10"이 문자열 "9"보다 앞이에요. `key=int` 인자를 주거나 미리 정수로 바꿔요.
- **비교할 수 없는 값이 섞이면 TypeError**가 나요. 숫자와 문자열을 알아서 바꿔 주지 않아요.
- **key로 만들기 어려운 규칙**은 `cmp_to_key` 함수로 넘겨요. 예를 들어 "이어 붙였을 때 가장 큰 수"는 두 원소를 직접 비교해야 해요.

```python
from functools import cmp_to_key
a = [3, 1, 2]
print(a.sort(), a)                          # sort 메서드는 None을 돌려줘요
print(sorted(["b", "a", "C"]), sorted(["b", "a", "C"], key=str.lower))
print(sorted(["10", "9", "1"]), sorted(["10", "9", "1"], key=int))
try:
    sorted([1, "a"])
except TypeError as e:
    print("TypeError:", e)
def order(x, y):                            # 이어 붙여 더 큰 쪽이 앞
    return -1 if x + y > y + x else (1 if x + y < y + x else 0)
print("".join(sorted(["3", "30", "34", "5", "9"], key=cmp_to_key(order))))
```

실행 결과

```text
None [1, 2, 3]
['C', 'a', 'b'] ['a', 'b', 'C']
['1', '10', '9'] ['1', '9', '10']
TypeError: '<' not supported between instances of 'str' and 'int'
9534330
```

::: fold
**JavaScript를 안다면**

- `[10, 9, 1].sort()` 호출은 숫자도 문자열로 바꿔 비교해서 `[1, 10, 9]` 배열이 돼요. Python은 숫자를 숫자로 비교해요.
- JavaScript는 두 원소를 받는 비교 함수를 비교할 때마다 불러요. 같은 네 사람을 정렬해 보니 Node 26에서 5번 불렸어요. Python key는 원소마다 한 번이에요.
- `sort()` 메서드는 원본을 바꾸고, 새 배열은 `toSorted()` 메서드로 받아요. Python은 `sort()` 메서드와 `sorted()` 함수로 나뉘어요.
- 둘 다 안정 정렬이라 같은 기준값의 원래 순서를 지켜요.
:::

## 스스로 확인해 봐요

::: check
단어 목록을 "긴 단어 먼저, 길이가 같으면 사전 순"으로 정렬하는 key를 써 보세요.

답은 `sorted(words, key=lambda w: (-len(w), w))` 호출이에요. 길이에 마이너스를 붙여 긴 단어가 앞에 오고, 길이가 같으면 튜플의 둘째 칸인 단어 자체로 비교해요.
:::

::: check
"이름은 내림차순, 같으면 나이 오름차순"은 문자열에 마이너스를 붙일 수 없어요. 어떻게 할까요? 내 말로 설명해 보세요.

안정 정렬을 이용해 두 번 정렬해요. 먼저 보조 기준인 나이로 오름차순 정렬하고, 그다음 주 기준인 이름으로 `reverse=True` 정렬해요. 이름이 같은 사람끼리는 앞 정렬의 나이 순서가 그대로 남아요.
:::

::: check
안 보고 다시 해 보기: 네 사람의 key `(-나이, 이름)` 표를 손으로 만들고, 그림을 보지 않고 정렬 결과를 적어 보세요.

key는 (-30, 'kim'), (-25, 'lee'), (-30, 'park'), (-25, 'choi')예요. 결과는 `[('kim', 30), ('park', 30), ('choi', 25), ('lee', 25)]` 리스트예요.
:::
