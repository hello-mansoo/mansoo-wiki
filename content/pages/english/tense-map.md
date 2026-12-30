---
{
  "title": "시제 한눈에: 한국어 말끝에서 영어로",
  "titleEn": "Tenses at a Glance",
  "summary": "먹었어요, 먹고 있었어요, 먹어 봤어요, 먹을 거예요. 한국어 말끝마다 영어의 꼴을 찾아요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["tenses","present-perfect","past","future"],
  "links": [
    {"to":"english/catching-up","kind":"applies","reason":"안부 인사에는 How have you been?과 What did you do?가 섞여 나와요. 여기서 고른 꼴을 가장 먼저 써 볼 자리예요."},
    {"to":"english/by-until-for-since","kind":"related","reason":"have와 늘 붙어 다니는 말이 for와 since예요. 얼마 동안인지, 언제부터인지를 거기서 골라요."}
  ],
  "sources": [
    {"title":"Past simple (I worked)","url":"https://dictionary.cambridge.org/grammar/british-grammar/past-simple-i-worked","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Present perfect simple (I have worked)","url":"https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-simple-i-have-worked","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Present simple or present continuous?","url":"https://dictionary.cambridge.org/grammar/british-grammar/present-simple-or-present-continuous","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Future","url":"https://dictionary.cambridge.org/grammar/british-grammar/future","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Future perfect simple (I will have worked eight hours)","url":"https://dictionary.cambridge.org/grammar/british-grammar/future-perfect-simple-i-will-have-worked-eight-hours","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

"점심 먹었어요."를 영어로 하려는데 손이 멈춰요. *I ate? I've eaten? I was eating?* 다 '먹었어요' 근처 같거든요.

한국어는 **'-었-' 하나**로 많은 일을 해요. "어제 먹었어요", "벌써 먹었어요", "예전엔 자주 먹었어요"의 끝이 모두 같아요. 영어는 이 셋을 다른 꼴로 나눠요. 그래서 낱말을 찾기 전에, 말하는 내가 **시간 위 어디에 서서 보는지**를 먼저 정해요. 이 문서는 한국어 말끝에서 출발해 영어 꼴을 찾는 지도예요.

## 이름부터 알고 가요

- **시제(tense)**: 일이 언제인지를 동사의 모양으로 나타내는 거예요.
- **과거(past simple)**: ate, went, did. 지난 어느 때의 일이에요. 끝났어요.
- **진행(continuous)**: be + **-ing**. 한창 하는 중이에요. am eating, was eating.
- **현재완료(present perfect)**: **have/has + 셋째 꼴**. 지난 일이 지금과 이어져 있어요. have eaten. 학교에서 배운 이름이 헷갈리는 까닭은, 일은 지났는데 have가 현재라서예요.
- **셋째 꼴(past participle)**: eat, ate, **eaten**의 셋째예요. 과거분사라고도 해요. be, was, **been**의 been도 셋째 꼴이에요.

## 처음엔 이렇게 생겼어요

시간을 가로줄 하나로 그려요. 가운데에 '지금'이 서 있어요. 이 줄에 **점심 먹기** 하나만 올려놓고, 놓는 자리와 모양을 바꿔 볼게요. 모양은 셋뿐이에요.

- **점**: 그 일이 있었다, 있을 거라는 사실이에요.
- **선**: 한창 이어지는 중이에요. -ing예요.
- **닿는 화살**: 앞에서 한 일이 뒤의 어느 때까지 이어져 있어요. have예요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "점심 한 끼로 보는 시제", "width": 480, "height": 278, "frames": [{"title": "먹었어요: 점", "note": "언제인지 알아요. 12시에 먹었고, **끝났어요**.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "지금", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "지난 일", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "앞일", "tone": "gray", "size": 15}, {"id": "d1", "type": "circle", "x": 150, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u2", "type": "text", "x": 134.55, "y": 154, "label": "12시", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "ate", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I ate at noon.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "12시에 먹었어요.", "tone": "ink", "size": 17}], "guess": {"ask": "전화가 왔을 때 '먹고 있었어요'. I ___ when you called.", "choices": ["ate", "was eating", "have eaten"], "answer": ["was eating"]}}, {"title": "먹고 있었어요: 선", "note": "전화가 온 그때, **한창** 먹는 중이었어요.", "remove": ["d1", "u2"], "add": [{"id": "b3", "type": "line", "x": 100, "y": 104, "x2": 200, "y2": 104, "tone": "red", "width": 6}, {"id": "d4", "type": "circle", "x": 150, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u5", "type": "text", "x": 135.0, "y": 154, "label": "전화", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "was eating", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I was eating when you called.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "전화했을 때 먹고 있었어요.", "tone": "ink", "size": 17}], "guess": {"ask": "같이 먹자고 해요. '벌써 먹었어요. 그래서 배불러요.'", "choices": ["I was eating.", "I've already eaten.", "I eat."], "answer": ["I've already eaten."]}}, {"title": "벌써 먹었어요: 지금에 닿기", "note": "먹은 건 아까인데, 말하고 싶은 건 **지금**이에요. 배불러요.", "remove": ["b3", "d4", "u5"], "add": [{"id": "d6", "type": "circle", "x": 150, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "a7", "type": "arrow", "x": 162, "y": 104, "x2": 294, "y2": 104, "tone": "red"}, {"id": "o8", "type": "text", "x": 173.25, "y": 88, "label": "그래서 배불러요", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have eaten", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've already eaten.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "벌써 먹었어요.", "tone": "ink", "size": 17}], "guess": {"ask": "지금 먹는 중에 전화를 받았어요. I ___ right now.", "choices": ["eat", "'m eating", "ate"], "answer": ["'m eating"]}}, {"title": "먹고 있어요: 지금의 선", "note": "선이 **지금**을 지나가요. 아직 안 끝났어요.", "remove": ["d6", "a7", "o8"], "add": [{"id": "b9", "type": "line", "x": 262, "y": 104, "x2": 338, "y2": 104, "tone": "red", "width": 6}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am eating", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm eating right now.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "지금 먹고 있어요.", "tone": "ink", "size": 17}], "guess": {"ask": "1시에 먹기로 정해 뒀어요. I'm ___ at one.", "choices": ["going to eat", "eaten", "ate"], "answer": ["going to eat"]}}, {"title": "먹을 거예요: 앞의 점", "note": "이미 **정해 둔** 앞일이에요.", "remove": ["b9"], "add": [{"id": "d10", "type": "circle", "x": 380, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u11", "type": "text", "x": 368.525, "y": 154, "label": "1시", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am going to eat", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm going to eat at one.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "1시에 먹을 거예요.", "tone": "ink", "size": 17}], "guess": {"ask": "1시에 전화하면 안 돼요. '그때 먹고 있을 거예요.'", "choices": ["'ll be eating", "'ll have eaten", "was eating"], "answer": ["'ll be eating"]}}, {"title": "먹고 있을 거예요: 앞의 선", "note": "1시라는 그때, **한창** 먹는 중일 거예요.", "remove": ["d10", "u11"], "add": [{"id": "b12", "type": "line", "x": 340, "y": 104, "x2": 420, "y2": 104, "tone": "red", "width": 6}, {"id": "d13", "type": "circle", "x": 380, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u14", "type": "text", "x": 368.525, "y": 154, "label": "1시", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will be eating", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll be eating at one.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "1시에는 먹고 있을 거예요.", "tone": "ink", "size": 17}], "guess": {"ask": "2시면 다 끝나 있어요. By two, I'll ___.", "choices": ["be eating", "have eaten", "eat"], "answer": ["have eaten"]}}, {"title": "다 먹었을 거예요: 그때에 닿기", "note": "2시에 서서 뒤돌아보면 **이미 끝나** 있어요.", "remove": ["b12", "d13", "u14"], "add": [{"id": "d15", "type": "circle", "x": 360, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "f16", "type": "line", "x": 430, "y": 74, "x2": 430, "y2": 126, "tone": "blue", "dash": true}, {"id": "a17", "type": "arrow", "x": 372, "y": 104, "x2": 424, "y2": 104, "tone": "red"}, {"id": "u18", "type": "text", "x": 418.525, "y": 154, "label": "2시", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will have eaten", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll have eaten by two.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "2시면 다 먹었을 거예요.", "tone": "ink", "size": 17}]}, {"title": "세 가지 모양", "note": "**점, 선, 닿기**. 어디에 놓느냐만 달라요.", "remove": ["d15", "f16", "a17", "u18"], "add": [{"id": "p1", "type": "circle", "x": 110, "y": 76, "r": 7, "tone": "red", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 300, "y": 76, "r": 7, "tone": "red", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 400, "y": 76, "r": 7, "tone": "red", "fill": "solid"}, {"id": "b19", "type": "line", "x": 80, "y": 93, "x2": 140, "y2": 93, "tone": "blue", "width": 6}, {"id": "b20", "type": "line", "x": 270, "y": 93, "x2": 330, "y2": 93, "tone": "blue", "width": 6}, {"id": "b21", "type": "line", "x": 370, "y": 93, "x2": 430, "y2": 93, "tone": "blue", "width": 6}, {"id": "a22", "type": "arrow", "x": 60, "y": 111, "x2": 140, "y2": 111, "tone": "ink"}, {"id": "a23", "type": "arrow", "x": 216, "y": 111, "x2": 296, "y2": 111, "tone": "ink"}, {"id": "a24", "type": "arrow", "x": 350, "y": 111, "x2": 430, "y2": 111, "tone": "ink"}, {"id": "form", "type": "text", "x": 20, "y": 176, "label": "점: ate, eat, will eat", "tone": "red", "size": 18}, {"id": "say", "type": "text", "x": 20, "y": 205, "label": "선: was / am / will be eating", "tone": "blue", "size": 18}, {"id": "kor", "type": "text", "x": 20, "y": 234, "label": "닿기: had / have / will have eaten", "tone": "ink", "size": 18}]}]}
```
:::

말하기 전에 두 번만 물어보면 돼요.

1. **어디예요?** 지난 일, 지금, 앞일 가운데 하나예요.
2. **무슨 모양이에요?** 점인지, 한창인 선인지, 뒤에 닿는지예요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **already** 벌써, 이미 | 올**레**디 [ɔlˈrɛdi] | I've already eaten. (벌써 먹었어요.) |
| **yet** 아직, 이제 | **옛** [jɛt] | Are you done yet? (이제 다 됐어요?) |
| **yesterday** 어제 | **예**스터데이 [ˈjɛstərˌdeɪ] | I called you yesterday. (어제 전화했어요.) |
| **tomorrow** 내일 | 터**마**로우 [təˈmɑˌroʊ] | See you tomorrow. (내일 봐요.) |
| **usually** 보통 | **유**절리 [ˈjuʒəli] | I usually get up at six. (보통 6시에 일어나요.) |
| **recently** 최근에 | **리**슨틀리 [ˈrisəntli] | I moved here recently. (최근에 이사 왔어요.) |
| **right now** 지금 바로 | 라잇**나**우 | I can't talk right now. (지금은 통화를 못 해요.) |
| **so far** 지금까지 | 쏘**파** | So far, so good. (지금까지는 좋아요.) |

## 골라 쓰는 표현

### 한국어 말끝으로 찾기

| 한국어 | 영어 | 언제 이렇게 말해요? |
|---|---|---|
| 먹**었어요** (어제, 12시에) | I ate at noon. | 언제인지 아는, 끝난 일 |
| 벌써 먹**었어요** | I've already eaten. | 그래서 지금 배불러요 |
| 먹어 **봤어요**, 먹은 **적 있어요** | I've tried it before. | 경험이에요. 언제인지는 안 중요해요 |
| 먹**고 있었어요** | I was eating. | 지난 그때 한창이었어요 |
| 자주 먹**곤 했어요** | I used to eat there. | 이제는 안 그래요 |
| (그때) 이미 먹었**더라고요** | They had already eaten. | 지난 일보다 더 앞의 일 |
| 12시에 먹**어요** (늘) | I eat at noon. | 습관이에요 |
| 지금 먹**고 있어요** | I'm eating. | 지금 한창이에요 |
| 한 시간**째** 먹고 있어요 | I've been eating for an hour. | 앞에서 시작해 지금도예요 |
| 나중에 먹**을게요** | I'll eat later. | 방금 정했어요 |
| 1시에 먹**을 거예요** | I'm going to eat at one. | 이미 정해 뒀어요 |
| 6시에 먹**기로 했어요** | We're [supposed to](/wiki/english/supposed-to) eat at six. | 약속이 그렇게 되어 있어요 |
| 1시엔 먹**고 있을 거예요** | I'll be eating at one. | 앞일의 한창이에요 |
| 2시면 다 먹**었을 거예요** | I'll have eaten by two. | 그때면 끝나 있어요 |

### 한국어는 '-었-', 영어는 지금

지금의 **상태**를 말하는 '-었-'은 영어로 과거가 아니에요.

| 한국어 | 영어 | 조심할 점 |
|---|---|---|
| 결혼**했**어요 | I'm married. | *I was married*는 지금은 아니라는 말로 들려요. 식을 올린 때는 We got married in May |
| 늦**었**어요! | We're late! | 지금 늦은 상태예요 |
| 다 **왔**어요 | We're here. | '거의 다 왔어요'는 We're almost there |
| 택배 **왔**어요 | Your package is here. | 온 것이 지금 여기 있어요 |
| 화**났**어요? | Are you mad? | 지금 기분을 물어요 |
| 엄마를 닮**았**어요 | She looks like her mom. | 늘 그래요 |
| 다 **됐**어요 | It's ready. | 음식, 서류, 준비 어디에나요 |
| 알**았**어요 | Got it. / Okay. | *I knew it*은 '그럴 줄 알았어!'예요 |

### 시제만 바꿔도 속뜻이 달라져요

| 영어 | 한국어 | 숨은 뜻 |
|---|---|---|
| I lived in Busan for ten years. | 부산에 10년 살았어요 | 지금은 안 살아요 |
| I've lived in Busan for ten years. | 부산에 산 지 10년 됐어요 | 지금도 살아요 |
| I called you. | 전화했어요 | 했다는 사실이에요 |
| I was going to call you. | 전화하려고 했어요 | 그런데 못 했어요 |
| What do you do? | 무슨 일 하세요? | 직업을 물어요 |
| What are you doing? | 뭐 하고 있어요? | 지금 하는 일을 물어요 |

## 왜 이렇게 돼요?

1. **'-었-'은 지금 남은 상태까지 맡아요.** "늦었어요"는 지난 일이 아니라 지금 늦은 거예요. 영어의 과거형은 반대로 **지금과 떨어진 일**이라고 선을 그어요. 그래서 "We were late"는 '그때 늦었다'가 돼요.
2. **have는 '지금 가지고 있다'예요.** I **have** eaten은 '먹은 일을 지금 손에 들고 있다'로 그려 보세요. 배부름이든 경험이든, 지금 내게 남은 게 있어요.
3. **-ing는 한가운데 서 있는 말이에요.** 시작도 끝도 안 보여요. "I was eating"은 다 먹었는지 말해 주지 않아요.

## 네이티브 팁

- **이야기는 거의 다 과거형으로 해요.** "I got up, had breakfast, and went out." 순서대로 늘어놓기만 하면 돼요. 헷갈리면 과거로 말하고, **지금 이야기**일 때만 have를 꺼내요.
- **have는 거의 안 들려요.** "I've eaten"의 've는 '브' 하나예요. 안 들렸다고 빠진 게 아니에요.
- **미국에서는 벌써, 아직에도 과거형을 자주 써요.** "Did you eat yet?" "I already ate." 틀린 말이 아니에요.

## 이럴 땐 조심해요

- ***I have eaten lunch yesterday*가 아니에요.** 지난 때를 짚으면 과거예요. "I ate lunch yesterday."
- ***I'm knowing*, *I'm liking*이 아니에요.** know, like, want, need처럼 마음과 상태의 말은 '알고 있어요'라도 "I know"예요.
- **when, if, until 뒤에는 앞일이라도 will을 안 써요.** "집에 도착하면 전화해요"는 "Call me when you **get** home"이에요.
- **말끝을 하나하나 옮기지 않아요.** "먹었었어요"의 '-었었-'이 늘 had eaten은 아니에요. '예전에 그랬다'면 used to나 그냥 과거예요.

::: edge
때를 입 밖에 내지 않아도, 서로 **아는 지난 때**라면 과거예요. 어젯밤 경기를 두고는 "Did you see the game?", 영화관을 나오면서는 "Did you like it?"이에요.
:::

## 비슷한 것과 견줘 봐요

모양 셋을 세 자리에 놓으면 표 하나가 돼요.

| | 지난 일 | 지금 | 앞일 |
|---|---|---|---|
| **점** | I ate | I eat (늘) | I'll eat |
| **선** | I was eating | I'm eating | I'll be eating |
| **닿기** | I had eaten | I've eaten | I'll have eaten |
| **선 + 닿기** | I had been eating | I've been eating | I'll have been eating |

가로로 읽으면 be와 have만 바뀌어요. was, am, will be. had, have, will have. 처음에는 **위의 두 줄과 I've eaten**만 익혀도 하루를 다 말할 수 있어요. 맨 아랫줄 양 끝은 드물게 나와요.

## 스스로 확인해 봐요

영어를 가리고, 먼저 자리와 모양을 말해 보세요.

::: check
"전화했을 때 자고 있었어요."

지난 일이고 선이에요. I was sleeping when you called. 전화는 점이라 called예요.
:::

::: check
"늦었어요! 빨리 가요."

지금 늦은 상태예요. We're late! Let's hurry. *We were late*라고 하면 이미 지난 이야기예요.
:::

::: check
"그 영화 봤어요. 어제요."를 두 문장으로 말해 보세요.

I've seen it. I saw it yesterday. 앞은 지금에 닿는 경험, 뒤는 어제라는 점이에요. 한 문장에 섞으면 안 돼요.
:::

::: check
안 보고 해 보기: 오늘 하루를 다섯 문장으로 말해 보세요. 한 일, 하고 있던 일, 벌써 끝낸 일, 지금 하는 일, 할 일을 하나씩 넣어요.

예를 들어 I got up at seven. I was having coffee when it started to rain. I've already finished my report. I'm studying English now. I'm going to cook tonight.
:::
