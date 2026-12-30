---
{
  "title": "시간과 날짜 말하기",
  "titleEn": "Telling the Time",
  "summary": "3시 15분, 3시 45분, 1시간 반, 하루걸러. 시계와 달력을 실제로 읽는 방법이에요",
  "kind": "concept",
  "difficulty": 1,
  "tags": ["time","dates","numbers","schedule"],
  "links": [
    {"to":"english/at-on-in-time","kind":"related","reason":"시각을 읽을 줄 알면 앞에 무엇을 붙일지가 남아요. at three fifteen, on January 7처럼 전치사와 묶어 익혀요."},
    {"to":"english/train-announcements","kind":"applies","reason":"역 방송은 시각을 24시간제로 읽기도 해요. eighteen forty가 저녁 6시 40분인 것을 바로 알아듣는 연습이 돼요."}
  ],
  "sources": [
    {"title":"Time: telling the time","url":"https://dictionary.cambridge.org/grammar/british-grammar/time","publisher":"Cambridge Grammar","kind":"official","accessed":"2026-12-30"},
    {"title":"military time","url":"https://dictionary.cambridge.org/dictionary/english/military-time","publisher":"Cambridge Dictionary","kind":"official","accessed":"2026-12-30"}
  ]
}
---
## 왜 필요해요?

"오후 3시 15분에 봐요." 숫자는 아는데 입이 멈춰요. *three hours fifteen minutes*라고 하면 '3시간 15분'이 돼요. 시각이 아니라 길이예요.

다행히 가장 쉬운 방법이 가장 많이 쓰는 방법이에요. **숫자 두 개를 차례로 읽어요.** three fifteen. 그것만으로 어디서든 통해요. quarter past 같은 말은 알아듣기 위해 익혀요.

## 이름부터 알고 가요

- **o'clock**: 정각이에요. 분이 있으면 쓰지 않아요.
- **quarter**: 4분의 1, 곧 15분이에요.
- **half past**: 30분이 지났다는 뜻이에요.
- **a.m. / p.m.**: 오전 / 오후예요. 말할 때는 "in the morning", "in the afternoon"도 많이 써요.
- **sharp / on the dot**: 정각에 딱이에요.

## 한 칸씩 따라가 봐요

3시부터 4시까지 시계를 돌려 볼게요. 먼저 숫자로 읽고, 옆에 다른 말을 놓아요.

::: sketch
```json
{"kind": "frames", "caption": "3시에서 4시까지 읽기", "width": 480, "height": 240, "frames": [{"title": "정각이면 o'clock", "note": "분이 없을 때만 **o'clock**이에요. 그냥 three라고도 해요.", "add": [{"id": "face", "type": "circle", "x": 122, "y": 128, "r": 96, "tone": "ink"}, {"id": "n12", "type": "text", "x": 113, "y": 56, "label": "12", "tone": "gray", "size": 16}, {"id": "n3", "type": "text", "x": 195, "y": 134, "label": "3", "tone": "gray", "size": 16}, {"id": "n6", "type": "text", "x": 117, "y": 212, "label": "6", "tone": "gray", "size": 16}, {"id": "n9", "type": "text", "x": 39, "y": 134, "label": "9", "tone": "gray", "size": 16}, {"id": "hour", "type": "line", "x": 122, "y": 128, "x2": 168, "y2": 128, "tone": "ink", "width": 5}, {"id": "min", "type": "line", "x": 122, "y": 128, "x2": 122, "y2": 58, "tone": "red", "width": 3}, {"id": "dig", "type": "text", "x": 252, "y": 62, "label": "3:00", "tone": "ink", "size": 30}, {"id": "one", "type": "text", "x": 252, "y": 110, "label": "three o'clock", "tone": "blue", "size": 20}, {"id": "kor", "type": "text", "x": 252, "y": 186, "label": "3시 정각", "tone": "ink", "size": 17}]}, {"title": "0은 oh", "note": "한 자리 분 앞의 0은 **oh**로 읽어요.", "add": [{"id": "hour", "type": "line", "x": 122, "y": 128, "x2": 168, "y2": 130, "tone": "ink", "width": 5}, {"id": "min", "type": "line", "x": 122, "y": 128, "x2": 157, "y2": 67, "tone": "red", "width": 3}, {"id": "dig", "type": "text", "x": 252, "y": 62, "label": "3:05", "tone": "ink", "size": 30}, {"id": "one", "type": "text", "x": 252, "y": 110, "label": "three oh five", "tone": "blue", "size": 20}, {"id": "two", "type": "text", "x": 252, "y": 144, "label": "five past three", "tone": "red", "size": 18}, {"id": "kor", "type": "text", "x": 252, "y": 186, "label": "3시 5분", "tone": "ink", "size": 17}], "guess": {"ask": "3시 15분을 다르게 말하면?", "choices": ["a quarter past three", "a half past three", "fifteen to three"], "answer": ["a quarter past three"]}}, {"title": "15분은 quarter", "note": "시계를 넷으로 나눈 한 조각이에요. 미국에서는 a quarter **after** three도 써요.", "add": [{"id": "hour", "type": "line", "x": 122, "y": 128, "x2": 168, "y2": 134, "tone": "ink", "width": 5}, {"id": "min", "type": "line", "x": 122, "y": 128, "x2": 192, "y2": 128, "tone": "red", "width": 3}, {"id": "dig", "type": "text", "x": 252, "y": 62, "label": "3:15", "tone": "ink", "size": 30}, {"id": "one", "type": "text", "x": 252, "y": 110, "label": "three fifteen", "tone": "blue", "size": 20}, {"id": "two", "type": "text", "x": 252, "y": 144, "label": "a quarter past three", "tone": "red", "size": 18}, {"id": "kor", "type": "text", "x": 252, "y": 186, "label": "3시 15분", "tone": "ink", "size": 17}]}, {"title": "30분은 half", "note": "시계의 반을 지났어요. 여기까지는 **past**예요.", "add": [{"id": "hour", "type": "line", "x": 122, "y": 128, "x2": 166, "y2": 140, "tone": "ink", "width": 5}, {"id": "min", "type": "line", "x": 122, "y": 128, "x2": 122, "y2": 198, "tone": "red", "width": 3}, {"id": "dig", "type": "text", "x": 252, "y": 62, "label": "3:30", "tone": "ink", "size": 30}, {"id": "one", "type": "text", "x": 252, "y": 110, "label": "three thirty", "tone": "blue", "size": 20}, {"id": "two", "type": "text", "x": 252, "y": 144, "label": "half past three", "tone": "red", "size": 18}, {"id": "kor", "type": "text", "x": 252, "y": 186, "label": "3시 30분", "tone": "ink", "size": 17}], "guess": {"ask": "3시 45분은 어느 시가 기준일까요?", "choices": ["a quarter to three", "a quarter to four", "a quarter past four"], "answer": ["a quarter to four"]}}, {"title": "이제 다음 시가 기준", "note": "4시까지 15분 남았어요. 그래서 **to four**예요.", "add": [{"id": "hour", "type": "line", "x": 122, "y": 128, "x2": 164, "y2": 146, "tone": "ink", "width": 5}, {"id": "min", "type": "line", "x": 122, "y": 128, "x2": 52, "y2": 128, "tone": "red", "width": 3}, {"id": "dig", "type": "text", "x": 252, "y": 62, "label": "3:45", "tone": "ink", "size": 30}, {"id": "one", "type": "text", "x": 252, "y": 110, "label": "three forty-five", "tone": "blue", "size": 20}, {"id": "two", "type": "text", "x": 252, "y": 144, "label": "a quarter to four", "tone": "red", "size": 18}, {"id": "kor", "type": "text", "x": 252, "y": 186, "label": "3시 45분", "tone": "ink", "size": 17}]}, {"title": "10분 남았어요", "note": "헷갈리면 언제나 **파란 줄**처럼 숫자를 차례로 읽어요.", "add": [{"id": "hour", "type": "line", "x": 122, "y": 128, "x2": 164, "y2": 147, "tone": "ink", "width": 5}, {"id": "min", "type": "line", "x": 122, "y": 128, "x2": 61, "y2": 93, "tone": "red", "width": 3}, {"id": "dig", "type": "text", "x": 252, "y": 62, "label": "3:50", "tone": "ink", "size": 30}, {"id": "one", "type": "text", "x": 252, "y": 110, "label": "three fifty", "tone": "blue", "size": 20}, {"id": "two", "type": "text", "x": 252, "y": 144, "label": "ten to four", "tone": "red", "size": 18}, {"id": "kor", "type": "text", "x": 252, "y": 186, "label": "3시 50분", "tone": "ink", "size": 17}]}]}
```
:::

30분을 넘으면 다음 시가 기준이 돼요. 3시 45분은 4시까지 **15분 남은** 때라 quarter **to four**예요. 헷갈리면 three forty-five라고 해요. 틀릴 일이 없어요.

## 낱말과 소리

**굵은 글자**를 세고 길게 읽어요. 한글은 미국 발음에 가장 가까운 소리예요. 읽는 법은 [소리와 강세](/wiki/english/sound-and-stress)에 있어요.

| 낱말 | 이렇게 들려요 | 문장에서는 |
|---|---|---|
| **quarter** 15분, 4분의 1 | **쿼**러 [ˈkwɔrtər] | It's a quarter past three. (3시 15분이에요.) |
| **half** 반 | **해**프 [hæf] | Give me half an hour. (30분만 줘요.) |
| **fifteen** 15 | 피프**틴** [fɪfˈtin] | I'll be there in fifteen minutes. (15분 뒤에 가요.) |
| **fifty** 50 | **피**프티 [ˈfɪfti] | It takes fifty minutes. (50분 걸려요.) |
| **o'clock** 정각 | 어**클락** [əˈklɑk] | It's nine o'clock. (9시 정각이에요.) |
| **January** 1월 | **재**뉴에리 [ˈdʒænjuˌɛri] | January seventh is a Thursday. (1월 7일은 목요일이에요.) |
| **an hour and a half** 한 시간 반 | 어나워러너**해**프 | It takes an hour and a half. (한 시간 반 걸려요.) |
| **every other day** 하루걸러 | 에브리어더**데**이 | I work out every other day. (하루걸러 운동해요.) |

## 골라 쓰는 표현

### 몇 시예요?

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 지금 몇 시예요? | What time is it? / Do you have the time? | 뒤에 the가 없으면 '시간 있어요?'가 돼요 |
| 오후 3시 15분이에요 | It's three fifteen. / It's a quarter past three. | 미국에서는 a quarter **after** three도 써요 |
| 3시 5분 | three oh five | 0을 oh(오)로 읽어요 |
| 3시 30분 | three thirty / half past three | 영국에서는 half three라고도 해요 |
| 3시 50분 | three fifty / ten to four | 10분 뒤면 4시예요 |
| 정오, 자정 | noon / midnight | 12 p.m.과 12 a.m.은 헷갈려서 이쪽이 안전해요 |
| 오후 3시 15분 (분명하게) | three fifteen in the afternoon | 헷갈릴 일이 없으면 뒤는 빼요 |

### 대충, 딱, 쯤

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 3시쯤이요 | around three / about three / three-ish | -ish는 친구 사이의 말이에요 |
| 3시 정각에 봐요 | three o'clock sharp / three on the dot | 늦지 말라는 뜻이 담겨요 |
| 3시 조금 지났어요 | It's a little after three. | 앞은 a little before예요 |
| 거의 4시예요 | It's almost four. | 서두르자는 말로도 써요 |
| 3시에서 4시 사이 | between three and four | 택배나 약속에서 자주 나와요 |

### 얼마나 걸려요?

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 30분 | half an hour / thirty minutes | *a half hour*도 들려요 |
| 1시간 반 | an hour and a half | *one hour and half*가 아니에요 |
| 3시간 15분 걸려요 | It takes three hours and fifteen minutes. | 시각이 아니라 길이예요 |
| 두어 시간 | a couple of hours | 둘에서 셋쯤이에요 |
| 하루걸러 | every other day | 월, 수, 금처럼요. 격주는 every other week예요 |
| 하루 종일, 1년 내내 | all day / all year round | 앞에 the가 없어요 |

### 날짜와 해

| 하고 싶은 말 | 이렇게 말해요 | 이런 느낌이에요 |
|---|---|---|
| 1월 7일 | January seventh | 쓸 때는 January 7이라도 읽을 때는 seventh예요 |
| 2027년 | twenty twenty-seven | 두 자리씩 끊어요 |
| 2005년 | two thousand five | 2000년대 앞쪽은 이렇게 읽어요 |
| 1990년대 | the nineties | the와 s가 붙어요 |
| 오늘 며칠이에요? | What's the date today? | 요일은 What day is it?이에요 |
| 모레, 그저께 | the day after tomorrow / the day before yesterday | 길어도 이 말을 써요 |

## 네이티브 팁

- **a.m.과 p.m.은 말할 때 자주 빠져요.** "Dinner at seven"을 아침으로 듣는 사람은 없어요. 비행기나 병원 예약처럼 틀리면 안 되는 자리에서만 붙여요.
- **시차는 ahead와 behind로 말해요.** "Seoul is 14 hours ahead of New York." 여름에는 뉴욕이 서머타임이라 13시간이에요.
- **"What time works for you?"가 "When is okay?"보다 자연스러워요.** 고를 때를 두셋 주면 더 빨리 정해져요.

## 이럴 땐 조심해요

- ***three o'clock fifteen*이 아니에요.** o'clock은 정각에만 붙어요.
- **half three는 영국에서 3시 30분이에요.** 2시 30분이 아니에요. 헷갈리면 "Three thirty?" 하고 되물어요.
- ***in 3 p.m. o'clock*처럼 겹쳐 쓰지 않아요.** 3 p.m.이나 three o'clock 가운데 하나만 써요.
- **24시간제는 군대, 병원, 열차 시간표에서 써요.** 미국에서는 "fifteen fifteen"을 military time이라고 불러요. 일상에서는 three fifteen이에요.

::: edge
전화로 시각을 정할 때 fifteen과 fifty는 정말 비슷하게 들려요. **fifTEEN**은 뒤를, **FIFty**는 앞을 세게 읽어요. 중요한 약속이라면 "Three fifteen, one-five?" 하고 숫자를 하나씩 확인해요.
:::

## 스스로 확인해 봐요

숫자를 보고 소리 내어 두 가지로 읽어 보세요.

::: check
오후 3시 15분

Three fifteen. / A quarter past three. 분명히 하려면 in the afternoon을 붙여요.
:::

::: check
오전 8시 5분, 오후 6시 45분

Eight oh five. Six forty-five, 또는 a quarter to seven. 0을 oh로 읽고, 45분은 다음 시까지 15분 남은 때예요.
:::

::: check
"회의는 한 시간 반 걸려요. 4시쯤 끝나요."

The meeting takes an hour and a half. It ends around four. 앞은 길이, 뒤는 시각이에요.
:::

::: check
안 보고 해 보기: 내 하루를 시각 다섯 개로 말해 보세요. 일어나고, 출근하고, 점심 먹고, 퇴근하고, 자는 때예요.

I get up at six forty-five. I start work at nine. Lunch is around twelve thirty. 하나쯤은 quarter나 half past로 바꿔 말해 봐요.
:::
