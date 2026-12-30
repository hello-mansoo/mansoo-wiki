---
{
  "title": "Tenses at a glance",
  "summary": "One lunch on the line of time: I ate, I was eating, I've eaten, I'm going to eat, and which Korean ending goes with each"
}
---
## Why bother?

You want to say that you had lunch, and you stop. *I ate? I've eaten? I was eating?* In Korean all three sit close together (먹었어요).

Korean gets a lot of work out of **one ending** (-었-): eating yesterday, having eaten already, and eating there often in the old days can all end the same way. English splits them into different forms. So before you look for a word, decide **where on the line of time you stand** as you speak. This page is a map from the Korean ending to the English form.

## Names first

- **tense** (시제): showing when something happens through the shape of the verb.
- **past simple** (과거): ate, went, did. It happened then, and it is over.
- **continuous** (진행): be + **-ing**. It is going on. *Am eating, was eating.*
- **present perfect** (현재완료): **have/has + the third form**. Something earlier is tied to now. *Have eaten.* The name confuses people because the event is past while *have* is present.
- **third form, or past participle** (과거분사): the third of eat, ate, **eaten**. *Been*, in be, was, **been**, is one, too.

## Where we start

Draw time as one line across the page, with "now" standing in the middle. We put a single thing on it, **having lunch**, and change only its place and its shape. There are three shapes.

- **A dot**: the fact that it happened or will happen.
- **A line**: it is going on. That is *-ing*.
- **An arrow that reaches**: something earlier is tied to a later moment. That is *have*.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "One lunch, moved along the line of time", "width": 480, "height": 250, "frames": [{"title": "ate: a dot", "note": "You know when. It was at noon, and it is **over**.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "now", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "past", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "future", "tone": "gray", "size": 15}, {"id": "d1", "type": "circle", "x": 150, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u2", "type": "text", "x": 134.1, "y": 154, "label": "noon", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "ate", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I ate at noon.", "tone": "blue", "size": 20}], "guess": {"ask": "The call came in the middle of it. I ___ when you called.", "choices": ["ate", "was eating", "have eaten"], "answer": ["was eating"]}}, {"title": "was eating: a line", "note": "At the moment of the call, it was **going on**.", "remove": ["d1", "u2"], "add": [{"id": "b3", "type": "line", "x": 100, "y": 104, "x2": 200, "y2": 104, "tone": "red", "width": 6}, {"id": "d4", "type": "circle", "x": 150, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u5", "type": "text", "x": 119.4, "y": 154, "label": "your call", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "was eating", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I was eating when you called.", "tone": "blue", "size": 20}], "guess": {"ask": "Someone invites you now, and you are full. What do you say?", "choices": ["I was eating.", "I've already eaten.", "I eat."], "answer": ["I've already eaten."]}}, {"title": "have eaten: it reaches now", "note": "The meal is over, but the point is **now**. You are full.", "remove": ["b3", "d4", "u5"], "add": [{"id": "d6", "type": "circle", "x": 150, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "a7", "type": "arrow", "x": 162, "y": 104, "x2": 294, "y2": 104, "tone": "red"}, {"id": "o8", "type": "text", "x": 191.55, "y": 88, "label": "so I'm full", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have eaten", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've already eaten.", "tone": "blue", "size": 20}], "guess": {"ask": "You pick up with your mouth full. I ___ right now.", "choices": ["eat", "'m eating", "ate"], "answer": ["'m eating"]}}, {"title": "am eating: a line across now", "note": "The line runs across **now**. It is not over yet.", "remove": ["d6", "a7", "o8"], "add": [{"id": "b9", "type": "line", "x": 262, "y": 104, "x2": 338, "y2": 104, "tone": "red", "width": 6}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am eating", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm eating right now.", "tone": "blue", "size": 20}], "guess": {"ask": "The plan is made. I'm ___ at one.", "choices": ["going to eat", "eaten", "ate"], "answer": ["going to eat"]}}, {"title": "am going to eat: a dot ahead", "note": "It is ahead, and already **decided**.", "remove": ["b9"], "add": [{"id": "d10", "type": "circle", "x": 380, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u11", "type": "text", "x": 365.825, "y": 154, "label": "1:00", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am going to eat", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm going to eat at one.", "tone": "blue", "size": 20}], "guess": {"ask": "Do not call at one. I ___ then.", "choices": ["'ll be eating", "'ll have eaten", "was eating"], "answer": ["'ll be eating"]}}, {"title": "will be eating: a line ahead", "note": "At one, it will be **going on**.", "remove": ["d10", "u11"], "add": [{"id": "b12", "type": "line", "x": 340, "y": 104, "x2": 420, "y2": 104, "tone": "red", "width": 6}, {"id": "d13", "type": "circle", "x": 380, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u14", "type": "text", "x": 365.825, "y": 154, "label": "1:00", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will be eating", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll be eating at one.", "tone": "blue", "size": 20}], "guess": {"ask": "By two it is all done. By two, I'll ___.", "choices": ["be eating", "have eaten", "eat"], "answer": ["have eaten"]}}, {"title": "will have eaten: it reaches then", "note": "Stand at two and look back: it is **already done**.", "remove": ["b12", "d13", "u14"], "add": [{"id": "d15", "type": "circle", "x": 360, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "f16", "type": "line", "x": 430, "y": 74, "x2": 430, "y2": 126, "tone": "blue", "dash": true}, {"id": "a17", "type": "arrow", "x": 372, "y": 104, "x2": 424, "y2": 104, "tone": "red"}, {"id": "u18", "type": "text", "x": 415.825, "y": 154, "label": "2:00", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will have eaten", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll have eaten by two.", "tone": "blue", "size": 20}]}, {"title": "the three shapes", "note": "**A dot, a line, a reach.** Only the place changes.", "remove": ["d15", "f16", "a17", "u18"], "add": [{"id": "p1", "type": "circle", "x": 110, "y": 76, "r": 7, "tone": "red", "fill": "solid"}, {"id": "p2", "type": "circle", "x": 300, "y": 76, "r": 7, "tone": "red", "fill": "solid"}, {"id": "p3", "type": "circle", "x": 400, "y": 76, "r": 7, "tone": "red", "fill": "solid"}, {"id": "b19", "type": "line", "x": 80, "y": 93, "x2": 140, "y2": 93, "tone": "blue", "width": 6}, {"id": "b20", "type": "line", "x": 270, "y": 93, "x2": 330, "y2": 93, "tone": "blue", "width": 6}, {"id": "b21", "type": "line", "x": 370, "y": 93, "x2": 430, "y2": 93, "tone": "blue", "width": 6}, {"id": "a22", "type": "arrow", "x": 60, "y": 111, "x2": 140, "y2": 111, "tone": "ink"}, {"id": "a23", "type": "arrow", "x": 216, "y": 111, "x2": 296, "y2": 111, "tone": "ink"}, {"id": "a24", "type": "arrow", "x": 350, "y": 111, "x2": 430, "y2": 111, "tone": "ink"}, {"id": "form", "type": "text", "x": 20, "y": 176, "label": "a dot: ate, eat, will eat", "tone": "red", "size": 18}, {"id": "say", "type": "text", "x": 20, "y": 205, "label": "a line: was / am / will be eating", "tone": "blue", "size": 18}, {"id": "kor", "type": "text", "x": 20, "y": 234, "label": "a reach: had / have / will have eaten", "tone": "ink", "size": 18}]}]}
```
:::

Two questions before you speak are enough.

1. **Where is it?** Past, now, or ahead.
2. **What shape is it?** A dot, a line in progress, or something that reaches a later moment.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **already** (벌써, 이미) | awl-**RED**-ee [ɔlˈrɛdi] | I've already eaten. |
| **yet** (아직, 이제) | **YET** [jɛt] | Are you done yet? |
| **yesterday** (어제) | **YES**-ter-day [ˈjɛstərˌdeɪ] | I called you yesterday. |
| **tomorrow** (내일) | tuh-**MAH**-roh [təˈmɑˌroʊ] | See you tomorrow. |
| **usually** (보통) | **YOO**-zhuh-lee [ˈjuʒəli] | I usually get up at six. |
| **recently** (최근에) | **REE**-suhnt-lee [ˈrisəntli] | I moved here recently. |
| **right now** (지금 바로) | ryt-**NOW** | I can't talk right now. |
| **so far** (지금까지) | soh-**FAR** | So far, so good. |

## Lines to choose from

### From the Korean ending

| Korean | English | When you say it |
|---|---|---|
| at noon, yesterday (먹었어요) | I ate at noon. | It is over, and you know when |
| already (벌써 먹었어요) | I've already eaten. | So you are full now |
| ever tried it (먹어 봤어요, 먹은 적 있어요) | I've tried it before. | Experience. When does not matter |
| in the middle, back then (먹고 있었어요) | I was eating. | It was going on at that moment |
| often, in the old days (먹곤 했어요) | I used to eat there. | Not any more |
| it turned out they had (이미 먹었더라고요) | They had already eaten. | Earlier than another past event |
| always at noon (먹어요) | I eat at noon. | A habit |
| now (먹고 있어요) | I'm eating. | It is going on now |
| for an hour now (한 시간째 먹고 있어요) | I've been eating for an hour. | It began earlier and still goes on |
| decided just now (먹을게요) | I'll eat later. | You make up your mind as you speak |
| planned (먹을 거예요) | I'm going to eat at one. | The decision is already made |
| agreed on (먹기로 했어요) | We're [supposed to](/wiki/english/supposed-to) eat at six. | The plan says so |
| in the middle, later (먹고 있을 거예요) | I'll be eating at one. | It will be going on |
| done by then (다 먹었을 거예요) | I'll have eaten by two. | Finished before two |

### Past in Korean, present in English

When the Korean past ending describes how things **are now**, English does not use the past.

| Korean | English | Watch out |
|---|---|---|
| married (결혼했어요) | I'm married. | *I was married* sounds as if it were over. For the day itself: We got married in May |
| late (늦었어요!) | We're late! | You are late now |
| arrived (다 왔어요) | We're here. | *We're almost there* means nearly |
| a package (택배 왔어요) | Your package is here. | What came is here now |
| angry (화났어요?) | Are you mad? | You ask about the mood now |
| looks like her mother (엄마를 닮았어요) | She looks like her mom. | Always true |
| ready (다 됐어요) | It's ready. | Food, papers, anything |
| understood (알았어요) | Got it. / Okay. | *I knew it* means you saw it coming |

### Change the tense, change the message

| English | Korean | What it hides |
|---|---|---|
| I lived in Busan for ten years. | (부산에 10년 살았어요) | You live somewhere else now |
| I've lived in Busan for ten years. | (부산에 산 지 10년 됐어요) | You still live there |
| I called you. | (전화했어요) | A plain fact |
| I was going to call you. | (전화하려고 했어요) | But you did not |
| What do you do? | (무슨 일 하세요?) | It asks about your job |
| What are you doing? | (뭐 하고 있어요?) | It asks about this moment |

## Why it works

1. **The Korean past ending also covers a state that is left now.** "Late" (늦었어요) is about this minute. The English past does the opposite and draws a line: **that was then**. So "We were late" is about some other day.
2. ***Have* means that you hold it now.** Picture I **have** eaten as holding the meal in your hand at this moment. A full stomach or an experience, something is still with you.
3. ***-ing* stands in the middle.** You see neither the start nor the end. "I was eating" does not tell anyone whether you finished.

## How people really do it

- **Stories run in the past simple.** "I got up, had breakfast, and went out." Just put things in order. When in doubt, use the past, and bring out *have* only when you talk about **now**.
- **You can hardly hear *have*.** In "I've eaten" it is a single *v*. If you did not hear it, it may still have been there.
- **Americans often use the past with *already* and *yet*.** "Did you eat yet?" "I already ate." It is not a mistake.

## Where it breaks

- **Not *I have eaten lunch yesterday*.** Name a past time and you need the past: "I ate lunch yesterday."
- **Not *I'm knowing* or *I'm liking*.** Verbs of mind and state, such as *know, like, want, need*, stay simple: "I know."
- **No *will* after *when, if, until*, even for the future.** "Call me when you **get** home."
- **Do not translate ending by ending.** The doubled past in Korean (-었었-) is not always *had eaten*. If it means "in the old days", use *used to* or the plain past.

::: edge
Even with no time mentioned, use the past when you both **know which moment** you mean. About last night's match: "Did you see the game?" Walking out of the cinema: "Did you like it?"
:::

## Compared with

Put the three shapes in the three places, and you get one table.

| | Past | Now | Ahead |
|---|---|---|---|
| **a dot** | I ate | I eat (always) | I'll eat |
| **a line** | I was eating | I'm eating | I'll be eating |
| **a reach** | I had eaten | I've eaten | I'll have eaten |
| **a line that reaches** | I had been eating | I've been eating | I'll have been eating |

Read across and only *be* and *have* change: was, am, will be. Had, have, will have. To begin with, **the top two rows and *I've eaten*** will carry you through a whole day. The two ends of the last row are rare.

## Check yourself

Cover the English. First say the place and the shape.

::: check
You were asleep, and someone called (전화했을 때 자고 있었어요).

Past, and a line. I was sleeping when you called. The call is a dot, so *called*.
:::

::: check
You look at the clock and you have to run (늦었어요! 빨리 가요).

You are late now. We're late! Let's hurry. *We were late* would be about another day.
:::

::: check
Say in two sentences that you know the film, and that it was yesterday.

I've seen it. I saw it yesterday. The first is an experience that reaches now. The second is a dot on yesterday. Do not mix them in one sentence.
:::

::: check
Without looking: describe your day in five sentences. Use something you did, something that was going on, something already done, something you are doing, and something you plan.

For example: I got up at seven. I was having coffee when it started to rain. I've already finished my report. I'm studying English now. I'm going to cook tonight.
:::
