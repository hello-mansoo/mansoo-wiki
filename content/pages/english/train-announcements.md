---
{
  "title": "기차·지하철 안내방송 듣기",
  "titleEn": "Understanding Train Announcements",
  "summary": "무엇이 오고, 어디이고, 나는 무엇을 하면 되는지 순서대로 알아듣는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["listening","announcements","train","subway"],
  "links": [
    {"to":"english/bus-and-subway","kind":"builds_on","reason":"내릴 곳, 갈아타기, 승강장이라는 말을 여기서 소리로 다시 만나요. 방송을 놓쳤을 때 옆 사람에게 묻는 말도 그 문서에 있어요."},
    {"to":"english/buying-time","kind":"then","reason":"방송은 다시 들려 달라고 할 수 없지만 옆 사람에게는 물을 수 있어요. '마지막에 뭐라고 했어요?' 하고 되묻는 말로 이어져요."},
    {"to":"english/on-my-way","kind":"related","reason":"delayed라는 말을 들었다면 기다리는 사람에게 알려야 해요. 방송에서 들은 분을 I'm running about ten minutes late에 그대로 넣으면 돼요."}
  ],
  "sources": [
    {"title":"Central Line Train DVA Script (January 2013)","url":"https://foi.tfl.gov.uk/FOI-0508-1718/Central%20DVA%20Script.pdf","publisher":"Transport for London","kind":"official","accessed":"2026-12-27"},
    {"title":"Piccadilly Line Night Tube DVA: audio files","url":"https://foi.tfl.gov.uk/FOI-3391-2324/Piccadilly%20Line%20DVA%20scripts.pdf","publisher":"Transport for London","kind":"official","accessed":"2026-12-27"},
    {"title":"Stations PA guidelines (September 2022)","url":"https://foi.tfl.gov.uk/FOI-0755-2425/Stations%20PA%20Guidelines_2022.pdf","publisher":"Transport for London","kind":"official","accessed":"2026-12-27"},
    {"title":"ScotRail announcements: recordings released by ScotRail, written down by volunteers","url":"https://scotrail.datasette.io/scotrail/announcements","publisher":"ScotRail / Matt Eason and volunteers","kind":"data","accessed":"2026-12-27"},
    {"title":"Metro Switching Order Of Announcements On Railcars At Request Of Accessibility Committee","url":"https://dcist.com/story/21/07/27/metro-switching-announcements-railcars-accessibility/","publisher":"DCist","kind":"article","accessed":"2026-12-27"},
    {"title":"MTA Slashes More Words From Subway Announcements","url":"https://www.dnainfo.com/new-york/20150618/financial-district/listen-mta-slashes-more-words-from-subway-announcements/","publisher":"DNAinfo New York","kind":"article","accessed":"2026-12-27"},
    {"title":"terminate: This train will terminate at the next stop","url":"https://dictionary.cambridge.org/dictionary/english/terminate","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"British/American: platform / track","url":"https://www.oxfordlearnersdictionaries.com/definition/english/track_1","publisher":"Oxford Learner's Dictionaries","kind":"official","accessed":"2026-12-27"}
  ]
}
---
## 왜 필요해요?

런던에서 지하철을 탔어요. 방송이 나오더니 사람들이 한꺼번에 일어나 내려요. 나만 앉아 있어요. 방금 뭐라고 한 걸까요?

안내방송은 말이 빠르고, 울리고, 처음 듣는 역 이름이 섞여요. 전부 알아들으려고 하면 놓치기 쉬워요. 다행히 방송은 그때그때 지어내는 말이 아니에요. **틀은 늘 같고 이름만 바뀌어요.** 틀을 미리 알면 이름 하나와 할 일 하나만 건지면 돼요.

이 문서는 말하기가 아니라 **듣기** 연습이에요. 그림과 표에 나온 방송은 철도 회사의 대본과 녹음, 그리고 그 말을 그대로 옮긴 기사에서 가져왔어요.

## 이름부터 알고 가요

- **terminate**: 운행을 마치다예요. "This train terminates here"는 '이 열차는 여기가 종점이에요'예요.
- **all change**: 모두 내려 주세요. 영국에서 종점에 닿으면 나와요.
- **mind the gap**: 틈을 조심하세요. 이때 mind는 '조심하다'예요.
- **alight**: 내리다예요. 방송과 표지판에서만 만나는 격식 있는 말이고, 사람끼리는 get off라고 해요.
- **service**: 운행이에요. "good service"는 친절하다는 말이 아니라 열차가 제대로 다닌다는 말이에요.
- **platform / track**: 타는 곳 번호를 영국은 platform 4, 미국은 track 4처럼 불러요.

## 한 칸씩 따라가 봐요

도윤(지어낸 사람이에요)이 런던 센트럴 라인을 타고 있어요. 방송이 한 조각씩 들려요. 조각마다 도윤이 무엇을 하는지 봐요.

::: sketch
```json
{"kind": "frames", "caption": "런던 센트럴 라인의 실제 방송을 한 조각씩 들어요", "width": 480, "height": 272, "frames": [{"title": "방송이 시작돼요", "note": "**The next station is**는 신호예요. 바로 뒤에 역 이름이 와요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "신호", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "어디", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "환승", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "할 일", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "도착", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "The next station is …", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "다음 역은 …", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "도윤이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "귀를 열고 이름을 기다려요.", "tone": "ink", "size": 17}], "guess": {"ask": "The next station is … 다음에는 무엇이 들릴까요?", "choices": ["역 이름", "늦는 이유", "문 조심"], "answer": ["역 이름"]}}, {"title": "역 이름", "note": "가장 중요한 조각이에요. 처음 듣는 이름이면 **첫소리**라도 잡아요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "신호", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "어디", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "환승", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "할 일", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "도착", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "… Ealing Broadway …", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "일링 브로드웨이 …", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "도윤이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "내가 내릴 역인지 확인해요.", "tone": "ink", "size": 17}]}, {"title": "종점이래요", "note": "**terminates**는 '운행을 마쳐요'예요. 고장이 아니에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "신호", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "어디", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "환승", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "할 일", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "도착", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "… where this train terminates.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "이 열차의 종점입니다.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "도윤이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "더 가지 않는구나. 짐을 챙겨요.", "tone": "ink", "size": 17}], "guess": {"ask": "Change here for … 뒤에는 무엇이 올까요?", "choices": ["내릴 문 방향", "갈아탈 노선", "도착 시각"], "answer": ["갈아탈 노선"]}}, {"title": "갈아탈 노선", "note": "**Change here for** 뒤에는 노선 이름이 줄줄이 와요. 다 들을 필요는 없어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "신호", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "어디", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "환승", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "할 일", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "도착", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Change here for the District Line", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "and National Rail Services.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "디스트릭트선과 기차는 여기서 갈아타세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "도윤이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "내가 탈 노선이 있는지만 들어요.", "tone": "ink", "size": 17}], "guess": {"ask": "All change please. 도윤은 여기서 갈아타지 않아요. 어떻게 할까요?", "choices": ["그대로 앉아 있어요", "내려요", "앞 칸으로 가요"], "answer": ["내려요"]}}, {"title": "할 일", "note": "**All change**는 갈아탈 사람만이 아니라 ==모든 사람==에게 하는 말이에요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "신호", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "어디", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "환승", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "할 일", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "도착", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "All change please.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "모두 내려 주세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "도윤이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "내 역이 아니어도 일어나요.", "tone": "ink", "size": 17}]}, {"title": "도착", "note": "The next station is가 **This is**로 바뀌었어요. 이제 도착했어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "신호", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "어디", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "환승", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "할 일", "size": 16, "tone": "done"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "도착", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "This is Ealing Broadway …", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "일링 브로드웨이입니다 …", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "도윤이 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "문이 열리면 틈을 보고 내려요.", "tone": "ink", "size": 17}]}]}
```
:::

순서가 보이나요? **무엇이 오나 → 어디인가 → 나는 무엇을 하나**예요. 앞부분은 귀를 여는 신호이고, 꼭 건져야 하는 건 역 이름과 끝에 오는 동사예요. change, mind, stand, step 같은 말이 곧 할 일이에요.

이 대본은 2013년 것이에요. 노선이 새로 생기면 갈아타는 노선 이름은 달라질 수 있지만, 틀은 그대로 들으면 돼요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **announcement** 안내방송 | 어**나**운스먼트 [əˈnaʊnsmənt] | Did you hear the announcement? (방송 들었어요?) |
| **terminate** 종점이다 | **터**머네이트 [ˈtɝməˌneɪt] | This train terminates here. (이 열차는 여기가 종점이에요.) |
| **delay** 지연(시키다) | 딜**레**이 [dɪˈleɪ] | There's a ten-minute delay. (10분 늦어지고 있어요.) |
| **cancel** 취소하다 | **캔**설 [ˈkænsəl] | They canceled the train. (열차가 취소됐어요.) |
| **doors** 문 | **도**어즈 [dɔrz] | The doors are closing. (문이 닫힙니다.) |
| **approach** 다가오다 | 어프**로**치 [əˈproʊtʃ] | The train is approaching. (열차가 들어옵니다.) |
| **mind the gap** 틈을 조심하세요 | 마인더**갭** | Please mind the gap. (틈을 조심하세요.) |
| **stand clear of** …에서 물러서다 | 스탠드**클**리어러브 | Stand clear of the doors. (문에서 물러서 주세요.) |

## 골라 쓰는 표현

여기서는 말할 문장이 아니라 **들릴 문장**을 골랐어요. 괄호 안은 그 방송을 쓴 도시나 회사예요.

### 열차 안에서

| 들리는 말 | 무슨 뜻이에요 | 이렇게 하면 돼요 |
|---|---|---|
| The next station is Stratford. (런던) / The next stop is Foggy Bottom. (워싱턴) | 다음 역은 ○○예요 | 아직 내리지 않아요. 내 역이면 문 쪽으로 가요 |
| This is Stratford. (런던) | 지금 이 역은 ○○예요 | 내 역이면 내려요 |
| Change here for the Jubilee Line. (런던) | ○○선은 여기서 갈아타요 | 내가 탈 노선 이름만 들어요 |
| Please mind the gap between the train and the platform. (런던) | 열차와 승강장 사이를 조심하세요 | 발밑을 봐요 |
| Please stand clear of the doors. (런던) / Step back. Doors closing. (워싱턴) | 문에서 물러나세요 | 뛰어들지 말고 한 걸음 물러나요 |
| This train terminates here. All change. (런던) | 종점이에요. 모두 내리세요 | 짐을 챙겨서 내려요 |
| This train will be held here for a short time to even out gaps in the service. (런던) | 앞뒤 간격을 맞추려고 잠시 서 있어요 | 그대로 기다려요 |

### 승강장에서, 계획이 바뀔 때

| 들리는 말 | 무슨 뜻이에요 | 이렇게 하면 돼요 |
|---|---|---|
| This is a platform alteration. (스코틀랜드) | 승강장이 바뀌었어요 | 새 번호를 들어요. 미국이라면 track 번호예요 |
| … will now depart from platform 2. (스코틀랜드) | 이제 2번에서 떠나요 | now 뒤의 번호로 옮겨 가요 |
| … is delayed by approximately 10 minutes. (스코틀랜드) | 10분쯤 늦어요 | 숫자만 건져도 충분해요 |
| This train is being delayed due to signalling difficulties. (런던) | 신호 문제로 늦어지고 있어요 | due to 뒤는 이유예요. 놓쳐도 괜찮아요 |
| … has been cancelled. (스코틀랜드) | 운행이 취소됐어요 | 다음 열차를 찾아요 |
| Please join the front four coaches of this train. (스코틀랜드) | 앞쪽 네 칸에 타세요 | 앞으로 걸어가요. 칸은 coach, carriage, 미국은 car예요 |
| This train is not in service. (런던) | 손님을 태우지 않는 열차예요 | 타지 않아요. out of service도 같은 말이에요 |

뉴욕에서는 오랫동안 "**Stand clear of the closing doors**"라는 방송을 썼어요. 런던의 "Please stand clear of the doors"와 거의 같죠. stand clear는 '떨어져 서다'예요.

방송을 놓쳤다면 옆 사람에게 물으면 돼요. 그때는 이런 대화가 돼요.

> **Doyun**: Sorry, did you catch that? Something about the platform?
>
> **Ruth**: Yeah, they've moved it. It's platform 2 now.
>
> **Doyun**: Oh no. The Edinburgh train?
>
> **Ruth**: That's the one. And it's running about ten minutes late, so we've got time.
>
> **Doyun**: Great, thank you. I only heard "sorry".

**Did you catch that?**은 "방금 들으셨어요?"예요. 여기서 catch는 말을 '알아듣다'예요.

## 네이티브 팁

- **못 들었으면 옆 사람에게 물어요.** "Did you catch that?" 원어민도 방송을 자주 놓쳐서, 같이 웃으며 알려 줘요.
- **방송보다 전광판과 앱을 먼저 봐요.** "It says ten minutes on the app." 화면에 적힌 내용은 It says로 전해요.
- **지연 소식은 한마디로 옮겨요.** 방송은 길어도 문자에는 "Train's delayed. 15 min late."이면 돼요.

## 이럴 땐 조심해요

- **The next station is와 This is는 달라요.** 앞은 아직 달리는 중이고, 뒤는 도착했다는 말이에요. 역 이름만 듣고 일어나면 한 정거장 먼저 내릴 수 있어요. 이름 **앞**의 말을 함께 들어요.
- **terminate는 고장이나 사고가 아니에요.** 단어가 무겁게 들리지만 '여기까지 운행해요'라는 평범한 안내예요.
- **alight를 대화에 쓰면 방송처럼 들려요.** "I'm alighting here"보다 "I'm getting off here"라고 해요.
- **"We are sorry"가 들리면 뒤를 들어요.** 사과로 말을 열고, 진짜 소식은 그다음에 와요. 보통 delayed나 cancelled예요.
- **미국과 영국은 말이 조금씩 달라요.** 승강장이 바뀌었다는 말도 영국은 platform alteration, 미국은 track change예요. 낱말이 달라도 번호를 듣는 건 같아요.

::: why
왜 방송은 늘 같은 틀일까요? 많은 방송이 미리 녹음한 조각을 이어 붙여 나와요. 스코틀랜드 철도의 녹음 목록에는 "We are sorry to announce that the", "Is delayed by approximately 10 minutes"처럼 조각이 따로 들어 있어요. 이름과 숫자만 갈아 끼우는 거예요.

순서도 일부러 정해요. 워싱턴 지하철은 2021년에 **어느 노선, 어디로 가는 열차인지**를 문이 열리자마자 말하도록 순서를 바꿨어요. 가장 필요한 말을 앞에 둔 거예요.
:::

## 스스로 확인해 봐요

소리 내어 읽은 뒤, 내가 할 일을 먼저 말해 보고 열어요. 휴대폰의 읽어 주기 기능으로 들으면 더 좋아요.

::: check
"The next station is Tottenham Court Road. Change here for the Northern Line." 나는 Northern Line으로 갈아타야 해요.

아직 내리지 않고 문 쪽으로 가서 준비해요. next station이니까 도착 전이고, change here for가 갈아타는 역이라고 알려 줬어요.
:::

::: check
"This train terminates here. All change."

짐을 챙겨서 내려요. 여기가 종점이라서 앉아 있어도 더 가지 않아요.
:::

::: check
"This is a platform alteration. The Glasgow train will now depart from platform 2."

2번 승강장으로 가요. alteration은 바뀌었다는 말이고, now 뒤에 새 번호가 와요.
:::

::: check
"This train will be held here for a short time." 내려야 할까요?

아니요, 그대로 있어요. be held는 잠시 세워 둔다는 말이에요. 곧 다시 떠나요.
:::

::: check
안 보고 해 보기: 내가 자주 내리는 역의 방송을 영어로 만들어 보세요. 다음 역, 갈아타는 노선, 틈 조심, 도착이에요.

The next station is Sadang. Change here for Line 4. Please mind the gap between the train and the platform. This is Sadang. 런던 방송의 틀에 내 역 이름만 넣은 거예요.
:::
