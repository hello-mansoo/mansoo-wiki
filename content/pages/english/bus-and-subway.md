---
{
  "title": "버스와 지하철 타기",
  "titleEn": "Taking the Bus and the Subway",
  "summary": "타기 전에 묻고, 자리에 앉고, 내릴 곳에서 길을 비켜 달라고 하는 영어예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["bus","subway","asking","getting-off"],
  "links": [
    {"to":"english/on-my-way","kind":"builds_on","reason":"버스와 지하철은 get on으로 타고 get off로 내려요. 그 말을 먼저 익히면 여기서는 내릴 곳을 묻고 알리는 데만 집중할 수 있어요."},
    {"to":"english/train-announcements","kind":"then","reason":"옆 사람에게 묻지 못할 때는 안내방송이 답을 줘요. 다음 역, 갈아타는 곳, 종점을 귀로 알아듣는 법으로 이어져요."},
    {"to":"english/taxi","kind":"contrasts","reason":"버스는 정해진 곳에 서니까 '여기가 내 정류장'이라고 하고, 택시는 세울 곳을 내가 정하니까 '여기 세워 주세요'라고 해요."},
    {"to":"english/making-requests","kind":"applies","reason":"기사님에게 하는 Could you …? 는 부탁의 크기에 맞춰 말을 부드럽게 하는 방법을 그대로 쓴 거예요."}
  ],
  "sources": [
    {"title":"excuse me: Excuse me, does this bus go to Oxford Street? / Excuse me, can I just get past?","url":"https://dictionary.cambridge.org/dictionary/english/excuse-me","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"seat: Is this seat free/taken (= is anyone using it)?","url":"https://dictionary.cambridge.org/dictionary/english/seat","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"stop: This is your stop, isn't it?","url":"https://www.ldoceonline.com/dictionary/stop","publisher":"Longman Dictionary of Contemporary English","kind":"official","accessed":"2026-12-27"},
    {"title":"transfer: If you take the bus, you'll have to transfer","url":"https://www.ldoceonline.com/dictionary/transfer","publisher":"Longman Dictionary of Contemporary English","kind":"official","accessed":"2026-12-27"},
    {"title":"change: to get off a train, bus, etc. and catch another","url":"https://dictionary.cambridge.org/dictionary/english/change","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"subway: trains below ground (mainly US) / a path under a road (UK)","url":"https://dictionary.cambridge.org/dictionary/english/subway","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"Touching in and out","url":"https://tfl.gov.uk/fares/touching-in-and-out","publisher":"Transport for London","kind":"official","accessed":"2026-12-27"}
  ]
}
---
## 왜 필요해요?

버스 안에 빈자리가 하나 있어요. 옆 사람에게 "여기 자리 있어요?" 하고 묻고 싶어요. 그대로 옮기면 *Is there a seat here?*가 돼요. 눈앞에 의자가 있으니 상대는 잠깐 멈칫해요. 내가 알고 싶은 건 의자가 있는지가 아니라 **누가 맡아 둔 자리인지**거든요.

내릴 때도 그래요. 사람들 사이에서 "저 내려요"를 *I will get off*라고 하면 뜻은 통하지만, 보통은 "여기가 내 정류장이에요"라고 말해요. 버스와 지하철에서 쓰는 말은 짧고, 자리마다 거의 정해져 있어요.

## 이름부터 알고 가요

- **stop / station**: 버스가 서는 곳은 stop, 지하철과 기차가 서는 역은 station이에요. 몇 정거장인지 셀 때는 지하철도 stop으로 세요.
- **my stop**: 내가 내릴 곳이에요. "This is my stop" 한마디가 "저 여기서 내려요"예요.
- **taken**: 이미 누가 맡았다는 말이에요. 빈자리인지 물을 때 써요.
- **transfer / change**: 갈아타다예요. 미국에서는 transfer, 영국에서는 change를 주로 써요.
- **get past**: 사람 옆을 지나간다는 말이에요. 문 쪽으로 나갈 때 써요.

## 한 칸씩 따라가 봐요

하람(지어낸 사람이에요)이 처음 온 도시에서 버스를 타고, 지하철로 갈아타요.

::: sketch
```json
{"kind": "frames", "caption": "하람의 첫 버스: 자리마다 정해진 한마디가 있어요", "width": 480, "height": 272, "frames": [{"title": "타기 전에", "note": "모르는 사람에게는 **Excuse me**로 말을 걸어요. 그다음에 이 버스가 어디로 가는지 물어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "정류장", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "버스 안", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "내릴 때", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "승강장", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "지하철", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Excuse me, does this bus go to", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "City Hall?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "저기요, 이 버스 시청 가요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "들은 사람이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "기사님이 고개를 끄덕여요. “Yep!”", "tone": "ink", "size": 17}], "guess": {"ask": "버스에 탔어요. 빈자리 옆 사람에게 뭐라고 물을까요?", "choices": ["Is this seat taken?", "Is this your seat?", "Is there a seat?"], "answer": ["Is this seat taken?"]}}, {"title": "빈자리", "note": "taken은 '누가 맡은'이에요. 그래서 비었으면 대답이 **No**예요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "정류장", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "버스 안", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "내릴 때", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "승강장", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "지하철", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Is this seat taken?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "여기 자리 있어요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "들은 사람이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“No, go ahead.” 앉으라고 손짓해요.", "tone": "ink", "size": 17}]}, {"title": "버스 안에서", "note": "stops는 정거장이에요. **more**가 있어서 '앞으로 몇 개'가 돼요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "정류장", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "버스 안", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "내릴 때", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "승강장", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "지하철", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "How many more stops to City Hall?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "시청까지 몇 정거장 남았어요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "들은 사람이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Three.” 하고 세어 줘요.", "tone": "ink", "size": 17}], "guess": {"ask": "시청이에요. 문 앞에 사람이 많아요. 뭐라고 할까요?", "choices": ["Move, please.", "This is my stop.", "I will stop here."], "answer": ["This is my stop."]}}, {"title": "내려야 해요", "note": "비켜 달라는 말 대신 **왜 비켜야 하는지**를 말했어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "정류장", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "버스 안", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "내릴 때", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "승강장", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "지하철", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Excuse me, this is my stop.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "잠시만요, 저 여기서 내려요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "들은 사람이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "몸을 비켜 길을 내줘요.", "tone": "ink", "size": 17}]}, {"title": "갈아타기", "note": "지하철은 반대 방향으로 타기 쉬워요. 타기 전에 **platform**이 맞는지 물어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "정류장", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "버스 안", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "내릴 때", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "승강장", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "지하철", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Is this the right platform for", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "the airport?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "공항 가는 승강장이 여기 맞아요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "들은 사람이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“It's the other side.” 건너편이래요.", "tone": "ink", "size": 17}], "guess": {"ask": "졸다가 내릴 역을 지나쳤어요. 뭐라고 할까요?", "choices": ["I lost my stop.", "I missed my stop.", "I left my stop."], "answer": ["I missed my stop."]}}, {"title": "지나쳤어요", "note": "공항 열차에서 깜빡 졸았어요. 내릴 곳을 지나치면 **missed**예요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "정류장", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "버스 안", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "내릴 때", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "승강장", "size": 16, "tone": "done"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "지하철", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Oh no, I missed my stop.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "앗, 내릴 곳을 지나쳤어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "들은 사람이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Get off at the next one.” 되돌아가래요.", "tone": "ink", "size": 17}]}]}
```
:::

말을 거는 순간은 거의 **Excuse me**로 시작했어요. 모르는 사람의 눈길을 먼저 얻고, 그다음에 묻는 거예요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **platform** 승강장 | **플랫**폼 [ˈplætˌfɔrm] | Which platform is it? (몇 번 승강장이에요?) |
| **direction** 방향 | 디**렉**션 [dəˈrɛkʃən] | Is this the right direction? (이 방향 맞아요?) |
| **express** 급행 | 익스프**레**스 [ɪkˈsprɛs] | Take the express. (급행을 타요.) |
| **local** 완행 | **로**컬 [ˈloʊkəl] | The local stops here. (완행은 여기 서요.) |
| **bound** …행인 | **바**운드 [baʊnd] | This train is bound for Incheon. (인천행 열차입니다.) |
| **transfer** 환승하다 | 트**랜**스퍼 [ˈtrænsfər] | Transfer to Line 2 here. (여기서 2호선으로 갈아타요.) |
| **this is my stop** 저 내려요 | 디시즈**마**이스탑 | Excuse me, this is my stop. (실례해요, 저 내려요.) |
| **how many more stops** 몇 정거장 더 | 하우메니모어스**탑**스 | How many more stops is it? (몇 정거장 더 가요?) |

## 골라 쓰는 표현

앞에 있는 것이 가장 두루 쓰는 말이에요.

### 타기 전에

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 이 버스 시청 가요? | Does this bus go to City Hall? / Is this the right bus for City Hall? | 기사님에게도 옆 사람에게도 좋아요 |
| 공항 가는 방향 맞아요? | Is this the right platform for the airport? | 지하철은 방향이 갈리니까 platform으로 물어요 |
| 반대쪽에서 타세요 | It's the other side. / You're going the wrong way. | 내가 듣게 될 대답이에요. 나무라는 말이 아니에요 |
| 2호선은 어디서 갈아타요? | Where do I transfer to Line 2? / Where do I change for Line 2? | 앞은 미국, 뒤는 영국에서 더 자주 들려요 |
| 내릴 때도 카드 찍어요? | Do I need to tap out? | 탈 때는 tap in이에요. 런던 안내문에는 touch in, touch out이라고 적혀 있어요 |

### 왕십리행, 급행, 막차

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 이거 왕십리행이에요? | Is this the train to Wangsimni? | '…행'은 to 하나면 돼요 |
| 왕십리행 열차입니다 (방송) | This train is bound for Wangsimni. | 방송과 안내판의 말이에요. Wangsimni-bound라고도 적어요 |
| 왕십리까지 가요? | Does it go all the way to Wangsimni? | 중간에서 끝나는 열차가 있을 때 물어요 |
| 강남 방면이요 | toward Gangnam / in the Gangnam direction | 종점이 아니라 그쪽으로 간다는 말이에요 |
| 북쪽으로 가는 열차 | a northbound train | 남쪽은 southbound예요. 뉴욕에서는 uptown, downtown이라고 해요 |
| 급행이에요, 완행이에요? | Is this the express or the local? | local은 모든 역에 서요 |
| 막차가 몇 시예요? | When's the last train? | 첫차는 the first train이에요 |

### 안에서

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 여기 자리 있어요? | Is this seat taken? / Is anyone sitting here? | 비었으면 **No**라고 답해요 |
| 여기 앉으세요 | Would you like my seat? | 일어나면서 말하면 가장 분명해요 |
| 몇 정거장 남았어요? | How many more stops to City Hall? | more를 넣으면 '지금부터 앞으로'예요 |
| 시청에 오면 알려 주실래요? | Could you tell me when we get to City Hall? | 기사님이나 옆 사람에게 하는 부탁이에요 |

### 내릴 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 저 여기서 내려요 | Excuse me, this is my stop. / I'm getting off here. | 앞사람이 길을 내줘요 |
| 잠깐 지나갈게요 | Excuse me. / Sorry, can I just get past? | 사람 사이를 지날 때 누구에게나 써요 |
| 여기서 내려 주세요 | Could you let me off here, please? | 문이 아직 닫혀 있을 때 기사님에게 해요 |
| 내릴 곳을 지나쳤어요 | I missed my stop. | *lost*가 아니라 missed예요 |

기사님께 내리면서 "Thank you!" 하고 인사해도 좋아요. 한국에서 "감사합니다" 하고 내리는 것과 똑같아요.

실제로는 이렇게 오가요.

> **Haram**: Excuse me, does this bus go to City Hall?
>
> **Driver**: Yep, hop on.
>
> **Haram**: Thanks. Hi, is this seat taken?
>
> **Nina**: No, go ahead.
>
> **Haram**: Thank you. Do you know how many more stops to City Hall?
>
> **Nina**: Three, I think. I'm getting off there too, actually.
>
> **Haram**: Oh, great.
>
> **Nina**: Okay, this is us.

마지막 **this is us**는 "우리 여기서 내려요"예요. 혼자 내릴 때는 "This is me"라고도 해요. 일행에게 편하게 하는 말이고, 모르는 사람에게는 "This is my stop"이 알아듣기 쉬워요.

## 네이티브 팁

- **대화에서는 "the train to …"예요.** bound for는 방송과 안내판의 말이에요. 친구에게는 "Take the train to Wangsimni"라고 해요.
- **노선은 색으로도 불러요.** "Take the green line." 서울 2호선처럼 색이 있는 노선이면 어디서나 통해요.
- **길을 막고 있을 때는 "Sorry!" 한마디와 함께 비켜요.** 문 앞에 섰다면 잠깐 내렸다가 다시 타요. 말보다 몸짓이 먼저예요.

## 이럴 땐 조심해요

- **자리를 물었을 때는 No가 반가운 대답이에요.** "Is this seat taken?"은 '누가 맡았나요?'라서 No면 앉아도 돼요. "Is this seat free?"라고 물었다면 거꾸로 Yes가 앉아도 된다는 뜻이에요. 헷갈리면 상대의 손짓을 보고, "Go ahead"가 들리면 앉아요.
- **지나갈 때 *Move, please*는 명령처럼 들려요.** please를 붙여도 그래요. "Excuse me" 한마디면 돼요. 몸이 부딪혔다면 그다음에 "Sorry"예요.
- **miss에는 두 가지가 있어요.** "I missed my bus"는 버스를 놓쳐서 못 탄 거예요. "I missed my stop"은 타고 있다가 내릴 곳을 지나친 거고요.
- **영국에서 subway 표지판은 지하철이 아닐 수 있어요.** 길 밑으로 걸어서 건너는 지하 보도도 subway라고 해요. 런던 지하철은 the Underground 또는 the Tube예요. 미국에서는 지하철이 subway이고, 지하 보도는 underpass예요.

::: edge
카드 찍는 규칙은 도시마다 달라요. 런던만 해도 지하철은 탈 때와 내릴 때 모두 찍지만, 버스는 **탈 때만** 찍어요. 한국에서 하던 대로 두 번 찍기 전에 "Do I need to tap out?" 하고 물어보면 돼요.
:::

## 스스로 확인해 봐요

영어를 가리고, 상황만 보고 소리 내어 말해 보세요.

::: check
"저기요, 이 버스 박물관 가요?"

Excuse me, does this bus go to the museum? 모르는 사람에게 말을 거니까 Excuse me가 먼저예요.
:::

::: check
"여기 자리 있어요?" 하고 물었더니 상대가 "No" 하고 웃어요. 앉아도 될까요?

네, 앉아도 돼요. Is this seat taken? 은 '누가 맡았나요?'라는 질문이라서 No는 비었다는 뜻이에요.
:::

::: check
문 앞에 사람이 많은데 내려야 해요.

Excuse me, this is my stop. 왜 비켜야 하는지가 이 한마디에 들어 있어서 사람들이 바로 길을 내줘요.
:::

::: check
휴대폰을 보다가 내릴 역을 지나쳤어요. 옆 친구에게 뭐라고 할까요?

Oh no, I missed my stop. 버스를 아예 못 탔다면 I missed my bus예요.
:::

::: check
안 보고 해 보기: 내가 자주 타는 버스나 지하철을 외국인 친구가 처음 탄다고 생각하고, 네 마디를 말해 보세요. 이 차가 맞는지, 자리, 몇 정거장, 내릴 때예요.

Does this train go to Gangnam? → Is this seat taken? → How many more stops to Gangnam? → Excuse me, this is my stop. 역 이름만 내 것으로 바꾸면 돼요.
:::
