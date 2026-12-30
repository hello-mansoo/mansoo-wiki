---
{
  "title": "Moderating 1: opening, introductions, first question",
  "summary": "From walking on stage to the first question, in the order the audience wants to know things"
}
---
## Why bother?

It is seven in the evening. Sixty people are chatting, and the microphone is in your hand. In Korean the line comes by itself (지금부터 행사를 시작하겠습니다. 저는 오늘 사회를 맡은 지민입니다).

Word for word, it turns into this.

> *From now on, I will start the event. I am MC Jimin.*

Every word is a real word, and still it sounds off. *From now on* means "from this moment and ever after", and *MC Jimin* sounds like a rapper. On stage, people say this.

> Good evening, everyone! Let's get started. I'm Jimin, and I'll be your moderator tonight.

An audience wants to know the same few things every time: who is talking, what this is about, when it ends, how to ask a question, and who those people on stage are. Answer the five **in the order they wonder about them**, and before you know it you are at the first question.

## Names first

- **moderator** (모더레이터): the person who guides a discussion, keeps time and makes sure everyone gets to speak. A moderator keeps their own opinions out of it.
- **host, MC** (사회자): the person who runs the whole event and moves it from one item to the next, as at a show or an award ceremony.
- **panel**: the **group** of speakers who talk together. One of them is a **panelist**, spelled *panellist* in Britain.
- **Q&A**: the time for questions from the audience, short for *questions and answers*.
- **housekeeping**: at home, the cleaning. At an event, the short notices about restrooms, Wi-Fi and photos.
- **Please join me in welcoming …**: the nearly fixed line that asks the room to clap for someone.

## Where we start

We follow one made-up event. The speakers and companies are made up too.

| What | At seven o'clock |
|---|---|
| Event | Paper Lantern Dev Night |
| Topic | what breaks when a small app suddenly gets big |
| Time | 60 minutes (opening 5, discussion 40, questions 15) |
| Speakers | Siobhan Vale, Leo Marsh, Hana Brandt |
| What the audience knows | almost nothing; they are talking to their neighbors |

Fifteen minutes is 25% of sixty. The University of Toronto's guide asks moderators to leave at least that share for questions from the audience.

There is one test for choosing a line: **after hearing it, does the audience know what to do next?**

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "From the first hello to the first question: each line tells the room one more thing", "width": 480, "height": 244, "frames": [{"title": "hello", "note": "A noisy room takes a few seconds to settle. Open with a **greeting**, a line nobody minds missing.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Good evening, everyone!", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Thank you so much for coming.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "It is starting. Time to look up.", "tone": "ink", "size": 17}]}, {"title": "who I am", "note": "Your name and your role are enough. Leave out your career: tonight belongs to the speakers.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I'm Jimin, and I'll be", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "your moderator tonight.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "That is the person who will guide us.", "tone": "ink", "size": 17}], "guess": {"ask": "They know your name. What do they want to know next?", "choices": ["What tonight is about", "Your whole career", "If there are snacks left"], "answer": ["What tonight is about"]}}, {"title": "the topic", "note": "Do not read out the title. Say in plain words **what the talk is about**.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Tonight we're talking about", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "what breaks when an app gets big.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "That is my problem too. Good, I'm in the right place.", "tone": "ink", "size": 17}]}, {"title": "the plan", "note": "Once people know **how long** and **when they can ask**, they can relax and listen.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "We'll talk for about forty minutes,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "then take your questions.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "When it ends, and when it is my turn.", "tone": "ink", "size": 17}]}, {"title": "how to ask", "note": "Explain this **before** the talk starts. At the end, the questions people had are already gone.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "gray"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Got a question? Scan the code", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "and send it in anytime.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "I can send a question as soon as I think of it.", "tone": "ink", "size": 17}], "guess": {"ask": "Time to introduce the speakers. How much for each?", "choices": ["The whole CV", "Two things", "Just the name"], "answer": ["Two things"]}}, {"title": "introduction", "note": "**Two things** per person: why this person, and something to remember them by.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Siobhan runs payments at Tallybird", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "and never gets New Year's Eve off.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "This person is worth listening to.", "tone": "ink", "size": 17}], "guess": {"ask": "Which line asks the room to clap?", "choices": ["Clap, please.", "Join me in welcoming …", "Introduce yourselves."], "answer": ["Join me in welcoming …"]}}, {"title": "applause", "note": "**Please join me in welcoming** calls for applause. Put the names last, and be the first to clap.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Please join me in welcoming", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Siobhan, Leo, and Hana!", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Clap now.", "tone": "ink", "size": 17}], "guess": {"ask": "Which makes a better first question?", "choices": ["What is scalability?", "What broke first?", "Any thoughts?"], "answer": ["What broke first?"]}}, {"title": "first question", "note": "Use a name and ask about **something that happened**. The answer comes without thinking, and the speaker warms up.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 81.6, "h": 38, "label": "hello", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 105.6, "y": 14, "w": 81.6, "h": 38, "label": "topic", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 199.2, "y": 14, "w": 81.6, "h": 38, "label": "plan", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 292.79999999999995, "y": 14, "w": 81.6, "h": 38, "label": "speakers", "size": 16, "tone": "done"}, {"id": "stop4", "type": "box", "x": 386.4, "y": 14, "w": 81.6, "h": 38, "label": "question", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Let's start with an easy one.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Siobhan, what broke first?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the audience knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "We are off. I was wondering that myself!", "tone": "ink", "size": 17}]}]}
```
:::

The order of the lines is the order in which the audience wonders. You take up one line. Everything else is about the audience and the speakers.

## A script to read aloud

You could walk on stage with this in your hand. **One line is one breath**, and the **bold words** carry the weight. The first few times, pause for a beat after every line.

### 1. Hello

> Good evening, **everyone**!\
> If you could **grab a seat**, we'll get **started**.
>
> Welcome to **Paper Lantern Dev Night**.\
> Thank you **so** much for coming out on a **Thursday**.\
> I'm **Jimin**, and I'll be your **moderator** tonight.

On stage: say the first line, wait until the chatting stops, then go on.

### 2. Topic

> Quick **show of hands**:\
> who here has had something **break** at the **worst** possible time?
>
> Okay, that's **almost everyone**. You're in the **right place**.
>
> Tonight we're talking about what **breaks** when a small app gets **big**,\
> and what you can do **before** it happens.

On stage: raise your own hand as you ask. People follow a hand faster than a sentence.

### 3. Plan

> Here's how tonight will **work**.\
> We'll talk up here for about **forty minutes**,\
> and then we'll open it up for **your** questions.
>
> Got a question along the **way**?\
> **Scan the code** on the screen and send it in **anytime**.\
> We'll wrap up by **eight**.

On stage: point at the screen when you say *scan the code*, and give people time to do it.

### 4. Speakers

> Now, let's **meet** our panelists.
>
> **Siobhan Vale** runs the payments team at Tallybird,\
> and hasn't had a **New Year's Eve** off in **nine years**.
>
> **Leo Marsh** was the **first** engineer at Pinecart, a grocery delivery app.\
> Now there are **sixty** of them.
>
> And **Hana Brandt** helps small teams get ready for **big days**.\
> Before that, Hana was a **nurse**, so it takes a **lot** to make Hana panic.
>
> Please join me in **welcoming** Siobhan, Leo, and **Hana**!

On stage: look at each person as you say their name. After the last name, start clapping yourself.

### 5. First question

> Thank you **all** for being here.\
> Let's start with an **easy** one.\
> Siobhan, when things **took off** at your company, what broke **first**?

On stage: look at Siobhan while you ask, then turn to the audience. Siobhan will turn to them too.

That is 224 words. At an easy 120 words a minute it takes a little under two minutes. The opening still gets five, because sitting down, raising hands and clapping take time.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **moderator** (진행자) | **MAH**-duh-ray-der [ˈmɑdəˌreɪtər] | I'm your moderator tonight. |
| **panelist** (토론자) | **PAN**-uh-luhst [ˈpænələst] | Let's meet our panelists. |
| **introduce** (소개하다) | in-truh-**DOOS** [ˌɪntrəˈdus] | Let me introduce our speaker. |
| **applause** (박수) | uh-**PLAWZ** [əˈplɔz] | Thank you for the applause. |
| **microphone** (마이크) | **MY**-kruh-fohn [ˈmaɪkrəˌfoʊn] | Is the microphone on? |
| **volunteer** (자원봉사자) | vah-luhn-**TEER** [ˌvɑlənˈtɪr] | Thanks to our volunteers. |
| **a round of applause** (큰 박수) | uh-**ROWN**-duh-vuh-**PLAWZ** | A round of applause, please! |
| **let's get started** (시작할게요) | lets-get-**STAR**-did | Okay, let's get started. |

## Lines to choose from

Use these to fit the script to your own event. The first line in each row is the easier one to use anywhere.

### Before you go on, to a speaker

| You want to say | Say this | How it feels |
|---|---|---|
| How do I read your name? (이름을 어떻게 읽나요?) | How do you say your name? / How do you pronounce your last name? | Ask in private, ahead of time, and say it back right away |
| Did I get it right? (제가 맞게 말했나요?) | Am I saying that right? | One more check. Asking is a courtesy in itself |
| What should I include? (소개할 때 넣을 말이 있나요?) | Is there anything you'd like me to mention? | The speaker picks one of your two things for you |
| What should I avoid? (피하고 싶은 이야기가 있나요?) | Is there anything you'd rather not talk about? | Gentle, and it prevents an awkward moment on stage |

### Hello and topic

| You want to say | Say this | How it feels |
|---|---|---|
| Sit down, we are starting (앉아 주시면 시작할게요) | If you could grab a seat, we'll get started. / Please take your seats. We're about to begin. | The first is relaxed, the second formal |
| Thanks for being here (와 주셔서 고마워요) | Thank you so much for coming. / Thank you for taking the time to join us. | *Taking the time* covers "I know you are busy" (바쁘신 와중에) |
| I am running this (오늘 진행을 맡았어요) | I'll be your moderator tonight. / I'll be moderating today's panel. | If you run the whole event: "I'll be your host" |
| This is the topic (오늘은 …에 대해 이야기해요) | Tonight we're talking about … | More formal: "Today's panel will look at …" |
| Shall we start? (자, 시작할까요?) | Let's get started. / Let's dive in. | *Dive in* is casual: straight to the main part |

### Plan and notices

| You want to say | Say this | How it feels |
|---|---|---|
| This is the plan (이렇게 진행할게요) | Here's how tonight will work. | It signals that the plan is coming |
| Talk first, questions after (이야기한 다음 질문을 받을게요) | We'll talk for about forty minutes, then open it up for questions. | *Open it up* means to the whole room |
| Ask whenever you like (질문은 언제든 보내 주세요) | Send in your questions anytime. / Raise your hand, and we'll bring you a microphone. | For a screen / for raised hands |
| A few notices (안내 몇 가지만 드릴게요) | A few quick things before we start. / Just a bit of housekeeping first. | The second is for people who know events |
| We finish at eight (8시까지 마칠게요) | We'll wrap up by eight. / We'll be done by eight. | Always give the time |

### Introductions and first question

| You want to say | Say this | How it feels |
|---|---|---|
| Here are the speakers (연사들을 소개할게요) | Let's meet our panelists. / Let me introduce our panelists. | Both work anywhere |
| Please clap for them (박수로 맞아 주세요) | Please join me in welcoming … / Please give a warm welcome to … | The name goes last |
| Introduce yourself briefly (짧게 자기소개해 주시겠어요?) | Could you tell us who you are and what you do, in a sentence or two? | When speakers introduce themselves. Say how long |
| An easy one first (쉬운 질문부터 할게요) | Let's start with an easy one. | Shoulders drop, on stage and off |
| You go first (먼저 말씀해 주시겠어요?) | Siobhan, would you like to start? / Siobhan, do you want to kick us off? | *Kick off* is for relaxed events |

::: why
Why do the names come last in "Please join me in welcoming"? People clap **the moment they hear a name**. If you add more words after it, they drown in the applause, or nobody is sure when to start. End on the name, clap first yourself, and the room follows.
:::

## Why it works

1. The audience starts with nothing. If they do not know when it ends or whether they may ask, part of their mind stays on that.
2. So the **plan** comes early. Once the length and the way to ask are settled, all their attention is free for the talk.
3. An introduction answers one question: "Why should I listen to this person?" The first fact is the answer ("runs the payments team"). The second ties the name to the face ("nine years").
4. The full bio is already on the event page. At one minute each, three of them take three minutes, which is one question less in the discussion.
5. The first question is a warm-up for the speaker. Ask about **something that happened** and the answer is ready, and the audience can picture it. Definitions and predictions are harder, so they come later.

## How people really do it

- **They do not read a script but keep words on a card.** Names, numbers, the order. The sentences may differ every time.
- **The host claps first.** Raise your hands and start, and the audience follows. That is quicker than asking.
- **They ask how to say the names beforehand.** "How do you say your name?" It prevents a mistake on stage, and the speaker feels respected.

## Where it breaks

- ***From now on* does not open an event.** It means "from this moment and ever after", as in "From now on, the doors will be locked at ten". To begin, say "Let's get started".
- ***Three panels* are three discussions, not three people.** In Korean the word for the group is also used for one speaker (패널), so it slips out easily. Say "We have three **panelists** tonight".
- **MC does not go in front of your name.** Instead of *I'm MC Jimin*, say "I'm Jimin, and I'll be your MC tonight".
- ***Please give a big applause*** sounds off, because *applause* cannot be counted. It is "a big **round of** applause", or "a big **hand**".
- ***Ladies and gentlemen*** is formal, and it leaves some people out. "Good evening, **everyone**" includes them all.
- **"Without further ado, …"** means "with no more delay". You still hear it at events, though dictionaries mark it as old-fashioned. "So, let's meet our panelists" is easier.
- **Do not open by apologizing for your English.** The audience starts listening to your English and not to what you say. If you need help, ask for something they can do: "If I miss something, just say it again for me."

::: edge
A stage never goes to plan. Three lines will carry you.

- Starting late: "Thanks for your patience. We'll get started in about five minutes." **How long** comes before why.
- The microphone dies: "I think we've lost the microphone. Can you hear me okay in the back?"
- You say a name wrong: "I'm sorry, let me say that again: Siobhan Vale." Fix it and move on. A long apology only makes it harder for the speaker.
:::

## Compared with

The same opening changes a little when the room is online.

:::: compare
::: col
**On stage**

- "Can you hear me okay in the back?"
- "Please take your seats."
- "Raise your hand, and we'll bring you a microphone."
- You hear the applause, so you know when to go on
:::
::: col
**Online**

- "Can everyone see and hear me okay?"
- "Thanks for joining us, wherever you are."
- "Drop your questions in the chat."
- You hear nothing. Where the applause would be, wait two seconds and go on
:::
::::

The order stays the same: hello, topic, plan, speakers, first question. Online, explain how to ask twice, because people who join late missed it the first time.

## Check yourself

Cover the English, stand up, and speak loudly enough for the back row.

::: check
You want people to sit down so that you can start (자리에 앉아 주시면 시작할게요).

If you could grab a seat, we'll get started. There is no need for *from now on*: *get started* already says it.
:::

::: check
Forty minutes of talk, then questions, finished by eight (40분쯤 이야기하고, 그다음 질문을 받을게요. 8시까지는 마칠게요).

We'll talk for about forty minutes, and then we'll open it up for your questions. We'll wrap up by eight. It is *by* because eight is the latest it will end.
:::

::: check
Five minutes to go, and you do not know how to read a speaker's name. What do you say?

How do you say your name? Repeat it, then: Am I saying that right? Asking now is much easier than getting it wrong on stage. Siobhan is usually said "shi-VAWN", which nobody could guess from the letters.
:::

::: check
Three speakers tonight, and a call for applause (오늘은 연사 세 분을 모셨어요. 박수로 맞아 주세요).

We have three panelists tonight. Please join me in welcoming Siobhan, Leo, and Hana! It is *panelists*, not *panels*, and the names go last.
:::

::: check
Your first question is "What is the future of software?" What would you change?

It is so wide that the speaker has to stop and think. Name one person and ask about something that happened: Leo, what surprised you most in your first year? Save the wide question for when the talk has warmed up.
:::

::: check
Without looking: write the opening for your own next event. Just fill in the blanks.

Good evening, everyone! I'm ___, and I'll be your moderator tonight. → Tonight we're talking about ___. → We'll talk for about ___ minutes, then open it up for your questions. → Please join me in welcoming ___! → Let's start with an easy one. ___, what ___? When it is full, record it on your phone and listen back.
:::
