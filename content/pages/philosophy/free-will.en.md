---
{
  "title": "Free will and determinism",
  "summary": "If everything has a cause, what does it mean to say that I chose?"
}
---
## Why bother?

Jiu found a wallet in the street and handed it in at the police station. "Well done," we say, because we think Jiu **chose** to do it.

Then somebody says: "Jiu was raised that way. With that character, in that mood, on that day, Jiu was bound to hand it in. How is that Jiu's choice?"

Push this thought to the end and it gets uncomfortable. If everything has an earlier cause, and that cause has a cause too, is there anything I really chose? If not, what are praise and blame about? The question brings out what we lean on when we say "they chose it".

## Names first

- **Free will**: the power to be in control of what you do. It is often said to be what you need in order to deserve praise or blame. Exactly what kind of power it is lies at the heart of the dispute.
- **Determinism**: the idea that everything is settled by what came before together with the laws of nature. With the same past and the same laws, only one future is possible.
- **Compatibilism**: free will can exist even if determinism is true. The two are compatible.
- **Hard determinism**: determinism is true, and so there is no free will.
- **Libertarianism**: we have free will, and so determinism is false. It shares its name with a political view, but it is a different idea.
- **The principle of alternate possibilities**: you are responsible for something only if you could have done otherwise.

You can compare determinism to a film that has already been shot. You haven't seen the next scene, but there is only one. In this film, though, our worrying and deciding are among the causes that bring the next scene about.

## Where we start

The act stays the same all the way through: **Jiu handed in the wallet.** Only the facts behind it change. (Jiu and the wallet are made up.)

At the start there is no backstory. Fill in the answers now, and look at them again each time a new fact comes out.

| Question | First answer |
|---|---|
| Could Jiu have done otherwise? | Yes. Jiu could simply have kept it |
| Was it for Jiu's own reasons? | Yes. Jiu wanted the owner to have it back |
| So, did Jiu choose it? | Yes |

## Step by step

Add one fact at a time. Watch **which answer flips**, and whether "Jiu chose it" flips with it.

::: sketch
```json
{"kind": "frames", "caption": "One act, one new fact at a time: is it still something they chose?", "width": 640, "height": 308, "frames": [{"title": "an ordinary choice", "note": "Jiu could have kept the wallet, but wanted the owner to have it back and handed it in. All three answers are **yes**.", "add": [{"id": "h", "type": "text", "x": 20, "y": 24, "label": "how the act came about", "tone": "gray", "size": 17}, {"id": "w", "type": "box", "x": 276, "y": 44, "w": 148, "h": 46, "label": "wants to return it", "size": 16, "tone": "ink"}, {"id": "a2", "type": "arrow", "x": 426, "y": 67, "x2": 456, "y2": 67}, {"id": "act", "type": "box", "x": 458, "y": 44, "w": 162, "h": 46, "label": "hands in the wallet", "size": 16}, {"id": "q0", "type": "text", "x": 20, "y": 154, "label": "Could Jiu have done otherwise?", "size": 17, "tone": "ink"}, {"id": "q1", "type": "text", "x": 20, "y": 210, "label": "Was it for Jiu's own reasons?", "size": 17, "tone": "ink"}, {"id": "q2", "type": "text", "x": 20, "y": 266, "label": "So, did Jiu choose it?", "size": 17, "tone": "ink"}, {"id": "v0", "type": "box", "x": 380, "y": 132, "w": 240, "h": 44, "label": "yes", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "v1", "type": "box", "x": 380, "y": 188, "w": 240, "h": 44, "label": "yes", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "v2", "type": "box", "x": 380, "y": 244, "w": 240, "h": 44, "label": "yes", "size": 17, "tone": "blue", "fill": "solid"}]}, {"title": "there was a cause", "note": "Something learned in childhood shaped that wish. Still, ==it is Jiu's own reason==. That there is a cause doesn't flip any answer by itself.", "add": [{"id": "f", "type": "box", "x": 20, "y": 44, "w": 222, "h": 46, "label": "taught to return things", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 244, "y": 67, "x2": 274, "y2": 67}], "guess": {"ask": "If someone threatens Jiu, who hands it in out of fear, what happens to the answer about Jiu's own reasons?", "choices": ["yes", "no"], "answer": ["no"]}}, {"title": "there was a threat", "note": "If Jiu handed it in because someone was frightening, things change. The wish to return it did no work. **Fear produced the act.** We say Jiu had no choice.", "add": [{"id": "f", "type": "box", "x": 20, "y": 44, "w": 222, "h": 46, "label": "threat: hand it in, or else!", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "w", "type": "box", "x": 276, "y": 44, "w": 148, "h": 46, "label": "is afraid", "size": 16, "tone": "red"}, {"id": "v0", "type": "box", "x": 380, "y": 132, "w": 240, "h": 44, "label": "in effect, no", "size": 17, "tone": "red", "fill": "solid"}, {"id": "v1", "type": "box", "x": 380, "y": 188, "w": 240, "h": 44, "label": "no", "size": 17, "tone": "red", "fill": "solid"}, {"id": "v2", "type": "box", "x": 380, "y": 244, "w": 240, "h": 44, "label": "no, it was forced", "size": 17, "tone": "red", "fill": "solid"}], "guess": {"ask": "No threat now, but a device that fires if Jiu decides to keep it. Jiu simply hands it in. How often did it fire?", "choices": ["never", "once"], "answer": ["never"]}}, {"title": "a device that never fires", "note": "If Jiu had been about to keep the wallet, this device would have switched on and made Jiu hand it in. The other road was closed. But Jiu did it unprompted, so it **never switched on**, and no arrow runs from it to the act. Frankfurt says Jiu did choose.", "remove": ["a1"], "add": [{"id": "f", "type": "box", "x": 20, "y": 44, "w": 222, "h": 46, "label": "a device (never on)", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "w", "type": "box", "x": 276, "y": 44, "w": 148, "h": 46, "label": "wants to return it", "size": 16, "tone": "ink"}, {"id": "v0", "type": "box", "x": 380, "y": 132, "w": 240, "h": 44, "label": "no", "size": 17, "tone": "red", "fill": "solid"}, {"id": "v1", "type": "box", "x": 380, "y": 188, "w": 240, "h": 44, "label": "yes", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "v2", "type": "box", "x": 380, "y": 244, "w": 240, "h": 44, "label": "yes, still chosen", "size": 17, "tone": "blue", "fill": "solid"}], "guess": {"ask": "If the far past and the laws of nature settled even Jiu's reasons, how many futures were possible then?", "choices": ["one", "many"], "answer": ["one"]}}, {"title": "causes all the way back", "note": "Now even Jiu's reasons were settled by the far past and the laws of nature. As with the device, there is no other road. Unlike the device, ==this cause runs all the way to the act==. Here philosophers give different answers.", "add": [{"id": "f", "type": "box", "x": 20, "y": 44, "w": 222, "h": 46, "label": "far past + laws of nature", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "a1", "type": "arrow", "x": 244, "y": 67, "x2": 274, "y2": 67}, {"id": "v0", "type": "box", "x": 380, "y": 132, "w": 240, "h": 44, "label": "only one future", "size": 17, "tone": "red", "fill": "solid"}, {"id": "v1", "type": "box", "x": 380, "y": 188, "w": 240, "h": 44, "label": "yes", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "v2", "type": "box", "x": 380, "y": 244, "w": 240, "h": 44, "label": "here opinions part", "size": 17, "tone": "yellow", "fill": "solid"}]}]}
```
:::

The top row shows how the act came about, and the three boxes below are our answers. Yellow marks the fact that has just come out. The threat and the device both left Jiu no other road. Yet "Jiu chose it" fell only with the threat.

At the last step philosophers go different ways, because three claims run into each other.

::: sketch
```json
{"kind": "frames", "caption": "Three claims that can't all be true, and three positions that each drop one", "width": 640, "height": 312, "frames": [{"title": "each one sounds right", "note": "The first sounds like science, the second like common sense, and the third is what we feel every day. One at a time, each is plausible.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 410, "h": 46, "label": "① Earlier causes settle everything", "size": 17, "tone": "ink"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 410, "h": 46, "label": "② If it was settled, it wasn't a free choice", "size": 17, "tone": "ink"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 410, "h": 46, "label": "③ Sometimes we choose freely", "size": 17, "tone": "ink"}], "guess": {"ask": "If the first and second claims are both right, how many of our choices are free?", "choices": ["none", "some"], "answer": ["none"]}}, {"title": "together they clash", "note": "Join the first and the second, and there is **no free choice at all**. That clashes with the third. At least one has to go.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 410, "h": 46, "label": "① Earlier causes settle everything", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 410, "h": 46, "label": "② If it was settled, it wasn't a free choice", "size": 17, "tone": "yellow", "fill": "solid"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 410, "h": 46, "label": "③ Sometimes we choose freely", "size": 17, "tone": "red", "fill": "solid"}, {"id": "j1", "type": "line", "x": 430, "y": 47, "x2": 446, "y2": 47, "tone": "red"}, {"id": "j2", "type": "line", "x": 446, "y": 47, "x2": 446, "y2": 109, "tone": "red"}, {"id": "j3", "type": "line", "x": 430, "y": 109, "x2": 446, "y2": 109, "tone": "red"}, {"id": "w1", "type": "text", "x": 462, "y": 66, "label": "join ① and ②", "tone": "red", "size": 17}, {"id": "w2", "type": "text", "x": 462, "y": 92, "label": "no free choice!", "tone": "red", "size": 17}], "guess": {"ask": "Which claim does hard determinism give up?", "choices": ["the first", "the second", "the third"], "answer": ["the third"]}}, {"title": "hard determinism", "note": "Give up the third claim. The feeling of choosing freely is an illusion. In return, the idea of ==deserved praise and punishment== needs a new explanation.", "remove": ["j1", "j2", "j3", "w1", "w2"], "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 410, "h": 46, "label": "① Earlier causes settle everything", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 410, "h": 46, "label": "② If it was settled, it wasn't a free choice", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 410, "h": 46, "label": "③ Sometimes we choose freely", "size": 17, "tone": "red", "fill": "solid"}, {"id": "g0", "type": "text", "x": 450, "y": 47, "label": "keep", "size": 17, "tone": "blue"}, {"id": "g1", "type": "text", "x": 450, "y": 109, "label": "keep", "size": 17, "tone": "blue"}, {"id": "g2", "type": "text", "x": 450, "y": 171, "label": "give up", "size": 17, "tone": "red"}, {"id": "ct", "type": "text", "x": 20, "y": 226, "label": "what hard determinism has to answer", "tone": "gray", "size": 17}, {"id": "cv", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Then what are praise and punishment based on?", "size": 17, "tone": "yellow", "fill": "solid"}], "guess": {"ask": "Which claim does libertarianism give up to keep freedom?", "choices": ["the first", "the second", "the third"], "answer": ["the first"]}}, {"title": "libertarianism", "note": "Give up the first claim. At least some choices are not settled in advance. In return, you have to show that such a choice ==is not mere luck==.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 410, "h": 46, "label": "① Earlier causes settle everything", "size": 17, "tone": "red", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 410, "h": 46, "label": "② If it was settled, it wasn't a free choice", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 410, "h": 46, "label": "③ Sometimes we choose freely", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "g0", "type": "text", "x": 450, "y": 47, "label": "give up", "size": 17, "tone": "red"}, {"id": "g1", "type": "text", "x": 450, "y": 109, "label": "keep", "size": 17, "tone": "blue"}, {"id": "g2", "type": "text", "x": 450, "y": 171, "label": "keep", "size": 17, "tone": "blue"}, {"id": "ct", "type": "text", "x": 20, "y": 226, "label": "what libertarianism has to answer", "tone": "gray", "size": 17}, {"id": "cv", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "How does an unsettled choice differ from luck?", "size": 17, "tone": "yellow", "fill": "solid"}]}, {"title": "compatibilism", "note": "Give up the second claim. Determinism may be true, and that is fine. Even if it was settled, an act done for your own reasons is a free choice. In return, you need a test for ==which reasons are really yours==.", "add": [{"id": "c0", "type": "box", "x": 20, "y": 24, "w": 410, "h": 46, "label": "① Earlier causes settle everything", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "c1", "type": "box", "x": 20, "y": 86, "w": 410, "h": 46, "label": "② If it was settled, it wasn't a free choice", "size": 17, "tone": "red", "fill": "solid"}, {"id": "c2", "type": "box", "x": 20, "y": 148, "w": 410, "h": 46, "label": "③ Sometimes we choose freely", "size": 17, "tone": "blue", "fill": "solid"}, {"id": "g0", "type": "text", "x": 450, "y": 47, "label": "keep", "size": 17, "tone": "blue"}, {"id": "g1", "type": "text", "x": 450, "y": 109, "label": "give up", "size": 17, "tone": "red"}, {"id": "g2", "type": "text", "x": 450, "y": 171, "label": "keep", "size": 17, "tone": "blue"}, {"id": "ct", "type": "text", "x": 20, "y": 226, "label": "what compatibilism has to answer", "tone": "gray", "size": 17}, {"id": "cv", "type": "box", "x": 20, "y": 246, "w": 600, "h": 46, "label": "Is a mind secretly shaped by others still mine?", "size": 17, "tone": "yellow", "fill": "solid"}]}]}
```
:::

Blue claims are kept and red ones are given up. The box at the bottom is the question that position still has to answer.

## Why it works

Start with **why free will looks threatened**.

1. If determinism is true, the distant past and the laws of nature settle what I do today.
2. I can't change what happened before I was born, and I can't change the laws of nature.
3. If neither is up to me, then what follows from them, my act today, doesn't seem to be up to me either.

This is called the **Consequence Argument**. The three positions answer it differently.

**Hard determinism** accepts it as it stands. In the eighteenth century, Baron d'Holbach compared a person to a swimmer carried along by a current, who believes they are free because they sometimes want to go where the water goes. Few people defend hard determinism in its old form today, since quantum mechanics has made it difficult to insist that everything is settled. But some philosophers hold that we lack free will whether determinism is true or not.

**Libertarianism** says that some choices are not settled by earlier causes alone. Reasons incline me without settling the matter, and in the end it is I who settle it. There is a question back. If the very same past could have led to either choice, isn't the difference **just luck**? Libertarians answer that I am in control in the very act of choosing.

**Compatibilism** says that being settled is one thing and being forced is another. A compatibilist doesn't have to believe in determinism. The claim is only that freedom would survive if it were true. Hobbes and Hume held that you are free if you can do what you want with nothing in your way. Compatibilists today add further conditions. For example, would this person have acted differently if the reasons had been different? Here too there is a question back. Suppose someone had secretly shaped Jiu's mind that way. Jiu would still act for Jiu's own reasons, but is it Jiu's choice? And how is that case different from determinism?

The device in the figure is adapted from a story that Harry Frankfurt told in 1969. In his paper, a man called Black keeps a hidden watch on Jones. If Jones showed signs of deciding otherwise, Black would step in. But Jones does the thing of his own accord, so Black never has to. Frankfurt concludes: **if the fact that you couldn't have done otherwise played no part in bringing about what you did, it can't excuse you.** So, he says, the principle of alternate possibilities is false.

::: why
Put the threat and the device side by side and you can see what "chose" leans on. In both cases the other road was closed. The difference is whether the closed road was **the reason for the act**. The threat was. The device that stayed off was not. If you accept this difference, you stop asking "was there another road?" and start asking "what produced this act?"
:::

Not everyone is convinced. The device goes by a sign of what Jiu is about to decide. If that sign already settles the decision, then we have to ask all over again whether Jiu is responsible. If it doesn't settle it, Jiu still had room to do otherwise. Either way, say the critics, the principle is still standing.

## Where it breaks

- **Determinism is not fatalism.** Fatalism says that the outcome is the same whatever I do. Under determinism, my thinking and deciding are causes of the outcome. If I hadn't thought it over, things would have turned out differently.
- **Settled doesn't mean predictable.** Even if the laws allow only one next step, the calculation may be too complex for anyone to get it right.
- **Adding chance doesn't add freedom.** If dice in Jiu's head had made Jiu hand in the wallet, it wouldn't have been settled in advance, but it would be hard to say that Jiu chose it.
- **Be careful when you hear that science has already answered this.** Whether determinism is true is still open. Quantum mechanics itself has both deterministic and indeterministic readings.

An experiment on the brain often comes up. In 1983, Benjamin Libet's team asked five people to make a movement whenever they felt like it, and compared two moments. One was when an electrical signal in the brain, the **readiness potential**, began to build up. The other was when they felt they wanted to move, which they reported by recalling where a revolving spot had been. For movements that were not planned ahead, the brain signal came first by about 0.35 seconds on average. Libet concluded that the brain can begin to start an act before we are aware of it.

From there to "so there is no free will" is a long way.

- It isn't clear that the early signal is a **decision**. It could be an urge, or the beginning of getting ready.
- In 2012, the neuroscientist Aaron Schurger and his colleagues offered another reading. Suppose that brain activity drifts up and down by itself, and we move when it happens to cross a threshold. If you then average it, lined up on the moment of movement, you get a curve that slowly rises. In that case the start of the signal is not the start of a decision.
- Moving at any moment you like is different from thinking over whether to return a wallet.
- The experiment timed a brain signal against a feeling. It did not test whether determinism is true.

::: assume
The Consequence Argument relies on a rule: whatever follows from things that are not up to me is not up to me either. It looks obvious, but some compatibilists question exactly this rule, or what "can" means in it.
:::

::: edge
Threats come in degrees. Somewhere between "hand it in or you'll regret it" and "I'd be a little disappointed if you didn't", the act stops being forced. Where? Addiction, habit and hunger raise the same question. If responsibility is only ever "yes" or "no", you can't see what lies between.
:::

## Compared with

:::: compare
::: col
**Jiu under threat**

- Other road: closed
- What closed it produced the act
- Not for Jiu's own reasons
- "Jiu had no choice"
:::
::: col
**Jiu with the device that stayed off**

- Other road: closed
- What closed it did nothing
- For Jiu's own reasons
- "Well done"
:::
::::

- **The cart in a physics problem** makes a good comparison. Given its position, its speed and the force on it, one second later is settled. Determinism is the idea that the whole world, people included, is a problem of this kind. The difference is that a cart has no reasons, and compatibilism builds on that difference.
- **Sampling in a language model** is the other extreme. It draws one option according to its probability, so the same question can get different answers. Still, we don't say that the model chose freely because of what the draw came up with. Not being settled is not enough.

## Check yourself

::: check
Without looking: write down the three claims that clash, and say which one each position gives up.

Everything is settled by earlier causes. If it was settled, it wasn't a free choice. Sometimes we choose freely. Libertarianism gives up the first, compatibilism the second, and hard determinism the third.
:::

::: check
What if the device in Frankfurt's story had actually switched on?

Then the device would have produced the act, and it would be hard to say that Jones did it of his own accord. The case would move over to the side of the threat. The story only has force if the device stays off to the end.
:::

::: check
"Libet's experiment proved that there is no free will." Which part was measured, and where does interpretation begin?

What was measured is the order of two moments: when the readiness potential began, and when people said they felt they wanted to move. That the early signal is a decision already made, that such a decision isn't mine, and that every other choice works the same way are all interpretation.
:::

::: check
Think of something you chose recently and write down three causes behind it. Does it feel less like your choice now that you know them?

Ask of each cause: did it push me, or did it become my reason? Causes that push are like the threat, and causes that became your reasons are like Jiu's upbringing. If it still feels like your choice, you can see the appeal of compatibilism. If something still bothers you, it is probably the Consequence Argument.
:::
