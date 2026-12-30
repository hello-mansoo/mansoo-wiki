---
{
  "title": "been이 들어간 말: have been, has been, had been",
  "titleEn": "Have Been, Has Been, Had Been",
  "summary": "been 뒤에 무엇이 오는지만 보면 돼요. 가 봤어요, 쭉 아파요, 기다리고 있어요, 고쳐졌어요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["tenses","present-perfect","been"],
  "links": [
    {"to":"english/did-or-have-done","kind":"builds_on","reason":"have가 지난 일을 지금에 이어 준다는 것을 거기서 봤어요. 여기서는 그 뒤에 been이 올 때 뜻이 넷으로 갈라지는 모습을 봐요."},
    {"to":"english/catching-up","kind":"applies","reason":"How have you been?, What have you been up to?, It's been a while. 오랜만에 만나면 나오는 세 마디에 모두 been이 있어요."},
    {"to":"english/by-until-for-since","kind":"related","reason":"I've been here 뒤에는 거의 늘 for three days나 since Monday가 와요. 길이인지 시작점인지를 거기서 골라요."}
  ],
  "sources": [
    {"title":"Been or gone?","url":"https://dictionary.cambridge.org/grammar/british-grammar/been-or-gone","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Present perfect continuous (I have been working)","url":"https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-continuous-i-have-been-working","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Present perfect simple or present perfect continuous?","url":"https://dictionary.cambridge.org/grammar/british-grammar/present-perfect-simple-or-present-perfect-continuous","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Past perfect simple (I had worked)","url":"https://dictionary.cambridge.org/grammar/british-grammar/past-perfect-simple-i-had-worked","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"Passive: forms","url":"https://dictionary.cambridge.org/grammar/british-grammar/passive-forms","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

I've been, has been, had been. 눈에는 익은데 볼 때마다 뜻이 달라 보여요. '가 봤다'였다가, '아프다'였다가, '고쳐졌다'가 되거든요.

been이 네 가지 뜻을 가진 게 아니에요. **been 뒤에 무엇이 오는지**가 달라요. 앞의 have, has, had는 '언제까지인지'만 알려 주고요. 앞과 뒤를 나눠 보면 한 번에 풀려요.

## 이름부터 알고 가요

- **been**: be(이다, 있다)의 **셋째 꼴**이에요. be, was/were, been.
- **have been / has been**: **지금까지** 그래요. he, she, it이면 has예요.
- **had been**: 지난 **그때까지** 그랬어요.
- **will have been**: 앞일의 **그때까지** 그럴 거예요.
- **수동태(passive)**: be + 셋째 꼴. 누가 했는지보다 '되었다'가 중요할 때예요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "been 뒤에 무엇이 오나요?", "width": 480, "height": 278, "frames": [{"title": "been to: 다녀왔어요", "note": "갔다가 **돌아왔어요**. 지금은 여기 있어요.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "지금", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "지난 일", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "앞일", "tone": "gray", "size": 15}, {"id": "b1", "type": "line", "x": 110, "y": 104, "x2": 180, "y2": 104, "tone": "red", "width": 6}, {"id": "o2", "type": "text", "x": 130.0, "y": 88, "label": "부산", "tone": "red", "size": 15}, {"id": "d3", "type": "circle", "x": 300, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "o4", "type": "text", "x": 337.5, "y": 108, "label": "집", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been to", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've been to Busan.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "부산에 가 봤어요.", "tone": "ink", "size": 17}], "guess": {"ask": "소라는 부산에 가고 지금 없어요. Sora has ___ to Busan.", "choices": ["been", "gone", "went"], "answer": ["gone"]}}, {"title": "gone to: 가고 없어요", "note": "선이 지금을 지나가요. **아직 거기** 있어요.", "remove": ["b1", "o2", "d3", "o4"], "add": [{"id": "b5", "type": "line", "x": 230, "y": 104, "x2": 350, "y2": 104, "tone": "red", "width": 6}, {"id": "o6", "type": "text", "x": 247.0, "y": 88, "label": "부산", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "gone to", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "Sora has gone to Busan.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "소라는 부산에 갔어요. (지금 거기)", "tone": "ink", "size": 17}], "guess": {"ask": "월요일부터 지금까지 아파요. I've ___ sick since Monday.", "choices": ["been", "was", "being"], "answer": ["been"]}}, {"title": "been + 상태: 쭉 그래요", "note": "월요일에 시작한 상태가 **지금도** 이어져요.", "remove": ["b5", "o6"], "add": [{"id": "b7", "type": "line", "x": 110, "y": 104, "x2": 300, "y2": 104, "tone": "red", "width": 6}, {"id": "t8", "type": "line", "x": 110, "y": 94, "x2": 110, "y2": 114, "tone": "red"}, {"id": "u9", "type": "text", "x": 87.5, "y": 154, "label": "월요일", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been sick", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've been sick since Monday.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "월요일부터 아파요.", "tone": "ink", "size": 17}], "guess": {"ask": "두 시간째 '기다리고 있어요'. I've been ___.", "choices": ["wait", "waited", "waiting"], "answer": ["waiting"]}}, {"title": "been + -ing: 쭉 하고 있어요", "note": "상태가 아니라 **하는 일**이면 -ing예요.", "remove": ["b7", "t8", "u9"], "add": [{"id": "b10", "type": "line", "x": 190, "y": 104, "x2": 300, "y2": 104, "tone": "red", "width": 6}, {"id": "t11", "type": "line", "x": 190, "y": 94, "x2": 190, "y2": 114, "tone": "red"}, {"id": "o12", "type": "text", "x": 220.25, "y": 88, "label": "두 시간", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been waiting", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've been waiting for two hours.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "두 시간째 기다리고 있어요.", "tone": "ink", "size": 17}], "guess": {"ask": "누가 고쳤는지는 몰라요. '고쳐졌어요.' It's been ___.", "choices": ["fixing", "fixed", "fix"], "answer": ["fixed"]}}, {"title": "been + 셋째 꼴: 되었어요", "note": "문은 고침을 **당한** 쪽이에요. 그래서 지금 잘 돼요.", "remove": ["b10", "t11", "o12"], "add": [{"id": "d13", "type": "circle", "x": 180, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u14", "type": "text", "x": 140.25, "y": 154, "label": "누군가 고침", "tone": "ink", "size": 15}, {"id": "a15", "type": "arrow", "x": 192, "y": 104, "x2": 294, "y2": 104, "tone": "red"}, {"id": "o16", "type": "text", "x": 215.25, "y": 88, "label": "잘 돼요", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been fixed", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "The door has been fixed.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "문이 고쳐졌어요.", "tone": "ink", "size": 17}], "guess": {"ask": "지난주 병원에 갔던 '그때까지' 사흘째. I ___ sick for three days.", "choices": ["have been", "had been", "will be"], "answer": ["had been"]}}, {"title": "had been: 그때까지", "note": "그림을 통째로 **지난 때**로 옮겼어요. have가 had가 돼요.", "remove": ["d13", "u14", "a15", "o16"], "add": [{"id": "b17", "type": "line", "x": 90, "y": 104, "x2": 210, "y2": 104, "tone": "red", "width": 6}, {"id": "t18", "type": "line", "x": 90, "y": 94, "x2": 90, "y2": 114, "tone": "red"}, {"id": "f19", "type": "line", "x": 210, "y": 74, "x2": 210, "y2": 126, "tone": "blue", "dash": true}, {"id": "o20", "type": "text", "x": 125.0, "y": 88, "label": "사흘", "tone": "red", "size": 15}, {"id": "u21", "type": "text", "x": 168.0, "y": 154, "label": "병원에 간 날", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "had been sick", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I had been sick for three days.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 20, "y": 262, "label": "(그때) 사흘째 아팠어요.", "tone": "ink", "size": 17}]}]}
```
:::

앞에서 **언제까지**를, 뒤에서 **무엇이**를 읽어요. have been + sick이면 '지금까지' + '아픈 상태'예요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **been** be의 셋째 꼴 | **빈** [bɪn] | It's been a while. (오랜만이에요.) |
| **waiting** 기다리는 | **웨**이딩 [ˈweɪtɪŋ] | I've been waiting for you. (기다리고 있었어요.) |
| **married** 결혼한 상태인 | **메**리드 [ˈmɛrid] | They've been married for a year. (결혼한 지 1년 됐어요.) |
| **canceled** 취소된 | **캔**슬드 [ˈkænsəld] | The class has been canceled. (수업이 취소됐어요.) |
| **delayed** 늦어진 | 딜**레**이드 [dɪˈleɪd] | My flight has been delayed. (비행기가 늦어졌어요.) |
| **gone** go의 셋째 꼴 | **곤** [ɡɔn] | Where has everyone gone? (다들 어디 갔어요?) |
| **I've been** 나는 지금까지 … | 아이브**빈** | I've been busy. (바빴어요.) |
| **how long** 얼마 동안 | 하우**롱** | How long have you been here? (여기 온 지 얼마나 됐어요?) |

## 골라 쓰는 표현

### been 뒤를 봐요

| been 뒤 | 한국어 | 예문 |
|---|---|---|
| **to + 곳** | …에 가 봤어요, 다녀왔어요 | I've been to Paris twice. |
| **상태** (sick, busy, here) | 쭉 …해요 | I've been busy lately. |
| **-ing** | …째 하고 있어요 | It's been raining all day. |
| **셋째 꼴** | …되었어요 | The flight has been canceled. |

### 앞을 봐요: was, has been, had been, will be

| 하고 싶은 말 | 이렇게 말해요 | 지금은요? |
|---|---|---|
| 어제 아팠어요 | I **was** sick yesterday. | 나았어요 |
| 월요일부터 아파요 | I'**ve been** sick since Monday. | 지금도 아파요 |
| 그때 사흘째 아팠어요 | I **had been** sick for three days. | 지난 이야기예요 |
| 내일이면 괜찮을 거예요 | I'**ll be** fine tomorrow. | 앞일이에요 |

### 날마다 만나는 been

| 하고 싶은 말 | 이렇게 말해요 | 어떤 자리예요? |
|---|---|---|
| 어떻게 지냈어요? | How have you been? | 오랜만에 만났을 때예요 |
| 오랜만이에요 | It's been a while. | 뒤에 since를 붙여도 돼요 |
| 어디 갔다 왔어요? | Where have you been? | 말투에 따라 걱정도, 타박도 돼요 |
| 여기 와 본 적 있어요? | Have you been here before? | 가게에서 자주 물어요 |
| 얼마나 기다렸어요? | How long have you been waiting? | 지금도 기다리는 사람에게요 |
| 영어 공부한 지 2년 됐어요 | I've been studying English for two years. | 지금도 하고 있어요 |
| 결혼한 지 10년 됐어요 | We've been married for ten years. | married는 상태예요 |
| 울었어요? | Have you been crying? | 눈이 빨개요. 흔적이 지금 보여요 |
| 긴 하루였어요 | It's been a long day. | 하루가 아직 안 끝났을 때예요 |

### 되었어요: 메일과 알림에서

| 하고 싶은 말 | 이렇게 말해요 | 때가 붙으면 |
|---|---|---|
| 회의가 취소됐어요 | The meeting has been canceled. | It was canceled this morning. |
| 주문하신 상품이 발송됐어요 | Your order has been shipped. | It was shipped yesterday. |
| 문제가 해결됐어요 | The problem has been fixed. | It was fixed last night. |

## 네이티브 팁

- **been은 미국에서 짧게 '빈'이에요.** 영국에서는 '비인'처럼 길어요. I've been은 한 덩어리로 '아이브빈'이에요.
- **It's 하나에 둘이 숨어 있어요.** "It's raining"은 is, "It's been raining"은 has예요. 바로 뒤에 been이 있으면 has예요.
- **"I've been meaning to …"를 자주 써요.** '진작 …하려고 했어요'예요. "I've been meaning to call you."

## 이럴 땐 조심해요

- ***I've been Busan*이 아니에요.** 곳 앞에는 to가 있어야 해요. 다만 here, there 앞에는 안 써요. "I've been there."
- **gone과 been은 달라요.** "She's gone to Busan"은 지금 부산에, "She's been to Busan"은 다녀온 거예요.
- ***I've been knowing him*이 아니에요.** know, like 같은 상태의 말은 "I've known him for years"예요.
- **being과 been은 달라요.** "It's **being** fixed"는 고치는 중, "It's **been** fixed"는 다 고쳤어요.

::: edge
**I've read it**은 다 읽었고, **I've been reading it**은 아직 읽는 중이에요. 그런데 live와 work는 둘이 거의 같아요. "I've lived here for years"와 "I've been living here for years" 가운데 편한 쪽을 써요.
:::

## 스스로 확인해 봐요

영어를 가리고, been 뒤에 올 것부터 정해 보세요.

::: check
"한 시간째 찾고 있어요."

하는 일이니 -ing예요. I've been looking for it for an hour.
:::

::: check
"비밀번호가 바뀌었어요."라는 알림이에요.

비밀번호는 바꿈을 당한 쪽이에요. Your password has been changed. 어제라는 때를 붙이면 It was changed yesterday예요.
:::

::: check
"팀장님은 런던에 가셨어요. 다음 주에 와요." / "저도 런던에 가 봤어요."

My manager has gone to London. I've been to London, too. 앞은 아직 거기 있고, 뒤는 다녀왔어요.
:::

::: check
안 보고 해 보기: 나에 대해 been을 네 갈래로 한 번씩 말해 보세요. 가 본 곳, 요즘 상태, 쭉 해 온 일, 되어 있는 일이에요.

예를 들어 I've been to Japan. I've been a little tired. I've been learning to cook. My phone has been fixed.
:::
