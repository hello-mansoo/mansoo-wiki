---
{
  "title": "공감하면서 반박하기",
  "titleEn": "Disagreeing Kindly",
  "summary": "상대의 말을 먼저 받아 주고, 내 걱정을 말하고, 대안을 내서 함께 정하는 영어예요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["disagreement","discussion","work","empathy"],
  "links": [
    {"to":"english/meetings","kind":"builds_on","reason":"회의에서 의견을 내는 기본 말을 알고 있으면, 여기서는 그 말들을 어떤 순서로 놓아야 상대가 끝까지 듣는지에 집중할 수 있어요."},
    {"to":"english/showing-empathy","kind":"applies","reason":"반박의 첫 칸은 공감이에요. 상대의 기분이나 까닭에 이름을 붙여 돌려주는 방법을 의견이 다를 때도 그대로 써요."},
    {"to":"philosophy/socratic-method","kind":"related","reason":"틀렸다고 말하는 대신 물어서 함께 확인하는 방법이에요. What would happen if …?가 가장 부드러운 반박이 되는 까닭과 같아요."},
    {"to":"english/moderating-discussion","kind":"then","reason":"두 사람의 반박 사이에 선 진행자의 말이 이어져요. 양쪽 말을 짧게 되돌려 주는 기술이 똑같이 쓰여요."}
  ],
  "sources": [
    {"title":"Conversational receptiveness: Improving engagement with opposing views (Yeomans et al., 2020)","url":"https://www.hks.harvard.edu/publications/conversational-receptiveness-improving-engagement-opposing-views","publisher":"Harvard Kennedy School","kind":"paper","accessed":"2026-12-30"},
    {"title":"know/see where someone is coming from","url":"https://dictionary.cambridge.org/dictionary/english/know-see-where-is-coming-from","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"see someone's point","url":"https://dictionary.cambridge.org/dictionary/english/see-point","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"with (all due) respect","url":"https://dictionary.cambridge.org/dictionary/english/with-all-due-respect","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"devil's advocate","url":"https://dictionary.cambridge.org/dictionary/english/devil-s-advocate","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"agree to differ / agree to disagree","url":"https://dictionary.cambridge.org/dictionary/english/agree-to-differ","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

동료 Leo가 말해요. "Let's launch next Monday." 나는 시험이 덜 끝난 걸 알아요. *No, that's impossible*이라고 하면 Leo가 굳어지고, 아무 말도 안 하면 월요일에 문제가 터져요.

우리는 흔히 둘 중 하나를 골라요. 세게 말하거나, 삼키거나. 그런데 그 사이에 길이 있어요. **상대의 까닭을 먼저 받아 준 다음** 내 걱정을 꺼내는 거예요. 순서만 바꿔도 같은 반대가 훨씬 잘 들려요.

## 이름부터 알고 가요

- **I see where you're coming from**: 왜 그렇게 생각하는지 알겠어요예요. 동의한다는 뜻은 아니에요.
- **concern**: 걱정, 마음에 걸리는 점이에요. 반대라는 말보다 부드러워요.
- **push back**: 의견에 반대하고 나서다예요. 일정에 쓰면 '미루다'가 돼요.
- **devil's advocate**: 일부러 반대편에 서 보는 사람이에요.
- **agree to disagree**: 서로 생각이 다른 채로 두기로 하는 거예요.

## 처음엔 이렇게 생겼어요

Leo와 수아는 지어낸 사람이에요. 두 사람의 머릿속을 나란히 놓아 볼게요.

| | Leo | 수아 |
|---|---|---|
| 하자는 것 | 다음 주 월요일 출시 | 일주일 뒤 출시 |
| 까닭 | 고객이 기다린다 | 결제 시험이 덜 끝났다 |
| 둘 다 바라는 것 | 고객이 만족하는 출시 | 고객이 만족하는 출시 |

맨 아래 줄이 같아요. 반박이 싸움이 되지 않으려면 이 줄에서 출발해요.

## 한 칸씩 따라가 봐요

수아가 반대해요. 한 마디마다 Leo의 마음이 어떻게 움직이는지 보세요.

::: sketch
```json
{"kind": "frames", "caption": "수아의 반박: 한 마디마다 Leo의 마음이 움직여요", "width": 480, "height": 272, "frames": [{"title": "까닭 받아 주기", "note": "동의가 아니라 **까닭을 알아주는** 말이에요. 그 까닭을 한 번 말해 줘요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "받아 주기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "걱정", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "대안", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "함께", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I see where you're coming from.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Customers have been waiting.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "왜 그러는지 알아요. 고객이 기다렸죠.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Leo의 마음", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "내 말을 들었구나. 맞설 준비를 풀어요.", "tone": "ink", "size": 17}], "guess": {"ask": "Leo의 까닭을 받아 줬어요. 다음에는 무엇이 좋을까요?", "choices": ["You're wrong, though.", "We both want ...", "But no."], "answer": ["We both want ..."]}}, {"title": "같은 목표", "note": "맞서는 자리에서 **나란히** 앉는 자리로 옮겨요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "받아 주기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "걱정", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "대안", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "함께", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "We both want a launch", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "they'll be happy with.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "우리 둘 다 고객이 만족할 출시를 바라죠.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Leo의 마음", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "같은 편이구나.", "tone": "ink", "size": 17}], "guess": {"ask": "이제 결제 시험 이야기를 꺼내요. 어떻게 열까요?", "choices": ["My concern is ...", "You always rush.", "That's a bad idea."], "answer": ["My concern is ..."]}}, {"title": "걱정 하나", "note": "**concern**은 사람이 아니라 **일**을 가리켜요. 하나만 말해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "받아 주기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "걱정", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "대안", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "함께", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "My concern is the payment test.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "It isn't done yet.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "걸리는 건 결제 시험이에요. 덜 끝났어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Leo의 마음", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "그건 몰랐네. 나도 걱정되는데?", "tone": "ink", "size": 17}], "guess": {"ask": "걱정을 말했어요. 여기서 끝내지 않으려면?", "choices": ["What if we ...?", "So, no launch.", "Good luck, then."], "answer": ["What if we ...?"]}}, {"title": "대안", "note": "반대만 하고 끝내지 않아요. **What if**로 길을 내요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "받아 주기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "걱정", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "대안", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "함께", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "What if we launch on Monday", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "to just 10 percent?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "월요일에 10%에게만 먼저 열면 어떨까요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Leo의 마음", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "월요일 출시는 지킬 수 있겠네.", "tone": "ink", "size": 17}]}, {"title": "함께 정하기", "note": "결정을 **물어서** 함께해요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "받아 주기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "걱정", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "대안", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "함께", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Would that work for you?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "그러면 괜찮을까요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Leo의 마음", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Yeah, that works.” 내가 정했어요.", "tone": "ink", "size": 17}]}, {"title": "맡을 일", "note": "합의는 **누가, 언제까지**로 끝나야 남아요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "받아 주기", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "걱정", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "대안", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "함께", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Great. I'll finish the test", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "by Thursday.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "좋아요. 시험은 목요일까지 끝낼게요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Leo의 마음", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "누가 무엇을 언제까지 하는지 알아요.", "tone": "ink", "size": 17}]}]}
```
:::

*You're wrong*도, *but*으로 시작하는 말도 없었어요. **받아 주기 → 같은 목표 → 걱정 → 대안 → 묻기**. 마지막에 결정을 Leo와 함께했기 때문에 진 사람이 없어요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **disagree** 동의하지 않다 | 디서그**리** [dɪsəˈɡri] | I have to disagree here. (여기는 동의하기 어려워요.) |
| **concern** 걱정 | 컨**선** [kənˈsɝn] | I have one concern. (걱정이 하나 있어요.) |
| **perspective** 관점 | 퍼스**펙**티브 [pərˈspɛktɪv] | That's a fresh perspective. (새로운 관점이네요.) |
| **compromise** 절충안 | **캄**프러마이즈 [ˈkɑmprəˌmaɪz] | Can we find a compromise? (절충안을 찾을까요?) |
| **alternative** 대안 | 얼**터**너티브 [ɔlˈtɝnətɪv] | Is there an alternative? (대안이 있어요?) |
| **frankly** 솔직히 | 프**랭**클리 [ˈfræŋkli] | Frankly, I'm worried. (솔직히 걱정돼요.) |
| **I see your point** 무슨 말인지 알겠어요 | 아이**시**유어**포**인트 | I see your point, and I agree. (알겠어요, 동의해요.) |
| **what if we** …하면 어때요? | 워**리**프위 | What if we wait a week? (한 주 기다리면 어때요?) |

## 골라 쓰는 표현

### 먼저 받아 줄 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 왜 그러시는지 알겠어요 | I see where you're coming from. | 까닭을 알아줘요. 동의는 아니에요 |
| 좋은 지적이에요 | That's a fair point. | 일부라도 맞을 때 써요 |
| 답답하셨겠어요 | I can see why that's frustrating. | 기분이 먼저 나온 상대에게 해요 |
| 그러니까 …라는 말씀이죠? | So what you're saying is … Did I get that right? | 되돌려 주면 상대가 고쳐 줄 수 있어요 |
| 우리 둘 다 …를 바라죠 | We both want this to go well. | 같은 편에 서는 말이에요 |

### 다르게 볼 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 마음에 걸리는 건요 | My concern is … / What worries me is … | 사람이 아니라 일을 가리켜요 |
| 저는 조금 다르게 봐요 | I see it a bit differently. | 짧고 부드러워요 |
| 그건 다른 의견이 있어요 | Can I push back on that a little? | 허락을 구하면서 분명하게 반대해요 |
| 일부러 반대편에 서 볼게요 | Let me play devil's advocate for a second. | 내 의견이 아니라 점검이라는 뜻이에요 |
| 만약 …라면 어떻게 될까요? | What happens if the payment fails? | 가장 부드러운 반박은 질문이에요 |

### 함께 정할 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 이러면 어떨까요? | What if we launch to 10 percent first? | 반대 뒤에는 꼭 대안을 붙여요 |
| 그 정도면 괜찮으세요? | Would that work for you? | 결정을 함께해요 |
| 그 말이 맞네요 | You've changed my mind. | 설득됐으면 시원하게 인정해요 |
| 이건 서로 다르게 보기로 해요 | Let's agree to disagree on this one. | 정하지 않아도 되는 일에만 써요 |

## 왜 이렇게 돼요?

1. **알아들었다는 신호가 있어야 다음 말이 들려요.** 신호가 없으면 상대는 같은 말을 더 크게 되풀이해요.
2. **걱정은 함께 풀 수 있지만 판정은 맞서야 해요.** "That's a bad idea"는 상대가 막아야 할 말이고, "My concern is the payment test"는 같이 들여다볼 수 있는 말이에요.
3. **연구에서도 비슷한 모습이 보여요.** 반대 의견을 대하는 말투를 살핀 2020년 연구에서, 상대의 말을 알아주고 단정을 줄여 쓴 사람은 함께 일하고 싶은 상대로 꼽혔고 글도 더 설득력 있게 여겨졌어요. 다만 글로 주고받은 상황을 주로 본 것이라, 모든 대화에 그대로 맞는다고 할 수는 없어요.

## 네이티브 팁

- **but 대신 and를 써 봐요.** "That's a fair point, **and** I'm worried about the test." but은 앞의 칭찬을 지워 버리지만, and는 둘을 나란히 둬요.
- **세기를 낮추는 작은 말을 얹어요.** "a little", "a bit", "I think", "maybe". 한 문장에 하나면 돼요. 셋이 겹치면 무슨 말인지 흐려져요.
- **"Yeah, no, …"를 들어도 당황하지 마세요.** '무슨 말인지 알겠는데, 저는 아니에요'예요. 받아 주고 반대하는 일을 두 단어로 하는 거예요.

## 이럴 땐 조심해요

- **"With all due respect"는 싸움을 여는 말로 들리기 쉬워요.** 사전에는 정중한 반대라고 나오지만, 실제로는 뒤에 센 말이 올 신호로 여겨져요. "I see it a bit differently"가 안전해요.
- ***You don't understand*라고 하지 않아요.** 내가 덜 설명했을 수도 있어요. "Let me explain it better"예요.
- ***I understand, but …*을 버릇처럼 쓰지 않아요.** 무엇을 이해했는지 빠지면 '됐고요'로 들려요. 상대의 까닭을 한 번 말해 줘요.
- ***Actually, …*로 문장을 열 때 조심해요.** 바로잡아 주겠다는 느낌이 나요.

::: edge
공감하며 말하라는 건 **돌려 말하라는 뜻이 아니에요.** 안전, 돈, 법처럼 물러설 수 없는 일은 받아 준 다음 분명하게 끝내요. "I hear you, and I can't agree to this. The payment test has to pass first." 무례한 말이나 차별하는 말에는 공감부터 하지 않아도 돼요. "I'm not okay with that"이면 충분해요.
:::

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**사람을 겨누는 말**

- "You're wrong."
- "You always rush."
- "That makes no sense."
- 상대가 할 일: 나를 지키기
:::
::: col
**일을 겨누는 말**

- "I see it a bit differently."
- "I'm worried about the time."
- "Can you walk me through it?"
- 상대가 할 일: 함께 풀기
:::
::::

주어를 보세요. 왼쪽은 **You**로, 오른쪽은 **I**나 질문으로 시작해요. 말문이 막히면 주어부터 바꿔요.

## 스스로 확인해 봐요

영어를 가리고, 먼저 상대의 까닭을 한마디로 말한 다음 반대해 보세요.

::: check
"Let's cancel the weekly meeting. It's a waste of time." 나는 짧게라도 남기고 싶어요.

I can see why it feels that way. It often runs long. What if we keep it to 15 minutes? 까닭을 알아주고 대안을 냈어요.
:::

::: check
상대의 말이 반쯤 맞아요. 가격이 비싸다는 건 맞지만, 싼 것은 금방 고장 나요.

That's a fair point about the price. My concern is that the cheaper one breaks easily.
:::

::: check
"That's a bad idea."를 일을 겨누는 말로 바꿔 보세요.

I'm not sure about that. What happens if …? 무엇이 걱정되는지 질문에 담으면 상대가 답할 수 있어요.
:::

::: check
안 보고 해 보기: 최근에 생각이 달랐던 일을 하나 떠올려, 받아 주기, 같은 목표, 걱정, 대안을 영어 네 마디로 말해 보세요.

I see where you're coming from. We both want …. My concern is …. What if we …? 틀에 내 이야기를 채우면 돼요. 상대 역을 맡아 답도 해 보면 더 좋아요.
:::
