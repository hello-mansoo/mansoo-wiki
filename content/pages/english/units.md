---
{
  "title": "단위 읽고 어림하기",
  "titleEn": "Units in English",
  "summary": "인치, 피트, 마일, 파운드, 온스, 갤런, 화씨. 읽는 법과 머릿속으로 바꾸는 법이에요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["units","numbers","travel","measurement"],
  "links": [
    {"to":"english/numbers-and-versions","kind":"builds_on","reason":"숫자를 끊어 읽는 법을 알면 단위는 뒤에 한마디만 붙이면 돼요. 소수와 분수 읽기도 거기서 가져와요."},
    {"to":"physics/quantities-units-vectors","kind":"related","reason":"미터와 킬로그램이 어떻게 정해졌는지는 물리 문서에 있어요. 여기 나온 피트와 파운드도 결국 그 값으로 정의돼요."},
    {"to":"english/gas-station","kind":"applies","reason":"갤런과 마일은 주유소와 도로에서 가장 먼저 만나요. 어림하는 법을 알면 값이 싼지 비싼지도 감이 와요."},
    {"to":"english/coffee-order","kind":"applies","reason":"커피 크기는 온스로 적혀 있어요. 12온스가 얼마만큼인지 알면 크기를 고르기 쉬워요."}
  ],
  "sources": [
    {"title":"NIST Guide to the SI, Appendix B.8: Factors for Units Listed Alphabetically","url":"https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8","publisher":"National Institute of Standards and Technology","kind":"official","accessed":"2026-12-30"},
    {"title":"stone","url":"https://dictionary.cambridge.org/dictionary/english/stone","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"Body temperature norms","url":"https://medlineplus.gov/ency/article/001982.htm","publisher":"MedlinePlus, US National Library of Medicine","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

미국 날씨 앱에 90°라고 떠요. 카페에는 12 oz, 표지판에는 Exit 2 miles, 상대는 키가 five-seven이래요. 낱말은 아는데 **크기가 떠오르지 않아요.**

정확한 환산은 휴대폰이 해 줘요. 대화에 필요한 건 두 가지예요. 바로 **읽을 수 있는 것**, 그리고 **대충 얼마만큼인지** 아는 것이에요.

## 이름부터 알고 가요

- **inch (in, ″)**, **foot / feet (ft, ′)**: 길이예요. 12인치가 1피트예요.
- **mile (mi)**: 도로와 달리기의 거리예요. 약 1.6 km예요.
- **pound (lb)**, **ounce (oz)**: 무게예요. 16온스가 1파운드예요. lb라고 쓰고 pound라고 읽어요.
- **fluid ounce (fl oz)**, **cup**, **gallon (gal)**: 부피예요. 음료의 oz는 무게가 아니라 부피예요.
- **Fahrenheit (°F)**, **Celsius (°C)**: 화씨와 섭씨예요.

## 한 칸씩 따라가 봐요

단위마다 떠올릴 물건을 하나씩 정해 둬요. 숫자보다 물건이 오래 남아요.

::: sketch
```json
{"kind": "frames", "caption": "단위마다 떠올릴 물건 하나", "width": 480, "height": 300, "frames": [{"title": "길이: 인치와 피트", "note": "엄지손가락 너비쯤이 **1인치**, 열두 개가 모이면 **1피트**예요.", "add": [{"id": "ru", "type": "box", "x": 40, "y": 96, "w": 384, "h": 44, "tone": "yellow"}, {"id": "m1", "type": "line", "x": 72, "y": 96, "x2": 72, "y2": 118, "tone": "ink"}, {"id": "m2", "type": "line", "x": 104, "y": 96, "x2": 104, "y2": 118, "tone": "ink"}, {"id": "m3", "type": "line", "x": 136, "y": 96, "x2": 136, "y2": 128, "tone": "ink"}, {"id": "m4", "type": "line", "x": 168, "y": 96, "x2": 168, "y2": 118, "tone": "ink"}, {"id": "m5", "type": "line", "x": 200, "y": 96, "x2": 200, "y2": 118, "tone": "ink"}, {"id": "m6", "type": "line", "x": 232, "y": 96, "x2": 232, "y2": 128, "tone": "ink"}, {"id": "m7", "type": "line", "x": 264, "y": 96, "x2": 264, "y2": 118, "tone": "ink"}, {"id": "m8", "type": "line", "x": 296, "y": 96, "x2": 296, "y2": 118, "tone": "ink"}, {"id": "m9", "type": "line", "x": 328, "y": 96, "x2": 328, "y2": 128, "tone": "ink"}, {"id": "m10", "type": "line", "x": 360, "y": 96, "x2": 360, "y2": 118, "tone": "ink"}, {"id": "m11", "type": "line", "x": 392, "y": 96, "x2": 392, "y2": 118, "tone": "ink"}, {"id": "one", "type": "box", "x": 40, "y": 96, "w": 32, "h": 44, "tone": "red"}, {"id": "oi", "type": "text", "x": 30, "y": 84, "label": "1인치", "tone": "red", "size": 16}, {"id": "of", "type": "text", "x": 200, "y": 170, "label": "12인치 = 1피트", "tone": "ink", "size": 18}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "It's twelve inches long.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "30.5 cm쯤이에요.", "tone": "ink", "size": 17}], "guess": {"ask": "키 5′7″은 어떻게 읽을까요?", "choices": ["five point seven", "five seven", "fifty-seven"], "answer": ["five seven"]}}, {"title": "키", "note": "키는 숫자 두 개만 읽어요. **five seven**, 5피트 7인치예요.", "remove": ["ru", "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10", "m11", "one", "oi", "of"], "add": [{"id": "head", "type": "circle", "x": 120, "y": 50, "r": 18, "tone": "ink"}, {"id": "bodyl", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 150, "tone": "ink"}, {"id": "arm", "type": "line", "x": 92, "y": 96, "x2": 148, "y2": 96, "tone": "ink"}, {"id": "leg1", "type": "line", "x": 120, "y": 150, "x2": 98, "y2": 214, "tone": "ink"}, {"id": "leg2", "type": "line", "x": 120, "y": 150, "x2": 142, "y2": 214, "tone": "ink"}, {"id": "hl", "type": "line", "x": 190, "y": 32, "x2": 190, "y2": 214, "tone": "red"}, {"id": "h1", "type": "line", "x": 180, "y": 32, "x2": 200, "y2": 32, "tone": "red"}, {"id": "h2", "type": "line", "x": 180, "y": 214, "x2": 200, "y2": 214, "tone": "red"}, {"id": "ht", "type": "text", "x": 214, "y": 116, "label": "5′7″", "tone": "red", "size": 32}, {"id": "hc", "type": "text", "x": 214, "y": 150, "label": "약 170 cm", "tone": "ink", "size": 18}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "I'm five seven.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "저는 170이에요.", "tone": "ink", "size": 17}]}, {"title": "부피: 캔에서 갤런까지", "note": "캔 음료가 **12온스**, 큰 우유통이나 주유기의 단위가 **갤런**이에요.", "remove": ["head", "bodyl", "arm", "leg1", "leg2", "hl", "h1", "h2", "ht", "hc"], "add": [{"id": "can", "type": "box", "x": 40, "y": 108, "w": 52, "h": 84, "tone": "blue"}, {"id": "cant", "type": "text", "x": 34, "y": 96, "label": "12 oz", "tone": "blue", "size": 16}, {"id": "canm", "type": "text", "x": 34, "y": 214, "label": "355 ml", "tone": "gray", "size": 15}, {"id": "jug", "type": "box", "x": 180, "y": 40, "w": 120, "h": 152, "tone": "red"}, {"id": "neck", "type": "box", "x": 222, "y": 20, "w": 36, "h": 20, "tone": "red"}, {"id": "jugt", "type": "text", "x": 196, "y": 120, "label": "1 gallon", "tone": "red", "size": 18}, {"id": "jugm", "type": "text", "x": 206, "y": 214, "label": "3.8 L", "tone": "gray", "size": 15}, {"id": "rat", "type": "text", "x": 320, "y": 110, "label": "캔 열한 개쯤", "tone": "ink", "size": 17}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "Twelve ounces, please.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "355 ml짜리로 주세요.", "tone": "ink", "size": 17}]}, {"title": "무게: 파운드와 온스", "note": "**1파운드**는 500 g보다 조금 가벼워요. 쓰기는 lb, 읽기는 pound예요.", "remove": ["can", "cant", "canm", "jug", "neck", "jugt", "jugm", "rat"], "add": [{"id": "ham", "type": "box", "x": 50, "y": 74, "w": 110, "h": 60, "label": "1 lb", "tone": "red"}, {"id": "hamt", "type": "text", "x": 54, "y": 164, "label": "약 454 g", "tone": "gray", "size": 16}, {"id": "oz00", "type": "box", "x": 230, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz01", "type": "box", "x": 274, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz02", "type": "box", "x": 318, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz03", "type": "box", "x": 362, "y": 44, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz10", "type": "box", "x": 230, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz11", "type": "box", "x": 274, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz12", "type": "box", "x": 318, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz13", "type": "box", "x": 362, "y": 80, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz20", "type": "box", "x": 230, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz21", "type": "box", "x": 274, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz22", "type": "box", "x": 318, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz23", "type": "box", "x": 362, "y": 116, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz30", "type": "box", "x": 230, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz31", "type": "box", "x": 274, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz32", "type": "box", "x": 318, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "oz33", "type": "box", "x": 362, "y": 152, "w": 38, "h": 30, "tone": "yellow"}, {"id": "ozt", "type": "text", "x": 230, "y": 212, "label": "16온스로 나눠요", "tone": "ink", "size": 17}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "Half a pound of ham, please.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "햄 227 g 주세요.", "tone": "ink", "size": 17}], "guess": {"ask": "2마일은 몇 km쯤일까요?", "choices": ["1.2 km", "3.2 km", "6 km"], "answer": ["3.2 km"]}}, {"title": "거리: 마일", "note": "1마일은 약 **1.6 km**예요. 반을 더하고 조금 더하면 돼요.", "remove": ["ham", "hamt", "oz00", "oz01", "oz02", "oz03", "oz10", "oz11", "oz12", "oz13", "oz20", "oz21", "oz22", "oz23", "oz30", "oz31", "oz32", "oz33", "ozt"], "add": [{"id": "rd", "type": "line", "x": 24, "y": 170, "x2": 456, "y2": 170, "tone": "gray"}, {"id": "sign", "type": "box", "x": 60, "y": 60, "w": 150, "h": 66, "label": "EXIT 2 MILES", "tone": "ink", "size": 16}, {"id": "post", "type": "line", "x": 135, "y": 126, "x2": 135, "y2": 170, "tone": "gray"}, {"id": "mi", "type": "line", "x": 250, "y": 150, "x2": 440, "y2": 150, "tone": "red"}, {"id": "mit", "type": "text", "x": 262, "y": 138, "label": "2마일 = 약 3.2 km", "tone": "red", "size": 17}, {"id": "mph", "type": "text", "x": 262, "y": 206, "label": "65 mph = 105 km/h", "tone": "ink", "size": 17}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "It's two miles away.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "3 km 조금 넘게 가면 돼요.", "tone": "ink", "size": 17}], "guess": {"ask": "90°F는 어떤 날일까요?", "choices": ["끓는 날", "더운 여름날", "쌀쌀한 날"], "answer": ["더운 여름날"]}}, {"title": "온도: 화씨", "note": "**30을 빼고 반**으로 나누면 섭씨에 가까워요. 날씨에만 써요.", "remove": ["rd", "sign", "post", "mi", "mit", "mph"], "add": [{"id": "tube", "type": "box", "x": 210, "y": 30, "w": 30, "h": 190, "tone": "ink"}, {"id": "fh", "type": "text", "x": 150, "y": 24, "label": "°F", "tone": "red", "size": 18}, {"id": "ch", "type": "text", "x": 262, "y": 24, "label": "°C", "tone": "blue", "size": 18}, {"id": "t32", "type": "line", "x": 204, "y": 190, "x2": 246, "y2": 190, "tone": "gray"}, {"id": "f32", "type": "text", "x": 160, "y": 196, "label": "32", "tone": "red", "size": 17}, {"id": "c32", "type": "text", "x": 262, "y": 196, "label": "0", "tone": "blue", "size": 17}, {"id": "w32", "type": "text", "x": 316, "y": 196, "label": "얼어요", "tone": "ink", "size": 16}, {"id": "t50", "type": "line", "x": 204, "y": 156, "x2": 246, "y2": 156, "tone": "gray"}, {"id": "f50", "type": "text", "x": 160, "y": 162, "label": "50", "tone": "red", "size": 17}, {"id": "c50", "type": "text", "x": 262, "y": 162, "label": "10", "tone": "blue", "size": 17}, {"id": "w50", "type": "text", "x": 316, "y": 162, "label": "쌀쌀", "tone": "ink", "size": 16}, {"id": "t72", "type": "line", "x": 204, "y": 116, "x2": 246, "y2": 116, "tone": "gray"}, {"id": "f72", "type": "text", "x": 160, "y": 122, "label": "72", "tone": "red", "size": 17}, {"id": "c72", "type": "text", "x": 262, "y": 122, "label": "22", "tone": "blue", "size": 17}, {"id": "w72", "type": "text", "x": 316, "y": 122, "label": "딱 좋아요", "tone": "ink", "size": 16}, {"id": "t90", "type": "line", "x": 204, "y": 82, "x2": 246, "y2": 82, "tone": "gray"}, {"id": "f90", "type": "text", "x": 160, "y": 88, "label": "90", "tone": "red", "size": 17}, {"id": "c90", "type": "text", "x": 262, "y": 88, "label": "32", "tone": "blue", "size": 17}, {"id": "w90", "type": "text", "x": 316, "y": 88, "label": "더워요", "tone": "ink", "size": 16}, {"id": "t100", "type": "line", "x": 204, "y": 64, "x2": 246, "y2": 64, "tone": "gray"}, {"id": "f100", "type": "text", "x": 160, "y": 70, "label": "100", "tone": "red", "size": 17}, {"id": "c100", "type": "text", "x": 262, "y": 70, "label": "38", "tone": "blue", "size": 17}, {"id": "w100", "type": "text", "x": 316, "y": 70, "label": "아주 더워요", "tone": "ink", "size": 16}, {"id": "en", "type": "text", "x": 24, "y": 254, "label": "It's in the seventies.", "tone": "blue", "size": 21}, {"id": "kor", "type": "text", "x": 24, "y": 284, "label": "20도대 초중반이에요.", "tone": "ink", "size": 17}]}]}
```
:::

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **ounce** 온스 | **아**운스 [aʊns] | It's a twelve-ounce can. (12온스 캔이에요.) |
| **pound** 파운드 | **파**운드 [paʊnd] | I lost five pounds. (5파운드 빠졌어요.) |
| **gallon** 갤런 | **갤**런 [ˈɡælən] | We need a gallon of milk. (우유 1갤런이 필요해요.) |
| **mile** 마일 | **마**일 [maɪl] | I ran three miles. (3마일 뛰었어요.) |
| **Fahrenheit** 화씨 | **패**런하이트 [ˈfɛrənˌhaɪt] | Is that in Fahrenheit? (그거 화씨예요?) |
| **Celsius** 섭씨 | **셀**시어스 [ˈsɛlsiəs] | It's 20 degrees Celsius. (섭씨 20도예요.) |
| **temperature** 온도, 체온 | **템**프러처 [ˈtɛmprətʃər] | What's the temperature? (기온이 몇 도예요?) |
| **five foot seven** 5피트 7인치 | 파이브풋**세**븐 | She's five foot seven. (키가 170쯤이에요.) |

## 골라 쓰는 표현

### 키, 몸무게, 거리

| 이렇게 쓰고 | 이렇게 읽어요 | 얼마만큼이에요? |
|---|---|---|
| 5′7″ | five seven / five foot seven | 약 170 cm. "I'm five seven"이라고만 해요 |
| 6′ | six feet / six foot | 약 183 cm. 키를 말할 때 foot도 흔해요 |
| 150 lb | a hundred and fifty pounds | 약 68 kg |
| 1/4 lb | a quarter pound | 약 113 g. 햄버거 고기에서 봐요 |
| 2 mi | two miles | 약 3.2 km |
| 65 mph | sixty-five miles an hour | 약 105 km/h |
| 13-inch laptop | a thirteen-inch laptop | 화면 대각선 약 33 cm. 앞에 오면 inch에 s가 없어요 |
| 1,000 sq ft | a thousand square feet | 약 93 ㎡, 28평쯤이에요 |

### 먹고 마시고 주유할 때

| 이렇게 쓰고 | 이렇게 읽어요 | 얼마만큼이에요? |
|---|---|---|
| 12 fl oz | twelve ounces | 약 355 ml. 캔 음료 하나예요 |
| 16 fl oz | sixteen ounces | 약 473 ml. 미국의 1파인트와 같아요 |
| 1 cup | a cup / one cup | 요리책에서는 약 237 ml예요 |
| 1 gal | a gallon | 약 3.8 L. 큰 우유통이에요 |
| 30 mpg | thirty miles per gallon | 약 12.8 km/L |
| half a pound of ham | half a pound of ham | 약 227 g. 햄이나 치즈를 살 때 말해요 |

### 온도

| 이렇게 쓰고 | 이렇게 읽어요 | 어떤 느낌이에요? |
|---|---|---|
| 32°F | thirty-two degrees | 0°C. 물이 얼어요 |
| 50°F | fifty | 10°C. 겉옷이 필요해요 |
| 72°F | seventy-two | 약 22°C. 딱 좋은 실내예요 |
| 90°F | ninety / in the nineties | 약 32°C. 더워요 |
| 98.6°F | ninety-eight point six | 37°C. 흔히 말하는 체온이에요 |
| 350°F | three fifty | 약 177°C. 오븐에서 가장 자주 봐요 |

### 크기를 물을 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 키가 얼마예요? | How tall are you? | 답은 I'm five seven |
| 얼마나 멀어요? | How far is it? | 답은 거리로도, 시간으로도 해요 |
| 그건 섭씨로 몇 도예요? | What's that in Celsius? | 단위를 바꿔 달라는 말은 in이에요 |
| 저는 킬로그램으로 말해요 | I use kilograms. That's about 60 kilos. | kilos라고 줄여요 |
| 대충 …쯤이요 | It's about ten miles. / roughly ten miles | 정확하지 않아도 괜찮아요 |

## 머릿속으로 바꾸기

- **마일 → 킬로미터**: 반을 더하고 조금 더해요. 10마일이면 10 + 5 + 1 = 16 km예요.
- **파운드 → 킬로그램**: 반으로 나누고 거기서 10%를 빼요. 150 → 75 → 68쯤이에요.
- **화씨 → 섭씨**: 30을 빼고 반으로 나눠요. 90°F → 60 → 30. 정확한 값은 32.2라서 조금 어긋나요. 날씨에는 충분하지만 체온에는 쓰지 않아요.
- **피트 → 미터**: 3으로 나눠요. 30피트는 10 m쯤, 정확히는 9.1 m예요.

정확한 식은 °C = (°F − 32) × 5 ÷ 9예요.

## 네이티브 팁

- **단위를 자주 빼요.** 키는 "five seven", 온도는 "It's in the seventies"(70도대), 속도는 "I was doing sixty"예요. 무엇을 말하는지 아니까 숫자만 남아요.
- **거리를 시간으로 답해요.** "How far is it?"에 "About ten minutes"라고 해요. 걸어서인지 차로인지는 되물어요. "Walking or driving?"
- **"a ton of", "miles better"는 단위가 아니에요.** '엄청 많은', '훨씬 나은'이에요. "I have a ton of work."

## 이럴 땐 조심해요

- **같은 이름, 다른 크기가 있어요.** 영국 갤런은 약 4.55 L로 미국의 3.79 L보다 커요. 파인트도 영국이 커요.
- **영국은 섞어 써요.** 온도는 섭씨, 도로는 마일, 몸무게는 stone(14파운드, 약 6.35 kg)이에요.
- ***five feets*가 아니에요.** 하나면 foot, 둘부터 feet예요. 키나 앞에서 꾸밀 때는 "a six-foot table"처럼 foot이에요.
- **ounce는 두 가지예요.** 무게의 온스(약 28 g)와 부피의 온스(약 30 ml)가 있어요. 음료면 부피, 고기나 편지면 무게예요.

::: edge
약의 양은 어림하지 않아요. 약병에 적힌 mg과 ml를 그대로 읽고, 헷갈리면 약사에게 물어요. 체온도 마찬가지예요. "It's 100.4"는 38.0°C예요. 이런 숫자는 소수점까지 그대로 말해요.
:::

## 스스로 확인해 봐요

::: check
키가 5′4″이고 몸무게가 150 lb라고 적혀 있어요. 읽고 어림해 보세요.

Five four, a hundred and fifty pounds. 약 163 cm, 68 kg이에요.
:::

::: check
날씨 앱에 86°F라고 나와요. 섭씨로 몇 도쯤일까요?

30을 빼면 56, 반이면 28이에요. 정확히는 30°C예요. 덥다는 건 바로 알 수 있어요.
:::

::: check
표지판에 "Next gas 30 miles"라고 적혀 있어요. 킬로미터로는요?

30 + 15 + 3 = 48 km쯤이에요. 한참 주유소가 없다는 뜻이니 지금 넣는 게 좋아요.
:::

::: check
안 보고 해 보기: 내 키, 집에서 회사까지의 거리, 오늘 기온을 미국 사람에게 말해 보세요.

I'm five nine. It's about six miles to work. It's in the forties today. 어림한 값이면 about이나 around를 붙여요.
:::
