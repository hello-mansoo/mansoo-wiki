---
{
  "title": "Did or have done?",
  "summary": "You lost it on Monday, so why say I've lost it? Name the time and use did. Talk about now and use have"
}
---
## Why bother?

Your wallet is gone (지갑을 잃어버렸어요). At the lost and found, do you say *I lost my wallet* or *I've lost my wallet*? Both report the same event. But the second also says **it is still missing, so please help**.

The name is the worst part. It happened in the past, so why is it called the **present** perfect? Because of *have*. *Have* is not past but present: you **now** hold something that happened.

## Names first

- **past simple** (과거): the second form on its own. *Lost, went, ate.* Questions and negatives take *did*.
- **present perfect** (현재완료): **have/has + the third form**. *Have lost, has gone.*
- **have and has**: *have* for I, you, we, they. *Has* for he, she, it.
- **short forms**: I've, she's, haven't, hasn't. In speech these are normal.
- **third form, or past participle** (과거분사): regular verbs use *-ed* again. The common verbs have their own, and the table below collects them.

## Where we start

Today is Thursday. On Monday you lost your wallet. That is the only event. We change **what you want to say about it** and watch the sentence change.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "One wallet, did and have done", "width": 480, "height": 250, "frames": [{"title": "what happened that day", "note": "It has a time, **Monday**. You report what happened then.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "now", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "past", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "future", "tone": "gray", "size": 15}, {"id": "d1", "type": "circle", "x": 110, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u2", "type": "text", "x": 85.475, "y": 154, "label": "Monday", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "lost", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I lost my wallet on Monday.", "tone": "blue", "size": 20}], "guess": {"ask": "At the lost and found, and it is still missing. You say:", "choices": ["I've lost my wallet.", "I was losing my wallet.", "I lose my wallet."], "answer": ["I've lost my wallet."]}}, {"title": "it is still gone", "note": "The same event, but the arrow reaches **now**. So you are looking for it.", "remove": ["d1", "u2"], "add": [{"id": "d3", "type": "circle", "x": 110, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u4", "type": "text", "x": 85.475, "y": 154, "label": "Monday", "tone": "gray", "size": 15}, {"id": "a5", "type": "arrow", "x": 122, "y": 104, "x2": 294, "y2": 104, "tone": "red"}, {"id": "o6", "type": "text", "x": 175.15, "y": 88, "label": "still gone", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have lost", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've lost my wallet.", "tone": "blue", "size": 20}], "guess": {"ask": "You found it on Wednesday. I ___ it, but I found it.", "choices": ["lost", "have lost", "lose"], "answer": ["lost"]}}, {"title": "found it", "note": "You have it now. The arrow is cut, so it goes back to the **past**.", "remove": ["d3", "u4", "a5", "o6"], "add": [{"id": "d7", "type": "circle", "x": 110, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u8", "type": "text", "x": 85.475, "y": 154, "label": "Monday", "tone": "ink", "size": 15}, {"id": "d9", "type": "circle", "x": 210, "y": 126, "r": 10, "tone": "blue", "fill": "solid"}, {"id": "u10", "type": "text", "x": 173.55, "y": 154, "label": "Wednesday", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "lost, found", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I lost it, but I found it.", "tone": "blue", "size": 20}], "guess": {"ask": "Any time in your life. ___ you ever lost your wallet?", "choices": ["Did", "Have", "Were"], "answer": ["Have"]}}, {"title": "ever, in your life?", "note": "It sweeps your whole life **up to now**. When does not matter.", "remove": ["d7", "u8", "d9", "u10"], "add": [{"id": "b11", "type": "line", "x": 40, "y": 104, "x2": 296, "y2": 104, "tone": "red", "width": 6}, {"id": "t12", "type": "line", "x": 40, "y": 94, "x2": 40, "y2": 114, "tone": "red"}, {"id": "o13", "type": "text", "x": 121.975, "y": 88, "label": "even once?", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have … ever", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "Have you ever lost your wallet?", "tone": "blue", "size": 20}], "guess": {"ask": "Two times so far. I ___ it twice.", "choices": ["lost ever", "'ve lost", "was lost"], "answer": ["'ve lost"]}}, {"title": "twice so far", "note": "You say **how many**, but not yet when.", "remove": ["b11", "t12", "o13"], "add": [{"id": "b14", "type": "line", "x": 40, "y": 104, "x2": 296, "y2": 104, "tone": "gray", "width": 6}, {"id": "d15", "type": "circle", "x": 90, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "d16", "type": "circle", "x": 210, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "o17", "type": "text", "x": 141.175, "y": 88, "label": "twice", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "have lost … twice", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've lost it twice.", "tone": "blue", "size": 20}], "guess": {"ask": "Now ask about the time. When ___ you lose it?", "choices": ["have", "did", "were"], "answer": ["did"]}}, {"title": "when?", "note": "The moment you ask **when**, it is did. Open with have, go on with did.", "remove": ["b14", "d15", "d16", "o17"], "add": [{"id": "r18", "type": "circle", "x": 90, "y": 126, "r": 9, "tone": "gray"}, {"id": "d19", "type": "circle", "x": 210, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u20", "type": "text", "x": 177.675, "y": 154, "label": "last year", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "did … lose", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "When did you lose it?", "tone": "blue", "size": 20}]}]}
```
:::

The rule fits on one line. **Name the time, use *did*. Talk about now, use *have*.**

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **ever** (한 번이라도) | **EV**-er [ˈɛvər] | Have you ever tried it? |
| **never** (한 번도 … 않다) | **NEV**-er [ˈnɛvər] | I've never seen snow. |
| **once** (한 번) | **WUHNS** [wʌns] | I've been there once. |
| **twice** (두 번) | **TWYS** [twaɪs] | I've read it twice. |
| **lose** (잃어버리다) | **LOOZ** [luz] | Don't lose your ticket. |
| **bought** (buy의 둘째, 셋째 꼴) | **BAWT** [bɔt] | I bought it online. |
| **haven't** (have not) | **HAV**-uhnt [ˈhævənt] | I haven't decided yet. |
| **have you ever** (…해 본 적 있어요?) | hav-yoo-**EV**-er | Have you ever lived abroad? |

## Lines to choose from

### Did: a past with a time

| You want to say | Say this | Why *did*? |
|---|---|---|
| Yesterday (어제 봤어요) | I saw it yesterday. | *Yesterday, last week, two days ago, in 2020* all ask for it |
| When? (언제 샀어요?) | When did you buy it? | A question with *when* takes *did* |
| Last night's sleep (잘 잤어요?) | Did you sleep well? | You both know which night |
| Lunch (점심 뭐 먹었어요?) | What did you have for lunch? | Lunchtime is over |
| As a child (어릴 때 배웠어요) | I learned to swim when I was a kid. | *When I was …* is a past time, too |

### Have done: a past that reaches now

| You want to say | Say this | What is left now? |
|---|---|---|
| Homework is done (숙제 다 했어요) | I've finished my homework. | So you are free to play |
| Undecided (아직 못 정했어요) | I haven't decided yet. | You are still thinking |
| Forgotten password (비밀번호를 잊어버렸어요) | I've forgotten my password. | You cannot get in now |
| Just arrived (방금 도착했어요) | I've just arrived. / I just got here. | You are here. The second is more relaxed |
| Ever tried it? (먹어 본 적 있어요?) | Have you ever tried it? | Whether the experience exists |
| First time here (여기 처음 와 봐요) | I've never been here before. | The lack of it is still true |
| Three times (세 번 봤어요) | I've seen it three times. | A count up to now |
| Seen Sam? (요즘 샘 봤어요?) | Have you seen Sam lately? | *Lately* runs up to now |
| Three years (3년째 일해요) | I've worked here for three years. | You still work here |
| The best ever (이렇게 맛있는 건 처음이에요) | This is the best thing I've ever eaten. | In your whole life so far |

### Open with *have*, go on with *did*

> **Mina**: Have you ever been to Jeju?
>
> **Leo**: Yeah, I've been there twice.
>
> **Mina**: Oh, nice! When did you go?
>
> **Leo**: I went last spring. It rained the whole time.
>
> **Mina**: Oh no. Did you still have fun?
>
> **Leo**: I did! I ate so much.

Whether you have been there takes *have*. When, and how it was, take *did*. The news works the same way: the first sentence announces with *have*, and the details follow in the past.

### The three forms of common verbs

| Pattern | First, second, third |
|---|---|
| All the same | put, put, put / cut, cut, cut / read, read, read (the last two sound like *red*) |
| Second = third | buy, bought, bought / find, found, found / have, had, had / leave, left, left / lose, lost, lost / make, made, made / meet, met, met |
| First = third | come, came, come / run, ran, run / become, became, become |
| All different | be, was/were, been / do, did, done / eat, ate, eaten / go, went, gone / see, saw, seen / take, took, taken / write, wrote, written |
| Regular | work, worked, worked / finish, finished, finished |

## Why it works

1. ***Have* is now.** "I have a car" means there is a car now. Picture "I have lost it" the same way: you hold the state of having lost it, now.
2. **So it cannot meet *yesterday*.** *Have* points at now, *yesterday* at a time that is over. In one sentence they point at two places.
3. ***Today* and *this week* allow both.** The box is still open. If lunch is still possible, "I haven't had lunch today". Late in the evening, "I didn't have lunch today".

## How people really do it

- **Americans often use the past with *just, already, yet*.** "Did you eat yet?" "I already ate." In Britain "Have you eaten yet?" is more common. People understand both.
- **Keep *have* in short answers.** "Have you finished?" "Yes, I have." "Not yet." A question with *have* gets an answer with *have*.
- ***I've got* is not a perfect in meaning.** It says that you have something. "I've got a question" simply means you have one.

## Where it breaks

- **Not *I have seen him yesterday*.** "I saw him yesterday."
- **Not *When have you bought it?*** "When did you buy it?"
- **Not *Did you ever been to …?*** The third form needs *have*: "Have you ever been to …?"
- **Not *I have went*.** *Went* is the second form. Say "I've gone" or "I went".

::: edge
For **a finished age or a person who has died**, do not use *have*. "Shakespeare wrote 'Hamlet'." Of a living writer you say "She's written three novels", because the story is still open and there may be a fourth.
:::

## Compared with

| | did | have done |
|---|---|---|
| The question it answers | What happened, and when? | So how are things now? |
| Words that come with it | yesterday, last, ago, in 2020, when | ever, never, already, yet, so far, for, since |
| In Korean | (그때 했어요) | (한 적 있어요, 벌써 했어요, …째예요) |
| About now | It says nothing | Something is left |

If you write software: *did* is **a line in the log with a time on it**, and *have done* is **the state on the screen right now**. A log line needs a time. A state only has now.

## Check yourself

Cover the English. First say whether it is about a time or about now.

::: check
Your keys are gone, and you cannot get into the house (열쇠를 잃어버렸어요).

Now is the problem. I've lost my keys. I can't get in. In America *I lost my keys* is common, too, since the next sentence makes "now" clear.
:::

::: check
Ask whether someone knows a restaurant. The answer is yes, last week.

Have you been to that restaurant? Yes, I went last week. Experience takes *have*, last week takes *went*. *I have gone last week* does not work.
:::

::: check
It is three in the afternoon, and you are on your second coffee.

I've had two cups of coffee today. The day is still open, and there may be a third. Just before bed, *I had two cups today* is fine as well.
:::

::: check
Without looking: make three questions with "Have you ever …?", answer them yourself, and add one sentence in the past that says when.

For example: Have you ever broken a bone? Yes, I have. I broke my arm when I was ten.
:::
