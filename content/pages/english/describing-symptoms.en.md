---
{
  "title": "Describing symptoms",
  "summary": "Saying what hurts in four short answers: where, what it feels like, since when, and how much"
}
---
## Why bother?

Your stomach hurts. In your own language you have a word for every kind of pain (콕콕 쑤시다, 더부룩하다). In English all that comes is *I'm sick*, and from that a doctor cannot tell where to look.

Luckily, doctors always want to know the same things: **where, what kind, since when, how much**. You do not need the name of an illness. Fill in those four blanks, and simple words are precise enough.

## Names first

- **hurt**: the body part comes first. "My knee hurts."
- **pain / ache**: *pain* covers everything. An *ache* is dull and goes on, as in *headache* and *stomachache*.
- **sore**: raw or stiff. For a throat with a cold, or muscles after exercise.
- **symptom**: a sign of illness that you notice (증상).
- **come down with**: begin to have an illness. Right for the first shivers.

## Step by step

Harin, a made-up person, sits down in front of a doctor with a stomachache. Each line fills in one of the doctor's blanks.

::: sketch
```json
{"kind": "frames", "caption": "Harin's stomachache: the doctor's four blanks, one by one", "width": 480, "height": 244, "frames": [{"title": "where", "note": "Put the body part first, and point: **right here**.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "where", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "what kind", "size": 16, "tone": "gray"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "since when", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "how much", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "My stomach hurts, right here.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the doctor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Which part to look at.", "tone": "ink", "size": 17}], "guess": {"ask": "\"What does it feel like?\" It is like a needle. Which line?", "choices": ["It's a sharp pain.", "It's a knife.", "I am sharp."], "answer": ["It's a sharp pain."]}}, {"title": "what kind", "note": "**Sharp** and **stabbing** are like a needle. The heavy kind is **dull**.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "where", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "what kind", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "since when", "size": 16, "tone": "gray"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "how much", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It's a sharp, stabbing pain.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the doctor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "It is not a dull ache.", "tone": "ink", "size": 17}], "guess": {"ask": "\"When did it start?\" It was last night.", "choices": ["From yesterday night.", "It started last night.", "It is last night."], "answer": ["It started last night."]}}, {"title": "since when", "note": "**Started** gives the time. **Comes and goes** gives the pattern.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "where", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "what kind", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "since when", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "how much", "size": 16, "tone": "gray"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It started last night.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "It comes and goes.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the doctor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Less than a day, and not all the time.", "tone": "ink", "size": 17}], "guess": {"ask": "\"How bad is it?\" Answer with a number.", "choices": ["Very very pain.", "Six of pain is me.", "A six out of ten."], "answer": ["A six out of ten."]}}, {"title": "how much", "note": "**0** is no pain, and **10** is the worst you have ever felt.", "remove": ["say1"], "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "where", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "what kind", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "since when", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "how much", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 64, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It's about a six out of ten.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the doctor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "Bearable, but hard to ignore.", "tone": "ink", "size": 17}]}, {"title": "what makes it worse", "note": "After **when**, say what brings it on. To **throw up** is to vomit.", "add": [{"id": "stop0", "type": "box", "x": 12.0, "y": 14, "w": 105.0, "h": 38, "label": "where", "size": 16, "tone": "done"}, {"id": "stop1", "type": "box", "x": 129.0, "y": 14, "w": 105.0, "h": 38, "label": "what kind", "size": 16, "tone": "done"}, {"id": "stop2", "type": "box", "x": 246.0, "y": 14, "w": 105.0, "h": 38, "label": "since when", "size": 16, "tone": "done"}, {"id": "stop3", "type": "box", "x": 363.0, "y": 14, "w": 105.0, "h": 38, "label": "how much", "size": 16, "tone": "yellow", "fill": "solid"}, {"id": "bubble", "type": "box", "x": 12, "y": 74, "w": 456, "h": 94, "tone": "ink"}, {"id": "say0", "type": "text", "x": 28, "y": 106, "label": "It gets worse when I eat.", "tone": "blue", "size": 21}, {"id": "say1", "type": "text", "x": 28, "y": 136, "label": "I threw up once, too.", "tone": "blue", "size": 21}, {"id": "knowh", "type": "text", "x": 14, "y": 194, "label": "What the doctor knows now", "tone": "gray", "size": 15}, {"id": "know", "type": "text", "x": 14, "y": 222, "label": "A clue: it is linked to food.", "tone": "ink", "size": 17}]}]}
```
:::

There was not one long sentence. Giving the four answers **separately** kept the words easy, and the doctor always knew what to ask next.

Now point at the places that hurt, one at a time.

::: sketch
```json
{"kind": "frames", "caption": "Naming the place that hurts", "width": 480, "height": 290, "frames": [{"title": "head", "note": "**Head** plus -ache, which means pain.", "add": [{"id": "head", "type": "circle", "x": 120, "y": 44, "r": 24, "tone": "red"}, {"id": "neck", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 84, "tone": "gray"}, {"id": "trunk", "type": "box", "x": 84, "y": 84, "w": 72, "h": 100, "tone": "gray"}, {"id": "al", "type": "line", "x": 84, "y": 92, "x2": 56, "y2": 160, "tone": "gray"}, {"id": "ar", "type": "line", "x": 156, "y": 92, "x2": 184, "y2": 160, "tone": "gray"}, {"id": "ll", "type": "line", "x": 100, "y": 184, "x2": 92, "y2": 268, "tone": "gray"}, {"id": "lr", "type": "line", "x": 140, "y": 184, "x2": 148, "y2": 268, "tone": "gray"}, {"id": "fl", "type": "line", "x": 92, "y": 268, "x2": 76, "y2": 272, "tone": "gray"}, {"id": "fr", "type": "line", "x": 148, "y": 268, "x2": 164, "y2": 272, "tone": "gray"}, {"id": "spot", "type": "circle", "x": 120, "y": 44, "r": 10, "tone": "red", "fill": "solid"}, {"id": "ptr", "type": "arrow", "x": 216, "y": 44, "x2": 136, "y2": 44, "tone": "red"}, {"id": "name", "type": "text", "x": 226, "y": 110, "label": "head", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 226, "y": 184, "label": "I have a headache.", "tone": "blue", "size": 20}], "guess": {"ask": "It hurts when you swallow. Where?", "choices": ["neck", "throat", "chin"], "answer": ["throat"]}}, {"title": "throat", "note": "The outside is the neck. What hurts when you swallow is the **throat**.", "add": [{"id": "head", "type": "circle", "x": 120, "y": 44, "r": 24, "tone": "gray"}, {"id": "neck", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 84, "tone": "red"}, {"id": "trunk", "type": "box", "x": 84, "y": 84, "w": 72, "h": 100, "tone": "gray"}, {"id": "al", "type": "line", "x": 84, "y": 92, "x2": 56, "y2": 160, "tone": "gray"}, {"id": "ar", "type": "line", "x": 156, "y": 92, "x2": 184, "y2": 160, "tone": "gray"}, {"id": "ll", "type": "line", "x": 100, "y": 184, "x2": 92, "y2": 268, "tone": "gray"}, {"id": "lr", "type": "line", "x": 140, "y": 184, "x2": 148, "y2": 268, "tone": "gray"}, {"id": "fl", "type": "line", "x": 92, "y": 268, "x2": 76, "y2": 272, "tone": "gray"}, {"id": "fr", "type": "line", "x": 148, "y": 268, "x2": 164, "y2": 272, "tone": "gray"}, {"id": "spot", "type": "circle", "x": 120, "y": 76, "r": 7, "tone": "red", "fill": "solid"}, {"id": "ptr", "type": "arrow", "x": 216, "y": 76, "x2": 133, "y2": 76, "tone": "red"}, {"id": "name", "type": "text", "x": 226, "y": 110, "label": "throat", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 226, "y": 184, "label": "My throat hurts.", "tone": "blue", "size": 20}]}, {"title": "shoulder", "note": "**Stiff** is hard to move. It works for the neck, too.", "add": [{"id": "head", "type": "circle", "x": 120, "y": 44, "r": 24, "tone": "gray"}, {"id": "neck", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 84, "tone": "gray"}, {"id": "trunk", "type": "box", "x": 84, "y": 84, "w": 72, "h": 100, "tone": "gray"}, {"id": "al", "type": "line", "x": 84, "y": 92, "x2": 56, "y2": 160, "tone": "gray"}, {"id": "ar", "type": "line", "x": 156, "y": 92, "x2": 184, "y2": 160, "tone": "gray"}, {"id": "ll", "type": "line", "x": 100, "y": 184, "x2": 92, "y2": 268, "tone": "gray"}, {"id": "lr", "type": "line", "x": 140, "y": 184, "x2": 148, "y2": 268, "tone": "gray"}, {"id": "fl", "type": "line", "x": 92, "y": 268, "x2": 76, "y2": 272, "tone": "gray"}, {"id": "fr", "type": "line", "x": 148, "y": 268, "x2": 164, "y2": 272, "tone": "gray"}, {"id": "spot", "type": "circle", "x": 156, "y": 92, "r": 9, "tone": "red", "fill": "solid"}, {"id": "ptr", "type": "arrow", "x": 216, "y": 92, "x2": 171, "y2": 92, "tone": "red"}, {"id": "name", "type": "text", "x": 226, "y": 110, "label": "shoulder", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 226, "y": 184, "label": "My shoulder is stiff.", "tone": "blue", "size": 20}]}, {"title": "chest", "note": "If your chest feels tight, get help **right away**.", "add": [{"id": "head", "type": "circle", "x": 120, "y": 44, "r": 24, "tone": "gray"}, {"id": "neck", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 84, "tone": "gray"}, {"id": "trunk", "type": "box", "x": 84, "y": 84, "w": 72, "h": 100, "tone": "gray"}, {"id": "al", "type": "line", "x": 84, "y": 92, "x2": 56, "y2": 160, "tone": "gray"}, {"id": "ar", "type": "line", "x": 156, "y": 92, "x2": 184, "y2": 160, "tone": "gray"}, {"id": "ll", "type": "line", "x": 100, "y": 184, "x2": 92, "y2": 268, "tone": "gray"}, {"id": "lr", "type": "line", "x": 140, "y": 184, "x2": 148, "y2": 268, "tone": "gray"}, {"id": "fl", "type": "line", "x": 92, "y": 268, "x2": 76, "y2": 272, "tone": "gray"}, {"id": "fr", "type": "line", "x": 148, "y": 268, "x2": 164, "y2": 272, "tone": "gray"}, {"id": "spot", "type": "circle", "x": 120, "y": 108, "r": 13, "tone": "red", "fill": "solid"}, {"id": "ptr", "type": "arrow", "x": 216, "y": 108, "x2": 139, "y2": 108, "tone": "red"}, {"id": "name", "type": "text", "x": 226, "y": 110, "label": "chest", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 226, "y": 184, "label": "My chest feels tight.", "tone": "blue", "size": 20}]}, {"title": "stomach", "note": "Say **stomach**, or \"I have a stomachache\".", "add": [{"id": "head", "type": "circle", "x": 120, "y": 44, "r": 24, "tone": "gray"}, {"id": "neck", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 84, "tone": "gray"}, {"id": "trunk", "type": "box", "x": 84, "y": 84, "w": 72, "h": 100, "tone": "gray"}, {"id": "al", "type": "line", "x": 84, "y": 92, "x2": 56, "y2": 160, "tone": "gray"}, {"id": "ar", "type": "line", "x": 156, "y": 92, "x2": 184, "y2": 160, "tone": "gray"}, {"id": "ll", "type": "line", "x": 100, "y": 184, "x2": 92, "y2": 268, "tone": "gray"}, {"id": "lr", "type": "line", "x": 140, "y": 184, "x2": 148, "y2": 268, "tone": "gray"}, {"id": "fl", "type": "line", "x": 92, "y": 268, "x2": 76, "y2": 272, "tone": "gray"}, {"id": "fr", "type": "line", "x": 148, "y": 268, "x2": 164, "y2": 272, "tone": "gray"}, {"id": "spot", "type": "circle", "x": 120, "y": 142, "r": 14, "tone": "red", "fill": "solid"}, {"id": "ptr", "type": "arrow", "x": 216, "y": 142, "x2": 140, "y2": 142, "tone": "red"}, {"id": "name", "type": "text", "x": 226, "y": 110, "label": "stomach", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 226, "y": 184, "label": "My stomach hurts.", "tone": "blue", "size": 20}], "guess": {"ask": "It hurts when you bend. My ___ hurts.", "choices": ["lower back", "waist", "hip bone"], "answer": ["lower back"]}}, {"title": "lower back", "note": "Not the waist, which is for belts, but the **lower back**.", "add": [{"id": "head", "type": "circle", "x": 120, "y": 44, "r": 24, "tone": "gray"}, {"id": "neck", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 84, "tone": "gray"}, {"id": "trunk", "type": "box", "x": 84, "y": 84, "w": 72, "h": 100, "tone": "gray"}, {"id": "al", "type": "line", "x": 84, "y": 92, "x2": 56, "y2": 160, "tone": "gray"}, {"id": "ar", "type": "line", "x": 156, "y": 92, "x2": 184, "y2": 160, "tone": "gray"}, {"id": "ll", "type": "line", "x": 100, "y": 184, "x2": 92, "y2": 268, "tone": "gray"}, {"id": "lr", "type": "line", "x": 140, "y": 184, "x2": 148, "y2": 268, "tone": "gray"}, {"id": "fl", "type": "line", "x": 92, "y": 268, "x2": 76, "y2": 272, "tone": "gray"}, {"id": "fr", "type": "line", "x": 148, "y": 268, "x2": 164, "y2": 272, "tone": "gray"}, {"id": "spot", "type": "circle", "x": 120, "y": 172, "r": 10, "tone": "red", "fill": "solid"}, {"id": "ptr", "type": "arrow", "x": 216, "y": 172, "x2": 136, "y2": 172, "tone": "red"}, {"id": "name", "type": "text", "x": 226, "y": 110, "label": "lower back", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 226, "y": 184, "label": "My lower back hurts.", "tone": "blue", "size": 20}]}, {"title": "ankle", "note": "To **twist** is to turn it the wrong way. In the arm it is the wrist.", "add": [{"id": "head", "type": "circle", "x": 120, "y": 44, "r": 24, "tone": "gray"}, {"id": "neck", "type": "line", "x": 120, "y": 68, "x2": 120, "y2": 84, "tone": "gray"}, {"id": "trunk", "type": "box", "x": 84, "y": 84, "w": 72, "h": 100, "tone": "gray"}, {"id": "al", "type": "line", "x": 84, "y": 92, "x2": 56, "y2": 160, "tone": "gray"}, {"id": "ar", "type": "line", "x": 156, "y": 92, "x2": 184, "y2": 160, "tone": "gray"}, {"id": "ll", "type": "line", "x": 100, "y": 184, "x2": 92, "y2": 268, "tone": "gray"}, {"id": "lr", "type": "line", "x": 140, "y": 184, "x2": 148, "y2": 268, "tone": "gray"}, {"id": "fl", "type": "line", "x": 92, "y": 268, "x2": 76, "y2": 272, "tone": "gray"}, {"id": "fr", "type": "line", "x": 148, "y": 268, "x2": 164, "y2": 272, "tone": "gray"}, {"id": "spot", "type": "circle", "x": 148, "y": 258, "r": 8, "tone": "red", "fill": "solid"}, {"id": "ptr", "type": "arrow", "x": 216, "y": 258, "x2": 162, "y2": 258, "tone": "red"}, {"id": "name", "type": "text", "x": 226, "y": 110, "label": "ankle", "tone": "red", "size": 28}, {"id": "say", "type": "text", "x": 226, "y": 184, "label": "I twisted my ankle.", "tone": "blue", "size": 20}]}]}
```
:::

## Words and sounds

Read the part in **CAPITALS** louder and longer. This is American English, and the signs are explained in [Sound and stress](/wiki/english/sound-and-stress).

| Word | Sounds like | In a sentence |
|---|---|---|
| **symptom** (증상) | **SIMP**-tuhm [ˈsɪmptəm] | What are your symptoms? |
| **headache** (두통) | **HED**-ayk [ˈhɛdˌeɪk] | I have a headache. |
| **stomach** (배, 위) | **STUHM**-uhk [ˈstʌmək] | My stomach hurts. |
| **fever** (열) | **FEE**-ver [ˈfivər] | I had a fever last night. |
| **cough** (기침하다) | **KAHF** [kɑf] | I can't stop coughing. |
| **throat** (목) | **THROHT** [θroʊt] | I have a sore throat. |
| **nauseous** (메스꺼운) | **NAW**-shuhs [ˈnɔʃəs] | I feel nauseous. |
| **throw up** (토하다) | throh-**UP** | I threw up twice. |

## Lines to choose from

### Where it hurts

| You want to say | Say this | How it feels |
|---|---|---|
| My head (머리가 아파요) | I have a headache. / My head hurts. | Head, stomach and teeth can use the first form |
| My throat (목이 아파요) | I have a sore throat. | It hurts to swallow. The back of the neck is "My neck hurts" |
| My ankle (발목을 삐었어요) | I twisted my ankle. | Injuries go in the past tense |
| When I press it (여기를 누르면 아파요) | It hurts when I press here. | After *when*, say what brings it on |

### What it feels like

| You want to say | Say this | How it feels |
|---|---|---|
| Like a pulse (욱신욱신해요) | It's a throbbing pain. | It beats |
| Like a needle (콕콕 찔러요) | It's a sharp, stabbing pain. | Sudden |
| Heavy (묵직하게 아파요) | It's a dull ache. | Not strong, but it stays |
| Hot (화끈거려요) | It burns. / It's a burning feeling. | Also for heartburn |
| Squeezing (쥐어짜듯 아파요) | I have cramps. | Stomach or legs |
| Pins and needles (저려요) | It's tingling. / My hand is numb. | *Numb* means no feeling at all |

### Colds, stomach trouble, dizziness

| You want to say | Say this | How it feels |
|---|---|---|
| A cold is starting (감기 기운이 있어요) | I think I'm coming down with something. | Before it gets bad |
| My nose (콧물이 나요, 코가 막혔어요) | I have a runny nose. / My nose is stuffy. | The two are opposites |
| Fever (열이 나고 으슬으슬해요) | I have a fever and chills. | Give the number if you measured it |
| All over (몸살이에요) | My whole body aches. | Every muscle |
| Stomach (토했어요, 설사해요) | I threw up. / I have diarrhea. | Awkward, but a doctor needs to hear it |
| Heavy stomach (체했어요) | I have indigestion. / My stomach feels heavy. | The Korean word has no single match |
| Dizzy (어지러워요) | I feel dizzy. | Close to fainting: "I feel like I'm going to pass out." |

### Since when, and how much

| You want to say | Say this | How it feels |
|---|---|---|
| The start (어젯밤부터요) | It started last night. / Since last night. | A point in time |
| How long (사흘 됐어요) | It's been three days. | A length of time |
| On and off (아팠다 안 아팠다 해요) | It comes and goes. | If it never stops: "It's constant." |
| Worse (점점 심해져요) | It's getting worse. | The other way: *getting better* |
| A number (10점에 6점쯤이요) | About a six out of ten. | 0 is no pain, 10 the worst you have ever felt |

## How people really do it

- **At work they give the state, not the illness.** "I'm not feeling well, so I'm going to take a sick day." No details needed. Lighter: "I'm feeling a bit under the weather."
- **They put daily life behind the number.** "It's a six" says more with "I couldn't sleep last night" after it.
- **They point and say "right here".** Native speakers do not know the names of everything inside them either. "It hurts right here" is as exact as it gets.

## Where it breaks

- **Not *My condition is bad*.** A *condition* is a medical state, so it sounds serious (컨디션이 안 좋아요 is lighter). "I'm not feeling great today."
- ***Sick* differs by country.** In the US it means unwell. In Britain "I was sick" means that you threw up. There, "I'm ill" or "I'm not well".
- ***I'm cold* is not *I have a cold*.** The first is about temperature, the second about a virus.
- **Not *I'm painful*.** That makes you the one who hurts others. "I'm in pain" or "It hurts."

::: edge
With crushing chest pain, trouble breathing, or sudden weakness on one side, do not look for the right phrase. Call for emergency help: 911 in the US, 999 in Britain. "I have chest pain." "I can't breathe." Those words and **the address** come first. This page is about how to say things. It does not diagnose or treat anything.
:::

## Check yourself

Cover the English, look only at the situation, and say your line out loud.

::: check
A sore throat and a runny nose, for three days (목이 아프고 콧물이 나요).

I have a sore throat and a runny nose. It's been three days. The place and the length, one after the other.
:::

::: check
Your head beats like a pulse, about seven out of ten.

I have a throbbing headache. It's about a seven out of ten.
:::

::: check
You are writing to your team that you cannot come in.

I'm not feeling well, so I'm taking a sick day today. If something is urgent, add a line about whom to ask.
:::

::: check
Without looking: think of the last time something hurt, and fill in the four blanks. Where, what kind, since when, how much.

For example: My lower back hurts. It's a dull ache. It started two days ago. It's about a four out of ten. Those four lines work in a doctor's office as they are.
:::
