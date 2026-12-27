---
{
  "title": "Falsifiability",
  "summary": "Only a claim that says what would prove it wrong can be put to the test."
}
---
## Why bother?

"This method always works for the people it suits."

If it worked, you were one of those people. If it didn't, you weren't. The sentence can **never be wrong**. Does that make it trustworthy?

Something is off. Never being wrong sounds like a good thing, yet you learn nothing from it. You still don't know whether the method is worth trying.

The 20th-century philosopher Karl Popper changed the question here. Instead of "Is there evidence that fits this claim?" he asked **"What would we have to see for this claim to be wrong?"** A claim that has an answer to that is **falsifiable**.

## Names first

- **Falsification**: showing that a claim is wrong by finding something that conflicts with it.
- **Falsifiability**: being able to say which observation would make the claim wrong. It doesn't mean the claim is wrong. It means it **could be**.
- **The demarcation problem**: the question of what separates science from what is not science. Popper offered falsifiability as the answer.
- **Auxiliary hypothesis**: another claim that you take to be true while you test the main one, such as "the scales are not broken".
- **Ad hoc hypothesis**: an explanation added only to escape a bad result, with no way to check it separately.

Think of a bet. You can't bet with someone who won't say which result would make them lose.

## Where we start

A new bakery has opened nearby, and two friends disagree about when it opens. (The example is made up.)

| Claim | What it rules out |
|---|---|
| Left: it is closed every Monday | An open door on a Monday |
| Right: the owner opens when they feel like it | Nothing. Open fits, and closed fits too |

At first neither claim has been tested. Now we go to the bakery every Monday and write down what we see.

## Step by step

See what happens to the two claims as each Monday goes by.

::: sketch
```json
{"kind": "frames", "caption": "What each Monday does to the two claims", "width": 640, "height": 314, "frames": [{"title": "two claims", "note": "The left claim rules out **an open door on a Monday**. The right one rules out nothing. Neither has been tested yet.", "add": [{"id": "hA", "type": "text", "x": 18, "y": 84, "label": "what this claim rules out", "tone": "gray", "size": 16}, {"id": "hB", "type": "text", "x": 334, "y": 84, "label": "what this claim rules out", "tone": "gray", "size": 16}, {"id": "hw", "type": "text", "x": 18, "y": 166, "label": "What we saw on Mondays", "tone": "gray", "size": 16}, {"id": "A", "type": "box", "x": 12, "y": 14, "w": 300, "h": 48, "label": "It is closed every Monday", "tone": "ink", "size": 17}, {"id": "bA", "type": "box", "x": 12, "y": 100, "w": 300, "h": 40, "label": "An open door on a Monday", "tone": "gray", "size": 16}, {"id": "B", "type": "box", "x": 328, "y": 14, "w": 300, "h": 48, "label": "They open when they feel like it", "tone": "ink", "size": 17}, {"id": "bB", "type": "box", "x": 328, "y": 100, "w": 300, "h": 40, "label": "Nothing", "tone": "gray", "size": 16}, {"id": "w0", "type": "box", "x": 12, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "w1", "type": "box", "x": 169, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "w2", "type": "box", "x": 326, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "w3", "type": "box", "x": 483, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "sA", "type": "box", "x": 12, "y": 252, "w": 300, "h": 46, "label": "not tested yet", "tone": "gray", "size": 17}, {"id": "sB", "type": "box", "x": 328, "y": 252, "w": 300, "h": 46, "label": "not tested yet", "tone": "gray", "size": 17}], "guess": {"ask": "Which claim could a single observation defeat?", "choices": ["left", "right", "both"], "answer": ["left"]}}, {"title": "first Monday", "note": "The door is closed. Both are right.", "add": [{"id": "w0", "type": "box", "x": 12, "y": 184, "w": 145, "h": 40, "label": "Week 1: closed", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "w1", "type": "box", "x": 169, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "w2", "type": "box", "x": 326, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "w3", "type": "box", "x": 483, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "sA", "type": "box", "x": 12, "y": 252, "w": 300, "h": 46, "label": "right 1 out of 1", "tone": "ink", "size": 17}, {"id": "sB", "type": "box", "x": 328, "y": 252, "w": 300, "h": 46, "label": "right 1 out of 1", "tone": "ink", "size": 17}]}, {"title": "third Monday", "note": "Closed all three times. Going by the score, the two are ==exactly equal==.", "add": [{"id": "w0", "type": "box", "x": 12, "y": 184, "w": 145, "h": 40, "label": "Week 1: closed", "tone": "ink", "size": 16}, {"id": "w1", "type": "box", "x": 169, "y": 184, "w": 145, "h": 40, "label": "Week 2: closed", "tone": "ink", "size": 16}, {"id": "w2", "type": "box", "x": 326, "y": 184, "w": 145, "h": 40, "label": "Week 3: closed", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "w3", "type": "box", "x": 483, "y": 184, "w": 145, "h": 40, "label": "?", "tone": "mute", "size": 16}, {"id": "sA", "type": "box", "x": 12, "y": 252, "w": 300, "h": 46, "label": "right 3 out of 3", "tone": "ink", "size": 17}, {"id": "sB", "type": "box", "x": 328, "y": 252, "w": 300, "h": 46, "label": "right 3 out of 3", "tone": "ink", "size": 17}], "guess": {"ask": "If the door is open next Monday, which claim falls?", "choices": ["left", "right", "both"], "answer": ["left"]}}, {"title": "fourth Monday", "note": "The door is open. The left claim falls to **one open door**. The right one has been right all four times.", "add": [{"id": "A", "type": "box", "x": 12, "y": 14, "w": 300, "h": 48, "label": "It is closed every Monday", "tone": "red", "size": 17, "fill": "hachure"}, {"id": "bA", "type": "box", "x": 12, "y": 100, "w": 300, "h": 40, "label": "An open door on a Monday", "tone": "gray", "size": 16}, {"id": "B", "type": "box", "x": 328, "y": 14, "w": 300, "h": 48, "label": "They open when they feel like it", "tone": "ink", "size": 17}, {"id": "bB", "type": "box", "x": 328, "y": 100, "w": 300, "h": 40, "label": "Nothing", "tone": "gray", "size": 16}, {"id": "w0", "type": "box", "x": 12, "y": 184, "w": 145, "h": 40, "label": "Week 1: closed", "tone": "ink", "size": 16}, {"id": "w1", "type": "box", "x": 169, "y": 184, "w": 145, "h": 40, "label": "Week 2: closed", "tone": "ink", "size": 16}, {"id": "w2", "type": "box", "x": 326, "y": 184, "w": 145, "h": 40, "label": "Week 3: closed", "tone": "ink", "size": 16}, {"id": "w3", "type": "box", "x": 483, "y": 184, "w": 145, "h": 40, "label": "Week 4: open", "tone": "red", "size": 16, "fill": "solid"}, {"id": "sA", "type": "box", "x": 12, "y": 252, "w": 300, "h": 46, "label": "It has fallen", "tone": "red", "size": 17}, {"id": "sB", "type": "box", "x": 328, "y": 252, "w": 300, "h": 46, "label": "right 4 out of 4", "tone": "ink", "size": 17}], "guess": {"ask": "Had the door been closed in week four, the right claim would be?", "choices": ["wrong", "still right"], "answer": ["still right"]}}, {"title": "why always right?", "note": "The right claim would have been right in week four with the door closed as well. **It is right whatever happens**, so its score tells you nothing.", "add": [{"id": "sA", "type": "box", "x": 12, "y": 252, "w": 300, "h": 46, "label": "It has fallen", "tone": "red", "size": 17}, {"id": "sB", "type": "box", "x": 328, "y": 252, "w": 300, "h": 46, "label": "Right if open, right if closed", "tone": "red", "size": 17}]}, {"title": "repaired", "note": "The fourth Monday was a public holiday. The left claim is repaired and names ==a new way to lose==. The right one has nothing to repair and has learned nothing.", "add": [{"id": "A", "type": "box", "x": 12, "y": 14, "w": 300, "h": 48, "label": "Closed on ordinary Mondays", "tone": "blue", "size": 17, "fill": "hachure"}, {"id": "bA", "type": "box", "x": 12, "y": 100, "w": 300, "h": 40, "label": "An open door, no holiday", "tone": "blue", "size": 16}, {"id": "B", "type": "box", "x": 328, "y": 14, "w": 300, "h": 48, "label": "They open when they feel like it", "tone": "mute", "size": 17}, {"id": "bB", "type": "box", "x": 328, "y": 100, "w": 300, "h": 40, "label": "Nothing", "tone": "gray", "size": 16}, {"id": "sA", "type": "box", "x": 12, "y": 252, "w": 300, "h": 46, "label": "Next Monday is a new test", "tone": "blue", "size": 17}, {"id": "sB", "type": "box", "x": 328, "y": 252, "w": 300, "h": 46, "label": "Next Monday? It can't say", "tone": "red", "size": 17}]}]}
```
:::

Up to the third Monday, the two claims had the same score. What set them apart was **whether they could have missed**. The left one could have lost three times and didn't. The right one won because it had no way to lose.

But has the left claim really fallen? What if all you saw on the fourth Monday was **a light in the window**?

::: sketch
```json
{"kind": "frames", "caption": "One light doesn't fit. What in the bundle should change?", "width": 640, "height": 276, "frames": [{"title": "① the bundle", "note": "No claim is tested alone. Only together with the **three auxiliary hypotheses** below does it predict that the light is off.", "add": [{"id": "hs", "type": "text", "x": 18, "y": 24, "label": "The bundle being tested", "tone": "gray", "size": 16}, {"id": "hp", "type": "text", "x": 376, "y": 58, "label": "What the bundle predicts", "tone": "gray", "size": 16}, {"id": "g0", "type": "box", "x": 12, "y": 44, "w": 300, "h": 48, "label": "It is closed every Monday", "tone": "ink", "size": 17}, {"id": "g1", "type": "box", "x": 12, "y": 112, "w": 300, "h": 42, "label": "Today is Monday", "tone": "gray", "size": 16}, {"id": "g2", "type": "box", "x": 12, "y": 164, "w": 300, "h": 42, "label": "A light means it is open", "tone": "gray", "size": 16}, {"id": "g3", "type": "box", "x": 12, "y": 216, "w": 300, "h": 42, "label": "The owner is the same", "tone": "gray", "size": 16}, {"id": "p", "type": "box", "x": 372, "y": 74, "w": 256, "h": 44, "label": "The light is off", "tone": "ink", "size": 17}, {"id": "to", "type": "arrow", "x": 318, "y": 96, "x2": 366, "y2": 96, "tone": "gray"}]}, {"title": "② a misfit", "note": "The light is on after all. The four can no longer **all** be true.", "add": [{"id": "ho", "type": "text", "x": 376, "y": 158, "label": "What we actually see", "tone": "gray", "size": 16}, {"id": "o", "type": "box", "x": 372, "y": 174, "w": 256, "h": 44, "label": "The light is on", "tone": "red", "size": 17, "fill": "solid"}], "guess": {"ask": "Does this observation show which one is wrong?", "choices": ["the claim on top", "the light hypothesis", "it doesn't show it"], "answer": ["it doesn't show it"]}}, {"title": "③ whose fault?", "note": "One wrong member out of four would be enough to give this result. The observation ==doesn't say which==.", "add": [{"id": "g0", "type": "box", "x": 12, "y": 44, "w": 300, "h": 48, "label": "It is closed every Monday", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "g1", "type": "box", "x": 12, "y": 112, "w": 300, "h": 42, "label": "Today is Monday", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "g2", "type": "box", "x": 12, "y": 164, "w": 300, "h": 42, "label": "A light means it is open", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "g3", "type": "box", "x": 12, "y": 216, "w": 300, "h": 42, "label": "The owner is the same", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "q", "type": "text", "x": 376, "y": 240, "label": "Which one is wrong?", "tone": "red", "size": 17}]}, {"title": "④ a repair that can lose", "note": "An auxiliary hypothesis was changed. If it was the cleaning light, **the door must be locked**. Pull the handle and the bundle can lose again.", "add": [{"id": "g0", "type": "box", "x": 12, "y": 44, "w": 300, "h": 48, "label": "It is closed every Monday", "tone": "ink", "size": 17}, {"id": "g1", "type": "box", "x": 12, "y": 112, "w": 300, "h": 42, "label": "Today is Monday", "tone": "gray", "size": 16}, {"id": "g2", "type": "box", "x": 12, "y": 164, "w": 300, "h": 42, "label": "They clean with the light on", "tone": "blue", "size": 16, "fill": "hachure"}, {"id": "g3", "type": "box", "x": 12, "y": 216, "w": 300, "h": 42, "label": "The owner is the same", "tone": "gray", "size": 16}, {"id": "p", "type": "box", "x": 372, "y": 74, "w": 256, "h": 44, "label": "The door is locked", "tone": "blue", "size": 17, "fill": "hachure"}, {"id": "q", "type": "text", "x": 376, "y": 240, "label": "Go and pull the handle", "tone": "blue", "size": 17}, {"id": "o", "type": "box", "x": 372, "y": 174, "w": 256, "h": 44, "label": "The light is on", "tone": "gray", "size": 17}], "guess": {"ask": "Repair it with 'there were special reasons'. Is there anything new to check?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "⑤ a repair that can't", "note": "This time the repair is 'there were special reasons'. You can say the same at the next misfit too. The claim is safe, but **the testing is over**.", "add": [{"id": "g0", "type": "box", "x": 12, "y": 44, "w": 300, "h": 48, "label": "It is closed every Monday", "tone": "ink", "size": 17}, {"id": "g1", "type": "box", "x": 12, "y": 112, "w": 300, "h": 42, "label": "Today is Monday", "tone": "gray", "size": 16}, {"id": "g2", "type": "box", "x": 12, "y": 164, "w": 300, "h": 42, "label": "There were special reasons", "tone": "red", "size": 16, "fill": "hachure"}, {"id": "g3", "type": "box", "x": 12, "y": 216, "w": 300, "h": 42, "label": "The owner is the same", "tone": "gray", "size": 16}, {"id": "p", "type": "box", "x": 372, "y": 74, "w": 256, "h": 44, "label": "It rules out nothing", "tone": "red", "size": 17, "fill": "hachure"}, {"id": "q", "type": "text", "x": 376, "y": 240, "label": "There is no way to check", "tone": "red", "size": 17}]}]}
```
:::

A result that doesn't fit says only "something in this bundle is wrong". It doesn't say what. But once you have made a repair, you can check whether the bundle **can lose again**.

## Why it works

1. "Every Monday" covers all the Mondays still to come. You can't see them all, so you can't prove the claim right.
2. But a **single** Monday with the door open can't be true together with "closed every Monday". A hundred hits and one miss don't weigh the same.
3. So we learn where a claim can lose. A claim that rules nothing out stays the same whatever we see.
4. The more a claim rules out, the more it tells you. "Closed every Monday" saves you a wasted walk. "When they feel like it" doesn't tell you whether to go.

Popper wrote that this idea started around 1919. That year Arthur Eddington measured starlight during an eclipse and put Einstein's theory of gravitation to the test. Had the result been different, the theory could have fallen. The psychological theories of Alfred Adler and Freud looked different to him.

Here is Popper's example. One man pushes a child into the water to drown it. Another loses his life trying to save the child. In Adler's terms the first acted out of a feeling of inferiority, and so did the second. Opposite deeds are explained with equal ease. Followers took it as a strength that the theory always fitted. Popper thought it was the weakness.

::: why
Even when a claim has survived many tests, Popper does not call it "proved true". He says only that it has not fallen yet. Hume had already closed the road from the number of past hits to a guarantee about the future.
:::

## Where it breaks

- **Falsifiable doesn't mean false.** "The earth is square" and "the earth is round" are both falsifiable. One has fallen, and the other has held up.
- **Unfalsifiable doesn't mean nonsense.** Mathematics, ethics and questions such as "how should I live?" are not claims that an observation could knock down. Popper himself granted that such statements can be meaningful. It only means that the methods of science can't test them.
- **"There is one somewhere" works the other way round.** "There is a unicorn somewhere" doesn't fall because you haven't found one. There is always a place you haven't looked. But a single unicorn would prove it at once.
- **Claims about chances need a line drawn first.** "This coin is fair" is, strictly speaking, compatible with ten heads in a row. Only if you decide **before looking** how far off is too far does it become a claim that can lose.

A bigger difficulty comes from the bundle. Pierre Duhem said that a physicist can never test one hypothesis by itself, only a whole group. W. V. Quine went further: make large enough changes to your other beliefs and you can hold on to any belief you like. In fact the same move worked once and failed once.

| What didn't fit | What was changed | The new prediction | Result |
|---|---|---|---|
| The orbit of Uranus | The auxiliary hypothesis that there are seven planets | There is an eighth planet at this spot | Neptune was found in 1846 |
| The orbit of Mercury | The auxiliary hypothesis that nothing lies inside its orbit | There is a planet, "Vulcan", close to the sun | There wasn't. It was explained only when Einstein's theory came |

Both times an auxiliary hypothesis was changed in order to save the theory. Still, this was not ad hoc, because each time they put forward **a new prediction that could fail**.

::: edge
Is falsifiability the last word on what counts as science? Philosophers disagree here. Astrology has been tested and has failed, so critics say its trouble is not that it can't be refuted but that **it was refuted and people kept it anyway**. Popper answered that science also needs the rule of accepting a refutation. Thomas Kuhn and Imre Lakatos said that working scientists don't drop a theory over one misfit, and Adolf Grünbaum argued that Freud's claims could in fact be tested. Many now suggest using several criteria together.
:::

## Compared with

:::: compare
::: col
**Looking for what fits**

- "Is there an example that agrees?"
- The vaguer the claim, the easier it passes
- No pile of examples proves "always"
:::
::: col
**Looking for what doesn't fit**

- "What would make me drop it?"
- A vague claim can't even start
- One misfit means something has to change
:::
::::

- **A backtest** faces the same question. If you adjust a trading rule while looking at past data, it can't disagree with that past. Write down the rule and the point at which you would drop it, then measure on a period you haven't looked at. Now it is a test that can be failed.
- **Fallacies** are a different matter. A claim that can't be falsified may contain no mistake in logic. There is just no way to check it by observation.

::: fold
**If you know JavaScript**

The test `expect(true).toBe(true)` always passes. It passes even when the code is broken. A good test is one that turns red when the code is wrong. That is why people sometimes break the code on purpose first, to see the test fail. They check that it can lose.
:::

## Check yourself

::: check
"Today something unexpected may happen to you." What would show that this horoscope was wrong?

Nothing would. If something happens, it was right. If nothing happens, it only said "may", so it was still right. "Before three this afternoon an old friend will phone you" would be a sentence that can lose.
:::

::: check
"So it's a falsifiable theory. Then it's a wrong theory." Where is the misunderstanding?

Falsifiable means that it **can** be wrong, not that it is. The theories Popper valued are the ones that say clearly what would defeat them and have not been defeated yet.
:::

::: check
There was a light in the bakery window. The friend on the left could say "there were special reasons that day", or "that was the light for cleaning". Which is the better answer?

The cleaning one. It makes new predictions: the door is locked and no bread comes out. You can go and check. "Special reasons" can be attached to any Monday, so the claim could never lose again.
:::

::: check
Write down one thing you firmly believe. What would you have to see to give it up? Put it in one line **before** you look at any result.

If the line won't come, it is one of two things. Either the belief is put too vaguely, or it is about values that observation can't settle. If it is the first, you can say it more sharply.
:::
