---
{
  "title": "Argument: premises and conclusion",
  "summary": "Write down what holds a conclusion up, one premise at a time, and you can see what is missing and what is weak."
}
---
## Why bother?

A friend points across the street.

> That place is good. Look at the line.

You nod. Then you eat there, and the food is bad. What went wrong? The line really was long. Your friend didn't lie.

The mistake sits in the part your friend **didn't say**: "if there is a line, the food is good." Nobody checked it, because nobody said it out loud.

Once you split a remark into a conclusion and its premises, gaps like this become visible. Instead of "I don't know, I'm not convinced", you can say "this premise is wrong". You also learn what you would have to look up.

## Names first

- **Argument**: a set of sentences in which some are offered as reasons for one of them. In everyday English the word can also mean a quarrel. Not here.
- **Conclusion**: the sentence being held up. It often follows "so" or "therefore".
- **Premise**: a sentence that holds the conclusion up. It often comes with "because" or "since".
- **Implicit premise (hidden premise)**: a premise you need to reach the conclusion but that nobody said. An argument with a part left out like this is called an enthymeme.
- **Valid**: if all the premises were true, the conclusion could not be false. Whether they are really true is not asked yet.
- **Sound**: valid, and on top of that all the premises really are true.

Think of a table. The conclusion is the top and the premises are the legs. A hidden premise is a leg behind the tablecloth. "Is it valid?" asks whether the legs are properly attached. "Are the premises true?" asks whether the legs themselves are solid. A good table needs both.

## Where we start

Let's split the friend's remark into sentences. (It is a made-up example.)

| Sentence | What it does |
|---|---|
| That place is good | **Conclusion**: what your friend wants you to believe |
| That place has a long line | **Premise**: what you can both see |
| ? | something nobody has said yet |

We start with the conclusion alone. Then we keep asking "why?" and fill in what is underneath.

## Step by step

The box at the top is the conclusion, the boxes under it are the premises, and an arrow means **holds up**. Watch the bottom row to see how the state of the conclusion changes.

::: sketch
```json
{"kind": "frames", "caption": "Finding the premises of one claim, losing one of them, and building it again", "width": 640, "height": 330, "frames": [{"title": "one remark", "note": "A friend said this. So far it is only a **claim**. There is nothing to check yet.", "add": [{"id": "lc", "type": "text", "x": 14, "y": 49, "label": "claim", "tone": "gray", "size": 16}, {"id": "ls", "type": "text", "x": 14, "y": 285, "label": "state", "tone": "gray", "size": 16}, {"id": "C", "type": "box", "x": 90, "y": 26, "w": 536, "h": 46, "label": "That place is good", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "S", "type": "box", "x": 90, "y": 262, "w": 536, "h": 46, "label": "nothing holds it up", "tone": "gray", "size": 17}]}, {"title": "① Why?", "note": "Ask **why?** and a reason comes out. A sentence that holds up the conclusion like this is a ==premise==.", "add": [{"id": "C", "type": "box", "x": 90, "y": 26, "w": 536, "h": 46, "label": "That place is good", "tone": "ink", "size": 17}, {"id": "w", "type": "text", "x": 216, "y": 109, "label": "Why?", "tone": "red", "size": 18}, {"id": "lp", "type": "text", "x": 14, "y": 169, "label": "because", "tone": "gray", "size": 16}, {"id": "P1", "type": "box", "x": 90, "y": 146, "w": 220, "h": 46, "label": "That place has a long line", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 200, "y": 144, "x2": 200, "y2": 76, "tone": "ink"}, {"id": "S", "type": "box", "x": 90, "y": 262, "w": 536, "h": 46, "label": "it has one premise now", "tone": "gray", "size": 17}], "guess": {"ask": "Does a long line alone make it certain that the food is good?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "② find the gap", "note": "“Long line” says nothing about taste. Something has to lead from the line to the taste, and your friend **left it out**.", "remove": ["w"], "add": [{"id": "P1", "type": "box", "x": 90, "y": 146, "w": 220, "h": 46, "label": "That place has a long line", "tone": "ink", "size": 17}, {"id": "a1", "type": "arrow", "x": 200, "y": 144, "x2": 200, "y2": 112, "tone": "red"}, {"id": "P2", "type": "box", "x": 322, "y": 146, "w": 304, "h": 46, "label": "?", "tone": "red", "size": 17}, {"id": "S", "type": "box", "x": 90, "y": 262, "w": 536, "h": 46, "label": "nothing leads from the line to the taste", "tone": "gray", "size": 17}], "guess": {"ask": "What belongs in the gap?", "choices": ["a line means good food", "long lines are boring", "that place is expensive"], "answer": ["a line means good food"]}}, {"title": "③ write the hidden premise", "note": "Now the gap is filled. This is the **hidden premise**. The two hold the claim up together. If both are true, the claim can't be false.", "add": [{"id": "P2", "type": "box", "x": 322, "y": 146, "w": 304, "h": 46, "label": "Every place with a line is good", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 200, "y": 144, "x2": 200, "y2": 76, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 474, "y": 144, "x2": 474, "y2": 76, "tone": "ink"}, {"id": "C", "type": "box", "x": 90, "y": 26, "w": 536, "h": 46, "label": "That place is good", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "S", "type": "box", "x": 90, "y": 262, "w": 536, "h": 46, "label": "if both are true, the claim must be true", "tone": "blue", "size": 17}], "guess": {"ask": "Next door had a long line and bad food. What falls?", "choices": ["the spoken premise", "the hidden premise", "both"], "answer": ["the hidden premise"]}}, {"title": "④ knock one out", "note": "It said “every”, so **one exception** is enough to make it false. Next door had a line only because everything was half price.", "remove": ["a2"], "add": [{"id": "P2", "type": "box", "x": 322, "y": 146, "w": 304, "h": 46, "label": "Every place with a line is good", "tone": "red", "size": 17}, {"id": "a1", "type": "arrow", "x": 200, "y": 144, "x2": 200, "y2": 112, "tone": "red"}, {"id": "cx", "type": "text", "x": 324, "y": 216, "label": "Next door had a line. It was bad.", "tone": "red", "size": 16}, {"id": "C", "type": "box", "x": 90, "y": 26, "w": 536, "h": 46, "label": "That place is good", "tone": "ink", "size": 17}, {"id": "S", "type": "box", "x": 90, "y": 262, "w": 536, "h": 46, "label": "one premise is gone", "tone": "red", "size": 17}], "guess": {"ask": "What happens to a claim that has lost its support?", "choices": ["it is false", "we don't know yet", "it is still true"], "answer": ["we don't know yet"]}}, {"title": "⑤ and the claim?", "note": "The claim has **not become false**. This argument just can't tell us any more. That place may still be very good.", "add": [{"id": "C", "type": "box", "x": 90, "y": 26, "w": 536, "h": 46, "label": "That place is good", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "S", "type": "box", "x": 90, "y": 262, "w": 536, "h": 46, "label": "not wrong, just not known", "tone": "gray", "size": 17}]}, {"title": "⑥ build it again", "note": "Turn “every” into “often” and one bad place no longer knocks it down. In return, the claim has to drop to ==probably==.", "remove": ["cx"], "add": [{"id": "P2", "type": "box", "x": 322, "y": 146, "w": 304, "h": 46, "label": "Places with a line are often good", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 200, "y": 144, "x2": 200, "y2": 76, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 474, "y": 144, "x2": 474, "y2": 76, "tone": "ink"}, {"id": "C", "type": "box", "x": 90, "y": 26, "w": 536, "h": 46, "label": "That place is probably good", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "S", "type": "box", "x": 90, "y": 262, "w": 536, "h": 46, "label": "weaker, but standing again", "tone": "blue", "size": 17}]}]}
```
:::

When a premise was knocked out, the conclusion did not become "false". It became "not known". And when we made the premise weaker, the conclusion had to become weaker too. A conclusion can say **only as much as its support can carry**.

Now let's ask two things separately: are the premises true, and does the conclusion follow? For this we need sentences everyone knows to be true or false, so whales will help us out, just this once. On the left is the argument being tested, on the right the score. The second column asks about the premises.

::: sketch
```json
{"kind": "frames", "caption": "Three arguments, the same two questions", "width": 640, "height": 306, "frames": [{"title": "argument 1", "note": "Look only at whether it **follows**. Grant the premises, then ask whether the conclusion could still be false.", "add": [{"id": "hp", "type": "text", "x": 14, "y": 22, "label": "premises", "tone": "gray", "size": 16}, {"id": "hc", "type": "text", "x": 14, "y": 152, "label": "conclusion", "tone": "gray", "size": 16}, {"id": "h1", "type": "text", "x": 434, "y": 32, "label": "follows?", "tone": "gray", "size": 16}, {"id": "h2", "type": "text", "x": 536, "y": 32, "label": "true?", "tone": "gray", "size": 16}, {"id": "r0", "type": "text", "x": 328, "y": 72, "label": "argument 1", "tone": "gray", "size": 16}, {"id": "r1", "type": "text", "x": 328, "y": 124, "label": "argument 2", "tone": "gray", "size": 16}, {"id": "r2", "type": "text", "x": 328, "y": 176, "label": "argument 3", "tone": "gray", "size": 16}, {"id": "dv", "type": "line", "x": 314, "y": 16, "x2": 314, "y2": 222, "tone": "gray"}, {"id": "m00", "type": "box", "x": 432, "y": 52, "w": 84, "h": 40, "tone": "mute"}, {"id": "m01", "type": "box", "x": 524, "y": 52, "w": 104, "h": 40, "tone": "mute"}, {"id": "m10", "type": "box", "x": 432, "y": 104, "w": 84, "h": 40, "tone": "mute"}, {"id": "m11", "type": "box", "x": 524, "y": 104, "w": 104, "h": 40, "tone": "mute"}, {"id": "m20", "type": "box", "x": 432, "y": 156, "w": 84, "h": 40, "tone": "mute"}, {"id": "m21", "type": "box", "x": 524, "y": 156, "w": 104, "h": 40, "tone": "mute"}, {"id": "x0", "type": "box", "x": 12, "y": 40, "w": 288, "h": 40, "label": "All fish breathe through gills", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "x1", "type": "box", "x": 12, "y": 92, "w": 288, "h": 40, "label": "Whales are fish", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "x2", "type": "box", "x": 12, "y": 170, "w": 288, "h": 40, "label": "Whales breathe through gills", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "m00", "type": "box", "x": 432, "y": 52, "w": 84, "h": 40, "label": "?", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "m01", "type": "box", "x": 524, "y": 52, "w": 104, "h": 40, "label": "?", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 12, "y": 246, "w": 616, "h": 46, "label": "two separate questions", "tone": "gray", "size": 17}], "guess": {"ask": "Suppose both premises are true. Must the conclusion be true?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "argument 1: a false premise", "note": "Grant the two premises and you can't escape the conclusion, so it is **valid**. But whales are not fish. With a false premise it is not sound.", "add": [{"id": "x0", "type": "box", "x": 12, "y": 40, "w": 288, "h": 40, "label": "All fish breathe through gills", "tone": "ink", "size": 17}, {"id": "x1", "type": "box", "x": 12, "y": 92, "w": 288, "h": 40, "label": "Whales are fish", "tone": "red", "size": 17}, {"id": "x2", "type": "box", "x": 12, "y": 170, "w": 288, "h": 40, "label": "Whales breathe through gills", "tone": "ink", "size": 17}, {"id": "m00", "type": "box", "x": 432, "y": 52, "w": 84, "h": 40, "label": "yes", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "m01", "type": "box", "x": 524, "y": 52, "w": 104, "h": 40, "label": "no", "tone": "red", "size": 17}, {"id": "v", "type": "box", "x": 12, "y": 246, "w": 616, "h": 46, "label": "valid, but not sound", "tone": "red", "size": 17}]}, {"title": "argument 2", "note": "This time all three sentences are true. Does that make it a good argument?", "add": [{"id": "x0", "type": "box", "x": 12, "y": 40, "w": 288, "h": 40, "label": "All mammals are animals", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "x1", "type": "box", "x": 12, "y": 92, "w": 288, "h": 40, "label": "Whales are animals", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "x2", "type": "box", "x": 12, "y": 170, "w": 288, "h": 40, "label": "Whales are mammals", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "m10", "type": "box", "x": 432, "y": 104, "w": 84, "h": 40, "label": "?", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "m11", "type": "box", "x": 524, "y": 104, "w": 104, "h": 40, "label": "?", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 12, "y": 246, "w": 616, "h": 46, "label": "two separate questions", "tone": "gray", "size": 17}], "guess": {"ask": "Suppose both premises are true. Must the conclusion be true?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "argument 2: it doesn't follow", "note": "Put sparrows in place of whales. Both premises stay true, but a sparrow is not a mammal. So the premises can be true while the conclusion is ==false==.", "add": [{"id": "x0", "type": "box", "x": 12, "y": 40, "w": 288, "h": 40, "label": "All mammals are animals", "tone": "ink", "size": 17}, {"id": "x1", "type": "box", "x": 12, "y": 92, "w": 288, "h": 40, "label": "Whales are animals", "tone": "ink", "size": 17}, {"id": "x2", "type": "box", "x": 12, "y": 170, "w": 288, "h": 40, "label": "Whales are mammals", "tone": "ink", "size": 17}, {"id": "m10", "type": "box", "x": 432, "y": 104, "w": 84, "h": 40, "label": "no", "tone": "red", "size": 17}, {"id": "m11", "type": "box", "x": 524, "y": 104, "w": 104, "h": 40, "label": "yes", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 12, "y": 246, "w": 616, "h": 46, "label": "all three are true, and still not valid", "tone": "red", "size": 17}]}, {"title": "argument 3", "note": "The shape is the same as in argument 1. Only the premises are different.", "add": [{"id": "x0", "type": "box", "x": 12, "y": 40, "w": 288, "h": 40, "label": "All mammals have lungs", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "x1", "type": "box", "x": 12, "y": 92, "w": 288, "h": 40, "label": "Whales are mammals", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "x2", "type": "box", "x": 12, "y": 170, "w": 288, "h": 40, "label": "Whales have lungs", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "m20", "type": "box", "x": 432, "y": 156, "w": 84, "h": 40, "label": "?", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "m21", "type": "box", "x": 524, "y": 156, "w": 104, "h": 40, "label": "?", "tone": "yellow", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 12, "y": 246, "w": 616, "h": 46, "label": "two separate questions", "tone": "gray", "size": 17}], "guess": {"ask": "Suppose both premises are true. Must the conclusion be true?", "choices": ["yes", "no"], "answer": ["yes"]}}, {"title": "argument 3: sound", "note": "It follows, and the premises are true. Only then can you **take the conclusion home**.", "add": [{"id": "x0", "type": "box", "x": 12, "y": 40, "w": 288, "h": 40, "label": "All mammals have lungs", "tone": "ink", "size": 17}, {"id": "x1", "type": "box", "x": 12, "y": 92, "w": 288, "h": 40, "label": "Whales are mammals", "tone": "ink", "size": 17}, {"id": "x2", "type": "box", "x": 12, "y": 170, "w": 288, "h": 40, "label": "Whales have lungs", "tone": "ink", "size": 17}, {"id": "m20", "type": "box", "x": 432, "y": 156, "w": 84, "h": 40, "label": "yes", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "m21", "type": "box", "x": 524, "y": 156, "w": 104, "h": 40, "label": "yes", "tone": "blue", "size": 17, "fill": "solid"}, {"id": "v", "type": "box", "x": 12, "y": 246, "w": 616, "h": 46, "label": "valid, and the premises are true: sound!", "tone": "blue", "size": 17}]}]}
```
:::

Argument 1 follows but starts from a false premise. Argument 2 starts from true premises but doesn't follow. Only argument 3 passes both, so only argument 3 is sound. Neither question can stand in for the other.

## Why it works

1. A conclusion is a sentence the listener doesn't believe yet. So you have to start from sentences they can already accept. Those starting points are the premises.
2. If a word turns up in the conclusion that was in none of the premises, some sentence has to connect them. If you spoke only of a line and suddenly there is taste, a sentence joining line and taste is hiding somewhere. That is how you find a hidden premise.
3. The two premises above hold the conclusion up **together**. The line alone doesn't get you there, and neither does the rule alone. So if one goes, the whole support goes.
4. A conclusion that has lost its support goes back to where it started. And where it started was "not known", never "false". It may still be true for some other reason.

The fourth link is easily forgotten. The Internet Encyclopedia of Philosophy says it outright in its article on validity and soundness: "One cannot reject the conclusion of an argument simply by discovering a given argument for that conclusion to be flawed."

::: why
Premises don't always work together. "There is a long line" and "it has good reviews" each hold the conclusion up **on their own**. Lose one and the other remains. The first kind are called linked premises, the second kind convergent premises. How much a conclusion wobbles when one premise falls depends on which kind you have.
:::

## Where it breaks

- **Don't fill the gap with the silliest version.** If you write "every single place with a line is good" into your friend's gap, it is easy to knock over. But your friend may have meant "usually". When something can be read in several ways, take the reading that makes the most sense. This is called the principle of charity.
- **A reason doesn't always make an argument.** "The window is broken. A ball hit it." You can both see that the window is broken. Nobody is trying to convince you of it. You are being told why it happened, and that is an explanation.
- **A true conclusion doesn't make a good argument.** It is true that whales are mammals, but argument 2 above didn't show it.
- **"Valid" is not used the everyday way.** In daily life "a valid point" means a reasonable one. In logic it says only that the conclusion follows without a gap. That is why an argument starting from "whales are fish" can be valid.

::: edge
You can ask "why?" about a premise too, and about the answer after that. Where do you stop? In daily life, you stop at a sentence that **both of you accept**. How far down you go if you doubt even that is the subject of [methodic doubt](/wiki/philosophy/methodic-doubt).
:::

::: assume
This page follows the common view that validity depends on the shape of the sentences. Swapping whales for sparrows relies on it. Some people see it differently. "This table is round, so it isn't square" doesn't follow by its shape alone, yet anyone who knows what the words mean can't escape the conclusion. Some answer that there is a hidden premise, "nothing is both round and square". Others say the meaning is enough.
:::

## Compared with

:::: compare
::: col
**True or false?**

- Said of **one sentence**
- You have to look at the world
- "Whales are fish" is false
- If it fails, drop that sentence
:::
::: col
**Valid or not?**

- Said of **the whole argument**
- You look only at how it connects, not at the world
- "So whales breathe through gills" follows, so it is valid
- If it fails, look for a missing premise
:::
::::

- **Deduction, induction, abduction**: validity is the strongest kind of support. There is also support that only makes a conclusion likely, as in "places with a line are often good". Most everyday arguments are of that kind. See [deduction, induction, abduction](/wiki/philosophy/deduction-induction-abduction).
- **Unknown is not false.** When a database compares something with an empty value (NULL), it answers "unknown", not "false". It is the same reason we don't write "false" next to a conclusion that lost its support.
- **"The P/E is low, so the stock is cheap"**: the hidden premise is that earnings will stay about the same. In a year when earnings were unusually high, the P/E looks low and exactly this premise fails.

::: fold
**If you know JavaScript**

Think of a function, `const area = (w, h) => w * h`. What you pass in are the premises, what comes back is the conclusion, and the function is the way they connect. If the function has no bug and `area(3, 4)` still doesn't match the real area, then you passed in the wrong values. That is an argument that is valid but not sound. First decide which one needs fixing, the function or the input.
:::

## Check yourself

::: check
"It's Monday, so the museum will be closed." What is the hidden premise?

"That museum closes every Monday." Once it is written down, you can see what to look up: not the day of the week, but the museum's closing day.
:::

::: check
"Seoul is in Korea. Busan is in Korea. So Busan is on the coast." All three sentences are true. Is the argument valid?

No. Put Daejeon in the place of Busan. The premises stay true, but Daejeon is not on the coast. If the premises can be true while the conclusion is false, the argument is not valid. The conclusion is true, but not thanks to the premises.
:::

::: check
"Your reason is wrong, so your conclusion is wrong too." Where does this go too far?

If the reason is wrong, all you know is that this argument doesn't hold the conclusion up. The conclusion goes back to "not known", not to "false". To call it false, you need a separate reason for that.
:::

::: check
Without looking: pick something you said today that ended in "we should…" or "…is better". Write down its premises, and then the one you didn't say.

How to find the gap: circle the words that are in the conclusion but in none of the premises. The sentence that connects them to a premise is the hidden one. Then decide whether it says "always" or "usually". That tells you how strongly you may state the conclusion.
:::
