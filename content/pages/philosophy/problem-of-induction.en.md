---
{
  "title": "The problem of induction",
  "summary": "Ask why the past should be a guide to the future, and the answer turns out to use the very thing it should prove."
}
---
## Why bother?

Will the sun rise tomorrow? Of course it will. But why do you believe that?

"Because it has risen every day so far." That is what most of us say. Now one more question. **Why does "so far" count as a reason about tomorrow?**

Oddly, this is where we get stuck. We live on this belief. We eat today the kind of bread that did us good yesterday, and we wait at the stop where the bus has always stopped. Science uses it too. We call something a law because we expect today's result to hold next year.

In the 18th century the philosopher David Hume dug down to find what this belief rests on. His question is the **problem of induction**.

## Names first

- **Induction**: going from what you have seen to what you have not seen yet. "Every crow I have seen was black, so the next one will be black" is induction.
- **The problem of induction**: the question of what supports that step.
- **The uniformity of nature**: the principle that the unseen is like the seen. Induction always leans on it.
- **Circular argument**: an argument that uses, as a reason, the very thing it is supposed to prove.
- **Custom, or habit**: when two things have often come together, seeing one makes the mind expect the other. This is the answer Hume chose.

Think of crossing a frozen river. Every patch of ice you have stepped on has held. But you haven't stepped on the next patch yet.

## Where we start

In chapter 6 of The Problems of Philosophy, Bertrand Russell tells of a chicken. A man feeds it every day, and one day he wrings its neck instead. Russell remarks that more refined views about the uniformity of nature would have been useful to the chicken.

Let's imagine that chicken keeping a notebook. (The days and the numbers are made up.)

| In the notebook | On the first day |
|---|---|
| What it has seen | Nothing yet. Today is the first day |
| What it wants to know | Will there be food tomorrow morning? |
| Its rule | Write down one result each morning, and trust more as more of them agree |

We can write its trust as a number, using a rule of Pierre-Simon Laplace. If it has seen n mornings and food came on every one, the chance of food tomorrow is **(n + 1) ÷ (n + 2)**. On the first day, having seen nothing, that is 1 ÷ 2: fifty-fifty.

## Step by step

Watch how the chicken's expectation changes as the mornings add up.

::: sketch
```json
{"kind": "frames", "caption": "The chicken's expectation grows with every morning of food", "width": 640, "height": 330, "frames": [{"title": "day one", "note": "It has seen nothing yet, so it starts at **fifty-fifty**: (0 + 1) ÷ (0 + 2) = 50%.", "add": [{"id": "h", "type": "text", "x": 20, "y": 24, "label": "how strongly it expects food", "tone": "gray", "size": 17}, {"id": "base", "type": "line", "x": 24, "y": 262, "x2": 616, "y2": 262, "tone": "gray"}, {"id": "seen", "type": "text", "x": 20, "y": 312, "label": "mornings seen so far", "tone": "gray", "size": 16}, {"id": "b0", "type": "box", "x": 40, "y": 172, "w": 66, "h": 90, "tone": "yellow", "fill": "solid"}, {"id": "p0", "type": "text", "x": 58.9, "y": 156, "label": "50%", "tone": "ink", "size": 17}, {"id": "d0", "type": "text", "x": 45.0, "y": 284, "label": "day one", "tone": "gray", "size": 16}]}, {"title": "one morning", "note": "Food came in the morning. The expectation rises to 2 ÷ 3, about 67%.", "add": [{"id": "b0", "type": "box", "x": 40, "y": 172, "w": 66, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "p0", "type": "text", "x": 58.9, "y": 156, "label": "50%", "tone": "ink", "size": 17}, {"id": "d0", "type": "text", "x": 45.0, "y": 284, "label": "day one", "tone": "gray", "size": 16}, {"id": "b1", "type": "box", "x": 140, "y": 142, "w": 66, "h": 120, "tone": "yellow", "fill": "solid"}, {"id": "p1", "type": "text", "x": 158.9, "y": 126, "label": "67%", "tone": "ink", "size": 17}, {"id": "d1", "type": "text", "x": 169.0, "y": 284, "label": "1", "tone": "gray", "size": 16}], "guess": {"ask": "Food comes nine more times. What happens to the expectation?", "choices": ["it stays", "it grows", "it shrinks"], "answer": ["it grows"]}}, {"title": "ten mornings", "note": "Food came on all ten mornings: 11 ÷ 12, about 92%. By now the sound of footsteps is good news.", "add": [{"id": "b0", "type": "box", "x": 40, "y": 172, "w": 66, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "p0", "type": "text", "x": 58.9, "y": 156, "label": "50%", "tone": "ink", "size": 17}, {"id": "d0", "type": "text", "x": 45.0, "y": 284, "label": "day one", "tone": "gray", "size": 16}, {"id": "b1", "type": "box", "x": 140, "y": 142, "w": 66, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "p1", "type": "text", "x": 158.9, "y": 126, "label": "67%", "tone": "ink", "size": 17}, {"id": "d1", "type": "text", "x": 169.0, "y": 284, "label": "1", "tone": "gray", "size": 16}, {"id": "b2", "type": "box", "x": 240, "y": 97, "w": 66, "h": 165, "tone": "yellow", "fill": "solid"}, {"id": "p2", "type": "text", "x": 258.9, "y": 81, "label": "92%", "tone": "ink", "size": 17}, {"id": "d2", "type": "text", "x": 265.0, "y": 284, "label": "10", "tone": "gray", "size": 16}]}, {"title": "a hundred", "note": "A hundred out of a hundred: 101 ÷ 102, about 99.0%.", "add": [{"id": "b0", "type": "box", "x": 40, "y": 172, "w": 66, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "p0", "type": "text", "x": 58.9, "y": 156, "label": "50%", "tone": "ink", "size": 17}, {"id": "d0", "type": "text", "x": 45.0, "y": 284, "label": "day one", "tone": "gray", "size": 16}, {"id": "b1", "type": "box", "x": 140, "y": 142, "w": 66, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "p1", "type": "text", "x": 158.9, "y": 126, "label": "67%", "tone": "ink", "size": 17}, {"id": "d1", "type": "text", "x": 169.0, "y": 284, "label": "1", "tone": "gray", "size": 16}, {"id": "b2", "type": "box", "x": 240, "y": 97, "w": 66, "h": 165, "tone": "blue", "fill": "hachure"}, {"id": "p2", "type": "text", "x": 258.9, "y": 81, "label": "92%", "tone": "ink", "size": 17}, {"id": "d2", "type": "text", "x": 265.0, "y": 284, "label": "10", "tone": "gray", "size": 16}, {"id": "b3", "type": "box", "x": 340, "y": 84, "w": 66, "h": 178, "tone": "yellow", "fill": "solid"}, {"id": "p3", "type": "text", "x": 349.5, "y": 68, "label": "99.0%", "tone": "ink", "size": 17}, {"id": "d3", "type": "text", "x": 361.0, "y": 284, "label": "100", "tone": "gray", "size": 16}]}, {"title": "three hundred", "note": "Three hundred out of three hundred: 301 ÷ 302, about 99.7%. Not one piece of the chicken's evidence ==has ever gone the other way==.", "add": [{"id": "b0", "type": "box", "x": 40, "y": 172, "w": 66, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "p0", "type": "text", "x": 58.9, "y": 156, "label": "50%", "tone": "ink", "size": 17}, {"id": "d0", "type": "text", "x": 45.0, "y": 284, "label": "day one", "tone": "gray", "size": 16}, {"id": "b1", "type": "box", "x": 140, "y": 142, "w": 66, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "p1", "type": "text", "x": 158.9, "y": 126, "label": "67%", "tone": "ink", "size": 17}, {"id": "d1", "type": "text", "x": 169.0, "y": 284, "label": "1", "tone": "gray", "size": 16}, {"id": "b2", "type": "box", "x": 240, "y": 97, "w": 66, "h": 165, "tone": "blue", "fill": "hachure"}, {"id": "p2", "type": "text", "x": 258.9, "y": 81, "label": "92%", "tone": "ink", "size": 17}, {"id": "d2", "type": "text", "x": 265.0, "y": 284, "label": "10", "tone": "gray", "size": 16}, {"id": "b3", "type": "box", "x": 340, "y": 84, "w": 66, "h": 178, "tone": "blue", "fill": "hachure"}, {"id": "p3", "type": "text", "x": 349.5, "y": 68, "label": "99.0%", "tone": "ink", "size": 17}, {"id": "d3", "type": "text", "x": 361.0, "y": 284, "label": "100", "tone": "gray", "size": 16}, {"id": "b4", "type": "box", "x": 440, "y": 83, "w": 66, "h": 179, "tone": "yellow", "fill": "solid"}, {"id": "p4", "type": "text", "x": 449.5, "y": 67, "label": "99.7%", "tone": "ink", "size": 17}, {"id": "d4", "type": "text", "x": 461.0, "y": 284, "label": "300", "tone": "gray", "size": 16}], "guess": {"ask": "Will food come tomorrow? What can the chicken know?", "choices": ["it must come", "it can't come", "it can't be sure"], "answer": ["it can't be sure"]}}, {"title": "the next morning", "note": "On the 301st morning the man wrings its neck instead. It broke on the day the expectation was **at its highest**.", "add": [{"id": "b0", "type": "box", "x": 40, "y": 172, "w": 66, "h": 90, "tone": "blue", "fill": "hachure"}, {"id": "p0", "type": "text", "x": 58.9, "y": 156, "label": "50%", "tone": "ink", "size": 17}, {"id": "d0", "type": "text", "x": 45.0, "y": 284, "label": "day one", "tone": "gray", "size": 16}, {"id": "b1", "type": "box", "x": 140, "y": 142, "w": 66, "h": 120, "tone": "blue", "fill": "hachure"}, {"id": "p1", "type": "text", "x": 158.9, "y": 126, "label": "67%", "tone": "ink", "size": 17}, {"id": "d1", "type": "text", "x": 169.0, "y": 284, "label": "1", "tone": "gray", "size": 16}, {"id": "b2", "type": "box", "x": 240, "y": 97, "w": 66, "h": 165, "tone": "blue", "fill": "hachure"}, {"id": "p2", "type": "text", "x": 258.9, "y": 81, "label": "92%", "tone": "ink", "size": 17}, {"id": "d2", "type": "text", "x": 265.0, "y": 284, "label": "10", "tone": "gray", "size": 16}, {"id": "b3", "type": "box", "x": 340, "y": 84, "w": 66, "h": 178, "tone": "blue", "fill": "hachure"}, {"id": "p3", "type": "text", "x": 349.5, "y": 68, "label": "99.0%", "tone": "ink", "size": 17}, {"id": "d3", "type": "text", "x": 361.0, "y": 284, "label": "100", "tone": "gray", "size": 16}, {"id": "b4", "type": "box", "x": 440, "y": 83, "w": 66, "h": 179, "tone": "blue", "fill": "hachure"}, {"id": "p4", "type": "text", "x": 449.5, "y": 67, "label": "99.7%", "tone": "ink", "size": 17}, {"id": "d4", "type": "text", "x": 461.0, "y": 284, "label": "300", "tone": "gray", "size": 16}, {"id": "b5", "type": "box", "x": 540, "y": 248, "w": 66, "h": 14, "tone": "red", "fill": "solid"}, {"id": "d5", "type": "text", "x": 537.0, "y": 284, "label": "the 301st", "tone": "red", "size": 16}, {"id": "no", "type": "text", "x": 505.6, "y": 24, "label": "No food came", "tone": "red", "size": 17}]}]}
```
:::

The height of each bar is how strongly it expects food tomorrow. The day it expected food **most strongly** was the last day.

Was the chicken stupid? It left out nothing it had seen, and its arithmetic was right. So the question comes back to us. How is our trust in tomorrow's sunrise different from the chicken's?

To say that it is different, we need something to support "the future will be like the past". Let's follow Hume and look for it.

::: sketch
```json
{"kind": "frames", "caption": "Looking for something to support 'the future will be like the past'", "width": 640, "height": 300, "frames": [{"title": "① how we reason", "note": "We go from the bottom box to the top one, from what was seen to what was not. But there is a **gap** between them.", "add": [{"id": "fut", "type": "box", "x": 20, "y": 30, "w": 300, "h": 48, "label": "The sun will rise tomorrow", "tone": "ink", "size": 17}, {"id": "past", "type": "box", "x": 20, "y": 220, "w": 300, "h": 48, "label": "So far the sun rose every day", "tone": "ink", "size": 17}, {"id": "a", "type": "arrow", "x": 170, "y": 214, "x2": 170, "y2": 84, "tone": "gray"}]}, {"title": "② the missing box", "note": "To join the two, you need ==the future will be like the past== in the middle. Now let's look for what holds this box up.", "add": [{"id": "mid", "type": "box", "x": 20, "y": 125, "w": 300, "h": 48, "label": "The future will be like the past", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "a", "type": "arrow", "x": 170, "y": 214, "x2": 170, "y2": 179, "tone": "gray"}, {"id": "a2", "type": "arrow", "x": 170, "y": 119, "x2": 170, "y2": 84, "tone": "gray"}, {"id": "w", "type": "text", "x": 360, "y": 149, "label": "What holds this box up?", "tone": "gray", "size": 17}], "guess": {"ask": "Can thinking alone prove this box?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "③ by logic", "note": "Can thinking alone prove it? You can imagine a tomorrow without a sunrise and **not contradict yourself**. So logic can't rule it out.", "remove": ["w"], "add": [{"id": "l1", "type": "text", "x": 360, "y": 52, "label": "Try logic", "tone": "gray", "size": 17}, {"id": "l2", "type": "box", "x": 360, "y": 72, "w": 268, "h": 44, "label": "A day with no sunrise is thinkable", "tone": "red", "size": 16, "fill": "hachure"}]}, {"title": "④ by experience", "note": "Then let's try experience. Looking back, the future was always like the past. That sounds convincing.", "add": [{"id": "l2", "type": "box", "x": 360, "y": 72, "w": 268, "h": 44, "label": "A day with no sunrise is thinkable", "tone": "mute", "size": 16}, {"id": "e1", "type": "text", "x": 360, "y": 200, "label": "Try experience", "tone": "gray", "size": 17}, {"id": "e2", "type": "box", "x": 360, "y": 222, "w": 268, "h": 44, "label": "So far it always was", "tone": "yellow", "size": 16, "fill": "solid"}], "guess": {"ask": "'It was so far, so it will be' leans on which box?", "choices": ["the bottom one", "the middle one", "none of them"], "answer": ["the middle one"]}}, {"title": "⑤ back again", "note": "But the moment you say 'it was so far, so it will be', you use **the very box you were trying to hold up**. You have gone in a circle.", "add": [{"id": "e2", "type": "box", "x": 360, "y": 222, "w": 268, "h": 44, "label": "So far it always was", "tone": "red", "size": 16, "fill": "hachure"}, {"id": "e3", "type": "box", "x": 360, "y": 127, "w": 268, "h": 44, "label": "So it always will be?", "tone": "red", "size": 16, "fill": "hachure"}, {"id": "c1", "type": "arrow", "x": 604, "y": 218, "x2": 604, "y2": 176, "tone": "red"}, {"id": "c2", "type": "arrow", "x": 356, "y": 149, "x2": 326, "y2": 149, "tone": "red"}]}, {"title": "⑥ Hume's answer", "note": "Hume's answer: what carries us to tomorrow is ==habit==, not a reason. We go on believing, and living, all the same.", "remove": ["l1", "l2", "e1", "e2", "e3", "c1", "c2"], "add": [{"id": "mid", "type": "box", "x": 20, "y": 125, "w": 300, "h": 48, "label": "The future will be like the past", "tone": "gray", "size": 17}, {"id": "hb", "type": "box", "x": 360, "y": 72, "w": 268, "h": 44, "label": "What makes us believe is habit", "tone": "blue", "size": 16, "fill": "hachure"}, {"id": "em", "type": "text", "x": 360, "y": 149, "label": "The place for a reason stays empty", "tone": "red", "size": 16}, {"id": "c3", "type": "arrow", "x": 356, "y": 94, "x2": 260, "y2": 121, "tone": "blue"}]}]}
```
:::

The yellow box in the middle is the one that needs support. Logic can't hold it up, and experience can only hold it up by **using that same box again**.

## Why it works

Hume's argument is in section IV of An Enquiry Concerning Human Understanding. Link by link, it goes like this.

1. To get from "it always has" to "it always will", you need "the future will be like the past" in between.
2. There are two ways to give a reason: by thinking alone (as in mathematics), or from what has been experienced.
3. Thinking alone won't do it. You can **imagine without contradiction** a tomorrow on which the sun doesn't rise. Where there is no contradiction, logic can't rule it out.
4. Experience won't do it either. If your reason is "so far, the future has been like the past", you must trust that this will **go on** being so. That is the very thing to be proved. Hume calls it "going in a circle".
5. So reason can't support the step.

And yet we do believe in tomorrow's sun. What makes us? In section V Hume answers: **custom**. If fire has been hot every time, the sight of the next fire is enough to make us expect heat. We don't work it out. The mind simply moves that way. Hume calls custom "the great guide of human life".

::: why
Hume did not tell anyone to stop using induction. Without custom, he says, we would know nothing beyond what is in front of us, and we could not act at all. What he showed is that **why we believe** (custom) and **what entitles us to believe** (nothing he could find) are two different questions.
:::

## Where it breaks

- **"Then let's just say it is probable."** It sounds safer to claim only that something is likely. But to work out how likely, you have to assume that the mornings to come are drawn from the same box as the mornings so far. The chicken's 99.7% stood on that assumption.
- **"Science is different, because it knows the laws."** Russell takes this up. You can explain the sunrise by the laws of motion. But our belief that those laws will hold tomorrow comes from their having held so far. The question has only moved down a floor.
- **"But it has always worked. Every past future was like its past."** Russell answers this too. What we have experienced are **past** futures. Whether the futures still to come will be like them is exactly what is being asked.
- **This does not make all induction equal.** Three cases are not three hundred, and one place is not many places. We can still argue about which induction is better. Hume is asking about the floor that all of it stands on.

::: edge
Even "like" is slippery. Nelson Goodman made up the word "grue". Something is grue if it is green when seen before a certain date, and blue otherwise. Every emerald seen so far is green, and every one is also grue. So will the next emerald be green or blue? This is a new problem: we also have to say **in which respect** the future will be like the past.
:::

Philosophers have given many answers, and they have not settled on one.

| Answer | What it says | What is left to ask |
|---|---|---|
| P. F. Strawson | Fitting your beliefs to the evidence is what "reasonable" means. Asking for a ground for induction as a whole is a misplaced question | Will the future go along with what our words mean? |
| Hans Reichenbach | If any method can succeed, induction will get there too. There is no guarantee, but there is a reason to use it | It doesn't say how long that will take |
| Karl Popper | Science doesn't use induction. It makes bold guesses and throws out the ones that fail | May we rely tomorrow on a guess that has survived so far? |
| Bertrand Russell | Either accept the principle of induction for its own sake, or give up all grounds for expectations about the future | Is it all right to accept it without proof? |

## Compared with

:::: compare
::: col
**Deduction**

- If the premises are true, the conclusion must be true
- The conclusion says only what the premises already contain
- It tells you nothing new about the world outside them
:::
::: col
**Induction**

- All the premises can be true and the conclusion still false
- The conclusion goes beyond what was seen
- That "beyond" is exactly where Hume put his question
:::
::::

- **Methodic doubt** is different too. Descartes used doubt as a tool for finding a floor that would not shake. Hume looked for the floor, found custom, and thought we could live with that.
- **Machine learning** stands on the same assumption. A model is scored on the understanding that new data will be like the data it learned from. When the world changes, a model that scored 99 in the test goes wrong too. Just like the chicken.

## Check yourself

::: check
"So far, the future has always been like the past. So it will go on being like the past." Why doesn't this prove anything?

Because the step from "so far" to "will go on" is the very thing to be proved. The conclusion has been put in the place of a reason. That is a circular argument.
:::

::: check
The chicken's expectation was highest on the 300th morning. Was its arithmetic wrong?

The arithmetic was fine: 301 ÷ 302 is about 99.7%. What was wrong was the assumption underneath. The chicken took every morning to come from the same cause, but the man who fed it had a different purpose from the start.
:::

::: check
Did Hume tell us not to use induction?

No. He said we could not live without it. His point was that custom drives it, not a ground discovered by reason. He pulled apart what makes us believe and what would entitle us to believe.
:::

::: check
Pick one thing in your own work that rests on "it has always been like that". What would have to change for it to break?

Take "this client always pays on time". It could break when the person in charge leaves, or when the company's situation changes. If you write down the cause, you may notice sooner than a chicken that only counts. Hume's question about the floor is still there, though.
:::
