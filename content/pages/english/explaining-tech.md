---
{
  "title": "기술을 쉽게 설명하기",
  "titleEn": "Explaining Technical Things",
  "summary": "개발자가 아닌 사람에게 한 줄 요약, 비유, 영향, 다음 할 일 순서로 기술을 풀어 말해요",
  "kind": "concept",
  "difficulty": 3,
  "tags": ["tech","work","analogy","explaining"],
  "links": [
    {"to":"english/presenting","kind":"builds_on","reason":"발표에서 익힌 길잡이 말 위에 내용을 푸는 말을 얹어요. What this means is가 여기서는 영향을 말하는 자리로 이어져요."},
    {"to":"cs/caching-where","kind":"applies","reason":"이 문서의 예로 쓴 캐시가 실제로 어떻게 움직이는지 볼 수 있어요. 원리를 알아야 비유가 어디까지 맞는지도 말할 수 있어요."},
    {"to":"english/asking-questions","kind":"related","reason":"설명한 뒤에 Do you understand? 대신 Does that make sense?라고 묻는 까닭이 그 문서에 있어요. 책임을 듣는 사람에게 넘기지 않는 말이에요."},
    {"to":"philosophy/conclusion-first","kind":"related","reason":"듣는 사람에게 필요한 결론을 먼저 말하고 원리는 물어볼 때 꺼내는 순서가 같아요."}
  ],
  "sources": [
    {"title":"Technical Writing One: Audience (curse of knowledge)","url":"https://developers.google.com/tech-writing/one/audience","publisher":"Google for Developers","kind":"course","accessed":"2026-12-30"},
    {"title":"Brain Lessons: \"Tappers\" and the Curse of Knowledge (Newton, 1990)","url":"https://law.temple.edu/aer/2021/03/02/brain-lessons-tappers-and-the-curse-of-knowledge/","publisher":"Temple University Beasley School of Law","kind":"article","accessed":"2026-12-30"},
    {"title":"workaround","url":"https://dictionary.cambridge.org/dictionary/english/workaround","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"dumb something down (disapproving)","url":"https://dictionary.cambridge.org/dictionary/english/dumb-down","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"Plain language guide series","url":"https://digital.gov/guides/plain-language","publisher":"Digital.gov, US General Services Administration","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

어제 두 시간 동안 고객이 옛날 가격을 봤어요. 영업팀의 Dana가 물어요. "What happened?" 개발자는 정확하게 답해요. *We had a cache invalidation issue after the deploy, so stale data was served from Redis.*

틀린 말은 하나도 없어요. 그런데 Dana는 고객에게 전할 말을 하나도 얻지 못했어요. 영어가 부족해서가 아니에요. 한국어로 말해도 똑같이 막혀요. 필요한 건 더 어려운 단어가 아니라 **듣는 사람의 질문에 맞춘 순서**예요.

## 이름부터 알고 가요

- **in plain English**: 쉬운 말로 하면이에요. 영어로 말하라는 뜻이 아니라 전문 용어를 빼라는 뜻이에요.
- **analogy**: 비유예요. "Think of it as …"로 열어요.
- **jargon**: 그 분야 사람끼리만 통하는 말이에요.
- **impact**: 영향이에요. 누가, 무엇을, 얼마 동안 겪었는지예요.
- **workaround**: 완전히 고치기 전에 쓰는 임시 방법이에요.
- **under the hood**: 자동차 덮개 아래, 곧 겉에서 안 보이는 속 이야기예요.

## 처음엔 이렇게 생겼어요

말하기 전에 듣는 사람의 질문부터 적어 봐요. 같은 일도 듣는 사람마다 묻는 게 달라요.

| 듣는 사람 | 알고 싶은 것 | 먼저 할 말 |
|---|---|---|
| 영업팀 Dana | 고객에게 뭐라고 하지? | 무슨 일이었고 지금은 괜찮은지 |
| 팀장 | 또 일어날까? | 원인과 막을 방법 |
| 옆자리 개발자 | 어디를 고쳤지? | 캐시와 배포 순서 |

오늘은 첫 줄, Dana에게 설명해요. 개발자 준(지어낸 사람이에요)이 처음 한 말은 이랬어요.

> We had a cache invalidation issue after the deploy, so stale data was served.

## 한 칸씩 따라가 봐요

준이 같은 일을 다시 설명해요. 한 마디마다 Dana가 무엇을 할 수 있게 되는지 보세요.

::: sketch
```json
{"kind": "frames", "caption": "준의 두 번째 설명: 한 마디마다 Dana가 할 수 있게 되는 것", "width": 480, "height": 272, "frames": [{"title": "짧게 말하면", "note": "**The short version**으로 열어요. 끝났다는 말이 먼저예요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "한 줄", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "비유", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "영향", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "다음", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "The short version: some people", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "saw an old price. It's fixed.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "몇 분이 옛 가격을 봤고, 지금은 고쳤어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Dana가 이제 할 수 있는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "일단 안심하고 계속 들어요.", "tone": "ink", "size": 17}], "guess": {"ask": "Dana는 개발자가 아니에요. 왜 그랬는지 어떻게 열까요?", "choices": ["Think of it as ...", "Obviously, Redis ...", "It's a bug."], "answer": ["Think of it as ..."]}}, {"title": "비유 열기", "note": "**Think of …**는 비유를 여는 틀이에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "한 줄", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "비유", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "영향", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "다음", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Think of a sticky note", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "with the price on it.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "가격을 적어 둔 메모지를 떠올려 보세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Dana가 이제 할 수 있는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "머릿속에 그림이 생겼어요.", "tone": "ink", "size": 17}]}, {"title": "비유로 원인까지", "note": "캐시라는 말 없이 **원인**을 말했어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "한 줄", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "비유", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "영향", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "다음", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "We changed the price,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "but not the sticky note.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "가격은 바꿨는데 메모지를 안 바꿨어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Dana가 이제 할 수 있는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "왜 그랬는지 남에게도 말할 수 있어요.", "tone": "ink", "size": 17}], "guess": {"ask": "원인은 전해졌어요. Dana가 다음으로 알고 싶은 것은?", "choices": ["who, and how long", "which server", "whose mistake"], "answer": ["who, and how long"]}}, {"title": "누가, 얼마나", "note": "**about**을 붙여 둥근 숫자로 말해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "한 줄", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "비유", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "영향", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "다음", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It lasted about two hours.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "About 200 people saw it.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "두 시간쯤, 200명쯤이 봤어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Dana가 이제 할 수 있는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "얼마나 큰일인지 가늠해요.", "tone": "ink", "size": 17}]}, {"title": "다음 할 일", "note": "**honor**는 여기서 '그 가격을 지켜 드리다'예요. 할 말을 손에 쥐여 줘요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "한 줄", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "비유", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "영향", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "다음", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "We'll honor the lower price.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "You can tell customers that.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "낮은 가격으로 해 드려요. 그렇게 전하세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Dana가 이제 할 수 있는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "고객에게 바로 전화할 수 있어요.", "tone": "ink", "size": 17}], "guess": {"ask": "설명이 끝났어요. 어떻게 확인할까요?", "choices": ["Do you understand?", "Does that make sense?", "It's easy, right?"], "answer": ["Does that make sense?"]}}, {"title": "깊이 고르기", "note": "설명한 **내가** 책임지는 말로 물어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "한 줄", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "비유", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "영향", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "다음", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Does that make sense?", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Want the details?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "이해되셨을까요? 더 자세히 할까요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "Dana가 이제 할 수 있는 것", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“That's enough, thanks!”", "tone": "ink", "size": 17}]}]}
```
:::

캐시라는 말은 한 번도 안 나왔어요. 그래도 Dana는 고객에게 전화를 걸 수 있어요. **한 줄 → 비유 → 영향 → 다음**이에요. 원리가 궁금한 사람은 그다음에 물어봐요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **basically** 쉽게 말하면 | **베**이시클리 [ˈbeɪsɪkli] | It's basically a list. (쉽게 말하면 목록이에요.) |
| **analogy** 비유 | 어**낼**러지 [əˈnælədʒi] | Let me use an analogy. (비유를 들어 볼게요.) |
| **technical** 기술적인 | **테**크니컬 [ˈtɛknɪkəl] | It's a technical problem. (기술적인 문제예요.) |
| **issue** 문제 | **이**슈 [ˈɪʃu] | We found the issue. (문제를 찾았어요.) |
| **temporary** 임시의 | **템**퍼레리 [ˈtɛmpəˌrɛri] | It's a temporary fix. (임시로 고친 거예요.) |
| **affect** 영향을 주다 | 어**펙**트 [əˈfɛkt] | Who does it affect? (누가 영향을 받아요?) |
| **workaround** 임시 방법 | **워**커라운드 | Is there a workaround? (당장 쓸 방법이 있어요?) |
| **think of it as** …라고 생각해요 | **씽**커비래즈 | Think of it as a notepad. (메모지라고 생각해요.) |

## 골라 쓰는 표현

### 쉽게 풀 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 짧게 말하면요 | The short version is … | 가장 먼저 꺼내요 |
| …라고 생각하시면 돼요 | Think of it as a notepad on your desk. | 비유를 여는 틀이에요 |
| …와 비슷한데요, 다만 | It's like a library, except it's much faster. | except로 다른 점까지 말해요 |
| 쉽게 말하면요 | In plain English, … / Basically, … | 뒤는 너무 자주 쓰면 말버릇이 돼요 |
| 속을 들여다보면요 | Under the hood, it … | 상대가 더 알고 싶어 할 때만 해요 |

### 문제와 영향을 말할 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 한 시간쯤 서비스가 멈췄어요 | The site was down for about an hour. | down은 '작동하지 않는'이에요 |
| 고객 200명쯤이 겪었어요 | It affected about 200 customers. | 숫자가 불안을 줄여 줘요 |
| 데이터는 잃지 않았어요 | No data was lost. | 가장 걱정하는 것을 먼저 덜어 줘요 |
| 원인을 찾고 있어요 | We're still looking into it. | 모를 때는 모른다고 해요 |
| 고쳤어요 | It's fixed. / The fix is live. | 뒤는 '적용까지 됐어요'예요 |
| 당분간은 이렇게 하세요 | For now, the workaround is to refresh the page. | 지금 할 수 있는 일을 줘요 |

### 고르고 확인할 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 빠른 대신 비싸요 | It's faster, but it costs more. That's the trade-off. | trade-off는 하나를 얻고 하나를 내주는 일이에요 |
| 대충 2주쯤이요 | Ballpark, two weeks. | '어림잡아'예요. 약속이 아니라는 뜻도 담겨요 |
| 이해되셨을까요? | Does that make sense? | 설명한 내가 책임지는 말이에요 |
| 더 자세히 말할까요? | Do you want the details, or is that enough? | 상대가 깊이를 골라요 |

## 왜 이렇게 돼요?

1. **아는 사람은 모르는 상태를 잊어요.** 이걸 지식의 저주(curse of knowledge)라고 해요. 1990년 스탠퍼드의 한 실험에서 사람들이 노래를 떠올리며 책상을 두드렸어요. 두드린 사람은 절반은 맞힐 거라고 했지만, 120곡 가운데 맞힌 건 3곡이었어요. 두드리는 사람 머릿속에만 노랫소리가 있었던 거예요. 전문 용어도 똑같아요.
2. **비유는 이미 있는 그림을 빌려요.** 캐시를 처음부터 설명하면 새로 배워야 하지만, 책상 위 메모지는 모두가 알아요.
3. **영향이 있어야 움직일 수 있어요.** Dana에게 필요한 건 원리가 아니라 고객에게 할 말이에요.
4. **깊이는 듣는 사람이 골라요.** 처음부터 다 말하면 어디가 중요한지 묻혀요. 짧게 하고 물어보면 딱 필요한 만큼만 깊어져요.

## 네이티브 팁

- **"So, imagine you …"로 듣는 사람을 넣어요.** "Imagine you wrote a price on a sticky note, and then the price changed." 설명이 장면이 돼요.
- **모르는 사이에 배려하는 말은 "Stop me if you know this"예요.** '아시는 거면 말씀해 주세요'예요. 상대를 낮춰 보지 않으면서 쉬운 데서 시작할 수 있어요.
- **숫자는 둥글게 말해요.** "about an hour", "roughly 200 people"이면 충분해요. 정확한 숫자는 나중에 글로 보내요.

## 이럴 땐 조심해요

- **"Let me dumb it down for you"는 절대 하지 않아요.** '당신 수준에 맞춰 줄게요'로 들려요. "Let me put it another way"가 같은 일을 해요.
- ***It's easy*나 *Obviously*를 빼요.** 못 알아들은 사람은 더 묻지 못하게 돼요.
- ***It's a bug*로 끝내지 않아요.** 비개발자에게는 아무 정보가 없어요. 무엇이 안 됐는지로 바꿔요. "The price didn't update."
- **약속하지 않은 날짜를 말하지 않아요.** "Ballpark, two weeks"도 듣는 쪽에서는 날짜가 돼요. "I'll confirm by Thursday"를 붙여요.

::: edge
비유는 어디선가 꼭 어긋나요. 메모지는 사람이 고쳐 쓰지만 캐시는 정해진 시간이 지나면 저절로 버려지기도 해요. 상대가 비유로 결정을 내리려고 하면 멈춰요. "The notepad picture stops working here. What actually happens is …" 비유는 문을 여는 데까지만 써요.
:::

## 비슷한 것과 견줘 봐요

:::: compare
::: col
**개발자에게**

- "We forgot to invalidate the cache after the deploy."
- 원인과 고친 곳부터 말해요
- 용어가 오히려 빨라요
- 질문: "How did we miss it?"
:::
::: col
**개발자가 아닌 사람에게**

- "Some customers saw an old price for two hours. It's fixed."
- 영향과 지금 상태부터 말해요
- 용어는 비유로 바꿔요
- 질문: "What do I tell customers?"
:::
::::

둘 가운데 하나가 더 똑똑한 설명은 아니에요. 용어를 다 뺀 말은 개발자에게는 오히려 흐릿해요.

## 스스로 확인해 봐요

::: check
*The API is returning 500s.*를 영업팀에게 다시 말해 보세요.

The app can't load orders right now. We're working on it, and I'll update you in 30 minutes. 500은 서버가 요청을 처리하지 못했다는 뜻이에요. 듣는 사람에게는 무엇이 안 되는지가 필요해요.
:::

::: check
"데이터는 잃지 않았고, 고객 50명쯤이 영향을 받았어요."

No data was lost. It affected about 50 customers. 가장 걱정할 것을 먼저 덜어 줬어요.
:::

::: check
설명을 마쳤어요. 상대가 이해했는지 어떻게 물을까요?

Does that make sense? 또는 Do you want the details, or is that enough? *Do you understand?*는 시험하는 말처럼 들려요.
:::

::: check
안 보고 해 보기: 요즘 하는 일 하나를 골라 개발자가 아닌 친구에게 영어 네 마디로 설명해 보세요. 한 줄, 비유, 영향, 다음이에요.

말한 다음 친구에게 되물어요. How would you explain it to someone else? 친구가 한 말에 용어가 하나도 없는데 뜻이 맞으면 잘 설명한 거예요.
:::
