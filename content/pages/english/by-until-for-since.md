---
{
  "title": "by, until, for, since: 기한과 길이",
  "titleEn": "By, Until, For, Since",
  "summary": "목요일까지 끝내기와 목요일까지 계속하기는 달라요. 기한, 계속, 길이, 시작점을 갈라요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["prepositions","time","deadline"],
  "links": [
    {"to":"english/at-on-in-time","kind":"builds_on","reason":"거기서는 어느 때인지를 짚었어요. 여기서는 언제까지, 얼마 동안, 언제부터처럼 시간의 길이를 재요."},
    {"to":"english/email-phrases","kind":"applies","reason":"Could you send it by Thursday?처럼 업무 메일의 기한은 거의 다 by로 써요. until로 쓰면 뜻이 달라지는 까닭을 여기서 봐요."},
    {"to":"english/describing-symptoms","kind":"applies","reason":"병원에서 가장 먼저 묻는 것이 언제부터예요. for three days와 since Monday를 고르는 일이 바로 나와요."}
  ],
  "sources": [
    {"title":"Until","url":"https://dictionary.cambridge.org/grammar/british-grammar/until","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"By","url":"https://dictionary.cambridge.org/grammar/british-grammar/by","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"For or since?","url":"https://dictionary.cambridge.org/grammar/british-grammar/for-or-since","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"During","url":"https://dictionary.cambridge.org/grammar/british-grammar/during","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

"보고서 목요일까지 보내 주세요."를 *Please send it until Thursday*라고 썼어요. 받는 사람은 갸우뚱해요. 목요일까지 **계속** 보내라는 말이거든요.

한국어 '까지'는 두 가지 일을 해요. 그때가 되기 전에 **한 번 끝내기**, 그리고 그때까지 **쭉 이어 가기**. 영어는 이 둘을 다른 낱말로 나눠요. 이 차이 하나로 약속이 어긋나기도 해요.

## 이름부터 알고 가요

- **by**: 늦어도 그때까지예요. 그 전 아무 때나 한 번 끝내면 돼요.
- **until (till)**: 그때까지 쭉이에요. 그때가 되면 멈춰요.
- **for**: 얼마 동안이에요. 뒤에 **길이**가 와요.
- **since**: 언제부터 지금까지예요. 뒤에 **시작점**이 와요.
- **deadline**: 마감이에요.

## 한 칸씩 따라가 봐요

월요일부터 금요일까지, 같은 한 주 위에 네 낱말을 하나씩 그려 볼게요.

::: sketch
```json
{"kind": "frames", "caption": "같은 한 주 위에 그린 네 낱말", "width": 480, "height": 292, "frames": [{"title": "by: 늦어도 목요일", "note": "월, 화, 수, 목 **아무 때나 한 번** 보내면 돼요. 그래서 점이에요.", "add": [{"id": "axis", "type": "line", "x": 24, "y": 130, "x2": 456, "y2": 130, "tone": "gray"}, {"id": "tick0", "type": "line", "x": 62, "y": 122, "x2": 62, "y2": 138, "tone": "gray"}, {"id": "day0", "type": "text", "x": 54, "y": 164, "label": "월", "tone": "ink", "size": 16}, {"id": "tick1", "type": "line", "x": 151, "y": 122, "x2": 151, "y2": 138, "tone": "gray"}, {"id": "day1", "type": "text", "x": 143, "y": 164, "label": "화", "tone": "ink", "size": 16}, {"id": "tick2", "type": "line", "x": 240, "y": 122, "x2": 240, "y2": 138, "tone": "gray"}, {"id": "day2", "type": "text", "x": 232, "y": 164, "label": "수", "tone": "ink", "size": 16}, {"id": "tick3", "type": "line", "x": 329, "y": 122, "x2": 329, "y2": 138, "tone": "gray"}, {"id": "day3", "type": "text", "x": 321, "y": 164, "label": "목", "tone": "ink", "size": 16}, {"id": "tick4", "type": "line", "x": 418, "y": 122, "x2": 418, "y2": 138, "tone": "gray"}, {"id": "day4", "type": "text", "x": 410, "y": 164, "label": "금", "tone": "ink", "size": 16}, {"id": "dot", "type": "circle", "x": 329, "y": 130, "r": 11, "tone": "red", "fill": "solid"}, {"id": "maybe1", "type": "circle", "x": 151, "y": 130, "r": 7, "tone": "gray"}, {"id": "maybe2", "type": "circle", "x": 240, "y": 130, "r": 7, "tone": "gray"}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "by Thursday", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "Send it by Thursday.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 24, "y": 274, "label": "목요일까지 (한 번) 보내 주세요.", "tone": "ink", "size": 17}], "guess": {"ask": "목요일까지 계속 여기 있어요. I'm here ___ Thursday.", "choices": ["by", "until", "since"], "answer": ["until"]}}, {"title": "until: 목요일까지 쭉", "note": "목요일까지 **계속** 여기 있어요. 선이 목요일에서 멈춰요.", "remove": ["dot", "maybe1", "maybe2"], "add": [{"id": "bar", "type": "line", "x": 62, "y": 100, "x2": 329, "y2": 100, "tone": "red", "width": 5}, {"id": "stop", "type": "circle", "x": 329, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "until Thursday", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "I'm here until Thursday.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 24, "y": 274, "label": "목요일까지 (쭉) 여기 있어요.", "tone": "ink", "size": 17}], "guess": {"ask": "사흘 '동안' 있을 거예요. I'll stay ___ three days.", "choices": ["for", "since", "by"], "answer": ["for"]}}, {"title": "for: 사흘 동안", "note": "**얼마나** 긴지만 말해요. 어느 요일인지는 몰라도 돼요.", "remove": ["stop"], "add": [{"id": "bar", "type": "line", "x": 62, "y": 100, "x2": 329, "y2": 100, "tone": "red", "width": 5}, {"id": "e1", "type": "line", "x": 62, "y": 88, "x2": 62, "y2": 112, "tone": "red"}, {"id": "e2", "type": "line", "x": 329, "y": 88, "x2": 329, "y2": 112, "tone": "red"}, {"id": "len", "type": "text", "x": 155, "y": 84, "label": "사흘", "tone": "red", "size": 17}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "for three days", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "I'll stay for three days.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 24, "y": 274, "label": "사흘 동안 있을 거예요.", "tone": "ink", "size": 17}], "guess": {"ask": "월요일부터 지금까지요. I've been here ___ Monday.", "choices": ["for", "until", "since"], "answer": ["since"]}}, {"title": "since: 월요일부터 지금까지", "note": "**시작점**을 짚고, 선은 지금까지 와요. have와 함께 다녀요.", "remove": ["e1", "e2", "len"], "add": [{"id": "now", "type": "line", "x": 240, "y": 50, "x2": 240, "y2": 122, "tone": "yellow", "dash": true}, {"id": "nowt", "type": "text", "x": 224, "y": 44, "label": "지금", "tone": "yellow", "size": 16}, {"id": "start", "type": "circle", "x": 62, "y": 100, "r": 9, "tone": "red", "fill": "solid"}, {"id": "bar", "type": "line", "x": 62, "y": 100, "x2": 240, "y2": 100, "tone": "red", "width": 5}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "since Monday", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "I've been here since Monday.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 24, "y": 274, "label": "월요일부터 (지금까지) 있었어요.", "tone": "ink", "size": 17}]}, {"title": "나란히 보기", "note": "**한 번 끝나면** by, **이어지면** 나머지 셋이에요.", "remove": ["now", "nowt", "start", "bar", "say", "kor"], "add": [{"id": "dot", "type": "circle", "x": 329, "y": 110, "r": 8, "tone": "red", "fill": "solid"}, {"id": "t1", "type": "text", "x": 343, "y": 104, "label": "by", "tone": "red", "size": 16}, {"id": "u", "type": "line", "x": 62, "y": 88, "x2": 329, "y2": 88, "tone": "blue", "width": 4}, {"id": "t2", "type": "text", "x": 343, "y": 82, "label": "until", "tone": "blue", "size": 16}, {"id": "f", "type": "line", "x": 62, "y": 62, "x2": 329, "y2": 62, "tone": "ink", "width": 4}, {"id": "t3", "type": "text", "x": 343, "y": 60, "label": "for", "tone": "ink", "size": 16}, {"id": "s", "type": "line", "x": 62, "y": 38, "x2": 240, "y2": 38, "tone": "yellow", "width": 4}, {"id": "t4", "type": "text", "x": 254, "y": 38, "label": "since", "tone": "yellow", "size": 16}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "점이에요, 선이에요?", "tone": "ink", "size": 22}]}]}
```
:::

by는 **점 하나**, until과 for와 since는 **이어진 선**이에요. 말하기 전에 물어보면 돼요. "한 번 하면 끝나나요, 계속 이어지나요?"

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **deadline** 마감 | **데**들라인 [ˈdɛdˌlaɪn] | The deadline is Thursday. (마감은 목요일이에요.) |
| **until** …까지 쭉 | 언**틸** [ənˈtɪl] | Wait here until six. (6시까지 여기서 기다려요.) |
| **since** …부터 | **신**스 [sɪns] | I've been here since noon. (정오부터 여기 있었어요.) |
| **during** … 중에 | **두**링 [ˈdʊrɪŋ] | No phones during the movie. (영화 중에는 휴대폰 안 돼요.) |
| **within** … 안에 | 위**딘** [wɪˈðɪn] | Reply within a day. (하루 안에 답하세요.) |
| **finish** 끝내다 | **피**니시 [ˈfɪnɪʃ] | I'll finish it by five. (5시까지 끝낼게요.) |
| **for a while** 한동안 | 포러**와**일 | I haven't slept well for a while. (한동안 잠을 잘 못 잤어요.) |
| **by the end of** …이 끝날 때까지 | 바이디**엔**더브 | It's due by the end of the week. (이번 주 안에 내야 해요.) |

## 골라 쓰는 표현

### by: 늦어도 그때까지

| 하고 싶은 말 | 이렇게 말해요 | 이런 상황이에요 |
|---|---|---|
| 목요일까지 보내 주세요 | Could you send it by Thursday? | 수요일에 보내도 돼요 |
| 5시까지 갈게요 | I'll be there by five. | 5시보다 일찍 올 수도 있어요 |
| 오늘 안으로요 | by the end of the day | 메일에서는 by EOD라고도 써요 |
| 제가 도착했을 때는 이미 | By the time I got there, it was over. | 그때는 벌써 끝나 있었어요 |

### until: 그때까지 쭉

| 하고 싶은 말 | 이렇게 말해요 | 이런 상황이에요 |
|---|---|---|
| 9시까지 열어요 | We're open until nine. | 가게가 9시까지 열려 있어요 |
| 목요일까지 휴가예요 | I'm off until Thursday. | 목요일에 나오는지 헷갈려요. "I'm back on Thursday"를 붙여요 |
| 6시까지는 안 돼요 | I'm not free until six. | not … until은 '6시가 돼야'예요 |
| 비가 그칠 때까지 기다려요 | Let's wait until the rain stops. | until 뒤에는 will을 쓰지 않아요 |

### for와 since: 얼마나, 언제부터

| 하고 싶은 말 | 이렇게 말해요 | 이런 상황이에요 |
|---|---|---|
| 사흘 됐어요 | I've had a cough for three days. | 길이가 와요 |
| 월요일부터요 | I've had it since Monday. | 시작점이 와요 |
| 여기 산 지 5년 됐어요 | I've lived here for five years. | 지금도 살아요 |
| 예전에 5년 살았어요 | I lived there for five years. | 지금은 아니에요. have가 없어요 |
| 어릴 때부터요 | since I was a kid | 문장이 와도 돼요 |
| 오랜만이에요 | It's been a while. / I haven't seen you for ages. | 만나자마자 하는 말이에요 |

### 헷갈리는 이웃들

| 하고 싶은 말 | 이렇게 말해요 | 이런 상황이에요 |
|---|---|---|
| 회의 중에 | during the meeting | 이름이 와요. '무엇' 하는 동안이에요 |
| 제가 회의하는 동안 | while I was in the meeting | 문장이 와요 |
| 두 시간 안에 | within two hours | 두 시간을 넘기지 않아요 |
| 월요일부터 금요일까지 | Monday through Friday / from Monday to Friday | through는 미국 말이고, 금요일도 꼭 들어가요 |
| 최대 10명까지 | up to ten people | 시간이 아니라 수의 '까지'예요 |
| 여기까지 할게요 | Let's stop here. | '까지'라고 늘 by나 until은 아니에요 |

## 네이티브 팁

- **마감은 by보다 due로도 말해요.** "It's due Thursday"는 '목요일이 마감이에요'예요. "When is it due?"가 가장 짧은 질문이에요.
- **"for"는 말할 때 빠지기도 해요.** "I've lived here five years." 부정문에서는 빼지 않아요. "I haven't slept for days."
- **"since forever"처럼 부풀려 말해요.** '아주 옛날부터'예요. 친구 사이의 장난스러운 말이에요.

## 이럴 땐 조심해요

- ***until Thursday까지 보내 주세요*를 조심해요.** send, finish, arrive처럼 한 번에 끝나는 일에는 by예요. stay, wait, work처럼 이어지는 일에는 until이에요.
- ***since three days*가 아니에요.** 길이에는 for예요. since는 Monday, 2024, last week처럼 짚을 수 있는 때와 가요.
- ***during three days*도 아니에요.** 얼마나 길었는지는 for three days, 무엇을 하는 동안인지는 during the trip이에요.
- **"until Thursday"에 목요일이 들어가는지는 사람마다 달라요.** 중요한 일이면 "through Thursday"나 "I'm back on Friday, January 8"처럼 분명히 써요.

::: edge
마감에는 때만 쓰지 말고 **시각과 시간대**까지 적어요. "by Thursday"를 목요일 아침으로 읽는 사람도, 목요일 밤으로 읽는 사람도 있어요. "by Thursday, 6 p.m. Seoul time"이면 다툴 일이 없어요.
:::

## 스스로 확인해 봐요

영어를 가리고, 먼저 점인지 선인지 말해 보세요.

::: check
"금요일까지 답 주세요." / "금요일까지 부산에 있어요."

앞은 점이에요. Please let me know by Friday. 뒤는 선이에요. I'm in Busan until Friday.
:::

::: check
의사가 언제부터 아팠는지 물어요. 어제부터, 이틀째예요.

It started yesterday. I've had it for two days. / I've had it since yesterday. 길이는 for, 시작점은 since예요.
:::

::: check
"회의 중에 전화가 왔어요."를 during과 while로 하나씩 말해 보세요.

My phone rang during the meeting. / My phone rang while I was in the meeting. 뒤에 이름이 오는지 문장이 오는지만 달라요.
:::

::: check
안 보고 해 보기: 나에 대해 네 문장을 말해 보세요. by, until, for, since를 한 번씩 써요.

예를 들어 I have to finish this by Friday. I work until six. I've lived here for three years. I've been learning English since last month.
:::
