---
{
  "title": "The Ship of Theseus and identity",
  "summary": "A ship with every part replaced, and a ship rebuilt from the old parts. Which one is the ship you started with?"
}
---
## Why bother?

You have ridden the same bicycle for ten years. You changed the wheels, then the saddle, and last year even the frame. Is this **the bicycle** you bought ten years ago?

"Of course, it's my bike" comes easily. Now suppose a friend picked up every part you threw away and built a bicycle out of them. Your friend has a point too: "This is the one you bought ten years ago."

There was one bicycle, and now there are two. They can't both be that bicycle. We say "the same" every day without ever settling what has to stay the same. This story shows where the gap is.

## Names first

- **The Ship of Theseus**: an old puzzle that asks whether a thing is still that thing once every part has been replaced. Theseus is a hero of Greek legend.
- **Qualitative identity**: "the same" as in exactly alike. "I bought the same shoes as you." There are two pairs of shoes.
- **Numerical identity**: "the same" as in one when you count. "I wore the same shoes as yesterday." There is one pair.
- **Diachronic identity**: numerical identity across time, being one and the same thing earlier and later. This is the question of this page.
- **Transitivity**: if A is the same as B, and B is the same as C, then A is the same as C.

Think of a photo of you at seven. The child in it has a different height and a different face. In quality you have changed, but count and there is one person. Two cups fresh from the factory are the other way round: alike in quality, two in number.

## Where we start

Two people built this story, one layer each.

The first layer comes from Plutarch. In his *Life of Theseus*, section 23, the Athenians kept the thirty-oared galley in which Theseus had come home. From time to time they took out the old timbers and put in new, sound ones. So the ship became a standing example for philosophers: some said it was still the same ship, others said it was not.

The second layer comes from the English philosopher Thomas Hobbes. In *De Corpore*, part II, chapter 11, section 7, he asks: what if someone had kept the old planks as they came out, and put them together again in the same order?

We'll follow it with a small ship that has only four planks. (The four is made up.)

| State now | Value |
|---|---|
| Old planks in the ship | 4 |
| New planks in the ship | 0 |
| Old planks in the shed | 0 |
| Ships | 1 |

## Step by step

Replace one plank at a time, and watch two things separately: **the old planks left in the ship** and **the ship's shape**.

::: sketch
```json
{"kind": "frames", "caption": "Planks replaced one at a time, then the old planks put together again", "width": 640, "height": 330, "frames": [{"title": "at the start", "note": "All four planks are **the original ones**. The shed is empty.", "add": [{"id": "la", "type": "text", "x": 20, "y": 26, "label": "the ship at sea", "tone": "gray", "size": 17}, {"id": "al", "type": "line", "x": 96, "y": 88, "x2": 114, "y2": 144, "tone": "ink"}, {"id": "ab", "type": "line", "x": 114, "y": 144, "x2": 480, "y2": 144, "tone": "ink"}, {"id": "ar", "type": "line", "x": 480, "y": 144, "x2": 498, "y2": 88, "tone": "ink"}, {"id": "am", "type": "line", "x": 297, "y": 96, "x2": 297, "y2": 34, "tone": "ink"}, {"id": "as1", "type": "line", "x": 297, "y": 36, "x2": 372, "y2": 80, "tone": "ink"}, {"id": "as2", "type": "line", "x": 372, "y": 80, "x2": 297, "y2": 80, "tone": "ink"}, {"id": "o0", "type": "box", "x": 120, "y": 96, "w": 84, "h": 40, "label": "old 1", "tone": "gray", "fill": "solid", "size": 17}, {"id": "o1", "type": "box", "x": 210, "y": 96, "w": 84, "h": 40, "label": "old 2", "tone": "gray", "fill": "solid", "size": 17}, {"id": "o2", "type": "box", "x": 300, "y": 96, "w": 84, "h": 40, "label": "old 3", "tone": "gray", "fill": "solid", "size": 17}, {"id": "o3", "type": "box", "x": 390, "y": 96, "w": 84, "h": 40, "label": "old 4", "tone": "gray", "fill": "solid", "size": 17}, {"id": "cnt", "type": "text", "x": 514, "y": 102, "label": "4 old planks", "size": 16, "tone": "ink"}, {"id": "sh", "type": "text", "x": 514, "y": 130, "label": "same shape", "size": 16}, {"id": "lb", "type": "text", "x": 20, "y": 200, "label": "the shed", "tone": "gray", "size": 17}, {"id": "em", "type": "text", "x": 120, "y": 278, "label": "still empty", "tone": "mute", "size": 17}]}, {"title": "one plank", "note": "One rotten plank comes out and a new one goes in. The old plank is kept in the shed. Calling this a different ship because of one plank would sound odd.", "remove": ["em"], "add": [{"id": "o0", "type": "box", "x": 120, "y": 258, "w": 84, "h": 40, "label": "old 1", "tone": "gray", "fill": "solid", "size": 17}, {"id": "n0", "type": "box", "x": 120, "y": 96, "w": 84, "h": 40, "label": "new 1", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "cnt", "type": "text", "x": 514, "y": 102, "label": "3 old planks", "size": 16, "tone": "ink"}]}, {"title": "two planks", "note": "Now half the planks are new. Half the material is gone, but ==the shape and the name are unchanged==, and the ship has never left the water.", "add": [{"id": "n0", "type": "box", "x": 120, "y": 96, "w": 84, "h": 40, "label": "new 1", "size": 17, "tone": "ink"}, {"id": "o1", "type": "box", "x": 210, "y": 258, "w": 84, "h": 40, "label": "old 2", "tone": "gray", "fill": "solid", "size": 17}, {"id": "n1", "type": "box", "x": 210, "y": 96, "w": 84, "h": 40, "label": "new 2", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "cnt", "type": "text", "x": 514, "y": 102, "label": "2 old planks", "size": 16, "tone": "ink"}], "guess": {"ask": "Once all four are replaced, what is different from the start?", "choices": ["the planks", "the shape", "the name"], "answer": ["the planks"]}}, {"title": "all four", "note": "There is **no old plank left** in the ship. All four original planks are in the shed. There is still only one ship.", "add": [{"id": "n1", "type": "box", "x": 210, "y": 96, "w": 84, "h": 40, "label": "new 2", "size": 17, "tone": "ink"}, {"id": "o2", "type": "box", "x": 300, "y": 258, "w": 84, "h": 40, "label": "old 3", "tone": "gray", "fill": "solid", "size": 17}, {"id": "o3", "type": "box", "x": 390, "y": 258, "w": 84, "h": 40, "label": "old 4", "tone": "gray", "fill": "solid", "size": 17}, {"id": "n2", "type": "box", "x": 300, "y": 96, "w": 84, "h": 40, "label": "new 3", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "n3", "type": "box", "x": 390, "y": 96, "w": 84, "h": 40, "label": "new 4", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "cnt", "type": "text", "x": 514, "y": 102, "label": "0 old planks", "size": 16, "tone": "red"}], "guess": {"ask": "Put the old planks in the shed together in their first order. How many ships are there?", "choices": ["one", "two", "four"], "answer": ["two"]}}, {"title": "rebuilt", "note": "The old planks are put together in their first order. Now there are **two ships**. The upper one was never interrupted. The lower one has every original plank.", "add": [{"id": "la", "type": "text", "x": 20, "y": 26, "label": "the repaired ship", "tone": "gray", "size": 17}, {"id": "n2", "type": "box", "x": 300, "y": 96, "w": 84, "h": 40, "label": "new 3", "size": 17, "tone": "ink"}, {"id": "n3", "type": "box", "x": 390, "y": 96, "w": 84, "h": 40, "label": "new 4", "size": 17, "tone": "ink"}, {"id": "lb", "type": "text", "x": 20, "y": 200, "label": "the rebuilt ship", "tone": "gray", "size": 17}, {"id": "bl", "type": "line", "x": 96, "y": 250, "x2": 114, "y2": 306, "tone": "ink"}, {"id": "bb", "type": "line", "x": 114, "y": 306, "x2": 480, "y2": 306, "tone": "ink"}, {"id": "br", "type": "line", "x": 480, "y": 306, "x2": 498, "y2": 250, "tone": "ink"}, {"id": "bm", "type": "line", "x": 297, "y": 258, "x2": 297, "y2": 196, "tone": "ink"}, {"id": "bs1", "type": "line", "x": 297, "y": 198, "x2": 372, "y2": 242, "tone": "ink"}, {"id": "bs2", "type": "line", "x": 372, "y": 242, "x2": 297, "y2": 242, "tone": "ink"}, {"id": "cntb", "type": "text", "x": 514, "y": 264, "label": "4 old planks", "size": 16, "tone": "blue"}, {"id": "shb", "type": "text", "x": 514, "y": 292, "label": "same shape", "size": 16}]}]}
```
:::

Gray planks are the originals, white planks are replacements, and yellow marks the one that has just changed. At the start, the material and the unbroken history were in one ship. At the end, the history is in the upper ship and the material is in the lower one.

Now there are two ships, and also three claims that sound right. See what happens when you put them side by side.

::: sketch
```json
{"kind": "frames", "caption": "Give up one of three claims, or split the meaning of \"same\"", "width": 640, "height": 312, "frames": [{"title": "each one sounds right", "note": "Read one at a time, each gets a nod: the first because nothing was interrupted, the second because the planks are the same, the third because you can see two ships.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 400, "h": 46, "label": "① The repaired ship is the first ship", "size": 17, "tone": "ink"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 400, "h": 46, "label": "② The rebuilt ship is the first ship", "size": 17, "tone": "ink"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 400, "h": 46, "label": "③ They are two different ships", "size": 17, "tone": "ink"}], "guess": {"ask": "If the first and second claims are both right, what must the two ships be to each other?", "choices": ["one and the same", "two different ships", "can't tell"], "answer": ["one and the same"]}}, {"title": "together they clash", "note": "If both ships are one with the first ship, then by transitivity ==they are one with each other==. But the third claim says there are two. **The three cannot all be true.**", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 400, "h": 46, "label": "① The repaired ship is the first ship", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 400, "h": 46, "label": "② The rebuilt ship is the first ship", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 400, "h": 46, "label": "③ They are two different ships", "size": 17, "tone": "red", "fill": "solid"}, {"id": "j1", "type": "line", "x": 420, "y": 47, "x2": 436, "y2": 47, "tone": "red"}, {"id": "j2", "type": "line", "x": 436, "y": 47, "x2": 436, "y2": 109, "tone": "red"}, {"id": "j3", "type": "line", "x": 420, "y": 109, "x2": 436, "y2": 109, "tone": "red"}, {"id": "w1", "type": "text", "x": 452, "y": 66, "label": "join ① and ②", "tone": "red", "size": 17}, {"id": "w2", "type": "text", "x": 452, "y": 92, "label": "they are one!", "tone": "red", "size": 17}], "guess": {"ask": "If the test is an unbroken history, which claim has to go?", "choices": ["the first", "the second", "the third"], "answer": ["the second"]}}, {"title": "choose continuity", "note": "Take the unbroken history as the test, and give up the second claim. The price: you have to tell the ship with every original plank that it is not the one.", "remove": ["j1", "j2", "j3", "w1", "w2"], "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 400, "h": 46, "label": "① The repaired ship is the first ship", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 400, "h": 46, "label": "② The rebuilt ship is the first ship", "size": 17, "tone": "red", "fill": "solid"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 400, "h": 46, "label": "③ They are two different ships", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "g0", "type": "text", "x": 440, "y": 47, "label": "keep", "size": 17, "tone": "blue"}, {"id": "g1", "type": "text", "x": 440, "y": 109, "label": "give up", "size": 17, "tone": "red"}, {"id": "g2", "type": "text", "x": 440, "y": 171, "label": "keep", "size": 17, "tone": "blue"}, {"id": "ct", "type": "text", "x": 20, "y": 226, "label": "the cost", "tone": "gray", "size": 17}, {"id": "cv", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "You must say no to the ship with every first plank", "size": 17, "tone": "yellow", "fill": "solid"}]}, {"title": "choose the material", "note": "Take the material as the test, and give up the first claim. This is Hobbes's answer for the word \"ship\". The price: after one new plank, it is no longer **wholly** the same ship.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 400, "h": 46, "label": "① The repaired ship is the first ship", "size": 17, "tone": "red", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 400, "h": 46, "label": "② The rebuilt ship is the first ship", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "g0", "type": "text", "x": 440, "y": 47, "label": "give up", "size": 17, "tone": "red"}, {"id": "g1", "type": "text", "x": 440, "y": 109, "label": "keep", "size": 17, "tone": "blue"}, {"id": "ct", "type": "text", "x": 20, "y": 226, "label": "the cost", "tone": "gray", "size": 17}, {"id": "cv", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Change one plank and it is not wholly the same", "size": 17, "tone": "yellow", "fill": "solid"}], "guess": {"ask": "You want to keep all three. What has to be adjusted?", "choices": ["number of planks", "the word \"same\"", "the ship's name"], "answer": ["the word \"same\""]}}, {"title": "split the meaning", "note": "Give up nothing, but split \"same\". **Same ship** and **same planks** are different questions. The price: you may no longer say just \"the same\" without saying the same what.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 400, "h": 46, "label": "① The repaired one is the same ship", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 400, "h": 46, "label": "② The rebuilt one is the same planks", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "g0", "type": "text", "x": 440, "y": 47, "label": "split it", "size": 17, "tone": "blue"}, {"id": "g1", "type": "text", "x": 440, "y": 109, "label": "split it", "size": 17, "tone": "blue"}, {"id": "ct", "type": "text", "x": 20, "y": 226, "label": "the cost", "tone": "gray", "size": 17}, {"id": "cv", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "You can no longer say just \"the same\"", "size": 17, "tone": "yellow", "fill": "solid"}]}]}
```
:::

Blue claims survive and red ones are given up. The box at the bottom is what you pay for that answer.

## Why it works

1. In everyday life, "the same" is held together by several threads at once: same material, same shape, an unbroken history, the same name.
2. Usually the threads move together, so we never have to choose which one matters.
3. Replacing planks one at a time slowly loosens only the thread of material. Shape and history stay.
4. Rebuilding a ship from the old planks ties the loose thread to another ship. Now different threads point at different ships.
5. But numerically the same means one. Two separate ships can't both be one with the first ship.

Hobbes put the fifth link this way. If having the same form were enough, "there would have been two ships numerically the same, which is absurd." But he didn't say to look at material alone, either. A person's body changes all the time, so if only matter counted, the one who sinned and the one who is punished would be different people.

His answer is to settle first **what name you are asking under**. A river is the same river if it flows from the same source. A city is the same city if its acts keep coming from the same institution, even when all the people have changed. And a ship? Hobbes took "ship" to be a name for matter shaped in a certain way. So if no plank is left, it is numerically another ship, and if some are left, it is partly the same and partly not.

Philosophers still disagree today.

| Answer | Where it fits | What it costs |
|---|---|---|
| **The repaired ship** is the one (continuity) | How we treat houses, bicycles and bodies that get repaired | You must say "no" to a ship that has every original plank |
| **The rebuilt ship** is the one (material) | A monument taken apart, moved and put up again | After one new plank, it is hard to call it wholly the same ship |
| The repaired ship is the same **only in a loose sense** (Chisholm) | A clean rule: change a part and, strictly, it is another thing | Almost everything we know lasts only in the loose sense |
| Ask **the same what** (Geach) | "The same ship, but not the same wood" | You give up plain "the same", and you clash with the rule that things which are the same share every property |
| **Two ships were there all along**, overlapping | Keeps all three claims | You must say two ships were once in one place |

Roderick Chisholm and Peter Geach are twentieth-century philosophers. Every answer gives something up. So "which cost can I live with?" is a more useful question than "what is the right answer?"

::: assume
The clash above takes for granted that "the same" is a single relation and always obeys transitivity. That is a natural thought, but nobody has proved it. Geach's answer changes exactly this floor.
:::

## Where it breaks

- **Don't mix the two kinds of same.** "The repaired ship looks just as it did, so it is the same ship" slips from alike to one. Build a brand-new ship that looks exactly like it, and it still doesn't become the first ship.
- **Sometimes it is only about words, and sometimes not.** Whether a rowboat counts as a "ship" is settled once you fix the word. Some philosophers think the Ship of Theseus is like that too. But "is this the person who borrowed the money ten years ago?" is hard to wave away, because it decides who pays.
- **Keep track of who said what.** Plutarch only says that old timbers were replaced. The second ship, rebuilt from the old planks, is Hobbes's addition.

::: edge
If it is still the same ship after one plank, at which plank does it become another? It is strange to say that a single plank suddenly makes a different ship. But if it stays the same ship to the end, material never mattered. That you can't draw a line and say "from here on" is a further difficulty in this puzzle.
:::

## Compared with

:::: compare
::: col
**Numerically the same**

- One, when you count
- **The** umbrella I lost yesterday
- Can last while the look changes
- Needed for ownership, promises, responsibility
:::
::: col
**Qualitatively the same**

- Exactly alike
- The **same** umbrella as yours
- Can be two, when you count
- Needed to know whether one can replace the other
:::
::::

- **A stock index** is a real Ship of Theseus. The Dow Jones Industrial Average was formed in 1896, and when General Electric left in June 2018, none of the original companies remained. We still call it the same index, because the name belongs to the rules for choosing and counting companies more than to any set of companies. It is like the city in Hobbes.
- **Programming languages** keep the two questions apart. In Python, `==` asks whether the contents are alike, and `is` asks whether it is that very object. English has one word, "same", for both, which is why they get mixed up.

## Check yourself

::: check
"We read the same book." Is that "same" numerical or qualitative?

It can be either. If one copy went from hand to hand, it is numerically the same book. If each of you bought a copy, there are two books that are qualitatively the same. Counting the copies tells you which.
:::

::: check
Without looking: use transitivity to explain why the three claims can't all be true.

If the repaired ship is the same as the first ship, and the first ship is the same as the rebuilt one, then the repaired ship has to be the same as the rebuilt one. But they are two ships, floating apart. So you have to give up one claim, or change what "same" means.
:::

::: check
Hobbes invented the second ship. Did he therefore say that the repaired ship is the first ship?

No. For Hobbes, "ship" names matter shaped in a certain way, so a ship with no original plank is numerically another ship. Ask under another name, such as "river" or "city", and the answer changes.
:::

::: check
Pick something of your own whose parts or members have mostly changed: a bicycle, a club, your company, a document you have edited for years. What continues, so that you call it the same?

Choose one: material, shape, unbroken history, name, or rules. Then imagine that very thing gone. If you would still call it the same, the real thread is somewhere else.
:::
