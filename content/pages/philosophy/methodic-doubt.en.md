---
{
  "title": "Methodic doubt",
  "summary": "Set aside, for a while, everything that can be doubted, and see whether anything is left."
}
---
## Why bother?

There must be something you believed as a child and later found out was wrong. So some of what you believe now is probably wrong too. But how would you know **which part**?

Checking one belief at a time sounds fine, but you would never finish. And beliefs lean on each other. If one at the very bottom is wrong, whatever was built on it is in danger as well.

René Descartes compared it to a basket of apples. If you're worried that some are rotten, the best thing is to **tip them all out** and put back only the sound ones. Let's do the same with our thoughts, he said. The question is whether there is anything at all to put back.

## Names first

- **Methodic doubt**: setting aside, for the time being, everything that can be doubted even a little, in order to find something that survives.
- **Meditations on First Philosophy**: the book Descartes published in Latin in 1641. The doubting begins on the first day, and on the second he finds what is left.
- **The evil genius (the deceiver)**: **suppose** that someone immensely powerful and cunning is doing everything to fool me. This doesn't say that such a being exists. It's a tool for making the strongest doubt possible.
- **The cogito**: Latin for "I think". It's used as a name for the thing that was left at the end.

There is one rule. **Be as careful about believing what isn't certain as about believing what is plainly false.** In daily life that would be far too strict. When you are looking for something that can't be shaken, you need a sieve this fine.

## Where we start

Let's take five beliefs out of the basket. All of them are examples from the *Meditations*.

| Belief | What it leans on |
|---|---|
| That distant tower is round | Eyes (far away) |
| I'm sitting by the fire | Eyes and skin (close by) |
| I have hands and a body | What my whole body feels |
| There are a sky and an earth | Everything I've lived through |
| 2 plus 3 is 5 | Thought (I don't need eyes for it) |

Right now all five are standing. Next, we send in the doubts, one after another, each stronger than the last.

## Step by step

Each time a doubt is added on the right, count how many beliefs are left on the left.

::: sketch
```json
{"kind": "frames", "caption": "Beliefs shrink as the doubt grows, and one thing is left", "width": 640, "height": 348, "frames": [{"title": "tip out the basket", "note": "All five beliefs are out. If there is any **room for doubt**, a belief gets set aside for now.", "add": [{"id": "hb", "type": "text", "x": 16, "y": 22, "label": "what I believe", "tone": "gray", "size": 16}, {"id": "hd", "type": "text", "x": 356, "y": 22, "label": "doubts", "tone": "gray", "size": 16}, {"id": "b0", "type": "box", "x": 14, "y": 42, "w": 322, "h": 40, "label": "that tower is round", "tone": "ink", "size": 16}, {"id": "b1", "type": "box", "x": 14, "y": 92, "w": 322, "h": 40, "label": "I'm sitting by the fire", "tone": "ink", "size": 16}, {"id": "b2", "type": "box", "x": 14, "y": 142, "w": 322, "h": 40, "label": "I have hands and a body", "tone": "ink", "size": 16}, {"id": "b3", "type": "box", "x": 14, "y": 192, "w": 322, "h": 40, "label": "there are a sky and an earth", "tone": "ink", "size": 16}, {"id": "b4", "type": "box", "x": 14, "y": 242, "w": 322, "h": 40, "label": "2 plus 3 is 5", "tone": "ink", "size": 16}, {"id": "c", "type": "text", "x": 356, "y": 312, "label": "beliefs left: 5", "tone": "blue", "size": 18}], "guess": {"ask": "Which belief shakes first if the senses can deceive?", "choices": ["that tower is round", "I'm sitting by the fire", "2 plus 3 is 5"], "answer": ["that tower is round"]}}, {"title": "① the senses", "note": "Towers that looked round from afar turned out to be square up close. I shouldn't fully trust what has fooled me even once. Still, it's hard to doubt that I'm sitting by the fire.", "add": [{"id": "d0", "type": "box", "x": 354, "y": 42, "w": 272, "h": 40, "label": "the senses can deceive", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "b0", "type": "box", "x": 14, "y": 42, "w": 322, "h": 40, "label": "that tower is round", "tone": "red", "size": 16}, {"id": "c", "type": "text", "x": 356, "y": 312, "label": "beliefs left: 4", "tone": "blue", "size": 18}], "guess": {"ask": "Which one stays the same even in a dream?", "choices": ["I'm sitting by the fire", "I have hands and a body", "2 plus 3 is 5"], "answer": ["2 plus 3 is 5"]}}, {"title": "② dreams", "note": "I have sat by the fire in dreams too. There is no **sure sign** that I'm awake, so the fire goes, and so do my hands and body. What stays the same in dreams is the sum.", "add": [{"id": "b0", "type": "box", "x": 14, "y": 42, "w": 322, "h": 40, "label": "✕  that tower is round", "tone": "mute", "size": 16}, {"id": "d0", "type": "box", "x": 354, "y": 42, "w": 272, "h": 40, "label": "the senses can deceive", "tone": "ink", "size": 16}, {"id": "d1", "type": "box", "x": 354, "y": 92, "w": 272, "h": 40, "label": "what if this is a dream?", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "b1", "type": "box", "x": 14, "y": 92, "w": 322, "h": 40, "label": "I'm sitting by the fire", "tone": "red", "size": 16}, {"id": "b2", "type": "box", "x": 14, "y": 142, "w": 322, "h": 40, "label": "I have hands and a body", "tone": "red", "size": 16}, {"id": "c", "type": "text", "x": 356, "y": 312, "label": "beliefs left: 2", "tone": "blue", "size": 18}]}, {"title": "③ a deceiver", "note": "What if someone very powerful makes me see a sky and an earth that aren't there, and makes me go wrong whenever I add? Now ==no belief is left==.", "add": [{"id": "b1", "type": "box", "x": 14, "y": 92, "w": 322, "h": 40, "label": "✕  I'm sitting by the fire", "tone": "mute", "size": 16}, {"id": "b2", "type": "box", "x": 14, "y": 142, "w": 322, "h": 40, "label": "✕  I have hands and a body", "tone": "mute", "size": 16}, {"id": "d1", "type": "box", "x": 354, "y": 92, "w": 272, "h": 40, "label": "what if this is a dream?", "tone": "ink", "size": 16}, {"id": "d2", "type": "box", "x": 354, "y": 142, "w": 272, "h": 40, "label": "what if I'm being deceived?", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "b3", "type": "box", "x": 14, "y": 192, "w": 322, "h": 40, "label": "there are a sky and an earth", "tone": "red", "size": 16}, {"id": "b4", "type": "box", "x": 14, "y": 242, "w": 322, "h": 40, "label": "2 plus 3 is 5", "tone": "red", "size": 16}, {"id": "c", "type": "text", "x": 356, "y": 312, "label": "beliefs left: 0", "tone": "red", "size": 18}], "guess": {"ask": "If all of it is a trick, is anything left?", "choices": ["nothing", "the one being deceived", "the sky and the earth"], "answer": ["the one being deceived"]}}, {"title": "④ the one deceived", "note": "But to be deceived, **I have to be there**. However hard he tries, he can't make me nothing while I am thinking.", "add": [{"id": "b3", "type": "box", "x": 14, "y": 192, "w": 322, "h": 40, "label": "✕  there are a sky and an earth", "tone": "mute", "size": 16}, {"id": "b4", "type": "box", "x": 14, "y": 242, "w": 322, "h": 40, "label": "✕  2 plus 3 is 5", "tone": "mute", "size": 16}, {"id": "d2", "type": "box", "x": 354, "y": 142, "w": 272, "h": 40, "label": "what if I'm being deceived?", "tone": "ink", "size": 16}, {"id": "me", "type": "box", "x": 14, "y": 292, "w": 322, "h": 40, "label": "I exist", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "c", "type": "text", "x": 356, "y": 312, "label": "beliefs left: 1", "tone": "blue", "size": 18}]}, {"title": "⑤ who is this \"I\"?", "note": "This \"I\" has no hands or body yet, since those were set aside. What is certain goes only as far as ==a thing that thinks==: one that doubts, understands, wants and feels.", "add": [{"id": "me", "type": "box", "x": 14, "y": 292, "w": 322, "h": 40, "label": "I exist as a thinking thing", "tone": "blue", "size": 16, "fill": "solid"}]}]}
```
:::

Red is a belief that has just been set aside, ✕ marks one set aside earlier. The blue box at the end **wasn't on the list at first**. It was there all through the doubting, and we simply hadn't noticed it.

In Descartes' words, roughly: let him deceive me as much as he can, he will never make me nothing as long as I think that I am something. So **"I am, I exist"** has to be true every time I say it or hold it in my mind. (Second Meditation)

## Why it works

1. Checking beliefs singly never ends, so aim at **the ground** that many of them share. If the senses shake, everything that rests on the senses shakes at once.
2. The doubts have to get stronger. When something survives a weak doubt, you can't tell whether it's solid or just hasn't been hit hard enough.
3. The senses may go wrong only with distant things, but a dream shakes near ones too. Even in a dream 2 plus 3 is 5, so to shake that you need someone who deceives thinking itself.
4. But to be deceived, there has to be **someone being deceived**. Try thinking "I don't exist". The moment you think it, it's wrong. The stronger the doubt, the plainer the one who doubts.

::: why
The beliefs we set aside **have not been shown to be false**. 2 plus 3 is most likely still 5. For the purposes of this test, they were put in the tray marked "not certain yet". Descartes himself writes that his old beliefs, though doubtful, are highly probable and far more reasonable to believe than to deny. He adds that this much doubt is harmless because he is after knowledge and not action. Nobody is telling you to think "that car may be a dream" while crossing the road.
:::

## Where it breaks

**First, who is this "I"?** What's left is smaller than it looks. My body, my name and my memory of yesterday have already gone. The "I" that remains is whatever is thinking right now. And it comes with a condition: as often as I think.

Some would cut it down further. Georg Lichtenberg in the 18th century and Bertrand Russell in the 20th held that all we can be certain of is "there are thoughts". The word "I" is put there by grammar. Others reply that when I feel pain, I'm not just aware that there is pain. I'm aware, just as directly, that **it's mine**. If they are right, the "I" wasn't slipped in. It was part of the experience from the start.

**Second, how do we get out again?** With only myself for certain, I can't win back the sky or the earth. Descartes builds a bridge out of the rule "whatever I perceive clearly and distinctly is true" and "a God who does not deceive". In the objections printed with the book, Antoine Arnauld pointed out something odd about that bridge. It's known as **the Cartesian circle**.

::: sketch
```json
{"kind": "frames", "caption": "The Cartesian circle and Descartes' reply", "width": 640, "height": 306, "frames": [{"title": "finding a rule", "note": "\"I exist\" was certain because I perceived it so **clearly and distinctly**. So he makes a rule of it: what I perceive clearly and distinctly is true.", "add": [{"id": "me0", "type": "box", "x": 150, "y": 14, "w": 340, "h": 44, "label": "I exist", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "a0", "type": "arrow", "x": 320, "y": 60, "x2": 320, "y2": 98, "tone": "ink"}, {"id": "A", "type": "box", "x": 150, "y": 102, "w": 340, "h": 44, "label": "what I see clearly is true", "tone": "yellow", "size": 16, "fill": "solid"}], "guess": {"ask": "Why does he say this rule can be trusted?", "choices": ["everyone believes it", "God doesn't deceive", "we can see it"], "answer": ["God doesn't deceive"]}}, {"title": "who vouches for it?", "note": "If there were a deceiver, even clear things could be wrong. So Descartes protects the rule by showing that there is **a God who does not deceive**.", "add": [{"id": "A", "type": "box", "x": 150, "y": 102, "w": 340, "h": 44, "label": "what I see clearly is true", "tone": "ink", "size": 16}, {"id": "B", "type": "box", "x": 150, "y": 246, "w": 340, "h": 44, "label": "there is a God who doesn't deceive", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "up", "type": "arrow", "x": 260, "y": 242, "x2": 260, "y2": 150, "tone": "ink"}, {"id": "lu", "type": "text", "x": 88, "y": 196, "label": "God vouches for it", "tone": "ink", "size": 16}], "guess": {"ask": "And how does he know there is such a God?", "choices": ["he read it in a book", "by clear, distinct steps", "he saw it in a dream"], "answer": ["by clear, distinct steps"]}}, {"title": "a circle!", "note": "And how does he know there is such a God? By clear and distinct steps. The rule leans on God, and God leans on the rule. ==This circle== is what Arnauld pointed out.", "add": [{"id": "A", "type": "box", "x": 150, "y": 102, "w": 340, "h": 44, "label": "what I see clearly is true", "tone": "red", "size": 16}, {"id": "B", "type": "box", "x": 150, "y": 246, "w": 340, "h": 44, "label": "there is a God who doesn't deceive", "tone": "red", "size": 16}, {"id": "up", "type": "arrow", "x": 260, "y": 242, "x2": 260, "y2": 150, "tone": "red"}, {"id": "dn", "type": "arrow", "x": 380, "y": 150, "x2": 380, "y2": 242, "tone": "red"}, {"id": "ld", "type": "text", "x": 396, "y": 196, "label": "shown by clear steps", "tone": "ink", "size": 16}]}, {"title": "Descartes' reply", "note": "Descartes separates two things. **What is clear to me right now** leaves no room for doubt. God is needed for **what I remember as having been clear**. The circle opens into a line.", "remove": ["me0", "a0"], "add": [{"id": "A", "type": "box", "x": 150, "y": 58, "w": 340, "h": 44, "label": "what I see clearly right now", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "dn", "type": "arrow", "x": 320, "y": 106, "x2": 320, "y2": 148, "tone": "ink"}, {"id": "ld", "type": "text", "x": 336, "y": 126, "label": "on this alone", "tone": "gray", "size": 16}, {"id": "B", "type": "box", "x": 150, "y": 152, "w": 340, "h": 44, "label": "there is a God who doesn't deceive", "tone": "ink", "size": 16}, {"id": "up", "type": "arrow", "x": 320, "y": 200, "x2": 320, "y2": 242, "tone": "ink"}, {"id": "lu", "type": "text", "x": 336, "y": 220, "label": "now this holds too", "tone": "gray", "size": 16}, {"id": "C", "type": "box", "x": 150, "y": 246, "w": 340, "h": 44, "label": "what I saw clearly before", "tone": "blue", "size": 16, "fill": "solid"}]}, {"title": "the open question", "note": "Is \"I can't doubt it\" the same as \"it's true\"? Here the readings part ways. Whether the reply is enough is **still being argued**.", "add": [{"id": "A", "type": "box", "x": 150, "y": 58, "w": 340, "h": 44, "label": "what I see clearly right now", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "q", "type": "text", "x": 152, "y": 34, "label": "If it's clear now, is it beyond doubt?", "tone": "red", "size": 16}, {"id": "C", "type": "box", "x": 150, "y": 246, "w": 340, "h": 44, "label": "what I saw clearly before", "tone": "ink", "size": 16}]}]}
```
:::

Perhaps surprisingly, few scholars today think Descartes fell into a circle as plain as that. But there are several accounts of how he gets out, and whether his answer is good enough is still argued about.

**Third, does knowing have to be this certain?** By this standard I don't know that I had noodles for lunch yesterday. In most matters we say we know something when we have good reasons, even though we could be wrong. Pierre Gassendi, who lived at the same time, thought it would be enough to state briefly that our old beliefs are uncertain. Descartes asked back whether errors soaked up since childhood really come out that easily. How much this method is worth to you depends on whether you think we need ground that can't be shaken.

::: assume
The method pictures knowledge as **a building**: the bottom has to be solid or the top won't stand. That picture isn't proved. It's where the method starts. If knowledge is more like a net whose parts hold each other up, it can do well without a single unshakable point. And while doubting, we go on trusting what words like "doubt", "true" and "exist" mean. Everything seems to have been tipped out, but we are still holding the basket.
:::

::: edge
The famous "I think, therefore I am" doesn't appear in that form in the *Meditations*. It's in Part IV of the *Discourse on the Method*, from 1637. The *Meditations* has only "I am, I exist". Also, you can't swap in "I walk, therefore I am", because the walking might be a dream. "It seems to me that I'm walking" does work, since seeming is a kind of thinking.
:::

## Compared with

:::: compare
::: col
**Methodic doubt**

- Doubt is **a tool**
- It stops when something certain turns up
- It starts with my own beliefs
- It means to build again
:::
::: col
**Scepticism that stays in doubt**

- Doubt is **where you end up**
- Nothing is certain, or judgement is put off
- It doubts anyone's beliefs
- It doesn't expect to build again
:::
::::

- In Part III of the *Discourse*, Descartes says he was not imitating the sceptics who doubt only for the sake of doubting. He wanted to clear away loose earth and sand and reach rock or clay.
- **Conspiracy theories** seem to doubt everything too. But there is one belief they leave alone: that someone is hiding something. Methodic doubt takes that one out of the basket first.
- **A security group** is the computer world's basket of apples. It begins by letting no incoming connection through, and admits only what a rule has confirmed. The difference is that people hand it the rules. Descartes tried to find the rules as well.

## Check yourself

::: check
What survives the doubt "I might be dreaming right now", and why?

Things like "2 plus 3 is 5", which don't depend on what really exists. Two dream apples and three dream apples still make five. To shake that, you need a stronger doubt, one where the power of thinking itself is being fooled.
:::

::: check
A friend says, "Descartes claimed that even maths is wrong." How would you put it right?

He didn't call it wrong, he **set it aside for a while**. To see whether it would hold against the strongest doubt, he put it in the "not certain yet" tray. "It can be doubted" and "it is false" are different statements.
:::

::: check
Does the cogito alone make "I existed yesterday" certain?

No. It protects me only while I am thinking. My memory of yesterday could be a dream or a deception, so it's among the beliefs already set aside.
:::

::: check
Without looking: pick something you feel sure about ("they don't like me", "I'm bad at maths") and write down what it rests on. Did you see it, hear it, or guess it?

Doubt one of those supports and look at what is left. You don't have to throw everything away. When you put things back, keep "I checked this" apart from "this is only likely".
:::
