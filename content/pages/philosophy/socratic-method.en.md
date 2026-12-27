---
{
  "title": "The Socratic method (elenchus)",
  "summary": "Take what someone claims to know, ask short questions, and see whether their own answers fit together."
}
---
## Why bother?

Have you ever said "that's not fair"? What if someone had asked, "What is fairness, then?"

"Giving everyone the same." "So the sick and the healthy get the same medicine?" "No, but that's…"

It's a word you use every day, and still you get stuck. The trouble isn't that you didn't know. It's that **you thought you did**. Why does that matter? If you know that you don't know, you go and look. If you think you know, you never do.

It's hard to catch this on your own, and being told "you're wrong" mostly just stings. Socrates went about it differently. Instead of saying it, he **asked short questions**. Then he laid the other person's own answers side by side, and the two of them looked at whether they fit.

## Names first

- **The Socratic method**: testing an idea by asking and answering in turns.
- **Elenchus**: its core, a kind of cross-examination. It starts from someone's claim and looks at whether it clashes with other things that same person agrees to.
- **Asking for a definition**: "What is courage?" An example isn't enough. The answer has to fit every case.
- **Counterexample**: a single case that could not exist if the claim were true.
- **Aporia**: a dead end. Every answer so far has fallen and there is no new one yet.

There are rules. The person answering has to say **what they really believe**, and it's **that person**, not the audience, who judges how it went. So this isn't a debate. It's closer to holding up a mirror.

## Where we start

We'll follow Plato's dialogue *Laches*. Two fathers wonder whether their sons should learn to fight in armour, and ask two generals. Socrates joins in. If the point of the training is to become brave, shouldn't we first know **what courage is**?

Laches, one of the generals, is confident. He has spent his life at war. That's not hard, he says, and answers at once.

| Place | At the start |
|---|---|
| Laches' answer | "Whoever stays at his post and doesn't run from the enemy is courageous" (190e) |
| Things they agree on | none yet |
| What Laches thinks | "Of course I know what courage is" |

## Step by step

On the left are the answers Laches gives. On the right are the statements he himself agrees to. Follow along and count **how many answers on the left are still standing**. (This condenses 190e to 193d.)

::: sketch
```json
{"kind": "frames", "caption": "Laches' answers fall one by one (Laches 190e to 193d)", "width": 640, "height": 350, "frames": [{"title": "the first answer", "note": "Laches answers at once. Courage is facing the enemy at your post and **not running away**.", "add": [{"id": "hl", "type": "text", "x": 16, "y": 22, "label": "What is courage? His answers", "tone": "gray", "size": 16}, {"id": "hr", "type": "text", "x": 328, "y": 22, "label": "What Laches agrees to", "tone": "gray", "size": 16}, {"id": "hq", "type": "text", "x": 16, "y": 236, "label": "Socrates asks", "tone": "gray", "size": 16}, {"id": "q", "type": "box", "x": 14, "y": 256, "w": 612, "h": 46, "label": "What is courage?", "tone": "ink", "size": 16}, {"id": "d0", "type": "box", "x": 14, "y": 42, "w": 300, "h": 46, "label": "staying at your post", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "c", "type": "text", "x": 16, "y": 326, "label": "answers standing: 1", "tone": "blue", "size": 18}], "guess": {"ask": "Which case doesn't fit this answer?", "choices": ["infantry holding firm", "riders falling back", "a soldier in hiding"], "answer": ["riders falling back"]}}, {"title": "① one counterexample", "note": "Scythian riders fight while falling back. The Spartans at Plataea fell back too, then turned and won. They look like they are fleeing, yet they are brave. The first answer falls: it is **too narrow**.", "add": [{"id": "q", "type": "box", "x": 14, "y": 256, "w": 612, "h": 46, "label": "What about cavalry who fight while falling back?", "tone": "ink", "size": 16}, {"id": "d0", "type": "box", "x": 14, "y": 42, "w": 300, "h": 46, "label": "staying at your post", "tone": "red", "size": 16}, {"id": "c", "type": "text", "x": 16, "y": 326, "label": "answers standing: 0", "tone": "red", "size": 18}]}, {"title": "② a wider answer", "note": "People can be brave at sea, in illness, in poverty. Asked what they all share, Laches tries again: ==endurance of the soul==.", "add": [{"id": "q", "type": "box", "x": 14, "y": 256, "w": 612, "h": 46, "label": "Even in illness: what do all brave people share?", "tone": "ink", "size": 16}, {"id": "d0", "type": "box", "x": 14, "y": 42, "w": 300, "h": 46, "label": "✕  staying at your post", "tone": "mute", "size": 16}, {"id": "d1", "type": "box", "x": 14, "y": 100, "w": 300, "h": 46, "label": "endurance of the soul", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "c", "type": "text", "x": 16, "y": 326, "label": "answers standing: 1", "tone": "blue", "size": 18}], "guess": {"ask": "Would he call stubbornly doing harm courage?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "③ too broad", "note": "Laches agrees to two things: courage is admirable, and foolish endurance does harm. What does harm isn't admirable, so **not every endurance is courage**.", "add": [{"id": "q", "type": "box", "x": 14, "y": 256, "w": 612, "h": 46, "label": "Is foolish endurance admirable too?", "tone": "ink", "size": 16}, {"id": "p0", "type": "box", "x": 326, "y": 42, "w": 300, "h": 46, "label": "courage is admirable", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "p1", "type": "box", "x": 326, "y": 100, "w": 300, "h": 46, "label": "foolish endurance is harmful", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "d1", "type": "box", "x": 14, "y": 100, "w": 300, "h": 46, "label": "endurance of the soul", "tone": "red", "size": 16}, {"id": "c", "type": "text", "x": 16, "y": 326, "label": "answers standing: 0", "tone": "red", "size": 18}]}, {"title": "④ a narrower answer", "note": "Leave out the foolish kind and ==wise endurance== remains. Laches says yes to that.", "add": [{"id": "q", "type": "box", "x": 14, "y": 256, "w": 612, "h": 46, "label": "Then which endurance is courage?", "tone": "ink", "size": 16}, {"id": "d1", "type": "box", "x": 14, "y": 100, "w": 300, "h": 46, "label": "✕  endurance of the soul", "tone": "mute", "size": 16}, {"id": "d2", "type": "box", "x": 14, "y": 158, "w": 300, "h": 46, "label": "wise endurance", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "c", "type": "text", "x": 16, "y": 326, "label": "answers standing: 1", "tone": "blue", "size": 18}], "guess": {"ask": "One soldier knows help is coming, one is at bad odds. Who is braver, for Laches?", "choices": ["the one with help", "the one at bad odds", "both the same"], "answer": ["the one at bad odds"]}}, {"title": "⑤ his words clash", "note": "Someone who holds out at bad odds is braver, he says, than someone who knows help is coming. But next to the other, that is **foolish endurance**. The very thing called harmful has become courage.", "add": [{"id": "q", "type": "box", "x": 14, "y": 256, "w": 612, "h": 46, "label": "Who is braver: one sure of help, or one at bad odds?", "tone": "ink", "size": 16}, {"id": "p2", "type": "box", "x": 326, "y": 158, "w": 300, "h": 46, "label": "enduring bad odds is braver", "tone": "red", "size": 16}, {"id": "p1", "type": "box", "x": 326, "y": 100, "w": 300, "h": 46, "label": "foolish endurance is harmful", "tone": "red", "size": 16}, {"id": "d2", "type": "box", "x": 14, "y": 158, "w": 300, "h": 46, "label": "wise endurance", "tone": "red", "size": 16}, {"id": "c", "type": "text", "x": 16, "y": 326, "label": "answers standing: 0", "tone": "red", "size": 18}], "guess": {"ask": "How many answers are standing now?", "choices": ["0", "1", "3"], "answer": ["0"]}}, {"title": "⑥ a dead end", "note": "Laches admits that these can't all be right. No answer is standing. But now ==he knows that he doesn't know==.", "add": [{"id": "q", "type": "box", "x": 14, "y": 256, "w": 612, "h": 46, "label": "Can all of these be right?", "tone": "ink", "size": 16}, {"id": "d2", "type": "box", "x": 14, "y": 158, "w": 300, "h": 46, "label": "✕  wise endurance", "tone": "mute", "size": 16}, {"id": "p0", "type": "box", "x": 326, "y": 42, "w": 300, "h": 46, "label": "courage is admirable", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "p1", "type": "box", "x": 326, "y": 100, "w": 300, "h": 46, "label": "foolish endurance is harmful", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "p2", "type": "box", "x": 326, "y": 158, "w": 300, "h": 46, "label": "enduring bad odds is braver", "tone": "yellow", "size": 16, "fill": "solid"}]}]}
```
:::

Yellow is what is being looked at now, red is what clashes and falls, blue is what they agreed on. A ✕ marks an answer that has already gone. In this passage Socrates doesn't tell Laches "you're wrong". He asks, and everything that brings the answers down is something **Laches agreed to himself**. It is Laches, too, who says that they can't be right.

Laches then admits it. He feels sure he knows what courage is, he says, but somehow it has slipped away and he can't catch it in words.

After him the other general, Nicias, has a try: courage is **knowing** what is to be feared and what is not. Looked at closely, this describes the whole of virtue and not just courage. But they had agreed that courage is one part of virtue. The conversation ends without an answer.

## Why it works

1. We carry many beliefs that moved in at different times. Each looks fine alone, so we never check whether they fit together.
2. Answering questions brings them out one by one and puts them **side by side**.
3. Side by side, some of them turn out not to be true together. Somewhere, at least one is wrong.
4. All of them are my own words, so there is no one else to blame. That is what gets me as far as "I didn't know this after all".
5. Only now is there a reason to go looking. Even without an answer, I'm further along than when I began.

But there is something to stop and think about here. A clash says that **something** is wrong. It doesn't say **what**. Laches had three ways out.

| Give up | Then you have to say |
|---|---|
| "Courage is always admirable" | There is such a thing as bad courage |
| "Foolish endurance does harm" | Some holding out is worth it even when it looks reckless |
| "The one who holds out against the odds is braver" | That is fearlessness, not courage |

::: why
Scholars have argued about this gap for a long time. Gregory Vlastos called it the problem of the Socratic elenchus. One side says that beliefs which survive many rounds of questioning have earned some trust, so we can tell which statement is at fault. The other side says the questioning shows only that the statements can't all be true, and that its purpose is to make us notice our confusion. It has not been settled.
:::

## Where it breaks

- **Watch for words that change meaning on the way.** In the talk with Laches, "foolish" seems to mean harmful stubbornness at first, and later a lack of skill or preparation. If those are different things, the clash may only be apparent. Perhaps Plato saw the gap too: right afterwards, Nicias takes up the question of which kind of knowledge courage needs.
- **Not being able to define something doesn't mean you don't know it.** People who can ride a bicycle get stuck when asked to put it into words. Peter Geach attacked the idea that you can't recognise examples of a thing until you can define it, and called it the Socratic fallacy. Whether Socrates really held it is disputed.
- **Knocking things down must not become the goal.** In the *Apology*, the politician Socrates questioned came to hate him, and so did several who were listening. The same question works differently in front of a crowd and between two people who are looking together.
- **Asking with the answer in your pocket is another method.** Teachers' questions that lead a class to a known answer are often called Socratic too. They're useful. But in *Laches*, the one asking says he doesn't know either.

::: edge
"I know that I know nothing" is the most famous thing Socrates ever said, except that Plato's *Apology* doesn't contain it in that form. At 21d he compares himself with a politician: that man thinks he knows when he doesn't, while I **don't think I know** what I don't, so I seem to be wiser by that little bit. At 22d he says he was aware of knowing "practically nothing". And at 29b he says there is something he **does know**: that it is evil and shameful to do wrong. The popular line is closer to a report by Diogenes Laertius, centuries later, that Socrates "knew nothing except just the fact of his ignorance" (Book II, 32).
:::

One more thing to keep in mind. Socrates wrote nothing. The one we know is mostly a character in dialogues written by his student Plato, and the pictures drawn by Xenophon and by the comic playwright Aristophanes look different. How to find the real man behind them is called **the Socratic problem**. Please read "Socrates" on this page as Plato's Socrates.

## Compared with

:::: compare
::: col
**Socratic questioning**

- Starts from what **the other person believes**
- Moves on only when they agree
- Afterwards, both feel they know less
- Asks: "Can these two both be right?"
:::
::: col
**Winning an argument**

- Starts from **my claim**
- Applause from the audience counts
- Afterwards, there is a winner and a loser
- Asks: "Don't you even know that?"
:::
::::

- It resembles **falsifiability**. A hundred fitting cases don't fully prove "every X is like this", but one misfit shakes it. The difference is who gets asked. Science asks the world, and the elenchus asks the person's other beliefs.
- **Methodic doubt** does this alone. With no partner around, it imagines the nastiest questioner possible.

## Check yourself

::: check
"A good friend is someone who is always honest." Test this with two questions.

You might ask, "When you don't like a present your friend made with care, does a good friend say so straight away?" If the answer is no, go on: "So someone can be a good friend even at a moment when they aren't being honest?" Now "always" has to go, or "honest" needs a more careful meaning. The point is not to say "wrong", but to collect statements the other person agrees with, one at a time.
:::

::: check
Laches' second answer, "endurance of the soul", fell because it was too **broad**. Why did the first one fall?

Because it was too **narrow**. It left out riders who fight while falling back, and the courage of people who bear illness or poverty. A good definition takes in everything that is courage (not too narrow) and nothing that isn't (not too broad).
:::

::: check
At the end, Laches' statements clashed. Does that prove that "courage is wise endurance" is false?

No. It only shows that they can't all be true. Take back "the one who holds out against the odds is braver", and "wise endurance" can stand again. Which one to give up needs a reason of its own.
:::

::: check
Without looking: pick a word you use often and have never explained (success, fairness, being grown up, talent). Answer "what is it?" in one sentence. Then look for a case that doesn't fit.

If you find one, change the sentence and look again. After about three rounds, put the last sentence next to the first. What do you know now that you didn't before?
:::
