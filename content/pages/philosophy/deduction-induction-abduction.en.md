---
{
  "title": "Deduction, induction, abduction",
  "summary": "Three ways to get from premises to a conclusion, told apart by how firmly the premises hold it and what makes it fall."
}
---
## Why bother?

You open the door in the morning and the street is wet. Three thoughts come at once.

- It will be slippery.
- The bus will be late.
- It must have rained last night.

All three come from "because the street is wet". But they don't deserve **the same amount of trust**. You thought it had rained, and perhaps a street cleaner came by.

If you miss this difference, you make one of two mistakes. You state a guess as if it were a fact, or you go the other way and say "if it isn't a hundred percent certain, say nothing". Once you can tell the kinds of support apart, you know how much to trust each conclusion and what to check next.

## Names first

- **Inference**: moving from what you already know to a new judgement.
- **Deduction**: if all the premises are true, the conclusion **must** be true.
- **Induction**: going from what you have seen to what you haven't seen yet. "It was like that ten times, so it will be like that again."
- **Abduction**: picking the **cause** that best explains what is in front of you. Today it is also called inference to the best explanation. The word comes from the American philosopher Charles Sanders Peirce.

Think of footprints in the snow. Measure one and say "it is shorter than 30 centimetres": deduction. Draw the trail a little further in the same direction: induction. Look at the prints and say who walked here: abduction.

## Where we start

All three start from **the same scene**. Each one adds a different premise. (It is a made-up example.)

| Inference | Premise it adds | Conclusion |
|---|---|---|
| Deduction | Wet streets are slippery | This street is slippery |
| Induction | On ten wet days, the bus was late ten times | The bus is late today |
| Abduction | If it had rained, a wet street would be no surprise | It rained last night |

At this point all three conclusions sound fine. Now let's feed in some news, one piece at a time.

## Step by step

On the left is the added premise, on the right the conclusion. Each time news arrives, watch **which conclusion turns red**.

::: sketch
```json
{"kind": "frames", "caption": "Three conclusions from one wet street, and two pieces of news", "width": 640, "height": 322, "frames": [{"title": "you open the door", "note": "All three ways of reasoning start from this **one scene**.", "add": [{"id": "o", "type": "box", "x": 104, "y": 14, "w": 524, "h": 42, "label": "This morning the street is wet", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "n0", "type": "text", "x": 14, "y": 101, "label": "deduction", "tone": "gray", "size": 16}, {"id": "n1", "type": "text", "x": 14, "y": 159, "label": "induction", "tone": "gray", "size": 16}, {"id": "n2", "type": "text", "x": 14, "y": 217, "label": "abduction", "tone": "gray", "size": 16}]}, {"title": "① deduction", "note": "Add a rule and draw out the result. If the street is wet, and wet streets are slippery, then this street ==must be== slippery.", "add": [{"id": "o", "type": "box", "x": 104, "y": 14, "w": 524, "h": 42, "label": "This morning the street is wet", "tone": "ink", "size": 17}, {"id": "p0", "type": "box", "x": 104, "y": 78, "w": 272, "h": 44, "label": "Wet streets are slippery", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "a0", "type": "arrow", "x": 379, "y": 100, "x2": 405, "y2": 100, "tone": "ink"}, {"id": "c0", "type": "box", "x": 408, "y": 78, "w": 220, "h": 44, "label": "This street is slippery", "tone": "blue", "size": 16, "fill": "solid"}]}, {"title": "② induction", "note": "Ten past mornings are used to guess about today. Ten late buses don't make it **certain** that today's is late.", "add": [{"id": "p0", "type": "box", "x": 104, "y": 78, "w": 272, "h": 44, "label": "Wet streets are slippery", "tone": "ink", "size": 16}, {"id": "c0", "type": "box", "x": 408, "y": 78, "w": 220, "h": 44, "label": "This street is slippery", "tone": "ink", "size": 16}, {"id": "p1", "type": "box", "x": 104, "y": 136, "w": 272, "h": 44, "label": "10 wet days, 10 late buses", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 379, "y": 158, "x2": 405, "y2": 158, "tone": "ink"}, {"id": "c1", "type": "box", "x": 408, "y": 136, "w": 220, "h": 44, "label": "The bus is late today", "tone": "blue", "size": 16, "fill": "solid"}]}, {"title": "③ abduction", "note": "From the wet street you guess the **cause**. If it had rained, a wet street would be no surprise.", "add": [{"id": "p1", "type": "box", "x": 104, "y": 136, "w": 272, "h": 44, "label": "10 wet days, 10 late buses", "tone": "ink", "size": 16}, {"id": "c1", "type": "box", "x": 408, "y": 136, "w": 220, "h": 44, "label": "The bus is late today", "tone": "ink", "size": 16}, {"id": "p2", "type": "box", "x": 104, "y": 194, "w": 272, "h": 44, "label": "Rain would explain it", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "a2", "type": "arrow", "x": 379, "y": 216, "x2": 405, "y2": 216, "tone": "ink"}, {"id": "c2", "type": "box", "x": 408, "y": 194, "w": 220, "h": 44, "label": "It rained last night", "tone": "blue", "size": 16, "fill": "solid"}], "guess": {"ask": "A street cleaner came by at dawn, and the roofs are dry. Which conclusion falls first?", "choices": ["deduction", "induction", "abduction"], "answer": ["abduction"]}}, {"title": "④ first news", "note": "**Abduction** falls. The street cleaner explains both the wet street and the dry roofs. Induction wobbles too, because all ten late buses came on rainy days. Deduction doesn't move.", "add": [{"id": "fl", "type": "text", "x": 14, "y": 285, "label": "news", "tone": "gray", "size": 16}, {"id": "f", "type": "box", "x": 104, "y": 262, "w": 524, "h": 44, "label": "A street cleaner came by at dawn. The roofs are dry.", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "p2", "type": "box", "x": 104, "y": 194, "w": 272, "h": 44, "label": "Rain would explain it", "tone": "ink", "size": 16}, {"id": "c2", "type": "box", "x": 408, "y": 194, "w": 220, "h": 44, "label": "It rained last night", "tone": "red", "size": 16}, {"id": "c1", "type": "box", "x": 408, "y": 136, "w": 220, "h": 44, "label": "Will the bus be late?", "tone": "ink", "size": 16}, {"id": "c0", "type": "box", "x": 408, "y": 78, "w": 220, "h": 44, "label": "This street is slippery", "tone": "blue", "size": 16, "fill": "solid"}], "guess": {"ask": "Now the bus comes on time. Which conclusion turns out wrong?", "choices": ["deduction", "induction", "both"], "answer": ["induction"]}}, {"title": "⑤ second news", "note": "Now **induction** turns out wrong. “Ten late buses” is still true, and only the conclusion is false. Deduction still doesn't move.", "add": [{"id": "f", "type": "box", "x": 104, "y": 262, "w": 524, "h": 44, "label": "The bus came on time", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "c1", "type": "box", "x": 408, "y": 136, "w": 220, "h": 44, "label": "The bus is late today", "tone": "red", "size": 16}], "guess": {"ask": "What would have to be wrong to shake deduction as well?", "choices": ["a premise", "the wording", "the amount of news"], "answer": ["a premise"]}}, {"title": "⑥ what makes each one fall", "note": "They fall in different ways. Deduction moves only if you attack a ==premise==. The other two can fall to news even when every premise is true.", "remove": ["f", "fl", "a0", "a1", "a2"], "add": [{"id": "p0", "type": "box", "x": 104, "y": 78, "w": 272, "h": 44, "label": "falls if a premise is false", "tone": "gray", "size": 16}, {"id": "p1", "type": "box", "x": 104, "y": 136, "w": 272, "h": 44, "label": "falls if today goes differently", "tone": "gray", "size": 16}, {"id": "p2", "type": "box", "x": 104, "y": 194, "w": 272, "h": 44, "label": "loses to a better explanation", "tone": "gray", "size": 16}, {"id": "c0", "type": "box", "x": 408, "y": 78, "w": 220, "h": 44, "label": "This street is slippery", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "c1", "type": "box", "x": 408, "y": 136, "w": 220, "h": 44, "label": "The bus is often late", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "c2", "type": "box", "x": 408, "y": 194, "w": 220, "h": 44, "label": "The cleaner came by", "tone": "blue", "size": 16, "fill": "solid"}]}]}
```
:::

The deductive conclusion survived both pieces of news. Whoever made the street wet, a wet street is a wet street. To shake deduction you have to go for a premise. If you looked closer and the street wasn't wet at all, just shiny new asphalt, then deduction would lose its support too.

Why the difference? Here is the example Peirce used in a paper of 1878, a bag of beans. He took **the same three sentences** and changed only which ones you know and which one you infer.

::: sketch
```json
{"kind": "frames", "caption": "The same three sentences: what is known, what is inferred (Peirce's bag of beans)", "width": 640, "height": 296, "frames": [{"title": "deduction: what comes out?", "note": "You know that every bean in the bag is white, and that these beans came out of it.", "add": [{"id": "lk", "type": "text", "x": 14, "y": 68, "label": "known", "tone": "gray", "size": 16}, {"id": "lg", "type": "text", "x": 14, "y": 191, "label": "inferred", "tone": "gray", "size": 16}, {"id": "dn", "type": "arrow", "x": 366, "y": 119, "x2": 366, "y2": 164, "tone": "ink"}, {"id": "r", "type": "box", "x": 104, "y": 20, "w": 524, "h": 44, "label": "Rule: all the beans in this bag are white", "tone": "ink", "size": 17}, {"id": "k", "type": "box", "x": 104, "y": 72, "w": 524, "h": 44, "label": "Case: these beans are from this bag", "tone": "ink", "size": 17}, {"id": "q", "type": "box", "x": 104, "y": 168, "w": 524, "h": 44, "label": "?", "tone": "yellow", "size": 18, "fill": "solid"}], "guess": {"ask": "Which sentence belongs in the empty box?", "choices": ["the rule", "the case", "the result"], "answer": ["the result"]}}, {"title": "deduction", "note": "**Apply the rule to the case and you get the result.** Nothing new was added. It was already inside the two sentences you had.", "remove": ["q"], "add": [{"id": "s", "type": "box", "x": 104, "y": 168, "w": 524, "h": 44, "label": "Result: these beans are white", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 104, "y": 238, "w": 524, "h": 42, "label": "if the two are true, it can't be wrong", "tone": "gray", "size": 16}]}, {"title": "induction: what comes out?", "note": "This time you don't know the rule. You took a handful from the bag, and all of them were white.", "remove": ["r", "v"], "add": [{"id": "k", "type": "box", "x": 104, "y": 20, "w": 524, "h": 44, "label": "Case: these beans are from this bag", "tone": "ink", "size": 17}, {"id": "s", "type": "box", "x": 104, "y": 72, "w": 524, "h": 44, "label": "Result: these beans are white", "tone": "ink", "size": 17}, {"id": "q", "type": "box", "x": 104, "y": 168, "w": 524, "h": 44, "label": "?", "tone": "yellow", "size": 18, "fill": "solid"}], "guess": {"ask": "Which sentence belongs in the empty box?", "choices": ["the rule", "the case", "the result"], "answer": ["the rule"]}}, {"title": "induction", "note": "**From the case and the result you infer the rule.** You saw a handful and spoke about the whole bag, so you said more than you saw.", "remove": ["q"], "add": [{"id": "r", "type": "box", "x": 104, "y": 168, "w": 524, "h": 44, "label": "Rule: all the beans in this bag are white", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 104, "y": 238, "w": 524, "h": 42, "label": "we haven't seen the beans still in the bag", "tone": "gray", "size": 16}]}, {"title": "abduction: what comes out?", "note": "This time you don't know where the beans came from. There are white beans on the table, and next to them a bag with only white beans in it.", "remove": ["k", "v"], "add": [{"id": "r", "type": "box", "x": 104, "y": 20, "w": 524, "h": 44, "label": "Rule: all the beans in this bag are white", "tone": "ink", "size": 17}, {"id": "s", "type": "box", "x": 104, "y": 72, "w": 524, "h": 44, "label": "Result: these beans are white", "tone": "ink", "size": 17}, {"id": "q", "type": "box", "x": 104, "y": 168, "w": 524, "h": 44, "label": "?", "tone": "yellow", "size": 18, "fill": "solid"}], "guess": {"ask": "Which sentence belongs in the empty box?", "choices": ["the rule", "the case", "the result"], "answer": ["the case"]}}, {"title": "abduction", "note": "**From the rule and the result you infer the case.** If they came from this bag, white is just what you'd expect. It is still a guess.", "remove": ["q"], "add": [{"id": "k", "type": "box", "x": 104, "y": 168, "w": 524, "h": 44, "label": "Case: these beans are from this bag", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 104, "y": 238, "w": 524, "h": 42, "label": "other bags may hold white beans too", "tone": "gray", "size": 16}]}]}
```
:::

Deduction applies the rule to the case and takes out the result. Induction guesses the rule from the case and the result. Abduction guesses the case from the rule and the result. In 1878 Peirce called the third one "hypothesis".

## Why it works

1. The conclusion of a deduction is **already inside** the premises. You only took it out, so if the premises are true, it is true.
2. The conclusions of induction and abduction say **more** than the premises. Induction saw ten mornings and speaks about the eleventh. Abduction saw a wet street and speaks about a night nobody watched.
3. Saying more leaves room to be wrong. Every premise can be true while the conclusion is false.
4. That is why news affects them differently. You can add as many premises as you like to a deduction and its conclusion stays. One piece of news can turn induction or abduction around.

So why not use deduction only? Because you would learn almost nothing new. What happened last night, or what the bus will do tomorrow, can't be known by deduction alone. Besides, the premise "wet streets are slippery" is itself something people learned by induction, one slip at a time.

::: why
Later, Peirce joined the three into **one round**. Abduction suggests a likely cause ("did it rain?"). Deduction works out what else you should see if that is right ("then the roofs would be wet too"). Induction checks whether it is so ("let's look at the roofs"). That is exactly the job the dry roofs did in the figure. The three can be seen as steps that follow each other, rather than as rivals.
:::

## Where it breaks

- **Add "must" to an abduction and it becomes a fallacy.** Aristotle used this very example: since the ground is wet after rain, people suppose that if the ground is wet it has been raining, "whereas that does not necessarily follow". "It probably rained" is a good guess. "So it definitely rained" is the fallacy of [affirming the consequent](/wiki/philosophy/fallacies).
- **You can't pick an explanation you didn't think of.** Abduction chooses the best of the candidates you came up with. If they are all wrong, you get "the best of a bad lot", as the philosopher Bas van Fraassen put it. So ask once more whether there could be a better explanation.
- **Ten cases of the same kind are weak.** All ten late buses came on rainy days. Not one of them came after a street cleaner. In induction, **what kind of cases** you saw matters as much as how many.
- **"Deduction goes from general to particular, induction from particular to general" is only half right.** "It was late ten times, so it will be late today" goes from particular cases to a particular case, and it is induction. It is safer to ask whether the conclusion could be false while the premises are true.

::: edge
The borders are less sharp than they look. The philosopher Gilbert Harman treated induction as a special kind of abduction: "this line is always late" is the best explanation of ten late buses, and that is why you expect the next one to be late. Nor is there an agreed way to draw the line between deduction and induction. Some draw it by what the speaker intends, others by features of the argument itself.
:::

::: assume
Induction takes for granted that **the future will be like the past**. What could support that? If you answer "it always has been", you are holding up induction with induction. David Hume raised this question in the 18th century, and [the problem of induction](/wiki/philosophy/problem-of-induction) follows it up.
:::

## Compared with

:::: compare
::: col
**Deduction**

- If the premises are true, the conclusion must be
- Takes out what is in the premises
- More news leaves it unchanged
- Used for: proofs in mathematics, applying a rule to one case
:::
::: col
**Induction and abduction**

- The premises can be true and the conclusion false
- Add something that was not in the premises
- One piece of news can turn them around
- Used for: prediction (induction), diagnosis and finding faults (abduction)
:::
::::

- **Induction and abduction** lean on different things. Induction leans on **how often** something happened, abduction on **what explains it well**. Even if something happens for the first time, so that you have a count of one, you can still use abduction.
- **A backtest** is induction. "It worked for the last ten years" can be entirely true, and "it will work next year" can still be wrong. The details are in [backtest pitfalls](/wiki/stocks/backtest-pitfalls).
- **Conclusion first** is a different matter. That is about the order in which you say things. This page is about how firmly they are held up.

## Check yourself

::: check
Deduction, induction or abduction? (1) "The fridge light is off. Maybe the plug came out." (2) "This library closes every Monday. Today is Monday. So it is closed today." (3) "The bread here was good all five times. It will be good today."

(1) is abduction, (2) is deduction, (3) is induction. The first guesses a cause, the second can't be wrong if its premises are true, and the third leans on past counts.
:::

::: check
Make up a piece of news that overturns (1). And what would have to change to shake (2)?

"The living room light is off too" overturns (1), because a power cut explains both. For (2), adding news to the conclusion won't do it. Either "it closes every Monday" or "today is Monday" has to be false. If the library opens this one Monday, then the first premise has become false.
:::

::: check
"Abduction can be wrong, so we shouldn't use it." What would you answer?

Without abduction you couldn't come up with a cause you haven't seen. A doctor's diagnosis and the search for a fault both start with it. That it can be wrong is a reason to check it, and no reason to throw it away. Go on to ask: "If this is the cause, what else should I see?"
:::

::: check
Without looking: think of something today where you said or thought "it's probably because…". Write down two other explanations, and one thing you could check that would tell the three apart.

A good check gives a different result for each explanation. The wet street couldn't tell rain from a street cleaner. The roofs could.
:::
