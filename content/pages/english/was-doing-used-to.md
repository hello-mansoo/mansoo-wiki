---
{
  "title": "하고 있었어요, 하곤 했어요, 했었어요",
  "titleEn": "Was Doing, Used To, Had Done",
  "summary": "모두 지난 일인데 영어는 달라요. was -ing, was about to, had done, used to를 갈라요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["tenses","past","used-to"],
  "links": [
    {"to":"english/tense-map","kind":"builds_on","reason":"지도에서 본 '지난 일' 칸 하나를 크게 펼친 거예요. 점과 선이 겹칠 때 무엇이 무엇인지 여기서 자세히 봐요."},
    {"to":"english/did-or-have-done","kind":"contrasts","reason":"have done은 지금에 닿지만 had done은 지난 어느 때에 닿아요. 화살이 닿는 곳만 다른 같은 그림이에요."},
    {"to":"english/drama-english","kind":"applies","reason":"I was going to tell you, I should have told you. 드라마의 변명과 후회가 모두 이 문서의 꼴로 나와요."}
  ],
  "sources": [
    {"title":"Past continuous or past simple?","url":"https://dictionary.cambridge.org/grammar/british-grammar/past-continuous-or-past-simple","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Used to","url":"https://dictionary.cambridge.org/grammar/british-grammar/used-to","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Past perfect simple (I had worked)","url":"https://dictionary.cambridge.org/grammar/british-grammar/past-perfect-simple-i-had-worked","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Future","url":"https://dictionary.cambridge.org/grammar/british-grammar/future","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

"전화했을 때 샤워하고 있었어요." "예전엔 매주 갔어요." "가 보니 이미 시작했더라고요." 셋 다 지난 일이에요. 모두 과거형으로만 말하면 *I took a shower when you called*가 되는데, 이건 **전화를 받고 나서** 샤워를 했다는 말이에요.

지난 일 안에서도 한창이었는지, 버릇이었는지, 더 앞의 일인지가 있어요. 그 차이를 영어는 동사 앞에 붙는 말로 보여 줘요.

## 이름부터 알고 가요

- **과거진행(past continuous)**: was/were + -ing. 그때 **한창**이었어요.
- **was about to**: **막** 하려던 참이었어요.
- **과거완료(past perfect)**: had + 셋째 꼴. 지난 일보다 **더 앞**의 일이에요.
- **used to**: 예전엔 그랬고 **지금은 아니에요**.
- **was going to**: 하려고 했어요. 대개 못 했다는 말이 뒤따라요.

## 한 칸씩 따라가 봐요

'지금'에서 왼쪽만 봐요. 지난 일 안에서 어디에 서는지를 바꿔 볼게요.

::: sketch
```json
{"kind": "frames", "caption": "지난 일 안에서 갈라지는 다섯 말", "width": 480, "height": 278, "frames": [{"title": "하고 있었어요", "note": "긴 일(샤워)은 **선**, 끼어든 일(전화)은 **점**이에요.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "지금", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "지난 일", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "앞일", "tone": "gray", "size": 15}, {"id": "b1", "type": "line", "x": 110, "y": 104, "x2": 230, "y2": 104, "tone": "red", "width": 6}, {"id": "o2", "type": "text", "x": 125.0, "y": 88, "label": "샤워", "tone": "red", "size": 15}, {"id": "d3", "type": "circle", "x": 180, "y": 126, "r": 10, "tone": "blue", "fill": "solid"}, {"id": "u4", "type": "text", "x": 165.0, "y": 154, "label": "전화", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "was taking", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I was taking a shower when you called.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "전화했을 때 샤워하고 있었어요.", "tone": "ink", "size": 17}], "guess": {"ask": "'막 나가려던 참이었어요.' I was just ___ leave.", "choices": ["about to", "used to", "have to"], "answer": ["about to"]}}, {"title": "막 하려던 참", "note": "그때 서서 앞을 봐요. 나가는 일은 **아직** 안 일어났어요.", "remove": ["b1", "o2", "d3", "u4"], "add": [{"id": "f5", "type": "line", "x": 180, "y": 74, "x2": 180, "y2": 126, "tone": "blue", "dash": true}, {"id": "u6", "type": "text", "x": 155.0, "y": 154, "label": "전화", "tone": "blue", "size": 15}, {"id": "r7", "type": "circle", "x": 222, "y": 126, "r": 9, "tone": "red"}, {"id": "o8", "type": "text", "x": 203.5, "y": 88, "label": "나가기", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "was about to", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I was just about to leave.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "막 나가려던 참이었어요.", "tone": "ink", "size": 17}], "guess": {"ask": "극장에 도착하니 영화는 이미… The movie ___ started.", "choices": ["has", "had", "was"], "answer": ["had"]}}, {"title": "더 앞의 일", "note": "점 둘 다 지난 일이에요. **더 앞의 것**이 had를 받아요.", "remove": ["f5", "u6", "r7", "o8"], "add": [{"id": "d9", "type": "circle", "x": 100, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u10", "type": "text", "x": 85.0, "y": 154, "label": "시작", "tone": "ink", "size": 15}, {"id": "d11", "type": "circle", "x": 210, "y": 126, "r": 10, "tone": "blue", "fill": "solid"}, {"id": "u12", "type": "text", "x": 199.0, "y": 154, "label": "도착", "tone": "blue", "size": 15}, {"id": "a13", "type": "arrow", "x": 112, "y": 104, "x2": 198, "y2": 104, "tone": "red"}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "had started", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "The movie had already started.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "(가 보니) 영화가 이미 시작했어요.", "tone": "ink", "size": 17}], "guess": {"ask": "예전엔 매주 갔는데 지금은 안 가요. I ___ go every week.", "choices": ["use", "used to", "am used to"], "answer": ["used to"]}}, {"title": "예전엔 그랬어요", "note": "점이 여러 번 찍히다가 **멈췄어요**. 지금은 안 가요.", "remove": ["d9", "u10", "d11", "u12", "a13"], "add": [{"id": "d14", "type": "circle", "x": 50, "y": 126, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d15", "type": "circle", "x": 85, "y": 126, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d16", "type": "circle", "x": 120, "y": 126, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d17", "type": "circle", "x": 155, "y": 126, "r": 7, "tone": "red", "fill": "solid"}, {"id": "d18", "type": "circle", "x": 190, "y": 126, "r": 7, "tone": "red", "fill": "solid"}, {"id": "o19", "type": "text", "x": 105.0, "y": 102, "label": "매주", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "used to go", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I used to go every week.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "예전엔 매주 갔어요.", "tone": "ink", "size": 17}], "guess": {"ask": "거기서 5년 살았고 지금은 아니에요. I ___ there for five years.", "choices": ["used to live", "lived", "have lived"], "answer": ["lived"]}}, {"title": "얼마 동안 그랬어요", "note": "**길이**를 말하고 끝난 일이면 그냥 과거예요.", "remove": ["d14", "d15", "d16", "d17", "d18", "o19"], "add": [{"id": "b20", "type": "line", "x": 70, "y": 104, "x2": 210, "y2": 104, "tone": "red", "width": 6}, {"id": "t21", "type": "line", "x": 70, "y": 94, "x2": 70, "y2": 114, "tone": "red"}, {"id": "t22", "type": "line", "x": 210, "y": 94, "x2": 210, "y2": 114, "tone": "red"}, {"id": "o23", "type": "text", "x": 128.525, "y": 88, "label": "5년", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "lived", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I lived there for five years.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "거기서 5년 살았어요. (지금은 아니에요)", "tone": "ink", "size": 17}]}]}
```
:::

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **while** …하는 동안 | **와**일 [waɪl] | I fell asleep while I was reading. (책을 읽다가 잠들었어요.) |
| **suddenly** 갑자기 | **서**든리 [ˈsʌdənli] | Suddenly the lights went out. (갑자기 불이 나갔어요.) |
| **asleep** 잠든 | 어슬**립** [əˈslip] | I was asleep when you called. (전화했을 때 자고 있었어요.) |
| **childhood** 어린 시절 | **차**일드후드 [ˈtʃaɪldˌhʊd] | I had a happy childhood. (어린 시절이 행복했어요.) |
| **realize** 깨닫다 | **리**얼라이즈 [ˈriəˌlaɪz] | I didn't realize it was so late. (이렇게 늦은 줄 몰랐어요.) |
| **used to** 예전엔 …했다 | **유**스터 | I used to live here. (예전에 여기 살았어요.) |
| **about to** 막 …하려는 | 어**바**우터 | I was about to leave. (막 나가려던 참이었어요.) |
| **by then** 그때는 이미 | 바이**덴** | By then, it was too late. (그때는 이미 늦었어요.) |

## 골라 쓰는 표현

### …하고 있었어요: was -ing

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 전화했을 때 자고 있었어요 | I was sleeping when you called. | 긴 일은 -ing, 끼어든 일은 과거형 |
| 어젯밤 9시에 뭐 하고 있었어요? | What were you doing at nine last night? | 드라마 속 형사의 질문이에요 |
| 요리하는 동안 음악을 들었어요 | I listened to music while I was cooking. | while 뒤에 긴 일이 와요 |
| 마침 네 생각 하고 있었어 | I was just thinking about you. | 전화를 받으며 하는 말이에요 |

### 예전엔 그랬어요: used to

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 예전엔 매일 뛰었어요 | I used to run every day. | 이제는 안 뛰어요 |
| 여기 빵집이 있었어요 | There used to be a bakery here. | 없어진 가게를 말할 때 딱이에요 |
| 예전엔 커피를 안 마셨어요 | I didn't use to drink coffee. | did가 있으니 use예요 |
| 어릴 때 우리 친했어요 | We used to be close when we were kids. | 지금은 조금 멀어졌어요 |

### 그 전에 이미: had done

| 하고 싶은 말 | 이렇게 말해요 | 무엇이 더 앞이에요? |
|---|---|---|
| 도착하니 다들 갔더라고요 | Everyone had left when I got there. | 떠난 일이 먼저예요 |
| 문을 안 잠갔다는 걸 알았어요 | I realized I hadn't locked the door. | 안 잠근 일이 먼저예요 |
| 그 전엔 비행기를 못 타 봤어요 | I had never been on a plane before that. | 그때까지의 경험이에요 |

### 하려고 했는데

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 전화하려고 했는데 잠들었어요 | I was going to call you, but I fell asleep. | 마음은 있었어요 |
| 막 전화하려던 참이었어요 | I was just about to call you! | 1분 뒤면 했을 일이에요 |
| 전화할 걸 그랬어요 | I should have called. | 안 해서 아쉬워요 |
| 6시에 오기로 했잖아요 | You were [supposed to](/wiki/english/supposed-to) be here at six. | 약속이 있었는데 어긋났어요 |

## 네이티브 팁

- **before, after가 있으면 had를 자주 빼요.** "I locked the door before I left." 순서가 이미 보이거든요. had는 순서가 헷갈릴 때 꺼내면 돼요.
- **"I was wondering if …"는 지난 일이 아니에요.** 지금 하는 부탁을 was로 한 발 물러서서 부드럽게 말하는 거예요.
- **used to는 '유스터'로 붙어요.** 쓸 때 *use to*로 잘못 적기 쉬운 까닭이에요. didn't 뒤에서만 use to예요.

## 이럴 땐 조심해요

- **used to와 be used to는 달라요.** "I used to drive"는 예전엔 운전했다, "I'm used to driving"은 운전에 익숙하다예요.
- **얼마 동안인지 말하면 그냥 과거예요.** "거기서 5년 살았어요"는 "I lived there for five years"예요.
- ***I was knowing*이 아니에요.** know, want, like는 "I knew", "I wanted"예요.
- **순서대로 말하면 had가 필요 없어요.** "I got home, ate, and went to bed." 앞일을 되돌아갈 때만 had예요.

::: edge
had를 쓰려면 기준이 되는 **'그때'**가 있어야 해요. 앞뒤 이야기 없이 "I had eaten"만 말하면 듣는 사람은 '언제까지?' 하고 기다려요.
:::

## 스스로 확인해 봐요

영어를 가리고, 점인지 선인지, 어느 쪽이 먼저인지 말해 보세요.

::: check
"비가 오기 시작했을 때 걷고 있었어요."

걷기는 선, 비는 점이에요. I was walking when it started to rain.
:::

::: check
"예전엔 여기 서점이 있었는데 지금은 카페예요."

There used to be a bookstore here. It's a cafe now.
:::

::: check
"역에 도착했을 때 기차는 이미 떠났어요."와 "역에 도착했을 때 기차가 떠났어요."는 어떻게 다를까요?

앞은 떠난 일이 먼저예요. When I got to the station, the train had already left. 뒤는 도착하자 떠났어요. When I got to the station, the train left.
:::

::: check
안 보고 해 보기: 어린 시절 이야기를 네 문장으로 해 보세요. used to, was -ing, had, was going to를 한 번씩 써요.

예를 들어 I used to play soccer after school. One day I was playing when it started to snow. I had never seen so much snow. I was going to go home, but I stayed.
:::
