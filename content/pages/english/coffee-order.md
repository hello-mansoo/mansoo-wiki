---
{
  "title": "카페에서 커피 주문하기",
  "titleEn": "Ordering Coffee",
  "summary": "스타벅스 같은 카페에서 크기를 고르고, 우유와 샷을 바꾸고, 이름을 불러 주는 영어예요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["cafe","coffee","ordering","customizing"],
  "links": [
    {"to":"english/ordering","kind":"then","reason":"식당은 앉아서 직원이 여러 번 오가고, 카페는 계산대에서 한 번에 끝나요. 같은 Can I get이 자리에 따라 어떻게 길어지는지 이어서 봐요."},
    {"to":"english/making-requests","kind":"applies","reason":"Can I get과 Could you do that with oat milk는 둘 다 작은 부탁이에요. 부탁의 크기에 말의 길이를 맞춘다는 기준이 그대로 쓰여요."},
    {"to":"english/buying-time","kind":"related","reason":"바리스타는 정해진 질문을 아주 빨리 말해요. 못 알아들었을 때 Sorry? 한마디로 놓친 부분만 다시 듣는 법을 그 문서에서 봐요."}
  ],
  "sources": [
    {"title":"Ordering in a café","url":"https://learnenglish.britishcouncil.org/free-resources/listening/a1/ordering-cafe","publisher":"British Council LearnEnglish","kind":"course","accessed":"2026-12-27"},
    {"title":"to go: Is that for here or to go?","url":"https://dictionary.cambridge.org/dictionary/english/to-go","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-27"},
    {"title":"shot: a shot of espresso","url":"https://dictionary.cambridge.org/dictionary/english/shot","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"VERIFY: Starbucks cup sizes (Tall 12, Grande 16, hot Venti 20, cold Venti 24 fl oz)","url":"https://www.10tv.com/article/news/verify/food-verify/starbucks-coffee-hot-cup-sizes-liquid-volume-amount-facebook-tiktok-claim-fact-check/536-0903b036-e0c9-4cca-b660-22db2b113a90","publisher":"10TV VERIFY","kind":"article","accessed":"2026-12-30"},
    {"title":"Services Americans do and don't tip for, and how much","url":"https://www.pewresearch.org/2023/11/09/services-americans-do-and-dont-tip-for-and-how-much/","publisher":"Pew Research Center","kind":"data","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

뒤에 줄이 길어요. 바리스타가 빠르게 물어요. "Hi, what can I get started for you?" 아는 단어뿐인데 순간 멍해져요. 겨우 "Americano"라고 했더니 질문이 더 쏟아져요. "Hot or iced? What size? For here or to go? Room for cream?"

카페 영어가 어려운 건 단어 때문이 아니라 **질문이 여러 번 나뉘어 오기 때문**이에요. 그런데 질문은 늘 같아요. 처음부터 크기, 온도, 음료를 한 줄로 말하면 질문이 반으로 줄어요.

## 이름부터 알고 가요

- **Can I get a …?**: 주문의 시작이에요. 뒤에 원하는 것을 다 붙여요.
- **iced**: 얼음이 든 음료예요. ice가 아니라 끝에 d가 붙어요.
- **shot**: 에스프레소 한 번 뽑은 양이에요. 샷 추가는 an extra shot이에요.
- **light / extra / no**: 적게, 더, 빼고예요. 얼음, 거품, 시럽 앞에 붙이면 돼요.
- **room**: 컵 위에 남겨 두는 빈자리예요. 우유나 크림을 넣을 공간이에요.

## 한 칸씩 따라가 봐요

유나(지어낸 사람이에요)가 스타벅스에서 커피를 주문해요.

::: sketch
```json
{"kind": "frames", "caption": "유나의 커피: 주문해서 받을 때까지", "width": 480, "height": 272, "frames": [{"title": "한 줄로 주문", "note": "**크기 → 온도 → 음료** 순서예요. iced의 d를 잊지 마세요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "주문", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "바꾸기", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "이름", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "받기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Hi, can I get a grande", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "iced latte, please?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "그란데 아이스 라테 한 잔 주세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "바리스타가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "크기, 온도, 음료를 한 번에 적어요.", "tone": "ink", "size": 17}], "guess": {"ask": "우유를 귀리 우유로 바꾸고 싶어요. 어떤 말일까요?", "choices": ["Change milk to oat.", "With oat milk, please.", "I hate milk."], "answer": ["With oat milk, please."]}}, {"title": "우유 바꾸기", "note": "**do that with …**는 '방금 그걸 …로 해 주세요'예요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "주문", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "바꾸기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "이름", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "받기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could you do that with oat milk?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "귀리 우유로 해 주실 수 있어요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "바리스타가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Sure, no problem.”", "tone": "ink", "size": 17}], "guess": {"ask": "'샷 추가'는 영어로?", "choices": ["service shot", "one more gun", "an extra shot"], "answer": ["an extra shot"]}}, {"title": "샷과 얼음", "note": "**extra**는 더, **light**는 적게예요. 거품에도 시럽에도 붙어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "주문", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "바꾸기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "이름", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "받기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "And an extra shot,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "with light ice, please.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "샷 하나 추가하고 얼음은 조금만요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "바리스타가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "컵에 두 가지를 더 적어요.", "tone": "ink", "size": 17}]}, {"title": "이게 다예요", "note": "**That's it**은 '이게 다예요'예요. 여기까지 말하면 질문이 끝나요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "주문", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "바꾸기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "이름", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "받기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "That's it. To go, please.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "이게 다예요. 가져갈게요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "바리스타가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Can I get a name for that?”", "tone": "ink", "size": 17}]}, {"title": "이름", "note": "음료가 나왔을 때 부르려고 물어요. 한 글자씩 불러 주면 편해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "주문", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "바꾸기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "이름", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "받기", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It's Yuna. Y, U, N, A.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "유나예요. Y, U, N, A.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "바리스타가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "컵에 이름을 적어요.", "tone": "ink", "size": 17}], "guess": {"ask": "아이스를 시켰는데 뜨거운 게 나왔어요. 어떤 말이 좋을까요?", "choices": ["You made it wrong.", "I ordered an iced one.", "Hot is no."], "answer": ["I ordered an iced one."]}}, {"title": "뜨거운 게 나왔어요", "note": "누가 틀렸는지 말하지 않고 **내가 시킨 것**을 말해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "주문", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "바꾸기", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "이름", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "받기", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Sorry, I think this one's hot.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "I ordered an iced one.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "이건 뜨거운 것 같아요. 저는 아이스요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "바리스타가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Oh, sorry about that!” 다시 만들어요.", "tone": "ink", "size": 17}]}]}
```
:::

첫마디가 가장 길고 뒤로 갈수록 짧아져요. **크기 + 온도 + 음료**를 먼저 던지고, 바꾸고 싶은 것을 하나씩 얹었어요.

컵 크기와 카운터에서 쓰는 낱말도 짚어 봐요.

::: sketch
```json
{"kind": "frames", "caption": "컵 크기와 딸린 것들", "width": 480, "height": 308, "frames": [{"title": "small", "note": "가게마다 다르지만 **12온스**(약 355 ml)가 많아요. 이름이 tall인 곳도 있어요.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "red"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "red", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "small", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Can I get a small latte?", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 170, "y": 260, "label": "작은 컵", "tone": "ink", "size": 18}]}, {"title": "medium", "note": "**16온스**쯤이에요. 스타벅스에서는 grande라고 해요.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "red"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "red", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "medium", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "A medium, please.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 170, "y": 260, "label": "중간 컵", "tone": "ink", "size": 18}], "guess": {"ask": "컵 이름이 생각나지 않아요. 어디서나 통하는 말은?", "choices": ["large", "long", "high"], "answer": ["large"]}}, {"title": "large", "note": "**20온스**쯤이에요. 스타벅스에서는 venti예요. 어디서나 large라고 해도 통해요.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "red"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "red", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "large", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Make it a large, please.", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 170, "y": 260, "label": "큰 컵", "tone": "ink", "size": 18}]}, {"title": "lid", "note": "가져가는 컵의 **뚜껑**이에요.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "red"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "lid", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Could I get a lid?", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 170, "y": 260, "label": "뚜껑", "tone": "ink", "size": 18}], "guess": {"ask": "컵이 뜨거워요. 두르는 종이는?", "choices": ["a belt", "a sleeve", "a scarf"], "answer": ["a sleeve"]}}, {"title": "sleeve", "note": "옷의 소매와 같은 낱말이에요. **cup holder**는 차 안의 컵 꽂이예요.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "red"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "gray", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "sleeve", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Can I have a sleeve?", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 170, "y": 260, "label": "컵 홀더", "tone": "ink", "size": 18}]}, {"title": "straw", "note": "**straw**는 원래 지푸라기예요.", "add": [{"id": "s", "type": "box", "x": 40, "y": 124, "w": 54, "h": 80, "tone": "gray"}, {"id": "st", "type": "text", "x": 47.0, "y": 224, "label": "12 oz", "tone": "gray", "size": 15}, {"id": "m", "type": "box", "x": 124, "y": 98, "w": 60, "h": 106, "tone": "gray"}, {"id": "mt", "type": "text", "x": 134.0, "y": 224, "label": "16 oz", "tone": "gray", "size": 15}, {"id": "l", "type": "box", "x": 216, "y": 70, "w": 66, "h": 134, "tone": "gray"}, {"id": "lt", "type": "text", "x": 229.0, "y": 224, "label": "20 oz", "tone": "gray", "size": 15}, {"id": "lid", "type": "box", "x": 210, "y": 56, "w": 78, "h": 14, "tone": "gray"}, {"id": "slv", "type": "box", "x": 212, "y": 112, "w": 74, "h": 46, "tone": "gray"}, {"id": "ice", "type": "box", "x": 356, "y": 90, "w": 62, "h": 114, "tone": "gray"}, {"id": "str", "type": "line", "x": 396, "y": 90, "x2": 410, "y2": 40, "tone": "red", "width": 4}, {"id": "icet", "type": "text", "x": 360, "y": 224, "label": "iced", "tone": "gray", "size": 15}, {"id": "name", "type": "text", "x": 24, "y": 262, "label": "straw", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 24, "y": 294, "label": "Where are the straws?", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 170, "y": 260, "label": "빨대", "tone": "ink", "size": 18}]}]}
```
:::

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **latte** 라떼 | **라**테이 [ˈlɑˌteɪ] | A hot latte, please. (따뜻한 라떼 주세요.) |
| **vanilla** 바닐라 | 버**닐**러 [vəˈnɪlə] | With vanilla syrup? (바닐라 시럽 넣어서요?) |
| **Americano** 아메리카노 | 어메리**카**노 [əˌmɛrɪˈkɑnoʊ] | One iced Americano. (아이스 아메리카노 하나요.) |
| **decaf** 디카페인 | **디**캐프 [ˈdikæf] | Is this decaf? (이거 디카페인이에요?) |
| **oat** 귀리 (oat milk) | **오**우트 [oʊt] | Can I get oat milk? (귀리 우유로 돼요?) |
| **pastry** 빵, 페이스트리 | **페**이스트리 [ˈpeɪstri] | Any pastries left? (빵 남은 거 있어요?) |
| **for here or to go** 드시고 가세요, 가져가세요? | 포히어오어터**고** | Is that for here or to go? (드시고 가세요, 포장이세요?) |
| **can I get a** … 주세요 | 캐나이**게**러 | Can I get a small coffee? (작은 커피 주세요.) |

## 골라 쓰는 표현

### 크기와 음료

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 아이스 아메리카노 톨이요 | Can I get a tall iced americano, please? | 크기, 온도, 음료 순서예요 |
| 따뜻한 걸로요 | Hot, please. | "Hot or iced?"에 대한 답이에요 |
| 그냥 커피 주세요 | Just a regular coffee, please. / A drip coffee, please. | 에스프레소 음료가 아니라 내려 둔 커피예요 |
| 카페인 없는 걸로요 | Can I get that decaf? | '디카페인'을 짧게 decaf라고 해요 |
| 뭐가 맛있어요? | What do you recommend? / What's good here? | 뒤는 더 편한 말이에요 |

스타벅스 크기는 이름이 따로 있어요. 톨(Tall)은 약 355ml(12온스), 그란데(Grande)는 약 473ml(16온스)예요. 벤티(Venti)는 뜨거우면 약 591ml(20온스), 차가우면 얼음 자리까지 약 710ml(24온스)예요. 다른 카페에서는 small, medium, large면 돼요.

### 바꾸기

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 우유를 귀리 우유로요 | With oat milk, please. / Could you do that with oat milk? | 주문 끝에 붙이거나 따로 물어요 |
| 샷 하나 추가요 | Can I add an extra shot? | 돈이 더 들 수 있어요 |
| 얼음 조금만요 | Light ice, please. | 얼음을 빼면 no ice예요 |
| 덜 달게 해 주세요 | Half the syrup, please. / Can you make it less sweet? | 앞이 더 분명해요 |
| 휘핑크림 빼고요 | No whip, please. | whipped cream을 줄인 말이에요 |

### 받을 때와 앉을 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 이거 제 거 아닌 것 같아요 | Sorry, I think I ordered an iced one. | 내가 시킨 것을 말해요 |
| 물 한 잔 주실 수 있어요? | Could I get a cup of water, please? | 많은 카페에서 그냥 줘요 |
| 와이파이 비밀번호가 뭐예요? | What's the Wi-Fi password? | 영수증에 적힌 곳도 있어요 |
| 이 의자 써도 돼요? | Is anyone using this chair? | 비었으면 상대가 No라고 해요 |

## 네이티브 팁

- **한 줄에 다 담아요.** 단골은 "Can I get a grande iced latte with oat milk, to go?"처럼 한 번에 말해요. 크기 → 온도 → 음료 → 바꿀 것 → 가져갈지, 이 순서면 되묻는 일이 거의 없어요.
- **medium이라고 해도 다 알아들어요.** 스타벅스에서 tall, grande가 안 떠오르면 "medium"이면 충분해요. 원어민도 그렇게 해요.
- **커피용 이름을 따로 쓰기도 해요.** 이름이 어려우면 "It's Sam"처럼 짧은 이름을 대요. 거짓말이라기보다 진동벨 번호 같은 거예요.
- **계산대 화면의 팁은 골라도 되고 안 골라도 돼요.** 미국 조사에서 카페에서 늘, 또는 자주 팁을 낸다는 사람은 넷 중 하나쯤이었어요. No tip을 눌러도 실례가 아니에요.

## 이럴 땐 조심해요

- ***Ice americano*가 아니라 iced예요.** d 소리가 약해서 안 들릴 뿐이에요.
- **"Room for cream?"은 방 이야기가 아니에요.** 크림 넣을 자리를 남길까요예요. 블랙으로 마시면 "No room, thanks"라고 해요.
- ***Take out*보다 to go예요.** take-out은 음식을 가져가는 일을 가리키는 말이고, 미국 계산대에서는 "To go, please"가 바로 통해요. 영국에서는 takeaway예요.
- **"I can help whoever's next"는 나를 부르는 말일 수 있어요.** '다음 분이요'예요. 줄 맨 앞이면 앞으로 가요.

::: edge
우유나 견과류 알레르기가 있으면 바꾸는 말만으로는 모자라요. "I'm allergic to milk, so could you use a clean pitcher?"처럼 **알레르기**라는 말을 꼭 넣어요. 그래야 취향이 아니라 안전 문제로 들어요.
:::

## 스스로 확인해 봐요

영어를 가리고, 상황만 보고 소리 내어 말해 보세요.

::: check
"아이스 라테 그란데 한 잔이요. 가져갈게요."

Can I get a grande iced latte to go, please? 다른 카페라면 grande 대신 medium이에요.
:::

::: check
얼음은 조금만, 샷은 하나 더 넣고 싶어요.

Light ice and an extra shot, please. 둘을 and로 이으면 돼요.
:::

::: check
"Room for cream?" 블랙으로 마실 거예요.

No room, thanks. 가득 채워 달라는 뜻이 돼요.
:::

::: check
안 보고 해 보기: 내가 늘 마시는 음료를 한 줄로 말해 보세요. 크기, 온도, 음료, 바꿀 것 하나, 가져갈지예요.

예를 들어 Can I get a large iced americano with an extra shot, to go? 한 줄이 입에 붙으면 뒤에 줄이 길어도 떨리지 않아요.
:::
