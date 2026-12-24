---
{
  "title": "물리량·단위·벡터",
  "titleEn": "Physical Quantities · SI Units · Vectors and Scalars",
  "summary": "물리량은 숫자와 단위의 짝이고, 방향이 있는 양(벡터)은 성분끼리 더해요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["units","vector","scalar","si"],
  "links": [
    {"to":"physics/projectile","kind":"applies","reason":"포물선 운동은 속도 벡터를 수평 성분과 수직 성분으로 나눈 뒤 두 성분을 따로 계산해요. 벡터를 성분으로 나누는 연습이 바로 쓰여요."},
    {"to":"physics/newton-second","kind":"then","reason":"힘의 단위 뉴턴(N)은 kg·m/s²로 만든 유도 단위예요. 1 kg을 1 m/s²로 가속하는 힘을 1 N으로 정해서 뉴턴 2법칙 F = ma에 비례 상수가 붙지 않아요."},
    {"to":"ai-llm/embedding","kind":"related","reason":"임베딩도 숫자 여러 개를 성분으로 가진 벡터예요. 두 임베딩을 더하거나 비교할 때 물리 벡터처럼 같은 자리의 성분끼리 계산해요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §1.2 Units and Standards, §1.3 Unit Conversion","url":"https://openstax.org/books/university-physics-volume-1/pages/1-2-units-and-standards","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §2.1 Scalars and Vectors","url":"https://openstax.org/books/university-physics-volume-1/pages/2-1-scalars-and-vectors","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"The International System of Units (SI Brochure), 9th edition","url":"https://www.bipm.org/en/publications/si-brochure","publisher":"BIPM","kind":"official","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

"5만큼 갔어요." 이 말만 듣고 지금 어디 있는지 알 수 있을까요?

알 수 없어요. 5 m인지 5 km인지(단위), 동쪽인지 북쪽인지(방향)가 빠졌거든요. 물리 법칙은 모두 "숫자 + 단위(+ 방향)"끼리의 관계예요. 단위가 섞이면 답이 1,000배 틀리고, 방향을 빼면 이런 질문에 답할 수 없어요. "동쪽으로 3 m, 북쪽으로 4 m를 걸었는데 왜 출발점에서 5 m밖에 안 떨어졌을까요?"

## 이름부터 알고 가요

- **물리량(Physical Quantity)**: 잴 수 있는 양이에요. 늘 숫자와 단위가 짝을 이뤄요. 3 m처럼요.
- **국제단위계(International System of Units, SI)**: 세계가 함께 쓰는 단위 체계예요. 기본 단위는 7개예요. 초(s, 시간), 미터(m, 길이), 킬로그램(kg, 질량), 암페어(A, 전류), 켈빈(K, 온도), 몰(mol, 물질의 양), 칸델라(cd, 광도)예요. 2019년부터는 7개 모두 빛의 속력 같은 자연 상수의 값을 고정하는 방식으로 정의해요(BIPM SI Brochure 9판).
- **유도 단위(Derived Unit)**: 기본 단위를 곱하고 나눠 만든 단위예요. 속력의 m/s, 힘의 단위 뉴턴(N = kg·m/s²)이 그래요.
- **스칼라(Scalar)**: 크기만 있는 양이에요. 질량, 시간, 걸은 거리, 에너지가 그래요.
- **벡터(Vector)**: 크기와 방향이 함께 있는 양이에요. 변위, 속도, 가속도, 힘이 그래요.
- **변위(Displacement)**: 처음 자리에서 나중 자리로 그은 화살표예요. 지나온 길은 보지 않고 출발점과 도착점만 봐요.
- **성분(Component)**: 벡터를 서로 수직인 두 축 방향으로 나눈 몫이에요. 이 페이지에선 동쪽을 x, 북쪽을 y라고 불러요. 덕분에 벡터를 (x, y) 숫자 쌍으로 쓸 수 있어요.

비유하자면 길 안내의 "동쪽으로 3블록, 북쪽으로 4블록"이에요. 몇 블록(크기)과 어느 쪽(방향)을 같이 말해야 안내가 되죠.

## 한 칸씩 따라가 봐요

산책 기록을 하나씩 반영해 봐요. 들고 다니는 값은 둘이에요. 지금 위치 (x, y)와 지금까지 걸은 거리예요. 처음엔 둘 다 0이에요.

규칙도 둘이에요.

1. 위치(벡터)에는 이번 이동을 **성분끼리** 더해요.
2. 걸은 거리(스칼라)에는 이번 이동의 **크기만** 더해요.

::: sketch
```json
{"caption": "동쪽 3 m, 북쪽 4 m, 서쪽 3 m, 남쪽 4 m를 걸을 때 위치·걸은 거리·변위", "kind": "frames", "width": 640, "height": 400, "frames": [{"title": "처음", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "처음", "size": 22}, {"id": "d00", "type": "circle", "x": 80, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d01", "type": "circle", "x": 80, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d02", "type": "circle", "x": 80, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d03", "type": "circle", "x": 80, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d04", "type": "circle", "x": 80, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d10", "type": "circle", "x": 140, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d11", "type": "circle", "x": 140, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d12", "type": "circle", "x": 140, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d13", "type": "circle", "x": 140, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d14", "type": "circle", "x": 140, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d20", "type": "circle", "x": 200, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d21", "type": "circle", "x": 200, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d22", "type": "circle", "x": 200, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d23", "type": "circle", "x": 200, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d24", "type": "circle", "x": 200, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d30", "type": "circle", "x": 260, "y": 330, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d31", "type": "circle", "x": 260, "y": 270, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d32", "type": "circle", "x": 260, "y": 210, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d33", "type": "circle", "x": 260, "y": 150, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "d34", "type": "circle", "x": 260, "y": 90, "r": 3, "tone": "gray", "fill": "solid"}, {"id": "start", "type": "text", "x": 28, "y": 356, "label": "출발", "tone": "gray", "size": 18}, {"id": "north", "type": "text", "x": 21.8, "y": 90, "label": "북 ↑", "tone": "gray", "size": 18}, {"id": "east", "type": "text", "x": 280, "y": 356, "label": "동 →", "tone": "gray", "size": 18}, {"id": "ph", "type": "text", "x": 400, "y": 80, "label": "지금 상태", "tone": "gray", "size": 18}, {"id": "pl1", "type": "text", "x": 400, "y": 125, "label": "위치 (x, y)", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(0, 0) m", "size": 22}, {"id": "pl2", "type": "text", "x": 400, "y": 205, "label": "걸은 거리 (스칼라)", "size": 19}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "0 m", "size": 22}, {"id": "pl3", "type": "text", "x": 400, "y": 285, "label": "변위 크기 (벡터)", "size": 19}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "0 m", "tone": "blue", "size": 22}], "note": "출발점이에요. 위치는 (0, 0), 걸은 거리도 0 m예요. 동쪽이 x, 북쪽이 y예요.", "guess": {"ask": "동쪽으로 3 m 가면 위치는?", "choices": ["(3, 0)", "(0, 3)", "(3, 3)"], "answer": ["(3, 0)"]}}, {"title": "동쪽 3 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "① 동쪽으로 3 m", "tone": "red", "size": 22}, {"id": "leg0", "type": "arrow", "x": 80, "y": 330, "x2": 260, "y2": 330, "tone": "red"}, {"id": "ll0", "type": "text", "x": 132.1, "y": 356, "label": "동쪽 3 m", "tone": "red", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(3, 0) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "3 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "3 m", "tone": "blue", "size": 22}], "note": "이동 (3, 0)을 성분끼리 더해 새 위치는 **(3, 0)** 자리예요. 걸은 거리에는 크기 3 m를 더했어요. 한 방향으로만 갔으니 아직 둘이 같아요.", "guess": {"ask": "북쪽으로 4 m 더 가면 걸은 거리와 변위 크기는?", "choices": ["7 m와 7 m", "7 m와 5 m", "5 m와 5 m"], "answer": ["7 m와 5 m"]}}, {"title": "북쪽 4 m", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "② 북쪽으로 4 m", "tone": "red", "size": 22}, {"id": "leg0", "type": "arrow", "x": 80, "y": 330, "x2": 260, "y2": 330, "tone": "gray"}, {"id": "ll0", "type": "text", "x": 132.1, "y": 356, "label": "동쪽 3 m", "tone": "gray", "size": 19}, {"id": "leg1", "type": "arrow", "x": 260, "y": 330, "x2": 260, "y2": 90, "tone": "red"}, {"id": "ll1", "type": "text", "x": 274, "y": 210, "label": "북쪽 4 m", "tone": "red", "size": 19}, {"id": "disp", "type": "arrow", "x": 80, "y": 330, "x2": 260, "y2": 90, "tone": "blue"}, {"id": "dispL", "type": "text", "x": 24, "y": 120, "label": "변위", "tone": "blue", "size": 19}, {"id": "dispV", "type": "text", "x": 24, "y": 146, "label": "5 m", "tone": "blue", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(3, 4) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "7 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "5 m", "tone": "blue", "size": 22}], "note": "이동 (0, 4)를 더해 위치는 **(3, 4)** 자리예요. 걸은 거리는 3 + 4 = **7 m**인데, 출발점에서 떨어진 거리(변위 크기)는 ==5 m==예요."}, {"title": "변위의 방향", "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "변위의 방향", "size": 22}, {"id": "leg1", "type": "arrow", "x": 260, "y": 330, "x2": 260, "y2": 90, "tone": "gray"}, {"id": "ll1", "type": "text", "x": 274, "y": 210, "label": "북쪽 4 m", "tone": "gray", "size": 19}, {"id": "ang", "type": "text", "x": 130, "y": 308, "label": "53.13°", "tone": "blue", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(3, 4) m", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "7 m", "size": 22}, {"id": "calc", "type": "text", "x": 410, "y": 352, "label": "√(3² + 4²) = 5", "tone": "blue", "size": 19}], "note": "변위의 크기는 피타고라스 정리로 √(3² + 4²) = **5 m**예요. 방향은 동쪽에서 북쪽으로 **53.13°** 돌아간 쪽이에요. 크기와 방향을 함께 말해야 변위가 정해져요.", "guess": {"ask": "서쪽으로 3 m 가면 변위 크기는?", "choices": ["2 m", "4 m", "8 m"], "answer": ["4 m"]}}, {"title": "서쪽 3 m", "remove": ["ang", "calc"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "③ 서쪽으로 3 m", "tone": "red", "size": 22}, {"id": "leg2", "type": "arrow", "x": 260, "y": 90, "x2": 80, "y2": 90, "tone": "red"}, {"id": "ll2", "type": "text", "x": 132.1, "y": 66, "label": "서쪽 3 m", "tone": "red", "size": 19}, {"id": "disp", "type": "arrow", "x": 80, "y": 330, "x2": 80, "y2": 90, "tone": "blue"}, {"id": "dispL", "type": "text", "x": 94, "y": 196, "label": "변위", "tone": "blue", "size": 19}, {"id": "dispV", "type": "text", "x": 94, "y": 222, "label": "4 m", "tone": "blue", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(0, 4) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "10 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "4 m", "tone": "blue", "size": 22}], "note": "이동 (−3, 0)을 더해 위치는 **(0, 4)** 자리예요. 걸은 거리는 10 m로 늘었지만 변위 크기는 ==4 m로 줄었어요==. 서쪽 이동이 동쪽 이동을 지웠기 때문이에요.", "guess": {"ask": "남쪽으로 4 m 가면 변위 크기는?", "choices": ["0 m", "4 m", "14 m"], "answer": ["0 m"]}}, {"title": "남쪽 4 m, 제자리", "remove": ["disp", "dispL", "dispV"], "add": [{"id": "title", "type": "text", "x": 24, "y": 30, "label": "④ 남쪽으로 4 m", "tone": "red", "size": 22}, {"id": "leg2", "type": "arrow", "x": 260, "y": 90, "x2": 80, "y2": 90, "tone": "gray"}, {"id": "ll2", "type": "text", "x": 132.1, "y": 66, "label": "서쪽 3 m", "tone": "gray", "size": 19}, {"id": "leg3", "type": "arrow", "x": 80, "y": 90, "x2": 80, "y2": 330, "tone": "red"}, {"id": "ll3", "type": "text", "x": 94, "y": 250, "label": "남쪽 4 m", "tone": "red", "size": 19}, {"id": "pv1", "type": "text", "x": 410, "y": 158, "label": "(0, 0) m", "tone": "red", "size": 22}, {"id": "pv2", "type": "text", "x": 410, "y": 238, "label": "14 m", "tone": "red", "size": 22}, {"id": "pv3", "type": "text", "x": 410, "y": 318, "label": "0 m", "tone": "blue", "size": 22}], "note": "이동 (0, −4)를 더해 **(0, 0)**, 출발점이에요. 걸은 거리는 **14 m**인데 변위는 ==0 m==예요. 스칼라는 쌓이기만 하고, 벡터는 서로 지울 수 있어요."}]}
```
:::

격자 점 사이가 1 m예요. 빨간 화살표는 방금 한 이동, 회색은 지난 이동, 파란 화살표는 출발점에서 지금 자리까지의 변위예요. 화살표 길이는 모두 거리에 비례해요.

앞의 두 걸음을 코드로 돌리면 이래요.

```python
import math

moves = [(3, 0), (0, 4)]  # (동쪽 성분, 북쪽 성분), 단위 m

x, y, distance = 0, 0, 0
for dx, dy in moves:
    x, y = x + dx, y + dy          # 변위는 성분끼리 더해요
    distance += math.hypot(dx, dy)  # 걸은 거리는 크기만 더해요
    print("위치", (x, y), "걸은 거리", distance)

print("변위 크기", math.hypot(x, y))
print("방향(동쪽에서 북쪽으로)", round(math.degrees(math.atan2(y, x)), 2), "도")
print("72 km/h =", 72 * 1000 / 3600, "m/s")
```

실행 결과

```text
위치 (3, 0) 걸은 거리 3.0
위치 (3, 4) 걸은 거리 7.0
변위 크기 5.0
방향(동쪽에서 북쪽으로) 53.13 도
72 km/h = 20.0 m/s
```

`math.hypot(x, y)` 함수는 √(x² + y²), 곧 피타고라스 정리로 화살표 길이를 구해 줘요. 마지막 줄은 단위 바꾸기예요. 72 km/h에 "1 km = 1,000 m"와 "1 h = 3,600 s"처럼 값이 1인 분수를 곱하면 20 m/s가 돼요. 단위도 숫자처럼 약분돼요.

## 왜 이렇게 돼요?

1. 방향이 다른 두 이동은 서로 일부를 지우거나(동쪽 3 m 뒤 서쪽 3 m면 제자리) 비스듬히 합쳐져요. 크기만 더하면 이 효과가 사라져요.
2. 서로 수직인 축은 서로 영향을 주지 않아요. 동쪽으로 얼마를 가도 북쪽 좌표는 그대로죠. 그래서 축마다 따로 더해도 돼요.
3. 단위를 식에 같이 들고 다니면 틀린 식을 바로 잡을 수 있어요. 거리를 구했는데 단위가 m/s로 나오면 식이 틀린 거예요. 이걸 차원 분석(Dimensional Analysis)이라고 해요.

## 이럴 땐 조심해요

- **크기가 같아도 다른 벡터**: 동쪽 5 m/s와 북쪽 5 m/s는 다른 속도예요. 빠르기, 곧 속력(Speed, 스칼라)은 같지만 속도(Velocity, 벡터)는 달라요.
- **되돌아오면 변위 0**: 운동장 한 바퀴를 돌면 걸은 거리는 400 m지만 변위는 0이에요. 그래서 한 바퀴의 평균 속도도 0이에요.
- **다른 단위끼리는 못 더해요**: 3 m + 4 s는 뜻이 없어요. 같은 종류(차원)끼리만 더할 수 있어요.
- **질량과 무게**: 질량(kg)은 스칼라고, 무게는 지구가 당기는 힘(N)이라 벡터예요. 일상에선 섞어 쓰지만 물리에선 다른 양이에요.

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**스칼라 (걸은 거리)**

크기만 더해요. 3 m + 4 m = 7 m예요. 되돌아와도 줄지 않아요. 만보기 숫자와 같아요.
:::
::: col
**벡터 (변위)**

성분끼리 더해요. (3, 0) + (0, 4) = (3, 4)이고 크기는 5 m예요. 되돌아오면 줄어들고, 출발점에 오면 0이에요.
:::
::::

::: fold
**JavaScript를 안다면**

배열 두 개를 `+` 기호로 더하면 벡터 덧셈이 아니라 문자열 이어 붙이기가 돼요. 같은 자리끼리 직접 더해야 해요. 위 Python 코드가 `x + dx`, `y + dy` 두 식을 따로 쓴 것과 같은 일이에요.

```javascript
console.log([3, 0] + [0, 4]);
console.log([3, 0].map((v, i) => v + [0, 4][i]));
```

실행 결과

```text
3,00,4
[ 3, 4 ]
```

숫자에 단위가 붙지 않는 것도 같아요. 그래서 `speedMps`, `delayMs`처럼 변수 이름에 단위를 넣으면 단위 실수가 줄어요.
:::

## 스스로 확인해 봐요

::: check
서쪽으로 6 m, 남쪽으로 8 m를 걸었어요. 걸은 거리와 변위의 크기는 각각 얼마일까요?

걸은 거리는 6 + 8 = 14 m예요. 위치는 (−6, −8)이라서 변위의 크기는 √(36 + 64) = 10 m예요.
:::

::: check
속력과 속도가 어떻게 다른지, 원형 트랙 한 바퀴를 예로 들어 내 말로 설명해 보세요.

한 바퀴 내내 속력(빠르기)은 0보다 크지만 방향은 계속 바뀌어요. 출발점으로 돌아오면 변위가 0이라서 한 바퀴의 평균 속도는 0이에요. 평균 속력은 0이 아니에요.
:::

::: check
108 km/h를 m/s로 바꿔 보세요. 어떤 분수를 곱했나요?

1,000 m / 1 km와 1 h / 3,600 s를 곱해요. 108 × 1000 ÷ 3600 = 30 m/s예요.
:::
