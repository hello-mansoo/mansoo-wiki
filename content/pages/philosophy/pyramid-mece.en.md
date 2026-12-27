---
{
  "title": "The pyramid principle and MECE",
  "summary": "Stack grouped reasons under one conclusion, then check that nothing is counted twice and nothing is missing."
}
---
## Why bother?

A friend asks, "So, are you moving to that flat?" You pull out the notes you have been collecting for days.

> The rent is ₩50,000 less, the station is a 3 minute walk, it gets good daylight, the windows are double so it's quiet, the building fees are ₩20,000 less, and my commute is 20 minutes shorter.

Your friend frowns. Plenty of good points, but **which one matters most**? And six things are a lot to hold at once.

Saying "I'm moving" first helps a little. But the next question is "why?", and if you answer with all six in a row, the tangle is back. You have a conclusion. What you don't have yet is **a way to arrange the reasons**.

So put similar notes together, boil each group down to one sentence, and stack the groups under the conclusion. That shape is **the pyramid principle**. The yardstick for checking the groups is **MECE**.

## Names first

- **The pyramid principle**: one conclusion at the top, groups of reasons under it, facts at the bottom. Barbara Minto worked it out while editing reports at the consulting firm McKinsey, and published it as a book in the 1980s.
- **MECE (mutually exclusive, collectively exhaustive)**: no overlaps, and no gaps.
  - **Mutually exclusive**: nothing belongs to two groups.
  - **Collectively exhaustive**: put the groups together and you have the whole.
- **Summary of a group**: the one sentence that sits above it. A title like "money" is not enough. It has to say **what the things below add up to**.

People at the firm usually say "mee-see". Minto says it in one syllable, to rhyme with "niece". "I invented it," she joked, so she gets to say how it's pronounced. Then she corrected herself: the idea was really Aristotle's, and she was the first to shorten the name and apply it to groups of ideas.

Think of tidying a wardrobe. One pair of socks can't be in two drawers (overlap), and no shirt should be left on the floor because it fits nowhere (gap). The label on the front of each drawer is the summary.

## Where we start

There are six notes. (The example is made up. You plan to stay in the new flat for two years.)

| Note | What we can't tell yet |
|---|---|
| Rent is ₩50,000 less | Is this the same story as another note? |
| 3 minute walk from the station | What does it improve? |
| Good daylight | How much does it matter? |
| Double windows, so it's quiet | |
| Fees are ₩20,000 less | |
| 20 minutes less to get to work | |

All of them are true, but there is no order and there are no levels. The place of the conclusion is still taken by a question: "Shall I move here?"

## Step by step

Build from the bottom up, then look for the overlap and the gap and mend them.

::: sketch
```json
{"kind": "frames", "caption": "Six loose notes become a pyramid", "width": 640, "height": 372, "frames": [{"title": "six notes", "note": "All six are true. But there is no order, there are no levels, and the place of the conclusion is taken by a **question**.", "add": [{"id": "top", "type": "box", "x": 150, "y": 14, "w": 340, "h": 46, "label": "Shall I move here?", "tone": "gray", "size": 18}, {"id": "rent", "type": "box", "x": 12, "y": 130, "w": 200, "h": 42, "label": "rent: ₩50,000 less", "tone": "ink", "size": 16}, {"id": "station", "type": "box", "x": 220, "y": 146, "w": 200, "h": 42, "label": "station: 3 min walk", "tone": "ink", "size": 16}, {"id": "sun", "type": "box", "x": 428, "y": 124, "w": 200, "h": 42, "label": "good daylight", "tone": "ink", "size": 16}, {"id": "quiet", "type": "box", "x": 12, "y": 224, "w": 200, "h": 42, "label": "quiet windows", "tone": "ink", "size": 16}, {"id": "fee", "type": "box", "x": 220, "y": 240, "w": 200, "h": 42, "label": "fees: ₩20,000 less", "tone": "ink", "size": 16}, {"id": "work", "type": "box", "x": 428, "y": 216, "w": 200, "h": 42, "label": "work: 20 min closer", "tone": "ink", "size": 16}], "guess": {"ask": "Which note belongs with 'rent: ₩50,000 less'?", "choices": ["station: 3 min walk", "fees: ₩20,000 less", "good daylight"], "answer": ["fees: ₩20,000 less"]}}, {"title": "① like with like", "note": "Similar notes are together and each group has a name. So far it's only a title. We can't tell **what about** the money.", "add": [{"id": "rent", "type": "box", "x": 12, "y": 200, "w": 200, "h": 42, "label": "rent: ₩50,000 less", "tone": "yellow", "size": 16}, {"id": "fee", "type": "box", "x": 12, "y": 256, "w": 200, "h": 42, "label": "fees: ₩20,000 less", "tone": "yellow", "size": 16}, {"id": "work", "type": "box", "x": 220, "y": 200, "w": 200, "h": 42, "label": "work: 20 min closer", "tone": "yellow", "size": 16}, {"id": "station", "type": "box", "x": 220, "y": 256, "w": 200, "h": 42, "label": "station: 3 min walk", "tone": "yellow", "size": 16}, {"id": "sun", "type": "box", "x": 428, "y": 200, "w": 200, "h": 42, "label": "good daylight", "tone": "yellow", "size": 16}, {"id": "quiet", "type": "box", "x": 428, "y": 256, "w": 200, "h": 42, "label": "quiet windows", "tone": "yellow", "size": 16}, {"id": "m0", "type": "box", "x": 12, "y": 112, "w": 200, "h": 42, "label": "money", "tone": "gray", "size": 16}, {"id": "m1", "type": "box", "x": 220, "y": 112, "w": 200, "h": 42, "label": "time", "tone": "gray", "size": 16}, {"id": "m2", "type": "box", "x": 428, "y": 112, "w": 200, "h": 42, "label": "daily life", "tone": "gray", "size": 16}], "guess": {"ask": "Turn the title 'money' into a summary.", "choices": ["reasons about money", "₩70,000 less/month", "rent and fees"], "answer": ["₩70,000 less/month"]}}, {"title": "② one sentence each", "note": "Titles became sentences. ₩50,000 of rent and ₩20,000 of fees make ==₩70,000 a month==. The upper sentence comes out of the lower ones.", "add": [{"id": "rent", "type": "box", "x": 12, "y": 200, "w": 200, "h": 42, "label": "rent: ₩50,000 less", "tone": "ink", "size": 16}, {"id": "fee", "type": "box", "x": 12, "y": 256, "w": 200, "h": 42, "label": "fees: ₩20,000 less", "tone": "ink", "size": 16}, {"id": "work", "type": "box", "x": 220, "y": 200, "w": 200, "h": 42, "label": "work: 20 min closer", "tone": "ink", "size": 16}, {"id": "station", "type": "box", "x": 220, "y": 256, "w": 200, "h": 42, "label": "station: 3 min walk", "tone": "ink", "size": 16}, {"id": "sun", "type": "box", "x": 428, "y": 200, "w": 200, "h": 42, "label": "good daylight", "tone": "ink", "size": 16}, {"id": "quiet", "type": "box", "x": 428, "y": 256, "w": 200, "h": 42, "label": "quiet windows", "tone": "ink", "size": 16}, {"id": "m0", "type": "box", "x": 12, "y": 112, "w": 200, "h": 42, "label": "₩70,000 less/month", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "m1", "type": "box", "x": 220, "y": 112, "w": 200, "h": 42, "label": "less time travelling", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "m2", "type": "box", "x": 428, "y": 112, "w": 200, "h": 42, "label": "I rest well at home", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "d0", "type": "line", "x": 112.0, "y": 154, "x2": 112.0, "y2": 200, "tone": "gray"}, {"id": "d1", "type": "line", "x": 320.0, "y": 154, "x2": 320.0, "y2": 200, "tone": "gray"}, {"id": "d2", "type": "line", "x": 528.0, "y": 154, "x2": 528.0, "y2": 200, "tone": "gray"}]}, {"title": "③ conclusion on top", "note": "The three sentences hold up a conclusion at the top. Read downwards, and every \"why?\" is answered in turn.", "add": [{"id": "m0", "type": "box", "x": 12, "y": 112, "w": 200, "h": 42, "label": "₩70,000 less/month", "tone": "ink", "size": 16}, {"id": "m1", "type": "box", "x": 220, "y": 112, "w": 200, "h": 42, "label": "less time travelling", "tone": "ink", "size": 16}, {"id": "m2", "type": "box", "x": 428, "y": 112, "w": 200, "h": 42, "label": "I rest well at home", "tone": "ink", "size": 16}, {"id": "top", "type": "box", "x": 150, "y": 14, "w": 340, "h": 46, "label": "Move here", "tone": "yellow", "size": 18, "fill": "solid"}, {"id": "r0", "type": "line", "x": 320, "y": 60, "x2": 112.0, "y2": 112, "tone": "gray"}, {"id": "r1", "type": "line", "x": 320, "y": 60, "x2": 320.0, "y2": 112, "tone": "gray"}, {"id": "r2", "type": "line", "x": 320, "y": 60, "x2": 528.0, "y2": 112, "tone": "gray"}], "guess": {"ask": "Which group counts the same thing twice?", "choices": ["money", "time", "daily life"], "answer": ["time"]}}, {"title": "④ the overlap", "note": "The 20 minutes saved **already include being near the station**. Side by side, one reason is counted twice.", "add": [{"id": "top", "type": "box", "x": 150, "y": 14, "w": 340, "h": 46, "label": "Move here", "tone": "ink", "size": 18}, {"id": "work", "type": "box", "x": 220, "y": 200, "w": 200, "h": 42, "label": "work: 20 min closer", "tone": "red", "size": 16}, {"id": "station", "type": "box", "x": 220, "y": 256, "w": 200, "h": 42, "label": "station: 3 min walk", "tone": "red", "size": 16}], "guess": {"ask": "Which question has nobody answered yet?", "choices": ["How much do I save?", "What does moving cost?", "Is work closer?"], "answer": ["What does moving cost?"]}}, {"title": "⑤ the gap", "note": "The station moves down and becomes the cause of the 20 minutes. Now a hole shows under money: monthly costs are there, **one-off costs** are not.", "remove": ["station"], "add": [{"id": "work", "type": "box", "x": 220, "y": 200, "w": 200, "h": 42, "label": "work: 20 min closer", "tone": "ink", "size": 16}, {"id": "w", "type": "line", "x": 244, "y": 242, "x2": 244, "y2": 277, "tone": "gray"}, {"id": "w2", "type": "line", "x": 244, "y": 277, "x2": 260, "y2": 277, "tone": "gray"}, {"id": "why", "type": "box", "x": 260, "y": 256, "w": 160, "h": 42, "label": "station is near", "tone": "blue", "size": 16}, {"id": "gap", "type": "box", "x": 12, "y": 312, "w": 200, "h": 42, "label": "one-off costs?", "tone": "red", "size": 16}], "guess": {"ask": "Moving costs ₩630,000. When does it start to pay off?", "choices": ["after 7 months", "after 9 months", "after 12 months"], "answer": ["after 9 months"]}}, {"title": "⑥ mended", "note": "With ₩630,000 for the move, the money sentence changes and the conclusion gains a condition. 630 ÷ 70 = 9: it pays off ==after nine months==.", "add": [{"id": "why", "type": "box", "x": 260, "y": 256, "w": 160, "h": 42, "label": "station is near", "tone": "ink", "size": 16}, {"id": "gap", "type": "box", "x": 12, "y": 312, "w": 200, "h": 42, "label": "moving: ₩630,000", "tone": "blue", "size": 16}, {"id": "m0", "type": "box", "x": 12, "y": 112, "w": 200, "h": 42, "label": "ahead in 9 months", "tone": "blue", "size": 16}, {"id": "top", "type": "box", "x": 150, "y": 14, "w": 340, "h": 46, "label": "Move here: I'm staying two years", "tone": "blue", "size": 18, "fill": "solid"}]}]}
```
:::

Yellow is what we are touching now, red is what is wrong, blue is the mended result. Notice that **the wording of the conclusion changed** at the end. Filling in one missing note turned "move here" into "move here, since I'm staying two years". If you were staying for six months, the answer would be the opposite.

There is an easy way to find overlaps and gaps. **Drop things in one at a time and count how many boxes each one lands in.** Let's try it with the age boxes of a survey for people of 10 and over.

::: sketch
```json
{"kind": "frames", "caption": "Drop people in one by one and count the boxes", "width": 640, "height": 290, "frames": [{"title": "age 15", "note": "A 15-year-old fits only \"10–19\". **One box.** Good.", "add": [{"id": "ba", "type": "box", "x": 42.0, "y": 118, "w": 108.0, "h": 44, "label": "10–19", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "bb", "type": "box", "x": 154.0, "y": 118, "w": 108.0, "h": 44, "label": "20–29", "tone": "ink", "size": 16}, {"id": "bc", "type": "box", "x": 210.0, "y": 172, "w": 108.0, "h": 44, "label": "25–34", "tone": "ink", "size": 16}, {"id": "bd", "type": "box", "x": 378.0, "y": 118, "w": 220.0, "h": 44, "label": "40 and over", "tone": "ink", "size": 16}, {"id": "who", "type": "circle", "x": 96.0, "y": 40, "r": 24, "label": "15", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "go", "type": "arrow", "x": 96.0, "y": 68, "x2": 96.0, "y2": 108, "tone": "ink"}, {"id": "c0", "type": "text", "x": 40, "y": 262, "label": "15: 1 box", "tone": "blue", "size": 17}], "guess": {"ask": "How many boxes does a 27-year-old fit?", "choices": ["0", "1", "2"], "answer": ["2"]}}, {"title": "age 27", "note": "A 27-year-old fits \"20–29\" and \"25–34\" too. Two boxes means an **overlap**.", "add": [{"id": "ba", "type": "box", "x": 42.0, "y": 118, "w": 108.0, "h": 44, "label": "10–19", "tone": "ink", "size": 16}, {"id": "bb", "type": "box", "x": 154.0, "y": 118, "w": 108.0, "h": 44, "label": "20–29", "tone": "red", "size": 16, "fill": "solid"}, {"id": "bc", "type": "box", "x": 210.0, "y": 172, "w": 108.0, "h": 44, "label": "25–34", "tone": "red", "size": 16, "fill": "solid"}, {"id": "bd", "type": "box", "x": 378.0, "y": 118, "w": 220.0, "h": 44, "label": "40 and over", "tone": "ink", "size": 16}, {"id": "who", "type": "circle", "x": 230.39999999999998, "y": 40, "r": 24, "label": "27", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "go", "type": "arrow", "x": 230.39999999999998, "y": 68, "x2": 230.39999999999998, "y2": 108, "tone": "ink"}, {"id": "c1", "type": "text", "x": 186, "y": 262, "label": "27: 2 boxes", "tone": "red", "size": 17}], "guess": {"ask": "How many boxes does a 37-year-old fit?", "choices": ["0", "1", "2"], "answer": ["0"]}}, {"title": "age 37", "note": "A 37-year-old has nowhere to go. Zero boxes means a **gap**.", "add": [{"id": "ba", "type": "box", "x": 42.0, "y": 118, "w": 108.0, "h": 44, "label": "10–19", "tone": "ink", "size": 16}, {"id": "bb", "type": "box", "x": 154.0, "y": 118, "w": 108.0, "h": 44, "label": "20–29", "tone": "ink", "size": 16}, {"id": "bc", "type": "box", "x": 210.0, "y": 172, "w": 108.0, "h": 44, "label": "25–34", "tone": "ink", "size": 16}, {"id": "bd", "type": "box", "x": 378.0, "y": 118, "w": 220.0, "h": 44, "label": "40 and over", "tone": "ink", "size": 16}, {"id": "who", "type": "circle", "x": 342.4, "y": 40, "r": 24, "label": "37", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "go", "type": "arrow", "x": 342.4, "y": 68, "x2": 342.4, "y2": 108, "tone": "ink"}, {"id": "c2", "type": "text", "x": 332, "y": 262, "label": "37: 0 boxes", "tone": "red", "size": 17}]}, {"title": "age 52", "note": "A 52-year-old fits one box. Two of the four people could not find their place.", "add": [{"id": "ba", "type": "box", "x": 42.0, "y": 118, "w": 108.0, "h": 44, "label": "10–19", "tone": "ink", "size": 16}, {"id": "bb", "type": "box", "x": 154.0, "y": 118, "w": 108.0, "h": 44, "label": "20–29", "tone": "ink", "size": 16}, {"id": "bc", "type": "box", "x": 210.0, "y": 172, "w": 108.0, "h": 44, "label": "25–34", "tone": "ink", "size": 16}, {"id": "bd", "type": "box", "x": 378.0, "y": 118, "w": 220.0, "h": 44, "label": "40 and over", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "who", "type": "circle", "x": 510.4, "y": 40, "r": 24, "label": "52", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "go", "type": "arrow", "x": 510.4, "y": 68, "x2": 510.4, "y2": 108, "tone": "ink"}, {"id": "c3", "type": "text", "x": 478, "y": 262, "label": "52: 1 box", "tone": "blue", "size": 17}], "guess": {"ask": "Which box should be fixed?", "choices": ["10–19", "25–34", "40 and over"], "answer": ["25–34"]}}, {"title": "mended boxes", "note": "\"25–34\" became \"30–39\". Now anyone of 10 or over lands in ==exactly one box==.", "remove": ["who", "go"], "add": [{"id": "ba", "type": "box", "x": 42.0, "y": 118, "w": 108.0, "h": 44, "label": "10–19", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "bb", "type": "box", "x": 154.0, "y": 118, "w": 108.0, "h": 44, "label": "20–29", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "bc", "type": "box", "x": 266.0, "y": 118, "w": 108.0, "h": 44, "label": "30–39", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "bd", "type": "box", "x": 378.0, "y": 118, "w": 220.0, "h": 44, "label": "40 and over", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "c0", "type": "text", "x": 40, "y": 262, "label": "15: 1 box", "tone": "blue", "size": 17}, {"id": "c1", "type": "text", "x": 186, "y": 262, "label": "27: 1 box", "tone": "blue", "size": 17}, {"id": "c2", "type": "text", "x": 332, "y": 262, "label": "37: 1 box", "tone": "blue", "size": 17}, {"id": "c3", "type": "text", "x": 478, "y": 262, "label": "52: 1 box", "tone": "blue", "size": 17}]}]}
```
:::

If everyone lands in **exactly one** box, the boxes are MECE. Zero boxes means a gap, two boxes means an overlap.

## Why it works

1. Whoever hears a conclusion asks "why?". If six answers come back, they have to do the sorting. If you sort first, they only need to hold three things.
2. Once you have a group, you have to write down what it says. After "there's the money side", people still ask, "So is it cheaper or not?" After "you pay ₩70,000 less a month", they don't. The upper sentence has to come out of what lies below it, so when something below is wrong, the sentence above has to change too.
3. With an overlap you **count one reason twice**. The 20 minutes you save already include living close to the station. Count both and you seem to have more reasons than you do.
4. With a gap, the conclusion **may flip**. A flat that saves ₩70,000 a month but costs ₩630,000 to move into takes 630 ÷ 70 = 9 months to break even. Over two years you save 70 × 24 = 1,680 thousand won and spend 630, so you end up ₩1,050,000 ahead.

There is an experiment showing that grouping alone makes things easier to remember. In 2024, Sydney Lo of Camosun College in Canada showed people 25 animal words for two minutes and asked them to fill in a blank chart. It was a smaller version of a 1969 study by Gordon Bower and colleagues.

| What they saw | People | Words recalled (average out of 25) |
|---|---|---|
| A chart **grouped** by kind, under birds and mammals | 13 | **14.31** |
| The same words **shuffled** | 13 | 4.37 |

::: why
This was about memorising words, not about persuading anyone, and the 26 people were friends and family of the experimenter. It supports "grouping in levels makes things easier to hold in mind". It does not show that writing in pyramids leads to better conclusions.
:::

## Where it breaks

- **Tidy is not the same as true.** If the fees are in fact ₩20,000 higher, the conclusion is off however neat the groups are. MECE checks **how you divided things**. It doesn't check the notes themselves.
- **An "other" box is close to cheating.** With "other" on the list, nothing is ever missing. But the thing that matters most may be hiding in there. When "other" grows large, open it and divide it again.
- **Life often doesn't come in clean slices.** A nearby station saves time and also taxi money. In that case, decide where it goes: "travel costs are counted under money". What matters is not counting it twice.
- **Don't force three reasons.** If you have one, write one. In her course, Minto has people check that when they say "there are three reasons" there really are three, that they are the right three, and what they learned from them. "There are three reasons" is not something you learned.
- **You think in one direction and speak in the other.** Thinking starts from the notes and climbs. Speaking starts at the top and comes down. If you speak in the order you built it, your listener waits until the end for the conclusion.

::: edge
You can only say "nothing is missing" once you have said **what the whole is**. In the survey, the whole was "people of 10 and over". Hand the form to a seven-year-old and the perfect boxes suddenly have a hole. Before you ask whether something is MECE, write down where the whole ends.
:::

## Compared with

:::: compare
::: col
**Conclusion first**

- Decides: the **order**
- The conclusion, then the reason
- Enough for a single message
- Ask: "Does the first sentence tell them what to do?"
:::
::: col
**Pyramid**

- Decides: **levels and groups**
- Reasons under the conclusion, facts under the reasons
- Needed for a report or talk with several reasons
- Ask: "Do the things below really add up to the sentence above?"
:::
::::

- **GROUP BY in a database** puts every row in exactly one group. That is why the group totals add up to the grand total. Numbers grouped the MECE way can be checked like that.
- **A mind map** spreads out whatever comes to mind. Overlaps and gaps are fine. Use a mind map to collect notes and a pyramid to pass them on.
- **The Toulmin model** digs deep into a single reason. It asks "why does that fact lead to that conclusion?" and "are there exceptions?". A pyramid arranges many reasons side by side.

## Check yourself

::: check
You split your reasons to start exercising into "health", "weight" and "mood". Is that MECE?

No. Most of what is good about losing weight also belongs under health (overlap). What it costs, and whether you have the time, appear nowhere (gap). If the question is "shall I start?", it is sturdier to split into "what I get" and "what it takes" first, and divide each of those again.
:::

::: check
You split a month's spending into "paid by card" and "spent on food", and the sum is larger than what you really spent. What happened?

Meals paid by card went into both boxes and were added twice. A book bought with cash is in neither. Dividing by **one question at a time** fixes it. Use either "how did I pay?" (card, cash, transfer) or "what was it for?" (food, home, everything else), not both.
:::

::: check
Above a group you wrote "transport". What is missing? Fix it, using the moving example.

"Transport" is a title, not a summary. The reader has to ask, "Is that good or bad?" Write what the facts below say together, as a sentence: "I spend less time travelling".
:::

::: check
Without looking: pick something you are trying to decide, write down six thoughts about it, sort them into two or three groups and draw the pyramid. What did you count twice? Which question has nobody answered?

When it's done, read the top sentence again. After filling the gap, is it still the conclusion you started with? If it gained a condition or flipped, the pyramid has done its job.
:::
