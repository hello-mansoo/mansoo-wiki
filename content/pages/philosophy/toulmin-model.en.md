---
{
  "title": "The Toulmin model: an argument with room for objections",
  "summary": "Six boxes that hold the rule between a fact and a claim, and also the cases where that rule does not hold."
}
---
## Why bother?

One morning in the kitchen, you hear this.

> "This milk has to go." "Why?" "It was on the table all night." "So?" "…So it has to go."

The speaker thinks a reason was given. The listener thinks none was. Both are right. The fact was stated, but **why that fact is a reason to throw the milk away** was left out.

On the page about [arguments](/wiki/philosophy/argument-structure), every supporting sentence was called a premise. For testing an argument, that is enough. But if you want to build a claim yourself, and make it survive objections, you need to know **what job each premise does**. One is a fact, one is a rule, one is the reason the rule can be trusted. And there has to be a place to write "except when".

In 1958 the British philosopher Stephen Toulmin drew these places as six parts in *The Uses of Argument*.

## Names first

The easiest way to remember them is by the questions the other person asks.

| Name | The other person's question | What it does |
|---|---|---|
| **Claim** | "So what are you saying?" | What you want people to accept |
| **Grounds** | "What are you going on?" | Facts anyone can check. Toulmin called them data |
| **Warrant** | "Why is that a reason?" | The rule that lets you go from the grounds to the claim |
| **Backing** | "Where does that rule come from?" | Why the rule can be trusted |
| **Rebuttal** | "Are there cases where it doesn't hold?" | The conditions under which the rule doesn't apply |
| **Qualifier** | "How sure are you?" | A word that sets the strength: probably, as a rule, certainly |

The name "rebuttal" is easy to misread. Here it isn't what an opponent fires back at you. It is **a condition: "in this case the claim would not stand"**. You write it down yourself.

Think of the warrant as a bridge. Toulmin himself wrote that warrants act as bridges. The grounds are on this side of the river, the claim is on the other. The backing is the pillars, and the rebuttal is the sign that says "do not cross during a flood".

## Where we start

At first there is only a claim. (It is a made-up example.)

| Part | At the start |
|---|---|
| Claim | Throw this milk away |
| The other five | Empty |

You don't fill the five in at once. You fill **one part each time a question comes**.

## Step by step

At the bottom is the other person's question. Read it, and try to think which part will appear next.

::: sketch
```json
{"kind": "frames", "caption": "One question, one new part, until the claim about the milk survives an objection", "width": 640, "height": 352, "frames": [{"title": "① claim", "note": "Someone says this in the morning, looking at the milk on the table. So far it is only a claim, so a **question** comes back.", "add": [{"id": "lC", "type": "text", "x": 412, "y": 24, "label": "claim", "tone": "gray", "size": 16}, {"id": "C", "type": "box", "x": 410, "y": 40, "w": 216, "h": 44, "label": "Throw this milk away", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "lA", "type": "text", "x": 14, "y": 317, "label": "question", "tone": "gray", "size": 16}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "“What are you going on?”", "tone": "gray", "size": 16, "fill": "solid"}]}, {"title": "② grounds", "note": "Now there is a **fact** you can see. How you get from the fact to the claim hasn't been said yet.", "add": [{"id": "C", "type": "box", "x": 410, "y": 40, "w": 216, "h": 44, "label": "Throw this milk away", "tone": "ink", "size": 16}, {"id": "lD", "type": "text", "x": 16, "y": 24, "label": "grounds", "tone": "gray", "size": 16}, {"id": "D", "type": "box", "x": 14, "y": 40, "w": 216, "h": 44, "label": "It was out all night", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "go", "type": "arrow", "x": 233, "y": 62, "x2": 407, "y2": 62, "tone": "ink"}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "“Why is that a reason to throw it away?”", "tone": "gray", "size": 16, "fill": "solid"}]}, {"title": "③ warrant", "note": "This is the **rule** that lets you go from the fact to the claim. It holds up the arrow from below.", "add": [{"id": "D", "type": "box", "x": 14, "y": 40, "w": 216, "h": 44, "label": "It was out all night", "tone": "ink", "size": 16}, {"id": "lW", "type": "text", "x": 16, "y": 118, "label": "warrant", "tone": "gray", "size": 16}, {"id": "W", "type": "box", "x": 14, "y": 134, "w": 336, "h": 44, "label": "Chilled food left out 4 hours must go", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "up", "type": "line", "x": 257, "y": 132, "x2": 257, "y2": 65, "tone": "ink"}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "“Where does that rule come from?”", "tone": "gray", "size": 16, "fill": "solid"}]}, {"title": "④ backing", "note": "This is why the rule can be trusted. The grounds are about this milk. The backing is about the **rule**.", "add": [{"id": "W", "type": "box", "x": 14, "y": 134, "w": 336, "h": 44, "label": "Chilled food left out 4 hours must go", "tone": "ink", "size": 16}, {"id": "lB", "type": "text", "x": 16, "y": 203, "label": "backing", "tone": "gray", "size": 16}, {"id": "B", "type": "box", "x": 14, "y": 218, "w": 336, "h": 44, "label": "Germs multiply fast outside the fridge", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "bk", "type": "line", "x": 257, "y": 216, "x2": 257, "y2": 180, "tone": "ink"}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "“But shops keep UHT milk on open shelves.”", "tone": "gray", "size": 16, "fill": "solid"}], "guess": {"ask": "Someone says: “But shops keep UHT milk on open shelves.” What happens to the argument now?", "choices": ["it holds as it is", "the rule wobbles", "the grounds are false"], "answer": ["the rule wobbles"]}}, {"title": "⑤ an objection arrives", "note": "UHT milk can stay out as long as it is unopened. The rule doesn't **always** hold, so the claim wobbles too.", "add": [{"id": "B", "type": "box", "x": 14, "y": 218, "w": 336, "h": 44, "label": "Germs multiply fast outside the fridge", "tone": "ink", "size": 16}, {"id": "W", "type": "box", "x": 14, "y": 134, "w": 336, "h": 44, "label": "Chilled food left out 4 hours must go", "tone": "red", "size": 16}, {"id": "C", "type": "box", "x": 410, "y": 40, "w": 216, "h": 44, "label": "Throw this milk away", "tone": "red", "size": 16}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "“So is the rule wrong?”", "tone": "gray", "size": 16, "fill": "solid"}], "guess": {"ask": "What could you write down to save the rule instead of dropping it?", "choices": ["when it doesn't hold", "the same fact again", "stronger words"], "answer": ["when it doesn't hold"]}}, {"title": "⑥ write the exception down", "note": "The rule isn't thrown out. You **write down** when it doesn't hold, and it stands again. But we don't know yet whether this milk is an exception.", "add": [{"id": "W", "type": "box", "x": 14, "y": 134, "w": 336, "h": 44, "label": "Chilled food left out 4 hours must go", "tone": "ink", "size": 16}, {"id": "C", "type": "box", "x": 410, "y": 40, "w": 216, "h": 44, "label": "Throw this milk away", "tone": "ink", "size": 16}, {"id": "lR", "type": "text", "x": 374, "y": 118, "label": "rebuttal (exception)", "tone": "gray", "size": 16}, {"id": "R", "type": "box", "x": 372, "y": 134, "w": 254, "h": 44, "label": "Not for unopened UHT milk", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "ex", "type": "line", "x": 580, "y": 132, "x2": 580, "y2": 86, "tone": "ink"}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "“So must this milk go, for certain?”", "tone": "gray", "size": 16, "fill": "solid"}], "guess": {"ask": "We don't know yet if this milk is an exception. How should the claim change?", "choices": ["it must go", "it should probably go", "it must be kept"], "answer": ["it should probably go"]}}, {"title": "⑦ turn the strength down", "note": "It might be an exception, so you add ==probably==. The word isn't there to sound modest. It is the mark left by the box at the lower right.", "add": [{"id": "R", "type": "box", "x": 372, "y": 134, "w": 254, "h": 44, "label": "Not for unopened UHT milk", "tone": "ink", "size": 16}, {"id": "lQ", "type": "text", "x": 286, "y": 24, "label": "qualifier", "tone": "gray", "size": 16}, {"id": "Q", "type": "box", "x": 284, "y": 44, "w": 88, "h": 36, "label": "probably", "tone": "yellow", "size": 16, "fill": "solid"}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "“What kind of milk is this?”", "tone": "gray", "size": 16, "fill": "solid"}]}, {"title": "⑧ after checking", "note": "You checked, and it is no exception. The claim stands. It didn't dodge the objection but **made room for it**.", "add": [{"id": "Q", "type": "box", "x": 284, "y": 44, "w": 88, "h": 36, "label": "probably", "tone": "ink", "size": 16, "fill": "solid"}, {"id": "R", "type": "box", "x": 372, "y": 134, "w": 254, "h": 44, "label": "Not for unopened UHT milk", "tone": "gray", "size": 16}, {"id": "C", "type": "box", "x": 410, "y": 40, "w": 216, "h": 44, "label": "Throw this milk away", "tone": "blue", "size": 16, "fill": "solid"}, {"id": "lA", "type": "text", "x": 14, "y": 317, "label": "check", "tone": "gray", "size": 16}, {"id": "A", "type": "box", "x": 90, "y": 294, "w": 536, "h": 44, "label": "Fresh milk, opened yesterday. No exception.", "tone": "yellow", "size": 16, "fill": "solid"}]}]}
```
:::

Step ⑤ was the turning point. People usually take one of two roads here. They insist ("it goes anyway!"), or they throw out the rule altogether ("fine, let's drink it"). Toulmin's way is a third one. Keep the rule and **write down when it doesn't hold**.

The rule in the example is borrowed from real advice. Hong Kong's Centre for Food Safety says that prepared food kept between 4 and 60 degrees Celsius for four hours or more must be thrown away, because bacteria grow quickly at those temperatures. It also says that UHT milk (heated so strongly that almost no microorganisms survive) can be kept at room temperature until it is opened, and belongs in the fridge at 4 degrees or below afterwards.

## Why it works

1. Facts alone don't give you a claim. "It was out all night" could lead to "throw it away" or to "drink it anyway". Which way it goes is decided by a **rule**.
2. You argue about grounds and about warrants in different ways. "It was out all night" can be settled by looking. "After four hours it goes" can't be learned from this milk, however long you stare at it. Keep the two apart, and you see at once **what you are disagreeing about**.
3. Everyday rules nearly always have exceptions. If you don't write them down, a single exception brings the whole claim down. If you do, only a small question is left: "is this one of those cases?"
4. As long as an exception is still open, you can't say "certainly". That is why the qualifier and the rebuttal are **a pair**. Each time you check and cross out an exception, you may turn the strength up.

::: why
Toulmin's model was **the court of law**, rather than a proof in mathematics. In court, people argue separately about the facts (what happened), the law (which rule applies) and the exceptions (is there something that excuses it). His own example has that shape. Harry was born in Bermuda. A man born in Bermuda will generally be a British subject, on account of the relevant laws. So, presumably, Harry is a British subject, unless both his parents were aliens or he has become a naturalized American citizen.
:::

::: assume
The picture stands only as long as the other person **accepts the warrant**. If they say "I don't buy that rule", you need backing. If they doubt the backing as well, you need something below that, and this could go on without end. Real conversations stop where both sides nod. Whether that place is truly solid is something the model doesn't tell you.
:::

## Where it breaks

- **You don't always have to say all six.** Toulmin noted that we state our data openly and mostly leave the warrant unspoken. If you recite rules that everybody knows, people get tired. Bring out only the parts that are likely to be asked about.
- **Grounds and warrant don't always separate cleanly.** The same sentence can be a fact in one place and a rule in another. Toulmin admitted this. If you are unsure, ask: "Is this about one case only, or does it hold for many?"
- **Too many exceptions and the claim is gone.** "Depending on the circumstances, it might perhaps be better to throw it away" says almost nothing. Write down only exceptions that could really happen, and if you can check one, check it and cross it out.
- **Backing looks different from field to field.** Toulmin set three rules side by side. "A whale is a mammal" rests on a classification, "a Bermudan is a Briton" on the law, and "a Saudi Arabian is a Muslim" on what surveys have found. The sentences look alike, but you test them in different ways.

::: edge
"Couldn't we just call all of them premises?" This is the most common objection. Put the warrant among the premises, spell out every exception, and you can rewrite the whole thing as an ordinary deduction. When the book came out, reviews were mixed. The answer from Toulmin's side goes like this. You can rewrite it, but then sentences that do different jobs look the same, and the point of disagreement is hidden again. "He was born in Bermuda" and "his parents were not aliens" are both facts about his nationality. But the first **sets up** a presumption, and the second **removes** an exception. Which way is better depends on what you are doing. If you only want to check the form, premises and conclusion are enough.
:::

## Compared with

:::: compare
::: col
**Premises and conclusion**

- Two kinds of part
- Asks: if the premises are true, does the conclusion follow?
- An exception means that a premise is false
- Good for: a quick test of someone else's argument
:::
::: col
**The Toulmin model**

- Six kinds of part
- Asks: what is missing, and when does it not hold?
- Exceptions are written down beforehand
- Good for: building your own claim, or finding what the dispute is about
:::
::::

- **The pyramid** sorts many reasons side by side, and the Toulmin model digs into one of them. Use the [pyramid](/wiki/philosophy/pyramid-mece) for the outline of a report, and Toulmin for the one reason most likely to be attacked.
- **Taking money out of a pension early** has the same shape. There is a rule (withdraw before you meet the pension conditions and you pay other income tax), the Income Tax Act backs it, and unavoidable reasons such as a natural disaster or long medical care are listed as exceptions. Read [early withdrawal](/wiki/pension/early-withdrawal) and try to say which sentence belongs in which part.

## Check yourself

::: check
"The sky has gone black. Take an umbrella." What are the grounds and the claim, and which warrant was left unsaid?

The grounds are "the sky has gone black" and the claim is "take an umbrella". The warrant is something like "when the sky goes black it is likely to rain, and in rain you need an umbrella". Both people know this rule, so nobody said it.
:::

::: check
Say the umbrella sentence again with one rebuttal (exception) and a qualifier.

For example: "The sky has gone black, so you'll probably need an umbrella, unless you are staying underground the whole way." The exception is why "probably" is there. Ask whether they are staying underground, and if not, you can drop it.
:::

::: check
Someone says: "That milk wasn't out all night. I took it out this morning." Which part did they touch? What if they say "the four-hour rule is too strict"?

The first touches the grounds, the second the warrant. You answer them differently. If the grounds are in dispute, find out when the milk was taken out. If the warrant is, bring out the backing. When the grounds are false, explaining the rule well won't help.
:::

::: check
Without looking: pick something you want to convince someone of, and fill in the six parts. Which was the hardest?

Many people get stuck at the warrant or the rebuttal. If you can't write the warrant, the other person will ask "so?". If no rebuttal comes to mind, play the opponent and ask "when is that not so?" three times.
:::
