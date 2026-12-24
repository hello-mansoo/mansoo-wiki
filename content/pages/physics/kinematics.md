---
{
  "title": "위치·속도·가속도",
  "titleEn": "Kinematics · Position · Velocity · Acceleration",
  "summary": "속도는 위치가 바뀌는 빠르기, 가속도는 속도가 바뀌는 빠르기예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["kinematics","velocity","acceleration"],
  "links": [
    {"to":"physics/quantities-units-vectors","kind":"builds_on","reason":"위치·속도·가속도는 방향이 있는 벡터예요. 벡터와 성분을 알아야 한 줄 위에서 부호(+, −)로 방향을 나타내는 이유가 보여요."},
    {"to":"algorithms/prefix-sum","kind":"related","reason":"위치는 '속도 × 시간 간격'을 차례로 쌓은 누적 합이고, 속도는 이웃한 위치의 차예요. 누적 합과 차분이 서로를 되돌리는 관계가 운동학에도 그대로 있어요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §3.1 Position, Displacement, and Average Velocity; §3.2 Instantaneous Velocity and Speed; §3.3 Average and Instantaneous Acceleration","url":"https://openstax.org/books/university-physics-volume-1/pages/3-1-position-displacement-and-average-velocity","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

1초마다 자동차 사진을 찍어 위치만 적어 뒀어요. 이 기록만으로 차가 언제 가장 빨랐는지, 언제 속도를 올렸는지 알 수 있을까요?

알 수 있어요. 그러려면 움직임을 숫자로 적는 약속이 먼저 있어야 해요. 운동학(Kinematics)은 **왜** 움직이는지(힘)는 묻지 않고, **어떻게** 움직이는지만 위치·속도·가속도 세 값으로 적어요. 이 세 값이 정해져야 나중에 힘이 들어왔을 때 무엇이 바뀌는지 말할 수 있어요.

## 이름부터 알고 가요

- **운동학(Kinematics)**: 물체가 어떻게 움직이는지를 위치·속도·가속도로 적는 물리의 한 갈래예요.
- **위치(Position)**: 기준점(원점)에서 잰 자리예요. 기호는 x, 단위는 m예요. 한 줄 위에서는 오른쪽을 +, 왼쪽을 −로 잡아 방향을 나타내요.
- **변위(Displacement)**: 나중 위치 빼기 처음 위치예요. 기호는 Δx예요. Δ(델타)는 "나중 값 빼기 처음 값"을 뜻하는 기호예요.
- **평균 속도(Average Velocity)**: 걸린 시간(Δt) 동안 위치가 얼마나 바뀌었나예요. Δx ÷ Δt이고 단위는 m/s예요.
- **순간 속도(Instantaneous Velocity)**: 걸린 시간(Δt)을 0에 아주 가깝게 줄였을 때의 평균 속도예요. 자동차 계기판 숫자가 이거예요.
- **가속도(Acceleration)**: 속도(v)가 1초에 얼마나 바뀌나예요. 기호는 a, Δv ÷ Δt이고 단위는 m/s²예요.

비유하자면 자동차의 주행 거리계, 속도계, 가속 페달이에요. 거리계 숫자가 바뀌는 빠르기가 속도계에 뜨고, 속도계 바늘이 움직이는 빠르기가 가속도예요.

## 한 칸씩 따라가 봐요

정지해 있던 차를 1초마다 찍어서 위치를 적었어요. 처음에 아는 건 위치뿐이에요.

| t (s) | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| x (m) | 0 | 1 | 4 | 9 | 15 | 21 |

규칙은 하나예요. **이웃한 두 값의 차를 시간 간격으로 나눠요.** 위치에 한 번 쓰면 속도가, 속도에 한 번 더 쓰면 가속도가 나와요. 간격이 1초라서 차가 곧 비율이에요.

::: sketch
```json
{"caption": "1초마다 찍은 차의 위치에서 속도와 가속도를 차례로 구하기", "kind": "frames", "width": 720, "height": 400, "frames": [{"title": "t = 0 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 0 s", "tone": "red", "size": 22}, {"id": "track", "type": "line", "x": 40, "y": 112, "x2": 684, "y2": 112, "tone": "gray"}, {"id": "tk0", "type": "text", "x": 64.8, "y": 134, "label": "0", "tone": "gray", "size": 18}, {"id": "tk5", "type": "text", "x": 204.8, "y": 134, "label": "5", "tone": "gray", "size": 18}, {"id": "tk10", "type": "text", "x": 339.6, "y": 134, "label": "10", "tone": "gray", "size": 18}, {"id": "tk15", "type": "text", "x": 479.6, "y": 134, "label": "15", "tone": "gray", "size": 18}, {"id": "tk20", "type": "text", "x": 619.6, "y": 134, "label": "20 m", "tone": "gray", "size": 18}, {"id": "car0", "type": "circle", "x": 70, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "hT", "type": "text", "x": 24, "y": 182, "label": "t (s)", "tone": "gray", "size": 19}, {"id": "hX", "type": "text", "x": 24, "y": 222, "label": "위치 x (m)", "size": 19}, {"id": "hV", "type": "text", "x": 24, "y": 262, "label": "속도 v (m/s)", "size": 19}, {"id": "hA", "type": "text", "x": 24, "y": 302, "label": "가속도 a (m/s²)", "size": 19}, {"id": "t0", "type": "text", "x": 224.5, "y": 182, "label": "0", "tone": "gray", "size": 19}, {"id": "t1", "type": "text", "x": 314.5, "y": 182, "label": "1", "tone": "gray", "size": 19}, {"id": "t2", "type": "text", "x": 404.5, "y": 182, "label": "2", "tone": "gray", "size": 19}, {"id": "t3", "type": "text", "x": 494.5, "y": 182, "label": "3", "tone": "gray", "size": 19}, {"id": "t4", "type": "text", "x": 584.5, "y": 182, "label": "4", "tone": "gray", "size": 19}, {"id": "t5", "type": "text", "x": 674.5, "y": 182, "label": "5", "tone": "gray", "size": 19}, {"id": "x0", "type": "text", "x": 224.2, "y": 222, "label": "0", "tone": "red", "size": 20}], "note": "정지해 있던 차가 원점(0 m)에 있어요. 아는 건 위치 하나뿐이라 속도도 가속도도 아직 구할 수 없어요. 차가 두 장 이상 찍혀야 차를 뺄 수 있거든요.", "guess": {"ask": "1초 뒤 위치가 1 m면, 이 1초의 평균 속도는?", "choices": ["0.5 m/s", "1 m/s", "2 m/s"], "answer": ["1 m/s"]}}, {"title": "t = 1 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 1 s", "tone": "red", "size": 22}, {"id": "car0", "type": "circle", "x": 70, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car1", "type": "circle", "x": 98, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 70, "y": 94, "x2": 98, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 70, "y": 72, "label": "+1 m", "tone": "blue", "size": 18}, {"id": "x0", "type": "text", "x": 224.2, "y": 222, "label": "0", "size": 20}, {"id": "x1", "type": "text", "x": 314.2, "y": 222, "label": "1", "tone": "red", "size": 20}, {"id": "v0", "type": "text", "x": 269.2, "y": 262, "label": "1", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (1 − 0) ÷ 1 s = 1 m/s", "tone": "red", "size": 19}], "note": "1초 뒤 위치는 **1 m**예요. 1초에 1 m를 갔으니 이 구간의 평균 속도는 (1 − 0) ÷ 1 = **1 m/s**예요. 속도는 위치 둘 사이에 생겨요."}, {"title": "t = 2 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 2 s", "tone": "red", "size": 22}, {"id": "car1", "type": "circle", "x": 98, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car2", "type": "circle", "x": 182, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 98, "y": 94, "x2": 182, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 98, "y": 72, "label": "+3 m", "tone": "blue", "size": 18}, {"id": "x1", "type": "text", "x": 314.2, "y": 222, "label": "1", "size": 20}, {"id": "x2", "type": "text", "x": 404.2, "y": 222, "label": "4", "tone": "red", "size": 20}, {"id": "v0", "type": "text", "x": 269.2, "y": 262, "label": "1", "size": 20}, {"id": "v1", "type": "text", "x": 359.2, "y": 262, "label": "3", "tone": "red", "size": 20}, {"id": "a0", "type": "text", "x": 314.2, "y": 302, "label": "2", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (4 − 1) ÷ 1 s = 3 m/s,   a = (3 − 1) ÷ 1 s = 2 m/s²", "tone": "red", "size": 19}], "note": "위치 **4 m**, 이 1초의 평균 속도는 **3 m/s**예요. 이제 속도가 두 개라서 가속도를 하나 구할 수 있어요. (3 − 1) ÷ 1 = ==2 m/s²==예요.", "guess": {"ask": "2초→3초 구간의 평균 속도는? (3초 위치 9 m)", "choices": ["4 m/s", "5 m/s", "9 m/s"], "answer": ["5 m/s"]}}, {"title": "t = 3 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 3 s", "tone": "red", "size": 22}, {"id": "car2", "type": "circle", "x": 182, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car3", "type": "circle", "x": 322, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 182, "y": 94, "x2": 322, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 182, "y": 72, "label": "+5 m", "tone": "blue", "size": 18}, {"id": "x2", "type": "text", "x": 404.2, "y": 222, "label": "4", "size": 20}, {"id": "x3", "type": "text", "x": 494.2, "y": 222, "label": "9", "tone": "red", "size": 20}, {"id": "v1", "type": "text", "x": 359.2, "y": 262, "label": "3", "size": 20}, {"id": "v2", "type": "text", "x": 449.2, "y": 262, "label": "5", "tone": "red", "size": 20}, {"id": "a0", "type": "text", "x": 314.2, "y": 302, "label": "2", "size": 20}, {"id": "a1", "type": "text", "x": 404.2, "y": 302, "label": "2", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (9 − 4) ÷ 1 s = 5 m/s,   a = (5 − 3) ÷ 1 s = 2 m/s²", "tone": "red", "size": 19}], "note": "위치 9 m, 속도 **5 m/s**, 가속도 **2 m/s²**예요. 파란 화살표가 매초 2 m씩 길어지죠? 속도가 1초에 2 m/s씩 늘고 있어요."}, {"title": "t = 4 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 4 s", "tone": "red", "size": 22}, {"id": "car3", "type": "circle", "x": 322, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car4", "type": "circle", "x": 490, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 322, "y": 94, "x2": 490, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 322, "y": 72, "label": "+6 m", "tone": "blue", "size": 18}, {"id": "x3", "type": "text", "x": 494.2, "y": 222, "label": "9", "size": 20}, {"id": "x4", "type": "text", "x": 578.4, "y": 222, "label": "15", "tone": "red", "size": 20}, {"id": "v2", "type": "text", "x": 449.2, "y": 262, "label": "5", "size": 20}, {"id": "v3", "type": "text", "x": 539.2, "y": 262, "label": "6", "tone": "red", "size": 20}, {"id": "a1", "type": "text", "x": 404.2, "y": 302, "label": "2", "size": 20}, {"id": "a2", "type": "text", "x": 494.2, "y": 302, "label": "1", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (15 − 9) ÷ 1 s = 6 m/s,   a = (6 − 5) ÷ 1 s = 1 m/s²", "tone": "red", "size": 19}], "note": "위치 15 m, 속도 **6 m/s**예요. 가속도는 **1 m/s²**로 나와요. 이 1은 3초에 가속을 멈춘 순간을 걸친 창의 평균이에요. ==실제로는 2였다가 0이 됐어요.==", "guess": {"ask": "4초→5초에 6 m를 또 가면 가속도는?", "choices": ["0 m/s²", "1 m/s²", "6 m/s²"], "answer": ["0 m/s²"]}}, {"title": "t = 5 s", "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "t = 5 s", "tone": "red", "size": 22}, {"id": "car4", "type": "circle", "x": 490, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "car5", "type": "circle", "x": 658, "y": 112, "r": 6, "tone": "red", "fill": "solid"}, {"id": "step", "type": "arrow", "x": 490, "y": 94, "x2": 658, "y2": 94, "tone": "blue"}, {"id": "stepL", "type": "text", "x": 490, "y": 72, "label": "+6 m", "tone": "blue", "size": 18}, {"id": "x4", "type": "text", "x": 578.4, "y": 222, "label": "15", "size": 20}, {"id": "x5", "type": "text", "x": 668.4, "y": 222, "label": "21", "tone": "red", "size": 20}, {"id": "v3", "type": "text", "x": 539.2, "y": 262, "label": "6", "size": 20}, {"id": "v4", "type": "text", "x": 629.2, "y": 262, "label": "6", "tone": "red", "size": 20}, {"id": "a2", "type": "text", "x": 494.2, "y": 302, "label": "1", "size": 20}, {"id": "a3", "type": "text", "x": 584.2, "y": 302, "label": "0", "tone": "red", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "v = (21 − 15) ÷ 1 s = 6 m/s,   a = (6 − 6) ÷ 1 s = 0 m/s²", "tone": "red", "size": 19}], "note": "위치 21 m, 속도 **6 m/s** 그대로예요. 화살표 길이가 앞과 같고 가속도는 **0 m/s²**예요. 속도가 일정하면 가속도는 0이에요."}, {"title": "거꾸로 쌓기", "remove": ["step", "stepL"], "add": [{"id": "title", "type": "text", "x": 24, "y": 34, "label": "거꾸로: 속도를 쌓으면 위치", "size": 22}, {"id": "car5", "type": "circle", "x": 658, "y": 112, "r": 6, "tone": "gray", "fill": "solid"}, {"id": "x0", "type": "text", "x": 224.2, "y": 222, "label": "0", "tone": "blue", "size": 20}, {"id": "x1", "type": "text", "x": 314.2, "y": 222, "label": "1", "tone": "blue", "size": 20}, {"id": "x2", "type": "text", "x": 404.2, "y": 222, "label": "4", "tone": "blue", "size": 20}, {"id": "x3", "type": "text", "x": 494.2, "y": 222, "label": "9", "tone": "blue", "size": 20}, {"id": "x4", "type": "text", "x": 578.4, "y": 222, "label": "15", "tone": "blue", "size": 20}, {"id": "x5", "type": "text", "x": 668.4, "y": 222, "label": "21", "tone": "blue", "size": 20}, {"id": "v4", "type": "text", "x": 629.2, "y": 262, "label": "6", "size": 20}, {"id": "a3", "type": "text", "x": 584.2, "y": 302, "label": "0", "size": 20}, {"id": "f", "type": "text", "x": 24, "y": 352, "label": "x = 앞 x + v × 1 s → 0, 1, 4, 9, 15, 21", "tone": "blue", "size": 19}], "note": "거꾸로도 돼요. 0 m에서 출발해 속도 1, 3, 5, 6, 6 m/s를 1초씩 쌓으면 위치 ==0, 1, 4, 9, 15, 21 m==가 그대로 돌아와요. 차를 구하는 일과 쌓는 일은 서로를 되돌려요."}]}
```
:::

위는 선로 위의 차예요. 빨간 점이 지금 자리, 파란 화살표가 방금 1초 동안 간 거리예요. 1초 동안 간 거리가 곧 그 1초의 평균 속도라서, 화살표 길이가 속도에 비례해요. 아래 표에는 위치 사이에 속도, 속도 사이에 가속도가 하나씩 채워져요.

같은 계산을 코드로 해 봐요. 마지막에는 거꾸로 속도를 1초씩 쌓아서 위치를 되찾아요.

```python
x = [0, 1, 4, 9, 15, 21]  # 1초마다 잰 위치(m), t = 0..5 s

v = [x[i + 1] - x[i] for i in range(len(x) - 1)]  # 1초 구간의 평균 속도(m/s)
a = [v[i + 1] - v[i] for i in range(len(v) - 1)]  # 이웃한 평균 속도의 차(m/s²)
print("평균 속도:", v)
print("가속도:", a)

back = [0]
for vi in v:
    back.append(back[-1] + vi * 1)  # 위치 = 앞 위치 + 속도 × 1초
print("속도를 쌓아 되찾은 위치:", back)
```

실행 결과

```text
평균 속도: [1, 3, 5, 6, 6]
가속도: [2, 2, 1, 0]
속도를 쌓아 되찾은 위치: [0, 1, 4, 9, 15, 21]
```

읽어 보면, 처음 3초는 속도가 1초에 2 m/s씩 늘었어요(가속). 3초 뒤로는 6 m/s로 일정해요(가속도 0).

## 왜 이렇게 돼요?

1. 속도는 "위치의 변화율", 가속도는 "속도의 변화율"이에요. 같은 연산(차를 시간으로 나누기)을 두 번 한 거예요.
2. 반대 방향도 돼요. 위치는 처음 위치에 "속도 × 시간"을 쌓은 값이고, 속도는 처음 속도에 "가속도 × 시간"을 쌓은 값이에요.
3. 그래서 처음 위치, 처음 속도, 매 순간의 가속도만 알면 그 뒤의 모든 위치가 정해져요. 힘의 법칙이 가속도를 알려 주면 운동 전체가 풀리는 이유예요.

## 이럴 땐 조심해요

- **가운데 나온 1 m/s²는 진짜가 아니에요**: 실제 가속도는 3초까지 2, 그 뒤로 0이에요. 1은 2.5초~3.5초 사이, 곧 바뀌는 순간을 걸친 창에서 나온 둘의 평균이에요. 간격이 넓으면 급한 변화가 뭉개져요.
- **속도가 0이어도 가속도는 있을 수 있어요**: 위로 던진 공의 꼭대기에서 속도는 0이지만, 가속도는 아래로 9.8 m/s²(지표면 중력 가속도)예요.
- **음의 가속도가 곧 느려짐은 아니에요**: 왼쪽(−)으로 가는 차가 왼쪽으로 가속하면 가속도는 −인데 더 빨라져요. 느려지는지는 속도와 가속도의 부호가 반대인지로 봐요.

## 비슷한 것과 견줘 봐요

코딩 테스트의 누적 합(prefix sum)과 모양이 같아요. 배열 A를 앞에서부터 쌓아 누적 합 배열 S를 만들고, S의 이웃끼리 차를 구하면 A가 그대로 돌아와요. 위치가 S, 속도가 A예요. 위 코드의 `back` 목록이 누적 합, `v` 목록이 차분이에요.

::: fold
**JavaScript를 안다면**

`slice(1)` 메서드로 한 칸 밀린 배열을 만들고, 원래 배열과 같은 자리끼리 빼면 이웃한 차가 나와요. 위 Python의 속도 계산과 같은 결과예요.

```javascript
const x = [0, 1, 4, 9, 15, 21];
console.log(x.slice(1).map((xi, i) => xi - x[i]));
```

실행 결과

```text
[ 1, 3, 5, 6, 6 ]
```
:::

## 스스로 확인해 봐요

::: check
위치가 0, 2, 4, 6, 8 m(1초 간격)예요. 속도와 가속도는 얼마일까요?

평균 속도는 매 구간 2 m/s예요. 속도가 바뀌지 않으니 가속도는 0이에요.
:::

::: check
위 차가 계속 같은 방식으로 간다면 6초일 때 몇 m에 있을까요? 근거도 말해 보세요.

3초 뒤로 속도가 6 m/s로 일정하니 1초마다 6 m씩 늘어요. 6초에는 21 + 6 = 27 m예요.
:::

::: check
측정 간격을 0.1초로 줄이면 "가짜 1 m/s²"는 어떻게 될까요?

바뀌는 순간을 걸치는 창이 0.1초 남짓으로 짧아져서, 중간값이 나오는 칸이 하나뿐이에요. 나머지 칸은 2 아니면 0이에요. 간격이 좁을수록 순간 가속도에 가까워져요.
:::
