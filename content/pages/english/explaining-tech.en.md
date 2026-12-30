---
{
  "title": "Explaining technical things",
  "summary": "One line, a comparison, the impact and the next step: how to explain tech to people who do not build it"
}
---
## Why bother?

For two hours yesterday, customers saw an old price. Dana from sales asks, "What happened?" The developer answers precisely: *We had a cache invalidation issue after the deploy, so stale data was served from Redis.*

Nothing in that is wrong, and still Dana has no words for the customers. This is not a problem of English. It would fail in any language. What is missing is not harder vocabulary but **an order built around the listener's question**.

## Names first

- **in plain English**: without technical words. It is not about which language you speak.
- **analogy**: a comparison with something familiar (비유). It opens with "Think of it as …"
- **jargon**: words that only people in a field understand.
- **impact**: who noticed, what they saw, and for how long.
- **workaround**: a way to get by until the real fix.
- **under the hood**: below the cover of a car, so the part you do not see.

## Where we start

Before speaking, write down the listener's question. The same event raises different ones.

| Listener | Wants to know | Say first |
|---|---|---|
| Dana from sales | What do I tell customers? | What happened, and that it is over |
| The team lead | Will it happen again? | The cause, and how to prevent it |
| A fellow developer | Where was the fix? | The cache, and the order of the deploy |

Today it is the first row, Dana. This is how Jun, a made-up developer, began.

> We had a cache invalidation issue after the deploy, so stale data was served.

## Step by step

Jun explains the same event again. With each line, watch what Dana becomes able to do.

::: sketch
```json
{"kind": "frames", "caption": "Jun tries again: what Dana can do after each line", "width": 480, "height": 244, "frames": [{"title": "in short", "note": "Open with **the short version**. That it is over comes first.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "one line", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "picture", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "impact", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "next", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "The short version: some people", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "saw an old price. It's fixed.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What Dana can do now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Relax a little, and keep listening.", "tone": "ink", "size": 17}], "guess": {"ask": "Dana does not write code. How can Jun open the explanation?", "choices": ["Think of it as ...", "Obviously, Redis ...", "It's a bug."], "answer": ["Think of it as ..."]}}, {"title": "opening a picture", "note": "**Think of …** is the frame for a comparison.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "one line", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "picture", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "impact", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "next", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Think of a sticky note", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "with the price on it.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What Dana can do now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "See a picture.", "tone": "ink", "size": 17}]}, {"title": "the cause", "note": "That was **the cause**, without the word \"cache\".", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "one line", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "picture", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "impact", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "next", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "We changed the price,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "but not the sticky note.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What Dana can do now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Tell someone else why it happened.", "tone": "ink", "size": 17}], "guess": {"ask": "The cause is clear. What does Dana want to know next?", "choices": ["who, and how long", "which server", "whose mistake"], "answer": ["who, and how long"]}}, {"title": "who, how long", "note": "**About** makes a round number honest.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "one line", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "picture", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "impact", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "next", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It lasted about two hours.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "About 200 people saw it.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What Dana can do now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Judge how big it is.", "tone": "ink", "size": 17}]}, {"title": "what to do next", "note": "To **honor** a price is to keep it. Dana now has something to say.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "one line", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "picture", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "impact", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "next", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "We'll honor the lower price.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "You can tell customers that.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What Dana can do now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Call the customers right away.", "tone": "ink", "size": 17}], "guess": {"ask": "Jun is done. How should Jun check?", "choices": ["Do you understand?", "Does that make sense?", "It's easy, right?"], "answer": ["Does that make sense?"]}}, {"title": "choosing the depth", "note": "The question puts the responsibility on **Jun**, not on Dana.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "one line", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "picture", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "impact", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "next", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Does that make sense?", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Want the details?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What Dana can do now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“That's enough, thanks!”", "tone": "ink", "size": 17}]}]}
```
:::

The word *cache* never came up, and Dana can still call the customers. **One line → comparison → impact → next step.** Anyone curious about how it works will ask after that.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **basically** (쉽게 말하면) | **BAY**-si-klee [ˈbeɪsɪkli] | It's basically a list. |
| **analogy** (비유) | uh-**NAL**-uh-jee [əˈnælədʒi] | Let me use an analogy. |
| **technical** (기술적인) | **TEK**-ni-kuhl [ˈtɛknɪkəl] | It's a technical problem. |
| **issue** (문제) | **ISH**-oo [ˈɪʃu] | We found the issue. |
| **temporary** (임시의) | **TEM**-puh-rair-ee [ˈtɛmpəˌrɛri] | It's a temporary fix. |
| **affect** (영향을 주다) | uh-**FEKT** [əˈfɛkt] | Who does it affect? |
| **workaround** (임시 방법) | **WUR**-kuh-rownd | Is there a workaround? |
| **think of it as** (…라고 생각해요) | **THING**-kuh-vi-daz | Think of it as a notepad. |

## Lines to choose from

### Making it simple

| You want to say | Say this | How it feels |
|---|---|---|
| In short (짧게 말하면요) | The short version is … | Goes first |
| Picture this (…라고 생각하시면 돼요) | Think of it as a notepad on your desk. | The frame for a comparison |
| Like, but not quite (비슷한데요, 다만) | It's like a library, except it's much faster. | *Except* gives the difference, too |
| Simply (쉽게 말하면요) | In plain English, … / Basically, … | The second turns into a habit if you overuse it |
| Inside (속을 들여다보면요) | Under the hood, it … | Only when they want more |

### Problems and impact

| You want to say | Say this | How it feels |
|---|---|---|
| It stopped (서비스가 멈췄어요) | The site was down for about an hour. | *Down* means not working |
| How many (고객 200명쯤이 겪었어요) | It affected about 200 customers. | A number calms people |
| Nothing lost (데이터는 잃지 않았어요) | No data was lost. | Takes away the biggest worry first |
| Not known yet (원인을 찾고 있어요) | We're still looking into it. | If you do not know, say so |
| Done (고쳤어요) | It's fixed. / The fix is live. | The second means it has reached users |
| For the moment (당분간은 이렇게 하세요) | For now, the workaround is to refresh the page. | Gives them something to do |

### Choices, and checking

| You want to say | Say this | How it feels |
|---|---|---|
| Faster but pricier (빠른 대신 비싸요) | It's faster, but it costs more. That's the trade-off. | A *trade-off* gives one thing up for another |
| Roughly (대충 2주쯤이요) | Ballpark, two weeks. | A rough figure, not a promise |
| Clear? (이해되셨을까요?) | Does that make sense? | Puts the responsibility on the speaker |
| More? (더 자세히 말할까요?) | Do you want the details, or is that enough? | They choose the depth |

## Why it works

1. **People who know forget what not knowing is like.** This is called the *curse of knowledge*. In an experiment at Stanford in 1990, people tapped the rhythm of songs on a table. They expected listeners to name half of them. Out of 120 songs, listeners got 3. The melody was only in the tapper's head, and jargon works in the same way.
2. **A comparison borrows a picture people already have.** A cache is new. A notepad on a desk is not.
3. **People can act only on the impact.** Dana does not need the mechanism. Dana needs a sentence for the customers.
4. **The listener picks the depth.** Tell everything at once, and the important part is buried. Be brief, then ask, and it goes exactly as deep as needed.

## How people really do it

- **They put the listener in the scene.** "So, imagine you wrote a price on a sticky note, and then the price changed." The explanation becomes a picture.
- **"Stop me if you know this."** It lets you start from the simple part without talking down to anyone.
- **They round numbers.** "About an hour", "roughly 200 people". The exact figures can follow in writing.

## Where it breaks

- **Never "Let me dumb it down for you".** It says that the listener is the problem. "Let me put it another way" does the same job.
- **Drop *It's easy* and *Obviously*.** Whoever did not follow will stop asking.
- **Do not stop at *It's a bug*.** To someone outside the team that is no information. Say what did not work: "The price didn't update."
- **Watch out for dates you have not promised.** Even "Ballpark, two weeks" becomes a date in the listener's head. Add "I'll confirm by Thursday".

::: edge
Every comparison breaks somewhere. A person rewrites a notepad, but a cache may throw its copy away by itself after a set time. When people start to make decisions from the comparison, stop them. "The notepad picture stops working here. What actually happens is …" A comparison opens the door, and that is all it is for.
:::

## Compared with

:::: compare
::: col
**To a developer**

- "We forgot to invalidate the cache after the deploy."
- The cause and the fix come first
- Technical words are quicker
- Their question: "How did we miss it?"
:::
::: col
**To anyone else**

- "Some customers saw an old price for two hours. It's fixed."
- The impact and the present state come first
- Technical words turn into comparisons
- Their question: "What do I tell customers?"
:::
::::

Neither is the smarter explanation. To a developer, a version with no technical words is actually vague.

## Check yourself

::: check
Say *The API is returning 500s* again for the sales team.

The app can't load orders right now. We're working on it, and I'll update you in 30 minutes. A 500 means that the server could not handle the request. The listener needs to know what does not work.
:::

::: check
No data is gone, and about 50 customers noticed (데이터는 잃지 않았고, 고객 50명쯤이 영향을 받았어요).

No data was lost. It affected about 50 customers. The biggest worry goes first.
:::

::: check
You have finished explaining. How do you check that it was clear?

Does that make sense? Or: Do you want the details, or is that enough? *Do you understand?* sounds like a test.
:::

::: check
Without looking: explain something you work on to a friend who does not build software, in four lines. One line, a comparison, the impact, what is next.

Then ask back: How would you explain it to someone else? If their version has no jargon in it and is still right, you explained it well.
:::
