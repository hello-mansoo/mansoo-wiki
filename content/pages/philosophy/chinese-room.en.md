---
{
  "title": "The Chinese Room",
  "summary": "You can give the right answers by following rules without knowing what anything means. Is that understanding?"
}
---
## Why bother?

You ask a chatbot, "Are burgers good?" and it says, "Yes, they're nice and juicy." The answer is fine. But did the chatbot **understand** what a burger is?

You could say, "The answer is right, so it understands." You could also say, "It has never eaten one, so what is there to understand?" Both sound reasonable, and the talk goes in circles, because we never settled what we mean by understanding.

In 1980 the philosopher John Searle turned the question into a scene that is easier to handle. Don't look inside the computer. Ask instead: what if **I did by hand what the computer does**?

## Names first

- **The Chinese Room**: a thought experiment. A person who knows no Chinese is locked in a room and gives fitting answers to Chinese notes by following a rule book. It comes from Searle's paper "Minds, Brains, and Programs".
- **Strong AI**: the claim that a computer running the right program literally understands and has a mind. This is Searle's target.
- **Weak AI**: the claim that computers are a useful tool for studying the mind. Searle has no objection to this one.
- **Syntax**: the shapes of symbols, and the rules for putting them together.
- **Semantics**: what symbols stand for. Not the word "burger", but the food: meat between two halves of a bun.
- **The Turing Test**: Alan Turing's proposal that if a machine can't be told from a person in a written conversation, we should grant that it is intelligent.

It is a bit like singing a song in a language you don't know, learned by sound alone. Listeners may think you speak it well, while you have no idea what the song is about.

## Where we start

In the room is a person who **knows only English**. In front of them is a thick rule book. The rules are in English and look like this: "When this shape comes in, send that shape out."

Outside is someone who speaks Chinese. They write a question on a note, push it through a slot, and get an answer back.

| Who | What they know at the start |
|---|---|
| The person inside | English, and how to read the rule book. No Chinese at all |
| The rule book | Which shape goes with which shape. No meanings are written in it |
| The person outside | Chinese. They don't know who is in the room |

The note says 漢堡好不好吃? (Is the burger good?). If you read Chinese, please imagine a script you can't read at all. In Searle's paper, what comes in is a short story and questions about it. Here it is cut down to one question, and the words on the note are made up.

## Step by step

One note goes in and comes out. Watch two things separately: **what is known inside** and **what is seen outside**.

::: sketch
```json
{"kind": "frames", "caption": "One note goes in and comes out: what is known inside, what is seen outside", "width": 640, "height": 306, "frames": [{"title": "a note is written", "note": "Someone outside writes **Is the burger good?** in Chinese. In the room there is a person who knows only English, and a rule book.", "add": [{"id": "ho", "type": "text", "x": 20, "y": 26, "label": "outside", "tone": "gray", "size": 17}, {"id": "hr", "type": "text", "x": 196, "y": 26, "label": "in the room (knows only English)", "tone": "gray", "size": 17}, {"id": "room", "type": "box", "x": 192, "y": 44, "w": 428, "h": 148, "tone": "gray"}, {"id": "hb", "type": "text", "x": 374, "y": 64, "label": "rule book", "tone": "gray", "size": 17}, {"id": "r1", "type": "box", "x": 374, "y": 82, "w": 236, "h": 42, "label": "漢堡好不好吃?  →  很好吃", "size": 17, "tone": "ink"}, {"id": "r2", "type": "box", "x": 374, "y": 134, "w": 236, "h": 42, "label": "他喝不喝茶?  →  喝", "size": 17}, {"id": "hk", "type": "text", "x": 20, "y": 220, "label": "what the person inside knows", "tone": "gray", "size": 17}, {"id": "hs", "type": "text", "x": 328, "y": 220, "label": "what is seen from outside", "tone": "gray", "size": 17}, {"id": "q", "type": "box", "x": 20, "y": 80, "w": 154, "h": 44, "label": "漢堡好不好吃?", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "kv", "type": "box", "x": 20, "y": 240, "w": 292, "h": 48, "label": "how to read the rule book", "size": 17, "tone": "ink"}, {"id": "sv", "type": "box", "x": 328, "y": 240, "w": 292, "h": 48, "label": "asked: Is the burger good?", "size": 17, "tone": "ink"}]}, {"title": "the note goes in", "note": "The note comes in through a slot. To the person inside it is not a question but ==a shape they have never seen==. They don't even know it is a question.", "add": [{"id": "q", "type": "box", "x": 208, "y": 80, "w": 154, "h": 44, "label": "漢堡好不好吃?", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "kv", "type": "box", "x": 20, "y": 240, "w": 292, "h": 48, "label": "a shape never seen before", "size": 17, "tone": "ink"}, {"id": "sv", "type": "box", "x": 328, "y": 240, "w": 292, "h": 48, "label": "waiting for an answer", "size": 17, "tone": "ink"}], "guess": {"ask": "What will the person inside look for in the rule book?", "choices": ["what a burger is", "the same shape", "a good restaurant"], "answer": ["the same shape"]}}, {"title": "find the same shape", "note": "They leaf through the book for **a shape that looks the same**. No meaning is written anywhere. Next to the shape there is just another shape.", "add": [{"id": "q", "type": "box", "x": 208, "y": 80, "w": 154, "h": 44, "label": "漢堡好不好吃?", "size": 17, "tone": "ink"}, {"id": "r1", "type": "box", "x": 374, "y": 82, "w": 236, "h": 42, "label": "漢堡好不好吃?  →  很好吃", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "kv", "type": "box", "x": 20, "y": 240, "w": 292, "h": 48, "label": "this shape, then that one", "size": 17, "tone": "ink"}]}, {"title": "copy its partner", "note": "They copy the partner shape onto paper, the way you would copy a drawing.", "add": [{"id": "r1", "type": "box", "x": 374, "y": 82, "w": 236, "h": 42, "label": "漢堡好不好吃?  →  很好吃", "size": 17, "tone": "ink"}, {"id": "a", "type": "box", "x": 208, "y": 132, "w": 154, "h": 44, "label": "很好吃", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "kv", "type": "box", "x": 20, "y": 240, "w": 292, "h": 48, "label": "I drew that shape", "size": 17, "tone": "ink"}], "guess": {"ask": "When this note goes out, how will the person outside read it?", "choices": ["a strange drawing", "an answer: very good", "an English sentence"], "answer": ["an answer: very good"]}}, {"title": "the note goes out", "note": "The note goes out. The person outside reads it as **Very good!** The meaning appears only outside.", "add": [{"id": "a", "type": "box", "x": 20, "y": 132, "w": 154, "h": 44, "label": "很好吃", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "kv", "type": "box", "x": 20, "y": 240, "w": 292, "h": 48, "label": "I passed that shape out", "size": 17, "tone": "ink"}, {"id": "sv", "type": "box", "x": 328, "y": 240, "w": 292, "h": 48, "label": "the answer says: Very good!", "size": 17, "tone": "blue", "fill": "solid"}], "guess": {"ask": "After a thousand more notes, what has grown inside the room?", "choices": ["meanings in Chinese", "speed at finding rules", "facts about burgers"], "answer": ["speed at finding rules"]}}, {"title": "a thousand times", "note": "With practice, nobody outside can tell them from a native speaker. Still, the person inside ==doesn't know the talk was about burgers==.", "add": [{"id": "a", "type": "box", "x": 20, "y": 132, "w": 154, "h": 44, "label": "很好吃", "size": 17, "tone": "ink"}, {"id": "kv", "type": "box", "x": 20, "y": 240, "w": 292, "h": 48, "label": "not even that it was food", "size": 17, "tone": "red", "fill": "solid"}, {"id": "sv", "type": "box", "x": 328, "y": 240, "w": 292, "h": 48, "label": "What good Chinese!", "size": 17, "tone": "blue", "fill": "solid"}]}]}
```
:::

The lower left box is what the person inside knows, and the lower right box is what is seen from outside. The right side has reached "What good Chinese!", while the left side doesn't even know that the talk was about food.

Searle uses this scene to test the claim of strong AI. Follow the claim as it stands and falls.

::: sketch
```json
{"kind": "frames", "caption": "How the claim of strong AI stands, falls and stands again", "width": 640, "height": 312, "frames": [{"title": "the claim", "note": "One claim is being tested: that **just running the right program** brings understanding.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 440, "h": 46, "label": "① Run the right program and you understand", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "g0", "type": "text", "x": 480, "y": 47, "label": "to be tested", "size": 17, "tone": "gray"}, {"id": "wh", "type": "text", "x": 20, "y": 226, "label": "what is being said", "tone": "gray", "size": 17}, {"id": "sy", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Strong AI: the program is enough", "size": 17, "tone": "ink"}], "guess": {"ask": "If the first claim is right, what should be true of me after running the program?", "choices": ["I understand Chinese", "nothing has changed"], "answer": ["I understand Chinese"]}}, {"title": "run it yourself", "note": "I follow the rules in place of the computer. If the first claim is right, ==I should understand Chinese too==.", "add": [{"id": "c1", "type": "box", "x": 20, "y": 86, "w": 440, "h": 46, "label": "② In the room, I ran that program", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "g1", "type": "text", "x": 480, "y": 109, "label": "holds", "size": 17, "tone": "blue"}, {"id": "sy", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Then I should understand Chinese too", "size": 17, "tone": "ink"}], "guess": {"ask": "But I know no Chinese at all. Which claim is in trouble?", "choices": ["the first", "the second"], "answer": ["the first"]}}, {"title": "Searle's conclusion", "note": "But I still know no Chinese. The second and third claims hold, so **the first one falls**.", "add": [{"id": "c2", "type": "box", "x": 20, "y": 148, "w": 440, "h": 46, "label": "③ But I don't understand Chinese", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "g2", "type": "text", "x": 480, "y": 171, "label": "holds", "size": 17, "tone": "blue"}, {"id": "c0", "type": "box", "x": 20, "y": 24, "w": 440, "h": 46, "label": "① Run the right program and you understand", "size": 17, "tone": "red", "fill": "solid"}, {"id": "g0", "type": "text", "x": 480, "y": 47, "label": "falls", "size": 17, "tone": "red"}, {"id": "sy", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Searle: following rules is not enough", "size": 17, "tone": "ink"}]}, {"title": "the systems reply", "note": "The third claim is still true. But the one to ask is not the person, they say, it is **the whole room**. A part may not know what the whole knows, so the first claim stands again.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 440, "h": 46, "label": "① Run the right program and you understand", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "g0", "type": "text", "x": 480, "y": 47, "label": "stands again", "size": 17, "tone": "ink"}, {"id": "sy", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Systems reply: the whole room understands", "size": 17, "tone": "ink"}], "guess": {"ask": "If I memorize the whole rule book, who is \"the whole room\" now?", "choices": ["just me", "the person outside", "nobody"], "answer": ["just me"]}}, {"title": "Searle's answer", "note": "Searle memorizes the rule book and gets rid of the room. Now he is the whole. He doesn't understand, so the whole doesn't either. The first claim falls again.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 440, "h": 46, "label": "① Run the right program and you understand", "size": 17, "tone": "red", "fill": "solid"}, {"id": "g0", "type": "text", "x": 480, "y": 47, "label": "falls", "size": 17, "tone": "red"}, {"id": "sy", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Searle: I memorize it all. Still no Chinese", "size": 17, "tone": "ink"}]}, {"title": "where they part", "note": "Is the person who memorized it really one and the same as the system running in their head? **Here philosophers part ways.** The first claim is still in dispute.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 440, "h": 46, "label": "① Run the right program and you understand", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "g0", "type": "text", "x": 480, "y": 47, "label": "still disputed", "size": 17, "tone": "ink"}, {"id": "sy", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Reply: my head may hold another understander", "size": 17, "tone": "ink"}]}]}
```
:::

Blue claims hold, red ones have fallen, and yellow ones are still being tested or disputed. The box at the bottom shows what is being said at that moment.

## Why it works

Link by link, Searle's argument goes like this.

1. A program handles symbols **only by their shape**. It is a bundle of rules: when this shape comes in, send that one out.
2. In the room I do exactly what the program does. From outside, I can't be told from someone who speaks Chinese.
3. And still I don't understand a word of Chinese.
4. So running a program is **not enough by itself** for understanding. Whatever a computer gets from running the program, I already have it in the room.

In Searle's words, such symbol manipulations "have only a syntax but no semantics".

When Searle told this story to people working in AI, he got many different replies. The 1980 paper prints them together with his answers. Here are three.

**The systems reply.** The person in the room is only a part. It is **the whole room**, the person with the rule book and the scratch paper, that understands Chinese. A single brain cell of yours knows no English, and that doesn't mean you don't.

- Searle's answer: then let me memorize the rule book and do all the work in my head. Now I am the whole system, and I still don't know Chinese.
- The comeback: memorizing the system doesn't make me the same as the system. The one who answers in Chinese and the one who thinks in English may be two different understanders in one head. Philosophers such as Ned Block have argued this way.

**The robot reply.** The person doesn't know the meanings because they are locked in. Let the program see burgers through a camera and pick them up with an arm. Then its symbols are tied to the world, and meaning appears.

- Searle's answer: in the room, what the camera sends is just more unknown symbols. There are more notes, that's all. And this reply has already admitted that handling symbols is not enough.
- The comeback: meaning was never only in the head. It comes from the right kind of tie between symbols and the world. That the tie can't be felt from inside doesn't show that it isn't there.

**The other minds reply.** How do you know that the person next to you understands English? From what they do. If a computer does the same things, it deserves the same treatment.

- Searle's answer: the question isn't how I **know** that others understand. It is **what** I am saying they have when I say they understand. The point is that the same computation and the same output can be there without it.
- The comeback: if the evidence for a person and for a computer is the same, you owe a further reason for telling only one of them, "but you don't really understand".

::: why
Look at what you accepted in the third link. "I, in the room, don't understand" seems obvious from the inside. But getting from there to "nothing in this room understands" takes one more step. Most of the replies stand in the way of exactly that step.
:::

## Where it breaks

- **It does not say that machines can't think.** To the question "Could a machine think?" Searle answers yes, obviously: "We are precisely such machines." What he denies is one thing only, that thinking comes **just from running the right program**.
- **A feeling can mislead us about scale.** Paul and Patricia Churchland describe another room. Wave a magnet by hand in a dark room and it doesn't light up. That doesn't refute the theory that light is an electromagnetic wave. The magnet was simply moving far too slowly. If we see no understanding in a room where someone looks up rules by hand, one at a time, that may be the same kind of mistake.
- **The room does not settle whether today's language models understand.** Let's take that apart.

A language model looks at the tokens so far and computes how likely each next token is. In some ways it is like the room, and in some ways not.

| | Chinese Room | Language model |
|---|---|---|
| What comes in | Unknown shapes | Token numbers |
| The rules | A book somebody wrote | Numbers learned from a great deal of text |
| The work | Matching shapes | Arithmetic |

Someone on Searle's side can say: the rule book has turned into numbers, but it is still computation on shapes. Someone on the other side can say: that a part following the rules doesn't understand doesn't show that the whole doesn't. The dispute of 1980 has simply moved house. So neither of these follows directly from the room:

- "It answers so well, so it understands." This decides about the inside from the outside alone, which is the very jump the room makes us doubt.
- "It only predicts the next token, so it can't understand." This already assumes that computation alone can never give understanding, and that is the premise in dispute.

What the room does show is this much: **"the answers are right" and "there is understanding" are two different claims, and you need a further reason to get from the first to the second.**

::: edge
If the book had a single rule, almost everyone would say there is no understanding. But a rule book that answers any question the way a person would has to be larger and more intricate than we can picture. May we carry the feeling we got from the small room over to that huge one? Daniel Dennett called this thought experiment an "intuition pump". It pumps up an intuition, and whether that intuition can be trusted has to be checked separately.
:::

## Compared with

Searle also sends English notes into the same room. From outside, the two cases look the same.

:::: compare
::: col
**Me with a Chinese note**

- Outside: a fitting answer comes out
- Inside: I look at shapes and find a rule
- I don't know it is about burgers
- Without the book I can't answer
:::
::: col
**Me with an English note**

- Outside: a fitting answer comes out
- Inside: I read the meaning and think
- Burgers I have eaten come to mind
- I don't need a rule book
:::
::::

- **The Turing Test** says that it is enough if nobody can tell the difference from outside. The Chinese Room answers that the inside can differ even when the outside is the same. The two part over what counts as evidence.
- **A formula you learned by heart** is worth comparing too. Put the numbers in and the right answer comes out, even if you don't know why it works. A test score alone hardly tells you apart from someone who understands. That's why teachers change the problem a little, or ask "why?"

## Check yourself

::: check
Without looking: write Searle's argument as two premises and a conclusion.

Premise: suppose that running the right program brings understanding. Premise: in the room I ran that program and didn't understand Chinese. Conclusion: so running a program is not enough for understanding. It works by dropping the claim that leads to a contradiction.
:::

::: check
"Searle said that machines can never think." Is that right?

No. He says that our brains are machines and that they think. If something man-made could bring about what brains bring about, it could think too, and whether it can is a question for experiment. The road he closes is the claim that running a program is all it takes.
:::

::: check
To the systems reply, Searle answers, "If I memorize the rule book, I am the whole system." Which part of this answer deserves a closer look?

The step "if I don't understand, then nothing running in my head does either". It seems plain to Searle, but the other side thinks there can be different understanders in one head. The argument stands or falls with how you see this step.
:::

::: check
Think of a time when you got something right just by following rules, without knowing what it meant. What more would you have needed to say "now I understand"?

Look at the "more" you came up with. If it is more rules, or rules that also work on changed problems, you are close to the systems reply. If it is having seen and touched the thing, you lean toward the robot reply. If it is the feeling of getting it, you lean toward Searle. It shows what you mean by "understand".
:::
