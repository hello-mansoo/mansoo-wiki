---
{
  "title": "at, on, in: 장소",
  "titleEn": "At, On, In: Place",
  "summary": "점이면 at, 면이나 선이면 on, 안이면 in. 여러 장면을 보며 장소 전치사를 골라요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["prepositions","place","transport"],
  "links": [
    {"to":"english/on-my-way","kind":"applies","reason":"on the bus와 in the taxi가 왜 갈리는지를 출근길 장면에서 바로 써 볼 수 있어요. get on, get off도 같은 그림에서 나와요."},
    {"to":"english/giving-directions","kind":"applies","reason":"길 안내는 장소 전치사가 가장 촘촘하게 나오는 장면이에요. at the bank에서 돌고 on your left에서 멈춰요."}
  ],
  "sources": [
    {"title":"At, on and in (place)","url":"https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-place","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

친구에게 "나 지금 역에 있어"라고 보내려고 해요. at the station일까요, in the station일까요? 한국어는 둘 다 '역에'라서 갈리지 않아요. 그래서 외운 규칙이 떠오르지 않으면 찍게 돼요.

좋은 소식이 있어요. 둘 다 맞아요. 대신 **떠오르는 그림이 달라요.** at the station은 지도 위의 한 점이고, in the station은 건물 안이에요. 영어의 at, on, in은 장소의 이름이 아니라 **내가 그곳을 어떻게 보고 있는지**를 말해요.

## 이름부터 알고 가요

- **at = 점**: 지도에 찍은 점이에요. 만나는 곳, 들르는 곳, 주소예요.
- **on = 닿아 있는 면이나 선**: 책상 위, 벽, 층, 길, 강가예요.
- **in = 둘러싸인 안**: 방, 상자, 도시, 나라예요.
- **전치사(preposition)**: 이름 앞에 놓여 자리와 관계를 알려 주는 짧은 말이에요.

## 처음엔 이렇게 생겼어요

지우(지어낸 사람이에요)가 어디에 있는지를 점점 가까이 들여다볼 거예요. 넓은 도시에서 시작해 책상 위에서 끝나요. 볼 때마다 물어보세요. **점인가요, 면인가요, 안인가요?**

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "지우를 찾아서: 가까이 볼수록 바뀌는 전치사", "width": 480, "height": 314, "frames": [{"title": "넓은 도시", "note": "도시는 테두리가 있는 넓은 **안**이에요.", "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "city", "type": "text", "x": 40, "y": 48, "label": "Seoul", "tone": "red", "size": 18}, {"id": "me", "type": "circle", "x": 250, "y": 130, "r": 9, "tone": "red", "fill": "solid"}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "in", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "I'm in Seoul.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "도시의 테두리 안", "tone": "ink", "size": 17}], "guess": {"ask": "도시에서 길로 가까이 왔어요. Main Street에는?", "choices": ["in", "on", "at"], "answer": ["on"]}}, {"title": "길", "note": "길은 **선**이에요. 선에 붙어 있으면 on이에요.", "remove": ["city", "me"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "road", "type": "line", "x": 24, "y": 140, "x2": 456, "y2": 140, "tone": "red"}, {"id": "rname", "type": "text", "x": 40, "y": 128, "label": "Main Street", "tone": "red", "size": 16}, {"id": "shop1", "type": "box", "x": 170, "y": 84, "w": 60, "h": 50, "tone": "gray"}, {"id": "shop2", "type": "box", "x": 260, "y": 84, "w": 60, "h": 50, "tone": "red"}, {"id": "shop3", "type": "box", "x": 350, "y": 84, "w": 60, "h": 50, "tone": "gray"}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "on", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "It's on Main Street.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "길이라는 선에 붙어 있어요", "tone": "ink", "size": 17}], "guess": {"ask": "번지까지 말하면? ___ 12 Main Street", "choices": ["at", "on", "in"], "answer": ["at"]}}, {"title": "번지", "note": "번지가 붙으면 한 **점**이 돼요. at the station, at work도 같아요.", "remove": ["road", "rname", "shop1", "shop2", "shop3"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "r1", "type": "line", "x": 24, "y": 170, "x2": 456, "y2": 170, "tone": "gray"}, {"id": "r2", "type": "line", "x": 300, "y": 20, "x2": 300, "y2": 220, "tone": "gray"}, {"id": "dot", "type": "circle", "x": 220, "y": 120, "r": 10, "tone": "red", "fill": "solid"}, {"id": "dn", "type": "text", "x": 126, "y": 98, "label": "12 Main Street", "tone": "red", "size": 16}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "at", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "I'm at 12 Main Street.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "지도 위의 한 점", "tone": "ink", "size": 17}]}, {"title": "방 안", "note": "건물이라는 점에서 문을 열고 **안**으로 들어왔어요.", "remove": ["r1", "r2", "dot", "dn"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "bld", "type": "box", "x": 120, "y": 40, "w": 240, "h": 160, "tone": "red"}, {"id": "me2", "type": "circle", "x": 240, "y": 110, "r": 14, "tone": "blue", "fill": "solid"}, {"id": "room", "type": "text", "x": 134, "y": 184, "label": "사무실", "tone": "gray", "size": 15}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "in", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "I'm in my office.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "벽으로 둘러싸인 안", "tone": "ink", "size": 17}], "guess": {"ask": "컵이 책상에 닿아 있어요. ___ the desk", "choices": ["in", "at", "on"], "answer": ["on"]}}, {"title": "책상 위", "note": "컵이 책상이라는 **면**에 닿아 있어요. 벽에 걸려도 on이에요.", "remove": ["bld", "me2", "room"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "desk", "type": "box", "x": 120, "y": 130, "w": 240, "h": 16, "tone": "red", "fill": "solid"}, {"id": "leg1", "type": "line", "x": 140, "y": 146, "x2": 140, "y2": 206, "tone": "gray"}, {"id": "leg2", "type": "line", "x": 340, "y": 146, "x2": 340, "y2": 206, "tone": "gray"}, {"id": "cup", "type": "box", "x": 220, "y": 98, "w": 34, "h": 32, "tone": "blue"}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "on", "tone": "red", "size": 30}, {"id": "say", "type": "text", "x": 96, "y": 260, "label": "My coffee is on the desk.", "tone": "blue", "size": 20}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "닿아 있는 면", "tone": "ink", "size": 17}], "guess": {"ask": "버스를 타고 있어요. ___ the bus", "choices": ["on", "in", "at"], "answer": ["on"]}}, {"title": "탈것", "note": "버스, 기차, 비행기는 **on**, 자동차와 택시는 **in**이에요.", "remove": ["desk", "leg1", "leg2", "cup", "say"], "add": [{"id": "frame", "type": "box", "x": 24, "y": 20, "w": 432, "h": 200, "tone": "gray"}, {"id": "bus", "type": "box", "x": 60, "y": 70, "w": 210, "h": 96, "tone": "red"}, {"id": "bw1", "type": "circle", "x": 110, "y": 176, "r": 14, "tone": "gray"}, {"id": "bw2", "type": "circle", "x": 220, "y": 176, "r": 14, "tone": "gray"}, {"id": "bt", "type": "text", "x": 130, "y": 124, "label": "on the bus", "tone": "red", "size": 16}, {"id": "car", "type": "box", "x": 320, "y": 116, "w": 110, "h": 50, "tone": "blue"}, {"id": "cw1", "type": "circle", "x": 346, "y": 176, "r": 12, "tone": "gray"}, {"id": "cw2", "type": "circle", "x": 404, "y": 176, "r": 12, "tone": "gray"}, {"id": "ct", "type": "text", "x": 336, "y": 146, "label": "in the car", "tone": "blue", "size": 16}, {"id": "prep", "type": "text", "x": 24, "y": 262, "label": "on / in", "tone": "red", "size": 30}, {"id": "shape", "type": "text", "x": 24, "y": 294, "label": "걸을 수 있으면 on, 앉아야 하면 in", "tone": "ink", "size": 17}]}]}
```
:::

같은 사람인데 들여다보는 거리에 따라 in → on → at → in → on으로 바뀌었어요. 장소가 아니라 **보는 방법**이 전치사를 골라요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **corner** 모퉁이, 구석 | **코**너 [ˈkɔrnər] | It's on the corner. (길모퉁이에 있어요.) |
| **floor** 층, 바닥 | 플**로**어 [flɔr] | My office is on the fifth floor. (사무실은 5층이에요.) |
| **address** 주소 | 어드**레**스 [əˈdrɛs] | What's your address? (주소가 뭐예요?) |
| **hospital** 병원 | **하**스피털 [ˈhɑˌspɪtəl] | She works at a hospital. (병원에서 일해요.) |
| **kitchen** 부엌 | **키**친 [ˈkɪtʃən] | I'm in the kitchen. (부엌에 있어요.) |
| **at the station** 역에서 | 앳더스**테**이션 | Meet me at the station. (역에서 만나요.) |
| **on the bus** 버스 안에서 | 언더**버**스 | I read on the bus. (버스에서 책을 읽어요.) |
| **in a taxi** 택시 안에서 | 이너**택**시 | I left it in a taxi. (택시에 두고 내렸어요.) |

## 골라 쓰는 표현

### at: 점으로 볼 때

| 하고 싶은 말 | 이렇게 말해요 | 왜 at이에요? |
|---|---|---|
| 버스 정류장에서 만나요 | Let's meet at the bus stop. | 만나는 점이에요 |
| 집에 있어요, 회사에 있어요 | I'm at home. / I'm at work. | 건물보다 '하고 있는 일'의 자리예요. the가 없어요 |
| 문 앞에 누가 왔어요 | There's someone at the door. | 문이라는 점이에요 |
| 파티에서 만났어요 | We met at a party. | 모임도 한 점으로 봐요 |
| 메인가 12번지에 살아요 | I live at 12 Main Street. | 번지까지 말하면 점이에요 |
| 모퉁이에서 도세요 | Turn left at the corner. | 도는 점이에요 |
| 책 끝에 있어요 | It's at the end of the book. | 끝도 점이에요 |

### on: 닿아 있을 때

| 하고 싶은 말 | 이렇게 말해요 | 왜 on이에요? |
|---|---|---|
| 책상 위에 있어요 | It's on the desk. | 면에 닿아 있어요 |
| 벽에 걸려 있어요 | It's on the wall. | 위가 아니어도 닿으면 on이에요 |
| 3층에 있어요 | It's on the third floor. | 층도 바닥이라는 면이에요 |
| 메인가에 있어요 | It's on Main Street. | 길이라는 선에 붙어 있어요 |
| 버스 안이에요 | I'm on the bus. | 서서 걸어 다닐 수 있는 탈것이에요 |
| 왼쪽에 있어요 | It's on your left. | 옆이라는 면이에요 |
| 인터넷에서 봤어요 | I saw it on the internet. | 화면에 떠 있는 것이에요. TV, 전화도 on이에요 |

### in: 안에 있을 때

| 하고 싶은 말 | 이렇게 말해요 | 왜 in이에요? |
|---|---|---|
| 서울에 살아요 | I live in Seoul. | 도시라는 테두리 안이에요 |
| 택시 안이에요 | I'm in a taxi. | 앉아서만 타는 작은 차예요 |
| 부엌에 있어요 | It's in the kitchen. | 방 안이에요 |
| 줄 서 있어요 | I'm in line. | 줄의 일부예요. 뉴욕에서는 on line도 들려요 |
| 사진 속에 있어요 | Who's that in the photo? | 사진 테두리 안이에요 |
| 뒷자리에 있어요 | It's in the back seat. | 차 안의 자리예요 |
| 하늘에 있어요 | Look at the moon in the sky! | 넓은 공간의 안이에요 |

### 하나 차이로 달라지는 말

| 견주기 | 앞은 | 뒤는 |
|---|---|---|
| at the station / in the station | 역이라는 곳에 와 있어요 | 건물 안에 있어요. 비를 피하고 있을 때예요 |
| at school / in the school | 공부하러 학교에 있어요 | 학교 건물 안에 있어요 |
| on the corner / in the corner | 길모퉁이 | 방의 구석 |
| at the hospital / in the hospital | 병원에 와 있어요. 병문안이어도 돼요 | 입원해 있어요 (미국) |
| on the bus / in the car | 걸어 다닐 수 있어요 | 앉아 있어야 해요 |

## 왜 이렇게 돼요?

1. **전치사는 크기가 아니라 모양을 골라요.** 공항은 도시만큼 커도 "at the airport"예요. 비행기를 타러 들르는 점으로 보니까요.
2. **길은 선이에요.** 번지 없이 길 이름만 말하면 그 선에 붙어 있으니 on이고, 번지가 붙으면 점이 되어 at이에요.
3. **탈것은 서서 걸을 수 있는지로 갈려요.** 버스, 기차, 비행기, 배는 바닥이 있는 큰 면이라 on이고, 차와 택시는 몸을 넣는 공간이라 in이에요. 그래서 내릴 때도 get **off** the bus, get **out of** the car예요.

## 네이티브 팁

- **모르는 곳은 문장째 들어서 익혀요.** 원어민도 규칙으로 고르지 않아요. "on the bus"를 백 번 들어서 그렇게 말할 뿐이에요.
- **"I'm at Sam's"처럼 집을 빼요.** Sam's 뒤의 house나 place는 말하지 않아도 알아요. 가게도 "I'm at the dentist's"예요.
- **전화로 어디냐고 물으면 거의 at이에요.** "Where are you?" "I'm at the store." 건물 안인지는 중요하지 않으니까요.

## 이럴 땐 조심해요

- **home, here, there 앞에는 넣지 않아요.** "I'm going home", "Come here"예요. 가만히 있을 때만 "I'm at home"이에요.
- ***in the third floor*가 아니에요.** 층은 언제나 on이에요.
- ***arrive to*라고 하지 않아요.** 작은 곳은 "arrive **at** the station", 도시와 나라는 "arrive **in** Seoul"이에요.
- **농장은 on이에요.** "She works on a farm." 땅이라는 면을 떠올려요. 이런 몇 가지는 규칙보다 문장째 익히는 게 빨라요.

::: edge
헷갈리는데 말은 이어야 한다면 **at**을 골라요. 만나는 곳, 들르는 곳에는 거의 다 통해요. at 대신 in을 써도 알아듣지 못하는 일은 드물어요. 멈추는 것보다 말하고 고쳐 가는 편이 빨리 늘어요.
:::

## 비슷한 것과 견줘 봐요

| 한국어 | 영어 | 떠올릴 그림 |
|---|---|---|
| 역**에** 있어요 | at the station | 점 |
| 역**에** 가요 | to the station | 화살표. 움직임은 to예요 |
| 역**에서** 왔어요 | from the station | 떠난 점 |
| 역**에** 붙어 있어요 | on the station wall | 닿은 면 |

한국어의 '에' 하나가 하던 일을 영어는 넷으로 나눠서 해요. 그래서 '에'를 번역하지 말고 **그림을 먼저** 고르면 돼요.

## 스스로 확인해 봐요

영어를 가리고, 먼저 점, 면, 안 가운데 무엇인지 말해 보세요.

::: check
"열쇠는 부엌 탁자 위에 있어요."

두 번 골라요. 탁자는 닿은 면이라 on, 부엌은 안이라 in이에요. The keys are on the table in the kitchen. 좁은 곳을 먼저, 넓은 곳을 나중에 말해요.
:::

::: check
"지금 버스예요. 시청에서 만나요."

I'm on the bus. Let's meet at City Hall. 버스는 걸을 수 있어서 on, 시청은 만나는 점이라 at이에요.
:::

::: check
"She's at the hospital"과 "She's in the hospital"을 듣고 떠올릴 그림은 어떻게 다를까요?

앞은 병원에 와 있다는 말이에요. 일하러 갔을 수도, 병문안일 수도 있어요. 미국에서 뒤는 입원했다는 말로 들려요.
:::

::: check
안 보고 해 보기: 지금 내가 있는 곳을 넓은 데서 좁은 데로 네 번 말해 보세요. 나라나 도시, 길, 건물, 방 안의 자리예요.

예를 들어 I'm in Seoul. I'm on Teheran Street. I'm at work. I'm in the meeting room, and my coffee is on the table. in, on, at이 다 나오면 성공이에요.
:::
