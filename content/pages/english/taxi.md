---
{
  "title": "택시 타기",
  "titleEn": "Taking a Taxi",
  "summary": "차를 부르고, 갈 곳을 말하고, 원하는 자리에서 내리고, 계산하는 영어예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["taxi","ride-app","directions","paying"],
  "links": [
    {"to":"english/on-my-way","kind":"builds_on","reason":"택시는 get in으로 타고 get out으로 내려요. 버스의 get on, get off와 왜 갈리는지를 그 문서에서 먼저 볼 수 있어요."},
    {"to":"english/bus-and-subway","kind":"contrasts","reason":"버스는 서는 곳이 정해져 있어서 '여기가 내 정류장'이라고 알리고, 택시는 세울 곳을 내가 말로 정해 줘야 해요."},
    {"to":"english/making-requests","kind":"applies","reason":"기사님에게 하는 말은 거의 다 부탁이에요. Could you …? 로 시작하면 왜 명령처럼 들리지 않는지 그 문서가 설명해요."}
  ],
  "sources": [
    {"title":"taxi: You say get in a taxi. Don't say get on a taxi","url":"https://www.ldoceonline.com/dictionary/taxi","publisher":"Longman Dictionary of Contemporary English","kind":"official","accessed":"2026-12-27"},
    {"title":"drop: They dropped me off at the main entrance","url":"https://dictionary.cambridge.org/dictionary/english/drop","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"trunk (UK boot): a covered space at the back of a car","url":"https://dictionary.cambridge.org/dictionary/english/trunk","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"change: I told the taxi driver to keep the change","url":"https://www.oxfordlearnersdictionaries.com/definition/english/change_2","publisher":"Oxford Learner's Dictionaries","kind":"official","accessed":"2026-12-27"},
    {"title":"receipt: Ask the taxi driver for a receipt","url":"https://dictionary.cambridge.org/dictionary/english/receipt","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"Safety tips: Who are you here to pick up?","url":"https://www.uber.com/cl/en/ride/safety/tips/","publisher":"Uber","kind":"official","accessed":"2026-12-27"}
  ]
}
---
## 왜 필요해요?

택시에 앉아 휴대폰 지도를 보여 주며 "여기 아세요?" 하고 묻고 싶어요. 그대로 옮기면 *Do you know here?*예요. here는 '이곳에서'라는 말이라 know 뒤에 바로 오지 않아서, 듣는 사람은 잠깐 헷갈려요. 사실 내가 바라는 건 아는지가 아니라 **데려다주는 것**이에요. 그러면 "Could you take me here?"라고 하면 돼요.

택시에서는 기사님이 내 말을 듣고 **차를 움직여요**. 그래서 어디로, 어디에서, 어떻게 낼지만 또렷하면 문법이 조금 틀려도 도착해요.

## 이름부터 알고 가요

- **get in / get out**: 택시에 타고 내리는 말이에요. 버스의 get on, get off와 달라요.
- **take me to …**: 나를 …까지 데려다줘요. 목적지를 말하는 가장 기본 틀이에요.
- **drop me off**: 차에 태워 온 사람을 내려 준다는 구동사(phrasal verb)예요. '여기서 내려 주세요'에 써요.
- **pick me up**: 나를 태우러 와요. 앱에서 타는 곳을 pickup이라고 적는 것도 같은 말이에요.
- **trunk / boot**: 짐 싣는 뒤 칸이에요. 미국은 trunk, 영국은 boot예요.

## 한 칸씩 따라가 봐요

서진(지어낸 사람이에요)이 공항 앞에서 택시를 잡았어요. 짐이 있고, 호텔 주소는 휴대폰에 있어요.

::: sketch
```json
{"kind": "frames", "caption": "서진의 택시: 말할 때마다 기사님이 움직여요", "width": 480, "height": 272, "frames": [{"title": "짐이 있어요", "note": "**Could you …, please?**는 기사님께 부탁하는 기본 틀이에요. 영국이라면 trunk 대신 **boot**예요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "짐 싣기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "타기", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "가는 길", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "세우기", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could you open the trunk, please?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "트렁크 좀 열어 주세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "기사님이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "뒤로 가서 트렁크를 열어 줘요.", "tone": "ink", "size": 17}], "guess": {"ask": "뒷자리에 앉았어요. 휴대폰 주소를 보여 주며 뭐라고 할까요?", "choices": ["Do you know here?", "Could you take me here?", "Go here."], "answer": ["Could you take me here?"]}}, {"title": "목적지", "note": "아는지 묻지 않고 **데려다 달라고** 말해요. 화면이 있으니 here면 충분해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "짐 싣기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "타기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "가는 길", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "세우기", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could you take me here, please?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "여기로 가 주세요. (휴대폰을 보여 주며)", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "기사님이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "주소를 보고 출발해요.", "tone": "ink", "size": 17}]}, {"title": "걸리는 시간", "note": "it은 '가는 일'이에요. 걸리는 시간은 **take**로 물어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "짐 싣기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "가는 길", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "세우기", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "How long will it take?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "얼마나 걸려요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "기사님이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“About 20 minutes.”", "tone": "ink", "size": 17}]}, {"title": "길 안내", "note": "길 안내는 짧게 해요. 운전하는 사람이 바로 알아들어야 하니까요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "짐 싣기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "가는 길", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "세우기", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Take the next right, please.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "다음에서 우회전해 주세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "기사님이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "다음 모퉁이에서 오른쪽으로 돌아요.", "tone": "ink", "size": 17}], "guess": {"ask": "빈칸에 맞는 말은? Could you ___ just past the lights?", "choices": ["let me down", "drop me off", "put me out"], "answer": ["drop me off"]}}, {"title": "세울 곳", "note": "**drop me off**는 '나를 내려 줘요'예요. **just past**는 '지나서 바로'고요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "짐 싣기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "가는 길", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "세우기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "계산", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could you drop me off just past", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "the lights?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "신호등 지나서 바로 내려 주세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "기사님이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "신호등을 지나 길가에 세워요.", "tone": "ink", "size": 17}]}, {"title": "카드 돼요?", "note": "카드로 낸다는 말은 **pay by card**예요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "짐 싣기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "가는 길", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "세우기", "size": 16, "tone": "done"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "계산", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Can I pay by card?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "카드 돼요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "기사님이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Sorry, cash only.” 현금만 받는대요.", "tone": "ink", "size": 17}], "guess": {"ask": "현금을 건네요. '잔돈은 괜찮아요'는?", "choices": ["Keep the change.", "Take the change.", "No change."], "answer": ["Keep the change."]}}, {"title": "계산 끝", "note": "현금을 건네며 말해요. **Here you go**는 '여기 있어요'예요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "짐 싣기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "타기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "가는 길", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "세우기", "size": 16, "tone": "done"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "계산", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Here you go. Keep the change.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "여기요. 잔돈은 괜찮아요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "기사님이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Thank you! Have a good one.”", "tone": "ink", "size": 17}]}]}
```
:::

서진이 말할 때마다 차나 기사님이 움직였어요. 부탁은 거의 **Could you …?** 한 틀이고, 뒤의 동사만 바뀌었어요. open, take, drop off예요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **driver** 기사 | **드라**이버 [ˈdraɪvər] | The driver is here. (기사님이 왔어요.) |
| **address** 주소 | 어드**레**스 [əˈdrɛs] | Here's the address. (여기 주소예요.) |
| **receipt** 영수증 (p는 소리 없어요) | 리**싯** [rɪˈsit] | Can I get a receipt? (영수증 주실래요?) |
| **airport** 공항 | **에**어포트 [ˈɛrˌpɔrt] | To the airport, please. (공항으로 가 주세요.) |
| **luggage** 짐 | **러**기지 [ˈlʌɡədʒ] | I have two pieces of luggage. (짐이 두 개예요.) |
| **fare** 요금 | **페**어 [fɛr] | How much is the fare? (요금이 얼마예요?) |
| **pull over** 차를 세우다 | 풀**오**버 | Could you pull over here? (여기 세워 주실래요?) |
| **drop me off** 내려 주다 | 드랍미**어**프 | Drop me off at the corner. (모퉁이에 내려 주세요.) |

## 골라 쓰는 표현

앞에 있는 것이 가장 두루 쓰는 말이에요.

### 앱으로 부르고 만날 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 정문에 있어요 | I'm at the main entrance. | 건물 이름보다 문을 말하면 더 빨리 찾아요 |
| 안 보여요. 어디세요? | I can't see you. Where are you exactly? | exactly가 있어서 '정확히 어디쯤'이 돼요 |
| 누구 태우러 오셨어요? | Who are you here to pick up? | 내 이름을 먼저 말하지 않고 확인해요. 우버가 안내하는 질문이에요 |
| 주소를 잘못 넣었어요 | Sorry, I put in the wrong address. | 이어서 "Could you take me here instead?"라고 해요 |
| 제 차 왔어요. 먼저 갈게요 | My ride's here. I've got to go. | 같이 있던 사람에게 하는 편한 인사예요 |

### 타고 가는 동안

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 여기로 가 주세요 | Could you take me to this address, please? / To the airport, please. | 짧은 쪽도 please가 있으면 충분히 공손해요 |
| 트렁크 좀 열어 주세요 | Could you open the trunk, please? | 영국에서는 boot라고 해요 |
| 얼마나 걸려요? | How long will it take? | 시간을 묻는 말이에요. 요금은 "How much will it be?"예요 |
| 다음에서 우회전해 주세요 | Take the next right, please. | 길 안내는 짧은 쪽이 오히려 좋아요 |

### 내릴 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 여기서 내려 주세요 | Could you drop me off here? / Anywhere here is fine, thanks. | 뒤는 '이 근처 아무 데나 좋아요'예요. 세우기 편한 곳을 맡겨요 |
| 신호등 지나서 바로요 | Just past the lights, please. | past는 '지나서', just는 '바로'예요 |
| 카드 돼요? | Can I pay by card? / Do you take cards? | 타기 전에 물어도 좋아요 |
| 잔돈은 괜찮아요 | Keep the change. | 현금을 건네면서 해요 |
| 영수증 주세요 | Could I get a receipt, please? | Could I have a receipt도 똑같이 좋아요 |

앱으로 부른 차를 찾을 때는 이렇게 오가요.

> **Driver**: Hi, I'm here, but I don't see you.
>
> **Seojin**: I'm at the main entrance. Where are you exactly?
>
> **Driver**: I'm around the back, by the parking lot.
>
> **Seojin**: Oh, sorry about that. Could you come around to the front?
>
> **Driver**: Sure. Two minutes.
>
> **Seojin**: Thanks! ... Hi, who are you here to pick up?
>
> **Driver**: Seojin?
>
> **Seojin**: That's me. Thanks for coming around.

## 네이티브 팁

- **타면서 인사하고 이름을 확인해요.** "Hi! For Seojin?" 기사님이 먼저 이름을 말하면 "Yep, that's me"예요.
- **말하고 싶지 않아도 괜찮아요.** 인사 뒤에 창밖을 보면 돼요. 통화해야 하면 "Sorry, I need to take this call"이라고 해요.
- **내릴 때는 "Have a good one!"이 가장 흔해요.** 낮에도 밤에도 맞는 인사예요.

## 이럴 땐 조심해요

- **"Right here"는 오른쪽이 아니라 '바로 여기'예요.** "Right here is fine"은 '딱 여기 세우면 돼요'라는 말이에요. 우회전은 "Take a right" 또는 "Turn right"처럼 동사와 함께 말해요.
- **"내려 주세요"는 *Let me down*이 아니에요.** let me down은 '나를 실망시키다'예요. "Could you drop me off here?"나 "You can let me out here"라고 해요.
- ***Go to this address*는 명령처럼 들려요.** 앞에 "Could you take me"를 붙이거나, "To this address, please"처럼 목적지만 말해요. 동사를 빼면 오히려 부드러워져요.
- **택시는 on, off가 아니에요.** "I just got in a taxi", "I just got out of the taxi"예요. 다만 기사님이 나를 내려 주는 건 drop **off**라서 여기에는 off가 들어가요.
- **"Keep the change"는 카드로 낼 때는 어색해요.** 잔돈이 없으니까요. 팁을 주는지는 나라마다 달라서, 가기 전에 그 나라 이야기를 찾아보는 게 좋아요.

::: edge
앱으로 부른 차가 오면 **내 이름을 먼저 말하지 마세요.** "Are you here for Seojin?" 하고 물으면 누구든 Yes라고 할 수 있어요. "Who are you here to pick up?"이라고 물어서 기사님이 내 이름을 말하게 하고, 차 번호도 앱과 맞춰 봐요.
:::

## 스스로 확인해 봐요

영어를 가리고, 상황만 보고 소리 내어 말해 보세요.

::: check
짐이 커요. 트렁크를 열어 달라고 해 보세요.

Could you open the trunk, please? 런던이라면 trunk 대신 boot예요.
:::

::: check
휴대폰의 주소를 보여 주며 "여기로 가 주세요."

Could you take me here, please? 또는 To this address, please. '아세요?'가 아니라 '데려다주세요'로 말하면 바로 통해요.
:::

::: check
"신호등 지나서 바로 내려 주세요."

Could you drop me off just past the lights? 급하면 Just past the lights, please. 만으로도 충분해요.
:::

::: check
기사님에게서 전화가 왔는데 차가 안 보여요. 나는 정문에 있어요.

I'm at the main entrance, but I can't see you. Where are you exactly? 내가 있는 곳을 먼저 말하면 기사님이 바로 움직일 수 있어요.
:::

::: check
안 보고 해 보기: 우리 집에서 역까지 택시를 탄다고 생각하고 다섯 마디를 말해 보세요. 목적지, 걸리는 시간, 길 안내, 세울 곳, 계산이에요.

To Seoul Station, please. → How long will it take? → Take the next left, please. → Could you drop me off just past the bus stop? → Can I pay by card? 장소와 방향만 내 동네로 바꾸면 돼요.
:::
