---
{
  "title": "News English",
  "summary": "How to read a headline, the verbs for up and down, and the small words that show how certain a report is"
}
---
## Why bother?

*Storm leaves 10,000 without power, officials say*. You know every word, and still it does not go in at once. The reason is that headlines have **a grammar of their own**. They tell the past in the present and leave out the small words.

The news also carries a hidden signal. Words such as *say, reportedly* and *allegedly* tell you **how well something has been checked**. If you can read that signal, you will not take a rumor for a fact.

## Names first

- **headline**: the title of a report (기사 제목).
- **breaking news**: something that has only just come in, so it may still change (속보).
- **source**: the person behind a piece of information, often without a name (소식통).
- **official / spokesperson**: someone who speaks for a government, or for a group (당국자, 대변인).
- **allegedly**: so people claim. It is used for a wrong that has not been proved.

## Step by step

Follow one power cut, a made-up one, through a day. The event stays the same, and **the certainty** changes.

::: sketch
```json
{"kind": "frames", "caption": "A power cut in the news: how certain is each line?", "width": 480, "height": 244, "frames": [{"title": "it has just come in", "note": "Disasters **hit**. \"Has hit\" means just now.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "breaking", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "guess", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "figures", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "official", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Breaking news: a major power", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "outage has hit the city.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "How far to trust it", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "That it happened is a fact. The reason is not.", "tone": "ink", "size": 17}], "guess": {"ask": "The cause has not been checked. How will the report begin?", "choices": ["Sources say ...", "It is certain that ...", "The end."], "answer": ["Sources say ..."]}}, {"title": "a source", "note": "**Sources say** and **may** together: very weak.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "breaking", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "guess", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "figures", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "official", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Sources say a storm", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "may be to blame.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "How far to trust it", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Someone without a name. Wait.", "tone": "ink", "size": 17}]}, {"title": "openly not known", "note": "**Not confirmed** means that it is not a fact yet.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "breaking", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "guess", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "figures", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "official", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Officials have not confirmed", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "the cause.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "How far to trust it", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "An honest signal: nobody knows yet.", "tone": "ink", "size": 17}]}, {"title": "how many", "note": "**Police say** at the end names the source.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "breaking", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "guess", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "figures", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "official", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "About 10,000 homes are", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "without power, police say.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "How far to trust it", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "There is a source. The number may change.", "tone": "ink", "size": 17}], "guess": {"ask": "The city makes a statement. Which words will you hear?", "choices": ["may be", "has confirmed", "allegedly"], "answer": ["has confirmed"]}}, {"title": "official", "note": "**Has confirmed** is as firm as it gets.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "breaking", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "guess", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "figures", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "official", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "The city has confirmed that", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "a storm damaged two lines.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "How far to trust it", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Now the cause is a fact, too.", "tone": "ink", "size": 17}]}, {"title": "what comes next", "note": "**Be expected to** means \"will probably\".", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "breaking", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "guess", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "figures", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "official", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "Power is expected to return", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "by midnight.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "How far to trust it", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "A forecast, not a promise.", "tone": "ink", "size": 17}]}]}
```
:::

The cause given in the second step might have changed later. In breaking news, trust **what** happened, and wait with **why** until there is a statement.

## How to read a headline

| Headline | In normal English | Rule |
|---|---|---|
| Storm hits coast | A storm **hit** the coast. | The past is told in the present |
| President to visit Seoul | The president **is going to** visit Seoul. | *To* means the future |
| Two injured in crash | Two people **were** injured in **a** crash. | *Be*, *a* and *the* are gone |
| Shares fall as rates rise | Shares fell **because** rates rose. | *As* means "while" or "because" |
| PM, mayor meet | The PM **and** the mayor met. | The comma is an *and* |

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **breaking** (news와 속보) | **BRAY**-king [ˈbreɪkɪŋ] | We have breaking news. |
| **allegedly** (주장에 따르면) | uh-**LEJ**-uhd-lee [əˈlɛdʒədli] | He allegedly lied. |
| **official** (당국자, 공식의) | uh-**FISH**-uhl [əˈfɪʃəl] | It's not official yet. |
| **economy** (경제) | i-**KAH**-nuh-mee [ɪˈkɑnəmi] | The economy is slowing. |
| **surge** (급등하다) | **SERJ** [sɝdʒ] | Prices surged overnight. |
| **unprecedented** (전례 없는) | uhn-**PRES**-i-den-tid [ənˈprɛsɪˌdɛntɪd] | It was an unprecedented storm. |
| **spokesperson** (대변인) | **SPOHKS**-per-suhn [ˈspoʊkspərsən] | The spokesperson said no. |
| **according to** (…에 따르면) | uh-**KOR**-ding-tuh | According to police, it's safe. |

## Lines to choose from

### Who says so, and how surely

| Expression | Meaning | How certain? |
|---|---|---|
| Police have confirmed that … | They checked, and it is so (확인했어요) | As firm as it gets |
| According to officials, … | Officials said it (당국자에 따르면) | There is a speaker |
| Sources say … / reportedly | Someone unnamed said it (소식통에 따르면) | Not confirmed yet |
| He allegedly stole the car. | He is accused of it (혐의를 받아요) | No verdict yet |
| It remains unclear why … | Nobody knows the reason yet | Openly not known |
| The company declined to comment. | They gave no answer (답하지 않았어요) | That is not a denial |

### The economy

| Expression | Meaning | In a sentence |
|---|---|---|
| surge / soar | go up fast (급등하다) | Oil prices surged on Thursday. |
| plunge / tumble | go down fast (급락하다) | Shares plunged 12 percent. |
| edge up / dip | move a little up, or down | The won edged up against the dollar. |
| hit a record high | higher than ever (사상 최고) | The index hit a record high. |
| raise / cut rates | make borrowing dearer, or cheaper (금리) | The central bank cut rates by a quarter point. |
| beat expectations | better than people thought | Profits beat expectations. |
| lay off | end people's jobs (해고하다) | The company is laying off 300 workers. |

### Politics and the world

| Expression | Meaning | In a sentence |
|---|---|---|
| lawmakers | members of parliament (국회의원) | Lawmakers passed the bill. |
| call for | demand in public (촉구하다) | Protesters are calling for change. |
| crack down on | get strict about (단속하다) | Police are cracking down on drunk driving. |
| impose sanctions | punish a country by limits on trade (제재) | The UN imposed new sanctions. |
| agree to a ceasefire | decide to stop fighting (휴전) | The two sides agreed to a ceasefire. |
| amid | in the middle of | Talks continue amid rising tensions. |
| step down | leave a high post (물러나다) | The minister stepped down on Monday. |

### Accidents, weather, tech

| Expression | Meaning | In a sentence |
|---|---|---|
| be evacuated | be taken out of danger (대피하다) | Thousands were evacuated. |
| the death toll | the number of people killed (사망자 수) | The death toll has risen to 12. |
| be charged with | be formally accused of (기소되다) | She was charged with fraud. |
| be sentenced to | be given a punishment | He was sentenced to three years in prison. |
| be expected to | will probably | Heavy rain is expected to continue. |
| roll out | bring out step by step | The app is rolling out a new feature. |
| a data breach | private data got out (정보 유출) | The breach affected 2 million users. |

## How people really do it

- **They bring up the news with "Did you hear about …?"** In conversation, *surge* and *amid* sound stiff. People say "Gas prices went way up".
- **The news loves *unprecedented*.** It means "never seen before". In daily life it is "I've never seen anything like it".
- **Presenters use fixed frames.** "We're getting reports of …", "Let's go live to …", "Stay with us." Once you know the frames, you can guess what comes next.

## Where it breaks

- **Do not speak in headlines.** *I to visit Busan* is no sentence. "I'm going to visit Busan."
- ***Percent* is not *percentage point*.** If a rate goes from 2% to 3%, it is up by 1 percentage point, but by 50 percent.
- ***Charged* does not mean guilty.** It means that there will be a trial. Someone found guilty was *convicted*.

::: edge
The more shocking the headline, the more it pays to read **the second sentence** of the report. That is where "may", "could" and "sources say" hide. Until you have found the story in two places with a name, do not pass it on.
:::

## Check yourself

::: check
Turn the headline *Mayor to step down after vote* into a normal sentence.

The mayor is going to step down after the vote. *To* was the future, and *the* had been left out.
:::

::: check
"He allegedly broke into the store." Does that say he did it?

No. It says that someone **claims** it. It has not been proved.
:::

::: check
Share prices fell sharply, and nobody knows the reason yet. Say it like the news.

Shares plunged. It remains unclear why. Among friends: Stocks dropped a lot, and nobody knows why.
:::

::: check
Without looking: write something that happened to you today as a headline. Then tell it again as you would to a friend.

For example: Local man burns toast, orders pizza. / I burned my toast, so I ordered pizza. The two styles could not be further apart.
:::
