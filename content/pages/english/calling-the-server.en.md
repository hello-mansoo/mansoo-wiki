---
{
  "title": "Getting the server, then the check",
  "summary": "Catching the server's eye, asking for more, splitting the check and leaving a tip"
}
---
## Why bother?

You want more water. In Korea you call out (저기요!) or press a bell on the table. An American restaurant has no bell, and nobody is calling out. You wave and say *Hello!*, and the next table looks over.

So what does everyone else do? They use **their eyes, not their voice**. Once your eyes meet, the server comes, and what you say after that is short. Know the order, and neither the water nor the check is hard.

## Names first

- **server**: the person who brings your food. In the US it covers *waiter* and *waitress*. It is not a word for calling them.
- **catch someone's eye**: look at people until they notice you.
- **when you get a chance**: no hurry (시간 되실 때요). It takes the pressure off.
- **check / bill**: the paper with the total. American first, British second.
- **tip / gratuity**: extra money for service. The second is the formal word on the check.

## Step by step

Minjae, a made-up person, is eating with a friend in the US. We follow them from the food arriving to leaving.

::: sketch
```json
{"kind": "frames", "caption": "Minjae's dinner: from the food arriving to the check", "width": 480, "height": 244, "frames": [{"title": "the server came first", "note": "They came to ask, \"How is everything?\" Ask for **everything at once**.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "check-in", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "calling", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "eating", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "paying", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Everything's great, thanks!", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "Could we get more napkins?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the server does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Of course!” Brings the napkins.", "tone": "ink", "size": 17}], "guess": {"ask": "Minjae also needs water, but the server has left. What now, as they pass?", "choices": ["Hey, you!", "Waiter!", "Excuse me."], "answer": ["Excuse me."]}}, {"title": "eyes meet", "note": "**Eyes** before voice. Say it as they pass.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "calling", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "eating", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "paying", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Excuse me.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the server does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Hi! What can I get you?”", "tone": "ink", "size": 17}]}, {"title": "no hurry", "note": "**When you get a chance** means there is no hurry.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "calling", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "eating", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "paying", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "When you get a chance,", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "could we get some more water?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the server does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Sure thing.” Comes back with water.", "tone": "ink", "size": 17}], "guess": {"ask": "The server reaches for the plate, and Minjae is still eating.", "choices": ["Yes, I am.", "I'm still working on it.", "I work here."], "answer": ["I'm still working on it."]}}, {"title": "still eating", "note": "Say **yes** to \"Are you done with that?\" and the plate is gone.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "calling", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "eating", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "paying", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "I'm still working on it, thanks.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the server does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“No problem.” Leaves the plate.", "tone": "ink", "size": 17}]}, {"title": "check and box", "note": "**Check** in the US, **bill** in Britain. You pay at the table.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "calling", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "eating", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "paying", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Could we get the check, please?", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "And a box for this?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the server does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“Whenever you're ready.”", "tone": "ink", "size": 17}], "guess": {"ask": "Minjae cannot tell whether the tip is in there. Which question?", "choices": ["Is the tip included?", "Tip is service?", "Do I must tip?"], "answer": ["Is the tip included?"]}}, {"title": "is it in there?", "note": "If you see **gratuity** or **service charge**, it is already there.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "check-in", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "calling", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "eating", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "paying", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Is the tip included?", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the server does", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "“No, it's not.” Add 15 to 20 percent.", "tone": "ink", "size": 17}]}]}
```
:::

Twice, the server came over first. **Ask for everything then**, and you hardly ever have to call anyone.

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **server** (서빙하는 직원) | **SER**-ver [ˈsɝvər] | Our server was so nice. |
| **receipt** (영수증) | ri-**SEET** [rɪˈsit] | I need a receipt. |
| **separate** (따로인) | **SEP**-uh-rit [ˈsɛpərɪt] | Separate checks, please. |
| **napkin** (냅킨) | **NAP**-kin [ˈnæpkɪn] | Could we get more napkins? |
| **tip** (팁) | **TIP** [tɪp] | Is the tip included? |
| **check** (계산서) | **CHEK** [tʃɛk] | Could we get the check? |
| **excuse me** (저기요) | ik-**SKYOOZ**-mee | Excuse me, when you get a chance? |
| **split the check** (나눠 내다) | split-thuh-**CHEK** | Can we split the check? |

## Lines to choose from

### Calling and asking

| You want to say | Say this | How it feels |
|---|---|---|
| Hello there (저기요) | Excuse me. | After eye contact, in a normal voice, as they pass |
| More water, no hurry (시간 되실 때 물 좀 더요) | When you get a chance, could we get some more water? | The kindest line for a busy server |
| More napkins (냅킨 좀 더 주세요) | Could we get some extra napkins? | The same for plates, sauce and forks |
| A dropped fork (포크를 떨어뜨렸어요) | I dropped my fork. Could I get another one? | The reason first, then the request |
| Still eating (아직 먹고 있어요) | I'm still working on it. | Answers "Are you done with that?" |
| Finished (다 먹었어요) | I'm all done, thank you. | *All* softens it |

### When something is wrong

| You want to say | Say this | How it feels |
|---|---|---|
| It's cold (좀 식었어요) | Sorry, this is a little cold. Could you heat it up? | *A little* keeps it gentle |
| Not cooked enough (덜 익은 것 같아요) | I think this is a bit undercooked. | With meat, do say it |
| Still waiting (음식이 아직 안 나왔어요) | We're still waiting on the pasta. | A fact, not a complaint |
| The total looks off (계산이 좀 다른 것 같아요) | I think there's a mistake on the check. | Look at it together |

### Paying

| You want to say | Say this | How it feels |
|---|---|---|
| We'd like to pay (계산서 주세요) | Could we get the check, please? / Could we have the bill, please? | American first, British second |
| Each our own (따로 계산할게요) | Can we get separate checks? | Even better if you say it when you order |
| Half each (반씩 낼게요) | Can we split it, please? | Equal shares |
| My treat (제가 낼게요) | It's on me. / I've got this. | To a friend |
| Is it in there? (팁이 들어 있나요?) | Is the tip included? | Ask if you see *gratuity* or *service charge* |
| Leftovers (남은 것 싸 주세요) | Could I get a box for this? | Point at the food |

## How people really do it

- **"How is everything?" is your chance.** A few minutes after the food, the server comes by to ask. Answer and add your request: "Great, thanks! Could we get some more water?"
- **Writing in the air means "the check, please".** If the server is far away, catch their eye and move your hand as if you were signing. No sound needed.
- **In a sit-down restaurant in the US, the tip is about 15 to 20 percent.** When your card comes back, the lines for *Tip* and *Total* are empty. Write the tip, add it to the price of the food, write the sum, and sign.

## Where it breaks

- **No *Hey!*, *Hello!* or *Waiter!* across the room.** Snapping your fingers is worse. Your eyes and "Excuse me" will do.
- **Each table has its own server.** Ask another one, and you may hear "I'll let your server know". That is not a no. They are passing it on.
- **Do not walk to the register.** In most American restaurants you pay at the table. Not sure? "Do I pay here or at the counter?"
- **An early check does not mean "please leave".** With "No rush" or "Whenever you're ready", stay as long as you like.

::: edge
Watch out for tipping twice. For a large group, the check may already include a **gratuity** or a **service charge**, and then there is no need to add more. Customs differ from country to country, so do not carry the American one everywhere.
:::

## Check yourself

Cover the English, look only at the situation, and say your line out loud.

::: check
The server looks busy. You would like more water, but there is no hurry.

When you get a chance, could we get some more water? The first half does the "no hurry".
:::

::: check
The server points at your plate: "Are you done with that?" You are still eating.

I'm still working on it. Say *yes*, and the plate is gone.
:::

::: check
Your soup came cold.

Sorry, this is a little cold. Could you heat it up? You did nothing wrong. *Sorry* just opens the line softly.
:::

::: check
Without looking: the food costs forty dollars, and you want to leave 20 percent. What goes on the *Tip* and *Total* lines? Start by asking for the check out loud.

Could we get the check, please? The tip is $8 and the total is $48. Think of 10 percent, which is $4, and double it.
:::
