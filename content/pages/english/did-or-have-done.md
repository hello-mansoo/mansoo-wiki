---
{
  "title": "했어요: did일까, have done일까",
  "titleEn": "Did or Have Done?",
  "summary": "잃어버린 건 월요일인데 왜 I've lost일까요? 때를 말하면 did, 지금을 말하면 have예요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["tenses","present-perfect","past"],
  "links": [
    {"to":"english/tense-map","kind":"builds_on","reason":"점, 선, 닿기의 세 모양을 먼저 보면, 여기서는 점(did)과 닿기(have done) 둘만 자세히 갈라 보면 돼요."},
    {"to":"english/describing-symptoms","kind":"applies","reason":"병원에서는 It started on Monday와 I've had it since Monday를 한 번에 말해요. did와 have가 나란히 나오는 자리예요."},
    {"to":"english/news-english","kind":"applies","reason":"뉴스는 has died처럼 have로 소식을 열고, 다음 문장부터 died on Saturday처럼 과거로 자세히 들어가요."}
  ],
  "sources": [
    {"title":"Past simple or present perfect?","url":"https://dictionary.cambridge.org/grammar/british-grammar/past-simple-or-present-perfect","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Present perfect simple (I have worked)","url":"https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-simple-i-have-worked","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Already, still or yet?","url":"https://dictionary.cambridge.org/grammar/british-grammar/already-still-or-yet","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

지갑을 잃어버렸어요. 분실물 센터에 가서 *I lost my wallet*이라고 할까요, *I've lost my wallet*이라고 할까요? 둘 다 '잃어버렸어요'예요. 그런데 뒤쪽은 **지금도 없으니 도와주세요**라는 말까지 담겨요.

가장 헷갈리는 건 이름이에요. 분명 지난 일인데 왜 **현재**완료일까요? 답은 have에 있어요. have는 과거가 아니라 현재예요. "지난 일을 **지금** 가지고 있다"는 말이에요.

## 이름부터 알고 가요

- **과거(past simple)**: 둘째 꼴 하나예요. lost, went, ate. 물을 때와 아니라고 할 때는 did를 써요.
- **현재완료(present perfect)**: **have/has + 셋째 꼴**이에요. have lost, has gone.
- **have와 has**: I, you, we, they는 have, he, she, it은 has예요.
- **줄인 꼴**: I've, she's, haven't, hasn't. 말할 때는 거의 이쪽이에요.
- **셋째 꼴(past participle)**: 규칙 동사는 -ed로 둘째와 같고, 자주 쓰는 동사는 따로예요. 아래 표에 모았어요.

## 처음엔 이렇게 생겼어요

오늘은 목요일이에요. 월요일에 지갑을 잃어버렸어요. 일어난 일은 이것 하나예요. 이제 **무엇을 말하고 싶은지**만 바꿔 가며 문장이 어떻게 달라지는지 볼게요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "지갑 하나로 보는 did와 have done", "width": 480, "height": 278, "frames": [{"title": "그날의 일", "note": "**월요일**이라는 때가 있어요. 지난 일을 있었던 대로 말해요.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "지금", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "지난 일", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "앞일", "tone": "gray", "size": 15}, {"id": "d1", "type": "circle", "x": 110, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u2", "type": "text", "x": 87.5, "y": 154, "label": "월요일", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "lost", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I lost my wallet on Monday.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "월요일에 지갑을 잃어버렸어요.", "tone": "ink", "size": 17}], "guess": {"ask": "분실물 센터예요. 지갑은 지금도 없어요. 뭐라고 할까요?", "choices": ["I've lost my wallet.", "I was losing my wallet.", "I lose my wallet."], "answer": ["I've lost my wallet."]}}, {"title": "지금도 없어요", "note": "같은 일인데 화살이 **지금**까지 와요. 그래서 찾고 있다는 말이에요.", "remove": ["d1", "u2"], "add": [{"id": "d3", "type": "circle", "x": 110, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u4", "type": "text", "x": 87.5, "y": 154, "label": "월요일", "tone": "gray", "size": 15}, {"id": "a5", "type": "arrow", "x": 122, "y": 104, "x2": 294, "y2": 104, "tone": "red"}, {"id": "o6", "type": "text", "x": 168.25, "y": 88, "label": "아직 없어요", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have lost", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've lost my wallet.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "지갑을 잃어버렸어요. (지금도 없어요)", "tone": "ink", "size": 17}], "guess": {"ask": "수요일에 찾았어요. I ___ it, but I found it.", "choices": ["lost", "have lost", "lose"], "answer": ["lost"]}}, {"title": "찾았어요", "note": "지금은 지갑이 있어요. 화살이 끊겼으니 **과거**로 돌아가요.", "remove": ["d3", "u4", "a5", "o6"], "add": [{"id": "d7", "type": "circle", "x": 110, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u8", "type": "text", "x": 87.5, "y": 154, "label": "월요일", "tone": "ink", "size": 15}, {"id": "d9", "type": "circle", "x": 210, "y": 126, "r": 10, "tone": "blue", "fill": "solid"}, {"id": "u10", "type": "text", "x": 187.5, "y": 154, "label": "수요일", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "lost, found", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I lost it, but I found it.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "잃어버렸는데 찾았어요.", "tone": "ink", "size": 17}], "guess": {"ask": "'잃어버린 적 있어요?' ___ you ever lost your wallet?", "choices": ["Did", "Have", "Were"], "answer": ["Have"]}}, {"title": "적이 있어요?", "note": "태어나서 **지금까지** 전체를 훑어요. 언제인지는 안 물어요.", "remove": ["d7", "u8", "d9", "u10"], "add": [{"id": "b11", "type": "line", "x": 40, "y": 104, "x2": 296, "y2": 104, "tone": "red", "width": 6}, {"id": "t12", "type": "line", "x": 40, "y": 94, "x2": 40, "y2": 114, "tone": "red"}, {"id": "o13", "type": "text", "x": 84.025, "y": 88, "label": "지금까지 한 번이라도?", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have … ever", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "Have you ever lost your wallet?", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "지갑 잃어버린 적 있어요?", "tone": "ink", "size": 17}], "guess": {"ask": "두 번 있어요. I ___ it twice.", "choices": ["lost ever", "'ve lost", "was lost"], "answer": ["'ve lost"]}}, {"title": "두 번이요", "note": "**몇 번**인지는 말해도 언제인지는 아직 말하지 않아요.", "remove": ["b11", "t12", "o13"], "add": [{"id": "b14", "type": "line", "x": 40, "y": 104, "x2": 296, "y2": 104, "tone": "gray", "width": 6}, {"id": "d15", "type": "circle", "x": 90, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "d16", "type": "circle", "x": 210, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "o17", "type": "text", "x": 142.75, "y": 88, "label": "두 번", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have lost … twice", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've lost it twice.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "두 번 잃어버렸어요.", "tone": "ink", "size": 17}], "guess": {"ask": "이제 '언제'를 물어요. When ___ you lose it?", "choices": ["have", "did", "were"], "answer": ["did"]}}, {"title": "언제요?", "note": "**언제**를 꺼내는 순간 did예요. have로 열고 did로 들어가요.", "remove": ["b14", "d15", "d16", "o17"], "add": [{"id": "r18", "type": "circle", "x": 90, "y": 126, "r": 9, "tone": "gray"}, {"id": "d19", "type": "circle", "x": 210, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u20", "type": "text", "x": 195.0, "y": 154, "label": "작년", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "did … lose", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "When did you lose it?", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "언제 잃어버렸어요? 작년이요.", "tone": "ink", "size": 17}]}]}
```
:::

규칙은 한 줄이에요. **때를 말하면 did, 지금을 말하면 have.**

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **ever** 한 번이라도 | **에**버 [ˈɛvər] | Have you ever tried it? (해 본 적 있어요?) |
| **never** 한 번도 … 않다 | **네**버 [ˈnɛvər] | I've never seen snow. (눈을 본 적이 없어요.) |
| **once** 한 번 | **원**스 [wʌns] | I've been there once. (거기 한 번 가 봤어요.) |
| **twice** 두 번 | **트와**이스 [twaɪs] | I've read it twice. (두 번 읽었어요.) |
| **lose** 잃어버리다 | **루**즈 [luz] | Don't lose your ticket. (표 잃어버리지 마세요.) |
| **bought** buy의 둘째, 셋째 꼴 | **보**트 [bɔt] | I bought it online. (온라인에서 샀어요.) |
| **haven't** have not | **해**븐트 [ˈhævənt] | I haven't decided yet. (아직 못 정했어요.) |
| **have you ever** …해 본 적 있어요? | 해뷰**에**버 | Have you ever lived abroad? (외국에 살아 본 적 있어요?) |

## 골라 쓰는 표현

### did: 때가 정해진 지난 일

| 하고 싶은 말 | 이렇게 말해요 | 왜 did예요? |
|---|---|---|
| 어제 봤어요 | I saw it yesterday. | yesterday, last week, two days ago, in 2020이 붙으면 did예요 |
| 언제 샀어요? | When did you buy it? | when으로 물으면 늘 did예요 |
| 잘 잤어요? | Did you sleep well? | 어젯밤인 걸 서로 알아요 |
| 점심 뭐 먹었어요? | What did you have for lunch? | 점심때가 지났어요 |
| 어릴 때 수영을 배웠어요 | I learned to swim when I was a kid. | when I was …도 지난 때예요 |

### have done: 지금에 닿는 지난 일

| 하고 싶은 말 | 이렇게 말해요 | 지금 무엇이 남았나요? |
|---|---|---|
| 숙제 다 했어요 | I've finished my homework. | 그러니 이제 놀아도 돼요 |
| 아직 못 정했어요 | I haven't decided yet. | 지금도 고민 중이에요 |
| 비밀번호를 잊어버렸어요 | I've forgotten my password. | 지금 들어갈 수가 없어요 |
| 방금 도착했어요 | I've just arrived. / I just got here. | 지금 여기 있어요. 뒤가 더 편한 말이에요 |
| 먹어 본 적 있어요? | Have you ever tried it? | 경험이 있는지예요 |
| 여기 처음 와 봐요 | I've never been here before. | '경험 없음'이 남아 있어요 |
| 세 번 봤어요 | I've seen it three times. | 지금까지 센 횟수예요 |
| 요즘 샘 봤어요? | Have you seen Sam lately? | 요즘은 지금까지예요 |
| 3년째 여기서 일해요 | I've worked here for three years. | 지금도 일해요 |
| 이렇게 맛있는 건 처음이에요 | This is the best thing I've ever eaten. | 태어나서 지금까지예요 |

### 대화는 have로 열고 did로 들어가요

> **Mina**: Have you ever been to Jeju?
>
> **Leo**: Yeah, I've been there twice.
>
> **Mina**: Oh, nice! When did you go?
>
> **Leo**: I went last spring. It rained the whole time.
>
> **Mina**: Oh no. Did you still have fun?
>
> **Leo**: I did! I ate so much.

'가 봤는지'는 have, '언제, 어땠는지'는 did예요. 뉴스도 똑같아요. 첫 문장은 have로 소식을 알리고, 자세한 이야기는 과거로 해요.

### 자주 쓰는 동사의 세 꼴

| 모양 | 첫째, 둘째, 셋째 |
|---|---|
| 셋이 같아요 | put, put, put / cut, cut, cut / read, read, read (뒤의 둘은 '레드') |
| 둘째와 셋째가 같아요 | buy, bought, bought / find, found, found / have, had, had / leave, left, left / lose, lost, lost / make, made, made / meet, met, met |
| 첫째와 셋째가 같아요 | come, came, come / run, ran, run / become, became, become |
| 셋이 달라요 | be, was/were, been / do, did, done / eat, ate, eaten / go, went, gone / see, saw, seen / take, took, taken / write, wrote, written |
| 규칙이에요 | work, worked, worked / finish, finished, finished |

## 왜 이렇게 돼요?

1. **have는 지금이에요.** "I have a car"가 '지금 차가 있다'이듯, "I have lost it"은 '잃어버린 상태를 지금 가지고 있다'로 그려 보세요.
2. **그래서 yesterday와 못 만나요.** have는 지금을, yesterday는 끝난 때를 가리켜요. 한 문장에 두면 서로 다른 곳을 짚는 셈이에요.
3. **today와 this week는 둘 다 돼요.** 아직 안 끝난 상자라서예요. 점심시간이 남았으면 "I haven't had lunch today", 다 지난 저녁이면 "I didn't have lunch today"예요.

## 네이티브 팁

- **미국에서는 just, already, yet과도 과거형을 자주 써요.** "Did you eat yet?" "I already ate." 영국에서는 "Have you eaten yet?"이 더 흔해요. 어느 쪽으로 말해도 통해요.
- **짧게 답할 때는 have를 남겨요.** "Have you finished?" "Yes, I have." "Not yet." have로 물으면 have로 답해요.
- **"I've got"은 완료가 아니에요.** '가지고 있다'는 뜻이에요. "I've got a question"은 '질문 있어요'예요.

## 이럴 땐 조심해요

- ***I have seen him yesterday*가 아니에요.** "I saw him yesterday."
- ***When have you bought it?*이 아니에요.** "When did you buy it?"
- ***Did you ever been to …?*가 아니에요.** 셋째 꼴 앞에는 have예요. "Have you ever been to …?"
- ***I have went*가 아니에요.** went는 둘째 꼴이에요. "I've gone"이나 "I went"예요.

::: edge
**끝난 시대, 세상을 떠난 사람**의 일은 have로 말하지 않아요. "Shakespeare wrote 'Hamlet'"이에요. 살아 있는 작가라면 "She's written three novels"예요. 앞으로 더 쓸 수 있으니 아직 열린 이야기거든요.
:::

## 비슷한 것과 견줘 봐요

| | did | have done |
|---|---|---|
| 답하는 물음 | 언제, 무슨 일이 있었나요? | 그래서 지금은 어때요? |
| 함께 오는 말 | yesterday, last, ago, in 2020, when | ever, never, already, yet, so far, for, since |
| 한국어 | (그때) 했어요 | 한 적 있어요, 벌써 했어요, …째예요 |
| 지금 | 아무 말도 안 해요 | 무언가 남아 있어요 |

개발에 빗대면 did는 **시각이 찍힌 로그 한 줄**이고, have done은 **지금 화면에 남은 상태**예요. 로그에는 때가 꼭 붙고, 상태에는 지금만 있어요.

## 스스로 확인해 봐요

영어를 가리고, 먼저 '때'인지 '지금'인지 말해 보세요.

::: check
"열쇠를 잃어버렸어요. 집에 못 들어가요."

지금이 문제예요. I've lost my keys. I can't get in. 미국에서는 I lost my keys도 많이 써요. 뒤 문장이 지금을 알려 주거든요.
:::

::: check
"그 식당 가 봤어요?" "네, 지난주에 갔어요."

Have you been to that restaurant? Yes, I went last week. 경험은 have, 지난주는 went예요. *I have gone last week*는 안 돼요.
:::

::: check
"오늘 커피 두 잔 마셨어요." 지금은 오후 3시예요.

I've had two cups of coffee today. 오늘이 아직 안 끝나서 더 마실 수도 있어요. 잠들기 전이라면 I had two cups today도 좋아요.
:::

::: check
안 보고 해 보기: "Have you ever …?"로 질문을 셋 만들고, 스스로 답한 다음 언제였는지를 과거형으로 한 문장씩 붙여 보세요.

예를 들어 Have you ever broken a bone? Yes, I have. I broke my arm when I was ten.
:::
