---
{
  "title": "파동과 도플러 효과",
  "titleEn": "Waves · Wavelength · Frequency · Doppler Effect",
  "summary": "파동은 흔들림이 전해지는 것이고, 음원이 다가오면 앞쪽 마루가 촘촘해져 높게 들려요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["waves","sound","doppler","frequency"],
  "links": [
    {"to":"physics/kinematics","kind":"builds_on","reason":"마루 하나하나는 일정한 속력으로 퍼져 나가는 점이에요. 운동학의 '위치 = 처음 위치 + 속력 × 시간'만 알면 도플러 그림의 마루 위치를 모두 구할 수 있어요."},
    {"to":"physics/special-relativity","kind":"then","reason":"빛의 도플러 효과는 매질이 없어서 '누가 움직이나' 대신 상대 속도만으로 정해져요. 소리의 도플러 효과와 왜 다른지는 특수 상대성의 두 가정을 보면 풀려요."}
  ],
  "sources": [
    {"title":"University Physics Volume 1, §16.1 Traveling Waves; §16.2 Mathematics of Waves","url":"https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §17.2 Speed of Sound (331 m/s at 0 °C, 343 m/s at 20.0 °C)","url":"https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"},
    {"title":"University Physics Volume 1, §17.7 The Doppler Effect","url":"https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect","publisher":"OpenStax","kind":"book","accessed":"2026-12-21"}
  ]
}
---
## 왜 필요해요?

구급차가 다가올 때는 사이렌이 높게, 지나간 뒤에는 낮게 들려요. 사이렌은 늘 같은 소리를 내는데 왜 다르게 들릴까요?

이 현상, 도플러 효과는 과속 단속 레이더, 혈류를 보는 초음파, 멀어지는 은하를 찾는 천문학에 그대로 쓰여요. 그러려면 먼저 파동에서 "무엇이 움직이는지"를 정확히 알아야 해요.

## 이름부터 알고 가요

- **파동(Wave)**: 흔들림(진동)이 이웃으로 전해지는 현상이에요. 공기 분자는 제자리 근처에서 흔들릴 뿐이고, 멀리 가는 건 흔들림의 **모양**과 에너지예요.
- **매질(Medium)**: 공기나 물처럼 파동이 지나가는 물질이에요.
- **마루(Crest)**: 파동에서 가장 높이 솟은 곳이에요. 소리라면 공기가 가장 빽빽한 곳이에요.
- **파장(Wavelength)**: 이웃한 두 마루 사이 거리예요. 기호는 λ(람다), 단위는 m예요.
- **진동수(Frequency)**: 1초에 지나가는 마루의 수예요. 기호는 f, 단위는 헤르츠(Hz)예요. 진동수가 클수록 높은 소리예요.
- **파동의 속력(Wave Speed)**: 1초에 마루 f개가 λ 간격으로 지나가니, 1초에 f·λ만큼 나아가요. 그래서 v = f·λ예요. 20 °C 공기에서 소리는 약 343 m/s예요(OpenStax §17.2).
- **도플러 효과(Doppler Effect)**: 음원이나 듣는 사람이 움직여서 들리는 진동수가 달라지는 현상이에요.

경기장의 파도타기 응원을 떠올려 보세요. 사람들은 제자리에서 일어났다 앉을 뿐인데, "일어선 모양"은 경기장을 한 바퀴 돌아요. 그 모양이 파동이에요.

## 한 칸씩 따라가 봐요

손으로 따라가기 쉽게 장난감 숫자를 쓸게요. 소리 속력은 10 m/s예요. 음원은 1초에 마루 하나(1 Hz)를 내면서 오른쪽으로 2 m/s로 움직여요. 0초에 음원은 0 m에 있어요. 음원이 멈춰 있다면 파장은 10 m일 거예요.

사건은 "1초마다 마루를 하나 냄"이에요. 규칙은 하나예요. **마루는 낸 순간의 음원 위치에서 사방으로 10 m/s씩 퍼져요.** 음원이 그 뒤에 어디로 가든 상관없어요.

::: sketch
```json
{"caption": "오른쪽으로 2 m/s로 가며 1초마다 마루를 내는 음원: 앞쪽 마루는 촘촘, 뒤쪽은 성겨요", "kind": "frames", "width": 780, "height": 500, "frames": [{"title": "0초", "add": [{"id": "axis", "type": "line", "x": 25.5, "y": 228, "x2": 461, "y2": 228, "tone": "gray"}, {"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 0 s", "size": 22}, {"id": "sub", "type": "text", "x": 24, "y": 474, "label": "소리 10 m/s · 음원 2 m/s 오른쪽으로 · 1초에 마루 1개", "tone": "gray", "size": 19}, {"id": "e0", "type": "circle", "x": 240, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 240, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "srcL", "type": "text", "x": 210, "y": 258, "label": "음원", "tone": "red", "size": 20}, {"id": "r1", "type": "text", "x": 486, "y": 120, "label": "마루를 낸 자리", "size": 20}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0 m", "tone": "gray", "size": 22}, {"id": "r3", "type": "text", "x": 486, "y": 210, "label": "지금 반지름", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "0 m", "size": 22}], "note": "0초, 음원(빨간 점)이 0 m에서 첫 마루를 막 냈어요. 회색 점은 마루를 낸 자리예요. 음원은 오른쪽으로 **2 m/s**, 소리는 사방으로 **10 m/s**로 가요.", "guess": {"ask": "1초 뒤 음원은 어디에 있을까요?", "choices": ["0 m", "2 m", "10 m"], "answer": ["2 m"]}}, {"title": "1초", "remove": ["srcL"], "add": [{"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 1 s", "size": 22}, {"id": "c0", "type": "circle", "x": 240, "y": 228, "r": 65}, {"id": "e1", "type": "circle", "x": 253, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 253, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0, 2 m", "tone": "gray", "size": 22}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "10, 0 m", "size": 22}], "note": "1초 뒤 첫 마루는 0 m를 중심으로 반지름 **10 m**까지 퍼졌어요. 음원은 2 m로 옮겨 가서 두 번째 마루를 내요."}, {"title": "2초", "add": [{"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 2 s", "size": 22}, {"id": "c0", "type": "circle", "x": 240, "y": 228, "r": 130}, {"id": "c1", "type": "circle", "x": 253, "y": 228, "r": 65}, {"id": "e2", "type": "circle", "x": 266, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 266, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0, 2, 4 m", "tone": "gray", "size": 22}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "20, 10, 0 m", "size": 22}], "note": "2초에는 첫 마루 반지름 20 m, 둘째 마루는 2 m를 중심으로 10 m예요. 원의 ==중심이 오른쪽으로 2 m씩 밀려요==.", "guess": {"ask": "3초에 첫 마루의 반지름은?", "choices": ["20 m", "30 m", "36 m"], "answer": ["30 m"]}}, {"title": "3초", "add": [{"id": "t", "type": "text", "x": 24, "y": 26, "label": "t = 3 s", "size": 22}, {"id": "c0", "type": "circle", "x": 240, "y": 228, "r": 195}, {"id": "c1", "type": "circle", "x": 253, "y": 228, "r": 130}, {"id": "c2", "type": "circle", "x": 266, "y": 228, "r": 65}, {"id": "e3", "type": "circle", "x": 279, "y": 228, "r": 4, "tone": "gray", "fill": "solid"}, {"id": "src", "type": "circle", "x": 279, "y": 228, "r": 8, "tone": "red", "fill": "solid"}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "0, 2, 4, 6 m", "tone": "gray", "size": 22}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "30, 20, 10, 0 m", "size": 22}], "note": "3초에는 원 네 개의 중심이 0, 2, 4, 6 m예요. 오른쪽 끝은 30, 22, 14, 6 m, 왼쪽 끝은 −30, −18, −6, 6 m예요.", "guess": {"ask": "앞쪽(오른쪽) 마루 사이 간격은?", "choices": ["8 m", "10 m", "12 m"], "answer": ["8 m"]}}, {"title": "간격 재기", "add": [{"id": "gf0", "type": "text", "x": 392.8, "y": 212, "label": "8 m", "tone": "red", "size": 19}, {"id": "gb0", "type": "text", "x": 62.2, "y": 248, "label": "12 m", "tone": "blue", "size": 19}, {"id": "gf1", "type": "text", "x": 340.8, "y": 212, "label": "8 m", "tone": "red", "size": 19}, {"id": "gb1", "type": "text", "x": 140.2, "y": 248, "label": "12 m", "tone": "blue", "size": 19}, {"id": "gf2", "type": "text", "x": 288.8, "y": 212, "label": "8 m", "tone": "red", "size": 19}, {"id": "gb2", "type": "text", "x": 218.2, "y": 248, "label": "12 m", "tone": "blue", "size": 19}, {"id": "r1", "type": "text", "x": 486, "y": 120, "label": "앞쪽(오른쪽) 간격", "size": 20}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "10 − 2 = 8 m", "tone": "red", "size": 22}, {"id": "r3", "type": "text", "x": 486, "y": 210, "label": "뒤쪽(왼쪽) 간격", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "10 + 2 = 12 m", "tone": "blue", "size": 22}, {"id": "r5", "type": "text", "x": 486, "y": 300, "label": "멈춰 있으면 10 m", "tone": "gray", "size": 20}], "note": "앞쪽 마루 사이는 **8 m**, 뒤쪽은 **12 m**예요. 음원이 1초 동안 2 m를 따라가서 앞쪽은 2 m 좁아지고 뒤쪽은 2 m 넓어졌어요.", "guess": {"ask": "앞에서 듣는 진동수는?", "choices": ["0.8 Hz", "1 Hz", "1.25 Hz"], "answer": ["1.25 Hz"]}}, {"title": "들리는 진동수", "add": [{"id": "r1", "type": "text", "x": 486, "y": 120, "label": "앞에서 듣는 진동수", "size": 20}, {"id": "r2", "type": "text", "x": 486, "y": 152, "label": "10 ÷ 8 = 1.25 Hz", "tone": "red", "size": 22}, {"id": "r3", "type": "text", "x": 486, "y": 210, "label": "뒤에서 듣는 진동수", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 242, "label": "10 ÷ 12 = 0.833 Hz", "tone": "blue", "size": 22}, {"id": "r5", "type": "text", "x": 486, "y": 300, "label": "멈춰 있으면 1 Hz", "tone": "gray", "size": 20}], "note": "마루는 어느 쪽이든 10 m/s로 와요. 간격이 8 m면 1초에 **1.25개**, 12 m면 ==0.833개==가 귀에 닿아요. 앞에서는 높게, 뒤에서는 낮게 들려요.", "guess": {"ask": "700 Hz 사이렌이 20 m/s로 다가오면?", "choices": ["680.0 Hz", "720.0 Hz", "743.3 Hz"], "answer": ["743.3 Hz"]}}, {"title": "실제 사이렌", "add": [{"id": "r1", "type": "text", "x": 486, "y": 90, "label": "실제 숫자", "size": 22}, {"id": "r2", "type": "text", "x": 486, "y": 132, "label": "사이렌 700 Hz", "size": 20}, {"id": "r3", "type": "text", "x": 486, "y": 164, "label": "차 20 m/s", "size": 20}, {"id": "r6", "type": "text", "x": 486, "y": 196, "label": "소리 343 m/s", "size": 20}, {"id": "r4", "type": "text", "x": 486, "y": 244, "label": "다가올 때 743.3 Hz", "tone": "red", "size": 22}, {"id": "r5", "type": "text", "x": 486, "y": 284, "label": "멀어질 때 661.4 Hz", "tone": "blue", "size": 22}], "note": "실제 사이렌 700 Hz가 20 m/s로 다가오면 700 × 343 ÷ 323 ≈ **743.3 Hz**, 멀어지면 700 × 343 ÷ 363 ≈ ==661.4 Hz==로 들려요."}]}
```
:::

빨간 점이 음원, 원이 마루예요. 원의 가운데에 있는 작은 회색 점은 그 마루를 낸 순간의 음원 위치예요. 앞쪽(오른쪽)과 뒤쪽(왼쪽) 마루 사이 간격을 견줘 보세요.

```python
v, vs = 10.0, 2.0          # 소리 속력, 음원 속력(m/s): 손으로 따라가기 쉬운 장난감 값
T = 1.0                    # 음원이 1초마다 마루 하나를 내요(1 Hz)
now = 3.0
front, back = [], []
for k in range(4):
    t_emit = k * T
    x_src = vs * t_emit                  # 마루를 낸 순간의 음원 위치
    radius = v * (now - t_emit)          # 그때부터 지금까지 퍼진 거리
    front.append(x_src + radius)
    back.append(x_src - radius)
    print(f"{t_emit:.0f}초에 낸 마루: 음원 위치 {x_src:.0f} m, 앞쪽 끝 {x_src + radius:.0f} m, 뒤쪽 끝 {x_src - radius:.0f} m")
print("앞쪽 간격:", front[0] - front[1], "m, 뒤쪽 간격:", back[1] - back[0], "m")
print("앞에서 듣는 진동수:", v / (front[0] - front[1]), "Hz, 뒤에서:", round(v / (back[1] - back[0]), 3), "Hz")

f, c_sound, siren = 700.0, 343.0, 20.0   # 사이렌 700 Hz, 20 °C 소리 343 m/s, 차 20 m/s
print("다가올 때:", round(f * c_sound / (c_sound - siren), 1), "Hz, 멀어질 때:", round(f * c_sound / (c_sound + siren), 1), "Hz")
print("내가 20 m/s로 다가가면:", round(f * (c_sound + siren) / c_sound, 1), "Hz")
```

실행 결과

```text
0초에 낸 마루: 음원 위치 0 m, 앞쪽 끝 30 m, 뒤쪽 끝 -30 m
1초에 낸 마루: 음원 위치 2 m, 앞쪽 끝 22 m, 뒤쪽 끝 -18 m
2초에 낸 마루: 음원 위치 4 m, 앞쪽 끝 14 m, 뒤쪽 끝 -6 m
3초에 낸 마루: 음원 위치 6 m, 앞쪽 끝 6 m, 뒤쪽 끝 6 m
앞쪽 간격: 8.0 m, 뒤쪽 간격: 12.0 m
앞에서 듣는 진동수: 1.25 Hz, 뒤에서: 0.833 Hz
다가올 때: 743.3 Hz, 멀어질 때: 661.4 Hz
내가 20 m/s로 다가가면: 740.8 Hz
```

| | 마루 간격(파장) | 들리는 진동수 |
|---|---|---|
| 음원이 멈춰 있을 때 | 10 m | 1 Hz |
| 음원 앞쪽 | **8 m** | **1.25 Hz** (높게) |
| 음원 뒤쪽 | **12 m** | **0.833 Hz** (낮게) |

실제 숫자로 바꾸면, 700 Hz 사이렌을 단 차가 20 m/s(72 km/h)로 다가올 때 약 743.3 Hz, 멀어질 때 약 661.4 Hz로 들려요.

## 왜 이렇게 돼요?

1. 음원은 마루를 낸 뒤 1초 동안 2 m 앞으로 가서 다음 마루를 내요. 그사이 앞 마루는 10 m 갔어요. 그래서 앞쪽 간격은 10 − 2 = 8 m, 뒤쪽은 10 + 2 = 12 m예요.
2. 공기 속 소리 속력은 음원이 얼마나 빠른지와 상관없이 그대로예요. 속력이 같은데 간격이 좁으면 1초에 더 많은 마루가 귀에 닿아요. f = v ÷ λ이니까요.
3. 식으로 쓰면 들리는 진동수 = 원래 진동수 × v ÷ (v ∓ 음원 속력)이에요. 다가오면 빼기, 멀어지면 더하기예요. 듣는 사람이 움직이면 분자 쪽에 그 사람의 속력이 더해지거나 빠져요(OpenStax §17.7).

## 이럴 땐 조심해요

- **음원이 소리만큼 빠르면**: 앞쪽 간격이 0이 돼서 마루가 한곳에 겹쳐요. 그보다 빠르면 충격파(Shock Wave), 곧 소닉 붐이 생겨요.
- **누가 움직이는지에 따라 식이 달라요**: 소리에서는 "음원이 20 m/s로 다가옴"(743.3 Hz)과 "내가 20 m/s로 다가감"(740.8 Hz)의 결과가 조금 달라요. 공기라는 매질이 기준이 되기 때문이에요.
- **바람이 불면**: 매질 자체가 움직이면 소리 속력이 방향마다 달라져서 계산이 바뀌어요.
- **커지는 건 도플러 효과가 아니에요**: 가까워질수록 소리가 커지는 건 거리 때문이에요. 도플러 효과는 높이(진동수)의 변화예요.

## 비슷한 것과 견줘 봐요

빛에도 도플러 효과가 있어요. 멀어지는 별의 빛은 파장이 늘어 붉은 쪽으로 치우쳐요. 이걸 적색 편이(Redshift)라고 해요. 다만 빛은 매질 없이 모든 관찰자에게 같은 속력이라서, 식이 특수 상대성 이론의 것으로 바뀌어요.

::: fold
**JavaScript를 안다면**

위 코드는 "언제, 어디서 마루를 냈나"라는 사건 기록만 저장하고, 지금 시각에서 각 마루의 위치를 다시 계산해요. 상태를 매 순간 고치지 않고 사건 기록에서 현재 상태를 만드는 이벤트 소싱(Event Sourcing)과 같은 모양이에요.

```javascript
const v = 10, vs = 2, now = 3;
const log = [0, 1, 2, 3].map((t) => ({ t, x: vs * t }));   // 사건 기록: 언제, 어디서 마루를 냈나
const crests = log.map(({ t, x }) => [x - v * (now - t), x + v * (now - t)]);
console.log(crests);
```

실행 결과

```text
[ [ -30, 30 ], [ -18, 22 ], [ -6, 14 ], [ 6, 6 ] ]
```
:::

## 스스로 확인해 봐요

::: check
장난감 예에서 음원 속력을 4 m/s로 올리면 앞쪽 마루 간격과 들리는 진동수는 얼마일까요?

간격은 10 − 4 = 6 m, 진동수는 10 ÷ 6 ≈ 1.67 Hz예요.
:::

::: check
도플러 효과로 소리가 "커지는" 건지 "높아지는" 건지 구분해서 설명해 보세요.

높아지는 거예요. 1초에 귀에 닿는 마루의 수(진동수)가 늘기 때문이에요. 커지는 건 가까워져서 에너지가 덜 퍼진 탓이고, 도플러 효과와는 따로예요.
:::

::: check
안 보고 다시 그려 보기: 0, 1, 2, 3초에 낸 마루를 3초 시점에 원으로 그리고, 앞뒤 간격을 재 보세요.

원의 가운데는 0, 2, 4, 6 m이고 반지름은 30, 20, 10, 0 m예요. 앞쪽 끝은 30, 22, 14, 6 m라 8 m 간격, 뒤쪽 끝은 −30, −18, −6, 6 m라 12 m 간격이에요.
:::
