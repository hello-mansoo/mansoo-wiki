---
{
  "title": "병원과 약국에서",
  "titleEn": "At the Doctor's and the Pharmacy",
  "summary": "예약하고, 접수하고, 진료를 받고, 약국에서 약 먹는 법을 확인하는 영어예요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["health","doctor","pharmacy","medicine"],
  "links": [
    {"to":"english/describing-symptoms","kind":"builds_on","reason":"진료실에서 하는 말의 대부분은 증상이에요. 어디가, 어떻게, 언제부터, 얼마나를 먼저 익히면 여기서는 순서만 따라가면 돼요."},
    {"to":"english/buying-time","kind":"applies","reason":"약 먹는 법은 한 번 놓치면 위험해요. 못 들은 숫자만 다시 묻고 되풀이해서 확인하는 말을 여기서 꼭 써야 해요."},
    {"to":"english/asking-questions","kind":"related","reason":"What is this for?, How often …?처럼 답이 분명한 질문을 고르는 법이 같아요. 의사 앞에서는 질문을 적어 가면 더 좋아요."}
  ],
  "sources": [
    {"title":"How To Prepare for a Doctor's Appointment","url":"https://www.nia.nih.gov/health/medical-care-and-appointments/how-prepare-doctors-appointment","publisher":"US National Institute on Aging","kind":"official","accessed":"2026-12-30"},
    {"title":"Be More Engaged in Your Healthcare","url":"https://www.ahrq.gov/questions/be-engaged/index.html","publisher":"US Agency for Healthcare Research and Quality","kind":"official","accessed":"2026-12-30"},
    {"title":"over the counter: sold without a prescription","url":"https://dictionary.cambridge.org/dictionary/english/over-the-counter","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"},
    {"title":"prescription","url":"https://www.oxfordlearnersdictionaries.com/definition/english/prescription","publisher":"Oxford Learner's Dictionaries","kind":"official","accessed":"2026-12-30"},
    {"title":"Acetaminophen (paracetamol)","url":"https://medlineplus.gov/druginfo/meds/a681004.html","publisher":"MedlinePlus, US National Library of Medicine","kind":"official","accessed":"2026-12-30"},
    {"title":"When to use NHS 111","url":"https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-use-111/","publisher":"NHS","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

기침이 일주일째예요. 병원에 가려는데 첫 문장부터 막혀요. *I want to go to the hospital*이라고 했더니 동료가 깜짝 놀라요. "Are you okay? Should I call someone?"

영어의 **hospital**은 입원하거나 응급실에 가는 큰 병원이에요. 감기로 가는 동네 병원은 "I'm going to **the doctor**"예요. 이렇게 말 하나만 바꿔도 걱정이 줄어요. 접수부터 약국까지 자리마다 쓰는 말이 정해져 있어서, 차례만 알면 따라갈 수 있어요.

## 이름부터 알고 가요

- **the doctor's / clinic**: 동네 병원이에요. 급하지만 응급은 아닐 때는 미국에 urgent care라는 곳이 따로 있어요.
- **appointment**: 진료 예약이에요. 식당 예약은 reservation이에요.
- **prescription**: 처방전이에요.
- **over the counter (OTC)**: 처방전 없이 살 수 있는 약이에요.
- **side effect**: 부작용이에요.
- **tablet / pill**: 알약이에요.

## 한 칸씩 따라가 봐요

하린(지어낸 사람이에요)이 기침 때문에 병원에 가요. 접수대에서 약국까지 따라가요.

::: sketch
```json
{"kind": "frames", "caption": "하린의 병원 가는 날: 접수대에서 약국까지", "width": 480, "height": 272, "frames": [{"title": "접수", "note": "예약 이름은 **under** 뒤에 말해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "접수", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "진료", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "약국", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Hi, I have an appointment at two.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "It's under Harin Seo.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "2시 예약이에요. 이름은 서하린이에요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "상대가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Please have a seat.” 이름을 찾아 줘요.", "tone": "ink", "size": 17}], "guess": {"ask": "의사가 \"What brings you in today?\" 하고 물어요. 어떤 답일까요?", "choices": ["I came by bus.", "I've had a cough.", "I want hospital."], "answer": ["I've had a cough."]}}, {"title": "어디가 불편한지", "note": "\"What brings you in today?\"에 대한 답이에요. 이어지는 일은 **I've had**예요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "접수", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "진료", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "약국", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I've had a cough for about a week.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "일주일쯤 기침이 나요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "상대가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "언제부터인지 적고 가슴 소리를 들어요.", "tone": "ink", "size": 17}]}, {"title": "알레르기와 약", "note": "묻지 않아도 **allergic to**는 먼저 말해요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "접수", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "진료", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "약국", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I'm allergic to penicillin.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "I'm not on any medication.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "페니실린 알레르기가 있고, 먹는 약은 없어요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "상대가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "다른 계열의 약을 골라요.", "tone": "ink", "size": 17}]}, {"title": "쉬운 말로", "note": "어려운 말이 나오면 **simply** 하나로 다시 부탁해요.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "접수", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "진료", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "약국", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could you explain that simply?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "쉽게 설명해 주시겠어요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "상대가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“It's a mild infection.” 풀어서 말해 줘요.", "tone": "ink", "size": 17}], "guess": {"ask": "약국에 왔어요. '처방약 지어 주세요'는 I'd like to …?", "choices": ["fill this prescription", "cook this medicine", "full my paper"], "answer": ["fill this prescription"]}}, {"title": "처방전 내기", "note": "처방약을 짓는 일은 **fill**이에요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "접수", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "진료", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "약국", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 92, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I'd like to fill this prescription.", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 136, "label": "이 처방약 지어 주세요.", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "상대가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“It'll be about ten minutes.”", "tone": "ink", "size": 17}], "guess": {"ask": "약사가 먹는 법을 빠르게 말했어요. 어떻게 확인할까요?", "choices": ["Okay, okay, bye.", "I eat it many?", "So, twice a day?"], "answer": ["So, twice a day?"]}}, {"title": "되풀이해서 확인", "note": "들은 숫자를 **그대로 되풀이**하면 틀린 것을 바로 고칠 수 있어요.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 144.0, "h": 38, "label": "접수", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 168.0, "y": 14, "w": 144.0, "h": 38, "label": "진료", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 324.0, "y": 14, "w": 144.0, "h": 38, "label": "약국", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 122, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "So, one tablet, twice a day,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "with food?", "tone": "blue", "size": 21}, {"id": "means", "type": "text", "x": 28, "y": 166, "label": "그러니까 한 알씩 하루 두 번, 식사와 함께요?", "tone": "ink", "size": 17}, {"id": "knowh", "type": "text", "x": 14, "y": 222, "label": "상대가 하는 일", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 250, "label": "“Exactly.” 봉투에도 적어 줘요.", "tone": "ink", "size": 17}]}]}
```
:::

가장 짧지만 가장 중요한 말은 **알레르기**와 **먹는 법**이었어요. 이 둘은 못 들었거나 헷갈리면 몇 번이든 다시 물어요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **appointment** 예약 | 어**포**인먼트 [əˈpɔɪntmənt] | I'd like to make an appointment. (예약하고 싶어요.) |
| **insurance** 보험 | 인**슈**런스 [ˌɪnˈʃʊrəns] | Do you take my insurance? (제 보험이 되나요?) |
| **prescription** 처방전 | 프리스크**립**션 [prəˈskrɪpʃən] | I need to fill a prescription. (처방약을 받아야 해요.) |
| **pharmacy** 약국 | **파**머시 [ˈfɑrməsi] | Where's the nearest pharmacy? (가까운 약국이 어디예요?) |
| **allergy** 알레르기 | **앨**러지 [ˈælərdʒi] | Do you have any allergies? (알레르기 있으세요?) |
| **medicine** 약 | **메**디슨 [ˈmɛdəsən] | Take this medicine after meals. (이 약은 식후에 드세요.) |
| **painkiller** 진통제 | **페**인킬러 [ˈpeɪnˌkɪlər] | Can I take a painkiller? (진통제 먹어도 돼요?) |
| **twice a day** 하루 두 번 | 트**와**이서**데**이 | Take it twice a day. (하루 두 번 드세요.) |

## 골라 쓰는 표현

### 예약하고 접수할 때

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 진료 예약하고 싶어요 | I'd like to make an appointment. | 전화에서 첫마디로 써요 |
| 오늘 볼 수 있을까요? | Is there anything available today? | 자리가 있는지 물어요 |
| 예약 안 했는데 되나요? | Do you take walk-ins? | walk-in은 예약 없이 오는 손님이에요 |
| 2시에 예약했어요 | I have an appointment at two. | 이름은 "It's under Harin Seo."예요 |
| 이 보험 받으세요? | Do you take this insurance? | 카드를 보여 주며 물어요 |
| 비용이 얼마나 나올까요? | How much will this cost? | 미국에서는 미리 묻는 게 당연해요 |
| 한국어 통역이 있나요? | Do you have a Korean interpreter? | 큰 병원에는 전화 통역이 있기도 해요 |

### 진료실에서

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 일주일째 기침이 나요 | I've had a cough for about a week. | 지금도 이어지면 I've had예요 |
| 페니실린 알레르기가 있어요 | I'm allergic to penicillin. | 묻지 않아도 먼저 말해요 |
| 먹고 있는 약이 있어요 | I'm taking medication for blood pressure. | 없으면 "I'm not on any medication."이에요 |
| 심각한 건가요? | Is it serious? | 걱정되면 그대로 물어요 |
| 쉬운 말로 설명해 주시겠어요? | Could you explain that in simple terms? | 의사도 이 말을 반겨요 |

### 약국에서

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 처방약 지어 주세요 | I'd like to fill this prescription. | 처방전은 fill한다고 해요 |
| 두통약 있어요? | Do you have anything for a headache? | for 뒤에 증상을 넣어요 |
| 얼마나 자주 먹어요? | How often should I take it? | 먹는 횟수를 물어요 |
| 밥 먹고 먹나요? | Should I take it with food? | 빈속이면 on an empty stomach예요 |
| 졸린 약인가요? | Will it make me sleepy? | 운전할 거라면 꼭 물어요 |

약사가 하는 말도 알아 두세요. "Take one tablet twice a day"는 하루 두 번 한 알, "every six hours"는 여섯 시간마다, "as needed"는 아플 때만이에요.

## 네이티브 팁

- **"What brings you in today?"는 '어디가 불편하세요?'예요.** 교통수단을 묻는 게 아니에요. 가장 불편한 것 하나부터 말해요.
- **들은 걸 되풀이해서 확인해요.** "So, one tablet, twice a day, with food?" 원어민도 약 앞에서는 이렇게 해요. 미국 보건 기관들도 질문을 미리 적어 가라고 권해요.
- **나가기 전에 하나 더 물어요.** "What should I do if it doesn't get better?" 낫지 않으면 언제 다시 올지 알게 돼요.

## 이럴 땐 조심해요

- ***Eat medicine*이 아니라 take예요.** "Take this medicine twice a day." 물약도, 뿌리는 약도 take를 써요.
- ***Injection* 대신 shot이라고 들려요.** "You'll need a shot"은 '주사를 맞으셔야 해요'예요.
- ***I caught a cold for a week*이 아니에요.** 걸린 건 한순간이에요. 이어진 건 "I've **had** a cold for a week"예요.
- **이름이 달라도 같은 약일 수 있어요.** 진통제 아세트아미노펜(acetaminophen)은 영국에서 파라세타몰(paracetamol)이라고 해요. 두 가지를 겹쳐 먹지 않도록 "Is this the same as acetaminophen?" 하고 약사에게 물어요.

::: edge
응급실은 emergency room(ER), 영국은 A&E예요. 생명이 위험하면 미국 911, 영국 999로 전화해요. 영국에서 급하지만 응급인지 모르겠으면 111이 있어요. 이 문서는 말하는 법만 다뤄요. 어떤 약을 먹을지는 의사와 약사가 정해요.
:::

## 스스로 확인해 봐요

영어를 가리고, 상황만 보고 소리 내어 말해 보세요.

::: check
2시에 예약했어요. 접수대에 서 있어요.

Hi, I have an appointment at two. It's under Harin Seo. 이름 자리에 내 이름을 넣어요.
:::

::: check
의사가 "What brings you in today?" 하고 물어요. 사흘째 열이 나요.

I've had a fever for three days. 지금도 이어지니까 I've had예요.
:::

::: check
약사가 말이 빨라서 하루 몇 번인지 못 들었어요.

Sorry, how often should I take it? 들은 다음에는 So, twice a day? 하고 확인해요.
:::

::: check
안 보고 해 보기: 접수, 증상, 알레르기, 약 먹는 법, 네 자리에서 한 마디씩 이어 보세요.

I have an appointment at two. → I've had a cough for about a week. → I'm allergic to penicillin. → How often should I take it? 알레르기가 없으면 I don't have any allergies예요.
:::
