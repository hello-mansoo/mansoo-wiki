---
{
  "title": "at, on, in: 시간",
  "titleEn": "At, On, In: Time",
  "summary": "시각은 at, 날은 on, 달과 해는 in. 넓이로 고르고, in ten minutes 같은 예외까지 봐요",
  "kind": "concept",
  "difficulty": 2,
  "tags": ["prepositions","time","schedule"],
  "links": [
    {"to":"english/at-on-in-place","kind":"builds_on","reason":"장소에서 본 점, 면, 안의 그림을 시간에 옮긴 거예요. 그림을 먼저 익히면 새 규칙을 따로 외우지 않아도 돼요."},
    {"to":"english/writing-emails","kind":"applies","reason":"회의를 옮기는 메일에는 on Thursday at 10이 꼭 들어가요. 날과 시각을 어떤 순서로 놓는지 바로 써 볼 수 있어요."}
  ],
  "sources": [
    {"title":"At, on and in (time)","url":"https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-time","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

"1월 7일 목요일 오전 10시에 봐요." 한국어로는 '에' 하나로 끝나요. 영어로 쓰려니 in January, on January, at 10… 어느 것이 어디에 붙는지 손이 멈춰요.

규칙은 하나예요. **넓으면 in, 하루면 on, 한순간이면 at.** 시간을 큰 상자에서 작은 점으로 좁혀 가는 그림만 있으면 돼요.

## 이름부터 알고 가요

- **in = 넓은 상자**: 세기, 해, 계절, 달, 그리고 하루의 아침·낮·저녁이에요.
- **on = 달력의 한 칸**: 요일, 날짜, 생일처럼 하루예요.
- **at = 시계의 한 점**: 몇 시, 정오, 자정이에요.
- **in ten minutes**: 지금부터 10분 뒤예요. '10분 안에'가 아니에요.

## 처음엔 이렇게 생겼어요

회의 약속 하나를 잡아요. 처음 아는 건 '내년 1월'뿐이에요. 넓은 상자에서 시작해 달력 한 칸, 시계의 한 점까지 좁혀 갈게요.

## 한 칸씩 따라가 봐요

::: sketch
```json
{"kind": "frames", "caption": "회의 하나를 좁혀 가기: 상자에서 점으로", "width": 480, "height": 296, "frames": [{"title": "한 해", "note": "가장 큰 상자예요. 상자 안이면 **in**이에요.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "red"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "in 2027", "tone": "blue", "size": 22}, {"id": "kor", "type": "text", "x": 24, "y": 278, "label": "2027년에", "tone": "ink", "size": 17}]}, {"title": "한 달", "note": "달도 상자예요. 그래서 **in**이에요. 계절도 같아요.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "red"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "in January", "tone": "blue", "size": 22}, {"id": "kor", "type": "text", "x": 24, "y": 278, "label": "1월에", "tone": "ink", "size": 17}], "guess": {"ask": "달에서 하루로 좁혔어요. ___ January 7", "choices": ["in", "on", "at"], "answer": ["on"]}}, {"title": "하루", "note": "달력의 **한 칸**이 됐어요. 요일도 날짜도 **on**이에요.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "gray"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "gray", "size": 17}, {"id": "day", "type": "box", "x": 100, "y": 92, "w": 280, "h": 94, "tone": "red"}, {"id": "dt", "type": "text", "x": 114, "y": 116, "label": "on Thursday, January 7", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "on Thursday, January 7", "tone": "blue", "size": 22}, {"id": "kor", "type": "text", "x": 24, "y": 278, "label": "1월 7일 목요일에", "tone": "ink", "size": 17}], "guess": {"ask": "'목요일 아침에'는?", "choices": ["in Thursday morning", "on Thursday morning", "at Thursday morning"], "answer": ["on Thursday morning"]}}, {"title": "하루의 한 부분", "note": "그냥 아침이면 in the morning, **어느 날** 아침이면 **on** Thursday morning이에요.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "gray"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "gray", "size": 17}, {"id": "day", "type": "box", "x": 100, "y": 92, "w": 280, "h": 94, "tone": "gray"}, {"id": "dt", "type": "text", "x": 114, "y": 116, "label": "on Thursday, January 7", "tone": "gray", "size": 17}, {"id": "part", "type": "box", "x": 140, "y": 128, "w": 200, "h": 46, "tone": "red"}, {"id": "pt", "type": "text", "x": 152, "y": 148, "label": "in the morning", "tone": "red", "size": 15}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "on Thursday morning", "tone": "blue", "size": 22}, {"id": "kor", "type": "text", "x": 24, "y": 278, "label": "목요일 아침에", "tone": "ink", "size": 17}], "guess": {"ask": "이제 시계의 한 점이에요. ___ 10", "choices": ["at", "on", "in"], "answer": ["at"]}}, {"title": "한순간", "note": "시계의 **한 점**이에요. 말할 때는 좁은 것부터 말해요.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "gray"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "gray", "size": 17}, {"id": "day", "type": "box", "x": 100, "y": 92, "w": 280, "h": 94, "tone": "gray"}, {"id": "dt", "type": "text", "x": 114, "y": 116, "label": "on Thursday, January 7", "tone": "gray", "size": 17}, {"id": "part", "type": "box", "x": 140, "y": 128, "w": 200, "h": 46, "tone": "gray"}, {"id": "pt", "type": "text", "x": 152, "y": 148, "label": "in the morning", "tone": "gray", "size": 15}, {"id": "dot", "type": "circle", "x": 300, "y": 158, "r": 7, "tone": "red", "fill": "solid"}, {"id": "at", "type": "text", "x": 232, "y": 166, "label": "at 10", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "at 10 on Thursday, January 7", "tone": "blue", "size": 22}, {"id": "kor", "type": "text", "x": 24, "y": 278, "label": "1월 7일 목요일 10시에", "tone": "ink", "size": 17}]}]}
```
:::

말할 때는 거꾸로, 좁은 것부터 말해요. "at 10 on Thursday, January 7"이에요. 편하게는 "Thursday at 10"이라고 on을 빼기도 해요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **schedule** 일정 | 스**케**줄 [ˈskɛdʒʊl] | My schedule is full. (일정이 꽉 찼어요.) |
| **appointment** (병원·상담) 약속 | 어**포**인먼트 [əˈpɔɪntmənt] | I have an appointment at two. (2시에 예약이 있어요.) |
| **midnight** 자정 | **미**드나잇 [ˈmɪdˌnaɪt] | The store closes at midnight. (가게는 자정에 닫아요.) |
| **Thursday** 목요일 | **써**즈데이 [ˈθɝzˌdeɪ] | See you on Thursday. (목요일에 봐요.) |
| **January** 1월 | **재**뉴에리 [ˈdʒænjuˌɛri] | My birthday is in January. (생일이 1월이에요.) |
| **weekend** 주말 | **위**켄드 [ˈwiˌkɛnd] | Any plans for the weekend? (주말에 뭐 해요?) |
| **in an hour** 한 시간 뒤에 | 이너**나**워 | Call me in an hour. (한 시간 뒤에 전화해요.) |
| **in the morning** 아침에 | 인더**모**닝 | I run in the morning. (아침에 달려요.) |

## 골라 쓰는 표현

### at: 한순간

| 하고 싶은 말 | 이렇게 말해요 | 왜 at이에요? |
|---|---|---|
| 10시에 봐요 | See you at ten. | 시계의 한 점이에요 |
| 정오에, 자정에 | at noon / at midnight | 12시라는 점이에요 |
| 점심때 얘기해요 | Let's talk at lunch. | 식사 시간을 한 점으로 봐요 |
| 밤에 | at night | 굳어진 말이에요. in the night은 '한밤중에'예요 |
| 지금은요 | at the moment | 지금이라는 점이에요 |

### on: 하루

| 하고 싶은 말 | 이렇게 말해요 | 왜 on이에요? |
|---|---|---|
| 목요일에 봐요 | See you on Thursday. | 달력 한 칸이에요. 말할 때는 on을 빼기도 해요 |
| 월요일마다 | on Mondays | s가 붙으면 '마다'예요 |
| 1월 7일에 | on January 7 | 읽을 때는 January seventh예요 |
| 제 생일에 | on my birthday | 하루예요 |
| 목요일 아침에 | on Thursday morning | 아침이어도 **어느 날**인지 붙으면 on이에요 |
| 주말에 | on the weekend / at the weekend | 앞은 미국, 뒤는 영국이에요 |

### in: 넓은 때

| 하고 싶은 말 | 이렇게 말해요 | 왜 in이에요? |
|---|---|---|
| 1월에, 2027년에 | in January / in 2027 | 달과 해는 상자예요 |
| 겨울에 | in the winter | 계절도 상자예요 |
| 아침에, 저녁에 | in the morning / in the evening | 하루 안의 넓은 부분이에요 |
| 10분 뒤에 갈게요 | I'll be there in ten minutes. | 지금부터 10분이 지난 때예요 |
| 한 시간 안에요 | within an hour | '안에'는 within이에요 |

### 전치사를 아예 안 쓰는 말

| 하고 싶은 말 | 이렇게 말해요 | 조심할 점 |
|---|---|---|
| 다음 주에, 지난달에 | next week / last month | *in next week*가 아니에요 |
| 이번 목요일에 | this Thursday | this, next, last, every 앞에는 안 써요 |
| 내일, 오늘 아침에 | tomorrow / this morning | *at tomorrow*가 아니에요 |
| 몇 시에 만날까요? | What time should we meet? | at을 앞에 두지 않아도 돼요 |

## 왜 이렇게 돼요?

1. **장소의 그림이 시간으로 옮겨 왔어요.** 상자 안이면 in, 달력 한 칸 위면 on, 바늘이 가리키는 점이면 at이에요.
2. **가장 구체적인 말이 이겨요.** "in the morning"이지만 '목요일 아침'은 하루를 짚었으니 "on Thursday morning"이에요.
3. **"in ten minutes"는 상자를 다 지난 때예요.** 10분짜리 상자의 끝에 도착한다는 그림이에요. 그래서 '10분 뒤'가 돼요.

## 네이티브 팁

- **요일 앞의 on은 말할 때 자주 사라져요.** "See you Thursday!"가 가장 흔해요. 메일에서는 on Thursday라고 쓰면 단정해요.
- **날짜보다 "next Thursday"가 더 헷갈려요.** 이번 주인지 다음 주인지 원어민끼리도 달라요. "Thursday the seventh"처럼 날을 붙여요.
- **"first thing in the morning"은 출근하자마자예요.** "I'll do it first thing"이라고 하면 가장 먼저 하겠다는 약속이에요.

## 이럴 땐 조심해요

- **"I'll be back in an hour"는 한 시간 뒤예요.** 한 시간이 되기 전에 온다면 "within an hour"예요. 약속이라면 "at three"처럼 시각을 말하는 게 가장 안전해요.
- ***at the morning*, *in Thursday*가 아니에요.** in the morning, on Thursday예요.
- **on time과 in time은 달라요.** on time은 '정각에', in time은 '늦지 않게'예요. "The train was on time, so I got there in time for the show."
- **날짜를 숫자로만 쓰지 않아요.** 1/7은 미국에서 1월 7일, 영국에서 7월 1일이에요. "January 7"이나 "Jan 7"로 써요.

::: edge
시차가 있는 약속은 전치사보다 **시간대**가 먼저예요. "at 10 a.m. Seoul time"이나 "10 a.m. KST"라고 써요. midnight도 어느 날의 끝인지 헷갈리니 마감에는 "11:59 p.m. on Thursday"가 분명해요.
:::

## 비슷한 것과 견줘 봐요

| | 장소 | 시간 |
|---|---|---|
| **in** 넓은 안 | in Seoul | in January |
| **on** 면, 한 칸 | on Main Street | on Thursday |
| **at** 점 | at the station | at ten |

세로로 읽어 보세요. 약속을 잡는 말은 늘 이 두 줄을 함께 써요. "Let's meet **at** the station **at** ten **on** Thursday."

## 스스로 확인해 봐요

영어를 가리고, 먼저 상자, 한 칸, 점 가운데 무엇인지 말해 보세요.

::: check
"1월 7일 저녁 7시에 만나요."

Let's meet at seven in the evening on January 7. 더 짧게는 at 7 p.m. on January 7이에요.
:::

::: check
"10분 뒤에 도착해요."

I'll be there in ten minutes. *after ten minutes*라고 해도 뜻은 짐작하지만, 지금부터 잴 때는 in이 자연스러워요.
:::

::: check
"다음 주 목요일 아침에 시간 있어요?"

Are you free next Thursday morning? next가 있으니 on을 쓰지 않아요.
:::

::: check
안 보고 해 보기: 내 달력에서 약속 하나를 골라 달, 날, 시각을 모두 넣어 영어로 말해 보세요. 그다음 가장 짧게 줄여 보세요.

예를 들어 I have a dentist appointment at 3 p.m. on Tuesday, January 12. 짧게는 Dentist, Tuesday at 3. 짧아질 때 무엇이 남는지 보면 가장 중요한 정보가 보여요.
:::
