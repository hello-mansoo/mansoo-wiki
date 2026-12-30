---
{
  "title": "할게요, 할 거예요: will과 going to",
  "titleEn": "Will, Going To, and Will Be",
  "summary": "방금 정했으면 I'll, 정해 뒀으면 I'm going to, 약속이 잡혔으면 I'm meeting이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["tenses","future","plans"],
  "links": [
    {"to":"english/tense-map","kind":"builds_on","reason":"지도에서 본 '앞일' 칸을 펼친 거예요. 점, 선, 닿기가 앞일에서는 will do, will be doing, will have done이 돼요."},
    {"to":"english/on-my-way","kind":"applies","reason":"I'll be there in ten minutes와 I'm getting off now. 이동하면서 보내는 문자에는 앞일을 말하는 꼴이 계속 나와요."},
    {"to":"english/writing-emails","kind":"applies","reason":"일정 메일에서는 이미 정한 일(we're meeting on Thursday)과 지금 맡는 일(I'll send it today)을 갈라 써야 오해가 없어요."}
  ],
  "sources": [
    {"title":"Future: will and shall","url":"https://dictionary.cambridge.org/grammar/british-grammar/future-will-and-shall","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Future: be going to (I am going to work)","url":"https://dictionary.cambridge.org/grammar/british-grammar/future-be-going-to-i-am-going-to-work","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Future","url":"https://dictionary.cambridge.org/grammar/british-grammar/future","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Future continuous (I will be working)","url":"https://dictionary.cambridge.org/grammar/british-grammar/future-continuous-i-will-be-working","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Future perfect simple (I will have worked eight hours)","url":"https://dictionary.cambridge.org/grammar/british-grammar/future-perfect-simple-i-will-have-worked-eight-hours","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

앞일이면 다 will이라고 배웠어요. 그런데 "이번 주말에 뭐 해요?"에 *I will meet my friend*라고 하면 어딘가 어색해요. 약속은 이미 잡혀 있는데, 마치 지금 막 정한 말처럼 들리거든요.

영어에는 앞일만 맡는 동사 꼴이 따로 없어요. 그 대신 **언제 정했는지**, **무엇을 보고 아는지**에 따라 말을 골라요. 한국어의 '할게요'와 '할 거예요'가 다른 것과 꽤 닮았어요.

## 이름부터 알고 가요

- **will + 첫째 꼴**: '…할게요', '…일 거예요'. 지금 정했거나, 그럴 거라고 내다봐요. 줄이면 **'ll**, 아니면 **won't**예요.
- **be going to + 첫째 꼴**: '…할 거예요'. 이미 마음먹었거나, 그럴 조짐이 보여요.
- **be + -ing**: '내일 …해요'. 약속을 잡아 뒀어요.
- **will be + -ing**: '…하고 있을 거예요'.
- **will have + 셋째 꼴**: '그때면 …했을 거예요'.

## 한 칸씩 따라가 봐요

이번에는 '지금'을 왼쪽에 세우고 앞일을 넓게 펼쳐요.

::: sketch
```json
{"kind": "frames", "caption": "앞일을 말하는 일곱 가지", "width": 480, "height": 278, "frames": [{"title": "방금 정했어요: will", "note": "초인종이 울렸어요. **지금 막** 마음먹은 일은 I'll이에요.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 160, "y": 54, "x2": 160, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 145, "y": 44, "label": "지금", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "지난 일", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "앞일", "tone": "gray", "size": 15}, {"id": "d1", "type": "circle", "x": 160, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "o2", "type": "text", "x": 92.75, "y": 88, "label": "딩동!", "tone": "blue", "size": 15}, {"id": "d3", "type": "circle", "x": 196, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will get", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll get it!", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "제가 나갈게요!", "tone": "ink", "size": 17}], "guess": {"ask": "이사는 지난주에 정했어요. I'm ___ in March.", "choices": ["going to move", "will move", "moved"], "answer": ["going to move"]}}, {"title": "정해 뒀어요: going to", "note": "정한 때가 **지금보다 앞**이에요. 그 마음이 앞일로 가고 있어요.", "remove": ["d1", "o2", "d3"], "add": [{"id": "d4", "type": "circle", "x": 70, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u5", "type": "text", "x": 45.25, "y": 154, "label": "정한 날", "tone": "blue", "size": 15}, {"id": "a6", "type": "arrow", "x": 84, "y": 104, "x2": 368, "y2": 104, "tone": "red"}, {"id": "d7", "type": "circle", "x": 380, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u8", "type": "text", "x": 368.525, "y": 154, "label": "3월", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am going to move", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm going to move in March.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "3월에 이사할 거예요.", "tone": "ink", "size": 17}], "guess": {"ask": "먹구름이 보여요. It's ___ rain.", "choices": ["going to", "will", "about"], "answer": ["going to"]}}, {"title": "보면 알아요: going to", "note": "**지금 보이는 증거**가 있으면 going to예요.", "remove": ["d4", "u5", "a6", "d7", "u8"], "add": [{"id": "o9", "type": "text", "x": 57.5, "y": 88, "label": "먹구름", "tone": "blue", "size": 15}, {"id": "a10", "type": "arrow", "x": 120, "y": 104, "x2": 214, "y2": 104, "tone": "red"}, {"id": "d11", "type": "circle", "x": 230, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "is going to rain", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "It's going to rain.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "비 오겠어요.", "tone": "ink", "size": 17}], "guess": {"ask": "내일 3시에 치과 예약이 있어요. I'm ___ the dentist tomorrow.", "choices": ["see", "seeing", "saw"], "answer": ["seeing"]}}, {"title": "약속을 잡았어요: -ing", "note": "**달력에 적힌** 약속은 지금 하는 일처럼 말해요.", "remove": ["o9", "a10", "d11"], "add": [{"id": "cal", "type": "box", "x": 286, "y": 70, "w": 92, "h": 40, "label": "치과 3시", "tone": "red", "size": 15}, {"id": "d12", "type": "circle", "x": 332, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u13", "type": "text", "x": 317.0, "y": 154, "label": "내일", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am seeing", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm seeing the dentist tomorrow.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "내일 치과 가요.", "tone": "ink", "size": 17}], "guess": {"ask": "시간표에 적힌 기차예요. The train ___ at six.", "choices": ["leaves", "left", "is left"], "answer": ["leaves"]}}, {"title": "시간표예요: leaves", "note": "기차와 영화처럼 **시간표가 정한 일**은 그냥 현재예요.", "remove": ["cal", "d12", "u13"], "add": [{"id": "r14", "type": "circle", "x": 220, "y": 126, "r": 9, "tone": "gray"}, {"id": "r15", "type": "circle", "x": 280, "y": 126, "r": 9, "tone": "gray"}, {"id": "r16", "type": "circle", "x": 400, "y": 126, "r": 9, "tone": "gray"}, {"id": "d17", "type": "circle", "x": 340, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u18", "type": "text", "x": 328.525, "y": 154, "label": "6시", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "leaves", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "The train leaves at six.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "기차는 6시에 떠나요.", "tone": "ink", "size": 17}], "guess": {"ask": "내일 이 시간엔 비행기 안이에요. I'll ___ to Jeju.", "choices": ["fly", "be flying", "have flown"], "answer": ["be flying"]}}, {"title": "하고 있을 거예요: will be -ing", "note": "**내일 그때** 한창일 일이에요. 그러니 전화하지 말아요.", "remove": ["r14", "r15", "r16", "d17", "u18"], "add": [{"id": "b19", "type": "line", "x": 290, "y": 104, "x2": 410, "y2": 104, "tone": "red", "width": 6}, {"id": "d20", "type": "circle", "x": 350, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u21", "type": "text", "x": 308.0, "y": 154, "label": "내일 이 시간", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will be flying", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll be flying to Jeju.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "제주로 날아가고 있을 거예요.", "tone": "ink", "size": 17}], "guess": {"ask": "6시면 다 끝나 있어요. I'll ___ by six.", "choices": ["finish it yet", "have finished", "be finish"], "answer": ["have finished"]}}, {"title": "끝나 있을 거예요: will have", "note": "6시에 서서 뒤돌아보면 **이미 끝난** 일이에요.", "remove": ["b19", "d20", "u21"], "add": [{"id": "d22", "type": "circle", "x": 290, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "f23", "type": "line", "x": 370, "y": 74, "x2": 370, "y2": 126, "tone": "blue", "dash": true}, {"id": "a24", "type": "arrow", "x": 302, "y": 104, "x2": 364, "y2": 104, "tone": "red"}, {"id": "u25", "type": "text", "x": 358.525, "y": 154, "label": "6시", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will have finished", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll have finished by six.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "6시면 끝나 있을 거예요.", "tone": "ink", "size": 17}]}]}
```
:::

앞의 셋은 **언제 정했나요, 무엇을 봤나요?** 뒤의 넷은 **어떤 모양인가요?**로 골라요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **probably** 아마 | **프라**버블리 [ˈprɑbəˌbli] | It'll probably rain. (아마 비가 올 거예요.) |
| **tonight** 오늘 밤 | 터**나**잇 [təˈnaɪt] | What are you doing tonight? (오늘 밤에 뭐 해요?) |
| **promise** 약속하다 | **프라**미스 [ˈprɑməs] | I'll be there, I promise. (꼭 갈게요, 약속해요.) |
| **decide** 정하다 | 디**사**이드 [ˌdɪˈsaɪd] | I'll let you decide. (네가 정해.) |
| **gonna** going to의 말소리 | **거**너 | It's gonna be fine. (괜찮을 거예요.) |
| **won't** will not | **워**운트 [woʊnt] | I won't be late. (늦지 않을게요.) |
| **I'll be there** 갈게요 | 아일비**데**어 | I'll be there in ten. (10분 뒤에 갈게요.) |
| **going to** …할 거예요 | **고**잉터 | I'm going to try it. (한번 해 볼 거예요.) |

## 골라 쓰는 표현

### …할게요: 방금 정했어요

| 하고 싶은 말 | 이렇게 말해요 | 어떤 자리예요? |
|---|---|---|
| 제가 받을게요, 나갈게요 | I'll get it. | 전화나 초인종이 울려요 |
| 그걸로 할게요 | I'll take it. / I'll have that one. | 앞은 물건 살 때, 뒤는 주문할 때 |
| 나중에 전화할게요 | I'll call you later. | 약속이에요 |
| 도와드릴게요 | I'll help you with that. | 그 자리에서 나서요 |
| 아무한테도 말 안 할게요 | I won't tell anyone. | won't는 다짐이에요 |

### …할 거예요: 이미 정했어요

| 하고 싶은 말 | 이렇게 말해요 | 어떤 자리예요? |
|---|---|---|
| 3월에 이사할 거예요 | I'm going to move in March. | 마음먹은 계획이에요 |
| 내일 친구 만나요 | I'm meeting a friend tomorrow. | 시간과 곳까지 잡았어요 |
| 주말에 뭐 해요? | What are you doing this weekend? | 계획을 묻는 가장 흔한 말이에요 |
| 6시에 만나기로 했어요 | We're [supposed to](/wiki/english/supposed-to) meet at six. | 서로 그렇게 정해 뒀어요 |
| 비행기는 7시에 떠나요 | My flight leaves at seven. | 시간표예요 |

### …일 거예요: will be

| 하고 싶은 말 | 이렇게 말해요 | 어떤 자리예요? |
|---|---|---|
| 괜찮을 거예요 | You'll be fine. / It'll be okay. | 다독이는 말이에요 |
| 5시까지 갈게요 | I'll be there by five. | '도착해 있을게요'예요 |
| 늦을 것 같아요 | I'm going to be late. | 시계를 보니 알겠어요 |
| 그땐 자고 있을 거예요 | I'll be sleeping then. | 그때 한창이에요 |
| 내일은 문을 닫아요 | We'll be closed tomorrow. | 가게 안내문이에요 |
| 6시면 끝나 있을 거예요 | I'll have finished by six. / I'll be done by six. | 말할 때는 뒤가 더 쉬워요 |
| 아마 벌써 집일 거예요 | They'll be home by now. | 앞일이 아니라 짐작이에요 |

## 네이티브 팁

- **going to는 말할 때 '거너(gonna)'가 돼요.** "I'm gonna be late." 문자에서도 쓰지만, 회사 메일에는 going to로 적어요.
- **I'll은 '얼'에 가깝게 짧아져요.** *I will*을 또박또박 다 말하면 '꼭 할 거라니까요'처럼 힘이 들어가요.
- **won't는 고집도 말해요.** "The car won't start"는 '시동이 도무지 안 걸려요'예요. 물건에도 써요.

## 이럴 땐 조심해요

- **돕겠다고 나설 때 현재형이 아니에요.** *I open the door for you*가 아니라 "I'll open the door for you"예요.
- **when, if, after 뒤에는 will을 안 써요.** "I'll text you when I **get** home."
- ***I'm going to go to Busan*은 줄여요.** 틀리지 않지만 "I'm going to Busan next week"이 가뿐해요.
- **앞일을 물을 때 *What will you do tonight?*은 조금 딱딱해요.** "What are you doing tonight?"이 자연스러워요.

::: edge
will과 going to가 **둘 다 되는 자리**도 많아요. "It'll rain tomorrow"와 "It's going to rain tomorrow"는 거의 같아요. 갈리는 건 방금 정한 일(I'll)과 눈에 보이는 조짐(going to)이에요. 이 둘만 지키면 돼요.
:::

## 스스로 확인해 봐요

영어를 가리고, 언제 정한 일인지부터 말해 보세요.

::: check
친구가 짐을 들고 낑낑대요. "제가 들어 줄게요!"

지금 막 정했어요. I'll carry that for you! / I'll help you with that.
:::

::: check
"주말에 뭐 해요?" "토요일에 부모님 만나요. 일요일엔 그냥 쉬려고요."

What are you doing this weekend? I'm seeing my parents on Saturday. On Sunday I'm just going to rest. 앞은 약속, 뒤는 마음먹은 일이에요.
:::

::: check
"3시에 전화하지 마세요. 회의 중일 거예요. 4시면 끝나요."

Don't call me at three. I'll be in a meeting. I'll be done by four.
:::

::: check
안 보고 해 보기: 내일을 네 문장으로 말해 보세요. 정해 둔 약속, 마음먹은 일, 그때 하고 있을 일, 지금 막 정한 일이에요.

예를 들어 I'm having lunch with Sam tomorrow. I'm going to clean my room. At eight I'll be watching the game. Actually, I'll go to bed early.
:::
