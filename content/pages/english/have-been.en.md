---
{
  "title": "Have been, has been, had been",
  "summary": "Look at what comes after been: been to Busan, been sick, been waiting, been fixed. The word before it says up to when"
}
---
## Why bother?

*I've been, has been, had been.* They look familiar, and yet they seem to mean something new each time: having visited a place, being sick, having been repaired (가 봤어요, 아파요, 고쳐졌어요).

*Been* does not have four meanings. What changes is **what comes after it**. The word in front, *have, has* or *had*, only tells you up to when. Look at the front and the back separately, and it comes apart in your hands.

## Names first

- **been**: the **third form** of *be*. Be, was/were, been.
- **have been / has been**: **up to now**. *Has* goes with he, she, it.
- **had been**: **up to that moment** in the past.
- **will have been**: up to a moment ahead.
- **passive** (수동태): *be* + the third form, for when what was done matters more than who did it.

## Step by step

::: sketch
```json
{"kind": "frames", "caption": "What comes after been?", "width": 480, "height": 250, "frames": [{"title": "been to: there and back", "note": "You went and **came back**. Now you are here.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 300, "y": 54, "x2": 300, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 285, "y": 44, "label": "now", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "past", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "future", "tone": "gray", "size": 15}, {"id": "b1", "type": "line", "x": 110, "y": 104, "x2": 180, "y2": 104, "tone": "red", "width": 6}, {"id": "o2", "type": "text", "x": 124.45, "y": 88, "label": "Busan", "tone": "red", "size": 15}, {"id": "d3", "type": "circle", "x": 300, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "o4", "type": "text", "x": 318.225, "y": 108, "label": "at home", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been to", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've been to Busan.", "tone": "blue", "size": 20}], "guess": {"ask": "Sora is there now, not here. Sora has ___ to Busan.", "choices": ["been", "gone", "went"], "answer": ["gone"]}}, {"title": "gone to: still away", "note": "The line runs past now. Sora is **still there**.", "remove": ["b1", "o2", "d3", "o4"], "add": [{"id": "b5", "type": "line", "x": 230, "y": 104, "x2": 350, "y2": 104, "tone": "red", "width": 6}, {"id": "o6", "type": "text", "x": 241.45, "y": 88, "label": "Busan", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "gone to", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "Sora has gone to Busan.", "tone": "blue", "size": 20}], "guess": {"ask": "From Monday to now. I've ___ sick since Monday.", "choices": ["been", "was", "being"], "answer": ["been"]}}, {"title": "been + a state: all this time", "note": "The state began on Monday and **still** holds.", "remove": ["b5", "o6"], "add": [{"id": "b7", "type": "line", "x": 110, "y": 104, "x2": 300, "y2": 104, "tone": "red", "width": 6}, {"id": "t8", "type": "line", "x": 110, "y": 94, "x2": 110, "y2": 114, "tone": "red"}, {"id": "u9", "type": "text", "x": 85.475, "y": 154, "label": "Monday", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been sick", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've been sick since Monday.", "tone": "blue", "size": 20}], "guess": {"ask": "You are still in line. I've been ___ for two hours.", "choices": ["wait", "waited", "waiting"], "answer": ["waiting"]}}, {"title": "been + -ing: doing it all this time", "note": "For something you **do**, use -ing.", "remove": ["b7", "t8", "u9"], "add": [{"id": "b10", "type": "line", "x": 190, "y": 104, "x2": 300, "y2": 104, "tone": "red", "width": 6}, {"id": "t11", "type": "line", "x": 190, "y": 94, "x2": 190, "y2": 114, "tone": "red"}, {"id": "o12", "type": "text", "x": 210.275, "y": 88, "label": "two hours", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been waiting", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I've been waiting for two hours.", "tone": "blue", "size": 20}], "guess": {"ask": "Someone did it; who does not matter. It's been ___.", "choices": ["fixing", "fixed", "fix"], "answer": ["fixed"]}}, {"title": "been + third form: it was done to it", "note": "The door **had it done**. So it works now.", "remove": ["b10", "t11", "o12"], "add": [{"id": "d13", "type": "circle", "x": 180, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u14", "type": "text", "x": 122.62499999999999, "y": 154, "label": "someone fixed it", "tone": "ink", "size": 15}, {"id": "a15", "type": "arrow", "x": 192, "y": 104, "x2": 294, "y2": 104, "tone": "red"}, {"id": "o16", "type": "text", "x": 210.975, "y": 88, "label": "it works", "tone": "red", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "been fixed", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "The door has been fixed.", "tone": "blue", "size": 20}], "guess": {"ask": "Up to that visit last week. I ___ sick for three days.", "choices": ["have been", "had been", "will be"], "answer": ["had been"]}}, {"title": "had been: up to then", "note": "The whole picture moves back to **a past moment**. Have becomes had.", "remove": ["d13", "u14", "a15", "o16"], "add": [{"id": "b17", "type": "line", "x": 90, "y": 104, "x2": 210, "y2": 104, "tone": "red", "width": 6}, {"id": "t18", "type": "line", "x": 90, "y": 94, "x2": 90, "y2": 114, "tone": "red"}, {"id": "f19", "type": "line", "x": 210, "y": 74, "x2": 210, "y2": 126, "tone": "blue", "dash": true}, {"id": "o20", "type": "text", "x": 101.975, "y": 88, "label": "three days", "tone": "red", "size": 15}, {"id": "u21", "type": "text", "x": 179.4, "y": 154, "label": "the visit", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "had been sick", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I had been sick for three days.", "tone": "blue", "size": 20}]}]}
```
:::

Read **up to when** from the front and **what** from the back. *Have been* + *sick* is "up to now" + "in the state of being sick".

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **been** (be의 셋째 꼴) | **BIN** [bɪn] | It's been a while. |
| **waiting** (기다리는) | **WAY**-ding [ˈweɪtɪŋ] | I've been waiting for you. |
| **married** (결혼한 상태인) | **MAIR**-eed [ˈmɛrid] | They've been married for a year. |
| **canceled** (취소된) | **KAN**-suhld [ˈkænsəld] | The class has been canceled. |
| **delayed** (늦어진) | di-**LAYD** [dɪˈleɪd] | My flight has been delayed. |
| **gone** (go의 셋째 꼴) | **GAWN** [ɡɔn] | Where has everyone gone? |
| **I've been** (나는 지금까지 …) | yv-**BIN** | I've been busy. |
| **how long** (얼마 동안) | how-**LAWNG** | How long have you been here? |

## Lines to choose from

### Look behind *been*

| After *been* | In Korean | Example |
|---|---|---|
| **to + a place** | (가 봤어요, 다녀왔어요) | I've been to Paris twice. |
| **a state** (sick, busy, here) | (쭉 …해요) | I've been busy lately. |
| **-ing** | (…째 하고 있어요) | It's been raining all day. |
| **the third form** | (…되었어요) | The flight has been canceled. |

### Look in front: was, has been, had been, will be

| You want to say | Say this | And now? |
|---|---|---|
| Sick yesterday (어제 아팠어요) | I **was** sick yesterday. | Better |
| Since Monday (월요일부터 아파요) | I'**ve been** sick since Monday. | Still sick |
| Three days by then (그때 사흘째 아팠어요) | I **had been** sick for three days. | An old story |
| Fine tomorrow (내일이면 괜찮을 거예요) | I'**ll be** fine tomorrow. | Still ahead |

### The *been* you meet every day

| You want to say | Say this | Where you hear it |
|---|---|---|
| How are things? (어떻게 지냈어요?) | How have you been? | After some time apart |
| Long time (오랜만이에요) | It's been a while. | You may add *since …* |
| Where were you? (어디 갔다 왔어요?) | Where have you been? | Worry or a scolding, by tone |
| First visit? (여기 와 본 적 있어요?) | Have you been here before? | Shops ask it a lot |
| Waiting long? (얼마나 기다렸어요?) | How long have you been waiting? | To someone still waiting |
| Two years of English (공부한 지 2년 됐어요) | I've been studying English for two years. | You still do |
| Ten years married (결혼한 지 10년 됐어요) | We've been married for ten years. | *Married* is a state |
| Red eyes (울었어요?) | Have you been crying? | The traces are visible now |
| A tiring day (긴 하루였어요) | It's been a long day. | While the day is still going |

### Done to it: emails and notices

| You want to say | Say this | With a time |
|---|---|---|
| Canceled (취소됐어요) | The meeting has been canceled. | It was canceled this morning. |
| Shipped (발송됐어요) | Your order has been shipped. | It was shipped yesterday. |
| Fixed (해결됐어요) | The problem has been fixed. | It was fixed last night. |

## How people really do it

- **In America *been* is short, like *bin*.** In Britain it is long, like *bean*. *I've been* comes out as one piece.
- **Two words hide in *it's*.** "It's raining" is *is*. "It's been raining" is *has*. If *been* comes next, it is *has*.
- **"I've been meaning to …" is a favourite.** You wanted to do it for some time (진작 하려고 했어요). "I've been meaning to call you."

## Where it breaks

- **Not *I've been Busan*.** A place needs *to*. *Here* and *there* do not: "I've been there."
- ***Gone* is not *been*.** "She's gone to Busan": she is there now. "She's been to Busan": she went and came back.
- **Not *I've been knowing him*.** Words for states, such as *know* and *like*, take "I've known him for years".
- ***Being* is not *been*.** "It's **being** fixed": someone is working on it. "It's **been** fixed": done.

::: edge
**I've read it** means you finished. **I've been reading it** means you are still at it. With *live* and *work* the two are nearly the same: "I've lived here for years" or "I've been living here for years", whichever you like.
:::

## Check yourself

Cover the English. First decide what comes after *been*.

::: check
You started looking an hour ago, and you still are (한 시간째 찾고 있어요).

It is something you do, so *-ing*. I've been looking for it for an hour.
:::

::: check
A notice tells you that your password is no longer the same.

The password had it done to it. Your password has been changed. With a time: It was changed yesterday.
:::

::: check
Your manager is in London until next week. You know London from a trip.

My manager has gone to London. I've been to London, too. The first is still there. The second came back.
:::

::: check
Without looking: say four things about yourself, one for each kind of *been*. A place, a state, something you keep doing, something that was done.

For example: I've been to Japan. I've been a little tired. I've been learning to cook. My phone has been fixed.
:::
