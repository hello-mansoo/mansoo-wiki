---
{
  "title": "뉴스에서 자주 나오는 표현",
  "titleEn": "News English",
  "summary": "속보, 소식통, 급등과 급락, 휴전까지. 제목 읽는 법과 얼마나 확실한 말인지 듣는 법이에요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["news","headlines","listening","economy"],
  "links": [
    {"to":"english/about-and-regarding","kind":"related","reason":"According to가 주제가 아니라 출처를 밝히는 말이라는 점이 뉴스에서 가장 중요해져요. 누가 한 말인지가 곧 믿을 만한 정도예요."},
    {"to":"english/numbers-and-versions","kind":"builds_on","reason":"뉴스에는 million, billion, percent가 쉴 새 없이 나와요. 큰 수를 바로 읽을 수 있어야 문장이 따라와요."}
  ],
  "sources": [
    {"title":"Newspaper headlines","url":"https://dictionary.cambridge.org/grammar/british-grammar/newspaper-headlines","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"breaking news","url":"https://dictionary.cambridge.org/dictionary/english/breaking-news","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"allegedly","url":"https://dictionary.cambridge.org/dictionary/english/allegedly","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"surge","url":"https://dictionary.cambridge.org/dictionary/english/surge","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"crack down","url":"https://dictionary.cambridge.org/dictionary/english/crack-down","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

*Storm leaves 10,000 without power, officials say*. 아는 낱말뿐인데 한 번에 안 읽혀요. 제목은 말할 때와 **문법이 달라서**예요. 지난 일을 현재로 쓰고, 작은 말은 빼요.

그리고 뉴스에는 숨은 신호가 하나 더 있어요. say, reportedly, allegedly 같은 말은 **얼마나 확인된 이야기인지**를 알려 줘요. 이 신호를 읽을 줄 알면 소문을 사실로 받아들이지 않아요.

## 이름부터 알고 가요

- **headline**: 기사 제목이에요.
- **breaking news**: 속보예요. 지금 막 들어온 이야기라 바뀔 수 있어요.
- **source**: 소식통이에요. 이름을 밝히지 않은 사람일 때가 많아요.
- **official / spokesperson**: 당국자 / 대변인이에요.
- **allegedly**: 주장에 따르면이에요. 아직 증명되지 않은 잘못을 말할 때 써요.

## 한 칸씩 따라가 봐요

지어낸 정전 사고 하나를 하루 동안 따라가요. 같은 사건인데 **확실한 정도**가 달라져요.

::: sketch
```json
{"kind": "frames", "caption": "정전 뉴스의 하루: 얼마나 확실한 말일까요", "width": 480, "height": 272, "frames": [{"title": "속보가 떴어요", "note": "**hit**은 재난이 '덮치다'예요. has hit이라 방금 일어났어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "속보", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "추측", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "숫자", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "확인", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Breaking news: a major power", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "outage has hit the city.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "속보입니다. 큰 정전이 도시를 덮쳤어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "얼마나 믿을까요", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "일어난 일은 사실이에요. 까닭은 몰라요.", "tone": "ink", "size": 17}], "guess": {"ask": "원인은 아직 확인되지 않았어요. 어떤 말로 시작할까요?", "choices": ["Sources say ...", "It is certain that ...", "The end."], "answer": ["Sources say ..."]}}, {"title": "소식통의 말", "note": "**sources say**와 **may**가 겹쳤어요. 아주 약한 말이에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "속보", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "추측", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "숫자", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "확인", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Sources say a storm", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "may be to blame.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "소식통은 폭풍 때문일 수 있다고 해요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "얼마나 믿을까요", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "이름 없는 사람의 말이에요. 기다려요.", "tone": "ink", "size": 17}]}, {"title": "아직 모른다는 말", "note": "**confirm**이 부정이면 아직 사실이 아니에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "속보", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "추측", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "숫자", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "확인", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Officials have not confirmed", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "the cause.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "당국은 원인을 확인하지 않았어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "얼마나 믿을까요", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "모른다고 밝힌 솔직한 신호예요.", "tone": "ink", "size": 17}]}, {"title": "피해 숫자", "note": "**police say**가 문장 끝에 붙어 출처를 밝혀요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "속보", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "추측", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "숫자", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "확인", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "About 10,000 homes are", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "without power, police say.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "경찰에 따르면 1만 가구쯤이 정전이에요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "얼마나 믿을까요", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "말한 곳이 있어요. 숫자는 바뀔 수 있어요.", "tone": "ink", "size": 17}], "guess": {"ask": "시가 원인을 공식으로 밝혔어요. 어떤 말이 나올까요?", "choices": ["may be", "has confirmed", "allegedly"], "answer": ["has confirmed"]}}, {"title": "공식 확인", "note": "**has confirmed**가 나오면 가장 단단해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "속보", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "추측", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "숫자", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "확인", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "The city has confirmed that", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "a storm damaged two lines.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "시는 폭풍으로 전선 둘이 상했다고 확인했어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "얼마나 믿을까요", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "이제 원인까지 사실로 받아들여요.", "tone": "ink", "size": 17}]}, {"title": "앞으로", "note": "**be expected to**는 '…할 것으로 보여요'예요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "속보", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "추측", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "숫자", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "확인", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Power is expected to return", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "by midnight.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "자정까지 복구될 것으로 보여요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "얼마나 믿을까요", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "예상이에요. 약속은 아니에요.", "tone": "ink", "size": 17}]}]}
```
:::

처음 두 칸의 원인이 나중에 바뀔 수도 있었어요. 속보에서는 **무엇이 일어났는지**만 믿고, **왜**는 발표가 나올 때까지 기다려요.

## 제목 읽는 법

| 제목에서 | 진짜 뜻 | 규칙 |
|---|---|---|
| Storm hits coast | A storm **hit** the coast. | 지난 일도 현재로 써요 |
| President to visit Seoul | The president **is going to** visit Seoul. | to는 앞으로 할 일이에요 |
| Two injured in crash | Two people **were** injured in **a** crash. | be와 a, the를 빼요 |
| Shares fall as rates rise | Shares fell **because** rates rose. | as는 '…하면서, …하자'예요 |
| PM, mayor meet | The PM **and** the mayor met. | 쉼표가 and예요 |

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **breaking** (news와) 속보 | 브**레**이킹 [ˈbreɪkɪŋ] | We have breaking news. (속보가 들어왔어요.) |
| **allegedly** 주장에 따르면 | 얼**레**지들리 [əˈlɛdʒədli] | He allegedly lied. (거짓말한 혐의를 받아요.) |
| **official** 당국자, 공식의 | 어**피**셜 [əˈfɪʃəl] | It's not official yet. (아직 공식은 아니에요.) |
| **economy** 경제 | 이**카**너미 [ɪˈkɑnəmi] | The economy is slowing. (경제가 느려지고 있어요.) |
| **surge** 급등(하다) | **서**지 [sɝdʒ] | Prices surged overnight. (하룻밤 새 값이 뛰었어요.) |
| **unprecedented** 전례 없는 | 언**프레**서덴티드 [ənˈprɛsɪˌdɛntɪd] | It was an unprecedented storm. (전례 없는 폭풍이었어요.) |
| **spokesperson** 대변인 | 스**폭**스퍼슨 [ˈspoʊkspərsən] | The spokesperson said no. (대변인은 아니라고 했어요.) |
| **according to** …에 따르면 | 어**코**딩터 | According to police, it's safe. (경찰에 따르면 안전해요.) |

## 골라 쓰는 표현

### 누가, 얼마나 확실하게

| 표현 | 뜻 | 얼마나 확실해요? |
|---|---|---|
| Police have confirmed that … | 경찰이 확인했어요 | 가장 단단해요 |
| According to officials, … | 당국자에 따르면 | 말한 사람이 있어요 |
| Sources say … / reportedly | 소식통에 따르면 / 전해지기로는 | 아직 확인되지 않았어요 |
| He allegedly stole the car. | 훔쳤다는 혐의를 받아요 | 재판이 끝나지 않았어요 |
| It remains unclear why … | 까닭은 아직 몰라요 | 모른다고 밝힌 거예요 |
| The company declined to comment. | 회사는 답하지 않았어요 | 부인한 것은 아니에요 |

### 경제

| 표현 | 뜻 | 문장에서는 |
|---|---|---|
| surge / soar | 급등하다 | Oil prices surged on Thursday. |
| plunge / tumble | 급락하다 | Shares plunged 12 percent. |
| edge up / dip | 조금 오르다 / 살짝 내리다 | The won edged up against the dollar. |
| hit a record high | 사상 최고를 찍다 | The index hit a record high. |
| raise / cut rates | 금리를 올리다 / 내리다 | The central bank cut rates by a quarter point. |
| beat expectations | 예상보다 좋다 | Profits beat expectations. |
| lay off | 해고하다 | The company is laying off 300 workers. |

### 정치와 세계

| 표현 | 뜻 | 문장에서는 |
|---|---|---|
| lawmakers | 국회의원들 | Lawmakers passed the bill. |
| call for | 요구하다, 촉구하다 | Protesters are calling for change. |
| crack down on | 단속하다 | Police are cracking down on drunk driving. |
| impose sanctions | 제재를 가하다 | The UN imposed new sanctions. |
| agree to a ceasefire | 휴전에 합의하다 | The two sides agreed to a ceasefire. |
| amid | …한 가운데 | Talks continue amid rising tensions. |
| step down | 물러나다 | The minister stepped down on Monday. |

### 사건, 날씨, 기술

| 표현 | 뜻 | 문장에서는 |
|---|---|---|
| be evacuated | 대피하다 | Thousands were evacuated. |
| the death toll | 사망자 수 | The death toll has risen to 12. |
| be charged with | …로 기소되다 | She was charged with fraud. |
| be sentenced to | …형을 받다 | He was sentenced to three years in prison. |
| be expected to | …할 것으로 보이다 | Heavy rain is expected to continue. |
| roll out | (차례로) 내놓다 | The app is rolling out a new feature. |
| a data breach | 정보 유출 | The breach affected 2 million users. |

## 네이티브 팁

- **뉴스 이야기는 "Did you hear about …?"으로 꺼내요.** surge나 amid를 대화에서 쓰면 딱딱해요. "Gas prices went way up"처럼 풀어요.
- **"unprecedented"는 뉴스가 아주 좋아하는 말이에요.** '지금까지 없던'이에요. 일상에서는 "I've never seen anything like it"이라고 해요.
- **진행자의 말은 틀이 있어요.** "We're getting reports of …", "Let's go live to …", "Stay with us." 이 틀을 알면 다음에 올 것을 짐작할 수 있어요.

## 이럴 땐 조심해요

- **제목의 문법으로 말하지 않아요.** *I to visit Busan*은 말이 안 돼요. "I'm going to visit Busan"이에요.
- **"percent"와 "percentage point"는 달라요.** 금리가 2%에서 3%가 되면 1 percentage point 오른 거고, 비율로는 50 percent 오른 거예요.
- **"charged"는 유죄가 아니에요.** 재판에 넘겨졌다는 뜻이에요. 유죄 판결은 "convicted"예요.

::: edge
충격적인 제목일수록 본문의 **두 번째 문장**까지 읽어요. "may", "could", "sources say"가 거기 숨어 있어요. 같은 이야기를 이름 있는 곳 두 군데에서 확인하기 전에는 퍼 나르지 않아요.
:::

## 스스로 확인해 봐요

::: check
제목 *Mayor to step down after vote*를 보통 문장으로 풀어 보세요.

The mayor is going to step down after the vote. to는 앞으로 할 일이고, the가 빠져 있었어요.
:::

::: check
"He allegedly broke into the store"는 그가 했다는 말인가요?

아니에요. 했다는 **주장**이 있다는 말이에요. 아직 증명되지 않았어요.
:::

::: check
"주가가 급락했고, 까닭은 아직 분명하지 않아요."

Shares plunged. It remains unclear why. 대화라면 Stocks dropped a lot, and nobody knows why.
:::

::: check
안 보고 해 보기: 오늘 있었던 일을 뉴스 제목 하나로 써 보세요. 그다음 친구에게 하듯 다시 말해 보세요.

예를 들어 Local man burns toast, orders pizza. / I burned my toast, so I ordered pizza. 두 말투의 차이가 바로 보여요.
:::
