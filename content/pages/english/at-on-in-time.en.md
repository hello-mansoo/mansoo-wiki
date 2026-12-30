---
{
  "title": "At, on, in: time",
  "summary": "A moment takes at, a day takes on, a month or year takes in, plus the traps such as in ten minutes"
}
---
## Why bother?

"See you on Thursday, January 7, at 10 in the morning." In many languages one ending does all of it (목요일 10시에). In English you stop: in January, on January, at 10, which goes where?

There is one rule. **Wide takes *in*, a day takes *on*, a moment takes *at*.** All you need is the picture of time narrowing from a big box to a small dot.

## Names first

- **in = a wide box**: a century, a year, a season, a month, and the parts of a day.
- **on = one square of the calendar**: a weekday, a date, a birthday.
- **at = a dot on the clock**: an hour, noon, midnight.
- **in ten minutes**: ten minutes from now (10분 뒤). It does not mean "within".

## Where we start

You are setting up one meeting. At first you know only "next January". We start from the big box and narrow it to a square of the calendar, and then to a dot on the clock.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "Narrowing down one meeting: from a box to a dot", "width": 480, "height": 296, "frames": [{"title": "a year", "note": "The biggest box. Inside a box, it is **in**.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "red"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "in 2027", "tone": "blue", "size": 22}]}, {"title": "a month", "note": "A month is a box as well, so **in**. The same goes for seasons.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "red"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "in January", "tone": "blue", "size": 22}], "guess": {"ask": "From a month to a day. ___ January 7", "choices": ["in", "on", "at"], "answer": ["on"]}}, {"title": "a day", "note": "Now it is **one square** of the calendar. Weekdays and dates take **on**.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "gray"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "gray", "size": 17}, {"id": "day", "type": "box", "x": 100, "y": 92, "w": 280, "h": 94, "tone": "red"}, {"id": "dt", "type": "text", "x": 114, "y": 116, "label": "on Thursday, January 7", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "on Thursday, January 7", "tone": "blue", "size": 22}], "guess": {"ask": "The morning of that Thursday. Which one?", "choices": ["in Thursday morning", "on Thursday morning", "at Thursday morning"], "answer": ["on Thursday morning"]}}, {"title": "part of a day", "note": "Any morning: in the morning. The morning of **one day**: **on** Thursday morning.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "gray"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "gray", "size": 17}, {"id": "day", "type": "box", "x": 100, "y": 92, "w": 280, "h": 94, "tone": "gray"}, {"id": "dt", "type": "text", "x": 114, "y": 116, "label": "on Thursday, January 7", "tone": "gray", "size": 17}, {"id": "part", "type": "box", "x": 140, "y": 128, "w": 200, "h": 46, "tone": "red"}, {"id": "pt", "type": "text", "x": 152, "y": 148, "label": "in the morning", "tone": "red", "size": 15}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "on Thursday morning", "tone": "blue", "size": 22}], "guess": {"ask": "And now one dot on the clock. ___ 10", "choices": ["at", "on", "in"], "answer": ["at"]}}, {"title": "a moment", "note": "A **dot** on the clock. When you speak, the narrow part comes first.", "add": [{"id": "year", "type": "box", "x": 24, "y": 20, "w": 432, "h": 190, "tone": "gray"}, {"id": "yt", "type": "text", "x": 38, "y": 44, "label": "in 2027", "tone": "gray", "size": 17}, {"id": "month", "type": "box", "x": 60, "y": 56, "w": 360, "h": 142, "tone": "gray"}, {"id": "mt", "type": "text", "x": 74, "y": 80, "label": "in January", "tone": "gray", "size": 17}, {"id": "day", "type": "box", "x": 100, "y": 92, "w": 280, "h": 94, "tone": "gray"}, {"id": "dt", "type": "text", "x": 114, "y": 116, "label": "on Thursday, January 7", "tone": "gray", "size": 17}, {"id": "part", "type": "box", "x": 140, "y": 128, "w": 200, "h": 46, "tone": "gray"}, {"id": "pt", "type": "text", "x": 152, "y": 148, "label": "in the morning", "tone": "gray", "size": 15}, {"id": "dot", "type": "circle", "x": 300, "y": 158, "r": 7, "tone": "red", "fill": "solid"}, {"id": "at", "type": "text", "x": 232, "y": 166, "label": "at 10", "tone": "red", "size": 17}, {"id": "full", "type": "text", "x": 24, "y": 248, "label": "at 10 on Thursday, January 7", "tone": "blue", "size": 22}]}]}
```
:::

When you speak, it goes the other way, the narrow part first: "at 10 on Thursday, January 7". In relaxed speech people say "Thursday at 10" and drop the *on*.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **schedule** (일정) | **SKEJ**-uul [ˈskɛdʒʊl] | My schedule is full. |
| **appointment** (병원·상담 약속) | uh-**POYNT**-muhnt [əˈpɔɪntmənt] | I have an appointment at two. |
| **midnight** (자정) | **MID**-nyt [ˈmɪdˌnaɪt] | The store closes at midnight. |
| **Thursday** (목요일) | **THERZ**-day [ˈθɝzˌdeɪ] | See you on Thursday. |
| **January** (1월) | **JAN**-yoo-air-ee [ˈdʒænjuˌɛri] | My birthday is in January. |
| **weekend** (주말) | **WEE**-kend [ˈwiˌkɛnd] | Any plans for the weekend? |
| **in an hour** (한 시간 뒤에) | in-uh-**NOW**-er | Call me in an hour. |
| **in the morning** (아침에) | in-thuh-**MOR**-ning | I run in the morning. |

## Lines to choose from

### At: a moment

| You want to say | Say this | Why *at*? |
|---|---|---|
| Ten o'clock (10시에) | See you at ten. | A dot on the clock |
| Noon, midnight (정오에, 자정에) | at noon / at midnight | Twelve is a dot |
| Lunch (점심때) | Let's talk at lunch. | A meal counts as a point |
| Night (밤에) | at night | A fixed phrase. *In the night* means in the middle of it |
| Now (지금은요) | at the moment | The point called now |

### On: a day

| You want to say | Say this | Why *on*? |
|---|---|---|
| Thursday (목요일에) | See you on Thursday. | One square. In speech the *on* may go |
| Every Monday (월요일마다) | on Mondays | The *s* means every week |
| A date (1월 7일에) | on January 7 | Read it as *January seventh* |
| A birthday (제 생일에) | on my birthday | It is a day |
| Thursday morning (목요일 아침에) | on Thursday morning | A morning, but of **one day**, so *on* |
| The weekend (주말에) | on the weekend / at the weekend | American first, British second |

### In: a wide time

| You want to say | Say this | Why *in*? |
|---|---|---|
| A month, a year (1월에, 2027년에) | in January / in 2027 | Boxes |
| Winter (겨울에) | in the winter | A season is a box, too |
| Morning, evening (아침에, 저녁에) | in the morning / in the evening | A wide part of the day |
| Ten minutes from now (10분 뒤에) | I'll be there in ten minutes. | When ten minutes have passed |
| Before an hour is over (한 시간 안에) | within an hour | For "no later than", use *within* |

### No preposition at all

| You want to say | Say this | Watch out |
|---|---|---|
| Next week, last month (다음 주에, 지난달에) | next week / last month | Not *in next week* |
| This Thursday (이번 목요일에) | this Thursday | None before *this, next, last, every* |
| Tomorrow (내일) | tomorrow / this morning | Not *at tomorrow* |
| What time? (몇 시에) | What time should we meet? | No need to begin with *at* |

## Why it works

1. **The pictures of place moved over to time.** Inside a box, *in*. On a square of the calendar, *on*. The dot the hand points at, *at*.
2. **The most exact word wins.** It is "in the morning", but Thursday morning names a day, so "on Thursday morning".
3. **"In ten minutes" is the end of the box.** You arrive when a box ten minutes long has gone by.

## How people really do it

- **In speech the *on* before a day often goes.** "See you Thursday!" is the most common. In an email, "on Thursday" looks tidier.
- **"Next Thursday" confuses native speakers, too.** Is it this week or the week after? Add the date: "Thursday the seventh".
- ***First thing in the morning* means as soon as work starts.** "I'll do it first thing" is a promise to do it before anything else.

## Where it breaks

- **"I'll be back in an hour" means after an hour.** If it will be sooner, say "within an hour". For a promise, a clock time such as "at three" is safest.
- **Not *at the morning* or *in Thursday*.** In the morning, on Thursday.
- ***On time* is not *in time*.** *On time* is exactly as planned. *In time* is early enough. "The train was on time, so I got there in time for the show."
- **Do not write a date in numbers only.** 1/7 is January 7 in the US and July 1 in Britain. Write "January 7" or "Jan 7".

::: edge
Across time zones, **the zone** matters more than the preposition: "at 10 a.m. Seoul time" or "10 a.m. KST". *Midnight* is unclear, too, since people disagree about which day it belongs to. For a deadline, "11:59 p.m. on Thursday" leaves no doubt.
:::

## Compared with

| | Place | Time |
|---|---|---|
| **in**, a wide inside | in Seoul | in January |
| **on**, a surface or square | on Main Street | on Thursday |
| **at**, a point | at the station | at ten |

Read it down the columns. Setting up a meeting uses both at once: "Let's meet **at** the station **at** ten **on** Thursday."

## Check yourself

Cover the English. First say which it is: a box, a square, or a dot.

::: check
January 7, seven in the evening (1월 7일 저녁 7시에).

Let's meet at seven in the evening on January 7. Shorter: at 7 p.m. on January 7.
:::

::: check
You will arrive ten minutes from now.

I'll be there in ten minutes. People can guess what *after ten minutes* means, but counting from now, *in* is natural.
:::

::: check
Ask whether someone is free on the morning of next Thursday.

Are you free next Thursday morning? With *next* there is no *on*.
:::

::: check
Without looking: choose one appointment from your calendar and say it with the month, the day and the time. Then make it as short as you can.

For example: I have a dentist appointment at 3 p.m. on Tuesday, January 12. Short: Dentist, Tuesday at 3. What is left at the end is what matters most.
:::
