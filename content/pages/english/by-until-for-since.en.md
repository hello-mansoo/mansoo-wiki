---
{
  "title": "By, until, for, since",
  "summary": "Finishing once before a time, going on up to it, measuring a length, and naming a starting point"
}
---
## Why bother?

Someone writes *Please send it until Thursday*. The reader is puzzled, because that means "keep sending it, all the way to Thursday".

Many languages use one word (까지) for two things: to **finish once** before a time, and to **go on** up to a time. English splits them into two words, and appointments have been missed over the difference.

## Names first

- **by**: no later than. Finish it once, at any moment before.
- **until (till)**: all the way to that time, and then it stops.
- **for**: how long. A **length** follows.
- **since**: from then to now. A **starting point** follows.
- **deadline**: the last moment to finish something (마감).

## Step by step

Here are the four words, one after another, on the same week.

::: sketch
```json
{"kind": "frames", "caption": "Four words on the same week", "width": 480, "height": 292, "frames": [{"title": "by: no later than", "note": "Send it **once**, at any moment up to Thursday. That makes it a dot.", "add": [{"id": "axis", "type": "line", "x": 24, "y": 130, "x2": 456, "y2": 130, "tone": "gray"}, {"id": "tick0", "type": "line", "x": 62, "y": 122, "x2": 62, "y2": 138, "tone": "gray"}, {"id": "day0", "type": "text", "x": 48, "y": 164, "label": "Mon", "tone": "ink", "size": 16}, {"id": "tick1", "type": "line", "x": 151, "y": 122, "x2": 151, "y2": 138, "tone": "gray"}, {"id": "day1", "type": "text", "x": 137, "y": 164, "label": "Tue", "tone": "ink", "size": 16}, {"id": "tick2", "type": "line", "x": 240, "y": 122, "x2": 240, "y2": 138, "tone": "gray"}, {"id": "day2", "type": "text", "x": 226, "y": 164, "label": "Wed", "tone": "ink", "size": 16}, {"id": "tick3", "type": "line", "x": 329, "y": 122, "x2": 329, "y2": 138, "tone": "gray"}, {"id": "day3", "type": "text", "x": 315, "y": 164, "label": "Thu", "tone": "ink", "size": 16}, {"id": "tick4", "type": "line", "x": 418, "y": 122, "x2": 418, "y2": 138, "tone": "gray"}, {"id": "day4", "type": "text", "x": 404, "y": 164, "label": "Fri", "tone": "ink", "size": 16}, {"id": "dot", "type": "circle", "x": 329, "y": 130, "r": 11, "tone": "red", "fill": "solid"}, {"id": "maybe1", "type": "circle", "x": 151, "y": 130, "r": 7, "tone": "gray"}, {"id": "maybe2", "type": "circle", "x": 240, "y": 130, "r": 7, "tone": "gray"}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "by Thursday", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "Send it by Thursday.", "tone": "blue", "size": 20}], "guess": {"ask": "You stay up to Thursday. I'm here ___ Thursday.", "choices": ["by", "until", "since"], "answer": ["until"]}}, {"title": "until: all the way", "note": "I **stay** here, and the line stops on Thursday.", "remove": ["dot", "maybe1", "maybe2"], "add": [{"id": "bar", "type": "line", "x": 62, "y": 100, "x2": 329, "y2": 100, "tone": "red", "width": 5}, {"id": "stop", "type": "circle", "x": 329, "y": 100, "r": 8, "tone": "red", "fill": "solid"}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "until Thursday", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "I'm here until Thursday.", "tone": "blue", "size": 20}], "guess": {"ask": "Now only the length. I'll stay ___ three days.", "choices": ["for", "since", "by"], "answer": ["for"]}}, {"title": "for: a length", "note": "Only **how long** it is. The days themselves do not matter.", "remove": ["stop"], "add": [{"id": "bar", "type": "line", "x": 62, "y": 100, "x2": 329, "y2": 100, "tone": "red", "width": 5}, {"id": "e1", "type": "line", "x": 62, "y": 88, "x2": 62, "y2": 112, "tone": "red"}, {"id": "e2", "type": "line", "x": 329, "y": 88, "x2": 329, "y2": 112, "tone": "red"}, {"id": "len", "type": "text", "x": 155, "y": 84, "label": "three days", "tone": "red", "size": 17}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "for three days", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "I'll stay for three days.", "tone": "blue", "size": 20}], "guess": {"ask": "From Monday to now. I've been here ___ Monday.", "choices": ["for", "until", "since"], "answer": ["since"]}}, {"title": "since: from then to now", "note": "It names **the start**, and the line runs up to now. It travels with have.", "remove": ["e1", "e2", "len"], "add": [{"id": "now", "type": "line", "x": 240, "y": 50, "x2": 240, "y2": 122, "tone": "yellow", "dash": true}, {"id": "nowt", "type": "text", "x": 226, "y": 44, "label": "now", "tone": "yellow", "size": 16}, {"id": "start", "type": "circle", "x": 62, "y": 100, "r": 9, "tone": "red", "fill": "solid"}, {"id": "bar", "type": "line", "x": 62, "y": 100, "x2": 240, "y2": 100, "tone": "red", "width": 5}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "since Monday", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 24, "y": 246, "label": "I've been here since Monday.", "tone": "blue", "size": 20}]}, {"title": "side by side", "note": "**Done in one go**: by. **Going on**: the other three.", "remove": ["now", "nowt", "start", "bar", "say"], "add": [{"id": "dot", "type": "circle", "x": 329, "y": 110, "r": 8, "tone": "red", "fill": "solid"}, {"id": "t1", "type": "text", "x": 343, "y": 104, "label": "by", "tone": "red", "size": 16}, {"id": "u", "type": "line", "x": 62, "y": 88, "x2": 329, "y2": 88, "tone": "blue", "width": 4}, {"id": "t2", "type": "text", "x": 343, "y": 82, "label": "until", "tone": "blue", "size": 16}, {"id": "f", "type": "line", "x": 62, "y": 62, "x2": 329, "y2": 62, "tone": "ink", "width": 4}, {"id": "t3", "type": "text", "x": 343, "y": 60, "label": "for", "tone": "ink", "size": 16}, {"id": "s", "type": "line", "x": 62, "y": 38, "x2": 240, "y2": 38, "tone": "yellow", "width": 4}, {"id": "t4", "type": "text", "x": 254, "y": 38, "label": "since", "tone": "yellow", "size": 16}, {"id": "word", "type": "text", "x": 24, "y": 212, "label": "A dot, or a line?", "tone": "ink", "size": 22}]}]}
```
:::

*By* is **a dot**. *Until*, *for* and *since* are **lines**. Before you speak, ask: "Is it done in one go, or does it go on?"

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **deadline** (마감) | **DED**-lyn [ˈdɛdˌlaɪn] | The deadline is Thursday. |
| **until** (…까지 쭉) | uhn-**TIL** [ənˈtɪl] | Wait here until six. |
| **since** (…부터) | **SINS** [sɪns] | I've been here since noon. |
| **during** (… 중에) | **DOOR**-ing [ˈdʊrɪŋ] | No phones during the movie. |
| **within** (… 안에) | wi-**THIN** [wɪˈðɪn] | Reply within a day. |
| **finish** (끝내다) | **FIN**-ish [ˈfɪnɪʃ] | I'll finish it by five. |
| **for a while** (한동안) | fer-uh-**WYL** | I haven't slept well for a while. |
| **by the end of** (…이 끝날 때까지) | by-thee-**EN**-duv | It's due by the end of the week. |

## Lines to choose from

### By: no later than

| You want to say | Say this | When |
|---|---|---|
| Send it before then (목요일까지 보내 주세요) | Could you send it by Thursday? | Wednesday is fine, too |
| Be there (5시까지 갈게요) | I'll be there by five. | Perhaps earlier |
| Today (오늘 안으로) | by the end of the day | In email also *by EOD* |
| Already over (도착했을 때는 이미) | By the time I got there, it was over. | It had finished before that moment |

### Until: all the way to

| You want to say | Say this | When |
|---|---|---|
| Opening hours (9시까지 열어요) | We're open until nine. | The shop stays open up to then |
| Time off (목요일까지 휴가예요) | I'm off until Thursday. | Unclear about Thursday itself, so add "I'm back on Thursday" |
| Not before (6시는 돼야 해요) | I'm not free until six. | *Not … until* means only from then on |
| Waiting (비가 그칠 때까지) | Let's wait until the rain stops. | No *will* after *until* |

### For and since: how long, from when

| You want to say | Say this | When |
|---|---|---|
| Three days now (사흘 됐어요) | I've had a cough for three days. | A length |
| From Monday (월요일부터요) | I've had it since Monday. | A starting point |
| Still here (여기 산 지 5년) | I've lived here for five years. | You still do |
| Not any more (예전에 5년 살았어요) | I lived there for five years. | Over. There is no *have* |
| From childhood (어릴 때부터) | since I was a kid | A whole clause may follow |
| Long time (오랜만이에요) | It's been a while. / I haven't seen you for ages. | The first thing you say when you meet |

### Neighbors that get mixed up

| You want to say | Say this | When |
|---|---|---|
| In the meeting (회의 중에) | during the meeting | A noun follows |
| As I was meeting (회의하는 동안) | while I was in the meeting | A clause follows |
| Not over two hours (두 시간 안에) | within two hours | Two hours is the limit |
| Weekdays (월요일부터 금요일까지) | Monday through Friday / from Monday to Friday | *Through* is American, and Friday is included for certain |
| At most ten (최대 10명까지) | up to ten people | A number, not a time |
| This is enough (여기까지 할게요) | Let's stop here. | The Korean word (까지) is not always *by* or *until* |

## How people really do it

- **For deadlines they also say *due*.** "It's due Thursday." The shortest question is "When is it due?"
- ***For* sometimes disappears.** "I've lived here five years." In a negative sentence it stays: "I haven't slept for days."
- **They exaggerate: "since forever".** It means "for a very long time", and it is playful, among friends.

## Where it breaks

- **Not *send it until Thursday*.** Things you do in one go, such as *send, finish, arrive*, take *by*. Things that go on, such as *stay, wait, work*, take *until*.
- **Not *since three days*.** A length takes *for*. *Since* goes with a time you can point at: Monday, 2024, last week.
- **Not *during three days*, either.** How long is *for three days*. Inside what is *during the trip*.
- **People disagree about whether "until Thursday" includes Thursday.** If it matters, write "through Thursday" or "I'm back on Friday, January 8".

::: edge
For a deadline, give **the hour and the time zone**. Some read "by Thursday" as Thursday morning, and others as Thursday night. "By Thursday, 6 p.m. Seoul time" leaves nothing to argue about.
:::

## Check yourself

Cover the English. First say whether it is a dot or a line.

::: check
Answer me no later than Friday (금요일까지 답 주세요). And: you are staying in Busan up to Friday (금요일까지 부산에 있어요).

The first is a dot: Please let me know by Friday. The second is a line: I'm in Busan until Friday.
:::

::: check
The doctor asks when it began. It was yesterday, and today is the second day.

It started yesterday. I've had it for two days. / I've had it since yesterday. A length takes *for*, and a starting point takes *since*.
:::

::: check
Your phone rang in the middle of a meeting. Say it once with *during* and once with *while*.

My phone rang during the meeting. / My phone rang while I was in the meeting. The only difference is whether a noun or a clause follows.
:::

::: check
Without looking: say four things about yourself, using *by*, *until*, *for* and *since* once each.

For example: I have to finish this by Friday. I work until six. I've lived here for three years. I've been learning English since last month.
:::
