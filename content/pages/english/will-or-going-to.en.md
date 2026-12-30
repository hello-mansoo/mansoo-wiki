---
{
  "title": "Will, going to, and will be",
  "summary": "Decided just now: I'll. Decided before: I'm going to. Already arranged: I'm meeting. And will be for what you expect"
}
---
## Why bother?

Many people learn that the future is *will*. Then someone asks about the weekend, and *I will meet my friend* sounds a little off. The plan was made days ago, and yet it sounds as if you had decided this second.

English has no verb form that is only for the future. You choose by **when you decided** and **what you can see**. Korean does something close to it with two endings (할게요, 할 거예요).

## Names first

- **will + the first form**: you decide now, or you say what you expect. Short: **'ll**. Negative: **won't**.
- **be going to + the first form**: your mind is already made up, or the signs are there.
- **be + -ing**: it is arranged. *I'm meeting Sam tomorrow.*
- **will be + -ing**: it will be going on at that moment.
- **will have + the third form**: it will be done by then.

## Step by step

This time "now" stands on the left, to leave room for what is ahead.

::: sketch
```json
{"kind": "frames", "caption": "Seven ways to talk about what is ahead", "width": 480, "height": 250, "frames": [{"title": "decided just now: will", "note": "The doorbell rings. What you decide **right now** takes I'll.", "add": [{"id": "axis", "type": "arrow", "x": 20, "y": 126, "x2": 462, "y2": 126, "tone": "gray"}, {"id": "now", "type": "line", "x": 160, "y": 54, "x2": 160, "y2": 126, "tone": "ink", "dash": true}, {"id": "nowt", "type": "text", "x": 145, "y": 44, "label": "now", "tone": "ink", "size": 16}, {"id": "pastt", "type": "text", "x": 20, "y": 44, "label": "past", "tone": "gray", "size": 15}, {"id": "futt", "type": "text", "x": 420, "y": 44, "label": "future", "tone": "gray", "size": 15}, {"id": "d1", "type": "circle", "x": 160, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "o2", "type": "text", "x": 73.025, "y": 88, "label": "Ding-dong!", "tone": "blue", "size": 15}, {"id": "d3", "type": "circle", "x": 196, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will get", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll get it!", "tone": "blue", "size": 20}], "guess": {"ask": "You decided last week. I'm ___ in March.", "choices": ["going to move", "will move", "moved"], "answer": ["going to move"]}}, {"title": "decided before: going to", "note": "The decision came **before now** and is on its way to the future.", "remove": ["d1", "o2", "d3"], "add": [{"id": "d4", "type": "circle", "x": 70, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u5", "type": "text", "x": 43.89999999999999, "y": 154, "label": "decided", "tone": "blue", "size": 15}, {"id": "a6", "type": "arrow", "x": 84, "y": 104, "x2": 368, "y2": 104, "tone": "red"}, {"id": "d7", "type": "circle", "x": 380, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u8", "type": "text", "x": 359.45, "y": 154, "label": "March", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am going to move", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm going to move in March.", "tone": "blue", "size": 20}], "guess": {"ask": "You see dark clouds. It's ___ rain.", "choices": ["going to", "will", "about"], "answer": ["going to"]}}, {"title": "you can see it coming: going to", "note": "With **a sign you can see now**, use going to.", "remove": ["d4", "u5", "a6", "d7", "u8"], "add": [{"id": "o9", "type": "text", "x": 39.724999999999994, "y": 88, "label": "dark clouds", "tone": "blue", "size": 15}, {"id": "a10", "type": "arrow", "x": 120, "y": 104, "x2": 214, "y2": 104, "tone": "red"}, {"id": "d11", "type": "circle", "x": 230, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "is going to rain", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "It's going to rain.", "tone": "blue", "size": 20}], "guess": {"ask": "It is in your calendar. I'm ___ the dentist tomorrow.", "choices": ["see", "seeing", "saw"], "answer": ["seeing"]}}, {"title": "it is arranged: -ing", "note": "What is **in the calendar** sounds as if it were already going on.", "remove": ["o9", "a10", "d11"], "add": [{"id": "cal", "type": "box", "x": 286, "y": 70, "w": 92, "h": 40, "label": "dentist, 3", "tone": "red", "size": 15}, {"id": "d12", "type": "circle", "x": 332, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u13", "type": "text", "x": 298.85, "y": 154, "label": "tomorrow", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "am seeing", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'm seeing the dentist tomorrow.", "tone": "blue", "size": 20}], "guess": {"ask": "It is on the timetable. The train ___ at six.", "choices": ["leaves", "left", "is left"], "answer": ["leaves"]}}, {"title": "a timetable: leaves", "note": "What **a timetable** decides, a train or a movie, takes the plain present.", "remove": ["cal", "d12", "u13"], "add": [{"id": "r14", "type": "circle", "x": 220, "y": 126, "r": 9, "tone": "gray"}, {"id": "r15", "type": "circle", "x": 280, "y": 126, "r": 9, "tone": "gray"}, {"id": "r16", "type": "circle", "x": 400, "y": 126, "r": 9, "tone": "gray"}, {"id": "d17", "type": "circle", "x": 340, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "u18", "type": "text", "x": 325.825, "y": 154, "label": "6:00", "tone": "ink", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "leaves", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "The train leaves at six.", "tone": "blue", "size": 20}], "guess": {"ask": "This time tomorrow you are in the air. I'll ___ to Jeju.", "choices": ["fly", "be flying", "have flown"], "answer": ["be flying"]}}, {"title": "in the middle of it: will be -ing", "note": "**At that moment** it will be going on. So do not call.", "remove": ["r14", "r15", "r16", "d17", "u18"], "add": [{"id": "b19", "type": "line", "x": 290, "y": 104, "x2": 410, "y2": 104, "tone": "red", "width": 6}, {"id": "d20", "type": "circle", "x": 350, "y": 126, "r": 7, "tone": "blue", "fill": "solid"}, {"id": "u21", "type": "text", "x": 283.325, "y": 154, "label": "this time tomorrow", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will be flying", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll be flying to Jeju.", "tone": "blue", "size": 20}], "guess": {"ask": "By six it is all done. I'll ___ by six.", "choices": ["finish it yet", "have finished", "be finish"], "answer": ["have finished"]}}, {"title": "done by then: will have", "note": "Stand at six and look back: it is **already done**.", "remove": ["b19", "d20", "u21"], "add": [{"id": "d22", "type": "circle", "x": 290, "y": 126, "r": 10, "tone": "red", "fill": "solid"}, {"id": "f23", "type": "line", "x": 370, "y": 74, "x2": 370, "y2": 126, "tone": "blue", "dash": true}, {"id": "a24", "type": "arrow", "x": 302, "y": 104, "x2": 364, "y2": 104, "tone": "red"}, {"id": "u25", "type": "text", "x": 355.825, "y": 154, "label": "6:00", "tone": "blue", "size": 15}, {"id": "form", "type": "text", "x": 20, "y": 198, "label": "will have finished", "tone": "red", "size": 26}, {"id": "say", "type": "text", "x": 20, "y": 232, "label": "I'll have finished by six.", "tone": "blue", "size": 20}]}]}
```
:::

For the first three, ask **when did you decide, and what did you see?** For the other four, ask **what shape is it?**

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **probably** (아마) | **PRAH**-buh-blee [ˈprɑbəˌbli] | It'll probably rain. |
| **tonight** (오늘 밤) | tuh-**NYT** [təˈnaɪt] | What are you doing tonight? |
| **promise** (약속하다) | **PRAH**-muhs [ˈprɑməs] | I'll be there, I promise. |
| **decide** (정하다) | di-**SYD** [ˌdɪˈsaɪd] | I'll let you decide. |
| **gonna** (going to의 말소리) | **GUH**-nuh | It's gonna be fine. |
| **won't** (will not) | **WOHNT** [woʊnt] | I won't be late. |
| **I'll be there** (갈게요) | yl-bee-**THAIR** | I'll be there in ten. |
| **going to** (…할 거예요) | **GOH**-ing-tuh | I'm going to try it. |

## Lines to choose from

### Decided just now

| You want to say | Say this | Where |
|---|---|---|
| The phone or the door (제가 받을게요, 나갈게요) | I'll get it. | It is ringing |
| This one, please (그걸로 할게요) | I'll take it. / I'll have that one. | The first in a shop, the second when ordering |
| A call later (나중에 전화할게요) | I'll call you later. | A promise |
| An offer (도와드릴게요) | I'll help you with that. | You step in on the spot |
| A secret (아무한테도 말 안 할게요) | I won't tell anyone. | *Won't* makes it a vow |

### Decided before

| You want to say | Say this | Where |
|---|---|---|
| Moving in March (3월에 이사할 거예요) | I'm going to move in March. | A plan you have made |
| A friend tomorrow (내일 친구 만나요) | I'm meeting a friend tomorrow. | Time and place are set |
| Weekend plans? (주말에 뭐 해요?) | What are you doing this weekend? | The usual way to ask |
| An agreement (6시에 만나기로 했어요) | We're [supposed to](/wiki/english/supposed-to) meet at six. | You two set it that way |
| A flight (비행기는 7시에 떠나요) | My flight leaves at seven. | A timetable |

### How it will be: will be

| You want to say | Say this | Where |
|---|---|---|
| It will work out (괜찮을 거예요) | You'll be fine. / It'll be okay. | To calm someone |
| There by five (5시까지 갈게요) | I'll be there by five. | You will have arrived |
| Late (늦을 것 같아요) | I'm going to be late. | You looked at the clock |
| Asleep by then (그땐 자고 있을 거예요) | I'll be sleeping then. | It will be going on |
| Closed (내일은 문을 닫아요) | We'll be closed tomorrow. | A sign on a shop |
| Done by six (6시면 끝나 있을 거예요) | I'll have finished by six. / I'll be done by six. | The second is easier to say |
| Home by now (아마 벌써 집일 거예요) | They'll be home by now. | A guess about now, not the future |

## How people really do it

- ***Going to* becomes *gonna* in speech.** "I'm gonna be late." It is fine in a text to a friend. In an email at work, write *going to*.
- ***I'll* gets very short, close to *all*.** Saying *I will* in full adds force, as in "I will, I promise!"
- ***Won't* can mean refusing.** "The car won't start" (시동이 안 걸려요). It works for things as well as people.

## Where it breaks

- **An offer is not in the present.** Not *I open the door for you* but "I'll open the door for you".
- **No *will* after *when, if, after*.** "I'll text you when I **get** home."
- ***I'm going to go to Busan* can be shorter.** It is correct, but "I'm going to Busan next week" is lighter.
- ***What will you do tonight?* sounds a little stiff.** "What are you doing tonight?" is natural.

::: edge
Often **both work**. "It'll rain tomorrow" and "It's going to rain tomorrow" are nearly the same. They part ways for a decision made on the spot (*I'll*) and for signs in front of your eyes (*going to*). Keep those two apart, and you are fine.
:::

## Check yourself

Cover the English. First say when it was decided.

::: check
A friend is struggling with a heavy bag (제가 들어 줄게요).

You decide now. I'll carry that for you! / I'll help you with that.
:::

::: check
Someone asks about your weekend. Saturday is with your parents, and on Sunday you just want to rest.

What are you doing this weekend? I'm seeing my parents on Saturday. On Sunday I'm just going to rest. The first is arranged, the second is what you have in mind.
:::

::: check
Tell someone not to call at three. You have a meeting, and it ends by four.

Don't call me at three. I'll be in a meeting. I'll be done by four.
:::

::: check
Without looking: talk about tomorrow in four sentences. Something arranged, something you intend, something that will be going on, and something you decide right now.

For example: I'm having lunch with Sam tomorrow. I'm going to clean my room. At eight I'll be watching the game. Actually, I'll go to bed early.
:::
